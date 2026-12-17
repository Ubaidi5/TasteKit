## Ask the client first
This page needs facts the brief doesn't give. **Before building, ask the user these in ONE message** (numbered, short, in their language), then call `decide_design` again with the request plus their answers in `content` (and the name in `brand`). If they say "you decide" or don't know, build now with the spec as it stands: every gap is a marked placeholder, never an invented fact.

1. Do you have photos: the place, the products, the people? Send them or a link (Google Drive, Instagram). _(the hero and the gallery are built round real photos; without them the page uses free stand-ins, each marked for replacing)_
2. Any real reviews or customer words? Paste two or three with first names, or say where they are posted (Google, Instagram). _(the proof section quotes them; without them it shows a labelled sample and no star rating)_

---

## What TasteKit decided
Niche: **Fitness / gym / studio / trainer / fitness app** (research playbook applied; wrong? pass `niche` with the right id).

| Layer | Decision | Why |
|---|---|---|
| vibe | bold, energetic, raw | one of the feels that work for fitness / gym / studio / trainer / fitness app sites, chosen for this brand (re-roll for another) |
| audience | Visitors want to feel the energy of the place, see the classes/equipment/trainers, know the price and find the nearest location, then book a trial or first class in as few taps as possible. | from the niche research |
| goal | Book a first class | what converts in this niche: First-class / free-trial offer as the one repeated CTA (no offer assumed: the brief names none, so the button asks for the step itself, not "claim a free first class") |
| pageType | Landing page | fits what this kind of business needs |
| motion | expressive | noticeable motion with 1–2 signature moments, never on every section |
| theme | you decide | the direction's own default |
| style | none | most brands read best without a visual effect |
| direction | Neo-Brutalist Pop (neo-brutalist) | proven in this niche (fitness-gym); matches the feel you asked for: bold, raw, energetic |

Don't ask the user to confirm these before building: build, then show the page and this table. They can change any line in one sentence ("darker", "less motion", "more playful") or ask for another take (`variant: 1, 2…`). The runner-up direction is **Kinetic Studio** (`kinetic-studio`).

---

# Design spec — Neo-Brutalist Pop × Fitness / gym / studio / trainer / fitness app
> Loud, flat, thick outlines, hard shadows. Built to be remembered.
> Feeling to aim for: A zine or a skate brand that learned to code.
> Design DNA #1go7dye: fonts, colour mood and section patterns were chosen for THIS brand (seeded by product + brand), so another fitness / gym / studio / trainer / fitness app gets a different combination. Pass `variant: 1, 2…` to re-roll.

## Niche: Fitness / gym / studio / trainer / fitness app
Visitors want to feel the energy of the place, see the classes/equipment/trainers, know the price and find the nearest location, then book a trial or first class in as few taps as possible. Apps must show the product (screens, data) and a free-trial path.
- Must have: hero with action CTA (book first class / start free trial / join now), class or program types, location finder / studio list, pricing or membership tiers (or a clear link), schedule / booking entry, instructors or trainers, testimonials or community stat, FAQ for first-timers (what to wear, injuries), app download badges if there is an app
- Niche components: class schedule grid with filters (time, type, instructor, studio); studio/location finder with map and distance; membership tier comparison cards; trial/first-class booking widget; instructor card; class-type cards with intensity meter
- What converts: First-class / free-trial offer as the one repeated CTA; Location-aware: nearest studio and next class times visible early; Price transparency with clear tiers and no-contract/cancel language; Community proof (member count, testimonials) near the CTA

Build ONLY from this spec. When something isn't covered, decide in the spirit of the direction, not from habit.

## Brief
- **Product:** Strength and conditioning gym in Karachi with monthly memberships
- **Audience:** Visitors want to feel the energy of the place, see the classes/equipment/trainers, know the price and find the nearest location, then book a trial or first class in as few taps as possible.
- **Goal:** Book a first class
- **Feel:** bold, energetic, raw
- **Theme:** light · **Motion:** expressive · **Stack:** single HTML file
- **Stated price:** Rs 12,000 · Rs 18,000 · Rs 35,000 — show it in the Pricing section (the plan, what it includes, and the trial or first step), and once more beside the hero's main button. A price the client gave is content: never drop it or round it.

- **Brand (overrides defaults):** Ironline Strength & Conditioning

## Typography
- Display: **Anton** (headlines; condensed grotesk (heavy), google, OFL) — Impact-like; caps only, huge, tight leading 0.9.
- Body: **Archivo** (text & UI; grotesque (variable width), google, OFL) — Has wdth 62–125: condensed at 62 for headlines, normal for body — one family, real range. Seen on bun.sh.
- Mono: **DM Mono** (code / data / labels; geometric mono, google, OFL) — Seen on mistral.ai. Only 300/400/500.
- Why this pair: Anton approximates ultra-condensed Druk; Archivo is a robust sans with width axis.
- Setting: display weight 400, tracking 0.01em, case upper · body 16px / 1.6
- Type scale: perfect-fifth (ratio 1.5) — Bold brand, food & beverage, fitness, creative agency
- Load:
  `<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=Anton:wght@400&family=Archivo:ital,wght@0,400;0,500;0,600;1,400;1,500&family=DM+Mono:ital,wght@0,400;0,500;1,400;1,500&display=swap" rel="stylesheet">`
- **Weights loaded:** Anton 400 · Archivo 400/500/600 · DM Mono 400/500. Any other weight named below means the nearest of these (no faux bold).

### Type system — Condensed caps at regular weight
Measured from real templates: Modévo, Jordon, Vessa, Miller Property. Its exact CSS is in the Tokens block below — use it as-is.
- h1: clamp(3.5rem, 10vw, 9rem), weight 400, line-height 0.95, tracking 0.01em, UPPERCASE
- h2: clamp(2.5rem, 6vw, 6rem), weight 400, tracking 0.01em, UPPERCASE · body 16px / 1.6, weight 400
- Scale: Every heading level in the same condensed face at the same weight; only size changes.
- **Headline copy:** Hero = 2-4 words in caps, stacked one per line. Sections = 1-3 caps words.
- Never bold a condensed face: size does the work.
- Body in a plain sans, sentence case, generous leading.
- **Size owners:** hero h1 → the Hero block's size (clamp(3.2rem, 8vw, 7.5rem)); every other heading → this system.

### Section labels — No label — plain noun heading
drop eyebrows entirely; the section heading is one plain noun ('Menu', 'Latest'). (Instead of letter-spaced tiny-caps eyebrows.)

### Emphasis — Outlined / repeated band
The hero phrase repeated 2-3x as a band (or outlined stroke text) behind the image or as a marquee.
The ONLY emphasis device in section headlines (the hero follows its recipe, always line-level). Never italicise, recolour or swap the font of a single word inside a sentence.

Optional extra signature (once at most): **Stacked condensed caps**.
Typography rules: this pairing and the Type system already follow them (overused faces, family count, contrast axes, clamp sizes, tracking). Swapping fonts? `get_typography` with this brief's `product`, `vibe` and `directionId: "neo-brutalist"` lists them (engine: `typography --product … --vibe … --direction neo-brutalist`).
- Direction's type attitude (applied to THESE fonts): Headlines in the display font 800 at the largest optical size, tracking -0.03em.

If the user dislikes the fonts, offer these alternatives: Panchang + Supreme · Barlow Condensed + Inter Tight (or call get_design_spec with a new `variant`).
- Size curve (median of real sites, for every size you set, including the mobile size of each headline): 24px → 1.25 / 0 · 32px → 1.23 / 0 · 40px → 1.2 / 0 · 56px → 1.1 / -0.01em · 72px → 1.05 / -0.02em · 96px → 1 / -0.018em · 128px → 0.9 / -0.008em (line-height / tracking). Body: 16–18px at 1.5.

## Tokens
```css
:root {
  /* Brand colours: change these and every shade + token follows. */
  --primary: #D0F84F;
  --secondary: #BA98FE;
  --neutral-tint: #7D8469;
  /* Shades (fallback values; derived live below where supported) */
  --primary-50: #F4FAE9;
  --primary-100: #E9F4D4;
  --primary-200: #D0F84F;
  --primary-300: #BAD473;
  --primary-400: #9ABA21;
  --primary-500: #809D02;
  --primary-600: #688002;
  --primary-700: #516402;
  --primary-800: #3D4C01;
  --primary-900: #2A3600;
  --primary-950: #171E00;
  --secondary-50: #F8F5FF;
  --secondary-100: #F0EBFF;
  --secondary-200: #E2D7FF;
  --secondary-300: #CFBAFE;
  --secondary-400: #BA98FE;
  --secondary-500: #9B79DC;
  --secondary-600: #805EBE;
  --secondary-700: #65469B;
  --secondary-800: #4E337A;
  --secondary-900: #38215B;
  --secondary-950: #200E3A;
  --neutral-50: #FAFAF8;
  --neutral-100: #F2F3F0;
  --neutral-200: #DCDDD9;
  --neutral-300: #C7C8C4;
  --neutral-400: #A1A29E;
  --neutral-500: #7A7B77;
  --neutral-600: #5D5E5A;
  --neutral-700: #444641;
  --neutral-800: #2B2C28;
  --neutral-900: #171815;
  --neutral-950: #0B0B09;
  /* Semantic tokens: always style with these or with the shades, never raw hex */
  --bg: var(--neutral-100);
  --surface: var(--neutral-50);
  --text: var(--neutral-900);
  --muted: var(--neutral-600);
  --border: var(--neutral-900);
  --accent: var(--neutral-900);
  --accent-text: var(--neutral-100);
  --highlight: var(--primary-200);
  --accent-ink: var(--neutral-900);
}
@supports (color: oklch(from red l c h)) {
  :root {
    --primary-50: oklch(from var(--primary) 0.975 min(calc(c * 0.12), 0.069) h);
    --primary-100: oklch(from var(--primary) 0.95 min(calc(c * 0.22), 0.156) h);
    --primary-200: var(--primary);
    --primary-300: oklch(from var(--primary) 0.83 min(calc(c * 0.66), 0.201) h);
    --primary-400: oklch(from var(--primary) 0.74 min(calc(c * 0.88), 0.179) h);
    --primary-500: oklch(from var(--primary) 0.65 min(calc(c * 1), 0.157) h);
    --primary-600: oklch(from var(--primary) 0.56 min(calc(c * 1), 0.135) h);
    --primary-700: oklch(from var(--primary) 0.47 min(calc(c * 0.92), 0.113) h);
    --primary-800: oklch(from var(--primary) 0.39 min(calc(c * 0.8), 0.094) h);
    --primary-900: oklch(from var(--primary) 0.31 min(calc(c * 0.68), 0.075) h);
    --primary-950: oklch(from var(--primary) 0.22 min(calc(c * 0.55), 0.053) h);
    --secondary-50: oklch(from var(--secondary) 0.975 min(calc(c * 0.12), 0.013) h);
    --secondary-100: oklch(from var(--secondary) 0.95 min(calc(c * 0.22), 0.027) h);
    --secondary-200: oklch(from var(--secondary) 0.9 min(calc(c * 0.42), 0.055) h);
    --secondary-300: oklch(from var(--secondary) 0.83 min(calc(c * 0.66), 0.097) h);
    --secondary-400: var(--secondary);
    --secondary-500: oklch(from var(--secondary) 0.65 min(calc(c * 1), 0.217) h);
    --secondary-600: oklch(from var(--secondary) 0.56 min(calc(c * 1), 0.282) h);
    --secondary-700: oklch(from var(--secondary) 0.47 min(calc(c * 0.92), 0.253) h);
    --secondary-800: oklch(from var(--secondary) 0.39 min(calc(c * 0.8), 0.21) h);
    --secondary-900: oklch(from var(--secondary) 0.31 min(calc(c * 0.68), 0.167) h);
    --secondary-950: oklch(from var(--secondary) 0.22 min(calc(c * 0.55), 0.118) h);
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
  --font-display: "Anton", system-ui, sans-serif;
  --font-body: "Archivo", system-ui, sans-serif;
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
  --text-hero: clamp(3.5rem, 10vw, 9rem);
}
body { background: var(--bg); color: var(--text); font-family: var(--font-body); font-size: var(--text-base); -webkit-font-smoothing: antialiased; }
h1, .display { font-family: var(--font-display); font-size: clamp(3.5rem, 10vw, 9rem); font-weight: 400; line-height: 0.95; letter-spacing: 0.01em; text-transform: uppercase; text-wrap: balance; font-synthesis: none; }
h2 { font-family: var(--font-display); font-size: clamp(2.5rem, 6vw, 6rem); font-weight: 400; line-height: 1; letter-spacing: 0.01em; text-transform: uppercase; text-wrap: balance; font-synthesis: none; }
body { font-size: 16px; font-weight: 400; line-height: 1.6; }
h1 em, h1 i, h2 em, h2 i { font-style: normal; } /* no single-word italic emphasis — see Type system */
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
- **Text on a filled shade** (bands, chips, buttons; body text needs 4.5:1): primary 50–500 → --text (≥5.7:1); 600 → large type only (best 4.4:1); 700–950 → white (≥6.6:1). Secondary 50–500 → --text (≥5.2:1); 600–950 → white (≥4.9:1).
- Two brand colours, each with 11 shades: --primary = #D0F84F (sits on primary-200); --secondary = #BA98FE (sits on secondary-400). Greys come from `--neutral-*`.
- Use shades by step: `--primary-500`, `--primary-100` for a tinted panel, `--neutral-200` for rules. Semantic tokens (--bg, --text, --accent…) already point at the right steps.
- To re-theme, change only `--primary` / `--secondary`: all shades and tokens follow. If the new colour is much lighter or darker, re-run the palette so text contrast stays checked.
- Never add colours outside these scales.
- --primary #D0F84F is too light for text on the light background: use it as a colour BLOCK (section fill, sticker, highlighter) with --text on top, and use --accent-ink (#516402) for accent-coloured text.
- Colour system "No hue — photos carry colour": no accent hue — ink and paper only. --primary (#D0F84F) moves to --highlight (focus rings, one tiny detail at most).
- --border is the ink (Neo-Brutalist Pop draws in ink outlines, not pale hairlines).

### Colour system — No hue — photos carry colour
Accent share of the page: **0-1%** (measured on Lumark, Miller Property, Matter, Modévo).
- Palette is ink + paper (+1 close surface). --accent = --text; buttons are solid ink.
- Colour comes only from photography/illustration.
- Muted text = ink at 55-65% alpha.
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

## Nav — A side panel of numbered chapters (`side-panel-chapters`, The menu as a moment)
Why: made for this kind of business; matches the feel (bold, lively, editorial). Menu opens a panel from the right (about 40% of the screen) with the site's chapters numbered large, then the plain links, the language switch and the socials; the bar keeps the logo, a ticket or join button, the language and Menu.
- **Bar (sticky):** 72–80px; logo left; the action (Tickets, Join, Donate), a language switch (EN / اردو) and Menu right.
- **This brief adds:** search; the phone number as a tel: link and a 'Book a class' button; today's hours in words ('Open until 11pm'); a one-line announcement strip (dismissible, never auto-rotating).
- **Phone (drawer):** closed: Logo left; the action and Menu right; the language switch moves into the panel. Open: Close → numbered chapters at 32px → plain links → language switch as two 44px buttons → socials and the action full width. The language switch as two tiny letters in the phone bar; move it into the panel as full words.
- **Every header:** skip link first; <header><nav aria-label="Main">, aria-current="page" marked by more than colour; menu = <button aria-expanded aria-controls> that turns into Close in place; overlays trap focus, close on Esc, return focus, lock scroll; dropdowns open on click/Enter, never hover-only; 44px targets; the main action stays in the phone bar; scroll-padding-top = bar height.
Full recipe: `get_nav_catalog({ id: "side-panel-chapters" })`. Others: `utility-strip`, `ruled-classic`.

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

Other heroes that fit (switch with `hero: "<id>"`): **Name behind the person** (`wordmark-subject-front`, Subject in front of the wordmark) · **Condensed words on a grid** (`poster-condensed-grid`, Type wraps the subject). Browse all 29 in the Hero Lab or with `get_hero_catalog`.
- **Proof numbers:** the brief gives no reviews: the rating the hero prints is a labelled placeholder ('Rating to come', with `data-replace`), never a number, or one real fact from the brief instead.

## Page composition (landing page, Fitness / gym / studio / trainer / fitness app)
- Grid: **Full-bleed stripes** — Horizontal bands full width, each with own inner grid and colour.
- Rhythm: **Colour chapters** — Each section a different full-bleed background, 3 colours max.

1. **nav — A side panel of numbered chapters (The menu as a moment)** (`side-panel-chapters`)
   Built from the **Nav** block (above the hero).
2. **hero — Faces over the proof band (Peek over the band)** (`peek-over-stat-band`)
   Full recipe in the **Hero** block below.
   **Must include for this niche:** hero with action CTA (book first class / start free trial / join now)
3. **process — Giant numeral slider (Numbers lead)** (`giant-numeral-slider`)
   Built from the **How it works** block below.
   **Must include for this niche:** class or program types; schedule / booking entry
4. **team — Team grouped by role (Credentials first)** (`care-team-by-role`)
   Built from the **Team** block below.
   **Must include for this niche:** instructors or trainers
5. **features — Tabs over a photo (One visual, a list that switches it)** (`tabbed-photo-panel`)
   Built from the **Features** block below.
6. **testimonials — Photo with a quote strip (One voice, big)** (`photo-strip-quote`)
   Built from the **Testimonials** block below.
   **Must include for this niche:** testimonials or community stat
7. **pricing — Packages as photos (Packages you can picture)** (`photo-packages`)
   Built from the **Pricing** block below.
   **Must include for this niche:** pricing or membership tiers (or a clear link)
8. **faq — Questions as a chat (Answered by people)** (`chat-bubbles`)
   Built from the **FAQ** block below.
   **Must include for this niche:** FAQ for first-timers (what to wear, injuries)
9. **contact-booking — WhatsApp first (Chat first)** (`whatsapp-first`)
   Built from the **Contact** block below.
   **Must include for this niche:** location finder / studio list
10. **footer — Name band with a person in it (The name as the floor)** (`name-band-subject`)
   Built from the **Footer** block below.

**Section code (build from it).** Each of these sections has working HTML/CSS in the TasteKit lab, desktop and phone. Fetch it before building the section and keep its composition, with this spec's tokens and the client's content: `get_section_code({ ids: "side-panel-chapters,peek-over-stat-band,giant-numeral-slider,care-team-by-role" })`, `get_section_code({ ids: "tabbed-photo-panel,photo-strip-quote,photo-packages,chat-bubbles" })`, `get_section_code({ ids: "whatsapp-first,name-band-subject" })` (engine: `code side-panel-chapters,peek-over-stat-band,giant-numeral-slider,care-team-by-role,tabbed-photo-panel,photo-strip-quote,photo-packages,chat-bubbles,whatsapp-first,name-band-subject`).

Left out: **stats** (the hero's number row (`peek-over-stat-band`) already shows the brief's figures; a stats section would say them twice. Add it back with figures the hero doesn't show).

Each section uses a DIFFERENT pattern on purpose. Don't swap them back to the generic version (centered hero + two buttons, 3 icon cards, testimonial cards, 3 boxed pricing cards with a glowing middle one). Leave out sections the brand has no real content for.
**Anti-template:** Do NOT default to a grid of 3 or 6 identical icon+title+text feature cards. Show features as product moments.

## Features — Tabs over a photo (`tabbed-photo-panel`, One visual, a list that switches it)
Why: made for this kind of business; matches the feel (moody, elegant, calm). A dark full-bleed photo with a two-line headline at the top left, and two or three large tabs at the bottom; the open tab grows into a white card with a paragraph and a button while the others stay as glass labels.
- **Each feature:** Closed tab: the name in 32px. Open tab: the name, a 3-line paragraph, and one button in the card. **Holds** 2–3. **Assets:** Real photos (hot-link free ones per the Imagery plan if the user has none).
- **Phone (accordion):** 1) headline over the top of the photo 2) the photo, cropped 4:5 3) each tab as a stacked card under the photo; the open one shows its paragraph and button. All: nothing pins or depends on hover; the head and first feature on the first screen; 6+ items swipe (84% cards, scroll-snap, a count) or show 4 + 'Show all'; 48px tab/accordion rows with the visual under the open one; crop UI to the proof, 12px+ inside; numbers fit 320px; photos get a phone crop; bento spans reset to full width.
Full recipe (layers, grid, type, wireframe, phone plan): `get_features_catalog({ id: "tabbed-photo-panel" })`. Others: `proof-bars`, `bento-photo-mosaic`.

## How it works — Giant numeral slider (`giant-numeral-slider`, Numbers lead)
Why: made for this kind of business; matches the feel (cinematic, bold, premium). One step at a time over a full-width photo of that moment: a huge numeral cropped by the edge, the step name large beside it, a sentence of detail, and arrows with a counter to move on.
- **Each step:** Photo of that moment (the consultation, the scan, the fitting), the numeral, the step name at 48–56px, 1–2 lines of what happens, how long ('45 minutes'). 3–5 steps, each something that happens with who does it and how long (never "Discover / Design / Deliver"); the total time in the head. **Needs:** a real photo of each step happening.
- **Phone (swipe-row):** 1) label 2) the steps as a swipe row of 4:5 photo cards 3) count and arrows. A 300px numeral on a phone is the only thing on screen; shrink it and put the words under the photo.
Full recipe and phone rules: `get_process_catalog({ id: "giant-numeral-slider" })`. Others: `week-gantt`, `photo-columns`.

## Testimonials — Photo with a quote strip (`photo-strip-quote`, One voice, big)
Why: made for this kind of business. A full-bleed photo of the customer where it happened (at the table, on the site, in the field) with one quote set on a solid strip along its bottom edge, like a documentary still with its subtitle.
- **Each testimonial:** One or two sentences on the strip in the body face at 24–28px, then the name, what they do and where, in small caps or mono. **Holds** 1–2, short quotes. **Needs:** photos of the customer where it happened; real quotes with names.
- **Sample content:** no quotes: write 2 believable samples. Each one carries a visible "Sample" label and `data-replace`; never present a sample as a real customer.
- **Phone (single):** 1) the photo, re-cropped 4:5 on the person 2) the strip, now under the photo (full width) 3) the name line. All: head + one whole testimonial on the first screen; quotes 16–18px; nothing rotates (swipe rows with scroll-snap, a peek, a count and buttons); pickers become a 44px swipe row right above the quote; walls show 4–6 then 'Show more'; names stay with their quote, portraits cropped on the face; video = poster + 48px play + text quote; scores keep source and count; nothing depends on hover.
Full recipe (layers, grid, type, wireframe, phone plan): `get_testimonials_catalog({ id: "photo-strip-quote" })`. Others: `before-after-readouts`, `video-wall`.

## Team — Team grouped by role (`care-team-by-role`, Credentials first)
Why: made for this kind of business; the credentials are the reason to trust them. Staff grouped as the visitor meets them (Trainers, Coaches, Front desk), each group a labelled row of small faces with name and one credential line.
- **Honest:** real names, roles, credentials; never stock or AI faces. No photos given: initials or words, not faces. **Needs:** the real certifications.
- **Phone (open-stack):** head → each group: label, then people as rows of face + name + credential → a 48px 'Book a class' button after the last group.
Full recipe: `get_team_catalog({ id: "care-team-by-role" })`. Others: `hover-name-list`, `initials-monograms`.

## Pricing — Packages as photos (`photo-packages`, Packages you can picture)
Why: made for this kind of business; the brief points at it. Each package is a tall photo of what you actually get (the session, the room, the day), with its name and price over the lower part and what's included right under the photo.
- **Each price:** Photo of that package's moment, its name at 28–32px and price over the photo, then 4–5 included lines and the hours, then a text button ('Book the full day'). Real numbers with currency and period; say what's included and what isn't; at most one pick, with the reason; the button names the plan. **Needs:** the real prices, with currency, period and what's included; a real photo of each package's moment.
- **Phone (swipe-row):** 1) head 2) the packages as a swipe row of 4:5 photo cards, the pick first 3) count 4) the line on what every package includes. Prices over busy photos lose contrast; keep the gradient and test each photo.
Full recipe and phone rules: `get_pricing_catalog({ id: "photo-packages" })`. Others: `one-price`, `pass-ladder`.

## FAQ — Questions as a chat (`chat-bubbles`, Answered by people)
Why: made for this kind of business; a named person can stand behind the answers. The FAQ is a conversation: the visitor's question in a bubble on the right, the answer from a named person on the left, with their face; more questions are reply chips at the bottom.
- **Answers:** Written as a person talks: short, warm, first person, still answer-first ('Yes! Bring…'). Real questions only, answer first. Each a <button aria-expanded> in a heading (Enter/Space, never hover), answers kept in the HTML; FAQPage JSON-LD only for questions shown. **Needs:** a named person (face, role, credential) who answers; no real questions, no section.
- **Phone (thread):** 1) who answers (face, name, time to reply) 2) the thread 3) chips for more questions 4) WhatsApp button. Tapping a chip must add its Q and A to the thread without jumping the page to the top.
Full recipe: `get_faq_catalog({ id: "chat-bubbles" })`. Others: `photo-cards`, `pricing-objections`.

## Contact — WhatsApp first (`whatsapp-first`, Chat first)
Why: made for this kind of business. One big 'Chat on WhatsApp' button with the message already written, the number written out, who replies and when, a QR code for desktop and calling as the second way.
- **Channels:** only phone, WhatsApp, address, hours, booking calendar; invent none. Promise: "We reply within [fill in]".
- **Phone (tap-buttons):** head and who replies → full-width WhatsApp button, the prefilled message under it → the number in text; 44px+ taps.
Full recipe: `get_contact_catalog({ id: "whatsapp-first" })`. Others: `slot-picker`, `viewing-slots`.

## Footer — Name band with a person in it (`name-band-subject`, The name as the floor)
Why: made for this kind of business; matches the feel (playful, friendly, warm). The footer card holds the newsletter, links and contact on top; underneath, a brand-colour band carries the name in giant white letters, and a cut-out person stands inside it, in front of most letters and behind one. **Its closing band is the page's last call to action, so there is no separate CTA section above it.**
- **Closing band:** The newsletter as a pill input with the button inside, top left, with a three-line promise and two trust badges (Licensed, Safe & secure) under it.
- **Links:** One group of 5 links and a Get in touch group (address on two lines, phone, email); bottom row: credit, own channels, copyright. **Bottom row:** Credit left, own channels centred, copyright right.
- **Colour:** The band is the brand colour at full strength; the name is white; the person's clothes should not match the band. **Assets:** A cut-out person or product (transparent PNG/WebP). Ask the user for one or cut one with a background remover; without it, pick another footer.
- **Phone (name-fit):** 1) newsletter + promise + badges 2) links group 3) Get in touch 4) the band: name at 23vw on one line (or split onto two lines), person centred in front 5) own channels 6) credit and copyright on two lines. Email input 16px; the button inside the pill becomes a 48px full-width button under it. All footers: closing line + one full-width 48px button before the links; 44px tap rows; 3+ link groups fold into accordions (contact never folds); tel:/mailto:/map links at 16px+; 16px newsletter input; big names fit 320px; scenes get a phone crop; safe-area padding at the bottom.
Read the full recipe before building (layers, type, extras, wireframe, phone plan): `get_footer_catalog({ id: "name-band-subject" })`. Others: `visit-map-hours`, `quiet-email-headline`.
- **For this brief:** No email in the brief: wherever this footer shows the email, set `[REPLACE] hello@your-domain` (plain text with `data-replace`, not a mailto: link until the client gives the real address); never invent one. No social accounts in the brief: 'own channels' are the ones it names (WhatsApp, phone, email) or nothing; never icons for accounts that may not exist.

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

#### Stacked sticky sections (`stacked-sticky-sections`) → the **process** section (built with the *Giant numeral slider (Numbers lead)* pattern)
Each step or feature is a full-screen panel that slides up over the previous one like a deck of cards. Pure CSS (position: sticky), so it is light and never fights the scroll.
Code: fetch `stacked-sticky-sections` with `get_motion_recipes` (listed in the fetch line below).
Knobs: 3–5 panels. Alternate `--bg` / `--surface` (or one `--primary-100` panel) so each new panel reads as a new card. · Each panel's content must fit one screen; taller panels automatically scroll normally.
Mobile: Works on phones; panels taller than the screen fall back to normal scrolling.
Reduced motion: Panels sit one after another with no sticking.

Use exactly these patterns (3; each one's reduced-motion plan and "don't use for" come with its code):
- **Character cascade (hero only)** (`char-cascade`, expressive, gsap@3.15.1) · measured: duration_ms 700 · easing power3.out ~ cubic-bezier(.215,.61,.355,1) · distance yPercent 110 + rotate 8deg inside char mask · stagger_ms 22
- **CSS marquee that respects the user** (`marquee-css`, subtle) · measured: duration_ms 30000 · easing linear · distance -50% of a duplicated track · speed ~40-60px/s
- **Button fill sweeps in from the bottom** (`button-fill-sweep`, subtle) · measured: duration_ms 500 · easing cubic-bezier(.35,0,0,1) · distance scaleY 0 -> 1 from bottom; origin flips to top on leave

#### Direction signature: Physical press button (`press-button`, subtle)
Primary buttons in playful or brutalist directions.
Code: fetch `press-button` with `get_motion_recipes` (listed in the fetch line below).

**Get the code before you build:** call `get_motion_recipes` with `ids: ["stacked-sticky-sections", "char-cascade", "marquee-css", "button-fill-sweep", "press-button"]` (engine: `recipes stacked-sticky-sections char-cascade marquee-css button-fill-sweep press-button`). Use it as-is; tune only the knobs it names.

Motion never-do (habits that read as AI-generated; the full list comes with that call): the system rules above, and
- Numbers that count up from 0 on every stat - pros keep the real value in the HTML, use tabular-nums, and either do not animate or ease from ~80%.
- Floating gradient blobs (purple/blue) drifting behind the hero - no measured award site in this sweep used them; ambient motion there is static grain (Lemaire) or one slow linear shine (Mercury).
- Bouncy/elastic easing on menus, modals and data - overshoot is reserved for playful objects; menus use 120-300ms no-overshoot curves (Linear, Mercury).

## Imagery — 16 images (budget 4–16)
Measured on real homepages — care: real, named people; outcomes, steps and the CTA stay image-free. Strong pages leave 30–50% of sections with no photo; raised to 16 because the chosen recipes need that many (pick photo-free recipes to stay leaner). More is not better: an image in every card is the AI-template look.
The chosen recipes are built on 16 of these (hero 5, process 4, features 3, pricing 3, footer 1): plan for all of them, or give a whole row its own fallback (drawn thumbs, the hero's "Without the asset" plan, the placeholder frame); never half a row.

| Section | Images | What the photo shows | Search query | Aspect |
|---|---|---|---|---|
| hero | 5 | 5 cut-out subjects: the product, dish or object itself (or the person the page is about) on a transparent background, same light (without cut-outs, the Hero block's "Without the asset" plan) | `fitness cut-out subjects product dish` | 16:9 on desktop, 4:5 crop on phones |
| process | 4 | Full-bleed, high-contrast action photography with motion or room-light colour cast (Barry's red room, Orangetheory orange) | `fitness full-bleed high-contrast action motion` | 4:3 |
| features | 3 | Real members of varied body types and ages, not only fitness models | `fitness members varied body types` | 4:3 real product or place moments, not stock concepts |
| pricing | 3 | as process | as process | 4:3, one per package, same light |
| footer | 1 | a calm, wide photo of the place or its surroundings (the band the footer's text sits on) | `fitness calm wide place its` | wide (21:9 on desktop, 4:5 crop on phones), calm area where the text sits |

No photos in: team, testimonials, contact-booking, faq. Carry those with type, colour and the graphic language below.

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
- **No photos from the client (none in the brief):** free photos can't show THIS business. In hero, process, pricing, footer, use honest stand-ins (the material, the city, the street, captioned as stand-ins; items and cases labelled "Sample"; a named city, area or landmark: Wikimedia Commons, with author and licence credited) or the placeholder frame with its `data-replace` label, or the row's own fallback; never a stock interior, team, project or item passed off as theirs.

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

### Accent motif: Halftone (`halftone`)
Shapes or photo areas rendered as dots of varying size, like newsprint. One ink on a pale tint.
- Where: One accent area: behind a cut-out, a section corner, empty image slots.
- How much: One halftone area per screen.
- Don't: Halftone on every photo plus comic speech bubbles.
```css
.halftone { background: radial-gradient(circle, var(--primary-700) 34%, transparent 36%) 0 0 / 7px 7px;
  -webkit-mask-image: linear-gradient(135deg, #000 10%, transparent 75%); mask-image: linear-gradient(135deg, #000 10%, transparent 75%); }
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
Whole page (under every section); static. Why: a quiet surface most pages read best on.
- **Text:** --text, no scrim, 4.5:1. **Phone:** the same grain at 7%.
- **Opaque sections** (the sticky stack needs opaque sections): a fixed layer behind them never shows; paint it on each light section instead (a first-child layer over its own --bg), never on ink bands, cards or photos.
Code: `get_background_catalog({ id: "paper-grain" })`. Or: `contour-lines`.

Direction notes on imagery:
- Cut-out photos with outlines, hand-drawn doodles, chunky custom illustrations.
- Never stock photos of people smiling at laptops.

## Copy
Measured on 43 real homepages vs AI-generated pages: AI copy gives itself away by its SHAPE, not its words.

Use the user's real content first:
> Ironline Strength & Conditioning (no logo yet, a wordmark is fine). A strength and conditioning gym in Karachi: barbell training, coached small groups and conditioning, for adults of every level. Women-only hours every day. Address: 2nd floor, Plot 31-C, Khayaban-e-Ittehad, DHA Phase 7, Karachi. Parking in the building. Hours: Monday to Saturday 6 am to 11 pm; Sunday 9 am to 2 pm; women-only hours 10 am to 1 pm daily. Memberships (monthly, no joining fee): Open Gym Rs 12,000 (use the floor any time we are open); Coached Group Rs 18,000 (3 coached small-group sessions a week, 6 people max, plus open gym); 1:1 Coaching Rs 35,000 (8 private sessions a month plus open gym). Pay 3 months up front and get 10% off. First visit: a free first session with a coach (movement check and a lift plan), book it on WhatsApp. WhatsApp: +92 300 8291 664. Instagram: @ironline.khi. Coaches: Usman Tariq (head coach, ex-national level weightlifter) and Mahnoor Shah (strength coach, runs the women-only hours). Equipment: 8 squat racks, 2 lifting platforms, a 25 m turf lane for sleds, rowers and assault bikes. Member quotes: "I had never touched a barbell. Four months in, I deadlifted 100 kg." (Saad); "The women-only hours made me finally start. Mahnoor is the best coach I have had." (Areeba). Photos: gym floor https://images.unsplash.com/photo-1540497077202-7c8a3999166f ; dumbbell rack https://images.unsplash.com/photo-1534438327276-14e5300c3a48 ; squat with a barbell close https://images.unsplash.com/photo-1517836357463-d25dfeac3438 ; member with a barbell black and white https://images.unsplash.com/photo-1574680096145-d05b474e2155 ; battle ropes https://images.unsplash.com/photo-1599058917212-d750089bc07e ; cable row https://images.unsplash.com/photo-1597452485669-2c7bb5fef90d ; picking up a dumbbell https://images.unsplash.com/photo-1583454110551-21f2fa2afe61 ; the floor at night https://images.unsplash.com/photo-1593079831268-3381b0db4a77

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
- **Fitness / gym / studio / trainer / fitness app voice:** motivating, direct, inclusive-but-intense, imperative. Short imperative headline plus a reassurance line for beginners ('go at your pace'); CTA verbs tied to first action ('book your first class', 'start free trial'); Community numbers as proof ('8+ million strong' style).

### Patterns to use (real sites)
- **hero-tiny-concrete-goal** — Hero names a small, concrete first outcome with numbers instead of an abstract promise. Template: `{Verb} {first concrete result} {in/for/with number+unit}` _(seen on Gumroad, Monzo, Barry's)_
- **stat-headline-with-unit-and-time** — A number used as a headline always carries its unit and a time frame or scope. Template: `{exact number}{unit} {past-tense verb} {time frame or scope}` _(seen on Stripe, PostHog, Mercury)_
- **cta-self-identify** — Instead of one generic CTA, the visitor picks who they are or their unit (age, role, location) - the copy segments the audience without 'Whether you're A or B'. Template: `I'm a {role} | {age band} | {location, state} | For {audience}` _(seen on Brilliant, Lovevery, AutoCamp)_
- **let-sentences-run-long** — Real body copy keeps about one sentence in nine at 20+ words (median 11% of sentences) and mixes in 1-6 word lines; the AI sample has about half as many long sentences (6.5%). Template: `One explanatory sentence of 20-30 words per section that lists the real parts (who, where, how many), then a short follow-up.` _(seen on Basecamp, Monmouth Coffee, AutoCamp)_

### Structural tells — never write these
- **'For people who...' audience framing** ("People who finally kept going") · **Insider-phrase section heads** ("Before you order") · **Short fragment with full stop** ("Money that grows clean.") · **Mirrored pair / antithesis headline** ("Save the change. Keep the plan.") · **', not X' antithesis** · **Stacked fragment headline** ("Save the change. Keep the plan.") · **Rhetorical question headline** ("What could you have by next year?") · **'Questions, answered' comma headline** ("Questions, answered") · **Cute self-aware closer** ("Okay, that's enough scrolling.") · **'Your X, your Y, or your Z' comic triad** · **Aphoristic 'future self' line** ("You won't miss it.").
- Each one's real example and fix: `get_copy_guide` with this brief's `product` and `vibe` (engine: `copy --product … --vibe …`).
- Also keep out: buzzwords (unlock, elevate, seamless…), "Whether you're A or B", "Meet X", "Trusted by thousands", "From X to Y" taglines, exclamation marks in heads.
- Fitness / gym / studio / trainer / fitness app clichés: No pain no gain cliches; Body-shaming before/after language; Vague 'transform your life' without specifics

The lint (audit_ui) counts these tells: 3 or more distinct ones on a page reads as AI (2% of real homepages reach 3).

Direction notes on copy:
- Casual, punchy, a little cheeky. Short lines.
- Talk like a person, not a press release.

## Never do (this direction)
- Soft blurry shadows
- Gradients
- Thin 1px grey borders
- Corporate blue

## Never do (Fitness / gym / studio / trainer / fitness app clichés)
- Black background with neon-green 'BE STRONGER' and a shirtless model
- Skewed italic Impact headline
- Three feature cards 'Train. Track. Transform.'
- Generic 'Join 10,000+ members' with no source
- Countdown timers on joining fees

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
1. Run `audit_ui` with your code and `directionId: "neo-brutalist"`, `fonts: ["Anton","Archivo","DM Mono"]`. Fix every error and warning.
2. Check it at 375px, 768px, 1024px and 1440px: nothing overflows sideways, tap targets are 44px+, the primary CTA is reachable on mobile.
3. Tell the user which direction you used and what you'd tweak next.
