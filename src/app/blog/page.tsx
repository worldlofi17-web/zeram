import type { Metadata } from "next";
import Link from "next/link";
import { guides } from "@/lib/guides";

const title = "Operations Guides for QA, Invoices, and Returns | ZERAM";
const description = "Practical guides for teams reviewing contact center calls, matching freight invoices, or handling Shopify returns on WhatsApp.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/blog" },
  openGraph: { title, description, url: "/blog" },
};

export default function BlogPage() {
  return (
    <section className="marketing-container py-16 sm:py-24">
      <p className="marketing-label">ZERAM resources</p>
      <h1 className="marketing-display mt-3">Operations guides</h1>
      <p className="mt-4 max-w-2xl text-ink-secondary">{description}</p>
      <div className="mt-10 grid gap-4 md:grid-cols-3">
        {guides.map((guide) => (
          <article key={guide.slug} className="rounded-2xl border border-line p-6">
            <p className="marketing-label">{guide.category}</p>
            <h2 className="mt-3 text-xl font-semibold">
              <Link className="hover:text-mint" href={`/blog/${guide.slug}`}>{guide.title}</Link>
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-secondary">{guide.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
