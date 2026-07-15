import React from "react";

const PALETTES = {
  stone:    { a: "#8c8678", b: "#5e5748", t: "#ffffff" },
  marble:   { a: "#e6dfcf", b: "#a89c82", t: "#2a251f" },
  wood:     { a: "#a07552", b: "#6a4a2c", t: "#ffffff" },
  concrete: { a: "#a6a29a", b: "#6e6a62", t: "#ffffff" },
  slate:    { a: "#4d4a45", b: "#2a2824", t: "#ffffff" },
  clay:     { a: "#b87b54", b: "#8c5736", t: "#ffffff" },
  sand:     { a: "#d4c19c", b: "#a08a64", t: "#3a3328" },
  warm:     { a: "#c0a482", b: "#8a6c4e", t: "#ffffff" },
  cream:    { a: "#ebe3d0", b: "#c9bf9f", t: "#3a3328" },
  ink:      { a: "#3a3428", b: "#1c1915", t: "#ffffff" },
  rust:     { a: "#b2654a", b: "#7d3f28", t: "#ffffff" },
};

export function MatPlate({ tone = "stone", label, caption = "MATERIAL", style = {}, children }) {
  const p = PALETTES[tone] || PALETTES.stone;
  const uid = React.useId().replace(/[^a-z0-9]/gi, "");
  return (
    <div style={{
      position: "relative", overflow: "hidden",
      background: `linear-gradient(135deg, ${p.a} 0%, ${p.b} 100%)`,
      ...style,
    }}>
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: 0.28, mixBlendMode: "overlay" }}>
        <defs>
          <pattern id={`mp${uid}`} width="2.5" height="100" patternUnits="userSpaceOnUse" patternTransform="rotate(12)">
            <rect width="0.8" height="100" fill="rgba(255,255,255,0.5)" />
          </pattern>
        </defs>
        <rect width="100" height="100" fill={`url(#mp${uid})`} />
      </svg>
      {label !== null && (
        <div style={{
          position: "absolute", bottom: 10, left: 12,
          fontFamily: '"JetBrains Mono", ui-monospace, monospace',
          fontSize: 9, letterSpacing: 1.6, textTransform: "uppercase",
          color: p.t, opacity: 0.82,
        }}>{caption}{label ? ` · ${label}` : ""}</div>
      )}
      {children}
    </div>
  );
}
