// Working, scroll-driven demos of every motion story recipe for the Motion Stories Lab. Each demo is one piece of
// markup drawn on a 1280×720 desktop stage or a 375×667 phone stage (the phone plan is the `.is-phone` rules), driven
// by one number, --p (0→1), that the lab runtime sets from the page scroll (cards), from a real inner scroller (the
// dialog), or from the scrub slider. Art is CSS, SVG, a canvas drawn by code (standing in for a real frame sequence)
// and a few verified Unsplash photos, cut out with blend modes and clip-paths, since no AI assets are generated here.
// Brands, products and prices are invented for the demos. Every class is prefixed sx-.

const U = (id, w = 1200, extra = "") => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=70${extra}`;
const P = {
  croissant: "photo-1555507036-ab1f4038808a", lamp: "photo-1507473885765-e6ed057f782c", bread: "photo-1509440159596-0249088772ff",
  villa: "photo-1613490493576-7fde63acd811", villa2: "photo-1600596542815-ffad4c1539a9", room1: "photo-1600210492486-724fe5c67fb0",
  room2: "photo-1600607687939-ce8a6c25118c", room3: "photo-1600566753086-00f18fb6b3ea", icecream: "photo-1497034825429-c343d7c6a68f",
  strawb: "photo-1464965911861-746a04b4bca6", lemon: "photo-1590502593747-42a996133562", melon: "photo-1587049352846-4a222e784d38",
  beans: "photo-1561986810-4f3ba2f46ceb", pour: "photo-1442512595331-e89e73853f31", latte: "photo-1509042239860-f550ce710b93", cafe: "photo-1453614512568-c4024d13c247",
};
export const photo = (k, w, extra) => U(P[k], w, extra);
export const PHOTO_IDS = P;
const img = (k, w, cls, alt = "", extra = "") => `<img class="${cls}" src="${photo(k, w, extra)}" alt="${alt}" loading="lazy" decoding="async">`;

const ch = (items) => `<ol class="sx-ch">${items.map(([n, t, l]) => `<li><em>${n}</em><b>${t}</b><span>${l}</span></li>`).join("")}</ol>`;
const rail = (n) => `<div class="sx-rail" aria-hidden="true">${"<i></i>".repeat(n)}</div>`;

export const SX_BASE_CSS = `
.sx-demo { --p: 0; position: relative; width: 1280px; color: #1d1a16; font: 400 16px/1.45 "Instrument Sans", system-ui, sans-serif; -webkit-font-smoothing: antialiased; text-align: left; }
.sx-demo.is-phone { width: 375px; }
.sx-demo *, .sx-demo *::before, .sx-demo *::after { box-sizing: border-box; }
.sx-demo img { display: block; max-width: none; }
.sx-demo p, .sx-demo h3 { margin: 0; }
.sx-pin { position: relative; height: 720px; overflow: hidden; isolation: isolate; }
.is-phone .sx-pin { height: 667px; }
.sx-live .sx-pin { position: sticky; top: 0; }
.sx-ch { list-style: none; margin: 0; padding: 0; display: grid; }
.sx-ch li { grid-area: 1 / 1; opacity: 0; transform: translateY(16px); transition: opacity .5s cubic-bezier(.22,1,.36,1), transform .6s cubic-bezier(.22,1,.36,1); }
.sx-ch li.on { opacity: 1; transform: none; }
.sx-ch em { display: block; font: 500 12px/1 "JetBrains Mono", ui-monospace, monospace; letter-spacing: .06em; font-style: normal; opacity: .62; margin-bottom: 14px; }
.sx-ch b { display: block; font-weight: inherit; }
.sx-ch span { display: block; }
.sx-rail { position: absolute; display: flex; flex-direction: column; gap: 14px; z-index: 5; }
.sx-rail i { width: 8px; height: 8px; border-radius: 50%; border: 1.5px solid currentColor; opacity: .45; transition: background .3s, opacity .3s; }
.sx-rail i.on { background: currentColor; opacity: 1; }
.is-phone .sx-rail { flex-direction: row; }
.sx-btn { display: inline-flex; align-items: center; justify-content: center; gap: 10px; min-height: 48px; padding: 0 22px; border-radius: 999px; font: 600 15px/1 "Instrument Sans", system-ui, sans-serif; border: 0; cursor: pointer; text-decoration: none; white-space: nowrap; }
.sx-mono { font: 500 11px/1.3 "JetBrains Mono", ui-monospace, monospace; letter-spacing: .06em; text-transform: uppercase; }
.sx-abs { position: absolute; }
.sx-chips { display: flex; gap: 8px; flex-wrap: wrap; }
.sx-chip { min-height: 44px; padding: 0 16px; border-radius: 999px; border: 1.5px solid currentColor; background: transparent; color: inherit; font: 500 14px/1 "Instrument Sans", system-ui, sans-serif; cursor: pointer; display: inline-flex; align-items: center; gap: 8px; }
.sx-chip i { width: 14px; height: 14px; border-radius: 50%; background: var(--c); box-shadow: 0 0 0 1px rgba(0,0,0,.15); }
.sx-chip[aria-pressed="true"] { background: currentColor; }
.sx-chip[aria-pressed="true"] span { color: var(--on, #fff); }
.sx-cta { opacity: 0; transform: translateY(10px); transition: opacity .5s, transform .5s; pointer-events: none; }
.sx-cta.on { opacity: 1; transform: none; pointer-events: auto; }
.sx-demo canvas { display: block; }
/* still: reduced motion shows the composed frame with the chapter titles as a list */
.is-still .sx-ch { display: block; }
.is-still .sx-ch li { opacity: 1; transform: none; margin: 0 0 8px; }
.is-still .sx-ch li b { display: inline; font-size: 20px !important; line-height: 1.25 !important; letter-spacing: 0 !important; }
.is-still .sx-ch li em { display: inline; margin: 0 10px 0 0; }
.is-still .sx-ch li span { display: none; }
.is-still .sx-cta { opacity: 1; transform: none; pointer-events: auto; }
`;

export const DEMOS = {
  // ------------------------------------------------------------------ ingredient-drop
  "ingredient-drop": {
    n: 5, still: 1,
    html: () => `<div class="sx-bg"></div>
<div class="sx-copy">
  <p class="sx-mono sx-kick">Maison Crumb · Gulberg, Lahore</p>
  ${ch([["01", "Stone-milled flour", "From a chakki in Chakwal, sifted twice."], ["02", "Cold desi butter", "Folded in 27 times over two days."], ["03", "A little sugar", "Just enough to brown the edges."], ["04", "One free-range egg", "Brushed on at 5 am, before the oven."], ["05", "The croissant", "Rs 450, out of the oven at 7."]])}
  <a class="sx-btn sx-cta" href="#" style="background:#3a1d14;color:#f6eadb">Order pastries →</a>
</div>
<div class="sx-art" aria-hidden="true">
  <i class="sx-bowlb"></i>
  <i class="sx-ing sx-flour" style="--i:0;--x:-70px;--y:-10px;--r:-30deg"></i>
  <i class="sx-ing sx-butter" style="--i:1;--x:40px;--y:-18px;--r:24deg"></i>
  <i class="sx-ing sx-sugar" style="--i:2;--x:-10px;--y:-30px;--r:-50deg"><b></b><b></b><b></b><b></b></i>
  <i class="sx-ing sx-egg" style="--i:3;--x:80px;--y:-34px;--r:36deg"></i>
  <i class="sx-bowlf"></i>
  ${img("croissant", 700, "sx-result", "", "&h=700")}
</div>
${rail(5)}`,
    css: `
.sx-ingredient-drop { color: #3a1d14; }
.sx-ingredient-drop .sx-bg { position: absolute; inset: 0; background: radial-gradient(60% 70% at 68% 70%, #fbf1e1, #f1e1c9 70%); }
.sx-ingredient-drop .sx-copy { position: absolute; left: 80px; top: 120px; width: 470px; z-index: 3; }
.sx-ingredient-drop .sx-kick { margin-bottom: 34px; opacity: .7; }
.sx-ingredient-drop .sx-ch b { font: 400 64px/.98 "Bodoni Moda", Georgia, serif; letter-spacing: -.02em; }
.sx-ingredient-drop .sx-ch span { margin-top: 18px; font-size: 18px; max-width: 30ch; opacity: .8; }
.sx-ingredient-drop .sx-cta { margin-top: 30px; }
.sx-ingredient-drop .sx-art { position: absolute; left: 640px; top: 0; width: 520px; height: 720px; --t4: clamp(0, calc((var(--p) * 5 - 4) / .6), 1); }
.sx-ingredient-drop .sx-art > * { position: absolute; display: block; }
.sx-ingredient-drop .sx-bowlb { left: 40px; top: 470px; width: 440px; height: 96px; border-radius: 50%; background: radial-gradient(70% 80% at 50% 70%, #c9b090, #a68866); opacity: calc(1 - var(--t4)); }
.sx-ingredient-drop .sx-bowlf { left: 40px; top: 518px; width: 440px; height: 150px; border-radius: 0 0 220px 220px / 0 0 150px 150px; background: linear-gradient(90deg, #e9dcc5, #fffaf0 35%, #f3e8d4 60%, #d9c7a8); box-shadow: inset 0 -12px 30px rgba(120, 90, 50, .18), 0 30px 40px -20px rgba(80, 50, 20, .35); opacity: calc(1 - var(--t4)); }
.sx-ingredient-drop .sx-bowlf::before { content: ""; position: absolute; left: 0; right: 0; top: -48px; height: 96px; border-radius: 50%; border: 10px solid #fbf4e6; border-bottom-color: transparent; border-left-color: #f3e8d4; border-right-color: #e9dcc5; }
.sx-ingredient-drop .sx-ing { --t: clamp(0, calc((var(--p) * 5 - var(--i)) / .7), 1); --e: calc(1 - (1 - var(--t)) * (1 - var(--t))); left: 200px; top: 470px;
  transform: translate(var(--x), calc((1 - var(--e)) * -560px + var(--y))) rotate(calc((1 - var(--e)) * var(--r)));
  opacity: calc(min(1, var(--t) * 5) * (1 - var(--t4))); will-change: transform; }
.sx-ingredient-drop .sx-flour { width: 150px; height: 80px; border-radius: 50% 50% 46% 46% / 70% 70% 30% 30%; background: radial-gradient(circle at 40% 30%, #fff, #f1ece3 60%, #d8cfc0); box-shadow: 0 10px 18px -12px rgba(0,0,0,.4); }
.sx-ingredient-drop .sx-butter { width: 120px; height: 66px; border-radius: 10px; background: linear-gradient(160deg, #fff1b0, #f5d35f 55%, #e2b93e); box-shadow: inset 0 10px 0 rgba(255,255,255,.35), 0 12px 18px -10px rgba(120,80,0,.5); }
.sx-ingredient-drop .sx-sugar { width: 90px; height: 60px; }
.sx-ingredient-drop .sx-sugar b { position: absolute; width: 26px; height: 26px; border-radius: 4px; background: linear-gradient(135deg, #fff, #e8e4dc); box-shadow: 0 4px 8px -4px rgba(0,0,0,.4); }
.sx-ingredient-drop .sx-sugar b:nth-child(1) { left: 0; top: 20px; transform: rotate(12deg); } .sx-ingredient-drop .sx-sugar b:nth-child(2) { left: 30px; top: 0; transform: rotate(-20deg); }
.sx-ingredient-drop .sx-sugar b:nth-child(3) { left: 56px; top: 26px; transform: rotate(30deg); } .sx-ingredient-drop .sx-sugar b:nth-child(4) { left: 24px; top: 34px; }
.sx-ingredient-drop .sx-egg { width: 78px; height: 100px; border-radius: 50% 50% 48% 48% / 58% 58% 42% 42%; background: radial-gradient(circle at 35% 30%, #fffaf0, #f0dfc0 55%, #d9bf98); box-shadow: 0 12px 18px -12px rgba(80,50,10,.5); }
.sx-ingredient-drop .sx-result { left: 60px; top: 180px; width: 400px; height: 400px; border-radius: 50%; object-fit: cover; clip-path: circle(calc(var(--t4) * 50%) at 50% 60%); transform: scale(calc(.85 + var(--t4) * .15)); box-shadow: 0 40px 60px -30px rgba(60,30,10,.6); }
.sx-ingredient-drop .sx-rail { right: 70px; top: 290px; }
.is-phone.sx-ingredient-drop .sx-copy { left: 24px; right: 24px; top: 400px; width: auto; }
.is-phone.sx-ingredient-drop .sx-kick { position: absolute; top: -380px; margin: 0; }
.is-phone.sx-ingredient-drop .sx-ch b { font-size: 34px; }
.is-phone.sx-ingredient-drop .sx-ch span { font-size: 16px; margin-top: 10px; }
.is-phone.sx-ingredient-drop .sx-cta { margin-top: 18px; width: 100%; }
.is-phone.sx-ingredient-drop .sx-art { left: -12px; top: -40px; transform: scale(.62); transform-origin: 0 0; }
.is-phone.sx-ingredient-drop .sx-rail { right: 24px; top: 60px; }
.is-still.sx-ingredient-drop .sx-copy { top: 90px; }`,
  },

  // ------------------------------------------------------------------ layer-stack
  "layer-stack": {
    n: 6, still: 1,
    html: () => `<p class="sx-word" aria-hidden="true">SMASH</p>
<div class="sx-copy">
  <p class="sx-mono">Smash Bros · Karachi</p>
  ${ch([["01", "Toasted brioche", "Baked down the road at 6 am."], ["02", "Smash patty, 160 g", "Aged beef, pressed thin, crisp edges."], ["03", "Cheddar, two slices", "Melted over the patty on the plancha."], ["04", "Lettuce and tomato", "Iceberg for crunch, one thick slice."], ["05", "House sauce, top bun", "Our pickle-mustard mayo, made daily."], ["06", "The Double Smash", "Rs 1,450 · ready in 9 minutes."]])}
  <a class="sx-btn sx-cta" href="#" style="background:#1b1612;color:#f4c430">Order now →</a>
</div>
<div class="sx-art" aria-hidden="true">
  <i class="sx-l sx-bun1" style="--i:0;--y:470px"></i>
  <i class="sx-l sx-patty" style="--i:1;--y:428px"></i>
  <i class="sx-l sx-cheese" style="--i:2;--y:414px"></i>
  <i class="sx-l sx-lettuce" style="--i:3;--y:392px"></i>
  <i class="sx-l sx-tomato" style="--i:3;--y:376px"></i>
  <i class="sx-l sx-bun2" style="--i:4;--y:262px"></i>
  <span class="sx-tag" style="--i:0;top:485px">brioche</span><span class="sx-tag" style="--i:1;top:440px">160 g patty</span><span class="sx-tag" style="--i:2;top:405px">cheddar</span><span class="sx-tag" style="--i:3;top:370px">lettuce, tomato</span><span class="sx-tag" style="--i:4;top:300px">sesame bun</span>
</div>`,
    css: `
.sx-layer-stack { color: #1b1612; }
.sx-layer-stack .sx-pin { background: #f4c430; }
.sx-layer-stack .sx-word { position: absolute; left: 0; right: 0; top: 110px; text-align: center; font: 900 330px/1 Archivo, sans-serif; font-stretch: 125%; letter-spacing: -.04em; color: transparent; -webkit-text-stroke: 2px rgba(27,22,18,.25); transform: translateX(calc((.5 - var(--p)) * 120px)); }
.sx-layer-stack .sx-copy { position: absolute; left: 72px; top: 150px; width: 380px; z-index: 3; }
.sx-layer-stack .sx-copy > .sx-mono { margin-bottom: 30px; }
.sx-layer-stack .sx-ch b { font: 800 46px/1 Archivo, sans-serif; font-stretch: 112%; letter-spacing: -.02em; text-transform: uppercase; }
.sx-layer-stack .sx-ch span { margin-top: 14px; font-size: 18px; }
.sx-layer-stack .sx-cta { margin-top: 28px; }
.sx-layer-stack .sx-art { position: absolute; left: 470px; top: 0; width: 760px; height: 720px; }
.sx-layer-stack .sx-art > * { position: absolute; display: block; }
.sx-layer-stack .sx-l { --t: clamp(0, calc((var(--p) * 6 - var(--i)) / .6), 1); --e: calc(1 - (1 - var(--t)) * (1 - var(--t))); left: 130px; top: var(--y); width: 340px; transform: translateY(calc((1 - var(--e)) * -620px)); opacity: min(1, calc(var(--t) * 6)); transform-origin: 50% 100%; }
.sx-layer-stack .sx-bun1 { height: 62px; border-radius: 18px 18px 46px 46px; background: linear-gradient(#e7a55a, #c27a32); box-shadow: inset 0 6px 0 rgba(255,255,255,.2), 0 18px 24px -14px rgba(60,30,0,.6); }
.sx-layer-stack .sx-patty { left: 120px; width: 360px; height: 52px; border-radius: 26px; background: radial-gradient(circle at 30% 30%, #7a4a2c 0 2px, transparent 3px) 0 0 / 22px 18px, linear-gradient(#6b3d22, #3e2112); box-shadow: 0 8px 14px -8px rgba(0,0,0,.6); }
.sx-layer-stack .sx-cheese { left: 116px; width: 370px; height: 40px; background: #ffd23f; clip-path: polygon(0 0, 100% 0, 100% 40%, 92% 40%, 90% 95%, 86% 40%, 64% 40%, 61% 80%, 58% 40%, 30% 40%, 27% 100%, 24% 40%, 0 40%); }
.sx-layer-stack .sx-lettuce { left: 112px; width: 376px; height: 34px; border-radius: 40%; background: radial-gradient(circle at 10px 26px, #8bc34a 14px, transparent 15px) 0 0 / 30px 34px repeat-x, linear-gradient(#9ccc65, #689f38); }
.sx-layer-stack .sx-tomato { left: 140px; width: 320px; height: 22px; border-radius: 12px; background: linear-gradient(#ef5350, #c62828); box-shadow: inset 0 3px 0 rgba(255,255,255,.25); }
.sx-layer-stack .sx-bun2 { left: 124px; width: 352px; height: 128px; border-radius: 176px 176px 26px 26px / 120px 120px 26px 26px; background: radial-gradient(ellipse 4px 7px at 30% 30%, #fff6df 90%, transparent) , radial-gradient(ellipse 4px 7px at 52% 20%, #fff6df 90%, transparent), radial-gradient(ellipse 4px 7px at 70% 36%, #fff6df 90%, transparent), radial-gradient(ellipse 4px 7px at 42% 52%, #fff6df 90%, transparent), radial-gradient(ellipse 4px 7px at 62% 58%, #fff6df 90%, transparent), radial-gradient(ellipse 4px 7px at 22% 58%, #fff6df 90%, transparent), radial-gradient(ellipse 4px 7px at 80% 62%, #fff6df 90%, transparent), linear-gradient(170deg, #f0b866, #c9802f 70%); box-shadow: inset 0 -10px 18px rgba(100,50,0,.25); }
.sx-layer-stack .sx-tag { --t: clamp(0, calc((var(--p) * 6 - var(--i) - .5) * 3), 1); left: 520px; font: 600 15px/1 "Instrument Sans", sans-serif; padding-left: 70px; opacity: var(--t); }
.sx-layer-stack .sx-tag::before { content: ""; position: absolute; left: 0; top: 7px; height: 1.5px; width: calc(var(--t) * 60px); background: currentColor; }
.is-phone.sx-layer-stack .sx-word { font-size: 120px; top: 70px; }
.is-phone.sx-layer-stack .sx-copy { left: 24px; right: 24px; top: 420px; width: auto; }
.is-phone.sx-layer-stack .sx-copy > .sx-mono { position: absolute; top: -390px; }
.is-phone.sx-layer-stack .sx-ch b { font-size: 28px; }
.is-phone.sx-layer-stack .sx-ch span { font-size: 16px; margin-top: 8px; }
.is-phone.sx-layer-stack .sx-cta { margin-top: 16px; width: 100%; }
.is-phone.sx-layer-stack .sx-art { left: -8px; top: -150px; transform: scale(.66); transform-origin: 0 0; }
.is-phone.sx-layer-stack .sx-tag { display: none; }`,
  },

  // ------------------------------------------------------------------ exploded-view
  "exploded-view": {
    n: 5, still: .5,
    html: () => `<div class="sx-copy">
  <p class="sx-mono">Kaarigar Automatic · 39 mm</p>
  ${ch([["01", "Screw-down caseback", "316L steel, sealed to 100 m."], ["02", "Automatic movement", "42 hours of power reserve."], ["03", "Green sunray dial", "Hand-applied indices, lume on every hour."], ["04", "Sapphire crystal", "2 mm, anti-reflective inside."], ["05", "Rs 185,000", "Built in Sialkot, two-year warranty."]])}
  <a class="sx-btn sx-cta" href="#" style="background:#e8e2d6;color:#141613">Reserve one →</a>
</div>
<div class="sx-art" aria-hidden="true"><div class="sx-tilt">
  <i class="sx-d sx-back" style="--z:0"></i>
  <i class="sx-d sx-mvt" style="--z:1"></i>
  <i class="sx-d sx-case" style="--z:2"></i>
  <i class="sx-d sx-dial" style="--z:2.6"><b class="sx-h1"></b><b class="sx-h2"></b></i>
  <i class="sx-d sx-glass" style="--z:3.6"></i>
</div></div>
<ol class="sx-call" aria-hidden="true"><li style="--i:0">① Caseback</li><li style="--i:1">② Movement</li><li style="--i:2">③ Dial</li><li style="--i:3">④ Crystal</li></ol>`,
    css: `
.sx-exploded-view { color: #e8e2d6; }
.sx-exploded-view .sx-pin { background: radial-gradient(70% 90% at 62% 50%, #2a2f2a, #121412 70%); }
.sx-exploded-view .sx-copy { position: absolute; left: 76px; top: 170px; width: 360px; z-index: 3; }
.sx-exploded-view .sx-copy > .sx-mono { margin-bottom: 28px; opacity: .7; }
.sx-exploded-view .sx-ch b { font: 400 50px/1.02 Fraunces, Georgia, serif; letter-spacing: -.02em; }
.sx-exploded-view .sx-ch span { margin-top: 14px; font-size: 17px; opacity: .75; }
.sx-exploded-view .sx-cta { margin-top: 26px; }
.sx-exploded-view .sx-art { position: absolute; left: 560px; top: 60px; width: 520px; height: 600px; perspective: 1400px; }
.sx-exploded-view .sx-tilt { position: absolute; inset: 0; transform-style: preserve-3d; transform: rotateX(62deg) rotateZ(-24deg) translateZ(-60px); --e: calc(clamp(0, calc(var(--p) * 1.5), 1) - clamp(0, calc((var(--p) - .86) * 7), 1)); }
.sx-exploded-view .sx-d { position: absolute; left: 130px; top: 150px; width: 260px; height: 260px; border-radius: 50%; transform: translateZ(calc(var(--z) * (14px + var(--e) * 78px))); transform-style: preserve-3d; }
.sx-exploded-view .sx-back { background: radial-gradient(circle, #b9bcb6 0 30%, #8d918a 31% 33%, #c9ccc6 34% 60%, #7d817a 62%); box-shadow: 0 0 60px rgba(0,0,0,.6); }
.sx-exploded-view .sx-mvt { left: 150px; top: 170px; width: 220px; height: 220px; background: radial-gradient(circle, #6d5a2c 0 12%, transparent 13%), repeating-conic-gradient(#c8a24c 0 6deg, #a8822f 6deg 12deg), #b8923c; box-shadow: inset 0 0 0 18px #d8b45a, inset 0 0 0 22px #8a6a26; }
.sx-exploded-view .sx-case { background: radial-gradient(circle, transparent 0 42%, #dfe2dc 43% 46%, #9da19a 50%, #eef0ea 56%, #868a83 63%, transparent 64%); }
.sx-exploded-view .sx-dial { left: 148px; top: 168px; width: 224px; height: 224px; background: repeating-conic-gradient(from -3deg, #e9e4d2 0 6deg, transparent 6deg 30deg) content-box, radial-gradient(circle, #2f6b4f, #163a2a 75%); padding: 0; -webkit-mask: radial-gradient(circle, #000 0 62%, transparent 62.5% 70%, #000 70.5%); }
.sx-exploded-view .sx-dial b { position: absolute; left: 50%; top: 50%; width: 6px; border-radius: 3px; background: #f1ecdc; transform-origin: 50% 100%; }
.sx-exploded-view .sx-h1 { height: 70px; margin: -70px 0 0 -3px; transform: rotate(56deg); }
.sx-exploded-view .sx-h2 { height: 96px; margin: -96px 0 0 -3px; transform: rotate(-38deg); }
.sx-exploded-view .sx-glass { background: radial-gradient(circle at 35% 30%, rgba(255,255,255,.55), rgba(255,255,255,.06) 40%, rgba(255,255,255,.14) 70%); box-shadow: inset 0 0 0 10px rgba(220,224,216,.9), inset 0 0 0 13px rgba(90,94,88,.9); }
.sx-exploded-view .sx-call { position: absolute; right: 70px; top: 200px; list-style: none; margin: 0; padding: 0; display: grid; gap: 34px; font: 500 14px/1 "JetBrains Mono", monospace; }
.sx-exploded-view .sx-call li { --t: clamp(0, calc((var(--p) * 5 - var(--i)) * 2.5), 1); opacity: calc(.25 + var(--t) * .75); padding-right: calc(var(--t) * 0px); position: relative; }
.sx-exploded-view .sx-call li::before { content: ""; position: absolute; right: 100%; top: 6px; margin-right: 14px; height: 1px; width: calc(var(--t) * 90px); background: currentColor; }
.is-phone.sx-exploded-view .sx-copy { left: 24px; right: 24px; top: 420px; width: auto; }
.is-phone.sx-exploded-view .sx-copy > .sx-mono { position: absolute; top: -392px; }
.is-phone.sx-exploded-view .sx-ch b { font-size: 30px; }
.is-phone.sx-exploded-view .sx-ch span { font-size: 16px; margin-top: 8px; }
.is-phone.sx-exploded-view .sx-cta { margin-top: 16px; width: 100%; }
.is-phone.sx-exploded-view .sx-art { left: -92px; top: -90px; transform: scale(.72); transform-origin: 50% 50%; }
.is-phone.sx-exploded-view .sx-call { display: none; }`,
  },

  // ------------------------------------------------------------------ turntable-scrub (canvas)
  "turntable-scrub": {
    n: 4, still: 0,
    html: () => `<div class="sx-copy">
  <p class="sx-mono">Safar Flask · 750 ml</p>
  ${ch([["0°", "Powder-coated steel", "Matte sage, keeps cold for 24 hours."], ["120°", "Leak-proof loop cap", "Carry it on one finger, upside down in a bag."], ["240°", "Your name, engraved", "Up to 12 letters, free with every flask."], ["360°", "Rs 6,400", "Sage, sand or ink. Ships in two days."]])}
  <a class="sx-btn sx-cta" href="#" style="background:#24302a;color:#eef0e8">Add to bag →</a>
</div>
<figure class="sx-turn" aria-hidden="true"><canvas class="sx-cv"></canvas><figcaption class="sx-mono sx-fr">frame <b>01</b> / <span>72</span></figcaption><p class="sx-mono sx-drag">Drag to turn</p></figure>`,
    css: `
.sx-turntable-scrub { color: #24302a; }
.sx-turntable-scrub .sx-pin { background: radial-gradient(55% 70% at 66% 55%, #f4f1ea, #e3ddd1 75%); }
.sx-turntable-scrub .sx-copy { position: absolute; left: 80px; top: 180px; width: 380px; z-index: 3; }
.sx-turntable-scrub .sx-copy > .sx-mono { margin-bottom: 28px; opacity: .7; }
.sx-turntable-scrub .sx-ch b { font: 700 44px/1.02 "Bricolage Grotesque", sans-serif; letter-spacing: -.03em; }
.sx-turntable-scrub .sx-ch span { margin-top: 14px; font-size: 18px; opacity: .8; }
.sx-turntable-scrub .sx-cta { margin-top: 26px; }
.sx-turntable-scrub .sx-turn { position: absolute; left: 560px; top: 40px; width: 640px; height: 640px; margin: 0; cursor: grab; touch-action: pan-y; }
.sx-turntable-scrub .sx-cv { width: 640px; height: 640px; }
.sx-turntable-scrub .sx-fr { position: absolute; right: 30px; bottom: 30px; opacity: .6; }
.sx-turntable-scrub .sx-drag { position: absolute; left: 50%; bottom: 30px; transform: translateX(-50%); opacity: .55; }
.is-phone.sx-turntable-scrub .sx-copy { left: 24px; right: 24px; top: 410px; width: auto; }
.is-phone.sx-turntable-scrub .sx-copy > .sx-mono { position: absolute; top: -382px; }
.is-phone.sx-turntable-scrub .sx-ch b { font-size: 30px; }
.is-phone.sx-turntable-scrub .sx-ch span { font-size: 16px; margin-top: 8px; }
.is-phone.sx-turntable-scrub .sx-cta { margin-top: 16px; width: 100%; }
.is-phone.sx-turntable-scrub .sx-turn { left: 27px; top: 50px; width: 320px; height: 320px; }
.is-phone.sx-turntable-scrub .sx-cv { width: 320px; height: 320px; }
.is-phone.sx-turntable-scrub .sx-fr { right: 0; bottom: 0; }
.is-phone.sx-turntable-scrub .sx-drag { bottom: -4px; }`,
    js: `{
  init(r) {
    const cv = r.root.querySelector('.sx-cv'), dpr = Math.min(2, devicePixelRatio || 1), S = r.phone ? 320 : 640;
    cv.width = S * dpr; cv.height = S * dpr; r.ctx = cv.getContext('2d'); r.ctx.scale(dpr, dpr); r.S = S;
    r.N = r.phone ? 36 : 72; r.root.querySelector('.sx-fr span').textContent = r.N; r.frame = -1;
    const turn = r.root.querySelector('.sx-turn'); let x0 = null, p0 = 0;
    turn.addEventListener('pointerdown', (e) => { x0 = e.clientX; p0 = r.p; turn.setPointerCapture(e.pointerId); });
    turn.addEventListener('pointermove', (e) => { if (x0 === null) return; r.manualSet(((p0 + (e.clientX - x0) / 600) % 1 + 1) % 1); });
    turn.addEventListener('pointerup', () => { x0 = null; });
  },
  update(r, p) {
    const f = Math.round(p * (r.N - 1)); if (f === r.frame) return; r.frame = f;
    r.root.querySelector('.sx-fr b').textContent = String(f + 1).padStart(2, '0');
    const c = r.ctx, S = r.S, k = S / 640, th = (f / r.N) * Math.PI * 2;
    c.clearRect(0, 0, S, S); c.save(); c.scale(k, k);
    const cx = 320, top = 150, bot = 560, R = 92;
    c.fillStyle = 'rgba(40,50,40,.18)'; c.beginPath(); c.ellipse(cx, bot + 6, R * 1.25, 16, 0, 0, 7); c.fill();
    const g = c.createLinearGradient(cx - R, 0, cx + R, 0);
    g.addColorStop(0, '#41584b'); g.addColorStop(.22, '#8fac98'); g.addColorStop(.32, '#c9dccd'); g.addColorStop(.42, '#93b09c'); g.addColorStop(.8, '#5d7a68'); g.addColorStop(1, '#344a3d');
    c.fillStyle = g; c.beginPath(); c.moveTo(cx - R, top + 40); c.quadraticCurveTo(cx - R, top, cx - R + 40, top); c.lineTo(cx + R - 40, top); c.quadraticCurveTo(cx + R, top, cx + R, top + 40); c.lineTo(cx + R, bot - 20); c.quadraticCurveTo(cx + R, bot, cx + R - 20, bot); c.lineTo(cx - R + 20, bot); c.quadraticCurveTo(cx - R, bot, cx - R, bot - 20); c.closePath(); c.fill();
    const label = 'SAFAR · 750 ML · KEEPS COLD 24 H · AYESHA · ';
    c.font = '700 21px "Bricolage Grotesque", sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    for (let i = 0; i < label.length; i++) {
      const a = th + (i / label.length) * Math.PI * 2, cs = Math.cos(a);
      if (cs < .08) continue;
      c.save(); c.globalAlpha = Math.min(1, cs * 1.4) * .9; c.fillStyle = i > 30 ? '#f3e9c8' : '#eef3ee';
      c.translate(cx + Math.sin(a) * R * .92, 380); c.scale(Math.max(.05, cs), 1); c.fillText(label[i], 0, 0); c.restore();
    }
    c.fillStyle = '#202a24'; c.beginPath(); c.roundRect(cx - 62, top - 52, 124, 58, 14); c.fill();
    const lx = Math.sin(th) * 40, lw = Math.abs(Math.cos(th)) * 34 + 8;
    c.strokeStyle = '#202a24'; c.lineWidth = 12; c.beginPath(); c.ellipse(cx + lx, top - 70, lw, 30, 0, 0, 7); c.stroke();
    c.fillStyle = 'rgba(255,255,255,.22)'; c.fillRect(cx - R * .5, top + 20, 10, bot - top - 50);
    c.restore();
  }
}`,
  },

  // ------------------------------------------------------------------ flavour-spin
  "flavour-spin": {
    n: 3, still: 0,
    html: () => `<div class="sx-names" aria-hidden="true"><p>KINNOW</p><p>FALSA</p><p>LEMON MINT</p></div>
<div class="sx-fruit" aria-hidden="true">${[0, 1, 2].map((i) => `<i class="sx-f sx-f${i}a" style="--i:${i}"></i><i class="sx-f sx-f${i}b" style="--i:${i}"></i><i class="sx-f sx-f${i}c" style="--i:${i}"></i>`).join("")}</div>
<div class="sx-cans" aria-hidden="true">${[["#f08a24", "#ffd29a", "Kinnow & Ginger"], ["#7a2e6b", "#f2b8e0", "Falsa Berry"], ["#3e9a57", "#c8f0c8", "Lemon Mint"]].map(([c, l, n], i) => `<div class="sx-can" style="--c:${c};--l:${l}"><b>THANDI</b><span>${n}</span><small>330 ml · sparkling</small></div>`).join("")}</div>
<div class="sx-copy">
  <p class="sx-mono">Thandi sparkling · 3 flavours</p>
  ${ch([["01 / 03", "Kinnow & Ginger", "Sargodha kinnow, a kick of fresh ginger. 60 kcal."], ["02 / 03", "Falsa Berry", "Summer falsa with a pinch of kala namak. 55 kcal."], ["03 / 03", "Lemon Mint", "Lime, pudina and nothing else. 40 kcal."]])}
  <div class="sx-chips" role="group" aria-label="Flavour">${[["Kinnow", "#f08a24"], ["Falsa", "#7a2e6b"], ["Lemon Mint", "#3e9a57"]].map(([n, c], i) => `<button class="sx-chip" type="button" data-go="${i}" aria-pressed="${i ? "false" : "true"}" style="--c:${c}"><i></i><span>${n}</span></button>`).join("")}</div>
  <a class="sx-btn" href="#" style="background:#16130f;color:#fff;margin-top:18px">Add a 6-pack · Rs 1,320</a>
</div>`,
    css: `
.sx-flavour-spin { color: #16130f; }
.sx-flavour-spin .sx-pin { background: #ffe3c2; transition: background-color .6s; }
.sx-flavour-spin[data-step="1"] .sx-pin { background: #f6d5ec; }
.sx-flavour-spin[data-step="2"] .sx-pin { background: #d7f1d2; }
.sx-flavour-spin .sx-names p { position: absolute; left: 0; right: 0; top: 190px; margin: 0; text-align: center; font: 900 210px/1 Archivo, sans-serif; font-stretch: 125%; letter-spacing: -.05em; white-space: nowrap; color: rgba(255,255,255,.75); opacity: 0; transform: translateY(40px); transition: opacity .5s, transform .7s cubic-bezier(.22,1,.36,1); }
.sx-flavour-spin[data-step="0"] .sx-names p:nth-child(1), .sx-flavour-spin[data-step="1"] .sx-names p:nth-child(2), .sx-flavour-spin[data-step="2"] .sx-names p:nth-child(3) { opacity: 1; transform: none; }
.sx-flavour-spin .sx-cans { position: absolute; left: 545px; top: 150px; width: 190px; height: 380px; perspective: 900px; }
.sx-flavour-spin .sx-can { position: absolute; inset: 0; border-radius: 30px / 18px; background: linear-gradient(90deg, rgba(0,0,0,.35), rgba(0,0,0,0) 22%, rgba(255,255,255,.55) 34%, rgba(255,255,255,0) 46%, rgba(0,0,0,.25) 92%), linear-gradient(var(--c), var(--c)); box-shadow: 0 40px 50px -30px rgba(0,0,0,.5); display: grid; place-content: center; text-align: center; color: var(--l); transform: rotateY(var(--a, 90deg)); opacity: var(--o, 0); backface-visibility: hidden; }
.sx-flavour-spin .sx-can::before, .sx-flavour-spin .sx-can::after { content: ""; position: absolute; left: 6px; right: 6px; height: 16px; border-radius: 50%; background: linear-gradient(90deg, #8d9096, #e4e6ea 40%, #a3a6ac); }
.sx-flavour-spin .sx-can::before { top: -6px; } .sx-flavour-spin .sx-can::after { bottom: -6px; }
.sx-flavour-spin .sx-can b { font: 900 34px/1 Archivo, sans-serif; letter-spacing: .02em; writing-mode: vertical-rl; transform: rotate(180deg); margin: 0 auto; }
.sx-flavour-spin .sx-can span { font: 700 14px/1.1 "Instrument Sans", sans-serif; margin-top: 14px; padding: 0 16px; }
.sx-flavour-spin .sx-can small { font: 500 10px/1 "JetBrains Mono", monospace; margin-top: 8px; opacity: .8; }
.sx-flavour-spin .sx-f { position: absolute; border-radius: 50%; opacity: 0; transition: opacity .5s; transform: translateY(calc((.5 - var(--p)) * var(--s, 200px))); }
.sx-flavour-spin[data-step="0"] .sx-f[style*="--i:0"], .sx-flavour-spin[data-step="1"] .sx-f[style*="--i:1"], .sx-flavour-spin[data-step="2"] .sx-f[style*="--i:2"] { opacity: 1; }
.sx-flavour-spin .sx-f0a { left: 430px; top: 420px; width: 110px; height: 110px; background: repeating-conic-gradient(#ffb347 0 26deg, #fff1d6 26deg 30deg); box-shadow: 0 0 0 8px #f08a24, 0 0 0 11px #fff3e0; --s: 300px; }
.sx-flavour-spin .sx-f0b { left: 780px; top: 150px; width: 70px; height: 70px; background: radial-gradient(circle at 35% 30%, #ffd08a, #f08a24 70%); --s: 160px; }
.sx-flavour-spin .sx-f0c { left: 820px; top: 470px; width: 80px; height: 40px; border-radius: 40% 60% 50% 50%; background: linear-gradient(#e8d2a6, #c8a46a); --s: 380px; }
.sx-flavour-spin .sx-f1a { left: 440px; top: 160px; width: 60px; height: 60px; background: radial-gradient(circle at 35% 30%, #b65aa3, #4e1546 70%); --s: 240px; }
.sx-flavour-spin .sx-f1b { left: 800px; top: 420px; width: 90px; height: 90px; background: radial-gradient(circle at 35% 30%, #c56bb4, #5b1a51 70%); --s: 340px; }
.sx-flavour-spin .sx-f1c { left: 470px; top: 470px; width: 46px; height: 46px; background: radial-gradient(circle at 35% 30%, #d07ec0, #6d2262 70%); --s: 160px; }
.sx-flavour-spin .sx-f2a { left: 420px; top: 440px; width: 110px; height: 110px; background: repeating-conic-gradient(#dff59a 0 26deg, #fbffe8 26deg 30deg); box-shadow: 0 0 0 8px #7cbf3a, 0 0 0 11px #f4ffe0; --s: 300px; }
.sx-flavour-spin .sx-f2b { left: 800px; top: 170px; width: 90px; height: 46px; border-radius: 0 100% 0 100%; background: linear-gradient(135deg, #59b86a, #2f7d45); --s: 200px; }
.sx-flavour-spin .sx-f2c { left: 830px; top: 450px; width: 70px; height: 36px; border-radius: 100% 0 100% 0; background: linear-gradient(135deg, #6fcf7e, #2f7d45); --s: 360px; }
.sx-flavour-spin .sx-copy { position: absolute; left: 960px; top: 190px; width: 280px; z-index: 3; }
.sx-flavour-spin .sx-copy > .sx-mono { margin-bottom: 22px; opacity: .7; }
.sx-flavour-spin .sx-ch b { font: 800 34px/1.02 Archivo, sans-serif; letter-spacing: -.02em; }
.sx-flavour-spin .sx-ch span { margin-top: 10px; font-size: 16px; }
.sx-flavour-spin .sx-chips { margin-top: 26px; }
.sx-flavour-spin .sx-chip { --on: #fff; }
.is-phone.sx-flavour-spin .sx-names p { font-size: 74px; top: 70px; }
.is-phone.sx-flavour-spin .sx-cans { left: 118px; top: 100px; width: 140px; height: 280px; }
.is-phone.sx-flavour-spin .sx-can b { font-size: 26px; }
.is-phone.sx-flavour-spin .sx-fruit { transform: scale(.42); transform-origin: 0 0; position: absolute; left: -150px; top: 30px; }
.is-phone.sx-flavour-spin .sx-copy { left: 20px; right: 20px; top: 410px; width: auto; }
.is-phone.sx-flavour-spin .sx-copy > .sx-mono { display: none; }
.is-phone.sx-flavour-spin .sx-ch b { font-size: 24px; }
.is-phone.sx-flavour-spin .sx-ch span { font-size: 15px; margin-top: 6px; }
.is-phone.sx-flavour-spin .sx-chips { margin-top: 14px; flex-wrap: nowrap; gap: 6px; }
.is-phone.sx-flavour-spin .sx-chip { padding: 0 12px; font-size: 13px; }
.is-phone.sx-flavour-spin .sx-btn { width: 100%; margin-top: 12px !important; }`,
    js: `{
  init(r) {
    r.cans = [...r.root.querySelectorAll('.sx-can')];
    r.root.querySelectorAll('[data-go]').forEach((b) => b.addEventListener('click', () => r.manualSet((+b.dataset.go + .5) / r.n)));
  },
  update(r, p) {
    const x = p * r.n, w = .3, n = r.cans.length;
    r.cans.forEach((c, i) => {
      let a;
      if (i > 0 && x < i - w / 2) a = -90; else if (i > 0 && x < i + w / 2) a = -90 + (x - (i - w / 2)) / w * 90;
      else if (i < n - 1 && x > i + 1 + w / 2) a = 90; else if (i < n - 1 && x > i + 1 - w / 2) a = (x - (i + 1 - w / 2)) / w * 90; else a = 0;
      c.style.setProperty('--a', a.toFixed(1) + 'deg'); c.style.setProperty('--o', Math.abs(a) >= 89.5 ? 0 : 1);
    });
    r.root.querySelectorAll('[data-go]').forEach((b) => b.setAttribute('aria-pressed', String(+b.dataset.go === r.step)));
  }
}`,
  },

  // ------------------------------------------------------------------ orbit-callouts
  "orbit-callouts": {
    n: 4, still: .99,
    html: () => `<div class="sx-light" aria-hidden="true"></div>
<div class="sx-prod" aria-hidden="true">${img("lamp", 900, "sx-lamp", "", "&h=1100")}
  <i class="sx-dot" style="--i:0;left:58%;top:24%"></i><i class="sx-dot" style="--i:1;left:24%;top:44%"></i><i class="sx-dot" style="--i:2;left:30%;top:88%"></i></div>
<ol class="sx-calls" aria-hidden="true"><li style="--i:0;top:150px"><b>Steel shade</b>powder-coated, 22 cm</li><li style="--i:1;top:330px"><b>Spring arm</b>three joints, holds any angle</li><li style="--i:2;top:560px"><b>Weighted base</b>cast iron, 2.4 kg</li></ol>
<div class="sx-copy">
  <p class="sx-mono">Lahore Lamp Co. · No. 4</p>
  ${ch([["01", "The shade", "Spun steel, powder-coated graphite."], ["02", "The arm", "Three sprung joints. It stays where you put it."], ["03", "The base", "Cast iron, so it never tips."], ["04", "Rs 24,500", "Warm 2700K bulb included. Delivered in Lahore in 3 days."]])}
  <a class="sx-btn sx-cta" href="#" style="background:#2b2925;color:#f1ece2">Add to bag →</a>
</div>`,
    css: `
.sx-orbit-callouts { color: #2b2925; }
.sx-orbit-callouts .sx-pin { background: #ebe4d8; }
.sx-orbit-callouts .sx-light { position: absolute; inset: 0; background: radial-gradient(40% 60% at calc(35% + var(--p) * 30%) 40%, rgba(255,250,240,.9), rgba(255,250,240,0) 70%); }
.sx-orbit-callouts .sx-prod { position: absolute; left: 470px; top: 50px; width: 520px; height: 640px; transform: translateY(calc((.5 - var(--p)) * 30px)) scale(calc(1 + var(--p) * .05)); transform-origin: 50% 80%; -webkit-mask: radial-gradient(closest-side, #000 72%, transparent); mask: radial-gradient(closest-side, #000 72%, transparent); }
.sx-orbit-callouts .sx-lamp { width: 100%; height: 100%; object-fit: cover; mix-blend-mode: multiply; filter: contrast(1.05); }
.sx-orbit-callouts .sx-dot { --t: clamp(0, calc((var(--p) * 4 - var(--i)) * 3), 1); position: absolute; width: 18px; height: 18px; margin: -9px 0 0 -9px; border-radius: 50%; background: #c8552c; box-shadow: 0 0 0 calc(var(--t) * 8px) rgba(200,85,44,.25); opacity: var(--t); }
.sx-orbit-callouts .sx-calls { position: absolute; left: 1000px; top: 0; list-style: none; margin: 0; padding: 0; }
.sx-orbit-callouts .sx-calls li { --t: clamp(0, calc((var(--p) * 4 - var(--i)) * 3), 1); position: absolute; left: 0; width: 230px; font-size: 14px; opacity: var(--t); transform: translateX(calc((1 - var(--t)) * 20px)); padding-top: 12px; border-top: 1.5px solid #c8552c; }
.sx-orbit-callouts .sx-calls b { display: block; font: 600 17px/1.2 "Instrument Sans", sans-serif; }
.sx-orbit-callouts .sx-copy { position: absolute; left: 80px; top: 200px; width: 340px; z-index: 3; }
.sx-orbit-callouts .sx-copy > .sx-mono { margin-bottom: 26px; opacity: .7; }
.sx-orbit-callouts .sx-ch b { font: 400 52px/1 Fraunces, Georgia, serif; letter-spacing: -.02em; }
.sx-orbit-callouts .sx-ch span { margin-top: 14px; font-size: 17px; opacity: .8; }
.sx-orbit-callouts .sx-cta { margin-top: 24px; }
.is-phone.sx-orbit-callouts .sx-prod { left: 60px; top: 20px; width: 255px; height: 314px; }
.is-phone.sx-orbit-callouts .sx-calls { left: 20px; top: 350px; width: 335px; }
.is-phone.sx-orbit-callouts .sx-calls li { position: relative; top: auto !important; width: auto; margin-bottom: 10px; padding-top: 8px; font-size: 13px; opacity: 1; transform: none; }
.is-phone.sx-orbit-callouts .sx-calls b { display: inline; font-size: 15px; margin-right: 6px; }
.is-phone.sx-orbit-callouts .sx-copy { left: 20px; right: 20px; top: 556px; width: auto; }
.is-phone.sx-orbit-callouts .sx-copy > .sx-mono, .is-phone.sx-orbit-callouts .sx-ch { display: none; }
.is-phone.sx-orbit-callouts .sx-cta { opacity: 1; transform: none; width: 100%; margin: 0; }`,
  },

  // ------------------------------------------------------------------ colourway-sync
  "colourway-sync": {
    n: 4, still: 0,
    html: () => `<p class="sx-big" aria-hidden="true"><span>FALSA &amp; BEET</span><span>MANGO LASSI</span><span>MATCHA OAT</span><span>CACAO DATE</span></p>
<div class="sx-glass" aria-hidden="true"><i class="sx-straw"></i><i class="sx-cup"><b></b></i><i class="sx-g1"></i><i class="sx-g2"></i><i class="sx-g3"></i></div>
<div class="sx-copy">
  <p class="sx-mono">Blend Bar · DHA Karachi</p>
  ${ch([["", "Falsa & Beet", "Falsa, beetroot, banana, a squeeze of lime."], ["", "Mango Lassi", "Chaunsa mango, yoghurt, cardamom."], ["", "Matcha Oat", "Ceremonial matcha, oat milk, dates."], ["", "Cacao Date", "Raw cacao, medjool dates, almond butter."]])}
  <div class="sx-chips" role="group" aria-label="Colourway">${[["Falsa", "#8a2c63"], ["Mango", "#f2a531"], ["Matcha", "#7f9f4e"], ["Cacao", "#6b4632"]].map(([n, c], i) => `<button class="sx-chip" type="button" data-go="${i}" aria-pressed="${i ? "false" : "true"}" style="--c:${c}"><i></i><span>${n}</span></button>`).join("")}</div>
  <p class="sx-price">Rs 690 · 400 ml</p>
</div>`,
    css: `
.sx-colourway-sync { --c: #8a2c63; --bg: #f7dce9; --ink: #3d1029; color: var(--ink); }
.sx-colourway-sync[data-step="1"] { --c: #f2a531; --bg: #fff0cf; --ink: #5a3600; }
.sx-colourway-sync[data-step="2"] { --c: #7f9f4e; --bg: #e8f1d8; --ink: #283a12; }
.sx-colourway-sync[data-step="3"] { --c: #6b4632; --bg: #efe1d4; --ink: #3a2216; }
.sx-colourway-sync .sx-pin { background: var(--bg); transition: background-color .45s; }
.sx-colourway-sync .sx-big { position: absolute; left: 0; right: 0; top: 70px; display: grid; text-align: center; font: 900 150px/1 Archivo, sans-serif; font-stretch: 118%; letter-spacing: -.04em; color: var(--c); opacity: .16; }
.sx-colourway-sync .sx-big span { grid-area: 1 / 1; opacity: 0; transition: opacity .4s; white-space: nowrap; }
.sx-colourway-sync[data-step="0"] .sx-big span:nth-child(1), .sx-colourway-sync[data-step="1"] .sx-big span:nth-child(2), .sx-colourway-sync[data-step="2"] .sx-big span:nth-child(3), .sx-colourway-sync[data-step="3"] .sx-big span:nth-child(4) { opacity: 1; }
.sx-colourway-sync .sx-glass { position: absolute; left: 470px; top: 130px; width: 340px; height: 520px; }
.sx-colourway-sync .sx-glass > * { position: absolute; display: block; }
.sx-colourway-sync .sx-cup { left: 70px; top: 120px; width: 200px; height: 360px; clip-path: polygon(0 0, 100% 0, 88% 100%, 12% 100%); background: rgba(255,255,255,.45); }
.sx-colourway-sync .sx-cup b { position: absolute; left: 0; right: 0; bottom: 0; height: 88%; background: linear-gradient(90deg, rgba(0,0,0,.12), rgba(255,255,255,.28) 30%, rgba(0,0,0,0) 45%, rgba(0,0,0,.14)), var(--c); transition: background-color .45s; }
.sx-colourway-sync .sx-straw { left: 170px; top: 20px; width: 16px; height: 200px; border-radius: 8px; background: repeating-linear-gradient(-45deg, #fff 0 8px, var(--c) 8px 16px); transform: rotate(14deg); transition: background .45s; }
.sx-colourway-sync .sx-g1 { left: 0; top: 380px; width: 70px; height: 70px; border-radius: 50%; background: radial-gradient(circle at 35% 30%, rgba(255,255,255,.6), var(--c) 60%); transform: translateY(calc((.5 - var(--p)) * 120px)); transition: background .45s; }
.sx-colourway-sync .sx-g2 { left: 290px; top: 160px; width: 46px; height: 46px; border-radius: 50%; background: radial-gradient(circle at 35% 30%, rgba(255,255,255,.6), var(--c) 60%); transform: translateY(calc((.5 - var(--p)) * 220px)); transition: background .45s; }
.sx-colourway-sync .sx-g3 { left: 280px; top: 420px; width: 80px; height: 40px; border-radius: 0 100% 0 100%; background: #5e9b4a; transform: translateY(calc((.5 - var(--p)) * 80px)) rotate(-20deg); }
.sx-colourway-sync .sx-copy { position: absolute; left: 880px; top: 210px; width: 340px; z-index: 3; }
.sx-colourway-sync .sx-copy > .sx-mono { margin-bottom: 22px; opacity: .7; }
.sx-colourway-sync .sx-ch em { display: none; }
.sx-colourway-sync .sx-ch b { font: 800 42px/1 Archivo, sans-serif; letter-spacing: -.02em; }
.sx-colourway-sync .sx-ch span { margin-top: 12px; font-size: 17px; }
.sx-colourway-sync .sx-chips { margin-top: 26px; }
.sx-colourway-sync .sx-chip { --on: var(--bg); }
.sx-colourway-sync .sx-price { margin-top: 20px !important; font: 600 18px/1 "Instrument Sans", sans-serif; }
.is-phone.sx-colourway-sync .sx-big { font-size: 62px; top: 40px; }
.is-phone.sx-colourway-sync .sx-glass { left: 70px; top: 40px; transform: scale(.66); transform-origin: 0 0; }
.is-phone.sx-colourway-sync .sx-copy { left: 20px; right: 20px; top: 400px; width: auto; }
.is-phone.sx-colourway-sync .sx-copy > .sx-mono { display: none; }
.is-phone.sx-colourway-sync .sx-ch b { font-size: 28px; }
.is-phone.sx-colourway-sync .sx-ch span { font-size: 15px; margin-top: 6px; }
.is-phone.sx-colourway-sync .sx-chips { margin-top: 14px; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 6px; }
.is-phone.sx-colourway-sync .sx-chip { padding: 0 6px; gap: 5px; font-size: 12.5px; justify-content: center; }
.is-phone.sx-colourway-sync .sx-chip i { width: 10px; height: 10px; flex: none; }
.is-phone.sx-colourway-sync .sx-price { margin-top: 14px !important; }`,
    js: `{
  init(r) { r.root.querySelectorAll('[data-go]').forEach((b) => b.addEventListener('click', () => r.manualSet((+b.dataset.go + .5) / r.n))); },
  update(r) { r.root.querySelectorAll('[data-go]').forEach((b) => b.setAttribute('aria-pressed', String(+b.dataset.go === r.step))); }
}`,
  },

  // ------------------------------------------------------------------ configurator-steps
  "configurator-steps": {
    n: 1, still: 0, tap: true,
    html: () => `<div class="sx-head"><p class="sx-mono">Safar e7 · electric saloon (demo)</p><p class="sx-total" aria-live="polite">Rs <b>9,250,000</b></p></div>
<div class="sx-tabs" role="tablist" aria-label="Build">${["Colour", "Wheels", "Interior", "Summary"].map((t, i) => `<button type="button" role="tab" data-tab="${i}" aria-selected="${i ? "false" : "true"}">${t}</button>`).join("")}</div>
<div class="sx-car" aria-hidden="true"><svg viewBox="0 0 640 240"><path class="sx-body" d="M40 170 C40 140 70 128 110 124 L190 92 C220 78 260 70 330 70 C400 70 440 80 480 104 L540 128 C580 134 604 146 606 172 L606 186 C606 194 600 198 592 198 L52 198 C44 198 40 192 40 184 Z"/><path d="M205 100 L240 84 C262 76 300 74 330 74 L330 122 L196 122 Z" fill="#1d2530" opacity=".85"/><path d="M342 74 C392 74 428 82 462 104 L478 122 L342 122 Z" fill="#1d2530" opacity=".85"/><rect x="40" y="186" width="566" height="8" rx="4" fill="rgba(0,0,0,.2)"/>${[150, 490].map((x) => `<g class="sx-wheel" transform="translate(${x} 196)"><circle r="44" fill="#1a1c1f"/><circle r="31" class="sx-rim"/><g class="sx-spokes">${[0, 72, 144, 216, 288].map((a) => `<rect x="-3.5" y="-30" width="7" height="27" rx="3" transform="rotate(${a})"/>`).join("")}</g><circle r="7" fill="#2a2d31"/></g>`).join("")}</svg><div class="sx-cabin"><i class="sx-seat"></i><i class="sx-seat"></i><span class="sx-mono">Interior</span></div></div>
<div class="sx-panel">
  <div class="sx-opts" data-pane="0">${[["Glacier Blue", "#5d86a8", 0], ["Graphite", "#3b3f45", 0], ["Pearl White", "#e9e8e3", 150000], ["Desert Sand", "#c7a77c", 150000]].map(([n, c, x], i) => `<button type="button" class="sx-opt" data-k="paint" data-i="${i}" data-x="${x}" data-c="${c}" aria-pressed="${i ? "false" : "true"}"><i style="background:${c}"></i><b>${n}</b><small>${x ? "+ Rs " + x.toLocaleString("en-US") : "Included"}</small></button>`).join("")}</div>
  <div class="sx-opts" data-pane="1" hidden>${[["18-inch aero", 0, "aero"], ["19-inch two-tone", 220000, "two"], ["20-inch sport", 380000, "sport"]].map(([n, x, w], i) => `<button type="button" class="sx-opt" data-k="wheel" data-i="${i}" data-x="${x}" data-w="${w}" aria-pressed="${i ? "false" : "true"}"><b>${n}</b><small>${x ? "+ Rs " + x.toLocaleString("en-US") : "Included"}</small></button>`).join("")}</div>
  <div class="sx-opts" data-pane="2" hidden>${[["Charcoal fabric", "#3a3a3c", 0], ["Tan leather", "#a8693e", 320000], ["Stone vegan", "#cfc6b8", 180000]].map(([n, c, x], i) => `<button type="button" class="sx-opt" data-k="trim" data-i="${i}" data-x="${x}" data-c="${c}" aria-pressed="${i ? "false" : "true"}"><i style="background:${c}"></i><b>${n}</b><small>${x ? "+ Rs " + x.toLocaleString("en-US") : "Included"}</small></button>`).join("")}</div>
  <div class="sx-opts sx-sum" data-pane="3" hidden><p data-sum></p><a class="sx-btn" href="#" style="background:#13171c;color:#fff">Book a test drive →</a></div>
  <div class="sx-nav"><button type="button" class="sx-chip" data-step-btn="-1">Back</button><button type="button" class="sx-chip" data-step-btn="1">Next</button></div>
</div>`,
    css: `
.sx-configurator-steps { color: #13171c; --paint: #5d86a8; --trim: #3a3a3c; }
.sx-configurator-steps .sx-pin { background: linear-gradient(#f1f2f0, #dfe1de); }
.sx-configurator-steps .sx-head { position: absolute; left: 70px; top: 56px; right: 70px; display: flex; justify-content: space-between; align-items: baseline; }
.sx-configurator-steps .sx-total { font: 600 22px/1 "Instrument Sans", sans-serif; }
.sx-configurator-steps .sx-total b { font: 700 34px/1 "Bricolage Grotesque", sans-serif; }
.sx-configurator-steps .sx-tabs { position: absolute; left: 70px; top: 104px; display: flex; gap: 4px; background: rgba(0,0,0,.06); border-radius: 999px; padding: 4px; }
.sx-configurator-steps .sx-tabs button { min-height: 44px; padding: 0 20px; border: 0; border-radius: 999px; background: transparent; font: 500 15px/1 "Instrument Sans", sans-serif; cursor: pointer; color: inherit; }
.sx-configurator-steps .sx-tabs [aria-selected="true"] { background: #13171c; color: #fff; }
.sx-configurator-steps .sx-car { position: absolute; left: 40px; top: 210px; width: 780px; height: 300px; }
.sx-configurator-steps .sx-car svg { width: 100%; height: auto; overflow: visible; }
.sx-configurator-steps .sx-body { fill: var(--paint); transition: fill .4s; }
.sx-configurator-steps .sx-rim { fill: #b9bdc2; }
.sx-configurator-steps .sx-spokes rect { fill: #e6e8ea; }
.sx-configurator-steps[data-wheel="two"] .sx-rim { fill: #2a2d31; } .sx-configurator-steps[data-wheel="two"] .sx-spokes rect { fill: #d5d8dc; width: 9px; }
.sx-configurator-steps[data-wheel="sport"] .sx-rim { fill: #1b1d20; } .sx-configurator-steps[data-wheel="sport"] .sx-spokes rect { fill: #c9a14a; width: 5px; }
.sx-configurator-steps[data-wheel="sport"] .sx-wheel circle:first-child { r: 46; }
.sx-configurator-steps .sx-cabin { position: absolute; inset: 0 60px 40px; border-radius: 24px; background: linear-gradient(#20262d, #10141a); opacity: 0; transition: opacity .4s; display: flex; align-items: flex-end; justify-content: center; gap: 30px; padding-bottom: 40px; color: #fff; }
.sx-configurator-steps[data-tab="2"] .sx-cabin { opacity: 1; }
.sx-configurator-steps .sx-cabin .sx-mono { position: absolute; left: 24px; top: 20px; opacity: .6; }
.sx-configurator-steps .sx-seat { width: 150px; height: 180px; border-radius: 40px 40px 18px 18px; background: linear-gradient(90deg, rgba(0,0,0,.25), rgba(255,255,255,.12) 40%, rgba(0,0,0,.2)), var(--trim); transition: background-color .4s; box-shadow: 0 -40px 0 -10px var(--trim); }
.sx-configurator-steps .sx-panel { position: absolute; left: 860px; top: 200px; width: 360px; }
.sx-configurator-steps .sx-opts { display: grid; gap: 8px; }
.sx-configurator-steps .sx-opts[hidden] { display: none; }
.sx-configurator-steps .sx-opt { display: grid; grid-template-columns: auto 1fr; grid-template-rows: auto auto; column-gap: 12px; align-items: center; text-align: left; min-height: 56px; padding: 8px 14px; border-radius: 12px; border: 1.5px solid rgba(0,0,0,.14); background: rgba(255,255,255,.6); cursor: pointer; font: inherit; color: inherit; }
.sx-configurator-steps .sx-opt i { grid-row: 1 / 3; width: 26px; height: 26px; border-radius: 50%; box-shadow: inset 0 0 0 1px rgba(0,0,0,.2); }
.sx-configurator-steps .sx-opt b { font-weight: 600; font-size: 15px; } .sx-configurator-steps .sx-opt small { grid-column: 2; font-size: 13px; opacity: .65; }
.sx-configurator-steps .sx-opt:not(:has(i)) b, .sx-configurator-steps .sx-opt:not(:has(i)) small { grid-column: 1 / -1; }
.sx-configurator-steps .sx-opt[aria-pressed="true"] { border-color: #13171c; background: #fff; box-shadow: inset 0 0 0 1px #13171c; }
.sx-configurator-steps .sx-sum p { font-size: 15px; line-height: 1.6; margin-bottom: 14px; }
.sx-configurator-steps .sx-nav { display: flex; justify-content: space-between; margin-top: 18px; }
.is-phone.sx-configurator-steps .sx-head { left: 18px; right: 18px; top: 22px; display: block; }
.is-phone.sx-configurator-steps .sx-total { margin-top: 6px; font-size: 16px; } .is-phone.sx-configurator-steps .sx-total b { font-size: 26px; }
.is-phone.sx-configurator-steps .sx-car { left: 6px; top: 100px; width: 363px; height: 150px; }
.is-phone.sx-configurator-steps .sx-cabin { inset: 0 0 10px; padding-bottom: 12px; gap: 14px; } .is-phone.sx-configurator-steps .sx-seat { width: 70px; height: 86px; }
.is-phone.sx-configurator-steps .sx-tabs { left: 12px; right: 12px; top: 262px; } .is-phone.sx-configurator-steps .sx-tabs button { flex: 1; padding: 0 4px; font-size: 13px; }
.is-phone.sx-configurator-steps .sx-panel { left: 12px; right: 12px; top: 324px; width: auto; }
.is-phone.sx-configurator-steps .sx-opts { grid-template-columns: 1fr 1fr; }
.is-phone.sx-configurator-steps .sx-opt { padding: 6px 10px; min-height: 52px; } .is-phone.sx-configurator-steps .sx-opt b { font-size: 13px; } .is-phone.sx-configurator-steps .sx-opt small { font-size: 11.5px; }
.is-phone.sx-configurator-steps .sx-sum { grid-template-columns: 1fr; }`,
    js: `{
  init(r) {
    const R = r.root, st = { paint: 0, wheel: 0, trim: 0 }, base = 9250000; let tab = 0;
    const fmt = (n) => n.toLocaleString('en-US');
    const total = () => [...R.querySelectorAll('.sx-opt[aria-pressed="true"]')].reduce((s, b) => s + +b.dataset.x, base);
    const show = (t) => { tab = Math.max(0, Math.min(3, t)); R.dataset.tab = tab;
      R.querySelectorAll('[data-tab]').forEach((b) => b.setAttribute('aria-selected', String(+b.dataset.tab === tab)));
      R.querySelectorAll('[data-pane]').forEach((p) => { p.hidden = +p.dataset.pane !== tab; });
      const names = ['paint', 'wheel', 'trim'].map((k) => R.querySelector('.sx-opt[data-k="' + k + '"][aria-pressed="true"] b').textContent);
      R.querySelector('[data-sum]').textContent = names.join(' · ') + '. Total Rs ' + fmt(total()) + ', on the road in Islamabad.'; };
    R.querySelectorAll('[data-tab]').forEach((b) => b.addEventListener('click', () => show(+b.dataset.tab)));
    R.querySelectorAll('[data-step-btn]').forEach((b) => b.addEventListener('click', () => show(tab + +b.dataset.stepBtn)));
    R.querySelectorAll('.sx-opt').forEach((b) => b.addEventListener('click', () => {
      R.querySelectorAll('.sx-opt[data-k="' + b.dataset.k + '"]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      if (b.dataset.k === 'paint') R.style.setProperty('--paint', b.dataset.c);
      if (b.dataset.k === 'trim') R.style.setProperty('--trim', b.dataset.c);
      if (b.dataset.k === 'wheel') R.dataset.wheel = b.dataset.w;
      R.querySelector('.sx-total b').textContent = fmt(total()); show(tab);
    }));
    R.dataset.wheel = 'aero'; show(0);
  }
}`,
  },

  // ------------------------------------------------------------------ video-scrub (canvas)
  "video-scrub": {
    n: 3, still: .62,
    html: () => `<canvas class="sx-cv" aria-hidden="true"></canvas><div class="sx-scrim" aria-hidden="true"></div>
<div class="sx-copy">
  <p class="sx-mono">Gulberg Cold Brew · frame <b class="sx-fn">01</b> / <span class="sx-fN">72</span></p>
  ${ch([["", "Single origin, Guji.", "Washed Ethiopian beans, roasted light on Tuesdays."], ["", "Brewed cold for 18 hours.", "Never heated, so it comes out sweet, not bitter."], ["", "Rs 650, poured to order.", "In the café on MM Alam Road, or a litre to take home."]])}
</div>
<div class="sx-bar" aria-hidden="true"><i></i></div>`,
    css: `
.sx-video-scrub { color: #f6ecdd; }
.sx-video-scrub .sx-pin { background: #1c130d; }
.sx-video-scrub .sx-cv { position: absolute; inset: 0; width: 100%; height: 100%; }
.sx-video-scrub .sx-scrim { position: absolute; inset: 0; background: linear-gradient(90deg, rgba(20,12,6,.85), rgba(20,12,6,0) 55%); }
.sx-video-scrub .sx-copy { position: absolute; left: 80px; bottom: 110px; width: 470px; }
.sx-video-scrub .sx-copy > .sx-mono { margin-bottom: 22px; opacity: .7; }
.sx-video-scrub .sx-ch em { display: none; }
.sx-video-scrub .sx-ch b { font: 400 58px/1 Fraunces, Georgia, serif; letter-spacing: -.02em; }
.sx-video-scrub .sx-ch span { margin-top: 14px; font-size: 18px; opacity: .8; }
.sx-video-scrub .sx-bar { position: absolute; left: 80px; right: 80px; bottom: 56px; height: 2px; background: rgba(246,236,221,.2); }
.sx-video-scrub .sx-bar i { display: block; height: 100%; background: #f6ecdd; transform-origin: 0 0; transform: scaleX(var(--p)); }
.is-phone.sx-video-scrub .sx-scrim { background: linear-gradient(0deg, rgba(20,12,6,.92) 30%, rgba(20,12,6,0) 62%); }
.is-phone.sx-video-scrub .sx-copy { left: 22px; right: 22px; bottom: 60px; width: auto; }
.is-phone.sx-video-scrub .sx-ch b { font-size: 34px; }
.is-phone.sx-video-scrub .sx-ch span { font-size: 15px; margin-top: 8px; }
.is-phone.sx-video-scrub .sx-bar { left: 22px; right: 22px; bottom: 32px; }`,
    js: `{
  init(r) {
    const cv = r.root.querySelector('.sx-cv'), dpr = Math.min(2, devicePixelRatio || 1);
    r.W = r.phone ? 375 : 1280; r.H = r.phone ? 667 : 720; cv.width = r.W * dpr; cv.height = r.H * dpr;
    r.ctx = cv.getContext('2d'); r.ctx.scale(dpr, dpr); r.N = r.phone ? 36 : 72; r.frame = -1;
    r.root.querySelector('.sx-fN').textContent = r.N;
    r.ice = [[-38, 40, 52, .3], [18, 30, 48, -.4], [-10, 90, 50, .15], [30, 100, 44, .6]];
  },
  update(r, p) {
    const f = Math.round(p * (r.N - 1)); if (f === r.frame) return; r.frame = f;
    r.root.querySelector('.sx-fn').textContent = String(f + 1).padStart(2, '0');
    const t = f / (r.N - 1), c = r.ctx, W = r.W, H = r.H, ph = r.phone;
    const cx = ph ? W / 2 : W * .68, base = ph ? H * .58 : H * .88, gw = ph ? 120 : 190, gh = ph ? 230 : 380, top = base - gh;
    const bg = c.createRadialGradient(cx, base - gh * .5, 40, cx, base - gh * .5, W * .7); bg.addColorStop(0, '#6b4a2e'); bg.addColorStop(.6, '#2a1b11'); bg.addColorStop(1, '#160e08');
    c.fillStyle = bg; c.fillRect(0, 0, W, H);
    c.fillStyle = '#3b2617'; c.fillRect(0, base, W, H - base);
    c.fillStyle = 'rgba(0,0,0,.35)'; c.beginPath(); c.ellipse(cx, base + 6, gw * .62, 12, 0, 0, 7); c.fill();
    const lvl = Math.min(1, Math.max(0, (t - .08) / .75)), ly = base - 8 - lvl * (gh - 40);
    c.save(); c.beginPath(); c.moveTo(cx - gw / 2, top); c.lineTo(cx + gw / 2, top); c.lineTo(cx + gw * .42, base - 4); c.lineTo(cx - gw * .42, base - 4); c.closePath(); c.clip();
    c.fillStyle = 'rgba(255,255,255,.06)'; c.fillRect(cx - gw, top, gw * 2, gh);
    const lg = c.createLinearGradient(0, ly, 0, base); lg.addColorStop(0, '#5a3418'); lg.addColorStop(1, '#2a160a');
    c.fillStyle = lg; c.beginPath(); c.moveTo(cx - gw, ly);
    for (let x = -gw; x <= gw; x += 8) c.lineTo(cx + x, ly + Math.sin(x / 14 + t * 30) * (lvl < 1 ? 4 : 1.5));
    c.lineTo(cx + gw, base); c.lineTo(cx - gw, base); c.closePath(); c.fill();
    r.ice.forEach(([dx, dy, s, a]) => { const k = ph ? .63 : 1; const y = Math.min(base - 30 - dy * k, Math.max(top + 20, ly - s * k * .3 - dy * k * .2 + 30 * k));
      c.save(); c.translate(cx + dx * k, y); c.rotate(a + t * .3); c.fillStyle = 'rgba(235,240,245,.38)'; c.strokeStyle = 'rgba(255,255,255,.6)'; c.lineWidth = 1.5; c.beginPath(); c.roundRect(-s * k / 2, -s * k / 2, s * k, s * k, 8); c.fill(); c.stroke(); c.restore(); });
    c.restore();
    c.strokeStyle = 'rgba(255,255,255,.35)'; c.lineWidth = 2; c.beginPath(); c.moveTo(cx - gw / 2, top); c.lineTo(cx - gw * .42, base - 4); c.lineTo(cx + gw * .42, base - 4); c.lineTo(cx + gw / 2, top); c.stroke();
    c.fillStyle = 'rgba(255,255,255,.16)'; c.fillRect(cx - gw * .36, top + 16, 8, gh - 40);
    if (t > .04 && t < .86) { const sw = (ph ? 9 : 14) * Math.sin(Math.min(1, (t - .04) * 8) * Math.PI / 2) * (t > .78 ? (.86 - t) / .08 : 1);
      const sg = c.createLinearGradient(cx - sw, 0, cx + sw, 0); sg.addColorStop(0, '#3a1f0c'); sg.addColorStop(.5, '#8a5428'); sg.addColorStop(1, '#3a1f0c');
      c.fillStyle = sg; c.fillRect(cx + 10 - sw / 2, 0, sw, ly - 0); }
    c.fillStyle = 'rgba(255,220,170,.06)'; for (let i = 0; i < 14; i++) { c.beginPath(); c.arc((i * 97 + f * 3) % W, (i * 53) % (H * .6), 2, 0, 7); c.fill(); }
  }
}`,
  },

  // ------------------------------------------------------------------ pour-fill
  "pour-fill": {
    n: 3, still: 1,
    html: () => `<svg class="sx-bottle" viewBox="0 0 260 420" aria-hidden="true"><defs><clipPath id="sxbc-ID"><path d="M40 150 Q40 120 70 120 L190 120 Q220 120 220 150 L220 380 Q220 404 196 404 L64 404 Q40 404 40 380 Z"/></clipPath><linearGradient id="sxbl-ID" x1="0" x2="1"><stop offset="0" stop-color="#7a3b0c"/><stop offset=".35" stop-color="#d98a2b"/><stop offset=".55" stop-color="#f2b453"/><stop offset="1" stop-color="#8a4510"/></linearGradient></defs>
  <rect x="104" y="40" width="52" height="64" rx="6" fill="#1d1a17"/><rect x="96" y="96" width="68" height="28" rx="6" fill="#2a2622"/>
  <g clip-path="url(#sxbc-ID)"><rect x="0" y="0" width="260" height="420" fill="rgba(255,255,255,.18)"/><g class="sx-liq"><path class="sx-wave" d="M-260 10 Q-227 0 -195 10 T-130 10 T-65 10 T0 10 T65 10 T130 10 T195 10 T260 10 T325 10 T390 10 T455 10 T520 10 L520 420 L-260 420 Z" fill="url(#sxbl-ID)"/></g></g>
  <path d="M40 150 Q40 120 70 120 L190 120 Q220 120 220 150 L220 380 Q220 404 196 404 L64 404 Q40 404 40 380 Z" fill="none" stroke="rgba(255,255,255,.75)" stroke-width="3"/>
  <rect x="58" y="150" width="10" height="220" rx="5" fill="rgba(255,255,255,.45)"/><text x="130" y="300" text-anchor="middle" font-family="Bodoni Moda, serif" font-size="26" fill="rgba(40,20,5,.75)" letter-spacing="3">OUDH Nº7</text></svg>
<div class="sx-copy">
  <p class="sx-mono">Dar-ul-Itr · Androon Lahore</p>
  ${ch([["01", "30 ml of oud oil", "Distilled in Assam, the heart of the blend."], ["02", "Aged six months", "In glass, in the dark, under the shop."], ["03", "100 ml · Rs 14,500", "Hand-filled, numbered, wrapped in muslin."]])}
  <a class="sx-btn sx-cta" href="#" style="background:#2a1a0d;color:#f6e7cf">Add to bag →</a>
</div>`,
    css: `
.sx-pour-fill { color: #2a1a0d; }
.sx-pour-fill .sx-pin { background: radial-gradient(50% 70% at 70% 55%, #f3e6d1, #e2cfb2 75%); }
.sx-pour-fill .sx-bottle { position: absolute; left: 700px; top: 120px; width: 310px; height: 500px; overflow: visible; filter: drop-shadow(0 40px 40px rgba(90,50,10,.25)); }
.sx-pour-fill .sx-liq { transform: translateY(calc(404px - var(--p) * 250px)); }
.sx-pour-fill .sx-wave { animation: sx-wave 3s linear infinite; animation-play-state: paused; }
.sx-on .sx-pour-fill .sx-wave, .sx-pour-fill.sx-on .sx-wave { animation-play-state: running; }
@keyframes sx-wave { to { transform: translateX(130px); } }
.sx-pour-fill .sx-copy { position: absolute; left: 90px; top: 220px; width: 440px; }
.sx-pour-fill .sx-copy > .sx-mono { margin-bottom: 26px; opacity: .7; }
.sx-pour-fill .sx-ch b { font: 400 56px/1 "Bodoni Moda", Georgia, serif; letter-spacing: -.02em; }
.sx-pour-fill .sx-ch span { margin-top: 14px; font-size: 18px; opacity: .8; }
.sx-pour-fill .sx-cta { margin-top: 26px; }
.is-phone.sx-pour-fill .sx-bottle { left: 100px; top: 30px; width: 175px; height: 282px; }
.is-phone.sx-pour-fill .sx-copy { left: 22px; right: 22px; top: 360px; width: auto; }
.is-phone.sx-pour-fill .sx-ch b { font-size: 34px; }
.is-phone.sx-pour-fill .sx-ch span { font-size: 16px; margin-top: 8px; }
.is-phone.sx-pour-fill .sx-cta { width: 100%; margin-top: 16px; }
@media (prefers-reduced-motion: reduce) { .sx-pour-fill .sx-wave { animation: none; } }
.is-still.sx-pour-fill .sx-wave { animation: none; }`,
  },

  // ------------------------------------------------------------------ mist-reveal
  "mist-reveal": {
    n: 4, still: 1,
    html: () => `<div class="sx-glow" aria-hidden="true"></div>
<div class="sx-bot" aria-hidden="true"><i class="sx-cap"></i><i class="sx-neck"></i><i class="sx-body"><b>AMBAR</b></i><i class="sx-shade"></i></div>
<div class="sx-mist" aria-hidden="true"><i style="--d:1;left:420px;top:180px;width:620px;height:300px"></i><i style="--d:-1.4;left:520px;top:340px;width:520px;height:280px"></i><i style="--d:.8;left:380px;top:420px;width:700px;height:260px"></i><i style="--d:-.6;left:600px;top:120px;width:420px;height:260px"></i></div>
<div class="sx-copy">
  <p class="sx-mono">Attar House · 12 ml</p>
  ${ch([["Top", "Bergamot and pink pepper", "Bright for the first ten minutes."], ["Heart", "Rose of Taif", "Hand-picked at dawn in April."], ["Base", "Oud and amber", "Still there the next morning."], ["", "Ambar · Rs 9,800", "Alcohol-free, in a cut-glass bottle."]])}
  <a class="sx-btn sx-cta" href="#" style="background:#e9c77b;color:#1a120a">Add to bag →</a>
</div>`,
    css: `
.sx-mist-reveal { color: #efe4d0; }
.sx-mist-reveal .sx-pin { background: #120d09; }
.sx-mist-reveal .sx-glow { position: absolute; left: 520px; top: 80px; width: 520px; height: 560px; background: radial-gradient(closest-side, rgba(233,160,70,.35), rgba(233,160,70,0)); opacity: calc(.2 + var(--p) * .8); }
.sx-mist-reveal .sx-bot { position: absolute; left: 690px; top: 150px; width: 180px; height: 440px; }
.sx-mist-reveal .sx-bot > i { position: absolute; display: block; }
.sx-mist-reveal .sx-cap { left: 58px; top: 0; width: 64px; height: 92px; border-radius: 32px 32px 8px 8px; background: linear-gradient(90deg, #7a5a22, #f1d58b 40%, #b8913f 60%, #6e5020); }
.sx-mist-reveal .sx-neck { left: 70px; top: 88px; width: 40px; height: 40px; background: linear-gradient(90deg, #6b3a12, #d79a4a, #6b3a12); }
.sx-mist-reveal .sx-body { left: 0; top: 126px; width: 180px; height: 310px; clip-path: polygon(22% 0, 78% 0, 100% 18%, 100% 92%, 86% 100%, 14% 100%, 0 92%, 0 18%); background: linear-gradient(90deg, #5c2a08, #c06a1c 22%, #f6b45a 38%, #d0782a 52%, #8a420f 74%, #4a2006); display: grid; place-items: center; }
.sx-mist-reveal .sx-body::after { content: ""; position: absolute; inset: 0; background: linear-gradient(120deg, transparent 40%, rgba(255,255,255,.28) 46%, transparent 52%); transform: translateX(calc((var(--p) - .5) * 160px)); }
.sx-mist-reveal .sx-bot > .sx-body { display: grid; }
.sx-mist-reveal .sx-body b { font: 400 22px/1 "Bodoni Moda", serif; letter-spacing: .3em; color: rgba(40,18,4,.7); padding-left: .3em; }
.sx-mist-reveal .sx-shade { inset: 0; background: #120d09; opacity: calc(.82 - var(--p) * 1.1); }
.sx-mist-reveal .sx-mist i { position: absolute; display: block; border-radius: 50%; background: radial-gradient(closest-side, rgba(235,225,210,.55), rgba(235,225,210,0)); opacity: clamp(0, calc(1 - var(--p) * 1.35), 1); transform: translateX(calc(var(--p) * var(--d) * 420px)); }
.sx-mist-reveal .sx-copy { position: absolute; left: 90px; top: 220px; width: 400px; z-index: 3; }
.sx-mist-reveal .sx-copy > .sx-mono { margin-bottom: 26px; opacity: .65; }
.sx-mist-reveal .sx-ch b { font: 400 50px/1.02 "Bodoni Moda", Georgia, serif; letter-spacing: -.01em; }
.sx-mist-reveal .sx-ch span { margin-top: 14px; font-size: 17px; opacity: .75; }
.sx-mist-reveal .sx-cta { margin-top: 26px; }
.is-phone.sx-mist-reveal .sx-glow { left: 20px; top: 0; width: 335px; height: 380px; }
.is-phone.sx-mist-reveal .sx-bot { left: 118px; top: 30px; transform: scale(.72); transform-origin: 50% 0; }
.is-phone.sx-mist-reveal .sx-mist { position: absolute; left: -330px; top: -60px; transform: scale(.6); transform-origin: 50% 0; width: 1280px; height: 700px; }
.is-phone.sx-mist-reveal .sx-copy { left: 22px; right: 22px; top: 400px; width: auto; }
.is-phone.sx-mist-reveal .sx-ch b { font-size: 32px; }
.is-phone.sx-mist-reveal .sx-ch span { font-size: 15px; margin-top: 8px; }
.is-phone.sx-mist-reveal .sx-cta { width: 100%; margin-top: 16px; }`,
  },

  // ------------------------------------------------------------------ unbox-lift
  "unbox-lift": {
    n: 5, still: 1,
    html: () => `<div class="sx-art" aria-hidden="true">
  <i class="sx-boxb"></i><i class="sx-jar"><b>NOOR</b><small>night serum</small></i><i class="sx-boxf"><b>noor</b></i>
  <i class="sx-it sx-cable" style="--i:0;--x:-300px;--y:-40px"></i><i class="sx-it sx-pouch" style="--i:1;--x:290px;--y:-80px"></i><i class="sx-it sx-card" style="--i:2;--x:300px;--y:90px"><b>Thank you, Ayesha</b></i>
  <i class="sx-lid"><b>noor</b></i>
</div>
<div class="sx-copy">
  <p class="sx-mono">Noor Skin · the night set</p>
  ${ch([["01", "The box", "Recycled board, tied with cotton."], ["02", "Night serum, 30 ml", "Bakuchiol and squalane. Glass with a dropper."], ["03", "Linen pouch", "For the serum when you travel."], ["04", "A handwritten card", "From Mahnoor, who packs every order."], ["05", "Rs 5,900", "Delivered in 2–4 days across Pakistan."]])}
  <a class="sx-btn sx-cta" href="#" style="background:#2b2620;color:#f4ede2">Add the set →</a>
</div>`,
    css: `
.sx-unbox-lift { color: #2b2620; }
.sx-unbox-lift .sx-pin { background: radial-gradient(60% 70% at 66% 60%, #f7f2ea, #e9e0d2 75%); }
.sx-unbox-lift .sx-art { position: absolute; left: 820px; top: 0; width: 0; height: 720px; --lid: clamp(0, calc(var(--p) * 5 / .8), 1); --up: clamp(0, calc((var(--p) * 5 - 1) / .8), 1); }
.sx-unbox-lift .sx-art > i { position: absolute; display: block; }
.sx-unbox-lift .sx-boxb { left: -170px; top: 380px; width: 340px; height: 40px; background: #a98962; border-radius: 4px; }
.sx-unbox-lift .sx-boxf { left: -180px; top: 400px; width: 360px; height: 190px; background: linear-gradient(90deg, #b89870, #d5b88f 30%, #c8a87d 70%, #a98962); border-radius: 4px; box-shadow: 0 40px 50px -30px rgba(60,40,10,.5); display: grid; place-items: center; }
.sx-unbox-lift .sx-boxf b, .sx-unbox-lift .sx-lid b { font: 400 30px/1 "Bodoni Moda", serif; color: rgba(60,40,15,.65); letter-spacing: .1em; }
.sx-unbox-lift .sx-lid { left: -186px; top: 360px; width: 372px; height: 60px; background: linear-gradient(90deg, #c2a27a, #dcc199 35%, #cdb086); border-radius: 4px; display: grid; place-items: center; transform: translate(calc(var(--lid) * 60px), calc(var(--lid) * -300px)) rotate(calc(var(--lid) * 14deg)); opacity: calc(1 - clamp(0, calc((var(--lid) - .7) * 3.3), 1)); box-shadow: 0 20px 30px -20px rgba(60,40,10,.5); }
.sx-unbox-lift .sx-jar { left: -48px; top: 270px; width: 96px; height: 170px; border-radius: 14px 14px 10px 10px; background: linear-gradient(90deg, #3b2a1e, #8a6a4c 30%, #c69d73 42%, #6b4e36 70%, #2f2118); display: grid; place-content: center; text-align: center; color: #f4e7d4; transform: translateY(calc(140px - var(--up) * 230px)); }
.sx-unbox-lift .sx-jar::before { content: ""; position: absolute; left: 30px; top: -46px; width: 36px; height: 50px; border-radius: 18px 18px 4px 4px; background: linear-gradient(90deg, #111, #444 40%, #111); }
.sx-unbox-lift .sx-art > .sx-jar, .sx-unbox-lift .sx-art > .sx-boxf, .sx-unbox-lift .sx-art > .sx-lid, .sx-unbox-lift .sx-art > .sx-card { display: grid; }
.sx-unbox-lift .sx-jar b { font: 400 16px/1 "Bodoni Moda", serif; letter-spacing: .2em; } .sx-unbox-lift .sx-jar small { font-size: 9px; letter-spacing: .1em; margin-top: 4px; text-transform: uppercase; }
.sx-unbox-lift .sx-it { --t: clamp(0, calc((var(--p) * 5 - 2 - var(--i)) / .7), 1); --e: calc(1 - (1 - var(--t)) * (1 - var(--t))); left: -40px; top: 360px; transform: translate(calc(var(--e) * var(--x)), calc(var(--e) * var(--y) + (1 - var(--e)) * 60px)) rotate(calc(var(--e) * 8deg)); opacity: min(1, calc(var(--t) * 4)); }
.sx-unbox-lift .sx-cable { width: 110px; height: 110px; border-radius: 50%; border: 10px double #d8cbb6; box-shadow: inset 0 0 0 12px #e7dcc9, inset 0 0 0 16px #cdbfa8; }
.sx-unbox-lift .sx-pouch { width: 130px; height: 150px; border-radius: 10px 10px 18px 18px; background: repeating-linear-gradient(0deg, rgba(0,0,0,.04) 0 2px, transparent 2px 5px), #e4dccd; box-shadow: inset 0 18px 0 -8px #d3c7b2; }
.sx-unbox-lift .sx-card { width: 150px; height: 100px; background: #fffdf8; box-shadow: 0 10px 20px -12px rgba(0,0,0,.4); display: grid; place-items: center; padding: 10px; }
.sx-unbox-lift .sx-card b { font: italic 400 17px/1.2 "Bodoni Moda", serif; text-align: center; color: #5a4632; }
.sx-unbox-lift .sx-copy { position: absolute; left: 90px; top: 210px; width: 400px; z-index: 3; }
.sx-unbox-lift .sx-copy > .sx-mono { margin-bottom: 26px; opacity: .7; }
.sx-unbox-lift .sx-ch b { font: 400 50px/1.02 "Bodoni Moda", Georgia, serif; letter-spacing: -.01em; }
.sx-unbox-lift .sx-ch span { margin-top: 14px; font-size: 17px; opacity: .8; }
.sx-unbox-lift .sx-cta { margin-top: 26px; }
.is-phone.sx-unbox-lift .sx-art { left: 187px; top: -150px; transform: scale(.6); transform-origin: 0 50%; }
.is-phone.sx-unbox-lift .sx-cable { --x: -230px !important; --y: -150px !important; } .is-phone.sx-unbox-lift .sx-pouch { --x: 200px !important; --y: -190px !important; } .is-phone.sx-unbox-lift .sx-card { --x: 150px !important; --y: 120px !important; }
.is-phone.sx-unbox-lift .sx-copy { left: 22px; right: 22px; top: 400px; width: auto; }
.is-phone.sx-unbox-lift .sx-ch b { font-size: 32px; }
.is-phone.sx-unbox-lift .sx-ch span { font-size: 15px; margin-top: 8px; }
.is-phone.sx-unbox-lift .sx-cta { width: 100%; margin-top: 16px; }`,
  },

  // ------------------------------------------------------------------ macro-zoom
  "macro-zoom": {
    n: 3, still: 0,
    html: () => `<div class="sx-zoom" aria-hidden="true">${img("bread", 1400, "sx-whole", "", "&h=800")}<img class="sx-macro" src="${photo("bread", 1400, "&rect=1180,1260,1000,560&h=788")}" alt="" loading="lazy" decoding="async"></div>
<div class="sx-copy">
  <p class="sx-mono">Khameer · sourdough, Islamabad</p>
  ${ch([["01", "The country loaf", "Rs 1,100 · baked at 4 am, Tuesday to Sunday."], ["02", "The crust", "Baked dark, 40 minutes at 250°, so it crackles."], ["03", "Stone-milled flour", "Whole wheat from a chakki in Chakwal, 48-hour ferment."]])}
</div>`,
    css: `
.sx-macro-zoom { color: #fbf3e6; }
.sx-macro-zoom .sx-pin { background: #241a12; }
.sx-macro-zoom .sx-zoom { position: absolute; inset: 0; overflow: hidden; --z1: clamp(0, calc(var(--p) * 1.6), 1); --z2: clamp(0, calc((var(--p) - .45) * 2.6), 1); }
.sx-macro-zoom .sx-whole { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; transform-origin: 66% 72%; transform: scale(calc(1 + var(--z1) * 1.3)); }
.sx-macro-zoom .sx-macro { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; clip-path: circle(calc(var(--z2) * 80%) at 50% 50%); transform: scale(calc(1.05 + var(--z2) * .12)); }
.sx-macro-zoom .sx-copy { position: absolute; left: 0; right: 0; bottom: 0; padding: 140px 80px 70px; background: linear-gradient(transparent, rgba(20,14,8,.85)); }
.sx-macro-zoom .sx-copy > .sx-mono { margin-bottom: 18px; opacity: .75; }
.sx-macro-zoom .sx-ch b { font: 400 54px/1 Fraunces, Georgia, serif; letter-spacing: -.02em; }
.sx-macro-zoom .sx-ch span { margin-top: 12px; font-size: 18px; opacity: .85; }
.is-phone.sx-macro-zoom .sx-copy { padding: 120px 22px 40px; }
.is-phone.sx-macro-zoom .sx-ch b { font-size: 32px; }
.is-phone.sx-macro-zoom .sx-ch span { font-size: 15px; margin-top: 8px; }`,
  },

  // ------------------------------------------------------------------ room-walkthrough
  "room-walkthrough": {
    n: 4, still: 0,
    html: () => `<div class="sx-rooms" aria-hidden="true">${["villa", "room2", "room1", "room3"].map((k, i) => `<div class="sx-room" style="--i:${i}">${img(k, 1600, "", "", "&h=900")}</div>`).join("")}<i class="sx-door"></i></div>
<div class="sx-copy">
  <p class="sx-mono">Villa Noor · DHA Phase 6, Lahore</p>
  ${ch([["01 / 04", "The pool court", "Through the gate, a 12 m pool and a shaded deck."], ["02 / 04", "Living, 42 m²", "Double height, opens fully to the court."], ["03 / 04", "Family room", "A quieter room, with the library wall."], ["04 / 04", "The lounge", "Off the garden. Viewings by appointment."]])}
  <a class="sx-btn sx-cta" href="#" style="background:#f3efe7;color:#1f1b16">Book a viewing →</a>
</div>
<ol class="sx-row" aria-label="Rooms">${[["villa", "The pool court"], ["room2", "Living, 42 m²"], ["room1", "Family room"], ["room3", "The lounge"]].map(([k, n]) => `<li>${img(k, 700, "", n, "&h=880")}<b>${n}</b></li>`).join("")}</ol>`,
    css: `
.sx-room-walkthrough { color: #fff; }
.sx-room-walkthrough .sx-pin { background: #111; }
.sx-room-walkthrough .sx-rooms { position: absolute; inset: 0; }
.sx-room-walkthrough .sx-room { position: absolute; inset: 0; overflow: hidden; --x: calc(var(--p) * 3 - var(--i)); --in: clamp(0, calc((var(--x) + 1 - .55) / .45), 1); --out: clamp(0, var(--x), 1);
  clip-path: inset(calc((1 - var(--in)) * 30%) calc((1 - var(--in)) * 41%) calc((1 - var(--in)) * 18%) calc((1 - var(--in)) * 41%) round calc((1 - var(--in)) * 120px) calc((1 - var(--in)) * 120px) 0 0); }
.sx-room-walkthrough .sx-room:first-child { clip-path: none; }
.sx-room-walkthrough .sx-room img { width: 100%; height: 100%; object-fit: cover; transform-origin: 50% 64%; transform: scale(calc(1 + var(--out) * 1.6)); }
.sx-room-walkthrough .sx-copy { position: absolute; left: 70px; bottom: 60px; width: 460px; z-index: 3; text-shadow: 0 2px 20px rgba(0,0,0,.4); }
.sx-room-walkthrough .sx-copy::before { content: ""; position: absolute; inset: -120px -200px -60px -70px; z-index: -1; background: radial-gradient(70% 70% at 20% 80%, rgba(0,0,0,.6), transparent); }
.sx-room-walkthrough .sx-copy > .sx-mono { margin-bottom: 18px; opacity: .85; }
.sx-room-walkthrough .sx-ch b { font: 400 54px/1 Fraunces, Georgia, serif; letter-spacing: -.02em; }
.sx-room-walkthrough .sx-ch span { margin-top: 12px; font-size: 18px; }
.sx-room-walkthrough .sx-cta { margin-top: 22px; text-shadow: none; }
.sx-room-walkthrough .sx-row { display: none; }
.is-phone.sx-room-walkthrough { color: #1f1b16; }
.is-phone.sx-room-walkthrough .sx-pin { background: #f3efe7; }
.is-phone.sx-room-walkthrough .sx-rooms, .is-phone.sx-room-walkthrough .sx-ch { display: none; }
.is-phone.sx-room-walkthrough .sx-copy { left: 20px; right: 20px; top: 32px; bottom: auto; width: auto; text-shadow: none; }
.is-phone.sx-room-walkthrough .sx-copy::before { display: none; }
.is-phone.sx-room-walkthrough .sx-cta { position: absolute; top: 560px; left: 0; right: 0; opacity: 1; transform: none; pointer-events: auto; background: #1f1b16 !important; color: #fff !important; }
.is-phone.sx-room-walkthrough .sx-row { display: flex; position: absolute; left: 0; right: 0; top: 80px; gap: 12px; margin: 0; padding: 0 20px; list-style: none; overflow-x: auto; scroll-snap-type: x mandatory; scroll-padding-inline: 20px; scrollbar-width: none; overscroll-behavior-x: contain; }
.is-phone.sx-room-walkthrough .sx-row li { flex: 0 0 280px; scroll-snap-align: start; }
.is-phone.sx-room-walkthrough .sx-row img { width: 280px; height: 380px; object-fit: cover; border-radius: 10px; }
.is-phone.sx-room-walkthrough .sx-row b { display: block; margin-top: 10px; font: 400 20px/1.2 Fraunces, serif; }`,
  },

  // ------------------------------------------------------------------ plan-and-rooms
  "plan-and-rooms": {
    n: 4, still: 0,
    html: () => `<div class="sx-plan" aria-hidden="true"><svg viewBox="0 0 400 460"><g fill="none" stroke="#2d2a25" stroke-width="3">
  <rect class="sx-rm" data-r="0" x="20" y="20" width="220" height="180"/><rect class="sx-rm" data-r="1" x="240" y="20" width="140" height="180"/><rect class="sx-rm" data-r="2" x="20" y="200" width="160" height="240"/><rect class="sx-rm" data-r="3" x="180" y="200" width="200" height="240"/></g>
  <g font-family="JetBrains Mono, monospace" font-size="12" fill="#2d2a25"><text x="36" y="44">LIVING + KITCHEN 42 m²</text><text x="256" y="44">STAIR HALL 14</text><text x="36" y="224">FAMILY 18</text><text x="196" y="224">POOL DECK 22</text></g>
  <path d="M160 40 v6 M240 110 h6" stroke="#2d2a25"/><circle class="sx-you" r="10" fill="#c8552c"/></svg><p class="sx-mono">House 14 · 2,900 sq ft</p></div>
<div class="sx-col">${[["room2", "Living and kitchen", "42 m² · west light all afternoon"], ["room3", "Stair hall", "14 m² · oak stair, glass to the garden"], ["room1", "Family room", "18 m² · the library wall"], ["villa2", "Pool deck", "22 m² · faces the Margallas"]].map(([k, n, l]) => `<figure>${img(k, 900, "", n, "&h=560")}<figcaption><b>${n}</b>${l}</figcaption></figure>`).join("")}</div>`,
    css: `
.sx-plan-and-rooms { color: #2d2a25; }
.sx-plan-and-rooms .sx-pin { background: #f2efe9; }
.sx-plan-and-rooms .sx-plan { position: absolute; left: 80px; top: 90px; width: 400px; }
.sx-plan-and-rooms .sx-plan svg { width: 400px; height: 460px; }
.sx-plan-and-rooms .sx-plan .sx-mono { margin-top: 14px; opacity: .7; }
.sx-plan-and-rooms .sx-rm { fill: transparent; transition: fill .35s; }
.sx-plan-and-rooms[data-step="0"] .sx-rm[data-r="0"], .sx-plan-and-rooms[data-step="1"] .sx-rm[data-r="1"], .sx-plan-and-rooms[data-step="2"] .sx-rm[data-r="2"], .sx-plan-and-rooms[data-step="3"] .sx-rm[data-r="3"] { fill: rgba(200,85,44,.16); }
.sx-plan-and-rooms .sx-col { position: absolute; left: 600px; top: 0; width: 600px; transform: translateY(calc(60px - var(--p) * 1100px)); }
.sx-plan-and-rooms .sx-col figure { margin: 0 0 40px; }
.sx-plan-and-rooms .sx-col img { width: 600px; height: 340px; object-fit: cover; border-radius: 6px; }
.sx-plan-and-rooms .sx-col figcaption { margin-top: 12px; font-size: 15px; } .sx-plan-and-rooms .sx-col b { font: 400 26px/1 Fraunces, serif; margin-right: 12px; }
.is-phone.sx-plan-and-rooms .sx-plan { left: auto; right: 14px; top: 14px; width: 120px; z-index: 3; background: #f2efe9; padding: 6px; border-radius: 8px; box-shadow: 0 6px 20px -8px rgba(0,0,0,.35); }
.is-phone.sx-plan-and-rooms .sx-plan svg { width: 108px; height: 124px; } .is-phone.sx-plan-and-rooms .sx-plan .sx-mono { display: none; }
.is-phone.sx-plan-and-rooms .sx-plan text { display: none; }
.is-phone.sx-plan-and-rooms .sx-col { left: 20px; width: 335px; transform: translateY(calc(20px - var(--p) * 760px)); }
.is-phone.sx-plan-and-rooms .sx-col img { width: 335px; height: 240px; }
.is-phone.sx-plan-and-rooms .sx-col figure { margin-bottom: 36px; }`,
    js: `{
  init(r) { r.you = r.root.querySelector('.sx-you'); r.pts = [[130, 110], [310, 110], [100, 320], [280, 320]]; },
  update(r, p) { const x = Math.min(2.999, p * 3.4), i = Math.floor(x), f = x - i, a = r.pts[i], b = r.pts[Math.min(3, i + 1)];
    r.you.setAttribute('cx', (a[0] + (b[0] - a[0]) * f).toFixed(1)); r.you.setAttribute('cy', (a[1] + (b[1] - a[1]) * f).toFixed(1)); }
}`,
  },

  // ------------------------------------------------------------------ day-to-dusk
  "day-to-dusk": {
    n: 3, still: 1,
    html: () => `<div class="sx-scene" aria-hidden="true">${img("villa2", 1600, "sx-photo", "", "&h=900")}<i class="sx-gold"></i><i class="sx-dusk"></i><i class="sx-lights"></i></div>
<div class="sx-copy">
  <p class="sx-mono">Margalla House · guest villa, Islamabad</p>
  ${ch([["11 am", "Breakfast by the pool", "Paratha, eggs your way, until noon."], ["6 pm", "The light goes gold", "Chai on the upper terrace."], ["8 pm", "The pool lights at eight", "Dinner under the walnut tree."]])}
  <a class="sx-btn sx-cta" href="#" style="background:#f6efe2;color:#1b1f2a">Check dates →</a>
</div>`,
    css: `
.sx-day-to-dusk { color: #fff; }
.sx-day-to-dusk .sx-scene { position: absolute; inset: 0; --g: clamp(0, calc(var(--p) * 2), 1); --d: clamp(0, calc(var(--p) * 2 - 1), 1); }
.sx-day-to-dusk .sx-scene > * { position: absolute; inset: 0; display: block; }
.sx-day-to-dusk .sx-photo { width: 100%; height: 100%; object-fit: cover; transform: scale(calc(1 + var(--p) * .06)); filter: saturate(calc(1 - var(--d) * .3)); }
.sx-day-to-dusk .sx-gold { background: linear-gradient(180deg, rgba(255,140,40,.55), rgba(255,170,90,.25) 60%, rgba(120,60,20,.2)); mix-blend-mode: multiply; opacity: calc(var(--g) - var(--d) * .6); }
.sx-day-to-dusk .sx-dusk { background: linear-gradient(180deg, #0d1840 0%, #23306a 40%, #2b2a4a 100%); mix-blend-mode: multiply; opacity: calc(var(--d) * .92); }
.sx-day-to-dusk .sx-lights { background: radial-gradient(14% 10% at 30% 47%, rgba(255,200,120,.95), transparent), radial-gradient(10% 9% at 62% 40%, rgba(255,200,120,.85), transparent), radial-gradient(12% 9% at 78% 52%, rgba(255,190,110,.8), transparent), radial-gradient(40% 12% at 50% 86%, rgba(90,220,255,.75), transparent); mix-blend-mode: screen; opacity: var(--d); }
.sx-day-to-dusk .sx-copy { position: absolute; left: 70px; bottom: 60px; width: 480px; z-index: 3; text-shadow: 0 2px 24px rgba(0,0,0,.45); }
.sx-day-to-dusk .sx-copy::before { content: ""; position: absolute; inset: -140px -200px -60px -70px; z-index: -1; background: radial-gradient(70% 70% at 20% 80%, rgba(0,0,0,.5), transparent); }
.sx-day-to-dusk .sx-copy > .sx-mono { margin-bottom: 18px; opacity: .85; }
.sx-day-to-dusk .sx-ch b { font: 400 54px/1 Fraunces, Georgia, serif; letter-spacing: -.02em; }
.sx-day-to-dusk .sx-ch span { margin-top: 12px; font-size: 18px; }
.sx-day-to-dusk .sx-cta { margin-top: 22px; text-shadow: none; }
.is-phone.sx-day-to-dusk .sx-photo { object-position: 40% 50%; }
.is-phone.sx-day-to-dusk .sx-copy { left: 22px; right: 22px; bottom: 34px; width: auto; }
.is-phone.sx-day-to-dusk .sx-ch b { font-size: 32px; }
.is-phone.sx-day-to-dusk .sx-ch span { font-size: 15px; margin-top: 8px; }
.is-phone.sx-day-to-dusk .sx-cta { width: 100%; margin-top: 16px; }`,
  },

  // ------------------------------------------------------------------ pinned-chapters
  "pinned-chapters": {
    n: 4, still: 0,
    html: () => `<div class="sx-stage" aria-hidden="true">${img("beans", 800, "sx-beans", "", "&h=800")}<div class="sx-bag"><i class="sx-fold"></i><div class="sx-label"><b>GUJI</b><span>Ethiopia · washed</span><small>250 g · light roast</small></div></div></div>
${rail(4)}
<div class="sx-copy">
  ${ch([["01", "Grown at 2,100 m", "Guji, southern Ethiopia, picked by the Bekele family's co-op."], ["02", "Washed and dried for 21 days", "On raised beds, turned by hand twice a day."], ["03", "Roasted on Tuesdays", "Small batches of 12 kg in a drum roaster in Gulberg."], ["04", "In your cup by Friday", "Rs 2,400 for 250 g, ground or whole."]])}
  <a class="sx-btn sx-cta" href="#" style="background:#2a1d14;color:#f3e8d8">Buy the beans →</a>
</div>`,
    css: `
.sx-pinned-chapters { color: #2a1d14; }
.sx-pinned-chapters .sx-pin { background: #efe6d8; }
.sx-pinned-chapters .sx-stage { position: absolute; left: 110px; top: 70px; width: 520px; height: 580px; }
.sx-pinned-chapters .sx-beans { position: absolute; left: 40px; top: 60px; width: 460px; height: 460px; border-radius: 50%; object-fit: cover; transform: rotate(calc(var(--p) * 40deg)) scale(calc(.9 + var(--p) * .1)); }
.sx-pinned-chapters .sx-bag { position: absolute; left: 150px; top: 90px; width: 240px; height: 380px; border-radius: 8px 8px 14px 14px; background: linear-gradient(90deg, #a77d52, #d8b588 35%, #c39a6a 65%, #94693f); box-shadow: 0 40px 60px -30px rgba(40,20,0,.6); transform: rotate(calc(-4deg + var(--p) * 8deg)) translateY(calc((.5 - var(--p)) * 30px)); transition: transform .2s; }
.sx-pinned-chapters .sx-fold { position: absolute; left: 0; right: 0; top: 0; height: 46px; background: repeating-linear-gradient(90deg, rgba(0,0,0,.08) 0 3px, transparent 3px 12px), #8b6440; border-radius: 8px 8px 0 0; }
.sx-pinned-chapters .sx-label { position: absolute; left: 28px; right: 28px; top: 120px; padding: 22px 16px; background: #f6efe3; text-align: center; }
.sx-pinned-chapters .sx-label b { display: block; font: 800 38px/1 Archivo, sans-serif; letter-spacing: .06em; } .sx-pinned-chapters .sx-label span { display: block; margin-top: 8px; font-size: 13px; } .sx-pinned-chapters .sx-label small { display: block; margin-top: 10px; font: 500 10px/1 "JetBrains Mono", monospace; letter-spacing: .06em; }
.sx-pinned-chapters .sx-rail { left: 60px; top: 300px; }
.sx-pinned-chapters .sx-copy { position: absolute; left: 720px; top: 220px; width: 460px; }
.sx-pinned-chapters .sx-ch em { font-size: 15px; }
.sx-pinned-chapters .sx-ch b { font: 400 54px/1 Fraunces, Georgia, serif; letter-spacing: -.02em; }
.sx-pinned-chapters .sx-ch span { margin-top: 14px; font-size: 18px; opacity: .8; }
.sx-pinned-chapters .sx-cta { margin-top: 26px; }
.is-phone.sx-pinned-chapters .sx-stage { left: -72px; top: -40px; transform: scale(.62); transform-origin: 50% 0; left: -72px; }
.is-phone.sx-pinned-chapters .sx-rail { left: 24px; top: 380px; }
.is-phone.sx-pinned-chapters .sx-copy { left: 24px; right: 24px; top: 410px; width: auto; }
.is-phone.sx-pinned-chapters .sx-ch em { display: none; }
.is-phone.sx-pinned-chapters .sx-ch b { font-size: 32px; }
.is-phone.sx-pinned-chapters .sx-ch span { font-size: 15px; margin-top: 8px; }
.is-phone.sx-pinned-chapters .sx-cta { width: 100%; margin-top: 16px; }`,
  },

  // ------------------------------------------------------------------ made-journey
  "made-journey": {
    n: 4, still: 1,
    html: () => `<div class="sx-move">
<svg class="sx-path" viewBox="0 0 1280 1600" aria-hidden="true"><path d="M640 60 C 980 160, 1000 360, 640 420 S 260 680, 640 800 S 1020 1080, 640 1180 S 300 1420, 640 1540" pathLength="1" fill="none" stroke="#b5562b" stroke-width="3" stroke-dasharray="1" style="stroke-dashoffset: calc(1 - var(--p))"/><path d="M640 60 C 980 160, 1000 360, 640 420 S 260 680, 640 800 S 1020 1080, 640 1180 S 300 1420, 640 1540" fill="none" stroke="#b5562b" stroke-width="1.2" stroke-dasharray="4 8" opacity=".35"/></svg>
<ol class="sx-stations">${[["beans", "Roasted in Gulberg", "Guji beans from Ethiopia, 12 kg at a time, every Tuesday."], ["pour", "Brewed by hand", "Pour-over at 93°, three minutes, weighed to the gram."], ["latte", "Poured to order", "Milk steamed for each cup, never a jug left waiting."], ["cafe", "At your table", "The counter on MM Alam Road, from 8 am."]].map(([k, t, l], i) => `<li style="--i:${i}">${img(k, 600, "", t, "&h=720")}<div><em class="sx-mono">0${i + 1}</em><b>${t}</b><span>${l}</span></div></li>`).join("")}</ol>
</div>
<p class="sx-head">From the roaster <em>to your cup</em></p>`,
    css: `
.sx-made-journey { color: #2b1d14; }
.sx-made-journey .sx-pin { background: #f4ecdf; }
.sx-made-journey .sx-move { position: absolute; left: 0; top: 0; width: 1280px; height: 1600px; transform: translateY(calc(var(--p) * -880px)); }
.sx-made-journey .sx-path { position: absolute; inset: 0; width: 1280px; height: 1600px; }
.sx-made-journey .sx-stations { list-style: none; margin: 0; padding: 0; }
.sx-made-journey .sx-stations li { --t: clamp(0, calc((var(--p) * 4.2 - var(--i)) * 2), 1); position: absolute; display: flex; gap: 26px; align-items: center; width: 520px; opacity: calc(.25 + var(--t) * .75); transform: translateY(calc((1 - var(--t)) * 30px)); }
.sx-made-journey .sx-stations li:nth-child(1) { left: 120px; top: 150px; } .sx-made-journey .sx-stations li:nth-child(2) { left: 700px; top: 520px; }
.sx-made-journey .sx-stations li:nth-child(3) { left: 120px; top: 900px; } .sx-made-journey .sx-stations li:nth-child(4) { left: 700px; top: 1260px; }
.sx-made-journey .sx-stations img { width: 200px; height: 240px; object-fit: cover; border-radius: 4px; flex: none; }
.sx-made-journey .sx-stations em { display: block; font-style: normal; opacity: .6; margin-bottom: 8px; }
.sx-made-journey .sx-stations b { display: block; font: 400 34px/1.05 Fraunces, Georgia, serif; letter-spacing: -.01em; }
.sx-made-journey .sx-stations span { display: block; margin-top: 8px; font-size: 16px; opacity: .8; }
.sx-made-journey .sx-head { position: absolute; left: 0; right: 0; top: 0; padding: 40px 70px 34px; z-index: 2; background: linear-gradient(#f4ecdf 62%, rgba(244,236,223,0)); font: 400 28px/1 Fraunces, serif; } .sx-made-journey .sx-head em { opacity: .55; }
.is-phone.sx-made-journey .sx-move { width: 375px; transform: translateY(calc(var(--p) * -760px)); }
.is-phone.sx-made-journey .sx-path { display: none; }
.is-phone.sx-made-journey .sx-move::before { content: ""; position: absolute; left: 30px; top: 110px; width: 3px; height: 1300px; background: #b5562b; transform-origin: 0 0; transform: scaleY(var(--p)); }
.is-phone.sx-made-journey .sx-move::after { content: ""; position: absolute; left: 31px; top: 110px; width: 1px; height: 1300px; background: repeating-linear-gradient(#b5562b 0 4px, transparent 4px 12px); opacity: .4; }
.is-phone.sx-made-journey .sx-stations li { left: 56px !important; width: 300px; flex-direction: column; align-items: flex-start; gap: 10px; }
.is-phone.sx-made-journey .sx-stations li:nth-child(1) { top: 110px; } .is-phone.sx-made-journey .sx-stations li:nth-child(2) { top: 470px; } .is-phone.sx-made-journey .sx-stations li:nth-child(3) { top: 830px; } .is-phone.sx-made-journey .sx-stations li:nth-child(4) { top: 1190px; }
.is-phone.sx-made-journey .sx-stations img { width: 300px; height: 200px; }
.is-phone.sx-made-journey .sx-stations b { font-size: 26px; }
.is-phone.sx-made-journey .sx-head { padding: 24px 20px 26px; font-size: 22px; }`,
  },

  // ------------------------------------------------------------------ tap-stories
  "tap-stories": {
    n: 1, still: 0, tap: true,
    html: () => `<div class="sx-side"><p class="sx-mono">Malai &amp; Co · Lahore</p><p class="sx-h">The summer menu, in five cards.</p><p class="sx-l">Tap through, or swipe. Nothing moves on by itself.</p><a class="sx-btn" href="#" style="background:#1e3a2c;color:#eaf6ee">Order a tub · Rs 1,600</a></div>
<div class="sx-story" role="group" aria-roledescription="carousel" aria-label="Summer menu story">
  <div class="sx-seg" aria-hidden="true">${"<i><b></b></i>".repeat(5)}</div>
  ${[["icecream", "Scooped to order", "Strawberry and vanilla, no colouring."], ["strawb", "Strawberries in May", "From a farm outside Kasur."], ["lemon", "Lemon sorbet", "No dairy, just lemons and sugar."], ["melon", "Watermelon granita", "Only while the season lasts."], ["", "Come by tonight", "Open till 1 am, MM Alam Road."]].map(([k, t, l], i) => `<div class="sx-card${i ? "" : " on"}" role="group" aria-label="Card ${i + 1} of 5"${i ? ' aria-hidden="true"' : ""}>${k ? img(k, 700, "", t, "&h=1100") : `<i class="sx-last"></i>`}<div><b>${t}</b><span>${l}</span></div></div>`).join("")}
  <button class="sx-tapl" type="button" data-move="-1" aria-label="Previous card"></button><button class="sx-tapr" type="button" data-move="1" aria-label="Next card"></button>
  <div class="sx-nav"><button type="button" class="sx-chip" data-move="-1">‹ Back</button><span class="sx-mono" data-count>1 / 5</span><button type="button" class="sx-chip" data-move="1">Next ›</button></div>
</div>`,
    css: `
.sx-tap-stories { color: #1e3a2c; }
.sx-tap-stories .sx-pin { background: #d8efe0; }
.sx-tap-stories .sx-side { position: absolute; left: 110px; top: 210px; width: 440px; }
.sx-tap-stories .sx-side .sx-mono { opacity: .7; }
.sx-tap-stories .sx-h { margin-top: 20px !important; font: 400 54px/1 Fraunces, Georgia, serif; letter-spacing: -.02em; }
.sx-tap-stories .sx-l { margin: 16px 0 26px !important; font-size: 17px; }
.sx-tap-stories .sx-story { position: absolute; left: 700px; top: 40px; width: 330px; height: 586px; border-radius: 22px; overflow: hidden; background: #1e3a2c; box-shadow: 0 40px 70px -40px rgba(0,30,10,.7); }
.sx-tap-stories .sx-seg { position: absolute; left: 12px; right: 12px; top: 12px; display: flex; gap: 5px; z-index: 4; }
.sx-tap-stories .sx-seg i { flex: 1; height: 3px; border-radius: 2px; background: rgba(255,255,255,.35); overflow: hidden; }
.sx-tap-stories .sx-seg b { display: block; height: 100%; width: 0; background: #fff; transition: width .3s; }
.sx-tap-stories .sx-seg i.done b, .sx-tap-stories .sx-seg i.on b { width: 100%; }
.sx-tap-stories .sx-card { position: absolute; inset: 0; opacity: 0; transform: translateX(30px); transition: opacity .3s, transform .35s cubic-bezier(.22,1,.36,1); color: #fff; }
.sx-tap-stories .sx-card.on { opacity: 1; transform: none; }
.sx-tap-stories .sx-card img { width: 100%; height: 100%; object-fit: cover; }
.sx-tap-stories .sx-last { position: absolute; inset: 0; background: radial-gradient(circle at 50% 35%, #a6d9b6, #3e7a55 70%); }
.sx-tap-stories .sx-card div { position: absolute; left: 0; right: 0; bottom: 0; padding: 120px 22px 86px; background: linear-gradient(transparent, rgba(10,30,18,.85)); }
.sx-tap-stories .sx-card b { display: block; font: 400 32px/1.02 Fraunces, Georgia, serif; } .sx-tap-stories .sx-card span { display: block; margin-top: 8px; font-size: 15px; }
.sx-tap-stories .sx-tapl, .sx-tap-stories .sx-tapr { position: absolute; top: 0; bottom: 70px; width: 50%; border: 0; background: transparent; cursor: pointer; z-index: 3; }
.sx-tap-stories .sx-tapl { left: 0; } .sx-tap-stories .sx-tapr { right: 0; }
.sx-tap-stories .sx-nav { position: absolute; left: 12px; right: 12px; bottom: 12px; display: flex; justify-content: space-between; align-items: center; z-index: 4; color: #fff; }
.sx-tap-stories .sx-nav .sx-chip { border-color: rgba(255,255,255,.7); }
.is-phone.sx-tap-stories .sx-side { left: 20px; right: 20px; top: 584px; width: auto; }
.is-phone.sx-tap-stories .sx-side .sx-mono, .is-phone.sx-tap-stories .sx-h, .is-phone.sx-tap-stories .sx-l { display: none; }
.is-phone.sx-tap-stories .sx-side .sx-btn { width: 100%; }
.is-phone.sx-tap-stories .sx-story { left: 20px; top: 16px; width: 335px; height: 552px; }`,
    js: `{
  init(r) {
    const R = r.root, cards = [...R.querySelectorAll('.sx-card')], seg = [...R.querySelectorAll('.sx-seg i')]; let k = 0;
    const go = (d) => { k = Math.max(0, Math.min(cards.length - 1, k + d));
      cards.forEach((c, i) => { c.classList.toggle('on', i === k); c.setAttribute('aria-hidden', String(i !== k)); });
      seg.forEach((s, i) => { s.classList.toggle('done', i < k); s.classList.toggle('on', i === k); });
      R.querySelector('[data-count]').textContent = (k + 1) + ' / ' + cards.length; };
    R.querySelectorAll('[data-move]').forEach((b) => b.addEventListener('click', () => go(+b.dataset.move)));
    const st = R.querySelector('.sx-story'); let x0 = null;
    st.addEventListener('pointerdown', (e) => { x0 = e.clientX; });
    st.addEventListener('pointerup', (e) => { if (x0 !== null && Math.abs(e.clientX - x0) > 40) go(e.clientX < x0 ? 1 : -1); x0 = null; });
    st.tabIndex = 0; st.addEventListener('keydown', (e) => { if (e.key === 'ArrowRight') go(1); if (e.key === 'ArrowLeft') go(-1); });
    go(0);
  }
}`,
  },

  // ------------------------------------------------------------------ cutout-parallax
  "cutout-parallax": {
    n: 1, still: .5,
    html: () => `<p class="sx-name" aria-hidden="true">KINNOW</p>
<div class="sx-bottle" aria-hidden="true"><i class="sx-cap"></i><i class="sx-glassb"><b>KINNOW</b><span>cold-pressed · 300 ml</span></i></div>
<i class="sx-slice sx-s1" aria-hidden="true"></i><i class="sx-slice sx-s2" aria-hidden="true"></i><i class="sx-leaf" aria-hidden="true"></i>
<div class="sx-copy"><h3>Kinnow juice, pressed this morning.</h3><p>Sargodha kinnow, nothing added. Delivered cold before 10 am in Lahore.</p><a class="sx-btn" href="#" style="background:#2a1606;color:#ffe2bf">Order · Rs 450</a></div>`,
    css: `
.sx-cutout-parallax { color: #2a1606; }
.sx-cutout-parallax .sx-pin { background: #ffb15a; }
.sx-cutout-parallax .sx-name { position: absolute; left: 0; top: 120px; white-space: nowrap; font: 900 330px/1 Archivo, sans-serif; font-stretch: 125%; letter-spacing: -.05em; color: #ffe2bf; transform: translateX(calc(40px - var(--p) * 380px)); }
.sx-cutout-parallax .sx-bottle { position: absolute; left: 560px; top: 120px; width: 160px; height: 500px; transform: translateY(calc((.5 - var(--p)) * 140px)); }
.sx-cutout-parallax .sx-cap { position: absolute; left: 50px; top: 0; width: 60px; height: 50px; border-radius: 8px 8px 4px 4px; background: linear-gradient(90deg, #1d1208, #4a3420 45%, #1d1208); }
.sx-cutout-parallax .sx-glassb { position: absolute; left: 0; top: 44px; width: 160px; height: 450px; border-radius: 60px 60px 24px 24px / 80px 80px 24px 24px; background: linear-gradient(90deg, rgba(160,60,0,.7), rgba(255,170,60,.95) 30%, rgba(255,230,170,.95) 40%, rgba(240,140,30,.95) 60%, rgba(150,60,0,.8)); box-shadow: 0 50px 50px -30px rgba(100,40,0,.5); display: grid; align-content: center; justify-items: center; gap: 6px; }
.sx-cutout-parallax .sx-glassb b { font: 900 30px/1 Archivo, sans-serif; letter-spacing: .04em; color: #2a1606; background: #ffe9cc; padding: 10px 12px; }
.sx-cutout-parallax .sx-glassb span { font: 500 10px/1 "JetBrains Mono", monospace; color: #2a1606; background: #ffe9cc; padding: 6px 8px; }
.sx-cutout-parallax .sx-slice { position: absolute; border-radius: 50%; background: radial-gradient(circle, #fff3dc 0 6%, transparent 7%), repeating-conic-gradient(#ff9a2e 0 26deg, #ffe6c2 26deg 30deg); box-shadow: 0 0 0 10px #ff8a1a, 0 0 0 14px #fff0d6, 0 30px 40px -20px rgba(100,40,0,.5); }
.sx-cutout-parallax .sx-s1 { left: 380px; top: 430px; width: 170px; height: 170px; transform: translateY(calc((.5 - var(--p)) * 420px)) rotate(calc(var(--p) * 90deg)); }
.sx-cutout-parallax .sx-s2 { left: 770px; top: 150px; width: 120px; height: 120px; filter: blur(2px); transform: translateY(calc((.5 - var(--p)) * 300px)) rotate(calc(var(--p) * -60deg)); }
.sx-cutout-parallax .sx-leaf { position: absolute; left: 760px; top: 470px; width: 150px; height: 70px; border-radius: 0 100% 0 100%; background: linear-gradient(135deg, #5bab45, #2e6b23); transform: translateY(calc((.5 - var(--p)) * 520px)) rotate(-24deg); }
.sx-cutout-parallax .sx-copy { position: absolute; right: 70px; bottom: 70px; width: 320px; }
.sx-cutout-parallax .sx-copy h3 { font: 700 28px/1.1 "Bricolage Grotesque", sans-serif; letter-spacing: -.02em; }
.sx-cutout-parallax .sx-copy p { margin: 10px 0 20px; font-size: 16px; }
.is-phone.sx-cutout-parallax .sx-name { font-size: 150px; top: 110px; transform: translateX(calc(10px - var(--p) * 200px)); }
.is-phone.sx-cutout-parallax .sx-bottle { left: 128px; top: 60px; transform: scale(.66) translateY(calc((.5 - var(--p)) * 70px)); transform-origin: 50% 0; }
.is-phone.sx-cutout-parallax .sx-s1 { left: 40px; top: 260px; width: 96px; height: 96px; transform: translateY(calc((.5 - var(--p)) * 200px)); }
.is-phone.sx-cutout-parallax .sx-s2, .is-phone.sx-cutout-parallax .sx-leaf { display: none; }
.is-phone.sx-cutout-parallax .sx-copy { left: 22px; right: 22px; bottom: 30px; width: auto; }
.is-phone.sx-cutout-parallax .sx-copy .sx-btn { width: 100%; }`,
  },

  // ------------------------------------------------------------------ ingredient-orbit
  "ingredient-orbit": {
    n: 1, still: 1,
    html: () => `<div class="sx-orbit" aria-hidden="true">
  ${[["sx-pep", "Black pepper", 40, -480, -150, -190, .7], ["sx-cin", "Cinnamon", 560, -300, 170, -200, .8], ["sx-gin", "Ginger", -320, 520, -230, 40, 1.25], ["sx-tur", "Turmeric", 600, 200, 220, 60, 1.3], ["sx-hon", "Honey", -200, 420, -90, 200, 1.15], ["sx-oat", "Oat milk powder", 260, 430, 120, 210, 1]].map(([c, n, sx, sy, rx, ry, z], i) => `<i class="sx-o ${c}" style="--i:${i};--sx:${sx}px;--sy:${sy}px;--rx:${rx}px;--ry:${ry}px;--z:${z}"><b>${n}</b></i>`).join("")}
  <i class="sx-jar"><b>Haldi Doodh</b><span>golden milk mix · 200 g</span></i>
</div>
<div class="sx-copy"><p class="sx-mono">Desi Pantry · Lahore</p><h3>Six things, <em>nothing else.</em></h3><p>Turmeric from Kasur, black pepper so the turmeric works, ginger, cinnamon, honey and oat milk. Stir into hot milk.</p><a class="sx-btn" href="#" style="background:#3b2408;color:#ffe9b8">Rs 1,200 · Add to cart</a></div>`,
    css: `
.sx-ingredient-orbit { color: #3b2408; }
.sx-ingredient-orbit .sx-pin { background: radial-gradient(60% 70% at 62% 52%, #ffe7b0, #f6c565 80%); }
.sx-ingredient-orbit .sx-orbit { position: absolute; left: 780px; top: 340px; width: 0; height: 0; }
.sx-ingredient-orbit .sx-jar { position: absolute; left: -95px; top: -140px; width: 190px; height: 250px; border-radius: 26px; background: linear-gradient(90deg, #b0700e, #f2b638 30%, #ffd77a 42%, #e9a72a 70%, #a8680c); box-shadow: 0 40px 50px -30px rgba(90,50,0,.6); display: grid; align-content: center; justify-items: center; z-index: 2; }
.sx-ingredient-orbit .sx-jar::before { content: ""; position: absolute; left: 10px; right: 10px; top: -34px; height: 44px; border-radius: 10px; background: linear-gradient(90deg, #3b2408, #7a5226 45%, #3b2408); }
.sx-ingredient-orbit .sx-jar b { font: 400 26px/1 Fraunces, serif; background: #fff4dc; padding: 12px 14px 6px; } .sx-ingredient-orbit .sx-jar span { font: 500 9.5px/1 "JetBrains Mono", monospace; background: #fff4dc; padding: 4px 14px 12px; text-transform: uppercase; letter-spacing: .04em; }
.sx-ingredient-orbit .sx-o { --t: clamp(0, calc((var(--p) * 1.5 - var(--i) * .07)), 1); --e: calc(1 - (1 - var(--t)) * (1 - var(--t))); position: absolute; display: block; left: 0; top: 0; transform: translate(calc(var(--sx) + (var(--rx) - var(--sx)) * var(--e)), calc(var(--sy) + (var(--ry) - var(--sy)) * var(--e))) scale(var(--z)); z-index: calc(var(--z) * 3); }
.sx-ingredient-orbit .sx-o b { position: absolute; left: 50%; top: 100%; margin-top: 12px; transform: translateX(-50%) scale(calc(1 / var(--z))); transform-origin: 50% 0; white-space: nowrap; font: 600 13px/1 "Instrument Sans", sans-serif; opacity: clamp(0, calc((var(--t) - .85) * 7), 1); }
.sx-ingredient-orbit .sx-pep { width: 70px; height: 50px; margin: -25px 0 0 -35px; background: radial-gradient(circle at 30% 40%, #2a2420 9px, transparent 10px), radial-gradient(circle at 62% 30%, #3a302a 8px, transparent 9px), radial-gradient(circle at 50% 72%, #241f1b 9px, transparent 10px); filter: blur(1px); }
.sx-ingredient-orbit .sx-cin { width: 130px; height: 26px; margin: -13px 0 0 -65px; border-radius: 13px; background: linear-gradient(#a8622c, #6e3a16); transform-box: fill-box; filter: blur(1px); }
.sx-ingredient-orbit .sx-gin { width: 100px; height: 64px; margin: -32px 0 0 -50px; border-radius: 40% 60% 50% 45% / 55% 45% 60% 40%; background: radial-gradient(circle at 40% 35%, #f0d7a6, #c9a06a 70%); }
.sx-ingredient-orbit .sx-tur { width: 110px; height: 50px; margin: -25px 0 0 -55px; border-radius: 45% 55% 50% 50%; background: radial-gradient(circle at 70% 50%, #f7a21a 0 18px, transparent 19px), linear-gradient(#b5803e, #8a5a26); }
.sx-ingredient-orbit .sx-hon { width: 70px; height: 86px; margin: -43px 0 0 -35px; border-radius: 50% 50% 50% 50% / 62% 62% 38% 38%; background: radial-gradient(circle at 35% 35%, #ffe08a, #e89a12 70%); clip-path: polygon(50% 0, 85% 35%, 100% 65%, 80% 100%, 20% 100%, 0 65%, 15% 35%); }
.sx-ingredient-orbit .sx-oat { width: 90px; height: 60px; margin: -30px 0 0 -45px; border-radius: 50%; background: radial-gradient(circle at 40% 35%, #fffaf0, #eadfca 70%); }
.sx-ingredient-orbit .sx-copy { position: absolute; left: 90px; top: 200px; width: 380px; }
.sx-ingredient-orbit .sx-copy .sx-mono { opacity: .7; }
.sx-ingredient-orbit .sx-copy h3 { margin-top: 20px; font: 400 56px/1 Fraunces, Georgia, serif; letter-spacing: -.02em; } .sx-ingredient-orbit .sx-copy h3 em { display: block; opacity: .6; }
.sx-ingredient-orbit .sx-copy p:not(.sx-mono) { margin: 16px 0 24px; font-size: 17px; }
.is-phone.sx-ingredient-orbit .sx-orbit { left: 187px; top: 200px; transform: scale(.48); }
.is-phone.sx-ingredient-orbit .sx-o b { font-size: 22px; }
.is-phone.sx-ingredient-orbit .sx-copy { left: 22px; right: 22px; top: 400px; width: auto; }
.is-phone.sx-ingredient-orbit .sx-copy h3 { font-size: 34px; margin-top: 0; } .is-phone.sx-ingredient-orbit .sx-copy .sx-mono { display: none; }
.is-phone.sx-ingredient-orbit .sx-copy p:not(.sx-mono) { font-size: 15px; margin: 10px 0 16px; }
.is-phone.sx-ingredient-orbit .sx-copy .sx-btn { width: 100%; }`,
  },
};

/** The lab runtime: drives every demo from the page scroll (cards), a real inner scroller (the dialog) or the scrub
 * slider; lazy-inits each demo when it is near, stops updating it when it is off screen, honours reduced motion. */
export const SX_RUNTIME = `
const SX = window.SX = { hooks: {}, runs: new Set() };
(() => {
  const mqRM = matchMedia('(prefers-reduced-motion: reduce)');
  const still = () => mqRM.matches || document.documentElement.classList.contains('sx-rm');
  class Run {
    constructor(root, scroller) {
      this.root = root; this.id = root.dataset.id; this.n = +root.dataset.n || 1; this.phone = root.classList.contains('is-phone');
      this.sc = scroller || null; this.sec = root.querySelector('.sx-sec'); this.pin = root.querySelector('.sx-pin');
      this.items = [...root.querySelectorAll('.sx-ch > li')]; this.dots = [...root.querySelectorAll('.sx-rail > i')]; this.cta = root.querySelector('.sx-cta');
      this.p = -1; this.step = -1; this.manual = null; this.visible = false; this.hook = SX.hooks[this.id] || {};
      this.slider = null; if (this.hook.init) this.hook.init(this); this.measure();
    }
    screens() { return +(this.phone ? this.root.dataset.ppin : this.root.dataset.pin) || 0; }
    measure() {
      if (!this.sc) return;
      const H = this.phone ? 667 : 720, s = still() ? 0 : this.screens();
      this.sec.style.height = s ? Math.round(H * (1 + s * .75)) + 'px' : '';
    }
    read() {
      if (this.manual !== null) return this.manual;
      const r = this.sec.getBoundingClientRect();
      if (this.sc) {
        const v = this.sc.getBoundingClientRect(), s = this.screens();
        if (s) return Math.min(1, Math.max(0, (v.top - r.top) / Math.max(1, r.height - v.height)));
        return Math.min(1, Math.max(0, (v.bottom - r.top) / (v.height + r.height)));
      }
      const vh = innerHeight, box = this.root.parentElement.getBoundingClientRect();
      return Math.min(1, Math.max(0, (vh * .86 - box.top) / (vh * .86 - vh * .14 + Math.max(0, box.height - vh * .5))));
    }
    manualSet(p) { this.manual = p; this.manualY = scrollY; this.apply(p); if (this.slider) this.slider.value = Math.round(p * 1000); }
    apply(p) {
      if (still()) p = +(this.root.dataset.still || 0);
      this.root.classList.toggle('is-still', still());
      if (Math.abs(p - this.p) < .0005 && this.p >= 0) return;
      this.p = p; this.root.style.setProperty('--p', p.toFixed(4));
      const k = Math.min(this.n - 1, Math.floor(p * this.n));
      if (k !== this.step) { this.step = k; this.root.dataset.step = k; this.items.forEach((li, i) => li.classList.toggle('on', i === k)); this.dots.forEach((d, i) => d.classList.toggle('on', i === k)); }
      if (this.cta) this.cta.classList.toggle('on', k === this.n - 1);
      if (this.hook.update) this.hook.update(this, p);
    }
    tick() { if (this.manual !== null && Math.abs(scrollY - this.manualY) > 60 && !this.sc) this.manual = null; const p = this.read(); this.apply(p); if (this.slider && this.manual === null) this.slider.value = Math.round(p * 1000); }
  }
  SX.Run = Run;
  let raf = 0;
  const frame = () => { raf = 0; SX.runs.forEach((r) => r.visible && r.tick()); };
  SX.kick = () => { if (!raf) raf = requestAnimationFrame(frame); };
  const io = new IntersectionObserver((es) => es.forEach((e) => {
    let r = e.target.__sx;
    if (e.isIntersecting && !r) { r = e.target.__sx = new Run(e.target.querySelector('.sx-demo') || e.target, null); SX.runs.add(r); const s = e.target.closest('[data-card]')?.querySelector('[data-scrub]'); if (s) { (r.phone ? null : (r.slider = s)); s.__runs = (s.__runs || []).concat(r); } }
    if (r) { r.visible = e.isIntersecting; r.root.classList.toggle('sx-on', e.isIntersecting); if (r.visible) r.tick(); }
  }), { rootMargin: '60% 0px' });
  SX.observe = (el) => io.observe(el);
  addEventListener('scroll', SX.kick, { passive: true });
  addEventListener('resize', () => { SX.runs.forEach((r) => r.measure()); SX.kick(); });
  SX.restill = () => SX.runs.forEach((r) => { r.p = -1; r.measure(); r.tick(); });
  mqRM.addEventListener('change', SX.restill);
})();
`;
