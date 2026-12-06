import { createHash } from "node:crypto";
import { isIP } from "node:net";
import { getSiteOrigin, parseValidOrigin } from "./config";

const DEV_ORIGINS = [
  "http://localhost:3000",
  "http://127.0.0.1:3000",
] as const;

/**
 * Computes the explicit set of allowed same-origin request origins.
 * Never uses wildcard origins.
 */
export function getAllowedOrigins(): Set<string> {
  const allowed = new Set<string>();

  const configuredOrigin = getSiteOrigin();
  allowed.add(configuredOrigin);

  // Explicit Vercel deployment URLs (preview / branch / production hostnames).
  const vercelHostCandidates = [
    process.env.VERCEL_URL,
    process.env.VERCEL_BRANCH_URL,
    process.env.VERCEL_PROJECT_PRODUCTION_URL,
  ];
  for (const host of vercelHostCandidates) {
    if (!host) continue;
    const candidate = host.startsWith("https://")
      ? host
      : `https://${host.trim()}`;
    const parsed = parseValidOrigin(candidate);
    if (parsed) {
      allowed.add(parsed);
    }
  }

  // Keep development origins explicit and active only outside production.
  if (process.env.NODE_ENV === "development") {
    for (const devOrigin of DEV_ORIGINS) {
      allowed.add(devOrigin);
    }
  }

  return allowed;
}

/**
 * Verifies that a mutating API request comes from an allowed same-origin page.
 * Rejects missing Origin, null Origin, foreign origins, and cross-site Fetch metadata.
 */
export function isSameOriginRequest(request: Request): boolean {
  const secFetchSite = request.headers.get("sec-fetch-site")?.trim().toLowerCase();
  if (secFetchSite && secFetchSite !== "same-origin") {
    return false;
  }

  const rawOrigin = request.headers.get("origin");
  if (!rawOrigin || rawOrigin.trim().toLowerCase() === "null") {
    return false;
  }

  const parsedOrigin = parseValidOrigin(rawOrigin);
  if (!parsedOrigin) {
    return false;
  }

  const allowed = getAllowedOrigins();
  return allowed.has(parsedOrigin);
}

function extractValidIp(raw: string | null): string | null {
  if (!raw) return null;
  const first = raw.split(",")[0]?.trim() ?? "";
  if (!first || first.length > 45) return null;
  // Strip IPv4 port if appended (e.g. "203.0.113.10:12345").
  const withoutPort =
    first.includes(".") && first.includes(":") && !first.startsWith("[")
      ? first.split(":")[0] ?? ""
      : first.replace(/^\[|\]$/g, "");
  return isIP(withoutPort) !== 0 ? withoutPort : null;
}

/**
 * Extracts the client IP using deployment-trusted proxy headers.
 * On Vercel, x-vercel-forwarded-for and x-real-ip are overwritten by the edge.
 */
export function getTrustedClientIp(request: Request): string | null {
  const vercelIp = extractValidIp(request.headers.get("x-vercel-forwarded-for"));
  if (vercelIp) return vercelIp;

  const realIp = extractValidIp(request.headers.get("x-real-ip"));
  if (realIp) return realIp;

  if (process.env.VERCEL === "1") {
    const forwardedIp = extractValidIp(request.headers.get("x-forwarded-for"));
    if (forwardedIp) return forwardedIp;
  }

  if (process.env.NODE_ENV === "development") {
    return "127.0.0.1";
  }

  return null;
}

/**
 * One-way SHA-256 hash of a client IP so raw visitor IPs are neither logged
 * nor persisted in plain text in rate-limit keys.
 */
export function hashClientIdentifier(ip: string): string {
  return createHash("sha256").update(`zeram-contact-ip:v1:${ip}`).digest("hex").slice(0, 32);
}

export function hashIdempotencyKey(rawKey: string): string {
  return createHash("sha256").update(`zeram-contact-idem:v1:${rawKey}`).digest("hex").slice(0, 40);
}

export type ReadBodyResult =
  | { ok: true; data: unknown }
  | { ok: false; reason: "too_large" | "invalid_json" | "unsupported_content_type" };

/**
 * Reads a JSON request body while strictly enforcing a byte size cap on both
 * Content-Length and streamed body bytes to prevent oversized chunked payloads.
 */
export async function readLimitedJsonBody(
  request: Request,
  maxBytes: number
): Promise<ReadBodyResult> {
  const contentType = request.headers.get("content-type")?.toLowerCase() ?? "";
  if (!contentType.includes("application/json")) {
    return { ok: false, reason: "unsupported_content_type" };
  }

  const contentLengthHeader = request.headers.get("content-length");
  if (contentLengthHeader !== null) {
    const declaredLength = Number(contentLengthHeader);
    if (!Number.isFinite(declaredLength) || declaredLength < 0) {
      return { ok: false, reason: "invalid_json" };
    }
    if (declaredLength > maxBytes) {
      return { ok: false, reason: "too_large" };
    }
  }

  if (!request.body) {
    return { ok: false, reason: "invalid_json" };
  }

  const reader = request.body.getReader();
  const chunks: Uint8Array[] = [];
  let totalBytes = 0;

  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      if (!value) continue;

      totalBytes += value.byteLength;
      if (totalBytes > maxBytes) {
        await reader.cancel().catch(() => undefined);
        return { ok: false, reason: "too_large" };
      }
      chunks.push(value);
    }
  } catch {
    return { ok: false, reason: "invalid_json" };
  }

  if (totalBytes === 0) {
    return { ok: false, reason: "invalid_json" };
  }

  const combined = new Uint8Array(totalBytes);
  let offset = 0;
  for (const chunk of chunks) {
    combined.set(chunk, offset);
    offset += chunk.byteLength;
  }

  try {
    const text = new TextDecoder("utf-8", { fatal: true }).decode(combined);
    const parsed: unknown = JSON.parse(text);
    if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
      return { ok: false, reason: "invalid_json" };
    }
    return { ok: true, data: parsed };
  } catch {
    return { ok: false, reason: "invalid_json" };
  }
}

/**
 * Safely serializes JSON-LD so `<` cannot terminate the enclosing script tag.
 */
export function serializeJsonLd(data: Record<string, unknown>): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
