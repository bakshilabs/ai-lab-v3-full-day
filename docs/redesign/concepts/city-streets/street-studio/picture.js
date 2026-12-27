// picture.js: worldPicture(world) draws a studio street from straight above, as a canvas of 480 by 300, for the question after a replay (../game/PART-2-PLAN.md, section 8.7).
// North is at the top and the clock tower is to the right. The question shows the picture in a 16 by 9 frame, which cuts 15 from the top and the bottom, so the street keeps clear of those edges.
//   worldPicture(world)      a saved world (citystreets.creative.v1)
//   worldPicture()           the world that the mission's record would make now
import { clean, fromMission, sides, stopSpace, CROSS_AT, SHELTER_AT, BUNTING_AT, spotAt } from './world.js';
const FILL = { cars: '#555a67', parking: '#6a6f7c', bus: '#c9533b', bikes: '#1fa58f', walking: '#f2e0ba', trees: '#6cbf52' }, PAINT = { cars: 'CARS', bus: 'BUS', bikes: 'BIKES', parking: 'P' }, ROOFS = ['#3f78b5', '#ffb52e', '#e0503a'];
const DOT = { bench: '#8a5a34', tub: '#e0503a', lamp: '#fff3c8', tree: '#2f7d3a', stand: '#22304d' };
export function worldPicture(world) { const w = world ? clean(world) : fromMission(), c = document.createElement('canvas'); c.width = 480; c.height = 300; const q = c.getContext('2d'), H = 38, top = 36, X = (u) => 12 + u * 456 / 36, y = (i) => top + i * H, box = (hex, a, b, d, h) => { q.fillStyle = hex; q.fillRect(a, b, d, h); };
  box('#e9d3b4', 0, 0, 480, 300); for (let k = 0; k < 12; k++) for (const b of [15, 268]) box(['#e0503a', '#3f78b5', '#2e9b5a', '#e9ad1c'][k % 4], k * 40, b, 38, 17);      // the awnings of the two rows of shops
  w.street.forEach((kind, i) => { box(FILL[kind], 0, y(i), 480, H - 1); if (kind === 'cars' || kind === 'parking') for (let k = 0; k < 16; k++) for (const s of [1, H - 4]) box('#f4f1e6', k * 32, y(i) + s, 16, 2); if (kind === 'trees') for (let k = 0; k < 6; k++) { q.fillStyle = k % 3 === 1 ? '#e9a23a' : '#3f9438'; q.beginPath(); q.arc(X([6.5, 11, 15.5, 23.5, 27.5, 34.5][k]), y(i) + 19, 14, 0, 7); q.fill(); }
    if (PAINT[kind]) { q.fillStyle = '#ffffff'; q.font = '900 22px Arial, sans-serif'; q.textAlign = 'center'; q.textBaseline = 'middle'; for (const u of [10, 26]) q.fillText(PAINT[kind], X(u), y(i) + 20); } });
  w.street.forEach((kind, i) => { if (kind !== 'walking') for (const s of [5, 22]) box('#fffdf4', X(CROSS_AT[w.crossing]) - 15, y(i) + s, 30, 11); });
  const st = stopSpace(w.street); if (st >= 0) { box('#22304d', X(SHELTER_AT[w.shelter]) - 37, y(st) + 8, 74, 22); box(ROOFS[w.colour], X(SHELTER_AT[w.shelter]) - 34, y(st) + 11, 68, 16); }
  const at = sides(w.street); for (const t of w.things) { q.beginPath(); q.arc(X(spotAt(t.spot)), y(at[t.side]) + (at[t.side] < 3 ? 27 : 11), 7, 0, 7); q.fillStyle = DOT[t.kind]; q.fill(); q.lineWidth = 2; q.strokeStyle = '#22304d'; q.stroke(); }
  w.bunting.forEach((on, k) => { if (!on) return; for (let n = 0; n < 15; n++) box(n % 2 ? '#ffffff' : ROOFS[w.colour], X(BUNTING_AT[k]) - 3, top + 2 + n * 15, 6, 11); }); return c; }
