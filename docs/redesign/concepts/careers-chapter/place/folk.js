// folk.js: the one maker of block people for games 19 to 24 (../BLENDER-BUILD.md, section 3).
//
//   const noor = person(place, LOOKS.noor, { at: [0, 0, 1], turn: 0.4 });
//   noor.look([2, 1.2, 0]);            the head and the eyes follow a place; null lets them wander
//   noor.reach('R', [0.4, 1.1, 0.5]);  a hand goes to a place and the elbow finds its own way; null lets the arm hang. { fast, turn } as third
//   noor.mood('smile');                calm, smile, laugh, delight, wonder, wince, talk
//   await noor.walk([[1, 2], [2, 0]], { speed: 1.1 });   walks over the floor from point to point
//   noor.sit(0.46);                    sits on something this high; noor.stand() stands up again
//   noor.nod();  noor.lean(0.3);  noor.hand('L') is the group at the palm, to hold a thing;  noor.hit is the unseen box for stage picks
//
// A look is a row of colours and a few words. Every game keeps its own table of looks; a look never holds a shape that only one pose can carry.
//   { skin, hair, top, sleeve, cuff, legs, boots, lip, wide: 0.95, tall: 0.9, style: 'long' | 'crop' | 'thin' | 'bun' | 'none', beard, bare, extra }
//   extra: more boxes, each [part, x, y, z, w, h, d, colour], on the part 'top', 'head', 'hips', 'handL', …
// A person is one shape that is drawn at once. Every box has a rounded edge of about one centimetre and one flat colour with a little uneven shine.
import { THREE } from '../../level-kit/stage.js';

const SPEED = +new URLSearchParams(typeof location === 'undefined' ? '' : location.search).get('speed') || 1;
const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const DOWN = V(0, -1, 0);

// the lengths of the limbs before the figure is scaled: a person is 2 units tall here, and tall: 0.9 makes 1.8
const UP = 0.285;
const LOW = 0.25;
const HAND = 0.07;
const THIGH = 0.4;
const SHIN = 0.48;
const HIP = THIGH + SHIN;

// ---- one box with rounded edges ----------------------------------------------------------------------------------------------------------

/** Adds a box to the long lists. rounds is how many steps the round of an edge has: 2 for a large box and 1 for a small one. */
function addBox(out, bone, [x, y, z], [w, h, d], colour, { r, rough = 0.52, coat = 0, turn } = {}) {
  const half = [w / 2, h / 2, d / 2];
  const edge = r ?? Math.min(0.014, Math.min(w, h, d) * 0.3);
  const rounds = Math.max(w, h, d) > 0.16 ? 2 : 1;
  const c = new THREE.Color(colour);
  const paint = [c.r, c.g, c.b].map((v) => Math.round(v ** (1 / 2.2) * 255));
  // the lines across a face: close together in the round of the edge, and none between
  const steps = (size) => {
    const near = Array.from({ length: rounds + 1 }, (_, i) => size - edge + edge * Math.tan(i / rounds * Math.PI / 4));
    return [...near.map((v) => -v).reverse(), ...near];
  };
  const tilt = turn ? new THREE.Quaternion().setFromEuler(new THREE.Euler(...turn)) : null;
  const p = V();
  const n = V();
  for (let axis = 0; axis < 3; axis++) {
    const a = (axis + 1) % 3;
    const b = (axis + 2) % 3;
    const across = steps(half[a]);
    const along = steps(half[b]);
    for (const side of [-1, 1]) {
      const first = out.position.length / 3;
      for (const v of along) {
        for (const u of across) {
          const q = [0, 0, 0];
          q[axis] = side * half[axis];
          q[a] = u;
          q[b] = v;
          const inner = q.map((value, i) => clamp(value, edge - half[i], half[i] - edge));
          n.set(q[0] - inner[0], q[1] - inner[1], q[2] - inner[2]).normalize();
          p.set(inner[0], inner[1], inner[2]).addScaledVector(n, edge);
          if (tilt) {
            p.applyQuaternion(tilt);
            n.applyQuaternion(tilt);
          }
          out.position.push(p.x + x + out.rest[bone].x, p.y + y + out.rest[bone].y, p.z + z + out.rest[bone].z);
          out.normal.push(n.x, n.y, n.z);
          out.paint.push(...paint, 255);
          out.surface.push(Math.round(rough * 255), 0, Math.round(coat * 255), 0);
          out.skinIndex.push(out.number[bone], 0, 0, 0);
          out.skinWeight.push(1, 0, 0, 0);
        }
      }
      const wide = across.length;
      for (let j = 0; j < along.length - 1; j++) {
        for (let i = 0; i < wide - 1; i++) {
          const k = first + j * wide + i;
          const quad = side > 0 ? [k, k + 1, k + wide + 1, k, k + wide + 1, k + wide] : [k, k + wide + 1, k + 1, k, k + wide, k + wide + 1];
          out.index.push(...quad);
        }
      }
    }
  }
  out.boxes.push({ bone, at: [x, y, z], size: [w, h, d], r: edge, turn: turn || [0, 0, 0], colour, rough, coat });
}

// ---- the figure ----------------------------------------------------------------------------------------------------------------------------

/** The parts that move, each with the part it hangs on and its place on it. */
function joints(look) {
  const W = look.wide ?? 0.95;
  const list = {
    hips: [null, [0, HIP, 0]],
    top: ['hips', [0, 0.04, 0]],
    head: ['top', [0, 0.665, 0.01]],
    mouth: ['head', [0, 0.095, 0.168]],
    open: ['head', [0, 0.095, 0.168]],
  };
  for (const [s, side] of [[-1, 'L'], [1, 'R']]) {
    list[`leg${side}`] = ['hips', [s * 0.115 * W, 0, 0]];
    list[`shin${side}`] = [`leg${side}`, [0, -THIGH, 0]];
    list[`up${side}`] = ['top', [s * (0.25 * W + 0.068), 0.555, 0]];
    list[`low${side}`] = ['top', [s * (0.25 * W + 0.068), 0.555 - UP, 0]];
    list[`hand${side}`] = ['top', [s * (0.25 * W + 0.068), 0.555 - UP - LOW, 0]];
    list[`eye${side}`] = ['head', [s * 0.083, 0.225, 0.168]];
    list[`brow${side}`] = ['head', [s * 0.083, 0.292, 0.168]];
    list[`lip${side}`] = ['head', [s * 0.058, 0.108, 0.168]];
  }
  return list;
}

const HAIR = {
  // each row: the middle of the box on the head, and its size
  long: [[0, 0.385, -0.012, 0.39, 0.1, 0.375], [0, 0.19, -0.15, 0.39, 0.36, 0.1], [-0.182, 0.2, -0.02, 0.035, 0.34, 0.22], [0.182, 0.2, -0.02, 0.035, 0.34, 0.22],
    [0.06, 0.345, 0.166, 0.25, 0.05, 0.03]],
  crop: [[0, 0.41, -0.01, 0.37, 0.09, 0.35], [0, 0.26, -0.145, 0.37, 0.24, 0.07]],
  thin: [[0, 0.27, -0.14, 0.372, 0.16, 0.08], [-0.178, 0.27, -0.05, 0.02, 0.12, 0.16], [0.178, 0.27, -0.05, 0.02, 0.12, 0.16]],
  bun: [[0, 0.395, -0.01, 0.385, 0.09, 0.365], [0, 0.25, -0.15, 0.38, 0.28, 0.08], [-0.182, 0.29, -0.03, 0.03, 0.16, 0.24], [0.182, 0.29, -0.03, 0.03, 0.16, 0.24],
    [0, 0.34, -0.24, 0.18, 0.18, 0.12]],
  none: [],
};
const BEARD = [[0, 0.035, 0.02, 0.372, 0.07, 0.318], [0, 0.05, 0.165, 0.2, 0.045, 0.018]];

/** Every box of a person, from the proportions of the Lantern Room's block people, which the owner chose. */
function build(look) {
  const W = look.wide ?? 0.95;
  const out = { position: [], normal: [], paint: [], surface: [], skinIndex: [], skinWeight: [], index: [], boxes: [], rest: {}, number: {} };
  const list = joints(look);
  Object.entries(list).forEach(([name, [parent, at]], i) => {
    out.number[name] = i;
    out.rest[name] = V(...at).add(parent ? out.rest[parent] : V());
  });
  const box = (bone, x, y, z, w, h, d, colour, more) => addBox(out, bone, [x, y, z], [w, h, d], colour, more);
  const cloth = { rough: 0.56, coat: 0.05 };
  const skin = { rough: 0.5 };
  const dark = '#15110f';

  // legs and boots
  for (const side of ['L', 'R']) {
    box(`leg${side}`, 0, -THIGH / 2 + 0.01, 0, 0.19 * W, THIGH + 0.04, 0.22, look.legs, cloth);
    box(`shin${side}`, 0, -0.165, 0, 0.186 * W, 0.37, 0.214, look.legs, cloth);
    box(`shin${side}`, 0, -SHIN + 0.07, 0.035, 0.2 * W, 0.14, 0.32, look.boots, { rough: 0.42, coat: 0.2 });
  }
  // body
  box('hips', 0, 0, 0, 0.43 * W, 0.14, 0.25, look.legs, cloth);
  box('top', 0, 0.31, 0, 0.5 * W, 0.62, 0.29, look.top, cloth);
  box('top', 0, 0.64, 0, 0.14, 0.09, 0.14, look.skin, skin);
  // head and face
  box('head', 0, 0.2, 0, 0.36, 0.4, 0.34, look.skin, skin);
  for (const side of ['L', 'R']) {
    box(`eye${side}`, 0, 0, 0, 0.058, 0.066, 0.012, dark, { rough: 0.22, coat: 0.4 });
    box(`brow${side}`, 0, 0, 0, 0.085, 0.02, 0.014, look.hair);
    box(`lip${side}`, 0, 0, 0, 0.022, 0.024, 0.012, look.lip);
  }
  box('mouth', 0, 0, 0, 0.1, 0.02, 0.012, look.lip);
  box('open', 0, 0, 0.001, 0.1, 0.055, 0.012, '#6e2530');
  box('open', 0, 0.016, 0.006, 0.084, 0.016, 0.008, '#f4f4f1');
  for (const [x, y, z, w, h, d] of HAIR[look.style || 'crop']) {
    box('head', x, y, z, w, h, d, look.hair, { rough: 0.6 });
  }
  if (look.beard) {
    for (const [x, y, z, w, h, d] of BEARD) {
      box('head', x, y, z, w, h, d, look.hair, { rough: 0.6 });
    }
  }
  // arms
  const sleeve = look.sleeve || look.top;
  for (const [s, side] of [[-1, 'L'], [1, 'R']]) {
    box(`up${side}`, 0, -0.12, 0, 0.135, 0.33, 0.15, sleeve, cloth);
    box(`low${side}`, 0, -0.1, 0, 0.122, 0.29, 0.13, look.bare ? look.skin : sleeve, look.bare ? skin : cloth);
    if (!look.bare) {
      box(`low${side}`, 0, -0.235, 0, 0.132, 0.04, 0.14, look.cuff || sleeve, cloth);
    }
    box(`hand${side}`, 0, -0.05, 0, 0.1, 0.13, 0.085, look.skin, skin);
    box(`hand${side}`, -s * 0.058, -0.03, 0.02, 0.03, 0.07, 0.04, look.skin, skin);
  }
  for (const [part, x, y, z, w, h, d, colour, more] of look.extra || []) {
    box(part, x, y, z, w, h, d, colour, more);
  }
  return { ...out, list };
}

/** Painted wood is never quite evenly shiny. The unevenness is fixed to the person and does not slide when the person moves. */
function unevenShine(shader) {
  shader.vertexShader = shader.vertexShader
    .replace('#include <common>', '#include <common>\nvarying vec3 vRest;')
    .replace('#include <begin_vertex>', '#include <begin_vertex>\nvRest = position;');
  shader.fragmentShader = shader.fragmentShader
    .replace('#include <common>', `#include <common>
      varying vec3 vRest;
      float restHash(vec3 p) {
        p = fract(p * vec3(0.1031, 0.1030, 0.0973));
        p += dot(p, p.yxz + 33.33);
        return fract((p.x + p.y) * p.z);
      }
      float restNoise(vec3 p) {
        vec3 i = floor(p), f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        vec4 low = vec4(restHash(i), restHash(i + vec3(1, 0, 0)), restHash(i + vec3(0, 1, 0)), restHash(i + vec3(1, 1, 0)));
        vec4 high = vec4(restHash(i + vec3(0, 0, 1)), restHash(i + vec3(1, 0, 1)), restHash(i + vec3(0, 1, 1)), restHash(i + vec3(1, 1, 1)));
        vec4 z = mix(low, high, f.z);
        vec2 y = mix(z.xy, z.zw, f.y);
        return mix(y.x, y.y, f.x);
      }`)
    .replace('#include <clearcoat_normal_fragment_begin>', `#include <clearcoat_normal_fragment_begin>
      roughnessFactor *= 0.82 + 0.4 * restNoise(vRest * 17.0);`);
}

// how each face looks: how wide the mouth is, how far its ends rise, how far it is open, how high the brows are, how they lean
const MOODS = {
  calm: [0.9, 0.2, 0, 0, 0.05], smile: [1, 1, 0, 0, 0.05], laugh: [1, 1, 1, 0.018, 0.05], delight: [1.25, 1.35, 0, 0.024, 0.05],
  talk: [0.72, 0.5, 0.6, 0, 0.05], wonder: [0.5, 0, 0.8, 0.018, 0.05], wince: [0.7, -0.7, 0, 0, -0.3],
};

// ---- a person in a place ------------------------------------------------------------------------------------------------------------------------

export function person(place, look, { at = [0, 0, 0], turn = 0, floor = 0, mood = 'smile' } = {}) {
  const made = build(look);
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(made.position, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(made.normal, 3));
  g.setAttribute('paint', new THREE.Uint8BufferAttribute(made.paint, 4, true));
  g.setAttribute('surface', new THREE.Uint8BufferAttribute(made.surface, 4, true));
  g.setAttribute('skinIndex', new THREE.Uint8BufferAttribute(made.skinIndex, 4));
  g.setAttribute('skinWeight', new THREE.Float32BufferAttribute(made.skinWeight, 4));
  g.setIndex(made.index);

  // the moving parts
  const bones = {};
  for (const [name, [parent, where]] of Object.entries(made.list)) {
    bones[name] = new THREE.Bone();
    bones[name].name = name;
    bones[name].position.set(...where);
    if (parent) {
      bones[parent].add(bones[name]);
    }
  }
  const root = new THREE.Group();
  root.position.set(...at);
  root.rotation.y = turn;
  const body = new THREE.Group();
  body.scale.setScalar(look.tall ?? 0.9);
  root.add(body);

  const material = new THREE.MeshPhysicalMaterial({ roughness: 0.5, clearcoat: 1, clearcoatRoughness: 0.12 });
  material.onBeforeCompile = unevenShine;
  material.customProgramCacheKey = () => 'block person';
  place.light.surface(material, { paint: true });
  const mesh = new THREE.SkinnedMesh(g, material);
  mesh.frustumCulled = false;
  body.add(bones.hips, mesh);
  body.updateMatrixWorld(true);
  mesh.bind(new THREE.Skeleton(Object.values(bones)));
  place.scene.add(root);

  // the unseen box by which a person is pressed
  const hit = new THREE.Mesh(new THREE.BoxGeometry(0.75, 1.95, 0.6), new THREE.MeshBasicMaterial({ visible: false }));
  hit.position.y = 0.98;
  body.add(hit);

  // a soft patch under each foot, and a wide faint one under the whole person
  const soles = ['L', 'R'].map((side) => {
    const sole = new THREE.Object3D();
    sole.position.set(0, -SHIN, 0.035);
    bones[`shin${side}`].add(sole);
    place.light.patch(sole, { on: floor, size: [0.22, 0.35], round: 0.4, dark: 0.85, lift: 0.2 });
    return sole;
  });
  const wide = new THREE.Object3D();
  root.add(wide);
  const under = place.light.patch(wide, { on: floor, size: [0.76, 0.66], round: 1, dark: 0.55, lift: 1 });

  // ---- what the person is doing ----
  const arms = Object.fromEntries([[-1, 'L'], [1, 'R']].map(([s, side]) => [side, { s, side, shoulder: bones[`up${side}`].position.clone(), to: null, now: null }]));
  const me = { root, body, bones, hit, mesh, look: null, name: look.name || '' };
  const state = { seen: null, mood, lean: 0, nod: 9, blink: 1 + Math.random() * 2, sit: 0, sitTo: 0, seat: 0.46, step: 0, going: 0, walkN: 0, phase: Math.random() * 6 };
  const v = V();
  const w = V();
  const q = new THREE.Quaternion();
  const inverse = new THREE.Matrix4();

  me.look = (p) => {
    state.seen = p ? V(...p) : null;
    return me;
  };
  me.reach = (side, p, { fast = false, turn: roll = 0 } = {}) => {
    const arm = arms[side];
    arm.to = p ? V(...(p.isVector3 ? p.toArray() : p)) : null;
    arm.fast = fast;
    arm.roll = roll;
    return me;
  };
  me.hand = (side) => bones[`hand${side}`];
  me.nod = () => {
    state.nod = 0;
    return me;
  };
  me.lean = (k) => {
    state.lean = k;
    return me;
  };
  me.sit = (height = 0.46) => {
    state.seat = height;
    state.sitTo = 1;
    return me;
  };
  me.stand = () => {
    state.sitTo = 0;
    return me;
  };
  me.mood = (name) => {
    const [width, rise, open, high, slope] = MOODS[name] || MOODS.calm;
    state.mood = name;
    bones.mouth.scale.set(open ? 0.001 : width, open ? 0.001 : 1, 1);
    bones.open.scale.set(open ? width : 0.001, open || 0.001, 1);
    for (const [s, side] of [[-1, 'L'], [1, 'R']]) {
      bones[`lip${side}`].position.set(s * 0.058 * width, 0.095 + 0.013 * rise, 0.168);
      bones[`lip${side}`].scale.setScalar(open ? 0.001 : 1);
      bones[`brow${side}`].position.y = 0.292 + high;
      bones[`brow${side}`].rotation.z = -s * slope;
    }
    return me;
  };

  /** Walks over the floor through the points [x, z]. The feet do not slide: the steps follow the way that is covered. */
  me.walk = (points, { speed = 1.1 } = {}) => {
    const turnN = ++state.walkN;
    state.way = points.map(([x, z]) => V(x, root.position.y, z));
    state.speed = speed;
    return new Promise((done) => {
      state.walked = () => {
        if (turnN === state.walkN) {
          state.way = null;
        }
        done(me);
      };
    });
  };
  me.stop = () => {
    if (state.way) {
      state.walked();
    }
    return me;
  };

  /** The shapes as they stand now, for folk.py, so that a still shows the same person in the same pose. */
  me.boxes = () => {
    root.updateMatrixWorld(true);
    return made.boxes.filter((b) => bones[b.bone].scale.x > 0.01).map((b) => {
      const own = new THREE.Matrix4().compose(V(...b.at), q.setFromEuler(new THREE.Euler(...b.turn)).clone(), V(1, 1, 1));
      return { ...b, matrix: bones[b.bone].matrixWorld.clone().multiply(own).transpose().elements.map((n) => +n.toFixed(6)) };
    });
  };

  // ---- how the parts move ----

  /** The hand goes to its place; the elbow bends down and outwards. */
  function setArm(arm, dt) {
    if (arm.to) {
      inverse.copy(bones.top.matrixWorld).invert();
      v.copy(arm.to).applyMatrix4(inverse);
    } else {
      const swing = Math.sin(state.step + (arm.s > 0 ? 0 : Math.PI)) * 0.26 * state.going;
      v.set(arm.s * 0.345, 0.555 - UP - LOW - 0.03, 0.06 + swing);
    }
    arm.now = arm.now || v.clone();
    arm.now.lerp(v, 1 - Math.exp(-dt * (arm.fast ? 26 : 8)));
    const way = w.copy(arm.now).sub(arm.shoulder);
    const lower = LOW + HAND;
    const far = clamp(way.length(), 0.12, UP + lower - 0.005);
    way.setLength(far);
    const dir = way.clone().normalize();
    const cos = clamp((UP * UP + far * far - lower * lower) / (2 * UP * far), -1, 1);
    const pole = V(arm.s * 0.6, -0.8, -0.6);
    pole.addScaledVector(dir, -pole.dot(dir)).normalize();
    const elbow = arm.shoulder.clone().addScaledVector(dir, UP * cos).addScaledVector(pole, UP * Math.sqrt(1 - cos * cos));
    const fore = arm.shoulder.clone().add(way).sub(elbow).normalize();
    const [upper, low, hand] = ['up', 'low', 'hand'].map((part) => bones[part + arm.side]);
    upper.quaternion.setFromUnitVectors(DOWN, elbow.clone().sub(arm.shoulder).normalize());
    low.position.copy(elbow);
    low.quaternion.setFromUnitVectors(DOWN, fore);
    hand.position.copy(elbow).addScaledVector(fore, LOW);
    hand.quaternion.copy(low.quaternion);
    if (arm.roll) {
      hand.quaternion.multiply(q.setFromAxisAngle(DOWN, arm.roll));
    }
  }

  function setLegs(dt) {
    state.sit += clamp(state.sitTo - state.sit, -dt * 2.2, dt * 2.2);
    const s = state.sit * state.sit * (3 - 2 * state.sit);
    const scale = body.scale.y;
    // sitting: the knee stands a shin's length above the floor, unless the seat is too low or too high for that
    const hipHigh = state.seat / scale + 0.075;
    const drop = Math.asin(clamp((hipHigh - SHIN) / THIGH, -0.6, 1));
    let lowest = Infinity;
    for (const [side, shift] of [['L', 0], ['R', Math.PI]]) {
      const swing = Math.sin(state.step + shift) * 0.42 * state.going;
      const bend = Math.max(0, Math.cos(state.step + shift)) * 0.85 * state.going;
      const leg = -swing - bend * 0.35;
      bones[`leg${side}`].rotation.x = leg * (1 - s) - (Math.PI / 2 - drop) * s;
      bones[`shin${side}`].rotation.x = bend * (1 - s) + (Math.PI / 2 - drop) * s;
      const foot = -THIGH * Math.cos(leg) - SHIN * Math.cos(leg + bend);
      lowest = Math.min(lowest, foot);
    }
    // the hips come down as far as the lower foot lets them, so a foot always stands exactly on the floor
    bones.hips.position.y = -lowest * (1 - s) + hipHigh * s;
  }

  function setHead(t, dt) {
    let yaw = Math.sin(t * 0.37 + state.phase) * 0.12;
    let pitch = Math.sin(t * 0.29 + state.phase) * 0.04;
    if (state.seen) {
      inverse.copy(bones.top.matrixWorld).invert();
      v.copy(state.seen).applyMatrix4(inverse).sub(bones.head.position);
      v.y -= 0.22;
      yaw = clamp(Math.atan2(v.x, v.z), -1.15, 1.15);
      pitch = clamp(-Math.atan2(v.y, Math.hypot(v.x, v.z)), -0.6, 0.7);
    }
    state.nod += dt;
    if (state.nod < 0.9) {
      pitch += Math.sin(state.nod / 0.9 * 12.57) * 0.13;
    }
    const k = 1 - Math.exp(-dt * 6);
    const head = bones.head.rotation;
    head.y += (yaw * 0.86 - head.y) * k;
    head.x += (clamp(pitch * 0.9, -0.45, 0.45 - bones.top.rotation.x) - head.x) * k;
    // blinking, and the eyes that go a little further than the head
    state.blink -= dt;
    if (state.blink < 0) {
      state.blink = 2.2 + Math.random() * 3.5;
    }
    for (const [s, side] of [[-1, 'L'], [1, 'R']]) {
      const eye = bones[`eye${side}`];
      eye.scale.y = state.blink < 0.12 ? 0.12 : 1;
      eye.position.x = s * 0.083 + clamp(yaw * 0.02, -0.012, 0.012);
    }
    if (state.mood === 'talk') {
      bones.open.scale.y = 0.3 + 0.6 * Math.abs(Math.sin(t * 8.5 + state.phase));
    }
  }

  function setWay(dt) {
    let moving = false;
    if (state.way) {
      const to = state.way[0];
      v.copy(to).sub(root.position).setY(0);
      const far = v.length();
      const turned = Math.atan2(v.x, v.z);
      const off = Math.atan2(Math.sin(turned - root.rotation.y), Math.cos(turned - root.rotation.y));
      if (far > 0.02) {
        root.rotation.y += off * (1 - Math.exp(-dt * 7));
      }
      // a person turns first and then walks
      const go = Math.min(far, state.speed * dt * clamp(1.4 - Math.abs(off), 0.05, 1) * Math.max(0.2, state.going));
      if (far > 1e-4) {
        root.position.addScaledVector(v, go / far);
      }
      state.step += go / (2 * HIP * body.scale.y * Math.sin(0.42)) * Math.PI;
      moving = true;
      if (far - go < 0.015) {
        state.way.shift();
        if (!state.way.length) {
          state.walked();
          moving = false;
        }
      }
    }
    state.going += clamp((moving ? 1 : 0) - state.going, -dt * 4, dt * 4);
  }

  me.tick = (t, since) => {
    const dt = Math.min(0.1, since * SPEED);
    setWay(dt);
    setLegs(dt);
    const breath = Math.sin(t * 1.7 + state.phase);
    bones.top.scale.set(1 + breath * 0.004, 1, 1 + breath * 0.01);
    bones.top.rotation.x = state.lean * 0.5 + state.going * 0.05;
    bones.top.rotation.y = Math.sin(state.step) * 0.08 * state.going;
    wide.position.y = 0;
    root.updateMatrixWorld(true);
    setHead(t, dt);
    setArm(arms.L, dt);
    setArm(arms.R, dt);
  };
  me.remove = () => {
    root.removeFromParent();
    under.remove();
    g.dispose();
    place.ticks = place.ticks.filter((f) => f !== me.tick);
  };
  me.soles = soles;
  me.mood(mood);
  // a person who is made in the middle of a level stands at once as it should
  me.tick(0, 1);
  place.every(me.tick);
  return me;
}
