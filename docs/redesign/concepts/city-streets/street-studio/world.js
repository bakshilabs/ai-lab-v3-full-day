// world.js: the creative world of the Street Studio as plain data (../game/PART-2-PLAN.md, sections 8.3 and 8.6). It draws nothing.
//   { v: 1, street: [six kinds, north to south], crossing, shelter, colour: 0 to 2, things: [{ kind, side, spot }], bunting: [four times true or false] }
//   fromMission()   the world made from the mission's record: the first world, and the one after "Start again"
//   clean(w)        a world that is certain to be whole: anything that is missing or cannot be is replaced
//   settleThings(w, before)   takes away the things whose pavement has gone or that stand where the crossing or the shelter is now; before is the street as it was
import { STOCK, KINDS } from '../redesign-the-street/model.js';
export const KEY = 'citystreets.creative.v1', MISSION = 'citystreets.v1';
export const THINGS = ['bench', 'tub', 'lamp', 'tree', 'stand'], SPOTS = [0, 1, 2, 3, 4, 5, 6, 7], BASE = ['walking', 'trees', 'cars', 'bus', 'bikes', 'walking'];
// places along the street, measured from its west end (X0). The crossings are those of Redesign the Street. The first shelter stands one unit west of the plan's 7, because the
// pavement's own lamp at 9 would go through its roof; the plan allows a move of up to 1.5
export const CROSS_AT = [2.3, 19.5, 31.5], SHELTER_AT = [6, 13, 25], BUNTING_AT = [6, 14, 22, 30], spotAt = (k) => 3 + 4 * k;
const pick = (v, n, or) => (Number.isInteger(v) && v >= 0 && v < n ? v : or);
export const whole = (s) => Array.isArray(s) && s.length === 6 && s.every((k) => KINDS.includes(k)) && KINDS.every((k) => s.filter((q) => q === k).length <= STOCK[k]);
export function clean(w = {}) { const o = w && typeof w === 'object' ? w : {}, seen = new Set(), street = whole(o.street) ? [...o.street] : [...BASE];
  const things = (Array.isArray(o.things) ? o.things : []).filter((t) => { if (!t || !THINGS.includes(t.kind) || !['north', 'south'].includes(t.side) || !SPOTS.includes(t.spot)) return false; const k = t.side + t.spot; if (seen.has(k)) return false; seen.add(k); return true; }).map((t) => ({ kind: t.kind, side: t.side, spot: t.spot }));
  const out = { v: 1, street, crossing: pick(o.crossing, 3, 0), shelter: pick(o.shelter, 3, 1), colour: pick(o.colour, 3, 0), things, bunting: [0, 1, 2, 3].map((k) => !!(Array.isArray(o.bunting) && o.bunting[k])) }; settleThings(out, street); return out; }
export function fromMission() { let m = {}; try { m = JSON.parse(localStorage.getItem(MISSION)) || {}; } catch (e) { /* no record: the plan's own street */ } const more = m.streetMore || {};
  return clean({ street: m.street, crossing: more.crossing, shelter: more.shelter, colour: more.colour }); }
// which space each side's pavement is in. With one pavement, it is the north one in the three northern spaces
export function sides(street) { const p = street.map((k, i) => (k === 'walking' ? i : -1)).filter((i) => i >= 0); return p.length === 2 ? { north: p[0], south: p[1] } : p.length === 1 ? (p[0] < 3 ? { north: p[0] } : { south: p[0] }) : {}; }
// the pavement that the bus shelter stands on, as buildStrip() chooses it, or -1
export function stopSpace(street) { const b = street.indexOf('bus'); return b < 0 ? -1 : street[b - 1] === 'walking' ? b - 1 : street[b + 1] === 'walking' ? b + 1 : -1; }
// whether a spot is out of the way of the crossing and of the shelter. The shelter is 5.6 long, so a spot keeps 3.5 from its middle (a bench would otherwise touch it)
export const clearSpot = (w, i, k) => Math.abs(spotAt(k) - CROSS_AT[w.crossing]) > 2.5 && !(stopSpace(w.street) === i && Math.abs(spotAt(k) - SHELTER_AT[w.shelter]) < 3.5);
export function freeSpots(w) { const s = sides(w.street), out = []; for (const side of ['north', 'south']) if (s[side] !== undefined) for (const k of SPOTS) if (clearSpot(w, s[side], k) && !w.things.some((t) => t.side === side && t.spot === k)) out.push({ side, spot: k }); return out; }
export function settleThings(w, before) { const a = sides(before), b = sides(w.street), at = (i) => Object.keys(b).find((k) => b[k] === i);
  w.things = w.things.map((t) => { const i = a[t.side], side = i === undefined ? undefined : at(i); return side ? { ...t, side } : null; }).filter((t) => t && clearSpot(w, b[t.side], t.spot)); return w; }
