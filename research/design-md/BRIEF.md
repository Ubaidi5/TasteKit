# TasteKit research round 3 — DESIGN.md study set

## Why
Rounds 1–2 gave TasteKit niches and measured Webflow templates. Pages still drift on the small mechanics:
line-height and tracking at each size, button and input sizes, radius scales, elevation, breakpoints.
[VoltAgent/awesome-design-md](https://github.com/VoltAgent/awesome-design-md) collects DESIGN.md analyses
of real, shipped websites, each with tokens (colours, type roles, radius, spacing, components) and prose
rules (Do/Don't, responsive behaviour). We read them as **study material**: measure how real sites are built,
then calibrate TasteKit's defaults. We never copy one site's design and never ship a brand's tokens.

## Method
`tastekit-mcp/scripts/extract-design-md.mjs` reads a local checkout of the collection and writes:

- `sites.json`: per-site measurements (colour structure, type scale and size curves, radius scale, button,
  input and card metrics, spacing base, elevation strategy, breakpoints, touch targets, Do/Don't themes).
  Research input only.
- `systems.json`: distributions across all sites (median, p25, p75, shares), split by category and by theme,
  plus hand-written `findings` (kept when the script is re-run).

```bash
git clone --depth 1 https://github.com/VoltAgent/awesome-design-md /tmp/awesome-design-md
cd tastekit-mcp && node scripts/extract-design-md.mjs /tmp/awesome-design-md
```

Snapshot used: commit `dd50aa8` (2026-12-03). 82 sites measured; 2 retro sites (1996/2001 web) are kept
in `sites.json` but left out of the distributions.

## Licensing
- Files without a `license:` line are part of the repository's MIT licence (Copyright (c) 2026 VoltAgent).
  See `LICENSE-awesome-design-md.txt`. Those are the only files measured here.
- 50 files carry the **getdesign.md License**, which forbids using them in a dataset or public repository,
  for ML training, or to build a competing DESIGN.md generator. The script skips them unless
  `--include-pro` is passed. Do not commit output built with that flag to this public repository.

## How to use it
- Calibrate, don't clone: use the distributions to set ranges and defaults (type curves, component sizes,
  radius relationships, elevation, breakpoints), then let TasteKit's seeded DNA pick inside them.
- The corpus leans to tech and product brands. Apply it to universal mechanics and to tech niches
  (saas, ai-product, developer-tool, fintech); keep consumer niches on the niche and Webflow research.
