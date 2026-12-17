## Ask the client first
This page needs facts the brief doesn't give. **Before building, ask the user these in ONE message** (numbered, short, in their language), then call `decide_design` again with the request plus their answers in `content` (and the name in `brand`). If they say "you decide" or don't know, build now with the spec as it stands: every gap is a marked placeholder, never an invented fact.

1. Do you have photos: the place, the products, the people? Send them or a link (Google Drive, Instagram). _(the hero and the gallery are built round real photos; without them the page uses free stand-ins, each marked for replacing)_

---

## What TasteKit decided
Niche: **Law firms, consultancies, accountants & finance advisors** (research playbook applied; wrong? pass `niche` with the right id).

| Layer | Decision | Why |
|---|---|---|
| vibe | serious, calm, precise | one of the feels that work for law firms, consultancies, accountants & finance advisors sites, chosen for this brand (re-roll for another) |
| audience | Visitors judge credibility in seconds: who are the people, what are the credentials, who else trusts them, and how do I make contact without commitment. | from the niche research |
| goal | Book a consultation online | the action your brief names |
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
> Design DNA #12nh4k5: fonts, colour mood and section patterns were chosen for THIS brand (seeded by product + brand), so another law firms, consultancies, accountants & finance advisors gets a different combination. Pass `variant: 1, 2…` to re-roll.

## Niche: Law firms, consultancies, accountants & finance advisors
Visitors judge credibility in seconds: who are the people, what are the credentials, who else trusts them, and how do I make contact without commitment. Big firms are judged on insight/thought-leadership and people search; SME and online-service brands on clear pricing, free consultation and client logos.
- Must have: clear statement of who you help and what for, practice areas / services, named lawyers/advisors with credentials and photos, proof (client logos, rankings, case results, regulation numbers), contact / free consultation CTA with phone, insights / thought leadership, regulatory disclaimer (not legal advice, SRA/bar number, not a CPA firm)
- Niche components: people/lawyer search with filters (sector, location, language); practice-area mega-menu; attorney profile card (photo, bar admissions, languages, direct phone); consultation request form (name, matter type, brief description, consent); calendar scheduler for free call; fee/pricing tier table
- What converts: Visible phone number and one low-commitment CTA (free consultation / talk to our team); Logos and named rankings above the fold; Named people with credentials; Case studies with real metrics
- **Caution:** Advertising rules: lawyers' advertising is regulated (in Pakistan the bar councils' canons of professional conduct restrict advocates' advertising and soliciting; elsewhere bar and solicitor regulators limit testimonials and past-result claims). Treat client quotes and case results as samples for the firm to clear, add "Past results do not guarantee future outcomes", and keep "General information, not legal advice" near the footer.

Build ONLY from this spec. When something isn't covered, decide in the spirit of the direction, not from habit.

## Brief
- **Product:** Family and property law firm in Islamabad, book a consultation online
- **Audience:** Visitors judge credibility in seconds: who are the people, what are the credentials, who else trusts them, and how do I make contact without commitment.
- **Goal:** Book a consultation online
- **Feel:** serious, calm, precise
- **Theme:** light · **Motion:** subtle · **Stack:** single HTML file
- **Stated price:** Rs 10,000 · Rs 18,000 — show it in the Pricing section (the plan, what it includes, and the trial or first step), and once more beside the hero's main button. A price the client gave is content: never drop it or round it.

- **Brand (overrides defaults):** Rehman & Siddiqui Advocates

## Typography
- Display: **Basteleur** (headlines; idiosyncratic display serif, other, OFL) — Two styles: Moonlight (light, mapped to 300) and Bold (700). Odd, sharp details; 48px+ only. Self-host with @font-face (woff2). Its uncial capital A reads as a lowercase a, so "AI" reads "aI": avoid it for names with AI or other all-caps acronyms.
- Body: **Hanken Grotesk** (text & UI; neo-grotesk, google, OFL) — A less-seen Inter replacement with tighter, more Swiss feel. 400 body, 500 UI.
- Mono: **Martian Mono** (code / data / labels; wide mono, google, OFL) — Seen on bun.sh. wdth 75–112.5; great for tags and numbers.
- Why this pair: idiosyncratic Velvetyne serif (Moonlight/Bold) against a neutral grotesk
- Setting: display weight 700, tracking -0.01em, case upper · body 16px / 1.45 · labels: Hanken Grotesk 12px uppercase 0.1em
- Type scale: perfect-fifth (ratio 1.5) — Bold brand, food & beverage, fitness, creative agency
- Load:
  `<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=Hanken+Grotesk:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Martian+Mono:wght@400;500&display=swap" rel="stylesheet">`
  `<!-- Basteleur: self-host from https://gitlab.com/velvetyne/basteleur with @font-face -->`
- **Weights loaded:** Basteleur 700 · Hanken Grotesk 400/500/600 · Martian Mono 400/500. Any other weight named below means the nearest of these (no faux bold).

### Type system — Giant wordmark, then a hard drop
Measured from real templates: Gazette, Lumark, Jordon, Sweet Spot, Poster. Its exact CSS is in the Tokens block below — use it as-is.
- h1: clamp(4.5rem, 16vw, 17rem), weight 700, line-height 0.85, tracking -0.01em, UPPERCASE
- h2: clamp(1.75rem, 3vw, 2.75rem), weight 700, tracking -0.01em, UPPERCASE · body 16px / 1.45, weight 400
- Scale: Two sizes only for display: the giant hero word(s) and a modest section size. No mid-size slogans anywhere.
- **Headline copy:** Hero = the brand/product name or a 1-2 word label (may break across 2 lines, optional ® or index number). Section heads = 1-3 words, a plain noun ('Menu', 'Visit').
- Let the hero word touch or bleed past the container edge.
- Body copy stays small and calm next to it.
- **Size owners:** hero h1 → the Hero block's size (clamp(2.8rem, 6vw, 5.5rem)); footer → `visit-quote-band` sizes its own brand block (no giant footer repeat); every other heading → this system.

### Section labels — No label — plain noun heading
drop eyebrows entirely; the section heading is one plain noun ('Menu', 'Latest'). (Instead of letter-spaced tiny-caps eyebrows.)

### Emphasis — Second line / clause in muted ink
Whole second line or second sentence in --muted (or --accent), same font, same weight. Never a single word inside a line.
The ONLY emphasis device in section headlines (the hero follows its recipe, always line-level). Never italicise, recolour or swap the font of a single word inside a sentence.

Optional extra signature (once at most): **Stacked condensed caps**.
Typography rules: this pairing and the Type system already follow them (overused faces, family count, contrast axes, clamp sizes, tracking). Swapping fonts? `get_typography` with this brief's `product`, `vibe` and `directionId: "monochrome-ink"` lists them (engine: `typography --product … --vibe … --direction monochrome-ink`).
- Direction's type attitude (applied to THESE fonts): Headlines in the display font 900, very tight (-0.045em), huge.

If the user dislikes the fonts, offer these alternatives: Gloock + Hanken Grotesk · Boska + Switzer (or call get_design_spec with a new `variant`).
- Size curve (median of real sites, for every size you set, including the mobile size of each headline): 24px → 1.25 / 0 · 32px → 1.23 / 0 · 40px → 1.2 / 0 · 56px → 1.1 / -0.01em · 72px → 1.05 / -0.02em · 96px → 1 / -0.018em · 128px → 0.9 / -0.008em (line-height / tracking). Body: 16–18px at 1.5.

## Tokens
```css
:root {
  /* Brand colours: change these and every shade + token follows. */
  --primary: #C73B0E;
  --secondary: #A1620E;
  --neutral-tint: #898065;
  /* Shades (fallback values; derived live below where supported) */
  --primary-50: #FFF4F1;
  --primary-100: #FFE9E3;
  --primary-200: #FFD2C6;
  --primary-300: #FFB19C;
  --primary-400: #FF8160;
  --primary-500: #E95B35;
  --primary-600: #C73B0E;
  --primary-700: #A12A01;
  --primary-800: #7C1F01;
  --primary-900: #5A1300;
  --primary-950: #360800;
  --secondary-50: #FEF5ED;
  --secondary-100: #FBEBDD;
  --secondary-200: #F6D8BC;
  --secondary-300: #EBBE91;
  --secondary-400: #D89D60;
  --secondary-500: #C07F36;
  --secondary-600: #A1620E;
  --secondary-700: #814D02;
  --secondary-800: #643A00;
  --secondary-900: #472800;
  --secondary-950: #2A1500;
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
  --highlight: var(--primary-600);
}
@supports (color: oklch(from red l c h)) {
  :root {
    --primary-50: oklch(from var(--primary) 0.975 min(calc(c * 0.12), 0.012) h);
    --primary-100: oklch(from var(--primary) 0.95 min(calc(c * 0.22), 0.025) h);
    --primary-200: oklch(from var(--primary) 0.9 min(calc(c * 0.42), 0.053) h);
    --primary-300: oklch(from var(--primary) 0.83 min(calc(c * 0.66), 0.096) h);
    --primary-400: oklch(from var(--primary) 0.74 min(calc(c * 0.88), 0.161) h);
    --primary-500: oklch(from var(--primary) 0.65 min(calc(c * 1), 0.223) h);
    --primary-600: var(--primary);
    --primary-700: oklch(from var(--primary) 0.47 min(calc(c * 0.92), 0.161) h);
    --primary-800: oklch(from var(--primary) 0.39 min(calc(c * 0.8), 0.133) h);
    --primary-900: oklch(from var(--primary) 0.31 min(calc(c * 0.68), 0.106) h);
    --primary-950: oklch(from var(--primary) 0.22 min(calc(c * 0.55), 0.075) h);
    --secondary-50: oklch(from var(--secondary) 0.975 min(calc(c * 0.12), 0.016) h);
    --secondary-100: oklch(from var(--secondary) 0.95 min(calc(c * 0.22), 0.033) h);
    --secondary-200: oklch(from var(--secondary) 0.9 min(calc(c * 0.42), 0.07) h);
    --secondary-300: oklch(from var(--secondary) 0.83 min(calc(c * 0.66), 0.125) h);
    --secondary-400: oklch(from var(--secondary) 0.74 min(calc(c * 0.88), 0.165) h);
    --secondary-500: oklch(from var(--secondary) 0.65 min(calc(c * 1), 0.145) h);
    --secondary-600: var(--secondary);
    --secondary-700: oklch(from var(--secondary) 0.47 min(calc(c * 0.92), 0.104) h);
    --secondary-800: oklch(from var(--secondary) 0.39 min(calc(c * 0.8), 0.087) h);
    --secondary-900: oklch(from var(--secondary) 0.31 min(calc(c * 0.68), 0.069) h);
    --secondary-950: oklch(from var(--secondary) 0.22 min(calc(c * 0.55), 0.049) h);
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
  --font-display: "Basteleur", Georgia, serif;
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
  --text-hero: clamp(4.5rem, 16vw, 17rem);
}
body { background: var(--bg); color: var(--text); font-family: var(--font-body); font-size: var(--text-base); -webkit-font-smoothing: antialiased; }
h1, .display { font-family: var(--font-display); font-size: clamp(4.5rem, 16vw, 17rem); font-weight: 700; line-height: 0.85; letter-spacing: -0.01em; text-transform: uppercase; text-wrap: balance; font-synthesis: none; }
h2 { font-family: var(--font-display); font-size: clamp(1.75rem, 3vw, 2.75rem); font-weight: 700; line-height: 1.05; letter-spacing: -0.01em; text-transform: uppercase; text-wrap: balance; font-synthesis: none; }
body { font-size: 16px; font-weight: 400; line-height: 1.45; }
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
- **Text on a filled shade** (bands, chips, buttons; body text needs 4.5:1): primary 50–500 → --text (≥5.1:1); 600–950 → white (≥5.1:1). Secondary 50–500 → --text (≥5.3:1); 600–950 → white (≥4.9:1).
- Two brand colours, each with 11 shades: --primary = #C73B0E (sits on primary-600); --secondary = #A1620E (sits on secondary-600). Greys come from `--neutral-*`.
- Use shades by step: `--primary-500`, `--primary-100` for a tinted panel, `--neutral-200` for rules. Semantic tokens (--bg, --text, --accent…) already point at the right steps.
- To re-theme, change only `--primary` / `--secondary`: all shades and tokens follow. If the new colour is much lighter or darker, re-run the palette so text contrast stays checked.
- Never add colours outside these scales.
- --border is the ink (Monochrome Ink draws in ink outlines, not pale hairlines).

### Colour system — Accent with one job
Accent share of the page: **1-3%** (measured on Koombi, Mova, Agencieos, Digest 128).
- Pick ONE job for the accent (primary buttons, OR tags, OR stat units, OR hover states) and use it nowhere else.
- A second colour, if any, gets one different job (e.g. sale badge only).
- No accent-tinted section backgrounds.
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
- **Bar (autohide):** 48–56px, edge to edge, sticky; translates up by its height after the reader scrolls down 80px+, comes back on any scroll up or when focus enters it.
- **This brief adds:** the phone number as a tel: link and a 'Book a consultation' button; today's hours in words ('Open until 11pm'); a language switch with each language named in itself (English / اردو), lang + hreflang.
- **Phone (drawer):** closed: Logo left, Menu right; hides on scroll down like the desktop bar. Open: close → links as 56px rows → the action at the bottom. Hiding the bar while the menu is open or while focus is inside it; always show it when focused or open.
- **Every header:** skip link first; <header><nav aria-label="Main">, aria-current="page" marked by more than colour; menu = <button aria-expanded aria-controls> that turns into Close in place; overlays trap focus, close on Esc, return focus, lock scroll; dropdowns open on click/Enter, never hover-only; 44px targets; the main action stays in the phone bar; scroll-padding-top = bar height.
Full recipe: `get_nav_catalog({ id: "slim-autohide" })`. Others: `utility-strip`, `ruled-classic`.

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

Other heroes that fit (switch with `hero: "<id>"`): **Serif in the sky** (`atmosphere-sky-serif`, Atmospheric centred serif) · **Claim with a ruled number row** (`claim-big-numbers-rule`, Claim with a proof shelf). Browse all 29 in the Hero Lab or with `get_hero_catalog`.

## Page composition (landing page, Law firms, consultancies, accountants & finance advisors)
- Grid: **Baseline 4px rhythm** — All vertical spacing multiples of 8 on 4 baseline; strict type scale.
- Rhythm: **Dense / airy alternation** — Tight info-heavy sections alternate with one-sentence full-viewport breathers.

1. **nav — Slim bar that steps aside (Floating and over the hero)** (`slim-autohide`)
   Built from the **Nav** block (above the hero).
2. **hero — Flow line through the headline (Connected diagram)** (`diagram-flow-line`)
   Full recipe in the **Hero** block below.
3. **proof — Accreditation badges in footer zone** (`proof-accreditation-badges`)
   Four monochrome badges 64px high in one row above legal text, each linking to its own page; only real ones that apply to this business in its own country (a bar enrolment, a medical council or charity registration, a regulator licence, a real rating). Never borrowed US charity seals. 375px: 2x2 wrap.
   **Must include for this niche:** proof (client logos, rankings, case results, regulation numbers)
   ```
   [Registration no.][Regulator][Rating body][Membership]
   ```
4. **features — Hairline spec grid (Editorial list)** (`hairline-spec-grid`)
   Built from the **Features** block below.
   **Must include for this niche:** practice areas / services
5. **process — Track it like an order (Where you are now)** (`status-tracker`)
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
10. **stats — A line of years (Numbers over time)** (`milestone-line`)
   Built from the **Stats** block below.
11. **gallery — One featured case, the rest as a list (Few cases, told big)** (`feature-plus-list`)
   Built from the **Work** block below.
12. **pricing — Fee schedule (A price list)** (`fee-schedule`)
   Built from the **Pricing** block below.
13. **faq — Answers signed by the expert (Answered by people)** (`signed-answers`)
   Built from the **FAQ** block below.
14. **cta — Three-path closing CTA** (`three-path-final-cta`)
   Closing section offers three buttons: talk to a person, learn the approach, start now - catering to different readiness levels.
15. **contact-booking — Choose the person, then the time (Book a time)** (`provider-first`)
   Built from the **Contact** block below.
   **Must include for this niche:** contact / free consultation CTA with phone
16. **footer — Quote band, then the facts (Visit and hours)** (`visit-quote-band`)
   Built from the **Footer** block below.

**Section code (build from it).** Each of these sections has working HTML/CSS in the TasteKit lab, desktop and phone. Fetch it before building the section and keep its composition, with this spec's tokens and the client's content: `get_section_code({ ids: "slim-autohide,diagram-flow-line,hairline-spec-grid,status-tracker" })`, `get_section_code({ ids: "partner-profiles,newspaper-columns,milestone-line,feature-plus-list" })`, `get_section_code({ ids: "fee-schedule,signed-answers,provider-first,visit-quote-band" })` (engine: `code slim-autohide,diagram-flow-line,hairline-spec-grid,status-tracker,partner-profiles,newspaper-columns,milestone-line,feature-plus-list,fee-schedule,signed-answers,provider-first,visit-quote-band`).

Each section uses a DIFFERENT pattern on purpose. Don't swap them back to the generic version (centered hero + two buttons, 3 icon cards, testimonial cards, 3 boxed pricing cards with a glowing middle one). Leave out sections the brand has no real content for.
**Anti-template:** Do NOT default to a grid of 3 or 6 identical icon+title+text feature cards. Show features as product moments.

## Stats — A line of years (`milestone-line`, Numbers over time)
Why: made for this kind of business; matches the feel (established, warm, editorial); the numbers are a history; the brief points at it. A horizontal timeline of 5–8 years, each with one number and a short line ('2009 · 1 clinic, 3 chairs'), so the count reads as a history rather than a boast.
- **Each figure:** Year 13px mono above the rule; number 40–48px under it; one line of 6–10 words. **Honest:** Real years and real counts; don't skip the bad years if the line implies steady growth. Unit and period on every figure; no '10K+' habit. **Needs:** the real figures, each with unit, period and source; the years and a count for each; none to give, drop the section.
- **Phone (swipe-row):** 1) head 2) the years as a swipe row along the rule 3) count ('3 / 7') 4) the latest year highlighted first. Eight years on 335px leave 40px each; swipe them, don't shrink them.
Full recipe: `get_stats_catalog({ id: "milestone-line" })`. Others: `ruled-row`, `sentence-figures`.

## Work — One featured case, the rest as a list (`feature-plus-list`, Few cases, told big)
Why: made for this kind of business. The newest or strongest project gets a large picture with its story in three lines; beside or under it, the next five projects as a compact list with thumbnails, so one is read and the others are found.
- **Honest:** their own films, credited; posters and captions, no autoplay on phones. **Needs:** real photos of each, one ratio and light.
- **Phone (one-col):** featured picture → tag, title and story → the list rows with thumbnails; never sideways page scroll.
Full recipe: `get_work_catalog({ id: "feature-plus-list" })`. Others: `reel-grid`, `index-hover-preview`.

## Features — Hairline spec grid (`hairline-spec-grid`, Editorial list)
Why: made for this kind of business; matches the feel (minimal, precise, technical). A headline and a short paragraph side by side, one object or render under them on a faint grid, and six features in a 3×2 grid split only by hairlines, each with a small line icon, a title and two lines.
- **Each feature:** Line icon 20px (stroke matches the type weight), title 16px semibold, two lines 14px muted. **Holds** 6–9. 
- **Phone (two-up):** 1) label 2) headline 3) paragraph + button 4) the object (optional, small) 5) the grid. All: nothing pins or depends on hover; the head and first feature on the first screen; 6+ items swipe (84% cards, scroll-snap, a count) or show 4 + 'Show all'; 48px tab/accordion rows with the visual under the open one; crop UI to the proof, 12px+ inside; numbers fit 320px; photos get a phone crop; bento spans reset to full width.
Full recipe (layers, grid, type, wireframe, phone plan): `get_features_catalog({ id: "hairline-spec-grid" })`. Others: `numbered-pillars`, `artifact-cards`.

## How it works — Track it like an order (`status-tracker`, Where you are now)
Why: made for this kind of business; matches the feel (trustworthy, clear, practical); visitors will want to follow their own case. The process shown as the tracker the customer will see after they start: phases listed with Done, Now and Next chips, the current one expanded in a card with its dates and who is on it.
- **Each step:** A phase row: name, a chip (Done ✓ / In progress / Next), the date it finished or is due; the open card: what's happening now, who (a name and photo), expected date, what we need from you. 4–6 steps, each something that happens with who does it and how long (never "Discover / Design / Deliver"); the total time in the head. **Needs:** the real steps, who does each and how long.
- **Phone (stack):** 1) head 2) the tracker panel full width 3) phases as rows with chips 4) the open card under its phase row. Status shown only by chip colour fails on phones in sunlight and for colour-blind users; always write the word.
Full recipe and phone rules: `get_process_catalog({ id: "status-tracker" })`. Others: `serif-steps-photo`, `week-gantt`.

## Testimonials — Newspaper columns (`newspaper-columns`, Set like print)
Why: made for this kind of business; matches the feel (editorial, classic, literary). Three quotes set like a newspaper page: each with its own serif headline taken from the quote, a dateline, and its text in justified columns with rules between, under a masthead line.
- **Each testimonial:** A serif headline of 3–6 words lifted from the quote ('Nine days instead of two'), a dateline in caps ('KARACHI, MARCH'), 6–10 lines of the quote justified with a drop cap, the name and context in italic. **Holds** 3–4, long quotes. **Needs:** real quotes with names.
- **Phone (stack):** 1) masthead 2) each article: headline, dateline, quote, name. All: head + one whole testimonial on the first screen; quotes 16–18px; nothing rotates (swipe rows with scroll-snap, a peek, a count and buttons); pickers become a 44px swipe row right above the quote; walls show 4–6 then 'Show more'; names stay with their quote, portraits cropped on the face; video = poster + 48px play + text quote; scores keep source and count; nothing depends on hover.
Full recipe (layers, grid, type, wireframe, phone plan): `get_testimonials_catalog({ id: "newspaper-columns" })`. Others: `result-cards`, `giant-quote`.

## Team — Partner profiles in ruled rows (`partner-profiles`, Credentials first)
Why: made for this kind of business; matches the feel (serious, trustworthy, structured). Each partner in a wide ruled row: a sober portrait, name, title, bar enrolment with year, practice areas, education, and direct email and phone; the firm's seniority reads top to bottom.
- **Honest:** real names, roles, credentials; never stock or AI faces. **Needs:** the real bar enrolments and qualifications; each person's speciality.
- **Phone (sheet-list):** head → partners as rows: face, name, title, enrolment → tap for the full profile sheet with areas and contacts.
Full recipe: `get_team_catalog({ id: "partner-profiles" })`. Others: `spotlight-slider`, `credits-roster`.

## Pricing — Fee schedule (`fee-schedule`, A price list)
Why: made for this kind of business; matches the feel (trustworthy, precise, honest); the brief points at it. Fees set out like a well-made document: each fee as a ruled row with what it is, when you pay it and how much, then two short lists of what's included and what isn't.
- **Each price:** Row: the fee's name (semibold), one sentence of what it covers, when it's paid ('on signing', 'monthly', 'on completion'), the amount or rate at the right ('Rs 150,000' or '1% of the sale price'). Real numbers with currency and period; say what's included and what isn't; at most one pick, with the reason; the button names the plan. **Needs:** the real prices, with currency, period and what's included.
- **Phone (stack):** 1) head 2) each fee row (name, amount, when, sentence) 3) included 4) not included 5) the fine print. Three inner columns at 375px wrap every word; restack each row.
Full recipe and phone rules: `get_pricing_catalog({ id: "fee-schedule" })`. Others: `starting-at`, `split-two`.

## FAQ — Answers signed by the expert (`signed-answers`, Answered by people)
Why: made for this kind of business; matches the feel (trustworthy, calm, serious); a named person can stand behind the answers. Each answer carries who wrote it (face, name, credential) and when it was last reviewed, so health, legal and money answers read as advice from a person, not a website.
- **Answers:** Medically or legally careful: what it usually is, what changes it, when to see someone; never a promise; a review date on every one. Real questions only, answer first. Each a <button aria-expanded> in a heading (Enter/Space, never hover), answers kept in the HTML; FAQPage JSON-LD only for questions shown. **Needs:** a named person (face, role, credential) who answers; no real questions, no section.
- **Phone (accordion):** 1) title 2) the expert (64px face, name, credential, review date) 3) rows 4) book button. The review date and credential are the point; never drop them on phones to save space.
Full recipe: `get_faq_catalog({ id: "signed-answers" })`. Others: `ruled-accordion`, `policy-table`.

## Contact — Choose the person, then the time (`provider-first`, Book a time)
Why: the visitor books a time. Cards for each doctor, stylist or trainer (real photo or initials, speciality, languages, fee) with their next three free slots as buttons; picking a slot opens the short booking form.
- **Channels:** only email, phone, WhatsApp, address, hours, booking calendar; invent none. Promise: "We reply within [fill in]".
- **Form:** labels, autocomplete, tel/email types, inline errors, privacy note, success/error states, honeypot.
- **Phone (date-strip):** head → speciality chips (wrap) → provider cards one per row: face, name, speciality, fee; 44px+ taps.
Full recipe: `get_contact_catalog({ id: "provider-first" })`. Others: `viewing-slots`, `person-and-form`.

## Footer — Quote band, then the facts (`visit-quote-band`, Visit and hours)
Why: made for this kind of business; matches the feel (calm, natural, quiet); people visit you, so the address and hours lead. A wide nature photo band carries one short quote; the dark footer under it puts the main action ('Book a consultation') in large type opposite the logo, then four columns: about, opening hours, address and own channels.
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
### Motion system — Editorial quiet
Easing: cubic-bezier(.215,.61,.355,1) or plain ease. Duration: 150-300ms, nothing longer except a 1s chart transition. What moves: link underlines, colour, nav pill radius, data graphics responding to scroll. What never moves: headlines, images on scroll, the cursor, the page (native scroll). Signature moment: a sticky graphic that updates while captions scroll past.
Seen on: pudding.cool, itsnicethat.com, acnestudios.com, ableton.com.
- **One easing for the whole page:** `cubic-bezier(.215,.61,.355,1)`. Exits are faster than entrances (≈ ⅓ of the entrance time).
- Measured on 631 professional interactions: hovers 300–600ms (median 500), clicks 262–475ms (median 300). Text and images may take 0.8–1.2s; UI feedback never more than 300ms.
- Reveal 1–3 moments per page, not every section. Above-the-fold content is visible on first paint (animate it on load only if it stays readable, never from opacity 0 waiting for scroll).
- Hover: change something INSIDE a still frame (label roll, fill sweep, image zoom 1.03–1.1 inside overflow:hidden), not lift + shadow on the card.

Use exactly these patterns (3; each one's reduced-motion plan and "don't use for" come with its code):
- **Underline draws in, exits the other way** (`link-underline-draw`, subtle) · measured: duration_ms 400 · easing cubic-bezier(.65,0,.35,1) · distance scaleX 0 -> 1, origin left on enter / right on leave
- **Sticky media with scrolling captions** (`sticky-media-swap`, subtle) · measured: duration_ms 600 · easing cubic-bezier(.65,0,.35,1) · distance crossfade only · stagger_ms 0
- **Header hides on scroll down, returns on scroll up** (`header-hide-on-scroll`, subtle) · measured: duration_ms 300 · easing cubic-bezier(.4,0,.2,1) · distance translateY(-100%) · threshold_px 8

#### Direction signature: Infinite marquee (`marquee`, subtle)
Logo strips, slogans between sections.
Code: fetch `marquee` with `get_motion_recipes` (listed in the fetch line below).

**Get the code before you build:** call `get_motion_recipes` with `ids: ["link-underline-draw", "sticky-media-swap", "header-hide-on-scroll", "marquee"]` (engine: `recipes link-underline-draw sticky-media-swap header-hide-on-scroll marquee`). Use it as-is; tune only the knobs it names.

Motion never-do (habits that read as AI-generated; the full list comes with that call): the system rules above, and
- Numbers that count up from 0 on every stat - pros keep the real value in the HTML, use tabular-nums, and either do not animate or ease from ~80%.
- Floating gradient blobs (purple/blue) drifting behind the hero - no measured award site in this sweep used them; ambient motion there is static grain (Lemaire) or one slow linear shine (Mercury).
- Bouncy/elastic easing on menus, modals and data - overshoot is reserved for playful objects; menus use 120-300ms no-overshoot curves (Linear, Mercury).

## Imagery — 11 images (budget 1–11)
Measured on real homepages — law and advisory firms: mostly type, at most 3 real photos (the people, the office, the city); trimmed because the brand reads quiet. Strong pages leave 30–50% of sections with no photo; raised to 11 because the chosen recipes need that many (pick photo-free recipes to stay leaner). More is not better: an image in every card is the AI-template look.
The chosen recipes are built on 8 of these (case-study 3, story 4, footer 1): plan for all of them, or give a whole row its own fallback (drawn thumbs, the hero's "Without the asset" plan, the placeholder frame); never half a row.

| Section | Images | What the photo shows | Search query | Aspect |
|---|---|---|---|---|
| case-study | 3 | one photo per case or item: the sticky column swaps to it as that item's text scrolls past | `law firms consultancies accountants finance` | 3:2 wide + one 4:5 detail |
| story | 4 | a small grid of photos of the work itself per chapter | as case-study | 3:2 |
| gallery | 3 | Editorial photography and illustration for insights (rather than gavel/scales imagery) | as case-study | mix 3:2 and 4:5 (never all square) |
| footer | 1 | a calm, wide photo of the place or its surroundings (the band the footer's text sits on) | as case-study | wide (21:9 on desktop, 4:5 crop on phones), calm area where the text sits |

No photos in: hero, proof, features, process, testimonials, stats, pricing, cta, team, faq, contact-booking. Carry those with type, colour and the graphic language below.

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
- **No photos from the client (none in the brief):** free photos can't show THIS business. In case-study, story, gallery, footer, use honest stand-ins (the material, the city, the street, captioned as stand-ins; items and cases labelled "Sample"; a named city, area or landmark: Wikimedia Commons, with author and licence credited) or the placeholder frame with its `data-replace` label, or the row's own fallback; never a stock interior, team, project or item passed off as theirs.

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

## Background — Paper grain (`paper-grain`, Paper & print)
Whole page (under every section); static. Why: real sites in this niche use this surface.
- **Text:** --text, no scrim, 4.5:1. **Phone:** the same grain at 7%.
Code: `get_background_catalog({ id: "paper-grain" })`. Or: `marble`.

Direction notes on imagery:
- High-contrast black and white photos, or none.

## Copy
Measured on 43 real homepages vs AI-generated pages: AI copy gives itself away by its SHAPE, not its words.

Use the user's real content first:
> Rehman & Siddiqui Advocates is a family and property law firm in Islamabad. No logo yet, wordmark is fine. Family law: khula and divorce, child custody and guardianship, maintenance, inheritance (wirasat). Property law: buying checks (title and fard verification), transfer, possession disputes, partition among heirs, rent disputes. Partners: Barrister Ayesha Rehman, family law, called to the bar in 2008. Mr. Bilal Siddiqui, Advocate High Court, property, practising since 2005. Courts: Islamabad district courts and Islamabad High Court. Address: Office 5, 2nd floor, Saeed Plaza, Blue Area, Islamabad. Hours: Monday to Friday 9 am to 6 pm, Saturday by appointment. Book a consultation online: https://cal.example/rs-advocates (choose 30 or 60 minutes, in office or video call). Phone: 051 2804 377. Email: consult@rsadvocates.example. Fees: first consultation Rs 10,000 for 30 minutes, Rs 18,000 for 60 minutes, fixed, paid at booking. Case fees are quoted in writing after the first meeting. How it works: book a slot, send the documents you have (by email or WhatsApp after booking), the meeting: options, likely timeline and costs, a written fee quote if you want us to act. Promise: every consultation is confidential; Urdu or English. Testimonials: none, the Pakistan Bar Council's rules discourage them and clients' matters are private. Photos: Bilal Siddiqui portrait https://images.unsplash.com/photo-1560250097-0b93528c311a ; Ayesha Rehman portrait https://images.unsplash.com/photo-1573496359142-b8d87734a5a2 ; the library https://images.unsplash.com/photo-1505664194779-8beaceb93744 ; signing a document https://images.unsplash.com/photo-1450101499163-c8848c66ca85 ; statue of justice in the office https://images.unsplash.com/photo-1589829545856-d10d557cf95f ; the office corridor https://images.unsplash.com/photo-1497366216548-37526070297c ; add ?auto=format&fit=crop&w=1600&q=80 to each.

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
- **Law firms, consultancies, accountants & finance advisors voice:** calm, precise, plain-english, authoritative-without-jargon. Lead with the client's question ('Should I hire a...?') then answer; Outcome and metric in case studies; Named people, titles and jurisdictions.

### Patterns to use (real sites)
- **benefit-verb-object-number** — Feature heads as verb + object + one number with its unit. Template: `{Verb} {object} {in/at/up to} {number}{unit}` _(seen on Mercury, Mercury, Monzo)_
- **section-head-full-sentence** — Brand/argument sections use a complete sentence of 6-11 words that makes one checkable claim. 39% of real heads are full sentences; real section-head median is 4 words vs 2 in the AI sample. Template: `{We/Product} {verb} {specific object} {qualifier}.` _(seen on Parsley Health, Basecamp, GiveDirectly)_
- **section-head-plain-label** — Utility and feature sections use the label a visitor scans for - the feature's real name or a plain noun - without a full stop. Template: `{Feature or section name as the customer says it}` _(seen on Resend, Counter Culture Coffee, Monmouth Coffee)_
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
1. Run `audit_ui` with your code and `directionId: "monochrome-ink"`, `fonts: ["Basteleur","Hanken Grotesk","Martian Mono"]`. Fix every error and warning.
2. Check it at 375px, 768px, 1024px and 1440px: nothing overflows sideways, tap targets are 44px+, the primary CTA is reachable on mobile.
3. Tell the user which direction you used and what you'd tweak next.
