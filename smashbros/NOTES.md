# Smash Bros: build notes

Brief: "Smash Bros, smash burger joint in Karachi, signature double smash, order on WhatsApp or book a table, playful, scroll animation"
Spec: `tastekit-spec.md` (decide, variant 0, engine round two, main ceaa9d2). Direction Neo-Brutalist Pop, fonts Shrikhand (display), Gabarito (body) and DM Mono (labels) from Google Fonts. Palette tokens copied from the spec block as they are (primary #E64E3C sits on 500, secondary **#A58613 mustard**, `--border` is the ink). `--ink` now just points at `--border`.

Round two is a targeted refresh: the palette's secondary, the contact section and the nav/footer wording changed; everything else (hero band, ticker, layer-stack story, layered-rise heritage, menu rows with hover-follow, proof breakdown, map footer, phone bar) was kept.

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
| 2 | Hero | `peek-over-stat-band` | "Smash / Bros" wordmark with the GSAP SplitText `char-cascade`. Round burger photo cards peek over a three-panel band (rating, WhatsApp order button with a drawn arrow, doubles count), product card and a flat red "Since 2019" seal. Pale brand tint page (primary-100). |
| – | Ticker | `ticker-tape` / `marquee-css` | Stops and wraps in reduced motion. |
| 3 | Motion story | `layer-stack` | Pinned and scrubbed, 100svh + 280svh (phone 190svh). Six CSS-drawn layers drop in, the stack turns and a price tag slides in, then "Rs 1,450" and Order on WhatsApp (label roll). Reduced motion: no pin, one exploded still, every chapter. |
| 4 | Story | `story-heritage-block-thumb-row` + signature `layered-rise` | Saturated chapter (primary-600, cream text), `--rise-b` set to primary-900 so the block shows on red. |
| 5 | Menu | `menu-photo-rows` | Drawn symbol thumbs (see deviations), tap-to-expand allergen notes, sticky tabs, chips, `hover-follow-image` photos on pointer devices. |
| 6 | Proof | `proof-guest-rating-breakdown` | The one black section. Every number is [REPLACE]. |
| 7 | Contact | **`whatsapp-topics`** | See Round two changes. |
| 8 | Footer | **`visit-map-hours`** | Deep brand colour (primary-900) with cream text. "Find us", address in two lines with the neighbourhood, open-now badge, Get directions + Reserve a table (half width each on phones), phone and email; drawn SVG map with one pin (drops in once, static in reduced motion; `role="img"` with an address alt; "Drawn map, not to scale"); hours `<table>` with caption and today's row highlighted by script (after midnight counts as the night before); one site-links group, an Order group (no social links), bottom row with the small logo, placeholders note and the TasteKit links. |

Background `paper-grain`, fixed over the colour blocks. Buttons use `press-button`. Colour chapters: primary-100 (hero) → primary-500 ticker → primary-700 story → primary-600 heritage → primary-200 menu → black proof → primary-600 booking → primary-900 footer. Secondary (mustard since round two) is used on the primary buttons, the phone bar's main action, the hero product card's arrow and the open-now dot only.

### Motion story asset prompts (copied from the recipe)

**layer-01-bottom-bun.png … layer-06-top-bun.png** · Image: Nano Banana, Flux or Midjourney (same settings, one per layer) · 1536 × 768, 2:1
> A single [toasted brioche bottom bun] seen from the side at 12° above, centred, floating, on a seamless pure white background, soft key light from the top left, appetising, realistic texture, 85mm food photography, no plate, no other ingredients, no text.

**stack.png** · Image: same tool · 1536 × 1536, 1:1
> A tall [double smash burger with cheddar, pickles and house sauce] seen from the side at 12° above, centred, on a seamless pure white background, soft key light from the top left, realistic, 85mm food photography, no plate, no text.

Layers for Smash Bros: 01 potato bun bottom, 02 Bros sauce, 03 patty with cheddar, 04 second patty with cheddar, 05 pickles and grilled onions, 06 top bun. To swap in photos, replace each `.l-*` div with an `<img>` (1200 × 600, ≤100 KB; ≤50 KB on phones) and keep `--la` / `--lw`. Generated layers stay [REPLACE] until the real Double is shot.

## Deviations from the spec, and why

1. **Drawn menu thumbs kept.** `menu-photo-rows` and the imagery plan now budget 8 menu photos, but the menu has 12 rows and the plan itself says "all photos or all drawn, never three photos among twelve rows". Only 6 of the 12 dishes have a verified stand-in (a gulab jamun shake or an aloo tikki smash would have to be faked with an unrelated stock photo), so every row keeps a drawn thumb in the palette; the 6 photos appear in the hover-follow preview.
2. **Preview bubble is mustard-tint, not "light green".** `whatsapp-topics` asks for a light green bubble, but the palette has no green and the spec says colours come only from the tokens; the bubble uses secondary-100 with an ink border.
3. **Head is "Ask us on WhatsApp", not "What can we help with?"** The recipe's suggested head is a question, which the engine's own copy lint flags as a rhetorical headline; the statement says the same.
4. **Burger colours.** The palette still has no green; with the mustard secondary the drawn cheese (story layers and menu thumbs), fries, onion rings, egg yolk and tikki now use secondary-300 instead of primary-300/400, so they read as food rather than salmon. Bun stays neutral-300.
5. **Text on the saturated chapters is on primary-600, not primary-500,** kept from round one for the ticker/body split.
6. **Hero subjects** are round photo cards (the recipe's no-cut-out fallback); the imagery plan asks for 5 cut-outs.
7. **Hero h1** follows the type system's giant wordmark (about 16vw), not the hero recipe's 8vw sans.
8. **Proof sources** are Google / Foodpanda (plus Tripadvisor) instead of the hotel-style list; all [REPLACE].
9. **Drawn map labels** name only "Boat Basin food street", "Block 5, Clifton" and "Parking"; marked [REPLACE].

## Photos (Unsplash, each ID returned HTTP 200 and was checked by eye in the first build)

All are stand-ins with a `data-replace` describing the real shot. Removed in this rebuild: `photo-1517248135467-4c7edcad34c4` (old footer scene) and the fries image chip in the old footer heading.

| ID | Shows | Used in |
|---|---|---|
| photo-1568901346375-23c9450c58cd | Cheeseburger close-up | Hero subject |
| photo-1572802419224-296b0aeee0d9 | Double burger | Hero subject (main) |
| photo-1607013251379-e6eecfffe234 | Stacked smash burger | Hero subject |
| photo-1586190848861-99aa4a171e90 | Double cheeseburger | Hero product card, menu hover (The Double) |
| photo-1555396273-367ea4eb4db5 | Dining room with hanging lamps and a staircase | Heritage layered-rise |
| photo-1561758033-d89a9ad46330 | Burger and fries on a board | Heritage thumb |
| photo-1630384060421-cb20d0e0649d | Fries in a wire basket | Heritage thumb |
| photo-1550317138-10000687a72b | Burger with lettuce and tomato | Heritage thumb |
| photo-1553979459-d2229ba7433b | Tall burger with red onion | Heritage thumb |
| photo-1594212699903-ec8a3eca50f5 | Burger and fries in a steel cone | Heritage thumb |
| photo-1551782450-a2132b4ba21d | Burger with fries in a basket | Heritage thumb |
| photo-1603064752734-4c48eff53d05 | Single cheeseburger | Menu hover (Single Smash) |
| photo-1596662951482-0c4ba74a6df6 | Tall stacked burger | Menu hover (Triple) |
| photo-1565299507177-b0ac66763828 | Burger with egg | Menu hover (Bun Kebab Smash) |
| photo-1606755962773-d324e0a13086 | Fried chicken burger | Menu hover (Chicken Smash) |
| photo-1541592106381-b31e9677c0e5 | Fries | Menu hover (Fries) |
| ~~photo-1552566626-52f8b828add9~~ | Diner room with red booths and a long counter | Removed in round two (no photos in contact) |

## Placeholders to replace

Phone `021 0000 0000`, WhatsApp `920000000000`, email, address details, opening hours, seatings, the reply time, rating and review counts, the "38,412 doubles" count, every proof number, prices (plausible PKR), founder names and dates, the drawn map. All are marked [REPLACE] or written as placeholders on the page.

## Checks

- Audit (`audit smashbros/index.html --fonts "Shrikhand,Gabarito,DM Mono"`): **0 errors, 0 warnings, 1 note** (the ticker's "Smashed, not pressed", the one allowed ', not X').
- Playwright at 320, 375, 768, 1024, 1440 and reduced motion at 375/1440: no sideways scroll, no console errors or failed requests, every control 44px+ (the only shorter one is an inline "WhatsApp" link inside the footer paragraph). Topic chips: click and arrow keys update the bubble and the Chat button's link; "Reserve a table" anywhere preselects the Reserve topic; phone menu traps focus and closes on Esc; reduced motion: no pin, static exploded stack, ticker wraps, bubble swaps instantly.

## Remaining engine issues

1. **Imagery budget vs `menu-photo-rows`' own rule.** The plan budgets 8 menu photos for a 12-row menu while saying "all photos or all drawn". The budget should be 0 (drawn) or one per row.
2. **`whatsapp-topics` asks for a "light green" bubble** in a palette that has no green; it should name a token (e.g. secondary-100).
3. **`whatsapp-topics`' suggested head is a question** that the copy lint flags as a rhetorical headline.
4. **Hero imagery plan asks for 5 cut-outs** while `peek-over-stat-band` falls back to round photos when there are none; the count should follow the fallback.
5. **Proof and hero numbers.** The engine lets `proof-guest-rating-breakdown` and the hero band print a score and review count the brief never gave; like `rating-summary`, they should come with a "sample" label or require the figures.
6. **Lint:** small-touch-target / short-heads false positives from round one are gone; radius-sprawl counted a phone-card radius that wasn't a token (fixed on the page).
