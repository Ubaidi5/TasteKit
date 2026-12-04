# Copy layer (phase 3, step 5)

## Why
Buzzword bans and the niche voice are in place, but generated pages still read as AI because of how the copy is
**built**. Our own `bachat` page shows it:
- stacked fragments ("Save the change." "Name it.");
- "Money that grows clean.";
- "Questions, answered".

The copy layer teaches structure, measured from real sites against our six generated pages.

## Research (in progress, `research/copy/`)
- `real-sites.json`: about 30 well-written homepages, measured for:
  - headline and section-head structure (words, sentence vs fragment, full stop, specifics);
  - CTA and nav labels;
  - body sentence length;
  - share of concrete specifics;
  - pronoun stance.
- `ai-sample.json`: the same measurements on our six generated pages.
- `tells.json`: 15–25 structural AI tells, each with a detection heuristic and its hit rate on real vs AI pages
  (that is its false-positive risk).
- `patterns.json`: teachable patterns that real writers use, with fill-in templates.

## Design
- **Copy DNA (seeded per brand):**
  - **Stance:** "we", "you" or third person.
  - **Rhythm:** a target sentence length with deliberate variance.
  - **A specificity quota:** every section carries at least one concrete specific (a number with unit, a name, a
    place, a time, a price or a material).
  - **A CTA set:** outcome-named, per niche.
  - **Section-head approach:** consistent with the Type system's headline-copy rule.
  - **2–4 teachable patterns** for this niche.
  - **The full list of structural tells to avoid,** each with its fix.
- **Lint:** add only the tells that separate real from AI copy with a low false-positive rate on real sites. Each
  one is a warning or a note, never a gate. Severity follows the measured separation.
- **Spec:** the Copy section becomes the copy plan (voice, rhythm, specifics, CTAs, patterns, tells), plus the
  niche voice and the user's real content.
- **Tools:**
  - New MCP tool `get_copy_guide`.
  - New CLI command `copy`.
  - New skill `tastekit-copy`; the orchestrator mentions it.
- **Non-goals:** the MCP doesn't write the copy itself, and there is no LLM call inside the MCP.
