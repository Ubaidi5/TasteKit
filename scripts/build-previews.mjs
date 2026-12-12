// Takes the still previews the gallery shows for each site and lab card: previews/<dir>.jpg,
// then the smaller WebP copies the gallery serves with srcset (scripts/preview-variants.py).
// The gallery falls back to a live iframe for a site that has no preview yet, so this is run by hand
// (it needs Playwright and Python), not in CI. Re-run it after a site changes.
//   node scripts/build-previews.mjs             every site and lab card
//   node scripts/build-previews.mjs --only safar
// Each page is served from the repo over http on a free local port and shot at 1440 px wide and
// 3200 px down, at 0.75x: a 1080 × 2400 JPEG. Site cards get <dir>-540/-1080.webp of the whole still;
// lab cards (the labs carousel) get <dir>-top-480/-960.webp of the first screen.
import { spawn, spawnSync } from "node:child_process";
import { mkdirSync, statSync } from "node:fs";
import { createRequire } from "node:module";
import { createServer } from "node:net";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { LABS, cardDirs } from "./sites.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const OUT = join(ROOT, "previews");
const W = 1440, H = 3200, VIEW_H = 900, SCALE = 0.75, QUALITY = 72;
// Extra settle time for sites whose first screen waits on something (a preloader, a slow reveal).
const EXTRA_WAIT = {};
// Per-site fixes, run in the page just before the shot, for effects a single still cannot show.
const PREPARE = {
  // The page colour follows the section at the middle of the viewport (light → dark brown → light).
  // A still shows all three sections at once, so each one paints its own colours.
  kaarvan: () => document.querySelectorAll("[data-bg][data-fg]").forEach((s) => {
    s.style.setProperty("--page-bg", s.dataset.bg); s.style.setProperty("--page-fg", s.dataset.fg);
    s.style.background = "var(--page-bg)"; s.style.color = "var(--page-fg)";
  }),
};

const args = process.argv.slice(2);
const only = args.includes("--only") ? args[args.indexOf("--only") + 1] : null;
const all = cardDirs(ROOT);
if (only && !all.includes(only)) { console.error(`--only ${only}: not a site or lab card. Cards: ${all.join(", ")}`); process.exit(1); }
const dirs = only ? [only] : all;

let chromium;
try { ({ chromium } = await import("playwright")); } catch { ({ chromium } = createRequire(import.meta.url)("playwright")); }

const freePort = () => new Promise((ok, no) => { const s = createServer(); s.unref(); s.on("error", no); s.listen(0, "127.0.0.1", () => { const { port } = s.address(); s.close(() => ok(port)); }); });
const port = await freePort();
const server = spawn("python3", ["-m", "http.server", String(port), "--bind", "127.0.0.1", "--directory", ROOT], { stdio: "ignore" });
const stop = () => { if (server.exitCode === null) server.kill(); };
process.on("exit", stop);
for (const sig of ["SIGINT", "SIGTERM"]) process.on(sig, () => { stop(); process.exit(130); });

const base = `http://127.0.0.1:${port}`;
for (let i = 0; ; i++) {
  try { if ((await fetch(base + "/")).ok) break; } catch { /* not up yet */ }
  if (i > 50) throw new Error("local server did not start");
  await new Promise((r) => setTimeout(r, 100));
}

mkdirSync(OUT, { recursive: true });
const browser = await chromium.launch();
let failed = 0;
const shot = [];
try {
  for (const dir of dirs) {
    const ctx = await browser.newContext({ viewport: { width: W, height: VIEW_H }, deviceScaleFactor: SCALE, reducedMotion: "reduce" });
    const page = await ctx.newPage();
    try {
      await page.goto(`${base}/${dir}/index.html`, { waitUntil: "load", timeout: 60_000 });
      await page.evaluate(() => document.fonts.ready);
      // Scroll through the first 3200 px so scroll reveals fire and lazy images load, then go back up.
      for (let y = 0; y <= H; y += VIEW_H / 2) { await page.evaluate((y) => scrollTo(0, y), y); await page.waitForTimeout(150); }
      await page.evaluate(() => scrollTo(0, 0));
      // Sections with content-visibility: auto (attarhouse, smashbros) are not painted below the viewport
      // in a full-page shot, so paint everything.
      await page.addStyleTag({ content: "*, *::before, *::after { content-visibility: visible !important; }" });
      if (PREPARE[dir]) await page.evaluate(PREPARE[dir]);
      await page.waitForLoadState("networkidle", { timeout: 20_000 }).catch(() => {});
      await page.evaluate(() => document.fonts.ready);
      await page.waitForTimeout(1500 + (EXTRA_WAIT[dir] ?? 0));
      const file = join(OUT, `${dir}.jpg`);
      await page.screenshot({ path: file, type: "jpeg", quality: QUALITY, fullPage: true, clip: { x: 0, y: 0, width: W, height: H } });
      console.log(`${dir.padEnd(20)} ${(statSync(file).size / 1024).toFixed(0).padStart(4)} KB`);
      shot.push(dir);
    } catch (e) {
      failed++;
      console.error(`${dir}: ${e.message}`);
    } finally {
      await ctx.close();
    }
  }
} finally {
  await browser.close();
  stop();
}
if (shot.length) {
  const top = shot.filter((d) => LABS[d]);
  const r = spawnSync("python3", [join(ROOT, "scripts/preview-variants.py"), ...(top.length ? ["--top", top.join(",")] : []), ...shot], { stdio: "inherit" });
  if (r.status !== 0) failed++;
}
if (failed) process.exit(1);
