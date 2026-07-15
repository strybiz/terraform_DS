# Terraform Design System

**v1.0 · Editorial / Architectural / Paper-warm**

Single source of truth for all Terraform brand surfaces — website, B2B brochure, sales deck, social templates, partner kits.

> Камінь, переосмислений.

Terraform is a Ukrainian manufacturer of SPC (Stone Polymer Composite) panels in the premium / architectural segment. The brand voice is confident, quiet, precise. **It does not shout.**

## Sources

- **Codebase (mounted):** `design-system 2/` — `tokens.css`, `components.jsx`, `README.md`, `_examples/tokens-preview.html`. Read-only via the host's File System Access API.
- **Upload:** `uploads/Terraform DS.zip` (was supposed to mirror the codebase; was not retrievable in this session).
- **No Figma file** was provided. All visual decisions are derived from the tokens + components in the codebase.

---

## ✶ Index

```
.
├── README.md                   ← this file
├── SKILL.md                    ← agent skill manifest (cross-compatible)
├── tokens.css                  ← raw CSS variables
├── colors_and_type.css         ← semantic aliases (h1, .eyebrow, --bg, …)
├── components.jsx              ← MatPlate, UkraineMap, BeforeAfter
├── preview/                    ← specimen cards (registered to Design System tab)
└── ui_kits/
    └── website/                ← marketing site recreation
        ├── index.html
        ├── Components.jsx
        └── README.md
```

---

## ✶ CONTENT FUNDAMENTALS

**Language.** Primarily Ukrainian (UA), with EN as a secondary caption layer. Technical metadata (article numbers, dimensions, coordinates) stays Latin/numeric.

**Tone.** Confident, quiet, precise. *Editorial,* not e-commerce. Sentences are short. Specs are dense and precise. Never sells; describes.

**Casing.** Mostly sentence case. ALL CAPS only on mono labels (eyebrows, captions, article numbers) with 1.6–2 px tracking. Never on display.

**Voice (We / You).** "Ми" (we) for the studio voice in manifestos. "Ви" (you, formal plural) when addressing partners. Never "ти".

**Italic = emotion.** Italic Fraunces is reserved for the *one* emotional word in a phrase ("переосмислений", "надовго", "залишаються") and is always tinted in `--tf-accent`. Never italic in body sans.

**No emoji.** None. The mono dot `◆` is the only ornament; used as a numbered eyebrow prefix (`◆ 01 / Колекція`).

**Examples**

> ◆ 01 / Колекція 2026
> Камінь, *переосмислений*.
> SPC-панелі архітектурної якості. Зроблено в Україні. Створено для тих, хто будує надовго.

> ART. SPC-T240 · 1240 × 620 × 4 mm · AC5 / 33

---

## ✶ VISUAL FOUNDATIONS

**Color.** Warm paper palette — `paper #fbf8f1`, `cream #f1ebde`, `deep #e9e1cf`, `blush #efe2d5`. Ink in three values (`#1f1b15` / `#463c30` / `#928776`). One accent: terracotta `#c67a52`. Lighter accent `#e6b99a` only on the inverted ink surface. **Rule: one accent per screen.** Never blend accent into ink-soft. Italic Fraunces is always accent, never ink.

**Type.** Three families:
- **Display** — Fraunces, weight 300 (light) and italic 400. Never 600+.
- **Sans** — Inter Tight, weights 300 / 400 / 500. Body, forms, navigation.
- **Mono** — JetBrains Mono, 400 / 500. Eyebrows, captions, article numbers, coordinates.

Tracking: display sits at −2 px; eyebrows and mono labels at +2 px. The weight is in the size and the italic, never in heaviness.

**Spacing.** A nine-step scale (`4 → 140 px`). Sections breathe at 140 px top/bottom (or 80 px for denser layouts). The grid maxes at `1300 px` with `48 px` side padding.

**Backgrounds.** Solid paper-warm surfaces. **No gradients beyond the material plates.** No textures, no patterns, no full-bleed photography in the system itself (real product photos are slotted in by editorial). The only "texture" is the subtle diagonal hatch inside `MatPlate` swatches.

**Borders.** `1 px solid rgba(31,27,21,0.12)` everywhere. Hairline. Never bold. Never dashed (except sparingly inside the Ukraine map for connection lines).

**Corners.** Sharp by default (`--tf-radius-none: 0`). Form inputs get `2 px`. Pills `999 px` for badges only. **No rounded cards.**

**Shadows.** Three soft elevations (`sm`, `md`, `lg`) but used sparingly — borders and whitespace do most of the lifting.

**Animation.** Standard cubic-bezier `(0.4, 0, 0.2, 1)`, durations 150 / 250 / 500 ms. Anims are quiet: opacity fades, link underlines, slow expansion of map pulses. **No bounces. No springy overshoot.** The `UkraineMap` city pulses are 2.4 s with subtle radius animation — that's the most movement allowed.

**Hover.** Underlines appear/strengthen in accent. Buttons swap ink → accent. No scale, no shadow growth, no glow.

**Press.** Subtle: opacity drop or background shift. No shrink.

**Transparency / blur.** Used only for line tokens (12 % / 25 % / 15 % alpha). No backdrop-filter blurs, no glass cards.

**Imagery vibe.** Warm-tinted, matte, architectural. Stone, concrete, oak, slate. No oversaturation. The brand assumes professional product photography sits in slots — the system never substitutes with stock.

**Layout rules.** Editorial grid; long horizontal rules; mono labels in corners; numerical eyebrows; section headers with eyebrow → display → lead. Cards align to the grid with hairline borders, no shadows, no rounding.

---

## ✶ ICONOGRAPHY

The codebase ships **no icon library**. The only graphic primitives present are:
- the mono diamond `◆` used as an eyebrow prefix
- arrow glyphs `→ ↗` rendered in JetBrains Mono
- the simplified Ukraine outline path inside `components.jsx`
- the `MatPlate` diagonal hatch SVG pattern

**Approach.** Where icons are needed, the system prefers a **monoline 1.25 px stroke set** at 24 px box, square caps, ink-coloured, never filled, never gradient. A reference set is included at `preview/icons.html`.

**Substitution.** When real icons are required and not available in the codebase, use **Lucide** (`https://unpkg.com/lucide@latest`) — it matches the stroke weight and editorial restraint. *Flagged: Lucide is a substitute; the brand has no canonical icon set yet.*

**No emoji. No unicode pictographs.** Only the typographic `◆` and the mono arrow.

---

## ✶ Logo

The logomark is an `N` monogram drawn as a concentric ribbon — a stack of bracketed inset lines tucked into a banner-cut footer. It reads as a doorway, an arch, and the letter form simultaneously, mirroring the architectural / SPC story.

Four canonical variants live in `assets/`:

| File | Use |
|---|---|
| `logomark-sharp.png` | Default — transparent, ink-tinted, on paper / cream / blush |
| `logomark-sharp-on-dark.png` | Default — transparent, paper-tinted, on ink |
| `logomark-rounded.png` | Soft contexts — transparent, on light bg |
| `logomark-rounded-on-dark.png` | Soft contexts — transparent, on dark bg |

Original opaque source files are kept as `*-light.png` / `*-dark.png` if needed.

**Lockup.** Horizontal: mark + 14 px gap + Fraunces 300 wordmark with italic accent period. Mark height matches wordmark cap-height. Stacked lockups (mark above wordmark) are allowed but never the other way around.

**Don'ts.** Do not recolour the mark in accent. Do not place over photography without a paper-toned plate behind it. Do not reduce below 24 px height.

---

## ✶ Fonts

All three families are loaded as follows:

- **Fraunces** — local variable font files in `fonts/` (uploaded brand-licensed copies)
  - `Fraunces-VariableFont_SOFT_WONK_opsz_wght.ttf` (upright, 100–900)
  - `Fraunces-Italic-VariableFont_SOFT_WONK_opsz_wght.ttf` (italic, 100–900)
- **Inter Tight** — local variable font files in `fonts/` (uploaded brand-licensed copies)
  - `InterTight-VariableFont_wght.ttf` (upright, 100–900)
  - `InterTight-Italic-VariableFont_wght.ttf` (italic, 100–900)
- **JetBrains Mono** — local variable font files in `fonts/` (uploaded brand-licensed copies)
  - `JetBrainsMono-VariableFont_wght.ttf` (upright, 100–900)
  - `JetBrainsMono-Italic-VariableFont_wght.ttf` (italic, 100–900)

`colors_and_type.css` wires the `@font-face` rules for all three families. No external font requests — just include that one stylesheet in any artefact.

---

## ✶ Versioning

When changing a token, bump the major version in the filename: `tokens-v2.css`. Old artefacts continue to reference `tokens.css` and won't break. Same for `colors_and_type.css`.

---

## ✶ Using this in a new artefact

1. Link the Google Fonts stylesheet (above).
2. `<link rel="stylesheet" href="colors_and_type.css">` (this auto-imports `tokens.css`).
3. Optionally `<script type="text/babel" src="components.jsx">` for `MatPlate` / `UkraineMap` / `BeforeAfter`.
4. Reference values via `var(--tf-paper)` etc. **Never hardcode hex or font names.**
