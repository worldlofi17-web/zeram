import { OG_SIZE, renderSocialCard } from "@/lib/og-image";

export const alt = "AuditPulse AI by ZERAM — Call quality auditing platform";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function AuditPulseOpenGraphImage() {
  return renderSocialCard({
    eyebrow: "Flagship Product · AuditPulse AI",
    headline: "Review calls against your own QA standards.",
    subcopy:
      "Submit recordings via spreadsheet, transcribe calls, evaluate against campaign QA criteria, and review findings with your team.",
    footerLabel: "Free pilot up to 100 calls",
  });
}
