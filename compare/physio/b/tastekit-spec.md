## What TasteKit decided
Niche: **Health clinic / dentist / therapist / telehealth** (research playbook applied; wrong? pass `niche` with the right id).

| Layer | Decision | Why |
|---|---|---|
| vibe | soft, calm, natural | one of the feels that work for health clinic / dentist / therapist / telehealth sites, chosen for this brand (re-roll for another) |
| audience | Visitors are anxious or time-poor and want to know within seconds: do you treat my problem, can I afford it / is my insurance accepted, who are the clinicians, and how fast can I be seen. | from the niche research |
| goal | Book an appointment | what converts in this niche: Single persistent primary CTA (book / check coverage) in header and repeated after each major block |
| pageType | Landing page | fits what this kind of business needs |
| motion | subtle | trust comes from calm here; one signature moment is still allowed if you ask |
| theme | you decide | the direction's own default |
| style | none | most brands read best without a visual effect |
| direction | Warm Organic (warm-organic) | proven in this niche (health-clinic); matches the feel you asked for: natural, calm |

Don't ask the user to confirm these before building: build, then show the page and this table. They can change any line in one sentence ("darker", "less motion", "more playful") or ask for another take (`variant: 1, 2…`). The runner-up direction is **Soft Product** (`soft-product`).

---

# Design spec — Warm Organic × Health clinic / dentist / therapist / telehealth
> Earthy, human, tactile. Feels hand-made and trustworthy.
> Feeling to aim for: A small-batch brand's packaging brought to the screen.
> Design DNA #klpfm5: fonts, colour mood and section patterns were chosen for THIS brand (seeded by product + brand), so another health clinic / dentist / therapist / telehealth gets a different combination. Pass `variant: 1, 2…` to re-roll.

## Niche: Health clinic / dentist / therapist / telehealth
Visitors are anxious or time-poor and want to know within seconds: do you treat my problem, can I afford it / is my insurance accepted, who are the clinicians, and how fast can I be seen. The primary action is booking or checking eligibility; every other element exists to lower perceived risk.
- Must have: hero with one primary action (book / check coverage), insurance/coverage or pricing statement, clinician credentials / care team, outcome or satisfaction proof, how it works (3-4 steps), services/conditions grid, FAQ accordion, location/virtual availability, contact + emergency disclaimer
- Niche components: insurance / coverage eligibility checker (select insurer, state); appointment slot picker with next-available times; provider card (photo, credentials, languages, next availability, accepts insurance); symptom tile grid; stats bar; dated testimonial card with first name + initial
- What converts: Single persistent primary CTA (book / check coverage) in header and repeated after each major block; Coverage and price clarity early (insurance logos, per-session price, copay note); Named clinicians with credentials and real availability; Outcome numbers + dated, specific testimonials
- **Caution:** No phone number in the brief: where this playbook says "with phone" or a recipe adds a `tel:` link, use the booking or contact action instead and ask the client for a number. Never invent one.
- **Caution:** Medical claims and patient stories need the patient's written consent and must not promise outcomes.

Build ONLY from this spec. When something isn't covered, decide in the spirit of the direction, not from habit.

## Brief
- **Product:** Physiotherapy clinic in Karachi that also does home visits
- **Audience:** Visitors are anxious or time-poor and want to know within seconds: do you treat my problem, can I afford it / is my insurance accepted, who are the clinicians, and how fast can I be seen.
- **Goal:** Book an appointment
- **Feel:** soft, calm, natural
- **Theme:** light · **Motion:** subtle · **Stack:** single HTML file

## Typography
- Display: **Recia** (headlines; contemporary serif, fontshare, ITF FFL) — Fresh warm serif with italics; Fraunces alternative.
- Body: **Ranade** (text & UI; humanist sans, fontshare, ITF FFL) — Calm humanist body.
- Why this pair: warm contemporary serif at light weight + soft humanist sans
- Setting: display weight 400, tracking 0em, case none · body 16px / 1.45 · labels: Ranade 12px uppercase 0.14em
- Type scale: major-third (ratio 1.25) — Calm marketing sites, healthcare, professional services, wellness
- Load:
  `<link href="https://api.fontshare.com/v2/css?f[]=recia@400&display=swap" rel="stylesheet"> <!-- Recia (Fontshare) -->`
  `<link href="https://api.fontshare.com/v2/css?f[]=ranade@300,400,500&display=swap" rel="stylesheet"> <!-- Ranade (Fontshare) -->`
- **Weights loaded:** Recia 400 · Ranade 300/400/500. Any other weight named below means the nearest of these (no faux bold).

### Type system — Upright serif at regular weight
Measured from real templates: Miller Property, Astera, Sseraskin, Insurancer, Matter. Its exact CSS is in the Tokens block below — use it as-is.
- h1: clamp(2.5rem, 5vw, 4.25rem), weight 400, line-height 1.05, tracking 0em
- h2: clamp(1.9rem, 3.2vw, 2.75rem), weight 400, tracking 0em · body 16px / 1.45, weight 300
- Scale: Serif for headings, product names, prices and numbers; a light sans (300) for everything functional.
- **Headline copy:** Hero = 5-12 words, sentence case, no italics. Prices/figures set in the serif at heading size.
- Serif is NEVER italicised for emphasis.
- Serif tracking stays 0; only the sans may go negative.
- Quotes/testimonials may be set in the sans (counter-intuitive, reads designed).
- **Size owners:** hero h1 → the Hero block's size (clamp(3.5rem, 8vw, 8rem)); every other heading → this system.

### Section labels — Side-column label
1fr / 2fr grid: the section name sits in the narrow left column at h3 size, content on the right; or rotated -90deg in the margin. (Instead of letter-spaced tiny-caps eyebrows.)

### Emphasis — Ghost numerals
8-10rem index numbers at 5-8% opacity behind cards or steps.
The ONLY emphasis device in section headlines (the hero follows its recipe, always line-level). Never italicise, recolour or swap the font of a single word inside a sentence.

Optional extra signature (once at most): **Editorial drop cap**.
Typography rules: this pairing and the Type system already follow them (overused faces, family count, contrast axes, clamp sizes, tracking). Swapping fonts? `get_typography` with this brief's `product`, `vibe` and `directionId: "warm-organic"` lists them (engine: `typography --product … --vibe … --direction warm-organic`).
- Direction's type attitude (applied to THESE fonts): Headlines in the display font with SOFT=100 at weight 400–500 for a soft, warm serif.

If the user dislikes the fonts, offer these alternatives: Petrona + Albert Sans · Funnel Display + Funnel Sans (or call get_design_spec with a new `variant`).
- Size curve (median of real sites, for every size you set, including the mobile size of each headline): 24px → 1.25 / 0 · 32px → 1.23 / 0 · 40px → 1.2 / 0 · 56px → 1.1 / -0.01em · 72px → 1.05 / -0.02em · 96px → 1 / -0.018em · 128px → 0.9 / -0.008em (line-height / tracking). Body: 16–18px at 1.5.

## Tokens
```css
:root {
  /* Brand colours: change these and every shade + token follows. */
  --primary: #666C30;
  --secondary: #8D5741;
  --neutral-tint: #858358;
  /* Shades (fallback values; derived live below where supported) */
  --primary-50: #F6F8F0;
  --primary-100: #EEF0E2;
  --primary-200: #DDE1C7;
  --primary-300: #C6CCA3;
  --primary-400: #AAB07B;
  --primary-500: #8E9558;
  --primary-600: #747A3E;
  --primary-700: #666C30;
  --primary-800: #45491B;
  --primary-900: #30330E;
  --primary-950: #1A1D02;
  --secondary-50: #FDF5F2;
  --secondary-100: #F9EBE5;
  --secondary-200: #F2D7CD;
  --secondary-300: #E6BDAD;
  --secondary-400: #D19D88;
  --secondary-500: #B97F68;
  --secondary-600: #9C654E;
  --secondary-700: #8D5741;
  --secondary-800: #613929;
  --secondary-900: #472719;
  --secondary-950: #2B1309;
  --neutral-50: #FBFAF4;
  --neutral-100: #F3F3E9;
  --neutral-200: #DEDDD1;
  --neutral-300: #C9C8BB;
  --neutral-400: #A3A294;
  --neutral-500: #7C7B6C;
  --neutral-600: #5F5F4F;
  --neutral-700: #474637;
  --neutral-800: #2D2C1F;
  --neutral-900: #18180E;
  --neutral-950: #0C0C05;
  /* Semantic tokens: always style with these or with the shades, never raw hex */
  --bg: var(--neutral-100);
  --surface: var(--neutral-50);
  --text: var(--neutral-900);
  --muted: var(--neutral-600);
  --border: var(--neutral-200);
  --accent: var(--primary-700);
  --accent-text: #FFFFFF;
  --highlight: var(--secondary-700);
}
@supports (color: oklch(from red l c h)) {
  :root {
    --primary-50: oklch(from var(--primary) 0.975 min(calc(c * 0.12), 0.097) h);
    --primary-100: oklch(from var(--primary) 0.95 min(calc(c * 0.22), 0.213) h);
    --primary-200: oklch(from var(--primary) 0.9 min(calc(c * 0.42), 0.202) h);
    --primary-300: oklch(from var(--primary) 0.83 min(calc(c * 0.66), 0.186) h);
    --primary-400: oklch(from var(--primary) 0.74 min(calc(c * 0.88), 0.166) h);
    --primary-500: oklch(from var(--primary) 0.65 min(calc(c * 1), 0.146) h);
    --primary-600: oklch(from var(--primary) 0.56 min(calc(c * 1), 0.125) h);
    --primary-700: var(--primary);
    --primary-800: oklch(from var(--primary) 0.39 min(calc(c * 0.8), 0.087) h);
    --primary-900: oklch(from var(--primary) 0.31 min(calc(c * 0.68), 0.069) h);
    --primary-950: oklch(from var(--primary) 0.22 min(calc(c * 0.55), 0.049) h);
    --secondary-50: oklch(from var(--secondary) 0.975 min(calc(c * 0.12), 0.012) h);
    --secondary-100: oklch(from var(--secondary) 0.95 min(calc(c * 0.22), 0.026) h);
    --secondary-200: oklch(from var(--secondary) 0.9 min(calc(c * 0.42), 0.055) h);
    --secondary-300: oklch(from var(--secondary) 0.83 min(calc(c * 0.66), 0.099) h);
    --secondary-400: oklch(from var(--secondary) 0.74 min(calc(c * 0.88), 0.166) h);
    --secondary-500: oklch(from var(--secondary) 0.65 min(calc(c * 1), 0.193) h);
    --secondary-600: oklch(from var(--secondary) 0.56 min(calc(c * 1), 0.166) h);
    --secondary-700: var(--secondary);
    --secondary-800: oklch(from var(--secondary) 0.39 min(calc(c * 0.8), 0.115) h);
    --secondary-900: oklch(from var(--secondary) 0.31 min(calc(c * 0.68), 0.092) h);
    --secondary-950: oklch(from var(--secondary) 0.22 min(calc(c * 0.55), 0.065) h);
    --neutral-50: oklch(from var(--neutral-tint) 0.985 0.008 h);
    --neutral-100: oklch(from var(--neutral-tint) 0.962 0.013 h);
    --neutral-200: oklch(from var(--neutral-tint) 0.895 0.016 h);
    --neutral-300: oklch(from var(--neutral-tint) 0.83 0.018 h);
    --neutral-400: oklch(from var(--neutral-tint) 0.71 0.02 h);
    --neutral-500: oklch(from var(--neutral-tint) 0.58 0.022 h);
    --neutral-600: oklch(from var(--neutral-tint) 0.48 0.024 h);
    --neutral-700: oklch(from var(--neutral-tint) 0.39 0.024 h);
    --neutral-800: oklch(from var(--neutral-tint) 0.29 0.022 h);
    --neutral-900: oklch(from var(--neutral-tint) 0.205 0.018 h);
    --neutral-950: oklch(from var(--neutral-tint) 0.15 0.015 h);
  }
}
:root {
  --font-display: "Recia", Georgia, serif;
  --font-body: "Ranade", system-ui, sans-serif;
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
- **Text on a filled shade** (bands, chips, buttons; body text needs 4.5:1): primary 50–500 → --text (≥5.6:1); 600–950 → white (≥4.5:1). Secondary 50–500 → --text (≥5.3:1); 600–950 → white (≥4.7:1).
- Two brand colours, each with 11 shades: --primary = #666C30 (sits on primary-700); --secondary = #8D5741 (sits on secondary-700). Greys come from `--neutral-*`.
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

## Nav — Floating capsule (`floating-pill`, Floating and over the hero)
Why: made for this kind of business; matches the feel (modern, technical, playful). A capsule floats 16px below the top of the screen, centred, holding the logo, four links and a small solid button, with a blurred translucent fill and a hairline border; the page scrolls underneath it.
- **Bar (fixed):** 56–60px tall capsule, fixed at top 16px, centred, as wide as its content (560–760px), radius 999px; 8px inner padding so the button sits inside the curve.
- **This brief adds:** a 'Book an appointment' button (a tel: link joins it once the client gives a number).
- **Phone (top-sheet):** closed: The capsule spans the width minus 16px each side: logo left, the button and a round 44px menu button right. Open: the capsule grows downward into a rounded card → links as 52px rows → the button full width at the bottom of the card. A fixed capsule covers headings that scroll under it; give the page scroll-padding-top and start the hero 96px down.
- **Every header:** skip link first; <header><nav aria-label="Main">, aria-current="page" marked by more than colour; menu = <button aria-expanded aria-controls> that turns into Close in place; overlays trap focus, close on Esc, return focus, lock scroll; dropdowns open on click/Enter, never hover-only; 44px targets; the main action stays in the phone bar; scroll-padding-top = bar height.
Full recipe: `get_nav_catalog({ id: "floating-pill" })`. Others: `ruled-classic`, `reserve-header`.

## Hero — Object with a three-zone spread (`object-three-zone`)
Family: **Object in an editorial grid**: One object or render in the middle of a solid brand field; the corners hold intro, people, and a meta strip like a magazine spread.
Why: made for this kind of business; matches the feel (premium, confident, modern).

Solid saturated brand field; one rendered object in the centre; intro top-left, headline bottom-left in a light weight, people cards top-right, and a meta strip of awards, city and live time along a hairline.

```
intro text            |  pick a dentist
          (object)     |  [card][card]
Modern                 |  Next >
Care for a Perfect Smile
—— Best 2025 · Barcelona 17:17 ——| Advanced tech
```

- **Composition:** three-zone · **Depth:** side-by-side · **Subject:** render
- **Layers, back to front:** 1) full brand-colour field with a soft radial glow behind the object 2) vertical hairline splitting the right column 3) rendered object, centre, floating with a soft shadow 4) intro paragraph top-left 5) headline bottom-left 6) people cards with Next control, right column 7) meta strip along a bottom hairline
- **Assets:** A product render or studio photo on a plain background (mix-blend-mode: multiply on a light stage works for white backgrounds).
- **Headline type:** light or regular grotesk (300–400) · clamp(3.5rem, 8vw, 8rem) · line-height 0.95 · tracking -0.03em. Bottom-left, 4 short lines. Fonts stay the spec's: this sets size, leading and placement for the hero h1 only.
- **Emphasis:** The last clause in the paper colour, the start in a tint of the field. Line-level only: never one word inside a sentence.
- **Colour:** Field in the brand colour; headline in a lighter tint of it with the final clause in paper; meta text at 70% paper.
- **Image:** focal point: Object centred on the vertical axis, slightly above middle. Text safe zone: Left 40% and right 25% column. Without the asset: Product photo on a matching colour background.
- **Around the headline:** intro paragraph (3–4 lines) top-left; people cards with name labels and Next; meta strip: award + year, city + live clock, one capability line; dot-separated nav items.
- **Action:** Outlined rectangular button in the header (Health check / Book).
- **Motion:** Object floats (6px, 6s loop, paused for reduced motion); the live clock ticks. Reduced motion: everything static in its final place.
- **Accessibility:** Clock has aria-live off; light headline weight needs size ≥ 56px for contrast comfort.
- **Don't use when:** No render or object photo; playful kids brands.

### Hero on phones (375px) — visual-first, content height
- **Order:** 1) object on the brand field 2) headline (3 short lines) 3) button 4) intro sentence 5) people cards as a swipe row 6) meta strip as 2 × 2
- **Headline:** clamp(2.8rem, 13vw, 3.6rem), at most 4 lines.
- **Visual:** Object centred at about 44vw on the field gradient; the band stays under 32svh.
- **Keeps:** people cards (swipe row, next card peeking); meta strip. **Drops:** dot nav (goes into the menu); vertical hairline (the horizontal one stays).
- **Action:** The header's outlined button moves into the hero as a full-width 52px button under the headline.
- **Tablet:** Object and headline side by side; people cards and meta strip in one row under them.
- **Watch for:** On desktop the action lives in the header; on phones the header collapses to a menu, so the hero must carry the button itself.
- **All heroes:** h1 + primary button on the first 375×667 screen; min-height 100svh, never 100vh; text in normal flow; a portrait crop that keeps the focal point; at most two satellites; swipe rows snap without moving the page; 48px+ buttons; no parallax; nothing scrolls sideways at 320px.

Hero rules that make this work: two sizes only inside the hero (display + small text, 5–10× apart); the headline's width is tied to the image; the type colour is sampled from the image; a subject may cover only part of a name or brand, never the message line.

Other heroes that fit (switch with `hero: "<id>"`): **Subject through an arch** (`cutout-arch-window`, Cut-out on a shape) · **Photo with a pinned label** (`photo-annotation-pin`, Full-bleed photo with an annotation). Browse all 29 in the Hero Lab or with `get_hero_catalog`.
- **One surface:** layer 1 (full brand-colour field with a soft radial glow behind the object) gives way to the page's `paper-grain` background; never a second texture or grid over it.

## Page composition (landing page, Health clinic / dentist / therapist / telehealth)
- Grid: **4-col bento** — 4 cols x variable rows, tiles span; 12px gaps.
- Rhythm: **Numbered chapters** — Every section opens with a numbered marker (01, ( 05 ), [02.01]) and the nav lists the same chapters; each chapter repeats one module so readers learn it.

1. **nav — Floating capsule (Floating and over the hero)** (`floating-pill`)
   Built from the **Nav** block (above the hero).
2. **hero — Object with a three-zone spread (Object in an editorial grid)** (`object-three-zone`)
   Full recipe in the **Hero** block below.
   **Must include for this niche:** hero with one primary action (book / check coverage)
3. **stats — A line of years (Numbers over time)** (`milestone-line`)
   Built from the **Stats** block below.
4. **features — Photo beside a numbered list (Editorial list)** (`photo-numbered-list`)
   Built from the **Features** block below.
   **Must include for this niche:** insurance/coverage or pricing statement; outcome or satisfaction proof; services/conditions grid
5. **testimonials — The letter itself (Set like print)** (`framed-letter`)
   Built from the **Testimonials** block below.
6. **process — Serif steps beside a photo (Numbers lead)** (`serif-steps-photo`)
   Built from the **How it works** block below.
   **Must include for this niche:** how it works (3-4 steps)
7. **team — Doctor cards with registration and booking (Credentials first)** (`clinician-cards`)
   Built from the **Team** block below.
   **Must include for this niche:** clinician credentials / care team
8. **pricing — Price list like a menu (A price list)** (`service-menu`)
   Built from the **Pricing** block below.
9. **proof — Accreditation badges in footer zone** (`proof-accreditation-badges`)
   Four monochrome badges 64px high in one row above legal text, each linking to its own page; only real ones that apply to this business in its own country (a bar enrolment, a medical council or charity registration, a regulator licence, a real rating). Never borrowed US charity seals. 375px: 2x2 wrap.
   ```
   [Registration no.][Regulator][Rating body][Membership]
   ```
10. **cta — Big plain sign-off** (`cta-self-aware-sign-off`)
   One plain closing line at 7vw that states the actual offer and its terms, one button, one email link; hours may sit in header. Never a self-aware joke about the website or scrolling (a copy tell). 375px: 11vw.
   ```
   Your first order ships free.
   [Order now]  email
   ```
11. **faq — Before you come, by the moment it matters (Before you come)** (`before-you-visit`)
   Built from the **FAQ** block below.
   **Must include for this niche:** FAQ accordion
12. **contact-booking — Service, day, time (Book a time)** (`slot-picker`)
   Built from the **Contact** block below.
   **Must include for this niche:** location/virtual availability; contact + emergency disclaimer
13. **footer — Quote band, then the facts (Visit and hours)** (`visit-quote-band`)
   Built from the **Footer** block below.

Each section uses a DIFFERENT pattern on purpose. Don't swap them back to the generic version (centered hero + two buttons, 3 icon cards, testimonial cards, 3 boxed pricing cards with a glowing middle one). Leave out sections the brand has no real content for.
**Anti-template:** Do NOT default to a grid of 3 or 6 identical icon+title+text feature cards. Show features as product moments.

## Stats — A line of years (`milestone-line`, Numbers over time)
Why: made for this kind of business; matches the feel (established, warm, editorial). A horizontal timeline of 5–8 years, each with one number and a short line ('2009 · 1 clinic, 3 chairs'), so the count reads as a history rather than a boast.
- **Each figure:** Year 13px mono above the rule; number 40–48px under it; one line of 6–10 words. **Honest:** Real years and real counts; don't skip the bad years if the line implies steady growth. Unit and period on every figure; no '10K+' habit. **Needs:** the real figures, each with unit, period and source; the years and a count for each; none to give, drop the section.
- **Phone (swipe-row):** 1) head 2) the years as a swipe row along the rule 3) count ('3 / 7') 4) the latest year highlighted first. Eight years on 335px leave 40px each; swipe them, don't shrink them.
Full recipe: `get_stats_catalog({ id: "milestone-line" })`. Others: `ruled-row`, `rating-sources`.

## Features — Photo beside a numbered list (`photo-numbered-list`, Editorial list)
Why: matches the feel (calm, warm, elegant). One tall photo or cut-out of a person in motion on the left, and a numbered list of five benefits on the right, each a serif numeral, a title and two lines, on a warm paper background.
- **Each feature:** Numeral (01.) in serif at 28px beside the title in serif at 22px; two lines under it at 14px. **Holds** 4–6. **Assets:** Real photos (hot-link free ones per the Imagery plan if the user has none).
- **Phone (stack):** 1) head 2) the photo, 4:5, cropped on the person 3) the list. All: nothing pins or depends on hover; the head and first feature on the first screen; 6+ items swipe (84% cards, scroll-snap, a count) or show 4 + 'Show all'; 48px tab/accordion rows with the visual under the open one; crop UI to the proof, 12px+ inside; numbers fit 320px; photos get a phone crop; bento spans reset to full width.
Full recipe (layers, grid, type, wireframe, phone plan): `get_features_catalog({ id: "photo-numbered-list" })`. Others: `numbered-pillars`, `tabbed-photo-panel`.

## How it works — Serif steps beside a photo (`serif-steps-photo`, Numbers lead)
Why: made for this kind of business; matches the feel (calm, trustworthy, editorial). A tall photo of the place on one side and, on the other, a serif head ('From first enquiry to hearing') above three or four quiet numbered steps, each one line of what happens and who does it.
- **Each step:** A small numeral (01) in the accent, the step name in the serif at 24px, one line of what happens in the body face ('I review the papers and give a clear view within a week'), the time in small caps. 3–4 steps, each something that happens with who does it and how long (never "Discover / Design / Deliver"); the total time in the head. **Needs:** a real photo of each step happening; the real steps, who does each and how long.
- **Phone (stack):** 1) label 2) head 3) the photo, 16:10 4) the steps 5) the action. A full-height photo stacked first pushes all steps below the first screen; crop it and put it after the head.
Full recipe and phone rules: `get_process_catalog({ id: "serif-steps-photo" })`. Others: `arc-steps`, `status-tracker`.

## Testimonials — The letter itself (`framed-letter`, Set like print)
Why: made for this kind of business; matches the feel (personal, warm, crafted). One real thank-you letter or card from a client shown as the object it is (paper, handwriting, a fold, slightly turned) beside a small portrait, with its typed transcript and the client's name next to it.
- **Each testimonial:** The letter as an image (the real handwriting); the transcript 6–10 lines in a text serif at 18px with the name and date under it. **Holds** 1–2, long quotes. **Needs:** real quotes with names; photos of the customer where it happened.
- **Sample content:** no quotes: write 2 believable samples. Each one carries a visible "Sample" label and `data-replace`; never present a sample as a real customer.
- **Phone (single):** 1) label 2) the letter image, straightened, 90% width 3) the transcript 4) name and date. All: head + one whole testimonial on the first screen; quotes 16–18px; nothing rotates (swipe rows with scroll-snap, a peek, a count and buttons); pickers become a 44px swipe row right above the quote; walls show 4–6 then 'Show more'; names stay with their quote, portraits cropped on the face; video = poster + 48px play + text quote; scores keep source and count; nothing depends on hover.
Full recipe (layers, grid, type, wireframe, phone plan): `get_testimonials_catalog({ id: "framed-letter" })`. Others: `before-after-readouts`, `framed-wall`.

## Team — Doctor cards with registration and booking (`clinician-cards`, Credentials first)
Why: made for this kind of business; matches the feel (trustworthy, clear, calm). One card per doctor: photo or initials, name with title, qualifications, the PMDC registration number, specialities as chips, languages, the days they see patients, and a 'Book with Dr …' button.
- **Honest:** real names, roles, credentials; never stock or AI faces. No photos given: initials or words, not faces. **Needs:** the real qualifications and registration numbers; each person's speciality; who can be booked, and when.
- **Phone (card-stack):** head and registration line → one full-width card per doctor → a link to all doctors when there are more than four.
Full recipe: `get_team_catalog({ id: "clinician-cards" })`. Others: `founder-letter`, `initials-monograms`.

## Pricing — Price list like a menu (`service-menu`, A price list)
Why: made for this kind of business; matches the feel (elegant, calm, honest); there are many priced services. Treatments or services listed like a printed menu: centred serif group heads between rules, each item's name, how long it takes, and its price at the right edge.
- **Each price:** Row: item name (caps or roman), the duration small ('45 min'), a dotted leader, the price tabular at the right; an optional one-line description under the name. Real numbers with currency and period; say what's included and what isn't; at most one pick, with the reason; the button names the plan. **Needs:** the real prices, with currency, period and what's included; every service with its price and duration.
- **Phone (accordion):** 1) head and the line on what's included 2) each group as an accordion (the first open) 3) the booking button. Thirty rows in one column is a wall on a phone; group them behind accordions.
Full recipe and phone rules: `get_pricing_catalog({ id: "service-menu" })`. Others: `radio-chooser`, `ruled-columns`.

## FAQ — Before you come, by the moment it matters (`before-you-visit`, Before you come)
Why: made for this kind of business; matches the feel (friendly, clear, practical); the visit has logistics (when, where, what to bring). Logistics grouped by when they matter (Before, Getting here, On the day, After), each a short column of answers with a small drawn icon; the address and a map link sit in the corner.
- **Answers:** Concrete: times, what to bring, where to park, what it costs to cancel. Five words if possible. Real questions only, answer first. Each a <button aria-expanded> in a heading (Enter/Space, never hover), answers kept in the HTML; FAQPage JSON-LD only for questions shown. **Needs:** address, hours, parking, what to bring, cancellation rule; no real questions, no section.
- **Phone (accordion):** 1) title 2) address and hours with a Directions button 3) each moment as an accordion row, the first one open. On the day, the phone is how people read this: the address and Directions button go first, not last.
Full recipe: `get_faq_catalog({ id: "before-you-visit" })`. Others: `signed-answers`, `ruled-accordion`.

## Contact — Service, day, time (`slot-picker`, Book a time)
Why: the visitor books a time. The service with its length and price, a day from a two-week strip, a time from a grid of real free slots, then name and mobile; the button names the choice.
- **Channels:** only booking calendar; invent none. Promise: "We reply within [fill in]".
- **Form:** labels, autocomplete, tel/email types, inline errors, privacy note, success/error states, honeypot.
- **Phone (date-strip):** head and hours → service as full-width radio rows → day strip that swipes inside itself; 44px+ taps.
Full recipe: `get_contact_catalog({ id: "slot-picker" })`. Others: `closing-band`, `split-form-details`.

## Footer — Quote band, then the facts (`visit-quote-band`, Visit and hours)
Why: made for this kind of business; matches the feel (calm, natural, quiet); people visit you, so the address and hours lead. A wide nature photo band carries one short quote; the dark footer under it puts the main action ('Book an appointment') in large type opposite the logo, then four columns: about, opening hours, address and own channels.
- **Closing band:** One quote of under 30 words that says what the practice is about, centred in white at 24px, the author under it.
- **Links:** About (two lines), Open hours (one line per day group), Address (three lines, linked to a map), Reach us (own channels). **Bottom row:** Copyright left, Privacy and Terms right.
- **Colour:** Near-black with a green or warm tint taken from the photo; white text; muted grey for hours and address. **Assets:** Real photos (hot-link free ones per the Imagery plan if the user has none).
- **Phone (one-column):** 1) photo band with the quote (taller, 320px) 2) logo + description 3) the main action ('Book an appointment'), large, left-aligned 4) Open hours 5) Address 6) About 7) Reach us 8) bottom row. The action as a button at 20px with 48px tap height; the address opens a map. All footers: closing line + one full-width 48px button before the links; 44px tap rows; 3+ link groups fold into accordions (contact never folds); tel:/mailto:/map links at 16px+; 16px newsletter input; big names fit 320px; scenes get a phone crop; safe-area padding at the bottom.
Read the full recipe before building (layers, type, extras, wireframe, phone plan): `get_footer_catalog({ id: "visit-quote-band" })`. Others: `name-band-subject`, `scene-drawn-horizon`.
- **For this brief:** No phone in the brief: the big contact slot carries the main action; never invent a number. No social accounts in the brief: 'own channels' are the ones it names (WhatsApp, phone, email) or nothing; never icons for accounts that may not exist.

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

## Motion — subtle
### Motion system — Editorial quiet
Easing: cubic-bezier(.215,.61,.355,1) or plain ease. Duration: 150-300ms, nothing longer except a 1s chart transition. What moves: link underlines, colour, nav pill radius, data graphics responding to scroll. What never moves: headlines, images on scroll, the cursor, the page (native scroll). Signature moment: a sticky graphic that updates while captions scroll past.
Seen on: pudding.cool, itsnicethat.com, acnestudios.com, ableton.com.
- **One easing for the whole page:** `cubic-bezier(.215,.61,.355,1)`. Exits are faster than entrances (≈ ⅓ of the entrance time).
- Measured on 631 professional interactions: hovers 300–600ms (median 500), clicks 262–475ms (median 300). Text and images may take 0.8–1.2s; UI feedback never more than 300ms.
- Reveal 1–3 moments per page, not every section. Above-the-fold content is visible on first paint (animate it on load only if it stays readable, never from opacity 0 waiting for scroll).
- Hover: change something INSIDE a still frame (label roll, fill sweep, image zoom 1.03–1.1 inside overflow:hidden), not lift + shadow on the card.

Use exactly these patterns (2; each one's reduced-motion plan and "don't use for" come with its code):
- **Underline draws in, exits the other way** (`link-underline-draw`, subtle) · measured: duration_ms 400 · easing cubic-bezier(.65,0,.35,1) · distance scaleX 0 -> 1, origin left on enter / right on leave
- **Sticky media with scrolling captions** (`sticky-media-swap`, subtle) · measured: duration_ms 600 · easing cubic-bezier(.65,0,.35,1) · distance crossfade only · stagger_ms 0

#### Direction signature: Gentle float (`float-gentle`, subtle)
Floating UI chips around a phone mockup, decorative shapes.
Code: fetch `float-gentle` with `get_motion_recipes` (listed in the fetch line below).

**Get the code before you build:** call `get_motion_recipes` with `ids: ["link-underline-draw", "sticky-media-swap", "float-gentle"]` (engine: `recipes link-underline-draw sticky-media-swap float-gentle`). Use it as-is; tune only the knobs it names.

Motion never-do (habits that read as AI-generated; the full list comes with that call): the system rules above, and
- Numbers that count up from 0 on every stat - pros keep the real value in the HTML, use tabular-nums, and either do not animate or ease from ~80%.
- Floating gradient blobs (purple/blue) drifting behind the hero - no measured award site in this sweep used them; ambient motion there is static grain (Lemaire) or one slow linear shine (Mercury).
- Bouncy/elastic easing on menus, modals and data - overshoot is reserved for playful objects; menus use 120-300ms no-overshoot curves (Linear, Mercury).

## Imagery — 9 images (budget 4–9)
Measured on real homepages — care: real, named people; outcomes, steps and the CTA stay image-free; trimmed because the brand reads quiet. Strong pages leave 30–50% of sections with no photo. More is not better: an image in every card is the AI-template look.
The chosen recipes are built on 7 of these (hero 3, features 3, footer 1): plan for all of them, or give a whole row its own fallback (drawn thumbs, the hero's "Without the asset" plan, the placeholder frame); never half a row.

| Section | Images | What the photo shows | Search query | Aspect |
|---|---|---|---|---|
| hero | 3 | 3 product renders or studio shots on a plain background | `health clinic product renders studio` | 16:9 on desktop, 4:5 crop on phones |
| features | 3 | one photo per case or item: the sticky column swaps to it as that item's text scrolls past | `health clinic one per case` | 4:3 real product or place moments, not stock concepts |
| process | 1 | Real patients/clinicians photographed in natural light, candid not stock-handshake (Spring Health, Tia full-width hero photos) | `health clinic patients clinicians photographed` | 4:3 |
| pricing | 1 | as process | as process | 4:3, one per package, same light |
| footer | 1 | a calm, wide photo of the place or its surroundings (the band the footer's text sits on) | `health clinic calm wide place` | wide (21:9 on desktop, 4:5 crop on phones), calm area where the text sits |

No photos in: stats, testimonials, team, proof, cta, faq, contact-booking. Carry those with type, colour and the graphic language below.

### Treatment — Warm grade · Frame — Pill and circle cut-outs
A gentle shared grade (slightly warmer, a touch less saturated, lifted blacks) so photos from different sources sit together like one shoot. Images cut into pills (wide) or circles (portraits, small details). Playful, kids, food, friendly.
Wrap every content image as `<figure class="ph t-… f-…" data-replace="…"><img …></figure>`:
```css
.ph { position: relative; margin: 0; overflow: hidden; background: var(--neutral-200); }
.ph > img, .ph > video { display: block; width: 100%; height: 100%; object-fit: cover; }
.ph[data-fit="contain"] > img { object-fit: contain; }
.ph.t-warm > img { filter: saturate(.9) sepia(.08) contrast(.98) brightness(1.02); }
.ph.t-warm::after { content: ""; position: absolute; inset: 0; pointer-events: none;
  background: color-mix(in oklch, var(--primary-100) 22%, transparent); mix-blend-mode: multiply; }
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
- **No photos from the client (none in the brief):** free photos can't show THIS business. In hero, features, footer, use honest stand-ins (the material, the city, the street, captioned as stand-ins; items and cases labelled "Sample"; a named city, area or landmark: Wikimedia Commons, with author and licence credited) or the placeholder frame with its `data-replace` label, or the row's own fallback; never a stock interior, team, project or item passed off as theirs.

## Graphic language
The brand's own marks, so the page has identity before (and between) the photos. Use the primary motif in its places; the accent at most twice.

### Primary motif: Flat organic shapes (`organic-blobs`)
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
.ph.ph.ph:not(:has(img, video))::before, .ph.ph.ph.is-empty::before { content: ""; position: absolute; inset: 0; mix-blend-mode: normal; opacity: 1; background: radial-gradient(60% 55% at 40% 60%, color-mix(in oklch, var(--primary-300) 60%, transparent) 99%, transparent); }
.ph.ph.ph:not(:has(img, video))::after, .ph.ph.ph.is-empty::after { content: attr(data-replace); position: relative; inset: auto; background: none; mix-blend-mode: normal; opacity: 1; z-index: 1; }
```
```js
// A photo that fails to load turns into the branded placeholder (keeps its data-replace label).
document.querySelectorAll('.ph > img').forEach((img) => img.addEventListener('error', () => { img.parentElement.classList.add('is-empty'); img.remove(); }, { once: true }));
```

## Background — Paper grain (`paper-grain`, Paper & print)
Whole page (under every section); static. Why: matches the feel (editorial, warm, crafted).
- **Text:** --text, no scrim, 4.5:1. **Phone:** the same grain at 7%.
Code: `get_background_catalog({ id: "paper-grain" })`. Or: `tonal-wash`, `window-light`.

Direction notes on imagery:
- Warm natural photography, hands, materials, close-ups.
- Illustrations with visible texture.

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
- **Health clinic / dentist / therapist / telehealth voice:** reassuring, plain-language, non-judgemental, benefit-first. Headline pairs the problem state with a promise of continuity ('find X. keep Y.') in two short sentences; Questions as FAQ headings in the user's own words; Reassurance micro-copy under the CTA (takes ~2 min, no commitment, check coverage free).

### Patterns to use (real sites)
- **stat-headline-with-unit-and-time** — A number used as a headline always carries its unit and a time frame or scope. Template: `{exact number}{unit} {past-tense verb} {time frame or scope}` _(seen on Stripe, PostHog, Mercury)_
- **section-head-full-sentence** — Brand/argument sections use a complete sentence of 6-11 words that makes one checkable claim. 39% of real heads are full sentences; real section-head median is 4 words vs 2 in the AI sample. Template: `{We/Product} {verb} {specific object} {qualifier}.` _(seen on Parsley Health, Basecamp, GiveDirectly)_
- **cta-names-object-and-amount** — Primary CTA names the thing and, where possible, the amount, frequency or first step. Template: `{Verb} {the specific thing} {— price | frequency | 'first'}` _(seen on GiveDirectly, Brightland, Barry's)_
- **let-sentences-run-long** — Real body copy keeps about one sentence in nine at 20+ words (median 11% of sentences) and mixes in 1-6 word lines; the AI sample has about half as many long sentences (6.5%). Template: `One explanatory sentence of 20-30 words per section that lists the real parts (who, where, how many), then a short follow-up.` _(seen on Basecamp, Monmouth Coffee, AutoCamp)_

### Structural tells — never write these
- **'For people who...' audience framing** ("People who finally kept going") · **Insider-phrase section heads** ("Before you order") · **Short fragment with full stop** ("Money that grows clean.") · **Mirrored pair / antithesis headline** ("Save the change. Keep the plan.") · **', not X' antithesis** · **Stacked fragment headline** ("Save the change. Keep the plan.") · **Rhetorical question headline** ("What could you have by next year?") · **'Questions, answered' comma headline** ("Questions, answered") · **Cute self-aware closer** ("Okay, that's enough scrolling.") · **'Your X, your Y, or your Z' comic triad** · **Aphoristic 'future self' line** ("You won't miss it.").
- Each one's real example and fix: `get_copy_guide` with this brief's `product` and `vibe` (engine: `copy --product … --vibe …`).
- Also keep out: buzzwords (unlock, elevate, seamless…), "Whether you're A or B", "Meet X", "Trusted by thousands", "From X to Y" taglines, exclamation marks in heads.
- Health clinic / dentist / therapist / telehealth clichés: Cure/guarantee language; Jargon (modalities, holistic paradigm); Fake urgency countdowns; Stock phrase 'your journey to wellness'

The lint (audit_ui) counts these tells: 3 or more distinct ones on a page reads as AI (2% of real homepages reach 3).

Direction notes on copy:
- Warm and personal. First person plural ('we grow', 'we make').
- Tell the origin story.

## Never do (this direction)
- Cold blues and greys
- Hard geometric grids
- Tech jargon
- Pure white backgrounds

## Never do (Health clinic / dentist / therapist / telehealth clichés)
- Hero stock photo of smiling doctor with stethoscope and teal gradient overlay
- Blue + white + green leaf icon
- Three icon cards 'Fast, Easy, Affordable'
- Unverifiable '#1 rated' claims
- Floating glassmorphism cards over blurred hospital photo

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
1. Run `audit_ui` with your code and `directionId: "warm-organic"`, `fonts: ["Recia","Ranade"]`. Fix every error and warning.
2. Check it at 375px, 768px, 1024px and 1440px: nothing overflows sideways, tap targets are 44px+, the primary CTA is reachable on mobile.
3. Tell the user which direction you used and what you'd tweak next.
