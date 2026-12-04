---
name: tastekit-copy
description: Use when writing or reviewing website copy, such as headlines, section headings, CTAs, product descriptions, testimonials or microcopy, or when copy "sounds like AI". Measured on 43 real homepages against AI-generated pages, AI copy gives itself away by its shape, not its buzzwords. Typical tells are 2-word section heads, stacked fragments ("Name it. Watch it fill."), mirrored pairs ("Serious beans, goofy people."), ", not X" endings, "for people who…" and friendly-aside headings ("Before you order"). Gives real-site patterns with templates and a detector.
---

# TasteKit Copy

Banning "unlock / elevate / seamless" isn't enough. Real homepages use more hype words and exclamation marks than generated ones do. Generated copy reads as AI because of its shape:
- every section head is a 2-word beat;
- headlines are stacked fragments with full stops;
- pairs are mirrored, and lines end in ", not X";
- the audience is framed as "people who…";
- headings are friendly asides.

## How
1. Get the guide. Use MCP `get_copy_guide` (it's also inside `get_design_spec`), or run `node ../tastekit-design/engine/cli.js copy --product "…" --vibe "…"`. It gives you:
   - the voice;
   - the shape rules, measured on real sites;
   - 3–4 patterns for this niche, with fill-in templates;
   - the tells to avoid.
2. Write in this order:
   - a hero that says what it is and who it's for;
   - section heads: full sentences for argument sections, plain labels for utility sections;
   - one long specific sentence per section;
   - CTAs that name the thing and the amount.
3. Run the lint (`audit_ui`). It counts the distinct structural tells. Three or more reads as AI: that happened on 4 of 6 generated pages and on 1 of 43 real homepages.

## Shape rules (real homepages)
- **Section heads:** a median of 4 words, not 2. About 39% are full sentences, and the length varies from section to section.
- **Specifics:**
  - Name the brand or product in at least one head.
  - Give numbers with their unit and time ("$1.9T in 2025").
  - Use real places, names, prices and materials.
- **Body:** every section has one 20–30 word sentence that lists the real parts (who, where, how many), next to short sentences.
- **Em dashes:** about one per page.
- **CTAs** name the object and the amount or time: "Book a table for tonight", "Give $60 monthly", "Add to bag — Rs 2,400".
- **Jokes:** at most one per page, then plain facts. Never a self-aware line about scrolling.
- **Pronouns:** use "you" only where the visitor acts.

See [references/patterns.md](references/patterns.md) for the 23 patterns with sites and templates, and [references/tells.md](references/tells.md) for the 31 tells, with how often each appears on real vs AI pages.
