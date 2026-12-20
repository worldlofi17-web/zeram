"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

function progress(t: number, start: number, end: number) {
  return Math.max(0, Math.min(1, (t - start) / (end - start)));
}

function ease(t: number, start: number, end: number) {
  const p = progress(t, start, end);
  return p * p * (3 - 2 * p);
}

function Carton({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x="-19" y="-17" width="38" height="34" rx="2" fill="#efb56b" stroke="#844e2d" />
      <path d="M-19 -16H-10V16H-19Z" fill="#be793c" />
      <path d="M1 -17H8V-5L4 -7L1 -5Z" fill="#ffe6ab" />
      <path d="M6 4H15V11H6Z" fill="#fff4ce" />
      <path d="M-6 9H1M-6 12H-1" stroke="#77462b" strokeWidth="1.5" />
    </g>
  );
}

// All coordinates are in the truck scene's 720 x 460 viewBox.
function Loader({ time, second }: { time: number; second: boolean }) {
  const t = time - (second ? 4.95 : 2);
  if (t < 0 || t >= 4.1) return null;
  const approach = progress(t, 0, 1.4);
  const lift = ease(t, 1.28, 2.04);
  const release = ease(t, 2.13, 2.46);
  const leave = progress(t, 2.46, 4.05);
  const target = second ? 184 : 224;
  const x = -65 + (target + 23) * (approach - leave);
  const floor = second ? 401 : 390;
  const walking = Math.min(1, Math.abs(approach - leave) * 18, (1 - approach + leave) * 18);
  const stride = Math.sin(x / 12) * walking;
  const y = floor - 60 - Math.abs(stride) * 3;
  const boxY = (floor - 70) * (1 - lift) + 281 * lift;
  const facing = t < 2.46 ? 1 : -1;
  const vest = second ? "#ff923f" : "#cbef52";
  const handX = 27 - release * (26 + stride * 14);
  const handY = (boxY - y + 11) * (1 - release) + 14 * release;
  return (
    <g>
      {t < 2.12 && <Carton x={x + 36 + 6 * lift} y={boxY} />}
      <g transform={`translate(${x} ${y}) scale(${facing} 1)`}>
        <ellipse cy={floor-y} rx="29" ry="5" fill="#021412" opacity=".5"/>
        {[-1, 1].map(side => {
          const ankle = stride * side * 17;
          const rise = Math.max(0, side * Math.cos(x / 12)) * walking * 9;
          const foot = floor - y - 5 - rise;
          return (
            <g key={side} fill="none" strokeLinecap="round" strokeLinejoin="round">
              <path d={`M${side*5} 0L${ankle/2+rise} 27L${ankle} ${foot}`} stroke={side===1?"#183956":"#0b2338"} strokeWidth="12"/>
              <path d={`M${ankle-2} ${foot}h12`} stroke="#061715" strokeWidth="9"/>
            </g>
          );
        })}
        <path d="M-6 -47V-35H6V-47" fill="#a8572c"/>
        <rect x="-10" y="-66" width="22" height="23" rx="8" fill="#d68b55"/>
        <path d="M-11 -60H-4V-48H-10Z" fill="#39251e"/>
        <circle cx="8" cy="-55" r="1.6" fill="#1c2422"/>
        <path d="M-13 -61Q-12 -77 0 -77Q13 -77 13 -61Z" fill="#ffcd50"/>
        <path d="M-13 -61H17" stroke="#ec942c" strokeWidth="5" strokeLinecap="round"/>
        <path d="M-13 4L-12 -32Q0 -44 12 -33L15 4Z" fill={vest} stroke="#184035" strokeWidth="1.5"/>
        <path d="M-12 -10H14M-11 -18H13" stroke="#fbffe6" strokeWidth="4"/>
        <path d={`M-2 -30L${handX/2-5} ${handY/2-2}L${handX} ${handY}`} stroke="#22516a" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
        <circle cx={handX} cy={handY} r="5.5" fill="#ffcb5c"/>
      </g>
    </g>
  );
}

function LoadingBay({ time }: { time: number }) {
  const open = ease(time, 2, 2.9) - ease(time, 8.25, 9.1);
  if (open <= 0) return null;
  return (
    <g>
      <clipPath id="cargo-opening">
        <rect x="164" y={300-105*open} width="80" height={105*open}/>
      </clipPath>
      <g clipPath="url(#cargo-opening)">
        <rect x="164" y="194" width="80" height="107" fill="#102e31"/>
        <path d="M164 300L176 285H233L244 300" fill="#446664"/>
        {time >= 4.12 && <Carton x={224} y={281}/>}
        {time >= 7.07 && <Carton x={184} y={281}/>}
      </g>
      <path d={`M163 ${300-105*open}h82`} stroke="#395653" strokeWidth="5"/>
      <Loader time={time} second={false}/>
      <Loader time={time} second/>
    </g>
  );
}

export function FreightMotion({ children }: { children: ReactNode }) {
  const vehicle = useRef<SVGGElement>(null);
  const [time, setTime] = useState(0);

  useEffect(() => {
    const node = vehicle.current;
    if (!node) return;
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let last = 0;
    let elapsed = 0;
    let visible = false;

    function tick(now: number) {
      frame = requestAnimationFrame(tick);
      if (now - last < 1000 / 32) return;
      if (last) elapsed += Math.min(now - last, 100) / 1000;
      last = now;
      setTime(elapsed % 16);
    }

    function sync() {
      cancelAnimationFrame(frame);
      last = 0;
      if (media.matches) {
        elapsed = 0;
        setTime(0);
      } else if (visible) frame = requestAnimationFrame(tick);
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(node.ownerSVGElement!);
    media.addEventListener("change", sync);
    return () => {
      observer.disconnect();
      media.removeEventListener("change", sync);
      cancelAnimationFrame(frame);
    };
  }, []);

  // The truck leaves the frame before resetting on the opposite side.
  const x = time < 2 ? 70 * ease(time, 1, 2)
    : time < 11.5 ? 70 + 620 * progress(time, 9.25, 11.5) ** 2
    : -680 * (1 - progress(time, 11.5, 14)) ** 2;
  const road = roadDistance(time);
  const angle = (x + road - (time >= 11.5 ? 560 : 0)) * 180 / (28 * Math.PI);
  return (
    <>
      <rect x="-140" width="1000" height="8" y="403" fill="url(#lanes)" transform={`translate(${-road%140} 0)`}/>
      <g ref={vehicle} transform={`translate(${x} 0)`}>
        {children}
        {[142, 204, 435, 560].map(cx => (
          <use key={cx} href="#wheel" transform={`translate(${cx} 350) rotate(${angle})`} />
        ))}
      </g>
      <LoadingBay time={time}/>
    </>
  );
}

function roadDistance(t: number) {
  // Cover exactly four lane markings per loop, easing to a stop over one second.
  const braking = 1 - progress(t, 1, 2);
  return 160 * (Math.min(t, 1) + (1 - braking ** 2) / 2 + Math.max(0, t - 14));
}
