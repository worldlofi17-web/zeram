export const RETURN_PILOT_PATH = "/products/returnpilot";

export interface NavItem {
  href: string;
  label: string;
}

export interface ProductNavItem extends NavItem {
  description: string;
}

export const PRODUCT_NAV_ITEMS: readonly ProductNavItem[] = [
  {
    href: "/products/auditpulse",
    label: "AuditPulse AI",
    description: "Call quality auditing for BPO and support teams.",
  },
  {
    href: "/products/invoicepulse",
    label: "InvoicePulse AI",
    description: "Supplier invoice auditing for finance and operations teams.",
  },
  {
    href: RETURN_PILOT_PATH,
    label: "ReturnPilot AI",
    description: "Shopify returns management on WhatsApp.",
  },
  {
    href: "/products/saytrio",
    label: "SayTrio",
    description: "Rewrite messages in English, Hindi or Hinglish.",
  },
] as const;

export const PRIMARY_NAV_ITEMS: readonly NavItem[] = [
  { href: "/resources/call-center-qa-scorecard", label: "QA Scorecard" },
  { href: "/blog", label: "Blog" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;
