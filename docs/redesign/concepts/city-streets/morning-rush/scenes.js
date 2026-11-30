// City Streets, Morning Rush: posed still pictures for the seven wireframe screens. Open scenes.html?s=1 to ?s=7.
// This is not a playable part. It has no game logic. It builds the district of opening-and-recap/outline.md from the kit's
// blocks, puts it on the kit's stage with the kit's lighting, and poses it for one screen. Every word on a picture is a placeholder.
import { B, blk, group, fig, place, M, FAMILY, SHIRTS, SKIN, HAIR, texBox, tileMat, wallMat, hash, THREE } from '../../level-kit/blocks.js';
import { newScene, setScene, start, plate, glowMarks, hot, QS } from '../../level-kit/stage.js';
import { setPlace, $ } from '../../level-kit/shell.js';

const N = Math.max(1, Math.min(7, +QS.get('s') || 1));
setPlace({ label: 'These words are placeholders.' });

// ---- what each screen shows -------------------------------------------------------------------------------------------------------------
const HIGH = { eye: [-7, 126, 103], at: [-7, 0, -1], fov: 39 };
const POSE = {
  1: { hour: 7, light: 'dawn', eye: [2.4, 1.9, 0.6], at: [-10, 3.3, -6.2], fov: 55, centre: [-10, -4], half: 46 },
  2: { hour: 8, light: 'early', ...HIGH },
  3: { hour: 9, light: 'day', ...HIGH },
  4: { hour: 9, light: 'day', eye: [33.5, 2.3, -18.6], at: [8, 2.1, -26], fov: 54, centre: [12, -24], half: 44 },
  5: { hour: 9, light: 'day', ...HIGH },
  6: { hour: 9, light: 'day', eye: [53, 50, 84], at: [52, 0, 21], fov: 40, centre: [52, 20], half: 70 },
  7: { hour: 9, light: 'day', ...HIGH },
}[N];
// The district starts as car town and gets better through the child's choices (owner, 30 Nov 2026). On the first Monday (screens 1 to 5) it is part of the way there:
// tall sand and grey blocks, pale paving, hardly any trees, and a warm haze. On the second Monday (screens 6 and 7) the air is clearer and the town is brighter and a little greener.
const CAR = N <= 5, up = POSE.eye[1] > 20, SAND = ['#b9b09c', '#c6bba4', '#d3c7ae'], sands = [SAND, SAND, SAND], DUSK = [['#6c6f93', '#d2a58c', '#e6c7a2'], ['#6c6f93', '#d2a58c', '#e6c7a2'], ['#6c6f93', '#d2a58c', '#e6c7a2']];
const LIGHT = {
  dawn: { skies: DUSK, sun: [70, 15, 24], sunColour: '#ffb070', sunPower: 2.7, skyLight: '#b9c3f2', groundLight: '#d9a98a', lightPower: 1.0, haze: 0.0105 },
  early: { skies: sands, sun: [70, 46, 46], sunColour: '#ffdcae', sunPower: 2.7, lightPower: 1.25, haze: 0.0029 },
  day: CAR ? { skies: sands, sun: [44, 70, 52], sunColour: '#ffe2b4', sunPower: 2.8, lightPower: 1.3, haze: up ? 0.0029 : 0.0105 } : { sun: [44, 70, 52], sunColour: '#ffe9c8', sunPower: 3.3, lightPower: 1.45, haze: up ? 0.0012 : 0.006 },
}[POSE.light];
const dawn = POSE.light === 'dawn', second = N === 7, running = N === 2, high = POSE.eye[1] > 20;

const s = newScene(POSE.half || 112, LIGHT), g = s.g;
Object.assign(s, { eye: POSE.eye, at: POSE.at, fov: POSE.fov, still: true, minAspect: 1.7, bloom: dawn ? 0.75 : 0.45 });
if (POSE.centre) { const [cx, cz] = POSE.centre; s.sun.position.set(cx + LIGHT.sun[0], LIGHT.sun[1], cz + LIGHT.sun[2]); s.sun.target.position.set(cx, 0, cz); }

// ---- small things the district is built from -------------------------------------------------------------------------------------------
const GLOW = (hex, k = 2.2) => new THREE.MeshBasicMaterial({ color: hot(hex, k) });
const FLAT = (hex) => new THREE.MeshBasicMaterial({ color: hex });
const PAVE = tileMat('pave', CAR ? '#d6cfbf' : '#e6dccb'), PAVE2 = tileMat('pave', CAR ? '#ddd5c2' : '#f2e6cf'), GLASS = tileMat('win', CAR ? '#8fa9ab' : '#58c8bd'), GLASS2 = tileMat('win', CAR ? '#7c979c' : '#3fae9f'), ROOF = tileMat('tile', '#d26a45'), ROOF2 = tileMat('tile', '#b9553a'), GRASS = tileMat('grass', CAR ? '#a3b47e' : '#8fd06a');
// a tall plain block with rows of small blue windows, as in the car town reference picture. On the second Monday the blocks are lighter and some have green roofs
const WALLS_CT = CAR ? ['#b3a892', '#a39a86', '#c0b59e', '#978e7c', '#aca595'] : ['#e2cfa8', '#d9bd9c', '#e8d8b6', '#cdd5bd', '#e0c8ae'], WM = {};
function winMat(col) { if (WM[col]) return WM[col]; const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'); x.fillStyle = col; x.fillRect(0, 0, 64, 64); x.fillStyle = CAR ? '#6681b4' : '#7fa8d8'; x.fillRect(19, 14, 26, 32); x.fillStyle = 'rgba(255,255,255,0.25)'; x.fillRect(19, 14, 26, 5);
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; return (WM[col] = new THREE.MeshLambertMaterial({ map: t })); }
let bn = 0; function block(x, z, w, d, h, parent = g, y = 0) { const i = bn++, col = WALLS_CT[i % 5]; texBox(parent, x, z, w, d, y, h, winMat(col), 2.6, 3); const green = !CAR && i % 2 === 0; B(parent, x, z, w + 0.3, d + 0.3, y + h, 0.5, green ? '#7cc65c' : col, { raw: !green }); B(parent, x + w * 0.2, z - d * 0.15, w * 0.3, d * 0.3, y + h + 0.5, 1.4, green ? '#58b24a' : '#8d8676', green ? { tex: 'leaf' } : { raw: true }); }
const ROAD = '#5b6272', KERB = '#cfc6b6', ORANGE = '#ff7a2f';
const paving = (x, z, w, d, y = 0, h = 0.22, mat = PAVE) => texBox(g, x, z, w, d, y, h, mat, 2.4, 2.4);
const road = (x, z, w, d) => B(g, x, z, w, d, 0, 0.1, ROAD);
const tree = (x, z, k = 1, y = 0, keep = false) => { if (CAR && !keep) return null; const c = ['#e9a23a', '#6fbf4f', '#d9683a', '#58b24a', '#f0c24a'][Math.floor(hash(x, z) * 5)], p = group(g, x, y, z); B(p, 0, 0, 0.5 * k, 0.5 * k, 0, 2 * k, '#7a5230', { tex: 'bark' }); B(p, 0, 0, 2.8 * k, 2.8 * k, 1.7 * k, 2.2 * k, c, { tex: 'leaf' }); B(p, 0.2 * k, -0.1 * k, 1.8 * k, 1.8 * k, 3.9 * k, 1.2 * k, c, { tex: 'leaf' }); return p; };
function lamp(x, z, dz) { const p = group(g, x, 0, z); B(p, 0, 0, 0.22, 0.22, 0, 4.6, '#2f3a55'); B(p, 0, dz * 0.6, 0.18, 1.4, 4.5, 0.16, '#2f3a55'); blk(p, 0, dz * 1.2, 0.7, 0.7, 4.1, 0.4, '#fff', { shadow: false, mat: dawn ? GLOW('#ffd98a', 3.2) : M('#f4f1e6') }); if (dawn) { const l = new THREE.PointLight('#ffc57a', 26, 16, 2); l.position.set(0, 4, dz * 1.2); p.add(l); } }
// a clock on a wall that faces +z (or +x when east is true): a white face with a dark rim and two hands
function clock(parent, x, y, z, r, hour, east) { const c = group(parent, x, y, z); if (east) c.rotation.y = Math.PI / 2; blk(c, 0, 0, r * 2.3, 0.2, -r * 1.15, r * 2.3, '#1f2a44', { mat: M('#1f2a44') }); blk(c, 0, 0.08, r * 2, 0.2, -r, r * 2, '#fff', { shadow: false, mat: FLAT('#fffdf4') });
  for (let k = 0; k < 12; k++) { const a = k / 12 * Math.PI * 2; blk(c, Math.sin(a) * r * 0.84, 0.2, r * 0.1, 0.06, Math.cos(a) * r * 0.84 - r * 0.05, r * 0.1, '#1f2a44', { shadow: false, mat: FLAT('#1f2a44') }); }
  const hand = (turns, len, w) => { const h = group(c, 0, 0, 0.24); h.rotation.z = -turns * Math.PI * 2; blk(h, 0, 0, w, 0.08, -r * 0.08, len, '#1f2a44', { shadow: false, mat: FLAT('#1f2a44') }); }; hand(hour / 12, r * 0.52, r * 0.2); hand(0, r * 0.8, r * 0.12); return c; }
// a small person for the high view: a body, legs and a head. k makes the whole person bigger
const PEEP = ['#3f78b5', '#8a5fc2', '#2e9b5a', '#e0a23a', '#16a3a3', '#c98a5a', '#e0503a', '#d85a9a'];
let pn = 0; function peep(x, z, y = 0, k = high ? 2.0 : 1) { const p = group(g, x, y, z), i = pn++; p.scale.setScalar(k); B(p, 0, 0, 0.5, 0.36, 0, 0.5, '#2b3a55'); B(p, 0, 0, 0.62, 0.42, 0.5, 0.62, PEEP[i % 8]); B(p, 0, 0, 0.5, 0.46, 1.12, 0.46, SKIN[i % 4]); B(p, 0, -0.03, 0.56, 0.5, 1.5, 0.13, HAIR[i % 5]); return p; }
function cyclist(x, z, alongX) { const p = group(g, x, 0, z); if (!alongX) p.rotation.y = Math.PI / 2; p.scale.setScalar(1.45); for (const sx of [-0.75, 0.75]) B(p, sx, 0, 0.7, 0.12, 0, 0.7, '#1f2a44'); B(p, 0, 0, 1.4, 0.1, 0.55, 0.12, '#e0503a'); B(p, 0.05, 0, 0.5, 0.4, 0.7, 0.62, PEEP[pn++ % 8]); B(p, 0.15, 0, 0.44, 0.42, 1.32, 0.42, SKIN[pn % 4]); B(p, 0.15, 0, 0.52, 0.5, 1.66, 0.16, '#ffd257'); return p; }
// vehicles are built along x and then turned. dir: 0 faces east, 1 north, 2 west, 3 south
const turned = (x, z, dir) => { const p = group(g, x, 0, z); p.rotation.y = dir * Math.PI / 2; return p; };
const wheels = (p, len, wid) => { for (const sx of [-1, 1]) for (const sz of [-1, 1]) B(p, sx * len * 0.3, sz * wid * 0.46, 0.8, 0.3, 0, 0.8, '#1f2a44'); };
function car(x, z, dir, i = 0) { const p = turned(x, z, dir), c = ['#c9483a', '#56657f', '#e0a21c', '#d9d2c4', '#2f6fb5', '#7a4f8a', '#9aa3b2', '#2e8b57'][i % 8]; wheels(p, 4, 2); B(p, 0, 0, 4.1, 2, 0.35, 0.85, c); B(p, -0.2, 0, 2.3, 1.8, 1.2, 0.75, '#26324a'); B(p, -0.2, 0, 2.1, 1.84, 1.9, 0.1, c); blk(p, 2.06, 0, 0.06, 1.5, 0.75, 0.25, '#fff', { shadow: false, mat: dawn ? GLOW('#fff1c2', 2.6) : FLAT('#fff6da') }); return p; }
function bus(x, z, dir) { const p = turned(x, z, dir); wheels(p, 9.4, 2.6); B(p, 0, 0, 9.6, 2.6, 0.4, 2.7, '#2e9b5a'); B(p, 0, 0, 9.7, 2.66, 1.5, 1.0, '#1f2a44'); for (let k = -3; k <= 3; k++) blk(p, k * 1.25, 0, 0.95, 2.7, 1.62, 0.76, '#bfe6ff', { shadow: false, mat: dawn ? GLOW('#ffe6a8', 1.7) : M('#bfe6ff') }); B(p, 0, 0, 9.2, 2.3, 3.1, 0.16, '#f4f1e6'); B(p, 0, 0, 9.66, 2.64, 0.75, 0.2, '#ffd257'); blk(p, 4.83, 0, 0.06, 2, 2.55, 0.42, '#ffd257', { shadow: false, mat: GLOW('#ffd257', 1.4) }); return p; }
function shuttle(x, z, dir) { const p = turned(x, z, dir); wheels(p, 4.6, 2.2); B(p, 0, 0, 4.8, 2.2, 0.35, 2.2, '#f7f4ec'); B(p, 0, 0, 4.86, 2.26, 1.2, 0.9, '#1f2a44'); B(p, 0, 0, 4.86, 2.26, 0.6, 0.25, '#16a3a3'); B(p, 0, 0, 1.2, 1.2, 2.55, 0.3, '#16a3a3'); return p; }
function shelter(x, z, y = 0) { const p = group(g, x, y, z); for (const sx of [-1.3, 1.3]) B(p, sx, -0.5, 0.18, 0.18, 0, 2.5, '#2f3a55'); B(p, 0, -0.5, 2.8, 0.1, 0.5, 1.8, '#bfe6ff', { op: 0.5 }); B(p, 0, 0, 3.4, 1.6, 2.5, 0.2, '#ff7a2f'); B(p, 2.3, 0.4, 0.14, 0.14, 0, 3.2, '#2f3a55'); B(p, 2.3, 0.4, 0.9, 0.12, 2.5, 0.9, '#ff7a2f'); return p; }
const flagAt = (x, z, k = 1, y = 0) => { const p = group(g, x, y, z); B(p, 0, 0, 0.1 * k, 0.1 * k, 0, 2.7 * k, '#1f2a44'); blk(p, 0.42 * k, 0, 0.8 * k, 0.06 * k, 2.15 * k, 0.5 * k, '#ff5a36', { mat: FLAT('#ff5a36') }); blk(p, 0.95 * k, 0, 0.3 * k, 0.06 * k, 2.28 * k, 0.24 * k, '#ff5a36', { mat: FLAT('#ff5a36') }); return p; };

// ---- the land, the river and the streets ------------------------------------------------------------------------------------------------
texBox(g, 0, 0, 520, 420, -1, 1, GRASS, 6, 6); B(g, 4.5, -11, 189, 124, 0, 0.05, CAR ? '#c3bba9' : '#d3ccba', { raw: true }); texBox(g, 72, 37.5, 52, 27, 0.05, 0.04, GRASS, 6, 6);
B(g, -98, 0, 15, 420, -0.9, 1.0, '#4aa8dc'); B(g, -98, 0, 13, 420, -0.6, 0.72, '#66bfe8', { shadow: false });
for (let z = -200; z < 200; z += 14) blk(g, -98 + (hash(z, 2) - 0.5) * 8, z, 3.5, 0.5, 0.12, 0.03, '#fff', { shadow: false, mat: FLAT('#bfe6f6') });
road(-4, 0, 186, 9); paving(-4, -6, 186, 3); paving(-4, 6, 186, 3);                                     // Cross Street, from the bridge to the east end
B(g, -98, 0, 20, 9.4, 0.1, 0.5, '#b9aa95'); for (const sz of [-5, 5]) { B(g, -98, sz, 20, 0.5, 0.6, 1.2, '#e9dfcd'); for (let k = -2; k <= 2; k++) B(g, -98 + k * 4.4, sz, 0.8, 0.8, 0.1, 2.2, '#cbb99e'); }   // the bridge
road(-112, 0, 12, 9); road(0, -2, 5, 104); for (const sx of [-3.5, 3.5]) { paving(sx, -30, 2, 45); paving(sx, 27.5, 2, 40); }   // the narrow street that crosses it
road(34, -29, 4, 49); road(42, -51.5, 20, 4); road(40, 24, 4, 39); road(58, 42, 40, 4); road(-31, 19, 62, 4);   // to the hospital, to the far homes, and the busy road by the park
for (let x = -84; x < 86; x += 6) if (Math.abs(x) > 4) blk(g, x, 0, 2.6, 0.22, 0.1, 0.03, '#fff', { shadow: false, mat: FLAT('#f4f1e6') });
for (let k = 0; k < 6; k++) blk(g, -1.9 + k * 0.76, -25.5, 0.44, 3, 0.1, 0.03, '#fff', { shadow: false, mat: FLAT('#fffdf4') });   // the zebra crossing to the school
// the bus route that the child made, painted on the road: along Cross Street and up to the school
const line = (x, z, w, d) => blk(g, x, z, w, d, 0.11, 0.04, ORANGE, { shadow: false, mat: FLAT(ORANGE) });
line(-10, -0.9, 150, 0.36); line(-0.9, -12, 0.36, 23);
for (let x = -80; x <= 80; x += 16) { if (Math.abs(x) > 8) { lamp(x, -6.9, 1); lamp(x + 8, 6.9, -1); } }
// far hills, and a little of Eco Town across the river
for (let k = 0; k < 9; k++) { const x = -200 + k * 50, h = 14 + hash(k, 5) * 16; B(g, x, -190 - hash(k, 1) * 30, 70, 40, 0, h, CAR ? '#9fae8a' : '#7fbf78'); B(g, x + 8, -196, 40, 30, h, 6, CAR ? '#aab894' : '#8fcc86'); }
for (let k = 0; k < 6; k++) { const x = -118 - (k % 2) * 9, z = -34 + k * 14, p = group(g, x, 0, z); B(p, 0, 0, 5, 5, 0, 3.4, '#f3e3c6'); texBox(p, 0, 0, 5.6, 5.6, 3.4, 0.7, ROOF, 1.6, 1.6); texBox(p, 0, 0, 3.6, 3.6, 4.1, 0.7, ROOF2, 1.6, 1.6); tree(x + 5, z + 4, 1.1, 0, true); }
for (let k = 0; k < 26; k++) { const x = -150 + hash(k, 9) * 300, z = (hash(k, 4) > 0.5 ? 62 : -78) + hash(k, 6) * 30 * (hash(k, 4) > 0.5 ? 1 : -1); if (x < -108 || x > 104) tree(x, z, 1 + hash(k, 3) * 0.6, 0, x < -108); }

// ---- the clock tower, on the corner of the crossroads -----------------------------------------------------------------------------------
{ const t = group(g, -7.6, 0, -10.6); paving(-7.6, -10.6, 9, 6.2, 0, 0.24, PAVE2); texBox(t, 0, 0, 5.2, 5.2, 0, 17.5, wallMat('brick'), 2.2, 0.9); B(t, 0, 0, 6, 6, 0, 0.9, '#b9aa95'); B(t, 0, 2.62, 1.7, 0.2, 0.9, 2.9, '#3f78b5'); B(t, 0, 2.7, 2.3, 0.3, 3.8, 0.35, '#e9dfcd');
  clock(t, 0, 5.9, 2.66, 1.05, POSE.hour); B(t, 0, 0, 8.2, 8.2, 17.5, 0.5, '#e9dfcd'); for (const [x, z, w, d] of [[0, 4, 8.2, 0.25], [0, -4, 8.2, 0.25], [4, 0, 0.25, 8.2], [-4, 0, 0.25, 8.2]]) B(t, x, z, w, d, 18, 1.1, '#2f3a55');
  B(t, 0, 0, 6.2, 6.2, 18, 7.4, '#f3e3c6'); clock(t, 0, 21.8, 3.12, 2.4, POSE.hour); clock(t, 3.12, 21.8, 0, 2.4, POSE.hour, true); texBox(t, 0, 0, 7.2, 7.2, 25.4, 1.1, ROOF, 1.8, 1.8); texBox(t, 0, 0, 5, 5, 26.5, 1.1, ROOF2, 1.8, 1.8); texBox(t, 0, 0, 2.8, 2.8, 27.6, 1.1, ROOF, 1.8, 1.8); B(t, 0, 0, 0.3, 0.3, 28.7, 2.2, '#ffd257'); }

// ---- the shops, between the bridge and the crossroads ------------------------------------------------------------------------------------
const WALLS = ['#f6d9a8', '#f3c2b0', '#cfe3c2', '#f7e7b4', '#c9dcf0'], AWN = ['#e0503a', '#3f78b5', '#2e9b5a', '#e9ad1c', '#8a5fc2'];
for (const side of [-1, 1]) for (let k = 0; k < 5; k++) { const x = -58 + k * 10 + (side < 0 && k === 4 ? -0.6 : 0), z = side * 11.6, h = 5.2 + (k % 2) * 1.2, p = group(g, x, 0, z), f = -side * 4.02, c = (k + (side > 0 ? 2 : 0)) % 5;
  B(p, 0, 0, 9.4, 8, 0, h, WALLS[c]); B(p, 0, 0, 9.8, 8.4, h, 0.4, '#e9dfcd'); B(p, 0, 0, 7, 6, h + 0.4, 0.5, '#d8cbb4');
  blk(p, -1.3, f, 5.6, 0.12, 0.7, 2.1, '#fff', { shadow: false, mat: dawn ? GLOW('#ffd98a', 1.9) : M('#bfe6ff') }); B(p, 3, f, 1.5, 0.12, 0.24, 2.6, AWN[c]);
  for (let j = 0; j < 8; j++) B(p, -4.1 + j * 1.17, -side * 4.8, 1.17, 1.7, 3.0, 0.24, j % 2 ? '#fffdf4' : AWN[c]); B(p, 0, -side * 5.6, 9.36, 0.1, 2.6, 0.5, AWN[c]);
  if (h > 6) blk(p, 0, f, 5, 0.1, 4.6, 1.2, '#fff', { shadow: false, mat: M('#bfe6ff') });
  if (side < 0) block(0, -0.4, 9.4, 7.2, 9 + Math.round(hash(k, 77) * 3) * 3, p, h + 0.4); }

// ---- the homes by the river, and the far homes -------------------------------------------------------------------------------------------
const DOORS = ['#e0503a', '#3f78b5', '#ffd257', '#2e9b5a', '#8a5fc2', '#16a3a3'];
function home(x, z, i, y = 0) { const p = group(g, x, y, z); texBox(p, 0, 0, 5, 6, 0, 3.6, i % 2 ? wallMat('brick') : M('#f6e6c8'), 2, 0.8); texBox(p, 0, 0, 5.5, 6.6, 3.6, 0.7, ROOF, 1.6, 1.6); texBox(p, 0, 0, 5.5, 4.6, 4.3, 0.7, ROOF2, 1.6, 1.6); texBox(p, 0, 0, 5.5, 2.4, 5.0, 0.7, ROOF, 1.6, 1.6); B(p, 1.6, -1.2, 0.8, 0.8, 5, 1.6, '#b9aa95');
  B(p, -1.1, 3.02, 1.2, 0.12, 0, 2.2, DOORS[i % 6]); blk(p, 1.1, 3.02, 1.5, 0.1, 1.1, 1.3, '#fff', { shadow: false, mat: dawn ? GLOW('#ffd98a', 1.6) : M('#bfe6ff') }); B(p, -1.1, 3.6, 1.8, 1, 0, 0.2, '#cfc6b6'); return p; }
for (const z of [-26, -38, 26, 38]) for (let k = 0; k < 5; k++) home(-84 + k * 5.2, z, k + (z > 0 ? 3 : 0));
for (const z of [-21, 31]) paving(-73.6, z, 28, 2.4);
for (let k = 0; k < 5; k++) home(52 + k * 5.6, 34.5, k + 1); paving(63.2, 38.9, 30, 1.8);
for (const [x, z] of [[-90, -32], [-54, -30], [-90, 32], [-54, 34], [80, 33], [50, 49], [64, 49.5], [78, 48], [-66, -44], [-76, 46]]) tree(x, z, 1.3);

// ---- the school, one block north of the crossroads ---------------------------------------------------------------------------------------
paving(18.5, -24.6, 27, 8.4); paving(18.5, -14, 27, 12.6, 0, 0.12, PAVE2); paving(6.5, -25.5, 4, 3);
{ const p = group(g, 18.5, 0, -34); texBox(p, 0, 0, 17, 9, 0, 6.6, wallMat('brick'), 2.2, 0.9); B(p, 0, 0, 17.6, 9.6, 6.6, 0.5, '#e9dfcd'); B(p, 0, 0, 14, 7, 7.1, 0.7, '#b9553a');
  for (let k = 0; k < 5; k++) if (k !== 2) blk(p, -6 + k * 3, 4.52, 2, 0.1, 2.6, 2.2, '#fff', { shadow: false, mat: M('#bfe6ff') }); B(p, 0, 4.52, 2.6, 0.14, 0, 3.4, '#3f78b5'); B(p, 0, 5, 4.4, 1.6, 0, 0.3, '#cfc6b6'); B(p, 0, 4.9, 4, 1.4, 3.6, 0.3, '#ffd257');
  const t = group(g, 7.8, 0, -33); B(t, 0, 0, 4.2, 4.2, 0, 9.4, '#ffd257'); clock(t, 0, 7.4, 2.12, 1.45, POSE.hour); clock(t, 2.12, 7.4, 0, 1.45, POSE.hour, true); B(t, 0, 0, 5, 5, 9.4, 0.4, '#e9dfcd'); for (const [x, z] of [[-1.8, -1.8], [1.8, -1.8], [-1.8, 1.8], [1.8, 1.8]]) B(t, x, z, 0.5, 0.5, 9.8, 2, '#ffd257'); B(t, 0, 0, 1.1, 1.1, 10.3, 1.1, '#c98a2a'); texBox(t, 0, 0, 5, 5, 11.8, 0.7, ROOF, 1.6, 1.6); texBox(t, 0, 0, 3, 3, 12.5, 0.7, ROOF2, 1.6, 1.6);
  B(g, 29.6, -33, 3.2, 7, 0, 0.12, '#e9c98a'); B(g, 29.6, -34.5, 1, 3.4, 0.1, 1.5, '#e0503a'); B(g, 29.6, -31.4, 1, 3, 0.1, 0.7, '#e0503a'); tree(30, -27.6, 1.1); tree(25, -41, 1.2); tree(12, -41.5, 1.3); }
// the ten painted squares in front of the school, and the same in front of the hospital and the offices
const SQ = 2; function squares(x0, z, y, n = 10) { for (let i = 0; i < n; i++) { const x = x0 + i * SQ; for (const [dx, dz, w, d] of [[0, -0.93, 1.86, 0.14], [0, 0.93, 1.86, 0.14], [-0.93, 0, 0.14, 2], [0.93, 0, 0.14, 2]]) blk(g, x + dx, z + dz, w, d, y + 0.01, 0.03, '#fff', { shadow: false, mat: FLAT('#fffdf4') }); } }
const SCHOOL_X = 10, SCHOOL_Z = -23.4; squares(SCHOOL_X, SCHOOL_Z, 0.22);

// ---- the work district at the east end, and the hospital on its rise behind it -------------------------------------------------------------
for (const [x, w, h, m] of [[47, 10, 15, GLASS], [58.5, 10, 19, GLASS2], [70, 10, 16, GLASS], [80.5, 8, 12, GLASS2]]) { texBox(g, x, -13, w, 8.6, 0, h, m, 2.1, 2.1); B(g, x, -13, w + 0.4, 9, h, 0.4, '#e9f4f1'); texBox(g, x, -13, w - 3, 5.6, h + 0.4, 3, m, 2.1, 2.1); B(g, x, -13, w - 2.6, 6, h + 3.4, 0.3, '#e9f4f1'); texBox(g, x, -13, w - 6, 3, h + 3.7, 2, m, 2.1, 2.1); }
paving(64, 13.5, 40, 12, 0, 0.22, PAVE2); squares(50.2, 11.2, 0.22); squares(50.2, 14.6, 0.22); for (const x of [46.5, 68, 82]) tree(x, 17.5, 1); for (const x of [72, 78]) B(g, x, 12.5, 3, 0.9, 0.22, 0.6, '#b98a5a');
{ B(g, 66, -57, 40, 28, 0, 1.2, '#86c765'); texBox(g, 66, -57, 35, 24, 1.2, 1.2, GRASS, 6, 6); paving(64, -49.6, 26, 6.4, 2.4, 0.14, PAVE2); road(49.5, -51.5, 6, 4);
  const p = group(g, 68, 2.4, -61); B(p, 0, 0, 20, 8, 0, 8, '#fbf8f0'); B(p, 0, 0, 20.6, 8.6, 8, 0.4, '#dfe6ee'); B(p, -6, 0, 6, 6, 8.4, 2.4, '#fbf8f0'); for (let k = 0; k < 6; k++) for (const y of [1.4, 4.6]) blk(p, -8 + k * 3.2, 4.02, 2, 0.1, y, 2, '#fff', { shadow: false, mat: M('#bfe6ff') });
  for (const [dx, w, y, h] of [[-1.3, 0.9, 0, 3.6], [1.3, 0.9, 0, 3.6], [0, 2.6, 1.35, 0.9]]) blk(p, 4 + dx, 4.4, w, 0.5, 8.9 + y, h, '#2a6fd0', { mat: FLAT('#2a6fd0') }); B(p, 4, 4.1, 5.4, 0.3, 8.4, 4.6, '#fff'); B(p, -2, 4.6, 4.4, 2, 0, 3.2, '#2a6fd0', { op: 0.55 }); B(p, -2, 4.6, 5, 2.4, 3.2, 0.3, '#2a6fd0');
  tree(51, -64, 1.2, 2.4, true); tree(82, -50, 1.1, 2.4, true); }
const HOSP_X = 54, HOSP_Z = -49.4, HOSP_Y = 2.54; squares(HOSP_X, HOSP_Z, HOSP_Y);

// ---- the park, one block south, cut off from the shops by a busy road -----------------------------------------------------------------------
{ B(g, -24, 34, 34, 24, 0, 0.18, '#a5dc7c'); B(g, -32, 36, 10, 7, 0.1, 0.16, '#5cb6e2'); B(g, -32, 36, 8.6, 5.6, 0.12, 0.18, '#8fd3f2', { shadow: false });
  const b = group(g, -15, 0, 33); B(b, 0, 0, 6, 6, 0, 0.6, '#f4ecd8'); B(b, 0, 0, 4.4, 7.2, 0, 0.6, '#f4ecd8'); B(b, 0, 0, 7.2, 4.4, 0, 0.6, '#f4ecd8'); for (const [x, z] of [[-2.4, -2.4], [2.4, -2.4], [-2.4, 2.4], [2.4, 2.4]]) B(b, x, z, 0.3, 0.3, 0.6, 2.8, '#fffdf4'); B(b, 0, 0, 6.6, 6.6, 3.4, 0.4, '#e0503a'); B(b, 0, 0, 4.6, 4.6, 3.8, 0.5, '#f0705a'); B(b, 0, 0, 2.4, 2.4, 4.3, 0.5, '#e0503a');
  for (const [x, z] of [[-39, 25], [-39, 43], [-24, 43.5], [-9.5, 43], [-24, 25], [-9.5, 25.5], [-37, 31]]) tree(x, z, 1.25, 0, true); for (let x = -40; x <= -8; x += 2) B(g, x, 22.3, 1.9, 0.7, 0, 0.9, '#4f9a45', { tex: 'leaf' }); }

// ---- the tall blocks that fill the district, kept north of what the high view must show, or low enough not to hide it ------------------------
for (const x of [-50, -39, -28, -17]) { block(x, -25.5, 10, 8, 12 + hash(x, 1) * 5); block(x, -37, 10, 10, 16 + hash(x, 2) * 8); block(x, -50.5, 10, 11, 18 + hash(x, 3) * 9); }
for (const x of [-81, -70, -59]) block(x, -55, 10, 11, 14 + hash(x, 4) * 7);
block(10, -52, 10, 12, 18); block(21.5, -52, 10, 12, 23); block(10, -66, 10, 10, 26); block(21.5, -66, 10, 10, 20);
for (const [x, h] of [[46, 11], [57.5, 9], [69, 12], [80.5, 10]]) block(x, -29, 10.5, 9, h); block(96.5, -14, 9, 12, 16); block(96.5, 13, 9, 14, 9); block(96.5, -31, 9, 12, 20);
block(13, 25.5, 10.5, 10, 12); block(24.5, 25.5, 10.5, 10, 14); block(13, 39.5, 10.5, 12, 19); block(24.5, 39.5, 10.5, 12, 22); block(33.2, 39.5, 5, 12, 15);
block(-51, 30.5, 10.5, 10, 13); block(-51, 43.5, 10.5, 10, 17); block(-64, 50, 10, 6, 12);
B(g, 65, 25.3, 38, 8.4, 0.05, 0.05, '#6b7180');                                                                                                      // the car park south of the offices
for (let k = 0; k < 9; k++) for (const z of [23.2, 27.4]) { blk(g, 47.3 + k * 4.1, z, 0.16, 3.4, 0.1, 0.03, '#fff', { shadow: false, mat: FLAT('#e9e4d6') }); if (CAR ? (k + z | 0) % 5 !== 0 : (k + (z | 0)) % 3 === 0) car(49.3 + k * 4.1, z, 1, k + (z | 0)); }
if (!CAR) { for (const x of [-60, -44, -28, 14, 26, 44, 76]) tree(x, -7.6, 0.8); for (const x of [50, 62, 74]) tree(x, 31, 1); for (const [x, z] of [[8, -12], [8, 13], [-9, 13], [34, 14]]) tree(x, z, 1); }
const light = (x, z) => { const p = group(g, x, 0, z); B(p, 0, 0, 0.22, 0.22, 0, 3.6, '#22304d'); B(p, 0, 0, 0.6, 0.5, 3.6, 1.5, '#22304d'); for (let k = 0; k < 3; k++) blk(p, 0, 0, 0.66, 0.34, 3.72 + k * 0.46, 0.34, '#fff', { shadow: false, mat: (CAR ? k === 2 : k === 0) ? GLOW(CAR ? '#ff3b2f' : '#3ddc6a', 2.4) : FLAT('#3a3f4d') }); };
if (N !== 1) for (const [x, z] of [[3.2, -5.2], [-3.2, 5.2], [5.2, 3.4], [-5.2, -3.4]]) light(x, z);

// ---- bus stops that are always there --------------------------------------------------------------------------------------------------------
shelter(-66, -6.2); shelter(-30, -6.2); shelter(62, -6.4); if (N !== 4) shelter(5.2, -19);

// ---- what happens on this Monday ----------------------------------------------------------------------------------------------------------
const haze = (x, z, w, d, y, a = 0.3) => { const m = new THREE.MeshBasicMaterial({ color: '#9a917f', transparent: true, opacity: a * (CAR ? 0.6 : 0.3), depthWrite: false }), along = w > d; for (let k = 0; k < 9; k++) { const u = (k + 0.5) / 9 - 0.5 + (hash(k, x) - 0.5) * 0.1, len = (along ? w : d) * (0.2 + hash(k, 7) * 0.22), wid = (along ? d : w) * (0.55 + hash(k, 3) * 0.4);
  blk(g, x + (along ? u * w : (hash(k, 5) - 0.5) * 1.5), z + (along ? (hash(k, 5) - 0.5) * 1.5 : u * d), along ? len : wid, along ? wid : len, y + hash(k, 9) * 2.4, 0.9 + hash(k, 2) * 1.3, '#888', { shadow: false, mat: m }); } };
const rowOf = (x0, z, y, n, skip = []) => { for (let i = 0; i < 10; i++) if (i < n && !skip.includes(i)) peep(x0 + i * SQ, z, y); };
const spot = (x, z, w, d, y = 0.12) => glowMarks(place(g, x, z, w, d, y, { h: 0.1 }));
const sign = (text, pos, cls = 'tap') => plate(s, text, pos, cls);

if (N === 1) {                                                                                           // seven o'clock: the family sets off
  const fam = [[-4.6, -5.5, 0, 0.75, ['up', 'down']], [-6.2, -6.1, 1, 0.6, ['down', 'down']], [-3.2, -6.6, 2, 0.9, ['down', 'up']]];
  for (const [x, z, i, t, arms] of fam) { fig(g, x, 0.22, z, { ...FAMILY[i], turn: t, arms, pack: i === 0 ? '#ffd257' : undefined, bag: i === 1 ? '#c98a5a' : undefined }); flagAt(x + 0.55, z - 0.25, FAMILY[i].k * 0.92, 0.22); }
  const sp = group(g, -13.2, 0.22, -5.3); B(sp, 0, 0, 0.22, 0.22, 0, 4.4, '#2f3a55'); const arm = (y, east, len) => { B(sp, east ? len / 2 + 0.1 : 0, east ? 0 : -(len / 2 + 0.1), east ? len : 0.14, east ? 0.14 : len, y, 0.62, '#fffdf4'); };
  arm(3.6, true, 2.2); arm(2.8, true, 2.4); arm(2.0, true, 2.2);
  sign('School', [-11.9, 4.05, -5.3], ''); sign('Hospital', [-11.8, 3.2, -5.3], ''); sign('Offices', [-11.9, 2.38, -5.3], '');
  bus(-23, -2.3, 0); for (const [x, z] of [[-27.5, -6.3], [-29, -5.6], [-31, -6.4]]) fig(g, x, 0.22, z, { shirt: SHIRTS[(x * -1 | 0) % 6], turn: 2.6, k: 1.2, skin: SKIN[(x * -1 | 0) % 4] });
  car(-46, 2.2, 2, 2); fig(g, -14.5, 0.22, 6.4, { shirt: SHIRTS[3], turn: 1.2, k: 1.25, step: 0.12, hair: HAIR[2] }); cyclist(-34, 2.8, true);
  sign('7 o\'clock', [-7.6, 8.9, -7.9], 'on');
}

// the queues, the buses and the haze, as seen at eight and at nine
function monday() { const q = second ? [26, 32] : [8, 14, 20, 32, 38]; if (CAR) { [-52, -24, -10, 12, 22, 34, 46, 56, 74].forEach((x, i) => car(x, 2.3, 2, i + 2)); [44, 50, 56, 68].forEach((x, i) => car(x, -2.3, 0, i + 3)); [10, 16, 28, 34].forEach((z, i) => car(1.2, z, 3, i)); haze(-34, 0, 50, 9, 4.6, 0.3); haze(52, -1, 34, 9, 4.4, 0.36); } q.forEach((x, i) => car(x, -2.3, 0, i)); if (!second) bus(26.5, -2.3, 0); haze(second ? 30 : 23, -3, second ? 14 : 40, 8, 4.2, second ? 0.26 : 0.42); if (!second) haze(16, -2, 24, 7, 7, 0.3);
  if (N !== 7) { for (const [z, i] of [[-20, 1], [-31.5, 3], [-38, 4]]) car(-1.2, z, 1, i); bus(-1.2, -11.6, 1); if (high) haze(-1, -22, 6, 26, 4, 0.22); } else { bus(-1.2, -19.5, 1); car(-1.2, -34, 1, 3); }
  for (const [x, i] of [[-40, 2], [-70, 4], [60, 1]]) car(x, 2.3, 2, i); for (const [x, i] of [[-50, 3], [-20, 0]]) car(x, 19, x < -30 ? 0 : 2, i); shuttle(34, -34, 1); }

if (running) {                                                                                          // eight o'clock: the morning plays
  monday(); let k = 0; const walk = (x, z) => peep(x + (hash(k, 1) - 0.5) * 1.2, z + (hash(k++, 2) - 0.5) * 1.2);
  for (let x = -84; x < 86; x += 3.7) { if (Math.abs(x) > 5) { if (hash(x, 1) > 0.25) walk(x, -6.2); if (hash(x, 2) > 0.35) walk(x, 6.2); } }
  for (let z = -46; z < 44; z += 3.4) if (Math.abs(z) > 9) { if (hash(z, 3) > 0.3) walk(3.5, z); if (hash(z, 4) > 0.5) walk(-3.5, z); }
  for (const z of [-21, 31]) for (let x = -86; x < -60; x += 3) if (hash(x, z) > 0.4) walk(x, z); for (let x = 52; x < 76; x += 4.5) walk(x, 39); for (let x = 14; x < 28; x += 3.2) walk(x, -24.5);
  for (const [x, z] of [[52, 12], [57, 15], [63, 11], [70, 14], [-20, 30], [-28, 40], [-12, 27], [36.2, 20], [36.4, 30], [36.3, -16], [43.6, 12]]) walk(x, z);
  for (const [x, z, a] of [[-44, 3.6, true], [-12, -3.6, true], [48, 3.4, true], [1.5, 24, false], [1.4, -42, false], [40.6, 16, false]]) cyclist(x, z, a);
  // the family, each with a flag and a yellow place to click
  for (const [x, z, i] of [[3.6, -15.5, 0], [36.6, -22, 1], [53, -6.2, 2]]) { peep(x, z); flagAt(x + 0.9, z, 2.3); spot(x + 0.3, z, 4.6, 4.6, 0.26); sign(['To the school', 'To the hospital', 'To the offices'][i], [x + 0.3, 8.2, z], i === 0 ? 'tap' : 'on'); }
  sign('8 o\'clock', [-7.6, 31.5, -10.6], 'on');
}

if (N === 3 || N === 5 || N === 6 || N === 7) {                                                         // nine o'clock: everything has stopped
  monday(); rowOf(SCHOOL_X, SCHOOL_Z, 0.22, second ? 9 : 8); rowOf(HOSP_X, HOSP_Z, HOSP_Y, 8); rowOf(50.2, 11.2, 0.22, second ? 7 : 8); rowOf(50.2, 14.6, 0.22, second ? 7 : 8);
  for (const [x, z] of [[9, -6.2], [16, -6.3], [22, -6.1], [3.6, -9.5]]) peep(x, z); if (second) for (const [x, z] of [[40, 6.3], [44, 6.2], [48, 6.4], [31, -6.2]]) peep(x, z);   // people who are late and still on their way
  if (!second) for (let k = 0; k < 5; k++) { peep(50.8 + k * 5.6, 38.9); if (k % 2 === 0) peep(52.4 + k * 5.6, 39.1); }                                                              // people at the far homes who never left
  for (const [x, z] of [[33.2, -6.6], [35, -6.9], [36.4, -6.5]]) peep(x, z);                                                                                                         // people waiting to cross to the hospital road
  sign('9 o\'clock', [-7.6, 31.5, -10.6], 'on');
}
if (N === 3) { spot(SCHOOL_X + 9, SCHOOL_Z, 22, 4.2, 0.24); spot(HOSP_X + 9, HOSP_Z, 22, 4.2, HOSP_Y + 0.02); spot(23, 6.2, 36, 2.6, 0.24); spot(63.2, 38.9, 29, 2.4, 0.24);
  sign('The school', [20, 13, -36]); sign('The hospital', [84, 5, -47]); sign('Cross Street', [23, 3, 9.5]); sign('The far homes', [63, 10, 33]); }
if (N === 6) {                                                                                           // three places for the new bus stop
  for (let z = 2; z < 41; z += 2.6) line(39.1, z, 0.45, 1.5); for (let x = 39.6; x < 47; x += 2.6) line(x, 41.1, 1.5, 0.45);
  spot(44.4, 13, 4.6, 4.6); spot(44.4, 28, 4.6, 4.6); spot(46.6, 38.6, 5, 3.6, 0.12); shelter(46.6, 38.4, 0);
  sign('Here?', [44.4, 3.6, 13], 'on'); sign('Here?', [44.4, 3.6, 28], 'on'); sign('New bus stop', [46.6, 6.4, 38.6], 'tap');
}
if (second) { line(39.1, 21.5, 0.45, 40); line(43, 41.1, 8, 0.45); shelter(46.6, 38.4, 0); bus(51, 42.9, 2); sign('New bus stop', [46.6, 7, 38.6], 'on'); }

if (N === 4) {                                                                                           // at eye level in front of the school
  const kids = [[SHIRTS[0], 0, 0.86], [SHIRTS[3], 2, 0.92], ['#d85a9a', 1, 0.88], [SHIRTS[1], 1, 0.8], [SHIRTS[4], 3, 0.95], [SHIRTS[2], 0, 0.84], null, [SHIRTS[5], 2, 0.9]];
  kids.forEach((q, i) => { const x = SCHOOL_X + i * SQ; if (!q) { fig(g, x, 0.24, SCHOOL_Z, { ...FAMILY[0], k: 0.92, pack: '#ffd257', turn: 1.05, arms: ['down', 'up'] }); flagAt(x + 0.5, SCHOOL_Z - 0.3, 0.86, 0.24); return; }
    fig(g, x, 0.24, SCHOOL_Z, { shirt: q[0], skin: SKIN[q[1]], hair: HAIR[(i * 2) % 5], k: q[2], turn: 0.9 + (hash(i, 1) - 0.5) * 0.5, pack: i % 3 === 0 ? '#3f78b5' : undefined, arms: i === 5 ? ['up', 'down'] : ['down', 'down'], long: i % 2 === 1 }); });
  fig(g, 20.5, 0.52, -28.6, { shirt: '#16a3a3', legs: '#4a556e', skin: SKIN[1], hair: HAIR[0], k: 1.3, turn: 0.7, arms: ['down', 'up'] });                                          // a teacher at the door
  for (const [z, i] of [[-20.2, 1], [-31.5, 3], [-38, 4]]) car(-1.2, z, 1, i); bus(-1.2, -10.4, 1); haze(-1, -16, 6, 24, 3.4, 0.36);
  tree(27, -9.4, 1); B(g, 15, -10.5, 3, 0.9, 0, 0.6, '#b98a5a'); B(g, 15, -10.1, 3, 0.2, 0.6, 0.7, '#b98a5a');
  sign('2 empty squares', [SCHOOL_X + 8.6 * SQ, 0.1, SCHOOL_Z + 1.2], 'on'); sign('9 o\'clock', [7.8, 13.6, -33], 'on'); sign('The late bus', [-1.2, 5.2, -10.4], '');
}

// ---- flat signs over the picture ------------------------------------------------------------------------------------------------------------
const ov = document.createElement('div'); ov.id = 'ov'; $('view').append(ov);
const person = (on) => `<svg viewBox="0 0 26 44"><circle cx="13" cy="9" r="7" fill="${on ? '#1f2a44' : 'none'}" stroke="#1f2a44" stroke-width="2.5" ${on ? '' : 'stroke-dasharray="4 3"'}/><rect x="4.5" y="18" width="17" height="24" rx="6" fill="${on ? '#1f2a44' : 'none'}" stroke="#1f2a44" stroke-width="2.5" ${on ? '' : 'stroke-dasharray="4 3"'}/></svg>`;
const ten = (n) => `<div class="ten">${Array.from({ length: 10 }, (_, i) => person(i < n)).join('')}</div>`;
const HAPPY = '<svg viewBox="0 0 52 52"><circle cx="26" cy="26" r="22" fill="#fff" stroke="#1f2a44" stroke-width="4"/><path d="M15 27l8 8 15-18" fill="none" stroke="#1f2a44" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const CHANGE = '<svg viewBox="0 0 52 52"><rect x="5" y="5" width="42" height="42" rx="5" fill="#fff" stroke="#1f2a44" stroke-width="4"/><path d="M15 37l3-10 15-15 7 7-15 15z" fill="none" stroke="#1f2a44" stroke-width="4" stroke-linejoin="round"/></svg>';
const MOUSE = (x, y) => `<svg class="mouse" style="left:${x}px;top:${y}px" viewBox="0 0 40 48"><path d="M5 3l28 22-13 2 8 15-7 3-8-15-8 9z" fill="#fff" stroke="#1f2a44" stroke-width="3.5" stroke-linejoin="round"/></svg>`;
if (N === 5) { const r = (t, sub, mid, slot, now) => `<div class="orow"><div><b>${t}</b><small>${sub}</small></div>${mid}<div class="slot ${now ? 'now' : ''}">${slot}</div></div>`;
  ov.innerHTML = `<div class="dim"></div><div class="board"><h2>Monday morning</h2>
    ${r('Arriving on time', '8 of every 10', ten(8), HAPPY)}
    ${r('Pollution', 'Some', '<div class="bar"><i class="on">A little</i><i class="on">Some</i><i>A lot</i></div>', CHANGE)}
    ${r('Safe journeys', '7 of every 10', ten(7), HAPPY, true)}
    ${r('Every neighbourhood', '6 of every 10', ten(6), '')}</div>
    <div class="stamps"><h3>Your stamps</h3>${HAPPY}<span>I am happy with this</span>${CHANGE}<span>I would change this</span></div>${MOUSE(788, 372)}`; }
if (N === 7) ov.innerHTML = '<div class="photo"><img src="pictures/03.jpg" alt="">First Monday</div>';

// ---- on the stage ---------------------------------------------------------------------------------------------------------------------------
let frames = 0; s.tick = () => { if (++frames === 6) window.ready = true; };
window.rush = s; setScene(s); start();
