export const guides = [
  {
    slug: "call-center-qa-sampling",
    product: "AuditPulse AI",
    productPath: "/products/auditpulse",
    category: "Contact center QA",
    title: "Call Center QA Sampling: How to Choose Calls to Review",
    description: "Build a call center QA sample that separates routine calls from flagged cases. See a worked sampling plan and a practical reviewer checklist.",
    intro: "A batch full of complaints can uncover serious issues. It cannot tell you how a typical shift went. Keep a routine sample for the baseline and a separate sample for calls you picked because something happened.",
    sections: [
      { heading: "Start with the question your sample needs to answer", paragraphs: [
        "For a team-wide quality baseline, select calls without looking at their outcomes first. Give each major queue and shift a chance to appear. Count how many calls were actually reviewed and report any queue that is too thin to interpret.",
        "For coaching or risk review, deliberately select calls tied to the behavior you want to inspect: a missing verification step, a repeat callback or a difficult escalation. Track the reason each call was selected. Don’t combine this targeted group with routine calls and call the result a team score."
      ] },
      { heading: "Worked example: 24 reviews for one week", paragraphs: [
        "Say a team can review 24 calls across order support and billing. Reserve 16 for the routine sample. Split them across both queues and across the morning and evening shifts, using call volume to guide the split while making sure each group appears. Use the remaining eight reviews for escalations or repeat contacts.",
        "If two routine reviews and five targeted reviews miss verification, report 2 of 16 and 5 of 8 separately. Reporting 7 of 24 without the selection context makes the baseline look worse and hides why those cases were reviewed. These counts are illustrative, not a recommended universal sample size."
      ] },
      { heading: "Make the review useful for coaching", paragraphs: [
        "Record the queue, shift, selection reason, scorecard version and whether the recording was scorable. Treat unusable calls as unscored rather than failed. Have two reviewers score one call independently before reviewing the batch, then reconcile any difference in what counted as evidence.",
        "For a coaching follow-up, pick a later call with a real opportunity to show the same behavior. If verification was not required on that call, leave the follow-up open. Use the relevant transcript moment to explain what changed and what still needs practice."
      ] }
    ],
    related: { label: "Download the call center QA scorecard", href: "/resources/call-center-qa-scorecard" },
  },
  {
    slug: "freight-invoice-rate-audit",
    product: "InvoicePulse AI",
    productPath: "/products/invoicepulse",
    category: "Accounts payable",
    title: "Freight Invoice Audit: Check Carrier Rates Before Payment",
    description: "Learn how to match freight invoice lines to rate cards, check approved add-on fees and document a carrier billing discrepancy before payment.",
    intro: "A transporter’s bill can match the trip number and still use the wrong rate. Check each charge against the agreed rate for that trip before approving payment.",
    sections: [
      { heading: "Match the trip before you compare the amounts", paragraphs: [
        "Start with the shipment or trip reference, carrier, lane, service date, vehicle or service type and billing unit. A per-trip quote can’t be compared directly with a per-tonne invoice line. Find the rate card, purchase order or approved spot quote that was effective for that shipment.",
        "Separate base freight from add-on fees. A detention, waiting or handling fee may be valid when the agreement allows it and the conditions are met. Record the approval or evidence rather than assuming every extra line is an overcharge."
      ] },
      { heading: "Worked example: a ₹500 difference on one trip", paragraphs: [
        "The approved rate card lists ₹8,000 for trip T-1048. The carrier bills ₹8,500 for the same lane, date and vehicle type. The base-rate difference is ₹500 before tax. If the ₹500 is a separately authorized charge, log the approval and reconcile the invoice; if there is no approval, ask for the carrier’s supporting document or a corrected invoice.",
        "A useful exception note reads: ‘T-1048, base freight: ₹8,500 billed vs ₹8,000 agreed, ₹500 difference before tax. Rate card dated 1 December. No approved adjustment on file.’ Keep the disputed line separate from supported charges for the payment reviewer."
      ] },
      { heading: "Run three checks before approval", paragraphs: [
        "First, confirm the lane, billing unit and rate effective date. Second, compare the invoice to the applicable PO or rate agreement line by line and record approvals for extras. Third, look for the same carrier invoice or shipment charge in prior batches so a resubmission doesn’t get paid twice.",
        "An invoice-to-PO comparison checks what was billed against what was ordered. A three-way match also checks what was received. Use the evidence your workflow requires rather than treating a matching total as proof that the bill is correct."
      ] }
    ],
    related: { label: "See a worked supplier invoice and PO match", href: "/products/invoicepulse#po-matching-example" },
    source: { label: "Honeywell supplier guide to three-way invoice matching", href: "https://www.honeywell.com/content/dam/honeywellbt/en/documents/downloads/hon-corp-supplier-3-way-match-website.pdf" },
  },
  {
    slug: "shopify-whatsapp-return-request-workflow",
    product: "ReturnPilot AI",
    productPath: "/products/returnpilot",
    category: "Ecommerce returns",
    title: "How to Handle Shopify Return Requests on WhatsApp",
    description: "Set up a WhatsApp return request workflow for a Shopify store. Verify the order, collect the right evidence and review eligibility before deciding.",
    intro: "The job of a WhatsApp returns flow is to collect a clean request, not to promise a refund. Give shoppers a short conversation and give the reviewer enough context to make a decision.",
    sections: [
      { heading: "Ask for the order, item and return reason", paragraphs: [
        "Verify the request against the store order before showing order details. Then ask which item the customer wants to return and why. If the order contains two identical products, confirm the variant and quantity. Avoid asking for full payment details in chat.",
        "Ask for a photo only when the policy or reason calls for it. A sizing issue and a damage claim rarely need the same evidence. Acknowledge that the request was received, give it a reference and tell the shopper what happens next without promising approval."
      ] },
      { heading: "Check eligibility before the reviewer makes a decision", paragraphs: [
        "Show the reviewer the applicable return window, whether the item is excluded, and any required evidence. Use the date rule in the store’s policy: if the window starts on delivery, the order date alone does not establish eligibility.",
        "For example, a customer reports a cracked mug six days after delivery. The fictional store permits returns for 14 days, asks for a photo of damage and excludes final-sale items. The order and window may pass, but the case stays pending if the required photo is missing. If the item is excluded, route it to the merchant for a decision rather than promising a refund."
      ] },
      { heading: "Agree on what WhatsApp handles and what Shopify handles", paragraphs: [
        "Shopify’s native self-serve returns give customers a way to submit requests through customer accounts and let merchants review them in Shopify. Treat WhatsApp as a separate intake route. Decide who reviews requests and where your team records approval, refund or exchange decisions.",
        "Before rolling out, run three dummy cases: eligible with all evidence, missing required evidence, and outside the return window. Check that the reviewer sees a different next step for each and the shopper gets a clear reply instead of being asked for the same information again."
      ] }
    ],
    related: { label: "See a sample merchant return in ReturnPilot", href: "/products/returnpilot#sample-return" },
    source: { label: "Shopify Help: self-serve returns and cancellations", href: "https://help.shopify.com/en/manual/fulfillment/managing-orders/returns/self-serve-returns" },
  },
] as const;

export const guidePaths = guides.map(({ slug }) => `/blog/${slug}`);
