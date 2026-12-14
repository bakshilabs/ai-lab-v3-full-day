// Small building helpers shared by the files of the house. Places are in plan units ([east, south]) unless a name says world.
import { THREE, M } from './mats.js';
import { wx, wz } from './layout.js';
export { wx, wz };

const GEO = new Map();
const unitBox = () => { if (!GEO.has('box')) GEO.set('box', new THREE.BoxGeometry(1, 1, 1)); return GEO.get('box'); };
// a box between two corners of the world: xs, ys, zs are [from, to]
export function bw(g, xs, ys, zs, mat, o = {}) { const m = new THREE.Mesh(o.geo || unitBox(), typeof mat === 'string' ? M(mat) : mat);
  m.scale.set(Math.max(0.001, Math.abs(xs[1] - xs[0])), Math.max(0.001, Math.abs(ys[1] - ys[0])), Math.max(0.001, Math.abs(zs[1] - zs[0])));
  m.position.set((xs[0] + xs[1]) / 2, (ys[0] + ys[1]) / 2, (zs[0] + zs[1]) / 2); m.castShadow = o.shadow !== false; m.receiveShadow = o.receive !== false; g.add(m); return m; }
// the same in plan units: es and ss are [from, to] east and south
export const bp = (g, es, ys, ss, mat, o) => bw(g, [wx(es[0]), wx(es[1])], ys, [wz(ss[0]), wz(ss[1])], mat, o);
// a box of a given size whose middle-bottom sits at x, y, z of its parent (local units), turned by ry
export function bl(g, x, y, z, w, h, d, mat, o = {}) { const m = new THREE.Mesh(unitBox(), typeof mat === 'string' ? M(mat) : mat); m.scale.set(w, h, d); m.position.set(x, y + h / 2, z); if (o.ry) m.rotation.y = o.ry; m.castShadow = o.shadow !== false; m.receiveShadow = true; g.add(m); return m; }
// a texture-mapped box whose small picture keeps its size whatever the box's size (U and V are the size of one repeat)
export function bt(g, xs, ys, zs, mat, U = 2, V = 2, o = {}) { const w = Math.abs(xs[1] - xs[0]), h = Math.abs(ys[1] - ys[0]), d = Math.abs(zs[1] - zs[0]); const geo = new THREE.BoxGeometry(w, h, d), uv = geo.attributes.uv;
  for (let i = 0; i < uv.count; i++) { const f = Math.floor(i / 4); uv.setXY(i, uv.getX(i) * (f < 2 ? d : w) / U, uv.getY(i) * (f === 2 || f === 3 ? d : h) / (f === 2 || f === 3 ? U : V)); }
  const m = new THREE.Mesh(geo, mat); m.position.set((xs[0] + xs[1]) / 2, (ys[0] + ys[1]) / 2, (zs[0] + zs[1]) / 2); m.castShadow = o.shadow !== false; m.receiveShadow = true; g.add(m); return m; }
export const btp = (g, es, ys, ss, mat, U, V, o) => bt(g, [wx(es[0]), wx(es[1])], ys, [wz(ss[0]), wz(ss[1])], mat, U, V, o);
export function cyl(g, x, y, z, r, h, mat, o = {}) { const m = new THREE.Mesh(new THREE.CylinderGeometry(o.r2 ?? r, r, h, o.seg || 20), typeof mat === 'string' ? M(mat) : mat); m.position.set(x, y + h / 2, z); m.castShadow = o.shadow !== false; m.receiveShadow = true; g.add(m); return m; }
export function ball(g, x, y, z, r, mat, o = {}) { const m = new THREE.Mesh(new THREE.SphereGeometry(r, o.seg || 24, Math.round((o.seg || 24) * 0.7)), typeof mat === 'string' ? M(mat) : mat); m.position.set(x, y, z); m.castShadow = o.shadow !== false; m.receiveShadow = true; g.add(m); return m; }
export function grp(parent, x = 0, y = 0, z = 0, ry = 0) { const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = ry; parent.add(g); return g; }
// a world point from a plan point
export const P = (e, s, y = 0) => new THREE.Vector3(wx(e), y, wz(s));
// a number from 0 to 1 that is always the same for the same a and b
export const rnd = (a, b = 0) => { const v = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return v - Math.floor(v); };
// a canvas texture drawn by fn(ctx, w, h)
export function canvasTex(w, h, fn) { const c = document.createElement('canvas'); c.width = w; c.height = h; fn(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; }
