import Image from "next/image";
import Link from "next/link";
import { BRAND_NAME } from "@/lib/config";
import { PRIMARY_NAV_ITEMS, PRODUCT_NAV_ITEMS } from "@/lib/navigation";
import { DesktopNavLinks } from "./desktop-nav-links";
import { MobileNav } from "./mobile-nav";

interface SiteHeaderProps {
  auditPulseAppUrl: string | null;
  invoicePulseAppUrl: string | null;
}

export function SiteHeader({
  auditPulseAppUrl,
  invoicePulseAppUrl,
}: SiteHeaderProps) {
  return (
    <header className="sticky top-0 z-50 h-16 border-b border-line bg-[#081510]">
      <div className="marketing-container flex h-full items-center justify-between gap-6">
        <Link
          href="/"
          aria-label="ZERAM home"
          className="inline-flex shrink-0 items-center gap-2.5 text-base font-semibold tracking-[0.22em] text-ink transition-colors hover:text-mint"
        >
          <span className="brand-mark" aria-hidden="true">
          <Image
            src="/brand/zeram-favicon.png"
            alt=""
            width={32}
            height={32}
            priority
            className="h-8 w-8 rounded-md border border-line bg-page object-contain"
          />
          </span>
          <span>{BRAND_NAME}</span>
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-5 md:flex lg:gap-7"
        >
          <DesktopNavLinks
            items={PRIMARY_NAV_ITEMS}
            products={PRODUCT_NAV_ITEMS}
          />
          <Link
            href="/contact?interest=demo"
            className="inline-flex h-10 shrink-0 items-center justify-center whitespace-nowrap rounded-lg bg-mint px-4 text-sm font-semibold text-mint-ink transition-colors hover:bg-mint-hover"
          >
            Book a demo
          </Link>
        </nav>

        <MobileNav
          items={PRIMARY_NAV_ITEMS}
          products={PRODUCT_NAV_ITEMS}
          auditPulseAppUrl={auditPulseAppUrl}
          invoicePulseAppUrl={invoicePulseAppUrl}
        />
      </div>
    </header>
  );
}
