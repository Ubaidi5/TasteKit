# TasteKit 0.4: ask first, build from real code, check the result

Status: in progress (started 17 December 2026). The owner approved this order: TasteKit 0.4 first, then the showroom on Astro.

## Why

The with/without comparison (#61, #62) shows pages that look nearly the same. Looking at the pairs, there are three reasons.

1. **The brief had no real details.** Both sides filled the page with `[REPLACE]` labels, so the pages came out with the same skeleton. TasteKit decided everything itself and never asked for the client's facts.
2. **TasteKit gave words, not code.**
   - The labs hold a working HTML/CSS render of every recipe, desktop and phone: 274 recipes, about 1.6 MB of code.
   - The MCP sent the builder only a prose description of each recipe, and a good model already writes prose-level designs well.
   - The distinctive compositions (type wrapped round a subject, cut-outs over a band) never reached the builder.
3. **The comparison banned photos.** The photo-led recipes, where TasteKit is strongest, could not be used, so both sides drew CSS cakes and dumbbells.

## What 0.4 adds

| Step | What | Where |
|---|---|---|
| 1. Ask first | `decide_design` opens with **Ask the client first**: at most six questions for the facts this page needs and the brief lacks (name, offers and prices, photos, channels, address and hours, reviews, figures, team). The builder asks once, in one message, then calls again with the answers. "You decide" means build with the placeholders. | `src/lib/questions.ts`, `decide_design`, CLI `decide` |
| 2. Real code per section | `get_section_code({ id })` returns the lab's own desktop and phone HTML/CSS for any recipe. The spec links each chosen section to it. The builder keeps the composition (positions, scale, overlaps) and swaps in the page's tokens, fonts and content. | `library/renders.json` (generated from the lab render scripts), new tool, spec |
| 3. Check the result | Two checks: the `audit_ui` facts check, and the `tastekit check` page check. Details below. | `src/lib/audit.ts`, `src/cli.ts`, `scripts/` |
| 4. One flow | The skill runs the steps in order: ask → decide → build from the code → audit → check → fix. | `skills/tastekit-design/SKILL.md` |
| 5. Prove it | Rerun the comparison on 0.4 with richer briefs. Keep 0.3.2 on the page and date both. Details below. | `compare/` |

**Step 3 in detail:**
- `audit_ui` gets a facts check. Given the brief, it flags numbers, ratings and prices on the page that the brief never gave.
- `tastekit check <file|url>` is a new page check. It loads the page at 320, 768 and 1440px and reports:
  - sideways scroll;
  - clipped elements;
  - a visible `[REPLACE]` in display type.

  It needs Playwright, as an optional dependency.

**Step 5 in detail:**
- Each brief gets a client fact sheet with photos.
- Both builders may ask questions. The fact sheet answers only what is asked.

## Pull requests

1. Ask the client first (this plan, `questions.ts`, decide output, skill step 1, tests).
2. Real code per section (`renders.json`, `get_section_code`, spec links, tests).
3. Check the result (audit facts check, `tastekit check`, skill flow), then release 0.4.0.
4. Comparison v2 on 0.4.0.

## Not in 0.4

- **The showroom move to Astro and Vercel.** It comes after 0.4 and uses 0.4 to redesign the pages. The owner's notes cover:
  - copy buttons with clear labels;
  - accordions for long text;
  - a new nav;
  - removing the playground;
  - a fuller install section;
  - compact gallery cards.
- **Screenshots in tool answers.** The code is enough for a model to rebuild a layout, and images would add about 20 MB to the package.
