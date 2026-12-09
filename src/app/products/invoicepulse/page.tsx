import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  ClipboardList,
  Copy,
  ExternalLink,
  FileSpreadsheet,
  ListChecks,
  Mail,
  Package,
  Percent,
  Receipt,
  SlidersHorizontal,
  TrendingUp,
} from "lucide-react";
import { getInvoicePulseAppUrl, getPublicContactEmail } from "@/lib/config";
import { buildInvoicePulseJsonLd } from "@/lib/structured-data";
import {
  InvoicePulseHeroPreview,
  InvoicePulseLeakReport,
} from "@/components/invoicepulse-preview";
import { JsonLd } from "@/components/json-ld";

const productPath = "/products/invoicepulse";
const pageTitle = "Supplier Invoice Audit Software | InvoicePulse AI";
const pageDescription =
  "InvoicePulse AI checks supplier invoices against purchase orders and contract rates and flags money leakage with evidence. Catch duplicate invoices, rate mismatches, quantity mismatches, items not on the PO, GST or tax errors, and price creep.";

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
    title: "Upload",
    description:
      "Add the supplier invoices, purchase orders, and contract rate details you want reviewed for the period.",
    icon: FileSpreadsheet,
  },
  {
    step: "02",
    title: "AI matches",
    description:
      "InvoicePulse AI compares each invoice line against the purchase order and the contract rate, then flags the lines that do not match.",
    icon: SlidersHorizontal,
  },
  {
    step: "03",
    title: "Review and recover",
    description:
      "Reviewers confirm or dismiss each finding, see the amount at risk, and can draft a dispute email to the supplier.",
    icon: ClipboardList,
  },
] as const;

const CHECKS = [
  {
    title: "Duplicate invoices",
    description:
      "Flags invoices that repeat an invoice number, amount, or delivery already recorded.",
    icon: Copy,
  },
  {
    title: "Rate mismatches vs contract",
    description:
      "Compares billed unit rates with the contract rate agreed for that item or supplier.",
    icon: Percent,
  },
  {
    title: "Quantity mismatches vs PO",
    description:
      "Checks billed quantities against the quantity approved on the matching purchase order.",
    icon: Package,
  },
  {
    title: "Items not on the PO",
    description:
      "Highlights invoice lines that do not appear on the referenced purchase order.",
    icon: ListChecks,
  },
  {
    title: "GST and tax errors",
    description:
      "Checks tax and GST values on the invoice for inconsistencies against the billed lines.",
    icon: Receipt,
  },
  {
    title: "Price creep",
    description:
      "Spots gradual increases in unit price across invoices compared with the contract baseline.",
    icon: TrendingUp,
  },
] as const;

const AUDIENCES = [
  "Finance teams",
  "Accounts payable teams",
  "Operations teams",
  "Restaurant chains",
  "Retail",
  "Manufacturing",
  "Hospitals",
  "Hotels",
  "Logistics",
] as const;

export default function InvoicePulsePage() {
  const invoicePulseAppUrl = getInvoicePulseAppUrl();
  const publicContactEmail = getPublicContactEmail();

  return (
    <div className="product-scope">
      <JsonLd data={buildInvoicePulseJsonLd()} />

      <section className="ap-dark home-hero text-[var(--ap-hero-text)]">
        <div className="mx-auto max-w-6xl px-6 pt-14 pb-16 sm:pt-20 sm:pb-20 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--ap-mint)]">
                ZERAM · InvoicePulse AI
              </p>
              <h1 className="marketing-heading mt-4 text-[var(--ap-hero-text)]">
                Find the invoices that cost you money.
              </h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-[var(--ap-hero-secondary)] sm:text-lg">
                InvoicePulse AI checks supplier invoices against purchase orders
                and contract rates, then flags money leakage with the evidence
                attached.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                <Link
                  href="/contact?interest=invoicepulse-pilot"
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg bg-[var(--ap-mint)] px-6 py-2.5 text-sm font-semibold text-[var(--ap-mint-ink)] transition-colors hover:bg-[var(--ap-mint-hover)]"
                >
                  <span>Request a free pilot</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="#sample-leak-report"
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg border border-[var(--ap-navy-border)] px-6 py-2.5 text-sm font-semibold text-[var(--ap-hero-text)] transition-colors hover:border-[var(--ap-hero-secondary)] hover:bg-white/5"
                >
                  <span>See a sample Leak Report</span>
                </Link>
                {invoicePulseAppUrl ? (
                  <a
                    href={invoicePulseAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg border border-[var(--ap-navy-border)] px-6 py-2.5 text-sm font-semibold text-[var(--ap-hero-text)] transition-colors hover:border-[var(--ap-hero-secondary)] hover:bg-white/5"
                  >
                    <span>Open InvoicePulse AI</span>
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </a>
                ) : null}
              </div>

              <p className="mt-5 text-xs leading-relaxed text-[var(--ap-hero-secondary)]">
                AI drafts findings. Your finance reviewers confirm or dismiss
                each one.
              </p>
            </div>

            <div className="lg:col-span-7">
              <InvoicePulseHeroPreview />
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
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--ap-green)]">
                The problem
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-[-0.025em] text-[var(--ap-light-text)] sm:text-4xl">
                Small overcharges add up.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[var(--ap-light-secondary)]">
                A single line billed above the agreed rate is easy to miss when
                invoices arrive across many deliveries and suppliers. InvoicePulse
                AI checks the line against the contract and the purchase order so
                the gap is visible before it is approved and paid.
              </p>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-2xl border border-[var(--ap-border)] bg-[var(--ap-white)] p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[var(--ap-green)]">
                    Example only
                  </p>
                  <span className="rounded-full border border-[var(--ap-border)] bg-[var(--ap-offwhite)] px-2.5 py-1 text-[11px] font-medium text-[var(--ap-light-secondary)]">
                    Illustrative figures
                  </span>
                </div>
                <dl className="mt-4 space-y-3 text-sm">
                  <div className="flex items-center justify-between gap-4 border-b border-[var(--ap-border)] pb-3">
                    <dt className="text-[var(--ap-light-secondary)]">Contract rate</dt>
                    <dd className="font-mono font-semibold text-[var(--ap-light-text)]">
                      ₹120 per litre
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-4 border-b border-[var(--ap-border)] pb-3">
                    <dt className="text-[var(--ap-light-secondary)]">Invoiced rate</dt>
                    <dd className="font-mono font-semibold text-[var(--ap-amber-text)]">
                      ₹135 per litre
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-4 border-b border-[var(--ap-border)] pb-3">
                    <dt className="text-[var(--ap-light-secondary)]">Difference</dt>
                    <dd className="font-mono font-semibold text-[var(--ap-amber-text)]">
                      ₹15 per litre
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-4">
                    <dt className="text-[var(--ap-light-secondary)]">
                      On a 1,200 litre line
                    </dt>
                    <dd className="font-mono font-semibold text-[var(--ap-light-text)]">
                      ₹18,000 at risk
                    </dd>
                  </div>
                </dl>
                <p className="mt-4 text-xs leading-relaxed text-[var(--ap-light-secondary)]">
                  This is a worked example, not a customer result. The same check
                  applies to each invoice line you upload.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[var(--ap-offwhite)] text-[var(--ap-light-text)]">
        <div className="mx-auto max-w-6xl px-6 py-16 sm:py-20 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--ap-green)]">
              Workflow
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-[-0.025em] text-[var(--ap-light-text)] sm:text-4xl">
              From invoice batch to reviewer-ready evidence.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[var(--ap-light-secondary)]">
              A batch moves through the same three steps. Findings stay tied to
              the invoice, purchase order, and contract line they came from.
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
              What it catches
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-[-0.025em] text-[var(--ap-light-text)] sm:text-4xl">
              Six checks on every invoice line.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[var(--ap-light-secondary)]">
              InvoicePulse AI flags the specific checks that fail, then shows the
              supporting invoice, purchase order, and contract evidence.
            </p>
          </div>

          <ul className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {CHECKS.map((check) => {
              const Icon = check.icon;
              return (
                <li
                  key={check.title}
                  className="rounded-2xl border border-[var(--ap-border)] bg-[var(--ap-white)] p-6"
                >
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--ap-green-border)] bg-[var(--ap-green-bg)] text-[var(--ap-green)]">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 text-base font-semibold text-[var(--ap-light-text)]">
                    {check.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--ap-light-secondary)]">
                    {check.description}
                  </p>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section
        id="sample-leak-report"
        className="scroll-mt-24 bg-[var(--ap-offwhite)] text-[var(--ap-light-text)]"
      >
        <div className="mx-auto max-w-6xl px-6 py-16 sm:py-20 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--ap-green)]">
              Sample Leak Report
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-[-0.025em] text-[var(--ap-light-text)] sm:text-4xl">
              Amount at risk, with the evidence beside it.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[var(--ap-light-secondary)]">
              Each finding shows the invoice line, the matching purchase order,
              and the contract rate that applies. Reviewers confirm or dismiss
              the finding and can draft a supplier dispute email from it.
            </p>
            <p className="mt-3 text-xs font-semibold uppercase tracking-[0.08em] text-[var(--ap-amber-text)]">
              Illustrative sample data
            </p>
          </div>

          <div className="mt-10">
            <InvoicePulseLeakReport />
          </div>
        </div>
      </section>

      <section className="bg-[var(--ap-offwhite)] text-[var(--ap-light-text)]">
        <div className="mx-auto max-w-6xl px-6 py-16 sm:py-20 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--ap-green)]">
                Who it is for
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-[-0.025em] text-[var(--ap-light-text)] sm:text-4xl">
                Finance, accounts payable, and operations teams.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[var(--ap-light-secondary)]">
                InvoicePulse AI is built for small and mid-size companies that
                process supplier invoices across multiple locations, deliveries,
                or contract rates. It is designed to help reviewers focus on the
                invoices that need a conversation with the supplier.
              </p>
            </div>

            <div className="lg:col-span-6">
              <ul className="flex flex-wrap gap-2.5">
                {AUDIENCES.map((audience) => (
                  <li
                    key={audience}
                    className="rounded-full border border-[var(--ap-border)] bg-[var(--ap-white)] px-3.5 py-1.5 text-sm font-medium text-[var(--ap-light-text)]"
                  >
                    {audience}
                  </li>
                ))}
              </ul>
            </div>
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
                Run InvoicePulse AI on your own invoices.
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-[var(--ap-hero-secondary)]">
                Request a free pilot on your first 100 invoices. We review
                supplier invoices, purchase orders, and contract rates with you,
                and pilot setup is agreed separately after an initial
                conversation.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
              <Link
                href="/contact?interest=invoicepulse-pilot"
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg bg-[var(--ap-mint)] px-6 py-2.5 text-sm font-semibold text-[var(--ap-mint-ink)] transition-colors hover:bg-[var(--ap-mint-hover)]"
              >
                <span>Request a free pilot</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              {invoicePulseAppUrl ? (
                <a
                  href={invoicePulseAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg border border-[var(--ap-navy-border)] px-6 py-2.5 text-sm font-semibold text-[var(--ap-hero-text)] transition-colors hover:border-[var(--ap-hero-secondary)] hover:bg-white/5"
                >
                  <span>Open InvoicePulse AI</span>
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              ) : null}
            </div>
          </div>
          <p className="mt-6 max-w-2xl text-xs leading-relaxed text-[var(--ap-hero-secondary)]">
            Please don&rsquo;t upload invoices, purchase orders, or contract
            documents on zeram.online.
            {publicContactEmail ? (
              <>
                {" "}
                You can reach the team at{" "}
                <a
                  href={`mailto:${publicContactEmail}`}
                  className="inline-flex items-center gap-1 text-[var(--ap-mint)] underline underline-offset-4"
                >
                  <Mail className="h-3 w-3" aria-hidden="true" />
                  {publicContactEmail}
                </a>
                .
              </>
            ) : null}
          </p>
        </div>
      </section>
    </div>
  );
}
