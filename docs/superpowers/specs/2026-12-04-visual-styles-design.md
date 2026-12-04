# Visual styles layer (phase 3, step 2)

## Why
Some users want a recognisable visual flavour (glass, bento, neubrutalism…) rather than a sleek professional
look. These styles are **optional**: a minimal site like GoofyJin gets none, while a RingSix-type site may get one.
Approved by Ubaid on 2026-12-04.

## Scope
There are 11 styles, researched in `research/styles/` (real sites with verified CSS, plus colour usage in
primary/secondary/neutral shades): glassmorphism, liquid-glass, aurora-ui, minimalism, neumorphism, claymorphism,
neubrutalism, bento-grid, skeuomorphism, flat-design, material-design.

## Design
- **Data:** `scripts/import-research.mjs` validates `research/styles/*.json` and writes `library/styles/styles.json`.
  The build generates the skill references from the library, the same way as the other layers.
- **When a style applies.** It is never automatic from vague vibe words:
  - **Asked.** The brief's new `style` field names one ("glassmorphism", "bento"…, or "none"). Or the product,
    vibe or references text uses an explicit style name ("glassmorphism", "bento grid", "neo-brutalist",
    "claymorphism", "liquid glass", "material 3"…). Generic words like clean, bold, minimal or glossy never trigger
    a style.
  - **Suggested.** Otherwise `recommend_directions` lists up to two optional styles that fit the niche and vibe,
    with "none" first when the brand reads minimal, editorial or luxury. The user decides.
- **Interview:** a round-2 question: "Any visual style you want? … or none / you decide".
- **Intensity:**
  - Accent by default for glass, liquid glass, neumorphism, claymorphism and skeuomorphism (shipped sites use them
    on a few elements only). Full for the rest.
  - "Full", "whole page" or "everywhere" in the style answer forces full.
- **Spec: a "Visual style" section** with these parts:
  - the summary and intensity;
  - tokens and CSS (shade-based);
  - which components get the style, and which must not;
  - colour usage in light and dark mode;
  - typography and motion notes;
  - accessibility and performance;
  - the sloppy AI version to avoid;
  - clashes.

  The style overrides the direction's shape and shadow where they conflict.
- **Colour tie-in:** for aurora, glass and liquid glass, if primary and secondary are more than 90° apart in hue,
  the spec says to keep secondary to a small accent in the background fields.
- **Tools:**
  - New MCP tool `get_visual_style`: no args lists the styles; an `id` returns the full style; a brief returns
    suggestions.
  - New CLI command `style`.
  - New skill `tastekit-styles`; the orchestrator skill mentions the layer.
- **Non-goals:** no new lint rules, and no change to directions.
