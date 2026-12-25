import type { Metadata } from "next";
import Link from "next/link";

const resourcePath = "/resources/call-center-qa-scorecard";
const title = "Free Call Center QA Scorecard Template & Examples | ZERAM";
const description =
  "Download the free CSV with eight weighted QA criteria. See how to score a call, handle a critical failure, and calibrate two reviewers.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: resourcePath },
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "ZERAM",
    title,
    description,
    url: resourcePath,
  },
  twitter: {
    card: "summary",
    title,
    description,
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
            Call center QA scorecard template and examples
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink-secondary">
            A call center QA scorecard is a rubric for reviewing recorded calls.
            Download the free CSV with eight criteria worth 100 points, from
            identity verification to resolution. Adjust the weights for each
            queue, then use the examples below to score and coach consistently.
          </p>
          <a
            className="mt-6 marketing-button marketing-primary"
            href="/resources/call-center-qa-scorecard.csv"
            download
          >
            Download the free scorecard CSV
          </a>
          <p className="mt-4 text-ink-secondary">
            <a className="underline underline-offset-4" href="#qa-calibration-example">
              See the two-reviewer QA calibration example
            </a>
            <span aria-hidden="true"> · </span>
            <a className="underline underline-offset-4" href="#qa-critical-failure-example">
              See a critical-failure example
            </a>
          </p>
        </div>
      </header>
      <div className="home-light">
        <div className="marketing-container max-w-4xl py-16 sm:py-24">
          <section className="home-workflow-card space-y-4" aria-labelledby="qa-csv-setup">
            <h2 id="qa-csv-setup" className="marketing-heading scroll-mt-24">Set up the call center QA scorecard CSV</h2>
            <ol className="list-decimal space-y-2 pl-6 text-ink-secondary">
              <li>Open the CSV in your spreadsheet app. Save a version for one queue before editing the original criteria or weights.</li>
              <li>Define when a criterion applies. For example, mark verification Not applicable only when no account-specific details are discussed and the playbook does not require it. If the recording cuts off before the check can be evaluated, record the call as unscored rather than guessing.</li>
              <li>In your review log, record the scorecard version, call reference, reviewer, evidence timestamp and any critical-failure outcome. Avoid copying customer identifiers into the spreadsheet.</li>
            </ol>
            <Link className="inline-block text-mint underline underline-offset-4" href="/blog/call-center-qa-sampling#qa-sampling-worksheet">
              Choose calls for your QA sample
            </Link>
          </section>

          <section className="home-workflow-card mt-8" aria-labelledby="criteria-heading">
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

          <section className="home-workflow-card mt-8 space-y-4" aria-labelledby="qa-calibration-example">
            <h2 id="qa-calibration-example" className="marketing-heading">Call center QA calibration example</h2>
            <p className="text-ink-secondary">
              Calibration checks whether two reviewers apply the same rubric to the same call.
              Try this fictional order-status example in a QA huddle before adding the scorecard
              to a client campaign or contact centre queue.
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[32rem] text-left">
                <caption className="sr-only">Two reviewers score the same fictional support call</caption>
                <thead>
                  <tr className="border-b border-current/20">
                    <th scope="col" className="p-3">Reviewer</th>
                    <th scope="col" className="p-3">Accuracy rating</th>
                    <th scope="col" className="p-3">Total</th>
                    <th scope="col" className="p-3">Reason</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-current/10">
                    <th scope="row" className="p-3 font-medium">A</th>
                    <td className="p-3">Partial (10/20)</td>
                    <td className="p-3">75/85 (88.2%)</td>
                    <td className="p-3">The agent stated the policy but skipped the required timeline.</td>
                  </tr>
                  <tr className="border-b border-current/10">
                    <th scope="row" className="p-3 font-medium">B</th>
                    <td className="p-3">Met (20/20)</td>
                    <td className="p-3">85/85 (100%)</td>
                    <td className="p-3">The reviewer accepted the correct policy even without the timeline.</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="text-ink-secondary">
              Both reviewers marked identity verification Not applicable and agreed on the other ratings.
              At 01:42, the agent said, &ldquo;We&rsquo;ll email you when it ships.&rdquo; The fictional
              queue playbook also requires saying when the customer should expect that update.
              Agree on Partial, not an average of the two scores, and record 01:42 with the reason.
            </p>
            <p className="text-ink-secondary">
              <strong className="text-ink">Update the rubric:</strong> Give full accuracy points only when the agent
              states both what will happen and the playbook&rsquo;s timeframe. Then have both reviewers
              score a different call independently to check that the revised wording works.
            </p>
            <p className="text-ink-secondary">
              Record the decision where both reviewers can find it: criterion, agreed rating,
              evidence timestamp, rule wording, and the scorecard version it applies to.
              Check agreement on the criterion, not only on the final total.
            </p>
          </section>

          <section className="home-workflow-card mt-8 space-y-4" aria-labelledby="qa-critical-failure-example">
            <h2 id="qa-critical-failure-example" className="marketing-heading">QA scorecard example: a high score with a critical failure</h2>
            <p className="text-ink-secondary">
              In this fictional billing call, the agent explains a fee correctly and gives a clear next
              step, but reads the account balance before completing the queue&rsquo;s identity checks.
              The other seven criteria are Met. Verification scores 0 of 15, so the numeric result
              is 85/100. If the campaign treats early disclosure as a critical failure, record the
              outcome as <strong className="text-ink">Fail (85/100)</strong>, even if 85 would
              normally pass.
            </p>
            <dl className="space-y-3 text-ink-secondary">
              <div><dt className="font-semibold text-ink">Evidence to record</dt><dd>At 00:42 the agent disclosed an account balance; the required identity checks had not been completed. Note the timestamp and rule without copying the balance into the coaching log.</dd></div>
              <div><dt className="font-semibold text-ink">Coaching action</dt><dd>Practice completing verification before discussing account details. If verification fails, practice the campaign&rsquo;s approved fallback.</dd></div>
            </dl>
            <p className="text-ink-secondary">
              Keep the numeric score and critical-failure outcome separate. The score helps the
              reviewer coach specific behaviors; the outcome shows whether the call met the
              campaign&rsquo;s non-negotiable rule.
            </p>
          </section>

          <section className="home-workflow-card mt-8 space-y-4" aria-labelledby="next-heading">
            <h2 id="next-heading" className="marketing-heading">Review calls against your own scorecard</h2>
            <p className="text-ink-secondary">
              AuditPulse AI evaluates call recordings against campaign-specific
              criteria and shows transcript excerpts for reviewers to confirm.
            </p>
            <Link className="marketing-button marketing-secondary" href="/products/auditpulse#sample-audit">
              See a completed call audit
            </Link>
          </section>
        </div>
      </div>
    </article>
  );
}
