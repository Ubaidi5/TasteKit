// The Brief Playground's page (../playground/index.html), in the site's shared shell. The page is static; the
// engine (engine.js + library.json) and the page's script (app.js) fill it in from the brief in the query string.
// Built by scripts/build-playground.mjs.
import { FONTS_HREF, SHELL_CSS, SHELL_JS, bar, esc, foot } from "../../scripts/shell.mjs";

/** Example briefs: different niches, written the way people actually ask. */
export const EXAMPLES = [
  ["Clinic", "A new dental clinic in Lahore, patients book on WhatsApp"],
  ["Restaurant", "Karachi restaurant, book a table online"],
  ["Real estate", "DHA Lahore real estate agency, plots and houses for sale"],
  ["SaaS", "Invoicing SaaS for freelancers, start a free trial"],
  ["Nonprofit", "Nonprofit building girls' schools in rural Sindh, donate"],
  ["Portfolio", "Portfolio for a freelance product designer"],
  ["Gym", "A gym in Islamabad with monthly membership plans"],
  ["Hotel", "Boutique hotel in Hunza, book your stay"],
];

const kb = (n) => `${Math.round(n / 1024)} KB`;

const CSS = `
.sr-only { position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; border: 0; }
main { display: block; }
.k { color: var(--muted); margin: 0; }

/* the ask */
.pg-intro { padding: clamp(40px, 7vh, 96px) var(--gutter) clamp(40px, 6vh, 72px); display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); gap: 0 24px; }
.intro-k { grid-column: 1 / -1; display: flex; justify-content: space-between; gap: 8px 24px; flex-wrap: wrap; color: var(--muted); padding-bottom: 22px; margin: 0 0 clamp(28px, 5vh, 56px); border-bottom: 1px solid var(--rule); }
.pg-intro h1 { grid-column: 1 / span 10; margin: 0; font: 400 clamp(46px, 7.4vw, 124px)/.92 var(--serif); letter-spacing: -.035em; }
.pg-intro h1 span, .pg-intro h1 em { display: block; }
.pg-intro h1 em { color: var(--muted); }
.ask { grid-column: 1 / -1; margin-top: clamp(36px, 6vh, 64px); }
.ask-label { display: flex; justify-content: space-between; gap: 16px; color: var(--muted); padding-bottom: 12px; }
.ask-label label { color: var(--ink); }
.ask-row { display: grid; grid-template-columns: minmax(0, 1fr) auto; align-items: stretch; gap: 0; border: 1px solid var(--ink); border-radius: 18px; background: var(--paper); box-shadow: 0 1px 0 var(--paper-3), 0 30px 60px -44px rgba(21, 19, 15, .5); transition: box-shadow .4s var(--ease); }
.ask-row:focus-within { box-shadow: 0 0 0 4px color-mix(in srgb, var(--accent) 22%, transparent), 0 30px 60px -44px rgba(21, 19, 15, .5); }
.ask-row input { min-width: 0; width: 100%; border: 0; background: transparent; color: var(--ink); font: 400 clamp(22px, 2.6vw, 38px)/1.2 var(--serif); letter-spacing: -.01em; padding: 18px 20px 18px 24px; min-height: 72px; border-radius: 18px 0 0 18px; }
.ask-row input::placeholder { color: color-mix(in srgb, var(--muted) 70%, transparent); }
.ask-row input:focus { outline: none; }
.go { display: inline-flex; align-items: center; gap: 12px; margin: 8px; padding: 0 24px; min-height: 56px; border: 0; border-radius: 12px; background: var(--ink); color: var(--paper); font-weight: 500; font-size: 16px; cursor: pointer; transition: background .3s var(--ease); }
.go:hover { background: var(--accent); }
.go[aria-busy="true"] { opacity: .7; cursor: progress; }
.go span { transition: transform .4s var(--ease); }
.go:hover span { transform: translateX(4px); }
.ask-hint { margin: 12px 0 0; color: var(--muted); font-size: 14px; max-width: 70ch; }
.ask-err { margin: 10px 0 0; color: var(--accent); font-size: 14px; font-weight: 500; }
.chips { list-style: none; margin: 26px 0 0; padding: 0; display: flex; flex-wrap: wrap; gap: 8px; }
.chip { display: inline-flex; align-items: center; gap: 10px; min-height: 44px; padding: 8px 16px 8px 8px; border: 1px solid var(--rule-strong); border-radius: 999px; background: transparent; cursor: pointer; text-align: left; font-size: 14.5px; line-height: 1.3; transition: background .3s, border-color .3s, color .3s; }
.chip b { font: 500 10px/1 var(--mono); letter-spacing: .04em; text-transform: uppercase; padding: 6px 8px; border-radius: 999px; background: var(--paper-2); color: var(--ink-2); flex: none; }
.chip:hover { border-color: var(--ink); }
.chip[aria-pressed="true"] { background: var(--ink); color: var(--paper); border-color: var(--ink); }
.chip[aria-pressed="true"] b { background: var(--ink-2); color: var(--paper); }
.engine-note { grid-column: 1 / -1; margin: 28px 0 0; color: var(--muted); display: flex; flex-wrap: wrap; gap: 6px 18px; text-transform: none; letter-spacing: .02em; }
.engine-note span::before { content: "· "; }
.engine-note span:first-child::before { content: ""; }

/* the answer */
.res { padding: 0 var(--gutter) clamp(72px, 10vw, 140px); }
.res[aria-busy="true"] .res-in { opacity: .45; transition: opacity .2s; }
.res-in { transition: opacity .35s var(--ease); }
.wait { padding: 48px 0; color: var(--muted); }
.r-head { display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); gap: 0 24px; padding-top: clamp(36px, 5vw, 64px); border-top: 1px solid var(--ink); }
.r-k { grid-column: 1 / -1; display: flex; justify-content: space-between; flex-wrap: wrap; gap: 6px 20px; color: var(--muted); margin: 0 0 26px; }
.r-title { grid-column: 1 / span 9; margin: 0; font: 400 clamp(36px, 5vw, 80px)/.98 var(--serif); letter-spacing: -.03em; }
.r-title em { color: var(--muted); }
.r-side { grid-column: 10 / -1; align-self: end; }
.r-tag { margin: 0; color: var(--ink-2); max-width: 34ch; }
.r-actions { grid-column: 1 / -1; display: flex; flex-wrap: wrap; gap: 10px; margin-top: 32px; }
.btn { display: inline-flex; align-items: center; justify-content: center; gap: 10px; min-height: 48px; padding: 0 20px; border-radius: 999px; border: 1px solid var(--rule-strong); background: transparent; font-weight: 500; font-size: 15px; cursor: pointer; transition: background .3s, border-color .3s, color .3s; }
.btn:hover { border-color: var(--ink); }
.btn--ink { background: var(--ink); color: var(--paper); border-color: var(--ink); }
.btn--ink:hover { background: var(--accent); border-color: var(--accent); }
.btn svg { width: 14px; height: 14px; }

.block { margin-top: clamp(56px, 7vw, 104px); }
.b-head { display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); gap: 12px 24px; align-items: end; padding-bottom: 18px; border-bottom: 1px solid var(--rule); margin-bottom: 8px; }
.b-head .mono { grid-column: 1 / span 3; color: var(--muted); margin: 0; align-self: start; padding-top: .9em; }
.b-head h3 { grid-column: 4 / span 6; margin: 0; font: 400 clamp(32px, 3.6vw, 56px)/1 var(--serif); letter-spacing: -.025em; }
.b-head h3 em { color: var(--muted); }
.b-head p:last-child:not(.mono) { grid-column: 10 / -1; margin: 0; color: var(--muted); font-size: 14.5px; }

/* the decisions */
.dec { margin: 0; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); column-gap: clamp(24px, 3vw, 48px); }
.dec div { display: grid; grid-template-columns: 104px minmax(0, 1fr); gap: 4px 16px; padding: 16px 0; border-bottom: 1px solid var(--rule); }
.dec dt { color: var(--muted); padding-top: 4px; }
.dec dd { margin: 0; min-width: 0; }
.dec dd b { display: block; font-weight: 500; font-size: 16px; overflow-wrap: anywhere; }
.dec dd span { display: block; color: var(--muted); font-size: 14px; margin-top: 2px; }
.dec .yours { color: var(--accent); }

/* the page plan */
.plan { display: grid; grid-template-columns: 300px minmax(0, 1fr); gap: clamp(28px, 4vw, 72px); align-items: start; margin-top: 24px; }
.spine { position: sticky; top: 88px; display: grid; grid-template-columns: minmax(0, 1fr) 76px; gap: 16px; align-items: start; }
.dev { border-radius: 10px; padding: 8px; background: var(--pbg, var(--paper-2)); box-shadow: 0 0 0 1px var(--rule), 0 24px 50px -34px rgba(21, 19, 15, .5); display: grid; gap: 4px; }
.dev--phone { border-radius: 16px; padding: 10px 6px; }
.dev-cap { grid-column: span 1; color: var(--muted); margin: 0 0 8px; display: block; }
.sp { display: flex; align-items: center; justify-content: space-between; gap: 6px; height: calc(var(--h) * 1px); min-height: 6px; padding: 0 7px; border-radius: 3px; background: var(--psurf, var(--paper)); box-shadow: inset 0 0 0 1px var(--pborder, var(--rule)); color: var(--ptext, var(--ink)); font: 500 9px/1 var(--mono); letter-spacing: .04em; text-transform: uppercase; overflow: hidden; transition: background .3s, color .3s, transform .3s var(--ease); cursor: pointer; }
.sp i { font-style: normal; opacity: .55; }
.sp--hero { background: var(--paccent, var(--ink)); color: var(--paccenttext, var(--paper)); box-shadow: none; }
.sp--footer { background: var(--ptext, var(--ink)); color: var(--pbg, var(--paper)); box-shadow: none; }
.sp.on { background: var(--accent); color: #fff; box-shadow: none; transform: translateX(3px); }
.sp .dot { width: 6px; height: 6px; border-radius: 50%; background: currentColor; flex: none; }
.dev--phone .sp { padding: 0; justify-content: center; }
.dev--phone .sp span, .dev--phone .sp i { display: none; }
.spine-note { grid-column: 1 / -1; color: var(--muted); margin: 6px 0 0; font-size: 12.5px; }

.rows { list-style: none; margin: 0; padding: 0; counter-reset: row; }
.row { display: grid; grid-template-columns: 56px minmax(0, 1fr); gap: 4px 20px; padding: 26px 0 28px; border-bottom: 1px solid var(--rule); scroll-margin-top: 90px; transition: background .4s var(--ease); }
.row.on { background: linear-gradient(90deg, color-mix(in srgb, var(--accent) 7%, transparent), transparent 70%); }
.row-n { font: 400 30px/1 var(--serif); color: var(--muted); padding-top: 2px; }
.row-k { display: flex; flex-wrap: wrap; align-items: baseline; gap: 6px 14px; color: var(--muted); margin: 0 0 8px; }
.row-k .tag { color: var(--accent); }
.row h4 { margin: 0; font: 400 clamp(25px, 2.2vw, 34px)/1.08 var(--serif); letter-spacing: -.015em; }
.row-fam { margin: 6px 0 0; color: var(--ink-2); font-size: 15px; }
.row-fam span { color: var(--muted); }
.why { list-style: none; margin: 14px 0 0; padding: 0; display: flex; flex-wrap: wrap; gap: 6px; }
.why li { font-size: 13.5px; line-height: 1.3; padding: 6px 11px; border-radius: 8px; background: var(--paper-2); color: var(--ink-2); }
.row-phone { display: grid; grid-template-columns: 22px minmax(0, 1fr); gap: 10px; margin: 14px 0 0; font-size: 14.5px; color: var(--ink-2); max-width: 74ch; }
.row-phone svg { width: 14px; height: 22px; color: var(--muted); margin-top: 1px; }
.row-foot { display: flex; flex-wrap: wrap; align-items: center; gap: 4px 22px; margin-top: 12px; }
.row-foot a { display: inline-flex; align-items: center; min-height: 44px; font-weight: 500; font-size: 14.5px; }
.row-foot small { color: var(--muted); font-size: 13.5px; }
.row-note { margin: 10px 0 0; color: var(--muted); font-size: 14.5px; max-width: 74ch; }

.out { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); column-gap: clamp(24px, 3vw, 48px); }
.out li { display: grid; grid-template-columns: 150px minmax(0, 1fr); gap: 6px 16px; padding: 16px 0; border-bottom: 1px solid var(--rule); }
.out b { font-weight: 500; text-decoration: line-through; text-decoration-color: var(--accent); text-decoration-thickness: 1.5px; }
.out span { color: var(--ink-2); font-size: 15px; }
.none { color: var(--muted); padding: 16px 0; margin: 0; }

/* type and colour */
.tc { display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); gap: 24px; margin-top: 24px; align-items: start; }
.spec-card { grid-column: 1 / span 7; border-radius: 14px; overflow: hidden; box-shadow: 0 0 0 1px var(--rule), 0 40px 70px -50px rgba(21, 19, 15, .55); background: var(--pbg); color: var(--ptext); display: grid; }
.spec-top { padding: clamp(24px, 3vw, 40px); display: grid; gap: 22px; }
.spec-k { display: flex; justify-content: space-between; gap: 12px; color: var(--pmuted); font: 500 11px/1.2 var(--mono); letter-spacing: .04em; text-transform: uppercase; }
.spec-big { margin: 0; font-family: var(--fd, var(--serif)); font-size: clamp(40px, 5.6vw, 88px); line-height: 1; overflow-wrap: anywhere; }
.spec-body { margin: 0; font-family: var(--fb, var(--sans)); max-width: 52ch; color: var(--ptext); }
.spec-body + .spec-body { color: var(--pmuted); }
.spec-cta { display: flex; flex-wrap: wrap; gap: 10px; align-items: center; }
.spec-cta span { display: inline-flex; align-items: center; min-height: 44px; padding: 0 20px; background: var(--paccent); color: var(--paccenttext); font: 500 15px/1 var(--fb, var(--sans)); border-radius: var(--pbtn, 8px); }
.spec-cta i { font: 400 15px/1 var(--fb, var(--sans)); font-style: normal; color: var(--paccentink, var(--paccent)); text-decoration: underline; text-underline-offset: 4px; }
.spec-note { margin: 0; font: 400 12px/1.45 var(--mono); color: var(--pmuted); letter-spacing: .01em; border-left: 2px solid var(--paccent); padding-left: 10px; }
.spec-foot { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); border-top: 1px solid var(--pborder); background: var(--psurf); }
.spec-foot div { padding: 16px clamp(24px, 3vw, 40px); display: grid; gap: 4px; }
.spec-foot div + div { border-left: 1px solid var(--pborder); }
.spec-foot b { font-family: var(--fd, var(--serif)); font-size: 26px; font-weight: 400; line-height: 1.1; }
.spec-foot small { color: var(--pmuted); font: 400 11px/1.3 var(--mono); letter-spacing: .02em; }
.bgstage { grid-column: 1 / span 7; position: relative; isolation: isolate; border-radius: 18px; overflow: hidden; padding: clamp(18px, 3.4vw, 52px); background: var(--pbg); box-shadow: 0 0 0 1px var(--rule); }
.bgstage > iframe { position: absolute; inset: 0; z-index: -1; width: 100%; height: 100%; border: 0; pointer-events: none; }
.bgstage .spec-card { box-shadow: 0 30px 60px -36px rgba(21, 19, 15, .6); }
.bgcap { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 4px 12px; margin: 14px 2px -6px; color: var(--ptext); font-size: 11px; letter-spacing: .04em; text-transform: uppercase; }
.bgcap span { background: color-mix(in srgb, var(--pbg) 82%, transparent); padding: 3px 7px; border-radius: 4px; }
.bgwhy { margin: 4px 0 0; color: var(--muted); font-size: 14px; }
.pair .row-phone { margin-top: 6px; }
.tc-side { grid-column: 8 / -1; display: grid; gap: 22px; align-content: start; }
.pair { margin: 0; }
.pair div { display: grid; grid-template-columns: 90px minmax(0, 1fr); gap: 12px; padding: 11px 0; border-bottom: 1px solid var(--rule); align-items: baseline; }
.pair dt { color: var(--muted); }
.pair dd { margin: 0; font-size: 15px; min-width: 0; overflow-wrap: anywhere; }
.pal h4, .tc-side h4 { margin: 0 0 10px; font: 400 22px/1.1 var(--serif); }
.pal h4 em, .tc-side h4 em { color: var(--muted); }
.sws { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 10px; }
.sws li { display: grid; gap: 6px; min-width: 0; }
.sws i { display: block; aspect-ratio: 4 / 3; border-radius: 8px; background: var(--c); box-shadow: inset 0 0 0 1px rgba(21, 19, 15, .14); }
.sws span { font: 500 10px/1.2 var(--mono); color: var(--muted); text-transform: uppercase; letter-spacing: .04em; }
.sws b { font: 400 12px/1 var(--mono); font-weight: 400; }
.pal--dark .sws i { box-shadow: inset 0 0 0 1px rgba(241, 238, 231, .14); }

/* motion */
.mo { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); column-gap: clamp(24px, 3vw, 48px); }
.mo > div { padding: 16px 0; border-bottom: 1px solid var(--rule); display: grid; grid-template-columns: 150px minmax(0, 1fr); gap: 6px 16px; }
.mo dt { color: var(--muted); }
.mo dd { margin: 0; }
.mo dd p { margin: 4px 0 0; color: var(--muted); font-size: 14.5px; }
.mo a { font-weight: 500; }

/* take it with you */
.take { background: var(--night); color: var(--paper); border-radius: 18px; padding: clamp(28px, 4vw, 56px); display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); gap: 28px 24px; }
.take h3 { grid-column: 1 / span 5; margin: 0; font: 400 clamp(32px, 3.6vw, 56px)/1 var(--serif); letter-spacing: -.025em; }
.take h3 em { color: var(--night-muted); }
.take-sub { grid-column: 1 / span 5; margin: 0; color: var(--night-muted); font-size: 15px; max-width: 42ch; }
.cmds { grid-column: 7 / -1; grid-row: 1 / span 3; display: grid; gap: 18px; align-content: start; }
.cmd { display: grid; gap: 8px; }
.cmd .mono { color: var(--night-muted); }
.cmd div { display: flex; align-items: flex-start; gap: 8px; border: 1px solid var(--night-rule); border-radius: 10px; background: var(--night-2); padding: 6px 6px 6px 14px; min-width: 0; }
.cmd code { flex: 1; min-width: 0; font: 400 12.5px/1.55 var(--mono); white-space: pre-wrap; overflow-wrap: anywhere; padding-block: 8px; }
.cmd button, .ans-bar button { flex: none; min-height: 44px; min-width: 64px; padding: 0 12px; border: 0; border-radius: 7px; background: var(--paper); color: var(--night); font: 500 11px/1 var(--mono); letter-spacing: .04em; text-transform: uppercase; cursor: pointer; }
.take-acts { grid-column: 1 / span 5; display: flex; flex-wrap: wrap; gap: 10px; align-self: end; }
.take .btn { border-color: var(--night-rule); color: var(--paper); }
.take .btn:hover { border-color: var(--paper); }
.take .btn--ink { background: var(--paper); color: var(--night); border-color: var(--paper); }
.take .btn--ink:hover { background: var(--accent); border-color: var(--accent); color: #fff; }
.ans { grid-column: 1 / -1; border-top: 1px solid var(--night-rule); padding-top: 22px; }
.ans summary { display: flex; flex-wrap: wrap; align-items: center; gap: 4px 12px; min-height: 44px; cursor: pointer; font-weight: 500; list-style: none; }
.ans summary::-webkit-details-marker { display: none; }
.ans summary::before { content: "+"; display: inline-grid; place-items: center; width: 28px; height: 28px; border-radius: 50%; border: 1px solid var(--night-rule); font: 400 16px/1 var(--sans); transition: transform .4s var(--ease); }
.ans[open] summary::before { transform: rotate(45deg); }
.ans summary small { color: var(--night-muted); font: 400 11px/1 var(--mono); letter-spacing: .02em; }
.ans-bar { display: flex; justify-content: space-between; align-items: center; gap: 12px; margin: 14px 0 10px; color: var(--night-muted); }
.ans pre { margin: 0; max-height: 70vh; overflow: auto; overscroll-behavior: contain; border: 1px solid var(--night-rule); border-radius: 10px; background: var(--night-2); padding: 18px; font: 400 12.5px/1.6 var(--mono); white-space: pre-wrap; overflow-wrap: anywhere; color: #e9e4d8; }
.ans pre:focus-visible { outline-offset: 2px; }

@media (max-width: 1100px) {
  .plan { grid-template-columns: 220px minmax(0, 1fr); }
  .spine { grid-template-columns: minmax(0, 1fr) 56px; }
  .spec-card, .bgstage, .tc-side { grid-column: 1 / -1; }
  .tc-side { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
@media (max-width: 860px) {
  .pg-intro h1, .r-title, .r-side, .b-head .mono, .b-head h3, .b-head p:last-child:not(.mono), .take h3, .take-sub, .cmds, .take-acts { grid-column: 1 / -1; }
  .cmds { grid-row: auto; }
  .r-side { padding-top: 20px; }
  .ask-row { grid-template-columns: minmax(0, 1fr); border-radius: 16px; }
  .ask-row input { border-radius: 16px 16px 0 0; min-height: 64px; padding: 16px 18px 8px; }
  .go { justify-content: center; margin: 0 8px 8px; }
  .dec, .out, .mo { grid-template-columns: minmax(0, 1fr); }
  .plan { grid-template-columns: minmax(0, 1fr); }
  .spine { position: static; grid-template-columns: minmax(0, 1fr) 64px; max-width: 420px; }
  .tc-side { grid-template-columns: minmax(0, 1fr); }
}
@media (max-width: 560px) {
  .dec div, .out li, .mo > div { grid-template-columns: minmax(0, 1fr); }
  .row { grid-template-columns: minmax(0, 1fr); }
  .row-n { font-size: 22px; }
  .sws { grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 8px; }
  .sws b { font-size: 10px; }
  .spec-foot { grid-template-columns: minmax(0, 1fr); }
  .spec-foot div + div { border-left: 0; border-top: 1px solid var(--pborder); }
  .chip { width: 100%; }
  .ans summary small { flex-basis: 100%; padding-left: 40px; }
}
@media (prefers-reduced-motion: reduce) {
  .res-in, .sp, .row, .go span, .ans summary::before { transition: none; }
  .sp.on { transform: none; }
}
`;

export function playgroundPage({ sizes, niches, version }) {
  const chips = EXAMPLES.map(([tag, q]) => `<li><button class="chip" type="button" data-q="${esc(q)}" aria-pressed="false"><b>${esc(tag)}</b>${esc(q)}</button></li>`).join("\n        ");
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Brief Playground · type a brief, see what TasteKit decides</title>
<meta name="description" content="Type a one-line brief and watch the TasteKit engine decide the niche, the design direction, every section of the page and the recipe for each, the type pairing and the colour palette, live in your browser.">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="${FONTS_HREF}">
<link rel="modulepreload" href="engine.js">
<link rel="preload" href="library.json" as="fetch" crossorigin>
<style>
${SHELL_CSS}
${CSS}
</style>
</head>
<body>
<div class="grain" aria-hidden="true"></div>
${bar("playground", "..")}
<main id="main">
  <section class="pg-intro" aria-labelledby="pg-title">
    <p class="intro-k mono"><span>Brief Playground</span><span>The engine runs in this tab · nothing is sent anywhere</span></p>
    <h1 id="pg-title"><span>Type one line.</span><em>See what TasteKit decides.</em></h1>
    <form class="ask" id="ask" action="index.html" method="get" novalidate>
      <p class="ask-label mono"><label for="q">Your brief, in one line</label><span aria-hidden="true">Enter ↵</span></p>
      <div class="ask-row">
        <input id="q" name="q" type="text" inputmode="text" autocomplete="off" maxlength="300" placeholder="${esc(EXAMPLES[0][1])}" aria-describedby="ask-hint ask-err">
        <button class="go" type="submit" id="go">Decide <span aria-hidden="true">→</span></button>
      </div>
      <p class="ask-hint" id="ask-hint">Say what it is and where, plus anything real you have: prices, hours, a WhatsApp number, how many projects. The engine only plans sections the brief can fill.</p>
      <p class="ask-err" id="ask-err" role="alert" hidden></p>
      <p class="sr-only" id="chips-label">Or start from an example</p>
      <ul class="chips" aria-labelledby="chips-label">
        ${chips}
      </ul>
    </form>
    <p class="engine-note mono"><span>tastekit-mcp ${esc(version)}</span><span>decide → composeDNA, the code behind decide_design</span><span>engine ${kb(sizes.engine.gzip)} + library ${kb(sizes.library.gzip)} gzip</span><span>${niches} niches researched</span></p>
  </section>

  <section class="res" id="res" aria-labelledby="r-title" aria-busy="true">
    <p class="sr-only" role="status" aria-live="polite" aria-atomic="true" id="live"></p>
    <div class="res-in" id="out">
      <p class="wait mono" id="wait">Loading the engine…</p>
      <noscript><p class="wait">The playground runs the engine in your browser, so it needs JavaScript. Without it, run <code>npx -p tastekit-mcp tastekit decide "your brief"</code>.</p></noscript>
    </div>
  </section>
</main>
${foot("..", "playground")}
<script>
${SHELL_JS}
</script>
<script type="module" src="app.js"></script>
</body>
</html>
`;
}
