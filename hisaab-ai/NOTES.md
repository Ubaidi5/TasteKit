# Hisaab AI: build notes and engine feedback (rebuild on the fixed engine)

Brief: "Hisaab AI, an AI bookkeeping app for Pakistani freelancers, reads bank SMS and invoices, files your tax summary, free trial then Rs 1,500 a month, bold and futuristic"

Command: `node tastekit-mcp/dist/cli.js decide "<brief>"`, variant 0 (branch `feature/showcase-sites`, with the niche fixes). The first build (Swiss Editorial, law/accounting niche) was thrown away; `fonts/` (Basteleur) was deleted because the new spec doesn't use it.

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
