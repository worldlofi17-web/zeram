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
    <section className="home-hero home-hero-feature flex min-h-[65vh] items-center">
      <div className="marketing-container max-w-2xl py-16 text-center sm:py-24">
        <p className="marketing-label text-mint">
          Error 404
        </p>
        <h1 className="marketing-display mt-4 mx-auto">
          Page not found.
        </h1>
        <p className="mt-4 text-base leading-relaxed text-ink-secondary">
          The page you requested does not exist or may have moved. Return to the
          ZERAM homepage or explore AuditPulse AI.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            href="/"
            className="marketing-button marketing-primary"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>
          <Link
            href="/products/auditpulse"
            className="marketing-button marketing-secondary"
          >
            <span>Explore AuditPulse AI</span>
            <ArrowRight className="h-4 w-4 text-mint" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
