---
name: terraform-design
description: Use this skill to generate well-branded interfaces and assets for Terraform (Ukrainian SPC-panel manufacturer, editorial / architectural aesthetic), either for production or throwaway prototypes/mocks/etc. Contains essential design guidelines, colors, type, fonts, assets, and UI kit components for prototyping.
user-invocable: true
---

Read the README.md file within this skill, and explore the other available files. Key files:

- `tokens.css` — raw CSS variables (single source of truth for colour, type, spacing)
- `colors_and_type.css` — semantic aliases (`--bg`, `--fg-1`, `h1`, `.eyebrow`, …)
- `components.jsx` — `MatPlate`, `UkraineMap`, `BeforeAfter` (window-scoped)
- `ui_kits/website/` — full marketing site recreation
- `preview/` — small specimen cards per token cluster

If creating visual artifacts (slides, mocks, throwaway prototypes, etc), copy `tokens.css` + `colors_and_type.css` and use the Fraunces / Inter Tight / JetBrains Mono Google Font import. Always reference values via `var(--tf-*)`. Never hardcode hex.

If working on production code, read the rules in README.md to become an expert in designing with this brand: paper-warm surfaces, single terracotta accent, sharp corners, hairline rules, italic Fraunces only on emotional accents, mono for technical metadata.

If the user invokes this skill without any other guidance, ask them what they want to build or design, ask some questions, and act as an expert designer who outputs HTML artifacts _or_ production code, depending on the need.
