// people.js: the block people in the Old Reading Room, one arrangement for each camera. The kit's view.html loads it with scene=<this file>, so that
// each camera can be judged with its people; the levels will place their own. ?people=none leaves the room empty, for the measurement against Cycles.
import { person } from '../../../careers-chapter/place/folk.js';
import { THREE } from '../../../level-kit/stage.js';
import { LOOKS } from './looks.js';
import { roundBox } from './hand.js';

/** Edie's powered chair, as a live thing. Nothing of it is cut away where an arm lies on it. */
export function poweredChair(place, { at = [0, 0, 0], turn = 0 } = {}) {
  const g = new THREE.Group();
  const paint = (c, r = 0.4, m = 0) => new THREE.MeshPhysicalMaterial({ color: c, roughness: r, metalness: m, clearcoat: m ? 0 : 0.4 });
  const plum = paint('#6b3f74', 0.5);
  const dark = paint('#2a2e36', 0.55);
  const steel = paint('#b9bcc2', 0.28, 1);
  const rubber = paint('#23252b', 0.8);
  const box = (w, h, d, x, y, z, m, r = 0.02) => {
    const o = new THREE.Mesh(roundBox(w, h, d, 2, Math.min(r, w / 2.1, h / 2.1, d / 2.1)), m);
    o.position.set(x, y, z);
    g.add(o);
    return o;
  };
  const wheel = (r, wide, x, y, z) => {
    const o = new THREE.Mesh(new THREE.TorusGeometry(r - wide / 2, wide / 2, 14, 40), rubber);
    const hub = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.62, r * 0.62, wide * 0.7, 32), steel);
    for (const m of [o, hub]) {
      m.position.set(x, y, z);
      g.add(m);
    }
    o.rotation.y = Math.PI / 2;
    hub.rotation.z = Math.PI / 2;
  };
  box(0.44, 0.2, 0.6, 0, 0.25, -0.04, dark, 0.05);                   // the motors and the battery
  box(0.46, 0.09, 0.46, 0, 0.42, 0.02, plum, 0.04);                  // the seat
  box(0.46, 0.56, 0.09, 0, 0.74, -0.25, plum, 0.04).rotation.x = -0.1;
  for (const s of [-1, 1]) {
    wheel(0.17, 0.07, s * 0.27, 0.17, -0.08);
    wheel(0.085, 0.05, s * 0.2, 0.085, 0.3);
    wheel(0.075, 0.045, s * 0.19, 0.075, -0.4);
    box(0.04, 0.2, 0.04, s * 0.27, 0.53, -0.06, steel, 0.01);
    box(0.07, 0.045, 0.34, s * 0.27, 0.645, 0.02, dark, 0.02);
  }
  box(0.05, 0.04, 0.09, 0.27, 0.685, 0.17, dark, 0.012);              // the joystick by her right hand
  const stick = new THREE.Mesh(new THREE.SphereGeometry(0.02, 18, 12), plum);
  stick.position.set(0.27, 0.73, 0.18);
  g.add(stick);
  box(0.34, 0.02, 0.2, 0, 0.1, 0.5, steel, 0.008);                    // the foot plate
  box(0.05, 0.3, 0.04, 0, 0.24, 0.38, steel, 0.01).rotation.x = -0.35;
  g.position.set(...at);
  g.rotation.y = turn;
  place.scene.add(g);
  place.light.live(g, { on: 0, size: [0.56, 0.8], dark: 0.75 });
  return g;
}

/** A person in the powered chair. */
function edieAt(place, x, z, turn) {
  poweredChair(place, { at: [x, 0, z], turn });
  return person(place, LOOKS.edie, { at: [x, 0, z], turn }).sit(0.47);
}

const SETS = {
  play: (p) => ({
    nia: person(p, LOOKS.nia, { at: [1.28, 0, 2.15], turn: Math.PI + 0.45 }).look([0, 1.15, 0.6]),
    paloma: person(p, LOOKS.paloma, { at: [-1.22, 0, 2.2], turn: Math.PI - 0.45 }).look([0, 1.15, 0.6]),
  }),
  table: (p) => ({
    nia: person(p, LOOKS.nia, { at: [-0.72, 0, -1.25], turn: 0.25 }).look([0, 1, 0.5]).reach('R', [-0.35, 0.86, -0.25]),
    paloma: person(p, LOOKS.paloma, { at: [0.12, 0, -1.5], turn: 0 }).look([0, 0.95, 0.5]),
    edie: edieAt(p, 1.12, -1.2, -0.45).look([0, 0.95, 0.5]),
  }),
  signal: (p) => ({
    edie: edieAt(p, -8.3, 5.35, Math.PI - 0.3).look([-7.4, 0.9, 4.4]).reach('R', [-7.95, 0.84, 4.75]),
    nia: person(p, LOOKS.nia, { at: [-5.85, 0, 5.4], turn: Math.PI + 0.5 }).look([-7.3, 1, 4.6]),
  }),
  build: (p) => ({
    paloma: person(p, LOOKS.paloma, { at: [-8.1, 0, -5.95], turn: -0.15 }).look([-9.5, 1, -4.9]).reach('R', [-8.35, 0.98, -5.3]),
    nia: person(p, LOOKS.nia, { at: [-11.1, 0, -5.9], turn: 0.3 }).look([-9.6, 1, -4.9]),
  }),
  pattern: (p) => ({
    dayo: person(p, LOOKS.dayo, { at: [1.05, 0, -5.05], turn: 0.1 }).sit(0.44).look([1.5, 0.6, -4.1]).reach('L', [0.95, 0.62, -4.55]),
    rowan: person(p, LOOKS.rowan, { at: [2.15, 0, -5.05], turn: -0.2 }).sit(0.44).look([1.6, 0.6, -4.1]),
  }),
  fitting: (p) => ({
    edie: person(p, LOOKS.edie, { at: [9.5, 0, -3.0], turn: Math.PI }).sit(0.44).look([9.9, 1.25, -5.4]),
    nia: person(p, LOOKS.nia, { at: [8.15, 0, -3.1], turn: Math.PI - 0.5 }).look([9.4, 1, -3.2]),
  }),
  home: (p) => ({ edie: edieAt(p, 14.55, -2.95, 2.2).look([15.5, 1, -4.4]) }),
  room: (p) => ({ ...SETS.table(p), ...Object.fromEntries(Object.entries(SETS.pattern(p))) }),
  wall: (p) => ({ nia: person(p, LOOKS.nia, { at: [0.5, 0, -6.1], turn: -0.9 }).look([-1, 1.8, -6.9]) }),
};
const FOR = { lift: 'play', 'signal-test': 'signal', 'build-test': 'build', 'pattern-near': 'pattern', 'fitting-try': 'fitting', 'wall-far': 'wall', out: 'play', door: 'room' };

export async function scene(place, stage, words) {
  if (words.get('people') === 'none') {
    Object.values(place.things).forEach((thing) => { thing.visible = false; });
    return {};
  }
  const camera = words.get('camera') || 'play';
  const set = camera.startsWith('home') ? 'home' : FOR[camera] || camera;
  return (SETS[set] || SETS.table)(place);
}

export const watchers = (place) => SETS.play(place);
