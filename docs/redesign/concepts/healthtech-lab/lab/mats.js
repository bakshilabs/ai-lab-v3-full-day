// HealthTech Lab: what things are made of, and the shapes they are cut from (DIRECTION.md, section 4 "The look", with the Old Reading Room's materials from ../../careers-chapter/AGREEMENT.md, section 1.3).
// Every material is one a child could name: waxed oak, honey oak, cream plaster, cork, felt, woven cloth, knitted wool, white moulded plastic, rubber, copper-brown brass, black steel, glass, skin and hair.
// Nothing here is the yellow of a button.
//
//   mat(name, { ... })            a material by name, made once for each set of settings
//   rbox(w, h, d, r)              a box with truly round edges and flat faces
//   part(parent, geometry, material, [x, y, z], { rot, scale, shadow })   puts a shape in a group and gives it back
//   limb(parent, a, b, r1, r2, material)   a round-ended limb between two points;  limb.set(a, b) moves it
//   tube(points, r, segments)     a cable through points
import * as THREE from '../../../animation/three.module.min.js';
export { THREE };
export const V = (x, y, z) => new THREE.Vector3(x, y, z);
const HAS = typeof document !== 'undefined';
// numbers that are always the same, so that two pictures of the same moment are the same picture
export const rng = (s = 1) => () => { s |= 0; s = s + 0x6d2b79f5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };

export const COL = { sky: '#58c4f2', coral: '#ff7a66', leaf: '#6fd48a', teal: '#2aa79c', plum: '#7a3b69', cream: '#f5ecdc', oak: '#c08a55', oakDark: '#8a5a34', plaster: '#f3ebde', steel: '#23272e', brass: '#a8744c', ink: '#1f2a44', denim: '#48719a', knit: '#4f8a5e' };

// ---- pictures that repeat, drawn once ---------------------------------------------------------------------------------------------------
const TEX = {};
function picture(name, w, h, draw, srgb = true) { if (TEX[name]) return TEX[name]; let t; if (!HAS) t = new THREE.DataTexture(new Uint8Array([200, 200, 200, 255]), 1, 1); else { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); t = new THREE.CanvasTexture(c); }
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.needsUpdate = true; return (TEX[name] = t); }
const grey = (v, a = 1) => `rgba(${v},${v},${v},${a})`;
// grain that runs along x: long wavering lines, a few knots, and the joints of the boards
const drawGrain = (bump) => (x, w, h) => { const r = rng(7), rows = 4, H = h / rows; for (let b = 0; b < rows; b++) { const k = 0.9 + r() * 0.2; x.fillStyle = bump ? grey(170) : `rgb(${Math.round(238 * k)},${Math.round(232 * k)},${Math.round(222 * k)})`; x.fillRect(0, b * H, w, H); x.save(); x.beginPath(); x.rect(0, b * H, w, H); x.clip();
    const kx = r() * w, ky = (b + 0.25 + r() * 0.5) * H; for (let i = 0; i < 74; i++) { const y0 = b * H + r() * H, a = 2 + r() * 5, f = (1 + Math.floor(r() * 3)) * Math.PI * 2 / w, p = r() * 7, dark = r(); x.strokeStyle = bump ? grey(dark > 0.4 ? 70 : 225, 0.22) : dark > 0.35 ? `rgba(92,52,24,${0.07 + r() * 0.2})` : `rgba(255,244,224,${0.1 + r() * 0.16})`; x.lineWidth = 0.6 + r() * 2.2; x.beginPath();
      for (let q = 0; q <= w; q += 12) { let y = y0 + Math.sin(q * f + p) * a; const d = (q - kx) / 70, g = Math.exp(-d * d); y += g * 15 * Math.sign(y - ky || 1) * Math.exp(-Math.abs(y - ky) / 30); if (q) x.lineTo(q, y); else x.moveTo(q, y); } x.stroke(); }
    if (b % 2) { const g = x.createRadialGradient(kx, ky, 1, kx, ky, 13); g.addColorStop(0, bump ? grey(60, 0.9) : 'rgba(70,36,16,.75)'); g.addColorStop(1, 'rgba(90,50,24,0)'); x.fillStyle = g; x.fillRect(kx - 20, ky - 9, 40, 18); } x.restore(); x.fillStyle = bump ? grey(30) : 'rgba(58,32,16,.75)'; x.fillRect(0, b * H, w, 2.5); } };
// a herringbone floor: blocks four long and one wide, that fit when the picture repeats
const drawHerring = (bump) => (x, w) => { const S = w / 8, r0 = rng(3), tone = Array.from({ length: 16 }, () => 0.8 + r0() * 0.28); for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) { const m = ((i - j) % 8 + 8) % 8, flat = m < 4, id = flat ? j : 8 + i, k = tone[id], X = i * S, Y = j * S, r = rng(id * 31 + 5); x.fillStyle = bump ? grey(180) : `rgb(${Math.round(236 * k)},${Math.round(224 * k)},${Math.round(206 * k)})`; x.fillRect(X, Y, S + 1, S + 1);
    for (let n = 0; n < 9; n++) { const o = r() * S; x.fillStyle = bump ? grey(90, 0.25) : `rgba(88,50,24,${0.08 + r() * 0.2})`; if (flat) x.fillRect(X, Y + o, S + 1, 1 + r() * 1.6); else x.fillRect(X + o, Y, 1 + r() * 1.6, S + 1); }
    x.fillStyle = bump ? grey(20) : 'rgba(46,24,10,.85)'; if (flat) { x.fillRect(X, Y, S + 1, 2); x.fillRect(X, Y + S - 1.5, S + 1, 1.5); if (m === 0) x.fillRect(X, Y, 2, S); } else { x.fillRect(X, Y, 2, S + 1); x.fillRect(X + S - 1.5, Y, 1.5, S + 1); if (m === 4) x.fillRect(X, Y + S - 2, S, 2); } } };
// cloth: threads that go over and under each other
const drawWeave = (bump) => (x, w, h) => { const n = 16, S = w / n; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { const over = (i + j) % 2 === 0, X = i * S, Y = j * S, g = over ? x.createLinearGradient(X, 0, X + S, 0) : x.createLinearGradient(0, Y, 0, Y + S), hi = over ? 255 : 214; g.addColorStop(0, grey(bump ? 40 : 120)); g.addColorStop(0.5, grey(hi)); g.addColorStop(1, grey(bump ? 40 : 120)); x.fillStyle = g; x.fillRect(X, Y, S, S); } };
// knitting: columns of small V stitches
const drawKnit = (bump) => (x, w, h) => { x.fillStyle = grey(bump ? 20 : 128); x.fillRect(0, 0, w, h); const n = 8, S = w / n; x.lineCap = 'round'; for (let i = 0; i < n; i++) for (let j = -1; j <= n; j++) for (const s of [-1, 1]) { const cx = (i + 0.5) * S, cy = (j + 0.5) * S; for (const [lw, v] of [[S * 0.36, bump ? 120 : 190], [S * 0.18, 250]]) { x.strokeStyle = grey(v); x.lineWidth = lw; x.beginPath(); x.moveTo(cx + s * S * 0.06, cy + S * 0.42); x.lineTo(cx + s * S * 0.33, cy - S * 0.36); x.stroke(); } } };
const drawHair = (bump) => (x, w, h) => { x.fillStyle = grey(bump ? 120 : 226); x.fillRect(0, 0, w, h); const r = rng(12); for (let i = 0; i < 260; i++) { const X = r() * w, v = r(); x.strokeStyle = v > 0.5 ? grey(255, 0.5) : grey(bump ? 20 : 120, 0.35); x.lineWidth = 0.6 + r() * 1.8; x.beginPath(); x.moveTo(X, -4); x.bezierCurveTo(X + (r() - 0.5) * 18, h * 0.3, X + (r() - 0.5) * 18, h * 0.7, X, h + 4); x.stroke(); } };
const drawSpeck = (base, spread, n, size) => (x, w, h) => { x.fillStyle = grey(base); x.fillRect(0, 0, w, h); const r = rng(21); for (let i = 0; i < n; i++) { const v = Math.max(0, Math.min(255, Math.round(base + (r() - 0.5) * spread))); x.fillStyle = grey(v, 0.7); x.beginPath(); x.arc(r() * w, r() * h, 0.5 + r() * size, 0, 7); x.fill(); } };
const PIC = { grain: [1024, 512, drawGrain], herring: [1024, 1024, drawHerring], weave: [256, 256, drawWeave], knit: [256, 256, drawKnit], hair: [256, 256, drawHair] };
const pic = (n, bump) => picture(n + (bump ? '-b' : ''), PIC[n][0], PIC[n][1], PIC[n][2](bump), !bump);
const speck = (n, bump) => picture(n, 512, 512, n === 'cork' ? drawSpeck(200, 190, 2600, 5) : n === 'felt' ? drawSpeck(214, 90, 5200, 1.6) : drawSpeck(232, 34, 1500, 9), !bump);
// a picture at another size on this thing: u and v are how many units one repeat covers
const sized = (t, u, v, turn = 0) => { const q = t.clone(); q.repeat.set(1 / u, 1 / v); q.rotation = turn; q.needsUpdate = true; return q; };

// ---- the materials ------------------------------------------------------------------------------------------------------------------------
const P = (o) => new THREE.MeshPhysicalMaterial(o), S = (o) => new THREE.MeshStandardMaterial(o);
const MAKE = {
  // oiled oak: the grain is seen and felt, with a soft sheen over it
  wood: ({ c = COL.oak, u = 1.5, v = 0.75, turn = 0, gloss = 0.35 }) => P({ color: c, map: sized(pic('grain'), u, v, turn), bumpMap: sized(pic('grain', true), u, v, turn), bumpScale: 1.4, roughness: 0.5, clearcoat: gloss, clearcoatRoughness: 0.38 }),
  floor: ({ c = '#b98552' }) => P({ color: c, map: sized(pic('herring'), 2.4, 2.4, Math.PI / 4), bumpMap: sized(pic('herring', true), 2.4, 2.4, Math.PI / 4), bumpScale: 1.2, roughness: 0.42, clearcoat: 0.5, clearcoatRoughness: 0.3 }),
  plaster: ({ c = COL.plaster }) => S({ color: c, map: sized(speck('plaster'), 3, 3), roughness: 0.95 }),
  cork: ({ c = '#c79a6a' }) => S({ color: c, map: sized(speck('cork'), 0.6, 0.6), roughness: 0.95 }),
  felt: ({ c = COL.teal }) => P({ color: c, map: sized(speck('felt'), 0.35, 0.35), roughness: 1, sheen: 0.7, sheenRoughness: 0.6, sheenColor: new THREE.Color(c).lerp(new THREE.Color('#ffffff'), 0.55) }),
  weave: ({ c = COL.denim, u = 0.12, v = 0.12 }) => P({ color: c, map: sized(pic('weave'), u, v), bumpMap: sized(pic('weave', true), u, v), bumpScale: 2.6, roughness: 0.92, sheen: 0.5, sheenRoughness: 0.5, sheenColor: new THREE.Color(c).lerp(new THREE.Color('#ffffff'), 0.5) }),
  knit: ({ c = COL.knit, u = 0.17, v = 0.17 }) => P({ color: c, map: sized(pic('knit'), u, v), bumpMap: sized(pic('knit', true), u, v), bumpScale: 3, roughness: 0.96, sheen: 0.6, sheenRoughness: 0.55, sheenColor: new THREE.Color(c).lerp(new THREE.Color('#ffffff'), 0.45) }),
  cloth: ({ c = COL.cream }) => S({ color: c, map: sized(pic('weave'), 0.05, 0.05), roughness: 0.95 }),
  plastic: ({ c = '#f6f3ec' }) => P({ color: c, roughness: 0.3, clearcoat: 0.75, clearcoatRoughness: 0.16 }),
  matt: ({ c = '#ffffff' }) => S({ color: c, roughness: 0.75 }),
  rubber: ({ c = '#3a4250' }) => S({ color: c, roughness: 0.88 }),
  steel: ({ c = COL.steel }) => S({ color: c, roughness: 0.42, metalness: 0.75 }),
  brass: ({ c = COL.brass }) => S({ color: c, roughness: 0.28, metalness: 1 }),
  glaze: ({ c = '#e9ddc8' }) => P({ color: c, roughness: 0.22, clearcoat: 1, clearcoatRoughness: 0.1 }),
  skin: ({ c = '#e8b892' }) => P({ color: c, roughness: 0.58, sheen: 0.35, sheenRoughness: 0.45, sheenColor: new THREE.Color('#ffb49a') }),
  hair: ({ c = '#d3d6dc' }) => P({ color: c, map: sized(pic('hair'), 0.12, 0.12), bumpMap: sized(pic('hair', true), 0.12, 0.12), bumpScale: 2, roughness: 0.42, sheen: 0.5, sheenColor: new THREE.Color('#ffffff') }),
  eye: ({ c = '#ffffff' }) => P({ color: c, roughness: 0.12, clearcoat: 1, clearcoatRoughness: 0.04 }),
  glow: ({ c = '#ffffff', k = 2 }) => new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(k), toneMapped: false }),
  flat: ({ c = '#ffffff', op = 1 }) => new THREE.MeshBasicMaterial({ color: c, transparent: op < 1, opacity: op, depthWrite: op >= 1 }),
};
const made = new Map(); export const mat = (name, o = {}) => { const k = name + JSON.stringify(o); if (!made.has(k)) made.set(k, MAKE[name](o)); return made.get(k); };
export const own = (name, o = {}) => MAKE[name](o);   // one that nothing else shares, for a thing whose colour or light changes

// ---- the shapes ------------------------------------------------------------------------------------------------------------------------------
const BOX = new Map();
export function rbox(w, h, d, r = 0.02, k = 4) { r = Math.min(r, w / 2, h / 2, d / 2); const key = [w, h, d, r, k].join(); if (BOX.has(key)) return BOX.get(key); const n = 2 * k + 1, g = new THREE.BoxGeometry(1, 1, 1, n, n, n), p = g.attributes.position, N = g.attributes.normal, U = g.attributes.uv, H = [w / 2, h / 2, d / 2], q = [0, 0, 0], e = [0, 0, 0];
  const place = (v, half) => { const i = Math.round((v + 0.5) * n), a = i <= k, t = (a ? i : n - i) / k, s = -half + r * (1 - Math.cos(t * Math.PI / 2)) * 1; return a ? s : -s; };
  for (let i = 0; i < p.count; i++) { const face = Math.floor(i / ((n + 1) * (n + 1))), raw = [p.getX(i), p.getY(i), p.getZ(i)]; let L = 0; for (let a = 0; a < 3; a++) { q[a] = place(raw[a], H[a]); const c = Math.max(-(H[a] - r), Math.min(H[a] - r, q[a])); e[a] = q[a] - c; L += e[a] * e[a]; }
    const nx = [N.getX(i), N.getY(i), N.getZ(i)]; L = Math.sqrt(L); const o = L > 1e-7 ? e.map((v) => v / L) : nx; const out = q.map((v, a) => Math.max(-(H[a] - r), Math.min(H[a] - r, v)) + o[a] * r); p.setXYZ(i, ...out); N.setXYZ(i, ...o); U.setXY(i, face < 2 ? out[2] : out[0], face === 2 || face === 3 ? out[2] : out[1]); }
  BOX.set(key, g); return g; }
export function part(parent, geo, m, at = [0, 0, 0], o = {}) { const q = new THREE.Mesh(geo, m); q.position.set(...at); if (o.rot) q.rotation.set(...o.rot); if (o.scale) { if (Array.isArray(o.scale)) q.scale.set(...o.scale); else q.scale.setScalar(o.scale); } q.castShadow = o.shadow !== false; q.receiveShadow = true; if (o.order) q.renderOrder = o.order; parent.add(q); return q; }
export const group = (parent, at = [0, 0, 0], rot) => { const g = new THREE.Group(); g.position.set(...at); if (rot) g.rotation.set(...rot); parent.add(g); return g; };
const G = {}; const once = (k, f) => G[k] || (G[k] = f());
export const ball = (r = 1, n = 32) => once(`b${r},${n}`, () => new THREE.SphereGeometry(r, n, Math.round(n * 0.7)));
export const rod = (r1, r2, h, n = 32, open = false) => once(`r${r1},${r2},${h},${n},${open}`, () => new THREE.CylinderGeometry(r1, r2, h, n, 1, open));
export const ring = (R, r, n = 48, arc = Math.PI * 2) => once(`t${R},${r},${n},${arc}`, () => new THREE.TorusGeometry(R, r, 12, n, arc));
export const pill = (r, len) => once(`c${r},${len}`, () => new THREE.CapsuleGeometry(r, len, 8, 20));
const UP = new THREE.Vector3(0, 1, 0);
export function limb(parent, a, b, r1, r2, m) { const L = a.distanceTo(b), g = new THREE.Group(); parent.add(g); part(g, new THREE.CylinderGeometry(r2, r1, 1, 28, 1, true), m).position.y = 0; const A = part(parent, ball(1, 24), m, [0, 0, 0], { scale: r1 }), B = part(parent, ball(1, 24), m, [0, 0, 0], { scale: r2 });
  const o = { root: g, A, B, L, set(p, q) { const d = q.clone().sub(p), l = d.length() || 1e-4; g.position.copy(p).addScaledVector(d, 0.5); g.quaternion.setFromUnitVectors(UP, d.multiplyScalar(1 / l)); g.scale.set(1, l, 1); A.position.copy(p); B.position.copy(q); return o; } }; return o.set(a, b); }
export const curve = (pts, tension = 0.5) => new THREE.CatmullRomCurve3(pts, false, 'catmullrom', tension);
export const tube = (pts, r = 0.01, n = 60, k = 10) => new THREE.TubeGeometry(pts.getPoint ? pts : curve(pts), n, r, k, false);
