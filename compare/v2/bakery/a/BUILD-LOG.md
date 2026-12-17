# Build log: Sheereen Bakers (without)

- Built a single-file landing page (`index.html`, inline CSS/JS, Google Fonts Fraunces + Outfit) for Sheereen Bakers, Gulberg II, Lahore.
- Sections: sticky header with WhatsApp CTA, hero with arched photo collage and "since 2011" sticker, occasions band, four occasion cards (office parties drawn in SVG, since no photo was given), price list, 5-step "how to order", a WhatsApp message builder, daily counter, story timeline (2011 / 2016), the three client quotes, photo gallery, visit card with hours, footer.
- Palette: warm cream paper, cocoa ink, rose and pistachio accents, butter highlights. It's meant to feel like a home bakery rather than a chain. Serif italics carry the warmth, a clean sans keeps prices and hours legible.
- Conversion focus: every main CTA opens wa.me/923214455712. The order builder turns occasion, date, guests, pickup/delivery and idea into a prefilled WhatsApp message, and warns when a date is under 3 days away.
- Honesty: only CLIENT.md facts and photos (hotlinked Unsplash URLs with crop params). The one gap, a map pin, is a visible [REPLACE] placeholder.
- Responsive from 320 to 1440 (grids collapse, icon-only header CTA under 420px, floating WhatsApp bar on mobile that appears after the hero CTA scrolls away). Reduced motion turns off the marquee, reveal animations and smooth scroll.
- Check: Playwright/Chromium screenshots at 1440 and 390 in `_check/`. No horizontal overflow (scrollWidth == clientWidth). Lazy images needed a scroll pass before the full-page capture. Floating bar verified in a real viewport.
- Commands: `node` with `require('playwright')` (script kept in the scratchpad), Python/PIL to slice screenshots for review.
