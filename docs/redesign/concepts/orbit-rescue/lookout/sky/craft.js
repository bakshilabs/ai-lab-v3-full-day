// craft.js: the things that the child can put in the Yard. Each is { g, tick(t, dt), lamp(k) }; g faces along +x and the Earth is towards -y.
// The shapes are those of ../things.js. They wait here for the models made in Blender: make(kind) is the only thing that then changes.
import { THREE, ball, cyl, glow, group, mat, rbox, ring, tube } from '../mats.js';
import { herald, lapwing, lodestar, peek, postie, tindrum, yard } from '../things.js';

// the inspection dock: a round pad with a soft ring of light, two arms that hold a helper, and a mast with a lamp
function dock(parent, s) {
  const g = group(parent), i = group(g), lamp = new THREE.MeshBasicMaterial({ color: '#8fe0ff' }), line = new THREE.MeshBasicMaterial({ color: '#8fe0ff' });
  const white = mat('#eef1f6', { tex: 'plates', rep: 1.6, rough: 0.42, coat: 0.3 }), edge = mat('#c9d0dd', { rough: 0.3, metal: 0.85 });
  i.scale.setScalar(s);
  cyl(i, 0, 0, 0, 0.66, 0.60, 0.16, white, 'y', 56);
  cyl(i, 0, 0.09, 0, 0.56, 0.56, 0.03, mat('#33406e', { rough: 0.4, coat: 0.5 }), 'y', 56);
  ring(i, 0, 0.10, 0, 0.44, 0.022, line, 'y', 64, false);
  ring(i, 0, 0, 0, 0.66, 0.035, edge, 'y', 64);
  for (const z of [-1, 1]) {
    tube(i, [[-0.1, 0.02, z * 0.62], [-0.1, 0.22, z * 0.74], [-0.1, 0.42, z * 0.62]], 0.04, edge);
    rbox(i, -0.1, 0.44, z * 0.58, 0.18, 0.07, 0.16, mat('#1fa39b', { rough: 0.4, coat: 0.5 }), 0.02);
  }
  cyl(i, -0.56, 0.28, 0, 0.022, 0.022, 0.56, edge, 'y', 12);
  ball(i, -0.56, 0.60, 0, 0.06, lamp, false, 16);
  cyl(i, 0, -0.17, 0, 0.16, 0.28, 0.18, edge, 'y', 32);
  let k = 1;
  return {
    g,
    lamp: (v) => { k = v; },
    tick(t) {
      const b = 0.5 + 0.5 * Math.sin(t * 2.2);
      lamp.color.setRGB(0.56, 0.88, 1).multiplyScalar(0.5 + 2.2 * b * k);
      line.color.setRGB(0.56, 0.88, 1).multiplyScalar(0.55 + 0.75 * k);
    },
  };
}

// size: how large it is drawn; lift: how far above its lane its middle stands; note: its place in the scale of the music box
export const KINDS = {
  storm: { make: herald, size: 2.5, drawer: 0, note: 0, wing: [0, 1.4, 1.4] },
  ship: { make: lodestar, size: 2.6, drawer: 0, note: 2, wing: [0, 0, 2.2] },
  mail: { make: postie, size: 2.7, drawer: 0, note: 4, wing: [0, 0.1, 2.3] },
  reuse: { make: yard, size: 3.0, drawer: 1, note: -5, wing: [0, 1.8, 0] },
  dock: { make: dock, size: 2.6, drawer: 1, note: -3, wing: [0, 0.3, 1.4] },
  peek: { make: peek, size: 2.6, drawer: 2, note: 7, wing: [0, 1.4, 0.4], helper: true },
  silent: { make: lapwing, size: 2.4, drawer: 3, note: -7, wing: [0, 0, 2.2], old: true },
  rocket: { make: tindrum, size: 2.5, drawer: 3, note: -8, wing: [0, 0.8, 0], old: true },
};
export const isStation = (k) => k === 'reuse' || k === 'dock';

// Peek's round eye looks along +z in ../things.js. Here everything faces along +x
export function makeCraft(kind, parent) {
  const g = group(parent), i = group(g), c = KINDS[kind].make(i, KINDS[kind].size);
  if (kind === 'peek') i.rotation.y = Math.PI / 2;
  return { g, kind, tick: c.tick, lamp: c.lamp };
}

// small pictures of the pieces for the plates of the tray, drawn once by a small renderer of their own
export function plates(kinds) {
  const canvas = document.createElement('canvas'), r = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, preserveDrawingBuffer: true }), out = {};
  const cam = new THREE.PerspectiveCamera(24, 1, 1, 100);
  r.setSize(160, 160, false);
  r.toneMapping = THREE.ACESFilmicToneMapping;
  r.toneMappingExposure = 1.15;
  for (const k of kinds) {
    const s = new THREE.Scene(), sun = new THREE.DirectionalLight('#ffffff', 4), sky = new THREE.HemisphereLight('#dfe8ff', '#8c7a5a', 2.2);
    sun.position.set(-3, 6, 7);
    s.add(sun, sky);
    const c = makeCraft(k, s), box = new THREE.Box3().setFromObject(c.g), ball_ = box.getBoundingSphere(new THREE.Sphere());
    cam.position.copy(ball_.center).add(new THREE.Vector3(0.75, 0.55, 1).normalize().multiplyScalar(ball_.radius / Math.sin(12 * Math.PI / 180) * 0.86));
    cam.lookAt(ball_.center);
    r.render(s, cam);
    out[k] = canvas.toDataURL('image/png');
  }
  r.dispose();
  return out;
}
void glow;
