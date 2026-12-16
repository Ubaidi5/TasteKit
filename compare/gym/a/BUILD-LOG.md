# Build log: Karachi strength & conditioning gym (one-page)

- Built `index.html`: a single self-contained page (inline CSS/JS, Google Fonts only), sections: sticky nav, hero, lift ticker, training pillars, how-it-works steps + sample week, three monthly plans, "the floor" gallery, member quotes, FAQ, visit + enquiry form, footer.
- Look: industrial "chalk and iron". Near-black and warm chalk surfaces, one signal-orange accent, plus a highlighter-yellow used only for [REPLACE] markers so placeholders are impossible to miss.
- Type: Archivo variable (condensed via font-stretch for big uppercase headlines) and IBM Plex Mono for labels, numbering and data.
- No photos: hero barbell/rack, gallery tiles, icons and map are inline SVG drawings. Each gallery tile is captioned "[REPLACE: photo]".
- Honesty: no name, prices, address, phone, hours, reviews or stats were invented. All are visible [REPLACE] markers. Member quotes are empty placeholder cards, and the sample week is labelled as an example.
- Responsive from 320 to 1440 with grid collapse points at 1080, 920, 640 and 380px, plus a mobile menu. Reduced motion stops the ticker, the bar-lift animation, scroll reveals and smooth scroll.
- The enquiry form validates name and phone, then shows a "not connected yet [REPLACE]" message. Plan buttons preselect the plan in the form.
- Check: Node + Playwright Chromium screenshots at 1440, 390 and 320 (full page and sections) in `_check/`. Also measured document scrollWidth (no horizontal scroll). One fix came out of it: headline width now uses font-stretch instead of font-variation-settings, so the condensed cut actually renders. The brand [REPLACE] tag is now kept visible on mobile.
