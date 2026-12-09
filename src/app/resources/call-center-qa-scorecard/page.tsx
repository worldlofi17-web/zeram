import type { Metadata } from "next";
import Link from "next/link";

const title = "Call Center QA Scorecard Template | ZERAM";
const description =
  "Download a free call center QA scorecard for BPO and support teams. Get eight weighted criteria, scoring instructions, and a worked example.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/resources/call-center-qa-scorecard" },
  openGraph: {
    title,
    description,
    url: "/resources/call-center-qa-scorecard",
  },
};

const criteria = [
  ["Opening", 10, "Introduces the team and gives the recording notice when the campaign requires it."],
  ["Identity verification", 15, "Completes the required checks before disclosing account details."],
  ["Discovery", 10, "Confirms the reason for the call and asks questions that affect the resolution."],
  ["Accuracy", 20, "Explains policy, eligibility, and timing using the current campaign playbook."],
  ["Resolution", 20, "Takes the appropriate action or makes a clear handoff with an owner."],
  ["Communication", 10, "Uses clear language, acknowledges concerns, and checks understanding."],
  ["Documentation", 5, "Records the issue, action, and next step in the approved system."],
  ["Closing", 10, "Recaps the outcome and confirms who will follow up and when."],
] as const;

export default function CallCenterQaScorecard() {
  return (
    <article>
      <header className="home-hero home-hero-feature">
        <div className="marketing-container py-16 sm:py-24">
          <h1 className="marketing-display mt-4 max-w-3xl">
            Call center QA scorecard template
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink-secondary">
            Use this scorecard to review recorded support calls, calibrate reviewers,
            and give agents specific coaching feedback. The starting weights total
            100 points and can be adjusted for each client or queue.
          </p>
          <a
            className="mt-6 marketing-button marketing-primary"
            href="/resources/call-center-qa-scorecard.csv"
            download
          >
            Download the scorecard CSV
          </a>
        </div>
      </header>
      <div className="home-light">
        <div className="marketing-container max-w-4xl py-16 sm:py-24">
          <section className="home-workflow-card" aria-labelledby="criteria-heading">
            <h2 id="criteria-heading" className="marketing-heading">What to review on each call</h2>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full min-w-[32rem] text-left">
                <thead>
                  <tr className="border-b border-current/20">
                    <th scope="col" className="p-3">Criterion</th>
                    <th scope="col" className="p-3">Points</th>
                    <th scope="col" className="p-3">Evidence to look for</th>
                  </tr>
                </thead>
                <tbody>
                  {criteria.map(([criterion, points, evidence]) => (
                    <tr key={criterion} className="border-b border-current/10">
                      <th scope="row" className="p-3 font-medium">{criterion}</th>
                      <td className="p-3">{points}</td>
                      <td className="p-3">{evidence}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="home-workflow-card mt-8 space-y-4" aria-labelledby="scoring-heading">
            <h2 id="scoring-heading" className="marketing-heading">How to score a call</h2>
            <ol className="list-decimal space-y-2 pl-6 text-ink-secondary">
              <li>Give full points for Met, half for Partial, and zero for Missed. Remove Not applicable items from the possible points.</li>
              <li>Divide earned points by applicable points and multiply by 100. If nothing applies, leave the score blank.</li>
              <li>Record a timestamp or case-note reference for each miss. Apply any critical-failure rule your campaign defines and log it alongside the numeric score.</li>
              <li>Have two reviewers score the same call independently, then resolve differences before using the rubric for coaching.</li>
            </ol>
            <p className="text-ink-secondary">
              For example, an anonymous order-status call might not require identity
              verification. If accuracy is Partial and all other applicable items are
              Met, the call earns 75 of 85 points, or 88.2%. A reviewer should record
              exactly which policy detail the agent omitted.
            </p>
          </section>

          <section className="home-workflow-card mt-8 space-y-4" aria-labelledby="next-heading">
            <h2 id="next-heading" className="marketing-heading">Review calls against your own scorecard</h2>
            <p className="text-ink-secondary">
              AuditPulse AI evaluates call recordings against campaign-specific
              criteria and shows transcript excerpts for reviewers to confirm.
            </p>
            <Link className="marketing-button marketing-secondary" href="/products/auditpulse">
              See the AuditPulse AI example audit
            </Link>
          </section>
        </div>
      </div>
    </article>
  );
}
