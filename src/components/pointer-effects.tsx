"use client";

import { useEffect } from "react";

export function PointerEffects() {
  useEffect(() => {
    const enabled = matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)");
    let active: HTMLElement | null = null;
    let frame = 0;
    function reset() {
      cancelAnimationFrame(frame);
      active?.style.removeProperty("translate");
      active?.style.removeProperty("--light");
      active = null;
    }
    function move(event: PointerEvent) {
      if (!enabled.matches || event.pointerType !== "mouse") return;
      const target = event.target instanceof Element
        ? event.target.closest<HTMLElement>(".marketing-button,.home-workflow-card")
        : null;
      if (target !== active) reset();
      if (!target) return;
      active = target;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const rect = target.getBoundingClientRect();
        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;
        if (target.classList.contains("marketing-button")) {
          target.style.translate = `${(x / rect.width - .5) * 9}px ${(y / rect.height - .5) * 6}px`;
        } else {
          target.style.setProperty("--light", `${x}px ${y}px`);
        }
      });
    }
    document.addEventListener("pointermove", move);
    document.documentElement.addEventListener("pointerleave", reset);
    enabled.addEventListener("change", reset);
    return () => {
      reset();
      document.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", reset);
      enabled.removeEventListener("change", reset);
    };
  }, []);
  return null;
}
