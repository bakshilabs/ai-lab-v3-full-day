// The child's decision runs down the teal tube (docs/redesign/engagement/BUILD-PLAN.md, MM-3). Every level calls this before it cuts to its result.
//   runTube({ scene, curve | path, cam, view, lift })   one bead of light along a pipe made by tubeLine() of machines.js, and a promise. curve is the pipe's own curve, in the same space as scene. 1 second for the first three decisions of a level, 0.5 seconds from the fourth
//   seen: true  keeps only the longest part of the pipe that the camera can see, so that the bead is in the picture for the whole second
//   runTubeDom(from, to)                                the same between two points of the page, where no tube is in the picture
// The music and the sounds sink for 0.4 seconds as it leaves (MU-b), so a level adds no breath of its own beside it
import { THREE } from './mats.js'; import { pulse, pulseDom } from '../../engage/wave.js'; import { heldBreath, unitFor } from './tune.js';
let runs = 0; const next = () => { runs++; window.__tube = { runs, sec: runs > 3 ? 0.5 : 1 }; heldBreath(); return window.__tube.sec; };
const shown = (all, cam) => { const v = new THREE.Vector3(); let best = [], now = []; for (const p of all) { v.set(...p).project(cam); if (v.z < 1 && Math.abs(v.x) < 1.04 && Math.abs(v.y) < 1.04) now.push(p); else now = []; if (now.length > best.length) best = now.slice(); } return best.length > 2 ? best : all; };
export async function runTube({ scene, curve, path, cam, view, lift = 0.1, back = false, seen = false }) { const sec = next(), all = path || Array.from({ length: 25 }, (_, i) => { const p = curve.getPointAt(back ? 1 - i / 24 : i / 24); return [p.x, p.y + lift, p.z]; });
  cam.updateMatrixWorld(); const pts = seen ? shown(all, cam) : all, mid = new THREE.Vector3(...pts[Math.floor(pts.length / 2)]); await pulse({ THREE, scene, path: pts, sec, unit: unitFor(cam, mid, view, { pulse: true }) }); }
export const runTubeDom = (from, to) => pulseDom({ from, to, sec: next() });
