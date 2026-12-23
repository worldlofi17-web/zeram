export const guides = [
  {
    slug: "call-center-qa-sampling",
    product: "AuditPulse AI",
    productPath: "/products/auditpulse",
    category: "Contact center QA",
    title: "Call Center QA Sampling: How to Choose Calls to Review",
    description: "Build a call center QA sample that separates routine calls from flagged cases. See a worked sampling plan and a weekly QA sampling worksheet.",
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
    worksheet: {
      id: "qa-sampling-worksheet",
      heading: "Weekly call center QA sampling worksheet",
      detail: "Copy these columns into your review tracker. Keep Routine and Targeted as separate values so any weekly rollup can count them separately. These are fictional rows from the 24-review example.",
      columns: ["Queue / shift", "Sample group", "Why selected", "Verification finding", "Review evidence"],
      rows: [
        ["Order support / AM", "Routine", "Random draw", "Passed", "00:22 · Agent completed the required check"],
        ["Billing / PM", "Targeted", "Repeat callback", "Missed", "00:18 · Agent discussed the account before checking identity"],
        ["Billing / AM", "Routine", "Random draw", "Unscored", "Recording ends before the check could be assessed"],
      ],
      takeaway: "At the end of the week, report reviewed and unscored counts for each group separately. Flag the queue or shift you couldn’t cover rather than filling the gap with targeted calls.",
    },
    related: { label: "Download the call center QA scorecard", href: "/resources/call-center-qa-scorecard" },
  },
  {
    slug: "freight-invoice-rate-audit",
    product: "InvoicePulse AI",
    productPath: "/products/invoicepulse",
    category: "Accounts payable",
    title: "Freight Invoice Audit: Check Carrier Rates Before Payment",
    description: "Learn how to match freight invoice lines to rate cards, check add-on fees and document billing discrepancies with a pre-payment checklist.",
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
    worksheet: {
      id: "freight-invoice-audit-checklist",
      heading: "Freight invoice audit checklist before payment",
      detail: "Use one row per charge, not one row per invoice. This fictional example continues trip T-1048; the add-on evidence rules are illustrative and depend on the carrier agreement.",
      columns: ["Charge", "Billed", "Supported", "Evidence to check", "Next action"],
      rows: [
        ["Base freight", "₹8,500", "₹8,000", "Rate card for lane, service date and vehicle", "Ask for a correction or approved rate change"],
        ["Waiting fee", "₹300", "₹300", "Agreed waiting rate, gate timestamps and signed approval", "Log the approval separately"],
        ["Repeated trip line", "₹8,000", "Not verified", "Previous invoice and payment record for the same trip", "Hold the line until you rule out a duplicate"],
      ],
      takeaway: "Put the invoice number and trip reference on every exception. Send the carrier the billed line and the agreement it was checked against, rather than only a difference in the total.",
    },
    related: { label: "See a worked supplier invoice and PO match", href: "/products/invoicepulse#po-matching-example" },
    moreLinks: [{ label: "See how a transporter records proof of delivery and collects freight payments in ZERAM Logistics", href: "/#workflow" }],
    source: { label: "Honeywell supplier guide to three-way invoice matching", href: "https://www.honeywell.com/content/dam/honeywellbt/en/documents/downloads/hon-corp-supplier-3-way-match-website.pdf" },
  },
  {
    slug: "shopify-whatsapp-return-request-workflow",
    product: "ReturnPilot AI",
    productPath: "/products/returnpilot",
    category: "Ecommerce returns",
    title: "How to Handle Shopify Return Requests on WhatsApp",
    description: "Set up a WhatsApp return request workflow for a Shopify store. Verify the order, collect evidence and use sample WhatsApp return messages.",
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
    worksheet: {
      id: "whatsapp-return-message-templates",
      heading: "WhatsApp return message templates for Shopify teams",
      detail: "Use the message that matches the next step. Replace bracketed placeholders with your own store’s wording and ask for a photo only when your policy requires one.",
      columns: ["Situation", "Example WhatsApp message", "What the team records"],
      rows: [
        ["Request received", "Thanks, we can check this for you. Please share your order number and the item you want to return.", "Request reference and verified order/item"],
        ["Evidence needed", "Could you send one clear photo of the damage? It will help the team review your request.", "Evidence requested; keep the case pending"],
        ["Ready for review", "We have the details for return [reference]. Our team will review the request and reply here.", "Ready for review, not approved"],
        ["Outside the return window", "This request appears to be outside our standard return window. We’ll check the delivery date and confirm the next step here.", "Delivery date and applicable policy; route exceptions to a reviewer"],
      ],
      takeaway: "Try the messages on three dummy requests before rollout. The record in the reviewer’s inbox should explain the hold or next action without reopening the whole chat.",
    },
    related: { label: "See a sample merchant return in ReturnPilot", href: "/products/returnpilot#sample-return" },
    moreLinks: [{ label: "Compare Shopify self-serve with WhatsApp intake", href: "/blog/shopify-self-serve-vs-whatsapp-returns" }],
    source: { label: "Shopify Help: self-serve returns and cancellations", href: "https://help.shopify.com/en/manual/fulfillment/managing-orders/returns/self-serve-returns" },
  },
  {
    slug: "shopify-self-serve-vs-whatsapp-returns",
    product: "ReturnPilot AI",
    productPath: "/products/returnpilot",
    category: "Ecommerce returns",
    title: "Shopify Self-Serve Returns vs. WhatsApp Returns",
    description: "Choose where Shopify shoppers should request returns. Compare native self-serve and WhatsApp intake, review a worked case, and use a one-week pilot checklist.",
    intro: "If most customers already use their Shopify order page, keep that route simple. If returns first arrive in WhatsApp, give support a way to collect the missing details there. Decide where each request is reviewed and recorded before offering both routes.",
    sections: [
      {
        heading: "What each route handles",
        paragraphs: [
          "Start by separating intake from the decision. Intake gets you the right order, item, reason and supporting information. The decision is a reviewer checking the store policy and deciding what to do next. A customer starting in WhatsApp does not mean a refund should be approved in chat."
        ],
        subsections: [
          {
            heading: "Shopify self-serve: start from the order",
            paragraph: "Shopify offers a native way for customers to request a return from the order status page when self-serve returns are enabled. Shopify applies the store’s configured return rules to what customers can request, notifies the merchant, and lets the team review the request in admin. This is a good default when customers can find their orders and most requests follow the same policy."
          },
          {
            heading: "WhatsApp intake: start from the customer’s message",
            paragraph: "A shopper may send a damage photo, ask whether an item qualifies, or simply say they want to return something. Verify the order before showing its details, then collect the exact item and ask only for evidence your policy needs. Give the reviewer those details together. Keep the final decision with the merchant and record it where the team handles returns."
          }
        ],
      },
      {
        heading: "Choose one default route and make exceptions explicit",
        paragraphs: [],
        subsections: [
          {
            heading: "Portal-first",
            paragraph: "Make the order page the default if most requests are routine and customers can access it without support. In WhatsApp, direct customers to the existing request route rather than creating a second case. Keep an assisted path for a customer who cannot access the order page."
          },
          {
            heading: "WhatsApp-first for an existing support workflow",
            paragraph: "If many eligible cases already start in chat, collect details there instead of making the customer repeat the same information on a form. Start with one reason, such as damaged items, before adding sizing and other cases. This makes it easier to tell whether the change reduced repeat questions rather than just moving them to another tool."
          },
          {
            heading: "Hybrid",
            paragraph: "Let the order page handle standard requests and have support assist with cases that need context. Before opening a WhatsApp case, check whether one already exists for that order line. Assign a reviewer and keep one case reference across handoffs. For an order with multiple items, do not mistake a second legitimate return for a duplicate."
          }
        ],
      },
      {
        heading: "Worked example: one damaged item, two ways in",
        paragraphs: [
          "A shopper reports a split seam on a blue shirt six days after delivery. The fictional store allows eligible damaged items within 14 days and asks for one image of the defect. The order contains two shirts, so the reviewer needs to know which item is affected.",
          "If the shopper submits through Shopify, the merchant starts with the selected order item and the request in admin. If the required photo is missing, support asks for just that evidence. If the shopper starts in WhatsApp, support verifies the order, confirms the blue shirt, collects the image and checks whether the same line already has a request.",
          "Both routes should reach the same reviewer with the delivery date, item, reason, evidence and case reference. Acknowledge that it is ready for review; do not promise the outcome. If the delivery date cannot be confirmed, mark that fact instead of assuming the item is outside the window."
        ],
      },
      {
        heading: "Measure the handoff on one queue before rolling it out",
        paragraphs: [
          "Compare the same return reason over two short periods with similar volumes, or have staff try both routes on a small scripted batch first. Record how often the reviewer receives enough information on first handoff, how many times support asks for missing details, and how many duplicate requests have to be merged.",
          "Track elapsed time to a review-ready case separately from time to refund. A case can arrive cleanly and still need time for shipment, inspection or a policy decision. If chat improves completeness but adds duplicate work, fix the shared case reference before expanding the channel.",
          "Start with synthetic order details and photos rather than forwarding real customer messages to a demo. Make sure the team knows who can see evidence and when it can be deleted. Customer messages should ask for the minimum information needed to evaluate the request."
        ],
      }
    ],
    worksheet: {
      id: "returns-channel-pilot-checklist",
      heading: "One-week returns channel pilot checklist",
      detail: "Use one row per test case. Compare the handoff to the reviewer, not the number of requests approved.",
      columns: ["Test case", "Expected handoff", "What to measure"],
      rows: [
        ["Standard request", "One case with the correct order line and reason", "Questions asked again after intake"],
        ["Missing damage photo", "Pending evidence; no promise of approval", "Time to a review-ready case"],
        ["Same item raised on both routes", "Reference the existing case instead of opening another", "Duplicate records created"],
        ["Delivery date missing", "Reviewer sees what needs verifying", "Requests closed without an explainable decision"],
      ],
      takeaway: "Keep the channel that gets complete cases to the reviewer with the least repeat work. Use the other route only where it helps the customer.",
    },
    related: { label: "Try the WhatsApp return message templates", href: "/blog/shopify-whatsapp-return-request-workflow#whatsapp-return-message-templates" },
    moreLinks: [
      { label: "See a sample return in ReturnPilot", href: "/products/returnpilot#sample-return" },
      { label: "Read ZERAM’s website privacy notice", href: "/privacy" },
      { label: "Book a ReturnPilot demo", href: "/contact?interest=returnpilot-demo" }
    ],
    source: { label: "Shopify Help: self-serve returns and cancellations", href: "https://help.shopify.com/en/manual/fulfillment/managing-orders/returns/self-serve-returns" },
  },
] as const;

export const guidePaths = guides.map(({ slug }) => `/blog/${slug}`);
