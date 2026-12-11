// The pricing catalog. Pricing (plans, packages, prices, membership, tickets, fees) is the section where the visitor
// finds out what it costs and which one is theirs. The AI default is three equal cards with the middle one raised,
// a purple gradient, a "Most popular" pill and twelve check marks each; real sites pick the shape that matches how
// the business actually charges: by the seat or the shop, by the project, by the class, by size, by the ticket
// window, once a year, or as a list of treatments with prices like a printed menu. Each recipe is that shape, how
// the prices are arranged, what moves, what it needs from the client, and its phone plan.
// Studied from 792 Dribbble shots (25 searches: pricing section, pricing page, pricing table, pricing cards,
// pricing toggle, pricing calculator, pricing slider, pricing comparison, membership pricing, gym membership,
// price list, menu prices, service pricing, photography packages, wedding packages, packages pricing…), about 190
// looked at closely on contact sheets, about 80 ideas noted, plus the pricing patterns in the layout library.
//
// Writing rules that hold for every recipe:
//  - Real numbers with the currency and the period ("Rs 4,500 a month", "$12 per seat, billed yearly"); never
//    "$XX" or a round fake ("$99"). Numerals tabular.
//  - Say what's included in the buyer's words, and what isn't (tax, travel, hardware, the setup fee).
//  - At most one price marked as the pick, with the reason ("Most clinics choose this"), never a bare "Popular".
//  - The button names the plan or the thing ("Start Studio", "Book the 10-class pass", "Get this quote").
//  - When the price depends on something (seats, size, distance, date), show how; a "from" price says what moves it.
export const PRICING_PHONE_LAYOUTS = {
    stack: "One column: each plan or price group whole (name, price and period, what's in it, its button) before the next, the recommended one first.",
    "swipe-row": "The plans or packages become a horizontal scroll-snap row: each card about 84% of the screen wide so the next one peeks, the recommended one first, with a count.",
    accordion: "Every group or plan is a row with its name and its price; tapping opens the rest. The first (or the recommended) one is open.",
    tabs: "A segmented control of 44px tabs (one per plan) sits right above one plan's card; tapping a tab swaps the card. Comparison tables become one plan at a time this way.",
    "total-bar": "The controls stack in one column and the running total sits in a bar stuck to the bottom of the section (price, what it's for, the button) while the visitor changes them.",
};
/** Rules every pricing section follows on phones, whatever its recipe. */
export const PRICING_PHONE_RULES = [
    "Every price reads at a glance: the price is the largest text in its plan (32–44px), with its currency and period beside it, never wrapped onto two lines.",
    "Never three or four plan cards squeezed side by side: they stack, swipe, or become tabs above one plan.",
    "The recommended plan comes first on phones (or is the open tab), so nobody scrolls past two plans to reach it.",
    "A comparison table becomes one plan at a time (tabs) or grouped accordions with the plan name kept in view; never a four-column table scrolling sideways.",
    "Billing switches, tabs and amount buttons are 44px+ targets; a slider shows its value as text and has −/+ buttons beside it.",
    "Long feature lists show the 4–5 differences first and fold the rest behind an 'All 18 features' button with aria-expanded.",
    "Calculators keep the running total in view (a bar stuck to the bottom of the section) while the inputs scroll.",
    "Each plan's button is full-width and 48px tall, and it names the plan.",
    "Fine print (tax, billing terms, what's excluded) stays right under the prices, never in a footnote at the end of the page.",
];
/** The phone rules in one line, for the spec (the full list is in the catalog and the layout skill's pricing.md). */
export const PRICING_PHONE_SUMMARY = "the price is the largest text in each plan (32–44px) with its period on the same line; plans stack, swipe or become tabs (never side by side); the recommended plan first; tables become tabs or accordions; switches, tabs and amounts 44px+; sliders show their value with −/+ buttons; long lists fold after 5; calculators keep the total in a bar at the bottom; full-width 48px buttons that name the plan; fine print right under the prices.";
export const PRICING_FAMILIES = [
    { id: "plans", name: "Plans, said differently", idea: "Plans side by side, but shaped by how the business charges: the unit as the headline, ruled columns, two halves, columns that run into the table." },
    { id: "chooser", name: "Choose one", idea: "The visitor picks one thing and sees only that: a list of radio rows beside one detail card, or one plan with two ways to pay." },
    { id: "calculator", name: "Price it yourself", idea: "The price depends on something the visitor knows (seats, rooms, volume, amount), so they set it and watch the price, the bill or the saving change." },
    { id: "list", name: "A price list", idea: "Many priced things in one place, read like a printed menu, a size grid or a fee schedule." },
    { id: "packages", name: "Packages you can picture", idea: "Each package is something you can see: a photo of the day, a luxe collection band, an object that grows, a project with its timeline." },
    { id: "statement", name: "One price, said plainly", idea: "No tiers: one price set large with everything it includes, a paragraph on how and why they charge, or an honest range with what moves it." },
    { id: "passes", name: "Passes, tickets and amounts", idea: "Prices that come in steps of quantity or time: class passes, ticket windows, donation amounts, the full price beside the monthly one." },
];
export const PRICING_RECIPES = [
    // ---------------- plans ----------------
    {
        id: "unit-headline",
        family: "plans",
        name: "The unit as the headline",
        summary: "The head says how you're charged in one sentence ('You pay per shop, and every user on it is free'), and the plans sit under it as one ruled row of columns with the middle one tinted.",
        show: "type",
        interaction: "switch",
        stage: "light",
        needs: ["prices", "usage"],
        images: 0,
        holds: [3, 4],
        layers: ["the page", "one rounded panel holding all the plans, hairlines between columns", "the tinted column of the pick", "per column: name, who it's for, price, button, the 4–5 things it adds"],
        head: "One sentence over two lines, centred, naming the unit you pay for, with the second line in the accent ('You pay per shop, / and every user on it is free'); a monthly/yearly switch under it with the saving written out.",
        plan: "Plan name, one line on who it's for, the price at 48–56px with the unit and period beside it ('Rs 2,400 per shop a month'), the button, then 'Everything in Ek Dukaan, plus' and 4–5 lines.",
        grid: "One panel 10/12 wide; 3 columns (4 at most) split by hairlines; the pick's column tinted and 16px taller at the top; the line under the panel says what every plan gets.",
        type: "Head in the display face at 48–56px; prices tabular in the display face; plan names 18px semibold; lists 15px.",
        colour: "Ink on paper; the unit word and the pick's tint in the accent family; check marks in ink.",
        mobile: {
            layout: "stack",
            order: ["head (two sentences)", "billing switch", "the pick's plan whole", "the other plans", "what every plan gets"],
            items: "Each plan a full-width block with its price on one line; the pick first and tinted.",
            visual: "No picture.",
            keep: ["the unit sentence", "the saving on the switch"],
            drop: ["the shared panel (each plan gets its own block)"],
            tap: "Switch 44px tall with two labelled halves; buttons full width 48px.",
            tablet: "Three columns kept inside the panel, lists shortened to 4 lines.",
            watch: "The unit sentence is what sells it; don't drop the head to save space.",
        },
        motion: "The prices count to the new value (200ms) when the switch flips; nothing else moves.",
        a11y: "The switch is a radio group (Monthly/Yearly); each plan is an article with an h3; the price is read as one string ('2,400 rupees per shop a month').",
        wireframe: `         You pay per shop,
         and every user on it is free.
          ( Monthly | Yearly −20% )
┌─────────────┬──────────────┬─────────────┐
│ Ek Dukaan   │ Bazaar ░░░░░ │ Chain       │
│ Rs 0        │ Rs 2,400 ░░░ │ Let's talk  │
│ [Start]     │ [Start Bazaar│ [Call us]   │
│ · 1 shop    │ · stock sync │ · 20+ shops │
└─────────────┴──────────────┴─────────────┘`,
        bestFor: ["saas", "fintech", "ai-product", "developer-tool", "edtech"],
        personality: ["clear", "confident", "honest", "modern", "minimal"],
        avoidWhen: "The business doesn't charge per anything (a service with packages, a one-off price).",
        studiedFrom: "Ledger's 'Every seat is free. You pay per ledger.' with the middle plan on a tinted raised panel; Cadence's sentence about inviting one more person above three plans.",
    },
    {
        id: "ruled-columns",
        family: "plans",
        name: "Ruled columns",
        summary: "Plans as editorial columns with no boxes: hairline rules between them, the price set huge in the display serif with the old price struck through, and a short list under each.",
        show: "type",
        interaction: "static",
        stage: "light",
        needs: ["prices"],
        images: 0,
        holds: [2, 4],
        layers: ["the page (paper)", "full-height column rules", "per column: name, the huge price, a one-line promise, the list, a text button"],
        head: "A serif head across the top-left ('Pricing for every stage of your writing') and one sentence on the right about what every plan includes.",
        plan: "Plan name in caps, the price at 88–110px in the display serif with the old price struck small beside it, one line on who it's for, 4–6 list lines, an underlined text button.",
        grid: "3 columns each 4/12 with 1px rules between; prices share a baseline; the pick marked by a small caps label above its name, nothing else.",
        type: "Display serif for the head and prices (light weight); names 13px mono caps; lists 15px with generous leading.",
        colour: "Ink on warm paper; struck prices at 45% ink; the pick's label in the accent.",
        mobile: {
            layout: "swipe-row",
            order: ["head", "the plans as a swipe row, the pick first", "count", "the line on what every plan includes"],
            items: "Each card is one column with its rule as the card's left edge; price 56px.",
            visual: "No picture.",
            keep: ["the struck old price", "the huge-serif feel (56px)"],
            drop: ["the column rules (each card gets a top rule)"],
            tap: "Swipe; text buttons get a 44px hit area.",
            tablet: "Three columns kept, price 72px.",
            watch: "A 110px price in a 120px-wide column wraps; on phones each column becomes its own card.",
        },
        motion: "Columns fade up in sequence (80ms apart) once; the rules draw top to bottom.",
        a11y: "Each column is an article with an h3; struck prices are wrapped in <s> with 'was' read before them.",
        wireframe: `Pricing for every stage        Every plan: your own domain,
of your writing.               no ads, export any time.
│ READER          │ WRITER  (pick)  │ PUBLISHER       │
│ $0              │ $8  ̶$̶1̶2̶        │ $19  ̶$̶2̶4̶       │
│ Read and save   │ Publish weekly  │ Run a magazine  │
│ · 3 drafts      │ · paid posts    │ · 5 editors     │
│ Start reading → │ Start writing → │ Start a team →  │`,
        bestFor: ["saas", "ai-product", "edtech", "designer-portfolio", "photographer-portfolio", "beauty-skincare"],
        personality: ["editorial", "calm", "minimal", "elegant", "considered"],
        avoidWhen: "The plans differ in 15+ features that buyers compare line by line (use plans-to-table).",
        studiedFrom: "'Pricing built for every stage of your craft' with serif prices and struck old prices over a painting; yoga studio 'Prices' columns with hairlines and small arrow buttons.",
    },
    {
        id: "split-two",
        family: "plans",
        name: "Two halves",
        summary: "Exactly two plans as the two halves of the section, one light and one dark, each with its price, what it's for and its own button, so the choice is between two clear ways of working.",
        show: "cards",
        interaction: "switch",
        stage: "dark",
        needs: ["prices"],
        images: 0,
        holds: [2, 2],
        layers: ["the page", "two equal panels side by side (one light, one dark)", "per panel: name, price, how it works, list, button", "a note under both"],
        head: "Left-aligned above the panels, a full sentence that names the model ('Design on subscription. Pause or cancel any month.'), with a short line on what both plans include.",
        plan: "Plan name, price at 56–64px with the period ('Rs 450,000 a month'), one line on how it works ('One request at a time'), 5 lines of what's in it, a full-width button in the panel's opposite colour.",
        grid: "Two panels 6/12 each with a 16px gap, same height; the dark one is the pick; a single line under both ('Prices exclude sales tax. Pause any month.').",
        type: "Display face for prices and head; the rest 16px.",
        colour: "One panel paper, the other ink; the accent only on the pick's button.",
        mobile: {
            layout: "stack",
            order: ["head", "the dark (pick) panel", "the light panel", "the note"],
            items: "Panels full width, stacked, pick first.",
            visual: "No picture.",
            keep: ["the light/dark pairing"],
            drop: [],
            tap: "Buttons full width 48px.",
            tablet: "Side by side kept at 768px+.",
            watch: "With two plans there's nothing to swipe; stacking is right, but the pick goes first.",
        },
        motion: "None beyond a fade-in; the contrast does the work.",
        a11y: "Two articles with h3s; the contrast of each panel's text checked separately (dark and light).",
        wireframe: `Design on subscription.
Pause or cancel any month.
┌──────────────────────┐┌██████████████████████┐
│ Standard             │█ Pro                  █
│ Rs 450,000 / month   │█ Rs 750,000 / month   █
│ One request at a time│█ Two at a time        █
│ [ Start Standard ]   │█ [ Start Pro ]        █
└──────────────────────┘└██████████████████████┘
Prices exclude sales tax.`,
        bestFor: ["creative-agency", "designer-portfolio", "developer-tool", "saas", "law-consulting"],
        personality: ["confident", "bold", "direct", "modern", "simple"],
        avoidWhen: "There are three or more real plans; forcing two hides one.",
        studiedFrom: "'Finally, a creative service with crystal clear subscription pricing' with Professional and Unlimited side by side, one dark; agency 'SIMPLE PRICING' two-plan blocks.",
    },
    {
        id: "plans-to-table",
        family: "plans",
        name: "Columns into the table",
        summary: "Each plan's column has its own tint, and the tint carries down into the full comparison table below, so the visitor never loses which column is which; the header with names and prices sticks while the table scrolls.",
        show: "table",
        interaction: "switch",
        stage: "light",
        needs: ["prices", "compare"],
        images: 0,
        holds: [3, 4],
        layers: ["the page", "tinted column bands running the full height", "the plan headers (name, price, button)", "grouped feature rows with dots, ticks or values"],
        head: "Head on the left ('Plans for every size of clinic'), billing switch on the right of the same line.",
        plan: "Header cell: plan name, price and period, button; below, each feature row shows a tick, a dash, or a value ('5 rooms', '2 years of records').",
        grid: "A feature-name column 3/12, then 3 plan columns 3/12 each with their tint; groups of rows under small caps group names; the header row sticks under the nav while the table is in view.",
        type: "Prices 36–40px tabular; feature names 15px; values 15px tabular; group names 12px mono caps.",
        colour: "Three pale tints from one hue family (or three muted colours), the pick's tint the strongest; ticks in ink.",
        mobile: {
            layout: "tabs",
            order: ["head", "billing switch", "plan tabs", "the chosen plan's header (price, button)", "its feature groups as accordions"],
            items: "One plan at a time; each feature group is an accordion listing only that plan's values.",
            visual: "No picture.",
            keep: ["every feature value", "the group names"],
            drop: ["the side-by-side columns"],
            tap: "Tabs 44px, sticky above the groups; accordions 52px.",
            tablet: "Table kept with the header sticky; feature-name column narrower.",
            watch: "A 4-column table at 375px scrolls sideways and the names leave the screen; switch to one plan at a time.",
        },
        motion: "The header row gains a shadow when it sticks; nothing else.",
        a11y: "A real <table> with th scope=col for plans and th scope=row for features; ticks have text ('Included').",
        wireframe: `Plans for every size of clinic        ( Monthly | Yearly )
             │ ░Solo░░░░░ │ ▒Practice▒ │ ▓Group▓▓▓▓ │
             │ Rs 6,000   │ Rs 14,000  │ Rs 32,000  │
APPOINTMENTS │ ░░░░░░░░░░ │ ▒▒▒▒▒▒▒▒▒▒ │ ▓▓▓▓▓▓▓▓▓▓ │
Online booking│ ✓         │ ✓          │ ✓          │
Rooms         │ 1         │ 5          │ Unlimited  │
SMS reminders │ —         │ ✓          │ ✓          │`,
        bestFor: ["saas", "ai-product", "developer-tool", "edtech", "fintech"],
        personality: ["precise", "structured", "clear", "trustworthy", "product"],
        avoidWhen: "The plans differ in three or four things; a table of mostly ticks is padding.",
        studiedFrom: "'Simple pricing' with green, salmon and teal plan columns continuing into the feature table with coloured dots; comparison tables under dark plan cards.",
    },
    // ---------------- chooser ----------------
    {
        id: "radio-chooser",
        family: "chooser",
        name: "Radio rows and one card",
        summary: "Plans listed as radio rows on the left (name, who it's for, price), and one card on the right showing the chosen plan in full; picking a row swaps the card.",
        show: "control",
        interaction: "switch",
        stage: "light",
        needs: ["prices"],
        images: 0,
        holds: [3, 5],
        layers: ["the page", "the list of radio rows (the chosen one filled)", "the detail card (price, what's in it, button)"],
        head: "Head and one line above the list ('Choose the check-up that fits'), left-aligned with it.",
        plan: "Row: radio, name, one line on who it's for, price right-aligned. Card: name, price at 48px with period, 6–8 lines of what's in it, how long it takes, the button naming the plan.",
        grid: "Rows 5/12 on the left, the card 6/12 on the right starting at the first row's top; the card's height fixed to the longest plan so nothing jumps.",
        type: "Row names 18px semibold, prices 18px tabular; card price in the display face.",
        colour: "Paper; the chosen row tinted with a 2px accent edge; the card white (or ink) with a soft shadow.",
        mobile: {
            layout: "stack",
            order: ["head", "the radio rows", "the chosen plan's card right under them", "the button"],
            items: "Rows stay as radio rows; the card sits under the rows and updates.",
            visual: "No picture.",
            keep: ["the radio rows", "the swap"],
            drop: [],
            tap: "Rows 64px; the card's button full width 48px.",
            tablet: "Rows above, card below, both 8/12 wide.",
            watch: "If the card sits above the rows, picking a row changes something off-screen; keep it right under.",
        },
        motion: "The card crossfades (180ms) on change; the price counts.",
        a11y: "A real radio group (fieldset, legend); the card is an aria-live=polite region labelled by the chosen plan.",
        wireframe: `Choose the check-up that fits
( ) Essential     under 35         Rs 9,500   ┌─────────────────────┐
(●) Complete ░░░  35–55 ░░░░░░░░  Rs 18,000   │ Complete            │
( ) Heart         family history   Rs 24,000  │ Rs 18,000 · 3 hours │
( ) Executive     the full day     Rs 46,000  │ · 42 blood markers  │
                                              │ · ECG, ultrasound   │
                                              │ [ Book Complete ]   │`,
        bestFor: ["health-clinic", "saas", "fintech", "ai-product", "edtech", "automotive"],
        personality: ["clear", "calm", "practical", "trustworthy", "precise"],
        avoidWhen: "Two plans only (use split-two), or the visitor needs to compare many features side by side.",
        studiedFrom: "'Choose the Right Plan!' radio list beside one summary card with highlights; stacked Basic/Standard/Premium rows with prices right and one selected in blue; a health clinic's check-up packages.",
    },
    {
        id: "billing-cards",
        family: "chooser",
        name: "One plan, two ways to pay",
        summary: "There is one plan, so the section is the plan's promise on the left and two radio cards on the right (Yearly with the saving, Monthly with its trial), one big button and a money-back line.",
        show: "control",
        interaction: "switch",
        stage: "light",
        needs: ["prices", "single"],
        images: 0,
        holds: [1, 2],
        layers: ["the page", "the plan's promise and what's included (left)", "two radio cards (right)", "the button and the guarantee line"],
        head: "The plan as the head ('Everything in Qalam, one price'), with 5–6 included lines under it in two columns.",
        plan: "Radio card: Yearly (or Monthly), the price per month large, the billed total small ('Rs 14,400 billed yearly'), the trial length; the Yearly card says the saving.",
        grid: "Promise 6/12 left, the cards 5/12 right stacked with 12px between, the button under them, the guarantee line under the button.",
        type: "Prices 32–40px tabular; billed totals 14px; head in the display face.",
        colour: "Paper; the chosen card with an ink border and a filled radio; the button ink.",
        mobile: {
            layout: "stack",
            order: ["head", "the two radio cards", "the button", "the guarantee line", "what's included"],
            items: "The cards stay as two radio cards, Yearly first.",
            visual: "No picture.",
            keep: ["the billed total", "the trial length"],
            drop: ["the two-column include list (one column, after the button)"],
            tap: "Cards 72px+ tall; button full width 56px.",
            tablet: "Same as desktop at 8/12.",
            watch: "Put the choice and the button before the long include list on phones.",
        },
        motion: "None; the radio fill is the feedback.",
        a11y: "A fieldset radio group; the button's label changes with the choice ('Start yearly').",
        wireframe: `Everything in Qalam,              ┌ (●) Yearly        Rs 1,200/mo ┐
one price.                        │     Rs 14,400 billed yearly    │
· unlimited notes  · offline      │     14-day free trial · save 33%│
· sync on 3 devices · export      └────────────────────────────────┘
                                  ┌ ( ) Monthly       Rs 1,800/mo ┐
                                  └────────────────────────────────┘
                                  [        Start free trial       ]
                                  Not for you? Full refund in 30 days.`,
        bestFor: ["ai-product", "saas", "edtech", "beauty-skincare", "coffee-cafe", "fitness-gym", "fashion-ecommerce", "kids-toys"],
        personality: ["simple", "friendly", "honest", "calm", "modern"],
        avoidWhen: "There are real tiers to choose between.",
        studiedFrom: "Two radio cards 'Yearly $7.34/mo · 14 day free trial' and 'Monthly $9.98/mo' with one black 'Start free trial' and a money-back line; a single 'Async priority' plan card with a Monthly/Annual switch.",
    },
    // ---------------- calculator ----------------
    {
        id: "usage-slider",
        family: "calculator",
        name: "One slider, one price",
        summary: "One slider for the thing you pay by (properties, seats, orders) with stepped ticks under it; the price, the cost per unit and the plan it lands on change as it moves.",
        show: "control",
        interaction: "slider",
        stage: "light",
        needs: ["prices", "usage"],
        images: 0,
        holds: [1, 1],
        layers: ["the page", "one panel", "the question and the slider with ticks", "the result: price, per-unit cost, plan name, button"],
        head: "The pricing promise as the head ('Rs 450 per property, less as you grow') and one line on what's always included.",
        plan: "The label ('Properties you manage'), the slider with 5–6 labelled ticks (10, 50, 100, 250, 500+), the value as text; result: price per month at 56–72px, 'Rs 380 per property', the plan name, the button.",
        grid: "One panel 8/12 centred: slider on the left 7 of its columns, the result on the right 5; at the last tick the result turns into 'Let's talk' with a contact button.",
        type: "Price in the display face, tabular; tick labels 13px mono.",
        colour: "Paper panel; the slider's filled track and thumb in the accent; the rest ink.",
        mobile: {
            layout: "stack",
            order: ["head", "the question", "the value as text with −/+ buttons", "the slider", "the result (price, per unit, plan)", "the button"],
            items: "One column; the result directly under the slider.",
            visual: "No picture.",
            keep: ["the ticks (5 at most)", "the per-unit cost"],
            drop: ["the side-by-side split"],
            tap: "Thumb 32px with a 44px hit area; −/+ buttons 44px either side of the value.",
            tablet: "As desktop at 10/12.",
            watch: "A thin slider is hard to set exactly with a thumb; add −/+ buttons and snap to the ticks.",
        },
        motion: "The price counts as the slider moves (no lag); the plan name crossfades when it changes.",
        a11y: "input type=range with aria-valuetext ('100 properties, 38,000 rupees a month'); the result is aria-live=polite.",
        wireframe: `Rs 450 per property, less as you grow.
┌──────────────────────────────────────────────────────┐
│ Properties you manage                │ Rs 38,000/mo  │
│ ●━━━━━━━━━━━━○──────────────────     │ Rs 380 each   │
│ 10   50   100   250   500+           │ Portfolio plan│
│ 100 properties                        │ [Start trial] │
└──────────────────────────────────────────────────────┘`,
        bestFor: ["saas", "fintech", "developer-tool", "ai-product", "real-estate"],
        personality: ["clear", "modern", "honest", "product", "practical"],
        avoidWhen: "Price doesn't scale with one number.",
        studiedFrom: "'Win-win pricing. Just $5 per property' with a slider and a monthly total; 'Pay as you grow' with a usage slider above the plans; stepped credit sliders ('for 100,000 credits').",
    },
    {
        id: "quote-builder",
        family: "calculator",
        name: "Build your quote",
        summary: "Three to five questions on the left (size, finish, timing) as segmented choices, and a running estimate on the right with the breakdown and a button that sends exactly this quote.",
        show: "control",
        interaction: "switch",
        stage: "light",
        needs: ["prices", "project"],
        images: 0,
        holds: [3, 5],
        layers: ["the page", "the questions (left)", "the estimate panel (right, sticky within the section)", "the breakdown lines and the total"],
        head: "A head that promises a real number ('Your kitchen, priced in a minute') and one line on how firm the estimate is ('Within 10% of the final quote').",
        plan: "Question: label, 2–4 segmented options with their effect ('Granite +Rs 180,000'). Estimate: 3–5 breakdown lines, the total at 48–56px as a range or a number, the timeline, the button ('Send me this quote').",
        grid: "Questions 7/12, estimate 4/12 on the right, sticky to the top of the section while the questions scroll.",
        type: "Totals tabular in the display face; options 15px; effects 13px mono.",
        colour: "Paper; chosen options filled ink; the estimate panel ink with paper text (or the brand colour).",
        mobile: {
            layout: "total-bar",
            order: ["head", "each question in turn", "the breakdown", "the total bar stuck to the bottom of the section"],
            items: "Questions stack; options wrap as 2-up buttons.",
            visual: "No picture.",
            keep: ["the effect of each option", "the breakdown"],
            drop: ["the sticky side panel (it becomes the bottom bar)"],
            tap: "Options 48px tall; the bar's button 48px.",
            tablet: "Questions 7/12, estimate 5/12.",
            watch: "On phones the total must stay in view while the questions scroll, or nobody sees it change.",
        },
        motion: "The total counts on every change; the changed breakdown line flashes its tint once.",
        a11y: "Each question is a radio group (fieldset, legend); the total is aria-live=polite; the bar doesn't cover the last question (padding under it).",
        wireframe: `Your kitchen, priced in a minute.        ┌ YOUR ESTIMATE ──────┐
Size     ( Small | Medium● | Large )      │ Cabinets  Rs 620,000│
Worktop  ( Laminate | Granite● +180k )    │ Worktop   Rs 180,000│
Fitting  ( We fit● | You fit −60k )       │ Fitting   Rs 90,000 │
Timing   ( 6 weeks● | 3 weeks +10% )      │ Rs 890,000          │
                                          │ [Send me this quote]│`,
        bestFor: ["furniture-home", "architecture-studio", "creative-agency", "automotive", "wedding", "event-conference"],
        personality: ["practical", "honest", "clear", "confident", "helpful"],
        avoidWhen: "The price can't be estimated without a visit; then show a range (starting-at).",
        studiedFrom: "'Start customizing your requirements' questions with a live monthly estimate bar; a freelance scope calculator with sliders, a big total and 'Where the price goes'; the configurator with a running total bar.",
    },
    {
        id: "bill-preview",
        family: "calculator",
        name: "Your first bill",
        summary: "A receipt-style card shows what your first month's bill would be (base, usage lines, discount, total), driven by two or three sliders beside it, so usage pricing stops being abstract.",
        show: "control",
        interaction: "slider",
        stage: "dark",
        needs: ["prices", "usage"],
        images: 0,
        holds: [1, 1],
        layers: ["the page (dark)", "the sliders (left)", "the bill card (right, paper on dark)", "line items, a rule, the total"],
        head: "'Here's your first bill, before you get it.' with one line on how usage is counted.",
        plan: "Slider: label, value, unit price ('Rs 2 per 1,000 requests'). Bill: base fee, 2–4 usage lines with quantity × rate, a free-tier credit line, the total at 40–48px, 'billed on the 1st'.",
        grid: "Sliders 5/12 left, the bill 5/12 right, slightly rotated (−1°) or flat; the bill is a narrow receipt with a torn or zig-zag bottom edge.",
        type: "Everything on the bill in the mono face, tabular; slider labels in the body face.",
        colour: "Dark page, paper bill, ink text on it; the accent only on slider tracks and the total.",
        mobile: {
            layout: "total-bar",
            order: ["head", "the sliders", "the bill (full width)", "the total bar"],
            items: "Sliders stack; the bill follows them full width.",
            visual: "No picture.",
            keep: ["each line item", "the free-tier credit"],
            drop: ["the rotation"],
            tap: "Sliders with −/+ buttons, 44px targets.",
            tablet: "Sliders above, the bill below at 8/12.",
            watch: "The total sits at the bottom of a long bill; on phones repeat it in the bottom bar.",
        },
        motion: "Line items and the total count; nothing else.",
        a11y: "The bill is a real table (item, quantity, amount); sliders have aria-valuetext with units.",
        wireframe: `Here's your first bill,         ┌─────────── PIPEYARD ──┐
before you get it.              │ Base             $20  │
Builds / month   ●━━━━━○── 1,200│ Build minutes    $18  │
Seats            ●━○────── 4    │  6,000 × $0.003       │
Storage (GB)     ●━━○───── 40   │ Free tier       −$10  │
                                │ ───────────────────── │
                                │ Total            $28  │
                                └╲╱╲╱╲╱╲╱╲╱╲╱╲╱╲╱╲╱╲╱╲┘`,
        bestFor: ["developer-tool", "saas", "ai-product", "fintech"],
        personality: ["technical", "precise", "honest", "modern", "product"],
        avoidWhen: "Flat plans; there's no usage to preview.",
        studiedFrom: "Cinder's usage calculator with a histogram, line items and a $1,268 total; metered-billing receipts.",
    },
    {
        id: "fee-versus-bars",
        family: "calculator",
        name: "Our fee next to theirs",
        summary: "An amount field on top, and horizontal bars under it showing what that costs with the bank, with a card and with us, in real numbers, so the saving is something you can see.",
        show: "control",
        interaction: "slider",
        stage: "brand",
        needs: ["prices", "rival"],
        images: 0,
        holds: [3, 4],
        layers: ["the brand-colour page", "the amount input", "bars, one per way of paying", "the saving line and the button"],
        head: "A head that names the saving in plain words ('Send Rs 100,000 home for Rs 290') with the amount in it editable.",
        plan: "Bar row: the provider (generic: 'Bank transfer', 'Card'), the bar, the fee and what arrives; our row last, shortest, in the accent with 'You save Rs 1,560'.",
        grid: "Amount and head 6/12 left, bars 6/12 right (or full width under the head); 3–4 bars, 64px each.",
        type: "Fees tabular in the display face; provider names 15px.",
        colour: "Brand page; rival bars in a muted ink tint, ours in the accent; the saving in the accent.",
        mobile: {
            layout: "stack",
            order: ["head with the amount", "the amount input", "the bars", "the saving", "the button"],
            items: "Bars full width with the label above each bar and the fee at its end.",
            visual: "No picture.",
            keep: ["real numbers on every bar"],
            drop: [],
            tap: "The amount is a numeric input (inputmode=decimal) 52px tall with preset chips (Rs 50k, 100k, 250k).",
            tablet: "Head above, bars full width.",
            watch: "Bars without numbers read as decoration; every bar keeps its fee in text.",
        },
        motion: "Bars grow to their width (300ms) when the amount changes.",
        a11y: "The bars are a list with text values; the chart is not the only place the numbers appear.",
        wireframe: `Send Rs [100,000] home for Rs 290.
Bank transfer  ████████████████████████  Rs 1,850
Card           ████████████████          Rs 1,200
Exchange shop  ██████████                Rs 760
Sarraf         ███                       Rs 290   ← you save Rs 1,560
[ Send money ]`,
        bestFor: ["fintech", "saas", "real-estate", "law-consulting"],
        personality: ["direct", "confident", "honest", "clear", "bold"],
        avoidWhen: "You aren't actually cheaper, or the comparison names real competitors you can't verify.",
        studiedFrom: "Freight pricing 'Priced by the loads you move' with editorial statements and small bar charts; remittance fee comparisons.",
    },
    // ---------------- list ----------------
    {
        id: "service-menu",
        family: "list",
        name: "Price list like a menu",
        summary: "Treatments or services listed like a printed menu: centred serif group heads between rules, each item's name, how long it takes, and its price at the right edge.",
        show: "type",
        interaction: "static",
        stage: "light",
        needs: ["prices", "many"],
        images: 1,
        holds: [8, 30],
        layers: ["the page (paper)", "one photo beside the list (optional)", "group heads between rules", "item rows with dotted leaders to the price"],
        head: "A short head ('Treatments and prices') with one line on what's included in every price ('Consultation included. Prices include tax.').",
        plan: "Row: item name (caps or roman), the duration small ('45 min'), a dotted leader, the price tabular at the right; an optional one-line description under the name.",
        grid: "Two columns of groups (6/12 each) or one list 7/12 beside a tall photo 4/12; 8–12 items per group; group heads centred over their column.",
        type: "Group heads in the display serif 28–32px; items 15–16px with letter-spacing in caps; prices tabular.",
        colour: "Ink on paper; leaders at 30% ink; one accent at most for 'New'.",
        mobile: {
            layout: "accordion",
            order: ["head and the line on what's included", "each group as an accordion (the first open)", "the booking button"],
            items: "Rows keep name, duration and price on one line where possible; descriptions under.",
            visual: "The photo goes (or becomes a 16:9 band above the list).",
            keep: ["every price", "durations"],
            drop: ["the dotted leaders (a space-between row instead)", "the two-column layout"],
            tap: "Group headers 56px with aria-expanded; the booking button full width.",
            tablet: "Two columns kept for short lists, one for long.",
            watch: "Thirty rows in one column is a wall on a phone; group them behind accordions.",
        },
        motion: "None; a menu is for reading.",
        a11y: "Each group is an h3 with a list (or a dl); prices are text in the same row as their item.",
        wireframe: `              Treatments and prices
    Consultation included. Prices include tax.
───────────── Facials ─────────────   ───────── Hands & feet ─────────
CLASSIC FACIAL · 60 min ..... 6,500   MANICURE · 40 min ......... 2,800
HYDRA GLOW · 75 min ......... 9,800   GEL MANICURE · 60 min ..... 4,200
───────────── Massage ─────────────   PEDICURE · 50 min ......... 3,500`,
        bestFor: ["beauty-skincare", "health-clinic", "fitness-gym", "automotive", "photographer-portfolio", "coffee-cafe"],
        personality: ["elegant", "calm", "honest", "editorial", "warm"],
        avoidWhen: "Fewer than six prices; a menu of three items looks empty (use packages or ruled columns).",
        studiedFrom: "Nail and massage price lists with centred serif categories, caps items and right prices; 'List des prix' with serif treatments beside a yellow-flower photo; a dental clinic's 'clear prices' rows.",
    },
    {
        id: "price-matrix",
        family: "list",
        name: "Size grid",
        summary: "Services down the side, sizes across the top (sedan, SUV, van; short, medium, long; 1, 2, 3 bedrooms), and the price where they meet, so each visitor finds their own row and column.",
        show: "table",
        interaction: "hover",
        stage: "dark",
        needs: ["prices", "sizes"],
        images: 0,
        holds: [4, 10],
        layers: ["the page", "the grid with a header row of sizes (each with a small drawing)", "rows of services", "the hovered row and column highlighted", "add-ons under the grid"],
        head: "'Priced by the size of your car' and one line on what every service includes.",
        plan: "Row: service name, one line of what's done, then one price per size; header cells carry the size name and a small line drawing (car silhouette, hair length).",
        grid: "Service column 4/12, 3–4 size columns 2/12 each; row rules; an add-ons strip under the grid in two columns.",
        type: "Prices 20–24px tabular; service names 17px semibold; size names 13px mono caps.",
        colour: "Dark page; the hovered row and column at 8% paper tint; the cell where they meet in the accent.",
        mobile: {
            layout: "tabs",
            order: ["head", "size tabs (with their drawings)", "the services with that size's prices", "add-ons", "the booking button"],
            items: "One size at a time: each service a row with its price.",
            visual: "The size drawings sit in the tabs.",
            keep: ["every service", "the add-ons"],
            drop: ["the hover highlight"],
            tap: "Size tabs 56px with the drawing and the name; the visitor's choice persists.",
            tablet: "The full grid fits at 768px with 3 sizes.",
            watch: "A 4×8 grid on a phone is unreadable; pick the size first, then show one column.",
        },
        motion: "The row and column highlight follows the pointer (no delay); on phones the price column crossfades when the tab changes.",
        a11y: "A real <table> with th scope for both axes; the phone tabs are a tablist controlling the list.",
        wireframe: `Priced by the size of your car.
                    │ 🚗 SEDAN │ 🚙 SUV  │ 🚐 VAN  │
Exterior wash       │  2,500   │  3,200  │  4,000  │
Interior detail     │  6,500   │  8,000  │  9,500  │
Full detail  ░░░░░░░│░ 12,000 ░│ 15,000  │ 18,000  │
Ceramic coat        │ 45,000   │ 55,000  │ 65,000  │
ADD-ONS  Pet hair 1,500 · Engine bay 2,000`,
        bestFor: ["automotive", "beauty-skincare", "furniture-home", "hotel-travel", "real-estate"],
        personality: ["practical", "honest", "clear", "structured", "bold"],
        avoidWhen: "Prices don't change with size; the grid would repeat one number.",
        studiedFrom: "Car detailing price lists with Sedan/SUV-Truck columns and add-ons; a hair salon price matrix by length; a nail salon grid of length × plain/acrylic/gel.",
    },
    {
        id: "fee-schedule",
        family: "list",
        name: "Fee schedule",
        summary: "Fees set out like a well-made document: each fee as a ruled row with what it is, when you pay it and how much, then two short lists of what's included and what isn't.",
        show: "type",
        interaction: "static",
        stage: "light",
        needs: ["prices"],
        images: 0,
        holds: [3, 8],
        layers: ["the page", "the fee rows with rules", "included / not included lists", "the fine print line"],
        head: "'What we charge, and when' in the display face, with one line on how fees are agreed ('in writing, before we start').",
        plan: "Row: the fee's name (semibold), one sentence of what it covers, when it's paid ('on signing', 'monthly', 'on completion'), the amount or rate at the right ('Rs 150,000' or '1% of the sale price').",
        grid: "Rows 8/12 with a 3-column inner grid (name + sentence, when, amount); included / not included as two lists 4/12 each under the rows.",
        type: "Amounts tabular 22–26px; 'when' in 12px mono caps; body 16px.",
        colour: "Ink on paper; the 'not included' list in muted ink with dashes, never red.",
        mobile: {
            layout: "stack",
            order: ["head", "each fee row (name, amount, when, sentence)", "included", "not included", "the fine print"],
            items: "Each row restacks: name and amount on one line, when under, the sentence last.",
            visual: "No picture.",
            keep: ["when each fee is paid", "the not-included list"],
            drop: ["the inner grid"],
            tap: "Nothing to tap except the contact button.",
            tablet: "As desktop at 10/12.",
            watch: "Three inner columns at 375px wrap every word; restack each row.",
        },
        motion: "None.",
        a11y: "A dl or a table; amounts are text; the not-included list is a real list.",
        wireframe: `What we charge, and when.
Agreed in writing, before we start.
─────────────────────────────────────────────────────
First consultation   One hour, your options    ON BOOKING   Rs 15,000
Fixed fee            Drafting and filing       ON SIGNING   Rs 150,000
Court appearances    Per hearing, Lahore       PER HEARING  Rs 40,000
─────────────────────────────────────────────────────
Included: drafts, calls, travel in Lahore   Not included: court fees, stamp duty`,
        bestFor: ["law-consulting", "fintech", "real-estate", "health-clinic", "architecture-studio"],
        personality: ["trustworthy", "precise", "honest", "calm", "structured"],
        avoidWhen: "Consumer products with plans; a fee schedule reads like a contract.",
        studiedFrom: "Agency retainers '£480 / £850' with 'Prices exclude VAT'; fee schedule tables in the layout library; law firms' fixed-fee pages.",
    },
    // ---------------- packages ----------------
    {
        id: "photo-packages",
        family: "packages",
        name: "Packages as photos",
        summary: "Each package is a tall photo of what you actually get (the session, the room, the day), with its name and price over the lower part and what's included right under the photo.",
        show: "photo",
        interaction: "hover",
        stage: "light",
        needs: ["prices", "photos"],
        images: 3,
        holds: [2, 4],
        layers: ["the page", "three tall photos (3:4)", "a gradient on each photo's lower third", "name and price over it", "the included list and button under"],
        head: "A warm head ('Three ways to photograph your wedding') with a line on what every package includes ('Edited gallery within six weeks').",
        plan: "Photo of that package's moment, its name at 28–32px and price over the photo, then 4–5 included lines and the hours, then a text button ('Book the full day').",
        grid: "3 photos 4/12 each with 24px gaps (or 2 at 6/12); the pick's photo 40px taller with a small caps label.",
        type: "Names in the display serif; prices tabular; lists 15px.",
        colour: "Paper; white type on the photos' gradient; the button underlined ink.",
        mobile: {
            layout: "swipe-row",
            order: ["head", "the packages as a swipe row of 4:5 photo cards, the pick first", "count", "the line on what every package includes"],
            items: "Each card: the photo with name and price over it, the included list under it.",
            visual: "4:5 crop on the people.",
            keep: ["the included lists", "the hours"],
            drop: ["the hover zoom"],
            tap: "Swipe; each card's button 48px full width.",
            tablet: "Two photos per row.",
            watch: "Prices over busy photos lose contrast; keep the gradient and test each photo.",
        },
        motion: "Photos zoom 3% on hover; cards rise in sequence once.",
        a11y: "Each package is an article with an h3; photos have alt text describing the moment; the price is outside the image in the DOM.",
        wireframe: `Three ways to photograph your wedding
┌──────────┐ ┌──────────┐ ┌──────────┐
│  photo   │ │  photo   │ │  photo   │
│ Mehndi   │ │ Full day │ │ Three day│
│ Rs 180k  │ │ Rs 420k  │ │ Rs 950k  │
└──────────┘ └──────────┘ └──────────┘
 · 4 hours    · 12 hours   · every event
 Book →       Book →       Book →`,
        bestFor: ["photographer-portfolio", "wedding", "hotel-travel", "fitness-gym", "beauty-skincare", "event-conference", "restaurant"],
        personality: ["warm", "romantic", "editorial", "elegant", "personal"],
        avoidWhen: "No real photos of each package; stock photos make packages look fake.",
        excludeWhen: ["no-photos"],
        studiedFrom: "A photography studio's '$180 portrait / $1,400 wedding / $520 brand'; MOVVA's memberships with a photo in the middle card; 'Pick a rhythm that fits your garden' with photo cards; a shop of programs on portrait photos.",
    },
    {
        id: "collection-bands",
        family: "packages",
        name: "Collection bands",
        summary: "Luxury packages as full-width bands: the collection's name in spaced caps, a long rule, the price large at the right, and what's included as one line of spaced caps under it.",
        show: "type",
        interaction: "static",
        stage: "dark",
        needs: ["prices"],
        images: 0,
        holds: [2, 4],
        layers: ["the page (dark or deep colour)", "one band per collection with a top rule", "name, rule, price on one line", "the inclusions line", "a quiet enquiry link"],
        head: "A small caps label ('Collections') and a serif line ('Every wedding begins with a conversation') above the bands.",
        plan: "Band: the name in spaced caps (THE MEHNDI), a hairline that runs to the price, the price at 56–72px in a light serif ('from Rs 380,000'), one line of inclusions in spaced caps (CEREMONY · RECEPTION · ALBUM), and 'Enquire' at the right.",
        grid: "Bands 10/12, 140–180px tall each; the name and price on one baseline; generous space between bands.",
        type: "Light display serif for prices; 13px spaced caps (letter-spacing .2em) for names and inclusions.",
        colour: "Deep ink or wine page; type in warm paper; the rules at 30%; no accent at all.",
        mobile: {
            layout: "stack",
            order: ["label and line", "each band: name, price, inclusions, enquire", "the enquiry button"],
            items: "Bands restack: the name over the price, the rule between them full width.",
            visual: "No picture.",
            keep: ["the spaced caps", "the light serif price (40px)"],
            drop: ["the rule running to the price (a short rule under the name)"],
            tap: "'Enquire' becomes a full-width outlined button.",
            tablet: "As desktop.",
            watch: "Spaced caps on long names wrap badly on phones; reduce the tracking to .12em.",
        },
        motion: "The rules draw across as each band enters; nothing else.",
        a11y: "Each band is an article; spaced caps are set with CSS letter-spacing (no spaces typed between letters).",
        wireframe: `COLLECTIONS
Every wedding begins with a conversation.
─────────────────────────────────────────────────────────
THE NIKAH    ──────────────────────────────  Rs 380,000
CEREMONY · FAMILY PORTRAITS · 60 PRINTS               Enquire
─────────────────────────────────────────────────────────
THE BARAAT   ──────────────────────────────  Rs 850,000
TWO DAYS · TWO PHOTOGRAPHERS · FILM · ALBUM           Enquire`,
        bestFor: ["wedding", "photographer-portfolio", "jewelry", "hotel-travel", "architecture-studio", "event-conference", "restaurant", "music-artist"],
        personality: ["luxurious", "elegant", "quiet", "refined", "editorial"],
        avoidWhen: "Mass-market or playful brands; spaced caps on dark read as luxury and set expectations.",
        studiedFrom: "'WEDDING PACKAGES — $3,500 — CEREMONY, RECEPTION' on black with a rule; wedding collections with inclusions in the layout library; 'Investment' pages of luxury studios.",
    },
    {
        id: "object-tiers",
        family: "packages",
        name: "Tiers you can see",
        summary: "Each tier is drawn as an object that grows (a small bag, a bigger bag, a crate; a sapling, a tree; a silver ring, a gold one), with its name and price under the drawing.",
        show: "drawing",
        interaction: "hover",
        stage: "brand",
        needs: ["prices", "drawings"],
        images: 0,
        holds: [3, 4],
        layers: ["the brand-colour page", "a shared baseline (a shelf or a ground line)", "the drawings growing left to right", "name, price, what's in it, button under each"],
        head: "A plain head ('Coffee club sizes and prices'); a subscription also says how often it ships.",
        plan: "Drawing (120–220px tall, growing), name, the price in the unit the business really charges (per delivery and per month for a subscription; a fee or commission with one worked example for a service or agency), 3–4 lines of what's in it ('250 g, every two weeks'), a button.",
        grid: "3–4 columns sharing one baseline under the drawings; the drawings grow in height (1 : 1.4 : 1.9).",
        type: "Display face for names; prices tabular; lists 15px.",
        colour: "The brand colour as the page; drawings in ink line with one fill colour; the pick's drawing filled in the accent.",
        mobile: {
            layout: "swipe-row",
            order: ["head", "the tiers as a swipe row (drawing on top of each card), the pick first", "count"],
            items: "Each card keeps its drawing at its real relative size on a shared baseline.",
            visual: "Drawings at 60% size.",
            keep: ["the growing sizes"],
            drop: ["the shelf line (each card has its own base)"],
            tap: "Swipe; buttons 48px.",
            tablet: "Three across.",
            watch: "When stacked the growth disappears; a swipe row keeps them side by side.",
        },
        motion: "Drawings draw their lines in on entry (stroke-dashoffset, 600ms); a gentle lift on hover.",
        a11y: "Drawings are aria-hidden; the size is said in words ('250 g bag').",
        wireframe: `Coffee club sizes and prices
                          ╭──╮
               ╭─╮        │  │
     ╭╮        │ │        │  │
─────╰╯────────╰─╯────────╰──╯─────
  Taster      Regular ░░   Office
  Rs 1,900    Rs 3,400     Rs 8,800
  250 g /2wk  500 g /2wk   2 kg /2wk`,
        bestFor: ["coffee-cafe", "kids-toys", "jewelry", "nonprofit", "edtech", "beauty-skincare", "fashion-ecommerce"],
        personality: ["playful", "warm", "friendly", "crafted", "charming"],
        avoidWhen: "Serious B2B or legal services; drawings make fees feel like a game.",
        studiedFrom: "Silver and gold ring drawings per plan; plans with landscape illustrations on top; an email app's mascots with handwritten notes; big-numeral playful tiers.",
    },
    {
        id: "project-prices",
        family: "packages",
        name: "Priced projects",
        summary: "The studio's projects priced like products: each row is a kind of project with what you get, how long it takes (as a bar) and its fixed price, set in large type.",
        show: "type",
        interaction: "hover",
        stage: "dark",
        needs: ["prices", "project"],
        images: 0,
        holds: [3, 5],
        layers: ["the page (dark)", "project rows with rules", "per row: name, what you get, a duration bar, the price", "the note on what every project starts with"],
        head: "A confident head ('Clear prices. Fixed before we start.') in heavy caps or the display face, with the note on how projects start.",
        plan: "Row: project name at 36–44px, 2–3 lines of what you get, a duration bar in weeks with the number ('3 weeks'), the price ('from Rs 350,000') right-aligned.",
        grid: "Rows full width (12/12): name 4, what you get 4, duration 2, price 2; hovering a row tints it and shows an arrow.",
        type: "Names in a heavy or condensed display face; prices tabular; durations 12px mono.",
        colour: "Dark page; paper type; duration bars in the accent; hovered row 6% paper tint.",
        mobile: {
            layout: "stack",
            order: ["head", "each project: name, price, duration bar, what you get", "the note", "contact button"],
            items: "Rows restack with the name and price on top.",
            visual: "No picture.",
            keep: ["durations", "'from' prices with what moves them"],
            drop: ["the hover tint and arrow"],
            tap: "Each row is a 48px+ link to the project's detail or the enquiry form.",
            tablet: "Name and price on one line, the rest under.",
            watch: "A 44px project name and a price on one line at 375px collide; put the price under the name.",
        },
        motion: "Duration bars grow on entry; hover tint on desktop.",
        a11y: "A list of links (or articles) with h3s; the duration bar has its value in text.",
        wireframe: `CLEAR PRICES. FIXED BEFORE WE START.
────────────────────────────────────────────────────────
Landing page     One page, copy, build      ███ 3 wk   Rs 350,000
Marketing site   Up to 12 pages, CMS        ██████ 6 wk Rs 900,000
Shop             Catalogue, payments        ████████ 8 wk Rs 1.8M+
────────────────────────────────────────────────────────
Every project starts with a paid two-day workshop (Rs 120,000).`,
        bestFor: ["creative-agency", "designer-portfolio", "developer-tool", "architecture-studio", "photographer-portfolio"],
        personality: ["confident", "bold", "direct", "precise", "modern"],
        avoidWhen: "Every project is bespoke and can't be priced in advance (use starting-at).",
        studiedFrom: "Spark's 'CLEAR PRICING. THOUGHTFUL DESIGN.' with per-project prices; 'MVP-ready $1,800 / Full product $3,500' with timelines; an agency's service tiles 'From $4,000'.",
    },
    // ---------------- statement ----------------
    {
        id: "one-price",
        family: "statement",
        name: "One price, set large",
        summary: "No tiers: one price set very large ('Rs 6,900 a year'), one line that says everything is included, the inclusions in two columns and one button.",
        show: "type",
        interaction: "static",
        stage: "brand",
        needs: ["prices", "single"],
        images: 0,
        holds: [1, 1],
        layers: ["the brand-colour page (or a panel)", "the price", "the line under it", "inclusions in two columns", "the button"],
        head: "The price is the head: 'Rs 6,900 a year.' at 120–160px, then 'Everything below is included. No joining fee.'",
        plan: "The price, the period in the same line, the 'included' line, 8–12 inclusions in two columns with ticks, one button ('Become a member'), a line on cancelling.",
        grid: "Price and line 7/12 left; inclusions 5/12 right in two columns; the button under the price.",
        type: "The price in the display face at 120–160px, tight tracking, tabular; inclusions 16px.",
        colour: "Brand colour page, ink type; no second accent.",
        mobile: {
            layout: "stack",
            order: ["the price (64–72px)", "the included line", "the button", "the inclusions (one column)", "the cancel line"],
            items: "One column.",
            visual: "No picture.",
            keep: ["the size of the price relative to everything else"],
            drop: ["the two-column inclusions"],
            tap: "Button full width 56px.",
            tablet: "Price on top, inclusions in two columns under.",
            watch: "A 160px price on a phone overflows; size it so 'Rs 6,900' fits one line (about 64px).",
        },
        motion: "The price eases up once from ~80% of its value on entry (600ms, never from 0) unless reduced motion.",
        a11y: "The price is in the h2 as text ('6,900 rupees a year'); inclusions are a list.",
        wireframe: `Rs 6,900 a year.                  ✓ Unlimited classes   ✓ Sauna
Everything below is included.     ✓ 2 guest passes      ✓ Towels
No joining fee.                   ✓ Freeze 2 months     ✓ App
[ Become a member ]               ✓ All 3 branches      ✓ Lockers
Cancel any time after 3 months.`,
        bestFor: ["fitness-gym", "health-clinic", "saas", "edtech", "coffee-cafe", "nonprofit"],
        personality: ["bold", "confident", "simple", "honest", "direct"],
        avoidWhen: "There are real tiers; hiding them behind one price frustrates buyers.",
        studiedFrom: "A health clinic's annual membership '6,900 zł per year' beside a one-off check; 'Affordable design solutions with no hidden costs' with one price card; single-plan statements in the layout library.",
    },
    {
        id: "philosophy-then-plans",
        family: "statement",
        name: "How we price, then the plans",
        summary: "A paragraph in the display face says how the company charges and why ('Adding one more person to look at the numbers shouldn't cost you a bigger plan'), and the plans sit small and ruled underneath.",
        show: "type",
        interaction: "static",
        stage: "light",
        needs: ["prices"],
        images: 0,
        holds: [2, 4],
        layers: ["the page", "the paragraph (display face, 40–48px)", "a rule", "the plans as one compact ruled row"],
        head: "The paragraph is the head: two or three sentences in the display face that state the pricing principle in plain words.",
        plan: "Compact: name, price and period on one line, one line on who it's for, a text button; no feature lists (they link to the full comparison).",
        grid: "Paragraph 9/12 left-aligned; plans 12/12 in 3–4 columns of a single ruled row under it.",
        type: "Paragraph in the display face at 40–48px with 1.15 leading; plans 16px with prices 24px tabular.",
        colour: "Ink on paper; one accent for the text buttons.",
        mobile: {
            layout: "stack",
            order: ["the paragraph (26–28px)", "the plans as ruled rows (name and price on one line)", "the link to compare"],
            items: "Each plan a single ruled row.",
            visual: "No picture.",
            keep: ["the paragraph whole"],
            drop: [],
            tap: "Each plan row is a 56px link.",
            tablet: "As desktop with the paragraph at 36px.",
            watch: "The paragraph is the point; don't shrink it below 26px or cut it.",
        },
        motion: "None, or the paragraph's lines fade in one after another once.",
        a11y: "The paragraph is real text (an h2 with a p, or one p); plans are a list of links.",
        wireframe: `Adding one more person to look at the numbers
shouldn't cost you a bigger plan. So every plan has
unlimited seats, and you pay for the books we keep.
──────────────────────────────────────────────────────
Starter  Rs 0       │ Growing  Rs 9,000/mo │ Firm  Rs 24,000/mo
1 company           │ up to 5 companies    │ unlimited
Start →             │ Start →              │ Talk to us →`,
        bestFor: ["saas", "fintech", "creative-agency", "developer-tool", "law-consulting", "ai-product"],
        personality: ["thoughtful", "honest", "editorial", "confident", "calm"],
        avoidWhen: "There's no real principle behind the prices; a paragraph of slogans is worse than none.",
        studiedFrom: "Cadence's 'Inviting one more person to look at the numbers should not cost a paid plan'; freight pricing told as editorial statements.",
    },
    {
        id: "starting-at",
        family: "statement",
        name: "An honest range",
        summary: "No list: a range bar shows what most projects cost (with where the typical one lands), and three factors underneath say what moves the price up or down.",
        show: "drawing",
        interaction: "hover",
        stage: "light",
        needs: ["prices", "project"],
        images: 0,
        holds: [1, 1],
        layers: ["the page", "the sentence with the range", "a range bar with low, typical and high markers", "three factors with arrows", "the button to get a quote"],
        head: "A sentence that gives the real range ('Most homes we design cost Rs 9–14 million to build. Our fee is 8–10% of that.').",
        plan: "Range bar: the low end, the typical marker with a label ('a 10-marla house, Rs 11.5M'), the high end; factors: name, one line, what it does to the price ('↑ up to 20%').",
        grid: "Sentence 8/12; bar 10/12 with labels above and below; factors in three columns 4/12 each.",
        type: "Sentence in the display face 40–48px; range numbers tabular 18px; factor names 17px semibold.",
        colour: "Ink on paper; the bar in a light tint with the typical segment in the accent.",
        mobile: {
            layout: "stack",
            order: ["the sentence", "the range bar (full width)", "the factors stacked", "the quote button"],
            items: "Factors stack with the effect beside the name.",
            visual: "No picture.",
            keep: ["the typical marker", "the effect of each factor"],
            drop: [],
            tap: "Typical marker's label shown by default; button full width.",
            tablet: "Factors in two columns.",
            watch: "Range labels collide on a 335px bar; put the low and high under the ends and the typical above.",
        },
        motion: "The typical marker slides in along the bar once.",
        a11y: "The bar is aria-hidden with the range written in the sentence; factors are a list.",
        wireframe: `Most homes we design cost Rs 9–14 million to build.
Our fee is 8–10% of that.
         typical: 10 marla, Rs 11.5M
Rs 9M ├──────────░░░░●░░░░──────────┤ Rs 14M
Size of the plot    ↑ up to 25%
The finish you pick ↑ up to 20%
A plain site        ↓ around 5%
[ Get a quote for your plot ]`,
        bestFor: ["architecture-studio", "real-estate", "wedding", "law-consulting", "furniture-home", "creative-agency"],
        personality: ["honest", "considered", "calm", "trustworthy", "precise"],
        avoidWhen: "The price is fixed; a range then looks evasive.",
        studiedFrom: "'Investment starting at' notes and valuation range estimates in the layout library; architects' fee pages that give a percentage of the build.",
    },
    // ---------------- passes ----------------
    {
        id: "pass-ladder",
        family: "passes",
        name: "Pass ladder",
        summary: "Passes from one class to unlimited, each showing its price and its cost per class falling as you go up, so the better deal reads as numbers instead of a “Save 20%” badge.",
        show: "type",
        interaction: "static",
        stage: "light",
        needs: ["prices"],
        images: 0,
        holds: [3, 5],
        layers: ["the page", "a row of pass columns, each a step taller (a ladder)", "price, per-class price, validity", "the button under each"],
        head: "'Come once, or come every day' with the line on what every pass includes ('mats and towels at every class').",
        plan: "Pass name ('5-class pass'), the price at 44–56px, the per-class price ('Rs 2,100 a class'), validity ('use within 6 weeks'), a button ('Buy the 5-class pass').",
        grid: "4 columns 3/12 each; each column's top 24px higher than the last (the ladder); per-class prices on one baseline so the drop is easy to read.",
        type: "Prices tabular in the display face; per-class prices 18px semibold; validity 13px.",
        colour: "Paper; the steps in a light tint getting stronger; the best per-class price in the accent.",
        mobile: {
            layout: "stack",
            order: ["head", "the passes as rows (name, price, per-class price on one line)", "validity under each", "the buttons"],
            items: "Each pass a ruled row; the per-class price stays beside the price.",
            visual: "No picture.",
            keep: ["the per-class price on every pass"],
            drop: ["the ladder offsets"],
            tap: "Each row is a 64px button-row leading to checkout.",
            tablet: "Two by two.",
            watch: "Without the ladder the falling cost needs to stay visible as numbers side by side.",
        },
        motion: "Columns rise into their steps on entry.",
        a11y: "Each pass is an article with an h3; per-class prices are text.",
        wireframe: `Come once, or come every day.                    ┌──────────┐
                                    ┌──────────┐  │Unlimited │
                       ┌──────────┐ │10 classes│  │Rs 14,500 │
           ┌─────────┐ │5 classes │ │Rs 18,000 │  │a month   │
           │1 class  │ │Rs 10,500 │ │Rs 1,800  │  │          │
           │Rs 2,500 │ │Rs 2,100  │ │ a class  │  │          │`,
        bestFor: ["fitness-gym", "edtech", "beauty-skincare", "coffee-cafe", "event-conference"],
        personality: ["clear", "friendly", "honest", "practical", "energetic"],
        avoidWhen: "There's only one way to buy (use one-price).",
        excludeWhen: ["not-sold-by-class"],
        studiedFrom: "A yoga studio's 'Prices': Single class €15, 5-class pass €65, 10-class €95; MOVVA's '10 class pack €150 / unlimited €139/mo / 1-on-1 €70'.",
    },
    {
        id: "ticket-windows",
        family: "passes",
        name: "Ticket windows",
        summary: "Ticket prices on a timeline of sale windows: early bird (sold out, struck), regular (on sale now, with the end date and seats left), final (from a date), so the visitor sees why to buy today.",
        show: "drawing",
        interaction: "static",
        stage: "dark",
        needs: ["prices", "dates"],
        images: 0,
        holds: [2, 4],
        layers: ["the page (dark)", "a horizontal timeline with dates", "one block per window on the timeline", "the current window highlighted with a 'now' marker", "the button and what a ticket includes"],
        head: "The event's name and date with the line 'Prices go up as the day gets closer.'",
        plan: "Window: name, the price at 40–56px (struck if past), the dates ('until 14 Feb'), status ('Sold out', 'On sale now · 140 left', 'From 15 Feb').",
        grid: "Timeline 12/12 with 3–4 windows as columns; the current one wider (5/12) and lifted; ticket types (student, group) as a small row under.",
        type: "Prices tabular display face; dates and statuses 13px mono caps.",
        colour: "Dark page; past windows at 40% opacity; the current one in the accent; the 'now' marker on the line.",
        mobile: {
            layout: "stack",
            order: ["head and date", "the current window first, whole, with its button", "the other windows as rows (past struck)", "what a ticket includes"],
            items: "The timeline becomes a vertical list ordered now → later → past.",
            visual: "No picture.",
            keep: ["the end date of the current window", "seats left"],
            drop: ["the horizontal line"],
            tap: "Button full width 48px.",
            tablet: "Timeline kept with 3 windows.",
            watch: "A horizontal timeline at 375px shrinks the current price; lead with the current window.",
        },
        motion: "The 'now' marker pulses once on entry; nothing loops.",
        a11y: "An ordered list of windows; past prices in <s> with 'was'; the current window has aria-current.",
        wireframe: `Lahore Design Week · 8–9 March
Prices go up as the day gets closer.
──●──────────────────●═══════════════●──────────────
EARLY BIRD          REGULAR ░ NOW ░░  FINAL
R̶s̶ ̶6̶,̶0̶0̶0̶            Rs 9,000           Rs 12,000
Sold out            until 14 Feb       from 15 Feb
                    140 left
                    [ Buy a ticket ]`,
        bestFor: ["event-conference", "nonprofit", "edtech", "music-artist"],
        personality: ["energetic", "urgent", "clear", "bold", "modern"],
        avoidWhen: "One fixed price, or windows you'd have to invent; fake urgency is worse than none.",
        studiedFrom: "Ticket tiers with sale windows in the layout library; 'JOIN FOR 10 CENTS' gym promos; conference early-bird pages.",
    },
    {
        id: "donation-amounts",
        family: "passes",
        name: "What each amount does",
        summary: "Preset amounts as big buttons, each saying what it pays for ('Rs 5,000 keeps a girl in school for a month'), a once/monthly switch and a field for any amount.",
        show: "control",
        interaction: "switch",
        stage: "photo",
        needs: ["donate"],
        images: 1,
        holds: [3, 5],
        layers: ["a photo of the work (left half, or behind)", "the giving panel", "once/monthly switch", "amount buttons with their meaning", "custom amount field", "the button"],
        head: "A specific head ('Keep a girl in school this year') and one line on where money goes ('92% goes to the schools; audited yearly').",
        plan: "Amount button: the amount large and what it does in one line; the chosen one filled; the button repeats the choice ('Give Rs 5,000 monthly').",
        grid: "Photo 6/12 left, the panel 5/12 right with amounts as a 2×2 grid; on a photo background, the panel is paper.",
        type: "Amounts 28–32px tabular; meanings 14px; head in the display face.",
        colour: "Paper panel over the photo; the chosen amount ink filled; the button in the accent.",
        mobile: {
            layout: "stack",
            order: ["head", "16:9 photo", "once/monthly switch", "amounts (2×2)", "any amount", "the button", "the line on where money goes"],
            items: "Amounts as a 2×2 grid of buttons with their meaning under each amount.",
            visual: "16:9 crop on the faces.",
            keep: ["the meaning of each amount", "monthly"],
            drop: ["the side photo layout"],
            tap: "Amount buttons 72px tall; the custom field inputmode=numeric, 52px.",
            tablet: "Photo above the panel.",
            watch: "Meanings disappear first when squeezed; they're the reason to give, keep them.",
        },
        motion: "None beyond the selected state.",
        a11y: "Amounts are a radio group; the meaning is part of each option's label; the custom field is labelled.",
        wireframe: `┌──────────── photo ───────────┐┌ Keep a girl in school ────┐
│                              ││ ( Once | Monthly● )       │
│                              ││ [Rs 2,000 ] [Rs 5,000●]  │
│                              ││ books for a  a month of   │
│                              ││ term          school      │
│                              ││ [Rs 12,000] [Any amount] │
└──────────────────────────────┘│ [ Give Rs 5,000 monthly ] │`,
        bestFor: ["nonprofit"],
        personality: ["warm", "hopeful", "honest", "human", "clear"],
        avoidWhen: "It isn't a cause; amounts with meanings only work for giving.",
        studiedFrom: "Donation amount selectors with a monthly toggle in the layout library; charity pages that name what each amount buys.",
    },
    {
        id: "buy-or-finance",
        family: "passes",
        name: "Buy or pay monthly",
        summary: "The full price and the monthly price as two halves of the section, with a small calculator under the monthly half (deposit and term) so the visitor sees both ways to pay in real numbers.",
        show: "control",
        interaction: "slider",
        stage: "light",
        needs: ["prices", "finance"],
        images: 1,
        holds: [1, 2],
        layers: ["the page", "the product photo or drawing across the top", "two halves: buy outright, pay monthly", "the monthly calculator (deposit, term)", "the fine print (rate, total payable)"],
        head: "The product and its price ('The Orient 3-seater · Rs 345,000') with 'Pay it now, or over 12 months'.",
        plan: "Buy half: the full price, what's included (delivery, assembly), button. Monthly half: price per month large, deposit and term controls, the rate and the total payable in plain words, button.",
        grid: "Photo band 12/12 (or a cut-out object), the two halves 6/12 each split by a rule, the fine print under both.",
        type: "Prices tabular display face 48–56px; the rate and total 14px; controls 15px.",
        colour: "Paper; the monthly half lightly tinted; the accent on the slider and the monthly button.",
        mobile: {
            layout: "tabs",
            order: ["head", "photo 4:3", "tabs: Buy / Monthly", "the chosen half", "the fine print"],
            items: "One way to pay at a time, Monthly open first if most buyers use it.",
            visual: "4:3 product crop.",
            keep: ["the total payable", "the rate"],
            drop: [],
            tap: "Tabs 44px; deposit and term as segmented buttons (3, 6, 12, 24 months) rather than a slider.",
            tablet: "Two halves kept.",
            watch: "The total payable and the rate must stay next to the monthly price, never in a footnote.",
        },
        motion: "The monthly price counts as the term changes.",
        a11y: "Tabs are a tablist; the monthly price, rate and total are aria-live=polite together.",
        wireframe: `The Orient 3-seater · Rs 345,000
Pay it now, or over 12 months.
────────────── photo ──────────────
Buy it                     │ Pay monthly ░░░░░░░░░░░░░░
Rs 345,000                 │ Rs 25,900 a month
Delivery and assembly      │ Deposit ( 10%● | 20% | 30% )
[ Buy now ]                │ Term ( 6 | 12● | 24 months )
                           │ 0% · total Rs 345,000
                           │ [ Apply in 2 minutes ]`,
        bestFor: ["automotive", "furniture-home", "real-estate", "jewelry", "fitness-gym"],
        personality: ["practical", "honest", "clear", "confident", "trustworthy"],
        avoidWhen: "There's no real finance offer; don't invent a monthly price.",
        studiedFrom: "'You can buy or rent the device' with RENTAL and PURCHASE halves and line drawings; automotive pages with financing beside the price.",
    },
];
export const getPricing = (id) => PRICING_RECIPES.find((p) => p.id === id);
export const pricingFamilyOf = (p) => PRICING_FAMILIES.find((f) => f.id === p.family);
export const pricingCount = PRICING_RECIPES.length;
export const pricingFamilyCount = PRICING_FAMILIES.length;
