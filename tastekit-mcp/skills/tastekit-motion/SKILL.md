---
name: tastekit-motion
description: Use when adding animation, transitions, scroll effects, hover states, micro-interactions or 3D/WebGL (three.js, OGL, shaders) to a UI, or when choosing how much motion a page should have. Picks a motion system measured from award sites and 631 professional Webflow interactions, with tested vanilla/GSAP/CSS-native/WebGL recipes that are prefers-reduced-motion safe, and avoids AI motion habits (fade-up on everything, card lift on hover).
---

# TasteKit Motion

Motion is a spectrum: **none → subtle → expressive → cinematic**. AI motion is easy to spot: every block fades up 20–30px on scroll, cards lift with a shadow on hover, numbers count up from 0, gradient blobs float. Professional motion is a *system*: one easing, a short list of patterns, and 1–3 deliberate moments per page.

## How
1. **Get the motion DNA.** MCP `get_design_spec` (its Motion section), or `node ../tastekit-design/engine/cli.js spec … --motion <level>`. It picks, seeded per brand:
   - a **motion system** from [references/systems.md](references/systems.md), e.g. architectural single curve, fintech calm utility, agency cinematic, luxury slow reveal, kinetic type
   - 3–5 **patterns** with tested code, from [references/patterns.md](references/patterns.md)
   - 0–2 **signature moments** bound to a named section: the scroll behaviours visitors remember (see below)
   - an optional **WebGL signature** (cinematic, or expressive + futuristic/immersive briefs only)
2. **By hand:** pick one system, then its patterns at or below the brief's level. Fill any gap with one hover pattern (`micro`) and, for expressive+, one text or image reveal. List or fetch code with MCP `get_motion_recipes` or `engine/cli.js recipes [ids]`.
3. **Choose the lightest tool** from [references/tools.md](references/tools.md):
   - CSS scroll-driven animations and View Transitions before libraries
   - GSAP (3.x, all plugins free) for pins and timelines
   - Lenis only on cinematic storytelling pages
   - never AOS

## Motion stories (when the spec has a **Motion story** block)
A full section right after the hero where the scroll tells the product's story (ingredients into the bowl, a burger built layer by layer, a can turning through its flavours, a colourway slider, a film scrubbed on a canvas, a villa walked room by room). 21 recipes in 8 families in [references/stories.md](references/stories.md), each with the build, budget, honest asset list with image and video prompts (TasteKit plans assets, it never makes them), a no-AI version, a phone plan and a reduced-motion still. It is the page's one pinned mechanism: moments around it stay calm. See them all running in `motion-stories-lab/index.html` (repo root).

## Living backgrounds (when the spec's **Background** block says living)
A drifting colour field, a liquid gradient or silk folding on the GPU, a starfield, a dithered or ASCII field, a film under a scrim: the background catalog's living recipes ([../tastekit-imagery/references/backgrounds.md](../tastekit-imagery/references/backgrounds.md)). One per page, in one section, never with a WebGL hero signature, a motion story's section or a pinned moment; a WebGL surface the motion layer would pick (animated mesh gradient, noise field, flowing lines) is built as the living background instead. Mount it with the shared runtime: it starts near the screen, pauses off screen and in a hidden tab, caps fps (30, 24 on phones) and pixel ratio, keeps a CSS poster, and shows one still frame under reduced motion.

## Signature moments (optional)
Dependency-free recipes in [references/moments.md](references/moments.md), each owning ONE section. See them all running in `moments-lab/index.html` (repo root).
- `layered-rise`: an image rises from below and lands on two offset colour blocks that arrive a beat earlier (portfolios, studios, story sections). No pinning.
- `pinned-image-sequence` (photo stack): full-screen photos pinned; each new one wipes up over the last, tied continuously to the scroll, with caption, counter and progress line (travel, real estate, photographers).
- `counter-columns`: a three-column image wall whose middle column drifts against the outer ones. No pinning.
- `scrubbed-statement`: one big sentence pinned while its words light up as you scroll (manifesto / point of view).
- `hover-preview-index`: a big typographic list; hovering a row floats its image beside the pointer.
- `zoom-through-hero`: a framed hero photo grows to full-bleed as you scroll.
- `stacked-sticky-sections`: steps or features slide over each other like cards (pure CSS).
- `horizontal-rail`: the section pins and its row scrolls sideways. Narrow on purpose (menus, small product rows); never the default.

They're optional:
- Calm or minimal brands, and `subtle` or `none` motion, get **none** unless the user asks for one by name.
- `expressive` gets up to 2 and `cinematic` up to 3, each on a different section.
- **At most ONE moment per page pins the screen.** Two pinned sections make the scroll feel hijacked.
- Never put a moment on a section whose content can't carry it (3 weak photos, a slogan instead of a real statement).

## Rules (measured)
- **One easing per page.** Exits are faster than entrances.
- **Durations** (median of 631 Webflow interactions):
  - hovers 300–600ms
  - clicks 250–500ms
  - reveals 0.8–1.2s
  - UI feedback ≤ 300ms
- **Reveal 1–3 moments per page, not every section.** Award sites (BIG, Stripe, The Pudding) reveal almost nothing.
- **Above-the-fold content is visible on first paint.** Never fade it in from opacity 0 waiting for scroll. A load sequence is fine if the text stays readable.
- **Hover changes something inside a still frame:** label roll, fill sweep, image zoom 1.03–1.1 inside `overflow:hidden`, arrow swap. Don't lift the card with a shadow.
- **Loops:**
  - marquees at 20–40s linear, rotating badges at 10–20s
  - pause them offscreen
- **Animated properties:** only `transform`, `opacity`, `clip-path` and colour. Never `transition: all`.
- **Reduced motion:**
  - Hide content before animating only under `html.motion-ok`, which you set when `prefers-reduced-motion` is not `reduce`.
  - GSAP code goes inside `gsap.matchMedia('(prefers-reduced-motion: no-preference)')`.
  - Always include the global reduced-motion block.
- **WebGL:**
  - one per page
  - cap DPR at 2
  - pause offscreen and when the tab is hidden
  - render one static frame for reduced motion
  - CSS fallback when WebGL is unavailable
  - never the LCP element
- The audit flags `aos-fade-everything`, `reveal-everything`, `card-lift-hover`, `no-reduced-motion` and `transition-all`.

## Files
- [references/stories.md](references/stories.md): the motion stories catalog. 21 scroll-driven product stories in 8 families, with build, budget, asset prompts, phone and reduced-motion plans.
- [references/systems.md](references/systems.md): motion systems, real easings, measured stats and AI motion tells.
- [references/patterns.md](references/patterns.md): index of patterns by group (text, image, scroll, page, cursor, micro, ambient, webgl), each with measured params, code, fallback and when not to use it.
- [references/tools.md](references/tools.md): need → tool decisions, verified library versions and sizes, CSS-native recipes.
- [references/recipes.md](references/recipes.md): the directions' original signature recipes (terminal typewriter, sticker wobble…).
