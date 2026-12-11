# TasteKit spec: Attar House

**Brief:** "Attar House, hand-blended attar and perfume oils from Lahore's old city, order online and on WhatsApp, scroll animation"

**Command:** `node tastekit-mcp/dist/cli.js decide "Attar House, hand-blended attar and perfume oils from Lahore's old city, order online and on WhatsApp, scroll animation"` (variant 0, engine round two, main ceaa9d2)

Engine answer, verbatim:

---

## What TasteKit decided
Niche: **Beauty, skincare, fragrance, haircare** (research playbook applied; wrong? pass `niche` with the right id).

| Layer | Decision | Why |
|---|---|---|
| vibe | earthy, natural, warm | one of the feels that work for beauty, skincare, fragrance, haircare sites, chosen for this brand (re-roll for another) |
| audience | Shoppers need help choosing: shade, skin type, ingredient, routine. | from the niche research |
| goal | Add a product to bag | what converts in this niche: Add to bag on the card |
| pageType | E-commerce / product page | fits what this kind of business needs |
| motion | expressive (you asked for scroll animation) | the words you used: motion you can see, at least expressive |
| theme | you decide | the direction's own default |
| style | none | most brands read best without a visual effect |
| direction | Warm Organic (warm-organic) | proven in this niche (beauty-skincare); matches the feel you asked for: warm, natural, earthy |

Don't ask the user to confirm these before building: build, then show the page and this table. They can change any line in one sentence ("darker", "less motion", "more playful") or ask for another take (`variant: 1, 2…`). The runner-up direction is **Soft Product** (`soft-product`).

---

# Design spec — Warm Organic × Beauty, skincare, fragrance, haircare
> Earthy, human, tactile. Feels hand-made and trustworthy.
> Feeling to aim for: A small-batch brand's packaging brought to the screen.
> Design DNA #1poikwc: fonts, colour mood and section patterns were chosen for THIS brand (seeded by product + brand), so another beauty, skincare, fragrance, haircare gets a different combination. Pass `variant: 1, 2…` to re-roll.

## Niche: Beauty, skincare, fragrance, haircare
Shoppers need help choosing: shade, skin type, ingredient, routine. They expect fast add-to-bag with shade/size variants, reviews, ingredient transparency and gifting/sets.
- Must have: hero, shop by category/concern, best sellers grid with shade/size selector, ingredients/benefits, reviews, routine or kit builder, shipping/returns, email capture
- Niche components: Shade/size chips on product card; Notify-me button for sold-out; Badges (best seller, new, coming soon); Sets & subscription tiles; Ingredient accordion on PDP; Routine/kit builder
- What converts: Add to bag on the card; Shade/size clarity; Sets/bundles and subscriptions; Reviews and badges

Build ONLY from this spec. When something isn't covered, decide in the spirit of the direction, not from habit.

## Brief
- **Product:** Attar House, hand-blended attar and perfume oils from Lahore's old city, order online and on WhatsApp, scroll animation
- **Audience:** Shoppers need help choosing: shade, skin type, ingredient, routine.
- **Goal:** Add a product to bag
- **Feel:** earthy, natural, warm
- **Theme:** light · **Motion:** expressive · **Stack:** single HTML file

## Typography
- Display: **Gambarino** (headlines; display serif, fontshare, ITF FFL) — Single weight serif; Instrument Serif alternative.
- Body: **Amulya** (text & UI; humanist sans, fontshare, ITF FFL) — Soft humanist with italics.
- Why this pair: single-weight elegant serif over soft humanist with italics
- Setting: display weight 400, tracking 0em, case none · body 16px / 1.45 · labels: Amulya 12px uppercase 0.12em
- Type scale: major-third (ratio 1.25) — Calm marketing sites, healthcare, professional services, wellness
- Load:
  `<link href="https://api.fontshare.com/v2/css?f[]=gambarino@400&display=swap" rel="stylesheet"> <!-- Gambarino (Fontshare) -->`
  `<link href="https://api.fontshare.com/v2/css?f[]=amulya@300,400,500&display=swap" rel="stylesheet"> <!-- Amulya (Fontshare) -->`
- **Weights loaded:** Gambarino 400 · Amulya 300/400/500. Any other weight named below means the nearest of these (no faux bold).

### Type system — Upright serif at regular weight
Measured from real templates: Miller Property, Astera, Sseraskin, Insurancer, Matter. Its exact CSS is in the Tokens block below — use it as-is.
- h1: clamp(2.5rem, 5vw, 4.25rem), weight 400, line-height 1.05, tracking 0em
- h2: clamp(1.9rem, 3.2vw, 2.75rem), weight 400, tracking 0em · body 16px / 1.45, weight 300
- Scale: Serif for headings, product names, prices and numbers; a light sans (300) for everything functional.
- **Headline copy:** Hero = 5-12 words, sentence case, no italics. Prices/figures set in the serif at heading size.
- Serif is NEVER italicised for emphasis.
- Serif tracking stays 0; only the sans may go negative.
- Quotes/testimonials may be set in the sans (counter-intuitive, reads designed).
- **Size owners:** hero h1 → the Hero block's size (clamp(3rem, 6.5vw, 6rem)); every other heading → this system.

### Section labels — Filled chip label
small pill/box, 12-14px, sentence case, filled with a surface tint or the accent; no letter-spacing. (Instead of letter-spaced tiny-caps eyebrows.)

### Emphasis — Second line / clause in muted ink
Whole second line or second sentence in --muted (or --accent), same font, same weight. Never a single word inside a line.
The ONLY emphasis device in section headlines (the hero follows its recipe, always line-level). Never italicise, recolour or swap the font of a single word inside a sentence.

Optional extra signature (once at most): **Editorial drop cap**.
Typography rules:
- Never ship a page whose ONLY families are from the overused list. At least the display face must have overuse 'low' (or 'medium' with a configured variable axis).
- Use at most 2 families plus 1 optional mono/label accent. A single superfamily (e.g. IBM Plex, Red Hat, Mona/Hubot, Bespoke, EB Garamond) counts as one.
- Contrast must be on at least two axes between display and body: classification (serif vs sans), width (condensed/extended vs normal), weight (≥300 units apart) or case. Two similar geometric sans faces together is a failure.
- Display sizes use fluid clamp() and come from the spec's Type system (measured from real templates): either one giant moment (12–18vw wordmark) with modest headings everywhere else, or a strict small modular scale. Never every heading at big-slogan size.
- Tracking scales inversely with size: body 0; 32–64px −0.01 to −0.02em; 64px+ −0.02 to −0.04em (grotesks), −0.01em max for high-contrast serifs (hairlines crowd).
- Direction's type attitude (applied to THESE fonts): Headlines in the display font with SOFT=100 at weight 400–500 for a soft, warm serif.

If the user dislikes the fonts, offer these alternatives: Recia + Ranade · Bricolage Grotesque + Petrona (or call get_design_spec with a new `variant`).
- Size curve (median of real sites, for every size you set, including the mobile size of each headline): 24px → 1.25 / 0 · 32px → 1.23 / 0 · 40px → 1.2 / 0 · 56px → 1.1 / -0.01em · 72px → 1.05 / -0.02em · 96px → 1 / -0.018em · 128px → 0.9 / -0.008em (line-height / tracking). Body: 16–18px at 1.5.

## Tokens
```css
:root {
  /* Brand colours: change these and every shade + token follows. */
  --primary: #A65D25;
  --secondary: #2E855B;
  --neutral-tint: #A27651;
  /* Shades (fallback values; derived live below where supported) */
  --primary-50: #FFF5EE;
  --primary-100: #FDEADF;
  --primary-200: #F9D6C0;
  --primary-300: #F0BA98;
  --primary-400: #DE996B;
  --primary-500: #C67A44;
  --primary-600: #A65D25;
  --primary-700: #884712;
  --primary-800: #6A3405;
  --primary-900: #4D2300;
  --primary-950: #2D1200;
  --secondary-50: #F0FAF4;
  --secondary-100: #E2F4E9;
  --secondary-200: #C6E8D3;
  --secondary-300: #A1D6B7;
  --secondary-400: #75BD95;
  --secondary-500: #4FA377;
  --secondary-600: #2E855B;
  --secondary-700: #196B46;
  --secondary-800: #0B5234;
  --secondary-900: #013B22;
  --secondary-950: #012112;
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
  --accent-text: #FFFFFF;
  --highlight: var(--secondary-700);
  --accent-ink: var(--primary-700);
}
@supports (color: oklch(from red l c h)) {
  :root {
    --primary-50: oklch(from var(--primary) 0.975 min(calc(c * 0.12), 0.014) h);
    --primary-100: oklch(from var(--primary) 0.95 min(calc(c * 0.22), 0.029) h);
    --primary-200: oklch(from var(--primary) 0.9 min(calc(c * 0.42), 0.06) h);
    --primary-300: oklch(from var(--primary) 0.83 min(calc(c * 0.66), 0.109) h);
    --primary-400: oklch(from var(--primary) 0.74 min(calc(c * 0.88), 0.181) h);
    --primary-500: oklch(from var(--primary) 0.65 min(calc(c * 1), 0.162) h);
    --primary-600: var(--primary);
    --primary-700: oklch(from var(--primary) 0.47 min(calc(c * 0.92), 0.117) h);
    --primary-800: oklch(from var(--primary) 0.39 min(calc(c * 0.8), 0.097) h);
    --primary-900: oklch(from var(--primary) 0.31 min(calc(c * 0.68), 0.077) h);
    --primary-950: oklch(from var(--primary) 0.22 min(calc(c * 0.55), 0.054) h);
    --secondary-50: oklch(from var(--secondary) 0.975 min(calc(c * 0.12), 0.037) h);
    --secondary-100: oklch(from var(--secondary) 0.95 min(calc(c * 0.22), 0.076) h);
    --secondary-200: oklch(from var(--secondary) 0.9 min(calc(c * 0.42), 0.166) h);
    --secondary-300: oklch(from var(--secondary) 0.83 min(calc(c * 0.66), 0.191) h);
    --secondary-400: oklch(from var(--secondary) 0.74 min(calc(c * 0.88), 0.17) h);
    --secondary-500: oklch(from var(--secondary) 0.65 min(calc(c * 1), 0.15) h);
    --secondary-600: var(--secondary);
    --secondary-700: oklch(from var(--secondary) 0.47 min(calc(c * 0.92), 0.108) h);
    --secondary-800: oklch(from var(--secondary) 0.39 min(calc(c * 0.8), 0.09) h);
    --secondary-900: oklch(from var(--secondary) 0.31 min(calc(c * 0.68), 0.071) h);
    --secondary-950: oklch(from var(--secondary) 0.22 min(calc(c * 0.55), 0.05) h);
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
  --font-display: "Gambarino", Georgia, serif;
  --font-body: "Amulya", system-ui, sans-serif;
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
- **Text on a filled shade** (bands, chips, buttons; body text needs 4.5:1): primary 50–500 → --text (≥5.3:1); 600–950 → white (≥4.9:1). Secondary 50–500 → --text (≥5.8:1); 600–950 → white (≥4.5:1).
- Two brand colours, each with 11 shades: --primary = #A65D25 (sits on primary-600); --secondary = #2E855B (sits on secondary-600). Greys come from `--neutral-*`.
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

## Nav — Centred logo, links split around it (`centred-split`, One bar, done right)
Why: made for this kind of business; matches the feel (editorial, luxurious, warm). The logo sits in the middle of the bar with the links split left and right of it (shop links on one side, journal and bag on the other), in small spaced capitals over a hairline: the fashion house and hotel header.
- **Bar (sticky):** 72–88px tall, edge to edge with 40–64px gutters; three zones in a grid (1fr auto 1fr) so the logo is truly centred whatever the link widths; left zone starts left, right zone ends right.
- **This brief adds:** the bag with a count badge, opening a cart drawer; the phone number as a tel: link.
- **Phone (fullscreen):** closed: The word 'Menu' left, the logo centred, the bag (or Order on WhatsApp) right; no hamburger icon needed. Open: close button left where Menu was → links large and left-aligned → account, language and help as small links → an image or the address at the bottom. Centring the logo with flex and unequal sides; it drifts off centre and collides with the right links at 1024px.
- **Every header:** skip link first; <header><nav aria-label="Main">, aria-current="page" marked by more than colour; menu = <button aria-expanded aria-controls> that turns into Close in place; overlays trap focus, close on Esc, return focus, lock scroll; dropdowns open on click/Enter, never hover-only; 44px targets; the main action stays in the phone bar; scroll-padding-top = bar height.
Full recipe: `get_nav_catalog({ id: "centred-split" })`. Others: `reserve-header`, `mega-columns`.

## Hero — Subject through an arch (`cutout-arch-window`)
Family: **Cut-out on a shape**: A cut-out subject sits on one soft brand-coloured shape and breaks out of it; the headline owns the other half.
Why: made for this kind of business; matches the feel (calm, elegant, soft); the display face is a serif, which this hero is set in.

A tall arch shape holds a photo; the top of the subject (a person's head and shoulders, or a product's neck, cap or stopper) breaks above the arch line; headline on the left in a serif, a tiny caption under the arch.

```
Calm skin,          _____
slowly made        (  head )
line               |photo|
[Book ->]          |_____|  caption
```

- **Composition:** split · **Depth:** side-by-side · **Subject:** cutout
- **Layers, back to front:** 1) paper 2) arch-shaped photo or colour field 3) cut-out portion of the subject above the arch (same photo, masked) 4) caption
- **Assets:** A cut-out subject (transparent PNG/WebP). Free stock photos are rarely cut out: ask the user for one, cut one with a background remover, or use the recipe's fallback. Never fake a cut-out with a rectangular photo and a drop shadow.
- **Headline type:** soft serif (regular, optical size large) · clamp(3rem, 6.5vw, 6rem) · line-height 1.02 · tracking -0.01em. Left, top-aligned with the arch top. Fonts stay the spec's: this sets size, leading and placement for the hero h1 only.
- **Emphasis:** Second line in muted ink, upright (no italic: Gambarino has no italic). Line-level only: never one word inside a sentence.
- **Colour:** Arch background sampled from the photo's darkest neutral; type in ink.
- **Image:** focal point: The subject's top (head, or a bottle's neck) breaks the arch top by 10–15%. Text safe zone: Left 45%. Without the asset: Arch photo only, no break-out.
- **Around the headline:** caption under the arch in small caps; a single stat or award line.
- **Action:** Underlined text link plus one small button.
- **Motion:** Arch scales from 0.96 with a clip reveal; break-out part follows 100ms later. Reduced motion: everything static in its final place.
- **Accessibility:** Alt text describes the subject (person or product) once, not twice for the two layers.
- **Don't use when:** Loud, energetic brands.

### Hero on phones (375px) — text-first, content height
- **Order:** 1) headline with its muted second line 2) one sentence of copy 3) button + text link 4) arch with the subject breaking its top 5) caption under the arch
- **Headline:** clamp(2.6rem, 12vw, 3.4rem), at most 3 lines.
- **Visual:** Arch 82vw wide at 5:6, starting about halfway down the first screen so its top (and the subject breaking it) shows above the fold.
- **Keeps:** button; text link; caption. **Drops:** award line moves under the arch.
- **Action:** Solid button with the text link beside it, both above the fold.
- **Tablet:** Split 55/45 with the arch at 40vw.
- **Watch for:** An arch 80vw wide is about 400px tall; on top it pushes the headline off the first screen, so it goes under the copy.
- **All heroes:** h1 + primary button on the first 375×667 screen; min-height 100svh, never 100vh; text in normal flow; a portrait crop that keeps the focal point; at most two satellites; swipe rows snap without moving the page; 48px+ buttons; no parallax; nothing scrolls sideways at 320px.

Hero rules that make this work: two sizes only inside the hero (display + small text, 5–10× apart); the headline's width is tied to the image; the type colour is sampled from the image; a subject may cover only part of a name or brand, never the message line.

Other heroes that fit (switch with `hero: "<id>"`): **Products rising from the counter** (`peek-product-row`, Peek over the band) · **Photo with an overlapping product shelf** (`photo-product-shelf`, Photo with a shoppable shelf). Browse all 29 in the Hero Lab or with `get_hero_catalog`.

## Page composition (e-commerce / product page, Beauty, skincare, fragrance, haircare)
- Grid: **12-col, text cols 3-10** — 12 cols, 24px gutters, 6vw margins; copy in cols 3-8, images bleed to col 12 or col 1.
- Rhythm: **Index then depth** — Front is a dense index; click goes to spacious detail.

1. **nav — Centred logo, links split around it (One bar, done right)** (`centred-split`)
   Built from the **Nav** block (above the hero).
2. **hero — Subject through an arch (Cut-out on a shape)** (`cutout-arch-window`)
   A tall arch shape holds a photo; the top of the subject (a person's head and shoulders, or a product's neck, cap or stopper) breaks above the arch line; headline on the left in a serif, a tiny caption under the arch. Full recipe in the **Hero** block below.
   **Must include for this niche:** hero
3. **motion-story — Fill the bottle (Scrub the film)** (`pour-fill`)
   Built from the **Motion story** block below.
4. **product-grid — Lookbook that shops its pieces (Things to buy or rent)** (`lookbook-shop`)
   Built from the **Work** block below.
   **Must include for this niche:** shop by category/concern; best sellers grid with shade/size selector
5. **pricing — Price list like a menu (A price list)** (`service-menu`)
   Built from the **Pricing** block below.
6. **story — Heritage block with thumbnail row** (`story-heritage-block-thumb-row`)
   Large photo (cols 1-7, 4:3) with 'Since 19xx' heading and paragraph (cols 9-12); beneath, a row of six equal archival thumbnails 160px with 8px gaps. 375px: photo full width, thumbs in a horizontal scroller.
   ```
   Since 1961
   [ large sepia photo ]   paragraph
   [t][t][t][t][t][t]
   ```
7. **features — Photo mosaic (Bento of real things)** (`bento-photo-mosaic`)
   Built from the **Features** block below.
   **Must include for this niche:** ingredients/benefits
8. **testimonials — Rating summary (Scores you can check)** (`rating-summary`)
   Built from the **Testimonials** block below.
   **Must include for this niche:** reviews
9. **faq — Accordion beside a photo of the place (One list that opens)** (`photo-beside`)
   Built from the **FAQ** block below.
   **Must include for this niche:** shipping/returns
10. **cta — Big plain sign-off** (`cta-self-aware-sign-off`)
   One plain closing line at 7vw that states the actual offer and its terms, one button, one email link; hours may sit in header. Never a self-aware joke about the website or scrolling (a copy tell). 375px: 11vw.
   **Must include for this niche:** email capture
   ```
   Your first order ships free.
   [Order now]  email
   ```
11. **footer — Quote band, then the facts (Visit and hours)** (`visit-quote-band`)
   Built from the **Footer** block below.

Each section uses a DIFFERENT pattern on purpose. Don't swap them back to the generic version (centered hero + two buttons, 3 icon cards, testimonial cards, 3 boxed pricing cards with a glowing middle one). Leave out sections the brand has no real content for.
**Anti-template:** Avoid fake urgency timers and 5-star walls.

## Motion story — Fill the bottle (`pour-fill`, Scrub the film)
Why: you asked for a scroll story. Right after the hero. Pins 2 screens: the page's only pin; moments stay calm here.
- **Assets:** 3 assets, planned not made (prompts in the recipe); no AI: real photos or CSS shapes. Text stays real text.
- **Phone:** short-pin, about 1.5 screens. **Reduced motion:** the composed still.
Recipe, code, prompts: `get_story_catalog({ id: "pour-fill" })`. Others: `mist-reveal`, `made-journey`.

## Work — Lookbook that shops its pieces (`lookbook-shop`, Things to buy or rent)
Why: made for this kind of business. Large editorial photographs of looks or rooms, each with numbered markers on the pieces and a list beside it that names each piece with its price and a link, so the visitor buys from the picture.
- **Honest:** real products, prices and stock; no stock packshots. **Needs:** real photos of each, one ratio and light; real prices with currency.
- **Phone (one-col):** collection name → look photo full width with its markers → the piece list under it → next look; never sideways page scroll.
Full recipe: `get_work_catalog({ id: "lookbook-shop" })`. Others: `filter-grid`, `filmstrip-viewer`.

## Features — Photo mosaic (`bento-photo-mosaic`, Bento of real things)
Why: made for this kind of business; matches the feel (warm, natural, calm). A headline with a short note beside it, then a mosaic of photo tiles with their caption inside and a few plain text tiles between them, closing on one wide photo tile with a video button.
- **Each feature:** Photo tiles: photo, caption over the bottom gradient in 2 lines, a small round arrow. Text tiles: a short title and a link. **Holds** 4–6. **Assets:** Real photos (hot-link free ones per the Imagery plan if the user has none).
- **Phone (stack):** 1) headline 2) note 3) the wide photo tile (it carries the closing line) 4) photo tiles two to a row 5) text tiles as a list of links. All: nothing pins or depends on hover; the head and first feature on the first screen; 6+ items swipe (84% cards, scroll-snap, a count) or show 4 + 'Show all'; 48px tab/accordion rows with the visual under the open one; crop UI to the proof, 12px+ inside; numbers fit 320px; photos get a phone crop; bento spans reset to full width.
Full recipe (layers, grid, type, wireframe, phone plan): `get_features_catalog({ id: "bento-photo-mosaic" })`. Others: `photo-numbered-list`, `tabbed-photo-panel`.

## Testimonials — Rating summary (`rating-summary`, Scores you can check)
Why: made for this kind of business; you have a review score with a source to cite; buyers read reviews of the product before they buy. The score in large type with its source and count, a bar for each star level, filters by topic, and a list of reviews that each carry a title, the product or size bought, a verified mark, the date and the customer's own photos.
- **Each testimonial:** A review row: stars and the title in bold ('Fits true to size'), name, city, 'Verified buyer', what they bought (colour, size), the date; 2–4 lines; thumbnails of their photos (64px); 'Helpful (12)'. **Holds** 4–8, medium quotes. **Needs:** a review score with its source and count; real quotes with names.
- **Phone (wall-cut):** 1) the score, source and count 2) distribution bars 3) topic chips as a swipe row 4) 4 reviews 5) 'Show more reviews' button. All: head + one whole testimonial on the first screen; quotes 16–18px; nothing rotates (swipe rows with scroll-snap, a peek, a count and buttons); pickers become a 44px swipe row right above the quote; walls show 4–6 then 'Show more'; names stay with their quote, portraits cropped on the face; video = poster + 48px play + text quote; scores keep source and count; nothing depends on hover.
Full recipe (layers, grid, type, wireframe, phone plan): `get_testimonials_catalog({ id: "rating-summary" })`. Others: `before-after-readouts`, `card-deck`.

## Pricing — Price list like a menu (`service-menu`, A price list)
Why: made for this kind of business; matches the feel (elegant, calm, honest); there are many priced services. Treatments or services listed like a printed menu: centred serif group heads between rules, each item's name, how long it takes, and its price at the right edge.
- **Each price:** Row: item name (caps or roman), the duration small ('45 min'), a dotted leader, the price tabular at the right; an optional one-line description under the name. Real numbers with currency and period; say what's included and what isn't; at most one pick, with the reason; the button names the plan. **Needs:** the real prices, with currency, period and what's included; every service with its price and duration.
- **Phone (accordion):** 1) head and the line on what's included 2) each group as an accordion (the first open) 3) the booking button. Thirty rows in one column is a wall on a phone; group them behind accordions.
Full recipe and phone rules: `get_pricing_catalog({ id: "service-menu" })`. Others: `object-tiers`, `ruled-columns`.

## FAQ — Accordion beside a photo of the place (`photo-beside`, One list that opens)
Why: made for this kind of business; matches the feel (warm, elegant, calm). A tall photo of the place or the thing (the house, the dining room, the treatment room) fills one side; the questions sit beside it, so the answers feel grounded in somewhere real.
- **Answers:** Few and practical (viewing, deposit, timing, what's included); this is a short list, not a help centre. Real questions only, answer first. Each a <button aria-expanded> in a heading (Enter/Space, never hover), answers kept in the HTML; FAQPage JSON-LD only for questions shown. **Needs:** real photos of the place or thing; no real questions, no section.
- **Phone (accordion):** 1) title 2) the photo as a 4:3 crop 3) the questions 4) contact button. A full-height portrait photo above the list pushes the first question two screens down; crop it to 4:3.
Full recipe: `get_faq_catalog({ id: "photo-beside" })`. Others: `chat-bubbles`, `topic-cards`.

## Footer — Quote band, then the facts (`visit-quote-band`, Visit and hours)
Why: made for this kind of business; matches the feel (calm, natural, quiet). A wide nature photo band carries one short quote; the dark footer under it puts the phone and email in large type opposite the logo, then four columns: about, opening hours, address and social links.
- **Closing band:** One quote of under 30 words that says what the practice is about, centred in white at 24px, the author under it.
- **Links:** About (two lines), Open hours (one line per day group), Address (three lines, linked to a map), Follow us (three social links as words). **Bottom row:** Copyright left, Privacy and Terms right.
- **Colour:** Near-black with a green or warm tint taken from the photo; white text; muted grey for hours and address. **Assets:** Real photos (hot-link free ones per the Imagery plan if the user has none).
- **Phone (one-column):** 1) photo band with the quote (taller, 320px) 2) logo + description 3) phone and email, large, left-aligned 4) Open hours 5) Address 6) About 7) Follow us 8) bottom row. Phone and email as tel:/mailto: links at 20px with 48px tap height; the address opens a map. All footers: closing line + one full-width 48px button before the links; 44px tap rows; 3+ link groups fold into accordions (contact never folds); tel:/mailto:/map links at 16px+; 16px newsletter input; big names fit 320px; scenes get a phone crop; safe-area padding at the bottom.
Read the full recipe before building (layers, type, extras, wireframe, phone plan): `get_footer_catalog({ id: "visit-quote-band" })`. Others: `scene-drawn-horizon`, `edge-card-breakout`.
- **For this brief:** Social links only for accounts the client names (none in the brief): leave them out or ask.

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
- **Page colour shifts per section** (`section-color-shift`, subtle) · measured: duration_ms 800 · easing cubic-bezier(.65,0,.35,1) · distance n/a · trigger_line viewport middle
  Reduced motion: Colours still change (they carry meaning) but instantly.
- **Word-by-word rise (no library)** (`word-rise-css`, subtle) · measured: duration_ms 900 · easing cubic-bezier(.19,1,.22,1) · distance 105% of word height inside clip · stagger_ms 45
  Reduced motion: motion-ok class is never added, so the heading is never split or hidden.
- **Press feedback (active state), not hover lift** (`press-feedback`, subtle) · measured: duration_ms 150 · easing cubic-bezier(.4,0,.2,1) · distance scale .97 on :active
  Reduced motion: No scale; colour change still confirms the press.
- **Drawer / bottom sheet with iOS-style curve** (`drawer-sheet`, subtle) · measured: duration_ms 500 · easing cubic-bezier(.32,.72,0,1) · distance translateY 100% -> 0
  Reduced motion: Dialog opens/closes instantly. Browsers without @starting-style / allow-discrete also open instantly (graceful).
- **Parallax image inside a fixed frame** (`image-parallax-frame`, subtle) · measured: duration_ms 0 · easing linear (scrubbed) · distance image 120% of frame height, travels 16.6% of its height · stagger_ms 0
  Reduced motion: Image is a normal object-fit:cover still. Unsupported browsers also get the still image.

#### Direction signature: Gentle float (`float-gentle`, subtle)
Floating UI chips around a phone mockup, decorative shapes.
Code: fetch `float-gentle` with `get_motion_recipes` (listed in the fetch line below).

**Get the code before you build:** call `get_motion_recipes` with `ids: ["layered-rise", "section-color-shift", "word-rise-css", "press-feedback", "drawer-sheet", "image-parallax-frame", "float-gentle"]` (engine: `recipes layered-rise section-color-shift word-rise-css press-feedback drawer-sheet image-parallax-frame float-gentle`). Use it as-is; tune only the knobs it names.

Motion never-do (habits that read as AI-generated):
- Every section fades up 20-30px with ease-out 0.6s on scroll - uniform reveal on everything means no hierarchy; real sites reveal 1-3 things per page or nothing at all (BIG, Stripe, Pudding reveal no body blocks).
- Animating above-the-fold content from opacity 0 - hides the LCP, delays first read, and is the clearest 'template' signal.
- Cards that scale(1.05) + lift + shadow on hover - real sites scale the image inside a fixed frame by ~1.04 (or change colour) and leave the card still.
- Numbers that count up from 0 on every stat - pros keep the real value in the HTML, use tabular-nums, and either do not animate or ease from ~80%.
- Floating gradient blobs (purple/blue) drifting behind the hero - no measured award site in this sweep used them; ambient motion there is static grain (Lemaire) or one slow linear shine (Mercury).
- One generic easing (ease / ease-out) at 0.3-0.6s for everything - real systems pick a signature curve (BIG .45,0,.55,1; Stripe .25,1,.5,1; Lusion .35,0,0,1) and two or three durations.
- Same duration in and out - pros exit faster than they enter (lenis.dev: out .15s ease-in, in .5s expo; Codrops menu closes faster than it opens).
- Bouncy/elastic easing on menus, modals and data - overshoot is reserved for playful objects; menus use 120-300ms no-overshoot curves (Linear, Mercury).

## Imagery — 14 images (budget 6–14) + 4 index tiles (one per real item), outside the budget
Measured on real homepages — shops: hero, 3–6 category tiles, one product grid, one story image; trimmed because the brand reads quiet. Strong pages leave 30–50% of sections with no photo; raised to 14 because the chosen recipes need that many (pick photo-free recipes to stay leaner). More is not better: an image in every card is the AI-template look.
The chosen recipes need 14 of these (hero 1, story 7, features 4, faq 1, footer 1): count them in, never trim them.

| Section | Images | What the photo shows | Search query | Aspect |
|---|---|---|---|---|
| hero | 1 | one cut-out subject: the product, dish or object itself (or the person the page is about) on a transparent background, same light (without cut-outs, the Hero block's "Without the asset" plan) | `beauty skincare fragrance haircare one` | 16:9 on desktop, 4:5 crop on phones |
| product-grid | 4 | Product on solid or tinted surface with soft shadow, packshots in consistent crop (one per real item: these are index tiles, not decoration) | `beauty skincare fragrance haircare product` | 4:5, product centred, same background on every item |
| story | 7 | one large 4:3 photo of the place or the work + six thumbnails (real old photos; with none, recent photos of the area, the work or the product, never fake sepia) | `beauty skincare fragrance haircare one` | 3:2 |
| features | 4 | Product on solid or tinted surface with soft shadow, packshots in consistent crop | `beauty skincare fragrance haircare product` | 4:3 real product or place moments, not stock concepts |
| faq | 1 | Product on solid or tinted surface with soft shadow, packshots in consistent crop | `beauty skincare fragrance haircare product` | 4:5 of the place or the product in use |
| footer | 1 | a calm, wide photo of the place or its surroundings (the band the footer's text sits on) | `beauty skincare fragrance haircare calm` | wide (21:9 on desktop, 4:5 crop on phones), calm area where the text sits |

No photos in: motion-story, testimonials, cta, pricing. Carry those with type, colour and the graphic language below.

### Treatment — Warm grade · Frame — Soft radius
A gentle shared grade (slightly warmer, a touch less saturated, lifted blacks) so photos from different sources sit together like one shoot. One small radius everywhere (the token --radius, 6–12px). Product, friendly, modern.
Wrap every content image as `<figure class="ph t-… f-…" data-replace="…"><img …></figure>`:
```css
.ph { position: relative; margin: 0; overflow: hidden; background: var(--neutral-200); }
.ph > img, .ph > video { display: block; width: 100%; height: 100%; object-fit: cover; }
.ph[data-fit="contain"] > img { object-fit: contain; }
.ph.t-warm > img { filter: saturate(.9) sepia(.08) contrast(.98) brightness(1.02); }
.ph.t-warm::after { content: ""; position: absolute; inset: 0; pointer-events: none;
  background: color-mix(in oklch, var(--primary-100) 22%, transparent); mix-blend-mode: multiply; }
.ph.f-soft { border-radius: var(--radius, 8px); }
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

### Primary motif: Static stamp (`stamp-seal`)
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

### Accent motif: Flat organic shapes (`organic-blobs`)
One or two large, flat, irregular shapes in brand tints behind a product or portrait. Flat fills only: no blur, no gradient.
- Where: Behind a cut-out product or portrait, or the hero subject.
- How much: Two per screen at most.
- Don't: Blurred purple/blue gradient blobs (filter: blur(80px)): the #1 AI landing-page tell.
```css
.blob { position: absolute; z-index: -1; width: min(70%, 520px); aspect-ratio: 1; background: var(--primary-100);
  border-radius: 42% 58% 63% 37% / 41% 44% 56% 59%; }
.blob.is-alt { background: var(--secondary-100); border-radius: 58% 42% 38% 62% / 55% 38% 62% 45%; }
```

### Placeholder frame (no photo yet, or a photo failed)
```css
/* Higher specificity than the treatment rules, so a placeholder never inherits a photo filter. */
.ph.ph.ph:not(:has(img, video)), .ph.ph.ph.is-empty { display: grid; place-items: end start; padding: 12px; min-height: 120px;
  background: var(--primary-100); color: var(--primary-800); font: 500 .75rem/1.3 var(--font-mono, ui-monospace, monospace); }
.ph.ph.ph:not(:has(img, video))::before, .ph.ph.ph.is-empty::before { content: ""; position: absolute; inset: 0; mix-blend-mode: normal; opacity: 1; background: radial-gradient(circle at 85% 18%, transparent 22px, color-mix(in oklch, var(--primary-700) 40%, transparent) 23px 24px, transparent 25px); }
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
- **Beauty, skincare, fragrance, haircare voice:** upbeat, conversational, second person (glossier), clinical-calm (tatcha-style, inferred from serif system). Short lines, repeated affirmations; One-line descriptor under product name (what it does); Badges: Best Seller / Coming soon / % off.

### Patterns to use (real sites)
- **cta-names-object-and-amount** — Primary CTA names the thing and, where possible, the amount, frequency or first step. Template: `{Verb} {the specific thing} {— price | frequency | 'first'}` _(seen on GiveDirectly, Brightland, Barry's)_
- **tasting-notes-not-adjectives** — Product descriptions as 3-4 flavour/material/ingredient nouns, often separated by commas or pipes, with origin named. Template: `{Origin/farm} — {note}, {note}, {note}` _(seen on Workshop Coffee, Onyx Coffee Lab, Stumptown Coffee)_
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
- Beauty, skincare, fragrance, haircare clichés: Unverifiable clinical claims; 'Glow up' clichés; Emoji in product names

The lint (audit_ui) counts these tells: 3 or more distinct ones on a page reads as AI (2% of real homepages reach 3).

Direction notes on copy:
- Warm and personal. First person plural ('we grow', 'we make').
- Tell the origin story.

## Never do (this direction)
- Cold blues and greys
- Hard geometric grids
- Tech jargon
- Pure white backgrounds

## Never do (Beauty, skincare, fragrance, haircare clichés)
- Cormorant Garamond + Manrope/Inter pairing as the default 'premium' signal
- Hero with centred serif headline over a blurred gradient and two buttons
- Identical 4-column card grid with rounded-xl shadowed cards, no price/variant logic
- Fake star ratings and invented testimonials
- Beige + gold palette applied to every brand regardless of category
- Pastel blob backgrounds
- Generic 'clean beauty' leaf icons
- Shade swatches as plain circles without names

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
1. Run `audit_ui` with your code and `directionId: "warm-organic"`, `fonts: ["Gambarino","Amulya"]`. Fix every error and warning.
2. Check it at 375px, 768px, 1024px and 1440px: nothing overflows sideways, tap targets are 44px+, the primary CTA is reachable on mobile.
3. Tell the user which direction you used and what you'd tweak next.
