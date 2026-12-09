import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  ExternalLink,
  Layers,
  Receipt,
  Shield,
  Users,
} from "lucide-react";
import {
  BRAND_NAME,
  BRAND_TAGLINE,
  INVOICEPULSE_PRODUCT_NAME,
  getAuditPulseAppUrl,
  getInvoicePulseAppUrl,
} from "@/lib/config";
import { buildOrganizationJsonLd } from "@/lib/structured-data";
import { JsonLd } from "@/components/json-ld";
import { FoundersSection } from "@/components/founders-section";

export const metadata: Metadata = {
  title: "About",
  description:
    "ZERAM builds practical AI software for business operations. Learn about our engineering focus and our products, AuditPulse AI for call quality auditing and InvoicePulse AI for supplier invoice auditing.",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "About | ZERAM",
    description:
      "Building intelligent software. Engineering the future. Practical AI software structured around business operations workflows.",
    url: "/about",
  },
};

const PRINCIPLES = [
  {
    title: "Built around existing workflows",
    description:
      "Operational teams already have playbooks, spreadsheets, APIs, and review schedules. We design tools that connect directly to those inputs instead of forcing teams to rebuild how they operate.",
    icon: Layers,
  },
  {
    title: "Human reviewers stay in control",
    description:
      "AI-generated findings should speed up inspection and surface context—never hide evidence behind an opaque label. Every finding ties back to source material so managers can confirm final outcomes.",
    icon: Users,
  },
  {
    title: "Clear product boundaries",
    description:
      "This site exists strictly to explain what ZERAM builds and receive business inquiries. Customer authentication, campaign configurations, call auditing data, invoices, purchase orders, and contract terms remain isolated in the separate product applications.",
    icon: Shield,
  },
] as const;

export default function AboutPage() {
  const auditPulseAppUrl = getAuditPulseAppUrl();
  const invoicePulseAppUrl = getInvoicePulseAppUrl();

  return (
    <>
      <JsonLd data={buildOrganizationJsonLd()} />

      {/* Header */}
      <section className="hero-ambient border-b border-line">
        <div className="mx-auto max-w-6xl px-6 pt-16 pb-16 sm:pt-24 sm:pb-20 lg:px-8">
          <div className="max-w-3xl">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-mint">
              About {BRAND_NAME}
            </p>
            <h1 className="mt-4 text-4xl font-semibold tracking-[-0.03em] text-ink sm:text-5xl lg:leading-[1.1]">
              {BRAND_TAGLINE}
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-ink-secondary">
              ZERAM builds practical AI software for business operations. We
              focus on repetitive, standards-driven workflows where structured
              review helps operations leaders maintain quality across growing
              teams.
            </p>
          </div>
        </div>
      </section>

      {/* Approach */}
      <section className="border-b border-line bg-[#0d1014]">
        <div className="mx-auto max-w-6xl px-6 py-20 sm:py-24 lg:px-8">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-mint">
              Focus
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-[-0.025em] text-ink">
              How we build operational software.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-ink-secondary">
              Many operations teams spend significant time sampling logs,
              documents, or recordings by hand just to locate the few items that
              need coaching or follow-up. Our work starts there: applying
              structured AI evaluation to user-defined criteria while keeping
              evidence clear and auditable.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {PRINCIPLES.map((item) => {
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

      {/* Products */}
      <section className="border-b border-line">
        <div className="mx-auto max-w-6xl px-6 py-20 sm:py-24 lg:px-8">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-mint">
              Products
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-[-0.025em] text-ink">
              Two products, one operating principle.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-ink-secondary">
              Each product checks work against the rules your team already runs
              on, keeps the evidence attached to every finding, and leaves the
              final decision with a human reviewer.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
            <article className="flex flex-col rounded-2xl border border-line bg-surface p-6 sm:p-7">
              <div className="flex items-center justify-between gap-4">
                <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-mint">
                  Call quality auditing
                </p>
                <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-mint/25 bg-mint/[0.07] text-mint">
                  <Users className="h-5 w-5" aria-hidden="true" />
                </span>
              </div>
              <h3 className="mt-5 text-xl font-semibold tracking-tight text-ink">
                AuditPulse AI
              </h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-secondary">
                Built for BPOs and customer support teams. AuditPulse AI
                transcribes call recordings, evaluates them against
                campaign-specific QA criteria, organizes reviewer findings, and
                shows each result against the transcript excerpt it came from.
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Link
                  href="/products/auditpulse"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-mint px-5 py-2.5 text-sm font-semibold text-mint-ink transition-colors hover:bg-mint-hover"
                >
                  <span>Explore AuditPulse AI</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                {auditPulseAppUrl ? (
                  <a
                    href={auditPulseAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-line-strong bg-surface px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:border-mint/45 hover:text-mint"
                  >
                    <span>Open AuditPulse AI</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ) : null}
              </div>
            </article>

            <article className="flex flex-col rounded-2xl border border-line bg-surface p-6 sm:p-7">
              <div className="flex items-center justify-between gap-4">
                <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-mint">
                  Supplier invoice auditing
                </p>
                <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-mint/25 bg-mint/[0.07] text-mint">
                  <Receipt className="h-5 w-5" aria-hidden="true" />
                </span>
              </div>
              <h3 className="mt-5 text-xl font-semibold tracking-tight text-ink">
                {INVOICEPULSE_PRODUCT_NAME}
              </h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-secondary">
                Built for finance, accounts payable, and operations teams.
                InvoicePulse AI checks supplier invoices against purchase orders
                and contract rates, flags money leakage with the evidence
                attached, and helps reviewers confirm or dismiss findings and
                draft supplier dispute emails.
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Link
                  href="/products/invoicepulse"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-mint px-5 py-2.5 text-sm font-semibold text-mint-ink transition-colors hover:bg-mint-hover"
                >
                  <span>Explore InvoicePulse AI</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                {invoicePulseAppUrl ? (
                  <a
                    href={invoicePulseAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-line-strong bg-surface px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:border-mint/45 hover:text-mint"
                  >
                    <span>Open InvoicePulse AI</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ) : null}
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Founders */}
      <FoundersSection />

      {/* Contact CTA */}
      <section className="bg-[#0d1014]">
        <div className="mx-auto max-w-6xl px-6 py-16 sm:py-20 lg:px-8">
          <div className="flex flex-col justify-between gap-6 rounded-2xl border border-line bg-surface p-8 sm:flex-row sm:items-center sm:p-10">
            <div className="max-w-xl">
              <h2 className="text-2xl font-semibold tracking-tight text-ink">
                Interested in a walkthrough or partnership?
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                Tell us which product you&rsquo;re evaluating—AuditPulse AI or
                InvoicePulse AI—and share a brief note about your operational
                workflow. Our team will follow up by email.
              </p>
            </div>
            <div className="flex shrink-0 flex-wrap gap-3">
              <Link
                href="/contact?interest=demo"
                className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-mint px-5 py-2.5 text-sm font-semibold text-mint-ink transition-colors hover:bg-mint-hover"
              >
                Book a demo
              </Link>
              <Link
                href="/contact?interest=partnership"
                className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-line-strong bg-elevated px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:border-ink-muted"
              >
                Partnerships
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
