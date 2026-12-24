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
    title: "Attach proof of delivery (POD)",
    detail: "After delivery in Jaipur, match the signed POD to shipment #ZR-1042. Check the delivery date and any damage notes before attaching it.",
    label: "Signed POD",
    value: "Attached",
  },
  {
    icon: ReceiptText,
    title: "Review the freight bill",
    detail: "Match the bill to shipment #ZR-1042. In this example, \u20b91,000 in freight plus \u20b9180 in GST brings the total to \u20b91,180.",
    label: "Total including GST",
    value: "\u20b91,180",
  },
  {
    icon: Wallet,
    title: "Record the first payment",
    detail: "Record the first payment of \u20b9400 against the \u20b91,180 bill. Follow up with the customer for the remaining \u20b9780.",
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
