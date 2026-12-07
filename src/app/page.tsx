import type { Metadata } from "next";
import Link from "next/link";
import { headers } from "next/headers";
import {
  ArrowRight,
  CheckSquare,
  ClipboardCheck,
  ExternalLink,
  FileSpreadsheet,
  FileText,
  Layers,
  ListChecks,
  SlidersHorizontal,
} from "lucide-react";
import {
  BRAND_NAME,
  BRAND_TAGLINE,
  getAuditPulseAppUrl,
} from "@/lib/config";
import {
  buildAuditPulseJsonLd,
  buildOrganizationJsonLd,
  buildWebsiteJsonLd,
} from "@/lib/structured-data";
import { HeroAuditPreview } from "@/components/hero-audit-preview";
import { JsonLd } from "@/components/json-ld";

export const metadata: Metadata = {
  verification: { google: "XtWMadGhCzgS0jzgX2FocYIladlLM8XuI2KpPbwEJq8" },
  title: {
    absolute: `${BRAND_NAME} — AI software for business operations`,
  },
  description:
    "ZERAM builds AI tools for operations teams. Our first product, AuditPulse AI, helps BPO and support teams review calls against their own QA standards.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    siteName: BRAND_NAME,
    title: `${BRAND_NAME} — AI software for business operations`,
    description:
      "ZERAM builds AI tools for operations teams. Our first product, AuditPulse AI, helps BPO and support teams review calls against their own QA standards.",
    url: "/",
  },
};

const WORKFLOW_STEPS = [
  {
    step: "01",
    title: "Submit calls through a spreadsheet or recording URLs.",
    detail:
      "Upload a call list or submit recording URLs inside the separate AuditPulse AI application.",
    icon: FileSpreadsheet,
  },
  {
    step: "02",
    title:
      "AuditPulse AI transcribes the recordings and evaluates them against the configured QA criteria.",
    detail:
      "Each call is turned into a readable transcript and checked against the rules your QA team sets for that campaign.",
    icon: SlidersHorizontal,
  },
  {
    step: "03",
    title:
      "Review transcripts, findings, and reports to decide which calls need follow-up.",
    detail:
      "Inspect linked transcript excerpts, confirm outcomes with your reviewers, and review findings with your team.",
    icon: FileText,
  },
] as const;

const PRACTICAL_USES = [
  {
    title: "Consistent scoring across calls",
    description:
      "Apply the same written campaign criteria to every submitted call so QA analysts evaluate conversations from a shared baseline.",
    icon: CheckSquare,
  },
  {
    title: "Prioritizing coaching reviews",
    description:
      "Start manual reviews with calls where criteria were missed or flagged instead of hunting through full recordings at random.",
    icon: ListChecks,
  },
  {
    title: "Spotting recurring issues across campaigns",
    description:
      "Surface repeated policy gaps, greeting omissions, or process friction across queues so operations leaders can update scripts and training.",
    icon: Layers,
  },
] as const;

export default async function HomePage() {
  const nonce = (await headers()).get("x-nonce");
  const auditPulseAppUrl = getAuditPulseAppUrl();

  return (
    <>
      <JsonLd data={buildWebsiteJsonLd()} nonce={nonce} />
      <JsonLd data={buildOrganizationJsonLd()} nonce={nonce} />
      <JsonLd data={buildAuditPulseJsonLd()} nonce={nonce} />

      {/* 1. Hero */}
      <section className="hero-ambient relative border-b border-line">
        <div className="mx-auto max-w-6xl px-6 pt-16 pb-20 sm:pt-24 sm:pb-24 lg:px-8">
          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-2 rounded-full border border-mint/25 bg-mint/[0.06] px-3 py-1 text-xs font-medium text-mint">
              <span>{BRAND_TAGLINE}</span>
            </p>

            <h1 className="mt-6 text-4xl font-semibold tracking-[-0.03em] text-ink sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]">
              AI software for business operations.
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-ink-secondary sm:text-lg sm:leading-[1.65]">
              ZERAM builds AI tools for operations teams. Our first product,
              AuditPulse AI, helps BPO and support teams review calls against
              their own QA standards.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                href="/contact?interest=demo"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-mint px-6 py-2.5 text-sm font-semibold text-mint-ink transition-colors hover:bg-mint-hover"
              >
                <span>Book a demo</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/products/auditpulse"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-line-strong bg-surface px-6 py-2.5 text-sm font-medium text-ink transition-colors hover:border-ink-muted hover:bg-elevated"
              >
                <span>Explore AuditPulse AI</span>
              </Link>
            </div>
          </div>

          <div className="mt-14 lg:mt-16">
            <HeroAuditPreview />
          </div>
        </div>
      </section>

      {/* 2. AuditPulse AI Product Section */}
      <section className="border-b border-line bg-[#0d1014]">
        <div className="mx-auto max-w-6xl px-6 py-20 sm:py-24 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-6">
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-mint">
                Flagship product · AuditPulse AI
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-[-0.025em] text-ink sm:text-4xl">
                Review calls against your own QA standards.
              </h2>
              <p className="mt-5 text-base leading-relaxed text-ink-secondary">
                Every BPO program and customer support queue has its own
                verification steps, disclosures, and handling rules. AuditPulse
                AI is a call quality auditing platform designed to evaluate
                submitted recordings against the criteria you configure—keeping
                transcripts and draft findings together for your QA reviewers.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link
                  href="/products/auditpulse"
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-line-strong bg-surface px-5 py-2 text-sm font-medium text-ink transition-colors hover:border-mint/50 hover:bg-elevated"
                >
                  <span>Read product overview</span>
                  <ArrowRight className="h-4 w-4 text-mint" aria-hidden="true" />
                </Link>

                {auditPulseAppUrl ? (
                  <a
                    href={auditPulseAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium text-ink-secondary transition-colors hover:text-mint"
                  >
                    <span>Open AuditPulse AI</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ) : null}
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-2xl border border-line bg-surface p-6 sm:p-7">
                <div className="flex items-center gap-2.5 border-b border-line pb-4">
                  <ClipboardCheck
                    className="h-4 w-4 text-mint"
                    aria-hidden="true"
                  />
                  <h3 className="text-sm font-semibold text-ink">
                    Built for QA managers and operations leads
                  </h3>
                </div>
                <dl className="mt-5 space-y-5 text-sm">
                  <div className="grid grid-cols-1 gap-1 sm:grid-cols-3 sm:gap-4">
                    <dt className="font-mono text-xs uppercase tracking-[0.08em] text-ink-muted">
                      Inputs
                    </dt>
                    <dd className="text-ink-secondary sm:col-span-2">
                      Spreadsheet uploads referencing call recording URLs.
                    </dd>
                  </div>
                  <div className="grid grid-cols-1 gap-1 border-t border-line/70 pt-5 sm:grid-cols-3 sm:gap-4">
                    <dt className="font-mono text-xs uppercase tracking-[0.08em] text-ink-muted">
                      Standards
                    </dt>
                    <dd className="text-ink-secondary sm:col-span-2">
                      Configurable audit criteria set per campaign so each queue
                      matches its actual operating playbook.
                    </dd>
                  </div>
                  <div className="grid grid-cols-1 gap-1 border-t border-line/70 pt-5 sm:grid-cols-3 sm:gap-4">
                    <dt className="font-mono text-xs uppercase tracking-[0.08em] text-ink-muted">
                      Outputs
                    </dt>
                    <dd className="text-ink-secondary sm:col-span-2">
                      Call transcripts and criterion-level QA findings for
                      reviewer follow-up.
                    </dd>
                  </div>
                  <div className="grid grid-cols-1 gap-1 border-t border-line/70 pt-5 sm:grid-cols-3 sm:gap-4">
                    <dt className="font-mono text-xs uppercase tracking-[0.08em] text-ink-muted">
                      Separation
                    </dt>
                    <dd className="text-ink-secondary sm:col-span-2">
                      Runs as a separate application. No recordings or customer
                      transcripts are collected on zeram.online.
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Three-step workflow */}
      <section className="border-b border-line">
        <div className="mx-auto max-w-6xl px-6 py-20 sm:py-24 lg:px-8">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-mint">
              Workflow
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-[-0.025em] text-ink sm:text-4xl">
              Three steps from recording to QA review.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-ink-secondary">
              Designed to fit alongside existing telephony and QA review
              routines without changing how agents handle live calls.
            </p>
          </div>

          <ol className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {WORKFLOW_STEPS.map((item) => {
              const Icon = item.icon;
              return (
                <li
                  key={item.step}
                  className="card-interactive flex flex-col rounded-2xl border border-line bg-surface p-6 sm:p-7"
                >
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-mono text-xs font-medium tracking-[0.12em] text-mint">
                      STEP {item.step}
                    </span>
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-line bg-base text-ink-secondary">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </div>
                  </div>
                  <h3 className="mt-6 text-base font-semibold leading-snug text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                    {item.detail}
                  </p>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* 4. Practical uses */}
      <section className="border-b border-line bg-[#0d1014]">
        <div className="mx-auto max-w-6xl px-6 py-20 sm:py-24 lg:px-8">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-mint">
              Practical uses
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-[-0.025em] text-ink sm:text-4xl">
              Where teams apply AuditPulse AI.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-ink-secondary">
              Practical support for manual QA review teams working across high
              call volumes and multiple client or internal queues.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {PRACTICAL_USES.map((item) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.title}
                  className="card-interactive rounded-2xl border border-line bg-surface p-6 sm:p-7"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-mint/25 bg-mint/[0.07] text-mint">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 text-lg font-semibold tracking-tight text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary">
                    {item.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section aria-labelledby="scorecard-heading" className="border-b border-line">
        <div className="mx-auto max-w-6xl px-6 py-12 lg:px-8">
          <h2 id="scorecard-heading" className="text-2xl font-semibold tracking-tight text-ink">
            Free call center QA scorecard
          </h2>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-ink-secondary">
            Give reviewers a shared way to score recorded calls. The template includes eight
            weighted criteria, a worked example, and a spreadsheet-ready CSV.
          </p>
          <Link
            href="/resources/call-center-qa-scorecard"
            className="mt-4 inline-flex min-h-[44px] items-center gap-2 font-medium text-mint underline underline-offset-4"
          >
            Get the call center QA scorecard template
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* 5. Short company section */}
      <section className="border-b border-line">
        <div className="mx-auto max-w-6xl px-6 py-20 sm:py-24 lg:px-8">
          <div className="grid grid-cols-1 gap-8 rounded-2xl border border-line bg-surface p-8 sm:p-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-8">
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-mint">
                About {BRAND_NAME}
              </p>
              <h2 className="mt-3 text-2xl font-semibold tracking-[-0.02em] text-ink sm:text-3xl">
                Software structured around operational workflows.
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-secondary">
                ZERAM builds practical AI software around defined operational
                tasks where teams already hold clear standards. Rather than
                replacing reviewer judgment, our products organize source
                evidence so operations teams can inspect exceptions faster and
                keep final decisions with their managers.
              </p>
            </div>
            <div className="lg:col-span-4 lg:flex lg:justify-end">
              <Link
                href="/about"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-line-strong bg-elevated px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:border-mint/50 hover:bg-subtle"
              >
                <span>About ZERAM</span>
                <ArrowRight className="h-4 w-4 text-mint" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Closing CTA */}
      <section className="subtle-grid relative bg-[#0c0f13]">
        <div className="mx-auto max-w-6xl px-6 py-20 sm:py-24 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-semibold tracking-[-0.025em] text-ink sm:text-4xl">
              See AuditPulse AI on your workflow
            </h2>
            <p className="mt-4 text-base leading-relaxed text-ink-secondary">
              Request a free pilot for up to 100 calls or schedule a walkthrough
              with your QA criteria. Recording access and pilot setup are agreed
              separately after we speak.
            </p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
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
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
