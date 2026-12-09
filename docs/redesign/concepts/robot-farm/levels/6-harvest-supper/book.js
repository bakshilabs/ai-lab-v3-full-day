// The picture book and the first day beside the last, made from the record every time (BRIEF.md steps 2 and 3).
// Nothing here draws; it gives the pages, the examples on them and the sentences, and paint.js draws them.
// Every number in a sentence comes from the same object that the small pictures are drawn from, so the two can never disagree.
import { DATA, weedPlant } from '../../farm/brain.js';
import { WEED_PATCH } from '../../farm/layout.js';

const TOM = Object.fromEntries([...DATA.table.crate, ...DATA.table.midnight, ...DATA.table.belt, ...DATA.table.belt2].map((t) => [t.id, t]));
const APL = Object.fromEntries([...DATA.harvest.photos, ...DATA.harvest.row].map((t) => [t.id, t]));
const n = (k, one, many) => `${k} ${k === 1 ? one : many}`;
const list = (xs) => (xs.length <= 1 ? xs.join('') : `${xs.slice(0, -1).join(', ')} and ${xs[xs.length - 1]}`);
// the order in which the labels are shown on a page
const ORDER = ['Ripe', 'Not ripe yet', 'Rotten', 'Keep', 'Pull', 'Not sick', 'Sick'];
const groups = (items) => { const g = new Map(); for (const it of items) { if (!g.has(it.label)) g.set(it.label, []); g.get(it.label).push(it); }
  return [...g.entries()].sort((a, b) => ORDER.indexOf(a[0]) - ORDER.indexOf(b[0])).map(([label, items]) => ({ label, items })); };

// Weed Hunt's tags: rows 1 and 2 are the tagging rows, columns 0 to 8 run from the west, and column 9 of row 3 is Mina's pumpkin
export function weedOf(tag) { if (tag.col >= 9) return { ...weedPlant('pumpkin', 'sun', 'pumpkin'), zone: 'sun' };
  const zone = WEED_PATCH.zones[tag.col] || 'sun', zi = Math.floor(tag.col / 3), j = tag.col % 3, kind = DATA.weeds.tagRows[zi][tag.row === 1 ? j : 3 + j];
  return weedPlant(kind, zone, `${kind}-${tag.row}-${tag.col}`); }
// Fern's leaves: what each plant of Crop Doctor looks like, in the words of that brief
const LEAF_WORDS = { A: 'the leaf with blight rings', B: 'the healthy leaf', C: 'the muddy leaf', D: 'the old pale leaf', E: 'the leaf with blight underneath', F: 'the thirsty curled leaf' };
// Drip's clues, named as in Water Predictor
export const CLUES = [{ id: 'weather', name: 'The weather' }, { id: 'probe', name: 'The soil probe' }, { id: 'colour', name: "The colour of the bed's frame" }];

// ---- the four double pages ------------------------------------------------------------------------------------------------------------
// played says which levels the child played (debrief-record.js). A level not played gives a dashed half with "You did not play {name} this time."
// in place of its examples, and its line leaves it out. Without played, every level counts as played (the brief's first build).
const ALL = { table: true, weeds: true, doctor: true, water: true, harvest: true };
export function pages(rec, played = ALL) { const P = { ...ALL, ...played };
  const out = pagesOf(rec);
  const gap = (f) => ({ empty: notPlayedOf(f) });
  const pip = out[0]; if (!P.table && !P.harvest) { pip.left = gap('table'); pip.right = gap('harvest'); pip.line = ''; }
  else if (!P.table) { pip.left = gap('table'); const k = pip.right.groups.reduce((a, g) => a + g.items.length, 0); pip.line = `You gave Pip ${n(k, 'photograph', 'photographs')} of apples.`; }
  else if (!P.harvest) { pip.right = gap('harvest'); const k = pip.left.groups.reduce((a, g) => a + g.items.length, 0); pip.line = `You gave Pip ${n(k, 'example', 'examples')} of tomatoes.`; }
  for (const [i, f] of [[1, 'weeds'], [2, 'doctor'], [3, 'water']]) if (!P[f]) { out[i].left = gap(f); out[i].right = null; out[i].line = ''; out[i].empty = true; }
  return out; }
export const LEVEL_NAME = { table: 'Training Table', weeds: 'Weed Hunt', doctor: 'Crop Doctor', water: 'Water Predictor', harvest: 'New Season Harvest' };
const notPlayedOf = (f) => `You did not play ${LEVEL_NAME[f]} this time.`;
function pagesOf(rec) {
  const book = (rec.table.book || []).filter((e) => TOM[e.id]).map((e) => ({ thing: TOM[e.id], label: e.label, cond: {} }));
  const photos = (rec.harvest.photos || []).filter((p) => APL[p.apple]).map((p) => ({ thing: APL[p.apple], label: p.label, cond: {} }));
  const tags = (rec.weeds.tags || []).map((t) => { const th = weedOf(t); return { thing: th, label: t.label, cond: { mud: th.zone === 'mud', shade: th.zone === 'shade' } }; });
  const start = DATA.doctor.start.map((l) => ({ thing: l, label: l.label, cond: {} }));
  const added = (rec.doctor.added || []).filter((L) => DATA.doctor.plants[L]).map((L) => { const p = DATA.doctor.plants[L]; return { thing: { ...p, id: `plant-${L}` }, label: p.truth, cond: { mud: !!p.mud }, words: LEAF_WORDS[L] }; });
  const uses = rec.water.uses || {}, hung = CLUES.filter((c) => uses[c.id]).map((c) => ({ clue: c.id, label: c.name }));
  const keep = tags.filter((t) => t.label === 'Keep').length, pull = tags.length - keep;
  return [
    { robot: 'pip', name: 'Pip', left: { groups: groups(book) }, right: { groups: groups(photos), big: true },
      line: photos.length ? `You gave Pip ${n(book.length, 'example', 'examples')} of tomatoes and ${n(photos.length, 'photograph', 'photographs')} of apples.` : `You gave Pip ${n(book.length, 'example', 'examples')} of tomatoes.` },
    { robot: 'digby', name: 'Digby', left: { groups: groups(tags.filter((t) => t.label === 'Keep')) }, right: { groups: groups(tags.filter((t) => t.label !== 'Keep')) },
      line: `You gave Digby ${n(tags.length, 'example', 'examples')}: ${n(keep, 'plant', 'plants')} to keep and ${pull} to pull.` },
    { robot: 'fern', name: 'Fern', left: { title: '', groups: groups(start) }, right: { title: '', groups: added.length ? [{ label: '', items: added }] : [], big: true },
      line: added.length ? `You gave Fern ${n(added.length, 'new leaf', 'new leaves')}: ${list(added.map((a) => a.words))}.` : 'You gave Fern no new leaves.' },
    { robot: 'drip', name: 'Drip', left: { title: '', clues: CLUES.map((c) => ({ clue: c.id, label: c.name, hung: !!uses[c.id] })) }, right: null,
      line: hung.length ? `You hung ${list(hung.map((h) => h.label[0].toLowerCase() + h.label.slice(1)))} on Drip.` : 'You hung nothing on Drip.' },
  ];
}

// ---- the first day beside the last ----------------------------------------------------------------------------------------------------
// each pair: what the first result and the last result were, out of how many, and the one sentence made from them
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
function scoreLine(robot, verb, first, last, outOf, things, right) {
  if (first === last && first === outOf) return `${robot} ${verb} ${first} of ${outOf}${things} right the first time.`;
  const r = right ? ' right' : '';
  if (first === last) return `${robot} ${verb} ${first} of ${outOf}${things}${r} the first time, and the same at the end.`;
  return `${robot} ${verb} ${first} of ${outOf}${things}${r} the first time, and ${last} of ${outOf} at the end.`; }
export function firstLast(rec, played = ALL) { const P = { ...ALL, ...played };
  const FIELD = { table: 'table', weeds: 'weeds', doctor: 'doctor', harvest: 'harvest' };
  return firstLastOf(rec).map((row) => (P[FIELD[row.id]] ? row : { id: row.id, robot: row.robot, empty: true, line: notPlayedOf(FIELD[row.id]) })); }

// ---- the important trade-off (docs/redesign/DEBRIEF-AND-QUIZ.md, game 4): two cards from Crop Doctor, with "but" between them ----------------
// Each sentence is the plan's placeholder, word for word, with the numbers from the record. When the first result and the last are the same,
// the second card says so plainly. Crop Doctor not played gives one dashed card.
export function tradeoff(rec, played = ALL) { if (!{ ...ALL, ...played }.doctor) return [{ empty: true, text: notPlayedOf('doctor') }];
  const f = rec.doctor.first, l = rec.doctor.last;
  // the writer's words (game/WORDS-WRITTEN.md, section 2, 9 Dec 2026), word for word; "dose" is Crop Doctor's own word ("take a dose back")
  const wasted = (k) => (k === 0 ? 'no doses were wasted' : k === 1 ? '1 dose was wasted' : `${k} doses were wasted`);
  const spread = (k) => (k === 0 ? 'it spread to no plants' : k === 1 ? 'it spread to 1 plant' : `it spread to ${k} plants`);
  const end = f.spread === l.spread && f.wasted === l.wasted ? 'At the end, it was the same.' : `At the end, ${spread(l.spread)} and ${wasted(l.wasted)}.`;
  return [{ id: 'wasted', n: f.wasted, text: `Treating every plant can waste treatment. The first time, ${wasted(f.wasted)}.` },
    { id: 'spread', n: f.spread, text: `Treating too few plants can let the illness spread. The first time, ${spread(f.spread)}. ${end}` }]; }
function firstLastOf(rec) {
  const t = rec.table, w = rec.weeds, d = rec.doctor, h = rec.harvest;
  const spreadWords = (k) => (k === 0 ? 'to none' : `to ${n(k, 'other plant', 'other plants')}`);
  const doc = same(d.first.spread, d.last.spread) ? (d.first.spread === 0 ? 'Blight spread to no other plants the first time.' : `Blight spread ${spreadWords(d.first.spread)} the first time, and the same at the end.`)
    : `Blight spread ${spreadWords(d.first.spread)} the first time, and ${spreadWords(d.last.spread)} at the end.`;
  return [
    { id: 'table', robot: 'pip', first: { kind: 'table', n: t.first.right, outOf: 12 }, last: { kind: 'table', n: t.last.right, outOf: 12 }, line: scoreLine('Pip', 'sorted', t.first.right, t.last.right, 12, ' tomatoes', false) },
    { id: 'weeds', robot: 'digby', first: { kind: 'weeds', n: w.first.right, outOf: 18, crops: w.first.cropsPulled }, last: { kind: 'weeds', n: w.last.right, outOf: 18, crops: w.last.cropsPulled }, line: scoreLine('Digby', 'got', w.first.right, w.last.right, 18, '', true) },
    { id: 'doctor', robot: 'fern', first: { kind: 'doctor', n: d.first.spread, outOf: 6 }, last: { kind: 'doctor', n: d.last.spread, outOf: 6 }, line: doc },
    { id: 'harvest', robot: 'pip', first: { kind: 'harvest', n: h.first.right, outOf: 12 }, last: { kind: 'harvest', n: h.last.right, outOf: 12 }, line: scoreLine('Pip', 'got', h.first.right, h.last.right, 12, ' apples', true) },
  ];
}
// the numbers a sentence states, in order (for the play script's check that the words and the pictures agree)
export const numbersIn = (s) => (s.match(/\d+/g) || []).map(Number);
