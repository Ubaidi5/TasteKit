# qanoon: build notes and engine feedback

Brief: "Qanoon & Co, a law firm in Islamabad for family, property and corporate law, four partners, free first consultation, book a call"
Command: `node tastekit-mcp/dist/cli.js decide "<brief>"` (variant 0, engine round five, main 217c3bf). Full answer: `tastekit-spec.md`.
Round five (PR #38) changed no pick: the footer recipe's wording now handles a brief with no email, and the photo rules now cover the cases. Only the footer and the 04 Cases chapter were edited.

## Round five changes

| What changed in the spec (8c18af3 → 217c3bf) | What changed on the site |
|---|---|
| Footer `quiet-email-headline`: "the contact email … at the largest size" → **"the main action in the display face at the largest size"**; closing band **"The main action ('Book a call') in the email's place and size, preceded by a 3-word label"**; "For this brief": **"the email waits in the small row as `[REPLACE] hello@your-domain` (plain text with `data-replace`, not a mailto: link …)"** | The `[REPLACE] hello@your-domain` headline is gone. The headline is now **"Book a call"**, one link to the booking section, at the same `clamp(2.6rem, 8vw, 9.5rem)` (115px at 1440, still the largest text on the page), with the underline that draws in on hover and focus (static under reduced motion). Label changed to the 3-word "10 Free first consultation"; the availability line reads "Thirty minutes with a partner, at a time you pick. No fee, and nothing to sign." Under it, one mono own-channels row: "Email [REPLACE] hello@your-domain", plain text with `data-replace`, 44px tall. The "brief gives no email yet" line is removed (the placeholder says it). |
| Footer phone plan: **"1) label 2) the action, one link 3) availability 4) own channels as 44px rows 5) copyright. The action line … wraps between words"** | Phone order is now label → "Book a call" (`clamp(2.6rem, 15vw, 4.5rem)`, fits 320 on one line) → availability → the 48px full-width "Book a call" button the spec still asks for → email row → disclaimer → copyright row. The old break-after-@ CSS is removed. |
| Footer: "social links" → **"own channels … (WhatsApp, phone, email) or nothing"** | The brief names no channel, so the only one is the email placeholder. No icons. |
| Team `care-team-by-role` Needs: "registration numbers" → **"the real bar enrolments and qualifications"** | Already satisfied: each partner shows "Advocate, Supreme Court / Islamabad High Court", "Enrolment No. 0000 · year 0000" and degrees. |
| No-photos line now covers **case-study**, with **"items and cases labelled 'Sample'"** | The two stock interiors in 04 Cases (a meeting table, a bright office) are replaced by material stand-ins: a model house with keys for the property case and a printed line chart on financial tables for the corporate case; the hand signing papers stays for the inheritance case. Each case now opens with a ruled "Sample case · stand-in photo" tag (the letters' tag style), the desktop sticky photo column has a "Stand-in photos" caption, and the closing note says the photos are stand-ins until the firm sends its own. Also fixed: the chapter head claimed the matters were "told with the clients' permission", which samples can't have; it now reads "Three sample matters, the kind of work each practice takes on, told without names." |
| Imagery note: "software: mostly product UI" → **"law and advisory firms: mostly type, at most 3 real photos (the people, the office, the city)"**; "count them in" → **"plan for all of them, or give a whole row its own fallback"** | Nothing to change: the 7 photos stay (3 cases + 4 notes), both rows complete. |
| Round-five general rules (scores, accent on the main action's button, links never stick, stats under a hero number row) | Checked, nothing to change: no rating or score anywhere (case metrics are labelled sample results, not ratings); buttons are the ink accent; the only sticky element (the case photo column) holds no links; there is no stats section. |

Rounds two and three were targeted refreshes, not rebuilds: only what each new answer changed was touched. Direction, fonts, palette, section order and every recipe pick are the same as the round-one build below; round three changed no pick, it added three spec lines.

## Round three changes

| What changed in the spec (ceaa9d2 → 8c18af3) | What changed on the site |
|---|---|
| Testimonials `newspaper-columns` gains **"Sample content: no quotes: write 3 believable samples. Each one carries a visible 'Sample' label and `data-replace`; never present a sample as a real customer."** | Each of the three letters now opens with a small ruled "SAMPLE" tag (Geist Mono 11px caps, outlined in ink, no fill) and carries its own `data-replace`. The masthead line said "printed with permission", which claimed something the samples can't have; it now reads "three sample letters, 2025 to 2026 · real ones printed only with permission". The existing note under the letters stays. |
| Footer, "For this brief": **"set a placeholder at the same size (`[REPLACE] hello@your-domain`, with `data-replace`) … never a made-up address that looks real; the phone's full-width button is 'Book a call'"** | `hello@qanoon.example` and its "Placeholder address" tag are gone. The headline is now "[REPLACE]" (muted) over "hello@your-domain" at the same `clamp(2.6rem, 8vw, 9.5rem)` size, with `data-replace`. It is a `<p>`, not a mailto: link (a link to a fake address would be a broken action); the underline-draw is off on it, and the [REPLACE] comment says to restore both with the real address. One mono line under it: "The brief gives no email yet. Until the firm adds its own, the free call is the way in." **Phones:** a full-width 48px "Book a call" button now sits after the availability line (round two's deviation 3 is gone); hidden on tablet and desktop. On phones the address breaks into [REPLACE] / hello@ / your-domain and fits 320px. Also fixed: the `<p>` picked up a 1em bottom margin at headline size (115px of empty space at 1440). |
| Imagery sourcing gains **"No photos from the client: in story, use honest stand-ins (the product or its material, the city, the street, captioned without claiming to be theirs) or the placeholder frame, or fewer photos; never a stock interior, team or project passed off as theirs"** | 06 Notes' photo grid was labelled "Photos from the firm's desk" and its wide tile was a stock meeting room with `data-replace` "the firm's meeting room in F-7": a stock interior passed off as theirs. The wide tile is now **Islamabad from the Margalla Hills** (Wikimedia Commons panorama by Affan Ashraf Ali, CC BY-SA 4.0, saved locally as `islamabad-from-margalla-hills.jpg` because Wikimedia rate-limited this container). The three other tiles (books, forms, law reports) stay as "the material" stand-ins. The list is now labelled "Stand-in photos: law books, papers and Islamabad", and a mono caption under the grid says they are stand-ins until the firm sends its own, with the credit. Every `data-replace` now asks for the firm's own photo. Still 7 images in total. |
| Typography, motion never-do, copy tells and headline system now point to their own calls; reduced-motion plans come with each pattern's code | Nothing to change. |


## Round two changes

| What changed in the spec | What changed on the site |
|---|---|
| Motion: `film-grain-static` dropped (4 patterns → 3) | Grain overlay `<div>` and its CSS removed. Deviation 3 of round one (grain at .05) is gone with it. |
| Footer `visit-quote-band` → `quiet-email-headline` ("The email is the headline"), with "No email in the brief: use the client's real address; never invent one. Social links only for accounts the client names" | Photo band, quote, dark four-column footer and the quote fade-in JS removed. New light footer on the page colour: label "10 Write to a partner" in the label columns, an availability line pointing to the free call, then the address as one mailto: link in Host Grotesk at `clamp(2.6rem, 8vw, 9.5rem)` (the largest text on the page, 115px at 1440, above the 7vw chapter heads), with an underline that draws left to right in 300ms on hover/focus (static under reduced motion). The address is `hello@qanoon.example`, a reserved `.example` domain that can't receive mail, with a visible "Placeholder address" tag under it and a [REPLACE] comment. On phones it breaks after the @ into two lines that fill the width (checked at 320). No social links (none given). Disclaimer kept; one mono row: map link, copyright, credit, Privacy. |
| Imagery 3 → 7 (budget 1–7): case-study 3 ("one photo per case"), story 4 ("a small grid of photos of the work itself per chapter") | Cases already had one photo per case (3). 06 Notes went from one wide photo to a 4-photo grid (one 2×2 tile, two small, one wide; 2 columns on phones). 3 new verified photos (below). The footer band photo is gone, so the total is exactly 7. |
| Size owners: "hero h1 → the Hero block's size (clamp(2.8rem, 6vw, 5.5rem))" | Hero h1 moved from `clamp(2.8rem, 5vw, 4.9rem)` to the hero's own `clamp(2.8rem, 6vw, 5.5rem)`, line-height 1.0. |
| Grid: "12-col, text cols 3-10" → "Swiss Editorial's own grid: labels cols 1-3, content from col 4" | Nothing to change: the page already followed the direction's grid. Round-one deviation 1 is resolved by the engine. |
| Emphasis: "Small image between words" → "Second line in muted ink" | Nothing to change: the hero's second line was already muted. Round-one deviation ("small image emphasis not used") resolved. |
| "This brief adds": tel: link + Book button → "Book a call button (a tel: link joins it once the client gives a number)" | Nothing to change: the page already had no phone. |
| Weights loaded line; text-on-shade rule; type-scale line removed | Checked: page loads Host Grotesk 400, Sentient 400/500, Geist Mono 400/500; buttons are ink with light text, the only filled primary shades (100 on the placeholder tag, 6% wash in the steps table) carry --text/primary-900. No change. |
| Others lists (hero/features/testimonials alternates) | Not used. |

## Deviations (and why), after round five
1. **Footer label sits in the label columns, the headline spans all 12.** The page's grid starts content at column 4; the headline ("Book a call" since round five) bleeds from column 1 so it stays the largest text on the page; the label "10 Free first consultation" keeps the chapter numbering.
2. **Footer underline in the page's highlight (--primary #256056), not `--accent`.** (Live again in round five, on the "Book a call" headline.) This palette's accent is the ink, the same colour as the email, so an ink underline would not read as a separate line.
3. ~~No full-width 48px button in the footer on phones~~: resolved in round three (the engine now names it: "Book a call").
4. **Phone hero h1 stays `clamp(2.6rem, 9vw, 3.4rem)` (41.6px at 375), not the phone plan's `clamp(2.6rem, 12vw, 3.4rem)`.** The headline is already 4 lines at 41.6px; 12vw would make it 5–6, further from "at most 3 lines".
5. **Images: exactly 7** (3 cases + 4 notes), every one `t-mono`, hard-edged, lazy, with `data-replace`. Since round five the three case photos are material stand-ins (papers, a model house, a printed chart), each case tagged "Sample case · stand-in photo". They still appear twice (sticky desktop column + inline on phones), as in round one.
6. **Carried over from round one, still true:** the hero flow line runs under the headline, not through it; the hero h1 is weight 400 (the direction's rule) not the recipe's 500; steps read "Step 1…"; the CTA is repeated and there is a phone dock because the header hides; P/S/R set as rows; "Read story" links go to the booking section.
7. ~~The footer placeholder is not a link~~: resolved in round five; the engine now says so itself, and the placeholder moved to the small row.
8. **Two "Book a call" links on phones, one after the other.** The spec asks for both the headline action and "the phone's full-width button is 'Book a call' too"; kept as specified, but it is redundant (see engine issues).

## Remaining engine issues (round five)
- **On phones the footer now has the same action twice.** The headline is "Book a call" (one link) and the universal footer rule still adds a full-width "Book a call" button right after it. When the headline is the main action, the universal button should be dropped (or the headline should become the button on phones).
- **The phone hero rule "at most 3 lines" at 12vw** still can't hold for this two-clause headline (deviation 4).
- **The niche "must include" still says "named lawyers/advisors with credentials and photos"** while the team recipe says initials when there are no photos.
- **Case-study copy:** the recipe's sample content could warn that a sample can't claim client permission ("told with the clients' permission" slipped through every round until now).
- Fixed by the engine in round five (from the round-three list below): the no-email footer is now built around the main action, with the email as a plain-text placeholder (no mailto:); the no-photos line covers case-study; the imagery note now speaks about law firms.

## Remaining engine issues (round three, for history)
- **`quiet-email-headline` is still picked for a brief with no email.** Round three makes it honest (the `[REPLACE] hello@your-domain` placeholder), but the result is a footer whose largest text on the page is a placeholder. With neither phone nor email in the brief, a footer built around the booking action (or `quiet-next-page`) would need no placeholder at all.
- **The placeholder rule doesn't say what happens to the mailto: link.** The recipe makes the email one mailto: link; the spec should say the placeholder is plain text (or keep it a link only once the real address exists).
- **The no-photos line covers "story" but not "case-study"**, which on this page holds three stock office photos next to sample cases.
- **The imagery note still says "software: mostly product UI, at most 3 real photos"** for a law firm, and the story recipe still asks for 4 photos of "the work itself" for a quiet, serious brief.
- **Phone hero rule "at most 3 lines" at 12vw** can't hold for a two-clause headline; the engine has no check that the h1 copy fits its own phone size.
- **The niche "must include" still says "named lawyers/advisors with credentials and photos"** while the team recipe says initials when there are no photos.
- Fixed by the engine since round two: the phone footer button is now named for this footer ("Book a call"), so the universal-footer contradiction is gone; testimonials now say how to label samples.

## Remaining engine issues (round two, for history)
- **`quiet-email-headline` is picked for a brief with no email.** Same class of bug as round one's `visit-quote-band` (built around a phone the brief doesn't have): the engine knows (it prints "No email in the brief… never invent one") but still picks a footer whose whole idea is the email. With neither phone nor email, a footer built around the booking action (or `quiet-next-page`) would be honest without placeholders.
- **The universal phone footer rule ("closing line + one full-width 48px button") contradicts `quiet-email-headline`**, whose one action is the email link itself.
- **Imagery note still says "software: mostly product UI, at most 3 real photos (usually one customer story)"** for a law firm. The niche text in the imagery plan is the SaaS one.
- **Imagery went from "trimmed because the brand reads quiet" to 7 photos**, the most on the page in either round, because the story recipe now asks for a 4-photo grid. For a serious, quiet law brief, 4 photos of "the work itself" mostly means stock desks and bookshelves until the firm sends its own; a photo-free chapter end would suit the brief better.
- **Phone hero rule "at most 3 lines" at 12vw** can't hold for a two-clause headline; the engine has no check that the h1 copy fits its own phone size.
- **The niche "must include" still says "named lawyers/advisors with credentials and photos"** (now attached to the team section); the team recipe itself says initials when there are no photos. Unchanged from round one.
- Fixed by the engine since round one: the two grid rules now agree; the "small image between words" emphasis is gone; `film-grain-static` is no longer picked for a law firm; the case-study photo count now matches `sticky-media-swap`; the FAQ question is no longer flagged by the audit.

## Audit (round five)
`node tastekit-mcp/dist/cli.js audit qanoon/index.html --fonts "Host Grotesk,Sentient,Geist Mono"`: no findings (0 errors, 0 warnings, 0 notes).

QA with Playwright (local server, port 8802, stopped after): no sideways scroll at 320, 375 and 1440, with and without reduced motion; no console errors, page errors or failed requests. Footer: the headline link takes focus and Enter goes to #book; the phone button is 335×48 at 375; the email row is 44px. Cases and footer checked by element screenshots at 1440 and 375 (the Sample tags were stretching full-width in the flex column at first; fixed with `align-self: flex-start`). Drawer, profile sheet, FAQ, archive and booking were not touched.

## Audit (round three)
`node tastekit-mcp/dist/cli.js audit qanoon/index.html --fonts "Host Grotesk,Sentient,Geist Mono"` (with or without `--direction swiss-editorial`): no findings (0 errors, 0 warnings, 0 notes).

QA with Playwright (local server, port 8802): no sideways scroll at 320, 375 and 1440, with and without reduced motion; no console errors, page errors or failed requests. Each letter has its Sample tag and `data-replace`; the phone footer button is 48×335 at 375 and hidden at 1440; the footer placeholder fits 320. Letters, notes and footer checked by element screenshots at 1440 and 375. Drawer, profile sheet, FAQ, archive and booking were not touched this round.

## Audit (round two)
`node tastekit-mcp/dist/cli.js audit qanoon/index.html --fonts "Host Grotesk,Sentient,Geist Mono" --direction swiss-editorial`: no findings (0 errors, 0 warnings, 0 notes).

QA with Playwright: no sideways scroll at 320, 375 and 1440 (scrollWidth = clientWidth); no console or page errors; every tap target at 375 is at least 44px tall; drawer (Enter opens, focus inside, Esc closes, focus back), partner profile sheet, FAQ aria-expanded, archive chips and search, and booking ("Pick a time first", invalid field focus, confirmation) all still work; reduced motion: no `motion-ok` class, footer underline has no transition. Footer checked at 320, 375, 768 and 1440 by element screenshots (full-page shots over 16,384px come out blank in Chromium).

## Photos (Unsplash hot-linked, each checked HTTP 200 and by eye; one Commons photo saved locally)
| Where | ID | Shows |
|---|---|---|
| 04 Cases, case 1 (inheritance) | `photo-1450101499163-c8848c66ca85` | Hand signing a document with a pen |
| 04 Cases, case 2 (property, round five) | `photo-1560518883-ce09059eeffa` | A small model house on a wooden table, a set of keys beside it |
| 04 Cases, case 3 (corporate, round five) | `photo-1618044733300-9472054094ee` | A printed line chart lying on pages of financial tables |
| 06 Notes, large tile (new) | `photo-1423592707957-3b212afa6733` | Bound books stacked on a desk, an open notebook and a pen |
| 06 Notes, small tile (new) | `photo-1554224155-6726b3ff858f` | Hands sorting printed forms, a phone calculator and a pen (the forms are unreadable at this size and in mono) |
| 06 Notes, small tile (new) | `photo-1507842217343-583bb7270b66` | Floor-to-ceiling shelves of old bound volumes |
| 06 Notes, wide tile (round three) | Wikimedia Commons `File:Islamabad_Pano_Margalla_Hills.jpg`, Affan Ashraf Ali, CC BY-SA 4.0, saved locally as `islamabad-from-margalla-hills.jpg` (1280×435) | Islamabad at sunrise from the Margalla Hills, wooded slopes in front, the city flat to the horizon under low cloud |

Removed in round five: case photos `photo-1517048676732-d65bc937f952` (meeting table) and `photo-1497215728101-856f4ea42174` (bright office), stock interiors. Removed in round three: the meeting-room photo `photo-1462826303086-329426d1aef5` (a stock interior labelled as the firm's F-7 meeting room). Removed in round two: the footer band photo `photo-1441974231531-c6227db76b6e` (forest path). Rejected while picking: gavels and Lady Justice statues (gavels aren't used in Pakistani courts and both read as stock), a columned courthouse and a domed government building (would misrepresent a place). Every image figure has `data-replace`; all are below the fold and lazy-loaded.

---

# Round one notes (kept for history)

Superseded in round two: everything below about the `visit-quote-band` footer (photo band, quote, dark columns, booking button as the big contact item), `film-grain-static`, the hero h1 size and the single Notes photo. The cautions (no phone, advertising rules, placeholder enrolments) still apply as written.

## Round one: old vs new engine (b54f3ec)

| | Old engine | New engine (b54f3ec) |
|---|---|---|
| Niche | Law firms, consultancies, accountants & finance advisors | same; it now adds two **cautions**: no phone in the brief, and lawyer advertising rules (Pakistan bar councils) |
| Direction | Swiss Editorial (runner-up Monochrome Ink) | same |
| Palette primary | #2F6050, secondary #78472A | #256056, secondary #724C1E (neutral tint #6A887A unchanged; accent = ink) |
| Fonts | Host Grotesk + Sentient + Geist Mono | same |
| Motion level | subtle | subtle |
| Motion patterns | link-underline-draw, sticky-media-swap, **scroll-progress-bar**, header-hide-on-scroll | link-underline-draw, sticky-media-swap, header-hide-on-scroll, **film-grain-static** |
| Footer | `quiet-clock-locations` | `visit-quote-band` |
| Proof wireframe | US charity badges | registration / regulator / rating / membership |
| CTA wireframe | "[GIVE NOW]" | "[ Book a call ]" |

Unchanged picks:
- nav `ruled-classic`, hero `diagram-flow-line`, proof `proof-accreditation-badges`
- features `service-index-rows`, process `step-table`, team `partner-profiles`
- case study `problem-solution-result`, testimonials `newspaper-columns`, story `story-chaptered-report`
- gallery `archive-table`, faq `numbered-index`, cta `cta-repeated-single-button`, contact `slot-picker`
- background `tonal-wash`, signature `row-hover-shift`

## What was used
- Direction: Swiss Editorial, light, motion "subtle".
- Fonts: Host Grotesk 400 (display), Sentient 400/500 (body, from Fontshare as the spec gives it) and Geist Mono (labels).
- Palette: the new spec's token block, pasted as is. --primary #256056 is only the highlight: focus rings, lit hero nodes and case tags. Buttons use the ink.
- Section order: the spec's order, with numbered chapters 01 to 09 and labels in the left columns:
  - nav, hero, proof
  - 01 practice, 02 how it works, 03 partners, 04 cases, 05 letters, 06 notes, 07 matters, 08 questions
  - the repeated CTA, 09 book a call, footer
- Footer `visit-quote-band`:
  - A band of a black and white forest photo with a dark wash and one partner quote (24px, under 30 words) that fades in once.
  - The near-black footer: wordmark and line on the left. On the right, the largest item is "Book a free 30-minute call", since there is no phone or email.
  - Four columns between two hairlines: About, Open hours (a `<dl>`), Address (linked to Maps) and On this page.
  - Then the disclaimer and a bottom row with copyright, Made with TasteKit and Privacy.
- Motion:
  - `link-underline-draw`.
  - `sticky-media-swap`: the case photos swap.
  - `header-hide-on-scroll`.
  - `film-grain-static`: a fixed overlay, see deviation 3.
  - `row-hover-shift` on the practice rows.
  - The hero flow line runs a few times and lights the nodes in order.
  - Reduced motion: no `motion-ok` class, the nodes start lit, swaps are instant, the header snaps and the quote shows at once.
- Background: `tonal-wash`, static, now on a fixed page layer (see bugs fixed).

## Engine cautions, applied
- **No phone number:** there is still no phone, tel: link or email anywhere. Contact is the booking calendar. The footer's big contact slot is the booking button, with "A partner calls you at the time you pick" and a [REPLACE] comment asking the firm for a number and email. The hero step that read "by form or phone" now reads "through the booking form".
- **Advertising rules:**
  - Cases and client letters are labelled "Sample … for the firm to clear under the Bar Council rules before use. Past results do not guarantee future outcomes."
  - The footer keeps "General information, not legal advice. Past results do not guarantee future outcomes." and adds a line saying advocates' advertising is governed by the Bar Councils' canons of professional conduct.
- **Placeholders:** enrolment numbers stay 0000 (Bar Council, IHC Bar, Supreme Court and FBR NTN), are not links, and have a line above them saying so. Partners are shown as initials. The office address is "Office 0, Block 0, F-7 Markaz" with [REPLACE].

## Bugs fixed in this rebuild
- **The tonal wash repeated every viewport height.** It was painted directly on `<body>`, and the propagated canvas background tiled, which left a visible seam about 900px down. It now sits on a fixed `body::before` layer, as the recipe's `.bg--page > .bg-art { position: fixed }` implies. Engine feedback: the recipe's sample (`<section class="bg bg-tonal-wash">`) shows only section use. Add the page-level form to the code block.

