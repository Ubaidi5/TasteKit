# Build log: Rehman & Siddiqui Advocates (without TasteKit)

- One self-contained `index.html`: inline CSS/JS, Google Fonts (Fraunces serif for headings, Manrope sans for body). No framework.
- Palette: deep ink green with a brass accent on warm paper. The aim was quiet and trustworthy, not flashy. Wordmark is "R&S" in a brass outline box plus the firm name.
- Sections: sticky header with a mobile menu; a split hero (library photo, "Book a consultation" and "Call" buttons, confidential / Urdu or English / fixed-fee facts); family and property practice lists; an approach band (statue photo); partners (both portraits, only the facts given); a 4-step process with the signing photo and where to send documents; fixed fees (Rs 10,000 / 18,000) plus the written case-fee quote; an honest "why no reviews" note (Bar Council rules); the office address and hours (corridor photo); a closing booking band; and a footer.
- Honesty: only CLIENT.md facts. No reviews, ratings or stats. The missing items are visible [REPLACE] tags: the WhatsApp number, the map link and the privacy notice link.
- Responsive from 320 to 1440px: grids collapse at 1080, 960 and 640px, and the hero image stacks under the copy on mobile. Overflow was checked by script and scrollWidth equals the viewport width at all three sizes.
- Motion: only a light fade-up on scroll. It is turned off under prefers-reduced-motion, and the content stays visible without JS.
- Check: Playwright and Chromium screenshots at 1440, 390 and 320px are in `_check/`. Fixed after the check: the fee price wrapped ("Rs" on its own line) and the mobile-menu CTA text had low contrast.
- Tools: the Write tool for the HTML, a small python replace for the fixes, and Node + Playwright scripts in the scratchpad for screenshots and the overflow check.
