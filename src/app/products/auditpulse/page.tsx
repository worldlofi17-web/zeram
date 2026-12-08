import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  ChevronDown,
  ClipboardList,
  FileSpreadsheet,
  SlidersHorizontal,
} from "lucide-react";
import { buildAuditPulseJsonLd } from "@/lib/structured-data";
import { AuditExampleCard } from "@/components/audit-example-card";
import { AuditPulseHeroPreview } from "@/components/auditpulse-preview";
import { JsonLd } from "@/components/json-ld";

const productPath = "/products/auditpulse";
const pageTitle = "Call Audit Software for BPOs | AuditPulse AI";
const pageDescription =
  "Audit recorded calls in AuditPulse AI. Upload recording links, apply each client campaign’s QA scorecard, and verify AI findings against transcript evidence.";

export const metadata: Metadata = {
  title: { absolute: pageTitle },
  description: pageDescription,
  alternates: { canonical: productPath },
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "ZERAM",
    title: pageTitle,
    description: pageDescription,
    url: productPath,
  },
  twitter: {
    card: "summary_large_image",
    title: pageTitle,
    description: pageDescription,
    images: [`${productPath}/opengraph-image`],
  },
};

const WORKFLOW_STEPS = [
  {
    step: "01",
    title: "Upload recording links",
    description:
      "Add a spreadsheet of call recording URLs, call IDs, and campaign names for the batch you want audited.",
    icon: FileSpreadsheet,
  },
  {
    step: "02",
    title: "Apply campaign criteria",
    description:
      "Each call row is matched to its client campaign so the correct QA scorecard and verification rules are applied.",
    icon: SlidersHorizontal,
  },
  {
    step: "03",
    title: "Review evidence",
    description:
      "Inspect AI-drafted findings beside the transcript excerpt, then confirm, override, or coach from the same view.",
    icon: ClipboardList,
  },
] as const;

const CLIENT_SCORECARDS = [
  {
    name: "Billing Support",
    client: "Client A · Inbound billing queue",
    criteria: [
      {
        title: "Identity verification",
        detail:
          "Confirm the caller's name and reference ID before opening account details.",
      },
      {
        title: "Fee explanation",
        detail:
          "State late-fee eligibility, waiver terms, and when an adjustment would appear.",
      },
      {
        title: "Next steps",
        detail:
          "Recap the action taken and the follow-up channel before closing.",
      },
    ],
  },
  {
    name: "Order Support",
    client: "Client B · Order and delivery desk",
    criteria: [
      {
        title: "Order reference",
        detail:
          "Confirm the order number before discussing delivery status or changes.",
      },
      {
        title: "Refund policy",
        detail:
          "Explain the replacement versus refund path that applies to the order.",
      },
      {
        title: "Resolution timeline",
        detail:
          "Give a clear expected resolution window and the next checkpoint.",
      },
    ],
  },
] as const;

const FAQ_ITEMS = [
  {
    question: "What goes in the spreadsheet?",
    answer:
      "One row per call. Include the recording URL, a call ID, and the client campaign or queue name. Optional columns can carry an agent ID, call date, or ticket reference. The spreadsheet is uploaded inside the AuditPulse AI application, not on this website.",
  },
  {
    question: "How do client campaigns use different criteria?",
    answer:
      "Each campaign has its own scorecard and written rules. When a call row is matched to a campaign, AuditPulse AI applies that campaign's criteria, so a Billing Support call is checked against identity verification and fee wording while an Order Support call is checked against order reference, refund policy, and resolution timeline.",
  },
  {
    question: "Who decides the final audit outcome?",
    answer:
      "A human QA reviewer does. AI-drafted findings are suggestions linked to transcript evidence. Reviewers confirm, override, or add coaching notes, and the final status is recorded against the call.",
  },
  {
    question: "Is the sample on this page a real customer call?",
    answer:
      "No. The QA-1042 audit is a synthetic example with invented transcript text. It shows the layout and review fields, not a real customer interaction.",
  },
] as const;

export default function AuditPulsePage() {
  return (
    <div className="auditpulse-scope">
      <JsonLd data={buildAuditPulseJsonLd()} />

      <section className="ap-dark home-hero text-[var(--ap-hero-text)]">
        <div className="mx-auto max-w-6xl px-6 pt-14 pb-16 sm:pt-20 sm:pb-20 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--ap-mint)]">
                ZERAM · AuditPulse AI
              </p>
              <h1 className="marketing-heading mt-4 text-[var(--ap-hero-text)]">
                Call Audit Software for BPOs
              </h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-[var(--ap-hero-secondary)] sm:text-lg">
                Upload a spreadsheet of call recording links, apply each client
                campaign&rsquo;s QA scorecard, and review AI-drafted findings
                alongside transcript evidence.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                <Link
                  href="/contact?interest=pilot"
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg bg-[var(--ap-mint)] px-6 py-2.5 text-sm font-semibold text-[var(--ap-mint-ink)] transition-colors hover:bg-[var(--ap-mint-hover)]"
                >
                  <span>Request a free pilot</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="#sample-audit"
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg border border-[var(--ap-navy-border)] px-6 py-2.5 text-sm font-semibold text-[var(--ap-hero-text)] transition-colors hover:border-[var(--ap-hero-secondary)] hover:bg-white/5"
                >
                  <span>See a sample audit</span>
                </Link>
              </div>

              <p className="mt-5 text-xs leading-relaxed text-[var(--ap-hero-secondary)]">
                AI drafts findings. Your QA reviewers keep the final decision.
              </p>
            </div>

            <div className="lg:col-span-7">
              <AuditPulseHeroPreview />
            </div>
          </div>
        </div>
      </section>

      <div
        aria-hidden="true"
        className="h-12 bg-gradient-to-b from-[var(--ap-navy)] to-[var(--ap-offwhite)] sm:h-16"
      />

      <section className="bg-[var(--ap-offwhite)] text-[var(--ap-light-text)]">
        <div className="mx-auto max-w-6xl px-6 py-16 sm:py-20 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--ap-green)]">
              Workflow
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-[-0.025em] text-[var(--ap-light-text)] sm:text-4xl">
              From recording links to reviewer-ready evidence.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[var(--ap-light-secondary)]">
              A single batch moves through the same three steps for every client
              campaign, with the correct scorecard attached at step two.
            </p>
          </div>

          <ol className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {WORKFLOW_STEPS.map((item) => {
              const Icon = item.icon;
              return (
                <li
                  key={item.step}
                  className="flex flex-col rounded-2xl border border-[var(--ap-border)] bg-[var(--ap-white)] p-6"
                >
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-xs font-semibold tracking-[0.12em] text-[var(--ap-green)]">
                      STEP {item.step}
                    </span>
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--ap-green-border)] bg-[var(--ap-green-bg)] text-[var(--ap-green)]">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </div>
                  <h3 className="mt-6 text-lg font-semibold text-[var(--ap-light-text)]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[var(--ap-light-secondary)]">
                    {item.description}
                  </p>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      <section className="bg-[var(--ap-offwhite)] text-[var(--ap-light-text)]">
        <div className="mx-auto max-w-6xl px-6 py-16 sm:py-20 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--ap-green)]">
              Multi-client BPO
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-[-0.025em] text-[var(--ap-light-text)] sm:text-4xl">
              One QA workflow, separate client scorecards.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[var(--ap-light-secondary)]">
              Switch campaigns without rewriting the review process. Each client
              keeps its own written criteria, and every finding still lands in
              the same reviewer view.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {CLIENT_SCORECARDS.map((scorecard) => (
              <article
                key={scorecard.name}
                className="rounded-2xl border border-[var(--ap-border)] bg-[var(--ap-white)] p-6"
              >
                <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[var(--ap-border)] pb-4">
                  <div className="min-w-0">
                    <h3 className="text-lg font-semibold text-[var(--ap-light-text)]">
                      {scorecard.name}
                    </h3>
                    <p className="mt-1 text-xs text-[var(--ap-light-secondary)]">
                      {scorecard.client}
                    </p>
                  </div>
                  <span className="rounded-full border border-[var(--ap-green-border)] bg-[var(--ap-green-bg)] px-2.5 py-1 text-[11px] font-semibold text-[var(--ap-green)]">
                    Scorecard
                  </span>
                </div>

                <ol className="mt-4 space-y-3.5">
                  {scorecard.criteria.map((criterion, index) => (
                    <li key={criterion.title} className="flex gap-3">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-[var(--ap-border)] bg-[var(--ap-offwhite)] text-[11px] font-semibold text-[var(--ap-light-secondary)]">
                        {index + 1}
                      </span>
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-[var(--ap-light-text)]">
                          {criterion.title}
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-[var(--ap-light-secondary)]">
                          {criterion.detail}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        id="sample-audit"
        className="scroll-mt-24 bg-[var(--ap-offwhite)] text-[var(--ap-light-text)]"
      >
        <div className="mx-auto max-w-6xl px-6 py-16 sm:py-20 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--ap-green)]">
              Sample audit
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-[-0.025em] text-[var(--ap-light-text)] sm:text-4xl">
              QA-1042, from flagged criterion to reviewer outcome.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[var(--ap-light-secondary)]">
              The same synthetic call continues below. Each field stays separate:
              the exact criterion, the transcript evidence, the AI-drafted
              finding, and the final human outcome.
            </p>
          </div>

          <div className="mt-10">
            <AuditExampleCard />
          </div>

          <Link
            href="/resources/call-center-qa-scorecard"
            className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[var(--ap-green)] underline underline-offset-4"
          >
            Download the free call center QA scorecard template
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>

      <section
        aria-labelledby="faq-heading"
        className="bg-[var(--ap-offwhite)] text-[var(--ap-light-text)]"
      >
        <div className="mx-auto max-w-4xl px-6 py-16 sm:py-20 lg:px-8">
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--ap-green)]">
            Buyer FAQ
          </p>
          <h2
            id="faq-heading"
            className="mt-3 text-3xl font-semibold tracking-[-0.025em] text-[var(--ap-light-text)]"
          >
            Questions before a pilot
          </h2>

          <div className="mt-8 divide-y divide-[var(--ap-border)] rounded-2xl border border-[var(--ap-border)] bg-[var(--ap-white)]">
            {FAQ_ITEMS.map((item, index) => (
              <details key={item.question} open={index === 0} className="group">
                <summary className="flex min-h-[56px] cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left text-sm font-semibold text-[var(--ap-light-text)] transition-colors hover:text-[var(--ap-green)] sm:text-base">
                  <span>{item.question}</span>
                  <ChevronDown
                    className="faq-chevron h-4 w-4 shrink-0 text-[var(--ap-green)]"
                    aria-hidden="true"
                  />
                </summary>
                <div className="px-5 pb-5 text-sm leading-relaxed text-[var(--ap-light-secondary)]">
                  {item.answer}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="ap-dark home-hero text-[var(--ap-hero-text)]">
        <div className="mx-auto max-w-6xl px-6 py-16 sm:py-24 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--ap-mint)]">
                Free pilot
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-[-0.025em] text-[var(--ap-hero-text)] sm:text-4xl">
                Put your client scorecards through a real audit workflow.
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-[var(--ap-hero-secondary)]">
                Request a free pilot for up to 100 calls and review your own
                campaign criteria with transcript evidence. Recording access and
                pilot setup are agreed separately after an initial conversation.
              </p>
            </div>
            <div className="lg:col-span-4 lg:flex lg:justify-end">
              <Link
                href="/contact?interest=pilot"
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg bg-[var(--ap-mint)] px-6 py-2.5 text-sm font-semibold text-[var(--ap-mint-ink)] transition-colors hover:bg-[var(--ap-mint-hover)]"
              >
                <span>Request a free pilot</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
          <p className="mt-6 max-w-2xl text-xs leading-relaxed text-[var(--ap-hero-secondary)]">
            Please don&rsquo;t include call recordings, recording links, or
            customer transcripts on zeram.online.
          </p>
        </div>
      </section>
    </div>
  );
}
