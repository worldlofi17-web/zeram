import Link from "next/link";
import { RETURN_PILOT_PATH } from "@/lib/navigation";
import { ExternalLink } from "lucide-react";
import { BRAND_NAME, BRAND_SHORT_DESCRIPTION } from "@/lib/config";

interface SiteFooterProps {
  auditPulseAppUrl: string | null;
  invoicePulseAppUrl: string | null;
  publicContactEmail: string | null;
}

export function SiteFooter({
  auditPulseAppUrl,
  invoicePulseAppUrl,
  publicContactEmail,
}: SiteFooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-line bg-[#081510]">
      <div className="marketing-container py-14">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-5">
            <Link
              href="/"
              className="inline-block text-sm font-semibold tracking-[0.22em] text-ink transition-colors hover:text-mint"
            >
              {BRAND_NAME}
            </Link>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-ink-secondary">
              {BRAND_SHORT_DESCRIPTION}
            </p>
            </div>

          <div className="md:col-span-2">
            <h2 className="text-xs font-semibold uppercase tracking-[0.12em] text-ink-muted">
              Product
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link
                  href="/products/auditpulse"
                  className="text-ink-secondary transition-colors hover:text-ink"
                >
                  AuditPulse AI
                </Link>
              </li>
              <li>
                <Link
                  href="/products/invoicepulse"
                  className="text-ink-secondary transition-colors hover:text-ink"
                >
                  InvoicePulse AI
                </Link>
              </li>
              <li>
                <Link href={RETURN_PILOT_PATH} className="text-ink-secondary transition-colors hover:text-ink">
                  ReturnPilot AI
                </Link>
              </li>
              <li>
                <Link href="/products/saytrio" className="text-ink-secondary transition-colors hover:text-ink">
                  SayTrio
                </Link>
              </li>
              <li>
                <Link
                  href="/contact?interest=pilot"
                  className="text-ink-secondary transition-colors hover:text-ink"
                >
                  Request a free pilot
                </Link>
              </li>
              <li>
                <Link
                  href="/contact?interest=demo"
                  className="text-ink-secondary transition-colors hover:text-ink"
                >
                  Book a demo
                </Link>
              </li>
              {auditPulseAppUrl ? (
                <li>
                  <a
                    href={auditPulseAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-mint transition-colors hover:text-mint-hover"
                  >
                    <span>Open AuditPulse AI</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </li>
              ) : null}
              {invoicePulseAppUrl ? (
                <li>
                  <a
                    href={invoicePulseAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-mint transition-colors hover:text-mint-hover"
                  >
                    <span>Start a free InvoicePulse pilot</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </li>
              ) : null}
            </ul>
          </div>

          <div className="md:col-span-2">
            <h2 className="text-xs font-semibold uppercase tracking-[0.12em] text-ink-muted">
              Company
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link
                  href="/about"
                  className="text-ink-secondary transition-colors hover:text-ink"
                >
                  About
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-ink-secondary transition-colors hover:text-ink"
                >
                  Contact
                </Link>
              </li>
              <li>
                <Link
                  href="/privacy"
                  className="text-ink-secondary transition-colors hover:text-ink"
                >
                  Privacy
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h2 className="text-xs font-semibold uppercase tracking-[0.12em] text-ink-muted">
              Inquiries
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-ink-secondary">
              Reach out for a product walkthrough, an AuditPulse AI pilot, or
              a partnership.
            </p>
            {publicContactEmail ? (
              <p className="mt-3 text-sm">
                <a
                  href={`mailto:${publicContactEmail}`}
                  className="font-mono text-xs text-mint underline-offset-4 transition-colors hover:text-mint-hover hover:underline"
                >
                  {publicContactEmail}
                </a>
              </p>
            ) : null}
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-line pt-6 text-xs text-ink-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {currentYear} {BRAND_NAME}. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link
              href="/privacy"
              className="transition-colors hover:text-ink-secondary"
            >
              Privacy notice
            </Link>
            <span className="font-mono text-ink-muted">zeram.online</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
