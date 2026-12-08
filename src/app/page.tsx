import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  CheckSquare,
  ExternalLink,
  FileSpreadsheet,
  FileText,
  Layers,
  ListChecks,
  SlidersHorizontal,
} from "lucide-react";
import { BRAND_NAME, getAuditPulseAppUrl } from "@/lib/config";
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
    title: "Submit call recordings",
    detail: "Upload a spreadsheet of calls or submit recording URLs in AuditPulse AI.",
    icon: FileSpreadsheet,
  },
  {
    title: "Apply your QA criteria",
    detail: "AuditPulse AI transcribes each call and checks it against the rules you set for that campaign.",
    icon: SlidersHorizontal,
  },
  {
    title: "Review the findings",
    detail: "Inspect transcript evidence and draft findings to decide which calls need follow-up.",
    icon: FileText,
  },
] as const;

const PRACTICAL_USES = [
  {
    title: "Consistent scoring",
    detail: "Give reviewers a shared baseline by applying the same campaign criteria to every submitted call.",
    icon: CheckSquare,
  },
  {
    title: "Focused coaching",
    detail: "Start with flagged calls and jump to the parts of the conversation worth reviewing.",
    icon: ListChecks,
  },
  {
    title: "Recurring QA issues",
    detail: "Spot repeated omissions and policy gaps across queues to improve scripts and training.",
    icon: Layers,
  },
] as const;

export default function HomePage() {
  const auditPulseAppUrl = getAuditPulseAppUrl();

  return (
    <>
      <JsonLd data={buildWebsiteJsonLd()} />
      <JsonLd data={buildOrganizationJsonLd()} />
      <JsonLd data={buildAuditPulseJsonLd()} />

      <section className="home-hero home-hero-feature border-b border-line">
        <div className="marketing-container grid items-center gap-10 py-16 sm:py-24 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12 lg:py-24">
          <div className="min-w-0">
            <p className="marketing-label text-mint">AuditPulse AI for BPO and support teams</p>
            <h1 className="marketing-display mt-5">
              Find the calls that <span className="text-mint">need a closer look.</span>
            </h1>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-ink-secondary">
              AuditPulse AI checks recorded calls against your scorecard and shows reviewers
              exactly where to look in the transcript.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/contact?interest=demo" className="marketing-button marketing-primary">
                Book a demo <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
              <Link href="/products/auditpulse" className="marketing-button marketing-secondary">
                Explore AuditPulse AI
              </Link>
            </div>
          </div>
          <div id="sample-audit" className="home-preview min-w-0 scroll-mt-20">
            <HeroAuditPreview compact />
          </div>
        </div>
      </section>

      <section className="home-light">
        <div className="marketing-container py-16 sm:py-24">
          <p className="marketing-label">Workflow</p>
          <h2 className="marketing-heading mt-3">From recording to QA review</h2>
          <ol className="mt-9 grid gap-4 md:grid-cols-3">
            {WORKFLOW_STEPS.map(({ title, detail, icon: Icon }, index) => (
              <li key={title} className="home-workflow-card">
                <div className="flex items-center justify-between gap-4">
                  <span className="home-icon"><Icon className="size-5" aria-hidden="true" /></span>
                  <span className="font-mono text-sm text-[#4a6358]">0{index + 1}</span>
                </div>
                <h3 className="mt-6 text-xl font-semibold tracking-tight">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#435b50]">{detail}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="home-light">
        <div className="marketing-container py-16 sm:py-24">
          <div className="grid gap-8 lg:grid-cols-[0.85fr_1fr] lg:gap-20">
            <div>
              <p className="marketing-label">For QA and operations teams</p>
              <h2 className="marketing-heading mt-3">Make call reviews easier to act on</h2>
            </div>
            <ul className="divide-y divide-[#cfddd5] border-y border-[#cfddd5]">
              {PRACTICAL_USES.map(({ title, detail, icon: Icon }) => (
                <li key={title} className="flex gap-4 py-5">
                  <span className="home-icon shrink-0"><Icon className="size-5" aria-hidden="true" /></span>
                  <div>
                    <h3 className="text-lg font-semibold tracking-tight">{title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-[#435b50]">{detail}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div className="mt-10 grid gap-4 md:grid-cols-2">
            <Link href="/resources/call-center-qa-scorecard" className="home-resource">
              <span>
                <span className="block font-semibold">Free call center QA scorecard</span>
                <span className="mt-1 block text-sm text-[#435b50]">Eight weighted criteria, a worked example, and a CSV template.</span>
              </span>
              <ArrowRight className="size-5 shrink-0" aria-hidden="true" />
            </Link>
            <Link href="/about" className="home-resource">
              <span>
                <span className="block font-semibold">About ZERAM</span>
                <span className="mt-1 block text-sm text-[#435b50]">Meet the team building AI software for operations.</span>
              </span>
              <ArrowRight className="size-5 shrink-0" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <section className="home-light pb-16 sm:pb-24">
        <div className="marketing-container home-pilot-band grid gap-6 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <h2 className="marketing-heading">Try AuditPulse AI with your QA criteria</h2>
            <p className="mt-4 max-w-xl leading-relaxed text-[#435b50]">
              Book a walkthrough or request a free pilot for up to 100 calls.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 lg:flex-col lg:items-stretch">
            <Link href="/contact?interest=pilot" className="marketing-button marketing-primary">
              Request a free pilot <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
            <Link href="/contact?interest=demo" className="marketing-button underline underline-offset-4">Book a demo</Link>
            {auditPulseAppUrl ? (
              <a href={auditPulseAppUrl} target="_blank" rel="noopener noreferrer" className="marketing-button underline underline-offset-4">
                Open AuditPulse AI <ExternalLink className="size-4" aria-hidden="true" />
              </a>
            ) : null}
          </div>
        </div>
      </section>
    </>
  );
}
