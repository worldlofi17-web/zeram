import Image from "next/image";
import Link from "next/link";
import { BRAND_NAME } from "@/lib/config";
import { DesktopNavLinks } from "./desktop-nav-links";
import { MobileNav } from "./mobile-nav";

const NAV_ITEMS = [
  { href: "/products/auditpulse", label: "AuditPulse AI" },
  { href: "/resources/call-center-qa-scorecard", label: "QA Scorecard" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;

interface SiteHeaderProps {
  auditPulseAppUrl: string | null;
}

export function SiteHeader({ auditPulseAppUrl }: SiteHeaderProps) {
  return (
    <header className="sticky top-0 z-50 h-16 border-b border-line bg-[#0c1613]">
      <div className="marketing-container flex h-full items-center justify-between gap-6">
        <Link
          href="/"
          aria-label="ZERAM home"
          className="inline-flex shrink-0 items-center gap-2.5 text-base font-semibold tracking-[0.22em] text-ink transition-colors hover:text-mint"
        >
          <Image
            src="/brand/zeram-logo.png"
            alt=""
            width={32}
            height={32}
            priority
            className="h-8 w-8 rounded-md border border-line bg-page object-contain"
          />
          <span>{BRAND_NAME}</span>
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-5 md:flex lg:gap-7"
        >
          <DesktopNavLinks items={NAV_ITEMS} />
          <Link
            href="/contact?interest=demo"
            className="inline-flex h-10 shrink-0 items-center justify-center whitespace-nowrap rounded-lg bg-mint px-4 text-sm font-semibold text-mint-ink transition-colors hover:bg-mint-hover"
          >
            Book a demo
          </Link>
        </nav>

        <MobileNav items={NAV_ITEMS} auditPulseAppUrl={auditPulseAppUrl} />
      </div>
    </header>
  );
}
