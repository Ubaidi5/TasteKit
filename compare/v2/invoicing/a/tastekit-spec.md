## What TasteKit decided
Niche: **SaaS (B2B / B2C software products)** (research playbook applied; wrong? pass `niche` with the right id).

| Layer | Decision | Why |
|---|---|---|
| vibe | confident, clean, precise | one of the feels that work for saas (b2b / b2c software products) sites, chosen for this brand (re-roll for another) |
| audience | Visitors are evaluating whether the product fits their workflow in under a minute: they want to SEE the real product UI, understand who it is for, check pricing and integrations, and start a trial or book a demo. | from the niche research |
| goal | Sign up | what converts in this niche: Seeing the real product UI quickly (no offer assumed: the brief names none, so the button asks for the step itself, not "start a free trial") |
| pageType | Landing page | fits what this kind of business needs |
| motion | expressive | noticeable motion with 1–2 signature moments, never on every section |
| theme | you decide | the direction's own default |
| style | none | most brands read best without a visual effect |
| direction | Monochrome Ink (monochrome-ink) | proven in this niche (saas); matches the feel you asked for: clean, confident |

Don't ask the user to confirm these before building: build, then show the page and this table. They can change any line in one sentence ("darker", "less motion", "more playful") or ask for another take (`variant: 1, 2…`). The runner-up direction is **Bento Showcase** (`bento-grid`).

---

# Design spec — Monochrome Ink × SaaS (B2B / B2C software products)
> Black, white and one sharp colour. High contrast, zero decoration.
> Feeling to aim for: A bold manifesto poster.
> Design DNA #1kuljbt: fonts, colour mood and section patterns were chosen for THIS brand (seeded by product + brand), so another saas (b2b / b2c software products) gets a different combination. Pass `variant: 1, 2…` to re-roll.

## Niche: SaaS (B2B / B2C software products)
Visitors are evaluating whether the product fits their workflow in under a minute: they want to SEE the real product UI, understand who it is for, check pricing and integrations, and start a trial or book a demo. B2B buyers also scan for social proof, security and changelog/velocity signals.
- Must have: hero with real product screenshot or live UI, what-it-does in one sentence for a named audience, feature blocks each with a product visual, social proof (customer logos or quotes with name+role), pricing or 'talk to sales' path, closing CTA, security/integrations or changelog signal
- Niche components: command palette demo; changelog list; pricing table with monthly/annual toggle; logo strip; testimonial cards with role; integrations grid
- What converts: Seeing the real product UI quickly; Clear pricing or an honest 'contact sales' path; Free trial/start without card as primary, demo as secondary; Changelog and docs signals trust

Build ONLY from this spec. When something isn't covered, decide in the spirit of the direction, not from habit.

## Brief
- **Product:** Invoicing and expense app for small creative agencies
- **Audience:** Visitors are evaluating whether the product fits their workflow in under a minute: they want to SEE the real product UI, understand who it is for, check pricing and integrations, and start a trial or book a demo.
- **Goal:** Sign up
- **Feel:** confident, clean, precise
- **Theme:** light · **Motion:** expressive · **Stack:** single HTML file
- **Stated price:** USD 19, · USD 49, — show it in the Pricing section (the plan, what it includes, and the trial or first step), and once more beside the hero's main button. A price the client gave is content: never drop it or round it.

- **Brand (overrides defaults):** Kharcha

## Typography
- Display: **Supreme** (headlines; grotesque, fontshare, ITF FFL) — Clean grotesk with italics; good Inter alternative.
- Body: **Switzer** (text & UI; neo-grotesk, fontshare, ITF FFL) — Seen on every.to. Helvetica-ish workhorse with wide range 100–900 + italics.
- Accent: **Azeret Mono** (labels / numerals; grotesk mono, google, OFL) — Seen in framer.com's font set. 100–900 range.
- Why this pair: two Fontshare grotesks: Supreme's sharper display vs Switzer's Swiss body
- Setting: display weight 500, tracking -0.05em, case none · body 16px / 1.45 · labels: Azeret Mono 12px uppercase 0.04em
- Type scale: perfect-fifth (ratio 1.5) — Bold brand, food & beverage, fitness, creative agency
- Load:
  `<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=Azeret+Mono:ital,wght@0,400;0,500;1,400;1,500&display=swap" rel="stylesheet">`
  `<link href="https://api.fontshare.com/v2/css?f[]=supreme@500&display=swap" rel="stylesheet"> <!-- Supreme (Fontshare) -->`
  `<link href="https://api.fontshare.com/v2/css?f[]=switzer@400,500,600&display=swap" rel="stylesheet"> <!-- Switzer (Fontshare) -->`
- **Google Fonts only?** Supreme → **Host Grotesk**, Switzer → **Inter** (same role, close shape; Fontshare is free but some stacks and rules can't load it). Load instead: `<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=Host+Grotesk:ital,wght@0,500;1,500&family=Inter:ital,wght@0,400;0,500;0,600;1,400;1,500&display=swap" rel="stylesheet">`
- **Weights loaded:** Supreme 500 · Switzer 400/500/600 · Azeret Mono 400/500. Any other weight named below means the nearest of these (no faux bold).

### Type system — Giant wordmark, then a hard drop
Measured from real templates: Gazette, Lumark, Jordon, Sweet Spot, Poster. Its exact CSS is in the Tokens block below — use it as-is.
- h1: clamp(4.5rem, 16vw, 17rem), weight 500, line-height 0.85, tracking -0.05em
- h2: clamp(1.75rem, 3vw, 2.75rem), weight 500, tracking -0.02em · body 16px / 1.45, weight 400
- Scale: Two sizes only for display: the giant hero word(s) and a modest section size. No mid-size slogans anywhere.
- **Headline copy:** Hero = the brand/product name or a 1-2 word label (may break across 2 lines, optional ® or index number). Section heads = 1-3 words, a plain noun ('Menu', 'Visit').
- Let the hero word touch or bleed past the container edge.
- Body copy stays small and calm next to it.
- **Size owners:** hero h1 → the Hero block's size (clamp(2.8rem, 6vw, 5.5rem)); footer → `statement-glow-panel` sizes its own brand block (no giant footer repeat); every other heading → this system.

### Section labels — No label — plain noun heading
drop eyebrows entirely; the section heading is one plain noun ('Menu', 'Latest'). (Instead of letter-spaced tiny-caps eyebrows.)

### Emphasis — Superscript counters
Small 01-05 / ® / count set as superscript at 0.2-0.3em after big words or list items.
The ONLY emphasis device in section headlines (the hero follows its recipe, always line-level). Never italicise, recolour or swap the font of a single word inside a sentence.

Optional extra signature (once at most): **Stacked condensed caps**.
Typography rules: this pairing and the Type system already follow them (overused faces, family count, contrast axes, clamp sizes, tracking). Swapping fonts? `get_typography` with this brief's `product`, `vibe` and `directionId: "monochrome-ink"` lists them (engine: `typography --product … --vibe … --direction monochrome-ink`).
- Direction's type attitude (applied to THESE fonts): Headlines in the display font 900, very tight (-0.045em), huge.

If the user dislikes the fonts, offer these alternatives: Basteleur + Hanken Grotesk · Boska + Switzer (or call get_design_spec with a new `variant`).
- Size curve (median of real sites, for every size you set, including the mobile size of each headline): 24px → 1.25 / 0 · 32px → 1.23 / 0 · 40px → 1.2 / 0 · 56px → 1.1 / -0.01em · 72px → 1.05 / -0.02em · 96px → 1 / -0.018em · 128px → 0.9 / -0.008em (line-height / tracking). Body: 16–18px at 1.5.

## Tokens
```css
:root {
  /* Brand colours: change these and every shade + token follows. */
  --primary: #BE4807;
  --secondary: #9D6608;
  --neutral-tint: #898065;
  /* Shades (fallback values; derived live below where supported) */
  --primary-50: #FEF4F1;
  --primary-100: #FFE9E1;
  --primary-200: #FFD3C3;
  --primary-300: #FFB294;
  --primary-400: #F6895E;
  --primary-500: #DF6632;
  --primary-600: #BE4807;
  --primary-700: #983701;
  --primary-800: #762901;
  --primary-900: #551B00;
  --primary-950: #320D00;
  --secondary-50: #FDF5ED;
  --secondary-100: #FAECDC;
  --secondary-200: #F3D9BB;
  --secondary-300: #E7C090;
  --secondary-400: #D3A05F;
  --secondary-500: #BB8233;
  --secondary-600: #9D6608;
  --secondary-700: #7D5002;
  --secondary-800: #603C01;
  --secondary-900: #452A00;
  --secondary-950: #281600;
  --neutral-50: #FBFAF7;
  --neutral-100: #F4F2EE;
  --neutral-200: #DEDCD6;
  --neutral-300: #C9C7C1;
  --neutral-400: #A4A19B;
  --neutral-500: #7D7A73;
  --neutral-600: #605D56;
  --neutral-700: #47453E;
  --neutral-800: #2D2B25;
  --neutral-900: #191713;
  --neutral-950: #0C0B08;
  /* Semantic tokens: always style with these or with the shades, never raw hex */
  --bg: var(--neutral-100);
  --surface: var(--neutral-50);
  --text: var(--neutral-900);
  --muted: var(--neutral-600);
  --border: var(--neutral-900);
  --accent: var(--neutral-900);
  --accent-text: var(--neutral-100);
  --highlight: var(--primary-600);
  --accent-ink: var(--neutral-900);
}
@supports (color: oklch(from red l c h)) {
  :root {
    --primary-50: oklch(from var(--primary) 0.975 min(calc(c * 0.12), 0.012) h);
    --primary-100: oklch(from var(--primary) 0.95 min(calc(c * 0.22), 0.026) h);
    --primary-200: oklch(from var(--primary) 0.9 min(calc(c * 0.42), 0.054) h);
    --primary-300: oklch(from var(--primary) 0.83 min(calc(c * 0.66), 0.099) h);
    --primary-400: oklch(from var(--primary) 0.74 min(calc(c * 0.88), 0.165) h);
    --primary-500: oklch(from var(--primary) 0.65 min(calc(c * 1), 0.196) h);
    --primary-600: var(--primary);
    --primary-700: oklch(from var(--primary) 0.47 min(calc(c * 0.92), 0.141) h);
    --primary-800: oklch(from var(--primary) 0.39 min(calc(c * 0.8), 0.117) h);
    --primary-900: oklch(from var(--primary) 0.31 min(calc(c * 0.68), 0.093) h);
    --primary-950: oklch(from var(--primary) 0.22 min(calc(c * 0.55), 0.066) h);
    --secondary-50: oklch(from var(--secondary) 0.975 min(calc(c * 0.12), 0.018) h);
    --secondary-100: oklch(from var(--secondary) 0.95 min(calc(c * 0.22), 0.037) h);
    --secondary-200: oklch(from var(--secondary) 0.9 min(calc(c * 0.42), 0.078) h);
    --secondary-300: oklch(from var(--secondary) 0.83 min(calc(c * 0.66), 0.139) h);
    --secondary-400: oklch(from var(--secondary) 0.74 min(calc(c * 0.88), 0.158) h);
    --secondary-500: oklch(from var(--secondary) 0.65 min(calc(c * 1), 0.139) h);
    --secondary-600: var(--secondary);
    --secondary-700: oklch(from var(--secondary) 0.47 min(calc(c * 0.92), 0.1) h);
    --secondary-800: oklch(from var(--secondary) 0.39 min(calc(c * 0.8), 0.083) h);
    --secondary-900: oklch(from var(--secondary) 0.31 min(calc(c * 0.68), 0.066) h);
    --secondary-950: oklch(from var(--secondary) 0.22 min(calc(c * 0.55), 0.047) h);
    --neutral-50: oklch(from var(--neutral-tint) 0.985 0.004 h);
    --neutral-100: oklch(from var(--neutral-tint) 0.962 0.0065 h);
    --neutral-200: oklch(from var(--neutral-tint) 0.895 0.008 h);
    --neutral-300: oklch(from var(--neutral-tint) 0.83 0.009 h);
    --neutral-400: oklch(from var(--neutral-tint) 0.71 0.01 h);
    --neutral-500: oklch(from var(--neutral-tint) 0.58 0.011 h);
    --neutral-600: oklch(from var(--neutral-tint) 0.48 0.012 h);
    --neutral-700: oklch(from var(--neutral-tint) 0.39 0.012 h);
    --neutral-800: oklch(from var(--neutral-tint) 0.29 0.011 h);
    --neutral-900: oklch(from var(--neutral-tint) 0.205 0.009 h);
    --neutral-950: oklch(from var(--neutral-tint) 0.15 0.0075 h);
  }
}
:root {
  --font-display: "Supreme", system-ui, sans-serif;
  --font-body: "Switzer", system-ui, sans-serif;
  --font-accent: "Azeret Mono", ui-monospace, monospace;
  --font-mono: "Azeret Mono", ui-monospace, monospace;
  --radius: 0px;
  --radius-button: 0px;
  --radius-input: 0px;
  --radius-card: 0px;
  --radius-image: 0px;
  --radius-pill: 999px;
  --control-sm: 36px;
  --control-md: 40px;
  --control-lg: 48px;
  --control-px: 20px;
  --input-h: 44px;
  --touch-min: 44px;
  --space-section: 96px;
  --space-section-sm: 56px;
  --shadow-overlay: 0 12px 32px -12px rgb(0 0 0 / 0.22), 0 2px 6px rgb(0 0 0 / 0.06);
  --ease: cubic-bezier(0.87, 0, 0.13, 1);
  --text-sm: 0.708rem;
  --text-base: 1.063rem;
  --text-lg: 1.594rem;
  --text-xl: 2.391rem;
  --text-2xl: 3.586rem;
  --text-3xl: 5.379rem;
  --text-4xl: 8.068rem;
  --text-hero: clamp(4.5rem, 16vw, 17rem);
}
body { background: var(--bg); color: var(--text); font-family: var(--font-body); font-size: var(--text-base); -webkit-font-smoothing: antialiased; }
h1, .display { font-family: var(--font-display); font-size: clamp(4.5rem, 16vw, 17rem); font-weight: 500; line-height: 0.85; letter-spacing: -0.05em; text-wrap: balance; font-synthesis: none; }
h2 { font-family: var(--font-display); font-size: clamp(1.75rem, 3vw, 2.75rem); font-weight: 500; line-height: 1.05; letter-spacing: -0.02em; text-wrap: balance; font-synthesis: none; }
body { font-size: 16px; font-weight: 400; line-height: 1.45; }
h1 em, h1 i, h2 em, h2 i { font-style: normal; } /* no single-word italic emphasis — see Type system */
@media (max-width: 767px) { /* mobile sizes: line-height from the measured size curve */
  h2 { line-height: 1.25; letter-spacing: 0; }
}
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```

### Shades
- **Text on a filled shade** (bands, chips, buttons; body text needs 4.5:1): primary 50–500 → --text (≥5.1:1); 600–950 → white (≥5.0:1). Secondary 50–500 → --text (≥5.4:1); 600–950 → white (≥4.8:1).
- Two brand colours, each with 11 shades: --primary = #BE4807 (sits on primary-600); --secondary = #9D6608 (sits on secondary-600). Greys come from `--neutral-*`.
- Use shades by step: `--primary-500`, `--primary-100` for a tinted panel, `--neutral-200` for rules. Semantic tokens (--bg, --text, --accent…) already point at the right steps.
- To re-theme, change only `--primary` / `--secondary`: all shades and tokens follow. If the new colour is much lighter or darker, re-run the palette so text contrast stays checked.
- Never add colours outside these scales.
- Colour system "No hue — photos carry colour": no accent hue — ink and paper only. --primary (#BE4807) moves to --highlight (focus rings, one tiny detail at most).
- --border is the ink (Monochrome Ink draws in ink outlines, not pale hairlines).

### Colour system — No hue — photos carry colour
Accent share of the page: **0-1%** (measured on Lumark, Miller Property, Matter, Modévo).
- Palette is ink + paper (+1 close surface). --accent = --text; buttons are solid ink.
- Colour comes only from photography/illustration.
- Muted text = ink at 55-65% alpha.
- Muted text = the text colour at 60–80% opacity (or --muted). Separate sections with 1px hairlines / close tones; black/white inversion is this direction's rhythm, so inverted bands may repeat, but never two in a row and never more than one section in three.

## Shape & components
- Buttons: **square (0px) buttons** · inputs 0px · cards 0px · images 0px (from the direction). Use these four radii and the pill only; no other values.
- Control heights: sm 36px (nav, inline) · md 40px (default) · lg 48px (hero / main CTA) · inputs 44px. Horizontal padding 16/20/24px. One primary button per view; the second action is outline, text link or ghost.
- Spacing: 4px base, steps 4 · 8 · 12 · 16 · 24 · 32 · 48 · 64 · 96px. Section gap 96px (desktop) / 56px (mobile).
- Elevation — **hairline**:
  - Separate surfaces with 1px hairlines (--border) and close background tones, not shadows.
  - Measured: 55% of real sites build depth this way; only 2% shadow ordinary cards.
- Direction notes: radius 0; borders 1px solid var(--text) — full contrast borders; shadows none

- **0px wins over the recipes:** this direction is square, so every recipe or motif below that rounds a panel, card, frame or tile (or gives a radius in px) is square here; only the pill for tags and true circles (avatars, dots, pins) stay round.

## Layout
- Black/white section inversion as the main rhythm device.
- The accent colour appears in max 3 places on the whole page.
- Big numbered statements instead of feature cards.
- **Accent budget (3 places) beats the recipes:** recipes below that each ask for the accent (a nav button, units, rings, arrows, underlines) share these 3. Spend them on the main action first, then the one or two things the page is about; everything else (the full recipes too) uses ink or a primary step far from the accent (100–200 or 800–900), never a near step that reads as the accent.

## Nav — Products menu with descriptions (`mega-products`, Big menus for big sites)
Why: made for this kind of business; matches the feel (clear, organised, technical); there are several products to explain. A software header whose Product and Solutions links open a panel of items, each an icon, a name and a one-line description, with a featured card (a new release, a customer story) on the right.
- **Bar (sticky):** 64px; logo left, Product ▾, Solutions ▾, Customers, Pricing, Docs; 'Sign in' as a text link and one solid button right.
- **This brief adds:** the phone number as a tel: link; today's hours in words ('Open until 11pm'); a currency / country switch; a one-line announcement strip (dismissible, never auto-rotating).
- **Phone (accordion):** closed: Logo left, the button ('Start free') and Menu right. Open: close → Product and Solutions as 56px rows that open their items (name and one line each) → the plain links → Sign in and the button full width at the bottom. Keeping the icons and the featured card on phones; they push the main links off the screen.
- **Every header:** skip link first; <header><nav aria-label="Main">, aria-current="page" marked by more than colour; menu = <button aria-expanded aria-controls> that turns into Close in place; overlays trap focus, close on Esc, return focus, lock scroll; dropdowns open on click/Enter, never hover-only; 44px targets; the main action stays in the phone bar; scroll-padding-top = bar height.
Full recipe: `get_nav_catalog({ id: "mega-products" })`. Others: `ruled-classic`, `floating-pill`.

## Hero — Flow line through the headline (`diagram-flow-line`)
Family: **Connected diagram**: Icons and faces joined by thin lines around a central mark explain the product as a system before the headline says it.
Why: made for this kind of business; matches the feel (precise, technical, calm).

One continuous line runs left to right through the headline, passing through 4 step nodes (inputs → product → outputs); the headline sits on the line like a train station.

```
•inbox ——— •sort ——— Your support, ——— •reply ——— •report
                    handled.
                        [Book a demo]
```

- **Composition:** centered · **Depth:** floating-layers · **Subject:** diagram
- **Layers, back to front:** 1) paper 2) flow line (animated dash) 3) step nodes with tiny labels 4) headline sitting on the line
- **Assets:** No photos needed: the hero is type, CSS art or a diagram.
- **Headline type:** grotesk (500) + mono for node labels · clamp(2.8rem, 6vw, 5.5rem) · line-height 1.0 · tracking -0.03em. Centred, line passes under line 1. Fonts stay the spec's: this sets size, leading and placement for the hero h1 only.
- **Emphasis:** Second line muted. Line-level only: never one word inside a sentence.
- **Colour:** Line and nodes in the accent; text ink.
- **Image:** focal point: —. Text safe zone: —. Without the asset: —.
- **Around the headline:** 4 nodes with labels; small legend.
- **Action:** Button at the end of the line.
- **Motion:** Dash offset animates along the line; nodes light up in sequence. Reduced motion: everything static in its final place.
- **Accessibility:** Steps as an ordered list for screen readers.
- **Don't use when:** Brands with no process to show.

### Hero on phones (375px) — text-first, content height
- **Order:** 1) headline with its muted second line 2) one sentence 3) the line turned vertical, with the four nodes as a list 4) button at the end of the line
- **Headline:** clamp(2.6rem, 12vw, 3.4rem), at most 3 lines.
- **Visual:** A dashed line 24px from the left edge runs down through four nodes (dot + label), ending in the button.
- **Keeps:** all four nodes. **Drops:** legend.
- **Action:** The button closes the vertical line, full width, above the fold.
- **Tablet:** Horizontal line with the four nodes, as on desktop.
- **Watch for:** A horizontal line of four nodes at 375px leaves 70px per label: turn it vertical.
- **All heroes:** h1 + primary button on the first 375×667 screen; min-height 100svh, never 100vh; text in normal flow; a portrait crop that keeps the focal point; at most two satellites; swipe rows snap without moving the page; 48px+ buttons; no parallax; nothing scrolls sideways at 320px.

Hero rules that make this work: two sizes only inside the hero (display + small text, 5–10× apart); the headline's width is tied to the image; the type colour is sampled from the image; a subject may cover only part of a name or brand, never the message line.

Other heroes that fit (switch with `hero: "<id>"`): **Claim with a ruled number row** (`claim-big-numbers-rule`, Claim with a proof shelf) · **Live product with floating fragments** (`theatre-floating-ui`, Product theatre). Browse all 29 in the Hero Lab or with `get_hero_catalog`.

## Page composition (landing page, SaaS (B2B / B2C software products))
- Grid: **7/5 asymmetry** — Two blocks always 7+5 cols, swapped each section; never 6/6.
- Rhythm: **Dense / airy alternation** — Tight info-heavy sections alternate with one-sentence full-viewport breathers.

1. **nav — Products menu with descriptions (Big menus for big sites)** (`mega-products`)
   Built from the **Nav** block (above the hero).
2. **hero — Flow line through the headline (Connected diagram)** (`diagram-flow-line`)
   Full recipe in the **Hero** block below.
   **Must include for this niche:** hero with real product screenshot or live UI
3. **stats — Head beside a 2×2 (A row of figures, done right)** (`head-beside-grid`)
   Built from the **Stats** block below.
4. **proof — Count + partner logo grid** (`proof-partner-count-logo-grid`)
   Large numeral (96px) with label, then a 6-col grid of monochrome logos 48px high; below it a plain text list of the same names for accessibility. 375px: 3 columns.
   **Must include for this niche:** social proof (customer logos or quotes with name+role)
   ```
   21 partners
   [logo][logo][logo][logo][logo]
   + text list duplicate
   ```
5. **features — Proof tiles (Bento of real things)** (`bento-proof-tiles`)
   Built from the **Features** block below.
   **Must include for this niche:** feature blocks each with a product visual; security/integrations or changelog signal
6. **testimonials — Result cards (Results first)** (`result-cards`)
   Built from the **Testimonials** block below.
7. **pricing — Your first bill (Price it yourself)** (`bill-preview`)
   Built from the **Pricing** block below.
   **Must include for this niche:** pricing or 'talk to sales' path
8. **footer — Glow panel (Closing statement)** (`statement-glow-panel`)
   Built from the **Footer** block below.

**Section code (build from it).** Each of these sections has working HTML/CSS in the TasteKit lab, desktop and phone. Fetch it before building the section and keep its composition, with this spec's tokens and the client's content: `get_section_code({ ids: "mega-products,diagram-flow-line,head-beside-grid,bento-proof-tiles" })`, `get_section_code({ ids: "result-cards,bill-preview,statement-glow-panel" })` (engine: `code mega-products,diagram-flow-line,head-beside-grid,bento-proof-tiles,result-cards,bill-preview,statement-glow-panel`).

Each section uses a DIFFERENT pattern on purpose. Don't swap them back to the generic version (centered hero + two buttons, 3 icon cards, testimonial cards, 3 boxed pricing cards with a glowing middle one). Leave out sections the brand has no real content for.
**Anti-template:** Do NOT default to a grid of 3 or 6 identical icon+title+text feature cards. Show features as product moments.

## Stats — Head beside a 2×2 (`head-beside-grid`, A row of figures, done right)
Why: made for this kind of business; matches the feel (clear, confident, modern). The section head on the left (a claim, two lines of proof, one link), and four figures in a ruled 2×2 grid on the right, each with a one-line label and its period.
- **Each figure:** Number at 64–80px, label 16px under it, the period in 13px mono ('2025, all customers'). **Honest:** The period line under each figure is not optional; mix totals and rates only if each says which it is. Unit and period on every figure; no '10K+' habit. **Needs:** the real figures, each with unit, period and source; none to give, drop the section.
- **Phone (grid-2):** 1) head and paragraph 2) the 2×2 grid 3) the text link. The head column's paragraph runs long beside the grid; on phones it goes above, not between.
Full recipe: `get_stats_catalog({ id: "head-beside-grid" })`. Others: `logo-results`, `benchmark-bars`.

## Features — Proof tiles (`bento-proof-tiles`, Bento of real things)
Why: made for this kind of business; matches the feel (precise, modern, clean); your product's own screens carry each feature. A two-tone headline over a five-tile bento where every tile holds proof from the product: a card in its hand, one big number, a live conversion, a 90-day chart and the tools it connects to.
- **Each feature:** Artifact first (a crop of the real UI, a big number at 64–80px, a small chart), then a bold 4-word title and one muted sentence with a number in it. **Holds** 4–6. **Assets:** Crops of the real product UI (or a faithful drawn version); invented numbers are marked [REPLACE].
- **Phone (stack):** 1) headline (both lines) 2) the big-number tile 3) the tall product tile, cropped to its top half 4) the chart tile 5) the remaining tiles, two small ones side by side. All: nothing pins or depends on hover; the head and first feature on the first screen; 6+ items swipe (84% cards, scroll-snap, a count) or show 4 + 'Show all'; 48px tab/accordion rows with the visual under the open one; crop UI to the proof, 12px+ inside; numbers fit 320px; photos get a phone crop; bento spans reset to full width.
Full recipe (layers, grid, type, wireframe, phone plan): `get_features_catalog({ id: "bento-proof-tiles" })`. Others: `visual-band-captions`, `big-numeral-tiles`.

## Testimonials — Result cards (`result-cards`, Results first)
Why: made for this kind of business; matches the feel (precise, confident, modern); your customers can point to a measured result; your customers are companies, so their logos carry weight. Three or four cards, each opened by the customer's result in large type (8×, −31%, 12 hours a week) with a one-line label, then the quote that explains it, the name and the company's logo; one card inverted to dark.
- **Each testimonial:** The result at 56–64px in the display face, a 1-line label under it (what was measured, over how long), a hairline, 3–4 lines of quote, then name, role and the logo. **Holds** 3–4, medium quotes. **Needs:** measured results the customer approved; real quotes with names; the customers' logos, with permission.
- **Sample content:** no case studies: each result and fact is a labelled sample. Each one carries a visible "Sample" label and `data-replace`; never present a sample as a real customer.
- **Phone (swipe-row):** 1) head 2) the cards as a swipe row, the dark one first 3) a count (1 / 3). All: head + one whole testimonial on the first screen; quotes 16–18px; nothing rotates (swipe rows with scroll-snap, a peek, a count and buttons); pickers become a 44px swipe row right above the quote; walls show 4–6 then 'Show more'; names stay with their quote, portraits cropped on the face; video = poster + 48px play + text quote; scores keep source and count; nothing depends on hover.
Full recipe (layers, grid, type, wireframe, phone plan): `get_testimonials_catalog({ id: "result-cards" })`. Others: `logo-tabs-panel`, `giant-quote`.

## Pricing — Your first bill (`bill-preview`, Price it yourself)
Why: made for this kind of business; matches the feel (technical, precise, honest); the brief points at it. A receipt-style card shows what your first month's bill would be (base, usage lines, discount, total), driven by two or three sliders beside it, so usage pricing stops being abstract.
- **Each price:** Slider: label, value, unit price ('Rs 2 per 1,000 requests'). Bill: base fee, 2–4 usage lines with quantity × rate, a free-tier credit line, the total at 40–48px, 'billed on the 1st'. Real numbers with currency and period; say what's included and what isn't; at most one pick, with the reason; the button names the plan. **Needs:** the real prices, with currency, period and what's included; the unit you charge by and the price at each step.
- **Phone (total-bar):** 1) head 2) the sliders 3) the bill (full width) 4) the total bar. The total sits at the bottom of a long bill; on phones repeat it in the bottom bar.
Full recipe and phone rules: `get_pricing_catalog({ id: "bill-preview" })`. Others: `unit-headline`, `radio-chooser`.

## Footer — Glow panel (`statement-glow-panel`, Closing statement)
Why: made for this kind of business; matches the feel (technical, futuristic, confident). On a dark page, a large rounded panel lit by a soft glow and two thin curved light lines holds a centred two-line question and one bright button; the footer under it is a calm four-column row with contact details beside icons. **Its closing band is the page's last call to action, so there is no separate CTA section above it.**
- **Closing band:** A two-line question about the result the product gives (bold, 56px), two lines of plain support, one accent button with a soft inner light.
- **Links:** Brand (logo, three-line description, own channels), Company (3 links), Resources (5 links), Get in touch (address, phone, email with small accent icons). **Bottom row:** One centred copyright line in the muted colour.
- **Colour:** Near-black with a warm tint, one accent (orange, electric blue, lime) used only for the glow, the bar, the button and the small icons.
- **Phone (two-up-links):** 1) panel: question (3–4 lines), support line, button 2) logo + description 3) Company + Resources side by side 4) Get in touch 5) own channels 6) copyright. Button 52px full width; contact lines as tel:/mailto: links with 44px rows. All footers: closing line + one full-width 48px button before the links; 44px tap rows; 3+ link groups fold into accordions (contact never folds); tel:/mailto:/map links at 16px+; 16px newsletter input; big names fit 320px; scenes get a phone crop; safe-area padding at the bottom.
Read the full recipe before building (layers, type, extras, wireframe, phone plan): `get_footer_catalog({ id: "statement-glow-panel" })`. Others: `scene-drawn-horizon`, `quiet-email-headline`.
- **For this brief:** No email in the brief: wherever this footer shows the email, set `[REPLACE] hello@your-domain` (plain text with `data-replace`, not a mailto: link until the client gives the real address); never invent one. No social accounts in the brief: 'own channels' are the ones it names (WhatsApp, phone, email) or nothing; never icons for accounts that may not exist.

## Responsive
- Design at 375px and 1440px; check 768px and 1024px too (the two widths real sites break at most: 82% and 89%). Breakpoints are Tailwind v4's defaults: sm 640, md 768, lg 1024, xl 1280.
- Grids: 3-up → 2-up at md → 1-up below md. Never squeeze 3 columns into a phone.
- Rows that don't fit (logo strips, tabs, product rows, pricing comparison) become a horizontal scroll-snap row with the next item peeking, not a wrapped pile.
- Every tap target is at least 44px tall. Small (sm) buttons and icon buttons keep a 44px hit area with padding or a ::before overlay.
- Section spacing: 96px on desktop, 56px under md. Side padding 20–24px on phones.
- Headlines step down with clamp(), and line-height loosens as size drops (see the size curve in Typography). Never set the mobile h1 at the desktop line-height.
- Images keep their aspect ratio and crop with object-fit; full-bleed bands stay full-bleed, framed images keep their radius.

## Components
- Buttons are solid black rectangles that invert on hover; the main action's button is the one in the accent (Accent budget).
- Hover on rows inverts the whole row.

## Motion — expressive
### Motion system — Tool-snappy product UI
Easing: cubic-bezier(.19,1,.22,1) or (.16,1,.3,1) for UI, cubic-bezier(.32,.72,0,1) for sheets. Duration: 80-220ms (Linear .12s most common; Family 100/200/220ms), sheets 500ms. What moves: menus, sheets, press states, small icon transitions. What never moves: marketing headlines on scroll, cursor, backgrounds. Signature moment: a drawer that feels native on the web.
Seen on: linear.app, family.co.
- **One easing for the whole page:** `cubic-bezier(.19,1,.22,1)`. Exits are faster than entrances (≈ ⅓ of the entrance time).
- Measured on 631 professional interactions: hovers 300–600ms (median 500), clicks 262–475ms (median 300). Text and images may take 0.8–1.2s; UI feedback never more than 300ms.
- Reveal 1–3 moments per page, not every section. Above-the-fold content is visible on first paint (animate it on load only if it stays readable, never from opacity 0 waiting for scroll).
- Hover: change something INSIDE a still frame (label roll, fill sweep, image zoom 1.03–1.1 inside overflow:hidden), not lift + shadow on the card.

### Signature moments (1) — build these, they are what visitors remember
Each one owns exactly the section named. Everything else on the page stays calm around it.

#### Scrubbed statement (`scrubbed-statement`) → the **features** section (built with the *Proof tiles (Bento of real things)* pattern)
One big statement sentence holds on screen while its words light up one by one as the visitor scrolls, like reading along. It turns the brand's point of view into the moment of the page. Words never move, only their opacity changes, so it stays readable.
Code: fetch `scrubbed-statement` with `get_motion_recipes` (listed in the fetch line below).
Knobs: The sentence: 18–40 words, the brand's actual point of view. Set it at h2 size or larger. · `--scrub-dim` (default .16): opacity of words not yet read.
Mobile: Works on phones; the sentence wraps and still lights up word by word.
Reduced motion: No pinning; the sentence is fully lit.

Use exactly these patterns (4; each one's reduced-motion plan and "don't use for" come with its code):
- **Drawer / bottom sheet with iOS-style curve** (`drawer-sheet`, subtle) · measured: duration_ms 500 · easing cubic-bezier(.32,.72,0,1) · distance translateY 100% -> 0
- **Popover/dropdown: short directional slide + fade** (`dropdown-slide-fade`, subtle) · measured: duration_ms 180 · easing cubic-bezier(.16,1,.3,1) · distance 4px toward the trigger side · close_ms 120
- **Press feedback (active state), not hover lift** (`press-feedback`, subtle) · measured: duration_ms 150 · easing cubic-bezier(.4,0,.2,1) · distance scale .97 on :active
- **Shared-element morph (card -> detail)** (`view-transition-shared-element`, expressive) · measured: duration_ms 600 · easing cubic-bezier(.19,1,.22,1) · distance element bounding-box morph

#### Direction signature: Masked line reveal for headlines (`line-reveal-headline`, expressive)
Hero and section headlines. Each line slides up from behind a mask.
Code: fetch `line-reveal-headline` with `get_motion_recipes` (listed in the fetch line below).

**Get the code before you build:** call `get_motion_recipes` with `ids: ["scrubbed-statement", "drawer-sheet", "dropdown-slide-fade", "press-feedback", "view-transition-shared-element", "line-reveal-headline"]` (engine: `recipes scrubbed-statement drawer-sheet dropdown-slide-fade press-feedback view-transition-shared-element line-reveal-headline`). Use it as-is; tune only the knobs it names.

Motion never-do (habits that read as AI-generated; the full list comes with that call): the system rules above, and
- Numbers that count up from 0 on every stat - pros keep the real value in the HTML, use tabular-nums, and either do not animate or ease from ~80%.
- Floating gradient blobs (purple/blue) drifting behind the hero - no measured award site in this sweep used them; ambient motion there is static grain (Lemaire) or one slow linear shine (Mercury).
- Bouncy/elastic easing on menus, modals and data - overshoot is reserved for playful objects; menus use 120-300ms no-overshoot curves (Linear, Mercury).

## Imagery — 0 images (budget 1–5)
Measured on real homepages — software: mostly product UI, at most 3 real photos (usually one customer story); trimmed because the brand reads quiet. Strong pages leave 30–50% of sections with no photo. More is not better: an image in every card is the AI-template look.

| Section | Images | What the photo shows | Search query | Aspect |
|---|---|---|---|---|

No photos in: hero, stats, proof, features, testimonials, pricing. Carry those with type, colour and the graphic language below.

### Treatment — Black & white, colour on hover · Frame — Hard rectangle
Photos are grayscale at rest and regain colour on hover/focus. Lets type and the single accent lead; suits portraits, architecture, studios. Square corners, edge to edge where possible. Editorial, architectural, swiss.
Wrap every content image as `<figure class="ph t-… f-…" data-replace="…"><img …></figure>`:
```css
.ph { position: relative; margin: 0; overflow: hidden; background: var(--neutral-200); }
.ph > img, .ph > video { display: block; width: 100%; height: 100%; object-fit: cover; }
.ph[data-fit="contain"] > img { object-fit: contain; }
.ph.t-mono > img { filter: grayscale(1) contrast(1.05); transition: filter .6s var(--ease, cubic-bezier(.22, 1, .36, 1)); }
.ph.t-mono:hover > img, .ph.t-mono:focus-within > img, a:focus-visible .ph.t-mono > img { filter: none; }
@media (hover: none) { .ph.t-mono > img { filter: grayscale(.6); } }
@media (prefers-reduced-motion: reduce) { .ph.t-mono > img { transition: none; } }
.ph.f-hard { border-radius: 0; }
```

### Sourcing (no API keys)
- Hot-link free photos by URL, no API key: Unsplash first (never Unsplash+ or plus.unsplash.com), Pexels as the fallback, Openverse or a Wikipedia file for real places, artworks and history (credit CC BY files). The exact search steps and URL formats (size, crop, quality) come with `get_imagery` or `tastekit-imagery/references/photos.md`; `source.unsplash.com` is dead.
- Check each URL returns an image before shipping. No picsum, no placeholder services, no AI renders.
- Size every URL for its slot: hero 1920–2400w, half-width 1200w, cards 800w, thumbnails 480w. Add `loading="lazy"` below the fold and `width`/`height` attributes so nothing jumps.
- Every content image gets a descriptive `alt` (what's in the photo, not "image") and `data-replace="<section>: <what the real photo should show>"` so the user can find and swap it later. Credit the photographer if the source asks for it (in the footer or an HTML comment).
- If you can't reach the web, or a photo fails to load, don't use grey boxes, picsum or emoji: render the graphic-language placeholder frame below at the same aspect ratio, with the same data-replace label.
- Pick photos that obey the treatment and frame below: similar light, the subject away from where text will sit, no watermarks, no AI-looking renders, no people looking at laptops and smiling.

## Graphic language
The brand's own marks, so the page has identity before (and between) the photos. Use the primary motif in its places; the accent at most twice.

### Primary motif: Diagonal hatch (`hatch-stripes`)
1px diagonal lines on a 10px pitch, like a technical drawing's 'reserved area'. Fills gutters, empty states and image placeholders.
- Where: The side gutters outside the content column, behind code blocks, inside empty image slots.
- How much: Gutters plus one kind of placeholder. Never as a full-section background behind text.
- Don't: Thick coloured candy stripes as section backgrounds.
```css
.hatch { background: repeating-linear-gradient(315deg, color-mix(in oklch, var(--neutral-950) 6%, transparent) 0 1px, transparent 0 50%) 0 0 / 10px 10px; }
[data-theme="dark"] .hatch { background: repeating-linear-gradient(315deg, color-mix(in oklch, var(--neutral-50) 10%, transparent) 0 1px, transparent 0 50%) 0 0 / 10px 10px; }
.hatch-gutters { background: linear-gradient(var(--bg), var(--bg)) center / min(1200px, 100% - 48px) 100% no-repeat,
  repeating-linear-gradient(315deg, color-mix(in oklch, var(--neutral-950) 6%, transparent) 0 1px, transparent 0 50%) 0 0 / 10px 10px; }
```

### Placeholder frame (no photo yet, or a photo failed)
```css
/* Higher specificity than the treatment rules, so a placeholder never inherits a photo filter. */
.ph.ph.ph:not(:has(img, video)), .ph.ph.ph.is-empty { display: grid; place-items: end start; padding: 12px; min-height: 120px;
  background: var(--primary-100); color: var(--primary-800); font: 500 .75rem/1.3 var(--font-mono, ui-monospace, monospace); }
.ph.ph.ph:not(:has(img, video))::before, .ph.ph.ph.is-empty::before { content: ""; position: absolute; inset: 0; mix-blend-mode: normal; opacity: 1; background: repeating-linear-gradient(315deg, color-mix(in oklch, var(--primary-800) 16%, transparent) 0 1px, transparent 0 50%) 0 0 / 10px 10px; }
.ph.ph.ph:not(:has(img, video))::after, .ph.ph.ph.is-empty::after { content: attr(data-replace); position: relative; inset: auto; background: none; mix-blend-mode: normal; opacity: 1; z-index: 1; }
```
```js
// A photo that fails to load turns into the branded placeholder (keeps its data-replace label).
document.querySelectorAll('.ph > img').forEach((img) => img.addEventListener('error', () => { img.parentElement.classList.add('is-empty'); img.remove(); }, { once: true }));
```

## Background — Fading dot grid (`dot-grid`, Lines & grids)
The hero only; static. Why: real sites in this niche use this surface.
- **Text:** --text, no scrim, 4.5:1. **Phone:** a tighter 18px pitch fading out top to bottom.
Code: `get_background_catalog({ id: "dot-grid" })`. Or: `paper-grain`, `spotlight-cursor`.

Direction notes on imagery:
- High-contrast black and white photos, or none.

## Copy
Measured on 43 real homepages vs AI-generated pages: AI copy gives itself away by its SHAPE, not its words.

Use the user's real content first:
> Kharcha (no logo yet, a wordmark is fine) is invoicing and expense tracking for small creative agencies (2 to 25 people): design studios, video production houses and marketing agencies. It turns a quote into an invoice in one click. Recurring retainers bill on the date you set. Payment reminders go by email and WhatsApp. Expenses come from photos of receipts, tagged to a client project. It shows each project's profit: what you billed minus the hours and expenses. It supports PKR, USD, GBP and AED, with tax lines per invoice. Stage: in public beta since September 2026; no customer logos or reviews yet. Plans (monthly): Solo is free, 1 user, 5 invoices a month. Studio is USD 19, up to 5 users, unlimited invoices. Agency is USD 49, up to 25 users, project profit reports and an accountant login. 20% off when paid yearly. Sign-up link: https://app.kharcha.example/signup. Demo booking: https://cal.example/kharcha/demo. Support email: hello@kharcha.example. Security: data is stored encrypted, you can export everything as CSV at any time, and there are no ads. Photos and screenshots: none yet (the UI is being redesigned); draw the product screens.

### Shape (measured on real sites)
- **Section heads:** median 4 words, not 2. About 39% are full sentences (argument sections: what it does, why, proof); the rest are plain labels for utility sections (Menu, Pricing, FAQ, Visit us). Vary the length from section to section.
- **Headline system:** the Type system's **Headline copy** rule (Typography, above).
  This system uses short labels: keep them plain nouns (no full stop, no fragments, no pairs) and put the argument in a one-sentence subhead under each (12–25 words, with a specific).
- **Name things:** at least one head names the brand or product; heads carry a number, place or proper noun where one is true.
- **Body:** each section has one long sentence (20–30 words) that lists the real parts — who, where, how many — next to short ones. Every section carries at least one concrete specific: a number with its unit, a name, a place, a time, a price, a material.
- **Em dashes:** about one per page (real median 0.09 per 100 words). Use a full stop or a comma.
- **Voice:** Third person or the product's name for what it does; "you" only where the visitor acts. Keep you/your under about a third of sentences.
- **CTAs:** name the thing and the amount or time ("Book a table for tonight", "Give $60 monthly", "Add to bag — Rs 2,400"), never "Get started" / "Learn more" alone.
- **No jokes or cute asides.** Plain, specific statements.
- **SaaS (B2B / B2C software products) voice:** direct, confident, understated. Headline states what the tool is for a named workflow in under 8 words; Feature headings are verbs about the user's job, not adjectives about the product; Customer quotes name the team and a concrete outcome.

### Patterns to use (real sites)
- **hero-tiny-concrete-goal** — Hero names a small, concrete first outcome with numbers instead of an abstract promise. Template: `{Verb} {first concrete result} {in/for/with number+unit}` _(seen on Gumroad, Monzo, Barry's)_
- **founder-letter-voice** — Somewhere on the page the company speaks as people: founding year, team size, a thank-you or P.S., a signed letter. Template: `{Year}: {what we did}. Today, {count}. — {first name}, {role}` _(seen on Basecamp, Plausible, Patagonia)_
- **benefit-verb-object-number** — Feature heads as verb + object + one number with its unit. Template: `{Verb} {object} {in/at/up to} {number}{unit}` _(seen on Mercury, Mercury, Monzo)_
- **let-sentences-run-long** — Real body copy keeps about one sentence in nine at 20+ words (median 11% of sentences) and mixes in 1-6 word lines; the AI sample has about half as many long sentences (6.5%). Template: `One explanatory sentence of 20-30 words per section that lists the real parts (who, where, how many), then a short follow-up.` _(seen on Basecamp, Monmouth Coffee, AutoCamp)_

### Structural tells — never write these
- **'For people who...' audience framing** ("People who finally kept going") · **Insider-phrase section heads** ("Before you order") · **Short fragment with full stop** ("Money that grows clean.") · **Mirrored pair / antithesis headline** ("Save the change. Keep the plan.") · **', not X' antithesis** · **Stacked fragment headline** ("Save the change. Keep the plan.") · **Rhetorical question headline** ("What could you have by next year?") · **'Questions, answered' comma headline** ("Questions, answered") · **Cute self-aware closer** ("Okay, that's enough scrolling.") · **'Your X, your Y, or your Z' comic triad** · **Aphoristic 'future self' line** ("You won't miss it.").
- Each one's real example and fix: `get_copy_guide` with this brief's `product` and `vibe` (engine: `copy --product … --vibe …`).
- Also keep out: buzzwords (unlock, elevate, seamless…), "Whether you're A or B", "Meet X", "Trusted by thousands", "From X to Y" taglines, exclamation marks in heads.
- SaaS (B2B / B2C software products) clichés: 'Supercharge', 'unlock', 'seamless', 'revolutionize'; 'All-in-one platform for modern teams'; Three-word taglines with commas

The lint (audit_ui) counts these tells: 3 or more distinct ones on a page reads as AI (2% of real homepages reach 3).

Direction notes on copy:
- Blunt. Opinionated. Short.

## Never do (this direction)
- Grey-on-grey low contrast
- Multiple accent colours
- Soft shadows
- Icons

## Never do (SaaS (B2B / B2C software products) clichés)
- Purple/indigo-to-blue gradient hero with blurred glow blobs
- Inter for everything at default tracking
- Three equal icon-in-circle feature cards under the hero
- Bento grid of 6 unrelated tiles with a different gradient each
- Logo wall of grey logos directly under hero with 'Trusted by 10,000+ teams'
- Centered hero with pill badge 'New: AI features', two buttons and a stock dashboard image
- Stats band of '99.9% / 10k+ / 4.9' with no source
- Gradient text on headlines, glassmorphism cards, floating 3D blobs

## Never do (anti-slop rules)
- No purple/indigo/violet-to-blue gradients. No gradient text unless the direction asks for it.
- No AI-default fonts (Inter, Roboto, Arial, Poppins, Montserrat, Manrope, DM Sans, Space Grotesk, Playfair Display, Cormorant Garamond…). Use ONLY the fonts in this spec.
- No grid of 3 (or 6) identical cards with an icon in a coloured circle + title + paragraph.
- No emoji as icons or in headings.
- No generic copy: 'Unlock', 'Unleash', 'Elevate', 'Seamless', 'Revolutionize', 'Supercharge', 'Empower', 'Next-level', 'Cutting-edge', 'In today's fast-paced world'. Write specific claims about THIS product.
- No Lorem ipsum, 'John Doe', 'Acme Inc', or round fake numbers (10,000+ users). Use the user's real content, or realistic specific placeholders clearly marked [REPLACE].
- Not everything centered. Use the direction's layout rules; left-aligned asymmetric layouts read as designed.
- Not every element is a rounded-2xl card with shadow-lg. Vary containers: rules, bands, full-bleed, plain text.
- One primary accent colour used with restraint. Colours come ONLY from the tokens and the primary / secondary / neutral shades below.
- Every animation must have a prefers-reduced-motion fallback. Never `transition: all`.
- Real hierarchy: one dominant element per section. Big type contrast between headline and body.
- Never style ONE word differently inside a headline sentence (italic, serif, colour, highlight): the #1 AI tell (0 of 30 professional templates). Use the Emphasis device above.
- No 4–6 word slogan headlines on every section. Follow the Type system's headline-copy rule (a name/label, or a full sentence with a full stop).
- Accessible: 4.5:1 text contrast, visible focus states, alt text, semantic HTML landmarks.

## Before you show the result
1. Run `audit_ui` with your code and `directionId: "monochrome-ink"`, `fonts: ["Supreme","Switzer","Azeret Mono"]`. Fix every error and warning.
2. Check it at 375px, 768px, 1024px and 1440px: nothing overflows sideways, tap targets are 44px+, the primary CTA is reachable on mobile.
3. Tell the user which direction you used and what you'd tweak next.
