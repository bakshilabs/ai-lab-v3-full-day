// Level 6: the creative copy of the neighbourhood, kept as plain data under planners.dream.v1 (BRIEF.md, "Saving"). Nothing here draws, and nothing here reads or writes the record of the mission except to copy it.
//   { from: the record it was copied from, seen: the record the child was last asked about, said: { street }, n, things: [...] }
//   a thing: { id, kind, x, z, y }                               something that stands on a spot (kinds in FOR), with cool: true on a lamp of cool light
//            { id, kind: 'stringlights' | 'bunting', a, c }      a line between two tall things; a and c are their names ('home:wilf', 'lamp:3', 'thing:12')
//            { id, kind: 'paint', on, wall, door }               the colours of one home, the bus or the hut
//            { id, kind: 'lamplight', on, cool }                 the light of a lamp that stood in the street before
import { record, dream, saveDream, RECORDS, READY } from '../../yard/record.js';
export const LIMIT = 150, FIELDS = ['place', 'poles', 'year', 'doors', 'square'], copy = (v) => JSON.parse(JSON.stringify(v));
export const WALLS = { Cream: '#f6e7c4', 'Brick red': '#b8553f', 'Sky blue': '#8cc4ea', 'Leaf green': '#86bd62', Pink: '#f2a7bd', Lilac: '#b9a2e0', Peach: '#f7b48d', White: '#fbfaf5' };
export const DOORS = { Teal: '#128a86', Red: '#c8372e', Blue: '#2f6fb8', Green: '#2f7d46', Purple: '#7a4fae', Orange: '#dd6f1f' };
export const FOR = { plant: ['blossom', 'round', 'pine', 'flowerbed', 'hedge'], park: ['parkbench', 'swing', 'slide', 'pond', 'picnic', 'birdbath', 'goal'], street: ['lamp', 'planter', 'bikestand', 'postbox', 'birdbox', 'market', 'tap'], lights: ['stringlights', 'bunting', 'warm', 'cool'] };
export const TREES = ['blossom', 'round', 'pine'], SQUARE = ['bench', 'play', 'stall', 'garden', 'bikes'];
export const REACH = { blossom: 0.6, round: 0.6, pine: 0.6, flowerbed: 0.9, hedge: 0.95, parkbench: 0.95, swing: 1.15, slide: 1.3, pond: 1.15, picnic: 1.0, birdbath: 0.5, goal: 1.15, lamp: 0.35, planter: 0.5, bikestand: 0.6, postbox: 0.4, birdbox: 0.35, market: 1.2, tap: 0.45, bench: 1.25, play: 1.4, stall: 1.2, garden: 1.4, bikes: 1.4 };
export const plan = (r) => { const o = {}; for (const f of FIELDS) o[f] = copy(r[f] !== undefined ? r[f] : READY[f]); return o; }, same = (a, c) => JSON.stringify(a) === JSON.stringify(c);
export const fresh = (r) => ({ from: plan(r), seen: plan(r), said: {}, n: 0, things: [] });
export function load(test, rec) { const now = plan(test ? RECORDS[rec] || RECORDS.one : record()), D = test ? null : dream(); return D?.from && Array.isArray(D.things) && (D.things.length || same(D.seen || D.from, now)) ? { D, ask: !same(D.seen || D.from, now), now } : { D: fresh(now), ask: false, now }; }
export const keep = (D) => saveDream(D);
export const counted = (D) => D.things.filter((t) => t.kind !== 'paint' && t.kind !== 'lamplight').length;
// what leaves with a thing that is taken away: the lines that hang on it
export const without = (D, id) => D.things.filter((t) => t.id !== id && t.a !== `thing:${id}` && t.c !== `thing:${id}`);
// the first street with a tree, a seat and a lamp of the child's own: a street is one strip between two rows of homes, five metres deep, and the three stand within twelve metres of one another
export function cosy(D) { const of = (l) => D.things.filter((t) => l.includes(t.kind)), near = (a, c) => Math.abs(a.z - c.z) <= 3 && Math.abs(a.x - c.x) <= 12; return of([...TREES, 'bench']).some((t) => of(['parkbench', 'picnic', 'bench', 'garden']).some((q) => near(t, q) && of(['lamp']).some((l) => near(t, l) && near(q, l)))); }
