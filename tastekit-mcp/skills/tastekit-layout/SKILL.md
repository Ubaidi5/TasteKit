---
name: tastekit-layout
description: Use when structuring a page or choosing section layouts (hero, nav, features, product grid, pricing, testimonials, work index, case study, menu, FAQ, footer…), or when a layout looks templated — centered hero with two buttons, logo strip, three icon cards, alternating rows, 3-column pricing. Composes a page from 130+ researched, non-generic section patterns with ASCII wireframes.
---

# TasteKit Layout

The AI-default page is always the same stack: centered hero → logo strip → 3 icon cards → alternating image/text rows → testimonial cards → 3-column pricing → CTA band → 4-column footer. This skill gives every section real alternatives taken from shipped sites, and composes a different combination per brand.

## How to compose a page
1. **Start from the niche's section list.** Use the "must have" and "typical order" in the niche playbook (`tastekit-niches`). Leave out sections the brand has no real content for.
2. **Get a composition.** Use MCP `get_layout_patterns { product }`, or `node ../tastekit-design/engine/cli.js layout --product "…" [--vibe "…"] [--variant N]`. You get a grid, a page rhythm and one non-generic pattern per section, seeded per brand.
3. **Browse alternatives for one section.** Use `get_layout_patterns { section: "hero" }` or `layout --section hero`, or read [references/sections/](references/sections/).
4. **Build each section from its description and wireframe,** including how it collapses at 375px.

## Rules
- Each section type appears once with one pattern. Vary density and width down the page (follow the rhythm): full-bleed → narrow text → dense grid → breathing room.
- Never use a pattern marked GENERIC. It is listed only so you can recognise it.
- Asymmetry beats centering. Left-align most text; centre at most one or two moments.
- Vary containers: hairline rules, bands, full-bleed images, plain text. Not everything is a rounded card with a shadow.
- One primary action per section.

## Files
- [references/heroes.md](references/heroes.md): the hero catalog. Full hero recipes in 14 families (depth order, subject, type tuned to the image, objects around the headline, mobile, motion). The spec picks one; switch with `hero: "<id>"`.
- [references/features.md](references/features.md): the features catalog. 20 recipes in 7 families for the section that says what you get (features, services, amenities): what carries each feature (a crop of the product, a photo, a number, type, the object), how the items are arranged, what switches or scrolls, and a phone plan. The spec picks one and names it in its **Features** block; read the full recipe here before building; switch with `features: "<id>"`.
- [references/testimonials.md](references/testimonials.md): the testimonials catalog. 23 recipes in 8 families for the section where customers speak (quotes, reviews, stories, results): what makes each voice believable (one big quote, a wall of many, a measured result, faces and videos, the letter or message it came on, a score with its source), what it needs from the client, how the quotes are arranged, and a phone plan. The spec picks one and names it in its **Testimonials** block; read the full recipe here before building; switch with `testimonials: "<id>"`.
- [references/process.md](references/process.md): the how-it-works catalog. 23 recipes in 7 families for the section that says what happens after the visitor says yes (process, steps, our approach, schedule): what carries each step (the number set large, a line to follow, the product at that step, the clock or the calendar, a flowchart or a tagged drawing, photos or drawings, a tracker or checklist), what it needs from the client, how the steps are arranged, and a phone plan. The spec picks one and names it in its **How it works** block; read the full recipe here before building; switch with `process: "<id>"`.
- [references/pricing.md](references/pricing.md): the pricing catalog. 24 recipes in 7 families for the section that says what it costs and which one is yours (plans, packages, price list, membership, tickets, fees): the unit as the headline, ruled columns, radio rows beside one card, a slider, a quote builder, a bill preview, a printed-menu price list, a size grid, a fee schedule, packages as photos or drawings, one price set large, an honest range, class passes, ticket windows, donation amounts, buy or pay monthly; what it needs from the client and a phone plan. The spec picks one and names it in its **Pricing** block; read the full recipe here before building; switch with `pricing: "<id>"`.
- [references/stats.md](references/stats.md): the stats catalog. 24 recipes in 8 families for the section that proves something with a count (numbers, key figures, impact, metrics, track record), built only when the client has real figures: ruled numerals, a bar docked on the hero, a head beside a 2×2, figures by year or place, one number set huge, numbers in a paragraph with footnotes, a statement of rows, was-and-now results, logos with their result, a growth line, bars against the alternatives, where the money goes, progress to a goal, a line of years, the founding year, numbers beside photos, a map, drawn units, a spec strip, a live status board, a ticking total, review scores and inspectors' grades with their source; the honesty each owes and a phone plan. The spec picks one and names it in its **Stats** block; read the full recipe here before building; switch with `stats: "<id>"`.
- [references/footers.md](references/footers.md): the footer catalog. 16 footer recipes in 8 families (closing band, stage, link groups, bottom row, a phone plan with accordions and tap sizes). The spec picks one and names it in its **Footer** block; read the full recipe here before building; switch with `footer: "<id>"`.
- [references/grids-and-rhythm.md](references/grids-and-rhythm.md): grid systems and page rhythms.
- `references/sections/<section>.md`: every pattern for that section, with wireframe, description, personality, niches and the sites where it was seen.
