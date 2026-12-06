import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";
import { getRateLimitConfig } from "./config";
import { hashClientIdentifier } from "./security";

export const CLIENT_RATE_LIMIT = {
  requests: 5,
  window: "15 m" as const,
  windowMs: 15 * 60 * 1000,
};

export const GLOBAL_RATE_LIMIT = {
  requests: 60,
  window: "15 m" as const,
  windowMs: 15 * 60 * 1000,
};

export type RateLimitOutcome =
  | { status: "allowed" }
  | { status: "limited"; scope: "client" | "global"; retryAfterSeconds: number }
  | { status: "unavailable" };

interface CachedUpstashLimiters {
  cacheKey: string;
  clientLimiter: Ratelimit;
  globalLimiter: Ratelimit;
}

let cachedLimiters: CachedUpstashLimiters | null = null;

function getUpstashLimiters(): CachedUpstashLimiters | null {
  const config = getRateLimitConfig();
  if (!config) return null;

  const cacheKey = `${config.url}:${config.token.slice(0, 8)}:${config.token.length}`;
  if (cachedLimiters && cachedLimiters.cacheKey === cacheKey) {
    return cachedLimiters;
  }

  const redis = new Redis({
    url: config.url,
    token: config.token,
    retry: {
      retries: 1,
      backoff: () => 150,
    },
  });

  const clientLimiter = new Ratelimit({
    redis,
    limiter: Ratelimit.slidingWindow(
      CLIENT_RATE_LIMIT.requests,
      CLIENT_RATE_LIMIT.window
    ),
    prefix: "zeram:ratelimit:contact:client",
    analytics: false,
  });

  const globalLimiter = new Ratelimit({
    redis,
    limiter: Ratelimit.slidingWindow(
      GLOBAL_RATE_LIMIT.requests,
      GLOBAL_RATE_LIMIT.window
    ),
    prefix: "zeram:ratelimit:contact:global",
    analytics: false,
  });

  cachedLimiters = { cacheKey, clientLimiter, globalLimiter };
  return cachedLimiters;
}

// Development-only in-memory sliding window fallback when Upstash env vars are absent.
const devBuckets = new Map<string, number[]>();

function checkDevInMemoryBucket(
  key: string,
  maxRequests: number,
  windowMs: number
): { success: boolean; retryAfterSeconds: number } {
  const now = Date.now();
  const windowStart = now - windowMs;
  const timestamps = (devBuckets.get(key) ?? []).filter((ts) => ts > windowStart);

  if (timestamps.length >= maxRequests) {
    const oldest = timestamps[0] ?? now;
    const retryAfterSeconds = Math.max(
      1,
      Math.ceil((oldest + windowMs - now) / 1000)
    );
    devBuckets.set(key, timestamps);
    return { success: false, retryAfterSeconds };
  }

  timestamps.push(now);
  devBuckets.set(key, timestamps);
  return { success: true, retryAfterSeconds: 0 };
}

function computeRetryAfterSeconds(resetEpochMs: number): number {
  const diffMs = resetEpochMs - Date.now();
  return Math.max(1, Math.ceil(diffMs / 1000));
}

/**
 * Enforces both per-client and global contact-form rate limits.
 *
 * In production, missing or unreachable Upstash Redis fails closed (`unavailable`)
 * so unthrottled requests are never forwarded to the email provider.
 */
export async function enforceContactRateLimit(
  trustedClientIp: string | null
): Promise<RateLimitOutcome> {
  const isProduction = process.env.NODE_ENV === "production";
  const clientKey = trustedClientIp
    ? hashClientIdentifier(trustedClientIp)
    : "unattributed-client";

  const upstash = getUpstashLimiters();

  if (!upstash) {
    if (isProduction) {
      return { status: "unavailable" };
    }

    const globalCheck = checkDevInMemoryBucket(
      "global",
      GLOBAL_RATE_LIMIT.requests,
      GLOBAL_RATE_LIMIT.windowMs
    );
    if (!globalCheck.success) {
      return {
        status: "limited",
        scope: "global",
        retryAfterSeconds: globalCheck.retryAfterSeconds,
      };
    }

    const clientCheck = checkDevInMemoryBucket(
      `client:${clientKey}`,
      CLIENT_RATE_LIMIT.requests,
      CLIENT_RATE_LIMIT.windowMs
    );
    if (!clientCheck.success) {
      return {
        status: "limited",
        scope: "client",
        retryAfterSeconds: clientCheck.retryAfterSeconds,
      };
    }

    return { status: "allowed" };
  }

  try {
    const [globalResult, clientResult] = await Promise.all([
      upstash.globalLimiter.limit("global"),
      upstash.clientLimiter.limit(clientKey),
    ]);

    if (!globalResult.success) {
      return {
        status: "limited",
        scope: "global",
        retryAfterSeconds: computeRetryAfterSeconds(globalResult.reset),
      };
    }

    if (!clientResult.success) {
      return {
        status: "limited",
        scope: "client",
        retryAfterSeconds: computeRetryAfterSeconds(clientResult.reset),
      };
    }

    return { status: "allowed" };
  } catch {
    // Always fail safely if the shared rate limiter cannot be reached.
    return { status: "unavailable" };
  }
}
