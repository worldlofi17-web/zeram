import Link from "next/link";
import { LOGISTICS_URL } from "@/lib/navigation";
import { BRAND_NAME } from "@/lib/config";

export function SiteFooter({ publicContactEmail }: { publicContactEmail: string | null }) {
  return (
    <footer className="site-green border-t text-sm">
      <div className="site-frame flex flex-wrap items-center gap-x-5 gap-y-2 py-3 text-xs">
        <Link href="/" className="font-semibold tracking-widest text-ink">
          &copy; {new Date().getFullYear()} {BRAND_NAME}
        </Link>
        <Link href={LOGISTICS_URL} className="font-semibold text-[#ceffda] hover:underline">ZERAM Logistics</Link>
        <Link href="/#products">Paused products</Link>
        <nav aria-label="Footer" className="flex flex-wrap gap-x-4 gap-y-2 lg:ml-auto">
          <Link href="/contact?interest=demo">Book a demo</Link>
          <Link href="/about">About</Link>
          <Link href="/contact">Contact</Link>
          <Link href="/resources/call-center-qa-scorecard">QA Scorecard</Link>
          <Link href="/privacy">Privacy</Link>
        </nav>
        {publicContactEmail && (
          <a href={`mailto:${publicContactEmail}`} className="break-all font-semibold text-[#ceffda] hover:underline">
            {publicContactEmail}
          </a>
        )}
      </div>
    </footer>
  );
}
