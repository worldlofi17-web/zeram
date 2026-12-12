import type { Metadata } from "next";
import Link from "next/link";
import { ClipboardCheck, ExternalLink, MessageCircle, SlidersHorizontal, Store } from "lucide-react";
import { RETURN_PILOT_PATH } from "@/lib/navigation";

const title = "Shopify Returns on WhatsApp | ReturnPilot AI";
const description = "Collect return requests on WhatsApp and review verified Shopify orders, customer photos and policy checks in one inbox with ReturnPilot AI.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: RETURN_PILOT_PATH },
  openGraph: { title, description, url: RETURN_PILOT_PATH, siteName: "ZERAM" },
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

function OpenApp() {
  return (
    <a href="https://returnpilot-ai-theta.vercel.app/whatsapp" target="_blank" rel="noopener noreferrer" className="marketing-button marketing-primary">
      Open ReturnPilot AI <ExternalLink className="size-4" aria-hidden="true" />
    </a>
  );
}

export default function ReturnPilotPage() {
  return (
    <div className="product-scope">
      <section className="ap-dark home-hero home-hero-feature text-[var(--ap-hero-text)]">
        <div className="marketing-container grid items-center gap-10 py-16 sm:py-24 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="marketing-label text-[var(--ap-mint)]">ZERAM · ReturnPilot AI</p>
            <h1 className="marketing-display mt-4">Manage Shopify returns on WhatsApp.</h1>
            <p className="mt-5 text-lg leading-relaxed text-[var(--ap-hero-secondary)]">
              Customers choose an order and explain what went wrong in chat. ReturnPilot AI brings the details into one inbox so your team can check the request against your store policy.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <OpenApp />
              <a href="#sample-return" className="marketing-button marketing-secondary">See a sample return</a>
            </div>
          </div>
          <div className="home-preview min-w-0 lg:col-span-7">
            <figure className="overflow-hidden rounded-2xl border border-white/15 bg-[#102f27] shadow-xl">
              <figcaption className="flex flex-wrap items-center gap-2 border-b border-white/10 px-5 py-4 text-sm font-semibold text-white">
                <MessageCircle className="size-5 text-mint" aria-hidden="true" />
                WhatsApp <span className="ml-auto text-xs font-normal text-mint">Sample conversation</span>
              </figcaption>
              <div className="flex flex-col gap-3 p-5 text-sm leading-relaxed text-[#153e31] sm:p-8">
                <p className="max-w-[85%] self-start rounded-2xl rounded-tl-sm bg-white px-4 py-3">I want to return a shirt.</p>
                <p className="max-w-[85%] self-end rounded-2xl rounded-tr-sm bg-[#c4f5db] px-4 py-3">Which item would you like to return?</p>
                <div className="max-w-[85%] self-start rounded-2xl rounded-tl-sm bg-white px-4 py-3">
                  <p className="text-xs font-semibold text-[#21614d]">Order #1048</p>
                  <p className="font-semibold">Linen shirt · Medium</p>
                  <p className="mt-2 border-t border-black/10 pt-2">It’s too small for me.</p>
                </div>
                <p className="max-w-[85%] self-end rounded-2xl rounded-tr-sm bg-[#c4f5db] px-4 py-3">Thanks! Our team will review request RET-104.</p>
              </div>
            </figure>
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
                  <span className="font-mono text-sm text-[#21614d]">0{index + 1}</span>
                </div>
                <h3 className="mt-5 text-xl font-semibold">{title}</h3>
                <p className="mt-3 leading-relaxed text-[#435b50]">{detail}</p>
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
            <p className="mt-4 leading-relaxed text-[#435b50]">
              In this example, the customer contacted the store five days after delivery. The store allows returns for 14 days and only requires photos for damaged items.
            </p>
            <p className="mt-4 leading-relaxed text-[#435b50]">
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
                  <dt className="text-[#435b50]">{label}</dt>
                  <dd className="text-right font-medium">{value}</dd>
                </div>
              ))}
            </dl>
          </article>
        </div>
      </section>
      <section className="home-light pb-16 sm:pb-24">
        <div className="marketing-container home-pilot-band flex flex-wrap items-center justify-between gap-6">
          <h2 className="marketing-heading">Try ReturnPilot AI with your store</h2>
          <div className="flex flex-wrap gap-3">
            <OpenApp />
            <Link href="/contact?interest=demo" className="marketing-button underline underline-offset-4">Book a demo</Link>
          </div>
        </div>
      </section>
      <section className="border-t border-line">
        <div className="marketing-container py-8">
          <p className="marketing-label">Practical guide</p>
          <Link href="/blog/shopify-whatsapp-return-request-workflow" className="mt-2 inline-block text-mint underline underline-offset-4">
            How to handle Shopify return requests on WhatsApp
          </Link>
        </div>
      </section>
    </div>
  );
}
