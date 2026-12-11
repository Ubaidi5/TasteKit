# Attar House: build notes

Brief: "Attar House, hand-blended attar and perfume oils from Lahore's old city, order online and on WhatsApp, scroll animation"
Spec: `tastekit-spec.md` (decide, variant 0, engine round five, main 217c3bf; built first on round two, ceaa9d2, refreshed on rounds three/four, 8c18af3). Direction Warm Organic, fonts Gambarino (display) and Amulya (body) from Fontshare, palette tokens copied from the spec as they are (primary #A65D25, secondary #2E855B).

Round two is a targeted refresh: the sections whose recipe changed were replaced, everything else (cart, lookbook, price list, pour-fill story, FAQ, sign-off) was kept as it was.

## Round five changes

Round five (PR #38) changed one pick for this brief: testimonials `rating-summary` → **`card-deck`** (no review score in the brief, so no score section). Direction, fonts, palette, section order and every other recipe are the same. The new answer also adds honesty lines; each was applied.

| What changed in the spec (8c18af3 → 217c3bf) | What changed on the site |
|---|---|
| Testimonials `rating-summary` → **`card-deck`** ("One at a time, you choose"); sample content: 4 believable samples, each with a visible "Sample" label and `data-replace` | Rating summary removed (the "Rating to come" score, empty stars, empty bars, topic chips and their filter JS, Helpful toggles, the stars symbol, the sticky summary column). New deck: head in 5 columns left ("Notes from customers" with its second line muted, a line saying they are samples), arrows and a mono `01 / 04` counter (`aria-live`) under it; four cards 520px wide in three palette tints (primary-100, neutral-200, primary-200), quotation mark, quote at 18.5px, rule, initials, name and area · what they bought, and a **Sample** pill on every card plus `data-replace`. Two cards behind turned +3° / −4° and offset 12px; Next slides the top card out 120% and rotated (400ms, the page's easing) and tucks it under; only the top card is focusable (`inert` on the rest) and the cards behind hide their text so nothing peeks. Phones: the deck flattens into a scroll-snap swipe row (84% cards, the next one peeks), counter and 44px+ arrows under it, no rotation. Reduced motion: a plain swap. |
| Story pattern: **'Since [year]' (ask for the year; never invent one)**, "[ large photo ]" (no more "sepia") | Heading "Since 1974" → **"Since [year]"** (the year in muted ink, `data-replace`); the invented 1979 deghs date, the "since 1974" in the About column and "who opened the counter in 1974" in the footer quote are gone. The founder names stay as marked placeholders. |
| Hero **proof numbers**: no figures in the brief → any count is "Count to come" or one real fact from the brief | "Shop 14 attars" → "Shop the attars"; "Smell all fourteen" and "Fourteen attars" reworded without a count. The stamp now carries a real fact from the brief: "Attar House • Hand-blended in Lahore •" (it said "Since 1974"). The "3 · 6 · 12 ml" line stays: it is the sizes on sale, not a proof number. |
| Footer: **no email in the brief** → `[REPLACE] hello@your-domain` as plain text with `data-replace`, no mailto; "Follow us" → **"Reach us (own channels)"** | Footer big type is now the main action and the phone: **Order on WhatsApp** / 042 0000 0000, then the email as a plain-text `[REPLACE] hello@your-domain` line (mono, muted). The fourth column is **Reach us**: WhatsApp, Call us, Order online. The sign-off's mailto link became "or order on WhatsApp" plus the same plain-text email line. No `hello@attarhouse.pk` left anywhere. No icons. |
| Imagery: **"plan for all of them, or give a whole row its own fallback; never half a row"** and **items labelled "Sample"**, named places from Wikimedia Commons credited; the no-photos line now covers hero, product-grid, features and faq too | Rows were already whole (1 hero, 6 thumbs + 1 story photo, 4 features, 1 FAQ, 1 footer band; Commons places already credited). Added visible labels: the hero caption reads "Sample photo · Gulab Shamama, 12 ml · Rs 4,800"; both lookbook photos carry a "Sample photo, not our counter" tag; the FAQ bottle carries "Sample photo"; the bento note says the photos are stand-ins of each ingredient. |
| Stamp example text: "Attar House, [REPLACE] one real fact" | Filled with the brief's own fact (see the proof-numbers row). |
| Round-five lines already satisfied | Accent on the main action's button (`.btn` is `--accent`, primary-600, already); no sticky section with links (the sticky review column went with `rating-summary`; the pour-fill pin holds only the size picker and Add to bag, as its recipe asks); no social icons; palette, fonts, nav, motion, background unchanged. |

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
| 8 | Testimonials | `card-deck` | Since round five (see Round five changes): a deck of 4 tinted cards, each tagged Sample; swipe row on phones. |
| 9 | FAQ | `photo-beside` | Six questions, FAQPage JSON-LD for the six shown. |
| 10 | CTA | `cta-self-aware-sign-off` ("Big plain sign-off") | "Your first order comes with three sample vials, free." One button, "or order on WhatsApp", the email as a plain-text `[REPLACE]` line (no address in the brief). Email capture with honeypot. |
| 11 | Footer | `visit-quote-band` | Quote band photo uses **`image-parallax-frame`** with `.px--fill` (recipe CSS as-is; CSS `view()` timeline, still image when unsupported or reduced motion). Big type: Order on WhatsApp and the phone; the email is a plain-text `[REPLACE]` line; fourth column "Reach us" (round five). |
| – | Cart | `drawer-sheet` | Bottom sheet on phones, right drawer from 768px, saved in localStorage, checkout opens WhatsApp with the order typed out. |

Background `tonal-wash`. Section colour changes use `section-color-shift` (registered `--bg`). Buttons use `press-feedback`.

### Motion story asset prompts (copied from the recipe, for the owner)

**bottle-empty.png (optional photo layer)** · Image: Nano Banana or Flux · 1200 × 1800, 2:3
> An empty [square clear glass perfume bottle with a heavy base and a matte black cap], front view, perfectly upright, on a seamless [warm sand #E8DCCB] background, soft key light from the top left, clean glass with soft refractions, 85mm product photo, no liquid, no text, no logo.

**mist.mp4 (optional ambient loop behind)** · Video: Kling, Veo or Runway · 5 s loop, 1080p, 2:3
> Soft [amber] smoke drifting slowly upward on a [warm sand] background, very slow, seamless loop, no objects, no text, locked-off camera.

For Attar House fill the brackets with the shop's real bottle ("cut-glass attar bottle with a faceted glass stopper") and retrace the SVG outline in `#pour` to match. Anything generated stays marked [REPLACE] until real shots exist.

## Deviations from the spec, and why

1. **Card-deck initials, not portraits.** The recipe allows "a 40px portrait or initials"; with sample quotes, initials (no stock faces).
2. **Deck head copy says they are samples** in its muted second line and note, on top of the per-card Sample pill, so nobody reads the deck as real customers.
3. **Footer big type is "Order on WhatsApp" and the phone, not "phone and email".** The recipe puts phone and email in large type; with no email in the brief the main action takes the email's place and the email is a small plain-text `[REPLACE]` line (round-five rule).
4. **No WhatsApp button in the desktop bar.** `centred-split` puts utilities on the right (phone, bag); the brief's WhatsApp ordering stays in the hero, the bag's checkout (it sends the order on WhatsApp), the phone menu and the footer.
5. **Lookbook ratio.** Recipe asks for 4:5; both looks run 4:3 because the honest stand-ins are landscape crops.
6. **FAQ photo is a product shot, not the place** (no verified photo of an attar shop in Lahore; see Photos).
7. **Background.** Direction notes mention paper grain; the background pick is `tonal-wash`. Used tonal-wash only.
8. **`drawer-sheet`** is a bottom sheet; from 768px it becomes a right-hand drawer.
9. **"Since [year]" is shown as a bracketed placeholder in the heading.** The pattern asks for the year and says never invent one; until the shop gives it, the heading says so openly (muted, `data-replace`).

Round three's rating-summary deviations (no customer photos, no score, "Ordered online" instead of "Verified buyer", no "Show more reviews") went away with the section in round five. Round one's deviations on the heritage stage ratio, the parallax ratio, the nav Book button and the image count are resolved by the round-two engine.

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

Round three added no photos (the new lines ask for honest captions, not more photos). Round five added none either: every row was already whole; it added visible "Sample photo" tags on the hero, the two lookbook photos and the FAQ photo.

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

Phone `042 0000 0000`, WhatsApp `920000000000`, the email (`[REPLACE] hello@your-domain`, plain text), street address details, opening hours, the four sample quotes and names (each tagged Sample), all prices (plausible PKR), the founding year ("Since [year]"), the founder names, the hero headline. All are marked [REPLACE] or written as placeholders.

## Checks

- Round five: audit (`audit attarhouse/index.html --fonts "Gambarino,Amulya"`) **0 errors, 0 warnings, 0 notes**; Playwright at 320/375/1440 and reduced motion at 375/1440: no sideways scroll, no console errors or failed requests. Deck checked from the keyboard (Enter on Next twice → `03 / 04`, only the top card not `inert`) and on a 375px touch screen (Next scrolls the row one card, counter `02 / 04`, page does not scroll sideways).
- Round three: audit (`audit attarhouse/index.html --fonts "Gambarino,Amulya"`) **0 errors, 0 warnings, 0 notes**; Playwright at 320/375/1440 and reduced motion at 375/1440: no sideways scroll, no console errors or failed requests.
- Round two audit: **0 errors, 0 warnings, 0 notes** ("no known patterns found").
- Playwright at 320, 375, 768, 1024, 1440 and reduced motion at 375/1440: no sideways scroll, no console errors or failed requests, every control 44px+ (only the inline credit links in the footer paragraph are shorter, which is allowed for inline text links). Phone menu traps focus, closes on Esc and returns focus; review chips filter (keyboard checked in round three: Delivery shows 2, All shows 4); cart still works; reduced motion: story unpinned, rise and parallax static, bars drawn at full width.

## Remaining engine issues

Round three's issues 1, 2 and 6 (rating-summary with no score, its customer photos vs "no photos in testimonials", 4 samples vs "Show more") are fixed by the round-five pick (`card-deck`). Issue 4 (sepia in the heritage wireframe) and 7 (no `[REPLACE]` email line for this brief) are fixed. Still open:

1. **`centred-split` drops the brief's main action.** For a WhatsApp-order shop the desktop bar has no place for "Order on WhatsApp" (the phone plan now names it as an option for the right slot; the desktop plan doesn't).
2. **`photo-beside` FAQ** still asks for "real photos of the place or thing"; for an online-first shop the engine could say a product shot is fine.
3. **`card-deck`'s "Why" says "matches the feel (playful, warm, crafted)"** while this brief's feel is "earthy, natural, warm"; it reads like the pick's stock reason rather than this brief's.
4. **`visit-quote-band` still describes "phone and email in large type"** in its own text; the round-five "For this brief" line overrides it for no-email briefs, but the footer recipe and its phone plan (step 3 "phone and email, large") could say "phone and the main action" when there is no email.
5. **Stamp example text** prints "[REPLACE] one real fact" literally; the proof-numbers line allows "one real fact from the brief instead": the stamp line could say the same (this page uses "Hand-blended in Lahore").
6. **Hero "Around the headline: a single stat or award line"** has no proof-number rule of its own; the new Proof numbers line covers counts but not award lines (none used here).
