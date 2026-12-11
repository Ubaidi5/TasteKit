# TasteKit spec — Hisaab AI

**Brief:** "Hisaab AI, an AI bookkeeping app for Pakistani freelancers, reads bank SMS and invoices, files your tax summary, free trial then Rs 1,500 a month, bold and futuristic"

**Command (variant 0):**

```
node tastekit-mcp/dist/cli.js decide "Hisaab AI, an AI bookkeeping app for Pakistani freelancers, reads bank SMS and invoices, files your tax summary, free trial then Rs 1,500 a month, bold and futuristic"
```

(Variants 1 and 2 were also run; all three matched the same niche, so variant 0 was kept. See NOTES.md.) The engine answer follows verbatim.

---

## What TasteKit decided
Niche: **Law firms, consultancies, accountants & finance advisors** (research playbook applied).

| Layer | Decision | Why |
|---|---|---|
| vibe | bold, futuristic | the words you used |
| audience | Visitors judge credibility in seconds: who are the people, what are the credentials, who else trusts them, and how do I make contact without commitment. | from the niche research |
| goal | Book a free consultation | what converts in this niche: Visible phone number and one low-commitment CTA (free consultation / talk to our team) |
| pageType | Landing page | fits what this kind of business needs |
| motion | subtle | trust comes from calm here; one signature moment is still allowed if you ask |
| theme | you decide | the direction's own default |
| style | none | most brands read best without a visual effect |
| direction | Swiss Editorial (swiss-editorial) | proven in this niche (law-consulting) |

Don't ask the user to confirm these before building: build, then show the page and this table. They can change any line in one sentence ("darker", "less motion", "more playful") or ask for another take (`variant: 1, 2…`). The runner-up direction is **Monochrome Ink** (`monochrome-ink`).

---

# Design spec — Swiss Editorial × Law firms, consultancies, accountants & finance advisors
> Grid-strict, typographic, confident. The type is the design.
> Feeling to aim for: A printed design annual or a Swiss poster translated to the web.
> Design DNA #1rk2vuu: fonts, colour mood and section patterns were chosen for THIS brand (seeded by product + brand), so another law firms, consultancies, accountants & finance advisors gets a different combination. Pass `variant: 1, 2…` to re-roll.

## Niche: Law firms, consultancies, accountants & finance advisors
Visitors judge credibility in seconds: who are the people, what are the credentials, who else trusts them, and how do I make contact without commitment. Big firms are judged on insight/thought-leadership and people search; SME and online-service brands on clear pricing, free consultation and client logos.
- Must have: clear statement of who you help and what for, practice areas / services, named lawyers/advisors with credentials and photos, proof (client logos, rankings, case results, regulation numbers), contact / free consultation CTA with phone, insights / thought leadership, regulatory disclaimer (not legal advice, SRA/bar number, not a CPA firm)
- Niche components: people/lawyer search with filters (sector, location, language); practice-area mega-menu; attorney profile card (photo, bar admissions, languages, direct phone); consultation request form (name, matter type, brief description, consent); calendar scheduler for free call; fee/pricing tier table
- What converts: Visible phone number and one low-commitment CTA (free consultation / talk to our team); Logos and named rankings above the fold; Named people with credentials; Case studies with real metrics

Build ONLY from this spec. When something isn't covered, decide in the spirit of the direction, not from habit.

## Brief
- **Product:** Hisaab AI, an AI bookkeeping app for Pakistani freelancers, reads bank SMS and invoices, files your tax summary, free trial then Rs 1,500 a month, bold and futuristic
- **Audience:** Visitors judge credibility in seconds: who are the people, what are the credentials, who else trusts them, and how do I make contact without commitment.
- **Goal:** Book a free consultation
- **Feel:** bold, futuristic
- **Theme:** light · **Motion:** subtle · **Stack:** single HTML file

## Typography
- Display: **Basteleur** (headlines; idiosyncratic display serif, other, OFL) — Two styles: Moonlight (light, mapped to 300) and Bold (700). Odd, sharp details; 48px+ only. Self-host with @font-face (woff2).
- Body: **Hanken Grotesk** (text & UI; neo-grotesk, google, OFL) — A less-seen Inter replacement with tighter, more Swiss feel. 400 body, 500 UI.
- Why this pair: idiosyncratic Velvetyne serif (Moonlight/Bold) against a neutral grotesk
- Setting: display weight 300, tracking -0.01em, case upper · body 16px / 1.55 · labels: Hanken Grotesk 12px uppercase 0.1em
- Type scale: perfect-fifth (ratio 1.5) — Bold brand, food & beverage, fitness, creative agency
- Load:
  `<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=Hanken+Grotesk:ital,wght@0,400;0,500;0,600;1,400;1,500&display=swap" rel="stylesheet">`
  `<!-- Basteleur: self-host from https://gitlab.com/velvetyne/basteleur with @font-face -->`

### Type system — Two-line split headline
Measured from real templates: Modévo, Jordon, Poster, Lumark. Its exact CSS is in the Tokens block below — use it as-is.
- h1: clamp(3rem, 9vw, 8.5rem), weight 300, line-height 0.9, tracking -0.01em, UPPERCASE
- h2: clamp(2rem, 4vw, 3.5rem), weight 300, tracking -0.01em · body 16px / 1.55, weight 400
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
- Direction's type attitude (applied to THESE fonts): Headlines in the display font at weight 400, never bold. Emphasis is a whole line in muted ink — never one italic word inside a headline.

If the user dislikes the fonts, offer these alternatives: Imbue + Supreme · Mona Sans + Mona Sans (or call get_design_spec with a new `variant`).
- Size curve (median of real sites, for every size you set, including the mobile size of each headline): 24px → 1.25 / 0 · 32px → 1.23 / 0 · 40px → 1.2 / 0 · 56px → 1.1 / -0.01em · 72px → 1.05 / -0.02em · 96px → 1 / -0.018em · 128px → 0.9 / -0.008em (line-height / tracking). Body: 16–18px at 1.5.

## Tokens
```css
:root {
  /* Brand colours: change these and every shade + token follows. */
  --primary: #2F6050;
  --secondary: #78472A;
  --neutral-tint: #6A887A;
  /* Shades (fallback values; derived live below where supported) */
  --primary-50: #F2F8F6;
  --primary-100: #E6F1ED;
  --primary-200: #CFE4DB;
  --primary-300: #AFD0C3;
  --primary-400: #8AB6A6;
  --primary-500: #699B8A;
  --primary-600: #4F806F;
  --primary-700: #2F6050;
  --primary-800: #284D41;
  --primary-900: #19372D;
  --primary-950: #082018;
  --secondary-50: #FCF5F1;
  --secondary-100: #F9EBE4;
  --secondary-200: #F1D8CB;
  --secondary-300: #E4BEA9;
  --secondary-400: #D09E83;
  --secondary-500: #B78163;
  --secondary-600: #9A6649;
  --secondary-700: #78472A;
  --secondary-800: #603A24;
  --secondary-900: #462816;
  --secondary-950: #2A1406;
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
    --primary-50: oklch(from var(--primary) 0.975 min(calc(c * 0.12), 0.035) h);
    --primary-100: oklch(from var(--primary) 0.95 min(calc(c * 0.22), 0.072) h);
    --primary-200: oklch(from var(--primary) 0.9 min(calc(c * 0.42), 0.156) h);
    --primary-300: oklch(from var(--primary) 0.83 min(calc(c * 0.66), 0.164) h);
    --primary-400: oklch(from var(--primary) 0.74 min(calc(c * 0.88), 0.146) h);
    --primary-500: oklch(from var(--primary) 0.65 min(calc(c * 1), 0.128) h);
    --primary-600: oklch(from var(--primary) 0.56 min(calc(c * 1), 0.11) h);
    --primary-700: var(--primary);
    --primary-800: oklch(from var(--primary) 0.39 min(calc(c * 0.8), 0.077) h);
    --primary-900: oklch(from var(--primary) 0.31 min(calc(c * 0.68), 0.061) h);
    --primary-950: oklch(from var(--primary) 0.22 min(calc(c * 0.55), 0.043) h);
    --secondary-50: oklch(from var(--secondary) 0.975 min(calc(c * 0.12), 0.013) h);
    --secondary-100: oklch(from var(--secondary) 0.95 min(calc(c * 0.22), 0.028) h);
    --secondary-200: oklch(from var(--secondary) 0.9 min(calc(c * 0.42), 0.058) h);
    --secondary-300: oklch(from var(--secondary) 0.83 min(calc(c * 0.66), 0.105) h);
    --secondary-400: oklch(from var(--secondary) 0.74 min(calc(c * 0.88), 0.174) h);
    --secondary-500: oklch(from var(--secondary) 0.65 min(calc(c * 1), 0.171) h);
    --secondary-600: oklch(from var(--secondary) 0.56 min(calc(c * 1), 0.147) h);
    --secondary-700: var(--secondary);
    --secondary-800: oklch(from var(--secondary) 0.39 min(calc(c * 0.8), 0.102) h);
    --secondary-900: oklch(from var(--secondary) 0.31 min(calc(c * 0.68), 0.081) h);
    --secondary-950: oklch(from var(--secondary) 0.22 min(calc(c * 0.55), 0.057) h);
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
  --font-display: "Basteleur", Georgia, serif;
  --font-body: "Hanken Grotesk", system-ui, sans-serif;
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
  --text-sm: 0.708rem;
  --text-base: 1.063rem;
  --text-lg: 1.594rem;
  --text-xl: 2.391rem;
  --text-2xl: 3.586rem;
  --text-3xl: 5.379rem;
  --text-4xl: 8.068rem;
  --text-hero: clamp(3rem, 9vw, 8.5rem);
}
body { background: var(--bg); color: var(--text); font-family: var(--font-body); font-size: var(--text-base); -webkit-font-smoothing: antialiased; }
h1, .display { font-family: var(--font-display); font-size: clamp(3rem, 9vw, 8.5rem); font-weight: 300; line-height: 0.9; letter-spacing: -0.01em; text-transform: uppercase; text-wrap: balance; font-synthesis: none; }
h2 { font-family: var(--font-display); font-size: clamp(2rem, 4vw, 3.5rem); font-weight: 300; line-height: 1; letter-spacing: -0.01em; text-wrap: balance; font-synthesis: none; }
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
- Two brand colours, each with 11 shades: --primary = #2F6050 (sits on primary-700); --secondary = #78472A (sits on secondary-700). Greys come from `--neutral-*`.
- Use shades by step: `--primary-500`, `--primary-100` for a tinted panel, `--neutral-200` for rules. Semantic tokens (--bg, --text, --accent…) already point at the right steps.
- To re-theme, change only `--primary` / `--secondary`: all shades and tokens follow. If the new colour is much lighter or darker, re-run the palette so text contrast stays checked.
- Never add colours outside these scales.
- Colour system "Depth from close tones": no accent hue — ink and paper only. --primary (#2F6050) moves to --highlight (focus rings, one tiny detail at most).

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

## Nav — Slim bar that steps aside (`slim-autohide`, Floating and over the hero)
Why: made for this kind of business. A slim bar (48–56px) that slides away when the reader scrolls down and returns the moment they scroll up, with a thin reading-progress line on long pages: the header for long reads and case studies.
- **Bar (autohide):** 48–56px, edge to edge, sticky; translates up by its height after the reader scrolls down 80px+, comes back on any scroll up or when focus enters it.
- **This brief adds:** the phone number as a tel: link and a Book button.
- **Phone (drawer):** closed: Logo left, Menu right; hides on scroll down like the desktop bar. Open: close → links as 56px rows → the action at the bottom. Hiding the bar while the menu is open or while focus is inside it; always show it when focused or open.
- **Every header:** skip link first; <header><nav aria-label="Main">, aria-current="page" marked by more than colour; menu = <button aria-expanded aria-controls> that turns into Close in place; overlays trap focus, close on Esc, return focus, lock scroll; dropdowns open on click/Enter, never hover-only; 44px targets; the main action stays in the phone bar; scroll-padding-top = bar height.
Full recipe: `get_nav_catalog({ id: "slim-autohide" })`. Others: `ruled-classic`, `utility-strip`.

## Hero — Light headline beside glass art (`abstract-glass-column`)
Family: **Abstract art split**: Light headline on one side, one abstract form (gradient sphere, glass column, 3D shape) on the other, logos underneath.
Why: made for this kind of business; matches the feel (futuristic, premium, minimal).

Thin headline with an italic second line on the left over a pale page; on the right, one abstract form (gradient sphere behind vertical glass columns); a button with a hard shadow and a trust score under it.

```
Visionary           ||(sphere)||
Intelligence (it.)  ||        ||
copy
[Free consultation] (oo) 4.5
```

- **Composition:** split · **Depth:** side-by-side · **Subject:** abstract
- **Layers, back to front:** 1) pale page 2) abstract art (CSS: radial gradient sphere + repeating-linear-gradient columns with backdrop blur) 3) headline + copy + button + trust 4) logo row
- **Assets:** No photos needed: the hero is type, CSS art or a diagram.
- **Headline type:** wide light grotesk (300) · clamp(3rem, 6vw, 5.5rem) · line-height 1.0 · tracking -0.03em. Left 45%. Fonts stay the spec's: this sets size, leading and placement for the hero h1 only.
- **Emphasis:** Line 2 in italic (the whole line). Line-level only: never one word inside a sentence.
- **Colour:** Art in the brand hue and one neighbour; button solid brand with a 3px ink offset shadow.
- **Image:** focal point: Sphere centre at 60% width. Text safe zone: Left 45%. Without the asset: Pure CSS art.
- **Around the headline:** avatar trio + trust score; logo row.
- **Action:** Solid button with offset shadow.
- **Motion:** Sphere drifts with the pointer (6px). Reduced motion: everything static in its final place.
- **Accessibility:** Art aria-hidden.
- **Don't use when:** Brands with strong real photos (use them).

### Hero on phones (375px) — visual-first, content height
- **Order:** 1) art as a band 2) headline with its italic second line 3) copy (2 lines) 4) button 5) trust score
- **Headline:** clamp(2.6rem, 12.5vw, 4rem), at most 2 lines.
- **Visual:** Art as a full-width band about 30svh tall with four glass columns over the sphere.
- **Keeps:** button with its offset shadow; trust score. **Drops:** logo row shrinks to three logos below the hero; four of the eight glass columns.
- **Action:** Full-width button with the offset shadow, above the fold.
- **Tablet:** Split stays with the art at 40vw.
- **Watch for:** Backdrop-filter columns over a big gradient are expensive on phones: four columns, no animation.
- **All heroes:** h1 + primary button on the first 375×667 screen; min-height 100svh, never 100vh; text in normal flow; a portrait crop that keeps the focal point; at most two satellites; swipe rows snap without moving the page; 48px+ buttons; no parallax; nothing scrolls sideways at 320px.

Hero rules that make this work: two sizes only inside the hero (display + small text, 5–10× apart); the headline's width is tied to the image; the type colour is sampled from the image; a subject may cover only part of a name or brand, never the message line.

Other heroes that fit (switch with `hero: "<id>"`): **Claim with a ruled number row** (`claim-big-numbers-rule`, Claim with a proof shelf) · **Flow line through the headline** (`diagram-flow-line`, Connected diagram). Browse all 29 in the Hero Lab or with `get_hero_catalog`.

## Page composition (landing page, Law firms, consultancies, accountants & finance advisors)
- Grid: **12-col, text cols 3-10** — 12 cols, 24px gutters, 6vw margins; copy in cols 3-8, images bleed to col 12 or col 1.
- Rhythm: **Numbered chapters** — Every section opens with a numbered marker (01, ( 05 ), [02.01]) and the nav lists the same chapters; each chapter repeats one module so readers learn it.

1. **nav — Slim bar that steps aside (Floating and over the hero)** (`slim-autohide`)
   Built from the **Nav** block (above the hero).
2. **hero — Light headline beside glass art (Abstract art split)** (`abstract-glass-column`)
   Thin headline with an italic second line on the left over a pale page; on the right, one abstract form (gradient sphere behind vertical glass columns); a button with a hard shadow and a trust score under it. Full recipe in the **Hero** block below.
3. **proof — Count + partner logo grid** (`proof-partner-count-logo-grid`)
   Large numeral (96px) with label, then a 6-col grid of monochrome logos 48px high; below it a plain text list of the same names for accessibility. 375px: 3 columns.
   **Must include for this niche:** proof (client logos, rankings, case results, regulation numbers)
   ```
   21 partners
   [logo][logo][logo][logo][logo]
   + text list duplicate
   ```
4. **features — Artifact cards (Cards that show)** (`artifact-cards`)
   Built from the **Features** block below.
   **Must include for this niche:** practice areas / services
5. **process — Weeks as bars (On the clock and calendar)** (`week-gantt`)
   Built from the **How it works** block below.
6. **team — Name list that shows each face (Faces, done right)** (`hover-name-list`)
   Built from the **Team** block below.
7. **case-study — Case study triptych** (`problem-solution-result`)
   Each customer story broken into labelled Problem / Solution / Result with one metric and a named quote; 'Read story' link.
8. **testimonials — Result cards (Results first)** (`result-cards`)
   Built from the **Testimonials** block below.
9. **story — Quote broken into stacked short lines** (`story-stacked-quote-lines`)
   Founder quote broken into 5-7 short lines at 6vw, left aligned in cols 2-9, attribution 14px mono; no card, no avatar. 375px: 9vw, full width.
   **Must include for this niche:** clear statement of who you help and what for; insights / thought leadership
   ```
   "Short line
   another short line
   and another"  - Name
   ```
10. **stats — Ruled numerals (A row of figures, done right)** (`ruled-row`)
   Built from the **Stats** block below.
11. **gallery — Archive table by year, client and service (The index)** (`archive-table`)
   Built from the **Work** block below.
   **Must include for this niche:** named lawyers/advisors with credentials and photos
12. **faq — Table with the short answer in its own column (Rules in writing)** (`policy-table`)
   Built from the **FAQ** block below.
13. **cta — Three-path closing CTA** (`three-path-final-cta`)
   Closing section offers three buttons: talk to a person, learn the approach, start now - catering to different readiness levels.
14. **contact-booking — Book a call on the calendar (Book a time)** (`book-a-call`)
   Built from the **Contact** block below.
   **Must include for this niche:** contact / free consultation CTA with phone
15. **footer — Quote band, then the facts (Visit and hours)** (`visit-quote-band`)
   Built from the **Footer** block below.

Each section uses a DIFFERENT pattern on purpose. Don't swap them back to the generic version (centered hero + two buttons, 3 icon cards, testimonial cards, 3 boxed pricing cards with a glowing middle one). Leave out sections the brand has no real content for.
**Anti-template:** Do NOT default to a grid of 3 or 6 identical icon+title+text feature cards. Show features as product moments.

## Stats — Ruled numerals (`ruled-row`, A row of figures, done right)
Why: made for this kind of business; matches the feel (calm, editorial, confident). Three or four numbers set huge in the display face across one row, split by full-height hairlines, each with a two-line label and a footnote mark; the sources sit in one small line under the row.
- **Each figure:** The number at 88–120px with its unit smaller beside it ('12,400 patients'), a 2-line label in the buyer's words under it, a superscript footnote mark that points to the sources line. **Honest:** Each footnote names the source and date; a count that keeps growing says 'to March 2026'. Unit and period on every figure; no '10K+' habit. **Needs:** the real figures, each with unit, period and source; none to give, drop the section.
- **Phone (grid-2):** 1) label and sentence 2) the figures as a 2×2 grid with rules between 3) the sources line. A 120px number in a quarter column wraps at the comma; size to the longest figure.
Full recipe: `get_stats_catalog({ id: "ruled-row" })`. Others: `sentence-figures`, `milestone-line`.

## Work — Archive table by year, client and service (`archive-table`, The index)
Why: made for this kind of business. Every project in one sortable table (year, project, client, service, place), with a small thumbnail per row and a few rows starred as full cases; the honest shape for a firm with decades of work.
- **Honest:** real projects only, named with permission; outcomes are the client's figures; renders labelled. **Needs:** the year of each item; the full list of work.
- **Phone (chips-grid):** title and count → search field and a 'Sort · Filter' button → rows as two-line cards → 'Show more' after 20; never sideways page scroll.
Full recipe: `get_work_catalog({ id: "archive-table" })`. Others: `feature-plus-list`, `horizontal-strip`.

## Features — Artifact cards (`artifact-cards`, Cards that show)
Why: made for this kind of business; your product's own screens carry each feature. Three cards in a row; each opens with a small icon and a plain title, then a crop of the product doing that job (a chart, a schedule, a review), then one sentence about the result.
- **Each feature:** Small line icon in a 28px tinted square + title on one line, the artifact (about 45% of the card height), then one sentence naming the outcome. **Holds** 3–4. **Assets:** Crops of the real product UI (or a faithful drawn version); invented numbers are marked [REPLACE].
- **Phone (swipe-row):** 1) head 2) the three cards as a swipe row 3) a count (1/3). All: nothing pins or depends on hover; the head and first feature on the first screen; 6+ items swipe (84% cards, scroll-snap, a count) or show 4 + 'Show all'; 48px tab/accordion rows with the visual under the open one; crop UI to the proof, 12px+ inside; numbers fit 320px; photos get a phone crop; bento spans reset to full width.
Full recipe (layers, grid, type, wireframe, phone plan): `get_features_catalog({ id: "artifact-cards" })`. Others: `service-index-rows`, `index-preview`.

## How it works — Weeks as bars (`week-gantt`, On the clock and calendar)
Why: made for this kind of business; matches the feel (structured, confident, precise); it's a project measured in weeks. The project laid out like a planner: weeks across the top, each phase a coloured bar from its start week to its end, with milestones as small flags and the final handover marked.
- **Each step:** A bar labelled with the phase name inside it, starting and ending on its weeks; on hover or focus a note shows what you'll have at the end of it and what we need from you. 3–6 steps, each something that happens with who does it and how long (never "Discover / Design / Deliver"); the total time in the head. **Needs:** realistic week ranges for each phase.
- **Phone (rail):** 1) head 2) each phase as a row: name, 'Weeks 3–5', a short bar showing its span within the whole 3) the final handover. A 12-week grid at 375px gives 25px weeks and unreadable bars; write the ranges out.
Full recipe and phone rules: `get_process_catalog({ id: "week-gantt" })`. Others: `index-rows`, `flow-chart`.

## Testimonials — Result cards (`result-cards`, Results first)
Why: made for this kind of business; matches the feel (precise, confident, modern); your customers can point to a measured result; your customers are companies, so their logos carry weight. Three or four cards, each opened by the customer's result in large type (8×, −31%, 12 hours a week) with a one-line label, then the quote that explains it, the name and the company's logo; one card inverted to dark.
- **Each testimonial:** The result at 56–64px in the display face, a 1-line label under it (what was measured, over how long), a hairline, 3–4 lines of quote, then name, role and the logo. **Holds** 3–4, medium quotes. **Needs:** measured results the customer approved; real quotes with names; the customers' logos, with permission.
- **Phone (swipe-row):** 1) head 2) the cards as a swipe row, the dark one first 3) a count (1 / 3). All: head + one whole testimonial on the first screen; quotes 16–18px; nothing rotates (swipe rows with scroll-snap, a peek, a count and buttons); pickers become a 44px swipe row right above the quote; walls show 4–6 then 'Show more'; names stay with their quote, portraits cropped on the face; video = poster + 48px play + text quote; scores keep source and count; nothing depends on hover.
Full recipe (layers, grid, type, wireframe, phone plan): `get_testimonials_catalog({ id: "result-cards" })`. Others: `logo-tabs-panel`, `giant-quote`.

## Team — Name list that shows each face (`hover-name-list`, Faces, done right)
Why: made for this kind of business; matches the feel (editorial, bold, confident). A big ruled list of names in the display face with role and city in columns; moving to a name (mouse or keyboard focus) shows that person's portrait beside the list. Without photos, the list stands on its own.
- **Honest:** real names, roles, credentials; never stock or AI faces. No photos given: initials or words, not faces. **Needs:** the real names and roles of the people who do the work.
- **Phone (sheet-list):** title → names as rows with a 44px face at the left (or initials) → tap a row for the bio sheet.
Full recipe: `get_team_catalog({ id: "hover-name-list" })`. Others: `partner-profiles`, `credits-roster`.

## FAQ — Table with the short answer in its own column (`policy-table`, Rules in writing)
Why: made for this kind of business; the answers are policies (coverage, fees, refunds, deadlines). Policy questions as table rows: the question, the short answer in bold in its own column (Covered / Rs 2,000 / 48 hours / No), and the condition in small text, so the visitor scans the answers without opening anything.
- **Answers:** The short answer is a word, an amount or a time; the condition says when it changes; nothing hides in fine print. Real questions only, answer first. Each a <button aria-expanded> in a heading (Enter/Space, never hover), answers kept in the HTML; FAQPage JSON-LD only for questions shown. **Needs:** the written policies (coverage, fees, refunds, deadlines) with an updated date; no real questions, no section.
- **Phone (rows):** 1) title and updated date 2) each row: question, then the short answer in bold, then the condition 3) full policy link. A three-column table at 375px scrolls sideways; rebuild rows as stacked blocks.
Full recipe: `get_faq_catalog({ id: "policy-table" })`. Others: `contact-handoff`, `myth-fact`.

## Contact — Book a call on the calendar (`book-a-call`, Book a time)
Why: the visitor books a time. For demos and consultations: the host, how long and what you'll cover beside a calendar and the day's free times, in the visitor's time zone.
- **Channels:** only booking calendar; invent none. Promise: "We reply within [fill in]".
- **Form:** labels, autocomplete, tel/email types, inline errors, privacy note, success/error states, honeypot.
- **Phone (date-strip):** host: face, name, duration → what you'll cover → time zone; 44px+ taps.
Full recipe: `get_contact_catalog({ id: "book-a-call" })`. Others: `split-form-details`, `closing-band`.

## Footer — Quote band, then the facts (`visit-quote-band`, Visit and hours)
Why: made for this kind of business. A wide nature photo band carries one short quote; the dark footer under it puts the phone and email in large type opposite the logo, then four columns: about, opening hours, address and social links.
- **Closing band:** One quote of under 30 words that says what the practice is about, centred in white at 24px, the author under it.
- **Links:** About (two lines), Open hours (one line per day group), Address (three lines, linked to a map), Follow us (three social links as words). **Bottom row:** Copyright left, Privacy and Terms right.
- **Colour:** Near-black with a green or warm tint taken from the photo; white text; muted grey for hours and address. **Assets:** Real photos (hot-link free ones per the Imagery plan if the user has none).
- **Phone (one-column):** 1) photo band with the quote (taller, 320px) 2) logo + description 3) phone and email, large, left-aligned 4) Open hours 5) Address 6) About 7) Follow us 8) bottom row. Phone and email as tel:/mailto: links at 20px with 48px tap height; the address opens a map. All footers: closing line + one full-width 48px button before the links; 44px tap rows; 3+ link groups fold into accordions (contact never folds); tel:/mailto:/map links at 16px+; 16px newsletter input; big names fit 320px; scenes get a phone crop; safe-area padding at the bottom.
Read the full recipe before building (layers, type, extras, wireframe, phone plan): `get_footer_catalog({ id: "visit-quote-band" })`. Others: `quiet-clock-locations`, `statement-inline-photos`.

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

Use exactly these patterns (4; each one's "don't use for" comes with its code):
- **Underline draws in, exits the other way** (`link-underline-draw`, subtle) · measured: duration_ms 400 · easing cubic-bezier(.65,0,.35,1) · distance scaleX 0 -> 1, origin left on enter / right on leave
  Reduced motion: Underline appears/disappears instantly.
- **Sticky media with scrolling captions** (`sticky-media-swap`, subtle) · measured: duration_ms 600 · easing cubic-bezier(.65,0,.35,1) · distance crossfade only · stagger_ms 0
  Reduced motion: Swap is instant (no fade); layout and content are identical.
- **Reading progress bar (scroll-timeline + fallback)** (`scroll-progress-bar`, subtle) · measured: duration_ms 0 · easing linear · distance scaleX 0 -> 1 · height 2px
  Reduced motion: Kept: it is position information that moves only in direct response to the user's own scroll (WCAG 2.3.3 targets non-essential motion; this is user-driven).
- **Header hides on scroll down, returns on scroll up** (`header-hide-on-scroll`, subtle) · measured: duration_ms 300 · easing cubic-bezier(.4,0,.2,1) · distance translateY(-100%) · threshold_px 8
  Reduced motion: Header still hides/shows (functional) but snaps without sliding.

#### Direction signature: List row hover shift (`row-hover-shift`, subtle)
Full-width rows (projects, services, articles).
Code: fetch `row-hover-shift` with `get_motion_recipes` (listed in the fetch line below).

**Get the code before you build:** call `get_motion_recipes` with `ids: ["link-underline-draw", "sticky-media-swap", "scroll-progress-bar", "header-hide-on-scroll", "row-hover-shift"]` (engine: `recipes link-underline-draw sticky-media-swap scroll-progress-bar header-hide-on-scroll row-hover-shift`). Use it as-is; tune only the knobs it names.

Motion never-do (habits that read as AI-generated):
- Every section fades up 20-30px with ease-out 0.6s on scroll - uniform reveal on everything means no hierarchy; real sites reveal 1-3 things per page or nothing at all (BIG, Stripe, Pudding reveal no body blocks).
- Animating above-the-fold content from opacity 0 - hides the LCP, delays first read, and is the clearest 'template' signal.
- Cards that scale(1.05) + lift + shadow on hover - real sites scale the image inside a fixed frame by ~1.04 (or change colour) and leave the card still.
- Numbers that count up from 0 on every stat - pros keep the real value in the HTML, use tabular-nums, and either do not animate or ease from ~80%.
- Floating gradient blobs (purple/blue) drifting behind the hero - no measured award site in this sweep used them; ambient motion there is static grain (Lemaire) or one slow linear shine (Mercury).
- One generic easing (ease / ease-out) at 0.3-0.6s for everything - real systems pick a signature curve (BIG .45,0,.55,1; Stripe .25,1,.5,1; Lusion .35,0,0,1) and two or three durations.
- Same duration in and out - pros exit faster than they enter (lenis.dev: out .15s ease-in, in .5s expo; Codrops menu closes faster than it opens).
- Bouncy/elastic easing on menus, modals and data - overshoot is reserved for playful objects; menus use 120-300ms no-overshoot curves (Linear, Mercury).

## Imagery — 4 images (budget 1–5)
Measured on real homepages — software: mostly product UI, at most 3 real photos (usually one customer story); trimmed because the brand reads quiet. Strong pages leave 30–50% of sections with no photo. More is not better: an image in every card is the AI-template look.

| Section | Images | What the photo shows | Search query | Aspect |
|---|---|---|---|---|
| case-study | 2 | Real lawyers/advisors in candid, well-lit offices or on-site, not handshake stock | `law firms consultancies accountants finance` | 3:2 wide + one 4:5 detail |
| story | 1 | Real lawyers/advisors in candid, well-lit offices or on-site, not handshake stock | `law firms consultancies accountants finance` | 3:2 |
| contact-booking | 1 | Real lawyers/advisors in candid, well-lit offices or on-site, not handshake stock | `law firms consultancies accountants finance` | 3:2 of the actual place or entrance |

No photos in: hero, proof, features, process, team, testimonials, stats, gallery, faq, cta. Carry those with type, colour and the graphic language below.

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

## Background — Paper grain (`paper-grain`, Paper & print)
Whole page (under every section); static. Why: real sites in this niche use this surface.
- **Text:** --text, no scrim, 4.5:1. **Phone:** the same grain at 7%.
Code: `get_background_catalog({ id: "paper-grain" })`. Or: `tonal-wash`, `marble`.

Direction notes on imagery:
- Full-bleed photography with a strong crop, or no imagery at all.
- Grayscale images that turn colour on hover work well.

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
- **Law firms, consultancies, accountants & finance advisors voice:** calm, precise, plain-english, authoritative-without-jargon. Lead with the client's question ('Should I hire a...?') then answer; Outcome and metric in case studies; Named people, titles and jurisdictions.

### Patterns to use (real sites)
- **section-head-plain-label** — Utility and feature sections use the label a visitor scans for - the feature's real name or a plain noun - without a full stop. Template: `{Feature or section name as the customer says it}` _(seen on Resend, Counter Culture Coffee, Monmouth Coffee)_
- **stat-headline-with-unit-and-time** — A number used as a headline always carries its unit and a time frame or scope. Template: `{exact number}{unit} {past-tense verb} {time frame or scope}` _(seen on Stripe, PostHog, Mercury)_
- **benefit-verb-object-number** — Feature heads as verb + object + one number with its unit. Template: `{Verb} {object} {in/at/up to} {number}{unit}` _(seen on Mercury, Mercury, Monzo)_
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
1. Run `audit_ui` with your code and `directionId: "swiss-editorial"`, `fonts: ["Basteleur","Hanken Grotesk"]`. Fix every error and warning.
2. Check it at 375px, 768px, 1024px and 1440px: nothing overflows sideways, tap targets are 44px+, the primary CTA is reachable on mobile.
3. Tell the user which direction you used and what you'd tweak next.
