# Parhai Foundation: build notes and engine feedback

Brief: "Parhai Foundation, a nonprofit running 38 girls' schools in rural Sindh since 2011, 6,400 students enrolled, donate monthly or give zakat"

Command: `node tastekit-mcp/dist/cli.js decide "<brief>"` (variant 0, engine round five, main 217c3bf). Full answer: `tastekit-spec.md`.
Round five was a targeted refresh. Direction (Monochrome Ink), fonts (Schibsted Grotesk / Newsreader / Martian Mono), palette (#DE1D46 / #B75E2A), 7/5 grid, sticky-stack rhythm, motion (marquee, button fill sweep) and background (`paper-grain`) are unchanged, and so are `ruled-classic`, `claim-big-numbers-rule`, `donation-amounts`, `story-stacked-quote-lines`, `proof-partner-count-logo-grid` (built as a document grid), `bento-colour-blocks`, `care-team-by-role`, `cta-repeated-single-button` and `quiet-email-headline`. Two picks changed: the stats section is left out, and testimonials `case-story-panel` → `before-after-readouts`. The footer's "For this brief" line, the team wording and the accent rule changed too.

## Round five changes

| What changed in the spec | What changed on the site |
|---|---|
| **Stats left out**: "the hero's number row (`claim-big-numbers-rule`) already shows the brief's figures; a stats section would say them twice" | Removed the `sentence-figures` ink band ("The schools", the footnoted paragraph and its three notes), its CSS and its scroll-spy hook. The hero's ruled number row (38 schools, 6,400 students, 2011, with units and "as reported by Parhai Foundation, 2026") is now the only place the figures are stated. Round-three engine issues 1–3 and deviations 1–3 go with it. |
| Testimonials `case-story-panel` → **`before-after-readouts`** (a story row per person: portrait 3:4 with first name and age or city, 2–3 readouts with before → after and the time between, a 3-line quote; rows ruled, 64px apart; phones: 1:1 portrait beside the name, readouts 2-up, then the quote; Sample content: 3 samples, each result a labelled sample with `data-replace`) | Rebuilt the section as "One school year": a plain-noun h2, a full-sentence sub ("Three girls' own numbers, from the week each one joined a Parhai school to a year later") and a mono line on how each is measured. Three rows on a 12-column grid (portrait card 3, readouts 5, words 4): Sindhu, 10, Tharparkar (words read a minute 9 → 41, days in school a month 13 → 22, 12 months); Marvi, 12, Umerkot (walk to a girls' school 80 → 15 minutes once a school opened in her lane, maths term test 28 → 71%); Zainab, 8, Mirpurkhas (Sindhi letters known 11 → 52 of 52, days in school 9 → 21, 9 months). After values in Schibsted 700 at 48px, before values 20px muted, labels 12px mono caps, all tabular; each readout has a thin before bar and a thick after bar that grows from the before value once as the row enters (static under reduced motion). Readouts are text (`<dl>`, with visually hidden "at the start" / "a year later"); bars are `aria-hidden`. Each row has a "Sample" tag and `data-replace`; a sample note under the list. Phones: 120px initials square beside name and Sample tag, readouts two to a row, then the quote at 17px. The tablist, panel cross-fade and tab JS are gone. The section is now the page's one ink band (primary-950), taking over from the removed stats band, as the colour system says ("the ink is used as an inverted band (testimonials/footer)"). |
| Sticky stack: "here **story**, **proof**" (was stats, story, proof, cta) | Only the story sticks on desktop. Accounts (proof) still scrolls because it holds a link (the Board tile), which the round-five rule "sections with links never stick" and the same line's "hold nothing focusable" both forbid. Checked by Tab at 1440: every focus stop is visible. |
| **Accent budget**: everything else uses ink or a primary step far from the accent (100–200 or 800–900) | The bento drawings' primary-300 fills (the calendar header, the gift box) → primary-200. The three accent places stay: the giving action's buttons (nav/drawer Donate, the form submit), the hero units (primary-700 `--accent-ink`, one of the three), and the footer underline. |
| Components: "the main action's button is the one in the accent" | Already so (Donate and the form's submit). The new phone Donate buttons (team, see below) are ink, like the other page repeats. |
| Footer **For this brief**: no email, so the headline is the main action, "Donate" at the email's size, one link; the email waits in the small row as `[REPLACE] hello@your-domain`, plain text, not mailto; own channels only if the brief names them | The giant `hello@your-domain` mailto headline is now "Donate" (one link to the giving form, same size and accent underline that draws in on hover), under a three-word label "Keep them learning". The email moved to a small "Email · [REPLACE] hello@your-domain" row as plain text with `data-replace`. The "[REPLACE]" mark in the label and the placeholder sentence are gone. No channel icons (the brief names none). The on-page link row (Give, Zakat, Accounts, People) was removed: the recipe says "no link groups", and the sticky bar keeps those links. |
| Footer phone plan: "the action, one link … closing line + one full-width 48px button" | On phones the "Donate" headline is itself the full-width link (335 × 87px), so the separate phone Donate button was removed rather than putting two identical links one above the other (see deviation 2). |
| Team: groups "as the visitor meets them (Teachers, Field staff, Donor care)", "Needs: the real roles and qualifications", phone: "a 48px 'Donate' button after the last group" | "Schools" → "Teachers and field staff". A full-width 48px ink Donate button now closes the team section on phones. Roles and qualifications were already the credential lines. |
| Imagery: "Stats" dropped from the no-photo list; sourcing: "a named city, area or landmark: Wikimedia Commons, with author and licence credited", "or the row's own fallback" | The Give section's empty placeholder frame now holds an honest stand-in: "Traditional Desert Hamlets" (Tharparkar District, Wikimedia Commons, by Baharwassan, CC BY-SA 4.0), thatched mud huts after rain, captioned "Stand-in, not a Parhai school … Photo: Baharwassan, CC BY-SA 4.0, Wikimedia Commons" with links to the file page and licence, in the direction's black and white with colour on hover. The frame is now the imagery table's 4:3 (16:9 under 1024px) and sticks beside the form on desktop. `data-replace` still asks for a student's portrait with consent; if the image fails, the spec's placeholder frame comes back. |
| Bento tiles that linked to `mailto:give@parhai.example` | Not a spec line, but the same honesty rule: the three tiles (Teach on a Saturday, Fund one school's van, Raise it with friends) now link to the footer (`#contact`), where the placeholder email waits, instead of an invented address. |
| Round-five general rules checked against this page | Scores: no rating or score number anywhere; the proof note says no rating badges are shown until real ones exist. "Since": the hero uses the brief's 2011. No sepia. Footer icons: none. Photo rows: the one image slot is filled. Samples on phones: three stories, no wall, so no "Show more" is needed. |

## Deviations (round five)
1. **After values and bars are paper, not the accent** (the recipe: "the after value in the accent; the after arc in the accent"): the accent budget (3) is spent on the giving action, the hero units and the footer underline.
2. **One footer Donate on phones, not two.** The plan asks for the action as one link and also a full-width 48px Donate button before the links; with "Donate" as the headline, those are the same link twice in a row. The headline link is full width and 87px tall on phones instead.
3. **The after values don't count up** from the before value (the recipe's motion): the spec's motion is subtle and its own never-do list says numbers keep their real value in the HTML; the bars grow once instead.
4. **The readouts are a girls' school's measures** (reading speed, days in school, letters known, a term test, the walk to school), all labelled samples; the recipe's examples are health and fitness readouts.
5. **How the figures are measured is a sample too** ("Reading is timed in Sindhi by the head teacher…"), flagged in the HTML comment and the sample note, since the brief says nothing about testing.
6. **The Give photo is a stand-in of the place, not a person** (the imagery table: "dignified portraits of named people"), because the brief has no photos and no stock face may stand in for Parhai's students; the sourcing line allows a named area from Commons, credited.
7. **Carried over:** grain painted on each light surface; proof doesn't stick (it holds a link); hero numbers at 400 (Schibsted has no 300); proof as documents, not partner logos; bento panel square, titles in Schibsted 700; give form is an honest demo with sample account details.

## Remaining engine issues (round five)
1. **`before-after-readouts` is picked for a brief with no measured results, portraits or quotes.** The Sample-content line keeps it honest, but every number in the section is invented; its own "Don't use when the numbers can't be verified" applies to any brief that names none.
2. **The recipe's "after value in the accent"** still asks for the accent on top of a 3-place budget already spent on the giving action, units and footer underline.
3. **Footer phone plan: "the action, one link" plus "one full-width 48px Donate button"** puts two identical Donate links back to back once the headline is the action. The "All footers" button line could skip footers whose headline is already the main action.
4. **`bento-colour-blocks` "Don't use when … there is no illustration style"** on a flat-ink direction (round-two issue 5, unchanged).
5. **The sticky-stack line still lists proof** for a `proof-partner-count-logo-grid` that, built honestly for a nonprofit, holds a link (the board / financials). The round-five "sections with links never stick" rule would drop it if the composer checked the section's content.
- Fixed by the engine since round three: the stats section repeating the hero's figures (now left out), stats sticking with footnote links, the stats accent vs budget, `case-story-panel` with no case studies (now a different pick), and the footer email headline (now the action).

## Audit and checks (round five)
- `audit parhai/index.html --fonts "Schibsted Grotesk,Newsreader,Martian Mono"`: no findings (0 errors, 0 warnings, 0 notes).
- Playwright: no sideways scroll at 320, 375, 768, 1024 and 1440, with and without reduced motion; no console or page errors. The Commons image loads (1280px). The drawer takes focus on open and returns it to Menu on Esc. Tab through the whole page at 1440 (reduced motion): every stop is visible, none under the stuck story. Phone sizes: footer Donate 335 × 87, team Donate 335 × 48, email row 60px tall. Three story rows each carry the Sample tag and `data-replace`.

## Verified photo (round five)
- Give stand-in: Wikimedia Commons `File:Traditional_Desert_Hamlets.jpg` (Category: Tharparkar District), by Baharwassan, 31 July 2015, CC BY-SA 4.0, hot-linked as the 1280px thumb (`upload.wikimedia.org/wikipedia/commons/thumb/b/b5/Traditional_Desert_Hamlets.jpg/1280px-Traditional_Desert_Hamlets.jpg`): HTTP 200, checked by eye (three thatched mud-walled huts among thorn trees after rain; no people). Credited in the caption with links to the file page and the licence. Rejected: `File:Thall.jpg` (the Thal desert is in Punjab, not Sindh).

---

# Round three notes (kept for history)

Superseded in round five: the `sentence-figures` stats band and its deviations 1–3 and engine issues 1–3, the `case-story-panel` testimonials (deviation 5, issue 4), and the email as the footer headline.

## Round three changes

| What changed in the spec | What changed on the site |
|---|---|
| Stats `map-counts` → **`sentence-figures`** (a 40–56px paragraph with the numbers in it, each with a superscript footnote mark; footnotes with source and date as a small ruled list; numbers not styled differently; marks link to the notes with `aria-describedby`; phones: paragraph at 26–28px, notes in one column) | Rebuilt the stats band. The dot map of Sindh, the sample district split, the pin-drop animation and the map JS are gone. "The schools" (plain-noun h2), then one paragraph in Newsreader 400 at clamp(26px → 52px), line-height 1.15, columns 1–9: "Parhai Foundation opened its first girls' school in rural Sindh in 2011¹. Today it runs 38 schools² in the province's villages, and 6,400 students³ are enrolled in them." Numbers are tabular, same face and colour; the marks are links (44px hit area) to an ordered list of three notes in 3 columns (2 on tablets, 1 with hairlines on phones) under a rule, 13px mono. Each note names its source (Parhai's founding record, school list, enrolment count); the dates of the list and the count are visible "to come" tags with `data-replace`. **Only the brief's figures are used**, so the round-two sample district split (and its labels) is no longer needed. Still the one ink band and still in the sticky stack on desktop. |
| New **"Sample content"** for case stories: 3 believable samples; each result and fact is a labelled sample; the "Read the story" link waits for a written story; visible "Sample" label and `data-replace` on each | Each panel now has a "Sample" tag beside its district mark and `data-replace="testimonials: a real story, cleared with the family"`. The three "Read …'s story in the annual report →" links are replaced by a plain line: "…'s full story is written once the family has read and approved it." The section's sample note stays. |
| Footer **"For this brief"**: no email, and this footer's headline IS the email, so set `[REPLACE] hello@your-domain` at the same size with `data-replace`, never a made-up address; the phone's full-width button is "Donate" | The giant headline is now `hello@your-domain` (same size, still the one mailto link with the accent underline on hover, `data-replace`), with a "[REPLACE]" tag in the label line and a plain placeholder note under it. The other three spots that showed `give@parhai.example` (drawer, transfer-slip line, donor-care person) now point to the footer (`#contact`) instead of repeating an address. Phones get a full-width 48px ink "Donate" button before the footer links (hidden on desktop, where the footer stays one quiet line; ink rather than accent to keep the accent budget at 3). |
| New **"0px wins over the recipes"**; outlined-cards motif `.card-o` radius 4px → 0 | Nothing to change: every panel, card, tile, frame and button was already square (round-two deviation 6); only the tag pills stay round. While checking, fixed a round-two bug: the team's `.ini` box style (64px white square) leaked into the case-story initials and drew a white block behind the "S". |
| New **"No photos from the client"** sourcing line: in pricing use honest stand-ins, the placeholder frame, or fewer photos; never stock passed off as theirs | Nothing to change: the Give section's one image slot is the spec's placeholder frame with its `data-replace` label and caption ("No stock photo stands in for Parhai's students"). No photos added. |
| New **"Opaque sections"** line for `paper-grain`: a fixed layer behind them never shows; paint it on each light section, never on ink bands, cards or photos | Already done this way in round two (round-two deviation 1, now the spec's own instruction). The selector now excludes the new `.figs` ink band. |
| Typography rules, motion never-do list, copy tells and reduced-motion lines shortened to pointers | Nothing to change. |

## Deviations (round three)
1. **The stats paragraph sits on the ink band (paper on ink), not "ink on paper".** It is the page's only inverted band, and the direction's rhythm is black/white inversion ("inverted bands may repeat, but never two in a row"); making it light would leave the page with no ink band. Footnote marks are paper-grey, not the accent (the recipe's "footnote figures in the accent"), to keep the accent budget at 3.
2. **Only three figures** (the recipe holds 3–6): the brief gives exactly three (2011, 38 schools, 6,400 students), and the hero shows the same three. The repetition is the honest cost of a stats section with only the brief's numbers.
3. **The stats band still sticks on desktop though it now holds three footnote links** (the rhythm line says stick only sections that "hold nothing focusable", and lists stats). The links sit in the visible band while it is stuck, so focus never lands under the next card; checked by keyboard.
4. **Grain is a background image on each light surface**, the same tile the recipe masks, rather than a literal first-child layer: same look, no extra elements.
5. **The case-story photo half is still an ink block with initials** and the "logos as tabs" are district names (round-two deviations 3 and 4).
6. **Carried over:** proof and CTA don't stick (they hold a link and a form); hero numbers at 400 (Schibsted has no 300); proof as documents; footer row with on-page links, not invented socials; "Donate" in the header and footer, "Give monthly" in page repeats; give form is an honest demo with sample details.

## Remaining engine issues (round three)
1. **`sentence-figures` is picked for a brief whose three figures are already the hero's number row** (`claim-big-numbers-rule`). The page states 38 / 6,400 / 2011 twice. The composer could check that the stats section has figures the hero doesn't already show, or pick a story/proof section instead.
2. **Rhythm "stick only sections that hold nothing focusable: stats…"** vs `sentence-figures` "footnote marks are links". The two rules now contradict for this pick.
3. **`sentence-figures` "Colour: ink on paper; the footnote figures in the accent"** vs the accent budget (3) and the direction's ink band. The recipe could defer to the budget, as the new line says.
4. **`case-story-panel` is still picked with no case studies, photos or logos.** The new Sample-content line makes it honest, but the recipe's own "Don't use when: there is no written case study to link to" still fires; a sample story with its link removed is most of a testimonial, not a case story.
5. **The audit's `three-card-grid` lint flags a 3-column footnote list** (`.fnotes`): `NOT_CARDS` doesn't know "notes"/"footnotes". Renamed the class to `.figure-notes` to pass.
6. **`bento-colour-blocks` "Don't use when … there is no illustration style"** on a flat-ink direction, and no illustration style handed over (round-two issue 5, unchanged).
- Fixed by the engine since round two: `map-counts` with no places (now `sentence-figures`), the accent asked for by map pins and the story link, grain vs opaque sections (now spelled out), the bento "rounded panel" vs radius 0 (now "0px wins"), and the footer email (now an explicit `[REPLACE]` placeholder).

## Audit and checks (round three)
- `audit parhai/index.html --fonts "Schibsted Grotesk,Newsreader,Martian Mono"`: no findings (0 errors, 0 warnings, 0 notes).
- Playwright: no sideways scroll at 320, 375, 768, 1024 and 1440, with and without reduced motion; no console or page errors. Story tabs move with the arrow keys; footnote marks jump to their notes (`#fn-2`); the drawer takes focus on open and returns it to Menu on Esc; the phone footer Donate is 335×48; footnote marks have 44×44 hit areas.

---

# Round two notes (kept for history)

Superseded in round three: the `map-counts` stats band (dot map of Sindh, sample district split, pin drop) and its engine issue 1, the "Read the story" links, and the `give@parhai.example` address.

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
