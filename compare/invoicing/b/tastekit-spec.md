## What TasteKit decided
Niche: **SaaS (B2B / B2C software products)** (research playbook applied; wrong? pass `niche` with the right id).

| Layer | Decision | Why |
|---|---|---|
| vibe | confident, clean, precise | one of the feels that work for saas (b2b / b2c software products) sites, chosen for this brand (re-roll for another) |
| audience | Visitors are evaluating whether the product fits their workflow in under a minute: they want to SEE the real product UI, understand who it is for, check pricing and integrations, and start a trial or book a demo. | from the niche research |
| goal | Start a free trial | what converts in this niche: Seeing the real product UI quickly |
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
> Design DNA #1ojxy6v: fonts, colour mood and section patterns were chosen for THIS brand (seeded by product + brand), so another saas (b2b / b2c software products) gets a different combination. Pass `variant: 1, 2…` to re-roll.

## Niche: SaaS (B2B / B2C software products)
Visitors are evaluating whether the product fits their workflow in under a minute: they want to SEE the real product UI, understand who it is for, check pricing and integrations, and start a trial or book a demo. B2B buyers also scan for social proof, security and changelog/velocity signals.
- Must have: hero with real product screenshot or live UI, what-it-does in one sentence for a named audience, feature blocks each with a product visual, social proof (customer logos or quotes with name+role), pricing or 'talk to sales' path, closing CTA, security/integrations or changelog signal
- Niche components: command palette demo; changelog list; pricing table with monthly/annual toggle; logo strip; testimonial cards with role; integrations grid
- What converts: Seeing the real product UI quickly; Clear pricing or an honest 'contact sales' path; Free trial/start without card as primary, demo as secondary; Changelog and docs signals trust
- **Caution:** No phone number in the brief: where this playbook says "with phone" or a recipe adds a `tel:` link, use the booking or contact action instead and ask the client for a number. Never invent one.

Build ONLY from this spec. When something isn't covered, decide in the spirit of the direction, not from habit.

## Brief
- **Product:** Invoicing and expense app for small creative agencies
- **Audience:** Visitors are evaluating whether the product fits their workflow in under a minute: they want to SEE the real product UI, understand who it is for, check pricing and integrations, and start a trial or book a demo.
- **Goal:** Start a free trial
- **Feel:** confident, clean, precise
- **Theme:** light · **Motion:** expressive · **Stack:** single HTML file
- **Stated price:** free trial — show it in the Pricing section (the plan, what it includes, and the trial or first step), and once more beside the hero's main button. A price the client gave is content: never drop it or round it.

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
- **Weights loaded:** Supreme 500 · Switzer 400/500/600 · Azeret Mono 400/500. Any other weight named below means the nearest of these (no faux bold).

### Type system — Giant wordmark, then a hard drop
Measured from real templates: Gazette, Lumark, Jordon, Sweet Spot, Poster. Its exact CSS is in the Tokens block below — use it as-is.
- h1: clamp(4.5rem, 16vw, 17rem), weight 500, line-height 0.85, tracking -0.05em
- h2: clamp(1.75rem, 3vw, 2.75rem), weight 500, tracking -0.02em · body 16px / 1.45, weight 400
- Scale: Two sizes only for display: the giant hero word(s) and a modest section size. No mid-size slogans anywhere.
- **Headline copy:** Hero = the brand/product name or a 1-2 word label (may break across 2 lines, optional ® or index number). Section heads = 1-3 words, a plain noun ('Menu', 'Visit').
- Let the hero word touch or bleed past the container edge.
- Repeat the giant size once more only as a footer wordmark.
- Body copy stays small and calm next to it.
- **Size owners:** hero h1 → the Hero block's size (clamp(2.8rem, 5.5vw, 5rem)); every other heading → this system.

### Section labels — No label — plain noun heading
drop eyebrows entirely; the section heading is one plain noun ('Menu', 'Latest'). (Instead of letter-spaced tiny-caps eyebrows.)

### Emphasis — Second line / clause in muted ink
Whole second line or second sentence in --muted (or --accent), same font, same weight. Never a single word inside a line.
The ONLY emphasis device in section headlines (the hero follows its recipe, always line-level). Never italicise, recolour or swap the font of a single word inside a sentence.

Optional extra signature (once at most): **Stacked condensed caps**.
Typography rules: this pairing and the Type system already follow them (overused faces, family count, contrast axes, clamp sizes, tracking). Swapping fonts? `get_typography` with this brief's `product`, `vibe` and `directionId: "monochrome-ink"` lists them (engine: `typography --product … --vibe … --direction monochrome-ink`).
- Direction's type attitude (applied to THESE fonts): Headlines in the display font 900, very tight (-0.045em), huge.

If the user dislikes the fonts, offer these alternatives: Host Grotesk + Sentient · Syne + Hanken Grotesk (or call get_design_spec with a new `variant`).
- Size curve (median of real sites, for every size you set, including the mobile size of each headline): 24px → 1.25 / 0 · 32px → 1.23 / 0 · 40px → 1.2 / 0 · 56px → 1.1 / -0.01em · 72px → 1.05 / -0.02em · 96px → 1 / -0.018em · 128px → 0.9 / -0.008em (line-height / tracking). Body: 16–18px at 1.5.

## Tokens
```css
:root {
  /* Brand colours: change these and every shade + token follows. */
  --primary: #CC1945;
  --secondary: #AE521F;
  --neutral-tint: #898065;
  /* Shades (fallback values; derived live below where supported) */
  --primary-50: #FFF4F4;
  --primary-100: #FEE8E9;
  --primary-200: #FFD1D2;
  --primary-300: #FFAEB2;
  --primary-400: #FF7C88;
  --primary-500: #F24763;
  --primary-600: #CC1945;
  --primary-700: #AA0235;
  --primary-800: #840127;
  --primary-900: #5F011A;
  --primary-950: #39000C;
  --secondary-50: #FFF4F0;
  --secondary-100: #FFE9E0;
  --secondary-200: #FFD3BF;
  --secondary-300: #F9B696;
  --secondary-400: #E89269;
  --secondary-500: #D17242;
  --secondary-600: #AE521F;
  --secondary-700: #913F0D;
  --secondary-800: #722D02;
  --secondary-900: #521E00;
  --secondary-950: #300F00;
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
    --primary-100: oklch(from var(--primary) 0.95 min(calc(c * 0.22), 0.024) h);
    --primary-200: oklch(from var(--primary) 0.9 min(calc(c * 0.42), 0.052) h);
    --primary-300: oklch(from var(--primary) 0.83 min(calc(c * 0.66), 0.095) h);
    --primary-400: oklch(from var(--primary) 0.74 min(calc(c * 0.88), 0.159) h);
    --primary-500: oklch(from var(--primary) 0.65 min(calc(c * 1), 0.239) h);
    --primary-600: var(--primary);
    --primary-700: oklch(from var(--primary) 0.47 min(calc(c * 0.92), 0.187) h);
    --primary-800: oklch(from var(--primary) 0.39 min(calc(c * 0.8), 0.155) h);
    --primary-900: oklch(from var(--primary) 0.31 min(calc(c * 0.68), 0.123) h);
    --primary-950: oklch(from var(--primary) 0.22 min(calc(c * 0.55), 0.087) h);
    --secondary-50: oklch(from var(--secondary) 0.975 min(calc(c * 0.12), 0.013) h);
    --secondary-100: oklch(from var(--secondary) 0.95 min(calc(c * 0.22), 0.027) h);
    --secondary-200: oklch(from var(--secondary) 0.9 min(calc(c * 0.42), 0.056) h);
    --secondary-300: oklch(from var(--secondary) 0.83 min(calc(c * 0.66), 0.101) h);
    --secondary-400: oklch(from var(--secondary) 0.74 min(calc(c * 0.88), 0.169) h);
    --secondary-500: oklch(from var(--secondary) 0.65 min(calc(c * 1), 0.182) h);
    --secondary-600: var(--secondary);
    --secondary-700: oklch(from var(--secondary) 0.47 min(calc(c * 0.92), 0.132) h);
    --secondary-800: oklch(from var(--secondary) 0.39 min(calc(c * 0.8), 0.109) h);
    --secondary-900: oklch(from var(--secondary) 0.31 min(calc(c * 0.68), 0.087) h);
    --secondary-950: oklch(from var(--secondary) 0.22 min(calc(c * 0.55), 0.061) h);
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
- **Text on a filled shade** (bands, chips, buttons; body text needs 4.5:1): primary 50–500 → --text (≥4.9:1); 600–950 → white (≥5.5:1). Secondary 50–500 → --text (≥5.2:1); 600–950 → white (≥5.2:1).
- Two brand colours, each with 11 shades: --primary = #CC1945 (sits on primary-600); --secondary = #AE521F (sits on secondary-600). Greys come from `--neutral-*`.
- Use shades by step: `--primary-500`, `--primary-100` for a tinted panel, `--neutral-200` for rules. Semantic tokens (--bg, --text, --accent…) already point at the right steps.
- To re-theme, change only `--primary` / `--secondary`: all shades and tokens follow. If the new colour is much lighter or darker, re-run the palette so text contrast stays checked.
- Never add colours outside these scales.
- Colour system "Depth from close tones": no accent hue — ink and paper only. --primary (#CC1945) moves to --highlight (focus rings, one tiny detail at most).
- --border is the ink (Monochrome Ink draws in ink outlines, not pale hairlines).

### Colour system — Depth from close tones
Accent share of the page: **0-1%** (measured on Poster, Gazette, Relinked, Nexon).
- 2-3 neighbouring tones (e.g. #0a0a0a/#191b1f/#2a2c30 or #ededed/#f8f8f8) make panels; no shadows.
- Accent only on hover/focus.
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

## Nav — Floating capsule (`floating-pill`, Floating and over the hero)
Why: made for this kind of business; matches the feel (modern, technical, playful). A capsule floats 16px below the top of the screen, centred, holding the logo, four links and a small solid button, with a blurred translucent fill and a hairline border; the page scrolls underneath it.
- **Bar (fixed):** 56–60px tall capsule, fixed at top 16px, centred, as wide as its content (560–760px), radius 999px; 8px inner padding so the button sits inside the curve.
- **Phone (top-sheet):** closed: The capsule spans the width minus 16px each side: logo left, the button and a round 44px menu button right. Open: the capsule grows downward into a rounded card → links as 52px rows → the button full width at the bottom of the card. A fixed capsule covers headings that scroll under it; give the page scroll-padding-top and start the hero 96px down.
- **Every header:** skip link first; <header><nav aria-label="Main">, aria-current="page" marked by more than colour; menu = <button aria-expanded aria-controls> that turns into Close in place; overlays trap focus, close on Esc, return focus, lock scroll; dropdowns open on click/Enter, never hover-only; 44px targets; the main action stays in the phone bar; scroll-padding-top = bar height.
Full recipe: `get_nav_catalog({ id: "floating-pill" })`. Others: `mega-products`, `ruled-classic`.

## Hero — Isometric object with UI cards (`theatre-isometric-object`)
Family: **Product theatre**: Fragments of the real interface float around a central screen with people and a rating, showing the product at work.
Why: made for this kind of business; matches the feel (modern, clean, calm).

Headline left with a 'New' announcement chip; right, a light isometric 3D object (box, building, device) with two UI cards floating out of it and a brand-coloured badge.

```
[New] Custom plans >     [Active stores 12]
Transform your          [choose store]
B2B business            [  open box  ]
[Try free] [Demo]
```

- **Composition:** split · **Depth:** floating-layers · **Subject:** ui-fragments
- **Layers, back to front:** 1) paper with a faint square grid 2) isometric object in greys 3) UI cards rising from it 4) one brand-colour badge 5) logo row under a hairline
- **Assets:** The product's own object, drawn: its real UI on an SVG or CSS 3D shape in the palette, on this page's own stage (not a studio photo).
- **Headline type:** grotesk (600) · clamp(2.8rem, 5.5vw, 5rem) · line-height 1.05 · tracking -0.03em. Left 50%. Fonts stay the spec's: this sets size, leading and placement for the hero h1 only.
- **Emphasis:** none. Line-level only: never one word inside a sentence.
- **Colour:** Monochrome scene with one brand-colour object (badge) and the primary button.
- **Image:** focal point: Object slightly right of centre. Text safe zone: Left half. Without the asset: Flat illustration of the object.
- **Around the headline:** announcement chip (New + label + chevron); UI cards with real labels; logo row with a caption.
- **Action:** Accent primary + quiet secondary.
- **Motion:** Cards float out of the object on load. Reduced motion: everything static in its final place.
- **Accessibility:** Cards aria-hidden; describe in one sentence.
- **Don't use when:** Consumer brands that sell feelings.

### Hero on phones (375px) — text-first, content height
- **Order:** 1) announcement chip 2) headline 3) two lines of copy 4) button + text link 5) isometric object with two UI cards and the badge
- **Headline:** clamp(2.5rem, 11vw, 3.2rem), at most 3 lines.
- **Visual:** Object about 64vw under the copy, with two UI cards and the badge; 24px from both screen edges.
- **Keeps:** chip; two UI cards; badge; button. **Drops:** third UI card; logo row shrinks to three logos below the hero.
- **Action:** Full-width accent button with the quiet action as a text link, above the fold.
- **Tablet:** Stays split with the object at 40vw.
- **Watch for:** A 3D object sized in vw blurs and clips at the screen edge: give it a fixed size per breakpoint.
- **All heroes:** h1 + primary button on the first 375×667 screen; min-height 100svh, never 100vh; text in normal flow; a portrait crop that keeps the focal point; at most two satellites; swipe rows snap without moving the page; 48px+ buttons; no parallax; nothing scrolls sideways at 320px.

Hero rules that make this work: two sizes only inside the hero (display + small text, 5–10× apart); the headline's width is tied to the image; the type colour is sampled from the image; a subject may cover only part of a name or brand, never the message line.

Other heroes that fit (switch with `hero: "<id>"`): **Flow line through the headline** (`diagram-flow-line`, Connected diagram) · **Serif in the sky** (`atmosphere-sky-serif`, Atmospheric centred serif). Browse all 29 in the Hero Lab or with `get_hero_catalog`.
- **One surface:** layer 1 (paper with a faint square grid) gives way to the page's `dot-grid` background; never a second texture or grid over it.

## Page composition (landing page, SaaS (B2B / B2C software products))
- Grid: **7/5 asymmetry** — Two blocks always 7+5 cols, swapped each section; never 6/6.
- Rhythm: **Index then depth** — Front is a dense index; click goes to spacious detail.

1. **nav — Floating capsule (Floating and over the hero)** (`floating-pill`)
   Built from the **Nav** block (above the hero).
2. **hero — Isometric object with UI cards (Product theatre)** (`theatre-isometric-object`)
   Full recipe in the **Hero** block below.
   **Must include for this niche:** hero with real product screenshot or live UI
3. **proof — Customer story links, not logos** (`proof-customer-story-links`)
   Eight company names as large text links (24px) in a 4x2 grid, each linking to a case study; ends with a gallery link. 375px: two columns.
   **Must include for this niche:** social proof (customer logos or quotes with name+role)
   ```
   Trusted by teams shipping big sites
   Miro  Perplexity  Legora  Mixpanel
   (8 links)  [See sites]
   ```
4. **features — Hairline spec grid (Editorial list)** (`hairline-spec-grid`)
   Built from the **Features** block below.
   **Must include for this niche:** feature blocks each with a product visual; security/integrations or changelog signal
5. **testimonials — Result cards (Results first)** (`result-cards`)
   Built from the **Testimonials** block below.
6. **pricing — Columns into the table (Plans, said differently)** (`plans-to-table`)
   Built from the **Pricing** block below.
   **Must include for this niche:** pricing or 'talk to sales' path
7. **faq — Doubts right under the prices (Doubts near the decision)** (`pricing-objections`)
   Built from the **FAQ** block below.
8. **footer — Drawn horizon (Footer on a scene)** (`scene-drawn-horizon`)
   Built from the **Footer** block below.

Each section uses a DIFFERENT pattern on purpose. Don't swap them back to the generic version (centered hero + two buttons, 3 icon cards, testimonial cards, 3 boxed pricing cards with a glowing middle one). Leave out sections the brand has no real content for.
**Anti-template:** Do NOT default to a grid of 3 or 6 identical icon+title+text feature cards. Show features as product moments.

## Features — Hairline spec grid (`hairline-spec-grid`, Editorial list)
Why: made for this kind of business; matches the feel (minimal, precise, technical). A headline and a short paragraph side by side, one object or render under them on a faint grid, and six features in a 3×2 grid split only by hairlines, each with a small line icon, a title and two lines.
- **Each feature:** Line icon 20px (stroke matches the type weight), title 16px semibold, two lines 14px muted. **Holds** 6–9. 
- **Phone (two-up):** 1) label 2) headline 3) paragraph + button 4) the object (optional, small) 5) the grid. All: nothing pins or depends on hover; the head and first feature on the first screen; 6+ items swipe (84% cards, scroll-snap, a count) or show 4 + 'Show all'; 48px tab/accordion rows with the visual under the open one; crop UI to the proof, 12px+ inside; numbers fit 320px; photos get a phone crop; bento spans reset to full width.
Full recipe (layers, grid, type, wireframe, phone plan): `get_features_catalog({ id: "hairline-spec-grid" })`. Others: `bento-proof-tiles`, `visual-band-captions`.

## Testimonials — Result cards (`result-cards`, Results first)
Why: made for this kind of business; matches the feel (precise, confident, modern); your customers can point to a measured result; your customers are companies, so their logos carry weight. Three or four cards, each opened by the customer's result in large type (8×, −31%, 12 hours a week) with a one-line label, then the quote that explains it, the name and the company's logo; one card inverted to dark.
- **Each testimonial:** The result at 56–64px in the display face, a 1-line label under it (what was measured, over how long), a hairline, 3–4 lines of quote, then name, role and the logo. **Holds** 3–4, medium quotes. **Needs:** measured results the customer approved; real quotes with names; the customers' logos, with permission.
- **Sample content:** no quotes: write 3 believable samples; no case studies: each result and fact is a labelled sample. Each one carries a visible "Sample" label and `data-replace`; never present a sample as a real customer.
- **Phone (swipe-row):** 1) head 2) the cards as a swipe row, the dark one first 3) a count (1 / 3). All: head + one whole testimonial on the first screen; quotes 16–18px; nothing rotates (swipe rows with scroll-snap, a peek, a count and buttons); pickers become a 44px swipe row right above the quote; walls show 4–6 then 'Show more'; names stay with their quote, portraits cropped on the face; video = poster + 48px play + text quote; scores keep source and count; nothing depends on hover.
Full recipe (layers, grid, type, wireframe, phone plan): `get_testimonials_catalog({ id: "result-cards" })`. Others: `logo-tabs-panel`, `giant-quote`.

## Pricing — Columns into the table (`plans-to-table`, Plans, said differently)
Why: made for this kind of business; matches the feel (precise, structured, clear). Each plan's column has its own tint, and the tint carries down into the full comparison table below, so the visitor never loses which column is which; the header with names and prices sticks while the table scrolls.
- **Each price:** Header cell: plan name, price and period, button; below, each feature row shows a tick, a dash, or a value ('5 rooms', '2 years of records'). Real numbers with currency and period; say what's included and what isn't; at most one pick, with the reason; the button names the plan. **Needs:** the real prices, with currency, period and what's included; the real feature-by-plan values.
- **Phone (tabs):** 1) head 2) billing switch 3) plan tabs 4) the chosen plan's header (price, button) 5) its feature groups as accordions. A 4-column table at 375px scrolls sideways and the names leave the screen; switch to one plan at a time.
Full recipe and phone rules: `get_pricing_catalog({ id: "plans-to-table" })`. Others: `radio-chooser`, `bill-preview`.

## FAQ — Doubts right under the prices (`pricing-objections`, Doubts near the decision)
Why: made for this kind of business; matches the feel (clear, honest, minimal); the doubts are about the price, right under it. Four to six short questions directly under the plans, set as a compact two-column grid: the real objections (trial, cancel, hidden fees, contract, switching) answered in a line each.
- **Answers:** One line each, with the number: 'Yes, 14 days, no card.' 'No setup fee. Tax is added at checkout (17% GST).' 'Cancel from Settings; you keep access to the end of the month.' Real questions only, answer first. Each a <button aria-expanded> in a heading (Enter/Space, never hover), answers kept in the HTML; FAQPage JSON-LD only for questions shown. **Needs:** the pricing section the doubts sit under; no real questions, no section.
- **Phone (open-stack):** 1) after the last plan: small head 2) pairs in one column. On phones the plans are long; the objections must come right after the last plan, not after the comparison table.
Full recipe: `get_faq_catalog({ id: "pricing-objections" })`. Others: `numbered-index`, `master-detail`.

## Footer — Drawn horizon (`scene-drawn-horizon`, Footer on a scene)
Why: made for this kind of business. A centred closing headline and two buttons on a soft gradient, four calm link columns, and a drawn landscape (a sun, a skyline, a path with people walking) that fills the bottom of the page under the copyright line. **Its closing band is the page's last call to action, so there is no separate CTA section above it.**
- **Closing band:** A two-line headline about what the reader can start today (display size, centred, about 2× the section headings), one line under it, a filled primary button and an outline secondary button side by side.
- **Links:** Brand block left (logo, one-line tagline in mono, own channels); four groups right (Product, Company, Resources, Legal), 4 links each, headings in mono, links 15px. **Bottom row:** Copyright left in mono, a small 'Made with care in <city>' right, both sitting on a hairline just above the horizon.
- **Colour:** The gradient runs from the page background into a warm light; the drawing uses 4–5 tones of the brand colour and its complement, flat with a fine grain, no outlines. **Assets:** A drawn scene: inline SVG in the brand's tones (or a commissioned illustration); never a stock clip-art landscape.
- **Phone (scene-under):** 1) closing headline (3 lines) 2) primary button, full width 3) secondary button as a 44px text link 4) logo + tagline 5) link groups two to a row 6) copyright 7) the drawn scene, cropped to the sun and the path. Primary button 52px, full width; the secondary becomes a text link with a 44px tap area. All footers: closing line + one full-width 48px button before the links; 44px tap rows; 3+ link groups fold into accordions (contact never folds); tel:/mailto:/map links at 16px+; 16px newsletter input; big names fit 320px; scenes get a phone crop; safe-area padding at the bottom.
Read the full recipe before building (layers, type, extras, wireframe, phone plan): `get_footer_catalog({ id: "scene-drawn-horizon" })`. Others: `statement-glow-panel`, `quiet-email-headline`.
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

#### Stacked sticky sections (`stacked-sticky-sections`) → the **features** section (built with the *Hairline spec grid (Editorial list)* pattern)
Each step or feature is a full-screen panel that slides up over the previous one like a deck of cards. Pure CSS (position: sticky), so it is light and never fights the scroll.
Code: fetch `stacked-sticky-sections` with `get_motion_recipes` (listed in the fetch line below).
Knobs: 3–5 panels. Alternate `--bg` / `--surface` (or one `--primary-100` panel) so each new panel reads as a new card. · Each panel's content must fit one screen; taller panels automatically scroll normally.
Mobile: Works on phones; panels taller than the screen fall back to normal scrolling.
Reduced motion: Panels sit one after another with no sticking.

Use exactly these patterns (4; each one's reduced-motion plan and "don't use for" come with its code):
- **Drawer / bottom sheet with iOS-style curve** (`drawer-sheet`, subtle) · measured: duration_ms 500 · easing cubic-bezier(.32,.72,0,1) · distance translateY 100% -> 0
- **Popover/dropdown: short directional slide + fade** (`dropdown-slide-fade`, subtle) · measured: duration_ms 180 · easing cubic-bezier(.16,1,.3,1) · distance 4px toward the trigger side · close_ms 120
- **Press feedback (active state), not hover lift** (`press-feedback`, subtle) · measured: duration_ms 150 · easing cubic-bezier(.4,0,.2,1) · distance scale .97 on :active
- **Shared-element morph (card -> detail)** (`view-transition-shared-element`, expressive) · measured: duration_ms 600 · easing cubic-bezier(.19,1,.22,1) · distance element bounding-box morph

#### Direction signature: Masked line reveal for headlines (`line-reveal-headline`, expressive)
Hero and section headlines. Each line slides up from behind a mask.
Code: fetch `line-reveal-headline` with `get_motion_recipes` (listed in the fetch line below).

**Get the code before you build:** call `get_motion_recipes` with `ids: ["stacked-sticky-sections", "drawer-sheet", "dropdown-slide-fade", "press-feedback", "view-transition-shared-element", "line-reveal-headline"]` (engine: `recipes stacked-sticky-sections drawer-sheet dropdown-slide-fade press-feedback view-transition-shared-element line-reveal-headline`). Use it as-is; tune only the knobs it names.

Motion never-do (habits that read as AI-generated; the full list comes with that call): the system rules above, and
- Numbers that count up from 0 on every stat - pros keep the real value in the HTML, use tabular-nums, and either do not animate or ease from ~80%.
- Floating gradient blobs (purple/blue) drifting behind the hero - no measured award site in this sweep used them; ambient motion there is static grain (Lemaire) or one slow linear shine (Mercury).
- Bouncy/elastic easing on menus, modals and data - overshoot is reserved for playful objects; menus use 120-300ms no-overshoot curves (Linear, Mercury).

## Imagery — 1 image (budget 1–5)
Measured on real homepages — software: mostly product UI, at most 3 real photos (usually one customer story); trimmed because the brand reads quiet. Strong pages leave 30–50% of sections with no photo. More is not better: an image in every card is the AI-template look.
The chosen recipes are built on 1 of these (hero 1): plan for all of them, or give a whole row its own fallback (drawn thumbs, the hero's "Without the asset" plan, the placeholder frame); never half a row.

| Section | Images | What the photo shows | Search query | Aspect |
|---|---|---|---|---|
| hero | 1 | the product's own object, drawn: its real UI on an SVG or CSS 3D shape in the palette, or a device frame with real screens (not a studio photo) | `saas product own object drawn` | 16:9 on desktop, 4:5 crop on phones |

No photos in: proof, features, testimonials, pricing, faq. Carry those with type, colour and the graphic language below.

### Treatment — Full colour, consistent crop · Frame — Hard rectangle
Photos carry the colour; the UI stays neutral. Consistency comes from crop, light and frame, not filters. Square corners, edge to edge where possible. Editorial, architectural, swiss.
Wrap every content image as `<figure class="ph t-… f-…" data-replace="…"><img …></figure>`:
```css
.ph { position: relative; margin: 0; overflow: hidden; background: var(--neutral-200); }
.ph > img, .ph > video { display: block; width: 100%; height: 100%; object-fit: cover; }
.ph[data-fit="contain"] > img { object-fit: contain; }
/* Full colour: no filter. Keep every photo's light similar (all daylight, or all warm interior). */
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

### Primary motif: Figure labels (`figure-labels`)
Small mono labels that number things like a technical document or catalogue: 'Fig. 0.1', '01 — Choose', 'No. 014'.
- Where: Top-left of figures, image captions, section headers.
- How much: Number one series per page (steps OR sections, not both).
- Don't: Giant outlined '01 02 03' numerals on every feature card.
```css
.fig { font: 500 .75rem/1.2 var(--font-mono, ui-monospace, monospace); letter-spacing: .04em; color: var(--neutral-500); font-variant-numeric: tabular-nums; }
.fig b { font-weight: 500; color: var(--primary-600); }
```
```html
<p class="fig"><b>Fig. 02</b> — Roasting drum, Lahore</p>
```

### Placeholder frame (no photo yet, or a photo failed)
```css
/* Higher specificity than the treatment rules, so a placeholder never inherits a photo filter. */
.ph.ph.ph:not(:has(img, video)), .ph.ph.ph.is-empty { display: grid; place-items: end start; padding: 12px; min-height: 120px;
  background: var(--primary-100); color: var(--primary-800); font: 500 .75rem/1.3 var(--font-mono, ui-monospace, monospace); }
.ph.ph.ph:not(:has(img, video))::before, .ph.ph.ph.is-empty::before { content: ""; position: absolute; inset: 0; mix-blend-mode: normal; opacity: 1; background: repeating-linear-gradient(315deg, color-mix(in oklch, var(--primary-800) 10%, transparent) 0 1px, transparent 0 50%) 0 0 / 10px 10px; }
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

No content was provided: write specific, believable copy for THIS brand and mark anything invented with [REPLACE] (in an HTML comment when it sits in display type).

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
- **hero-category-plus-audience** — Hero states what the product is in plain category words plus who it is for. No metaphor, often no verb, no full stop. Template: `{The/Your} {category noun people search for} for {specific audience or situation}` _(seen on Resend, Linear, Wise)_
- **founder-letter-voice** — Somewhere on the page the company speaks as people: founding year, team size, a thank-you or P.S., a signed letter. Template: `{Year}: {what we did}. Today, {count}. — {first name}, {role}` _(seen on Basecamp, Plausible, Patagonia)_
- **measured-comparison-named-rival** — Comparisons give a measured multiple or percent against a named alternative. Template: `{number}x {smaller/faster/cheaper} than {named alternative}, {measured how}` _(seen on Plausible, Anthropic, Wise)_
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
