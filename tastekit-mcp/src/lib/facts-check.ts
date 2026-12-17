// The facts check behind audit_ui's `brief`. A page reads as real when every number on it is the client's: a
// count, a rating, a price, a percentage, a "since" year or a phone number that the brief (with the client's
// answers) never gave was invented by the builder. Placeholders that say so (data-replace, [REPLACE], "to come")
// are left alone: they are the honest way to hold a gap.

import { statedPrices } from "./brief-utils.js";

export interface InventedFact { kind: "count" | "rating" | "percent" | "price" | "since" | "phone"; text: string }

const UNIT = "(?:customers?|clients?|members?|students?|patients?|orders?|projects?|reviews?|years?|families|cakes?|deliveries|branches|cities|countries|users?|teams?|companies|brands?|downloads?|installs?|subscribers?|followers?|weddings?|events?|homes?|properties|cases?|graduates?|donors?|meals?|trees?|schools?|guests?|bookings?|sessions?|classes?|happy\\s+\\w+)";
const COUNT = new RegExp(String.raw`\b\d[\d,]*(?:\.\d+)?\s?(?:[kKM]\+?|\+)(?![\w])|\b\d[\d,]*(?:\.\d+)?\+?\s+${UNIT}\b`, "g");
const RATING = /\b[1-5](?:\.\d)?\s?(?:\/\s?5\b|out of 5\b|stars?\b|★)|★{3,5}/g;
const PERCENT = /\b\d+(?:\.\d+)?\s?%/g;
const SINCE = /\b(?:since|est\.?|established(?: in)?|founded(?: in)?)\s+(?:19|20)\d\d\b/gi;
const PHONE = /(?:\+\d{1,3}[\s-]?)?\(?\d{2,4}\)?[\s-]\d{3,4}[\s-]?\d{3,5}\b/g;
const HONEST = /\[REPLACE|data-replace|to come\b|placeholder|sample|example|e\.g\./i;

/** Visible text runs of the page, each with the markup just before it (to see data-replace and REPLACE comments). */
function textRuns(code: string): Array<{ text: string; before: string }> {
  const clean = code
    .replace(/<script\b[\s\S]*?<\/script>/gi, " ")
    .replace(/<style\b[\s\S]*?<\/style>/gi, " ")
    .replace(/<svg\b[\s\S]*?<\/svg>/gi, " ")
    .replace(/<head\b[\s\S]*?<\/head>/gi, " ");
  const out: Array<{ text: string; before: string }> = [];
  const re = />([^<]+)</g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(clean))) {
    const text = m[1]!.replace(/&nbsp;|&#160;/g, " ").replace(/&amp;/g, "&").replace(/\s+/g, " ").trim();
    if (text) out.push({ text, before: clean.slice(Math.max(0, m.index - 260), m.index + 1) });
  }
  return out;
}

const digits = (s: string) => s.replace(/[^\d.]/g, "").replace(/^\.+|\.+$/g, "");

/** Numbers on the page that the brief never gave. `brief` is the request plus the client's answers. */
export function inventedFacts(code: string, brief: string): InventedFact[] {
  const given = new Set((brief.match(/\d[\d,]*(?:\.\d+)?/g) ?? []).map(digits).filter(Boolean));
  const givenPrices = new Set(statedPrices(brief).map(digits));
  const ok = (s: string) => { const d = digits(s); return !d || given.has(d) || given.has(d.replace(/,/g, "")); };
  const out: InventedFact[] = [];
  const seen = new Set<string>();
  const push = (kind: InventedFact["kind"], text: string) => { const k = `${kind}:${text}`; if (!seen.has(k)) { seen.add(k); out.push({ kind, text }); } };
  for (const run of textRuns(code)) {
    const tagBefore = run.before.slice(run.before.lastIndexOf("<"));
    if (HONEST.test(run.text) || HONEST.test(tagBefore) || /<!--[^>]*\[REPLACE[^>]*-->\s*(?:<[^>]+>\s*)*>?$/i.test(run.before)) continue;
    for (const m of run.text.match(RATING) ?? []) if (/★{3,5}/.test(m) ? !/\b[1-5](?:\.\d)?\s?(?:\/\s?5|out of 5|★|stars?)|\brat(?:ed|ing)\b/i.test(brief) : !ok(m)) push("rating", m);
    for (const m of run.text.match(PERCENT) ?? []) if (!ok(m)) push("percent", m);
    for (const m of run.text.match(SINCE) ?? []) if (!ok(m)) push("since", m);
    for (const m of statedPrices(run.text)) if (/\d/.test(m) && !givenPrices.has(digits(m)) && !ok(m)) push("price", m);
    for (const m of run.text.match(PHONE) ?? []) if (!/0000|x{3,}/i.test(m) && !brief.replace(/\D/g, "").includes(m.replace(/\D/g, ""))) push("phone", m.trim());
    for (const m of run.text.match(COUNT) ?? []) if (!ok(m.match(/\d[\d,]*(?:\.\d+)?/)![0])) push("count", m.trim());
  }
  return out;
}
