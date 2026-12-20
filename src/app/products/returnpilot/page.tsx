import { ProductTour } from "@/components/product-tour";
import type { Metadata } from "next";
import Link from "next/link";
import { ClipboardCheck, ExternalLink, SlidersHorizontal, Store } from "lucide-react";
import { RETURN_PILOT_PATH } from "@/lib/navigation";

const title = "Shopify Return Requests on WhatsApp | ReturnPilot AI";
const description = "Collect Shopify return requests on WhatsApp, including order details, reasons and required photos. Your team reviews each request and makes the final decision.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: RETURN_PILOT_PATH },
  openGraph: { title, description, url: RETURN_PILOT_PATH, siteName: "ZERAM" },
  twitter: { card: "summary_large_image", title, description },
};

const steps = [
  {
    icon: Store,
    title: "Connect your store",
    detail: "Sync your Shopify orders and catalog, then link your WhatsApp Business number so customers can select the item they bought.",
  },
  {
    icon: SlidersHorizontal,
    title: "Set your return policy",
    detail: "Choose how long customers have to request a return, which items are excluded and when a photo is required.",
  },
  {
    icon: ClipboardCheck,
    title: "Review each request",
    detail: "Open your inbox to see the verified order, return reason and any photos alongside the policy checks. Your team makes the final decision.",
  },
];

const checks = [
  ["Shopify order", "#1048 · Verified"],
  ["Return reason", "Size too small"],
  ["Return window", "Day 5 of 14"],
  ["Item exclusions", "None apply"],
  ["Photo requirement", "Optional for sizing issues"],
];

function BookDemo() {
  return (
    <Link href="/contact?interest=returnpilot-demo" className="marketing-button marketing-primary">
      Book a ReturnPilot demo
    </Link>
  );
}

function OpenApp() {
  return (
    <a href="https://returnpilot-ai-theta.vercel.app/whatsapp" target="_blank" rel="noopener noreferrer" className="marketing-button marketing-secondary">
      Open ReturnPilot AI <ExternalLink className="size-4" aria-hidden="true" />
    </a>
  );
}

export default function ReturnPilotPage() {
  return (
    <div className="product-scope">
      <section className="ap-dark home-hero home-hero-feature text-[var(--ap-hero-text)]">
        <div className="marketing-container return-hero grid items-center py-16 sm:py-24">
          <div className="return-copy">
            <p className="marketing-label text-[var(--ap-mint)]">ZERAM · ReturnPilot AI</p>
            <h1 className="marketing-display mt-4">Collect Shopify return requests on WhatsApp.</h1>
            <p className="mt-5 text-lg leading-relaxed text-[var(--ap-hero-secondary)]">
              ReturnPilot AI helps Shopify merchants collect return requests on WhatsApp. It brings the order, item, return reason and any required photo into a review inbox. Your team checks the request against its policy and decides what happens next.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <BookDemo />
              <OpenApp />
              <a href="#sample-return" className="marketing-button marketing-secondary">See a sample return</a>
              <a href="#returnpilot-questions" className="marketing-button marketing-secondary">Common questions</a>
            </div>
          </div>
          <div className="home-preview min-w-0">
            <ProductTour product="returnpilot" />
          </div>
        </div>
      </section>
      <section className="home-light">
        <div className="marketing-container py-16 sm:py-24">
          <p className="marketing-label">How it works</p>
          <h2 className="marketing-heading mt-3">From store setup to your first return</h2>
          <div className="mt-9 grid gap-4 lg:grid-cols-3">
            {steps.map(({ icon: Icon, title, detail }, index) => (
              <article key={title} className="home-workflow-card">
                <div className="flex items-center justify-between">
                  <span className="home-icon"><Icon className="size-5" aria-hidden="true" /></span>
                  <span className="font-mono text-sm text-mint">0{index + 1}</span>
                </div>
                <h3 className="mt-5 text-xl font-semibold">{title}</h3>
                <p className="mt-3 leading-relaxed text-ink-secondary">{detail}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section id="sample-return" className="home-light scroll-mt-20">
        <div className="marketing-container grid items-center gap-10 pb-16 sm:pb-24 lg:grid-cols-2">
          <div>
            <p className="marketing-label">Sample return · Merchant inbox</p>
            <h2 className="marketing-heading mt-3">Does this shirt qualify for a return?</h2>
            <p className="mt-4 leading-relaxed text-ink-secondary">
              In this example, the customer contacted the store five days after delivery. The store allows returns for 14 days and only requires photos for damaged items.
            </p>
            <p className="mt-4 leading-relaxed text-ink-secondary">
              The reviewer can see that the shirt is eligible and decide how to handle the request without asking the customer for a photo.
            </p>
          </div>
          <article className="home-workflow-card">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-sm">RET-104</span>
              <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-medium text-amber-900">Pending review</span>
            </div>
            <h3 className="mt-5 text-xl font-semibold">Linen shirt · Medium</h3>
            <dl className="mt-4 divide-y divide-black/10 text-sm">
              {checks.map(([label, value]) => (
                <div key={label} className="flex justify-between gap-4 py-3">
                  <dt className="text-ink-secondary">{label}</dt>
                  <dd className="text-right font-medium">{value}</dd>
                </div>
              ))}
            </dl>
          </article>
        </div>
      </section>
      <section id="damaged-or-wrong-item" className="home-light scroll-mt-20">
        <div className="marketing-container pb-16 sm:pb-24">
          <div className="home-workflow-card max-w-3xl">
            <p className="marketing-label">Shopify return example</p>
            <h2 className="marketing-heading mt-3">When a customer reports a damaged or wrong item on WhatsApp</h2>
            <p className="mt-4 leading-relaxed text-ink-secondary">
              An order contains two skincare products, but the customer says the wrong serum arrived.
              Before asking for evidence, verify the Shopify order and identify which item the customer expected.
              If your policy needs a photo, ask for one that shows the label of the item they received.
            </p>
            <p className="mt-3 leading-relaxed text-ink-secondary">
              Keep the order, return reason and any required photo together for your team to review.
              If a required photo is missing, leave the request pending. Your team decides the outcome and
              tells the customer what happens next.
            </p>
            <Link
              href="/blog/shopify-whatsapp-return-request-workflow#whatsapp-return-message-templates"
              className="mt-5 inline-block font-medium text-mint underline underline-offset-4"
            >
              See WhatsApp reply templates for Shopify returns
            </Link>
          </div>
        </div>
      </section>
      <section id="returnpilot-questions" className="home-light scroll-mt-20" aria-labelledby="returnpilot-questions-heading">
        <div className="marketing-container pb-16 sm:pb-24">
          <h2 id="returnpilot-questions-heading" className="marketing-heading">Common questions about Shopify returns on WhatsApp</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            <article className="home-workflow-card">
              <h3 className="text-xl font-semibold">How does ReturnPilot AI differ from Shopify self-serve returns?</h3>
              <p className="mt-3 leading-relaxed text-ink-secondary">
                Shopify self-serve returns start in the customer&rsquo;s Shopify account when the merchant enables the feature. ReturnPilot AI collects return requests that start in WhatsApp. The difference is where the customer starts the request; collecting it in WhatsApp does not approve it or issue a refund.
              </p>
              <Link href="/blog/shopify-self-serve-vs-whatsapp-returns" className="mt-4 inline-block text-mint underline underline-offset-4">
                Compare both intake workflows
              </Link>
            </article>
            <article className="home-workflow-card">
              <h3 className="text-xl font-semibold">What does my team see before it approves a return?</h3>
              <p className="mt-3 leading-relaxed text-ink-secondary">
                Reviewers see the verified Shopify order, the item, the reason, any photos and the policy checks. Your team makes the final decision.
                WhatsApp intake does not automatically approve a return or issue a refund.
              </p>
            </article>
            <article className="home-workflow-card">
              <h3 className="text-xl font-semibold">Do shoppers need to send a photo for every return?</h3>
              <p className="mt-3 leading-relaxed text-ink-secondary">
                No. Your store policy determines when a photo is needed. A damage claim might need a photo, whereas a sizing request might only need
                the item and reason. A request can stay pending if required evidence is missing.
              </p>
              <a href="#damaged-or-wrong-item" className="mt-4 inline-block text-mint underline underline-offset-4">See a wrong-item example</a>
            </article>
            <article className="home-workflow-card">
              <h3 className="text-xl font-semibold">What do I need for a first test?</h3>
              <p className="mt-3 leading-relaxed text-ink-secondary">
                Bring a sample Shopify order, your WhatsApp Business setup and one return policy rule. Start with one reason, such as a damaged item,
                and check whether your team gets enough information to review the request.
              </p>
            </article>
          </div>
        </div>
      </section>
      <section className="home-light pb-16 sm:pb-24">
        <div className="marketing-container home-pilot-band flex flex-wrap items-center justify-between gap-6">
          <h2 className="marketing-heading">Try ReturnPilot AI with your store</h2>
          <div className="flex flex-wrap gap-3">
            <BookDemo />
            <OpenApp />
          </div>
        </div>
      </section>
      <section className="border-t border-line">
        <div className="marketing-container py-8">
          <p className="marketing-label">Practical guide</p>
          <Link href="/blog/shopify-whatsapp-return-request-workflow" className="mt-2 inline-block text-mint underline underline-offset-4">
            How to handle Shopify return requests on WhatsApp
          </Link>
          <div>
            <Link href="/blog/shopify-whatsapp-return-request-workflow#whatsapp-return-message-templates" className="mt-2 inline-block text-mint underline underline-offset-4">
              See sample WhatsApp return messages
            </Link>
          </div>
          <div>
            <Link href="/blog/shopify-self-serve-vs-whatsapp-returns" className="mt-2 inline-block text-mint underline underline-offset-4">
              Compare Shopify self-serve returns with WhatsApp intake
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
