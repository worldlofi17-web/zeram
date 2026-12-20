export const LOGISTICS_URL = "https://logistic-management-system-liard.vercel.app/";
export const RETURN_PILOT_PATH = "/products/returnpilot";

export interface NavItem {
  href: string;
  label: string;
}

export interface ProductNavItem extends NavItem {
  description: string;
}

export const PRODUCT_NAV_ITEMS: readonly ProductNavItem[] = [
  { href: LOGISTICS_URL, label: "ZERAM Logistics", description: "Manage trips, delivery and payments." },
  {
    href: "/products/auditpulse",
    label: "AuditPulse AI",
    description: "Paused \u00b7 Call quality auditing for BPO and support teams.",
  },
  {
    href: "/products/invoicepulse",
    label: "InvoicePulse AI",
    description: "Paused \u00b7 Supplier invoice auditing for finance and operations teams.",
  },
  {
    href: RETURN_PILOT_PATH,
    label: "ReturnPilot AI",
    description: "Paused \u00b7 Shopify returns management on WhatsApp.",
  },
  {
    href: "/products/saytrio",
    label: "SayTrio",
    description: "Paused \u00b7 Rewrite messages in English, Hindi or Hinglish.",
  },
] as const;

export const PRIMARY_NAV_ITEMS: readonly NavItem[] = [
  { href: "/#workflow", label: "How it works" },
  { href: "/blog", label: "Blog" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;
