---
name: tastekit-design
description: Use whenever the user asks to design or build any UI — landing page, website, store, portfolio, dashboard, app screen, component, email — or says the UI looks generic / "AI-made" / "AI slop". Orchestrates TasteKit's layer skills (niches, typography, color, layout, motion, imagery, copy, optional visual styles) to give each brand its own researched design instead of the same AI template, then audits the result.
---

# TasteKit Design (orchestrator)

You are building UI that must NOT look AI-generated. The usual AI output is the same every time: Inter/Manrope/Playfair fonts, purple gradients, a centered hero with two buttons, three icon cards. TasteKit replaces that with decisions made from research (26 niches, a library of verified free fonts, 130+ section patterns, 22 colour moods). Seeded variation means two coffee shops never get the same page.

## Tools: MCP first, engine fallback
- If the `tastekit` MCP tools are available (`mcp__tastekit__*`), use them.
- Otherwise use the bundled engine (same logic, no install needed):
  `node <this skill's directory>/engine/cli.js <command> ...`. Run `node engine/cli.js` with no command to see the help.

| Layer | MCP tool | Engine command | Layer skill |
|---|---|---|---|
| **Decide everything (default)** | `decide_design` | `decide "<the user's request>" [--brand … --content …]` | — |
| Interview (only if the user wants to steer) | `start_design_brief` | — | — |
| Niche research | `get_niche_playbook` | `niche "<product>"` | `tastekit-niches` |
| Direction | `recommend_directions` | `directions --product … --vibe …` | — |
| Typography | `get_typography` | `typography --product … --vibe …` | `tastekit-typography` |
| Colour | `get_color_palette` | `palette --product … --vibe … [--brand "#hex"]` | `tastekit-color` |
| Nav (header + phone menu) | `get_nav_catalog` | `nav [id/family/niche]` | `tastekit-layout` |
| Hero | `get_hero_catalog` | `heroes [id/family/niche]` | `tastekit-layout` |
| Features | `get_features_catalog` | `features [id/family/niche]` | `tastekit-layout` |
| Testimonials | `get_testimonials_catalog` | `testimonials [id/family/niche]` | `tastekit-layout` |
| How it works | `get_process_catalog` | `process [id/family/niche]` | `tastekit-layout` |
| Pricing | `get_pricing_catalog` | `pricing [id/family/niche]` | `tastekit-layout` |
| Stats | `get_stats_catalog` | `stats [id/family/niche]` | `tastekit-layout` |
| Work / Gallery | `get_work_catalog` | `work [id/family/niche/kind]` | `tastekit-layout` |
| Team / About | `get_team_catalog` | `team [id/family/niche]` | `tastekit-layout` |
| FAQ | `get_faq_catalog` | `faq [id/family/niche]` | `tastekit-layout` |
| Footer | `get_footer_catalog` | `footers [id/family/niche]` | `tastekit-layout` |
| Layout | `get_layout_patterns` | `layout --product …` / `layout --section hero` | `tastekit-layout` |
| Motion | `get_motion_recipes` | `recipes [ids]` | `tastekit-motion` |
| Copy | `get_copy_guide` | `copy --product … --vibe …` | `tastekit-copy` |
| Imagery + graphic language | `get_imagery` | `imagery --product … --vibe …` | `tastekit-imagery` |
| Visual style (optional) | `get_visual_style` | `style [id]` / `style --product … --vibe …` | `tastekit-styles` |
| Full spec | `get_design_spec` | `spec --direction id --product … --vibe … [all brief flags]` | — |
| Audit | `audit_ui` | `audit file.html --fonts "Display,Body"` | — |

## Flow
TasteKit is the creative director. The user describes the business in a line; TasteKit makes the design decisions from its research. Don't make the user brainstorm.

1. **Decide.** Call `decide_design` (engine: `decide "<request>"`) with the user's request verbatim, plus anything they already gave you (brand colours, logo, fonts, real content, stack, a feel or motion they named). It returns a decision table (audience, goal, page type, feel, motion, theme, style, direction, each with its reason) followed by the full build spec.
   - Don't interview. Ask ONE short question only if you truly can't tell what the product is. If the user has real content (copy, photos, menu, prices), ask them to paste it: real content beats every design decision.
   - Use the interview flow (`start_design_brief` → `recommend_directions` → `get_design_spec`) only when the user says they want to choose ("ask me first", "show me options").
2. **Read the niche playbook** the spec references while writing copy and choosing sections.
3. **Build strictly from the spec.**
   - Fetch the motion recipes it names with ONE `get_motion_recipes` call (engine: `recipes <ids>`) and use that code as-is.
   - **Signature moments** are the memorable part of the page: build each on the section the spec names, with the real content they need (3+ strong photos for a photo stack, a real point-of-view sentence for a scrubbed statement). Everything around them stays calm. Never more than one section that pins the screen.
   - Brand assets always win.
   - Real content, or specific realistic placeholders. Follow the spec's **Imagery** plan: the image budget, hot-linked free photos with `data-replace` labels, one treatment, one frame, the graphic-language motif. Semantic HTML, visible focus states, alt text, `prefers-reduced-motion` fallback.
   - Never put a visible `[REPLACE: …]` in display type (headlines, prices, names). Write a believable placeholder and mark it with `<!-- [REPLACE] … -->`. Visible `[REPLACE]` is fine only in small text.
4. **Lint and look.** Run the audit with the spec's fonts and fix every error and warning. Then check the page yourself at 375px, 768px, 1024px and 1440px: nothing scrolls sideways (`document.documentElement.scrollWidth === clientWidth`), tap targets are 44px+, the primary CTA is reachable on mobile, every pinned section releases the scroll when it ends.
5. **Preview.** Put each site in its own top-level folder with an `index.html` (e.g. `my-bakery/index.html`). The repo's GitHub Pages workflow publishes every such folder and a gallery page, so it gets a shareable preview URL on push.
6. **Show and steer.** Show the page and TasteKit's decision table. The user changes anything in plain words ("calmer", "darker", "less motion", "more playful"): pass that into the matching brief field and call `decide_design` again, or pass `variant: 1, 2…` for a whole new take.

Shape, control sizes, elevation, the size curve and the responsive plan are calibrated on 82 real sites: see `tastekit-layout/references/components-and-responsive.md`. Build with the spec's radius roles (`--radius-button/input/card/image`), control heights and section spacing; don't invent new values.

Reference data: [references/templates.md](references/templates.md) has per-template measurements (fonts, sizes, palettes with shares, section order) of 30 Webflow templates in 6 categories. Study the systems; never clone one.

## Non-negotiables
- Fonts come only from the spec (or the user's brand). Never fall back to the AI-default fonts listed in `tastekit-typography`.
- Headlines follow the spec's **Type system**, **Section labels** and **Emphasis**, all measured from 30 professional Webflow templates. Never style ONE word differently inside a headline sentence (italic/serif/colour). That is the #1 AI tell, and the lint flags it. Line-level emphasis is fine: a second line in italic on its own line, a whole clause, a brand name split into two tones.
- Build the header from the spec's **Nav** block and its full recipe (`get_nav_catalog` with its id, or `tastekit-layout/references/nav.md`): the bar, how it behaves on scroll, what opens from it, the extras this brief needs (bag, search, call, hours, language, donate), and the phone menu closed and open; a skip link, `<nav aria-label="Main">` with aria-current, a real menu button with aria-expanded, focus trapped in any overlay with Esc to close and the page locked behind it, dropdowns that open on click, and the main action still in the phone bar; never fall back to five centred links with a gradient 'Get started' and a hamburger. Build the hero exactly from the spec's **Hero** block: its layer order (what sits in front of what), type size and placement, the colour sampled from the image, and the objects around the headline. It is the part of the page people judge first. Build its phone version from **Hero on phones**: its own order, headline size and line count, portrait crop and first-screen action. Don't just let the desktop hero shrink. Build the features section from the spec's **Features** block and its full recipe (`get_features_catalog` with its id, or `tastekit-layout/references/features.md`): what carries each feature, the arrangement and its phone plan; never fall back to three icon cards. Build the testimonials section from the spec's **Testimonials** block and its full recipe (`get_testimonials_catalog` with its id, or `tastekit-layout/references/testimonials.md`): what makes each voice believable, what it needs from the client (ask for real quotes, names, photos, scores) and its phone plan; never fall back to three white cards with five stars. Build the how-it-works section from the spec's **How it works** block and its full recipe (`get_process_catalog` with its id, or `tastekit-layout/references/process.md`): what carries each step, the real steps with who does each and how long, and its phone plan; never fall back to three icon circles joined by a dotted line. Build the pricing section from the spec's **Pricing** block and its full recipe (`get_pricing_catalog` with its id, or `tastekit-layout/references/pricing.md`): the shape that matches how the business charges, real prices with currency and period, what's included and what isn't, and its phone plan; never fall back to three equal cards with the middle one raised. Build the stats section (only when the page has one) from the spec's **Stats** block and its full recipe (`get_stats_catalog` with its id, or `tastekit-layout/references/stats.md`): the shape that fits what the number is (a total, a change, a trend, a share, a place, a grade), real figures with unit, period and source, and its phone plan; never fall back to four icon cards of '10K+ Happy Customers' counting up from zero, and drop the section if the client has no figures it can stand behind. Build the work section (portfolio, gallery, case studies, listings, collection, dishes, before and after; only when the page has one) from the spec's **Work** block and its full recipe (`get_work_catalog` with its id, or `tastekit-layout/references/work.md`): the shape that fits what there is to show and how much (a few deep cases with their outcome, an index or archive, a photographer's series, a shop's collection with prices, listings with price, status and facts, dishes with prices, consented before-and-afters, films), the client's real work only (no stock posing as the work, renders labelled, logos and names with permission, before and after only with written consent, the same light and angle and 'results vary'), every item one link with real alt text, hover previews that also work on focus and become thumbnails on phones, filters as a chip row or sheet, and its phone plan with no sideways page scroll (strips become contained scroll-snap rows); never fall back to a 3×2 grid of identical rounded cards with stock photos and 'View project'. Build the team section (only when the page has one) from the spec's **Team** block and its full recipe (`get_team_catalog` with its id, or `tastekit-layout/references/team.md`): the shape that fits who is behind the business (one founder's letter, a small crew in one photo, doctors or lawyers with their real registration and specialities, a chef at work, the years of a family business), real names, roles and credentials only, faces only when the client has real photos of them (otherwise initials, a drawing or words), bios that open from a real button and never on hover, and its phone plan; never fall back to four stock-photo circles with 'John Doe, CEO'. Build the FAQ (only when the page has one) from the spec's **FAQ** block and its full recipe (`get_faq_catalog` with its id, or `tastekit-layout/references/faq.md`): the shape that fits how people look for the answer (a short list under the prices, topics, search, a person who answers, a policy table, a visit checklist), only real questions answered in the first sentence, every question a real button with aria-expanded that works with the keyboard and never opens on hover, and its phone plan; never fall back to a centred 'Frequently Asked Questions' over eight grey boxes of invented questions, and drop the section if there are no real questions to answer. Build the footer from the spec's **Footer** block and its full recipe (`get_footer_catalog` with its id, or `tastekit-layout/references/footers.md`): the closing band, link groups and its phone plan.
- Shape follows the spec's **Shape & components**: four radius roles plus a pill, the given control heights, and its elevation strategy (no shadowed cards unless it says so). Layout follows its **Responsive** plan.
- Colour follows the spec's **Colour system** (accent share and job), from the spec's tokens. Neutrals stay tinted: no pure #FFF/#000, no Tailwind grays.
- Every section uses the spec's pattern. If the generic version (centered hero + 2 buttons, 3 icon cards, testimonial cards, 3 boxed pricing cards with a glowing middle one) creeps back in, replace it.
- Copy follows the spec's **Copy** section: section heads of about 4 words (full sentences for argument sections), no stacked fragments, mirrored pairs, ", not X" or "for people who…", one long specific sentence per section, and CTAs that name the thing. No "unlock / elevate / seamless", no fake round numbers, no "John Doe".
- Don't copy any reference site. The playbooks describe patterns, not designs to clone.
