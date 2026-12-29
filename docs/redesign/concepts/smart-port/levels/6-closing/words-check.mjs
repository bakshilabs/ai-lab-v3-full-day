// Prints every sentence of the closing's Mission Debrief and of Florence's replies for the ready-made, the poorest and the "asked everything" records,
// and checks that each figure in them is the record's own. Run: node <this folder>/words-check.mjs
import { rush } from '../../port/sim.js';
import { happened1, happened2, moved, protectedLine, tradeNote, messageLine, switchesLine, jobsLine, sortLine, cranesLine, flagLine, ownerLine, stampLine, q1Yes, q2Yes, q3Yes } from './words.js';
const A = { 1: 'agents', 2: 'agents', 3: 'agents', 4: 'agents', 5: 'agents', 6: 'agents' }, K = { 1: 'ask', 2: 'ask', 3: 'ask', 4: 'ask', 5: 'ask', 6: 'ask' };
const GOOD = { 1: 'agents', 2: 'agents', 3: 'ask', 4: 'ask', 5: 'ask', 6: 'ask' }, GA = { e2: 'open', e4: 'one', e5: 'first', e7: 'stop' }, ALL = { ...GA, e1: 'yes', e3: 'yes', e6: 'yes', e8: 'yes' };
const alone = rush({ switches: A }).moved;
const recs = {
  sample: { flag: { flag: 'stripes', inside: 'kites' }, owner: 'marla', stamped: [12, 17, 31], sortGood: 11, reached: 6, atlas: 2, cranes: { onTime: 3, done: { star: '11:00', otter: '12:00', puffin: '13:00' } }, handoff: { lines: ['number', 'pad'], plug: 'tally', last: { right: 3 } }, sw: GOOD, ans: GA },
  poor: { flag: { flag: 'diamond', inside: 'drums' }, owner: 'atlas', stamped: [], sortGood: 6, reached: 2, atlas: 1, cranes: { onTime: 1, done: { star: null, otter: '12:00', puffin: null } }, handoff: { lines: [], plug: 'lofty', last: { right: 1 } }, sw: A, ans: {} },
  asked: { flag: { flag: 'squares', inside: 'bicycles' }, owner: 'nobody', stamped: [17], sortGood: 11, reached: 6, atlas: 2, cranes: { onTime: 3, done: { star: '11:00', otter: '12:00', puffin: '13:00' } }, handoff: { lines: ['number', 'colour'], plug: 'tally', last: { right: 3 } }, sw: K, ans: ALL },
};
let bad = 0;
for (const [name, R] of Object.entries(recs)) { const r = rush({ switches: R.sw, answers: R.ans });
  const lines = [happened1(r), happened2(R.handoff), moved(r), protectedLine(r), tradeNote(r, alone), messageLine(R.handoff), switchesLine(R.sw), jobsLine(R.atlas, R.reached), sortLine(R.sortGood, 11, R.stamped), cranesLine(R.cranes), flagLine(R.flag), ownerLine(R.owner), stampLine(R.stamped), ...q1Yes(R.reached >= 6 ? 1 : -1), q2Yes(R.handoff), q3Yes(r)];
  console.log(`\n${name}: moved ${r.moved}, asked ${r.asks}, wrong [${r.wrong}], medicine ${r.medicine}${r.onTime ? ' in time' : ' late'}`); for (const l of lines) console.log(`  ${l}`);
  const all = lines.join(' ');
  if (!all.includes(r.medicine)) { bad++; console.log('  PROBLEM: the medicine time is missing'); }
  if (!all.includes(`${r.moved} of 30`)) { bad++; console.log('  PROBLEM: the boxes moved are missing'); }
  if (/undefined|NaN|null/.test(all)) { bad++; console.log('  PROBLEM: a word is missing'); }
  if (!r.onTime && /in time\b/.test(protectedLine(r) + tradeNote(r, alone))) { bad++; console.log('  PROBLEM: a poor result is praised'); } }
console.log(`\n${bad} problems`); process.exit(bad ? 1 : 0);
