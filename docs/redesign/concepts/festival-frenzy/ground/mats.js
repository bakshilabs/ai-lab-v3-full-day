// Materials, small repeating pictures and building helpers of the festival ground (DIRECTION.md section 4, "The look"):
// striped canvas, pale scuffed timber, trodden grass, wood chip, paper and glass. The button yellow is never used here.
//   M(colour, o)          a lit material, made once.  o: { op: see-through 0..1, rough, emissive: [colour, strength], side }
//   G(colour, k)          a flat colour k times brighter than white, which glows through the stage's bloom (lanterns, screens, lights)
//   box(g, x, y, z, w, h, d, colour | material)   one box; y is its middle.  slab(...) is the same with y as its bottom
//   canvasMat(kind, a, b) striped canvas ('stripe'), timber ('wood'), wood chip, paving, hedge leaves, bark, painted cloth
//   T(fn, w, h)           a CanvasTexture drawn by fn(ctx, w, h)
import { THREE } from '../../level-kit/stage.js';
export { THREE };

const mats = new Map();
export function M(hex, o = {}) { const k = hex + JSON.stringify(o); if (mats.has(k)) return mats.get(k);
  const m = new THREE.MeshLambertMaterial({ color: hex });
  if (o.op != null) { m.transparent = true; m.opacity = o.op; m.depthWrite = o.op > 0.9; }
  if (o.emissive) { m.emissive = new THREE.Color(o.emissive[0]); m.emissiveIntensity = o.emissive[1]; }
  if (o.side) m.side = THREE.DoubleSide;
  if (o.map) m.map = o.map;
  mats.set(k, m); return m; }
const glows = new Map();
export function G(hex, k = 1.6) { const key = hex + k; if (!glows.has(key)) { const m = new THREE.MeshBasicMaterial({ color: new THREE.Color(hex).multiplyScalar(k) }); m.userData.base = hex; m.userData.k = k; glows.set(key, m); } return glows.get(key); }
// a glowing material whose strength the hour sets (lanterns are paper by day and lit in the evening): set(k) with k 0 (off) to 1 (fully lit)
export function lampMat(paper, light, k = 2.4) { const m = new THREE.MeshBasicMaterial({ color: paper }); const p = new THREE.Color(paper), l = new THREE.Color(light);
  m.userData.set = (on) => { m.color.copy(p).multiplyScalar(0.92).lerp(l.clone().multiplyScalar(k), on); }; m.userData.set(0); return m; }

const geoBox = new Map();
const bgeo = (w, h, d) => { const k = `${w.toFixed(3)},${h.toFixed(3)},${d.toFixed(3)}`; if (!geoBox.has(k)) geoBox.set(k, new THREE.BoxGeometry(w, h, d)); return geoBox.get(k); };
export function box(g, x, y, z, w, h, d, mat, o = {}) { const m = new THREE.Mesh(bgeo(w, h, d), typeof mat === 'string' ? M(mat) : mat); m.position.set(x, y, z);
  m.castShadow = o.shadow !== false; m.receiveShadow = o.receive !== false; g.add(m); return m; }
export const slab = (g, x, y, z, w, h, d, mat, o) => box(g, x, y + h / 2, z, w, h, d, mat, o);
export function cyl(g, x, y, z, r1, r2, h, mat, seg = 12, o = {}) { const m = new THREE.Mesh(new THREE.CylinderGeometry(r1, r2, h, seg, 1, !!o.open), typeof mat === 'string' ? M(mat) : mat); m.position.set(x, y, z); m.castShadow = o.shadow !== false; m.receiveShadow = true; g.add(m); return m; }
export function ball(g, x, y, z, r, mat, seg = 12) { const m = new THREE.Mesh(new THREE.SphereGeometry(r, seg, Math.max(6, seg * 0.66)), typeof mat === 'string' ? M(mat) : mat); m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true; g.add(m); return m; }
export const group = (parent, x = 0, y = 0, z = 0) => { const g = new THREE.Group(); g.position.set(x, y, z); if (parent) parent.add(g); return g; };
export function hash(a, b = 0) { const s = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return s - Math.floor(s); }

// ---- canvas pictures --------------------------------------------------------------------------------------------------------------------------
export function T(fn, w = 128, h = 128, o = {}) { const c = document.createElement('canvas'); c.width = w; c.height = h; fn(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; if (o.repeat) { t.wrapS = t.wrapT = THREE.RepeatWrapping; } if (o.nearest) t.magFilter = THREE.NearestFilter; t.userData.canvas = c; return t; }
const texs = new Map();
const once = (k, f) => { if (!texs.has(k)) texs.set(k, f()); return texs.get(k); };
// striped canvas: stripes of a and b across the width, with a soft sag shadow at the top edge and a stitched seam between stripes
export const stripeTex = (a, b, n = 6) => once(`s${a}${b}${n}`, () => T((x, w, h) => { const sw = w / n; for (let i = 0; i < n; i++) { x.fillStyle = i % 2 ? b : a; x.fillRect(i * sw, 0, sw + 1, h); x.fillStyle = 'rgba(0,0,0,0.07)'; x.fillRect(i * sw, 0, 2, h); }
  const gr = x.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, 'rgba(255,255,255,0.10)'); gr.addColorStop(0.55, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(60,30,20,0.16)'); x.fillStyle = gr; x.fillRect(0, 0, w, h); }, 256, 128, { repeat: true }));
// pale scuffed timber: planks with grain and a few darker knots
export const woodTex = (tint = '#d9b98a') => once(`w${tint}`, () => T((x, w, h) => { x.fillStyle = tint; x.fillRect(0, 0, w, h); const pl = h / 6;
  for (let j = 0; j < 6; j++) { x.fillStyle = `rgba(${j % 2 ? '255,255,255,0.08' : '80,50,20,0.08'})`; x.fillRect(0, j * pl, w, pl); x.fillStyle = 'rgba(70,45,20,0.35)'; x.fillRect(0, j * pl, w, 1.5); x.fillRect((hash(j, 3) * w) | 0, j * pl, 1.5, pl);
    for (let i = 0; i < 9; i++) { x.fillStyle = 'rgba(90,60,30,0.12)'; x.fillRect(hash(i, j) * w, j * pl + hash(j, i) * pl, 10 + hash(i + 3, j) * 30, 1); } }
  for (let i = 0; i < 40; i++) { x.fillStyle = 'rgba(255,255,255,0.10)'; x.fillRect(hash(i, 9) * w, hash(9, i) * h, 3, 1); } }, 256, 256, { repeat: true }));
export const woodMat = (tint) => { const k = `wm${tint}`; return once(k, () => new THREE.MeshLambertMaterial({ map: woodTex(tint) })); };
export const canvasMat = (a, b, n) => once(`cm${a}${b}${n}`, () => new THREE.MeshLambertMaterial({ map: stripeTex(a, b, n), side: THREE.DoubleSide }));
// hedge leaves: small clumps of light and dark green
export const leafTex = () => once('leaf', () => T((x, w, h) => { x.fillStyle = '#3f8a3a'; x.fillRect(0, 0, w, h); for (let i = 0; i < 260; i++) { const r = 3 + hash(i, 1) * 7; x.fillStyle = ['#2f7030', '#4f9e44', '#5fb050', '#356f2f', '#6ab858'][i % 5]; x.beginPath(); x.arc(hash(i, 2) * w, hash(i, 3) * h, r, 0, 7); x.fill(); } }, 128, 128, { repeat: true }));
export const leafMat = () => once('leafm', () => new THREE.MeshLambertMaterial({ map: leafTex() }));
// a fine grass and wood-chip detail that repeats, laid over the painted ground near the camera
export const detailTex = () => once('detail', () => T((x, w, h) => { x.fillStyle = '#808080'; x.fillRect(0, 0, w, h);
  for (let i = 0; i < 2400; i++) { const v = 100 + Math.floor(hash(i, 5) * 70); x.fillStyle = `rgb(${v},${v},${v})`; x.fillRect(hash(i, 6) * w, hash(i, 7) * h, 1 + hash(i, 8) * 2, 2 + hash(i, 9) * 5); } }, 256, 256, { repeat: true }));
// a roof or board of painted cloth with a few words is drawn by a level; the ground only gives plain cloth

// ---- the colour of a person's skin, hair and clothes ------------------------------------------------------------------------------------------
export const SKINS = ['#f2cba4', '#d9a679', '#b07a52', '#7d5238', '#f6dcc0', '#c98d5e'];
export const HAIRS = ['#2a1d14', '#5a3720', '#8a5a2e', '#c98a3e', '#1a1a22', '#9a3e26', '#d9d4cc'];
export const INK = '#1d2233';
