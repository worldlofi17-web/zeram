export const DEFAULT_SITE_ORIGIN = "https://www.zeram.online";
export const BRAND_NAME = "ZERAM";
export const BRAND_TAGLINE =
  "Building intelligent software. Engineering the future.";
export const BRAND_DESCRIPTION =
  "ZERAM builds software for business operations: AuditPulse AI for call quality, InvoicePulse AI for supplier invoice checks, ReturnPilot AI for Shopify returns on WhatsApp, and SayTrio for writing.";
export const BRAND_SHORT_DESCRIPTION =
  "Software for call quality reviews, supplier invoice checks, and Shopify returns on WhatsApp.";
export const PRODUCT_NAME = "AuditPulse AI";
export const INVOICEPULSE_PRODUCT_NAME = "InvoicePulse AI";
export const DEFAULT_PUBLIC_CONTACT_EMAIL = "zeram.alerts@gmail.com";

const BASIC_EMAIL_RE = /^[^\s@<>(),;:"[\]\\]+@[^\s@<>(),;:"[\]\\]+\.[^\s@<>(),;:"[\]\\]{2,}$/;
const NAMED_ADDRESS_RE =
  /^[^<>\r\n]{1,100}<([^\s@<>(),;:"[\]\\]+@[^\s@<>(),;:"[\]\\]+\.[^\s@<>(),;:"[\]\\]{2,})>$/;

function hasControlChars(value: string): boolean {
  return /[\r\n\0]/.test(value);
}

/**
 * Normalizes a configured origin string into a scheme + host (+ optional port) origin.
 * Never returns trailing slashes, paths, credentials, or wildcard origins.
 */
export function parseValidOrigin(raw: string | undefined): string | null {
  if (!raw) return null;
  const trimmed = raw.trim();
  if (!trimmed || trimmed.includes("*") || hasControlChars(trimmed)) {
    return null;
  }

  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
      return null;
    }
    if (parsed.username || parsed.password) {
      return null;
    }
    // Only permit http:// for explicit local loopback origins.
    if (
      parsed.protocol === "http:" &&
      parsed.hostname !== "localhost" &&
      parsed.hostname !== "127.0.0.1"
    ) {
      return null;
    }
    return parsed.origin;
  } catch {
    return null;
  }
}

/**
 * Returns the canonical public site origin. Defaults to https://www.zeram.online.
 */
export function getSiteOrigin(): string {
  const configuredOrigin = parseValidOrigin(process.env.SITE_ORIGIN);
  // The apex domain redirects to www, including deployments with the old setting.
  if (configuredOrigin === "https://zeram.online") {
    return DEFAULT_SITE_ORIGIN;
  }
  return configuredOrigin ?? DEFAULT_SITE_ORIGIN;
}

/**
 * Returns the configured canonical hostname (lowercase, without port).
 */
export function getCanonicalHostname(): string {
  return new URL(getSiteOrigin()).hostname.toLowerCase();
}

/**
 * Validates a configured product app URL strictly as an HTTPS URL with no
 * embedded credentials. Returns null if absent or invalid so callers safely
 * omit external app links.
 */
function parseHttpsAppUrl(raw: string | undefined): string | null {
  const trimmed = raw?.trim();
  if (!trimmed || hasControlChars(trimmed)) return null;

  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== "https:") return null;
    if (parsed.username || parsed.password) return null;
    if (!parsed.hostname || !parsed.hostname.includes(".")) return null;
    // Reject localhost/loopback/IP literals for external production app URLs.
    if (
      parsed.hostname === "localhost" ||
      /^\d{1,3}(\.\d{1,3}){3}$/.test(parsed.hostname) ||
      parsed.hostname.startsWith("[")
    ) {
      return null;
    }
    return parsed.toString();
  } catch {
    return null;
  }
}

/**
 * Returns the configured AuditPulse AI application URL or its production default.
 */
export function getAuditPulseAppUrl(): string {
  const configuredUrl = parseHttpsAppUrl(process.env.AUDITPULSE_APP_URL);
  // Ignore stale overrides pointing to the previous production hostname.
  if (configuredUrl && !["auditzeram.online", "www.auditzeram.online"].includes(new URL(configuredUrl).hostname)) {
    return configuredUrl;
  }
  return "https://www.zeramaudit.online/login";
}

/**
 * Returns the configured InvoicePulse AI application URL or its production default.
 */
export function getInvoicePulseAppUrl(): string {
  return parseHttpsAppUrl(process.env.NEXT_PUBLIC_INVOICEPULSE_URL) ?? "https://invoice-pulse-ai.vercel.app/dashboard";
}

/**
 * Validates a plain email address without display name or control chars.
 */
export function parsePlainEmail(raw: string | undefined): string | null {
  if (!raw) return null;
  const trimmed = raw.trim();
  if (!trimmed || trimmed.length > 254 || hasControlChars(trimmed)) {
    return null;
  }
  return BASIC_EMAIL_RE.test(trimmed) ? trimmed : null;
}

/**
 * Validates an email address header accepted by Resend ("Name <email@domain>" or "email@domain").
 */
export function parseSenderOrRecipientAddress(
  raw: string | undefined
): string | null {
  if (!raw) return null;
  const trimmed = raw.trim();
  if (!trimmed || trimmed.length > 320 || hasControlChars(trimmed)) {
    return null;
  }
  if (BASIC_EMAIL_RE.test(trimmed)) {
    return trimmed;
  }
  const namedMatch = NAMED_ADDRESS_RE.exec(trimmed);
  if (namedMatch?.[1] && namedMatch[1].length <= 254) {
    return trimmed;
  }
  return null;
}

/**
 * Returns the configured public business contact email. Falls back to the
 * brand's published contact address when no valid override is configured.
 */
export function getPublicContactEmail(): string | null {
  return parsePlainEmail(process.env.PUBLIC_CONTACT_EMAIL) ?? DEFAULT_PUBLIC_CONTACT_EMAIL;
}

export interface EmailDeliveryConfig {
  apiKey: string;
  from: string;
  to: string;
}

/**
 * Reads and validates server-only Resend delivery settings.
 * Returns null if any required setting is missing or invalid.
 */
export function getEmailDeliveryConfig(): EmailDeliveryConfig | null {
  const apiKey = process.env.RESEND_API_KEY?.trim() ?? "";
  const from = parseSenderOrRecipientAddress(process.env.CONTACT_FROM_EMAIL);
  const to = parsePlainEmail(process.env.CONTACT_TO_EMAIL);

  if (!apiKey || apiKey.length < 8 || hasControlChars(apiKey) || !from || !to) {
    return null;
  }

  return { apiKey, from, to };
}

export interface RateLimitConfig {
  url: string;
  token: string;
}

/**
 * Reads and validates Upstash Redis REST configuration.
 * Only permits https:// URLs in general, or loopback http:// for local mock testing.
 */
export function getRateLimitConfig(): RateLimitConfig | null {
  const rawUrl = process.env.UPSTASH_REDIS_REST_URL?.trim() ?? "";
  const token = process.env.UPSTASH_REDIS_REST_TOKEN?.trim() ?? "";

  if (!rawUrl || !token || hasControlChars(rawUrl) || hasControlChars(token)) {
    return null;
  }

  try {
    const parsed = new URL(rawUrl);
    const isLoopback =
      parsed.hostname === "127.0.0.1" || parsed.hostname === "localhost";
    if (parsed.protocol !== "https:" && !(parsed.protocol === "http:" && isLoopback)) {
      return null;
    }
    if (parsed.username || parsed.password) {
      return null;
    }
    return { url: parsed.toString().replace(/\/+$/, ""), token };
  } catch {
    return null;
  }
}

/**
 * Determines whether the current deployment should be kept out of search indexing.
 * Returns true for Vercel preview deployments or non-canonical hostnames.
 */
export function isPreviewDeployment(requestHost?: string | null): boolean {
  const vercelEnv = process.env.VERCEL_ENV?.toLowerCase();
  if (vercelEnv === "preview" || vercelEnv === "development") {
    return true;
  }

  if (requestHost) {
    const hostWithoutPort = requestHost.split(",")[0]?.split(":")[0]?.trim().toLowerCase() ?? "";
    const canonicalHost = getCanonicalHostname();
    if (
      hostWithoutPort &&
      hostWithoutPort !== canonicalHost &&
      hostWithoutPort !== "localhost" &&
      hostWithoutPort !== "127.0.0.1"
    ) {
      return true;
    }
  }

  return false;
}
