# TasteKit research — Phase 2: motion & 3D

## Why
TasteKit builds UI that must not look AI-generated. Phase 1 fixed type/colour with measured data.
Motion is the next AI tell: every AI page does the same thing — every block fades up 20-30px on scroll with
`ease-out` 0.6s, cards scale 1.05 on hover, gradient blobs float, numbers count up. We need measured motion data
from professional work so the engine composes motion from real systems, plus a vetted set of lightweight
3D/WebGL recipes (three.js, OGL etc.) an AI can paste and that actually run.

## Rules (all agents)
- Record what you actually observed/measured. Never invent durations, easings or versions.
- Library versions, sizes and CDN URLs must be VERIFIED (npm registry `https://registry.npmjs.org/<pkg>/latest`,
  bundlephobia, jsdelivr `https://data.jsdelivr.com/v1/package/npm/<pkg>`). Use exact versions, never `@latest`.
- Code you write must be self-contained, vanilla (no build step), work from a CDN (ESM via import map or
  `<script type="module">` from cdn.jsdelivr.net / unpkg / esm.sh with exact versions), respect
  `prefers-reduced-motion`, pause offscreen, and have a static fallback.
- Don't copy anyone's code verbatim; write your own implementation of the pattern. Short (<15 line) snippets for
  facts like an easing curve are fine.
- Polite fetching. Valid JSON only. Write to `research/motion/<file>.json` and validate with `python3 -m json.tool`.

## Shared vocabulary
- `level`: subtle | expressive | cinematic
- `trigger`: load | scroll-into-view | scroll-scrub | hover | click | cursor-move | page-transition | idle-loop
- `personality` tags: reuse words like calm, precise, technical, luxurious, editorial, playful, bold, loud, warm,
  organic, cinematic, minimal, energetic, crafted, quiet, fashion, product, friendly, dramatic
- `cost`: cpu/gpu/js weight estimate: tiny (<2KB, CSS) | small (<15KB) | medium (<60KB) | heavy (>60KB / WebGL)
