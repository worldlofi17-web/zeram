import { AlertCircle } from "lucide-react";

export function AuditExampleCard() {
  return (
    <figure
      aria-label="Fictional call audit example showing a QA criterion, transcript excerpt, and coaching note"
      className="overflow-hidden rounded-2xl border border-line bg-surface"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line bg-elevated px-5 py-3.5">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs">
          <span className="font-mono font-medium text-ink">
            SYN-1042 · Billing Support
          </span>
          <span className="text-ink-muted">Fictional example (synthetic data)</span>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/30 bg-amber-400/10 px-2.5 py-0.5 text-xs font-medium text-amber-200">
          <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
          Flagged for reviewer check
        </span>
      </div>

      <div className="grid grid-cols-1 divide-y divide-line md:grid-cols-3 md:divide-x md:divide-y-0">
        {/* Criterion */}
        <div className="p-5">
          <p className="text-[11px] font-semibold uppercase tracking-[0.11em] text-ink-muted">
            Configured criterion
          </p>
          <h3 className="mt-2 text-sm font-semibold text-ink">
            State eligibility and approval terms before closing a fee waiver request
          </h3>
          <p className="mt-2.5 text-xs leading-relaxed text-ink-secondary">
            Campaign rule: When submitting a late-fee reversal, agents must note
            that waiver requests are subject to review and clarify when the
            adjustment will appear.
          </p>
          <div className="mt-4 inline-flex items-center gap-1.5 rounded-md border border-line bg-base px-2.5 py-1 font-mono text-[11px] text-ink-muted">
            <span>Campaign rubric</span>
            <span>·</span>
            <span className="text-ink-secondary">Policy accuracy</span>
          </div>
        </div>

        {/* Transcript excerpt */}
        <div className="bg-[#0e1217] p-5">
          <div className="flex items-center justify-between gap-2">
            <p className="text-[11px] font-semibold uppercase tracking-[0.11em] text-ink-muted">
              Transcript excerpt
            </p>
            <span className="font-mono text-[11px] text-amber-300">
              02:04 – 02:21
            </span>
          </div>
          <div className="mt-3 space-y-2.5">
            <div className="rounded-lg border border-line bg-base/70 p-3 text-xs leading-relaxed text-ink-secondary">
              <p className="mb-1 text-[11px] font-medium text-ink-muted">
                Caller · 02:04
              </p>
              <p>
                &ldquo;Does that mean the charge is definitely coming off today?&rdquo;
              </p>
            </div>
            <div className="rounded-lg border border-amber-400/35 bg-amber-400/[0.06] p-3 text-xs leading-relaxed text-ink">
              <p className="mb-1 text-[11px] font-medium text-amber-200">
                Agent · 02:09
              </p>
              <p>
                &ldquo;Yes, I have sent the request over so it should clear right away
                on your next statement.&rdquo;
              </p>
            </div>
          </div>
        </div>

        {/* Coaching note */}
        <div className="p-5">
          <p className="text-[11px] font-semibold uppercase tracking-[0.11em] text-ink-muted">
            Suggested coaching note
          </p>
          <p className="mt-2 text-xs leading-relaxed text-ink-secondary">
            The caller asked directly whether the reversal was guaranteed. The
            response implied immediate confirmation instead of explaining that
            billing reviews waiver eligibility before applying the credit.
          </p>
          <p className="mt-3 rounded-lg border border-line bg-base p-3 text-xs leading-relaxed text-ink">
            <span className="font-semibold text-mint">Coaching cue:</span>{" "}
            Share the standard wording for pending adjustments and confirm how
            the customer will be notified once reviewed.
          </p>
        </div>
      </div>
    </figure>
  );
}
