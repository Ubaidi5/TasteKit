// Design directions: opinionated, complete aesthetic systems.
// Each one is a real point of view, so two sites built from different
// directions should never look like the same template.

export interface Palette {
  bg: string;
  surface: string;
  text: string;
  muted: string;
  border: string;
  accent: string;
  accentText: string; // text colour that sits on top of accent
  highlight: string; // secondary accent, used sparingly
  accentInk?: string; // accent hue dark/light enough to be used as TEXT on --bg (when --accent itself is a block colour)
}

export interface Direction {
  id: string;
  name: string;
  tagline: string;
  bestFor: string[];
  keywords: string[]; // vibe words this direction answers to
  goodWithMotion: Array<"none" | "subtle" | "expressive" | "cinematic">;
  defaultTheme: "light" | "dark";
  fonts: {
    display: string;
    body: string;
    mono?: string;
    googleFamilies: string; // value for fonts.googleapis.com/css2?family=...
    rules: string[];
  };
  scale: { base: number; ratio: number; heroClamp: string };
  palette: { light: Palette; dark: Palette };
  shape: { radius: string; border: string; shadow: string };
  layout: string[];
  components: string[];
  motion: { personality: string; easing: string; durations: string; recipes: string[] };
  imagery: string[];
  copy: string[];
  avoid: string[];
  reference: string; // describes the feeling, never "copy site X"
}

export const DIRECTIONS: Direction[] = [
  {
    id: "swiss-editorial",
    name: "Swiss Editorial",
    tagline: "Grid-strict, typographic, confident. The type is the design.",
    bestFor: ["agency", "portfolio", "studio", "consulting", "architecture", "publication"],
    keywords: ["clean", "minimal", "professional", "editorial", "grid", "typographic", "serious", "premium", "timeless"],
    goodWithMotion: ["none", "subtle", "expressive"],
    defaultTheme: "light",
    fonts: {
      display: "Instrument Serif",
      body: "Instrument Sans",
      googleFamilies: "Instrument+Serif:ital@0;1&family=Instrument+Sans:wght@400;500;600",
      rules: [
        "Headlines in Instrument Serif at weight 400, never bold. Emphasis is a whole line in muted ink — never one italic word inside a headline.",
        "Body and UI in Instrument Sans 400/500. Labels in uppercase 12px, letter-spacing 0.08em.",
        "Hero headline is huge (clamp up to ~9rem) with tight leading (0.95) and negative tracking (-0.02em).",
      ],
    },
    scale: { base: 17, ratio: 1.333, heroClamp: "clamp(3.5rem, 10vw, 9rem)" },
    palette: {
      light: { bg: "#F4F2EE", surface: "#FFFFFF", text: "#111111", muted: "#6B6862", border: "#D9D5CC", accent: "#E5482B", accentText: "#FFFFFF", highlight: "#1B3BFF" },
      dark: { bg: "#0F0F0E", surface: "#181816", text: "#EDEAE3", muted: "#8C887F", border: "#2C2A26", accent: "#FF5A3C", accentText: "#0F0F0E", highlight: "#7A8CFF" },
    },
    shape: { radius: "0px (sharp). Pills only for tags.", border: "1px solid var(--border) used as rules between sections", shadow: "none" },
    layout: [
      "12-column grid with visible structure: section labels sit in columns 1-3, content starts at column 4.",
      "Asymmetry over centering. Left-align almost everything.",
      "Horizontal hairline rules separate sections, each with a small numbered label (01, 02...).",
      "Generous vertical rhythm: 160px+ between sections on desktop.",
    ],
    components: [
      "Buttons: text + arrow (→) with an underline that animates, or a solid sharp rectangle. No rounded pills.",
      "Lists of work/services as full-width rows (title left, meta right, hairline between), not cards.",
      "Numbers and stats set very large in the display serif.",
    ],
    motion: { personality: "Precise and quiet. Things slide in on the grid, never bounce.", easing: "cubic-bezier(0.16, 1, 0.3, 1)", durations: "500–900ms reveals, 200ms hovers", recipes: ["line-reveal-headline", "underline-hover", "fade-up-stagger", "row-hover-shift"] },
    imagery: ["Full-bleed photography with a strong crop, or no imagery at all.", "Grayscale images that turn colour on hover work well."],
    copy: ["Short declarative sentences. No exclamation marks.", "Write like a studio, not a startup."],
    avoid: ["Gradients", "Drop shadows", "Icons in coloured circles", "Rounded cards", "Centered hero with two buttons"],
    reference: "A printed design annual or a Swiss poster translated to the web.",
  },
  {
    id: "neo-brutalist",
    name: "Neo-Brutalist Pop",
    tagline: "Loud, flat, thick outlines, hard shadows. Built to be remembered.",
    bestFor: ["indie product", "creator tool", "community", "hackathon", "event", "gen-z brand"],
    keywords: ["bold", "playful", "loud", "fun", "quirky", "brutal", "raw", "youthful", "energetic", "unique"],
    goodWithMotion: ["subtle", "expressive"],
    defaultTheme: "light",
    fonts: {
      display: "Bricolage Grotesque",
      body: "Bricolage Grotesque",
      mono: "DM Mono",
      googleFamilies: "Bricolage+Grotesque:opsz,wght@12..96,400;12..96,600;12..96,800&family=DM+Mono:wght@400;500",
      rules: [
        "Headlines in Bricolage Grotesque 800 at the largest optical size, tracking -0.03em.",
        "Body in Bricolage 400. Small labels and data in DM Mono.",
      ],
    },
    scale: { base: 17, ratio: 1.4, heroClamp: "clamp(3rem, 8vw, 7rem)" },
    palette: {
      light: { bg: "#FFF6E5", surface: "#FFFFFF", text: "#0A0A0A", muted: "#4A4A4A", border: "#0A0A0A", accent: "#FF4F1F", accentText: "#0A0A0A", highlight: "#B8F55C" },
      dark: { bg: "#141414", surface: "#1F1F1F", text: "#FFF6E5", muted: "#B5AE9F", border: "#FFF6E5", accent: "#FF6A3D", accentText: "#0A0A0A", highlight: "#C4FF6B" },
    },
    shape: { radius: "8px max, or 0", border: "2.5px solid var(--border) on every card, input and button", shadow: "hard offset, no blur: 5px 5px 0 var(--border)" },
    layout: [
      "Blocky sections with solid colour backgrounds that alternate (cream, accent, highlight).",
      "Elements can overlap and sit at slight rotations (-2deg to 3deg) like stickers.",
      "Bento-style grids with deliberately unequal tiles, never three identical cards.",
    ],
    components: [
      "Buttons: thick border + hard shadow; on hover translate(2px,2px) and shrink the shadow so it 'presses'.",
      "Tags and badges look like stickers: rotated, outlined, bright fills.",
      "A scrolling marquee strip with a slogan or logos between sections.",
    ],
    motion: { personality: "Snappy and physical, like pressing real buttons.", easing: "cubic-bezier(0.34, 1.56, 0.64, 1) for pops, steps() for playful", durations: "150–300ms", recipes: ["press-button", "marquee", "sticker-wobble", "fade-up-stagger"] },
    imagery: ["Cut-out photos with outlines, hand-drawn doodles, chunky custom illustrations.", "Never stock photos of people smiling at laptops."],
    copy: ["Casual, punchy, a little cheeky. Short lines.", "Talk like a person, not a press release."],
    avoid: ["Soft blurry shadows", "Gradients", "Thin 1px grey borders", "Corporate blue"],
    reference: "A zine or a skate brand that learned to code.",
  },
  {
    id: "dev-noir",
    name: "Dev Noir",
    tagline: "Dark, precise, technical. Feels like a well-made developer tool.",
    bestFor: ["developer tool", "api", "saas", "infrastructure", "ai product", "cli", "open source"],
    keywords: ["dark", "technical", "developer", "modern", "sleek", "precise", "tech", "ai", "futuristic", "minimal"],
    goodWithMotion: ["subtle", "expressive", "cinematic"],
    defaultTheme: "dark",
    fonts: {
      display: "Geist",
      body: "Geist",
      mono: "Geist Mono",
      googleFamilies: "Geist:wght@300;400;500;600&family=Geist+Mono:wght@400;500",
      rules: [
        "Headlines in Geist 500 (not 700), tracking -0.04em, often with the second line in --muted.",
        "Mono for code, keyboard keys, version numbers, section eyebrows (e.g. `// 02 — Deploy`).",
      ],
    },
    scale: { base: 16, ratio: 1.25, heroClamp: "clamp(2.75rem, 6vw, 5.5rem)" },
    palette: {
      light: { bg: "#FAFAFA", surface: "#FFFFFF", text: "#0A0A0A", muted: "#71717A", border: "#E4E4E7", accent: "#0A0A0A", accentText: "#FAFAFA", highlight: "#16A34A" },
      dark: { bg: "#08090A", surface: "#111214", text: "#EDEDEF", muted: "#8A8F98", border: "#1F2125", accent: "#EDEDEF", accentText: "#08090A", highlight: "#4ADE80" },
    },
    shape: { radius: "6–10px", border: "1px solid var(--border); cards get a subtle top highlight: inset 0 1px 0 rgba(255,255,255,0.04)", shadow: "none, or one large soft glow behind the hero product shot" },
    layout: [
      "Hero shows the real product: a terminal, code block or app screenshot, not an illustration.",
      "Sections are framed by a faint grid or dotted background pattern at low opacity.",
      "Feature sections alternate copy with real UI fragments (a config file, a log stream, a diff).",
    ],
    components: [
      "Primary button is the inverse of the background (white on black), secondary is ghost with border.",
      "Code blocks with a filename tab, copy button and real syntax colours.",
      "Keyboard shortcut chips (⌘K) in mono.",
    ],
    motion: { personality: "Engineered. Things type, stream, and draw themselves.", easing: "cubic-bezier(0.22, 1, 0.36, 1)", durations: "300–600ms", recipes: ["typewriter-terminal", "spotlight-card", "border-beam", "fade-up-stagger", "grid-reveal"] },
    imagery: ["Product UI, terminal output, diagrams drawn with 1px lines.", "Avoid abstract 3D blobs."],
    copy: ["Specific and technical: numbers, latency, commands.", "Show the command, then explain it."],
    avoid: ["Purple-to-blue gradients", "Glowing neon everywhere", "Robot or brain illustrations", "The words 'revolutionize' or 'seamless'"],
    reference: "A precise developer tool whose landing page is basically the product itself.",
  },
  {
    id: "quiet-luxury",
    name: "Quiet Luxury",
    tagline: "Slow, spacious, expensive. Lets the product breathe.",
    bestFor: ["fashion", "hotel", "real estate", "jewelry", "restaurant", "beauty", "wedding", "high-end services"],
    keywords: ["luxury", "elegant", "premium", "sophisticated", "calm", "classy", "refined", "high-end", "minimal"],
    goodWithMotion: ["subtle", "cinematic"],
    defaultTheme: "light",
    fonts: {
      display: "Cormorant Garamond",
      body: "Manrope",
      googleFamilies: "Cormorant+Garamond:ital,wght@0,300;0,400;0,500;1,300;1,400&family=Manrope:wght@300;400;500",
      rules: [
        "Headlines in Cormorant Garamond 300/400, large, upright. Never bold, never a single italic word.",
        "Body in Manrope 300/400 at a comfortable 17–18px with generous line-height (1.7).",
        "Navigation and labels in Manrope uppercase, 11–12px, letter-spacing 0.2em.",
      ],
    },
    scale: { base: 17, ratio: 1.5, heroClamp: "clamp(3rem, 7vw, 7.5rem)" },
    palette: {
      light: { bg: "#F7F3EC", surface: "#FFFDF9", text: "#1E1B16", muted: "#857C6E", border: "#E3DACB", accent: "#1E1B16", accentText: "#F7F3EC", highlight: "#A68A5B" },
      dark: { bg: "#12110F", surface: "#1B1A17", text: "#EFE9DD", muted: "#9C9384", border: "#2E2B26", accent: "#C9A96E", accentText: "#12110F", highlight: "#C9A96E" },
    },
    shape: { radius: "0", border: "thin hairlines only where needed", shadow: "none" },
    layout: [
      "Huge whitespace. One idea per screen.",
      "Large full-bleed imagery alternating with narrow centered text columns (max 34ch).",
      "Off-grid image placement: images of different sizes stagger down the page.",
    ],
    components: [
      "Buttons are text links in uppercase with a thin line that extends on hover.",
      "Forms are underlined inputs only, no boxes.",
      "Menus open as full-screen overlays with large serif links.",
    ],
    motion: { personality: "Slow and graceful. Nothing is in a hurry.", easing: "cubic-bezier(0.65, 0, 0.35, 1)", durations: "900–1600ms reveals", recipes: ["image-curtain-reveal", "slow-zoom", "line-reveal-headline", "underline-hover", "smooth-scroll"] },
    imagery: ["Editorial photography with natural light, a lot of negative space.", "Images reveal with a clip-path curtain."],
    copy: ["Few words. Evocative, never salesy.", "No discount or urgency language."],
    avoid: ["Bright saturated colours", "Icons", "Badges", "Multiple CTAs per section", "Bold sans headlines"],
    reference: "A boutique hotel or a fashion house lookbook.",
  },
  {
    id: "warm-organic",
    name: "Warm Organic",
    tagline: "Earthy, human, tactile. Feels hand-made and trustworthy.",
    bestFor: ["wellness", "food", "coffee", "skincare", "non-profit", "education", "local business", "health"],
    keywords: ["warm", "natural", "friendly", "earthy", "calm", "human", "cozy", "organic", "sustainable", "trustworthy", "crafted", "handmade", "artisan", "tactile", "handwoven"],
    goodWithMotion: ["none", "subtle", "expressive"],
    defaultTheme: "light",
    fonts: {
      display: "Fraunces",
      body: "Work Sans",
      googleFamilies: "Fraunces:opsz,wght,SOFT@9..144,300..700,100&family=Work+Sans:wght@400;500",
      rules: [
        "Headlines in Fraunces with SOFT=100 at weight 400–500 for a soft, warm serif.",
        "Body in Work Sans 400. Comfortable 17px.",
      ],
    },
    scale: { base: 17, ratio: 1.333, heroClamp: "clamp(2.75rem, 6.5vw, 6rem)" },
    palette: {
      light: { bg: "#F3EDE2", surface: "#FBF8F2", text: "#2B2620", muted: "#76695A", border: "#E0D5C3", accent: "#B4532A", accentText: "#FBF8F2", highlight: "#5E7A4E" },
      dark: { bg: "#1C1916", surface: "#25211D", text: "#F0E8DA", muted: "#A6998A", border: "#3A342D", accent: "#E07A4C", accentText: "#1C1916", highlight: "#93B07F" },
    },
    shape: { radius: "20–28px on images, 999px pills for buttons", border: "none, use background tone shifts", shadow: "very soft, warm-tinted: 0 20px 40px -20px rgba(80,50,20,0.25)" },
    layout: [
      "Organic shapes: images in arches or blob masks, section edges with soft waves.",
      "Content slightly off-center, with handwritten-style annotations or arrows.",
      "Subtle paper grain texture over the whole page (SVG noise at 4% opacity).",
    ],
    components: [
      "Pill buttons in terracotta with a tiny icon that nudges on hover.",
      "Testimonials as handwritten-feeling quotes with real photos, not star ratings.",
    ],
    motion: { personality: "Gentle and breathing, like something alive.", easing: "cubic-bezier(0.45, 0, 0.55, 1)", durations: "600–1000ms", recipes: ["fade-up-stagger", "float-gentle", "image-curtain-reveal", "grain-overlay"] },
    imagery: ["Warm natural photography, hands, materials, close-ups.", "Illustrations with visible texture."],
    copy: ["Warm and personal. First person plural ('we grow', 'we make').", "Tell the origin story."],
    avoid: ["Cold blues and greys", "Hard geometric grids", "Tech jargon", "Pure white backgrounds"],
    reference: "A small-batch brand's packaging brought to the screen.",
  },
  {
    id: "kinetic-studio",
    name: "Kinetic Studio",
    tagline: "Type that moves. Scroll is the show.",
    bestFor: ["creative agency", "portfolio", "music", "film", "event", "launch page", "art"],
    keywords: ["animated", "creative", "bold", "experimental", "dynamic", "artistic", "motion", "wow", "award", "unique", "cinematic"],
    goodWithMotion: ["expressive", "cinematic"],
    defaultTheme: "dark",
    fonts: {
      display: "Unbounded",
      body: "Hanken Grotesk",
      googleFamilies: "Unbounded:wght@400;600;800&family=Hanken+Grotesk:wght@400;500",
      rules: [
        "Display in Unbounded 600–800, enormous, often edge-to-edge (font-size in vw).",
        "Body in Hanken Grotesk 400, kept small and quiet so the display can shout.",
      ],
    },
    scale: { base: 16, ratio: 1.5, heroClamp: "clamp(3.5rem, 13vw, 14rem)" },
    palette: {
      light: { bg: "#EDEDE8", surface: "#FFFFFF", text: "#0C0C0C", muted: "#5D5D58", border: "#CFCFC8", accent: "#2B2BFF", accentText: "#FFFFFF", highlight: "#FF3B00" },
      dark: { bg: "#0B0B0B", surface: "#151515", text: "#F2F2EC", muted: "#7C7C76", border: "#262626", accent: "#D7FF3A", accentText: "#0B0B0B", highlight: "#FF4D00" },
    },
    shape: { radius: "0 or full circles, nothing in between", border: "rare", shadow: "none" },
    layout: [
      "Full-viewport sections. Headlines span edge to edge.",
      "Pinned scroll sections where content scrubs with scroll (horizontal galleries, word-by-word reveals).",
      "Custom cursor that grows over links and shows 'View' over projects.",
    ],
    components: [
      "Project list where hovering a title shows a floating image that follows the cursor.",
      "Magnetic buttons that pull toward the cursor.",
      "Huge footer with the contact email as the largest text on the page.",
    ],
    motion: { personality: "Theatrical and scroll-driven. Motion IS the content.", easing: "cubic-bezier(0.76, 0, 0.24, 1)", durations: "700–1200ms, scroll-linked where possible", recipes: ["split-text-scroll", "horizontal-scroll-gallery", "magnetic-button", "cursor-follow-image", "marquee", "smooth-scroll"] },
    imagery: ["Video loops and bold art direction.", "Images clip-path reveal on scroll."],
    copy: ["Few, big words. Statements, not paragraphs."],
    avoid: ["Small timid headlines", "Card grids", "Stock illustrations", "Motion without prefers-reduced-motion fallback"],
    reference: "An award-winning studio site where scrolling feels like watching a title sequence.",
  },
  {
    id: "soft-product",
    name: "Soft Product",
    tagline: "Friendly, rounded, clear. A consumer app people trust on day one.",
    bestFor: ["consumer app", "fintech", "mobile app", "productivity", "health app", "edtech", "booking"],
    keywords: ["friendly", "simple", "approachable", "clean", "modern", "soft", "trustworthy", "colorful", "app", "easy"],
    goodWithMotion: ["subtle", "expressive"],
    defaultTheme: "light",
    fonts: {
      display: "Gabarito",
      body: "Figtree",
      googleFamilies: "Gabarito:wght@500;700;800&family=Figtree:wght@400;500;600",
      rules: [
        "Headlines in Gabarito 700, tracking -0.02em.",
        "Body in Figtree 400/500 at 17px.",
      ],
    },
    scale: { base: 17, ratio: 1.3, heroClamp: "clamp(2.5rem, 5.5vw, 4.75rem)" },
    palette: {
      light: { bg: "#F6F5F2", surface: "#FFFFFF", text: "#16181D", muted: "#646B76", border: "#E6E4DE", accent: "#1F6F5C", accentText: "#FFFFFF", highlight: "#FFC94D" },
      dark: { bg: "#111315", surface: "#1A1D20", text: "#F1F1EE", muted: "#9AA1AA", border: "#2A2E33", accent: "#4FC3A1", accentText: "#0D1F1A", highlight: "#FFD36B" },
    },
    shape: { radius: "16–24px cards, 999px buttons", border: "1px solid var(--border)", shadow: "layered and soft: 0 1px 2px rgba(0,0,0,.04), 0 8px 24px -8px rgba(0,0,0,.08)" },
    layout: [
      "Hero with a real phone or app mockup, tilted slightly, with small floating UI chips (a notification, a balance) around it.",
      "Features shown as real UI states, each one in its own soft tinted panel (mint, butter, lilac) rather than icon + text cards.",
    ],
    components: [
      "Big pill buttons with a satisfying press scale (0.97).",
      "Floating UI chips that bob gently.",
      "FAQ as an accordion with smooth height animation.",
    ],
    motion: { personality: "Bouncy but controlled. Spring physics.", easing: "spring (stiffness 300, damping 25) or cubic-bezier(0.34, 1.3, 0.64, 1)", durations: "250–450ms", recipes: ["press-button", "float-gentle", "fade-up-stagger", "counter-up", "accordion"] },
    imagery: ["Real product screens. Friendly 3D or flat illustrations in the brand palette."],
    copy: ["Plain words, second person ('you'). One benefit per line."],
    avoid: ["Purple gradient hero", "Generic 3 icon cards", "Dark mode by default", "Stock photos"],
    reference: "A well-designed consumer finance or habit app's homepage.",
  },
  {
    id: "retro-future",
    name: "Retro Future",
    tagline: "Chrome, scanlines and grids. Nostalgic sci-fi with a wink.",
    bestFor: ["gaming", "web3", "music", "event", "creative tool", "ai art", "nightlife"],
    keywords: ["retro", "futuristic", "y2k", "sci-fi", "gaming", "neon", "cyber", "experimental", "edgy", "fun"],
    goodWithMotion: ["expressive", "cinematic"],
    defaultTheme: "dark",
    fonts: {
      display: "Syne",
      body: "Space Grotesk",
      mono: "JetBrains Mono",
      googleFamilies: "Syne:wght@600;700;800&family=Space+Grotesk:wght@400;500&family=JetBrains+Mono:wght@400;500",
      rules: [
        "Display in Syne 800, uppercase, wide.",
        "UI and data in JetBrains Mono. Body in Space Grotesk.",
      ],
    },
    scale: { base: 16, ratio: 1.414, heroClamp: "clamp(3rem, 9vw, 8rem)" },
    palette: {
      light: { bg: "#E9E7F5", surface: "#FFFFFF", text: "#120F24", muted: "#5B577A", border: "#120F24", accent: "#FF2E88", accentText: "#FFFFFF", highlight: "#00C2FF" },
      dark: { bg: "#07060D", surface: "#100E1B", text: "#E9E6FF", muted: "#8682A8", border: "#2A2645", accent: "#FF2E88", accentText: "#07060D", highlight: "#2EF2FF" },
    },
    shape: { radius: "0 with clipped corners (clip-path polygon) for a HUD feel", border: "1px solid with corner brackets", shadow: "coloured glow only on interactive focus" },
    layout: [
      "HUD-style frames: corner brackets, tiny coordinate labels, status lines.",
      "Perspective grid floor in the hero, scanline overlay at low opacity.",
    ],
    components: [
      "Buttons with clipped corners and a glitch on hover.",
      "Data readouts in mono with blinking cursors.",
    ],
    motion: { personality: "Glitchy, electric, digital.", easing: "steps(4) for glitches, cubic-bezier(0.16,1,0.3,1) otherwise", durations: "100–400ms", recipes: ["text-scramble", "glitch-hover", "typewriter-terminal", "grid-reveal", "marquee"] },
    imagery: ["Chrome 3D type, dithered images, pixel art."],
    copy: ["Short system-message style lines. ALL CAPS labels."],
    avoid: ["Soft pastel UI", "Rounded friendly cards", "Overusing neon glow on every element"],
    reference: "A late-90s sci-fi interface rebuilt with modern restraint.",
  },
  {
    id: "data-terminal",
    name: "Data Terminal",
    tagline: "Dense, functional, information-first. For people who work in it all day.",
    bestFor: ["dashboard", "admin panel", "analytics", "trading", "internal tool", "crm", "b2b app"],
    keywords: ["dashboard", "data", "dense", "functional", "professional", "analytics", "efficient", "admin", "serious", "utilitarian"],
    goodWithMotion: ["none", "subtle"],
    defaultTheme: "dark",
    fonts: {
      display: "IBM Plex Sans",
      body: "IBM Plex Sans",
      mono: "IBM Plex Mono",
      googleFamilies: "IBM+Plex+Sans:wght@400;500;600&family=IBM+Plex+Mono:wght@400;500",
      rules: [
        "Everything in IBM Plex Sans 13–14px. Headings are 500, not huge.",
        "All numbers in IBM Plex Mono with tabular-nums so columns align.",
      ],
    },
    scale: { base: 14, ratio: 1.2, heroClamp: "1.5rem" },
    palette: {
      light: { bg: "#F4F5F7", surface: "#FFFFFF", text: "#161A1F", muted: "#5E6773", border: "#DDE1E6", accent: "#0F62FE", accentText: "#FFFFFF", highlight: "#24A148" },
      dark: { bg: "#0D0F12", surface: "#15181C", text: "#E3E6EA", muted: "#828B96", border: "#23272D", accent: "#4589FF", accentText: "#FFFFFF", highlight: "#42BE65" },
    },
    shape: { radius: "4px", border: "1px solid var(--border) everywhere; tables use row dividers, not zebra stripes", shadow: "none" },
    layout: [
      "Compact sidebar + top bar. Content fills the width; no max-width container.",
      "Tables and charts are the hero. KPI row at top with sparklines, not big decorative cards.",
      "Keyboard-first: command palette (⌘K), visible shortcuts.",
    ],
    components: [
      "Dense tables: 36px rows, sticky header, right-aligned numbers, inline status dots.",
      "Charts with no gridline clutter, direct labels instead of legends.",
      "Positive/negative values in green/red with ▲▼, never colour alone.",
    ],
    motion: { personality: "Almost none. Instant feedback, numbers tick.", easing: "ease-out", durations: "100–200ms", recipes: ["counter-up", "skeleton-shimmer"] },
    imagery: ["None. Data is the imagery."],
    copy: ["Labels, not sentences. Units always shown."],
    avoid: ["Big rounded KPI cards with gradients", "Decorative illustrations", "Wasted whitespace", "Pie charts"],
    reference: "A professional trading terminal or a well-made observability tool.",
  },
  {
    id: "newsprint",
    name: "Newsprint",
    tagline: "Columns, rules and serif headlines. Content you actually read.",
    bestFor: ["blog", "newsletter", "magazine", "documentation", "research", "long-form", "personal site"],
    keywords: ["editorial", "classic", "readable", "content", "blog", "intellectual", "journal", "timeless", "serious"],
    goodWithMotion: ["none", "subtle"],
    defaultTheme: "light",
    fonts: {
      display: "Libre Caslon Display",
      body: "Source Serif 4",
      mono: "IBM Plex Mono",
      googleFamilies: "Libre+Caslon+Display&family=Source+Serif+4:opsz,wght@8..60,400;8..60,600&family=Public+Sans:wght@500;700",
      rules: [
        "Headlines in Libre Caslon Display, large and tight.",
        "Body in Source Serif 4 at 19–20px, max 66ch, line-height 1.6.",
        "Bylines, dates, categories in Public Sans 500 uppercase small.",
      ],
    },
    scale: { base: 19, ratio: 1.333, heroClamp: "clamp(2.75rem, 6vw, 5.5rem)" },
    palette: {
      light: { bg: "#F9F7F1", surface: "#FFFFFF", text: "#1A1A1A", muted: "#666256", border: "#1A1A1A", accent: "#C8102E", accentText: "#FFFFFF", highlight: "#1A1A1A" },
      dark: { bg: "#151412", surface: "#1D1C19", text: "#ECE8DD", muted: "#9A9588", border: "#ECE8DD", accent: "#FF4D5E", accentText: "#151412", highlight: "#ECE8DD" },
    },
    shape: { radius: "0", border: "thick 3px rule under the masthead, thin 1px rules between articles", shadow: "none" },
    layout: [
      "Masthead with the date and issue number.",
      "Multi-column front page: one lead story large, others in narrow columns separated by vertical rules.",
      "Drop caps on article openings, pull quotes breaking the column.",
    ],
    components: [
      "Article lists as headline + dek + byline, no thumbnails required.",
      "Footnotes and sidenotes in the margin on wide screens.",
    ],
    motion: { personality: "Still. Reading is the point.", easing: "ease", durations: "150ms hovers only", recipes: ["underline-hover", "reading-progress"] },
    imagery: ["Black and white photos with captions in small sans."],
    copy: ["Real headlines with a point of view. Deks that summarize."],
    avoid: ["Card grids with thumbnails", "Rounded corners", "Sans-serif body text", "Hero images with text overlay"],
    reference: "The front page of a broadsheet newspaper, reflowed for screens.",
  },
  {
    id: "monochrome-ink",
    name: "Monochrome Ink",
    tagline: "Black, white and one sharp colour. High contrast, zero decoration.",
    bestFor: ["saas", "startup", "personal brand", "consulting", "product launch", "portfolio", "law", "finance"],
    keywords: ["minimal", "bold", "clean", "modern", "confident", "high contrast", "simple", "black and white", "serious", "premium"],
    goodWithMotion: ["subtle", "expressive"],
    defaultTheme: "light",
    fonts: {
      display: "Schibsted Grotesk",
      body: "Schibsted Grotesk",
      mono: "Martian Mono",
      googleFamilies: "Schibsted+Grotesk:wght@400;500;700;900&family=Newsreader:ital,opsz,wght@1,6..72,400&family=Martian+Mono:wght@400",
      rules: [
        "Headlines in Schibsted Grotesk 900, very tight (-0.045em), huge.",
        "Contrast comes from a whole second line in the serif (upright), never one italic phrase inside a line.",
        "Body Schibsted 400. Tiny metadata in Martian Mono.",
      ],
    },
    scale: { base: 17, ratio: 1.414, heroClamp: "clamp(3rem, 9vw, 8.5rem)" },
    palette: {
      light: { bg: "#FFFFFF", surface: "#F4F4F4", text: "#000000", muted: "#6E6E6E", border: "#000000", accent: "#FF3D00", accentText: "#FFFFFF", highlight: "#000000" },
      dark: { bg: "#000000", surface: "#0E0E0E", text: "#FFFFFF", muted: "#8F8F8F", border: "#FFFFFF", accent: "#FF5C1F", accentText: "#000000", highlight: "#FFFFFF" },
    },
    shape: { radius: "0", border: "1px solid var(--text) — full contrast borders", shadow: "none" },
    layout: [
      "Black/white section inversion as the main rhythm device.",
      "The accent colour appears in max 3 places on the whole page.",
      "Big numbered statements instead of feature cards.",
    ],
    components: [
      "Buttons are solid black rectangles that invert on hover.",
      "Hover on rows inverts the whole row.",
    ],
    motion: { personality: "Sharp cuts, like a film edit. Inversions and wipes.", easing: "cubic-bezier(0.87, 0, 0.13, 1)", durations: "400–700ms", recipes: ["line-reveal-headline", "invert-wipe", "marquee", "row-hover-shift"] },
    imagery: ["High-contrast black and white photos, or none."],
    copy: ["Blunt. Opinionated. Short."],
    avoid: ["Grey-on-grey low contrast", "Multiple accent colours", "Soft shadows", "Icons"],
    reference: "A bold manifesto poster.",
  },
  {
    id: "cinematic-dark",
    name: "Cinematic Dark",
    tagline: "Moody, atmospheric, video-first. A trailer, not a brochure.",
    bestFor: ["film", "game", "automotive", "launch page", "luxury tech", "music", "hospitality", "hotel", "resort"],
    keywords: ["cinematic", "dark", "moody", "dramatic", "immersive", "premium", "atmospheric", "video", "wow", "animated"],
    goodWithMotion: ["expressive", "cinematic"],
    defaultTheme: "dark",
    fonts: {
      display: "Familjen Grotesk",
      body: "Familjen Grotesk",
      googleFamilies: "Familjen+Grotesk:wght@400;500;600&family=Instrument+Serif:ital@0;1",
      rules: [
        "Display in Familjen Grotesk 500 with wide tracking for small caps titles, or Instrument Serif (upright) for whole emotive lines.",
        "Text is mostly light-on-dark, small, and placed over imagery with a gradient scrim for legibility.",
      ],
    },
    scale: { base: 16, ratio: 1.414, heroClamp: "clamp(3rem, 8vw, 7.5rem)" },
    palette: {
      light: { bg: "#EAE7E1", surface: "#F5F3EF", text: "#141311", muted: "#6D6961", border: "#D2CEC5", accent: "#141311", accentText: "#EAE7E1", highlight: "#B8862F" },
      dark: { bg: "#050505", surface: "#0E0E0D", text: "#F2EFE8", muted: "#8A867D", border: "#1E1D1B", accent: "#F2EFE8", accentText: "#050505", highlight: "#E3A64A" },
    },
    shape: { radius: "0–4px", border: "rare", shadow: "film-like vignette over imagery" },
    layout: [
      "Full-screen background video in the hero with a dark gradient scrim and film grain.",
      "Sections are 'scenes': each fills the viewport with one image/video and one line of text.",
      "Text anchored bottom-left like film subtitles.",
    ],
    components: [
      "Minimal nav that hides on scroll down and returns on scroll up.",
      "Play-reel button: circular, with rotating text around it.",
    ],
    motion: { personality: "Slow fades, parallax depth, scroll-scrubbed video.", easing: "cubic-bezier(0.65, 0, 0.35, 1)", durations: "1000–2000ms", recipes: ["video-hero", "slow-zoom", "parallax-layers", "grain-overlay", "rotating-text-badge", "smooth-scroll"] },
    imagery: ["Video loops, dark moody photography, light leaks.", "Always provide a poster image and reduced-motion fallback for video."],
    copy: ["Sparse, poetic. One line per scene."],
    avoid: ["Bright UI elements", "Dense text", "Card grids", "Autoplay video with sound"],
    reference: "A film trailer or a premium car reveal.",
  },
  {
    id: "bento-grid",
    name: "Bento Showcase",
    tagline: "A modular grid of rich tiles, each one a mini product demo.",
    bestFor: ["saas", "product launch", "ai product", "hardware", "app", "feature overview"],
    keywords: ["modern", "clean", "organized", "product", "showcase", "sleek", "apple-like", "polished", "tech"],
    goodWithMotion: ["subtle", "expressive"],
    defaultTheme: "light",
    fonts: {
      display: "Onest",
      body: "Onest",
      googleFamilies: "Onest:wght@400;500;600;700",
      rules: [
        "Onest 600 headlines, tracking -0.03em. Tile titles 500 at 18–20px.",
        "Tile body copy is short (max 2 lines) in --muted.",
      ],
    },
    scale: { base: 16, ratio: 1.3, heroClamp: "clamp(2.5rem, 6vw, 5rem)" },
    palette: {
      light: { bg: "#F2F2F0", surface: "#FFFFFF", text: "#111111", muted: "#6F6F6B", border: "#E4E4E0", accent: "#FF5B04", accentText: "#FFFFFF", highlight: "#2F6BFF" },
      dark: { bg: "#0C0C0C", surface: "#161616", text: "#F3F3F1", muted: "#8E8E89", border: "#242424", accent: "#FF7A2F", accentText: "#0C0C0C", highlight: "#6F97FF" },
    },
    shape: { radius: "24–32px tiles, nested radius = outer - padding", border: "none (tiles separated by gap)", shadow: "none; tiles are white on a tinted page" },
    layout: [
      "Bento grid with tiles of truly different sizes (2x2, 1x2, 2x1, 1x1); never all equal.",
      "Every tile contains a live micro-demo or real UI fragment, not just an icon.",
      "One tile per row is dark or accent-filled to break rhythm.",
    ],
    components: [
      "Tiles with hover: inner content shifts or animates, tile itself stays still.",
      "Small 'live' indicators and real numbers inside tiles.",
    ],
    motion: { personality: "Each tile has its own small loop. Calm when idle, alive on hover.", easing: "cubic-bezier(0.22, 1, 0.36, 1)", durations: "300–600ms", recipes: ["fade-up-stagger", "spotlight-card", "counter-up", "marquee", "float-gentle"] },
    imagery: ["Product UI crops, device renders, tiny charts."],
    copy: ["Tile titles are benefits in 2–4 words."],
    avoid: ["Identical tiles with an icon + title + paragraph", "Gradient borders on every tile", "More than 9 tiles"],
    reference: "A product keynote slide turned into a scrollable grid.",
  },
  {
    id: "handmade-collage",
    name: "Handmade Collage",
    tagline: "Scrapbook, paper, tape and scribbles. Personality over polish.",
    bestFor: ["personal site", "kids", "craft", "education", "community", "creator", "cafe", "festival"],
    keywords: ["playful", "quirky", "handmade", "fun", "personal", "creative", "unique", "artsy", "whimsical", "colorful"],
    goodWithMotion: ["subtle", "expressive"],
    defaultTheme: "light",
    fonts: {
      display: "Gloock",
      body: "Karla",
      googleFamilies: "Gloock&family=Karla:wght@400;500;700&family=Caveat:wght@500",
      rules: [
        "Headlines in Gloock, a high-contrast serif with character.",
        "Body in Karla. Annotations in Caveat handwriting (used sparingly, max 1 per section).",
      ],
    },
    scale: { base: 17, ratio: 1.333, heroClamp: "clamp(2.75rem, 7vw, 6.5rem)" },
    palette: {
      light: { bg: "#F5EFE3", surface: "#FFFDF7", text: "#26221C", muted: "#6E6556", border: "#26221C", accent: "#2D5BFF", accentText: "#FFFFFF", highlight: "#FF8FB1" },
      dark: { bg: "#1D1A16", surface: "#27231E", text: "#F5EFE3", muted: "#A99F8D", border: "#F5EFE3", accent: "#7C9BFF", accentText: "#1D1A16", highlight: "#FF9DBC" },
    },
    shape: { radius: "irregular: images look torn or taped", border: "hand-drawn SVG underlines and circles", shadow: "paper shadow: 2px 3px 0 rgba(0,0,0,.12)" },
    layout: [
      "Elements scattered at small rotations like a pinboard, but still readable top-to-bottom.",
      "Tape strips holding photos, hand-drawn arrows pointing at CTAs.",
    ],
    components: [
      "Polaroid-style image cards with captions in handwriting.",
      "Buttons look like paper labels.",
    ],
    motion: { personality: "Wobbly and hand-made.", easing: "cubic-bezier(0.34, 1.56, 0.64, 1)", durations: "300–600ms", recipes: ["sticker-wobble", "draw-svg-line", "fade-up-stagger", "press-button"] },
    imagery: ["Real photos with paper edges, doodles, stamps."],
    copy: ["Personal and funny. Talk directly to the reader."],
    avoid: ["Corporate grids", "Glassmorphism", "Stock imagery", "Perfect alignment everywhere"],
    reference: "A personal scrapbook or a cafe's handmade menu.",
  },
];

export function getDirection(id: string): Direction | undefined {
  return DIRECTIONS.find((d) => d.id === id);
}
