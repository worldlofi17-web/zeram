/**
 * Generates a cryptographically strong 128-bit base64 nonce per request.
 * Uses standard Web Crypto so it works cleanly across runtimes.
 */
export function generateCspNonce(): string {
  const bytes = new Uint8Array(16);
  crypto.getRandomValues(bytes);
  let binary = "";
  for (let i = 0; i < bytes.length; i += 1) {
    binary += String.fromCharCode(bytes[i]!);
  }
  return btoa(binary);
}

/**
 * Builds a strict Content-Security-Policy header compatible with Next.js 16
 * nonce-based SSR rendering.
 *
 * Production scripts allow only `'self'`, the per-request `'nonce-...'`, and
 * `'strict-dynamic'` — never `'unsafe-eval'` or blanket `'unsafe-inline'`.
 */
export function buildPageCspHeader(options: {
  nonce: string;
  isDev: boolean;
  isHttps: boolean;
}): string {
  const { nonce, isDev, isHttps } = options;

  const scriptSrc = isDev
    ? `'self' 'nonce-${nonce}' 'strict-dynamic' 'unsafe-eval'`
    : `'self' 'nonce-${nonce}' 'strict-dynamic'`;

  const directives = [
    "default-src 'self'",
    `script-src ${scriptSrc}`,
    "script-src-attr 'none'",
    `style-src 'self' 'nonce-${nonce}'`,
    `style-src-elem 'self' 'nonce-${nonce}'`,
    // Allow internal framework inline style attributes (e.g. Next.js route announcer)
    // while keeping all <style> elements strictly nonce-restricted.
    "style-src-attr 'unsafe-inline'",
    "img-src 'self' data:",
    "font-src 'self'",
    "connect-src 'self'",
    "object-src 'none'",
    "media-src 'none'",
    "frame-src 'none'",
    "worker-src 'self'",
    "manifest-src 'self'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'none'",
  ];

  if (isHttps) {
    directives.push("upgrade-insecure-requests");
  }

  return directives.join("; ");
}

export const API_CSP_HEADER = "default-src 'none'; frame-ancestors 'none'";

export const PERMISSIONS_POLICY_HEADER =
  "camera=(), microphone=(), geolocation=(), payment=(), usb=(), browsing-topics=()";
