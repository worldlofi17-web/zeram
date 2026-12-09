"use client";

import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  Mail,
  RotateCcw,
  Send,
} from "lucide-react";
import {
  CONTACT_FIELD_ORDER,
  CONTACT_LIMITS,
  INTEREST_LABELS,
  INTEREST_OPTIONS,
  PRODUCT_LABELS,
  PRODUCT_OPTIONS,
  contactPayloadSchema,
  extractFieldErrors,
  type ContactFieldErrors,
  type ContactFieldName,
  type InterestValue,
  type ProductValue,
} from "@/lib/contact-schema";

interface ContactFormProps {
  initialInterest: InterestValue | "";
  initialProduct: ProductValue | "";
  publicContactEmail: string | null;
}

interface FormValues {
  fullName: string;
  workEmail: string;
  company: string;
  interest: InterestValue | "";
  product: ProductValue | "";
  message: string;
  website: string;
}

type SubmissionState =
  | { kind: "idle" }
  | { kind: "pending" }
  | {
      kind: "success";
      interestLabel: string;
      productLabel: string | null;
      message: string;
    }
  | {
      kind: "error";
      message: string;
      canRetry: boolean;
      retryAfterSeconds?: number;
    };

function createIdempotencyKey(): string {
  if (
    typeof crypto !== "undefined" &&
    typeof crypto.randomUUID === "function"
  ) {
    return crypto.randomUUID();
  }
  return `zeram_${Date.now()}_${Math.random().toString(36).slice(2, 14)}`;
}

export function ContactForm({
  initialInterest,
  initialProduct,
  publicContactEmail,
}: ContactFormProps) {
  const idPrefix = useId();
  const [values, setValues] = useState<FormValues>({
    fullName: "",
    workEmail: "",
    company: "",
    interest: initialInterest,
    product: initialProduct,
    message: "",
    website: "",
  });
  const [prevInitialInterest, setPrevInitialInterest] = useState<
    InterestValue | ""
  >(initialInterest);
  const [prevInitialProduct, setPrevInitialProduct] = useState<
    ProductValue | ""
  >(initialProduct);
  const [fieldErrors, setFieldErrors] = useState<ContactFieldErrors>({});
  const [status, setStatus] = useState<SubmissionState>({ kind: "idle" });

  if (
    initialInterest !== prevInitialInterest ||
    initialProduct !== prevInitialProduct
  ) {
    setPrevInitialInterest(initialInterest);
    setPrevInitialProduct(initialProduct);
    setValues((prev) => ({
      ...prev,
      interest: initialInterest,
      product: initialProduct,
    }));
  }

  // Keeps the exact same Idempotency-Key across retries of the same payload.
  const idempotencyKeyRef = useRef<string>("");
  // Prevents double submission even before React flushes disabled state.
  const isSubmittingRef = useRef<boolean>(false);
  const hadAttemptRef = useRef<boolean>(false);

  const successHeadingRef = useRef<HTMLHeadingElement>(null);
  const fieldRefs = useRef<
    Record<
      ContactFieldName,
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement | null
    >
  >({
    fullName: null,
    workEmail: null,
    company: null,
    interest: null,
    product: null,
    message: null,
  });

  useEffect(() => {
    if (status.kind === "success") {
      successHeadingRef.current?.focus();
    }
  }, [status.kind]);

  function focusFirstInvalidField(errors: ContactFieldErrors) {
    for (const fieldName of CONTACT_FIELD_ORDER) {
      if (errors[fieldName]) {
        const element = fieldRefs.current[fieldName];
        if (element) {
          element.focus();
        }
        return;
      }
    }
  }

  function updateField<K extends keyof FormValues>(
    field: K,
    nextValue: FormValues[K]
  ) {
    setValues((prev) => ({ ...prev, [field]: nextValue }));

    if (field !== "website" && fieldErrors[field as ContactFieldName]) {
      setFieldErrors((prev) => {
        const copy = { ...prev };
        delete copy[field as ContactFieldName];
        return copy;
      });
    }

    // Payload changed after a failed attempt, so allocate a new idempotency key next time.
    if (hadAttemptRef.current) {
      idempotencyKeyRef.current = "";
      hadAttemptRef.current = false;
    }

    if (status.kind === "error") {
      setStatus({ kind: "idle" });
    }
  }

  async function submitInquiry(isRetry = false) {
    if (isSubmittingRef.current) {
      return;
    }

    const clientCheck = contactPayloadSchema.safeParse({
      fullName: values.fullName,
      workEmail: values.workEmail,
      company: values.company,
      interest: values.interest,
      product: values.product,
      message: values.message,
      website: values.website,
    });

    if (!clientCheck.success) {
      const nextErrors = extractFieldErrors(clientCheck.error.issues);
      setFieldErrors(nextErrors);
      setStatus({
        kind: "error",
        message: "Please review the highlighted fields before submitting.",
        canRetry: false,
      });
      focusFirstInvalidField(nextErrors);
      return;
    }

    if (!isRetry || !idempotencyKeyRef.current) {
      idempotencyKeyRef.current = createIdempotencyKey();
    }

    isSubmittingRef.current = true;
    hadAttemptRef.current = true;
    setFieldErrors({});
    setStatus({ kind: "pending" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          fullName: values.fullName,
          workEmail: values.workEmail,
          company: values.company,
          interest: values.interest,
          product: values.product,
          message: values.message,
          website: values.website,
          idempotencyKey: idempotencyKeyRef.current,
        }),
      });

      interface ContactApiPayload {
        ok?: boolean;
        code?: string;
        message?: string;
        fieldErrors?: ContactFieldErrors;
        retryAfterSeconds?: number;
      }

      const rawPayload: unknown = await response.json().catch(() => null);
      const payload: ContactApiPayload | null =
        typeof rawPayload === "object" && rawPayload !== null
          ? (rawPayload as ContactApiPayload)
          : null;

      if (response.ok && payload?.ok === true) {
        const interestValue = values.interest as InterestValue;
        const productValue = values.product;
        idempotencyKeyRef.current = "";
        hadAttemptRef.current = false;
        setStatus({
          kind: "success",
          interestLabel: INTEREST_LABELS[interestValue],
          productLabel: productValue ? PRODUCT_LABELS[productValue] : null,
          message:
            payload.message ??
            "Your inquiry has been sent to the ZERAM team. We will reply to your work email address.",
        });
        return;
      }

      if (response.status === 400 && payload?.fieldErrors) {
        setFieldErrors(payload.fieldErrors);
        setStatus({
          kind: "error",
          message:
            payload.message ??
            "Please review the highlighted fields and try again.",
          canRetry: false,
        });
        focusFirstInvalidField(payload.fieldErrors);
        return;
      }

      if (response.status === 429) {
        const retryHeader = Number(response.headers.get("Retry-After"));
        const retrySeconds =
          typeof payload?.retryAfterSeconds === "number" &&
          payload.retryAfterSeconds > 0
            ? payload.retryAfterSeconds
            : Number.isFinite(retryHeader) && retryHeader > 0
              ? retryHeader
              : undefined;

        setStatus({
          kind: "error",
          message:
            payload?.message ??
            "Too many inquiries were submitted recently. Please wait before trying again.",
          canRetry: true,
          retryAfterSeconds: retrySeconds,
        });
        return;
      }

      setStatus({
        kind: "error",
        message:
          payload?.message ??
          "We could not deliver your inquiry right now. Your entries have been kept—please try again.",
        canRetry: response.status >= 500 || response.status === 408,
      });
    } catch {
      setStatus({
        kind: "error",
        message:
          "A network error prevented delivery. Your entries have been kept—check your connection and try again.",
        canRetry: true,
      });
    } finally {
      isSubmittingRef.current = false;
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void submitInquiry(false);
  }

  function handleResetForNewInquiry() {
    setValues({
      fullName: "",
      workEmail: "",
      company: "",
      interest: initialInterest,
      product: initialProduct,
      message: "",
      website: "",
    });
    setFieldErrors({});
    idempotencyKeyRef.current = "";
    hadAttemptRef.current = false;
    setStatus({ kind: "idle" });
  }

  if (status.kind === "success") {
    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-2xl border border-mint/35 bg-surface p-6 sm:p-8"
      >
        <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-mint/30 bg-mint/10 text-mint">
          <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
        </div>
        <h2
          ref={successHeadingRef}
          tabIndex={-1}
          className="mt-4 text-xl font-semibold tracking-tight text-ink focus:outline-none"
        >
          Inquiry submitted
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
          {status.message}
        </p>
        <dl className="mt-5 grid grid-cols-1 gap-3 rounded-xl border border-line bg-page/70 p-4 text-xs sm:grid-cols-2">
          <div>
            <dt className="text-ink-muted">Inquiry type</dt>
            <dd className="mt-0.5 font-medium text-ink">
              {status.interestLabel}
            </dd>
          </div>
          <div>
            <dt className="text-ink-muted">Product</dt>
            <dd className="mt-0.5 font-medium text-ink">
              {status.productLabel ?? "Not specified"}
            </dd>
          </div>
          <div>
            <dt className="text-ink-muted">Reply address</dt>
            <dd className="mt-0.5 font-mono text-ink">{values.workEmail}</dd>
          </div>
        </dl>
        <p className="mt-4 text-xs leading-relaxed text-ink-muted">
          No automated confirmation email is sent from this site. For pilot
          requests, data access and setup details are agreed separately with our
          team.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={handleResetForNewInquiry}
            className="inline-flex min-h-[40px] items-center justify-center rounded-lg border border-line bg-elevated px-4 py-2 text-sm font-medium text-ink transition-colors hover:border-line-strong hover:bg-subtle"
          >
            Send another inquiry
          </button>
          <Link
            href="/"
            className="inline-flex min-h-[40px] items-center justify-center rounded-lg px-4 py-2 text-sm font-medium text-ink-secondary transition-colors hover:text-ink"
          >
            Back to ZERAM home
          </Link>
        </div>
      </div>
    );
  }

  const isPending = status.kind === "pending";
  const messageLength = values.message.length;

  const fullNameId = `${idPrefix}-full-name`;
  const workEmailId = `${idPrefix}-work-email`;
  const companyId = `${idPrefix}-company`;
  const interestId = `${idPrefix}-interest`;
  const productId = `${idPrefix}-product`;
  const messageId = `${idPrefix}-message`;
  const messageHintId = `${idPrefix}-message-hint`;
  const websiteId = `${idPrefix}-website`;

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      aria-busy={isPending}
      className="rounded-2xl border border-line bg-surface p-6 sm:p-8"
    >
      {/* Accessible live status announcer */}
      <div className="sr-only" aria-live="polite" role="status">
        {isPending ? "Sending your inquiry to ZERAM. Please wait." : ""}
      </div>

      {status.kind === "error" ? (
        <div
          role="alert"
          aria-live="assertive"
          className="mb-6 rounded-xl border border-red-400/35 bg-red-400/[0.07] p-4 text-sm text-red-100"
        >
          <div className="flex items-start gap-3">
            <AlertCircle
              className="mt-0.5 h-4 w-4 shrink-0 text-red-300"
              aria-hidden="true"
            />
            <div className="min-w-0 flex-1">
              <p className="font-medium text-red-100">{status.message}</p>
              {status.retryAfterSeconds ? (
                <p className="mt-1 text-xs text-red-200/85">
                  Please wait approximately{" "}
                  {status.retryAfterSeconds >= 60
                    ? `${Math.ceil(status.retryAfterSeconds / 60)} minute${Math.ceil(status.retryAfterSeconds / 60) === 1 ? "" : "s"}`
                    : `${status.retryAfterSeconds} second${status.retryAfterSeconds === 1 ? "" : "s"}`}{" "}
                  before retrying.
                </p>
              ) : null}

              <div className="mt-3 flex flex-wrap items-center gap-3">
                {status.canRetry ? (
                  <button
                    type="button"
                    disabled={isPending}
                    onClick={() => void submitInquiry(true)}
                    className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-red-300/35 bg-red-400/15 px-3 py-1.5 text-xs font-semibold text-red-50 transition-colors hover:bg-red-400/25 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Retry submission</span>
                  </button>
                ) : null}

                {publicContactEmail ? (
                  <a
                    href={`mailto:${publicContactEmail}`}
                    className="inline-flex min-h-[36px] items-center gap-1.5 text-xs font-medium text-mint underline-offset-4 hover:underline"
                  >
                    <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Email {publicContactEmail}</span>
                  </a>
                ) : null}
              </div>
            </div>
          </div>
        </div>
      ) : null}

      {/* Hidden honeypot field (visually hidden, excluded from tab order & screen readers) */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor={websiteId}>Website</label>
        <input
          id={websiteId}
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={values.website}
          onChange={(e) => updateField("website", e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        {/* Full name */}
        <div>
          <label
            htmlFor={fullNameId}
            className="block text-sm font-medium text-ink"
          >
            Full name{" "}
            <span className="text-mint" aria-hidden="true">
              *
            </span>
          </label>
          <input
            ref={(el) => {
              fieldRefs.current.fullName = el;
            }}
            id={fullNameId}
            name="fullName"
            type="text"
            required
            autoComplete="name"
            maxLength={CONTACT_LIMITS.fullNameMax}
            disabled={isPending}
            value={values.fullName}
            onChange={(e) => updateField("fullName", e.target.value)}
            aria-invalid={Boolean(fieldErrors.fullName) || undefined}
            aria-describedby={
              fieldErrors.fullName ? `${fullNameId}-error` : undefined
            }
            placeholder="Alex Rivera"
            className={`mt-2 block h-11 w-full rounded-lg border bg-page px-3.5 text-sm text-ink placeholder:text-ink-muted/70 transition-colors disabled:opacity-60 ${
              fieldErrors.fullName
                ? "border-red-400/70"
                : "border-line hover:border-line-strong focus:border-mint"
            }`}
          />
          {fieldErrors.fullName ? (
            <p
              id={`${fullNameId}-error`}
              className="mt-1.5 text-xs text-red-300"
            >
              {fieldErrors.fullName}
            </p>
          ) : null}
        </div>

        {/* Work email */}
        <div>
          <label
            htmlFor={workEmailId}
            className="block text-sm font-medium text-ink"
          >
            Work email{" "}
            <span className="text-mint" aria-hidden="true">
              *
            </span>
          </label>
          <input
            ref={(el) => {
              fieldRefs.current.workEmail = el;
            }}
            id={workEmailId}
            name="workEmail"
            type="email"
            required
            autoComplete="email"
            maxLength={CONTACT_LIMITS.workEmailMax}
            disabled={isPending}
            value={values.workEmail}
            onChange={(e) => updateField("workEmail", e.target.value)}
            aria-invalid={Boolean(fieldErrors.workEmail) || undefined}
            aria-describedby={
              fieldErrors.workEmail ? `${workEmailId}-error` : undefined
            }
            placeholder="alex@company.com"
            className={`mt-2 block h-11 w-full rounded-lg border bg-page px-3.5 text-sm text-ink placeholder:text-ink-muted/70 transition-colors disabled:opacity-60 ${
              fieldErrors.workEmail
                ? "border-red-400/70"
                : "border-line hover:border-line-strong focus:border-mint"
            }`}
          />
          {fieldErrors.workEmail ? (
            <p
              id={`${workEmailId}-error`}
              className="mt-1.5 text-xs text-red-300"
            >
              {fieldErrors.workEmail}
            </p>
          ) : null}
        </div>

        {/* Company */}
        <div>
          <label
            htmlFor={companyId}
            className="block text-sm font-medium text-ink"
          >
            Company{" "}
            <span className="text-mint" aria-hidden="true">
              *
            </span>
          </label>
          <input
            ref={(el) => {
              fieldRefs.current.company = el;
            }}
            id={companyId}
            name="company"
            type="text"
            required
            autoComplete="organization"
            maxLength={CONTACT_LIMITS.companyMax}
            disabled={isPending}
            value={values.company}
            onChange={(e) => updateField("company", e.target.value)}
            aria-invalid={Boolean(fieldErrors.company) || undefined}
            aria-describedby={
              fieldErrors.company ? `${companyId}-error` : undefined
            }
            placeholder="Acme Support Operations"
            className={`mt-2 block h-11 w-full rounded-lg border bg-page px-3.5 text-sm text-ink placeholder:text-ink-muted/70 transition-colors disabled:opacity-60 ${
              fieldErrors.company
                ? "border-red-400/70"
                : "border-line hover:border-line-strong focus:border-mint"
            }`}
          />
          {fieldErrors.company ? (
            <p
              id={`${companyId}-error`}
              className="mt-1.5 text-xs text-red-300"
            >
              {fieldErrors.company}
            </p>
          ) : null}
        </div>

        {/* Interest */}
        <div>
          <label
            htmlFor={interestId}
            className="block text-sm font-medium text-ink"
          >
            Interest{" "}
            <span className="text-mint" aria-hidden="true">
              *
            </span>
          </label>
          <select
            ref={(el) => {
              fieldRefs.current.interest = el;
            }}
            id={interestId}
            name="interest"
            required
            disabled={isPending}
            value={values.interest}
            onChange={(e) =>
              updateField("interest", e.target.value as InterestValue | "")
            }
            aria-invalid={Boolean(fieldErrors.interest) || undefined}
            aria-describedby={
              fieldErrors.interest ? `${interestId}-error` : undefined
            }
            className={`mt-2 block h-11 w-full rounded-lg border bg-page px-3.5 text-sm transition-colors disabled:opacity-60 ${
              values.interest === "" ? "text-ink-muted" : "text-ink"
            } ${
              fieldErrors.interest
                ? "border-red-400/70"
                : "border-line hover:border-line-strong focus:border-mint"
            }`}
          >
            <option value="">Select an inquiry type</option>
            {INTEREST_OPTIONS.map((option) => (
              <option
                key={option.value}
                value={option.value}
                className="bg-[#0b0d0f] text-ink"
              >
                {option.label}
              </option>
            ))}
          </select>
          {fieldErrors.interest ? (
            <p
              id={`${interestId}-error`}
              className="mt-1.5 text-xs text-red-300"
            >
              {fieldErrors.interest}
            </p>
          ) : null}
        </div>
      </div>

      {/* Product */}
      <div className="mt-5">
        <label htmlFor={productId} className="block text-sm font-medium text-ink">
          Product
        </label>
        <select
          ref={(el) => {
            fieldRefs.current.product = el;
          }}
          id={productId}
          name="product"
          disabled={isPending}
          value={values.product}
          onChange={(e) =>
            updateField("product", e.target.value as ProductValue | "")
          }
          aria-invalid={Boolean(fieldErrors.product) || undefined}
          aria-describedby={
            fieldErrors.product
              ? `${productId}-error ${productId}-hint`
              : `${productId}-hint`
          }
          className={`mt-2 block h-11 w-full rounded-lg border bg-page px-3.5 text-sm transition-colors disabled:opacity-60 ${
            values.product === "" ? "text-ink-muted" : "text-ink"
          } ${
            fieldErrors.product
              ? "border-red-400/70"
              : "border-line hover:border-line-strong focus:border-mint"
          }`}
        >
          <option value="">No specific product</option>
          {PRODUCT_OPTIONS.map((option) => (
            <option
              key={option.value}
              value={option.value}
              className="bg-[#0b0d0f] text-ink"
            >
              {option.label}
            </option>
          ))}
        </select>
        {fieldErrors.product ? (
          <p id={`${productId}-error`} className="mt-1.5 text-xs text-red-300">
            {fieldErrors.product}
          </p>
        ) : null}
        <p id={`${productId}-hint`} className="mt-1.5 text-xs text-ink-muted">
          Choose a product so we can route your inquiry to the right walkthrough
          or pilot.
        </p>
      </div>

      {/* Message */}
      <div className="mt-5">
        <div className="flex items-baseline justify-between gap-2">
          <label
            htmlFor={messageId}
            className="block text-sm font-medium text-ink"
          >
            Message{" "}
            <span className="text-mint" aria-hidden="true">
              *
            </span>
          </label>
          <span className="font-mono text-xs text-ink-muted">
            {messageLength.toLocaleString()} /{" "}
            {CONTACT_LIMITS.messageMax.toLocaleString()}
          </span>
        </div>
        <textarea
          ref={(el) => {
            fieldRefs.current.message = el;
          }}
          id={messageId}
          name="message"
          rows={5}
          required
          minLength={CONTACT_LIMITS.messageMin}
          maxLength={CONTACT_LIMITS.messageMax}
          disabled={isPending}
          value={values.message}
          onChange={(e) => updateField("message", e.target.value)}
          aria-invalid={Boolean(fieldErrors.message) || undefined}
          aria-describedby={
            fieldErrors.message
              ? `${messageId}-error ${messageHintId}`
              : messageHintId
          }
          placeholder="Tell us about your team, the work you want audited, and what you would like to cover in a demo or pilot."
          className={`mt-2 block w-full resize-y rounded-lg border bg-page px-3.5 py-3 text-sm leading-relaxed text-ink placeholder:text-ink-muted/70 transition-colors disabled:opacity-60 ${
            fieldErrors.message
              ? "border-red-400/70"
              : "border-line hover:border-line-strong focus:border-mint"
          }`}
        />
        {fieldErrors.message ? (
          <p id={`${messageId}-error`} className="mt-1.5 text-xs text-red-300">
            {fieldErrors.message}
          </p>
        ) : null}
        <p id={messageHintId} className="mt-1.5 text-xs text-ink-muted">
          Please don’t include call recordings, recording links, customer
          transcripts, invoices, purchase orders, or contract documents.
        </p>
      </div>

      {/* Submit & concise privacy notice */}
      <div className="mt-6 flex flex-col gap-4 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          disabled={isPending}
          className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-lg bg-mint px-6 py-2.5 text-sm font-semibold text-mint-ink transition-colors hover:bg-mint-hover disabled:cursor-not-allowed disabled:opacity-70"
        >
          {isPending ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              <span>Sending inquiry…</span>
            </>
          ) : (
            <>
              <Send className="h-4 w-4" aria-hidden="true" />
              <span>Send inquiry</span>
            </>
          )}
        </button>

        <p className="max-w-md text-xs leading-relaxed text-ink-muted">
          Your submission is delivered by email to the ZERAM team to respond to
          your inquiry and is not stored in a website database. No marketing
          opt-ins or automatic replies apply. Read our{" "}
          <Link
            href="/privacy"
            className="text-ink-secondary underline decoration-line-strong underline-offset-4 transition-colors hover:text-mint"
          >
            privacy notice
          </Link>
          .
        </p>
      </div>
    </form>
  );
}
