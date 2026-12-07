// The few things only the closing needs, built in this folder because the shared reserve does not have them (NOTES.md lists them, so that they
// can move into the reserve later): the perch post in the pool, the roots of a willow at the pool's edge, the angler's float and line, the field
// guide and the notebook on the Hide's window shelf, a burst of drops, and the towers of Power City far to the north-west.
// Nothing here is yellow, and nothing is a person, an animal, land or water.
import { THREE, Boxes, vcMat, mistify } from '../../reserve/common.js';

// the perch post: a plain weathered post standing in the pool, with a short side branch where the kingfisher sits
export function perchPost(parent, x, z, top = 1.3) {
  const b = new Boxes(); b.box(x, -1.2, z, 0.2, 1.2 + top, 0.2, '#6e5a46', { top: '#857059' }); b.box(x + 0.06, top - 0.24, z, 0.36, 0.07, 0.07, '#6e5a46', { rz: 0.3 });
  const m = b.mesh(vcMat('wet')); m.castShadow = true; parent.add(m); mistify(m); return { mesh: m, top: [x, top, z] };
}
// the roots of an old willow, reaching from the bank into the shallow water
export function willowRoots(parent, x, z, y = 0.3) {
  const b = new Boxes(), c = ['#5a4636', '#4e3c2e', '#66503c'];
  for (let i = 0; i < 9; i++) { const a = -0.9 + i * 0.25, len = 1.0 + (i % 3) * 0.45; b.box(x + Math.cos(a) * len * 0.5, y - 0.25 - (i % 2) * 0.12, z + Math.sin(a) * len * 0.5, len, 0.16, 0.18, c[i % 3], { ry: -a, rz: -0.25 }); }
  b.box(x - 0.3, y - 0.4, z, 1.1, 0.7, 1.0, '#4e3c2e', { top: '#5a4636' });
  const m = b.mesh(vcMat('wet')); m.castShadow = true; parent.add(m); mistify(m); return m;
}
// the angler's float (red over white) and the fine line from the tip of the rod
export function floatAndLine(parent, at) {
  const g = new THREE.Group(); g.position.set(...at); parent.add(g); const b = new Boxes();
  b.box(0, -0.08, 0, 0.12, 0.14, 0.12, '#f3f1ec'); b.box(0, 0.06, 0, 0.1, 0.14, 0.1, '#d23a30'); b.box(0, 0.16, 0, 0.03, 0.08, 0.03, '#d23a30');
  const fm = b.mesh(vcMat('plain')); g.add(fm);
  const lineGeo = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(), new THREE.Vector3()]), line = new THREE.Line(lineGeo, new THREE.LineBasicMaterial({ color: '#e8e4dc', transparent: true, opacity: 0.7 }));
  parent.add(line); line.frustumCulled = false;
  return { float: g, setLine(from) { const p = lineGeo.attributes.position; p.setXYZ(0, from.x, from.y, from.z); p.setXYZ(1, g.position.x, g.position.y + 0.2, g.position.z); p.needsUpdate = true; } };
}
// a book lying flat: the field guide (green) or the child's notebook (in the child's colour)
export function book(parent, pos, colour, o = {}) {
  const g = new THREE.Group(); g.position.set(...pos); g.rotation.y = o.turn || 0; parent.add(g);
  const cover = new THREE.MeshLambertMaterial({ color: colour }), paper = new THREE.MeshLambertMaterial({ color: '#f6f1e4' });
  const w = o.w || 0.34, d = o.d || 0.46, t = o.t || 0.07;
  const a = new THREE.Mesh(new THREE.BoxGeometry(w, t, d), cover); a.position.y = t / 2; a.castShadow = true; g.add(a);
  const p = new THREE.Mesh(new THREE.BoxGeometry(w * 0.94, t * 0.7, d * 0.96), paper); p.position.set(w * 0.04, t / 2, 0); g.add(p);
  if (o.band) { const bd = new THREE.Mesh(new THREE.BoxGeometry(w * 1.02, t * 1.04, 0.04), new THREE.MeshLambertMaterial({ color: o.band })); bd.position.set(0, t / 2, d * 0.32); g.add(bd); }
  return g;
}
// a burst of drops thrown up from the water, which fall back over a second
export function drops(parent, x, y, z, n = 14, size = 0.05) {
  const g = new THREE.Group(); parent.add(g); const mat = new THREE.MeshBasicMaterial({ color: new THREE.Color('#eaf6ff').multiplyScalar(1.6), transparent: true });
  const list = []; for (let i = 0; i < n; i++) { const m = new THREE.Mesh(new THREE.BoxGeometry(size, size, size), mat); m.position.set(x, y, z); g.add(m); const a = (i / n) * Math.PI * 2 + Math.random() * 0.4, s = 0.6 + Math.random() * 0.9; list.push({ m, v: new THREE.Vector3(Math.cos(a) * s, 2.0 + Math.random() * 1.6, Math.sin(a) * s) }); }
  let t = 0; return { tick(dt) { t += dt; for (const d of list) { d.v.y -= 7 * dt; d.m.position.addScaledVector(d.v, dt); } mat.opacity = Math.max(0, 1 - t / 1.1); if (t > 1.2) { parent.remove(g); return false; } return true; } };
}
// the towers of Power City on the north-western horizon: slender pale towers whose glass tops catch the low sun (rose and amber, never yellow).
// They are far beyond the haze of the reserve, so their materials ignore the haze and carry their own hazy colour instead
export function powerCity(parent, x, z) {
  const g = new THREE.Group(); g.position.set(x, 0, z); parent.add(g);
  const body = new THREE.MeshBasicMaterial({ color: '#b9c3d3', fog: false }), side = new THREE.MeshBasicMaterial({ color: '#97a3b8', fog: false });
  const glint = new THREE.MeshBasicMaterial({ color: new THREE.Color('#ffb08a').multiplyScalar(1.5), fog: false }), glow = new THREE.MeshBasicMaterial({ color: new THREE.Color('#ffd2b8').multiplyScalar(1.2), fog: false });
  const T = [[0, 0, 14, 92], [22, 10, 11, 70], [-20, 8, 12, 78], [40, -6, 9, 56], [-38, -4, 10, 60], [10, -22, 9, 48]];
  for (const [dx, dz, w, h] of T) { const t = new THREE.Mesh(new THREE.BoxGeometry(w, h, w), [glint, side, body, body, body, side]); t.position.set(dx, h / 2, dz); g.add(t);
    const top = new THREE.Mesh(new THREE.BoxGeometry(w * 0.7, 6, w * 0.7), glow); top.position.set(dx, h + 3, dz); g.add(top);
    const crown = new THREE.Mesh(new THREE.BoxGeometry(w * 0.35, 9, w * 0.35), glint); crown.position.set(dx, h + 10, dz); g.add(crown); }
  return g;
}
