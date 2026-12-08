import Link from "next/link";
import { AlertCircle, ArrowRight, CheckCircle2 } from "lucide-react";
import {
  AuditStatusPill,
  SAMPLE_AUDIT,
} from "@/components/auditpulse-preview";

export function AuditExampleCard() {
  return (
    <figure
      aria-label="Completed sample audit of synthetic call QA-1042 showing the exact criterion, transcript evidence, AI-drafted finding, and final reviewer outcome"
      className="ap-dashboard overflow-hidden rounded-2xl"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--ap-border)] px-5 py-4">
        <div className="min-w-0">
          <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[var(--ap-light-secondary)]">
            Completed review · Same call
          </p>
          <p className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm font-semibold text-[var(--ap-light-text)]">
            <span>{SAMPLE_AUDIT.campaign}</span>
            <span className="text-[var(--ap-border)]" aria-hidden="true">
              /
            </span>
            <span className="font-mono">{SAMPLE_AUDIT.callId}</span>
          </p>
        </div>
        <AuditStatusPill status="flagged" label="Flagged · coaching required" />
      </div>

      <div className="grid grid-cols-1 divide-y divide-[var(--ap-border)] md:grid-cols-2 md:divide-x md:divide-y-0">
        <section className="p-5 sm:p-6" aria-labelledby="sample-criterion">
          <p className="text-[11px] font-semibold uppercase tracking-[0.11em] text-[var(--ap-green)]">
            1 · Exact criterion
          </p>
          <h3
            id="sample-criterion"
            className="mt-2 text-base font-semibold leading-snug text-[var(--ap-light-text)]"
          >
            {SAMPLE_AUDIT.criterion}
          </h3>
          <p className="mt-2.5 text-sm leading-relaxed text-[var(--ap-light-secondary)]">
            {SAMPLE_AUDIT.criterionDetail}
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <span className="rounded-md border border-[var(--ap-border)] bg-[var(--ap-offwhite)] px-2.5 py-1 text-[11px] font-medium text-[var(--ap-light-secondary)]">
              Campaign rubric
            </span>
            <span className="rounded-md border border-[var(--ap-border)] bg-[var(--ap-offwhite)] px-2.5 py-1 text-[11px] font-medium text-[var(--ap-light-secondary)]">
              Policy accuracy
            </span>
          </div>
        </section>

        <section
          className="bg-[var(--ap-offwhite)] p-5 sm:p-6"
          aria-labelledby="sample-evidence"
        >
          <div className="flex items-center justify-between gap-2">
            <p
              id="sample-evidence"
              className="text-[11px] font-semibold uppercase tracking-[0.11em] text-[var(--ap-green)]"
            >
              2 · Transcript evidence
            </p>
            <span className="font-mono text-[11px] font-semibold text-[var(--ap-amber-text)]">
              {SAMPLE_AUDIT.excerptTime}
            </span>
          </div>
          <div className="mt-3 rounded-lg border border-[var(--ap-amber-border)] bg-[var(--ap-white)] p-4">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-semibold text-[var(--ap-light-text)]">
                Agent
              </span>
              <span className="font-mono text-[11px] text-[var(--ap-light-secondary)]">
                {SAMPLE_AUDIT.excerptTime}
              </span>
            </div>
            <blockquote className="mt-1.5 text-sm leading-relaxed text-[var(--ap-light-text)]">
              &ldquo;{SAMPLE_AUDIT.excerpt}&rdquo;
            </blockquote>
          </div>
          <p className="mt-2.5 text-xs leading-relaxed text-[var(--ap-light-secondary)]">
            {SAMPLE_AUDIT.excerptContext}
          </p>
        </section>

        <section className="p-5 sm:p-6" aria-labelledby="sample-finding">
          <p
            id="sample-finding"
            className="text-[11px] font-semibold uppercase tracking-[0.11em] text-[var(--ap-green)]"
          >
            3 · AI-drafted finding
          </p>
          <div className="mt-2 rounded-lg border border-[var(--ap-amber-border)] bg-[var(--ap-amber-bg)] p-4">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <p className="text-sm font-semibold text-[var(--ap-light-text)]">
                {SAMPLE_AUDIT.aiFinding.title}
              </p>
              <AuditStatusPill status="flagged" label="Flagged" />
            </div>
            <p className="mt-2 text-sm leading-relaxed text-[var(--ap-light-secondary)]">
              {SAMPLE_AUDIT.aiFinding.body}
            </p>
          </div>
          <p className="mt-3 flex items-start gap-2 text-xs leading-relaxed text-[var(--ap-light-secondary)]">
            <AlertCircle
              className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--ap-amber-text)]"
              aria-hidden="true"
            />
            AI findings are drafts linked to transcript evidence. They are not
            the final audit outcome.
          </p>
        </section>

        <section
          className="bg-[var(--ap-offwhite)] p-5 sm:p-6"
          aria-labelledby="sample-outcome"
        >
          <p
            id="sample-outcome"
            className="text-[11px] font-semibold uppercase tracking-[0.11em] text-[var(--ap-green)]"
          >
            4 · Final reviewer outcome
          </p>
          <div className="mt-2 rounded-lg border border-[var(--ap-border)] bg-[var(--ap-white)] p-4">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <p className="text-sm font-semibold text-[var(--ap-light-text)]">
                {SAMPLE_AUDIT.reviewerOutcome.title}
              </p>
              <AuditStatusPill
                status="flagged"
                label={SAMPLE_AUDIT.reviewerOutcome.statusLabel}
              />
            </div>
            <p className="mt-2 text-sm leading-relaxed text-[var(--ap-light-secondary)]">
              {SAMPLE_AUDIT.reviewerOutcome.body}
            </p>
          </div>
          <p className="mt-3 flex items-start gap-2 text-xs leading-relaxed text-[var(--ap-light-secondary)]">
            <CheckCircle2
              className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--ap-green)]"
              aria-hidden="true"
            />
            The reviewer record is the final state of call{" "}
            <span className="font-mono">{SAMPLE_AUDIT.callId}</span>, the same
            call shown in the hero above.
          </p>
        </section>
      </div>

      <div className="flex flex-col gap-3 border-t border-[var(--ap-border)] bg-[var(--ap-white)] px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-xl text-[11px] leading-relaxed text-[var(--ap-light-secondary)]">
          Synthetic data only. This completed review is the final state of
          QA-1042, the same call shown in the hero.
        </p>
        <Link
          href="/resources/call-center-qa-scorecard"
          className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-[var(--ap-green)] underline-offset-4 hover:underline"
        >
          Use the call center QA scorecard
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </figure>
  );
}
