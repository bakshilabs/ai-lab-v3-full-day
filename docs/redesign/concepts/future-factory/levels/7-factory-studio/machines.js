// machines.js: the printer, the belt and the arm of the Studio, put together from the live parts that came with Hall 2 (works/hall/blender/machines.py).
//
// Every machine the child sets down is a set of copies that share one shape and one surface, so forty of them cost little.
import { THREE } from '../../../level-kit/stage.js';
import { LONG } from './bug.js';

const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const smooth = (t) => t * t * (3 - 2 * t);

export const SIZE = 1.5;
export const BELT = 0.8;             // how high the top of a belt is
export const BED = 1.025;            // and the bed of a printer
// the lengths of the arm, as ARM in works/hall/blender/machines.py
const ARM = { post: 0.73, shoulder: 0.99, upper: 0.72, fore: 0.62, hand: 0.3 };
const NOZZLE = 1.28;

/** A copy of a live part that stands on its own pivot. */
function copy(place, name) {
  const from = place.things[name];
  if (!from) {
    throw new Error(`studio: the place has no live thing "${name}"`);
  }
  const g = new THREE.Group();
  for (const mesh of from.children) {
    if (mesh.isMesh && !mesh.userData.patch) {
      const own = new THREE.Mesh(mesh.geometry, mesh.material);
      own.position.copy(mesh.position);
      own.quaternion.copy(mesh.quaternion);
      own.scale.copy(mesh.scale);
      g.add(own);
    }
  }
  g.name = name;
  return g;
}

/** The parts that came with the place are only patterns. */
export function hidePatterns(place) {
  for (const thing of Object.values(place.things)) {
    thing.visible = false;
  }
}

// ---- the printer ------------------------------------------------------------------------------------------------------------------------------

export function makePrinter(place) {
  const g = new THREE.Group();
  const body = copy(place, 'printer');
  const bed = copy(place, 'printerBed');
  const bar = copy(place, 'printerBar');
  const head = copy(place, 'printerHead');
  const start = bar.position.y = 1.475;
  bed.position.y = BED;
  head.position.y = NOZZLE;
  // the bead: a drop of hot plastic at the nozzle, and the last layer, which still glows
  const hot = new THREE.MeshBasicMaterial({ color: new THREE.Color('#ff8a5c').multiplyScalar(5), toneMapped: false });
  const bead = new THREE.Mesh(new THREE.SphereGeometry(0.019, 12, 8), hot);
  bead.userData.patch = true;
  const layer = new THREE.Mesh(new THREE.TorusGeometry(1, 0.018, 6, 60).rotateX(Math.PI / 2), new THREE.MeshBasicMaterial({ color: new THREE.Color('#ff9468').multiplyScalar(2.2), transparent: true, opacity: 0.9, toneMapped: false }));
  layer.userData.patch = true;
  g.add(body, bed, bar, head, bead, layer);
  const plane = new THREE.Plane(V(0, -1, 0), 0);
  let asleep = 0;
  return {
    g, plane,
    /** k is how much of the thing is printed, or null when nothing is. lamp is its glow in the hall. */
    tick(t, dt, k) {
      const busy = k !== null && k < 1;
      asleep += ((busy ? 0 : 1) - asleep) * (1 - Math.exp(-dt * 6));
      const high = (k ?? 0) * 0.37;                             // how high the thing has grown
      // the head goes round the edge of the layer and crosses it, as a printer does: three rounds and one filling
      const a = t * 5.2;
      const cross = Math.sin(t * 0.9) > 0.45;
      const r = cross ? Math.sin(t * 9) : 1;
      const shape = Math.sqrt(Math.max(0.05, 1 - (high / 0.4) ** 2));
      const x = Math.cos(cross ? t * 0.9 : a) * LONG * 0.47 * shape * r * (1 - asleep) + 0.42 * asleep;
      const z = Math.sin(cross ? t * 0.9 : a) * 0.2 * shape * r * (1 - asleep) - 0.24 * asleep;
      const y = BED + 0.006 + high + 0.3 * asleep;
      head.position.set(x, y, z);
      bar.position.set(0, start - NOZZLE + y, z);
      bead.position.set(x, y, z);
      bead.visible = layer.visible = busy;
      layer.position.y = BED + high;
      layer.scale.set(LONG * 0.47 * shape, 1, 0.2 * shape);
      layer.material.opacity = 0.55 + 0.25 * Math.sin(t * 7);
      plane.constant = g.position.y + BED + (k === null ? 0 : k >= 1 ? 9 : high);
      return busy ? { at: V(x, y, z).applyMatrix4(g.matrixWorld), power: 0.05 } : null;
    },
  };
}

// ---- the belt ------------------------------------------------------------------------------------------------------------------------------------

let rubber = null;
/** The ribs of the rubber, with a small arrow at each half, drawn once. */
function rubberPicture() {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const x = c.getContext('2d');
  x.fillStyle = '#2a2f36';
  x.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 16; i++) {
    x.fillStyle = i % 2 ? '#2f353d' : '#262b31';
    x.fillRect(i * 16, 0, 16, 256);
  }
  x.strokeStyle = '#dfe9e8';
  x.lineWidth = 15;
  x.lineCap = x.lineJoin = 'round';
  x.beginPath();
  x.moveTo(104, 78);
  x.lineTo(150, 128);
  x.lineTo(104, 178);
  x.stroke();
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.anisotropy = 8;
  return t;
}

/** A flat ribbon along a line of points, as wide as the rubber. Its picture is laid along it. */
function ribbon(points, wide, y) {
  const place = [];
  const uv = [];
  const index = [];
  let far = 0;
  points.forEach((p, i) => {
    const a = points[Math.max(0, i - 1)];
    const b = points[Math.min(points.length - 1, i + 1)];
    const way = [b[0] - a[0], b[1] - a[1]];
    const long = Math.hypot(...way);
    const side = [-way[1] / long, way[0] / long];
    if (i) {
      far += Math.hypot(p[0] - points[i - 1][0], p[1] - points[i - 1][1]);
    }
    for (const s of [-1, 1]) {
      place.push(p[0] + side[0] * s * wide / 2, y, p[1] + side[1] * s * wide / 2);
      uv.push(far / 0.75, s * 0.5 + 0.5);
    }
    if (i) {
      const k = i * 2;
      index.push(k - 2, k - 1, k, k, k - 1, k + 1);
    }
  });
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(place, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(place.map((_, i) => (i % 3 === 1 ? 1 : 0)), 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(index);
  return g;
}

/** The middle line of a belt's square: straight, or round a corner. came and way are steps of one square. */
export function beltWay(came, way, k) {
  const h = SIZE / 2;
  if (came[0] === way[0] && came[1] === way[1]) {
    return { x: way[0] * (k - 0.5) * SIZE, z: way[1] * (k - 0.5) * SIZE, turn: Math.atan2(-way[1], way[0]) };
  }
  // a quarter of a circle about the corner between the two sides
  const a = k * Math.PI / 2;
  const x = -came[0] * h + way[0] * h;
  const z = -came[1] * h + way[1] * h;
  const px = x - way[0] * h * Math.cos(a) + came[0] * h * Math.sin(a);
  const pz = z - way[1] * h * Math.cos(a) + came[1] * h * Math.sin(a);
  const dx = way[0] * Math.sin(a) + came[0] * Math.cos(a);
  const dz = way[1] * Math.sin(a) + came[1] * Math.cos(a);
  return { x: px, z: pz, turn: Math.atan2(-dz, dx) };
}

const shapes = new Map();
function curve(wide, offset, y, sideways) {
  const key = [wide, offset, y, sideways].join();
  if (!shapes.has(key)) {
    const points = Array.from({ length: 13 }, (_, i) => {
      const p = beltWay([1, 0], [0, 1], i / 12);
      return [p.x + Math.sin(p.turn) * offset, p.z + Math.cos(p.turn) * offset];
    });
    shapes.set(key, ribbon(points, wide, y));
  }
  return shapes.get(key);
}

export function makeBelt(place) {
  rubber = rubber || rubberPicture();
  const g = new THREE.Group();
  const straight = copy(place, 'belt');
  const top = new THREE.Group();
  g.add(straight, top);
  const picture = rubber.clone();
  const stuff = new THREE.MeshStandardMaterial({ map: picture, roughness: 0.75 });
  const line = new THREE.Mesh(ribbon([[-SIZE / 2, 0], [0, 0], [SIZE / 2, 0]], 0.57, BELT + 0.002), stuff);
  const bend = new THREE.Mesh(curve(0.57, 0, BELT + 0.002), stuff);
  // a corner has its own sides, for the straight belt's sides would stand across the way
  const white = new THREE.MeshStandardMaterial({ color: '#eef0ec', roughness: 0.34, side: THREE.DoubleSide });
  const dark = new THREE.MeshStandardMaterial({ color: '#2b2f34', roughness: 0.6, side: THREE.DoubleSide });
  const teal = new THREE.MeshStandardMaterial({ color: '#17857f', roughness: 0.4 });
  const corner = new THREE.Group();
  for (const s of [-1, 1]) {
    corner.add(new THREE.Mesh(edge(s * 0.31), white));
  }
  corner.add(new THREE.Mesh(curve(0.6, 0, BELT - 0.07), dark));
  for (const [x, z] of [[-0.5, -0.02], [0.02, 0.5], [0.16, -0.16]]) {
    const leg = new THREE.Mesh(new THREE.BoxGeometry(0.05, BELT - 0.08, 0.05), teal);
    leg.position.set(x, (BELT - 0.08) / 2, z);
    corner.add(leg);
  }
  top.add(line, bend, corner);
  place.light.live(top, { patch: false });
  g.userData.ripple = 9;
  return {
    g,
    /** came and way: the squares it comes from and goes to. */
    shape(came, way) {
      const bent = came[0] !== way[0] || came[1] !== way[1];
      straight.visible = line.visible = !bent;
      bend.visible = corner.visible = bent;
      if (!bent) {
        g.rotation.y = Math.atan2(-way[1], way[0]);
        top.scale.set(1, 1, 1);
      } else {
        g.rotation.y = Math.atan2(-came[1], came[0]);
        // the corner is made for a turn to the right; a turn to the left is its mirror
        const right = came[0] * way[1] - came[1] * way[0] > 0;
        top.scale.z = right ? 1 : -1;
      }
      white.side = dark.side = THREE.DoubleSide;
      stuff.side = THREE.DoubleSide;
    },
    /** The whole belt lifts a little as the ripple of a new join goes over it. */
    ripple(after) {
      g.userData.ripple = -after;
    },
    tick(t, dt, running) {
      if (running) {
        picture.offset.x -= dt * 1;          // the rubber goes as fast as what stands on it: one square in 1.5 seconds
      }
      const r = g.userData.ripple += dt;
      const k = r > 0 && r < 0.5 ? Math.sin(r / 0.5 * Math.PI) : 0;
      g.position.y = k * 0.09;
      stuff.emissive.set('#9fe6df');
      stuff.emissiveIntensity = k * 0.35;
    },
  };
}

/** The upright white side of a bent belt. */
function edge(offset) {
  const key = `edge ${offset}`;
  if (!shapes.has(key)) {
    const place = [];
    const normal = [];
    const index = [];
    for (let i = 0; i <= 12; i++) {
      const p = beltWay([1, 0], [0, 1], i / 12);
      const n = [Math.sin(p.turn), Math.cos(p.turn)];
      for (const y of [BELT - 0.075, BELT + 0.035]) {
        place.push(p.x + n[0] * offset, y, p.z + n[1] * offset);
        normal.push(n[0] * Math.sign(offset), 0, n[1] * Math.sign(offset));
      }
      if (i) {
        const k = i * 2;
        index.push(k - 2, k - 1, k, k, k - 1, k + 1);
      }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(place, 3));
    g.setAttribute('normal', new THREE.Float32BufferAttribute(normal, 3));
    g.setIndex(index);
    shapes.set(key, g);
  }
  return shapes.get(key);
}

// ---- the arm -----------------------------------------------------------------------------------------------------------------------------------------

/** The striped mat round an arm: a flat ring of red-orange and white, drawn on the floor. */
function mat() {
  const c = document.createElement('canvas');
  c.width = c.height = 512;
  const x = c.getContext('2d');
  const box = (inset, r) => {
    x.beginPath();
    x.roundRect(inset, inset, 512 - inset * 2, 512 - inset * 2, r);
  };
  x.save();
  box(14, 56);
  box(50, 34);
  x.clip('evenodd');
  x.fillStyle = '#f0efe9';
  x.fillRect(0, 0, 512, 512);
  x.fillStyle = '#d4512f';
  for (let i = -512; i < 512; i += 64) {
    x.beginPath();
    x.moveTo(i, 512);
    x.lineTo(i + 512, 0);
    x.lineTo(i + 544, 0);
    x.lineTo(i + 32, 512);
    x.fill();
  }
  x.restore();
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}
let matPicture = null;

export function makeArm(place) {
  matPicture = matPicture || mat();
  const g = new THREE.Group();
  const parts = Object.fromEntries(['', 'Turn', 'Upper', 'Fore', 'Hand', 'FingerA', 'FingerB'].map((n) => [n || 'Post', copy(place, `arm${n}`)]));
  g.add(parts.Post, parts.Turn);
  parts.Turn.position.y = ARM.post;
  parts.Turn.add(parts.Upper);
  parts.Upper.position.y = ARM.shoulder - ARM.post;
  parts.Upper.add(parts.Fore);
  parts.Fore.position.y = ARM.upper;
  parts.Fore.add(parts.Hand);
  parts.Hand.position.y = ARM.fore;
  parts.Hand.scale.z = 1.7;              // wide enough for the back of a Glowbug of the Studio's size
  parts.Hand.add(parts.FingerA, parts.FingerB);
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(SIZE * 0.97, SIZE * 0.97).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ map: matPicture, transparent: true, roughness: 0.6, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 }));
  floor.position.y = 0.004;
  const live = new THREE.Group();
  live.add(floor);
  place.light.live(live, { patch: false });
  g.add(live);
  const now = { at: V(0.55, 1.35, 0), grip: 1 };
  const held = new THREE.Object3D();
  g.add(held);

  /** Puts the soft hand at a place, in the arm's own axes: the hand always points down. */
  function pose() {
    const r = Math.max(0.05, Math.hypot(now.at.x, now.at.z));
    const h = now.at.y + ARM.hand - ARM.shoulder;
    const far = clamp(Math.hypot(r, h), Math.abs(ARM.upper - ARM.fore) + 0.02, ARM.upper + ARM.fore - 0.005);
    const lean = Math.atan2(r, h);
    const a = Math.acos(clamp((ARM.upper ** 2 + far ** 2 - ARM.fore ** 2) / (2 * ARM.upper * far), -1, 1));
    const b = Math.PI - Math.acos(clamp((ARM.upper ** 2 + ARM.fore ** 2 - far ** 2) / (2 * ARM.upper * ARM.fore), -1, 1));
    parts.Turn.rotation.y = Math.atan2(-now.at.z, now.at.x);
    parts.Upper.rotation.z = -(lean - a);
    parts.Fore.rotation.z = -b;
    parts.Hand.rotation.z = -(Math.PI - (lean - a) - b);
    parts.FingerA.position.z = -0.022 - 0.05 * now.grip;
    parts.FingerB.position.z = 0.022 + 0.05 * now.grip;
    held.position.copy(now.at);
    held.rotation.y = parts.Turn.rotation.y;
  }
  pose();
  return {
    g, now, held,
    /** to: where the hand should be, in the arm's own axes; speed: how quickly it goes there; grip: 1 open, 0 closed. */
    tick(dt, to, speed, grip) {
      const k = 1 - Math.exp(-dt * speed);
      // the hand goes round the post, never through it
      const a0 = Math.atan2(now.at.z, now.at.x);
      let da = Math.atan2(to.z, to.x) - a0;
      da = Math.atan2(Math.sin(da), Math.cos(da));
      const r0 = Math.hypot(now.at.x, now.at.z);
      const r1 = Math.hypot(to.x, to.z);
      const r = r0 + (r1 - r0) * k;
      const a = a0 + da * k;
      const raised = Math.min(0.5, Math.abs(da)) * 0.3;
      now.at.set(Math.cos(a) * r, now.at.y + (to.y + raised - now.at.y) * k, Math.sin(a) * r);
      now.grip += (grip - now.grip) * (1 - Math.exp(-dt * 12));
      pose();
    },
  };
}
