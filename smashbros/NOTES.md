# Smash Bros: build notes

Brief: "Smash Bros, smash burger joint in Karachi, signature double smash, order on WhatsApp or book a table, playful, scroll animation"
Spec: `tastekit-spec.md` (decide, variant 0, engine round five, main 217c3bf; built first on round two, ceaa9d2, refreshed on rounds three/four, 8c18af3). Direction Neo-Brutalist Pop, fonts Shrikhand (display), Gabarito (body) and DM Mono (labels) from Google Fonts. Palette tokens copied from the spec block as they are (primary #E64E3C sits on 500, secondary **#A58613 mustard**, `--border` is the ink). `--ink` now just points at `--border`.

Round two is a targeted refresh: the palette's secondary, the contact section and the nav/footer wording changed; everything else (hero band, ticker, layer-stack story, layered-rise heritage, menu rows with hover-follow, proof breakdown, map footer, phone bar) was kept.

## Round five changes

Round five (PR #38) changed no pick for this brief (same direction, fonts, palette, section order, recipes, motion and background). The new answer adds honesty lines; each was applied.

| What changed in the spec (8c18af3 → 217c3bf) | What changed on the site |
|---|---|
| Hero **proof numbers**: no reviews or figures in the brief → the rating and any count are a labelled placeholder ("Rating to come", `data-replace`), never a number, or one real fact from the brief | Hero band left panel: the 4.7 / 5 and the three customer-initial avatars are gone; it reads **"Rating to come"** (display face, muted, smaller) over "Google rating and review count go here" (`data-replace`). Right panel: the invented "38,412 doubles smashed in 2025" became one real fact from the brief: **"Karachi"**, "smashed here, eaten in or sent out on WhatsApp". |
| Proof (`proof-guest-rating-breakdown`): score, count and sources are a placeholder **"Rating to come", never a number** (round three allowed a labelled sample score) | Score 4.7 → **"Rating to come"**; verdict "No reviews connected yet"; the line under it says nothing here is a number until real reviews are linked; sources "Google · to come", "Foodpanda · to come" (Tripadvisor dropped: the brief names no listing there); the five category rows keep their labels but the rules are empty tracks and the values read "–". The one sample quote keeps its "Sample quote" footer. |
| Story pattern: **'Since [year]' (ask for the year; never invent one)**, no "sepia" | Heading "Since 2019" → **"Since [year]"** (`data-replace`); "March 2019", "in 2021" and "60 doubles a night" are gone from the copy, and the years are gone from the thumbs' `data-replace` labels. The hero seal "Since 2019 / Boat Basin" now carries the brief's real fact: **"Double / Smash"** (`aria-label` "Our signature: the double smash"). |
| Imagery: **"plan for all of them, or give a whole row its own fallback; never half a row"**, items labelled "Sample" | Story thumbs: the row had 5 of the pattern's 6; added a sixth verified stand-in (`photo-1603064752734…`, a single cheeseburger, freed from the menu) so the row is whole (1 + 6 = 7, the full story budget). Menu: the round-three `hover-follow-image` previews were stock photos on **6 of 12** rows (half a row, and stock dishes shown under our dish names); the preview now shows each row's own **drawn dish** at large size on every one of the 12 rows, matching the all-drawn thumbs. Hero: the product card's stock thumb became the drawn Double; the three round subjects are the recipe's no-cut-out fallback, labelled "sample photos" in the line over the wordmark and "Sample photo:" in their alt text (no more "The Double:" on a stock burger). |
| Footer `visit-map-hours`: "social as words" → **"own channels"**; "never icons for accounts that may not exist" | The "Order" group became **"Reach us"**: WhatsApp, Call 021 0000 0000, Reserve a table. No icons. |
| Round-five footer email rule (a footer with no email in the brief shows the email as a plain-text `[REPLACE]` line, no mailto) | This answer has no email line for this brief, but the brief gives no email either: `hello@smashbros.pk` (a mailto link) became a plain-text `[REPLACE] hello@your-domain` with `data-replace`. "Find us" stays the closing heading (the recipe's) and "Reserve a table" its button. |
| Round-five lines already satisfied | Accent / main action: "a second, contrasting colour only on the primary buttons" was already so (mustard secondary on the main buttons). No section with links sticks except the nav bar and the menu's tabs strip (that line is not in this answer). Palette, fonts, nav, motion, background unchanged. |

Also fixed while checking: the hover-follow preview sat inside the menu section, whose `content-visibility: auto` (layout containment) made its `position: fixed` relative to the section, so the preview drew hundreds of pixels above the cursor (it was broken in round three too). The preview element now sits just after the section.

## Round three changes

Rounds three and four changed no pick for this brief (same direction, fonts, palette, section order, recipes, background). The new answer adds four lines; each one was applied.

| What changed in the spec (ceaa9d2 → 8c18af3) | What changed on the site |
|---|---|
| Background `paper-grain` gains **"Opaque sections"**: every section is its own full-bleed colour, so a fixed layer behind them never shows; paint the grain on each light section (a first-child layer over its own `--bg`), never on ink bands, cards or photos | The page-wide fixed grain (round one had pushed it to `z-index: 90`, *over* every colour block, photo and card) is gone, along with the classes on `<body>`. The grain is now a first-child `.bg-art` layer at `z-index: -1` in the two light sections only: the hero (primary-100) and the menu (primary-200), plus the menu's sticky tabs strip so it doesn't show as a flat band. The red, black and deep-red chapters, the hero band, cards and photos have no grain. |
| Proof: **"No reviews in the brief: the score, count and sources are a labelled sample (`data-replace`) until the real ones are given"** | Proof already said "sample"; now it also has a "Sample" tag over the score, `data-replace` on the score, count, sources, bars and quote, the sources read "Google · sample / Foodpanda · sample / Tripadvisor · sample" (no per-source scores), and the quote's footer no longer says "Google review, 2 weeks ago" (it read as a real review): "Sample quote · a real recent review goes here". Hero band: the 4.7 and its line, and the 38,412 doubles count, carry `data-replace` (and a `[REPLACE]` comment). |
| Imagery: **"No photos from the client"**: in story use honest stand-ins captioned without claiming to be theirs, or the placeholder frame, or fewer photos; never a stock interior passed off as theirs | The heritage block's big photo was a stock **dining room** (`photo-1555396273…`) labelled "our dining room": replaced by the verified burger-and-fries board shot (`photo-1561758033…`, alt says "stand-in photo"). The thumbs had dated captions that claimed stock photos as history ("2019: the first Double", "2022: the Triple joins the menu"); they now just say what each shows ("A triple stack"), the list is labelled "Stand-in photos of burgers and fries", and a visible note under them says they are stand-ins, not our kitchen or food. Fewer photos: 5 thumbs instead of 6 (the board shot moved up), so the story uses 6 of its 7 budgeted. |
| Menu-list imagery: **"8 is an 8-row menu, a longer menu gets one per row; without a real photo for every row, draw every thumb (all or none)"** | Already so: all 12 rows keep drawn thumbs (round two deviation 1 is now what the spec says). |
| Typography rules, headline system, motion never-do and copy-tell lists are now pointers; reduced-motion plans moved into each pattern's code | Nothing to change on the page. |

## Round two changes

| What changed in the spec (b54f3ec → ceaa9d2) | What changed on the site |
|---|---|
| Secondary **#0197C4 cyan → #A58613 mustard** (all 11 shades and the oklch ramp), plus the text-on-shade rule (secondary 50–500 → `--text`, 600–950 → white) | Tokens replaced verbatim (hex fallbacks and `oklch(from …)` lines). Everything that was cyan is now mustard: the primary buttons (secondary-400 with ink text, ≥5.1:1), the phone bar's main action, the hero card arrow, the open-now dots. Round one's "corporate blue vs the direction" issue is gone. |
| Contact `table-reservation` → **`whatsapp-topics`**; no photo in contact-booking | Booking form, its seatings script and its room photo removed. New section "Ask us on WhatsApp": six topic chips (Order for delivery, Reserve a table, Group of 9 or more, Office or party order, Allergies, Something else), each a real `wa.me` link with its own `?text=` (works without JS); with JS they act as a radio group (arrow keys, `aria-checked`) that swaps the preview bubble with a 150ms fade (instant under reduced motion, announced by `aria-live`) and points the big "Chat on WhatsApp" button at that message. Desktop: chips and button in 7 columns, preview on a phone-shaped card in 5. Phones: chips wrap in rows (no sideways scroll), the bubble without its phone frame, a full-width 56px button, number and hours. No prices in the prefilled messages. |
| Nav adds a **'Reserve a table'** button (was "a Book button") | Header button, phone menu item, menu foot link, footer button and the phone bar's main action now read "Reserve a table"; each goes to the WhatsApp section and preselects the Reserve topic. |
| Footer: "Social links only for accounts the client names (none in the brief)" | Footer "Follow" group (Instagram, TikTok, Foodpanda) replaced with an "Order" group (On WhatsApp, Reserve a table); Instagram removed from the phone menu. |
| Size owners: footer sizes its own brand block (no giant footer repeat); Gabarito 700 now in the font link | Already so (round one deviations 4 and 9 are resolved by the engine). |
| Secondary is now a warm yellow | Drawn cheese, fries, rings, yolk and tikki moved from primary-300/400 to secondary-300 (see deviation 4). |
| Imagery 10 → **20** (hero 5, story 7, menu-list 8) | Hero keeps 3 round subjects + the product-card thumb, story keeps 1 + 6. Menu rows stay drawn (see deviations); the 6 hover-follow photos are unchanged. The removed contact photo takes the page to 17 photos. |
| `layered-rise` gained `--rise-ratio` | Nothing to change: this heritage block was already built at the recipe's default and reads correctly. |

Also fixed while checking 320px: the bar overflowed by 48px (brand, Order and Menu didn't fit), so under 360px the brand and button padding step down.

## Old vs new engine

| | Old engine | New engine (b54f3ec) |
|---|---|---|
| Niche | Restaurant / bar / bakery / food brand | same |
| Direction | Neo-Brutalist Pop | same (runner-up Warm Organic) |
| Palette primary | #B95C3A terracotta (same palette as Attar House) | #E64E3C pop red, secondary #0197C4 cyan, `--border` = ink |
| Motion level | expressive | expressive ("you asked for scroll animation") |
| Motion story | layer-stack, pins 3 screens | same |
| Signature | layered-rise on the heritage block | same |
| Patterns | char-cascade, marquee, **slow-gradient-drift**, colour shift, hover-follow, press-button | char-cascade, marquee, colour shift, hover-follow, **button-label-roll**, press-button |
| Contact | `availability-bar` (its own "don't use when" applied) | **`table-reservation`** |
| Footer | `scene-photo-glass-bar` (gradients + frosted glass, against the direction) | **`visit-map-hours`** |
| Imagery | 7 images, "no photos in menu-list" | 10 images, 3 allowed in the menu |
| Scribble mark CSS | `vector-effect: non-scaling-stroke` (line drew ~60%) | fixed |
| Sections that changed | – | contact (rebuilt), footer (rebuilt), colour chapters (new palette), seal (no gradient drift), two buttons get the label roll |

## What was built

| # | Section | Recipe | Notes |
|---|---|---|---|
| 1 | Nav | `reserve-header` | Open-now status (Mon–Thu 1pm–1am, Fri–Sun to 2am, Asia/Karachi), phone, "Reserve a table" (with `button-label-roll`). Phones: Order (WhatsApp) + Menu, full-screen menu (focus trap, Esc) and a bottom bar Call / Directions / Reserve a table. The bar takes each chapter's colour (`section-color-shift` via registered `--bar-bg` / `--bar-fg`). |
| 2 | Hero | `peek-over-stat-band` | "Smash / Bros" wordmark with the GSAP SplitText `char-cascade`. Round burger photo cards (labelled sample photos) peek over a three-panel band ("Rating to come", WhatsApp order button with a drawn arrow, "Karachi" as the one real fact), a product card with the drawn Double, and a flat red "Double / Smash" seal. Pale brand tint page (primary-100). |
| – | Ticker | `ticker-tape` / `marquee-css` | Stops and wraps in reduced motion. |
| 3 | Motion story | `layer-stack` | Pinned and scrubbed, 100svh + 280svh (phone 190svh). Six CSS-drawn layers drop in, the stack turns and a price tag slides in, then "Rs 1,450" and Order on WhatsApp (label roll). Reduced motion: no pin, one exploded still, every chapter. |
| 4 | Story | `story-heritage-block-thumb-row` + signature `layered-rise` | Saturated chapter (primary-600, cream text), `--rise-b` set to primary-900 so the block shows on red. |
| 5 | Menu | `menu-photo-rows` | Drawn symbol thumbs, tap-to-expand allergen notes, sticky tabs, chips; `hover-follow-image` shows each row's drawn dish large on pointer devices (all 12 rows, since round five). |
| 6 | Proof | `proof-guest-rating-breakdown` | The one black section. No numbers: "Rating to come", empty category tracks, sources "to come" (round five). |
| 7 | Contact | **`whatsapp-topics`** | See Round two changes. |
| 8 | Footer | **`visit-map-hours`** | Deep brand colour (primary-900) with cream text. "Find us", address in two lines with the neighbourhood, open-now badge, Get directions + Reserve a table (half width each on phones), phone and a plain-text `[REPLACE]` email line; drawn SVG map with one pin (drops in once, static in reduced motion; `role="img"` with an address alt; "Drawn map, not to scale"); hours `<table>` with caption and today's row highlighted by script (after midnight counts as the night before); one site-links group, a "Reach us" group (WhatsApp, call, reserve; no social links), bottom row with the small logo, placeholders note and the TasteKit links. |

Background `paper-grain`, painted on the light sections only (hero, menu) since round three. Buttons use `press-button`. Colour chapters: primary-100 (hero) → primary-500 ticker → primary-700 story → primary-600 heritage → primary-200 menu → black proof → primary-600 booking → primary-900 footer. Secondary (mustard since round two) is used on the primary buttons, the phone bar's main action, the hero product card's arrow and the open-now dot only.

### Motion story asset prompts (copied from the recipe)

**layer-01-bottom-bun.png … layer-06-top-bun.png** · Image: Nano Banana, Flux or Midjourney (same settings, one per layer) · 1536 × 768, 2:1
> A single [toasted brioche bottom bun] seen from the side at 12° above, centred, floating, on a seamless pure white background, soft key light from the top left, appetising, realistic texture, 85mm food photography, no plate, no other ingredients, no text.

**stack.png** · Image: same tool · 1536 × 1536, 1:1
> A tall [double smash burger with cheddar, pickles and house sauce] seen from the side at 12° above, centred, on a seamless pure white background, soft key light from the top left, realistic, 85mm food photography, no plate, no text.

Layers for Smash Bros: 01 potato bun bottom, 02 Bros sauce, 03 patty with cheddar, 04 second patty with cheddar, 05 pickles and grilled onions, 06 top bun. To swap in photos, replace each `.l-*` div with an `<img>` (1200 × 600, ≤100 KB; ≤50 KB on phones) and keep `--la` / `--lw`. Generated layers stay [REPLACE] until the real Double is shot.

## Deviations from the spec, and why

1. **`hover-follow-image` follows with a drawing, not a photo.** The pattern is an image that follows the cursor over list rows; with no real dish photos and the menu's "all photos or all drawn" rule, the preview shows the row's own drawn dish (an inline SVG in the recipe's frame, same size, easing and lerp). The row thumbs themselves are drawn per the spec (not a deviation since round three).
2. **Preview bubble is mustard-tint, not "light green".** `whatsapp-topics` asks for a light green bubble, but the palette has no green and the spec says colours come only from the tokens; the bubble uses secondary-100 with an ink border.
3. **Head is "Ask us on WhatsApp", not "What can we help with?"** The recipe's suggested head is a question, which the engine's own copy lint flags as a rhetorical headline; the statement says the same.
4. **Burger colours.** The palette still has no green; with the mustard secondary the drawn cheese (story layers and menu thumbs), fries, onion rings, egg yolk and tikki now use secondary-300 instead of primary-300/400, so they read as food rather than salmon. Bun stays neutral-300.
5. **Text on the saturated chapters is on primary-600, not primary-500,** kept from round one for the ticker/body split.
6. **Hero subjects** are round photo cards (the recipe's no-cut-out fallback); the imagery plan asks for 5 cut-outs.
7. **Hero h1** follows the type system's giant wordmark (about 16vw), not the hero recipe's 8vw sans.
8. **Proof sources** are Google / Foodpanda (plus Tripadvisor) instead of the hotel-style list; all [REPLACE].
9. **Drawn map labels** name only "Boat Basin food street", "Block 5, Clifton" and "Parking"; marked [REPLACE].
10. **"Since [year]" is shown as a bracketed placeholder in the heading** until the owners give the year (the pattern says never invent one).
11. **Hero proof panel 2 is a fact, not a number** ("Karachi"), as the round-five Proof numbers line allows; the recipe's wireframe still shows two numbers.

Round three's deviation 10 (story with 6 photos, not 7) is gone: the thumb row is whole again since round five.

## Photos (Unsplash, each ID returned HTTP 200 and was checked by eye in the first build)

All are stand-ins with a `data-replace` describing the real shot. Round five: 10 photos on the page (hero 3, story 1 + 6); the hover previews and the hero card are drawn. Removed in this rebuild: `photo-1517248135467-4c7edcad34c4` (old footer scene) and the fries image chip in the old footer heading.

| ID | Shows | Used in |
|---|---|---|
| photo-1568901346375-23c9450c58cd | Cheeseburger close-up | Hero subject |
| photo-1572802419224-296b0aeee0d9 | Double burger | Hero subject (main) |
| photo-1607013251379-e6eecfffe234 | Stacked smash burger | Hero subject |
| ~~photo-1586190848861-99aa4a171e90~~ | Double cheeseburger | Removed in round five (hero card and menu preview now drawn) |
| ~~photo-1555396273-367ea4eb4db5~~ | Dining room with hanging lamps and a staircase | Removed in round three (a stock interior passed off as the shop) |
| photo-1561758033-d89a9ad46330 | Burger and fries on a board | Heritage layered-rise (since round three; was a thumb) |
| photo-1630384060421-cb20d0e0649d | Fries in a wire basket | Heritage thumb |
| photo-1550317138-10000687a72b | Burger with lettuce and tomato | Heritage thumb |
| photo-1553979459-d2229ba7433b | Tall burger with red onion | Heritage thumb |
| photo-1594212699903-ec8a3eca50f5 | Burger and fries in a steel cone | Heritage thumb |
| photo-1551782450-a2132b4ba21d | Burger with fries in a basket | Heritage thumb |
| photo-1603064752734-4c48eff53d05 | Single cheeseburger | Heritage thumb 6 (round five; was the Single Smash menu preview); HTTP 200 re-checked |
| ~~photo-1596662951482-0c4ba74a6df6~~ | Tall stacked burger | Removed in round five (menu previews are drawn) |
| ~~photo-1565299507177-b0ac66763828~~ | Burger with egg | Removed in round five (menu previews are drawn) |
| ~~photo-1606755962773-d324e0a13086~~ | Fried chicken burger | Removed in round five (menu previews are drawn) |
| ~~photo-1541592106381-b31e9677c0e5~~ | Fries | Removed in round five (menu previews are drawn) |
| ~~photo-1552566626-52f8b828add9~~ | Diner room with red booths and a long counter | Removed in round two (no photos in contact) |

## Placeholders to replace

Phone `021 0000 0000`, WhatsApp `920000000000`, email (`[REPLACE] hello@your-domain`, plain text), address details, opening hours, seatings, the reply time, the rating ("Rating to come") and every review figure, prices (plausible PKR), founder names, the founding year ("Since [year]"), the drawn map. All are marked [REPLACE] or written as placeholders on the page.

## Checks

- Round five: audit (`audit smashbros/index.html --fonts "Shrikhand,Gabarito,DM Mono"`) **0 errors, 0 warnings, 0 notes**; Playwright at 320/375/1440 and reduced motion at 375/1440: no sideways scroll, no console errors or failed requests; the hover preview now lands beside the cursor and swaps to each row's drawing (checked on the Aloo Tikki row).
- Round three: audit **0 errors, 0 warnings, 1 note** (the same one allowed ticker line); Playwright at 320/375/1440 and reduced motion at 375/1440: no sideways scroll, no console errors or failed requests; menu rows still expand from the keyboard.
- Round two audit (`audit smashbros/index.html --fonts "Shrikhand,Gabarito,DM Mono"`): **0 errors, 0 warnings, 1 note** (the ticker's "Smashed, not pressed", the one allowed ', not X').
- Playwright at 320, 375, 768, 1024, 1440 and reduced motion at 375/1440: no sideways scroll, no console errors or failed requests, every control 44px+ (the only shorter one is an inline "WhatsApp" link inside the footer paragraph). Topic chips: click and arrow keys update the bubble and the Chat button's link; "Reserve a table" anywhere preselects the Reserve topic; phone menu traps focus and closes on Esc; reduced motion: no pin, static exploded stack, ticker wraps, bubble swaps instantly.

## Remaining engine issues

Round three's issues 5 (hero and proof numbers) and 8 (sepia in the heritage wireframe) are fixed in round five; issue 1 is half fixed (the line now says "plan for all of them, or give a whole row its own fallback"). Still open:

1. **The imagery total still counts 20 (hero 5, menu-list 8)** while both of those rows are on their fallbacks here (round photo cards, drawn thumbs). The total could follow the fallbacks.
2. **`hover-follow-image` has no rule for a menu without photos.** The menu row rule is all-or-none, but the cursor-follow pattern picked for the same rows assumes a photo per row; the engine could say "follow with the drawn thumb" or drop the pattern when the rows are drawn.
3. **`whatsapp-topics` asks for a "light green" bubble** in a palette with no green; it should name a token (secondary-100).
4. **`whatsapp-topics`' suggested head is a question** that the copy lint flags as a rhetorical headline.
5. **Hero imagery asks for 5 cut-outs** while `peek-over-stat-band` falls back to three round photo cards; the count should follow the fallback.
6. **No footer email line for this brief.** The brief gives no email, and the round-five footer rule (plain-text `[REPLACE]` email, no mailto) appears in other answers but not in this one, although `visit-map-hours` has the phone and email in its contact block. Applied anyway.
7. **`peek-over-stat-band` still describes "two proof numbers" and an "avatar stack (98K+ happy customers)"** in its own text; with the new Proof numbers line the avatar stack has nothing honest to sit beside (left out here).
8. **Recipe/brief cross-talk:** `reserve-header`'s phone plan still says "Instagram and the phone number" in the open menu, while the footer line says no social accounts; the nav could carry the same "own channels" rule.
