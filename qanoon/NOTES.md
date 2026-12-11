# qanoon: build notes and engine feedback

Brief: "Qanoon & Co, a law firm in Islamabad for family, property and corporate law, four partners, free first consultation, book a call"
Command: `node tastekit-mcp/dist/cli.js decide "<brief>"` (variant 0, engine built from main b54f3ec). Full answer: `tastekit-spec.md`.
Rebuilt on the new engine from the first build. The section stack is the same as before except the footer. The new spec changed the palette, the footer, one motion pattern, and the cautions for having no phone number and for lawyer advertising. Everything else was kept and re-checked.

## Old vs new engine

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

## Deviations (and why)
1. **Grid: labels in columns 1 to 3, content from column 4.** The new page composition says "12-col, text cols 3-10; copy in cols 3-8". The direction's layout rules say "section labels in columns 1-3, content starts at column 4". These two rules conflict. I kept the direction's rule, which the first build was tuned to; the prose is still capped at about 34em, so it reads like cols 4 to 9.
2. **The footer contact slot is the booking button, not "phone and email in large type".** The brief has neither, and the engine's own caution says never to invent them.
3. **Film grain at opacity .05, not the measured .12.** The recipe's own "Don't use for" says to avoid it over small text, and this page is mostly 15 to 17px serif text in a law niche. Opacity is the recipe's named knob. Engine feedback: the engine picked a pattern whose own rule warns against this niche ("clinical/tech/fintech"-adjacent, a lot of small text).
4. **Footer "Follow us" became "On this page".** The brief gives no social accounts, and inventing handles would mislead. The bottom row has Privacy (linked to the booking form's privacy note) but no Terms, because there is no terms page.
5. **Images: 5, not 3.**
   - The cases need one photo per case for `sticky-media-swap` (3).
   - Notes has 1.
   - The footer recipe requires a photo band that the imagery plan doesn't budget for (1).
   - That is 5 in total, which is still inside the 1 to 5 budget. All are black and white (`t-mono`), with hard rectangles.
6. **Carried over from the first build, still true on the new engine:**
   - The hero flow line runs under the headline, not through it.
   - The hero h1 is weight 400, not the recipe's 500, as the direction rule says.
   - The step labels read "Step 1…".
   - Because the header hides on scroll, the CTA is repeated and there is a phone dock.
   - The findings are unequal and the P/S/R lines are set as rows.
   - "Small image between words" emphasis is not used; it would read as playful for a law firm.
   - The "Read story" links go to the booking section.

## Bugs fixed in this rebuild
- **The tonal wash repeated every viewport height.** It was painted directly on `<body>`, and the propagated canvas background tiled, which left a visible seam about 900px down. It now sits on a fixed `body::before` layer, as the recipe's `.bg--page > .bg-art { position: fixed }` implies. Engine feedback: the recipe's sample (`<section class="bg bg-tonal-wash">`) shows only section use. Add the page-level form to the code block.

## Remaining engine issues
- **Two grid rules on one page.** The page-composition grid ("text cols 3-10") and the direction layout ("labels 1-3, content from col 4") disagree.
- **`film-grain-static` is picked for a law firm** although its own "Don't use for" warns against small text.
- **`visit-quote-band` assumes a phone, an email and social accounts.** Its main feature is "phone and email at 22–24px as the biggest text in the footer". The engine knows there is no phone (it prints the caution) but still picks a footer built around one. Its photo band is also missing from the imagery plan, which says "No photos in … cta, contact-booking" and budgets only case and story photos.
- **The imagery count (2 case photos) doesn't match the `sticky-media-swap` pick**, which needs one photo per case.
- **Emphasis "small image between words"** is still offered to a serious, calm law brief.
- **The niche "must include" still says "named lawyers/advisors with credentials and photos"** and attaches it to the archive table. The team recipe itself says initials when there are no photos.
- **Audit note:** an FAQ question ("Is the first consultation really free?") is flagged as a rhetorical question headline. It is a real FAQ entry with the answer directly under it.

## Audit
`node tastekit-mcp/dist/cli.js audit qanoon/index.html --fonts "Host Grotesk,Sentient,Geist Mono" --direction swiss-editorial` gives 0 errors, 0 warnings and 1 note (the FAQ question above).

QA, with Playwright:
- No horizontal scroll at 375 or 1440, and no JS errors.
- Drawer: it opens, focus moves inside, Esc closes it and focus returns to Menu.
- The profile sheet opens on the right partner.
- Booking with no time selected says "Pick a time first".
- Reduced motion: no motion-ok class and the quote is fully visible.
- The footer was checked by its own element screenshot, because full-page shots over 16,384px come out blank in Chromium.
- Checks from the first build (archive chips and search, accordion aria-expanded, 44px targets) were kept intact; the markup and JS for those sections are unchanged.

## Photos (Unsplash, hot-linked, each checked HTTP 200 and by eye)
| Where | ID | Shows |
|---|---|---|
| 04 Cases, case 1 (inheritance) | `photo-1450101499163-c8848c66ca85` | Hand signing a document with a pen |
| 04 Cases, case 2 (property) | `photo-1517048676732-d65bc937f952` | People at a wooden meeting table, hands and notes |
| 04 Cases, case 3 (corporate) | `photo-1497215728101-856f4ea42174` | Bright office with plants and a laptop on a long table |
| 06 Notes | `photo-1462826303086-329426d1aef5` | Empty conference room with a long table and a glass wall |
| Footer quote band (new) | `photo-1441974231531-c6227db76b6e` | Tall trees in a forest, a path in soft light (stands in for the Margalla Hills) |

Every image figure has `data-replace`. The case photos appear twice: once in the sticky desktop column and once inline for phones. The footer band image is decorative (`alt=""`), with the quote as the content. All images are below the fold and lazy-loaded.
