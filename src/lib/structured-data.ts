import {
  BRAND_NAME,
  BRAND_TAGLINE,
  INVOICEPULSE_PRODUCT_NAME,
  PRODUCT_NAME,
  getAuditPulseAppUrl,
  getInvoicePulseAppUrl,
  getPublicContactEmail,
  getSiteOrigin,
} from "./config";
import { FOUNDERS } from "./founders";

export function buildWebsiteJsonLd(): Record<string, unknown> {
  const origin = getSiteOrigin();
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${origin}/#website`,
    name: BRAND_NAME,
    url: `${origin}/`,
    publisher: { "@id": `${origin}/#organization` },
  };
}

/**
 * Organization JSON-LD containing strictly verified facts from brand configuration.
 * Omits unverified addresses, founding dates, phone numbers, and ratings.
 */
export function buildOrganizationJsonLd(): Record<string, unknown> {
  const siteOrigin = getSiteOrigin();
  const publicEmail = getPublicContactEmail();

  const schema: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${siteOrigin}/#organization`,
    name: BRAND_NAME,
    logo: `${siteOrigin}/brand/zeram-logo.png`,
    sameAs: ["https://www.linkedin.com/company/zeramai/"],
    url: siteOrigin,
    description:
      "ZERAM builds practical AI software for business operations. AuditPulse AI audits calls for BPO and customer support teams; InvoicePulse AI audits supplier invoices for finance and operations teams.",
    slogan: BRAND_TAGLINE,
    founder: FOUNDERS.map((founder) => ({
      "@type": "Person",
      name: founder.name,
      jobTitle: founder.role,
    })),
  };

  if (publicEmail) {
    schema.email = publicEmail;
    schema.contactPoint = {
      "@type": "ContactPoint",
      contactType: "sales",
      email: publicEmail,
      url: `${siteOrigin}/contact`,
      availableLanguage: ["English"],
    };
  }

  return schema;
}

/**
 * SoftwareApplication JSON-LD for AuditPulse AI containing only verified product facts.
 * Deliberately omits prices, offers, aggregateRating, and review claims.
 */
export function buildAuditPulseJsonLd(): Record<string, unknown> {
  const siteOrigin = getSiteOrigin();
  const appUrl = getAuditPulseAppUrl();

  const schema: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: PRODUCT_NAME,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    url: `${siteOrigin}/products/auditpulse`,
    description:
      "AuditPulse AI is a call quality auditing platform for BPOs and customer support teams. Submit recordings via spreadsheet to transcribe calls, evaluate them against configurable campaign QA criteria, and review findings with your team.",
    featureList: [
      "Spreadsheet upload using recording URLs",
      "Call transcription",
      "Configurable audit criteria by campaign",
      "Review of QA findings and transcripts",
    ],
    publisher: {
      "@type": "Organization",
      name: BRAND_NAME,
      url: siteOrigin,
    },
  };

  if (appUrl) {
    schema.sameAs = appUrl;
  }

  return schema;
}

/**
 * SoftwareApplication JSON-LD for InvoicePulse AI containing only verified
 * product facts. Deliberately omits prices, offers, ratings, customer counts,
 * and savings claims.
 */
export function buildInvoicePulseJsonLd(): Record<string, unknown> {
  const siteOrigin = getSiteOrigin();
  const appUrl = getInvoicePulseAppUrl();

  const schema: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: INVOICEPULSE_PRODUCT_NAME,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    url: `${siteOrigin}/products/invoicepulse`,
    description:
      "InvoicePulse AI checks supplier invoices against purchase orders and contract rates and flags money leakage with evidence. It catches duplicate invoices, rate mismatches, quantity mismatches, items not on the PO, GST or tax errors, and price creep, and shows the amount at risk in a Leak Report.",
    featureList: [
      "Duplicate invoice detection",
      "Contract rate matching",
      "Purchase order quantity matching",
      "Items not on the purchase order",
      "GST and tax error checks",
      "Price creep detection",
      "Leak Report with side-by-side evidence",
      "Supplier dispute email drafts",
    ],
    publisher: {
      "@type": "Organization",
      name: BRAND_NAME,
      url: siteOrigin,
    },
  };

  if (appUrl) {
    schema.sameAs = appUrl;
  }

  return schema;
}
