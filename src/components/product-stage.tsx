"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { ArrowUpRight, AudioLines, FileText, MessagesSquare, Pause, PenLine, Play, ScanLine } from "lucide-react";
import styles from "./product-stage.module.css";
import { Reviewer } from "./reviewer";

const scenes = [
  { label: "Calls", icon: AudioLines, title: "Reviewing a support call", result: "Flagged for review", reason: "No refund timeline given" },
  { label: "Invoices", icon: FileText, title: "Checking invoice #1024", result: "₹500 overcharge", reason: "Check the price before paying" },
  { label: "Returns", icon: MessagesSquare, title: "Shopify return via WhatsApp", result: "Ready for review", reason: "Order verified · Photo received" },
  { label: "Writing", icon: PenLine, title: "Rewriting a follow-up", result: "Three alternatives", reason: "Apply a version or copy it" },
];

export function Guide({ index, interactive = false }: { index: number; interactive?: boolean }) {
  const id = useId();
  const ref = useRef<SVGSVGElement>(null);
  useEffect(() => {
    const guide = ref.current;
    if (!interactive || !guide) return;
    let frame = 0;
    function look(event: PointerEvent) {
      if (event.pointerType !== "mouse") return;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const box = guide!.getBoundingClientRect();
        const x = event.clientX - box.left - box.width / 2;
        const y = event.clientY - box.top - box.height / 2;
        const distance = Math.max(90, Math.hypot(x, y));
        guide!.style.setProperty("--look", `${x * 4 / distance}px ${y * 3 / distance}px`);
      });
    }
    window.addEventListener("pointermove", look);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", look);
      guide.style.removeProperty("--look");
    };
  }, [interactive]);
  const color = ["#80e7ff", "#dfbcff", "#ffbb67", "#82ffca"][index];
  return (
    <svg ref={ref} className={styles.guide} viewBox="0 0 100 100" aria-hidden="true">
      <defs>
        <linearGradient id={id} x2=".45" y2="1">
          <stop stopColor="white" />
          <stop offset=".55" stopColor={color} />
          <stop offset="1" stopColor={color} stopOpacity=".6" />
        </linearGradient>
      </defs>
      <ellipse cx="49" cy="93" rx="26" ry="4" fill="#031713" opacity=".6" />
      <g className={styles.bot} fill={`url(#${id})`}>
        <rect x="30" y="57" width="36" height="31" rx="14" />
        <path d="M42 70h12l-12 9h12" stroke="#15332e" strokeWidth="3" fill="none" />
        <rect x="15" y="63" width="11" height="18" rx="6" transform="rotate(22 20 72)" />
        <g className={styles.hand}>
          <rect x="73" y="50" width="13" height="22" rx="7" transform="rotate(28 79 61)" />
          <path d="M86 35l2 6 6 2-6 2-2 6-2-6-6-2 6-2z" fill="#fff6be" />
        </g>
        <rect x="14" y="16" width="64" height="48" rx="21" />
        <rect x="20" y="24" width="52" height="32" rx="15" fill="#071c27" stroke="#fff9" />
        <g className={styles.eyes} fill={color}>
          <rect x="32" y="32" width="6" height="12" rx="3" />
          <rect x="54" y="32" width="6" height="12" rx="3" />
        </g>
        <path d={["M42 46q4 5 8 0","M43 47h6","M41 45q5 9 10 0Z","M41 46q5 6 11 0"][index]} stroke={color} strokeWidth="2" fill="none" />
        {index === 0 ? (
          <g stroke={color} strokeWidth="4">
            <path d="M12 39C12 -3 80 -3 80 39M12 44q0 16 22 12" fill="none" />
            <rect x="8" y="32" width="7" height="15" rx="3" />
            <rect x="77" y="32" width="7" height="15" rx="3" />
          </g>
        ) : index === 1 ? (
          <g fill="none" stroke={color} strokeWidth="2">
            <circle cx="35" cy="38" r="10" /><circle cx="57" cy="38" r="10" />
            <path d="M46 17V8" /><circle cx="46" cy="7" r="4" fill={color} />
          </g>
        ) : <path d="M15 26Q21 -2 56 9Q70 12 74 22L89 28H15Z" />}
      </g>
    </svg>
  );
}

function Evidence({ index }: { index: number }) {
  if (index === 3) return (
    <div className={styles.chat}>
      <span>Could you share an update?</span>
      <span>Hey, how?s it going?</span>
      <span>Any news?</span>
    </div>
  );
  if (index === 0) return (
    <>
      <div className={styles.wave} aria-hidden="true">
        {Array.from({ length: 54 }, (_, i) => (
          <i key={i} style={{
            height: Math.round(8 + 44 * Math.abs(Math.sin(i * 1.8) * Math.cos(i * .21))),
            animationDelay: `${-80 * i}ms`,
          }} />
        ))}
      </div>
      <div className={styles.line}><small>02:09</small> “When will I get my refund?”</div>
      <div className={styles.line}><small>02:13</small> “I’ll pass this to billing.”</div>
    </>
  );
  if (index === 1) return (
    <div className={styles.docs}>
      {["Purchase order", "Supplier invoice"].map((name, i) => (
        <div key={name}>
          <FileText size={20} />
          {name}
          <strong>{i ? "₹12,500" : "₹12,000"}</strong>
        </div>
      ))}
    </div>
  );
  return (
    <div className={styles.chat}>
      <span>I need to return order #4821.</span>
      <span>Could you share a photo?</span>
      <span>Photo attached · Damaged item</span>
    </div>
  );
}

export function ProductStage({ products }: { products: { name: string; href: string }[] }) {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const scene = scenes[index];

  useEffect(() => {
    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setPlaying(!preference.matches);
    sync();
    preference.addEventListener("change", sync);
    return () => preference.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (!playing) return;
    const timer = setTimeout(() => setIndex(i => (i + 1) % scenes.length), 7000);
    return () => clearTimeout(timer);
  }, [playing, index]);

  return (
    <section className={styles.stage} aria-label="Product examples" data-playing={playing}>
      <div className={styles.controls}>
        {scenes.map(({ label, icon: Icon }, i) => (
          <button key={label} aria-pressed={index === i} onClick={() => setIndex(i)}>
            <Icon size={16} aria-hidden />{label}
          </button>
        ))}
        <button aria-label={playing ? "Pause examples" : "Play examples"} onClick={() => setPlaying(!playing)}>
          {playing ? <Pause size={16} /> : <Play size={16} />}
        </button>
      </div>
      <div className={styles.scene} key={index}>
        <div className={styles.sheet}>
          <div className={styles.intro}>
            <Guide index={index} interactive={playing} />
            <div>
              <div className={styles.header}>
                <Link href={products[index].href} onFocus={() => setPlaying(false)}>
                  {products[index].name} <ArrowUpRight size={15} />
                </Link>
                <small>DEMO 0{index + 1}</small>
              </div>
              <h2>{scene.title}</h2>
            </div>
          </div>
          <div className={styles.evidence}>
            {index < 2 && <div className={styles.story}><Reviewer finance={index === 1} /></div>}
            <Evidence index={index} />
          </div>
        </div>
        <div className={styles.finding}>
          <ScanLine size={24} aria-hidden />
          <div><strong>{scene.result}</strong><div>{scene.reason}</div></div>
        </div>
      </div>
    </section>
  );
}
