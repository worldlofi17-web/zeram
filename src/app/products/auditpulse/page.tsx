import { ProductTour } from "@/components/product-tour";
import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  ChevronDown,
  ClipboardList,
  ExternalLink,
  FileSpreadsheet,
  SlidersHorizontal,
} from "lucide-react";
import { getAuditPulseAppUrl } from "@/lib/config";
import { buildAuditPulseJsonLd } from "@/lib/structured-data";
import { AuditExampleCard } from "@/components/audit-example-card";

import { JsonLd } from "@/components/json-ld";

const productPath = "/products/auditpulse";
const pageTitle = "Call Audit Software for BPOs | AuditPulse AI";
const pageDescription =
  "Audit BPO call recordings against client-specific QA scorecards. See a worked call audit and verify findings against transcript evidence before coaching.";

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
    question: "Does AuditPulse AI make the final call audit decision?",
    evidence: { href: "#sample-audit", label: "See the fictional audit and transcript excerpt" },
    answer:
      "No. A human QA reviewer makes the final decision. AuditPulse AI drafts findings against the campaign scorecard and links them to transcript evidence. Reviewers can confirm or override a finding, or add a coaching note.",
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

      <section className="ap-dark home-hero home-hero-feature text-[var(--ap-hero-text)]">
        <div className="marketing-container py-16 sm:py-24">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <p className="marketing-label text-[var(--ap-mint)]">
                ZERAM · AuditPulse AI
              </p>
              <h1 className="marketing-display mt-4">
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
                  className="marketing-button marketing-primary"
                >
                  <span>Request a free pilot</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="#sample-audit"
                  className="marketing-button marketing-secondary"
                >
                  <span>See a sample audit</span>
                </Link>
                <a
                  href={getAuditPulseAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="marketing-button marketing-secondary"
                >
                  <span>Open AuditPulse AI</span>
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>

              <p className="mt-5 text-xs leading-relaxed text-[var(--ap-hero-secondary)]">
                AI drafts findings. Your QA reviewers keep the final decision.
              </p>
            </div>

            <div className="home-preview min-w-0 lg:col-span-7">
              <ProductTour product="auditpulse" />
            </div>
          </div>
        </div>
      </section>

      <section className="home-light">
        <div className="marketing-container py-16 sm:py-24">
          <div className="max-w-2xl">
            <p className="marketing-label text-[var(--ap-green)]">
              Workflow
            </p>
            <h2 className="marketing-heading mt-3">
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
                  className="home-workflow-card flex flex-col"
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

      <section className="home-light">
        <div className="marketing-container py-16 sm:py-24">
          <div className="max-w-2xl">
            <p className="marketing-label text-[var(--ap-green)]">
              Multi-client BPO
            </p>
            <h2 className="marketing-heading mt-3">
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
                className="home-workflow-card"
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
        className="scroll-mt-24 home-light"
      >
        <div className="marketing-container py-16 sm:py-24">
          <div className="max-w-2xl">
            <p className="marketing-label text-[var(--ap-green)]">
              Sample audit
            </p>
            <h2 className="marketing-heading mt-3">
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
            Download the free QA scorecard and see worked examples
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>

      <section
        aria-labelledby="faq-heading"
        className="home-light"
      >
        <div className="marketing-container max-w-4xl py-16 sm:py-24">
          <p className="marketing-label text-[var(--ap-green)]">
            Buyer FAQ
          </p>
          <h2
            id="faq-heading"
            className="marketing-heading mt-3"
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
                  <p>{item.answer}</p>
                  {"evidence" in item && item.evidence && (
                    <a href={item.evidence.href} className="mt-2 inline-block underline underline-offset-4">
                      {item.evidence.label}
                    </a>
                  )}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="home-light pb-16 sm:pb-24">
        <div className="marketing-container home-pilot-band">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <p className="marketing-label">
                Free pilot
              </p>
              <h2 className="marketing-heading mt-3">
                Put your client scorecards through a real audit workflow.
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-secondary">
                Request a free pilot for up to 100 calls and review your own
                campaign criteria with transcript evidence. Recording access and
                pilot setup are agreed separately after an initial conversation.
              </p>
            </div>
            <div className="lg:col-span-4 lg:flex lg:justify-end">
              <Link
                href="/contact?interest=pilot"
                className="marketing-button marketing-primary"
              >
                <span>Request a free pilot</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
          <p className="mt-6 max-w-2xl text-xs leading-relaxed text-ink-secondary">
            Please don&rsquo;t include call recordings, recording links, or
            customer transcripts on zeram.online.
          </p>
        </div>
      </section>
      <section className="border-t border-line">
        <div className="marketing-container py-8">
          <p className="marketing-label">Practical guide</p>
          <Link href="/blog/call-center-qa-sampling" className="mt-2 inline-block text-mint underline underline-offset-4">
            How to choose calls for a QA review
          </Link>
          <div>
            <Link href="/blog/call-center-qa-sampling#qa-sampling-worksheet" className="mt-2 inline-block text-mint underline underline-offset-4">
              Use the weekly QA sampling worksheet
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
