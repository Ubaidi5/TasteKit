// The Brief Playground's script (copied to ../playground/app.js by scripts/build-playground.mjs). It loads the
// engine bundle and the library, runs the brief in the query string through it, and draws what comes back.
// Everything shown is the engine's own output for that brief; the page adds no decisions of its own.
const ENGINE = import("./engine.js");
const LIBRARY = fetch("library.json").then((r) => { if (!r.ok) throw new Error("library " + r.status); return r.json(); });
const ready = Promise.all([ENGINE, LIBRARY]).then(([engine, lib]) => { engine.seed(lib); return engine; });

const $ = (s, el = document) => el.querySelector(s);
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const form = $("#ask"), input = $("#q"), go = $("#go"), err = $("#ask-err"), res = $("#res"), out = $("#out"), live = $("#live");
const chips = [...document.querySelectorAll(".chip")];
const DEFAULT = chips[0].dataset.q;
const pad = (n) => String(n).padStart(2, "0");
const still = matchMedia("(prefers-reduced-motion: reduce)");

// Block heights in the drawn page (desktop px, phone px), by slot.
const H = { nav: [15, 12], hero: [58, 92], stats: [18, 30], features: [38, 64], process: [30, 52], team: [30, 52], pricing: [34, 62], testimonials: [26, 40],
  faq: [24, 40], "contact-booking": [30, 48], footer: [24, 40], proof: [15, 16], story: [22, 34], cta: [18, 22], gallery: [36, 54], "product-grid": [38, 60],
  "menu-list": [32, 54], "work-index": [40, 64], "case-study": [32, 46], "product-detail": [36, 56] };
const FIELD = { vibe: "Feel", audience: "Audience", goal: "Goal", pageType: "Page type", motion: "Motion", theme: "Theme", style: "Style", direction: "Direction" };
const ROLES = ["bg", "surface", "text", "muted", "border", "accent", "accentText", "highlight"];
const ROLE_NAME = { bg: "Page", surface: "Surface", text: "Text", muted: "Muted", border: "Rule", accent: "Accent", accentText: "On accent", highlight: "Highlight" };
const PHONE = '<svg viewBox="0 0 14 22" aria-hidden="true"><rect x="1" y="1" width="12" height="20" rx="2.5" fill="none" stroke="currentColor" stroke-width="1.2"/><path d="M5 18h4" stroke="currentColor" stroke-width="1.2"/></svg>';

let current = null; // { q, v, plan }

function state() {
  const p = new URLSearchParams(location.search);
  const v = Math.max(0, Math.min(99, parseInt(p.get("v") || "0", 10) || 0));
  return { q: (p.get("q") || "").trim().slice(0, 300), v };
}
function url(q, v) {
  const p = new URLSearchParams();
  if (q) p.set("q", q);
  if (v) p.set("v", String(v));
  const s = p.toString();
  return location.pathname + (s ? "?" + s : "");
}

const fontLinks = new Set();
function loadFonts(css) {
  for (const href of css) {
    if (fontLinks.has(href)) continue;
    fontLinks.add(href);
    const l = document.createElement("link");
    l.rel = "stylesheet"; l.href = href;
    document.head.appendChild(l);
  }
}

function paletteVars(c) {
  const p = c.theme === "dark" ? c.dark : c.light;
  return `--pbg:${p.bg};--psurf:${p.surface};--ptext:${p.text};--pmuted:${p.muted};--pborder:${p.border};--paccent:${p.accent};--paccenttext:${p.accentText};--paccentink:${p.accentInk || p.accent}`;
}

function spine(plan, kind) {
  const blocks = plan.sections.map((s, i) => {
    const h = (H[s.slot] || [24, 40])[kind === "phone" ? 1 : 0];
    const cls = s.slot === "hero" ? " sp--hero" : s.slot === "footer" ? " sp--footer" : "";
    return `<span class="sp${cls}" style="--h:${h}" data-i="${i}" title="${esc(s.label)}: ${esc(s.name)}"><span>${esc(s.label)}</span>${s.moment ? '<span class="dot"></span>' : `<i>${pad(i + 1)}</i>`}</span>`;
  }).join("");
  return `<div><span class="dev-cap mono">${kind === "phone" ? "Phone" : "Desktop"}</span><div class="dev dev--${kind}">${blocks}</div></div>`;
}

function row(s, i) {
  const lab = s.lab ? `<a class="u" href="../${esc(s.lab.dir)}/index.html#${encodeURIComponent(s.lab.anchor)}">See it in the ${esc(s.lab.name)}&nbsp;↗</a>` : "";
  const moment = s.moment ? `<a class="u" href="../moments-lab/index.html#${encodeURIComponent(s.moment.id)}">Scroll moment: ${esc(s.moment.name)}&nbsp;↗</a>` : "";
  const runner = s.runnerUp ? `<small>Runner-up: ${esc(s.runnerUp)}</small>` : "";
  return `<li class="row" id="s-${i}" data-i="${i}">
    <span class="row-n" aria-hidden="true">${pad(i + 1)}</span>
    <div>
      <p class="row-k mono"><span>${esc(s.label)}</span><span>${esc(s.id)}</span>${s.lab ? "" : '<span class="tag">Layout library</span>'}${s.moment ? '<span class="tag">Moves on scroll</span>' : ""}</p>
      <h4><span class="sr-only">${pad(i + 1)}. ${esc(s.label)}: </span>${esc(s.name)}</h4>
      ${s.family ? `<p class="row-fam"><span>Family:</span> ${esc(s.family)}</p>` : ""}
      ${s.why.length ? `<ul class="why" aria-label="Why the engine picked it">${s.why.map((w) => `<li>${esc(w)}</li>`).join("")}</ul>` : ""}
      ${s.note ? `<p class="row-note">Must carry: ${esc(s.note)}</p>` : ""}
      ${s.phone ? `<p class="row-phone">${PHONE}<span><span class="sr-only">On a phone: </span>${esc(s.phone)}</span></p>` : ""}
      ${lab || moment || runner ? `<div class="row-foot">${lab}${moment}${runner}</div>` : ""}
    </div>
  </li>`;
}

function swatches(p, title, dark) {
  return `<div class="pal${dark ? " pal--dark" : ""}"><h4>${title}</h4><ul class="sws">${ROLES.filter((r) => p[r]).map((r) =>
    `<li><i style="--c:${esc(p[r])}" aria-hidden="true"></i><span>${ROLE_NAME[r]}</span><b>${esc(p[r]).toUpperCase()}</b></li>`).join("")}</ul></div>`;
}

function render(plan) {
  const t = plan.type;
  if (t) loadFonts(t.css);
  const dir = plan.direction;
  const given = plan.decisions.filter((d) => d.given).length;
  const dec = plan.decisions.map((d) => `<div><dt class="mono">${esc(FIELD[d.field] || d.field)}</dt><dd><b>${esc(d.value)}</b><span${d.given ? ' class="yours"' : ""}>${esc(d.given ? "Your words" : d.why)}</span></dd></div>`).join("");
  const leftOut = plan.leftOut.length
    ? `<ul class="out">${plan.leftOut.map((l) => `<li><b>${esc(l.label)}</b><span>${esc(l.why)}</span></li>`).join("")}</ul>`
    : `<p class="none">Nothing was left out for lack of content: every section this niche usually has made it onto the page.</p>`;
  const stack = (f) => `'${f.family.replace(/'/g, "")}', ${f.category === "serif" ? "Georgia, serif" : f.category === "mono" ? "ui-monospace, monospace" : "ui-sans-serif, system-ui, sans-serif"}`;
  const ty = t ? `--fd:${stack(t.display)};--fb:${stack(t.body)}` : "";
  // Fonts the spec self-hosts (no web stylesheet) can't load here: say so rather than pass a stand-in off as them.
  const selfHosted = t ? [t.display, t.body].filter((f) => f.source !== "google" && f.source !== "fontshare").map((f) => f.family) : [];
  const goal = plan.decisions.find((d) => d.field === "goal")?.value || "";
  const ctaLabel = goal && goal.length <= 32 && !/[()]/.test(goal) ? goal : "Primary button";
  const r = plan.ui.radius.button >= 999 ? "999px" : plan.ui.radius.button + "px";
  const upper = t && t.setting.displayCase === "upper" ? "text-transform:uppercase;" : "";
  const sample = plan.request.replace(/[,.;:!?].*$/, "").trim() || plan.request;
  const pal = plan.color.theme === "dark" ? plan.color.dark : plan.color.light;
  const bg = plan.background;
  const bgState = !bg ? "" : bg.kind === "living" ? (bg.live ? "Living · moves here" : "Living, held still") : bg.kind === "reactive" ? "Answers the pointer" : "Still surface";
  const moments = plan.moments.length
    ? plan.moments.map((m) => `<div><dt class="mono">On ${esc(m.label.toLowerCase())}</dt><dd><a class="u" href="../moments-lab/index.html#${encodeURIComponent(m.id)}">${esc(m.name)}&nbsp;↗</a><p>${esc(m.what)}</p></dd></div>`).join("")
    : `<div><dt class="mono">Scroll moments</dt><dd>None for this brief<p>${plan.motion.level === "subtle" ? "Trust comes from calm here, so no section moves on scroll." : "No section of this page carries one."}</p></dd></div>`;
  const cli = `npx -p tastekit-mcp tastekit decide ${JSON.stringify(plan.request)}${plan.variant ? ` --variant ${plan.variant}` : ""}`;
  const mcp = JSON.stringify({ request: plan.request, ...(plan.variant ? { variant: plan.variant } : {}) });

  out.innerHTML = `
  <header class="r-head">
    <p class="r-k mono"><span>The decision${plan.variant ? ` · take ${plan.variant + 1}` : ""}</span><span>Design DNA #${esc(plan.seed)}</span></p>
    <h2 class="r-title" id="r-title" tabindex="-1">${plan.niche ? esc(plan.niche.name) : "No niche matched"}, <em>in the ${esc(dir.name)} direction.</em></h2>
    <div class="r-side"><p class="r-tag">${esc(dir.tagline)}${plan.niche ? "" : " No niche research applies to this brief, so the engine used its general defaults: the real content matters more than usual."}</p></div>
    <div class="r-actions">
      <button class="btn btn--ink" type="button" data-another>Show me another take</button>
      ${plan.variant ? '<button class="btn" type="button" data-first>Back to the first take</button>' : ""}
      <button class="btn" type="button" data-copy-spec>Copy the spec</button>
      <a class="btn" href="#take">See the prompt</a>
    </div>
  </header>

  <section class="block" aria-labelledby="h-dec">
    <div class="b-head"><p class="mono">01 · The brief it wrote</p><h3 id="h-dec">Decided, <em>with its reasons.</em></h3><p>${given ? `${given} of these came from your words; the rest the engine decided.` : "You gave one line; the engine decided the rest from its research. Say any of these in the brief and your words win."}</p></div>
    <dl class="dec">${dec}</dl>
  </section>

  <section class="block" aria-labelledby="h-plan">
    <div class="b-head"><p class="mono">02 · The page, top to bottom</p><h3 id="h-plan">${plan.sections.length} sections, <em>each with its recipe.</em></h3><p>Each recipe is picked from its lab's catalog for this brief, with a desktop layout and a phone plan.${plan.alternative ? ` Runner-up direction: ${esc(plan.alternative.name)}.` : ""}</p></div>
    <div class="plan">
      <div class="spine" aria-hidden="true" style="${paletteVars(plan.color)}">${spine(plan, "desktop")}${spine(plan, "phone")}<p class="spine-note">Drawn in this brief's palette.${plan.moments.length ? " A dot marks a section that moves on scroll." : ""}</p></div>
      <ol class="rows">${plan.sections.map(row).join("")}</ol>
    </div>
  </section>

  <section class="block" aria-labelledby="h-out">
    <div class="b-head"><p class="mono">03 · Left out</p><h3 id="h-out">What it didn't plan, <em>and why.</em></h3><p>A section the brief has nothing real to put in is left out, never filled with made-up numbers or faces.</p></div>
    ${leftOut}
  </section>

  <section class="block" aria-labelledby="h-tc">
    <div class="b-head"><p class="mono">04 · Type and colour</p><h3 id="h-tc">The pairing, <em>the palette and the surface.</em></h3><p>Set in the real fonts, filled with the real tokens${bg && t ? `, on the background the engine picked (${esc(bg.name)}), running in this palette` : ""}. ${plan.color.theme === "dark" ? "The page is dark, so the card is too." : ""}</p></div>
    <div class="tc">
      ${t ? `${bg ? `<div class="bgstage" style="${paletteVars(plan.color)}"><iframe title="${esc(bg.name)}, the background the engine picked, running in this palette" tabindex="-1" aria-hidden="true" sandbox="allow-scripts" loading="lazy"></iframe>` : ""}<div class="spec-card" style="${paletteVars(plan.color)};${ty};--pbtn:${r}">
        <div class="spec-top">
          <p class="spec-k"><span>${esc(t.display.family)} + ${esc(t.body.family)}</span><span>${esc(plan.color.mood.name)}</span></p>
          <p class="spec-big" style="font-weight:${t.setting.displayWeight || 400};letter-spacing:${esc(t.setting.displayTracking || "normal")};${upper}">${esc(sample)}</p>
          <p class="spec-body" style="font-size:${esc(t.setting.bodySize || "17px")};line-height:${t.setting.bodyLineHeight || 1.55}">${plan.niche ? `This paragraph is set in ${esc(t.body.family)}, the body face the engine paired with ${esc(t.display.family)} for this ${esc(plan.niche.name.split(/[\/(]/)[0].trim().toLowerCase())} brief.` : `This paragraph is set in ${esc(t.body.family)}, the body face the engine paired with ${esc(t.display.family)}.`}</p>
          <div class="spec-cta"><span>${esc(ctaLabel)}</span><i>A link in the accent</i></div>
          ${selfHosted.length ? `<p class="spec-note">${esc(selfHosted.join(" and "))} ${selfHosted.length > 1 ? "are" : "is"} self-hosted from the foundry's files in the spec, so this preview can't load ${selfHosted.length > 1 ? "them" : "it"} and shows a stand-in.</p>` : ""}
        </div>
        <div class="spec-foot">
          <div><b style="font-family:var(--fd)">${esc(t.display.family)}</b><small>Display · ${esc(t.display.classification)} · ${esc(t.display.source)}</small></div>
          <div><b style="font-family:var(--fb)">${esc(t.body.family)}</b><small>Body · ${esc(t.body.classification)} · ${esc(t.body.source)}</small></div>
        </div>
      </div>${bg ? `<p class="bgcap mono"><span>Behind it: ${esc(bg.name)}</span><span>${esc(bgState)}</span></p></div>` : ""}` : ""}
      <div class="tc-side">
        <dl class="pair">
          <div><dt class="mono">Why</dt><dd>${t ? esc(t.contrast) : "No pairing in the library fits."}</dd></div>
          ${t ? `<div><dt class="mono">Scale</dt><dd>${esc(t.scale.id)} (${t.scale.ratio})</dd></div>` : ""}
          ${t && t.mono ? `<div><dt class="mono">Mono</dt><dd>${esc(t.mono.family)}</dd></div>` : ""}
          ${t && t.alternatives.length ? `<div><dt class="mono">Or</dt><dd>${t.alternatives.map(esc).join(" · ")}</dd></div>` : ""}
          <div><dt class="mono">Colour</dt><dd>${esc(plan.color.mood.name)}${plan.color.system ? ` · ${esc(plan.color.system)}` : ""}</dd></div>
          ${bg ? `<div><dt class="mono">Surface</dt><dd><a class="u" href="../${esc(bg.lab.dir)}/index.html#${encodeURIComponent(bg.lab.anchor)}">${esc(bg.name)}&nbsp;↗</a><p class="bgwhy">${esc(bg.family)} · ${esc(bg.where)}. ${esc(bg.why.map((w) => w.replace(/^\w/, (c) => c.toUpperCase())).join(". "))}.${bg.still ? ` Held still: ${esc(bg.still)}.` : ""}</p><p class="row-phone">${PHONE}<span><span class="sr-only">On a phone: </span>${esc(bg.phone)}</span></p></dd></div>` : `<div><dt class="mono">Surface</dt><dd>Plain: the brief asked for no background.</dd></div>`}
          <div><dt class="mono">Buttons</dt><dd>${esc(plan.ui.buttonShape)}, ${r === "999px" ? "fully round" : r + " corners"}</dd></div>
        </dl>
        ${swatches(plan.color.light, `Light <em>${plan.color.theme === "light" ? "· the page" : ""}</em>`, false)}
        ${swatches(plan.color.dark, `Dark <em>${plan.color.theme === "dark" ? "· the page" : ""}</em>`, true)}
      </div>
    </div>
  </section>

  <section class="block" aria-labelledby="h-mo">
    <div class="b-head"><p class="mono">05 · Motion</p><h3 id="h-mo">${esc(plan.motion.level.replace(/^\w/, (c) => c.toUpperCase()))} motion, <em>${plan.moments.length ? `${plan.moments.length === 1 ? "one moment" : plan.moments.length + " moments"} on scroll.` : "nothing on scroll."}</em></h3><p>Every moment runs on the exact code the engine hands to the builder; open one in the Moments Lab.</p></div>
    <dl class="mo">
      <div><dt class="mono">System</dt><dd>${esc(plan.motion.system || "None")}${plan.motion.easing ? `<p>Easing ${esc(plan.motion.easing)}</p>` : ""}</dd></div>
      ${moments}
    </dl>
  </section>

  <section class="block take" id="take" aria-labelledby="h-take">
    <h3 id="h-take">Build it <em>with this plan.</em></h3>
    <p class="take-sub">This page shows the plan. The full answer the engine gives your AI coding tool (decision table, tokens, every section's recipe and phone plan) is the same text, one call away.</p>
    <div class="cmds">
      <div class="cmd"><span class="mono">In Claude Code, Cursor or any MCP client: call decide_design with</span><div><code>${esc(mcp)}</code><button type="button" data-copy-text="${esc(mcp)}" aria-label="Copy the decide_design arguments">Copy</button></div></div>
      <div class="cmd"><span class="mono">Or in a terminal</span><div><code>${esc(cli)}</code><button type="button" data-copy-text="${esc(cli)}" aria-label="Copy the terminal command">Copy</button></div></div>
      <div class="cmd"><span class="mono">Add the MCP once</span><div><code>claude mcp add tastekit -- npx -y tastekit-mcp</code><button type="button" data-copy-text="claude mcp add tastekit -- npx -y tastekit-mcp" aria-label="Copy the install command">Copy</button></div></div>
    </div>
    <div class="take-acts"><button class="btn btn--ink" type="button" data-copy-spec>Copy the spec</button><button class="btn" type="button" data-another>Show me another take</button></div>
    <details class="ans" id="ans">
      <summary>See the prompt <small>the whole decide_design answer, built here in your browser</small></summary>
      <div class="ans-bar"><span class="mono" id="ans-k">Loads the full engine on open</span><button type="button" data-copy-spec>Copy</button></div>
      <pre id="ans-pre" tabindex="0" aria-label="The full decide_design answer">…</pre>
    </details>
  </section>`;

  // The picked background, live behind the type card: the recipe's own code in a sandboxed frame, in this palette.
  if (bg && t) {
    const token = plan.seed + ":" + bg.id;
    out.dataset.bg = token;
    import("./backgrounds.js").then((m) => {
      const f = out.querySelector(".bgstage iframe");
      if (!f || out.dataset.bg !== token) return;
      f.srcdoc = m.doc(bg.id, plan.color.vars, { reduced: still.matches || !bg.live, extraCss: ".bg-content{display:none}" });
    }).catch(() => {});
  }

  // Rows and the spine light each other up.
  const rows = [...out.querySelectorAll(".row")], blocks = [...out.querySelectorAll(".sp")];
  const mark = (i, on) => { rows[i]?.classList.toggle("on", on); blocks.filter((b) => b.dataset.i === String(i)).forEach((b) => b.classList.toggle("on", on)); };
  rows.forEach((r, i) => { r.addEventListener("pointerenter", () => mark(i, true)); r.addEventListener("pointerleave", () => mark(i, false)); r.addEventListener("focusin", () => mark(i, true)); r.addEventListener("focusout", () => mark(i, false)); });
  blocks.forEach((b) => {
    const i = +b.dataset.i;
    b.addEventListener("pointerenter", () => mark(i, true)); b.addEventListener("pointerleave", () => mark(i, false));
    b.addEventListener("click", () => rows[i]?.scrollIntoView({ behavior: still.matches ? "auto" : "smooth", block: "center" }));
  });
}

// The full answer: a second bundle with every recipe's full text, loaded only when asked for.
let specMod = null;
function specEngine() {
  if (!specMod) specMod = Promise.all([import("./spec.js"), fetch("library-full.json").then((r) => { if (!r.ok) throw new Error("library " + r.status); return r.json(); })])
    .then(([m, lib]) => { m.seed(lib); return m; });
  return specMod;
}
async function answer() {
  const m = await specEngine();
  return m.decideDesignText(current.q, current.v);
}
async function fillAnswer() {
  const pre = $("#ans-pre"), k = $("#ans-k");
  if (!pre || pre.dataset.for === current.q + "|" + current.v) return;
  k.textContent = "Loading the full engine…";
  try {
    const text = await answer();
    pre.textContent = text; pre.dataset.for = current.q + "|" + current.v;
    k.textContent = `${text.length.toLocaleString("en")} characters · ${text.split("\n").length.toLocaleString("en")} lines`;
  } catch { k.textContent = "Couldn't load the full engine. Use the terminal command above."; }
}
async function copy(btn, getText) {
  const label = btn.textContent;
  const done = (s) => { btn.textContent = s; live.textContent = s === "Copied" ? "Copied to the clipboard." : ""; setTimeout(() => { btn.textContent = label; }, 1800); };
  try {
    if (!navigator.clipboard) throw new Error("no clipboard");
    // Hand the clipboard a promise while the click still counts as the user's (the spec may need a second bundle first).
    if (window.ClipboardItem && navigator.clipboard.write) {
      btn.textContent = "Building…";
      await navigator.clipboard.write([new ClipboardItem({ "text/plain": getText().then((t) => new Blob([t], { type: "text/plain" })) })]);
    } else await navigator.clipboard.writeText(await getText());
    done("Copied");
  } catch { done(btn.matches(".cmd button, .ans-bar button") ? "Select it" : "Couldn't copy"); }
}

out.addEventListener("click", (e) => {
  const b = e.target.closest("button");
  if (!b) return;
  if (b.hasAttribute("data-another")) navigate(current.q, current.v + 1, true);
  else if (b.hasAttribute("data-first")) navigate(current.q, 0, true);
  else if (b.hasAttribute("data-copy-spec")) copy(b, answer);
  else if (b.dataset.copyText != null) copy(b, async () => b.dataset.copyText);
});
out.addEventListener("toggle", (e) => { if (e.target.id === "ans" && e.target.open) fillAnswer(); }, true);

async function run(q, v, focus) {
  res.setAttribute("aria-busy", "true"); go.setAttribute("aria-busy", "true");
  input.value = q;
  chips.forEach((c) => c.setAttribute("aria-pressed", String(c.dataset.q === q)));
  try {
    const engine = await ready;
    const plan = engine.run(q, v);
    current = { q, v, plan };
    render(plan);
    document.title = `${q} · Brief Playground · TasteKit`;
    live.textContent = `Plan ready${v ? `, take ${v + 1}` : ""}: ${plan.niche ? plan.niche.name : "no niche matched"}, ${plan.direction.name} direction, ${plan.sections.length} sections${plan.leftOut.length ? `, ${plan.leftOut.length} left out` : ""}.`;
    if (focus) $("#r-title").focus({ preventScroll: true }), $("#r-title").scrollIntoView({ behavior: still.matches ? "auto" : "smooth", block: "start" });
  } catch (e) {
    out.innerHTML = `<p class="wait">The engine couldn't load (${esc(e.message)}). Reload the page, or run <code>npx -p tastekit-mcp tastekit decide "your brief"</code>.</p>`;
    live.textContent = "The engine couldn't load.";
  } finally {
    res.setAttribute("aria-busy", "false"); go.removeAttribute("aria-busy");
  }
}

function navigate(q, v, focus) {
  history.pushState(null, "", url(q, v));
  return run(q, v, focus);
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const q = input.value.trim().replace(/\s+/g, " ");
  if (!q) { err.hidden = false; err.textContent = "Type a brief first: what it is, and where."; input.focus(); return; }
  err.hidden = true; err.textContent = "";
  navigate(q, 0, true);
});
input.addEventListener("input", () => { if (!err.hidden && input.value.trim()) err.hidden = true; });
chips.forEach((c) => c.addEventListener("click", () => { err.hidden = true; navigate(c.dataset.q, 0, true); }));
addEventListener("popstate", () => { const s = state(); run(s.q || DEFAULT, s.v, false); });

const first = state();
run(first.q || DEFAULT, first.v, false);
