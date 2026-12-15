import {
  ClipboardList,
  FileText,
  Receipt,
  ShieldCheck,
} from "lucide-react";

export const SAMPLE_LEAK_REPORT = {
  sampleLabel: "Illustrative sample data",
  reportId: "LP-2048",
  supplier: "Example Foods Pvt Ltd",
  amountAtRisk: "₹25,500",
  findings: [
    {
      id: "F-01",
      title: "Rate mismatch vs contract",
      label: "Rate mismatch",
      amountAtRisk: "₹18,000",
      detail:
        "The invoiced rate is higher than the contract rate for the same ingredient.",
      evidence: {
        invoice: "INV-EXAMPLE-112: 1,200 L at ₹135/L = ₹162,000",
        purchaseOrder: "1,200 L approved on PO-EXAMPLE-112",
        contract: "Contract rate ₹120/L effective 01 Apr",
      },
    },
    {
      id: "F-02",
      title: "Duplicate invoice",
      label: "Duplicate",
      amountAtRisk: "₹7,500",
      detail:
        "The invoice number and amount match an earlier invoice already recorded.",
      evidence: {
        invoice: "INV-EXAMPLE-007 at ₹7,500",
        purchaseOrder: "PO-EXAMPLE-113 already billed",
        contract: "No additional delivery recorded",
      },
    },
  ],
} as const;

const EVIDENCE_LABELS = [
  { key: "invoice", label: "Invoice", icon: FileText },
  { key: "purchaseOrder", label: "Purchase order", icon: ClipboardList },
  { key: "contract", label: "Contract", icon: ShieldCheck },
] as const;

export function InvoicePulseHeroPreview() {
  const finding = SAMPLE_LEAK_REPORT.findings[0];

  return (
    <figure
      aria-label="InvoicePulse AI sample Leak Report using illustrative data showing amount at risk and invoice, purchase order, and contract evidence"
      className="ap-dashboard overflow-hidden rounded-2xl"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--ap-border)] px-4 py-3 sm:px-5">
        <div className="flex min-w-0 items-center gap-2">
          <span
            className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-[var(--ap-navy)] text-[10px] font-semibold text-[var(--ap-mint)]"
            aria-hidden="true"
          >
            IP
          </span>
          <span className="truncate text-sm font-semibold text-[var(--ap-light-text)]">
            InvoicePulse AI
          </span>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--ap-offwhite)] px-2.5 py-1 text-[11px] font-medium text-[var(--ap-light-secondary)]">
          <span
            className="h-1.5 w-1.5 rounded-full bg-[var(--ap-green)]"
            aria-hidden="true"
          />
          {SAMPLE_LEAK_REPORT.sampleLabel}
        </span>
      </div>

      <div className="border-b border-[var(--ap-border)] px-4 py-3 sm:px-5">
        <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-3">
          <div className="min-w-0">
            <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[var(--ap-light-secondary)]">
              Supplier
            </p>
            <p className="mt-0.5 text-sm font-semibold text-[var(--ap-light-text)]">
              {SAMPLE_LEAK_REPORT.supplier}
            </p>
          </div>
          <div className="text-right">
            <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[var(--ap-light-secondary)]">
              Amount at risk
            </p>
            <p className="mt-0.5 font-mono text-lg font-semibold text-[var(--ap-amber-text)]">
              {SAMPLE_LEAK_REPORT.amountAtRisk}
            </p>
          </div>
        </div>
      </div>

      <div className="space-y-3 p-4 sm:p-5">
        <div className="rounded-xl border border-[var(--ap-amber-border)] bg-[var(--ap-amber-bg)] p-4">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div className="min-w-0">
              <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[var(--ap-amber-text)]">
                Finding {finding.id} · {finding.label}
              </p>
              <p className="mt-1 text-sm font-semibold text-[var(--ap-light-text)]">
                {finding.title}
              </p>
            </div>
            <span className="rounded-full border border-[var(--ap-amber-border)] bg-[var(--ap-amber-strong-bg)] px-2.5 py-1 text-[11px] font-semibold text-[var(--ap-amber-text)]">
              {finding.amountAtRisk}
            </span>
          </div>
          <p className="mt-2 text-xs leading-relaxed text-[var(--ap-light-secondary)]">
            {finding.detail}
          </p>
        </div>

        <div className="rounded-lg border border-[var(--ap-border)] bg-[var(--ap-offwhite)] p-3">
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
            {EVIDENCE_LABELS.map(({ key, label, icon: Icon }) => (
              <div key={key} className="min-w-0">
                <p className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.08em] text-[var(--ap-light-secondary)]">
                  <Icon className="h-3 w-3 text-[var(--ap-green)]" aria-hidden="true" />
                  {label}
                </p>
                <p className="mt-1 text-[11px] leading-snug text-[var(--ap-light-text)]">
                  {finding.evidence[key]}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--ap-border)] bg-[var(--ap-offwhite)] px-4 py-3 sm:px-5">
        <span className="text-[11px] font-medium text-[var(--ap-light-secondary)]">
          Reviewer confirms or dismisses each finding.
        </span>
        <span className="font-mono text-[11px] text-[var(--ap-light-secondary)]">
          {SAMPLE_LEAK_REPORT.findings.length} findings
        </span>
      </div>
    </figure>
  );
}

export function InvoicePulseLeakReport() {
  return (
    <figure
      aria-label="Illustrative InvoicePulse AI Leak Report showing amount at risk, duplicate and rate-mismatch findings, side-by-side invoice, purchase order, and contract evidence, and a draft dispute email"
      className="ap-dashboard overflow-hidden rounded-2xl"
    >
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[var(--ap-border)] px-5 py-4">
        <div className="min-w-0">
          <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[var(--ap-light-secondary)]">
            Leak Report · {SAMPLE_LEAK_REPORT.reportId}
          </p>
          <p className="mt-1 text-sm font-semibold text-[var(--ap-light-text)]">
            {SAMPLE_LEAK_REPORT.supplier}
          </p>
        </div>
        <div className="text-right">
          <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[var(--ap-light-secondary)]">
            Amount at risk
          </p>
          <p className="mt-0.5 font-mono text-xl font-semibold text-[var(--ap-amber-text)]">
            {SAMPLE_LEAK_REPORT.amountAtRisk}
          </p>
        </div>
      </div>

      <div className="border-b border-[var(--ap-border)] bg-[var(--ap-offwhite)] px-5 py-2.5">
        <p className="flex items-center gap-1.5 text-[11px] font-medium text-[var(--ap-light-secondary)]">
          <Receipt className="h-3.5 w-3.5 text-[var(--ap-green)]" aria-hidden="true" />
          {SAMPLE_LEAK_REPORT.sampleLabel}. No real supplier, invoice, purchase
          order, or contract details are shown.
        </p>
      </div>

      <div className="divide-y divide-[var(--ap-border)]">
        {SAMPLE_LEAK_REPORT.findings.map((finding) => (
          <article key={finding.id} className="p-5 sm:p-6">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div className="min-w-0">
                <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[var(--ap-green)]">
                  Finding {finding.id} · {finding.label}
                </p>
                <h3 className="mt-1.5 text-base font-semibold leading-snug text-[var(--ap-light-text)]">
                  {finding.title}
                </h3>
              </div>
              <div className="text-right">
                <p className="text-[10px] font-semibold uppercase tracking-[0.08em] text-[var(--ap-light-secondary)]">
                  Amount at risk
                </p>
                <p className="mt-0.5 font-mono text-sm font-semibold text-[var(--ap-amber-text)]">
                  {finding.amountAtRisk}
                </p>
              </div>
            </div>

            <p className="mt-2 text-sm leading-relaxed text-[var(--ap-light-secondary)]">
              {finding.detail}
            </p>

            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {EVIDENCE_LABELS.map(({ key, label, icon: Icon }) => (
                <div
                  key={key}
                  className="rounded-lg border border-[var(--ap-border)] bg-[var(--ap-offwhite)] p-3"
                >
                  <p className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.08em] text-[var(--ap-light-secondary)]">
                    <Icon className="h-3 w-3 text-[var(--ap-green)]" aria-hidden="true" />
                    {label}
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-[var(--ap-light-text)]">
                    {finding.evidence[key]}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-3 flex flex-wrap items-center gap-2">
              <span className="rounded-md border border-[var(--ap-green-border)] bg-[var(--ap-green-bg)] px-2.5 py-1 text-[11px] font-semibold text-[var(--ap-green)]">
                Confirm
              </span>
              <span className="rounded-md border border-[var(--ap-border)] bg-[var(--ap-offwhite)] px-2.5 py-1 text-[11px] font-semibold text-[var(--ap-light-secondary)]">
                Dismiss
              </span>
              <span className="text-[11px] text-[var(--ap-light-secondary)]">
                Reviewer action. Sample controls are not live on this page.
              </span>
            </div>
          </article>
        ))}
      </div>

      <div className="border-t border-[var(--ap-border)] bg-[var(--ap-offwhite)] p-5 sm:p-6">
        <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[var(--ap-green)]">
          Draft dispute email
        </p>
        <div className="mt-2 rounded-lg border border-[var(--ap-border)] bg-[var(--ap-white)] p-4 text-xs leading-relaxed text-[var(--ap-light-text)]">
          <p className="font-semibold">Subject: Invoice INV-EXAMPLE-112 — rate mismatch</p>
          <p className="mt-2">
            Dear Example Foods Pvt Ltd,
          </p>
          <p className="mt-2">
            We reviewed invoice INV-EXAMPLE-112 against purchase order
            PO-EXAMPLE-112 and contract CTR-EXAMPLE-03. The contract rate is ₹120
            per litre, while the invoice bills ₹135 per litre on 1,200 litres.
            The difference is ₹18,000. Please confirm a credit note or a corrected
            invoice for this amount.
          </p>
        </div>
        <p className="mt-2 text-[11px] leading-relaxed text-[var(--ap-light-secondary)]">
          Draft text is illustrative and can be edited by the reviewer before it
          is sent.
        </p>
      </div>

      <div className="flex flex-col gap-3 border-t border-[var(--ap-border)] bg-[var(--ap-white)] px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-xl text-[11px] leading-relaxed text-[var(--ap-light-secondary)]">
          Illustrative sample data only. The figures, supplier, invoice, purchase
          order, and contract references are examples.
        </p>
        <span className="shrink-0 font-mono text-[11px] text-[var(--ap-light-secondary)]">
          {SAMPLE_LEAK_REPORT.findings.length} findings · {SAMPLE_LEAK_REPORT.amountAtRisk} at risk
        </span>
      </div>
    </figure>
  );
}
