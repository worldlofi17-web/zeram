"use client";

import { useState } from "react";
import { Guide } from "./product-stage";
import { AudioLines, BadgeIndianRupee, MessagesSquare, Pause, Play, Timer } from "lucide-react";

const benefits = [
  [BadgeIndianRupee, "Save money", "Catch invoice overcharges before you pay"],
  [Timer, "Save review time", "Jump straight to flagged moments in calls"],
  [MessagesSquare, "Cut follow-ups", "Collect return details in one WhatsApp chat"],
  [AudioLines, "Improve coaching", "Spot recurring mistakes across calls"],
] as const;

export function BenefitsBanner() {
  const [paused, setPaused] = useState(false);
  return (
    <aside aria-label="Why choose ZERAM" className="benefits-bar" data-paused={paused}>
      <span className="benefits-label">Why ZERAM?</span>
      <div className="benefits-window">
        <div className="benefits-track">
          {[0, 1].map(copy => (
            <ul key={copy} aria-hidden={copy === 1}>
              {benefits.map(([Icon, title, detail], i) => (
                <li key={title}>
                  <span className="banner-guide"><Guide index={[1, 0, 2, 0][i]} /></span>
                  <Icon aria-hidden size={16} />
                  <strong>{title}</strong>
                  <span aria-hidden>·</span>
                  {detail}
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
      <button
        type="button"
        aria-label={paused ? "Play benefits banner" : "Pause benefits banner"}
        onClick={() => setPaused(!paused)}
      >
        {paused ? <Play size={16} /> : <Pause size={16} />}
      </button>
    </aside>
  );
}
