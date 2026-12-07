// A building tool: prints, from the reserve's plain data, where the land is round each sampling point and Buoy 3, so that the bank views can be placed.
import { waterAt, groundAt, SAMPLES, BUOYS, weedCells } from '../../reserve/layout.js';
const r = (v) => Math.round(v * 10) / 10;
const weed = new Set(weedCells(5).map(([x, z]) => `${Math.round(x / 1.5)},${Math.round(z / 1.5)}`));
const isWeed = (x, z) => weed.has(`${Math.round(x / 1.5)},${Math.round(z / 1.5)}`);
for (const [id, p] of [...Object.entries(SAMPLES), ['B3', BUOYS.B3]]) {
  console.log(id, p.name, 'at', r(p.x), r(p.z), 'water depth', r(waterAt(p.x, p.z)), 'weed', isWeed(p.x, p.z));
  // the nearest land in eight directions, and a point 3 units further in from the edge
  for (let a = 0; a < 8; a++) { const dx = Math.cos(a * Math.PI / 4), dz = Math.sin(a * Math.PI / 4); let d = 0; while (d < 60 && waterAt(p.x + dx * d, p.z + dz * d) > 0) d += 0.25;
    const ex = p.x + dx * d, ez = p.z + dz * d, cx = p.x + dx * (d + 3), cz = p.z + dz * (d + 3);
    console.log('  dir', ['E', 'SE', 'S', 'SW', 'W', 'NW', 'N', 'NE'][a], 'edge at', r(d), '->', r(ex), r(ez), 'camera', r(cx), r(cz), 'ground', r(groundAt(cx, cz))); }
}
// the weed round S4 and B3, as characters: # weed, ~ water, . land
for (const [cx, cz] of [[-8.4, 15.6], [8.4, 18.6]]) { console.log('round', cx, cz); for (let z = cz - 9; z <= cz + 9; z += 1.5) { let line = ''; for (let x = cx - 15; x <= cx + 15; x += 1.5) line += Math.abs(x - cx) < 0.8 && Math.abs(z - cz) < 0.8 ? 'X' : isWeed(x, z) ? '#' : waterAt(x, z) > 0 ? '~' : '.'; console.log(String(r(z)).padStart(6), line); } }
