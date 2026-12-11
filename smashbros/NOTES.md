# Smash Bros: build notes

Brief: "Smash Bros, smash burger joint in Karachi, signature double smash, order on WhatsApp or book a table, playful, scroll animation"
Spec: `tastekit-spec.md` (decide, variant 0, engine built from main b54f3ec). Direction Neo-Brutalist Pop, fonts Shrikhand (display), Gabarito (body) and DM Mono (labels) from Google Fonts. Palette tokens copied from the spec block as they are (primary #E64E3C sits on 500, secondary #0197C4, `--border` is the ink). `--ink` now just points at `--border`.

This is a rebuild on the fixed engine. It keeps what worked in the first build (hero band, ticker, layer-stack story, layered-rise heritage, menu rows with hover-follow, proof breakdown, phone bar, full-screen phone menu) and follows the new spec where it changed: palette, contact recipe, footer recipe, motion list.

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
| 1 | Nav | `reserve-header` | Open-now status (Mon–Thu 1pm–1am, Fri–Sun to 2am, Asia/Karachi), phone, "Book a table" (with `button-label-roll`). Phones: Order (WhatsApp) + Menu, full-screen menu (focus trap, Esc) and a bottom bar Call / Directions / Book a table. The bar takes each chapter's colour (`section-color-shift` via registered `--bar-bg` / `--bar-fg`). |
| 2 | Hero | `peek-over-stat-band` | "Smash / Bros" wordmark with the GSAP SplitText `char-cascade`. Round burger photo cards peek over a three-panel band (rating, WhatsApp order button with a drawn arrow, doubles count), product card and a flat red "Since 2019" seal. Pale brand tint page (primary-100). |
| – | Ticker | `ticker-tape` / `marquee-css` | Stops and wraps in reduced motion. |
| 3 | Motion story | `layer-stack` | Pinned and scrubbed, 100svh + 280svh (phone 190svh). Six CSS-drawn layers drop in, the stack turns and a price tag slides in, then "Rs 1,450" and Order on WhatsApp (label roll). Reduced motion: no pin, one exploded still, every chapter. |
| 4 | Story | `story-heritage-block-thumb-row` + signature `layered-rise` | Saturated chapter (primary-600, cream text), `--rise-b` set to primary-900 so the block shows on red. |
| 5 | Menu | `menu-photo-rows` | Drawn symbol thumbs (see deviations), tap-to-expand allergen notes, sticky tabs, chips, `hover-follow-image` photos on pointer devices. |
| 6 | Proof | `proof-guest-rating-breakdown` | The one black section. Every number is [REPLACE]. |
| 7 | Contact | **`table-reservation`** | Paper card over a full-bleed room photo (card 440px on the right third); phones: photo 16:9 above, card below. Guests as radio chips 1–8, Day chips (Today / Tomorrow / Pick a date with a native date input), Time chips of seatings (passed times today are shown struck through and disabled, not hidden), name, mobile (`type=tel`, `autocomplete`), honeypot, hold rule before the button ("We hold the table for 15 minutes. No deposit, no booking fee."), privacy note, inline errors with `aria-describedby` and focus to the first error. Success state replaces the form, is focused, and gives a prefilled WhatsApp request link plus "Change the details". "Table for 9 or more: call 021…" under the card. |
| 8 | Footer | **`visit-map-hours`** | Deep brand colour (primary-900) with cream text. "Find us", address in two lines with the neighbourhood, open-now badge, Get directions + Book a table (half width each on phones), phone and email; drawn SVG map with one pin (drops in once, static in reduced motion; `role="img"` with an address alt; "Drawn map, not to scale"); hours `<table>` with caption and today's row highlighted by script (after midnight counts as the night before); one site-links group, social as words, bottom row with the small logo, placeholders note and the TasteKit links. |

Background `paper-grain`, fixed over the colour blocks. Buttons use `press-button`. Colour chapters: primary-100 (hero) → primary-500 ticker → primary-700 story → primary-600 heritage → primary-200 menu → black proof → primary-600 booking → primary-900 footer. Secondary (cyan) is used on the primary buttons, the phone bar's main action, the hero product card's arrow and the open-now dot only.

### Motion story asset prompts (copied from the recipe)

**layer-01-bottom-bun.png … layer-06-top-bun.png** · Image: Nano Banana, Flux or Midjourney (same settings, one per layer) · 1536 × 768, 2:1
> A single [toasted brioche bottom bun] seen from the side at 12° above, centred, floating, on a seamless pure white background, soft key light from the top left, appetising, realistic texture, 85mm food photography, no plate, no other ingredients, no text.

**stack.png** · Image: same tool · 1536 × 1536, 1:1
> A tall [double smash burger with cheddar, pickles and house sauce] seen from the side at 12° above, centred, on a seamless pure white background, soft key light from the top left, realistic, 85mm food photography, no plate, no text.

Layers for Smash Bros: 01 potato bun bottom, 02 Bros sauce, 03 patty with cheddar, 04 second patty with cheddar, 05 pickles and grilled onions, 06 top bun. To swap in photos, replace each `.l-*` div with an `<img>` (1200 × 600, ≤100 KB; ≤50 KB on phones) and keep `--la` / `--lw`. Generated layers stay [REPLACE] until the real Double is shot.

## Deviations from the spec, and why

1. **Booking goes out as a WhatsApp request.** `table-reservation` needs a booking calendar, and its own "don't use when" says "reservations go through WhatsApp". The brief says "order on WhatsApp or book a table", so a booking form is right, but there's no live system: the form builds a prefilled WhatsApp request and the success state says a person confirms it. No fake availability; the seatings in the script are marked [REPLACE].
2. **Drawn menu thumbs kept.** `menu-photo-rows` wants a round photo per row and the imagery plan now allows 3 menu photos. Only 6 of 12 items have a verified stand-in, and 3 photo rows among 9 drawn ones read unfinished, so every row keeps a drawn thumb in the palette; the photos appear in the hover-follow preview.
3. **Burger colours.** The palette has no yellow or green. The drawn bun is neutral-300 (tan), cheese primary-400, pickles neutral-400 grey-green, so no layer turns blue or pink.
4. **No footer giant wordmark.** The type system allows repeating the giant size once as a footer wordmark; `visit-map-hours` keeps the logo small ("about the place, not the brand"). Followed the footer recipe.
5. **Text on the saturated chapters is on primary-600, not primary-500.** `--accent-text` is neutral-900 on primary-500, which is about 3.5:1 (fails body text). Body copy on red sits on primary-600 / 700 with cream text (≥4.9:1); primary-500 is kept for the ticker (display-size text) and the picked chips.
6. **Hero subjects** are round photo cards (the recipe's no-cut-out fallback); the hero imagery plan asks for "5 per-location interiors".
7. **Hero h1** follows the type system's giant wordmark (about 16vw), not the hero recipe's 8vw sans.
8. **Proof sources** are Google / Foodpanda (plus Tripadvisor) instead of the hotel-style list; all [REPLACE].
9. **Gabarito 700** is loaded; the spec's font link stops at 600 while the label style asks for 700.
10. **Drawn map labels** name only "Boat Basin food street", "Block 5, Clifton" and "Parking" so it invents no street names; marked [REPLACE] to redraw from the real layout.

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
| photo-1552566626-52f8b828add9 | Diner room with red booths and a long counter | Reservation card background |

## Placeholders to replace

Phone `021 0000 0000`, WhatsApp `920000000000`, email, address details, opening hours, seatings, the reply time, rating and review counts, the "38,412 doubles" count, every proof number, prices (plausible PKR), founder names and dates, the drawn map. All are marked [REPLACE] or written as placeholders on the page.

## Checks

- Audit (`audit smashbros/index.html --fonts "Shrikhand,Gabarito,DM Mono"`): **0 errors, 0 warnings, 3 notes**: one ', not X' (the ticker's "Smashed, not pressed", the one allowed), short-heads (the type system asks for 1–3 word label heads, each with a sentence subhead), and one small target (the hidden honeypot input).
- Playwright: no horizontal scroll at 375 or 1440; no visible tap target under 44px at 375 apart from the hidden honeypot; phone menu traps focus and closes on Esc; reservation: empty submit shows both inline errors and focuses Name, a valid submit shows the focused success state with the right WhatsApp text; reduced motion: no pin, static exploded stack (phone layout fixed so it no longer overlaps the copy), ticker wraps; no console errors.

## Remaining engine issues

1. **`--accent-text: neutral-900` on `--accent: primary-500` is about 3.5:1** for #E64E3C, below 4.5:1 for body text. The palette check should pick white or step the accent to 600 when the text is small.
2. **Secondary #0197C4 is a blue, and the direction's never-do list says "Corporate blue".** In practice the light cyan steps on buttons read as pop, but the engine contradicts itself.
3. **`table-reservation` is picked although its own "don't use when" covers WhatsApp bookings,** and the spec says channels are "only WhatsApp, booking calendar". The engine should either pick `whatsapp-first` or document a "request via WhatsApp" mode for the card.
4. **No yellow/green in a food palette** makes any drawn food (bun, cheese, pickles) hard; a food niche could keep one warm-yellow step or allow the neutral tint to carry more chroma.
5. **`menu-photo-rows` + a 3-photo menu budget** still conflict for a 12-item menu: the recipe wants a photo on every row.
6. **The hero imagery plan ("5 per-location interiors") doesn't match `peek-over-stat-band`,** which needs three cut-out subjects.
7. **Font link still stops Gabarito at 600** while the label style asks for 700.
8. **The type system's "repeat the giant size as a footer wordmark" vs `visit-map-hours`' "logo small"** – harmless but contradictory.
9. **Lint:** short-heads keeps flagging label heads that the direction's own type system requires; small-touch-target counts a visually hidden honeypot.
