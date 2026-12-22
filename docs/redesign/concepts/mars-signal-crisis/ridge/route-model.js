// Relay Repair: which way every message goes after the gust, what it looks like when it arrives, and where beads wait. Plain code, no drawing.
// A board is { dishes: [['house', 'crater'], ...], canyonOff, craterOut, mast: 'damaged' | 'bent' | 'mended', lever: 'order' | 'collared' }.
//   way(board, place)      the places from there to the Signal House, or null when nothing arrives;   changed(board, way)
//   test(board, shapes)    { place: { way, shapes: the three that arrived, or null, changed } } for the six places with people
//   evening(board)         { places, waiting: { at, streams, carries, who: [the places whose beads wait], heatingWaits } | null, whole, waited, missed: [], changed: [], mark }
//   repair()               Rafi's repair: send() gives what a pattern through the mast does (changed the first time, whole from then on);  through(board, shapes)
import { BEAMS, PEOPLE, SEES, SHAPE_NAMES, PLACES, same } from './layout.js';
export const DOWN = [['house', 'crater'], ['north', 'crater'], ['crater', 'canyon']], DISHES = 3, CARRIES = { built: 4, dish: 2 };
export const nextShape = (s) => SHAPE_NAMES[(SHAPE_NAMES.indexOf(s) + 1) % SHAPE_NAMES.length];
export const alter = (shapes) => [shapes[0], nextShape(shapes[1]), shapes[2]];
export const canJoin = (a, b) => SEES.some((p) => same(p, a, b));
const passes = (B, id) => !(id === 'canyon' && B.canyonOff) && !(id === 'crater' && B.craterOut);
const built = (B) => BEAMS.filter(([a, b]) => !DOWN.some((d) => same(d, a, b)) && passes(B, a) && passes(B, b)).map(([a, b]) => ({ a, b, kind: 'built' }));
const dishes = (B) => (B.dishes || []).filter(([a, b]) => passes(B, a) && passes(B, b)).map(([a, b]) => ({ a, b, kind: 'dish' }));
const other = (l, id) => (l.a === id ? l.b : l.b === id ? l.a : null);
// the way with the fewest beams from one place to the Signal House, not coming back through `not`; between two that are as short, a built beam goes first
function shortest(links, from, not = null) { if (from === 'house') return ['house']; const seen = new Set([from, not]), q = [[from]]; while (q.length) { const p = q.shift(), id = p[p.length - 1]; for (const l of links) { const n = other(l, id); if (!n || seen.has(n)) continue; const w = [...p, n]; if (n === 'house') return w; seen.add(n); q.push(w); } } return null; }
export function way(B, place) { const bu = built(B), di = dishes(B), links = [...bu, ...di], first = (set) => set.map((l) => other(l, place)).filter(Boolean).map((n) => shortest(links, n, place)).filter(Boolean).sort((a, b) => a.length - b.length)[0];
  const w = first(bu) || first(di); return w ? [place, ...w] : null; }   // its own built beam first, and a field dish only when no built beam leads on from the mast at its other end
export const changes = (B, w) => !!w && w.includes('canyon') && (B.mast || 'damaged') !== 'mended';
export function test(B, shapes) { return Object.fromEntries(PEOPLE.map((id) => { const w = way(B, id), c = changes(B, w); return [id, { way: w, changed: c, shapes: w ? (c ? alter(shapes) : [...shapes]) : null }]; })); }
export function evening(B) { const places = {}, load = {}; for (const id of PEOPLE) { const w = way(B, id); places[id] = { way: w, changed: changes(B, w), waits: false }; if (w) for (let i = 0; i + 1 < w.length; i++) { const k = `${w[i]}>${w[i + 1]}`; (load[k] ||= []).push(id); } }
  let waiting = null; for (const [k, who] of Object.entries(load)) { const [a, b] = k.split('>'), dish = (B.dishes || []).some((d) => same(d, a, b)) && !built(B).some((l) => same([l.a, l.b], a, b)), carries = dish ? CARRIES.dish : (same(['house', 'north'], a, b) ? CARRIES.built : Infinity);
    if (who.length > carries && !waiting) { const heat = who.includes('base'), first = B.lever === 'collared' && heat; waiting = { at: a, to: b, streams: who.length, carries, who: first ? who.filter((q) => q !== 'base') : [...who], heatingWaits: heat && !first }; for (const q of who) places[q].waits = true; } }
  const missed = PEOPLE.filter((q) => !places[q].way), changed = PEOPLE.filter((q) => places[q].changed), whole = !missed.length && !changed.length; return { places, waiting, whole, waited: !!waiting, missed, changed, mark: changed.length ? 'cross' : missed.length || waiting ? 'dash' : 'tick' }; }
export function repair() { const R = { tests: 0, mast: 'bent', send(shapes) { R.tests++; const out = R.mast === 'mended' ? [...shapes] : alter(shapes); if (R.mast === 'bent') R.mast = 'mended'; return { in: [...shapes], out, whole: out.join() === shapes.join() }; } }; return R; }
export const listed = (ids) => ids.map((q) => PLACES[q].name);
