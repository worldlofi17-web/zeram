import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  ChevronDown,
  ClipboardList,
  ExternalLink,
  FileAudio,
  FileSpreadsheet,
  SlidersHorizontal,
} from "lucide-react";
import { getAuditPulseAppUrl } from "@/lib/config";
import { buildAuditPulseJsonLd } from "@/lib/structured-data";
import { AuditExampleCard } from "@/components/audit-example-card";
import { JsonLd } from "@/components/json-ld";

const pageTitle = "Call Audit Software for BPOs | AuditPulse AI";
const pageDescription =
  "Audit recorded calls with AuditPulse AI. Upload recording links in a spreadsheet, apply your BPO’s QA criteria, and let your team review AI-drafted findings.";

export const metadata: Metadata = {
  title: { absolute: pageTitle },
  description: pageDescription,
  alternates: {
    canonical: "/products/auditpulse",
  },
  openGraph: {
    title: pageTitle,
    description: pageDescription,
    url: "/products/auditpulse",
  },
  twitter: {
    card: "summary_large_image",
    title: pageTitle,
    description: pageDescription,
  },
};

const CAPABILITIES = [
  {
    title: "Spreadsheet upload using recording URLs",
    description:
      "Submit call batches using a structured spreadsheet of recording URLs inside the AuditPulse AI application.",
    icon: FileSpreadsheet,
  },
  {
    title: "Call transcription",
    description:
      "Convert submitted call recordings into readable call transcripts so reviewers can inspect conversations directly.",
    icon: FileAudio,
  },
  {
    title: "Configurable audit criteria by campaign",
    description:
      "Define distinct QA rules, verification steps, and policy checks per campaign so each client program or support queue is reviewed against its own playbook.",
    icon: SlidersHorizontal,
  },
  {
    title: "Review of QA findings and transcripts",
    description:
      "Inspect criterion-level AI findings alongside the relevant transcript excerpts to prioritize which calls require human follow-up or coaching.",
    icon: ClipboardList,
  },
] as const;

const CAMPAIGN_PROFILES = [
  {
    name: "Inbound Billing Support",
    criteria: [
      "Opening greeting and recording disclosure",
      "Identity verification before account lookup",
      "Fee waiver eligibility wording",
      "Ticket summary and next steps",
    ],
  },
  {
    name: "Order & Delivery Desk",
    criteria: [
      "Order reference confirmed accurately",
      "Replacement vs. refund policy stated",
      "Clear resolution timeline communicated",
      "Polite closing and confirmation check",
    ],
  },
  {
    name: "Account Renewal Queue",
    criteria: [
      "Plan term and renewal notice explained",
      "Key questions addressed accurately",
      "Cancellation option stated without pressure",
      "Follow-up email destination verified",
    ],
  },
] as const;

const FAQ_ITEMS = [
  {
    question: "Who is AuditPulse AI for?",
    answer:
      "AuditPulse AI is built for BPO founders, operations heads, QA managers, and customer support leaders who review recorded voice calls against documented quality criteria.",
  },
  {
    question: "How are calls submitted?",
    answer:
      "Within the AuditPulse AI application, teams can upload calls via a spreadsheet containing recording URLs. Recordings are never uploaded through this marketing website.",
  },
  {
    question: "Can QA criteria vary by campaign?",
    answer:
      "Yes. Audit criteria are configurable by campaign so separate client programs, departments, or call types are evaluated against their own QA standards rather than a single generic scorecard.",
  },
  {
    question: "How do we request a pilot?",
    answer:
      "Use the contact form with Pilot selected to request a free pilot for up to 100 calls. We will discuss your campaign criteria and agree on recording access and pilot setup separately before any recordings are shared.",
  },
  {
    question: "Should we share call recordings or transcripts through the website form?",
    answer:
      "No. Please don’t include call recordings, recording links, or customer transcripts on zeram.online. All customer sign-in and call auditing data stay on the separate AuditPulse AI application once setup is agreed.",
  },
] as const;

export default function AuditPulsePage() {
  const auditPulseAppUrl = getAuditPulseAppUrl();

  return (
    <>
      <JsonLd data={buildAuditPulseJsonLd()} />

      {/* Hero */}
      <section className="hero-ambient border-b border-line">
        <div className="mx-auto max-w-6xl px-6 pt-16 pb-16 sm:pt-24 sm:pb-20 lg:px-8">
          <div className="max-w-3xl">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-mint">
              ZERAM · Product
            </p>
            <h1 className="mt-4 text-4xl font-semibold tracking-[-0.03em] text-ink sm:text-5xl lg:leading-[1.08]">
              Call Audit Software for BPOs
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-ink-secondary sm:text-xl">
              AuditPulse AI helps BPOs and customer support teams audit recorded
              calls. Upload a spreadsheet of recording links and apply QA criteria
              for each client campaign. AuditPulse transcribes the calls and drafts
              findings for your reviewers, who make the final decision.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Link
                href="/contact?interest=pilot"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-mint px-6 py-2.5 text-sm font-semibold text-mint-ink transition-colors hover:bg-mint-hover"
              >
                <span>Request a free pilot</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/contact?interest=demo"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-line-strong bg-surface px-6 py-2.5 text-sm font-medium text-ink transition-colors hover:border-ink-muted hover:bg-elevated"
              >
                <span>Book a demo</span>
              </Link>
              {auditPulseAppUrl ? (
                <a
                  href={auditPulseAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-line bg-base px-5 py-2.5 text-sm font-medium text-ink-secondary transition-colors hover:border-mint/45 hover:text-mint"
                >
                  <span>Open AuditPulse AI</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              ) : null}
            </div>
          </div>
        </div>
      </section>

      {/* How recorded call audits work */}
      <section className="border-b border-line bg-[#0d1014]">
        <div className="mx-auto max-w-6xl px-6 py-20 sm:py-24 lg:px-8">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-mint">
              Capabilities
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-[-0.025em] text-ink sm:text-4xl">
              What AuditPulse AI does
            </h2>
            <p className="mt-4 text-base leading-relaxed text-ink-secondary">
              Review each finding alongside the relevant transcript excerpt so
              your QA team can confirm it and decide what needs coaching.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {CAPABILITIES.map((capability, index) => {
              const Icon = capability.icon;
              return (
                <article
                  key={capability.title}
                  className={`card-interactive rounded-2xl border border-line bg-surface p-6 ${
                    index === 0 ? "md:col-span-2 lg:col-span-2" : ""
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-mint/25 bg-mint/[0.07] text-mint">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <span className="font-mono text-xs text-ink-muted">
                      0{index + 1}
                    </span>
                  </div>
                  <h3 className="mt-5 text-base font-semibold leading-snug text-ink">
                    {capability.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary">
                    {capability.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Compact fictional audit example */}
      <section className="border-b border-line">
        <div className="mx-auto max-w-6xl px-6 py-20 sm:py-24 lg:px-8">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-mint">
              Fictional audit example
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-[-0.025em] text-ink sm:text-4xl">
              AI findings designed to guide human review.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-ink-secondary">
              Below is a synthetic example showing how a configured criterion
              links directly to a transcript excerpt and a coaching note.
            </p>
          </div>

          <div className="mt-10">
            <AuditExampleCard />
          </div>
        </div>
      </section>

      {/* Campaign criteria illustration */}
      <section className="border-b border-line bg-[#0d1014]">
        <div className="mx-auto max-w-6xl px-6 py-20 sm:py-24 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-mint">
                Per-campaign configuration
              </p>
              <h2 className="mt-3 text-2xl font-semibold tracking-[-0.02em] text-ink sm:text-3xl">
                Separate QA standards for separate queues.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ink-secondary sm:text-base">
                Multi-campaign BPOs and support teams rarely share a single
                checklist. Configure distinct criteria sets for each queue.
              </p>
            </div>
            <span className="shrink-0 font-mono text-xs text-ink-muted">
              Illustrative criteria sets
            </span>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {CAMPAIGN_PROFILES.map((profile) => (
              <div
                key={profile.name}
                className="rounded-2xl border border-line bg-surface p-6"
              >
                <p className="text-xs font-mono text-ink-muted">
                  Sample campaign
                </p>
                <h3 className="mt-1.5 text-base font-semibold text-ink">
                  {profile.name}
                </h3>
                <ul className="mt-4 space-y-2.5 border-t border-line pt-4 text-xs leading-relaxed text-ink-secondary">
                  {profile.criteria.map((line) => (
                    <li key={line} className="flex items-start gap-2.5">
                      <span
                        className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-mint"
                        aria-hidden="true"
                      />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Short FAQ */}
      <aside className="mx-auto max-w-5xl px-6 py-8">
        <Link
          href="/resources/call-center-qa-scorecard"
          className="font-medium underline underline-offset-4"
        >
          Download the free call center QA scorecard template
        </Link>
      </aside>

      <section aria-labelledby="faq-heading" className="bg-[#0d1014]">
        <div className="mx-auto max-w-4xl px-6 py-20 sm:py-24 lg:px-8">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-mint">
            FAQ
          </p>
          <h2
            id="faq-heading"
            className="mt-3 text-3xl font-semibold tracking-[-0.025em] text-ink"
          >
            Common questions
          </h2>

          <div className="mt-10 divide-y divide-line rounded-2xl border border-line bg-surface">
            {FAQ_ITEMS.map((item) => (
              <details key={item.question} open className="group">
                <summary className="flex min-h-[56px] cursor-pointer items-center justify-between gap-4 px-6 py-4 text-left text-sm font-semibold text-white transition-colors hover:text-mint sm:text-base">
                  <span>{item.question}</span>
                  <ChevronDown
                    className="faq-chevron h-4 w-4 shrink-0 text-mint"
                    aria-hidden="true"
                  />
                </summary>
                <div className="px-6 pb-5 text-sm leading-relaxed text-ink-secondary">
                  {item.answer}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Final pilot CTA */}
      <section className="bg-[#0b0d0f]">
        <div className="mx-auto max-w-6xl px-6 py-20 sm:py-24 lg:px-8">
          <div className="rounded-2xl border border-mint/25 bg-gradient-to-b from-[#13191d] to-surface p-8 sm:p-12">
            <div className="max-w-2xl">
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-mint">
                Free pilot
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-[-0.025em] text-ink sm:text-4xl">
                Try AuditPulse AI on up to 100 calls for free.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-ink-secondary">
                Evaluate AuditPulse AI using your own campaign QA criteria
                before making operational changes. Recording access, scope, and
                pilot setup are agreed separately after an initial conversation.
              </p>
              <p className="mt-3 text-xs leading-relaxed text-ink-muted">
                Please don’t include call recordings, recording links, or
                customer transcripts.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Link
                  href="/contact?interest=pilot"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-mint px-6 py-2.5 text-sm font-semibold text-mint-ink transition-colors hover:bg-mint-hover"
                >
                  <span>Request a free pilot</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/contact?interest=demo"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-line-strong bg-base px-6 py-2.5 text-sm font-medium text-ink transition-colors hover:border-ink-muted hover:bg-elevated"
                >
                  <span>Book a demo</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
