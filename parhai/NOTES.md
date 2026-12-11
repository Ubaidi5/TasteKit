# Parhai Foundation: build notes and engine feedback

Brief: "Parhai Foundation, a nonprofit running 38 girls' schools in rural Sindh since 2011, 6,400 students enrolled, donate monthly or give zakat"

Command: `node tastekit-mcp/dist/cli.js decide "<brief>"` (variant 0, used as is).

## What the engine picked
- Niche: nonprofit. Goal: donate. Vibe: bold, urgent, confident. Motion: subtle.
- Direction: Monochrome Ink (runner-up Newsprint). Fonts: Schibsted Grotesk 600 + Newsreader, with Martian Mono for labels.
- Palette: primary #2F6050, secondary #78472A, neutral tint #6A887A. Colour system: "accent + ink of the same hue family".
- Sections: ruled-classic nav, claim-big-numbers-rule hero, avatar-orbit testimonials, donation-amounts, annotated-growth stats, stacked-quote-lines story, proof count + logo grid, sticky-copy-photos, care-team-by-role, statement-inline-photos footer.
- Motion: marquee-css, button-fill-sweep, and marquee as the signature. Background: tonal-wash, static.

## Engine bugs and weak picks
1. **The palette is the same as the Hisaab AI brief** (a law-consulting niche). `bachat/` also uses #2F6050 / #78472A. Three unrelated briefs got one palette, so `decide`'s colour mood looks stuck.
2. **annotated-growth needs at least 4 dated data points.** The brief gives only "since 2011" and today's totals. The recipe itself says "none to give, drop the section", so the engine shouldn't pick a chart recipe when the brief has fewer than 4 time points. I dropped it; the hero's number row carries the three real figures.
3. **The imagery plan contradicts the recipes.** Imagery says no photos in features, but the features recipe (sticky-copy-photos) is "carried by photo" and says "Don't use when fewer than 3 strong photos". statement-inline-photos says "Don't use when there are no close-up photos of real people". With no photos in the brief, the engine should prefer recipes that don't need them.
4. **The type system and the copy lint disagree.** The type system says "section heads = 1–3 words, a plain noun", and the audit then raises `short-heads` (median 2 words, no full sentences).
5. **Direction vs colour system.** The direction says "Black/white section inversion as the main rhythm device", but the colour system says "at most ONE inverted band". I used the ink band for the voices section plus the dark footer, which are the two places the colour system names.
6. **Composition rhythm "Sticky stack"** (sections stick and overlap) conflicts with sticky-copy-photos, which wants to be "the only pinned section on the page". I didn't use sticky stack.
7. **Weight conflicts.** The direction's attitude says "Headlines 900, very tight". The tokens and the Google Fonts link load Schibsted 600 only, and the hero recipe wants numbers in a light 300. I loaded 400 and 600: 600 for headings, 400 for the big numbers.
8. **The proof pattern asks for rating badges** (Charity Navigator, Candid and so on). Those are US bodies and would be fake credentials for a Pakistani demo. I replaced the logo grid with a 6-cell grid of accountability documents (report, audited accounts, zakat policy, and the registration and NTN, marked as placeholders).
9. **The hero recipe says "Count-up on view"**, but the motion never-do list says no count-ups and nothing above the fold should animate. I didn't animate it.
10. **The motion story / living background didn't apply.** The engine picked none (motion: subtle), so none was added.

## Deviations from the spec, and why
- Hero: the type system's giant wordmark ("Parhai", spec clamp, set against the left edge) is combined with the hero recipe's claim, button, hairline and ruled number row. Only the three figures from the brief are used (38, 6,400, 2011), which the recipe allows ("three or four").
- Stats (annotated-growth): dropped (bug 2).
- Proof: documents instead of logos and badges (bug 8).
- Features (sticky-copy-photos): there are no photos, so each scrolling panel is an outlined card with a dot grid, one large word and the recipe's UI chip. The sticky copy, the dots and the unpinned phone sequence follow the recipe.
- Donation-amounts photo and footer photo strips: the spec's branded placeholder frame (dot grid with a `data-replace` label) is used instead of stock photos. Unsplash had no verifiable photo of girls' schools in rural Sindh, and a stock photo of other children captioned as Parhai students would be dishonest. The repo's existing ID `photo-1509062522246-3755977927d7`, which other sites caption "Girls in a classroom", is actually a Western classroom with a male teacher, so I didn't use it.
- Avatar orbit: initials, not faces. Six voices (the recipe says not to use it with fewer than 8 real faces; I noted it on the page). The orbit stays dark per the recipe. On phones it's static decoration and a 48px tab row picks the quote.
- Radii: the graphic-language motif (outlined cards, 4px) and the footer inset (12px) both ask for rounding, but the direction says 0, so everything is square.

## Honesty in the donation form
- No card fields and no payment processing. The form only builds a reference code and reveals bank transfer and JazzCash/Easypaisa details. The details are stamped "Sample details · do not send money" and use a fake IBAN (`PK00 SAMP …`) and `0300 0000000`.
- Zakat is a separate choice with its own sample account, and the panel explains what zakat pays for.
- What each amount pays for is labelled illustrative. The only figures stated as fact are the brief's: 38 schools, 6,400 students and 2011. People, quotes, registration and NTN numbers are marked as samples or placeholders on the page.

## Photos
None used (see above).

## Audit
`audit parhai/index.html --fonts "Schibsted Grotesk,Newsreader,Martian Mono"` gives 0 errors, 0 warnings and 1 note (short-heads, a spec conflict; see bug 4).

## Checks
No horizontal scroll at 375 or 1440. The drawer is a dialog with a focus trap, Esc and focus returned to the menu button. The marquee pauses on hover or focus, has a Pause button, pauses off screen and wraps as static text under reduced motion. The orbit rings stop on hover or focus, have a pause button, pause off screen and don't turn under reduced motion. Amounts are a radio group. Errors appear inline with `aria-invalid`.
