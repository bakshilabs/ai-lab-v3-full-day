// grebe-live.js: Grebe, the robot, for a place made with Blender. The shapes are those of ../grebe.js; the materials are plain, so that place.light.live() can
// give them the light of the place. Its lamps are not lamps of three.js: the game gives their place to water.lamp().
//
//   const grebe = makeGrebeLive(place, water, { stripe });
//   grebe.group          where it is; it looks along -z          grebe.lean(roll, pitch)     grebe.spin(0 to 1)     grebe.lamps(0 to 1)
//   grebe.eye, grebe.tail    where its camera is and where the tether comes in, in the world, after grebe.update(dt)
import { THREE, Bag, rbox, turned, rod, at, along } from '../geo.js';
import { STRIPES } from '../names.js';

const RED = '#e4503a', RED2 = '#ee6248', DARK = '#1d252c', STEEL = '#aab6bc', WHITE = '#f3f6f6', QUARTER = Math.PI / 2;

const painted = (roughness, metalness = 0) => new THREE.MeshStandardMaterial({ vertexColors: true, roughness, metalness });
const plain = (colour, roughness = 0.35, metalness = 0) => new THREE.MeshStandardMaterial({ color: colour, roughness, metalness });

export function makeGrebeLive(place, water, { stripe = STRIPES.green } = {}) {
  const group = new THREE.Group();
  const body = new THREE.Group();
  group.add(body);
  const red = painted(0.42), hard = painted(0.36, 0.45), white = painted(0.3), dark = painted(0.45);

  // ---- the frame: two side frames on skids, joined across ----
  const hull = new Bag(), metal = new Bag(), float = new Bag();
  for (const s of [-1, 1]) {
    const x = s * 0.33;
    hull.add(rbox(0.055, 0.075, 0.96, 0.02, 2), at(x, -0.27, 0), RED, RED2);
    hull.add(rbox(0.055, 0.06, 0.9, 0.02, 2), at(x, 0.1, 0), RED, RED2);
    for (const z of [-0.41, -0.02, 0.4]) {
      hull.add(rbox(0.05, 0.36, 0.07, 0.02, 2), at(x, -0.09, z), RED, RED2);
    }
    hull.add(rbox(0.036, 0.46, 0.045, 0.012, 1), at(x, -0.09, 0.19, 0.95), RED, RED2);
    metal.add(rbox(0.075, 0.035, 0.84, 0.015, 1), at(x, -0.325, 0), DARK);
    for (const z of [-0.3, 0.28]) {
      metal.add(rod(0.016, 0.016, 8), at(s * 0.363, 0.1, z, 0, 0, QUARTER, [1, 0.012, 1]), STEEL);
    }
  }
  for (const [y, z] of [[-0.27, -0.42], [-0.27, 0.42], [0.1, 0.42]]) {
    hull.add(rbox(0.66, 0.05, 0.05, 0.018, 2), at(0, y, z), RED, RED2);
  }
  // the battery, two bottles and their cables, inside the frame
  hull.add(rbox(0.44, 0.16, 0.6, 0.05, 2), at(0, -0.02, 0.03), RED, RED2);
  for (const s of [-1, 1]) {
    metal.add(turned([[0, 0], [0.055, 0], [0.075, 0.03], [0.075, 0.6], [0.055, 0.63], [0, 0.63]], 18), at(s * 0.13, -0.19, 0.33, -QUARTER), '#7f8d94', '#cbd5d9');
    for (const z of [-0.2, 0.05, 0.25]) {
      metal.add(rod(0.081, 0.081, 18), at(s * 0.13, -0.19, z, QUARTER, 0, 0, [1, 0.025, 1]), DARK);
    }
    metal.add(rod(0.012, 0.012, 6), along([s * 0.13, -0.12, -0.3], [s * 0.25, 0, -0.42], 1), '#11181d');
    metal.add(rod(0.012, 0.012, 6), along([s * 0.2, 0.05, 0.3], [s * 0.31, -0.03, 0.44], 1), '#11181d');
  }
  // the white float pack, with a seam and four bolts
  float.add(rbox(0.72, 0.2, 0.92, 0.085, 4), at(0, 0.235, 0.01), '#d5dfe0', WHITE);
  float.add(rbox(0.5, 0.09, 0.62, 0.04, 3), at(0, 0.35, 0.05), '#e4ebeb', '#ffffff');
  metal.add(rbox(0.725, 0.01, 0.6, 0.004, 1), at(0, 0.2, 0.01), '#7d8b90');
  for (const x of [-0.29, 0.29]) {
    for (const z of [-0.33, 0.35]) {
      metal.add(rod(0.02, 0.02, 10), at(x, 0.338, z, 0, 0, 0, [1, 0.012, 1]), STEEL);
    }
  }
  // where the tether comes in
  metal.add(turned([[0, 0], [0.055, 0], [0.05, 0.05], [0.032, 0.075], [0.026, 0.16], [0, 0.16]], 16), at(0, 0.39, 0.22), DARK, '#33414a');
  hull.build(body, red);
  metal.build(body, hard);
  float.build(body, white);
  const mark = plain(stripe);
  for (const [w, h, d, y, z] of [[0.15, 0.094, 0.625, 0.352, 0.05], [0.732, 0.052, 0.7, 0.262, 0.01]]) {
    const m = new THREE.Mesh(rbox(w, h, d, 0.02, 2), mark);
    m.position.set(0, y, z);
    body.add(m);
  }

  // ---- four thrusters: two push and two lift ----
  const duct = turned([[0.082, -0.05], [0.1, -0.055], [0.112, -0.03], [0.108, 0.05], [0.095, 0.06], [0.082, 0.05], [0.082, -0.05]], 26);
  const props = [];
  for (const [x, y, z, rx, k] of [[-0.27, -0.05, 0.5, QUARTER, 1], [0.27, -0.05, 0.5, QUARTER, -1], [-0.455, 0.2, 0, 0, 1], [0.455, 0.2, 0, 0, -1]]) {
    const g = new THREE.Group();
    g.position.set(x, y, z);
    g.rotation.x = rx;
    body.add(g);
    const ring = new Bag();
    ring.add(duct, at(0, 0, 0), '#141b20', '#39464e');
    for (const a of [0, QUARTER]) {
      ring.add(rbox(0.18, 0.014, 0.016, 0.004, 1), at(0, -0.045, 0, 0, a), '#39464e');
    }
    if (rx === 0) {
      ring.add(rbox(0.1, 0.05, 0.1, 0.02, 1), at(-Math.sign(x) * 0.12, 0, 0), RED, RED2);
    }
    ring.build(g, dark);
    const screw = new THREE.Group();
    const blades = new Bag();
    blades.add(turned([[0, -0.02], [0.022, -0.02], [0.022, 0.02], [0.01, 0.036], [0, 0.038]], 12), at(0, 0, 0), '#cfd8db');
    for (let i = 0; i < 3; i++) {
      const a = i * Math.PI * 2 / 3;
      blades.add(rbox(0.064, 0.008, 0.04, 0.003, 1), at(Math.cos(a) * 0.046, 0, Math.sin(a) * 0.046, 0, -a).multiply(at(0, 0, 0, 0.6)), '#e8eeee');
    }
    blades.build(screw, dark);
    g.add(screw);
    props.push({ screw, k, lift: rx === 0, v: 0 });
  }

  // ---- the face: a brow, two lamps and the camera between them ----
  const face = new THREE.Group();
  face.position.set(0, -0.02, -0.42);
  body.add(face);
  const F = new Bag();
  F.add(rbox(0.6, 0.05, 0.1, 0.02, 2), at(0, 0.085, 0.01), DARK, '#33414a');
  const can = turned([[0, 0.13], [0.06, 0.13], [0.078, 0.1], [0.088, 0], [0.1, -0.012], [0.1, -0.034], [0.082, -0.034], [0.078, -0.012], [0, -0.01]], 28);
  const lens = new THREE.MeshBasicMaterial({ color: '#dfe9ea' });
  const disc = (r, x, y, z, m) => {
    const o = new THREE.Mesh(new THREE.CircleGeometry(r, 28), m);
    o.position.set(x, y, z);
    o.rotation.y = Math.PI;
    face.add(o);
    return o;
  };
  for (const s of [-1, 1]) {
    F.add(can, at(s * 0.215, 0, -0.04, QUARTER), '#4a5962', '#1a2227');
    F.add(rbox(0.03, 0.1, 0.05, 0.01, 1), at(s * 0.215, 0.075, 0), STEEL);
    disc(0.079, s * 0.215, 0, -0.066, lens);
    F.add(new THREE.TorusGeometry(0.05, 0.006, 8, 24), at(s * 0.215, 0, -0.068), '#9fb0b8');
  }
  F.add(turned([[0, 0.12], [0.075, 0.12], [0.105, 0.08], [0.112, 0.012], [0.122, 0], [0.122, -0.022], [0.1, -0.022], [0.1, 0], [0, 0]], 30), at(0, -0.01, -0.02, QUARTER), '#3b4850', '#10171b');
  F.add(turned([[0, 0.02], [0.062, 0.02], [0.066, -0.035], [0.05, -0.048], [0.046, -0.03], [0, -0.03]], 24), at(0, -0.01, -0.04, QUARTER), '#0a1013', '#2a353c');
  F.build(face, painted(0.35, 0.4));
  disc(0.044, 0, -0.01, -0.078, plain('#2b86bd', 0.12, 0.3));
  disc(0.021, 0, -0.01, -0.08, new THREE.MeshBasicMaterial({ color: '#04080b' }));
  disc(0.0135, 0.034, 0.03, -0.121, new THREE.MeshBasicMaterial({ color: new THREE.Color('#e8fbff').multiplyScalar(1.5) }));
  const led = new THREE.Mesh(rbox(0.05, 0.02, 0.014, 0.005, 1), new THREE.MeshBasicMaterial({ color: new THREE.Color('#3de39a').multiplyScalar(1.7) }));
  led.position.set(0, 0.235, -0.452);
  body.add(led);

  // ---- the arm, folded under the chin ----
  const arm = new Bag();
  const fold = at(0.2, -0.235, -0.4, -0.29, 0.6);
  const second = fold.clone().multiply(at(0, 0, -0.27, 0.12, 1.45));
  for (const [M, l, w] of [[fold, 0.27, 0.06], [second, 0.21, 0.05]]) {
    arm.add(rbox(w, w * 1.15, l, w * 0.28, 2), M.clone().multiply(at(0, 0, -l / 2)), '#c4ced2', '#eef3f3');
    arm.add(rod(w * 0.72, w * 0.72, 18), M.clone().multiply(at(0, 0, 0, 0, 0, QUARTER, [1, w * 1.5, 1])), DARK, '#33414a');
    arm.add(rod(w * 0.3, w * 0.3, 12), M.clone().multiply(at(0, 0, 0, 0, 0, QUARTER, [1, w * 1.62, 1])), RED2);
  }
  for (const s of [-1, 1]) {
    arm.add(rbox(0.018, 0.034, 0.1, 0.006, 2), second.clone().multiply(at(s * 0.028, 0, -0.28, 0, -s * 0.3)), RED, RED2);
  }
  arm.build(body, painted(0.34, 0.35));

  group.name = 'Grebe';
  place.scene.add(group);
  place.light.live(group, { size: [0.72, 0.95], dark: 0.5, lift: 1.5, on: () => 0.04 });
  water.wet(group);

  const cold = new THREE.Color('#8ea6ae').multiplyScalar(0.6);
  const bright = new THREE.Color('#ffeccd').multiplyScalar(3);
  let want = 0, power = 0;
  const me = {
    group, body, face, eye: new THREE.Vector3(), tail: new THREE.Vector3(),
    spin(v) { want = v; },
    lean(roll, pitch) { body.rotation.set(-pitch, 0, -roll); },
    lamps(k) { power = k; },
    update(dt) {
      for (const p of props) {
        p.v += (want * 34 + 1.4 - p.v) * Math.min(1, dt * 4);
        p.screw.rotation.y += p.v * dt * p.k * (p.lift ? 0.7 : 1);
      }
      lens.color.copy(cold).lerp(bright, power);
      group.updateMatrixWorld(true);
      me.eye.set(0, -0.01, -0.16).applyMatrix4(face.matrixWorld);
      me.tail.set(0, 0.54, 0.22).applyMatrix4(body.matrixWorld);
    },
  };
  me.update(0);
  return me;
}
