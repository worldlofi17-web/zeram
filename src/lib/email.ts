import { randomUUID } from "node:crypto";
import { Resend } from "resend";
import { BRAND_NAME, getEmailDeliveryConfig, getSiteOrigin } from "./config";
import {
  INTEREST_LABELS,
  PRODUCT_LABELS,
  type ValidatedContactPayload,
} from "./contact-schema";
import { hashIdempotencyKey } from "./security";

export type SendContactEmailResult =
  | { ok: true; providerMessageId: string }
  | { ok: false; code: "unconfigured" | "provider_error" };

/**
 * Formats visitor input strictly as plain text. No HTML is rendered or sent.
 * Application controls the subject line and structural framing.
 */
export function buildPlainTextInquiryEmail(
  payload: ValidatedContactPayload,
  submittedAtIso: string
): { subject: string; text: string } {
  const interestLabel = INTEREST_LABELS[payload.interest];
  const productLabel = payload.product
    ? PRODUCT_LABELS[payload.product]
    : "Not specified";
  const subject = `[${BRAND_NAME} Inquiry — ${interestLabel}]`;

  const lines = [
    `${BRAND_NAME} website inquiry`,
    `Origin: ${getSiteOrigin()}`,
    `Received: ${submittedAtIso}`,
    "",
    "----------------------------------------",
    `Interest: ${interestLabel}`,
    `Product: ${productLabel}`,
    `Full name: ${payload.fullName}`,
    `Work email: ${payload.workEmail}`,
    `Company: ${payload.company}`,
    "----------------------------------------",
    "",
    "Message:",
    payload.message,
    "",
    "----------------------------------------",
    "This plain-text message was sent via the ZERAM contact form.",
    "Reply directly to respond to the sender (Reply-To is set to the work email above).",
  ];

  return { subject, text: lines.join("\n") };
}

/**
 * Sends a contact inquiry via Resend using server-only credentials, plain-text body,
 * validated visitor Reply-To, and provider-supported Idempotency-Key for safe retries.
 *
 * Returns `{ ok: true }` ONLY when Resend accepts the request and returns a message ID.
 */
export async function sendContactInquiryEmail(
  payload: ValidatedContactPayload
): Promise<SendContactEmailResult> {
  const config = getEmailDeliveryConfig();
  if (!config) {
    return { ok: false, code: "unconfigured" };
  }

  const submittedAtIso = new Date().toISOString();
  const { subject, text } = buildPlainTextInquiryEmail(payload, submittedAtIso);

  const stableKey = payload.idempotencyKey
    ? `zeram-contact-${hashIdempotencyKey(payload.idempotencyKey)}`
    : `zeram-contact-${randomUUID()}`;

  const resend = new Resend(config.apiKey);

  let timeoutHandle: ReturnType<typeof setTimeout> | undefined;
  try {
    const sendPromise = resend.emails.send(
      {
        from: config.from,
        to: [config.to],
        replyTo: payload.workEmail,
        subject,
        text,
      },
      {
        idempotencyKey: stableKey,
      }
    );

    const timeoutPromise = new Promise<never>((_, reject) => {
      timeoutHandle = setTimeout(() => {
        reject(new Error("timeout"));
      }, 12_000);
    });

    const response = await Promise.race([sendPromise, timeoutPromise]);

    if (response.error || !response.data?.id) {
      return { ok: false, code: "provider_error" };
    }

    return { ok: true, providerMessageId: response.data.id };
  } catch {
    return { ok: false, code: "provider_error" };
  } finally {
    if (timeoutHandle) {
      clearTimeout(timeoutHandle);
    }
  }
}
