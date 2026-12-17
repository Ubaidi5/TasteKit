// `tastekit check <file|url>`: open the built page in a real browser at phone, tablet and desktop widths and list
// what a visitor would hit: the page scrolls sideways, a box runs off the screen or is cut by its parent, a visible
// [REPLACE] sits in display type, an image doesn't load. Needs Playwright; without it, `--script` prints the same
// check as browser JS to run in any browser tool.

import { createRequire } from "node:module";
import { existsSync } from "node:fs";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";

export const CHECK_WIDTHS = [320, 768, 1440];

/** The in-page check (a function body, run with no arguments; returns a list of findings). */
export const PAGE_CHECK_JS = String.raw`(() => {
  const out = [];
  const W = innerWidth;
  const shown = (e) => {
    for (let n = e; n && n !== document.documentElement; n = n.parentElement) {
      const cs = getComputedStyle(n);
      if (cs.display === "none" || cs.visibility === "hidden" || cs.opacity === "0" || n.hidden || cs.position === "fixed" || n.getAttribute("aria-hidden") === "true" || (n.tagName === "DIALOG" && !n.open)) return false;
    }
    return true;
  };
  const scrollable = (e) => {
    const w = e.getBoundingClientRect().width;
    for (let n = e.parentElement; n && n !== document.body; n = n.parentElement) {
      const ox = getComputedStyle(n).overflowX;
      if (ox === "auto" || ox === "scroll") return true;
      if ((ox === "hidden" || ox === "clip") && w > W * 0.9) return true;
    }
    return false;
  };
  const name = (e) => e.tagName.toLowerCase() + (e.id ? "#" + e.id : "") + (typeof e.className === "string" && e.className.trim() ? "." + e.className.trim().split(/\s+/)[0] : "");
  const text = (e) => (e.textContent || "").trim().replace(/\s+/g, " ").slice(0, 48);
  const sw = document.documentElement.scrollWidth;
  if (sw > W + 1) out.push({ kind: "sideways-scroll", detail: "the page is " + sw + "px wide on a " + W + "px screen, so it scrolls sideways" });
  const boxes = [];
  for (const e of document.body.querySelectorAll("*")) {
    const r = e.getBoundingClientRect();
    if (r.width < 24 || r.height < 8 || (r.right <= W + 2 && r.left >= -2)) continue;
    if (/skip/i.test(String(e.className)) || !shown(e) || scrollable(e) || boxes.some((b) => b.contains(e))) continue;
    boxes.push(e);
    out.push({ kind: "off-screen", detail: name(e) + " runs from " + Math.round(r.left) + " to " + Math.round(r.right) + "px" + (text(e) ? ' ("' + text(e) + '")' : "") });
  }
  for (const e of document.body.querySelectorAll("h1, h2, h3, [class*=display], [class*=title], strong, b, p, span, a, button")) {
    if (!/\[REPLACE/i.test(e.textContent || "") || !shown(e)) continue;
    if ([...e.children].some((c) => /\[REPLACE/i.test(c.textContent || ""))) continue;
    const size = parseFloat(getComputedStyle(e).fontSize);
    if (/^H[1-3]$/.test(e.tagName) || size >= 28) out.push({ kind: "replace-in-display", detail: name(e) + " shows '" + text(e) + "' at " + Math.round(size) + "px" });
  }
  for (const img of document.images) if (img.complete && img.naturalWidth === 0 && shown(img) && img.getAttribute("loading") !== "lazy") out.push({ kind: "broken-image", detail: (img.currentSrc || img.src).slice(0, 90) });
  return out;
})()`;

const WHAT: Record<string, string> = {
  "sideways-scroll": "Fix the widest box (grid tracks with min-width, fixed widths, long words) or let it wrap; never hide it with overflow-x on the body.",
  "off-screen": "The visitor can't reach it. Let it wrap or shrink (minmax(0, 1fr), clamp()), or put it in a row that scrolls on purpose.",
  "replace-in-display": "Write a believable placeholder in display type and mark it with data-replace or a <!-- [REPLACE] --> comment; keep visible [REPLACE] for small labels.",
  "broken-image": "Fix the path or the link, or use the spec's stand-in photo.",
};

async function loadChromium(): Promise<{ launch: () => Promise<any> } | undefined> {
  const name = "playwright";
  try { return (await import(name)).chromium; } catch { /* try the project, then this package */ }
  for (const from of [join(process.cwd(), "noop.js"), import.meta.url]) {
    try { return createRequire(from)(name).chromium; } catch { /* next */ }
  }
  return undefined;
}

export interface CheckResult { width: number; kind: string; detail: string }

export async function checkPage(target: string, widths = CHECK_WIDTHS): Promise<CheckResult[]> {
  const chromium = await loadChromium();
  if (!chromium) throw new Error("Playwright isn't installed. Run `npm i -D playwright && npx playwright install chromium`, or print the check with `tastekit check --script` and run it in your browser tool at 320, 768 and 1440px.");
  const url = /^https?:\/\//i.test(target) ? target : existsSync(target) ? pathToFileURL(resolve(target)).href : "";
  if (!url) throw new Error(`Can't find ${target}`);
  const browser = await chromium.launch();
  const out: CheckResult[] = [];
  try {
    for (const width of widths) {
      const page = await browser.newPage({ viewport: { width, height: 900 }, reducedMotion: "reduce" });
      await page.goto(url, { waitUntil: "load" });
      await page.waitForTimeout(400);
      for (const f of (await page.evaluate(PAGE_CHECK_JS)) as Array<{ kind: string; detail: string }>) out.push({ width, ...f });
      await page.close();
    }
  } finally {
    await browser.close();
  }
  return out;
}

export function formatCheck(target: string, results: CheckResult[], widths = CHECK_WIDTHS): string {
  if (!results.length) return `## Page check: ${target}\nNothing found at ${widths.join(", ")}px: no sideways scroll, nothing off the screen, no [REPLACE] in display type, every image loads. Still look at it yourself.`;
  const lines = [`## Page check: ${target}`, `${results.length} finding(s) at ${widths.join(", ")}px. Fix each, then run the check again.`, ""];
  for (const kind of [...new Set(results.map((r) => r.kind))]) {
    lines.push(`**${kind}** — ${WHAT[kind] ?? ""}`);
    for (const r of results.filter((x) => x.kind === kind).slice(0, 12)) lines.push(`- @${r.width}px: ${r.detail}`);
  }
  return lines.join("\n");
}
