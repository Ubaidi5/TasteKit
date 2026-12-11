# TasteKit spec: Smash Bros

**Brief:** "Smash Bros, smash burger joint in Karachi, signature double smash, order on WhatsApp or book a table, playful, scroll animation"

**Command:** `node tastekit-mcp/dist/cli.js decide "Smash Bros, smash burger joint in Karachi, signature double smash, order on WhatsApp or book a table, playful, scroll animation"` (variant 0, engine round two, main ceaa9d2)

Engine answer, verbatim:

---

## What TasteKit decided
Niche: **Restaurant / bar / bakery / food brand** (research playbook applied; wrong? pass `niche` with the right id).

| Layer | Decision | Why |
|---|---|---|
| vibe | warm, bold, playful | one of the feels that work for restaurant / bar / bakery / food brand sites, chosen for this brand (re-roll for another) |
| audience | Diners decide in seconds: where, when, what does it cost, can I book. | from the niche research |
| goal | Book a table or see the menu | what converts in this niche: Reservation or Order CTA persistent in header |
| pageType | Landing page | fits what this kind of business needs |
| motion | expressive (you asked for scroll animation) | the words you used: motion you can see, at least expressive |
| theme | you decide | the direction's own default |
| style | none | most brands read best without a visual effect |
| direction | Neo-Brutalist Pop (neo-brutalist) | proven in this niche (restaurant); matches the feel you asked for: bold, playful |

Don't ask the user to confirm these before building: build, then show the page and this table. They can change any line in one sentence ("darker", "less motion", "more playful") or ask for another take (`variant: 1, 2…`). The runner-up direction is **Warm Organic** (`warm-organic`).

---

# Design spec — Neo-Brutalist Pop × Restaurant / bar / bakery / food brand
> Loud, flat, thick outlines, hard shadows. Built to be remembered.
> Feeling to aim for: A zine or a skate brand that learned to code.
> Design DNA #125ybjc: fonts, colour mood and section patterns were chosen for THIS brand (seeded by product + brand), so another restaurant / bar / bakery / food brand gets a different combination. Pass `variant: 1, 2…` to re-roll.

## Niche: Restaurant / bar / bakery / food brand
Diners decide in seconds: where, when, what does it cost, can I book. Restaurant sites win on menu + reservation + atmosphere; food/CPG brands win on personality and a shop/store-locator. Fine dining sites are minimal and withhold information on purpose.
- Must have: menu (HTML text, not PDF), reservation/order CTA, address, hours, phone, map, dietary/allergen info
- Niche components: menu with category tabs and dotted leaders/prices; dietary tag chips (V, VG, GF); reservation widget (date/party/time) embedded in hero; location selector with hours; order/delivery toggle; gift card block
- What converts: Reservation or Order CTA persistent in header; Open-now/hours visible without scrolling; HTML menu indexed by Google; Location-first routing for groups

Build ONLY from this spec. When something isn't covered, decide in the spirit of the direction, not from habit.

## Brief
- **Product:** Smash Bros, smash burger joint in Karachi, signature double smash, order on WhatsApp or book a table, playful, scroll animation
- **Audience:** Diners decide in seconds: where, when, what does it cost, can I book.
- **Goal:** Book a table or see the menu
- **Feel:** warm, bold, playful
- **Theme:** light · **Motion:** expressive · **Stack:** single HTML file

## Typography
- Display: **Shrikhand** (headlines; bold italic display, google, OFL) — Gujarati-inspired fat italic; one or two words, 48px+.
- Body: **Gabarito** (text & UI; geometric sans, google, OFL) — Geometric with personality at 700–900; a Poppins replacement.
- Mono: **DM Mono** (code / data / labels; geometric mono, google, OFL) — Seen on mistral.ai. Only 300/400/500.
- Why this pair: fat italic display (Gujarati-inspired) + bold geometric with personality
- Setting: display weight 400, tracking -0.05em, case none · body 16px / 1.45 · labels: Gabarito 13px uppercase 0.06em 700
- Type scale: perfect-fifth (ratio 1.5) — Bold brand, food & beverage, fitness, creative agency
- Load:
  `<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=Shrikhand:wght@400&family=Gabarito:wght@400;500;600;700&family=DM+Mono:ital,wght@0,400;0,500;1,400;1,500&display=swap" rel="stylesheet">`
- **Weights loaded:** Shrikhand 400 · Gabarito 400/500/600/700 · DM Mono 400/500. Any other weight named below means the nearest of these (no faux bold).

### Type system — Giant wordmark, then a hard drop
Measured from real templates: Gazette, Lumark, Jordon, Sweet Spot, Poster. Its exact CSS is in the Tokens block below — use it as-is.
- h1: clamp(4.5rem, 16vw, 17rem), weight 400, line-height 0.85, tracking -0.05em
- h2: clamp(1.75rem, 3vw, 2.75rem), weight 400, tracking -0.02em · body 16px / 1.45, weight 400
- Scale: Two sizes only for display: the giant hero word(s) and a modest section size. No mid-size slogans anywhere.
- **Headline copy:** Hero = the brand/product name or a 1-2 word label (may break across 2 lines, optional ® or index number). Section heads = 1-3 words, a plain noun ('Menu', 'Visit').
- Let the hero word touch or bleed past the container edge.
- Body copy stays small and calm next to it.
- **Size owners:** hero h1 → the Hero block's size (clamp(3.2rem, 8vw, 7.5rem)); footer → `visit-map-hours` sizes its own brand block (no giant footer repeat); every other heading → this system.

### Section labels — Parenthesis label
(Approach) — body font, normal case, muted, 14-16px. (Instead of letter-spaced tiny-caps eyebrows.)

### Emphasis — Small image between words
A rounded image/video chip at cap height placed between words or before the first word of a big statement.
The ONLY emphasis device in section headlines (the hero follows its recipe, always line-level). Never italicise, recolour or swap the font of a single word inside a sentence.

Optional extra signature (once at most): **Stacked condensed caps**.
Typography rules:
- Never ship a page whose ONLY families are from the overused list. At least the display face must have overuse 'low' (or 'medium' with a configured variable axis).
- Use at most 2 families plus 1 optional mono/label accent. A single superfamily (e.g. IBM Plex, Red Hat, Mona/Hubot, Bespoke, EB Garamond) counts as one.
- Contrast must be on at least two axes between display and body: classification (serif vs sans), width (condensed/extended vs normal), weight (≥300 units apart) or case. Two similar geometric sans faces together is a failure.
- Display sizes use fluid clamp() and come from the spec's Type system (measured from real templates): either one giant moment (12–18vw wordmark) with modest headings everywhere else, or a strict small modular scale. Never every heading at big-slogan size.
- Tracking scales inversely with size: body 0; 32–64px −0.01 to −0.02em; 64px+ −0.02 to −0.04em (grotesks), −0.01em max for high-contrast serifs (hairlines crowd).
- Direction's type attitude (applied to THESE fonts): Headlines in the display font 800 at the largest optical size, tracking -0.03em.

If the user dislikes the fonts, offer these alternatives: Besley + Albert Sans · League Gothic + Karla (or call get_design_spec with a new `variant`).
- Size curve (median of real sites, for every size you set, including the mobile size of each headline): 24px → 1.25 / 0 · 32px → 1.23 / 0 · 40px → 1.2 / 0 · 56px → 1.1 / -0.01em · 72px → 1.05 / -0.02em · 96px → 1 / -0.018em · 128px → 0.9 / -0.008em (line-height / tracking). Body: 16–18px at 1.5.

## Tokens
```css
:root {
  /* Brand colours: change these and every shade + token follows. */
  --primary: #E64E3C;
  --secondary: #A58613;
  --neutral-tint: #A37640;
  /* Shades (fallback values; derived live below where supported) */
  --primary-50: #FFF4F2;
  --primary-100: #FFE9E5;
  --primary-200: #FFD2CA;
  --primary-300: #FFB1A3;
  --primary-400: #FF806D;
  --primary-500: #E64E3C;
  --primary-600: #CC3425;
  --primary-700: #A71B0F;
  --primary-800: #840B03;
  --primary-900: #600300;
  --primary-950: #3A0100;
  --secondary-50: #FAF7EC;
  --secondary-100: #F5EEDA;
  --secondary-200: #EADEB7;
  --secondary-300: #DBC689;
  --secondary-400: #C4A853;
  --secondary-500: #A58613;
  --secondary-600: #8D7102;
  --secondary-700: #6E5800;
  --secondary-800: #544301;
  --secondary-900: #3C2F00;
  --secondary-950: #221A01;
  --neutral-50: #FFF9F2;
  --neutral-100: #FBF1E5;
  --neutral-200: #E7DACC;
  --neutral-300: #D3C5B5;
  --neutral-400: #AE9F8E;
  --neutral-500: #877765;
  --neutral-600: #6B5A48;
  --neutral-700: #524230;
  --neutral-800: #362819;
  --neutral-900: #1F1509;
  --neutral-950: #110903;
  /* Semantic tokens: always style with these or with the shades, never raw hex */
  --bg: var(--neutral-100);
  --surface: var(--neutral-50);
  --text: var(--neutral-900);
  --muted: var(--neutral-600);
  --border: var(--neutral-900);
  --accent: var(--primary-500);
  --accent-text: var(--neutral-900);
  --highlight: var(--secondary-700);
  --accent-ink: var(--primary-600);
}
@supports (color: oklch(from red l c h)) {
  :root {
    --primary-50: oklch(from var(--primary) 0.975 min(calc(c * 0.12), 0.012) h);
    --primary-100: oklch(from var(--primary) 0.95 min(calc(c * 0.22), 0.025) h);
    --primary-200: oklch(from var(--primary) 0.9 min(calc(c * 0.42), 0.052) h);
    --primary-300: oklch(from var(--primary) 0.83 min(calc(c * 0.66), 0.094) h);
    --primary-400: oklch(from var(--primary) 0.74 min(calc(c * 0.88), 0.158) h);
    --primary-500: var(--primary);
    --primary-600: oklch(from var(--primary) 0.56 min(calc(c * 1), 0.224) h);
    --primary-700: oklch(from var(--primary) 0.47 min(calc(c * 0.92), 0.188) h);
    --primary-800: oklch(from var(--primary) 0.39 min(calc(c * 0.8), 0.156) h);
    --primary-900: oklch(from var(--primary) 0.31 min(calc(c * 0.68), 0.124) h);
    --primary-950: oklch(from var(--primary) 0.22 min(calc(c * 0.55), 0.088) h);
    --secondary-50: oklch(from var(--secondary) 0.975 min(calc(c * 0.12), 0.033) h);
    --secondary-100: oklch(from var(--secondary) 0.95 min(calc(c * 0.22), 0.068) h);
    --secondary-200: oklch(from var(--secondary) 0.9 min(calc(c * 0.42), 0.136) h);
    --secondary-300: oklch(from var(--secondary) 0.83 min(calc(c * 0.66), 0.169) h);
    --secondary-400: oklch(from var(--secondary) 0.74 min(calc(c * 0.88), 0.151) h);
    --secondary-500: var(--secondary);
    --secondary-600: oklch(from var(--secondary) 0.56 min(calc(c * 1), 0.114) h);
    --secondary-700: oklch(from var(--secondary) 0.47 min(calc(c * 0.92), 0.096) h);
    --secondary-800: oklch(from var(--secondary) 0.39 min(calc(c * 0.8), 0.079) h);
    --secondary-900: oklch(from var(--secondary) 0.31 min(calc(c * 0.68), 0.063) h);
    --secondary-950: oklch(from var(--secondary) 0.22 min(calc(c * 0.55), 0.044) h);
    --neutral-50: oklch(from var(--neutral-tint) 0.985 0.012 h);
    --neutral-100: oklch(from var(--neutral-tint) 0.962 0.0195 h);
    --neutral-200: oklch(from var(--neutral-tint) 0.895 0.024 h);
    --neutral-300: oklch(from var(--neutral-tint) 0.83 0.027 h);
    --neutral-400: oklch(from var(--neutral-tint) 0.71 0.03 h);
    --neutral-500: oklch(from var(--neutral-tint) 0.58 0.033 h);
    --neutral-600: oklch(from var(--neutral-tint) 0.48 0.036 h);
    --neutral-700: oklch(from var(--neutral-tint) 0.39 0.036 h);
    --neutral-800: oklch(from var(--neutral-tint) 0.29 0.033 h);
    --neutral-900: oklch(from var(--neutral-tint) 0.205 0.027 h);
    --neutral-950: oklch(from var(--neutral-tint) 0.15 0.0225 h);
  }
}
:root {
  --font-display: "Shrikhand", system-ui, sans-serif;
  --font-body: "Gabarito", system-ui, sans-serif;
  --font-mono: "DM Mono", ui-monospace, monospace;
  --radius: 8px;
  --radius-button: 8px;
  --radius-input: 8px;
  --radius-card: 8px;
  --radius-image: 8px;
  --radius-pill: 999px;
  --control-sm: 36px;
  --control-md: 44px;
  --control-lg: 48px;
  --control-px: 20px;
  --input-h: 48px;
  --touch-min: 44px;
  --space-section: 72px;
  --space-section-sm: 40px;
  --shadow-overlay: 0 12px 32px -12px rgb(0 0 0 / 0.22), 0 2px 6px rgb(0 0 0 / 0.06);
  --ease: cubic-bezier(0.34, 1.56, 0.64, 1);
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
h1, .display { font-family: var(--font-display); font-size: clamp(4.5rem, 16vw, 17rem); font-weight: 400; line-height: 0.85; letter-spacing: -0.05em; text-wrap: balance; font-synthesis: none; }
h2 { font-family: var(--font-display); font-size: clamp(1.75rem, 3vw, 2.75rem); font-weight: 400; line-height: 1.05; letter-spacing: -0.02em; text-wrap: balance; font-synthesis: none; }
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
- **Text on a filled shade** (bands, chips, buttons; body text needs 4.5:1): primary 50–500 → --text (≥4.7:1); 600–950 → white (≥5.1:1). Secondary 50–500 → --text (≥5.1:1); 600–950 → white (≥4.6:1).
- Two brand colours, each with 11 shades: --primary = #E64E3C (sits on primary-500); --secondary = #A58613 (sits on secondary-500). Greys come from `--neutral-*`.
- Use shades by step: `--primary-500`, `--primary-100` for a tinted panel, `--neutral-200` for rules. Semantic tokens (--bg, --text, --accent…) already point at the right steps.
- To re-theme, change only `--primary` / `--secondary`: all shades and tokens follow. If the new colour is much lighter or darker, re-run the palette so text contrast stays checked.
- Never add colours outside these scales.
- --border is the ink (Neo-Brutalist Pop draws in ink outlines, not pale hairlines).

### Colour system — The page IS the colour
Accent share of the page: **40-70%** (measured on Portfolifa, Statute (hero half), Hairflow).
- One saturated hue fills most sections (allow 3-5 near steps of it); text is white or deep ink.
- A second, contrasting colour only on the primary buttons.
- One black or paper section breaks the run.
- Muted text = the text colour at 60–80% opacity (or --muted). Separate sections with 1px hairlines / close tones; at most ONE inverted band.

## Shape & components
- Buttons: **rounded (8px) buttons** · inputs 8px · cards 8px · images 8px (from the direction). Use these four radii and the pill only; no other values.
- Control heights: sm 36px (nav, inline) · md 44px (default) · lg 48px (hero / main CTA) · inputs 48px. Horizontal padding 16/20/24px. One primary button per view; the second action is outline, text link or ghost.
- Spacing: 4px base, steps 4 · 8 · 12 · 16 · 24 · 32 · 48 · 64 · 72px. Section gap 72px (desktop) / 40px (mobile).
- Elevation — **signature**:
  - The direction's shadow is a signature, not elevation: use it exactly as written, on the elements it names.
  - Floating UI (menus, modals, toasts) uses --shadow-overlay.
- Direction notes: radius 8px max, or 0; borders 2.5px solid var(--border) on every card, input and button; shadows hard offset, no blur: 5px 5px 0 var(--border)

## Layout
- Blocky sections with solid colour backgrounds that alternate (cream, accent, highlight).
- Elements can overlap and sit at slight rotations (-2deg to 3deg) like stickers.
- Bento-style grids with deliberately unequal tiles, never three identical cards.

## Nav — Open-now status and a Reserve button (`reserve-header`, The facts in the bar)
Why: made for this kind of business; matches the feel (warm, friendly, practical); the main action is a booking. A hospitality header: the name, four links, a live status ('Open now · until 11pm') and a Reserve button; on phones a bottom action bar holds Call, Directions and Reserve within reach of the thumb.
- **Bar (sticky):** 72–80px, edge to edge; name left, links in the middle or after the name, then the status chip (a small dot and 'Open now · until 11pm') and a solid Reserve button at the right.
- **This brief adds:** the phone number as a tel: link and a 'Reserve a table' button; today's hours in words ('Open until 11pm').
- **Phone (fullscreen):** closed: Name left, Menu right; a bottom action bar (64px plus the safe area) holds Call, Directions and Reserve, always visible. Open: close → links at 32px → hours for each day and the address → Instagram and the phone number. The bottom bar covering the page's own last button and the cookie banner; pad the page's bottom by its height.
- **Every header:** skip link first; <header><nav aria-label="Main">, aria-current="page" marked by more than colour; menu = <button aria-expanded aria-controls> that turns into Close in place; overlays trap focus, close on Esc, return focus, lock scroll; dropdowns open on click/Enter, never hover-only; 44px targets; the main action stays in the phone bar; scroll-padding-top = bar height.
Full recipe: `get_nav_catalog({ id: "reserve-header" })`. Others: `bottom-tab-bar`, `centred-split`.

## Hero — Faces over the proof band (`peek-over-stat-band`)
Family: **Peek over the band**: Subjects lean over the top edge of a colour band that carries the proof numbers, as if looking over a counter.
Why: made for this kind of business; matches the feel (playful, friendly, warm).

Centred headline; three cut-out subjects (biggest in the middle) lean over the top of a three-panel colour band whose panels carry two proof numbers and the main button.

```
[product]   Everything Your   [video]
             Pets Love
  (dog)      ( dog )      (cat)
|98K+ clients|[Explore ->]| 4.6 * |
```

- **Composition:** centered · **Depth:** subject-over-type · **Subject:** cutout
- **Layers, back to front:** 1) pale brand tint page 2) headline, centred, overlapping the middle subject's head 3) three cut-out subjects with paws/hands on the band edge 4) three-panel band: light / dark / light 5) two small floating cards (product with price, video review)
- **Assets:** A cut-out subject (transparent PNG/WebP). Free stock photos are rarely cut out: ask the user for one, cut one with a background remover, or use the recipe's fallback. Never fake a cut-out with a rectangular photo and a drop shadow.
- **Headline type:** geometric sans (500–600) · clamp(3.2rem, 8vw, 7.5rem) · line-height 0.95 · tracking -0.035em. Centred, two lines, the middle subject's head tucked behind line 2. Fonts stay the spec's: this sets size, leading and placement for the hero h1 only.
- **Emphasis:** none. Line-level only: never one word inside a sentence.
- **Colour:** Band panels in two shades of the brand colour (light, dark); button in the complementary accent; headline in the dark band shade.
- **Image:** focal point: Each subject's hands/paws exactly on the band's top edge. Text safe zone: Band panels need 40% of their area free for text. Without the asset: No cut-outs: square photo cards half-overlapping the band edge.
- **Around the headline:** stat with avatar stack (98K+ happy customers); rating with a star (4.6 based on reviews); product card with price and round arrow; video card (watch reviews).
- **Action:** Accent pill button in the middle (dark) panel.
- **Motion:** Subjects pop up from behind the band (translateY 30% → 0) one after another. Reduced motion: everything static in its final place.
- **Accessibility:** Stats are text, not images; floating cards are links with clear names.
- **Don't use when:** Fewer than three good cut-outs; premium/quiet brands.

### Hero on phones (375px) — text-first, content height
- **Order:** 1) headline, centred 2) one subject peeking over the band 3) band panel with the line and button 4) the two stats as a two-column row
- **Headline:** clamp(2.6rem, 12vw, 3.4rem), at most 3 lines.
- **Visual:** The middle subject only, 62vw wide and about 190px tall, its lower edge tucked behind the band's top.
- **Keeps:** button panel; both stats. **Drops:** side subjects; product card and video card (they move to the next section).
- **Action:** The dark button panel comes first in the band, with a full-width 52px button, above the fold.
- **Tablet:** Two subjects over a two-panel band; the button panel spans the full width under them.
- **Watch for:** Three cut-outs at phone size read as three blobs: keep one.
- **All heroes:** h1 + primary button on the first 375×667 screen; min-height 100svh, never 100vh; text in normal flow; a portrait crop that keeps the focal point; at most two satellites; swipe rows snap without moving the page; 48px+ buttons; no parallax; nothing scrolls sideways at 320px.

Hero rules that make this work: two sizes only inside the hero (display + small text, 5–10× apart); the headline's width is tied to the image; the type colour is sampled from the image; a subject may cover only part of a name or brand, never the message line.

Other heroes that fit (switch with `hero: "<id>"`): **Cut-out on a soft blob** (`cutout-on-blob`, Cut-out on a shape) · **Filmstrip with captions** (`strip-filmstrip-captions`, Headline over a treated image strip). Browse all 29 in the Hero Lab or with `get_hero_catalog`.

## Page composition (landing page, Restaurant / bar / bakery / food brand)
- Grid: **Broken grid overlaps** — Elements deliberately overlap neighbouring cols, 5-15% offsets.
- Rhythm: **Colour chapters** — Each section a different full-bleed background, 3 colours max.

1. **nav — Open-now status and a Reserve button (The facts in the bar)** (`reserve-header`)
   Built from the **Nav** block (above the hero).
2. **hero — Faces over the proof band (Peek over the band)** (`peek-over-stat-band`)
   Centred headline; three cut-out subjects (biggest in the middle) lean over the top of a three-panel colour band whose panels carry two proof numbers and the main button. Full recipe in the **Hero** block below.
3. **motion-story — Layers that build it (Put it together)** (`layer-stack`)
   Built from the **Motion story** block below.
4. **story — Heritage block with thumbnail row** (`story-heritage-block-thumb-row`)
   Large photo (cols 1-7, 4:3) with 'Since 19xx' heading and paragraph (cols 9-12); beneath, a row of six equal archival thumbnails 160px with 8px gaps. 375px: photo full width, thumbs in a horizontal scroller.
   ```
   Since 1961
   [ large sepia photo ]   paragraph
   [t][t][t][t][t][t]
   ```
5. **menu-list — Round-thumbnail rows** (`menu-photo-rows`)
   72px round thumbnail left, name 18px, description 14px, price right; tap expands notes. 375px: thumbnail 56px.
   **Must include for this niche:** menu (HTML text, not PDF); dietary/allergen info
   ```
   (o) Name   desc     $
   ```
6. **proof — Aggregate rating with category breakdown** (`proof-guest-rating-breakdown`)
   Two columns (5/7). Left: score at 72-96px display weight, a one-word verdict at 18px, review count and verification note at 14px, and a row of source scores (Tripadvisor, Google, Booking-style) as small text pairs. Right: four to six category rows, each a label, a 4px-high rule filled to the score, and the numeric score in mono. One latest review quote may sit below. At 375px stack: score block first, bars full-width beneath, source scores wrap to a second line.
   ```
   | 9.4   Exceptional          | Location     ======== 9.7  |
   | 1,284 verified stays       | Cleanliness  ======== 9.5  |
   | Tripadvisor 4.5 | Google 4.8 | Service      ======= 9.3  |
   |                            | Value        ====== 8.9    |
   ```
7. **contact-booking — Pick a topic, open the chat (Chat first)** (`whatsapp-topics`)
   Built from the **Contact** block below.
   **Must include for this niche:** reservation/order CTA; address, hours, phone, map
8. **footer — Drawn map and today's hours (Visit and hours)** (`visit-map-hours`)
   Built from the **Footer** block below.

Each section uses a DIFFERENT pattern on purpose. Don't swap them back to the generic version (centered hero + two buttons, 3 icon cards, testimonial cards, 3 boxed pricing cards with a glowing middle one). Leave out sections the brand has no real content for.
**Anti-template:** Do NOT default to a grid of 3 or 6 identical icon+title+text feature cards. Show features as product moments.

## Motion story — Layers that build it (`layer-stack`, Put it together)
Why: you asked for a scroll story. Right after the hero. Pins 3 screens: the page's only pin; moments stay calm here.
- **Assets:** 2 assets, planned not made (prompts in the recipe); no AI: real photos or CSS shapes. Text stays real text.
- **Phone:** short-pin, about 2 screens. **Reduced motion:** the composed still.
Recipe, code, prompts: `get_story_catalog({ id: "layer-stack" })`. Others: `tap-stories`, `cutout-parallax`.

## Contact — Pick a topic, open the chat (`whatsapp-topics`, Chat first)
Why: made for this kind of business. Three to six chips for what people usually ask ('Price of braces', 'Book a cleaning'); each opens WhatsApp with that question already typed.
- **Channels:** only WhatsApp, booking calendar; invent none. Promise: "We reply within [fill in]".
- **Phone (tap-buttons):** head → topic chips wrapping in rows → the preview bubble; 44px+ taps.
Full recipe: `get_contact_catalog({ id: "whatsapp-topics" })`. Others: `private-hire-enquiry`, `closing-band`.

## Footer — Drawn map and today's hours (`visit-map-hours`, Visit and hours)
Why: made for this kind of business; matches the feel (warm, friendly, crafted). The footer is a visit card: a big 'Find us' with the address beside a simple drawn map with one pin, and an hours table with today's row highlighted, a 'Book a table' button and 'Get directions'.
- **Closing band:** A big 'Find us' (or 'Come in') heading with the address as two lines under it and the neighbourhood named.
- **Links:** Hours table (7 rows or grouped days), one small group of 3–4 site links, social as words. **Bottom row:** Logo, copyright and a credit for the map data if a real map is used.
- **Colour:** Deep brand colour (espresso, forest, oxblood) with cream text; the pin and today's row in the accent.
- **Phone (one-column):** 1) Find us + address 2) Open now badge 3) Get directions + Book buttons 4) the map, full width, 200px tall 5) hours table 6) site links 7) bottom row. Two buttons at 48px, half width each (Directions opens the maps app with the address; Book opens the booking page); the phone number is a tel: link. All footers: closing line + one full-width 48px button before the links; 44px tap rows; 3+ link groups fold into accordions (contact never folds); tel:/mailto:/map links at 16px+; 16px newsletter input; big names fit 320px; scenes get a phone crop; safe-area padding at the bottom.
Read the full recipe before building (layers, type, extras, wireframe, phone plan): `get_footer_catalog({ id: "visit-map-hours" })`. Others: `edge-card-breakout`, `name-band-subject`.
- **For this brief:** Social links only for accounts the client names (none in the brief): leave them out or ask.

## Responsive
- Design at 375px and 1440px; check 768px and 1024px too (the two widths real sites break at most: 82% and 89%). Breakpoints are Tailwind v4's defaults: sm 640, md 768, lg 1024, xl 1280.
- Grids: 3-up → 2-up at md → 1-up below md. Never squeeze 3 columns into a phone.
- Rows that don't fit (logo strips, tabs, product rows, pricing comparison) become a horizontal scroll-snap row with the next item peeking, not a wrapped pile.
- Every tap target is at least 44px tall. Small (sm) buttons and icon buttons keep a 44px hit area with padding or a ::before overlay.
- Section spacing: 72px on desktop, 40px under md. Side padding 20–24px on phones.
- Headlines step down with clamp(), and line-height loosens as size drops (see the size curve in Typography). Never set the mobile h1 at the desktop line-height.
- Images keep their aspect ratio and crop with object-fit; full-bleed bands stay full-bleed, framed images keep their radius.

## Components
- Buttons: thick border + hard shadow; on hover translate(2px,2px) and shrink the shadow so it 'presses'.
- Tags and badges look like stickers: rotated, outlined, bright fills.
- A scrolling marquee strip with a slogan or logos between sections.

## Motion — expressive
### Motion system — Kinetic type / music
Easing: power3.out for chars, linear for loops. Duration: .6-.7s per char with 20ms stagger, 20-30s marquees. What moves: type (char cascades, scramble on nav), marquees, background colour flips, a slow gradient behind the release artwork. What never moves: tour dates/ticket links, the player controls. Signature moment: the artist name cascading in once, then a marquee of release dates.
Seen on: codrops TextCharacterAnimations, locomotive.ca (randomised char sequences).
- **One easing for the whole page:** `cubic-bezier(0.34, 1.56, 0.64, 1)`. Exits are faster than entrances (≈ ⅓ of the entrance time).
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
Don't use for: The hero (the LCP image must not move in), dense product UIs, more than two per page.

Use exactly these patterns (5; each one's "don't use for" comes with its code):
- **Character cascade (hero only)** (`char-cascade`, expressive, gsap@3.15.1) · measured: duration_ms 700 · easing power3.out ~ cubic-bezier(.215,.61,.355,1) · distance yPercent 110 + rotate 8deg inside char mask · stagger_ms 22
  Reduced motion: No split, static headline.
- **CSS marquee that respects the user** (`marquee-css`, subtle) · measured: duration_ms 30000 · easing linear · distance -50% of a duplicated track · speed ~40-60px/s
  Reduced motion: Stops and wraps as normal text (WCAG 2.2.2: moving content over 5s needs a pause - hover/focus pause plus reduced-motion stop covers it).
- **Page colour shifts per section** (`section-color-shift`, subtle) · measured: duration_ms 800 · easing cubic-bezier(.65,0,.35,1) · distance n/a · trigger_line viewport middle
  Reduced motion: Colours still change (they carry meaning) but instantly.
- **List row reveals an image that follows the cursor** (`hover-follow-image`, expressive) · measured: duration_ms 400 · easing cubic-bezier(.16,1,.3,1) for scale/opacity; lerp .15 for position · distance scale .9 -> 1 · image_width min(28vw, 360px)
  Reduced motion: No floating image; give rows a visible thumbnail column instead on touch/reduced-motion (CSS @media (hover:none)).
- **Label rolls up to a duplicate on hover** (`button-label-roll`, subtle) · measured: duration_ms 450 · easing cubic-bezier(.16,1,.3,1) · distance translateY -100% (one line-height)
  Reduced motion: No roll; rely on colour/underline change.

#### Direction signature: Physical press button (`press-button`, subtle)
Primary buttons in playful or brutalist directions.
Code: fetch `press-button` with `get_motion_recipes` (listed in the fetch line below).

**Get the code before you build:** call `get_motion_recipes` with `ids: ["layered-rise", "char-cascade", "marquee-css", "section-color-shift", "hover-follow-image", "button-label-roll", "press-button"]` (engine: `recipes layered-rise char-cascade marquee-css section-color-shift hover-follow-image button-label-roll press-button`). Use it as-is; tune only the knobs it names.

Motion never-do (habits that read as AI-generated):
- Every section fades up 20-30px with ease-out 0.6s on scroll - uniform reveal on everything means no hierarchy; real sites reveal 1-3 things per page or nothing at all (BIG, Stripe, Pudding reveal no body blocks).
- Animating above-the-fold content from opacity 0 - hides the LCP, delays first read, and is the clearest 'template' signal.
- Cards that scale(1.05) + lift + shadow on hover - real sites scale the image inside a fixed frame by ~1.04 (or change colour) and leave the card still.
- Numbers that count up from 0 on every stat - pros keep the real value in the HTML, use tabular-nums, and either do not animate or ease from ~80%.
- Floating gradient blobs (purple/blue) drifting behind the hero - no measured award site in this sweep used them; ambient motion there is static grain (Lemaire) or one slow linear shine (Mercury).
- One generic easing (ease / ease-out) at 0.3-0.6s for everything - real systems pick a signature curve (BIG .45,0,.55,1; Stripe .25,1,.5,1; Lusion .35,0,0,1) and two or three durations.
- Same duration in and out - pros exit faster than they enter (lenis.dev: out .15s ease-in, in .5s expo; Codrops menu closes faster than it opens).
- Bouncy/elastic easing on menus, modals and data - overshoot is reserved for playful objects; menus use 120-300ms no-overshoot curves (Linear, Mercury).

## Imagery — 20 images (budget 8–20)
Measured on real homepages — hotels and restaurants: hero photo/video, places, 2–3 experiences. Strong pages leave 30–50% of sections with no photo; raised to 20 because the chosen recipes need that many (pick photo-free recipes to stay leaner). More is not better: an image in every card is the AI-template look.
The chosen recipes need 20 of these (hero 5, story 7, menu-list 8): count them in, never trim them.

| Section | Images | What the photo shows | Search query | Aspect |
|---|---|---|---|---|
| hero | 5 | 5 cut-out subjects: the product, dish or object itself (or the person the page is about) on a transparent background, same light (without cut-outs, the Hero block's "Without the asset" plan) | `restaurant cut-out subjects product dish` | 16:9 on desktop, 4:5 crop on phones |
| story | 7 | one large 4:3 photo of the place or the work + six thumbnails (real old photos; with none, recent photos of the area, the work or the product, never fake sepia) | `restaurant one large place work` | 3:2 |
| menu-list | 8 | one round photo per menu row, every dish shot the same way (a row without one gets a drawn thumb in the palette: all photos or all drawn, never three photos among twelve rows) | `restaurant one round per menu` | 1:1 close-ups, top-down or 45° |

No photos in: motion-story, proof, contact-booking. Carry those with type, colour and the graphic language below.

### Treatment — Full colour, consistent crop · Frame — Pill and circle cut-outs
Photos carry the colour; the UI stays neutral. Consistency comes from crop, light and frame, not filters. Images cut into pills (wide) or circles (portraits, small details). Playful, kids, food, friendly.
Wrap every content image as `<figure class="ph t-… f-…" data-replace="…"><img …></figure>`:
```css
.ph { position: relative; margin: 0; overflow: hidden; background: var(--neutral-200); }
.ph > img, .ph > video { display: block; width: 100%; height: 100%; object-fit: cover; }
.ph[data-fit="contain"] > img { object-fit: contain; }
/* Full colour: no filter. Keep every photo's light similar (all daylight, or all warm interior). */
.ph.f-pill { border-radius: 999px; }
.ph.f-pill.is-round { aspect-ratio: 1; border-radius: 50%; }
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

### Primary motif: Ticker tape (`ticker-tape`)
A full-width band of big repeating words scrolling slowly sideways: the brand's real phrases, never generic values.
- Where: Between two sections, or as the top announcement band.
- How much: One per page (two on long shop pages). Never stacked, never alongside a logo marquee.
- Don't: 'INNOVATION • QUALITY • TRUST'; three marquees on one page.
```css
.ticker { overflow: hidden; background: var(--primary-500); color: var(--primary-50); padding-block: .6em; font: 600 clamp(1.5rem, 4vw, 3rem)/1 var(--font-display); }
.ticker-track { display: flex; width: max-content; animation: ticker 32s linear infinite; }
.ticker-track span { padding-inline: .6em; white-space: nowrap; }
@keyframes ticker { to { transform: translateX(-50%); } }
.ticker:hover .ticker-track { animation-play-state: paused; }
@media (prefers-reduced-motion: reduce) { .ticker-track { animation: none; } }
```
```html
<div class="ticker" aria-label="Fresh roast every Tuesday, Single origin, Open till 11"><div class="ticker-track" aria-hidden="true">
  <span>Fresh roast every Tuesday ✦</span><span>Single origin ✦</span><span>Open till 11 ✦</span>
  <span>Fresh roast every Tuesday ✦</span><span>Single origin ✦</span><span>Open till 11 ✦</span>
</div></div>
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
.ph.ph.ph:not(:has(img, video))::before, .ph.ph.ph.is-empty::before { content: ""; position: absolute; inset: 0; mix-blend-mode: normal; opacity: 1; background: repeating-linear-gradient(90deg, color-mix(in oklch, var(--primary-800) 14%, transparent) 0 2px, transparent 2px 24px); }
.ph.ph.ph:not(:has(img, video))::after, .ph.ph.ph.is-empty::after { content: attr(data-replace); position: relative; inset: auto; background: none; mix-blend-mode: normal; opacity: 1; z-index: 1; }
```
```js
// A photo that fails to load turns into the branded placeholder (keeps its data-replace label).
document.querySelectorAll('.ph > img').forEach((img) => img.addEventListener('error', () => { img.parentElement.classList.add('is-empty'); img.remove(); }, { once: true }));
```

## Background — Paper grain (`paper-grain`, Paper & print)
Whole page (under every section); static. Why: real sites in this niche use this surface.
- **Text:** --text, no scrim, 4.5:1. **Phone:** the same grain at 7%.
Code: `get_background_catalog({ id: "paper-grain" })`. Or: `terrazzo`.

Direction notes on imagery:
- Cut-out photos with outlines, hand-drawn doodles, chunky custom illustrations.
- Never stock photos of people smiling at laptops.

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
- **One joke per page, then plain facts.** The joke is specific to this brand; never a self-aware closer about scrolling.
- **Restaurant / bar / bakery / food brand voice:** storytelling/heritage (dishoom), deadpan irreverent (oatly), plain-spoken (sweetgreen). lead with place/people origin story in first-person plural; dish names carry the copy; descriptions are one line; action CTAs: Book a table / Order.

### Patterns to use (real sites)
- **tasting-notes-not-adjectives** — Product descriptions as 3-4 flavour/material/ingredient nouns, often separated by commas or pipes, with origin named. Template: `{Origin/farm} — {note}, {note}, {note}` _(seen on Workshop Coffee, Onyx Coffee Lab, Stumptown Coffee)_
- **exact-place-and-hours** — Physical businesses write addresses, neighbourhoods, opening hours and lead times in full sentences or lists. Template: `{Street}, {neighbourhood}. {Days} {open}–{close}. {one practical rule: card only / walk-in / 7-day notice}` _(seen on Monmouth Coffee, Tartine Bakery, Workshop Coffee)_
- **section-head-plain-label** — Utility and feature sections use the label a visitor scans for - the feature's real name or a plain noun - without a full stop. Template: `{Feature or section name as the customer says it}` _(seen on Resend, Counter Culture Coffee, Monmouth Coffee)_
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
- Restaurant / bar / bakery / food brand clichés: 'Farm-to-table experience'; 'culinary journey'; 'where flavour meets passion'

The lint (audit_ui) counts these tells: 3 or more distinct ones on a page reads as AI (2% of real homepages reach 3).

Direction notes on copy:
- Casual, punchy, a little cheeky. Short lines.
- Talk like a person, not a press release.

## Never do (this direction)
- Soft blurry shadows
- Gradients
- Thin 1px grey borders
- Corporate blue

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
- Never style ONE word differently inside a headline sentence (an italic/serif word, a coloured word, a highlighted word). 0 of 30 professional templates do it; it is the #1 AI tell. Emphasis applies to a whole line set on its own line (a serif second line in italic), a whole clause, a brand or product name split into two tones, or an attached object (number, image, index).
- No 4–6 word slogan headlines on every section. Follow the Type system's headline-copy rule (a name/label, or a full sentence with a full stop).
- Accessible: 4.5:1 text contrast, visible focus states, alt text, semantic HTML landmarks.

## Before you show the result
1. Run `audit_ui` with your code and `directionId: "neo-brutalist"`, `fonts: ["Shrikhand","Gabarito","DM Mono"]`. Fix every error and warning.
2. Check it at 375px, 768px, 1024px and 1440px: nothing overflows sideways, tap targets are 44px+, the primary CTA is reachable on mobile.
3. Tell the user which direction you used and what you'd tweak next.
