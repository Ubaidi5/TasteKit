# Visual styles — research brief and cross-style findings

Eleven optional visual "flavours" the engine can apply when a prompt asks for one (or offer as an option).
None of them is a default. A minimalist coffee site should not get glass; a techy AI brand might.

Files: `glassmorphism`, `minimalism`, `neumorphism`, `claymorphism`, `neubrutalism`, `bento-grid`,
`liquid-glass`, `aurora-ui`, `skeuomorphism`, `flat-design`, `material-design` (`<id>.json`, same schema).

## Method

- Followed `research/BRIEF.md`: real sites first, values pulled from page source, no invented data,
  patterns recorded (not designs copied), a few polite requests per site, blocked sites skipped.
- Live CSS was fetched with a small script that downloads the HTML and up to 8 linked stylesheets and greps
  declarations (`backdrop-filter`, `box-shadow`, radii, gradients, custom properties). Values in
  `observedCss` were copied from those files. `verified: true` means the value came from page source,
  official source code, or the fetched article text. `verified: false` means a gallery, a Dribbble concept,
  a JS-only page, or a page known only from search summaries.
- Official specs were read from source, not from memory:
  - Apple HIG Materials and Color, via the JSON behind developer.apple.com.
  - Material 3 tonal roles, surface containers, core-palette chroma, shapes, state layers, elevation,
    motion and type scale, from `material-color-utilities` and the `material-web` tokens.
  - Microsoft Acrylic rules, from Microsoft Learn.
- Write-ups used: CSS-Tricks, Smashing, LogRocket, HYPE4, Josh Comeau, NN/g (glassmorphism,
  neobrutalism, flat design), kube.io and Frontend Masters (Liquid Glass).
- Blocked or empty: aesop.com (403), the Themesberg demo (429, so its GitHub source was used instead),
  bentogrids.com (rendered only in JS), and m3.material.io (rendered only in JS, so the source code was
  used instead).

Verified references per style (with CSS or spec values):

| Style | Refs | Verified |
| --- | --- | --- |
| glassmorphism | 8 | 8 |
| liquid-glass | 7 | 6 |
| skeuomorphism | 6 | 6 |
| aurora-ui | 6 | 5 |
| minimalism | 7 | 5 |
| bento-grid | 6 | 4 |
| claymorphism | 6 | 4 |
| neubrutalism | 6 | 4 |
| material-design | 6 | 4 |
| flat-design | 6 | 4 |
| neumorphism | 5 | 3 |

Thin spots:
- **Claymorphism:** no live production site with clay CSS was found. Its CSS refs are the tutorials and
  libraries from HYPE4, the people who named it. Real brands use clay as 3D illustration.
- **Neumorphism:** its live demo rate-limited the fetch, so its kit values come from the repo.

## How every recipe expresses colour

Every recipe uses only `--primary-50…950`, `--secondary-50…950` and `--neutral-50…950`, plus
`color-mix(in oklch, <shade> N%, transparent)` for alpha. Each recipe has a light and a dark block.
The one exception is the flat-design focus yellow (`#ffdd00`). It is brand-independent on purpose,
following the GOV.UK and NHS pattern.

## Cross-style findings (colour first)

1. **Every style has a "where saturation lives" rule. It is the main thing that separates them.**

   | Style | Where saturation lives |
   | --- | --- |
   | glassmorphism, liquid-glass, aurora | Behind the UI: blobs, photos, glow. The panels and controls are neutral. |
   | minimalism | One accent (links or CTA) plus photography. |
   | bento | Rationed per tile: one brand tile and 1-2 tinted tiles; the rest neutral. |
   | flat, neubrutalism | Big solid fields; brutalism also uses black ink. |
   | claymorphism, skeuomorphism | In the touchable objects (buttons, chips), with hue-matched shading. |
   | neumorphism | Nowhere, except the active state and the CTA. |
   | Material | Assigned by role. Primary gets the most, secondary is deliberately muted, neutrals carry a hint of the hue. |

   The engine should store this as a per-style "saturation budget" rather than as palettes.

2. **Glass-type styles need high fill opacity in light mode, and a solid fallback.**
   - Real sites use neutral fills of 72-92% (Apple 80%, rising to 88-92% without blur; Arc 82-84%).
     The 10-25% white of Dribbble-style glass does not survive real content.
   - Pair blur with `saturate(150-180%)` so the colour behind shows as a tint.
   - Dark glass is black at 60-90% with a white 6-14% hairline and a 15% inset top highlight (Raycast).
   - Never use brand-coloured text on glass. Microsoft Acrylic says this outright, and Apple Liquid Glass
     colours only the *background* of the primary action, never the label.
   - In this family, brand colour appears in one place: a solid or "stained" primary CTA.

3. **Shadows and edges should be hue-matched shades, not grey alpha.** Clay (HYPE4, LogRocket),
   skeuomorphism (Comeau's edge at hue 340 with lightness 16-32%), neumorphism (#e6e7ee → #b8b9be) and
   flat lips (GOV.UK #0f7a52 → #083d29, NHS #007f3b → #00401e) all darken the element's own hue. In scale
   terms:
   - A flat button lip is the step +200 darker than the fill (600 → 800).
   - A skeuomorphic side edge is the 800-950 steps.
   - A clay outer shadow is primary-700 at about 30%.
   - Generic `rgba(0,0,0,.25)` shadows are the clearest sign of the sloppy versions.

4. **The tonal pair is the most reusable colour move: a very light tint background with a very dark
   text step of the same hue.**
   - Apple's bento tiles pair rgb(255,242,244) with rgb(51,0,0), and rgb(245,255,246) with rgb(0,43,3).
   - Material containers pair tone 90 with tone 10.
   - In TasteKit shades this is `X-50` or `X-100` background with `X-900` or `X-950` text, which inverts
     to `X-950` with `X-100` in dark mode.
   - It adds colour without loud saturation, and it works in bento, Material, flat bands and minimalism.
   - Related finding from Material: in light mode, "primary" is the dark tone-40 step (about 600-700),
     not the bright seed. The bright seed belongs in containers, the FAB and blobs.

5. **Most styles tolerate two hues, and the secondary hue needs a defined relationship to primary.**
   - Aurora blends cleanly only with analogous hues. Complementary blobs meet as mud, so keep them
     apart or keep one small; Stripe puts orange only at the far edge.
   - Material derives *secondary* from the primary hue at low chroma (16), places tertiary at hue +60°,
     and tints neutrals with the primary hue at chroma 4-8.
   - Neubrutalism and flat tolerate 2-3 bold hues because black ink or strict roles keep them in order.
     NN/g recommends 2-3.
   - Neumorphism and minimalism tolerate one hue.
   - **Recommendation for the colour engine:** record the hue angle between primary and secondary.
     - If secondary is more than about 90° away, demote it to a small accent in aurora and glass
       backdrops.
     - In Material mode, map it to *tertiary* and derive M3-secondary from primary.
     - Always generate neutrals with a hint of the primary hue.

## Other cross-style findings

- **Accent vs full.** Every shipped example uses glass, liquid glass, neumorphism, clay and
  skeuomorphism on a few elements (nav, one control cluster, the CTA), not on whole pages. Default these
  styles to "accent" intensity. Minimalism, flat, bento, brutalism and Material work as full-page
  systems.
- **Dark mode changes the recipe, not only the colours:**
  - Gumroad softens brutalist ink borders to 35% alpha in dark mode.
  - Clerk's dark aurora glows sit at only 3-8% alpha.
  - Clay elements must stay lighter than the page.
  - Neumorphism needs larger offsets.
  - Material dark surfaces are tone 6, not black.
- **Focus states have to come from outside the style.** Shadow-based styles (neumorphism, clay, glass)
  cannot show focus, so every recipe adds a solid outline. Flat 2.0 uses the GOV.UK/NHS yellow focus
  (background #ffdd00 or #ffeb3b, with a dark 4px underline).
- **Liquid Glass on the web is progressive enhancement.** SVG refraction in `backdrop-filter` works only
  in Chromium. Even apple.com still ships plain `saturate(180%) blur(20px)` glass. Ship blur plus a
  specular rim as the baseline.
- **Combination matrix** (from the files): glass, liquid glass and aurora form one family and pair well
  with bento and minimalism. Brutalism and flat form another family. Neumorphism, clay and skeuomorphism
  form a third. Mixing families (glass with brutal, or skeuomorphic with aurora) is the most common
  incoherent "AI collage".

## Sloppy-version tells (for the audit)

- Violet-pink-cyan blobs with a white 20% glass card and a centred gradient headline.
- Six near-equal dark bento tiles with gradient-glow borders and icons in rounded squares.
- Neumorphic grey on grey.
- Brutalist borders with soft shadows and Inter everywhere.
- The Material baseline purple #6750A4 left unchanged.
- `rgba(0,0,0,.25)` shadows on coloured objects.
- Brand-coloured text on translucent surfaces.
