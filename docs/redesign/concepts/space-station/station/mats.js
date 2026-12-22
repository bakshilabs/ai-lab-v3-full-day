// Space Station: the shared materials and the small pictures drawn on them (DIRECTION.md section 4, "The look"). Every material is made once and shared.
//   mat(hex, o)   a lit material. o: tex (a picture below), rep [u, v], rough, metal, op (see-through), side ('double' | 'back'), em, emk
//   glow(hex, k)  brighter than white, so that it glows (lamps, screens, windows at night);  flat(hex, op)  an unlit colour
//   canvasTex(w, h, draw)  a picture drawn on a canvas, drawn again with .redraw()
//   box, cyl, ball, ring, tube  the few shapes the station is made of
import { THREE } from '../../level-kit/stage.js';
export { THREE };
const cache = new Map(), pics = new Map();
const rnd = (s) => () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
const C = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')]; };
const grain = (x, w, h, r, n, lo, hi, s = 2) => { for (let i = 0; i < n; i++) { const g = lo + r() * (hi - lo); x.fillStyle = `rgb(${g},${g},${g})`; x.fillRect(r() * w, r() * h, s, s); } };
const PICS = {
  // white painted metal: two by two panels with a dark seam, a light edge and rivets
  panel(x, w, h, r) { x.fillStyle = '#fbfbfb'; x.fillRect(0, 0, w, h); grain(x, w, h, r, 700, 238, 254, 3); for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) { const X = i * w / 2, Y = j * h / 2, k = 242 + r() * 12; x.fillStyle = `rgba(${k - 24},${k - 18},${k},0.35)`; x.fillRect(X, Y, w / 2, h / 2); x.strokeStyle = 'rgba(70,84,110,0.55)'; x.lineWidth = 3; x.strokeRect(X, Y, w / 2, h / 2); x.strokeStyle = 'rgba(255,255,255,0.9)'; x.lineWidth = 2; x.strokeRect(X + 4, Y + 4, w / 2 - 7, h / 2 - 7);
      x.fillStyle = 'rgba(70,84,110,0.55)'; for (let k2 = 1; k2 < 6; k2++) for (const e of [12, w / 2 - 15]) { x.fillRect(X + e, Y + k2 * h / 12, 4, 4); x.fillRect(X + k2 * w / 12, Y + e, 4, 4); } } },
  // the soft wall of a room: large pale panels, two of them with a drawn-on hatch and a pair of latches
  wall(x, w, h, r) { x.fillStyle = '#fafafa'; x.fillRect(0, 0, w, h); grain(x, w, h, r, 500, 242, 255, 3); x.strokeStyle = 'rgba(80,96,122,0.42)'; x.lineWidth = 3; for (const [a, b, c, d] of [[0, 0, 160, 128], [160, 0, 96, 128], [0, 128, 96, 128], [96, 128, 160, 128]]) { x.strokeRect(a, b, c, d); x.fillStyle = 'rgba(80,96,122,0.32)'; for (const [p, q] of [[a + 9, b + 9], [a + c - 13, b + 9], [a + 9, b + d - 13], [a + c - 13, b + d - 13]]) x.fillRect(p, q, 4, 4); }
    x.fillStyle = 'rgba(120,138,164,0.22)'; x.fillRect(24, 34, 112, 60); x.fillStyle = 'rgba(80,96,122,0.5)'; x.fillRect(30, 58, 6, 14); x.fillRect(124, 58, 6, 14); x.fillStyle = 'rgba(120,138,164,0.16)'; x.fillRect(116, 156, 120, 72); for (let i = 0; i < 6; i++) { x.fillStyle = 'rgba(80,96,122,0.35)'; x.fillRect(126 + i * 17, 164, 9, 56); } },
  // silver and white quilted blanket
  quilt(x, w, h, r) { x.fillStyle = '#eef1f5'; x.fillRect(0, 0, w, h); const n = 4, s = w / n; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { const g = x.createRadialGradient((i + 0.4) * s, (j + 0.35) * s, 3, (i + 0.5) * s, (j + 0.5) * s, s * 0.75); g.addColorStop(0, '#ffffff'); g.addColorStop(1, '#c2cbd8'); x.fillStyle = g; x.fillRect(i * s, j * s, s, s); } x.strokeStyle = 'rgba(88,104,130,0.55)'; x.setLineDash([5, 4]); x.lineWidth = 2; for (let i = 0; i <= n; i++) { x.beginPath(); x.moveTo(i * s, 0); x.lineTo(i * s, h); x.moveTo(0, i * s); x.lineTo(w, i * s); x.stroke(); } x.setLineDash([]); },
  // solar cells: small dark blue squares with thin pale lines
  cells(x, w, h, r) { x.fillStyle = '#ffffff'; x.fillRect(0, 0, w, h); for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) { const k = 160 + r() * 70; x.fillStyle = `rgb(${k * 0.72},${k * 0.86},${k})`; x.fillRect(i * w / 8 + 1.5, j * h / 8 + 1.5, w / 8 - 3, h / 8 - 3); x.fillStyle = 'rgba(255,255,255,0.22)'; x.fillRect(i * w / 8 + w / 16 - 1, j * h / 8 + 2, 1.5, h / 8 - 4); } },
  // the white face of a radiator: fine ribs
  ribs(x, w, h) { x.fillStyle = '#fbfcfd'; x.fillRect(0, 0, w, h); for (let i = 0; i < w; i += 16) { x.fillStyle = 'rgba(86,104,134,0.26)'; x.fillRect(i, 0, 3, h); x.fillStyle = 'rgba(255,255,255,0.9)'; x.fillRect(i + 3, 0, 3, h); } },
  // knitting: rows of small v shapes
  knit(x, w, h) { x.fillStyle = '#ffffff'; x.fillRect(0, 0, w, h); x.strokeStyle = 'rgba(70,40,20,0.42)'; x.lineWidth = 5; x.lineCap = 'round'; for (let j = 0; j < 8; j++) for (let i = 0; i < 8; i++) { const X = i * w / 8, Y = j * h / 8; x.beginPath(); x.moveTo(X + 4, Y + 4); x.lineTo(X + w / 16, Y + h / 8 - 4); x.lineTo(X + w / 8 - 4, Y + 4); x.stroke(); } },
  stripes(x, w, h) { x.fillStyle = '#f6f7f8'; x.fillRect(0, 0, w, h); x.fillStyle = '#e2572c'; for (let i = -4; i < 8; i += 2) { x.beginPath(); x.moveTo(i * w / 4, 0); x.lineTo((i + 1) * w / 4, 0); x.lineTo((i + 5) * w / 4, h); x.lineTo((i + 4) * w / 4, h); x.fill(); } },
  plate(x, w, h, r) { x.fillStyle = '#eeeeee'; x.fillRect(0, 0, w, h); grain(x, w, h, r, 900, 220, 252, 2); x.strokeStyle = 'rgba(60,70,90,0.45)'; x.lineWidth = 3; x.strokeRect(2, 2, w - 4, h - 4); },
  crate(x, w, h, r) { x.fillStyle = '#ffffff'; x.fillRect(0, 0, w, h); grain(x, w, h, r, 500, 235, 255, 3); x.strokeStyle = 'rgba(60,74,100,0.6)'; x.lineWidth = 12; x.strokeRect(6, 6, w - 12, h - 12); x.lineWidth = 4; x.strokeRect(34, 34, w - 68, h - 68); x.fillStyle = 'rgba(60,74,100,0.6)'; for (const [a, b] of [[18, 18], [w - 26, 18], [18, h - 26], [w - 26, h - 26]]) x.fillRect(a, b, 8, 8); },
};
export function tex(name, rep = [1, 1]) { const k = name + rep.join('x'); if (pics.has(k)) return pics.get(k); let b = pics.get(name); if (!b) { const [c, x] = C(256, 256); PICS[name](x, 256, 256, rnd(name.length * 977 + 13)); b = new THREE.CanvasTexture(c); b.colorSpace = THREE.SRGBColorSpace; b.wrapS = b.wrapT = THREE.RepeatWrapping; b.anisotropy = 8; pics.set(name, b); }
  const t = b.clone(); t.needsUpdate = true; t.repeat.set(rep[0], rep[1]); pics.set(k, t); return t; }
export function mat(hex, o = {}) { const k = JSON.stringify([hex, o]); if (cache.has(k)) return cache.get(k); const std = o.rough !== undefined || o.metal !== undefined;
  const m = std ? new THREE.MeshStandardMaterial({ color: hex, roughness: o.rough ?? 0.7, metalness: o.metal ?? 0 }) : new THREE.MeshLambertMaterial({ color: hex });
  if (o.tex) m.map = tex(o.tex, o.rep || [1, 1]); if (o.em) { m.emissive = new THREE.Color(o.em); m.emissiveIntensity = o.emk ?? 1; } if (o.op !== undefined) { m.transparent = true; m.opacity = o.op; m.depthWrite = false; } if (o.side) m.side = o.side === 'double' ? THREE.DoubleSide : THREE.BackSide; cache.set(k, m); return m; }
export function glow(hex, k = 1.6, op) { const key = `g${hex}${k}${op}`; if (cache.has(key)) return cache.get(key); const m = new THREE.MeshBasicMaterial({ color: new THREE.Color(hex).multiplyScalar(k), fog: false }); if (op !== undefined) { m.transparent = true; m.opacity = op; m.depthWrite = false; } cache.set(key, m); return m; }
export function flat(hex, op) { return glow(hex, 1, op); }
export function canvasTex(w, h, draw) { const [c, x] = C(w, h), t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.redraw = (...a) => { x.clearRect(0, 0, w, h); draw(x, w, h, ...a); t.needsUpdate = true; }; t.redraw(); return t; }
export const picMat = (t, lit) => new THREE[lit ? 'MeshLambertMaterial' : 'MeshBasicMaterial']({ map: t, transparent: true, fog: false });
// the colours of the station, by name. None of them is the yellow of the buttons
export const COL = { white: '#f5f7fa', pale: '#e6ebf1', grey: '#b9c3d0', dark: '#454f63', ink: '#1f2a44', teal: '#1f9a96', tealDark: '#14706d', orange: '#e2572c', orangeDark: '#b8401f', navy: '#1c3768', wing: '#2450a0', copper: '#c4784a', green: '#3f9d63', pink: '#e77fb0', glass: '#a9d4ec' };
// the child's five colours for the Garden (levels/0-opening/BRIEF.md)
export const GARDEN = { teal: '#1fa6a0', orange: '#e2572c', blue: '#2b55b8', green: '#4caf4f', pink: '#ea7fb3' };
const add = (g, geo, m, x, y, z, sh = true) => { const o = new THREE.Mesh(geo, typeof m === 'string' ? mat(m) : m); o.position.set(x, y, z); o.castShadow = sh; o.receiveShadow = sh; g.add(o); return o; };
export const box = (g, x, y, z, w, h, d, m, sh) => add(g, new THREE.BoxGeometry(w, h, d), m, x, y, z, sh);
export const cyl = (g, x, y, z, r0, r1, len, m, axis = 'y', seg = 32, open = false, sh) => { const o = add(g, new THREE.CylinderGeometry(r1, r0, len, seg, 1, open), m, x, y, z, sh); if (axis === 'x') o.rotation.z = -Math.PI / 2; if (axis === 'z') o.rotation.x = Math.PI / 2; return o; };
export const ball = (g, x, y, z, r, m, sh, seg = 28) => add(g, new THREE.SphereGeometry(r, seg, seg * 0.7 | 0), m, x, y, z, sh);
export const ring = (g, x, y, z, r, t, m, axis = 'z', seg = 48, sh) => { const o = add(g, new THREE.TorusGeometry(r, t, 12, seg), m, x, y, z, sh); if (axis === 'x') o.rotation.y = Math.PI / 2; if (axis === 'y') o.rotation.x = Math.PI / 2; return o; };
export const tube = (g, pts, r, m, sh) => add(g, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p))), 40, r, 8), m, 0, 0, 0, sh);
export const plane = (g, x, y, z, w, h, m) => add(g, new THREE.PlaneGeometry(w, h), m, x, y, z, false);
export const disc = (g, x, y, z, r, m) => add(g, new THREE.CircleGeometry(r, 48), m, x, y, z, false);
