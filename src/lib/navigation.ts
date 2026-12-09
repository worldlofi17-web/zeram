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
] as const;

export const PRIMARY_NAV_ITEMS: readonly NavItem[] = [
  { href: "/resources/call-center-qa-scorecard", label: "QA Scorecard" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;
