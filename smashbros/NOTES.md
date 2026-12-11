# Smash Bros: build notes

Brief: "Smash Bros, smash burger joint in Karachi, signature double smash, order on WhatsApp or book a table, playful, scroll animation"
Spec: `tastekit-spec.md` (decide, variant 0). Direction Neo-Brutalist Pop, fonts Shrikhand (display), Gabarito (body, 400–700) and DM Mono (labels), all from Google Fonts. Palette tokens copied from the spec as they are, plus `--ink` (neutral-950), `--line` (2.5px ink) and `--hard` (5px hard ink shadow). The direction needs ink outlines and the spec's `--border` is a pale neutral.

## What was built

| # | Section | Recipe | Notes |
|---|---|---|---|
| 1 | Nav | `reserve-header` | Open-now status (Mon–Thu 1pm–1am, Fri–Sun until 2am, Asia/Karachi), phone, "Book a table". On phones: Order (WhatsApp) + Menu, and a bottom bar with Call / Directions / Book a table. The bar's colour changes per section through registered `--bar-bg` / `--bar-fg`. |
| 2 | Hero | `peek-over-stat-band` | Giant "Smash / Bros" wordmark with a GSAP SplitText character cascade. Three round burger photos peek over a three-part stat band: rating, a WhatsApp "Order the Double · Rs 1,450" button with a hand-drawn arrow, and a doubles-smashed count. Also a floating product card and a "Since 2019" seal (`slow-gradient-drift` on the seal only). |
| - | Ticker | `ticker-tape` motif | Brand phrases. In reduced motion it stops and wraps. |
| 3 | Motion story | `layer-stack` | Pinned and scrubbed. Desktop pin is 100svh + 280svh, phone is 100svh + 190svh. Runs on the shared runtime: `@property --p`, sticky pin, `animation-timeline` with a JS fallback. See "Motion story" below. |
| 4 | Story | `story-heritage-block-thumb-row` + signature `layered-rise` | "Since 2019", flipped rise panels, six dated thumbs. |
| 5 | Menu | `menu-photo-rows` | Drawn SVG symbol thumbs, notes that expand on tap, sticky anchor tabs, Signature / Spicy / Veg chips. Hover shows a following photo (desktop, pointer devices only). |
| 6 | Proof | `proof-guest-rating-breakdown` | Every number is marked [REPLACE]. |
| 7 | Contact | `availability-bar` | Date, time, guest stepper and seating. Results are WhatsApp booking requests per slot. On phones it's a button that opens a bottom-sheet dialog. |
| 8 | Footer | `scene-photo-glass-bar` | Closing line "See you [photo chip] tonight". Link groups become accordions on phones. Outlined 15vw wordmark and a solid bar with social icons. |

Background: `paper-grain`, fixed above the colour blocks. Buttons use `press-button`, which is the direction's signature.

## Motion story: Layers that build it (`layer-stack`)

What stands in for the AI assets right now (the recipe's "build the stack from CSS shapes" option):
- **Layers:** six CSS-drawn layers in the palette with 2.5px ink outlines: bottom bun, Bros sauce with drips, patty with grill marks, cheddar with drips, pickles, grilled onions, and a sesame top bun. They're in the DOM bottom first. Each layer reads `--t: clamp(0, calc((var(--p) - var(--la)) / var(--lw)), 1)` and drops from 70svh above (50svh on phones) as it fades in.
- **Big word:** an outlined "Double" behind the stack.
- **Finish:** at the end, `.stack { --r }` turns the build (rotateY 16° and a slight tilt) and slides in the "The Double · Rs 1,450" price tag. "Rs 1,450" and "Order on WhatsApp" then fade in.
- **Chapters:** four of them, as real text in an `<ol>` (bun, sauce, two patties with cheddar, pickles/onions/lid). They light up as the stack builds. Phones show only the current chapter under the stage. This follows the recipe's 4-layer phone plan.
- **Reduced motion:** no pin. One still of the finished stack, slightly exploded with labels, plus every chapter and the Order button.

### Asset prompts from the recipe, copied exactly (for the owner to generate or reshoot later)

Assets: one cut-out per layer, all shot from the same 10–15° angle, 1200 × 600 WebP with alpha. Optionally the finished stack as one cut-out for the reduced-motion still.

**layer-01-bottom-bun.png … layer-06-top-bun.png** · Image: Nano Banana, Flux or Midjourney (same settings, one per layer) · 1536 × 768, 2:1
> A single [toasted brioche bottom bun] seen from the side at 12° above, centred, floating, on a seamless pure white background, soft key light from the top left, appetising, realistic texture, 85mm food photography, no plate, no other ingredients, no text.

**stack.png** · Image: same tool · 1536 × 1536, 1:1
> A tall [double smash burger with cheddar, pickles and house sauce] seen from the side at 12° above, centred, on a seamless pure white background, soft key light from the top left, realistic, 85mm food photography, no plate, no text.

- **No AI assets:** Shoot the real layers on the pass before service (one plate, one phone, same angle) and cut them out; or build the stack from CSS shapes (rounded rects and ellipses in the palette) for a graphic, illustrated version that suits a playful brand.

For Smash Bros the six layers are: 01 potato bun bottom, 02 Bros sauce, 03 patty with cheddar, 04 second patty with cheddar, 05 pickles and grilled onions, 06 top bun. To swap in photos, replace each `.l-*` div with an `<img>` at 1200 × 600 (700px on phones, 100 KB or less each, 50 KB or less on phones). Keep the `--la` / `--lw` values.

Asset rules from the recipe: one shoot, one light (85mm, soft key from the top left, the same background). Generate on pure white, remove the background, check the edges at 200%, and export WebP with alpha. It has to be the real Double. Anything generated stays marked [REPLACE] until real shots exist.

## Deviations from the spec, and why

1. **No gradients or soft glass.** The direction says "never gradients / soft shadows". The footer recipe uses a gradient scrim and frosted glass, and `slow-gradient-drift` is a gradient. I used a solid scrim and a solid bar, and kept the drift only on the small "Since 2019" seal.
2. **Drawn menu thumbs.** The imagery plan says "no photos in menu-list", but `menu-photo-rows` uses round photo thumbnails. The rows got drawn SVG symbol thumbs, and photos appear only in the hover-follow preview.
3. **Hero subjects.** The hero imagery plan asks for "5 per-location interiors". The peek hero needs cut-out subjects. I used round photo cards of burgers as the fallback.
4. **Hero headline size.** The hero recipe's h1 is 8vw sans. The type system asks for a giant wordmark. I followed the type system (Shrikhand, about 16vw, bleeding past the edges on desktop).
5. **Booking without live availability.** The recipe says "don't use when there is no live availability" and expects a booking calendar. I built it as a WhatsApp table request with an honest note that the team confirms each one. There's no fake availability.
6. **Proof sources.** The proof recipe expects hotel-style sources (Tripadvisor / Booking). I changed them to Google and Foodpanda, which fit a Karachi burger place. Every number is [REPLACE].
7. **Story chapters.** The story has 4 chapters on both desktop and phone. The desktop recipe wants 5–6, but four layers is what the Double has, and the recipe says not to stack layers the item doesn't have.
8. **Gabarito weights.** Gabarito is loaded at 400–700. The spec's font link stops at 600, but its label style asks for 700.

## Engine feedback / weak picks

- **Palette:** the same earthy terracotta, green and tan palette (#B95C3A / #3F8D54 / #A27651) was given to both this brief and the Attar House brief. It's weak for neo-brutalist "the page IS the colour". `palette` suggests cream-cocoa-pop (#E14B39 / #0195B5), which would read far louder. Kept as given, to follow the spec.
- The direction's `--border` token is a pale neutral-200, while the direction asks for ink outlines.
- The direction bans gradients and frosted glass, while the footer recipe and the drift pattern use them.
- The imagery plan says "no photos in menu-list", while the chosen recipe is photo rows.
- The hero recipe's h1 size conflicts with the type system's giant wordmark.
- `availability-bar` was chosen even though its own "don't use when" (no live availability) applies to a WhatsApp-booking joint.
- Lint: `short-heads` asks for full-sentence heads. The spec's type system ("giant wordmark, then a hard drop") calls for 1–3 word heads. `copy-shape` flags the ticker phrase "Smashed, not pressed".
- Audit result: **0 errors, 0 warnings, 4 notes**. The notes are ', not X' from the ticker, short-heads, "2 small touch targets" (the Playwright check at 375px found only the hidden honeypot input), and radius-sprawl (6 radii, including pills and circles that are part of the direction).

## Photos (Unsplash, each ID checked for HTTP 200 and looked at by eye)

All photos are stand-ins. Each `<figure>` has a `data-replace` describing the real shot. Replace them with Smash Bros' own food and room before launch.

| ID | Shows | Used in |
|---|---|---|
| photo-1568901346375-23c9450c58cd | Cheeseburger close-up | Hero subject |
| photo-1572802419224-296b0aeee0d9 | Double burger | Hero subject (main) |
| photo-1607013251379-e6eecfffe234 | Stacked smash burger | Hero subject |
| photo-1586190848861-99aa4a171e90 | Double cheeseburger | Hero product card, menu hover (The Double) |
| photo-1555396273-367ea4eb4db5 | Dining room with hanging lamps and a staircase | Heritage layered-rise |
| photo-1561758033-d89a9ad46330 | Burger and fries on a board | Heritage thumb |
| photo-1630384060421-cb20d0e0649d | Fries in a wire basket | Heritage thumb, footer word chip |
| photo-1550317138-10000687a72b | Burger with lettuce and tomato | Heritage thumb |
| photo-1553979459-d2229ba7433b | Tall burger with red onion | Heritage thumb |
| photo-1594212699903-ec8a3eca50f5 | Burger and fries in a steel cone | Heritage thumb |
| photo-1551782450-a2132b4ba21d | Burger with fries in a basket | Heritage thumb |
| photo-1603064752734-4c48eff53d05 | Single cheeseburger | Menu hover (Single Smash) |
| photo-1596662951482-0c4ba74a6df6 | Tall stacked burger | Menu hover (Triple) |
| photo-1565299507177-b0ac66763828 | Burger with egg | Menu hover (egg burger) |
| photo-1606755962773-d324e0a13086 | Fried chicken burger | Menu hover (chicken) |
| photo-1541592106381-b31e9677c0e5 | Fries | Menu hover (fries) |
| photo-1552566626-52f8b828add9 | Diner room with red booths and a long counter | Booking section |
| photo-1517248135467-4c7edcad34c4 | Restaurant interior | Footer scene |

## Placeholders to replace

Phone `021 0000 0000`, WhatsApp `920000000000`, address details, opening hours, rating and review counts, the "38,412 doubles" count, all [REPLACE] proof numbers, prices (plausible PKR), and the founder names and dates. All of them are marked or written as placeholders.
