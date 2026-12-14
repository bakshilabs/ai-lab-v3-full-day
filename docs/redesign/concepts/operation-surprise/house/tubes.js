// The parcel tubes (DIRECTION.md section 4): clear tubes as wide as a cake box, with small carrier pods, running under the floors and inside
// the walls from the delivery bay to hatches in the kitchen, the pantry, the guest room and the library, with glass panels in the hall.
//   api.tubePath(name)       the path of one tube as a THREE.CurvePath in the world (names are the keys of TUBES in layout.js)
//   api.pod(parent)          a carrier pod: a clear capsule with brass ends and a small cake box inside (pod.box), to be moved by a level
//   api.soil                 the block of earth under the house; a level that shows the tubes from the front fades it (api.openParts({ soil: k }))
import { THREE, M, C, glassMat, fadeMat } from './mats.js';
import { TUBES, H, wx, wz } from './layout.js';
import { bp, bl, cyl, grp } from './parts.js';

const toV = ([e, s, y]) => new THREE.Vector3(wx(e), y < 0 ? y : y + 0.001, wz(s));
export function buildTubes(api, g) {
  const tubes = grp(g), glass = glassMat('#cdeef4', 0.26), brass = M(C.brass), r = TUBES.radius; api.tubes = tubes;
  // the block of earth under the house, with its edge drawn as layers of soil, so that the tubes can be seen when the house is cut open
  const soilMat = fadeMat('soil', M('#8a6a4a')); api.soil = bp(g, [11.7, 42.3], [-1.3, 0.0], [8.7, 27.3], soilMat, { shadow: false });
  bp(g, [11.7, 42.3], [-0.05, 0.0], [8.69, 8.7], fadeMat('soil', M('#6a8a4a')), { shadow: false });
  const paths = {};
  for (const [name, pts] of Object.entries(TUBES)) { if (!Array.isArray(pts) || !Array.isArray(pts[0])) continue; const path = new THREE.CurvePath();
    for (let i = 0; i < pts.length - 1; i++) { const a = toV(pts[i]), b = toV(pts[i + 1]); path.add(new THREE.LineCurve3(a, b)); const len = a.distanceTo(b); if (len < 0.01) continue;
      const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, len, 22, 1, true), glass); m.position.copy(a).add(b).multiplyScalar(0.5); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), b.clone().sub(a).normalize()); m.renderOrder = 2; tubes.add(m);
      // a brass ring at every joint, and every two units along the way
      const n = Math.max(1, Math.round(len / 2)); for (let k = 0; k <= n; k++) { const ring = new THREE.Mesh(new THREE.TorusGeometry(r + 0.02, 0.04, 8, 24), brass); ring.position.copy(a).lerp(b, k / n); ring.quaternion.copy(m.quaternion); ring.rotateX(Math.PI / 2); tubes.add(ring); } }
    paths[name] = path; }
  // the mouth of the tubes in the delivery bay: a brass funnel on the shelf
  { const [e, s, y] = TUBES.mouth, mouth = grp(g, wx(e), y, wz(s)); cyl(mouth, 0, -0.3, 0, r + 0.08, 0.4, brass, { r2: r + 0.25 }); api.tubeMouth = mouth; }
  // the hatches at the end of each tube: a small brass door in the floor or wall of the room
  for (const name of ['kitchenHatch', 'pantryHatch', 'libraryHatch', 'guestHatch']) { const p = TUBES[name], [e, s, y] = p[p.length - 1], h = grp(g, wx(e), y - 0.4, wz(s)); cyl(h, 0, 0, 0, r + 0.15, 0.12, brass); cyl(h, 0, 0.12, 0, r + 0.05, 0.02, M('#2a3048')); (api.hatches = api.hatches || {})[name] = h; }
  api.tubePath = (name) => paths[name];
  api.pod = (parent = tubes) => { const p = grp(parent), body = new THREE.Mesh(new THREE.CapsuleGeometry(r - 0.06, 0.7, 8, 18), glassMat('#e8f6f8', 0.45)); body.rotation.z = Math.PI / 2; p.add(body);
    for (const x of [-0.5, 0.5]) { const end = new THREE.Mesh(new THREE.CylinderGeometry(r - 0.05, r - 0.05, 0.08, 18), brass); end.rotation.z = Math.PI / 2; end.position.x = x; p.add(end); }
    p.box = grp(p, 0, -0.26, 0); bl(p.box, 0, 0, 0, 0.42, 0.52, 0.42, '#fbfaf6'); bl(p.box, 0, 0.18, 0.212, 0.26, 0.22, 0.01, glassMat('#dff2f6', 0.7), { shadow: false }); return p; };
}
