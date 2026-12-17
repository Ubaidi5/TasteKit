// The with/without comparison page (compare/index.html): the same brief built twice by the same model under the
// same rules, once with TasteKit and once without, shown blind as A and B. Two rounds, newest first:
//   round 2 (compare/v2/, tastekit-mcp@0.4.0): the brief plus the client's facts and photos (compare/v2/facts/);
//   round 1 (compare/, tastekit-mcp@0.3.2): the one-line brief alone, no photos.
//   node scripts/build-compare.mjs           write compare/index.html from compare/compare.json
//   node scripts/build-compare.mjs --shots [--round v2] [--only bakery,gym]   first take the stills (Playwright + Pillow, run by hand, not in CI):
//                                            compare/<slug>/<a|b>-desktop.webp (1440 wide, shown at half size)
//                                            compare/<slug>/<a|b>-phone.webp   (390 wide)
// Which letter used TasteKit was decided by a coin flip per brief and is stored in compare.json ("tastekit").
// The builds, their prompts and logs live next to the page: compare/<slug>/<a|b>/index.html, BUILD-LOG.md,
// tastekit-spec.md next to the TasteKit build, and compare/PROMPTS.md.
import { spawn, spawnSync } from "node:child_process";
import { existsSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { createServer } from "node:net";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { FONTS_HREF, SHELL_CSS, SHELL_JS, bar, esc, foot } from "./shell.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const DIR = join(ROOT, "compare");
const data = JSON.parse(readFileSync(join(DIR, "compare.json"), "utf8"));
const v2 = JSON.parse(readFileSync(join(DIR, "v2", "compare.json"), "utf8"));
// Each round: its folder under compare/ ("" for round 1), its data, the id prefix of its briefs.
const ROUNDS = [{ dir: "v2", data: v2, id: "v2-" }, { dir: "", data, id: "" }];
const SIDES = ["a", "b"];
// Markdown files open on GitHub, where they are rendered (Pages would serve them as plain text).
const GH = "https://github.com/Ubaidi5/TasteKit/blob/main/compare";

if (process.argv.includes("--shots")) await shoot();

let R = ROUNDS[0]; // the round being written
const at = (path) => `${R.dir ? R.dir + "/" : ""}${path}`;
const still = (b, s, kind) => at(`${b.slug}/${s}-${kind}.webp`);
const has = (f) => existsSync(join(DIR, f));

const side = (b, s) => `<figure class="side" data-side="${s}">
          <figcaption class="side-head"><span class="side-letter">${s.toUpperCase()}</span><span class="side-tag mono" data-tag hidden></span><a class="u side-open" href="${at(`${b.slug}/${s}/index.html`)}">Open ${s.toUpperCase()} live&nbsp;↗</a></figcaption>
          <div class="shots">
            ${has(still(b, s, "desktop")) ? `<div class="shot shot--desk" tabindex="0" role="img" aria-label="Build ${s.toUpperCase()} for “${esc(b.brief)}”, desktop, full page (scrolls)"><img src="${still(b, s, "desktop")}" alt="" width="720" loading="lazy" decoding="async"></div>` : `<a class="shot shot--desk shot--none" href="${at(`${b.slug}/${s}/index.html`)}">Open the live page</a>`}
            ${has(still(b, s, "phone")) ? `<div class="shot shot--phone" tabindex="0" role="img" aria-label="Build ${s.toUpperCase()}, phone, full page (scrolls)"><img src="${still(b, s, "phone")}" alt="" width="390" loading="lazy" decoding="async"></div>` : ""}
          </div>
          <p class="side-files mono" data-files hidden><a class="u" href="${GH}/${at(`${b.slug}/${s}/BUILD-LOG.md`)}" rel="noopener">Build log&nbsp;↗</a>${s === b.tastekit ? ` · <a class="u" href="${GH}/${at(`${b.slug}/${s}/tastekit-spec.md`)}" rel="noopener">TasteKit spec it built from&nbsp;↗</a>` : ""}</p>
          ${b.notes?.[s] ? `<p class="side-note" data-files hidden>${esc(b.notes[s])}</p>` : ""}
        </figure>`;

const pair = (b) => `<section class="pair" id="${R.id}${b.slug}" aria-labelledby="${R.id}${b.slug}-title" data-tastekit="${b.tastekit}">
      <header class="pair-head">
        <p class="mono">${esc(R.data.round)} · ${esc(b.niche)}</p>
        <h2 id="${R.id}${b.slug}-title">“${esc(b.brief)}”</h2>${R.dir ? `
        <p class="pair-facts"><a class="u" href="${GH}/${at(`facts/${b.slug}.md`)}" rel="noopener">What the client told both builds&nbsp;↗</a></p>` : ""}
      </header>
      <div class="sides">
        ${SIDES.map((s) => side(b, s)).join("\n        ")}
      </div>
      <div class="guess" data-guess>
        <p class="guess-q">Which one used TasteKit?</p>
        <div class="guess-btns"><button type="button" class="btn" data-pick="a">A</button><button type="button" class="btn" data-pick="b">B</button><button type="button" class="guess-skip u" data-pick="">Just show me</button></div>
        <p class="guess-out" data-out aria-live="polite"></p>
      </div>
    </section>`;

const CSS = `
main { display: block; }
.cmp-intro { padding: clamp(32px, 6vh, 80px) var(--gutter) clamp(32px, 5vh, 64px); }
.cmp-intro .intro-k { display: flex; justify-content: space-between; gap: 8px 24px; flex-wrap: wrap; color: var(--muted); padding-bottom: 18px; margin: 0 0 clamp(24px, 4.5vh, 52px); border-bottom: 1px solid var(--rule); }
.cmp-intro h1 { margin: 0; font: 400 clamp(44px, 7vw, 116px)/.94 var(--serif); letter-spacing: -.035em; max-width: 14ch; }
.cmp-intro h1 em { color: var(--muted); }
.cmp-lede { margin: clamp(20px, 3vh, 32px) 0 0; max-width: 58ch; font-size: clamp(17px, 1.4vw, 19px); color: var(--ink-2); }
.rules { margin: clamp(28px, 4vh, 44px) 0 0; padding: 0; list-style: none; display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 250px), 1fr)); gap: 0 32px; border-top: 1px solid var(--rule); }
.rules li { padding: 16px 0; border-bottom: 1px solid var(--rule); font-size: 15px; color: var(--ink-2); }
.rules b { display: block; font-weight: 600; color: var(--ink); margin-bottom: 2px; }
.rules code { font: 400 13px/1.4 var(--mono); }
.jump { margin: 24px 0 0; display: flex; flex-wrap: wrap; gap: 4px 22px; }
.jump a { padding-block: 10px; font-size: 15px; }
.btn { display: inline-flex; align-items: center; justify-content: center; gap: 10px; min-height: 48px; min-width: 64px; padding: 0 22px; border-radius: 999px; border: 1px solid var(--ink); background: transparent; font-size: 16px; font-weight: 500; cursor: pointer; transition: background .3s var(--ease), color .3s var(--ease); }
.btn:hover, .btn:focus-visible { background: var(--ink); color: var(--paper); }

.pair { padding: clamp(40px, 7vh, 88px) var(--gutter); border-top: 1px solid var(--rule); }
.pair-head { display: grid; gap: 10px; margin-bottom: clamp(24px, 4vh, 40px); }
.pair-head .mono { color: var(--muted); margin: 0; }
.pair-head .pair-facts { margin: 0; font-size: 15px; }
.pair-head .pair-facts a { padding-block: 8px; display: inline-block; }
.round { padding: clamp(40px, 7vh, 88px) var(--gutter) clamp(8px, 2vh, 24px); border-top: 2px solid var(--ink); }
.round .intro-k { display: flex; justify-content: space-between; gap: 8px 24px; flex-wrap: wrap; color: var(--muted); margin: 0 0 18px; }
.round h2 { margin: 0; font: 400 clamp(34px, 4.6vw, 68px)/1 var(--serif); letter-spacing: -.03em; max-width: 22ch; }
.round > p:not(.intro-k) { margin: 18px 0 0; max-width: 62ch; color: var(--ink-2); }
.pair-head h2 { margin: 0; font: 400 clamp(28px, 3.6vw, 52px)/1.04 var(--serif); letter-spacing: -.02em; max-width: 24ch; }
.sides { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: clamp(20px, 3vw, 48px); }
.side { margin: 0; min-width: 0; }
.side-head { display: flex; align-items: center; gap: 12px; flex-wrap: wrap; margin-bottom: 14px; }
.side-letter { display: inline-grid; place-items: center; width: 44px; height: 44px; border-radius: 50%; background: var(--ink); color: var(--paper); font: 400 24px/1 var(--serif); }
.side-tag { padding: 7px 10px; border-radius: 999px; border: 1px solid var(--rule-strong); color: var(--ink-2); }
.side-tag.is-tk { background: var(--accent); border-color: var(--accent); color: #fff; }
.side-open { margin-left: auto; font-size: 15px; font-weight: 500; padding-block: 10px; }
.shots { display: grid; grid-template-columns: minmax(0, 1fr) clamp(96px, 24%, 160px); gap: 12px; align-items: start; }
.shot { overflow-y: auto; overscroll-behavior: contain; border: 1px solid var(--rule); border-radius: 12px; background: var(--paper-2); scrollbar-width: thin; }
.shot img { width: 100%; height: auto; }
.shot--desk, .shot--phone { height: clamp(360px, 62vh, 640px); }
.shot--phone { border-radius: 18px; }
.shot--none { display: grid; place-items: center; min-height: 240px; font-weight: 500; }
.side-files { margin: 12px 0 0; color: var(--muted); }
.side-files a { padding-block: 8px; display: inline-block; color: var(--ink); }
.side-note { margin: 6px 0 0; font-size: 14px; color: var(--muted); max-width: 52ch; }
.guess { margin-top: clamp(24px, 4vh, 40px); display: flex; flex-wrap: wrap; align-items: center; gap: 12px 20px; }
.guess-q { margin: 0; font: 400 clamp(22px, 2.2vw, 30px)/1.1 var(--serif); }
.guess-btns { display: flex; flex-wrap: wrap; align-items: center; gap: 10px 14px; }
.guess-skip { border: 0; background: none; padding: 12px 2px; font-size: 15px; color: var(--muted); cursor: pointer; }
.guess-out { flex-basis: 100%; margin: 0; font-size: 16px; color: var(--ink-2); }
.guess-out:empty { display: none; }
.guess.is-done .guess-btns { display: none; }

.cmp-end { padding: clamp(40px, 7vh, 88px) var(--gutter); border-top: 1px solid var(--rule); display: grid; gap: 16px; }
.cmp-end h2 { margin: 0; font: 400 clamp(30px, 4vw, 56px)/1 var(--serif); letter-spacing: -.02em; }
.cmp-end p { margin: 0; max-width: 60ch; color: var(--ink-2); }
.cmp-end .jump a { font-weight: 500; }

@media (max-width: 860px) {
  .sides { grid-template-columns: minmax(0, 1fr); gap: 40px; }
  .shot--desk, .shot--phone { height: clamp(320px, 56vh, 520px); }
}
@media (max-width: 420px) { .shots { grid-template-columns: minmax(0, 1fr) 92px; gap: 8px; } }
`;

const JS = `
document.querySelectorAll('.pair').forEach((pair) => {
  const tk = pair.dataset.tastekit, guess = pair.querySelector('[data-guess]'), out = pair.querySelector('[data-out]');
  pair.querySelectorAll('[data-pick]').forEach((btn) => btn.addEventListener('click', () => {
    const pick = btn.dataset.pick;
    pair.querySelectorAll('.side').forEach((s) => {
      const tag = s.querySelector('[data-tag]'), mine = s.dataset.side === tk;
      tag.textContent = mine ? 'With TasteKit' : 'Without TasteKit'; tag.classList.toggle('is-tk', mine); tag.hidden = false;
      s.querySelectorAll('[data-files]').forEach((el) => { el.hidden = false; });
    });
    out.textContent = (pick ? 'You picked ' + pick.toUpperCase() + (pick === tk ? '. Right: ' : '. Not this time: ') : '')
      + tk.toUpperCase() + ' was built with TasteKit, ' + (tk === 'a' ? 'B' : 'A') + ' without it.';
    guess.classList.add('is-done'); out.setAttribute('tabindex', '-1'); out.focus({ preventScroll: true });
  }));
});
`;

const RULES = {
  v2: (r) => `<li><b>The client's facts, for both</b>Each brief came with a fact sheet from a made-up client: name, prices, hours, contacts, reviews and photos where they had them. Both builds got the same sheet and the same rules: one self-contained page, the client's photos only, nothing invented. <a class="u" href="${GH}/v2/PROMPTS.md" rel="noopener">The exact prompts&nbsp;↗</a></li>
      <li><b>One take each</b>Each build checked its page once at desktop and phone width and stopped. Nothing was edited afterwards. We then ran <code>tastekit check</code> (320, 768 and 1440px) and the <code>audit</code> lint on every build; what they found is noted under the build after you guess.</li>
      <li><b>Nothing left out</b>Every build made for this round is shown, whichever way it went.</li>
      <li><b>The only difference</b>The TasteKit build ran ${esc(r.engine)}: <code>decide</code> with the client's facts, the lab code for its sections (<code>code</code>), then <code>audit</code> and <code>check</code>.</li>`,
  v1: (r) => `<li><b>Same model, same rules</b>One self-contained page, no photos for either, no invented reviews, numbers or contacts. <a class="u" href="${GH}/PROMPTS.md" rel="noopener">The exact prompts&nbsp;↗</a></li>
      <li><b>One take each</b>Each build checked its page once at desktop and phone width and stopped. Nothing was edited afterwards. We then ran one overflow check on every build at 320, 390 and 1440px; what it found is noted under the build after you guess.</li>
      <li><b>Nothing left out</b>Every build made for this page is shown, whichever way it went.</li>
      <li><b>The only difference</b>The TasteKit build ran <code>tastekit decide</code> (${esc(r.engine)}) and built from that spec.</li>`,
};

function roundHtml(r) {
  const key = r.dir || "v1";
  return `<section class="round" id="round-${key}" aria-labelledby="round-${key}-title">
    <p class="intro-k mono"><span>${esc(r.data.round)}</span><span>${esc(r.data.engine)} · ${esc(r.data.date)}</span></p>
    <h2 id="round-${key}-title">${esc(r.data.title)}</h2>
    <p>${esc(r.data.summary)}</p>
    <ul class="rules">
      ${RULES[key](r.data)}
    </ul>
    <nav class="jump" aria-label="Briefs in ${esc(r.data.round)}">${r.data.briefs.map((b) => `<a class="u" href="#${r.id}${b.slug}">${esc(b.niche)} ↓</a>`).join("")}</nav>
  </section>

  ${r.data.briefs.map(pair).join("\n\n  ")}`;
}

const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>With or without TasteKit · TasteKit by KarachiSol</title>
<meta name="description" content="The same one-line brief, built twice by the same AI model under the same rules: once with TasteKit, once without. Shown blind as A and B. Guess which is which.">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="${FONTS_HREF}">
<style>
${SHELL_CSS}
${CSS}
</style>
</head>
<body>
<div class="grain" aria-hidden="true"></div>
${bar("compare", "..")}
<main id="main">
  <section class="cmp-intro" aria-labelledby="cmp-title">
    <p class="intro-k mono"><span>With or without</span><span>${ROUNDS.length} rounds · latest ${esc(v2.date)}</span></p>
    <h1 id="cmp-title">Same brief, same AI. <em>One had TasteKit.</em></h1>
    <p class="cmp-lede">Each brief below was built twice by the same AI model, under the same written rules. One build used TasteKit; the other designed on its own. A coin flip decided which build is A and which is B. Look at both, pick the one you think used TasteKit, then see. There are two rounds: the newest first.</p>
    <nav class="jump" aria-label="Rounds on this page">${ROUNDS.map((r) => `<a class="u" href="#round-${r.dir || "v1"}">${esc(r.data.round)}: ${esc(r.data.engine)} ↓</a>`).join("")}</nav>
  </section>

  ${ROUNDS.map((r) => { R = r; return roundHtml(r); }).join("\n\n  ")}

  <section class="cmp-end" aria-labelledby="cmp-end-title">
    <h2 id="cmp-end-title">Try it on your own brief.</h2>
    <p>Add TasteKit to your AI tool and ask for a site in one line, or see what it decides for your brief right here in the browser.</p>
    <div class="jump"><a class="u" href="../index.html#install">Add it to your AI tool →</a><a class="u" href="../playground/index.html">Try a brief →</a><a class="u" href="../index.html#work">All sites →</a></div>
  </section>
</main>
${foot("..", "compare")}
<script>
${SHELL_JS}
${JS}
</script>
</body>
</html>
`;

writeFileSync(join(DIR, "index.html"), html);
console.log(`compare: ${ROUNDS.map((r) => `${r.data.round} ${r.data.briefs.length} briefs`).join(", ")} → ${join(DIR, "index.html")}`);

async function shoot() {
  let chromium;
  try { ({ chromium } = await import("playwright")); } catch { ({ chromium } = createRequire(import.meta.url)("playwright")); }
  const port = await new Promise((ok, no) => { const s = createServer(); s.unref(); s.on("error", no); s.listen(0, "127.0.0.1", () => { const { port } = s.address(); s.close(() => ok(port)); }); });
  const server = spawn("python3", ["-m", "http.server", String(port), "--bind", "127.0.0.1", "--directory", ROOT], { stdio: "ignore" });
  const base = `http://127.0.0.1:${port}`;
  for (let i = 0; ; i++) {
    try { if ((await fetch(base + "/")).ok) break; } catch { /* not up yet */ }
    if (i > 50) throw new Error("local server did not start");
    await new Promise((r) => setTimeout(r, 100));
  }
  const browser = await chromium.launch();
  const VIEWS = { desktop: { width: 1440, height: 900, scale: 0.5, maxH: 16000 }, phone: { width: 390, height: 844, scale: 1, maxH: 16000 } };
  const jpgs = [];
  try {
    const only = process.argv.includes("--only") ? process.argv[process.argv.indexOf("--only") + 1].split(",") : null;
    const round = process.argv.includes("--round") ? process.argv[process.argv.indexOf("--round") + 1] : "v2";
    const r = ROUNDS.find((x) => (x.dir || "v1") === round) ?? ROUNDS[0];
    const base2 = r.dir ? `compare/${r.dir}` : "compare";
    for (const b of r.data.briefs.filter((b) => !only || only.includes(b.slug))) for (const s of SIDES) for (const [kind, v] of Object.entries(VIEWS)) {
      const ctx = await browser.newContext({ viewport: { width: v.width, height: v.height }, deviceScaleFactor: v.scale, reducedMotion: "reduce" });
      const page = await ctx.newPage();
      await page.goto(`${base}/${base2}/${b.slug}/${s}/index.html`, { waitUntil: "load", timeout: 60_000 });
      await page.evaluate(() => document.fonts.ready);
      // Scroll the whole page so scroll reveals fire, then go back up and paint everything.
      const h = Math.min(await page.evaluate(() => document.documentElement.scrollHeight), v.maxH);
      for (let y = 0; y <= h; y += v.height / 2) { await page.evaluate((y) => scrollTo(0, y), y); await page.waitForTimeout(120); }
      await page.evaluate(() => scrollTo(0, 0));
      await page.addStyleTag({ content: "*, *::before, *::after { content-visibility: visible !important; }" });
      await page.waitForLoadState("networkidle", { timeout: 20_000 }).catch(() => {});
      await page.waitForTimeout(1200);
      const full = Math.min(await page.evaluate(() => document.documentElement.scrollHeight), v.maxH);
      const file = join(ROOT, base2, b.slug, `${s}-${kind}.jpg`);
      await page.screenshot({ path: file, type: "jpeg", quality: 90, fullPage: true, clip: { x: 0, y: 0, width: v.width, height: full } });
      jpgs.push(file);
      console.log(`${b.slug}/${s} ${kind}: ${v.width}×${full}`);
      await ctx.close();
    }
  } finally {
    await browser.close();
    server.kill();
  }
  const py = `import sys\nfrom PIL import Image\nfor f in sys.argv[1:]:\n    Image.open(f).convert("RGB").save(f[:-4] + ".webp", "WEBP", quality=74, method=6)`;
  const r = spawnSync("python3", ["-c", py, ...jpgs], { stdio: "inherit" });
  if (r.status !== 0) process.exit(1);
  for (const f of jpgs) rmSync(f);
}
