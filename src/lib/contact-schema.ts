import { z } from "zod";

export const INTEREST_VALUES = [
  "demo",
  "pilot",
  "partnership",
  "general",
] as const;

export type InterestValue = (typeof INTEREST_VALUES)[number];

export const INTEREST_LABELS: Record<InterestValue, string> = {
  demo: "Demo",
  pilot: "Pilot",
  partnership: "Partnership",
  general: "General inquiry",
};

export const INTEREST_OPTIONS: ReadonlyArray<{
  value: InterestValue;
  label: string;
}> = INTEREST_VALUES.map((value) => ({
  value,
  label: INTEREST_LABELS[value],
}));

export const PRODUCT_VALUES = ["logistics", "auditpulse", "invoicepulse", "returnpilot", "saytrio"] as const;

export type ProductValue = (typeof PRODUCT_VALUES)[number];

export const PRODUCT_LABELS: Record<ProductValue, string> = {
  logistics: "ZERAM Logistics",
  auditpulse: "AuditPulse AI",
  invoicepulse: "InvoicePulse AI",
  returnpilot: "ReturnPilot AI",
  saytrio: "SayTrio",
};

export const PRODUCT_OPTIONS: ReadonlyArray<{
  value: ProductValue;
  label: string;
}> = PRODUCT_VALUES.map((value) => ({
  value,
  label: PRODUCT_LABELS[value],
}));

export interface ContactInterestQuery {
  interest: InterestValue | "";
  product: ProductValue | "";
}

/**
 * Resolves a query string interest value against the strict allowlist.
 *
 * Product-specific aliases (for example `invoicepulse-pilot`) map to an
 * existing interest value plus the product that should be prefilled, so
 * legacy `?interest=demo` and `?interest=pilot` links keep working unchanged.
 */
export function parseContactInterestQuery(
  raw: string | string[] | undefined
): ContactInterestQuery {
  if (typeof raw !== "string") {
    return { interest: "", product: "" };
  }

  const normalized = raw.trim().toLowerCase();

  if (normalized === "logistics-demo") {
    return { interest: "demo", product: "logistics" };
  }

  if (normalized === "invoicepulse-pilot") {
    return { interest: "pilot", product: "invoicepulse" };
  }
  if (normalized === "invoicepulse-demo") {
    return { interest: "demo", product: "invoicepulse" };
  }

  if (normalized === "saytrio-demo") {
    return { interest: "demo", product: "saytrio" };
  }

  if (normalized === "returnpilot-demo") {
    return { interest: "demo", product: "returnpilot" };
  }

  if ((INTEREST_VALUES as readonly string[]).includes(normalized)) {
    return { interest: normalized as InterestValue, product: "" };
  }

  return { interest: "", product: "" };
}

export const CONTACT_LIMITS = {
  fullNameMin: 2,
  fullNameMax: 120,
  workEmailMax: 254,
  companyMin: 1,
  companyMax: 120,
  messageMin: 10,
  messageMax: 2000,
  honeypotMax: 200,
  idempotencyKeyMin: 16,
  idempotencyKeyMax: 128,
  maxBodyBytes: 8192,
} as const;

const IDEMPOTENCY_KEY_RE = /^[a-zA-Z0-9_-]{16,128}$/;
const NO_LINE_BREAKS_RE = /^[^\r\n\0]*$/;
const NO_NULL_BYTES_RE = /^[^\0]*$/;
const STRICT_EMAIL_RE =
  /^[^\s@<>(),;:"[\]\\]+@[^\s@<>(),;:"[\]\\]+\.[^\s@<>(),;:"[\]\\]{2,}$/;

/**
 * Resolves a query string interest value against the strict allowlist.
 * Returns "" when missing, repeated, or not in the allowlist.
 */
export function parseAllowlistedInterest(
  raw: string | string[] | undefined
): InterestValue | "" {
  return parseContactInterestQuery(raw).interest;
}

function normalizeSingleLine(value: string): string {
  return value.trim().replace(/\s+/g, " ");
}

function normalizeMessage(value: string): string {
  return value.replace(/\r\n/g, "\n").replace(/\r/g, "\n").trim();
}

export const contactPayloadSchema = z
  .object({
    fullName: z
      .string({ error: "Enter your full name." })
      .refine((v) => NO_LINE_BREAKS_RE.test(v), {
        message: "Full name must be a single line of text.",
      })
      .transform(normalizeSingleLine)
      .pipe(
        z
          .string()
          .min(CONTACT_LIMITS.fullNameMin, {
            message: `Full name must be at least ${CONTACT_LIMITS.fullNameMin} characters.`,
          })
          .max(CONTACT_LIMITS.fullNameMax, {
            message: `Full name must be ${CONTACT_LIMITS.fullNameMax} characters or fewer.`,
          })
      ),

    workEmail: z
      .string({ error: "Enter your work email address." })
      .refine((v) => NO_LINE_BREAKS_RE.test(v), {
        message: "Enter a valid work email address.",
      })
      .transform((v) => v.trim().toLowerCase())
      .pipe(
        z
          .string()
          .min(5, { message: "Enter a valid work email address." })
          .max(CONTACT_LIMITS.workEmailMax, {
            message: `Work email must be ${CONTACT_LIMITS.workEmailMax} characters or fewer.`,
          })
          .refine((v) => STRICT_EMAIL_RE.test(v), {
            message: "Enter a valid work email address.",
          })
      ),

    company: z
      .string({ error: "Enter your company name." })
      .refine((v) => NO_LINE_BREAKS_RE.test(v), {
        message: "Company name must be a single line of text.",
      })
      .transform(normalizeSingleLine)
      .pipe(
        z
          .string()
          .min(CONTACT_LIMITS.companyMin, {
            message: "Enter your company name.",
          })
          .max(CONTACT_LIMITS.companyMax, {
            message: `Company name must be ${CONTACT_LIMITS.companyMax} characters or fewer.`,
          })
      ),

    interest: z.enum(INTEREST_VALUES, {
      error: "Select an inquiry type.",
    }),

    product: z
      .union([z.enum(PRODUCT_VALUES, { error: "Select a product." }), z.literal("")])
      .optional()
      .default(""),

    message: z
      .string({ error: "Enter a short message about your inquiry." })
      .refine((v) => NO_NULL_BYTES_RE.test(v), {
        message: "Message contains unsupported characters.",
      })
      .transform(normalizeMessage)
      .pipe(
        z
          .string()
          .min(CONTACT_LIMITS.messageMin, {
            message: `Message must be at least ${CONTACT_LIMITS.messageMin} characters.`,
          })
          .max(CONTACT_LIMITS.messageMax, {
            message: `Message must be ${CONTACT_LIMITS.messageMax} characters or fewer.`,
          })
      ),

    website: z
      .string()
      .max(CONTACT_LIMITS.honeypotMax)
      .optional()
      .default(""),

    idempotencyKey: z
      .string()
      .trim()
      .regex(IDEMPOTENCY_KEY_RE, {
        message: "Invalid request identifier.",
      })
      .optional(),
  })
  .strict();

export type ValidatedContactPayload = z.infer<typeof contactPayloadSchema>;

export type ContactFieldName =
  | "fullName"
  | "workEmail"
  | "company"
  | "interest"
  | "product"
  | "message";

export type ContactFieldErrors = Partial<Record<ContactFieldName, string>>;

export const CONTACT_FIELD_ORDER: readonly ContactFieldName[] = [
  "fullName",
  "workEmail",
  "company",
  "interest",
  "product",
  "message",
];

export function extractFieldErrors(
  issues: readonly z.core.$ZodIssue[]
): ContactFieldErrors {
  const errors: ContactFieldErrors = {};
  for (const issue of issues) {
    const key = issue.path[0];
    if (
      typeof key === "string" &&
      (CONTACT_FIELD_ORDER as readonly string[]).includes(key) &&
      !errors[key as ContactFieldName]
    ) {
      errors[key as ContactFieldName] = issue.message;
    }
  }
  return errors;
}
