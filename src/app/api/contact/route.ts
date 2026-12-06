import { NextResponse } from "next/server";
import {
  CONTACT_LIMITS,
  contactPayloadSchema,
  extractFieldErrors,
  type ContactFieldErrors,
} from "@/lib/contact-schema";
import { API_CSP_HEADER } from "@/lib/csp";
import { sendContactInquiryEmail } from "@/lib/email";
import { enforceContactRateLimit } from "@/lib/rate-limit";
import {
  getTrustedClientIp,
  isSameOriginRequest,
  readLimitedJsonBody,
} from "@/lib/security";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type ContactEventCode =
  | "origin_rejected"
  | "unsupported_media_type"
  | "payload_too_large"
  | "invalid_json"
  | "rate_limit_unavailable"
  | "rate_limited_client"
  | "rate_limited_global"
  | "validation_rejected"
  | "delivery_unconfigured"
  | "delivery_failed"
  | "delivery_accepted";

/**
 * Logs only coarse operational status tokens and HTTP status codes.
 * Never logs secrets, client IPs, visitor contact details, or message bodies.
 */
function logContactEvent(event: ContactEventCode, status: number): void {
  const entry = JSON.stringify({
    scope: "api.contact",
    event,
    status,
    timestamp: new Date().toISOString(),
  });
  if (status >= 500) {
    console.error(entry);
  } else {
    console.info(entry);
  }
}

interface ContactErrorResponse {
  ok: false;
  code:
    | "FORBIDDEN_ORIGIN"
    | "UNSUPPORTED_CONTENT_TYPE"
    | "PAYLOAD_TOO_LARGE"
    | "INVALID_JSON"
    | "VALIDATION_ERROR"
    | "RATE_LIMITED"
    | "SERVICE_UNAVAILABLE"
    | "DELIVERY_FAILED";
  message: string;
  fieldErrors?: ContactFieldErrors;
  retryAfterSeconds?: number;
}

function jsonResponse(
  body: { ok: true; message: string } | ContactErrorResponse,
  status: number,
  extraHeaders?: Record<string, string>
): NextResponse {
  const response = NextResponse.json(body, { status });
  response.headers.set("Cache-Control", "no-store");
  response.headers.set("Content-Security-Policy", API_CSP_HEADER);
  response.headers.set("X-Content-Type-Options", "nosniff");
  response.headers.set("Referrer-Policy", "no-referrer");
  response.headers.set("Vary", "Origin");
  if (extraHeaders) {
    for (const [key, value] of Object.entries(extraHeaders)) {
      response.headers.set(key, value);
    }
  }
  return response;
}

export async function POST(request: Request): Promise<NextResponse> {
  // 1. Same-origin verification based on explicitly configured deployment origins.
  if (!isSameOriginRequest(request)) {
    logContactEvent("origin_rejected", 403);
    return jsonResponse(
      {
        ok: false,
        code: "FORBIDDEN_ORIGIN",
        message: "This request could not be accepted from the current origin.",
      },
      403
    );
  }

  // 2. Enforce strict content-type and small request body size limit before processing.
  const bodyResult = await readLimitedJsonBody(
    request,
    CONTACT_LIMITS.maxBodyBytes
  );
  if (!bodyResult.ok) {
    if (bodyResult.reason === "unsupported_content_type") {
      logContactEvent("unsupported_media_type", 415);
      return jsonResponse(
        {
          ok: false,
          code: "UNSUPPORTED_CONTENT_TYPE",
          message: "Requests must be submitted as JSON.",
        },
        415
      );
    }
    if (bodyResult.reason === "too_large") {
      logContactEvent("payload_too_large", 413);
      return jsonResponse(
        {
          ok: false,
          code: "PAYLOAD_TOO_LARGE",
          message:
            "Your inquiry exceeds the maximum allowed size. Please shorten your message and try again.",
        },
        413
      );
    }
    logContactEvent("invalid_json", 400);
    return jsonResponse(
      {
        ok: false,
        code: "INVALID_JSON",
        message: "We could not read your request. Please try again.",
      },
      400
    );
  }

  // 3. Enforce shared per-client and global rate limits (fails safely in production).
  const trustedIp = getTrustedClientIp(request);
  const rateLimitOutcome = await enforceContactRateLimit(trustedIp);

  if (rateLimitOutcome.status === "unavailable") {
    logContactEvent("rate_limit_unavailable", 503);
    return jsonResponse(
      {
        ok: false,
        code: "SERVICE_UNAVAILABLE",
        message:
          "Inquiry submission is temporarily unavailable. Please try again later.",
      },
      503
    );
  }

  if (rateLimitOutcome.status === "limited") {
    logContactEvent(
      rateLimitOutcome.scope === "global"
        ? "rate_limited_global"
        : "rate_limited_client",
      429
    );
    return jsonResponse(
      {
        ok: false,
        code: "RATE_LIMITED",
        message:
          "Too many inquiries have been submitted recently. Please wait and try again.",
        retryAfterSeconds: rateLimitOutcome.retryAfterSeconds,
      },
      429,
      {
        "Retry-After": String(rateLimitOutcome.retryAfterSeconds),
      }
    );
  }

  // 4. Validate payload with Zod (explicit length limits & allowlisted interest).
  const parsed = contactPayloadSchema.safeParse(bodyResult.data);
  if (!parsed.success) {
    logContactEvent("validation_rejected", 400);
    const fieldErrors = extractFieldErrors(parsed.error.issues);
    return jsonResponse(
      {
        ok: false,
        code: "VALIDATION_ERROR",
        message: "Please review the highlighted fields and try again.",
        fieldErrors,
      },
      400
    );
  }

  // 5. Honeypot check: refuse delivery with a generic error without revealing bot-detection details
  //    and without reporting a false success message.
  if (parsed.data.website.trim().length > 0) {
    logContactEvent("validation_rejected", 400);
    return jsonResponse(
      {
        ok: false,
        code: "VALIDATION_ERROR",
        message:
          "We could not submit your inquiry. Please review your details and try again.",
      },
      400
    );
  }

  // 6. Deliver via Resend as plain text (no database storage, no auto-reply).
  const delivery = await sendContactInquiryEmail(parsed.data);

  if (!delivery.ok) {
    if (delivery.code === "unconfigured") {
      logContactEvent("delivery_unconfigured", 503);
      return jsonResponse(
        {
          ok: false,
          code: "SERVICE_UNAVAILABLE",
          message:
            "Online inquiry delivery is not currently available. Please try again later.",
        },
        503
      );
    }

    logContactEvent("delivery_failed", 502);
    return jsonResponse(
      {
        ok: false,
        code: "DELIVERY_FAILED",
        message:
          "We could not deliver your inquiry right now. Your entries have been kept—please try again.",
      },
      502
    );
  }

  logContactEvent("delivery_accepted", 200);
  return jsonResponse(
    {
      ok: true,
      message:
        "Your inquiry has been sent to the ZERAM team. We will respond using your work email address.",
    },
    200
  );
}

function methodNotAllowed(): NextResponse {
  const response = NextResponse.json(
    { ok: false, message: "Method not allowed." },
    { status: 405 }
  );
  response.headers.set("Allow", "POST");
  response.headers.set("Cache-Control", "no-store");
  response.headers.set("Content-Security-Policy", API_CSP_HEADER);
  response.headers.set("X-Content-Type-Options", "nosniff");
  return response;
}

export const GET = methodNotAllowed;
export const PUT = methodNotAllowed;
export const PATCH = methodNotAllowed;
export const DELETE = methodNotAllowed;
export const OPTIONS = methodNotAllowed;
