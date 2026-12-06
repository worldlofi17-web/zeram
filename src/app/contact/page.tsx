import type { Metadata } from "next";
import Link from "next/link";
import { Mail, ShieldAlert } from "lucide-react";
import { getPublicContactEmail } from "@/lib/config";
import { parseAllowlistedInterest } from "@/lib/contact-schema";
import { ContactForm } from "@/components/contact-form";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact ZERAM to book an AuditPulse AI demo, request a free pilot for up to 100 calls, explore a partnership, or send a general business inquiry.",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Contact | ZERAM",
    description:
      "Book a demo, request a free pilot for up to 100 calls, or contact the ZERAM team.",
    url: "/contact",
  },
};

interface ContactPageProps {
  searchParams: Promise<{ interest?: string | string[] }>;
}

export default async function ContactPage({ searchParams }: ContactPageProps) {
  const params = await searchParams;
  const initialInterest = parseAllowlistedInterest(params.interest);
  const publicContactEmail = getPublicContactEmail();

  return (
    <section className="hero-ambient">
      <div className="mx-auto max-w-6xl px-6 pt-16 pb-20 sm:pt-24 sm:pb-24 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left intro & operational guidance */}
          <div className="lg:col-span-5">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-mint">
              Contact ZERAM
            </p>
            <h1 className="mt-4 text-3xl font-semibold tracking-[-0.03em] text-ink sm:text-4xl lg:leading-[1.12]">
              Talk with our team about your QA workflow.
            </h1>
            <p className="mt-4 text-base leading-relaxed text-ink-secondary">
              Use the form to book a product demo, request a free AuditPulse AI
              pilot for up to 100 calls, discuss a partnership, or ask a general
              question.
            </p>

            <div className="mt-8 space-y-4">
              <div className="rounded-xl border border-line bg-surface p-5">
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
                      walkthrough of how AuditPulse AI transcribes calls, checks
                      campaign QA criteria, and highlights findings for reviewer
                      follow-up.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span
                      className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-mint"
                      aria-hidden="true"
                    />
                    <span>
                      <strong className="font-medium text-ink">Pilot:</strong>{" "}
                      Free pilot evaluation for up to 100 calls against your own
                      QA rubric. Scope and recording access are agreed
                      separately.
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

              <div className="rounded-xl border border-amber-400/25 bg-amber-400/[0.04] p-5">
                <div className="flex items-start gap-3">
                  <ShieldAlert
                    className="mt-0.5 h-4 w-4 shrink-0 text-amber-300"
                    aria-hidden="true"
                  />
                  <div>
                    <h2 className="text-xs font-semibold uppercase tracking-[0.08em] text-amber-200">
                      Do not send recordings here
                    </h2>
                    <p className="mt-1.5 text-xs leading-relaxed text-ink-secondary">
                      Please do not paste call recording URLs, attach audio, or
                      include customer call transcripts in this inquiry form.
                      Recording access is arranged separately for agreed pilots.
                    </p>
                  </div>
                </div>
              </div>

              {publicContactEmail ? (
                <div className="rounded-xl border border-line bg-surface p-5">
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
                  href="/products/auditpulse"
                  className="text-ink-secondary underline decoration-line-strong underline-offset-4 hover:text-mint"
                >
                  AuditPulse AI overview
                </Link>
                .
              </p>
            </div>
          </div>

          {/* Right form */}
          <div className="lg:col-span-7">
            <ContactForm
              initialInterest={initialInterest}
              publicContactEmail={publicContactEmail}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
