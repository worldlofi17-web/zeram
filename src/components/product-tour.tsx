"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play, ArrowLeft, ArrowRight, RotateCcw, FileSpreadsheet, Headphones, ClipboardCheck, Receipt, Scale, FileSearch, MessagesSquare, Package, Inbox, Shirt } from "lucide-react";
import "./tour.css";
import { Reviewer } from "./reviewer";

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
      <Shirt className="parcel-item" strokeWidth={1.3} />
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
      <Headphones className="tour-headset" strokeWidth={1.6} />
      <div className="signal-bed"/>
      {Array.from({length: 47}, (_,i) => (
        <i key={i} style={{
          height: (3 + Math.abs(Math.sin(i*.24)*Math.cos(i*2.4))*29).toFixed(2)+"cqw",
          animationDelay: `${-130 * i}ms`,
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
  const [auto, setAuto] = useState(true);
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const target = ref.current!.querySelector(".tour-visual")!;
    const observer = new IntersectionObserver(([entry]) => {
      setVisible(entry.intersectionRatio >= .45);
    }, { threshold: .45 });
    observer.observe(target);
    const sync = () => setPaused(motion.matches);
    sync();
    motion.addEventListener("change", sync);
    return () => {
      observer.disconnect();
      motion.removeEventListener("change", sync);
    };
  }, []);
  useEffect(() => {
    if (!visible || !auto || paused) return;
    const timer = setTimeout(() => setIndex((index + 1) % steps.length), 6500);
    return () => clearTimeout(timer);
  }, [visible, auto, paused, index, steps.length]);

  function select(next: number) {
    setAuto(false);
    setIndex(next);
  }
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
        <button className="motion-toggle" aria-label={paused ? "Enable motion" : "Pause motion"} onClick={() => { setAuto(true); setPaused(!paused); }}>
          {paused ? <Play size={16}/> : <Pause size={16}/>}
        </button>
      </div>
      <div className="tour-visual" aria-hidden>
        <div className="studio">
          {product !== "returnpilot" && index !== 1 && (
            <div className="tour-reviewer">
              <Reviewer finance={product === "invoicepulse"} done={index === 2} />
            </div>
          )}
          <div className="rig">
            <div className="orbit"/><div className="orbit outer"/>
            <Model product={product} index={index}/>
          </div>
          <div className="readout"><Icon size="3.6cqw"/>{title}</div>
          <div className="readout detail"><span>{a} · {b}</span><strong>{c} · {d}</strong></div>
          {product === "returnpilot" && index === 1 && <div className="tour-message">It’s too small.</div>}
          {product === "invoicepulse" && index === 2 && <div className="tour-total">Potential excess · ₹</div>}
        </div>
      </div>
      <div className="flex gap-2">
        {steps.map(([, label], i) => (
          <button key={label} aria-pressed={index === i} onClick={() => select(i)}
            className="flex-1 text-sm font-medium">{label}</button>
        ))}
      </div>
      <div className="mt-5 flex items-start gap-2">
        <div aria-live={auto ? "off" : "polite"} aria-atomic="true" className="min-h-32 flex-1">
          <h2 className="text-xl font-semibold tracking-tight">{heading}</h2>
          <p className="mt-2 text-sm leading-6 text-[#c9ded5]">{description}</p>
        </div>
        <button disabled={!index} aria-label="Previous step" onClick={() => select(index-1)}><ArrowLeft size={18}/></button>
        <button className="advance" aria-label={index === 2 ? "Replay" : "Next step"} onClick={() => select((index+1)%3)}>
          {index === 2 ? <RotateCcw size={18}/> : <ArrowRight size={18}/>}
        </button>
      </div>
    </section>
  );
}
