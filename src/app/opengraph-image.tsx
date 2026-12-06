import { OG_SIZE, renderSocialCard } from "@/lib/og-image";

export const alt = "ZERAM — AI software for business operations";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function OpenGraphImage() {
  return renderSocialCard({
    eyebrow: "Business Operations Software",
    headline: "AI software for business operations.",
    subcopy:
      "ZERAM builds AI tools for operations teams. Our first product, AuditPulse AI, helps BPO and support teams review calls against their own QA standards.",
    footerLabel: "AuditPulse AI",
  });
}
