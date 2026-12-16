import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  ExternalLink,
  Layers,
  MessageSquare,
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

const aboutDescription = "Meet the ZERAM team and see how we build operations software around existing playbooks, source evidence, and decisions made by human reviewers.";

export const metadata: Metadata = {
  title: "About",
  description: aboutDescription,
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "About | ZERAM",
    description: aboutDescription,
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
      <section className="home-hero home-hero-feature">
        <div className="marketing-container py-16 sm:py-24">
          <div className="max-w-3xl">
            <p className="marketing-label text-mint">
              About {BRAND_NAME}
            </p>
            <h1 className="marketing-display mt-4">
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
      <section className="home-light">
        <div className="marketing-container py-16 sm:py-24">
          <div className="max-w-2xl">
            <p className="marketing-label text-mint">
              Focus
            </p>
            <h2 className="marketing-heading mt-3">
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
                  className="home-workflow-card card-interactive"
                >
                  <div className="home-icon">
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
      <section className="home-light">
        <div className="marketing-container py-16 sm:py-24">
          <div className="max-w-2xl">
            <p className="marketing-label text-mint">
              Products
            </p>
            <h2 className="marketing-heading mt-3">
              Four products, one operating principle.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-ink-secondary">
              Our tools flag issues for review or suggest clearer wording. Your team decides what to approve, change or send.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
            <article className="home-workflow-card flex flex-col">
              <div className="flex items-center justify-between gap-4">
                <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-mint">
                  Call quality auditing
                </p>
                <span className="home-icon">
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
                  className="marketing-button marketing-primary"
                >
                  <span>Explore AuditPulse AI</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                {auditPulseAppUrl ? (
                  <a
                    href={auditPulseAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="marketing-button marketing-secondary"
                  >
                    <span>Open AuditPulse AI</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ) : null}
              </div>
            </article>

            <article className="home-workflow-card flex flex-col">
              <div className="flex items-center justify-between gap-4">
                <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-mint">
                  Supplier invoice auditing
                </p>
                <span className="home-icon">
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
                  className="marketing-button marketing-primary"
                >
                  <span>Explore InvoicePulse AI</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                {invoicePulseAppUrl ? (
                  <a
                    href={invoicePulseAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="marketing-button marketing-secondary"
                  >
                    <span>Start a free pilot</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ) : null}
              </div>
            </article>

            <article className="home-workflow-card flex flex-col">
              <div className="flex items-center justify-between gap-4">
                <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-mint">
                  Shopify returns
                </p>
                <span className="home-icon">
                  <MessageSquare className="h-5 w-5" aria-hidden="true" />
                </span>
              </div>
              <h3 className="mt-5 text-xl font-semibold tracking-tight text-ink">
                ReturnPilot AI
              </h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-secondary">
                Built for Shopify merchants and customer support teams that receive
                returns on WhatsApp. Collect the order, exact item and any required
                evidence so your team can review the request and decide what happens next.
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Link href="/products/returnpilot" className="marketing-button marketing-primary">
                  <span>Explore Shopify returns on WhatsApp</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link href="/contact?interest=returnpilot-demo" className="marketing-button marketing-secondary">
                  Book a ReturnPilot demo
                </Link>
              </div>
            </article>

            <article className="home-workflow-card flex flex-col">
              <div className="flex items-center justify-between gap-4">
                <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-mint">
                  Writing assistant
                </p>
                <span className="home-icon">
                  <MessageSquare className="h-5 w-5" aria-hidden="true" />
                </span>
              </div>
              <h3 className="mt-5 text-xl font-semibold tracking-tight text-ink">
                SayTrio
              </h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-secondary">
                Select a draft in English, Hindi or Hinglish. SayTrio suggests three versions so you can choose the tone that fits your reader.
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Link href="/products/saytrio" className="marketing-button marketing-primary">
                  <span>Explore SayTrio</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link href="/contact?interest=saytrio-demo" className="marketing-button marketing-secondary">
                  Book a SayTrio demo
                </Link>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Founders */}
      <FoundersSection />

      {/* Contact CTA */}
      <section className="home-light pb-16 sm:pb-24">
        <div className="marketing-container">
          <div className="home-pilot-band flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-xl">
              <h2 className="marketing-heading">
                Interested in a walkthrough or partnership?
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                Tell us which product you&rsquo;re evaluating: AuditPulse AI,
                InvoicePulse AI, ReturnPilot AI or SayTrio. Share a brief note about your
                workflow. Our team will follow up by email.
              </p>
            </div>
            <div className="flex shrink-0 flex-wrap gap-3">
              <Link
                href="/contact?interest=demo"
                className="marketing-button marketing-primary"
              >
                Book a demo
              </Link>
              <Link
                href="/contact?interest=partnership"
                className="marketing-button marketing-secondary"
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
