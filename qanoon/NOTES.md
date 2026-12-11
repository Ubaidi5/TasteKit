# qanoon: build notes and engine feedback

Brief: "Qanoon & Co, a law firm in Islamabad for family, property and corporate law, four partners, free first consultation, book a call"
Command: `node tastekit-mcp/dist/cli.js decide "<brief>"` (variant 0). Full answer: `tastekit-spec.md`.

## What was used
- Direction: Swiss Editorial (runner-up Monochrome Ink). Light theme, motion "subtle".
- Fonts: Host Grotesk 400 (display, Google), Sentient 400/500 (body, Fontshare, as the spec prescribes) and Geist Mono (labels and numerals, Google).
- Palette: the spec tokens as given (depth from close tones). --primary #2F6050 is used only as the highlight (lit hero nodes, scroll progress bar, case tags). The accent is the ink, so buttons are near-black. Radius 0 everywhere; the pill shape is used only for the archive filter chips.
- Grid and rhythm: a 12-column grid with numbered chapters. Each section has a "0N Label" in the left columns, and the body sits in columns 4 to 12.
- Section order and recipes:
  - nav `ruled-classic`, with a drawer dialog on phones
  - hero `diagram-flow-line`
  - proof `proof-accreditation-badges`, as placeholders
  - 01 practice areas `service-index-rows`, 7 rows
  - 02 how it works `step-table`, an accordion on phones
  - 03 partners `partner-profiles`, with a profile sheet dialog
  - 04 cases `problem-solution-result`, using `sticky-media-swap`
  - 05 letters `newspaper-columns`
  - 06 notes `story-chaptered-report`
  - 07 matters `archive-table`, with filter chips, search and year sort
  - 08 questions `numbered-index`, plus FAQPage JSON-LD
  - `cta-repeated-single-button`: "Book a free 30-minute call", after 01, 03 and 08, in the hero, and on the phone dock
  - 09 book a call `slot-picker`
  - footer `quiet-clock-locations`
- Background: `tonal-wash` (static). There is no living or animated background, as the caller asked.
- Motion: `link-underline-draw`, `sticky-media-swap` (the case photos swap as each case scrolls past), `scroll-progress-bar`, `header-hide-on-scroll` and `row-hover-shift` (the direction signature, on practice rows). In the hero, the dashed line runs a few times and the nodes light up in sequence, then everything stops. Reduced motion: no `motion-ok` class, the nodes start lit, swaps are instant and the header snaps.
- Graphic language: index rules (`tabular-rules`) on the practice rows, the step table, the partner rows, the archive and the FAQ.

## Deviations (and why)
1. **The hero flow line runs under the headline, not through it.** With a centred headline of three lines, the 4 nodes collided with the words at every width. The line now sits under the headline as a row of 4 step nodes, and the "Book a free 30-minute call" button sits at the end of the line, so the line still leads to the action. On phones it turns into a vertical rail, as the recipe's phone plan suggests.
2. **No phone number or email anywhere.** The niche "must include" says "contact / free consultation CTA with phone", and the nav recipe adds a `tel:` link "if the brief has a phone". This brief has none, and inventing one would mislead. Contact is the booking calendar only. The partner rows say "Book a call with Ayesha" and so on, and the form asks for the client's mobile number.
3. **Enrolment badges are placeholders and are not links.** They read "Islamabad Bar Council, Enrolment Nos. 0000 to 0000", "IHC Bar, Membership No. 0000", "Supreme Court, Advocate No. 0000" and "FBR NTN 0000000-0". The recipe says "only real ones, each linking to its rating page". The caller asked for placeholder enrolments, and a line above the badges says so.
4. **Partner portraits are initials.** The archive-table "must include" asks for "named lawyers with credentials and photos". Stock faces presented as real partners would be fake, so the partner rows use initials, plus a line saying so. The archive has a "Led by" column that names the partner on every matter.
5. **Images: 4, not 3.** The spec asks for 2 case photos and 1 story photo, but `sticky-media-swap` needs one photo per case, so 3 cases get 3 photos. Notes gets 1 more, for 4 in total. That is still inside the 1–5 budget. All 4 are black and white, with colour on hover, in hard rectangles.
6. **"Read story" links became links to the booking section.** There are no story pages in a one-file site.
7. **Footer clocks: one office, three overseas cities.** `quiet-clock-locations` assumes several offices, but the firm has one. Islamabad is the live main clock. Dubai, London and Toronto are labelled "for clients calling from abroad", which matches the "clients living abroad" practice row and the case and letter copy.
8. **The hero h1 is weight 400, not the recipe's 500.** The direction says "display weight 400, never bold". The second line uses whole-line muted ink as its emphasis, as the type system says.
9. **Step-table labels read "Step 1..5"** in mono, instead of bare numerals. The 01..09 section labels already use bare numerals.
10. **`header-hide-on-scroll` against "main action always reachable".** The header hides on scroll down, which also hides its button. To make up for it, the same CTA is repeated in the page, a phone dock appears once you are past the hero, and the header comes back on any upward scroll.
11. **Findings in Notes are 1.5fr / 1fr / 1fr, not three equal columns**, so the audit's three-card-grid warning does not apply. The Problem/Solution/Result list in each case is set as label-and-text rows rather than three columns, because three columns were too narrow in the 7/12 text column.
12. **"Emphasis: small image between words" was not used.** In a law firm's headlines, inline photos would read as playful. Emphasis stays line-level, as the direction prefers.

## Weak picks / engine bugs worth fixing
- **`proof-accreditation-badges` again shows US charity badges** in its wireframe (Candid, Charity Navigator, BBB, Charity Watch), and "[GIVE NOW]" in the `cta-repeated-single-button` wireframe. Both are nonprofit-shaped and leaked into a law-firm spec.
- **Testimonials, case results and public "past results" may be restricted for advocates** under Pakistan Bar Council rules on advertising. The engine picked two testimonial-heavy recipes (`newspaper-columns` and `problem-solution-result`) for law without any caveat. The page labels both as samples, puts a [REPLACE] comment in the code and adds a "past results do not guarantee" line. A niche-level caveat in the engine would help.
- **The niche "must include" assumes a phone number exists**, and the nav recipe adds `tel:`. Neither has a no-phone path.
- **`quiet-clock-locations` is a weak fit for a single-office firm.**
- **Archive-table "must include named lawyers with photos"** belongs to the team section, not the gallery.
- **Audit false positives.** `.times` (booking time slots) and `.psr` (a definition list) counted as "three-card-grid" columns. The NOT_CARDS regex knows `calendar|month`, but not `slot|time|times`. The disclaimer "General information, not legal advice" is flagged as a ', not X' antithesis.

## Audit
`node tastekit-mcp/dist/cli.js audit qanoon/index.html --fonts "Host Grotesk,Sentient,Geist Mono" --direction swiss-editorial` gives 0 errors, 0 warnings and 1 note.
- The first run gave 2 warnings, which were fixed:
  - copy-shape: "Booked.", a mirrored-pair letter title, ", not a clerk" and a question headline. All were rewritten.
  - three-card-grid: the findings were made unequal, the P/S/R list became rows and the phone time slots use auto-fill.
- The remaining note covers the disclaimer and an FAQ question, which are kept on purpose.

QA, scripted with Playwright:
- No horizontal scroll at 375 or 1440. A screen-reader-only legend picked up `width:100%` and widened the page to 2166px; this was found and fixed.
- All tap targets are at least 44px at 375. The header "Book a call" button was 40px and was fixed.
- Drawer: opens from the keyboard with focus moved inside, Esc closes it, focus returns to Menu, aria-expanded is synced and scroll lock is released.
- Profile sheet: opens with the right partner, Esc closes it and focus returns.
- FAQ buttons toggle aria-expanded.
- Archive: the Family chip leaves 5 rows, and searching "khula" leaves 1.
- Booking: submitting with no time gives "Pick a time first". Invalid name and phone focus the first bad field with aria-invalid set. A valid booking shows the confirmation with focus moved to it. Sundays and 25 Dec are disabled.
- Reduced motion: static.
- No JS errors.

## Photos (Unsplash, hot-linked, each checked HTTP 200 and by eye)
| Where | ID | Shows |
|---|---|---|
| 04 Cases, case 1 (inheritance) | `photo-1450101499163-c8848c66ca85` | Hand signing a document with a pen |
| 04 Cases, case 2 (property) | `photo-1517048676732-d65bc937f952` | People at a wooden meeting table, hands and notes |
| 04 Cases, case 3 (corporate) | `photo-1497215728101-856f4ea42174` | Bright office with plants and a laptop on a long table |
| 06 Notes | `photo-1462826303086-329426d1aef5` | Empty conference room with a long table and a glass wall |

Every image figure has `data-replace`. Every `<img>` (7 tags: the 3 case photos appear twice, once in the sticky desktop column and once inline for phones) has alt text, width and height, and `loading="lazy"`; all of them are below the fold.
