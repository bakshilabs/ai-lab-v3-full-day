// The materials of the Invention Yard (DIRECTION.md section 4, "The look"): warm red brick in courses, riveted copper that catches the light,
// ribbed painted steel, striped canvas, chalkboards, weathered wood and glass. No large surface is one flat colour.
// The textures are drawn once on small canvases in the browser; nothing is loaded from a file.
//   M(hex, o)        a lit material in one colour, kept and shared (o.op: see-through; o.shine: a little gloss; o.em: glows in its own colour by that much)
//   G(hex, k)        a material that glows: its colour times k (above 1 it feeds the kit's glow)
//   T.brick() and the others  shared textures; mat.brick(rx, ry) gives a brick material with the pattern repeated rx by ry times
//   box(g, x, y, z, w, h, d, mat)   one block whose bottom middle is at (x, y, z); cyl(...) a cylinder; both cast and take shadows
//   setChild(hex)    the child's colour, which every part, door and frame in the child's colour reads
import { THREE } from '../../level-kit/stage.js';

export const COL = {
  teal: '#1f8f8a', tealDeep: '#126d6b', copper: '#c0703f', copperDark: '#8e4a26', coral: '#ef6a55', navy: '#26355e', plum: '#7a3f6e', cream: '#f2e6cc',
  brick: '#b4543a', brickDark: '#8b3d2b', iron: '#3a3f4a', ironLight: '#5a616e', wood: '#a6744a', woodDark: '#6e4a2e', paving: '#c9bca6', grass: '#6faa52',
  hedge: '#3f7a3e', glass: '#cfeff0', chalk: '#2f3b36', leaf: '#4f9a48', ink: '#1d2233', white: '#fbf8f0',
  // the paints of the child's shed (opening brief): there is no yellow among them
  paints: { teal: '#1f9e96', coral: '#ef6a55', navy: '#2c3f78', plum: '#86427a', green: '#4c9e3e' },
};
// the button yellow: only for things the child can click (DIRECTION.md section 4, "Yellow")
export const PRESS_YELLOW = '#ffd23f';

const mats = new Map();
export function M(hex, o = {}) { const key = hex + JSON.stringify(o); if (mats.has(key)) return mats.get(key);
  const m = o.shine ? new THREE.MeshPhongMaterial({ color: hex, shininess: o.shine, specular: new THREE.Color(o.spec || '#ffffff').multiplyScalar(o.specK ?? 0.35) }) : new THREE.MeshLambertMaterial({ color: hex });
  if (o.op) { m.transparent = true; m.opacity = o.op; m.depthWrite = !!o.depth; }
  if (o.em) m.emissive = new THREE.Color(hex).multiplyScalar(o.em);
  if (o.side) m.side = o.side; if (o.map) m.map = o.map; mats.set(key, m); return m; }
export const G = (hex, k = 1, o = {}) => { const key = 'G' + hex + k + JSON.stringify(o); if (mats.has(key)) return mats.get(key); const m = new THREE.MeshBasicMaterial({ color: new THREE.Color(hex).multiplyScalar(k), toneMapped: true, fog: o.fog !== false });
  if (o.op) { m.transparent = true; m.opacity = o.op; m.depthWrite = false; } if (o.add) m.blending = THREE.AdditiveBlending; mats.set(key, m); return m; };

// ---- the child's colour: one material object for each kind, recoloured in place when the child chooses ------------------------------------
export const CHILD = { hex: COL.paints.teal, mats: [] };
export const childMat = (k = 1, o = {}) => { const m = new THREE.MeshPhongMaterial({ color: new THREE.Color(CHILD.hex).multiplyScalar(k), shininess: o.shine ?? 30, specular: new THREE.Color('#ffffff').multiplyScalar(0.25) }); m.userData.k = k; CHILD.mats.push(m); return m; };
export function setChild(hex) { CHILD.hex = hex; for (const m of CHILD.mats) m.color.set(hex).multiplyScalar(m.userData.k); }

// ---- textures --------------------------------------------------------------------------------------------------------------------------
const rnd = (() => { let s = 7; return () => { s = (s * 16807) % 2147483647; return s / 2147483647; }; })();
function canvasTex(w, h, draw, o = {}) { const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'); draw(x, w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; if (o.nearest) { t.magFilter = THREE.NearestFilter; } return t; }
const shade = (hex, k) => { const c = new THREE.Color(hex); c.multiplyScalar(k); return '#' + c.getHexString(); };
const texCache = new Map(); const cached = (k, f) => { if (!texCache.has(k)) texCache.set(k, f()); return texCache.get(k); };
export const T = {
  // warm red brick in running bond: 8 courses and 4 bricks across one picture; one repeat covers about 2 by 1 units
  brick: (base = COL.brick) => cached('brick' + base, () => canvasTex(256, 128, (x, w, h) => { x.fillStyle = '#d8c3a5'; x.fillRect(0, 0, w, h); const ch = h / 8, cw = w / 4;
    for (let r = 0; r < 8; r++) for (let c = -1; c < 5; c++) { const off = r % 2 ? cw / 2 : 0, k = 0.82 + rnd() * 0.3; x.fillStyle = shade(base, k); x.fillRect(c * cw + off + 2, r * ch + 2, cw - 4, ch - 4);
      x.fillStyle = 'rgba(0,0,0,0.08)'; x.fillRect(c * cw + off + 2, r * ch + ch - 5, cw - 4, 3); x.fillStyle = 'rgba(255,230,200,0.10)'; x.fillRect(c * cw + off + 2, r * ch + 2, cw - 4, 2); } })),
  // ribbed steel: vertical ribs of light and shade
  ribs: (base) => cached('ribs' + base, () => canvasTex(128, 32, (x, w, h) => { for (let i = 0; i < w; i++) { const p = (i % 16) / 16, k = 0.78 + 0.32 * Math.sin(p * Math.PI * 2) ** 2 * (p < 0.5 ? 1.15 : 0.7); x.fillStyle = shade(base, k); x.fillRect(i, 0, 1, h); }
    x.fillStyle = 'rgba(60,40,30,0.12)'; for (let k = 0; k < 6; k++) x.fillRect(rnd() * w, rnd() * h, 2 + rnd() * 6, 1 + rnd() * 3); })),
  // striped canvas: two colours in bands, with a soft weave
  stripes: (a, b, n = 8) => cached('stripes' + a + b + n, () => canvasTex(256, 64, (x, w, h) => { for (let i = 0; i < n; i++) { x.fillStyle = i % 2 ? b : a; x.fillRect(i * w / n, 0, w / n + 1, h); }
    x.globalAlpha = 0.07; for (let y = 0; y < h; y += 2) { x.fillStyle = y % 4 ? '#000' : '#fff'; x.fillRect(0, y, w, 1); } x.globalAlpha = 1; })),
  // wooden boards, weathered
  planks: (base = COL.wood) => cached('planks' + base, () => canvasTex(256, 256, (x, w, h) => { const n = 6; for (let i = 0; i < n; i++) { x.fillStyle = shade(base, 0.85 + rnd() * 0.25); x.fillRect(0, i * h / n, w, h / n);
      for (let k = 0; k < 14; k++) { x.fillStyle = `rgba(60,35,20,${0.05 + rnd() * 0.08})`; x.fillRect(rnd() * w, i * h / n + rnd() * h / n, 20 + rnd() * 80, 1.5); }
      x.fillStyle = 'rgba(40,24,12,0.45)'; x.fillRect(0, i * h / n, w, 2); x.fillRect((rnd() * w) | 0, i * h / n, 2, h / n); } })),
  // paving slabs in warm stone
  paving: (base = COL.paving) => cached('paving' + base, () => canvasTex(256, 256, (x, w, h) => { const n = 4; for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) { const off = r % 2 ? w / n / 2 : 0;
      for (const dx of [0, -w]) { x.fillStyle = shade(base, 0.86 + rnd() * 0.2); x.fillRect(c * w / n + off + dx + 2, r * h / n + 2, w / n - 4, h / n - 4); } }
    for (let k = 0; k < 300; k++) { x.fillStyle = `rgba(80,70,60,${rnd() * 0.1})`; x.fillRect(rnd() * w, rnd() * h, 2, 2); } })),
  // packed earth and gravel for the parts yard and the edges
  gravel: () => cached('gravel', () => canvasTex(128, 128, (x, w, h) => { x.fillStyle = '#b8a58a'; x.fillRect(0, 0, w, h); for (let k = 0; k < 900; k++) { x.fillStyle = shade('#a8957a', 0.7 + rnd() * 0.6); x.fillRect(rnd() * w, rnd() * h, 1 + rnd() * 3, 1 + rnd() * 3); } })),
  grass: () => cached('grass', () => canvasTex(128, 128, (x, w, h) => { x.fillStyle = COL.grass; x.fillRect(0, 0, w, h); for (let k = 0; k < 1400; k++) { x.fillStyle = shade(COL.grass, 0.78 + rnd() * 0.45); x.fillRect(rnd() * w, rnd() * h, 1, 2 + rnd() * 3); } })),
  // a chalkboard: dark green with old chalk smudges
  chalk: () => cached('chalk', () => canvasTex(256, 256, (x, w, h) => { x.fillStyle = COL.chalk; x.fillRect(0, 0, w, h); for (let k = 0; k < 40; k++) { x.fillStyle = `rgba(230,240,230,${rnd() * 0.06})`; x.beginPath(); x.ellipse(rnd() * w, rnd() * h, 10 + rnd() * 50, 4 + rnd() * 14, rnd() * 3, 0, 7); x.fill(); } })),
  // wicker for the basket
  wicker: () => cached('wicker', () => canvasTex(64, 64, (x, w, h) => { x.fillStyle = '#9a6a34'; x.fillRect(0, 0, w, h); for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) { x.fillStyle = (r + c) % 2 ? '#d29a52' : '#b98040'; x.fillRect(c * 8 + 1, r * 8 + 1, 6, 6); } })),
  // the hedge: clipped leaves
  leaves: () => cached('leaves', () => canvasTex(128, 128, (x, w, h) => { x.fillStyle = COL.hedge; x.fillRect(0, 0, w, h); for (let k = 0; k < 500; k++) { x.fillStyle = shade(COL.hedge, 0.7 + rnd() * 0.7); x.beginPath(); x.arc(rnd() * w, rnd() * h, 2 + rnd() * 4, 0, 7); x.fill(); } })),
  // riveted copper plate
  copper: () => cached('copper', () => canvasTex(128, 128, (x, w, h) => { const g = x.createLinearGradient(0, 0, w, h); g.addColorStop(0, '#d9884e'); g.addColorStop(0.5, '#b8643a'); g.addColorStop(1, '#cf7a45'); x.fillStyle = g; x.fillRect(0, 0, w, h);
    x.fillStyle = 'rgba(70,30,10,0.35)'; x.fillRect(0, 0, w, 3); x.fillRect(0, 0, 3, h); for (let i = 8; i < w; i += 16) for (const y of [8, h - 8]) { x.fillStyle = '#e8a070'; x.beginPath(); x.arc(i, y, 2.5, 0, 7); x.fill(); x.fillStyle = 'rgba(60,25,8,0.5)'; x.beginPath(); x.arc(i + 0.8, y + 0.8, 2.5, 0, 7); x.fill(); } })),
  // the iron of the tank, with rivets in rows and a little rust
  iron: () => cached('iron', () => canvasTex(128, 128, (x, w, h) => { x.fillStyle = '#4a515e'; x.fillRect(0, 0, w, h); for (let k = 0; k < 60; k++) { x.fillStyle = `rgba(150,80,40,${rnd() * 0.25})`; x.fillRect(rnd() * w, rnd() * h, 3 + rnd() * 10, 2 + rnd() * 18); }
    for (const y of [4, 64]) { x.fillStyle = 'rgba(0,0,0,0.3)'; x.fillRect(0, y, w, 3); for (let i = 6; i < w; i += 12) { x.fillStyle = '#6a7280'; x.beginPath(); x.arc(i, y + 8, 2, 0, 7); x.fill(); } } })),
};
// a texture-mapped material, repeated rx by ry times
export const TM = (tex, rx = 1, ry = 1, o = {}) => { const t = tex.clone(); t.needsUpdate = true; t.repeat.set(rx, ry); const m = o.phong ? new THREE.MeshPhongMaterial({ map: t, shininess: o.phong, specular: new THREE.Color('#ffffff').multiplyScalar(o.specK ?? 0.2) }) : new THREE.MeshLambertMaterial({ map: t });
  if (o.color) m.color.set(o.color); if (o.side) m.side = o.side; if (o.em) { m.emissive = new THREE.Color(o.emColor || '#ffffff').multiplyScalar(o.em); m.emissiveMap = t; } return m; };

// ---- blocks ----------------------------------------------------------------------------------------------------------------------------
const boxGeo = new Map(); const BG = (w, h, d) => { const k = `${w}|${h}|${d}`; if (!boxGeo.has(k)) boxGeo.set(k, new THREE.BoxGeometry(w, h, d)); return boxGeo.get(k); };
export function box(g, x, y, z, w, h, d, mat, o = {}) { const m = new THREE.Mesh(BG(w, h, d), typeof mat === 'string' ? M(mat) : mat); m.position.set(x, y + h / 2, z); m.castShadow = o.shadow !== false; m.receiveShadow = true; if (o.ry) m.rotation.y = o.ry; if (o.rx) m.rotation.x = o.rx; if (o.rz) m.rotation.z = o.rz; g.add(m); return m; }
export function cyl(g, x, y, z, r1, r2, h, mat, o = {}) { const m = new THREE.Mesh(new THREE.CylinderGeometry(r1, r2, h, o.seg || 20, 1, !!o.open), typeof mat === 'string' ? M(mat) : mat); m.position.set(x, y + h / 2, z); m.castShadow = o.shadow !== false; m.receiveShadow = true; if (o.rx) m.rotation.x = o.rx; if (o.rz) m.rotation.z = o.rz; if (o.ry) m.rotation.y = o.ry; g.add(m); return m; }
export function ball(g, x, y, z, r, mat, o = {}) { const m = new THREE.Mesh(new THREE.SphereGeometry(r, o.seg || 20, o.seg2 || 14), typeof mat === 'string' ? M(mat) : mat); m.position.set(x, y, z); m.castShadow = o.shadow !== false; m.receiveShadow = true; if (o.scale) m.scale.set(...o.scale); g.add(m); return m; }
// a box whose texture repeats by its size in units: one repeat every `u` units across and `v` units up
export function tbox(g, x, y, z, w, h, d, tex, u = 2, v = 1, o = {}) { const geo = new THREE.BoxGeometry(w, h, d), uv = geo.attributes.uv; for (let i = 0; i < uv.count; i++) { const f = Math.floor(i / 4), sw = f < 2 ? d : w, sh = f === 2 || f === 3 ? d : h; uv.setXY(i, uv.getX(i) * sw / u, uv.getY(i) * sh / v); }
  const mat = o.mat || (o.phong ? new THREE.MeshPhongMaterial({ map: tex, shininess: o.phong, specular: new THREE.Color('#ffffff').multiplyScalar(0.18) }) : new THREE.MeshLambertMaterial({ map: tex })); if (o.color) mat.color.set(o.color);
  const m = new THREE.Mesh(geo, mat); m.position.set(x, y + h / 2, z); m.castShadow = o.shadow !== false; m.receiveShadow = true; if (o.ry) m.rotation.y = o.ry; g.add(m); return m; }
export const group = (parent, x = 0, y = 0, z = 0, ry = 0) => { const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = ry; parent.add(g); return g; };

// ---- words and pictures drawn on things (signs, the clock) ----------------------------------------------------------------------------
// a flat picture drawn by draw(ctx, w, h), on a plane of width w and height h units; o.glow makes it shine by itself
export function painted(g, pw, ph, draw, o = {}) { const res = o.res || 128, c = document.createElement('canvas'); c.width = Math.round(pw * res); c.height = Math.round(ph * res); const x = c.getContext('2d'); draw(x, c.width, c.height);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; const mat = o.glow ? new THREE.MeshBasicMaterial({ map: t, transparent: !!o.alpha, color: new THREE.Color('#ffffff').multiplyScalar(o.glow) }) : new THREE.MeshLambertMaterial({ map: t, transparent: !!o.alpha });
  if (o.alpha) mat.alphaTest = 0.05; if (o.double) mat.side = THREE.DoubleSide; const m = new THREE.Mesh(new THREE.PlaneGeometry(pw, ph), mat); m.userData.canvas = c; m.userData.redraw = (f) => { f(x, c.width, c.height); t.needsUpdate = true; }; g.add(m); return m; }
export const FONT = (px, weight = 800) => `${weight} ${px}px "Trebuchet MS", "Segoe UI", system-ui, sans-serif`;
