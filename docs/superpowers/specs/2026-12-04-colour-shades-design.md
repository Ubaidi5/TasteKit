# Colour shades + audit as lint (phase 3, step 1)

## Why
Ubaid wants colour to work like a design system: one **primary** and one **secondary** brand colour, each with a
shade scale (`primary-50 … primary-950`), used as `text-primary-500`, `bg-primary-100` and so on. A user who later
changes one brand colour should see the whole site re-theme through its shades.
The audit passes pages that still look about 50% AI, so for now it becomes a lint: it lists issues and makes no
pass/quality claim.

## Goals
- Three scales per brand: `primary`, `secondary`, `neutral` (the neutral scale is tinted), with 11 steps each
  (50, 100, 200 … 900, 950).
- One source variable per scale: `--primary`, `--secondary`, `--neutral-tint`. Every step is derived from it in
  CSS, so changing the source re-themes the site.
- The semantic tokens stay (`--bg --surface --text --muted --border --accent --accent-text --highlight --accent-ink`),
  but they now point at shade steps (`--bg: var(--neutral-100)`), and dark mode only re-points them.
- WCAG checks still hold for every text pair (the existing unit test keeps passing).
- Tailwind mapping exposes the scales, so `text-primary-500` and `bg-primary-100/50` work.

## Non-goals
- No visual-style effects (that is step 2). No change to the moods themselves.
- No audit bot and no new audit rules.

## Approaches considered
1. **Precomputed hex per step.** Simple, but changing the brand later means regenerating 33 values. That fails the
   main goal.
2. **`color-mix()` toward white/black.** It follows `--primary`, but it can't hit target lightness, and dark steps
   go grey.
3. **Chosen: relative colour syntax** `oklch(from var(--primary) L calc(c*k) h)`. It gives exact lightness per
   step, keeps the hue, and follows the source variable. Precomputed hex values are emitted first as the fallback,
   and the derived values override them inside `@supports (color: oklch(from red l c h))`.

## Design
- **Steps (primary/secondary)** have target OKLCH lightness 50 .975 · 100 .95 · 200 .90 · 300 .83 · 400 .74 ·
  500 .65 · 600 .56 · 700 .47 · 800 .39 · 900 .31 · 950 .22. Chroma is the base chroma × a bell-curve factor
  (low at the ends).
- **Anchor**: the brand hex sits exactly on the step with the nearest lightness (in CSS, that step is
  `var(--primary)`). The scale stays monotonic.
- **Neutral** has its own lightness curve (50 .985 · 100 .962 … 900 .205 · 950 .15) and a small absolute chroma
  taken from the mood, with the hue taken from `--neutral-tint`. When the user gives a brand colour,
  `--neutral-tint: var(--primary)`, so the greys follow the brand too.
- **Secondary** = brand hex #2, else the mood's highlight hue, else an analogous hue (h+30, lower chroma).
- **Roles** are chosen by searching steps until contrast is met:
  - Light: bg n-100, surface n-50, text n-900, muted = the first of n-600/700/800 at ≥4.6, border n-200.
  - Dark: bg n-950, surface n-900, text n-100, muted = the first of n-400/300/200 at ≥4.6, border n-800.
  - Accent: in light mode, the anchor if it reaches 3:1, otherwise a darker step. In dark mode, the first step at
    or lighter than the anchor that reaches 4.5:1.
  - Highlight comes from the secondary scale and reaches 4.5:1.
  - `accentText` stays white, the neutral ink, or black.
- `PaletteResult` gains `scales` and `roles`. The hex `light`/`dark` palettes are resolved from the roles, so the
  existing code and tests keep working. The "no hue" colour system re-points the roles as well.
- **Spec / palette report** print the source variables, the scales (fallback + `@supports`), the role tokens, and a
  usage note: "change `--primary` to re-theme; if the new colour is much lighter or darker, re-run the palette".
  The Tailwind block adds the `primary/secondary/neutral` scales.
- **Audit → lint**: drop the 0–100 score and the "Good" verdict. The output becomes a list of findings, and it says
  plainly that a clean lint doesn't mean the page looks good. The CLI exit code stays 2 on errors. The skills and
  tool texts no longer present it as a gate, and the e2e tests assert on rules instead of scores.
