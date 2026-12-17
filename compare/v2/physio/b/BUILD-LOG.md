# Build log: Harkat Physiotherapy (without TasteKit)

- Built one self-contained `index.html` (inline CSS/JS, Google Fonts Fraunces + Manrope): sticky header, hero, facts strip, clinic vs home-visit cards, treatments, 5-step first visit, team, prices, patient quotes, visit/contact, closing CTA, footer, plus a sticky WhatsApp/Call bar on phones.
- Palette: warm paper background, deep teal for trust, clay/terracotta accent; a wave line ("harkat" = movement) is the wordmark motif, drawn in SVG and reused in the hero, team monograms and CTA.
- Home visits get equal weight with the clinic (side-by-side cards, hero badge), since that is the brief's differentiator.
- Only CLIENT.md facts are used; copy that implied unstated claims was cut back. All 5 client photos are hotlinked from Unsplash; no other images.
- Visible [REPLACE] tags: portraits of Dr. Sana Mirza and Dr. Hina Qureshi (shown as monograms), email, Google Maps embed/link (an SVG illustrated map stands in), payment methods.
- Responsive breakpoints at 1100/960/640/360px; checked no horizontal scroll at 1440, 390 and 320px. Reduced motion: scroll reveals and smooth scroll are turned off.
- Check round fixes: step connector overran the last step, hero badge wrapped, footer wordmark was greyed out.
- Tools: Write/Edit, python3 (text replacements, PIL to slice screenshots), Node + Playwright Chromium for screenshots and overflow/image-load checks (`_check/1440.png`, `_check/390.png`).
