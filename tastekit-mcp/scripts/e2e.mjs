// End-to-end test: talks to the built server over stdio AND over HTTP
// exactly like Claude/Cursor would.
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StdioClientTransport } from "@modelcontextprotocol/sdk/client/stdio.js";
import { StreamableHTTPClientTransport } from "@modelcontextprotocol/sdk/client/streamableHttp.js";
import { spawn } from "node:child_process";
import assert from "node:assert/strict";

const brief = {
  product: "A CLI + API that deploys Python ML models to GPUs in one command",
  audience: "ML engineers at startups",
  goal: "Sign up / start a trial",
  pageType: "Landing page",
  vibe: "technical, precise, dark",
  motion: "Expressive",
  theme: "Dark",
  brand: "#22C55E",
  stack: "Next.js + Tailwind",
};

const SLOP = `<html><body><div class="bg-gradient-to-r from-purple-600 to-indigo-600 text-center">
<h1 class="text-center">🚀 Unlock the power of AI</h1><p class="text-center">Seamless, cutting-edge solutions to supercharge your workflow. Lorem ipsum.</p>
<div class="grid md:grid-cols-3"><div class="rounded-2xl shadow-lg"><div class="rounded-full bg-indigo-100">⚡</div></div>
<div class="rounded-2xl shadow-lg"><div class="rounded-full bg-indigo-100">🔒</div></div><div class="rounded-2xl shadow-lg">x</div></div>
<button class="bg-indigo-600 transition-all hover:scale-105">Get started</button><img src="https://via.placeholder.com/300"></div>
<style>body{font-family: Inter, sans-serif}</style></body></html>`;

const GOOD = `<html lang="en"><head><meta name="viewport" content="width=device-width, initial-scale=1"><title>GPU Deploy: run a model on an H100</title><meta name="description" content="Deploy a model to an H100 GPU from your terminal in under a minute."><link href="https://fonts.googleapis.com/css2?family=Geist:wght@400;500&family=Geist+Mono&display=swap" rel="stylesheet">
<style>:root{--bg:#08090A;--text:#EDEDEF;--accent:#22C55E;--font-display:"Geist"} body{background:var(--bg);color:var(--text);font-family:"Geist",sans-serif}
.btn{transition:transform .2s} @media (prefers-reduced-motion: reduce){*{transition:none!important}}</style></head>
<body><main><h1>Deploy a model to an H100 in 41 seconds.</h1><pre><code>gpu deploy ./model --gpu h100</code></pre>
<a class="btn" href="/signup">Start free</a><img src="/term.png" alt="Terminal showing a deploy" width="1200" height="800"></main></body></html>`;

async function exercise(client, label) {
  const tools = (await client.listTools()).tools.map((t) => t.name).sort();
  assert.deepEqual(tools, ["audit_ui", "decide_design", "get_background_catalog", "get_color_palette", "get_contact_catalog", "get_copy_guide", "get_design_spec", "get_faq_catalog", "get_features_catalog", "get_footer_catalog", "get_hero_catalog", "get_imagery", "get_layout_patterns", "get_motion_recipes", "get_nav_catalog", "get_niche_playbook", "get_pricing_catalog", "get_process_catalog", "get_section_code", "get_stats_catalog", "get_story_catalog", "get_team_catalog", "get_testimonials_catalog", "get_typography", "get_visual_style", "get_work_catalog", "list_directions", "recommend_directions", "start_design_brief"]);
  const prompts = (await client.listPrompts()).prompts.map((p) => p.name);
  assert.ok(prompts.includes("design"));

  const call = async (name, args = {}) => {
    const r = await client.callTool({ name, arguments: args });
    assert.ok(!r.isError, `${name} returned error: ${r.content?.[0]?.text}`);
    return r.content[0].text;
  };

  const decided = await call("decide_design", { request: "website for my bakery in Lahore" });
  assert.match(decided, /## What TasteKit decided/);
  assert.match(decided, /## Hero — /, "decide_design carries the hero block");
  assert.match(decided, /## Footer — /, "decide_design carries the footer block");
  assert.match(decided, /get_section_code\(\{ ids: "/, "decide_design names the section code calls");
  const code = await call("get_section_code", { ids: "wordmark-subject-front,visit-block" });
  assert.match(code, /## `wordmark-subject-front` \(hero\): desktop[\s\S]*class="stage s1"[\s\S]*### `wordmark-subject-front`: phone[\s\S]*## `visit-block` \(contact\)/, "get_section_code returns desktop and phone HTML/CSS");
  const saas = await call("decide_design", { request: "landing page for an invoicing SaaS for freelancers" });
  assert.match(saas, /## Features — /, "decide_design carries the features block");
  const feats = await call("get_features_catalog", { id: "amenity-ledger" });
  assert.match(feats, /## Features — /);
  assert.match(feats, /Every features section on phones:/);
  const wedding = await call("decide_design", { request: "wedding photographer in Lahore" });
  assert.match(wedding, /## Testimonials — /, "decide_design carries the testimonials block");
  const testi = await call("get_testimonials_catalog", { id: "stay-reviews" });
  assert.match(testi, /## Testimonials — Reviews with the stay/);
  assert.match(testi, /Every testimonials section on phones:/);
  const clinic = await call("decide_design", { request: "a dental clinic in Lahore" });
  assert.match(clinic, /## How it works — /, "decide_design carries the how-it-works block");
  const proc = await call("get_process_catalog", { id: "day-schedule" });
  assert.match(proc, /## How it works — The day, hour by hour/);
  assert.match(proc, /Every how-it-works section on phones:/);
  const gym = await call("decide_design", { request: "a gym in Lahore with membership plans" });
  assert.match(gym, /## Pricing — /, "decide_design carries the pricing block");
  const dental = await call("decide_design", { request: "a dental clinic in Lahore, 12,000 patients since 2009" });
  assert.match(dental, /## Stats — /, "decide_design carries the stats block when the brief has numbers");
  const law = await call("decide_design", { request: "a law firm in Karachi, fixed fees, free first consultation" });
  assert.match(law, /## FAQ — /, "decide_design carries the FAQ block when the niche or brief has real questions");
  const firm = await call("decide_design", { request: "a law firm in Karachi, three partners, advocates of the High Court" });
  assert.match(firm, /## Team — /, "decide_design carries the team block when the niche or brief names the people");
  const studio = await call("decide_design", { request: "an architecture studio in Lahore, 40 projects since 2004" });
  assert.match(studio, /## Work — /, "decide_design carries the work block when the niche shows its work");
  const cafe = await call("decide_design", { request: "Kapra Café in Lahore, 14 Main Boulevard Gulberg, open daily 8 am to 11 pm, WhatsApp 0300 5550142" });
  assert.match(cafe, /## Contact — /, "decide_design carries the contact block when the niche has a contact or booking section");
  assert.doesNotMatch(cafe.slice(cafe.indexOf("## Contact — ")).split("\n## ")[0], /booking calendar/, "the contact block names only the channels the brief gives");
  const ct = await call("get_contact_catalog", { id: "whatsapp-first" });
  assert.match(ct, /## Contact — WhatsApp first/);
  assert.match(ct, /Every contact section on phones:/);
  assert.match(ct, /Every contact form is accessible and honest:/);
  assert.match(ct, /wa\.me/);
  assert.match(await call("get_contact_catalog", {}), /# Contact catalog — \d+ recipes in \d+ families/);
  assert.match(await call("get_contact_catalog", { id: "reserve" }), /table-reservation/);
  assert.match(await call("get_contact_catalog", { id: "whatsapp" }), /whatsapp-topics/);
  const bake = await call("decide_design", { request: "a bakery in Gulberg Lahore, croissants with desi butter, scroll animation" });
  assert.match(bake, /## Motion story — /, "decide_design carries the motion story block for a product that asks");
  assert.doesNotMatch(clinic, /## Motion story — /, "a clinic gets no motion story");
  const story = await call("get_story_catalog", { id: "video-scrub" });
  assert.match(story, /## Motion story — /);
  assert.match(story, /ffmpeg/);
  assert.match(await call("get_story_catalog", {}), /# Motion stories catalog — \d+ recipes in \d+ families/);
  assert.match(await call("get_story_catalog", { id: "drink" }), /flavour-spin/);
  assert.match(bake, /## Background — /, "every page gets a background block");
  const aurora = await call("decide_design", { request: "an AI note-taking app with an aurora background" });
  assert.match(aurora, /## Background — Drifting colour fields \(`aurora-blobs`/, "asking for an aurora gets the drifting fields");
  const bg = await call("get_background_catalog", { id: "liquid-gradient" });
  assert.match(bg, /## Background — Liquid gradient/);
  assert.match(bg, /BG\.webgl/, "a living recipe carries its code");
  assert.match(bg, /const BG = \(\(\) =>/, "and the shared runtime");
  assert.match(await call("get_background_catalog", {}), /# Backgrounds catalog — \d+ recipes in \d+ families/);
  assert.match(await call("get_background_catalog", { id: "living" }), /silk-folds/);
  assert.doesNotMatch(await call("get_background_catalog", { id: "law-consulting" }), /liquid-gradient|starfield/, "no shader or starfield offered to a law firm");
  const wk = await call("get_work_catalog", { id: "before-after-slider" });
  assert.match(wk, /## Work — Before and after slider/);
  assert.match(wk, /Every work section on phones:/);
  assert.match(wk, /written consent/);
  assert.match(await call("get_work_catalog", {}), /# Work catalog — \d+ recipes in \d+ families/);
  assert.match(await call("get_work_catalog", { id: "listings" }), /property-listings/);
  assert.match(await call("get_work_catalog", { id: "beforeAfter" }), /results-pairs/);
  const tm = await call("get_team_catalog", { id: "clinician-cards" });
  assert.match(tm, /## Team — Doctor cards with registration and booking/);
  assert.match(tm, /Every team section on phones:/);
  assert.match(tm, /never AI-generated faces/);
  assert.match(await call("get_team_catalog", {}), /# Team catalog — \d+ recipes in \d+ families/);
  assert.match(await call("get_team_catalog", { id: "founder" }), /founder-letter/);
  const fq = await call("get_faq_catalog", { id: "policy-table" });
  assert.match(fq, /## FAQ — Table with the short answer in its own column/);
  assert.match(fq, /Every FAQ on phones:/);
  assert.match(fq, /aria-expanded/);
  assert.match(await call("get_faq_catalog", {}), /# FAQ catalog — \d+ recipes in \d+ families/);
  assert.match(await call("get_faq_catalog", { id: "topics" }), /topic-tabs/);
  assert.match(law, /## Nav — /, "decide_design always carries the nav block");
  const nv = await call("get_nav_catalog", { id: "utility-strip" });
  assert.match(nv, /## Nav — Call and book: a utility strip over the bar/);
  assert.match(nv, /Every header on phones:/);
  assert.match(nv, /aria-expanded/);
  assert.match(await call("get_nav_catalog", {}), /# Nav catalog — \d+ recipes in \d+ families/);
  assert.match(await call("get_nav_catalog", { id: "thumb" }), /bottom-tab-bar/);
  const st = await call("get_stats_catalog", { id: "goal-progress" });
  assert.match(st, /## Stats — How close the goal is/);
  assert.match(st, /Every stats section on phones:/);
  assert.match(st, /Every stats section stays honest:/);
  assert.match(await call("get_stats_catalog", {}), /# Stats catalog — \d+ recipes in \d+ families/);
  const price = await call("get_pricing_catalog", { id: "price-matrix" });
  assert.match(price, /## Pricing — Size grid/);
  assert.match(price, /Every pricing section on phones:/);
  const footers = await call("get_footer_catalog", { id: "visit-map-hours" });
  assert.match(footers, /## Footer — /);
  assert.match(footers, /Every footer on phones:/);
  const heroes = await call("get_hero_catalog", { id: "coffee-cafe" });
  assert.match(heroes, /hero: "|`[a-z]+-[a-z-]+`/);
  assert.match(decided, /\| direction \|/);
  assert.match(decided, /## Fonts|font/i);
  assert.ok(decided.length < 65000, `decide_design output ${decided.length} chars`);
  const interview = await call("start_design_brief", { request: "make me a landing page" });
  assert.match(interview, /\[vibe\]/);

  const recs = await call("recommend_directions", brief);
  assert.match(recs, /Best match: Dev Noir/, "dev tool brief should pick Dev Noir first");

  const spec = await call("get_design_spec", { directionId: "dev-noir", ...brief });
  assert.match(spec, /--primary: #22C55E/i, "brand colour becomes --primary");
  assert.match(spec, /--accent: var\(--primary-\d+\)/, "accent points at a primary shade");
  assert.match(spec, /--primary-950: oklch\(from var\(--primary\)/, "shades derive from --primary");
  assert.match(spec, /primary: \{ 50: 'var\(--primary-50\)'/, "tailwind exposes primary shades");
  assert.match(spec, /Design DNA #/);
  assert.match(spec, /× Developer tool|× Developer/i, "dev tool brief should detect the developer-tool niche");
  assert.match(spec, /Page composition/);
  assert.match(spec, /Tailwind mapping/);
  const fontsInSpec = spec.match(/- Display: \*\*([^*]+)\*\*/)?.[1];
  assert.ok(fontsInSpec, "spec names a display font");
  for (const bad of ["Inter", "Roboto", "Poppins", "Montserrat", "Manrope"]) assert.notEqual(fontsInSpec, bad, `display font must not be AI-default ${bad}`);

  // Same brand → same DNA; different brand in same niche → different fonts at least sometimes.
  const again = await call("get_design_spec", { directionId: "dev-noir", ...brief });
  assert.equal(again.match(/Design DNA #(\w+)/)[1], spec.match(/Design DNA #(\w+)/)[1], "DNA is stable for a brand");
  const displays = new Set();
  for (const name of ["Kiln", "Forgeline", "Stackyard", "Quarry", "Tinplate", "Wireframe Labs"]) {
    const s2 = await call("get_design_spec", { directionId: "dev-noir", ...brief, product: `${name} — a CLI + API that deploys Python ML models to GPUs` });
    displays.add(s2.match(/- Display: \*\*([^*]+)\*\*/)?.[1]);
  }
  assert.ok(displays.size >= 3, `different brands should get varied fonts, got ${[...displays].join(", ")}`);

  const niche = await call("get_niche_playbook", { niche: "organic coffee shop in Lahore" });
  assert.match(niche, /Niche playbook: .*(Coffee|Café)/i);
  const ty = await call("get_typography", { product: "Organic coffee shop", vibe: "warm, playful, premium" });
  assert.match(ty, /fonts\.googleapis\.com|fontshare/);
  const pal = await call("get_color_palette", { product: "fintech app", vibe: "trustworthy", brand: "#0B5FFF" });
  assert.match(pal, /--primary: #0B5FFF/);
  assert.match(pal, /\*\*#0B5FFF\*\*/, "brand hex sits on its anchor step");
  const lay = await call("get_layout_patterns", { section: "hero" });
  assert.match(lay, /GENERIC/);
  assert.match(spec, /typewriter-terminal/);
  assert.equal((spec.match(/const io = new IntersectionObserver/g) ?? []).length <= 1, true, "shared observer printed once");

  const cg = await call("get_copy_guide", { product: "Daal Roti — desi restaurant in Karachi", vibe: "warm, bold" });
  assert.match(cg, /### Structural tells/);
  assert.match(cg, /median 4 words/);
  const shaped = await call("audit_ui", { code: "<main><h1>Bachat</h1><h2>Save the change. Keep the plan.</h2><h2>Money that grows clean.</h2><h2>Questions, answered</h2><p>Built for people who want to save.</p></main>" });
  assert.match(shaped, /\[WARNING\] copy-shape/);
  const im = await call("get_imagery", { product: "Safar — guided trips to Hunza and Skardu", vibe: "adventurous, calm, cinematic", motion: "cinematic" });
  assert.match(im, /## Imagery — \d+ images \(budget \d+–\d+\)/);
  assert.match(im, /images\.unsplash\.com/);
  assert.match(im, /data-replace/);
  assert.match(im, /## Graphic language/);
  assert.match(spec, /## Imagery — /, "spec includes the imagery plan");
  const styleList = await call("get_visual_style");
  assert.match(styleList, /glassmorphism/);
  const glass = await call("get_visual_style", { id: "frosted glass" });
  assert.match(glass, /backdrop-filter/);
  assert.match(glass, /var\(--neutral-50\)/, "style recipe uses shade variables");
  const styled = await call("get_design_spec", { directionId: "dev-noir", ...brief, style: "bento grid, everywhere" });
  assert.match(styled, /## Visual style — Bento/);
  assert.ok(!/## Visual style/.test(spec), "no style section unless asked");
  const recs2 = await call("recommend_directions", { product: "architecture studio in Lahore", vibe: "calm, minimal, editorial" });
  assert.match(recs2, /Optional visual style\n- \*\*None\*\*/, "quiet brand gets None first");

  const moment = await call("get_motion_recipes", { ids: ["pinned-image-sequence"] });
  assert.match(moment, /--seq-pace/);
  const catalog = await call("get_motion_recipes");
  assert.match(catalog, /signature moments/);
  const recipes = await call("get_motion_recipes", { ids: ["marquee"] });
  assert.match(recipes, /@keyframes marquee/);

  const bad = await call("audit_ui", { code: SLOP });
  const badErrors = Number(bad.match(/lint: (\d+) error/)[1]);
  for (const rule of ["purple-gradient", "generic-font", "slop-copy", "lorem", "emoji-heading", "three-card-grid", "no-reduced-motion", "transition-all", "img-alt"])
    assert.ok(bad.includes(rule), `slop audit should flag ${rule}`);

  const overused = await call("audit_ui", { code: `<link href="https://fonts.googleapis.com/css2?family=Manrope&display=swap"><style>body{font-family:"Manrope"}</style>` });
  assert.ok(overused.includes("overused-font"), "audit flags AI-default fonts");
  const good = await call("audit_ui", { code: GOOD, directionId: "dev-noir", fonts: ["Geist"] });
  assert.ok(!/\[(ERROR|WARNING)\]/.test(good), `good page should have no errors/warnings\n${good}`);
  assert.ok(!/\/100/.test(good + bad), "lint reports no score");

  const badDir = await client.callTool({ name: "get_design_spec", arguments: { directionId: "nope", product: "x", vibe: "y" } });
  assert.ok(badDir.isError);

  console.log(`✔ ${label}: ${tools.length} tools, decide, heroes, features, testimonials, process, pricing, stats, work, team, faq, contact, stories, backgrounds, nav, footers, prompt, recommend, spec, recipes, lint (slop page ${badErrors} errors, clean page 0)`);
  return spec;
}

// stdio
const stdio = new Client({ name: "e2e", version: "1" });
await stdio.connect(new StdioClientTransport({ command: "node", args: ["dist/index.js"], stderr: "ignore", env: { ...process.env, TASTEKIT_NO_UPDATE_CHECK: "1" } }));
const spec = await exercise(stdio, "stdio");
await stdio.close();

// http
const PORT = 3999;
const proc = spawn("node", ["dist/http.js"], { env: { ...process.env, PORT: String(PORT) }, stdio: ["ignore", "ignore", "pipe"] });
await new Promise((res) => proc.stderr.on("data", (d) => d.toString().includes("TasteKit") && res()));
try {
  const http = new Client({ name: "e2e", version: "1" });
  await http.connect(new StreamableHTTPClientTransport(new URL(`http://localhost:${PORT}/mcp`)));
  await exercise(http, "http");
  await http.close();
} finally {
  proc.kill();
}

// the hosted (Vercel) function: the same handler behind api/mcp.js, at /mcp and at the rewrite target /api/mcp
{
  const { createServer: createHttp } = await import("node:http");
  const { default: vercelHandler } = await import("../api/mcp.js");
  // /api/mcp also plays Vercel's runtime, which hands the function an already-parsed req.body
  const srv = createHttp(async (req, res) => {
    if (req.url.startsWith("/api/mcp") && req.method === "POST") {
      const chunks = [];
      for await (const c of req) chunks.push(c);
      req.body = JSON.parse(Buffer.concat(chunks).toString() || "{}");
    }
    vercelHandler(req, res);
  });
  await new Promise((r) => srv.listen(0, r));
  const port = srv.address().port;
  try {
    const health = await (await fetch(`http://localhost:${port}/`)).json();
    assert.equal(health.mcp, "/mcp", "health check at /");
    for (const path of ["/mcp", "/tastekit", "/api/mcp"]) {
      const c = new Client({ name: "e2e", version: "1" });
      await c.connect(new StreamableHTTPClientTransport(new URL(`http://localhost:${port}${path}`)));
      const { tools } = await c.listTools();
      assert.equal(tools.length, 29, `vercel ${path}: 29 tools`);
      const r = await c.callTool({ name: "decide_design", arguments: { request: "Smash burger joint in Karachi, order on WhatsApp" } });
      assert.match(r.content[0].text, /Restaurant/, `vercel ${path}: decide_design answers`);
      await c.close();
    }
    const browser = await fetch(`http://localhost:${port}/tastekit`, { headers: { accept: "text/html,application/xhtml+xml" }, redirect: "manual" });
    assert.equal(browser.status, 302, "a browser opening the MCP URL is sent to the landing page");
    assert.equal(browser.headers.get("location"), "/");
    const sse = await fetch(`http://localhost:${port}/tastekit`, { headers: { accept: "text/event-stream" } });
    assert.equal(sse.status, 405, "an MCP client's GET still gets 405 from the stateless server");
    console.log("✔ vercel handler: /, /mcp, /tastekit and /api/mcp (29 tools, decide_design); browser GET → landing page");
  } finally {
    srv.close();
  }
}

if (process.argv.includes("--print-spec")) console.log("\n" + spec);
