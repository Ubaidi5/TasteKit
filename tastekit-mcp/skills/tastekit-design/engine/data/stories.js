// The motion stories catalog. A motion story is a full section (or a page-spanning run of sections) where the scroll
// tells the product's story: ingredients fall into a bowl, a burger builds itself, a can turns through its flavours,
// a smoothie and its whole background change colour together, a car takes the colour the visitor picks, a villa is
// walked through room by room, a short film is scrubbed frame by frame. These are what sites sell as premium
// "AI website prompts". The AI default is the opposite of a story: a spinning 3D blob with no product in it, a
// 400-frame video that freezes the phone, every word baked into the frames, and a pin that never lets go. Each recipe
// here is one story shape, the briefs it fits (and when not to use it), how to build it with plain CSS and a few lines
// of JS, its performance budget, the honest list of assets it needs with the exact prompts to make them in the user's
// own image or video tool (TasteKit plans the assets; it never generates them), a no-AI fallback from real photos or
// CSS shapes, a phone plan and a reduced-motion plan.
// Studied from 790 Dribbble shots (25 searches: scroll animation product, product story website, 3d product landing,
// food website scroll, perfume website, sneaker landing page, car configurator, exploded view product, villa website,
// drink can website, burger website animation, smoothie website, bakery website, watch landing page, headphones landing
// page, parallax website food, coffee website hero product, skincare product landing, scrollytelling website, product
// configurator web, juice bottle website, real estate interior tour website, ice cream website, cosmetics landing page
// 3d, fashion lookbook scroll), 120 looked at closely on contact sheets, about 80 ideas noted, plus the public gallery
// of motionsites.ai for patterns only (no copy, names, layouts, assets or code taken). The code is written for
// TasteKit; no third-party code is borrowed.
//
// Rules that hold for every recipe:
//  - No product, no story. The stage shows the client's real product, place or dish; a SaaS or a clinic with nothing
//    physical to show gets none.
//  - It is the page's one pinned mechanism, it releases the scroll when it ends, and it is short (2–4 screens on
//    desktop, never more than 2 on a phone).
//  - Text stays real text; the art is decoration (aria-hidden) and the story still reads with it switched off.
export const STORY_PHONE_LAYOUTS = {
    "short-pin": "Pins for at most two screens at 375px with 3–4 chapters instead of the desktop's 5–6: the stage fills the top 60svh, the chapter text sits under it in real type, and the next section starts right after.",
    "tap-steps": "No long scroll: the stage stays put and 48px Back / Next buttons (plus a swipe) step through the chapters, with 'Step 2 of 4' written out; scrolling past the section simply moves on.",
    "frames-lite": "Half the frames at half the width (36 × 720px WebP instead of 72 × 1440px), fetched only when the section is a screen away; a short pin or a drag inside the stage turns it, and a 'Drag to turn' hint shows once.",
    "swipe-row": "The chapters become a contained swipe row (scroll-snap) of composed frames, one per card with its text under it; the page itself never scrolls sideways.",
    "inline-stack": "No pin at all: each chapter is the composed still the desktop pauses on, with its text under it, stacked, each fading in once as it enters.",
};
export const STORY_FAMILIES = [
    { id: "assemble", name: "Put it together", idea: "The product is made in front of the visitor: ingredients fall into the bowl, layers stack into the burger, parts come apart to show how it is built." },
    { id: "turn", name: "Turn it in the hand", idea: "The object turns as the page scrolls: a 360° frame sequence, a can rotating through its flavours, a slow tilt with callouts pinned to its parts." },
    { id: "recolour", name: "Make it theirs", idea: "The visitor changes it: a colourway that recolours the whole stage, a configurator with real choices and a running price." },
    { id: "film", name: "Scrub the film", idea: "A short film the visitor plays with the scroll: a product clip scrubbed frame by frame on a canvas, a bottle or a cup filling as the page moves." },
    { id: "reveal", name: "Reveal it", idea: "Something hides the product and the scroll takes it away: mist clears off a bottle, a box opens, the camera pushes into the material." },
    { id: "tour", name: "Walk through it", idea: "A place told as a walk: through each door to the next room, a floor plan beside the rooms, the same view from day to dusk." },
    { id: "chapters", name: "Tell it in chapters", idea: "One stage, the chapter text changing beside it: a pinned product with numbered chapters, a path from farm to cup, tap-through story cards." },
    { id: "depth", name: "Layers in depth", idea: "Flat cut-outs at different depths move at different speeds: the product in front of its giant name, ingredients drifting in around it." },
];
/** Rules every motion story keeps: build, performance, honesty. */
export const STORY_RULES = [
    "One story per page, right after the hero (or as the hero's lower half). It is the page's one pinned mechanism: scroll moments and pinned features stay calm around it, and nothing else animates inside it.",
    "Text stays real HTML (headings, chapter copy, prices, buttons) over or beside the stage, never baked into an image or a video frame; the art layers are aria-hidden decoration.",
    "Scroll drives it with CSS scroll-driven animations (`animation-timeline: view()` or `scroll()`, `animation-range`) where supported, and one passive scroll listener with requestAnimationFrame setting `--p` (0→1) everywhere else. Never scroll-jack: no wheel preventDefault, no forced smooth scrolling. GSAP ScrollTrigger is optional, never required.",
    "A pinned story releases the scroll when it ends and stays short: 2–4 screens on desktop (about 70svh of scroll per chapter), never more than 2 on a phone. The next section starts right after it.",
    "Lazy-init when the section is a screen away (IntersectionObserver with rootMargin 100%), pause every listener and canvas draw when it is off screen, give every image width, height and decoding=\"async\", use the first frame as the poster so the page paints at once, and put `content-visibility: auto` on the sections after it.",
    "Animate transform and opacity only (and clip-path or a CSS variable on small layers); never top/left/width or a filter on a full-screen layer; promote at most 6 layers with will-change, and only while the story is on screen.",
    "Budget: cut-outs as WebP with alpha, at most 1600px on the long side and about 150 KB each (900px on phones); frame sequences at most 72 frames on desktop and 36 on phones, at most 1440px wide (720px on phones), 40–80 KB a frame, loaded first frame, last frame, every 8th, then the rest.",
    "prefers-reduced-motion: no pin and no scrubbing; the story becomes its best composed still with the chapter text as a list (or steps with buttons where the visitor chooses something).",
    "It names the real product: the client's flavours, colours, rooms, ingredients and prices. No product to show, no story.",
];
/** Rules every motion story keeps at 375px. */
export const STORY_PHONE_RULES = [
    "Pin for at most about two screens, with 3–4 chapters (not the desktop's 5–6); the next section starts right after, and the scroll is never stuck.",
    "Half the frames at half the width: a frame sequence drops to 24–36 frames at 720px, cut-outs to 900px, and nothing loads until the section is a screen away.",
    "Where the scroll would be long, the chapters step with 48px Back / Next buttons and a swipe, with 'Step 2 of 4' written out; choices (flavour, colour, wheels) are always buttons, not scroll.",
    "Nothing scrolls the page sideways: horizontal motion happens inside the stage with overflow clipped, and any row of chapters is a contained scroll-snap row.",
    "Size the pinned stage with svh (or dvh) so the browser bar showing and hiding doesn't make it jump, and respect the safe area for any button at the bottom.",
    "Swatches, steps and hotspots are 44px+ tap targets with their names written, never colour alone.",
    "Chapter text sits under the stage at 16px+ in real type, or over it only on a scrim with 4.5:1 contrast.",
];
/** How the assets are planned (TasteKit plans them; the user makes them, or uses real photos). */
export const STORY_ASSET_RULES = [
    "TasteKit plans the assets, it doesn't make them: the user runs these prompts in their own tool (Nano Banana / Gemini image, Flux, Midjourney or Ideogram for stills; Kling, Veo, Runway or Luma for video) or, better, shoots the client's real product the same way.",
    "One shoot, one light: every asset in a story shares the camera height, the lens (85mm for products, 24mm for rooms), the light (soft key from the top left, gentle fill), and the background colour; write those into every prompt so the layers match.",
    "Image models don't give real transparency. Generate cut-outs on a flat seamless background (pure white, or chroma green #00B140 for white or glass objects), remove it (rembg, remove.bg, Photoshop Select Subject), check the edges at 200%, and export WebP with alpha.",
    "Video for frames: 5–8 seconds, locked-off camera, one slow continuous move (a 360° turn on a turntable, a pour, a push-in), plain background, no cuts, no text, no logo animation, 1080p or more.",
    "Slice video into frames with ffmpeg: `ffmpeg -i turn.mp4 -vf \"fps=12,scale=1440:-2\" -c:v libwebp -quality 72 frames/f_%03d.webp` gives 72 frames from a 6 s clip; for phones `fps=6,scale=720:-2` into frames-m/. fps = frames ÷ seconds.",
    "The product in every asset must be the client's real product (shape, colour, label, proportions). A generated stand-in is marked [REPLACE] until real shots exist; never pass a generated picture off as the real product, a real dish or a real room.",
    "Name files by chapter (01-flour.webp, 02-butter.webp) and keep the sources, so one chapter can be reshot without redoing the rest.",
];
/** The shared runtime: a CSS scroll timeline with a small JS fallback, and the frame-sequence loader. */
export const STORY_CODE = {
    html: `<section class="story" aria-labelledby="story-title" style="--chapters: 5">
  <div class="story-pin">
    <div class="story-stage" aria-hidden="true"><!-- art layers, back to front --></div>
    <h2 id="story-title">…</h2>
    <ol class="story-text"><li>Chapter one…</li><!-- one <li> per chapter, real text --></ol>
  </div>
</section>`,
    css: `@property --p { syntax: "<number>"; inherits: true; initial-value: 0; }
.story { height: calc(100svh + var(--chapters) * 70svh); }
.story-pin { position: sticky; top: 0; height: 100svh; overflow: clip; }
@supports (animation-timeline: view()) {
  .story { view-timeline: --story block; }
  .story-pin { animation: story-p linear both; animation-timeline: --story; animation-range: contain 0% contain 100%; }
  @keyframes story-p { to { --p: 1; } }
}
/* every layer reads --p: e.g. .layer { translate: 0 calc((1 - var(--p)) * -60svh); } */
@media (prefers-reduced-motion: reduce) { .story { height: auto; } .story-pin { position: static; height: auto; } }`,
    js: `(() => {
  const s = document.querySelector('.story'); if (!s) return;
  const pin = s.querySelector('.story-pin'), items = [...s.querySelectorAll('.story-text li')];
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const css = CSS.supports('animation-timeline: view()');
  let on = false, raf = 0, step = -1;
  const tick = () => {
    raf = 0;
    const r = s.getBoundingClientRect(), p = Math.min(1, Math.max(0, -r.top / (r.height - innerHeight)));
    if (!css) pin.style.setProperty('--p', p.toFixed(4));
    const k = Math.min(items.length - 1, Math.floor(p * items.length));
    if (k !== step) { step = k; items.forEach((li, i) => li.classList.toggle('is-on', i === k)); }
  };
  new IntersectionObserver(([e]) => { on = e.isIntersecting; if (on) tick(); }, { rootMargin: '100% 0px' }).observe(s);
  addEventListener('scroll', () => { if (on && !raf) raf = requestAnimationFrame(tick); }, { passive: true });
})();`,
    frames: `// Frame sequence on a canvas: 72 WebP frames, first + last + every 8th loaded first, the rest on demand.
const c = document.querySelector('.story canvas'), ctx = c.getContext('2d');
const N = matchMedia('(max-width: 600px)').matches ? 36 : 72, dir = N === 36 ? 'frames-m' : 'frames';
const img = [], load = (i) => img[i] ??= Object.assign(new Image(), { decoding: 'async', src: \`\${dir}/f_\${String(i + 1).padStart(3, '0')}.webp\` });
[0, N - 1].concat([...Array(N).keys()].filter((i) => i % 8 === 0)).forEach(load);
let shown = -1;
function draw(p) { // call from the scroll tick with p = 0…1
  const want = Math.round(p * (N - 1)); load(want);
  let k = want; while (k > 0 && !img[k]?.complete) k--; // nearest loaded frame, never a blank
  if (k !== shown && img[k]?.complete) { ctx.drawImage(img[k], 0, 0, c.width, c.height); shown = k; }
}`,
};
const SLICE_TURN = "Turntable clip (6 s, one full turn) → 72 desktop frames: `ffmpeg -i turn.mp4 -vf \"fps=12,scale=1440:-2\" -c:v libwebp -quality 72 frames/f_%03d.webp`; phones: `-vf \"fps=6,scale=720:-2\"` into frames-m/ (36). Check frame 1 and frame 72 line up so the turn loops cleanly; drop the duplicate last frame if it repeats the first.";
export const STORY_RECIPES = [
    // ---------------------------------------------------------------- assemble
    {
        id: "ingredient-drop",
        family: "assemble",
        name: "Ingredients into the bowl",
        summary: "A bowl sits low on a pinned stage; with each chapter one cut-out ingredient falls in from above with a small bounce while the chapter text beside it says what it is and where it comes from, until the finished bake or drink rises out of the bowl.",
        objects: ["food", "drink"],
        engine: "css-scroll",
        pins: true,
        screens: 4,
        level: "expressive",
        gentle: "No pin: the ingredients sit around the bowl already and each one drops 40px into place as the section passes (one view() timeline), with the chapter text as a plain list beside it.",
        chapters: "4–6 chapters, one per real ingredient in the client's recipe ('Flour from Chakwal, stone-milled', 'Desi butter, folded in 27 times'), then the result with its price and an Order button.",
        stage: "section.story (height = 100svh + chapters × 70svh) > .story-pin (sticky, 100svh) > [backdrop colour field, bowl back half, ingredient cut-outs (one per chapter, absolutely placed above the bowl), bowl front half (so ingredients land inside it), the finished product (hidden until the last chapter)] + h2 + ol.story-text (one li per chapter) + a chapter rail (01–06 dots) + the CTA.",
        build: "Each ingredient gets `--i` (its chapter); its own progress is `clamp(0, (var(--p) * var(--chapters) - var(--i)), 1)`, computed in CSS with a calc on --p. It translates from -70svh to its resting spot with an ease-out curve (approximate with two keyframes on the scroll timeline: 0% above, 80% 8px past, 100% resting), and rotates 8–20° on the way down. The bowl is split into a back and a front PNG so the ingredient disappears into it. The last chapter scales the finished product from 0.85 to 1 and fades the bowl. JS only sets --p and the current chapter's .is-on (the shared runtime).",
        perf: "6–7 WebP cut-outs ≤ 900px, ≤ 120 KB each (bowl halves ≤ 1400px); all decoded before the pin starts (they are small); only transform/opacity animate; will-change only while pinned.",
        assets: ["Bowl, back half and front half (one shot, split in an editor): 1400 × 900 WebP with alpha", "4–6 ingredient cut-outs from the client's real recipe: 900 × 900 WebP with alpha each", "The finished product cut-out: 1400 × 1400 WebP with alpha", "A plain backdrop colour from the palette (no image)"],
        prompts: [
            { asset: "bowl.png (split into bowl-back / bowl-front)", tool: "Image: Nano Banana, Flux or Midjourney", size: "1600 × 1000, 16:10", prompt: "A wide shallow [glazed ceramic mixing bowl in cream], seen from 20° above, empty, centred, on a seamless pure white background, soft key light from the top left, gentle shadow under the bowl, 85mm product photo, crisp edges, no props, no text, no logo." },
            { asset: "01-[ingredient].png … 06-[ingredient].png", tool: "Image: Nano Banana, Flux or Midjourney (same seed and settings for all)", size: "1024 × 1024, 1:1, one per ingredient", prompt: "A single [block of cold butter with a curl shaved off] floating in mid-air, slightly tilted, seen from 20° above, on a seamless pure white background, soft key light from the top left, matching a cream ceramic bowl shot, 85mm product photo, sharp focus, realistic texture, no shadow on the floor, no text." },
            { asset: "result.png", tool: "Image: Nano Banana, Flux or Midjourney", size: "1600 × 1600, 1:1", prompt: "[Two golden laminated croissants] resting on top of each other, seen from 20° above, on a seamless pure white background, soft key light from the top left, warm and appetising, 85mm product photo, crumbs, no plate, no text, no logo." },
        ],
        noAi: "Photograph the real ingredients one by one on white paper under a window (same spot, same phone, same angle) and cut them out; or draw them as flat CSS/SVG shapes in the palette (a cream ellipse bowl, a yellow rounded-rect butter, a scatter of circles for sugar) for an illustrated version.",
        mobile: {
            layout: "short-pin",
            order: ["Head", "Stage (top 60svh): bowl and the falling ingredient", "Chapter text under it", "Chapter dots", "Order button after the last chapter"],
            pin: "About 2 screens for 4 chapters (keep the 4 that matter most); unpins straight into the next section.",
            load: "Cut-outs at 600px, ≤ 60 KB each; the result shot at 900px.",
            controls: "Chapter dots are 44px buttons that jump to a chapter (scroll to its offset); no other controls.",
        },
        reduced: "The finished product in the bowl with the ingredients arranged around it as one composed still, and the chapters as a numbered list beside or under it.",
        a11y: "The ingredients are aria-hidden art; the chapters are a real <ol> that reads in order without the animation; the chapter dots are buttons with aria-label 'Chapter 3: Butter' and aria-current on the current one.",
        donts: ["Never ingredients the recipe doesn't use, or a hand-drawn wheat stalk for a gluten-free bake.", "No more than 6 chapters; nobody scrolls through ten ingredients.", "Don't put the ingredient names only in the images."],
        wireframe: `┌────────────────────────────────────────────┐
│ FOLD THE           ·  [butter] ↓      01 ● │
│ BUTTER.               ╲                02 ○ │
│ Desi butter,       ╭──────────╮        03 ○ │
│ folded 27 times    │   bowl   │        04 ○ │
│ [Order pastries]   ╰──────────╯             │
└──────────── pinned 4 screens ───────────────┘`,
        bestFor: ["coffee-cafe", "restaurant", "kids-toys"],
        briefs: "Bakeries, patisseries, cafés with a signature bake, smoothie and juice bars, salad and poke bowls, ice cream, cookie and cereal D2C brands: anything made from 4–6 ingredients the brand is proud of.",
        personality: ["playful", "warm", "crafted", "appetising", "story"],
        avoidWhen: "The brief names no ingredients or recipe, a restaurant with a long menu and no signature dish, or a quiet fine-dining brand where falling food would feel cheap.",
        studiedFrom: "Bakery, cookie and smoothie landing pages on Dribbble (ingredients floating around the product, a bowl or cup as the anchor, numbered chapter rails); the falling-into-a-bowl story is a common premium scroll-prompt pattern.",
    },
    {
        id: "layer-stack",
        family: "assemble",
        name: "Layers that build it",
        summary: "The product builds itself layer by layer as the visitor scrolls (bun, patty, cheese, sauce, bun; or cake sponge, cream, fruit), each layer dropping onto the last with its name drawn out on a leader line, then the finished stack turns slightly and the price appears.",
        objects: ["food"],
        engine: "css-scroll",
        pins: true,
        screens: 3,
        level: "expressive",
        gentle: "No pin: the stack is shown 'exploded' (layers spaced apart) and closes up to the finished burger once as the section enters; the names stay beside each layer.",
        chapters: "One chapter per layer the kitchen is proud of (4–6), each a name and one concrete line ('Smash patty, 160 g, aged beef from Okara'), then the finished item with price and Order.",
        stage: ".story-pin > [colour field, a big outlined word behind (the item's name), the layers as stacked cut-outs (bottom first in the DOM), leader lines (SVG) with real-text labels, the price tag] + chapter list + Order button.",
        build: "Each layer has --i and rests at its stacked y; before its chapter it sits 50–80svh above (translate) at opacity 0; its progress comes from --p like the ingredient drop. Label leader lines draw with stroke-dashoffset tied to the same progress. At the end, the whole stack does a 6° rotateY and the price slides in. One sticky stage, transform/opacity only.",
        perf: "5–7 layer cut-outs at ≤ 1200px wide, ≤ 100 KB each; all small enough to load before the pin; no canvas needed.",
        assets: ["One cut-out per layer, all shot from the same 10–15° angle: 1200 × 600 WebP with alpha", "Optionally the finished stack as one cut-out for the reduced-motion still"],
        prompts: [
            { asset: "layer-01-bottom-bun.png … layer-06-top-bun.png", tool: "Image: Nano Banana, Flux or Midjourney (same settings, one per layer)", size: "1536 × 768, 2:1", prompt: "A single [toasted brioche bottom bun] seen from the side at 12° above, centred, floating, on a seamless pure white background, soft key light from the top left, appetising, realistic texture, 85mm food photography, no plate, no other ingredients, no text." },
            { asset: "stack.png", tool: "Image: same tool", size: "1536 × 1536, 1:1", prompt: "A tall [double smash burger with cheddar, pickles and house sauce] seen from the side at 12° above, centred, on a seamless pure white background, soft key light from the top left, realistic, 85mm food photography, no plate, no text." },
        ],
        noAi: "Shoot the real layers on the pass before service (one plate, one phone, same angle) and cut them out; or build the stack from CSS shapes (rounded rects and ellipses in the palette) for a graphic, illustrated version that suits a playful brand.",
        mobile: {
            layout: "short-pin",
            order: ["Head", "Stage (55svh): the stack building", "Current layer name and line", "Price and Order after the last layer"],
            pin: "About 2 screens; 4 layers (merge sauces and pickles into one chapter).",
            load: "Layers at 700px, ≤ 50 KB each.",
            controls: "None beyond the Order button; labels sit under the stage instead of on leader lines.",
        },
        reduced: "The finished stack shown exploded (layers spaced apart, labelled) as one still, with Order under it.",
        a11y: "Layer names are real text in an <ol>; leader lines are aria-hidden SVG; the price is text, not part of an image.",
        donts: ["Don't stack layers the item doesn't have.", "No sauce splashes and flying sesame seeds everywhere: one clean build.", "Don't make the visitor scroll through 10 layers."],
        wireframe: `┌────────────────────────────────────────────┐
│  SMASH           ───  top bun                │
│  ─────           ───  cheddar, 2 slices      │
│  ░░ the big      ───  smash patty, 160 g     │
│  ░░ word ░░      ───  bottom bun   Rs 1,450  │
└──────────── pinned 3 screens ───────────────┘`,
        bestFor: ["restaurant", "coffee-cafe"],
        briefs: "Burger joints, sandwich and shawarma shops, cake and dessert bars (sponge, cream, fruit), parfaits and layered drinks, pizza (base, sauce, cheese, toppings).",
        personality: ["playful", "bold", "appetising", "energetic", "fun"],
        avoidWhen: "The menu has no signature item with layers, fine dining, or a brief that wants calm.",
        studiedFrom: "Burger and dessert landing pages on Dribbble (exploded burgers with labels, a big word behind the product); burger-layer scroll stories in premium prompt galleries.",
    },
    {
        id: "exploded-view",
        family: "assemble",
        name: "Exploded view with callouts",
        summary: "The product sits whole, then pulls apart along one axis as the visitor scrolls (shell, driver, battery, cushion; case, movement, dial), each part labelled with a callout and one number, then closes back together.",
        objects: ["gadget", "wearable", "shoe", "furniture"],
        engine: "css-scroll",
        pins: true,
        screens: 3,
        level: "expressive",
        gentle: "No pin: a single exploded still with numbered callouts, and the parts slide 20px apart once as the section enters.",
        chapters: "3–5 parts, each a callout with the part's name and one real spec ('40 mm driver', '30 h battery', 'sapphire crystal'), then the assembled product with price.",
        stage: ".story-pin > [backdrop, the part cut-outs stacked on one axis (all from the same 3/4 view), callout labels (real text) with leader lines, a spec column that fills as parts appear] + Buy button.",
        build: "Each part has --i and an offset along the axis; translate = offset × explode, where explode rises 0→1 over the first 60% of the scroll and falls 1→0 over the last 15%. Callouts fade in at their part's chapter and their leader lines draw with stroke-dashoffset. Optionally a 4–8° rotate on the whole group.",
        perf: "4–6 part cut-outs ≤ 1400px, ≤ 120 KB each; one SVG for leader lines; no canvas.",
        assets: ["The product's parts, shot (or rendered) from exactly the same angle and scale, cut out: 1400px WebP with alpha each", "The assembled product from the same angle"],
        prompts: [
            { asset: "part-01-[name].png … part-05-[name].png", tool: "Image: Nano Banana or Flux (edit mode from one master shot), or a 3D render from the client's CAD", size: "1400 × 1000 each", prompt: "Technical exploded-view product photograph of [over-ear wireless headphones]: only the [ear cushion] separated and floating, three-quarter view from the left, matte [sand] finish, on a seamless light grey #EDEDED background, soft studio light from the top left, 85mm, precise, no text, no labels, no logo." },
            { asset: "assembled.png", tool: "Image: same", size: "1400 × 1000", prompt: "The same [over-ear wireless headphones], fully assembled, three-quarter view from the left, matte [sand] finish, on a seamless light grey #EDEDED background, soft studio light from the top left, 85mm, no text." },
        ],
        noAi: "Ask the client for their CAD renders or the factory's exploded diagram (most hardware brands have one), or draw the parts as flat SVG outlines with the real dimensions: an honest technical drawing beats a fake photo.",
        mobile: {
            layout: "short-pin",
            order: ["Head", "Stage: parts separating vertically", "Current part's callout under the stage", "Spec list", "Buy"],
            pin: "About 2 screens; the axis turns vertical so the parts stay inside 375px.",
            load: "Parts at 800px, ≤ 60 KB each.",
            controls: "Numbered hotspots (44px) on the stage that jump to their callout.",
        },
        reduced: "One exploded still with numbered callouts and the spec list.",
        a11y: "Callouts are real text tied to the parts by number; the spec list is a <dl>; the stage is aria-hidden.",
        donts: ["No made-up internals: only parts the product really has.", "Never specs the client hasn't confirmed.", "Don't explode in three directions at once; one axis reads."],
        wireframe: `┌────────────────────────────────────────────┐
│   ① cushion ──  ▭                            │
│   ② driver  ──    ◯     40 mm driver         │
│   ③ battery ──      ▭   30 h battery         │
│   ④ shell   ──        ◖ [Buy Rs 24,900]      │
└──────────── pinned 3 screens ───────────────┘`,
        bestFor: ["furniture-home", "jewelry", "fashion-ecommerce", "automotive"],
        briefs: "Headphones, speakers, smart rings and watches, keyboards, cameras, bikes, a sneaker's sole layers, a sofa's frame and cushions, a mechanical watch movement: any product where how it is built is the selling point.",
        personality: ["precise", "technical", "premium", "confident", "modern"],
        avoidWhen: "The product's insides are boring or secret, there are no real specs, or it is soft goods with no parts (a dress, a candle).",
        studiedFrom: "Exploded-view product shots on Dribbble (headphones, smart rings, motors, bottles with separate caps) and hardware launch pages that pin a product and label its parts.",
    },
    // ---------------------------------------------------------------- turn
    {
        id: "turntable-scrub",
        family: "turn",
        name: "360° turntable on scroll",
        summary: "A frame sequence of the real product on a turntable is drawn on a canvas; scrolling turns it through a full rotation while three or four feature notes appear at the angles where their part faces the visitor.",
        objects: ["shoe", "wearable", "gadget", "vehicle", "beauty"],
        engine: "canvas-frames",
        pins: true,
        screens: 3,
        level: "expressive",
        gentle: "No pin: 24 frames that turn the product a quarter as the section passes, or a still with a 'Drag to turn' control (pointer drag scrubs the frames) that only moves when the visitor asks.",
        chapters: "3–4 notes tied to angles ('Heel: recycled foam, 30% lighter' at 120°), then the product facing front with price and sizes.",
        stage: ".story-pin > [a canvas sized to the frames (devicePixelRatio aware, max 2), the poster image underneath (frame 1) for first paint, notes as real text positioned beside the stage] + price + size buttons.",
        build: "Shared runtime sets --p; the frame loader (STORY_CODE.frames) draws frame round(p × (N − 1)), falling back to the nearest loaded frame so it never blanks. Notes switch on angle ranges. A pointer drag on the canvas can also scrub (pointermove → p) for visitors who want to spin it back.",
        perf: "72 frames at ≤ 1440 × 1080 WebP q70 (≈ 40–70 KB each, ≈ 4 MB total) on desktop, 36 × 720px (≈ 1 MB) on phones; load first + last + every 8th before the pin, the rest while idle; draw only when the frame index changes; stop drawing off screen.",
        assets: ["A 6 s turntable video of the real product (one full turn) sliced into 72 + 36 WebP frames", "Frame 1 as a poster JPG/WebP"],
        prompts: [
            { asset: "turn.mp4 → frames/f_001…072.webp", tool: "Video: Kling, Veo, Runway or Luma (image-to-video from a product still)", size: "6 s, 1080p or 4K, 16:9, 24 fps", prompt: "Product turntable: the [white leather low-top sneaker with a gum sole] rotates exactly 360° clockwise on an invisible turntable at constant speed, locked-off camera at shoe height, 85mm, seamless [warm grey #E9E4DC] background, soft key light from the top left, no camera movement, no cuts, no text, no logo animation, ends where it began." },
            { asset: "still.png (the start frame for image-to-video)", tool: "Image: Nano Banana, Flux or Midjourney", size: "1920 × 1080", prompt: "The [white leather low-top sneaker with a gum sole], side profile facing left, centred, on a seamless [warm grey #E9E4DC] background, soft key light from the top left, soft floor shadow, 85mm product photo, no text." },
        ],
        slice: SLICE_TURN,
        noAi: "Shoot it for real: a lazy Susan, a phone on a tripod, 36 photos at 10° steps (mark the turntable), same light; or show 4 angles as a tap-through set with no animation at all.",
        mobile: {
            layout: "frames-lite",
            order: ["Head", "Stage: the turning product (square)", "Current note", "Price and size buttons"],
            pin: "About 1.5 screens for half a turn plus the front view; or no pin with drag-to-turn.",
            load: "36 frames at 720px (≈ 1 MB) fetched when a screen away.",
            controls: "Drag inside the stage to turn; a 'Drag to turn' hint shows once; size buttons 44px.",
        },
        reduced: "Frame 1 (the hero angle) as a still with all notes listed; drag-to-turn stays available because the visitor starts it.",
        a11y: "The canvas is aria-hidden with the poster's alt on a <figure> fallback; notes are real text; a drag control has a keyboard equivalent (arrow keys step 10°) and an aria-label.",
        donts: ["No AI-invented product in place of the real one in a store.", "Never 300 frames: 72 is smooth enough.", "Don't hide the price until the turn ends on a phone."],
        wireframe: `┌────────────────────────────────────────────┐
│  Heel: recycled          ⟳                  │
│  foam, 30% lighter    [ canvas frame 31/72 ] │
│                                    Rs 18,500 │
│  ○ ○ ● ○                      [40][41][42]   │
└──────────── pinned 3 screens ───────────────┘`,
        bestFor: ["fashion-ecommerce", "jewelry", "automotive", "beauty-skincare"],
        briefs: "Sneakers, watches, bags, perfume bottles, headphones, a car or motorbike on a turntable, any single hero product a D2C store launches.",
        personality: ["premium", "precise", "cinematic", "confident", "sporty"],
        avoidWhen: "The store has dozens of products and no hero, the product looks the same from every side (a ball, a round candle), or the client can't shoot or source a real turntable clip.",
        studiedFrom: "Sneaker, watch and car landing pages on Dribbble (360° controls, angle numbers, notes pinned to the turn) and product-video scrub techniques widely used on launch pages.",
    },
    {
        id: "flavour-spin",
        family: "turn",
        name: "Can turns through its flavours",
        summary: "One can or bottle stays centred while the scroll turns it and swaps it to the next flavour: the label, the liquid colour, the background and the giant flavour name all change together, with the ingredients of that flavour drifting past.",
        objects: ["drink", "beauty"],
        engine: "css-scroll",
        pins: true,
        screens: 3,
        level: "expressive",
        gentle: "No pin: flavour buttons under a still can; tapping one crossfades can, colour and name in 400ms.",
        chapters: "One chapter per real flavour (3–5): its name set huge, the two or three things in it, calories or caffeine if the client gives them, and Add to cart.",
        stage: ".story-pin > [background colour (a CSS variable per flavour), the flavour name in huge type behind, 2–3 ingredient cut-outs per flavour, the can cut-outs stacked (one per flavour, front view), flavour buttons] + Add to cart.",
        build: "--p picks the flavour index (floor(p × n)) and the local progress inside it. The outgoing can rotates (rotateY 0→90°, scaleX squeeze) and the incoming one continues from −90°→0, which reads as one can turning; background-color and the name crossfade on the same local progress. Ingredient cut-outs translate on the y axis at 1.3× the scroll speed for depth. Flavour buttons scroll to that flavour's offset.",
        perf: "One can cut-out per flavour ≤ 1000px tall, ≤ 120 KB; 2–3 ingredients per flavour ≤ 500px, ≤ 40 KB; preload the next flavour only.",
        assets: ["A front-view cut-out of each real flavour's can or bottle, same angle and light: 800 × 1400 WebP with alpha", "2–3 ingredient cut-outs per flavour: 500px WebP with alpha", "A background colour per flavour (from the label, checked for contrast with the text)"],
        prompts: [
            { asset: "can-[flavour].png", tool: "Image: Nano Banana (edit the client's label artwork onto a can) or Flux", size: "1024 × 1792, 4:7", prompt: "A single 330 ml slim aluminium can with [the attached label artwork: mango and chilli, orange label] wrapped around it, front view, perfectly upright, condensation droplets, on a seamless pure white background, soft key light from the top left, 85mm product photo, sharp, no reflections of a studio, no extra text." },
            { asset: "ing-[flavour]-01.png …", tool: "Image: same", size: "1024 × 1024", prompt: "A single [half mango with a bite of skin peeled back], floating, slight tilt, on a seamless pure white background, soft key light from the top left, juicy, realistic, 85mm, no shadow, no text." },
        ],
        noAi: "Use the client's packshots (most drink brands have them) and real fruit photos; or draw the can as a CSS cylinder (a rounded rect with a vertical gradient for the metal and the label as a coloured band with the flavour name in real text) and the ingredients as simple SVG shapes.",
        mobile: {
            layout: "tap-steps",
            order: ["Head", "The can (55svh) on its colour", "Flavour name and what's in it", "Flavour buttons (a row of 44px chips)", "Add to cart"],
            pin: "No pin: flavours change by the chips and a swipe on the can.",
            load: "Cans at 600px, ≤ 60 KB; ingredients optional on phones.",
            controls: "Flavour chips with the name written (not just a colour dot), a swipe left/right on the stage, Add to cart 48px.",
        },
        reduced: "The cans side by side (a row of 3–5) with each name and contents under it; chips still switch the highlighted one instantly.",
        a11y: "Flavour chips are buttons with aria-pressed; the current flavour's name and contents are real text; the colour change never carries information alone.",
        donts: ["Never a flavour the brand doesn't sell.", "Check the text contrast on every background colour, not just the first.", "No fake '0 sugar' badges the label doesn't say."],
        wireframe: `┌────────────────────────────────────────────┐
│ ███ MANGO CHILLI ███      ▯ can turns ↻     │
│  mango · chilli · lime   ⬭  ⬭                │
│  [● Mango] [○ Lychee] [○ Lemon]  [Add Rs 220]│
└──────── pinned 3 screens, colour changes ────┘`,
        bestFor: ["coffee-cafe", "restaurant", "beauty-skincare", "kids-toys"],
        briefs: "Soft drinks, cold brew and energy cans, kombucha and juice bottles, flavoured milk, ice cream tubs, lip balms or body washes that come in scents: 3–5 real flavours of one product.",
        personality: ["playful", "bold", "gen-z", "fun", "energetic", "colourful"],
        avoidWhen: "One flavour only, a calm or premium-quiet brand, or flavours whose label colours clash too hard to sit on one page.",
        studiedFrom: "Drink-can and juice landing pages on Dribbble (a centred can with its flavour set huge behind, colour fields per flavour, ingredients flying around); can-slider stories in premium prompt galleries.",
    },
    {
        id: "orbit-callouts",
        family: "turn",
        name: "Slow tilt with callouts",
        summary: "The product sits large and still in the centre; the scroll tilts it a few degrees and moves the light across it while callouts appear one by one on thin lines pointing at real details (the clasp, the dial, the nozzle).",
        objects: ["wearable", "beauty", "gadget", "shoe"],
        engine: "css-scroll",
        pins: true,
        screens: 2,
        level: "subtle",
        gentle: "No pin and no tilt: the callouts draw in one after another as the section enters, the product stays still.",
        chapters: "3–4 details, each a short name and a fact ('Sapphire crystal, 2 mm'), then price and Book a viewing or Add to bag.",
        stage: ".story-pin > [backdrop with a soft radial light (a gradient whose position follows --p), the product cut-out, an SVG with leader lines and dots, callout labels in real text] + CTA.",
        build: "The product gets rotate(calc((var(--p) - .5) * 8deg)) and a scale from 1 to 1.06; the light gradient's x moves with --p; callouts are positioned in % of the product box so they stay on their detail, and each fades in and draws its line at its chapter.",
        perf: "One product cut-out ≤ 1600px, ≤ 180 KB; the light is a CSS gradient, no image.",
        assets: ["One high-resolution cut-out of the real product, front or 3/4: 1600px WebP with alpha", "Optionally a macro crop for each callout (for the phone, where callouts become a list with thumbnails)"],
        prompts: [
            { asset: "product.png", tool: "Image: Nano Banana, Flux or Midjourney", size: "2048 × 2048", prompt: "A [steel automatic watch with a green dial and a brushed bracelet] lying slightly angled, three-quarter view, on a seamless [deep charcoal #1E1E1C] background, one soft key light from the top left making a long highlight on the case, 100mm macro product photo, every detail sharp, no text, no reflections of people, no logo other than [the client's]." },
            { asset: "detail-01.png …", tool: "Image: same, or crops of the real product photo", size: "800 × 800", prompt: "Extreme macro of the [crown and case edge of the same steel watch], same dark background and light, 100mm macro, shallow depth of field, no text." },
        ],
        noAi: "One good photo of the real product on a plain background is enough; callouts are text and lines. With no photo at all, use a line drawing of the product with the same callouts.",
        mobile: {
            layout: "inline-stack",
            order: ["Head", "The product (square)", "Callouts as a numbered list with a small macro crop each", "Price and CTA"],
            pin: "No pin on phones.",
            load: "Product at 900px, ≤ 90 KB; crops at 300px.",
            controls: "Numbered dots on the image are 44px buttons that scroll to their line in the list.",
        },
        reduced: "The product with all callouts shown at once.",
        a11y: "Callouts are a real list; dots on the image are buttons labelled with the detail's name; lines are aria-hidden.",
        donts: ["No callout without a real fact.", "Never more than 4 callouts; the product must stay the biggest thing.", "Don't spin it: a few degrees is the whole point."],
        wireframe: `┌────────────────────────────────────────────┐
│  Sapphire crystal ─────●  ◯ watch            │
│                          ╲                   │
│                  crown ●──── 3.5 mm          │
│                        [Book a viewing]      │
└──────────── pinned 2 screens ───────────────┘`,
        bestFor: ["jewelry", "beauty-skincare", "fashion-ecommerce", "furniture-home"],
        briefs: "Watches, jewellery, perfume and skincare bottles, handbags, glasses, a designer chair: a premium object with three or four details worth naming.",
        personality: ["luxurious", "calm", "premium", "timeless", "elegant", "minimal"],
        avoidWhen: "The product has no visible details worth naming, or the brand sells many items with no hero.",
        studiedFrom: "Watch, headphone and skincare landing pages on Dribbble (a dark stage, one product, thin callout lines with a spec each).",
    },
    // ---------------------------------------------------------------- recolour
    {
        id: "colourway-sync",
        family: "recolour",
        name: "Colourway that recolours the stage",
        summary: "The product and the whole section change colour together: pick (or scroll to) a smoothie flavour, a sneaker colourway or a lipstick shade, and the product photo, the background, the headline colour and the ingredients all switch to that colourway.",
        objects: ["drink", "shoe", "beauty", "wearable", "food"],
        engine: "image-swap",
        pins: false,
        screens: 0,
        level: "subtle",
        gentle: "The same with a 250ms crossfade instead of the slide, and no scroll stepping: swatches only.",
        chapters: "One per real colourway (3–6): its name ('Berry Burst', 'Sand / Gum', 'Rose 04'), one line about it, and price; the swatch row stays visible.",
        stage: "section > [background colour (--bg-c, per colourway), the giant colourway name behind, one product image per colourway stacked (only the current is visible), 2–3 accent cut-outs, a swatch row of buttons] + name, line, price, Add to bag.",
        build: "Each colourway is a data object (name, bg, ink, image). Swatch buttons set data-colour on the section; CSS maps it to --bg-c/--ink and shows its image (opacity + a 30px slide). Optionally a short pin where every 60svh of scroll moves to the next colourway (same handler), but the buttons always work. Colour transitions on background-color 400ms.",
        perf: "One product image per colourway ≤ 1400px, ≤ 140 KB; load the current one eagerly and the others on first swatch hover/focus or when the section is near.",
        assets: ["The product in each real colourway, same angle, same light, cut out: 1400px WebP with alpha", "The colour pair per colourway (background and ink), checked for 4.5:1 text contrast"],
        prompts: [
            { asset: "product-[colourway].png", tool: "Image: Nano Banana (recolour one master shot, keep shape) or the client's packshots", size: "1600 × 1600", prompt: "The same [running sneaker] in the [Sand / Gum] colourway: [sand suede upper, off-white midsole, gum outsole], side profile facing right, floating slightly tilted 8°, on a seamless pure white background, soft key light from the top left, 85mm product photo, identical shape and angle to the reference, no text, no logo." },
            { asset: "accent-[colourway].png", tool: "Image: same", size: "800 × 800", prompt: "A loose splash of [blackberries and a sprig of mint], floating, on a seamless pure white background, soft key light from the top left, 85mm, realistic, no text." },
        ],
        noAi: "Real packshots per colourway are the honest version; for a drink, a glass shape drawn in CSS whose fill colour is the colourway works well and weighs nothing.",
        mobile: {
            layout: "tap-steps",
            order: ["Product on its colour (square)", "Colourway name", "Swatch row (44px, names under)", "Price and Add to bag"],
            pin: "No pin.",
            load: "Current colourway at 800px; others on tap.",
            controls: "A row of swatch buttons with the name written under each (scrolls inside itself if more than 5), swipe on the product to go to the next.",
        },
        reduced: "Instant switches with no slide; all colourways reachable from the swatches.",
        a11y: "Swatches are buttons in a radiogroup-like set with aria-pressed and the colourway name as their text (visually small, never colour only); the product image alt names the colourway.",
        donts: ["Never a colourway that isn't sold.", "Don't let the background colour drop body text below 4.5:1.", "No hue-rotate filter faking colourways from one photo for a real store."],
        wireframe: `┌────────────────────────────────────────────┐
│  BERRY BURST  (whole section is berry)      │
│        ╭───╮                                 │
│        │ ▓ │ smoothie       Rs 690  [Add]    │
│  (●)(○)(○)(○)  berry · mango · kiwi · cacao  │
└─────────────── no pin ──────────────────────┘`,
        bestFor: ["coffee-cafe", "beauty-skincare", "fashion-ecommerce", "kids-toys"],
        briefs: "Smoothie and juice bars, sneaker drops with colourways, lipstick and nail shades, phone cases, water bottles, tote bags: one product, several real colours.",
        personality: ["playful", "bold", "colourful", "fun", "gen-z", "modern"],
        avoidWhen: "One colour only, a store with hundreds of SKUs, or a quiet luxury brand where the whole page changing colour feels loud.",
        studiedFrom: "Smoothie, juice and sneaker pages on Dribbble (the whole stage taking the product's colour, a swatch row under the product); colourway-selector stories in premium prompt galleries.",
    },
    {
        id: "configurator-steps",
        family: "recolour",
        name: "Configurator in steps",
        summary: "The car (or bike, sofa, kitchen) stays large in the centre while the visitor steps through Colour, Wheels, Interior and Summary; each choice swaps the image and updates a running price, and the summary ends with Book a test drive.",
        objects: ["vehicle", "furniture", "gadget"],
        engine: "tap-steps",
        pins: false,
        screens: 0,
        level: "subtle",
        gentle: "Already gentle: crossfades only, nothing tied to scroll.",
        chapters: "Steps: Colour (3–6 real paints with names and their price difference), Wheels (2–3), Interior (2–3), Summary (the build, the total, the monthly figure if the dealer gives one, and the next step).",
        stage: "section > [step tabs (buttons), the stage image (one per combination that matters, or layered: body colour + wheels as separate cut-outs), a view switch (side, front, interior) if the client has those angles, option buttons with names and prices, a sticky summary bar with the total] + Book a test drive.",
        build: "State in a small object; each option is a button with aria-pressed. Images are layered where possible (body per colour, wheels as their own cut-out on top, aligned in the same frame) so 6 colours × 3 wheels need 9 images, not 18. Swaps crossfade 300ms; the total animates its digits. The URL keeps the build (?c=blue&w=19) so it can be shared. No scroll driving at all.",
        perf: "Body images 1600px WebP ≤ 160 KB; wheel cut-outs ≤ 60 KB; load the current combination, prefetch the hovered option.",
        assets: ["The real model in each real paint, same angle (side profile is easiest to layer): 1600 × 900 WebP", "Each wheel option as a cut-out aligned to the same frame", "An interior shot per trim (optional)", "The real price list from the dealer"],
        prompts: [
            { asset: "body-[paint].png", tool: "Image: Nano Banana or Flux (edit from the dealer's official side photo), or the manufacturer's media kit", size: "1920 × 1080", prompt: "Side profile of a [2025 compact electric SUV] in [Glacier Blue metallic], facing left, perfectly level, on a seamless light grey studio floor with a soft reflection, even softbox lighting, 50mm at wheel height, no people, no text, no number plate, identical framing to the reference image." },
            { asset: "wheel-[option].png", tool: "Image: same (crop the wheel area)", size: "600 × 600", prompt: "Just the [19-inch two-tone aero alloy wheel with tyre], side-on, matching the framing of the reference car, on a seamless pure white background, even softbox light, no text." },
        ],
        noAi: "Use the manufacturer's official media images (dealers are usually allowed to) or the dealer's own photos of each stock car; for a demo, an SVG side silhouette with the body fill as a CSS variable shows the idea honestly.",
        mobile: {
            layout: "tap-steps",
            order: ["Model name and total", "Stage (16:10)", "Step tabs (Colour · Wheels · Interior · Summary)", "Options as a 2-column grid of 48px buttons with names and prices", "Sticky bar: total + Book a test drive"],
            pin: "No pin; the summary bar sticks to the bottom of the section only.",
            load: "Body images at 900px; wheels at 300px.",
            controls: "Tabs as a segmented row, options as buttons, Back/Next between steps, Book button 52px.",
        },
        reduced: "The same steps and buttons, with instant swaps instead of crossfades; the price updates without counting up.",
        a11y: "Steps are tabs (role=tablist) or a list of buttons; options have aria-pressed and their price in text; the total is in an aria-live=polite region; colour names are written.",
        donts: ["Never prices the dealer hasn't given: show 'Ask for price' instead.", "Don't fake paint colours with a hue-rotate filter on one photo.", "No scroll-driven configurator: choices are always buttons."],
        wireframe: `┌────────────────────────────────────────────┐
│ Colour · Wheels · Interior · Summary        │
│        ╭──────────────╮      Glacier Blue   │
│   ───(◎)──────────(◎)───     + Rs 0         │
│ (●)(○)(○)(○)              Total Rs 9.2m     │
│                          [Book a test drive]│
└─────────────── no pin ──────────────────────┘`,
        bestFor: ["automotive", "furniture-home"],
        briefs: "New car and bike launches, EV dealers with a few models, made-to-order sofas and kitchens, custom bikes, phone or laptop configurations with real price differences.",
        personality: ["precise", "premium", "confident", "modern", "technical"],
        avoidWhen: "Used-car stock (each car is fixed: use a listing), a dealer with no price list, or when the client has photos of only one colour.",
        studiedFrom: "Car, motorbike and bike configurators on Dribbble (side profile, paint swatches with names, a running price, a summary step), and premium car-showroom prompt patterns.",
    },
    // ---------------------------------------------------------------- film
    {
        id: "video-scrub",
        family: "film",
        name: "Product film scrubbed by scroll",
        summary: "A short product film (a pour, a dish being plated, a bottle opening, a car driving into frame) plays forward and back with the scroll on a canvas, with three chapter lines appearing over it as real text.",
        objects: ["drink", "food", "vehicle", "beauty", "gadget"],
        engine: "canvas-frames",
        pins: true,
        screens: 3,
        level: "cinematic",
        gentle: "No scrubbing: the film plays once, muted, inline, when the section is in view (with a pause button), and the chapter lines sit under it.",
        chapters: "3 short lines over the film at the moments they describe ('Single origin, Guji', 'Brewed cold for 18 hours', 'Rs 650, in store and online').",
        stage: ".story-pin > [canvas full-bleed (object-fit cover via drawImage maths), a scrim gradient for text, the chapter lines (real text, bottom left), a thin progress bar] + CTA after the last line.",
        build: "Never scrub a <video> element's currentTime on scroll (it stutters and phones refuse to seek smoothly): slice the clip into frames and draw them on a canvas with the shared frame loader. Chapter lines toggle at p thresholds. Draw only when the index changes.",
        perf: "72 frames at ≤ 1440px WebP q70 (≈ 4 MB) on desktop, 36 × 720px (≈ 1 MB) on phones; poster = frame 1 at the same size; start loading when a screen away; nothing autoplay.",
        assets: ["A 5–8 s clip with one continuous move, locked-off camera, plain or real background, no cuts and no text, sliced into 72 + 36 WebP frames", "Frame 1 as the poster"],
        prompts: [
            { asset: "film.mp4 → frames/f_001…072.webp", tool: "Video: Veo, Kling, Runway or Luma (image-to-video from the still)", size: "6 s, 1080p, 16:9, 24 fps", prompt: "Slow continuous shot: [cold brew coffee] is poured from a [glass carafe] into a [tall glass with large clear ice], the liquid swirls and settles, locked-off camera, 85mm, [warm wood counter, soft window light from the left], shallow depth of field, real physics, no hands entering frame, no cuts, no text, no logo animation." },
            { asset: "start.png", tool: "Image: Nano Banana, Flux or Midjourney", size: "1920 × 1080", prompt: "A [tall glass with large clear ice] next to a [glass carafe of cold brew] on a [warm wood counter], soft window light from the left, 85mm, shallow depth of field, empty glass, appetising, photographic, no text." },
        ],
        slice: "6 s film → 72 frames: `ffmpeg -i film.mp4 -vf \"fps=12,scale=1440:-2\" -c:v libwebp -quality 70 frames/f_%03d.webp`; phones `-vf \"fps=6,scale=720:-2\"` (36 frames) into frames-m/. Use `-ss 0.4` to skip any model warm-up frames at the start.",
        noAi: "Film the real pour on a phone on a tripod (60 fps, locked focus and exposure) and slice it the same way; or skip the film and use 3 real photos crossfading with the chapters.",
        mobile: {
            layout: "frames-lite",
            order: ["Stage (16:10 or 4:5 crop)", "Chapter line under the stage", "CTA"],
            pin: "About 1.5 screens with 36 frames.",
            load: "36 × 720px frames, ≈ 1 MB, fetched a screen away; on Save-Data, only the poster and the three lines.",
            controls: "None; the scroll scrubs. A static poster replaces it when Save-Data is on.",
        },
        reduced: "The poster (best frame) with the three lines as a list; no scrubbing, no autoplay.",
        a11y: "The canvas is aria-hidden; a visually hidden description of the film sits in the section; chapter lines are real text with 4.5:1 contrast on the scrim.",
        donts: ["Don't seek a <video> on scroll.", "Never more than 8 s of film or 120 frames.", "No text, prices or logos baked into the frames."],
        wireframe: `┌────────────────────────────────────────────┐
│ ▓▓▓▓▓ canvas: the pour, frame 40/72 ▓▓▓▓▓▓▓▓ │
│ ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓ │
│ Brewed cold for 18 hours.        ━━━━━─────  │
└──────────── pinned 3 screens ───────────────┘`,
        bestFor: ["coffee-cafe", "restaurant", "automotive", "beauty-skincare", "hotel-travel"],
        briefs: "Coffee and drinks brands (a pour), restaurants with a signature plate (plating), perfume (a spritz), cars (driving into frame), gadgets (a lid opening): one beautiful continuous move.",
        personality: ["cinematic", "immersive", "premium", "moody", "dramatic"],
        avoidWhen: "No real footage or budget for a clean clip, a calm brief, or a page that already carries a video hero.",
        studiedFrom: "Product launch pages that scrub a film with the scroll; cold-brew, perfume and car pages on Dribbble built around one continuous product shot.",
    },
    {
        id: "pour-fill",
        family: "film",
        name: "Fill the bottle",
        summary: "A clear bottle, glass or cup is drawn in SVG over a real photo or on its own; as the visitor scrolls, the liquid rises inside it with a soft wave on top while the chapter text says what goes in, and it ends full with the size and price.",
        objects: ["drink", "beauty"],
        engine: "svg-path",
        pins: true,
        screens: 2,
        level: "subtle",
        gentle: "No pin: the fill rises once from 20% to 85% as the section passes (one view() timeline), the wave still.",
        chapters: "3 chapters with real measures ('30 ml of oud oil', 'aged 6 months', '100 ml · Rs 14,500'; or 'double shot', 'oat milk', 'cinnamon').",
        stage: ".story-pin > [backdrop, the vessel as an SVG (outline + a clipPath of its inside), the liquid as a rect inside the clip whose y follows --p, a wave path on top that slides sideways, bubbles or flecks (small circles)] + chapter text + price.",
        build: "The liquid rect's transform is translateY(calc((1 - var(--p)) * 100%)) inside the vessel's clipPath; the wave path loops with a CSS animation only while in view; the liquid colour can change per chapter (layered coffee) with a gradient. Pure SVG + CSS, no images required.",
        perf: "A few KB of SVG; one optional backdrop photo ≤ 200 KB; the wave animation is paused off screen (animation-play-state via the observer).",
        assets: ["The vessel's outline as SVG (traced from the real bottle or cup photo)", "Optionally the real bottle photo behind, with the SVG liquid aligned to its glass", "The liquid colours from the real product"],
        prompts: [
            { asset: "bottle-empty.png (optional photo layer)", tool: "Image: Nano Banana or Flux", size: "1200 × 1800, 2:3", prompt: "An empty [square clear glass perfume bottle with a heavy base and a matte black cap], front view, perfectly upright, on a seamless [warm sand #E8DCCB] background, soft key light from the top left, clean glass with soft refractions, 85mm product photo, no liquid, no text, no logo." },
            { asset: "mist.mp4 (optional ambient loop behind)", tool: "Video: Kling, Veo or Runway", size: "5 s loop, 1080p, 2:3", prompt: "Soft [amber] smoke drifting slowly upward on a [warm sand] background, very slow, seamless loop, no objects, no text, locked-off camera." },
        ],
        noAi: "Trace the client's bottle or cup photo into an SVG outline (or draw a simple one) and let the SVG liquid do the work; nothing generated needed.",
        mobile: {
            layout: "short-pin",
            order: ["Vessel (55svh)", "Chapter text", "Size and price", "Add to bag"],
            pin: "About 1.5 screens.",
            load: "SVG only (a few KB); the optional photo at 800px.",
            controls: "None; size options as 44px buttons after the fill.",
        },
        reduced: "The vessel full, still, with the chapters listed.",
        a11y: "The SVG is aria-hidden; chapters and price are real text.",
        donts: ["Don't fill to a level the product isn't sold at.", "No neon liquid for a brand with a natural colour.", "Never loop the wave when it's off screen."],
        wireframe: `┌────────────────────────────────────────────┐
│   30 ml of oud oil         ┌──┐             │
│   aged 6 months            │  │             │
│                            │≈≈│ ← rising     │
│   100 ml · Rs 14,500       │▓▓│             │
└──────────── pinned 2 screens ───────────────┘`,
        bestFor: ["beauty-skincare", "coffee-cafe", "restaurant"],
        briefs: "Perfume and attar houses, oils and serums, coffee (a layered latte), juices and kombucha, cocktails and mocktails: a liquid in a vessel the brand is known for.",
        personality: ["calm", "premium", "luxurious", "crafted", "elegant"],
        avoidWhen: "The product isn't a liquid, or the brand wants spectacle (use the film).",
        studiedFrom: "Perfume, coffee and juice landing pages on Dribbble (a single vessel, the liquid level and colour as the story); liquid-fill scroll effects.",
    },
    // ---------------------------------------------------------------- reveal
    {
        id: "mist-reveal",
        family: "reveal",
        name: "Out of the mist",
        summary: "The product starts hidden in soft smoke or mist (blurred, low contrast); the scroll clears it layer by layer until the bottle or object stands sharp and lit, with the notes or ingredients named as each layer clears.",
        objects: ["beauty", "drink", "wearable"],
        engine: "css-scroll",
        pins: true,
        screens: 2,
        level: "expressive",
        gentle: "No pin: one mist layer fades off the product as the section enters (opacity only).",
        chapters: "3 notes or qualities ('Top: bergamot', 'Heart: rose of Taif', 'Base: oud and amber'), then the name, size and price.",
        stage: ".story-pin > [dark backdrop, the product cut-out, 2–3 mist layers (PNG with alpha or an SVG feTurbulence) on top, each drifting sideways and fading, a light sweep] + notes + CTA.",
        build: "Mist layers translate sideways at different speeds and fade with --p (opacity: 1 - p × 1.4 for the first, offset for the next); the product's own brightness rises via an overlay's opacity (not a filter on the big image). Blur only on the small mist layers, never animated on the product.",
        perf: "Product ≤ 1600px ≤ 160 KB; 2–3 mist PNGs ≤ 1200px ≤ 80 KB each (or one inline SVG filter on a small element); no canvas.",
        assets: ["Product cut-out lit from one side on a dark background", "2–3 mist or smoke layers with alpha"],
        prompts: [
            { asset: "product.png", tool: "Image: Nano Banana, Flux or Midjourney", size: "1600 × 2000, 4:5", prompt: "A [tall faceted amber glass attar bottle with a gold cap], front view, upright, on a seamless [near-black #141210] background, one soft key light from the left making a vertical highlight, the liquid glowing amber, 85mm product photo, no smoke, no text." },
            { asset: "mist-01.png … mist-03.png", tool: "Image: Flux or Midjourney (then remove the black background as alpha / use screen blend)", size: "1600 × 1000", prompt: "Wisps of soft white smoke drifting horizontally on a pure black background, delicate, photographic, high detail, no objects, no text." },
        ],
        noAi: "Real smoke photos are easy to shoot (incense on black card) and blend with mix-blend-mode: screen; with nothing, an SVG feTurbulence + feDisplacementMap mist on a small layer does the job.",
        mobile: {
            layout: "short-pin",
            order: ["Product in mist (60svh)", "The note that just cleared", "Name, size, price", "Add to bag"],
            pin: "About 1.5 screens; 2 mist layers.",
            load: "Product at 900px; mist at 700px.",
            controls: "None.",
        },
        reduced: "The product sharp and lit with the notes listed; no mist.",
        a11y: "Mist and product art are aria-hidden; notes are real text; text over the dark stage keeps 4.5:1.",
        donts: ["Don't hide the product for longer than one screen.", "No animated blur filter on the full-size product.", "Never notes the perfumer didn't write."],
        wireframe: `┌────────────────────────────────────────────┐
│ ░░░░ mist ░░░░        Heart: rose of Taif    │
│ ░░░ ▯ bottle ░░░                             │
│ ░░░░░░░░░░░░░░        [Add · Rs 9,800]       │
└──────────── pinned 2 screens ───────────────┘`,
        bestFor: ["beauty-skincare", "jewelry"],
        briefs: "Perfume, attar and oud houses, candles and incense, premium spirits-free drinks, skincare with a hero bottle, jewellery launches.",
        personality: ["moody", "luxurious", "cinematic", "mysterious", "elegant", "dramatic"],
        avoidWhen: "A bright, playful brand, a product that needs to be seen at once (a sale), or a clinic or pharmacy where mystery reads as hiding something.",
        studiedFrom: "Perfume and cosmetics landing pages on Dribbble (dark stages, smoke and liquid around a single bottle) and perfume-studio prompt patterns.",
    },
    {
        id: "unbox-lift",
        family: "reveal",
        name: "Unbox it",
        summary: "The closed box sits on the stage; scrolling lifts the lid away, the product rises out of the box and what's inside (charger, card, pouch) fans out around it with names, so the visitor knows exactly what arrives.",
        objects: ["gadget", "beauty", "wearable", "food"],
        engine: "css-scroll",
        pins: true,
        screens: 3,
        level: "expressive",
        gentle: "No pin: the open box with its contents laid out (a knolling still), each item labelled.",
        chapters: "3–5 chapters: the box (the gift moment), the product, then each thing inside ('USB-C cable, 1 m', 'Linen pouch', 'Handwritten card'), then price and delivery time.",
        stage: ".story-pin > [backdrop, box base, the product, the contents cut-outs, the lid on top (all aligned from one top-down or 3/4 shot)] + list of contents + CTA.",
        build: "Lid: translateY up and rotate 12° over the first third of --p, then fades; product: rises from inside the box (clip-path on the box's opening keeps it hidden until it clears the rim); contents: translate from the box centre to their places in a fan with a stagger per --i. Transform and opacity only.",
        perf: "4–7 cut-outs ≤ 1200px ≤ 100 KB each; all from one shoot.",
        assets: ["The real box, open and closed, the lid separately, cut out", "The product and each item in the box, from the same angle"],
        prompts: [
            { asset: "box-base.png, box-lid.png", tool: "Image: Nano Banana or Flux (edit from the real packaging photo)", size: "1600 × 1200", prompt: "A [matte kraft rigid gift box with a black logo stamp], open, three-quarter view from 35° above, the lid lying separately, on a seamless [off-white #F3EFE8] background, soft key light from the top left, 50mm product photo, clean, no tissue paper, no text other than the stamp." },
            { asset: "item-[name].png", tool: "Image: same settings", size: "1000 × 1000", prompt: "A single [coiled braided USB-C cable in sand colour], three-quarter view from 35° above, on a seamless [off-white #F3EFE8] background, soft key light from the top left, 50mm, no text." },
        ],
        noAi: "A knolling photo of the real box contents (top-down, everything laid flat) is easy to shoot on a table and makes a great still version; animate the cut-outs from it.",
        mobile: {
            layout: "short-pin",
            order: ["Box (55svh)", "What's inside as a list with small thumbnails", "Price and delivery", "Add to cart"],
            pin: "About 2 screens; contents shown as a list under the stage rather than fanned out.",
            load: "Cut-outs at 700px.",
            controls: "None beyond Add to cart.",
        },
        reduced: "The knolling still of the open box and contents with the list.",
        a11y: "Contents are a real list ('In the box'), the art is aria-hidden, the price and delivery are text.",
        donts: ["Never show an item that isn't in the box.", "Don't make the unboxing longer than the product's story.", "No confetti."],
        wireframe: `┌────────────────────────────────────────────┐
│        ╱lid╲  ↑                              │
│     cable ◌  ▯ product  ◌ pouch              │
│        ╰── box ──╯     In the box: 4 things  │
└──────────── pinned 3 screens ───────────────┘`,
        bestFor: ["beauty-skincare", "jewelry", "kids-toys", "fashion-ecommerce"],
        briefs: "D2C gadgets and accessories, skincare sets, gift boxes, subscription boxes, jewellery in a case, toys: where the box and what's in it are part of the purchase.",
        personality: ["playful", "warm", "crafted", "premium", "friendly"],
        avoidWhen: "Plain or no packaging, food that isn't boxed, or services.",
        studiedFrom: "D2C and gift-box landing pages on Dribbble (lids floating above boxes, contents fanned with labels, knolling layouts).",
    },
    {
        id: "macro-zoom",
        family: "reveal",
        name: "Push into the material",
        summary: "The product starts whole; scrolling pushes the camera into one detail (the weave of the fabric, the crumb of the bread, the grain of the leather, the dial's finish) until it fills the screen, with a line about how it's made at each depth.",
        objects: ["wearable", "food", "furniture", "shoe", "beauty"],
        engine: "image-swap",
        pins: true,
        screens: 2,
        level: "expressive",
        gentle: "No pin: a still of the product beside a circular 'loupe' crop of the detail that grows slightly as the section passes.",
        chapters: "3 depths: the product (name and price), the detail ('hand-stitched, 8 stitches per inch'), the material itself ('vegetable-tanned in Kasur').",
        stage: ".story-pin > [the whole-product photo, the detail photo (a real macro of the same spot) on top with clip-path circle that grows from the detail's position, a fine grain overlay] + the three lines.",
        build: "Stage 1: the product photo scales 1→2.2 with transform-origin at the detail; stage 2: a real macro photo fades in through a growing clip-path: circle() at the same origin so the camera seems to keep going; stage 3: the macro scales a little more. Zooming a single photo past 2× looks soft: always switch to a real macro.",
        perf: "Product ≤ 1800px ≤ 200 KB; macro ≤ 1800px ≤ 200 KB; both decoded before the pin.",
        assets: ["The product photo with the detail in a known position", "A real macro of that same detail, matching light and colour"],
        prompts: [
            { asset: "product.png", tool: "Image: Nano Banana, Flux or Midjourney (or the real photo)", size: "2000 × 1250", prompt: "A [tan full-grain leather weekender bag with brass buckles], three-quarter view, on a seamless [warm stone #DDD5C8] background, soft key light from the top left, 50mm product photo, rich texture, no text, no logo." },
            { asset: "macro.png", tool: "Image: same", size: "2000 × 1250", prompt: "Extreme macro of the [saddle-stitched seam and the grain of tan full-grain leather], same warm light from the top left, 100mm macro, shallow depth of field, every pore and thread visible, no text." },
        ],
        noAi: "A phone with a clip-on macro lens shoots the detail; the product photo is the client's own. This recipe is honest with real photos only, as it is about the real material.",
        mobile: {
            layout: "short-pin",
            order: ["Stage (60svh) zooming", "The line for the current depth", "Price and CTA"],
            pin: "About 1.5 screens.",
            load: "Both photos at 1000px, ≤ 120 KB.",
            controls: "None.",
        },
        reduced: "The product and the macro side by side (stacked on phones) with the three lines.",
        a11y: "Both photos have alt text in the reduced version; in the pinned version they are aria-hidden and the lines are real text.",
        donts: ["Never zoom a photo past 2× without switching to a real macro.", "Don't use a generated macro for a real material claim (leather, linen, gold).", "One detail only."],
        wireframe: `┌────────────────────────────────────────────┐
│  ▭ bag  →  ( ◎ stitch )  →  ░ leather ░░░░░ │
│  Hand-stitched, 8 stitches per inch.        │
└──────────── pinned 2 screens ───────────────┘`,
        bestFor: ["fashion-ecommerce", "furniture-home", "jewelry", "coffee-cafe", "restaurant"],
        briefs: "Leather goods, textiles and handloom, sourdough and pastry (the crumb), watches (the dial finish), furniture (the joinery), coffee (the bean): craft brands where the material is the argument.",
        personality: ["crafted", "editorial", "calm", "premium", "timeless", "earthy"],
        avoidWhen: "Mass-produced items where the macro shows nothing special, or no real macro photo can be taken.",
        studiedFrom: "Craft and material-led pages on Dribbble (macro crops beside the product, loupe circles), editorial product films that push into a texture.",
    },
    // ---------------------------------------------------------------- tour
    {
        id: "room-walkthrough",
        family: "tour",
        name: "Walk through the doors",
        summary: "The villa or hotel is walked room by room: each room's photo sits inside the doorway of the last, and scrolling pushes through the door into the next room (entrance, living, kitchen, bedroom, terrace), with the room's name and size beside it.",
        objects: ["space"],
        engine: "image-swap",
        pins: true,
        screens: 4,
        level: "expressive",
        gentle: "No pin: the rooms as a row of large photos with their names, each opening slightly (clip-path) as it enters.",
        chapters: "4–5 rooms with real facts ('Living room · 42 m² · double height', 'Terrace · faces the Margalla Hills'), then Book a viewing.",
        stage: ".story-pin > [room photos stacked, each with a 'door' window (clip-path inset or an SVG door shape) through which the next room shows; the current room scales up as the scroll pushes through its door; room name and facts as real text; a small floor-plan marker optional] + Book a viewing.",
        build: "For room k, local progress t: its photo scales from 1 to ~2.4 with transform-origin at its door; at t > 0.55 the next room, which was visible only through the door (clip-path matching the door), expands its clip to the full stage; then the next door appears. Two photos per transition, scale and clip-path only.",
        perf: "4–5 room photos ≤ 1920px ≤ 220 KB each; load the current and the next only; sizes attribute for phones.",
        assets: ["One photo per room, shot from the doorway of the previous room, all in the same light (same time of day)", "The door's position in each photo (for the clip)"],
        prompts: [
            { asset: "room-01-entrance.jpg … room-05-terrace.jpg", tool: "Image: Flux or Midjourney for a concept only; for a real listing, the real photos", size: "2400 × 1350, 16:9", prompt: "Architectural interior photograph of [the living room of a modern Lahore villa with a double-height ceiling, travertine floor, walnut joinery], seen from the entrance hall doorway, the open doorway to [the kitchen] visible in the centre of the far wall, late-afternoon soft daylight, 24mm, vertical lines straight, calm and uncluttered, no people, no text." },
            { asset: "walk.mp4 (optional, for a frame-sequence version)", tool: "Video: Veo, Kling or Runway (only for unbuilt projects, labelled as a visualisation)", size: "8 s, 1080p", prompt: "Slow steady forward dolly from the entrance hall into [the living room of a modern villa], camera at eye height, no turns, late-afternoon daylight, no people, no cuts, architectural visualisation, no text." },
        ],
        noAi: "The real photos are required for a listing: shoot each room from the doorway of the previous one, phone on a tripod at 1.5 m, wide lens, all lights on, same hour. For an off-plan project, the architect's renders, labelled as renders.",
        mobile: {
            layout: "swipe-row",
            order: ["Head", "Rooms as a contained swipe row of 4:5 photos with name and size under each", "Floor-plan link", "Book a viewing"],
            pin: "No pin on phones (a 4-screen walk is too long for a thumb).",
            load: "Each room at 800px, lazy except the first.",
            controls: "Swipe the row; 44px arrow buttons on larger phones; dots under it.",
        },
        reduced: "The rooms as a plain grid of photos with names and sizes.",
        a11y: "Each room photo has alt text naming the room and what it shows (in the swipe row and reduced version); room facts are real text; the stage in pinned mode is aria-hidden with the list of rooms readable.",
        donts: ["Never generated rooms presented as a real listing: label renders as renders.", "Don't walk through more than 5 rooms.", "No fisheye lenses; keep verticals straight."],
        wireframe: `┌────────────────────────────────────────────┐
│ ▓▓▓▓▓ living room ▓▓▓▓▓    Living · 42 m²   │
│ ▓▓▓▓▓  ┌─door─┐   ▓▓▓▓▓    double height     │
│ ▓▓▓▓▓  │kitchen│  ▓▓▓▓▓    02 / 05           │
│ ▓▓▓▓▓  └──────┘   ▓▓▓▓▓    [Book a viewing]  │
└──────────── pinned 4 screens ───────────────┘`,
        bestFor: ["real-estate", "hotel-travel", "architecture-studio"],
        briefs: "A single villa, penthouse or farmhouse for sale or rent, a boutique hotel or guest house, a cabin retreat, a show home of a housing project, an interior designer's finished project.",
        personality: ["calm", "luxurious", "immersive", "spacious", "cinematic", "editorial"],
        avoidWhen: "An agency with many listings (use the listing cards in the work catalog), plots with no building, or rooms the client can't photograph.",
        studiedFrom: "Villa, cabin and hotel pages on Dribbble (large room photos with names and sizes, doors framing the next space) and villa- and cabin-tour prompt patterns.",
    },
    {
        id: "plan-and-rooms",
        family: "tour",
        name: "Floor plan beside the rooms",
        summary: "A floor plan stays pinned on one side while the rooms scroll past on the other; a dot walks through the plan and the current room lights up on it, so the visitor always knows where in the house they are.",
        objects: ["space"],
        engine: "svg-path",
        pins: true,
        screens: 3,
        level: "subtle",
        gentle: "The plan sticks (position: sticky) but nothing animates except the current room's fill changing as its photo passes.",
        chapters: "One per room (4–6): its photo, name, size and one fact, in the scrolling column.",
        stage: "section > [left: sticky SVG floor plan with each room as a <path id>, a dot on an SVG path through the rooms; right: the rooms as a normal column of photos and text] + Download the full plan (PDF) + Book a viewing.",
        build: "Each room in the column is observed (IntersectionObserver, threshold .5); the current one sets data-room on the plan, which fills that room and moves the dot along the walk path (offset-path or getPointAtLength). Only the plan pins (sticky), the column scrolls normally, so there is no scroll-jacking at all.",
        perf: "The plan is one SVG (≤ 30 KB); room photos lazy-loaded ≤ 1600px ≤ 180 KB each.",
        assets: ["The real floor plan, redrawn as a clean SVG (rooms as separate paths with ids)", "One photo per room"],
        prompts: [
            { asset: "plan.svg", tool: "Vector: redraw the architect's plan in Figma or Illustrator (an image model can't draw an accurate plan)", size: "SVG, ~800 × 1000 viewBox", prompt: "Not a generation prompt: trace the architect's floor plan, one closed path per room named by id (living, kitchen, bed-1…), 1.5px strokes, room names as text in the SVG, a north arrow, the scale." },
            { asset: "room-[name].jpg", tool: "Image: real photos (renders only for off-plan, labelled)", size: "1800 × 1200, 3:2", prompt: "Architectural interior photograph of [the main bedroom, 18 m², with a window to the garden, linen bedding, oak floor], seen from the doorway, soft morning daylight, 24mm, straight verticals, no people, no text." },
        ],
        noAi: "This one is honest by design: the real plan as SVG and the real photos.",
        mobile: {
            layout: "inline-stack",
            order: ["Head", "Plan (small, 4:5) with the current room filled", "Rooms stacked, each with photo, name, size", "Plan PDF link", "Book a viewing"],
            pin: "The plan becomes a small sticky thumbnail (96px) in the corner while the rooms pass; tap it to open the full plan.",
            load: "Room photos at 800px.",
            controls: "Tap a room on the plan to scroll to it (44px hit areas); the plan thumbnail is a button.",
        },
        reduced: "Same layout; the room fills change instantly and the dot doesn't move.",
        a11y: "The plan has a <title> and each room path an aria-label; rooms in the plan are links to their entries in the column; the column is a normal list.",
        donts: ["Never a plan that isn't to scale or doesn't match the property.", "No pinned walk that hides the plan's numbers.", "Don't skip the plan PDF."],
        wireframe: `┌────────────────────────────────────────────┐
│ ┌──plan──────┐   ▓▓▓ main bedroom ▓▓▓        │
│ │ ▢ ▢ ■ ← you│   Main bedroom · 18 m²        │
│ │ ▢   ▢      │   ▓▓▓ kitchen ▓▓▓             │
│ └────────────┘   Kitchen · 14 m²             │
└─── plan sticks, rooms scroll ───────────────┘`,
        bestFor: ["real-estate", "hotel-travel", "architecture-studio"],
        briefs: "Apartments and villas for sale, housing project show units, serviced apartments, hotel suites with a layout worth showing, architects showing one house.",
        personality: ["precise", "calm", "trustworthy", "editorial", "modern", "minimal"],
        avoidWhen: "No floor plan, a plot or land sale, or a hotel with dozens of room types.",
        studiedFrom: "Residential project pages on Dribbble (a plan beside the apartment list, the current unit highlighted) and architecture studio case studies.",
    },
    {
        id: "day-to-dusk",
        family: "tour",
        name: "From day to dusk",
        summary: "The same view of the villa, hotel or rooftop is shown at noon, golden hour and dusk; the scroll moves the sun: the light warms, the windows light up, and the pool glows, while the text says what the evening is like there.",
        objects: ["space", "food"],
        engine: "image-swap",
        pins: true,
        screens: 2,
        level: "expressive",
        gentle: "No pin: one crossfade from day to dusk as the section passes.",
        chapters: "2–3 times of day with a real line each ('Breakfast on the terrace from 8', 'The pool lights at 7', 'Dinner under the walnut tree').",
        stage: ".story-pin > [the day photo, the golden-hour photo, the dusk photo stacked (same framing, same camera position), a warm overlay gradient, the chapter text] + Check dates.",
        build: "Photos crossfade with opacity tied to --p (0–0.5 day→golden, 0.5–1 golden→dusk); the photos must be pixel-aligned (same tripod position) or the crossfade ghosts. A slow 1.00→1.06 scale on the stack adds life.",
        perf: "3 photos ≤ 2000px ≤ 220 KB each; the day one is eager (it may be the LCP), the others load when a screen away.",
        assets: ["The same view at three times of day from a locked-off tripod (or one photo relit for a concept)"],
        prompts: [
            { asset: "view-day.jpg, view-golden.jpg, view-dusk.jpg", tool: "Image: Nano Banana or Flux edit (relight the client's real photo; keep geometry identical)", size: "2400 × 1350", prompt: "Relight this exact photo of [the hotel's pool terrace facing the mountains] to [dusk]: deep blue sky with the last orange at the horizon, warm interior lights on in every window, pool lights on, string lights on the terrace, keep every object, edge and the camera position exactly the same, photographic, no people added, no text." },
        ],
        noAi: "Shoot it: a phone on a tripod on the terrace, one photo at noon, one at golden hour, one at dusk, without moving it. The honest version is the real view.",
        mobile: {
            layout: "short-pin",
            order: ["Stage (4:5 crop)", "The line for this time of day", "Check dates"],
            pin: "About 1.5 screens.",
            load: "Photos at 1000px, ≤ 140 KB each.",
            controls: "Optional 44px 'Day · Dusk' toggle under the stage.",
        },
        reduced: "The dusk photo (usually the most inviting) with the lines listed; or a Day / Dusk toggle.",
        a11y: "The stage is aria-hidden in pinned mode; the reduced still has alt text describing the view at dusk; lines are real text.",
        donts: ["Never relight a listing photo to look better than it is: relit images are concepts, labelled.", "Don't crossfade photos from different tripod positions.", "No lens flares."],
        wireframe: `┌────────────────────────────────────────────┐
│ ▒▒▒▒▒ the terrace, sun moving ▒▒▒▒▒▒▒▒▒▒▒▒▒ │
│ ▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒ │
│ The pool lights at 7.       [Check dates]    │
└──────────── pinned 2 screens ───────────────┘`,
        bestFor: ["hotel-travel", "real-estate", "restaurant", "wedding"],
        briefs: "Boutique hotels and resorts, farmhouses and villas, rooftop restaurants and cafés, wedding venues and lawns: places whose evening sells them.",
        personality: ["calm", "warm", "cinematic", "romantic", "luxurious"],
        avoidWhen: "No view worth watching change, places that close at dusk, or a client who can't shoot the same frame three times.",
        studiedFrom: "Hotel, villa and rooftop pages on Dribbble (dusk hero photos, lit windows and pools) and day-to-night real-estate photography.",
    },
    // ---------------------------------------------------------------- chapters
    {
        id: "pinned-chapters",
        family: "chapters",
        name: "Pinned product, changing chapters",
        summary: "The product stays pinned on one side, large and still, while the chapters on the other side change one by one (big chapter number, a heading, two lines), and the product makes one small move per chapter (turns a little, steps closer, a detail lights up).",
        objects: ["food", "drink", "beauty", "shoe", "wearable", "gadget", "vehicle", "furniture"],
        engine: "css-scroll",
        pins: true,
        screens: 3,
        level: "subtle",
        gentle: "The product sticks (position: sticky) beside a normal column of chapters; the only change is the product image swapping at each chapter with a 300ms crossfade.",
        chapters: "3–5 chapters, each with a number, a 3–5 word heading and two concrete lines (origin, process, what's in it, how to use it), then the CTA.",
        stage: "section > [left: sticky stage with the product (one image, or one per chapter), a chapter rail (01–05); right: the chapters as normal blocks, each ~70svh tall] + CTA after the last.",
        build: "The simplest story: position: sticky on the stage, the chapters scroll normally. Each chapter is observed (threshold .6) and sets data-chapter on the stage, which picks the product transform for that chapter (rotate 4°, scale 1.05, a detail highlight) and lights the rail. No scroll-driven maths at all, so it works everywhere.",
        perf: "1–5 product images ≤ 1400px ≤ 140 KB; chapters are text.",
        assets: ["One strong product cut-out (or one per chapter from the same shoot)"],
        prompts: [
            { asset: "product.png (or product-01 … product-05)", tool: "Image: Nano Banana, Flux or Midjourney (or the client's packshot)", size: "1600 × 2000, 4:5", prompt: "A [bag of single-origin coffee beans, matte paper, kraft label] standing upright, three-quarter view, a few beans in front of it, on a seamless [warm cream #EFE6D8] background, soft key light from the top left, 85mm product photo, no text other than the label, no logo changes." },
        ],
        noAi: "Any one good product photo from the client works; this recipe's story is in the words.",
        mobile: {
            layout: "inline-stack",
            order: ["Head", "Product (square)", "Chapters stacked with their numbers", "CTA"],
            pin: "No pin: the product appears once at the top, chapters follow; or a small sticky product thumbnail (72px) beside each chapter heading.",
            load: "One product image at 800px.",
            controls: "None.",
        },
        reduced: "Same layout with no product moves.",
        a11y: "Chapters are real headings (h3) in order; the rail is aria-hidden or a nav of links to each chapter.",
        donts: ["No chapter without a concrete fact.", "Never more than 5 chapters.", "Don't animate the chapter text letter by letter."],
        wireframe: `┌────────────────────────────────────────────┐
│ ┌sticky──────┐   02                          │
│ │  ▯ product │   Roasted on Tuesdays         │
│ │            │   Small batches of 12 kg, in  │
│ │ 01 ● 02 ○  │   a drum roaster in Gulberg.  │
│ └────────────┘   03 …                        │
└─── stage sticks, chapters scroll ───────────┘`,
        bestFor: ["coffee-cafe", "beauty-skincare", "fashion-ecommerce", "jewelry", "furniture-home", "kids-toys", "restaurant"],
        briefs: "Any single product with a story worth 3–5 chapters: a coffee bag, a skincare bottle, a sneaker, a chair, a toy. The safest story, and the right one for a subtle brief that asked for 'a product story'.",
        personality: ["editorial", "calm", "story", "crafted", "confident", "minimal"],
        avoidWhen: "No product to show, or the brand has no story beyond the specs (use the features section).",
        studiedFrom: "Product story pages on Dribbble (a pinned product with numbered chapters and a dot rail) and the chapter rails of premium food and drink scroll stories.",
    },
    {
        id: "made-journey",
        family: "chapters",
        name: "How it's made, on a path",
        summary: "A line draws itself down the section as the visitor scrolls, from the farm (or the workshop) to the cup (or the wardrobe), stopping at 4–5 stations with a photo and two lines each, so the making of the product reads as one journey.",
        objects: ["drink", "food", "wearable", "beauty", "furniture"],
        engine: "svg-path",
        pins: false,
        screens: 0,
        level: "subtle",
        gentle: "The path is drawn already; each station only fades in once.",
        chapters: "4–5 stations with a place and a person where possible ('Guji, Ethiopia: picked by the Bekele family', 'Washed and sun-dried, 21 days', 'Roasted in Gulberg every Tuesday', 'Your cup'), then the CTA.",
        stage: "section > [an SVG path (a wandering line) behind the content, absolutely positioned; stations alternating left and right, each a photo (4:5) + place + two lines; a dot that travels along the path] + CTA.",
        build: "The path's stroke-dashoffset is tied to the section's view() timeline (pathLength=1, dasharray 1, offset from 1 to 0), with the JS fallback setting --p; the dot follows with offset-path: path(...) and offset-distance: calc(var(--p) * 100%). The page scrolls normally: nothing pins.",
        perf: "One inline SVG; 4–5 photos ≤ 1200px ≤ 140 KB, lazy-loaded.",
        assets: ["4–5 real photos of the making (farm, process, workshop, shop, the product in use)", "The path drawn to fit the section (SVG)"],
        prompts: [
            { asset: "station-01.jpg … station-05.jpg", tool: "Image: real photos first; Nano Banana or Flux only for clearly illustrative stations", size: "1200 × 1500, 4:5", prompt: "Documentary photograph of [hands sorting red coffee cherries on a raised drying bed in the Ethiopian highlands], soft overcast light, 35mm, natural colours, real texture, no faces in close-up, no text." },
            { asset: "stations as illustrations (alternative)", tool: "Image: Ideogram, Flux or Midjourney", size: "1200 × 1200", prompt: "Flat editorial illustration of [a drum coffee roaster with steam], limited palette of [cream, coffee brown and burnt orange], simple shapes, generous empty space, no text, consistent style for a series of five." },
        ],
        noAi: "The client's own photos of their suppliers, process and shop are the honest version (ask for permission from people pictured); with none, simple line drawings per station in the palette.",
        mobile: {
            layout: "inline-stack",
            order: ["Head", "The path down the left edge (24px from the side)", "Stations stacked to its right, photo then text", "CTA"],
            pin: "No pin.",
            load: "Photos at 700px, lazy.",
            controls: "None.",
        },
        reduced: "The path drawn in full, stations visible, no dot.",
        a11y: "Stations are an ordered list (<ol>) with headings; the path and the dot are aria-hidden; photos have alt text.",
        donts: ["Never invent a farm, a supplier or a family.", "No stock photos of 'farmers' presented as the client's suppliers.", "Don't make the path the hero: it connects, the stations speak."],
        wireframe: `┌────────────────────────────────────────────┐
│ ▓ Guji, Ethiopia ──╮                         │
│                    ╰──╮   ▓ washed, 21 days  │
│ ▓ roasted Tuesdays ╭──╯                      │
│                    ╰──●   ▓ your cup         │
└──────────── scrolls freely ─────────────────┘`,
        bestFor: ["coffee-cafe", "restaurant", "fashion-ecommerce", "beauty-skincare", "furniture-home"],
        briefs: "Specialty coffee and tea, chocolate, honey and olive oil, handloom and leather, natural skincare, furniture makers: brands with a real supply chain and a maker's story.",
        personality: ["earthy", "warm", "crafted", "story", "editorial", "natural"],
        avoidWhen: "No real sourcing or making to show, or a generic reseller.",
        studiedFrom: "Coffee, tea and craft pages on Dribbble (farm-to-cup timelines, wandering dotted paths with stations); how-it's-made journeys in premium food scroll prompts.",
    },
    {
        id: "tap-stories",
        family: "chapters",
        name: "Tap-through story cards",
        summary: "The story is a stack of full-height cards like a phone story: tap or press Next to move through 4–6 chapters, each a composed frame (product, colour, a big line), with a progress bar on top. Made for phones first; on desktop it sits as a tall card beside the text.",
        objects: ["food", "drink", "beauty", "shoe", "wearable", "gadget", "space", "furniture"],
        engine: "tap-steps",
        pins: false,
        screens: 0,
        level: "subtle",
        gentle: "Already calm: no autoplay, a 250ms slide between cards.",
        chapters: "4–6 cards, each one idea in one line plus a small fact, the last card the CTA.",
        stage: "section > [a 9:16 card frame, segmented progress bar on top, the cards (one visible), invisible left/right tap halves plus visible Back / Next buttons, the CTA on the last card]; on desktop the card sits right with the section text left.",
        build: "A tiny state machine: index, next(), back(), keyboard arrows, swipe (pointer events with a 40px threshold). Cards are absolutely stacked, the current one gets translate 0 / opacity 1. No autoplay (or autoplay only after the visitor taps play, pausable).",
        perf: "4–6 images ≤ 1080 × 1920 ≤ 150 KB each (only the current and the next loaded); no scroll listeners.",
        assets: ["4–6 vertical 9:16 frames from one shoot (or the client's own story posts, if they're good)"],
        prompts: [
            { asset: "card-01.jpg … card-06.jpg", tool: "Image: Nano Banana, Flux or Midjourney; or the client's real story photos", size: "1080 × 1920, 9:16", prompt: "Vertical product photograph: [a scoop of pistachio gelato in a waffle cone] held against a [mint green #BFE3D0] wall, bright soft daylight, 50mm, playful, the top third left empty for a headline, no text, no logo." },
        ],
        noAi: "The client's own Instagram stories are often exactly this; pick 4–6 good frames. Or flat colour cards with the product cut-out and type only.",
        mobile: {
            layout: "tap-steps",
            order: ["Card (fills about 80svh)", "Progress segments on top", "Back / Next under it", "CTA on the last card"],
            pin: "No pin.",
            load: "Current and next card at 1080px wide.",
            controls: "Tap right half or Next (48px) to go on, left half or Back to return, swipe, arrow keys; no autoplay.",
        },
        reduced: "Same; the slide becomes an instant switch.",
        a11y: "A region with aria-roledescription='carousel' and a label; each card is a group with 'Card 2 of 5'; Back / Next are real buttons; the current card's text is announced politely; nothing auto-advances.",
        donts: ["No autoplay that moves on before the visitor has read.", "Never more than 6 cards.", "Don't hide the CTA behind all cards on desktop: show it beside the card too."],
        wireframe: `┌────────────────────────────────────────────┐
│ The story of        ┌▬▬▬▭▭▭┐                  │
│ our pistachio       │ card │                  │
│ (text left)         │ 2/5  │  ‹ Back  Next ›  │
│                     └──────┘                  │
└──────── tap or swipe, no pin ───────────────┘`,
        bestFor: ["coffee-cafe", "restaurant", "fashion-ecommerce", "beauty-skincare", "kids-toys", "hotel-travel"],
        briefs: "Ice cream, cafés and bakeries, fashion drops, beauty launches, small D2C brands whose audience lives on phones; the right story when the brief says 'mobile-first' or 'Instagram'.",
        personality: ["playful", "friendly", "gen-z", "casual", "warm", "fun"],
        avoidWhen: "Long-form or technical stories, or a premium-quiet brand.",
        studiedFrom: "Mobile-first food, fashion and beauty pages on Dribbble (story cards with progress segments) and the story format phone users already know.",
    },
    // ---------------------------------------------------------------- depth
    {
        id: "cutout-parallax",
        family: "depth",
        name: "Product in front of its name",
        summary: "The product cut-out stands in front of its own name set huge; as the visitor scrolls, the name slides one way, the product rises the other at a different speed, and two foreground props (a leaf, a slice, a bean) pass closer and faster, so the flat page gets depth.",
        objects: ["drink", "food", "beauty", "shoe", "wearable", "gadget"],
        engine: "css-scroll",
        pins: false,
        screens: 0,
        level: "subtle",
        gentle: "Only the name drifts 6% sideways; the product and props stay put.",
        chapters: "No chapters: one headline (the product's name), one line and the CTA. It is a section, not a sequence.",
        stage: "section (min-height 100svh) > [backdrop colour, the name in giant type (real text, aria-hidden duplicate if it repeats the h2), the product cut-out, 2 foreground props (blurred slightly), the copy and CTA].",
        build: "One view() timeline on the section: the name translates X from 8% to -8%, the product translates Y from 12% to -12%, props translate Y from 40% to -40% (faster, closer); transform only. JS fallback sets --p from the section's position. No pin.",
        perf: "Product ≤ 1400px ≤ 140 KB; 2 props ≤ 600px ≤ 50 KB; the giant name is type (no image).",
        assets: ["Product cut-out", "2 foreground props cut out (an ingredient, a leaf)"],
        prompts: [
            { asset: "product.png", tool: "Image: Nano Banana, Flux or Midjourney (or the packshot)", size: "1400 × 1800", prompt: "A [glass bottle of cold-pressed orange juice with a plain kraft label], front view, upright, slight condensation, on a seamless pure white background, soft key light from the top left, 85mm product photo, no text other than the label." },
            { asset: "prop-01.png, prop-02.png", tool: "Image: same", size: "800 × 800", prompt: "A single [orange slice, side view, juicy], floating, on a seamless pure white background, soft key light from the top left, 85mm, realistic, no text." },
        ],
        noAi: "The client's packshot plus two real props photographed on white; or the product photo only, with the giant name doing the depth.",
        mobile: {
            layout: "inline-stack",
            order: ["The name (wraps to 2 lines at 20vw)", "Product overlapping it", "Line and CTA"],
            pin: "No pin; parallax amounts halved.",
            load: "Product at 800px; one prop only.",
            controls: "None.",
        },
        reduced: "Everything still in its composed position.",
        a11y: "The giant name is the real h2 (or aria-hidden if the h2 is elsewhere); art is aria-hidden; text contrast checked against the backdrop.",
        donts: ["No more than 3 depth layers.", "Never parallax the body text.", "Don't let a prop cover the CTA."],
        wireframe: `┌────────────────────────────────────────────┐
│ ←  O R A N ▯ G E  J U I C E   →  (type)      │
│    ◐ slice     ▯ bottle ↑      ◐            │
│    Cold-pressed in Multan.  [Order Rs 450]   │
└─────────────── no pin ──────────────────────┘`,
        bestFor: ["coffee-cafe", "restaurant", "beauty-skincare", "fashion-ecommerce", "kids-toys"],
        briefs: "Juice and drinks, snacks, skincare, sneakers, headphones: a single hero product with a short name; also the gentle story for a subtle brief.",
        personality: ["bold", "playful", "modern", "confident", "editorial"],
        avoidWhen: "A long product name, several hero products, or a calm brand (use the gentle version).",
        studiedFrom: "Drink, juice and sneaker hero sections on Dribbble (the product standing in front of its name set huge, fruit floating in front).",
    },
    {
        id: "ingredient-orbit",
        family: "depth",
        name: "Ingredients drift in around it",
        summary: "The product stands in the centre; as the visitor scrolls, its ingredients drift in from the edges at different depths and speeds (small and blurred behind, large and sharp in front) and settle into a ring around it, each one named as it lands.",
        objects: ["drink", "food", "beauty"],
        engine: "css-scroll",
        pins: true,
        screens: 2,
        level: "expressive",
        gentle: "No pin: the ingredients are already in their ring and drift 20px as the section passes.",
        chapters: "4–6 ingredients with what each does or where it's from ('Turmeric from Kasur', 'Black pepper so the turmeric works'), then the product's name and CTA.",
        stage: ".story-pin > [backdrop, back ring of ingredient cut-outs (smaller, blurred via a pre-blurred image, not a filter), the product, front ring of ingredients (larger), labels in real text] + CTA.",
        build: "Each ingredient has a start (off-stage, --sx/--sy), a rest position on an ellipse around the product (--rx/--ry) and a depth (--z: 0.6 back to 1.3 front). Its progress is staggered by --i; translate = start + (rest − start) × eased progress, scale = --z, rotate a little. Labels fade in at rest. Front ingredients move 1.3× faster than back ones.",
        perf: "4–6 ingredients ≤ 700px ≤ 60 KB (back-ring copies pre-blurred and smaller); product ≤ 1400px.",
        assets: ["Product cut-out", "4–6 ingredient cut-outs (and pre-blurred smaller copies for the back ring)"],
        prompts: [
            { asset: "ing-01.png … ing-06.png", tool: "Image: Nano Banana, Flux or Midjourney (same settings for all)", size: "1024 × 1024", prompt: "A single [fresh turmeric root, cut to show the orange inside], floating, slight tilt, on a seamless pure white background, soft key light from the top left, 85mm, realistic texture, no shadow, no text." },
            { asset: "product.png", tool: "Image: same", size: "1400 × 1800", prompt: "A [jar of golden turmeric latte mix with a cream label], front view, upright, on a seamless pure white background, soft key light from the top left, 85mm product photo, no text other than the label." },
        ],
        noAi: "Real ingredients shot on white with a phone, cut out; or flat SVG shapes (circles, leaves, slices) in the palette for an illustrated version.",
        mobile: {
            layout: "short-pin",
            order: ["Product (50svh) with the ring", "Ingredient names as a 2-column list under it", "CTA"],
            pin: "About 1.5 screens; 4 ingredients; labels move under the stage.",
            load: "Ingredients at 400px; no back ring on phones.",
            controls: "None.",
        },
        reduced: "The settled ring with labels as one still.",
        a11y: "Ingredients are listed in real text; the art is aria-hidden.",
        donts: ["Never an ingredient the product doesn't contain.", "No blur filter animated on images; pre-blur the back ring.", "Don't let the ring hide the product's label."],
        wireframe: `┌────────────────────────────────────────────┐
│   ◌ pepper  ·      ◍ ginger                  │
│      ◐ turmeric  ▯ jar  ◑ cinnamon           │
│   ◌        ◍ oat milk      [Order Rs 1,200]  │
└──────────── pinned 2 screens ───────────────┘`,
        bestFor: ["coffee-cafe", "restaurant", "beauty-skincare", "kids-toys"],
        briefs: "Juices, smoothies, teas and lattes, snack bars, granola, natural skincare (botanicals): products whose ingredients are the reason to buy.",
        personality: ["playful", "natural", "warm", "fresh", "colourful", "appetising"],
        avoidWhen: "Ingredients that aren't appetising or photogenic, or a regulated product where ingredient claims need approval.",
        studiedFrom: "Juice, drink and skincare pages on Dribbble (fruit and botanicals floating around a centred product at different depths and blurs).",
    },
];
export function getStory(id) {
    return STORY_RECIPES.find((r) => r.id === id);
}
export function storyFamilyOf(r) {
    return STORY_FAMILIES.find((f) => f.id === r.family);
}
