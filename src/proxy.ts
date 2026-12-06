import { NextResponse, type NextRequest } from "next/server";
import { getCanonicalHostname, isPreviewDeployment } from "@/lib/config";
import {
  API_CSP_HEADER,
  PERMISSIONS_POLICY_HEADER,
  buildPageCspHeader,
  generateCspNonce,
} from "@/lib/csp";

function getRequestHost(request: NextRequest): string {
  const forwardedHost = request.headers.get("x-forwarded-host");
  const hostHeader = request.headers.get("host");
  const candidate = (forwardedHost ?? hostHeader ?? request.nextUrl.host ?? "")
    .split(",")[0]
    ?.trim()
    .toLowerCase();
  return candidate ?? "";
}

function isRequestHttps(request: NextRequest): boolean {
  const forwardedProto = request.headers
    .get("x-forwarded-proto")
    ?.split(",")[0]
    ?.trim()
    .toLowerCase();
  if (forwardedProto) {
    return forwardedProto === "https";
  }
  return request.nextUrl.protocol === "https:";
}

function setCommonSecurityHeaders(
  response: NextResponse,
  requestHost: string,
  isHttps: boolean
): void {
  response.headers.set("X-Content-Type-Options", "nosniff");
  response.headers.set("X-Frame-Options", "DENY");
  response.headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
  response.headers.set("Permissions-Policy", PERMISSIONS_POLICY_HEADER);
  response.headers.set("Cross-Origin-Opener-Policy", "same-origin");

  // Apply HSTS strictly on the canonical HTTPS domain without includeSubDomains.
  const hostWithoutPort = requestHost.split(":")[0]?.toLowerCase() ?? "";
  const canonicalHost = getCanonicalHostname();
  if (isHttps && hostWithoutPort === canonicalHost) {
    response.headers.set("Strict-Transport-Security", "max-age=31536000");
  }

  // Keep preview and non-canonical deployments out of search indexing.
  if (isPreviewDeployment(requestHost)) {
    response.headers.set("X-Robots-Tag", "noindex, nofollow, noarchive");
  }
}

export function proxy(request: NextRequest) {
  const requestHost = getRequestHost(request);
  const isHttps = isRequestHttps(request);
  const { pathname } = request.nextUrl;

  if (pathname.startsWith("/api/")) {
    const response = NextResponse.next();
    response.headers.set("Content-Security-Policy", API_CSP_HEADER);
    response.headers.set("Cache-Control", "no-store");
    setCommonSecurityHeaders(response, requestHost, isHttps);
    return response;
  }

  const nonce = generateCspNonce();
  const isDev = process.env.NODE_ENV === "development";
  const cspHeader = buildPageCspHeader({ nonce, isDev, isHttps });

  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-nonce", nonce);
  requestHeaders.set("Content-Security-Policy", cspHeader);

  const response = NextResponse.next({
    request: {
      headers: requestHeaders,
    },
  });

  response.headers.set("Content-Security-Policy", cspHeader);
  setCommonSecurityHeaders(response, requestHost, isHttps);

  return response;
}

export const config = {
  matcher: [
    {
      source:
        "/((?!_next/static|_next/image|favicon.ico|icon|apple-icon|opengraph-image|twitter-image|sitemap.xml|robots.txt).*)",
      missing: [
        { type: "header", key: "next-router-prefetch" },
        { type: "header", key: "purpose", value: "prefetch" },
      ],
    },
  ],
};
