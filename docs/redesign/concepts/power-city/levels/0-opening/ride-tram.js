// The tram that the family rides in, for the journey and the arrival of the opening (BRIEF.md, "The journey" and "Arrival").
// The shared city's tram (city/things.js) has opaque windows, so the camera cannot sit inside it. This tram has the same colours and size
// (9 long along +x, 3 high: navy underframe, teal lower panels, cream window band, copper roof), but its windows are glass, it has an inside
// with benches and warm ceiling lights, and the family sit in it facing forward with Tilly at the front. It belongs to this level only; it could
// move into the shared city later (NOTES.md).
import { THREE } from '../../../level-kit/stage.js';
import { person, NAMED } from '../../city/people.js';

const M = (hex, o = {}) => { const m = new THREE.MeshLambertMaterial({ color: hex }); if (o.op) { m.transparent = true; m.opacity = o.op; m.depthWrite = false; } if (o.side) m.side = THREE.DoubleSide; return m; };
const G = (hex, k = 1) => new THREE.MeshBasicMaterial({ color: new THREE.Color(hex).multiplyScalar(k) });
const box = (p, x, y, z, w, h, d, mat, shadow = true) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat); m.position.set(x, y, z); m.castShadow = shadow; m.receiveShadow = true; p.add(m); return m; };
const NAVY = M('#24365e'), TEAL = M('#2a7f86'), CREAM = M('#efe4cc'), COPPER = M('#c8743f'), VERDI = M('#5fa58e'), IRON = M('#2a2a33'), WOOD = M('#7a5436'), SEAT = M('#9a4a2c');

export function rideTram(parent) {
  const root = new THREE.Group(); parent.add(root); const g = new THREE.Group(); root.add(g);
  // underframe, floor and wheels
  box(g, 0, 0.5, 0, 9, 0.5, 2.5, NAVY); box(g, 0, 0.79, 0, 8.8, 0.08, 2.4, WOOD, false);
  for (const x of [-3, 3]) for (const s of [-1, 1]) { const w = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.36, 0.2, 14), IRON); w.rotation.x = Math.PI / 2; w.position.set(x, 0.38, s * 1.0); g.add(w); }
  // the teal lower panels, thin, so that the inside is open
  for (const s of [-1, 1]) box(g, 0, 1.17, s * 1.27, 9, 0.76, 0.08, TEAL);
  for (const e of [-1, 1]) box(g, e * 4.46, 1.17, 0, 0.08, 0.76, 2.6, TEAL);
  box(g, 0, 1.58, 1.3, 9, 0.08, 0.06, COPPER, false); box(g, 0, 1.58, -1.3, 9, 0.08, 0.06, COPPER, false);
  // the cream pillars of the window band, and the glass
  for (const s of [-1, 1]) for (let i = 0; i <= 7; i++) box(g, -4.4 + i * (8.8 / 7), 2.22, s * 1.27, 0.16, 1.3, 0.1, CREAM);
  for (const e of [-1, 1]) for (const z of [-1.22, 1.22]) box(g, e * 4.44, 2.22, z, 0.12, 1.3, 0.16, CREAM);
  box(g, 4.44, 2.22, 0, 0.1, 1.3, 0.18, CREAM);   // the middle bar of the windscreen
  const glass = new THREE.MeshLambertMaterial({ color: '#bfe6ee', transparent: true, opacity: 0.16, depthWrite: false, side: THREE.DoubleSide });
  for (const s of [-1, 1]) { const p = new THREE.Mesh(new THREE.PlaneGeometry(8.8, 1.3), glass); p.position.set(0, 2.22, s * 1.29); g.add(p); }
  for (const e of [-1, 1]) { const p = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 1.3), glass); p.rotation.y = Math.PI / 2; p.position.set(e * 4.47, 2.22, 0); g.add(p); }
  // the roof: a cream ceiling inside, the copper roof and its green top, and the pantograph
  box(g, 0, 2.93, 0, 9, 0.1, 2.6, CREAM); box(g, 0, 3.07, 0, 8.7, 0.2, 2.7, COPPER); box(g, 0, 3.24, 0, 6.5, 0.16, 1.6, VERDI);
  for (const s of [-1, 1]) { const a = box(g, 0.6 * s, 3.65, 0, 0.08, 1.0, 0.08, IRON); a.rotation.z = s * 0.7; } box(g, 0, 4.05, 0, 0.1, 0.08, 1.6, IRON);
  // the lamps at each end and the bell
  const lampOn = G('#fff3dc', 2.4), lampOff = G('#6a5a44', 1), rearOn = G('#ff4a3a', 2.2); const lamps = [], rears = [];
  for (const z of [-0.8, 0.8]) lamps.push(box(g, 4.52, 1.17, z, 0.06, 0.26, 0.42, lampOff, false));
  for (const z of [-0.8, 0.8]) rears.push(box(g, -4.52, 1.17, z, 0.06, 0.26, 0.42, lampOff, false));
  const bell = box(g, 3.4, 3.4, 0, 0.28, 0.28, 0.28, M('#c89a4a'));
  // the inside: benches facing forward on both sides of the aisle, and warm lights along the ceiling
  for (const x of [-2.6, -1.2, 1.4, 2.7]) for (const s of [-1, 1]) { box(g, x, 1.2, s * 0.72, 0.62, 0.12, 0.92, SEAT); box(g, x - 0.32, 1.55, s * 0.72, 0.1, 0.7, 0.92, SEAT); }
  const ceil = []; for (const x of [-3, -1, 1, 3]) ceil.push(box(g, x, 2.86, 0, 1.2, 0.04, 0.5, G('#ffcf9a', 0.9), false));
  // the warm light inside, so that the family and the benches show against the dusk outside
  const inside = new THREE.PointLight('#ffd3a0', 0, 9, 1.2); inside.position.set(1.2, 2.6, 0); g.add(inside);
  // a destination board over the windscreen, glowing softly with no words
  box(g, 4.42, 2.97, 0, 0.1, 0.32, 1.4, G('#ffd9a8', 1.2), false);
  // the riders: the family on the two front rows of benches, and Tilly the driver at the front
  const riders = {};
  const sit = (name, x, z) => { const p = person(g, NAMED[name]); const k = NAMED[name].k; p.at(x, 1.26 - (0.774 * k - 0.4) + 0.12 * k, z).face(Math.PI / 2).pose('sit'); riders[name] = p; return p; };
  sit('parentA', 1.48, 0.72); sit('parentB', 1.48, -0.72); sit('olderChild', 2.78, 0.62); sit('youngerChild', 2.78, -0.62);
  const tilly = person(g, NAMED.tilly); tilly.at(3.85, 0.83, -0.6).face(Math.PI / 2); riders.tilly = tilly;
  const people = Object.values(riders);
  let litK = 1, ringT = 0;
  const api = { root, bell, riders, people,
    lit(k) { litK = k; for (const l of lamps) l.material = k > 0.5 ? lampOn : lampOff; for (const l of rears) l.material = k > 0.5 ? rearOn : lampOff; for (const c of ceil) c.material.color.set('#ffcf9a').multiplyScalar(0.2 + 0.3 * k); inside.intensity = 7 * k; },
    ring() { ringT = 0.8; },
    show(on) { root.visible = on; },
    tick(t, dt) { for (const p of people) p.tick(t, dt); if (ringT > 0) { ringT -= dt; bell.rotation.z = Math.sin(t * 40) * 0.4 * ringT; } else bell.rotation.z = 0; } };
  api.lit(1);
  return api;
}
