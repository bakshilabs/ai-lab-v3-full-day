// hand.js: the Helper Hand for a place made with Blender. The same right hand as ../hand.js (the same lengths, joints and way of closing), with
// true surfaces that take the light of the room.
//
// The hand is 1 unit long from the wrist (0, 0, 0) to the tip of the middle finger. Its fingers point along +y, its palm faces +z and its thumb is at +x.
//
//   const H = helperHand({ scale: 0.34 });
//   H.root            put this where the wrist is.  H.meshes: what the pointer can touch
//   H.pose({ curl: [four numbers], thumb, spread })       0 is open and 1 is closed
//   H.fit({ at, axis, r })       how far each finger closes until it touches a round thing (in the axes of the hand, in lengths of the hand)
//   H.finish          finish.js.   H.touch(hit) gives the point of the open hand that was touched.   H.tick(t, dt)
import { THREE } from '../../../level-kit/stage.js';
import { finish } from './finish.js';

/** A box with truly round edges and flat faces. n is how many steps the round has. */
export function roundBox(w, h, d, n, r) {
  const g = new THREE.BoxGeometry(1, 1, 1, 2 * n + 1, 2 * n + 1, 2 * n + 1);
  const p = g.attributes.position;
  const normal = g.attributes.normal;
  const half = [w / 2, h / 2, d / 2];
  const v = new THREE.Vector3();
  for (let i = 0; i < p.count; i++) {
    const q = [0, 0, 0];
    const inner = [0, 0, 0];
    for (let a = 0; a < 3; a++) {
      // the lines of the box stand evenly; here the outer ones move into the round and the two in the middle bound the flat face
      const at = p.getComponent(i, a);
      const line = Math.round((Math.abs(at) * (2 * n + 1) - 0.5)) / n;
      const flat = half[a] - r;
      inner[a] = Math.sign(at) * flat;
      q[a] = Math.sign(at) * Math.tan(line * Math.PI / 4);
    }
    // a point of a face lies at 1 along the axis of that face, so the direction is that of a cube drawn out to a ball
    v.set(...q).normalize();
    p.setXYZ(i, inner[0] + v.x * r, inner[1] + v.y * r, inner[2] + v.z * r);
    normal.setXYZ(i, v.x, v.y, v.z);
  }
  return g;
}

// across, length, thickness, from the first finger to the little one
const FINGERS = [[0.155, 0.41, 0.046], [0.052, 0.465, 0.049], [-0.052, 0.43, 0.047], [-0.15, 0.33, 0.041]];
const SHARES = [0.44, 0.31, 0.25];
const BEND = [1.45, 1.65, 1.1];

const group = (parent, at = [0, 0, 0], rot = [0, 0, 0]) => {
  const g = new THREE.Group();
  g.position.set(...at);
  g.rotation.set(...rot);
  parent.add(g);
  return g;
};

export function helperHand({ scale = 0.34, colour = '#f2eee6', wrap = 'plastic' } = {}) {
  const F = finish({ colour, wrap });
  const steel = new THREE.MeshPhysicalMaterial({ color: '#c3c7cd', metalness: 1, roughness: 0.24 });
  const brass = new THREE.MeshPhysicalMaterial({ color: '#c89a62', metalness: 1, roughness: 0.28 });
  const rubber = new THREE.MeshPhysicalMaterial({ color: '#31363f', roughness: 0.66, sheen: 0.4, sheenRoughness: 0.5 });
  const dark = new THREE.MeshPhysicalMaterial({ color: '#1b2634', roughness: 0.2, clearcoat: 1 });
  const root = new THREE.Group();
  const meshes = [];
  const add = (parent, geometry, material, at = [0, 0, 0], rot = [0, 0, 0]) => {
    const m = new THREE.Mesh(geometry, material);
    m.position.set(...at);
    m.rotation.set(...rot);
    parent.add(m);
    meshes.push(m);
    return m;
  };
  const box = (w, h, d, r, n = 5) => roundBox(w, h, d, n, Math.min(r, w / 2.01, h / 2.01, d / 2.01));
  const rod = (r1, r2, h, n = 40) => new THREE.CylinderGeometry(r1, r2, h, n);

  // the palm: two shells that meet in a dark seam, a soft pad, four brass screws, and knuckles under a shaped cover
  const palm = group(root);
  add(palm, box(0.43, 0.44, 0.15, 0.052, 7), F.shell, [0, 0.285, 0]);
  add(palm, box(0.437, 0.447, 0.008, 0.004, 2), dark, [0, 0.285, 0.006]);
  add(palm, box(0.33, 0.2, 0.05, 0.024, 6), F.shell, [0, 0.33, -0.066]);
  add(palm, box(0.27, 0.24, 0.03, 0.015, 5), rubber, [0, 0.285, 0.068]);
  for (let i = 0; i < 4; i++) add(palm, box(0.22, 0.012, 0.012, 0.005, 2), rubber, [0, 0.215 + i * 0.046, 0.084]);
  add(palm, box(0.25, 0.02, 0.156, 0.006, 2), dark, [0, 0.42, 0]);
  for (const x of [-0.165, 0.165]) {
    for (const y of [0.13, 0.45]) {
      add(palm, rod(0.019, 0.019, 0.012, 24), brass, [x, y, -0.076], [Math.PI / 2, 0, 0]);
      add(palm, box(0.026, 0.005, 0.004, 0.001, 1), dark, [x, y, -0.083], [0, 0, 0.7]);
    }
  }
  // the wrist: a joint, a ring, and Jot's round of eight lights
  add(root, rod(0.15, 0.17, 0.13, 48), F.joint, [0, 0, 0]);
  add(root, rod(0.187, 0.187, 0.07, 56), F.shell, [0, -0.08, 0]);
  for (const y of [-0.042, -0.118]) add(root, new THREE.TorusGeometry(0.185, 0.008, 12, 64), brass, [0, y, 0], [Math.PI / 2, 0, 0]);
  const face = group(root, [0, -0.08, 0.172]);
  add(face, rod(0.1, 0.1, 0.05, 48), dark, [0, 0, 0], [Math.PI / 2, 0, 0]);
  add(face, new THREE.TorusGeometry(0.1, 0.011, 14, 56), steel, [0, 0, 0.024]);
  const lights = Array.from({ length: 8 }, (_, i) => {
    const a = i * Math.PI / 4;
    const q = new THREE.Mesh(new THREE.SphereGeometry(0.0145, 14, 10), new THREE.MeshBasicMaterial({ color: '#2fd0c0' }));
    q.material.userData.live = true;                          // it gives its own light and takes none
    q.position.set(Math.cos(a) * 0.063, Math.sin(a) * 0.063, 0.027);
    face.add(q);
    return q;
  });

  // the fingers: three parts each, with a round joint between them
  const fingers = FINGERS.map(([x, long, r]) => {
    const base = group(palm, [x, 0.5 - Math.abs(x + 0.05) * 0.12, 0]);
    const parts = SHARES.map((s) => s * long);
    const seg = [];
    let g = base;
    parts.forEach((l, k) => {
      const q = group(g, [0, k ? parts[k - 1] : 0, 0]);
      const rr = r * (1 - k * 0.09);
      add(q, new THREE.SphereGeometry(rr * 1.05, 28, 20), F.joint);
      add(q, rod(rr * 0.5, rr * 0.5, rr * 2.24, 22), brass, [0, 0, 0], [0, 0, Math.PI / 2]);
      add(q, box(rr * 1.9, l * 0.82, rr * 1.85, rr * 0.66, 6), k === 2 ? rubber : F.shell, [0, l * 0.5, 0]);
      if (k < 2) add(q, box(rr * 1.1, l * 0.5, 0.012, 0.005, 3), rubber, [0, l * 0.5, rr * 0.92]);
      seg.push(q);
      g = q;
    });
    return { base, seg, parts, r, x };
  });
  const thumbBase = group(palm, [0.185, 0.17, 0.035], [0, 0, -0.85]);
  const t1 = group(thumbBase);
  const t2 = group(t1, [0, 0.19, 0]);
  add(t1, new THREE.SphereGeometry(0.06, 28, 20), F.joint);
  add(t1, box(0.108, 0.165, 0.106, 0.038, 6), F.shell, [0, 0.095, 0]);
  add(t2, new THREE.SphereGeometry(0.054, 28, 20), F.joint);
  add(t2, box(0.098, 0.15, 0.096, 0.036, 6), rubber, [0, 0.08, 0]);

  const H = { root, palm, meshes, fingers, thumb: [thumbBase, t1, t2], finish: F, scale, curl: [0, 0, 0, 0], thumbCurl: 0, spread: 0.5 };
  H.pose = ({ curl = H.curl, thumb = H.thumbCurl, spread = H.spread } = {}) => {
    H.curl = typeof curl === 'number' ? [curl, curl, curl, curl] : curl;
    H.thumbCurl = thumb;
    H.spread = spread;
    fingers.forEach((f, i) => {
      const c = H.curl[i];
      f.base.rotation.z = -f.x * (0.25 + spread * 0.9) * (1 - Math.max(0, c));
      f.seg.forEach((s, k) => { s.rotation.x = c * BEND[k]; });
    });
    thumbBase.rotation.set(thumb * 0.75, 0, -0.85 + thumb * 0.55);
    t1.rotation.x = thumb * 0.35;
    t2.rotation.set(thumb * 0.7, 0, thumb * 0.35);
    return H;
  };

  // where each point is when the hand is open, for the finish
  H.pose({ curl: 0, thumb: 0, spread: 0.5 });
  root.updateWorldMatrix(true, true);
  const turn = new THREE.Matrix3();
  for (const m of meshes) {
    if (m.material !== F.shell && m.material !== F.joint) continue;
    const g = m.geometry;
    const rest = g.attributes.position.clone().applyMatrix4(m.matrixWorld);
    turn.getNormalMatrix(m.matrixWorld);
    const normal = g.attributes.normal.clone().applyNormalMatrix(turn);
    g.setAttribute('rest', rest);
    g.setAttribute('restN', normal);
  }
  root.scale.setScalar(scale);

  /** The point of the open hand that lies where the pointer touched: the same point of the same part, before it bent. */
  H.touch = (hit) => {
    const g = hit.object.geometry;
    if (!g.attributes.rest || !hit.face) {
      // a screw or a pad: the nearest place that can be told is the middle of its part
      const p = root.worldToLocal(hit.point.clone());
      return [p.x, p.y, p.z];
    }
    const v = new THREE.Vector3().fromBufferAttribute(g.attributes.rest, hit.face.a);
    return [v.x, v.y, v.z];
  };

  /** How far each finger closes before it touches a round thing. at, axis and r are in the axes of the hand. */
  H.fit = ({ at, axis, r }) => {
    const a = new THREE.Vector3(...at);
    const way = new THREE.Vector3(...axis).normalize();
    const p = new THREE.Vector3();
    const gap = (v) => { v.sub(a); return v.addScaledVector(way, -v.dot(way)).length(); };
    const keep = { curl: H.curl, thumb: H.thumbCurl, spread: H.spread };
    const toHand = new THREE.Matrix4();
    const clear = (objects) => {
      toHand.copy(root.matrixWorld).invert();
      for (const [o, l, rr] of objects) {
        for (let k = 0.15; k <= 1; k += 0.17) {
          p.set(0, l * k, 0).applyMatrix4(o.matrixWorld).applyMatrix4(toHand);
          if (gap(p) < r + rr * 0.93) return false;
        }
      }
      return true;
    };
    const most = (test, top) => {
      let c = 0;
      while (c < top) {
        if (!test(c + 0.02)) break;
        c += 0.02;
      }
      return c;
    };
    const curl = fingers.map((f, i) => most((c) => {
      const all = [0, 0, 0, 0];
      all[i] = c;
      H.pose({ curl: all, thumb: 0, spread: 0.1 });
      root.updateWorldMatrix(true, true);
      return clear(f.seg.map((s, k) => [s, f.parts[k], f.r * (1 - k * 0.09)]));
    }, 0.95));
    const thumb = most((c) => {
      H.pose({ curl: 0, thumb: c });
      root.updateWorldMatrix(true, true);
      return clear([[t1, 0.19, 0.054], [t2, 0.155, 0.049]]);
    }, 1);
    H.pose(keep);
    return { curl, thumb };
  };

  const teal = new THREE.Color('#2fd0c0');
  H.tick = (t, dt) => {
    F.tick(dt);
    lights.forEach((l, i) => { l.material.color.copy(teal).multiplyScalar(0.9 + 1.5 * Math.max(0, Math.sin(t * 1.4 - i * 0.55)) + (H.glad || 0) * 2); });
    H.glad = Math.max(0, (H.glad || 0) - dt);
  };
  return H;
}
