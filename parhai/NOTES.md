# Parhai Foundation: build notes and engine feedback

Brief: "Parhai Foundation, a nonprofit running 38 girls' schools in rural Sindh since 2011, 6,400 students enrolled, donate monthly or give zakat"

Command: `node tastekit-mcp/dist/cli.js decide "<brief>"` (variant 0, used as is; engine main b54f3ec, output is deterministic). Rebuilt from scratch on the new engine answer; the old page's form, drawer, orbit and marquee code were reused where the new spec still calls for them.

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
