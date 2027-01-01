// studio.js: the first piece of the free play, at the Showcase Table in the evening (BLENDER-BUILD.md 5.2; levels/7).
//
// The child takes a brush from a pot of colour, or a roll of wrap, and touches the Helper Hand with it: the colour or the wrap spreads from the very
// place that was touched. With nothing held, the hand follows the pointer on its jointed arm. At the cup it turns, closes round it until every
// finger touches, and lifts it. Each drag also works as a click and then a click.
//
// Everything stands in a group on the table top whose own x runs to the right of the picture and whose z comes towards the child.
// No word is shown. Nothing here adds a light or a shadow: each live thing takes the light of the place and has a soft patch under it.
import { THREE, cam, canvas } from '../../../level-kit/stage.js';
import { every, grip, holding, over, spring } from '../../../careers-chapter/shell/feel.js';
import * as S from '../../../careers-chapter/shell/sound.js';
import { helperHand, roundBox } from './hand.js';
import { finish } from './finish.js';

const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const mix = (a, b, k) => a + (b - a) * k;
const SIZE = 0.34;                                   // how long the hand is, in metres
const PLATE = '#ffdf3d';                             // the yellow of what can be pressed. Nothing else here is yellow

// the twelve pots of the brief: teal, sky blue, navy, leaf green, mint, coral, berry, plum, lilac, white, charcoal, copper-brown
export const COLOURS = {
  teal: '#138f8a', sky: '#3f9fe0', navy: '#22407e', leaf: '#4a9a46', mint: '#93d8b4', coral: '#ee6a50', berry: '#b32756', plum: '#70346a', lilac: '#a98fd8',
  white: '#f4f0e8', charcoal: '#33373f', copper: '#a8623a',
};
export const ROLLS = [['metal', -0.84], ['pearl', -0.66], ['cork', 0.68], ['woven', 0.86]];
const WRIST = V(0, 0.3, 0);                          // where the hand waits
const CUP = V(0.37, 0, 0.16);
const CUP_R = 0.043;
const BASE = V(0, 0.07, -0.42);                      // the foot of the arm, behind the hand
const ARM = [0.54, 0.54];                            // long enough for the cup at the far end of its way
const HOLD = 0.078;                                  // how high on the cup the palm lies: lower, and the side of the hand would go into the table

S.register({
  single: {
    'ht-brush': (e, o) => { e.noise({ d: 0.34, a: 0.05, f: 1500, to: 2600, q: 0.7, v: 0.1 * (o.hard ?? 1), colour: 'pink' }); e.noise({ at: 0.06, d: 0.2, a: 0.05, f: 700, q: 0.8, v: 0.05 }); },
    'ht-bloom': (e, o) => { [0, 4, 7, 11].forEach((n, i) => e.fm({ at: i * 0.07, f: (o.f || 330) * 2 ** (n / 12), ratio: 2, depth: 0.35, d: 1.1, v: 0.045, out: { wet: 1.4 } })); },
    'ht-wrap': (e) => { for (let i = 0; i < 7; i++) e.noise({ at: i * 0.055, d: 0.05, a: 0.006, f: 900 + i * 190, q: 1.3, v: 0.11 }); },
    'ht-close': (e) => { for (let i = 0; i < 4; i++) e.struck({ at: i * 0.035, f: 720 - i * 60, notes: [1, 2.7], d: 0.05, v: 0.07 }); },
  },
});

export function studio(place, stage, { at = [0, 0.8, 0.6], turn = Math.PI, people = {} } = {}) {
  const top = at[1];
  const G = new THREE.Group();
  G.position.set(...at);
  G.rotation.y = turn;
  place.scene.add(G);
  G.updateWorldMatrix(true, false);
  const paint = (c, rough = 0.35, metal = 0, coat = 0.5) => new THREE.MeshPhysicalMaterial({ color: c, roughness: rough, metalness: metal, clearcoat: metal ? 0 : coat, clearcoatRoughness: 0.1 });
  const steel = paint('#c3c7cd', 0.24, 1);
  const brass = paint('#c89a62', 0.28, 1);
  const shellWhite = paint('#efebe3', 0.38);
  const dark = paint('#2a2f38', 0.5);
  const oak = paint('#b07c4c', 0.55, 0, 0.25);
  const mesh = (parent, geometry, material, x = 0, y = 0, z = 0) => {
    const m = new THREE.Mesh(geometry, material);
    m.position.set(x, y, z);
    parent.add(m);
    return m;
  };
  const rod = (a, b, h, n = 40) => new THREE.CylinderGeometry(a, b, h, n);
  const lathe = (rows, n = 56) => new THREE.LatheGeometry(rows.map(([r, y]) => new THREE.Vector2(r, y)), n);
  const plateMaterial = () => new THREE.MeshPhysicalMaterial({ color: PLATE, roughness: 0.42, clearcoat: 0.5, emissive: PLATE, emissiveIntensity: 0.16 });
  const live = (thing, more) => place.light.live(thing, { on: top, ...more });

  // ---- the hand on its jointed arm --------------------------------------------------------------------------------------------------------
  const H = helperHand({ scale: SIZE });
  G.add(H.root);
  const arm = new THREE.Group();
  G.add(arm);
  const foot = new THREE.Group();
  foot.position.set(BASE.x, 0, BASE.z);
  G.add(foot);
  mesh(foot, lathe([[0, 0], [0.13, 0], [0.135, 0.006], [0.135, 0.022], [0.125, 0.03], [0.07, 0.034], [0.06, 0.06], [0, 0.06]]), shellWhite);
  mesh(foot, new THREE.TorusGeometry(0.128, 0.0045, 10, 64), brass, 0, 0.029, 0).rotation.x = Math.PI / 2;
  const links = ARM.map((long, i) => {
    const g = new THREE.Group();
    const w = i ? 0.044 : 0.056;
    mesh(g, roundBox(w, long * 0.78, w * 0.85, 4, w * 0.3), shellWhite, 0, long / 2, 0);
    for (const s of [-1, 1]) mesh(g, rod(0.006, 0.006, long * 0.8, 14), steel, s * w * 0.66, long / 2, 0);
    for (const y of [long * 0.17, long * 0.83]) mesh(g, roundBox(w * 1.55, 0.018, w * 1.02, 2, 0.006), dark, 0, y, 0);
    arm.add(g);
    return g;
  });
  const joints = [0.046, 0.04, 0.033].map((r) => {
    const g = new THREE.Group();
    mesh(g, new THREE.SphereGeometry(r, 32, 22), dark);
    mesh(g, rod(r * 0.62, r * 0.62, r * 2.25, 32), brass).rotation.z = Math.PI / 2;
    arm.add(g);
    return g;
  });
  for (const thing of [H.root, arm, foot]) place.light.live(thing, { patch: false });
  place.light.patch(foot, { on: top, size: [0.27, 0.27], round: 1, dark: 0.8 });
  // the soft patch of the hand grows fainter as it rises
  const under = new THREE.Object3D();
  H.root.add(under);
  under.position.y = 0.25;
  place.light.patch(under, { on: top, size: [0.15, 0.12], round: 1, dark: 0.75, lift: 0.75 });

  // ---- the cup ------------------------------------------------------------------------------------------------------------------------------
  const cup = new THREE.Group();
  cup.position.copy(CUP);
  const china = paint('#2f7f9a', 0.16, 0, 1);
  const inside = paint('#f6f1e6', 0.2, 0, 1);
  mesh(cup, lathe([[0, 0.008], [CUP_R * 0.84, 0.008], [CUP_R * 0.95, 0.014], [CUP_R, 0.03], [CUP_R, 0.098], [CUP_R * 0.97, 0.102], [CUP_R * 0.93, 0.1]]), china);
  mesh(cup, lathe([[CUP_R * 0.93, 0.1], [CUP_R * 0.91, 0.03], [CUP_R * 0.8, 0.018], [0, 0.018]]), inside);
  const ear = mesh(cup, new THREE.TorusGeometry(0.024, 0.0062, 12, 28, Math.PI), china, 0.0, 0.055, CUP_R * 0.96);
  ear.rotation.set(0, -Math.PI / 2, -Math.PI / 2);
  const cupPlate = new THREE.Group();
  mesh(cupPlate, lathe([[0, 0], [0.05, 0], [0.058, 0.004], [0.06, 0.008], [0.056, 0.009], [0.046, 0.007], [0, 0.007]]), plateMaterial());
  cupPlate.position.copy(CUP);
  G.add(cup, cupPlate);
  live(cupPlate, { size: [0.125, 0.125], round: 1, dark: 0.55 });
  live(cup, { size: [0.085, 0.085], round: 1, dark: 0.85, lift: 0.7 });
  const cupMiddle = () => cup.position.clone().add(V(0, HOLD, 0));

  // ---- the pots of colour and the rolls of wrap ------------------------------------------------------------------------------------------------
  const things = [];
  const makePlate = (r) => mesh(new THREE.Group(), lathe([[0, 0], [r * 0.9, 0], [r, 0.004], [r, 0.009], [r * 0.95, 0.011], [r * 0.82, 0.008], [0, 0.008]]), plateMaterial()).parent;
  const potShape = lathe([[0, 0], [0.027, 0], [0.0315, 0.004], [0.034, 0.03], [0.0335, 0.046], [0.0352, 0.049], [0.0352, 0.053], [0.032, 0.054], [0.0305, 0.05], [0.0305, 0.04], [0, 0.04]], 44);
  const clay = paint('#f1ebe0', 0.28);
  Object.entries(COLOURS).forEach(([name, colour], i) => {
    const x = (i - 5.5) * 0.123;
    const g = makePlate(0.045);
    g.position.set(x, 0, 0.465 - 0.13 * x * x);
    const pot = new THREE.Group();
    pot.position.y = 0.008;
    mesh(pot, potShape, clay);
    const wet = mesh(pot, lathe([[0, 0.047], [0.014, 0.0465], [0.026, 0.0445], [0.0303, 0.0435]], 44), paint(colour, 0.14, 0, 1));
    mesh(pot, new THREE.TorusGeometry(0.0342, 0.0026, 10, 44), paint(colour, 0.3), 0, 0.03, 0).rotation.x = Math.PI / 2;
    g.add(pot);
    G.add(g);
    live(g, { size: [0.094, 0.094], round: 1, dark: 0.6 });
    things.push({ kind: 'pot', name, colour, g, moves: pot, wet, middle: V(0, 0.035, 0), hop: spring({ k: 300, c: 0.35 }) });
  });
  /** A shape outside the hand that wears one of the hand's finishes needs its own resting places, in lengths of the hand. */
  const worn = (g) => {
    const rest = g.attributes.position.clone();
    for (let i = 0; i < rest.count; i++) rest.setXYZ(i, rest.getX(i) / SIZE, rest.getY(i) / SIZE, rest.getZ(i) / SIZE);
    g.setAttribute('rest', rest);
    g.setAttribute('restN', g.attributes.normal.clone());
    return g;
  };
  for (const [wrap, x] of ROLLS) {
    const g = makePlate(0.064);
    g.position.set(x, 0, 0.2);
    const roll = new THREE.Group();
    roll.position.y = 0.009;
    const look = finish({ colour: H.finish.now.colour, wrap });
    mesh(roll, worn(rod(0.045, 0.045, 0.062, 56)), look.shell, 0, 0.033, 0);
    mesh(roll, rod(0.017, 0.017, 0.066, 28), oak, 0, 0.034, 0);
    mesh(roll, rod(0.011, 0.011, 0.068, 24), dark, 0, 0.034, 0);
    for (let k = 0; k < 4; k++) mesh(roll, new THREE.TorusGeometry(0.0215 + k * 0.006, 0.0007, 6, 48), dark, 0, 0.0642, 0).rotation.x = Math.PI / 2;
    g.add(roll);
    G.add(g);
    live(g, { size: [0.13, 0.13], round: 1, dark: 0.65 });
    things.push({ kind: 'roll', name: wrap, wrap, g, moves: roll, look, middle: V(0, 0.04, 0), hop: spring({ k: 300, c: 0.35 }) });
  }

  // ---- the brush and the ribbon, which are only there while they are held ------------------------------------------------------------------------
  const brush = new THREE.Group();
  const bristle = paint('#ffffff', 0.25, 0, 1);
  mesh(brush, lathe([[0, 0], [0.005, 0.004], [0.0115, 0.02], [0.0115, 0.034], [0, 0.034]], 28), bristle);
  mesh(brush, rod(0.0088, 0.0115, 0.028, 28), steel, 0, 0.047, 0);
  mesh(brush, lathe([[0.0085, 0.06], [0.0105, 0.085], [0.006, 0.15], [0.0045, 0.215], [0, 0.22]], 24), oak);
  brush.rotation.set(0.62, 0, -0.5);
  brush.visible = false;
  G.add(brush);
  place.light.live(brush, { patch: false });
  const STEPS = 30;
  const ribbonShape = new THREE.BufferGeometry();
  const row = (n) => new THREE.BufferAttribute(new Float32Array(STEPS * 2 * n), n);
  for (const [name, n] of [['position', 3], ['normal', 3], ['uv', 2], ['rest', 3], ['restN', 3]]) ribbonShape.setAttribute(name, row(n));
  ribbonShape.setIndex(Array.from({ length: STEPS - 1 }, (_, i) => [i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2]).flat());
  const ribbonLook = finish({ wrap: 'cork' });
  ribbonLook.shell.side = THREE.DoubleSide;
  const ribbon = new THREE.Mesh(ribbonShape, ribbonLook.shell);
  ribbon.frustumCulled = false;
  ribbon.visible = false;
  G.add(ribbon);
  place.light.live(ribbon, { patch: false });
  let trail = [];

  // ---- the pointer ------------------------------------------------------------------------------------------------------------------------------
  const ray = new THREE.Raycaster();
  const pointer = { x: 0, y: 0, here: false, since: 0 };
  const plane = new THREE.Plane();
  const aimRay = (p) => {
    const r = canvas.getBoundingClientRect();
    ray.setFromCamera(new THREE.Vector2((p.x - r.left) / r.width * 2 - 1, 1 - (p.y - r.top) / r.height * 2), cam);
    return ray;
  };
  /** The place under the pointer on an upright sheet this far towards the child, in the axes of the table. */
  const onSheet = (p, z) => {
    const normal = V(0, 0, 1).transformDirection(G.matrixWorld);
    plane.setFromNormalAndCoplanarPoint(normal, G.localToWorld(V(0, 0, z)));
    const hit = aimRay(p).ray.intersectPlane(plane, V());
    return hit ? G.worldToLocal(hit) : null;
  };
  const onPage = (local) => {
    const v = G.localToWorld(local.clone()).project(cam);
    const r = canvas.getBoundingClientRect();
    return { x: r.left + (v.x + 1) / 2 * r.width, y: r.top + (1 - v.y) / 2 * r.height };
  };
  const far = (p, local) => {
    const q = onPage(local);
    return Math.hypot(q.x - p.x, q.y - p.y);
  };
  addEventListener('pointermove', (e) => {
    Object.assign(pointer, { x: e.clientX, y: e.clientY, here: true, since: 0 });
  }, { passive: true });
  addEventListener('pointerdown', () => { S.onReady(() => { motor = motor || S.voice('motor', { kind: 'servo', under: false }); }); });

  // ---- what the hand does -----------------------------------------------------------------------------------------------------------------------
  const pos = [0, 1, 2].map((i) => spring({ value: WRIST.getComponent(i), k: 150, c: 0.82 }));
  const lean = spring({ k: 70, c: 0.28 });
  const grasp = spring({ value: 0, k: 130, c: 0.9 });               // 0: the hand stands up; 1: it lies on its side, ready to hold
  const close = spring({ value: 0, k: 200, c: 0.9 });               // 0: open; 1: closed as far as the cup lets it
  const squeeze = spring({ value: 0, k: 200, c: 0.7 });
  let motor = null;
  let held = null;                                                  // what the child holds: a pot, a roll, or the cup
  let carried = false;                                              // the cup is in the hand
  let cupHome = CUP.clone();
  let painted = 0;
  let lifts = 0;
  let clock = 0;
  // where the cup lies in the palm, in the axes of the hand, and how far each finger closes round it
  const inPalm = V(0, 0.4, 0.084 + CUP_R / SIZE + 0.006);
  G.updateWorldMatrix(true, true);
  const fitted = H.fit({ at: inPalm.toArray(), axis: [1, 0, 0], r: CUP_R / SIZE });
  const fromCup = V(-inPalm.y, 0, inPalm.z).multiplyScalar(SIZE);    // the cup seen from the wrist when the hand lies on its side

  const touchHand = (p) => {
    const hits = aimRay(p).intersectObjects(H.meshes, false);
    return hits[0] || null;
  };

  /** The colour or the wrap comes to the hand, from the place that was touched. */
  function dress(hit) {
    const from = H.touch(hit);
    const new_ = held.kind === 'pot' ? { colour: held.colour } : { wrap: held.wrap };
    if (!H.finish.spread({ ...new_, from })) return;
    painted++;
    H.glad = 0.8;
    squeeze.v += 2.4;
    S.play(held.kind === 'pot' ? 'ht-brush' : 'ht-wrap', { material: 'cloth' });
    S.play('ht-bloom', { f: 262 + (painted * 5 % 12) * 16 });
    if (held.kind === 'pot') for (const t of things) if (t.look) t.look.spread({ colour: held.colour, from: [0, 0.1, 0], seconds: 1.1 });
    for (const who of Object.values(people)) if (Math.random() < 0.6) who.nod();
  }

  /** What is under the pointer: a pot, a roll or the cup. */
  const seek = (p) => {
    let best = null;
    for (const t of things) {
      const d = far(p, t.g.position.clone().add(t.middle));
      if (d < (t.kind === 'pot' ? 34 : 46) && (!best || d < best.d)) best = { d, t };
    }
    const d = far(p, cupMiddle());
    if (d < 62 && (!best || d < best.d)) best = { d, t: { kind: 'cup', name: 'cup' } };
    return best && { rank: 0.2 + best.d / 1e4, t: best.t };
  };

  let near = null;
  const G1 = grip({
    name: 'studio',
    over: (p) => seek(p),
    hover(what) {
      const t = what && what.t;
      if (t && t !== near && t.hop) {
        t.hop.v += 0.9;
        S.play('near');
      }
      near = t;
    },
    take(p, what) {
      held = what.t;
      if (stage.cur) stage.cur.still = true;
      if (held.kind === 'cup') {
        // the fingers close only when the palm has come to the cup; see the step below
        grasp.to = 1;
        dropping = null;
        held.at = clock;
        return;
      }
      S.play('pick', { material: held.kind === 'pot' ? 'glass' : 'card' });
      trail = [];
      if (held.kind === 'pot') {
        bristle.color.set(held.colour);
        brush.visible = true;
        held.hop.v += 0.5;
      } else {
        ribbonLook.now = { colour: '', wrap: '' };
        ribbonLook.spread({ colour: H.finish.now.colour, wrap: held.wrap, from: [0, 0, 0], seconds: 0.01 });
      }
      moveTool(p);
    },
    move(p) {
      Object.assign(pointer, { x: p.x, y: p.y, here: true, since: 0 });
      if (held && held.kind !== 'cup') moveTool(p);
    },
    drop() {
      const t = held;
      held = null;
      if (t.kind === 'cup') {
        putDown();
        return;
      }
      brush.visible = false;
      if (t.home) {
        t.was = t.moves.position.clone();
        t.back = 1;
      }
      t.hop.v -= 0.8;
      trail = [];
      S.play('put', { material: t.kind === 'pot' ? 'glass' : 'card', soft: true });
    },
  });

  /** The brush or the roll goes with the pointer. Where it is over the hand, its tip lies on the hand. */
  function moveTool(p) {
    const hit = touchHand(p);
    const q = hit ? G.worldToLocal(hit.point.clone()) : onSheet(p, 0.12);
    if (!q) return;
    if (held.kind === 'pot') {
      brush.position.copy(q).add(V(0, 0, 0.004));
    } else {
      held.home = held.home || held.moves.position.clone();
      const own = held.g.worldToLocal(G.localToWorld(q.clone().add(V(0, -0.03, hit ? 0.05 : 0))));
      held.moves.position.copy(own);
      held.moves.rotation.y -= 0.05;
      const last = trail[0];
      if (!last || last.distanceTo(q) > 0.008) trail.unshift(q.clone());
    }
    if (hit) dress(hit);
  }

  function putDown() {
    if (!carried) {                                                 // the child let go before the hand had reached the cup
      close.to = 0;
      grasp.to = 0;
      return;
    }
    dropping = { from: cup.position.clone(), t: 0 };
  }
  let dropping = null;

  // ---- one step of the movement -------------------------------------------------------------------------------------------------------------------
  const target = WRIST.clone();
  const euler = new THREE.Euler();
  let wave = 0;
  const run = every((dt) => {
    clock += dt;
    pointer.since += dt;
    let goal = target.copy(WRIST);
    let lift = 0;
    if (held && held.kind === 'cup') {
      if (!carried) goal.copy(cupMiddle()).sub(fromCup);
      const there = pos.every((s, i) => Math.abs(goal.getComponent(i) - s.value) < 0.008) && grasp.value > 0.96;
      if (!carried && there && !close.to) {
        close.to = 1;
        S.play('ht-close');
      }
      if (!carried && there && close.value > 0.95) {
        carried = true;
        held.at = clock - 0.55;
        lifts++;
        H.glad = 1.2;
        S.play('snap', { material: 'glass' });
        for (const who of Object.values(people)) who.mood('delight');
      }
      if (carried) {
        const q = onSheet(pointer, 0.16) || cupMiddle();
        // the first lift is the hand's own, so that a click alone already shows the cup in the air
        lift = Math.min(0.13, Math.max(0, clock - held.at - 0.55) * 0.2);
        goal.set(clamp(q.x, -0.5, 0.56), clamp(Math.max(q.y, HOLD + lift), HOLD, 0.52), 0.16).sub(fromCup);
      }
    } else if (dropping) {
      dropping.t += dt;
      const x = clamp(dropping.from.x, -0.5, 0.55);
      // not on the plate of a roll, and behind the row of pots
      goal.set(x, HOLD, CUP.z).sub(fromCup);
      const low = Math.abs(cup.position.y) < 0.003 && Math.abs(pos[1].v) < 0.05;
      if (low || dropping.t > 2.5) {
        carried = false;
        dropping = null;
        cup.position.y = 0;
        cup.rotation.set(0, 0, 0);
        cupHome.copy(cup.position);
        close.to = 0;
        setTimeout(() => { if (!held) grasp.to = 0; }, 200);
        S.play('put', { material: 'glass', heavy: 1.2 });
        for (const who of Object.values(people)) who.mood('smile');
      }
    } else if (!held && pointer.here && pointer.since < 5) {
      // the palm goes where the pointer is, and stays behind the pots
      const q = onSheet(pointer, 0.04);
      if (q) goal.set(clamp(q.x, -0.62, 0.62), clamp(q.y - 0.3 * SIZE, 0.16, 0.56), 0);
      const d = far(pointer, cupMiddle());
      const k = clamp(1 - (d - 50) / 90, 0, 1);
      grasp.to = k * 0.55;
      if (k > 0) goal.lerp(cupMiddle().sub(fromCup).add(V(0.07, 0.05, -0.03)), k * 0.8);
    } else if (!held) {
      // nothing is asked of it: it waves slowly, so that there is something to answer
      grasp.to = 0;
      wave = clock;
      goal.x = Math.sin(clock * 0.5) * 0.05;
      goal.y += Math.sin(clock * 0.9) * 0.012;
    }
    const heavy = carried ? 0.55 : 1;
    pos.forEach((s, i) => {
      s.to = goal.getComponent(i);
      s.k = (held && held.kind === 'cup' && !carried ? 190 : 150) * heavy;
      s.step(dt);
    });
    pos[1].value = Math.max(pos[1].value, 0.03);
    grasp.step(dt);
    close.step(dt);
    squeeze.step(dt);
    lean.to = clamp(-pos[0].v * 0.34, -0.5, 0.5) * (carried ? 0.3 : 1) + (!held && pointer.since >= 5 ? Math.sin(clock * 3.2) * 0.3 : 0);
    lean.step(dt);
    for (const t of things) {
      t.hop.step(dt);
      if (t !== held && t.back > 0) {
        // a roll that was let go flies home
        t.back = Math.max(0, t.back - dt * 3.6);
        t.moves.position.copy(t.home).lerp(t.was, t.back * t.back);
      } else if (t !== held) t.moves.position.y = (t.kind === 'pot' ? 0.008 : 0.009) + Math.max(0, t.hop.value) * 0.6;
      if (t.look) t.look.tick(dt);
    }
    ribbonLook.tick(dt);
  });

  const quat = new THREE.Quaternion();
  const up = V(0, 1, 0);
  const wristAt = V();
  /** Puts every part where the last step says. It comes once before each picture. */
  const draw = place.every((t, since) => {
    const g = clamp(grasp.value, 0, 1);
    H.root.position.set(pos[0].value, pos[1].value, pos[2].value);
    euler.set(clamp(pos[1].v * 0.16, -0.25, 0.25) * (1 - g), (1 - g) * (-pos[0].value * 0.5), g * Math.PI / 2 + lean.value * (1 - g * 0.8));
    H.root.rotation.copy(euler);
    // the fingers: loose and a little behind the movement, or closed round the cup
    const loose = (i) => 0.06 + 0.05 * Math.sin(t * 0.9 + i * 0.5) + clamp(Math.abs(pos[0].v) * 0.06, 0, 0.14) * (1 + i * 0.3) + clamp(-pos[1].v * 0.1, -0.03, 0.16) + Math.max(0, squeeze.value);
    const c = clamp(close.value, 0, 1);
    const getting = g * 0.16;
    H.pose({
      curl: fitted.curl.map((most, i) => mix(clamp(loose(i) + getting * 0.4, 0, 0.9), most, c)),
      thumb: mix(0.05 + Math.max(0, squeeze.value) * 0.6, fitted.thumb, c),
      spread: mix(0.6, 0.12, Math.max(g, c)),
    });
    H.tick(t, since);
    if (carried) {
      H.root.updateMatrix();
      const q = inPalm.clone().applyMatrix4(H.root.matrix);
      cup.position.copy(q).sub(V(0, HOLD, 0));
      if (cup.position.y < 0.0005) cup.position.y = 0;
      cup.rotation.set(clamp(pos[2].v * 0.1, -0.1, 0.1), 0, lean.value * 0.35);
    }
    // the plate stays where the cup stood, and comes along when the cup is put down somewhere else
    cupPlate.position.lerp(cupHome, 1 - Math.exp(-since * 9));
    // the arm: two lengths from its foot to the wrist, with the elbow up and behind
    H.root.updateMatrix();
    wristAt.set(0, -0.2, 0).applyMatrix4(H.root.matrix);
    const way = wristAt.clone().sub(BASE);
    const long = clamp(way.length(), 0.12, ARM[0] + ARM[1] - 0.004);
    way.normalize();
    const cos = clamp((ARM[0] ** 2 + long ** 2 - ARM[1] ** 2) / (2 * ARM[0] * long), -1, 1);
    const pole = V(0.25, 0.5, -1);
    pole.addScaledVector(way, -pole.dot(way)).normalize();
    const elbow = BASE.clone().addScaledVector(way, ARM[0] * cos).addScaledVector(pole, ARM[0] * Math.sqrt(1 - cos * cos));
    const ends = [BASE, elbow, wristAt];
    links.forEach((l, i) => {
      l.position.copy(ends[i]);
      l.quaternion.copy(quat.setFromUnitVectors(up, ends[i + 1].clone().sub(ends[i]).normalize()));
      l.scale.y = ends[i + 1].distanceTo(ends[i]) / ARM[i];
    });
    joints.forEach((j, i) => j.position.copy(ends[i]));
    drawRibbon(since);
    if (motor) motor.set(clamp(Math.hypot(pos[0].v, pos[1].v) * 0.5 + Math.abs(grasp.v) * 0.08, 0, 1) * 0.55);
    for (const who of Object.values(people)) who.look(G.localToWorld(H.root.position.clone().add(V(0, 0.1, 0))).toArray());
  });

  /** The ribbon follows the roll, hangs a little, and is drawn in behind it. */
  function drawRibbon(dt) {
    let sum = 0;
    for (let i = 1; i < trail.length; i++) {
      sum += trail[i].distanceTo(trail[i - 1]);
      trail[i].y -= dt * 0.05 * Math.min(1, sum * 4);
      if (sum > 0.55) trail.length = i;
    }
    if (trail.length > 2 && !(held && held.kind === 'roll')) trail.pop();
    ribbon.visible = trail.length > 2;
    if (!ribbon.visible) return;
    const A = ribbonShape.attributes;
    const eye = G.worldToLocal(cam.position.clone());
    let run_ = 0;
    for (let i = 0; i < STEPS; i++) {
      const f = i / (STEPS - 1) * (trail.length - 1);
      const a = trail[Math.floor(f)];
      const b = trail[Math.min(trail.length - 1, Math.floor(f) + 1)];
      const p = a.clone().lerp(b, f % 1);
      const ahead = b.clone().sub(a);
      if (ahead.lengthSq() < 1e-9) ahead.copy(trail[trail.length - 1]).sub(trail[0]);
      const face = eye.clone().sub(p).normalize();
      const side = ahead.clone().cross(face).normalize();
      // it turns a little along its length, as a ribbon does, and ends in a point
      side.applyAxisAngle(ahead.normalize(), Math.sin(i * 0.35 + clock * 2) * 0.5);
      const w = 0.026 * Math.min(1, (STEPS - 1 - i) / 5);
      const n = side.clone().cross(ahead).normalize();
      if (i) run_ += p.distanceTo(V(A.position.getX(i * 2 - 2), A.position.getY(i * 2 - 2), A.position.getZ(i * 2 - 2)).add(V(A.position.getX(i * 2 - 1), A.position.getY(i * 2 - 1), A.position.getZ(i * 2 - 1))).multiplyScalar(0.5));
      for (const s of [0, 1]) {
        const k = i * 2 + s;
        const q = p.clone().addScaledVector(side, s ? w : -w);
        A.position.setXYZ(k, q.x, q.y, q.z);
        A.normal.setXYZ(k, n.x, n.y, n.z);
        A.uv.setXY(k, s, i / STEPS);
        A.rest.setXYZ(k, (s ? w : -w) / SIZE, run_ / SIZE, 0);
        A.restN.setXYZ(k, 0, 0, 1);
      }
    }
    for (const name of Object.keys(A)) A[name].needsUpdate = true;
  }

  // a click on the hand itself: it closes its fingers and opens them again
  canvas.addEventListener('click', (e) => {
    if (holding() || !touchHand({ x: e.clientX, y: e.clientY })) return;
    squeeze.v += 9;
    S.play('ht-close');
  });

  return {
    group: G, hand: H, cup,
    get state() { return { held: held && held.name, carried, painted, lifts, now: { ...H.finish.now }, cup: cup.position.toArray().map((v) => +v.toFixed(3)), wrist: pos.map((s) => +s.value.toFixed(3)), waiting: pointer.since >= 5, wave }; },
    /** For the play scripts: where each thing that can be taken is on the page, and the middle of the palm. */
    points() {
      const list = Object.fromEntries(things.map((t) => [t.name, onPage(t.g.position.clone().add(t.middle))]));
      list.cup = onPage(cupMiddle());
      list.palm = onPage(H.root.position.clone().add(V(0, 0.285 * SIZE, 0.03).applyEuler(H.root.rotation)));
      return list;
    },
    async near(yes) {
      if (!place.cameras.play || !place.cameras.lift) return;
      await over(1.3, (k) => place.view('play', 'lift', yes ? k * k * (3 - 2 * k) : 1 - k * k * (3 - 2 * k)));
    },
    remove() {
      run();
      G1.remove();
      if (motor) motor.stop();
      place.ticks = place.ticks.filter((f) => f !== draw);
      G.removeFromParent();
    },
  };
}
