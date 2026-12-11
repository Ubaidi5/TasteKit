# zameen-dha: build notes and engine feedback

Brief: "Bahria & DHA Homes, a family-run real estate agency in DHA Lahore since 2006, 1,200+ families moved, houses and plots for sale and rent, WhatsApp 0300 5550188, book a viewing"
Command: `node tastekit-mcp/dist/cli.js decide "<brief>"` (variant 0, engine round five, main 217c3bf). Full answer: `tastekit-spec.md`.
Round five (PR #38) changed no pick for this brief: only wording lines moved (heritage year, team groups, footer channels, photo rules, stamp text). The site got small targeted edits; everything else is as in round three.

## Round five changes

| What changed in the spec (8c18af3 → 217c3bf) | What changed on the site |
|---|---|
| Story heritage pattern: "'Since 19xx' heading … large sepia photo" → **"'Since 2006' (the brief's year) heading … large photo"** | The 05 story heading now leads with the year: "Since 2006, we have walked DHA one phase at a time." (was "Twenty years of DHA, one phase at a time."); the chip moved from "Area guides · since 2006" to "Our story · area guides" so the year isn't said twice. No sepia was ever applied beyond the direction's own shared grade (`sepia(.08)` in the spec's `t-warm` treatment), which stays because the spec prints it. |
| Stamp code: "Roasted in Lahore • Since 2013" → **"Bahria & DHA Homes • Since 2006 •"** | The story stamp's ring text and `aria-label` now read exactly that (was "DHA Lahore • Family-run • Since 2006 •"). Checked at 2x: the text closes the ring with no overlap. |
| Team `care-team-by-role` wording: clinic groups → **"Sales by area, Rentals, Files and transfers"**; Needs → **"the real agency registration and dealer licences, where they exist"**; phone plan adds **"a 48px 'Book a viewing' button after the last group"** | Groups renamed "Sales by area" (with the sub-line "Houses and plots, shown by the agent who knows the phase"), "Rentals" and "Files and transfers"; Front desk stays (deviation 5). Every "DHA card 0000" credential is now "Dealer licence 0000", the note under the groups says "Names and licence numbers are samples", and the [REPLACE] comment asks for the agency registration and dealer licences. The phone button was already there (round three). |
| Footer `scene-photo-glass-bar`: "social icons" → **"own channels"**; "No social accounts in the brief: 'own channels' are the ones it names (WhatsApp, phone, email) or nothing" | Already satisfied: the glass bar has only the WhatsApp and phone icons (both from the brief). No change. |
| Imagery: "count them in, never trim them" → **"plan for all of them, or give a whole row its own fallback … never half a row"** | Already satisfied: features (4) and process (4) are full photo rows; the story's six thumbs are one whole row of text area-guide tiles (the row's own fallback). Round three's deviation 2 is no longer a deviation. |
| No-photos line now names **product-grid and features** and adds **"items and cases labelled 'Sample'; a named city, area or landmark: Wikimedia Commons, with author and licence credited"** | Each of the six listing tiles now carries its own small "Sample · stand-in photo" tag on the photo (the two plot cards: "Sample · drawn plan"), on top of the existing "Sample listings for this demo" note. Features already had its stand-in line; the named place (Jasmine Block) was already a credited Commons photo. |
| Imagery note "trimmed because the brand reads quiet" → "the direction's look is quiet" | Wording only; nothing to change. |
| Round-five general rules (scores as "Rating to come", no-email footer, accent on the main action's button, links never stick, stats under a hero number row) | Checked, nothing to change: there is no rating or score anywhere (the footer shows the brief's "1,200+ families moved since 2006"); the brief has no email and this footer isn't built on one; the main action's buttons are the accent green; the only sticky parts (features card, filter bar) hold no links (the card is `aria-hidden` copy, the bar is form controls); the hero has no number row. |

Round three is again a targeted refresh: the team section was rebuilt for the new pick and every photo that could read as the agency's own is now an honest, labelled stand-in. Everything else (listings and their filter state, hero search, features, process, statement rows, story, fees band, proof, contact, footer, phone dock, motion) is unchanged.

## Round three changes

| What changed in the spec (ceaa9d2 → 8c18af3) | What changed on the site |
|---|---|
| Team `portrait-grid-sheet` → **`care-team-by-role`** ("Credentials first"; "No photos given: initials or words, not faces"; phone plan `open-stack`) | Portrait grid, its `<dialog>` bio sheet and the sheet JS removed. New "06 Agents · Who looks after you" on a pale brand-tint band, with one journey line under the head. **Nine people in four groups, in the order a visitor meets them**: Front desk (Rabia, who answers the WhatsApp number, added because the recipe says every role that touches the visitor counts), Houses to buy or sell (4), Houses to rent (2), Plots, files and transfer (Mushtaq sahib, Kashif). Each group is a `<ul aria-labelledby>` under an `h3` in the display face at 28px in the left 3 columns, with a small sub-line; people sit in the 9 columns on the right, four across: an 80px initials tile (no faces exist), name 16px semibold, one 14px credential line with the phases they cover and "DHA card 0000". Hairlines between groups, 40px rhythm. Groups fade in one after another (140ms apart), static under reduced motion. Tablet: label on top, three across. Phone: label, then 60px rows with a 44px initials tile; one full-width 48px "Book a viewing" button after the last group; nothing else to tap. Names and card numbers are labelled samples. |
| New sourcing line: **"No photos from the client: in hero, process, story, footer use honest stand-ins (the city, the street, the product, captioned without claiming to be theirs) or the placeholder frame, or fewer photos; never a stock interior, team or project passed off as theirs"** | **Story:** the stock white villa with a pool (shown next to the founder's story, `data-replace` "the office front") is replaced by a real street in **Jasmine Block, Bahria Town Lahore** (Wikimedia Commons, AlidPedian, CC BY 4.0), saved locally as `jasmine-block-bahria-town-lahore.jpg` because the Commons API and upload host rate-limited this container; a visible caption names the place, says it is not the office, and credits the photographer. **Hero:** the dusk house stays (the recipe needs an evening exterior with lit windows, and no free photo of a DHA house at dusk exists) with a small visible label "Stand-in photo of a house elsewhere". **Process:** the four photos stay with a line under them, "Step photos are stand-ins from elsewhere, with no real client in them". **Footer:** the glass bar now reads "listings, prices and names are samples; photos are stand-ins". Every `data-replace` now asks for the agency's own photo. **Features** (not named in the line, but the same stock rooms with "Listing sent" chips) get the same treatment: one line under the list. |
| Typography, motion never-do, copy tells and headline system now point to their own calls instead of being printed in full | Nothing to change: the page already follows them. |
| Motion patterns: reduced-motion plans now come with each pattern's code | Nothing to change: all four already behave as before under reduced motion. |
| Imagery: product-grid and process rows say "as hero" | Nothing to change. |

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
  - 06 team `care-team-by-role` (round three): nine people in four role groups, initials tiles, one credential line each. See Round three changes.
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
  - Hero, features, process and footer photos are labelled stand-ins; the story photo is a credited Commons photo of a real Bahria Town street, captioned as such.
  - The footer closing band shows "1,200+ families moved since 2006" instead of a star rating.

## Deviations (and why), after round five
1. **Initials instead of faces in `care-team-by-role`.** The recipe allows it ("initials where there are no photos"), so this is no longer a deviation, only a note: swap in real portraits shot in one light when they exist.
2. ~~Story thumbnails stay text area guides, not six photos.~~ Resolved in round five: the engine now allows "a whole row its own fallback (drawn thumbs …)", and the six text area-guide tiles are exactly that (one whole row, never half). Only one honest photo of an area the agency covers was found (the Jasmine Block street); stock houses captioned "Phase 5" would misrepresent the place.
3. **Hero, features and process keep stock photos as labelled stand-ins** rather than placeholder frames or fewer photos. The engine allows "honest stand-ins … captioned without claiming to be theirs"; these show the product (a house, a room) and each section says plainly they are from elsewhere. The hero needs an evening exterior that no free photo of DHA offers.
4. **The story photo is a local file, not a hot-link.** Wikimedia rate-limited this container (429 on the API and upload host), so the verified 960px rendition is saved in the folder with its CC BY 4.0 credit on the page.
5. **Front desk is a group of one, on top of the spec's three groups (Sales by area, Rentals, Files and transfers).** The recipe's own example has one, and its "people, honestly" rule asks for the person who answers the phone; its "don't use when: groups of one are noise" is aimed at every group being one.
6. **Broken overlaps in three places, not everywhere.** The listings grid, statement rows, fees tiers and team groups stay aligned: they are for comparing.
7. **The pick's drawing in the fees band is filled with primary-300, not "the accent".** On a page that is itself the brand colour, an accent fill would vanish.
8. **The colour shift stays light, with the green fees band as a solid section.**
9. **Statement rows: one figure (1,200+) is from the brief; the rest are samples,** labelled as such. **Proof badges** use 0000 numbers and are not links. **Status tags stay tonal** under "No second hue".

## Remaining engine issues (round five)
- **The listing tiles still need a per-item rule the engine leaves implicit.** "Items and cases labelled 'Sample'" fixes the honesty, but `property-listings` itself still asks for "a photo per listing"; for a brief with no photos the recipe could offer its own row fallback (drawn plans, as the plot cards here use) instead of six stock houses with tags.
- **The heritage pattern's "six archival thumbnails" still assumes old photos exist** for every brand; the new "whole row fallback" line fixes the count, but the story recipe text itself could name text tiles (area guides) as its fallback.
- **The team group example is now niche-true but drops the front desk** the recipe's own "people, honestly" rule asks for (the person who answers the number); the example could keep it ("Front desk, Sales by area, Rentals, Files and transfers").
- Fixed by the engine in round five (from the round-three list below): team wording now follows the niche; the no-photos line covers product-grid and features; "Since 19xx"/"sepia" now use the brief's year; the footer says "own channels"; Commons is named for named places; "count them in" now allows a whole-row fallback.

## Remaining engine issues (round three, for history)
- **`care-team-by-role` speaks clinic in an estate agency's spec.** The one-line summary in the spec is "Staff grouped as the visitor meets them (Dentists, Hygienists, Front desk)", the phone plan's button is "Book an appointment" and the honest line asks for "registration numbers". The pick itself works for a family agency; its wording should follow the niche (agents by area, rentals, files and transfer; "Book a viewing").
- **The "No photos from the client" line names hero, process, story and footer but not product-grid or features**, which on this page hold the most stock houses and rooms (six listing tiles, four rooms with "Listing sent" chips). Listings are labelled samples here, but the engine should cover every photo slot, or say why listings are exempt (index tiles of sample items).
- **The story imagery count still assumes photos of the place exist** (7 story photos for a set of housing phases); the plan should allow photo-free thumbs (area guides, drawn maps) when there are no real photos.
- **Honesty captions trip the copy lint.** "Stand-in photo, not one of our listings" was flagged as the ', not X' antithesis tell; the lint could skip captions and labels, or the engine could suggest wording for stand-in labels.
- **Stand-ins of "the city, the street" need a source the engine doesn't name for this case.** Unsplash has nothing for DHA or Bahria Town; Wikimedia Commons does (CC BY), but the imagery plan only mentions Commons "for real places, artworks and history". Saying "search Commons for the neighbourhood" in the no-photos line would help.
- **The footer recipe still says "social icons right"** in the glass bar while the brief rule says to leave social links out; the bar's two icons are the brief's own channels (WhatsApp, phone).
- **The heritage pattern still reads "Since 19xx" and "large sepia photo"** for a 2006 agency, while the imagery plan says "never fake sepia".
- Fixed by the engine since round two: `portrait-grid-sheet` is no longer picked for a brief without portraits.

## Audit (round five)
`node tastekit-mcp/dist/cli.js audit zameen-dha/index.html --fonts "Libre Caslon Display,Albert Sans"`: **0 errors, 0 warnings, 0 notes** ("no known patterns found").

QA with Playwright (local server, port 8802, stopped after): no horizontal scroll at 320, 375 or 1440, with and without reduced motion; no console errors, page errors or failed requests. Element screenshots checked at 1440 and 375: listings (the new Sample tags sit bottom-left on each photo, clear of the status chip and save button), story (new heading, stamp text checked at 2x), team (new group names, licence lines), footer (unchanged). Search sheet, filters, swipe rows and the phone dock were not touched.

## Audit (round three)
`node tastekit-mcp/dist/cli.js audit zameen-dha/index.html --fonts "Libre Caslon Display,Albert Sans"` (with or without `--direction warm-organic`): **0 errors, 0 warnings, 0 notes** ("no known patterns found"). The first pass flagged the hero's "Stand-in photo, not one of our listings" as a ', not X' note; reworded.

QA, with Playwright (local server, port 8802):
- No horizontal scroll at 320, 375 or 1440, with and without reduced motion. No console errors, page errors or failed requests.
- Team: four groups, each `ul` labelled by its `h3`; at 375 the only control is the 48px "Book a viewing" button (the front-desk number is plain text there; it is linked in the header, dock and footer). Reduced motion: groups visible at once.
- The search sheet still opens from the keyboard and closes on Esc; listings filters, swipe counts and the fees row unchanged from round two.
- Screenshots checked at 1440 and 375: hero label, features and process notes, story photo and caption (the caption stays clear of the overlapping story card), team, footer.

## Photos (Unsplash hot-linked, each checked HTTP 200 and by eye; one Commons photo saved locally)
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
| story (round three) | Wikimedia Commons `File:Jasmine_Block,_Bahria_Town,_Lahore.jpg`, AlidPedian, CC BY 4.0, saved locally as `jasmine-block-bahria-town-lahore.jpg` (960×960) | a residential street in Jasmine Block, Bahria Town Lahore, at dusk: gabled two-storey houses, a carved wooden gate, a motorbike |
| footer | photo-1600585154526-990dced4db0d | dark facade, lit entrance at dusk |

Removed in round three: story `photo-1600596542815-ffad4c1539a9` (a white villa with a pool, read as the agency's office). The plot listings use drawn site plans (SVG), and the fee drawings are inline SVG. One local asset: the Commons story photo.
