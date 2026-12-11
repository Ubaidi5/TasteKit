// CSS shared by the Hero Lab and the Footer Lab: intro, index lists, phone figures, filters, recipe cards,
// the "using a recipe" band and the large desktop + phone dialog. Each lab adds its own figures and renders.
export const LAB_CSS = `.hl-intro { display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); gap: 0 24px; padding: clamp(48px, 9vh, 120px) var(--gutter) clamp(48px, 7vh, 88px); }
.hl-k { grid-column: 1 / -1; display: flex; justify-content: space-between; color: var(--muted); padding-bottom: 22px; margin: 0 0 clamp(32px, 6vh, 72px); border-bottom: 1px solid var(--rule); }
.hl-intro h1 { grid-column: 1 / span 9; margin: 0; font: 400 clamp(50px, 8vw, 140px)/.92 var(--serif); letter-spacing: -.035em; }
.hl-intro h1 span, .hl-intro h1 em { display: block; } .hl-intro h1 em { color: var(--muted); }
.hl-side { grid-column: 10 / -1; align-self: end; margin: 0; padding-bottom: .5em; color: var(--ink-2); max-width: 34ch; }
@media (max-width: 860px) { .hl-intro h1, .hl-side { grid-column: 1 / -1; } .hl-side { padding-top: 28px; } }

.hl-depths { padding: 0 var(--gutter) clamp(72px, 10vw, 140px); }
.hl-depths-head { display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); gap: 24px; border-top: 1px solid var(--ink); padding-top: 22px; margin-bottom: 36px; }
.hl-depths-head .mono { grid-column: 1 / span 3; color: var(--muted); margin: 0; }
.hl-depths-head h2 { grid-column: 4 / span 6; margin: 0; font: 400 clamp(34px, 3.6vw, 56px)/1 var(--serif); letter-spacing: -.02em; }
.hl-depths-head h2 em { color: var(--muted); }
.hl-dlist { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); gap: 0; border-left: 1px solid var(--rule); }
.hl-dlist li { padding: 0 18px 0; border-right: 1px solid var(--rule); }
.hl-dlist button { all: unset; cursor: pointer; display: block; width: 100%; }
.hl-dlist button:focus-visible { outline: 1.5px solid var(--accent); outline-offset: 6px; }
.df { position: relative; height: 140px; margin-bottom: 18px; background: var(--paper-2); border-radius: 6px; overflow: hidden; transition: background .5s var(--ease); }
.hl-dlist button:hover .df, .hl-dlist button[aria-pressed="true"] .df { background: var(--paper-3); }
.df > * { position: absolute; }
.df-t { font: 400 30px/1 var(--serif); color: var(--ink); z-index: 1; }
.df-on { color: var(--paper); z-index: 2; }
.df-ghost { color: rgba(241, 238, 231, .75); z-index: 3; }
.df-l { display: block; height: 6px; border-radius: 3px; background: var(--ink); opacity: .7; }
.df-img { background: linear-gradient(150deg, #c07a4f, #5a3a2b); }
.df-fig { width: 64px; height: 112px; border-radius: 32px 32px 6px 6px; background: var(--accent); z-index: 2; box-shadow: 0 0 0 3px var(--paper-2); }
.df-fig::before { content: ""; position: absolute; left: 16px; top: -30px; width: 32px; height: 32px; border-radius: 50%; background: var(--accent); box-shadow: 0 0 0 3px var(--paper-2); }
.df-card { background: var(--paper); border-radius: 6px; box-shadow: 0 10px 22px -12px rgba(21, 19, 15, .5); }
.df-c2 { background: var(--ink); }
.hl-dlist h3 { font: 500 15px/1.25 var(--sans); margin: 0 0 6px; display: flex; justify-content: space-between; gap: 8px; }
.hl-dlist h3 span { color: var(--muted); font: 500 11px/1.4 var(--mono); }
.hl-dlist p { margin: 0; font-size: 14px; line-height: 1.45; color: var(--muted); }
@media (max-width: 1100px) { .hl-dlist { grid-template-columns: repeat(3, minmax(0, 1fr)); row-gap: 36px; } }
@media (max-width: 860px) { .hl-depths-head .mono, .hl-depths-head h2 { grid-column: 1 / -1; } }
@media (max-width: 560px) { .hl-dlist { grid-template-columns: repeat(2, minmax(0, 1fr)); } }

.hl-phones { padding: 0 var(--gutter) clamp(72px, 10vw, 140px); }
.hl-plist { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); border-left: 1px solid var(--rule); }
.hl-plist li { padding: 0 18px; border-right: 1px solid var(--rule); }
.pf { position: relative; width: 92px; height: 164px; margin: 0 0 18px; border-radius: 16px; background: var(--paper-2); box-shadow: 0 0 0 4px var(--paper-3); overflow: hidden; }
.pf > * { position: absolute; display: block; }
.pf-w { left: 10%; font: 800 21px/1 Archivo; letter-spacing: -.03em; color: var(--accent); }
.pf-fig { left: 33%; width: 34%; height: 36%; border-radius: 14px 14px 4px 4px; background: var(--ink); box-shadow: 0 0 0 2px var(--paper-2); }
.pf-img { left: 0; right: 0; background: linear-gradient(150deg, #c07a4f, #5a3a2b); }
.pf-l { left: 10%; height: 6px; border-radius: 3px; background: var(--ink); opacity: .7; }
.pf-on { background: var(--paper); opacity: 1; }
.pf-btn { left: 10%; right: 10%; bottom: 8%; height: 14px; border-radius: 7px; background: var(--accent); }
.pf-onb { background: var(--paper); }
.pf-card { top: 66%; width: 36%; height: 26%; border-radius: 6px; background: var(--paper); box-shadow: 0 6px 12px -8px rgba(21, 19, 15, .5); }
.hl-plist h3 { font: 500 15px/1.25 var(--sans); margin: 0 0 6px; display: flex; justify-content: space-between; gap: 8px; }
.hl-plist h3 span { color: var(--muted); font: 500 11px/1.4 var(--mono); }
.hl-plist p { margin: 0; font-size: 14px; line-height: 1.45; color: var(--muted); }
.hl-prules { margin-top: 40px; border-top: 1px solid var(--rule); }
.hl-prules summary { cursor: pointer; list-style: none; padding: 16px 0; font-size: 15px; font-weight: 500; display: flex; gap: 12px; align-items: center; }
.hl-prules summary::-webkit-details-marker { display: none; }
.hl-prules summary::before { content: "+"; font: 400 18px/1 var(--mono); width: 14px; transition: transform .4s var(--ease); }
.hl-prules[open] summary::before { transform: rotate(45deg); }
.hl-prules summary:focus-visible { outline: 1.5px solid var(--accent); outline-offset: 4px; }
.hl-prules ol { margin: 0; padding: 0 0 8px; list-style: none; counter-reset: r; columns: 2; column-gap: 48px; }
.hl-prules li { break-inside: avoid; counter-increment: r; display: grid; grid-template-columns: 36px minmax(0, 1fr); padding: 12px 0; border-top: 1px solid var(--rule); font-size: 14.5px; color: var(--ink-2); }
.hl-prules li::before { content: counter(r, decimal-leading-zero); font: 500 11px/1.9 var(--mono); color: var(--muted); }
@media (max-width: 1100px) { .hl-plist { grid-template-columns: repeat(3, minmax(0, 1fr)); row-gap: 36px; } }
@media (max-width: 860px) { .hl-prules ol { columns: 1; } }
@media (max-width: 560px) { .hl-plist { grid-template-columns: repeat(2, minmax(0, 1fr)); } }

.hl-filter { position: sticky; top: 72px; z-index: 40; display: flex; flex-wrap: wrap; gap: 10px 28px; align-items: center; padding: 14px var(--gutter); background: color-mix(in srgb, var(--paper) 90%, transparent); backdrop-filter: blur(14px); border-block: 1px solid var(--rule); }
.hl-fg { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; }
.hl-fg > .mono { color: var(--muted); margin-right: 6px; }
.chip { min-height: 36px; padding: 0 14px; border-radius: 999px; border: 1px solid var(--rule-strong); background: transparent; font-size: 13.5px; cursor: pointer; transition: background .3s var(--ease), color .3s var(--ease), border-color .3s var(--ease); }
.chip:hover { border-color: var(--ink); }
.chip[aria-pressed="true"] { background: var(--ink); color: var(--paper); border-color: var(--ink); }
.hl-select { min-height: 36px; padding: 0 34px 0 14px; border-radius: 999px; border: 1px solid var(--rule-strong); background: transparent url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='10' height='6'%3E%3Cpath d='M1 1l4 4 4-4' stroke='%2315130f' fill='none'/%3E%3C/svg%3E") no-repeat right 14px center; appearance: none; font: inherit; font-size: 13.5px; cursor: pointer; }
.hl-count { margin-left: auto; color: var(--muted); }
@media (max-width: 860px) { .hl-filter { position: static; } .hl-count { margin-left: 0; } .chip, .hl-select { min-height: 44px; } .chip { min-width: 44px; } }

.hl-fam { padding: clamp(64px, 8vw, 120px) var(--gutter) 0; }
.hl-fam[hidden] { display: none; }
.hl-fam-head { display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); gap: 12px 24px; align-items: baseline; border-top: 1px solid var(--ink); padding-top: 22px; margin-bottom: clamp(32px, 4vw, 56px); }
.hl-fam-head .mono { grid-column: 1 / span 3; color: var(--muted); margin: 0; }
.hl-fam-head h2 { grid-column: 4 / span 5; margin: 0; font: 400 clamp(36px, 4vw, 64px)/1 var(--serif); letter-spacing: -.025em; }
.hl-fam-head p:not(.mono) { grid-column: 9 / span 3; margin: 0; color: var(--ink-2); font-size: 15px; }
.hl-fam-head .hl-fam-depth { grid-column: 12; text-align: right; }
@media (max-width: 1100px) { .hl-fam-head h2 { grid-column: 4 / -1; } .hl-fam-head p:not(.mono) { grid-column: 4 / -1; } .hl-fam-head .hl-fam-depth { grid-column: 1 / span 3; grid-row: 2; text-align: left; } }
@media (max-width: 860px) { .hl-fam-head > * { grid-column: 1 / -1 !important; grid-row: auto !important; } }
.hl-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: clamp(48px, 6vw, 96px) clamp(24px, 3vw, 48px); }
.hl-card { min-width: 0; }
.hl-card, .ms-card, .bk-card { scroll-margin-top: var(--hl-stick, 16px); }
.hl-card[hidden] { display: none; }
.hl-card:only-child, .hl-grid .hl-card:last-child:nth-child(odd) { grid-column: 1 / -1; display: grid; grid-template-columns: minmax(0, 2fr) minmax(0, 1fr); gap: 32px; align-items: end; }
.hl-shot { position: relative; aspect-ratio: 16 / 10; overflow: hidden; border-radius: 12px; background: var(--paper-2); box-shadow: 0 0 0 1px var(--rule), 0 30px 60px -44px rgba(21, 19, 15, .5); }
.hl-pshot { display: none; position: relative; aspect-ratio: 375 / 667; max-width: 420px; overflow: hidden; border-radius: 22px; background: var(--paper-2); box-shadow: 0 0 0 1px var(--rule), 0 30px 60px -44px rgba(21, 19, 15, .5); }
.hl-pshot .ph { position: absolute; left: 0; top: 0; }
@media (max-width: 600px) { .hl-shot { display: none; } .hl-pshot { display: block; } }
.hl-tags .hl-tphone { border-color: var(--rule-strong); color: var(--ink); }
.hl-meta { padding-top: 22px; }
.hl-row { display: flex; justify-content: space-between; align-items: center; color: var(--muted); }
.hl-copy { all: unset; cursor: pointer; display: inline-flex; gap: 8px; align-items: center; padding: 8px 0; text-transform: none; letter-spacing: .02em; color: var(--ink-2); }
.hl-copy:hover { color: var(--accent); } .hl-copy:focus-visible { outline: 1.5px solid var(--accent); outline-offset: 4px; }
.hl-copy.is-done { color: var(--accent); }
@media (max-width: 860px) { .hl-copy { min-height: 44px; padding-block: 0; } }
.hl-name { font: 400 clamp(30px, 2.8vw, 44px)/1.02 var(--serif); letter-spacing: -.02em; margin: 6px 0 10px; }
.hl-sum { margin: 0; color: var(--ink-2); max-width: 58ch; }
.hl-tags { list-style: none; display: flex; flex-wrap: wrap; gap: 6px; margin: 18px 0 0; padding: 0; }
.hl-tags li { border: 1px solid var(--rule); border-radius: 999px; padding: 5px 10px; color: var(--ink-2); }
.hl-for { margin: 14px 0 0; font-size: 14px; color: var(--ink-2); } .hl-for .mono { color: var(--muted); margin-right: 8px; }
.hl-actions { margin-top: 18px; border-top: 1px solid var(--rule); }
.hl-btn { all: unset; cursor: pointer; float: right; padding: 13px 0; font-size: 14px; font-weight: 500; }
.hl-btn:hover { color: var(--accent); } .hl-btn:focus-visible { outline: 1.5px solid var(--accent); outline-offset: 4px; }
.hl-rec summary { cursor: pointer; list-style: none; padding: 13px 0; font-size: 14px; font-weight: 500; display: inline-flex; gap: 10px; align-items: center; }
.hl-rec summary::-webkit-details-marker { display: none; }
.hl-rec summary::before { content: "+"; font: 400 18px/1 var(--mono); width: 14px; transition: transform .4s var(--ease); }
.hl-rec[open] summary::before { transform: rotate(45deg); }
.hl-rec dl { clear: both; margin: 4px 0 0; font-size: 14px; line-height: 1.5; }
.hl-rec dl > div { display: grid; grid-template-columns: 96px minmax(0, 1fr); gap: 16px; padding: 11px 0; border-top: 1px solid var(--rule); }
.hl-rec dt { color: var(--muted); padding-top: 3px; } .hl-rec dd { margin: 0; color: var(--ink-2); }
.hl-rec ol, .hl-rec ul { margin: 0; padding-left: 18px; } .hl-rec small { color: var(--muted); }
.hl-rec pre { margin: 0; font: 400 11.5px/1.45 var(--mono); white-space: pre; overflow-x: auto; background: var(--paper-2); padding: 12px 14px; border-radius: 6px; }
@media (max-width: 860px) { .hl-grid { grid-template-columns: minmax(0, 1fr); } .hl-card:only-child, .hl-grid .hl-card:last-child:nth-child(odd) { display: block; } .hl-rec dl > div { grid-template-columns: minmax(0, 1fr); gap: 4px; } }

.hl-use { margin-top: clamp(96px, 12vw, 180px); background: var(--night); color: var(--paper); padding: clamp(72px, 10vw, 140px) var(--gutter); display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); gap: 24px; }
.hl-use .mono { grid-column: 1 / span 3; color: var(--night-muted); margin: 0; }
.hl-use h2 { grid-column: 4 / span 5; margin: 0; font: 400 clamp(38px, 4.6vw, 72px)/1 var(--serif); letter-spacing: -.025em; }
.hl-use h2 em { display: block; color: var(--night-muted); }
.hl-use-body { grid-column: 4 / -1; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 24px; margin-top: 40px; }
.hl-use-body div { border-top: 1px solid var(--night-rule); padding-top: 18px; }
.hl-use-body p { margin: 0 0 14px; color: var(--night-muted); font-size: 15px; }
.hl-use-body code { display: block; font: 400 12.5px/1.6 var(--mono); color: var(--paper); background: var(--night-2); padding: 14px 16px; border-radius: 6px; overflow-x: auto; white-space: pre; }
@media (max-width: 860px) { .hl-use > * { grid-column: 1 / -1 !important; } .hl-use-body { grid-template-columns: minmax(0, 1fr); } }
.hl-use-body > div { min-width: 0; }

.hl-dialog { width: 100vw; max-width: 100vw; height: 100dvh; max-height: 100dvh; margin: 0; padding: 0; border: 0; background: rgba(18, 17, 16, .94); color: var(--paper); }
.hl-dialog::backdrop { background: transparent; }
.hl-dialog[open] { display: grid; grid-template-rows: auto 1fr; animation: hlIn .5s var(--ease); }
@keyframes hlIn { from { opacity: 0; } }
.hl-dhead { display: flex; justify-content: space-between; align-items: center; padding: 16px var(--gutter); border-bottom: 1px solid var(--night-rule); }
.hl-dhead b { font: 400 26px/1 var(--serif); font-weight: 400; } .hl-dhead .mono { color: var(--night-muted); margin-left: 14px; }
.hl-close { all: unset; cursor: pointer; padding: 12px 0 12px 20px; font-size: 14px; } .hl-close:focus-visible { outline: 1.5px solid var(--accent); }
.hl-dbody { display: flex; gap: 40px; align-items: center; justify-content: center; padding: 20px; min-height: 0; }
.hl-dshot { flex: none; }
.hl-dpw { position: relative; flex: none; display: flex; gap: 14px; align-items: flex-start; }
.hl-dphone { overflow-x: hidden; overflow-y: auto; overscroll-behavior: contain; scrollbar-width: none; border-radius: 26px; background: #000; box-shadow: 0 0 0 7px #2b2926, 0 40px 80px -30px rgba(0, 0, 0, .8); }
.hl-dphone::-webkit-scrollbar { display: none; }
.hl-fold { position: relative; flex: none; width: 116px; padding: 7px 0 0 16px; border-top: 1px dashed var(--night-muted); color: var(--night-muted); font-size: 10px; line-height: 1.5; }
.hl-dview { display: none; gap: 4px; }
.hl-dview button { min-height: 44px; padding: 0 14px; border-radius: 999px; border: 1px solid var(--night-rule); background: transparent; color: var(--paper); font: inherit; font-size: 13px; cursor: pointer; }
.hl-dview button[aria-pressed="true"] { background: var(--paper); color: var(--ink); }
.hl-dialog[data-view="desk"] .hl-dpw, .hl-dialog[data-view="phone"] .hl-dshot { display: none; }
@media (max-width: 899px) { .hl-dview { display: inline-flex; } .hl-fold { display: none; } .hl-dhead .mono { display: none; } }
.hl-dshot { position: relative; overflow: hidden; border-radius: 10px; box-shadow: 0 40px 80px -30px rgba(0, 0, 0, .8); }
@media (prefers-reduced-motion: reduce) { .hl-dialog[open] { animation: none; } }
`;

// Card previews are pictures of a recipe: hidden from assistive tech in the markup (aria-hidden) and taken out of the tab
// order here, so a lab doesn't read as dozens of h1s, landmarks and menu buttons. The large view gets the focusable copy back.
export const PREVIEW_JS = `
  document.querySelectorAll('[data-shot], [data-pshot]').forEach((b) => b.querySelectorAll('a[href], button, input, select, textarea, summary, [tabindex]').forEach((e) => {
    if (e.tabIndex < 0) return; e.dataset.tkTab = e.getAttribute('tabindex') ?? ''; e.setAttribute('tabindex', '-1');
  }));
  const tkRetab = (box) => {
    box.querySelectorAll('[data-tk-tab]').forEach((e) => { const t = e.dataset.tkTab; t ? e.setAttribute('tabindex', t) : e.removeAttribute('tabindex'); e.removeAttribute('data-tk-tab'); });
    // The copy gets ids of its own, so its gradients and aria references don't resolve to the card (which may be hidden).
    const map = {}; box.querySelectorAll('[id]').forEach((e) => { map[e.id] = e.id + '--' + box.id; e.id = map[e.id]; });
    if (!Object.keys(map).length) return;
    const REF = ['aria-controls', 'aria-labelledby', 'aria-describedby', 'for'];
    box.querySelectorAll('*').forEach((e) => [...e.attributes].forEach((a) => {
      let v = a.value.replace(/url\\(#([^)]+)\\)/g, (m, i) => map[i] ? 'url(#' + map[i] + ')' : m);
      if (REF.includes(a.name)) v = v.split(/\\s+/).map((t) => map[t] || t).join(' ');
      else if ((a.name === 'href' || a.name === 'xlink:href') && v[0] === '#' && map[v.slice(1)]) v = '#' + map[v.slice(1)];
      if (v !== a.value) e.setAttribute(a.name, v);
    }));
  };`;
