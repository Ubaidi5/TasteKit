// The overflow check run on every with/without build after it was made (compare/<brief>/<a|b>/index.html),
// at 320, 390 and 1440 px. It lists visible boxes that run past the screen's edge and that the visitor
// can't scroll to: cut off by a clipping parent, or simply off-screen. Long strips that are meant to be cut
// (marquees wider than the screen) and skip links are left out. What it finds goes into compare.json "notes".
//   node scripts/check-compare-overflow.mjs        (needs Playwright)
import { createRequire } from "node:module";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const data = JSON.parse(readFileSync(join(ROOT, "compare/compare.json"), "utf8"));
let chromium;
try { ({ chromium } = await import("playwright")); } catch { ({ chromium } = createRequire(import.meta.url)("playwright")); }

const browser = await chromium.launch();
let found = 0;
for (const b of data.briefs) for (const s of ["a", "b"]) for (const w of [1440, 390, 320]) {
  const page = await browser.newPage({ viewport: { width: w, height: 900 }, reducedMotion: "reduce" });
  await page.goto(pathToFileURL(join(ROOT, "compare", b.slug, s, "index.html")).href, { waitUntil: "load" });
  await page.waitForTimeout(400);
  const hits = await page.evaluate(() => {
    const shown = (e) => {
      for (let n = e; n && n !== document.documentElement; n = n.parentElement) {
        const cs = getComputedStyle(n);
        if (cs.display === "none" || cs.visibility === "hidden" || cs.opacity === "0" || n.hidden || cs.position === "fixed" || n.getAttribute("aria-hidden") === "true" || (n.tagName === "DIALOG" && !n.open)) return false;
      }
      return true;
    };
    const meant = (e) => {
      const w = e.getBoundingClientRect().width;
      for (let n = e.parentElement; n && n !== document.body; n = n.parentElement) {
        const ox = getComputedStyle(n).overflowX;
        if (ox === "auto" || ox === "scroll") return true; // the visitor can scroll to it
        if ((ox === "hidden" || ox === "clip") && w > innerWidth * 0.9) return true; // a strip meant to be cut
      }
      return false;
    };
    const out = [];
    for (const e of document.body.querySelectorAll("*")) {
      const r = e.getBoundingClientRect();
      if (r.width < 24 || r.height < 8 || (r.right <= innerWidth + 2 && r.left >= -2)) continue;
      if (/skip/i.test(String(e.className)) || !shown(e) || meant(e) || out.some((o) => o.el.contains(e))) continue;
      out.push({ el: e, d: `${e.tagName.toLowerCase()}.${String(e.className).split(" ")[0]} ${Math.round(r.left)}→${Math.round(r.right)} "${e.textContent.trim().replace(/\s+/g, " ").slice(0, 40)}"` });
    }
    return out.map((o) => o.d);
  });
  for (const h of hits) { found++; console.log(`${b.slug}/${s} @${w}px: ${h}`); }
  await page.close();
}
await browser.close();
console.log(found ? `${found} box(es) run off the screen` : "no box runs off the screen");
