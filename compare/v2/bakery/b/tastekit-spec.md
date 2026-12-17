## Ask the client first
This page needs facts the brief doesn't give. **Before building, ask the user these in ONE message** (numbered, short, in their language), then call `decide_design` again with the request plus their answers in `content` (and the name in `brand`). If they say "you decide" or don't know, build now with the spec as it stands: every gap is a marked placeholder, never an invented fact.

1. Do you have photos: the place, the products, the people? Send them or a link (Google Drive, Instagram). _(the hero and the gallery are built round real photos; without them the page uses free stand-ins, each marked for replacing)_
2. Any real reviews or customer words? Paste two or three with first names, or say where they are posted (Google, Instagram). _(the proof section quotes them; without them it shows a labelled sample and no star rating)_

---

## What TasteKit decided
Niche: **Restaurant / bar / bakery / food brand** (research playbook applied; wrong? pass `niche` with the right id).

| Layer | Decision | Why |
|---|---|---|
| vibe | earthy, heritage, warm | one of the feels that work for restaurant / bar / bakery / food brand sites, chosen for this brand (re-roll for another) |
| audience | Walk-in locals want the address, opening hours and what's fresh today within seconds on a phone; others want to order a cake or a box ahead. | a counter shop, not a dining room: people come by or order ahead |
| goal | Order a custom cake on WhatsApp | the action your brief names |
| pageType | Landing page | fits what this kind of business needs |
| motion | expressive | noticeable motion with 1–2 signature moments, never on every section |
| theme | you decide | the direction's own default |
| style | none | most brands read best without a visual effect |
| direction | Warm Organic (warm-organic) | proven in this niche (restaurant); matches the feel you asked for: warm, earthy |

Don't ask the user to confirm these before building: build, then show the page and this table. They can change any line in one sentence ("darker", "less motion", "more playful") or ask for another take (`variant: 1, 2…`). The runner-up direction is **Neo-Brutalist Pop** (`neo-brutalist`).

---

# Design spec — Warm Organic × Restaurant / bar / bakery / food brand
> Earthy, human, tactile. Feels hand-made and trustworthy.
> Feeling to aim for: A small-batch brand's packaging brought to the screen.
> Design DNA #14uf8q0: fonts, colour mood and section patterns were chosen for THIS brand (seeded by product + brand), so another restaurant / bar / bakery / food brand gets a different combination. Pass `variant: 1, 2…` to re-roll.

## Niche: Restaurant / bar / bakery / food brand
Diners decide in seconds: where, when, what does it cost, can I book. Restaurant sites win on menu + reservation + atmosphere; food/CPG brands win on personality and a shop/store-locator. Fine dining sites are minimal and withhold information on purpose.
- Must have: menu (HTML text, not PDF), reservation/order CTA, address, hours, phone, map, dietary/allergen info
- Niche components: menu with category tabs and dotted leaders/prices; dietary tag chips (V, VG, GF); reservation widget (date/party/time) embedded in hero; location selector with hours; order/delivery toggle; gift card block
- What converts: Reservation or Order CTA persistent in header; Open-now/hours visible without scrolling; HTML menu indexed by Google; Location-first routing for groups

Build ONLY from this spec. When something isn't covered, decide in the spirit of the direction, not from habit.

## Brief
- **Product:** Neighbourhood bakery in Lahore that takes custom cake orders on WhatsApp
- **Audience:** Walk-in locals want the address, opening hours and what's fresh today within seconds on a phone; others want to order a cake or a box ahead.
- **Goal:** Order a custom cake on WhatsApp
- **Feel:** earthy, heritage, warm
- **Theme:** light · **Motion:** expressive · **Stack:** single HTML file
- **Stated price:** Rs 3,200 · Rs 9,500 · Rs 1,800 · Rs 950 · Rs 300 — show it in the Pricing section (the plan, what it includes, and the trial or first step), and once more beside the hero's main button. A price the client gave is content: never drop it or round it.

- **Brand (overrides defaults):** Sheereen Bakers

## Typography
- Display: **Young Serif** (headlines; heavy old-style display, google, OFL) — Heavy soft serif; sentence case at 40px+. A warmer, less-seen Fraunces alternative.
- Body: **Figtree** (text & UI; geometric sans, google, OFL) — Clean geometric with better small-size legibility than Poppins. Neutral; pair with a characterful display.
- Why this pair: Chunky old-style serif near Cheltenham warmth with a friendly humanist sans.
- Setting: display weight 400, tracking 0em, case none · body 16px / 1.45
- Type scale: major-third (ratio 1.25) — Calm marketing sites, healthcare, professional services, wellness
- Load:
  `<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=Young+Serif:wght@400&family=Figtree:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400&display=swap" rel="stylesheet">`
- **Weights loaded:** Young Serif 400 · Figtree 300/400/500/600. Any other weight named below means the nearest of these (no faux bold).

### Type system — Upright serif at regular weight
Measured from real templates: Miller Property, Astera, Sseraskin, Insurancer, Matter. Its exact CSS is in the Tokens block below — use it as-is.
- h1: clamp(2.5rem, 5vw, 4.25rem), weight 400, line-height 1.05, tracking 0em
- h2: clamp(1.9rem, 3.2vw, 2.75rem), weight 400, tracking 0em · body 16px / 1.45, weight 300
- Scale: Serif for headings, product names, prices and numbers; a light sans (300) for everything functional.
- **Headline copy:** Hero = 5-12 words, sentence case, no italics. Prices/figures set in the serif at heading size.
- Serif is NEVER italicised for emphasis.
- Serif tracking stays 0; only the sans may go negative.
- Quotes/testimonials may be set in the sans (counter-intuitive, reads designed).
- **Size owners:** hero h1 → the Hero block's size (clamp(3rem, 7vw, 6.5rem)); every other heading → this system.

### Section labels — Side-column label
1fr / 2fr grid: the section name sits in the narrow left column at h3 size, content on the right; or rotated -90deg in the margin. (Instead of letter-spaced tiny-caps eyebrows.)

### Emphasis — Only the unit takes the accent
Stats: figure in ink, unit (%, +, x, Rs) in --accent; or the reverse — but one rule site-wide.
The ONLY emphasis device in section headlines (the hero follows its recipe, always line-level). Never italicise, recolour or swap the font of a single word inside a sentence.

Optional extra signature (once at most): **Editorial drop cap**.
Typography rules: this pairing and the Type system already follow them (overused faces, family count, contrast axes, clamp sizes, tracking). Swapping fonts? `get_typography` with this brief's `product`, `vibe` and `directionId: "warm-organic"` lists them (engine: `typography --product … --vibe … --direction warm-organic`).
- Direction's type attitude (applied to THESE fonts): Headlines in the display font with SOFT=100 at weight 400–500 for a soft, warm serif.

If the user dislikes the fonts, offer these alternatives: Bricolage Grotesque + Petrona · Bonny + Author (or call get_design_spec with a new `variant`).
- Size curve (median of real sites, for every size you set, including the mobile size of each headline): 24px → 1.25 / 0 · 32px → 1.23 / 0 · 40px → 1.2 / 0 · 56px → 1.1 / -0.01em · 72px → 1.05 / -0.02em · 96px → 1 / -0.018em · 128px → 0.9 / -0.008em (line-height / tracking). Body: 16–18px at 1.5.

## Tokens
```css
:root {
  /* Brand colours: change these and every shade + token follows. */
  --primary: #B86835;
  --secondary: #3C9366;
  --neutral-tint: #A27651;
  /* Shades (fallback values; derived live below where supported) */
  --primary-50: #FFF5EF;
  --primary-100: #FEEADF;
  --primary-200: #FBD5C0;
  --primary-300: #F2B998;
  --primary-400: #E1976B;
  --primary-500: #C97845;
  --primary-600: #B86835;
  --primary-700: #8B4513;
  --primary-800: #6C3206;
  --primary-900: #4F2201;
  --primary-950: #2F1100;
  --secondary-50: #F0FAF3;
  --secondary-100: #E2F4E8;
  --secondary-200: #C6E8D3;
  --secondary-300: #A0D6B6;
  --secondary-400: #74BD94;
  --secondary-500: #4DA375;
  --secondary-600: #3C9366;
  --secondary-700: #176B44;
  --secondary-800: #085332;
  --secondary-900: #013B22;
  --secondary-950: #002111;
  --neutral-50: #FFF9F4;
  --neutral-100: #FBF0E8;
  --neutral-200: #E7DAD0;
  --neutral-300: #D3C4B9;
  --neutral-400: #AE9E92;
  --neutral-500: #87776A;
  --neutral-600: #6B5A4D;
  --neutral-700: #514135;
  --neutral-800: #36281D;
  --neutral-900: #1F150D;
  --neutral-950: #110904;
  /* Semantic tokens: always style with these or with the shades, never raw hex */
  --bg: var(--neutral-100);
  --surface: var(--neutral-50);
  --text: var(--neutral-900);
  --muted: var(--neutral-600);
  --border: var(--neutral-200);
  --accent: var(--primary-600);
  --accent-text: #000000;
  --highlight: var(--secondary-700);
  --accent-ink: var(--primary-700);
}
@supports (color: oklch(from red l c h)) {
  :root {
    --primary-50: oklch(from var(--primary) 0.975 min(calc(c * 0.12), 0.013) h);
    --primary-100: oklch(from var(--primary) 0.95 min(calc(c * 0.22), 0.028) h);
    --primary-200: oklch(from var(--primary) 0.9 min(calc(c * 0.42), 0.058) h);
    --primary-300: oklch(from var(--primary) 0.83 min(calc(c * 0.66), 0.105) h);
    --primary-400: oklch(from var(--primary) 0.74 min(calc(c * 0.88), 0.175) h);
    --primary-500: oklch(from var(--primary) 0.65 min(calc(c * 1), 0.169) h);
    --primary-600: var(--primary);
    --primary-700: oklch(from var(--primary) 0.47 min(calc(c * 0.92), 0.122) h);
    --primary-800: oklch(from var(--primary) 0.39 min(calc(c * 0.8), 0.101) h);
    --primary-900: oklch(from var(--primary) 0.31 min(calc(c * 0.68), 0.08) h);
    --primary-950: oklch(from var(--primary) 0.22 min(calc(c * 0.55), 0.057) h);
    --secondary-50: oklch(from var(--secondary) 0.975 min(calc(c * 0.12), 0.037) h);
    --secondary-100: oklch(from var(--secondary) 0.95 min(calc(c * 0.22), 0.077) h);
    --secondary-200: oklch(from var(--secondary) 0.9 min(calc(c * 0.42), 0.167) h);
    --secondary-300: oklch(from var(--secondary) 0.83 min(calc(c * 0.66), 0.194) h);
    --secondary-400: oklch(from var(--secondary) 0.74 min(calc(c * 0.88), 0.173) h);
    --secondary-500: oklch(from var(--secondary) 0.65 min(calc(c * 1), 0.152) h);
    --secondary-600: var(--secondary);
    --secondary-700: oklch(from var(--secondary) 0.47 min(calc(c * 0.92), 0.11) h);
    --secondary-800: oklch(from var(--secondary) 0.39 min(calc(c * 0.8), 0.091) h);
    --secondary-900: oklch(from var(--secondary) 0.31 min(calc(c * 0.68), 0.072) h);
    --secondary-950: oklch(from var(--secondary) 0.22 min(calc(c * 0.55), 0.051) h);
    --neutral-50: oklch(from var(--neutral-tint) 0.985 0.01 h);
    --neutral-100: oklch(from var(--neutral-tint) 0.962 0.0163 h);
    --neutral-200: oklch(from var(--neutral-tint) 0.895 0.02 h);
    --neutral-300: oklch(from var(--neutral-tint) 0.83 0.0225 h);
    --neutral-400: oklch(from var(--neutral-tint) 0.71 0.025 h);
    --neutral-500: oklch(from var(--neutral-tint) 0.58 0.0275 h);
    --neutral-600: oklch(from var(--neutral-tint) 0.48 0.03 h);
    --neutral-700: oklch(from var(--neutral-tint) 0.39 0.03 h);
    --neutral-800: oklch(from var(--neutral-tint) 0.29 0.0275 h);
    --neutral-900: oklch(from var(--neutral-tint) 0.205 0.0225 h);
    --neutral-950: oklch(from var(--neutral-tint) 0.15 0.0188 h);
  }
}
:root {
  --font-display: "Young Serif", Georgia, serif;
  --font-body: "Figtree", system-ui, sans-serif;
  --font-mono: ui-monospace, monospace;
  --radius: 28px;
  --radius-button: 999px;
  --radius-input: 12px;
  --radius-card: 28px;
  --radius-image: 24px;
  --radius-pill: 999px;
  --control-sm: 36px;
  --control-md: 44px;
  --control-lg: 48px;
  --control-px: 20px;
  --input-h: 48px;
  --touch-min: 44px;
  --space-section: 128px;
  --space-section-sm: 80px;
  --shadow-overlay: 0 12px 32px -12px rgb(0 0 0 / 0.22), 0 2px 6px rgb(0 0 0 / 0.06);
  --ease: cubic-bezier(0.45, 0, 0.55, 1);
  --text-sm: 0.850rem;
  --text-base: 1.063rem;
  --text-lg: 1.328rem;
  --text-xl: 1.660rem;
  --text-2xl: 2.075rem;
  --text-3xl: 2.594rem;
  --text-4xl: 3.242rem;
  --text-hero: clamp(2.5rem, 5vw, 4.25rem);
}
body { background: var(--bg); color: var(--text); font-family: var(--font-body); font-size: var(--text-base); -webkit-font-smoothing: antialiased; }
h1, .display { font-family: var(--font-display); font-size: clamp(2.5rem, 5vw, 4.25rem); font-weight: 400; line-height: 1.05; letter-spacing: 0em; text-wrap: balance; font-synthesis: none; }
h2 { font-family: var(--font-display); font-size: clamp(1.9rem, 3.2vw, 2.75rem); font-weight: 400; line-height: 1.1; letter-spacing: 0em; text-wrap: balance; font-synthesis: none; }
body { font-size: 16px; font-weight: 300; line-height: 1.45; }
h1 em, h1 i, h2 em, h2 i { font-style: normal; } /* no single-word italic emphasis — see Type system */
@media (max-width: 767px) { /* mobile sizes: line-height from the measured size curve */
  h1, .display { line-height: 1.2; letter-spacing: 0; }
  h2 { line-height: 1.24; letter-spacing: 0; }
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
- **Text on a filled shade** (bands, chips, buttons; body text needs 4.5:1): primary 50–500 → --text (≥5.3:1); 600 → large type only (best 4.3:1); 700–950 → white (≥7.0:1). Secondary 50–600 → --text (≥4.7:1); 700–950 → white (≥6.5:1).
- Two brand colours, each with 11 shades: --primary = #B86835 (sits on primary-600); --secondary = #3C9366 (sits on secondary-600). Greys come from `--neutral-*`.
- Use shades by step: `--primary-500`, `--primary-100` for a tinted panel, `--neutral-200` for rules. Semantic tokens (--bg, --text, --accent…) already point at the right steps.
- To re-theme, change only `--primary` / `--secondary`: all shades and tokens follow. If the new colour is much lighter or darker, re-run the palette so text contrast stays checked.
- Never add colours outside these scales.

### Colour system — One hue ramp
Accent share of the page: **whole page is the hue** (measured on Sseraskin, Dwellis, Portfolifa, Statute).
- Background, surfaces, borders, text and buttons are all steps of ONE hue (light ramp to deep ink).
- Cards = the brand hue at 5% and 10% opacity.
- No second hue.
- Muted text = the text colour at 60–80% opacity (or --muted). Separate sections with 1px hairlines / close tones; at most ONE inverted band.

## Shape & components
- Buttons: **pill (999px) buttons** · inputs 12px · cards 28px · images 24px (from the direction). Use these four radii and the pill only; no other values.
- Control heights: sm 36px (nav, inline) · md 44px (default) · lg 48px (hero / main CTA) · inputs 48px. Horizontal padding 16/20/24px. One primary button per view; the second action is outline, text link or ghost.
- Spacing: 4px base, steps 4 · 8 · 12 · 16 · 24 · 32 · 48 · 64 · 128px. Section gap 128px (desktop) / 80px (mobile).
- Elevation — **soft**:
  - This direction allows a soft shadow, but give it to ONE raised thing per section (the hero product shot, one featured card), never to every card.
  - Menus, modals and toasts use --shadow-overlay.
  - Measured: only 2% of real sites shadow ordinary cards; 55% use hairlines.
- Direction notes: radius 20–28px on images, 999px pills for buttons; borders none, use background tone shifts; shadows very soft, warm-tinted: 0 20px 40px -20px rgba(80,50,20,0.25)

## Layout
- Organic shapes: images in arches or blob masks, section edges with soft waves.
- Content slightly off-center, with handwritten-style annotations or arrows.
- Subtle paper grain texture over the whole page (SVG noise at 4% opacity).

## Nav — Open-now status and an Order on WhatsApp button (`reserve-header`, The facts in the bar)
Why: made for this kind of business; matches the feel (warm, friendly, practical); opening hours matter before a visit. A hospitality header: the name, four links, a live status ('Open now · until 11pm') and an Order on WhatsApp button; on phones a bottom action bar holds Call, Directions and Order on WhatsApp within reach of the thumb.
- **Bar (sticky):** 72–80px, edge to edge; name left, links in the middle or after the name, then the status chip (a small dot and 'Open now · until 11pm') and a solid Order on WhatsApp button at the right.
- **This brief adds:** the phone number as a tel: link; today's hours in words ('Open until 11pm').
- **Phone (fullscreen):** closed: Name left, Menu right; a bottom action bar (64px plus the safe area) holds Call, Directions and Order on WhatsApp, always visible. Open: close → links at 32px → hours for each day and the address → Instagram and the phone number. The bottom bar covering the page's own last button and the cookie banner; pad the page's bottom by its height.
- **Every header:** skip link first; <header><nav aria-label="Main">, aria-current="page" marked by more than colour; menu = <button aria-expanded aria-controls> that turns into Close in place; overlays trap focus, close on Esc, return focus, lock scroll; dropdowns open on click/Enter, never hover-only; 44px targets; the main action stays in the phone bar; scroll-padding-top = bar height.
Full recipe: `get_nav_catalog({ id: "reserve-header" })`. Others: `overlay-preview`, `centred-split`.

## Hero — Products rising from the counter (`peek-product-row`)
Family: **Peek over the band**: Subjects lean over the top edge of a colour band that carries the proof numbers, as if looking over a counter.
Why: made for this kind of business; matches the feel (warm, crafted, playful); the display face is a serif, which this hero is set in.

A headline on top, and a row of product cut-outs rising from behind a wide counter band that holds the price strip and a single button.

```
      Fresh every morning
   [jar] [bottle] [bag] [tin]
|== name · Rs 850 == name · Rs 1,200 ==|
```

- **Composition:** centered · **Depth:** subject-over-type · **Subject:** cutout
- **Layers, back to front:** 1) page tint 2) headline 3) 4 product cut-outs of different heights 4) counter band in the dark brand shade with names and prices along its top edge
- **Assets:** A cut-out subject (transparent PNG/WebP). Free stock photos are rarely cut out: ask the user for one, cut one with a background remover, or use the recipe's fallback. Never fake a cut-out with a rectangular photo and a drop shadow.
- **Headline type:** warm grotesk or soft serif · clamp(3rem, 7vw, 6.5rem) · line-height 0.95 · tracking -0.02em. Centred above the products. Fonts stay the spec's: this sets size, leading and placement for the hero h1 only.
- **Emphasis:** Second line in the muted ink. Line-level only: never one word inside a sentence.
- **Colour:** Counter in the darkest brand shade; prices in paper; products bring their own colours.
- **Image:** focal point: Products' bases hidden behind the counter top. Text safe zone: Top 35% for the headline. Without the asset: Packshots on white with mix-blend-mode: multiply on a light counter.
- **Around the headline:** names + prices on the counter edge; small 'new' sticker on one product.
- **Action:** One button on the counter.
- **Motion:** Products rise in sequence, 80ms apart. Reduced motion: everything static in its final place.
- **Accessibility:** Each product name/price is a link.
- **Don't use when:** Services with no physical product.

### Hero on phones (375px) — text-first, content height
- **Order:** 1) headline with its muted second line 2) two products rising behind the counter 3) counter: button, then two names with prices
- **Headline:** clamp(2.6rem, 11vw, 3.2rem), at most 3 lines.
- **Visual:** Two products, 42vw each, arch-topped, bases hidden behind the counter top.
- **Keeps:** 'new' sticker; one button. **Drops:** the other two products (they move to the swipe row below the hero).
- **Action:** Full-width button at the top of the counter, above the fold.
- **Tablet:** Three products and a three-column counter.
- **Watch for:** Four products at 25vw each are too thin to read as products; two at 42vw do.
- **All heroes:** h1 + primary button on the first 375×667 screen; min-height 100svh, never 100vh; text in normal flow; a portrait crop that keeps the focal point; at most two satellites; swipe rows snap without moving the page; 48px+ buttons; no parallax; nothing scrolls sideways at 320px.

Hero rules that make this work: two sizes only inside the hero (display + small text, 5–10× apart); the headline's width is tied to the image; the type colour is sampled from the image; a subject may cover only part of a name or brand, never the message line.

Other heroes that fit (switch with `hero: "<id>"`): **Filmstrip with captions** (`strip-filmstrip-captions`, Headline over a treated image strip) · **Cut-out on a soft blob** (`cutout-on-blob`, Cut-out on a shape). Browse all 29 in the Hero Lab or with `get_hero_catalog`.

## Page composition (landing page, Restaurant / bar / bakery / food brand)
- Grid: **12-col, text cols 3-10** — 12 cols, 24px gutters, 6vw margins; copy in cols 3-8, images bleed to col 12 or col 1.
- Rhythm: **Index then long-form** — Page opens with a compact list or ticker, then alternates short text rows (articles, dates) with a single large feature card.

1. **nav — Open-now status and an Order on WhatsApp button (The facts in the bar)** (`reserve-header`)
   Built from the **Nav** block (above the hero).
2. **hero — Products rising from the counter (Peek over the band)** (`peek-product-row`)
   Full recipe in the **Hero** block below.
3. **motion-story — Ingredients into the bowl (Put it together)** (`ingredient-drop`)
   Built from the **Motion story** block below.
4. **story — Heritage block with thumbnail row** (`story-heritage-block-thumb-row`)
   Large photo (cols 1-7, 4:3) with 'Since 2011' (the brief's year) heading and paragraph (cols 9-12); beneath, a row of six equal archival thumbnails 160px with 8px gaps. 375px: photo full width, thumbs in a horizontal scroller.
   ```
   Since 2011
   [ large photo ]   paragraph
   [t][t][t][t][t][t]
   ```
5. **team — Letter from the founder (One person, or a few)** (`founder-letter`)
   Built from the **Team** block below.
6. **stats — Numbers between photos (Numbers on pictures)** (`photo-tiles`)
   Built from the **Stats** block below.
7. **menu-list — Dotted-leader menu** (`menu-dotted-leader`)
   Name left, dotted leader (border-bottom: dotted, flex 1), price right tabular; description 14px italic muted. Two columns at 1024, one at 375px with category title sticky.
   **Must include for this niche:** menu (HTML text, not PDF); dietary/allergen info
   ```
   Flat white ......... 4.5
     oat milk, double shot
   ```
8. **pricing — Tiers you can see (Packages you can picture)** (`object-tiers`)
   Built from the **Pricing** block below.
9. **proof — Magazine cover tear-sheet row** (`proof-tearsheet-cover-row`)
   A single row of 4-5 portrait magazine covers or opening spreads at a 3:4 ratio (about 200px wide at desktop, 24px gaps), each slightly rotated 0-2deg or set flat with a thin drop shadow. Under each: publication in 14px caps, issue and month in mono 12px, and the whole item links to the feature. Eyebrow label left-aligned above. At 375px it becomes a horizontal scroll-snap strip showing 2.3 covers at once so the next cover peeks in.
   ```
   | AS SEEN IN                                               |
   | [cover] [cover] [cover] [cover] [cover]                  |
   | Wallpaper* Kinfolk  AD    Cereal  Elle Deco              |
   | Issue 214  No. 9    Mar   Vol. 31 Oct                    |
   ```
10. **contact-booking — WhatsApp first (Chat first)** (`whatsapp-first`)
   Built from the **Contact** block below.
   **Must include for this niche:** reservation/order CTA; address, hours, phone, map
11. **footer — Drawn map and today's hours (Visit and hours)** (`visit-map-hours`)
   Built from the **Footer** block below.

**Section code (build from it).** Each of these sections has working HTML/CSS in the TasteKit lab, desktop and phone. Fetch it before building the section and keep its composition, with this spec's tokens and the client's content: `get_section_code({ ids: "reserve-header,peek-product-row,founder-letter,photo-tiles" })`, `get_section_code({ ids: "object-tiers,whatsapp-first,visit-map-hours" })` (engine: `code reserve-header,peek-product-row,founder-letter,photo-tiles,object-tiers,whatsapp-first,visit-map-hours`).

Each section uses a DIFFERENT pattern on purpose. Don't swap them back to the generic version (centered hero + two buttons, 3 icon cards, testimonial cards, 3 boxed pricing cards with a glowing middle one). Leave out sections the brand has no real content for.
**Anti-template:** Do NOT default to a grid of 3 or 6 identical icon+title+text feature cards. Show features as product moments.

## Motion story — Ingredients into the bowl (`ingredient-drop`, Put it together)
Why: there is food worth building in front of the visitor. Right after the hero. Pins 4 screens: the page's only pin; moments stay calm here.
- **Assets:** 4 assets, planned not made (prompts in the recipe); no AI: real photos or CSS shapes. Text stays real text.
- **Phone:** short-pin, about 2 screens for 4 chapters (keep the 4 that matter most). **Reduced motion:** the composed still.
Recipe, code, prompts: `get_story_catalog({ id: "ingredient-drop" })`. Others: `tap-stories`, `day-to-dusk`.

## Stats — Numbers between photos (`photo-tiles`, Numbers on pictures)
Why: made for this kind of business; matches the feel (energetic, bold, modern). A bento of photos and number tiles: each figure on a solid tile next to a photo of what it counts (rooms beside the room count, classes beside the class).
- **Each figure:** Tile in the brand colour or ink; number 64–88px in paper; label 15px; each tile beside the photo it describes. **Honest:** Photos are of this place; each tile's number describes the photo beside it. Unit and period on every figure; no '10K+' habit. **Needs:** the real figures, each with unit, period and source; real photos of what the numbers count; none to give, drop the section.
- **Phone (grid-2):** 1) head 2) a 2-column grid: photo, tile, tile, photo 3) the last photo full width. Without the pairing the tiles become floating stats; keep each tile next to its photo.
Full recipe: `get_stats_catalog({ id: "photo-tiles" })`. Others: `rating-sources`, `one-giant-figure`.

## Team — Letter from the founder (`founder-letter`, One person, or a few)
Why: matches the feel (personal, warm, honest); one founder is the face of it. A short letter in the founder's own voice, set like a page: greeting, three or four paragraphs on why the business exists, a handwritten signature with the name and date, and one portrait (or none) beside it.
- **Honest:** real names, roles, credentials; never stock or AI faces. No photos given: initials or words, not faces. **Needs:** the founder's own words and signature.
- **Phone (story-stack):** label → portrait 4:5 (if any) → the letter at 18px → signature, name and date → P.S. with a reply link.
Full recipe: `get_team_catalog({ id: "founder-letter" })`. Others: `specialist-directory`, `initials-monograms`.

## Pricing — Tiers you can see (`object-tiers`, Packages you can picture)
Why: matches the feel (playful, warm, friendly); the brief invites drawings. Each tier is drawn as an object that grows (a small bag, a bigger bag, a crate; a sapling, a tree; a silver ring, a gold one), with its name and price under the drawing.
- **Each price:** Drawing (120–220px tall, growing), name, the price in the unit the business really charges (per delivery and per month for a subscription; a fee or commission with one worked example for a service or agency), 3–4 lines of what's in it ('250 g, every two weeks'), a button. Real numbers with currency and period; say what's included and what isn't; at most one pick, with the reason; the button names the plan. **Needs:** the real prices, with currency, period and what's included; drawings in one consistent line style.
- **Phone (swipe-row):** 1) head 2) the tiers as a swipe row (drawing on top of each card), the pick first 3) count. When stacked the growth disappears; a swipe row keeps them side by side.
Full recipe and phone rules: `get_pricing_catalog({ id: "object-tiers" })`. Others: `starting-at`, `price-matrix`.

## Contact — WhatsApp first (`whatsapp-first`, Chat first)
Why: the visitor chats. One big 'Chat on WhatsApp' button with the message already written, the number written out, who replies and when, a QR code for desktop and calling as the second way.
- **Channels:** only phone, WhatsApp, address, hours; invent none. Promise: "We reply within [fill in]".
- **Phone (tap-buttons):** head and who replies → full-width WhatsApp button, the prefilled message under it → the number in text; 44px+ taps.
Full recipe: `get_contact_catalog({ id: "whatsapp-first" })`. Others: `visit-block`, `channel-cards`.

## Footer — Drawn map and today's hours (`visit-map-hours`, Visit and hours)
Why: made for this kind of business; matches the feel (warm, friendly, crafted); people visit you, so the address and hours lead. The footer is a visit card: a big 'Find us' with the address beside a simple drawn map with one pin, and an hours table with today's row highlighted, a 'Book a table' button and 'Get directions'.
- **Closing band:** A big 'Find us' (or 'Come in') heading with the address as two lines under it and the neighbourhood named.
- **Links:** Hours table (7 rows or grouped days), one small group of 3–4 site links, own channels. **Bottom row:** Logo, copyright and a credit for the map data if a real map is used.
- **Colour:** Deep brand colour (espresso, forest, oxblood) with cream text; the pin and today's row in the accent.
- **Phone (one-column):** 1) Find us + address 2) Open now badge 3) Get directions + Book buttons 4) the map, full width, 200px tall 5) hours table 6) site links 7) bottom row. Two buttons at 48px, half width each (Directions opens the maps app with the address; Book opens the booking page); the phone number is a tel: link. All footers: closing line + one full-width 48px button before the links; 44px tap rows; 3+ link groups fold into accordions (contact never folds); tel:/mailto:/map links at 16px+; 16px newsletter input; big names fit 320px; scenes get a phone crop; safe-area padding at the bottom.
Read the full recipe before building (layers, type, extras, wireframe, phone plan): `get_footer_catalog({ id: "visit-map-hours" })`. Others: `scene-photo-glass-bar`, `app-fan-screens`.
- **For this brief:** No social accounts in the brief: 'own channels' are the ones it names (WhatsApp, phone, email) or nothing; never icons for accounts that may not exist.

## Responsive
- Design at 375px and 1440px; check 768px and 1024px too (the two widths real sites break at most: 82% and 89%). Breakpoints are Tailwind v4's defaults: sm 640, md 768, lg 1024, xl 1280.
- Grids: 3-up → 2-up at md → 1-up below md. Never squeeze 3 columns into a phone.
- Rows that don't fit (logo strips, tabs, product rows, pricing comparison) become a horizontal scroll-snap row with the next item peeking, not a wrapped pile.
- Every tap target is at least 44px tall. Small (sm) buttons and icon buttons keep a 44px hit area with padding or a ::before overlay.
- Section spacing: 128px on desktop, 80px under md. Side padding 20–24px on phones.
- Headlines step down with clamp(), and line-height loosens as size drops (see the size curve in Typography). Never set the mobile h1 at the desktop line-height.
- Images keep their aspect ratio and crop with object-fit; full-bleed bands stay full-bleed, framed images keep their radius.

## Components
- Pill buttons in terracotta with a tiny icon that nudges on hover.
- Testimonials as handwritten-feeling quotes with real photos, not star ratings.

## Motion — expressive
### Motion system — Playful springy
Easing: cubic-bezier(.34,1.56,.64,1) overshoot for objects, linear for loops. Duration: .1-.3s for UI (Oatly .1s is its most common), .32s for data, 30s marquee. What moves: buttons (elastic tap), bars/stickers, marquees, Lottie illustrations. What never moves: body copy, forms, prices. Signature moment: chart bars that land with a 10% overshoot, or a magnetic CTA.
Seen on: oatly.com, cuberto.com, graza.co.
- **One easing for the whole page:** `cubic-bezier(.34,1.56,.64,1)`. Exits are faster than entrances (≈ ⅓ of the entrance time).
- Measured on 631 professional interactions: hovers 300–600ms (median 500), clicks 262–475ms (median 300). Text and images may take 0.8–1.2s; UI feedback never more than 300ms.
- Reveal 1–3 moments per page, not every section. Above-the-fold content is visible on first paint (animate it on load only if it stays readable, never from opacity 0 waiting for scroll).
- Hover: change something INSIDE a still frame (label roll, fill sweep, image zoom 1.03–1.1 inside overflow:hidden), not lift + shadow on the card.

### Signature moments (1) — build these, they are what visitors remember
Each one owns exactly the section named. Everything else on the page stays calm around it.

#### Layered rise (`layered-rise`) → the **story** section (built with the *Heritage block with thumbnail row* pattern)
A large image rises from below the fold into place while two offset colour blocks behind it rise at different speeds and settle a beat earlier, so the picture lands on a stack of shapes with real depth. Scrubbed to the scroll (it plays backwards if you scroll up), no pinning. The portfolio-site effect people remember.
Code: fetch `layered-rise` with `get_motion_recipes` (listed in the fetch line below).
Knobs: Block colours: `--rise-a` / `--rise-b` (default a light tint of the primary and the accent). Use the palette tokens, never new hues. · Travel: `--rise-dist` (default 45vh): how far below its place the image starts. · Stage ratio: `--rise-ratio` (default 4 / 5): match the photo and the section's own pattern (a heritage block's 4:3 photo is `--rise-ratio: 4 / 3`). · Flip the composition with `.rise--flip` (image left, copy right) when two rises sit on one page; never more than two.
Mobile: Single column, image under the copy, travel halved. Blocks stay inside the section (overflow clipped), so nothing scrolls sideways.
Reduced motion: Everything sits in its final place; no movement.

Use exactly these patterns (5; each one's reduced-motion plan and "don't use for" come with its code):
- **Data bars settle with a small overshoot** (`chart-bar-spring`, subtle) · measured: duration_ms 320 · easing cubic-bezier(.34,1.56,.64,1) · distance scaleY 0 -> 1 from bottom · stagger_ms 40
- **Magnetic button** (`magnetic-button`, expressive) · measured: duration_ms 600 · easing return: cubic-bezier(.34,1.56,.64,1) · distance button 30% of pointer offset, label extra 15% · max_px 18
- **CSS marquee that respects the user** (`marquee-css`, subtle) · measured: duration_ms 30000 · easing linear · distance -50% of a duplicated track · speed ~40-60px/s
- **Label rolls up to a duplicate on hover** (`button-label-roll`, subtle) · measured: duration_ms 450 · easing cubic-bezier(.16,1,.3,1) · distance translateY -100% (one line-height)
- **Press feedback (active state), not hover lift** (`press-feedback`, subtle) · measured: duration_ms 150 · easing cubic-bezier(.4,0,.2,1) · distance scale .97 on :active

#### Direction signature: Gentle float (`float-gentle`, subtle)
Floating UI chips around a phone mockup, decorative shapes.
Code: fetch `float-gentle` with `get_motion_recipes` (listed in the fetch line below).

**Get the code before you build:** call `get_motion_recipes` with `ids: ["layered-rise", "chart-bar-spring", "magnetic-button", "marquee-css", "button-label-roll", "press-feedback", "float-gentle"]` (engine: `recipes layered-rise chart-bar-spring magnetic-button marquee-css button-label-roll press-feedback float-gentle`). Use it as-is; tune only the knobs it names.

Motion never-do (habits that read as AI-generated; the full list comes with that call): the system rules above, and
- Numbers that count up from 0 on every stat - pros keep the real value in the HTML, use tabular-nums, and either do not animate or ease from ~80%.
- Floating gradient blobs (purple/blue) drifting behind the hero - no measured award site in this sweep used them; ambient motion there is static grain (Lemaire) or one slow linear shine (Mercury).
- Bouncy/elastic easing on menus, modals and data - overshoot is reserved for playful objects; menus use 120-300ms no-overshoot curves (Linear, Mercury).

## Imagery — 19 images (budget 8–19)
Measured on real homepages — hotels and restaurants: hero photo/video, places, 2–3 experiences; trimmed because the direction's look is quiet. Strong pages leave 30–50% of sections with no photo; raised to 19 because the chosen recipes need that many (pick photo-free recipes to stay leaner). More is not better: an image in every card is the AI-template look.
The chosen recipes are built on 19 of these (hero 4, story 7, stats 3, proof 5): plan for all of them, or give a whole row its own fallback (drawn thumbs, the hero's "Without the asset" plan, the placeholder frame); never half a row.

| Section | Images | What the photo shows | Search query | Aspect |
|---|---|---|---|---|
| hero | 4 | 4 cut-out subjects: the product, dish or object itself (or the person the page is about) on a transparent background, same light (without cut-outs, the Hero block's "Without the asset" plan) | `restaurant cut-out subjects product dish` | 16:9 on desktop, 4:5 crop on phones |
| story | 7 | one large 4:3 photo of the place or the work + six thumbnails (real old photos; with none, recent photos of the area, the work or the product, never fake sepia) | `restaurant one large place work` | 3:2 |
| stats | 3 | Real food photographed at table height in natural light with imperfect plating | `restaurant food photographed table height` | 3:2 of the place the numbers count |
| proof | 5 | 4–5 real magazine covers or opening spreads | `restaurant magazine covers opening spreads` | 3:2 |

No photos in: motion-story, team, menu-list, pricing, contact-booking. Carry those with type, colour and the graphic language below.

### Treatment — Warm grade · Frame — Arch
A gentle shared grade (slightly warmer, a touch less saturated, lifted blacks) so photos from different sources sit together like one shoot. Tall images with a full round top (a doorway). Hospitality, wedding, wellness, luxury.
Wrap every content image as `<figure class="ph t-… f-…" data-replace="…"><img …></figure>`:
```css
.ph { position: relative; margin: 0; overflow: hidden; background: var(--neutral-200); }
.ph > img, .ph > video { display: block; width: 100%; height: 100%; object-fit: cover; }
.ph[data-fit="contain"] > img { object-fit: contain; }
.ph.t-warm > img { filter: saturate(.9) sepia(.08) contrast(.98) brightness(1.02); }
.ph.t-warm::after { content: ""; position: absolute; inset: 0; pointer-events: none;
  background: color-mix(in oklch, var(--primary-100) 22%, transparent); mix-blend-mode: multiply; }
.ph.f-arch { border-radius: 999px 999px 0 0 / 50% 50% 0 0; aspect-ratio: 3 / 4; }
```

### Sourcing (no API keys)
- Hot-link free photos by URL, no API key: Unsplash first (never Unsplash+ or plus.unsplash.com), Pexels as the fallback, Openverse or a Wikipedia file for real places, artworks and history (credit CC BY files). The exact search steps and URL formats (size, crop, quality) come with `get_imagery` or `tastekit-imagery/references/photos.md`; `source.unsplash.com` is dead.
- Check each URL returns an image before shipping. No picsum, no placeholder services, no AI renders.
- Size every URL for its slot: hero 1920–2400w, half-width 1200w, cards 800w, thumbnails 480w. Add `loading="lazy"` below the fold and `width`/`height` attributes so nothing jumps.
- Every content image gets a descriptive `alt` (what's in the photo, not "image") and `data-replace="<section>: <what the real photo should show>"` so the user can find and swap it later. Credit the photographer if the source asks for it (in the footer or an HTML comment).
- If you can't reach the web, or a photo fails to load, don't use grey boxes, picsum or emoji: render the graphic-language placeholder frame below at the same aspect ratio, with the same data-replace label.
- Pick photos that obey the treatment and frame below: similar light, the subject away from where text will sit, no watermarks, no AI-looking renders, no people looking at laptops and smiling.
- **No photos from the client (none in the brief):** free photos can't show THIS business. In hero, story, use honest stand-ins (the material, the city, the street, captioned as stand-ins; items and cases labelled "Sample"; a named city, area or landmark: Wikimedia Commons, with author and licence credited) or the placeholder frame with its `data-replace` label, or the row's own fallback; never a stock interior, team, project or item passed off as theirs.

## Graphic language
The brand's own marks, so the page has identity before (and between) the photos. Use the primary motif in its places; the accent at most twice.

### Primary motif: Dotted leaders (`dotted-leaders`)
A dotted line joining a label to its value: menu item … price, spec … value.
- Where: Menus, spec tables, price lists.
- How much: Only in label/value lists.
- Don't: Dotted leaders in navigation or feature lists.
```css
.leader-row { display: flex; align-items: baseline; gap: .5em; }
.leader-row .leader { flex: 1; border-bottom: 1.5px dotted var(--neutral-400); translate: 0 -.3em; }
.leader-row .val { font-variant-numeric: tabular-nums; color: var(--neutral-900); }
```
```html
<p class="leader-row"><span>Cortado</span><span class="leader"></span><span class="val">Rs 650</span></p>
```

### Accent motif: Hand-drawn marks (`hand-drawn-marks`)
A loose marker stroke under a whole phrase, or a hand-drawn arrow pointing at the CTA. Drawn once, on view.
- Where: Under one phrase in the hero or beside the main CTA.
- How much: One mark per screen, three per page at most. Under a whole phrase, never one styled word.
- Don't: A squiggle under a word in every heading.
```css
.scribble { position: relative; display: inline-block; }
.scribble svg { position: absolute; left: -2%; bottom: -.35em; width: 104%; height: .5em; overflow: visible; }
/* No vector-effect: non-scaling-stroke here. With it, Chromium measures the dash in screen pixels and ignores
   pathLength="1", so the line only drew about 60% of the way. */
.scribble path { fill: none; stroke: var(--primary-500); stroke-width: 3; stroke-linecap: round;
  stroke-dasharray: 1; stroke-dashoffset: 1; animation: draw 1s .3s var(--ease, ease-out) forwards; }
@keyframes draw { to { stroke-dashoffset: 0; } }
@media (prefers-reduced-motion: reduce) { .scribble path { animation: none; stroke-dashoffset: 0; } }
```
```html
<span class="scribble">open every morning<svg viewBox="0 0 200 12" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" d="M2 8c40-6 90-7 130-3 22 2 44 1 66-3"/></svg></span>
```

### Placeholder frame (no photo yet, or a photo failed)
```css
/* Higher specificity than the treatment rules, so a placeholder never inherits a photo filter. */
.ph.ph.ph:not(:has(img, video)), .ph.ph.ph.is-empty { display: grid; place-items: end start; padding: 12px; min-height: 120px;
  background: var(--primary-100); color: var(--primary-800); font: 500 .75rem/1.3 var(--font-mono, ui-monospace, monospace); }
.ph.ph.ph:not(:has(img, video))::before, .ph.ph.ph.is-empty::before { content: ""; position: absolute; inset: 0; mix-blend-mode: normal; opacity: 1; background: linear-gradient(90deg, color-mix(in oklch, var(--primary-800) 30%, transparent) 50%, transparent 50%) 0 70% / 6px 1.5px repeat-x; }
.ph.ph.ph:not(:has(img, video))::after, .ph.ph.ph.is-empty::after { content: attr(data-replace); position: relative; inset: auto; background: none; mix-blend-mode: normal; opacity: 1; z-index: 1; }
```
```js
// A photo that fails to load turns into the branded placeholder (keeps its data-replace label).
document.querySelectorAll('.ph > img').forEach((img) => img.addEventListener('error', () => { img.parentElement.classList.add('is-empty'); img.remove(); }, { once: true }));
```

## Background — Tonal wash (`tonal-wash`, Quiet gradients)
Whole page (under every section); static. Why: matches the feel (calm, clean, trustworthy).
- **Text:** --text, no scrim, 4.5:1. **Phone:** the light pool gets wider and shorter so it still sits over the headline on a tall.
Code: `get_background_catalog({ id: "tonal-wash" })`. Or: `paper-grain`, `terrazzo`.

Direction notes on imagery:
- Warm natural photography, hands, materials, close-ups.
- Illustrations with visible texture.

## Copy
Measured on 43 real homepages vs AI-generated pages: AI copy gives itself away by its SHAPE, not its words.

Use the user's real content first:
> Sheereen Bakers, no logo yet (wordmark). A neighbourhood bakery in Lahore. Custom cakes to order on WhatsApp (birthdays, mehndi and walima, Eid, office parties), plus a daily counter: cupcakes, cookies and fresh bread. Since 2011, started by Amna Riaz in her mother's kitchen; the shop opened in 2016. Address: 22-C Main Market, Gulberg II, Lahore. Hours: every day 9 am to 11 pm; Friday closed 1 pm to 2:30 pm. WhatsApp (orders and questions): +92 321 4455 712. No email. Instagram: @sheereenbakers. Prices: custom cake from Rs 3,200 for 2 lb; tiered cake for mehndi or walima from Rs 9,500; cupcakes Rs 1,800 a box of 6; cookies Rs 950 a box of 12; delivery in Lahore Rs 300. Custom cakes need 3 days' notice; a 50% advance confirms the order. How an order works: send the occasion, date and number of guests on WhatsApp, we suggest a size and flavours, you send a picture or idea for the design, we confirm the price and take the advance, pick up at the shop or we deliver. Customer quotes: 'Ordered my daughter's unicorn cake two days before, still perfect.' - Hira, Model Town. 'The walima cake fed 200 people and nobody left a slice.' - Usman, DHA. 'Best chocolate fudge in Gulberg. I buy a box every Friday.' - Sana. Photos: chocolate fudge cake https://images.unsplash.com/photo-1578985545062-69928b1d9587 ; tiered white cake with berries (wedding style) https://images.unsplash.com/photo-1535141192574-5d4897c12636 ; cream cake with blackberries and flowers https://images.unsplash.com/photo-1559620192-032c4bc4674e ; pink kids' party cake https://images.unsplash.com/photo-1621303837174-89787a7d4729 ; cupcakes https://images.unsplash.com/photo-1563729784474-d77dbb933a9e ; cookies https://images.unsplash.com/photo-1558961363-fa8fdf82db35 ; the counter, glass case full of bread and pastries https://images.unsplash.com/photo-1568254183919-78a4f43a2877 ; the shop at night, a baker at the counter https://images.unsplash.com/photo-1587241321921-91a834d6d191

### Shape (measured on real sites)
- **Section heads:** median 4 words, not 2. About 39% are full sentences (argument sections: what it does, why, proof); the rest are plain labels for utility sections (Menu, Pricing, FAQ, Visit us). Vary the length from section to section.
- **Headline system:** the Type system's **Headline copy** rule (Typography, above).
- **Name things:** at least one head names the brand or product; heads carry a number, place or proper noun where one is true.
- **Body:** each section has one long sentence (20–30 words) that lists the real parts — who, where, how many — next to short ones. Every section carries at least one concrete specific: a number with its unit, a name, a place, a time, a price, a material.
- **Em dashes:** about one per page (real median 0.09 per 100 words). Use a full stop or a comma.
- **Voice:** "We" for what you make and do (the kitchen, the roastery, the team), plain third person for the product; "you" only where the visitor acts (book, order, visit).
- **CTAs:** name the thing and the amount or time ("Book a table for tonight", "Give $60 monthly", "Add to bag — Rs 2,400"), never "Get started" / "Learn more" alone.
- **No jokes or cute asides.** Plain, specific statements.
- **Restaurant / bar / bakery / food brand voice:** storytelling/heritage (dishoom), deadpan irreverent (oatly), plain-spoken (sweetgreen). lead with place/people origin story in first-person plural; dish names carry the copy; descriptions are one line; action CTAs: Book a table / Order.

### Patterns to use (real sites)
- **exact-place-and-hours** — Physical businesses write addresses, neighbourhoods, opening hours and lead times in full sentences or lists. Template: `{Street}, {neighbourhood}. {Days} {open}–{close}. {one practical rule: card only / walk-in / 7-day notice}` _(seen on Monmouth Coffee, Tartine Bakery, Workshop Coffee)_
- **since-year-history** — Credibility from a dated history line, not adjectives. Template: `Since {year}, {we} {verb} {specific object}.` _(seen on Floyd, Intrepid Travel, Kotn)_
- **section-head-plain-label** — Utility and feature sections use the label a visitor scans for - the feature's real name or a plain noun - without a full stop. Template: `{Feature or section name as the customer says it}` _(seen on Resend, Counter Culture Coffee, Monmouth Coffee)_
- **let-sentences-run-long** — Real body copy keeps about one sentence in nine at 20+ words (median 11% of sentences) and mixes in 1-6 word lines; the AI sample has about half as many long sentences (6.5%). Template: `One explanatory sentence of 20-30 words per section that lists the real parts (who, where, how many), then a short follow-up.` _(seen on Basecamp, Monmouth Coffee, AutoCamp)_

### Structural tells — never write these
- **'For people who...' audience framing** ("People who finally kept going") · **Insider-phrase section heads** ("Before you order") · **Short fragment with full stop** ("Money that grows clean.") · **Mirrored pair / antithesis headline** ("Save the change. Keep the plan.") · **', not X' antithesis** · **Stacked fragment headline** ("Save the change. Keep the plan.") · **Rhetorical question headline** ("What could you have by next year?") · **'Questions, answered' comma headline** ("Questions, answered") · **Cute self-aware closer** ("Okay, that's enough scrolling.") · **'Your X, your Y, or your Z' comic triad** · **Aphoristic 'future self' line** ("You won't miss it.").
- Each one's real example and fix: `get_copy_guide` with this brief's `product` and `vibe` (engine: `copy --product … --vibe …`).
- Also keep out: buzzwords (unlock, elevate, seamless…), "Whether you're A or B", "Meet X", "Trusted by thousands", "From X to Y" taglines, exclamation marks in heads.
- Restaurant / bar / bakery / food brand clichés: 'Farm-to-table experience'; 'culinary journey'; 'where flavour meets passion'

The lint (audit_ui) counts these tells: 3 or more distinct ones on a page reads as AI (2% of real homepages reach 3).

Direction notes on copy:
- Warm and personal. First person plural ('we grow', 'we make').
- Tell the origin story.

## Never do (this direction)
- Cold blues and greys
- Hard geometric grids
- Tech jargon
- Pure white backgrounds

## Never do (Restaurant / bar / bakery / food brand clichés)
- PDF menu link
- stock image of a chef's hands over a rustic board
- centered 'Welcome to' hero with Cormorant
- three feature cards 'Fresh / Local / Seasonal'
- dark overlay on hero image with white thin serif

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
1. Run `audit_ui` with your code and `directionId: "warm-organic"`, `fonts: ["Young Serif","Figtree"]`. Fix every error and warning.
2. Check it at 375px, 768px, 1024px and 1440px: nothing overflows sideways, tap targets are 44px+, the primary CTA is reachable on mobile.
3. Tell the user which direction you used and what you'd tweak next.
