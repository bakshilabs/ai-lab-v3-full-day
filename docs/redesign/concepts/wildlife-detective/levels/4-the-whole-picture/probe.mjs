// A building tool: prints the carpet's extent at each size and the height of the land at the points this level's cameras use.
import { weedCells, weedOutline, groundAt, waterAt, PLACES, CAMERAS, SAMPLES } from '../../reserve/layout.js';
for (const s of [1, 3, 5]) { const c = weedCells(s); const xs = c.map((p) => p[0]), zs = c.map((p) => p[1]);
  console.log('weed', s, 'cells', c.length, 'x', Math.min(...xs), Math.max(...xs), 'z', Math.min(...zs), Math.max(...zs), 'outline points', weedOutline(s).length); }
// the westmost cell of today's carpet in each band of z
const c5 = weedCells(5); for (let z = 6; z <= 36; z += 3) { const row = c5.filter((p) => p[1] >= z && p[1] < z + 3); if (row.length) console.log('z', z, 'x from', Math.min(...row.map((p) => p[0])), 'to', Math.max(...row.map((p) => p[0]))); }
const pts = { wood: [46, -30], hoot: [47.6, -34.5], reedsEye: [-12.6, 36.6], meadowEye: [-62.5, -30.5], deer1: [-58.5, -34.5], deer2: [-56, -36.5], pipeEye: [5, -19], pipe: [12.6, -21.4], jetty: [-13.5, 8.6], riffleEye: [2.5, -37] };
for (const [k, [x, z]] of Object.entries(pts)) console.log(k, x, z, 'ground', groundAt(x, z).toFixed(2), 'water', waterAt(x, z).toFixed(2));
for (const [k, p] of Object.entries(PLACES)) console.log('place', k, p.x.toFixed(1), p.z.toFixed(1));
for (const [k, p] of Object.entries({ ...CAMERAS, ...SAMPLES })) console.log(k, p.x.toFixed(1), p.z.toFixed(1));
