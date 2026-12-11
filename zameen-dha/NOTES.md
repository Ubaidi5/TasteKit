# zameen-dha: build notes and engine feedback

Brief: "Bahria & DHA Homes, a family-run real estate agency in DHA Lahore since 2006, 1,200+ families moved, houses and plots for sale and rent, WhatsApp 0300 5550188, book a viewing"
Command: `node tastekit-mcp/dist/cli.js decide "<brief>"` (variant 0, engine round two, main ceaa9d2). Full answer: `tastekit-spec.md`.
Round two is a targeted refresh of the b54f3ec build: the team section was replaced, the page grid now overlaps on purpose, and the footer groups follow the new wording. Everything else (listings and their shared filter state, hero search, features, process, statement rows, story, fees band, proof, contact, phone dock) was kept.

## Round two changes

| What changed in the spec (b54f3ec → ceaa9d2) | What changed on the site |
|---|---|
| Team `specialist-directory` → **`portrait-grid-sheet`** ("No photos given: get real portraits first or switch") | Directory, search, filter chips and their JS removed. New grid of **8 people** (a small family office: Mushtaq sahib, his son and daughter, five agents) four across on desktop, three on tablets, two on phones; every person is one `<button aria-haspopup="dialog">` with a 4:5 tile, name (18px semibold) and role (15px muted). There are no real portraits, so each tile is the person's **initials** in the display face on one sage tint with a hairline frame and "Portrait to come", identical for everyone (no faces, no stock). Tiles fade up in a 60ms stagger once. A tap opens a native `<dialog>` bio sheet: from the right at 440px on desktop (280ms), a bottom sheet (max 90svh) on phones; initials, name, role, a two-sentence bio of what they do for the visitor, works-in, years with the firm, "Agent card 0000 (sample)", "Ask for … on WhatsApp" and "Call the office"; Esc and the close button close it and focus returns to the person. Names, bios and card numbers are labelled samples. |
| Page grid **Single 640px column → Broken grid overlaps** (5–15% offsets) | Three deliberate overlaps on desktop: the features sticky card now reaches about 8% into the photo column (the UI chips on the photos moved to the right edge so the card never covers them); the story copy sits on a card that overlaps the photo by one column and drops about 22%, with the stamp moved to the photo's top-left corner; the process photos step down on every other column. On phones the story card overlaps the photo's bottom by 56px; nothing scrolls sideways. Round one's deviation 1 (wide containers instead of 640px) is gone. |
| Footer: groups **About, Buy, Rent, Contact**, brand line "about who it is for", no star rating, no social accounts | Groups renamed and refilled: About (our story, agents, figures, area guides), Buy, Rent, and Contact (WhatsApp, call, office map, book a viewing), which never folds on phones. Brand line now says who it is for. The closing band keeps the brief's real figure ("1,200+ families moved since 2006"); the glass bar keeps only the WhatsApp and phone icons (channels from the brief, not social accounts). |
| Nav adds a **'Book a viewing'** button; hero phone plan now gives search its own round button | Both were already so (round one deviation 5 resolved by the engine). Fixed a flex gap that rendered the header button as "Book  a viewing". |
| `object-tiers` copy now allows "a fee or commission with one worked example" | Already built that way (round one deviation 3 resolved by the engine). |
| "Featured listings" must-include moved from pricing to the listings grid | Already where the listings are; nothing to change. |
| Imagery 11 → **17** (features 4, process 4, story 7, footer 1) | Features 4, process 4, footer 1 and the story photo were already there. The six story thumbnails stay **text area-guide tiles**, not photos: see deviation 2. |
| "Weights loaded: Albert Sans 300/400/500/600, no faux bold" | `b, strong` set to 600 and `font-synthesis: none` on body. |

Also fixed while checking 375px: the story paragraph's last full stop sat alone on its own line under the hand-drawn underline.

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
  - 06 team `portrait-grid-sheet` (round two): 8 initials tiles, bios in a side / bottom sheet. See Round two changes.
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
  - Staff have initials, not faces, until real portraits are taken.
  - The footer closing band shows "1,200+ families moved since 2006" instead of a star rating.

## Deviations (and why)
1. **Initials instead of portraits in `portrait-grid-sheet`.** The recipe needs real portraits of everyone and says "No photos for everyone: … use initials-monograms instead". There are none, so the grid keeps the recipe's structure, ratio, button and sheet but every tile is the person's initials, identical in style, marked "Portrait to come". Swap in real portraits (one light, one crop) when they exist.
2. **Story thumbnails stay text area guides, not six photos.** The imagery plan now counts 7 story photos ("recent photos of the area, the work or the product, never fake sepia"). There are no verified photos of the individual DHA phases (a Commons search for DHA Lahore found nothing usable), and stock houses captioned "Phase 5" would misrepresent the place. The six tiles keep the niche's must-include (area guides with average asking prices, labelled samples).
3. **Broken overlaps in three places, not everywhere.** The listings grid, statement rows, fees tiers and team grid stay aligned: they are for comparing, and overlapping them would hide prices and names.
4. **`specialist-directory`'s round-one deviation is gone** (the engine no longer picks it for a family-run brief).
5. **The pick's drawing in the fees band is filled with primary-300, not "the accent".** On a page that is itself the brand colour, an accent fill would vanish.
6. **The colour shift stays light, with the green fees band as a solid section.** A whole-page shift to green would leave neighbouring sections' explicit text colours on a dark ground mid-transition.
7. **Statement rows: one figure (1,200+) is from the brief; the rest are samples,** labelled as such.
8. **Proof badges** are DHA registration, FBR NTN, the Punjab licence and association membership, all with 0000 numbers and not links (no real rating to show).
9. **Status tags stay tonal** (ink, outline, faded) under "No second hue".

## Remaining engine issues
- **`portrait-grid-sheet` is picked with no portraits in the brief.** Its own honesty line says to switch when there are no photos, and the engine lists `initials-monograms` as the alternative; for a brief that gives no staff photos the engine should pick that directly (it now gets the team size right: small team, no directory).
- **The story imagery count assumes photos of the place exist.** "7 story photos" for an agency whose place is a set of housing phases invites stock houses passed off as specific phases; the plan should allow photo-free thumbs (area guides, drawn maps) or ask for real ones.
- **"Broken grid overlaps" for a listings-heavy site** gives no guidance on which sections may overlap; comparison sections (listings, fees, figures) should stay aligned and the spec could say so.
- **The footer recipe still says "social icons right"** in the glass bar while the brief rule says to leave social links out; for a brief with only WhatsApp and a phone, the bar's icons should be named as channels.
- **The heritage pattern still reads "Since 19xx" and "large sepia photo"** for a 2006 agency, while the imagery plan now says "never fake sepia".
- **Lint:** the three-card-grid check counts any `repeat(3, …)` that isn't a gallery or pricing, so a recipe-prescribed three-across portrait grid on tablets trips it (built here with `auto-fill`); "people who" in a team head trips the audience-framing note even though the recipe's own example head uses it.

## Audit
`node tastekit-mcp/dist/cli.js audit zameen-dha/index.html --fonts "Libre Caslon Display,Albert Sans"` (with or without `--direction warm-organic`): **0 errors, 0 warnings, 0 notes** ("no known patterns found").

QA, with Playwright:
- No horizontal scroll at 320, 375, 768, 1024 or 1440, nor with reduced motion at 375/1440. No console errors or failed requests.
- All controls 44px+; the only shorter hits are listing titles, whose stretched link covers the whole card, and the hero/sheet selects, which sit inside 64px labelled fields.
- Team: Enter on a person opens the bio sheet (side sheet at 1440, bottom sheet at 375) with focus on Close; Esc closes it and focus returns to the person. Reduced motion: tiles visible at once, the sheet just appears.
- Listings filters, the search sheet, swipe counts and the fees row work as in round one.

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
