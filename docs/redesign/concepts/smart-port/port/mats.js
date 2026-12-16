// The materials and small drawn pictures of Smart Port, and the helpers that build with them. The helpers are those of Robot Farm
// (robot-farm/farm/mats.js), copied here; the port adds its own pictures: pale paving with darker joints, the ribbed sides of a box,
// concrete, wet stone with weed, rope and iron (DIRECTION.md section 4, "The look"). Every material is a physically lit one (it takes the
// light of the sky from the scene's environment as well as the sun), and every picture is drawn here in the browser.
//
//   mat(colour, o)       a material, made once. o: rough (0 to 1), metal, tex (a picture below, tinted by the colour), bump (how deep the picture's
//                        relief is), op (see-through), glow (a colour it gives off), glowK, side, flat (unlit), clear (enamel with a clear coat)
//   box(p, x, y, z, w, h, d, m, o)   a box whose bottom middle is at x, y, z. Its picture keeps the same size on every face (o.tile, units per
//                        repeat). o: rx, ry, rz (turns), cast, recv (shadows), name
//   cyl(p, x, y, z, r, h, m, o)      an upright cylinder from y to y + h (o.r2 top radius, o.seg sides, o.rx, o.rz)
//   ball(p, x, y, z, r, m, o)        a sphere around x, y, z (o.sx, o.sy, o.sz squash it)
//   group(p, x, y, z, ry)            an empty group
//   merge(root)          merges every plain mesh under root that shares a material into one, so that the farm draws in few calls; a mesh or
//                        group with userData.keep is left alone
//   canvasTex(w, h, draw)            a picture drawn by draw(ctx, w, h)
//   label(text, o)                   a picture of painted words, for signs on the farm
import { THREE } from '../../level-kit/blocks.js';
export { THREE };
export const hash = (a, b = 0) => { const s = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return s - Math.floor(s); };
export const rnd = (seed) => { let s = seed * 9301 + 49297; return () => { s = (s * 9301 + 49297) % 233280; return s / 233280; }; };

// ---- pictures ---------------------------------------------------------------------------------------------------------------------------
export function canvasTex(w, h, draw, o = {}) { const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'); draw(x, w, h);
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = o.clamp ? THREE.ClampToEdgeWrapping : THREE.RepeatWrapping; if (!o.data) t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.userData.canvas = c; return t; }
const grey = (v) => `rgb(${v},${v},${v})`;
// Each picture is drawn in greys around a light middle, so that the material's colour tints it. The same picture gives the relief.
const PICS = {
  // upright boards with grain, knots and dark gaps between them (the barn, the shed, the crates)
  boards: (x, w, h, r) => { const n = 4, bw = w / n; for (let i = 0; i < n; i++) { const base = 205 + r() * 40; x.fillStyle = grey(base); x.fillRect(i * bw, 0, bw, h);
      for (let k = 0; k < 26; k++) { x.strokeStyle = grey(base - 25 - r() * 30); x.lineWidth = 1 + r() * 1.5; x.beginPath(); const gx = i * bw + 4 + r() * (bw - 8); x.moveTo(gx, 0); for (let y = 0; y <= h; y += 16) x.lineTo(gx + Math.sin(y * 0.03 + k) * 3 * r(), y); x.stroke(); }
      if (r() < 0.6) { const ky = r() * h, kx = i * bw + bw * (0.3 + r() * 0.4); x.fillStyle = grey(base - 70); x.beginPath(); x.ellipse(kx, ky, 4 + r() * 3, 7 + r() * 4, 0, 0, 7); x.fill(); }
      x.fillStyle = grey(70); x.fillRect(i * bw, 0, 3, h); x.fillStyle = grey(255); x.fillRect(i * bw + 3, 0, 2, h); } },
  // planks that run across (floors, tables, benches, the beds' frames)
  planks: (x, w, h, r) => { const n = 4, bh = h / n; for (let i = 0; i < n; i++) { const base = 205 + r() * 40; x.fillStyle = grey(base); x.fillRect(0, i * bh, w, bh);
      for (let k = 0; k < 22; k++) { x.strokeStyle = grey(base - 20 - r() * 35); x.lineWidth = 1 + r(); x.beginPath(); const gy = i * bh + 3 + r() * (bh - 6); x.moveTo(0, gy); for (let X = 0; X <= w; X += 16) x.lineTo(X, gy + Math.sin(X * 0.02 + k) * 2.5 * r()); x.stroke(); }
      x.fillStyle = grey(80); x.fillRect(0, i * bh, w, 3); const cut = r() * w; x.fillRect(cut, i * bh, 3, bh); } },
  // round cobbles set in dark joints
  cobble: (x, w, h, r) => { x.fillStyle = grey(70); x.fillRect(0, 0, w, h); for (let j = 0; j < 9; j++) for (let i = 0; i < 9; i++) { const cx = (i + (j % 2) * 0.5) * w / 8 + (r() - 0.5) * 8, cy = j * h / 8 + (r() - 0.5) * 8, rr = w / 18 + r() * 5, v = 150 + r() * 90;
      const g = x.createRadialGradient(cx - rr * 0.3, cy - rr * 0.4, 1, cx, cy, rr); g.addColorStop(0, grey(Math.min(255, v + 45))); g.addColorStop(1, grey(v - 40)); x.fillStyle = g; x.beginPath(); x.ellipse(cx, cy, rr, rr * (0.8 + r() * 0.3), r() * 3, 0, 7); x.fill(); } },
  // slate roof: rows of overlapping slates
  slate: (x, w, h, r) => { const rows = 8, sw = w / 6; for (let j = 0; j < rows; j++) for (let i = -1; i < 7; i++) { const v = 150 + r() * 70; x.fillStyle = grey(v); const sx = i * sw + (j % 2) * sw / 2; x.fillRect(sx + 1, j * h / rows, sw - 2, h / rows); x.fillStyle = grey(v - 70); x.fillRect(sx, (j + 1) * h / rows - 4, sw, 4); } },
  // dark crumbly soil with furrows that run along the picture
  soil: (x, w, h, r) => { for (let y = 0; y < h; y++) { const f = 0.5 + 0.5 * Math.cos(y / h * Math.PI * 2 * 4); x.fillStyle = grey(110 + f * 110); x.fillRect(0, y, w, 1); }
      for (let k = 0; k < 2600; k++) { const v = r(); x.fillStyle = grey(v < 0.5 ? 60 + r() * 50 : 200 + r() * 55); const s = 1 + r() * 3; x.fillRect(r() * w, r() * h, s, s); } },
  // plain earth and crumbs, with no furrows (paths, the beds' tops)
  earth: (x, w, h, r) => { x.fillStyle = grey(190); x.fillRect(0, 0, w, h); for (let k = 0; k < 3000; k++) { const v = r(); x.fillStyle = grey(v < 0.5 ? 110 + r() * 60 : 215 + r() * 40); const s = 1 + r() * 3; x.fillRect(r() * w, r() * h, s, s); } },
  // grass: soft blades in many tones
  grass: (x, w, h, r) => { x.fillStyle = grey(200); x.fillRect(0, 0, w, h); for (let k = 0; k < 3500; k++) { const gx = r() * w, gy = r() * h, l = 3 + r() * 8; x.strokeStyle = grey(150 + r() * 105); x.lineWidth = 1.2; x.beginPath(); x.moveTo(gx, gy); x.lineTo(gx + (r() - 0.5) * 3, gy - l); x.stroke(); } },
  // bark: long ridges
  bark: (x, w, h, r) => { x.fillStyle = grey(190); x.fillRect(0, 0, w, h); for (let k = 0; k < 60; k++) { x.strokeStyle = grey(90 + r() * 90); x.lineWidth = 2 + r() * 5; x.beginPath(); let bx = r() * w; x.moveTo(bx, 0); for (let y = 0; y <= h; y += 12) { bx += (r() - 0.5) * 6; x.lineTo(bx, y); } x.stroke(); } },
  // straw and hay: fine crossing strands
  straw: (x, w, h, r) => { x.fillStyle = grey(200); x.fillRect(0, 0, w, h); for (let k = 0; k < 1800; k++) { const sx = r() * w, sy = r() * h, a = (r() - 0.5) * 0.9, l = 8 + r() * 22; x.strokeStyle = grey(140 + r() * 115); x.lineWidth = 1 + r(); x.beginPath(); x.moveTo(sx, sy); x.lineTo(sx + Math.cos(a) * l, sy + Math.sin(a) * l); x.stroke(); } },
  // dry stone wall
  stone: (x, w, h, r) => { x.fillStyle = grey(70); x.fillRect(0, 0, w, h); let y = 0; while (y < h) { const rh = 14 + r() * 14; let X = -r() * 20; while (X < w) { const sw = 22 + r() * 34, v = 150 + r() * 90; x.fillStyle = grey(v); x.beginPath(); x.roundRect(X + 2, y + 2, sw - 3, rh - 3, 5); x.fill(); X += sw; } y += rh; } },
  // plaster with a faint wash
  plaster: (x, w, h, r) => { x.fillStyle = grey(225); x.fillRect(0, 0, w, h); for (let k = 0; k < 90; k++) { x.fillStyle = `rgba(${r() < 0.5 ? '255,255,255' : '160,160,160'},0.08)`; x.beginPath(); x.ellipse(r() * w, r() * h, 10 + r() * 40, 6 + r() * 20, r() * 3, 0, 7); x.fill(); } },
  // leaves of a tree or hedge: overlapping round leaves
  leaves: (x, w, h, r) => { x.fillStyle = grey(140); x.fillRect(0, 0, w, h); for (let k = 0; k < 700; k++) { const lx = r() * w, ly = r() * h, s = 4 + r() * 7, v = 120 + r() * 135; x.fillStyle = grey(v); x.beginPath(); x.ellipse(lx, ly, s, s * 0.6, r() * 3, 0, 7); x.fill(); } },
  // gravel
  gravel: (x, w, h, r) => { x.fillStyle = grey(170); x.fillRect(0, 0, w, h); for (let k = 0; k < 2200; k++) { x.fillStyle = grey(100 + r() * 155); x.beginPath(); x.ellipse(r() * w, r() * h, 1 + r() * 3, 1 + r() * 2, r() * 3, 0, 7); x.fill(); } },
  // rough metal sheet (the shed's roof, the truck's bed)
  sheet: (x, w, h, r) => { for (let i = 0; i < 16; i++) { x.fillStyle = grey(i % 2 ? 175 : 225); x.fillRect(i * w / 16, 0, w / 16, h); } for (let k = 0; k < 300; k++) { x.fillStyle = `rgba(90,60,40,${r() * 0.12})`; x.fillRect(r() * w, r() * h, 2 + r() * 10, 1 + r() * 3); } },
  // the port's own pictures ------------------------------------------------------------------------------------------------------------
  // pale paving slabs of the quay and the square, in a bond, with darker joints and faint stains
  paving: (x, w, h, r) => { x.fillStyle = grey(120); x.fillRect(0, 0, w, h); const rows = 4, sh = h / rows; for (let j = 0; j < rows; j++) { const off = (j % 2) * w / 4; for (let i = -1; i < 3; i++) { const v = 205 + r() * 35; x.fillStyle = grey(v); x.fillRect(i * w / 2 + off + 2, j * sh + 2, w / 2 - 4, sh - 4);
      for (let k = 0; k < 40; k++) { x.fillStyle = `rgba(${r() < 0.5 ? '255,255,255' : '90,90,90'},0.07)`; x.beginPath(); x.ellipse(i * w / 2 + off + r() * w / 2, j * sh + r() * sh, 2 + r() * 9, 1 + r() * 5, r() * 3, 0, 7); x.fill(); } } } },
  // the ribbed side of a box: deep vertical corrugations, light on one face of each rib and dark on the other
  ribs: (x, w, h, r) => { const n = 8, rw = w / n; for (let i = 0; i < n; i++) { const g = x.createLinearGradient(i * rw, 0, (i + 1) * rw, 0); g.addColorStop(0, grey(150)); g.addColorStop(0.2, grey(245)); g.addColorStop(0.5, grey(230)); g.addColorStop(0.7, grey(165)); g.addColorStop(1, grey(135)); x.fillStyle = g; x.fillRect(i * rw, 0, rw, h); }
      for (let k = 0; k < 90; k++) { x.fillStyle = `rgba(110,70,50,${r() * 0.08})`; x.fillRect(r() * w, r() * h, 1 + r() * 3, 2 + r() * 12); } },
  // concrete: fine speckle, shuttering lines and a few stains
  concrete: (x, w, h, r) => { x.fillStyle = grey(205); x.fillRect(0, 0, w, h); for (let k = 0; k < 2600; k++) { x.fillStyle = grey(150 + r() * 100); x.fillRect(r() * w, r() * h, 1 + r() * 2, 1 + r() * 2); } x.fillStyle = grey(165); for (let j = 1; j < 4; j++) x.fillRect(0, j * h / 4, w, 2);
      for (let k = 0; k < 8; k++) { x.fillStyle = 'rgba(80,80,80,0.06)'; x.fillRect(r() * w, 0, 4 + r() * 18, h); } },
  // the quay wall's dressed stone blocks, wet and darker towards the foot
  wall: (x, w, h, r) => { x.fillStyle = grey(80); x.fillRect(0, 0, w, h); const rows = 4, bh = h / rows; for (let j = 0; j < rows; j++) { let X = -(j % 2) * w / 6; while (X < w) { const bw = w / 3 + (r() - 0.5) * 20, v = 175 + r() * 50; x.fillStyle = grey(v); x.fillRect(X + 3, j * bh + 3, bw - 6, bh - 6); x.fillStyle = 'rgba(255,255,255,0.12)'; x.fillRect(X + 3, j * bh + 3, bw - 6, 4); X += bw; } } },
  // weed on wet stone: dark streaks hanging downwards
  weed: (x, w, h, r) => { x.fillStyle = grey(110); x.fillRect(0, 0, w, h); for (let k = 0; k < 500; k++) { const sx = r() * w, l = 10 + r() * 50; x.strokeStyle = grey(50 + r() * 120); x.lineWidth = 2 + r() * 4; x.beginPath(); x.moveTo(sx, r() * h * 0.3); x.quadraticCurveTo(sx + (r() - 0.5) * 12, l * 0.6, sx + (r() - 0.5) * 10, l + r() * h * 0.6); x.stroke(); } },
  // rope: twisted strands running across
  rope: (x, w, h, r) => { x.fillStyle = grey(170); x.fillRect(0, 0, w, h); for (let i = -h; i < w + h; i += 12) { x.strokeStyle = grey(235); x.lineWidth = 5; x.beginPath(); x.moveTo(i, 0); x.lineTo(i + h * 0.6, h); x.stroke(); x.strokeStyle = grey(115); x.lineWidth = 2; x.beginPath(); x.moveTo(i + 6, 0); x.lineTo(i + 6 + h * 0.6, h); x.stroke(); } },
  // painted iron with a few scuffs (crane legs, bollards, rails)
  iron: (x, w, h, r) => { x.fillStyle = grey(225); x.fillRect(0, 0, w, h); for (let k = 0; k < 160; k++) { x.fillStyle = `rgba(${r() < 0.5 ? '255,255,255' : '70,60,55'},${0.05 + r() * 0.1})`; x.fillRect(r() * w, r() * h, 1 + r() * 8, 1 + r() * 2); } },
};
const TEXS = {};
export function pic(kind) { if (TEXS[kind]) return TEXS[kind]; const r = rnd(kind.length * 17 + kind.charCodeAt(0)); const t = canvasTex(256, 256, (x, w, h) => PICS[kind](x, w, h, r)); return (TEXS[kind] = t); }

// ---- materials ----------------------------------------------------------------------------------------------------------------------------
const MATS = new Map();
export function mat(hex, o = {}) {
  const key = hex + JSON.stringify(o); if (MATS.has(key)) return MATS.get(key);
  let m;
  if (o.flat) m = new THREE.MeshBasicMaterial({ color: hex, transparent: !!o.op, opacity: o.op ?? 1, depthWrite: !o.op, side: o.side || THREE.FrontSide, fog: o.fog !== false });
  else if (o.clear) m = new THREE.MeshPhysicalMaterial({ color: hex, roughness: o.rough ?? 0.32, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.12, envMapIntensity: o.env ?? 1.1 });
  else m = new THREE.MeshStandardMaterial({ color: hex, roughness: o.rough ?? 0.86, metalness: o.metal ?? 0, envMapIntensity: o.env ?? 0.9, side: o.side || THREE.FrontSide });
  if (o.tex && !o.flat) { m.map = pic(o.tex); m.bumpMap = pic(o.tex); m.bumpScale = o.bump ?? 1.4; }
  else if (o.tex) m.map = pic(o.tex);
  if (o.op && !o.flat) { m.transparent = true; m.opacity = o.op; m.depthWrite = false; }
  if (o.glow) { m.emissive = new THREE.Color(o.glow); m.emissiveIntensity = o.glowK ?? 1; }
  if (o.vc) m.vertexColors = true;
  MATS.set(key, m); return m;
}
export const allMats = () => MATS.values();

// ---- shapes -------------------------------------------------------------------------------------------------------------------------------
export function group(p, x = 0, y = 0, z = 0, ry = 0) { const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = ry; if (p) p.add(g); return g; }
function finish(m, p, o) { if (o.rx) m.rotation.x = o.rx; if (o.ry) m.rotation.y = o.ry; if (o.rz) m.rotation.z = o.rz; m.castShadow = o.cast !== false; m.receiveShadow = o.recv !== false; if (o.name) m.name = o.name; if (o.keep) m.userData.keep = true; p.add(m); return m; }
export function box(p, x, y, z, w, h, d, m, o = {}) {
  const g = new THREE.BoxGeometry(w, h, d), tile = o.tile || 1, uv = g.attributes.uv;
  // faces: +x, -x (d by h), +y, -y (w by d), +z, -z (w by h); the picture is laid at "tile" units per repeat on every face
  for (let i = 0; i < uv.count; i++) { const f = Math.floor(i / 4), U = f < 2 ? d : w, V = f === 2 || f === 3 ? d : h; uv.setXY(i, uv.getX(i) * U / tile, uv.getY(i) * V / tile); }
  if (o.turnTex) { for (let i = 0; i < uv.count; i++) { const a = uv.getX(i); uv.setXY(i, uv.getY(i), a); } }
  const mesh = new THREE.Mesh(g, m); mesh.position.set(x, y + h / 2, z); return finish(mesh, p, o); }
export function cyl(p, x, y, z, r, h, m, o = {}) { const g = new THREE.CylinderGeometry(o.r2 ?? r, r, h, o.seg || 14, 1, !!o.open); const mesh = new THREE.Mesh(g, m); mesh.position.set(x, y + h / 2, z); return finish(mesh, p, o); }
export function ball(p, x, y, z, r, m, o = {}) { const g = new THREE.SphereGeometry(r, o.seg || 16, o.seg2 || 12); const mesh = new THREE.Mesh(g, m); mesh.position.set(x, y, z); mesh.scale.set(o.sx || 1, o.sy || 1, o.sz || 1); return finish(mesh, p, o); }
// a box with rounded edges, for the robots' enamel bodies and other smooth things (w, h, d; r is the radius of the edges)
export function rbox(p, x, y, z, w, h, d, r, m, o = {}) { const s = new THREE.Shape(), a = w / 2 - r, b = h / 2 - r; s.moveTo(-a, -h / 2); s.lineTo(a, -h / 2); s.quadraticCurveTo(w / 2, -h / 2, w / 2, -b); s.lineTo(w / 2, b); s.quadraticCurveTo(w / 2, h / 2, a, h / 2); s.lineTo(-a, h / 2); s.quadraticCurveTo(-w / 2, h / 2, -w / 2, b); s.lineTo(-w / 2, -b); s.quadraticCurveTo(-w / 2, -h / 2, -a, -h / 2);
  const g = new THREE.ExtrudeGeometry(s, { depth: Math.max(0.001, d - 2 * r), bevelEnabled: true, bevelThickness: r, bevelSize: r * 0.98, bevelSegments: 4, curveSegments: 6 }); g.translate(0, 0, -(d - 2 * r) / 2); g.computeVertexNormals();
  const mesh = new THREE.Mesh(g, m); mesh.position.set(x, y + h / 2, z); return finish(mesh, p, o); }

// ---- painted words, for signs --------------------------------------------------------------------------------------------------------
export function label(text, o = {}) { const lines = String(text).split('\n'), fs = o.size || 64, pad = o.pad ?? 18, font = `${o.weight || 800} ${fs}px ${o.font || 'Bricolage Grotesque, Georgia, serif'}`;
  const mc = document.createElement('canvas').getContext('2d'); mc.font = font; const w = Math.ceil(Math.max(...lines.map((l) => mc.measureText(l).width)) + pad * 2), h = Math.ceil(lines.length * fs * 1.15 + pad * 1.6);
  return canvasTex(w, h, (x) => { if (o.bg) { x.fillStyle = o.bg; x.fillRect(0, 0, w, h); } x.font = font; x.fillStyle = o.ink || '#2a1d14'; x.textAlign = 'center'; x.textBaseline = 'middle'; lines.forEach((l, i) => x.fillText(l, w / 2, pad * 0.8 + fs * 1.15 * (i + 0.5))); }, { clamp: true }); }
// a flat painted sign facing +z, width w (its height follows the words)
export function sign(p, text, x, y, z, w, o = {}) { const t = label(text, o), c = t.userData.canvas, h = w * c.height / c.width; const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map: t, roughness: 0.9, transparent: !o.bg, envMapIntensity: 0.7 })); m.position.set(x, y, z); if (o.ry) m.rotation.y = o.ry; if (o.rx) m.rotation.x = o.rx; p.add(m); m.userData.h = h; return m; }

// ---- merging ------------------------------------------------------------------------------------------------------------------------------
const tmp = new THREE.Matrix4();
export function merge(root, { name = 'merged' } = {}) {
  root.updateMatrixWorld(true); const inv = new THREE.Matrix4().copy(root.matrixWorld).invert(), buckets = new Map(), gone = [];
  root.traverse((m) => { if (!m.isMesh || m.isInstancedMesh || m.isSkinnedMesh || Array.isArray(m.material) || !m.visible) return; let k = m; while (k && k !== root) { if (k.userData.keep) return; k = k.parent; }
    const key = m.material.uuid + (m.castShadow ? 's' : '') + (m.receiveShadow ? 'r' : ''); if (!buckets.has(key)) buckets.set(key, { mat: m.material, cast: m.castShadow, recv: m.receiveShadow, list: [] }); buckets.get(key).list.push(m); gone.push(m); });
  for (const { mat: mm, cast, recv, list } of buckets.values()) {
    const geos = list.map((m) => { tmp.multiplyMatrices(inv, m.matrixWorld); let g = m.geometry.index ? m.geometry.toNonIndexed() : m.geometry.clone(); g.applyMatrix4(tmp); for (const a of Object.keys(g.attributes)) if (!['position', 'normal', 'uv'].includes(a)) g.deleteAttribute(a); if (!g.attributes.uv) g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(g.attributes.position.count * 2), 2)); return g; });
    let n = 0; for (const g of geos) n += g.attributes.position.count; const P = new Float32Array(n * 3), N = new Float32Array(n * 3), UV = new Float32Array(n * 2); let o = 0;
    for (const g of geos) { P.set(g.attributes.position.array, o * 3); N.set(g.attributes.normal.array, o * 3); UV.set(g.attributes.uv.array, o * 2); o += g.attributes.position.count; g.dispose(); }
    const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(P, 3)); geo.setAttribute('normal', new THREE.BufferAttribute(N, 3)); geo.setAttribute('uv', new THREE.BufferAttribute(UV, 2)); geo.computeBoundingSphere();
    const mesh = new THREE.Mesh(geo, mm); mesh.castShadow = cast; mesh.receiveShadow = recv; mesh.name = name; root.add(mesh); }
  for (const m of gone) m.removeFromParent();
}
