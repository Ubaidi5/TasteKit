# TasteKit research round 2 — Webflow templates

## Why
TasteKit builds UI that must not look AI-generated. Round 1 (niche sites) helped, but pages still read ~60% "AI".
The biggest giveaway is TYPOGRAPHY: every AI headline is the same 4–6 words with one word in thin serif italic
and the rest bold sans ("Coffee that *feels* like home"). Also: same colour logic (one accent on beige/near-black),
same section rhythm. We need hard data from professionally designed, shipped templates so the engine composes
from real systems instead of model habits.

Webflow templates (webflow.com/templates) are made by professional designers and each has a live preview
at `<slug>.webflow.io`. Their CSS is static and public (`cdn.prod.website-files.com/.../*.css` or
`assets.website-files.com/...`), so exact values can be read.

## Method
1. Open the category page `https://webflow.com/templates/category/<category>` (or WebSearch
   "webflow template <category>") and choose **5 templates**. Prefer highly rated / popular ones, but make the 5
   DIFFERENT from each other (light vs dark, serif vs sans, minimal vs loud). Skip ones that are obviously generic.
2. For each: find the live preview URL (template page → "Preview" link, usually `https://<slug>.webflow.io`).
   WebFetch the home page HTML. Find the main CSS file link in `<head>` and WebFetch it too. Read Google Fonts /
   `@font-face` / Typekit links.
3. Record **exact values** from CSS (font-family, font-size incl. vw/clamp/em, font-weight, letter-spacing,
   line-height, text-transform, colours, radii, max-width, section padding). Map Webflow classes to roles
   (h1 / hero heading / eyebrow / body / nav / button / caption / big numbers).
4. Study the HEADLINES: how many words, how many lines, sentence case vs caps, punctuation, is there ANY mixed
   style (italic word, colour word, outlined word)? If emphasis exists, HOW is it done? How do they create
   hierarchy WITHOUT the italic-word trick (size jumps, weight, case, tracking, colour, position, numerals,
   rules, mono labels…)? Record the structure, not the copy: e.g. `"2 words, all caps, 1 line, 160px, tracking -0.04em"`.
   You may quote at most 3–4 words of a headline as an example.
5. Study COLOUR as a system: every token with hex + role + rough share of the page (e.g. "bg 70%", "accent 3%,
   only on buttons and one stat"). How many hues? Is there an accent at all? Do sections change background?
   Dark/light alternation? Are images the colour?
6. Study LAYOUT: section order, hero composition (exact), grid columns, alignment habits, density, borders/rules,
   radius, image treatment, how cards look (or no cards), footer style, nav style.
7. Note 3–6 **distinctive decisions** that make it look human-designed, and anything that DOES look template-y.
8. Never invent. If a value couldn't be read, omit it. If a site blocks you, pick another template.
   A few requests per site only.

## Output: `research/webflow/<category-id>.json`
```json
{
  "category": "portfolio-agency",
  "sourcePage": "https://webflow.com/templates/category/...",
  "templates": [
    {
      "name": "Template name",
      "templateUrl": "https://webflow.com/templates/html/...",
      "previewUrl": "https://xxx.webflow.io",
      "designer": "if shown",
      "mood": "3-6 words",
      "theme": "light|dark|mixed",
      "typography": {
        "families": [{ "family": "Name", "source": "google|fontshare|typekit|custom|system", "role": "display|body|mono|accent", "weights": [400, 500] }],
        "roles": {
          "h1":      { "family": "", "size": "e.g. 8.5vw / clamp(...) / 120px", "weight": 500, "lineHeight": "0.9", "tracking": "-0.04em", "case": "none|upper|lower", "style": "normal|italic" },
          "h2":      {}, "h3": {}, "eyebrow": {}, "body": {}, "bodyLarge": {}, "nav": {}, "button": {}, "caption": {}, "bigNumber": {}
        },
        "scaleRatio": "approx h1/body ratio, e.g. 9x",
        "headlines": [{ "where": "hero|section", "words": 3, "lines": 2, "case": "", "emphasis": "none | how", "example": "max 4 words" }],
        "hierarchyDevices": ["how hierarchy is made without italic-word trick"],
        "notes": ""
      },
      "color": {
        "tokens": [{ "hex": "#", "role": "bg|surface|text|muted|accent|border|inverse", "share": "~70%" }],
        "hueCount": 2,
        "accentUsage": "where and how much",
        "sectionBackgrounds": "e.g. all same / alternates dark-light / one inverted band",
        "imageryRole": "images carry the colour? duotone? b/w?",
        "notes": ""
      },
      "layout": {
        "sections": ["nav: ...", "hero: exact composition", "..."],
        "grid": "e.g. 12-col, 20px gutter, max-width 1440 / full-bleed",
        "radius": "0 | 4px | 24px | pill",
        "borders": "hairlines? where",
        "spacing": "section padding values",
        "cards": "how cards look, or none",
        "nav": "", "footer": "", "imagery": ""
      },
      "distinctive": ["decision that makes it feel human-designed"],
      "templateyBits": ["things that still feel generic"]
    }
  ],
  "categoryPatterns": {
    "typography": ["patterns repeated across 3+ of the 5"],
    "color": [],
    "layout": [],
    "antiSlop": ["concrete rules an AI could follow to look like these and not like AI"]
  }
}
```
Valid JSON only (no comments). Be dense and specific.
