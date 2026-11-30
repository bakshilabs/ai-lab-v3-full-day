// City Streets, the surprise event: posed still pictures for the wireframe screens (30 Nov 2026).
// scenes.html?s=N poses the park gate for screen N (1 to 7). There is no game logic here. The kit's blocks, stage and lighting are used unchanged.
// The place follows the district in opening-and-recap/outline.md: the park road, one block south of the crossroads, looking east,
// with the shops and the clock tower to the north, the work district ahead and the far homes at the end of their long road.
import { THREE, B, blk, group, fig, frame, place, texBox, tileMat, FAMILY, SHIRTS, SKIN, HAIR, hash, dimLeaves } from '../../level-kit/blocks.js';
import { newScene, setScene, start, drawSky, hot, glowMarks, QS } from '../../level-kit/stage.js';

const N = Math.max(1, Math.min(7, +QS.get('s') || 1));
// what each screen shows: the hour, how many of the six far windows are lit, and what is in the road
const POSE = {
  1: { deep: 0.0, time: [9, 0], lit: 3, cam: 'wide' },
  2: { deep: 0.85, time: [11, 0], lit: 2, cam: 'wide', queue: 1, cars: 1 },
  3: { deep: 0.7, time: [9, 0], lit: 3, cam: 'board', queue: 0.4, mark: 'board', route: 1 },
  4: { deep: 0.7, time: [9, 0], lit: 3, cam: 'wide', posts: 1, lanterns: 1, walkers: 1, mark: 'posts' },
  5: { deep: 0.7, time: [9, 0], lit: 3, cam: 'bay', posts: 1, lanterns: 1, walkers: 0.5, shuttleOut: 1, mark: 'sign' },
  6: { deep: 0.85, time: [9, 30], lit: 6, cam: 'wide', posts: 1, lanterns: 1, walkers: 1, buses: 3, shuttlesGone: 1, route: 1 },
  7: { deep: 0.85, time: [9, 30], lit: 6, cam: 'cards', posts: 1, lanterns: 1, walkers: 0.4, buses: 1, shuttlesGone: 1, cards: 1, mark: 'card' },
}[N];
const CAMS = { wide: { eye: [-19, 3.4, -0.6], at: [14, 4.3, 2.2], fov: 52 }, board: { eye: [-11.3, 2.0, 8.5], at: [-5.2, 2.15, 6.9], fov: 46 },
  bay: { eye: [-1.2, 2.5, -0.6], at: [6.4, 1.7, 6.6], fov: 46 }, cards: { eye: [-12.1, 2.0, 8.5], at: [-5.2, 3.35, 6.9], fov: 52 } };

const lamp = (hex, k = 1.5, fog = true) => new THREE.MeshBasicMaterial({ color: hot(hex, k), fog });
const WARM = '#ffcf7a', DARKWIN = '#27324f';
const s = newScene(46, { sun: [-26, 34, 30], tx: 8, sunColour: '#b6c6ff', sunPower: 1.5, skyLight: '#93a6ea', groundLight: '#6a6078', lightPower: 1.55, haze: 0.0055 });
const g = s.g; s.scene.fog.color.copy(drawSky(1, POSE.deep)); Object.assign(s, CAMS[POSE.cam], { still: true, minAspect: 1.2, bloom: 0.62, ao: 0.8 });
const light = (x, y, z, power = 40, hex = '#ffc47a', far = 26) => { const l = new THREE.PointLight(hex, power, far, 1.6); l.position.set(x, y, z); g.add(l); return l; };

// ---- the ground, the road and the pavements ---------------------------------------------------------------------------------------------
B(g, 20, 0, 260, 200, -1, 1, '#3f6b45');
texBox(g, 25, 0, 130, 8.4, 0, 0.06, tileMat('pave', '#5b6072'), 3, 3);                                    // the park road
for (let x = -36; x < 60; x += 5) B(g, x, 0, 2.2, 0.22, 0.06, 0.03, '#e9e4d2', { shadow: false });
texBox(g, 25, 7.0, 130, 5.6, 0, 0.22, tileMat('pave', '#cbbfa8'), 2.4, 2.4);                              // the pavement on the park side
texBox(g, 25, -6.6, 130, 4.8, 0, 0.22, tileMat('pave', '#cbbfa8'), 2.4, 2.4);                             // the pavement on the shops side

// ---- the shops and the clock tower to the north ------------------------------------------------------------------------------------------
const WALLS = ['#e7d2b0', '#d9a58a', '#c9d6c2', '#e2c98f', '#c8b8d6', '#d6b79a'], AWN = ['#d2553a', '#3f78b5', '#2e9b5a', '#e9ad1c'];
// Above the shop fronts rise the tall plain blocks of car town, six to ten floors, with rows of small windows, a few of them lit (owner, 30 Nov 2026).
// The two blocks in front of the clock tower are kept low, so that the clock can be read from the park gate.
const SANDS = ['#a79c86', '#978d7c', '#b6ab95', '#9a917f', '#aaa08b'], WLIT = lamp('#ffd68a', 1.3), WDARK = lamp('#3a4868', 1);
function tall(x, z, w, d, y0, floors, k, wins = true) { const H = floors * 2.5; B(g, x, z, w, d, y0, H, SANDS[k % 5], { raw: true }); B(g, x, z, w * 0.5, d * 0.5, y0 + H, 1.2, '#8a8272', { raw: true });
  if (wins) for (let f = 0; f < floors; f++) for (let j = 0; j < 4; j++) { const lit = hash(k * 7 + f, j * 3 + 1) > 0.72; blk(g, x - w / 2 + (j + 0.5) * (w / 4), z + d / 2 + 0.05, 0.95, 0.1, y0 + f * 2.5 + 0.7, 1.3, '#fff', { mat: lit ? WLIT : WDARK, shadow: false }); if (k === 0) blk(g, x - w / 2 - 0.05, z - d / 2 + (j + 0.5) * (d / 4), 0.1, 0.95, y0 + f * 2.5 + 0.7, 1.3, '#fff', { mat: hash(f, j + 9) > 0.7 ? WLIT : WDARK, shadow: false }); } }
for (let k = 0; k < 9; k++) { if (k === 6) continue; const x = -26 + k * 8.2, h = 6 + Math.floor(hash(k, 3) * 3) * 1.4; tall(x, -14.3, 7.8, 8.4, h + 0.5, k === 4 || k === 5 ? 1 : 6 + Math.floor(hash(k, 17) * 5), k);
  B(g, x, -13.5, 7.8, 9, 0, h, WALLS[k % 6]); B(g, x, -13.5, 8.2, 9.4, h, 0.5, '#8a6a58'); B(g, x, -13.5, 6.6, 7.8, h + 0.5, 0.6, '#7a5d4e');
  B(g, x, -8.4, 7.4, 1.6, 2.9, 0.3, AWN[k % 4]); B(g, x, -7.8, 7.4, 0.5, 2.6, 0.3, '#f4ead6');
  B(g, x, -8.95, 5.6, 0.14, 0.5, 2.1, '#ffd9a0', { mat: lamp(k % 3 === 1 ? '#ffd9a0' : '#6d7391', k % 3 === 1 ? 1.15 : 0.8), shadow: false });
  for (const dx of [-2, 2]) B(g, x + dx, -8.95, 1.5, 0.14, 3.9, 1.5, DARKWIN, { mat: lamp(hash(k, dx) > 0.6 ? WARM : '#33405f', hash(k, dx) > 0.6 ? 1.2 : 1), shadow: false }); }
// the clock tower stands on the corner of the crossroads, one block north, and can be seen from everywhere
for (let k = 0; k < 9; k++) tall(-34 + k * 11, -27, 10.4, 10, 0, 9 + Math.floor(hash(k, 41) * 5), k + 2, false); for (let k = 0; k < 4; k++) tall(-40 + k * 3 - 6, 22 + k * 14, 12, 12, 0, 8 + k, k + 1, false);
const tower = group(g, 23.2, 0, -13.2); B(tower, 0, 0, 6, 6, 0, 18.5, '#e2d3b4'); B(tower, 0, 0, 6.8, 6.8, 11.4, 0.6, '#b89b78'); B(tower, 0, 0, 7, 7, 18.5, 0.8, '#2f8f86'); B(tower, 0, 0, 5.4, 5.4, 19.3, 1.4, '#2a7f78'); B(tower, 0, 0, 3.6, 3.6, 20.7, 1.4, '#25706a'); B(tower, 0, 0, 1.6, 1.6, 22.1, 1.6, '#e9ad1c');
function clockFace(parent, x, y, z, turn, [hour, minute]) { const f = group(parent, x, y, z); f.rotation.y = turn; const R = 2.3, INK = new THREE.MeshBasicMaterial({ color: '#1f2a44' });
  blk(f, 0, 0, R * 2 + 0.7, 0.2, -R - 0.35, R * 2 + 0.7, '#1f2a44', { mat: INK, shadow: false }); blk(f, 0, 0.1, R * 2, 0.2, -R, R * 2, '#fff', { mat: lamp('#fff3d2', 1.25, false), shadow: false });
  for (let k = 0; k < 12; k++) { const a = k / 12 * Math.PI * 2, t = group(f, Math.sin(a) * R * 0.84, Math.cos(a) * R * 0.84, 0.22); t.rotation.z = -a; blk(t, 0, 0, k % 3 ? 0.14 : 0.24, 0.06, -0.2, 0.4, '#1f2a44', { mat: INK, shadow: false }); }
  const hand = (a, len, w) => { const h = group(f, 0, 0, 0.3); h.rotation.z = -a; blk(h, 0, 0, w, 0.1, -0.2, len, '#1f2a44', { mat: INK, shadow: false }); };
  hand((hour % 12 + minute / 60) / 12 * Math.PI * 2, R * 0.55, 0.42); hand(minute / 60 * Math.PI * 2, R * 0.86, 0.26); blk(f, 0, 0.36, 0.5, 0.1, -0.25, 0.5, '#d2553a', { mat: new THREE.MeshBasicMaterial({ color: '#d2553a' }), shadow: false }); }
clockFace(tower, -3.05, 15, 0, -Math.PI / 2, POSE.time); clockFace(tower, 0, 15, 3.05, 0, POSE.time);

// ---- the work district ahead, dark in the evening, and the far homes at the end of their long road -----------------------------------------
[[44, -30, 9, 34], [54, -24, 10, 42], [63, -34, 9, 30], [50, -42, 12, 26], [70, -22, 8, 24]].forEach(([x, z, w, h], k) => { B(g, x, z, w, w, 0, h, ['#3d6f7c', '#356472', '#447a86'][k % 3]); B(g, x, z, w * 0.7, w * 0.7, h, 3, '#2f5a67'); B(g, x, z, w * 0.4, w * 0.4, h + 3, 3, '#2a505c');
  for (let y = 3; y < h - 2; y += 3.4) { B(g, x - w / 2 - 0.06, z, 0.1, w * 0.84, y, 1.7, DARKWIN, { mat: lamp('#22304d', 1), shadow: false }); B(g, x, z + w / 2 + 0.06, w * 0.84, 0.1, y, 1.7, DARKWIN, { mat: lamp('#22304d', 1), shadow: false }); } });
B(g, 92, -4, 60, 60, 0, 3, '#3a6542'); B(g, 95, -4, 54, 56, 3, 3, '#3f6b45'); B(g, 98, -4, 50, 52, 6, 3, '#447249'); B(g, 64, 1, 8, 6, 0, 1.5, '#5b6072'); B(g, 67, 1, 6, 6, 1.5, 1.5, '#5b6072');   // a low rise, with the long road climbing it
const ROOF = ['#c9553a', '#b8663c', '#d2553a', '#a9583a', '#c96a3a', '#b9503a'], DOOR = ['#3f78b5', '#e9ad1c', '#2e9b5a', '#8a5fc2', '#d2553a', '#16a3a3'];
for (let k = 0; k < 6; k++) { const z = -19 + k * 6.4, x = 76, HY = 3, lit = k < POSE.lit, order = [2, 4, 3, 5, 1, 0], on = order.indexOf(k) < POSE.lit;
  B(g, x, z, 7, 5.8, 6 + HY, 5.2, ['#efe2c8', '#e6d3b4'][k % 2]); B(g, x, z, 7.6, 6.4, 11.2 + HY, 0.9, ROOF[k]); B(g, x, z, 5.4, 6.4, 12.1 + HY, 0.9, ROOF[k]); B(g, x, z, 3, 6.4, 13 + HY, 0.9, ROOF[k]); B(g, x + 1, z + 1.6, 1, 1, 13 + HY, 2, '#8a6a58');
  B(g, x - 3.56, z - 0.7, 0.12, 3.8, 7.2 + HY, 3.4, '#1f2a44', { shadow: false }); B(g, x - 3.66, z - 0.7, 0.12, 3.3, 7.45 + HY, 2.9, DARKWIN, { mat: on ? lamp('#ffd98a', 2.3, false) : lamp('#1a2238', 1, false), shadow: false });
  B(g, x - 3.56, z + 2.2, 0.12, 1.0, 6 + HY, 2.4, DOOR[k]); void lit; }

// ---- the park: a hedge, autumn trees, the gate and the bandstand ------------------------------------------------------------------------------
const LEAF = ['#e08a2a', '#d9a521', '#c4552d', '#8fae3f', '#e3b73a'];
const tree = (x, z, k = 1, c = 0) => { const t = group(g, x, 0, z); t.scale.setScalar(k); B(t, 0, 0, 0.7, 0.7, 0, 3.2, '#6a4a30'); B(t, 0, 0, 4.2, 4.2, 3, 2, LEAF[c % 5], { tex: 'leaf' }); B(t, 0.2, 0, 3.2, 3.2, 5, 1.6, LEAF[(c + 1) % 5], { tex: 'leaf' }); B(t, 0, 0.2, 1.8, 1.8, 6.6, 1.1, LEAF[c % 5], { tex: 'leaf' }); };
for (let x = -34; x < 50; x += 3) if (x < 14.5 || x > 23.5) B(g, x + 1.5, 10.3, 3, 1, 0.2, 1.3, '#356b3d', { tex: 'leaf' });
[[-20, 15, 1.2, 0], [-11, 14, 1, 1], [-3, 17, 1.3, 2], [6, 14.5, 1.05, 4], [11, 19, 1.2, 0], [28, 15, 1.2, 2], [35, 19, 1.1, 1], [42, 14, 1.25, 3], [27, 26, 1.3, 4], [8, 28, 1.3, 1], [-12, 24, 1.3, 3], [48, 22, 1.2, 0]].forEach((t) => tree(...t));
const gate = group(g, 19, 0, 10.2); for (const sx of [-1, 1]) { B(gate, sx * 3.6, 0, 1.3, 1.3, 0.2, 5, '#b9674c'); B(gate, sx * 3.6, 0, 1.6, 1.6, 5.2, 0.4, '#e9dcc0'); B(gate, sx * 3.6, 0, 0.7, 0.7, 5.6, 0.7, '#fff', { mat: lamp(WARM, 2), shadow: false }); }
B(gate, 0, 0, 8.4, 0.5, 5.9, 0.5, '#2f8f86'); B(gate, 0, 0, 6, 0.4, 6.4, 0.5, '#2f8f86'); B(gate, 0, 0, 3.4, 0.4, 6.9, 0.5, '#2f8f86');
if (N === 1) for (const sx of [-1, 1]) { for (let k = 0; k < 5; k++) B(gate, sx * (0.45 + k * 0.6), 0, 0.14, 0.14, 0.2, 3.4, '#1f2a44'); B(gate, sx * 1.6, 0, 2.9, 0.16, 3.2, 0.16, '#1f2a44'); B(gate, sx * 1.6, 0, 2.9, 0.16, 0.9, 0.16, '#1f2a44'); }
else for (const sx of [-1, 1]) { const leaf = group(gate, sx * 2.95, 0, 0); leaf.rotation.y = sx * 1.25; for (let k = 0; k < 5; k++) B(leaf, 0, 0.3 + k * 0.6, 0.14, 0.14, 0.2, 3.4, '#1f2a44'); }
texBox(g, 19, 19, 5, 18, 0, 0.1, tileMat('pave', '#d8c9a8'), 2.4, 2.4);                                    // the path from the gate to the bandstand
const band = group(g, 19, 0, 30); B(band, 0, 0, 9, 9, 0, 1, '#e9dcc0'); for (const [x, z] of [[-4, -4], [4, -4], [-4, 4], [4, 4]]) B(band, x, z, 0.5, 0.5, 1, 4.2, '#fff8e6'); B(band, 0, 0, 10, 10, 5.2, 0.6, '#d2553a'); B(band, 0, 0, 7.4, 7.4, 5.8, 0.7, '#c44a32'); B(band, 0, 0, 4.6, 4.6, 6.5, 0.7, '#b8432c'); B(band, 0, 0, 1.4, 1.4, 7.2, 1.2, '#e9ad1c');
B(band, 0, 0, 8.4, 8.4, 4.9, 0.3, '#fff', { mat: lamp(WARM, N === 1 ? 2.2 : 1.3), shadow: false }); light(19, 4, 30, N === 1 ? 160 : 60, '#ffc47a', 40);
if (N === 1) { [[-2, 0], [0, 0.8], [2, 0], [-1, -1.6], [1, -1.6]].forEach(([x, z], k) => fig(band, x, 1, z - 1, { shirt: '#1f2a44', hair: HAIR[k % 5], skin: SKIN[k % 4], turn: Math.PI, arms: k % 2 ? ['fwd', 'fwd'] : ['up', 'fwd'] }));
  for (let k = 0; k < 26; k++) fig(g, 12 + (k % 9) * 1.7 + hash(k, 1) * 0.6, 0.1, 21.5 + Math.floor(k / 9) * 1.4, { shirt: SHIRTS[k % 6], hair: HAIR[k % 5], skin: SKIN[k % 4], k: 0.9 + hash(k, 2) * 0.35, arms: hash(k, 5) > 0.6 ? ['up', 'up'] : ['down', 'down'] }); }
// lamp posts by the gate and along the shops, which are always on
const post = (x, z, power = 46) => { B(g, x, z, 0.24, 0.24, 0.2, 4.6, '#1f2a44'); B(g, x, z, 0.9, 0.9, 4.8, 0.5, '#fff', { mat: lamp('#ffdca0', 1.9), shadow: false }); B(g, x, z, 1.1, 1.1, 5.3, 0.15, '#1f2a44'); if (power) light(x, 4.4, z, power); };
post(13.5, 9.2, 70); post(24.5, 9.2, 70); post(-3, -4.8, 60); post(9, -4.8, 0); post(21, -4.8, 60); post(36, -4.8, 0); post(40, 9.2, 0);
light(4, 5, 2, 60, '#ffd9a8', 34); light(-8, 4.5, 5, 30, '#ffd9a8', 22);

// ---- the bus stop, with its board, and the shuttle bay with its sign ------------------------------------------------------------------------
const stop = group(g, -2.2, 0.22, 9.0); B(stop, 0, 0.5, 5.6, 0.12, 0, 2.5, '#bfe3ea', { op: 0.35 }); for (const x of [-2.8, 2.8]) B(stop, x, 0, 0.16, 1.2, 0, 2.6, '#1f2a44'); B(stop, 0, -0.1, 6.2, 1.9, 2.6, 0.22, '#2e9b5a'); B(stop, 0, 0.1, 4.4, 0.4, 0.5, 0.14, '#b98a56'); B(stop, 0, -0.2, 5.4, 0.1, 2.5, 0.1, '#fff', { mat: lamp('#fff0cc', 1.7), shadow: false }); light(-2.2, 2.4, 8.2, 26, '#fff0cc', 12);
// the board: a paper map of the bus route on two legs, facing the camera
const board = group(g, -5.9, 0.22, 7.6); board.rotation.y = -Math.PI / 2 - 0.22;
const paper = new THREE.MeshBasicMaterial({ color: hot('#fff6de', 0.98) }), ink = new THREE.MeshBasicMaterial({ color: '#1f2a44' });
for (const x of [-1.25, 1.25]) B(board, x, 0, 0.16, 0.16, 0, 1.0, '#1f2a44'); B(board, 0, 0, 3.1, 0.16, 0.95, 2.15, '#1f2a44'); blk(board, 0, 0.09, 2.86, 0.06, 1.07, 1.91, '#fff', { mat: paper, shadow: false }); B(board, 0, 0, 3.3, 0.5, 3.1, 0.14, '#2e9b5a');
const dot = (p, x, y, w, h, m) => blk(p, x, 0.14, w, 0.05, y - h / 2, h, '#fff', { mat: m, shadow: false });
const lineTo = (p, a, b, m, w = 0.07, dash = 0) => { const dx = b[0] - a[0], dy = b[1] - a[1], len = Math.hypot(dx, dy), n = dash ? Math.round(len / dash) : 1; for (let k = 0; k < n; k++) { if (dash && k % 2) continue; const t0 = k / n, t1 = (k + 1) / n, q = group(p, a[0] + dx * (t0 + t1) / 2, a[1] + dy * (t0 + t1) / 2, 0.15); q.rotation.z = Math.atan2(dy, dx); blk(q, 0, 0, len * (t1 - t0), 0.05, -w / 2, w, '#fff', { mat: m, shadow: false }); } };
const yel = new THREE.MeshBasicMaterial({ color: hot('#ffb81f', 1.25) }), grey = new THREE.MeshBasicMaterial({ color: '#8d93a6' });
function routeMap(p, x0, y0, k, straight) { const P = (x, y) => [x0 + x * k, y0 + y * k], A = P(-1, -0.42), O = P(0, 0.5), H = P(1, -0.42);
  lineTo(p, A, O, straight ? grey : ink, 0.07 * k, 0.14 * k); lineTo(p, O, H, straight ? grey : ink, 0.07 * k, 0.14 * k); if (straight) lineTo(p, A, H, yel, 0.13 * k);
  for (const sx of [-1, 1]) dot(p, A[0] + sx * 0.13 * k, A[1] + 0.02 * k, 0.07 * k, 0.34 * k, ink); dot(p, A[0], A[1] + 0.2 * k, 0.4 * k, 0.08 * k, new THREE.MeshBasicMaterial({ color: '#2f8f86' }));   // the park gate
  dot(p, O[0] - 0.1 * k, O[1] + 0.1 * k, 0.16 * k, 0.5 * k, new THREE.MeshBasicMaterial({ color: '#3d6f7c' })); dot(p, O[0] + 0.1 * k, O[1] + 0.02 * k, 0.16 * k, 0.34 * k, new THREE.MeshBasicMaterial({ color: '#2f5a67' }));   // the offices
  dot(p, H[0], H[1] + 0.02 * k, 0.34 * k, 0.24 * k, new THREE.MeshBasicMaterial({ color: '#efe2c8' })); dot(p, H[0], H[1] + 0.19 * k, 0.42 * k, 0.1 * k, new THREE.MeshBasicMaterial({ color: '#c9553a' })); dot(p, H[0], H[1] + 0.28 * k, 0.24 * k, 0.08 * k, new THREE.MeshBasicMaterial({ color: '#c9553a' })); dot(p, H[0], H[1] + 0.01 * k, 0.1 * k, 0.1 * k, yel); }
if (!POSE.cards) { routeMap(board, 0, 2.0, 1.02, POSE.route);
  for (let k = 0; k < (POSE.route ? 5 : 2); k++) { const x = -1.1 + k * (POSE.route ? 0.5 : 0.9); dot(board, x, 1.32, 0.36, 0.17, new THREE.MeshBasicMaterial({ color: '#2e9b5a' })); dot(board, x - 0.1, 1.22, 0.08, 0.07, ink); dot(board, x + 0.1, 1.22, 0.08, 0.07, ink); } }   // small buses under the map: two for every ten minutes, five for every three
else { const cardM = new THREE.MeshBasicMaterial({ color: '#dfe9f2' }), cardC = new THREE.MeshBasicMaterial({ color: hot('#ffe9a8', 1.02) });
  blk(board, -0.72, 0.12, 1.3, 0.05, 1.2, 1.66, '#fff', { mat: cardM, shadow: false }); blk(board, 0.72, 0.12, 1.3, 0.05, 1.2, 1.66, '#fff', { mat: cardC, shadow: false });
  const up = group(board, 0, 0, 0.05); routeMap(up, -0.72, 1.75, 0.5, false); routeMap(up, 0.72, 1.75, 0.5, true);
  dot(up, -0.72, 2.55, 0.34, 0.34, new THREE.MeshBasicMaterial({ color: hot('#ffb81f', 1.1) })); for (const [dx, dy] of [[-0.3, 0], [0.3, 0], [0, 0.3], [0, -0.3]]) dot(up, -0.72 + dx, 2.55 + dy, dx ? 0.12 : 0.07, dx ? 0.07 : 0.12, yel);   // a sun for Monday mornings
  dot(up, 0.6, 2.55, 0.3, 0.3, new THREE.MeshBasicMaterial({ color: '#fff6de' })); dot(up, 0.7, 2.6, 0.24, 0.24, cardC); dot(up, 1.02, 2.5, 0.16, 0.22, new THREE.MeshBasicMaterial({ color: hot('#ffb81f', 1.6) })); dot(up, 1.02, 2.65, 0.03, 0.12, ink);   // a moon and a lantern for concert nights
  for (const x of [-0.72, 0.72]) dot(up, x, 2.84, 0.12, 0.12, new THREE.MeshBasicMaterial({ color: '#d2553a' })); }
const sign = group(g, 4.2, 0.22, 9.3); sign.rotation.y = -2.1; B(sign, 0, 0, 0.16, 0.16, 0, 2.3, '#1f2a44'); B(sign, 0, 0, 1.9, 0.14, 2.2, 1.3, '#1f2a44'); blk(sign, 0, 0.09, 1.7, 0.05, 2.3, 1.1, '#fff', { mat: new THREE.MeshBasicMaterial({ color: '#e9f6f6' }), shadow: false });
{ const teal = new THREE.MeshBasicMaterial({ color: '#16a3a3' }); dot(sign, 0, 2.9, 1.0, 0.44, teal); dot(sign, 0, 3.0, 0.7, 0.16, new THREE.MeshBasicMaterial({ color: '#fff6de' })); for (const x of [-0.3, 0.3]) dot(sign, x, 2.62, 0.2, 0.2, ink); }
place(g, 9.2, 8.3, 7.4, 2.4, 0.23, { c: '#bfe9e6', h: 0.03 });

// ---- vehicles -----------------------------------------------------------------------------------------------------------------------------------
function bus(x, z, o = {}) { const b = group(g, x, 0, z); B(b, 0, 0, 9.4, 2.6, 0.5, 2.5, '#2e9b5a'); B(b, 0, 0, 9.45, 2.65, 0.5, 0.5, '#f4ead6'); B(b, 0, 0, 9, 2.4, 3, 0.16, '#f4ead6');
  for (const sz of [-1, 1]) { B(b, 0.2, sz * 1.32, 8.2, 0.06, 1.7, 0.95, '#fff', { mat: lamp('#ffe2a8', o.dim ? 1.05 : 1.45), shadow: false }); for (let k = 0; k < 6; k++) B(b, -3.9 + k * 1.64, sz * 1.34, 0.14, 0.06, 1.7, 0.95, '#2e9b5a', { shadow: false }); for (const wx of [-3, 3]) B(b, wx, sz * 1.2, 1.1, 0.3, 0, 1.1, '#1f2a44'); }
  B(b, -4.72, 0, 0.06, 2.1, 1.6, 1.1, '#fff', { mat: lamp('#ffe2a8', 1.3), shadow: false }); B(b, -4.72, 0, 0.08, 1.5, 2.72, 0.26, '#fff', { mat: lamp('#ffb81f', 1.5), shadow: false });
  if (o.riders) for (let k = 0; k < 5; k++) B(b, -3.1 + k * 1.64, 1.26, 0.5, 0.08, 1.7, 0.6, ['#3a2a1c', '#7a4a22', '#1f2a44', '#b5553a'][k % 4], { shadow: false }); return b; }
function car(x, z, c, turn = 0) { const b = group(g, x, 0, z); b.rotation.y = turn; B(b, 0, 0, 4.1, 1.9, 0.35, 0.8, c); B(b, -0.2, 0, 2.3, 1.7, 1.15, 0.7, c); for (const sz of [-1, 1]) { B(b, -0.2, sz * 0.86, 2, 0.05, 1.22, 0.5, '#1c2334', { shadow: false }); for (const wx of [-1.3, 1.3]) B(b, wx, sz * 0.85, 0.7, 0.3, 0, 0.7, '#1f2a44'); B(b, -2.06, sz * 0.6, 0.05, 0.36, 0.66, 0.22, '#d8d2b8', { shadow: false }); }
  B(b, -0.2, 0, 0.05, 1.5, 1.22, 0.5, '#1c2334', { shadow: false }); for (let k = 0; k < 3; k++) B(b, 2.6 + k * 0.7, 0.3 - k * 0.2, 0.6 + k * 0.25, 0.6 + k * 0.25, 0.3 + k * 0.35, 0.5 + k * 0.2, '#6d6f7a', { op: 0.34 - k * 0.08 }); }   // a little grey pollution behind each car
function shuttle(x, z, on, turn = 0) { const b = group(g, x, 0.22, z); b.rotation.y = turn; B(b, 0, 0, 3.0, 1.7, 0.3, 1.7, '#f3f1ea'); B(b, 0, 0, 3.05, 1.75, 0.5, 0.34, '#16a3a3'); B(b, 0, 0, 2.6, 1.5, 2.0, 0.14, '#16a3a3'); for (const sz of [-1, 1]) { B(b, 0, sz * 0.87, 2.4, 0.05, 1.05, 0.75, '#fff', { mat: lamp(on ? '#ffe8b8' : '#3a4664', on ? 1.12 : 1), shadow: false }); for (const wx of [-0.9, 0.9]) B(b, wx, sz * 0.8, 0.6, 0.2, 0, 0.6, '#1f2a44'); }
  B(b, -1.52, 0, 0.05, 1.3, 1.05, 0.75, '#fff', { mat: lamp(on ? '#ffe8b8' : '#3a4664', on ? 1.5 : 1), shadow: false }); if (on) for (const sz of [-1, 1]) B(b, -1.53, sz * 0.6, 0.05, 0.26, 0.5, 0.2, '#fff', { mat: lamp('#fff3c8', 2), shadow: false }); return b; }

// ---- people -----------------------------------------------------------------------------------------------------------------------------------------
const W = -Math.PI / 2;   // facing west, towards the camera
const someone = (x, z, k, o = {}) => fig(g, x, 0.22, z, { shirt: SHIRTS[k % 6], legs: ['#2b3a55', '#4a556e', '#5a4a3c'][k % 3], hair: HAIR[(k * 3) % 5], skin: SKIN[(k * 7) % 4], k: 0.92 + hash(k, 9) * 0.4, long: k % 3 === 0, turn: W + (hash(k, 4) - 0.5) * 0.7, ...o });
const steward = (x, z, turn) => fig(g, x, 0.22, z, { shirt: '#d7e83a', legs: '#2b3a55', hat: '#e9ad1c', skin: SKIN[1], k: 1.3, turn, arms: ['fwd', 'down'] });
const famAt = (x, z, turn = W) => { fig(g, x, 0.22, z, { ...FAMILY[0], pack: '#ffd257', turn, arms: ['up', 'down'] }); fig(g, x + 1.0, 0.22, z + 0.8, { ...FAMILY[1], turn: turn + 0.2 }); fig(g, x + 1.1, 0.22, z - 0.6, { ...FAMILY[2], turn: turn - 0.2 }); };
const withStick = (x, z, turn) => { const p = fig(g, x, 0.22, z, { shirt: '#8a7a5a', legs: '#4a556e', hair: '#d8d8d8', skin: SKIN[3], k: 1.2, turn, hat: '#5a4a3c', arms: ['down', 'fwd'] }); B(p, 0.38, 0.55, 0.07, 0.07, 0, 1.05, '#6a4a30'); return p; };
const withChild = (x, z, turn) => { const p = fig(g, x, 0.22, z, { shirt: '#c98a5a', legs: '#2b3a55', hair: HAIR[4], skin: SKIN[1], k: 1.25, long: true, turn, arms: ['fwd', 'fwd'] }); const c = fig(p, 0, 0.62, 0.36, { k: 0.5, shirt: '#ffd257', hair: HAIR[2], turn: Math.PI }); c.rotation.x = -0.25; return p; };
const withBass = (x, z, turn) => { const p = fig(g, x, 0.22, z, { shirt: '#1f2a44', legs: '#1f2a44', hair: HAIR[0], skin: SKIN[2], k: 1.3, turn, arms: ['down', 'fwd'] }); B(p, 0.62, 0.3, 0.6, 0.34, 0.1, 1.1, '#8a4a22'); B(p, 0.62, 0.3, 0.2, 0.2, 1.2, 0.7, '#5a3216'); return p; };

if (N === 1) { someone(-3.4, 8.2, 1, { turn: Math.PI }); someone(-1.2, 8.3, 4, { turn: Math.PI - 0.4 }); bus(4.5, 2.7, { dim: true }); shuttle(7.4, 8.3, false, 0); shuttle(11, 8.3, false, 0);
  // posters for the two concert nights on the hedge by the gate: a picture of the bandstand and two notes, with no words
  for (const x of [10.2, 27.8]) { B(g, x, 9.7, 2.0, 0.16, 0.6, 2.8, '#1f2a44'); const m = new THREE.MeshBasicMaterial({ color: hot('#ffe9a8', 1.05) }); B(g, x, 9.6, 1.8, 0.06, 0.7, 2.6, '#fff', { mat: m, shadow: false }); B(g, x, 9.55, 1.0, 0.05, 1.1, 0.7, '#d2553a', { shadow: false }); B(g, x, 9.55, 1.3, 0.05, 1.8, 0.2, '#b8432c', { shadow: false }); for (const dx of [-0.4, 0.4]) { B(g, x + dx, 9.55, 0.26, 0.05, 2.4, 0.22, '#1f2a44', { shadow: false }); B(g, x + dx + 0.1, 9.55, 0.06, 0.05, 2.4, 0.7, '#1f2a44', { shadow: false }); } } }
if (POSE.queue) { const far = POSE.queue === 1 ? 34 : 17; let k = 0;
  for (let x = POSE.queue === 1 ? -1.5 : 0.5; x < far; x += 1.12) for (const z of [5.3, 6.5]) { k++; if (x > 14 && x < 24 && z > 6) continue; someone(x + hash(k, 1) * 0.4, z + hash(k, 2) * 0.4, k, { sad: hash(k, 6) > 0.5, arms: hash(k, 8) > 0.9 ? ['down', 'up'] : ['down', 'down'] }); }
  if (POSE.queue === 1) { for (let q = 0; q < 22; q++) someone(16 + (q % 6) * 1.1 + hash(q, 3) * 0.5, 8 + Math.floor(q / 6) * 1.5, q + 40, { turn: Math.PI + (hash(q, 4) - 0.5) }); for (let q = 0; q < 14; q++) someone(17.4 + (q % 3) * 1.3, 14 + Math.floor(q / 3) * 1.6, q + 70, { turn: Math.PI });
    famAt(-9.5, 5.4, W - 0.5); withStick(-3.6, 6.9, W - 0.2); withChild(-5.2, 5.4, W - 0.5); withBass(-6.6, 7.4, W - 0.3); steward(-4, 4.3, Math.PI); steward(8, 4.3, Math.PI); steward(22, 4.3, Math.PI); shuttle(7.4, 8.3, false, 0); shuttle(11, 8.3, false, 0); }
  else { shuttle(7.4, 8.3, false, 0); shuttle(11, 8.3, false, 0); } }
const CC = ['#c8402f', '#2f62a8', '#d9a521', '#e8e2d2', '#3a3f4c', '#9a3f2a'];
const redLight = (x, z) => { B(g, x, z, 0.26, 0.26, 0.2, 4.2, '#1f2a44'); B(g, x, z, 0.7, 0.6, 4.4, 1.7, '#1f2a44'); blk(g, x - 0.36, z, 0.06, 0.4, 5.5, 0.4, '#fff', { mat: lamp('#ff3b2a', 2.2), shadow: false }); for (const y of [4.6, 5.05]) blk(g, x - 0.36, z, 0.06, 0.36, y, 0.34, '#fff', { mat: lamp('#2a2f3c', 1), shadow: false }); };
if (N <= 2) { redLight(27, 4.6); redLight(-10.5, -4.7); s.scene.fog.color.lerp(new THREE.Color('#8a7f86'), 0.55); s.scene.fog.density = 0.0105;   // Friday is still car town at night: a light haze hangs over the road
  for (let k = 0; k < 6; k++) { const m = new THREE.Mesh(new THREE.BoxGeometry(22, 4 + k, 16), new THREE.MeshBasicMaterial({ color: '#9a8f8a', transparent: true, opacity: 0.075, depthWrite: false })); m.position.set(10 + k * 9, 4 + k * 1.6, -1 + hash(k, 5) * 3); g.add(m); } }
if (N === 1) { let k = 0; for (const x of [-7, 5.5, 17, 28.5, 40]) car(x, -2.1, CC[k++ % 6]); car(12.5, 2.3, CC[4]); car(18, 2.3, CC[0]); car(24, 2.2, CC[1]); }
if (POSE.cars) { let k = 0; for (let x = -5; x < 22; x += 5.3) { car(x + hash(k, 1), 2.1, CC[k++ % 6]); car(x + 2 + hash(k, 2), -2.1, CC[k++ % 6]); } car(25, -2.1, CC[1]); car(30.5, -2.2, CC[3]); bus(27.5, 2.2, { dim: true }); car(36, 2.1, CC[4]); car(41, 2.2, CC[0]); }
// the posts at the end of the park road: down they are flat discs in the road, up they are bollards with a lit band
for (let k = 0; k < 5; k++) { const z = -3.2 + k * 1.6, x = -9.5; B(g, x, z, 0.62, 0.62, 0.06, 0.05, '#1f2a44', { shadow: false }); if (POSE.posts) { B(g, x, z, 0.46, 0.46, 0.06, 1.25, '#f4ead6'); B(g, x, z, 0.5, 0.5, 0.95, 0.2, '#fff', { mat: lamp('#ffb81f', 1.7), shadow: false }); B(g, x, z, 0.5, 0.5, 1.31, 0.08, '#1f2a44'); } else B(g, x, z, 0.4, 0.4, 0.1, 0.04, '#9aa0b0', { shadow: false }); }
// the strings of lanterns across the road, which come on when the road is closed to cars
const LAN = '#ff9d4a';
if (POSE.lanterns) for (let x = POSE.cam === 'bay' ? 23 : 8; x < 46; x += 7.5) { for (const z of [-4.9, 4.9]) B(g, x, z, 0.2, 0.2, 0.2, 5.4, '#1f2a44'); for (let k = 0; k < 9; k++) { const t = k / 8, z = -4.9 + t * 9.8, y = 5.5 - Math.sin(t * Math.PI) * 1.1; B(g, x, z, 0.06, 1.3, y + 0.42, 0.05, '#1f2a44', { shadow: false }); if (k > 0 && k < 8) B(g, x, z, 0.42, 0.42, y - 0.1, 0.52, '#fff', { mat: lamp(LAN, 1.7), shadow: false }); } light(x, 4.2, 0, 34, '#ffc670', 16); }
if (POSE.walkers) { const n = Math.round(16 * POSE.walkers); for (let k = 0; k < n; k++) { const x = 0 + hash(k, 21) * 30, z = -3.1 + hash(k, 22) * 3.8; if ((POSE.cam === 'bay' && x < 9) || (N === 6 && x > 24)) continue; someone(x, z - 0.2, k + 11, { y: 0, step: 0.14, turn: W + (hash(k, 23) - 0.5) * 0.3, arms: hash(k, 24) > 0.75 ? ['up', 'down'] : ['down', 'down'] }).position.y = 0.06; } }
if (N === 4) { bus(27, 2.7); shuttle(7.4, 8.3, false, 0); shuttle(11, 8.3, false, 0); glowMarks(place(g, -9.5, 0, 2.2, 8.2, 0.07)); famAt(-4.5, 6.2); }
if (N === 5) { const sh = shuttle(7.0, 6.4, true, 0.1); shuttle(11.6, 8.5, false, 0); withStick(4.3, 4.9, Math.PI + 0.75); withChild(9.6, 5.0, Math.PI + 0.5); B(sh, 0, -1.1, 1.3, 0.5, 0.02, 0.08, '#e9ad1c'); bus(26, 2.7);
  { const Y = lamp('#ffdf3d', 1.5); for (const [x, y, w, h] of [[0, 2.0, 2.3, 0.16], [0, 3.54, 2.3, 0.16], [-1.07, 2.0, 0.16, 1.7], [1.07, 2.0, 0.16, 1.7]]) blk(sign, x, 0.02, w, 0.2, y, h, '#fff', { mat: Y, shadow: false }); glowMarks(frame(sign, 0, 2.0, 0.16, 2.3, 1.7, true, { fill: false })); } someone(14, 5.6, 3); someone(15.2, 6.6, 5); someone(16.6, 5.4, 8); }
if (N === 6) { bus(2.5, 2.7, { riders: 1 }); bus(15.5, 2.7, { riders: 1 }); bus(34, -2.2, { riders: 1 }); for (let k = 0; k < 5; k++) someone(2.5 + k * 1.1, 5.2 + (k % 2) * 0.5, k + 30, { turn: Math.PI }); famAt(-6.4, 6.2, Math.PI - 0.9); steward(9.5, 5.0, W); shuttle(40, -2, true, 0); }
if (N === 7) { bus(16, 2.7, { riders: 1 }); famAt(-2.5, 5.2, W + 0.5); { const Y = lamp('#ffdf3d', 1.5); for (const [x, y, w, h] of [[0.72, 1.1, 1.5, 0.1], [0.72, 2.86, 1.5, 0.1], [0.02, 1.1, 0.1, 1.86], [1.42, 1.1, 0.1, 1.86]]) blk(board, x, 0.13, w, 0.12, y, h, '#fff', { mat: Y, shadow: false }); } }
if (N === 3) { const Y = lamp('#ffdf3d', 1.5); for (const [x, y, w, h] of [[0, 0.78, 3.5, 0.17], [0, 3.1, 3.5, 0.17], [-1.67, 0.78, 0.17, 2.49], [1.67, 0.78, 0.17, 2.49]]) blk(board, x, 0.02, w, 0.22, y, h, '#fff', { mat: Y, shadow: false }); glowMarks(frame(board, 0, 0.78, 0.2, 3.5, 2.49, true, { fill: false })); for (let k = 0; k < 9; k++) someone(-4.6 + k * 1.2, 4.7 + (k % 2) * 0.8, k + 3, { turn: W + 0.9 }); }

// ---- the moon and a few stars, and the light of the evening ---------------------------------------------------------------------------------------
{ const m = new THREE.Mesh(new THREE.CircleGeometry(7, 8), lamp('#fff4d0', 2.2, false)); m.position.set(150, 66, 44); m.lookAt(...CAMS.wide.eye); g.add(m);
  for (let k = 0; k < 40; k++) { const st = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.7, 0.7), lamp('#ffffff', 1.2 + hash(k, 3), false)); st.position.set(160, 40 + hash(k, 1) * 70, -150 + hash(k, 2) * 300); g.add(st); } }
dimLeaves(0.25 + POSE.deep * 0.3); if (N === 1) { s.hemi.intensity *= 1.25; s.sun.intensity *= 1.2; }
if (POSE.cards) { const d = document.createElement('div'); d.className = 'nights'; d.innerHTML = '<figure><img src="pictures/02.jpg" alt=""><figcaption><span>Friday</span><span>11 o\'clock</span></figcaption></figure><figure><img src="pictures/06.jpg" alt=""><figcaption><span>Saturday</span><span>Half past 9</span></figcaption></figure>'; document.getElementById('view').append(d); }

setScene(s); start(); window.poseReady = false; let n = 0; const tick = () => { if (++n > 6) window.poseReady = true; else requestAnimationFrame(tick); }; requestAnimationFrame(tick);
