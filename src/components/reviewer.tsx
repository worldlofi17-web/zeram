import { useId } from "react";
import styles from "./reviewer.module.css";

export function Reviewer({ finance, done = false }: { finance: boolean; done?: boolean }) {
  const suit = useId();
  const skin = finance ? "#bc7450" : "#eda87b";
  const hair = finance ? "#221e32" : "#352139";
  return (
    <svg aria-hidden="true" viewBox="0 0 340 214" className={styles.actor} data-done={done}>
      <defs>
        <linearGradient id={suit} x2=".8" y2="1">
          <stop stopColor={finance ? "#c2b1ff" : "#95ffe0"} />
          <stop offset="1" stopColor={finance ? "#7660ce" : "#238e84"} />
        </linearGradient>
      </defs>
      {!done && [-1,1].map(side => (
        <g key={side} transform={`translate(${170 + side * 101} 92) rotate(${side * 12})`}>
          <g className={styles.queue}>
            {[2,1,0].map(n => (
              <g key={n} transform={`translate(${side * n * 5} ${-n * 9})`}>
                <rect x="-34" y="-23" width="68" height="46" rx="7" fill={n ? "#96b8bd" : "#eefbf8"} stroke="#315769" />
                {finance ? <>
                  <path d="M-24 -12h25m-25 6h47" stroke="#8cb9b4" strokeWidth="3" />
                  <text x="0" y="13" textAnchor="middle" fill={side > 0 ? "#a63b28" : "#115646"} fontSize="13" fontWeight="bold">{side > 0 ? "₹12,500" : "₹12,000"}</text>
                </> : <>
                  <text x="0" y="-6" textAnchor="middle" fill="#184e4b" fontSize="10" fontWeight="bold">CALL #{side > 0 ? "0842" : "0841"}</text>
                  <path d="M-24 8h5l3-7 4 15 4-12 3 4h5l4-9 4 18 4-13 4 4h8" stroke="#238976" strokeWidth="2" fill="none" />
                </>}
              </g>
            ))}
          </g>
        </g>
      ))}
      <path d="M99 194Q99 135 149 128H191Q241 135 241 194" fill={`url(#${suit})`} />
      <path d="M155 110h30v29q-15 19-30 0Z" fill={skin} />
      {finance && <path d="M150 128l20 20 20-20 9 9-14 18-15-7-15 7-14-18Z" fill="white" />}
      <g className={styles.head}>
        {!finance && <path d="M121 74Q113 20 167 18T220 74L229 142Q212 157 195 126L144 125Q126 157 108 139Z" fill={hair} />}
        <rect x="120" y="79" width="100" height="23" rx="11" fill={skin} />
        <rect x="128" y="30" width="84" height="102" rx="40" fill={skin} />
        <path fill={hair} d={finance
          ? "M127 86Q111 48 129 30Q136 13 163 20Q182 5 203 24L215 20Q228 38 212 84L202 55Q173 66 141 52Z"
          : "M127 86Q110 21 168 18T213 87Q201 74 185 47Q169 72 127 75Z"} />
        {finance ? <g fill="#ffffff24" stroke="#252536" strokeWidth="3">
          <rect x="134" y="77" width="31" height="22" rx="8" />
          <rect x="175" y="77" width="31" height="22" rx="8" />
          <path d="M165 85h10" />
        </g> : <g stroke="#76eace" strokeWidth="7" fill="none">
          <path d="M119 83C104 -4 228 -4 221 83" />
          <path d="M119 80v17q0 16 35 16M221 80v17" strokeLinecap="round" />
        </g>}
        <g fill="none" stroke={hair} strokeWidth="3" strokeLinecap="round">
          <path d={done ? "M143 73q7-5 14 0M183 73q7-5 14 0" : "M143 74l14-6M183 68l14 6"} />
          <g className={styles.blink}><path d={done ? "M144 89q6-9 12 0M184 89q6-9 12 0" : "M147 84l7 4-7 4M193 84l-7 4 7 4"} /></g>
          <path d={done ? "M160 109q10 12 20 0" : "M161 113q9-10 18 0"} />
        </g>
        {!done && <path className={styles.stress} d="M222 52l14-16 1 11 14-9M226 59l21-2" stroke="#ffbc6c" strokeWidth="4" fill="none" strokeLinecap="round" />}
      </g>
      {!done && <g className={styles.arm}>
        <path d="M231 177Q254 143 214 93" stroke={skin} strokeWidth="19" strokeLinecap="round" fill="none" />
        <path d="M223 102l-10-24m6 19-13-15" stroke={skin} strokeWidth="7" strokeLinecap="round" />
      </g>}
      <path d="M43 196h254" stroke="#68a69f" strokeWidth="7" strokeLinecap="round" />
      <path d="M91 193l-9-49q-1-7 7-7h114q8 0 7 8l-8 48Z" fill="#294856" stroke="#8ab6bd" strokeWidth="2" />
      <path d="M138 159h16l-16 14h16" fill="none" stroke="#9fffe0" strokeWidth="4" strokeLinejoin="round" />
      {done && <g className={styles.tick}><circle cx="235" cy="140" r="24" fill="#86fbd1" /><path d="M224 141l8 7 14-17" stroke="#164d42" strokeWidth="5" fill="none" /></g>}
    </svg>
  );
}
