---
name: tastekit-color
description: Use when choosing colours, a palette, theme tokens or light/dark mode for any UI, or when a design's colours look generic (purple/indigo gradients, Tailwind blue, pure grey neutrals). Builds a primary + secondary + neutral shade system (50–950, like `text-primary-500`) in OKLCH from a brand colour or one of 22 researched colour moods; one brand colour change re-themes every shade.
---

# TasteKit Colour

Generic AI colour is easy to spot: an indigo/purple gradient, `bg-blue-600` buttons, pure white with Tailwind slate greys. Designed colour has a point of view, one accent used with restraint, and neutrals tinted toward that accent so the page feels of one piece.

## How to build a palette
1. **Generate it.** Use MCP `get_color_palette`, or `node ../tastekit-design/engine/cli.js palette --product "…" --vibe "…" [--brand "#hex #hex"] [--mood id] [--variant N]`.
   - With a brand colour, it becomes `--primary` (a second hex becomes `--secondary`) and the neutral greys are tinted toward its hue.
   - Without one, a mood is picked from the vibe and niche (seeded per brand).
   - Every text pair is WCAG-checked: text and muted ≥ 4.5:1, accent text ≥ 4.5:1.
2. **Paste the colour CSS as-is.** It holds:
   - the source colours `--primary`, `--secondary`, `--neutral-tint`;
   - three shade scales `--primary-50…950`, `--secondary-50…950`, `--neutral-50…950` (hex fallback, then derived live from the source with `oklch(from var(--primary) …)` inside `@supports`);
   - semantic tokens (`--bg`, `--text`, `--accent`…) that point at shade steps, re-pointed for dark mode.
   Style only with the semantic tokens or the shades (`var(--primary-100)`, Tailwind `bg-primary-100`, `text-neutral-600`). Never raw hex. Changing `--primary` re-themes the whole site; if the new colour is much lighter/darker, re-run the palette so contrast stays checked.
3. **Follow the mood's strategy:**
   - **ink-only**: hierarchy from type and space. Colour is almost absent.
   - **single-accent**: the accent has ONE job (primary action, OR tags, OR stat units). Never a highlighted word in a headline.
   - **two-tone**: `--accent` for actions, `--highlight` for one recurring detail.
   - **colour-block**: the accent is used as big fills (a full-bleed section, a sticker, a highlighter behind a word). Text on top uses `--accent-text`; accent-coloured text uses `--accent-ink`.
4. **Follow the colour system.** The tool also returns a *Colour system* measured from 30 Webflow templates. It says how much of the page the accent may cover (0–5% one-job, big blocks, one hue ramp, no hue at all, or a full-bleed flood) and where it goes. See [references/color-systems.md](references/color-systems.md).
5. **Check the niche playbook's colour notes.** For example, clinics avoid alarm-red, and luxury avoids saturated primaries.

## Rules
- One accent with one job, covering 0–5% of the page (unless the system is blocks, ramp or flood). Highlight colour at most once per screen.
- Muted text is the text colour at 60–80% opacity. Neutrals are tinted toward the hue (olive ink, navy ink, brown ramp), never default greys.
- Separate sections with hairlines and close tones, not alternating beige/white stripes. Use at most ONE inverted band.
- No purple-to-blue gradients, no gradient text, no raw Tailwind palette classes.
- Dark mode is its own palette, not an inverted light one. The accent is usually lighter and less saturated in dark mode.
- Photos and illustration should share the palette's temperature (warm moods get warm-graded imagery).

See [references/moods.md](references/moods.md) for every mood with sample tokens, and [references/color-systems.md](references/color-systems.md) for how real templates distribute colour.
