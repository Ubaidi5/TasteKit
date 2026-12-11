# TasteKit engine answer — qanoon

**Brief:** Qanoon & Co, a law firm in Islamabad for family, property and corporate law, four partners, free first consultation, book a call

**Command:** `node tastekit-mcp/dist/cli.js decide "Qanoon & Co, a law firm in Islamabad for family, property and corporate law, four partners, free first consultation, book a call"` (variant 0, engine round two, main ceaa9d2)

---

## What TasteKit decided
Niche: **Law firms, consultancies, accountants & finance advisors** (research playbook applied; wrong? pass `niche` with the right id).

| Layer | Decision | Why |
|---|---|---|
| vibe | serious, calm, precise | one of the feels that work for law firms, consultancies, accountants & finance advisors sites, chosen for this brand (re-roll for another) |
| audience | Visitors judge credibility in seconds: who are the people, what are the credentials, who else trusts them, and how do I make contact without commitment. | from the niche research |
| goal | Book a free consultation | what converts in this niche: Visible phone number and one low-commitment CTA (free consultation / talk to our team) |
| pageType | Landing page | fits what this kind of business needs |
| motion | subtle | trust comes from calm here; one signature moment is still allowed if you ask |
| theme | you decide | the direction's own default |
| style | none | most brands read best without a visual effect |
| direction | Swiss Editorial (swiss-editorial) | proven in this niche (law-consulting); matches the feel you asked for: serious |

Don't ask the user to confirm these before building: build, then show the page and this table. They can change any line in one sentence ("darker", "less motion", "more playful") or ask for another take (`variant: 1, 2…`). The runner-up direction is **Monochrome Ink** (`monochrome-ink`).

---

# Design spec — Swiss Editorial × Law firms, consultancies, accountants & finance advisors
> Grid-strict, typographic, confident. The type is the design.
> Feeling to aim for: A printed design annual or a Swiss poster translated to the web.
> Design DNA #1hwylnk: fonts, colour mood and section patterns were chosen for THIS brand (seeded by product + brand), so another law firms, consultancies, accountants & finance advisors gets a different combination. Pass `variant: 1, 2…` to re-roll.

## Niche: Law firms, consultancies, accountants & finance advisors
Visitors judge credibility in seconds: who are the people, what are the credentials, who else trusts them, and how do I make contact without commitment. Big firms are judged on insight/thought-leadership and people search; SME and online-service brands on clear pricing, free consultation and client logos.
- Must have: clear statement of who you help and what for, practice areas / services, named lawyers/advisors with credentials and photos, proof (client logos, rankings, case results, regulation numbers), contact / free consultation CTA with phone, insights / thought leadership, regulatory disclaimer (not legal advice, SRA/bar number, not a CPA firm)
- Niche components: people/lawyer search with filters (sector, location, language); practice-area mega-menu; attorney profile card (photo, bar admissions, languages, direct phone); consultation request form (name, matter type, brief description, consent); calendar scheduler for free call; fee/pricing tier table
- What converts: Visible phone number and one low-commitment CTA (free consultation / talk to our team); Logos and named rankings above the fold; Named people with credentials; Case studies with real metrics
- **Caution:** No phone number in the brief: where this playbook says "with phone" or a recipe adds a `tel:` link, use the booking or contact action instead and ask the client for a number. Never invent one.
- **Caution:** Advertising rules: lawyers' advertising is regulated (in Pakistan the bar councils' canons of professional conduct restrict advocates' advertising and soliciting; elsewhere bar and solicitor regulators limit testimonials and past-result claims). Treat client quotes and case results as samples for the firm to clear, add "Past results do not guarantee future outcomes", and keep "General information, not legal advice" near the footer.

Build ONLY from this spec. When something isn't covered, decide in the spirit of the direction, not from habit.

## Brief
- **Product:** Qanoon & Co, a law firm in Islamabad for family, property and corporate law, four partners, free first consultation, book a call
- **Audience:** Visitors judge credibility in seconds: who are the people, what are the credentials, who else trusts them, and how do I make contact without commitment.
- **Goal:** Book a free consultation
- **Feel:** serious, calm, precise
- **Theme:** light · **Motion:** subtle · **Stack:** single HTML file

## Typography
- Display: **Host Grotesk** (headlines; neo-grotesk, google, OFL) — Fresh Inter/Manrope alternative with tighter, more confident shapes.
- Body: **Sentient** (text & UI; transitional (contemporary), fontshare, ITF FFL) — Seen on maven.com. Readable 18px body; italic is lovely.
- Accent: **Geist Mono** (labels / numerals; mono, google, OFL) — Seen on vercel.com, nothing.tech, every.to, raycast.com. Fine for code/labels but reads as Vercel-stack.
- Why this pair: crisp grotesk headlines + contemporary serif for long-form/feature copy and quotes
- Setting: display weight 400, tracking -0.035em, case none · body 17px / 1.55 · labels: Geist Mono 12px uppercase 0.06em
- Type scale: major-third (ratio 1.25) — Calm marketing sites, healthcare, professional services, wellness
- Load:
  `<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=Host+Grotesk:ital,wght@0,400;1,400&family=Geist+Mono:ital,wght@0,400;0,500;1,400;1,500&display=swap" rel="stylesheet">`
  `<link href="https://api.fontshare.com/v2/css?f[]=sentient@400,500&display=swap" rel="stylesheet"> <!-- Sentient (Fontshare) -->`
- **Weights loaded:** Host Grotesk 400 · Sentient 400/500 · Geist Mono 400/500. Any other weight named below means the nearest of these (no faux bold).

### Type system — Full-sentence statement
Measured from real templates: Agencieos, Koombi, Homvix, Statute, Techio. Its exact CSS is in the Tokens block below — use it as-is.
- h1: clamp(2.25rem, 4.6vw, 4.5rem), weight 400, line-height 1.08, tracking -0.035em
- h2: clamp(1.75rem, 3vw, 2.5rem), weight 400, tracking -0.02em · body 17px / 1.55, weight 400
- Scale: Headline is a paragraph-length sentence at 3-4.5vw; ratio to body ~4x.
- **Headline copy:** Hero = ONE complete sentence of 9-22 words that says what this is and for whom, ending with a full stop. Section heads may also be full sentences (10-14 words).
- Never break the sentence into a slogan.
- Max-width ~18-22ch per line so it sets as 3-4 lines.
- Pair with a large (20-24px) intro paragraph rather than a tiny subline.
- **Size owners:** hero h1 → the Hero block's size (clamp(2.8rem, 6vw, 5.5rem)); every other heading → this system.

### Section labels — Numbered sections
01 — / (01) / 001 in body font 14-20px, tabular nums, muted; the section name follows in normal case. (Instead of letter-spaced tiny-caps eyebrows.)

### Emphasis — Second line / clause in muted ink
Whole second line or second sentence in --muted (or --accent), same font, same weight. Never a single word inside a line.
The ONLY emphasis device in section headlines (the hero follows its recipe, always line-level). Never italicise, recolour or swap the font of a single word inside a sentence.

Optional extra signature (once at most): **Oversized index numerals**.
Typography rules:
- Never ship a page whose ONLY families are from the overused list. At least the display face must have overuse 'low' (or 'medium' with a configured variable axis).
- Use at most 2 families plus 1 optional mono/label accent. A single superfamily (e.g. IBM Plex, Red Hat, Mona/Hubot, Bespoke, EB Garamond) counts as one.
- Contrast must be on at least two axes between display and body: classification (serif vs sans), width (condensed/extended vs normal), weight (≥300 units apart) or case. Two similar geometric sans faces together is a failure.
- Display sizes use fluid clamp() and come from the spec's Type system (measured from real templates): either one giant moment (12–18vw wordmark) with modest headings everywhere else, or a strict small modular scale. Never every heading at big-slogan size.
- Tracking scales inversely with size: body 0; 32–64px −0.01 to −0.02em; 64px+ −0.02 to −0.04em (grotesks), −0.01em max for high-contrast serifs (hairlines crowd).
- Direction's type attitude (applied to THESE fonts): Headlines in the display font at weight 400, never bold. Emphasis is a whole line in muted ink — never one italic word inside a headline.

If the user dislikes the fonts, offer these alternatives: Newsreader + Hanken Grotesk · Gloock + Hanken Grotesk (or call get_design_spec with a new `variant`).
- Size curve (median of real sites, for every size you set, including the mobile size of each headline): 24px → 1.25 / 0 · 32px → 1.23 / 0 · 40px → 1.2 / 0 · 56px → 1.1 / -0.01em · 72px → 1.05 / -0.02em · 96px → 1 / -0.018em · 128px → 0.9 / -0.008em (line-height / tracking). Body: 16–18px at 1.5.

## Tokens
```css
:root {
  /* Brand colours: change these and every shade + token follows. */
  --primary: #256056;
  --secondary: #724C1E;
  --neutral-tint: #6A887A;
  /* Shades (fallback values; derived live below where supported) */
  --primary-50: #F2F9F7;
  --primary-100: #E5F2EF;
  --primary-200: #CCE4DF;
  --primary-300: #ABD1C8;
  --primary-400: #84B7AC;
  --primary-500: #629C91;
  --primary-600: #478176;
  --primary-700: #256056;
  --primary-800: #224E46;
  --primary-900: #133731;
  --primary-950: #04201B;
  --secondary-50: #FBF6F0;
  --secondary-100: #F7EDE2;
  --secondary-200: #EDDAC7;
  --secondary-300: #DFC2A3;
  --secondary-400: #C9A37B;
  --secondary-500: #B08659;
  --secondary-600: #936B3E;
  --secondary-700: #724C1E;
  --secondary-800: #5B3E1C;
  --secondary-900: #422B0E;
  --secondary-950: #281602;
  --neutral-50: #F7FBF9;
  --neutral-100: #EEF4F1;
  --neutral-200: #D7DEDB;
  --neutral-300: #C1CAC5;
  --neutral-400: #9BA4A0;
  --neutral-500: #737D78;
  --neutral-600: #56605C;
  --neutral-700: #3E4843;
  --neutral-800: #252D2A;
  --neutral-900: #131916;
  --neutral-950: #080C0A;
  /* Semantic tokens: always style with these or with the shades, never raw hex */
  --bg: var(--neutral-100);
  --surface: var(--neutral-50);
  --text: var(--neutral-900);
  --muted: var(--neutral-600);
  --border: var(--neutral-200);
  --accent: var(--neutral-900);
  --accent-text: var(--neutral-100);
  --highlight: var(--primary-700);
  --accent-ink: var(--neutral-900);
}
@supports (color: oklch(from red l c h)) {
  :root {
    --primary-50: oklch(from var(--primary) 0.975 min(calc(c * 0.12), 0.034) h);
    --primary-100: oklch(from var(--primary) 0.95 min(calc(c * 0.22), 0.071) h);
    --primary-200: oklch(from var(--primary) 0.9 min(calc(c * 0.42), 0.155) h);
    --primary-300: oklch(from var(--primary) 0.83 min(calc(c * 0.66), 0.15) h);
    --primary-400: oklch(from var(--primary) 0.74 min(calc(c * 0.88), 0.133) h);
    --primary-500: oklch(from var(--primary) 0.65 min(calc(c * 1), 0.117) h);
    --primary-600: oklch(from var(--primary) 0.56 min(calc(c * 1), 0.101) h);
    --primary-700: var(--primary);
    --primary-800: oklch(from var(--primary) 0.39 min(calc(c * 0.8), 0.07) h);
    --primary-900: oklch(from var(--primary) 0.31 min(calc(c * 0.68), 0.056) h);
    --primary-950: oklch(from var(--primary) 0.22 min(calc(c * 0.55), 0.039) h);
    --secondary-50: oklch(from var(--secondary) 0.975 min(calc(c * 0.12), 0.017) h);
    --secondary-100: oklch(from var(--secondary) 0.95 min(calc(c * 0.22), 0.035) h);
    --secondary-200: oklch(from var(--secondary) 0.9 min(calc(c * 0.42), 0.073) h);
    --secondary-300: oklch(from var(--secondary) 0.83 min(calc(c * 0.66), 0.13) h);
    --secondary-400: oklch(from var(--secondary) 0.74 min(calc(c * 0.88), 0.162) h);
    --secondary-500: oklch(from var(--secondary) 0.65 min(calc(c * 1), 0.142) h);
    --secondary-600: oklch(from var(--secondary) 0.56 min(calc(c * 1), 0.122) h);
    --secondary-700: var(--secondary);
    --secondary-800: oklch(from var(--secondary) 0.39 min(calc(c * 0.8), 0.085) h);
    --secondary-900: oklch(from var(--secondary) 0.31 min(calc(c * 0.68), 0.067) h);
    --secondary-950: oklch(from var(--secondary) 0.22 min(calc(c * 0.55), 0.048) h);
    --neutral-50: oklch(from var(--neutral-tint) 0.985 0.0048 h);
    --neutral-100: oklch(from var(--neutral-tint) 0.962 0.0078 h);
    --neutral-200: oklch(from var(--neutral-tint) 0.895 0.0096 h);
    --neutral-300: oklch(from var(--neutral-tint) 0.83 0.0108 h);
    --neutral-400: oklch(from var(--neutral-tint) 0.71 0.012 h);
    --neutral-500: oklch(from var(--neutral-tint) 0.58 0.0132 h);
    --neutral-600: oklch(from var(--neutral-tint) 0.48 0.0144 h);
    --neutral-700: oklch(from var(--neutral-tint) 0.39 0.0144 h);
    --neutral-800: oklch(from var(--neutral-tint) 0.29 0.0132 h);
    --neutral-900: oklch(from var(--neutral-tint) 0.205 0.0108 h);
    --neutral-950: oklch(from var(--neutral-tint) 0.15 0.009 h);
  }
}
:root {
  --font-display: "Host Grotesk", system-ui, sans-serif;
  --font-body: "Sentient", Georgia, serif;
  --font-accent: "Geist Mono", ui-monospace, monospace;
  --font-mono: ui-monospace, monospace;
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
  --space-section: 128px;
  --space-section-sm: 80px;
  --shadow-overlay: 0 12px 32px -12px rgb(0 0 0 / 0.22), 0 2px 6px rgb(0 0 0 / 0.06);
  --ease: cubic-bezier(0.16, 1, 0.3, 1);
  --text-sm: 0.850rem;
  --text-base: 1.063rem;
  --text-lg: 1.328rem;
  --text-xl: 1.660rem;
  --text-2xl: 2.075rem;
  --text-3xl: 2.594rem;
  --text-4xl: 3.242rem;
  --text-hero: clamp(2.25rem, 4.6vw, 4.5rem);
}
body { background: var(--bg); color: var(--text); font-family: var(--font-body); font-size: var(--text-base); -webkit-font-smoothing: antialiased; }
h1, .display { font-family: var(--font-display); font-size: clamp(2.25rem, 4.6vw, 4.5rem); font-weight: 400; line-height: 1.08; letter-spacing: -0.035em; text-wrap: balance; font-synthesis: none; }
h2 { font-family: var(--font-display); font-size: clamp(1.75rem, 3vw, 2.5rem); font-weight: 400; line-height: 1.15; letter-spacing: -0.02em; text-wrap: balance; font-synthesis: none; }
body { font-size: 17px; font-weight: 400; line-height: 1.55; }
h1 em, h1 i, h2 em, h2 i { font-style: normal; } /* no single-word italic emphasis — see Type system */
@media (max-width: 767px) { /* mobile sizes: line-height from the measured size curve */
  h1, .display { line-height: 1.22; letter-spacing: 0; }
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
- **Text on a filled shade** (bands, chips, buttons; body text needs 4.5:1): primary 50–500 → --text (≥5.6:1); 600 → large type only (best 4.4:1); 700–950 → white (≥7.2:1). Secondary 50–500 → --text (≥5.4:1); 600–950 → white (≥4.7:1).
- Two brand colours, each with 11 shades: --primary = #256056 (sits on primary-700); --secondary = #724C1E (sits on secondary-700). Greys come from `--neutral-*`.
- Use shades by step: `--primary-500`, `--primary-100` for a tinted panel, `--neutral-200` for rules. Semantic tokens (--bg, --text, --accent…) already point at the right steps.
- To re-theme, change only `--primary` / `--secondary`: all shades and tokens follow. If the new colour is much lighter or darker, re-run the palette so text contrast stays checked.
- Never add colours outside these scales.
- Colour system "Depth from close tones": no accent hue — ink and paper only. --primary (#256056) moves to --highlight (focus rings, one tiny detail at most).

### Colour system — Depth from close tones
Accent share of the page: **0-1%** (measured on Poster, Gazette, Relinked, Nexon).
- 2-3 neighbouring tones (e.g. #0a0a0a/#191b1f/#2a2c30 or #ededed/#f8f8f8) make panels; no shadows.
- Accent only on hover/focus.
- Muted text = the text colour at 60–80% opacity (or --muted). Separate sections with 1px hairlines / close tones; at most ONE inverted band.

## Shape & components
- Buttons: **square (0px) buttons** · inputs 0px · cards 0px · images 0px (from the direction). Use these four radii and the pill only; no other values.
- Control heights: sm 36px (nav, inline) · md 44px (default) · lg 48px (hero / main CTA) · inputs 48px. Horizontal padding 16/20/24px. One primary button per view; the second action is outline, text link or ghost.
- Spacing: 4px base, steps 4 · 8 · 12 · 16 · 24 · 32 · 48 · 64 · 128px. Section gap 128px (desktop) / 80px (mobile).
- Elevation — **hairline**:
  - Separate surfaces with 1px hairlines (--border) and close background tones, not shadows.
  - Measured: 55% of real sites build depth this way; only 2% shadow ordinary cards.
- Direction notes: radius 0px (sharp). Pills only for tags.; borders 1px solid var(--border) used as rules between sections; shadows none

## Layout
- 12-column grid with visible structure: section labels sit in columns 1-3, content starts at column 4.
- Asymmetry over centering. Left-align almost everything.
- Horizontal hairline rules separate sections, each with a small numbered label (01, 02...).
- Generous vertical rhythm: 160px+ between sections on desktop.

## Nav — Logo left, links right, one button (`ruled-classic`, One bar, done right)
Why: made for this kind of business; matches the feel (clear, calm, trustworthy). The classic bar with the slop taken out: the wordmark left, four or five links and one solid button right, a hairline under it, the current page underlined, and the button still there on phones next to the word Menu.
- **Bar (sticky):** 72–80px tall, content width (the page's container, not edge to edge on wide screens); wordmark in the first columns, links grouped at the right with the button last; sticky, gaining the hairline and a solid background after 8px of scroll.
- **This brief adds:** a 'Book a call' button (a tel: link joins it once the client gives a number).
- **Phone (drawer):** closed: Wordmark left; the primary button (36–40px tall, short label like 'Book') and a 'Menu' button right. Open: close button where Menu was → links as 56px rows with the current one marked → a secondary link (sign in, call) → the primary button full width at the bottom. Squeezing five links and the button into 375px; the button disappears into the menu and the bar is just a logo and a hamburger.
- **Every header:** skip link first; <header><nav aria-label="Main">, aria-current="page" marked by more than colour; menu = <button aria-expanded aria-controls> that turns into Close in place; overlays trap focus, close on Esc, return focus, lock scroll; dropdowns open on click/Enter, never hover-only; 44px targets; the main action stays in the phone bar; scroll-padding-top = bar height.
Full recipe: `get_nav_catalog({ id: "ruled-classic" })`. Others: `slim-autohide`, `scrollspy-index`.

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

Other heroes that fit (switch with `hero: "<id>"`): **Serif in the sky** (`atmosphere-sky-serif`, Atmospheric centred serif) · **Object with a three-zone spread** (`object-three-zone`, Object in an editorial grid). Browse all 29 in the Hero Lab or with `get_hero_catalog`.

## Page composition (landing page, Law firms, consultancies, accountants & finance advisors)
- Grid: **Swiss Editorial's own grid** — 12-column grid with visible structure: section labels sit in columns 1-3, content starts at column 4. The page's one grid rule: every section snaps to it (prose still capped at about 65ch).
- Rhythm: **Numbered chapters** — Every section opens with a numbered marker (01, ( 05 ), [02.01]) and the nav lists the same chapters; each chapter repeats one module so readers learn it.

1. **nav — Logo left, links right, one button (One bar, done right)** (`ruled-classic`)
   Built from the **Nav** block (above the hero).
2. **hero — Flow line through the headline (Connected diagram)** (`diagram-flow-line`)
   One continuous line runs left to right through the headline, passing through 4 step nodes (inputs → product → outputs); the headline sits on the line like a train station. Full recipe in the **Hero** block below.
3. **proof — Accreditation badges in footer zone** (`proof-accreditation-badges`)
   Four monochrome badges 64px high in one row above legal text, each linking to its own page; only real ones that apply to this business in its own country (a bar enrolment, a medical council or charity registration, a regulator licence, a real rating). Never borrowed US charity seals. 375px: 2x2 wrap.
   **Must include for this niche:** proof (client logos, rankings, case results, regulation numbers)
   ```
   [Registration no.][Regulator][Rating body][Membership]
   ```
4. **features — Service index rows (Editorial list)** (`service-index-rows`)
   Built from the **Features** block below.
   **Must include for this niche:** practice areas / services
5. **process — Step table (Where you are now)** (`step-table`)
   Built from the **How it works** block below.
6. **team — Partner profiles in ruled rows (Credentials first)** (`partner-profiles`)
   Built from the **Team** block below.
   **Must include for this niche:** named lawyers/advisors with credentials and photos
7. **case-study — Case study triptych** (`problem-solution-result`)
   Each customer story broken into labelled Problem / Solution / Result with one metric and a named quote; 'Read story' link.
8. **testimonials — Newspaper columns (Set like print)** (`newspaper-columns`)
   Built from the **Testimonials** block below.
9. **story — Chaptered report with parenthesised numbers** (`story-chaptered-report`)
   Each chapter starts with '( 05 )' in 14px mono, 7vw heading, three subheaded findings in 3 cols, followed by a photo grid; chapters repeat the same module so readers learn it. 375px: single column, findings stacked.
   **Must include for this niche:** clear statement of who you help and what for; insights / thought leadership
   ```
   ( 05 )  Challenges
   subheaded findings x3
   photo grid
   ```
10. **gallery — Archive table by year, client and service (The index)** (`archive-table`)
   Built from the **Work** block below.
11. **faq — Numbered questions like an index (One list that opens)** (`numbered-index`)
   Built from the **FAQ** block below.
12. **cta — Same single button repeated** (`cta-repeated-single-button`)
   One high-contrast button repeated at 3-4 points in the page, same label every time, never a secondary. 375px: full width.
   ```
   [ Book a call ] after each section
   ```
13. **contact-booking — Service, day, time (Book a time)** (`slot-picker`)
   Built from the **Contact** block below.
   **Must include for this niche:** contact / free consultation CTA with phone
14. **footer — The email is the headline (One quiet line)** (`quiet-email-headline`)
   Built from the **Footer** block below.

Each section uses a DIFFERENT pattern on purpose. Don't swap them back to the generic version (centered hero + two buttons, 3 icon cards, testimonial cards, 3 boxed pricing cards with a glowing middle one). Leave out sections the brand has no real content for.
**Anti-template:** Do NOT default to a grid of 3 or 6 identical icon+title+text feature cards. Show features as product moments.

## Work — Archive table by year, client and service (`archive-table`, The index)
Why: made for this kind of business. Every project in one sortable table (year, project, client, service, place), with a small thumbnail per row and a few rows starred as full cases; the honest shape for a firm with decades of work.
- **Honest:** real projects only, named with permission; outcomes are the client's figures; renders labelled. **Needs:** the year of each item; the full list of work.
- **Phone (chips-grid):** title and count → search field and a 'Sort · Filter' button → rows as two-line cards → 'Show more' after 20; never sideways page scroll.
Full recipe: `get_work_catalog({ id: "archive-table" })`. Others: `feature-plus-list`, `project-map`.

## Features — Service index rows (`service-index-rows`, Editorial list)
Why: made for this kind of business; matches the feel (minimal, precise, editorial). A small label and a short question as the head, then full-width rows: a number, the service name, three tags in a muted line and an arrow at the far right, each row a link.
- **Each feature:** One row: number (01) at 15px, name at 20–24px, tags at 13px muted (3 short words), arrow ↗ at the right. **Holds** 3–8. 
- **Phone (stack):** 1) label 2) head 3) note 4) rows. All: nothing pins or depends on hover; the head and first feature on the first screen; 6+ items swipe (84% cards, scroll-snap, a count) or show 4 + 'Show all'; 48px tab/accordion rows with the visual under the open one; crop UI to the proof, 12px+ inside; numbers fit 320px; photos get a phone crop; bento spans reset to full width.
Full recipe (layers, grid, type, wireframe, phone plan): `get_features_catalog({ id: "service-index-rows" })`. Others: `numbered-pillars`, `artifact-cards`.

## How it works — Step table (`step-table`, Where you are now)
Why: made for this kind of business; matches the feel (honest, practical, precise). The process as a ruled table: one row per step, columns for what we do, what you do and how long, so the visitor sees their part and the time before they commit.
- **Each step:** A row: Step 1 (mono) · step name (semibold) · what we do · what you do (or '—') · time. 4–7 steps, each something that happens with who does it and how long (never "Discover / Design / Deliver"); the total time in the head. **Needs:** the real steps, who does each and how long.
- **Phone (accordion):** 1) head 2) each step as a row with name and time 3) opening it shows 'We' and 'You' lines. A five-column table at 375px forces sideways scroll; turn rows into accordions.
Full recipe and phone rules: `get_process_catalog({ id: "step-table" })`. Others: `serif-steps-photo`, `week-gantt`.

## Testimonials — Newspaper columns (`newspaper-columns`, Set like print)
Why: made for this kind of business; matches the feel (editorial, classic, literary). Three quotes set like a newspaper page: each with its own serif headline taken from the quote, a dateline, and its text in justified columns with rules between, under a masthead line.
- **Each testimonial:** A serif headline of 3–6 words lifted from the quote ('Nine days instead of two'), a dateline in caps ('KARACHI, MARCH'), 6–10 lines of the quote justified with a drop cap, the name and context in italic. **Holds** 3–4, long quotes. **Needs:** real quotes with names.
- **Phone (stack):** 1) masthead 2) each article: headline, dateline, quote, name. All: head + one whole testimonial on the first screen; quotes 16–18px; nothing rotates (swipe rows with scroll-snap, a peek, a count and buttons); pickers become a 44px swipe row right above the quote; walls show 4–6 then 'Show more'; names stay with their quote, portraits cropped on the face; video = poster + 48px play + text quote; scores keep source and count; nothing depends on hover.
Full recipe (layers, grid, type, wireframe, phone plan): `get_testimonials_catalog({ id: "newspaper-columns" })`. Others: `result-cards`, `giant-quote`.

## Team — Partner profiles in ruled rows (`partner-profiles`, Credentials first)
Why: made for this kind of business; matches the feel (serious, trustworthy, structured). Each partner in a wide ruled row: a sober portrait, name, title, bar enrolment with year, practice areas, education, and direct email and phone; the firm's seniority reads top to bottom.
- **Honest:** real names, roles, credentials; never stock or AI faces. No photos given: initials or words, not faces. **Needs:** the real qualifications and registration numbers; each person's speciality.
- **Phone (sheet-list):** head → partners as rows: face, name, title, enrolment → tap for the full profile sheet with areas and contacts.
Full recipe: `get_team_catalog({ id: "partner-profiles" })`. Others: `credits-roster`, `hover-name-list`.

## FAQ — Numbered questions like an index (`numbered-index`, One list that opens)
Why: made for this kind of business; matches the feel (editorial, confident, structured). Each question carries a large mono number (01, 02 …) set in its own column; rows are ruled like a table of contents, and the open answer sits indented under its number.
- **Answers:** Short and plain; the number makes it feel like a document, so each answer reads like a clause: fact, condition, link. Real questions only, answer first. Each a <button aria-expanded> in a heading (Enter/Space, never hover), answers kept in the HTML; FAQPage JSON-LD only for questions shown. **Needs:** nothing more; no real questions, no section.
- **Phone (accordion):** 1) title with its count 2) numbered rows 3) contact line. A 120px number column leaves 200px for the question at 375px; move the number above it.
Full recipe: `get_faq_catalog({ id: "numbered-index" })`. Others: `question-margin`, `signed-answers`.

## Contact — Service, day, time (`slot-picker`, Book a time)
Why: the visitor books a time. The service with its length and price, a day from a two-week strip, a time from a grid of real free slots, then name and mobile; the button names the choice.
- **Channels:** only booking calendar; invent none. Promise: "We reply within [fill in]".
- **Form:** labels, autocomplete, tel/email types, inline errors, privacy note, success/error states, honeypot.
- **Phone (date-strip):** head and hours → service as full-width radio rows → day strip that swipes inside itself; 44px+ taps.
Full recipe: `get_contact_catalog({ id: "slot-picker" })`. Others: `split-form-details`, `viewing-slots`.

## Footer — The email is the headline (`quiet-email-headline`, One quiet line)
Why: matches the feel (minimal, confident, editorial). The footer is one huge line: the contact email in the display face at the largest size on the page, with an underline that draws in on hover, and a small row of social links and the copyright under it.
- **Closing band:** The email address itself, preceded by a 3-word label.
- **Links:** No link groups: 3–4 social links as words in the small row. **Bottom row:** Location, copyright and a credit in one mono row.
- **Colour:** Text colour on the page colour; the underline in the accent.
- **Phone (one-column):** 1) label 2) the email, broken at the @ onto two lines 3) availability 4) socials as 44px rows 5) copyright row. The whole email is one mailto: link; on phones it breaks after the @ (a <wbr> or two spans) so it never overflows. All footers: closing line + one full-width 48px button before the links; 44px tap rows; 3+ link groups fold into accordions (contact never folds); tel:/mailto:/map links at 16px+; 16px newsletter input; big names fit 320px; scenes get a phone crop; safe-area padding at the bottom.
Read the full recipe before building (layers, type, extras, wireframe, phone plan): `get_footer_catalog({ id: "quiet-email-headline" })`. Others: `visit-quote-band`, `name-cropped-baseline`.
- **For this brief:** No email in the brief: use the client's real address (ask for it); never invent one. Social links only for accounts the client names (none in the brief): leave them out or ask.

## Responsive
- Design at 375px and 1440px; check 768px and 1024px too (the two widths real sites break at most: 82% and 89%). Breakpoints are Tailwind v4's defaults: sm 640, md 768, lg 1024, xl 1280.
- Grids: 3-up → 2-up at md → 1-up below md. Never squeeze 3 columns into a phone.
- Rows that don't fit (logo strips, tabs, product rows, pricing comparison) become a horizontal scroll-snap row with the next item peeking, not a wrapped pile.
- Every tap target is at least 44px tall. Small (sm) buttons and icon buttons keep a 44px hit area with padding or a ::before overlay.
- Section spacing: 128px on desktop, 80px under md. Side padding 20–24px on phones.
- Headlines step down with clamp(), and line-height loosens as size drops (see the size curve in Typography). Never set the mobile h1 at the desktop line-height.
- Images keep their aspect ratio and crop with object-fit; full-bleed bands stay full-bleed, framed images keep their radius.

## Components
- Buttons: text + arrow (→) with an underline that animates, or a solid sharp rectangle. No rounded pills.
- Lists of work/services as full-width rows (title left, meta right, hairline between), not cards.
- Numbers and stats set very large in the display serif.

## Motion — subtle
### Motion system — Editorial quiet
Easing: cubic-bezier(.215,.61,.355,1) or plain ease. Duration: 150-300ms, nothing longer except a 1s chart transition. What moves: link underlines, colour, nav pill radius, data graphics responding to scroll. What never moves: headlines, images on scroll, the cursor, the page (native scroll). Signature moment: a sticky graphic that updates while captions scroll past.
Seen on: pudding.cool, itsnicethat.com, acnestudios.com, ableton.com.
- **One easing for the whole page:** `cubic-bezier(.215,.61,.355,1)`. Exits are faster than entrances (≈ ⅓ of the entrance time).
- Measured on 631 professional interactions: hovers 300–600ms (median 500), clicks 262–475ms (median 300). Text and images may take 0.8–1.2s; UI feedback never more than 300ms.
- Reveal 1–3 moments per page, not every section. Above-the-fold content is visible on first paint (animate it on load only if it stays readable, never from opacity 0 waiting for scroll).
- Hover: change something INSIDE a still frame (label roll, fill sweep, image zoom 1.03–1.1 inside overflow:hidden), not lift + shadow on the card.

Use exactly these patterns (3; each one's "don't use for" comes with its code):
- **Underline draws in, exits the other way** (`link-underline-draw`, subtle) · measured: duration_ms 400 · easing cubic-bezier(.65,0,.35,1) · distance scaleX 0 -> 1, origin left on enter / right on leave
  Reduced motion: Underline appears/disappears instantly.
- **Sticky media with scrolling captions** (`sticky-media-swap`, subtle) · measured: duration_ms 600 · easing cubic-bezier(.65,0,.35,1) · distance crossfade only · stagger_ms 0
  Reduced motion: Swap is instant (no fade); layout and content are identical.
- **Header hides on scroll down, returns on scroll up** (`header-hide-on-scroll`, subtle) · measured: duration_ms 300 · easing cubic-bezier(.4,0,.2,1) · distance translateY(-100%) · threshold_px 8
  Reduced motion: Header still hides/shows (functional) but snaps without sliding.

#### Direction signature: List row hover shift (`row-hover-shift`, subtle)
Full-width rows (projects, services, articles).
Code: fetch `row-hover-shift` with `get_motion_recipes` (listed in the fetch line below).

**Get the code before you build:** call `get_motion_recipes` with `ids: ["link-underline-draw", "sticky-media-swap", "header-hide-on-scroll", "row-hover-shift"]` (engine: `recipes link-underline-draw sticky-media-swap header-hide-on-scroll row-hover-shift`). Use it as-is; tune only the knobs it names.

Motion never-do (habits that read as AI-generated):
- Every section fades up 20-30px with ease-out 0.6s on scroll - uniform reveal on everything means no hierarchy; real sites reveal 1-3 things per page or nothing at all (BIG, Stripe, Pudding reveal no body blocks).
- Animating above-the-fold content from opacity 0 - hides the LCP, delays first read, and is the clearest 'template' signal.
- Cards that scale(1.05) + lift + shadow on hover - real sites scale the image inside a fixed frame by ~1.04 (or change colour) and leave the card still.
- Numbers that count up from 0 on every stat - pros keep the real value in the HTML, use tabular-nums, and either do not animate or ease from ~80%.
- Floating gradient blobs (purple/blue) drifting behind the hero - no measured award site in this sweep used them; ambient motion there is static grain (Lemaire) or one slow linear shine (Mercury).
- One generic easing (ease / ease-out) at 0.3-0.6s for everything - real systems pick a signature curve (BIG .45,0,.55,1; Stripe .25,1,.5,1; Lusion .35,0,0,1) and two or three durations.
- Same duration in and out - pros exit faster than they enter (lenis.dev: out .15s ease-in, in .5s expo; Codrops menu closes faster than it opens).
- Bouncy/elastic easing on menus, modals and data - overshoot is reserved for playful objects; menus use 120-300ms no-overshoot curves (Linear, Mercury).

## Imagery — 7 images (budget 1–7)
Measured on real homepages — software: mostly product UI, at most 3 real photos (usually one customer story); trimmed because the brand reads quiet. Strong pages leave 30–50% of sections with no photo; raised to 7 because the chosen recipes need that many (pick photo-free recipes to stay leaner). More is not better: an image in every card is the AI-template look.
The chosen recipes need 7 of these (case-study 3, story 4): count them in, never trim them.

| Section | Images | What the photo shows | Search query | Aspect |
|---|---|---|---|---|
| case-study | 3 | one photo per case or item: the sticky column swaps to it as that item's text scrolls past | `law firms consultancies accountants finance` | 3:2 wide + one 4:5 detail |
| story | 4 | a small grid of photos of the work itself per chapter | `law firms consultancies accountants finance` | 3:2 |

No photos in: hero, proof, features, process, team, testimonials, gallery, faq, cta, contact-booking. Carry those with type, colour and the graphic language below.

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

### Primary motif: Index rules (`tabular-rules`)
Content laid out as an index: full-width hairlines between rows, columns for title, year, type; images appear on hover, not in rows.
- Where: Project index, schedule, team list, release list.
- How much: It's a layout: keep images out of the rows (preview on hover).
- Don't: Zebra-striped bordered table with an icon on every row.
```css
.index { list-style: none; margin: 0; padding: 0; border-bottom: 1px solid var(--border); }
.index li { display: grid; grid-template-columns: 2fr 1fr 1fr 80px; gap: 1rem; padding: .9rem 0; border-top: 1px solid var(--border); }
.index li:hover { background: var(--neutral-100); }
.index .meta { color: var(--neutral-500); font-variant-numeric: tabular-nums; }
@media (max-width: 700px) { .index li { grid-template-columns: 1fr auto; } .index li > :nth-child(3) { display: none; } }
```

### Placeholder frame (no photo yet, or a photo failed)
```css
/* Higher specificity than the treatment rules, so a placeholder never inherits a photo filter. */
.ph.ph.ph:not(:has(img, video)), .ph.ph.ph.is-empty { display: grid; place-items: end start; padding: 12px; min-height: 120px;
  background: var(--primary-100); color: var(--primary-800); font: 500 .75rem/1.3 var(--font-mono, ui-monospace, monospace); }
.ph.ph.ph:not(:has(img, video))::before, .ph.ph.ph.is-empty::before { content: ""; position: absolute; inset: 0; mix-blend-mode: normal; opacity: 1; background: repeating-linear-gradient(to bottom, transparent 0 23px, color-mix(in oklch, var(--primary-800) 22%, transparent) 23px 24px); }
.ph.ph.ph:not(:has(img, video))::after, .ph.ph.ph.is-empty::after { content: attr(data-replace); position: relative; inset: auto; background: none; mix-blend-mode: normal; opacity: 1; z-index: 1; }
```
```js
// A photo that fails to load turns into the branded placeholder (keeps its data-replace label).
document.querySelectorAll('.ph > img').forEach((img) => img.addEventListener('error', () => { img.parentElement.classList.add('is-empty'); img.remove(); }, { once: true }));
```

## Background — Tonal wash (`tonal-wash`, Quiet gradients)
Whole page (under every section); static. Why: real sites in this niche use this surface.
- **Text:** --text, no scrim, 4.5:1. **Phone:** the light pool gets wider and shorter so it still sits over the headline on a tall.
Code: `get_background_catalog({ id: "tonal-wash" })`. Or: `paper-grain`, `marble`.

Direction notes on imagery:
- Full-bleed photography with a strong crop, or no imagery at all.
- Grayscale images that turn colour on hover work well.

## Copy
Measured on 43 real homepages vs AI-generated pages: AI copy gives itself away by its SHAPE, not its words.

No content was provided: write specific, believable copy for THIS brand and mark anything invented with [REPLACE] (in an HTML comment when it sits in display type).

### Shape (measured on real sites)
- **Section heads:** median 4 words, not 2. About 39% are full sentences (argument sections: what it does, why, proof); the rest are plain labels for utility sections (Menu, Pricing, FAQ, Visit us). Vary the length from section to section.
- **Headline system:** Hero = ONE complete sentence of 9-22 words that says what this is and for whom, ending with a full stop. Section heads may also be full sentences (10-14 words).
- **Name things:** at least one head names the brand or product; heads carry a number, place or proper noun where one is true.
- **Body:** each section has one long sentence (20–30 words) that lists the real parts — who, where, how many — next to short ones. Every section carries at least one concrete specific: a number with its unit, a name, a place, a time, a price, a material.
- **Em dashes:** about one per page (real median 0.09 per 100 words). Use a full stop or a comma.
- **Voice:** Third person or the product's name for what it does; "you" only where the visitor acts. Keep you/your under about a third of sentences.
- **CTAs:** name the thing and the amount or time ("Book a table for tonight", "Give $60 monthly", "Add to bag — Rs 2,400"), never "Get started" / "Learn more" alone.
- **No jokes or cute asides.** Plain, specific statements.
- **Law firms, consultancies, accountants & finance advisors voice:** calm, precise, plain-english, authoritative-without-jargon. Lead with the client's question ('Should I hire a...?') then answer; Outcome and metric in case studies; Named people, titles and jurisdictions.

### Patterns to use (real sites)
- **stat-headline-with-unit-and-time** — A number used as a headline always carries its unit and a time frame or scope. Template: `{exact number}{unit} {past-tense verb} {time frame or scope}` _(seen on Stripe, PostHog, Mercury)_
- **cta-names-object-and-amount** — Primary CTA names the thing and, where possible, the amount, frequency or first step. Template: `{Verb} {the specific thing} {— price | frequency | 'first'}` _(seen on GiveDirectly, Brightland, Barry's)_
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
- Law firms, consultancies, accountants & finance advisors clichés: Legalese in headlines; 'World-class' without evidence; Guarantees of outcomes (regulated); Stock 'we are passionate about justice'

The lint (audit_ui) counts these tells: 3 or more distinct ones on a page reads as AI (2% of real homepages reach 3).

Direction notes on copy:
- Short declarative sentences. No exclamation marks.
- Write like a studio, not a startup.

## Never do (this direction)
- Gradients
- Drop shadows
- Icons in coloured circles
- Rounded cards
- Centered hero with two buttons

## Never do (Law firms, consultancies, accountants & finance advisors clichés)
- Gavel, scales of justice and columns imagery
- Navy-and-gold palette with serif all-caps firm name
- Stock handshake in suits
- 'Experienced. Aggressive. Results.' headline
- Dark hero video of city skyline at night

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
1. Run `audit_ui` with your code and `directionId: "swiss-editorial"`, `fonts: ["Host Grotesk","Sentient","Geist Mono"]`. Fix every error and warning.
2. Check it at 375px, 768px, 1024px and 1440px: nothing overflows sideways, tap targets are 44px+, the primary CTA is reachable on mobile.
3. Tell the user which direction you used and what you'd tweak next.
