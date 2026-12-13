import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/json-ld";
import { getSiteOrigin } from "@/lib/config";
import { guides } from "@/lib/guides";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return guides.map(({ slug }) => ({ slug }));
}

async function getGuide(params: Props["params"]) {
  const { slug } = await params;
  return guides.find((guide) => guide.slug === slug) ?? notFound();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const guide = await getGuide(params);
  const path = `/blog/${guide.slug}`;
  return {
    title: { absolute: guide.title },
    description: guide.description,
    alternates: { canonical: path },
    openGraph: { title: guide.title, description: guide.description, url: path, type: "article" },
  };
}

export default async function GuidePage({ params }: Props) {
  const guide = await getGuide(params);
  const url = new URL(`/blog/${guide.slug}`, getSiteOrigin()).href;
  return (
    <article>
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "Article",
        headline: guide.title,
        description: guide.description,
        mainEntityOfPage: url,
        author: { "@type": "Organization", name: "ZERAM", url: getSiteOrigin() },
      }} />
      <div className="home-hero text-white">
        <div className="marketing-container max-w-3xl py-16 sm:py-24">
          <nav aria-label="Breadcrumb" className="text-sm text-ink-secondary">
            <Link href="/blog" className="underline underline-offset-4">Operations guides</Link>
            <span aria-hidden="true"> / </span>{guide.category}
          </nav>
          <h1 className="marketing-display mt-5">{guide.title}</h1>
          <p className="mt-6 text-lg leading-relaxed text-ink-secondary">{guide.intro}</p>
        </div>
      </div>
      <div className="home-light">
        <div className="marketing-container max-w-3xl py-12 sm:py-16">
          {guide.sections.map((section) => (
            <section className="mt-10 space-y-3 first:mt-0" key={section.heading}>
              <h2 className="text-2xl font-semibold">{section.heading}</h2>
              {section.paragraphs.map((paragraph: string) => <p className="leading-relaxed text-ink-secondary" key={paragraph}>{paragraph}</p>)}
              {"subsections" in section && section.subsections.map(({ heading, paragraph }) => (
                <div className="space-y-2" key={heading}>
                  <h3 className="text-lg font-semibold">{heading}</h3>
                  <p className="leading-relaxed text-ink-secondary">{paragraph}</p>
                </div>
              ))}
            </section>
          ))}
          <section id={guide.worksheet.id} className="mt-10 scroll-mt-24 space-y-4">
            <h2 className="text-2xl font-semibold">{guide.worksheet.heading}</h2>
            <p className="leading-relaxed text-ink-secondary">{guide.worksheet.detail}</p>
            <div
              role="region"
              aria-label={guide.worksheet.heading}
              tabIndex={0}
              className="overflow-x-auto rounded-xl border border-line focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mint"
            >
              <table className="w-full min-w-[38rem] table-auto text-left text-sm">
                <thead className="border-b border-line bg-mint/10">
                  <tr>
                    {guide.worksheet.columns.map((column) => (
                      <th key={column} scope="col" className="px-4 py-3 font-semibold">{column}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {guide.worksheet.rows.map(([label, ...cells]) => (
                    <tr key={label}>
                      <th scope="row" className="px-4 py-3 align-top font-medium">{label}</th>
                      {cells.map((cell, index) => (
                        <td key={index} className="px-4 py-3 align-top leading-relaxed text-ink-secondary">{cell}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="leading-relaxed text-ink-secondary">{guide.worksheet.takeaway}</p>
          </section>
          <aside className="mt-10 flex flex-wrap gap-5 border-t border-line pt-6">
            <Link className="text-mint underline underline-offset-4" href={guide.productPath}>Explore {guide.product}</Link>
            <Link className="text-mint underline underline-offset-4" href={guide.related.href}>{guide.related.label}</Link>
            {"moreLinks" in guide && guide.moreLinks.map(({ label, href }) => (
              <Link className="text-mint underline underline-offset-4" href={href} key={href}>{label}</Link>
            ))}
          </aside>
          {"source" in guide && <p className="mt-6 text-sm text-ink-secondary">
            Reference: <a className="underline underline-offset-4" href={guide.source.href}>{guide.source.label}</a>
          </p>}
        </div>
      </div>
    </article>
  );
}
