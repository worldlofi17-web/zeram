import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import {
  BRAND_DESCRIPTION,
  BRAND_NAME,
  BRAND_SHORT_DESCRIPTION,
  BRAND_TAGLINE,
  getAuditPulseAppUrl,
  getInvoicePulseAppUrl,
  getPublicContactEmail,
  getSiteOrigin,
  isPreviewDeployment,
} from "@/lib/config";
import { SiteHeader } from "@/components/site-header";
import { PointerEffects } from "@/components/pointer-effects";
import { SiteFooter } from "@/components/site-footer";
import "./globals.css";

export const viewport: Viewport = {
  themeColor: "#070e0b",
  colorScheme: "dark",
};

export function generateMetadata(): Metadata {
  const siteOrigin = getSiteOrigin();
  const isPreview = isPreviewDeployment();

  return {
    metadataBase: new URL(siteOrigin),
    title: {
      default: `${BRAND_NAME} — AI software for business operations`,
      template: `%s | ${BRAND_NAME}`,
    },
    description: BRAND_DESCRIPTION,
    applicationName: BRAND_NAME,
    icons: {
      icon: { url: "/brand/zeram-favicon.png", type: "image/png", sizes: "96x96" },
    },
    alternates: {
      canonical: "/",
    },
    robots: isPreview
      ? {
          index: false,
          follow: false,
          nocache: true,
          googleBot: {
            index: false,
            follow: false,
            noimageindex: true,
          },
        }
      : {
          index: true,
          follow: true,
        },
    openGraph: {
      type: "website",
      locale: "en_US",
      siteName: BRAND_NAME,
      title: `${BRAND_NAME} — AI software for business operations`,
      description: `${BRAND_TAGLINE} ${BRAND_DESCRIPTION}`,
      url: "/",
    },
    twitter: {
      card: "summary_large_image",
      title: `${BRAND_NAME} — AI software for business operations`,
      description: BRAND_SHORT_DESCRIPTION,
    },
  };
}

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  const auditPulseAppUrl = getAuditPulseAppUrl();
  const invoicePulseAppUrl = getInvoicePulseAppUrl();
  const publicContactEmail = getPublicContactEmail();

  return (
    <html
      lang="en"
      className={`${GeistSans.variable} ${GeistMono.variable}`}
    >
      <body className="flex min-h-screen flex-col bg-page font-sans text-ink antialiased">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <SiteHeader
          auditPulseAppUrl={auditPulseAppUrl}
          invoicePulseAppUrl={invoicePulseAppUrl}
        />
        <PointerEffects />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <SiteFooter
          auditPulseAppUrl={auditPulseAppUrl}
          invoicePulseAppUrl={invoicePulseAppUrl}
          publicContactEmail={publicContactEmail}
        />
      </body>
    </html>
  );
}
