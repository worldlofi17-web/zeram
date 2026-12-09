import { OG_SIZE, renderSocialCard } from "@/lib/og-image";

export const alt = "InvoicePulse AI by ZERAM — Supplier invoice auditing";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function InvoicePulseOpenGraphImage() {
  return renderSocialCard({
    eyebrow: "Product · InvoicePulse AI",
    headline: "Find the invoices that cost you money.",
    subcopy:
      "Check supplier invoices against purchase orders and contract rates, then review the amount at risk with side-by-side evidence.",
    footerLabel: "Free pilot on your first 100 invoices",
  });
}
