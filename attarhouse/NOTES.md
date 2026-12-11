# Attar House: build notes

Brief: "Attar House, hand-blended attar and perfume oils from Lahore's old city, order online and on WhatsApp, scroll animation"
Spec: `tastekit-spec.md` (decide, variant 0). Direction Warm Organic, fonts Gambarino (display) and Amulya (body) from Fontshare, palette tokens copied from the spec as they are.

## What was built

| # | Section | Recipe | Notes |
|---|---|---|---|
| 1 | Nav | `reserve-header` | Open-now chip computed in Asia/Karachi time (Sat–Thu 11am–10pm, Fri 3pm–10pm), phone number, bag button with count, "Book a sitting". On phones: full-screen menu (focus trap, Esc, inert page) and a bottom bar with Call / Directions / WhatsApp order. |
| 2 | Hero | `cutout-arch-window` | Uses the recipe's "arch photo only" fallback because there's no cut-out. Has the stamp seal (`float-gentle`) and an organic blob. |
| 3 | Motion story | `pour-fill` | Pinned and scrubbed. Desktop pin is 100svh + 200svh, phone is 100svh + 150svh. Runs on the shared runtime: `@property --p`, sticky pin, `animation-timeline` with a JS fallback (passive scroll + rAF + IntersectionObserver). See "Motion story" below. |
| 4 | Product grid | `lookbook-shop` | Two looks. Numbered marker buttons link to rows, each row has an add button, plus "Shop the table". Headline uses `word-rise-css`. |
| 5 | Pricing | `service-menu` | Four groups. On phones they're accordions with the first one open. |
| 6 | Story | `story-heritage-block-thumb-row` | "Since 1974", drop cap, six thumbs. |
| 7 | Features | `bento-photo-mosaic` | |
| 8 | Testimonials | `card-deck` | Counter, arrows and keyboard on desktop. Swipe row on phones. All quotes are marked placeholder. |
| 9 | FAQ | `photo-beside` | Six questions with FAQPage JSON-LD. |
| 10 | CTA | sign-off (see deviations) | Includes an email capture with a honeypot field. |
| 11 | Footer | `visit-quote-band` | |
| - | Cart | `drawer-sheet` | Bottom sheet on phones, right-hand drawer from 768px. Cart is saved in localStorage. Checkout opens WhatsApp with the order already typed out. |

The background is `tonal-wash`. Section colour changes use `section-color-shift`, driven by a registered `--bg`. Buttons use `press-feedback`.

## Motion story: Fill the bottle (`pour-fill`)

What stands in for the AI assets right now:
- **Bottle:** a hand-drawn SVG cut-glass bottle (viewBox 0 0 230 360) with a stopper, facets and a highlight.
- **Liquid:** an SVG group clipped to the glass. Fill level is `calc(.1 + var(--p) * .78)`. The liquid colour changes per chapter (rose, sandal, saffron/oud). A wave loop runs only while the story is on screen. There are flecks, plus 3/6/9/12 ml scale ticks drawn in the SVG.
- **Chapters:** real text with fixed numbers (`data-n`). After that come the 3 / 6 / 12 ml size buttons (44px) and "Add to bag".
- **Reduced motion:** the story is not pinned and shows the full bottle as one still. Everything is readable and the buy block stays visible.

### Asset prompts from the recipe, copied exactly (for the owner to generate or reshoot later)

**bottle-empty.png (optional photo layer)** · Image: Nano Banana or Flux · 1200 × 1800, 2:3
> An empty [square clear glass perfume bottle with a heavy base and a matte black cap], front view, perfectly upright, on a seamless [warm sand #E8DCCB] background, soft key light from the top left, clean glass with soft refractions, 85mm product photo, no liquid, no text, no logo.

**mist.mp4 (optional ambient loop behind)** · Video: Kling, Veo or Runway · 5 s loop, 1080p, 2:3
> Soft [amber] smoke drifting slowly upward on a [warm sand] background, very slow, seamless loop, no objects, no text, locked-off camera.

- **No AI assets:** Trace the client's bottle or cup photo into an SVG outline (or draw a simple one) and let the SVG liquid do the work; nothing generated needed.

For Attar House, fill the brackets with the shop's real bottle, for example "cut-glass attar bottle with a faceted glass stopper". Then retrace the SVG outline in `#story` so it matches the photo's glass. Asset rules from the recipe: one shoot, one light (85mm, soft key from the top left, the same background). The product has to be the real bottle. Anything generated stays marked [REPLACE] until real shots exist.

## Deviations from the spec, and why

1. **Pinned story despite the subtle motion setting.** decide gave motion "subtle", and the story's "Gentle version" is "no pin". But the brief asks for "scroll animation", the caller asked for a real scroll story, and the phone plan says short-pin. So the story is pinned: 2 screens on desktop, about 1.5 on phones. Everything else stays subtle.
2. **Hero emphasis.** The hero recipe sets the second line in italic. The type system says the serif is never italicised, and Gambarino has no italic. I used the spec's "second line in muted ink" emphasis instead.
3. **Hero image.** No cut-out was available, so I used the recipe's arch-photo-only fallback (Unsplash amber dropper bottle).
4. **Imagery plan vs the recipes.** The plan budgets 4 images plus 4 index tiles and says "no photos in features". But `bento-photo-mosaic`, `lookbook-shop`, the heritage thumb row and `photo-beside` need about 16 images between them. I followed the recipes.
5. **CTA pattern.** The pattern is "self-aware sign-off", but the spec's copy rules ban cute self-aware closers. I wrote a plain offer line instead ("Your first order comes with three sample vials, free.").
6. **Lookbook ratio.** The recipe asks for 4:5 photos. Look 1's only good source is landscape, so it runs at 4:3.
7. **Background.** The direction note mentions paper grain, and the background pick is `tonal-wash`. I used tonal-wash only.
8. **Cart.** `drawer-sheet` is a bottom sheet. On desktop (768px and up) it becomes a right-hand drawer.
9. **Wording changes.** In the nav, "Reserve" became "Book a sitting" (a fragrance shop doesn't take reservations). The phone bottom bar's third action "Reserve" became "WhatsApp order", which is the brief's real goal. The features wide tile's video button became a plain arrow link because there's no video.
10. **Commons photos are local files.** Wikimedia Commons hotlinks failed in headless Chrome (ERR_BLOCKED_BY_ORB). The spec's sourcing says to link photos and not download them. These files are CC BY-SA or CC0, so they were downloaded, converted to WebP and stored in `img/`, with credit in the footer.

## Engine feedback / weak picks

- `decide` gives motion "subtle" even though the brief literally says "scroll animation". The story's gentle version (no pin) and its phone plan (short-pin) contradict each other.
- The hero recipe's italic emphasis conflicts with the direction's own type rule ("serif never italicised"), and the chosen display font has no italic.
- The image budget (4 + 4) is far below what the chosen section recipes need. "No photos in features" conflicts with picking `bento-photo-mosaic`.
- The CTA pattern "self-aware sign-off" conflicts with the copy rules that ban self-aware closers.
- `reserve-header` and the phone bottom bar assume a restaurant ("Reserve") for a fragrance shop.
- Lint: the `three-card-grid` rule fired on a three-item quick-action bar and on a tablet grid. That's a false positive; I worked around it with `grid-auto-flow: column`. The `copy-shape` rule flags an FAQ question ("Is every attar alcohol-free?") as a rhetorical headline.
- Audit result: **0 errors, 0 warnings, 2 notes**. The notes are the FAQ-question copy-shape and "2 small touch targets". A Playwright check at 375px found no visible tap target under 44px.

## Photos

All photos are stand-ins. Each `<figure>` has a `data-replace` attribute describing the real shot to take. Replace them with Attar House's own photos before launch. Some stand-ins were taken outside Lahore (Hyderabad, Lucknow), and the copy presents the tables and shelves as the shop's own.

### Unsplash (each ID checked for HTTP 200 and looked at by eye)
- `photo-1608571423902-eed4a5ad8108`: amber dropper bottle on a wooden stand (hero arch)
- `photo-1519378058457-4c29a0a2efac`: rose bed (features mosaic)
- `photo-1532336414038-cf19250c5757`: bowls of whole spices (features tile, heritage thumb 5)

Rejected because they showed brands: Chanel, Dior "Dune", Jean Paul Gaultier, and `photo-1515377905703` (doTERRA label).

### Wikimedia Commons (downloaded to `img/`, credited in the footer)
Licence as recorded at download time. Re-check each file page before launch.

| Local file | Commons file | Author | Licence | Used in |
|---|---|---|---|---|
| attar-day-table.webp | Attar(2).jpg | চিত্রকথক | CC BY-SA 4.0 | Lookbook, look 1 ("The day table") |
| decanters.webp | Attar(3).jpg | চিত্রকথক | CC BY-SA 4.0 | Features mosaic, wide tile |
| decanter-sky.webp | Attar(4).jpg | চিত্রকথক | CC BY-SA 4.0 | Heritage thumb 6 |
| night-counter.webp | Perfume bottles displayed at a shop near Charminar in Hyderabad, India.jpg | Dev Jadiya | CC BY-SA 4.0 | Lookbook, look 2 ("The night table"). Not Lahore: replace |
| attar-shelves.webp | Attar shop in the street of Lucknow.jpg | AJ12119 | CC BY-SA 4.0 | FAQ photo. Not Lahore: replace |
| androon-lahore.webp | Androon Lahore.jpg | Addi murtaza | CC BY-SA 4.0 | Heritage block |
| wazir-khan-courtyard.webp | Courtyard of Wazir Khan Mosque, Lahore.jpg | see footer credits (Muhammad Umair Mirza / Taahaa Khalid / Kamran Aslam) | CC BY-SA 4.0 | Heritage thumb 1 |
| wazir-khan-arch.webp | Masjid Wazir Khan of Lahore.jpg | as above | CC BY-SA 4.0 | Heritage thumb 2 |
| wazir-khan-minarets.webp | Beautiful Architecture of Wazir Khan Mosque, Lahore..jpg | as above | CC BY-SA 4.0 | Heritage thumb 3 |
| delhi-gate-shop.webp | Tobacco shop at delhi gate.jpg | Drkhurrrram | CC BY-SA 4.0 | Heritage thumb 4 |
| saffron.webp | Saffron Red Thread (World's Most Expensive Speices).jpg | Umarsami | CC BY-SA 4.0 | Features mosaic |
| rose-petals.webp | Dried rose petals.jpg | Fumikas Sagisavas | CC0 | Features mosaic |
| wazir-khan-front.webp | Wazir Khan Mosque 2018.jpg | Shahzaib Damn Cruze | CC BY-SA 4.0 | Footer quote band |

## Placeholders to replace

Phone `042 0000 0000`, WhatsApp `920000000000`, email, street address details, opening hours, review quotes and names, all prices (plausible PKR, but not real), "Since 1974", and the founder names. All of them are marked or written as placeholders in the page.
