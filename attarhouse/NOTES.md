# Attar House: build notes

Brief: "Attar House, hand-blended attar and perfume oils from Lahore's old city, order online and on WhatsApp, scroll animation"
Spec: `tastekit-spec.md` (decide, variant 0, engine rounds three and four, main 8c18af3; built first on round two, ceaa9d2). Direction Warm Organic, fonts Gambarino (display) and Amulya (body) from Fontshare, palette tokens copied from the spec as they are (primary #A65D25, secondary #2E855B).

Round two is a targeted refresh: the sections whose recipe changed were replaced, everything else (cart, lookbook, price list, pour-fill story, FAQ, sign-off) was kept as it was.

## Round three changes

Rounds three and four changed no pick for this brief (same direction, fonts, palette, section order and recipes). The new answer adds honesty lines; each one was applied.

| What changed in the spec (ceaa9d2 → 8c18af3) | What changed on the site |
|---|---|
| Testimonials gain **"Sample content"**: no quotes in the brief → write 4 samples; no review score → score, count and source are a labelled placeholder ("Rating to come"), never a number; each sample carries a visible "Sample" label and `data-replace` | The 4.8/5 score is gone: the summary now reads **"Rating to come"** in the display face (muted), empty outline stars, "Google rating and review count to come" (`data-replace`), and the five bars are empty tracks with "–" (their grow animation and JS removed). Reviews cut from 6 to **4** (Faraz and Saad dropped); each row has a visible "Sample review" tag and `data-replace="reviews: a real customer review (…)"`. The head reads "Reviews (samples)". With only 4 rows the phone "Show more reviews" button had nothing to show, so it and its JS were removed; topic chips still filter. |
| Imagery: **"No photos from the client"**: in story and footer use honest stand-ins captioned without claiming to be theirs, or the placeholder frame, or fewer photos | Story: a visible note under the thumbs says they are stand-ins ("not of our counter or our family: the walled city around the shop, a spice table, and a decanter photographed at a stall in Chittagong"). Thumbnail 4 was captioned "A spice shop near Delhi Gate" but the Commons file is a **tobacco** shop: now "A tobacco seller at Delhi Gate" (alt fixed too). Footer band: a small caption "Wazir Khan Mosque, a stand-in photo". Thumb captions moved out of a stray `<figcaption>` (it sat outside its `<figure>`) into `<p class="cap">`. |
| Email: the brief gives none | Both `hello@attarhouse.pk` links now carry a `[REPLACE]` comment, and the footer's placeholder line names the email too. |
| Typography rules, headline system, motion never-do and copy-tell lists are now pointers to other calls; imagery table says "as hero" / "as product-grid" for queries; reduced-motion plans moved into each pattern's code | Nothing to change on the page (same rules, shorter answer). |

## Round two changes

| What changed in the spec (b54f3ec → ceaa9d2) | What changed on the site |
|---|---|
| Nav `reserve-header` → **`centred-split`** (no Book button, no open-now chip, no phone action bar) | New header: a 1fr auto 1fr grid, logo truly centred; Shop · Price list · Our story left; Delivery · Visit · phone (from 1280px) · Bag (count in the accent) right; 12.5px spaced capitals, underline marks the current link. Phones: the word Menu left, logo centred, bag right; full-screen menu with Close exactly where Menu was, links at 34px rising 12px in a 40ms stagger (none under reduced motion), small links (Order on WhatsApp, Delivery and returns, phone), address and hours at the bottom. Removed: status chip and its clock JS, "Book a sitting" link, bottom Call / Directions / Order bar and the page padding it needed. |
| Testimonials `card-deck` → **`rating-summary`** | Summary column (sticky on desktop): score 4.8/5 at 64px, stars as one image, "Google · 000 reviews (placeholder)", five distribution bars that grow once, topic chips (`aria-pressed`) that filter the list. Six review rows with title, name and area, a green "Ordered online / on WhatsApp" mark, what was bought (attar and size), month, 2–4 lines, a Helpful toggle. Phones: chips as a swipe row, 4 reviews then "Show more reviews" (`aria-expanded`). **Every figure is labelled as a sample** in a visible note, the heading reads "Reviews (sample)" and the count is written as 000. |
| Imagery budget 8 → **14** (hero 1, story 7, features 4, faq 1, footer 1) and "never fake sepia" on the story thumbs | Page now uses exactly 14 in-budget photos plus the 2 lookbook photos (index tiles, outside the budget). Features dropped from 5 photos to 4: the "Forty spices" tile (a repeat of the spice photo already used as a story thumb) is now a dark text tile. Removed the sepia filter from the six story thumbs. |
| `layered-rise` gained the `--rise-ratio` knob | The heritage block now sets `--rise-ratio: 4 / 3` and uses the recipe's CSS as-is (round one's page-level override is gone). |
| `image-parallax-frame` gained `.px--fill` | Footer quote band uses `.px--fill`; round one's `aspect-ratio: auto` override is gone. |
| Footer: "social links only for accounts the client names (none in the brief)" | "Follow us" column (Instagram, Facebook) replaced with an "Order" column (Order on WhatsApp, Shop online, Delivery and returns); Instagram link removed from the phone menu. |
| "Weights loaded: Gambarino 400 · Amulya 300/400/500, no faux bold" | `b, strong` set to 500, stamp text 600 → 500, `font-synthesis: none` on body. |
| Hero recipe now names a product subject (bottle neck/stopper) | Nothing to change: the hero already shows a bottle; still the "arch photo only" fallback (no cut-out). |
| `pricing` no longer gets a photo; text-on-shade rule added | No pricing photo was used; the new dark text tile uses primary-700 with white-ish text (≥4.9:1 per the rule). |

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
| 1 | Nav | `centred-split` | See Round two changes. Full-screen phone menu: focus trap, Esc, inert page, scroll lock, focus returns to Menu. |
| 2 | Hero | `cutout-arch-window` | "Arch photo only" fallback (no cut-out). Second line in muted ink, upright. Stamp seal with `float-gentle`, one flat organic blob. |
| 3 | Motion story | `pour-fill` | Pinned and scrubbed: 100svh + 200svh desktop, 100svh + 150svh phone. Shared runtime: `@property --p`, sticky pin, `animation-timeline` with a JS fallback. Hand-drawn SVG cut-glass bottle; the liquid colour changes per chapter; the wave runs only while on screen. Reduced motion: no pin, full bottle, all chapters, buy block visible. |
| 4 | Product grid | `lookbook-shop` | Two looks ("For the day", "For evenings"), numbered markers linked to rows, add buttons, "Add all four". Headline uses `word-rise-css`. |
| 5 | Pricing | `service-menu` | Four groups; on phones each is an accordion, first open. |
| 6 | Story | `story-heritage-block-thumb-row` + signature **`layered-rise`** | Recipe CSS/JS as-is with `--rise-ratio: 4 / 3`. Photo cols 1–7, copy right (`.rise--flip`), six thumbs below (no fake sepia). Phones: copy first, photo under it at 88%, travel halved (recipe), thumbs swipe. Reduced motion: everything in place. |
| 7 | Features | `bento-photo-mosaic` | Text tiles + three photo tiles + one dark text tile + wide closing photo tile (4 photos, per the budget). |
| 8 | Testimonials | `rating-summary` | See Round three changes. "Rating to come" instead of a score, empty bars, 4 sample reviews each tagged "Sample review", topic chips filter. |
| 9 | FAQ | `photo-beside` | Six questions, FAQPage JSON-LD for the six shown. |
| 10 | CTA | `cta-self-aware-sign-off` ("Big plain sign-off") | "Your first order comes with three sample vials, free." Email capture with honeypot. |
| 11 | Footer | `visit-quote-band` | Quote band photo uses **`image-parallax-frame`** with `.px--fill` (recipe CSS as-is; CSS `view()` timeline, still image when unsupported or reduced motion). "Follow us" became "Order" (no social accounts in the brief). |
| – | Cart | `drawer-sheet` | Bottom sheet on phones, right drawer from 768px, saved in localStorage, checkout opens WhatsApp with the order typed out. |

Background `tonal-wash`. Section colour changes use `section-color-shift` (registered `--bg`). Buttons use `press-feedback`.

### Motion story asset prompts (copied from the recipe, for the owner)

**bottle-empty.png (optional photo layer)** · Image: Nano Banana or Flux · 1200 × 1800, 2:3
> An empty [square clear glass perfume bottle with a heavy base and a matte black cap], front view, perfectly upright, on a seamless [warm sand #E8DCCB] background, soft key light from the top left, clean glass with soft refractions, 85mm product photo, no liquid, no text, no logo.

**mist.mp4 (optional ambient loop behind)** · Video: Kling, Veo or Runway · 5 s loop, 1080p, 2:3
> Soft [amber] smoke drifting slowly upward on a [warm sand] background, very slow, seamless loop, no objects, no text, locked-off camera.

For Attar House fill the brackets with the shop's real bottle ("cut-glass attar bottle with a faceted glass stopper") and retrace the SVG outline in `#pour` to match. Anything generated stays marked [REPLACE] until real shots exist.

## Deviations from the spec, and why

1. **No customer photos in the reviews.** `rating-summary` wants 64px thumbnails of each customer's own photos, but the imagery plan says "No photos in: testimonials" and there are no real customer photos. Left out.
2. **No score, sample reviews.** The recipe needs "a review score with its source and count"; the brief gives none, so (per the round-three "Sample content" line) the summary says "Rating to come", the bars are empty, and the 4 reviews are tagged samples. "Helpful" is a toggle with no invented count.
3. **"Verified buyer" is "Ordered online / Ordered on WhatsApp".** Plainer, and doesn't claim a verification system the shop doesn't have yet.
4. **No WhatsApp button in the desktop bar.** `centred-split` puts utilities on the right (phone, bag); the brief's WhatsApp ordering stays in the hero, the bag's checkout (it sends the order on WhatsApp), the phone menu and the footer.
5. **Lookbook ratio.** Recipe asks for 4:5; both looks run 4:3 because the honest stand-ins are landscape crops.
6. **FAQ photo is a product shot, not the place** (no verified photo of an attar shop in Lahore; see Photos).
7. **Background.** Direction notes mention paper grain; the background pick is `tonal-wash`. Used tonal-wash only.
8. **`drawer-sheet`** is a bottom sheet; from 768px it becomes a right-hand drawer.
9. **No "Show more reviews" on phones.** The phone plan asks for 4 reviews then a Show more button, but the sample rule asks for exactly 4 samples, so there is nothing more to show; the button is left out.

Round one's deviations on the heritage stage ratio, the parallax ratio, the nav Book button and the image count are resolved by the round-two engine.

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
- `photo-1532336414038-cf19250c5757`: bowls of whole spices (heritage thumb 5; round two dropped its second use as a features tile)

Round three added no photos (the new lines ask for honest captions, not more photos).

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
| delhi-gate-shop.webp | Tobacco shop at delhi gate.jpg | Drkhurrrram | CC BY-SA 4.0 | Lahore | Heritage thumb 4 (captioned "A tobacco seller at Delhi Gate" since round three) |
| saffron.webp | Saffron Red Thread (World's Most Expensive Speices).jpg | Umarsami | CC BY-SA 4.0 | – | Features |
| rose-petals.webp | Dried rose petals.jpg | Fumikas Sagisavas | CC0 | – | Features |
| wazir-khan-front.webp | Wazir Khan Mosque 2018.jpg | Shahzaib Damn Cruze | CC BY-SA 4.0 | Lahore | Footer quote band |

Commons hotlinks fail in headless Chrome (ERR_BLOCKED_BY_ORB), so these stay local WebP files.

## Placeholders to replace

Phone `042 0000 0000`, WhatsApp `920000000000`, email `hello@attarhouse.pk` (`[REPLACE]`), street address details, opening hours, the rating ("Rating to come"), the four sample review quotes and names, all prices (plausible PKR), "Since 1974", the founder names, the hero headline. All are marked [REPLACE] or written as placeholders.

## Checks

- Round three: audit (`audit attarhouse/index.html --fonts "Gambarino,Amulya"`) **0 errors, 0 warnings, 0 notes**; Playwright at 320/375/1440 and reduced motion at 375/1440: no sideways scroll, no console errors or failed requests.
- Round two audit: **0 errors, 0 warnings, 0 notes** ("no known patterns found").
- Playwright at 320, 375, 768, 1024, 1440 and reduced motion at 375/1440: no sideways scroll, no console errors or failed requests, every control 44px+ (only the inline credit links in the footer paragraph are shorter, which is allowed for inline text links). Phone menu traps focus, closes on Esc and returns focus; review chips filter (keyboard checked in round three: Delivery shows 2, All shows 4); cart still works; reduced motion: story unpinned, rise and parallax static, bars drawn at full width.

## Remaining engine issues

1. **`rating-summary` picked with no review source (half fixed).** The new "Sample content" line handles it honestly ("Rating to come"), but the "Why" still says "you have a review score with a source to cite", and a section built around a score now shows a big "Rating to come" and five empty bars. With no score in the brief the pick should fall back to a quote recipe (`card-deck`, `photo-strip-quote`).
2. **`rating-summary` wants customer photos while the imagery plan says "No photos in: testimonials".** One of the two should give way.
3. **`centred-split` drops the brief's main action.** For a WhatsApp-order shop the bar has no place for "Order on WhatsApp"; the recipe only mentions "Reserve" for booking brands. A line for order-by-chat brands would help.
4. **Heritage pattern text still says "large sepia photo"** while the imagery plan now says "never fake sepia".
5. **`photo-beside` FAQ** still assumes a photo of the place; for an online-first shop the engine could allow a product shot explicitly.
6. **Sample count vs phone plan.** "write 4 believable samples" and the `rating-summary` phone plan ("4 reviews then 'Show more reviews'") don't fit together: with 4 there is nothing more. Either ask for 6 samples or drop Show more when samples are used.
7. **No `[REPLACE]` email line for this brief.** The brief gives no email, but this answer has no footer email-placeholder line (other round-three answers do), while `visit-quote-band` still asks for "phone and email in large type". Applied anyway.
