/**
 * Builds the static Content-Security-Policy header for pages.
 *
 * Pages are statically rendered and cached at the CDN edge, so a per-request
 * nonce cannot be used (it would force every page to render on demand). Inline
 * scripts and styles are therefore permitted because Next.js emits inline
 * bootstrap/hydration tags and inline JSON-LD blocks. External scripts remain
 * restricted to same-origin sources, and `object-src`, framing, and form
 * targets stay locked down.
 */
export function buildPageCspHeader(options: { isHttps: boolean }): string {
  const { isHttps } = options;

  const directives = [
    "default-src 'self'",
    // React uses eval to reconstruct stack traces during development.
    process.env.NODE_ENV === "development"
      ? "script-src 'self' 'unsafe-inline' 'unsafe-eval'"
      : "script-src 'self' 'unsafe-inline'",
    "script-src-attr 'none'",
    "style-src 'self' 'unsafe-inline'",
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
