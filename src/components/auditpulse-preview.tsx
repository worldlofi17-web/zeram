import Link from "next/link";
import { AlertCircle, ArrowRight, CheckCircle2 } from "lucide-react";

export const SAMPLE_AUDIT = {
  sampleLabel: "Sample audit · Synthetic data",
  campaign: "Client A · Billing Support",
  callId: "QA-1042",
  reviewerStatus: "Awaiting review",
  criteria: [
    {
      label: "Opening greeting",
      status: "passed" as const,
      statusLabel: "Passed",
    },
    {
      label: "Identity verification",
      status: "flagged" as const,
      statusLabel: "Flagged",
    },
  ],
  excerptTime: "00:28",
  excerpt:
    "I can see the account here. There's a $42 late fee on the last invoice, but I can look at removing that for you.",
  excerptContext:
    "The agent references the account balance and late fee before the caller completes the campaign's two-step verification.",
  criterion:
    "Identity verification must be completed before account-specific details are discussed.",
  criterionDetail:
    "Required fields: the caller's full name and the last four characters of the campaign reference ID. Campaign-approved alternatives may be used when documented.",
  aiFinding: {
    title: "Verification incomplete",
    body: "The account balance and fee were discussed before the caller confirmed the two required identity fields. The remaining verification steps are not present in the transcript.",
  },
  reviewerOutcome: {
    title: "Finding upheld",
    statusLabel: "Flagged · coaching required",
    body: "The QA reviewer confirmed the AI draft. Verification was incomplete before account details were shared, so the call was marked Flagged and assigned a coaching note for the agent.",
  },
} as const;

type AuditStatus = "passed" | "flagged" | "pending";

const STATUS_STYLES: Record<AuditStatus, string> = {
  passed:
    "border-[var(--ap-green-border)] bg-[var(--ap-green-bg)] text-[var(--ap-green)]",
  flagged:
    "border-[var(--ap-amber-border)] bg-[var(--ap-amber-strong-bg)] text-[var(--ap-amber-text)]",
  pending:
    "border-[var(--ap-border)] bg-[var(--ap-offwhite)] text-[var(--ap-light-secondary)]",
};

export function AuditStatusPill({
  status,
  label,
  className = "",
}: {
  status: AuditStatus;
  label: string;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex shrink-0 items-center rounded-full border px-2.5 py-1 text-[11px] font-semibold leading-none ${STATUS_STYLES[status]} ${className}`}
    >
      {label}
    </span>
  );
}

function TranscriptEvidence({ compact = false }: { compact?: boolean }) {
  return (
    <div
      className={`rounded-lg border border-[var(--ap-border)] bg-[var(--ap-offwhite)] ${
        compact ? "p-3" : "p-4"
      }`}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="text-[11px] font-semibold text-[var(--ap-light-text)]">
          Agent
        </span>
        <span className="font-mono text-[11px] text-[var(--ap-light-secondary)]">
          {SAMPLE_AUDIT.excerptTime}
        </span>
      </div>
      <blockquote
        className={`mt-1.5 leading-relaxed text-[var(--ap-light-text)] ${
          compact ? "text-xs" : "text-sm sm:text-[15px]"
        }`}
      >
        &ldquo;{SAMPLE_AUDIT.excerpt}&rdquo;
      </blockquote>
    </div>
  );
}

export function AuditPulseHeroPreview() {
  return (
    <figure
      aria-label="AuditPulse sample audit dashboard using synthetic data for call QA-1042"
      className="ap-dashboard overflow-hidden rounded-2xl"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--ap-border)] px-4 py-3 sm:px-5">
        <div className="flex min-w-0 items-center gap-2">
          <span
            className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-[var(--ap-navy)] text-[10px] font-semibold text-[var(--ap-mint)]"
            aria-hidden="true"
          >
            AP
          </span>
          <span className="truncate text-sm font-semibold text-[var(--ap-light-text)]">
            AuditPulse AI
          </span>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--ap-offwhite)] px-2.5 py-1 text-[11px] font-medium text-[var(--ap-light-secondary)]">
          <span
            className="h-1.5 w-1.5 rounded-full bg-[var(--ap-green)]"
            aria-hidden="true"
          />
          {SAMPLE_AUDIT.sampleLabel}
        </span>
      </div>

      <div className="border-b border-[var(--ap-border)] px-4 py-3 sm:px-5">
        <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-3">
          <div className="min-w-0">
            <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[var(--ap-light-secondary)]">
              Campaign
            </p>
            <p className="mt-0.5 text-sm font-semibold text-[var(--ap-light-text)]">
              {SAMPLE_AUDIT.campaign}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[var(--ap-light-secondary)]">
                Call
              </p>
              <p className="mt-0.5 font-mono text-sm font-semibold text-[var(--ap-light-text)]">
                {SAMPLE_AUDIT.callId}
              </p>
            </div>
            <AuditStatusPill
              status="pending"
              label={SAMPLE_AUDIT.reviewerStatus}
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 p-4 sm:gap-5 sm:p-5 lg:grid-cols-12">
        <div className="order-1 rounded-xl border border-[var(--ap-amber-border)] bg-[var(--ap-amber-bg)] p-4 lg:order-none lg:col-span-7 lg:col-start-6 lg:row-start-1">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div className="min-w-0">
              <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[var(--ap-amber-text)]">
                AI finding
              </p>
              <p className="mt-1 text-base font-semibold text-[var(--ap-light-text)]">
                {SAMPLE_AUDIT.aiFinding.title}
              </p>
            </div>
            <AuditStatusPill status="flagged" label="Flagged" />
          </div>
          <p className="mt-2 text-xs leading-relaxed text-[var(--ap-light-secondary)]">
            {SAMPLE_AUDIT.aiFinding.body}
          </p>
        </div>

        <div className="order-2 lg:col-span-7 lg:col-start-6 lg:row-start-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[var(--ap-light-secondary)]">
              Transcript evidence
            </p>
            <span className="font-mono text-[11px] font-semibold text-[var(--ap-amber-text)]">
              {SAMPLE_AUDIT.excerptTime}
            </span>
          </div>
          <div className="mt-2">
            <TranscriptEvidence />
          </div>
          <p className="mt-2 text-[11px] leading-relaxed text-[var(--ap-light-secondary)]">
            {SAMPLE_AUDIT.excerptContext}
          </p>
        </div>

        <div className="order-3 rounded-xl border border-[var(--ap-border)] bg-white p-4 lg:col-span-5 lg:col-start-1 lg:row-span-2 lg:row-start-1">
          <div className="flex items-center justify-between gap-2">
            <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[var(--ap-light-secondary)]">
              Campaign criteria
            </p>
            <span className="text-[11px] text-[var(--ap-light-secondary)]">
              2 checks
            </span>
          </div>
          <ul className="mt-2.5 space-y-2">
            {SAMPLE_AUDIT.criteria.map((criterion) => {
              const isFlagged = criterion.status === "flagged";
              return (
                <li
                  key={criterion.label}
                  className={`flex items-start justify-between gap-3 rounded-lg border px-3 py-2.5 ${
                    isFlagged
                      ? "border-[var(--ap-amber-border)] bg-[var(--ap-amber-bg)] ring-1 ring-[var(--ap-amber-border)]"
                      : "border-[var(--ap-green-border)] bg-[var(--ap-green-bg)]"
                  }`}
                >
                  <div className="flex min-w-0 items-start gap-2">
                    {isFlagged ? (
                      <AlertCircle
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--ap-amber-text)]"
                        aria-hidden="true"
                      />
                    ) : (
                      <CheckCircle2
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--ap-green)]"
                        aria-hidden="true"
                      />
                    )}
                    <span className="text-xs font-medium leading-snug text-[var(--ap-light-text)]">
                      {criterion.label}
                    </span>
                  </div>
                  <AuditStatusPill
                    status={criterion.status}
                    label={criterion.statusLabel}
                  />
                </li>
              );
            })}
          </ul>
          <div className="mt-3 rounded-lg border border-[var(--ap-border)] bg-[var(--ap-offwhite)] px-3 py-2.5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.09em] text-[var(--ap-light-secondary)]">
              Reviewer status
            </p>
            <p className="mt-0.5 text-xs font-semibold text-[var(--ap-light-text)]">
              {SAMPLE_AUDIT.reviewerStatus}
            </p>
          </div>
        </div>
      </div>

      <div className="border-t border-[var(--ap-border)] bg-[var(--ap-offwhite)] px-4 py-3 sm:px-5">
        <p className="text-[11px] leading-relaxed text-[var(--ap-light-secondary)]">
          AI-drafted finding for reviewer confirmation. A QA reviewer makes the
          final decision.
        </p>
      </div>
    </figure>
  );
}

export function AuditPulseCompactPreview() {
  return (
    <figure
      aria-label="Condensed AuditPulse sample audit preview using synthetic data for call QA-1042"
      className="ap-dashboard overflow-hidden rounded-2xl"
    >
      <div className="flex flex-wrap items-start justify-between gap-2 border-b border-[var(--ap-border)] px-4 py-3.5">
        <div className="min-w-0">
          <p className="text-[10px] font-semibold uppercase tracking-[0.1em] text-[var(--ap-light-secondary)]">
            Campaign
          </p>
          <p className="mt-0.5 text-sm font-semibold text-[var(--ap-light-text)]">
            {SAMPLE_AUDIT.campaign}
          </p>
        </div>
        <div className="text-right">
          <p className="text-[10px] font-semibold uppercase tracking-[0.1em] text-[var(--ap-light-secondary)]">
            Call
          </p>
          <p className="mt-0.5 font-mono text-sm font-semibold text-[var(--ap-light-text)]">
            {SAMPLE_AUDIT.callId}
          </p>
        </div>
      </div>

      <div className="space-y-3 p-4">
        <div className="flex items-start justify-between gap-3 rounded-lg border border-[var(--ap-amber-border)] bg-[var(--ap-amber-bg)] px-3 py-2.5 ring-1 ring-[var(--ap-amber-border)]">
          <div className="flex min-w-0 items-start gap-2">
            <AlertCircle
              className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--ap-amber-text)]"
              aria-hidden="true"
            />
            <span className="text-xs font-semibold leading-snug text-[var(--ap-light-text)]">
              Identity verification
            </span>
          </div>
          <AuditStatusPill status="flagged" label="Flagged" />
        </div>

        <div className="rounded-lg border border-[var(--ap-border)] bg-[var(--ap-offwhite)] p-3">
          <div className="flex items-center justify-between gap-2">
            <p className="text-[10px] font-semibold uppercase tracking-[0.1em] text-[var(--ap-light-secondary)]">
              AI finding
            </p>
            <span className="font-mono text-[10px] text-[var(--ap-light-secondary)]">
              {SAMPLE_AUDIT.excerptTime}
            </span>
          </div>
          <p className="mt-1 text-sm font-semibold text-[var(--ap-light-text)]">
            {SAMPLE_AUDIT.aiFinding.title}
          </p>
          <p className="mt-1 text-xs leading-relaxed text-[var(--ap-light-secondary)]">
            {SAMPLE_AUDIT.excerptContext}
          </p>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--ap-border)] px-4 py-3">
        <span className="text-[10px] font-medium text-[var(--ap-light-secondary)]">
          {SAMPLE_AUDIT.sampleLabel}
        </span>
        <Link
          href="/products/auditpulse#sample-audit"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--ap-green)] underline-offset-4 hover:underline"
        >
          See the full sample audit
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>
    </figure>
  );
}
