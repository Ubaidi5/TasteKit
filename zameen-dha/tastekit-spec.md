# TasteKit engine answer — zameen-dha

**Brief:** Bahria & DHA Homes, a family-run real estate agency in DHA Lahore since 2006, 1,200+ families moved, houses and plots for sale and rent, WhatsApp 0300 5550188, book a viewing

**Command:** `node tastekit-mcp/dist/cli.js decide "Bahria & DHA Homes, a family-run real estate agency in DHA Lahore since 2006, 1,200+ families moved, houses and plots for sale and rent, WhatsApp 0300 5550188, book a viewing"` (variant 0, engine round two, main ceaa9d2)

---

## What TasteKit decided
Niche: **Real estate (agencies, developments, listings)** (research playbook applied; wrong? pass `niche` with the right id).

| Layer | Decision | Why |
|---|---|---|
| vibe | warm, local, friendly | one of the feels that work for real estate (agencies, developments, listings) sites, chosen for this brand (re-roll for another) |
| audience | Buyers, sellers and renters want to search listings fast, trust the agent/brand, and request a viewing or valuation. | from the niche research |
| goal | Book a viewing | what converts in this niche: Search above the fold for portals; valuation/consultation CTA for advisory brands |
| pageType | Full marketing site | fits what this kind of business needs |
| motion | expressive | noticeable motion with 1–2 signature moments, never on every section |
| theme | you decide | the direction's own default |
| style | none | most brands read best without a visual effect |
| direction | Warm Organic (warm-organic) | matches the feel you asked for: warm, friendly |

Don't ask the user to confirm these before building: build, then show the page and this table. They can change any line in one sentence ("darker", "less motion", "more playful") or ask for another take (`variant: 1, 2…`). The runner-up direction is **Swiss Editorial** (`swiss-editorial`).

---

# Design spec — Warm Organic × Real estate (agencies, developments, listings)
> Earthy, human, tactile. Feels hand-made and trustworthy.
> Feeling to aim for: A small-batch brand's packaging brought to the screen.
> Design DNA #1798rzu: fonts, colour mood and section patterns were chosen for THIS brand (seeded by product + brand), so another real estate (agencies, developments, listings) gets a different combination. Pass `variant: 1, 2…` to re-roll.

## Niche: Real estate (agencies, developments, listings)
Buyers, sellers and renters want to search listings fast, trust the agent/brand, and request a viewing or valuation. Sellers look for local credentials and a clear valuation CTA; luxury buyers want restraint, large photography and discretion.
- Must have: search (location, price, beds, type), featured listings with price, beds/baths, area, status badge, valuation / 'sell with us' CTA, agent or branch contact with phone, book viewing / enquiry form per listing, trust: years in business, awards, regulation membership (e.g. client money protection), area guides / market insight
- Niche components: search bar with location autocomplete and filters; listing card with carousel, badge, price, specs; map + list split view with draw-area; viewing-request form with date/time slots; valuation form (address first); mortgage / stamp-duty calculator
- What converts: Search above the fold for portals; valuation/consultation CTA for advisory brands; Per-listing viewing request with phone number visible; Regulatory/credibility proof near forms (client money protection, redress scheme, years); Photo quality and consistency

Build ONLY from this spec. When something isn't covered, decide in the spirit of the direction, not from habit.

## Brief
- **Product:** Bahria & DHA Homes, a family-run real estate agency in DHA Lahore since 2006, 1,200+ families moved, houses and plots for sale and rent, WhatsApp 0300 5550188, book a viewing
- **Audience:** Buyers, sellers and renters want to search listings fast, trust the agent/brand, and request a viewing or valuation.
- **Goal:** Book a viewing
- **Feel:** warm, local, friendly
- **Theme:** light · **Motion:** expressive · **Stack:** single HTML file

## Typography
- Display: **Libre Caslon Display** (headlines; old-style display, google, OFL) — Only 400; for 48px+ headlines.
- Body: **Albert Sans** (text & UI; geometric grotesque, google, OFL) — Scandinavian-flavoured geometric; seen on eatfishwife.com as body.
- Why this pair: Caslon display at 64px+ with Scandinavian sans
- Setting: display weight 400, tracking 0em, case none · body 16px / 1.45 · labels: Albert Sans 11px uppercase 0.16em 500
- Type scale: major-third (ratio 1.25) — Calm marketing sites, healthcare, professional services, wellness
- Load:
  `<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=Libre+Caslon+Display:wght@400&family=Albert+Sans:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400&display=swap" rel="stylesheet">`
- **Weights loaded:** Libre Caslon Display 400 · Albert Sans 300/400/500/600. Any other weight named below means the nearest of these (no faux bold).

### Type system — Upright serif at regular weight
Measured from real templates: Miller Property, Astera, Sseraskin, Insurancer, Matter. Its exact CSS is in the Tokens block below — use it as-is.
- h1: clamp(2.5rem, 5vw, 4.25rem), weight 400, line-height 1.05, tracking 0em
- h2: clamp(1.9rem, 3.2vw, 2.75rem), weight 400, tracking 0em · body 16px / 1.45, weight 300
- Scale: Serif for headings, product names, prices and numbers; a light sans (300) for everything functional.
- **Headline copy:** Hero = 5-12 words, sentence case, no italics. Prices/figures set in the serif at heading size.
- Serif is NEVER italicised for emphasis.
- Serif tracking stays 0; only the sans may go negative.
- Quotes/testimonials may be set in the sans (counter-intuitive, reads designed).
- **Size owners:** hero h1 → the Hero block's size (clamp(2.6rem, 5vw, 4.5rem)); every other heading → this system.

### Section labels — Filled chip label
small pill/box, 12-14px, sentence case, filled with a surface tint or the accent; no letter-spacing. (Instead of letter-spaced tiny-caps eyebrows.)

### Emphasis — Only the unit takes the accent
Stats: figure in ink, unit (%, +, x, Rs) in --accent; or the reverse — but one rule site-wide.
The ONLY emphasis device in section headlines (the hero follows its recipe, always line-level). Never italicise, recolour or swap the font of a single word inside a sentence.

Optional extra signature (once at most): **Editorial drop cap**.
Typography rules:
- Never ship a page whose ONLY families are from the overused list. At least the display face must have overuse 'low' (or 'medium' with a configured variable axis).
- Use at most 2 families plus 1 optional mono/label accent. A single superfamily (e.g. IBM Plex, Red Hat, Mona/Hubot, Bespoke, EB Garamond) counts as one.
- Contrast must be on at least two axes between display and body: classification (serif vs sans), width (condensed/extended vs normal), weight (≥300 units apart) or case. Two similar geometric sans faces together is a failure.
- Display sizes use fluid clamp() and come from the spec's Type system (measured from real templates): either one giant moment (12–18vw wordmark) with modest headings everywhere else, or a strict small modular scale. Never every heading at big-slogan size.
- Tracking scales inversely with size: body 0; 32–64px −0.01 to −0.02em; 64px+ −0.02 to −0.04em (grotesks), −0.01em max for high-contrast serifs (hairlines crowd).
- Direction's type attitude (applied to THESE fonts): Headlines in the display font with SOFT=100 at weight 400–500 for a soft, warm serif.

If the user dislikes the fonts, offer these alternatives: Bonny + Author · Bricolage Grotesque + Petrona (or call get_design_spec with a new `variant`).
- Size curve (median of real sites, for every size you set, including the mobile size of each headline): 24px → 1.25 / 0 · 32px → 1.23 / 0 · 40px → 1.2 / 0 · 56px → 1.1 / -0.01em · 72px → 1.05 / -0.02em · 96px → 1 / -0.018em · 128px → 0.9 / -0.008em (line-height / tracking). Body: 16–18px at 1.5.

## Tokens
```css
:root {
  /* Brand colours: change these and every shade + token follows. */
  --primary: #074C3D;
  --secondary: #5E571A;
  --neutral-tint: #6E8872;
  /* Shades (fallback values; derived live below where supported) */
  --primary-50: #F2F9F6;
  --primary-100: #E5F2ED;
  --primary-200: #CCE5DC;
  --primary-300: #AAD1C4;
  --primary-400: #83B8A7;
  --primary-500: #619D8B;
  --primary-600: #468271;
  --primary-700: #306657;
  --primary-800: #074C3D;
  --primary-900: #12382E;
  --primary-950: #042019;
  --secondary-50: #F8F7F0;
  --secondary-100: #F0EFE2;
  --secondary-200: #E2DFC6;
  --secondary-300: #CDC9A2;
  --secondary-400: #B3AD79;
  --secondary-500: #989156;
  --secondary-600: #7D763B;
  --secondary-700: #5E571A;
  --secondary-800: #4C4619;
  --secondary-900: #36310C;
  --secondary-950: #1F1B01;
  --neutral-50: #F7FBF8;
  --neutral-100: #EEF4EF;
  --neutral-200: #D7DFD8;
  --neutral-300: #C1CAC3;
  --neutral-400: #9BA49D;
  --neutral-500: #747D75;
  --neutral-600: #576158;
  --neutral-700: #3E4840;
  --neutral-800: #262E27;
  --neutral-900: #131914;
  --neutral-950: #080D09;
  /* Semantic tokens: always style with these or with the shades, never raw hex */
  --bg: var(--neutral-100);
  --surface: var(--neutral-50);
  --text: var(--neutral-900);
  --muted: var(--neutral-600);
  --border: var(--neutral-200);
  --accent: var(--primary-800);
  --accent-text: #FFFFFF;
  --highlight: var(--secondary-700);
}
@supports (color: oklch(from red l c h)) {
  :root {
    --primary-50: oklch(from var(--primary) 0.975 min(calc(c * 0.12), 0.034) h);
    --primary-100: oklch(from var(--primary) 0.95 min(calc(c * 0.22), 0.072) h);
    --primary-200: oklch(from var(--primary) 0.9 min(calc(c * 0.42), 0.155) h);
    --primary-300: oklch(from var(--primary) 0.83 min(calc(c * 0.66), 0.159) h);
    --primary-400: oklch(from var(--primary) 0.74 min(calc(c * 0.88), 0.141) h);
    --primary-500: oklch(from var(--primary) 0.65 min(calc(c * 1), 0.124) h);
    --primary-600: oklch(from var(--primary) 0.56 min(calc(c * 1), 0.107) h);
    --primary-700: oklch(from var(--primary) 0.47 min(calc(c * 0.92), 0.09) h);
    --primary-800: var(--primary);
    --primary-900: oklch(from var(--primary) 0.31 min(calc(c * 0.68), 0.059) h);
    --primary-950: oklch(from var(--primary) 0.22 min(calc(c * 0.55), 0.042) h);
    --secondary-50: oklch(from var(--secondary) 0.975 min(calc(c * 0.12), 0.068) h);
    --secondary-100: oklch(from var(--secondary) 0.95 min(calc(c * 0.22), 0.131) h);
    --secondary-200: oklch(from var(--secondary) 0.9 min(calc(c * 0.42), 0.188) h);
    --secondary-300: oklch(from var(--secondary) 0.83 min(calc(c * 0.66), 0.174) h);
    --secondary-400: oklch(from var(--secondary) 0.74 min(calc(c * 0.88), 0.155) h);
    --secondary-500: oklch(from var(--secondary) 0.65 min(calc(c * 1), 0.136) h);
    --secondary-600: oklch(from var(--secondary) 0.56 min(calc(c * 1), 0.117) h);
    --secondary-700: var(--secondary);
    --secondary-800: oklch(from var(--secondary) 0.39 min(calc(c * 0.8), 0.081) h);
    --secondary-900: oklch(from var(--secondary) 0.31 min(calc(c * 0.68), 0.065) h);
    --secondary-950: oklch(from var(--secondary) 0.22 min(calc(c * 0.55), 0.046) h);
    --neutral-50: oklch(from var(--neutral-tint) 0.985 0.006 h);
    --neutral-100: oklch(from var(--neutral-tint) 0.962 0.0097 h);
    --neutral-200: oklch(from var(--neutral-tint) 0.895 0.012 h);
    --neutral-300: oklch(from var(--neutral-tint) 0.83 0.0135 h);
    --neutral-400: oklch(from var(--neutral-tint) 0.71 0.015 h);
    --neutral-500: oklch(from var(--neutral-tint) 0.58 0.0165 h);
    --neutral-600: oklch(from var(--neutral-tint) 0.48 0.018 h);
    --neutral-700: oklch(from var(--neutral-tint) 0.39 0.018 h);
    --neutral-800: oklch(from var(--neutral-tint) 0.29 0.0165 h);
    --neutral-900: oklch(from var(--neutral-tint) 0.205 0.0135 h);
    --neutral-950: oklch(from var(--neutral-tint) 0.15 0.0112 h);
  }
}
:root {
  --font-display: "Libre Caslon Display", Georgia, serif;
  --font-body: "Albert Sans", system-ui, sans-serif;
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
- **Text on a filled shade** (bands, chips, buttons; body text needs 4.5:1): primary 50–500 → --text (≥5.6:1); 600 → large type only (best 4.4:1); 700–950 → white (≥6.6:1). Secondary 50–500 → --text (≥5.5:1); 600–950 → white (≥4.6:1).
- Two brand colours, each with 11 shades: --primary = #074C3D (sits on primary-800); --secondary = #5E571A (sits on secondary-700). Greys come from `--neutral-*`.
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

## Nav — A row of categories under the bar (`category-rail`, Big menus for big sites)
Why: made for this kind of business; matches the feel (practical, organised, clear); there are categories to browse. The main bar holds the logo, search and account; a second row under it lists the categories (or neighbourhoods, or departments) as plain words that scroll sideways on phones: everything one tap away, no hidden menu.
- **Bar (condense):** Main bar 64px: logo, a search field, account/bag. Category row 44–48px under it with 8–14 categories evenly spaced or left-aligned. On scroll the main bar slides away and the category row sticks (or both stick, condensed to 56px).
- **This brief adds:** search; the phone number as a tel: link and a 'Book a viewing' button.
- **Phone (inline):** closed: Logo, search icon (or field) and account; under it the category row scrolling sideways with the next one peeking. Open: nothing opens for categories; a small Menu (account, help, about) may sit at the right of the main bar. Wrapping the categories into three lines on a phone; keep one row that scrolls, with a fade or the next item peeking so people know it does.
- **Every header:** skip link first; <header><nav aria-label="Main">, aria-current="page" marked by more than colour; menu = <button aria-expanded aria-controls> that turns into Close in place; overlays trap focus, close on Esc, return focus, lock scroll; dropdowns open on click/Enter, never hover-only; 44px targets; the main action stays in the phone bar; scroll-padding-top = bar height.
Full recipe: `get_nav_catalog({ id: "category-rail" })`. Others: `transparent-solidify`, `utility-strip`.

## Hero — Dusk photo, quiet headline (`atmosphere-dusk-full`)
Family: **Atmospheric centred serif**: A calm photo or sky as the stage, a centred high-contrast serif headline, and small feature chips under the button.
Why: made for this kind of business; matches the feel (moody, cinematic, luxurious); the display face is a serif, which this hero is set in.

A full-bleed evening photo (lights on in the windows) with the headline small and low, like a film title, and one search bar along the bottom.

```
[       evening photo        ]
Dinner after dark,
by the river (muted)
[buy/rent][area][budget][Search ->]
```

- **Composition:** full-bleed · **Depth:** text-over-image · **Subject:** full-bleed-photo
- **Layers, back to front:** 1) full-bleed photo 2) bottom scrim 3) headline low-left 4) search bar
- **Assets:** One strong real photo (hot-link a free one per the Imagery plan if the user has none).
- **Headline type:** serif, light · clamp(2.6rem, 5vw, 4.5rem) · line-height 1.05 · tracking -0.01em. Bottom-left above the bar. Fonts stay the spec's: this sets size, leading and placement for the hero h1 only.
- **Emphasis:** Second line in muted ink, upright (no italic: Libre Caslon Display has no italic). Line-level only: never one word inside a sentence.
- **Colour:** Paper text; bar in paper at 94% with ink text.
- **Image:** focal point: Light source upper-middle. Text safe zone: Bottom 35%. Without the asset: Interior photo.
- **Around the headline:** search bar (buy or rent, area, type, budget, then the button); location line.
- **Action:** Bar button.
- **Motion:** Slow 1.06 → 1 zoom on load. Reduced motion: everything static in its final place.
- **Accessibility:** Text over a photo gets a local scrim (a 30–40% gradient behind the text only) and must reach 4.5:1 for body, 3:1 for display.
- **Don't use when:** Daytime brands.

### Hero on phones (375px) — text-on-photo, fills the screen (min-height: 100svh)
- **Order:** 1) evening photo filling the screen 2) location line 3) headline, low 4) sticky 'Book a viewing' button
- **Headline:** clamp(2.4rem, 11vw, 3rem), at most 3 lines.
- **Visual:** Portrait crop keeping the light source in the upper half; scrim over the bottom 50%.
- **Keeps:** location line. **Drops:** search bar fields (buy or rent, area and budget open in a sheet from a separate round search button beside it: one button never both books and searches).
- **Action:** One full-width 'Book a viewing' button stuck to the bottom of the screen (with the safe-area inset) until the footer.
- **Tablet:** Search bar with its fields, as on desktop.
- **Watch for:** A four-field search bar is unusable at 375px: one button opens the fields in a sheet.
- **All heroes:** h1 + primary button on the first 375×667 screen; min-height 100svh, never 100vh; text in normal flow; a portrait crop that keeps the focal point; at most two satellites; swipe rows snap without moving the page; 48px+ buttons; no parallax; nothing scrolls sideways at 320px.

Hero rules that make this work: two sizes only inside the hero (display + small text, 5–10× apart); the headline's width is tied to the image; the type colour is sampled from the image; a subject may cover only part of a name or brand, never the message line.

Other heroes that fit (switch with `hero: "<id>"`): **Two-tone wordmark behind the place** (`wordmark-two-tone-building`, Subject in front of the wordmark) · **Photo with a numbered caption index** (`photo-caption-index`, Full-bleed photo with an annotation). Browse all 29 in the Hero Lab or with `get_hero_catalog`.

## Page composition (full marketing site, Real estate (agencies, developments, listings))
- Grid: **Broken grid overlaps** — Elements deliberately overlap neighbouring cols, 5-15% offsets.
- Rhythm: **Numbered chapters** — Every section opens with a numbered marker (01, ( 05 ), [02.01]) and the nav lists the same chapters; each chapter repeats one module so readers learn it.

1. **nav — A row of categories under the bar (Big menus for big sites)** (`category-rail`)
   Built from the **Nav** block (above the hero).
   **Must include for this niche:** search (location, price, beds, type)
2. **hero — Dusk photo, quiet headline (Atmospheric centred serif)** (`atmosphere-dusk-full`)
   A full-bleed evening photo (lights on in the windows) with the headline small and low, like a film title, and one search bar along the bottom. Full recipe in the **Hero** block below.
   **Must include for this niche:** search (location, price, beds, type)
3. **product-grid — Listing cards with the facts (Things to buy or rent)** (`property-listings`)
   Built from the **Work** block below.
   **Must include for this niche:** featured listings with price, beds/baths, area, status badge
4. **features — Sticky copy, scrolling photos (Sticky side, scrolling side)** (`sticky-copy-photos`)
   Built from the **Features** block below.
5. **process — A photo for every step (Photos and drawings)** (`photo-columns`)
   Built from the **How it works** block below.
6. **stats — A statement of figures (Numbers said plainly)** (`statement-rows`)
   Built from the **Stats** block below.
7. **story — Heritage block with thumbnail row** (`story-heritage-block-thumb-row`)
   Large photo (cols 1-7, 4:3) with 'Since 19xx' heading and paragraph (cols 9-12); beneath, a row of six equal archival thumbnails 160px with 8px gaps. 375px: photo full width, thumbs in a horizontal scroller.
   **Must include for this niche:** area guides / market insight
   ```
   Since 1961
   [ large sepia photo ]   paragraph
   [t][t][t][t][t][t]
   ```
8. **team — Portrait grid, bios in a sheet (Faces, done right)** (`portrait-grid-sheet`)
   Built from the **Team** block below.
9. **pricing — Tiers you can see (Packages you can picture)** (`object-tiers`)
   Built from the **Pricing** block below.
10. **proof — Accreditation badges in footer zone** (`proof-accreditation-badges`)
   Four monochrome badges 64px high in one row above legal text, each linking to its own page; only real ones that apply to this business in its own country (a bar enrolment, a medical council or charity registration, a regulator licence, a real rating). Never borrowed US charity seals. 375px: 2x2 wrap.
   **Must include for this niche:** trust: years in business, awards, regulation membership (e.g. client money protection)
   ```
   [Registration no.][Regulator][Rating body][Membership]
   ```
11. **contact-booking — WhatsApp first (Chat first)** (`whatsapp-first`)
   Built from the **Contact** block below.
   **Must include for this niche:** agent or branch contact with phone; book viewing / enquiry form per listing
12. **footer — Photo that keeps going (Footer on a scene)** (`scene-photo-glass-bar`)
   Built from the **Footer** block below.

Each section uses a DIFFERENT pattern on purpose. Don't swap them back to the generic version (centered hero + two buttons, 3 icon cards, testimonial cards, 3 boxed pricing cards with a glowing middle one). Leave out sections the brand has no real content for.
**Anti-template:** Each page needs its own layout idea; do not reuse the same section stack on every page.

## Stats — A statement of figures (`statement-rows`, Numbers said plainly)
Why: made for this kind of business. Figures as the rows of an annual statement: label on the left, the number on the right, a hairline under each, the period and source in a narrow column between.
- **Each figure:** Label 18–20px left; period and source 13px mono in the middle; number 28–40px right-aligned, tabular, with unit. **Honest:** Name the auditor or regulator and the date at the top; negative or flat years are shown too. Unit and period on every figure; no '10K+' habit. **Needs:** the real figures, each with unit, period and source; none to give, drop the section.
- **Phone (rows):** 1) head 2) the rows (label left, number right) 3) the source under each label 4) the closing line. Right-aligned numbers with different units misalign; set units in a fixed-width cell.
Full recipe: `get_stats_catalog({ id: "statement-rows" })`. Others: `ruled-row`, `stacked-beside-photo`.

## Work — Listing cards with the facts (`property-listings`, Things to buy or rent)
Why: made for this kind of business. Homes, plots or cars as cards with the photo, price, status and the facts people filter by (beds, baths, area or year, mileage), over a filter bar; the card is the listing, not a teaser.
- **Honest:** current listings, real price, unit and status; sold marked. **Needs:** real photos of each, one ratio and light; real prices with currency; the facts people choose by (area, beds, size).
- **Phone (chips-grid):** title and count → a 'Filters · 2' button that opens a sheet, and sort → cards one column → pagination; never sideways page scroll.
Full recipe: `get_work_catalog({ id: "property-listings" })`. Others: `filmstrip-viewer`, `fullbleed-stack`.

## Features — Sticky copy, scrolling photos (`sticky-copy-photos`, Sticky side, scrolling side)
Why: made for this kind of business; matches the feel (confident, warm, modern). A soft card on the left holds still with the current feature's caps headline, paragraph and progress dots, while tall photos with a small UI chip on each scroll past on the right.
- **Each feature:** Sticky side: a caps headline (2 lines), a 3-line paragraph, dots for the steps. Scrolling side: a 4:5 photo with one UI chip (a receipt line, a confirmation). **Holds** 3–5. **Assets:** Real photos (hot-link free ones per the Imagery plan if the user has none).
- **Phone (unpinned):** 1) feature 1: the photo (4:5) with its chip 2) feature 1: caps headline and paragraph 3) features 2–4 the same way, 48px apart. All: nothing pins or depends on hover; the head and first feature on the first screen; 6+ items swipe (84% cards, scroll-snap, a count) or show 4 + 'Show all'; 48px tab/accordion rows with the visual under the open one; crop UI to the proof, 12px+ inside; numbers fit 320px; photos get a phone crop; bento spans reset to full width.
Full recipe (layers, grid, type, wireframe, phone plan): `get_features_catalog({ id: "sticky-copy-photos" })`. Others: `amenity-ledger`, `numbered-pillars`.

## How it works — A photo for every step (`photo-columns`, Photos and drawings)
Why: made for this kind of business; matches the feel (warm, human, documentary). Three or four tall photos side by side, each of that step happening (the guide at the airport, the jeep on the pass, the guesthouse door), with a number on the photo and the step under it.
- **Each step:** Photo of the moment; numeral 32–40px on the photo; under it the name (20px), 2 lines, the time or day ('Day 2'). 3–4 steps, each something that happens with who does it and how long (never "Discover / Design / Deliver"); the total time in the head. **Needs:** a real photo of each step happening.
- **Phone (swipe-row):** 1) head 2) photo cards as a swipe row 3) count. Four tall photos stacked are 2,400px of pictures before the action; swipe instead.
Full recipe and phone rules: `get_process_catalog({ id: "photo-columns" })`. Others: `status-tracker`, `serif-steps-photo`.

## Team — Portrait grid, bios in a sheet (`portrait-grid-sheet`, Faces, done right)
Why: made for this kind of business; matches the feel (clear, friendly, modern). A grid of matching 4:5 portraits, four across, with name and role under each; clicking a person opens their bio, credentials and links in a side sheet, so the grid stays calm.
- **Honest:** real names, roles, credentials; never stock or AI faces. No photos given: get real portraits first or switch. **Needs:** real portraits of everyone, one light; a two-line bio each.
- **Phone (grid-2):** label and title → portraits two across with name and role → 'Show all 12' when there are more than 8.
Full recipe: `get_team_catalog({ id: "portrait-grid-sheet" })`. Others: `initials-monograms`, `care-team-by-role`.

## Pricing — Tiers you can see (`object-tiers`, Packages you can picture)
Why: matches the feel (playful, warm, friendly). Each tier is drawn as an object that grows (a small bag, a bigger bag, a crate; a sapling, a tree; a silver ring, a gold one), with its name and price under the drawing.
- **Each price:** Drawing (120–220px tall, growing), name, the price in the unit the business really charges (per delivery and per month for a subscription; a fee or commission with one worked example for a service or agency), 3–4 lines of what's in it ('250 g, every two weeks'), a button. Real numbers with currency and period; say what's included and what isn't; at most one pick, with the reason; the button names the plan. **Needs:** the real prices, with currency, period and what's included; drawings in one consistent line style.
- **Phone (swipe-row):** 1) head 2) the tiers as a swipe row (drawing on top of each card), the pick first 3) count. When stacked the growth disappears; a swipe row keeps them side by side.
Full recipe and phone rules: `get_pricing_catalog({ id: "object-tiers" })`. Others: `fee-schedule`, `starting-at`.

## Contact — WhatsApp first (`whatsapp-first`, Chat first)
Why: made for this kind of business. One big 'Chat on WhatsApp' button with the message already written, the number written out, who replies and when, a QR code for desktop and calling as the second way.
- **Channels:** only phone, WhatsApp, booking calendar; invent none. Promise: "We reply within [fill in]".
- **Phone (tap-buttons):** head and who replies → full-width WhatsApp button, the prefilled message under it → the number in text; 44px+ taps.
Full recipe: `get_contact_catalog({ id: "whatsapp-first" })`. Others: `listing-enquiry`, `private-hire-enquiry`.

## Footer — Photo that keeps going (`scene-photo-glass-bar`, Footer on a scene)
Why: made for this kind of business; matches the feel (cinematic, warm, luxurious). The closing call to action sits on a mountain photo, the footer columns continue on a dark gradient over the same scene, the landscape shows again at the bottom, and the copyright and social icons sit in a frosted glass bar. **Its closing band is the page's last call to action, so there is no separate CTA section above it.**
- **Closing band:** A serif headline of 3 words, two lines of invitation under it, one white pill button.
- **Links:** Brand block (logo, two-line line about who it is for) + four groups (About, Buy, Rent, Contact), 4–5 links each; headings in the display serif. **Bottom row:** Inside the glass bar: copyright left, social icons right.
- **Colour:** Everything in white over the photo; the gradient is a darker step of the photo's own shadows, not black. **Assets:** Real photos (hot-link free ones per the Imagery plan if the user has none).
- **Phone (scene-under):** 1) closing headline 2) invitation 3) button, full width 4) one real figure from the brief (no rating) 5) logo + description 6) link groups as accordions 7) the lower landscape, cropped 8) glass bar: copyright, then icons. Button 52px full width; accordion headers 52px; social icons 44px. All footers: closing line + one full-width 48px button before the links; 44px tap rows; 3+ link groups fold into accordions (contact never folds); tel:/mailto:/map links at 16px+; 16px newsletter input; big names fit 320px; scenes get a phone crop; safe-area padding at the bottom.
Read the full recipe before building (layers, type, extras, wireframe, phone plan): `get_footer_catalog({ id: "scene-photo-glass-bar" })`. Others: `edge-card-collage`, `visit-map-hours`.
- **For this brief:** No reviews in the brief, so no star rating: one real figure from the brief, or nothing. Social links only for accounts the client names (none in the brief): leave them out or ask.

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
### Motion system — Warm hospitality
Easing: material cubic-bezier(.4,0,.2,1) and (0,0,.2,1). Duration: .15-.35s UI, .8s colour shifts. What moves: section background colour per menu/time-of-day, buttons, a gentle word rise on 1-2 headings, a slow marquee for opening news. What never moves: the menu/prices, booking form, the scroll (native). Signature moment: the page warming from cream to espresso as you scroll from breakfast to evening.
Seen on: bluebottlecoffee.com, graza.co.
- **One easing for the whole page:** `cubic-bezier(.4,0,.2,1)`. Exits are faster than entrances (≈ ⅓ of the entrance time).
- Measured on 631 professional interactions: hovers 300–600ms (median 500), clicks 262–475ms (median 300). Text and images may take 0.8–1.2s; UI feedback never more than 300ms.
- Reveal 1–3 moments per page, not every section. Above-the-fold content is visible on first paint (animate it on load only if it stays readable, never from opacity 0 waiting for scroll).
- Hover: change something INSIDE a still frame (label roll, fill sweep, image zoom 1.03–1.1 inside overflow:hidden), not lift + shadow on the card.

Use exactly these patterns (4; each one's "don't use for" comes with its code):
- **Page colour shifts per section** (`section-color-shift`, subtle) · measured: duration_ms 800 · easing cubic-bezier(.65,0,.35,1) · distance n/a · trigger_line viewport middle
  Reduced motion: Colours still change (they carry meaning) but instantly.
- **Word-by-word rise (no library)** (`word-rise-css`, subtle) · measured: duration_ms 900 · easing cubic-bezier(.19,1,.22,1) · distance 105% of word height inside clip · stagger_ms 45
  Reduced motion: motion-ok class is never added, so the heading is never split or hidden.
- **Press feedback (active state), not hover lift** (`press-feedback`, subtle) · measured: duration_ms 150 · easing cubic-bezier(.4,0,.2,1) · distance scale .97 on :active
  Reduced motion: No scale; colour change still confirms the press.
- **Parallax image inside a fixed frame** (`image-parallax-frame`, subtle) · measured: duration_ms 0 · easing linear (scrubbed) · distance image 120% of frame height, travels 16.6% of its height · stagger_ms 0
  Reduced motion: Image is a normal object-fit:cover still. Unsupported browsers also get the still image.

#### Direction signature: Gentle float (`float-gentle`, subtle)
Floating UI chips around a phone mockup, decorative shapes.
Code: fetch `float-gentle` with `get_motion_recipes` (listed in the fetch line below).

**Get the code before you build:** call `get_motion_recipes` with `ids: ["section-color-shift", "word-rise-css", "press-feedback", "image-parallax-frame", "float-gentle"]` (engine: `recipes section-color-shift word-rise-css press-feedback image-parallax-frame float-gentle`). Use it as-is; tune only the knobs it names.

Motion never-do (habits that read as AI-generated):
- Every section fades up 20-30px with ease-out 0.6s on scroll - uniform reveal on everything means no hierarchy; real sites reveal 1-3 things per page or nothing at all (BIG, Stripe, Pudding reveal no body blocks).
- Animating above-the-fold content from opacity 0 - hides the LCP, delays first read, and is the clearest 'template' signal.
- Cards that scale(1.05) + lift + shadow on hover - real sites scale the image inside a fixed frame by ~1.04 (or change colour) and leave the card still.
- Numbers that count up from 0 on every stat - pros keep the real value in the HTML, use tabular-nums, and either do not animate or ease from ~80%.
- Floating gradient blobs (purple/blue) drifting behind the hero - no measured award site in this sweep used them; ambient motion there is static grain (Lemaire) or one slow linear shine (Mercury).
- One generic easing (ease / ease-out) at 0.3-0.6s for everything - real systems pick a signature curve (BIG .45,0,.55,1; Stripe .25,1,.5,1; Lusion .35,0,0,1) and two or three durations.
- Same duration in and out - pros exit faster than they enter (lenis.dev: out .15s ease-in, in .5s expo; Codrops menu closes faster than it opens).
- Bouncy/elastic easing on menus, modals and data - overshoot is reserved for playful objects; menus use 120-300ms no-overshoot curves (Linear, Mercury).

## Imagery — 17 images (budget 8–17) + 6 index tiles (one per real item), outside the budget
Measured on real homepages — hotels and restaurants: hero photo/video, places, 2–3 experiences; trimmed because the brand reads quiet. Strong pages leave 30–50% of sections with no photo; raised to 17 because the chosen recipes need that many (pick photo-free recipes to stay leaner). More is not better: an image in every card is the AI-template look.
The chosen recipes need 16 of these (features 4, process 4, story 7, footer 1): count them in, never trim them.

| Section | Images | What the photo shows | Search query | Aspect |
|---|---|---|---|---|
| hero | 1 | Bright, wide-angle, straightened architectural interiors, ideally twilight exteriors for hero | `estate bright wide-angle straightened architectural` | 16:9 on desktop, 4:5 crop on phones |
| product-grid | 6 | Bright, wide-angle, straightened architectural interiors, ideally twilight exteriors for hero (one per real item: these are index tiles, not decoration) | `estate bright wide-angle straightened architectural` | 4:5, product centred, same background on every item |
| features | 4 | Developments: rendered CGI with real site photography clearly labelled | `estate developments rendered cgi site` | 4:3 real product or place moments, not stock concepts |
| process | 4 | Bright, wide-angle, straightened architectural interiors, ideally twilight exteriors for hero | `estate bright wide-angle straightened architectural` | 4:3 |
| story | 7 | one large 4:3 photo of the place or the work + six thumbnails (real old photos; with none, recent photos of the area, the work or the product, never fake sepia) | `estate one large place work` | 3:2 |
| footer | 1 | a calm, wide photo of the place or its surroundings (the band the footer's text sits on) | `estate calm wide place its` | wide (21:9 on desktop, 4:5 crop on phones), calm area where the text sits |

No photos in: stats, team, pricing, proof, contact-booking. Carry those with type, colour and the graphic language below.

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

## Graphic language
The brand's own marks, so the page has identity before (and between) the photos. Use the primary motif in its places; the accent at most twice.

### Primary motif: Hand-drawn marks (`hand-drawn-marks`)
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

### Accent motif: Static stamp (`stamp-seal`)
A round seal with text around the edge that carries a real fact ('Est. 2013', 'Roasted in Lahore', a certification). Static by default.
- Where: Near the hero CTA, on one product image corner, or in the footer.
- How much: One per page. Don't spin it: the rotating badge is now a drop-in template cliché.
- Don't: A spinning 'SCROLL DOWN • SCROLL DOWN' ring in the hero corner.
```css
.stamp { width: 112px; aspect-ratio: 1; color: var(--primary-700); }
.stamp text { font: 600 8.5px var(--font-body); letter-spacing: .12em; text-transform: uppercase; fill: currentColor; }
.stamp circle { fill: var(--primary-100); stroke: currentColor; stroke-width: 1; }
```
```html
<svg class="stamp" viewBox="0 0 100 100" role="img" aria-label="Roasted in Lahore since 2013">
  <circle cx="50" cy="50" r="49"/><path id="stamp-arc" d="M50 50 m-38 0 a38 38 0 1 1 76 0 a38 38 0 1 1 -76 0" fill="none"/>
  <text><textPath href="#stamp-arc" textLength="236" lengthAdjust="spacing">Roasted in Lahore • Since 2013 •</textPath></text>
  <text x="50" y="55" text-anchor="middle" style="font-size:14px;letter-spacing:0">✦</text>
</svg>
```

### Placeholder frame (no photo yet, or a photo failed)
```css
/* Higher specificity than the treatment rules, so a placeholder never inherits a photo filter. */
.ph.ph.ph:not(:has(img, video)), .ph.ph.ph.is-empty { display: grid; place-items: end start; padding: 12px; min-height: 120px;
  background: var(--primary-100); color: var(--primary-800); font: 500 .75rem/1.3 var(--font-mono, ui-monospace, monospace); }
.ph.ph.ph:not(:has(img, video))::before, .ph.ph.ph.is-empty::before { content: ""; position: absolute; inset: 0; mix-blend-mode: normal; opacity: 1; background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 60'%3E%3Cpath d='M10 45c20-30 40 10 60-15s20-20 20-20' fill='none' stroke='%23000' stroke-opacity='.25' stroke-width='2' stroke-linecap='round'/%3E%3C/svg%3E") center / 60% no-repeat; }
.ph.ph.ph:not(:has(img, video))::after, .ph.ph.ph.is-empty::after { content: attr(data-replace); position: relative; inset: auto; background: none; mix-blend-mode: normal; opacity: 1; z-index: 1; }
```
```js
// A photo that fails to load turns into the branded placeholder (keeps its data-replace label).
document.querySelectorAll('.ph > img').forEach((img) => img.addEventListener('error', () => { img.parentElement.classList.add('is-empty'); img.remove(); }, { once: true }));
```

## Background — Tonal wash (`tonal-wash`, Quiet gradients)
Whole page (under every section); static. Why: real sites in this niche use this surface.
- **Text:** --text, no scrim, 4.5:1. **Phone:** the light pool gets wider and shorter so it still sits over the headline on a tall.
Code: `get_background_catalog({ id: "tonal-wash" })`. Or: `paper-grain`, `window-light`.

Direction notes on imagery:
- Warm natural photography, hands, materials, close-ups.
- Illustrations with visible texture.

## Copy
Measured on 43 real homepages vs AI-generated pages: AI copy gives itself away by its SHAPE, not its words.

No content was provided: write specific, believable copy for THIS brand and mark anything invented with [REPLACE] (in an HTML comment when it sits in display type).

### Shape (measured on real sites)
- **Section heads:** median 4 words, not 2. About 39% are full sentences (argument sections: what it does, why, proof); the rest are plain labels for utility sections (Menu, Pricing, FAQ, Visit us). Vary the length from section to section.
- **Headline system:** Hero = 5-12 words, sentence case, no italics. Prices/figures set in the serif at heading size.
- **Name things:** at least one head names the brand or product; heads carry a number, place or proper noun where one is true.
- **Body:** each section has one long sentence (20–30 words) that lists the real parts — who, where, how many — next to short ones. Every section carries at least one concrete specific: a number with its unit, a name, a place, a time, a price, a material.
- **Em dashes:** about one per page (real median 0.09 per 100 words). Use a full stop or a comma.
- **Voice:** Third person or the product's name for what it does; "you" only where the visitor acts. Keep you/your under about a third of sentences.
- **CTAs:** name the thing and the amount or time ("Book a table for tonight", "Give $60 monthly", "Add to bag — Rs 2,400"), never "Get started" / "Learn more" alone.
- **No jokes or cute asides.** Plain, specific statements.
- **Real estate (agencies, developments, listings) voice:** confident, local-expert, discreet (prime), plain-spoken (volume). Search-label microcopy ('Where are you looking?'); Neighbourhood-specific headlines naming streets/areas; Numbers for credibility (years, offices, homes sold).

### Patterns to use (real sites)
- **hero-category-plus-audience** — Hero states what the product is in plain category words plus who it is for. No metaphor, often no verb, no full stop. Template: `{The/Your} {category noun people search for} for {specific audience or situation}` _(seen on Resend, Linear, Wise)_
- **stat-headline-with-unit-and-time** — A number used as a headline always carries its unit and a time frame or scope. Template: `{exact number}{unit} {past-tense verb} {time frame or scope}` _(seen on Stripe, PostHog, Mercury)_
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
- Real estate (agencies, developments, listings) clichés: Dream home cliches; 'Stunning' 'must-see' superlatives in titles; Unverifiable 'No.1 agent'

The lint (audit_ui) counts these tells: 3 or more distinct ones on a page reads as AI (2% of real homepages reach 3).

Direction notes on copy:
- Warm and personal. First person plural ('we grow', 'we make').
- Tell the origin story.

## Never do (this direction)
- Cold blues and greys
- Hard geometric grids
- Tech jargon
- Pure white backgrounds

## Never do (Real estate (agencies, developments, listings) clichés)
- Hero stock photo of a keys handover or a suburban house with blue sky
- Gold-on-black serif 'luxury' template
- Identical grid of 3 stock-photo property cards with lorem prices
- Chatbot widget popping up on load
- Generic 'Find your dream home' headline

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
1. Run `audit_ui` with your code and `directionId: "warm-organic"`, `fonts: ["Libre Caslon Display","Albert Sans"]`. Fix every error and warning.
2. Check it at 375px, 768px, 1024px and 1440px: nothing overflows sideways, tap targets are 44px+, the primary CTA is reachable on mobile.
3. Tell the user which direction you used and what you'd tweak next.
