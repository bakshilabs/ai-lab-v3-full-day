// The materials and shapes of Lookout Ridge. Everything in the room is made of blocks with softened edges, so that every edge catches a line of light,
// and every material answers light in its own way: wool scatters it, copper and steel throw it back, timber shows its grain, glass reflects.
//   mat(hex, o)     o: tex (a picture below), rep (repeats for each metre), rough, metal, bump, wool (0 to 1), coat (a varnish), em and emk (light of its own), op, side, table (how much of the table's ripples it takes: 1, and less for people, whose skin and hair must keep their own colours)
//   glow(hex, k)    brighter than white, so that it glows;   sun(o)  the yellow of what can be pressed, never dim and never glowing
//   rbox, cyl, ball, ring, lathe   the shapes;   canvasTex(w, h, draw)   a picture that can be drawn again with .redraw()
// Every lit material also takes the moving ripples of light that the Orbit Table throws (RIP).
import * as THREE from '../../../animation/three.module.min.js';
export { THREE };
const cache = new Map(), pics = new Map();
const rnd = (s) => () => ((s = (Math.imul(s, 1664525) + 1013904223) >>> 0) / 4294967296);

// ---- the ripples of the table's light: they run over the ceiling, the walls and every face above the rim -----------------------------------
export const RIP = { orT: { value: 0 }, orK: { value: 0 }, orAt: { value: new THREE.Vector3(0, 0.98, 0) }, orC: { value: new THREE.Color('#5fb8ff') } };
const RIPPLE = `
uniform float orT, orK; uniform vec3 orAt, orC; varying vec3 vOW;
float orWater(vec2 uv, float time) { vec2 p = mod(uv * 6.28318, 6.28318) - 250.0, i = p; float c = 1.0;
  for (int n = 0; n < 5; n++) { float t = time * (1.0 - (3.5 / float(n + 1))); i = p + vec2(cos(t - i.x) + sin(t + i.y), sin(t - i.y) + cos(t + i.x)); c += 1.0 / length(vec2(p.x / (sin(i.x + t) / 0.005), p.y / (cos(i.y + t) / 0.005))); }
  c /= 5.0; c = 1.17 - pow(c, 1.4); return min(pow(abs(c), 8.0), 3.0); }`;
const RIPPLE_ADD = `
{ vec3 orD = orAt - vOW; float orL = length(orD); vec3 orN = normalize((viewMatrix * vec4(orD, 0.0)).xyz); vec3 orU = -orD / max(orL, 0.001);
  float orUp = smoothstep(-0.12, 0.22, orU.y); float orW = orWater(orU.xz / (abs(orU.y) + 0.45) * 0.62, orT * 0.42);
  totalEmissiveRadiance += diffuseColor.rgb * orC * (0.35 + 1.5 * orW) * max(dot(normal, orN), 0.0) * orUp * orK / (0.7 + orL * orL); }`;
function ripples(m, part = 1) { m.onBeforeCompile = (s) => { Object.assign(s.uniforms, RIP);
  s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vOW;').replace('#include <project_vertex>', '#include <project_vertex>\nvOW = (modelMatrix * vec4(transformed, 1.0)).xyz;');
  s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\n${RIPPLE}`).replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>\n${RIPPLE_ADD.replace('* orK /', `* orK * ${part.toFixed(2)} /`)}`); }; m.customProgramCacheKey = () => `lookout-ripples-${part}`; return m; }

// ---- small pictures, drawn in greys, that a material's own colour tints ------------------------------------------------------------------------
const PICS = {
  // long timber boards with grain, a few knots and a dark joint. One picture is one metre by one metre
  boards(x, w, h, r) { const n = 5; for (let i = 0; i < n; i++) { const Y = i * h / n, g = 205 + r() * 45; x.fillStyle = `rgb(${g},${g},${g})`; x.fillRect(0, Y, w, h / n); for (let k = 0; k < 46; k++) { const a = Y + r() * h / n; x.strokeStyle = `rgba(40,30,26,${0.05 + r() * 0.13})`; x.lineWidth = 0.6 + r() * 1.7; x.beginPath(); x.moveTo(0, a); for (let q = 1; q <= 8; q++) x.lineTo(q * w / 8, a + Math.sin(q * 0.785 + k) * 2.2); x.stroke(); }
      if (r() > 0.4) { const a = r() * w, b = Y + h / n / 2; for (let q = 6; q > 0; q--) { x.fillStyle = `rgba(50,34,26,${0.07})`; x.beginPath(); x.ellipse(a, b, q * 3.2, q * 1.7, 0, 0, 7); x.fill(); } } x.fillStyle = 'rgba(8,6,10,0.75)'; x.fillRect(0, Y, w, 3); x.fillStyle = 'rgba(255,255,255,0.25)'; x.fillRect(0, Y + 3, w, 1.5); } },
  // the end grain and long grain of one solid piece, for the rim of the table
  grain(x, w, h, r) { x.fillStyle = '#d8d8d8'; x.fillRect(0, 0, w, h); for (let k = 0; k < 190; k++) { const a = r() * h; x.strokeStyle = `rgba(36,24,20,${0.05 + r() * 0.16})`; x.lineWidth = 0.5 + r() * 2; x.beginPath(); x.moveTo(0, a); for (let q = 1; q <= 10; q++) x.lineTo(q * w / 10, a + Math.sin(q * 0.628 + k * 0.3) * 4); x.stroke(); } },
  // knitting: rows of small stitches, each with its own light and shade
  knit(x, w, h, r) { x.fillStyle = '#8c8c8c'; x.fillRect(0, 0, w, h); x.lineCap = 'round'; const n = 14; for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const X = i * w / n, Y = j * h / n, s = w / n; for (const [a, b] of [[0.12, 0.46], [0.88, 0.54]]) { const v = 205 + r() * 45; x.strokeStyle = `rgb(${v},${v},${v})`; x.lineWidth = s * 0.34; x.beginPath(); x.moveTo(X + a * s, Y + s * 0.05); x.lineTo(X + b * s, Y + s * 0.82); x.stroke(); } } },
  // woven cloth
  weave(x, w, h, r) { x.fillStyle = '#c9c9c9'; x.fillRect(0, 0, w, h); const n = 40, s = w / n; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { const v = 190 + r() * 50 + ((i + j) % 2 ? 14 : -14); x.fillStyle = `rgb(${v},${v},${v})`; x.fillRect(i * s + 0.5, j * s + 0.5, s - 1, s - 1); } },
  brushed(x, w, h, r) { x.fillStyle = '#dcdcdc'; x.fillRect(0, 0, w, h); for (let k = 0; k < 900; k++) { const v = r() > 0.5 ? 255 : 90; x.fillStyle = `rgba(${v},${v},${v},${0.03 + r() * 0.07})`; x.fillRect(0, r() * h, w, 0.6 + r() * 1.4); } },
  paint(x, w, h, r) { x.fillStyle = '#f0f0f0'; x.fillRect(0, 0, w, h); for (let k = 0; k < 1500; k++) { const v = 215 + r() * 40; x.fillStyle = `rgba(${v},${v},${v},0.5)`; x.fillRect(r() * w, r() * h, 2 + r() * 5, 1.5); } },
  // indigo wall panels: upright boards with a fine shadow line
  panels(x, w, h, r) { const n = 5; for (let i = 0; i < n; i++) { const g = 218 + r() * 30; x.fillStyle = `rgb(${g},${g},${g})`; x.fillRect(i * w / n, 0, w / n, h); for (let k = 0; k < 14; k++) { x.fillStyle = `rgba(20,20,40,${0.03 + r() * 0.05})`; x.fillRect(i * w / n + r() * w / n, 0, 1.2, h); } x.fillStyle = 'rgba(5,6,24,0.7)'; x.fillRect(i * w / n, 0, 4, h); x.fillStyle = 'rgba(255,255,255,0.3)'; x.fillRect(i * w / n + 4, 0, 2, h); } },
  cork(x, w, h, r) { x.fillStyle = '#d6d6d6'; x.fillRect(0, 0, w, h); for (let k = 0; k < 2600; k++) { const v = 120 + r() * 135; x.fillStyle = `rgba(${v},${v},${v},0.6)`; x.beginPath(); x.arc(r() * w, r() * h, 1 + r() * 3.4, 0, 7); x.fill(); } },
  cells(x, w, h, r) { x.fillStyle = '#ffffff'; x.fillRect(0, 0, w, h); for (let i = 0; i < 6; i++) for (let j = 0; j < 6; j++) { const k = 120 + r() * 60; x.fillStyle = `rgb(${k * 0.7},${k * 0.85},${k})`; x.fillRect(i * w / 6 + 3, j * h / 6 + 3, w / 6 - 6, h / 6 - 6); x.fillStyle = 'rgba(255,255,255,0.35)'; x.fillRect(i * w / 6 + w / 12 - 1, j * h / 6 + 3, 2, h / 6 - 6); } },
  plates(x, w, h, r) { x.fillStyle = '#f2f2f2'; x.fillRect(0, 0, w, h); for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) { const v = 226 + r() * 28; x.fillStyle = `rgb(${v},${v},${v})`; x.fillRect(i * w / 3 + 2, j * h / 3 + 2, w / 3 - 4, h / 3 - 4); x.strokeStyle = 'rgba(50,58,84,0.6)'; x.lineWidth = 3; x.strokeRect(i * w / 3 + 1, j * h / 3 + 1, w / 3 - 2, h / 3 - 2); x.fillStyle = 'rgba(50,58,84,0.5)'; for (const [a, b] of [[10, 10], [w / 3 - 14, 10], [10, h / 3 - 14], [w / 3 - 14, h / 3 - 14]]) x.fillRect(i * w / 3 + a, j * h / 3 + b, 4, 4); } },
  quilt(x, w, h) { const n = 4, s = w / n; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { const g = x.createRadialGradient((i + 0.4) * s, (j + 0.35) * s, 2, (i + 0.5) * s, (j + 0.5) * s, s * 0.8); g.addColorStop(0, '#ffffff'); g.addColorStop(1, '#8e98ac'); x.fillStyle = g; x.fillRect(i * s, j * s, s, s); } },
  // the rug: a deep field with a pale border and a row of four-pointed stars
  rug(x, w, h) { x.fillStyle = '#8c2230'; x.fillRect(0, 0, w, h); x.strokeStyle = '#e6cdb4'; x.lineWidth = 7; x.strokeRect(20, 20, w - 40, h - 40); x.lineWidth = 3; x.strokeRect(36, 36, w - 72, h - 72); x.fillStyle = '#e6cdb4'; for (let i = 0; i < 6; i++) for (let j = 0; j < 6; j++) { const X = 76 + i * (w - 152) / 5, Y = 76 + j * (h - 152) / 5, s = (i + j) % 2 ? 17 : 9; x.beginPath(); for (let k = 0; k < 8; k++) { const q = k % 2 ? s * 0.32 : s, a = k * Math.PI / 4; x.lineTo(X + Math.cos(a) * q, Y + Math.sin(a) * q); } x.fill(); } },
};
export function canvasTex(w, h, draw, o = {}) { const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'), t = new THREE.CanvasTexture(c); if (o.data !== true) t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.redraw = (...a) => { x.clearRect(0, 0, w, h); draw(x, w, h, ...a); t.needsUpdate = true; }; t.redraw(); return t; }
export function tex(name, rep = 1, data = false) { const k = `${name}|${rep}|${data}`; if (pics.has(k)) return pics.get(k); const t = canvasTex(512, 512, (x, w, h) => PICS[name](x, w, h, rnd(name.length * 977 + 13)), { data }); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rep, rep); pics.set(k, t); return t; }

export function mat(hex, o = {}) { const k = JSON.stringify([hex, o]); if (cache.has(k)) return cache.get(k); const P = o.wool || o.coat, m = new THREE[P ? 'MeshPhysicalMaterial' : 'MeshStandardMaterial']({ color: hex, roughness: o.rough ?? (o.wool ? 0.95 : 0.7), metalness: o.metal ?? 0 });
  if (o.tex) { m.map = tex(o.tex, o.rep ?? 1); if (o.bump) { m.bumpMap = tex(o.tex, o.rep ?? 1, true); m.bumpScale = o.bump; } } if (o.wool) { m.sheen = o.wool; m.sheenRoughness = 0.55; m.sheenColor = new THREE.Color(hex).lerp(new THREE.Color('#ffffff'), 0.45); } if (o.coat) { m.clearcoat = o.coat; m.clearcoatRoughness = 0.22; }
  if (o.em) { m.emissive = new THREE.Color(o.em); m.emissiveIntensity = o.emk ?? 1; } if (o.op !== undefined) { m.transparent = true; m.opacity = o.op; m.depthWrite = false; } if (o.side) m.side = o.side === 'double' ? THREE.DoubleSide : THREE.BackSide;
  ripples(m, o.table ?? 1); cache.set(k, m); return m; }
export function glow(hex, k = 1, op) { const key = `g${hex}${k}${op}`; if (cache.has(key)) return cache.get(key); const m = new THREE.MeshBasicMaterial({ color: new THREE.Color(hex).multiplyScalar(k), fog: false }); if (op !== undefined) { m.transparent = true; m.opacity = op; m.depthWrite = false; } cache.set(key, m); return m; }
// The yellow of a thing that can be pressed. Most of its light is its own, so that it is the same yellow in a dark room and at noon; it never glows
export const sun = (o = {}) => new THREE.MeshStandardMaterial({ color: '#7a5a10', roughness: 0.42, emissive: new THREE.Color('#ffc52e'), emissiveIntensity: o.k ?? 0.72 });
export const picMat = (t, o = {}) => { const m = new THREE.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false, fog: false }); m.color.setScalar(o.k ?? 1); return m; };

// ---- the shapes --------------------------------------------------------------------------------------------------------------------------------
const boxes = new Map();
// a block with softened edges. Its pictures are laid in metres, so that a stitch or a board is the same size on every block
export function boxGeo(w, h, d, r = 0.02) { r = Math.min(r, w / 2 - 1e-4, h / 2 - 1e-4, d / 2 - 1e-4); const k = [w, h, d, r].map((v) => v.toFixed(4)).join(); if (boxes.has(k)) return boxes.get(k); const n = 5, g = new THREE.BoxGeometry(1, 1, 1, n, n, n), p = g.attributes.position, N = g.attributes.normal, uv = g.attributes.uv, half = 0.5 / n, B = [w / 2 - r, h / 2 - r, d / 2 - r], v = new THREE.Vector3(), face = p.count / 6;
  for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); const s = [Math.sign(v.x), Math.sign(v.y), Math.sign(v.z)]; v.set(v.x - s[0] * half, v.y - s[1] * half, v.z - s[2] * half).normalize(); const q = [B[0] * s[0] + v.x * r, B[1] * s[1] + v.y * r, B[2] * s[2] + v.z * r]; p.setXYZ(i, ...q); N.setXYZ(i, v.x, v.y, v.z); const f = Math.floor(i / face); if (f < 2) uv.setXY(i, q[2], q[1]); else if (f < 4) uv.setXY(i, q[0], q[2]); else uv.setXY(i, q[0], q[1]); }
  g.computeBoundingSphere(); g.computeBoundingBox(); boxes.set(k, g); return g; }
export const add = (g, geo, m, x = 0, y = 0, z = 0, shade = true) => { const o = new THREE.Mesh(geo, typeof m === 'string' ? mat(m) : m); o.position.set(x, y, z); o.castShadow = shade; o.receiveShadow = shade; g.add(o); return o; };
export const rbox = (g, x, y, z, w, h, d, m, r, shade) => add(g, boxGeo(w, h, d, r ?? Math.min(w, h, d) * 0.22), m, x, y, z, shade);
export const cyl = (g, x, y, z, r0, r1, len, m, axis = 'y', seg = 40, open = false, shade) => { const o = add(g, new THREE.CylinderGeometry(r1, r0, len, seg, 1, open), m, x, y, z, shade); if (axis === 'x') o.rotation.z = -Math.PI / 2; if (axis === 'z') o.rotation.x = Math.PI / 2; return o; };
export const ball = (g, x, y, z, r, m, shade, seg = 28) => add(g, new THREE.SphereGeometry(r, seg, Math.round(seg * 0.7)), m, x, y, z, shade);
export const ring = (g, x, y, z, r, t, m, axis = 'z', seg = 64, shade) => { const o = add(g, new THREE.TorusGeometry(r, t, 14, seg), m, x, y, z, shade); if (axis === 'x') o.rotation.y = Math.PI / 2; if (axis === 'y') o.rotation.x = Math.PI / 2; return o; };
export const lathe = (g, pts, m, seg = 96, shade) => add(g, new THREE.LatheGeometry(pts.map((p) => new THREE.Vector2(...p)), seg), m, 0, 0, 0, shade);
export const tube = (g, pts, r, m, shade, seg = 40) => add(g, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p))), seg, r, 10), m, 0, 0, 0, shade);
export const plane = (g, x, y, z, w, h, m) => add(g, new THREE.PlaneGeometry(w, h), m, x, y, z, false);
export const disc = (g, x, y, z, r, m) => add(g, new THREE.CircleGeometry(r, 64), m, x, y, z, false);
export const group = (g, x = 0, y = 0, z = 0) => { const o = new THREE.Group(); o.position.set(x, y, z); if (g) g.add(o); return o; };
export const COL = { wall: '#3a4090', timber: '#7a4c33', floor: '#6b412d', steel: '#7d8799', darksteel: '#38405a', copper: '#d07a4c', rug: '#ffffff', white: '#eef1f5', wing: '#2a4fa8', teal: '#1fa39b', ink: '#1d2238', rose: '#e0708c', sand: '#d9c7ae' };
