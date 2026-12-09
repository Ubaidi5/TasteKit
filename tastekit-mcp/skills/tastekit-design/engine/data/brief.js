// The design interview. The AI asks these BEFORE writing any UI code.
export const BRIEF_QUESTIONS = [
    {
        id: "product",
        question: "What is this, in one or two sentences? (What does the product/business do and what is the page for?)",
        why: "Generic input gives generic output. The specifics drive every decision.",
        required: true,
    },
    {
        id: "audience",
        question: "Who will use it? Describe the person who lands on this page.",
        why: "A page for developers and a page for wedding planners should not look alike.",
        required: true,
    },
    {
        id: "goal",
        question: "What is the ONE thing a visitor should do or feel after seeing it?",
        why: "Decides the hierarchy and the primary call to action.",
        options: ["Sign up / start a trial", "Book a call / contact", "Buy a product", "Download the app", "Read / subscribe", "Be impressed by the work (portfolio)", "Use the tool daily (app / dashboard)"],
        required: true,
    },
    {
        id: "pageType",
        question: "What are we building?",
        why: "Picks the structure.",
        options: ["Landing page", "Full marketing site", "Portfolio", "Dashboard / app screen", "E-commerce / product page", "Blog / content", "Event / launch page"],
        required: true,
    },
    {
        id: "vibe",
        question: "Pick 3 words for how it should FEEL. (e.g. calm, bold, playful, luxurious, technical, warm, rebellious, cinematic)",
        why: "The single strongest signal for choosing a design direction.",
        required: true,
    },
    {
        id: "references",
        question: "Any websites, brands, apps or even posters/films whose look you love? And anything you hate?",
        why: "References beat adjectives. Things they hate are just as useful.",
        required: false,
    },
    {
        id: "theme",
        question: "Light, dark, or both (with a toggle)?",
        why: "Sets the base palette.",
        options: ["Light", "Dark", "Both", "You decide"],
        required: false,
    },
    {
        id: "motion",
        question: "How much animation?",
        why: "Motion is a spectrum; too much is as bad as none.",
        options: ["None — fast and still", "Subtle — polished micro-interactions", "Expressive — noticeable, playful, scroll reveals", "Cinematic — scroll-driven storytelling, video, the wow factor"],
        required: true,
    },
    {
        id: "style",
        question: "Any visual style you want? (glassmorphism, liquid glass, aurora gradients, bento grid, neubrutalism, claymorphism, neumorphism, skeuomorphism, flat, Material) — or none / you decide",
        why: "Styles are optional flavours. Most brands need none; a named style changes surfaces, shadows and how colour is used.",
        options: ["None — keep it clean", "You decide (suggest one if it fits)", "Glass / Liquid Glass", "Bento grid", "Neubrutalism", "Clay / soft 3D", "Other (name it)"],
        required: false,
    },
    {
        id: "brand",
        question: "Do you already have brand colours, a logo or fonts? (paste hex codes / font names, or say none)",
        why: "Existing brand assets override the direction's defaults.",
        required: false,
    },
    {
        id: "content",
        question: "Do you have real content (headline, copy, images, product screenshots, testimonials)? Paste what you have.",
        why: "Real content is the fastest cure for AI slop. Placeholder text produces placeholder design.",
        required: false,
    },
    {
        id: "stack",
        question: "What should the code be?",
        why: "Output format.",
        options: ["Single HTML file", "React + Tailwind", "Next.js", "Vue / Nuxt", "Svelte", "Match my existing project"],
        required: false,
    },
];
export const INTERVIEW_RULES = `
HOW TO RUN THE INTERVIEW (only when the user asked to steer the design; otherwise use decide_design, which decides for them)
1. Do NOT write any UI code yet.
2. Ask the questions in 2 short rounds (round 1: product, audience, goal, pageType, vibe; round 2: references, theme, motion, style, brand, content, stack). Skip any question the user already answered in their request.
3. If your client has a structured question UI (multiple choice), use it for questions that have options.
4. Never invent answers. If the user says "you decide", choose deliberately and say what you chose.
5. When you have the answers, call \`recommend_directions\` with them, show the user the 2–3 options it returns (name + one-line tagline + why), and let them pick.
6. Then call \`get_design_spec\` with the brief and the chosen direction id, and build strictly from that spec.
7. After building, call \`audit_ui\` on your code and fix every issue it reports before showing the result.
`.trim();
// Page structures that avoid the default "hero → 3 features → testimonials → CTA" template.
export const PAGE_STRUCTURES = {
    "landing page": {
        sections: [
            "Hero: one specific promise + the real product (screenshot, demo, video, or the thing itself), one primary CTA",
            "Proof strip: real logos, a real number, or a short quote — only if real",
            "The problem, told concretely (a before/after, a story, a comparison)",
            "How it works: 3 steps max, each shown with real UI, not icons",
            "One deep-dive section on the single best feature",
            "Objection handling: FAQ or comparison",
            "Closing CTA that repeats the promise in different words",
        ],
        antiTemplate: "Do NOT default to a grid of 3 or 6 identical icon+title+text feature cards. Show features as product moments.",
    },
    "full marketing site": {
        sections: ["Home (as landing page)", "Product / Features", "Pricing", "About (real story, real team)", "Contact"],
        antiTemplate: "Each page needs its own layout idea; do not reuse the same section stack on every page.",
    },
    portfolio: {
        sections: [
            "Intro: name + what you do in one sharp line (not 'Hi, I'm X, a passionate designer')",
            "Selected work: large, image-led, 3–6 projects max",
            "Approach or short bio with a point of view",
            "Contact: email as the biggest text on the page",
        ],
        antiTemplate: "No skill bars, no 'services' icon grid, no tech logo wall.",
    },
    "dashboard / app screen": {
        sections: [
            "Sidebar/top nav with real sections for this product",
            "Header with page title, date range / filters, primary action",
            "KPI row (3–5 metrics with deltas + sparklines)",
            "Main chart or table that answers the user's #1 question",
            "Secondary panels: recent activity, alerts, breakdowns",
        ],
        antiTemplate: "No giant colourful gradient cards. Density and alignment are the design. Use realistic data, not 'Lorem' or round numbers.",
    },
    "e-commerce / product page": {
        sections: ["Gallery (large, zoomable) + buy box (price, variants, CTA, delivery)", "What makes it special (materials, story)", "Details / specs", "Reviews with real-feeling detail", "Related products"],
        antiTemplate: "Avoid fake urgency timers and 5-star walls.",
    },
    "blog / content": {
        sections: ["Masthead / header", "Featured story", "Article list with clear hierarchy", "Newsletter signup", "Footer"],
        antiTemplate: "Readable type first: 65ch measure, serif or well-set sans, no thumbnail grid by default.",
    },
    "event / launch page": {
        sections: ["Hero with date, place and one striking visual", "What / why", "Schedule or lineup", "Speakers / people", "Venue + tickets CTA"],
        antiTemplate: "The date and the CTA must be visible without scrolling.",
    },
};
