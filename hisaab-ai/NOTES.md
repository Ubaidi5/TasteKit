# Hisaab AI: build notes and engine feedback

Brief: "Hisaab AI, an AI bookkeeping app for Pakistani freelancers, reads bank SMS and invoices, files your tax summary, free trial then Rs 1,500 a month, bold and futuristic"

Command: `node tastekit-mcp/dist/cli.js decide "<brief>"`, variant 0, engine round five (main 217c3bf). Full answer: `tastekit-spec.md`.
Round five was a targeted refresh. Every pick is the same as rounds two and three (Dev Noir; Imbue / Supreme / Geist Mono; primary #68D895, secondary #6AC0B5; `mega-products`, `theatre-isometric-object`, `changelog-on-homepage`, `visual-band-captions` in `stacked-sticky-sections`, `drifting-rows`, `one-price`, `pricing-objections`, `statement-glow-panel`; `silk-folds`; the same six motion recipes). The answer changed in seven lines; those are what changed on the site.

## Round five changes

| What changed in the spec | What changed on the site |
|---|---|
| **Accent budget** now names the steps: everything except the main action's button uses ink or a primary step **far from the accent (100–200 or 800–900)**, never a near step | Moved every 500/600/700 use off the near steps. Hero: the ledger card's "+ Rs 142,500" and "Added to ledger" primary-700 → primary-800 (on the white card); the "Ready to file" badge's ring primary-600 → primary-200 at 35%. Footer: the top glow primary-700 → primary-800, the panel's bottom glow primary-600 → primary-800, its border primary-700 → primary-800, the accent bar primary-500 → primary-200 (its glow primary-800), the two curved lines primary-500 at 55% → primary-200 at 30%. The silk-folds colours (the background recipe's own `--bg-c2: primary-700`) and the button's inner shading stay as they are: they are the background and the accent button itself, not stand-ins for the accent. |
| Hero **Assets**: "the product's own object, drawn: its real UI on an SVG or CSS 3D shape in the palette (not a studio photo)"; imagery row `saas product own object drawn` | Nothing to change: the hero object was already the drawn isometric phone with the app's ledger on its screen. Round-three deviation 1 and engine issue 2 are resolved by the engine. |
| Imagery: "built on 1 of these: plan for all of them, or give a whole row its own fallback; never half a row" | Satisfied: the one hero image is the drawn object. |
| Changelog **Sample content**: "the brief names no releases: write four dated sample rows, each with a visible 'Sample' label and `data-replace`" | Each of the four releases now carries a "Sample" pill under its version pill (date, version and Sample on one line on phones) and `data-replace="changelog: a real release from the last three months (…)"`. The closing note now says why: "the brief names no releases, so each row waits for a real one from the last three months". Round-three engine issue 4 is resolved. |
| Footer **For this brief**: no email, so wherever the footer shows it, `[REPLACE] hello@your-domain` as plain text with `data-replace`, not a `mailto:` link; "own channels" are the ones the brief names or nothing | The Get-in-touch email `hello@hisaab.example` (a mailto link) is now plain text `[REPLACE] hello@your-domain` with `data-replace`; the page has no `mailto:` links left. No social icons were ever shown, and the brief names no channels, so the brand column stays without them. |
| Footer links / phone plan: "four round outline social icons" → "own channels" | Nothing to change (see above). |
| Components: "Primary button (the main action) is the accent, its one job under the Accent budget" (was "inverse of the background, white on black") | Nothing to change: round three already put the accent on the main buttons only. Round-three engine issue 1 is resolved by the engine. |
| Imagery intro: "trimmed because the direction's look is quiet" (was "the brand reads quiet") | Nothing to change. Round-three engine issue 5 is resolved (the reason now names the direction, which is quiet, not the "bold" brand). |
| Round-five general rules checked against this page | Scores: the page shows no rating or score anywhere (the hero family's "a rating" is not drawn). No "Since 19xx" or sepia. No stats section, so nothing doubles the hero. Sections with links: only the features stack sticks, and its panels hold no links (the changelog's head is sticky, not the section). Footer icons: none. |

## Deviations (round five)
1. **The "+" amounts in the demo ledger, the "added to ledger" log lines and the tax summary's "Ready to file" status are primary-200**, inside the new "100–200 or 800–900" range: still readable as positive money on the dark page without reusing the button's green (was round-three deviation 2; now inside the rule's letter).
2. **Changelog rows link to the part of this page that shows the feature**, not to a full release note: there are no note pages for a demo product. "View all releases" goes to a `.example` URL.
3. **No "link to the full wall" in the testimonials head and chips don't link to original posts**: there is no wall page and the quotes are samples. Chips are focusable so keyboard users can stop the drift.
4. **Silk-folds scrim on phones stays at the top** (the background recipe moves it to the bottom), because on phones the copy is first and the object sits below it.
5. **Carried over and still true:** Imbue uppercase at -0.01em for the h1 (only Imbue 500 is loaded); pricing price doesn't animate and sits on `--surface`; FAQ is the recipe's static pairs; footer close is a statement, not a question; features don't stick under 768px; the rail scroll-spy is an addition; no phone number (the brief gives none); the sign-in URL stays a placeholder (`app.hisaab.example`).

## Remaining engine issues (round five)
1. **`statement-glow-panel` still asks for an accent glow, accent bar and accent hot spots**, and now the accent budget moves all of them to 100–200 / 800–900. On a dark page a primary-800 glow is barely visible, so the recipe's signature look mostly goes; the recipe could name its glow in those steps itself.
2. **`changelog-on-homepage` is still picked for a brief with no releases.** The new Sample-content line makes it honest, but its own "leave it out when there are fewer than four" now competes with "write four sample rows"; for a pre-launch app the section is four labelled samples.
3. **`drifting-rows` (a volume-is-the-proof wall) is still picked with no quotes**; all twelve chips are labelled samples.
4. **Copy rules vs recipe example copy** (`one-price` "Rs 6,900 a year.", the two-line question in `statement-glow-panel`) and the FAQ summary describing `<button aria-expanded>` accordions while `pricing-objections` is static pairs are unchanged.
- Fixed by the engine since round three: the inverse-button line vs the accent's one job, the hero image budget asking for a studio photo of a phone app, "a primary shade" standing in for the accent with no steps named, the changelog without a Sample-content line, and "the brand reads quiet".

## Checks (round five)
- Audit (`--fonts "Imbue,Supreme,Geist Mono"`): no findings (0 errors, 0 warnings, 0 notes). The first pass flagged `accent-word-headline` because the Sample pill sat inside each release's h3; it moved beside the version pill.
- Playwright: no sideways scroll at 320, 375, 768, 1024 and 1440, with and without reduced motion; no console or page errors. Four changelog rows carry the Sample pill and `data-replace`; no `mailto:` links on the page; the phone footer email is plain text in a 44px row.

---

# Round three notes (kept for history)

Superseded in round five: deviation 1 (drawn object vs a studio-photo budget), engine issues 1–5 (fixed by the engine), and the footer's `hello@hisaab.example` mailto link.

## Round three changes

| What changed in the spec | What changed on the site |
|---|---|
| New: **"Accent budget (one job) beats the recipes"**: the accent does one job, the main action's button; every other accent the Hero and Footer name (units, rings, links, underlines, glows) uses ink or a primary shade | The accent now fills the main buttons: nav "Start free", menu and pricing buttons, the start-trial submit, and the hero and closing "Start 14 days free" (accent fill with --accent-text, a soft inner light instead of an outer glow). Everything else that used the accent moved off it: the hero badge is now primary-800 with paper text; + amounts, "added to ledger" log lines and the "Ready to file" status use primary-200; the band's travelling dot, the pricing ticks, the footer hot spots and contact icons are ink; the footer glow, bar and curved lines use primary-500/600/700. `var(--accent)` now appears only in the two button rules. Round-two deviation 2 (white primary button) and engine issue 3 are resolved. |
| New: **"One surface"**: the hero's layer 1 (paper with a faint square grid) gives way to the `silk-folds` background, never a second texture or grid over it | Removed the faint square grid that sat behind the isometric phone. The silk is the hero's only surface. Round-two engine issue 2 is resolved. |
| `changelog-on-homepage` now has a full recipe (4–6 releases, newest first; date in mono 13px, version pill, a one-line 17px semibold title, one sentence, a link to its note; head 4 columns left with one line on how often the product ships; list 8 columns right, hairline rows 20px apart; "View all releases" closes the list; phones: date and pill on one line, "View all" a 48px row; leave it out when fewer than four or the newest is older than three months) | Rebuilt the layout on a 12-column grid: head in columns 1–4 (sticky beside the list on desktop) with "Hisaab ships a release every two weeks, because bank SMS formats change without notice"; the four releases in columns 5–12 with 20px row padding and 17px titles; "View all releases →" moved from the head to a 48px ruled row closing the list. Four releases, the newest dated 4 Dec 2026 (one week before today), all 14 days apart, so the recipe's "leave it out" tests pass. Still labelled as sample release notes. Round-two engine issue 5 is resolved. |
| New: **"Sample content"** for testimonials: no quotes in the brief, so write the wall's minimum (10), no count in the head until real ones exist, each one with a visible "Sample" label and `data-replace` | The head lost its count ("12 freelancers on…" → "Freelancers on their first tax season with Hisaab"). Every chip (all 24, including the drifting duplicates) has a "Sample" tag in its top-right corner and `data-replace="testimonials: a real customer quote with name, work and city"`. The wall keeps 12 quotes (above the minimum of 10). The footer link "Freelancer stories" became "Sample quotes". Round-two engine issue 4 is resolved. |
| Typography rules, motion never-do list, copy tells and the reduced-motion lines are shortened to pointers (`typography`, `recipes`, `copy` commands) | Nothing to change: the page already follows them, and every motion recipe's reduced-motion plan is unchanged. |
| Hero block: the one-line description under "Page composition" is now only "Full recipe in the Hero block below" | Nothing to change. |

## Deviations (round three)
1. **The hero's isometric object is still drawn, not photographed.** The imagery plan still counts 1 hero image ("one product render or studio shot on a plain background"); the recipe's own fallback is "flat illustration of the object", and the brief's product is a phone app.
2. **The "+" amounts and "Ready to file" status are primary-200, not ink.** The accent-budget line allows "ink or a primary shade"; a pale primary step keeps positive money readable as positive in a ledger without reusing the button's green. It is the one place the page leans on that allowance.
3. **Changelog rows link to the part of this page that shows the feature**, not to a full release note: there are no note pages for a demo product. "View all releases" goes to a `.example` URL.
4. **No "link to the full wall" in the testimonials head and chips don't link to original posts**: there is no wall page and the quotes are samples with no posts behind them. Chips are focusable so keyboard users can stop the drift.
5. **Silk-folds scrim on phones stays at the top** (the background recipe moves it to the bottom), because on phones the copy is first and the object sits below it.
6. **Carried over and still true:** Imbue uppercase at -0.01em for the h1 (only Imbue 500 is loaded; tracking capped for high-contrast serifs); pricing price doesn't animate and sits on `--surface`; FAQ is the recipe's static pairs; footer close is a statement, not a question; features don't stick under 768px; the rail scroll-spy is an addition.

## Remaining engine issues (round three)
1. **Components still say "Primary button is the inverse of the background (white on black)"** while the new accent-budget line gives the accent exactly one job, "the main action's button". I followed the accent line (it says it beats the recipes); the direction's component line should defer to it, or the budget should pick a different job for directions with an inverse button.
2. **Hero image budget still asks for "one product render or studio shot" for a phone app**, with "mix-blend-multiply on a light stage" while the direction is dark. For SaaS, `theatre-isometric-object` should budget the object as drawn UI (or 0 photos).
3. **"Accent budget" lets "a primary shade" stand in for the accent.** On a one-hue palette a nearby step (primary-400 is almost the accent) would satisfy the letter and break the one-job look. The rule could name the steps (e.g. 700+ or 200−) or say "ink only".
4. **`changelog-on-homepage` says "Only real releases with real dates: leave it out when there are fewer than four"**, but the engine still picks it for a brief that gives no releases at all, and the testimonials get a "Sample content" rule while the changelog does not. Sample release notes are labelled here; the changelog could get the same Sample-content line, or not be picked without releases.
5. **The imagery intro still says "trimmed because the brand reads quiet"** for a "bold and futuristic" brief.
6. **Copy rules vs recipe example copy** (`one-price` "Rs 6,900 a year.", a two-line question in `statement-glow-panel`) and the FAQ summary describing `<button aria-expanded>` accordions while `pricing-objections` is static pairs are unchanged.
- Fixed by the engine since round two: the hero grid layer vs the WebGL background, the three conflicting button rules (partly; see 1), `changelog-on-homepage` without a recipe, and the wall-of-quotes count with no real quotes.

## Checks (round three)
- Audit (`--fonts "Imbue,Supreme,Geist Mono"`): no findings (0 errors, 0 warnings, 0 notes).
- Playwright: no sideways scroll at 320, 375, 768, 1024 and 1440, with and without reduced motion; no console or page errors. The start-trial sheet opens from the hero button and closes on Esc; 24 chips carry the Sample tag and `data-replace`; "View all releases" is a 48px row; phones keep the full-width accent hero button, the date + pill on one line in each release, and the 1 / 12 swipe row.

---

# Round two notes (kept for history)

Superseded in round three: the white primary button (deviation 2), the hero's square-grid layer, the changelog head with "View all" beside it, and the count in the testimonials head.

## Round two changes

| What changed in the spec | What changed on the site |
|---|---|
| Hero `claim-stat-shelf` → `theatre-isometric-object` (split: headline left with a "New" chip; right, an isometric object in greys with two UI cards floating out of it and one brand-colour badge; logo row under a hairline) | Rebuilt the hero. Left: "New · Tax summary for the 2025–26 return" chip (links to the changelog), the h1, one sentence, "Start 14 days free" + a quiet "See how it reads an SMS" link, the price line. Right: a phone lying flat, drawn as an isometric SVG (stacked rounded layers make the extruded body; the screen is the ledger drawn in the face's own coordinates), in neutral greys on a faint square grid that fades out. Two HTML cards float out of it with dashed connectors: the Meezan Bank SMS and the ledger line it became. One badge in the brand green: "Tax summary 2025–26 · Ready to file". The stage is `role="img"` with a one-sentence label; the cards are `aria-hidden`. Cards and badge float up once on load (900ms, staggered); static under reduced motion. Phones: copy first, then the object at a fixed 330px. Logo row: the 21 banks and wallets as words (six shown, three on phones) plus an "All 21" disclosure that opens the full list in place; the menus' "Bank coverage" links open it too. The demo-account stat shelf, its count-up and chart-draw JS are gone. |
| Hero image budget 0 → 1 ("one product render or studio shot on a plain background") | Drawn in SVG/HTML instead of a photo, which is the recipe's own "without the asset: flat illustration of the object" (and the brief's product is an app; there is no render to photograph). See deviation 1. |
| Hero size owner: clamp(2.8rem, 5.5vw, 5rem), phones clamp(2.5rem, 11vw, 3.2rem) | Applied (was 6.5vw/6rem centred). |
| Silk-folds scrim | The hero copy is on the left again, so the background recipe's own 90° scrim (62% on the copy side) replaced the centred radial scrim of round one. Round-one deviation 1 (centred scrim) and engine issue 8 are resolved. |
| Proof `proof-customer-story-links` → `changelog-on-homepage` | New "Fig. 01 · Changelog" section: "Shipped this autumn", four dated releases (date, version pill, title, one line, a link to the section of the page that shows the feature) and "View all releases →" (to a `.example` URL). Labelled as sample release notes. The mega menu's changelog card and the rail's 01 now point here. |
| Signature `scrubbed-statement` dropped (2 signature moments → 1) | Scrubbed statement section, its CSS and JS removed. Round-one engine issue 3 (two pinned moments) is gone with it. |
| Testimonials `logo-tabs-panel` → `drifting-rows` | Twelve short quote chips (28px initials avatar, name and role, 15px quote, 340px wide) in two full-bleed rows drifting in opposite directions (40s and 55s loops, each row its chips twice with the copy `aria-hidden`), fading at both ends. Paused on hover and focus-within, plus a visible Pause/Play button (`aria-pressed`, WCAG 2.2.2). Head: "12 freelancers on their first tax season with Hisaab", the accent only on the count. Reduced motion: rows stand still and scroll sideways, no Pause button. Phones: one scroll-snap row of 84% chips at 17px with ← 1 / 12 → (44px buttons). The four tab panels and tab JS are gone. |
| "This brief adds: a Book button" removed | Nothing to change: there never was one. Round-one deviation 4 and engine issue 6 resolved. |
| Footer: "Social links only for accounts the client names" | Already none. |
| Weights loaded, text-on-shade, size-owner lines; type-scale line removed | Checked: page loads Imbue 500, Supreme 400/500, Geist Mono 400/500. The badge (primary-300) carries --neutral-950 text, as the text-on-shade rule says for 50–500. |

## Deviations (round two)
1. **The hero's isometric object is drawn, not photographed.** The imagery plan counts 1 hero image ("product render or studio shot"); the recipe's own fallback is "flat illustration of the object", and the brief's product is a phone app. The phone is an SVG built from the page's neutral shades; its screen is the app's ledger.
2. **Primary button stays white (the direction's "inverse of the background"), not "accent primary".** The colour system gives the accent one job (positive data: + amounts, ticks, "Ready to file"), and the recipe's own colour line wants the scene monochrome with one brand-colour object (the badge). A green button would be a second green object.
3. **No "link to the full wall" in the testimonials head.** There is no wall page; all twelve quotes are already in the two rows (6 + 6), and phones get the count and buttons instead.
4. **Chips don't link to original posts** (the phone plan's "chips link to the original posts"): the quotes are samples with no posts behind them. Chips are focusable (`tabindex="0"`) so keyboard users can stop the drift by focusing one, as the recipe asks.
5. **Silk-folds scrim on phones stays at the top** (the background recipe moves it to the bottom), because on phones the copy is first and the object sits below it. Carried over from round one.
6. **Carried over and still true:** Imbue uppercase at -0.01em for the h1 (only Imbue 500 is loaded and the type rules cap tracking on high-contrast serifs); pricing price doesn't animate and sits on `--surface`; FAQ is the recipe's static pairs; footer close is a statement, not a question; features don't stick under 768px; the rail scroll-spy is an addition.

## Remaining engine issues (round two)
1. **Hero image budget asks for "one product render or studio shot" for a phone app.** For SaaS, `theatre-isometric-object` should budget the object as drawn UI/illustration (or 0 photos), not a studio photo; it also says "mix-blend-mode: multiply on a light stage" while the direction is dark.
2. **The hero's layers say "paper with a faint square grid", while the spec gives the hero the WebGL `silk-folds` background.** Two backgrounds for one section; the hero recipe could defer its layer 1 to the background pick.
3. **"Accent primary" in the hero vs. "Accent with one job" in the colour system vs. the direction's white primary button.** Three rules about the same button.
4. **`drifting-rows` "Needs: real quotes with names"** and the testimonials rules want a real count in the head; a pre-launch brief has neither, and the engine picks a volume-is-the-proof wall (10–24 quotes) anyway. A single sample quote would be more honest for a new app; here all twelve are labelled samples.
5. **`changelog-on-homepage` has no full recipe** (only a one-line pattern in the layout catalog: no layers, type, phone plan or "don't use when"), unlike every other section pick.
6. **The imagery intro still says "trimmed because the brand reads quiet"** for a "bold and futuristic" brief.
7. **Copy rules vs. recipe example copy** (round-one issue 4) and the FAQ summary describing accordions while `pricing-objections` is static pairs (round-one issue 5) are unchanged.
- Fixed by the engine since round one: the stat shelf with no real numbers, story links/logo tabs for a B2C product, two pinned moments, the stray Book button, the centred-hero/left-scrim mismatch; the audit's glass-overuse note no longer appears.

## Checks (round two)
- Audit (`--fonts "Imbue,Supreme,Geist Mono"`): no findings (0 errors, 0 warnings, 0 notes).
- No horizontal scroll at 320, 375, 768, 1024 or 1440; no console or page errors.
- Mega menu (Enter opens, Esc closes, focus returns), phone menu dialog (Esc closes, focus back to Menu), start-trial dialog, "All 21" disclosure (`aria-expanded`, 22 rows), Pause/Play (both rows `paused`), phone ← / → (1 / 12 → 3 / 12, prev disabled at 1) all checked with Playwright.
- Reduced motion: no drift (rows scroll sideways), no Pause button, hero cards static, silk draws one still frame.
- Tap targets at 375: the 36px "Start free" keeps its 44px `::before` hit area; the changelog links are 44px. Desktop footer links are 40px tall (unchanged from round one).

---

# Round one notes (kept for history)

Superseded in round two: everything below about the `claim-stat-shelf` hero (demo-account shelf, centred scrim), the scrubbed statement, the bank list as the proof section (it now sits in the hero's logo row), and the `logo-tabs-panel` testimonials.

## What the engine picked
- Niche SaaS · goal "Start a free trial" · motion expressive · direction **Dev Noir** (runner-up Bento Showcase).
- Fonts: Imbue 500 (display, uppercase h1) + Supreme (body) + Geist Mono (labels, logs).
- Palette: primary #68D895 (green), secondary #6AC0B5 (teal), neutral tint #6B8496; dark theme, "accent with one job".
- Grid: 200px sticky rail + fluid content. Motif: figure labels (Fig. 01–07, one series).
- Sections and recipes: nav `mega-products` → hero `claim-stat-shelf` → proof `proof-customer-story-links` + `scrubbed-statement` → features `visual-band-captions` carried by `stacked-sticky-sections` → testimonials `logo-tabs-panel` → pricing `one-price` → FAQ `pricing-objections` → footer `statement-glow-panel`.
- Background: `silk-folds` (WebGL, hero only), built with the recipe's runtime verbatim. It starts near the screen, pauses off screen and in a hidden tab, runs at 30/24 fps at half resolution, and draws one still frame under reduced motion or Save-Data. The CSS gradient poster stays underneath.
- Motion: scrubbed statement (proof), stacked sticky panels (features), dropdown-slide-fade (mega panels), drawer-sheet (phone menu, start-trial sheet on phones), press-feedback (all buttons), view-transition morph (ledger line → detail dialog), typewriter-terminal (the SMS typing in the feature band). Hero numbers ease up once from 80%, and the charts draw in.

## How the brief's facts were used
- Hero shelf: the four cards are a **demo account's dashboard**, labelled "Demo account · sample figures": income received, alerts read, expenses logged, tax set aside. They are product UI, not usage claims. No user counts or other traction numbers are invented anywhere.
- Price: "14 days free, then Rs 1,500 a month" sits beside the hero button, in the rail, in the pricing h2, in the FAQ and in the closing band. The trial length (14 days) is a placeholder, because the brief only says "free trial".
- The 21 banks and wallets are plain text under "Works with SMS from 21 banks and wallets", with a no-partnership line. No logos are used.
- The product is shown as HTML/CSS screens: SMS → ledger line → tax summary (animated band), an SMS thread beside the parse log, a clickable demo ledger, and a tax summary screen. There are no photos (the spec's image budget is 0).

## Deviations from the spec, and why
1. **Hero:** the recipe asks for a "white page in a rounded frame" with a warm glow. Here the living background (silk-folds) is the glow, and the recipe's left-side scrim became a centred radial scrim (70% at the centre), because the hero copy is centred. On phones the scrim is the recipe's bottom scrim, shifted to cover the top where the copy sits. The headline is set in Imbue 500 uppercase at -0.01em, not "neo-grotesk 400 at -0.035em", because the spec loads only Imbue 500 and the typography rules cap tracking on high-contrast serifs at -0.01em.
2. **Proof:** `proof-customer-story-links` wants 8 customer names linking to case studies. A new app has neither, so the grid holds the 21 supported banks and wallets as plain text, not links. That is the brief's real proof.
3. **Testimonials:** `logo-tabs-panel` says "Don't use when the customers are individuals". Freelancers are individuals, so the tabs carry people's names, the portrait slot is an initials monogram, and "Read the story" was dropped because there are no stories. All four voices are marked as samples.
4. **Nav:** the spec says "This brief adds: a Book button". The brief asks for no booking or demo, and the component rules allow one primary button per view, so it was left out. "Docs" became "Help", which goes to the FAQ, because there are no docs.
5. **Pricing:** the price doesn't count up from 80%. An animated price briefly shows a wrong price (Rs 1,200), which is misleading on a pricing block. The recipe's "brand-colour page" was replaced by `--surface`, because the colour system says no accent-tinted section backgrounds and keeps the accent to 1–3%. The recipe's example head "Rs 6,900 a year." got its full stop removed, because the audit flags it as a short fragment.
6. **FAQ:** the spec's summary says each question is a `<button aria-expanded>`, but the recipe itself says static Q/A pairs, always open, no motion. I followed the recipe: a `<dl>` inside the pricing section, plus FAQPage JSON-LD. The head "Before you pick a plan"-style label was flagged by the audit as an insider phrase, so it reads "Trial, billing and privacy questions".
7. **Footer:** the recipe asks for a two-line *question*. The audit flags rhetorical-question heads, so the close is a statement instead: "Tax season, handled / for Rs 1,500 a month". The social icons were dropped because there are no real accounts to link. The phone number was dropped because the brief has none (the spec's caution). Get in touch shows email, support hours and city, all placeholders.
8. **Accent job:** the accent's one job is confirmed or positive data (plus amounts, ▲ changes, ticks, "added to ledger", "Ready to file"). Primary buttons follow the direction's "inverse of the background" rule (white on black), so they don't use the accent. The footer's glow, bar and hot spots use the accent as the recipe asks, which breaks the one-job rule; it's decorative.
9. **Features on phones:** stacked-sticky says it works on phones, but the features phone rules say nothing pins below 768px, so the panels stack normally under 768px.
10. **Rail:** the scroll-spy is my addition (aria-current plus a bar). It is hidden below 1024px.

## Engine issues still open
1. **`claim-stat-shelf` picked with no real numbers.** The recipe's own "Don't use when: No real numbers (never invent stats)" applies to every pre-launch SaaS brief. The fallback used here (demo-account figures marked as samples) could be what the recipe says to do when there are no stats.
2. **`logo-tabs-panel` and `proof-customer-story-links` were picked for a B2C product sold to individuals.** Both need company customers. The engine doesn't check a recipe's "Don't use when" against the brief's audience (freelancers).
3. **Two pinned moments on one page.** `scrubbed-statement` says "Don't use for a page that already pins another section", and `stacked-sticky-sections` is assigned on the same page. I kept both, because the stack uses sticky rather than pinning, and the page still scrolls naturally.
4. **The spec's copy rules contradict the recipes' example copy.** `one-price` ("Rs 6,900 a year."), `pricing-objections` ("Before you pick a plan") and `statement-glow-panel` (a two-line question) each prescribe copy that the audit's copy-shape lint flags as an AI tell. The first build tripped 4 tells this way.
5. **The FAQ summary inside `decide` doesn't match the `pricing-objections` recipe:** it describes accordion buttons, while the recipe has static open pairs with no motion.
6. **"This brief adds: a Book button"** appears for a brief with no booking request.
7. **The hero headline spec conflicts with the type system:** neo-grotesk 400 at -0.035em, while the display face is a condensed didone loaded only at 500, with a -0.01em cap for high-contrast serifs.
8. **The silk-folds scrim assumes left-aligned copy** (90° gradient), but the hero it is paired with is centred. The background recipe could offer a centred scrim variant when the hero composition is "centered".
9. **The `glass-overuse` note (6×) counts the `-webkit-` prefixes and the reduced-transparency fallbacks.** The real uses are the sticky bar and the hero shelf (which the hero recipe asks for).

## Placeholders ([REPLACE])
Trial length, payment methods, support hours, email (`.example` domain), the sign-in URL (`app.hisaab.example`), all demo-account and ledger figures, the NTN (`0000000-0`), the four testimonials, the tax-summary figures, and the changelog item. Each is marked with `[REPLACE]` in an HTML comment, or labelled as a sample on the page.

## Checks
- Audit (`--fonts "Imbue,Supreme,Geist Mono"`): 0 errors, 0 warnings, 1 note (glass-overuse, see issue 9).
- No horizontal scroll at 320, 375, 768, 1024 or 1440. No console errors.
- Tap targets are 44px or more. The 36px nav "Start free" has a 44px hit area through `::before`.
- Mega menus open on click, Enter and Space, and close on Esc (focus returns) and on an outside click.
- The phone menu is a modal `<dialog>`: focus is trapped, Esc closes it, focus returns to Menu, and scrolling is locked.
- Tabs work with the arrow keys, Home and End. The ledger detail closes on Esc and returns focus to its row. The start-trial form validates inline and shows a demo success state ("nothing was sent").
- Reduced motion: the silk draws one still frame, the scrub statement is fully lit and unpinned, the panels don't stick, the band shows its final state with no Pause button, and the numbers show their final values.
