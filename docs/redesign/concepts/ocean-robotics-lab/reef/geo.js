// The shapes of the reef: plain blocks with a cut edge that catches the light, stepped terraces, turned shapes, and a bag that joins hundreds of pieces into one mesh.
// It uses three.js only and no page, so that a Node script can build everything and count it (check-shapes.mjs).
import * as THREE from '../../../animation/three.module.min.js';
export { THREE };
export const rnd = (seed) => { let s = (seed * 7919 + 17) >>> 0; const f = () => ((s = (Math.imul(s, 1664525) + 1013904223) >>> 0) / 4294967296); f(); f(); return f; };
export const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), mix = (a, b, k) => a + (b - a) * k, smooth = (t) => { t = clamp(t, 0, 1); return t * t * (3 - 2 * t); };

// a matrix from a place, a turn and a size
const E = new THREE.Euler(), Q = new THREE.Quaternion(), PV = new THREE.Vector3(), SV = new THREE.Vector3();
export const at = (x, y, z, rx = 0, ry = 0, rz = 0, s = 1) => new THREE.Matrix4().compose(PV.set(x, y, z), Q.setFromEuler(E.set(rx, ry, rz, 'YXZ')), Array.isArray(s) ? SV.set(...s) : SV.set(s, s, s));
// a matrix that lays a shape made along y from the point a to the point b
const UP = new THREE.Vector3(0, 1, 0), D = new THREE.Vector3();
export const along = (a, b, w = 1) => { D.set(b[0] - a[0], b[1] - a[1], b[2] - a[2]); const l = D.length() || 0.0001; return new THREE.Matrix4().compose(PV.set((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2), Q.setFromUnitVectors(UP, D.divideScalar(l)), SV.set(w, l, w)); };

// a block whose edges are rounded by r. s is how finely; 1 is a plain cut edge. The small pictures on it repeat every U metres
export function rbox(w, h, d, r = 0.02, s = 1, U = 1) { r = Math.min(r, w / 2, h / 2, d / 2); const N = 2 * s + 1, g = new THREE.BoxGeometry(1, 1, 1, N, N, N), p = g.attributes.position, n = g.attributes.normal, uv = g.attributes.uv, H = [w / 2, h / 2, d / 2], per = (N + 1) * (N + 1), a = [0, 0, 0], e = [0, 0, 0];
  for (let i = 0; i < p.count; i++) { const q = [p.getX(i), p.getY(i), p.getZ(i)]; let l = 0; for (let k = 0; k < 3; k++) { const j = Math.round((q[k] + 0.5) * N), v = j <= s ? -H[k] + r * (j / s) : H[k] - r * ((N - j) / s), inn = clamp(v, -(H[k] - r), H[k] - r); a[k] = inn; e[k] = v - inn; l += e[k] * e[k]; } l = Math.sqrt(l) || 1;
    p.setXYZ(i, a[0] + e[0] / l * r, a[1] + e[1] / l * r, a[2] + e[2] / l * r); n.setXYZ(i, e[0] / l, e[1] / l, e[2] / l); const f = Math.floor(i / per), X = p.getX(i), Y = p.getY(i), Z = p.getZ(i); uv.setXY(i, (f < 2 ? Z : X) / U + 0.5, (f === 2 || f === 3 ? Z : Y) / U + 0.5); }
  g.computeBoundingBox(); g.computeBoundingSphere(); return g; }

// one broad terrace: an uneven outline with a flat top at y = 0, h thick, with a cut edge
export function terrace(seed, rx, rz, h, o = {}) { const R = rnd(seed), n = o.n || 13, b = Math.min(o.bevel ?? 0.07, h * 0.3), S = new THREE.Shape(); for (let i = 0; i < n; i++) { const a = (i + (R() - 0.5) * 0.55) / n * Math.PI * 2, k = (o.rough ?? 0.2) * (R() - 0.5) * 2 + 1 - (o.rough ?? 0.2) * 0.4, x = Math.cos(a) * rx * k, y = Math.sin(a) * rz * k; if (i) S.lineTo(x, y); else S.moveTo(x, y); }
  S.closePath(); const g = new THREE.ExtrudeGeometry(S, { depth: Math.max(0.01, h - 2 * b), bevelEnabled: true, bevelThickness: b, bevelSize: b, bevelSegments: 2, curveSegments: 1, steps: 1 }); g.rotateX(-Math.PI / 2); g.translate(0, -(Math.max(0.01, h - 2 * b) + b), 0); return g; }

// a turned shape: pts is [[radius, height], ...] from the bottom up
export const turned = (pts, seg = 18) => new THREE.LatheGeometry(pts.map(([x, y]) => new THREE.Vector2(Math.max(0.0001, x), y)), seg);
export const rod = (r0, r1, seg = 8, open = false) => new THREE.CylinderGeometry(r1, r0, 1, seg, 1, open);

// many pieces in one mesh. add(shape, matrix, colour at the bottom, colour at the top, { sway, sway0 }): sway is how far the top of the piece moves in the water, in metres
const V = new THREE.Vector3(), NM = new THREE.Matrix3(), CA = new THREE.Color(), CB = new THREE.Color();
export class Bag { constructor() { this.P = []; this.N = []; this.C = []; this.S = []; this.I = []; }
  get count() { return this.P.length / 3; }
  add(g, m, c0, c1 = c0, o = {}) { const p = g.attributes.position, n = g.attributes.normal, base = this.count; if (!g.boundingBox) g.computeBoundingBox(); const y0 = g.boundingBox.min.y, H = Math.max(0.0001, g.boundingBox.max.y - y0); CA.set(c0); CB.set(c1); NM.getNormalMatrix(m);
    for (let i = 0; i < p.count; i++) { const k = (p.getY(i) - y0) / H; V.fromBufferAttribute(p, i).applyMatrix4(m); this.P.push(V.x, V.y, V.z); V.fromBufferAttribute(n, i).applyMatrix3(NM).normalize(); this.N.push(V.x, V.y, V.z); this.C.push(mix(CA.r, CB.r, k), mix(CA.g, CB.g, k), mix(CA.b, CB.b, k)); this.S.push((o.sway0 || 0) + (o.sway || 0) * k * k); }
    if (g.index) for (let i = 0; i < g.index.count; i++) this.I.push(base + g.index.getX(i)); else for (let i = 0; i < p.count; i++) this.I.push(base + i); return this; }
  geometry() { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(this.P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(this.N, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(this.C, 3)); g.setAttribute('aSway', new THREE.Float32BufferAttribute(this.S, 1)); g.setIndex(this.I); g.computeBoundingBox(); g.computeBoundingSphere(); return g; }
  build(parent, mat, shadow = true) { const m = new THREE.Mesh(this.geometry(), mat); m.castShadow = m.receiveShadow = shadow; parent.add(m); return m; } }
