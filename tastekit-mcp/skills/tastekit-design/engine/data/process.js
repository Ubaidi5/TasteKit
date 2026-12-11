// The how-it-works catalog. "How it works" (process, steps, our approach) is the section that tells a visitor what
// happens after they say yes: the steps, who does what, how long it takes. The AI default is three icon circles
// joined by a dotted line, "Sign up / Customise / Launch"; real sites pick something that makes the steps feel
// real instead: the number of the step set large, a line the eye follows, the product changing at each step, the
// clock or the calendar, a drawn diagram, photos of the place, or where your order stands right now. Each recipe is
// that carrier, how the steps are arranged, what moves, what it needs from the client, and its phone plan.
// Studied from 813 Dribbble shots (25 searches: how it works, our process, process steps, timeline section,
// workflow section, booking process, roadmap section, our approach, methodology, 3 steps…), about 310 looked at
// closely on contact sheets, about 95 ideas noted, plus the process patterns in the layout library.
//
// Writing rules that hold for every recipe:
//  - Each step is something that happens, with who does it ("We measure the room", "You approve the drawing"),
//    never an abstract verb ("Discover / Design / Deliver") with no detail.
//  - Say how long: per step ("Day 1", "about 20 minutes", "weeks 3–5") and in total in the head ("Four steps,
//    about six weeks").
//  - 3–5 steps. More means grouping into phases; fewer means it isn't a process.
//  - The last step ends somewhere the visitor wants to be (the keys, the first payout, the album), followed by the
//    action that starts step one.
export const PROCESS_PHONE_LAYOUTS = {
    stack: "One column: each step whole (number, name, what happens, how long, its picture) before the next.",
    rail: "One vertical line down the left edge with the step numbers on it and each step's text to the right; paths, arcs, flowcharts and week bars all become this.",
    "swipe-row": "The steps become a horizontal scroll-snap row: each card about 84% of the screen wide so the next one peeks, with a count and buttons.",
    accordion: "Every step is a row with its number and name; tapping opens what happens, how long and its picture. The first one is open.",
    "one-at-a-time": "A row of numbered 44px tabs (or a stepper) sits right above one visual; tapping a number swaps the visual and its text.",
};
/** Rules every how-it-works section follows on phones, whatever its recipe. */
export const PROCESS_PHONE_RULES = [
    "The head (with the step count and the total time) and step 1 whole are on the first screen of the section.",
    "Every horizontal line, arc, zig-zag, flowchart or week bar becomes one vertical rail down the left: the numbers sit on the line, the text to their right; nothing scrolls sideways except a deliberate swipe row.",
    "Step numbers stay real text and at most 56px on phones, so the number never pushes its own step off the screen.",
    "Nothing pins on phones: a sticky list beside one visual becomes each step followed by its own visual, or numbered tabs above one visual.",
    "Switchers (tabs, steppers, numbered dots) become a row of 44px+ targets directly above the visual they change; the current step is marked by more than colour (filled, bold, a bar).",
    "Each step's picture gets a phone crop (4:5 or 16:10) or goes when it only decorates; a UI crop shows one readable part at real size, never a whole screen shrunk.",
    "Times, dates and durations stay beside their step (Day 1, 8:00, weeks 3–5), never in a separate legend.",
    "The action after the last step (book, apply, start) is a full-width 48px button.",
    "Hover does nothing on a phone: whatever appears on hover (a month's detail, a tag's note) is shown by default or opens on tap with aria-expanded.",
];
/** The phone rules in one line, for the spec (the full list is in the catalog and the layout skill's process.md). */
export const PROCESS_PHONE_SUMMARY = "head with step count + total time and step 1 whole on the first screen; every line, arc, flowchart or week bar becomes one vertical rail on the left; numbers stay text, ≤56px; nothing pins (each step gets its own visual, or numbered tabs above one visual); switchers are 44px tabs right above what they change; pictures get a phone crop, UI crops stay readable; durations stay beside each step; the closing action is a full-width 48px button; nothing depends on hover.";
export const PROCESS_FAMILIES = [
    { id: "numbered", name: "Numbers lead", idea: "The step number is the design: set large, in rows, or one huge numeral at a time, with the words held by hairlines." },
    { id: "path", name: "Joined by a line", idea: "A line the eye follows from the first step to the last: a stepper, a drawn path, a centre timeline, an arc." },
    { id: "product", name: "The product at each step", idea: "Each step shows the real thing at that moment: the screen, the object being made, the command and its output." },
    { id: "time", name: "On the clock and calendar", idea: "The steps are times: hours of one day, weeks of a project, months of a year. The visitor sees when each thing happens as well as what happens." },
    { id: "diagram", name: "Drawn as a diagram", idea: "A flowchart, a technical drawing with tags, or a map of who hands what to whom: for processes with branches or parties." },
    { id: "picture", name: "Photos and drawings", idea: "Each step is a picture of the place or the people, a drawn chapter, or a note pinned to a board." },
    { id: "status", name: "Where you are now", idea: "The process shown as something you can track: done, now, next; a checklist with a progress bar; a table of who does what and how long." },
];
export const PROCESS_RECIPES = [
    // ---------------- numbered ----------------
    {
        id: "index-rows",
        family: "numbered",
        name: "Numbered index rows",
        summary: "Each step is a full-width row held by hairlines: a big numeral, the phase in caps, a one-line heading and the three or four things that actually happen, listed small.",
        visual: "type",
        interaction: "static",
        pins: false,
        stage: "dark",
        needs: ["words"],
        images: 0,
        steps: [3, 5],
        layers: ["the page (dark or light)", "hairline rules between rows", "per row: numeral, phase word, heading, sub-task list, duration"],
        head: "A full-sentence head on the left above the rows ('Four phases, about eight weeks'), the CTA on the right of the same line.",
        step: "Numeral (72–96px) in column 1, the phase in caps under it ('DEFINE'), a heading in column 2 ('Get a clear path to more sales'), 3–4 sub-tasks as a small list in column 3, the duration right-aligned ('Weeks 1–2').",
        grid: "Rows span 12 columns: numeral + phase 3, heading 4, sub-tasks 4, duration 1; 40px padding per row; rules full-width.",
        type: "Numerals in the display face, tabular; phase words 12px mono caps; headings 24–28px; sub-tasks 15px.",
        colour: "One ink on the page; the rules at 20% ink; the current phase (if shown) gets the accent numeral, nothing else.",
        mobile: {
            layout: "stack",
            order: ["head", "for each row: numeral and phase on one line", "the heading", "the sub-tasks", "the duration", "the CTA"],
            items: "Each row whole, stacked, rule between rows.",
            visual: "No picture.",
            keep: ["the sub-task lists", "durations"],
            drop: ["the four-column grid"],
            tap: "Nothing to tap except the CTA (full width, 48px).",
            tablet: "Numeral + phase left (3 cols), heading and sub-tasks right.",
            watch: "Four columns squeezed to 375px leave three words per line; restack the row.",
        },
        motion: "Rows rise 16px and their rule draws left to right as each enters (once). Static under reduced motion.",
        a11y: "An ordered list (ol) of steps; each heading is an h3; numerals are part of the list order, aria-hidden if CSS repeats them.",
        wireframe: `Four phases, about eight weeks.            [ Book a call ]
──────────────────────────────────────────────────
01      Get a clear path       · user research    Wk 1–2
DEFINE  to more sales          · competitor scan
──────────────────────────────────────────────────
02      Design the pages       · wireframes       Wk 3–5
DESIGN  people actually use    · visual design
──────────────────────────────────────────────────`,
        bestFor: ["creative-agency", "designer-portfolio", "architecture-studio", "law-consulting", "developer-tool", "saas", "ai-product", "photographer-portfolio"],
        personality: ["confident", "minimal", "editorial", "precise", "structured"],
        avoidWhen: "The steps are for consumers doing something quick (sign up, order): rows of sub-tasks make a 3-minute thing look like a project.",
        studiedFrom: "Studio 909's 01/02/03 rows with DEFINE/DESIGN/DEPLOY and bulleted sub-steps; Lazarev's phase columns listing sub-tasks in caps; agency process grids with phase tags.",
    },
    {
        id: "giant-numeral-slider",
        family: "numbered",
        name: "Giant numeral slider",
        summary: "One step at a time over a full-width photo of that moment: a huge numeral cropped by the edge, the step name large beside it, a sentence of detail, and arrows with a counter to move on.",
        visual: "photo",
        interaction: "switch",
        pins: false,
        stage: "photo",
        needs: ["photos"],
        images: 4,
        steps: [3, 5],
        layers: ["the step's photo, full bleed", "a dark gradient on the lower half", "the numeral at 280–360px, cropped by the left edge", "step name, one line of detail, duration", "arrows and counter bottom-right"],
        head: "A small label top-left over the photo ('Your treatment, step by step'); the step name is the real head.",
        step: "Photo of that moment (the consultation, the scan, the fitting), the numeral, the step name at 48–56px, 1–2 lines of what happens, how long ('45 minutes').",
        grid: "Full bleed, 80vh; text block bottom-left 6/12; controls bottom-right; the next step's photo peeks as a 12px strip on the right edge.",
        type: "Numeral in a light display weight with tight tracking; step name in the display face; detail 17px.",
        colour: "White text on the gradient; the counter's current number in the accent.",
        mobile: {
            layout: "swipe-row",
            order: ["label", "the steps as a swipe row of 4:5 photo cards", "count and arrows"],
            items: "Each card a 4:5 photo with the numeral (≤56px) and name over its lower third, the detail and duration under the photo.",
            visual: "4:5 crop on the person or the hands.",
            keep: ["duration per step"],
            drop: ["the cropped 300px numeral (56px, uncropped)", "the peek strip"],
            tap: "Arrows 44px beside the count; swipe moves one step.",
            tablet: "Full-width slider at 16:10.",
            watch: "A 300px numeral on a phone is the only thing on screen; shrink it and put the words under the photo.",
        },
        motion: "Next: the photo cross-fades and scales 1.04→1, the numeral rolls up to the next digit (300ms). Instant under reduced motion.",
        a11y: "A carousel region with aria-roledescription, previous/next buttons with labels, a live '2 of 4'; nothing advances by itself.",
        wireframe: `┌──────────────────────────────────────────┐
│ YOUR TREATMENT, STEP BY STEP              │
│        [ photo: the consultation ]        │
│▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓│
│01  Consultation & X-rays                  │
│ █  We look, scan, and show you the plan.  │
│    45 minutes              02 / 04  ← →  │
└──────────────────────────────────────────┘`,
        bestFor: ["health-clinic", "beauty-skincare", "automotive", "fitness-gym", "hotel-travel", "real-estate", "wedding"],
        personality: ["cinematic", "bold", "premium", "calm", "confident"],
        avoidWhen: "There's no real photo of each step; four stock photos in a slider is a brochure.",
        excludeWhen: ["no-photos"],
        studiedFrom: "A dental clinic's treatment slider with a giant 01 over the consultation photo; a slider with a huge cropped 02 and 'Ongoing support'; car-care steps with big numbers on dark photos.",
    },
    {
        id: "serif-steps-photo",
        family: "numbered",
        name: "Serif steps beside a photo",
        summary: "A tall photo of the place on one side and, on the other, a serif head ('From first enquiry to hearing') above three or four quiet numbered steps, each one line of what happens and who does it.",
        visual: "photo",
        interaction: "static",
        pins: false,
        stage: "light",
        needs: ["photos", "words"],
        images: 1,
        steps: [3, 4],
        layers: ["a warm paper page", "the photo, 5/12, full section height", "the head and the numbered list, 6/12"],
        head: "A serif head that names the journey's two ends ('From first enquiry to hearing'), a small label above ('How it works').",
        step: "A small numeral (01) in the accent, the step name in the serif at 24px, one line of what happens in the body face ('I review the papers and give a clear view within a week'), the time in small caps.",
        grid: "Photo 5 columns, bleeding to the top and bottom of the section; text 6 columns with one column of air; steps separated by 32px, a hairline under each.",
        type: "Head in a serif at 48–56px; step names serif 24px; detail 16px; numerals 13px mono or old-style figures.",
        colour: "Paper and ink; numerals in one muted accent (oxblood, forest); no tinted cards.",
        mobile: {
            layout: "stack",
            order: ["label", "head", "the photo, 16:10", "the steps", "the action"],
            items: "Steps stacked with their numerals, one line each kept.",
            visual: "Photo becomes a 16:10 strip under the head.",
            keep: ["the serif", "the time per step"],
            drop: ["the full-height photo crop"],
            tap: "Only the action (full width).",
            tablet: "Photo 4 columns, text 8.",
            watch: "A full-height photo stacked first pushes all steps below the first screen; crop it and put it after the head.",
        },
        motion: "None beyond a plain fade-in; it's a quiet section.",
        a11y: "An ordered list; the photo has alt naming the place ('The chambers' library').",
        wireframe: `┌──────────┐   HOW IT WORKS
│          │   From first enquiry
│  photo   │   to hearing
│ (library)│   01 Confidential enquiry
│          │      Send a short outline. Reply in a day.
│          │   02 Initial review
│          │      I read the papers and say what I think.
└──────────┘   03 Advice and representation`,
        bestFor: ["law-consulting", "architecture-studio", "health-clinic", "real-estate", "jewelry", "wedding", "furniture-home", "nonprofit"],
        personality: ["calm", "trustworthy", "editorial", "classic", "premium"],
        avoidWhen: "The process is a fast self-serve signup; the quiet serif reads as slow.",
        studiedFrom: "A barrister's site with a library photo and 'From first enquiry to hearing' in three serif steps; a coach's photo beside three numbered step cards; Step One/Two/Three beside a photo with stats under.",
    },
    // ---------------- path ----------------
    {
        id: "stepper-line",
        family: "path",
        name: "Stepper on a line",
        summary: "A horizontal line with a numbered node for each step; the chosen node fills and stretches into a pill with the step's name, and a picture above the line shows that step.",
        visual: "object",
        interaction: "switch",
        pins: false,
        stage: "light",
        needs: ["photos"],
        images: 4,
        steps: [3, 5],
        layers: ["the page", "the step picture, centred above (product or photo, 16:9)", "the line with nodes", "the step text under the chosen node"],
        head: "A short head centred above the picture ('How to brew it'), with the total time ('Four steps, six minutes').",
        step: "Node: a 40px circle with the number; chosen: a pill with the number and name. Under the line: 2 lines of what to do and the time.",
        grid: "Picture 8 columns centred; the line spans 10 columns with nodes evenly spaced; the text sits under the chosen node.",
        type: "Head in the display face at 40–48px; node numbers 15px semibold; step text 16px.",
        colour: "Line at 25% ink; unvisited nodes outlined; visited filled in ink; the chosen pill in the accent.",
        mobile: {
            layout: "one-at-a-time",
            order: ["head", "the picture (4:5)", "the numbered nodes as a row of 44px buttons", "the step text"],
            items: "Nodes stay a horizontal row (3–5 fit at 44px); the line shortens to join them.",
            visual: "Picture 4:5, cropped on the object.",
            keep: ["the line between nodes", "times"],
            drop: ["the pill stretch (the chosen node fills instead)"],
            tap: "Each node a 44px button; swipe on the picture also moves steps.",
            tablet: "As desktop at 10 columns.",
            watch: "Step names inside 5 pills don't fit 375px; show only numbers on the line and the name below.",
        },
        motion: "The pill slides along the line to the chosen node (300ms) and the picture cross-fades. Instant under reduced motion.",
        a11y: "A tablist of node buttons ('Step 2 of 4: Grind'), aria-current on the chosen one; the picture has alt per step.",
        wireframe: `           How to brew it
     Four steps, about six minutes
        ┌───────────────────────┐
        │   [ photo: step 2 ]   │
        └───────────────────────┘
   (1)────(2 Grind)────(3)────(4)
        18 g, medium-fine, like sand. 30 s`,
        bestFor: ["beauty-skincare", "coffee-cafe", "kids-toys", "fashion-ecommerce", "edtech", "saas", "fintech"],
        personality: ["clean", "friendly", "modern", "calm", "practical"],
        avoidWhen: "Steps happen over weeks or between people; a stepper reads as a single sitting.",
        studiedFrom: "A product photo above a numbered stepper with the current step as a filled pill ('How to Microdose'); year dots with the chosen one enlarged; coloured numbered tiles with a dotted progress line.",
    },
    {
        id: "drawn-path",
        family: "path",
        name: "Hand-drawn path",
        summary: "A loose hand-drawn line wanders across the section, through a small drawing for each step (the home visit, the workshop, the van at the door), with the step's name and one line under each drawing.",
        visual: "drawing",
        interaction: "static",
        pins: false,
        stage: "light",
        needs: ["drawings"],
        images: 0,
        steps: [3, 5],
        layers: ["a warm page", "the path: one SVG stroke, dashed or solid, in the accent", "spot drawings sitting on the path", "step labels under each drawing"],
        head: "A friendly head centred above ('Our simple three-step process') and a line on the total time.",
        step: "A 96–120px spot drawing in the line style, the step name (17px semibold), one line of detail, a small time tag.",
        grid: "The path runs the full content width in a gentle S; drawings sit at its crests and troughs, alternating 40px up and down.",
        type: "Head in a rounded or friendly face; labels in the body face.",
        colour: "Path and drawings in the accent on paper; one fill colour inside the drawings.",
        mobile: {
            layout: "rail",
            order: ["head", "the path redrawn as a vertical wavy line on the left", "each drawing (72px) with its label to the right"],
            items: "Steps run down the rail, drawing on the line, text beside it.",
            visual: "Drawings shrink to 72px.",
            keep: ["the drawings", "the hand-drawn line"],
            drop: ["the S-curve across the width"],
            tap: "Nothing to tap except the action.",
            tablet: "The S path stays, 3 steps per row.",
            watch: "A horizontal S path at 375px makes 40px drawings and 9px labels; turn it vertical.",
        },
        motion: "The path draws itself (stroke-dashoffset) as the section scrolls in, and each drawing pops in when the line reaches it. Under reduced motion it's drawn already.",
        a11y: "The path and drawings are decorative (aria-hidden); the steps are an ordered list.",
        wireframe: `       Our simple three-step process
   ┌─┐        ╭──────╮        ┌─┐
   │⌂│ ─────╯  ┌─┐   ╰──────│▣│
   └─┘         │✂│           └─┘
 Home visit    └─┘      Delivery &
 & 3D design  We build   installation`,
        bestFor: ["kids-toys", "furniture-home", "edtech", "coffee-cafe", "nonprofit", "restaurant", "event-conference"],
        personality: ["friendly", "playful", "warm", "crafted", "human"],
        avoidWhen: "The brand is formal or technical, or no one can draw the spot illustrations in one consistent style.",
        studiedFrom: "A furniture site's orange wavy line through home visit, workshop and delivery; a dotted wavy line linking coloured step dots; spot illustrations per step for selling a home.",
    },
    {
        id: "centre-timeline",
        family: "path",
        name: "Centre timeline",
        summary: "A vertical line down the middle of the section that fills with colour as you scroll; steps sit alternately left and right of it, each with a small picture, and the numbered dot lights up as its step arrives.",
        visual: "ui",
        interaction: "scroll",
        pins: false,
        stage: "light",
        needs: ["words"],
        images: 3,
        steps: [3, 6],
        layers: ["the page", "the grey line, centre", "the filled part of the line (grows with scroll)", "numbered dots on the line", "step blocks alternating sides, each with a small visual"],
        head: "A head centred above the line ('Get started in three steps'), with the total time.",
        step: "Dot with the number on the line; on one side the step name and 2 lines; on the other side its visual (a UI crop, a photo, an icon card), level with the dot.",
        grid: "Line on the centre axis; text and visual each 5 columns, swapping sides per step; 120px between steps.",
        type: "Step names 24px; detail 16px; numbers 14px semibold inside the dots.",
        colour: "Line in 15% ink, its filled part and the reached dots in the accent; unreached dots outlined.",
        mobile: {
            layout: "rail",
            order: ["head", "the line moves to the left edge", "each step: dot, name, detail, then its visual under the text"],
            items: "All steps on the right of a left rail; the fill still follows the scroll.",
            visual: "Visuals full width of the text column, 16:10.",
            keep: ["the fill", "the dots"],
            drop: ["the alternating sides"],
            tap: "Nothing to tap.",
            tablet: "Centre line kept, visuals smaller.",
            watch: "Alternating sides at 375px gives 150px columns; move the line to the left.",
        },
        motion: "The fill height follows scroll progress through the section (scroll-driven animation or a small observer); dots turn on as the fill passes them. Under reduced motion the line is fully filled.",
        a11y: "An ordered list; the line and fill are decorative; reached state isn't needed by screen readers.",
        wireframe: `      Get started in three steps
              │
 Create your  ●1   [ UI crop: sign-up ]
 account      │
              ┃
 [ UI crop ]  ●2   Connect your bank
              ┃
 Get paid     ○3   [ UI crop: payout ]`,
        bestFor: ["saas", "fintech", "health-clinic", "real-estate", "nonprofit", "edtech", "event-conference"],
        personality: ["clear", "structured", "modern", "calm", "trustworthy"],
        avoidWhen: "There are only two steps, or the steps have nothing to show beside them (empty alternating sides look broken).",
        studiedFrom: "A vertical centre line with step mock-ups zig-zagging; a dark vertical timeline with glowing numbered orbs on alternating sides; a vertical line with numbered circles for a blood-test service.",
    },
    {
        id: "arc-steps",
        family: "path",
        name: "Steps around an arc",
        summary: "A round photo or drawing of the treatment, the product or the room at the centre, with the steps placed along a thin semicircle around it, each a small number, a name and a line.",
        visual: "photo",
        interaction: "static",
        pins: false,
        stage: "light",
        needs: ["photos"],
        images: 1,
        steps: [3, 5],
        layers: ["the page", "a thin semicircle (or full circle) line", "the centre picture in a circle", "step labels at points along the arc"],
        head: "The head on the left ('Get started in minutes') or centred above; the arc takes the rest.",
        step: "A 32px numbered dot on the arc, then the name (18px) and one line of detail beside it, on the outside of the arc.",
        grid: "Arc radius ~320px centred in the right 8 columns; steps at equal angles; head 4 columns left.",
        type: "Head 44px; step names 18px; detail 14px.",
        colour: "Arc in 20% ink; dots in the accent; the centre picture is the only colour mass.",
        mobile: {
            layout: "rail",
            order: ["head", "the centre picture (1:1, 240px)", "the steps on a straight vertical rail"],
            items: "The arc straightens into a rail under the picture.",
            visual: "The round picture 240px, centred.",
            keep: ["the round picture"],
            drop: ["the arc"],
            tap: "Nothing to tap.",
            tablet: "Arc kept at a smaller radius.",
            watch: "Labels placed around a 300px arc on a phone collide; straighten it.",
        },
        motion: "The arc draws round (stroke) and the labels fade in in order. Static under reduced motion.",
        a11y: "Ordered list in reading order (the arc order is visual only); the picture's alt names the treatment.",
        wireframe: `Get started            ●1 Connect & set goals
in minutes.          ╱
                   ╱  ┌──────┐
                  │   │ photo│   ●2 We assist
                   ╲  └──────┘
                     ╲
                       ●3 Review and improve`,
        bestFor: ["beauty-skincare", "health-clinic", "architecture-studio", "coffee-cafe", "hotel-travel", "jewelry", "ai-product"],
        personality: ["calm", "elegant", "premium", "soft", "crafted"],
        avoidWhen: "More than 5 steps or long step text; the arc only has room for a name and a line.",
        studiedFrom: "Steps placed along a semicircle beside an illustration ('Get started in minutes'); a circular interior photo with stages listed around it; numbered coins on a curved line above step cards.",
    },
    // ---------------- product ----------------
    {
        id: "list-and-visual",
        family: "product",
        name: "Steps list beside one visual",
        summary: "The steps as a short list on the left with a bar marking the current one; one large visual on the right shows that step (a screen, a photo), and it changes as you scroll through the list or click a step.",
        visual: "ui",
        interaction: "scroll",
        pins: true,
        stage: "light",
        needs: ["ui"],
        images: 4,
        steps: [3, 5],
        layers: ["the page", "the steps list, left 5/12", "the visual panel, right 6/12, sticky while the list scrolls", "the current step's visual inside the panel"],
        head: "A head above the list ('From sign-up to first payout, without the paperwork'), left-aligned.",
        step: "In the list: number, name, and (only for the current step) 2 lines of detail and the time; a 3px bar on its left. In the panel: that step's screen or photo.",
        grid: "List 5 columns; visual 6 columns at 4:3 in a soft panel; the section is as tall as the steps × 60vh so each step gets a scroll beat.",
        type: "Step names 20px, the current one semibold; detail 16px.",
        colour: "Panel in a tint of the accent or the surface tone; the current bar in the accent; others at 40% ink.",
        mobile: {
            layout: "stack",
            order: ["head", "for each step: number and name, detail, then its visual (16:10)"],
            items: "No pinning: each step is followed by its own visual.",
            visual: "Each UI crop 16:10, cropped to the part the step is about.",
            keep: ["every step's visual"],
            drop: ["the sticky panel", "the bar"],
            tap: "Nothing to tap.",
            tablet: "Sticky panel kept if the screen is 900px+ tall; otherwise stacked.",
            watch: "A sticky panel on a phone covers the list it belongs to; never pin below 900px.",
        },
        motion: "The panel sticks (position: sticky) while the list scrolls; when a step crosses the middle it becomes current and the panel cross-fades (250ms). Clicking a step scrolls to it. Under reduced motion it's a static list with each visual under its step.",
        a11y: "The list is real buttons or links that move focus to the step; the panel is aria-live=polite; it releases the scroll at the end.",
        wireframe: `From sign-up to first payout
┃ 01 Create an account    ┌───────────────┐
┃    2 minutes, no card   │               │
  02 Connect your bank    │  [ screen of  │
  03 Send your first      │   step 1 ]    │
     invoice              │               │
  04 Get paid             └───────────────┘`,
        bestFor: ["saas", "ai-product", "fintech", "developer-tool", "edtech", "health-clinic"],
        personality: ["clear", "modern", "product", "precise", "calm"],
        avoidWhen: "The page already pins a section, or there are no real screens or photos per step.",
        studiedFrom: "A list of steps left with the active one marked and one device visual right; '/How we work?' as a stacked accordion with the open step's dark photo; right-side numbered tabs switching a big photo and paragraph.",
    },
    {
        id: "screen-cards",
        family: "product",
        name: "A screen for every step",
        summary: "Three or four cards in a row, each showing a cropped piece of the real product at that step (the form, the match, the payout), with the step number, its name and one line under the crop.",
        visual: "ui",
        interaction: "static",
        pins: false,
        stage: "light",
        needs: ["ui"],
        images: 0,
        steps: [3, 4],
        layers: ["the page", "cards with the card radius", "inside each: the UI crop on a tinted panel", "number, name and line under it"],
        head: "A head centred or left ('Start trading in three steps') and the time it takes.",
        step: "A tinted panel (4:3) with a tight UI crop that shows the step's one action; then 'Step 1' in mono, the name (20px), one line, the time.",
        grid: "3 or 4 equal columns, 20px gaps; panels share one tint (or a tint per step from the palette).",
        type: "Step labels 12px mono; names 20px semibold; detail 15px.",
        colour: "Light cards, tinted UI panels; UI crops in the product's real colours.",
        mobile: {
            layout: "swipe-row",
            order: ["head", "the cards as a swipe row", "count"],
            items: "Cards 84% wide, crop on top, text under.",
            visual: "UI crops stay at real size and show one control each.",
            keep: ["the crops", "step labels"],
            drop: [],
            tap: "Arrows 44px beside the count.",
            tablet: "Two columns.",
            watch: "Whole screenshots shrunk into cards become grey noise on a phone; crop each one to the one thing the step is about.",
        },
        motion: "Cards rise 24px one after another (once); the UI inside each animates its one action (a check appears, a number counts). Static under reduced motion.",
        a11y: "Ordered list of figures; each crop has alt describing what it shows ('The sign-up form, two fields').",
        wireframe: `       Start trading in three steps
┌──────────┐ ┌──────────┐ ┌──────────┐
│░[form]░░░│ │░[wallet]░│ │░[chart]░░│
│░░░░░░░░░░│ │░░░░░░░░░░│ │░░░░░░░░░░│
│STEP 1     │ │STEP 2     │ │STEP 3     │
│Create an  │ │Fund your  │ │Trade with │
│account    │ │wallet     │ │a limit    │`,
        bestFor: ["saas", "ai-product", "fintech", "edtech", "developer-tool"],
        personality: ["modern", "clean", "product", "friendly", "precise"],
        avoidWhen: "There's no product UI; three icons in three cards is the slop this replaces.",
        studiedFrom: "Three cards each with a product UI crop ('Start trading in 3 simple steps', 'Set up powerful workflows'); a 2×2 bento of numbered steps with a UI mock each; product screenshots per step side by side.",
    },
    {
        id: "changing-object",
        family: "product",
        name: "The object, step by step",
        summary: "The same object shown once per step as it changes (the blank card, the card with your art, the card in its sleeve; the rough stone, the cut, the ring), in a row of tall cards each with the step under it.",
        visual: "object",
        interaction: "hover",
        pins: false,
        stage: "dark",
        needs: ["object"],
        images: 3,
        steps: [3, 4],
        layers: ["a dark or deep-tint page", "tall cards, slightly turned (−3° to 3°)", "the object photographed or rendered at that stage, centred in each card", "the number and step text at the bottom of each card"],
        head: "A head centred above ('Your ring, from sketch to your finger') with the total time.",
        step: "The object at that stage (photo, same angle and light in every card); the number (01) top-left; step name and one line at the bottom; time.",
        grid: "3 cards across 10 columns, overlapping slightly, the middle one raised 24px; each 3:4.",
        type: "Head in the display face; numbers 14px mono; step names 22px.",
        colour: "Deep background; cards one step lighter; the object is the only colour.",
        mobile: {
            layout: "swipe-row",
            order: ["head", "the cards as a swipe row (straightened)", "count"],
            items: "Cards straight, 80% wide, the object still in the same position in each so swiping reads as the change.",
            visual: "Object photos 3:4, same crop in every card.",
            keep: ["the same angle across steps"],
            drop: ["rotation", "overlap"],
            tap: "Swipe; arrows 44px.",
            tablet: "Three cards, smaller, no overlap.",
            watch: "Stacked, the change between steps is lost; keep them side by side in a swipe row.",
        },
        motion: "Hovering a card straightens it and lifts it 8px; the cards deal in from the left as the section enters. Static under reduced motion.",
        a11y: "Ordered list of figures; each photo's alt says the stage ('The ring after stone setting').",
        wireframe: `   Your ring, from sketch to your finger
  ╱────────╲  ┌────────┐  ╱────────╲
 │01   ✎    │ │02  ◇   │ │03  ◎    │
 │ [sketch] │ │[setting]│ │ [ring]  │
 │Sketch &  │ │We cast &│ │Fitted & │
 │approve   │ │set it   │ │delivered│
  ╲────────╱  └────────┘  ╲────────╱`,
        bestFor: ["jewelry", "fashion-ecommerce", "coffee-cafe", "furniture-home", "fintech", "automotive", "beauty-skincare"],
        personality: ["crafted", "premium", "bold", "tactile", "confident"],
        avoidWhen: "The product doesn't visibly change between steps (software, a service).",
        studiedFrom: "Three tilted dark cards showing a custom credit card at each stage (create, choose skin, generate); customise-packaging steps; a medical test kit shown at order, collection and results.",
    },
    {
        id: "terminal-run",
        family: "product",
        name: "Three commands in a terminal",
        summary: "For developer tools: a terminal window where each step is a real command and its output (install, init, deploy), numbered in the gutter, with a one-line note beside each command.",
        visual: "ui",
        interaction: "static",
        pins: false,
        stage: "dark",
        needs: ["code"],
        images: 0,
        steps: [3, 4],
        layers: ["a dark page", "the terminal window (title bar, 3 dots)", "command blocks with step numbers in the gutter", "notes to the right of the window, level with each command"],
        head: "A head left ('From zero to deployed in about a minute') and a line under it.",
        step: "Gutter number; the command in mono with the prompt; 2–4 lines of real output (dimmed, with one green line); on the right, the step name and one line of what it does.",
        grid: "Terminal 7 columns; notes 4 columns right; each note top-aligned with its command.",
        type: "Mono at 15px for commands and output; notes in the body face.",
        colour: "Near-black terminal, output at 60% white, success lines in green; the page one step lighter.",
        mobile: {
            layout: "stack",
            order: ["head", "for each step: name and note, then its command block"],
            items: "One small terminal block per step, each with its own copy button.",
            visual: "Code blocks scroll sideways inside themselves if a line is long (the page doesn't).",
            keep: ["real commands", "copy buttons"],
            drop: ["the notes column"],
            tap: "Copy buttons 44px, labelled 'Copy step 2 command'.",
            tablet: "Terminal full width, notes as comments inside it.",
            watch: "Long commands wrap mid-flag at 375px; let the code block scroll inside, never the page.",
        },
        motion: "Each command types itself (30ms a character) and its output appears line by line, once, when the window enters. Under reduced motion all text is there.",
        a11y: "Each command is a <pre><code>; copy buttons have labels and announce 'Copied'; the typing is decorative.",
        wireframe: ` From zero to deployed       ┌ ● ● ● ───────────────┐
 in about a minute.          │1 $ npm i -g pipeyard  │  Install
                             │  added 1 package       │
                             │2 $ pipeyard init       │  Link the repo
                             │  ✓ found Dockerfile    │
                             │3 $ pipeyard deploy     │  Ship it
                             │  ✓ live in 41 s        │
                             └────────────────────────┘`,
        bestFor: ["developer-tool", "ai-product", "saas"],
        personality: ["technical", "precise", "minimal", "confident", "modern"],
        avoidWhen: "The audience doesn't use a terminal; or the commands are invented (they'll be copied).",
        studiedFrom: "A dark 'built for how dev work gets done' section with an input box and terminal output; an API test in 3 steps for a developer portal.",
    },
    // ---------------- time ----------------
    {
        id: "day-schedule",
        family: "time",
        name: "The day, hour by hour",
        summary: "The process is one day, and the section is its clock: four or five times set large in a row (8:00, 11:00, 2:00, 5:00), each with what happens then and a small photo, so the visitor can picture the day.",
        visual: "type",
        interaction: "static",
        pins: false,
        stage: "dark",
        needs: ["day"],
        images: 4,
        steps: [3, 6],
        layers: ["the page", "a thin rule with ticks for the hours", "times in large numerals above the rule", "under each time: what happens, a small photo"],
        head: "A head that names the day's two ends ('Breakfast to living room in one day') left-aligned.",
        step: "Time at 64–80px tabular; the step name (18px semibold); 2 lines of what happens; an optional 4:3 photo under it.",
        grid: "4–5 equal columns across 12; the hour rule runs under the times with a tick per column.",
        type: "Times in the display face, light or regular weight, tabular figures; names 18px; detail 15px.",
        colour: "Dark (evening) or light; times in the text colour; the tick rule and 'now' marker in the accent.",
        mobile: {
            layout: "rail",
            order: ["head", "the hour rule turns vertical on the left", "each time (40–48px) with its step to the right", "photos under the text"],
            items: "A vertical timetable down the screen.",
            visual: "Photos 16:10 under each step, or dropped if they only decorate.",
            keep: ["the times", "the order of the day"],
            drop: ["the horizontal tick rule"],
            tap: "Nothing to tap except the action.",
            tablet: "Two rows of times.",
            watch: "Five 80px times in a row at 375px is a wall of digits; make it a vertical timetable.",
        },
        motion: "A 'now' marker slides along the rule to each time as the columns enter (once). Static under reduced motion.",
        a11y: "An ordered list; each time is in a <time datetime>; photos have alt.",
        wireframe: `Breakfast to living room in one day.
 8:00        11:00        2:00         5:00
 ──┼───────────┼───────────┼───────────┼──
 Diamond     Base and     Scrape and   Top coat,
 grind       flake        clear coat   walk on it
 [photo]     [photo]      [photo]      tomorrow`,
        bestFor: ["wedding", "event-conference", "health-clinic", "furniture-home", "automotive", "photographer-portfolio", "fitness-gym", "beauty-skincare"],
        personality: ["practical", "confident", "honest", "bold", "grounded"],
        avoidWhen: "The process isn't one day (it takes weeks, or the visitor does it whenever they want).",
        studiedFrom: "An epoxy garage floor site's install-day timeline with 8:00 / 11:00 / 2:00 as large numerals and what happens; an event agenda with times as the structure.",
    },
    {
        id: "week-gantt",
        family: "time",
        name: "Weeks as bars",
        summary: "The project laid out like a planner: weeks across the top, each phase a coloured bar from its start week to its end, with milestones as small flags and the final handover marked.",
        visual: "diagram",
        interaction: "hover",
        pins: false,
        stage: "brand",
        needs: ["weeks"],
        images: 0,
        steps: [3, 6],
        layers: ["a field (bright brand colour or paper)", "the week grid: column lines and week labels", "phase bars, one per row, offset to their weeks", "milestone flags and a final 'handover' marker"],
        head: "A head that says how long ('Your website, live in eight weeks') above the chart, left-aligned.",
        step: "A bar labelled with the phase name inside it, starting and ending on its weeks; on hover or focus a note shows what you'll have at the end of it and what we need from you.",
        grid: "Week columns across 10–12 columns of the grid; one row per phase, 56px tall; bars overlap in time where phases do.",
        type: "Phase names 15px semibold in the bars; week labels 12px mono; head 48px.",
        colour: "Bars in 2–3 tones of one palette; milestones in the accent; the grid at 15% ink.",
        mobile: {
            layout: "rail",
            order: ["head", "each phase as a row: name, 'Weeks 3–5', a short bar showing its span within the whole", "the final handover"],
            items: "Each phase becomes a row with its week range written out and a thin span bar under it.",
            visual: "No picture.",
            keep: ["week ranges", "the handover marker"],
            drop: ["the full week grid", "hover notes become a line under each phase"],
            tap: "Nothing to tap.",
            tablet: "The chart kept, 8 weeks across.",
            watch: "A 12-week grid at 375px gives 25px weeks and unreadable bars; write the ranges out.",
        },
        motion: "Bars grow from their start week to their end (staggered, once). Static under reduced motion.",
        a11y: "Also a real table (visually hidden or below) of phase, start week, end week; bar notes reachable by keyboard.",
        wireframe: `Your website, live in eight weeks.
        W1   W2   W3   W4   W5   W6   W7   W8
ANALYSE ████████
DESIGN       ██████████████
BUILD                  █████████████████
LAUNCH                                ███ ⚑ Handover`,
        bestFor: ["creative-agency", "architecture-studio", "developer-tool", "saas", "law-consulting", "real-estate", "designer-portfolio"],
        personality: ["structured", "confident", "precise", "bold", "honest"],
        avoidWhen: "The timing depends on the client so much that any chart is a guess, or it's a same-day service.",
        studiedFrom: "A bright green MVP project timeline with phases as bars across weeks and a launch flag; step cards staggered down a column grid like a gantt.",
    },
    {
        id: "season-ribbon",
        family: "time",
        name: "The year as a ribbon",
        summary: "Twelve months in one ribbon across the section, each month shaded for what happens then (harvest, high season, enrolment, planting); choosing a month opens what to expect and what to book.",
        visual: "diagram",
        interaction: "hover",
        pins: false,
        stage: "light",
        needs: ["words"],
        images: 1,
        steps: [3, 12],
        layers: ["the page (or a soft photo of the place behind)", "the ribbon: 12 month cells", "season bands across the cells", "the chosen month's detail card under the ribbon"],
        head: "A head that answers the visitor's question ('The best months to come') centred above.",
        step: "A season band across its months with its name ('Apricot blossom, Mar–Apr'); a month cell shows a small icon; the detail card: what happens, what it's like, what to book, how far ahead.",
        grid: "Ribbon 12 equal cells across 12 columns, 72px tall; bands under it; detail card 6 columns centred below.",
        type: "Month labels 13px mono caps; season names 16px semibold; detail 16px.",
        colour: "Each season one tint of the palette; the chosen month outlined in ink.",
        mobile: {
            layout: "accordion",
            order: ["head", "the seasons as accordion rows ('Apricot blossom · Mar–Apr'), first open", "inside each: what happens, what to book"],
            items: "The seasons become the rows and the 12-cell ribbon goes.",
            visual: "One photo of the place under the head, optional.",
            keep: ["the season names and their months"],
            drop: ["the 12-month ribbon", "hover"],
            tap: "Rows 56px tall, summary buttons with aria-expanded.",
            tablet: "Ribbon kept, tap a month.",
            watch: "Twelve 30px month cells can't be tapped; switch to seasons.",
        },
        motion: "The season bands slide into place under the ribbon (once); the detail card cross-fades when the month changes. Static under reduced motion.",
        a11y: "Months are buttons (aria-pressed) in a group; the detail region is aria-live=polite; seasons also listed as text.",
        wireframe: `        The best months to come
 J  F  M  A  M  J  J  A  S  O  N  D
 ░░░░░▓▓▓▓▓░░░░░░██████████░░░▓▓▓▓▓░░░
       Blossom      High season   Gold
        ┌─────────────────────────┐
        │ APRIL · apricot blossom │
        │ Mild days, cold nights. │
        │ Book 6 weeks ahead.     │`,
        bestFor: ["hotel-travel", "coffee-cafe", "restaurant", "wedding", "edtech", "nonprofit", "event-conference", "music-artist"],
        personality: ["warm", "calm", "practical", "seasonal", "grounded"],
        avoidWhen: "Nothing about the business changes through the year; a ribbon of identical months says nothing.",
        studiedFrom: "A pink 'best time to visit Santorini' month ribbon; a history timeline scrolled by decade; year cards on a horizontal line.",
    },
    // ---------------- diagram ----------------
    {
        id: "flow-chart",
        family: "diagram",
        name: "Flowchart with branches",
        summary: "The process drawn as a real flowchart: boxes for steps joined by elbow connectors, a diamond where it branches (approved / needs changes), and the happy path picked out in the accent.",
        visual: "diagram",
        interaction: "static",
        pins: false,
        stage: "light",
        needs: ["words"],
        images: 0,
        steps: [4, 7],
        layers: ["a page with a faint dot grid", "connector lines (elbows, arrows)", "step boxes (cards) and one or two decision diamonds", "the happy path's connectors in the accent"],
        head: "A head left ('What happens after you send the brief') and a legend: the accent line is the usual path.",
        step: "A card 220px wide: a small label (TRIGGER, STEP, CHECK), the step name, one line, who does it (a small avatar or 'You' / 'Us').",
        grid: "Left to right in 3–4 columns, stepping down like a staircase; branches drop to a second row and rejoin.",
        type: "Labels 11px mono caps; names 16px semibold; detail 14px.",
        colour: "Neutral cards; connectors at 30% ink; the happy path and its arrows in the accent; decisions in a second tint.",
        mobile: {
            layout: "rail",
            order: ["head", "the happy path as a vertical rail of cards", "branches as an indented note under the decision ('If changes are needed: back to step 2, usually 2 days')"],
            items: "The main path goes straight down; side branches become indented notes.",
            visual: "No picture.",
            keep: ["who does each step", "the decision"],
            drop: ["the dot grid", "elbow connectors (straight rail instead)"],
            tap: "Nothing to tap.",
            tablet: "Two columns, branches kept.",
            watch: "A left-to-right flowchart at 375px needs sideways scrolling or 8px labels; make the main path a rail.",
        },
        motion: "Connectors draw from the start box onward as the section enters, boxes appear when their line arrives. Static under reduced motion.",
        a11y: "An ordered list of steps with the branch as a nested list; the drawn chart is aria-hidden.",
        wireframe: `What happens after you send the brief
┌────────┐   ┌────────┐   ◇ Approved? ──yes──┌────────┐
│TRIGGER │──▶│ STEP   │──▶◇                  │ STEP   │
│Brief in│   │Draft in│   │no                │Signed &│
└────────┘   │2 days  │   ▼                  │filed   │
             └────────┘ ┌────────┐           └────────┘
                        │Changes │──┘`,
        bestFor: ["ai-product", "developer-tool", "saas", "fintech", "law-consulting", "nonprofit"],
        personality: ["technical", "precise", "structured", "honest", "modern"],
        avoidWhen: "The process is linear with no branches; a flowchart for A→B→C is decoration.",
        studiedFrom: "Step boxes joined by elbow connectors in a staircase; a branching workflow with orange connector lines and cards (initiate, criteria, actions); a pink flow of boxes, arrows and stats.",
    },
    {
        id: "blueprint-callouts",
        family: "diagram",
        name: "Drawing with numbered tags",
        summary: "One technical drawing or photo of the thing being made or treated, with numbered tags pinned to its parts in order (1 the foundation, 2 the frame, 3 the glazing), and each tag's step written in a list beside it.",
        visual: "drawing",
        interaction: "hover",
        pins: false,
        stage: "light",
        needs: ["drawings"],
        images: 1,
        steps: [3, 6],
        layers: ["a paper or blueprint-blue page", "the line drawing (or photo) centred", "leader lines from tags to parts", "numbered tags", "the step list beside the drawing"],
        head: "A head left ('From strategy to launch, part by part') above the list.",
        step: "A tag (28px circle, number) on the drawing with a leader line; in the list: number, step name, one line, time. Hovering a list item highlights its tag and part.",
        grid: "Drawing 7 columns; list 4 columns right; tags placed on the drawing in reading order.",
        type: "Head in the display face; list names 17px; tags 13px semibold.",
        colour: "Line work in ink (or white on blueprint blue); tags in the accent, the highlighted part filled with a tint.",
        mobile: {
            layout: "stack",
            order: ["head", "the drawing, full width, tags kept (numbers only)", "the step list under it"],
            items: "The list sits under the drawing; tags stay as numbers on it.",
            visual: "Drawing at full width, 4:3.",
            keep: ["the tags on the drawing", "the numbered list"],
            drop: ["leader lines that cross text", "hover highlight (tap a list item to highlight)"],
            tap: "List items 44px, highlight their tag on tap.",
            tablet: "Drawing above, list in two columns.",
            watch: "Tags with text labels on a phone drawing overlap; keep numbers only on the drawing.",
        },
        motion: "Leader lines draw from each tag to its part in order (once). Static under reduced motion.",
        a11y: "The drawing has alt summarising it; the list carries the steps; highlight is also on focus.",
        wireframe: `From strategy to launch,      ┌──────────────────┐
part by part                   │   ①──┐           │
1 Survey & strategy  wk 1      │      [drawing]   │
2 Structural design  wk 2–4    │  ③──┘   └──②     │
3 Build & install    wk 5–9    │        ④─┘       │
4 Commissioning      wk 10     └──────────────────┘`,
        bestFor: ["architecture-studio", "automotive", "furniture-home", "beauty-skincare", "health-clinic", "jewelry", "real-estate"],
        personality: ["precise", "crafted", "technical", "premium", "structured"],
        avoidWhen: "There's no single object the steps happen to (a service, an app).",
        studiedFrom: "An industrial robotics site's technical drawing with red step tags pinned around it; a face photo with treatment annotations; a building photo with steps 01–04 on either side.",
    },
    {
        id: "system-map",
        family: "diagram",
        name: "Who hands what to whom",
        summary: "The parties in the process drawn as blocks (you, us, the bank, the farmer) with the money, goods or data moving between them as labelled arrows, numbered in the order they happen.",
        visual: "diagram",
        interaction: "static",
        pins: false,
        stage: "light",
        needs: ["words"],
        images: 0,
        steps: [3, 6],
        layers: ["the page", "party blocks (isometric or flat cards, with a small icon or photo)", "arrows between them, each with a number and a label", "a numbered key under the diagram"],
        head: "A head that answers the trust question ('Where your money goes, step by step') centred above.",
        step: "An arrow from one party to the next with a number bubble and a short label ('2 · Rs 40,000 for seed'); in the key: the number, what happens, when.",
        grid: "3–4 parties arranged left to right (or in a triangle) across 10 columns; the key in a row of 3–4 columns under it.",
        type: "Party names 16px semibold; arrow labels 13px; key 15px.",
        colour: "Parties in neutral cards; arrows in the accent; one party (the visitor) highlighted.",
        mobile: {
            layout: "rail",
            order: ["head", "the parties down a vertical rail, arrows pointing down between them with their labels", "the key folded into the arrow labels"],
            items: "The map becomes a top-to-bottom chain.",
            visual: "Party icons 40px.",
            keep: ["the labels on the arrows", "the visitor's block marked"],
            drop: ["isometric depth", "the separate key"],
            tap: "Nothing to tap.",
            tablet: "Triangle layout kept, key below.",
            watch: "Arrows crossing a phone screen sideways turn into a tangle; chain the parties vertically.",
        },
        motion: "A dot travels along each arrow in order (once) as the section enters. Static under reduced motion.",
        a11y: "The steps are an ordered list (the key); the diagram is aria-hidden or has a summary alt.",
        wireframe: `     Where your money goes, step by step
 ┌──────┐ ①Rs 40,000 ┌──────────┐ ② seed + fertiliser ┌───────┐
 │ YOU  │──────────▶│  ZAMEEN  │───────────────────▶│FARMER │
 └──────┘           └──────────┘                     └───────┘
      ▲     ④ repaid + 9%            ③ harvest sold      │
      └──────────────────────────────────────────────────┘`,
        bestFor: ["fintech", "ai-product", "saas", "nonprofit", "developer-tool", "law-consulting"],
        personality: ["honest", "clear", "trustworthy", "structured", "modern"],
        avoidWhen: "Only two parties are involved (you and us); a map of two boxes is a sentence.",
        studiedFrom: "An isometric seller → store → buyer flow with pipes; a pink flow of boxes and arrows with percentages; an 'our approach' diagram of inputs converging on a point of view.",
    },
    // ---------------- picture ----------------
    {
        id: "photo-columns",
        family: "picture",
        name: "A photo for every step",
        summary: "Three or four tall photos side by side, each of that step happening (the guide at the airport, the jeep on the pass, the guesthouse door), with a number on the photo and the step under it.",
        visual: "photo",
        interaction: "static",
        pins: false,
        stage: "light",
        needs: ["photos"],
        images: 4,
        steps: [3, 4],
        layers: ["the page", "tall photos (3:4) in a row", "a numeral on each photo, top-left", "step name, one line and time under each"],
        head: "A head left ('Your trip, from Islamabad to the Hunza valley') and the total time on the right.",
        step: "Photo of the moment; numeral 32–40px on the photo; under it the name (20px), 2 lines, the time or day ('Day 2').",
        grid: "3 or 4 equal columns, 20px gaps; photos the same height; text top-aligned.",
        type: "Numerals in the display face, white on the photos; names 20px; detail 15px.",
        colour: "Photos carry the colour; text in ink on the page.",
        mobile: {
            layout: "swipe-row",
            order: ["head", "photo cards as a swipe row", "count"],
            items: "Cards 80% wide, photo 4:5 with the numeral, text under.",
            visual: "4:5 crops on the people or the moment.",
            keep: ["day/time per step"],
            drop: [],
            tap: "Arrows 44px beside the count.",
            tablet: "Two columns.",
            watch: "Four tall photos stacked are 2,400px of pictures before the action; swipe instead.",
        },
        motion: "Photos rise 24px one after another and scale 1.04→1 (once). Static under reduced motion.",
        a11y: "Ordered list of figures; alt describes each moment.",
        wireframe: `Your trip, from Islamabad to Hunza       6 days
┌──────┐ ┌──────┐ ┌──────┐ ┌──────┐
│01    │ │02    │ │03    │ │04    │
│[pick-│ │[jeep │ │[guest│ │[lake]│
│ up]  │ │ pass]│ │house]│ │      │
└──────┘ └──────┘ └──────┘ └──────┘
Met at   Over the  Your room  Attabad
arrivals Babusar   in Karimabad lake day`,
        bestFor: ["hotel-travel", "restaurant", "nonprofit", "fitness-gym", "real-estate", "wedding", "coffee-cafe", "automotive", "music-artist"],
        personality: ["warm", "human", "documentary", "grounded", "honest"],
        avoidWhen: "There's no real photo of each step; stock photos make every step look the same.",
        excludeWhen: ["no-photos"],
        studiedFrom: "A forest-carbon site's process as photo columns; four real-people photo cards 'Get qualified help in 4 steps'; car-care steps on dark photos.",
    },
    {
        id: "illustrated-chapters",
        family: "picture",
        name: "Illustrated chapters",
        summary: "The process told as a short illustrated book: tall line-drawn panels side by side, each a chapter with a big serif title ('The heart of the home awaits'), a short paragraph and the stage it covers.",
        visual: "drawing",
        interaction: "static",
        pins: false,
        stage: "light",
        needs: ["drawings"],
        images: 0,
        steps: [3, 5],
        layers: ["a cream or ink page", "tall panels (2:3) with a thin border", "a line illustration in each panel's top two-thirds", "chapter number, serif title and paragraph in the bottom third"],
        head: "A head that frames it as a story ('Buying a home takes four chapters').",
        step: "Line drawing of the moment (the site visit, the keys); 'Chapter 2' in small caps; title in a display serif at 32–40px; 2–3 lines; the stage ('Weeks 4–10').",
        grid: "3–4 panels across 12 columns, 16px gaps, each panel a frame; or a horizontal scroll of 5.",
        type: "Titles in a display serif; body 15px; chapter labels 12px caps.",
        colour: "Drawings in one ink (or two); panels on cream; an accent for the chapter labels.",
        mobile: {
            layout: "swipe-row",
            order: ["head", "panels as a swipe row", "count"],
            items: "Panels 80% wide, drawing above, chapter text below.",
            visual: "Drawings keep their aspect, panel 2:3.",
            keep: ["the serif titles"],
            drop: [],
            tap: "Arrows 44px.",
            tablet: "Two panels per row.",
            watch: "Stacked, four tall panels are a long scroll; swipe keeps the book feeling.",
        },
        motion: "Each panel's drawing draws its lines (stroke) when it enters. Static under reduced motion.",
        a11y: "Ordered list of chapters; drawings decorative or with short alt.",
        wireframe: `Buying a home takes four chapters
┌────────┐ ┌────────┐ ┌────────┐ ┌────────┐
│ /\\  ⌂ │ │  ⌂⌂⌂  │ │ [keys] │ │ [sofa] │
│drawing │ │drawing │ │drawing │ │drawing │
│CH. 1   │ │CH. 2   │ │CH. 3   │ │CH. 4   │
│The     │ │Pre-dry │ │The     │ │The     │
│search  │ │meeting │ │handover│ │first   │`,
        bestFor: ["real-estate", "wedding", "nonprofit", "edtech", "law-consulting", "health-clinic", "kids-toys"],
        personality: ["warm", "crafted", "editorial", "calm", "human"],
        avoidWhen: "The process is quick and transactional; chapters make it sound long.",
        studiedFrom: "A homebuyer's journey of tall line-illustration panels with big serif titles ('The heart of home awaits'); three arch-topped illustrated step cards; hand-drawn line illustrations along a scroll story.",
    },
    {
        id: "pinned-notes",
        family: "picture",
        name: "Notes on a board",
        summary: "The steps as numbered paper notes pinned on a board in a loose line, each slightly turned, with tape or a pin, a hand-lettered number and a short note in the brand's voice.",
        visual: "object",
        interaction: "hover",
        pins: false,
        stage: "dark",
        needs: ["words"],
        images: 0,
        steps: [3, 5],
        layers: ["a dark or cork-toned board", "notes (240px squares) in paper tints", "tape strips or pins", "a hand-drawn arrow between notes"],
        head: "A head top-left ('We tidied up the messy part') with a line on the total time.",
        step: "A note: a big hand-lettered number, 2–3 lines in a handwriting face, a small typed line at the bottom (who and how long).",
        grid: "Notes in a loose row across 10 columns, each nudged ±20px vertically and turned −4° to 4°; arrows between.",
        type: "Numbers 48px in a handwriting face; notes 20px handwriting; typed line 13px.",
        colour: "Board dark or cork; notes in 2–3 paper tints; arrows in chalk white.",
        mobile: {
            layout: "swipe-row",
            order: ["head", "notes as a swipe row", "count"],
            items: "Notes 78% wide, turned at most 2°.",
            visual: "No picture.",
            keep: ["the handwriting", "the paper tints"],
            drop: ["arrows", "big rotation"],
            tap: "Arrows 44px.",
            tablet: "Two rows of notes.",
            watch: "Overlapping turned notes on a phone hide each other's words.",
        },
        motion: "Notes are pinned one by one (drop and settle) as the board enters; hover straightens a note. Static under reduced motion.",
        a11y: "Ordered list; the handwriting face is a legible one (not a script); the arrows are aria-hidden.",
        wireframe: `We tidied up the messy part.
 ┌─────┐ ─▶  ╱─────╲ ─▶  ┌─────┐ ─▶  ╱─────╲
 │ 1   │    │ 2     │    │ 3   │    │ 4     │
 │Send │    │We draft│   │You  │    │It goes│
 │notes│    │in 2 d  │   │edit │    │live   │
 └─────┘     ╲─────╱     └─────┘     ╲─────╱`,
        bestFor: ["creative-agency", "designer-portfolio", "kids-toys", "edtech", "coffee-cafe", "music-artist", "event-conference"],
        personality: ["playful", "friendly", "crafted", "informal", "warm"],
        avoidWhen: "The brand is formal (law, finance) or the steps are long.",
        studiedFrom: "Paper notes numbered 01–05 scattered on a dark laptop screen ('We simplify the jumbled-up process'); a tilted paper note listing how it works beside a step list.",
    },
    // ---------------- status ----------------
    {
        id: "status-tracker",
        family: "status",
        name: "Track it like an order",
        summary: "The process shown as the tracker the customer will see after they start: phases listed with Done, Now and Next chips, the current one expanded in a card with its dates and who is on it.",
        visual: "ui",
        interaction: "switch",
        pins: false,
        stage: "light",
        needs: ["words"],
        images: 0,
        steps: [4, 6],
        layers: ["the page", "a tracker panel (the product's own UI style)", "the phase list with status chips", "the open phase card with dates and owner"],
        head: "A head that promises visibility ('You'll always know where your application is') left, the panel right.",
        step: "A phase row: name, a chip (Done ✓ / In progress / Next), the date it finished or is due; the open card: what's happening now, who (a name and photo), expected date, what we need from you.",
        grid: "Head 4 columns left; the tracker panel 7 columns right, 520px tall: phase list 3/7, card 4/7.",
        type: "Phase names 15px; chips 12px semibold; card title 20px.",
        colour: "Panel white on a tinted page; chips: done in green, now in the accent, next outlined.",
        mobile: {
            layout: "stack",
            order: ["head", "the tracker panel full width", "phases as rows with chips", "the open card under its phase row"],
            items: "The card opens inline under the current phase.",
            visual: "No picture beyond a 32px owner photo.",
            keep: ["chips with text (not only colour)", "dates"],
            drop: ["the two-pane panel layout"],
            tap: "Phase rows 52px, open their card on tap (aria-expanded).",
            tablet: "Panel full width, two panes kept.",
            watch: "Status shown only by chip colour fails on phones in sunlight and for colour-blind users; always write the word.",
        },
        motion: "On entering, the chips tick through (Next → In progress → Done) to the current state. Static under reduced motion.",
        a11y: "A list with each phase's status as text; the open card is a region labelled by its phase.",
        wireframe: `You'll always know          ┌──────────────────────────────┐
where your application      │ Application  ✓ Done   2 Mar   │
is.                         │ Documents    ✓ Done   4 Mar   │
                            │ Valuation    ● Now ┌────────┐ │
                            │ Approval     ○ Next│Surveyor│ │
                            │ Keys         ○ Next│visits 8│ │
                            │                    │Mar     │ │`,
        bestFor: ["fintech", "real-estate", "law-consulting", "health-clinic", "furniture-home", "automotive", "fashion-ecommerce", "jewelry"],
        personality: ["trustworthy", "clear", "practical", "modern", "calm"],
        avoidWhen: "The product has no tracker to show (then the mock promises something that doesn't exist).",
        studiedFrom: "A roadmap with phases marked Done / In progress / Pending and a detail card with dates; an order-tracking style booking flow.",
    },
    {
        id: "setup-checklist",
        family: "status",
        name: "Setup checklist",
        summary: "The getting-started checklist from inside the product, shown on the page: a progress bar ('2 of 5 done, about 8 minutes left'), ticked rows, and the next row open with its one button.",
        visual: "ui",
        interaction: "switch",
        pins: false,
        stage: "light",
        needs: ["ui"],
        images: 0,
        steps: [4, 6],
        layers: ["a tinted page", "the checklist card (product UI style), slightly raised", "progress bar at the top", "rows: done (ticked), open (expanded), todo"],
        head: "A head left ('Five things, about ten minutes, and you're sending invoices') and a line under it.",
        step: "A row: a check circle, the task name, its time ('2 min'); the open row: a line of why, the one button the product shows ('Connect bank').",
        grid: "Head 5 columns left; the checklist 6 columns right, 480px wide card.",
        type: "Task names 16px; times 13px; progress label 13px semibold.",
        colour: "Card white; ticks and progress in the accent; done rows at 60% ink.",
        mobile: {
            layout: "stack",
            order: ["head", "the checklist card full width"],
            items: "The card as is; rows full width.",
            visual: "No picture.",
            keep: ["the progress bar", "times per task"],
            drop: [],
            tap: "Rows 52px; the open row's button 44px.",
            tablet: "Card centred under the head.",
            watch: "A checklist screenshot (image) shrinks unreadably; build it in HTML.",
        },
        motion: "Rows tick themselves one by one and the bar grows to 2/5 as the card enters (once). Static under reduced motion.",
        a11y: "A real list with checkbox-like states as text ('Done', 'Next'); the progress bar is a <progress> with a label.",
        wireframe: `Five things, about ten     ┌────────────────────────────┐
minutes, and you're        │ Getting started   2 of 5    │
sending invoices.          │ ██████░░░░░░░░  ~8 min left │
                           │ ✓ Create account     1 min  │
                           │ ✓ Add your logo      1 min  │
                           │ ○ Connect your bank  3 min  │
                           │   [ Connect bank ]          │
                           │ ○ Send first invoice 2 min  │`,
        bestFor: ["saas", "ai-product", "developer-tool", "edtech", "fintech"],
        personality: ["friendly", "clear", "product", "modern", "practical"],
        avoidWhen: "There's no self-serve setup (sales-led products, services).",
        studiedFrom: "In-product getting-started checklists with a progress bar and the open row expanded ('Your quick setup guide', '3 of 5'); a getting-started card with a video beside it.",
    },
    {
        id: "step-table",
        family: "status",
        name: "Step table",
        summary: "The process as a ruled table: one row per step, columns for what we do, what you do and how long, so the visitor sees their part and the time before they commit.",
        visual: "type",
        interaction: "static",
        pins: false,
        stage: "light",
        needs: ["words"],
        images: 0,
        steps: [4, 7],
        layers: ["the page", "a table with thin row rules and a header row", "a total row at the bottom"],
        head: "A head that states the deal ('How we rebuild your car, step by step') and a line on the total time.",
        step: "A row: Step 1 (mono) · step name (semibold) · what we do · what you do (or '—') · time.",
        grid: "Table across 12 columns: step 1, name 2, we do 4, you do 3, time 2; 20px vertical padding per row.",
        type: "Header 12px mono caps; cells 16px; times tabular.",
        colour: "Ink on paper; header rule heavier; the 'you do' column tinted lightly so the visitor finds their part.",
        mobile: {
            layout: "accordion",
            order: ["head", "each step as a row with name and time", "opening it shows 'We' and 'You' lines"],
            items: "Rows show step name and time; the columns move inside.",
            visual: "No picture.",
            keep: ["what you do", "times", "the total"],
            drop: ["the column header row"],
            tap: "Rows 56px, aria-expanded.",
            tablet: "Table kept, 'you do' column narrower.",
            watch: "A five-column table at 375px forces sideways scroll; turn rows into accordions.",
        },
        motion: "None; tables don't need entrances.",
        a11y: "A real <table> with <th scope> on desktop; the phone accordion keeps the same text.",
        wireframe: `How we rebuild your car, step by step — about 9 days
STEP  NAME              WE DO                 YOU DO        TIME
───────────────────────────────────────────────────────────────
1     Book a slot       Confirm by phone      Pick a day    5 min
2     Diagnosis         Full check, photos    Approve quote 1 day
3     Repair            Parts and labour      —             5 days
4     Handover          Wash and road test    Collect       1 hour`,
        bestFor: ["law-consulting", "automotive", "health-clinic", "architecture-studio", "real-estate", "fintech"],
        personality: ["honest", "practical", "precise", "trustworthy", "structured"],
        avoidWhen: "The steps are emotional or experiential (a stay, a wedding) where a table feels cold.",
        studiedFrom: "A car-repair page's ruled rows 'Step 1 · Book your appointment · …' ('How we rebuild your ride'); agency process grids with phase tags and sub-task bullets.",
    },
];
export const getProcess = (id) => PROCESS_RECIPES.find((p) => p.id === id);
export const processFamilyOf = (p) => PROCESS_FAMILIES.find((f) => f.id === p.family);
export const processCount = PROCESS_RECIPES.length;
export const processFamilyCount = PROCESS_FAMILIES.length;
