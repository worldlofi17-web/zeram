import type { Metadata } from "next";
import Link from "next/link";
import { Mail, ShieldAlert } from "lucide-react";
import { getPublicContactEmail } from "@/lib/config";
import { parseContactInterestQuery } from "@/lib/contact-schema";
import { ContactForm } from "@/components/contact-form";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Book a ZERAM Logistics demo or contact our team about a partnership.",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Contact | ZERAM",
    description:
    "Book a ZERAM Logistics demo or contact our team about a partnership.",
    url: "/contact",
  },
};

interface ContactPageProps {
  searchParams: Promise<{ interest?: string | string[] }>;
}

export default async function ContactPage({ searchParams }: ContactPageProps) {
  const params = await searchParams;
  const { interest: initialInterest, product: initialProduct } =
    parseContactInterestQuery(params.interest);
  const publicContactEmail = getPublicContactEmail();

  return (
    <>
      <header className="home-hero home-hero-feature">
        <div className="marketing-container py-16 sm:py-24">
          <p className="marketing-label text-mint">Contact ZERAM</p>
          <h1 className="marketing-display mt-4 max-w-3xl">
            Talk with our team about your operations workflow.
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink-secondary">
            Book a ZERAM Logistics demo, discuss a partnership,
            or ask a general question.
          </p>
        </div>
      </header>

      <section className="home-light">
        <div className="marketing-container grid grid-cols-1 gap-10 py-16 sm:py-24 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <div className="space-y-4">
              <div className="home-workflow-card">
                <h2 className="text-sm font-semibold text-ink">
                  What to expect
                </h2>
                <ul className="mt-3 space-y-2.5 text-xs leading-relaxed text-ink-secondary">
                  <li className="flex items-start gap-2.5">
                    <span
                      className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-mint"
                      aria-hidden="true"
                    />
                    <span>
                      <strong className="font-medium text-ink">Demo:</strong> A
                      walkthrough of booking, dispatch, delivery and payment tracking.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span
                      className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-mint"
                      aria-hidden="true"
                    />
                    <span>
                      <strong className="font-medium text-ink">Pilot:</strong>{" "}
                      Tell us how many trips you manage and how you track collections today.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span
                      className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-mint"
                      aria-hidden="true"
                    />
                    <span>
                      <strong className="font-medium text-ink">
                        Direct response:
                      </strong>{" "}
                      We reply to your submitted work email address without
                      automated email sequences or marketing lists.
                    </span>
                  </li>
                </ul>
              </div>

              <div className="rounded-xl border border-amber-200 bg-amber-50 p-5">
                <div className="flex items-start gap-3">
                  <ShieldAlert
                    className="mt-0.5 h-4 w-4 shrink-0 text-amber-800"
                    aria-hidden="true"
                  />
                  <div>
                    <h2 className="text-xs font-semibold uppercase tracking-[0.08em] text-amber-900">
                      Do not send source files here
                    </h2>
                    <p className="mt-1.5 text-xs leading-relaxed text-ink-secondary">
                      Please do not paste call recording URLs, attach audio,
                      include customer call transcripts, or upload invoices,
                      purchase orders, or contract documents in this inquiry
                      form. Data access is arranged separately for agreed pilots.
                    </p>
                  </div>
                </div>
              </div>

              {publicContactEmail ? (
                <div className="home-workflow-card">
                  <h2 className="text-xs font-semibold uppercase tracking-[0.08em] text-ink-muted">
                    Direct email
                  </h2>
                  <p className="mt-2">
                    <a
                      href={`mailto:${publicContactEmail}`}
                      className="inline-flex items-center gap-2 font-mono text-sm text-mint underline-offset-4 transition-colors hover:text-mint-hover hover:underline"
                    >
                      <Mail className="h-4 w-4" aria-hidden="true" />
                      <span>{publicContactEmail}</span>
                    </a>
                  </p>
                </div>
              ) : null}

              <p className="text-xs leading-relaxed text-ink-muted">
                Looking for product capabilities first? Visit the{" "}
                <Link
                  href="/#workflow"
                  className="text-ink-secondary underline decoration-line-strong underline-offset-4 hover:text-mint"
                >
                  Logistics walkthrough
                </Link>{" "}
                or the{" "}
                <Link
                  href="/#products"
                  className="text-ink-secondary underline decoration-line-strong underline-offset-4 hover:text-mint"
                >
                  Other products (paused)
                </Link>
                .
              </p>
            </div>
          </div>

          {/* Right form */}
          <div className="lg:col-span-7">
            <ContactForm
              initialInterest={initialInterest}
              initialProduct={initialProduct}
              publicContactEmail={publicContactEmail}
            />
          </div>
        </div>
      </section>
    </>
  );
}
