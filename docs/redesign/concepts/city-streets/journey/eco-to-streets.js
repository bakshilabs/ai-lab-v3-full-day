// The journey that opens City Streets: from Eco Town across the river to City Streets. The sentence about finishing Eco Town shows only when Eco Town is finished on this device. This file is the route; journey.js is the engine.
// The family waits at the bus stop on Eco Town's village green, rides north along the town's eastern road beside the river, and turns right on to the bridge.
// The last picture is the first picture of the opening part (../opening-and-recap/): the same camera, bus, family, queue, clock and light, so the cut is not a jolt.
// City Streets is the shared district itself (../district/), unchanged, at better: 0. The bus, the family on it, the cars and the people come from the opening's
// own shared file (../opening-and-recap/common.js). Nothing here writes to the record of the game. EVERY WORD BELOW IS A PLACEHOLDER.
import { finished } from '../../explorer/catalogue.js';
import { QS } from '../../level-kit/stage.js';
import { texBox, tileMat, M } from '../../level-kit/blocks.js';
import { buildDistrict, districtLook } from '../district/district.js';
import { inPlot, kindAt } from '../district/layout.js';
import { B, blk, group, fig, PI, INK, tellParent, person, kid, walkers, car, bus as makeBus, family } from '../opening-and-recap/common.js';
import { makeJourney } from './journey.js';
import { tag } from '../alive/alive.js'; import { aliveDistrict, looseThing } from '../alive/district-things.js';   // everything a child sees responds (../ALIVE-PLAN.md)
import { ecoHome, ecoTree, turbine } from './world.js';

const ECO_DONE = QS.has('worlddone') ? QS.get('worlddone').split(',').includes('eco') : finished('eco');   // ?worlddone= is for checking only, as in world/state.js
const W = {
  label: '',
  done: 'Finished', next: 'Next', you: 'Your family',
  mapT: 'The world map', map: [...(ECO_DONE ? ['You have finished Eco Town. Well done!'] : []), 'Your family is going to the next town, City Streets. Press the button to set off.'], go: 'Set off for City Streets',
  leaveT: 'Goodbye, Eco Town', leave: ['The bus to City Streets is waiting at the village green.'],
  rideT: 'On the way to City Streets', ride1: ['Your neighbours are waving goodbye.'], ride2: ['City Streets is on the other side of the river.'], ride3: ['The air is hazy here, and the street is full of cars.'],
  endT: 'The view from the bridge', end: ['We have arrived in City Streets.'], again: 'Play again',
};

// ---- the two looks ------------------------------------------------------------------------------------------------------------------------------
// Eco Town has clear air and a blue sky. City Streets has the district's own car town look, exactly as the opening part asks for it
const CITY = districtLook({ better: 0, view: 'street' });
const LOOKS = { mapHaze: 0.00035,
  from: { sky: ['#3f93e0', '#9fd0f2', '#ffe9c6'], haze: 0.003, sunColour: '#ffe9c8', sunPower: 3.3, lightPower: 1.45, bloom: 0.45 },
  to: { sky: CITY.sky, haze: CITY.haze, sunColour: CITY.sunColour, sunPower: CITY.sunPower, lightPower: CITY.lightPower, bloom: CITY.bloom } };

// ---- the route ----------------------------------------------------------------------------------------------------------------------------------
// The bus waits at (-79.5, 44) facing north, in the left lane of Eco Town's eastern road. It ends on the bridge at (-58.5, -1.5), where the opening's bus stands
const STOP = [-83.3, 41.5], PATH = [[-79.5, 44], [-79.5, -1.5], [-58.5, -1.5]];
const END = { eye: [-67, 9.2, 1.0], at: [-20, 6.6, -1.4], fov: 50, sunAt: [-34, 0] };       // the opening's "view from the bridge"

const J = makeJourney({ from: 'eco', to: 'roads', done: ['eco'], place: { number: 2, town: 'City Streets', level: 'The journey' }, label: W.label, words: W, tell: (what) => tellParent(what, 'journey'),
  looks: LOOKS, sunDir: CITY.sun, map: { at: [-172, 0, -8], dist: 585, el: 66, fov: 40 }, mapHalf: 340, stop: STOP, path: PATH, turn: 6, end: END,
  signs: { roads: [30, 40, -62], eco: [-150, 30, -4], power: [-330, 26, -34], sky: [-205, 26, -128], fest: [-100, 20, -80], resc: [-108, 18, 124], surp: [-228, 16, 142], inv: [-78, 16, -128], rock: [34, 30, -162], port: [20, 24, 130], wild: [-165, 24, 170] },
  // the squares of the map that the district draws itself: the map lays only plain ground or water under them
  modelled: (ix, iz) => { const c = ix - 12, r = iz + 17; if (!inPlot(c, r)) return null; const k = kindAt(c, r); return k === 'river' || k === 'bridge' ? 'river' : 'land'; },
  clear: [[-114, -17, -68, 82]] });
const g = J.g, s = J.s;

// ---- City Streets: the shared district as the child first finds it ------------------------------------------------------------------------------
const town = buildDistrict(g, { better: 0, hour: 8, minute: 0, stops: false });
// The district lays one great sheet of ground on each side of its river, a river that runs on for ever, far hills, and a few small homes of Eco Town. On the
// world map those would cover the sea and the other towns, so they are put out of sight here (the district itself is not changed), and the map lays its own squares
for (const m of town.group.children) { const big = m.isMesh && (m.scale.x >= 46 || m.scale.z >= 500 || (m.geometry.parameters && m.geometry.parameters.width >= 500)), glint = m.isMesh && m.scale.x === 3.2 && m.scale.z === 0.5 && (m.position.z < -36 || m.position.z > 170);
  if (big || glint || (m.position.x < -70.6 && m.position.y < 12)) m.visible = false; }
for (const sg of town.signals) sg.set('red');
aliveDistrict(town);
// what the opening part adds to the street before its first picture, so that the last picture here is the same: the lamps and the noticeboard it leaves out,
// its school bell tower, the built-out pavement, the post of the sign for people on foot, the queues at 8:00, the parked cars, the van at the shops and the people
const hideAt = (x, z, r = 0.9) => town.group.children.forEach((m) => { if (m.isGroup && Math.hypot(m.position.x - x, m.position.z - z) < r && m.position.y < 0.4) m.visible = false; });
for (const [x, z] of [[-18, 6.5], [-30, 6.5], [-6, 6.6], [12, -3.5], [24, -3.5], [30, 3.5]]) hideAt(x, z);
{ const x = 9.2, z = -18.4; B(g, x, z, 2.4, 2.4, 0.2, 7.4, '#c9603f'); B(g, x, z, 2.9, 2.9, 7.6, 0.4, '#f3e3c6'); for (const a of [-1, 1]) for (const c of [-1, 1]) B(g, x + a, z + c, 0.4, 0.4, 8.0, 1.8, '#f3e3c6'); B(g, x, z, 1.0, 1.0, 8.4, 1.0, '#ffd257'); B(g, x, z, 3.1, 3.1, 9.8, 0.5, '#d26a45'); B(g, x, z, 2.1, 2.1, 10.3, 0.5, '#b9553a'); B(g, x, z, 1.0, 1.0, 10.8, 0.5, '#d26a45'); looseThing(g, { kind: 'bell', x, z, w: 3.3, d: 3.3, y0: 0.2, y1: 11.4 }); }
B(g, -12.3, 4.5, 6.2, 3.0, 0.1, 0.17, '#d2ccbd'); B(g, -3.9, -4.6, 0.22, 0.22, 0.2, 3.0, INK); B(g, -3.9, -4.6, 0.3, 1.7, 3.0, 2.1, INK); looseThing(g, { kind: 'signal', x: -3.85, z: -4.6, w: 0.8, d: 1.9, y0: 0.2, y1: 5.2 });
{ let n = 0; const GAP = 0.75, q = (at, dir, stop, count) => { let front = stop; for (let i = 0; i < count; i++) { const [x, z] = at(front - 1.95); car(g, x, z, dir, n++); front -= 3.9 + GAP; } };
  q((p) => [-80 + p, -1.5], 0, 70.5, 5); q((p) => [70 - p, 1.5], PI, 64.8, 4); q((p) => [70 - p, 1.5], PI, 118, 4); q((p) => [-1.5, 62 - p], PI / 2, 56.8, 8); q((p) => [1.5, -62 + p], -PI / 2, 56.8, 8);
  let i = 0; for (let x = -49; x <= -14; x += 5.1, i++) { if (i !== 3 && i !== 4) car(g, x + (i % 3) * 0.2, -4.5, 0, i + 3, { puff: i % 2 === 0 }); if (i !== 6) car(g, x + 1.2, 4.5, PI, i + 6, { puff: i % 2 === 1 }); } }
[[-47, -7.6, -36, -7.6, 0], [-20, -7.5, -34, -7.7, 1], [-48, 7.6, -37, 7.5, 2], [-40, 7.8, -52, 7.6, 3], [-53.5, -9.5, -45, -7.7, 4], [26, -5.6, 44, -5.6, 5], [34, 4.6, 14, 4.6, 6]].forEach(([x, z, x2, z2, i]) => walkers.add(person(g, x, z, 0, i + 2, { sad: true, bag: i % 2 ? '#7a5230' : undefined }), [[x, z], [x2, z2]], { loop: true, speed: 1.1 + (i % 3) * 0.25 }));
{ const v = car(g, -29.8, -5.3, 0, 0, { van: '#e8e2d2', c: '#e8e2d2' }); B(v, -2.2, -0.75, 0.9, 0.08, 1.2, 1.2, '#cfc8b6'); B(v, -2.2, 0.75, 0.9, 0.08, 1.2, 1.2, '#cfc8b6'); for (const [a, b, y] of [[-32.6, -6.6, 0.25], [-32.6, -6.6, 0.85], [-33.4, -6.7, 0.25], [-32.9, -7.5, 0.25], [-33.0, -8.3, 0.25], [-32.9, -7.6, 0.85]]) B(g, a, b, 0.7, 0.7, y, 0.6, '#c98a5a'); looseThing(g, { kind: 'furniture', x: -33, z: -7.45, w: 1.7, d: 2.4, y0: 0.2, y1: 1.5 });
  const keeper = person(g, -31.6, -6.4, PI, 3, { shirt: '#f4f1e6', arms: ['fwd', 'fwd'], k: 1.2 }); B(keeper, 0, 0.42, 0.5, 0.4, 0.86, 0.4, '#c98a5a'); walkers.add(keeper, [[-31.6, -6.3], [-31.6, -8.5]], { loop: true, speed: 1.2 });
  const w = person(g, -35.4, -7.4, PI / 2, 4, { sad: true, arms: ['fwd', 'fwd'] }); B(w, 0, 0.85, 0.6, 0.8, 0.25, 0.7, '#3f78b5'); B(w, 0, 0.85, 0.66, 0.5, 0.95, 0.35, '#2f66a8'); kid(g, -36.3, -8.0, PI / 2, 2, { sad: true }); }

// ---- Eco Town beside the road: the village green, the bus stop, the homes, the walk beside the river ---------------------------------------------
const paint = (x, z, w, d, hex = '#f1efe8') => blk(g, x, z, w, d, 0.1, 0.03, hex, { shadow: false, mat: M(hex, { raw: true }) });
const PAVE = tileMat('pave', '#f4e6ca'), PAVE2 = tileMat('pave', '#fbf0d8'), LAWN = tileMat('grass', '#86dc5e');
const flowers = (x, z, w, d, y, i) => B(g, x, z, w, d, y, 0.4, ['#e0503a', '#ffd257', '#f3a0c0', '#8a5fc2', '#ff8a3a'][i % 5], { tex: 'leaf' });
// the roads of Eco Town near the route get their white lines
for (let z = -9; z <= 63; z += 6) if (Math.abs(z) > 4) paint(-78, z, 0.18, 2.4);
for (let x = -138; x <= -84; x += 6) { paint(x, 66, 2.4, 0.18); paint(x, -12, 2.4, 0.18); }
paint(-78, 4.2, 5.6, 0.5); for (const z of [-0.2, 0.2]) paint(-72, z, 5, 0.14);
// the pavement on the west side, and the walk beside the river on the east side with its rail, benches and flower boxes
texBox(g, -82.5, 34, 3, 56, 0, 0.22, PAVE, 2.4, 2.4); texBox(g, -72, 33.5, 6, 59, 0, 0.2, PAVE2, 2.4, 2.4); texBox(g, -72, -8, 6, 8, 0, 0.2, PAVE2, 2.4, 2.4); texBox(g, -82.5, -6.5, 3, 5, 0, 0.22, PAVE, 2.4, 2.4);
for (const [z1, z2] of [[4.4, 63], [-12, -4.4]]) { B(g, -69.25, (z1 + z2) / 2, 0.14, z2 - z1, 1.0, 0.12, '#f3e3c6'); B(g, -69.25, (z1 + z2) / 2, 0.1, z2 - z1, 0.55, 0.08, '#f3e3c6'); for (let z = z1; z <= z2 + 0.01; z += (z2 - z1) / Math.round((z2 - z1) / 3)) B(g, -69.25, z, 0.3, 0.3, 0.2, 1.0, '#d8cbb4'); }
[10, 26, 50].forEach((z) => { B(g, -70.4, z, 0.8, 2.4, 0.2, 0.5, '#c79a5a'); B(g, -69.95, z, 0.14, 2.4, 0.7, 0.55, '#a9793f'); looseThing(g, { kind: 'furniture', x: -70.2, z, w: 1.1, d: 2.6, y0: 0.2, y1: 1.3 }); });
[6.5, 18, 33, 40, 57].forEach((z, i) => { B(g, -74.2, z, 1.0, 2.8, 0.2, 0.55, '#e9dcc0'); flowers(-74.2, z, 0.8, 2.6, 0.75, i); looseThing(g, { kind: 'furniture', x: -74.2, z, w: 1.2, d: 3.0, y0: 0.2, y1: 1.2 }); });
for (const z of [15, 21, 36, 46, 60]) { B(g, -70.2, z, 0.5, 0.5, 0.2, 0.9, '#6fbf4f', { tex: 'leaf' }); B(g, -70.5, z + 0.7, 0.4, 0.4, 0.2, 1.3, '#58b24a', { tex: 'leaf' }); looseThing(g, { kind: 'tree', x: -70.35, z: z + 0.35, w: 0.9, d: 1.4, y0: 0.2, y1: 1.5 }); }
// street lamps of Eco Town: a small solar tile on top of each
for (const z of [8, 25, 62]) { B(g, -81.3, z, 0.22, 0.22, 0.22, 4.4, '#2e7d6b'); B(g, -80.7, z, 1.4, 0.3, 4.5, 0.16, '#2e7d6b'); B(g, -80.3, z, 0.5, 0.4, 4.3, 0.2, '#fff4c8', { unlit: true }); B(g, -81.3, z, 0.9, 0.7, 4.7, 0.08, '#27407a'); looseThing(g, { kind: 'lamp', x: -80.9, z, w: 2.0, d: 1.0, y0: 0.2, y1: 4.85 }); }

// the village green: a lawn with two paths, a bandstand, market stalls, flower beds and large trees
texBox(g, -97.5, 48, 27, 30, 0, 0.13, LAWN, 5, 5); B(g, -97.5, 48, 27, 1.7, 0.13, 0.05, '#f6ead2'); B(g, -97.5, 48, 1.7, 30, 0.13, 0.05, '#f6ead2'); B(g, -97.5, 48, 5, 5, 0.13, 0.06, '#f6ead2');
{ const p = tag(group(g, -99.5, 0.18, 57), 'structure'); B(p, 0, 0, 7.4, 7.4, 0, 0.7, '#f3e3c6'); B(p, 0, 0, 6.4, 6.4, 0.7, 0.2, '#d9b684', { tex: 'board' }); for (const a of [-1, 1]) for (const c of [-1, 1]) B(p, a * 2.9, c * 2.9, 0.4, 0.4, 0.9, 3.4, '#fbfbf6');
  for (const a of [-1, 1]) { B(p, a * 2.9, 0, 0.14, 5.4, 1.7, 0.14, '#fbfbf6'); B(p, 0, -2.9, 5.4, 0.14, 1.7, 0.14, '#fbfbf6'); }
  texBox(p, 0, 0, 8.2, 8.2, 4.3, 0.7, tileMat('tile', '#d26a45'), 1.6, 1.6); texBox(p, 0, 0, 5.8, 5.8, 5.0, 0.7, tileMat('tile', '#b9553a'), 1.6, 1.6); texBox(p, 0, 0, 3.2, 3.2, 5.7, 0.7, tileMat('tile', '#d26a45'), 1.6, 1.6); B(p, 0, 0, 0.22, 0.22, 6.4, 2.6, '#2b3a55'); B(p, 0.9, 0, 1.7, 0.1, 8.0, 1.0, '#ffd257');
  // a small band plays on it
  tag(fig(p, -1.2, 0.9, 0.6, { shirt: '#e0503a', skin: '#c98d5e', hair: '#1f2a44', turn: 0.9, arms: ['fwd', 'fwd'] }), 'person', { size: 'grown' }); tag(fig(p, 1.1, 0.9, 0.9, { shirt: '#3f78b5', skin: '#f1c9a0', hair: '#7a4a22', turn: 0.4, arms: ['up', 'fwd'], long: true }), 'person', { size: 'grown' }); }
[[-106.5, 41, 1.9], [-108.5, 59.5, 2.2], [-90.5, 60.5, 1.6], [-104, 35.5, 1.5], [-109, 49, 1.4], [-94.5, 36, 1.3]].forEach(([x, z, k], i) => ecoTree(g, x, z, k, i));
// two market stalls with striped roofs, and boxes of fruit and vegetables
[[-91.5, 52.5, '#e0503a'], [-94.5, 43.5, '#3f78b5']].forEach(([x, z, hex], n) => { const p = tag(group(g, x, 0.13, z), 'furniture'); p.rotation.y = PI / 2; B(p, 0, 0, 3.6, 1.5, 0, 1.0, '#d9b684', { tex: 'board' }); for (const a of [-1.7, 1.7]) for (const c of [-0.8, 0.8]) B(p, a, c, 0.16, 0.16, 0, 2.7, '#fbfbf6');
  for (let i = 0; i < 6; i++) B(p, -1.65 + i * 0.66, 0, 0.66, 2.3, 2.7, 0.22, i % 2 ? '#fffdf4' : hex); for (let i = 0; i < 4; i++) B(p, -1.25 + i * 0.84, 0.25, 0.66, 0.6, 1.0, 0.3, ['#e23b2e', '#f0a020', '#62b653', '#ffd257'][(i + n) % 4], { tex: 'leaf' });
  person(p, 0, -1.1, 0, n + 4, { y: 0, arms: ['fwd', 'down'] }); person(p, -0.6, 1.9, PI, n + 1, { y: 0, bag: '#c98a5a' }); if (n) kid(p, 0.7, 1.8, PI, 3, { y: 0, arms: ['up', 'down'] }); });
[[-88.5, 36.5, 5, 1.6], [-88.5, 58, 1.6, 6], [-103, 45, 4.4, 1.5], [-93, 46, 1.4, 3.4]].forEach(([x, z, w, d], i) => { B(g, x, z, w + 0.5, d + 0.5, 0.13, 0.3, '#c79a5a'); flowers(x, z, w, d, 0.43, i + 1); looseThing(g, { kind: 'furniture', x, z, w: w + 0.6, d: d + 0.6, y0: 0.12, y1: 0.85 }); });
// the bus stop: a shelter with a glass back, a seat, and a yellow sign on a post
{ const p = tag(group(g, -84.2, 0.22, 47.6), 'furniture'); for (const z of [-2, 2]) B(p, -0.5, z, 0.16, 0.16, 0, 2.7, '#2e7d6b'); B(p, 0, 0, 1.9, 4.6, 2.7, 0.16, '#2e9b88'); B(p, -0.5, 0, 0.08, 4, 0.5, 2.0, '#bfe6ff', { op: 0.55 }); B(p, -0.1, 0, 0.6, 3.4, 0.5, 0.14, '#c79a5a'); B(p, 0, 0, 1.0, 0.8, 2.86, 0.08, '#27407a');
  B(g, -81.5, 50.6, 0.18, 0.18, 0.22, 3.0, '#2b3a55'); blk(g, -81.5, 50.6, 0.14, 1.0, 2.5, 1.0, '#ffdf3d', { mat: M('#ffdf3d', { raw: true }) }); looseThing(g, { kind: 'sign', x: -81.5, z: 50.6, w: 0.5, d: 1.2, y0: 0.2, y1: 3.6 }); }
// neighbours who have come to wave the family off, and two children with a kite on the lawn
const wavers = [[-85.6, 43.8, 2], [-86.4, 41.4, 5], [-85.3, 39.3, 3], [-86.6, 45.6, 0]].map(([x, z, i], n) => (n === 3 ? kid : person)(g, x, z, PI / 2 - 0.5 + n * 0.3, i, { y: 0.22, arms: n % 2 ? ['up', 'down'] : ['up', 'up'] }));
kid(g, -100.5, 44.5, 1.2, 1, { y: 0.14, arms: ['up', 'up'] }); kid(g, -102, 46.2, 0.9, 2, { y: 0.14, arms: ['down', 'up'] });
{ const k = tag(group(g, -98.2, 6.2, 42.4), 'sign'); k.rotation.set(0.5, 0.6, 0.3); B(k, 0, 0, 1.5, 0.08, 0, 1.5, '#e0503a'); B(k, 0, 0, 0.75, 0.1, 0.375, 0.75, '#ffd257'); for (let i = 1; i < 5; i++) B(g, -98.2 - i * 0.5, 42.6 + i * 0.45, 0.25, 0.25, 6.0 - i * 0.75, 0.25, ['#3f78b5', '#ffd257', '#2e9b5a', '#e0503a'][i - 1]); }
walkers.add(kid(g, -90, 48, 0, 0, { y: 0.18, step: 0.14 }), [[-88, 48], [-108, 48]], { loop: true, speed: 2.6 });
// someone on a bicycle on the path across the green
{ const b = tag(group(g, -97.5, 0.18, 40), 'bicycle'); for (const z of [-0.62, 0.62]) B(b, 0, z, 0.12, 0.74, 0, 0.74, '#2a2f3c'); B(b, 0, 0, 0.1, 1.3, 0.5, 0.12, '#16a3a3'); B(b, 0, 0.5, 0.5, 0.08, 0.95, 0.08, '#2a2f3c'); fig(b, 0, 0.35, -0.15, { shirt: '#e9ad1c', skin: '#8a5a3c', hair: '#3a2a1c', hat: '#3f78b5', sit: true, arms: ['fwd', 'fwd'] }); walkers.add(b, [[-97.5, 34.5], [-97.5, 61.5]], { loop: true, speed: 3.4 }); }

// the homes on the west side of the road: tall homes with tiled or green roofs and solar tiles, front gardens and trees
const TALL = [[26.2, 8.8, '#f7d49a', '#d26a45'], [16.6, 6.0, '#cfe3c2', '#5aa85c'], [7.6, 8.8, '#f3c2b0', '#c9573d']];
TALL.forEach(([z, h, wall, roof], i) => { ecoHome(g, -89.2, z, i, { w: 7.4, d: 7.2, h, wall, roof, turn: PI / 2 }); B(g, -84.9, z, 0.7, 6.6, 0.1, 0.8, '#58b24a', { tex: 'leaf' }); flowers(-84.9, z + 1.8, 0.6, 1.6, 0.9, i + 2); if (i) B(g, -85.0, z - 4.4, 0.9, 0.9, 0.1, 0.5, '#c79a5a'); });
[[-85.6, 21.4, 1.1], [-85.6, 12, 1.2], [-86, 2.6, 1.3], [-93.5, 21.5, 1.6], [-96, 9, 1.8], [-94, -2, 1.5], [-104, 4, 1.4], [-87.5, -6.8, 1.1], [-99, 29.5, 1.5], [-108, 27, 1.7]].forEach(([x, z, k], i) => ecoTree(g, x, z, k, i + 3));
[[-98.5, 24, 0], [-101, 15, 1], [-104.5, -5, 2], [-97, -7.5, 3], [-109, 13, 4], [-110, 2, 1]].forEach(([x, z, i]) => ecoHome(g, x, z, i + 1, { turn: PI / 2 }));
// neighbours on the pavement outside their homes, who wave as the bus goes by
[[-83.2, 27.5, 1], [-82.6, 17.5, 4], [-83.4, 16.6, 2], [-82.8, 8.5, 0]].forEach(([x, z, i], n) => (n === 2 ? kid : person)(g, x, z, PI / 2 + (n - 1.5) * 0.2, i + 1, { y: 0.22, arms: n % 2 ? ['up', 'up'] : ['down', 'up'] }));
// south of the green, across the road that goes round the town
[[-88, 75, 0], [-97, 76.5, 2], [-106, 75, 3]].forEach(([x, z, i]) => ecoHome(g, x, z, i, {})); [[-92.5, 73.5, 1.3], [-101.5, 74, 1.6], [-110.5, 72.5, 1.2], [-84, 73, 1.1]].forEach(([x, z, k], i) => ecoTree(g, x, z, k, i));
// each tall home has a balcony with flowers on every upper floor, and the home at the corner is a café with a striped awning and tables outside
TALL.forEach(([z, h], i) => { for (let f = 1; f * 2.8 + 2 <= h; f++) { const y = f * 2.8 + 0.5; B(g, -84.95, z - 0.9, 1.3, 3.2, y, 0.15, '#fbfbf6'); B(g, -84.35, z - 0.9, 0.1, 3.2, y + 0.15, 0.75, '#2e7d6b'); for (const a of [-1.55, 1.55]) B(g, -84.95, z - 0.9 + a, 1.3, 0.1, y + 0.15, 0.75, '#2e7d6b'); flowers(-84.5, z - 0.9, 0.35, 2.8, y + 0.15, i + f); } });
{ const z = 7.6; for (let i = 0; i < 6; i++) B(g, -84.3, z - 2.75 + i * 1.1, 2.6, 1.1, 3.0, 0.2, i % 2 ? '#fffdf4' : '#e0503a'); looseThing(g, { kind: 'shop', x: -84.3, z, w: 2.8, d: 7.0, y0: 2.9, y1: 3.3 }); for (const a of [-3.2, 3.2]) B(g, -83.1, z + a, 0.14, 0.14, 0.22, 2.8, '#fbfbf6');
  [[-1.9, 1], [1.7, 4]].forEach(([a, i]) => { looseThing(g, { kind: 'furniture', x: -83.9, z: z + a, w: 1.1, d: 2.6, y0: 0.2, y1: 1.4 }); B(g, -83.9, z + a, 0.16, 0.16, 0.22, 0.75, '#2b3a55'); B(g, -83.9, z + a, 1.0, 1.0, 0.97, 0.1, '#fbfbf6'); B(g, -83.9, z + a, 0.3, 0.3, 1.07, 0.3, ['#e0503a', '#ffd257'][i % 2], { tex: 'leaf' });
    for (const sd of [-1, 1]) { B(g, -83.9, z + a + sd * 0.95, 0.6, 0.6, 0.22, 0.5, '#c79a5a'); fig(g, -83.9, 0.46, z + a + sd * 0.95, { shirt: ['#3f78b5', '#e9ad1c', '#8a5fc2', '#2e9b5a'][(i + (sd > 0 ? 1 : 0)) % 4], skin: ['#f1c9a0', '#8a5a3c', '#c98d5e'][(i + sd + 3) % 3], hair: ['#3a2a1c', '#e2b04a', '#1f2a44'][(i + sd + 2) % 3], sit: true, turn: PI / 2 + sd * 0.5, arms: ['up', 'down'] }); } }); }
// tall trees along the northern edge of Eco Town and round the corner, on a lawn, so that the town has an edge and the corner looks finished
texBox(g, -85.5, -19.5, 33, 8, 0, 0.12, LAWN, 5, 5); texBox(g, -72, -19.5, 6, 8, 0, 0.12, LAWN, 5, 5);
[[-100, -19, 2.0], [-94, -20.5, 2.3], [-88, -18.5, 1.9], [-83.5, -21, 2.2], [-73, -17.5, 2.1], [-71, -21.5, 1.8], [-84.6, -6.5, 1.5], [-106, -18, 1.8], [-71.5, -9, 1.3]].forEach(([x, z, k], i) => ecoTree(g, x, z, k, i + 1));
J.world.spin.push(turbine(g, -119, 76, 0.95), turbine(g, -132, 58, 1.1));

// ---- the bus and the family ---------------------------------------------------------------------------------------------------------------------
const theBus = makeBus(g, PATH[0][0], PATH[0][1], PI / 2);
const POSES = {
  wait: { heads: [0, 0, 0] },
  ride1: { heads: [0.75, -0.45, -0.6], arms: [['up', 'down'], ['up', 'up'], ['down', 'up']], glad: true },       // waving goodbye, the child to the camera
  ride2: { heads: [-0.35, -0.5, -0.7], arms: [['down', 'down'], ['down', 'up'], ['down', 'down']] },             // looking across the river
  ride3: { heads: [0.55, 0.2, -0.5], arms: [['down', 'down'], ['up', 'up'], ['down', 'up']] },                   // as the opening's first picture has them
};
POSES.end = POSES.ride3;
const vehicle = { group: theBus, seats: [[3.35, 2.83, 0], [3.35, 2.83, -0.74], [3.35, 2.83, 0.74]], pose: (name) => { family(theBus, POSES[name] || POSES.wait); for (const f of theBus.fam) f.visible = vehicle.on; }, on: false, riders(on) { vehicle.on = on; for (const f of theBus.fam) f.visible = on; } };

// the camera of the ride: first the family's faces with the green town behind them, then round the side of the bus, then behind it as it turns on to the bridge
const RIG = [
  { u: 0, ang: 12, rad: 9.7, up: 2.7, at: [3.35, 3.4, 0], fov: 40 },
  { u: 0.1, ang: 24, rad: 9.6, up: 4.7, at: [3.35, 3.75, 0], fov: 34 },
  { u: 0.3, ang: 34, rad: 9.2, up: 4.9, at: [3.35, 3.75, 0], fov: 34 },
  { u: 0.46, ang: 48, rad: 9.0, up: 5.0, at: [3.35, 3.75, 0], fov: 35 },
  { u: 0.6, ang: 112, rad: 8.5, up: 6.6, at: [3.8, 3.7, 0], fov: 44 },
  { u: 0.72, ang: 158, rad: 10, up: 8.4, at: [14, 4.6, 0], fov: 50 },
  { u: 0.86, ang: 164, rad: 9.4, up: 9.1, at: [30, 6, 0], fov: 50 },
  { u: 1, ang: 163.6, rad: 8.86, up: 9.2, at: [38.5, 6.6, 0.1], fov: 50 },
];
// the look changes as the bus comes to the corner and crosses the bridge: nothing until 26 units along, and the whole of the car town look by the end
const lookAlong = (d, L) => { const k = (d - 26) / (L - 28); return k <= 0 ? 0 : k >= 1 ? 1 : k * k * (3 - 2 * k); };

J.run({ vehicle, rig: RIG, lookAlong, tick: (t, dt) => { walkers.tick(t, dt); wavers.forEach((f, i) => { f.position.y = 0.22 + Math.abs(Math.sin(t * 6 + i * 1.3)) * 0.14; }); } });
