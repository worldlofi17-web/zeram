import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Page not found",
  description: "The page you requested could not be found on ZERAM.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function NotFound() {
  return (
    <section className="hero-ambient flex min-h-[65vh] items-center">
      <div className="mx-auto max-w-2xl px-6 py-20 text-center lg:px-8">
        <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-mint">
          Error 404
        </p>
        <h1 className="mt-4 text-3xl font-semibold tracking-[-0.03em] text-ink sm:text-4xl">
          Page not found.
        </h1>
        <p className="mt-4 text-base leading-relaxed text-ink-secondary">
          The page you requested does not exist or may have moved. Return to the
          ZERAM homepage or explore AuditPulse AI.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            href="/"
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-mint px-6 py-2.5 text-sm font-semibold text-mint-ink transition-colors hover:bg-mint-hover"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>
          <Link
            href="/products/auditpulse"
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-line-strong bg-surface px-6 py-2.5 text-sm font-medium text-ink transition-colors hover:border-ink-muted hover:bg-elevated"
          >
            <span>Explore AuditPulse AI</span>
            <ArrowRight className="h-4 w-4 text-mint" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
