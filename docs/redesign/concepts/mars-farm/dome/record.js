// Mars Farm: the game's record on the device (DIRECTION.md section 8, key 'marsfarm.v1'). No name is ever asked or kept. Every read and write is wrapped, and the game works when the device keeps nothing.
//   record()              the whole record, {} when there is none
//   save('tuner', {…})    joins fields into one part. `first` is written once and never replaced
//   ready('tuner')        the part as the child left it, or the ready-made value of its brief when it is missing or broken
//   colour()              the child's colour as { name, hex }; ?colour= wins, for pictures
import { COLOURS } from './layout.js';
import { bestCare } from './grow-model.js';
import { runCard, runBeads, runTrial, runStorm } from './dibber-brain.js';
export const KEY = 'marsfarm.v1', KEYS = { record: KEY, game: 'marsfarm.game.v1', discovery: 'marsfarm.discovery.v1', studio: 'marsfarm.studio.v1' };
export const FIELDS = ['band', 'tuner', 'tomato', 'spotter', 'remix', 'trial', 'storm', 'debrief'];
const four = ({ W, L, H, F }) => ({ W, L, H, F });
const tomatoRun = () => { const r = runCard('N9'); return { card: 'N9', start: four(r.start), path: r.path.map((t) => t.key + (t.by > 0 ? '+' : '-')), scores: r.scores, end: { size: r.end.size, count: r.end.count, good: r.end.good, health: r.end.health, tankLeft: r.end.tankLeft, plates: r.end.plates } }; };
const READY = { band: () => ({ colour: 'teal', planted: 4 }), tuner: () => ({ tomato: { tests: [], kept: four(bestCare('tomato')), byKofi: false }, lettuce: { tests: [], kept: four(bestCare('lettuce')), byKofi: false }, first: { health: 8 }, last: { health: 8 }, tries: 1 }),
  tomato: () => { const r = tomatoRun(), s = { score: r.end.size, plates: r.end.plates }; return { runs: [r], byHand: 3, tested: { giant: true, own: true }, sent: 'own', first: s, last: s, tries: 1 }; }, spotter: () => { const t = { tags: [{ on: 'bin', kind: 'small' }, { on: 'tank', kind: 'small' }, { on: 'bottle', kind: 'small' }], big: true }; return { case: 'N9', opened: [], looked: [], potted: [], tags: t.tags, wrong: 0, big: true, first: t, last: t, tries: 1 }; },
  remix: () => { const beads = [2, 2, 3, 1], r = runBeads(beads), k = { beads, marks: r.marks }; return { runs: [{ beads, end: r.end, marks: r.marks }], looked: [], kept: k, first: k, last: k, month: 1, tries: 1 }; },
  trial: () => { const r = runTrial([2, 2, 3, 1], { card: 'N14' }), end = { ...r.end }; return { beads: [2, 2, 3, 1], card: 'N14', shortage: 'pump', noticedAt: 14, valveClosedAt: null, cardSwappedAt: 14, floatShut: false, end, judged: true, marks: r.marks, compared: false, nextSeason: false, pointed: null, first: { end, judged: true }, last: { end, judged: true }, tries: 1 }; },
  storm: () => { const hooks = ['N15', 'N6', 'N14', 'N16'], r = runStorm(hooks), q = { hooks, marks: r.marks }; return { asked: ['pilar', 'yusuf', 'leila', 'emeka'], tries: [{ hooks, end: r.end, marks: r.marks }], first: q, last: q }; }, debrief: () => ({}) };
const read = () => { try { const r = JSON.parse(localStorage.getItem(KEY) || '{}'); return r && typeof r === 'object' && !Array.isArray(r) ? r : {}; } catch (e) { return {}; } };
export const record = read;
export function save(part, value) { const r = read(), old = r[part] && typeof r[part] === 'object' ? r[part] : {}; r[part] = { ...old, ...value }; if (old.first !== undefined) r[part].first = old.first; try { localStorage.setItem(KEY, JSON.stringify(r)); } catch (e) { /* nothing is kept */ } return r[part]; }
export const ready = (part) => { const base = READY[part] ? READY[part]() : {}, v = read()[part]; return v && typeof v === 'object' ? { ...base, ...v } : base; };
export const played = (part) => !!read()[part];
export function colour() { let c = null; try { c = new URLSearchParams(location.search).get('colour'); } catch (e) { /* Node */ } const name = COLOURS[c] ? c : COLOURS[ready('band').colour] ? ready('band').colour : 'teal'; return { name, hex: COLOURS[name] }; }
