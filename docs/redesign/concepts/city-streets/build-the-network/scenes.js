// Posed still pictures for the seven wireframe screens of "Build the Network" (City Streets). Open scenes.html?s=1 to ?s=7.
// The place is the planning room of the bus depot: a wooden model of the district on a table, in lamplight, early on a dry autumn morning.
// The model follows the district in ../opening-and-recap/outline.md. It uses the level kit's blocks, stage and lighting unchanged.
// There is no game logic here. Every word on a sign is a placeholder.
import { THREE, B, blk, group, fig, place, frame, M, FAMILY, SHIRTS, texBox, wallMat, tileMat } from '../../level-kit/blocks.js';
import { newScene, setScene, start, glowMarks, plate } from '../../level-kit/stage.js';

const N = Math.max(1, Math.min(7, +new URLSearchParams(location.search).get('s') || 1));
const RED = '#e5412f', LINE = RED, WOOD = '#b98352', SKINW = '#f8e0bc';
const raw = { raw: true };

const s = newScene(26, { sun: [5, 36, 15], sunColour: '#fff0d8', sunPower: 3.1, skyLight: '#ffe0bd', groundLight: '#8a6748', lightPower: 0.95, haze: 0 });
const g = s.g; s.scene.background = new THREE.Color('#3a2c2a'); s.still = true; s.minAspect = 1.7; s.bloom = 0.55;

// ---- the room: floor, back wall, the big depot window with the dawn and the bus outside, and the clock ---------------------------------
const FLOOR = -6.2;
texBox(g, 0, 0, 120, 90, FLOOR - 1, 1, tileMat('board', '#8a6243'), 6, 6);
B(g, 0, -18, 120, 1, FLOOR, 40, '#e3cfa6'); B(g, 34, 0, 1, 90, FLOOR, 40, '#dcc79c'); B(g, 0, -17.4, 120, 0.3, FLOOR, 3.2, '#7c5a41');
{ const dawn = (c) => new THREE.MeshBasicMaterial({ color: c });
  blk(g, -13, -17.45, 24, 0.2, 1, 5, '#ffcf9a', { shadow: false, mat: dawn('#ffd3a0') }); blk(g, -13, -17.45, 24, 0.2, 6, 4, '#f7b3a4', { shadow: false, mat: dawn('#f6b0a6') }); blk(g, -13, -17.45, 24, 0.2, 10, 4, '#b9a6cf', { shadow: false, mat: dawn('#b7a3d0') });
  // a second window in the side wall, with the same dawn
  blk(g, 33.4, 0, 0.2, 30, 1, 5, '#ffd3a0', { shadow: false, mat: dawn('#ffd3a0') }); blk(g, 33.4, 0, 0.2, 30, 6, 4, '#f6b0a6', { shadow: false, mat: dawn('#f6b0a6') }); blk(g, 33.4, 0, 0.2, 30, 10, 6, '#b7a3d0', { shadow: false, mat: dawn('#b7a3d0') });
  for (const z of [-15.2, -5, 5, 15.2]) B(g, 33.1, z, 0.5, 0.7, 0.6, 16, '#5c4332'); B(g, 33.1, 0, 0.5, 31, 0.3, 0.7, '#5c4332'); B(g, 32.9, 0, 1, 31.4, 0, 0.5, '#6b4d39');
  // the electric bus outside, waiting
  blk(g, -17, -17.3, 13, 0.2, 1, 6.4, '#1f8a55', { shadow: false, mat: dawn('#1f8a55') }); blk(g, -17, -17.2, 13, 0.2, 5.2, 0.7, '#f4ead2', { shadow: false, mat: dawn('#f4ead2') });
  for (let k = 0; k < 4; k++) blk(g, -21.6 + k * 3.1, -17.2, 2.4, 0.2, 2.9, 2, '#ffe9a8', { shadow: false, mat: dawn('#fff0b8') });
  for (const x of [-25.2, -13, -0.8]) B(g, x, -17.1, 0.7, 0.5, 0.6, 14, '#5c4332'); for (const y of [0.4, 14]) B(g, -13, -17.1, 25.2, 0.5, y, 0.7, '#5c4332'); B(g, -13, -16.9, 25.6, 1, 0, 0.5, '#6b4d39'); }
// figures on a dark panel, for the wall clock and for the time on a photograph
const figures = (text) => { const c = document.createElement('canvas'); c.width = 512; c.height = 200; const x = c.getContext('2d'); x.fillStyle = '#141c2b'; x.fillRect(0, 0, 512, 200); x.fillStyle = '#ffe58a'; x.font = '800 150px ui-monospace, Menlo, Consolas, monospace'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(text, 256, 108); const tx = new THREE.CanvasTexture(c); tx.colorSpace = THREE.SRGBColorSpace; return new THREE.MeshBasicMaterial({ map: tx }); };
// the wall clock shows the time as figures. With bell: true a sign under it says when the bell rings
function clock(text, bell) { B(g, 14, -17.3, 8, 0.5, 4.5, 3.7, '#2b3a55'); blk(g, 14, -17, 7.2, 0.14, 4.9, 2.9, '#141c2b', { shadow: false, mat: figures(text) }); if (bell) plate(s, 'The bell rings at 08:45', [14, 3.5, -16.9], 'name'); }

// ---- the people round the table -------------------------------------------------------------------------------------------------------
const K = 5.6, far = false;
fig(g, -11.6, FLOOR, -12.8, { ...FAMILY[1], k: K * FAMILY[1].k, turn: 0.25, head: 0.1 });
fig(g, -6.6, FLOOR, -12.2, { ...FAMILY[0], k: K * 1.02, turn: 0.1, arms: ['fwd', 'down'] });
fig(g, -1.6, FLOOR, -13, { ...FAMILY[2], k: K * FAMILY[2].k, turn: -0.1, arms: ['down', 'up'] });
fig(g, far ? 15 : 5.4, FLOOR, far ? -13.5 : -12.8, { k: K * 1.3, shirt: '#2b4a7a', legs: '#1f2a44', skin: '#c98d5e', hair: '#3a2a1c', cap: '#1f2a44', turn: far ? -1 : -0.2, arms: ['fwd', 'down'] });

// ---- the table and the wooden model ------------------------------------------------------------------------------------------------------
texBox(g, 0, 0.6, 35.4, 19.6, -1.1, 1, tileMat('board', '#b07a4c'), 5, 5); for (const x of [-16, 16]) for (const z of [-7.6, 8.8]) B(g, x, z, 1.2, 1.2, FLOOR, 6.5, '#8a5e3c');
B(g, 0, 0, 32.6, 15.6, -0.1, 0.22, '#c7dc98');                                                     // the painted board
const ROAD = '#f3e7cc', road = (x, z, w, d) => B(g, x, z, w, d, 0.12, 0.05, ROAD, { shadow: false });
B(g, -14.9, 0, 2.3, 15.6, 0.12, 0.06, '#54ace0'); B(g, -14.9, 0, 3, 2, 0.12, 0.3, '#c9975f'); for (const z of [-0.95, 0.95]) B(g, -14.9, z, 3, 0.14, 0.4, 0.3, '#8a5e3c');   // the river and the bridge
road(0.6, 0, 28.6, 1.7); road(-1, 0, 1.2, 15.5); road(6, -2.9, 1.1, 5.8); road(8.4, -5.3, 4.8, 1.1); road(12.6, 2.4, 1.1, 4.8); road(8.9, 4.3, 8.5, 1.1);
// a home with a stepped tiled roof and a coloured door, facing the camera
const DOORS = ['#3f78b5', '#e9ad1c', '#2e9b5a', '#8a5fc2', '#e0503a', '#16a3a3'];
function home(x, z, k) { const h = group(g, x, 0.12, z); B(h, 0, 0, 1.4, 1.2, 0, 1.15, '#fbf1dc'); B(h, 0, 0, 1.6, 1.4, 1.15, 0.24, '#c9683f'); B(h, 0, 0, 1, 0.8, 1.39, 0.24, '#b85a34'); B(h, -0.3, 0.61, 0.34, 0.04, 0, 0.7, DOORS[k % 6], NO); B(h, 0.32, 0.61, 0.38, 0.04, 0.5, 0.38, '#8fd0f0', NO); }
const NO = { shadow: false };
[-12.5, -11, -9.5].forEach((x, k) => { home(x, -3.5, k); home(x, 2.9, k + 3); });
[5.6, 7.2, 8.8].forEach((x, k) => home(x, 5.75, k + 1));
// the shops, with striped awnings towards the street
const SHOP = ['#f4b6a0', '#a9d6e8', '#f6dd8a', '#c5e0a4', '#e3c2e8'];
for (let k = 0; k < 4; k++) for (const sd of [-1, 1]) { const x = -8.1 + k * 1.55, sh = group(g, x, 0.12, sd * 2.05); B(sh, 0, 0, 1.4, 1.3, 0, sd < 0 ? 1.25 : 1, SHOP[(k + (sd > 0 ? 2 : 0)) % 5]); for (let j = 0; j < 4; j++) B(sh, -0.525 + j * 0.35, -sd * 0.8, 0.35, 0.45, sd < 0 ? 0.8 : 0.66, 0.1, j % 2 ? '#fffaf0' : ['#e5412f', '#2e9b5a', '#3f78b5', '#e9ad1c'][k]); if (sd < 0) B(sh, 0, 0.66, 0.8, 0.04, 0.1, 0.55, '#8fd0f0', NO); }
// the clock tower at the crossroads
{ const t = group(g, -2.15, 0.12, -1.75); B(t, 0, 0, 1.05, 1.05, 0, 3.3, '#e6dcc6'); B(t, 0, 0, 1.3, 1.3, 3.3, 0.22, '#2b3a55'); B(t, 0, 0, 0.8, 0.8, 3.52, 0.35, '#2b3a55'); B(t, 0, 0, 0.35, 0.35, 3.87, 0.4, '#e9ad1c'); B(t, 0, 0.54, 0.74, 0.04, 2.3, 0.74, '#fffaf0', NO); B(t, 0, 0.57, 0.08, 0.03, 2.67, 0.3, '#1f2a44', NO); B(t, 0.1, 0.57, 0.26, 0.03, 2.63, 0.08, '#1f2a44', NO); }
// the school: red brick, with a yellow bell tower and a playground
{ const t = group(g, 3.1, 0.12, -5.9); texBox(t, 0.3, 0, 3.2, 1.6, 0, 1.5, wallMat('brick'), 1, 0.5); B(t, 0.3, 0, 3.4, 1.8, 1.5, 0.25, '#8a4a36'); for (let k = 0; k < 3; k++) B(t, -0.7 + k * 1, 0.81, 0.5, 0.04, 0.6, 0.55, '#8fd0f0', NO);
  texBox(t, -1.9, 0, 0.9, 0.9, 0, 2.5, wallMat('brick'), 1, 0.5); B(t, -1.9, 0, 1.1, 1.1, 2.5, 0.2, '#e9ad1c'); B(t, -1.9, 0, 0.7, 0.7, 2.7, 0.5, '#f6c42e'); B(t, -1.9, 0, 0.3, 0.3, 3.2, 0.3, '#e9ad1c'); B(g, 2.6, -3.9, 4.6, 1.5, 0.12, 0.05, '#e9c98a', NO); }
// the park: grass, a pond, a bandstand and autumn trees
{ texBox(g, -4.6, 5.4, 5.4, 3.7, 0.12, 0.08, tileMat('grass', '#6cc24f'), 1.5, 1.5); B(g, -5.9, 5.7, 1.6, 1.2, 0.2, 0.05, '#54ace0', NO);
  const b = group(g, -3.1, 0.2, 6); B(b, 0, 0, 1.3, 1.3, 0, 0.2, '#fffaf0'); for (const [x, z] of [[-0.5, -0.5], [0.5, -0.5], [-0.5, 0.5], [0.5, 0.5]]) B(b, x, z, 0.12, 0.12, 0.2, 0.8, '#fffaf0'); B(b, 0, 0, 1.5, 1.5, 1, 0.18, '#e5412f'); B(b, 0, 0, 0.9, 0.9, 1.18, 0.18, '#c2482f');
  [[-6.8, 4.1, 0], [-2.4, 4.1, 1], [-4.6, 6.8, 2], [-6.9, 6.8, 0]].forEach(([x, z, k]) => { B(g, x, z, 0.22, 0.22, 0.2, 0.7, '#7a5230'); B(g, x, z, 0.95, 0.95, 0.9, 0.85, ['#ea8a2a', '#e2b21f', '#d9622a'][k], { tex: 'leaf' }); }); }
// the work district: tall blue-green glass buildings with stepped tops
[[7.9, -2.3, 4.6], [9.7, -2.5, 3.6], [8.8, -3.9, 5.4]].forEach(([x, z, h], k) => { const t = group(g, x, 0.12, z), c = ['#6fe0d6', '#7fd6ee', '#63c4e6'][k]; B(t, 0, 0, 1.5, 1.3, 0, h, c, { tex: 'pane' }); for (let y = 0.7; y < h - 0.3; y += 0.9) B(t, 0, 0, 1.56, 1.36, y, 0.12, '#e9fbff', NO); B(t, 0, 0, 1.1, 0.95, h, 0.5, c, { tex: 'pane' }); B(t, 0, 0, 0.6, 0.5, h + 0.5, 0.4, '#3aa0b8'); });
// the hospital on its small rise, white with a large blue H sign
{ B(g, 12.9, -5.5, 5.4, 3.6, 0.12, 0.5, '#a9cf7c'); const t = group(g, 13.1, 0.62, -5.9); B(t, 0, 0, 3.4, 1.7, 0, 1.7, '#fffaf2'); B(t, 0, 0, 3.6, 1.9, 1.7, 0.18, '#d9e3ea'); for (const x of [-1.3, -0.55]) for (const y of [0.3, 1]) B(t, x, 0.86, 0.55, 0.04, y, 0.45, '#8fd0f0', NO);
  B(t, 0.75, 0.88, 1.15, 0.08, 0.25, 1.3, '#1f63c9'); const W = new THREE.MeshBasicMaterial({ color: '#ffffff' }); for (const x of [0.45, 1.05]) blk(t, x, 0.94, 0.2, 0.04, 0.42, 0.96, '#fff', { shadow: false, mat: W }); blk(t, 0.75, 0.94, 0.5, 0.04, 0.8, 0.2, '#fff', { shadow: false, mat: W }); }
// the rail along the front of the table
B(g, 0, 9.35, 34, 1.5, -0.1, 0.34, '#96673f');

// ---- peg people, stop pins, the ribbon and the toy bus ---------------------------------------------------------------------------------
const INK = new THREE.MeshBasicMaterial({ color: '#1f2a44' });
// a wooden peg person about 1.6 high. arms: 'up' (arrived), 'down' (waiting), 'out' (one arm towards something)
function peg(parent, x, z, o = {}) { const p = group(parent, x, o.y ?? 0.14, z); p.scale.setScalar(o.k || 1.35); p.rotation.y = o.turn || 0; const c = o.c || SHIRTS[0];
  B(p, 0, 0, 0.56, 0.5, 0, 0.78, c); B(p, 0, 0, 0.5, 0.48, 0.78, 0.48, SKINW); B(p, 0, -0.02, 0.56, 0.52, 1.18, 0.14, o.hair || '#6b4426');
  for (const e of [-1, 1]) blk(p, e * 0.12, 0.245, 0.09, 0.02, 0.98, 0.11, '#1f2a44', { shadow: false, mat: INK });
  if (o.cross) { B(p, 0, 0.255, 0.3, 0.02, 0.32, 0.1, '#e5412f', NO); B(p, 0, 0.255, 0.1, 0.02, 0.22, 0.3, '#e5412f', NO); }
  for (const e of [-1, 1]) { const a = o.arms || 'down'; if (a === 'up' || (a === 'out' && e > 0)) { B(p, e * 0.4, 0, 0.17, 0.18, 0.5, 0.92, c); B(p, e * 0.4, 0, 0.2, 0.2, 1.42, 0.22, SKINW); } else B(p, e * 0.36, 0, 0.16, 0.18, 0.12, 0.6, c); }
  return p; }
function pin(x, z, o = {}) { const p = group(g, x, o.y ?? 0.14, z); p.scale.setScalar(1.2); B(p, 0, 0, 0.42, 0.42, 0, 0.14, '#b8892c'); B(p, 0, 0, 0.14, 0.14, 0, 2.3, '#d9aa3c'); B(p, 0, 0, 0.26, 0.26, 2.3, 0.26, '#f0c24a'); B(p, 0.56, 0, 1, 0.08, 1.55, 0.7, o.c || LINE, raw); if (o.lie) { p.rotation.z = Math.PI / 2 - 0.04; p.rotation.y = 0.2; } return p; }
const rib = (x0, z0, x1, z1) => B(g, (x0 + x1) / 2, (z0 + z1) / 2, Math.abs(x1 - x0) + 0.6, Math.abs(z1 - z0) + 0.6, 0.17, 0.07, LINE, raw);
// the toy bus: open on top, so that the peg people riding in it can be seen
function bus(x, z, riders = [], turn = 0) { const b = group(g, x, 0.17, z); b.rotation.y = turn; for (const [wx, wz] of [[-0.85, -0.5], [0.85, -0.5], [-0.85, 0.5], [0.85, 0.5]]) B(b, wx, wz, 0.5, 0.2, 0, 0.5, '#1f2a44'); B(b, 0, 0, 2.9, 1.05, 0.22, 0.62, '#22a660'); B(b, 0, 0, 2.9, 1.07, 0.5, 0.14, '#fff6dc', NO); B(b, 1.4, 0, 0.14, 0.8, 0.84, 0.5, '#bfe6f5'); for (const e of [-1, 1]) B(b, 0, e * 0.5, 2.9, 0.06, 0.84, 0.22, '#1a8a50'); B(b, -1.42, 0, 0.06, 1.05, 0.84, 0.22, '#1a8a50'); B(b, 1.47, 0.3, 0.06, 0.22, 0.4, 0.16, '#ffe98a', NO); B(b, 1.47, -0.3, 0.06, 0.22, 0.4, 0.16, '#ffe98a', NO);
  riders.forEach((o, i) => peg(b, 0.85 - i * 0.55, i % 2 ? 0.2 : -0.2, { ...o, y: 0.45, k: 0.9, turn: Math.PI / 2 })); return b; }
const mark = (x, z, w = 1.5, d = 1.5) => glowMarks(place(g, x, z, w, d, 0.16));

// the twelve travellers. The first ten live at the river homes and the last two at the far homes
const P = [{ c: '#3f78b5' }, { c: '#e9ad1c', hair: '#1f2a44' }, { c: '#ffffff', cross: true, hair: '#3f78b5' }, { c: '#8a5fc2' }, { c: '#16a3a3', hair: '#b5553a' }, { c: '#e0503a', hair: '#1f2a44' }, { c: '#2e9b5a' }, { c: '#c98a5a', hair: '#e2b04a' }, { c: '#3f78b5', hair: '#b5553a' }, { c: '#8a5fc2', hair: '#1f2a44' }, { c: '#e9762a', hair: '#1f2a44' }, { c: '#d94f8a' }];
const HOME = [...[0, 1, 2, 3, 4].map((k) => [-13 + k * 0.92, k === 2 ? -1.3 : -2.25]), ...[0, 1, 2, 3, 4].map((k) => [-13 + k * 0.92, 4.2]), [6.4, 7.05], [8, 7.05]];
// where each one must be: the school (0, 1, 3, 5), the hospital (2), the work district (6, 7, 10, 11), the shops (4, 8) and the park (9)
const THERE = [[1.5, -3.9], [2.5, -3.9], [11.85, -4.4, 0.62], [3.5, -3.9], [-9.6, -1.5], [4.5, -3.9], [8.1, -1.25], [9, -1.25], [-9.6, 1.4], [-4.3, 4.3], [9.9, -1.25], [10.8, -1.25]];
const atHome = (i, o = {}) => peg(g, HOME[i][0], HOME[i][1], { ...P[i], ...o });
const there = (i, o = {}) => peg(g, THERE[i][0], THERE[i][1], { ...P[i], arms: 'up', y: THERE[i][2] ?? 0.14, ...o });
const STOP = { river: [-10, 0.62], shops: [-5.8, 0.62], clock: [-2.3, 0.62], work: [13.7, 0.62], far: [10.3, 4.9], school: [-1, -3.1], park: [-1.9, 2.9], hosp: [6.9, -4.2] };
const pinAt = (name) => pin(...STOP[name]);
const sign = (text, pos, cls) => plate(s, text, pos, cls);
const names = () => { sign('River homes', [-11, 2.6, -3.5], 'name'); sign('Shops', [-5.8, 2.2, -2.2], 'name'); sign('School', [3.4, 3.1, -5.9], 'name'); sign('Hospital', [13.1, 3.6, -5.9], 'name'); sign('Work', [8.8, 6.6, -3.9], 'name'); sign('Park', [-4.6, 1.9, 5.5], 'name'); sign('Far homes', [7.2, 2.5, 5.75], 'name'); };

// the views
const TABLE = { eye: [0, 16.5, 25.2], at: [0, 1.2, 0.3], fov: 43 };
Object.assign(s, TABLE);

const SHORT = () => { rib(-10, 0, 13.7, 0); ['river', 'shops', 'clock', 'work'].forEach(pinAt); };
// the longer route keeps every stop of the short one and adds the far homes, down the long road and back
const LONG = () => { SHORT(); rib(12.6, 0, 12.6, 4.3); rib(12.6, 4.3, 10.3, 4.3); pinAt('far'); };
const ONTIME = [0, 1, 3, 5, 4, 8, 9], LATE = [6, 7, 2, 10, 11];   // on the longer route the people who ride to the last stop arrive after the bell
const RAILVIEW = { eye: [0, 17.5, 27.5], at: [0, 0.6, 1.4], fov: 43 };

if (N === 1) { clock('07:45'); for (let i = 0; i < 12; i++) atHome(i); mark(HOME[2][0], HOME[2][1], 1.5, 1.5); names();
  // the thread from the nurse to the hospital
  const a = [HOME[2][0], 1.9, HOME[2][1]], b = [12.1, 2.6, -4.6]; for (let k = 1; k < 30; k++) { const t = k / 30, y = a[1] + (b[1] - a[1]) * t + Math.sin(t * Math.PI) * 2.2; blk(g, a[0] + (b[0] - a[0]) * t, a[2] + (b[2] - a[2]) * t, 0.3, 0.3, y, 0.3, '#fff', { shadow: false, mat: new THREE.MeshBasicMaterial({ color: '#fffdf2' }) }); } }
if (N === 2) { clock('07:45'); for (let i = 0; i < 12; i++) atHome(i); SHORT(); bus(-11.9, 0); names(); }
if (N === 3) { clock('08:20', true); SHORT(); bus(3.2, 0, [P[2], P[6], P[7]]);
  there(4); there(8); peg(g, -1, -1.6, { ...P[0], turn: Math.PI }); peg(g, -1, -2.6, { ...P[1], turn: Math.PI }); peg(g, -1, -3.6, { ...P[5], turn: Math.PI }); peg(g, -0.4, -0.75, { ...P[3], turn: 2.6 }); peg(g, -1.6, 1.7, P[9]);
  atHome(10); atHome(11); }
if (N === 4) { clock('08:40', true); SHORT(); bus(14.4, 0); for (let i = 0; i < 10; i++) there(i);
  for (const i of [10, 11]) { atHome(i, { turn: 0.5 }); mark(HOME[i][0], HOME[i][1], 1.25, 1.25); } }
if (N === 5) { clock('07:45'); for (let i = 0; i < 10; i++) atHome(i); SHORT(); rib(12.6, 0, 12.6, 4.3); rib(12.6, 4.3, 10.3, 4.3);
  ['school', 'park', 'hosp', 'far'].forEach((n) => mark(STOP[n][0], STOP[n][1], 1.5, 1.5));
  pin(STOP.far[0], STOP.far[1], { y: 1.5 }); peg(g, 9.4, 6.5, { ...P[10], arms: 'out', turn: 0.6 }); peg(g, 10.6, 6.6, { ...P[11], arms: 'out', turn: 0.2 });
  const ptr = sign('', [STOP.far[0] + 0.1, 1.55, STOP.far[1]], 'ptr'); ptr.el.innerHTML = '<svg width="34" height="44" viewBox="0 0 17 22"><path d="M1 1v15l4-3.4 3.4 7 3-1.4-3.4-7H13z" fill="#fff" stroke="#1f2a44" stroke-width="1.6" stroke-linejoin="round"/></svg>'; }
// the photograph of the first morning, pinned up on the wall
const photo = () => { const ph = group(g, 21.5, 3.4, -17.3); B(ph, 0, 0, 6.2, 0.3, 0, 4.2, '#fffaf0'); B(ph, 0, 0.2, 5.4, 0.1, 0.9, 2.9, '#c7dc98', NO); B(ph, -0.2, 0.28, 4.2, 0.06, 2.2, 0.24, RED, raw); B(ph, 0.4, 0.28, 1.4, 0.06, 1.2, 0.4, '#c9683f', NO); B(ph, 0, 0.3, 0.4, 0.2, 3.9, 0.4, '#e5412f'); sign('First morning', [21.5, 3.3, -16.9], 'name'); };
if (N === 6) { clock('08:55', true); LONG(); bus(14.4, 0); photo(); Object.assign(s, RAILVIEW);
  ONTIME.forEach((i, k) => peg(g, -13.4 + k * 1.3, 9.35, { ...P[i], arms: 'up', y: 0.24 })); LATE.forEach((i, k) => peg(g, 1.1 + k * 1.25, 9.35, { ...P[i], y: 0.24 }));
  for (const x of [-14.6, 0, 7.3, 14.6]) B(g, x, 9.35, 0.3, 1.5, 0.24, 1.1, '#7c5231');
  sign('On time', [-7.3, -1, 10.45], 'rail on'); sign('Late', [3.65, -1, 10.45], 'rail'); sign('Left at home', [10.95, -1, 10.45], 'rail'); }
// two photographs stand side by side on the rail, one for each morning: its stop pins, the time the bus reached the last stop, and the people in their three groups
function board(cx, title, flags, time, groups) { const b = group(g, cx, 0.24, 9.5), W = 15.2;
  glowMarks(frame(g, cx, 0.2, 9.3, W + 0.7, 5.5, true, { fill: 1, d: 0.12 })); B(b, 0, 0, W, 0.3, 0, 5, '#fffaf0');
  for (let k = 0; k < flags; k++) { B(b, -6.9 + k * 0.95, 0.2, 0.1, 0.1, 3.5, 1.1, '#d9aa3c'); B(b, -6.62 + k * 0.95, 0.2, 0.5, 0.06, 4.15, 0.4, RED, raw); }
  blk(b, 5.3, 0.2, 3.6, 0.1, 3.45, 1.25, '#141c2b', { shadow: false, mat: figures(time) }); sign(title, [cx + 0.6, 3.85, 9.8], 'rail');
  const X = [[-7.3, -0.5], [-0.3, 3.6], [3.8, 7.3]], H = ['On time', 'Late', 'Left at home'];
  X.forEach(([x0, x1], n) => { B(b, (x0 + x1) / 2, 0.18, x1 - x0, 0.08, 0.25, 2.2, '#efdfbb', NO); B(b, (x0 + x1) / 2, 0.45, x1 - x0, 0.6, 0.25, 0.1, '#96673f'); sign(H[n], [cx + (x0 + x1) / 2, 2.75, 9.8], 'name');
    groups[n].forEach((i, k) => peg(b, x0 + 0.42 + k * 0.66, 0.5, { ...P[i], y: 0.35, k: 0.8, arms: n ? 'down' : 'up' })); }); }
if (N === 7) { clock('09:00', true); LONG(); bus(14.4, 0); Object.assign(s, RAILVIEW);
  board(-8.1, 'The short route', 4, '08:40', [[0, 1, 2, 3, 4, 5, 6, 7, 8, 9], [], [10, 11]]); board(8.1, 'The route to the far homes', 5, '08:55', [ONTIME, LATE, []]); }

setScene(s); start(); window.ready = true;
