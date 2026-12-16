import Link from "next/link";
import { ExternalLink } from "lucide-react";

const title = "Hindi & Hinglish Email Rewriter | SayTrio";
const description = "Rewrite an email in Hindi, Hinglish or English with SayTrio. Compare three versions, from professional to concise, before applying or copying one.";
const url = "/products/saytrio";

export const metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: url },
  openGraph: { title, description, url, siteName: "ZERAM" },
  twitter: { card: "summary_large_image", title, description },
};

const examples = [
  ["Professional", "Could you please confirm whether the report will be ready today?"],
  ["Friendly", "Hey, do you think we can get the report today?"],
  ["Concise", "Will the report be ready today?"],
];

export default function SayTrioPage() {
  return (
    <div className="product-scope">
      <section className="ap-dark home-hero home-hero-feature text-[var(--ap-hero-text)]">
        <div className="marketing-container return-hero grid items-center py-16 sm:py-24">
          <div className="return-copy">
            <p className="marketing-label text-[var(--ap-mint)]">ZERAM &middot; SayTrio</p>
            <h1 className="marketing-display mt-4">Rewrite emails in Hindi, Hinglish or English.</h1>
            <p className="mt-5 text-lg leading-relaxed text-[var(--ap-hero-secondary)]">
              Select an email, chat message or AI prompt. SayTrio gives you three versions to choose from in English, Hindi or Hinglish.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="https://saytrio.online/" target="_blank" rel="noopener noreferrer" className="marketing-button marketing-primary">
                Open SayTrio <ExternalLink className="size-4" aria-hidden="true" />
              </a>
              <Link href="/contact?interest=saytrio-demo" className="marketing-button marketing-secondary">Book a SayTrio demo</Link>
            </div>
          </div>
          <div className="rounded-3xl border border-white/15 bg-white/5 p-6">
            <h2 className="marketing-label text-mint">Sample draft</h2>
            <p className="my-4 text-lg">Can you tell me if the report is coming today?</p>
            {examples.map(([tone, message]) => (
              <div key={tone} className="mt-3 rounded-xl bg-white/10 p-4">
                <h3 className="mb-1 text-sm font-semibold text-mint">{tone}</h3>
                <p>{message}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="home-light">
        <div className="marketing-container py-16">
          <h2 className="marketing-heading">How to rewrite a draft</h2>
          <ol className="mt-8 grid gap-4 md:grid-cols-3">
            {["Select the text you want to change.", "Press Alt + Shift + F to compare three alternatives.", "Apply your favorite or copy it into another app."].map((step, i) => (
              <li key={step} className="home-workflow-card"><span className="home-icon mb-4">{i + 1}</span><p>{step}</p></li>
            ))}
          </ol>
          <section className="home-workflow-card mt-8 space-y-3" aria-labelledby="saytrio-preserve-meaning">
            <h2 id="saytrio-preserve-meaning" className="marketing-heading">How do I keep the same meaning when I rewrite an email with SayTrio?</h2>
            <p className="text-ink-secondary">
              Compare the three versions before applying one. Keep the original request, deadline, names and amounts the same unless you mean to change them. If a version adds a promise or removes an important detail, edit it or choose another one.
            </p>
            <a href="#hinglish-email-example" className="inline-block underline underline-offset-4">See a Hinglish follow-up that keeps the same deadline</a>
          </section>
          <section className="home-workflow-card mt-8 space-y-3" aria-labelledby="hinglish-email-example">
            <h2 id="hinglish-email-example" className="marketing-heading scroll-mt-24">Hinglish email rewrite example: a polite follow-up</h2>
            <p className="text-ink-secondary"><strong>Original:</strong> Report aaj bhej dena.</p>
            <p className="text-ink-secondary"><strong>Professional:</strong> Aap please aaj report share kar dijiye.</p>
            <p className="text-ink-secondary"><strong>Concise:</strong> Kya aap aaj report share kar sakte hain?</p>
            <p className="text-ink-secondary">These are illustrative rewrites. Check that the tone fits the recipient and that the deadline still means the same thing before you send.</p>
          </section>
        </div>
      </section>
    </div>
  );
}
