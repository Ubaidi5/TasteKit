# Attar House: build notes

Brief: "Attar House, hand-blended attar and perfume oils from Lahore's old city, order online and on WhatsApp, scroll animation"
Spec: `tastekit-spec.md` (decide, variant 0, engine built from main b54f3ec). Direction Warm Organic, fonts Gambarino (display) and Amulya (body) from Fontshare, palette tokens copied from the spec as they are (primary #A65D25, secondary #2E855B).

This is a rebuild on the fixed engine. The page keeps what worked in the first build (cart, lookbook markers, accordions, story runtime, placeholders) and follows the new spec where it changed: palette, motion level, nav action, signature moment, parallax, CTA copy, imagery plan.

## Old vs new engine

| | Old engine | New engine (b54f3ec) |
|---|---|---|
| Niche | Beauty, skincare, fragrance | same |
| Direction | Warm Organic (runner-up Quiet Luxury) | Warm Organic (runner-up Soft Product) |
| Palette primary | #B95C3A terracotta | #A65D25 burnt amber (secondary #3F8D54 → #2E855B) |
| Motion level | subtle (ignored "scroll animation") | expressive ("you asked for scroll animation") |
| Motion story | pour-fill, "gentle version: no pin" | pour-fill, pins 2 screens (1.5 on phones) |
| Signature moment | none | `layered-rise` on the heritage story block |
| Extra patterns | – | `image-parallax-frame` |
| Nav | `reserve-header` with a "Reserve" button | `reserve-header` with "Order on WhatsApp", plus bag, phone and Book |
| Hero emphasis | "second line in italic" (font has no italic) | "second line in muted ink, upright" |
| CTA | "Self-aware sign-off" (witty line) | "Big plain sign-off" (states the offer) |
| Imagery | 4 images, "no photos in features" | 8 images, features may have photos |
| Sections that changed | – | story block (now layered-rise), footer band (parallax), nav button, CTA wording. Section order and recipes are the same. |

## What was built

| # | Section | Recipe | Notes |
|---|---|---|---|
| 1 | Nav | `reserve-header` | Open-now chip in Asia/Karachi time (Sat–Thu 11am–10pm, Fri 3pm–10pm), phone (hidden under 1180px), bag with count, "Book a sitting" text link (1360px and up), solid **Order on WhatsApp** button. Phones: full-screen menu (focus trap, Esc, inert page, includes "Book a sitting") and a bottom bar with Call / Directions / Order on WhatsApp. |
| 2 | Hero | `cutout-arch-window` | "Arch photo only" fallback (no cut-out). Second line in muted ink, upright. Stamp seal with `float-gentle`, one flat organic blob. |
| 3 | Motion story | `pour-fill` | Pinned and scrubbed: 100svh + 200svh desktop, 100svh + 150svh phone. Shared runtime: `@property --p`, sticky pin, `animation-timeline` with a JS fallback. Hand-drawn SVG cut-glass bottle; the liquid colour changes per chapter; the wave runs only while on screen. Reduced motion: no pin, full bottle, all chapters, buy block visible. |
| 4 | Product grid | `lookbook-shop` | Two looks ("For the day", "For evenings"), numbered markers linked to rows, add buttons, "Add all four". Headline uses `word-rise-css`. |
| 5 | Pricing | `service-menu` | Four groups; on phones each is an accordion, first open. |
| 6 | Story | `story-heritage-block-thumb-row` + signature **`layered-rise`** | Recipe CSS/JS as-is. Photo cols 1–7, copy right (`.rise--flip`), six sepia thumbs below. Phones: copy first, photo under it at 88%, travel halved (recipe), thumbs swipe. Reduced motion: everything in place. |
| 7 | Features | `bento-photo-mosaic` | Text tiles + four photo tiles + wide closing tile. |
| 8 | Testimonials | `card-deck` | Counter, arrows; swipe row on phones. Quotes are placeholders. |
| 9 | FAQ | `photo-beside` | Six questions, FAQPage JSON-LD for the six shown. |
| 10 | CTA | `cta-self-aware-sign-off` ("Big plain sign-off") | "Your first order comes with three sample vials, free." Email capture with honeypot. |
| 11 | Footer | `visit-quote-band` | Quote band photo uses **`image-parallax-frame`** (recipe CSS as-is; CSS `view()` timeline, still image when unsupported or reduced motion). |
| – | Cart | `drawer-sheet` | Bottom sheet on phones, right drawer from 768px, saved in localStorage, checkout opens WhatsApp with the order typed out. |

Background `tonal-wash`. Section colour changes use `section-color-shift` (registered `--bg`). Buttons use `press-feedback`.

### Motion story asset prompts (copied from the recipe, for the owner)

**bottle-empty.png (optional photo layer)** · Image: Nano Banana or Flux · 1200 × 1800, 2:3
> An empty [square clear glass perfume bottle with a heavy base and a matte black cap], front view, perfectly upright, on a seamless [warm sand #E8DCCB] background, soft key light from the top left, clean glass with soft refractions, 85mm product photo, no liquid, no text, no logo.

**mist.mp4 (optional ambient loop behind)** · Video: Kling, Veo or Runway · 5 s loop, 1080p, 2:3
> Soft [amber] smoke drifting slowly upward on a [warm sand] background, very slow, seamless loop, no objects, no text, locked-off camera.

For Attar House fill the brackets with the shop's real bottle ("cut-glass attar bottle with a faceted glass stopper") and retrace the SVG outline in `#pour` to match. Anything generated stays marked [REPLACE] until real shots exist.

## Deviations from the spec, and why

1. **Heritage stage ratio.** `layered-rise` uses a 4:5 stage; the heritage pattern asks for a 4:3 photo in cols 1–7, and the only real Lahore lane photo is landscape. The stage takes 4:3 and the section's own padding (page fit, not a knob change). The block colours, travel and maths are the recipe's.
2. **`image-parallax-frame` has 4:5 in its CSS.** On the absolutely positioned footer band that ratio stretched the photo far past the band, so the band sets `aspect-ratio: auto` and `overflow: clip`.
3. **Nav "Book" button.** The spec adds a Book button for an attar shop. Kept as "Book a sitting" (a real blending sitting on the price list), as a text link from 1360px and in the phone menu, so Order on WhatsApp stays the one solid button.
4. **Imagery count.** The plan budgets 8 images + 4 index tiles; the chosen recipes (lookbook 2, heritage 1 + 6 thumbs, bento 5, FAQ 1, hero 1, footer 1) need about 17. Followed the recipes.
5. **FAQ photo is a product shot, not the place.** `photo-beside` wants the shop itself. There is no verified photo of an attar shop in Lahore (see Photos), so the FAQ uses a neutral attar-bottle packshot.
6. **Lookbook ratio.** Recipe asks for 4:5; both looks run 4:3 because the honest stand-ins are landscape crops.
7. **Background.** Direction notes mention paper grain; the background pick is `tonal-wash`. Used tonal-wash only.
8. **`drawer-sheet`** is a bottom sheet; from 768px it becomes a right-hand drawer.

## Honesty fix in this rebuild (photos)

The first build used two Commons photos that were taken in **India** (a perfume counter near Charminar, Hyderabad, and an attar shop in Lucknow) and presented them as Attar House's own counter and shelves in Lahore. Both are gone (`img/night-counter.webp`, `img/attar-shelves.webp` deleted). While checking, the three চিত্রকথক "Attar" photos turned out to be from a stall in **Chittagong, Bangladesh** (geotagged, Project Korikath-Bangladesh), and the old copy also called those tables "the shop". Changes:

- Lookbook copy no longer says "two tables from the shop": the looks are "For the day" / "For evenings", and `data-replace` says each photo is a stand-in, not the shop.
- Look 2 now uses the Chittagong decanter photo cropped to the bottles only (the person and street are cropped out), as a neutral product shot.
- The features wide tile now uses an Unsplash dropper/bottle shot; FAQ uses an Unsplash attar-bottle packshot.
- The footer credits say where the চিত্রকথক photos were taken. A Commons search for attar/perfume shops in Lahore found nothing usable.
- Small caption fixes: "A neighbour's shop near Delhi Gate" became "A spice shop near Delhi Gate" (it's a Lahore photo, but not a neighbour we know); "Spices weighed for Shamama" became "Whole spices, the kind Shamama needs"; the bento note no longer claims each photo shows the place the ingredient comes from.

## Photos

All photos are stand-ins; every `<figure>` has a `data-replace` describing the real shot.

### Unsplash (each ID returned HTTP 200 and was checked by eye)
- `photo-1608571423902-eed4a5ad8108`: amber dropper bottle on a wooden stand, Kadarius Seegars (hero arch)
- `photo-1709666414115-47ecd5143293`: glass dropper letting amber oil into a small square bottle, Fulvio Ciccolo (features wide tile) **new**
- `photo-1646149757906-e6e9e9a7c77f`: small faceted attar bottle, black and copper cap, grey ground, Sandip Kalal (FAQ) **new**
- `photo-1519378058457-4c29a0a2efac`: rose bed (features)
- `photo-1532336414038-cf19250c5757`: bowls of whole spices (features, heritage thumb 5)

Rejected: Al Haramain-branded bottles (`photo-1612784641667…`, `photo-1612784642053…`), Ittar Store labelled roll-ons (`photo-1669444699729…`, `photo-1661759740900…`), an Armani-shaped red bottle set (`photo-1693960794637…`), shop-shelf shots of unknown location (`photo-1598193681146…`, `photo-1598207548924…`), and from the first build Chanel, Dior "Dune", Jean Paul Gaultier, doTERRA.

### Wikimedia Commons (downloaded to `img/`, credited in the footer; re-check licences before launch)

| Local file | Commons file | Author | Licence | Taken in | Used in |
|---|---|---|---|---|---|
| attar-day-table.webp | Attar(2).jpg | চিত্রকথক | CC BY-SA 4.0 | Chittagong, Bangladesh | Lookbook look 1 (neutral product shot) |
| decanters.webp | Attar(3).jpg | চিত্রকথক | CC BY-SA 4.0 | Chittagong, Bangladesh | Lookbook look 2, cropped to the bottles |
| decanter-sky.webp | Attar(4).jpg | চিত্রকথক | CC BY-SA 4.0 | Chittagong, Bangladesh | Heritage thumb 6 ("a cut-glass decanter held to the light") |
| androon-lahore.webp | Androon Lahore.jpg | Addi murtaza | CC BY-SA 4.0 | Lahore | Heritage rise photo |
| wazir-khan-courtyard.webp | Courtyard of Wazir Khan Mosque, Lahore.jpg | see footer | CC BY-SA 4.0 | Lahore | Heritage thumb 1 |
| wazir-khan-arch.webp | Masjid Wazir Khan of Lahore.jpg | see footer | CC BY-SA 4.0 | Lahore | Heritage thumb 2 |
| wazir-khan-minarets.webp | Beautiful Architecture of Wazir Khan Mosque, Lahore..jpg | see footer | CC BY-SA 4.0 | Lahore | Heritage thumb 3 |
| delhi-gate-shop.webp | Tobacco shop at delhi gate.jpg | Drkhurrrram | CC BY-SA 4.0 | Lahore | Heritage thumb 4 |
| saffron.webp | Saffron Red Thread (World's Most Expensive Speices).jpg | Umarsami | CC BY-SA 4.0 | – | Features |
| rose-petals.webp | Dried rose petals.jpg | Fumikas Sagisavas | CC0 | – | Features |
| wazir-khan-front.webp | Wazir Khan Mosque 2018.jpg | Shahzaib Damn Cruze | CC BY-SA 4.0 | Lahore | Footer quote band |

Commons hotlinks fail in headless Chrome (ERR_BLOCKED_BY_ORB), so these stay local WebP files.

## Placeholders to replace

Phone `042 0000 0000`, WhatsApp `920000000000`, email, street address details, opening hours, review quotes and names, all prices (plausible PKR), "Since 1974", the founder names, the hero headline. All are marked [REPLACE] or written as placeholders.

## Checks

- Audit (`audit attarhouse/index.html --fonts "Gambarino,Amulya"`): **0 errors, 0 warnings, 2 notes**. Notes: copy-shape flags the FAQ question "Is every attar alcohol-free?" (it's a real FAQ question, answered right under it), and small-touch-target counts two `.btn svg` / accordion `button svg` icon-size rules (16–18px icons inside 44px+ buttons).
- Playwright: no horizontal scroll at 375 or 1440; no visible tap target under 44px at 375; phone menu traps focus, closes on Esc and returns focus; cart add + drawer works; reduced motion: story unpinned with the full bottle, rise and parallax static; no console errors.

## Remaining engine issues

1. **`reserve-header` still adds "a Book button" for a shop.** For a product brand the extra action should be dropped or turned into something real (here a blending sitting).
2. **`layered-rise` hard-codes a 4:5 stage**, but it's assigned to the heritage block whose pattern is a 4:3 photo. A ratio knob (`--rise-ratio`) would avoid page-level overrides.
3. **`image-parallax-frame` CSS includes `aspect-ratio: 4/5` on `.px`**, which breaks when the frame is an absolutely positioned band (footer quote band). The ratio belongs in an optional modifier.
4. **Imagery budget vs recipes.** 8 images + 4 tiles, while the picked recipes need ~17 (heritage thumb row alone is 6 + 1).
5. **`photo-beside` FAQ** assumes a photo of the place; for an online-first shop with no place photo the engine could fall back to `chat-bubbles` or allow a product shot explicitly.
6. **Lint false positives:** small-touch-target counts `height` on `svg` icons inside buttons; copy-shape flags real FAQ questions as rhetorical headlines.
7. **`cutout-arch-window` assumes a person** ("the subject's head and shoulders", "Alt text describes the person once") even when the subject is a product, as here.
