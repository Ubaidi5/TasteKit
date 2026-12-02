# TasteKit design research — shared brief

## Why this exists
TasteKit is an MCP server + set of Claude skills that help AI build UI that does NOT look AI-generated.
Its current output still looks "AI": same few font pairings (Cormorant Garamond + Manrope, Inter, Playfair + DM Sans…),
same hero layouts. We are building modular skills (typography, layout, color, motion, imagery/copy, niche playbooks)
so that different users in different niches get genuinely different, well-designed UI.

Your research becomes the data those skills are built from. Concrete, specific, verified data beats long prose.

## Sources (in priority order)
1. **Real, live websites** in the niche — the best source. Open their HTML with WebFetch and extract the REAL fonts
   (Google Fonts `<link>` URLs, `@font-face` family names, Typekit/Adobe kits, `font-family` in CSS), colours
   (CSS custom properties / hex values) and section structure. Record what you actually saw.
2. Curated galleries of shipped sites: awwwards.com, godly.website, land-book.com, siteinspire.com, lapa.ninja,
   onepagelove.com, saaslandingpage.com, fontsinuse.com (great for typography), httpster.net, minimal.gallery.
3. dribbble.com and behance.net search/tag pages (may be JS-heavy; use what WebFetch returns). Treat as
   concept inspiration only — note when a pattern is "Dribbble-only" and would not survive a real build.
4. WebSearch to discover sites ("best <niche> website design 2025 awwwards", "<niche> brand site fontsinuse").

## Rules
- Do NOT copy anyone's design, text or images. Record PATTERNS and PRINCIPLES, plus factual data (font names, hex values, section order).
- Never invent data. If you could not verify a font from the page source, put it under `unverified` or omit it.
- Fonts we RECOMMEND must be free to use (Google Fonts, Fontshare, or OFL/open-source). If a real site uses a paid font,
  record it in `observed` and give a free look-alike.
- Be specific: "hero = full-bleed product photo, headline bottom-left at 9vw, nav overlaid in white" — not "nice hero".
- Polite fetching: a few requests per site, no crawling, respect failures (skip a site that blocks you).
- Aim for 8–12 real reference sites per niche, with at least 5 having verified fonts.

## Output: one JSON file per niche at `research/niches/<id>.json`
```json
{
  "id": "coffee-cafe",
  "name": "Coffee shop / café",
  "aliases": ["coffee", "cafe", "roastery", "tea house"],
  "audienceExpectations": "What visitors of this kind of site want to see/do, in 2–3 sentences.",
  "references": [
    {
      "name": "Site name", "url": "https://...", "source": "awwwards|godly|land-book|live|dribbble|behance|…",
      "fonts": { "display": "Font", "body": "Font", "other": [], "verified": true },
      "palette": ["#hex", "#hex"],
      "whatMakesItDistinct": "1–2 specific sentences",
      "layoutNotes": "Section order + notable layout moves"
    }
  ],
  "sections": {
    "mustHave": ["menu", "location & hours"],
    "niceToHave": [],
    "typicalOrder": ["hero", "…"]
  },
  "layoutPatterns": [
    { "id": "kebab-case", "name": "…", "description": "precise description a developer can build from", "seenOn": ["Site name"] }
  ],
  "typography": {
    "observed": [ { "display": "…", "body": "…", "site": "…" } ],
    "trends": ["e.g. condensed grotesk headlines in all caps", "…"],
    "recommendedPairings": [
      { "display": "free font", "body": "free font", "source": "google|fontshare|other", "why": "…", "personality": ["…"] }
    ],
    "avoid": ["fonts/treatments that are clichéd for this niche, and why"]
  },
  "color": {
    "observedPalettes": [ { "site": "…", "colors": ["#…"], "mood": "…" } ],
    "principles": ["…"],
    "avoid": ["…"]
  },
  "imagery": ["photo/illustration styles that work, with specifics"],
  "motion": { "typicalLevel": "none|subtle|expressive|cinematic", "patterns": ["…"] },
  "copyVoice": { "tones": ["…"], "patterns": ["headline structures that work, described not copied"], "avoid": ["…"] },
  "components": ["niche-specific components, e.g. menu with dotted leaders, size picker, booking widget"],
  "cliches": ["what generic/AI versions of this niche always do — the slop to avoid"],
  "conversion": ["what actually drives the primary action in this niche"],
  "sources": ["every URL you used"]
}
```
Validate your JSON (e.g. `python3 -c "import json;json.load(open('file'))"`) before finishing.
