// The backgrounds as live demos, shared by the Backgrounds Lab and the Brief Playground. Each recipe's own HTML,
// CSS and JS from the catalog (dist/data/backgrounds.js), with two things swapped for the demo: the client's photo
// or film placeholders become verified sample media, and the "…" in .bg-content becomes the demo's copy.
// Nothing about the recipe itself changes, so what you see is what the engine hands to the builder.
import { BG_BASE, BG_RECIPES, BG_RUNTIME } from "../dist/data/backgrounds.js";

const PHOTO = (id, w = 1600) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=70`;
/** Sample media (each checked to load: HTTP 200). Unsplash licence for the photos; the film is MDN's CC0 sample. */
export const DEMO_MEDIA = {
  "duotone-photo": { img: PHOTO("1506905925346-21bda4d32df4"), credit: "Photo: Unsplash (mountains above the clouds)" },
  "photo-wash": { img: PHOTO("1566073771259-6a8506099945"), credit: "Photo: Unsplash (a resort pool)" },
  "video-scrim": {
    webm: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.webm",
    mp4: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
    credit: "Film: MDN's CC0 sample clip",
  },
};

const CONTENT = "<!--BK-CONTENT-->";
/** A recipe's demo parts: html with a content slot, the recipe CSS and its JS (empty when static). */
export function demoParts(r) {
  // a page-wide recipe (<body class="bg bg--page …">) is shown as one section: its fixed layer would leave the tile
  let html = r.html.replace(/^<body class="bg bg--page (bg-[a-z-]+)">([\s\S]*)<!-- the page -->\n<\/body>$/, '<section class="bg $1">$2<div class="bg-content">\u2026</div>\n</section>');
  html = html.replace(/(<div class="bg-content">(?:<div class="bg-(?:panel|card)">)?)…[^<]*?(?:…)?(<\/div>)/, `$1${CONTENT}$2`);
  if (!html.includes(CONTENT)) throw new Error(`bg-demo: no content slot in ${r.id}`);
  const m = DEMO_MEDIA[r.id];
  if (m?.img) html = html.replace(/src="…[^"]*"/, `src="${m.img}"`).replace(/ loading="lazy"/, "");
  if (m?.webm) html = html.replace(/ poster="[^"]*"/, "").replace('src="loop.webm"', `src="${m.webm}"`).replace('src="loop.mp4"', `src="${m.mp4}"`);
  if (/src="…|loop\.webm/.test(html)) throw new Error(`bg-demo: placeholder media left in ${r.id}`);
  return { html, css: r.css, js: r.js || "" };
}

/** Every recipe's demo parts, keyed by id. */
export const DEMO_PARTS = Object.fromEntries(BG_RECIPES.map((r) => [r.id, demoParts(r)]));
export { BG_BASE, BG_RUNTIME };
export const CONTENT_SLOT = CONTENT;

/**
 * Browser source for `bgDoc(parts, vars, opts)`: a whole HTML page running one background full-bleed, for an
 * iframe's srcdoc. vars is { "--bg": "#…", … }; opts: { reduced, content, extraCss, cls }.
 * The runtime and the recipe's JS run inside the frame, so the frame's own visibility pauses it.
 */
export const BG_DOC_SRC = `function bgDoc(d, base, runtime, vars, o) {
  o = o || {};
  const v = Object.entries(vars).map(([k, x]) => k + ':' + x).join(';');
  const html = d.html.replace(${JSON.stringify(CONTENT)}, o.content || '').replace('class="bg bg-', 'class="bg ' + (o.cls ? o.cls + ' ' : '') + 'bg-');
  return '<!DOCTYPE html><html' + (o.reduced ? ' data-motion="reduce"' : '') + '><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><style>'
    + ':root{' + v + '}*{box-sizing:border-box}html,body{margin:0;height:100%;background:var(--bg)}body{font:16px/1.5 system-ui,sans-serif;overflow:hidden}'
    + '.bg{min-height:100vh;display:grid;align-items:center}' + base + '\\n' + d.css + '\\n' + (o.extraCss || '')
    + '</style></head><body>' + html + (d.js ? '<script>' + runtime + '\\n' + d.js + '<\\/script>' : '') + '</body></html>';
}`;
