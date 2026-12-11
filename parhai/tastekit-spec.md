# TasteKit spec — Parhai Foundation

**Brief:** "Parhai Foundation, a nonprofit running 38 girls' schools in rural Sindh since 2011, 6,400 students enrolled, donate monthly or give zakat"

**Command (variant 0, engine round two, main ceaa9d2):**

```
node tastekit-mcp/dist/cli.js decide "Parhai Foundation, a nonprofit running 38 girls' schools in rural Sindh since 2011, 6,400 students enrolled, donate monthly or give zakat"
```

The engine answer follows verbatim.

---

## What TasteKit decided
Niche: **Nonprofit / charity / NGO / foundation / cause** (research playbook applied; wrong? pass `niche` with the right id).

| Layer | Decision | Why |
|---|---|---|
| vibe | bold, urgent, confident | one of the feels that work for nonprofit / charity / ngo / foundation / cause sites, chosen for this brand (re-roll for another) |
| audience | Visitors need to feel the cause, believe the money is used well, and donate in seconds (often mobile, often monthly). | from the niche research |
| goal | Donate | what converts in this niche: Donate form on the first screen with preset amounts and a default of monthly giving |
| pageType | Landing page | fits what this kind of business needs |
| motion | subtle | trust comes from calm here; one signature moment is still allowed if you ask |
| theme | you decide | the direction's own default |
| style | none | most brands read best without a visual effect |
| direction | Monochrome Ink (monochrome-ink) | matches the feel you asked for: bold, confident |

Don't ask the user to confirm these before building: build, then show the page and this table. They can change any line in one sentence ("darker", "less motion", "more playful") or ask for another take (`variant: 1, 2…`). The runner-up direction is **Newsprint** (`newsprint`).

---

# Design spec — Monochrome Ink × Nonprofit / charity / NGO / foundation / cause
> Black, white and one sharp colour. High contrast, zero decoration.
> Feeling to aim for: A bold manifesto poster.
> Design DNA #1q7r1b1: fonts, colour mood and section patterns were chosen for THIS brand (seeded by product + brand), so another nonprofit / charity / ngo / foundation / cause gets a different combination. Pass `variant: 1, 2…` to re-roll.

## Niche: Nonprofit / charity / NGO / foundation / cause
Visitors need to feel the cause, believe the money is used well, and donate in seconds (often mobile, often monthly). Secondary audiences: volunteers, press, institutional funders, who look for financials, ratings and reports.
- Must have: mission statement in one sentence, donate button always visible (header), preset donation amounts with monthly toggle, impact numbers (with unit and year), stories with named people, transparency: rating badges, charity registration number, financials link, ways to get involved (volunteer, fundraise, partner), newsletter signup, privacy and cookie consent
- Niche components: donation form with presets + monthly toggle + Apple/Google Pay; matched-gift progress bar; impact counter with unit and year; rating badge row (only real ones: the bodies that register or rate charities where it works); registered charity number block; interactive project map
- What converts: Donate form on the first screen with preset amounts and a default of monthly giving; Rating badges + tax ID next to the form; One named story that makes the cost concrete; Alternate gift options (stock, DAF, check, international) in a secondary block
- **Caution:** No phone number in the brief: where this playbook says "with phone" or a recipe adds a `tel:` link, use the booking or contact action instead and ask the client for a number. Never invent one.
- **Caution:** Ratings and seals: only real ones from bodies that rate this organisation in its own country (a registration number, an audited-accounts link); no US charity ratings for a non-US cause.

Build ONLY from this spec. When something isn't covered, decide in the spirit of the direction, not from habit.

## Brief
- **Product:** Parhai Foundation, a nonprofit running 38 girls' schools in rural Sindh since 2011, 6,400 students enrolled, donate monthly or give zakat
- **Audience:** Visitors need to feel the cause, believe the money is used well, and donate in seconds (often mobile, often monthly).
- **Goal:** Donate
- **Feel:** bold, urgent, confident
- **Theme:** light · **Motion:** subtle · **Stack:** single HTML file

## Typography
- Display: **Schibsted Grotesk** (headlines; grotesque, google, OFL) — Built for a Nordic media group; sturdy at 600–900 headlines with -0.02em.
- Body: **Newsreader** (text & UI; transitional (news), google, OFL) — opsz 6–72; text and display in one file. A strong Lora replacement.
- Mono: **Martian Mono** (code / data / labels; wide mono, google, OFL) — Seen on bun.sh. wdth 75–112.5; great for tags and numbers.
- Why this pair: newsroom grotesk headlines + reading serif body
- Setting: display weight 600, tracking -0.05em, case none · body 16px / 1.45 · labels: Schibsted Grotesk 12px uppercase 0.08em 700
- Type scale: perfect-fifth (ratio 1.5) — Bold brand, food & beverage, fitness, creative agency
- Load:
  `<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=Schibsted+Grotesk:ital,wght@0,600;0,700;1,600;1,700&family=Newsreader:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Martian+Mono:wght@400;500&display=swap" rel="stylesheet">`
- **Weights loaded:** Schibsted Grotesk 600/700 · Newsreader 400/500/600 · Martian Mono 400/500. Any other weight named below means the nearest of these (no faux bold).

### Type system — Giant wordmark, then a hard drop
Measured from real templates: Gazette, Lumark, Jordon, Sweet Spot, Poster. Its exact CSS is in the Tokens block below — use it as-is.
- h1: clamp(4.5rem, 16vw, 17rem), weight 600, line-height 0.85, tracking -0.05em
- h2: clamp(1.75rem, 3vw, 2.75rem), weight 600, tracking -0.02em · body 16px / 1.45, weight 400
- Scale: Two sizes only for display: the giant hero word(s) and a modest section size. No mid-size slogans anywhere.
- **Headline copy:** Hero = the brand/product name or a 1-2 word label (may break across 2 lines, optional ® or index number). Section heads = 1-3 words, a plain noun ('Menu', 'Visit').
- Let the hero word touch or bleed past the container edge.
- Body copy stays small and calm next to it.
- **Size owners:** hero h1 → the Hero block's size (clamp(3rem, 7vw, 6.5rem)); footer → `quiet-email-headline` sizes its own brand block (no giant footer repeat); every other heading → this system.

### Section labels — No label — plain noun heading
drop eyebrows entirely; the section heading is one plain noun ('Menu', 'Latest'). (Instead of letter-spaced tiny-caps eyebrows.)

### Emphasis — One phrase at a huge size, hanging off the edge
A single 1-2 word phrase (CTA or section opener) at 8rem with -0.05em tracking, overhanging the left margin, above normal-size copy.
The ONLY emphasis device in section headlines (the hero follows its recipe, always line-level). Never italicise, recolour or swap the font of a single word inside a sentence.

Optional extra signature (once at most): **Stacked condensed caps**.
Typography rules:
- Never ship a page whose ONLY families are from the overused list. At least the display face must have overuse 'low' (or 'medium' with a configured variable axis).
- Use at most 2 families plus 1 optional mono/label accent. A single superfamily (e.g. IBM Plex, Red Hat, Mona/Hubot, Bespoke, EB Garamond) counts as one.
- Contrast must be on at least two axes between display and body: classification (serif vs sans), width (condensed/extended vs normal), weight (≥300 units apart) or case. Two similar geometric sans faces together is a failure.
- Display sizes use fluid clamp() and come from the spec's Type system (measured from real templates): either one giant moment (12–18vw wordmark) with modest headings everywhere else, or a strict small modular scale. Never every heading at big-slogan size.
- Tracking scales inversely with size: body 0; 32–64px −0.01 to −0.02em; 64px+ −0.02 to −0.04em (grotesks), −0.01em max for high-contrast serifs (hairlines crowd).
- Direction's type attitude (applied to THESE fonts): Headlines in the display font 900, very tight (-0.045em), huge.

If the user dislikes the fonts, offer these alternatives: Gloock + Libre Franklin · Ortica + Switzer (or call get_design_spec with a new `variant`).
- Size curve (median of real sites, for every size you set, including the mobile size of each headline): 24px → 1.25 / 0 · 32px → 1.23 / 0 · 40px → 1.2 / 0 · 56px → 1.1 / -0.01em · 72px → 1.05 / -0.02em · 96px → 1 / -0.018em · 128px → 0.9 / -0.008em (line-height / tracking). Body: 16–18px at 1.5.

## Tokens
```css
:root {
  /* Brand colours: change these and every shade + token follows. */
  --primary: #DE1D46;
  --secondary: #B75E2A;
  --neutral-tint: #898065;
  /* Shades (fallback values; derived live below where supported) */
  --primary-50: #FFF4F4;
  --primary-100: #FEE8E8;
  --primary-200: #FFD1D1;
  --primary-300: #FFAFB0;
  --primary-400: #FF7C84;
  --primary-500: #F83E5A;
  --primary-600: #DE1D46;
  --primary-700: #AB0130;
  --primary-800: #850023;
  --primary-900: #600017;
  --primary-950: #3A000A;
  --secondary-50: #FFF4EF;
  --secondary-100: #FFEADF;
  --secondary-200: #FED4BF;
  --secondary-300: #F7B796;
  --secondary-400: #E69368;
  --secondary-500: #CF7341;
  --secondary-600: #B75E2A;
  --secondary-700: #8F410C;
  --secondary-800: #702F01;
  --secondary-900: #512000;
  --secondary-950: #301000;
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
  --accent: var(--primary-600);
  --accent-text: #FFFFFF;
  --highlight: var(--primary-700);
  --accent-ink: var(--primary-700);
}
@supports (color: oklch(from red l c h)) {
  :root {
    --primary-50: oklch(from var(--primary) 0.975 min(calc(c * 0.12), 0.012) h);
    --primary-100: oklch(from var(--primary) 0.95 min(calc(c * 0.22), 0.024) h);
    --primary-200: oklch(from var(--primary) 0.9 min(calc(c * 0.42), 0.052) h);
    --primary-300: oklch(from var(--primary) 0.83 min(calc(c * 0.66), 0.094) h);
    --primary-400: oklch(from var(--primary) 0.74 min(calc(c * 0.88), 0.159) h);
    --primary-500: oklch(from var(--primary) 0.65 min(calc(c * 1), 0.237) h);
    --primary-600: var(--primary);
    --primary-700: oklch(from var(--primary) 0.47 min(calc(c * 0.92), 0.188) h);
    --primary-800: oklch(from var(--primary) 0.39 min(calc(c * 0.8), 0.156) h);
    --primary-900: oklch(from var(--primary) 0.31 min(calc(c * 0.68), 0.124) h);
    --primary-950: oklch(from var(--primary) 0.22 min(calc(c * 0.55), 0.088) h);
    --secondary-50: oklch(from var(--secondary) 0.975 min(calc(c * 0.12), 0.013) h);
    --secondary-100: oklch(from var(--secondary) 0.95 min(calc(c * 0.22), 0.027) h);
    --secondary-200: oklch(from var(--secondary) 0.9 min(calc(c * 0.42), 0.057) h);
    --secondary-300: oklch(from var(--secondary) 0.83 min(calc(c * 0.66), 0.103) h);
    --secondary-400: oklch(from var(--secondary) 0.74 min(calc(c * 0.88), 0.171) h);
    --secondary-500: oklch(from var(--secondary) 0.65 min(calc(c * 1), 0.177) h);
    --secondary-600: var(--secondary);
    --secondary-700: oklch(from var(--secondary) 0.47 min(calc(c * 0.92), 0.128) h);
    --secondary-800: oklch(from var(--secondary) 0.39 min(calc(c * 0.8), 0.106) h);
    --secondary-900: oklch(from var(--secondary) 0.31 min(calc(c * 0.68), 0.084) h);
    --secondary-950: oklch(from var(--secondary) 0.22 min(calc(c * 0.55), 0.059) h);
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
  --font-display: "Schibsted Grotesk", system-ui, sans-serif;
  --font-body: "Newsreader", Georgia, serif;
  --font-mono: "Martian Mono", ui-monospace, monospace;
  --radius: 0px;
  --radius-button: 0px;
  --radius-input: 0px;
  --radius-card: 0px;
  --radius-image: 0px;
  --radius-pill: 999px;
  --control-sm: 36px;
  --control-md: 44px;
  --control-lg: 48px;
  --control-px: 20px;
  --input-h: 48px;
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
h1, .display { font-family: var(--font-display); font-size: clamp(4.5rem, 16vw, 17rem); font-weight: 600; line-height: 0.85; letter-spacing: -0.05em; text-wrap: balance; font-synthesis: none; }
h2 { font-family: var(--font-display); font-size: clamp(1.75rem, 3vw, 2.75rem); font-weight: 600; line-height: 1.05; letter-spacing: -0.02em; text-wrap: balance; font-synthesis: none; }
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
- **Text on a filled shade** (bands, chips, buttons; body text needs 4.5:1): primary 50–500 → --text (≥4.9:1); 600–950 → white (≥4.8:1). Secondary 50–500 → --text (≥5.2:1); 600–950 → white (≥4.5:1).
- Two brand colours, each with 11 shades: --primary = #DE1D46 (sits on primary-600); --secondary = #B75E2A (sits on secondary-600). Greys come from `--neutral-*`.
- Use shades by step: `--primary-500`, `--primary-100` for a tinted panel, `--neutral-200` for rules. Semantic tokens (--bg, --text, --accent…) already point at the right steps.
- To re-theme, change only `--primary` / `--secondary`: all shades and tokens follow. If the new colour is much lighter or darker, re-run the palette so text contrast stays checked.
- Never add colours outside these scales.
- --border is the ink (Monochrome Ink draws in ink outlines, not pale hairlines).

### Colour system — Accent + ink of the same hue family
Accent share of the page: **5-10%** (measured on Homvix, Techio, Dwellis, Hairflow).
- The dark ink is a deep version of the accent's hue (olive ink for lime, midnight for sky, chocolate for sand).
- The ink is used as an inverted band (testimonials/footer) with the accent as text on it.
- Muted text = the text colour at 60–80% opacity (or --muted). Separate sections with 1px hairlines / close tones; black/white inversion is this direction's rhythm, so inverted bands may repeat, but never two in a row and never more than one section in three.

## Shape & components
- Buttons: **square (0px) buttons** · inputs 0px · cards 0px · images 0px (from the direction). Use these four radii and the pill only; no other values.
- Control heights: sm 36px (nav, inline) · md 44px (default) · lg 48px (hero / main CTA) · inputs 48px. Horizontal padding 16/20/24px. One primary button per view; the second action is outline, text link or ghost.
- Spacing: 4px base, steps 4 · 8 · 12 · 16 · 24 · 32 · 48 · 64 · 96px. Section gap 96px (desktop) / 56px (mobile).
- Elevation — **hairline**:
  - Separate surfaces with 1px hairlines (--border) and close background tones, not shadows.
  - Measured: 55% of real sites build depth this way; only 2% shadow ordinary cards.
- Direction notes: radius 0; borders 1px solid var(--text) — full contrast borders; shadows none

## Layout
- Black/white section inversion as the main rhythm device.
- The accent colour appears in max 3 places on the whole page.
- Big numbered statements instead of feature cards.
- **Accent budget (3 places) beats the recipes:** recipes below that each ask for the accent (a nav button, units, rings, arrows, underlines) share these 3. Spend them on the main action first, then the one or two things the page is about; everything else uses ink or a primary shade.

## Nav — Logo left, links right, one button (`ruled-classic`, One bar, done right)
Why: made for this kind of business. The classic bar with the slop taken out: the wordmark left, four or five links and one solid button right, a hairline under it, the current page underlined, and the button still there on phones next to the word Menu.
- **Bar (sticky):** 72–80px tall, content width (the page's container, not edge to edge on wide screens); wordmark in the first columns, links grouped at the right with the button last; sticky, gaining the hairline and a solid background after 8px of scroll.
- **This brief adds:** a Donate button always visible, phones too.
- **Phone (drawer):** closed: Wordmark left; the primary button (36–40px tall, short label like 'Book') and a 'Menu' button right. Open: close button where Menu was → links as 56px rows with the current one marked → a secondary link (sign in, call) → the primary button full width at the bottom. Squeezing five links and the button into 375px; the button disappears into the menu and the bar is just a logo and a hamburger.
- **Every header:** skip link first; <header><nav aria-label="Main">, aria-current="page" marked by more than colour; menu = <button aria-expanded aria-controls> that turns into Close in place; overlays trap focus, close on Esc, return focus, lock scroll; dropdowns open on click/Enter, never hover-only; 44px targets; the main action stays in the phone bar; scroll-padding-top = bar height.
Full recipe: `get_nav_catalog({ id: "ruled-classic" })`. Others: `side-panel-chapters`, `slim-autohide`.

## Hero — Claim with a ruled number row (`claim-big-numbers-rule`)
Family: **Claim with a proof shelf**: A centred claim over a soft glow, and below it a shelf of live numbers drawn as small charts instead of a screenshot.
Why: made for this kind of business; matches the feel (confident, editorial, minimal).

Headline left-aligned at the top; under a long hairline, three or four huge numbers with superscript units and two-line labels do the convincing.

```
We are pioneers in quiet software.   [Talk to us]
——————————————————————————
1M+      4.9/5     80%      99%
```

- **Composition:** stack · **Depth:** type-only · **Subject:** none
- **Layers, back to front:** 1) paper 2) headline 3) hairline 4) number row
- **Assets:** No photos needed: the hero is type, CSS art or a diagram.
- **Headline type:** light grotesk (300) for numbers, regular for headline · clamp(3rem, 7vw, 6.5rem) · line-height 1.0 · tracking -0.04em. Headline top-left, numbers in equal columns. Fonts stay the spec's: this sets size, leading and placement for the hero h1 only.
- **Emphasis:** Superscript unit (/5, %, +) in the accent. Line-level only: never one word inside a sentence.
- **Colour:** Ink on paper, accent only on units.
- **Image:** focal point: —. Text safe zone: —. Without the asset: —.
- **Around the headline:** number row; logo strip.
- **Action:** Button beside the headline.
- **Motion:** Numbers ease up once on view from ~80% of their value (never from 0), or stay still. Reduced motion: everything static in its final place.
- **Accessibility:** Numbers read with units.
- **Don't use when:** Brands without verifiable numbers.

### Hero on phones (375px) — text-first, content height
- **Order:** 1) headline (the argument) 2) button 3) hairline 4) numbers as a 2 × 2 grid
- **Headline:** clamp(2rem, 9vw, 2.6rem), at most 5 lines.
- **Visual:** No image: numbers at about 17vw in a 2 × 2 grid, labels on two lines.
- **Keeps:** all four numbers. **Drops:** logo strip moves below the hero.
- **Action:** The button moves from beside the headline to under it, full width, above the fold.
- **Tablet:** Numbers in one row of four at 9vw.
- **Watch for:** Four 130px numbers need 1100px in a row: at phone width use 2 × 2 and size them so '412+' fits half the screen.
- **All heroes:** h1 + primary button on the first 375×667 screen; min-height 100svh, never 100vh; text in normal flow; a portrait crop that keeps the focal point; at most two satellites; swipe rows snap without moving the page; 48px+ buttons; no parallax; nothing scrolls sideways at 320px.

Hero rules that make this work: two sizes only inside the hero (display + small text, 5–10× apart); the headline's width is tied to the image; the type colour is sampled from the image; a subject may cover only part of a name or brand, never the message line.

Other heroes that fit (switch with `hero: "<id>"`): **Faces over the proof band** (`peek-over-stat-band`, Peek over the band) · **Serif in the sky** (`atmosphere-sky-serif`, Atmospheric centred serif). Browse all 29 in the Hero Lab or with `get_hero_catalog`.

## Page composition (landing page, Nonprofit / charity / NGO / foundation / cause)
- Grid: **7/5 asymmetry** — Two blocks always 7+5 cols, swapped each section; never 6/6.
- Rhythm: **Sticky stack** — Sections stick and overlap like cards. Stick only sections that fit one screen and hold nothing focusable: here **stats**, **story**, **proof**, **cta**; every other section scrolls normally (forms, grids, lists and accordions never stick, or their bottoms hide). Desktop (≥1024px) only, none under reduced motion.

1. **nav — Logo left, links right, one button (One bar, done right)** (`ruled-classic`)
   Built from the **Nav** block (above the hero).
2. **hero — Claim with a ruled number row (Claim with a proof shelf)** (`claim-big-numbers-rule`)
   Headline left-aligned at the top; under a long hairline, three or four huge numbers with superscript units and two-line labels do the convincing. Full recipe in the **Hero** block below.
3. **testimonials — Case story panel (Results first)** (`case-story-panel`)
   Built from the **Testimonials** block below.
4. **pricing — What each amount does (Passes, tickets and amounts)** (`donation-amounts`)
   Built from the **Pricing** block below.
   **Must include for this niche:** donate button always visible (header); preset donation amounts with monthly toggle
5. **stats — A map of where (Numbers on pictures)** (`map-counts`)
   Built from the **Stats** block below.
   **Must include for this niche:** impact numbers (with unit and year)
6. **story — Quote broken into stacked short lines** (`story-stacked-quote-lines`)
   Founder quote broken into 5-7 short lines at 6vw, left aligned in cols 2-9, attribution 14px mono; no card, no avatar. 375px: 9vw, full width.
   **Must include for this niche:** mission statement in one sentence; stories with named people
   ```
   "Short line
   another short line
   and another"  - Name
   ```
7. **proof — Count + partner logo grid** (`proof-partner-count-logo-grid`)
   Large numeral (96px) with label, then a 6-col grid of monochrome logos 48px high; below it a plain text list of the same names for accessibility. 375px: 3 columns.
   **Must include for this niche:** transparency: rating badges, charity registration number, financials link
   ```
   21 partners
   [logo][logo][logo][logo][logo]
   + text list duplicate
   ```
8. **features — Colour blocks (Bento of real things)** (`bento-colour-blocks`)
   Built from the **Features** block below.
   **Must include for this niche:** ways to get involved (volunteer, fundraise, partner)
9. **team — Team grouped by role (Credentials first)** (`care-team-by-role`)
   Built from the **Team** block below.
10. **cta — Same single button repeated** (`cta-repeated-single-button`)
   One high-contrast button repeated at 3-4 points in the page, same label every time, never a secondary. 375px: full width.
   **Must include for this niche:** newsletter signup
   ```
   [ Donate ] after each section
   ```
11. **footer — The email is the headline (One quiet line)** (`quiet-email-headline`)
   Built from the **Footer** block below.

Each section uses a DIFFERENT pattern on purpose. Don't swap them back to the generic version (centered hero + two buttons, 3 icon cards, testimonial cards, 3 boxed pricing cards with a glowing middle one). Leave out sections the brand has no real content for.
**Anti-template:** Do NOT default to a grid of 3 or 6 identical icon+title+text feature cards. Show features as product moments.

## Stats — A map of where (`map-counts`, Numbers on pictures)
Why: made for this kind of business; matches the feel (confident, established, technical). A dot map of the country or city with a pin for each place and its count, the total set large beside the map, and the places as a list for anyone who'd rather read.
- **Each figure:** Pin: a 10px dot with a ring; city name 14px and count in mono beside it; the total at 72–96px. **Honest:** Only open places; 'coming soon' places are drawn hollow and labelled so. Unit and period on every figure; no '10K+' habit. **Needs:** the real figures, each with unit, period and source; every place with its count; none to give, drop the section.
- **Phone (stack):** 1) total 2) the map at 4:3 3) the places as rows: city, count, link. Pins on a 335px map are 6px apart; never rely on tapping pins.
Full recipe: `get_stats_catalog({ id: "map-counts" })`. Others: `one-giant-figure`, `head-beside-grid`.

## Features — Colour blocks (`bento-colour-blocks`, Bento of real things)
Why: made for this kind of business; matches the feel (playful, friendly, warm). Five or six tiles in different soft colours, each with a bold title, one line and a drawing or cut-out that breaks the tile's edge, set inside one rounded panel.
- **Each feature:** Bold title (2 lines max) top-left, one line under it, the drawing bottom-right; one tile may hold a small real UI chip instead of a drawing. **Holds** 4–6. **Assets:** Drawings in one style (inline SVG or commissioned), never mixed stock clip-art.
- **Phone (stack):** 1) head 2) the tiles in their reading order, tall ones first. All: nothing pins or depends on hover; the head and first feature on the first screen; 6+ items swipe (84% cards, scroll-snap, a count) or show 4 + 'Show all'; 48px tab/accordion rows with the visual under the open one; crop UI to the proof, 12px+ inside; numbers fit 320px; photos get a phone crop; bento spans reset to full width.
Full recipe (layers, grid, type, wireframe, phone plan): `get_features_catalog({ id: "bento-colour-blocks" })`. Others: `service-index-rows`, `big-numeral-tiles`.

## Testimonials — Case story panel (`case-story-panel`, Results first)
Why: made for this kind of business; matches the feel (confident, precise, trustworthy); your customers can point to a measured result. One wide panel tells a single customer's story: their photo on one side, and on the other the logo, the result as the headline, three facts, a quote and a link to the full story; logos above it switch to the next customer.
- **Each testimonial:** Logo (24px tall), the result written as a headline at 32–40px ('Daftar cut month-end from 9 days to 2'), three facts in a row (industry, team size, time with us), a 2–3 line quote with the name, then 'Read the story →'. **Holds** 1–4, medium quotes. **Needs:** measured results the customer approved; photos of the customer where it happened; the customers' logos, with permission; real quotes with names.
- **Phone (one-at-a-time):** 1) head 2) the logo tabs as a swipe row 3) the photo, 16:10 4) the headline result 5) the 3 facts, stacked 6) the quote and name 7) the link. All: head + one whole testimonial on the first screen; quotes 16–18px; nothing rotates (swipe rows with scroll-snap, a peek, a count and buttons); pickers become a 44px swipe row right above the quote; walls show 4–6 then 'Show more'; names stay with their quote, portraits cropped on the face; video = poster + 48px play + text quote; scores keep source and count; nothing depends on hover.
Full recipe (layers, grid, type, wireframe, phone plan): `get_testimonials_catalog({ id: "case-story-panel" })`. Others: `photo-strip-quote`, `framed-letter`.

## Team — Team grouped by role (`care-team-by-role`, Credentials first)
Why: made for this kind of business; the credentials are the reason to trust them. Staff grouped as the visitor meets them (Dentists, Hygienists, Front desk), each group a labelled row of small faces with name and one credential line.
- **Honest:** real names, roles, credentials; never stock or AI faces. No photos given: initials or words, not faces. **Needs:** the real qualifications and registration numbers.
- **Phone (open-stack):** head → each group: label, then people as rows of face + name + credential.
Full recipe: `get_team_catalog({ id: "care-team-by-role" })`. Others: `values-and-team`, `initials-monograms`.

## Pricing — What each amount does (`donation-amounts`, Passes, tickets and amounts)
Why: made for this kind of business; it's a cause, so each amount should say what it does. Preset amounts as big buttons, each saying what it pays for ('Rs 5,000 keeps a girl in school for a month'), a once/monthly switch and a field for any amount.
- **Each price:** Amount button: the amount large and what it does in one line; the chosen one filled; the button repeats the choice ('Give Rs 5,000 monthly'). Real numbers with currency and period; say what's included and what isn't; at most one pick, with the reason; the button names the plan. **Needs:** what each amount actually pays for.
- **Phone (stack):** 1) head 2) 16:9 photo 3) once/monthly switch 4) amounts (2×2) 5) any amount 6) the button 7) the line on where money goes. Meanings disappear first when squeezed; they're the reason to give, keep them.
Full recipe and phone rules: `get_pricing_catalog({ id: "donation-amounts" })`. Others: `one-price`, `split-two`.

## Footer — The email is the headline (`quiet-email-headline`, One quiet line)
Why: matches the feel (minimal, confident, editorial). The footer is one huge line: the contact email in the display face at the largest size on the page, with an underline that draws in on hover, and a small row of social links and the copyright under it.
- **Closing band:** The email address itself, preceded by a 3-word label.
- **Links:** No link groups: 3–4 social links as words in the small row. **Bottom row:** Location, copyright and a credit in one mono row.
- **Colour:** Text colour on the page colour; the underline in the accent.
- **Phone (one-column):** 1) label 2) the email, broken at the @ onto two lines 3) availability 4) socials as 44px rows 5) copyright row. The whole email is one mailto: link; on phones it breaks after the @ (a <wbr> or two spans) so it never overflows. All footers: closing line + one full-width 48px button before the links; 44px tap rows; 3+ link groups fold into accordions (contact never folds); tel:/mailto:/map links at 16px+; 16px newsletter input; big names fit 320px; scenes get a phone crop; safe-area padding at the bottom.
Read the full recipe before building (layers, type, extras, wireframe, phone plan): `get_footer_catalog({ id: "quiet-email-headline" })`. Others: `name-cropped-baseline`, `statement-glow-panel`.
- **For this brief:** No email in the brief: use the client's real address (ask for it); never invent one. Social links only for accounts the client names (none in the brief): leave them out or ask.

## Responsive
- Design at 375px and 1440px; check 768px and 1024px too (the two widths real sites break at most: 82% and 89%). Breakpoints are Tailwind v4's defaults: sm 640, md 768, lg 1024, xl 1280.
- Grids: 3-up → 2-up at md → 1-up below md. Never squeeze 3 columns into a phone.
- Rows that don't fit (logo strips, tabs, product rows, pricing comparison) become a horizontal scroll-snap row with the next item peeking, not a wrapped pile.
- Every tap target is at least 44px tall. Small (sm) buttons and icon buttons keep a 44px hit area with padding or a ::before overlay.
- Section spacing: 96px on desktop, 56px under md. Side padding 20–24px on phones.
- Headlines step down with clamp(), and line-height loosens as size drops (see the size curve in Typography). Never set the mobile h1 at the desktop line-height.
- Images keep their aspect ratio and crop with object-fit; full-bleed bands stay full-bleed, framed images keep their radius.

## Components
- Buttons are solid black rectangles that invert on hover.
- Hover on rows inverts the whole row.

## Motion — subtle
### Motion system — Kinetic type / music
Easing: power3.out for chars, linear for loops. Duration: .6-.7s per char with 20ms stagger, 20-30s marquees. What moves: type (char cascades, scramble on nav), marquees, background colour flips, a slow gradient behind the release artwork. What never moves: tour dates/ticket links, the player controls. Signature moment: the artist name cascading in once, then a marquee of release dates.
Seen on: codrops TextCharacterAnimations, locomotive.ca (randomised char sequences).
- **One easing for the whole page:** `cubic-bezier(0.87, 0, 0.13, 1)`. Exits are faster than entrances (≈ ⅓ of the entrance time).
- Measured on 631 professional interactions: hovers 300–600ms (median 500), clicks 262–475ms (median 300). Text and images may take 0.8–1.2s; UI feedback never more than 300ms.
- Reveal 1–3 moments per page, not every section. Above-the-fold content is visible on first paint (animate it on load only if it stays readable, never from opacity 0 waiting for scroll).
- Hover: change something INSIDE a still frame (label roll, fill sweep, image zoom 1.03–1.1 inside overflow:hidden), not lift + shadow on the card.

Use exactly these patterns (2; each one's "don't use for" comes with its code):
- **CSS marquee that respects the user** (`marquee-css`, subtle) · measured: duration_ms 30000 · easing linear · distance -50% of a duplicated track · speed ~40-60px/s
  Reduced motion: Stops and wraps as normal text (WCAG 2.2.2: moving content over 5s needs a pause - hover/focus pause plus reduced-motion stop covers it).
- **Button fill sweeps in from the bottom** (`button-fill-sweep`, subtle) · measured: duration_ms 500 · easing cubic-bezier(.35,0,0,1) · distance scaleY 0 -> 1 from bottom; origin flips to top on leave
  Reduced motion: Colour/fill swap is instant; state change is still visible.

#### Direction signature: Infinite marquee (`marquee`, subtle)
Logo strips, slogans between sections.
Code: fetch `marquee` with `get_motion_recipes` (listed in the fetch line below).

**Get the code before you build:** call `get_motion_recipes` with `ids: ["marquee-css", "button-fill-sweep", "marquee"]` (engine: `recipes marquee-css button-fill-sweep marquee`). Use it as-is; tune only the knobs it names.

Motion never-do (habits that read as AI-generated):
- Every section fades up 20-30px with ease-out 0.6s on scroll - uniform reveal on everything means no hierarchy; real sites reveal 1-3 things per page or nothing at all (BIG, Stripe, Pudding reveal no body blocks).
- Animating above-the-fold content from opacity 0 - hides the LCP, delays first read, and is the clearest 'template' signal.
- Cards that scale(1.05) + lift + shadow on hover - real sites scale the image inside a fixed frame by ~1.04 (or change colour) and leave the card still.
- Numbers that count up from 0 on every stat - pros keep the real value in the HTML, use tabular-nums, and either do not animate or ease from ~80%.
- Floating gradient blobs (purple/blue) drifting behind the hero - no measured award site in this sweep used them; ambient motion there is static grain (Lemaire) or one slow linear shine (Mercury).
- One generic easing (ease / ease-out) at 0.3-0.6s for everything - real systems pick a signature curve (BIG .45,0,.55,1; Stripe .25,1,.5,1; Lusion .35,0,0,1) and two or three durations.
- Same duration in and out - pros exit faster than they enter (lenis.dev: out .15s ease-in, in .5s expo; Codrops menu closes faster than it opens).
- Bouncy/elastic easing on menus, modals and data - overshoot is reserved for playful objects; menus use 120-300ms no-overshoot curves (Linear, Mercury).

## Imagery — 1 image (budget 4–9)
Measured on real homepages — care: real, named people; outcomes, steps and the CTA stay image-free; trimmed because the brand reads quiet. Strong pages leave 30–50% of sections with no photo. More is not better: an image in every card is the AI-template look.

| Section | Images | What the photo shows | Search query | Aspect |
|---|---|---|---|---|
| pricing | 1 | Dignified portraits of named people at eye level, looking at camera, in their own context (not pity framing) | `nonprofit dignified portraits named people` | 4:3, one per package, same light |

No photos in: hero, testimonials, stats, story, proof, features, team, cta. Carry those with type, colour and the graphic language below.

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

### Primary motif: Outlined cards and tags (`outlined-cards`)
Flat cards with a 2px dark outline (no shadow, small radius) and small coloured tag pills, like a zine or Oatly's graph-paper pages.
- Where: Every card, image frame and the nav frame.
- How much: The outline system everywhere or nowhere.
- Don't: Offset shadows + rainbow pastel cards + emoji on every card.
```css
.card-o { border: 2px solid var(--neutral-950); border-radius: 4px; background: var(--neutral-50); }
.tag { display: inline-block; padding: 2px 8px; border: 1.5px solid var(--neutral-950); border-radius: 999px;
  font: 600 .7rem/1.4 var(--font-body); text-transform: uppercase; letter-spacing: .04em; background: var(--secondary-200); color: var(--neutral-950); }
.tag:nth-of-type(2n) { background: var(--primary-200); }
```

### Placeholder frame (no photo yet, or a photo failed)
```css
/* Higher specificity than the treatment rules, so a placeholder never inherits a photo filter. */
.ph.ph.ph:not(:has(img, video)), .ph.ph.ph.is-empty { display: grid; place-items: end start; padding: 12px; min-height: 120px;
  background: var(--primary-100); color: var(--primary-800); font: 500 .75rem/1.3 var(--font-mono, ui-monospace, monospace); }
.ph.ph.ph:not(:has(img, video))::before, .ph.ph.ph.is-empty::before { content: ""; position: absolute; inset: 0; mix-blend-mode: normal; opacity: 1; background: radial-gradient(color-mix(in oklch, var(--neutral-950) 22%, transparent) 1px, transparent 1.5px) 0 0 / 14px 14px; outline: 2px solid var(--neutral-950); outline-offset: -2px; }
.ph.ph.ph:not(:has(img, video))::after, .ph.ph.ph.is-empty::after { content: attr(data-replace); position: relative; inset: auto; background: none; mix-blend-mode: normal; opacity: 1; z-index: 1; }
```
```js
// A photo that fails to load turns into the branded placeholder (keeps its data-replace label).
document.querySelectorAll('.ph > img').forEach((img) => img.addEventListener('error', () => { img.parentElement.classList.add('is-empty'); img.remove(); }, { once: true }));
```

## Background — Paper grain (`paper-grain`, Paper & print)
Whole page (under every section); static. Why: real sites in this niche use this surface.
- **Text:** --text, no scrim, 4.5:1. **Phone:** the same grain at 7%.
Code: `get_background_catalog({ id: "paper-grain" })`. Or: `contour-lines`, `sky-time`.

Direction notes on imagery:
- High-contrast black and white photos, or none.

## Copy
Measured on 43 real homepages vs AI-generated pages: AI copy gives itself away by its SHAPE, not its words.

No content was provided: write specific, believable copy for THIS brand and mark anything invented with [REPLACE] (in an HTML comment when it sits in display type).

### Shape (measured on real sites)
- **Section heads:** median 4 words, not 2. About 39% are full sentences (argument sections: what it does, why, proof); the rest are plain labels for utility sections (Menu, Pricing, FAQ, Visit us). Vary the length from section to section.
- **Headline system:** Hero = the brand/product name or a 1-2 word label (may break across 2 lines, optional ® or index number). Section heads = 1-3 words, a plain noun ('Menu', 'Visit').
  This system uses short labels: keep them plain nouns (no full stop, no fragments, no pairs) and put the argument in a one-sentence subhead under each (12–25 words, with a specific).
- **Name things:** at least one head names the brand or product; heads carry a number, place or proper noun where one is true.
- **Body:** each section has one long sentence (20–30 words) that lists the real parts — who, where, how many — next to short ones. Every section carries at least one concrete specific: a number with its unit, a name, a place, a time, a price, a material.
- **Em dashes:** about one per page (real median 0.09 per 100 words). Use a full stop or a comma.
- **Voice:** "We" for what you make and do (the kitchen, the roastery, the team), plain third person for the product; "you" only where the visitor acts (book, order, visit).
- **CTAs:** name the thing and the amount or time ("Book a table for tonight", "Give $60 monthly", "Add to bag — Rs 2,400"), never "Get started" / "Learn more" alone.
- **No jokes or cute asides.** Plain, specific statements.
- **Nonprofit / charity / NGO / foundation / cause voice:** human, specific, dignified, urgent-but-not-guilt-tripping. Name a person or place and one concrete outcome with a unit and a price; Impact statements with 'every $X does Y' framing; Direct second person ask with a verb ('Give monthly').

### Patterns to use (real sites)
- **cta-names-object-and-amount** — Primary CTA names the thing and, where possible, the amount, frequency or first step. Template: `{Verb} {the specific thing} {— price | frequency | 'first'}` _(seen on GiveDirectly, Brightland, Barry's)_
- **caption-as-story** — Image captions carry an exact place, year or person, turning photos into evidence. Template: `{ABOVE/LEFT}: {who/what}, {place}, {year}` _(seen on Dishoom, GiveDirectly, Kotn)_
- **founder-letter-voice** — Somewhere on the page the company speaks as people: founding year, team size, a thank-you or P.S., a signed letter. Template: `{Year}: {what we did}. Today, {count}. — {first name}, {role}` _(seen on Basecamp, Plausible, Patagonia)_
- **let-sentences-run-long** — Real body copy keeps about one sentence in nine at 20+ words (median 11% of sentences) and mixes in 1-6 word lines; the AI sample has about half as many long sentences (6.5%). Template: `One explanatory sentence of 20-30 words per section that lists the real parts (who, where, how many), then a short follow-up.` _(seen on Basecamp, Monmouth Coffee, AutoCamp)_

### Structural tells — never write these
- **'For people who...' audience framing** (e.g. "People who finally kept going") → Name the audience directly and concretely: 'Students in Gulberg', 'First-time lifters', 'Couples planning a 2027 wedding'; or let the nav/CTA segment them ('I'm a learner').
- **Insider-phrase section heads** (e.g. "Before you order") → Use the label the visitor is scanning for: 'What to bring', 'Shipping & returns', 'Classes', 'Trips by difficulty'. Real equivalents: 'What to Expect in Your First Workout' (Barry's) - literal, and longer.
- **Short fragment with full stop** (e.g. "Money that grows clean.") → Drop the full stop on labels ('Savings', 'Our shops'), or extend to a sentence that says something checkable ('Earn 1.5% cashback on credit spend').
- **Mirrored pair / antithesis headline** (e.g. "Save the change. Keep the plan.") → Break the symmetry: say the thing once. Real pairs that survive anchor each half in a fact ('Build in a weekend / Scale to millions', '25 schools built. 5,127 farms supported.').
- **', not X' antithesis** (e.g. "Your savings sit in a Shariah-compliant account with our partner bank and…") → Allow one per page. Replace the rest with the positive fact alone ('Roasted on Tuesday, delivered Thursday').
- **Stacked fragment headline** (e.g. "Save the change. Keep the plan.") → Write one complete sentence or a plain label. If a two-beat line is earned, use it once (the hero or the sign-off) and make one half carry a fact (Kotn: a school count and a farm count).
- **Rhetorical question headline** (e.g. "What could you have by next year?") → Use a question only when the next element is the answer or an offer (quiz, demo, calculator). Otherwise state the answer as the head.
- **'Questions, answered' comma headline** (e.g. "Questions, answered") → Use the plain noun the visitor scans for: 'FAQ', 'Questions', or a real question as the head ('Is my money safe?' is fine only if the section answers it with facts).
- **Cute self-aware closer** (e.g. "Okay, that's enough scrolling.") → End with the actual offer and its terms ('Your first class is free. Book it for Monday 7am.').
- **'Your X, your Y, or your Z' comic triad** (e.g. "Bring your laptop, your best friend, or your worst opinions.") → One joke per page, written as a single specific detail rather than the third beat of a list.
- **Aphoristic 'future self' line** (e.g. "You won't miss it.") → Replace with the arithmetic: 'Rs 20 a day is Rs 7,300 by next December.'
- Also keep out: buzzwords (unlock, elevate, seamless…), "Whether you're A or B", "Meet X", "Trusted by thousands", "From X to Y" taglines, exclamation marks in heads.
- Nonprofit / charity / NGO / foundation / cause clichés: Poverty-porn language; Vague 'make a difference'; Countdown pressure and fake match deadlines; Passive voice annual-report prose

The lint (audit_ui) counts these tells: 3 or more distinct ones on a page reads as AI (2% of real homepages reach 3).

Direction notes on copy:
- Blunt. Opinionated. Short.

## Never do (this direction)
- Grey-on-grey low contrast
- Multiple accent colours
- Soft shadows
- Icons

## Never do (Nonprofit / charity / NGO / foundation / cause clichés)
- Hero photo of a crying child with red 'DONATE NOW' button
- Pulsing red donate button with countdown
- Three-column 'Our Mission / Vision / Values'
- Stock hands-holding-globe imagery
- Impact numbers with no date or source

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
- Never style ONE word differently inside a headline sentence (an italic/serif word, a coloured word, a highlighted word). 0 of 30 professional templates do it; it is the #1 AI tell. Emphasis applies to a whole line set on its own line (a serif second line in italic), a whole clause, a brand or product name split into two tones, or an attached object (number, image, index).
- No 4–6 word slogan headlines on every section. Follow the Type system's headline-copy rule (a name/label, or a full sentence with a full stop).
- Accessible: 4.5:1 text contrast, visible focus states, alt text, semantic HTML landmarks.

## Before you show the result
1. Run `audit_ui` with your code and `directionId: "monochrome-ink"`, `fonts: ["Schibsted Grotesk","Newsreader","Martian Mono"]`. Fix every error and warning.
2. Check it at 375px, 768px, 1024px and 1440px: nothing overflows sideways, tap targets are 44px+, the primary CTA is reachable on mobile.
3. Tell the user which direction you used and what you'd tweak next.
