import type { Metadata } from "next";
import Link from "next/link";
import { BRAND_NAME, getPublicContactEmail, getSiteOrigin } from "@/lib/config";

export const metadata: Metadata = {
  title: "Privacy Notice",
  description:
    "Privacy notice describing how the ZERAM website handles contact form inquiries for AuditPulse AI and InvoicePulse AI, email delivery, rate limiting, and cookies.",
  alternates: {
    canonical: "/privacy",
  },
  openGraph: {
    title: "Privacy Notice | ZERAM",
    description:
      "How the ZERAM marketing website handles contact form fields, inquiry delivery, and technical abuse prevention.",
    url: "/privacy",
  },
};

export default function PrivacyPage() {
  const publicContactEmail = getPublicContactEmail();
  const siteOrigin = getSiteOrigin();

  return (
    <>
      <header className="home-hero home-hero-feature">
        <div className="marketing-container py-16 sm:py-24">
          <p className="marketing-label text-mint">
            {BRAND_NAME} · Legal
          </p>
          <h1 className="marketing-display mt-4">
            Privacy notice
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink-secondary">
            This notice explains how the {BRAND_NAME} public website (
            <span className="font-mono text-sm text-ink">{siteOrigin}</span>)
            handles information submitted through it. It covers this marketing
            website only. AuditPulse AI and InvoicePulse AI operate as separate
            applications with separate access and setup terms agreed directly with
            customers.
          </p>
        </div>
      </header>
      <section className="home-light">
        <div className="marketing-container max-w-3xl py-16 sm:py-24">
          <div className="space-y-10 text-base leading-relaxed text-ink-secondary">
            <section aria-labelledby="info-collected">
              <h2
                id="info-collected"
                className="text-lg font-semibold tracking-tight text-ink"
              >
                1. Information you submit on the contact form
              </h2>
              <p className="mt-3">
                When you voluntarily submit the inquiry form on{" "}
                <Link
                  href="/contact"
                  className="text-mint underline-offset-4 hover:underline"
                >
                  /contact
                </Link>
                , this website collects only the fields you enter:
              </p>
              <ul className="mt-3 list-disc space-y-1.5 pl-5">
                <li>Full name</li>
                <li>Work email address</li>
                <li>Company name</li>
                <li>Selected inquiry interest (Demo, Pilot, Partnership, or General inquiry)</li>
                <li>Message text</li>
              </ul>
              <p className="mt-3">
                This website does not support file uploads, marketing opt-in
                checkboxes, customer sign-in, or call recording submission. Please
                do not enter call recording URLs, audio files, or customer call
                transcripts into the contact form.
              </p>
            </section>

            <section aria-labelledby="how-handled">
              <h2
                id="how-handled"
                className="text-lg font-semibold tracking-tight text-ink"
              >
                2. How inquiries are processed and delivered
              </h2>
              <p className="mt-3">
                Contact form submissions are validated on the server and sent as
                plain-text email to the {BRAND_NAME} team using Resend, our
                configured transactional email delivery provider. Your submitted
                work email address is placed in the email{" "}
                <span className="font-mono text-xs text-ink">Reply-To</span>{" "}
                header solely so our team can respond to your message.
              </p>
              <ul className="mt-3 list-disc space-y-1.5 pl-5">
                <li>
                  Submissions are <strong className="font-medium text-ink">not</strong>{" "}
                  stored in a website database.
                </li>
                <li>
                  Visitor names, email addresses, company names, and message
                  bodies are <strong className="font-medium text-ink">not</strong>{" "}
                  written to application logs. Only coarse operational status
                  events (such as accepted, invalid, rate-limited, or delivery
                  failed) are logged.
                </li>
                <li>
                  This website does <strong className="font-medium text-ink">not</strong>{" "}
                  send automated confirmation replies or add visitors to marketing
                  mailing lists.
                </li>
                <li>
                  The server does not fetch or visit URLs pasted inside inquiry
                  messages.
                </li>
              </ul>
            </section>

            <section aria-labelledby="abuse-prevention">
              <h2
                id="abuse-prevention"
                className="text-lg font-semibold tracking-tight text-ink"
              >
                3. Hosting and rate limiting
              </h2>
              <p className="mt-3">
                To protect the contact endpoint from abuse and automated flooding,
                request volume is checked against per-client and global sliding
                window limits using a shared rate-limiting store (Upstash Redis).
                The network IP address identified by our hosting platform is
                converted using a one-way SHA-256 hash before being used as a
                rate-limit key. Standard infrastructure hosting logs may also be
                processed by our hosting provider to operate and secure the site.
              </p>
            </section>

            <section aria-labelledby="cookies-trackers">
              <h2
                id="cookies-trackers"
                className="text-lg font-semibold tracking-tight text-ink"
              >
                4. Cookies and third-party trackers
              </h2>
              <p className="mt-3">
                This marketing website does not set advertising, behavioral, or
                analytics cookies, and does not embed third-party tracking
                scripts, social media pixels, or ad networks. Typefaces are
                served directly from the site without loading external font CDNs
                in your browser.
              </p>
            </section>

            <section aria-labelledby="retention">
              <h2
                id="retention"
                className="text-lg font-semibold tracking-tight text-ink"
              >
                5. Retention
              </h2>
              <p className="mt-3">
                Because contact form submissions are not saved in a website
                database, they are retained only within the email system where
                business correspondence is handled (and transient delivery records
                processed by our email delivery provider) for as long as needed to
                respond to and manage the inquiry. No fixed retention period is
                published on this page.
              </p>
            </section>

            <section aria-labelledby="privacy-contact">
              <h2
                id="privacy-contact"
                className="text-lg font-semibold tracking-tight text-ink"
              >
                6. Contact regarding privacy questions
              </h2>
              <p className="mt-3">
                If you have questions about an inquiry you sent through this
                website or want to request deletion of prior email correspondence,
                {publicContactEmail ? (
                  <>
                    {" "}
                    email us at{" "}
                    <a
                      href={`mailto:${publicContactEmail}`}
                      className="font-mono text-xs text-mint underline-offset-4 hover:underline"
                    >
                      {publicContactEmail}
                    </a>{" "}
                    or reach out via the{" "}
                    <Link
                      href="/contact?interest=general"
                      className="text-mint underline-offset-4 hover:underline"
                    >
                      contact form
                    </Link>
                    .
                  </>
                ) : (
                  <>
                    {" "}
                    contact the {BRAND_NAME} team through our{" "}
                    <Link
                      href="/contact?interest=general"
                      className="text-mint underline-offset-4 hover:underline"
                    >
                      contact page
                    </Link>{" "}
                    (select <span className="text-ink">General inquiry</span>).
                  </>
                )}
              </p>
            </section>
          </div>
        </div>
      </section>
    </>
  );
}
