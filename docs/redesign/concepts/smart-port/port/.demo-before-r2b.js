// The postcards of the shared port. Each one shows how a level uses the port: make the scene for the level's time with portScene, build the
// port into it with buildPort, give it a camera with portCamera, and stand the people, agents, ships and animals where the brief puts them.
// The stamp desk, the shed roof and the job tags here are stand-ins for what each level builds itself; they are not part of the port.
// demo.html?shot=handoff (opening, jobs, sort, cranes, handoff, rush, closing). It sets window.ready when the picture is drawn, window.sizes
// (how many pixels tall or wide each named figure is, beside what the brief asks), and window.portFps after five seconds.
import { setPlace, says } from '../../level-kit/shell.js';
import { setScene, start, QS, renderer, cam } from '../../level-kit/stage.js';
import { THREE, mat, box, cyl, ball, group, hash } from './mats.js';
import { portScene, portCamera, buildPort } from './port.js';
import { PLACES, CRANE_PLACES, BERTHS, PADS, TURNTABLE, QUAY_EDGE, SHIPS, sq } from './layout.js';
import { agent, tagMesh } from './agents.js';
import { person, cat, seal, gull, crab, cormorant, mug, lantern, flask, spyglassProp } from './folk.js';
import { container, ship, lorry, carrier, hospitalBoat, waterBus } from './boxes.js';
import { canister } from './tube.js';
import { READY } from './record.js';

const LEVEL = { opening: 'One machine, every job', jobs: 'Agent Jobs', sort: 'Container Sort', cranes: 'Crane Scheduler', handoff: 'Hand-off Debugger', rush: 'Port Rush', closing: 'Lights on the water' };
// one of Florence's working sentences from each brief
const SAY = {
  opening: 'Everything the city needs comes in by sea. Today the port needs a new shift leader. That is you.',
  jobs: 'Marla has one hook. A person can take only a few decisions.',
  sort: 'This box has a fridge, and there is frost on its doors. Its slip says nothing about cold. You can ask the ship, and you can stamp the slip.',
  cranes: 'In that hour the cranes lifted 2 loads, and crane C was being oiled.',
  handoff: 'Lofty knew the numbers. Lofty lifted every box safely. Look at what Lofty passed on.',
  rush: 'All six are set. Start the first hour when you are ready.',
  closing: 'The day is done. Let us look at what happened. Click the canister.',
};
const name = LEVEL[QS.get('shot')] ? QS.get('shot') : 'handoff';
const FLAG = READY.flag.flag;
const SHOTS = {
  opening: { hour: 6.0, eye: [-34, 1.15, 10.6], at: [-4, 2.6, 7.4], fov: 52, near: [-20, 8], half: 46, yard: 'choked', lorries: 7, flag: null, cranes: { A: CRANE_PLACES.W2.x, B: CRANE_PLACES.M1.x, C: CRANE_PLACES.E2.x } },
  jobs: { hour: 7.5, eye: [-24.6, 1.15, 10.2], at: [-36, 1.9, 10.6], fov: 52, near: [-31, 10], half: 22, lorries: 4 },
  sort: { hour: 9.67, eye: [-15, 1.15, 16.2], at: [-15, 1.5, 6.0], fov: 50, near: [-15, 6], half: 26, puddles: true, lorries: 2, cranes: { A: CRANE_PLACES.W1.x, B: CRANE_PLACES.W2.x, C: CRANE_PLACES.E2.x } },
  cranes: { hour: 10.0, eye: [2, 16.2, -20], at: [0, 6, 22], fov: 60, near: [0, 12], half: 50, cloudShadows: true, lorries: 2, cranes: { A: CRANE_PLACES.W2.x, B: CRANE_PLACES.M1.x, C: CRANE_PLACES.E1.x } },
  handoff: { hour: 16.0, eye: [-3.0, 1.55, -0.6], at: [-3.6, 1.25, 14], fov: 55, near: [-3, 8], half: 22, lorries: 1, cranes: { A: CRANE_PLACES.W2.x, B: CRANE_PLACES.M1.x, C: CRANE_PLACES.E2.x } },
  rush: { hour: 17.5, eye: [-40.9, 24.1, 16.2], at: [-4, 4, 9.5], fov: 56, near: [-6, 6], half: 50, lorries: 2, cranes: { A: CRANE_PLACES.W1.x, B: CRANE_PLACES.M2.x, C: CRANE_PLACES.E2.x } },
  closing: { hour: 21.0, eye: [-35.3, 23.9, 16.8], at: [-4, 11.2, 9.8], fov: 62, near: [-10, 6], half: 50, lorries: 0, cranes: { A: CRANE_PLACES.W2.x, B: CRANE_PLACES.M1.x, C: CRANE_PLACES.E2.x } },
}[name];

setPlace({ number: 10, town: 'Smart Port', level: LEVEL[name], label: '' });
says(SAY[name]);
const s = portScene(SHOTS.hour, { half: SHOTS.half, centre: [SHOTS.near[0], 0, SHOTS.near[1]] });
portCamera(s, { eye: SHOTS.eye, at: SHOTS.at, fov: SHOTS.fov, near: 0.05 });
const port = buildPort(s, { hour: SHOTS.hour, flag: SHOTS.flag === null ? null : FLAG, near: SHOTS.near, lorries: SHOTS.lorries, yard: SHOTS.yard, puddles: SHOTS.puddles, cloudShadows: SHOTS.cloudShadows, cranes: SHOTS.cranes });
const cast = [], measure = [], E = new THREE.Vector3(...SHOTS.eye);
// places relative to the camera: right of the line of sight by r, forward by f, on the ground (or at y)
const F = new THREE.Vector2(SHOTS.at[0] - SHOTS.eye[0], SHOTS.at[2] - SHOTS.eye[2]).normalize(), RT = new THREE.Vector2(-F.y, F.x);
const rel = (r, f, y = 0) => [SHOTS.eye[0] + RT.x * r + F.x * f, y, SHOTS.eye[2] + RT.y * r + F.y * f];
const faceTo = (o, x, z, extra = 0) => { o.rotation.y = Math.atan2(x - o.position.x, z - o.position.z) + extra; return o; };
const faceCam = (o, extra = 0) => faceTo(o, SHOTS.eye[0], SHOTS.eye[2], extra);
const add = (o, label, need, axis = 'h', part) => { cast.push(o); if (label) measure.push({ label, o: part || o, need, axis }); return o; };
const tide = port.tide();
const shipAt = (n, berth, o = {}) => { const S = SHIPS[n], x = typeof berth === 'number' ? berth : BERTHS[berth].x; return add(ship(s.g, n, { at: [x, o.z ?? QUAY_EDGE + S.w / 2 + 0.7], turn: o.turn ?? 0, water: tide, lights: o.lights || 0, steam: o.steam, boxes: o.boxes })); };
const PAL = ['coral', 'teal', 'blue', 'green', 'white', 'rust', 'violet'], load = (n, seed = 1) => Array.from({ length: n }, (_, i) => PAL[Math.floor(hash(i, seed) * 7)]);
const gulls = (list) => list.forEach(([x, y, z, fly, nm]) => add(gull(s.g, { at: [x, y, z], turn: hash(x, z) * 6, fly, name: nm })));

// ---- the opening: the west end of the quay at 06:00, the lamps still lit, the sun about to rise out of the sea -------------------------------
if (name === 'opening') {
  const atlas = add(agent(s.g, 'atlas', { at: rel(-3.2, 4.6), mood: 'wonder' }), 'Atlas (at least 280)', 280); faceCam(atlas, 0.35); atlas.parts.lamp.set(0.9); atlas.parts.lamp.target.position.set(0, -0.6, 8);
  atlas.parts.arms.forEach((a, i) => { const tg = tagMesh(a.hand, { pic: 'box' }); tg.position.set(0, -0.04, 0.02); tg.scale.setScalar(0.6); });
  const marla = add(person(s.g, 'marla', { at: rel(1.65, 3.2), pose: 'lean', mood: 'smile' }), 'Marla (at least 300)', 300); faceCam(marla, -0.5); marla.hold(mug(null), 'R', [0, -0.12, 0.08]);
  const finn = add(person(s.g, 'finn', { at: rel(1.0, 3.9), pose: 'point', mood: 'open' }), 'Finn (at least 220)', 220); faceTo(finn, 0, 2);
  // the four places along the quay: Sea Otter waiting outside the harbour mouth, crane B over the Middle berth, one carrier in the yard, the gate
  const otter = shipAt('seaOtter', -2, { z: 38, turn: Math.PI * 0.98, boxes: load(12, 3).map((c, i) => i === 4 ? { colour: 'coral', number: '07' } : c) }); add(otter, 'the harbour mouth with Sea Otter (at least 110 wide)', 110, 'w');
  add(port.cranes.B.group, 'crane B (at least 110 wide)', 110, 'w'); const cr = add(carrier(s.g, { at: [-9, 0, -4], turn: 0.3 }), 'the yard with one carrier (at least 110 wide)', 110, 'w'); add(port.gate.group, 'the gate (at least 110 wide)', 110, 'w');
  port.board.set([]); add(seal(s.g, { at: [-24, tide, 21.5] })); gulls([[-27, 0.1, 13.2], [-25.8, 0.1, 14.1, false, 'Chip'], [-18, 7.5, 6, true], [-11, 9, 12, true]]);
  add(cat(s.g, { at: [-36.6, 0, 8.6], turn: 0.6 }));
}
// ---- Agent Jobs: Roll-call Square at 07:30, the four new agents and Atlas in a row like a team photograph -------------------------------------
if (name === 'jobs') {
  const row = [['atlas', -3.1, 7.0], ['beacon', -1.55, 6.6], ['lofty', -0.25, 6.4], ['tally', 1.0, 5.6], ['rumble', 2.25, 4.6]];
  row.forEach(([n, r, f]) => { const a = add(agent(s.g, n, { at: rel(r, f), flag: FLAG, mood: 'happy' }), `${n} (at least 240)`, 240); faceCam(a); if (n === 'atlas') a.parts.arms.forEach((h, i) => { const tg = tagMesh(h.hand, { pic: 'box' }); tg.position.set(0, -0.04, 0.02); tg.scale.setScalar(0.6); }); });
  const marla = add(person(s.g, 'marla', { at: rel(3.35, 4.7), pose: 'lean', mood: 'smile' }), 'Marla (at least 260)', 260); faceCam(marla, -0.2); marla.hold(mug(null), 'R', [0, -0.12, 0.08]);
  const bol = group(s.g, ...rel(2.95, 3.6)); cyl(bol, 0, 0, 0, 0.28, 0.42, mat('#3a3f48', { rough: 0.45, metal: 0.5 })); ball(bol, 0, 0.44, 0, 0.32, mat('#3a3f48', { rough: 0.45, metal: 0.5 }), { sy: 0.5 });
  const finn = add(person(s.g, 'finn', { at: rel(2.95, 3.6, 0.36), pose: 'sit', mood: 'grin' }), 'Finn on a bollard', 0); faceCam(finn, -0.3);
  // the "Nobody yet" rack at the far left beside Atlas (the level's own furniture; a stand-in here)
  const rack = group(s.g, ...rel(-4.6, 7.3)); faceCam(rack); box(rack, 0, 0, 0, 0.08, 1.9, 0.08, mat('#8a8f96', { rough: 0.4, metal: 0.6 })); box(rack, 0, 1.8, 0, 1.5, 0.08, 0.08, mat('#8a8f96', { rough: 0.4, metal: 0.6 }));
  gulls([[-35.6, 5.45, 8.2], [-35.7, 5.45, 11.2, false, 'Chip'], [-35.6, 5.45, 14.5]]);
}
// ---- Container Sort: low on the apron at the turntable, 09:40, bright and fresh -------------------------------------------------------------
if (name === 'sort') {
  const b16 = add(container(s.g, { colour: 'white', number: '16', fridge: true, frost: true, at: [TURNTABLE.x, 0.26, TURNTABLE.z], turn: -0.55 }), 'the box on the turntable (at least 420 wide)', 420, 'w');
  const car = add(carrier(s.g, { at: [TURNTABLE.x - 3.6, 0, TURNTABLE.z - 4.2], turn: 0.3 }));
  const tally = add(agent(s.g, 'tally', { at: rel(-3.2, 6.0), flag: FLAG }), 'Tally (at least 200; the brief asks this of its face)', 200); faceCam(tally);
  const finn = add(person(s.g, 'finn', { at: rel(2.35, 3.85), pose: 'hold', mood: 'smile' }), 'Finn (at least 230)', 230); faceCam(finn, -0.6);
  const desk = group(s.g, ...rel(1.6, 3.4)); faceCam(desk, -0.4); box(desk, 0, 0, 0, 1.2, 0.85, 0.7, mat('#9a7048', { tex: 'planks', bump: 1 })); box(desk, 0, 0.85, 0, 1.3, 0.06, 0.8, mat('#7a5638', { rough: 0.7 }));
  shipAt('seaOtter', 'West', { boxes: load(10, 4) }); shipAt('puffin', 'East', { boxes: load(4, 5) });
  gulls([[-12.5, 0.08, 10.8, false, 'Chip'], [-19, 6.5, 2, true]]); add(crab(s.g, { at: [-10.5, 0.02, 12.6] }));
}
// ---- Crane Scheduler: from the roof of the quay shed at about the height of the cabs, 10:00, cloud shadows ----------------------------------
if (name === 'cranes') {
  shipAt('seaOtter', 'West', { boxes: load(10, 6), steam: true }); shipAt('puffin', 'Middle', { boxes: load(4, 7) }); shipAt('northernStar', 'East', { boxes: load(12, 8) });
  for (const L of ['A', 'B', 'C']) add(port.cranes[L].group, `crane ${L} (at least 260)`, 260);
  // Lofty in the cab of crane B
  const cab = port.cranes.B.cab; const lofty = agent(cab, 'lofty', { at: [0, -1.55, 0.2], flag: FLAG }); lofty.scale.setScalar(0.55); lofty.rotation.y = Math.PI; add(lofty, 'Lofty in the cab of crane B (the brief asks 70 of its face)', 70, 'h', lofty.head); cast.push(lofty);
  const jonah = add(person(s.g, 'jonah', { at: [port.cranes.C.x + 3.2, 3.4, 12.0], pose: 'reach', mood: 'smile' }), 'Jonah on the ladder at crane C (at least 150)', 150); jonah.rotation.y = Math.PI;
  // the shed's roof under the camera (a stand-in; the quay shed is not among the port's landmarks), with Marla, Finn and the tide board on it
  const roof = group(s.g, SHOTS.eye[0] + 2.2, 0, SHOTS.eye[2] + 3.0); box(roof, 0, 0, 0, 8, 14.6, 8, mat('#c9c6be', { tex: 'concrete', bump: 0.6 })); box(roof, 0, 14.6, 0, 8.4, 0.2, 8.4, mat('#8f9aa4', { tex: 'sheet', bump: 0.6, rough: 0.5 }));
  const marla = add(person(s.g, 'marla', { at: rel(1.45, 3.25, 14.8), pose: 'point', mood: 'smile' }), 'Marla (at least 260)', 260); faceTo(marla, 0, 22, 0); marla.hold(mug(null), 'L', [0, -0.12, 0.08]);
  const finn = add(person(s.g, 'finn', { at: rel(0.9, 3.0, 14.8), pose: 'stand', mood: 'open' }), 'Finn (at least 260)', 260); faceTo(finn, -6, 22);
  gulls([[-6, 18, 6, true], [10, 20, 0, true], [4, 0.1, 13.5, false, 'Chip']]); add(seal(s.g, { at: [10, tide, 23.5] }));
  port.tideBoard.set('14:00');
}
// ---- Hand-off Debugger: the crane foot at 16:00 in sea fog, Finn ahead with his lantern ----------------------------------------------------
if (name === 'handoff') {
  const finn = add(person(s.g, 'finn', { at: rel(0.45, 3.3), pose: 'walk', mood: 'grin' }), 'Finn (at least 230)', 230); faceTo(finn, -3.6, 14, 0.5); finn.pose('walk', 0.4); finn.lookAt3(...SHOTS.eye);
  const lant = lantern(null); finn.hold(lant, 'R', [0, -0.2, 0.06]); lant.on(1);
  const marla = add(person(s.g, 'marla', { at: rel(-1.65, 2.7), pose: 'stand', mood: 'smile' }), 'Marla (at least 260)', 260); faceTo(marla, -3, 12, -0.4); marla.lookAt3(-3.5, 1.4, 9);
  const lofty = add(agent(s.g, 'lofty', { at: rel(-1.55, 5.0), flag: FLAG, mood: 'happy' }), 'Lofty (at least 220; the brief asks this of its face)', 220); faceCam(lofty, -0.3);
  // the three pads with a box on each, only blurs of colour until the lantern reaches them
  [['coral', 1], ['coral', 2], ['teal', 3]].forEach(([c, n]) => add(container(s.g, { colour: c, at: [PADS[n].x, 0.08, PADS[n].z], number: n === 2 ? '07' : undefined, flag: n === 2 ? FLAG : undefined })));
  // canisters with their lights in the tube
  for (const f of [0.18, 0.42]) { const c = canister(s.g); const p = port.tube.routes.main.getPointAt(f); c.position.copy(p); }
  add(seal(s.g, { at: [-8, tide, 21.5] })); gulls([[-1.2, 0.1, 11.6, false, 'Chip']]);
}
// ---- Port Rush: the glass room at the top of the tower, 17:30, the sunset behind the camera -------------------------------------------------
if (name === 'rush') {
  const marla = add(person(s.g, 'marla', { at: rel(-1.1, 2.3, 22.44), pose: 'lean', mood: 'smile' }), 'Marla (at least 300)', 300); faceTo(marla, 0, 4); marla.hold(mug(null), 'R', [0, -0.12, 0.08]);
  const stool = group(s.g, ...rel(1.35, 1.9, 22.44)); cyl(stool, 0, 0, 0, 0.22, 0.5, mat('#9a7048', { tex: 'planks' }));
  const finn = add(person(s.g, 'finn', { at: rel(1.35, 1.9, 22.62), pose: 'sit', mood: 'grin' }), 'Finn (at least 240)', 240); faceTo(finn, 10, 6); const sg = spyglassProp(null); finn.hold(sg, 'R', [0, -0.1, 0.1]);
  shipAt('seaOtter', 'West', { boxes: load(8, 9), lights: 0.2 }); shipAt('puffin', 'East', { boxes: load(4, 10), lights: 0.2 });
  // the agents at their posts, small from here
  add(agent(s.g, 'beacon', { at: [port.beaconTop.x, port.beaconTop.y, port.beaconTop.z], flag: FLAG })); add(agent(s.g, 'rumble', { at: [PLACES.gate.x + 2.2, 0, PLACES.gate.z + 3], flag: FLAG, turn: Math.PI }));
  const car = add(carrier(s.g, { at: [PLACES.tallyHut.x + 4, 0, PLACES.tallyHut.z + 5] })); add(agent(car, 'tally', { at: [car.seat.x, car.seat.y + 0.6, car.seat.z], flag: FLAG }));
  add(agent(s.g, 'atlas', { at: [-34.6, 0, 9.2], flag: FLAG, turn: Math.PI / 2 }));
  hospitalBoat(s.g, { at: [-46, 3], turn: Math.PI / 2, water: tide });
  gulls([[-20, 14, 6, true], [-10, 16, 14, true]]);
}
// ---- the closing: the tower balcony at 21:00, the port lit below ----------------------------------------------------------------------------
if (name === 'closing') {
  const FL = 22.4;   // the terrace's floor
  const marla = add(person(s.g, 'marla', { at: rel(-1.2, 2.4, FL), pose: 'lean', mood: 'smile' }), 'Marla (at least 320)', 320); faceCam(marla, 0.8); marla.lookAt3(...SHOTS.eye); marla.hold(mug(null), 'R', [0, -0.12, 0.08]);
  const finn = add(person(s.g, 'finn', { at: rel(-0.1, 2.35, FL + 0.08), pose: 'sit', mood: 'grin' }), 'Finn (at least 240)', 240); faceCam(finn, -0.45); finn.lookAt3(...SHOTS.eye);
  const blanket = group(finn.joints.torso, 0, -0.05, 0); box(blanket, 0, 0, 0, 0.5, 0.62, 0.32, mat('#2c5aa8', { tex: 'straw', bump: 0.4, rough: 0.95 })); box(blanket, 0, 0.45, -0.02, 0.46, 0.16, 0.3, mat('#ec6a52', { tex: 'straw', bump: 0.4, rough: 0.95 }));
  const rope = group(s.g, ...rel(0.75, 1.75, FL)); for (let i = 0; i < 4; i++) { const t = new THREE.Mesh(new THREE.TorusGeometry(0.34 - i * 0.04, 0.05, 6, 20), mat('#c9b48a', { tex: 'rope', rough: 0.9 })); t.rotation.x = -Math.PI / 2; t.position.y = 0.05 + i * 0.07; rope.add(t); }
  add(cat(rope, { at: [0, 0.32, 0], turn: 0.8 }));
  const st = group(s.g, ...rel(0.45, 2.55, FL)); box(st, 0, 0, 0, 0.12, 1.0, 0.12, mat('#3a3f48', { rough: 0.5, metal: 0.4 })); box(st, 0, 1.0, 0, 0.5, 0.34, 0.44, mat('#c99a48', { rough: 0.26, metal: 0.92 }));
  // a warm lamp on the glass room's wall lights the faces on the terrace
  const wl = new THREE.PointLight('#ffcf9a', 4, 6, 1.6); wl.position.set(-35.9, 25.0, 15.0); s.g.add(wl);
  // Kittiwake at the Middle berth with every lamp lit and steam at her funnel; the agents at their posts as small lit figures
  const kw = shipAt('kittiwake', 'Middle', { boxes: load(8, 11), lights: 1, steam: true }); port.addStreak(kw.position.x - 6, QUAY_EDGE + 4, '#ffe0b0', 22, 1.2); port.addStreak(kw.position.x + 6, QUAY_EDGE + 4, '#ffe0b0', 22, 1.2);
  shipAt('seaOtter', 'East', { boxes: load(6, 12), lights: 1 });
  port.addStreak(7.5, 28, '#fff0d0', 30, 2.0);
  add(agent(s.g, 'beacon', { at: [port.beaconTop.x, port.beaconTop.y, port.beaconTop.z], flag: FLAG })).parts.lamp(1);
  add(agent(s.g, 'rumble', { at: [PLACES.gate.x + 2.2, 0, PLACES.gate.z + 3], flag: FLAG, turn: Math.PI }));
  const car = add(carrier(s.g, { at: [PLACES.tallyHut.x + 4, 0, PLACES.tallyHut.z + 5] })); add(agent(car, 'tally', { at: [car.seat.x, car.seat.y + 0.6, car.seat.z], flag: FLAG }));
  add(agent(s.g, 'atlas', { at: [-34.6, 0, 9.2], flag: FLAG, turn: Math.PI / 2 }));
  // canisters with their lights sliding along the tube
  for (const f of [0.12, 0.3, 0.55, 0.8]) { const c = canister(s.g); c.position.copy(port.tube.routes.main.getPointAt(f)); }
  port.room.light.intensity = 3;
}
port.setFlag(SHOTS.flag === null ? null : FLAG);

// ---- every agent looks at the camera, and everything ticks ---------------------------------------------------------------------------------
for (const o of cast) if (o.userData.kind === 'agent' && o.lookAt3) o.lookAt3(...SHOTS.eye);
s.tick = (t, dt) => { port.tick(t, dt); for (const o of cast) o.tick && o.tick(t, dt); if (s.sky) s.sky.tick(t, cam.position); };
setScene(s); start();

// ---- what the picture measures, for the report ----------------------------------------------------------------------------------------
const view = document.getElementById('view');
function px(o, axis) { const b = new THREE.Box3().setFromObject(o), r = view.getBoundingClientRect(); const xs = [], ys = []; for (const x of [b.min.x, b.max.x]) for (const y of [b.min.y, b.max.y]) for (const z of [b.min.z, b.max.z]) { const v = new THREE.Vector3(x, y, z).project(cam); xs.push((v.x + 1) / 2 * r.width); ys.push((1 - v.y) / 2 * r.height); }
  return axis === 'w' ? Math.round(Math.max(...xs) - Math.min(...xs)) : Math.round(Math.max(...ys) - Math.min(...ys)); }
let frames = 0, t0 = 0; const count = (now) => { if (!t0) t0 = now; else frames++; if (now - t0 < 5000) requestAnimationFrame(count); else window.portFps = Math.round(frames * 1000 / (now - t0) * 10) / 10; };
setTimeout(() => { window.sizes = measure.map((m) => ({ label: m.label, px: px(m.o, m.axis), need: m.need })); const gl = renderer.getContext(), dbg = gl.getExtension('WEBGL_debug_renderer_info');
  let meshes = 0, tris = 0; s.scene.traverse((m) => { if (m.isMesh && m.visible) { meshes++; const g = m.geometry, n = g.index ? g.index.count / 3 : g.attributes.position.count / 3; tris += n * (m.isInstancedMesh ? m.count : 1); } }); window.stats = { meshes, triangles: Math.round(tris), gpu: dbg ? gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) : 'unknown' }; window.ready = true; requestAnimationFrame(count); }, 1500);
