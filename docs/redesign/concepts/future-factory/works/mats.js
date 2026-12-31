// Future Factory: the materials of the Works, the small surfaces drawn on them, and the few shapes everything is built from (DIRECTION.md section 4, "The look",
// with AGREEMENT.md section 1.3: pale timber in place of brick). Every material and every geometry is made once and shared. Nothing here is the yellow of a button.
//   pbr(hex, o)   a lit material. o: rough, metal, map (a surface below), bump (how strongly its relief shows), tile (metres in one repeat), op, em, emk, clear (a clear coat), sheen, side
//   lum(hex, k)   an unlit colour, brighter than white when k is over 1, so that it glows
//   rbox, slab, cyl, ball, ring, tube, plane, disc   shapes; rbox has soft edges that catch the light, and its surface is measured in metres
//   canvasTex(w, h, draw)   a picture drawn on a canvas, drawn again with .redraw()
import * as THREE from '../../../animation/three.module.min.js';
export { THREE };

// The colours of the Works, by name (AGREEMENT.md section 1.2: the sign colour is teal #17857f)
export const COL = { teal: '#17857f', tealDark: '#0f5f5b', tealPale: '#8fd0cb', white: '#eef0f0', off: '#dfe2e2', pale: '#cfd5d7', steel: '#8b969c', dark: '#3b454d', ink: '#1f2a44', rubber: '#23292f',
  timber: '#d8bfa3', timberDark: '#b8977a', ply: '#e2cbb0', floor: '#c3c8ca', brick: '#4a4f57', cobble: '#767b83', red: '#d9502f', snow: '#eef4fb', nozzle: '#ff6a4a', part: '#e8734f', holo: '#8ff0e6' };

// ---- numbers that look random and are always the same ---------------------------------------------------------------------------------------
export const seeded = (s) => () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
const hash2 = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
const mod = (a, n) => ((a % n) + n) % n, sm = (t) => t * t * (3 - 2 * t);
// smooth noise from 0 to 1 that repeats after px by py squares
const noise = (x, y, px, py) => { const i = Math.floor(x), j = Math.floor(y), u = sm(x - i), v = sm(y - j), h = (a, b) => hash2(mod(a, px) + 0.37, mod(b, py) + 0.71); return (h(i, j) * (1 - u) + h(i + 1, j) * u) * (1 - v) + (h(i, j + 1) * (1 - u) + h(i + 1, j + 1) * u) * v; };
const fbm = (u, v, fx, fy, n = 4) => { let s = 0, a = 0.5, t = 0; for (let k = 0; k < n; k++) { s += a * noise(u * fx, v * fy, fx, fy); t += a; a *= 0.5; fx *= 2; fy *= 2; } return s / t; };
const step = (a, b, x) => sm(Math.max(0, Math.min(1, (x - a) / (b - a))));

// ---- surfaces. Each gives, for a place (u, v) from 0 to 1, [grey from 0 to 1, height from 0 to 1, roughness from 0 to 1, red-to-blue lean] ------------
const SURF = {
  // pale boards standing side by side, each with its own tone and grain, and a thin dark joint
  timber(u, v) { const n = 6, b = Math.floor(u * n), f = u * n - b, own = hash2(b, 3.1), line = step(0, 0.045, Math.min(f, 1 - f)), g = fbm(u + own, v, 48, 3, 3), ring = Math.sin((g * 9 + f * 3 + own * 7) * 3.1) * 0.5 + 0.5; return [(0.86 + own * 0.12) * (0.9 + 0.1 * ring) * (0.62 + 0.38 * line), 0.35 + 0.6 * line + 0.05 * g, 0.62 + 0.2 * g, 0.03 * (own - 0.5)]; },
  // the edge of a timber panel: thin layers, light and dark in turn
  ply(u, v) { const n = 14, f = mod(v * n, 1), l = Math.floor(v * n) % 2, g = fbm(u, v, 6, 32, 3); return [(l ? 0.8 : 1) * (0.9 + 0.1 * g), 0.5 + (l ? -0.08 : 0.08) + 0.05 * f, 0.7, l ? 0.03 : 0]; },
  // poured and polished floor: soft clouds and a few fine specks
  concrete(u, v) { const c = fbm(u, v, 5, 5, 5), d = fbm(u + 0.3, v + 0.6, 40, 40, 2), s = hash2(Math.floor(u * 230), Math.floor(v * 230)) > 0.985 ? 0.06 : 0; return [0.87 + 0.13 * c - s, 0.5 + 0.04 * d, 0.25 + 0.4 * c, 0]; },
  // cobbles in rows, each stone rounded, wet and dark between them
  cobble(u, v) { const R = 8, r = Math.floor(v * R), off = (r % 2) * 0.5 + 0.13 * Math.sin(r * 2.1), x = mod(u * 7 + off, 7), c = Math.floor(x), fx = x - c, fy = v * R - r, own = hash2(c, r), ex = Math.min(fx, 1 - fx) * 1.15, ey = Math.min(fy, 1 - fy), e = Math.min(ex, ey), corner = Math.min(1, Math.hypot(Math.max(0, 0.28 - ex), Math.max(0, 0.28 - ey)) / 0.28), dome = step(0.03, 0.3, e) * (1 - 0.55 * corner), g = fbm(u, v, 32, 32, 3); return [(0.5 + 0.5 * dome) * (0.68 + 0.32 * own) * (0.86 + 0.14 * g), dome * 0.9 + g * 0.08, 0.22 + 0.5 * dome * (0.5 + 0.5 * g), 0.05 * (own - 0.5)]; },
  // dark bricks for the base of the wall
  brick(u, v) { const R = 8, r = Math.floor(v * R), x = mod(u * 4 + (r % 2) * 0.5, 4), c = Math.floor(x), fx = x - c, fy = v * R - r, e = Math.min(Math.min(fx, 1 - fx) * 2, Math.min(fy, 1 - fy)), k = step(0.03, 0.11, e), own = hash2(c, r * 3.3); return [0.55 + 0.45 * k * (0.72 + 0.28 * own), k, 0.85, 0.02 * (own - 0.5)]; },
  // woven cloth
  cloth(u, v) { const n = 64, a = Math.sin(u * n * Math.PI) ** 2, b = Math.sin(v * n * Math.PI) ** 2, w = (Math.floor(u * n) + Math.floor(v * n)) % 2 ? a : b; return [0.9 + 0.1 * w, w, 0.9, 0]; },
  // painted metal and moulded plastic: almost smooth, a very fine grain
  paint(u, v) { const g = fbm(u, v, 64, 64, 2); return [0.985 + 0.015 * g, 0.5 + 0.1 * g, 0.55 + 0.3 * g, 0]; },
  // short fur, combed one way
  fur(u, v) { const g = fbm(u, v, 80, 10, 3); return [0.72 + 0.28 * g, g, 0.95, 0]; },
  // settled snow
  snow(u, v) { const g = fbm(u, v, 9, 9, 4), s = hash2(Math.floor(u * 256), Math.floor(v * 256)) > 0.99 ? 0.05 : 0; return [0.93 + 0.05 * g + s, g, 0.8, -0.01]; },
};
const TILE = { timber: 1.5, ply: 0.4, concrete: 5, cobble: 1.7, brick: 1, cloth: 0.34, paint: 1, fur: 0.4, snow: 3 };
const pics = new Map();
function surface(name) { if (pics.has(name)) return pics.get(name); const N = name === 'cobble' || name === 'timber' ? 512 : 256, S = SURF[name], a = new Uint8Array(N * N * 4), rgh = new Uint8Array(N * N * 4), nrm = new Uint8Array(N * N * 4), H = new Float32Array(N * N), by = (v) => Math.max(0, Math.min(255, Math.round(v * 255)));
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const [g, h, r, w] = S((i + 0.5) / N, (j + 0.5) / N), k = (j * N + i) * 4; H[j * N + i] = h; a[k] = by(g + w); a[k + 1] = by(g); a[k + 2] = by(g - w); a[k + 3] = 255; rgh[k] = 255; rgh[k + 1] = by(r); rgh[k + 2] = 0; rgh[k + 3] = 255; }
  const P = 5 * N / 256; for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const dx = (H[j * N + mod(i + 1, N)] - H[j * N + mod(i - 1, N)]) * P, dy = (H[mod(j + 1, N) * N + i] - H[mod(j - 1, N) * N + i]) * P, l = Math.hypot(dx, dy, 1), k = (j * N + i) * 4; nrm[k] = by(0.5 - 0.5 * dx / l); nrm[k + 1] = by(0.5 - 0.5 * dy / l); nrm[k + 2] = by(0.5 + 0.5 / l); nrm[k + 3] = 255; }
  const T = (d, srgb) => { const t = new THREE.DataTexture(d, N, N, THREE.RGBAFormat); if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = 8; t.needsUpdate = true; return t; };
  const out = { map: T(a, true), rough: T(rgh), normal: T(nrm) }; pics.set(name, out); return out; }

const cache = new Map();
export function pbr(hex, o = {}) { const key = JSON.stringify([hex, o]); if (cache.has(key)) return cache.get(key); const phys = o.clear !== undefined || o.sheen !== undefined, p = { color: hex, roughness: o.rough ?? 0.6, metalness: o.metal ?? 0 };
  if (o.map) { const s = surface(o.map), k = 1 / (o.tile || TILE[o.map] || 1), at = (t) => { const c = t.clone(); c.needsUpdate = true; c.repeat.set(k, k); if (o.turn) { c.rotation = Math.PI / 2; } return c; }; p.map = at(s.map); p.normalMap = at(s.normal); p.normalScale = new THREE.Vector2(o.bump ?? 0.6, o.bump ?? 0.6); if (o.wet) p.roughnessMap = at(s.rough); }
  if (o.em) { p.emissive = o.em; p.emissiveIntensity = o.emk ?? 1; } if (o.op !== undefined) { p.transparent = true; p.opacity = o.op; p.depthWrite = false; } if (o.side) p.side = o.side === 'double' ? THREE.DoubleSide : THREE.BackSide;
  if (phys) { p.clearcoat = o.clear ?? 0; p.clearcoatRoughness = o.clearRough ?? 0.15; if (o.sheen !== undefined) { p.sheen = o.sheen; p.sheenRoughness = 0.6; p.sheenColor = new THREE.Color(hex).lerp(new THREE.Color('#ffffff'), 0.5); } }
  const m = phys ? new THREE.MeshPhysicalMaterial(p) : new THREE.MeshStandardMaterial(p); m.userData.shared = true; cache.set(key, m); return m; }
export function lum(hex, k = 1, op) { const key = `u${hex}|${k}|${op}`; if (cache.has(key)) return cache.get(key); const m = new THREE.MeshBasicMaterial({ color: new THREE.Color(hex).multiplyScalar(k) }); if (op !== undefined) { m.transparent = true; m.opacity = op; m.depthWrite = false; } cache.set(key, m); return m; }
// a material of one thing's own, for something that changes while it is looked at
export const own = (m) => { const c = m.clone(); c.userData.shared = false; return c; };
export const glass = (tint = '#dfeef2', op = 0.16) => { const key = `glass${tint}${op}`; if (cache.has(key)) return cache.get(key); const m = new THREE.MeshPhysicalMaterial({ color: tint, roughness: 0.04, metalness: 0, transparent: true, opacity: op, depthWrite: false, clearcoat: 1, clearcoatRoughness: 0.03, envMapIntensity: 1.7, side: THREE.DoubleSide }); cache.set(key, m); return m; };

// ---- shapes -------------------------------------------------------------------------------------------------------------------------------
const geos = new Map(), once = (k, f) => { if (!geos.has(k)) geos.set(k, f()); return geos.get(k); }, q3 = (v) => Math.round(v * 1000) / 1000;
// a box with rounded edges: each face is a grid of three by three squares, whose outer ones bend round the edge
export function rboxGeo(w, h, d, r = 0.02, seg = 1) { r = Math.max(0.0005, Math.min(r, w / 2 * 0.98, h / 2 * 0.98, d / 2 * 0.98)); return once(`rb${q3(w)},${q3(h)},${q3(d)},${q3(r)},${seg}`, () => { const n = seg * 2 + 1, g = new THREE.BoxGeometry(1, 1, 1, n, n, n), P = g.attributes.position, N = g.attributes.normal, U = g.attributes.uv, hs = 0.5 / n, p = new THREE.Vector3(), c = new THREE.Vector3(), bx = new THREE.Vector3(w / 2 - r, h / 2 - r, d / 2 - r), per = P.count / 6;
  for (let i = 0; i < P.count; i++) { p.fromBufferAttribute(P, i); c.copy(p); c.x -= Math.sign(c.x) * hs; c.y -= Math.sign(c.y) * hs; c.z -= Math.sign(c.z) * hs; c.normalize(); P.setXYZ(i, bx.x * Math.sign(p.x) + c.x * r, bx.y * Math.sign(p.y) + c.y * r, bx.z * Math.sign(p.z) + c.z * r); N.setXYZ(i, c.x, c.y, c.z);
    const f = Math.floor(i / per), X = P.getX(i) + w / 2, Y = P.getY(i) + h / 2, Z = P.getZ(i) + d / 2; if (f < 2) U.setXY(i, Z, Y); else if (f < 4) U.setXY(i, X, Z); else U.setXY(i, X, Y); }
  g.computeBoundingSphere(); g.computeBoundingBox(); return g; }); }
const M = (m) => (typeof m === 'string' ? pbr(m) : m);
export const add = (g, geo, m, x = 0, y = 0, z = 0, sh = true) => { const o = new THREE.Mesh(geo, M(m)); o.position.set(x, y, z); o.castShadow = sh && !o.material.transparent; o.receiveShadow = sh; g.add(o); return o; };
// x, y and z are the middle of the box
export const rbox = (g, x, y, z, w, h, d, m, r, sh) => add(g, rboxGeo(w, h, d, r ?? Math.min(0.03, Math.min(w, h, d) * 0.22)), m, x, y, z, sh);
// a plain box that stands on y, for large flat things
export const slab = (g, x, y, z, w, h, d, m, sh) => add(g, rboxGeo(w, h, d, Math.min(0.012, Math.min(w, h, d) * 0.2)), m, x, y + h / 2, z, sh);
export const cyl = (g, x, y, z, r0, r1, len, m, axis = 'y', seg = 36, sh) => { const o = add(g, once(`c${q3(r0)},${q3(r1)},${q3(len)},${seg}`, () => new THREE.CylinderGeometry(r1, r0, len, seg)), m, x, y, z, sh); if (axis === 'x') o.rotation.z = -Math.PI / 2; if (axis === 'z') o.rotation.x = Math.PI / 2; return o; };
// a short round thing with a soft rim, turned like clay on a wheel
export const puck = (g, x, y, z, r, h, m, axis = 'y', soft = 0.02, sh) => { const o = add(g, once(`p${q3(r)},${q3(h)},${q3(soft)}`, () => { const s = Math.min(soft, h / 2.05, r * 0.9), pts = [new THREE.Vector2(0, -h / 2), new THREE.Vector2(r - s, -h / 2)]; for (let k = 1; k <= 4; k++) { const a = -Math.PI / 2 + k / 4 * Math.PI / 2; pts.push(new THREE.Vector2(r - s + Math.cos(a) * s, -h / 2 + s + Math.sin(a) * s)); } for (let k = 0; k <= 4; k++) { const a = k / 4 * Math.PI / 2; pts.push(new THREE.Vector2(r - s + Math.cos(a) * s, h / 2 - s + Math.sin(a) * s)); } pts.push(new THREE.Vector2(0, h / 2)); return new THREE.LatheGeometry(pts, 48); }), m, x, y, z, sh); if (axis === 'x') o.rotation.z = -Math.PI / 2; if (axis === 'z') o.rotation.x = Math.PI / 2; return o; };
export const ball = (g, x, y, z, r, m, sh, seg = 28) => add(g, once(`s${q3(r)},${seg}`, () => new THREE.SphereGeometry(r, seg, Math.round(seg * 0.7))), m, x, y, z, sh);
export const ring = (g, x, y, z, r, t, m, axis = 'z', seg = 48, sh, arc = Math.PI * 2) => { const o = add(g, once(`t${q3(r)},${q3(t)},${seg},${q3(arc)}`, () => new THREE.TorusGeometry(r, t, 12, seg, arc)), m, x, y, z, sh); if (axis === 'x') o.rotation.y = Math.PI / 2; if (axis === 'y') o.rotation.x = Math.PI / 2; return o; };
export const tube = (g, pts, r, m, sh, seg = 40) => add(g, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map((p) => (p.isVector3 ? p : new THREE.Vector3(...p)))), seg, r, 8), m, 0, 0, 0, sh);
export const plane = (g, x, y, z, w, h, m, sh = false) => add(g, once(`pl${q3(w)},${q3(h)}`, () => new THREE.PlaneGeometry(w, h)), m, x, y, z, sh);
export const disc = (g, x, y, z, r, m, sh = false) => add(g, once(`d${q3(r)}`, () => new THREE.CircleGeometry(r, 56)), m, x, y, z, sh);
export const grp = (parent, x = 0, y = 0, z = 0) => { const g = new THREE.Group(); g.position.set(x, y, z); parent.add(g); return g; };
export const UNIT = rboxGeo(1, 1, 1, 0.035);
export function canvasTex(w, h, draw) { const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'), t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.redraw = (...a) => { x.clearRect(0, 0, w, h); draw(x, w, h, ...a); t.needsUpdate = true; }; t.redraw(); return t; }
export const screen = (t, k = 1) => new THREE.MeshBasicMaterial({ map: t, transparent: true, color: new THREE.Color(k, k, k) });
// a round soft spot of light, white in the middle and clear at the edge
let DOT = null; export function dotTex() { if (DOT) return DOT; const N = 64, d = new Uint8Array(N * N * 4); for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const r = Math.min(1, Math.hypot(i + 0.5 - N / 2, j + 0.5 - N / 2) / (N / 2)), a = Math.pow(1 - r, 2.2), k = (j * N + i) * 4; d[k] = d[k + 1] = d[k + 2] = 255; d[k + 3] = Math.round(a * 255); } DOT = new THREE.DataTexture(d, N, N, THREE.RGBAFormat); DOT.magFilter = DOT.minFilter = THREE.LinearFilter; DOT.needsUpdate = true; return DOT; }
export const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), lerp = (a, b, k) => a + (b - a) * k, ease = (t) => { t = clamp(t); return t * t * (3 - 2 * t); }, span = (t, a, b) => clamp((t - a) / (b - a)), back = (t) => { t = clamp(t); const c = 1.7; return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2); };
