// Posed still pictures for the six wireframe screens of "Redesign the Street". This is not a playable part: there is no game logic and no band.
// scenes.html?s=N poses the picture for screen N (1 to 6). The place is built with the level kit's blocks, stage and lighting, which are used unchanged.
// The street runs away from the camera along -z. Its six spaces are each 3 wide, from x = -9 to x = 9, and it is 66 long, from the foot of the bridge to the crossroads.
import { B, M, group, fig, place, texBox, tileMat, familyGroup, FAMILY, SHIRTS, SKIN, HAIR, hash, THREE } from '../../level-kit/blocks.js';
import { newScene, setScene, start, plate, glowMarks, hot, project, canvas, view } from '../../level-kit/stage.js';

const N = Math.max(1, Math.min(6, +new URLSearchParams(location.search).get('s') || 1));
const CT = new URLSearchParams(location.search).has('cartown');   // a test look only: scenes.html?s=2&cartown draws screen 2 in the look of the car town reference picture
// The car town look (owner, 30 Nov 2026): the street starts as car town and becomes brighter and greener through the child's choices.
// MOOD is how far the street has come for this screen: 0 is car town as the child finds it, and 1 is the clearest and greenest.
const MOOD = CT ? 0 : [0, 0, 0, 0.3, 0.7, 1, 0.85][N], mixc = (a, b, t) => '#' + new THREE.Color(a).lerp(new THREE.Color(b), t).getHexString(), OLD = CT || N <= 2;
const LEN = 46, Z0 = -1, lane = (i) => -7.5 + i * 3, zt = (t) => Z0 - 3 - t * (LEN - 8);
const GLOW = (hex, k = 1.6) => new THREE.MeshBasicMaterial({ color: hot(hex, k) });

// ---- painted words on the ground, so that a strip is never told apart by its colour alone ----
function decal(g, text, x, z, w, d, colour = '#ffffff', y = 0.2) { const c = document.createElement('canvas'); c.width = 256; c.height = 128; const q = c.getContext('2d'); q.fillStyle = colour; q.font = `900 ${text.length > 5 ? 62 : text.length > 3 ? 78 : 100}px Arial, sans-serif`; q.textAlign = 'center'; q.textBaseline = 'middle'; q.fillText(text, 128, 68);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), new THREE.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false })); m.rotation.x = -Math.PI / 2; m.position.set(x, y, z); g.add(m); return m; }
function upright(g, text, x, y, z, w, h, colour = '#ffffff', back = false) { const m = decal(g, text, x, z, w, h, colour, y); m.rotation.x = 0; if (back) m.rotation.y = Math.PI; return m; }

// ---- vehicles and people ----
// dir is 1 for a vehicle that drives away from the camera and -1 for one that comes towards it
function car(g, x, z, dir, colour) { const p = group(g, x, 0.12, z); p.rotation.y = dir > 0 ? 0 : Math.PI;
  B(p, 0, 0, 1.9, 3.9, 0.32, 0.75, colour); B(p, 0, 0.25, 1.7, 2.1, 1.07, 0.66, colour); B(p, 0, 0.25, 1.74, 1.7, 1.15, 0.46, '#2a3550', { raw: true }); B(p, 0, 0.25, 1.5, 2.14, 1.15, 0.46, '#2a3550', { raw: true });
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) B(p, sx * 0.9, sz * 1.25, 0.3, 0.8, 0, 0.8, '#1c2130', { raw: true });
  for (const sx of [-1, 1]) { B(p, sx * 0.62, 1.96, 0.4, 0.06, 0.62, 0.24, '#c8402f', { raw: true }); B(p, sx * 0.62, -1.96, 0.4, 0.06, 0.62, 0.24, '#f4eedc', { raw: true }); } return p; }
function van(g, x, z, dir) { const p = group(g, x, 0.12, z); p.rotation.y = dir > 0 ? 0 : Math.PI; B(p, 0, 0.5, 2.1, 3.6, 0.35, 2.1, '#f1efe8'); B(p, 0, -1.9, 2.0, 1.3, 0.35, 1.35, '#f1efe8'); B(p, 0, -2.0, 1.8, 1.0, 1.0, 0.6, '#2a3550', { raw: true }); B(p, 0, 0.5, 2.14, 3.0, 1.2, 0.4, '#e07b39');
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) B(p, sx * 1.0, sz * 1.5, 0.3, 0.85, 0, 0.85, '#1c2130', { raw: true }); for (const sx of [-1, 1]) B(p, sx * 0.7, 2.32, 0.4, 0.06, 0.6, 0.24, '#c8402f', { raw: true }); return p; }
function bus(g, x, z, dir) { const p = group(g, x, 0.12, z); p.rotation.y = dir > 0 ? 0 : Math.PI; const L = 8.4;
  B(p, 0, 0, 2.5, L, 0.4, 2.7, '#2fa866'); B(p, 0, 0, 2.54, L - 0.5, 1.5, 1.0, '#22304d', { raw: true }); B(p, 0, 0, 2.3, L + 0.04, 1.5, 1.0, '#22304d', { raw: true }); B(p, 0, 0, 2.56, L + 0.06, 2.6, 0.5, '#f6f0dc'); B(p, 0, 0, 2.56, L + 0.06, 0.4, 0.3, '#1f7a4a');
  for (let k = 0; k < 5; k++) for (const sx of [-1, 1]) { B(p, sx * 1.27, -3 + k * 1.5, 0.08, 0.14, 1.5, 1.0, '#2fa866'); B(p, sx * 1.0, -3.4 + k * 1.5, 0.4, 0.44, 1.62, 0.46, SKIN[(k + (sx > 0 ? 1 : 0)) % 4], { raw: true }); B(p, sx * 1.0, -3.4 + k * 1.5, 0.44, 0.48, 2.0, 0.14, HAIR[(k * 2 + (sx > 0 ? 1 : 0)) % 5], { raw: true }); }
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) B(p, sx * 1.15, sz * 2.7, 0.34, 1.0, 0, 1.0, '#1c2130', { raw: true });
  B(p, 0, L / 2 + 0.03, 1.5, 0.06, 2.62, 0.44, '#1c2130', { raw: true }); upright(p, '7', 0, 2.84, L / 2 + 0.08, 0.9, 0.45, '#ffd257'); B(p, 0, -L / 2 - 0.03, 1.5, 0.06, 2.62, 0.44, '#1c2130', { raw: true }); upright(p, '7', 0, 2.84, -L / 2 - 0.08, 0.9, 0.45, '#ffd257', true);
  for (const sx of [-1, 1]) B(p, sx * 0.9, L / 2 + 0.03, 0.4, 0.06, 0.8, 0.26, '#c8402f', { raw: true }); return p; }
const somebody = (g, x, z, k, o = {}) => fig(g, x, o.y ?? 0.3, z, { k: 0.95 + hash(k, 3) * 0.3, shirt: SHIRTS[Math.floor(hash(k, 5) * 6)], legs: ['#2b3a55', '#4a556e', '#6b4a3a'][k % 3], skin: SKIN[Math.floor(hash(k, 7) * 4)], hair: HAIR[Math.floor(hash(k, 9) * 5)], long: hash(k, 11) > 0.6, turn: o.turn ?? (hash(k, 13) - 0.5) * 0.8, arms: o.arms || (hash(k, 15) > 0.75 ? ['up', 'down'] : ['down', 'down']), step: o.step, ...o.more });
function rider(g, x, z, dir, k) { const p = group(g, x, 0.14, z); p.rotation.y = dir > 0 ? Math.PI : 0;   // a person faces +z before turning, so one who rides away is turned round
  for (const sz of [-0.62, 0.62]) { B(p, 0, sz, 0.1, 0.8, 0, 0.8, '#1c2130', { raw: true }); B(p, 0, sz, 0.14, 0.3, 0.25, 0.3, '#dfe4ea', { raw: true }); } B(p, 0, 0, 0.1, 1.3, 0.62, 0.12, '#e0503a'); B(p, 0, 0.6, 0.6, 0.1, 1.05, 0.1, '#1c2130', { raw: true }); B(p, 0, 0.6, 0.1, 0.1, 0.6, 0.5, '#e0503a');
  fig(p, 0, 0.5, -0.2, { k: 0.9, sit: true, shirt: SHIRTS[k % 6], skin: SKIN[k % 4], hair: HAIR[(k + 2) % 5], hat: ['#f6f0dc', '#3f78b5', '#e0503a'][k % 3], arms: ['fwd', 'fwd'] }); return p; }
function tree(g, x, z, k, gold) { const p = group(g, x, 0.25, z), c = gold ? ['#f2b53a', '#e9912e'][Math.round(hash(x, z))] : ['#58b24a', '#47a03f', '#7cc65c'][Math.floor(hash(x, z) * 3)]; B(p, 0, 0, 0.4 * k, 0.4 * k, 0, 2.2 * k, '#7a5230', { tex: 'bark' }); B(p, 0, 0, 2.5 * k, 2.5 * k, 2.0 * k, 1.5 * k, c, { tex: 'leaf' }); B(p, 0.1, -0.1, 1.7 * k, 1.7 * k, 3.5 * k, 1.0 * k, c, { tex: 'leaf' }); return p; }

// ---- the six kinds of strip. Each lies in space i for the whole length of the street ----
function strip(g, i, kind) { const x = lane(i), zc = Z0 - LEN / 2;
  if (kind === 'car' || kind === 'park') { B(g, x, zc, 2.96, LEN, 0, 0.12, '#565b69'); for (let k = 0; k < Math.floor(LEN / 6); k++) for (const s of [-1, 1]) B(g, x + s * 1.42, Z0 - 3 - k * 6, 0.1, 2.6, 0.12, 0.02, '#f1efe8', { shadow: false, raw: true }); }
  if (kind === 'car') { decal(g, 'CARS', x, Z0 - 3, 2.7, 2.6); decal(g, 'CARS', x, Z0 - 26, 2.7, 2.6); }
  if (kind === 'park') { decal(g, 'PARK', x, Z0 - 3, 2.7, 2.6); for (let k = 0; k < Math.floor((LEN - 5) / 6.2); k++) B(g, x, Z0 - 5 - k * 6.2, 2.9, 0.14, 0.12, 0.02, '#f1efe8', { shadow: false, raw: true }); }
  if (kind === 'bus') { B(g, x, zc, 2.96, LEN, 0, 0.14, '#cf5a3f'); for (const s of [-1, 1]) B(g, x + s * 1.38, zc, 0.14, LEN, 0.14, 0.02, '#f6f0dc', { shadow: false, raw: true }); decal(g, 'BUS', x, Z0 - 3, 2.7, 2.8); decal(g, 'BUS', x, Z0 - 26, 2.7, 2.8); }
  if (kind === 'cycle') { B(g, x, zc, 2.96, LEN, 0, 0.14, '#2aa39a'); B(g, x, zc, 0.1, LEN, 0.14, 0.02, '#f6f0dc', { shadow: false, raw: true }); decal(g, 'BIKES', x, Z0 - 3, 2.8, 2.6); decal(g, 'BIKES', x, Z0 - 26, 2.8, 2.6); }
  if (kind === 'path') { texBox(g, x, zc, 2.96, LEN, 0, 0.3, tileMat('pave', CT ? '#d2ccbd' : mixc('#d2ccbd', '#f3e3c2', MOOD)), 1.5, 1.5); for (let k = 0; k < 3; k++) { const z = Z0 - 12 - k * 15, s = i < 3 ? -1 : 1; B(g, x + s * 1.1, z, 0.16, 0.16, 0.3, 3.4, '#22304d'); B(g, x + s * 0.8, z, 0.8, 0.3, 3.6, 0.24, '#22304d'); B(g, x + s * 0.6, z, 0.4, 0.26, 3.5, 0.12, '#fff3c8', { raw: true }); } }
  if (kind === 'trees') { B(g, x, zc, 2.96, LEN, 0, 0.25, '#6cbf52', { tex: 'grass' }); for (let k = 0; k < 6; k++) tree(g, x, Z0 - 5 - k * 7.4, 1 + hash(k, i) * 0.25, k % 3 === 1); for (let k = 0; k < 3; k++) { const z = Z0 - 8.7 - k * 14.8; B(g, x, z, 1.6, 0.5, 0.5, 0.14, '#c98a5a', { tex: 'board' }); for (const s of [-1, 1]) B(g, x + s * 0.6, z, 0.14, 0.4, 0.25, 0.25, '#22304d'); } }
  if (kind === 'bare') { B(g, x, zc, 2.96, LEN, 0, 0.06, '#d8d0c0'); } }

// ---- the place: shops on both sides, the clock tower at the crossroads, the work district behind, and the foot of the bridge in front ----
function canyon(g, s) { const cols = ['#a9a294', '#c4bba6', '#8e8c88', '#b8ae98', '#9c9a95']; let z = Z0 + 3, k = 0;
  while (z > Z0 - LEN + 2) { const w = 9 + hash(k, s + 60) * 4, h = 17 + Math.floor(hash(k, s + 64) * 5) * 2.6, zc = z - w / 2; B(g, s * 15, zc, 12, w - 0.15, 0, h, cols[(k * 2 + (s > 0 ? 1 : 0)) % 5], { raw: true });
    for (let j = 0; j < Math.floor((w - 1) / 1.9); j++) for (let f = 0; f * 2.6 + 4.6 < h; f++) B(g, s * 9.0, zc - w / 2 + 1.4 + j * 1.9, 0.14, 0.95, 2.6 + f * 2.6, 1.3, ['#6f8fc0', '#5f7fb4', '#7d9bc8'][(j + f + k) % 3], { raw: true });
    if (k === 0) for (let j = 0; j < 4; j++) for (let f = 0; f * 2.6 + 4.6 < h; f++) B(g, s * (10.6 + j * 2.3), Z0 + 3.02, 1.0, 0.14, 2.6 + f * 2.6, 1.3, '#6f8fc0', { raw: true });
    z -= w; k++; } }
function redLight(g, x, z) { const p = group(g, x, 0.3, z); B(p, 0, 0, 0.26, 0.26, 0, 4.2, '#1c2130', { raw: true }); B(p, 0, 0, 0.9, 0.7, 4.2, 2.4, '#1c2130', { raw: true }); B(p, 0, 0.36, 0.6, 0.1, 5.75, 0.6, '#ff4a3a', { mat: GLOW('#ff4a3a', 1.3), shadow: false }); B(p, 0, 0.36, 0.6, 0.1, 5.05, 0.5, '#4a4030', { raw: true }); B(p, 0, 0.36, 0.6, 0.1, 4.4, 0.5, '#2e4034', { raw: true }); }
function shops(g, s) { if (CT) return canyon(g, s); const cols = ['#f2d9a6', '#e9a878', '#f4e7c8', '#d98b6a', '#cfe0c4', '#efc79a', '#e6b3a0', '#f0dcb0'], awn = ['#d2553a', '#3f78b5', '#2e9b5a', '#e0a23a'], plain = ['#a9a294', '#c4bba6', '#8e8c88', '#b8ae98', '#9c9a95']; let z = Z0 + 3, k = 0;
  // shop fronts and awnings at street level, and a tall plain block of flats rising above each one. The blocks on the left near the crossroads are lower, so that the clock can be seen
  while (z > Z0 - LEN + 2) { const w = 6.5 + hash(k, s) * 3, zc = z - w / 2, x = s * 13.5, c = mixc('#b3ab9c', cols[(k * 3 + (s > 0 ? 1 : 0)) % 8], 0.2 + 0.8 * MOOD), low = s < 0 && zc < -24, h = low ? 11.4 : 17.3 + Math.floor(hash(k, s + 4) * 4) * 2.6;
    B(g, x, zc, 9, w - 0.1, 0, 4.6, c, { raw: true }); B(g, x, zc, 9.3, w - 0.3, 4.6, 0.3, mixc('#c9c1b1', '#f6f0dc', MOOD), { raw: true }); B(g, x + s * 0.3, zc, 8.6, w - 0.15, 4.9, h - 4.9, plain[(k * 2 + (s > 0 ? 1 : 0)) % 5], { raw: true });
    B(g, s * 9.02, zc, 0.12, w - 1.6, 0.4, 2.6, '#2a3550', { raw: true }); B(g, s * 8.98, zc + w / 2 - 1.2, 0.2, 1.1, 0.3, 2.5, '#7a4a22');
    for (let j = 0; j < Math.floor((w - 1) / 1.9); j++) for (let f = 0; 5.9 + f * 2.6 + 1.9 < h; f++) B(g, s * 9.5, zc - w / 2 + 1.4 + j * 1.9, 0.14, 0.95, 5.9 + f * 2.6, 1.3, ['#6f8fc0', '#5f7fb4', '#7d9bc8'][(j + f + k) % 3], { raw: true });
    if (k === 0) for (let j = 0; j < 4; j++) for (let f = 0; 5.9 + f * 2.6 + 1.9 < h; f++) B(g, s * (10.8 + j * 2.2), z - 0.05, 1.0, 0.14, 5.9 + f * 2.6, 1.3, '#6f8fc0', { raw: true });
    for (let j = 0; j < Math.floor((w - 0.8) / 0.7); j++) B(g, s * 8.2, zc - (w - 0.8) / 2 + 0.35 + j * 0.7, 1.7, 0.7, 3.3, 0.22, j % 2 ? mixc('#cbc4b6', '#f6f0dc', MOOD) : mixc('#9f988c', awn[k % 4], 0.3 + 0.7 * MOOD), { raw: true });
    if (MOOD >= 0.7) { B(g, s * 8.55, zc - w / 2 + 0.9, 0.7, 1.3, 0.3, 0.55, '#c98a5a', { tex: 'board' }); B(g, s * 8.55, zc - w / 2 + 0.9, 0.8, 1.4, 0.85, 0.6, '#58b24a', { tex: 'leaf' }); }
    if (MOOD >= 0.85 && low) { B(g, x + s * 0.3, zc, 7.6, w - 1.2, h, 0.4, '#6cbf52', { tex: 'grass' }); }
    z -= w; k++; } }
function tower(g) { const p = group(g, -13.5, 0, Z0 - LEN - 5.5); B(p, 0, 0, 6, 6, 0, 13, '#eadcbc'); B(p, 0, 0, 6.8, 6.8, 13, 0.6, '#f6f0dc'); B(p, 0, 0, 5.6, 5.6, 13.6, 5, '#eadcbc'); B(p, 0, 0, 6.4, 6.4, 18.6, 0.7, '#2aa39a'); B(p, 0, 0, 4.4, 4.4, 19.3, 1.2, '#2aa39a'); B(p, 0, 0, 2.4, 2.4, 20.5, 1.2, '#2aa39a'); B(p, 0, 0, 0.5, 0.5, 21.7, 1.3, '#ffd257');
  for (const [dx, dz] of [[0, 1], [1, 0]]) { const f = group(p, dx * 2.85, 13.9, dz * 2.85); if (dx) f.rotation.y = Math.PI / 2; B(f, 0, 0, 4.4, 0.14, 0, 4.4, '#22304d', { raw: true }); B(f, 0, 0.06, 3.8, 0.14, 0.3, 3.8, '#fffaf0', { raw: true }); B(f, 0, 0.14, 0.3, 0.1, 2.2, 1.5, '#22304d', { raw: true }); B(f, 0.55, 0.14, 1.1, 0.1, 2.05, 0.3, '#22304d', { raw: true }); } }
function district(g, hazy) { B(g, 0, -40, 400, 400, -1, 1, '#cfc6b4');
  texBox(g, 0, 10.5, 60, 23, 0, 0.3, tileMat('pave', CT ? '#cfc8b8' : mixc('#cfc8b8', '#efe2c8', MOOD)), 2, 2);                                   // the foot of the bridge
  for (let k = 0; k < 4; k++) B(g, 0, 22 + k * 1.2, 60, 1.2, 0.3, 0.45 * (k + 1), '#e6d7b8');              // the first steps up to the bridge
  shops(g, -1); shops(g, 1); tower(g);
  for (const sd of [-1, 1]) { for (let k = 0; k < 7; k++) { const h = 24 + hash(k, sd + 30) * 7; B(g, sd * (CT ? 29 : 25.5), 4 - k * 11, 15, 10.8, 0, h, ['#9a917f', '#aaa08b', '#8d8676', '#b3a994'][(k + (sd > 0 ? 2 : 0)) % 4], { raw: true }); if (k === 0 && !CT) for (let j = 0; j < 5; j++) for (let f = 0; f < 8; f++) B(g, sd * (20 + j * 2.4), 9.42, 1.0, 0.12, 3.3 + f * 2.6, 1.3, '#6f8fc0', { raw: true }); }
    
    }
  B(g, 0, Z0 - LEN - 5.5, 400, 9, 0, 0.1, '#565b69'); for (const sd of [-1, 1]) for (let k = 0; k < 8; k++) B(g, sd * (38 + k * 13), Z0 - LEN - 20, 12, 12, 0, 16 + hash(k, sd + 50) * 14, ['#a79c86', '#978d7c', '#b6ab95'][k % 3], { raw: true }); B(g, 0, Z0 - LEN - 55, 18, 90, 0, 0.1, '#565b69');   // the street that crosses, and Cross Street going on to the east
  for (let k = 0; k < 12; k++) { const s = k % 2 ? 1 : -1, z = Z0 - LEN - 16 - Math.floor(k / 2) * 13, h = 16 + hash(k, 21) * 22; { B(g, s * (15 + hash(k, 2) * 3), z, 11, 11, 0, h + 6, ['#a79c86', '#978d7c', '#b6ab95'][k % 3], { raw: true }); continue; } B(g, s * (15 + hash(k, 2) * 3), z, 11, 11, 0, h, '#58bdb2'); B(g, s * (15 + hash(k, 2) * 3), z, 11.1, 11.1, 2, h - 4, '#bfeee6', { tex: 'win' }); B(g, s * 15.5, z, 7.5, 7.5, h, 3, '#58bdb2'); B(g, s * 15.5, z, 4, 4, h + 3, 2.4, '#3f9d94'); }
  for (let k = 0; k < (MOOD >= 0.7 ? 6 : 0); k++) tree(g, (k % 2 ? 1 : -1) * 22, Z0 - LEN - 5.5 + (k < 2 ? 0 : 0) + (k - 3) * 0.1, 1.5, k % 2 === 0).position.x += (k - 2.5) * 7;
  if (hazy && !CT) for (let k = 0; k < 3; k++) { const m = new THREE.Mesh(new THREE.BoxGeometry(30 - k * 2, 5 + k, 10), new THREE.MeshBasicMaterial({ color: '#8d8478', transparent: true, opacity: 0.16, depthWrite: false })); m.position.set(2 + hash(k, 1) * 8, 4 + k * 3, Z0 - 30 - k * 5); g.add(m); } }

// the crossing at the near end of the street, and the post with five waiting lamps beside it
function crossing(g, z, yellow) { if (yellow) { glowMarks(place(g, 0, z, 18, 3.4, 0.32)); } for (let k = 0; k < 12; k++) B(g, -8.25 + k * 1.5, z, 0.8, 2.6, yellow ? 0.42 : 0.14, 0.04, '#fffaf0', { shadow: false, raw: true }); }
function lamps(s, g, lit) { const p = group(g, 6.5, 0.3, Z0 - 2.4); B(p, 0, 0, 0.3, 0.3, 0, 1.5, '#22304d'); B(p, 0, 0, 1.3, 0.7, 1.5, 5.3, '#22304d');
  for (let k = 0; k < 5; k++) { const on = k < lit; B(p, 0, 0.36, on ? 1.0 : 0.7, 0.14, 1.75 + k * 1.0 + (on ? 0 : 0.15), on ? 0.8 : 0.5, '#59607a', on ? { mat: GLOW('#ff8a2d', 1.3), shadow: false } : { raw: true }); }
  plate(s, lit ? `Waiting lamps: ${lit} of 5 are lit` : 'Waiting lamps: none are lit', [6.5, 7.4, Z0 - 2.4], 'num'); }

// the people who got through gather round four signposts at the foot of the bridge; each signpost shows a small model and its count
const SIGNS = ['By car', 'By bus', 'By bike', 'On foot'];
function crowds(s, g, counts) { counts.forEach((n, j) => { const x = [-10.2, -3.9, 3.9, 10.2][j], z = 3, p = group(g, x, 0.3, z); B(p, 0, 0, 0.26, 0.26, 0, 1.5, '#22304d'); B(p, 0, 0, 2.6, 0.3, 1.5, 0.16, '#22304d');
    const m = group(p, 0, 1.66, 0); m.scale.setScalar(0.42); if (j === 0) car(m, 0, 0, 1, '#8b93a6').rotation.y = Math.PI / 2; if (j === 1) bus(m, 0, 0, 1).rotation.y = Math.PI / 2; if (j === 2) rider(m, 0, 0, 1, 2).rotation.y = Math.PI / 2; if (j === 3) { m.scale.setScalar(0.8); fig(m, 0, 0, 0, { shirt: '#e0a23a', step: 0.2, turn: Math.PI / 2, arms: ['up', 'down'] }); }
    plate(s, '', [x, 0.3, z + 4.35], 'cnt').el.innerHTML = `${SIGNS[j]}<b>${n}</b>`;
    for (let k = 0; k < n; k++) { const r = 0.75 + 0.5 * Math.sqrt(k), a = k * 2.4 + j; somebody(g, x + Math.cos(a) * r, z + 0.9 + Math.sin(a) * r * 0.7, k * 7 + j * 31, { y: 0.3 }); } }); }
function family(s, g, x, z, t) { const p = group(g, x, 0.3, z); p.scale.setScalar(1.15); plate(s, 'Your family', [x, 3.6, z], 'num'); return familyGroup(p, t); }
function shelter(s, g, i, z, colour, friend) { const x = lane(i - 1) - 0.4, p = group(g, x, 0.3, z); B(p, -0.7, 0, 0.14, 5, 0, 2.6, '#bfe6f2', { op: 0.55 }); for (const dz of [-2.5, 2.5]) B(p, -0.7, dz, 0.2, 0.2, 0, 2.7, '#22304d'); B(p, 0, 0, 2.2, 5.6, 2.7, 0.24, colour); B(p, -0.2, 0, 0.6, 3.4, 0.5, 0.14, '#c98a5a', { tex: 'board' });
  B(p, 1.0, 3.3, 0.14, 0.14, 0, 3.2, '#22304d'); B(p, 1.0, 3.3, 0.9, 0.14, 3.2, 0.9, '#22304d', { raw: true }); upright(p, '7', 1.0, 3.65, 3.38, 0.8, 0.8, '#ffd257');
  if (friend) { fig(g, x + 0.6, 0.3, z + 4.6, { k: 1.25, shirt: '#e0a23a', legs: '#4a556e', skin: SKIN[1], hair: HAIR[3], hat: '#d2553a', bag: '#3f78b5', arms: ['up', 'down'], turn: 0.3 }); plate(s, 'The friend', [x + 0.6, 3.4, z + 4.6], 'num'); } else for (let k = 0; k < 3; k++) somebody(g, x + 0.3, z - 1.4 + k * 1.3, k + 50, { turn: Math.PI / 2 }); }
const walkers = (g, i, ts, seed = 0) => ts.forEach((t, k) => somebody(g, lane(i) + (hash(k, i) - 0.5) * 1.4, zt(t), k * 3 + i * 17 + seed, { turn: k % 2 ? Math.PI : 0, step: 0.14 }));
const CARS = ['#8b93a6', '#a9a39a', '#77808f', '#b3a79c', '#9aa3ad', '#8a8f86'];
const STRONG = ['#e9a51c', '#3f78b5', '#59607a', '#e9a51c', '#8a8f86', '#d2553a', '#59607a', '#3f78b5'];
const cars = (g, i, ts, dir) => ts.forEach((t, k) => (OLD && (k * 2 + i) % 7 === 3 ? van(g, lane(i), zt(t), dir) : car(g, lane(i), zt(t), dir, OLD ? STRONG[(k * 3 + i * 5) % 8] : CARS[(k + i * 2) % 6])));

// ---- the six pictures ----
const FOUR = ['path', 'car', 'car', 'car', 'car', 'path'], MINE = ['path', 'bus', 'car', 'car', 'cycle', 'path'], HERS = ['path', 'bus', 'car', 'cycle', 'trees', 'path'];
function build() { const hazy = N === 2, SAND = ['#bdb19a', '#c4b8a0', '#c9bda6'], BLUE = ['#3f93e0', '#9fd0f2', '#ffe9c6'], sky = SAND.map((c, i) => mixc(hazy ? ['#a7a59e', '#b3ada0', '#b7ab98'][i] : c, BLUE[i], MOOD)),
    s = newScene(60, { sun: [-26, 46, 24], haze: CT ? 0.0165 : [0, 0.0095, 0.0125, 0.008, 0.0062, 0.005, 0.0055][N], sunColour: MOOD < 0.5 ? '#ffe2b4' : undefined, skies: [sky, sky, sky], sunPower: hazy ? 2.4 : 2.8 + 0.5 * MOOD }), g = s.g;
  Object.assign(s, CT ? { eye: [0, 12, 22], at: [0, 2.2, -11], fov: 46 } : { eye: [0, 12, 22], at: [0, 2.6, -11], fov: 48 }, { still: true, minAspect: 1.7, bloom: 0.45 }); s.sun.shadow.camera.far = 220; let mouse = null;
  district(g, hazy);
  const lay = (list) => list.forEach((k, i) => strip(g, i, k));
  if (N === 1) { lay(FOUR); crossing(g, Z0 - 8); lamps(s, g, 0); redLight(g, -5.7, Z0 - 10.4); redLight(g, 5.7, Z0 - 10.4); cars(g, 1, [0.2, 0.42, 0.62, 0.84], 1); cars(g, 2, [0.3, 0.52, 0.74, 0.95], 1); cars(g, 3, [0.24, 0.44, 0.7, 0.9], -1); cars(g, 4, [0.18, 0.38, 0.58, 0.8, 0.97], -1); walkers(g, 0, [0.6]); walkers(g, 5, [0.45]);
    family(s, g, -7.4, -5.6, 2.2); for (let i = 0; i < 6; i++) plate(s, String(i + 1), [lane(i), 0.4, Z0 + 2.6], 'num'); plate(s, 'Cross Street is six spaces wide', [0, 0.4, 5.4], 'on'); }
  if (N === 2) { lay(FOUR); crossing(g, Z0 - 8); lamps(s, g, 5); const jam = [0.1, 0.21, 0.32, 0.43, 0.54, 0.65, 0.76, 0.87, 0.98]; { redLight(g, -5.7, Z0 - 10.4); redLight(g, 5.7, Z0 - 10.4); }
    cars(g, 1, jam, 1); cars(g, 2, jam.filter((t) => t < 0.15 || t > 0.5), 1); bus(g, lane(2), zt(0.32), 1); cars(g, 3, jam, -1); cars(g, 4, jam.map((t) => t - 0.03), -1); walkers(g, 0, [0.5]); walkers(g, 5, [0.3]);
    family(s, g, -7.4, -5.6, 2.2); crowds(s, g, [9, 0, 0, 2]); plate(s, 'The number 7 bus is stuck', [lane(2), 4.6, zt(0.32)], 'num'); }
  if (N === 3) { ['path', 'bare', 'car', 'car', 'bare', 'path'].forEach((k, i) => strip(g, i, k)); for (const i of [1, 4]) glowMarks(place(g, lane(i), Z0 - LEN / 2, 2.7, LEN - 0.6, 0.08));
    const d = group(g, lane(1) + 0.4, 2.2, Z0 - 9); d.rotation.set(-0.06, 0.1, 0.04); B(d, 0, 0, 2.9, 13, 0, 0.16, '#cf5a3f'); for (const sx of [-1, 1]) B(d, sx * 1.36, 0, 0.14, 13, 0.16, 0.02, '#f6f0dc', { raw: true }); decal(d, 'BUS', 0, 4.4, 2.7, 2.8, '#ffffff', 0.2); B(d, 0, -7.2, 2.9, 1.6, -0.3, 1.6, '#cf5a3f'); B(d, 0, -7.2, 3.0, 0.5, 0.3, 0.5, '#f6f0dc');
    mouse = [lane(1) + 1.1, 2.6, Z0 - 4.6];
    [['car', 'CARS', '#565b69'], ['car', 'CARS', '#565b69'], ['cycle', 'BIKES', '#2aa39a'], ['trees', 'TREES', '#58b24a'], ['park', 'PARK', '#565b69']].forEach(([kind, word, c], k) => { const p = group(g, -8.4 + k * 4.2, 0.3, 4.4); B(p, 0, 0.3, 3, 4.4, 0, 0.16, c); B(p, 0, -2.4, 3, 1.3, 0, 1.3, c); B(p, 0, -2.4, 3.1, 0.4, 0.45, 0.4, '#f6f0dc'); decal(p, word, 0, 0.6, 2.7, 1.6, '#ffffff', 0.2); if (kind === 'trees') tree(p, 0, -2.4, 0.5, false).position.y = 1.3; });
    plate(s, 'Ten strips for six spaces', [0, 0.3, 0.4], 'num'); plate(s, 'A free space', [lane(4), 0.6, Z0 - 14], 'on'); family(s, g, -7.4, -5.6, 2.2); }
  const run = (list, lit, counts, stopped) => { lay(list); crossing(g, Z0 - 8); lamps(s, g, lit); const b = list.indexOf('bus'), c = list.indexOf('cycle'), carL = list.map((k, i) => (k === 'car' ? i : -1)).filter((i) => i >= 0);
    shelter(s, g, b, zt(0.36), '#3f78b5'); bus(g, lane(b), zt(0.38), 1); bus(g, lane(b), zt(0.86), 1);
    carL.forEach((i, k) => { const dir = k === carL.length - 1 && carL.length > 1 ? -1 : 1; if (stopped && k === 0) { van(g, lane(i) - 0.1, zt(0.34), 1); cars(g, i, [0.19], 1); cars(g, i, [0.68, 0.9], 1); plate(s, 'A delivery van has stopped here', [lane(i), 3.6, zt(0.34)], 'num'); } else cars(g, i, dir > 0 ? [0.2, 0.5, 0.78] : [0.14, 0.4, 0.66, 0.9], dir); });
    [0.14, 0.3, 0.46, 0.6, 0.74, 0.9].forEach((t, k) => rider(g, lane(c) + (k % 2 ? 0.6 : -0.6), zt(t), k % 2 ? 1 : -1, k)); walkers(g, 0, [0.12, 0.2, 0.52, 0.66, 0.8]); walkers(g, 5, [0.1, 0.24, 0.4, 0.55, 0.7, 0.86], 9);
    family(s, g, -7.4, -5.6, 2.2); crowds(s, g, counts); };
  if (N === 4) run(MINE, 2, [5, 15, 6, 7], true);
  if (N === 5) run(HERS, 2, [3, 15, 6, 8], false);
  if (N === 6) { lay(MINE); crossing(g, Z0 - 8, true); shelter(s, g, 1, zt(0.34), '#ffb52e', true); bus(g, lane(1), zt(0.52), 1); cars(g, 2, [0.5, 0.8], 1); cars(g, 3, [0.36, 0.7], -1); [0.3, 0.55, 0.8].forEach((t, k) => rider(g, lane(4) + (k % 2 ? 0.6 : -0.6), zt(t), k % 2 ? 1 : -1, k)); walkers(g, 0, [0.6, 0.8]); walkers(g, 5, [0.28, 0.5, 0.75], 9);
    family(s, g, 7.4, -5.2, -1.2); for (const sx of [-1, 1]) [0.08, 0.3, 0.52, 0.74, 0.94].forEach((t, k) => { if (sx < 0 && k === 1) return; const x = sx * 6.5, z = zt(t); B(g, x, z, 0.9, 0.9, 0.3, 0.5, '#c98a5a', { tex: 'board' }); tree(g, x, z, 0.6, k % 2 === 1).position.y = 0.7; }); mouse = [3.5, 0.5, Z0 - 8]; plate(s, 'Place the crossing here', [-2, 0.6, Z0 - 9.8], 'on');
    ['#3f78b5', '#ffb52e', '#e0503a'].forEach((c, k) => { const p = group(g, -4.6 + k * 4.6, 0.3, 4.2); B(p, 0, 0, 0.2, 0.2, 0, 1.6, '#22304d'); B(p, 0, 0, 2.8, 2.0, 1.9, 0.3, c); B(p, 0, -0.9, 2.4, 0.12, 0, 1.9, '#bfe6f2', { op: 0.55 }); for (const sx of [-1, 1]) B(p, sx * 1.25, -0.9, 0.16, 0.16, 0, 1.9, '#22304d'); if (k === 1) glowMarks(place(p, 0, 0.2, 3.8, 3.4, 0.02)); }); plate(s, 'The colour of the bus shelter', [0, 0.3, 0.6], 'num'); }
  s.tick = () => { if (!mouse) return; let el = document.getElementById('mouse'); if (!el) { view.insertAdjacentHTML('beforeend', '<svg id="mouse" class="mouse" viewBox="0 0 40 48"><path d="M5 3l28 22-13 2 8 15-7 3-8-15-8 9z" fill="#fff" stroke="#1f2a44" stroke-width="3.5" stroke-linejoin="round"/></svg>'); el = document.getElementById('mouse'); }
    const r = canvas.getBoundingClientRect(), q = project(...mouse, r); el.style.left = `${q[0] - 5}px`; el.style.top = `${q[1] - 3}px`; };
  return s; }
setScene(build()); start(); let n = 0; const tickle = () => { if (++n > 6) window.posed = true; else requestAnimationFrame(tickle); }; requestAnimationFrame(tickle);
