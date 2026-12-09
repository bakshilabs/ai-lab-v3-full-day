// The things that only Rain on the River needs, built in this level's folder because the shared reserve does not have them (see NOTES.md):
// the test bench on the Boathouse Lab's deck, the three testers (the oxygen tube with its painted bands, the clearness tube with its black and white
// disc, and the jar of pollution strips), the test stand, the river rack with its six slots and its tubes, the crate of bottles, the curtain of drops
// off the awning's edge, and the picture on the screen of the buoys. None of it is yellow, violet or one of the child's four colours.
import { THREE, Boxes, vcMat, hash } from '../../reserve/common.js';
import { bottle } from '../../reserve/machines.js';
import { voice } from '../../reserve/reserve-sound.js';

const WOOD = '#8a6a4c', WOOD2 = '#6e533c', WOODL = '#a98764', SLATE = '#3b4650';
export const BANDS = [0, 1 / 3, 2 / 3, 1];                 // too little, enough, plenty: the share of a tube's height where each band starts
const OXYBLUE = '#3fa9ff';
const glassMat = () => new THREE.MeshPhongMaterial({ color: '#e6f3f5', transparent: true, opacity: 0.32, shininess: 120, specular: '#ffffff', depthWrite: false });
const glow = (hex, k = 1.6) => new THREE.MeshBasicMaterial({ color: new THREE.Color(hex).multiplyScalar(k), toneMapped: false });
const grp = (parent, x = 0, y = 0, z = 0) => { const g = new THREE.Group(); g.position.set(x, y, z); parent.add(g); return g; };
const add = (g, b, mat = vcMat('wet'), shadow = true) => { const m = b.mesh(mat, { shadow }); g.add(m); return m; };
let NOW = 0; const pending = new Set();
export const anim = (sec, fn) => new Promise((res) => { const t0 = NOW; const s = { fn: (t) => { const k = Math.min(1, (t - t0) / Math.max(0.001, sec)); fn(k); if (k >= 1) { pending.delete(s); res(); } } }; pending.add(s); });
const ticks = new Set();
export function tickProps(t, dt) { NOW = t; for (const s of [...pending]) s.fn(t); for (const f of ticks) f(t, dt); }
const ease = (k) => k * k * (3 - 2 * k);

// ---- the three bands of oxygen, painted: words and small fish, for the back of the oxygen tube and the back board of the rack ----------------------
// rows: [label, fish count, colour]. The words are placeholders from the brief.
export const BAND_ROWS = [['Plenty for fish', 3, '#5fae7a'], ['Enough for fish', 2, '#9fbf8a'], ['Too little for fish', 1, '#c98d86']];
function fish(x, cx, cy, s, col, dim) { x.save(); x.translate(cx, cy); x.scale(s, s); x.globalAlpha = dim ? 0.45 : 1; x.fillStyle = col;
  x.beginPath(); x.ellipse(0, 0, 14, 7, 0, 0, Math.PI * 2); x.fill(); x.beginPath(); x.moveTo(11, 0); x.lineTo(22, -8); x.lineTo(22, 8); x.closePath(); x.fill();
  x.fillStyle = '#fff'; x.beginPath(); x.arc(-7, -2, 2.2, 0, Math.PI * 2); x.fill(); x.fillStyle = '#1f2a44'; x.beginPath(); x.arc(-7, -2, 1.1, 0, Math.PI * 2); x.fill(); x.restore(); }
export function bandTexture(w, h, o = {}) { const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d');
  x.fillStyle = '#efe6d2'; x.fillRect(0, 0, w, h);
  BAND_ROWS.forEach(([label, n, col], i) => { const y0 = h * i / 3, bh = h / 3; x.fillStyle = col; x.globalAlpha = 0.55; x.fillRect(0, y0, w, bh); x.globalAlpha = 1;
    if (o.plain) { /* the bands alone */ }
    else if (o.words) { x.fillStyle = '#1f2a44'; x.font = `800 ${Math.round(bh * 0.28)}px Inter, system-ui, sans-serif`; x.textBaseline = 'middle'; x.fillText(label, bh * 0.12, y0 + bh * 0.33);
      for (let k = 0; k < 3; k++) fish(x, bh * 0.3 + k * bh * 0.5, y0 + bh * 0.72, bh / 50, '#2f5f8a', k >= n); }
    else for (let k = 0; k < 3; k++) fish(x, w * 0.5, y0 + bh * (0.22 + k * 0.28), Math.min(w, bh) / 64, '#2f5f8a', k >= n); });
  x.strokeStyle = '#1f2a44'; x.lineWidth = Math.max(2, h / 160); for (const k of [1, 2]) { x.beginPath(); x.moveTo(0, h * k / 3); x.lineTo(w, h * k / 3); x.stroke(); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; }

// ---- the test bench, across the south end of the deck under the awning's edge -------------------------------------------------------------------
export function testBench(parent, B) { const g = grp(parent), b = new Boxes();
  b.box(B.x, B.top - 0.09, B.z, B.w, 0.09, B.d, '#9a7650', { top: '#b08a62' });                                   // the top
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) b.box(B.x + sx * (B.w / 2 - 0.08), B.y, B.z + sz * (B.d / 2 - 0.08), 0.1, B.top - B.y - 0.09, 0.1, WOOD2);
  b.box(B.x, B.y + 0.28, B.z, B.w - 0.1, 0.05, B.d - 0.1, WOOD);                                                   // the shelf underneath
  for (let i = 0; i < 4; i++) b.box(B.x - B.w / 2 + 0.3 + i * 0.22, B.y + 0.33, B.z + 0.05, 0.12, 0.26, 0.12, ['#d8e4e2', '#c9d6d4', '#dfe8e6', '#cbd8d6'][i]);   // spare bottles
  add(g, b); return g; }

// ---- the oxygen tube: a tall glass tube with the three bands painted on a board behind it, in which blue bubbles rise to a height ------------
export function oxygenTube(parent, pos) { const g = grp(parent, ...pos), H = 0.62, W = 0.16;
  // the camera looks south (+z) at the bench, so the front of every bench thing is towards -z and its back board faces -z
  const board = new THREE.Mesh(new THREE.PlaneGeometry(0.3, H), new THREE.MeshLambertMaterial({ map: bandTexture(96, 256) })); board.position.set(0, 0.06 + H / 2, 0.11); board.rotation.y = Math.PI; g.add(board);
  const b = new Boxes(); b.box(0, 0, 0, 0.3, 0.06, 0.28, WOOD2, { top: WOODL }); b.box(0, 0.06, 0.125, 0.32, H + 0.02, 0.02, WOOD); add(g, b);
  const glass = new THREE.Mesh(new THREE.BoxGeometry(W, H, W), glassMat()); glass.position.set(0, 0.06 + H / 2, 0); g.add(glass);
  const water = new THREE.Mesh(new THREE.BoxGeometry(W - 0.03, H - 0.05, W - 0.03), new THREE.MeshLambertMaterial({ color: '#cfe7ea', transparent: true, opacity: 0.0, depthWrite: false })); water.position.set(0, 0.08 + (H - 0.05) / 2, 0); g.add(water);
  // the blue: a column of small bright bubbles just inside the front glass, and bubbles that rise through it
  const col = new THREE.Mesh(new THREE.BoxGeometry(W - 0.05, 1, 0.02), glow(OXYBLUE, 1.25)); col.position.set(0, 0.08, -(W / 2 - 0.03)); col.scale.y = 0.001; g.add(col);
  const bubs = []; for (let i = 0; i < 14; i++) { const m = new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.025, 0.025), glow('#9fd6ff', 1.8)); m.visible = false; g.add(m); bubs.push(m); }
  let level = 0, rising = 0;
  ticks.add((t) => { bubs.forEach((m, i) => { m.visible = rising > 0 && level > 0.02; if (!m.visible) return; const ph = hash(i, 2), k = ((t * 0.6 + ph) % 1); m.position.set((hash(i, 5) - 0.5) * (W - 0.06), 0.08 + k * (H - 0.06) * level, (hash(i, 7) - 0.5) * 0.06 + 0.02); }); });
  g.fill = (tint, op) => { water.material.color.set(tint); return anim(0.6, (k) => { water.material.opacity = op * k; }); };
  g.rise = async (h, sec = 1.6) => { rising = 1; voice('glug'); const from = level; await anim(sec, (k) => { level = from + (h - from) * ease(k); col.scale.y = Math.max(0.001, level * (H - 0.05)); col.position.y = 0.08 + col.scale.y / 2; }); setTimeout(() => { rising = 0; }, 900); };
  g.clear = () => { level = 0; col.scale.y = 0.001; water.material.opacity = 0; rising = 0; };
  g.act = () => { voice('chink'); return anim(0.5, (k) => { g.rotation.z = Math.sin(k * Math.PI * 4) * 0.03 * (1 - k); }); };
  g.top = () => g.localToWorld(new THREE.Vector3(0, 0.06 + H + 0.05, 0)); g.userData.machine = true; return g; }

// ---- the clearness tube: a glass tube with a black and white disc at its bottom; the water poured in hides the disc as much as it is murky ---------
export function clearTube(parent, pos) { const g = grp(parent, ...pos), H = 0.56, W = 0.2;
  const b = new Boxes(); b.box(0, 0, 0, 0.3, 0.06, 0.3, WOOD2, { top: WOODL }); add(g, b);
  const glass = new THREE.Mesh(new THREE.BoxGeometry(W, H, W), glassMat()); glass.position.set(0, 0.06 + H / 2, 0); g.add(glass);
  // the disc: four quarters, black and white
  const disc = grp(g, 0, 0.075, 0); for (let i = 0; i < 4; i++) { const q = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.01, 0.08), new THREE.MeshBasicMaterial({ color: i % 3 === 0 ? '#f4f4f0' : '#15181c' })); q.position.set(i % 2 ? 0.042 : -0.042, 0, i < 2 ? -0.042 : 0.042); disc.add(q); }
  // the water as eight thin layers, so that a murky water hides the disc more the deeper it is
  const layers = []; for (let i = 0; i < 8; i++) { const m = new THREE.Mesh(new THREE.BoxGeometry(W - 0.03, (H - 0.06) / 8, W - 0.03), new THREE.MeshLambertMaterial({ color: '#cfe7ea', transparent: true, opacity: 0, depthWrite: false })); m.position.set(0, 0.09 + (i + 0.5) * (H - 0.06) / 8, 0); m.renderOrder = 2; g.add(m); layers.push(m); }
  let filled = 0;
  g.pour = async (tint, murk) => { voice('glug'); for (const m of layers) m.material.color.set(tint); await anim(1.1, (k) => { filled = k; layers.forEach((m, i) => { const on = k * 8 > i ? Math.min(1, k * 8 - i) : 0; m.material.opacity = on * (0.06 + murk * 0.32); }); }); };
  g.clear = () => { filled = 0; for (const m of layers) m.material.opacity = 0; };
  g.act = () => { voice('chink'); return anim(0.5, (k) => { g.rotation.z = Math.sin(k * Math.PI * 4) * 0.03 * (1 - k); }); };
  g.top = () => g.localToWorld(new THREE.Vector3(0, 0.06 + H + 0.05, 0)); g.eyeAbove = () => g.localToWorld(new THREE.Vector3(0, 0.06 + H + 0.42, 0.03)); g.discAt = () => g.localToWorld(new THREE.Vector3(0, 0.08, 0)); g.userData.machine = true; return g; }

// ---- the jar of pollution strips: a glass jar with white strips standing in it; one is dipped and stays white --------------------------------
export function stripJar(parent, pos) { const g = grp(parent, ...pos), b = new Boxes(); b.box(0, 0, 0, 0.2, 0.04, 0.2, '#5a6470'); add(g, b);
  const jar = new THREE.Mesh(new THREE.BoxGeometry(0.17, 0.22, 0.17), glassMat()); jar.position.y = 0.15; g.add(jar);
  const lid = new THREE.Mesh(new THREE.BoxGeometry(0.19, 0.04, 0.19), new THREE.MeshLambertMaterial({ color: '#2f6a8a' })); lid.position.set(0.0, 0.28, -0.1); lid.rotation.x = -0.9; g.add(lid);
  const strips = []; for (let i = 0; i < 7; i++) { const m = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.26, 0.006), new THREE.MeshLambertMaterial({ color: '#fbfbf7' })); m.position.set(-0.05 + (i % 4) * 0.033, 0.19, -0.03 + Math.floor(i / 4) * 0.05); m.rotation.z = (hash(i, 3) - 0.5) * 0.3; g.add(m); strips.push(m); }
  g.strip = strips[3];
  g.act = () => { voice('chink'); return anim(0.5, (k) => { g.rotation.z = Math.sin(k * Math.PI * 4) * 0.04 * (1 - k); }); };
  g.top = () => g.localToWorld(new THREE.Vector3(0, 0.36, 0)); g.userData.machine = true; return g; }

// ---- the test stand: a low timber tray that the three testers stand on ------------------------------------------------------------------------
export function standTray(parent, pos, w) { const g = grp(parent, ...pos), b = new Boxes(); b.box(0, 0, 0, w, 0.035, 0.36, WOOD, { top: WOODL }); b.box(0, 0.035, -0.17, w, 0.04, 0.02, WOOD2); b.box(0, 0.035, 0.17, w, 0.04, 0.02, WOOD2); add(g, b); return g; }

// ---- a tube for the river rack: the height of blue is the oxygen, the colour of the water its clearness, a white strip clipped to the front,
// and a cap on top (the warmth is written on it by the level, in figures, as a sign that follows the cap) ------------------------------------------
export const TUBE_H = 0.46;
export function rackTube(parent, pos, o = {}) { const g = grp(parent, ...pos), W = 0.1;
  const glass = new THREE.Mesh(new THREE.BoxGeometry(W, TUBE_H, W), glassMat()); glass.position.y = TUBE_H / 2; g.add(glass);
  const water = new THREE.Mesh(new THREE.BoxGeometry(W - 0.02, TUBE_H - 0.03, W - 0.02), new THREE.MeshLambertMaterial({ color: o.tint || '#cfe7ea', transparent: true, opacity: o.empty ? 0 : 0.16 + (o.murk || 0) * 0.74, depthWrite: false })); water.position.y = 0.015 + (TUBE_H - 0.03) / 2; g.add(water);
  const col = new THREE.Mesh(new THREE.BoxGeometry(W - 0.035, 1, 0.012), glow(OXYBLUE, 1.35)); col.position.set(0, 0.015, -(W / 2 - 0.012)); col.scale.y = 0.001; col.renderOrder = 3; g.add(col);
  const strip = new THREE.Mesh(new THREE.BoxGeometry(0.024, 0.16, 0.005), new THREE.MeshLambertMaterial({ color: '#fdfdf9', emissive: '#3a3a38' })); strip.position.set(-(W / 2 - 0.004), 0.12, -(W / 2 + 0.006)); strip.rotation.z = 0.06; strip.visible = false; g.add(strip);
  const clip = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.03, 0.012), new THREE.MeshLambertMaterial({ color: '#5a6470' })); clip.position.set(-(W / 2 - 0.004), 0.2, -(W / 2 + 0.008)); clip.visible = false; g.add(clip);
  const cap = new THREE.Mesh(new THREE.BoxGeometry(W + 0.012, 0.045, W + 0.012), new THREE.MeshLambertMaterial({ color: o.empty ? '#8a9298' : SLATE })); cap.position.y = TUBE_H + 0.022; g.add(cap);
  let weed = null; if (o.weed) { const wb = new Boxes(); for (let i = 0; i < 6; i++) wb.box(-0.03 + i * 0.012, 0.03, (i % 2) * 0.02 - 0.01, 0.01, 0.12 + hash(i, 4) * 0.2, 0.01, ['#86c43c', '#79b336', '#9bd14a'][i % 3]); weed = add(g, wb, vcMat('plain'), false); }
  g.set = (h, sec = 0.9) => { const from = col.scale.y / (TUBE_H - 0.03); return anim(sec, (k) => { const v = from + (h - from) * ease(k); col.scale.y = Math.max(0.001, v * (TUBE_H - 0.03)); col.position.y = 0.015 + col.scale.y / 2; }); };
  g.strip = (on = true) => { strip.visible = on; clip.visible = on; };
  g.capAt = () => g.localToWorld(new THREE.Vector3(0, TUBE_H + 0.06, 0));
  g.act = () => { voice('chink'); return anim(0.5, (k) => { g.rotation.z = Math.sin(k * Math.PI * 4) * 0.05 * (1 - k); }); };
  g.userData.machine = true; return g; }

// ---- the river rack: a long timber rack shaped like the river in miniature, winding from the Upper Riffle on the left to the Estuary on the right,
// with a painted channel of water along its top, six slots, and a back board with the three bands ----------------------------------------------
export function riverRack(parent, R) { const g = grp(parent, R.x, R.y, R.z), b = new Boxes(), n = 6, L = R.len;
  // the rack runs along x; its left end (as the camera sees it, looking south) is at +x
  const xs = Array.from({ length: n }, (_, i) => L / 2 - 0.14 - i * (L - 0.28) / (n - 1)), wig = (x) => Math.sin(x * 5.2) * 0.035;
  for (let i = 0; i < 28; i++) { const x = L / 2 - (i + 0.5) * L / 28, w = (i / 27 > 0.82 ? 0.2 + (i / 27 - 0.82) * 0.9 : 0.2) + (i > 11 && i < 15 ? 0.05 : 0); b.box(x, 0, wig(x), L / 28 + 0.004, 0.07, w, WOOD, { top: WOODL }); b.box(x, 0.07, wig(x), L / 28 + 0.004, 0.006, w * 0.42, '#4a7fa6'); }
  // the back board, which holds the three bands of oxygen at the height of the tubes
  // (plan round 1, item 7) the board shows the three bands only: their names are the plates beside the rack, the one key to the bands
  const back = new THREE.Mesh(new THREE.PlaneGeometry(L + 0.24, TUBE_H), new THREE.MeshLambertMaterial({ map: bandTexture(1024, 210, { plain: true }) })); back.position.set(0, 0.07 + TUBE_H / 2, 0.16); back.rotation.y = Math.PI; g.add(back);
  b.box(0, 0.0, 0.175, L + 0.3, 0.07, 0.03, WOOD2); b.box(0, 0.07 + TUBE_H, 0.175, L + 0.3, 0.04, 0.03, WOOD2); for (const s of [-1, 1]) b.box(s * (L / 2 + 0.135), 0.0, 0.175, 0.04, TUBE_H + 0.11, 0.03, WOOD2);
  for (const x of xs) b.box(x, 0.0, wig(x), 0.15, 0.075, 0.15, '#5e4834');                                                 // the slots
  add(g, b); g.slots = xs.map((x) => new THREE.Vector3(x, 0.075, wig(x)));
  g.slotWorld = (i, k = 0) => g.localToWorld(g.slots[i].clone().add(new THREE.Vector3(k ? (k % 2 ? 0.062 : -0.062) * Math.ceil(k / 2) : 0, 0, 0.02 * k)));
  g.bandAt = (h) => g.localToWorld(new THREE.Vector3(0, 0.07 + h * TUBE_H, 0.16));
  return g; }

// ---- a small timber crate on the bench that holds the bottles brought back from the river ----------------------------------------------------
export function crate(parent, pos, n = 3) { const g = grp(parent, ...pos), b = new Boxes(), w = 0.2 * n + 0.06; b.box(0, 0, 0, w, 0.03, 0.26, WOOD2); for (const s of [-1, 1]) { b.box(0, 0.03, s * 0.12, w, 0.1, 0.02, WOOD); b.box(s * (w / 2 - 0.01), 0.03, 0, 0.02, 0.1, 0.26, WOOD); }
  for (let i = 1; i < n; i++) b.box(-w / 2 + 0.03 + i * 0.2, 0.03, 0, 0.015, 0.08, 0.24, WOOD2); b.box(0, 0.13, 0, 0.03, 0.18, 0.03, WOOD2); b.box(0, 0.3, 0, w * 0.6, 0.03, 0.03, WOOD2); add(g, b);
  g.slot = (i) => g.localToWorld(new THREE.Vector3(-w / 2 + 0.13 + i * 0.2, 0.035, 0)); g.act = () => { voice('chink'); return anim(0.4, (k) => { g.rotation.z = Math.sin(k * Math.PI * 3) * 0.02 * (1 - k); }); }; return g; }

// ---- a sample bottle with a written label: the reserve's bottle, filled with the water of its place --------------------------------------
export function sampleBottle(parent, pos, r) { const bt = bottle(parent, pos, { tint: r.tint }); bt.scale.setScalar(0.95);
  const m = bt.children.find((c) => c.geometry && c.geometry.parameters && Math.abs(c.geometry.parameters.height - 0.24) < 0.001); if (m) { m.material = m.material.clone(); m.material.opacity = 0.35 + r.murk * 0.6; }
  if (r.weed) { const wb = new Boxes(); for (let i = 0; i < 5; i++) wb.box(-0.05 + i * 0.025, -0.12 - hash(i, 2) * 0.1, 0.07, 0.015, 0.14 + hash(i, 3) * 0.12, 0.015, ['#86c43c', '#79b336', '#9bd14a'][i % 3]); const w = add(bt, wb, vcMat('plain'), false); w.position.y = 0.1; bt.weedTrail = w; }
  const tag = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.1, 0.005), new THREE.MeshLambertMaterial({ color: '#f4efe2' })); tag.position.set(0, 0.16, -0.083); bt.add(tag); bt.tag = tag; tag.visible = false;
  bt.userData.machine = true; return bt; }

// ---- drops falling in a curtain off the awning's edge --------------------------------------------------------------------------------------------
export function dripCurtain(parent, x0, x1, z, yTop, yBottom, n = 46) { const geo = new THREE.BoxGeometry(0.022, 0.2, 0.022), mat = new THREE.MeshBasicMaterial({ color: '#e9f1f8', transparent: true, opacity: 0.62, depthWrite: false });
  const m = new THREE.InstancedMesh(geo, mat, n * 2); m.frustumCulled = false; parent.add(m); const o = new THREE.Object3D();
  const splash = new THREE.InstancedMesh(new THREE.BoxGeometry(0.06, 0.012, 0.06), new THREE.MeshBasicMaterial({ color: '#f2f7fb', transparent: true, opacity: 0.55, depthWrite: false }), n); splash.frustumCulled = false; parent.add(splash);
  ticks.add((t) => { for (let i = 0; i < n * 2; i++) { const j = i % n, ph = hash(j, i >= n ? 9.1 : 3.3), period = 0.55 + ph * 0.6, k = ((t + ph * 5) % period) / period, x = x0 + (x1 - x0) * (j + 0.5) / n + (hash(j, 4) - 0.5) * 0.05, yt = yTop(x);
      o.position.set(x, yt - (yt - yBottom) * k * k, z + (hash(j, 6) - 0.5) * 0.04); o.scale.set(1, 0.6 + k * 1.4, 1); o.updateMatrix(); m.setMatrixAt(i, o.matrix);
      if (i < n) { const s = ((t * 1.7 + ph * 3) % 1); o.position.set(x, yBottom + 0.005, z); o.scale.set(0.4 + s * 2.2, 1, 0.4 + s * 2.2); o.updateMatrix(); splash.setMatrixAt(i, o.matrix); } }
    m.instanceMatrix.needsUpdate = true; splash.instanceMatrix.needsUpdate = true; splash.material.opacity = 0.35; });
  return m; }

// ---- the picture on the screen of the buoys: a dark screen with the four buoys' readings in violet, dotted ---------------------------------------
export function buoyScreen(mesh, rows, title) { const c = document.createElement('canvas'); c.width = 880; c.height = 520; const x = c.getContext('2d'), tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
  mesh.material = new THREE.MeshBasicMaterial({ map: tex, toneMapped: false });
  const draw = (state = {}) => { x.fillStyle = '#16232a'; x.fillRect(0, 0, 880, 520); x.strokeStyle = '#2c3e48'; x.lineWidth = 2; for (let i = 0; i < 880; i += 40) { x.beginPath(); x.moveTo(i, 0); x.lineTo(i, 520); x.stroke(); }
    x.fillStyle = '#dfe7ee'; x.font = '800 46px Inter, system-ui, sans-serif'; x.textBaseline = 'middle'; x.fillText(title, 34, 52);
    rows.forEach((r, i) => { const y = 132 + i * 96, blink = state.blink === r.id && state.on; x.fillStyle = '#c9d4dc'; x.font = '700 38px Inter, system-ui, sans-serif'; x.fillText(r.name, 34, y);
      x.save(); x.setLineDash([7, 6]); x.lineWidth = 5; x.strokeStyle = '#b79cff'; x.fillStyle = blink ? '#5b3fae' : '#2a2050'; const bx = 610, bw = 232; x.beginPath(); x.roundRect(bx, y - 34, bw, 68, 34); x.fill(); x.stroke(); x.restore();
      x.fillStyle = '#e8ddff'; x.font = '800 40px Inter, system-ui, sans-serif'; x.textAlign = 'center'; x.fillText(r.value, bx + bw / 2, y + 2); x.textAlign = 'left'; });
    tex.needsUpdate = true; };
  draw(); return { draw, rows }; }
