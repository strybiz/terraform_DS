// Shared UI primitives for all three Terraform directions.
// Material placeholders (subtly-striped SVG with mono caption) + Ukraine map component.

// ═══════════════════════════════════════════════════════════════════
// Material placeholder — striped gradient + mono caption
// ═══════════════════════════════════════════════════════════════════
window.MatPlate = function MatPlate({ tone = 'stone', label, caption = 'MATERIAL', style = {}, children }) {
  const palettes = {
    stone:    { a: '#8c8678', b: '#5e5748', t: '#ffffff' },
    marble:   { a: '#e6dfcf', b: '#a89c82', t: '#2a251f' },
    wood:     { a: '#a07552', b: '#6a4a2c', t: '#ffffff' },
    concrete: { a: '#a6a29a', b: '#6e6a62', t: '#ffffff' },
    slate:    { a: '#4d4a45', b: '#2a2824', t: '#ffffff' },
    clay:     { a: '#b87b54', b: '#8c5736', t: '#ffffff' },
    sand:     { a: '#d4c19c', b: '#a08a64', t: '#3a3328' },
    warm:     { a: '#c0a482', b: '#8a6c4e', t: '#ffffff' },
    cream:    { a: '#ebe3d0', b: '#c9bf9f', t: '#3a3328' },
    ink:      { a: '#3a3428', b: '#1c1915', t: '#ffffff' },
    rust:     { a: '#b2654a', b: '#7d3f28', t: '#ffffff' },
  };
  const p = palettes[tone] || palettes.stone;
  const uid = React.useId().replace(/[^a-z0-9]/gi, '');
  return (
    <div style={{
      position: 'relative', overflow: 'hidden',
      background: `linear-gradient(135deg, ${p.a} 0%, ${p.b} 100%)`,
      ...style,
    }}>
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', opacity: 0.28, mixBlendMode: 'overlay' }}>
        <defs>
          <pattern id={`mp${uid}`} width="2.5" height="100" patternUnits="userSpaceOnUse" patternTransform="rotate(12)">
            <rect width="0.8" height="100" fill="rgba(255,255,255,0.5)" />
          </pattern>
        </defs>
        <rect width="100" height="100" fill={`url(#mp${uid})`} />
      </svg>
      {label !== null && (
        <div style={{
          position: 'absolute', bottom: 10, left: 12,
          fontFamily: '"JetBrains Mono", ui-monospace, monospace',
          fontSize: 9, letterSpacing: 1.6, textTransform: 'uppercase',
          color: p.t, opacity: 0.82,
        }}>{caption}{label ? ` · ${label}` : ''}</div>
      )}
      {children}
    </div>
  );
};

// ═══════════════════════════════════════════════════════════════════
// Ukraine outline — very simplified, recognisable silhouette for 640x440
// ═══════════════════════════════════════════════════════════════════
window.UKR_PATH = "M 78 235 C 88 215 105 200 125 185 C 145 170 165 148 175 128 C 182 112 200 108 218 112 C 235 115 250 125 268 122 C 285 118 300 108 320 102 C 345 94 370 88 395 84 C 418 80 440 84 462 88 C 485 92 510 85 532 88 C 552 91 572 102 590 118 C 608 134 618 156 620 178 C 622 196 614 212 605 225 C 616 232 622 245 618 260 C 613 278 598 290 580 295 C 562 300 552 315 545 330 C 535 348 520 358 500 364 C 478 370 458 380 442 390 C 422 402 400 408 378 400 C 358 392 340 398 322 392 C 302 385 288 368 268 362 C 245 355 225 345 205 335 C 185 325 165 318 148 308 C 130 298 112 288 98 275 C 85 262 78 248 78 235 Z";

window.UKR_CITIES = [
  { id: 'khmel', name: 'Хмельницький', x: 252, y: 235, hq: true },
  { id: 'kyiv', name: 'Київ', x: 362, y: 175, major: true },
  { id: 'lviv', name: 'Львів', x: 138, y: 215 },
  { id: 'odesa', name: 'Одеса', x: 348, y: 355 },
  { id: 'kharkiv', name: 'Харків', x: 498, y: 195 },
  { id: 'dnipro', name: 'Дніпро', x: 468, y: 278 },
  { id: 'vinn', name: 'Вінниця', x: 305, y: 255 },
  { id: 'zhyt', name: 'Житомир', x: 298, y: 188 },
  { id: 'rivne', name: 'Рівне', x: 228, y: 168 },
  { id: 'ternopil', name: 'Тернопіль', x: 205, y: 232 },
  { id: 'ivano', name: 'Івано-Франківськ', x: 172, y: 268 },
  { id: 'chern', name: 'Чернівці', x: 205, y: 305 },
  { id: 'poltava', name: 'Полтава', x: 438, y: 220 },
  { id: 'cherk', name: 'Черкаси', x: 378, y: 238 },
  { id: 'mykol', name: 'Миколаїв', x: 415, y: 340 },
  { id: 'kherson', name: 'Херсон', x: 448, y: 365 },
  { id: 'zapor', name: 'Запоріжжя', x: 495, y: 325 },
  { id: 'sumy', name: 'Суми', x: 448, y: 150 },
  { id: 'cherh', name: 'Чернігів', x: 385, y: 128 },
  { id: 'uzhg', name: 'Ужгород', x: 105, y: 282 },
  { id: 'lutsk', name: 'Луцьк', x: 178, y: 158 },
  { id: 'kropyv', name: 'Кропивницький', x: 412, y: 275 },
];

window.UKR_EXPANSION = [
  { q: '2024 Q1', cities: ['khmel'] },
  { q: '2024 Q2', cities: ['khmel', 'lviv', 'kyiv'] },
  { q: '2024 Q3', cities: ['khmel', 'lviv', 'kyiv', 'odesa', 'ternopil'] },
  { q: '2024 Q4', cities: ['khmel', 'lviv', 'kyiv', 'odesa', 'ternopil', 'vinn', 'rivne', 'zhyt'] },
  { q: '2025 Q1', cities: ['khmel', 'lviv', 'kyiv', 'odesa', 'ternopil', 'vinn', 'rivne', 'zhyt', 'kharkiv', 'dnipro', 'ivano', 'lutsk'] },
  { q: '2025 Q2', cities: ['khmel', 'lviv', 'kyiv', 'odesa', 'ternopil', 'vinn', 'rivne', 'zhyt', 'kharkiv', 'dnipro', 'ivano', 'lutsk', 'poltava', 'cherk', 'chern', 'sumy'] },
  { q: '2025 Q3', cities: ['khmel', 'lviv', 'kyiv', 'odesa', 'ternopil', 'vinn', 'rivne', 'zhyt', 'kharkiv', 'dnipro', 'ivano', 'lutsk', 'poltava', 'cherk', 'chern', 'sumy', 'mykol', 'zapor', 'kropyv', 'uzhg'] },
  { q: '2025 Q4', cities: ['khmel', 'lviv', 'kyiv', 'odesa', 'ternopil', 'vinn', 'rivne', 'zhyt', 'kharkiv', 'dnipro', 'ivano', 'lutsk', 'poltava', 'cherk', 'chern', 'sumy', 'mykol', 'zapor', 'kropyv', 'uzhg', 'cherh', 'kherson'] },
];

// ═══════════════════════════════════════════════════════════════════
// UkraineMap
// ═══════════════════════════════════════════════════════════════════
window.UkraineMap = function UkraineMap({ autoplay = true, activeIds, accent = '#8a4e32', ink = '#1c1915', bg = 'transparent', showLabels = true, showQuarter = true, compact = false }) {
  const [step, setStep] = React.useState(0);
  const total = window.UKR_EXPANSION.length;

  React.useEffect(() => {
    if (!autoplay || activeIds) return;
    const iv = setInterval(() => setStep(s => (s + 1) % total), 1400);
    return () => clearInterval(iv);
  }, [autoplay, activeIds, total]);

  const activeSet = new Set(activeIds || window.UKR_EXPANSION[step].cities);
  const quarter = window.UKR_EXPANSION[step].q;

  return (
    <div style={{ position: 'relative', width: '100%', background: bg }}>
      <svg viewBox="60 70 580 320" style={{ width: '100%', height: 'auto', display: 'block' }}>
        <defs>
          <pattern id="ukgrid" width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M 20 0 L 0 0 0 20" fill="none" stroke={ink} strokeWidth="0.3" opacity="0.08"/>
          </pattern>
        </defs>
        <rect x="60" y="70" width="580" height="320" fill="url(#ukgrid)" />
        <path d={window.UKR_PATH} fill={ink} fillOpacity="0.04" stroke={ink} strokeWidth="0.8" strokeOpacity="0.35"/>
        {window.UKR_CITIES.map(c => {
          if (!activeSet.has(c.id) || c.hq) return null;
          const hq = window.UKR_CITIES.find(x => x.hq);
          return <line key={`l-${c.id}`} x1={hq.x} y1={hq.y} x2={c.x} y2={c.y} stroke={accent} strokeWidth="0.6" strokeOpacity="0.35" strokeDasharray="2 3"/>;
        })}
        {window.UKR_CITIES.map(c => activeSet.has(c.id) ? null : (
          <circle key={`i-${c.id}`} cx={c.x} cy={c.y} r="2" fill={ink} fillOpacity="0.15"/>
        ))}
        {window.UKR_CITIES.map(c => {
          if (!activeSet.has(c.id)) return null;
          const r = c.hq ? 9 : c.major ? 6 : 4.5;
          return (
            <g key={`a-${c.id}`}>
              <circle cx={c.x} cy={c.y} r={r + 4} fill={accent} fillOpacity="0.15">
                <animate attributeName="r" values={`${r+4};${r+10};${r+4}`} dur="2.4s" repeatCount="indefinite" />
                <animate attributeName="fill-opacity" values="0.22;0;0.22" dur="2.4s" repeatCount="indefinite" />
              </circle>
              <circle cx={c.x} cy={c.y} r={r} fill={c.hq ? ink : accent} />
              {c.hq && <circle cx={c.x} cy={c.y} r={r - 3} fill={accent} />}
              {showLabels && (c.hq || c.major) && !compact && (
                <text x={c.x + r + 6} y={c.y + 3} fontSize="10" fontFamily="'JetBrains Mono', monospace" fill={ink} fillOpacity="0.85" style={{ letterSpacing: 0.3 }}>
                  {c.name.toUpperCase()}
                  {c.hq && <tspan dx="6" fillOpacity="0.5">HQ</tspan>}
                </text>
              )}
            </g>
          );
        })}
      </svg>
      {showQuarter && !activeIds && (
        <div style={{
          position: 'absolute', top: 8, right: 8,
          fontFamily: '"JetBrains Mono", monospace', fontSize: 11,
          color: ink, opacity: 0.6, letterSpacing: 1,
        }}>
          <span style={{ opacity: 0.5 }}>[ expansion / </span>{quarter}<span style={{ opacity: 0.5 }}> ]</span>
        </div>
      )}
      {showQuarter && !activeIds && (
        <div style={{ display: 'flex', gap: 3, marginTop: 8, paddingLeft: 2 }}>
          {window.UKR_EXPANSION.map((_, i) => (
            <div key={i} style={{
              height: 2, flex: 1,
              background: i <= step ? accent : `${ink}22`,
              transition: 'background 0.3s',
            }}/>
          ))}
        </div>
      )}
    </div>
  );
};

// ═══════════════════════════════════════════════════════════════════
// Before/After slider
// ═══════════════════════════════════════════════════════════════════
window.BeforeAfter = function BeforeAfter({ beforeTone = 'cream', afterTone = 'stone', beforeLabel = 'Традиційно', afterLabel = 'Terraform', height = 400, accent = '#1c1915' }) {
  const [pos, setPos] = React.useState(50);
  const ref = React.useRef(null);
  const onDrag = (e) => {
    const rect = ref.current.getBoundingClientRect();
    const clientX = e.clientX ?? e.touches?.[0]?.clientX;
    if (!clientX) return;
    const p = Math.max(0, Math.min(100, ((clientX - rect.left) / rect.width) * 100));
    setPos(p);
  };
  const down = (e) => {
    e.preventDefault();
    const move = (ev) => onDrag(ev);
    const up = () => {
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
    };
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
  };
  return (
    <div ref={ref} style={{ position: 'relative', width: '100%', height, overflow: 'hidden', cursor: 'ew-resize', userSelect: 'none' }} onPointerDown={(e) => { down(e); onDrag(e); }}>
      <window.MatPlate tone={beforeTone} label={beforeLabel} caption="BEFORE" style={{ position: 'absolute', inset: 0 }} />
      <div style={{ position: 'absolute', inset: 0, clipPath: `inset(0 0 0 ${pos}%)` }}>
        <window.MatPlate tone={afterTone} label={afterLabel} caption="AFTER" style={{ position: 'absolute', inset: 0 }} />
      </div>
      <div style={{ position: 'absolute', top: 0, bottom: 0, left: `${pos}%`, width: 2, background: '#fff', boxShadow: '0 0 0 1px rgba(0,0,0,0.2)' }}>
        <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: 42, height: 42, borderRadius: 21, background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 2px 12px rgba(0,0,0,0.2)', color: accent, fontSize: 14, fontWeight: 600 }}>
          ⇔
        </div>
      </div>
    </div>
  );
};
