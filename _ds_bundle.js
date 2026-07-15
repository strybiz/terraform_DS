/* @ds-bundle: {"format":4,"namespace":"TerraformDesignSystem_019dcd","components":[{"name":"MatPlate","sourcePath":"components/MatPlate.jsx"}],"sourceHashes":{"components.jsx":"454b5d2292d5","components/MatPlate.jsx":"cce054480c08","ui_kits/website/Components.jsx":"6af38d91f673"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.TerraformDesignSystem_019dcd = window.TerraformDesignSystem_019dcd || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components.jsx
try { (() => {
// Shared UI primitives for all three Terraform directions.
// Material placeholders (subtly-striped SVG with mono caption) + Ukraine map component.

// ═══════════════════════════════════════════════════════════════════
// Material placeholder — striped gradient + mono caption
// ═══════════════════════════════════════════════════════════════════
window.MatPlate = function MatPlate({
  tone = 'stone',
  label,
  caption = 'MATERIAL',
  style = {},
  children
}) {
  const palettes = {
    stone: {
      a: '#8c8678',
      b: '#5e5748',
      t: '#ffffff'
    },
    marble: {
      a: '#e6dfcf',
      b: '#a89c82',
      t: '#2a251f'
    },
    wood: {
      a: '#a07552',
      b: '#6a4a2c',
      t: '#ffffff'
    },
    concrete: {
      a: '#a6a29a',
      b: '#6e6a62',
      t: '#ffffff'
    },
    slate: {
      a: '#4d4a45',
      b: '#2a2824',
      t: '#ffffff'
    },
    clay: {
      a: '#b87b54',
      b: '#8c5736',
      t: '#ffffff'
    },
    sand: {
      a: '#d4c19c',
      b: '#a08a64',
      t: '#3a3328'
    },
    warm: {
      a: '#c0a482',
      b: '#8a6c4e',
      t: '#ffffff'
    },
    cream: {
      a: '#ebe3d0',
      b: '#c9bf9f',
      t: '#3a3328'
    },
    ink: {
      a: '#3a3428',
      b: '#1c1915',
      t: '#ffffff'
    },
    rust: {
      a: '#b2654a',
      b: '#7d3f28',
      t: '#ffffff'
    }
  };
  const p = palettes[tone] || palettes.stone;
  const uid = React.useId().replace(/[^a-z0-9]/gi, '');
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      overflow: 'hidden',
      background: `linear-gradient(135deg, ${p.a} 0%, ${p.b} 100%)`,
      ...style
    }
  }, /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 100 100",
    preserveAspectRatio: "none",
    style: {
      position: 'absolute',
      inset: 0,
      width: '100%',
      height: '100%',
      opacity: 0.28,
      mixBlendMode: 'overlay'
    }
  }, /*#__PURE__*/React.createElement("defs", null, /*#__PURE__*/React.createElement("pattern", {
    id: `mp${uid}`,
    width: "2.5",
    height: "100",
    patternUnits: "userSpaceOnUse",
    patternTransform: "rotate(12)"
  }, /*#__PURE__*/React.createElement("rect", {
    width: "0.8",
    height: "100",
    fill: "rgba(255,255,255,0.5)"
  }))), /*#__PURE__*/React.createElement("rect", {
    width: "100",
    height: "100",
    fill: `url(#mp${uid})`
  })), label !== null && /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      bottom: 10,
      left: 12,
      fontFamily: '"JetBrains Mono", ui-monospace, monospace',
      fontSize: 9,
      letterSpacing: 1.6,
      textTransform: 'uppercase',
      color: p.t,
      opacity: 0.82
    }
  }, caption, label ? ` · ${label}` : ''), children);
};

// ═══════════════════════════════════════════════════════════════════
// Ukraine outline — very simplified, recognisable silhouette for 640x440
// ═══════════════════════════════════════════════════════════════════
window.UKR_PATH = "M 78 235 C 88 215 105 200 125 185 C 145 170 165 148 175 128 C 182 112 200 108 218 112 C 235 115 250 125 268 122 C 285 118 300 108 320 102 C 345 94 370 88 395 84 C 418 80 440 84 462 88 C 485 92 510 85 532 88 C 552 91 572 102 590 118 C 608 134 618 156 620 178 C 622 196 614 212 605 225 C 616 232 622 245 618 260 C 613 278 598 290 580 295 C 562 300 552 315 545 330 C 535 348 520 358 500 364 C 478 370 458 380 442 390 C 422 402 400 408 378 400 C 358 392 340 398 322 392 C 302 385 288 368 268 362 C 245 355 225 345 205 335 C 185 325 165 318 148 308 C 130 298 112 288 98 275 C 85 262 78 248 78 235 Z";
window.UKR_CITIES = [{
  id: 'khmel',
  name: 'Хмельницький',
  x: 252,
  y: 235,
  hq: true
}, {
  id: 'kyiv',
  name: 'Київ',
  x: 362,
  y: 175,
  major: true
}, {
  id: 'lviv',
  name: 'Львів',
  x: 138,
  y: 215
}, {
  id: 'odesa',
  name: 'Одеса',
  x: 348,
  y: 355
}, {
  id: 'kharkiv',
  name: 'Харків',
  x: 498,
  y: 195
}, {
  id: 'dnipro',
  name: 'Дніпро',
  x: 468,
  y: 278
}, {
  id: 'vinn',
  name: 'Вінниця',
  x: 305,
  y: 255
}, {
  id: 'zhyt',
  name: 'Житомир',
  x: 298,
  y: 188
}, {
  id: 'rivne',
  name: 'Рівне',
  x: 228,
  y: 168
}, {
  id: 'ternopil',
  name: 'Тернопіль',
  x: 205,
  y: 232
}, {
  id: 'ivano',
  name: 'Івано-Франківськ',
  x: 172,
  y: 268
}, {
  id: 'chern',
  name: 'Чернівці',
  x: 205,
  y: 305
}, {
  id: 'poltava',
  name: 'Полтава',
  x: 438,
  y: 220
}, {
  id: 'cherk',
  name: 'Черкаси',
  x: 378,
  y: 238
}, {
  id: 'mykol',
  name: 'Миколаїв',
  x: 415,
  y: 340
}, {
  id: 'kherson',
  name: 'Херсон',
  x: 448,
  y: 365
}, {
  id: 'zapor',
  name: 'Запоріжжя',
  x: 495,
  y: 325
}, {
  id: 'sumy',
  name: 'Суми',
  x: 448,
  y: 150
}, {
  id: 'cherh',
  name: 'Чернігів',
  x: 385,
  y: 128
}, {
  id: 'uzhg',
  name: 'Ужгород',
  x: 105,
  y: 282
}, {
  id: 'lutsk',
  name: 'Луцьк',
  x: 178,
  y: 158
}, {
  id: 'kropyv',
  name: 'Кропивницький',
  x: 412,
  y: 275
}];
window.UKR_EXPANSION = [{
  q: '2024 Q1',
  cities: ['khmel']
}, {
  q: '2024 Q2',
  cities: ['khmel', 'lviv', 'kyiv']
}, {
  q: '2024 Q3',
  cities: ['khmel', 'lviv', 'kyiv', 'odesa', 'ternopil']
}, {
  q: '2024 Q4',
  cities: ['khmel', 'lviv', 'kyiv', 'odesa', 'ternopil', 'vinn', 'rivne', 'zhyt']
}, {
  q: '2025 Q1',
  cities: ['khmel', 'lviv', 'kyiv', 'odesa', 'ternopil', 'vinn', 'rivne', 'zhyt', 'kharkiv', 'dnipro', 'ivano', 'lutsk']
}, {
  q: '2025 Q2',
  cities: ['khmel', 'lviv', 'kyiv', 'odesa', 'ternopil', 'vinn', 'rivne', 'zhyt', 'kharkiv', 'dnipro', 'ivano', 'lutsk', 'poltava', 'cherk', 'chern', 'sumy']
}, {
  q: '2025 Q3',
  cities: ['khmel', 'lviv', 'kyiv', 'odesa', 'ternopil', 'vinn', 'rivne', 'zhyt', 'kharkiv', 'dnipro', 'ivano', 'lutsk', 'poltava', 'cherk', 'chern', 'sumy', 'mykol', 'zapor', 'kropyv', 'uzhg']
}, {
  q: '2025 Q4',
  cities: ['khmel', 'lviv', 'kyiv', 'odesa', 'ternopil', 'vinn', 'rivne', 'zhyt', 'kharkiv', 'dnipro', 'ivano', 'lutsk', 'poltava', 'cherk', 'chern', 'sumy', 'mykol', 'zapor', 'kropyv', 'uzhg', 'cherh', 'kherson']
}];

// ═══════════════════════════════════════════════════════════════════
// UkraineMap
// ═══════════════════════════════════════════════════════════════════
window.UkraineMap = function UkraineMap({
  autoplay = true,
  activeIds,
  accent = '#8a4e32',
  ink = '#1c1915',
  bg = 'transparent',
  showLabels = true,
  showQuarter = true,
  compact = false
}) {
  const [step, setStep] = React.useState(0);
  const total = window.UKR_EXPANSION.length;
  React.useEffect(() => {
    if (!autoplay || activeIds) return;
    const iv = setInterval(() => setStep(s => (s + 1) % total), 1400);
    return () => clearInterval(iv);
  }, [autoplay, activeIds, total]);
  const activeSet = new Set(activeIds || window.UKR_EXPANSION[step].cities);
  const quarter = window.UKR_EXPANSION[step].q;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      width: '100%',
      background: bg
    }
  }, /*#__PURE__*/React.createElement("svg", {
    viewBox: "60 70 580 320",
    style: {
      width: '100%',
      height: 'auto',
      display: 'block'
    }
  }, /*#__PURE__*/React.createElement("defs", null, /*#__PURE__*/React.createElement("pattern", {
    id: "ukgrid",
    width: "20",
    height: "20",
    patternUnits: "userSpaceOnUse"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M 20 0 L 0 0 0 20",
    fill: "none",
    stroke: ink,
    strokeWidth: "0.3",
    opacity: "0.08"
  }))), /*#__PURE__*/React.createElement("rect", {
    x: "60",
    y: "70",
    width: "580",
    height: "320",
    fill: "url(#ukgrid)"
  }), /*#__PURE__*/React.createElement("path", {
    d: window.UKR_PATH,
    fill: ink,
    fillOpacity: "0.04",
    stroke: ink,
    strokeWidth: "0.8",
    strokeOpacity: "0.35"
  }), window.UKR_CITIES.map(c => {
    if (!activeSet.has(c.id) || c.hq) return null;
    const hq = window.UKR_CITIES.find(x => x.hq);
    return /*#__PURE__*/React.createElement("line", {
      key: `l-${c.id}`,
      x1: hq.x,
      y1: hq.y,
      x2: c.x,
      y2: c.y,
      stroke: accent,
      strokeWidth: "0.6",
      strokeOpacity: "0.35",
      strokeDasharray: "2 3"
    });
  }), window.UKR_CITIES.map(c => activeSet.has(c.id) ? null : /*#__PURE__*/React.createElement("circle", {
    key: `i-${c.id}`,
    cx: c.x,
    cy: c.y,
    r: "2",
    fill: ink,
    fillOpacity: "0.15"
  })), window.UKR_CITIES.map(c => {
    if (!activeSet.has(c.id)) return null;
    const r = c.hq ? 9 : c.major ? 6 : 4.5;
    return /*#__PURE__*/React.createElement("g", {
      key: `a-${c.id}`
    }, /*#__PURE__*/React.createElement("circle", {
      cx: c.x,
      cy: c.y,
      r: r + 4,
      fill: accent,
      fillOpacity: "0.15"
    }, /*#__PURE__*/React.createElement("animate", {
      attributeName: "r",
      values: `${r + 4};${r + 10};${r + 4}`,
      dur: "2.4s",
      repeatCount: "indefinite"
    }), /*#__PURE__*/React.createElement("animate", {
      attributeName: "fill-opacity",
      values: "0.22;0;0.22",
      dur: "2.4s",
      repeatCount: "indefinite"
    })), /*#__PURE__*/React.createElement("circle", {
      cx: c.x,
      cy: c.y,
      r: r,
      fill: c.hq ? ink : accent
    }), c.hq && /*#__PURE__*/React.createElement("circle", {
      cx: c.x,
      cy: c.y,
      r: r - 3,
      fill: accent
    }), showLabels && (c.hq || c.major) && !compact && /*#__PURE__*/React.createElement("text", {
      x: c.x + r + 6,
      y: c.y + 3,
      fontSize: "10",
      fontFamily: "'JetBrains Mono', monospace",
      fill: ink,
      fillOpacity: "0.85",
      style: {
        letterSpacing: 0.3
      }
    }, c.name.toUpperCase(), c.hq && /*#__PURE__*/React.createElement("tspan", {
      dx: "6",
      fillOpacity: "0.5"
    }, "HQ")));
  })), showQuarter && !activeIds && /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 8,
      right: 8,
      fontFamily: '"JetBrains Mono", monospace',
      fontSize: 11,
      color: ink,
      opacity: 0.6,
      letterSpacing: 1
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      opacity: 0.5
    }
  }, "[ expansion / "), quarter, /*#__PURE__*/React.createElement("span", {
    style: {
      opacity: 0.5
    }
  }, " ]")), showQuarter && !activeIds && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 3,
      marginTop: 8,
      paddingLeft: 2
    }
  }, window.UKR_EXPANSION.map((_, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      height: 2,
      flex: 1,
      background: i <= step ? accent : `${ink}22`,
      transition: 'background 0.3s'
    }
  }))));
};

// ═══════════════════════════════════════════════════════════════════
// Before/After slider
// ═══════════════════════════════════════════════════════════════════
window.BeforeAfter = function BeforeAfter({
  beforeTone = 'cream',
  afterTone = 'stone',
  beforeLabel = 'Традиційно',
  afterLabel = 'Terraform',
  height = 400,
  accent = '#1c1915'
}) {
  const [pos, setPos] = React.useState(50);
  const ref = React.useRef(null);
  const onDrag = e => {
    const rect = ref.current.getBoundingClientRect();
    const clientX = e.clientX ?? e.touches?.[0]?.clientX;
    if (!clientX) return;
    const p = Math.max(0, Math.min(100, (clientX - rect.left) / rect.width * 100));
    setPos(p);
  };
  const down = e => {
    e.preventDefault();
    const move = ev => onDrag(ev);
    const up = () => {
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
    };
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
  };
  return /*#__PURE__*/React.createElement("div", {
    ref: ref,
    style: {
      position: 'relative',
      width: '100%',
      height,
      overflow: 'hidden',
      cursor: 'ew-resize',
      userSelect: 'none'
    },
    onPointerDown: e => {
      down(e);
      onDrag(e);
    }
  }, /*#__PURE__*/React.createElement(window.MatPlate, {
    tone: beforeTone,
    label: beforeLabel,
    caption: "BEFORE",
    style: {
      position: 'absolute',
      inset: 0
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      clipPath: `inset(0 0 0 ${pos}%)`
    }
  }, /*#__PURE__*/React.createElement(window.MatPlate, {
    tone: afterTone,
    label: afterLabel,
    caption: "AFTER",
    style: {
      position: 'absolute',
      inset: 0
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 0,
      bottom: 0,
      left: `${pos}%`,
      width: 2,
      background: '#fff',
      boxShadow: '0 0 0 1px rgba(0,0,0,0.2)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: '50%',
      left: '50%',
      transform: 'translate(-50%, -50%)',
      width: 42,
      height: 42,
      borderRadius: 21,
      background: '#fff',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      boxShadow: '0 2px 12px rgba(0,0,0,0.2)',
      color: accent,
      fontSize: 14,
      fontWeight: 600
    }
  }, "\u21D4")));
};
})(); } catch (e) { __ds_ns.__errors.push({ path: "components.jsx", error: String((e && e.message) || e) }); }

// components/MatPlate.jsx
try { (() => {
const PALETTES = {
  stone: {
    a: "#8c8678",
    b: "#5e5748",
    t: "#ffffff"
  },
  marble: {
    a: "#e6dfcf",
    b: "#a89c82",
    t: "#2a251f"
  },
  wood: {
    a: "#a07552",
    b: "#6a4a2c",
    t: "#ffffff"
  },
  concrete: {
    a: "#a6a29a",
    b: "#6e6a62",
    t: "#ffffff"
  },
  slate: {
    a: "#4d4a45",
    b: "#2a2824",
    t: "#ffffff"
  },
  clay: {
    a: "#b87b54",
    b: "#8c5736",
    t: "#ffffff"
  },
  sand: {
    a: "#d4c19c",
    b: "#a08a64",
    t: "#3a3328"
  },
  warm: {
    a: "#c0a482",
    b: "#8a6c4e",
    t: "#ffffff"
  },
  cream: {
    a: "#ebe3d0",
    b: "#c9bf9f",
    t: "#3a3328"
  },
  ink: {
    a: "#3a3428",
    b: "#1c1915",
    t: "#ffffff"
  },
  rust: {
    a: "#b2654a",
    b: "#7d3f28",
    t: "#ffffff"
  }
};
function MatPlate({
  tone = "stone",
  label,
  caption = "MATERIAL",
  style = {},
  children
}) {
  const p = PALETTES[tone] || PALETTES.stone;
  const uid = React.useId().replace(/[^a-z0-9]/gi, "");
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      overflow: "hidden",
      background: `linear-gradient(135deg, ${p.a} 0%, ${p.b} 100%)`,
      ...style
    }
  }, /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 100 100",
    preserveAspectRatio: "none",
    style: {
      position: "absolute",
      inset: 0,
      width: "100%",
      height: "100%",
      opacity: 0.28,
      mixBlendMode: "overlay"
    }
  }, /*#__PURE__*/React.createElement("defs", null, /*#__PURE__*/React.createElement("pattern", {
    id: `mp${uid}`,
    width: "2.5",
    height: "100",
    patternUnits: "userSpaceOnUse",
    patternTransform: "rotate(12)"
  }, /*#__PURE__*/React.createElement("rect", {
    width: "0.8",
    height: "100",
    fill: "rgba(255,255,255,0.5)"
  }))), /*#__PURE__*/React.createElement("rect", {
    width: "100",
    height: "100",
    fill: `url(#mp${uid})`
  })), label !== null && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      bottom: 10,
      left: 12,
      fontFamily: '"JetBrains Mono", ui-monospace, monospace',
      fontSize: 9,
      letterSpacing: 1.6,
      textTransform: "uppercase",
      color: p.t,
      opacity: 0.82
    }
  }, caption, label ? ` · ${label}` : ""), children);
}
Object.assign(__ds_scope, { MatPlate });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/MatPlate.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/Components.jsx
try { (() => {
// Terraform website UI primitives
// All components attached to window for cross-script access.

// ── Top nav ────────────────────────────────────────────────────────
window.TFNav = function TFNav({
  active = 'home'
}) {
  const links = [{
    id: 'collection',
    label: 'Колекція'
  }, {
    id: 'projects',
    label: 'Проєкти'
  }, {
    id: 'partners',
    label: 'Партнерам'
  }, {
    id: 'about',
    label: 'Про нас'
  }];
  return /*#__PURE__*/React.createElement("nav", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '24px 48px',
      borderBottom: '1px solid var(--tf-line)',
      background: 'var(--tf-paper)'
    }
  }, /*#__PURE__*/React.createElement("a", {
    href: "#",
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 10,
      color: 'var(--tf-ink)',
      textDecoration: 'none'
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/logomark-sharp.png?v=1777279460257",
    alt: "",
    style: {
      height: 30,
      width: 'auto',
      display: 'block'
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--tf-display)',
      fontWeight: 300,
      fontSize: 24,
      letterSpacing: '-0.6px'
    }
  }, "Terraform", /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--tf-accent)',
      fontStyle: 'italic',
      fontWeight: 400
    }
  }, "."))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 36
    }
  }, links.map(l => /*#__PURE__*/React.createElement("a", {
    key: l.id,
    href: "#",
    style: {
      fontFamily: 'var(--tf-sans)',
      fontSize: 13,
      fontWeight: 400,
      color: active === l.id ? 'var(--tf-ink)' : 'var(--tf-ink-soft)',
      textDecoration: 'none',
      letterSpacing: 0.2,
      borderBottom: active === l.id ? '1px solid var(--tf-accent)' : '1px solid transparent',
      paddingBottom: 4,
      whiteSpace: 'nowrap'
    }
  }, l.label))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 16,
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--tf-mono)',
      fontSize: 11,
      color: 'var(--tf-ink-mute)',
      letterSpacing: 1.4
    }
  }, "UA \xB7 EN"), /*#__PURE__*/React.createElement("a", {
    href: "#",
    style: {
      height: 36,
      padding: '0 18px',
      display: 'inline-flex',
      alignItems: 'center',
      fontFamily: 'var(--tf-sans)',
      fontWeight: 500,
      fontSize: 12,
      letterSpacing: 0.4,
      color: 'var(--tf-paper)',
      background: 'var(--tf-ink)',
      textDecoration: 'none',
      whiteSpace: 'nowrap'
    }
  }, "\u041A\u0430\u0442\u0430\u043B\u043E\u0433 \u2192")));
};

// ── Eyebrow tag ───────────────────────────────────────────────────
window.TFEyebrow = function TFEyebrow({
  children,
  color = 'var(--tf-ink-mute)'
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--tf-mono)',
      fontSize: 11,
      letterSpacing: 2,
      textTransform: 'uppercase',
      color,
      marginBottom: 18
    }
  }, children);
};

// ── Hero ──────────────────────────────────────────────────────────
window.TFHero = function TFHero() {
  return /*#__PURE__*/React.createElement("section", {
    style: {
      padding: '110px 48px 90px',
      background: 'var(--tf-paper)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1300,
      margin: '0 auto'
    }
  }, /*#__PURE__*/React.createElement(window.TFEyebrow, {
    color: "var(--tf-accent)"
  }, "\u25C6 01 / \u041A\u043E\u043B\u0435\u043A\u0446\u0456\u044F 2026"), /*#__PURE__*/React.createElement("h1", {
    style: {
      fontFamily: 'var(--tf-display)',
      fontWeight: 300,
      fontSize: 'clamp(72px, 9vw, 116px)',
      letterSpacing: -2.4,
      lineHeight: 0.95,
      margin: 0,
      color: 'var(--tf-ink)'
    }
  }, "\u041A\u0430\u043C\u0456\u043D\u044C,", /*#__PURE__*/React.createElement("br", null), /*#__PURE__*/React.createElement("em", {
    style: {
      fontStyle: 'italic',
      fontWeight: 400,
      color: 'var(--tf-accent)'
    }
  }, "\u043F\u0435\u0440\u0435\u043E\u0441\u043C\u0438\u0441\u043B\u0435\u043D\u0438\u0439"), "."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      marginTop: 64,
      alignItems: 'flex-end'
    }
  }, /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: 'var(--tf-sans)',
      fontSize: 18,
      fontWeight: 300,
      color: 'var(--tf-ink-soft)',
      maxWidth: 460,
      lineHeight: 1.55,
      margin: 0
    }
  }, "SPC-\u043F\u0430\u043D\u0435\u043B\u0456 \u0430\u0440\u0445\u0456\u0442\u0435\u043A\u0442\u0443\u0440\u043D\u043E\u0457 \u044F\u043A\u043E\u0441\u0442\u0456. \u0417\u0440\u043E\u0431\u043B\u0435\u043D\u043E \u0432\xA0\u0423\u043A\u0440\u0430\u0457\u043D\u0456. \u0421\u0442\u0432\u043E\u0440\u0435\u043D\u043E \u0434\u043B\u044F \u0442\u0438\u0445, \u0445\u0442\u043E \u0431\u0443\u0434\u0443\u0454 \u043D\u0430\u0434\u043E\u0432\u0433\u043E."), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--tf-mono)',
      fontSize: 11,
      letterSpacing: 1.4,
      color: 'var(--tf-ink-mute)',
      textAlign: 'right',
      whiteSpace: 'nowrap'
    }
  }, /*#__PURE__*/React.createElement("div", null, "11 \u0422\u041E\u041D\u0406\u0412 \xB7 4 \u0424\u041E\u0420\u041C\u0410\u0422\u0418"), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 4
    }
  }, "50.4501\xB0N \xB7 30.5234\xB0E")))));
};

// ── Material grid ─────────────────────────────────────────────────
window.TFMaterialGrid = function TFMaterialGrid() {
  const tones = [{
    name: 'Stone Calacatta',
    art: 'SPC-T240',
    a: '#e6dfcf',
    b: '#a89c82',
    t: '#2a251f'
  }, {
    name: 'Concrete Soft',
    art: 'SPC-T118',
    a: '#a6a29a',
    b: '#6e6a62',
    t: '#fff'
  }, {
    name: 'Wood Oak Burnt',
    art: 'SPC-T326',
    a: '#a07552',
    b: '#6a4a2c',
    t: '#fff'
  }, {
    name: 'Slate Anthracite',
    art: 'SPC-T088',
    a: '#4d4a45',
    b: '#2a2824',
    t: '#fff'
  }, {
    name: 'Sand Riviera',
    art: 'SPC-T412',
    a: '#d4c19c',
    b: '#a08a64',
    t: '#3a3328'
  }, {
    name: 'Clay Terracotta',
    art: 'SPC-T219',
    a: '#b87b54',
    b: '#8c5736',
    t: '#fff'
  }];
  return /*#__PURE__*/React.createElement("section", {
    style: {
      padding: '110px 48px',
      background: 'var(--tf-cream)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1300,
      margin: '0 auto'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'baseline',
      marginBottom: 48
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(window.TFEyebrow, {
    color: "var(--tf-accent)"
  }, "\u25C6 02 / \u041C\u0430\u0442\u0435\u0440\u0456\u0430\u043B\u0438"), /*#__PURE__*/React.createElement("h2", {
    style: {
      fontFamily: 'var(--tf-display)',
      fontWeight: 300,
      fontSize: 'clamp(36px, 4.2vw, 52px)',
      letterSpacing: -1.2,
      lineHeight: 1.05,
      margin: 0,
      color: 'var(--tf-ink)',
      maxWidth: '18ch'
    }
  }, "\u0428\u0456\u0441\u0442\u044C \u0442\u043E\u043D\u0456\u0432. ", /*#__PURE__*/React.createElement("em", {
    style: {
      fontStyle: 'italic',
      fontWeight: 400,
      color: 'var(--tf-accent)'
    }
  }, "\u041E\u0434\u0438\u043D \u0445\u0430\u0440\u0430\u043A\u0442\u0435\u0440."))), /*#__PURE__*/React.createElement("a", {
    href: "#",
    style: {
      fontFamily: 'var(--tf-sans)',
      fontSize: 13,
      color: 'var(--tf-ink)',
      textDecoration: 'underline',
      textDecorationColor: 'var(--tf-accent)',
      textUnderlineOffset: 5,
      whiteSpace: 'nowrap'
    }
  }, "\u0423\u0441\u0456 11 \u0442\u043E\u043D\u0456\u0432 \u2192")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(3, 1fr)',
      gap: 1,
      background: 'var(--tf-line-strong)',
      border: '1px solid var(--tf-line-strong)'
    }
  }, tones.map((t, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      background: 'var(--tf-cream)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      aspectRatio: '4/5',
      background: `linear-gradient(135deg, ${t.a} 0%, ${t.b} 100%)`,
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 14,
      left: 16,
      fontFamily: 'var(--tf-mono)',
      fontSize: 10,
      letterSpacing: 1.6,
      color: t.t,
      opacity: 0.85,
      whiteSpace: 'nowrap'
    }
  }, t.art)), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '20px 24px',
      background: 'var(--tf-cream)',
      display: 'flex',
      justifyContent: 'space-between'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--tf-display)',
      fontWeight: 300,
      fontSize: 20,
      letterSpacing: -0.2,
      color: 'var(--tf-ink)'
    }
  }, t.name), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--tf-mono)',
      fontSize: 11,
      letterSpacing: 1.4,
      color: 'var(--tf-ink-mute)'
    }
  }, "\u2192")))))));
};

// ── Manifesto strip ───────────────────────────────────────────────
window.TFManifesto = function TFManifesto() {
  return /*#__PURE__*/React.createElement("section", {
    style: {
      padding: '120px 48px',
      background: 'var(--tf-ink)',
      color: 'var(--tf-paper)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1100,
      margin: '0 auto'
    }
  }, /*#__PURE__*/React.createElement(window.TFEyebrow, {
    color: "var(--tf-accent-light)"
  }, "\u25C6 03 / \u041C\u0430\u043D\u0456\u0444\u0435\u0441\u0442"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--tf-display)',
      fontWeight: 300,
      fontSize: 'clamp(36px, 4.4vw, 52px)',
      letterSpacing: -1.2,
      lineHeight: 1.2
    }
  }, "\u041C\u0438 \u043D\u0435 \u0440\u043E\u0431\u0438\u043C\u043E ", /*#__PURE__*/React.createElement("em", {
    style: {
      color: 'var(--tf-accent-light)',
      fontWeight: 400
    }
  }, "\u0442\u0440\u0435\u043D\u0434\u0456\u0432"), ". \u041C\u0438 \u0440\u043E\u0431\u0438\u043C\u043E \u043F\u043E\u0432\u0435\u0440\u0445\u043D\u0456, \u044F\u043A\u0456 ", /*#__PURE__*/React.createElement("em", {
    style: {
      color: 'var(--tf-accent-light)',
      fontWeight: 400
    }
  }, "\u0437\u0430\u043B\u0438\u0448\u0430\u044E\u0442\u044C\u0441\u044F"), ' ', "\u043A\u043E\u043B\u0438 \u0442\u0440\u0435\u043D\u0434\u0438 \u0441\u0445\u043E\u0434\u044F\u0442\u044C."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(3, 1fr)',
      gap: 0,
      marginTop: 80,
      borderTop: '1px solid var(--tf-line-on-dark)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '32px 24px 0 0',
      borderRight: '1px solid var(--tf-line-on-dark)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--tf-display)',
      fontWeight: 300,
      fontSize: 64,
      letterSpacing: -1,
      color: 'var(--tf-paper)',
      lineHeight: 1
    }
  }, "22"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--tf-mono)',
      fontSize: 11,
      letterSpacing: 1.6,
      color: 'var(--tf-accent-light)',
      textTransform: 'uppercase',
      marginTop: 14
    }
  }, "\u041C\u0406\u0421\u0422\u0410 \u0423\u041A\u0420\u0410\u0407\u041D\u0418")), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '32px 24px 0 32px',
      borderRight: '1px solid var(--tf-line-on-dark)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--tf-display)',
      fontWeight: 300,
      fontSize: 64,
      letterSpacing: -1,
      color: 'var(--tf-paper)',
      lineHeight: 1
    }
  }, "25"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--tf-mono)',
      fontSize: 11,
      letterSpacing: 1.6,
      color: 'var(--tf-accent-light)',
      textTransform: 'uppercase',
      marginTop: 14
    }
  }, "\u0420\u041E\u041A\u0406\u0412 \u0413\u0410\u0420\u0410\u041D\u0422\u0406\u0407")), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '32px 0 0 32px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--tf-display)',
      fontWeight: 300,
      fontSize: 64,
      letterSpacing: -1,
      color: 'var(--tf-paper)',
      lineHeight: 1
    }
  }, "0"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--tf-mono)',
      fontSize: 11,
      letterSpacing: 1.6,
      color: 'var(--tf-accent-light)',
      textTransform: 'uppercase',
      marginTop: 14
    }
  }, "\u0412\u041D\u0423\u0422\u0420\u0406\u0428\u041D\u0406 \u0415\u041C\u0406\u0421\u0406\u0407 \u041B\u041E\u0421")))));
};

// ── Footer ────────────────────────────────────────────────────────
window.TFFooter = function TFFooter() {
  return /*#__PURE__*/React.createElement("footer", {
    style: {
      padding: '80px 48px 48px',
      background: 'var(--tf-paper)',
      borderTop: '1px solid var(--tf-line)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1300,
      margin: '0 auto',
      display: 'grid',
      gridTemplateColumns: '2fr 1fr 1fr 1fr',
      gap: 48
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/logomark-sharp.png?v=1777279460257",
    alt: "",
    style: {
      height: 40,
      width: 'auto',
      display: 'block'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--tf-display)',
      fontWeight: 300,
      fontSize: 32,
      letterSpacing: -0.8
    }
  }, "Terraform", /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--tf-accent)',
      fontStyle: 'italic',
      fontWeight: 400
    }
  }, "."))), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: 'var(--tf-sans)',
      fontSize: 13,
      color: 'var(--tf-ink-soft)',
      maxWidth: 320,
      marginTop: 16,
      lineHeight: 1.55
    }
  }, "SPC-\u043F\u0430\u043D\u0435\u043B\u0456. \u0425\u043C\u0435\u043B\u044C\u043D\u0438\u0446\u044C\u043A\u0438\u0439, \u0423\u043A\u0440\u0430\u0457\u043D\u0430. ", /*#__PURE__*/React.createElement("em", {
    style: {
      color: 'var(--tf-accent)',
      fontStyle: 'italic'
    }
  }, "\u0417\u0440\u043E\u0431\u043B\u0435\u043D\u043E \u043D\u0430\u0434\u043E\u0432\u0433\u043E."))), [{
    h: 'Продукт',
    l: ['Колекція', 'Технологія', 'Догляд', 'Гарантія']
  }, {
    h: 'Партнерам',
    l: ['Дилерам', 'Архітекторам', 'Технічна документація']
  }, {
    h: 'Контакти',
    l: ['+38 044 000 0000', 'hello@terraform.ua', 'м. Хмельницький']
  }].map((c, i) => /*#__PURE__*/React.createElement("div", {
    key: i
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--tf-mono)',
      fontSize: 11,
      letterSpacing: 2,
      textTransform: 'uppercase',
      color: 'var(--tf-ink-mute)',
      marginBottom: 16
    }
  }, c.h), c.l.map((x, j) => /*#__PURE__*/React.createElement("div", {
    key: j,
    style: {
      fontFamily: 'var(--tf-sans)',
      fontSize: 13,
      color: 'var(--tf-ink-soft)',
      marginBottom: 8
    }
  }, x))))), /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1300,
      margin: '64px auto 0',
      paddingTop: 24,
      borderTop: '1px solid var(--tf-line)',
      display: 'flex',
      justifyContent: 'space-between',
      fontFamily: 'var(--tf-mono)',
      fontSize: 11,
      color: 'var(--tf-ink-mute)',
      letterSpacing: 1.2
    }
  }, /*#__PURE__*/React.createElement("span", null, "\xA9 2026 TERRAFORM UKRAINE"), /*#__PURE__*/React.createElement("span", null, "v1.0 / EDITORIAL")));
};
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/Components.jsx", error: String((e && e.message) || e) }); }

__ds_ns.MatPlate = __ds_scope.MatPlate;

})();
