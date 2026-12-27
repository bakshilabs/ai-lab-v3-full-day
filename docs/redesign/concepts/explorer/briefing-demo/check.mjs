// node briefing-demo/check.mjs: the briefings and the card's code, without a browser. What the card does on a page is proved by shots.mjs.
import fs from 'node:fs'; import path from 'node:path';
import { TEXTS, WRITERS, approved, byLength, HERE } from './texts.mjs'; import { WORDS, MISSING } from '../words.js'; import { MISSIONS } from '../catalogue.js';
const bad = [], no = (ok, what) => { if (!ok) bad.push(what); };
no(approved.length === 18, `the brief gives ${approved.length} briefings, not 18`);
for (const id of ['W-brief-go', ...Object.values(WRITERS)]) { no(!MISSING.includes(id), `${id} is not written yet`); no((WORDS[id] || '').trim(), `${id} is empty`); }
for (const m of MISSIONS) { const t = TEXTS[m.id]; if (!t || !t.trim()) { bad.push(`${m.id} has no briefing`); continue; }
  no(!/[[\]]|W-[a-z]|placeholder|trial/i.test(t), `${m.id} shows a bracket, an id or a stand-in`); no(!/\b(swipe|points?|locked|score)\b/i.test(t), `${m.id} uses a word that the plan rules out`); no(!/EcoTown/.test(t), `${m.id} says EcoTown`);
  no(!/when to trust her|Florence.s information might|Florence can help you spot clues, but/i.test(t), `${m.id} says that Florence may be wrong or incomplete`); }
const js = fs.readFileSync(path.join(HERE, '../briefing.js'), 'utf8'), css = fs.readFileSync(path.join(HERE, '../briefing.css'), 'utf8');
for (const [, id] of js.matchAll(/word\('([^']+)'\)/g)) no(WORDS[id], `briefing.js asks for ${id}, which has no text`);
no(!/ellipsis|line-clamp|overflow:\s*(hidden|auto|scroll)/.test(css), 'briefing.css could cut words'); no(!/\.brief-card[^{]*\{[^}]*\b(border|outline):/.test(css), 'the card has an outline');
for (const b of bad) console.log(`FAIL ${b}`); console.log(bad.length ? `briefing check: ${bad.length} faults` : `briefing check passes: 19 briefings, the shortest ${byLength[0]} (${TEXTS[byLength[0]].length} letters), the longest ${byLength.at(-1)} (${TEXTS[byLength.at(-1)].length} letters)`); process.exit(bad.length ? 1 : 0);
