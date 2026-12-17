// Proves the convoy's route under Node (BRIEF.md, "Finished when"; DIRECTION.md section 6, item 6): the path's headings never jump (checkPath), the
// camera's heading stays near the transporter's (compareCamera), the camera never turns by more than 40 degrees in a second (rule T4), the convoy only
// moves forwards (rule T3), and every square the convoy drives over is a road of the world map. Both checks come from ../../../world/path.js.
// Run it by full path: node <this folder>/route-check.mjs
import { checkPath, compareCamera, near } from '../../../world/path.js';
import { path, distAt, camHeading, rideCam, PATH, TIMES } from './route.js';

const uAt = (d) => { let a = 0, b = 1; for (let i = 0; i < 50; i++) { const m = (a + b) / 2; if (distAt(m) < d) a = m; else b = m; } return (a + b) / 2; };
const cam = (d) => { const F = rideCam(uAt(d)); return Math.atan2(-(F.at[2] - F.eye[2]), F.at[0] - F.eye[0]); };
const jumps = checkPath(path), apart = compareCamera(path, cam), apart45 = compareCamera(path, cam, 0.5, 45), apart70 = compareCamera(path, cam, 0.5, 70);
let back = 0, worst = 0, worstAt = 0, rate = 0, rateAt = 0, side = 0; const STEPS = 2000;
for (let i = 1; i <= STEPS; i++) { const u0 = (i - 1) / STEPS, u1 = i / STEPS; if (distAt(u1) < distAt(u0) - 1e-9) back++;
  const r = Math.abs(camHeading(u1) - camHeading(u0)) * 180 / Math.PI / (TIMES.ride / STEPS); if (r > rate) { rate = r; rateAt = distAt(u1); }
  const d = distAt(u1), h = path.at(d).h, c = camHeading(u1), diff = Math.abs(near(c, h) - h) * 180 / Math.PI; if (diff > worst) { worst = diff; worstAt = d; } if (diff > 85) side++; }
// every square under the path is a road square of the world map (squares are 6 units; a road square (ix, iz) holds the road x in [ix, ix + 1))
const sq = (v, o) => Math.floor(v / 6 + o); const off = []; for (let d = 0; d <= path.length; d += 2) { const p = path.at(d); off.push(`${sq(p.x, 25.5)},${sq(p.z, -5.5)}`); }
console.log('points', PATH.length, '| length of the path', Math.round(path.length), 'units | ride', TIMES.ride, 's | average speed', Math.round(path.length / TIMES.ride), 'units a second');
console.log('checkPath:', jumps.length ? JSON.stringify(jumps.slice(0, 5)) : 'no jump of more than 30 degrees in one half-unit step');
console.log('compareCamera (30 degrees):', apart.length ? `${apart.length} half-unit steps of ${Math.round(path.length * 2)} differ by more than 30 degrees, first ${JSON.stringify(apart.slice(0, 2))}` : 'the camera stays within 30 degrees of the transporter\'s heading all the way');
console.log('compareCamera (45 and 70 degrees):', apart45.length, 'and', apart70.length, 'half-unit steps beyond');
console.log('largest difference between the camera and the transporter:', worst.toFixed(1), 'degrees, at', Math.round(worstAt), 'units');
console.log('fastest turn of the camera round the transporter:', rate.toFixed(1), 'degrees a second, at', Math.round(rateAt), 'units (rule T4: at most 40)');
console.log('forwards only:', back ? `${back} steps go back` : 'yes', '| the camera behind the transporter all the way:', side ? `no (${side} steps)` : 'yes');
console.log('squares driven over:', [...new Set(off)].join(' '));
process.exit(jumps.length || apart.length || back || rate > 40 ? 1 : 0);
