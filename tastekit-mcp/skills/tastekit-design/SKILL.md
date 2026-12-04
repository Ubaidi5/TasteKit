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
| Interview | `start_design_brief` | — (see Interview below) | — |
| Niche research | `get_niche_playbook` | `niche "<product>"` | `tastekit-niches` |
| Direction | `recommend_directions` | `directions --product … --vibe …` | — |
| Typography | `get_typography` | `typography --product … --vibe …` | `tastekit-typography` |
| Colour | `get_color_palette` | `palette --product … --vibe … [--brand "#hex"]` | `tastekit-color` |
| Layout | `get_layout_patterns` | `layout --product …` / `layout --section hero` | `tastekit-layout` |
| Motion | `get_motion_recipes` | `recipes [ids]` | `tastekit-motion` |
| Copy | `get_copy_guide` | `copy --product … --vibe …` | `tastekit-copy` |
| Imagery + graphic language | `get_imagery` | `imagery --product … --vibe …` | `tastekit-imagery` |
| Visual style (optional) | `get_visual_style` | `style [id]` / `style --product … --vibe …` | `tastekit-styles` |
| Full spec | `get_design_spec` | `spec --direction id --product … --vibe … [all brief flags]` | — |
| Audit | `audit_ui` | `audit file.html --fonts "Display,Body"` | — |

## Flow
1. **Interview.** Never invent answers. Use 2 short rounds, in the user's language, with multiple-choice UI where available.
   - Round 1: product, audience, goal, page type, vibe (3 words).
   - Round 2: references (loved/hated), theme, motion level, visual style (glass, bento, neubrutalism… or none), brand assets (colours, logo, fonts), real content, stack.
   - Skip anything the request already answers. If the user says "you decide", decide deliberately and say what you chose.
2. **Read the niche playbook** for the product. It tells you what visitors expect, the must-have sections, the clichés to avoid, and what converts. Use it while writing copy and choosing sections.
3. **Recommend 2–3 directions + a wildcard.** Show each one's name, tagline, why it fits, and the fonts and colour mood chosen for THIS brand. Let the user pick, or mix. If it lists optional visual styles, mention them; "none" is a fine answer.
4. **Get the full spec** for the chosen direction (`get_design_spec` / `engine spec`). It composes the design DNA: fonts, palette tokens (light/dark, contrast-checked), one non-generic pattern per section, a signature headline treatment, motion recipes, niche voice and clichés. **Build strictly from it.**
   - The spec names its motion and WebGL recipes but leaves their code out to stay under the tool output limit. Make the one `get_motion_recipes` call it lists (engine: `recipes <ids>`) before you build, and use that code as-is.
   - If the user dislikes a layer, re-roll only that layer: `variant: 1, 2…`, or call that layer's tool or skill directly and swap it in.
   - Brand assets always win: pass brand colours and fonts in `brand`.
5. **Build.** Real content, or specific realistic placeholders marked `[REPLACE]`. Follow the spec's **Imagery** plan: the image budget (not a photo in every section), hot-linked free photos with `data-replace` labels, one treatment and one frame, and the graphic-language motif. Use semantic HTML, visible focus states, alt text, and a `prefers-reduced-motion` fallback.
   - Never put a visible `[REPLACE: …]` in display type (headlines, prices, names): it wrecks the design. Write a believable placeholder there and mark it with an HTML comment `<!-- [REPLACE] … -->`. Visible `[REPLACE]` is fine only in small text such as an address or hours.
6. **Lint.** Run the audit (a lint for known AI-slop patterns) with the spec's fonts and fix every error and warning. A clean lint is NOT proof the page looks designed: always check the page yourself at 375px, 768px, 1024px and 1440px (open it in the browser if you can). Nothing scrolls sideways, tap targets are 44px+, the primary CTA is reachable on mobile.
7. **Tell the user** which direction, fonts, colour mood and hero pattern you used, what's still `[REPLACE]`, and what you'd tweak next.

Shape, control sizes, elevation, the size curve and the responsive plan are calibrated on 82 real sites: see `tastekit-layout/references/components-and-responsive.md`. Build with the spec's radius roles (`--radius-button/input/card/image`), control heights and section spacing; don't invent new values.

Reference data: [references/templates.md](references/templates.md) has per-template measurements (fonts, sizes, palettes with shares, section order) of 30 Webflow templates in 6 categories. Study the systems; never clone one.

## Non-negotiables
- Fonts come only from the spec (or the user's brand). Never fall back to the AI-default fonts listed in `tastekit-typography`.
- Headlines follow the spec's **Type system**, **Section labels** and **Emphasis**, all measured from 30 professional Webflow templates. Never style ONE word differently inside a headline (italic/serif/colour). That is the #1 AI tell, and the lint flags it.
- Shape follows the spec's **Shape & components**: four radius roles plus a pill, the given control heights, and its elevation strategy (no shadowed cards unless it says so). Layout follows its **Responsive** plan.
- Colour follows the spec's **Colour system** (accent share and job), from the spec's tokens. Neutrals stay tinted: no pure #FFF/#000, no Tailwind grays.
- Every section uses the spec's pattern. If the generic version (centered hero + 2 buttons, 3 icon cards, testimonial cards, 3-column pricing) creeps back in, replace it.
- Copy follows the spec's **Copy** section: section heads of about 4 words (full sentences for argument sections), no stacked fragments, mirrored pairs, ", not X" or "for people who…", one long specific sentence per section, and CTAs that name the thing. No "unlock / elevate / seamless", no fake round numbers, no "John Doe".
- Don't copy any reference site. The playbooks describe patterns, not designs to clone.
