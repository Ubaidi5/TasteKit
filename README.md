# TasteKit

TasteKit helps AI build UI that does not look AI-generated. It ships as an **MCP server** and a set of **Claude skills** that share one design library built from research on real, professionally designed sites.

## What's here

| Folder | What it is |
|---|---|
| `tastekit-mcp/` | MCP server + CLI (TypeScript). `src/` engine, `library/` generated design data, `skills/` generated Claude skills, `scripts/` import/build/tests |
| `research/` | Raw research the library is built from |
| `research/niches/` | 26 niche playbooks (expectations, must-have sections, clichés, references) |
| `research/typography/` | 279 verified free fonts, pairings, type rules |
| `research/layout/` | 196 section/layout patterns |
| `research/webflow/` | 30 Webflow templates measured from live CSS → type, label, emphasis and colour systems |
| `research/design-md/` | Study set from 82 DESIGN.md analyses of real sites (MIT, VoltAgent/awesome-design-md): type curves, component sizes, radius, elevation, breakpoints. Calibration data, never cloned |
| `research/motion/` | Motion patterns from award sites, 631 measured Webflow interactions, 16 tested WebGL recipes, motion tool catalog |
| `goofyjin/`, `ringsix/`, `kaarvan/`, `bachat/`, `khaka/`, `safar/` | Example pages built with TasteKit (coffee, boxing gym, khaddar store, fintech, architecture studio, travel) |

## How it works

Each brand gets a seeded **design DNA**: fonts + a measured type system, colour palette + colour system, one section pattern per slot, and a motion system with tested recipes (optionally WebGL). The same brand always gets the same DNA; `variant` re-rolls. `audit_ui` checks the result for AI-slop patterns.

## Build & test

```bash
cd tastekit-mcp
npm install
node scripts/import-research.mjs   # research/ → library/
npm run build                      # tsc + regenerate skills/
npm test                           # unit regression groups + MCP e2e (stdio + http)
```

CLI: `node dist/cli.js` (spec, typography, palette, layout, recipes, audit …). Preview examples with any static server from the repo root, e.g. `python3 -m http.server 4174`.

## Roadmap

About 40% of the "make every UI unique" goal is covered so far: phase 1 (niches, typography, colour and layout systems from measured templates) and phase 2 (motion and WebGL). The remaining ~60% is still to come.
