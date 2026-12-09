---
name: tastekit-typography
description: Use when choosing fonts or type styling for any UI, when the user says the typography looks generic/AI-made, or when replacing Inter, Roboto, Poppins, Montserrat, Manrope, DM Sans, Space Grotesk, Playfair Display, Cormorant Garamond or other AI-default fonts. Picks distinctive free fonts (Google Fonts, Fontshare, OFL) from a verified library with pairings, measured type systems (headline sizes, weights, tracking, copy shape) from 30 professional Webflow templates, and the rule that kills the 'one italic word' AI headline.
---

# TasteKit Typography

Typography is the #1 reason UI looks AI-generated. Every AI tool reaches for the same ~15 fonts, so the result looks generated even when the layout is good. This skill picks type the way a designer would: based on the brand's personality and niche, using fonts that are free, verified to load, and not overused.

## How to pick
1. **Get a recommendation.** Prefer the tool: MCP `get_typography`, or `node ../tastekit-design/engine/cli.js typography --product "…" --vibe "…" [--brand "…"] [--variant N]`. The choice is seeded by the brand, so it is stable for this brand and different for the next one. `variant` re-rolls it.
2. **Or choose by hand** from `references/pairings/<niche>.md` (index: [references/pairings.md](references/pairings.md)):
   - Filter by niche (`bestFor`) and personality.
   - Reject any pairing that uses a font from the overused list below, unless it is the user's brand font.
   - Prefer fonts marked overuse **low**.
   - Check that the weights you need exist in [references/fonts.md](references/fonts.md).
3. **Set the type.** Use the pairing's display weight, tracking, case and body size/line-height. Choose a scale ratio from [references/rules.md](references/rules.md): calm brands ≈1.2–1.25, editorial ≈1.333, loud ≈1.5+.
4. **Apply the type system.** The tool returns a measured *Type system* (h1/h2/body sizes, weights, tracking, case, headline-copy rule), a *Section label system* and ONE *Emphasis device*. Use them exactly. By hand: choose one of each from [references/type-systems.md](references/type-systems.md), which comes from 30 professional Webflow templates.
5. **Load correctly.**
   - Google: one `css2` link with only the weights you use, plus `display=swap` and preconnect.
   - Fontshare: `api.fontshare.com/v2/css?f[]=slug@400,500&display=swap`.
   - Next.js: `next/font`.

## Hard rules
- **Never style one word differently inside a headline** (serif-italic word, coloured word, highlighted word). 0 of 30 professional templates do it, and it is the #1 AI tell. Emphasis goes on a whole line (a second line in italic, on its own line), a whole clause, a brand name split into two tones, or an attached object (number, image, index). `audit_ui` flags it (`accent-word-headline`).
- Headline copy follows the system: a 1–3 word name/label, or a full sentence ending in a full stop. Not a 4–6 word slogan on every section.
- Display type defaults to regular/light weight. Bold display only when the system says so.
- Never use these AI-default fonts unless they are the user's brand fonts: see "Overused" in [references/rules.md](references/rules.md).
- Use at most 2 families, plus 1 optional mono/label face. Use real weights only (no faux bold).
- Hero headline: fluid `clamp()` size from the system, tight leading (0.85–1.1). Tracking tightens with size (≈ −0.05em at 100px+); serifs and condensed caps stay ≥ −0.01em.
- Section labels come from the label system (mono / brackets / numbers / ruled / side column / chips). Avoid letter-spaced tiny-caps eyebrows on every section.
- Body: 16–19px, line-height 1.5–1.75, measure 45–75ch.
- Prices and data use tabular numerals (`font-variant-numeric: tabular-nums`).
- If the brand's language needs Urdu/Arabic/Devanagari, pick from the `script-support` fonts.

## Files
- [references/fonts.md](references/fonts.md): index of the font library. It links one file per category (`references/fonts/serif.md`, `sans.md`, `display.md`, `mono.md`, `script.md`) with each font's classification, personality, weights, overuse level, setting notes and load URL. Open only the category you need.
- [references/pairings.md](references/pairings.md): index of pairings. It links one file per niche (`references/pairings/<niche>.md`) with exact settings.
- [references/type-systems.md](references/type-systems.md): headline systems, label systems and emphasis devices measured from 30 Webflow templates, plus the findings and anti-slop rules.
- [references/rules.md](references/rules.md): overused fonts and replacements, principles, scales, extra treatments.
- Raw per-template measurements: `../tastekit-design/references/templates.md`.
