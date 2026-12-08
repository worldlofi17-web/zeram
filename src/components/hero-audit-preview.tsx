"use client";

import { useState } from "react";
import {
  AlertCircle,
  CheckCircle2,
  FileText,
  Headphones,
} from "lucide-react";

interface TranscriptTurn {
  id: string;
  time: string;
  speaker: "Agent" | "Caller";
  text: string;
}

interface AuditCriterion {
  id: string;
  label: string;
  status: "met" | "review";
  statusLabel: string;
  linkedTurnId: string;
  timestamp: string;
  finding: string;
}

const TRANSCRIPT_TURNS: readonly TranscriptTurn[] = [
  {
    id: "t1",
    time: "00:08",
    speaker: "Agent",
    text: "Thank you for calling Example Support. This call may be recorded for quality review. How can I help today?",
  },
  {
    id: "t2",
    time: "00:24",
    speaker: "Agent",
    text: "Before I open your billing record, could you confirm your full name and the last four digits on your reference ID?",
  },
  {
    id: "t3",
    time: "00:41",
    speaker: "Caller",
    text: "Yes, this is Jordan Taylor and the reference ends in 4109. I was charged a late fee on this month's invoice.",
  },
  {
    id: "t4",
    time: "02:09",
    speaker: "Agent",
    text: "I have submitted the late fee removal for you. It should clear right away on your next statement.",
  },
  {
    id: "t5",
    time: "03:42",
    speaker: "Agent",
    text: "To recap, ticket #SYN-884 is logged and you will receive an email update once billing confirms the adjustment.",
  },
];

const AUDIT_CRITERIA: readonly AuditCriterion[] = [
  {
    id: "c1",
    label: "Greeting & recording disclosure",
    status: "met",
    statusLabel: "Met",
    linkedTurnId: "t1",
    timestamp: "00:08",
    finding:
      "Standard greeting delivered and quality recording disclosure stated at the start of the call.",
  },
  {
    id: "c2",
    label: "Caller verification before lookup",
    status: "met",
    statusLabel: "Met",
    linkedTurnId: "t2",
    timestamp: "00:24",
    finding:
      "Two verification fields requested and confirmed before reviewing account billing details.",
  },
  {
    id: "c3",
    label: "Fee waiver conditions stated",
    status: "review",
    statusLabel: "Needs review",
    linkedTurnId: "t4",
    timestamp: "02:09",
    finding:
      "Agent noted submission of a fee removal, but did not mention one-time eligibility or review approval conditions.",
  },
  {
    id: "c4",
    label: "Recap & follow-up confirmation",
    status: "met",
    statusLabel: "Met",
    linkedTurnId: "t5",
    timestamp: "03:42",
    finding:
      "Reference ticket number shared and follow-up channel clearly summarized before closing.",
  },
];

const WAVEFORM_BAR_CLASSES = [
  "h-2",
  "h-3.5",
  "h-2.5",
  "h-4",
  "h-5",
  "h-3",
  "h-4",
  "h-2",
  "h-3.5",
  "h-5",
  "h-4",
  "h-2.5",
  "h-3",
  "h-4",
  "h-2",
  "h-3.5",
  "h-5",
  "h-4.5",
  "h-3",
  "h-4",
  "h-2.5",
  "h-3.5",
  "h-4",
  "h-2",
] as const;

export function HeroAuditPreview({ compact = false }: { compact?: boolean }) {
  const [selectedCriterionId, setSelectedCriterionId] = useState<string>("c3");

  const activeCriterion =
    AUDIT_CRITERIA.find((item) => item.id === selectedCriterionId) ??
    AUDIT_CRITERIA[2]!;

  if (compact) {
    const activeTurn = TRANSCRIPT_TURNS.find((turn) => turn.id === activeCriterion.linkedTurnId);
    const needsReview = activeCriterion.status === "review";

    return (
      <figure className="audit-console">
        <figcaption className="audit-console-header">
          <span className="flex items-center gap-3">
            <span className="audit-console-mark"><Headphones className="size-4" aria-hidden="true" /></span>
            <span>
              <span className="block text-sm font-semibold">Billing support audit</span>
              <span className="block text-xs text-[#52655f]">AuditPulse AI sample</span>
            </span>
          </span>
          <span className="font-mono text-xs text-[#52655f]">04:18</span>
        </figcaption>
        <div className="audit-console-body">
          <div className="audit-console-criteria">
            <p className="mb-2 text-xs font-semibold text-[#52655f]">Select a QA criterion</p>
            <div role="group" aria-label="Audit criteria" className="grid gap-1">
              {AUDIT_CRITERIA.map((criterion) => {
                const StatusIcon = criterion.status === "review" ? AlertCircle : CheckCircle2;
                return (
                  <button
                    type="button"
                    key={criterion.id}
                    aria-pressed={criterion.id === activeCriterion.id}
                    onClick={() => setSelectedCriterionId(criterion.id)}
                    className="audit-console-option"
                  >
                    <StatusIcon className={criterion.status === "review" ? "size-4 shrink-0 text-[#8b530f]" : "size-4 shrink-0 text-[#21614d]"} aria-hidden="true" />
                    <span>{criterion.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
          <div className="audit-console-evidence" aria-live="polite">
            <p className={needsReview ? "audit-console-status audit-console-review" : "audit-console-status"}>
              {activeCriterion.statusLabel}
            </p>
            <p className="mt-3 text-sm font-semibold leading-snug">{activeCriterion.label}</p>
            <p className="mt-2 text-xs leading-relaxed text-[#435b50]">{activeCriterion.finding}</p>
            {activeTurn ? (
              <blockquote className="mt-4 border-l-2 border-[#90b8aa] pl-3 text-xs leading-relaxed text-[#273f36]">
                <p className="mb-1 font-mono font-semibold">{activeTurn.time} / {activeTurn.speaker}</p>
                <p>{activeTurn.text}</p>
              </blockquote>
            ) : null}
          </div>
        </div>
        <div className="audit-console-footer">
          <span>Synthetic call data</span>
          <span className="font-semibold text-[#263f34]">3 of 4 criteria met</span>
        </div>
      </figure>
    );
  }

  return (
    <figure
      aria-label="Illustrative product preview of AuditPulse AI showing a synthetic call transcript, configured QA criteria, and a draft audit result"
      className="overflow-hidden rounded-2xl border border-line bg-[#101318] shadow-[0_24px_64px_-32px_rgba(0,0,0,0.85)]"
    >
      {/* Window chrome / meta bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line bg-[#14181e] px-4 py-3 sm:px-5">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-[#2b333d]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#2b333d]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#2b333d]" />
          </div>
          <div className="h-3.5 w-px bg-line" aria-hidden="true" />
          <span className="font-mono text-xs text-ink-secondary">
            AuditPulse AI
            <span className="mx-1.5 text-ink-muted">/</span>
            <span className="text-ink">CALL-SYN-4082</span>
          </span>
        </div>

        <figcaption           className="inline-flex items-center gap-2 rounded-full border border-line-strong bg-page px-2.5 py-1 text-[11px] font-medium text-ink-secondary">
          <span
            className="h-1.5 w-1.5 rounded-full bg-mint"
            aria-hidden="true"
          />
          <span>Illustrative product preview.</span>
        </figcaption>
      </div>

      {/* Call metadata ribbon */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line bg-[#12161c] px-4 py-3 sm:px-5">
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs">
          <div className="flex items-center gap-2 text-ink">
            <Headphones className="h-3.5 w-3.5 text-mint" aria-hidden="true" />
            <span className="font-medium">Billing Support — Campaign A</span>
          </div>
          <span className="font-mono text-ink-muted">Duration 04:18</span>
          <span className="font-mono text-ink-muted">Synthetic sample</span>
        </div>

        {/* Pure CSS waveform motif */}
        <div
          className="hidden items-center gap-0.5 sm:flex"
          aria-hidden="true"
        >
          {WAVEFORM_BAR_CLASSES.map((heightClass, idx) => {
            const isHighlighted = idx >= 12 && idx <= 16;
            return (
              <span
                key={idx}
                className={`w-1 rounded-full ${heightClass} ${
                  isHighlighted ? "bg-amber-400/75" : "bg-[#2c3440]"
                }`}
              />
            );
          })}
        </div>
      </div>

      {/* Two-column body: Transcript + Audit Criteria */}
      <div className="grid grid-cols-1 divide-y divide-line lg:grid-cols-12 lg:divide-x lg:divide-y-0">
        {/* Transcript panel */}
        <div className="p-4 sm:p-5 lg:col-span-7">
          <div className="mb-3 flex items-center justify-between gap-2">
            <p className="text-xs font-semibold uppercase tracking-[0.1em] text-ink-muted">
              Transcript excerpt
            </p>
            <span className="font-mono text-[11px] text-ink-muted">
              Focused: {activeCriterion.timestamp}
            </span>
          </div>

          <ol className="space-y-2">
            {TRANSCRIPT_TURNS.map((turn) => {
              const isLinked = activeCriterion.linkedTurnId === turn.id;
              const isReviewFlag =
                isLinked && activeCriterion.status === "review";

              return (
                <li
                  key={turn.id}
                  className={`rounded-lg border px-3 py-2.5 text-xs leading-relaxed transition-colors ${
                    isReviewFlag
                      ? "border-amber-400/40 bg-amber-400/[0.06] text-ink"
                      : isLinked
                        ? "border-mint/35 bg-mint/[0.06] text-ink"
                        : "border-transparent bg-page/55 text-ink-secondary"
                  }`}
                >
                  <div className="mb-1 flex items-center justify-between gap-2">
                    <span
                      className={`font-medium ${
                        turn.speaker === "Agent"
                          ? "text-ink"
                          : "text-ink-muted"
                      }`}
                    >
                      {turn.speaker}
                    </span>
                    <span
                      className={`font-mono text-[11px] ${
                        isReviewFlag
                          ? "text-amber-300"
                          : isLinked
                            ? "text-mint"
                            : "text-ink-muted"
                      }`}
                    >
                      {turn.time}
                    </span>
                  </div>
                  <p>{turn.text}</p>
                </li>
              );
            })}
          </ol>
        </div>

        {/* Criteria & QA Result panel */}
        <div className="flex flex-col justify-between bg-[#0e1217] p-4 sm:p-5 lg:col-span-5">
          <div>
            <div className="mb-3 flex items-center justify-between gap-2">
              <p className="text-xs font-semibold uppercase tracking-[0.1em] text-ink-muted">
                Audit criteria
              </p>
              <span className="text-[11px] text-ink-muted">
                Select to inspect
              </span>
            </div>

            <div
              className="space-y-2"
              role="group"
              aria-label="Inspect synthetic audit criteria"
            >
              {AUDIT_CRITERIA.map((criterion) => {
                const isSelected = criterion.id === activeCriterion.id;
                const isReview = criterion.status === "review";

                return (
                  <button
                    key={criterion.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setSelectedCriterionId(criterion.id)}
                    className={`flex w-full items-start justify-between gap-3 rounded-lg border px-3 py-2.5 text-left transition-colors ${
                      isSelected
                        ? isReview
                          ? "border-amber-400/45 bg-amber-400/[0.08]"
                          : "border-mint/45 bg-mint/[0.08]"
                        : "border-line bg-surface/70 hover:border-line-strong hover:bg-elevated/80"
                    }`}
                  >
                    <div className="flex min-w-0 items-start gap-2.5">
                      {isReview ? (
                        <AlertCircle
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-300"
                          aria-hidden="true"
                        />
                      ) : (
                        <CheckCircle2
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-mint"
                          aria-hidden="true"
                        />
                      )}
                      <div className="min-w-0">
                        <p className="text-xs font-medium text-ink">
                          {criterion.label}
                        </p>
                        <p className="mt-0.5 font-mono text-[11px] text-ink-muted">
                          Excerpt {criterion.timestamp}
                        </p>
                      </div>
                    </div>

                    <span
                      className={`shrink-0 rounded-md px-2 py-0.5 text-[11px] font-medium ${
                        isReview
                          ? "border border-amber-400/30 bg-amber-400/10 text-amber-200"
                          : "border border-mint/25 bg-mint/10 text-mint"
                      }`}
                    >
                      {criterion.statusLabel}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Active finding callout */}
            <div className="mt-4 rounded-lg border border-line bg-surface p-3">
              <p className="text-[11px] font-semibold uppercase tracking-[0.09em] text-ink-muted">
                Reviewer note · {activeCriterion.timestamp}
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-ink-secondary">
                {activeCriterion.finding}
              </p>
            </div>
          </div>

          {/* QA result summary */}
          <div className="mt-4 rounded-lg border border-line bg-[#141920] p-3.5">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.09em] text-ink-muted">
                  QA result (draft)
                </p>
                <p className="mt-0.5 text-sm font-semibold text-ink">
                  3 of 4 criteria met
                  <span className="ml-2 text-xs font-normal text-amber-300">
                    · 1 needs review
                  </span>
                </p>
              </div>
              <span className="inline-flex items-center gap-1 rounded-md border border-line px-2 py-1 font-mono text-[11px] text-ink-secondary">
                <FileText className="h-3 w-3 text-mint" aria-hidden="true" />
                Draft
              </span>
            </div>
            <p className="mt-2 text-[11px] leading-relaxed text-ink-muted">
              AI-generated draft using synthetic data only. A QA reviewer makes
              the final decision.
            </p>
          </div>
        </div>
      </div>
    </figure>
  );
}
