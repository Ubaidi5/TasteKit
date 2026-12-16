# Build log: Lahore custom-cake bakery (without)

- Built one self-contained `index.html` (inline CSS/JS, Google Fonts: Fraunces, Manrope, Noto Nastaliq Urdu). It has a hero, an occasions marquee, a 4-step "how to order" section beside a CSS WhatsApp chat mockup, occasion cards, a placeholder gallery, a WhatsApp order builder, practical info, review placeholders, a "find us" section with an SVG map placeholder, an FAQ (details/summary) and a final CTA.
- Palette draws on Lahore's red-brick and sandstone: brick red, cream, rose, pistachio and saffron. WhatsApp green is used only for the order buttons.
- Type: a high-contrast Fraunces serif (italic accents) for an artisanal, studio feel. Two short Urdu lines in Nastaliq give local warmth.
- No photos: the hero cake, card icons and gallery tiles are inline SVG (one `<symbol>` recoloured with CSS variables). Gallery tiles carry visible [REPLACE] photo labels.
- Honesty: the name, number, address, hours, notice period, payment, delivery, flavours, prices and reviews are all visible yellow `[REPLACE]` tags. The chat is labelled as an example, and there are no stats or ratings.
- Main feature: the order form builds a live preview of the message and opens `wa.me/?text=…`. The `WA_NUMBER` constant in the script is marked [REPLACE].
- Responsive from 320 to 1440px using grid and clamp() type. Under `prefers-reduced-motion` all animation stops: the marquee, the sprinkles, the candle flicker and scroll reveals.
- Check: Playwright/Chromium at 1440, 390 and 320 (scrollWidth equals the viewport width). After the check I fixed the hero sprinkle overlapping the headline on mobile, a wrapped placeholder in the checklist, the small card icons and the alignment of the Urdu line. Screenshots are in `_check/`.
- Tools: Write tool, `node -e` with Playwright, and Python PIL to split the screenshots for review (the temporary parts were deleted).
