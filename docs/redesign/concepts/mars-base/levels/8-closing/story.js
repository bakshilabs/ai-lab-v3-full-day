// The closing's cards and questions made from the record: which written sentence is true of what this child did. Plain code. debrief-check.mjs proves it for many records. Nothing here writes a sentence.
import { W } from './words.js';
const fill = (t, o) => t.replace(/\{(\w+)\}/g, (m, k) => (o[k] === undefined ? m : String(o[k])));
export const timeWords = (s) => { const m = Math.floor(s / 60), r = Math.round(s % 60), a = m ? `${m} minute${m === 1 ? '' : 's'}` : '', b = r ? `${r} second${r === 1 ? '' : 's'}` : ''; return a && b ? `${a} and ${b}` : a || b || '0 seconds'; };
const last = (r, k) => { const l = r[`${k}Tries`]; return l && l.length ? l[l.length - 1] : r[k]; };   // the newest result of a level that was played again
export const newest = (r) => { const o = { ...r }; for (const k of ['hunt', 'pipes', 'brains', 'chase', 'crisis', 'night']) if (last(r, k)) o[k] = last(r, k); return o; };
export function cards(r) { const out = {}, low = (o) => Math.min(...['air', 'heat', 'water'].map((k) => (o || {})[k] ?? 10));
  if (r.hunt) out.hunt = [r.hunt.named[0] !== 'bunk-heat' ? W.W213 : r.hunt.testedFirst ? W.W211 : W.W212];
  if (r.pipes) out.pipes = [r.pipes.j2 === 'A' ? (r.pipes.j5 === 'B' ? W.W215[1] : W.W215[0]) : W.W214];
  if (r.brains) { const b = r.brains, all = ['heat', 'power', 'pump'].every((k) => b[k] && b[k].card); out.brains = [!all ? W.W218 : b.heat.card === 'line' && b.heat.line >= 18 && b.power.card === 'tomorrow' && b.pump.card === 'pattern' ? fill(W.W216, { line: b.heat.line }) : W.W217]; }
  if (r.chase) { const c = (r.chase.case1 || {}).changed || []; out.chase = [c.length && c[0] !== 'data' ? W.W220 : W.W219]; }
  if (r.crisis && r.crisis.survived !== false) { const c = r.crisis, n = c.lost || 0; out.crisis = [fill({ trace: W.W221, common: W.W222, hand: W.W223 }[c.response] || W.W221, { time: timeWords(c.seconds), lowest: low(c.lowest) }), W.W224, ...(n ? [n === 1 ? W.W281[0] : fill(W.W281[1], { number: n })] : [])]; }
  if (r.night && r.night.complete !== false) { const n = r.night, k = n.lost || 0; out.night = [W.W225, W.W226[['tube', 'roof', 'pip'].indexOf(n.backup)] || W.W226[0], ...(k ? [k === 1 ? W.W282[0] : fill(W.W282[1], { number: k })] : [])]; }
  return out; }
export const finds = (r) => ({ sensor: !!(r.hunt && r.hunt.named.includes('bunk-heat')), data: !!(r.pipes && r.pipes.round1 !== false) || !!(r.chase && (r.chase.case1 || {}).found), brain: !!(r.brains && ['heat', 'power', 'pump'].some((k) => r.brains[k] && r.brains[k].runs > 0)) });
export const yes1 = (r) => (!r.hunt ? W.W230 : r.hunt.testedFirst ? W.W228 : W.W229);
export const yes2 = (r) => { const f = finds(r), k = ['sensor', 'data', 'brain'].filter((q) => f[q]); if (k.length === 3) return W.W235; if (!k.length) return W.W237; return W.W236[{ 'sensor,data': 0, 'sensor,brain': 1, 'data,brain': 2, sensor: 3, data: 4, brain: 5 }[k.join()]]; };
export const yes3 = (r, ready) => { const n = r.night || {}; return ready ? W.W244 : (n.marks || [])[0] === 'power.sensor' && !n.lost ? (n.brains >= 2 ? W.W242 : W.W244) : W.W243; };
