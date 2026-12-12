import { BenefitsBanner } from "@/components/benefits-banner";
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
  PackageCheck,
  Receipt,
  SlidersHorizontal,
} from "lucide-react";
import {
  BRAND_DESCRIPTION,
  BRAND_NAME,
  getAuditPulseAppUrl,
  getInvoicePulseAppUrl,
} from "@/lib/config";
import {
  buildAuditPulseJsonLd,
  buildInvoicePulseJsonLd,
  buildOrganizationJsonLd,
  buildWebsiteJsonLd,
} from "@/lib/structured-data";
import { HeroAuditPreview } from "@/components/hero-audit-preview";
import { JsonLd } from "@/components/json-ld";
import { RETURN_PILOT_PATH } from "@/lib/navigation";

export const metadata: Metadata = {
  verification: { google: "XtWMadGhCzgS0jzgX2FocYIladlLM8XuI2KpPbwEJq8" },
  title: {
    absolute: `${BRAND_NAME} — AI software for business operations`,
  },
  description: BRAND_DESCRIPTION,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    siteName: BRAND_NAME,
    title: `${BRAND_NAME} — AI software for business operations`,
    description: BRAND_DESCRIPTION,
    url: "/",
  },
};

const PRODUCT_CARDS = [
  {
    name: "AuditPulse AI",
    href: "/products/auditpulse",
    linkLabel: "Explore call quality auditing",
    audience: "For BPO and support teams",
    description:
      "Call quality auditing that checks recorded calls against your own scorecards and shows transcript evidence for every finding.",
    benefits: [
      "Apply client and campaign QA criteria",
      "Trace findings to the transcript",
      "Keep reviewers in final control",
    ],
    icon: ListChecks,
  },
  {
    name: "InvoicePulse AI",
    href: "/products/invoicepulse",
    linkLabel: "Explore supplier invoice auditing",
    audience: "For finance and operations teams",
    description:
      "Supplier invoice auditing that checks invoices against purchase orders and contract rates, then flags money leakage with evidence.",
    benefits: [
      "Catch duplicates, rate and quantity mismatches",
      "See amount at risk with side-by-side evidence",
      "Draft supplier dispute emails from findings",
    ],
    icon: Receipt,
  },
  {
    name: "ReturnPilot AI",
    href: RETURN_PILOT_PATH,
    linkLabel: "Explore Shopify returns on WhatsApp",
    audience: "For Shopify merchants",
    description:
      "Customers request returns on WhatsApp. Your team reviews verified orders, photos and return policy checks in one inbox.",
    benefits: [
      "Let customers select an order on WhatsApp",
      "Set return windows and photo requirements",
      "Review each request before deciding",
    ],
    icon: PackageCheck,
  },
] as const;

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
  const invoicePulseAppUrl = getInvoicePulseAppUrl();

  return (
    <>
      <JsonLd data={buildWebsiteJsonLd()} />
      <JsonLd data={buildOrganizationJsonLd()} />
      <JsonLd data={buildAuditPulseJsonLd()} />
      <JsonLd data={buildInvoicePulseJsonLd()} />

      <BenefitsBanner />
      <section className="home-hero home-hero-feature border-b border-line">
        <div className="marketing-container grid items-center gap-10 py-16 sm:py-24 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12 lg:py-24">
          <div className="min-w-0">
            <p className="marketing-label text-mint">ZERAM · AI for business operations</p>
            <h1 className="marketing-display mt-5 max-w-[14ch]">
              AI software that finds what{" "}
              <span className="text-mint">operations teams miss.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-secondary">
              ZERAM helps teams audit calls, check supplier invoices and
              manage Shopify returns on WhatsApp.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/contact?interest=pilot" className="marketing-button marketing-primary">
                Request a free pilot <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
              <Link href="/contact?interest=demo" className="marketing-button marketing-secondary">
                Book a demo
              </Link>
            </div>
          </div>

          <div className="home-preview min-w-0">
            <div className="rounded-2xl border border-white/10 bg-[#0a1411]/85 p-4 sm:p-5">
              <div className="flex items-center justify-between gap-3">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-mint">
                  Explore the products
                </p>
                <span className="font-mono text-[11px] text-ink-muted">{PRODUCT_CARDS.length} interactive tours</span>
              </div>
              <ul className="mt-4 space-y-3">
                {PRODUCT_CARDS.map(({ name, href, audience, description, icon: Icon }) => (
                  <li key={href}>
                    <Link
                      href={href}
                      className="suite-link group flex items-start gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-4 transition-colors hover:border-mint/40 hover:bg-white/[0.06]"
                    >
                      <span className="home-icon shrink-0">
                        <Icon className="size-5" aria-hidden="true" />
                      </span>
                      <span className="min-w-0">
                        <span className="flex items-center gap-1.5 text-sm font-semibold text-ink">
                          {name}
                          <ArrowRight
                            className="size-4 text-mint transition-transform group-hover:translate-x-1"
                            aria-hidden="true"
                          />
                        </span>
                        <span className="mt-0.5 block text-xs font-medium text-mint">
                          {audience}
                        </span>
                        <span className="mt-1 block text-xs leading-relaxed text-ink-secondary">
                          {description}
                        </span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-xs leading-relaxed text-ink-muted">
                Your team reviews the evidence and makes the final decision.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="home-light">
        <div className="marketing-container py-16 sm:py-24">
          <div className="max-w-2xl">
            <p className="marketing-label">Products</p>
            <h2 className="marketing-heading mt-3">
              Call quality, supplier invoices and customer returns
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#435b50]">
              Check a transcript, compare an invoice with a purchase order
              or review a return request against your store policy.
            </p>
          </div>

          <div className="mt-9 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {PRODUCT_CARDS.map(
              ({ name, href, linkLabel, audience, description, benefits, icon: Icon }) => (
                <article key={href} className="home-workflow-card flex flex-col">
                  <div className="flex items-center justify-between gap-4">
                    <span className="home-icon">
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <span className="text-right text-xs font-medium text-[#4a6358]">
                      {audience}
                    </span>
                  </div>
                  <h3 className="mt-6 text-xl font-semibold tracking-tight">{name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#435b50]">
                    {description}
                  </p>
                  <ul className="mt-4 flex-1 space-y-2">
                    {benefits.map((benefit) => (
                      <li key={benefit} className="flex items-start gap-2 text-sm leading-relaxed text-[#435b50]">
                        <CheckSquare className="mt-0.5 size-4 shrink-0 text-[#21614d]" aria-hidden="true" />
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                  <Link
                    href={href}
                    className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#155843] underline-offset-4 hover:underline"
                  >
                    {linkLabel}
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </Link>
                </article>
              )
            )}
          </div>
        </div>
      </section>

      <section className="home-light">
        <div className="marketing-container py-16 sm:py-24">
          <div className="max-w-2xl">
            <p className="marketing-label">Inside AuditPulse AI</p>
            <h2 className="marketing-heading mt-3">From recording to QA review</h2>
            <p className="mt-4 text-base leading-relaxed text-[#435b50]">
              AuditPulse AI still works the same way: submit calls, apply your
              campaign criteria, and review the findings with transcript
              evidence attached.
            </p>
          </div>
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
          <div className="grid gap-10 lg:grid-cols-2 lg:gap-12">
            <div id="sample-audit" className="scroll-mt-20">
              <p className="marketing-label">Sample call finding</p>
              <h2 className="marketing-heading mt-3">See where a reviewer should look.</h2>
              <p className="mt-4 max-w-lg text-sm leading-relaxed text-[#435b50]">
                This interactive AuditPulse AI preview uses synthetic call data.
                Select a criterion to inspect the finding and the transcript
                excerpt behind it.
              </p>
              <div className="mt-6">
                <HeroAuditPreview compact />
              </div>
              <Link
                href="/products/auditpulse#sample-audit"
                className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#155843] underline-offset-4 hover:underline"
              >
                See the full sample audit
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </div>

            <div>
              <p className="marketing-label">For QA and operations teams</p>
              <h2 className="marketing-heading mt-3">Make call reviews easier to act on</h2>
              <ul className="mt-6 divide-y divide-[#cfddd5] border-y border-[#cfddd5]">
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
            <h2 className="marketing-heading">Try ZERAM with your own work</h2>
            <p className="mt-4 max-w-xl leading-relaxed text-[#435b50]">
              Request an AuditPulse AI pilot for up to 100 calls, or create an
              InvoicePulse AI account to try your first 100 invoices for free.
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
            {invoicePulseAppUrl ? (
              <a href={invoicePulseAppUrl} target="_blank" rel="noopener noreferrer" className="marketing-button underline underline-offset-4">
                Start a free InvoicePulse pilot <ExternalLink className="size-4" aria-hidden="true" />
              </a>
            ) : null}
            <Link href={RETURN_PILOT_PATH} className="marketing-button underline underline-offset-4">
              Explore ReturnPilot AI <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
