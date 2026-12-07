// The planning room of the bus depot, for "Build the Bus Network": a wooden model of the district on a table, in lamplight, with the family and a
// bus driver behind it, a dawn window, and a large digital clock on the wall. The model is laid out from the district's map (../district/layout.js),
// square for square: the clock tower north-west of the crossroads, the park south-west, the far homes south-east at the end of the long road.
// This file only builds things and gives the page the handles it needs. The rules of the morning are in model.js and the play is in part.js.
import { THREE, B, blk, group, fig, place, M, FAMILY, texBox, wallMat, tileMat, NO } from '../../level-kit/blocks.js';
import { newScene, glowMarks, plate, hitBox, tw, ease } from '../../level-kit/stage.js';
import { ROADS, BLOCKS } from '../district/layout.js';
import { STOPS, PEOPLE, START } from './model.js';
import { tag } from '../alive/alive.js'; import { looseThing } from '../alive/district-things.js';   // everything a child sees responds (../ALIVE-PLAN.md)

// one square of the map is 1.3 wide and 1 deep on the table; the crossroads is the middle of the board
export const UX = 1.3, UZ = 1, X = (c) => (c - 13) * UX, Z = (r) => (r - 11) * UZ, BY = 0.12;
const SKINW = '#f8e0bc', raw = { raw: true };
const rect = (c1, r1, c2, r2) => [(X(c1) + X(c2)) / 2, (Z(r1) + Z(r2)) / 2, (c2 - c1 + 1) * UX, (r2 - r1 + 1) * UZ];

// where the people of each home stand at their doors, where they stand when they have arrived, and where a footpath ends, all in squares of the map
const HOME_SPOTS = { riverNorth: [[6.2, 7.35], [7, 7.35], [7.8, 7.35], [8.6, 7.35], [9.4, 7.35]], riverSouth: [[7.1, 15.4], [7.1, 16.6], [7.1, 17.8], [7.9, 16], [7.9, 17.2]], farHomes: [[18.4, 19.95], [19.4, 19.95]] };
const THERE_SPOTS = { school: [[14.1, 8.7], [14.9, 8.7], [15.7, 8.7]], hospital: [[17.5, 5.1, 0.5], [18.3, 5.1, 0.5]], depot: [[15.3, 12.3]], offices: [[20.9, 9.6], [21.6, 9.6], [22.3, 9.6], [20.9, 10.3], [21.6, 10.3], [22.3, 10.3]] };
const DOOR = { riverNorth: [8, 7.9], riverSouth: [7.6, 14.9], farHomes: [19.9, 19.2], school: [14, 7.4], hospital: [18.6, 4.6], depot: [15.2, 12.9], offices: [22.6, 9.3], park: [10.9, 15.2] };
const LOOKS = { pupil1: { c: '#e9ad1c', hair: '#1f2a44', k: 1.1, pack: '#3f78b5' }, pupil2: { c: '#16a3a3', hair: '#b5553a', k: 1.1, pack: '#e0503a' }, pupil3: { c: '#8a5fc2', k: 1.1, pack: '#2e9b5a' },
  nurse: { c: '#ffffff', cross: true, hair: '#3f78b5' }, porter: { c: '#7fc8b0', hair: '#1f2a44', cap: '#2e9b5a' }, mechanic: { c: '#2b4a7a', hair: '#3a2a1c', cap: '#1f2a44' },
  office1: { c: '#3f78b5', tie: '#e0503a' }, office2: { c: '#c98a5a', hair: '#e2b04a', tie: '#1f2a44' }, office3: { c: '#2e9b5a', hair: '#1f2a44', tie: '#ffd257' }, office4: { c: '#8a5fc2', hair: '#b5553a', tie: '#ffffff' },
  far1: { c: '#e9762a', hair: '#1f2a44', tie: '#1f2a44' }, far2: { c: '#d94f8a', tie: '#ffffff' } };
export const SHIRT = Object.fromEntries(Object.entries(LOOKS).map(([id, o]) => [id, o.c]));

export function buildRoom() {
  const s = newScene(30, { sun: [7, 40, 16], sunColour: '#fff0d8', sunPower: 3.1, skyLight: '#ffe0bd', groundLight: '#8a6748', lightPower: 0.95, haze: 0 });
  const g = s.g; s.aliveGround = BY; s.scene.background = new THREE.Color('#3a2c2a'); s.still = true; s.minAspect = 2.3; s.bloom = 0.55;

  // ---- the room: floor, walls, the depot window with the dawn and the waiting bus, and the wall clock ------------------------------------
  const FLOOR = -6.2, WALL = -19;
  texBox(g, 0, 0, 150, 100, FLOOR - 1, 1, tileMat('board', '#8a6243'), 6, 6);
  B(g, 0, WALL - 0.5, 150, 1, FLOOR, 40, '#e3cfa6'); B(g, 0, WALL + 0.1, 150, 0.3, FLOOR, 3.2, '#7c5a41');
  { const flat = (c) => new THREE.MeshBasicMaterial({ color: c }), W = WALL + 0.05, cx = -17;
    blk(g, cx, W, 26, 0.2, 0, 4.5, '#ffd3a0', { shadow: false, mat: flat('#ffd3a0') }); blk(g, cx, W, 26, 0.2, 4.5, 3.5, '#f6b0a6', { shadow: false, mat: flat('#f6b0a6') }); blk(g, cx, W, 26, 0.2, 8, 6, '#b7a3d0', { shadow: false, mat: flat('#b7a3d0') });
    blk(g, cx - 3, W + 0.1, 14, 0.2, 0, 5.6, '#1f8a55', { shadow: false, mat: flat('#1f8a55') }); blk(g, cx - 3, W + 0.2, 14, 0.2, 4.4, 0.7, '#f4ead2', { shadow: false, mat: flat('#f4ead2') });
    for (let k = 0; k < 4; k++) blk(g, cx - 8 + k * 3.3, W + 0.2, 2.6, 0.2, 2.2, 1.9, '#fff0b8', { shadow: false, mat: flat('#fff0b8') });
    for (const x of [cx - 13.2, cx, cx + 13.2]) B(g, x, W + 0.3, 0.7, 0.5, -0.4, 15, '#5c4332'); for (const y of [-0.6, 13.6]) B(g, cx, W + 0.3, 27, 0.5, y, 0.7, '#5c4332'); B(g, cx, W + 0.5, 27.6, 1, -1, 0.5, '#6b4d39'); }
  looseThing(g, { kind: 'building', x: -17, z: WALL + 0.4, w: 28.4, d: 1.6, y0: -1.2, y1: 14.4 });   // the depot window with the dawn and the waiting bus
  // the wall clock shows the time as figures, and a line under them says when the bell rings. A brass bell hangs beside it
  const cc = document.createElement('canvas'); cc.width = 512; cc.height = 256; const cx2 = cc.getContext('2d'), ct = new THREE.CanvasTexture(cc); ct.colorSpace = THREE.SRGBColorSpace;
  const CLOCK = { x: 17.5, y: 0.2, w: 11.5, h: 5.75 };
  B(g, CLOCK.x, WALL + 0.3, CLOCK.w + 0.9, 0.6, CLOCK.y - 0.45, CLOCK.h + 0.9, '#2b3a55'); blk(g, CLOCK.x, WALL + 0.62, CLOCK.w, 0.1, CLOCK.y, CLOCK.h, '#141c2b', { shadow: false, mat: new THREE.MeshBasicMaterial({ map: ct }) });
  looseThing(g, { kind: 'clock', x: CLOCK.x, z: WALL + 0.45, w: CLOCK.w + 1.2, d: 1.2, y0: CLOCK.y - 0.6, y1: CLOCK.y + CLOCK.h + 0.6 });
  let shown = '';
  const setClock = (text, under, after = false) => { const k = text + under + after; if (k === shown) return; shown = k; cx2.fillStyle = '#141c2b'; cx2.fillRect(0, 0, 512, 256); cx2.textAlign = 'center'; cx2.textBaseline = 'middle';
    cx2.fillStyle = after ? '#ffa07a' : '#ffe58a'; cx2.font = '800 150px ui-monospace, Menlo, Consolas, monospace'; cx2.fillText(text, 256, 104);
    cx2.fillStyle = after ? '#ffd0bd' : '#cfe0ff'; cx2.font = '700 44px system-ui, sans-serif'; cx2.fillText(under, 256, 214); ct.needsUpdate = true; };
  const bell = group(g, CLOCK.x + CLOCK.w / 2 + 2.6, CLOCK.y + CLOCK.h, WALL + 0.9); B(bell, 0, -0.4, 0.5, 0.9, 0, 0.5, '#5c4332'); const swing = group(bell, 0, 0, 0); tag(bell, 'bell');
  B(swing, 0, 0, 0.9, 0.9, -1, 1, '#d9aa3c'); B(swing, 0, 0, 1.5, 1.5, -2.2, 1.2, '#f0c24a', raw); B(swing, 0, 0, 1.9, 1.9, -2.6, 0.4, '#d9aa3c'); B(swing, 0, 0, 0.4, 0.4, -3.1, 0.5, '#8a5e3c');
  const ring = () => tw(2.2, (k) => { swing.rotation.z = Math.sin(k * Math.PI * 7) * 0.5 * (1 - k); });

  // ---- the family and the bus driver behind the table. Each has a calm pose and a glad pose, and the page swaps them ------------------------
  const K = 4.7, folk = [], STEP = FLOOR + 1.1;   // the grown-ups stand on a low step behind the table, and the child on a box, so that every face shows over the model
  const person = (x, z, look, turn, calm, glad, y = FLOOR) => { const a = fig(g, x, y, z, { ...look, turn, arms: calm }), b = fig(g, x, y, z, { ...look, turn, arms: glad }); b.visible = false; const i = folk.length; for (const f of [a, b]) tag(f, i < 3 ? 'family' : 'person', i < 3 ? { order: i, size: i === 1 ? 'child' : 'grown', members: () => folk.slice(0, 3).map((q) => (q.a.visible ? q.a : q.b)) } : { size: 'grown' }); folk.push({ a, b, y }); };
  person(-12.6, -15.2, { ...FAMILY[1], k: K * FAMILY[1].k }, 0.22, ['down', 'down'], ['up', 'up'], STEP);
  looseThing(g, { kind: 'furniture', x: -7.4, z: -14.6, w: 3.5, d: 3.1, y0: FLOOR, y1: FLOOR + 2.95 }); B(g, -7.4, -14.6, 3.4, 3, FLOOR, 2.9, '#8a5e3c'); person(-7.4, -14.6, { ...FAMILY[0], k: K * 1.02 }, 0.1, ['fwd', 'down'], ['up', 'up'], FLOOR + 2.9);   // the child stands on a box to see the model
  person(-2.2, -15.4, { ...FAMILY[2], k: K * FAMILY[2].k }, -0.08, ['down', 'fwd'], ['up', 'up'], STEP);
  person(5.6, -15.2, { k: K * 1.3, shirt: '#2b4a7a', legs: '#1f2a44', skin: '#c98d5e', hair: '#3a2a1c', cap: '#1f2a44' }, -0.2, ['fwd', 'down'], ['down', 'up'], STEP);
  // mood: 1 is glad (arms up and a small jump), 0 is calm, and -1 is worried (heads turn towards the far homes)
  const mood = (m) => { folk.forEach((f, i) => { f.a.visible = m < 1; f.b.visible = m === 1; f.a.head.rotation.y = m < 0 ? -0.45 : 0; f.a.head.rotation.x = m < 0 ? 0.12 : 0;
    if (m === 1) tw(0.5, (k) => { f.b.position.y = f.y + Math.sin(k * Math.PI) * (0.6 + (i % 2) * 0.3); }); }); };

  // ---- the table and the wooden model of the district ------------------------------------------------------------------------------------
  texBox(g, 0, 1.2, 34.4, 25.2, -1.1, 1, tileMat('board', '#b07a4c'), 5, 5); for (const x of [-15.6, 15.6]) for (const z of [-9.8, 12.2]) B(g, x, z, 1.3, 1.3, FLOOR, 5.2, '#8a5e3c');
  B(g, 0, 0, 30.4, 19.8, -0.1, 0.22, '#c7dc98');                                                       // the painted board
  const flat = (q, y, h, c, o) => B(g, q[0], q[1], q[2], q[3], y, h, c, o);
  flat(rect(2, 1.3, 3, 20.7), BY, 0.06, '#54ace0', NO); { const q = rect(2, 1.3, 3, 20.7); looseThing(g, { kind: 'water', x: q[0], z: q[1], w: q[2], d: q[3], y0: BY - 0.05, y1: BY + 0.12 }); }                                               // the river
  for (const [c1, r1, c2, r2] of ROADS) flat(rect(Math.max(c1, 1.52), Math.max(r1, 1.3), Math.min(c2, 24.48), Math.min(r2, 20.7)), BY, 0.05, '#f3e7cc', NO);
  { const q = rect(2, 11, 3, 11); B(g, q[0], q[1], q[2] + 0.5, 1.5, BY, 0.26, '#c9975f'); for (const e of [-1, 1]) B(g, q[0], q[1] + e * 0.7, q[2] + 0.5, 0.12, BY + 0.26, 0.3, '#8a5e3c'); }
  flat(rect(4, 9, 4, 13), BY, 0.04, '#ead9b5', NO);                                                    // the square
  // homes with stepped tiled roofs and coloured doors
  const DOORS = ['#3f78b5', '#e9ad1c', '#2e9b5a', '#8a5fc2', '#e0503a', '#16a3a3'];
  const home = (c, r, k, turn = 0) => { const h = tag(group(g, X(c), BY, Z(r)), 'model'); h.rotation.y = turn; B(h, 0, 0, 1.1, 1.1, 0, 1, '#fbf1dc'); B(h, 0, 0, 1.3, 1.3, 1, 0.22, '#c9683f'); B(h, 0, 0, 0.8, 0.8, 1.22, 0.22, '#b85a34'); B(h, -0.22, 0.56, 0.3, 0.04, 0, 0.6, DOORS[k % 6], NO); B(h, 0.26, 0.56, 0.3, 0.04, 0.42, 0.34, '#8fd0f0', NO); };
  for (let k = 0; k < 6; k++) home(5.2 + k * 0.95, 6, k); for (let k = 0; k < 4; k++) home(5.6, 15.4 + k * 0.95, k + 2, Math.PI / 2); for (let k = 0; k < 4; k++) home(16.6 + k * 0.95, 18.75, k + 1);
  // the shops, with striped awnings towards Cross Street. A gap in each row lets a footpath through
  const SHOP = ['#f4b6a0', '#a9d6e8', '#f6dd8a', '#c5e0a4', '#e3c2e8'], AWN = ['#e5412f', '#2e9b5a', '#3f78b5', '#e9ad1c'];
  for (const [r, sd, skip] of [[9, 1, [8]], [13, -1, [7, 8]]]) for (let c = 5; c <= 11; c++) { if (skip.includes(c)) continue; const sh = tag(group(g, X(c), BY, Z(r)), 'model'); B(sh, 0, 0, 1.12, 0.8, 0, 0.85, SHOP[(c + r) % 5]); for (let j = 0; j < 4; j++) B(sh, -0.42 + j * 0.28, sd * 0.5, 0.28, 0.3, 0.56, 0.08, j % 2 ? '#fffaf0' : AWN[c % 4]); }
  // the tall blocks of car town are plain low wooden blocks on the model, so that they hide nothing. A few are left out where a footpath or the people need the room
  for (const [c1, r1, c2, r2] of BLOCKS) for (let c = c1; c <= c2; c++) for (let r = r1; r <= r2; r++) { if ((r === 8 && c === 8) || (r === 9 && c < 17) || (c === 8 && r >= 15)) continue; looseThing(g, { kind: 'model', x: X(c), z: Z(r), w: 1.2, d: 0.9, y0: BY, y1: BY + 1.2 }); B(g, X(c), Z(r), 1.14, 0.84, BY, 0.5 + ((c * 7 + r * 3) % 3) * 0.22, ['#d9c7a3', '#cbb894', '#e2d3b3'][(c + r) % 3]); }
  // the clock tower on the north-west corner of the crossroads
  { const t = tag(group(g, X(12), BY, Z(10)), 'model'); B(t, 0, 0, 0.8, 0.8, 0, 2, '#e6dcc6'); B(t, 0, 0, 1, 1, 2, 0.2, '#2b3a55'); B(t, 0, 0, 0.6, 0.6, 2.2, 0.25, '#2b3a55'); B(t, 0, 0, 0.26, 0.26, 2.45, 0.3, '#e9ad1c'); B(t, 0, 0.42, 0.62, 0.04, 1.3, 0.5, '#141c2b', NO); B(t, 0, 0.45, 0.44, 0.02, 1.45, 0.2, '#ffe58a', { ...NO, unlit: true }); }
  // the school: red brick with a yellow bell tower and a playground in front
  { const q = rect(14.6, 6, 17, 7.2), t = tag(group(g, q[0], BY, q[1]), 'model'); texBox(t, 0, 0, q[2], q[3], 0, 1.3, wallMat('brick'), 1, 0.5); B(t, 0, 0, q[2] + 0.2, q[3] + 0.2, 1.3, 0.22, '#8a4a36'); for (let k = 0; k < 4; k++) B(t, -1.5 + k * 1, q[3] / 2 + 0.01, 0.5, 0.04, 0.5, 0.5, '#8fd0f0', NO);
    looseThing(g, { kind: 'model', x: X(14), z: Z(6.3), w: 1.2, d: 1.2, y0: BY, y1: BY + 2.85 }); texBox(g, X(14), Z(6.3), 0.9, 0.9, BY, 2.2, wallMat('brick'), 1, 0.5); B(g, X(14), Z(6.3), 1.1, 1.1, BY + 2.2, 0.2, '#e9ad1c'); B(g, X(14), Z(6.3), 0.6, 0.6, BY + 2.4, 0.4, '#f6c42e'); flat(rect(13.7, 8.3, 17, 9.1), BY, 0.04, '#e9c98a', NO); }
  // the hospital on its rise, white with a large blue H
  { const q = rect(15, 2, 21, 4.4); flat([q[0], q[1], q[2], q[3] + 1.3], BY, 0.5, '#a9cf7c'); const h = rect(16, 2, 19, 3.4), t = tag(group(g, h[0], BY + 0.5, h[1]), 'model'); B(t, 0, 0, h[2], h[3], 0, 1.6, '#fffaf2'); B(t, 0, 0, h[2] + 0.2, h[3] + 0.2, 1.6, 0.18, '#d9e3ea'); for (const x of [-2, -1.2, 1.2, 2]) B(t, x, h[3] / 2 + 0.01, 0.5, 0.04, 0.5, 0.5, '#8fd0f0', NO);
    B(t, 0, h[3] / 2 + 0.04, 1.3, 0.08, 0.2, 1.25, '#1f63c9'); const Wm = new THREE.MeshBasicMaterial({ color: '#ffffff' }); for (const x of [-0.32, 0.32]) blk(t, x, h[3] / 2 + 0.1, 0.2, 0.04, 0.36, 0.94, '#fff', { shadow: false, mat: Wm }); blk(t, 0, h[3] / 2 + 0.1, 0.5, 0.04, 0.72, 0.2, '#fff', { shadow: false, mat: Wm }); }
  // the offices: glass towers with stepped tops
  [[21.1, 7.6, 2.6], [22.1, 8, 2], [23, 7.4, 3.1]].forEach(([c, r, h], k) => { const t = tag(group(g, X(c), BY, Z(r)), 'model'), col = ['#6fe0d6', '#7fd6ee', '#63c4e6'][k]; B(t, 0, 0, 1.1, 1.1, 0, h, col, { tex: 'pane' }); for (let y = 0.7; y < h - 0.3; y += 0.9) B(t, 0, 0, 1.16, 1.16, y, 0.1, '#e9fbff', NO); B(t, 0, 0, 0.75, 0.75, h, 0.4, col, { tex: 'pane' }); });
  // the park south-west of the crossroads: grass, the pond, the bandstand, autumn trees and the gate
  { const q = rect(9, 15, 12, 19); texBox(g, q[0], q[1], q[2], q[3], BY, 0.07, tileMat('grass', '#6cc24f'), 1.5, 1.5); flat(rect(10, 17, 10, 18), BY + 0.07, 0.04, '#54ace0', NO); { const q = rect(10, 17, 10, 18); looseThing(g, { kind: 'water', x: q[0], z: q[1], w: q[2], d: q[3], y0: BY, y1: BY + 0.16 }); }
    const b = tag(group(g, X(12), BY + 0.07, Z(18)), 'model'); B(b, 0, 0, 1, 0.9, 0, 0.16, '#fffaf0'); for (const [x, z] of [[-0.4, -0.35], [0.4, -0.35], [-0.4, 0.35], [0.4, 0.35]]) B(b, x, z, 0.1, 0.1, 0.16, 0.6, '#fffaf0'); B(b, 0, 0, 1.2, 1.1, 0.76, 0.16, '#e5412f'); B(b, 0, 0, 0.7, 0.6, 0.92, 0.16, '#c2482f');
    [[9, 16.2, 0], [9, 19, 1], [12, 19.2, 2], [12, 16, 0]].forEach(([c, r, k]) => { looseThing(g, { kind: 'model', x: X(c), z: Z(r), w: 0.9, d: 0.9, y0: BY, y1: BY + 1.4 }); B(g, X(c), Z(r), 0.2, 0.2, BY, 0.6, '#7a5230'); B(g, X(c), Z(r), 0.8, 0.8, BY + 0.6, 0.75, ['#ea8a2a', '#e2b21f', '#d9622a'][k], { tex: 'leaf' }); });
    looseThing(g, { kind: 'model', x: X(11), z: Z(15), w: 1.1, d: 0.3, y0: BY, y1: BY + 0.98 }); for (const e of [-0.4, 0.4]) B(g, X(11) + e, Z(15), 0.14, 0.14, BY, 0.8, '#5c4332'); B(g, X(11), Z(15), 1, 0.14, BY + 0.8, 0.14, '#5c4332'); }
  // the depot south-east of the crossroads: a low shed with a teal roof
  { const q = rect(14.6, 13.3, 18, 14.4); looseThing(g, { kind: 'model', x: q[0], z: q[1], w: q[2] + 0.3, d: q[3] + 0.4, y0: BY, y1: BY + 0.8 }); B(g, q[0], q[1], q[2], q[3], BY, 0.6, '#e8edf0'); B(g, q[0], q[1], q[2] + 0.2, q[3] + 0.2, BY + 0.6, 0.16, '#16a3a3'); for (let k = 0; k < 3; k++) B(g, q[0] - 1.4 + k * 1.4, q[1] - q[3] / 2 - 0.01, 0.9, 0.04, BY, 0.45, '#2b3a55', NO); }

  // ---- the eight stop places, their footpaths, the pins, and the ribbon -----------------------------------------------------------------
  const MARK = new THREE.MeshBasicMaterial({ color: new THREE.Color('#ffdf3d').multiplyScalar(1.3) });
  const lineMat = new THREE.MeshLambertMaterial({ color: '#e5412f' }), stone = (on) => new THREE.MeshBasicMaterial({ color: on ? '#fff3a8' : '#f6ecd2' });
  const stops = {}, edit = { on: false };
  for (const st of STOPS) { const x = X(st.at[0]), z = Z(st.at[1]), o = { ...st, x, z, pinned: false };
    B(g, x, z, 1.16, 0.9, BY, 0.05, '#e9c23a', NO);                                                 // the painted square, always there
    o.mark = glowMarks(place(g, x, z, 1.9, 1.5, BY + 0.04)); o.mark.visible = false; o.arrow = blk(g, x, z, 0.6, 0.6, BY + 1.5, 0.6, '#ffdf3d', { shadow: false, mat: MARK }); o.arrow.rotation.set(0.6, 0.78, 0); o.arrow.visible = false;                // the yellow place, while the child edits
    // footpaths: stepping stones from the square to each door it serves
    o.stoneMat = stone(false); for (const id of st.serves) { const d = DOOR[id]; if (!d) continue; const dx = X(d[0]) - x, dz = Z(d[1]) - z, n = Math.max(2, Math.round(Math.hypot(dx, dz) / 0.5)); for (let k = 1; k <= n; k++) blk(g, x + dx * k / n, z + dz * k / n, 0.24, 0.24, BY + (d[2] || 0) * (k / n) + 0.05, 0.04, '#f6ecd2', { shadow: false, mat: o.stoneMat }); }
    // the pin: a brass post with a flag in the colour of the line
    const p = tag(group(g, x, BY + 0.05, z), 'model'); B(p, 0, 0, 0.44, 0.44, 0, 0.14, '#b8892c'); B(p, 0, 0, 0.15, 0.15, 0, 2.5, '#d9aa3c'); B(p, 0, 0, 0.28, 0.28, 2.5, 0.28, '#f0c24a'); blk(p, 0.6, 0, 1.05, 0.09, 1.7, 0.74, '#e5412f', { mat: lineMat }); p.visible = false; o.pin = p;
    o.hit = hitBox(s, g, x, BY, z, 2, 2.8, 1.7, () => edit.on, () => edit.tap && edit.tap(o)); o.hit.stop = o; stops[st.id] = o; }
  const setPin = (id, on, lively = true) => { const o = stops[id]; if (o.pinned === on) return; o.pinned = on; if (on) { o.pin.visible = true; if (lively) tw(0.3, (k) => { o.pin.position.y = BY + 0.05 + (1 - ease(k)) * 3; }); else o.pin.position.y = BY + 0.05; } else if (lively) tw(0.25, (k) => { o.pin.position.y = BY + 0.05 + ease(k) * 3; if (k >= 1) o.pin.visible = false; }); else o.pin.visible = false; };
  const showMarks = (on) => { for (const o of Object.values(stops)) o.mark.visible = on; };
  const lightPaths = (id) => { for (const o of Object.values(stops)) o.stoneMat.color.set(o.id === id ? '#ffe14a' : '#f6ecd2'); };
  // the ribbon lies along the streets under the bus. path is the list of squares from model.js
  const ribbon = tag(group(g, 0, 0, 0), 'model');
  const setRibbon = (path) => { ribbon.clear(); const seen = new Set(); for (let i = 1; i < path.length; i++) { const a = path[i - 1].at, b = path[i].at, k = [a, b].map((q) => q.join()).sort().join('|'); if (seen.has(k)) continue; seen.add(k);
    blk(ribbon, (X(a[0]) + X(b[0])) / 2, (Z(a[1]) + Z(b[1])) / 2, Math.abs(X(b[0]) - X(a[0])) + 0.34, Math.abs(Z(b[1]) - Z(a[1])) + 0.34, BY + 0.05, 0.07, '#e5412f', { shadow: false, mat: lineMat }); } };

  // ---- the toy bus, open on top so that the riders can be seen ---------------------------------------------------------------------------
  const bus = tag(group(g, X(START[0]), BY + 0.1, Z(START[1])), 'bus');
  { for (const [wx, wz] of [[-1.1, -0.45], [1.1, -0.45], [-1.1, 0.45], [1.1, 0.45]]) B(bus, wx, wz, 0.5, 0.2, 0, 0.5, '#1f2a44'); B(bus, 0, 0, 3.5, 0.95, 0.2, 0.55, '#22a660'); blk(bus, 0, 0, 3.52, 0.97, 0.42, 0.14, '#e5412f', { shadow: false, mat: lineMat }); B(bus, 1.7, 0, 0.12, 0.8, 0.75, 0.5, '#bfe6f5');
    for (const e of [-1, 1]) B(bus, 0, e * 0.46, 3.5, 0.06, 0.75, 0.2, '#1a8a50'); B(bus, -1.72, 0, 0.06, 0.95, 0.75, 0.2, '#1a8a50'); for (const e of [-0.28, 0.28]) B(bus, 1.77, e, 0.06, 0.2, 0.36, 0.16, '#ffe98a', { ...NO, unlit: true }); }
  const seat = (i) => { const lx = 1.15 - (i >> 1) * 0.52, lz = i & 1 ? 0.22 : -0.22, a = bus.rotation.y; return [bus.position.x + lx * Math.cos(a) + lz * Math.sin(a), bus.position.y + 0.42, bus.position.z - lx * Math.sin(a) + lz * Math.cos(a)]; };

  // ---- the twelve peg people ----------------------------------------------------------------------------------------------------------------
  const INK = new THREE.MeshBasicMaterial({ color: '#1f2a44' }), pegs = {}, count = {};
  for (const person of PEOPLE) { const o = LOOKS[person.id], n = count[person.home] = (count[person.home] || 0) + 1, sp = HOME_SPOTS[person.home][n - 1], p = tag(group(g, X(sp[0]), BY, Z(sp[1])), 'model'), c = o.c; const base = (o.k || 1.3) * 1.22; p.scale.setScalar(base);
    B(p, 0, 0, 0.56, 0.5, 0, 0.78, c); B(p, 0, 0, 0.5, 0.48, 0.78, 0.48, SKINW); B(p, 0, -0.02, 0.56, 0.52, 1.18, 0.14, o.hair || '#6b4426'); if (o.cap) { B(p, 0, 0, 0.58, 0.54, 1.3, 0.12, o.cap); B(p, 0, 0.3, 0.4, 0.16, 1.3, 0.05, o.cap); }
    for (const e of [-1, 1]) blk(p, e * 0.12, 0.245, 0.09, 0.02, 0.98, 0.11, '#1f2a44', { shadow: false, mat: INK }); B(p, 0, 0.245, 0.16, 0.02, 0.86, 0.04, '#c23a4a', { ...NO, unlit: true });
    if (o.cross) { B(p, 0, 0.255, 0.3, 0.02, 0.32, 0.1, '#e5412f', NO); B(p, 0, 0.255, 0.1, 0.02, 0.22, 0.3, '#e5412f', NO); } if (o.tie) B(p, 0, 0.255, 0.1, 0.02, 0.36, 0.4, o.tie, NO); if (o.pack) B(p, 0, -0.32, 0.44, 0.16, 0.2, 0.46, o.pack);
    const down = group(p, 0, 0, 0), up = group(p, 0, 0, 0); for (const e of [-1, 1]) { B(down, e * 0.36, 0, 0.16, 0.18, 0.12, 0.6, c); B(up, e * 0.4, 0, 0.17, 0.18, 0.5, 0.92, c); B(up, e * 0.4, 0, 0.2, 0.2, 1.42, 0.22, SKINW); } up.visible = false;
    const me = { ...person, g: p, home: [X(sp[0]), BY, Z(sp[1])], homeName: person.home, arms: (a) => { up.visible = a; down.visible = !a; }, size: (k) => p.scale.setScalar(base * k), tap: null };
    me.mark = blk(p, 0, 0, 0.5, 0.5, 2, 0.5, '#ffdf3d', { shadow: false, mat: MARK }); me.mark.rotation.set(0.6, 0.78, 0); me.mark.visible = false;   // a yellow marker over a person who can be clicked
    hitBox(s, p, 0, 0, 0, 0.95, 2.1, 0.95, () => !!me.tap, () => me.tap && me.tap(me)); pegs[person.id] = me; }
  // a person hops like a game piece from where they are to a place on the table
  const hop = (p, to, sec = 0.5, high = 1.3) => { const a = p.g.position.clone(); return tw(sec, (k) => { const e = ease(k); p.g.position.set(a.x + (to[0] - a.x) * e, a.y + ((to[1] ?? BY) - a.y) * e + Math.sin(k * Math.PI) * high, a.z + (to[2] - a.z) * e); }); };
  const thereSpot = (placeId, i) => { const q = THERE_SPOTS[placeId][i % THERE_SPOTS[placeId].length]; return [X(q[0]), BY + (q[2] || 0), Z(q[1])]; };
  const queueSpot = (st, i) => { const o = stops[st]; return [o.x - 1 - (i >> 1) * 0.7, BY, o.z + (i & 1 ? 0.34 : -0.18)]; };
  const doorOf = (id) => { const d = DOOR[id]; return [X(d[0]), BY + (d[2] || 0) + 1.6, Z(d[1])]; };

  // ---- the rail along the front of the table, in three parts ------------------------------------------------------------------------------
  const RZ = 12.6, RAIL = { onTime: [-16.2, -4.6], late: [-4.2, 5], home: [5.4, 16.2] };
  looseThing(g, { kind: 'furniture', x: 0, z: RZ, w: 33.8, d: 1.9, y0: -0.2, y1: 1.3 }); B(g, 0, RZ, 33.4, 1.7, -0.1, 0.34, '#96673f'); for (const x of [-16.5, -4.4, 5.2, 16.5]) B(g, x, RZ, 0.3, 1.7, 0.24, 1, '#7c5231');
  const railSpot = (part, i, n) => { const [a, b] = RAIL[part], gap = Math.min(1.08, (b - a - 0.9) / Math.max(1, n)); return [a + 0.75 + gap * i, 0.24, RZ]; };
  const signs = { onTime: plate(s, 'On time', [(RAIL.onTime[0] + RAIL.onTime[1]) / 2, -0.6, RZ + 1], 'rail'), late: plate(s, 'Late', [(RAIL.late[0] + RAIL.late[1]) / 2, -0.6, RZ + 1], 'rail'), home: plate(s, 'Left at home', [(RAIL.home[0] + RAIL.home[1]) / 2, -0.6, RZ + 1], 'rail') };
  // the names of the places on the model (repair 1 Dec 2026: the Clock tower name sits higher and the School name lower, so the two never overlap)
  const names = [['River homes', 6.6, 5.4, 2], ['River homes', 5.6, 18.8, 1.9], ['Shops', 5.6, 9, 1.5], ['Clock tower', 12, 10, 4.2], ['School', 15.8, 6.4, 1.6], ['Hospital', 17.5, 2.6, 3.1], ['Offices', 24.2, 8.6, 1.3], ['Park', 10.6, 17.6, 1.2], ['Garage', 16.4, 13.8, 1.5], ['Far homes', 18, 18.5, 2]]
    .map(([t, c, r, y]) => plate(s, t, [X(c), BY + y, Z(r)], 'name'));

  // the views. The table view shows the whole table with a margin, and the wall clock whole
  const VIEWS = { table: { eye: [0, 19.4, 33.8], at: [0, 1.2, -1], fov: 36 }, rail: { eye: [0, 12.5, 35.5], at: [0, 1.9, 2], fov: 34 }, west: { eye: [-5, 20, 25], at: [-4, 0.4, 1], fov: 38 } };
  Object.assign(s, VIEWS.table);
  return { s, g, stops, pegs, bus, seat, hop, setPin, showMarks, lightPaths, setRibbon, setClock, ring, mood, lineMat, edit, thereSpot, queueSpot, railSpot, doorOf, signs, names, VIEWS, X, Z };
}
