---
name: tastekit-styles
description: Use when the user asks for a named visual style or effect: glassmorphism / frosted glass, Apple liquid glass, aurora or mesh-gradient glow, neumorphism / soft UI, claymorphism, neubrutalism / neo-brutalist, bento grid, skeuomorphism, flat design, Material 3, minimalism. Gives a researched recipe built on the primary/secondary/neutral shade variables, colour usage, which components get it, and the AI-slop version to avoid. These styles are optional; most brands need none.
---

# TasteKit Visual Styles

Eleven visual styles, researched from real sites with verified CSS (Apple, Raycast, Arc, Linear, Stripe, Gumroad, GOV.UK, NHS, Material source and others). Each recipe is written with TasteKit's shade variables (`--primary-50…950`, `--secondary-…`, `--neutral-…`), so it follows the brand colours.

## When to use one
- **Only when the user wants it.** Either they name a style, or they pick one you suggested. Never add glass, clay or brutalism because the vibe says "modern" or "bold".
- **"None" is often the right answer.** A minimal, editorial or luxury brand (a calm café, an architecture studio) reads best without an effect. A loud, techy or playful brand may want one.
- Not every site has to look sleek and professional. If the user wants a brutalist or clay site, build it well.

## How
1. Get the recipe: MCP `get_visual_style` with `id`, or `node ../tastekit-design/engine/cli.js style <id>`. For suggestions, use `get_visual_style` with `product` + `vibe` (`style --product … --vibe …`).
   Inside a full build, pass `style` to `get_design_spec` and the spec gets a **Visual style** section.
2. **Respect the intensity.**
   - Glass, liquid glass, neumorphism, clay and skeuomorphism are **accent** styles: real sites use them on 1–3 elements (the nav, one hero object, one CTA).
   - Bento, flat, neubrutalism, Material and aurora can carry the whole page.
3. Paste the recipe after the colour tokens. The style wins on shape, shadow and surfaces. Fonts, colour and layout still come from the spec.
4. Read the style's **AI-slop version** list before you finish, and make sure you didn't build it.

## Cross-style rules (from the research)
- **Know where saturation lives.**
  - Glass, liquid glass and aurora: behind the UI (blobs, photos, glow); the panels stay neutral.
  - Bento: one brand tile and 1–2 tinted tiles.
  - Flat and brutalism: big solid fields.
  - Clay and skeuomorphism: in the objects you touch.
  - Neumorphism: only on the active state and the main CTA.
- **Real glass is mostly opaque.** Light glass is `--neutral-50` at 72–92% with `saturate(150–180%) blur(…)`. The 10–25% Dribbble glass fails with real content. Never put brand-coloured text on glass.
- **Shadows and edges are darker shades of the element's own hue,** never `rgba(0,0,0,.25)`. A flat button lip is two steps darker than its fill (600 → 800); a clay shadow is `--primary-700` at about 30%.
- **The most reusable colour move:** a tinted panel with dark text of the same hue (`X-50/100` background with `X-900/950` text), inverted in dark mode.
- **If primary and secondary are more than 90° apart in hue,** keep secondary to one small field in aurora and glass backgrounds, or they turn to mud.
- **Dark mode changes the recipe,** not just the colours: brutalist borders soften, glows drop to 3–8% opacity, and Material's dark surface is a tinted near-black.
- **Add focus rings yourself.** Shadow-based styles (neumorphism, clay) can't show focus on their own. Honour `prefers-reduced-transparency` with an opaque fallback.

See [references/index.md](references/index.md) for every style with fit, default intensity and triggers. Each style has its own file with the full recipe and references.
