// The look sample of the shared town. It shows how a level uses the module: ask districtLook for the light, make a scene with the kit,
// put the look on it with applyLook, build the town into it, and place a camera of its own. Nothing here belongs to the module itself.
import '../../level-kit/shell.js';
import { newScene, setScene, start, QS, renderer } from '../../level-kit/stage.js';
import { group, familyGroup } from '../../level-kit/blocks.js';
import { buildDistrict, districtLook, applyLook } from './district.js';
import { drone, taxi, emergencyDrone, aeroplane, heron, noFly, nurse } from './craft.js';
import { AREAS } from './layout.js';

// The seven pictures of SHARED-DISTRICT-BRIEF.md section 6
const SHOTS = {
  'street-9': { eye: [16.5, 3.4, 30], at: [12, 16, -18], fov: 56, time: 9, view: 'street' },
  'hilltop-9': { eye: [-66, 12.5, -36], at: [12, 14, -18], fov: 50, time: 9, view: 'street', family: true },
  'high-12': { eye: [0, 150, 118], at: [-3, 0, -3], fov: 40, time: 12, view: 'high', pads: [1, 3, 6] },
  'slant-15': { eye: [-110, 62, 96], at: [0, 8, -6], fov: 40, time: 15, view: 'high', noFly: true },
  'down-1730': { eye: [-3, 330, -2.9], at: [-3, 0, -3], fov: 26, time: 17.5, view: 'high' },
  'night-20': { eye: [0, 150, 118], at: [-3, 0, -3], fov: 40, time: 20, view: 'high' },
  'craft': { eye: [0, 1.6, 75], at: [0, 4.2, 96], fov: 45, time: 12, view: 'street', craft: true },
  // the four new views of LOOK-AND-FEEL-UPGRADE.md A7, and two views from straight above at dusk and at night, wide enough to show the land on all four sides
  'lake-9': { eye: [33, 2.4, -27], at: [48, 1.5, -33], fov: 45, time: 9, view: 'street' },
  'south-road-9': { eye: [18, 20, 70], at: [40, 6, 160], fov: 50, time: 9, view: 'high' },
  'tower-dusk': { eye: [40, 8, 20], at: [12, 24, -18], fov: 50, time: 17.5, view: 'street' },
  'hilltop-19': { eye: [-66, 12.5, -36], at: [12, 14, -18], fov: 50, time: 19, view: 'street', family: true, thirty: true },
  'above-1730': { eye: [-3, 420, -2.9], at: [-3, 0, -3], fov: 50, time: 17.5, view: 'high' },
  'above-20': { eye: [-3, 420, -2.9], at: [-3, 0, -3], fov: 50, time: 20, view: 'high' },
  // review views for the proud test (not pictures of the brief): straight above by day, and low over the roofs like the Pilot Licence camera
  'above-9': { eye: [-3, 420, -2.9], at: [-3, 0, -3], fov: 50, time: 9, view: 'high' },
  'above-12': { eye: [-3, 420, -2.9], at: [-3, 0, -3], fov: 50, time: 12, view: 'high' },
  'chase-12': { eye: [-70, 16, 44], at: [0, 9, -8], fov: 62, time: 12, view: 'street' },
};
const name = SHOTS[QS.get('shot')] ? QS.get('shot') : 'high-12', shot = SHOTS[name], high = shot.view === 'high';
const look = districtLook({ time: shot.time, view: shot.view });
const s = newScene(high ? 104 : 70, look);
applyLook(s, look, { centre: [shot.at[0], shot.at[2]] });
// the wide views from 420 units up see far beyond the 110 units of shadow that a level needs, and the edge of the shadows would show there as a
// faint square; for these views only, the demo stretches the shadows over 320 units each way (a level's own camera never sees that far down)
if (shot.eye[1] >= 400) { const sh = s.sun.shadow, c = sh.camera, d = s.sun.position.clone().sub(s.sun.target.position).normalize();
  s.sun.position.copy(s.sun.target.position).addScaledVector(d, 700); Object.assign(c, { left: -320, right: 320, top: 320, bottom: -320, far: 1400 }); c.updateProjectionMatrix(); }
const hour = Math.floor(shot.time), minute = Math.round((shot.time - hour) * 60);
const town = buildDistrict(s.g, { hour, minute, night: look.night, pads: shot.pads || [], colour: 'orange' });
Object.assign(s, { eye: shot.eye, at: shot.at, fov: shot.fov, still: true, minAspect: 1.7 });

// the family on the Hill Top green, in the start screen's view
if (shot.family) { const f = group(s.g, -58.5, 9, -30.2); familyGroup(f, 2.1); }
// the red glass of the no-fly zones on the five cells of the three areas
if (shot.noFly) for (const list of Object.values(AREAS)) for (const cell of list) noFly(s.g, cell);

// eight drones and two taxis of the orange fleet flying slow circles; drawn 2.5 times their size in a view from high up
const size = high ? 2.5 : 1, fleet = [];
if (shot.thirty) {
  // thirty craft of the four fleets on wide circles over the town, each with its trail (the last picture of Thirty in the Sky)
  const COLS4 = ['orange', 'teal', 'pink', 'purple'];
  for (let k = 0; k < 30; k++) { const cx = -40 + (k % 6) * 18 + Math.sin(k) * 4, cz = -34 + Math.floor(k / 6) * 13, c = k % 7 === 3 ? taxi(s.g, { colour: COLS4[k % 4] }) : drone(s.g, { colour: COLS4[k % 4] });
    if (c.trail) c.trail(true, 16); fleet.push({ c, cx, cz, r: 5 + (k % 4) * 1.5, y: [18, 22, 26][k % 3], w: (k % 2 ? 1 : -1) * (0.18 + (k % 5) * 0.02), a: k * 1.3 }); }
} else if (!shot.craft) {
  for (const [k, [cx, cz, r, y]] of [[-30, -8, 10, 18], [20, 12, 12, 22], [60, -14, 8, 26], [-52, 18, 10, 22], [-2, -44, 11, 18], [52, 26, 9, 22], [-12, 26, 12, 26], [36, -22, 8, 18]].entries()) fleet.push({ c: drone(s.g, { colour: 'orange', size }), cx, cz, r, y, w: 0.16 + (k % 3) * 0.03, a: k * 0.8 });
  for (const [k, [cx, cz, r, y]] of [[0, 4, 26, 22], [26, -2, 20, 26]].entries()) fleet.push({ c: taxi(s.g, { colour: 'orange', size }), cx, cz, r, y, w: -0.09, a: 1 + k * 2.5 });
}
// the craft side by side at size 1, on the land south of the town, with the nurse beside them for scale. The camera looks south, away from
// the town, so that the craft stand against the sky; screen left is east (+x).
if (shot.craft) {
  const n = nurse(s.g, { at: [11, 0, 96], heading: Math.PI - 0.3 }).wave(1e6);
  drone(s.g, { colour: 'orange' }).set(8, 2.4, 96, Math.PI - 0.5); emergencyDrone(s.g).set(4.2, 2.6, 96, Math.PI - 0.4); taxi(s.g, { colour: 'orange' }).set(-0.4, 2.6, 96, Math.PI - 0.6);
  heron(s.g, { size: 1 }).set(-4.4, 0, 94, Math.PI / 2 + 0.3); aeroplane(s.g).set(-10, 0, 98, -Math.PI / 2 - 0.35);
  for (const p of [n]) fleet.push({ person: p });
}
const place = (f, t) => { const a = f.a + t * f.w, x = f.cx + Math.cos(a) * f.r, z = f.cz + Math.sin(a) * f.r, h = f.w > 0 ? Math.atan2(-Math.sin(a), Math.cos(a)) : Math.atan2(Math.sin(a), -Math.cos(a)); f.c.set(x, f.y, z, h); f.c.setTilt(0.12, 0); };
let frames = 0;
// demo.html?shot=...&stats measures the drawing: after the first pictures it counts the draw calls and triangles of one whole frame (shadows and
// lighting effects included) and the average time between pictures over 30 frames, and leaves them in window.stats
const stats = QS.has('stats') ? { n: 0, gaps: [], last: 0 } : null; if (stats) renderer.info.autoReset = false;
const measure = () => { if (!stats) return; const now = performance.now(); if (frames > 12 && !window.stats) { if (stats.last) stats.gaps.push(now - stats.last); if (frames === 14) { const r = renderer.info.render; stats.calls = r.calls; stats.triangles = r.triangles; }
    if (stats.gaps.length >= 30) { const g = stats.gaps.slice().sort((a, b) => a - b); window.stats = { calls: stats.calls, triangles: stats.triangles, geometries: renderer.info.memory.geometries, textures: renderer.info.memory.textures, msMedian: +g[15].toFixed(1), msMean: +(g.reduce((a, b) => a + b, 0) / g.length).toFixed(1) }; } }
  stats.last = now; renderer.info.reset(); };
s.tick = (t) => { measure(); town.tick(t); for (const f of fleet) { if (f.person) { f.person.tick(t); continue; } place(f, t); f.c.tick(t); } if (++frames === 8) window.ready = true; };
window.town = town; setScene(s); start();
