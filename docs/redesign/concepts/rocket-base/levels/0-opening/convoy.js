// The capsule's road convoy on the world map (DIRECTION.md section 6, item 5): a long, low electric transporter under a white cover with the outline of
// the capsule showing, led by a red and white escort vehicle from Rescue Crew with its lamps turning slowly; people waving at the roadside in each town,
// two drones holding back above the road in Sky Routes, and the barrier at the gate of Rocket Base, which lifts as the convoy comes.
// All in the world map's units (6 units to a square). The models are built facing +x, so that rotation.y = heading turns them along the road.
import { THREE } from '../../../level-kit/stage.js';
import { mat, glow } from '../../base/mats.js';
import { person, SKINS, HAIRS } from '../../base/folk.js';
import { path, LEAD, GATE, wx, wz } from './route.js';

const box = (p, x, y, z, w, h, d, m) => { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); b.position.set(x, y + h / 2, z); b.castShadow = true; b.receiveShadow = true; p.add(b); return b; };
const cyl = (p, x, y, z, r0, r1, h, m, n = 16) => { const c = new THREE.Mesh(new THREE.CylinderGeometry(r0, r1, h, n), m); c.position.set(x, y + h / 2, z); c.castShadow = true; p.add(c); return c; };
function wheels(g, xs, half, r = 0.42) { const m = mat('#1d2028', { rough: 0.8 }), hub = mat('#9aa2ae', { metal: 0.6 }); for (const x of xs) for (const s of [-1, 1]) { const w = new THREE.Mesh(new THREE.CylinderGeometry(r, r, 0.3, 16), m); w.rotation.x = Math.PI / 2; w.position.set(x, r, s * half); w.castShadow = true; g.add(w); const h = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.45, r * 0.45, 0.32, 10), hub); h.rotation.x = Math.PI / 2; h.position.copy(w.position); g.add(h); } }

// the transporter: a white cab with a teal stripe at the front (+x), a long low deck, and the capsule lying under a white cover
export function transporter(parent) { const root = new THREE.Group(); parent.add(root); const g = new THREE.Group(); root.add(g);
  const white = mat('#f2f4f6', { rough: 0.45 }), teal = mat('#1f9a96', { rough: 0.5 }), dark = mat('#30343e', { rough: 0.6 }), glass = mat('#2b3f5a', { rough: 0.15, metal: 0.4 });
  box(g, 0, 0.7, 0, 12.2, 0.5, 2.6, dark);                             // the chassis
  box(g, -0.6, 1.2, 0, 10.4, 0.14, 2.7, mat('#5a606c', { rough: 0.6 }));  // the deck
  box(g, 5.1, 0.95, 0, 2.2, 2.3, 2.7, white); box(g, 5.1, 2.05, 0, 2.2, 0.2, 2.72, teal); box(g, 6.22, 2.1, 0, 0.06, 0.9, 2.3, glass);   // the cab
  for (const s of [-1, 1]) box(g, 5.2, 2.15, s * 1.36, 1.2, 0.7, 0.04, glass);
  wheels(g, [-5, -3.9, -1.2, 0.1, 4.6], 1.32);
  // the capsule lying on its cradle, nose to the back, under a white cover: a cone with a rounded base, the cover's ropes over it
  const cover = mat('#fbfbf8', { rough: 0.9 }); const cap = new THREE.Group(); cap.position.set(-1.2, 2.75, 0); g.add(cap);
  const cone = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 1.45, 3.6, 28, 1), cover); cone.rotation.z = Math.PI / 2; cone.castShadow = true; cap.add(cone);
  const end = new THREE.Mesh(new THREE.SphereGeometry(1.45, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), cover); end.rotation.z = Math.PI / 2; end.position.x = 1.8; end.scale.y = 0.35; end.castShadow = true; cap.add(end);
  const nose = new THREE.Mesh(new THREE.SphereGeometry(0.56, 18, 10), cover); nose.position.x = -1.8; cap.add(nose);
  for (const x of [-1.0, 0.2, 1.3]) { const rr = new THREE.Mesh(new THREE.TorusGeometry(1.05 + x * 0.25 + 0.05, 0.035, 6, 28), mat('#e2572c')); rr.rotation.y = Math.PI / 2; rr.position.x = x; cap.add(rr); }
  box(g, -1.2, 1.26, 0, 3.4, 0.4, 2.2, mat('#7a808c', { rough: 0.6 }));   // the cradle
  // a small orange lamp on the cab roof
  const lamp = box(g, 5.1, 2.3, 0, 0.3, 0.2, 0.3, glow('#ffb24a', 1.6));
  return { root, lamp }; }

// the escort: a red and white Rescue Crew vehicle with a bar of lamps on its roof that turn slowly
export function escort(parent) { const root = new THREE.Group(); parent.add(root); const g = new THREE.Group(); root.add(g);
  const red = mat('#d23a2e', { rough: 0.45 }), white = mat('#f4f5f6', { rough: 0.45 }), glass = mat('#2b3f5a', { rough: 0.15, metal: 0.4 });
  box(g, 0, 0.45, 0, 4.6, 1.5, 2.2, red); box(g, -0.5, 1.95, 0, 3.4, 0.9, 2.2, white); box(g, 1.25, 1.95, 0, 0.06, 0.72, 1.9, glass); for (const s of [-1, 1]) box(g, -0.4, 2.05, s * 1.11, 2.6, 0.5, 0.04, glass);
  box(g, 0, 1.2, 0, 4.62, 0.18, 2.22, white);   // the white stripe
  wheels(g, [-1.4, 1.5], 1.12, 0.4);
  const bar = new THREE.Group(); bar.position.set(-0.4, 2.92, 0); g.add(bar); box(bar, 0, 0, 0, 0.5, 0.12, 1.4, mat('#30343e'));
  const lamps = [-0.45, 0.45].map((z, i) => { const l = new THREE.Group(); l.position.set(0, 0.12, z); bar.add(l); const dome = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.22, 0.24, 14), new THREE.MeshBasicMaterial({ color: new THREE.Color(i ? '#ff6a4a' : '#ffd06a').multiplyScalar(1.4) })); dome.position.y = 0.12; l.add(dome);
    const beam = new THREE.Mesh(new THREE.ConeGeometry(0.28, 1.6, 12, 1, true), new THREE.MeshBasicMaterial({ color: i ? '#ff8a6a' : '#ffe08a', transparent: true, opacity: 0.28, depthWrite: false, side: THREE.DoubleSide })); beam.rotation.z = -Math.PI / 2; beam.position.set(0.8, 0.12, 0); l.add(beam); return l; });
  return { root, tick(t) { lamps.forEach((l, i) => { l.rotation.y = t * 2.2 + i * Math.PI; }); } }; }

// a drone of Sky Routes, holding back over the road
function drone(parent) { const g = new THREE.Group(); parent.add(g); box(g, 0, -0.15, 0, 1.0, 0.3, 1.0, mat('#f4f5f6')); box(g, 0, 0.15, 0, 0.5, 0.12, 0.5, mat('#4ea4e6'));
  const rotors = []; for (const [x, z] of [[-0.7, -0.7], [0.7, -0.7], [-0.7, 0.7], [0.7, 0.7]]) { box(g, x / 2, 0, z / 2, Math.abs(x) + 0.1, 0.08, 0.12, mat('#5a606c')).rotation.y = Math.atan2(z, x); const r = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.02, 18), new THREE.MeshBasicMaterial({ color: '#c8d0da', transparent: true, opacity: 0.5 })); r.position.set(x, 0.12, z); g.add(r); rotors.push(r); }
  return g; }

// the roadside: little groups of people in each town who turn to the road and wave as the convoy passes; where they stand is in squares
const CROWDS = [
  { at: [12.2, 9.3], side: 1, n: 4 },        // Rescue Crew, outside the station
  { at: [13.3, 0.6], side: 1, n: 4 },        // Eco Town, the east road
  { at: [9.2, -8.2], side: -1, n: 3 },       // Eco Town, the north road
  { at: [5.7, -15.6], side: -1, n: 4 },      // Sky Routes
  { at: [12.5, -18.7], side: 1, n: 4 },      // the top road, below Festival Frenzy
  { at: [23.3, -24.4], side: 1, n: 4 },      // Impossible Inventions
  { at: [25.0, -27.7], side: 1, n: 3 },      // the gate of Rocket Base
];
const SHIRTS = ['#e2572c', '#1f9a96', '#4ea4e6', '#8a62c8', '#4caf4f', '#f2c94c', '#ef6f5e', '#3f78b5'];
export function buildConvoy(parent) {
  const T = transporter(parent), E = escort(parent), people = [], drones = [];
  let k = 0; for (const c of CROWDS) { const cx = wx(c.at[0]), cz = wz(c.at[1]); for (let i = 0; i < c.n; i++) { const p = person(parent, { k: i % 3 === 2 ? 0.7 : 1, skin: SKINS[(k * 3) % SKINS.length], hair: HAIRS[(k * 5) % 6], style: ['short', 'long', 'curly', 'bun'][k % 4], shirt: SHIRTS[k % SHIRTS.length], legs: '#2b3a55' });
    const ox = ((i % 2) - 0.5) * 1.6 + (i > 1 ? 0.6 : 0), oz = (Math.floor(i / 2) - 0.5) * 1.5; p.at(cx + ox, 0, cz + oz); p.root.scale.setScalar(1.2); people.push({ p, x: cx + ox, z: cz + oz, waveT: 0 }); k++; } }
  for (const [x, z, y] of [[5.3, -17.0, 9], [7.7, -16.0, 10.5]]) { const d = drone(parent); d.position.set(wx(x), y, wz(z)); d.scale.setScalar(1.3); drones.push({ d, y0: y }); }
  // the barrier at the gate: a post and a red and white arm across the road, which lifts as the convoy comes
  const gate = new THREE.Group(); gate.position.set(GATE[0], 0, GATE[1] + 3.3); parent.add(gate); box(gate, 0, 0, 0, 0.6, 1.6, 0.6, mat('#5a606c'));
  const arm = new THREE.Group(); arm.position.set(0, 1.4, 0); gate.add(arm); for (let i = 0; i < 6; i++) box(arm, 0, -0.15, -0.6 - i, 0.25, 0.3, 1.0, mat(i % 2 ? '#f4f5f6' : '#d23a2e'));
  let gateK = 0;
  return { T, E, people, gate,
    // d: the transporter's distance along the path; the escort drives LEAD units ahead of it
    place(d, t) { const p = path.at(d), q = path.at(d + LEAD); T.root.position.set(p.x, 0, p.z); T.root.rotation.y = p.h; E.root.position.set(q.x, 0, q.z); E.root.rotation.y = q.h; E.tick(t);
      for (const w of people) { const dx = w.x - p.x, dz = w.z - p.z, near = Math.hypot(dx, dz) < 60; w.p.face(Math.atan2(p.x - w.x, p.z - w.z)); w.p.look([p.x, 3, p.z]); if (near && w.waveT <= 0) { w.p.wave(1.2); w.waveT = 1.1 + Math.random() * 0.3; } w.waveT -= 1 / 60; }
      for (const dr of drones) { dr.d.position.y = dr.y0 + Math.sin(t * 1.6 + dr.y0) * 0.3; dr.d.rotation.y = t * 0.3; }
      const toGate = Math.hypot(GATE[0] - p.x, GATE[1] - p.z); gateK += ((toGate < 40 ? 1 : 0) - gateK) * 0.06; arm.rotation.x = gateK * 1.35; },
    tick(t, dt) { for (const w of people) w.p.tick(t, dt); } };
}
