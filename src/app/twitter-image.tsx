import { OG_SIZE, renderSocialCard } from "@/lib/og-image";

export const alt = "ZERAM — AI software for business operations";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function TwitterImage() {
  return renderSocialCard({
    eyebrow: "Business Operations Software",
    headline: "AI software for business operations.",
    subcopy:
      "Practical AI software for BPO and customer support teams, featuring AuditPulse AI for call quality auditing.",
    footerLabel: "AuditPulse AI",
  });
}
