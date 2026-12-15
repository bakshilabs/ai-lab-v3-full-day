// The place of Hand-off Debugger (BRIEF.md "Place, time and light", "The camera", "What happened"): the yard and the quay at 16:00 in sea fog,
// seen at eye level by a camera that walks south along the message tube from the gate to the quay and stops at four places. Everything that is a
// box, an agent, a person, a lorry, a carrier, the tube or a sound is the shared port's (../../port/). This file places and moves them, and adds
// the level's own furniture: the gate's small digital clock, the wet square on pad 1, the cold box's plug on the ground, the veils of fog round
// the boxes on the pads, the job tag's hooks, the brass collars and the path the camera walks. What the three boxes do comes from port/sim.js.
import { THREE, mat, box, cyl, ball, group, canvasTex } from '../../port/mats.js';
import { portScene, portCamera, buildPort } from '../../port/port.js';
import { PLACES, PADS, CRANE_PLACES, QUAY_EDGE, TUBE_Y, BOX } from '../../port/layout.js';
import { agent } from '../../port/agents.js';
import { person, gull, seal, crab, lantern, flask, mug } from '../../port/folk.js';
import { container, lorry, carrier } from '../../port/boxes.js';
import { sound } from '../../port/port-sound.js';
import { tw, wait, ease, view, cam } from '../../../level-kit/stage.js';

export const HOUR = 16;
const EYE = 1.55;
// the four stops, in the order walked (BRIEF.md "The camera"): where the camera stands and what it looks at
export const STOPS = [
  { name: 'gate', eye: [-0.6, EYE, -28.5], at: [1.0, 1.3, -17.0], fov: 54 },
  { name: 'hut', eye: [-2.2, EYE, -11.6], at: [-1.6, 3.2, 0.0], fov: 58 },
  { name: 'crane', eye: [-2.0, EYE, -1.0], at: [-3.0, 1.15, 13.0], fov: 54 },
  { name: 'mast', eye: [-29.0, EYE + 0.2, 16.9], at: [-38.6, 4.2, 20.8], fov: 54 },
];
// the ways between the stops: the points the camera passes, so that it never walks through the hut, a pad, a box or a crane's leg
export const WAYS = [
  [STOPS[0].eye, [-2.2, EYE, -19.0], STOPS[1].eye],
  [STOPS[1].eye, [-4.3, EYE, -6.5], [-4.3, EYE, -1.2], STOPS[2].eye],
  // (the side walk along the quay edge: the camera steps over the tube twice between two of its posts, at z = 2.6 and at x = -14.6, goes
  //  round pad 1, and walks west at the quay edge)
  [STOPS[2].eye, [-3.6, EYE, 2.6], [-8.0, EYE, 2.6], [-14.6, EYE, 6.0], [-14.6, EYE, 16.6], [-20.0, EYE + 0.1, 16.8], STOPS[3].eye],
];
// the test view (BRIEF.md step 7): at the crane foot, under crane B, looking north along the tube into the fog with the pads in front
// (first pictures: from under crane B its leg stood in the middle of the picture; the camera now stands in front of the crane's legs)
// (second pictures: at eye height the test boxes, two high on the pads, filled the picture; the camera now looks down over them from the quay edge)
export const TEST_CAM = { eye: [3.0, 6.2, 18.6], at: [-2.0, 1.0, 2.0], fov: 56 };
// the brass collars of the three hand-offs (on the tube; the names are the brief's)
export const COLLARS = { bl: { name: 'Beacon to Lofty', at: [-11.5, 13.0] }, lt: { name: 'Lofty to Tally', at: [-5.4, 7.2] }, tr: { name: 'Tally to Rumble', at: [-5.4, -17.4] } };
export const COLLAR_STOP = { bl: 2, lt: 2, tr: 0 };
// box 08 in Long Stay, row B, place 4, where Tally stood it
export const ROWB4 = [1.6, 0, -6.2];

export function makeWorld({ flag = 'stripes', inside = 'kites' } = {}) {
  const s = portScene(HOUR, { half: 40, centre: [-10, 0, -2] });
  portCamera(s, { eye: [...STOPS[0].eye], at: [...STOPS[0].at], fov: STOPS[0].fov, near: 0.05 });
  const port = buildPort(s, { hour: HOUR, flag, near: [-3, -4], lorries: 0, cranes: { A: CRANE_PLACES.W2.x, B: CRANE_PLACES.M1.x, C: CRANE_PLACES.E2.x } });
  port.setClock(16, 0); port.board.set([]);
  // the sea fog of 16:00 (BRIEF.md: things further than about four squares are pale shapes, and further than six are gone)
  const FOG = 0.05; s.scene.fog.density = Math.max(s.scene.fog.density, FOG); s.fogK = s.scene.fog.density;
  const cast = [], extra = [];
  const faceTo = (o, x, z, add = 0) => { o.rotation.y = Math.atan2(x - o.position.x, z - o.position.z) + add; return o; };

  // ---- the agents at their stops ---------------------------------------------------------------------------------------------------
  const rumble = agent(s.g, 'rumble', { at: [2.0, 0, -22.2], flag, mood: 'wonder' }); faceTo(rumble, STOPS[0].eye[0], STOPS[0].eye[2], 0.25); rumble.ask(true); cast.push(rumble);
  const car = carrier(s.g, { at: [1.9, 0, -5.4], turn: Math.PI / 2 }); cast.push(car);
  const tally = agent(car, 'tally', { at: [car.seat.x, car.seat.y + 0.62, car.seat.z], flag, mood: 'neutral' }); tally.scale.setScalar(1.25); cast.push(tally);
  // Tally looks down at the camera at the hut (its rotation is inside the carrier's, which is turned a quarter)
  tally.rotation.y = Math.atan2(STOPS[1].eye[0] - car.position.x, STOPS[1].eye[2] - car.position.z) - car.rotation.y;
  const lofty = agent(s.g, 'lofty', { at: [0.9, 0, 2.2], flag, mood: 'happy' }); faceTo(lofty, STOPS[2].eye[0], STOPS[2].eye[2], 0.15); cast.push(lofty);
  const beacon = agent(s.g, 'beacon', { at: [port.beaconTop.x, port.beaconTop.y, port.beaconTop.z], flag, mood: 'happy' }); faceTo(beacon, STOPS[3].eye[0], STOPS[3].eye[2]); beacon.parts.lamp && beacon.parts.lamp(1); cast.push(beacon);
  const AG = { rumble, tally, lofty, beacon };
  car.userData.home = car.position.clone(); car.userData.homeRot = car.rotation.y;

  // ---- Priya's lorry at the gate, its bed empty, and Priya on the step with her flask ------------------------------------------------
  const lor = lorry(s.g, { at: [4.6, 0, -19.2], turn: -Math.PI / 2 + 0.25, colour: '#1f7f86' }); cast.push(lor); lor.userData.home = lor.position.clone();
  const priya = person(s.g, 'priya', { at: [3.4, 0.55, -23.4], pose: 'sit', mood: 'flat' }); faceTo(priya, -2, -28); priya.hold(flask(null), 'R', [0, -0.12, 0.08]); cast.push(priya);
  // the gate's small digital clock on its post (the level's own; the clocks of the port are digital)
  const clockC = document.createElement('canvas'); clockC.width = 320; clockC.height = 120; const clockT = new THREE.CanvasTexture(clockC); clockT.colorSpace = THREE.SRGBColorSpace;
  const clockG = group(s.g, -4.6, 0, -21.8); faceTo(clockG, STOPS[0].eye[0], STOPS[0].eye[2]); box(clockG, 0, 0, 0, 0.16, 2.6, 0.16, mat('#3a3f48', { rough: 0.5, metal: 0.4 }));
  box(clockG, 0, 2.55, -0.06, 2.0, 0.82, 0.1, mat('#1c2230', { rough: 0.4 }));
  const clockMesh = new THREE.Mesh(new THREE.PlaneGeometry(1.86, 0.7), new THREE.MeshStandardMaterial({ map: clockT, emissive: '#ffffff', emissiveMap: clockT, emissiveIntensity: 0.5, roughness: 0.4 })); clockMesh.position.set(0, 2.55, 0.0); clockG.add(clockMesh);
  clockG.userData.kind = 'board'; port.addHalo(clockG, 0, 2.55, 0.3, 3.2, '#ffd9a8');
  { const x = clockC.getContext('2d'); x.fillStyle = '#121722'; x.fillRect(0, 0, 320, 120); x.fillStyle = '#ffd9a8'; x.font = '900 82px Courier New, monospace'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('16:00', 160, 64); clockT.needsUpdate = true; }

  // ---- the boxes: box 08 in row B, place 4; the three pads (pad 1 empty and wet, box 09 on pad 2, the child's box 07 on pad 3) ----------
  const b08 = container(s.g, { colour: 'coral', number: '08', at: [...ROWB4], turn: Math.PI / 2 + 0.35 }); cast.push(b08);
  const padTop = 0.08, DOORS_N = Math.PI / 2;
  const b09 = container(s.g, { colour: 'white', number: '09', fridge: true, at: [PADS[2].x, padTop, PADS[2].z], turn: DOORS_N }); cast.push(b09);
  const b07 = container(s.g, { colour: 'coral', number: '07', flag, inside, at: [PADS[3].x, padTop, PADS[3].z], turn: DOORS_N }); cast.push(b07);
  const wet = new THREE.Mesh(new THREE.PlaneGeometry(BOX.w + 0.3, BOX.l + 0.2), new THREE.MeshStandardMaterial({ color: '#4c5560', roughness: 0.08, metalness: 0.3, transparent: true, opacity: 0.55 })); wet.rotation.x = -Math.PI / 2; wet.position.set(PADS[1].x, 0.095, PADS[1].z); s.g.add(wet);
  const plug = port.pads[2].plug; plug.lamp(0);
  // the cold box's plug lies on the ground beside the post, with its cable
  const plugG = group(s.g, PADS[2].x - 1.9, 0.06, PADS[2].z - 2.4); box(plugG, 0, 0, 0, 0.26, 0.14, 0.18, mat('#2a2b30', { rough: 0.6 })); for (const dz of [-0.05, 0.05]) box(plugG, -0.17, 0.04, dz, 0.1, 0.03, 0.03, mat('#c9ccd2', { metal: 0.8, rough: 0.3 }));
  const cable = new THREE.Mesh(new THREE.TorusGeometry(0.55, 0.035, 6, 18, Math.PI * 1.2), mat('#2a2b30', { rough: 0.7 })); cable.rotation.x = -Math.PI / 2; cable.position.set(0.5, 0.0, 0.2); plugG.add(cable); plugG.userData.kind = 'plug';
  // a veil of fog round each box on a pad, until Finn's lantern reaches it (BRIEF.md step 3: "only a blur of colour until the lantern reaches it")
  const fogCol = s.scene.fog.color.clone();
  const veil = (b) => { const m = new THREE.Mesh(new THREE.BoxGeometry(BOX.l + 0.5, BOX.h + 0.5, BOX.w + 0.5), new THREE.MeshBasicMaterial({ color: fogCol, transparent: true, opacity: 0.62, depthWrite: false, fog: false })); m.position.set(0, BOX.h / 2, 0); b.add(m); m.raycast = () => {}; b.userData.veil = m; return m; };
  veil(b09); veil(b07);
  const wetVeil = new THREE.Mesh(new THREE.PlaneGeometry(BOX.w + 1, BOX.l + 1), new THREE.MeshBasicMaterial({ color: fogCol, transparent: true, opacity: 0.6, depthWrite: false, fog: false })); wetVeil.rotation.x = -Math.PI / 2; wetVeil.position.set(PADS[1].x, 0.11, PADS[1].z); s.g.add(wetVeil);
  const revealed = { 1: false, 2: false, 3: false };
  const veilOf = (n) => (n === 1 ? wetVeil : n === 2 ? b09.userData.veil : b07.userData.veil);
  async function reveal(n, sec = 0.8) { if (revealed[n]) return; revealed[n] = true; const v = veilOf(n), o0 = v.material.opacity; await tw(sec, (k) => { v.material.opacity = o0 * (1 - k); }); v.visible = false; }
  function unreveal() { for (const n of [1, 2, 3]) { revealed[n] = false; const v = veilOf(n); v.visible = true; v.material.opacity = n === 1 ? 0.6 : 0.62; } }

  // ---- the people: Finn ahead with his lantern, Marla behind the camera, Jonah in the fog by crane B ---------------------------------------
  const finn = person(s.g, 'finn', { at: [-1.6, 0, -23.8], pose: 'stand', mood: 'grin' }); const lant = lantern(null); finn.hold(lant, 'R', [0, -0.2, 0.06]); lant.on(1); cast.push(finn);
  const marla = person(s.g, 'marla', { at: [0.2, 0, -25.0], pose: 'stand', mood: 'smile' }); marla.hold(mug(null), 'R', [0, -0.12, 0.08]); cast.push(marla);
  const jonah = person(s.g, 'jonah', { at: [-9.5, 0, 16.5], pose: 'stand', mood: 'smile' }); jonah.visible = false; cast.push(jonah);
  // the animals: Chip on a bollard by the pads, a crab, Salty in the black water under the mast
  const chip = gull(s.g, { at: [6.6, 0.1, 4.2], turn: 2.4, name: 'Chip' }); const crabby = crab(s.g, { at: [-0.4, 0.02, -9.0] }); const salty = seal(s.g, { at: [-36, port.tide ? port.tide() : -1, 24] });
  cast.push(chip, crabby, salty);

  // ---- the brass collars on the tube; the child's collar with the house flag that Jonah fits on "Lofty to Tally" ---------------------------
  const collars = {}; for (const [k, c] of Object.entries(COLLARS)) { collars[k] = port.tube.collar(k, c.at); collars[k].userData.kind = 'canister'; }
  const flagCollar = group(s.g, COLLARS.lt.at[0], TUBE_Y, COLLARS.lt.at[1]); { const m = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.42, 22), mat('#d9ad5a', { rough: 0.2, metal: 0.95 })); m.rotation.x = Math.PI / 2; flagCollar.add(m);
    cyl(flagCollar, 0, 0.3, 0, 0.012, 0.5, mat('#c99a48', { metal: 0.9, rough: 0.3 })); }
  const flagPlane = new THREE.Mesh(new THREE.PlaneGeometry(0.42, 0.28), new THREE.MeshStandardMaterial({ color: '#ffffff', side: THREE.DoubleSide, roughness: 0.7 })); flagPlane.position.set(0.22, 0.68, 0); flagCollar.add(flagPlane); flagCollar.visible = false; flagCollar.userData.flagPlane = flagPlane;
  const cloth = group(s.g, COLLARS.lt.at[0], TUBE_Y, COLLARS.lt.at[1]); { const m = new THREE.Mesh(new THREE.CylinderGeometry(0.27, 0.27, 0.34, 18), mat('#e9e1cf', { tex: 'straw', rough: 0.95 })); m.rotation.x = Math.PI / 2; cloth.add(m); } cloth.visible = false;

  // ---- the stations (the canisters the child opens) ---------------------------------------------------------------------------------------
  const ST = port.tube.stations; const STATION = { rumble: ST.rumble, tally: ST.tally, lofty: ST.lofty, beacon: ST.beacon };
  const fr = stationFracs(port);

  // ---- the tick ---------------------------------------------------------------------------------------------------------------------------
  s.tick = (t, dt) => { port.tick(t, dt); for (const o of cast) o.tick && o.tick(t, dt); for (const f of extra) f(t, dt); if (s.sky) s.sky.tick(t, cam.position); };

  // ---- where everyone stands at a stop: Finn a little ahead on the right of the line of sight, Marla at the left edge ---------------------
  const relTo = (v, r, f) => { const e = v.eye, a = v.at; const F = new THREE.Vector2(a[0] - e[0], a[2] - e[2]).normalize(), R = new THREE.Vector2(-F.y, F.x); return [e[0] + R.x * r + F.x * f, 0, e[2] + R.y * r + F.y * f]; };
  const FINN_AT = [[0.55, 3.4], [0.75, 3.3], [0.7, 3.1], [0.4, 3.2]], MARLA_AT = [[-1.55, 2.3], [-1.6, 2.3], [-1.65, 2.25], [-1.6, 2.3]];
  function standAt(i) { const v = STOPS[i]; finn.position.set(...relTo(v, ...FINN_AT[i])); marla.position.set(...relTo(v, ...MARLA_AT[i]));
    faceTo(finn, v.eye[0], v.eye[2], 0.9); finn.pose('stand'); finn.lookAt(v.eye[0], v.eye[1], v.eye[2]); faceTo(marla, v.eye[0], v.eye[2], -0.5); marla.pose('stand'); marla.lookAt(v.eye[0], v.eye[1], v.eye[2]); }
  standAt(0);
  // walking: the camera goes along the way in `sec` seconds; Finn walks ahead and Marla behind; the steps sound on the wet stone
  const pathPt = (pts, k) => { const L = []; let tot = 0; for (let i = 0; i < pts.length - 1; i++) { const d = Math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][2] - pts[i][2]); L.push(d); tot += d; }
    let d = k * tot; for (let i = 0; i < L.length; i++) { if (d <= L[i] || i === L.length - 1) { const q = L[i] ? Math.min(1, d / L[i]) : 1; return pts[i].map((v, j) => v + (pts[i + 1][j] - v) * q); } d -= L[i]; } return pts[pts.length - 1]; };
  async function walk(from, to, sec = 4, ok = () => true) { const fwd = to > from, way = fwd ? WAYS[from] : [...WAYS[to]].reverse(), A = STOPS[from], B = STOPS[to];
    finn.pose('walk', 0); marla.pose('walk', 0); let step = 0;
    await tw(sec, (k) => { if (!ok()) return; const e = ease(k), p = pathPt(way, e), ahead = pathPt(way, Math.min(1, e + 0.12)), at0 = [ahead[0], 1.25, ahead[2]];
      // the look: from the stop's own view, along the way, into the next stop's own view
      const w0 = Math.max(0, 1 - k * 4), w1 = Math.max(0, k * 4 - 3), lookA = A.at, lookB = B.at, look = at0.map((v, j) => v * (1 - w0 - w1) + lookA[j] * w0 + lookB[j] * w1);
      s.eye = [p[0], p[1] + Math.sin(k * 40) * 0.02, p[2]]; s.at = look; s.fov = A.fov + (B.fov - A.fov) * e;
      const f = pathPt(way, Math.min(1, e + 0.1)), m = pathPt(way, Math.max(0, e - 0.04)); finn.position.set(f[0] + 0.5, 0, f[2]); faceTo(finn, ahead[0] + 0.5, ahead[2] + (fwd ? 0.01 : 0)); marla.position.set(m[0] - 0.4, -50, m[2]);
      finn.pose('walk', Math.sin(k * 30)); const st = Math.floor(k * 14); if (st !== step) { step = st; sound('tick', { gain: 0.12 }); } });
    if (!ok()) return; s.eye = [...B.eye]; s.at = [...B.at]; s.fov = B.fov; standAt(to); }
  function jumpTo(i) { const v = STOPS[i]; s.eye = [...v.eye]; s.at = [...v.at]; s.fov = v.fov; standAt(i); }

  // ---- Finn goes to a pad and holds up the lantern, in 2 seconds ---------------------------------------------------------------------------
  async function finnTo(n, sec = 2) { const p0 = finn.position.clone(), Q = new THREE.Vector3(PADS[n].x + (n === 1 ? 1.2 : -0.6), 0, PADS[n].z - 2.6); faceTo(finn, Q.x, Q.z);
    await tw(sec * 0.75, (k) => { finn.position.lerpVectors(p0, Q, ease(k)); finn.pose('walk', Math.sin(k * 14)); }); faceTo(finn, PADS[n].x, PADS[n].z); finn.pose('point'); sound('creak', { gain: 0.3 }); lant.on(1.6); await reveal(n, sec * 0.25); }

  // ---- screen helpers -------------------------------------------------------------------------------------------------------------------
  const v3 = new THREE.Vector3(), box3 = new THREE.Box3();
  const toView = (p) => { v3.set(p[0], p[1], p[2]).project(cam); return [(v3.x + 1) / 2 * view.clientWidth, (1 - v3.y) / 2 * view.clientHeight, v3.z < 1]; };
  const inView = (p, m = 30) => { const [x, y, ok] = toView(p); return ok && x > m && x < view.clientWidth - m && y > m && y < view.clientHeight - m; };
  const rectOf = (o) => { box3.setFromObject(o); const xs = [], ys = []; for (const x of [box3.min.x, box3.max.x]) for (const y of [box3.min.y, box3.max.y]) for (const z of [box3.min.z, box3.max.z]) { const [a, b] = toView([x, y, z]); xs.push(a); ys.push(b); } return { x0: Math.min(...xs), x1: Math.max(...xs), y0: Math.min(...ys), y1: Math.max(...ys) }; };
  const wpos = (o, dy = 0) => { const w = new THREE.Vector3(); o.getWorldPosition(w); return [w.x, w.y + dy, w.z]; };
  const headOf = (o) => { box3.setFromObject(o); const c = new THREE.Vector3(); box3.getCenter(c); return toView([c.x, box3.max.y, c.z]); };

  return { s, port, cast, extra, AG, rumble, tally, lofty, beacon, car, lor, priya, finn, marla, jonah, lant, b07, b08, b09, plug, plugG, wet, collars, flagCollar, cloth, STATION, fr, chip, crabby, salty, clockG,
    standAt, walk, jumpTo, finnTo, reveal, unreveal, revealed, faceTo, toView, inView, rectOf, wpos, headOf, relTo, FOG };
}

// the fraction along the tube's main route at each agent's station, measured by sampling (as levels/1-agent-jobs/scene.js does)
export function stationFracs(port) { const path = port.tube.routes.main, st = port.tube.stations, out = {}; const N = 600, pts = []; for (let i = 0; i <= N; i++) pts.push(path.getPointAt(i / N));
  const near = (x, z) => { let best = 0, bd = Infinity; pts.forEach((p, i) => { const d = (p.x - x) ** 2 + (p.z - z) ** 2; if (d < bd) { bd = d; best = i; } }); return best / N; };
  for (const n of ['beacon', 'lofty', 'tally', 'rumble']) out[n] = near(st[n].at.x, st[n].at.z);
  for (const [k, c] of Object.entries(COLLARS)) out[k] = near(c.at[0], c.at[1]);
  return out; }
