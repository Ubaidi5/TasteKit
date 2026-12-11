# Parhai Foundation: build notes and engine feedback

Brief: "Parhai Foundation, a nonprofit running 38 girls' schools in rural Sindh since 2011, 6,400 students enrolled, donate monthly or give zakat"

Command: `node tastekit-mcp/dist/cli.js decide "<brief>"` (variant 0, engine round two, main ceaa9d2). Full answer: `tastekit-spec.md`.
Round two was a targeted refresh. Direction (Monochrome Ink), fonts, palette, nav, hero, marquee, giving form, story, proof, team, CTA and footer recipes are unchanged and were kept as built in round one (below).

## Round two changes

| What changed in the spec | What changed on the site |
|---|---|
| Testimonials `avatar-orbit` → `case-story-panel` (one wide panel per story: photo half, logo, the result as headline, three facts, quote, link; logos above switch stories) | Orbit, rings, quote card, tab row and their JS removed. New "Stories from the schools": a tablist of three districts (Tharparkar, Mirpurkhas, Umerkot; arrow keys, Home/End; the panel cross-fades in 250ms, instant under reduced motion) over a 12-column panel: left half an ink block with the person's initials, right half the district mark, the result as an h3 ("Sindhu finished Class 10 at a Parhai school and is now training as a nurse in Hyderabad"), three facts (mono labels over values), the quote with name, and "Read Sindhu's story in the annual report →". Phones: tabs as a 44px swipe row, the ink block at 16:10, facts stacked. The repeated "Give monthly" stays under it. Three people from round one's six (former student, head teacher, parent) carry the stories; all marked as samples. |
| Stats `where-it-goes` (dropped in round one: no audited split) → `map-counts` | New ink band after Give: "38 girls' schools in rural Sindh" (total at 96px), "6,400 students enrolled, the first school opened in 2011", then the places as rows in two short columns, and a dot map of Sindh on the right with one pin per district. The map is drawn from the geoBoundaries ADM1 outline of Sindh (gbOpen, PAK ADM1) as a 13px dot matrix in one SVG path (13 KB); district pins sit at the real district headquarters' coordinates; Karachi is a small square for orientation only. **Only 38, 6,400 and 2011 are Parhai's figures.** The split by district (Mirpurkhas 9, Tharparkar 8, Umerkot 7, Sanghar 5, Badin 4, Tando Allahyar 3, Thatta 2 = 38) is a sample, labelled with a visible "Sample split by district" tag, in the list's aria-label, in the map's label and in the source line. Pins drop in once, 60ms apart; static under reduced motion. Phones: total, then the map cropped to 4:3 around the pins (labels off; the list carries them), then the rows (48px). |
| Features `proof-bars` (built as `service-index-rows` in round one) → `bento-colour-blocks` | "Get involved" is now one bordered panel of six tiles in four tints of the palette (primary-50/100, secondary-100/200, neutral-200), a two-size masonry (three columns of 3+2 row units), no two neighbours the same colour. Each tile is one link: bold title, one line, a mono call to action, and a line drawing in one style (2.5px ink stroke, flat palette fills: a calendar on the 1st, a zakat jar, a slate, a gift, a school van) breaking the tile's bottom-right edge; the "Read the accounts first" tile holds a small document chip instead. Drawings settle from 4° and .96 as each tile enters; static under reduced motion. Phones: one column, tiles 220px+. |
| Background `tonal-wash` → `paper-grain` | Tonal wash removed. The recipe's grain (ink at 8%, 7% on phones, 180px fractal-noise tile, static) is on every light surface. See deviation 1 for how. |
| Rhythm: "Stick only stats, story, proof, cta; desktop only; none under reduced motion" | Sticky stack generalised to `[data-stack]`: the stats band and the story stick on desktop when they fit the screen (the stats band's padding was tightened to 787px so it does at 1440×900), and the next section slides over each. Proof and CTA hold links and a form, so they scroll normally (see deviation 2). Off below 1024px and under reduced motion (checked). |
| Fonts: Schibsted Grotesk now 600/700 | Google Fonts link now loads 400/600/700 (+ italics 600/700); 700 is used for the new tile titles, story headlines and the map total. |
| Size owners: "footer → quiet-email-headline sizes its own brand block (no giant footer repeat)"; type-scale line and "repeat the giant size as a footer wordmark" removed | Nothing to change: the hero h1 already used the hero recipe's size and the footer email is the one giant moment. Round-one deviation on the h1 size and engine issue 4 are resolved by the engine. |
| Accent budget (3 places) beats the recipes | Kept to 3: the giving action (nav Donate + form submit), the hero units, the footer underline. The case-story link (recipe: accent) and the map pins (recipe: accent) are ink/paper instead. |
| Footer: "No email in the brief: use the client's real address; never invent one" | `give@parhai.example` (reserved `.example` domain) now has a visible "Placeholder address" tag under it and a [REPLACE] comment. |
| Imagery 2 → 1 (story photo dropped) | Nothing to change: round one never put a photo in the story. The Give photo frame is the one image slot (still a placeholder: no stock photo stands in for Parhai's students). |

## Deviations (round two)
1. **Paper grain is painted on each light surface, not on one fixed `.bg-art` layer.** Every section here is opaque (the sticky stack needs that), so a fixed layer behind them would never show. The same 180px noise tile, with the ink colour and the 8%/7% baked into its colour matrix, is a background image on `body`, each light `.sec`, the marquee and the footer. Same look, still static and under 1 KB; kept off the ink band, the cards and the photo frame.
2. **Proof and CTA don't stick**, although the rhythm line lists them: Accounts holds a link (Board) and the close holds the newsletter form, and the same line says "hold nothing focusable".
3. **Case stories have no photo half.** The recipe needs "photos of the customer where it happened", the imagery plan says "No photos in: testimonials", and the brief has no photos of Parhai's girls. The photo half is an ink block with the person's initials and a line saying a portrait comes with consent.
4. **"Logos as tabs" are district names**: a nonprofit's beneficiaries have no logos. "Read the story" links to the annual report entry in Accounts, because there is no story page.
5. **Map pins aren't links and the place rows have no link** (the phone plan's "rows, each a link to its place"): there are no school pages.
6. **The bento panel and tiles keep the direction's 0px radius** (recipe: "one big rounded panel"), and titles are in Schibsted Grotesk 700, the spec's display face, not a rounded face.
7. **The Give placeholder frame keeps its dot texture**, which the paper-grain recipe says not to stack with grain. It is the spec's own placeholder CSS, shown only until a real photo is given.
8. **Carried over from round one, still true:** hero numbers at weight 400 (Schibsted has no 300); proof as documents, not partner logos; footer row with on-page links, not invented socials; "Donate" in the header, "Give monthly" in page repeats; give form is an honest demo with sample account details.

## Remaining engine issues (round two)
1. **`map-counts` picked when the brief gives a total and no places.** "Needs: every place with its count; none to give, drop the section." The brief has 38 schools in "rural Sindh" and nothing per place, so the section can only be built with a sample split (done here, labelled) or a map with no counts. Same class of bug as round one's `where-it-goes` and `annotated-growth`.
2. **`case-story-panel` picked with no case studies, results, photos or logos.** Its own "Don't use when: there is no written case study to link to" fires on this brief; it also contradicts the imagery plan (no photos in testimonials). Round one's `avatar-orbit` (no faces) had the same problem.
3. **The `map-counts` recipe wants "pins in the accent"** and `case-story-panel` "the link in the accent", while the spec's own accent budget (3) says the budget beats the recipes. The new budget line helps; the recipes could stop asking.
4. **Sticky-stack list includes proof and cta**, which here hold a link and a form; the composition picker should check focusables per section, as its own rule says.
5. **`bento-colour-blocks` "Don't use when: the brand is quiet … or there is no illustration style"** vs a Monochrome Ink direction ("flat ink and paper"); it works here only because the drawings were made in the direction's ink-line style. The engine doesn't hand over an illustration style for it.
6. **`paper-grain` code assumes transparent sections** (one fixed layer behind the page); with the same spec's sticky stack (opaque sections), it can't show. The recipe could offer the per-surface form.
7. **Bento "rounded panel" vs direction radius 0** (same class as round one's motif radius issue).
- Fixed by the engine since round one: hero h1 vs type-system size, the giant footer wordmark vs the email headline, `tonal-wash` "wrong for" this direction, the accent budget (now spelled out), the story photo vs "no card, no avatar", and the `short-heads` note no longer appears.

## Audit (round two)
`audit parhai/index.html --fonts "Schibsted Grotesk,Newsreader,Martian Mono"`: no findings (0 errors, 0 warnings, 0 notes).

QA with Playwright: no sideways scroll at 320, 375, 768, 1024, 1440; no console or page errors; desktop has no tap target under 44px; phone has only the header Donate (drawn 40px, 46px hit area, as in round one). Story tabs work with arrow keys and End; the drawer opens with focus inside and closes on Esc with focus back on Menu; the map's place rows add up to 38; phones get the 4:3 map crop; reduced motion: no pin drop, no drawing settle, nothing sticks. Sticky stack checked by a mid-scroll screenshot (story sliding over the stuck stats band).

## Sources
- Sindh outline: geoBoundaries gbOpen, Pakistan ADM1 (`geoBoundaries-PAK-ADM1.geojson`, downloaded via the geoBoundaries API), projected equirectangular at Sindh's mid latitude and sampled into a dot matrix. Pins at district headquarters: Mirpur Khas 25.53N 69.01E, Mithi (Tharparkar) 24.74N 69.80E, Umerkot 25.36N 69.74E, Sanghar 26.05N 68.95E, Badin 24.66N 68.84E, Tando Allahyar 25.46N 68.72E, Thatta 24.75N 67.92E; Karachi 24.86N 67.01E for orientation.
- No photos were added (the one image slot is still the placeholder frame).

---

# Round one notes (kept for history)

Superseded in round two: everything below about `avatar-orbit`, `where-it-goes` (dropped), `service-index-rows` for features, `tonal-wash`, the story as the only sticky card, and engine issues 4, 8 and 9.

## What the new engine picked
- Niche: nonprofit. Goal: donate. Vibe: bold, urgent, confident. Motion: subtle.
- Direction: Monochrome Ink (runner-up Newsprint). Fonts: Schibsted Grotesk 600 + Newsreader, Martian Mono for labels.
- Palette: primary #DE1D46 (red), secondary #B75E2A, neutral tint #898065. Colour system: accent + ink of the same hue family (the ink band is primary-950, a deep maroon).
- Sections: ruled-classic nav, claim-big-numbers-rule hero, avatar-orbit testimonials, donation-amounts, where-it-goes stats, stacked-quote-lines story, count + logo-grid proof, proof-bars features, care-team-by-role, cta-repeated-single-button, quiet-email-headline footer.
- Grid 7/5 asymmetry, rhythm "sticky stack". Motion: marquee-css, button-fill-sweep, direction signature marquee. Background: tonal-wash, page-wide, static. No motion story (motion: subtle).

## Old vs new engine

| | Old engine | New engine (b54f3ec) |
|---|---|---|
| Niche | nonprofit | nonprofit (same) |
| Direction | Monochrome Ink | Monochrome Ink (same), runner-up Newsprint |
| Palette primary | #2F6050 (green, shared with Hisaab AI and bachat) | #DE1D46 (red); secondary #B75E2A |
| Motion level | subtle | subtle (same) |
| Stats | annotated-growth (dropped: no 4 dated points) | where-it-goes (dropped: no audited split) |
| Features | sticky-copy-photos (built without photos) | proof-bars, built as the engine's listed alternative service-index-rows (see deviations) |
| Footer | statement-inline-photos (dark) | quiet-email-headline (light, the email is the largest type) |
| CTA | none | cta-repeated-single-button (new section) |
| Testimonials, pricing, story, proof, team, nav, hero, background | same recipes | same recipes |
| Composition | sticky stack (skipped) | sticky stack (applied once: the story card sticks and Accounts slides over it, desktop only) |

## Page as built (order and recipes)
1. Nav: `ruled-classic`. Wordmark, five links, red Donate button kept in the phone bar next to Menu; drawer is a dialog (focus trap, Esc, focus returned, page inert, 280ms in / 180ms out).
2. Hero: `claim-big-numbers-rule`. h1 "Parhai Foundation" at the recipe's size, the mission sentence, "Give monthly" beside it, a 2px rule, then the brief's three figures (38 schools, 6,400 students, 2011) with superscript units in the accent ink and a source line. Static numbers (no count-up).
3. Marquee: `marquee-css` (the direction's signature), pause button, pauses off screen, wraps as text under reduced motion.
4. Testimonials: `avatar-orbit` on the ink band. Six initials, quote card, pause control; on phones a 48px tab row picks the quote and the orbit is inert decoration. Repeated "Give monthly" at the end of the band.
5. Give: `donation-amounts`. Hanging "Give monthly" (the spec's emphasis device), placeholder photo frame 7 cols, giving panel 5 cols.
6. Story: `story-stacked-quote-lines`, the one sticky-stack card.
7. Proof: count + 6-cell grid (`proof-partner-count-logo-grid`), documents instead of logos.
8. Features: `service-index-rows` ("Get involved": give monthly, zakat, teach on a Saturday, fundraise, partner); rows invert on hover.
9. Team: `care-team-by-role` on a primary-50 band.
10. CTA: `cta-repeated-single-button` ("Give monthly" in the hero, after Voices, here) + newsletter signup (the niche's must-have).
11. Footer: `quiet-email-headline`. give@parhai.example at 8.6vw (breaks at the @ on phones), accent underline draws on hover, mono bottom row with placeholders and the "Made with TasteKit" links.

## Deviations from the spec, and why
- **Stats `where-it-goes`: dropped.** It needs an audited split of spending; the brief has none and the recipe says "none to give, drop the section". The caller's rule is figures only from the brief, so no invented percentages. The giving panel points to the yearly audited accounts instead.
- **Features `proof-bars` → `service-index-rows`.** Proof-bars needs real sourced percentages ("invented percentages are worse than none"), and its section must carry "ways to get involved", which has no numbers at all. I used the first alternative the features catalog lists for this spec; it fits the direction's "hover on rows inverts the whole row".
- **Hero h1 is the brand name at the hero recipe's size** (clamp(3rem, 7vw, 6.5rem)), not the Type system's 16vw giant wordmark. The two blocks disagree; the hero recipe says it sets the hero h1 size. The page's one giant moment is the footer email, which the footer recipe asks to be the largest type on the page.
- **Number weight:** the recipe wants a light 300 grotesk; Schibsted Grotesk starts at 400, so the numbers are 400 and the Google Fonts link adds 400 to the spec's 600-only link.
- **Accent places:** kept to the giving action (nav Donate + form submit), the hero units (in --accent-ink for 4.5:1 on paper) and the footer underline. The orbit's active avatar is ringed in paper, not the accent, to stay within "accent in max 3 places".
- **Proof:** documents (report, audited accounts, zakat policy, registration, NTN, board) instead of partner logos and rating badges; there are no real partners and the spec itself forbids US ratings for a non-US cause. PDFs are "to attach", registration/NTN numbers are tagged placeholders.
- **Photos:** placeholder frame for the Give photo (spec's own placeholder CSS, `data-replace` label). No story photo: the story recipe says "no card, no avatar", and a placeholder there would only add noise.
- **Footer socials:** the brief has no social accounts, so the small row holds on-page links (Give, Zakat, Accounts, People) instead of invented handles.
- **Phone number:** none in the brief, so per the new caution the old WhatsApp placeholder is gone; donor care is the email. The only number left is the JazzCash sample inside the "Sample details" panel.
- **Radii:** 0 everywhere (direction); the outlined-cards motif's 4px radius is not used. The motif's pill tags are used for "placeholder" and "Sample details".
- **Sticky stack:** applied only to the story section (no focusable content, fits one screen, desktop, motion allowed). Tall sections (the form, the orbit) can't stick without hiding their bottoms.
- **CTA label:** in-page repeats all say "Give monthly"; the header keeps "Donate" because the niche playbook asks for a donate button in the header.

## Kept from the old build (lessons)
- Donation form stays an honest demo: no card fields, no processing. It builds a reference code and reveals bank transfer / JazzCash details stamped "Sample details · do not send money", fake IBANs `PK00 SAMP …` (separate zakat account), `0300 0000000 (sample)`. Amounts are a radio group; errors inline with `aria-invalid`; amount meanings labelled illustrative.
- Only the brief's figures are stated as fact (38, 6,400, 2011). People, quotes, credentials, registration and NTN are marked samples/placeholders on the page.
- Repo photo `photo-1509062522246-3755977927d7` (captioned "Girls in a classroom" elsewhere) is a Western classroom with a male teacher: not used. No stock photo stands in for Parhai students.
- Orbit: initials not faces, pause control, stops on hover/focus, pauses off screen, static under reduced motion, inert on phones.
- Fixed this time: 6,400 + its unit overflowed a half column at 375px (now its own row); footer email sized to fit at 320px; wordmark subtitle hidden under 360px so the bar fits.

## Audit
`audit parhai/index.html --fonts "Schibsted Grotesk,Newsreader,Martian Mono"`: 0 errors, 0 warnings, 1 note (short-heads, a spec conflict, below). First run flagged `three-card-grid` from the hero stats row (`.nums`, 3 columns) and the document grid at tablet width (3 columns); both are lint false positives, fixed by naming them for what they are (`.stats-row`, `.logo-grid`).

## Checks
No horizontal scroll at 320, 375, 768 or 1440. Tap targets 44px+ (the phone Donate is drawn 40px with a 46px hit area). Drawer, form, voice tabs tested with Playwright; reduced motion stops the marquee, the rings and the sticky stack.

## Remaining engine issues
1. **Stats pick still ignores the brief's data.** where-it-goes needs an audited split; the brief has none. The previous run picked annotated-growth (needs 4 dated points) for the same reason. The engine should not pick a chart recipe whose "Needs" the brief can't meet.
2. **Features pick needs invented numbers.** proof-bars ("invented percentages are worse than none") was assigned the niche must-have "ways to get involved", which has no numbers by nature.
3. **avatar-orbit still picked with no faces.** Its "Don't use when: fewer than 8 real faces" fires on every brief without portraits.
4. **Type system vs hero recipe size.** Type system: hero h1 = giant wordmark at clamp(4.5rem, 16vw, 17rem); hero recipe: h1 at clamp(3rem, 7vw, 6.5rem). Also the footer recipe wants the email as the largest type, while the type system says repeat the giant size only as a footer wordmark.
5. **Type system vs copy lint.** "Section heads = 1–3 words, a plain noun" still triggers the `short-heads` note; testimonials and pricing recipes also ask for full-sentence heads.
6. **Weight conflicts.** Direction attitude "Headlines 900", tokens/link 600 only, hero recipe "light 300" numbers (Schibsted has no 300).
7. **Accent budget vs recipes.** Layout says the accent appears in max 3 places, but nav button, hero units, donate button, orbit ring, row arrows and footer underline all ask for it.
8. **Imagery plan vs recipes.** Imagery puts a photo in the story; the story recipe says no card, no avatar. Imagery says "no photos in testimonials" while avatar-orbit needs portraits.
9. **Background "wrong for" the direction.** tonal-wash lists "Wrong for: raw, brutalist and print directions that want flat ink and paper"; Monochrome Ink is exactly that. Kept (it is quiet), but the picker should check it.
10. **Sticky-stack rhythm** with a page of tall sections (form, orbit) can only be applied to short sections; the composition picker should know section heights.
11. **Placeholder frame vs outlined-cards motif radius:** motif CSS uses 4px radius while the direction is 0px.
12. **The lint's NOT_CARDS list** misses common names for stats rows and document grids (e.g. `.nums`, `.docs`), so honest 3-column stats rows raise `three-card-grid`.
