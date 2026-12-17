// The stats catalog. Stats (numbers, key figures, impact, metrics, track record, "by the numbers") is the section
// where a business proves something with a count: years open, patients treated, homes sold, uptime, money raised,
// meals served. The AI default is four icon cards in a row, "10K+ Happy Customers", "99% Satisfaction", "24/7
// Support", "50+ Countries", each counting up from zero, with no source and no date. Real sites pick the numbers
// that only they can say, set them in the shape that fits what the number is (a total, a change, a share, a
// trend, a place, a grade) and say where each one comes from. Each recipe is that shape, how the figures are
// arranged, what moves, what it needs from the client, the honesty it owes, and its phone plan.
// Studied from Dribbble shots (25 searches: stats section, numbers section, impact numbers, key metrics,
// counter section, achievements, milestones timeline, results numbers, case study results, nonprofit impact,
// fintech stats, saas metrics, clinic stats, real estate stats, about us numbers, stats mobile…), looked at
// closely on contact sheets, plus the stats patterns in the layout library and the niche studies.
//
// Rules that hold for every recipe:
//  - Only numbers the client can stand behind, each with its unit, its period or date, and its source when it is
//    a claim ("4.8 on Google from 1,240 reviews, March 2026"). No number: no section.
//  - No fake precision and no fake roundness: "about 12,000" or "12,400" if that's the count, never "10K+" as a
//    habit and never "99.9%" unless it was measured.
//  - Say what the number means in the buyer's words ("patients seen", not "touchpoints").
//  - Three to four figures beat eight. One true number beats four filler ones.
//  - Count-up animation at most once, never on figures that are dates, ratings or percentages under 10.
export const STATS_PHONE_LAYOUTS = {
    stack: "One column: each figure whole (number, unit, label, source) before the next, with a hairline between; the strongest figure first.",
    "grid-2": "Two columns of figures (2×2 for four), each number sized so the longest one fits its half on one line; the source line under the grid.",
    "swipe-row": "The figures or tiles become a horizontal scroll-snap row: each about 80% of the screen wide so the next peeks, with a count.",
    rows: "Label on the left, number on the right, one row per figure with a hairline between, like a statement; long labels wrap, numbers never do.",
    tabs: "A segmented control of 44px tabs (by year, city or audience) sits above the figures; tapping swaps the set in place, the layout never jumps.",
    "chart-first": "The chart is redrawn for a portrait frame (fewer ticks, labels inside the bars or under the chart), then the key figures as a short list under it.",
};
/** Rules every stats section follows on phones, whatever its recipe. */
export const STATS_PHONE_RULES = [
    "Every number stays on one line: size it to the longest figure (clamp, or 12–16cqi), never let '1,284,000' break after a comma.",
    "The unit and period stay with the number ('12,400 patients a year'), never in a tooltip or a footnote off-screen.",
    "Four figures become a 2×2 grid or a stack, never four squeezed columns; five or more become rows (label left, number right).",
    "The source and date sit right under the figures in 13px, still readable; never dropped on phones to save space.",
    "Charts are redrawn for the portrait frame: fewer gridlines, direct labels instead of a legend, the key value written out as text under the chart.",
    "Tabs, switches and map pins are 44px+ targets; tooltips become taps that open a line of text, never hover-only.",
    "Count-ups run once when the figure is half on screen, start from ~80% of the value (never from 0) and finish within 1.2s; with reduced motion the final number shows at once.",
    "Nothing scrolls sideways unless it is a deliberate swipe row with the next tile peeking and a count.",
    "Big numbers use tabular figures and the display face; labels stay 14–15px, never shrunk to fit beside the number.",
];
/** The phone rules in one line, for the spec (the full list is in the catalog and the layout skill's stats.md). */
export const STATS_PHONE_SUMMARY = "numbers on one line sized to the longest; unit and period beside the number; four figures as 2×2 or a stack, five+ as rows; the source stays under the figures; charts redrawn for portrait with direct labels; tabs and pins 44px+, no hover-only tooltips; count-ups once, final number at once with reduced motion; no sideways scroll except a peeking swipe row.";
/** Honesty rules every stats section keeps. */
export const STATS_HONESTY_RULES = [
    "Every figure has its unit and its period or date ('since 2009', 'in 2025', 'last 90 days').",
    "Claims about others (ratings, rankings, benchmarks, savings) name their source and date, and a benchmark says how it was measured.",
    "No fake precision ('99.99%' that wasn't measured) and no reflex rounding ('10K+'): write the real count, or 'about' and a round number.",
    "Totals that change (raised, served, members) say when they were last updated; a live number shows its timestamp.",
    "A chart starts its value axis at zero unless it says it doesn't, and never stretches a small change to look big.",
    "No number, no section: a business without figures it can stand behind gets a story or a proof section instead.",
];
export const STATS_FAMILIES = [
    { id: "row", name: "A row of figures, done right", idea: "Three or four figures side by side, but set like type, not like icon cards: ruled numerals, a bar docked on the hero, a head beside a grid, a switch between sets." },
    { id: "said", name: "Numbers said plainly", idea: "Fewer figures, more weight: one number set across the page, numbers inside a paragraph with footnotes, a statement of rows like an annual report." },
    { id: "results", name: "Before and after", idea: "The number is a change: what it was, what it is now and how long it took, or a client's logo with the one result they got." },
    { id: "charts", name: "Charts as proof", idea: "When the shape matters more than the total: a growth line with its moments marked, bars against the alternatives, where the money goes, how close the goal is." },
    { id: "time", name: "Numbers over time", idea: "The figures are a history: a line of years with a count at each, or the founding year set huge with what has happened since." },
    { id: "pictures", name: "Numbers on pictures", idea: "The figure sits on the thing it counts: photo tiles, a map of places, drawn units that fill up, a spec strip over the product." },
    { id: "live", name: "Live numbers", idea: "Numbers read from the product right now: a status board with its uptime bars, or one total that keeps ticking with its timestamp." },
    { id: "scores", name: "Scores from others", idea: "Figures other people gave: review scores with their platform and count, grades from inspectors and raters with their date." },
];
export const STATS_RECIPES = [
    // ---------------- row ----------------
    {
        id: "ruled-row",
        family: "row",
        name: "Ruled numerals",
        summary: "Three or four numbers set huge in the display face across one row, split by full-height hairlines, each with a two-line label and a footnote mark; the sources sit in one small line under the row.",
        show: "type",
        interaction: "count",
        stage: "light",
        needs: ["numbers"],
        images: 0,
        holds: [3, 4],
        layers: ["the page", "a top and bottom rule across the content width", "vertical hairlines between figures", "per figure: number, unit, label, footnote mark", "the sources line"],
        head: "A small label ('Since 2009') and one sentence on the left above the row, or no head at all when the hero just made the claim.",
        figure: "The number at 88–120px with its unit smaller beside it ('12,400 patients'), a 2-line label in the buyer's words under it, a superscript footnote mark that points to the sources line.",
        grid: "Content width 12/12; 3 or 4 equal columns split by 1px rules; numbers share a baseline; 64–96px of air above and below the rules.",
        type: "Numbers in the display face, light or regular weight, tabular figures, tight tracking (−0.04em); labels 15–16px; sources 13px.",
        colour: "Ink on paper; rules at 20% ink; the accent only on the footnote marks or not at all.",
        honesty: "Each footnote names the source and date; a count that keeps growing says 'to March 2026'.",
        mobile: {
            layout: "grid-2",
            order: ["label and sentence", "the figures as a 2×2 grid with rules between", "the sources line"],
            items: "Numbers at 44–52px so the longest fits half the screen; labels 14px under each.",
            visual: "No picture.",
            keep: ["the rules", "the footnote marks and sources"],
            drop: ["the full-height vertical rules (one cross of rules in the 2×2 instead)"],
            tap: "Nothing to tap; footnote marks link to the sources with a 44px hit area.",
            tablet: "Four columns kept, numbers 64px.",
            watch: "A 120px number in a quarter column wraps at the comma; size to the longest figure.",
        },
        motion: "Numbers ease up once from ~80% of their value (900ms, ease-out, never from 0) when the row is half on screen; the rules draw left to right first.",
        a11y: "A <dl> with each figure as <dt> label / <dd> number, or each number in its own <p> with the label after it; the count-up only changes text after it has been read once (aria-hidden on the animating copy, the real value in a visually-hidden span).",
        wireframe: `SINCE 2009          Four clinics, one standard of care.
──────────────────────────────────────────────────────
 12,400¹        │ 4          │ 96%²         │ 11 min³
 patients seen  │ clinics in │ would come   │ average
 in 2025        │ Lahore     │ back         │ wait
──────────────────────────────────────────────────────
¹ clinic records 2025 · ² survey of 1,180 patients, Jan 2026 · ³ booked visits, Q4 2025`,
        bestFor: ["health-clinic", "law-consulting", "architecture-studio", "real-estate", "creative-agency", "edtech", "hotel-travel", "automotive"],
        personality: ["calm", "editorial", "confident", "honest", "minimal"],
        avoidWhen: "The numbers are small or ordinary ('3 doctors'); set in 120px type they look like filler.",
        studiedFrom: "Editorial stats rows with hairline dividers and oversized light numerals; clinic and studio pages with footnoted figures instead of icon cards.",
    },
    {
        id: "hero-docked-bar",
        family: "row",
        name: "Bar docked on the hero",
        summary: "A solid panel of three or four figures straddles the bottom edge of the hero photo, half on the picture and half on the page, so the proof is the first thing under the headline.",
        show: "cards",
        interaction: "count",
        stage: "photo",
        needs: ["numbers"],
        images: 0,
        holds: [3, 4],
        layers: ["the hero photo above", "the page below", "one rounded panel overlapping both by half its height", "per figure: number, label, hairline between"],
        head: "No head of its own: the hero's headline is the head; the panel is the hero's footnote.",
        figure: "Number at 44–56px, label 14px under it on one or two lines; an optional small icon only if it names something (a tooth, a key), never a generic check.",
        grid: "Panel 10/12 wide, centred, 140–170px tall, overlapping the hero's bottom edge by half; figures in equal columns with 1px rules between; 24–32px radius.",
        type: "Numbers in the display face, tabular; labels in the body face 14px.",
        colour: "Panel in paper over a dark photo or in the brand colour over a light one; numbers in ink, labels at 70% ink.",
        honesty: "These are the first numbers anyone reads: use the four the client can prove, with a 'Figures from 2025' line inside the panel's edge.",
        mobile: {
            layout: "grid-2",
            order: ["hero (its own phone plan)", "the panel as a 2×2 grid overlapping the photo's bottom by 40px", "the date line"],
            items: "Numbers 32–36px, labels 13px; rules as a cross.",
            visual: "The hero photo's bottom edge; the panel overlaps by 40px only.",
            keep: ["all four figures", "the overlap"],
            drop: ["icons"],
            tap: "Nothing to tap.",
            tablet: "Panel full width minus gutters, four columns.",
            watch: "A panel that overlaps by half covers the hero's subject on phones; overlap 40px only.",
        },
        motion: "The panel rises 24px into place after the hero loads (400ms); numbers count once.",
        a11y: "The panel is a list in the hero's landmark; numbers read with their labels; the photo's alt doesn't repeat the figures.",
        wireframe: `┌──────────────── hero photo ────────────────┐
│  Homes in DHA, sold honestly.               │
│  [ Book a valuation ]                       │
│   ┌───────────┬───────────┬───────────┬─────┴─────┐
└───│ 1,140     │ 27 years  │ 38 days   │ 9 offices │
    │ homes sold│ in DHA    │ avg. sale │ Lahore,   │
    │ since 1999│           │ 2025      │ Karachi   │
    └───────────┴───────────┴───────────┴───────────┘`,
        bestFor: ["real-estate", "health-clinic", "hotel-travel", "law-consulting", "automotive", "fitness-gym"],
        personality: ["confident", "trustworthy", "established", "clear", "premium"],
        avoidWhen: "The hero has no photo, or already carries numbers of its own.",
        studiedFrom: "Real-estate and clinic heroes with a white stats panel overlapping the photo's bottom edge; property sites with years, homes sold and offices in one bar.",
    },
    {
        id: "head-beside-grid",
        family: "row",
        name: "Head beside a 2×2",
        summary: "The section head on the left (a claim, two lines of proof, one link), and four figures in a ruled 2×2 grid on the right, each with a one-line label and its period.",
        show: "type",
        interaction: "count",
        stage: "light",
        needs: ["numbers"],
        images: 0,
        holds: [4, 4],
        layers: ["the page", "head column", "a 2×2 grid split by one cross of hairlines", "per cell: number, label, period"],
        head: "A two-line claim in the display face ('Built for shops that never close') with a paragraph and a text link to the case studies.",
        figure: "Number at 64–80px, label 16px under it, the period in 13px mono ('2025, all customers').",
        grid: "Head 5/12; grid 6/12 with a 1/12 gap; cells equal, 48px padding, a cross of 1px rules (no outer border).",
        type: "Head in the display face 44–56px; numbers in the same face, tabular; periods in mono caps.",
        colour: "Ink on paper; one cell may sit on a tint of the accent to mark the headline figure.",
        honesty: "The period line under each figure is not optional; mix totals and rates only if each says which it is.",
        mobile: {
            layout: "grid-2",
            order: ["head and paragraph", "the 2×2 grid", "the text link"],
            items: "Numbers 40–44px; the period line stays.",
            visual: "No picture.",
            keep: ["the cross of rules", "periods"],
            drop: [],
            tap: "Text link with a 44px hit area.",
            tablet: "Head above the grid, grid full width.",
            watch: "The head column's paragraph runs long beside the grid; on phones it goes above, not between.",
        },
        motion: "Cells fade up in reading order (60ms apart); numbers count once.",
        a11y: "The grid is a <dl>; the tinted cell isn't the only marker (its label says 'Most of all').",
        wireframe: `Built for shops      │ 18,600         │ Rs 2.1 bn
that never close.    │ shops on Bahi  │ billed a month
                     │ 2026           │ Feb 2026
We started with one  ├────────────────┼──────────────
cloth shop in Faisal-│ 99.95%         │ 4 min
abad. Read the cases→│ uptime         │ median setup
                     │ last 12 months │ 2025 sign-ups`,
        bestFor: ["saas", "fintech", "developer-tool", "ai-product", "creative-agency", "edtech"],
        personality: ["clear", "confident", "modern", "minimal", "structured"],
        avoidWhen: "There are only two figures worth showing, or more than four.",
        studiedFrom: "SaaS and agency stats sections with a heading block on the left and four numbers in a ruled grid on the right.",
    },
    {
        id: "switch-sets",
        family: "row",
        name: "Figures by year or by place",
        summary: "A segmented switch above one row of figures ('2023 · 2024 · 2025' or 'Lahore · Karachi · Online') swaps the whole set in place, so the visitor can compare without a table.",
        show: "type",
        interaction: "switch",
        stage: "light",
        needs: ["numbers", "segments"],
        images: 0,
        holds: [3, 4],
        layers: ["the page", "the head and the switch", "one row of figures that swaps", "the note on how each set was counted"],
        head: "A short head ('Our year, in four numbers') with the switch under it, the latest set selected.",
        figure: "Number at 72–96px; label; a small delta against the previous set ('+18% on 2024') only when the switch is by year.",
        grid: "Switch centred or left; row of 3–4 equal columns under it; the row's height fixed so swapping never jumps the page.",
        type: "Numbers in the display face, tabular; deltas 14px mono.",
        colour: "Ink on paper; the active segment in ink with paper text; deltas in ink, never green/red alone.",
        honesty: "Every set is counted the same way; if a year was partial, say so on that tab ('2025, Jan–Sep').",
        mobile: {
            layout: "tabs",
            order: ["head", "the switch as 44px tabs", "the figures as a stack or 2×2", "the counting note"],
            items: "The swapped set keeps its size; deltas stay under each number.",
            visual: "No picture.",
            keep: ["the switch", "deltas"],
            drop: [],
            tap: "Tabs 44px tall; swipe on the figures also changes tab.",
            tablet: "Same as desktop.",
            watch: "Swapping sets of different lengths jumps the layout; give the row a fixed height.",
        },
        motion: "On switch, the old numbers fade down 8px and the new count from the old value to the new (300ms).",
        a11y: "A tablist with one tabpanel; the panel is aria-live=polite so the new numbers are read.",
        wireframe: `Our year, in four numbers
( 2023 | 2024 | 2025● )
 41,200 meals      │ 3,900 girls in  │ 62 schools
 served            │ class           │ with a library
 +18% on 2024      │ +6%             │ +9 schools
Counted from kitchen and school registers, Jan–Dec.`,
        bestFor: ["nonprofit", "real-estate", "edtech", "event-conference", "hotel-travel", "fintech"],
        personality: ["clear", "honest", "structured", "practical", "calm"],
        avoidWhen: "There is only one year of numbers or one place.",
        studiedFrom: "Annual-report pages with a year switch over the figures; multi-city brands with a location switch above their numbers.",
    },
    // ---------------- said ----------------
    {
        id: "one-giant-figure",
        family: "said",
        name: "One number, set huge",
        summary: "One figure set across nearly the full width of the page in the display face, with a single sentence under it saying what it counts and since when.",
        show: "type",
        interaction: "count",
        stage: "dark",
        needs: ["numbers", "one"],
        images: 0,
        holds: [1, 1],
        layers: ["a dark (or brand) band", "the number, edge to edge", "the sentence and source under it", "one small link"],
        head: "A small label above ('Meals served since 2011'); the number is the head.",
        figure: "The number at 220–320px (about 20vw), tabular, tight tracking; one sentence at 22–26px under it; the source in 13px mono.",
        grid: "Number spans 11/12, left-aligned on the grid; sentence 6/12 under it; 120px+ of air above and below.",
        type: "Display face at its lightest or heaviest weight (not regular); the sentence in the body face.",
        colour: "Paper number on ink, or ink on a strong brand colour; nothing else on the band.",
        honesty: "One number carries the page, so it must be the truest one: say what was counted and to what date.",
        mobile: {
            layout: "stack",
            order: ["label", "the number at about 22cqi on one line", "the sentence", "source", "link"],
            items: "The number sized so it never wraps (a 9-character number at 22cqi fills 335px).",
            visual: "No picture.",
            keep: ["the band colour", "the source"],
            drop: [],
            tap: "The link has a 44px hit area.",
            tablet: "Number 160–200px.",
            watch: "At 320px a seven-digit number wraps or overflows; use cqi sizing, not a fixed px.",
        },
        motion: "The number eases up once from ~80% of its value over 1.2s as the band enters (never from 0); or, with digits that roll like an odometer, digit by digit.",
        a11y: "The number is in an <h2> with its label read first ('Meals served since 2011: one million, two hundred eighty-four thousand').",
        wireframe: `MEALS SERVED SINCE 2011

1,284,000

Every one cooked in our kitchen in Ichhra and
eaten at a school desk.        Kitchen logs, to 30 Nov 2026`,
        bestFor: ["nonprofit", "restaurant", "music-artist", "fintech", "event-conference", "kids-toys", "coffee-cafe"],
        personality: ["bold", "confident", "dramatic", "editorial", "minimal"],
        avoidWhen: "No single number is big or meaningful enough to carry a whole band.",
        studiedFrom: "Full-bleed bands with one oversized numeral and one line of copy; impact pages where the meals or trees counter is the only thing on screen.",
    },
    {
        id: "sentence-figures",
        family: "said",
        name: "Numbers inside a paragraph",
        summary: "A large editorial paragraph (40–56px) that tells the story with its numbers in it, each number marked only by a footnote figure, and the footnotes set as a small ruled list beneath.",
        show: "type",
        interaction: "static",
        stage: "light",
        needs: ["numbers"],
        images: 0,
        holds: [3, 6],
        layers: ["the page", "the paragraph", "a rule", "the numbered footnotes"],
        head: "A small label ('By the numbers', 'The practice in 2026'); the paragraph is the content.",
        figure: "A number inside the sentence in the same face and colour, tabular, followed by a superscript footnote figure; the footnote gives source and date.",
        grid: "Paragraph 9/12 from the left; footnotes in 2–3 columns under a rule, 13px.",
        type: "Paragraph in the display serif or grotesk at 40–56px, line height 1.15; footnotes 13px.",
        colour: "Ink on paper; the footnote figures in the accent.",
        honesty: "The footnotes are the point: every number gets one, with source and date.",
        mobile: {
            layout: "stack",
            order: ["label", "the paragraph at 26–28px", "the footnotes as one column"],
            items: "The paragraph keeps every number; footnotes stack.",
            visual: "No picture.",
            keep: ["every footnote"],
            drop: [],
            tap: "Footnote figures link to their notes with a 44px hit area.",
            tablet: "Paragraph 36px, footnotes in 2 columns.",
            watch: "Numbers must not be styled differently from the words around them (no bold, no colour); the footnote marks do the work.",
        },
        motion: "None, or the paragraph's lines rise once in sequence.",
        a11y: "Footnote marks are links to the notes with aria-describedby; the notes are an ordered list.",
        wireframe: `THE PRACTICE IN 2026
Since 1994 we have argued 2,310 cases¹ before the
Lahore High Court and won 71% of them². Eleven
partners³ and 40 associates answer within one
working day⁴.
──────────────────────────────────────────────
¹ court records to Oct 2026   ² decided cases only   ³ Jan 2026`,
        bestFor: ["law-consulting", "architecture-studio", "creative-agency", "designer-portfolio", "photographer-portfolio", "nonprofit", "wedding"],
        personality: ["editorial", "calm", "honest", "intellectual", "serious"],
        avoidWhen: "The audience scans (a sale, an app download page); they won't read a paragraph to find the numbers.",
        studiedFrom: "Editorial about-pages that state their figures in one long sentence; studio sites with superscript notes under a large paragraph.",
    },
    {
        id: "statement-rows",
        family: "said",
        name: "A statement of figures",
        summary: "Figures as the rows of an annual statement: label on the left, the number on the right, a hairline under each, the period and source in a narrow column between.",
        show: "table",
        interaction: "static",
        stage: "light",
        needs: ["numbers"],
        images: 0,
        holds: [4, 9],
        layers: ["the page", "a head row with column names", "one row per figure", "a total or closing line"],
        head: "A head on the left ('Where we stand, 30 Sep 2026') with one sentence on the right about who audits or checks it.",
        figure: "Label 18–20px left; period and source 13px mono in the middle; number 28–40px right-aligned, tabular, with unit.",
        grid: "Rows across 10/12; label 5/12, source 3/12, number 2/12 right-aligned; 1px rules; a heavier rule above the closing line.",
        type: "Labels in the body face; numbers in the display face or a tabular mono; column heads in mono caps.",
        colour: "Ink on paper; rules at 18% ink; no accent except the closing line's rule.",
        honesty: "Name the auditor or regulator and the date at the top; negative or flat years are shown too.",
        mobile: {
            layout: "rows",
            order: ["head", "the rows (label left, number right)", "the source under each label", "the closing line"],
            items: "The source moves under the label in 12px; the number stays right-aligned at 24px.",
            visual: "No picture.",
            keep: ["the auditor line", "every row"],
            drop: ["the middle source column (it moves under each label)"],
            tap: "Nothing to tap; a 'Download the report (PDF, 2 MB)' link 44px tall.",
            tablet: "Same as desktop.",
            watch: "Right-aligned numbers with different units misalign; set units in a fixed-width cell.",
        },
        motion: "None; rows may fade in once.",
        a11y: "A real <table> with a caption and th scope=row for labels; numbers read with units.",
        wireframe: `Where we stand, 30 Sep 2026        Audited by A.F. Ferguson
FIGURE                      SOURCE             VALUE
Assets under management     custodian, 30 Sep  Rs 14.2 bn
Investors                   app accounts       61,400
Return, Growth Fund, 1 yr   NAV, net of fees   18.3%
Return, Growth Fund, 3 yr   NAV, annualised    11.9%
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Past returns don't promise future ones.        [ Report ↓ ]`,
        bestFor: ["fintech", "nonprofit", "law-consulting", "real-estate", "saas"],
        personality: ["trustworthy", "serious", "structured", "honest", "calm"],
        avoidWhen: "The numbers are emotional (meals, smiles) rather than accountable; the ledger feels cold.",
        studiedFrom: "Investment and transparency pages that list key figures as statement rows; nonprofit financials with auditor lines.",
    },
    // ---------------- results ----------------
    {
        id: "before-after-pairs",
        family: "results",
        name: "Was, now, and how long",
        summary: "Each figure is a change: the old value small and struck, an arrow, the new value large, and a line saying what changed it and over how long.",
        show: "type",
        interaction: "count",
        stage: "light",
        needs: ["numbers", "change"],
        images: 0,
        holds: [2, 4],
        layers: ["the page", "head", "one row per result (or columns)", "per result: was, arrow, now, what changed it"],
        head: "The client or the case in one line ('Daraz checkout, 2025') or a general claim with 'Results from 3 projects' under it.",
        figure: "Old value at 24–28px struck through in 50% ink; arrow; new value at 72–96px; a 2-line note ('after we rebuilt checkout, 9 weeks').",
        grid: "Rows across 10/12 or 3 columns; was and now on one baseline; the note under.",
        type: "Numbers in the display face, tabular; struck values in the body face.",
        colour: "Ink on paper; the arrow and the new value in ink; the accent only for the note's link.",
        honesty: "Both values measured the same way over the same length of time; say the time and who measured it.",
        mobile: {
            layout: "stack",
            order: ["head", "each result: was → now on one line, the note under", "link to the case"],
            items: "Was at 18px, new at 48px on the same line; if it doesn't fit, was sits above.",
            visual: "No picture.",
            keep: ["the struck old value", "the time"],
            drop: [],
            tap: "Case link 44px.",
            tablet: "Two columns.",
            watch: "Don't drop the old value on phones; without it the number is just a number.",
        },
        motion: "The new value counts from the old value to itself (800ms) as it enters.",
        a11y: "Read as 'Checkout time: was 4 minutes 10 seconds, now 1 minute 35 seconds, after 9 weeks'; the arrow is aria-hidden.",
        wireframe: `Daraz checkout, 2025 · results after 9 weeks
4m 10s → 1m 35s        2.1% → 3.4%         38% → 61%
checkout time          conversion          on mobile
measured on 1.2m       same 30-day window  of all orders
sessions               before and after`,
        bestFor: ["creative-agency", "saas", "developer-tool", "health-clinic", "fitness-gym", "ai-product", "designer-portfolio"],
        personality: ["confident", "practical", "clear", "bold", "honest"],
        avoidWhen: "The client can't share a before figure, or the change took years and many causes.",
        studiedFrom: "Case-study result blocks with struck old values beside new ones; agency sites that put the delta, not the total, in the biggest type.",
    },
    {
        id: "logo-results",
        excludeWhen: ["no-logos"],
        family: "results",
        name: "Client and the one result",
        summary: "A grid of six tiles, each a client's logo with the one number they got from you and a link to their case; the logos are proof only because the numbers are.",
        show: "cards",
        interaction: "hover",
        stage: "light",
        needs: ["numbers", "logos", "change"],
        images: 0,
        holds: [4, 8],
        layers: ["the page", "a grid of tiles with hairline borders", "per tile: logo, number, what it measures, link that appears on hover"],
        head: "One line ('What changed for them') with the count of cases ('From 31 projects since 2020').",
        figure: "Logo in one tone at 28px tall; the number at 56–64px; a 2-line label; 'Read the case →' on hover (always visible on touch).",
        grid: "3×2 grid across 12/12, tiles 4/12 each, shared 1px borders (no gaps, no shadows).",
        type: "Numbers in the display face; labels 15px; logos all in one tone.",
        colour: "Ink on paper; logos at 70% ink; the hovered tile on a light tint.",
        honesty: "Only clients who agreed to be named, with numbers they agreed to; each links to the case that explains it.",
        mobile: {
            layout: "swipe-row",
            order: ["head", "the tiles as a swipe row", "count", "link to all cases"],
            items: "Each tile 80% wide; logo, number, label and its case link always visible.",
            visual: "No picture.",
            keep: ["the logos", "the case links"],
            drop: ["hover reveal (links always shown)"],
            tap: "Each tile is one 44px+ link; arrows 44px.",
            tablet: "A 2×3 grid with links always shown.",
            watch: "Hover-only links vanish on touch; show them always below 1024px.",
        },
        motion: "On hover the tile's tint fades in and the link slides 6px; nothing counts.",
        a11y: "Each tile is one link whose name is 'Daraz: 38% faster checkout, read the case'; logos have alt text of the company name.",
        wireframe: `What changed for them            From 31 projects since 2020
┌──────────────┬──────────────┬──────────────┐
│ DARAZ        │ Bykea        │ Sapphire     │
│ −38%         │ 2.4×         │ +61%         │
│ checkout time│ rider sign-up│ mobile sales │
├──────────────┼──────────────┼──────────────┤
│ Easypaisa    │ Khaadi       │ TCS          │
│ 4.7 → 4.8    │ −22%         │ 11 days      │
│ app rating   │ returns      │ to launch    │
└──────────────┴──────────────┴──────────────┘`,
        bestFor: ["creative-agency", "saas", "developer-tool", "ai-product", "law-consulting", "designer-portfolio"],
        personality: ["confident", "modern", "clear", "premium", "structured"],
        avoidWhen: "Clients can't be named, or the results are all the same kind (six 'conversion up' tiles read as one claim).",
        studiedFrom: "Agency and B2B pages with a logo-plus-metric grid; customer-results sections where each tile pairs a brand with one number.",
    },
    // ---------------- charts ----------------
    {
        id: "annotated-growth",
        family: "charts",
        name: "Growth with its moments marked",
        summary: "One line or area chart over time, drawn wide, with two or three moments pinned on it ('2019: first branch') and the latest value set large at the line's end.",
        show: "chart",
        interaction: "scroll",
        stage: "light",
        needs: ["numbers", "series"],
        images: 0,
        holds: [1, 3],
        layers: ["the page", "a light grid (3–4 lines)", "the area under the line, tinted", "the line", "2–3 pins with short notes", "the latest value at the end"],
        head: "A claim over the chart ('Twelve years of steady growth') with what the line measures and its unit at the axis.",
        figure: "The latest value at 64–80px at the line's right end ('Rs 14.2 bn'); pins as small dots with a year and 6-word note.",
        grid: "Chart 12/12 wide, 380–460px tall; axis labels in mono 12px; the head 6/12 above.",
        type: "Head in the display face; value in the same; notes 14px; axis 12px mono.",
        colour: "Line in the accent at 2.5px; area at 12% of the accent; grid at 10% ink.",
        honesty: "Value axis from zero (or labelled where it starts); regular time steps; the source and last data point dated.",
        mobile: {
            layout: "chart-first",
            order: ["head", "the latest value", "the chart redrawn 4:3 with 3 year ticks", "the pinned moments as a list under it", "source"],
            items: "Pins become a numbered list under the chart; the dots keep their numbers.",
            visual: "The chart at 4:3, full width minus 20px gutters.",
            keep: ["the latest value", "the axis unit", "the source"],
            drop: ["notes on the chart (moved to the list)", "half the axis ticks"],
            tap: "Tap a pin to highlight its list item; 44px targets.",
            tablet: "Chart 16:9, notes kept on it.",
            watch: "A wide chart squeezed to 335px turns the notes into overlapping labels; move them off the chart.",
        },
        motion: "The line draws left to right as the chart scrolls into view (stroke-dashoffset, 1.2s), then the pins pop in order.",
        a11y: "An SVG with role=img and a title and description summarising the trend; a visually-hidden table of the data points.",
        wireframe: `Twelve years of steady growth        Rs 14.2 bn
assets under management (Rs bn)              ●
15 ┤                                   ╱▔▔▔▔
10 ┤                    ② ╱▔▔▔▔▔▔▔▔▔▔
 5 ┤         ① ╱▔▔▔▔▔▔▔▔
 0 ┼────────────────────────────────────────
   2014     2017     2020     2023     2026
① 2017 first app  ② 2021 Shariah fund       Custodian data, 30 Sep 2026`,
        bestFor: ["fintech", "saas", "nonprofit", "real-estate", "edtech", "ai-product"],
        personality: ["confident", "clear", "modern", "trustworthy", "structured"],
        avoidWhen: "There are fewer than 4 data points, or the line isn't going anywhere good.",
        excludeWhen: ["few-dated-points"],
        studiedFrom: "Fintech and SaaS landing pages with one large area chart and annotated milestones; investor pages with the current AUM at the end of the line.",
    },
    {
        id: "benchmark-bars",
        family: "charts",
        name: "Bars against the alternatives",
        summary: "Horizontal bars compare you with the usual alternatives on one measure (p99 latency, fee on Rs 100,000, build time), your bar first and in the accent, the method written under the chart.",
        show: "chart",
        interaction: "scroll",
        stage: "dark",
        needs: ["numbers", "benchmark"],
        images: 0,
        holds: [3, 6],
        layers: ["a dark band", "the measure and unit as the head", "bars, yours first", "the value at each bar's end", "the method note"],
        head: "The measure as the head ('p99 latency, reading one row, ms; lower is better').",
        figure: "Name 15px on the left; bar 18–24px tall; value at the end in 20px tabular; yours in the accent with your name in bold.",
        grid: "Chart 8/12 with the head 4/12 beside it, or 10/12 centred; bars share one scale starting at zero.",
        type: "Head in the display face; names and values in mono or tabular sans.",
        colour: "Your bar in the accent; the others in 35% paper on dark; nothing red/green.",
        honesty: "Name the test, the date, the version and where to rerun it; compare like with like; no truncated axis.",
        mobile: {
            layout: "chart-first",
            order: ["head", "bars full width with names above each bar", "the method note", "link to rerun it"],
            items: "Names move above the bars so the bars get the full width; values stay at the bar end.",
            visual: "No picture; the chart is the visual.",
            keep: ["the method note", "one scale from zero"],
            drop: ["the side head column"],
            tap: "The method link is 44px tall.",
            tablet: "Same as desktop at 10/12.",
            watch: "Long names beside bars leave no room for the bars; put names above.",
        },
        motion: "Bars grow from zero to their value once (600ms, staggered 80ms), yours first.",
        a11y: "Each bar is a list item reading 'Ours: 4 milliseconds'; the chart is a list or a table, not only a picture.",
        wireframe: `p99 latency, reading one row (ms) · lower is better
Tez DB       ██ 4
Postgres 16  ██████████ 19
MySQL 8      ████████████ 23
Mongo 7      ████████████████ 31
Method: 1M rows, c6i.xlarge, 200 clients, Nov 2026. Rerun it →`,
        bestFor: ["developer-tool", "fintech", "ai-product", "saas", "automotive"],
        personality: ["technical", "confident", "honest", "precise", "bold"],
        avoidWhen: "You can't name the method, or you only win because the test was chosen to make you win.",
        studiedFrom: "Developer-tool landing pages with benchmark bars against named alternatives; remittance pages comparing the fee on one amount across banks.",
    },
    {
        id: "where-it-goes",
        family: "charts",
        name: "Where every rupee goes",
        summary: "One full-width stacked bar (or a ring) shows how a whole is split, each part labelled directly with its share and what it pays for, and the total written above it.",
        show: "chart",
        interaction: "hover",
        stage: "light",
        needs: ["numbers", "breakdown"],
        images: 0,
        holds: [3, 5],
        layers: ["the page", "the total and its period", "one stacked bar 100% wide", "labels under each segment", "the auditor line"],
        head: "A head with the share that matters ('82 of every 100 rupees reach a classroom') and the total under it ('of Rs 410 million spent in 2025').",
        figure: "Segment share at 32–40px under its part of the bar; the label in 15px; the amount in mono 13px.",
        grid: "Bar 12/12, 56–72px tall, segments in proportion; labels under each segment aligned to its start.",
        type: "Head in the display face; shares tabular.",
        colour: "The main segment in the accent; others in steps of one neutral; labels in ink.",
        honesty: "Segments add up to 100% of a named total; name the auditor and the year; don't hide fundraising costs in 'other'.",
        mobile: {
            layout: "chart-first",
            order: ["head", "the bar (kept 100% wide, 40px tall)", "the parts as rows: swatch, label, share", "auditor line"],
            items: "Labels under the bar become a list with a colour swatch each.",
            visual: "The bar full width.",
            keep: ["every segment", "the auditor line"],
            drop: ["labels under segments (they move to the list)"],
            tap: "Tap a row to highlight its segment; rows 48px.",
            tablet: "Labels under segments kept.",
            watch: "Small segments get unreadable labels; the list carries them on phones.",
        },
        motion: "Segments fill left to right once (700ms); on hover the other segments dim to 40%.",
        a11y: "A list of parts with shares; the bar is aria-hidden or role=img with the same summary.",
        wireframe: `82 of every 100 rupees reach a classroom
of Rs 410 million spent in 2025
████████████████████████████████████████▓▓▓▓░░░
82% teachers, books, meals    11% running   7% raising funds
Rs 336m                      Rs 45m        Rs 29m
Audited by KPMG Taseer Hadi, June 2026 · full accounts →`,
        bestFor: ["nonprofit", "fintech", "edtech", "law-consulting", "furniture-home"],
        personality: ["honest", "trustworthy", "clear", "calm", "structured"],
        avoidWhen: "There's no audited split, or the money isn't the visitor's question.",
        excludeWhen: ["no-spending-split"],
        studiedFrom: "Charity pages with a single stacked bar of where donations go; fee breakdowns that split a price into its parts.",
    },
    {
        id: "goal-progress",
        family: "charts",
        name: "How close the goal is",
        summary: "A thick progress bar to a named goal, with the amount raised large, the goal, the number of people who gave, the days left, and markers for what each step on the bar unlocks.",
        show: "chart",
        interaction: "live",
        stage: "brand",
        needs: ["numbers", "goal"],
        images: 1,
        holds: [2, 4],
        layers: ["a brand-colour band", "a photo of what the money builds (optional, 4:5 beside)", "raised and goal", "the bar with step markers", "givers and days left", "the button"],
        head: "What the goal builds ('A library for Government Girls School, Shahdara').",
        figure: "Raised at 64–80px, 'of Rs 3,000,000' beside it; the bar 20–28px tall; markers above it ('Rs 1m: shelves · Rs 2m: 2,000 books'); 'from 412 people · 19 days left'.",
        grid: "Copy 6/12 with the photo 5/12 beside; or centred 8/12 without photo.",
        type: "Raised amount in the display face, tabular; markers 13px.",
        colour: "Bar track at 25% paper on the brand colour, fill in paper; text in paper.",
        honesty: "Updated time beside the total ('updated 2 hours ago'); the goal never moves after launch; say what happens if it's missed.",
        mobile: {
            layout: "stack",
            order: ["head", "raised and goal", "the bar", "markers as a short list", "givers and days left", "photo 4:3", "the button stuck under"],
            items: "Raised at 44px; markers below the bar as a list.",
            visual: "4:3 crop of the place, under the numbers.",
            keep: ["updated time", "days left"],
            drop: ["markers on the bar (moved to a list)"],
            tap: "Full-width 52px button; amount chips 44px if present.",
            tablet: "Photo above, copy below.",
            watch: "Markers above a 335px bar overlap; list them under it.",
        },
        motion: "The bar fills from zero to the raised share once (900ms); the amount counts with it.",
        a11y: "A <progress> or role=progressbar with aria-valuetext ('Rs 1,860,000 of Rs 3,000,000 raised').",
        wireframe: `A library for Government Girls School, Shahdara
Rs 1,860,000  of Rs 3,000,000
  shelves ▾          books ▾        reading room ▾
████████████████████████▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒
412 people gave · 19 days left · updated 2 hours ago
[ Give to the library ]`,
        bestFor: ["nonprofit", "edtech", "music-artist", "event-conference", "kids-toys"],
        personality: ["warm", "hopeful", "clear", "honest", "bold"],
        avoidWhen: "There's no live total or no end date; a stale bar is worse than none.",
        studiedFrom: "Fundraising pages with a thick progress bar, donors count and days left; crowdfunding cards with milestone markers on the bar.",
    },
    // ---------------- time ----------------
    {
        id: "milestone-line",
        family: "time",
        name: "A line of years",
        summary: "A horizontal timeline of 5–8 years, each with one number and a short line ('2009 · 1 clinic, 3 chairs'), so the count reads as a history rather than a boast.",
        show: "drawing",
        interaction: "scroll",
        stage: "light",
        needs: ["numbers", "milestones"],
        images: 0,
        holds: [4, 8],
        layers: ["the page", "a rule with year ticks", "per year: the year in mono, a dot, the number, a line"],
        head: "A head that names the arc ('From one chair to fourteen clinics').",
        figure: "Year 13px mono above the rule; number 40–48px under it; one line of 6–10 words.",
        grid: "Rule across 12/12; years spaced by time (not evenly) when the gaps mean something; the latest year in ink, past ones at 70%.",
        type: "Numbers in the display face; years in mono.",
        colour: "Ink on paper; the rule at 30% ink; the latest dot in the accent.",
        honesty: "Real years and real counts; don't skip the bad years if the line implies steady growth.",
        mobile: {
            layout: "swipe-row",
            order: ["head", "the years as a swipe row along the rule", "count ('3 / 7')", "the latest year highlighted first"],
            items: "Each year 70% wide; the rule runs through all of them.",
            visual: "No picture.",
            keep: ["the rule", "every year"],
            drop: ["proportional spacing (even on phones)"],
            tap: "Swipe; arrows 44px.",
            tablet: "All years on one rule, lines shortened.",
            watch: "Eight years on 335px leave 40px each; swipe them, don't shrink them.",
        },
        motion: "The rule draws as it scrolls into view and each year fades up when the line reaches it.",
        a11y: "An ordered list of years; the rule is decorative.",
        wireframe: `From one chair to fourteen clinics
 2009       2013        2017         2021        2026
──●──────────●───────────●────────────●───────────◉──
 1 clinic   3 clinics   6 clinics    9 clinics   14
 3 chairs   first lab   Karachi      a kids'     40,000
            in house    opens        wing        patients`,
        bestFor: ["health-clinic", "restaurant", "real-estate", "law-consulting", "jewelry", "furniture-home", "music-artist", "coffee-cafe", "wedding", "automotive"],
        personality: ["established", "warm", "editorial", "trustworthy", "calm"],
        avoidWhen: "The business is under three years old.",
        studiedFrom: "Company history timelines with a count at each year; milestone strips on about-pages that scroll sideways.",
    },
    {
        id: "since-year",
        family: "time",
        name: "The year, set huge",
        summary: "The founding year fills the left half in the display face, with an archive photo beside it and three facts that only time explains ('3 generations · 41,000 rings · one street').",
        show: "photo",
        interaction: "static",
        stage: "light",
        needs: ["numbers", "milestones", "photos"],
        images: 1,
        holds: [2, 3],
        layers: ["the page", "the year, huge", "an archive photo (black and white is fine)", "three short facts under a rule"],
        head: "'Since' in small caps above the year; the year is the head.",
        figure: "Year at 200–280px; three facts at 32–40px with 14px labels.",
        grid: "Year 6/12 left; photo 5/12 right, 4:5; facts across the bottom in 3 columns under a rule.",
        type: "Year in a display serif or condensed face; facts tabular.",
        colour: "Ink on warm paper; the photo carries the tone.",
        honesty: "The year is the real founding year of this business, not of a family trade; the archive photo is theirs.",
        mobile: {
            layout: "stack",
            order: ["'Since'", "the year at about 36cqi", "photo 4:5", "the three facts as a stack"],
            items: "Facts as rows: number left, label right.",
            visual: "4:5 archive photo.",
            keep: ["the photo", "all three facts"],
            drop: [],
            tap: "Nothing to tap.",
            tablet: "Year above the photo.",
            watch: "The year at 280px is wider than a phone; set it in cqi.",
        },
        motion: "None, or the photo develops from grey to its tone once.",
        a11y: "The year is in the h2 with 'Since'; the photo has a real caption with its date.",
        wireframe: `SINCE                     ┌───────────────┐
1962                      │ archive photo │
                          │ of the shop,  │
                          │ 1960s         │
                          └───────────────┘
──────────────────────────────────────────────
3 generations    41,000 rings set    1 street, Anarkali`,
        bestFor: ["jewelry", "restaurant", "law-consulting", "furniture-home", "coffee-cafe", "wedding", "hotel-travel"],
        personality: ["heritage", "warm", "established", "editorial", "premium"],
        avoidWhen: "The business is young, or there's no archive photo.",
        studiedFrom: "Heritage brands with a giant founding year beside an old photo; jewellers and restaurants with 'Since 19xx' as the section's whole headline.",
    },
    // ---------------- pictures ----------------
    {
        id: "photo-tiles",
        family: "pictures",
        name: "Numbers between photos",
        summary: "A bento of photos and number tiles: each figure on a solid tile next to a photo of what it counts (rooms beside the room count, classes beside the class).",
        show: "photo",
        interaction: "count",
        stage: "light",
        needs: ["numbers", "photos"],
        images: 3,
        holds: [3, 4],
        layers: ["the page", "a bento grid", "photos in some cells", "solid number tiles in the others", "labels"],
        head: "A head over the grid ('The club, in numbers') with one line.",
        figure: "Tile in the brand colour or ink; number 64–88px in paper; label 15px; each tile beside the photo it describes.",
        grid: "12 columns, 2 rows of 260–300px; photos and tiles alternate so no two tiles touch; 12px gaps; one radius.",
        type: "Numbers in the display face; labels in the body face.",
        colour: "Tiles in the brand colour and ink alternating; photos untouched.",
        honesty: "Photos are of this place; each tile's number describes the photo beside it.",
        mobile: {
            layout: "grid-2",
            order: ["head", "a 2-column grid: photo, tile, tile, photo", "the last photo full width"],
            items: "Tiles square, number 36–40px.",
            visual: "Square photo crops in the grid.",
            keep: ["photo-tile pairs"],
            drop: ["the widest photo's span (it goes full width at the end)"],
            tap: "Nothing to tap.",
            tablet: "Same grid, 4 columns.",
            watch: "Without the pairing the tiles become floating stats; keep each tile next to its photo.",
        },
        motion: "Tiles count once; photos scale from 1.04 to 1 as they enter.",
        a11y: "Each tile is text, not part of an image; photos have alt text that doesn't repeat the numbers.",
        wireframe: `The club, in numbers
┌──────────┬────────┬──────────┬────────┐
│ photo:   │  64    │ photo:   │  6am   │
│ weights  │ classes│ studio   │ to     │
│ floor    │ a week │          │ midnight│
├────────┬─┴────────┴─┬────────┴────────┤
│ 1,900  │ photo:      │ 22 coaches,     │
│members │ pool        │ all certified   │
└────────┴─────────────┴─────────────────┘`,
        bestFor: ["fitness-gym", "hotel-travel", "event-conference", "edtech", "restaurant", "music-artist", "wedding", "photographer-portfolio"],
        personality: ["energetic", "bold", "modern", "playful", "warm"],
        avoidWhen: "There are no photos of the place, or the numbers have nothing to picture.",
        excludeWhen: ["no-photos"],
        studiedFrom: "Gym, hotel and event pages with bento grids mixing photo cells and solid stat cells; school sites with a number beside each campus photo.",
    },
    {
        id: "stacked-beside-photo",
        family: "pictures",
        name: "Numbers down the side of a photo",
        summary: "Three or four big numbers stacked in a column, each on its own rule with its label set small to the right, beside one tall photo of the place or the people they count.",
        show: "photo",
        interaction: "count",
        stage: "light",
        needs: ["numbers", "photos"],
        images: 1,
        holds: [3, 4],
        layers: ["the page", "one tall photo (4:5 or 3:4)", "a column of rules", "per rule: the number left, the label right"],
        head: "A short head above the column ('The school, this year') or none; the photo carries the mood.",
        figure: "Number at 80–110px on the left of its rule; label 14px in caps or mono, right-aligned on the same rule, two lines at most.",
        grid: "Photo 5/12 (edge to edge or inset); column 6/12 beside it, numbers left-aligned, rules full column width; the rules line up with the photo's top and bottom.",
        type: "Numbers in a display face (condensed or light serif), tabular; labels in mono or small caps.",
        colour: "Ink on paper; one number may sit in the accent; the photo untouched.",
        honesty: "The photo shows the real place or people; each number is for the same year, said once under the column.",
        mobile: {
            layout: "stack",
            order: ["head", "photo 4:5, full width", "the numbers on their rules, label right"],
            items: "Numbers 56–64px; labels stay on the right of the rule, wrapping to two lines.",
            visual: "4:5 crop of the photo.",
            keep: ["the rules", "labels on the same rule"],
            drop: [],
            tap: "Nothing to tap.",
            tablet: "Photo 5/12 kept, numbers 72px.",
            watch: "Labels pushed under the numbers lose the rule's rhythm; keep them on the same line.",
        },
        motion: "Rules draw left to right in turn; each number counts as its rule finishes; the photo stays still.",
        a11y: "A <dl>; the photo's alt describes the scene, not the numbers.",
        wireframe: `┌──────────────┐   10+  ──────────── YEARS OF CLASSES
│              │   15   ──────────── TEACHERS, ALL
│  tall photo  │                     PERFORMING
│  of a class  │   520  ──────────── STUDENTS THIS TERM
│              │   3    ──────────── STUDIOS IN GULBERG
└──────────────┘   Figures for the 2026 spring term`,
        bestFor: ["fitness-gym", "edtech", "architecture-studio", "photographer-portfolio", "wedding", "music-artist", "creative-agency", "beauty-skincare"],
        personality: ["editorial", "calm", "confident", "minimal", "warm"],
        avoidWhen: "The numbers need explaining in sentences, or there's no photo worth a third of the screen.",
        excludeWhen: ["no-photos"],
        studiedFrom: "A dance school's stats block of big numbers on rules with labels at the right over a photo; editorial about-pages with numbers stacked down one side of a portrait.",
    },
    {
        id: "map-counts",
        family: "pictures",
        name: "A map of where",
        summary: "A dot map of the country or city with a pin for each place and its count, the total set large beside the map, and the places as a list for anyone who'd rather read.",
        show: "drawing",
        interaction: "hover",
        stage: "dark",
        needs: ["numbers", "places"],
        images: 0,
        holds: [3, 12],
        layers: ["a dark band", "a dot-matrix map", "pins at each place", "the total and its label", "the place list"],
        head: "The total as the head ('14 clinics in 6 cities') with one line.",
        figure: "Pin: a 10px dot with a ring; city name 14px and count in mono beside it; the total at 72–96px.",
        grid: "Total and list 4/12 left; map 8/12 right; list in two short columns.",
        type: "Total in the display face; city names in the body face; counts in mono.",
        colour: "Dots at 20% paper; pins in the accent; text in paper.",
        honesty: "Only open places; 'coming soon' places are drawn hollow and labelled so.",
        mobile: {
            layout: "stack",
            order: ["total", "the map at 4:3", "the places as rows: city, count, link"],
            items: "The list is the main way in; the map is a picture of it.",
            visual: "4:3 map crop around the places.",
            keep: ["the list", "hollow pins for coming soon"],
            drop: ["hover cards on pins"],
            tap: "Rows 48px, each a link to its place.",
            tablet: "Map above the list.",
            watch: "Pins on a 335px map are 6px apart; never rely on tapping pins.",
        },
        motion: "Pins drop in order of opening date (60ms apart); hover lifts a pin's label.",
        a11y: "The map is decorative or role=img with the total; the list is the accessible content.",
        wireframe: `14 clinics in 6 cities        · · · · · · · · · · ·
                              · · ·◉Islamabad 2· · ·
Lahore        5               · · · · · · · · · ·
Karachi       3               · · ·◉Lahore 5 · · ·
Islamabad     2               · · · · ·◉Multan 1 ·
Faisalabad    2               · ·◉Karachi 3 · · · ·
Multan 1 · Peshawar 1 (2027)  · · · · · · · · · ·`,
        bestFor: ["health-clinic", "real-estate", "nonprofit", "hotel-travel", "fintech", "automotive", "coffee-cafe"],
        personality: ["confident", "established", "technical", "clear", "modern"],
        avoidWhen: "One or two places; a map of two dots looks empty.",
        excludeWhen: ["no-places"],
        studiedFrom: "Dot-matrix maps with location pins and counts; logistics and network pages with the total beside the map.",
    },
    {
        id: "pictogram-units",
        family: "pictures",
        name: "Drawn units that fill up",
        summary: "A grid of small drawn units (a child, a meal, a tree) where each stands for a fixed amount and the filled ones show the figure, with the key ('each = 100 meals') written beside it.",
        show: "drawing",
        interaction: "scroll",
        stage: "brand",
        needs: ["numbers", "drawings"],
        images: 0,
        holds: [1, 3],
        layers: ["a soft brand band", "the head and key", "the unit grid", "the filled share in ink, the rest outlined"],
        head: "The figure as a sentence ('1 in 4 girls in our district finishes school') with the key under it.",
        figure: "Units 18–28px in one line style; filled in ink, the rest outlined at 30%; the share written large (64px) beside the grid.",
        grid: "Grid 7/12 (10×10 for a share, or rows for a count); copy 4/12.",
        type: "Head in the display face; key in mono 13px.",
        colour: "Filled units in ink or the accent; empty at 30% ink; band in a light brand tint.",
        honesty: "The key is exact (each = 100) and the last unit is cut to the real remainder, not rounded up.",
        mobile: {
            layout: "stack",
            order: ["the sentence", "the share at 48px", "the grid at 10 units a row", "the key"],
            items: "The grid shrinks units to 22px; never fewer than 10 a row for a share.",
            visual: "The unit grid, full width.",
            keep: ["the key", "the cut last unit"],
            drop: [],
            tap: "Nothing to tap.",
            tablet: "Grid beside copy.",
            watch: "A 10×10 grid at 375px needs units of 24px with 6px gaps; plan for it.",
        },
        motion: "Units fill one by one in reading order as the grid scrolls in (about 1s total).",
        a11y: "The grid is aria-hidden; the sentence carries the figure.",
        wireframe: `1 in 4 girls in our district          ●●●●●●●●●●
finishes school.                      ●●●●●●●●●●
                                      ○○○○○○○○○○
25%                                   ○○○○○○○○○○
each ● = 1% of girls aged 16, 2025    ○○○○○○○○○○ …`,
        bestFor: ["nonprofit", "edtech", "kids-toys", "health-clinic", "coffee-cafe"],
        personality: ["warm", "playful", "honest", "clear", "hopeful"],
        avoidWhen: "The figure is money or a rate that has no countable unit.",
        studiedFrom: "Impact reports with icon arrays of people or trees; health pages with '1 in 4' shown as filled figures.",
    },
    {
        id: "spec-strip",
        family: "pictures",
        name: "Specs under the product",
        summary: "The product photographed large across the section, and a ruled strip of three to five specs with their units under it (range, 0–100, charge time, weight, price).",
        show: "photo",
        interaction: "count",
        stage: "dark",
        needs: ["numbers", "specs", "photos"],
        images: 1,
        holds: [3, 5],
        layers: ["a dark seamless band", "the product photo, side-on", "a ruled strip of specs", "the test note"],
        head: "The model name and one line, small, above the product.",
        figure: "Number at 56–72px with its unit in a smaller size ('412 km'); label in mono caps 12px above or under.",
        grid: "Product 12/12, 480–560px tall; strip under it, 10/12, specs in equal columns split by rules.",
        type: "Specs in a wide or condensed display face, tabular; labels mono.",
        colour: "Paper on near-black; rules at 20% paper; one spec may sit in the accent.",
        honesty: "Each spec names its test (WLTP, manufacturer, measured) and the version; no 'up to' without the condition.",
        mobile: {
            layout: "grid-2",
            order: ["name", "product crop 4:3", "specs as 2 columns", "the test note"],
            items: "Specs at 36px with units; labels above.",
            visual: "4:3 crop, product centred.",
            keep: ["units", "the test note"],
            drop: ["the fifth spec if it's minor"],
            tap: "Nothing to tap.",
            tablet: "Strip of 4 kept.",
            watch: "Units wrap under the number on phones; keep them on the same line.",
        },
        motion: "Specs ease up once from ~80% of their value as the product settles (the product rises 20px).",
        a11y: "A <dl>; units read in full ('kilometres'); the photo's alt names the model.",
        wireframe: `MG4 Electric · Trophy
──────────── product photo, side-on ────────────
RANGE       │ 0–100      │ CHARGE 10–80% │ BOOT
435 km      │ 7.7 s      │ 26 min        │ 363 L
WLTP combined · manufacturer figures, 2026 model`,
        bestFor: ["automotive", "real-estate", "furniture-home", "developer-tool", "fashion-ecommerce", "jewelry"],
        personality: ["technical", "bold", "precise", "premium", "confident"],
        avoidWhen: "There is no product to photograph or the specs don't matter to the buyer.",
        studiedFrom: "Car and e-bike pages with a ruled spec strip under a side-on product shot; property pages with plot size, beds and baths under the photo.",
    },
    // ---------------- live ----------------
    {
        id: "live-status",
        family: "live",
        name: "The status board",
        summary: "The product's own health shown live: uptime over 90 days as a row of day bars, p99 latency and requests today, each with a green-dot 'live' marker and the time it was read.",
        show: "ui",
        interaction: "live",
        stage: "dark",
        needs: ["numbers", "live"],
        images: 0,
        holds: [2, 4],
        layers: ["a dark band", "a panel like the status page", "90 day bars", "2–3 live figures", "the read time and a link to the status page"],
        head: "A short claim ('Up when your shop is open') with 'Live from status.example' under it.",
        figure: "Uptime at 48–56px with 3 decimals only if measured; 90 day bars 4px wide with gaps, the bad days in amber with their date on hover; figures in mono.",
        grid: "Panel 10/12; uptime and bars across the top; live figures in 3 columns under.",
        type: "Figures in a tabular mono; labels in the body face.",
        colour: "Bars in the accent; bad days in amber; text in paper; the live dot pulses slowly.",
        honesty: "Read from the real status source with the time; show the bad days; the fallback when the feed fails is the last value with its time, never a hard-coded number.",
        mobile: {
            layout: "stack",
            order: ["head", "uptime", "the day bars (last 30 days)", "live figures as rows", "status link"],
            items: "The bars cut to 30 days so each stays 6px+ wide.",
            visual: "No picture.",
            keep: ["the read time", "the bad days"],
            drop: ["60 of the 90 day bars"],
            tap: "Tap a day bar to read its date and incident; the status link 44px.",
            tablet: "The last 60 days of bars.",
            watch: "90 bars on 335px are 2px each and untappable; show 30.",
        },
        motion: "The live dot pulses (2s); figures update in place without counting.",
        a11y: "Figures are aria-live=off (they update too often); a 'Last read 14:02' line is in the text; day bars are a list with dates and status.",
        wireframe: `Up when your shop is open           ● live from status.bahi.pk
99.982%  uptime, last 90 days
▮▮▮▮▮▮▮▮▮▮▮▮▮▮▮▮▮▮▮▮▮▮▮▮▮▮▮▮▮▯▮▮▮▮▮▮▮▮▮▮▮▮▮▮▮▮▮▮▮▮▮▮▮▮
p99 API 84 ms     invoices today 41,206    read 14:02 PKT
                                    status page →`,
        bestFor: ["developer-tool", "saas", "fintech", "ai-product"],
        personality: ["technical", "honest", "precise", "modern", "trustworthy"],
        avoidWhen: "There's no public status source; a hard-coded uptime is a lie in a live costume.",
        studiedFrom: "Developer platforms that embed their status page's 90-day bars on the landing page; infrastructure pages with live request counters.",
    },
    {
        id: "ticking-total",
        family: "live",
        name: "One total that keeps ticking",
        summary: "A single running total (transfers sent, meals served today, trees planted) that ticks up as the visitor watches, with the rate under it and the time it was last synced.",
        show: "type",
        interaction: "live",
        stage: "brand",
        needs: ["numbers", "live", "one"],
        images: 0,
        holds: [1, 2],
        layers: ["a brand band", "the label", "the ticking number", "the rate and the sync time"],
        head: "A label ('Sent home through Sadapay today') over the number.",
        figure: "The number at 120–180px, tabular, with odometer digits; the rate in 18px ('about 14 a minute'); the sync time in 13px mono.",
        grid: "Number centred or left 10/12; label and rate around it; 100px of air.",
        type: "Display face, tabular, the digits on fixed-width cells so nothing jitters.",
        colour: "Paper on the brand colour; no other colour.",
        honesty: "The total resets and says when ('today, since midnight PKT'); between syncs it extrapolates from the real rate and resyncs every minute.",
        mobile: {
            layout: "stack",
            order: ["label", "the number at about 15cqi", "rate", "sync time"],
            items: "The number on one line; digits fixed-width.",
            visual: "No picture.",
            keep: ["the sync time", "the reset note"],
            drop: [],
            tap: "Nothing to tap.",
            tablet: "Number 100px.",
            watch: "A growing number gains a digit and wraps; reserve space for one more digit.",
        },
        motion: "Digits roll like an odometer on each tick (250ms); stops ticking with reduced motion and shows the synced value.",
        a11y: "The number isn't aria-live (it would talk constantly); a button 'Read the total' or the static value in the text.",
        wireframe: `SENT HOME THROUGH SADAPAY TODAY

Rs 418,602,310

about Rs 290,000 a minute · since midnight PKT · synced 14:02`,
        bestFor: ["fintech", "nonprofit", "event-conference", "music-artist", "ai-product", "kids-toys"],
        personality: ["energetic", "bold", "confident", "modern", "playful"],
        avoidWhen: "There's no real feed of the total; a fake ticker is a lie.",
        studiedFrom: "Payment and remittance pages with a live running total; charity counters of meals or trees ticking in real time.",
    },
    // ---------------- scores ----------------
    {
        id: "rating-sources",
        family: "scores",
        name: "Scores with their source",
        summary: "Two to four review scores side by side, each with the platform's name, the number of reviews, a five-bar spread of how people rated, and the month it was read.",
        show: "cards",
        interaction: "static",
        stage: "light",
        needs: ["numbers", "ratings"],
        images: 0,
        holds: [2, 4],
        layers: ["the page", "a row of score blocks split by rules", "per block: score, platform, review count, spread bars, date"],
        head: "One line ('What 3,100 patients said') and a link to read the reviews themselves.",
        figure: "Score at 64–80px ('4.8'); 'out of 5 on Google' 15px; '1,240 reviews · Nov 2026' 13px mono; five thin bars for 5★ to 1★.",
        grid: "2–4 blocks across 10/12 split by rules; spreads aligned to the same scale.",
        type: "Scores in the display face, tabular; platform names in the body face (no fake platform logos).",
        colour: "Ink on paper; spread bars in ink at 70%; one accent on the link.",
        honesty: "Read from the platform with the date; show the spread including 1★; never average across platforms.",
        mobile: {
            layout: "stack",
            order: ["line", "each score block whole (score, platform, count, spread)", "link to the reviews"],
            items: "Score 48px; spreads full width.",
            visual: "No picture.",
            keep: ["the spread", "the date"],
            drop: [],
            tap: "Each platform name links out with a 44px target.",
            tablet: "Two per row.",
            watch: "Don't shrink to a star row only; the count and the spread are the proof.",
        },
        motion: "Spread bars grow once; scores don't count.",
        a11y: "Each block reads '4.8 out of 5 on Google from 1,240 reviews, November 2026'; bars are a list with percentages.",
        wireframe: `What 3,100 patients said                 Read them →
4.8                   │ 4.7                  │ 4.9
out of 5 on Google    │ on Marham            │ on Facebook
1,240 reviews · Nov 26│ 1,610 · Nov 26       │ 260 · Nov 26
5 █████████████ 86%   │ 5 ████████████ 81%   │ 5 ██████████████
1 ▏ 3%                │ 1 ▏ 4%               │ 1 ▏ 1%`,
        bestFor: ["health-clinic", "restaurant", "hotel-travel", "beauty-skincare", "ai-product", "fitness-gym", "automotive", "fashion-ecommerce"],
        personality: ["honest", "trustworthy", "clear", "practical", "calm"],
        avoidWhen: "Fewer than about 50 reviews on a platform, or the page already has a testimonials rating summary.",
        studiedFrom: "Clinic and restaurant pages with platform scores and review counts side by side; app pages with the store rating and its distribution bars.",
    },
    {
        id: "graded-card",
        family: "scores",
        name: "Grades from the inspectors",
        summary: "A report card of outside grades, each with who gave it and when: a food-hygiene score, a safety rating, an accreditation, an exam pass rate, set as large grades in a ruled card.",
        show: "table",
        interaction: "static",
        stage: "light",
        needs: ["numbers", "grades"],
        images: 0,
        holds: [3, 6],
        layers: ["the page", "a bordered card like a certificate", "rows of grade, what, who, when", "a link to each report"],
        head: "A head ('Checked by people who don't work for us') beside the card.",
        figure: "Grade at 48–64px ('A+', '5/5', '98%'); what it grades 16px; who and when 13px mono; 'report →' link.",
        grid: "Head 4/12; card 7/12, rows split by rules, grade column 2/12.",
        type: "Grades in the display face or a slab; rows in the body face.",
        colour: "Ink on paper; the card on a slightly darker paper with a 1px border; no badge graphics.",
        honesty: "Only current grades with their date and a link to the issuer's own record; expired ones are removed.",
        mobile: {
            layout: "rows",
            order: ["head", "the card: grade left, what, who and when right", "report links"],
            items: "Grade 36px on the left; the text column wraps.",
            visual: "No picture.",
            keep: ["who and when", "report links"],
            drop: [],
            tap: "Each row links to its report with a 48px row.",
            tablet: "Head above the card.",
            watch: "Badge images of the certificates are unreadable at 375px; write the grade out.",
        },
        motion: "None.",
        a11y: "A table with th for the grade's subject; links name the issuer.",
        wireframe: `Checked by people     ┌──────────────────────────────────────┐
who don't work for us │ A    Food safety   Punjab Food Auth.  │
                      │      inspection    Aug 2026  report → │
                      │ 5/5  Hygiene       PFA                │
                      │ 98%  Cooks passed  HACCP L2, 2026     │
                      │ JCI  Accredited    JCI, to 2028       │
                      └──────────────────────────────────────┘`,
        bestFor: ["restaurant", "health-clinic", "edtech", "automotive", "kids-toys", "law-consulting", "beauty-skincare"],
        personality: ["trustworthy", "serious", "honest", "structured", "calm"],
        avoidWhen: "No outside body grades the business; don't invent a 'quality score'.",
        studiedFrom: "Restaurant hygiene ratings and car safety stars shown as grades with issuer and date; school pages with exam pass rates in a report card.",
    },
];
export const getStats = (id) => STATS_RECIPES.find((p) => p.id === id);
export const statsFamilyOf = (p) => STATS_FAMILIES.find((f) => f.id === p.family);
export const statsCount = STATS_RECIPES.length;
export const statsFamilyCount = STATS_FAMILIES.length;
