export function FreightScene() {
  return (
    <svg viewBox="0 0 720 460" className="freight-scene" aria-hidden="true">
      <defs>
        <linearGradient id="sky" x2="0" y2="1">
          <stop stopColor="#0a221f"/><stop offset=".56" stopColor="#288777"/><stop offset=".85" stopColor="#c6ffce"/>
        </linearGradient>
        <linearGradient id="box" x2=".18" y2="1">
          <stop stopColor="#edfff8"/><stop offset="1" stopColor="#83ada7"/>
        </linearGradient>
        <linearGradient id="cab" x2=".3" y2="1">
          <stop stopColor="#a2ffdf"/><stop offset=".5" stopColor="#2be1b9"/><stop offset="1" stopColor="#098474"/>
        </linearGradient>
        <pattern id="ribs" width="9" height="12" patternUnits="userSpaceOnUse">
          <path d="M1 0V12" stroke="#102e29" opacity=".12"/><path d="M3 0V12" stroke="white" opacity=".38"/>
        </pattern>
        <pattern id="lanes" width="140" height="8" patternUnits="userSpaceOnUse">
          <path d="M5 3H80" stroke="#9acac2" strokeWidth="4"/>
        </pattern>
        <g id="wheel">
          <circle r="28" fill="#051312" stroke="#304744" strokeWidth="2"/>
          <circle r="18" fill="#456965" stroke="#bad4ce" strokeWidth="3"/>
          <circle r="9" fill="#b1c9c5" stroke="#152c2a" strokeWidth="5"/>
          {[0,60,120,180,240,300].map(a => <circle key={a} cy="13" r="2" fill="#102722" transform={`rotate(${a})`}/>)}
        </g>
      </defs>
      <rect width="720" height="420" fill="url(#sky)"/>
      <circle cx="514" cy="158" r="96" fill="#bdffdd" opacity=".11"/>
      <circle cx="514" cy="158" r="76" fill="#defec6"/>
      <path fill="#528f7e" d="M0 218L126 120 202 162 254 132 348 189 404 156 455 170 552 126 581 139 650 98 720 147V359H0Z"/>
      <path fill="#235c54" d="M0 228L140 160 309 212 389 183 478 207 574 161 615 170 720 111V360H0Z"/>
      <g fill="#15463f">
        {Array.from({length:37},(_,i) => <rect key={i} x={i*20} y={215+Math.sin(i*41)*32} width="23" height="145"/>)}
      </g>
      <path d="M0 311Q134 208 317 263T720 222V380H0Z" fill="#103531"/>
      <g stroke="#79998e" strokeWidth="4"><path d="M0 323H720M0 336H720"/><path d="M0 337H720" strokeDasharray="4 54" strokeWidth="26"/></g>
      <path fill="#203f3c" d="M0 353H720V435H0Z"/>
      <path d="M0 363H720" stroke="#d7dfc3" strokeWidth="3"/>
      <rect className="road-stripes" x="-140" width="1000" height="8" y="403" fill="url(#lanes)"/>
      <ellipse cx="363" cy="380" rx="295" ry="12" fill="#011310" opacity=".8"/>
      <g className="lorry">
        <path fill="#091d1c" d="M88 297H610V351H88Z"/>
        <rect x="86" y="158" width="375" height="154" rx="4" fill="url(#box)" stroke="#e6fffb" strokeWidth="3"/>
        <rect x="89" y="165" width="369" height="139" fill="url(#ribs)"/>
        <path fill="#09534a" d="M90 169H151L90 243ZM457 301H377L457 211Z"/>
        <path fill="#12a993" d="M90 252L156 169H168L90 270ZM457 202L370 301H357L457 186Z"/>
        <text x="275" y="250" fontSize="45" fontWeight="850" letterSpacing="6" textAnchor="middle" fill="#0c3834">ZERAM</text>
        <path d="M91 308H457" stroke="#bc5844" strokeDasharray="24 20" strokeWidth="4"/>
        <rect x="270" y="323" width="105" height="34" rx="6" fill="#95b1af" stroke="#334b49" strokeWidth="3"/>
        <path d="M286 324V356M356 324V356" stroke="#426260" strokeWidth="6"/>
        <path d="M475 312V161Q543 158 572 205L601 267 620 285V347H596Q585 294 534 321L516 347H475Z" fill="url(#cab)" stroke="#0e5348" strokeWidth="3"/>
        <path d="M480 200H570M504 205V315H480M514 269H594" stroke="#077d69" fill="none" strokeWidth="3"/>
        <path fill="#0b2b2a" d="M514 210H568L590 259H514Z"/>
        <path fill="#38635e" d="M520 214H562L527 252H520ZM592 247L605 270H595Z"/>
        <path d="M520 281H536M590 253V278" stroke="#082622" strokeWidth="7" strokeLinecap="round"/>
        <path d="M601 314H620" stroke="#fff9bf" strokeWidth="9"/>
        <path d="M593 340H626M482 340H520" stroke="#33524e" strokeWidth="16"/>
        {[142,204,435,560].map(x => <g key={x} transform={`translate(${x} 350)`}><use href="#wheel" className="tyre"/></g>)}
      </g>
    </svg>
  );
}
