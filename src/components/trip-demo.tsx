import { ArrowRight, BadgeCheck, ClipboardList, PackageCheck, ReceiptText, Truck, Wallet } from "lucide-react";

const steps = [
  {
    icon: ClipboardList,
    title: "Book the shipment",
    detail: "Enter the customer, route and delivery date. Save the booking to create a shipment ID.",
    label: "Shipment ID",
    value: "#ZR-1042",
  },
  {
    icon: Truck,
    title: "Dispatch the truck",
    detail: "Assign a truck and driver. Update the status as they leave Noida and flag any delays.",
    label: "Trip status",
    value: "In transit",
  },
  {
    icon: PackageCheck,
    title: "Confirm delivery",
    detail: "Mark the shipment as delivered in Jaipur and attach the signed proof of delivery.",
    label: "Delivery proof",
    value: "Attached",
  },
  {
    icon: ReceiptText,
    title: "Review the freight bill",
    detail: "Check the freight charge of \u20b91,000 and \u20b9180 in tax against the GST register.",
    label: "Total including GST",
    value: "\u20b91,180",
  },
  {
    icon: Wallet,
    title: "Record the first payment",
    detail: "Log the customer's first payment of \u20b9400. The remaining balance shows how much to follow up on.",
    label: "Pending balance",
    value: "\u20b9780",
  },
  {
    icon: BadgeCheck,
    title: "Settle the balance",
    detail: "Record the final \u20b9780 payment. Both receipts stay with the shipment for reporting and export.",
    label: "Paid in full",
    value: "\u20b90 pending",
  },
];

export function TripDemo() {
  return (
    <section id="workflow" aria-labelledby="trip-heading" className="site-frame walkthrough">
      <p className="freight-label">How it works &middot; Sample trip</p>
      <h2 id="trip-heading">Noida <ArrowRight aria-label="to" /> Jaipur</h2>
      <ol className="trip-cards">
        {steps.map(({icon: Icon, title, detail, label, value}, index) => (
          <li key={title}>
            <div className="trip-card-top">
              <Icon size={23} aria-hidden="true" />
              <span>STEP 0{index + 1}</span>
            </div>
            <h3>{title}</h3>
            <p>{detail}</p>
            <div className="trip-result">
              <span>{label}</span>
              <strong>{value}</strong>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
