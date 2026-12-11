# zameen-dha: build notes and engine feedback

Brief: "Bahria & DHA Homes, a family-run real estate agency in DHA Lahore since 2006, 1,200+ families moved, houses and plots for sale and rent, WhatsApp 0300 5550188, book a viewing"
Command: `node tastekit-mcp/dist/cli.js decide "<brief>"` (variant 0, engine built from main b54f3ec). Full answer: `tastekit-spec.md`.
Rebuilt on the new engine from the first build. Listings, the hero, features, process, story, contact and footer were kept where the new spec still calls for the same recipe; stats, team, pricing, tokens and the chapter rhythm were rebuilt.

## Old vs new engine

| | Old engine | New engine (b54f3ec) |
|---|---|---|
| Niche | Real estate (agencies, developments, listings) | same |
| Direction | Warm Organic (runner-up Swiss Editorial) | same |
| Palette primary | #291F18 espresso (accent = ink, so the unit-accent rule was invisible) | #074C3D deep green, secondary #5E571A olive, neutral tint #6E8872; accent = primary-800 |
| Fonts | Libre Caslon Display + Albert Sans | same |
| Motion level | expressive | expressive (same 4 patterns + float-gentle) |
| Rhythm | Compact utility | Numbered chapters |
| Hero copy | restaurant wording (date / guests, "Reserve a table", italic second line) | real-estate wording (buy-rent / area / type / budget search, "Book a viewing", upright muted second line) |
| Stats | `milestone-line` | `statement-rows` |
| Team | `company-timeline` | `specialist-directory` |
| Pricing | `pass-ladder` (I used `fee-schedule`) | `object-tiers` |
| Proof wireframe | US charity badges | registration / regulator / rating / membership |
| Imagery | no photos in features, no footer photo | 4 feature photos and a footer photo in the plan |

Unchanged picks: nav `category-rail`, hero `atmosphere-dusk-full`, listings `property-listings`, features `sticky-copy-photos`, process `photo-columns`, story `story-heritage-block-thumb-row`, proof `proof-accreditation-badges`, contact `whatsapp-first`, footer `scene-photo-glass-bar`, background `tonal-wash`.

## What was used
- Direction Warm Organic. Fonts Libre Caslon Display 400 and Albert Sans 300 to 600. The spec's token block is pasted as is.
- Order and recipes:
  - nav `category-rail`: the main bar has search, the tel: link and Book. The rail lists categories and phases, then the chapters 05 to 08.
  - hero `atmosphere-dusk-full`: the dusk photo with a four-field search bar. On phones the fields move into a sheet.
  - 01 listings `property-listings`: a sticky filter bar, and a Filters sheet on phones.
  - 02 features `sticky-copy-photos`: now 4 features, as the imagery plan asks.
  - 03 process `photo-columns`: a swipe row on phones.
  - 04 stats `statement-rows`: a real `<table>` with a caption and `th scope=row`. The source column moves under the label on phones, and there is a heavy accent rule above the closing line.
  - 05 story `story-heritage-block-thumb-row`: the six thumbs are area guides.
  - 06 team `specialist-directory`: search, toggle chips with aria-pressed, an aria-live count and a 150ms cross-fade. On phones the chips form one sticky row, with 6 rows shown and then "Show all 12".
  - 07 pricing `object-tiers`: the one inverted band, with the brand green as the page. The drawings are a plot, a small house and a two-storey house, growing 110, 154 and 209px on one baseline. Their lines draw in once and lift 4px on hover. On phones they become a swipe row with the pick first and a count.
  - proof `proof-accreditation-badges`: 4 badges.
  - 08 contact `whatsapp-first`.
  - footer `scene-photo-glass-bar`.
- Numbered chapters: every section chip carries its number (01 to 08) in the accent, and the rail repeats 05 to 08. Section labels stay filled chips, as the spec says.
- Background: `tonal-wash`, as the fixed page layer under the colour shift.
- Motion:
  - `section-color-shift`: the page deepens from pale sage to a darker sage after the process section. The green fees band is solid.
  - `word-rise-css` on the contact head.
  - `press-feedback` on all buttons.
  - `image-parallax-frame` on the story photo.
  - `float-gentle` on the feature UI chips.
  - Other moments: the hero zooms from 1.06 to 1, the process photos settle once, and the fee drawings draw in once.
  - Under reduced motion all of it is static. The `motion-ok` class is never added, so headings are not split.
- Graphic language: a hand-drawn scribble in the story paragraph, a hand-drawn arrow at the WhatsApp CTA and a static stamp seal on the story photo.

## Kept from the first build (hard-won)
- Verified photos (table below), the plot site plans drawn in SVG and the QR code generated locally for the wa.me link.
- Listing filter state is shared by the hero bar, the filter bar, the sheet, the rail and the header search. The sheet is a native `<dialog>`: Esc closes it, focus is trapped and returns, and the page scroll locks. Save buttons use aria-pressed. Swipe rows have 44px arrows and a count; the swipe code now sorts items by their visual position, so the pricing row, whose pick is moved first with CSS `order`, counts correctly.
- The scribble without `vector-effect`, which the engine's `hand-drawn-marks` code now includes.
- Honesty:
  - Listings, prices, staff names, figures and registration numbers are labelled as samples and carry `[REPLACE]` comments.
  - Badges use 0000 numbers and are not links.
  - Staff have initials, not faces.
  - The footer closing band shows "1,200+ families moved since 2006" instead of a star rating.

## Deviations (and why)
1. **Grid: wide containers, not a single 640px column.** This was raised before and has not changed. "Single 640px column" cannot hold a 3-up listing grid, a 3 + 9 directory or a 3-tier shelf. The 640px column is used for prose only.
2. **`specialist-directory` with 12 people, against its own "Don't use when: fewer than about 12 people".** The brief says "family-run" and gives no head count. I built the directory at its minimum, 12 sample people with Bahria Town as an area because it is in the agency's name, with initials only, and labelled them as samples. With fewer real staff the agency should switch to `initials-monograms`, the engine's own alternative.
3. **`object-tiers` prices are commission terms, not "per delivery and per month".** The tiers are what is being sold or let (a plot, a house to let, a house to sell), so the drawings can grow honestly. Each tier shows a worked example in PKR. Buyers' fees and excluded government charges sit right under the prices.
4. **The pick's drawing is filled with primary-300, not "the accent".** On a page that is itself the brand colour, an accent fill would vanish.
5. **The phone dock is "Book a viewing" (WhatsApp) plus a round search button.** The hero phone plan says "one full-width 'Book a viewing' button" and also says the search fields "open in a sheet from the button". One button cannot do both, so the search sheet gets its own 52px icon button next to it.
6. **The colour shift stays light, with the green fees band as a solid section.** The same reason as before: a whole-page shift to green would leave the neighbouring sections' explicit text colours on a dark ground mid-transition.
7. **The footer closing band has no star rating.** The brief has no reviews, so a rating would be invented. It shows the brief's real figure instead.
8. **Statement rows: one figure (1,200+) is from the brief; the rest are samples.** The rows say where each figure would come from, the head says nobody audits them, and a flat year (2025 vs 2026) is shown as the recipe asks. There is no PDF report to link, so the closing link asks for sales by phase on WhatsApp.
9. **Proof membership badge.** The recipe's four slots are registration, regulator, rating and membership. There is no real rating, so the four are DHA registration, FBR NTN, the Punjab licence and association membership, all with 0000 numbers.
10. **Status tags stay tonal** (ink, outline, faded) under "No second hue", as before.

## Remaining engine issues
- **The page grid conflicts with the sections it picks.** "Single 640px column / images break out to 960" is still chosen for a 12-section full marketing site whose listings, directory and pricing recipes all need 9 to 12 columns.
- **There is no team-size gate.** `specialist-directory` is picked for a "family-run" brief although its own rule says not to use it under about 12 people. The engine should prefer `initials-monograms` or `portrait-grid-sheet` when the brief suggests a small team.
- **The `object-tiers` copy is subscription-shaped** ("price per delivery and per month", "how often it ships"). For real estate the engine should either re-word it to fit or prefer `fee-schedule`, which it already lists as the alternative.
- **A must-include lands in the wrong section.** "Featured listings with price, beds/baths, area, status badge" is attached to the **pricing** section in the page composition. It belongs to product-grid.
- **The hero phone plan contradicts itself.** The single sticky "Book a viewing" button is also the button that opens the search fields.
- **The footer recipe is travel-shaped.** It still asks for a star rating with a review count and groups named "Experiences / Destinations", and it has no path for a brief without reviews.
- **There are three history-flavoured blocks.** The statement rows, the heritage story ("Since 19xx") and the area-guide thumbs cover some of the same ground. This is better than the old three-timeline stack, but the story recipe still asks for "archival thumbnails" a 2006 agency does not have.
- **Audit notes.** `glass-overuse` counts the header blur, the footer glass bar that the recipe requires, and the reduced-transparency fallback. `heading-weight-sprawl` counts the h3 weights in listing cards.

## Audit
`node tastekit-mcp/dist/cli.js audit zameen-dha/index.html --fonts "Libre Caslon Display,Albert Sans" --direction warm-organic` gives 0 errors, 0 warnings and 3 notes (glass-overuse, small-touch-target, heading-weight-sprawl; see above). The first run also flagged "File checked, token paid" as a mirrored pair, which was rewritten.

QA, with Playwright:
- No horizontal scroll at 320, 375, 768, 1024 or 1440. The rail fits at 1440 and fades at 900 to 1279. At 320 the header button overflowed by 39px, a bug carried over from the first build; it now reads "Book" below 360px.
- No JS errors. All interactive targets at 375 are at least 44px.
- Directory: Rentals leaves 4, then + Bahria Town leaves 1, and clearing brings back 12. "Show all" moves focus to the first newly shown row, and searching "phase 8" gives 3.
- The sheet opens from the dock with focus on its first field; Esc closes it and focus returns.
- The fees swipe count reads 1 / 3, then 2 / 3.
- Reduced motion: no motion-ok class and no split headings.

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
| features 4 (new) | photo-1600566753086-00f18fb6b3ea | open-plan lounge, timber stair, a dog on the rug |
| process 1 | photo-1613490493576-7fde63acd811 | white house with pool |
| process 2 | photo-1600047508788-786f3865b4b9 | entrance hall, timber stair |
| process 3 | photo-1503387762-592deb58ef4e | hands marking up a floor plan |
| process 4 | photo-1556912173-3bb406ef7e77 | white kitchen, marble tops |
| story | photo-1600596542815-ffad4c1539a9 | white three-storey house, pool |
| footer | photo-1600585154526-990dced4db0d | dark facade, lit entrance at dusk |

The plot listings use drawn site plans (SVG), not stock photos, and the fee drawings are inline SVG. No local assets.
