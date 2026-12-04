# Imagery + graphic language (phase 3, step 4)

## Why
Pages need real images, but too many images read as AI slop (a stock-photo wall, a photo in every card). Ubaid's
constraints:
- Images are hot-linked from the web by the AI that builds the page. No API keys, and the MCP never fetches.
- TasteKit is a plug-and-play open-source MCP.
- Users build the UI first and swap the images later.
- Each brand also needs its own graphic language, so the page has identity before real photos arrive.

## Research (in progress, `research/imagery/`)
- `budgets.json`: content-image counts per homepage across about 30 real sites, plus hero types, aspect ratios and
  treatments.
- `sources.json`: hot-link URL formats verified by fetching (Unsplash, Pexels, Wikimedia…), licences, how an AI
  finds a photo without a key, and failure modes.
- `motifs.json`: 20–30 graphic motifs seen on real brand sites, with colour usage in shades, placement, how much
  is too much, and the slop version.
- The existing `research/webflow` already holds imagery and treatment notes for 30 templates.

## Design
- **An imagery plan in the DNA** (seeded, per brand):
  - **Budget:** a min–max number of content images for the page, from the niche group's measured range, lowered
    for quiet or type-led directions.
  - **Shot list:** per section slot, how many images (often 0), the subject (from the niche's imagery research and
    the section pattern), a search query, an aspect ratio and the crop. Sections with no images are named
    explicitly.
  - **Treatment:** ONE for the whole page (full colour, warm grade, grayscale with colour on hover, duotone in
    brand shades, dark scrim, or grain). It comes from the colour system, mood and niche, as a CSS recipe using
    shade variables.
  - **Frame:** one image shape: hard rectangle, small radius, arch, circle/pill cut-out, or inset frame.
- **Sourcing procedure** (instructions for the AI, no keys):
  - Search the free source and hot-link its CDN URL with explicit size and crop parameters.
  - Every image gets a descriptive `alt` and a `data-replace="<slot>: <what the real photo should show>"`, so the
    user can swap it later.
  - If the AI has no web access, or a photo fails to load, a graphic-language placeholder frame appears. Never grey
    boxes or picsum.
- **Graphic language in the DNA:** one primary motif and at most one accent motif, seeded from niche, vibe, style
  and direction. Each motif has tested SVG/CSS that uses shade variables, a fixed place on the page (hero backdrop,
  divider, image frame, placeholder, label), and a "how much" rule.
- **Spec:** the Imagery section is replaced by the plan (budget, shot list, treatment CSS, frame, sourcing,
  placeholder) plus a Graphic language section.
- **Tools:**
  - New MCP tool `get_imagery` (brief → plan + motifs).
  - New CLI command `imagery`.
  - New skill `tastekit-imagery`; the orchestrator mentions it.
- **Non-goals:**
  - The MCP doesn't download or proxy images.
  - No image-generation APIs.
  - No new lint rules.
