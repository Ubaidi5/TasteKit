# TasteKit spec — Hisaab AI

**Brief:** "Hisaab AI, an AI bookkeeping app for Pakistani freelancers, reads bank SMS and invoices, files your tax summary, free trial then Rs 1,500 a month, bold and futuristic"

**Command (variant 0):**

```
node tastekit-mcp/dist/cli.js decide "Hisaab AI, an AI bookkeeping app for Pakistani freelancers, reads bank SMS and invoices, files your tax summary, free trial then Rs 1,500 a month, bold and futuristic"
```

Engine built from branch `feature/showcase-sites` (with the niche fixes). The engine answer follows verbatim.

---

## What TasteKit decided
Niche: **SaaS (B2B / B2C software products)** (research playbook applied; wrong? pass `niche` with the right id).

| Layer | Decision | Why |
|---|---|---|
| vibe | bold, futuristic | the words you used |
| audience | Visitors are evaluating whether the product fits their workflow in under a minute: they want to SEE the real product UI, understand who it is for, check pricing and integrations, and start a trial or book a demo. | from the niche research |
| goal | Start a free trial | what converts in this niche: Seeing the real product UI quickly |
| pageType | Landing page | fits what this kind of business needs |
| motion | expressive | noticeable motion with 1–2 signature moments, never on every section |
| theme | you decide | the direction's own default |
| style | none | most brands read best without a visual effect |
| direction | Dev Noir (dev-noir) | proven in this niche (saas); matches the feel you asked for: futuristic |

Don't ask the user to confirm these before building: build, then show the page and this table. They can change any line in one sentence ("darker", "less motion", "more playful") or ask for another take (`variant: 1, 2…`). The runner-up direction is **Bento Showcase** (`bento-grid`).

---

# Design spec — Dev Noir × SaaS (B2B / B2C software products)
> Dark, precise, technical. Feels like a well-made developer tool.
> Feeling to aim for: A precise developer tool whose landing page is basically the product itself.
> Design DNA #1opgcah: fonts, colour mood and section patterns were chosen for THIS brand (seeded by product + brand), so another saas (b2b / b2c software products) gets a different combination. Pass `variant: 1, 2…` to re-roll.

## Niche: SaaS (B2B / B2C software products)
Visitors are evaluating whether the product fits their workflow in under a minute: they want to SEE the real product UI, understand who it is for, check pricing and integrations, and start a trial or book a demo. B2B buyers also scan for social proof, security and changelog/velocity signals.
- Must have: hero with real product screenshot or live UI, what-it-does in one sentence for a named audience, feature blocks each with a product visual, social proof (customer logos or quotes with name+role), pricing or 'talk to sales' path, closing CTA, security/integrations or changelog signal
- Niche components: command palette demo; changelog list; pricing table with monthly/annual toggle; logo strip; testimonial cards with role; integrations grid
- What converts: Seeing the real product UI quickly; Clear pricing or an honest 'contact sales' path; Free trial/start without card as primary, demo as secondary; Changelog and docs signals trust
- **Caution:** No phone number in the brief: where this playbook says "with phone" or a recipe adds a `tel:` link, use the booking or contact action instead and ask the client for a number. Never invent one.

Build ONLY from this spec. When something isn't covered, decide in the spirit of the direction, not from habit.

## Brief
- **Product:** Hisaab AI, an AI bookkeeping app for Pakistani freelancers, reads bank SMS and invoices, files your tax summary, free trial then Rs 1,500 a month, bold and futuristic
- **Audience:** Visitors are evaluating whether the product fits their workflow in under a minute: they want to SEE the real product UI, understand who it is for, check pricing and integrations, and start a trial or book a demo.
- **Goal:** Start a free trial
- **Feel:** bold, futuristic
- **Theme:** dark · **Motion:** expressive · **Stack:** single HTML file
- **Stated price:** Rs 1,500 a month · free trial — show it in the Pricing section (the plan, what it includes, and the trial or first step), and once more beside the hero's main button. A price the client gave is content: never drop it or round it.

## Typography
- Display: **Imbue** (headlines; condensed didone, google, OFL) — Condensed high-contrast; opsz 10–100. Stack 2–3 lines 96px+, leading 0.9.
- Body: **Supreme** (text & UI; grotesque, fontshare, ITF FFL) — Clean grotesk with italics; good Inter alternative.
- Mono: **Geist Mono** (code / data / labels; mono, google, OFL) — Seen on vercel.com, nothing.tech, every.to, raycast.com. Fine for code/labels but reads as Vercel-stack.
- Why this pair: condensed didone stacks at 120px+ with leading 0.9 vs clean grotesk product copy
- Setting: display weight 500, tracking -0.01em, case upper · body 16px / 1.55 · labels: Supreme 11px uppercase 0.14em 500
- Type scale: perfect-fifth (ratio 1.5) — Bold brand, food & beverage, fitness, creative agency
- Load:
  `<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=Imbue:wght@500&family=Geist+Mono:ital,wght@0,400;0,500;1,400;1,500&display=swap" rel="stylesheet">`
  `<link href="https://api.fontshare.com/v2/css?f[]=supreme@400,500&display=swap" rel="stylesheet"> <!-- Supreme (Fontshare) -->`

### Type system — Two-line split headline
Measured from real templates: Modévo, Jordon, Poster, Lumark. Its exact CSS is in the Tokens block below — use it as-is.
- h1: clamp(3rem, 9vw, 8.5rem), weight 500, line-height 0.9, tracking -0.01em, UPPERCASE
- h2: clamp(2rem, 4vw, 3.5rem), weight 500, tracking -0.01em · body 16px / 1.55, weight 400
- Scale: Headline is exactly two short lines; line 2 is pushed to the opposite edge (or indented ~40%).
- **Headline copy:** Hero = 2-4 words split over two lines (word or short phrase per line).
- Line 2 may change colour (muted ink) or face (whole line in the second family, upright) — never a single word.
- Images can sit in the gap between the two lines.

### Section labels — No label — plain noun heading
drop eyebrows entirely; the section heading is one plain noun ('Menu', 'Latest'). (Instead of letter-spaced tiny-caps eyebrows.)

### Emphasis — Lines aligned to opposite edges
Line 1 flush left, line 2 flush right (or indented ~40%).
The ONLY emphasis device in section headlines (the hero follows its recipe, always line-level). Never italicise, recolour or swap the font of a single word inside a sentence.

Optional extra signature (once at most): **Oversized index numerals**.
Typography rules:
- Never ship a page whose ONLY families are from the overused list. At least the display face must have overuse 'low' (or 'medium' with a configured variable axis).
- Use at most 2 families plus 1 optional mono/label accent. A single superfamily (e.g. IBM Plex, Red Hat, Mona/Hubot, Bespoke, EB Garamond) counts as one.
- Contrast must be on at least two axes between display and body: classification (serif vs sans), width (condensed/extended vs normal), weight (≥300 units apart) or case. Two similar geometric sans faces together is a failure.
- Type-scale ratio follows personality: calm/editorial/luxury 1.25–1.333; product/SaaS UI 1.2; bold/poster/agency 1.5–1.618 or a 'jump' scale where H1 is ≥4× body. Do not use equal-step scales where H1 is barely bigger than H2.
- Display sizes use fluid clamp() and come from the spec's Type system (measured from real templates): either one giant moment (12–18vw wordmark) with modest headings everywhere else, or a strict small modular scale. Never every heading at big-slogan size.
- Tracking scales inversely with size: body 0; 32–64px −0.01 to −0.02em; 64px+ −0.02 to −0.04em (grotesks), −0.01em max for high-contrast serifs (hairlines crowd).
- Direction's type attitude (applied to THESE fonts): Headlines in the display font 500 (not 700), tracking -0.04em, often with the second line in --muted.

If the user dislikes the fonts, offer these alternatives: Panchang + Supreme · Melodrama + Panchang (or call get_design_spec with a new `variant`).
- Size curve (median of real sites, for every size you set, including the mobile size of each headline): 24px → 1.25 / 0 · 32px → 1.23 / 0 · 40px → 1.2 / 0 · 56px → 1.1 / -0.01em · 72px → 1.05 / -0.02em · 96px → 1 / -0.018em · 128px → 0.9 / -0.008em (line-height / tracking). Body: 16–18px at 1.5.

## Tokens
```css
:root {
  /* Brand colours: change these and every shade + token follows. */
  --primary: #68D895;
  --secondary: #6AC0B5;
  --neutral-tint: #6B8496;
  /* Shades (fallback values; derived live below where supported) */
  --primary-50: #EEFAF2;
  --primary-100: #DFF5E6;
  --primary-200: #C0EACD;
  --primary-300: #68D895;
  --primary-400: #63C288;
  --primary-500: #31A868;
  --primary-600: #008B4F;
  --primary-700: #036D3D;
  --primary-800: #00532D;
  --primary-900: #013B1E;
  --primary-950: #00220F;
  --secondary-50: #F0F9F8;
  --secondary-100: #E1F3F0;
  --secondary-200: #C5E6E1;
  --secondary-300: #9ED4CC;
  --secondary-400: #6AC0B5;
  --secondary-500: #49A096;
  --secondary-600: #29857B;
  --secondary-700: #106960;
  --secondary-800: #02514A;
  --secondary-900: #013934;
  --secondary-950: #01201D;
  --neutral-50: #F9FAFC;
  --neutral-100: #F0F3F5;
  --neutral-200: #DADDDF;
  --neutral-300: #C4C8CA;
  --neutral-400: #9EA2A5;
  --neutral-500: #777B7E;
  --neutral-600: #5A5E61;
  --neutral-700: #424649;
  --neutral-800: #282C2E;
  --neutral-900: #151819;
  --neutral-950: #090B0D;
  /* Semantic tokens: always style with these or with the shades, never raw hex */
  --bg: var(--neutral-950);
  --surface: var(--neutral-900);
  --text: var(--neutral-100);
  --muted: var(--neutral-400);
  --border: var(--neutral-800);
  --accent: var(--primary-300);
  --accent-text: var(--neutral-950);
  --highlight: var(--primary-300);
}
@supports (color: oklch(from red l c h)) {
  :root {
    --primary-50: oklch(from var(--primary) 0.975 min(calc(c * 0.12), 0.038) h);
    --primary-100: oklch(from var(--primary) 0.95 min(calc(c * 0.22), 0.079) h);
    --primary-200: oklch(from var(--primary) 0.9 min(calc(c * 0.42), 0.171) h);
    --primary-300: var(--primary);
    --primary-400: oklch(from var(--primary) 0.74 min(calc(c * 0.88), 0.182) h);
    --primary-500: oklch(from var(--primary) 0.65 min(calc(c * 1), 0.16) h);
    --primary-600: oklch(from var(--primary) 0.56 min(calc(c * 1), 0.138) h);
    --primary-700: oklch(from var(--primary) 0.47 min(calc(c * 0.92), 0.115) h);
    --primary-800: oklch(from var(--primary) 0.39 min(calc(c * 0.8), 0.096) h);
    --primary-900: oklch(from var(--primary) 0.31 min(calc(c * 0.68), 0.076) h);
    --primary-950: oklch(from var(--primary) 0.22 min(calc(c * 0.55), 0.054) h);
    --secondary-50: oklch(from var(--secondary) 0.975 min(calc(c * 0.12), 0.034) h);
    --secondary-100: oklch(from var(--secondary) 0.95 min(calc(c * 0.22), 0.072) h);
    --secondary-200: oklch(from var(--secondary) 0.9 min(calc(c * 0.42), 0.156) h);
    --secondary-300: oklch(from var(--secondary) 0.83 min(calc(c * 0.66), 0.146) h);
    --secondary-400: var(--secondary);
    --secondary-500: oklch(from var(--secondary) 0.65 min(calc(c * 1), 0.114) h);
    --secondary-600: oklch(from var(--secondary) 0.56 min(calc(c * 1), 0.098) h);
    --secondary-700: oklch(from var(--secondary) 0.47 min(calc(c * 0.92), 0.082) h);
    --secondary-800: oklch(from var(--secondary) 0.39 min(calc(c * 0.8), 0.068) h);
    --secondary-900: oklch(from var(--secondary) 0.31 min(calc(c * 0.68), 0.054) h);
    --secondary-950: oklch(from var(--secondary) 0.22 min(calc(c * 0.55), 0.038) h);
    --neutral-50: oklch(from var(--neutral-tint) 0.985 0.0024 h);
    --neutral-100: oklch(from var(--neutral-tint) 0.962 0.0039 h);
    --neutral-200: oklch(from var(--neutral-tint) 0.895 0.0048 h);
    --neutral-300: oklch(from var(--neutral-tint) 0.83 0.0054 h);
    --neutral-400: oklch(from var(--neutral-tint) 0.71 0.006 h);
    --neutral-500: oklch(from var(--neutral-tint) 0.58 0.0066 h);
    --neutral-600: oklch(from var(--neutral-tint) 0.48 0.0072 h);
    --neutral-700: oklch(from var(--neutral-tint) 0.39 0.0072 h);
    --neutral-800: oklch(from var(--neutral-tint) 0.29 0.0066 h);
    --neutral-900: oklch(from var(--neutral-tint) 0.205 0.0054 h);
    --neutral-950: oklch(from var(--neutral-tint) 0.15 0.0045 h);
  }
}
:root {
  --font-display: "Imbue", Georgia, serif;
  --font-body: "Supreme", system-ui, sans-serif;
  --font-mono: "Geist Mono", ui-monospace, monospace;
  --radius: 10px;
  --radius-button: 6px;
  --radius-input: 6px;
  --radius-card: 10px;
  --radius-image: 10px;
  --radius-pill: 999px;
  --control-sm: 36px;
  --control-md: 40px;
  --control-lg: 48px;
  --control-px: 20px;
  --input-h: 44px;
  --touch-min: 44px;
  --space-section: 72px;
  --space-section-sm: 40px;
  --shadow-overlay: 0 12px 32px -12px rgb(0 0 0 / 0.22), 0 2px 6px rgb(0 0 0 / 0.06);
  --ease: cubic-bezier(0.22, 1, 0.36, 1);
  --text-sm: 0.667rem;
  --text-base: 1.000rem;
  --text-lg: 1.500rem;
  --text-xl: 2.250rem;
  --text-2xl: 3.375rem;
  --text-3xl: 5.063rem;
  --text-4xl: 7.594rem;
  --text-hero: clamp(3rem, 9vw, 8.5rem);
}
body { background: var(--bg); color: var(--text); font-family: var(--font-body); font-size: var(--text-base); -webkit-font-smoothing: antialiased; }
h1, .display { font-family: var(--font-display); font-size: clamp(3rem, 9vw, 8.5rem); font-weight: 500; line-height: 0.9; letter-spacing: -0.01em; text-transform: uppercase; text-wrap: balance; font-synthesis: none; }
h2 { font-family: var(--font-display); font-size: clamp(2rem, 4vw, 3.5rem); font-weight: 500; line-height: 1; letter-spacing: -0.01em; text-wrap: balance; font-synthesis: none; }
body { font-size: 16px; font-weight: 400; line-height: 1.55; }
h1 em, h1 i, h2 em, h2 i { font-style: normal; } /* no single-word italic emphasis — see Type system */
@media (max-width: 767px) { /* mobile sizes: line-height from the measured size curve */
  h2 { line-height: 1.23; letter-spacing: 0; }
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
- Two brand colours, each with 11 shades: --primary = #68D895 (sits on primary-300); --secondary = #6AC0B5 (sits on secondary-400). Greys come from `--neutral-*`.
- Use shades by step: `--primary-500`, `--primary-100` for a tinted panel, `--neutral-200` for rules. Semantic tokens (--bg, --text, --accent…) already point at the right steps.
- To re-theme, change only `--primary` / `--secondary`: all shades and tokens follow. If the new colour is much lighter or darker, re-run the palette so text contrast stays checked.
- Never add colours outside these scales.
- In light mode --accent uses primary-700 (darker than --primary) for contrast; dark mode uses a lighter step.

### Colour system — Accent with one job
Accent share of the page: **1-3%** (measured on Koombi, Mova, Agencieos, Digest 128).
- Pick ONE job for the accent (primary buttons, OR tags, OR stat units, OR hover states) and use it nowhere else.
- A second colour, if any, gets one different job (e.g. sale badge only).
- No accent-tinted section backgrounds.
- Muted text = the text colour at 60–80% opacity (or --muted). Separate sections with 1px hairlines / close tones; at most ONE inverted band.

## Shape & components
- Buttons: **rounded (6px) buttons** · inputs 6px · cards 10px · images 10px (from the direction). Use these four radii and the pill only; no other values.
- Control heights: sm 36px (nav, inline) · md 40px (default) · lg 48px (hero / main CTA) · inputs 44px. Horizontal padding 16/20/24px. One primary button per view; the second action is outline, text link or ghost.
- Spacing: 4px base, steps 4 · 8 · 12 · 16 · 24 · 32 · 48 · 64 · 72px. Section gap 72px (desktop) / 40px (mobile).
- Elevation — **hairline**:
  - Separate surfaces with 1px hairlines (--border) and close background tones, not shadows.
  - Measured: 55% of real sites build depth this way; only 2% shadow ordinary cards.
- Direction notes: radius 6–10px; borders 1px solid var(--border); cards get a subtle top highlight: inset 0 1px 0 rgba(255,255,255,0.04); shadows none, or one large soft glow behind the hero product shot

## Layout
- Hero shows the real product: a terminal, code block or app screenshot, not an illustration.
- Sections are framed by a faint grid or dotted background pattern at low opacity.
- Feature sections alternate copy with real UI fragments (a config file, a log stream, a diff).

## Nav — Products menu with descriptions (`mega-products`, Big menus for big sites)
Why: made for this kind of business; matches the feel (clear, organised, technical); there are several products to explain. A software header whose Product and Solutions links open a panel of items, each an icon, a name and a one-line description, with a featured card (a new release, a customer story) on the right.
- **Bar (sticky):** 64px; logo left, Product ▾, Solutions ▾, Customers, Pricing, Docs; 'Sign in' as a text link and one solid button right.
- **This brief adds:** a Book button.
- **Phone (accordion):** closed: Logo left, the button ('Start free') and Menu right. Open: close → Product and Solutions as 56px rows that open their items (name and one line each) → the plain links → Sign in and the button full width at the bottom. Keeping the icons and the featured card on phones; they push the main links off the screen.
- **Every header:** skip link first; <header><nav aria-label="Main">, aria-current="page" marked by more than colour; menu = <button aria-expanded aria-controls> that turns into Close in place; overlays trap focus, close on Esc, return focus, lock scroll; dropdowns open on click/Enter, never hover-only; 44px targets; the main action stays in the phone bar; scroll-padding-top = bar height.
Full recipe: `get_nav_catalog({ id: "mega-products" })`. Others: `floating-pill`, `ruled-classic`.

## Hero — Centred claim over a stat shelf (`claim-stat-shelf`)
Family: **Claim with a proof shelf**: A centred claim over a soft glow, and below it a shelf of live numbers drawn as small charts instead of a screenshot.
Why: made for this kind of business; matches the feel (modern, warm, clean).

Centred headline and one button over a warm gradient glow; below, an inset glass shelf with four white stat cards, each with a label, a number, a change and a tiny chart of its own kind.

```
    The support platform built
          for B2B teams
         [Book a demo]
[127 ▮▮▮][4.2m ~~][98 |||][54% ∿]
```

- **Composition:** centered · **Depth:** floating-layers · **Subject:** ui-fragments
- **Layers, back to front:** 1) white page in a rounded frame 2) radial gradient glow (2 warm hues) rising from the bottom 3) headline + copy + button 4) frosted shelf with a dotted texture 5) 4 stat cards
- **Assets:** Real interface fragments from the product (screens, cards, numbers); invented numbers are marked [REPLACE].
- **Headline type:** neo-grotesk, regular (400) · clamp(3rem, 6.5vw, 6rem) · line-height 1.05 · tracking -0.035em. Centred, max 16ch. Fonts stay the spec's: this sets size, leading and placement for the hero h1 only.
- **Emphasis:** none (two balanced lines). Line-level only: never one word inside a sentence.
- **Colour:** Glow and button from the brand hue and one neighbour; card labels split two-tone (first word muted); green for positive change only.
- **Image:** focal point: —. Text safe zone: —. Without the asset: —.
- **Around the headline:** 4 stat cards: bars, waveform, ticks, line; change indicators with arrows.
- **Action:** One glowing pill button.
- **Motion:** Numbers ease up once from ~80% of their value (never from 0); charts draw in. Reduced motion: everything static in its final place.
- **Accessibility:** Stats are text; charts aria-hidden.
- **Don't use when:** No real numbers (never invent stats).

### Hero on phones (375px) — text-first, content height
- **Order:** 1) headline 2) one sentence 3) button 4) stat shelf as a 2 × 2 grid
- **Headline:** clamp(2.4rem, 10.5vw, 3rem), at most 3 lines.
- **Visual:** Shelf as a 2 × 2 grid of cards about 160px wide; each keeps its number and one simplified chart.
- **Keeps:** all four stat cards. **Drops:** second sentence of the copy; change indicators shrink to an arrow.
- **Action:** Full-width glowing button under the sentence; the first row of cards peeks under it above the fold.
- **Tablet:** Shelf as four cards in one row at 22vw.
- **Watch for:** Four mini-charts at phone width blur into noise: one chart per card, five marks at most.
- **All heroes:** h1 + primary button on the first 375×667 screen; min-height 100svh, never 100vh; text in normal flow; a portrait crop that keeps the focal point; at most two satellites; swipe rows snap without moving the page; 48px+ buttons; no parallax; nothing scrolls sideways at 320px.

Hero rules that make this work: two sizes only inside the hero (display + small text, 5–10× apart); the headline's width is tied to the image; the type colour is sampled from the image; a subject may cover only part of a name or brand, never the message line.

Other heroes that fit (switch with `hero: "<id>"`): **Live product with floating fragments** (`theatre-floating-ui`, Product theatre) · **Light headline beside glass art** (`abstract-glass-column`, Abstract art split). Browse all 29 in the Hero Lab or with `get_hero_catalog`.

## Page composition (landing page, SaaS (B2B / B2C software products))
- Grid: **Fixed sidebar + fluid** — 200px sticky left rail; content fluid max 1200.
- Rhythm: **Index then depth** — Front is a dense index; click goes to spacious detail.

1. **nav — Products menu with descriptions (Big menus for big sites)** (`mega-products`)
   Built from the **Nav** block (above the hero).
2. **hero — Centred claim over a stat shelf (Claim with a proof shelf)** (`claim-stat-shelf`)
   Centred headline and one button over a warm gradient glow; below, an inset glass shelf with four white stat cards, each with a label, a number, a change and a tiny chart of its own kind. Full recipe in the **Hero** block below.
   **Must include for this niche:** hero with real product screenshot or live UI
3. **proof — Customer story links, not logos** (`proof-customer-story-links`)
   Eight company names as large text links (24px) in a 4x2 grid, each linking to a case study; ends with a gallery link. 375px: two columns.
   **Must include for this niche:** social proof (customer logos or quotes with name+role)
   ```
   Trusted by teams shipping big sites
   Miro  Perplexity  Legora  Mixpanel
   (8 links)  [See sites]
   ```
4. **features — One visual, three captions (Cards that show)** (`visual-band-captions`)
   Built from the **Features** block below.
   **Must include for this niche:** feature blocks each with a product visual; security/integrations or changelog signal
5. **testimonials — Logo tabs over a quote panel (One at a time, you choose)** (`logo-tabs-panel`)
   Built from the **Testimonials** block below.
6. **pricing — One price, set large (One price, said plainly)** (`one-price`)
   Built from the **Pricing** block below.
   **Must include for this niche:** pricing or 'talk to sales' path
7. **faq — Doubts right under the prices (Doubts near the decision)** (`pricing-objections`)
   Built from the **FAQ** block below.
8. **footer — Glow panel (Closing statement)** (`statement-glow-panel`)
   Built from the **Footer** block below.

Each section uses a DIFFERENT pattern on purpose. Don't swap them back to the generic version (centered hero + two buttons, 3 icon cards, testimonial cards, 3 boxed pricing cards with a glowing middle one). Leave out sections the brand has no real content for.
**Anti-template:** Do NOT default to a grid of 3 or 6 identical icon+title+text feature cards. Show features as product moments.

## Features — One visual, three captions (`visual-band-captions`, Cards that show)
Why: made for this kind of business; matches the feel (technical, bold, modern); your product's own screens carry each feature. A dark section with a headline and a short paragraph side by side, one wide visual that shows the product's core idea in motion, and three captioned columns under it split by hairlines.
- **Each feature:** Under the visual: bold title (13–15px), then 2–3 lines muted. No icons. **Holds** 3–4. **Assets:** Crops of the real product UI (or a faithful drawn version); invented numbers are marked [REPLACE].
- **Phone (stack):** 1) headline 2) paragraph 3) the visual, cropped 4) the three captions, stacked with rules between. All: nothing pins or depends on hover; the head and first feature on the first screen; 6+ items swipe (84% cards, scroll-snap, a count) or show 4 + 'Show all'; 48px tab/accordion rows with the visual under the open one; crop UI to the proof, 12px+ inside; numbers fit 320px; photos get a phone crop; bento spans reset to full width.
Full recipe (layers, grid, type, wireframe, phone plan): `get_features_catalog({ id: "visual-band-captions" })`. Others: `bento-proof-tiles`, `big-numeral-tiles`.

## Testimonials — Logo tabs over a quote panel (`logo-tabs-panel`, One at a time, you choose)
Why: made for this kind of business; matches the feel (confident, corporate, modern); your customers are companies, so their logos carry weight. A row of customer logos works as tabs; the chosen one opens a two-part panel with the person's portrait on the left and their quote set large on a brand-colour block on the right, plus two numbers.
- **Each testimonial:** The quote at 28px in the block's light tone, the name and role, then two numbers with labels side by side and 'Read the story'. **Holds** 3–5, medium quotes. **Needs:** the customers' logos, with permission; real portraits (or initials, never stock faces); real quotes with names.
- **Phone (one-at-a-time):** 1) head 2) logo tabs as a swipe row 3) portrait (16:10) 4) the brand block with the quote 5) the two numbers 6) the link. All: head + one whole testimonial on the first screen; quotes 16–18px; nothing rotates (swipe rows with scroll-snap, a peek, a count and buttons); pickers become a 44px swipe row right above the quote; walls show 4–6 then 'Show more'; names stay with their quote, portraits cropped on the face; video = poster + 48px play + text quote; scores keep source and count; nothing depends on hover.
Full recipe (layers, grid, type, wireframe, phone plan): `get_testimonials_catalog({ id: "logo-tabs-panel" })`. Others: `result-cards`, `drifting-rows`.

## Pricing — One price, set large (`one-price`, One price, said plainly)
Why: made for this kind of business; matches the feel (bold, confident, simple); there's one plan. No tiers: one price set very large ('Rs 6,900 a year'), one line that says everything is included, the inclusions in two columns and one button.
- **Each price:** The price, the period in the same line, the 'included' line, 8–12 inclusions in two columns with ticks, one button ('Become a member'), a line on cancelling. Real numbers with currency and period; say what's included and what isn't; at most one pick, with the reason; the button names the plan. **Needs:** the real prices, with currency, period and what's included; the one plan and everything it includes.
- **Phone (stack):** 1) the price (64–72px) 2) the included line 3) the button 4) the inclusions (one column) 5) the cancel line. A 160px price on a phone overflows; size it so 'Rs 6,900' fits one line (about 64px).
Full recipe and phone rules: `get_pricing_catalog({ id: "one-price" })`. Others: `billing-cards`, `bill-preview`.

## FAQ — Doubts right under the prices (`pricing-objections`, Doubts near the decision)
Why: made for this kind of business; matches the feel (clear, honest, minimal); the doubts are about the price, right under it. Four to six short questions directly under the plans, set as a compact two-column grid: the real objections (trial, cancel, hidden fees, contract, switching) answered in a line each.
- **Answers:** One line each, with the number: 'Yes, 14 days, no card.' 'No setup fee. Tax is added at checkout (17% GST).' 'Cancel from Settings; you keep access to the end of the month.' Real questions only, answer first. Each a <button aria-expanded> in a heading (Enter/Space, never hover), answers kept in the HTML; FAQPage JSON-LD only for questions shown. **Needs:** the pricing section the doubts sit under; no real questions, no section.
- **Phone (open-stack):** 1) after the last plan: small head 2) pairs in one column. On phones the plans are long; the objections must come right after the last plan, not after the comparison table.
Full recipe: `get_faq_catalog({ id: "pricing-objections" })`. Others: `master-detail`, `numbered-index`.

## Footer — Glow panel (`statement-glow-panel`, Closing statement)
Why: made for this kind of business; matches the feel (technical, futuristic, confident). On a dark page, a large rounded panel lit by a soft glow and two thin curved light lines holds a centred two-line question and one bright button; the footer under it is a calm four-column row with contact details beside icons. **Its closing band is the page's last call to action, so there is no separate CTA section above it.**
- **Closing band:** A two-line question about the result the product gives (bold, 56px), two lines of plain support, one accent button with a soft inner light.
- **Links:** Brand (logo, three-line description, four round outline social icons), Company (3 links), Resources (5 links), Get in touch (address, phone, email with small accent icons). **Bottom row:** One centred copyright line in the muted colour.
- **Colour:** Near-black with a warm tint, one accent (orange, electric blue, lime) used only for the glow, the bar, the button and the small icons.
- **Phone (two-up-links):** 1) panel: question (3–4 lines), support line, button 2) logo + description 3) Company + Resources side by side 4) Get in touch 5) social icons 6) copyright. Button 52px full width; contact lines as tel:/mailto: links with 44px rows. All footers: closing line + one full-width 48px button before the links; 44px tap rows; 3+ link groups fold into accordions (contact never folds); tel:/mailto:/map links at 16px+; 16px newsletter input; big names fit 320px; scenes get a phone crop; safe-area padding at the bottom.
Read the full recipe before building (layers, type, extras, wireframe, phone plan): `get_footer_catalog({ id: "statement-glow-panel" })`. Others: `scene-drawn-horizon`, `quiet-email-headline`.

## Responsive
- Design at 375px and 1440px; check 768px and 1024px too (the two widths real sites break at most: 82% and 89%). Breakpoints are Tailwind v4's defaults: sm 640, md 768, lg 1024, xl 1280.
- Grids: 3-up → 2-up at md → 1-up below md. Never squeeze 3 columns into a phone.
- Rows that don't fit (logo strips, tabs, product rows, pricing comparison) become a horizontal scroll-snap row with the next item peeking, not a wrapped pile.
- Every tap target is at least 44px tall. Small (sm) buttons and icon buttons keep a 44px hit area with padding or a ::before overlay.
- Section spacing: 72px on desktop, 40px under md. Side padding 20–24px on phones.
- Headlines step down with clamp(), and line-height loosens as size drops (see the size curve in Typography). Never set the mobile h1 at the desktop line-height.
- Images keep their aspect ratio and crop with object-fit; full-bleed bands stay full-bleed, framed images keep their radius.

## Components
- Primary button is the inverse of the background (white on black), secondary is ghost with border.
- Code blocks with a filename tab, copy button and real syntax colours.
- Keyboard shortcut chips (⌘K) in mono.

## Motion — expressive
### Motion system — Tool-snappy product UI
Easing: cubic-bezier(.19,1,.22,1) or (.16,1,.3,1) for UI, cubic-bezier(.32,.72,0,1) for sheets. Duration: 80-220ms (Linear .12s most common; Family 100/200/220ms), sheets 500ms. What moves: menus, sheets, press states, small icon transitions. What never moves: marketing headlines on scroll, cursor, backgrounds. Signature moment: a drawer that feels native on the web.
Seen on: linear.app, family.co.
- **One easing for the whole page:** `cubic-bezier(.19,1,.22,1)`. Exits are faster than entrances (≈ ⅓ of the entrance time).
- Measured on 631 professional interactions: hovers 300–600ms (median 500), clicks 262–475ms (median 300). Text and images may take 0.8–1.2s; UI feedback never more than 300ms.
- Reveal 1–3 moments per page, not every section. Above-the-fold content is visible on first paint (animate it on load only if it stays readable, never from opacity 0 waiting for scroll).
- Hover: change something INSIDE a still frame (label roll, fill sweep, image zoom 1.03–1.1 inside overflow:hidden), not lift + shadow on the card.

### Signature moments (2) — build these, they are what visitors remember
Each one owns exactly the section named. Everything else on the page stays calm around it.

#### Stacked sticky sections (`stacked-sticky-sections`) → the **features** section (built with the *One visual, three captions (Cards that show)* pattern)
Each step or feature is a full-screen panel that slides up over the previous one like a deck of cards. Pure CSS (position: sticky), so it is light and never fights the scroll.
Code: fetch `stacked-sticky-sections` with `get_motion_recipes` (listed in the fetch line below).
Knobs: 3–5 panels. Alternate `--bg` / `--surface` (or one `--primary-100` panel) so each new panel reads as a new card. · Each panel's content must fit one screen; taller panels automatically scroll normally.
Mobile: Works on phones; panels taller than the screen fall back to normal scrolling.
Reduced motion: Panels sit one after another with no sticking.
Don't use for: Long-form text sections, more than 5 panels, or content that needs side-by-side comparison.

#### Scrubbed statement (`scrubbed-statement`) → the **proof** section (built with the *Customer story links, not logos* pattern)
One big statement sentence holds on screen while its words light up one by one as the visitor scrolls, like reading along. It turns the brand's point of view into the moment of the page. Words never move, only their opacity changes, so it stays readable.
Code: fetch `scrubbed-statement` with `get_motion_recipes` (listed in the fetch line below).
Mobile: Works on phones; the sentence wraps and still lights up word by word.
Don't use for: A generic slogan (it amplifies weak copy), two statements on one page, or a page that already pins another section.

Use exactly these patterns (4; each one's "don't use for" comes with its code):
- **Drawer / bottom sheet with iOS-style curve** (`drawer-sheet`, subtle) · measured: duration_ms 500 · easing cubic-bezier(.32,.72,0,1) · distance translateY 100% -> 0
  Reduced motion: Dialog opens/closes instantly. Browsers without @starting-style / allow-discrete also open instantly (graceful).
- **Popover/dropdown: short directional slide + fade** (`dropdown-slide-fade`, subtle) · measured: duration_ms 180 · easing cubic-bezier(.16,1,.3,1) · distance 4px toward the trigger side · close_ms 120
  Reduced motion: Popover appears instantly (opacity only would also be acceptable).
- **Press feedback (active state), not hover lift** (`press-feedback`, subtle) · measured: duration_ms 150 · easing cubic-bezier(.4,0,.2,1) · distance scale .97 on :active
  Reduced motion: No scale; colour change still confirms the press.
- **Shared-element morph (card -> detail)** (`view-transition-shared-element`, expressive) · measured: duration_ms 600 · easing cubic-bezier(.19,1,.22,1) · distance element bounding-box morph
  Reduced motion: startViewTransition is skipped; the dialog opens/closes instantly.

#### Direction signature: Terminal typewriter (`typewriter-terminal`, expressive)
Developer tool heroes: type a command, then stream output lines.
Code: fetch `typewriter-terminal` with `get_motion_recipes` (listed in the fetch line below).

**Get the code before you build:** call `get_motion_recipes` with `ids: ["stacked-sticky-sections", "scrubbed-statement", "drawer-sheet", "dropdown-slide-fade", "press-feedback", "view-transition-shared-element", "typewriter-terminal"]` (engine: `recipes stacked-sticky-sections scrubbed-statement drawer-sheet dropdown-slide-fade press-feedback view-transition-shared-element typewriter-terminal`). Use it as-is; tune only the knobs it names.

Motion never-do (habits that read as AI-generated):
- Every section fades up 20-30px with ease-out 0.6s on scroll - uniform reveal on everything means no hierarchy; real sites reveal 1-3 things per page or nothing at all (BIG, Stripe, Pudding reveal no body blocks).
- Animating above-the-fold content from opacity 0 - hides the LCP, delays first read, and is the clearest 'template' signal.
- Cards that scale(1.05) + lift + shadow on hover - real sites scale the image inside a fixed frame by ~1.04 (or change colour) and leave the card still.
- Numbers that count up from 0 on every stat - pros keep the real value in the HTML, use tabular-nums, and either do not animate or ease from ~80%.
- Floating gradient blobs (purple/blue) drifting behind the hero - no measured award site in this sweep used them; ambient motion there is static grain (Lemaire) or one slow linear shine (Mercury).
- One generic easing (ease / ease-out) at 0.3-0.6s for everything - real systems pick a signature curve (BIG .45,0,.55,1; Stripe .25,1,.5,1; Lusion .35,0,0,1) and two or three durations.
- Same duration in and out - pros exit faster than they enter (lenis.dev: out .15s ease-in, in .5s expo; Codrops menu closes faster than it opens).
- Bouncy/elastic easing on menus, modals and data - overshoot is reserved for playful objects; menus use 120-300ms no-overshoot curves (Linear, Mercury).

## Imagery — 0 images (budget 1–5)
Measured on real homepages — software: mostly product UI, at most 3 real photos (usually one customer story); trimmed because the brand reads quiet. Strong pages leave 30–50% of sections with no photo. More is not better: an image in every card is the AI-template look.

| Section | Images | What the photo shows | Search query | Aspect |
|---|---|---|---|---|

No photos in: hero, proof, features, testimonials, pricing, faq. Carry those with type, colour and the graphic language below.

### Treatment — Brand duotone · Frame — Inset double frame
Shadows become --primary-800, highlights --secondary-200: every photo, even mismatched stock, turns into one graphic set in brand colours. Bold and poster-like; use when the brand is graphic, not when the photo itself must sell (food, product, skin). The image sits inside a tinted outer frame with a larger radius (outer --primary-50 or --neutral-100, padding 8–12px). Premium product and tech.
Wrap every content image as `<figure class="ph t-… f-…" data-replace="…"><img …></figure>`:
```css
.ph { position: relative; margin: 0; overflow: hidden; background: var(--neutral-200); }
.ph > img, .ph > video { display: block; width: 100%; height: 100%; object-fit: cover; }
.ph[data-fit="contain"] > img { object-fit: contain; }
.ph.t-duo { background: var(--secondary-200); isolation: isolate; }        /* highlights become the light shade */
.ph.t-duo > img { filter: grayscale(1) contrast(1.2); mix-blend-mode: multiply; }
.ph.t-duo::after { content: ""; position: absolute; inset: 0; pointer-events: none;
  background: var(--primary-800); mix-blend-mode: lighten; }                   /* shadows become the dark shade */
.ph.f-inset { padding: clamp(6px, 1vw, 12px); background: var(--neutral-100); border-radius: calc(var(--radius, 8px) * 2); }
.ph.f-inset > img { border-radius: var(--radius, 8px); }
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

## Background — Silk or metal folds (`silk-folds`, Living colour)
The hero only; living (webgl), the page's only one; pauses off screen. Why: the motion layer's WebGL surface becomes the page's one living background.
- **Text:** --neutral-50 on a 62% --primary-950 scrim, 4.5:1. **Phone:** lower resolution and 24 fps. **Reduced motion:** one still frame.
Code: `get_background_catalog({ id: "silk-folds" })`. Or: `tonal-wash`, `dot-grid`.

Direction notes on imagery:
- Product UI, terminal output, diagrams drawn with 1px lines.
- Avoid abstract 3D blobs.

## Copy
Measured on 43 real homepages vs AI-generated pages: AI copy gives itself away by its SHAPE, not its words.

No content was provided: write specific, believable copy for THIS brand and mark anything invented with [REPLACE] (in an HTML comment when it sits in display type).

### Shape (measured on real sites)
- **Section heads:** median 4 words, not 2. About 39% are full sentences (argument sections: what it does, why, proof); the rest are plain labels for utility sections (Menu, Pricing, FAQ, Visit us). Vary the length from section to section.
- **Headline system:** Hero = 2-4 words split over two lines (word or short phrase per line).
- **Name things:** at least one head names the brand or product; heads carry a number, place or proper noun where one is true.
- **Body:** each section has one long sentence (20–30 words) that lists the real parts — who, where, how many — next to short ones. Every section carries at least one concrete specific: a number with its unit, a name, a place, a time, a price, a material.
- **Em dashes:** about one per page (real median 0.09 per 100 words). Use a full stop or a comma.
- **Voice:** Third person or the product's name for what it does; "you" only where the visitor acts. Keep you/your under about a third of sentences.
- **CTAs:** name the thing and the amount or time ("Book a table for tonight", "Give $60 monthly", "Add to bag — Rs 2,400"), never "Get started" / "Learn more" alone.
- **No jokes or cute asides.** Plain, specific statements.
- **SaaS (B2B / B2C software products) voice:** direct, confident, understated. Headline states what the tool is for a named workflow in under 8 words; Feature headings are verbs about the user's job, not adjectives about the product; Customer quotes name the team and a concrete outcome.

### Patterns to use (real sites)
- **named-testimonial-with-context** — Testimonials carry a full name plus role and company, or the reviewer's own context (age, skin type, job), and often a number. Template: `"{specific before/after with a number}" — {Full Name}, {role}, {company or city}` _(seen on Supabase, Plausible, Gumroad)_
- **hero-category-plus-audience** — Hero states what the product is in plain category words plus who it is for. No metaphor, often no verb, no full stop. Template: `{The/Your} {category noun people search for} for {specific audience or situation}` _(seen on Resend, Linear, Wise)_
- **section-head-full-sentence** — Brand/argument sections use a complete sentence of 6-11 words that makes one checkable claim. 39% of real heads are full sentences; real section-head median is 4 words vs 2 in the AI sample. Template: `{We/Product} {verb} {specific object} {qualifier}.` _(seen on Parsley Health, Basecamp, GiveDirectly)_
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
- SaaS (B2B / B2C software products) clichés: 'Supercharge', 'unlock', 'seamless', 'revolutionize'; 'All-in-one platform for modern teams'; Three-word taglines with commas

The lint (audit_ui) counts these tells: 3 or more distinct ones on a page reads as AI (2% of real homepages reach 3).

Direction notes on copy:
- Specific and technical: numbers, latency, commands.
- Show the command, then explain it.

## Never do (this direction)
- Purple-to-blue gradients
- Glowing neon everywhere
- Robot or brain illustrations
- The words 'revolutionize' or 'seamless'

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
- Never style ONE word differently inside a headline sentence (an italic/serif word, a coloured word, a highlighted word). 0 of 30 professional templates do it; it is the #1 AI tell. Emphasis applies to a whole line set on its own line (a serif second line in italic), a whole clause, a brand or product name split into two tones, or an attached object (number, image, index).
- No 4–6 word slogan headlines on every section. Follow the Type system's headline-copy rule (a name/label, or a full sentence with a full stop).
- Accessible: 4.5:1 text contrast, visible focus states, alt text, semantic HTML landmarks.

## Before you show the result
1. Run `audit_ui` with your code and `directionId: "dev-noir"`, `fonts: ["Imbue","Supreme","Geist Mono"]`. Fix every error and warning.
2. Check it at 375px, 768px, 1024px and 1440px: nothing overflows sideways, tap targets are 44px+, the primary CTA is reachable on mobile.
3. Tell the user which direction you used and what you'd tweak next.
