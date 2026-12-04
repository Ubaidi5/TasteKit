# Calibrate shape, components, elevation and responsive rules from the DESIGN.md study set

## Why
The spec gives every brand fonts, a colour system and section patterns, but the small mechanics are still left to
the model:

- **Shape.** Shape is one `--radius` plus a sentence ("6–10px"). Buttons, inputs, cards and images end up with
  whatever radius the model reaches for.
- **Controls.** Button and input sizes aren't specified, so heights drift between 32px and 56px on one page.
- **Elevation.** Elevation is a sentence. The model falls back to `shadow-lg` cards.
- **Responsive.** The spec says "check 375px and 1440px" and nothing else. Nav collapse, grid collapse, touch
  targets and section spacing on mobile are improvised.
- **Mobile type.** h1 line-height and tracking are fixed across a `clamp()`. A `0.9` line-height that works at
  96px makes a 40px mobile headline collide.

`research/design-md/` now holds measurements from 82 real sites (MIT files of VoltAgent/awesome-design-md). This
plan turns those distributions into defaults. Each brand still gets its own values: the direction's own words win,
and the data fills in only what the direction leaves open.

## Data used (research/design-md/systems.json)
| Area | Measured |
|---|---|
| Elevation | hairline 55%, shadows on overlays only 31%, flat fills 12%, shadowed cards 2% |
| Buttons | pill 42%, rounded 39%, near-square 13%, square 7% (pill leads fintech/AI/media/retail; rounded leads dev tools/SaaS); height median 40px (p25 38, p75 48); padding-x 16–24px |
| Inputs / touch | input height median 44px; touch target median 44px |
| Radius | pill buttons with rounded cards 43%, cards rounder than buttons 36%; card radius median 12px (8–16) |
| Spacing | 4px base (82%); section step median 96px (p25 64) |
| Breakpoints | 1024 (89%), 768 (82%), 1280 (66%), 1440 (61%) |
| Size curve | line-height 24px 1.25 → 32–47px 1.2 → 48–63px 1.1 → 64–79px 1.05 → 80–111px 1.0 → 112px+ 0.9 |
| Heading weights | 55% of sites use one heading weight, 83% use two or fewer |

## Design

### 1. Library import
`import-research.mjs` reads `research/design-md/systems.json` and writes `library/calibration/design-md.json`:
- findings;
- size curves;
- shape, components, spacing, elevation and responsive summaries;
- per-category shares.

Share strings such as `"51% (38)"` become fractions, so the engine can weight picks. The per-site file
(`sites.json`) stays in research. `library()` exposes it as `calibration`.

### 2. UI system (new `src/lib/ui-system.ts`, part of the DNA)
`pickUiSystem({ direction, nicheId, styleId, rand })` returns:

- **Button shape and radius roles** (`button`, `input`, `card`, `image`, `pill`).
  - Read from the direction's `shape.radius` first:
    - `999px … buttons` → pill;
    - `0` or "sharp" → square;
    - 4px or less → near-square;
    - a range sets button = low end, card = high end.
  - With no direction, pick weighted by the category shares for the niche (fall back to overall shares).
  - Card radius is rounder than the button unless the direction says otherwise.
- **Control sizes.**
  - Tech niches (saas, ai-product, developer-tool, fintech): sm 36 / md 40 / lg 48, input 44.
  - Every other niche: sm 36 / md 44 / lg 48, input 48.
  - Padding-x is 16/20/24. Touch minimum is 44.
- **Spacing.** 4px base; section step 96 by default.
  - 128 for airy, editorial or luxury directions.
  - 64–80 for dense, data or terminal directions.
  - Mobile uses about 60% of desktop, rounded to 8.
- **Elevation strategy**, from the direction's `shape.shadow`:
  - "none" plus hairline borders → hairline;
  - "none" → flat fill;
  - soft shadows → soft, but only for overlays and at most one hero element;
  - anything else (hard offset, glow, paper, vignette) → the direction's own signature.
  - With no direction: a weighted pick of hairline, overlays-only or flat fill.
  - Every strategy gets one overlay shadow token for menus, modals and toasts.
- **Size curve.** `lineHeightFor(px)` and `trackingFor(px)`, interpolated from the medians.
- **Responsive plan.**
  - Tailwind v4 default breakpoints (sm 640, md 768, lg 1024, xl 1280, 2xl 1536); design canvas 375 and 1440.
  - Grids go 3 → 2 at md and 1 below.
  - The nav collapses to a menu below lg, and the primary CTA stays in the bar.
  - Rows that don't fit (logos, tabs, product rows, pricing tables) become snap-scroll rows.
  - Every control is at least 44px.
  - Section spacing follows the mobile value.

A visual style (neubrutalism, glass…) still wins on shape, as `styles.ts` already says. The UI system then only
supplies sizes, spacing and the responsive plan.

### 3. Spec
- **Tokens.**
  - Add `--radius-button`, `--radius-input`, `--radius-card`, `--radius-image` and `--radius-pill`.
  - Add `--control-sm/md/lg`, `--control-px`, `--input-h`, `--touch-min`, `--space-section`,
    `--space-section-sm` and `--shadow-overlay`.
  - `--radius` stays for compatibility.
- **Tailwind.**
  - Add a Tailwind v4 `@theme` block with literal values. It gives utilities such as `rounded-card`,
    `rounded-button`, `h-control-md`, `py-section` and `shadow-overlay`.
  - The v3 config map gets the same names.
- **"Shape & components"** replaces "Shape". It covers:
  - the button shape;
  - the radius per role;
  - control sizes;
  - the elevation strategy and its rules, with the measured shares as the reason;
  - the direction's own notes.
- **New "Responsive" section**, with the plan above.
- **Typography.**
  - Add the size-curve line.
  - When the h1 `clamp()` minimum is under 48px and the system's line-height is tighter than the curve at that
    size, `systemCss` adds a mobile rule (`@media (max-width: 767px)`) that sets line-height and tracking from
    the curve. Caps systems are skipped: they have no descenders.
- **"Before you show the result"** now checks 375, 768, 1024 and 1440px.

### 4. Audit (notes and warnings, never gates)
| Rule | Fires when | Severity |
|---|---|---|
| `small-touch-target` | buttons or links sized `h-6`…`h-9` / `size-6`…`size-9`, or CSS `height` under 40px on button selectors | info (warning at 3+) |
| `heading-weight-sprawl` | 3+ distinct font weights across h1–h3 | info |
| `radius-sprawl` | more than 5 distinct radius values (rounded-* classes or border-radius px), full/none excluded | info |
| `loose-display-leading` | an h1 rule with font-size ≥ 48px and line-height ≥ 1.3, or h1 with `text-5xl`+ and `leading-normal/relaxed/loose` | info |

### 5. Skills
`build-skills.mjs` writes `tastekit-layout/references/components-and-responsive.md` from the calibration:
findings, the size curve, control sizes, radius relationships, elevation shares and breakpoints.
`tastekit-design/SKILL.md` points to it, and its check step lists the four widths.

### 6. Tests (`scripts/unit.mjs`)
- **Library:** calibration loads with size curves and numeric shares.
- **`pickUiSystem`:**
  - Pill, square and near-square are read from direction text.
  - Results are deterministic per seed.
  - Every direction gets md ≥ 40 and touch ≥ 44.
  - The size curve is monotonic.
- **Spec:** contains "Responsive", `--radius-button` and `@theme`. The mobile leading rule appears for a tight
  h1 system and not for caps systems.
- **Audit:** each new rule has a positive and a negative case.

## Out of scope
- getdesign.md-licensed (Pro) files: not used. This repo is public, and their licence forbids datasets, public
  repos and generators.
- A DESIGN.md export tool. That is a separate, later step.
- Changing the Webflow type systems or colour logic. Calibration adds to them; it doesn't replace them.

## Build and verify
`npm test` runs `tsc`, the skills build, the unit tests and e2e. Per the user's preference, ask before running the
build. Until then, type-check with `tsc --noEmit`.
