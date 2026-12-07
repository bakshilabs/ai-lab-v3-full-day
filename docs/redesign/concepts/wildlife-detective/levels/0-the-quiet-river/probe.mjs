// A small check of positions in the reserve's layout (plain data), used while composing the cameras of this level. It draws nothing.
import { waterAt, groundAt, WATERWAYS, PLACES, weedCells, U, V } from '../../reserve/layout.js';
const r = (v) => Math.round(v * 10) / 10;
console.log('brook way', JSON.stringify(WATERWAYS.brook.map ? WATERWAYS.brook.map((p) => (Array.isArray(p) ? p.map(r) : p)) : WATERWAYS.brook).slice(0, 600));
for (const k of ['brookLanding', 'anglersJetty', 'hide', 'kingfisherPool', 'oldBoatDock', 'fork']) console.log(k, r(PLACES[k].x), r(PLACES[k].z));
const w = weedCells(5); let minx = 1e9, maxx = -1e9, minz = 1e9, maxz = -1e9; for (const [x, z] of w) { minx = Math.min(minx, x); maxx = Math.max(maxx, x); minz = Math.min(minz, z); maxz = Math.max(maxz, z); }
console.log('weed cells', w.length, 'x', r(minx), r(maxx), 'z', r(minz), r(maxz));
// the weed by rows of z: the smallest x that has weed
const rows = {}; for (const [x, z] of w) { const k = Math.round(z / 3) * 3; rows[k] = Math.min(rows[k] ?? 1e9, x); } console.log('weed west edge by z', JSON.stringify(Object.fromEntries(Object.entries(rows).map(([k, v]) => [k, r(v)]))));
// a map of the pool in characters: ~ water, # weed, . land
const ws = new Set(w.map(([x, z]) => `${Math.round(x / 1.5)},${Math.round(z / 1.5)}`));
for (let z = 4; z <= 34; z += 1.5) { let line = `${String(z).padStart(5)} `; for (let x = -30; x <= 28; x += 1.5) line += ws.has(`${Math.round(x / 1.5)},${Math.round(z / 1.5)}`) ? '#' : waterAt(x, z) > 0 ? '~' : '.'; console.log(line); }
console.log('x from -30 by 1.5');
for (let x = -110; x <= -36; x += 8) { let best = null; for (let z = -6; z <= 14; z += 0.2) { const d = waterAt(x, z); if (d > 0 && (!best || d > best[1])) best = [z, d]; } console.log('brook at x', x, 'z', best && r(best[0]), 'depth', best && r(best[1]), 'bank ground', r(groundAt(x, best ? best[0] - 5 : 0))); }
