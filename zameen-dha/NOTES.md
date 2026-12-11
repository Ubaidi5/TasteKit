# zameen-dha: build notes and engine feedback

Brief: "Bahria & DHA Homes, a family-run real estate agency in DHA Lahore since 2006, 1,200+ families moved, houses and plots for sale and rent, WhatsApp 0300 5550188, book a viewing"
Command: `node tastekit-mcp/dist/cli.js decide "<brief>"` (variant 0). Full answer: `tastekit-spec.md`.

## What was used
- Direction: Warm Organic. Fonts: Libre Caslon Display (400) + Albert Sans (300–600). Palette: one hue ramp, --primary #291F18, neutral tint #937C5C, tokens copied as-is.
- Order: nav `category-rail` → hero `atmosphere-dusk-full` → listings `property-listings` → features `sticky-copy-photos` → process `photo-columns` → stats `milestone-line` → story `story-heritage-block-thumb-row` → team `company-timeline` (the one inverted band) → pricing (see deviations) → proof `proof-accreditation-badges` → contact `whatsapp-first` → footer `scene-photo-glass-bar`.
- Background: `tonal-wash` as a fixed page layer, under the section colour shift.
- Motion: `section-color-shift` (page warms from cream to sand as you go down, with the espresso team band), `word-rise-css` (contact head), `press-feedback` (all buttons), `image-parallax-frame` (story photo), `float-gentle` (UI chips on the feature photos), hero 1.06→1 zoom, stats rule draws once, process photos settle once. Everything is off or static under reduced motion.
- Graphic language: hand-drawn scribble (story paragraph), hand-drawn arrow at the WhatsApp CTA, static stamp seal on the story photo.

## Deviations (and why)
1. **Pricing: `fee-schedule` instead of `pass-ladder`.** The pass ladder is for class passes ("cost per class falling"). An estate agency's prices are commission terms; `fee-schedule` (listed as an alternative in the spec) fits exactly. Engine picked a wrong-family pricing recipe for real estate.
2. **Hero second line is lighter, not italic.** The hero recipe asks for an italic second line, but the Type system says "Serif is NEVER italicised" and Libre Caslon Display ships no italic. The two rules contradict each other; line-level emphasis kept via colour.
3. **Hero "booking bar" is a search bar** (buy/rent, phase, type, budget, "Show 6 listings"). The niche needs search above the fold; the recipe's date/guests bar is restaurant-shaped. The recipe's copy and phone plan mention "Reserve a table"; the engine didn't re-word the dusk hero for real estate.
4. **Status tags are tonal, not green/amber/grey.** `property-listings` asks for plain status colours; the colour system says "No second hue". Status is carried by text and fill (ink / outline / faded).
5. **Footer closing band shows "1,200+ families moved since 2006" instead of a star rating.** The recipe wants a rating with a real review count; the brief has none and inventing one would be a fake credential.
6. **Proof badges are placeholders and are not links.** The recipe says "only real ones, each linking to its rating page"; the brief has none, so the numbers are clearly 0000. Engine picked a proof recipe whose wireframe shows US charity badges (Candid, Charity Navigator, BBB) for a Lahore estate agent.
7. **Story thumbnails are area-guide tiles, not archival photos.** There are no archive photos; the six thumbs became Phase 4–9 Prism guides with sample average prices, which covers the niche's "area guides / market insight" must-have.
8. **Features use photos** although the Imagery table says "No photos in: features". `sticky-copy-photos` cannot work without photos. Engine inconsistency between the imagery plan and the features pick.
9. **Grid: wide containers, not a single 640px column.** "Single 640px column / compact utility, everything within 2 viewports" conflicts with a 12-section page, a 3-column listing grid and the 5/12 + 6/12 sticky features. The 640 column is used for heads and prose only.
10. **Colour shift stays light**, with the espresso band as a solid section. Shifting the whole page to espresso would put dark text from neighbouring sections on a dark ground mid-transition.
11. **Stats "unit in --accent" uses --primary-600.** --accent equals the ink here (#291F18), so the emphasis rule would be invisible.
12. **Scribble recipe fix:** `vector-effect: non-scaling-stroke` + `pathLength="1"` + `stroke-dasharray: 1` draws only ~60% of the line in Chromium (the dash is measured in screen space). Removed `vector-effect`; now draws fully. This is a bug in the `hand-drawn-marks` recipe code.

## Weak picks / engine bugs worth fixing
- Three history sections in one page (stats `milestone-line`, story heritage "Since 19xx", team `company-timeline`). Each is fine alone; together they repeat. I split them into families-by-year / area knowledge / people.
- `pass-ladder` for real estate (above).
- `atmosphere-dusk-full` copy and phone plan are restaurant-only ("Reserve a table", date/guests).
- `proof-accreditation-badges` wireframe is US nonprofit badges.
- Audit false positive: "10 marla plot, sold in November" flagged as a mirrored-pair headline.
- Audit note "glass-overuse" counts backdrop-filter in the header, the footer glass bar (which the footer recipe requires) and the reduced-transparency fallback.

## Audit
`node tastekit-mcp/dist/cli.js audit zameen-dha/index.html --fonts "Libre Caslon Display,Albert Sans" --direction warm-organic` → 0 errors, 0 warnings (notes only, see above).
QA: no horizontal scroll at 375 or 1440; listing filters, rail categories, sheet (native dialog: Esc, focus trap, focus returns), swipe rows with counts and 44px arrows; reduced motion leaves headings unsplit and everything static.

## Photos (Unsplash, hot-linked, each checked HTTP 200 and by eye)
| Where | ID | Shows |
|---|---|---|
| hero | photo-1600585154340-be6161a56a0c | modern house at dusk, lights on, big tree |
| listing Phase 6 | photo-1600047509807-ba8f99d2cdde | two-storey house, timber cladding, lawn |
| listing Phase 8 | photo-1600566753190-17f0baa2a6c3 | timber and black house, gravel drive |
| listing Phase 4 rent | photo-1600563438938-a9a27216b4f5 | gabled modern house, concrete-post wall |
| listing Phase 5 | photo-1523217582562-09d0def993a6 | white flat-roof house, lawn path |
| features 1 | photo-1600607687939-ce8a6c25118c | open living room, grey sofa |
| features 2 | photo-1600210492486-724fe5c67fb0 | living room, photo wall, plants |
| features 3 | photo-1600607687644-c7171b42498f | bedroom, black-framed doors |
| process 1 | photo-1613490493576-7fde63acd811 | white house with pool |
| process 2 | photo-1600047508788-786f3865b4b9 | entrance hall, timber stair |
| process 3 | photo-1503387762-592deb58ef4e | hands marking up a floor plan |
| process 4 | photo-1556912173-3bb406ef7e77 | white kitchen, marble tops |
| story | photo-1600596542815-ffad4c1539a9 | white three-storey house, pool |
| footer | photo-1600585154526-990dced4db0d | dark facade, lit entrance at dusk |
Plots use drawn site plans (SVG), not stock photos. QR code generated locally (encodes the wa.me link).
