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
| direction | Monochrome Ink (monochrome-ink) | proven in this niche (law-consulting); matches the feel you asked for: serious; made for this kind of project: law |

Don't ask the user to confirm these before building: build, then show the page and this table. They can change any line in one sentence ("darker", "less motion", "more playful") or ask for another take (`variant: 1, 2…`). The runner-up direction is **Swiss Editorial** (`swiss-editorial`).

---

# Design spec — Monochrome Ink × Law firms, consultancies, accountants & finance advisors
> Black, white and one sharp colour. High contrast, zero decoration.
> Feeling to aim for: A bold manifesto poster.
> Design DNA #ve06zs: fonts, colour mood and section patterns were chosen for THIS brand (seeded by product + brand), so another law firms, consultancies, accountants & finance advisors gets a different combination. Pass `variant: 1, 2…` to re-roll.

## Niche: Law firms, consultancies, accountants & finance advisors
Visitors judge credibility in seconds: who are the people, what are the credentials, who else trusts them, and how do I make contact without commitment. Big firms are judged on insight/thought-leadership and people search; SME and online-service brands on clear pricing, free consultation and client logos.
- Must have: clear statement of who you help and what for, practice areas / services, named lawyers/advisors with credentials and photos, proof (client logos, rankings, case results, regulation numbers), contact / free consultation CTA with phone, insights / thought leadership, regulatory disclaimer (not legal advice, SRA/bar number, not a CPA firm)
- Niche components: people/lawyer search with filters (sector, location, language); practice-area mega-menu; attorney profile card (photo, bar admissions, languages, direct phone); consultation request form (name, matter type, brief description, consent); calendar scheduler for free call; fee/pricing tier table
- What converts: Visible phone number and one low-commitment CTA (free consultation / talk to our team); Logos and named rankings above the fold; Named people with credentials; Case studies with real metrics
- **Caution:** No phone number in the brief: where this playbook says "with phone" or a recipe adds a `tel:` link, use the booking or contact action instead and ask the client for a number. Never invent one.
- **Caution:** Advertising rules: lawyers' advertising is regulated (in Pakistan the bar councils' canons of professional conduct restrict advocates' advertising and soliciting; elsewhere bar and solicitor regulators limit testimonials and past-result claims). Treat client quotes and case results as samples for the firm to clear, add "Past results do not guarantee future outcomes", and keep "General information, not legal advice" near the footer.

Build ONLY from this spec. When something isn't covered, decide in the spirit of the direction, not from habit.

## Brief
- **Product:** Family and property law firm in Islamabad, book a consultation online
- **Audience:** Visitors judge credibility in seconds: who are the people, what are the credentials, who else trusts them, and how do I make contact without commitment.
- **Goal:** Book a free consultation
- **Feel:** serious, calm, precise
- **Theme:** light · **Motion:** subtle · **Stack:** single HTML file

## Typography
- Display: **Libre Caslon Text** (headlines; old-style (Caslon), google, OFL) — Sturdy Caslon for long reading 18px+.
- Body: **Hanken Grotesk** (text & UI; neo-grotesk, google, OFL) — A less-seen Inter replacement with tighter, more Swiss feel. 400 body, 500 UI.
- Mono: **Martian Mono** (code / data / labels; wide mono, google, OFL) — Seen on bun.sh. wdth 75–112.5; great for tags and numbers.
- Why this pair: Caslon gives gravitas without Playfair cliché; grotesk keeps it current
- Setting: display weight 700, tracking -0.01em, case none · body 17px / 1.55 · labels: Hanken Grotesk 12px uppercase 0.12em 600
- Type scale: perfect-fifth (ratio 1.5) — Bold brand, food & beverage, fitness, creative agency
- Load:
  `<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=Libre+Caslon+Text:ital,wght@0,700;1,700&family=Hanken+Grotesk:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Martian+Mono:wght@400;500&display=swap" rel="stylesheet">`
- **Weights loaded:** Libre Caslon Text 700 · Hanken Grotesk 400/500/600 · Martian Mono 400/500. Any other weight named below means the nearest of these (no faux bold).

### Type system — Full-sentence statement
Measured from real templates: Agencieos, Koombi, Homvix, Statute, Techio. Its exact CSS is in the Tokens block below — use it as-is.
- h1: clamp(2.25rem, 4.6vw, 4.5rem), weight 700, line-height 1.08, tracking -0.01em
- h2: clamp(1.75rem, 3vw, 2.5rem), weight 700, tracking -0.01em · body 17px / 1.55, weight 400
- Scale: Headline is a paragraph-length sentence at 3-4.5vw; ratio to body ~4x.
- **Headline copy:** Hero = ONE complete sentence of 9-22 words that says what this is and for whom, ending with a full stop. Section heads may also be full sentences (10-14 words).
- Never break the sentence into a slogan.
- Max-width ~18-22ch per line so it sets as 3-4 lines.
- Pair with a large (20-24px) intro paragraph rather than a tiny subline.
- **Size owners:** hero h1 → the Hero block's size (clamp(3.2rem, 7vw, 6.5rem)); every other heading → this system.

### Section labels — Bracketed mono label
[ABOUT US] — mono 13-14px uppercase at 60% opacity, no tracking. (Instead of letter-spaced tiny-caps eyebrows.)

### Emphasis — Dimmed connecting words
In a large statement paragraph, the key nouns stay full ink and the joining phrases drop to 20-35% opacity, so the sentence reads as nouns.
The ONLY emphasis device in section headlines (the hero follows its recipe, always line-level). Never italicise, recolour or swap the font of a single word inside a sentence.

Optional extra signature (once at most): **Oversized index numerals**.
Typography rules: this pairing and the Type system already follow them (overused faces, family count, contrast axes, clamp sizes, tracking). Swapping fonts? `get_typography` with this brief's `product`, `vibe` and `directionId: "monochrome-ink"` lists them (engine: `typography --product … --vibe … --direction monochrome-ink`).
- Direction's type attitude (applied to THESE fonts): Headlines in the display font 900, very tight (-0.045em), huge.

If the user dislikes the fonts, offer these alternatives: Basteleur + Hanken Grotesk · Hanken Grotesk + Newsreader (or call get_design_spec with a new `variant`).
- Size curve (median of real sites, for every size you set, including the mobile size of each headline): 24px → 1.25 / 0 · 32px → 1.23 / 0 · 40px → 1.2 / 0 · 56px → 1.1 / -0.01em · 72px → 1.05 / -0.02em · 96px → 1 / -0.018em · 128px → 0.9 / -0.008em (line-height / tracking). Body: 16–18px at 1.5.

## Tokens
```css
:root {
  /* Brand colours: change these and every shade + token follows. */
  --primary: #CC3B27;
  --secondary: #A56527;
  --neutral-tint: #898065;
  /* Shades (fallback values; derived live below where supported) */
  --primary-50: #FFF4F2;
  --primary-100: #FFE9E4;
  --primary-200: #FFD2C9;
  --primary-300: #FFB1A2;
  --primary-400: #FF806A;
  --primary-500: #EA5842;
  --primary-600: #CC3B27;
  --primary-700: #A5210F;
  --primary-800: #821103;
  --primary-900: #5F0700;
  --primary-950: #390300;
  --secondary-50: #FEF5EE;
  --secondary-100: #FBEBDE;
  --secondary-200: #F6D8BF;
  --secondary-300: #EBBD97;
  --secondary-400: #D89C69;
  --secondary-500: #C07E42;
  --secondary-600: #A56527;
  --secondary-700: #834B0E;
  --secondary-800: #663802;
  --secondary-900: #4A2600;
  --secondary-950: #2B1400;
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
    --primary-100: oklch(from var(--primary) 0.95 min(calc(c * 0.22), 0.025) h);
    --primary-200: oklch(from var(--primary) 0.9 min(calc(c * 0.42), 0.052) h);
    --primary-300: oklch(from var(--primary) 0.83 min(calc(c * 0.66), 0.095) h);
    --primary-400: oklch(from var(--primary) 0.74 min(calc(c * 0.88), 0.159) h);
    --primary-500: oklch(from var(--primary) 0.65 min(calc(c * 1), 0.236) h);
    --primary-600: var(--primary);
    --primary-700: oklch(from var(--primary) 0.47 min(calc(c * 0.92), 0.182) h);
    --primary-800: oklch(from var(--primary) 0.39 min(calc(c * 0.8), 0.151) h);
    --primary-900: oklch(from var(--primary) 0.31 min(calc(c * 0.68), 0.12) h);
    --primary-950: oklch(from var(--primary) 0.22 min(calc(c * 0.55), 0.085) h);
    --secondary-50: oklch(from var(--secondary) 0.975 min(calc(c * 0.12), 0.015) h);
    --secondary-100: oklch(from var(--secondary) 0.95 min(calc(c * 0.22), 0.031) h);
    --secondary-200: oklch(from var(--secondary) 0.9 min(calc(c * 0.42), 0.065) h);
    --secondary-300: oklch(from var(--secondary) 0.83 min(calc(c * 0.66), 0.117) h);
    --secondary-400: oklch(from var(--secondary) 0.74 min(calc(c * 0.88), 0.172) h);
    --secondary-500: oklch(from var(--secondary) 0.65 min(calc(c * 1), 0.151) h);
    --secondary-600: var(--secondary);
    --secondary-700: oklch(from var(--secondary) 0.47 min(calc(c * 0.92), 0.109) h);
    --secondary-800: oklch(from var(--secondary) 0.39 min(calc(c * 0.8), 0.09) h);
    --secondary-900: oklch(from var(--secondary) 0.31 min(calc(c * 0.68), 0.072) h);
    --secondary-950: oklch(from var(--secondary) 0.22 min(calc(c * 0.55), 0.051) h);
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
  --font-display: "Libre Caslon Text", Georgia, serif;
  --font-body: "Hanken Grotesk", system-ui, sans-serif;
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
  --text-hero: clamp(2.25rem, 4.6vw, 4.5rem);
}
body { background: var(--bg); color: var(--text); font-family: var(--font-body); font-size: var(--text-base); -webkit-font-smoothing: antialiased; }
h1, .display { font-family: var(--font-display); font-size: clamp(2.25rem, 4.6vw, 4.5rem); font-weight: 700; line-height: 1.08; letter-spacing: -0.01em; text-wrap: balance; font-synthesis: none; }
h2 { font-family: var(--font-display); font-size: clamp(1.75rem, 3vw, 2.5rem); font-weight: 700; line-height: 1.15; letter-spacing: -0.01em; text-wrap: balance; font-synthesis: none; }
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
- **Text on a filled shade** (bands, chips, buttons; body text needs 4.5:1): primary 50–500 → --text (≥5.0:1); 600–950 → white (≥4.9:1). Secondary 50–500 → --text (≥5.3:1); 600–950 → white (≥4.6:1).
- Two brand colours, each with 11 shades: --primary = #CC3B27 (sits on primary-600); --secondary = #A56527 (sits on secondary-600). Greys come from `--neutral-*`.
- Use shades by step: `--primary-500`, `--primary-100` for a tinted panel, `--neutral-200` for rules. Semantic tokens (--bg, --text, --accent…) already point at the right steps.
- To re-theme, change only `--primary` / `--secondary`: all shades and tokens follow. If the new colour is much lighter or darker, re-run the palette so text contrast stays checked.
- Never add colours outside these scales.
- Colour system "Depth from close tones": no accent hue — ink and paper only. --primary (#CC3B27) moves to --highlight (focus rings, one tiny detail at most).
- --border is the ink (Monochrome Ink draws in ink outlines, not pale hairlines).

### Colour system — Depth from close tones
Accent share of the page: **0-1%** (measured on Poster, Gazette, Relinked, Nexon).
- 2-3 neighbouring tones (e.g. #0a0a0a/#191b1f/#2a2c30 or #ededed/#f8f8f8) make panels; no shadows.
- Accent only on hover/focus.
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
- **Accent budget (3 places) beats the recipes:** recipes below that each ask for the accent (a nav button, units, rings, arrows, underlines) share these 3. Spend them on the main action first, then the one or two things the page is about; everything else (the full recipes too) uses ink or a primary step far from the accent (100–200 or 800–900), never a near step that reads as the accent.

## Nav — Slim bar that steps aside (`slim-autohide`, Floating and over the hero)
Why: made for this kind of business; matches the feel (calm, editorial, minimal). A slim bar (48–56px) that slides away when the reader scrolls down and returns the moment they scroll up, with a thin reading-progress line on long pages: the header for long reads and case studies.
- **Bar (autohide, over the hero photo with a top scrim):** 48–56px, edge to edge, sticky; translates up by its height after the reader scrolls down 80px+, comes back on any scroll up or when focus enters it.
- **This brief adds:** a 'Book a consultation' button (a tel: link joins it once the client gives a number).
- **Phone (drawer):** closed: Logo left, Menu right; hides on scroll down like the desktop bar. Open: close → links as 56px rows → the action at the bottom. Hiding the bar while the menu is open or while focus is inside it; always show it when focused or open.
- **Every header:** skip link first; <header><nav aria-label="Main">, aria-current="page" marked by more than colour; menu = <button aria-expanded aria-controls> that turns into Close in place; overlays trap focus, close on Esc, return focus, lock scroll; dropdowns open on click/Enter, never hover-only; 44px targets; the main action stays in the phone bar; scroll-padding-top = bar height.
Full recipe: `get_nav_catalog({ id: "slim-autohide" })`. Others: `ruled-classic`, `scrollspy-index`.

## Hero — Serif in the sky (`atmosphere-sky-serif`)
Family: **Atmospheric centred serif**: A calm photo or sky as the stage, a centred high-contrast serif headline, and small feature chips under the button.
Why: made for this kind of business; matches the feel (calm, trustworthy, elegant); the display face is a serif, which this hero is set in.

A soft sky or texture fills the top; a centred condensed serif headline sits in the middle; a tiny toggle/icon above it, feature chips with icons under the button, a logo row at the bottom.

```
          (toggle)
   One portal for every
     project & client
        [Get early access ->]
   Projects  Files  Messages  Billing
```

- **Composition:** centered · **Depth:** text-over-image · **Subject:** full-bleed-photo
- **Layers, back to front:** 1) sky/cloud photo fading to white at the bottom 2) small product icon above the headline 3) headline + copy + button 4) feature chips 5) logo row
- **Assets:** One strong real photo (hot-link a free one per the Imagery plan if the user has none).
- **Headline type:** condensed or transitional serif (regular) · clamp(3.2rem, 7vw, 6.5rem) · line-height 0.95 · tracking -0.02em. Centred, two lines. Fonts stay the spec's: this sets size, leading and placement for the hero h1 only.
- **Emphasis:** none. Line-level only: never one word inside a sentence.
- **Colour:** Sky tints; button ink with an accent square for the arrow; chip icons in the accent.
- **Image:** focal point: Clouds top-right, calm centre. Text safe zone: Centre 60%. Without the asset: A soft gradient with paper grain.
- **Around the headline:** icon toggle above; 4 feature chips; logo row.
- **Action:** Ink button with an accent arrow square.
- **Motion:** Clouds drift 2% horizontally (reduced: static). Reduced motion: everything static in its final place.
- **Accessibility:** Text over a photo gets a local scrim (a 30–40% gradient behind the text only) and must reach 4.5:1 for body, 3:1 for display.
- **Don't use when:** Loud brands.

### Hero on phones (375px) — text-on-photo, content height
- **Order:** 1) small toggle 2) headline, centred 3) one sentence 4) button 5) feature chips as 2 × 2 6) three logos
- **Headline:** clamp(2.6rem, 12vw, 3.4rem), at most 4 lines.
- **Visual:** Sky cropped taller than wide around its calmest part, fading out at about 60% of the first screen.
- **Keeps:** toggle; chips; button. **Drops:** logo row shrinks to three logos.
- **Action:** Ink button with its accent arrow square, centred, above the fold.
- **Tablet:** As desktop; chips stay in one row.
- **Watch for:** A centred four-line serif headline turns ragged: set text-wrap: balance on it.
- **All heroes:** h1 + primary button on the first 375×667 screen; min-height 100svh, never 100vh; text in normal flow; a portrait crop that keeps the focal point; at most two satellites; swipe rows snap without moving the page; 48px+ buttons; no parallax; nothing scrolls sideways at 320px.

Hero rules that make this work: two sizes only inside the hero (display + small text, 5–10× apart); the headline's width is tied to the image; the type colour is sampled from the image; a subject may cover only part of a name or brand, never the message line.

Other heroes that fit (switch with `hero: "<id>"`): **Flow line through the headline** (`diagram-flow-line`, Connected diagram) · **Object with a three-zone spread** (`object-three-zone`, Object in an editorial grid). Browse all 29 in the Hero Lab or with `get_hero_catalog`.

## Page composition (landing page, Law firms, consultancies, accountants & finance advisors)
- Grid: **7/5 asymmetry** — Two blocks always 7+5 cols, swapped each section; never 6/6.
- Rhythm: **Dense / airy alternation** — Tight info-heavy sections alternate with one-sentence full-viewport breathers.

1. **nav — Slim bar that steps aside (Floating and over the hero)** (`slim-autohide`)
   Built from the **Nav** block (above the hero).
2. **hero — Serif in the sky (Atmospheric centred serif)** (`atmosphere-sky-serif`)
   Full recipe in the **Hero** block below.
3. **proof — Accreditation badges in footer zone** (`proof-accreditation-badges`)
   Four monochrome badges 64px high in one row above legal text, each linking to its own page; only real ones that apply to this business in its own country (a bar enrolment, a medical council or charity registration, a regulator licence, a real rating). Never borrowed US charity seals. 375px: 2x2 wrap.
   **Must include for this niche:** proof (client logos, rankings, case results, regulation numbers)
   ```
   [Registration no.][Regulator][Rating body][Membership]
   ```
4. **features — Service index rows (Editorial list)** (`service-index-rows`)
   Built from the **Features** block below.
   **Must include for this niche:** practice areas / services
5. **process — Serif steps beside a photo (Numbers lead)** (`serif-steps-photo`)
   Built from the **How it works** block below.
6. **team — Partner profiles in ruled rows (Credentials first)** (`partner-profiles`)
   Built from the **Team** block below.
   **Must include for this niche:** named lawyers/advisors with credentials and photos
7. **case-study — Case study triptych** (`problem-solution-result`)
   Each customer story broken into labelled Problem / Solution / Result with one metric and a named quote; 'Read story' link.
8. **testimonials — Result cards (Results first)** (`result-cards`)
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
11. **faq — Ruled accordion beside a held head (One list that opens)** (`ruled-accordion`)
   Built from the **FAQ** block below.
12. **cta — Same single button repeated** (`cta-repeated-single-button`)
   One high-contrast button repeated at 3-4 points in the page, same label every time, never a secondary. 375px: full width.
   ```
   [ Book a consultation ] after each section
   ```
13. **contact-booking — Book a call on the calendar (Book a time)** (`book-a-call`)
   Built from the **Contact** block below.
   **Must include for this niche:** contact / free consultation CTA with phone
14. **footer — Quote band, then the facts (Visit and hours)** (`visit-quote-band`)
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

## How it works — Serif steps beside a photo (`serif-steps-photo`, Numbers lead)
Why: made for this kind of business; matches the feel (calm, trustworthy, editorial). A tall photo of the place on one side and, on the other, a serif head ('From first enquiry to hearing') above three or four quiet numbered steps, each one line of what happens and who does it.
- **Each step:** A small numeral (01) in the accent, the step name in the serif at 24px, one line of what happens in the body face ('I review the papers and give a clear view within a week'), the time in small caps. 3–4 steps, each something that happens with who does it and how long (never "Discover / Design / Deliver"); the total time in the head. **Needs:** a real photo of each step happening; the real steps, who does each and how long.
- **Phone (stack):** 1) label 2) head 3) the photo, 16:10 4) the steps 5) the action. A full-height photo stacked first pushes all steps below the first screen; crop it and put it after the head.
Full recipe and phone rules: `get_process_catalog({ id: "serif-steps-photo" })`. Others: `status-tracker`, `week-gantt`.

## Testimonials — Result cards (`result-cards`, Results first)
Why: made for this kind of business; matches the feel (precise, confident, modern); your customers can point to a measured result; your customers are companies, so their logos carry weight. Three or four cards, each opened by the customer's result in large type (8×, −31%, 12 hours a week) with a one-line label, then the quote that explains it, the name and the company's logo; one card inverted to dark.
- **Each testimonial:** The result at 56–64px in the display face, a 1-line label under it (what was measured, over how long), a hairline, 3–4 lines of quote, then name, role and the logo. **Holds** 3–4, medium quotes. **Needs:** measured results the customer approved; real quotes with names; the customers' logos, with permission.
- **Sample content:** no quotes: write 3 believable samples; no case studies: each result and fact is a labelled sample. Each one carries a visible "Sample" label and `data-replace`; never present a sample as a real customer.
- **Phone (swipe-row):** 1) head 2) the cards as a swipe row, the dark one first 3) a count (1 / 3). All: head + one whole testimonial on the first screen; quotes 16–18px; nothing rotates (swipe rows with scroll-snap, a peek, a count and buttons); pickers become a 44px swipe row right above the quote; walls show 4–6 then 'Show more'; names stay with their quote, portraits cropped on the face; video = poster + 48px play + text quote; scores keep source and count; nothing depends on hover.
Full recipe (layers, grid, type, wireframe, phone plan): `get_testimonials_catalog({ id: "result-cards" })`. Others: `newspaper-columns`, `giant-quote`.

## Team — Partner profiles in ruled rows (`partner-profiles`, Credentials first)
Why: made for this kind of business; matches the feel (serious, trustworthy, structured). Each partner in a wide ruled row: a sober portrait, name, title, bar enrolment with year, practice areas, education, and direct email and phone; the firm's seniority reads top to bottom.
- **Honest:** real names, roles, credentials; never stock or AI faces. No photos given: initials or words, not faces. **Needs:** the real bar enrolments and qualifications; each person's speciality.
- **Phone (sheet-list):** head → partners as rows: face, name, title, enrolment → tap for the full profile sheet with areas and contacts.
Full recipe: `get_team_catalog({ id: "partner-profiles" })`. Others: `hover-name-list`, `credits-roster`.

## FAQ — Ruled accordion beside a held head (`ruled-accordion`, One list that opens)
Why: made for this kind of business; matches the feel (calm, editorial, trustworthy); there's a real person to hand over to. The head (a short title, one line on who answers, a contact link) sits sticky in the left third; on the right, questions as full-width ruled rows with a + that turns to −, one answer open at a time.
- **Answers:** One to four sentences each, the answer first; link to the full policy at the end rather than pasting it. Real questions only, answer first. Each a <button aria-expanded> in a heading (Enter/Space, never hover), answers kept in the HTML; FAQPage JSON-LD only for questions shown. **Needs:** a real channel with hours and a reply time; no real questions, no section.
- **Phone (accordion):** 1) label and title 2) the questions as 56px+ rows 3) ask-a-person line with a 52px button. A sticky head in a 375px column covers the answers; unstick it below 900px.
Full recipe: `get_faq_catalog({ id: "ruled-accordion" })`. Others: `signed-answers`, `question-margin`.

## Contact — Book a call on the calendar (`book-a-call`, Book a time)
Why: the visitor books a time. For demos and consultations: the host, how long and what you'll cover beside a calendar and the day's free times, in the visitor's time zone.
- **Channels:** only booking calendar; invent none. Promise: "We reply within [fill in]".
- **Form:** labels, autocomplete, tel/email types, inline errors, privacy note, success/error states, honeypot.
- **Phone (date-strip):** host: face, name, duration → what you'll cover → time zone; 44px+ taps.
Full recipe: `get_contact_catalog({ id: "book-a-call" })`. Others: `viewing-slots`, `split-form-details`.

## Footer — Quote band, then the facts (`visit-quote-band`, Visit and hours)
Why: made for this kind of business; matches the feel (calm, natural, quiet). A wide nature photo band carries one short quote; the dark footer under it puts the main action ('Book a consultation') in large type opposite the logo, then four columns: about, opening hours, address and own channels.
- **Closing band:** One quote of under 30 words that says what the practice is about, centred in white at 24px, the author under it.
- **Links:** About (two lines), Open hours (one line per day group), Address (three lines, linked to a map), Reach us (own channels). **Bottom row:** Copyright left, Privacy and Terms right.
- **Colour:** Near-black with a green or warm tint taken from the photo; white text; muted grey for hours and address. **Assets:** Real photos (hot-link free ones per the Imagery plan if the user has none).
- **Phone (one-column):** 1) photo band with the quote (taller, 320px) 2) logo + description 3) the main action ('Book a consultation'), large, left-aligned 4) Open hours 5) Address 6) About 7) Reach us 8) bottom row. The action as a button at 20px with 48px tap height; the address opens a map. All footers: closing line + one full-width 48px button before the links; 44px tap rows; 3+ link groups fold into accordions (contact never folds); tel:/mailto:/map links at 16px+; 16px newsletter input; big names fit 320px; scenes get a phone crop; safe-area padding at the bottom.
Read the full recipe before building (layers, type, extras, wireframe, phone plan): `get_footer_catalog({ id: "visit-quote-band" })`. Others: `quiet-email-headline`, `name-cropped-baseline`.
- **For this brief:** No phone in the brief: the big contact slot carries the main action; never invent a number. No email in the brief: wherever this footer shows the email, set `[REPLACE] hello@your-domain` (plain text with `data-replace`, not a mailto: link until the client gives the real address); never invent one. No social accounts in the brief: 'own channels' are the ones it names (WhatsApp, phone, email) or nothing; never icons for accounts that may not exist.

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

## Motion — subtle
### Motion system — Architectural: one curve, one duration
Easing: cubic-bezier(.45,0,.55,1) everywhere. Duration: 0.72-0.78s for layout, 0.2-0.3s for hover colour. What moves: layout itself (rows expand, images resize, lists reflow), smooth scroll tuned short (Lenis duration .72). What never moves: text (no splits, no reveals), cursor, decorative loops. Signature moment: the project index row that opens into a full image with the same curve as everything else.
Seen on: big.dk.
- **One easing for the whole page:** `cubic-bezier(.45,0,.55,1)`. Exits are faster than entrances (≈ ⅓ of the entrance time).
- Measured on 631 professional interactions: hovers 300–600ms (median 500), clicks 262–475ms (median 300). Text and images may take 0.8–1.2s; UI feedback never more than 300ms.
- Reveal 1–3 moments per page, not every section. Above-the-fold content is visible on first paint (animate it on load only if it stays readable, never from opacity 0 waiting for scroll).
- Hover: change something INSIDE a still frame (label roll, fill sweep, image zoom 1.03–1.1 inside overflow:hidden), not lift + shadow on the card.

Use exactly these patterns (3; each one's reduced-motion plan and "don't use for" come with its code):
- **Row expands to reveal media (layout morph)** (`accordion-media-expand`, subtle) · measured: duration_ms 780 · easing cubic-bezier(.45,0,.55,1) · distance grid-template-rows 0fr -> 1fr · stagger_ms 0
- **Cross-document page transition (View Transitions API, no JS)** (`view-transition-mpa`, subtle) · measured: duration_ms 500 · easing out: ease-in 150ms / in: cubic-bezier(.19,1,.22,1) 500ms delayed 150ms · distance 16px
- **Underline draws in, exits the other way** (`link-underline-draw`, subtle) · measured: duration_ms 400 · easing cubic-bezier(.65,0,.35,1) · distance scaleX 0 -> 1, origin left on enter / right on leave

#### Direction signature: Infinite marquee (`marquee`, subtle)
Logo strips, slogans between sections.
Code: fetch `marquee` with `get_motion_recipes` (listed in the fetch line below).

**Get the code before you build:** call `get_motion_recipes` with `ids: ["accordion-media-expand", "view-transition-mpa", "link-underline-draw", "marquee"]` (engine: `recipes accordion-media-expand view-transition-mpa link-underline-draw marquee`). Use it as-is; tune only the knobs it names.

Motion never-do (habits that read as AI-generated; the full list comes with that call): the system rules above, and
- Numbers that count up from 0 on every stat - pros keep the real value in the HTML, use tabular-nums, and either do not animate or ease from ~80%.
- Floating gradient blobs (purple/blue) drifting behind the hero - no measured award site in this sweep used them; ambient motion there is static grain (Lemaire) or one slow linear shine (Mercury).
- Bouncy/elastic easing on menus, modals and data - overshoot is reserved for playful objects; menus use 120-300ms no-overshoot curves (Linear, Mercury).

## Imagery — 6 images (budget 1–6)
Measured on real homepages — law and advisory firms: mostly type, at most 3 real photos (the people, the office, the city); trimmed because the brand reads quiet. Strong pages leave 30–50% of sections with no photo; raised to 6 because the chosen recipes need that many (pick photo-free recipes to stay leaner). More is not better: an image in every card is the AI-template look.
The chosen recipes are built on 5 of these (story 4, footer 1): plan for all of them, or give a whole row its own fallback (drawn thumbs, the hero's "Without the asset" plan, the placeholder frame); never half a row.

| Section | Images | What the photo shows | Search query | Aspect |
|---|---|---|---|---|
| hero | 1 | Editorial photography and illustration for insights (rather than gavel/scales imagery) | `law firms consultancies accountants finance` | 16:9 on desktop, 4:5 crop on phones |
| story | 4 | a small grid of photos of the work itself per chapter | as hero | 3:2 |
| footer | 1 | a calm, wide photo of the place or its surroundings (the band the footer's text sits on) | as hero | wide (21:9 on desktop, 4:5 crop on phones), calm area where the text sits |

No photos in: proof, features, team, testimonials, gallery, faq, cta, process, case-study, contact-booking. Carry those with type, colour and the graphic language below.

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
- **No photos from the client (none in the brief):** free photos can't show THIS business. In story, footer, use honest stand-ins (the material, the city, the street, captioned as stand-ins; items and cases labelled "Sample"; a named city, area or landmark: Wikimedia Commons, with author and licence credited) or the placeholder frame with its `data-replace` label, or the row's own fallback; never a stock interior, team, project or item passed off as theirs.

## Graphic language
The brand's own marks, so the page has identity before (and between) the photos. Use the primary motif in its places; the accent at most twice.

### Primary motif: Visible grid guides (`visible-guides`)
The layout grid is drawn: hairlines at the container edges running the full page, a rule on top of every section, '+' marks where they cross.
- Where: A wrapper around all sections; one top rule per section.
- How much: One system of lines; don't mix with shadowed cards.
- Don't: Glowing 'beam' lines animating along the grid on every section.
```css
.guides { max-width: 1200px; margin-inline: auto; border-inline: 1px solid var(--border); }
.guides > section { position: relative; border-top: 1px solid var(--border); }
.guides > section::before, .guides > section::after { content: ""; position: absolute; top: 0; width: 9px; height: 9px; translate: -50% -50%;
  background: linear-gradient(var(--neutral-400), var(--neutral-400)) center / 1px 100% no-repeat, linear-gradient(var(--neutral-400), var(--neutral-400)) center / 100% 1px no-repeat; }
.guides > section::before { left: 0; } .guides > section::after { left: 100%; }
```
```html
<main class="guides"><section>…</section>…</main>
```

### Placeholder frame (no photo yet, or a photo failed)
```css
/* Higher specificity than the treatment rules, so a placeholder never inherits a photo filter. */
.ph.ph.ph:not(:has(img, video)), .ph.ph.ph.is-empty { display: grid; place-items: end start; padding: 12px; min-height: 120px;
  background: var(--primary-100); color: var(--primary-800); font: 500 .75rem/1.3 var(--font-mono, ui-monospace, monospace); }
.ph.ph.ph:not(:has(img, video))::before, .ph.ph.ph.is-empty::before { content: ""; position: absolute; inset: 0; mix-blend-mode: normal; opacity: 1; background: linear-gradient(to bottom right, transparent calc(50% - .5px), color-mix(in oklch, var(--primary-800) 30%, transparent) 50%, transparent calc(50% + .5px)), linear-gradient(to top right, transparent calc(50% - .5px), color-mix(in oklch, var(--primary-800) 30%, transparent) 50%, transparent calc(50% + .5px)); }
.ph.ph.ph:not(:has(img, video))::after, .ph.ph.ph.is-empty::after { content: attr(data-replace); position: relative; inset: auto; background: none; mix-blend-mode: normal; opacity: 1; z-index: 1; }
```
```js
// A photo that fails to load turns into the branded placeholder (keeps its data-replace label).
document.querySelectorAll('.ph > img').forEach((img) => img.addEventListener('error', () => { img.parentElement.classList.add('is-empty'); img.remove(); }, { once: true }));
```

## Background — Paper grain (`paper-grain`, Paper & print)
Whole page (under every section); static. Why: real sites in this niche use this surface.
- **Text:** --text, no scrim, 4.5:1. **Phone:** the same grain at 7%.
Code: `get_background_catalog({ id: "paper-grain" })`. Or: `marble`.

Direction notes on imagery:
- High-contrast black and white photos, or none.

## Copy
Measured on 43 real homepages vs AI-generated pages: AI copy gives itself away by its SHAPE, not its words.

No content was provided: write specific, believable copy for THIS brand and mark anything invented with [REPLACE] (in an HTML comment when it sits in display type).

### Shape (measured on real sites)
- **Section heads:** median 4 words, not 2. About 39% are full sentences (argument sections: what it does, why, proof); the rest are plain labels for utility sections (Menu, Pricing, FAQ, Visit us). Vary the length from section to section.
- **Headline system:** the Type system's **Headline copy** rule (Typography, above).
- **Name things:** at least one head names the brand or product; heads carry a number, place or proper noun where one is true.
- **Body:** each section has one long sentence (20–30 words) that lists the real parts — who, where, how many — next to short ones. Every section carries at least one concrete specific: a number with its unit, a name, a place, a time, a price, a material.
- **Em dashes:** about one per page (real median 0.09 per 100 words). Use a full stop or a comma.
- **Voice:** Third person or the product's name for what it does; "you" only where the visitor acts. Keep you/your under about a third of sentences.
- **CTAs:** name the thing and the amount or time ("Book a table for tonight", "Give $60 monthly", "Add to bag — Rs 2,400"), never "Get started" / "Learn more" alone.
- **No jokes or cute asides.** Plain, specific statements.
- **Law firms, consultancies, accountants & finance advisors voice:** calm, precise, plain-english, authoritative-without-jargon. Lead with the client's question ('Should I hire a...?') then answer; Outcome and metric in case studies; Named people, titles and jurisdictions.

### Patterns to use (real sites)
- **benefit-verb-object-number** — Feature heads as verb + object + one number with its unit. Template: `{Verb} {object} {in/at/up to} {number}{unit}` _(seen on Mercury, Mercury, Monzo)_
- **hero-tiny-concrete-goal** — Hero names a small, concrete first outcome with numbers instead of an abstract promise. Template: `{Verb} {first concrete result} {in/for/with number+unit}` _(seen on Gumroad, Monzo, Barry's)_
- **hero-category-plus-audience** — Hero states what the product is in plain category words plus who it is for. No metaphor, often no verb, no full stop. Template: `{The/Your} {category noun people search for} for {specific audience or situation}` _(seen on Resend, Linear, Wise)_
- **let-sentences-run-long** — Real body copy keeps about one sentence in nine at 20+ words (median 11% of sentences) and mixes in 1-6 word lines; the AI sample has about half as many long sentences (6.5%). Template: `One explanatory sentence of 20-30 words per section that lists the real parts (who, where, how many), then a short follow-up.` _(seen on Basecamp, Monmouth Coffee, AutoCamp)_

### Structural tells — never write these
- **'For people who...' audience framing** ("People who finally kept going") · **Insider-phrase section heads** ("Before you order") · **Short fragment with full stop** ("Money that grows clean.") · **Mirrored pair / antithesis headline** ("Save the change. Keep the plan.") · **', not X' antithesis** · **Stacked fragment headline** ("Save the change. Keep the plan.") · **Rhetorical question headline** ("What could you have by next year?") · **'Questions, answered' comma headline** ("Questions, answered") · **Cute self-aware closer** ("Okay, that's enough scrolling.") · **'Your X, your Y, or your Z' comic triad** · **Aphoristic 'future self' line** ("You won't miss it.").
- Each one's real example and fix: `get_copy_guide` with this brief's `product` and `vibe` (engine: `copy --product … --vibe …`).
- Also keep out: buzzwords (unlock, elevate, seamless…), "Whether you're A or B", "Meet X", "Trusted by thousands", "From X to Y" taglines, exclamation marks in heads.
- Law firms, consultancies, accountants & finance advisors clichés: Legalese in headlines; 'World-class' without evidence; Guarantees of outcomes (regulated); Stock 'we are passionate about justice'

The lint (audit_ui) counts these tells: 3 or more distinct ones on a page reads as AI (2% of real homepages reach 3).

Direction notes on copy:
- Blunt. Opinionated. Short.

## Never do (this direction)
- Grey-on-grey low contrast
- Multiple accent colours
- Soft shadows
- Icons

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
- Never style ONE word differently inside a headline sentence (italic, serif, colour, highlight): the #1 AI tell (0 of 30 professional templates). Use the Emphasis device above.
- No 4–6 word slogan headlines on every section. Follow the Type system's headline-copy rule (a name/label, or a full sentence with a full stop).
- Accessible: 4.5:1 text contrast, visible focus states, alt text, semantic HTML landmarks.

## Before you show the result
1. Run `audit_ui` with your code and `directionId: "monochrome-ink"`, `fonts: ["Libre Caslon Text","Hanken Grotesk","Martian Mono"]`. Fix every error and warning.
2. Check it at 375px, 768px, 1024px and 1440px: nothing overflows sideways, tap targets are 44px+, the primary CTA is reachable on mobile.
3. Tell the user which direction you used and what you'd tweak next.
