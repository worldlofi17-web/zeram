import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import {
  BRAND_NAME,
  BRAND_TAGLINE,
  getAuditPulseAppUrl,
  getPublicContactEmail,
  getSiteOrigin,
  isPreviewDeployment,
} from "@/lib/config";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import "./globals.css";

export const viewport: Viewport = {
  themeColor: "#0b0d0f",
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
    description:
      "ZERAM builds AI tools for operations teams. Our first product, AuditPulse AI, helps BPO and support teams review calls against their own QA standards.",
    applicationName: BRAND_NAME,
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
      description: `${BRAND_TAGLINE} Our first product, AuditPulse AI, helps BPO and support teams review calls against their own QA standards.`,
      url: "/",
    },
    twitter: {
      card: "summary_large_image",
      title: `${BRAND_NAME} — AI software for business operations`,
      description:
        "ZERAM builds AI tools for operations teams, starting with AuditPulse AI for call quality auditing.",
    },
  };
}

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  const auditPulseAppUrl = getAuditPulseAppUrl();
  const publicContactEmail = getPublicContactEmail();

  return (
    <html
      lang="en"
      className={`${GeistSans.variable} ${GeistMono.variable}`}
    >
      <body className="flex min-h-screen flex-col bg-base font-sans text-ink antialiased">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <SiteHeader auditPulseAppUrl={auditPulseAppUrl} />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <SiteFooter
          auditPulseAppUrl={auditPulseAppUrl}
          publicContactEmail={publicContactEmail}
        />
      </body>
    </html>
  );
}
