// The six towns of chapter 2 ("Bring the City to Life", games 7 to 12) as block models in the island style: big plain blocks, few colours, hard shadows
// and stepped roofs, with one landmark each taken from the game's direction (docs/redesign/concepts/<game>/DIRECTION.md, section 4).
// They are kept light: a few dozen boxes each. buildWorld() in ../city-streets/journey/world.js already draws a placeholder landmark for each of these
// towns; that file belongs to City Streets and is not changed, so chapter2Towns() hides those six and puts these in their places.
//
//   chapter2Towns(world, state)   world: what buildWorld() gave back; state: worldState() of chapter 2. It hides world.marks[id] for the six towns of
//                                 chapter 2, builds the new landmark of each in world.group, and puts it in world.marks[id], so that a page that hides a
//                                 landmark (or arrive.js's movers) finds the new one. A town in state.done is in full colour, any other is pale, as in
//                                 world.js. It does its work once for a world; arrive() calls it by itself when state.chapter is 2.
//   MOVERS2                       the moving thing of a finished chapter 2 town, for arrive.js: the Big Wheel of Festival Frenzy turns.
// Nothing here is yellow: on these maps yellow is kept for things that can be pressed.
import { THREE, B, group } from '../level-kit/blocks.js';
import { town, wx, wz, mix } from '../city-streets/journey/world.js';
import { tag } from '../city-streets/alive/alive.js';
import { ORDER2 } from './state.js';

const PALE = '#eef2f2';
// a stepped roof or cap: n layers, each smaller than the one below
const steps = (q, x, z, w, d, y, n, dh, hexes, shrink = 0.72) => { for (let i = 0; i < n; i++) { const k = shrink ** i; B(q, x, z, w * k, d * k, y + i * dh, dh, hexes[i % hexes.length]); } };

const LANDMARK = {
  // 7 Festival Frenzy: the Big Wheel on the west edge (gondolas coral, teal, violet and green) and the Main Stage with its great roof on the north edge
  fest(q, p) {
    for (const s of [-1, 1]) { B(q, -11, s * 2.2, 1.2, 1.2, 0, 13, p('#e9eef5')); }   // the two legs
    B(q, -11, 0, 5, 6.4, 0, 0.8, p('#8a93a6'));
    const wheel = group(q, -11, 13.6, 0); q.userData.wheel = wheel;
    const R = 9, n = 12, GON = ['#e0503a', '#16a3a3', '#8a5fc2', '#2e9b5a'], gons = [];
    for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 2, seg = group(wheel, Math.cos(a) * R, 0, 0); seg.position.y = Math.sin(a) * R; seg.rotation.z = a + Math.PI / 2; B(seg, 0, 0, 4.9, 0.7, -0.35, 0.7, p('#fbfbf6'));
      const spoke = group(wheel, 0, 0, 0); spoke.rotation.z = a; B(spoke, R / 2, 0, R, 0.35, -0.18, 0.35, p('#cfd6dc'), { shadow: false });
      if (i % 3 === 0) { const g = group(wheel, Math.cos(a) * R, 0, 0); g.position.y = Math.sin(a) * R; B(g, 0, 0, 2.4, 2.4, -2.8, 2.4, p(GON[(i / 3) % 4])); gons.push(g); } }
    B(wheel, 0, 0, 1.6, 2.2, -0.8, 1.6, p('#8a93a6'));
    q.userData.gondolas = gons;
    // the Main Stage: a deep box with a stepped, striped roof, facing south over the plaza
    B(q, 6, -12, 18, 8, 0, 1.4, p('#c79a5a')); B(q, 6, -15, 18, 2.4, 1.4, 6, p('#2b3a55'));
    steps(q, 6, -12.5, 20, 10, 7.4, 3, 1.3, [p('#e0503a'), p('#fbfbf6')], 0.8);
    for (const x of [-2.6, 14.6]) B(q, x, -8.4, 1, 1, 1.4, 6, p('#2b3a55'));
    // a small striped tent by the gate
    steps(q, 9, 9, 7, 7, 0, 4, 1.6, [p('#16a3a3'), p('#fbfbf6')], 0.72);
  },
  // 8 Impossible Inventions: the old brick water tower with its iron tank, the glass Crash Dome, and the row of painted sheds
  inv(q, p) {
    B(q, 6, -6, 6.5, 6.5, 0, 13, p('#b9553a'), { tex: 'brick' }); for (const y of [4.2, 8.4]) B(q, 6, -6, 6.9, 6.9, y, 0.4, p('#8f4130'));
    B(q, 6, -6, 8.2, 8.2, 13, 4.4, p('#3d5a66')); steps(q, 6, -6, 8.2, 8.2, 17.4, 3, 1, [p('#2f4a55'), p('#3d5a66')], 0.66);
    steps(q, -10, -6, 12, 12, 0, 5, 1.9, [p('#cfeff0'), p('#a9dcd6')], 0.8); B(q, -10, -6, 12.4, 12.4, 0, 0.8, p('#16a3a3'));
    ['#e0503a', '#16a3a3', '#2b3a55'].forEach((c, i) => { B(q, -4 + i * 6, 8, 5, 3, 0, 3, p(c)); B(q, -4 + i * 6, 8, 5.2, 3.2, 3, 0.4, p('#e9eef5')); B(q, -4 + i * 6 + 1.6, 8, 0.25, 0.25, 3.4, 4, p('#2b3a55'), { shadow: false }); B(q, -4 + i * 6 + 2.4, 8, 1.6, 0.15, 6.2, 1, p(['#fbfbf6', '#e0503a', '#16a3a3'][i]), { shadow: false }); });
  },
  // 9 Operation Surprise: Florence's house, two floors under a stepped roof with solar tiles, and in the middle the slim tower with the lit glass lantern
  surp(q, p, lit) {
    B(q, 0, 0, 22, 12, 0, 8, p('#f3e3c6'));
    steps(q, 0, 0, 23.4, 13.4, 8, 3, 1.4, [p('#c9573d'), p('#b9553a')], 0.74);
    for (const x of [-6.5, 6.5]) B(q, x, -3.3, 6, 3.4, 9.45, 0.25, p('#2c4c94'), { shadow: false });
    for (const x of [-8, -3.5, 3.5, 8]) for (const y of [1.5, 5]) B(q, x, 6.04, 2, 0.1, y, 1.8, p('#bfe6ff'), { shadow: false });
    B(q, 0, 6.04, 2.4, 0.1, 0, 3.4, p('#3f78b5'), { shadow: false });
    B(q, 0, 0, 4, 4, 8, 9, p('#f3e3c6'));
    const glass = B(q, 0, 0, 3.4, 3.4, 17, 2.6, '#ffe2a8', { mat: LANTERN(lit) }); glass.castShadow = false;
    steps(q, 0, 0, 4.6, 4.6, 19.6, 3, 0.9, [p('#8a5fc2'), p('#7a4fb0')], 0.66);
    B(q, 15, 6, 7, 5, 0, 0.3, p('#58b4e6'), { shadow: false });   // the pond
    B(q, -14, 7, 0.8, 0.8, 0, 3, p('#7a5230')); B(q, -14, 7, 4.2, 4.2, 2.6, 3.4, p('#58b24a'), { tex: 'leaf' });   // the apple tree
  },
  // 10 Smart Port: the three cranes A, B and C, white with coral-red legs, on the one rail of the quay, the stacks behind them and the white control tower
  port(q, p) {
    B(q, -2, 12, 80, 6, 0, 0.6, p('#a3a9b4'));
    for (const x of [-18, -2, 14]) { for (const s of [-1, 1]) B(q, x + s * 3.4, 12, 1.2, 1.2, 0.6, 14, p('#d9603a')); B(q, x, 12, 8, 2, 14.6, 1.4, p('#d9603a'));
      B(q, x, 13, 1.6, 26, 16, 1.4, p('#fbfbf6')); B(q, x, 5, 3, 3, 16, 2.4, p('#bfe6ff')); B(q, x, 22, 0.3, 0.3, 9, 7, p('#2b3a55'), { shadow: false }); }
    const C = ['#e0503a', '#3f78b5', '#2e9b5a', '#e9eef5', '#16a3a3'];
    for (let i = 0; i < 7; i++) for (let j = 0; j < 2; j++) for (let h = 0; h < 1 + ((i + j) % 2); h++) B(q, -20 + i * 6, -10 + j * 4.6, 5.2, 3.2, h * 2.6, 2.5, p(C[(i * 2 + j + h) % 5]));
    B(q, -40, 10, 5, 5, 0, 18, p('#fbfbf6')); B(q, -40, 10, 7, 7, 18, 3, p('#bfe6ff')); steps(q, -40, 10, 7.6, 7.6, 21, 2, 0.8, [p('#2b3a55')], 0.7); B(q, -40, 10, 0.3, 0.3, 22.6, 5, p('#2b3a55'), { shadow: false });
  },
  // 11 Rescue Crew: Beacon Station, a long coral-red building with a slate roof, and its watch tower with the ring of windows and the beacon lamp
  resc(q, p, lit) {
    B(q, -3, 0, 18, 7, 0, 6, p('#d9503f')); steps(q, -3, 0, 19, 8, 6, 3, 1.2, [p('#4f5866'), p('#5d6775')], 0.7);
    for (let i = 0; i < 3; i++) B(q, -9 + i * 5, 3.54, 3.4, 0.1, 0, 4, p('#fbfbf6'), { shadow: false });
    B(q, 8, -1, 5, 5, 0, 13, p('#d9503f')); B(q, 8, -1, 5.6, 5.6, 13, 2.6, p('#bfe6ff')); B(q, 8, -1, 6.4, 6.4, 15.6, 0.6, p('#fbfbf6'));
    steps(q, 8, -1, 5.6, 5.6, 16.2, 2, 1, [p('#4f5866')], 0.7);
    const lamp = B(q, 8, -1, 1.8, 1.8, 18.2, 1.6, '#ffc9a0', { mat: BEACON(lit) }); lamp.castShadow = false;
    B(q, -14, 8, 7, 7, 0, 0.4, p('#cfd6dc')); B(q, -14, 8, 4, 0.8, 0.4, 0.1, p('#fbfbf6'), { shadow: false }); B(q, -14, 8, 0.8, 4, 0.4, 0.1, p('#fbfbf6'), { shadow: false });
  },
  // 12 Rocket Base: the rocket on its pad with the red-orange launch tower, and the pale grey Rocket Hall, the largest building of the twelve games
  rock(q, p) {
    B(q, 10, -4, 16, 16, 0, 2, p('#aab3bd')); B(q, 10, -4, 6, 16.2, 0.2, 1.9, p('#6f7a8c'));
    B(q, 10, -4, 5, 5, 2, 24, p('#fbfbf6')); for (const y of [8, 18]) B(q, 10, -4, 5.3, 5.3, 2 + y, 1.4, p('#e0503a'));
    steps(q, 10, -4, 5, 5, 26, 3, 2.2, [p('#fbfbf6'), p('#e0503a')], 0.66);
    for (const [a, b] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) B(q, 10 + a * 3.2, -4 + b * 3.2, a ? 1.6 : 1, b ? 1.6 : 1, 2, 5, p('#e0503a'));
    B(q, 3.4, -4, 2.6, 2.6, 2, 30, p('#d9603a')); for (const y of [10, 20, 28]) B(q, 5.6, -4, 2.4, 1, y, 0.8, p('#d9603a'));
    B(q, -16, 2, 16, 14, 0, 22, p('#d5dade')); B(q, -7.95, 2, 0.2, 8, 0, 20, p('#8a93a6'), { shadow: false }); steps(q, -16, 2, 16.6, 14.6, 22, 2, 1, [p('#c2c8ce')], 0.8);
    B(q, -16, 16, 22, 4, 0, 0.12, p('#c4c9cf'), { shadow: false });   // the crawler way
  },
};

// the lit lantern of Florence's tower and the beacon of Beacon Station glow warmly; they are not pressable and are not yellow
const glow = (c, e) => (lit) => new THREE.MeshLambertMaterial({ color: lit ? c : mix(c, PALE, 0.38), emissive: e, emissiveIntensity: lit ? 0.9 : 0.35 });
const LANTERN = glow('#ffe2a8', '#ffb347'), BEACON = glow('#ffc9a0', '#ff7a3d');

export function chapter2Towns(world, state) {
  if (world.chapter2) return world.marks; world.chapter2 = true;
  const done = new Set(state.done || []);
  for (const id of ORDER2) { const t = town(id), lit = done.has(id), p = (hex) => (lit ? hex : mix(hex, PALE, 0.38));
    if (world.marks[id]) world.marks[id].visible = false;
    const q = group(world.group, wx(t.c[0]), 0, wz(t.c[1])); LANDMARK[id](q, p, lit); tag(q, 'structure'); world.marks[id] = q; }
  return world.marks; }

// the moving thing of a finished chapter 2 town (arrive.js asks for it when the town is finished): the Big Wheel turns slowly, its gondolas stay upright
export const MOVERS2 = {
  fest(THREE, q) { const w = q.userData.wheel, g = q.userData.gondolas || []; if (!w) return null; return (t) => { w.rotation.z = t * 0.25; for (const x of g) x.rotation.z = -w.rotation.z; }; },
};
