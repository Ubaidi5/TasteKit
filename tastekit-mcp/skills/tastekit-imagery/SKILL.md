---
name: tastekit-imagery
description: Use when choosing, sourcing or placing photos and images on a website or UI, deciding how many images a page needs, styling images (grayscale, duotone, grain, frames, arch/pill crops), adding placeholder images, or giving a brand its own graphic language (grain, hatch, dot grid, ticker, stamps, contour lines…), or choosing the background a page or section sits on (paper grain, gradient mesh, aurora, shader gradients, starfield, blueprint, spotlight, glass, terrazzo, marble, photo or video under a wash). Plans an image budget measured on 46 real homepages, hot-links free photos with no API key (Unsplash, Pexels, Openverse), and adds branded placeholders the user can swap later.
---

# TasteKit Imagery

Generic AI pages have the wrong number of images: a photo in every section, an image on every feature card, a wall of unrelated stock. Real homepages pick one or two image-heavy moments and leave 30–50% of sections with no photo. TasteKit plans the images the way an art director would.

## How
1. Get the plan: MCP `get_imagery` (it's also inside `get_design_spec`), or `node ../tastekit-design/engine/cli.js imagery --product "…" --vibe "…"`. It gives you:
   - **A budget:** editorial images for this kind of site (shops 6–12, software 1–6, hotels and restaurants 8–15, care 4–12, portfolios 0–3 plus the work itself). Product and project tiles don't count, because they are the content.
   - **A shot list:** per section, how many photos, what each shows, a search query and the aspect ratio. Sections with no photo are named too. Carry those with type, colour and the motif.
   - **One treatment** (full colour, warm grade, black & white to colour, brand duotone, cinematic scrim, grain, tinted wells) and **one frame** (hard, soft, arch, pill, inset), as CSS in brand shades.
   - **A graphic language:** one primary motif and at most one accent, with CSS, placement and how much to use.
2. **Source photos without keys:**
   - Search Unsplash and hot-link `images.unsplash.com/photo-…?w=&h=&fit=crop&crop=entropy&q=70&auto=format`. Skip Unsplash+.
   - Fall back to Pexels, then to Openverse or Wikimedia for real places. The full procedure and verified URL formats are in [references/photos.md](references/photos.md).
3. **Mark every image for swapping:** `<figure class="ph t-… f-…" data-replace="hero: dawn over Hunza valley, wide"><img alt="…" …></figure>`. Users build the UI first and change photos later.
4. **No photo yet, or one fails to load?** Render the branded placeholder from the plan: a brand tint, the motif, and the data-replace label. Never grey boxes, picsum or emoji.

## Rules
- Exactly one hero medium: one photo, one video, one product cut-out, one UI render, or type-only. Strong brands often open with type only.
- Photos never illustrate words literally (a handshake for "partnership", a lightbulb for "ideas").
- Large grids of images appear only when each tile is a real item (product, project, location) with a caption or price.
- Use one treatment and one frame for every photo on the page. Mixing styles is a slop tell.
- Motifs:
  - One background motif per brand, behind content at 5–12% opacity.
  - Avoid blurred gradient blobs and glowing dot-grid heroes, the most recognisable AI-landing-page looks.
  - Avoid a spinning "scroll down" badge.

## Backgrounds (the surface under the sections)
The spec's **Background** block names one surface for the page: 24 recipes in 8 families in [references/backgrounds.md](references/backgrounds.md) (MCP `get_background_catalog`, CLI `backgrounds [id]`). Which wins: the background the user names, else the surface of a style they asked for (aurora, glass), else the primary motif when it is a texture (grain, dot grid, halftone, contours; then the motif IS the surface, not a second texture), else a quiet surface by niche, feel and palette. Every recipe reads only the palette tokens, names its scrim so text keeps 4.5:1, and has a phone plan. At most one living (animated) background per page, in one section, with the shared runtime (lazy start, pause off screen, fps and pixel-ratio caps, CSS poster, one still frame for reduced motion). See them all live, recoloured across five palettes, in `backgrounds-lab/index.html` (repo root).

See [references/motifs.md](references/motifs.md) for the 18 motifs (with real sites, CSS, placement and slop versions).
