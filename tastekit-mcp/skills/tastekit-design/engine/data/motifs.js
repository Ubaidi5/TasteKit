// Graphic-language motifs, from research/imagery/motifs.json (seen on real brand sites:
// Tailwind hatch, Vercel/PostHog grain, Linear "Fig 0.1" labels, Floyd step numbers, Stumptown awning,
// Oatly graph paper + outlined cards, Tandem/Cobe tickers, Hinge Health overlapping panels…).
// Every brand gets one primary motif (+ at most one accent). Colours only from shade variables.
const hatch = (c, pct) => `background: repeating-linear-gradient(315deg, color-mix(in oklch, ${c} ${pct}%, transparent) 0 1px, transparent 0 50%) 0 0 / 10px 10px;`;
const dots = (c, pct, size = 16) => `background: radial-gradient(color-mix(in oklch, ${c} ${pct}%, transparent) 1px, transparent 1.5px) 0 0 / ${size}px ${size}px;`;
const NOISE = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='128' height='128'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`;
// Hand-drawn-looking contour rings (tileable 400×400), stroke recoloured with mask.
const TOPO = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='400' fill='none' stroke='%23000' stroke-width='1'%3E%3Cpath d='M200 70c70-4 128 40 132 104 5 70-52 128-126 132-76 4-138-46-138-112S130 74 200 70Z'/%3E%3Cpath d='M202 104c50-3 94 30 97 76 3 50-38 92-92 94-55 3-99-32-99-80s40-88 94-90Z'/%3E%3Cpath d='M204 140c32-2 60 20 62 50 2 32-24 58-58 60-35 2-63-21-63-51s25-57 59-59Z'/%3E%3Cpath d='M206 172c15-1 28 10 29 24 1 15-11 27-27 28-16 1-29-10-29-24s12-27 27-28Z'/%3E%3Cpath d='M-20 380c60-30 120-10 170 20M250 410c40-40 110-60 170-40M-10 20c40 20 90 10 120-20M300-10c20 40 70 60 110 50'/%3E%3C/svg%3E")`;
export const MOTIFS = [
    {
        id: "grain-overlay", name: "Film grain", role: "texture",
        what: "A fine monochrome noise over the page or the hero, barely visible: clean flat colour starts to feel printed.",
        personality: ["editorial", "analog", "warm", "crafted", "music", "coffee", "cinematic", "techy", "film", "moody", "night"],
        niches: ["developer-tool", "ai-product", "coffee-cafe", "music-artist", "restaurant", "photographer-portfolio", "creative-agency"],
        clashNiches: ["health-clinic", "kids-toys"], clashStyles: ["flat-design", "material-design", "neumorphism"],
        seenOn: ["Vercel", "PostHog"],
        where: "One fixed layer over the whole page (or only the hero and dark sections).",
        howMuch: "One grain layer per page; opacity ≤ .12 on light backgrounds (if you see it at arm's length on a phone, it's too strong).",
        slop: "Animated VHS grain with chromatic aberration; grain over text that makes it fuzzy.",
        css: `.grain::after { content: ""; position: fixed; inset: 0; z-index: 50; pointer-events: none; opacity: .08; mix-blend-mode: multiply;
  background-image: ${NOISE}; background-size: 128px; }
[data-theme="dark"] .grain::after { mix-blend-mode: screen; opacity: .06; }`,
        html: `<body class="grain">`,
        placeholderFill: `background-image: ${NOISE}; background-size: 128px; opacity: .25; mix-blend-mode: multiply;`,
    },
    {
        id: "hatch-stripes", name: "Diagonal hatch", role: "texture",
        what: "1px diagonal lines on a 10px pitch, like a technical drawing's 'reserved area'. Fills gutters, empty states and image placeholders.",
        personality: ["technical", "precise", "blueprint", "developer", "swiss", "architectural", "minimal"],
        niches: ["developer-tool", "saas", "architecture-studio", "ai-product", "fintech"],
        clashNiches: ["wedding", "beauty-skincare", "jewelry"], clashStyles: ["claymorphism", "neumorphism"],
        seenOn: ["Tailwind CSS"],
        where: "The side gutters outside the content column, behind code blocks, inside empty image slots.",
        howMuch: "Gutters plus one kind of placeholder. Never as a full-section background behind text.",
        slop: "Thick coloured candy stripes as section backgrounds.",
        css: `.hatch { ${hatch("var(--neutral-950)", 6)} }
[data-theme="dark"] .hatch { ${hatch("var(--neutral-50)", 10)} }
.hatch-gutters { background: linear-gradient(var(--bg), var(--bg)) center / min(1200px, 100% - 48px) 100% no-repeat,
  repeating-linear-gradient(315deg, color-mix(in oklch, var(--neutral-950) 6%, transparent) 0 1px, transparent 0 50%) 0 0 / 10px 10px; }`,
        placeholderFill: hatch("var(--primary-800)", 16),
    },
    {
        id: "dot-grid", name: "Dot grid / graph paper", role: "texture",
        what: "A field of 1px dots (or 1px graph lines) on a 16–24px pitch: the page becomes a sheet of notebook or engineering paper.",
        personality: ["technical", "playful", "notebook", "friendly", "precise", "edtech", "developer", "zine"],
        niches: ["developer-tool", "saas", "edtech", "creative-agency", "kids-toys", "ai-product"],
        clashNiches: ["jewelry", "hotel-travel", "law-consulting", "wedding"], clashStyles: ["glassmorphism", "liquid-glass", "aurora-ui"],
        seenOn: ["Tailwind CSS", "Oatly (graph paper with outlined cards)"],
        where: "Page or hero background; empty grid cells.",
        howMuch: "One background pattern per page; fade it out behind long text.",
        slop: "Glowing dots with a radial purple blob in the centre: the default AI SaaS hero.",
        css: `.dots { ${dots("var(--neutral-950)", 9)} }
.graph { background:
  linear-gradient(color-mix(in oklch, var(--neutral-950) 6%, transparent) 1px, transparent 1px) 0 0 / 20px 20px,
  linear-gradient(90deg, color-mix(in oklch, var(--neutral-950) 6%, transparent) 1px, transparent 1px) 0 0 / 20px 20px, var(--bg); }
.dots.fade, .graph.fade { mask-image: linear-gradient(to bottom, #000 40%, transparent); }`,
        placeholderFill: dots("var(--primary-800)", 28, 12),
    },
    {
        id: "visible-guides", name: "Visible grid guides", role: "structure",
        what: "The layout grid is drawn: hairlines at the container edges running the full page, a rule on top of every section, '+' marks where they cross.",
        personality: ["technical", "swiss", "precise", "architectural", "editorial", "minimal", "developer"],
        niches: ["developer-tool", "saas", "architecture-studio", "creative-agency", "ai-product"],
        clashNiches: ["kids-toys", "wedding", "beauty-skincare"], clashStyles: ["claymorphism", "glassmorphism", "neumorphism", "aurora-ui"],
        seenOn: ["Linear", "Vercel"],
        where: "A wrapper around all sections; one top rule per section.",
        howMuch: "One system of lines; don't mix with shadowed cards.",
        slop: "Glowing 'beam' lines animating along the grid on every section.",
        css: `.guides { max-width: 1200px; margin-inline: auto; border-inline: 1px solid var(--border); }
.guides > section { position: relative; border-top: 1px solid var(--border); }
.guides > section::before, .guides > section::after { content: ""; position: absolute; top: 0; width: 9px; height: 9px; translate: -50% -50%;
  background: linear-gradient(var(--neutral-400), var(--neutral-400)) center / 1px 100% no-repeat, linear-gradient(var(--neutral-400), var(--neutral-400)) center / 100% 1px no-repeat; }
.guides > section::before { left: 0; } .guides > section::after { left: 100%; }`,
        html: `<main class="guides"><section>…</section>…</main>`,
        placeholderFill: `background: linear-gradient(to bottom right, transparent calc(50% - .5px), color-mix(in oklch, var(--primary-800) 30%, transparent) 50%, transparent calc(50% + .5px)), linear-gradient(to top right, transparent calc(50% - .5px), color-mix(in oklch, var(--primary-800) 30%, transparent) 50%, transparent calc(50% + .5px));`,
    },
    {
        id: "figure-labels", name: "Figure labels", role: "label",
        what: "Small mono labels that number things like a technical document or catalogue: 'Fig. 0.1', '01 — Choose', 'No. 014'.",
        personality: ["editorial", "technical", "catalogue", "precise", "swiss", "minimal", "architectural", "developer"],
        niches: ["saas", "developer-tool", "architecture-studio", "furniture-home", "photographer-portfolio", "ai-product"],
        clashNiches: ["kids-toys"], clashStyles: [],
        seenOn: ["Linear ('Fig 0.1')", "Floyd ('01 - CHOOSE')"],
        where: "Top-left of figures, image captions, section headers.",
        howMuch: "Number one series per page (steps OR sections, not both).",
        slop: "Giant outlined '01 02 03' numerals on every feature card.",
        css: `.fig { font: 500 .75rem/1.2 var(--font-mono, ui-monospace, monospace); letter-spacing: .04em; color: var(--neutral-500); font-variant-numeric: tabular-nums; }
.fig b { font-weight: 500; color: var(--primary-600); }`,
        html: `<p class="fig"><b>Fig. 02</b> — Roasting drum, Lahore</p>`,
        placeholderFill: hatch("var(--primary-800)", 10),
    },
    {
        id: "ticker-tape", name: "Ticker tape", role: "divider",
        what: "A full-width band of big repeating words scrolling slowly sideways: the brand's real phrases, never generic values.",
        personality: ["loud", "playful", "streetwear", "festival", "bold", "gen-z", "energetic", "fun", "coffee", "music"],
        niches: ["coffee-cafe", "restaurant", "fashion-ecommerce", "event-conference", "music-artist", "fitness-gym", "creative-agency"],
        clashNiches: ["law-consulting", "health-clinic", "fintech"], clashStyles: ["neumorphism", "liquid-glass"],
        seenOn: ["Tandem", "Cobe"],
        where: "Between two sections, or as the top announcement band.",
        howMuch: "One per page (two on long shop pages). Never stacked, never alongside a logo marquee.",
        slop: "'INNOVATION • QUALITY • TRUST'; three marquees on one page.",
        css: `.ticker { overflow: hidden; background: var(--primary-500); color: var(--primary-50); padding-block: .6em; font: 600 clamp(1.5rem, 4vw, 3rem)/1 var(--font-display); }
.ticker-track { display: flex; width: max-content; animation: ticker 32s linear infinite; }
.ticker-track span { padding-inline: .6em; white-space: nowrap; }
@keyframes ticker { to { transform: translateX(-50%); } }
.ticker:hover .ticker-track { animation-play-state: paused; }
@media (prefers-reduced-motion: reduce) { .ticker-track { animation: none; } }`,
        html: `<div class="ticker" aria-label="Fresh roast every Tuesday, Single origin, Open till 11"><div class="ticker-track" aria-hidden="true">
  <span>Fresh roast every Tuesday ✦</span><span>Single origin ✦</span><span>Open till 11 ✦</span>
  <span>Fresh roast every Tuesday ✦</span><span>Single origin ✦</span><span>Open till 11 ✦</span>
</div></div>`,
        placeholderFill: `background: repeating-linear-gradient(90deg, color-mix(in oklch, var(--primary-800) 14%, transparent) 0 2px, transparent 2px 24px);`,
    },
    {
        id: "awning-scallop", name: "Shop awning", role: "divider",
        what: "A shopfront awning across the top of the hero: brand-coloured stripes ending in a scalloped edge. Instantly 'neighbourhood shop'.",
        personality: ["retro", "warm", "playful", "neighbourhood", "friendly", "coffee", "fun", "cheerful", "vintage"],
        niches: ["coffee-cafe", "restaurant", "kids-toys"],
        clashNiches: ["saas", "law-consulting", "architecture-studio", "developer-tool", "fintech", "health-clinic"], clashStyles: ["glassmorphism", "liquid-glass", "aurora-ui", "material-design"],
        seenOn: ["Stumptown Coffee"],
        where: "The top edge of the hero (or a seasonal banner).",
        howMuch: "Once per page.",
        slop: "Awning + bunting + chalkboard texture together.",
        css: `.awning { height: clamp(48px, 7vw, 88px);
  background: repeating-linear-gradient(90deg, var(--primary-600) 0 40px, var(--secondary-100) 40px 80px);
  -webkit-mask: radial-gradient(circle at 20px 0, #000 20px, transparent 20.5px) 0 100% / 40px 20px repeat-x, linear-gradient(#000, #000) 0 0 / 100% calc(100% - 20px) no-repeat;
          mask: radial-gradient(circle at 20px 0, #000 20px, transparent 20.5px) 0 100% / 40px 20px repeat-x, linear-gradient(#000, #000) 0 0 / 100% calc(100% - 20px) no-repeat; }`,
        html: `<div class="awning" aria-hidden="true"></div>`,
        placeholderFill: `background: repeating-linear-gradient(90deg, color-mix(in oklch, var(--primary-600) 30%, transparent) 0 20px, transparent 20px 40px);`,
    },
    {
        id: "outlined-cards", name: "Outlined cards and tags", role: "structure",
        what: "Flat cards with a 2px dark outline (no shadow, small radius) and small coloured tag pills, like a zine or Oatly's graph-paper pages.",
        personality: ["playful", "editorial", "zine", "bold", "friendly", "gen-z", "quirky", "rebellious", "fun"],
        niches: ["restaurant", "coffee-cafe", "creative-agency", "edtech", "kids-toys", "nonprofit"],
        clashNiches: ["jewelry", "hotel-travel", "beauty-skincare", "wedding"], clashStyles: ["glassmorphism", "liquid-glass", "neumorphism", "aurora-ui", "material-design"],
        seenOn: ["Oatly", "Gumroad"],
        where: "Every card, image frame and the nav frame.",
        howMuch: "The outline system everywhere or nowhere.",
        slop: "Offset shadows + rainbow pastel cards + emoji on every card.",
        css: `.card-o { border: 2px solid var(--neutral-950); border-radius: 4px; background: var(--neutral-50); }
.tag { display: inline-block; padding: 2px 8px; border: 1.5px solid var(--neutral-950); border-radius: 999px;
  font: 600 .7rem/1.4 var(--font-body); text-transform: uppercase; letter-spacing: .04em; background: var(--secondary-200); color: var(--neutral-950); }
.tag:nth-of-type(2n) { background: var(--primary-200); }`,
        placeholderFill: dots("var(--neutral-950)", 22, 14) + ` outline: 2px solid var(--neutral-950); outline-offset: -2px;`,
    },
    {
        id: "overlapping-panels", name: "Overlapping rounded panels", role: "structure",
        what: "Sections are big rounded panels that slide up over the previous one, so the page reads as a stack of soft sheets in brand tints.",
        personality: ["soft", "friendly", "calm", "wellness", "trustworthy", "modern", "healthy", "approachable"],
        niches: ["health-clinic", "fintech", "saas", "edtech", "nonprofit", "beauty-skincare"],
        clashNiches: ["architecture-studio", "law-consulting", "music-artist"], clashStyles: ["neubrutalism", "flat-design"],
        seenOn: ["Hinge Health"],
        where: "Section containers.",
        howMuch: "4–5 panel colour changes per page at most.",
        slop: "Everything rounded at 24px (buttons, images, badges) with soft shadows.",
        css: `.panel { --r: clamp(24px, 4vw, 40px); position: relative; border-radius: var(--r) var(--r) 0 0; margin-top: calc(-1 * var(--r)); padding-block: calc(var(--r) + 48px) 64px; background: var(--neutral-50); }
.panel:nth-of-type(3n + 1) { background: var(--primary-50); }
.panel.is-deep { background: var(--primary-900); color: var(--primary-50); }`,
        placeholderFill: `background: radial-gradient(120% 80% at 0 100%, color-mix(in oklch, var(--primary-300) 45%, transparent), transparent 60%);`,
    },
    {
        id: "halftone", name: "Halftone", role: "texture",
        what: "Shapes or photo areas rendered as dots of varying size, like newsprint. One ink on a pale tint.",
        personality: ["zine", "print", "pop", "bold", "music", "loud", "retro", "rebellious", "poster", "graphic"],
        niches: ["music-artist", "event-conference", "fashion-ecommerce", "creative-agency"],
        clashNiches: ["health-clinic", "law-consulting", "jewelry", "wedding"], clashStyles: ["glassmorphism", "liquid-glass", "neumorphism"],
        seenOn: ["Record-label and festival sites (print-inspired)"],
        where: "One accent area: behind a cut-out, a section corner, empty image slots.",
        howMuch: "One halftone area per screen.",
        slop: "Halftone on every photo plus comic speech bubbles.",
        css: `.halftone { background: radial-gradient(circle, var(--primary-700) 34%, transparent 36%) 0 0 / 7px 7px;
  -webkit-mask-image: linear-gradient(135deg, #000 10%, transparent 75%); mask-image: linear-gradient(135deg, #000 10%, transparent 75%); }`,
        placeholderFill: `background: radial-gradient(circle, color-mix(in oklch, var(--primary-700) 55%, transparent) 34%, transparent 36%) 0 0 / 7px 7px; -webkit-mask-image: linear-gradient(135deg, #000, transparent 85%); mask-image: linear-gradient(135deg, #000, transparent 85%);`,
    },
    {
        id: "polaroid-prints", name: "Prints on a table", role: "mark",
        what: "A few small photos treated as physical prints: white border, thicker bottom, slight rotation, overlapping on a surface.",
        personality: ["personal", "scrapbook", "warm", "nostalgic", "friendly", "romantic", "handmade", "coffee"],
        niches: ["wedding", "coffee-cafe", "restaurant", "nonprofit", "hotel-travel"],
        clashNiches: ["saas", "fintech", "law-consulting", "developer-tool"], clashStyles: ["glassmorphism", "liquid-glass", "material-design"],
        seenOn: ["Independent cafés and wedding photographers"],
        where: "The story/about section or a gallery teaser.",
        howMuch: "One cluster of 3–5 prints per page.",
        slop: "Every image tilted with tape on all four corners.",
        css: `.prints { display: flex; justify-content: center; padding: 24px; }
.print { width: min(40vw, 220px); padding: 8px 8px 28px; background: #fff; box-shadow: 0 1px 2px color-mix(in oklch, var(--neutral-950) 18%, transparent), 0 8px 20px -12px color-mix(in oklch, var(--neutral-950) 30%, transparent);
  rotate: var(--r, -2deg); margin-inline: -18px; }
.print:nth-child(2) { --r: 3deg; translate: 0 12px; } .print:nth-child(3) { --r: -4deg; }
.print img { display: block; width: 100%; aspect-ratio: 1; object-fit: cover; }`,
        placeholderFill: `background: linear-gradient(var(--neutral-50), var(--neutral-50)) 8px 8px / calc(100% - 16px) calc(100% - 36px) no-repeat, var(--primary-100);`,
    },
    {
        id: "registration-marks", name: "Registration marks", role: "label",
        what: "Small '+' marks or corner ticks at grid intersections and image corners, borrowed from print crop marks.",
        personality: ["technical", "print", "swiss", "precise", "architectural", "editorial", "developer"],
        niches: ["developer-tool", "saas", "architecture-studio", "creative-agency", "photographer-portfolio"],
        clashNiches: ["kids-toys", "wedding", "beauty-skincare"], clashStyles: ["claymorphism", "neumorphism", "aurora-ui"],
        seenOn: ["Vercel", "Swiss-style studio sites"],
        where: "Only where lines meet: image corners, section corners on a visible grid.",
        howMuch: "Never as scattered decoration.",
        slop: "Crosshairs floating randomly with no grid.",
        css: `.crop { position: relative; }
.crop::before, .crop::after { content: ""; position: absolute; width: 14px; height: 14px; pointer-events: none; border: 0 solid var(--neutral-400); }
.crop::before { top: -8px; left: -8px; border-top-width: 1px; border-left-width: 1px; }
.crop::after { bottom: -8px; right: -8px; border-bottom-width: 1px; border-right-width: 1px; }`,
        placeholderFill: `background: linear-gradient(var(--primary-700), var(--primary-700)) center / 1px 18px no-repeat, linear-gradient(var(--primary-700), var(--primary-700)) center / 18px 1px no-repeat;`,
    },
    {
        id: "dotted-leaders", name: "Dotted leaders", role: "label",
        what: "A dotted line joining a label to its value: menu item … price, spec … value.",
        personality: ["classic", "editorial", "menu", "heritage", "warm", "coffee", "precise", "calm", "timeless"],
        niches: ["restaurant", "coffee-cafe", "hotel-travel", "law-consulting", "furniture-home"],
        clashNiches: ["music-artist"], clashStyles: [],
        seenOn: ["Printed menus and price lists (classic restaurants)"],
        where: "Menus, spec tables, price lists.",
        howMuch: "Only in label/value lists.",
        slop: "Dotted leaders in navigation or feature lists.",
        css: `.leader-row { display: flex; align-items: baseline; gap: .5em; }
.leader-row .leader { flex: 1; border-bottom: 1.5px dotted var(--neutral-400); translate: 0 -.3em; }
.leader-row .val { font-variant-numeric: tabular-nums; color: var(--neutral-900); }`,
        html: `<p class="leader-row"><span>Cortado</span><span class="leader"></span><span class="val">Rs 650</span></p>`,
        placeholderFill: `background: linear-gradient(90deg, color-mix(in oklch, var(--primary-800) 30%, transparent) 50%, transparent 50%) 0 70% / 6px 1.5px repeat-x;`,
    },
    {
        id: "tabular-rules", name: "Index rules", role: "structure",
        what: "Content laid out as an index: full-width hairlines between rows, columns for title, year, type; images appear on hover, not in rows.",
        personality: ["editorial", "swiss", "archive", "minimal", "architectural", "precise", "serious", "calm"],
        niches: ["architecture-studio", "creative-agency", "photographer-portfolio", "law-consulting", "music-artist", "designer-portfolio"],
        clashNiches: ["kids-toys", "beauty-skincare"], clashStyles: ["claymorphism", "neumorphism"],
        seenOn: ["BIG (Bjarke Ingels Group)", "studio indexes"],
        where: "Project index, schedule, team list, release list.",
        howMuch: "It's a layout: keep images out of the rows (preview on hover).",
        slop: "Zebra-striped bordered table with an icon on every row.",
        css: `.index { list-style: none; margin: 0; padding: 0; border-bottom: 1px solid var(--border); }
.index li { display: grid; grid-template-columns: 2fr 1fr 1fr 80px; gap: 1rem; padding: .9rem 0; border-top: 1px solid var(--border); }
.index li:hover { background: var(--neutral-100); }
.index .meta { color: var(--neutral-500); font-variant-numeric: tabular-nums; }
@media (max-width: 700px) { .index li { grid-template-columns: 1fr auto; } .index li > :nth-child(3) { display: none; } }`,
        placeholderFill: `background: repeating-linear-gradient(to bottom, transparent 0 23px, color-mix(in oklch, var(--primary-800) 22%, transparent) 23px 24px);`,
    },
    {
        id: "stamp-seal", name: "Static stamp", role: "label",
        what: "A round seal with text around the edge that carries a real fact ('Est. 2013', 'Roasted in Lahore', a certification). Static by default.",
        personality: ["craft", "heritage", "playful", "handmade", "warm", "coffee", "vintage", "crafted"],
        niches: ["coffee-cafe", "restaurant", "fashion-ecommerce", "kids-toys", "beauty-skincare", "furniture-home"],
        clashNiches: ["fintech", "health-clinic", "law-consulting", "saas"], clashStyles: ["glassmorphism", "liquid-glass"],
        seenOn: ["Craft coffee and bakery brands"],
        where: "Near the hero CTA, on one product image corner, or in the footer.",
        howMuch: "One per page. Don't spin it: the rotating badge is now a drop-in template cliché.",
        slop: "A spinning 'SCROLL DOWN • SCROLL DOWN' ring in the hero corner.",
        css: `.stamp { width: 112px; aspect-ratio: 1; color: var(--primary-700); }
.stamp text { font: 600 8.5px var(--font-body); letter-spacing: .12em; text-transform: uppercase; fill: currentColor; }
.stamp circle { fill: var(--primary-100); stroke: currentColor; stroke-width: 1; }`,
        html: `<svg class="stamp" viewBox="0 0 100 100" role="img" aria-label="Roasted in Lahore since 2013">
  <circle cx="50" cy="50" r="49"/><path id="stamp-arc" d="M50 50 m-38 0 a38 38 0 1 1 76 0 a38 38 0 1 1 -76 0" fill="none"/>
  <text><textPath href="#stamp-arc" textLength="236" lengthAdjust="spacing">Roasted in Lahore • Since 2013 •</textPath></text>
  <text x="50" y="55" text-anchor="middle" style="font-size:14px;letter-spacing:0">✦</text>
</svg>`,
        placeholderFill: `background: radial-gradient(circle at 85% 18%, transparent 22px, color-mix(in oklch, var(--primary-700) 40%, transparent) 23px 24px, transparent 25px);`,
    },
    {
        id: "hand-drawn-marks", name: "Hand-drawn marks", role: "mark",
        what: "A loose marker stroke under a whole phrase, or a hand-drawn arrow pointing at the CTA. Drawn once, on view.",
        personality: ["handmade", "friendly", "playful", "warm", "kids", "fun", "approachable", "cheerful"],
        niches: ["kids-toys", "edtech", "nonprofit", "restaurant", "coffee-cafe"],
        clashNiches: ["jewelry", "law-consulting", "architecture-studio", "fintech"], clashStyles: ["glassmorphism", "liquid-glass", "material-design"],
        seenOn: ["Kids' and education brands"],
        where: "Under one phrase in the hero or beside the main CTA.",
        howMuch: "One mark per screen, three per page at most. Under a whole phrase, never one styled word.",
        slop: "A squiggle under a word in every heading.",
        css: `.scribble { position: relative; display: inline-block; }
.scribble svg { position: absolute; left: -2%; bottom: -.35em; width: 104%; height: .5em; overflow: visible; }
/* No vector-effect: non-scaling-stroke here. With it, Chromium measures the dash in screen pixels and ignores
   pathLength="1", so the line only drew about 60% of the way. */
.scribble path { fill: none; stroke: var(--primary-500); stroke-width: 3; stroke-linecap: round;
  stroke-dasharray: 1; stroke-dashoffset: 1; animation: draw 1s .3s var(--ease, ease-out) forwards; }
@keyframes draw { to { stroke-dashoffset: 0; } }
@media (prefers-reduced-motion: reduce) { .scribble path { animation: none; stroke-dashoffset: 0; } }`,
        html: `<span class="scribble">open every morning<svg viewBox="0 0 200 12" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" d="M2 8c40-6 90-7 130-3 22 2 44 1 66-3"/></svg></span>`,
        placeholderFill: `background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 60'%3E%3Cpath d='M10 45c20-30 40 10 60-15s20-20 20-20' fill='none' stroke='%23000' stroke-opacity='.25' stroke-width='2' stroke-linecap='round'/%3E%3C/svg%3E") center / 60% no-repeat;`,
    },
    {
        id: "organic-blobs", name: "Flat organic shapes", role: "mark",
        what: "One or two large, flat, irregular shapes in brand tints behind a product or portrait. Flat fills only: no blur, no gradient.",
        personality: ["soft", "friendly", "organic", "wellness", "playful", "calm", "warm", "cute"],
        niches: ["beauty-skincare", "kids-toys", "health-clinic", "edtech", "coffee-cafe"],
        clashNiches: ["architecture-studio", "law-consulting", "developer-tool"], clashStyles: ["neubrutalism", "flat-design"],
        seenOn: ["Skincare and kids' brands"],
        where: "Behind a cut-out product or portrait, or the hero subject.",
        howMuch: "Two per screen at most.",
        slop: "Blurred purple/blue gradient blobs (filter: blur(80px)): the #1 AI landing-page tell.",
        css: `.blob { position: absolute; z-index: -1; width: min(70%, 520px); aspect-ratio: 1; background: var(--primary-100);
  border-radius: 42% 58% 63% 37% / 41% 44% 56% 59%; }
.blob.is-alt { background: var(--secondary-100); border-radius: 58% 42% 38% 62% / 55% 38% 62% 45%; }`,
        placeholderFill: `background: radial-gradient(60% 55% at 40% 60%, color-mix(in oklch, var(--primary-300) 60%, transparent) 99%, transparent);`,
    },
    {
        id: "wavy-divider", name: "Scalloped edge", role: "divider",
        what: "Section boundaries drawn as a scallop or zig-zag in the next section's colour, instead of a straight line.",
        personality: ["playful", "retro", "friendly", "warm", "fun", "cute", "cheerful"],
        niches: ["kids-toys", "restaurant", "coffee-cafe", "wedding"],
        clashNiches: ["saas", "developer-tool", "law-consulting", "architecture-studio", "fintech"], clashStyles: ["glassmorphism", "liquid-glass", "material-design"],
        seenOn: ["Kids' and bakery brands"],
        where: "The top edge of 1–3 coloured sections.",
        howMuch: "One edge style; three edges per page at most.",
        slop: "Smooth sine waves between every section (the 2018 template look).",
        css: `.scallop-top { position: relative; background: var(--primary-100); }
.scallop-top::before { content: ""; position: absolute; left: 0; right: 0; top: -15px; height: 16px; background: inherit;
  -webkit-mask: radial-gradient(circle at 16px 16px, #000 15.5px, transparent 16px) 0 0 / 32px 16px repeat-x;
          mask: radial-gradient(circle at 16px 16px, #000 15.5px, transparent 16px) 0 0 / 32px 16px repeat-x; }`,
        placeholderFill: `background: radial-gradient(circle at 12px 0, color-mix(in oklch, var(--primary-600) 25%, transparent) 11px, transparent 12px) 0 0 / 24px 24px;`,
    },
    {
        id: "topographic-lines", name: "Contour lines", role: "texture",
        what: "Irregular contour rings like a map, as a quiet backdrop for places, routes and origins.",
        personality: ["outdoor", "exploratory", "adventurous", "travel", "nature", "calm", "earthy", "rugged"],
        niches: ["hotel-travel", "fitness-gym", "automotive", "nonprofit", "real-estate", "coffee-cafe"],
        clashNiches: ["jewelry", "beauty-skincare", "law-consulting"], clashStyles: ["neubrutalism", "claymorphism"],
        seenOn: ["Outdoor and travel brands"],
        where: "One hero backdrop, or a map/origin section.",
        howMuch: "One section.",
        slop: "Contours behind dense text; neon contours.",
        css: `.contours { position: relative; isolation: isolate; }
.contours::before { content: ""; position: absolute; inset: 0; z-index: -1; background: var(--primary-300); opacity: .45;
  -webkit-mask: ${TOPO} 0 0 / 400px; mask: ${TOPO} 0 0 / 400px; }`,
        placeholderFill: `background: var(--primary-400); opacity: .35; -webkit-mask: ${TOPO} center / 300px; mask: ${TOPO} center / 300px;`,
    },
];
export function getMotif(id) {
    return MOTIFS.find((m) => m.id === id);
}
export function motifCss(m) {
    return m.css;
}
