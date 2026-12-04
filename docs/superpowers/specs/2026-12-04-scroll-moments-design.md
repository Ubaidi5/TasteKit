# Signature scroll moments (phase 3, step 3)

## Why
The motion layer exists (systems, 55 patterns, WebGL recipes), but it doesn't show up on pages. Three reasons:
- Five of the six example pages were built before it existed.
- The spec lists patterns without saying **where** they go.
- The memorable scroll behaviours Ubaid described don't exist yet:
  - a restaurant menu that turns horizontal;
  - a travel blog's featured images that take the full screen and change every ~3 scrolls, not every scroll.

Like visual styles, these moments are **optional**: a minimal site such as GoofyJin doesn't need one, while a
RingSix-type site can have one or two.

## Design
- **New data: `src/data/moments.ts`.** Hand-built, dependency-free recipes (vanilla JS + CSS), each tested in the
  browser. Each moment has:
  - the section slots it can own;
  - the niches and vibes it fits, and a minimum motion level;
  - HTML, CSS and JS;
  - mobile and reduced-motion behaviour;
  - tuning knobs.
- **The four moments:**
  1. `horizontal-rail`: the section pins and its row of items scrolls sideways (menu, products, work, gallery).
     On a phone or with reduced motion, it becomes a native swipe row with scroll-snap and no pinning.
  2. `pinned-image-sequence`: a full-screen image stage that changes image every N scroll steps. The default is
     `--scrolls-per-image: 3`, about 3 wheel notches (≈ 360px). It shows a counter and caption, and crossfades
     between images. With reduced motion, the images simply stack.
  3. `zoom-through-hero`: a framed hero image grows to full-bleed as you scroll. It uses CSS scroll-driven
     animation, with a small JS fallback.
  4. `stacked-sticky-sections`: sections slide over each other like cards. Pure CSS (`position: sticky`).
- **When moments are picked** (`pickMoments`, seeded, after layout):
  - Motion `none` or `subtle`: no moment, unless the brief asks for one by name ("horizontal scroll", "pinned
    gallery", "scroll story"…).
  - `expressive`: at most 1. `cinematic`: at most 2, on different sections.
  - A moment needs one of its slots on this page. Its score comes from niche fit, vibe fit and an explicit request,
    and a minimum score means some expressive pages get none.
  - When a moment pins a section, the GSAP pinned patterns are dropped from the motion list (only one pinned
    mechanism per page).
- **Spec:** a new **Signature moments** section names the exact section ("the *menu-list* section, built with the
  *Menu with dotted leaders* pattern"), then gives the recipe, the knobs, and the mobile and reduced-motion rules.
  The WebGL recipe is worded as "build it in the hero" for cinematic briefs, instead of "optional".
- **Skill and tool:** the `tastekit-motion` skill gets a moments reference. `get_motion_recipes` also accepts
  moment ids.
- **Non-goals:** no new WebGL recipes, and no change to motion systems.
