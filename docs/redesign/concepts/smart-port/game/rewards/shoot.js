// The four reward pictures of stage 1 and the invitation of Port Builder (PART-2-PLAN.md section 10), each built from the shared port in ../../port/. shoot.html?shot=... opens one, and
// window.shotReady is true when it has been drawn. Nothing here is loaded by the game.
import '../../../level-kit/shell.js';
import { setScene, start, QS, cam, THREE } from '../../../level-kit/stage.js';
import { portScene, portCamera, buildPort } from '../../port/port.js';
import { PLACES, CRANE_PLACES, BERTHS, QUAY_EDGE, SHIPS, BOX, sq } from '../../port/layout.js';
import { mat, box, cyl, group, hash } from '../../port/mats.js';
import { person, cat, seal, gull } from '../../port/folk.js';
import { agent } from '../../port/agents.js';
import { container, ship, carrier, insideTex } from '../../port/boxes.js';

const shot = QS.get('shot') || 'postcard', CAM = (QS.get('cam') || '').split(',').map(Number);
const camOf = (o) => (CAM.length >= 6 && CAM.every(Number.isFinite) ? { eye: CAM.slice(0, 3), at: CAM.slice(3, 6), fov: CAM[6] || o.fov } : o);
const PAL = ['coral', 'teal', 'blue', 'green', 'white', 'rust', 'violet'], load = (n, seed) => Array.from({ length: n }, (_, i) => PAL[Math.floor(hash(i, seed) * 7)]);
const ready = (frames = 6) => { let n = 0; const f = () => { if (++n > frames) window.shotReady = true; else requestAnimationFrame(f); }; requestAnimationFrame(f); };

// ---- the postcard, "lights on the water": the closing's balcony at 21:00, Marla and Finn turned half towards the camera -------------------------
async function postcard() {
  const { makeWorld, VIEWS } = await import('../../levels/6-closing/scene.js');
  const w = makeWorld({ flag: 'stripes', cam: camOf(VIEWS.main) }), [ex, , ez] = VIEWS.main.eye;
  w.marla.pose('stand'); w.marla.face('smile'); w.faceTo(w.marla, ex, ez, 0.42); w.marla.joints.armR.sh.rotation.set(-0.35, 0, -0.1); w.marla.joints.armR.el.rotation.set(-1.5, 0, 0);
  // the cranes stand beside and beyond Kittiwake, and the brass station of the closing is left out, because both stood in front of her in this view
  const X = (QS.get('cr') || '9,18,30').split(',').map(Number); ['A', 'B', 'C'].forEach((k, i) => w.port.cranes[k].place(X[i]).lights(1)); w.station.visible = false;
  w.s.bloom = 0.4; w.s.sun.intensity *= +(QS.get('moon') || 0.35);
  w.finn.face('grin'); w.faceTo(w.finn, ex, ez, -0.3);
  setScene(w.s); start(); ready(8); }

// ---- the cover: the port map's own camera at 09:40, the three ships at their berths, the yard full, no boards --------------------------------------
function cover() {
  const v = camOf({ eye: [34, 30, 70], at: [-10, 9.5, 2], fov: 44 }), hour = 9.67, s = portScene(hour, { half: 70, centre: [0, 0, 2] }); portCamera(s, { ...v, near: 0.5, far: 3000 });
  if (s.scene.fog) s.scene.fog.density = Math.min(s.scene.fog.density, 0.011);
  const port = buildPort(s, { hour, flag: 'stripes', near: [0, 4], lorries: 2, yard: 'full', cranes: { A: CRANE_PLACES.W2.x, B: CRANE_PLACES.M1.x, C: CRANE_PLACES.E2.x } }); port.board.set([]);
  const cast = [], add = (o) => { cast.push(o); return o; }, tide = port.tide(), T = PLACES.tower, R = PLACES.rollCall;
  for (const [n, b, k, seed] of [['seaOtter', 'West', 10, 6], ['puffin', 'Middle', 4, 7], ['northernStar', 'East', 12, 8]]) add(ship(s.g, n, { at: [BERTHS[b].x, QUAY_EDGE + SHIPS[n].w / 2 + 0.7], water: tide, boxes: load(k, seed) }));
  add(person(s.g, 'marla', { at: [R.x + 3.6, 0, R.z + 1.6], mood: 'smile', turn: 0.9 })); add(person(s.g, 'finn', { at: [R.x + 4.6, 0, R.z + 2], mood: 'grin', turn: 0.6 }));
  add(cat(s.g, { at: [T.x + 4.4, 0, 16.2], turn: 0.6 })); add(seal(s.g, { at: [6, tide, 27] })); for (const [x, y, z] of [[-12, 12, 6], [14, 16, 10]]) add(gull(s.g, { at: [x, y, z], turn: hash(x, z) * 6, fly: true }));
  const F = 'stripes'; add(agent(s.g, 'beacon', { at: [port.beaconTop.x, port.beaconTop.y, port.beaconTop.z], flag: F })); add(agent(s.g, 'rumble', { at: [PLACES.gate.x + 2.2, 0, PLACES.gate.z + 3], flag: F, turn: Math.PI }));
  const car = add(carrier(s.g, { at: [PLACES.tallyHut.x + 4, 0, PLACES.tallyHut.z + 5] })); add(agent(car, 'tally', { at: [car.seat.x, car.seat.y + 0.6, car.seat.z], flag: F })); add(agent(s.g, 'atlas', { at: [T.x + 4.4, 0, 9.2], flag: F, turn: Math.PI / 2 }));
  s.tick = (t, dt) => { port.tick(t, dt); for (const o of cast) if (o.tick) o.tick(t, dt); if (s.sky) s.sky.tick(t, cam.position); };
  setScene(s); start(); ready(); }

// ---- the fact: Sea Otter at sea, with a fridge box whose near side is left out ---------------------------------------------------------------------
// the open box, at the box's own size: a floor, a far wall, a roof and two ends, the fridge unit on its -x end, and nothing on the near side (+z)
function openFridge(parent, at) {
  const g = group(parent, ...at), { l: L, h: H, w: W } = BOX, OUT = mat('#eeeae2', { tex: 'ribs', bump: 2.2, rough: 0.55 }), IN = mat('#cfe6f3', { rough: 0.7, glow: '#bfe0f2', glowK: 0.34 }), FR = mat('#a9a69f', { rough: 0.55, tex: 'iron', bump: 0.4 }), SH = mat('#f2f7fa', { rough: 0.5 });
  box(g, 0, 0, 0, L, 0.14, W, OUT, { tile: 1.6 }); box(g, 0, H - 0.14, 0, L, 0.14, W, OUT, { tile: 1.6 }); box(g, 0, 0.14, -W / 2 + 0.05, L, H - 0.28, 0.1, OUT, { tile: 1.6 });
  for (const sx of [-1, 1]) box(g, sx * (L / 2 - 0.06), 0.14, 0, 0.12, H - 0.28, W, OUT, { tile: 1.6 });
  for (const y of [0, H - 0.13]) box(g, 0, y, W / 2 - 0.02, L + 0.02, 0.13, 0.1, FR); for (const sx of [-1, 1]) for (const sz of [-1, 1]) box(g, sx * (L / 2 - 0.05), 0, sz * (W / 2 - 0.05), 0.15, H, 0.15, FR);
  // the inside: a pale blue-white skin on the floor, the far wall, the roof and the two ends
  box(g, 0, 0.14, 0.04, L - 0.24, 0.03, W - 0.14, IN); box(g, 0, H - 0.17, 0.04, L - 0.24, 0.03, W - 0.14, IN); box(g, 0, 0.17, -W / 2 + 0.115, L - 0.24, H - 0.34, 0.03, IN); for (const sx of [-1, 1]) box(g, sx * (L / 2 - 0.135), 0.17, 0.04, 0.03, H - 0.34, W - 0.14, IN);
  // the fridge unit on the outside of the far end, as the shared box has it
  const F = group(g, -L / 2, 0, 0); box(F, -0.06, 0.2, 0, 0.14, H - 0.4, W - 0.3, mat('#dfe3e6', { rough: 0.45, metal: 0.3 })); cyl(F, -0.14, H * 0.55, 0.3, 0.38, 0.04, mat('#5d646c', { rough: 0.5, metal: 0.6 }), { rz: Math.PI / 2, seg: 24 });
  // eight brown crates in two rows of four, each with a bunch of three curved bananas
  const CR = mat('#9a6a3c', { tex: 'planks', bump: 0.8, rough: 0.8 }), CD = mat('#6f4a28', { rough: 0.8 }), BA = mat('#c3cf3a', { rough: 0.5 }), BB = mat('#d9d243', { rough: 0.5 }), ST = mat('#6d7a2a', { rough: 0.7 });
  const cx = (i) => -1.02 + i * 1.03;
  box(g, 0.53, 1.16, 0.0, 4.2, 0.05, W - 0.3, SH);
  for (const y of [0.17, 1.21]) for (let i = 0; i < 4; i++) { const c = group(g, cx(i), y, 0.3); for (const yy of [0, 0.17]) { box(c, 0, yy, 0.5, 0.9, 0.14, 0.05, CR, { tile: 0.8 }); box(c, 0, yy, -0.5, 0.9, 0.14, 0.05, CR, { tile: 0.8 }); for (const sx of [-1, 1]) box(c, sx * 0.43, yy, 0, 0.05, 0.14, 1.0, CR, { tile: 0.8 }); } for (const sx of [-1, 1]) box(c, sx * 0.41, 0, 0.53, 0.07, 0.33, 0.04, CD); box(c, 0, 0.0, 0, 0.86, 0.12, 0.96, CD);
    for (let k = 0; k < 3; k++) { const t = new THREE.Mesh(new THREE.TorusGeometry(0.34, 0.085, 6, 12, 2.3), k === 1 ? BB : BA); t.position.set(-0.02 + k * 0.02, 0.2 + k * 0.055, 0.32 - k * 0.2); t.rotation.set(-0.35, 0.1 * (k - 1), 0.42); t.castShadow = t.receiveShadow = true; c.add(t); }
    box(c, 0.25, 0.42, 0.12, 0.09, 0.12, 0.3, ST, { rz: 0.5 }); }
  // three snowflakes in the cold air by the fridge end
  for (const [x, y, z, r] of [[-2.1, 1.66, 0.8, 0.74], [-1.86, 0.98, 1.0, 0.6], [-2.24, 0.48, 0.9, 0.5]]) { const m = new THREE.Mesh(new THREE.PlaneGeometry(r, r), new THREE.MeshBasicMaterial({ map: insideTex('snow'), color: '#ffffff', transparent: true, depthWrite: false })); m.position.set(x, y, z); m.rotation.z = x; g.add(m); }
  return g; }
function fact() {
  const Z = 500, v = camOf({ eye: [2.4, 8.8, Z + 21], at: [0.1, 3.3, Z], fov: 38 }), s = portScene(9, { half: 26, centre: [0, 0, Z] }); portCamera(s, { ...v, near: 0.1, far: 3000 });
  // the port's own sea, with everything that is land or port out of sight
  const port = buildPort(s, { hour: 9, flag: 'stripes', near: [0, Z], lorries: 0, yard: 'empty' }); for (const c of port.group.children) c.visible = c === port.water;
  const otter = ship(s.g, 'seaOtter', { at: [0, Z], water: port.tide(), steam: true }), hull = otter.children[0], deck = otter.deck + 0.06;
  for (const m of hull.children) if (m.isMesh && m.geometry.type === 'PlaneGeometry') m.visible = false;   // no words in the picture, so the ship's name is left off
  // three boxes in a row on the deck: the closed ones stand across the ship and the open one along it, so that all three fit between the house and the bow
  container(hull, { colour: 'coral', at: [-4.55, deck, 0], turn: -Math.PI / 2 }); openFridge(hull, [-0.1, deck, 1.0]); container(hull, { colour: 'teal', at: [4.2, deck, 0], turn: -Math.PI / 2 });
  s.tick = (t, dt) => { port.tick(t, dt); otter.tick(t, dt); if (s.sky) s.sky.tick(t, cam.position); };
  setScene(s); start(); ready(); }

// ---- the badge: one coral box with the striped flag on its doors, hanging from a dark spreader bar, on plain paper --------------------------------
function badge() {
  const c = document.createElement('canvas'); c.id = 'badge'; document.body.append(c); const r = new THREE.WebGLRenderer({ canvas: c, antialias: true, preserveDrawingBuffer: true }); r.setPixelRatio(devicePixelRatio); r.setSize(innerWidth, innerHeight, false); r.outputColorSpace = THREE.SRGBColorSpace; r.shadowMap.enabled = true;
  const s = new THREE.Scene(); s.background = new THREE.Color('#fffdf6'); s.add(new THREE.HemisphereLight('#ffffff', '#d9a58f', 2.1)); const d = new THREE.DirectionalLight('#fff3dd', 2.7); d.position.set(9, 10, 6); d.castShadow = true; d.shadow.mapSize.set(2048, 2048); d.shadow.normalBias = 0.03; Object.assign(d.shadow.camera, { left: -6, right: 6, top: 6, bottom: -6 }); s.add(d);
  const b = container(s, { colour: 'coral', flag: 'stripes' }), DK = mat('#2b303b', { rough: 0.6 }), H = BOX.h, up = 1.0;
  // the flag is drawn large on the doors, so that it can be read at the size of a badge
  b.flagMesh.scale.set(2.7, 2.7, 1); b.flagMesh.position.set(0.16, H * 0.5, 0);
  box(s, 0, H + up, 0, 4.4, 0.34, 0.5, DK); for (const x of [-2.0, 2.0]) box(s, x, H + up, 0, 0.36, 0.3, 2.1, DK); box(s, 0, H + up + 0.34, 0, 0.9, 0.3, 0.7, DK);
  for (const x of [-1, 1]) for (const z of [-1, 1]) { const g = new THREE.Vector3(x * 2.0, H + up + 0.05, z * 0.95), q = new THREE.Vector3(x * 2.55, H, z * 1.0), m = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, g.distanceTo(q), 10), DK); m.position.copy(g).add(q).multiplyScalar(0.5); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), g.clone().sub(q).normalize()); s.add(m); }
  const v = camOf({ eye: [16, 5.4, 6.0], at: [0.4, 1.8, 0], fov: 22 }), k = new THREE.PerspectiveCamera(v.fov, innerWidth / innerHeight, 0.1, 200); k.position.set(...v.eye); k.lookAt(...v.at);
  r.render(s, k); requestAnimationFrame(() => { r.render(s, k); window.shotReady = true; }); }

// ---- the invitation: Port Builder's own build view by day on the sample dock, 72 seconds after it was built, so that a ship lies at both berths and boxes are in the bays and on the road ----
async function invite() {
  const { makeDock, VIEWS } = await import('../../levels/7-port-builder/dock.js'), { sampleWorld } = await import('../../levels/7-port-builder/sample.js');
  const D = makeDock({ flag: 'stripes', world: sampleWorld() }); Object.assign(D.s, camOf(VIEWS.build)); D.sim.step(+(QS.get('after') || 72)); setScene(D.s); start(); ready(8); }

({ postcard, cover, fact, badge, invite })[shot]();
