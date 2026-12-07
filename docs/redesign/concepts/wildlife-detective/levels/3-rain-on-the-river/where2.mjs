// A building tool: shore points of Kingfisher Pool where the carpet of weed comes within a few units of the bank.
import { waterAt, weedCells, PLACES } from '../../reserve/layout.js';
const r = (v) => Math.round(v * 10) / 10;
const cells = weedCells(5);
const near = (x, z) => { let best = 1e9; for (const [a, b] of cells) best = Math.min(best, Math.hypot(a - x, b - z)); return best; };
const seen = [];
for (let z = 4; z <= 36; z += 1.5) for (let x = -24; x <= 26; x += 1.5) { const w = waterAt(x, z); if (w < -1.2 && w > -2.2) { const d = near(x, z); if (d < 4.5) seen.push([r(x), r(z), r(d)]); } }
console.log(JSON.stringify(seen));
for (const k of ['anglersJetty', 'hide', 'oldBoatDock', 'kingfisherPool', 'lookoutOak', 'reedbeds']) console.log(k, r(PLACES[k].x), r(PLACES[k].z));
