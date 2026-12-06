import Image from "next/image";
import { Mail } from "lucide-react";
import {
  BRAND_NAME,
  BRAND_TAGLINE,
  getPublicContactEmail,
} from "@/lib/config";
import { FOUNDERS } from "@/lib/founders";

interface FoundersSectionProps {
  className?: string;
}

export function FoundersSection({ className = "" }: FoundersSectionProps) {
  const publicContactEmail = getPublicContactEmail();

  return (
    <section className={`border-b border-line ${className}`}>
      <div className="mx-auto max-w-6xl px-6 py-20 sm:py-24 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-mint">
              Founders
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-[-0.025em] text-ink">
              The people behind {BRAND_NAME}.
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-secondary">
              {BRAND_NAME} is built by a small founding team focused on practical
              AI software for business operations. Our founders stay close to the
              customers we serve and the products we ship.
            </p>
          </div>

          <div className="lg:col-span-5 lg:flex lg:justify-end">
            <div className="w-full max-w-sm rounded-2xl border border-line-strong bg-elevated p-5 shadow-[0_0_0_1px_rgba(94,234,212,0.08)]">
              <div className="flex items-center gap-4">
                <Image
                  src="/brand/zeram-logo.png"
                  alt={`${BRAND_NAME} logo`}
                  width={72}
                  height={72}
                  className="h-16 w-16 rounded-lg border border-mint/30 bg-[#0d1014] object-contain p-1.5 ring-1 ring-mint/15"
                />
                <div className="min-w-0">
                  <p className="text-sm font-semibold tracking-[0.18em] text-white">
                    {BRAND_NAME}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-ink-secondary">
                    {BRAND_TAGLINE}
                  </p>
                </div>
              </div>
              <a
                href={`mailto:${publicContactEmail}`}
                className="mt-4 inline-flex items-center gap-2 border-t border-line pt-4 text-xs font-medium text-ink-secondary transition-colors hover:text-mint"
              >
                <Mail className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span className="truncate">{publicContactEmail}</span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 items-start gap-6 sm:grid-cols-2">
          {FOUNDERS.map((person) => (
            <article
              key={person.name}
              className="card-interactive flex flex-col overflow-hidden rounded-2xl border border-line bg-surface"
            >
              <div
                className={`relative w-full overflow-hidden ${person.imageAspect}`}
              >
                <Image
                  src={person.image}
                  alt={`Portrait of ${person.name}, ${person.role} at ${BRAND_NAME}`}
                  fill
                  sizes="(min-width: 640px) 50vw, 100vw"
                  className={`object-cover ${person.imagePosition} ${person.imageScale}`}
                />
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0b0d0f]/70 via-transparent to-transparent"
                  aria-hidden="true"
                />
              </div>
              <div className="flex flex-1 flex-col gap-4 border-t border-line p-6 sm:p-7">
                <div>
                  <h3 className="text-lg font-semibold tracking-tight text-white">
                    {person.name}
                  </h3>
                  <p className="mt-1.5 font-mono text-xs uppercase tracking-[0.12em] text-mint">
                    {person.role}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
