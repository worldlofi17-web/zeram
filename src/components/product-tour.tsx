"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play, ArrowLeft, ArrowRight, RotateCcw, FileSpreadsheet, Headphones, ClipboardCheck, Receipt, Scale, FileSearch, MessagesSquare, Package, Inbox } from "lucide-react";
import "./tour.css";

const workflows = {
  auditpulse: [
    [FileSpreadsheet, "Import", "Add the call recording", "Upload a spreadsheet of recording links and select the client’s QA scorecard.", "Call #0842", "Campaign", "Customer support", "Recording", "04m 18s"],
    [Headphones, "Audit", "Check the greeting", "AuditPulse compares the transcript with the scorecard. This call requires an introduction by name.", "00:03 · Agent", "Transcript", "“How can I help?”", "Agent name", "Not detected"],
    [ClipboardCheck, "Review", "Verify the finding", "Listen to the opening before accepting or dismissing the draft score.", "Draft scorecard", "Introduction", "0 of 5 points", "Decision", "QA review needed"],
  ],
  invoicepulse: [
    [Receipt, "Import", "Add a supplier invoice", "Pair the invoice with its purchase order to check the agreed price.", "Invoice #2081", "Quantity", "100 units", "Billed rate", "₹125 per unit"],
    [Scale, "Compare", "Compare unit prices", "InvoicePulse matches the line item to the purchase order and flags a difference of ₹5 per unit.", "Purchase order #612", "Agreed rate", "₹120 per unit", "Billed rate", "₹125 per unit"],
    [FileSearch, "Review", "Review the overcharge", "Check the source documents and confirm or dismiss the finding before payment.", "Draft leak report", "Difference", "100 × ₹5", "Potential excess", "₹500"],
  ],
  returnpilot: [
    [MessagesSquare, "Chat", "Start a WhatsApp return", "The customer selects their Shopify order and the item they want to return.", "Order #1048", "Item", "Linen shirt", "Size", "Medium"],
    [Package, "Details", "Capture the reason", "The customer explains the issue in chat. The reason stays with the order details.", "WhatsApp message", "Customer", "“It’s too small.”", "Request", "Return"],
    [Inbox, "Review", "Check store policy", "Your team opens the request in one inbox and checks eligibility before replying.", "Request RET-104", "Order", "#1048 · Linen shirt", "Status", "Awaiting review"],
  ],
} as const;

type Product = keyof typeof workflows;

function Model({ product, index }: { product: Product; index: number }) {
  if (product === "returnpilot") return (
    <div className="parcel">
      {["front","right","top","left","rear"].map(side =>
        <div className={side} key={side}>{side === "front" && <>
          <strong>↑↑</strong><span>SHOPIFY<br/>#1048<i /></span>
        </>}</div>
      )}
    </div>
  );
  if (product === "invoicepulse") return (
    <>
      {["Purchase order","Invoice"].map((title,i) => (
        <div className="sheet" key={title}>
          <small>{i ? "INV / 2081" : "PO / 612"}</small>
          <strong>{title}</strong>
          <i/><i/><i/>
          <span>100 units × ₹{i ? 125 : 120}</span>
          <b>₹{i ? "12,500" : "12,000"}</b>
        </div>
      ))}
    </>
  );
  return (
    <div className="signal">
      <div className="signal-bed"/>
      {Array.from({length: 47}, (_,i) => (
        <i key={i} style={{
          height: (3 + Math.abs(Math.sin(i*.24)*Math.cos(i*2.4))*29).toFixed(2)+"cqw",
          animationDelay: -i*.13+"s",
          opacity: index === 1 && i > 21 ? .32 : 1
        }}/>
      ))}
    </div>
  );
}

export function ProductTour({ product }: { product: Product }) {
  const steps = workflows[product];
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const ref = useRef<HTMLElement>(null);
  const [Icon,, heading, description, title, a, b, c, d] = steps[index];
  useEffect(() => {
    const hero = ref.current?.closest<HTMLElement>(".home-hero");
    if (!hero) return;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const move = (e: PointerEvent) => {
      if (motion.matches || paused || e.pointerType === "touch") return;
      const rect = hero.getBoundingClientRect();
      hero.style.setProperty("--yaw", ((e.clientX-rect.left)/rect.width-.5)*24+"deg");
      hero.style.setProperty("--pitch", (.5-(e.clientY-rect.top)/rect.height)*16+"deg");
    };
    const reset = () => {
      hero.style.removeProperty("--yaw");
      hero.style.removeProperty("--pitch");
    };
    hero.addEventListener("pointermove", move);
    hero.addEventListener("pointerleave", reset);
    return () => {
      reset();
      hero.removeEventListener("pointermove", move);
      hero.removeEventListener("pointerleave", reset);
    };
  }, [paused]);
  return (
    <section ref={ref} className="tour" data-scene={product} data-step={index} data-paused={paused} aria-label="Interactive product walkthrough">
      <div className="flex items-center justify-between">
        <span className="font-mono text-xs uppercase tracking-widest">Sample workflow · 0{index+1} / 03</span>
        <button className="motion-toggle" aria-label={paused ? "Enable motion" : "Pause motion"} onClick={() => setPaused(!paused)}>
          {paused ? <Play size={16}/> : <Pause size={16}/>}
        </button>
      </div>
      <div className="tour-visual" aria-hidden>
        <div className="studio">
          <div className="rig">
            <div className="orbit"/><div className="orbit outer"/>
            <Model product={product} index={index}/>
          </div>
          <div className="readout"><Icon size="3.6cqw"/>{title}</div>
          <div className="readout detail"><span>{a} · {b}</span><strong>{c} · {d}</strong></div>
        </div>
      </div>
      <div className="flex gap-2">
        {steps.map(([, label], i) => (
          <button key={label} aria-pressed={index === i} onClick={() => setIndex(i)}
            className="flex-1 text-sm font-medium">{label}</button>
        ))}
      </div>
      <div className="mt-5 flex items-start gap-2">
        <div aria-live="polite" aria-atomic="true" className="min-h-32 flex-1">
          <h2 className="text-xl font-semibold tracking-tight">{heading}</h2>
          <p className="mt-2 text-sm leading-6 text-[#c9ded5]">{description}</p>
        </div>
        <button disabled={!index} aria-label="Previous step" onClick={() => setIndex(index-1)}><ArrowLeft size={18}/></button>
        <button className="advance" aria-label={index === 2 ? "Replay" : "Next step"} onClick={() => setIndex((index+1)%3)}>
          {index === 2 ? <RotateCcw size={18}/> : <ArrowRight size={18}/>}
        </button>
      </div>
    </section>
  );
}
