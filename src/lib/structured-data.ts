import {
  BRAND_NAME,
  BRAND_TAGLINE,
  PRODUCT_NAME,
  getAuditPulseAppUrl,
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
      "ZERAM builds practical AI software for business operations. Its flagship product is AuditPulse AI, a call quality auditing platform for BPOs and customer support teams.",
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
