// The place of Port Rush (BRIEF.md "Place, time and light", "The camera", "The eight events"): the glass room at the top of the control tower,
// 17:30 to 20:30, looking east and a little north over the whole port. The camera never moves during a run. Everything that is a box, a ship, a
// crane, an agent, a person, a lorry, a carrier, the tube or a sound is the shared port's (../../port/). This file places them and moves them
// as a function of the shift's clock (minutes since 17:30) and of what has been decided so far, so that the same evening always looks the same,
// however long the child takes. What happens to the boxes is decided by port/sim.js; what is shown here only follows it.
import { THREE, mat, box, cyl, group } from '../../port/mats.js';
import { portScene, portCamera, buildPort } from '../../port/port.js';
import { portLook, lightScene } from '../../port/sky.js';
import { PLACES, PADS, CRANE_PLACES, QUAY_EDGE, RAIL_Z, BOX, SHIPS, tideY } from '../../port/layout.js';
import { agent } from '../../port/agents.js';
import { unitFor, reduced } from '../../../engage/base.js';
import { person, gull, seal, cat, mug, spyglassProp, oilcan } from '../../port/folk.js';
import { container, ship, lorry, carrier, hospitalBoat, slip3d } from '../../port/boxes.js';
import { sound } from '../../port/port-sound.js';
import { view, cam } from '../../../level-kit/stage.js';

export const START = 17.5;
// the camera: inside the glass room, a step back from the great east window, looking east and a little north and down over the port
// (port/QUESTIONS.md 2: the terrace that the port's builder added on the east side stood in front of this camera and hid the port; this level
//  draws the balcony as the direction's narrow ring, see narrowBalcony below)
export const CAM = { eye: [-39.1, 24.38, 15.4], at: [20, 4, 10], fov: 52 };
// while an hour runs the camera stands at the glass itself, with Marla and Finn behind it (PROUD-PLAN round 2 item 1)
export const WORK = { eye: [-36.1, 25.2, 15.4], at: [22, -2, 8], fov: 58 };
export const EV_MIN = { e1: 10, e2: 30, e3: 45, e4: 60, e5: 70, e6: 100, e7: 135, e8: 160 };
const toMin = (hhmm) => { const [h, m] = hhmm.split(':').map(Number); return (h - 17) * 60 + m - 30; };
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const lerp = (a, b, k) => a + (b - a) * k;
const ez = (k) => { k = clamp(k); return k * k * (3 - 2 * k); };
const seg = (m, a, b) => ez((m - a) / (b - a));

export function makeWorld({ flag = 'stripes' } = {}) {
  const s = portScene(START, { half: 60, centre: [-6, 0, 4] });
  portCamera(s, { eye: [...CAM.eye], at: [...CAM.at], fov: CAM.fov, near: 0.05, far: 2400 });
  const port = buildPort(s, { hour: START, flag, near: [-6, 4], lorries: 0, cranes: { A: CRANE_PLACES.W1.x, B: CRANE_PLACES.W2.x, C: CRANE_PLACES.E1.x } });
  port.board.set([]);
  // crane A's frame (the apex, at y = 19 with two legs) and its four stays: not drawn while crane A stands at W1, right in front of the window
  const aFrame = []; for (const o of port.cranes.A.group.children) { if (!o.isMesh && Math.abs(o.position.y - 19) < 0.01 && o.children.length === 2) aFrame.push(o); else if (o.isMesh && o.geometry && o.geometry.parameters && o.geometry.parameters.radiusTop === 0.06) aFrame.push(o); }
  const cast = [], extra = [];
  const faceTo = (o, x, z, add = 0) => { o.rotation.y = Math.atan2(x - o.position.x, z - o.position.z) + add; return o; };
  narrowBalcony(port.tower); lowWindow(port.tower);

  // ---- the glass room: Marla at the window on the left, Finn kneeling on a stool at the right with a small brass telescope ----------------
  const FLOOR = 22.42;
  const marla = person(s.g, 'marla', { at: [-36.82, FLOOR, 14.68], pose: 'stand', mood: 'smile' }); faceTo(marla, -28, 6); const mg = mug(null); marla.hold(mg, 'R', [0, -0.12, 0.08]); cast.push(marla);
  const stool = group(s.g, -36.9, FLOOR, 16.45); cyl(stool, 0, 0, 0, 0.24, 0.52, mat('#9a7048', { tex: 'planks', rough: 0.7 })); cyl(stool, 0, 0.52, 0, 0.27, 0.06, mat('#7a5638', { rough: 0.6 }));
  const finn = person(s.g, 'finn', { at: [-36.9, FLOOR + 0.55, 16.45], pose: 'sit', mood: 'grin' }); faceTo(finn, -20, 22); const tele = spyglassProp(null); finn.hold(tele, 'R', [0, -0.1, 0.1]); cast.push(finn);
  const turnPeople = (toChild) => { if (toChild) { faceTo(marla, CAM.eye[0], CAM.eye[2], 0.15); marla.lookAt(...CAM.eye); faceTo(finn, CAM.eye[0], CAM.eye[2], -0.2); finn.lookAt(...CAM.eye); }
    else { faceTo(marla, -28, 6); marla.look(null); faceTo(finn, -20, 22); finn.look(null); } };

  // ---- the ships: Puffin at the West berth all evening, Kittiwake coming in two hours late to the Middle berth ------------------------------
  const PAL = ['coral', 'teal', 'blue', 'green', 'white', 'rust', 'violet'];
  const tide0 = tideY(START);
  const zOf = (n) => QUAY_EDGE + SHIPS[n].w / 2 + 0.7;
  const puffin = ship(s.g, 'puffin', { at: [-24, zOf('puffin')], turn: 0, water: tide0, boxes: ['teal', 'coral', 'blue', 'green'], lights: 0.3 }); cast.push(puffin);
  const kitti = ship(s.g, 'kittiwake', { at: [74, zOf('kittiwake') + 8], turn: Math.PI, water: tide0, boxes: ['blue', 'rust', 'green', 'white', 'teal', 'coral', 'blue', 'green', 'white', 'rust', 'teal', 'coral'], lights: 1 }); cast.push(kitti);
  // box 50, violet with a blue cross, under the others on Kittiwake's deck: one deck box is replaced by it
  const kHull = kitti.children[0]; const slot = kitti.deckBoxes[1]; slot.visible = false;
  const b50deck = container(kHull, { colour: 'violet', number: '50', cross: true, at: [slot.position.x, slot.position.y, slot.position.z], lite: false }); cast.push(b50deck);
  const bo = person(kHull, 'bo', { at: [-6.9, 5.74, 3.05], pose: 'stand', mood: 'smile' }); bo.rotation.y = Math.PI / 2; const bsp = spyglassProp(null); bo.hold(bsp, 'R', [0, -0.1, 0.1]); cast.push(bo);

  // ---- the agents at their posts -------------------------------------------------------------------------------------------------------
  const lofty = agent(s.g, 'lofty', { at: [-8.4, 0, 12.4], flag, mood: 'happy' }); faceTo(lofty, -6, 20); cast.push(lofty);
  const rumble = agent(s.g, 'rumble', { at: [-6.4, 0, -18.6], flag, mood: 'happy' }); faceTo(rumble, 0, -22); cast.push(rumble);
  const beacon = agent(s.g, 'beacon', { at: [port.beaconTop.x, port.beaconTop.y, port.beaconTop.z], flag, mood: 'happy' }); cast.push(beacon);
  const atlas = agent(s.g, 'atlas', { at: [-34.6, 0, 9.2], flag, turn: Math.PI / 2, mood: 'proud' }); cast.push(atlas);
  // two straddle carriers on the apron; Tally rides the first
  const car1 = carrier(s.g, { at: [-20, 0, 7.6] }); cast.push(car1);
  const tally = agent(car1, 'tally', { at: [car1.seat.x, car1.seat.y + 0.62, car1.seat.z], flag, mood: 'happy' }); tally.scale.setScalar(1.25); cast.push(tally);
  const car2 = carrier(s.g, { at: [8, 0, 7.6], trim: '#1f9a96' }); cast.push(car2);
  const load1 = container(null, { colour: 'teal', lite: true }), load2 = container(null, { colour: 'coral', lite: true });
  const b50 = container(null, { colour: 'violet', number: '50', cross: true }); cast.push(b50);
  // box 41: its slip soaked by the fog, at the west end of the apron beside Roll-call Square; it holds school dinners that must be kept cold
  const b41 = container(s.g, { colour: 'white', number: '41', fridge: true, at: [-33.2, 0.02, 9.8], turn: Math.PI / 2 }); cast.push(b41);
  const slip41 = slip3d(s.g, { number: '41', inside: '', by: '', leaves: '', care: '' }, { at: [-33.2 + 1.13, 1.4, 9.8 - 1.2], turn: Math.PI / 2 }); slip41.scale.setScalar(1.3);
  const slip41new = slip3d(s.g, { number: '41', inside: 'School dinners', by: 'lorry', leaves: '19:00', care: 'cold' }, { at: [-33.2 + 1.13, 1.4, 9.8 + 0.2], turn: Math.PI / 2 }); slip41new.scale.setScalar(1.3); slip41new.visible = false;
  const post41 = group(s.g, -31.0, 0, 12.0); box(post41, 0, 0, 0, 0.36, 1.3, 0.36, mat('#f4f2ec', { rough: 0.4 })); const lamp41 = new THREE.MeshStandardMaterial({ color: '#d8ffe0', emissive: '#2fe07a', emissiveIntensity: 0, roughness: 0.2 }); const lb = new THREE.Mesh(new THREE.SphereGeometry(0.11, 12, 8), lamp41); lb.position.set(0, 1.42, 0); post41.add(lb);
  // the crooked box on pad 2, for the evening when Lofty kept lifting in the wind
  const crooked = container(s.g, { colour: 'rust', at: [PADS[2].x + 0.4, 0.1, PADS[2].z + 0.5], turn: 0.42 }); crooked.visible = false; crooked.rotation.z = 0.06; cast.push(crooked);
  // the people out in the port
  const jonah = person(s.g, 'jonah', { at: [CRANE_PLACES.E1.x - 3.9, 0, RAIL_Z - 2.9], pose: 'reach', mood: 'smile' }); faceTo(jonah, CRANE_PLACES.E1.x - 3.2, RAIL_Z - 2.2); jonah.hold(oilcan(null), 'R', [0, -0.1, 0.08]); cast.push(jonah);
  const priya = person(s.g, 'priya', { at: [-4.4, 0, -25.2], pose: 'stand', mood: 'smile' }); faceTo(priya, -7, -19); cast.push(priya);
  const asha = person(s.g, 'asha', { at: [-41.6, 0.02, 4.6], pose: 'stand', mood: 'flat' }); faceTo(asha, -38, 9); cast.push(asha);
  const trolley = group(s.g, -40.6, 0.02, 4.0); box(trolley, 0, 0.25, 0, 0.9, 0.08, 0.6, mat('#8a8f96', { metal: 0.5, rough: 0.4 })); for (const sx of [-0.35, 0.35]) cyl(trolley, sx, 0.12, 0.3, 0.12, 0.06, mat('#2a2b30', { rough: 0.7 }), { rx: Math.PI / 2 });
  const crate = group(trolley, 0, 0.33, 0); box(crate, 0, 0, 0, 0.7, 0.5, 0.5, mat('#7f5ac2', { rough: 0.5 })); { const cr = mat('#2f6fd0', { rough: 0.5 }); box(crate, 0, 0.12, 0.255, 0.1, 0.3, 0.01, cr); box(crate, 0, 0.22, 0.255, 0.3, 0.1, 0.01, cr); } crate.visible = false;
  const boat = hospitalBoat(s.g, { at: [-46.5, 2.6], turn: Math.PI, water: tide0 }); cast.push(boat);
  const boatCrate = group(boat.children[0], 0.9, 0.55, 0); box(boatCrate, 0, 0, 0, 0.7, 0.5, 0.5, mat('#7f5ac2', { rough: 0.5 })); boatCrate.visible = false;
  // the wake behind the boat as it crosses
  const wake = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0, depthWrite: false })); wake.rotation.x = -Math.PI / 2; s.g.add(wake);
  // the hospital's windows (port.js lights them all at night; here only one is lit, and a second when the medicine arrives)
  const hospWin = []; port.hospital.traverse((o) => { if (o.isMesh && o.material && o.material.emissive && o.material.emissive.getHexString() === 'ffe0b0') hospWin.push(o.material); });
  // SP-3 (docs/redesign/engagement/BUILD-PLAN.md): how far each window is lit by the medicine's arrival, from 0. The even windows are the ground floor and the odd ones the floor above
  const hospLit = hospWin.map(() => 0), lightHospital = (i, v) => { hospLit[i] = v; }, hospitalDark = () => { hospLit.fill(0); hospCame = false; }, hospitalWaits = () => { hospLit.fill(0); hospCame = true; }; let hospCame = false;   // from the moment the medicine comes every window is dark until its own turn
  // the windows in the order of the picture: the ground floor from left to right, and then the floor above from left to right
  const hospOrder = [0, 1].flatMap((f) => hospWin.map((_, i) => i).filter((i) => i % 2 === f).sort((a, b) => b - a));
  // engagement review C, Smart Port, number 1: in this level only, the blue cross stands above the windows, clear of them and a little in front of the wall and the roof's edge, and it and the wall are lit while the round picture shows the hospital
  const hospSign = port.hospital.children.find((o) => o.isMesh && o.geometry.type === 'PlaneGeometry'), hospLamp = new THREE.PointLight('#dfe8ff', 0, 18, 1.1); let hospSeen = false, hospK = 0;
  hospSign.position.set(5.42, 5.98, 0.5); hospSign.material = hospSign.material.clone(); hospSign.material.emissive = new THREE.Color('#ffffff'); hospSign.material.emissiveMap = hospSign.material.map; hospSign.material.emissiveIntensity = 0;
  { const back = box(port.hospital, 5.36, 4.83, 0.5, 0.1, 2.3, 2.3, mat('#dfe3e8', { rough: 0.6 })); back.castShadow = false; } hospLamp.position.set(13, 9.5, 1); port.hospital.add(hospLamp);
  const hospitalSeen = (on) => { hospSeen = on; }; extra.push((t, dt) => { const w = hospSeen ? 1 : 0; if (hospK === w) return; hospK = hospSeen ? 1 : Math.max(0, hospK - dt * 4); hospSign.material.emissiveIntensity = 0.95 * hospK; hospLamp.intensity = 36 * hospK; });
  // SP-4: small bursts of drops blown sideways across the picture, outside the glass, and the quay lamps swaying. The picture's free middle is used, clear of the clock, the gauge and the rack
  const quayLamps = port.toys.filter((o) => o.userData.kind === 'lamp'), aim = new THREE.Vector3(), side = new THREE.Vector3();
  // the shared drops take the scene's light and were too dark to see against the evening, so the drops are the shared unlit blocks in the colours of water; they also fly fast and straight, as rain does in a strong wind
  // engagement review C: the rain is long thin pieces, driven sideways across the window
  const RAIN = 64, rainM = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshBasicMaterial({ color: '#ffffff', toneMapped: false }), RAIN), rain = Array.from({ length: RAIN }, () => ({ left: 0, life: 1, at: new THREE.Vector3(), v: new THREE.Vector3(), q: new THREE.Quaternion(), u: 1, len: 1 })), rainO = new THREE.Object3D(), alongX = new THREE.Vector3(1, 0, 0), rainC = ['#9bd6f4', '#cfeaf8', '#6fbdea'].map((c) => new THREE.Color(c)); let rainNext = 0;
  rainM.frustumCulled = false; rainM.raycast = () => {}; rainO.scale.set(0, 0, 0); rainO.updateMatrix(); for (let i = 0; i < RAIN; i++) { rainM.setMatrixAt(i, rainO.matrix); rainM.setColorAt(i, rainC[i % 3]); } s.scene.add(rainM);
  function blowDrops(n) { const many = reduced() ? 4 : 20; side.setFromMatrixColumn(cam.matrixWorld, 0); side.y -= 0.16; side.normalize();
    for (let i = 0; i < many; i++) { const r = rain[rainNext]; rainNext = (rainNext + 1) % RAIN; aim.set(-1 + (i + ((n * 37 + i * 17) % 11) / 11) / many * 1.75, -0.22 + ((n * 23 + i * 29) % 31) / 31 * 0.84, 0.5).unproject(cam).sub(cam.position).normalize().multiplyScalar(7).add(cam.position); r.at.copy(aim); r.u = unitFor(cam, aim, view); r.v.copy(side).multiplyScalar(9 * r.u); r.q.setFromUnitVectors(alongX, side); r.len = (0.5 + ((i * 7 + n) % 5) * 0.09) * r.u; r.life = 0.34 + ((i * 5 + n) % 4) * 0.05; r.left = r.life; } }
  extra.push((t, dt) => { let any = false; rain.forEach((r, i) => { if (r.left <= 0 && !r.was) return; r.left -= dt; const on = r.left > 0; r.was = on; any = true; if (on) { r.at.addScaledVector(r.v, dt); const k = Math.min(1, r.left / r.life * 4); rainO.position.copy(r.at); rainO.quaternion.copy(r.q); rainO.scale.set(r.len * k, 0.022 * r.u, 0.022 * r.u); } else rainO.scale.set(0, 0, 0); rainO.updateMatrix(); rainM.setMatrixAt(i, rainO.matrix); }); if (any) rainM.instanceMatrix.needsUpdate = true; });
  const sway = (t, k) => { const a = k * 4 * Math.PI / 180; quayLamps.forEach((h, i) => { h.rotation.z = a * Math.sin(t * 2.6 + i * 0.9); }); };
  // lorries at the gate: Priya's at the front of the lane, the next one behind her, and a late lorry still on Port Road
  const LANE = PLACES.gate.x + 1.6;
  const mkLorry = (c) => { const l = lorry(s.g, { at: [LANE, 0, -60], turn: Math.PI / 2, colour: c, lights: true }); cast.push(l); return l; };
  const lorries = [mkLorry('#1f7f86'), mkLorry('#2c5aa8'), mkLorry('#4f9a3f'), mkLorry('#7f5ac2')];
  // animals
  const chip = gull(s.g, { at: [-30.5, 0.08, 16.8], name: 'Chip' }); cast.push(chip); cast.push(gull(s.g, { at: [-14, 14, 10], fly: true })); cast.push(gull(s.g, { at: [6, 16, 20], fly: true }));
  const salty = seal(s.g, { at: [-14, tide0, 22.5] }); cast.push(salty);
  const anchor = cat(s.g, { at: [-38.3, FLOOR + 0.86, 12.55], turn: 0.4 }); cast.push(anchor);
  const AG = { rumble, tally, lofty, beacon, atlas };

  // ---- the spyglass's views of each event, close, with the faces (BRIEF.md "The canisters, the notes and the spyglass") --------------------
  const wp = (o, dy = 0) => { const v = new THREE.Vector3(); o.getWorldPosition(v); v.y += dy; return v; };
  const near = (target, from, dist, up, fov = 26, look = 0) => { const t = target.clone(), d = from.clone().sub(t).setY(0).normalize(); return { eye: [t.x + d.x * dist, t.y + up, t.z + d.z * dist], at: [t.x, t.y + look, t.z], fov }; };
  const VIEWS = {
    e1: () => near(wp(rumble, 1.3), new THREE.Vector3(-14, 0, -10), 6.5, 1.2, 30),
    e8: () => near(wp(rumble, 1.3), new THREE.Vector3(-14, 0, -10), 6.5, 1.2, 30),
    e2: () => near(wp(tally, 0.8), new THREE.Vector3(-24, 0, -6), 6.5, 1.6, 32, -1.2),
    e3: () => near(wp(tally, 0.8), new THREE.Vector3(-20, 0, -4), 5.0, 0.3, 28, -0.6),
    e6: () => near(wp(tally, 0.8), new THREE.Vector3(-20, 0, -4), 5.0, 0.3, 28, -0.6),
    e4: () => near(wp(bo, 1.4), new THREE.Vector3(-6, 0, 8), 6.0, 0.6, 26),
    e5: () => near(wp(lofty, 1.6), new THREE.Vector3(-14, 0, 2), 6.0, 0.8, 30, -0.6),
    e7: () => near(new THREE.Vector3(PADS[2].x, 2.0, PADS[2].z), new THREE.Vector3(-14, 0, -4), 13, 4.0, 34),
    steps: () => ({ eye: [-41.5, 6.0, -5.0], at: [-51, 0.6, 4], fov: 40 }),
    hospital: () => ({ eye: [-46, 4.0, 8], at: [-60.5, 3.2, -1], fov: 30 }),
    lofty: () => near(wp(lofty, 1.6), new THREE.Vector3(-14, 0, 2), 6.0, 0.8, 30, -0.6),
    // two of the three pictures of the result's strip (PROUD-PLAN round 2 item 4): box 41 and its plug post, and pad 2 in the gust; the plan's view of
    // Asha at the River Steps did not pass (NOTES.md, round 2 item 4), so the middle picture keeps the old view 'steps'
    dinners: () => ({ eye: [-26.6, 2.4, 14.9], at: [-32.4, 1.4, 10.6], fov: 38 }),
    gust: () => ({ eye: [-10.5, 2.6, 12.0], at: [-2.6, 1.6, 9.4], fov: 40 }),
  };
  // the spyglass's views from the front, so that the agent's face is seen (PROUD-PLAN round 2 item 2); the hand-off cards keep VIEWS
  const front = (o, dy, dist, up, fov) => { const t = wp(o, dy), q = new THREE.Quaternion(); o.getWorldQuaternion(q); const f = new THREE.Vector3(0, 0, 1).applyQuaternion(q).setY(0).normalize(); return { eye: [t.x + f.x * dist, t.y + up, t.z + f.z * dist], at: [t.x, t.y, t.z], fov }; };
  // Bo (e4), Lofty (e5) and Tally (e2, e3, e6) show their faces; Lofty's and Tally's faces sit about 2.15 and 1.75 units above the point the views
  // are measured from, and Tally's distance is 3.8 because at 5 a box stood in front of her (PROUD-PLAN round 4 item 9). Rumble (e1, e8) stands
  // inside the gatehouse, whose wall stands between any front view and his face, so he keeps his view (NOTES.md, "Round 2 carried out", item 2)
  const FACES = { e4: () => front(bo, 1.55, 3.2, 0.1, 16),
    e5: () => front(lofty, 2.15, 3.4, 0.3, 22), lofty: () => front(lofty, 2.15, 3.4, 0.3, 22),
    e2: () => front(tally, 1.75, 3.8, 0.2, 24), e3: () => front(tally, 1.75, 3.8, 0.2, 24), e6: () => front(tally, 1.75, 3.8, 0.2, 24) };

  // ---- the look of a time: the light every few minutes, the lamps and the tide every frame --------------------------------------------------
  let lookKey = -1;
  function setLook(min) { const hour = START + min / 60, key = Math.round(min / 6); if (key !== lookKey) { lookKey = key; const look = portLook(START + key / 10); lightScene(s, look, { centre: [-6, 0, 4], half: 60 }); if (s.scene.fog) s.scene.fog.density *= 0.6; port.setNight(Math.max(look.night, clamp((min - 100) / 60) * 0.9)); for (const sh of [puffin, kitti]) sh.setLights(0.3 + look.night); }
    port.setTide({ hour }); const w = tideY(hour); for (const sh of [puffin, kitti]) sh.setWater(w); boat.setWater(w); }

  // ---- the shift, as a function of the clock and of what has been decided so far -----------------------------------------------------------
  // plan: { e1..e8: the answer used (the child's, or the agents' own when settled alone), medicine: 'HH:MM' once known }
  const CY = 4;   // a crane's cycle in minutes
  const craneX = (L, m, p) => { const base = { A: CRANE_PLACES.W1.x, B: CRANE_PLACES.W2.x, C: CRANE_PLACES.E1.x }[L]; const a = p.e4;
    if (L === 'A') return a === 'both' ? lerp(base, CRANE_PLACES.M1.x, seg(m, 60, 66)) : base;
    if (L === 'B') return a === 'one' ? lerp(base, CRANE_PLACES.M1.x, seg(m, 60, 66)) : a === 'both' ? lerp(base, CRANE_PLACES.M2.x, seg(m, 60, 66)) : a === 'wait' ? lerp(base, CRANE_PLACES.M1.x, seg(m, 120, 126)) : base;
    return a === 'one' || a === 'wait' ? lerp(base, CRANE_PLACES.M2.x, seg(m, 120, 126)) : base; };
  // which ship a crane works at a moment ('puffin', 'kitti' or null), and whether lifting has stopped for the wind
  const puffinDone = (p) => (p.e4 === 'one' ? 140 : 120);
  const craneJob = (L, m, p) => { const x = craneX(L, m, p); if (p.e7 === 'stop' && m >= 135 && m < 150) return null;
    if (Math.abs(x - CRANE_PLACES.W1.x) < 0.5 || Math.abs(x - CRANE_PLACES.W2.x) < 0.5) return m < puffinDone(p) ? 'puffin' : null;
    if (Math.abs(x - CRANE_PLACES.M1.x) < 0.5 || Math.abs(x - CRANE_PLACES.M2.x) < 0.5) return m >= 60 ? 'kitti' : null; return null; };
  const carried = {};
  for (const L of ['A', 'B', 'C']) { const c = port.cranes[L]; const b = container(c.spreader, { colour: PAL[(L.charCodeAt(0) * 3) % 7], lite: true, at: [0, -2.55, 0], turn: Math.PI / 2 }); b.visible = false; carried[L] = b; }
  const medT = (p) => (p.medicine ? toMin(p.medicine) : null);
  // the crane that lifts box 50, and when: twenty minutes before the medicine reaches the hospital
  const medCrane = (p) => (p.e4 === 'both' ? 'A' : 'B');
  function cranes(m, p) {
    for (const L of ['A', 'B', 'C']) { const c = port.cranes[L]; c.place(craneX(L, m, p)); const job = craneJob(L, m, p); const T = medT(p), lifting50 = T !== null && L === medCrane(p) && m >= T - 23 && m < T - 18;
      let out = 1, drop = 6, has = false, ph = (m / CY + { A: 0, B: 0.33, C: 0.66 }[L]) % 1;
      if (lifting50) ph = (m - (T - 23)) / 5;
      if (job || lifting50) { const shipZ = 6.6, apron = -4.4, top = job === 'puffin' ? 8.8 : 11.2;
        if (ph < 0.3) { out = shipZ; drop = lerp(6, top, ph / 0.3); has = false; }
        else if (ph < 0.42) { out = shipZ; drop = lerp(top, 6, (ph - 0.3) / 0.12); has = true; }
        else if (ph < 0.62) { out = lerp(shipZ, apron, (ph - 0.42) / 0.2); drop = 6; has = true; }
        else if (ph < 0.8) { out = apron; drop = lerp(6, 14.3, (ph - 0.62) / 0.18); has = true; }
        else { out = lerp(apron, shipZ, (ph - 0.8) / 0.2); drop = lerp(14.3, 6, Math.min(1, (ph - 0.8) / 0.08)); has = false; }
      } else if (p.e7 === 'stop' && m >= 135 && m < 150) { out = 1; drop = 4; }
      c.setHoist(out, drop);
      // stopping for the wind: the cranes stand still with their booms up for a moment while the gust passes
      c.boom.rotation.x = p.e7 === 'stop' ? -0.32 * (seg(m, 135, 137) - seg(m, 148, 150)) : 0;
      // the gust: Lofty keeps lifting, and crane B's box swings wide on its wires and comes down crooked across pad 2
      const swing = p.e7 === 'keep' && L === 'B';
      if (swing && m >= 136 && m < 142) { const k = (m - 136) / 6; c.place(craneX(L, 136, p)); c.setHoist(lerp(2, -5.8, ez(k)), lerp(6, 14.3, ez(clamp((k - 0.55) / 0.45)))); c.spreader.rotation.x = Math.sin(k * Math.PI * 3) * 0.45 * (1 - k); c.spreader.rotation.z = Math.sin(k * Math.PI * 2.2) * 0.3 * (1 - k); has = true; }
      else c.spreader.rotation.set(0, 0, 0);
      carried[L].visible = has && !lifting50; if (lifting50) { if (has && b50.parent !== c.spreader) { c.spreader.add(b50); b50.position.set(0, -2.55, 0); b50.rotation.set(0, Math.PI / 2, 0); } }
      c.lights(clamp((m - 110) / 40)); }
    const aShow = craneX('A', m, p) > CRANE_PLACES.W1.x + 3; for (const o of aFrame) o.visible = aShow;
  }
  // a carrier's place on its stretch of the apron: back and forth, carrying on the way in
  const shuttle = (m, x0, x1, per, off = 0) => { const k = ((m + off) / per) % 1, f = k < 0.5 ? ez(k * 2) : ez(2 - k * 2); return { x: lerp(x0, x1, f), loaded: k < 0.5 }; };
  function carriers(m, p) { const T = medT(p);
    // carrier 1, Tally's: Puffin's stretch; at box 41 for the slip that cannot be read; on the medicine run: to the crane, then west to the River Steps
    let x1 = shuttle(m, -27.5, -12, 9).x, l1 = shuttle(m, -27.5, -12, 9).loaded, z1 = 7.6, hide1 = false, with50 = false;
    if (m >= 26 && m < 37) { x1 = lerp(shuttle(26, -27.5, -12, 9).x, -28.6, seg(m, 26, 29)); if (m > 34) x1 = lerp(-28.6, shuttle(37, -27.5, -12, 9).x, seg(m, 34, 37)); l1 = false; }
    const cx = craneX(medCrane(p), Math.max(0, (T ?? 0) - 18), p);
    if (T !== null && m >= T - 26 && m < T + 12) { const here = shuttle(T - 26, -27.5, -12, 9).x;
      if (m < T - 18) { x1 = lerp(here, cx - 3.2, seg(m, T - 26, T - 19)); l1 = false; }
      else if (m < T - 16) { x1 = cx - 3.2; l1 = false; with50 = m >= T - 17.5; }
      else if (m < T - 9) { x1 = lerp(cx - 3.2, -46, seg(m, T - 16, T - 9)); with50 = true; l1 = false; hide1 = x1 < -41; }
      else { x1 = lerp(-46, shuttle(T + 12, -27.5, -12, 9).x, seg(m, T + 2, T + 12)); l1 = false; hide1 = m < T + 3; } }
    // the box 50 on the apron after the crane has set it down, before Tally picks it up
    if (T !== null && m >= T - 18.6 && m < T - 17.5) { if (b50.parent !== s.g) { s.g.add(b50); } b50.position.set(cx - 3.2 + 3.2, 0.05, 10.8 - 3.2); b50.rotation.set(0, 0, 0); b50.visible = true; }
    if (with50) { if (b50.parent !== car1.spreader) car1.carry(b50); b50.visible = !hide1; }
    if (T !== null && m >= T - 9) b50.visible = false;
    if (T === null || m < T - 23) { b50.visible = false; }
    b50deck.visible = T === null || m < T - 22.5;
    car1.position.set(x1, 0, z1); car1.visible = !hide1; car1.spreader.position.y = l1 || with50 ? 6.6 - 1.0 : 6.6 - 1.0;
    if (!with50) { if (l1) { if (load1.parent !== car1.spreader) car1.carry(load1); load1.visible = true; } else load1.visible = false; }
    tally.face(m >= 29 && m < 34 && p.e2 === undefined ? 'wonder' : 'happy');
    // carrier 2: the Middle and East stretch; it waits at the east end while Tally passes on the medicine run
    let x2 = shuttle(m, 4, 15, 8, 3).x, l2 = shuttle(m, 4, 15, 8, 3).loaded; if (T !== null && m >= T - 27 && m < T - 14) { x2 = lerp(shuttle(T - 27, 4, 15, 8, 3).x, 16, seg(m, T - 27, T - 24)); l2 = false; }
    car2.position.set(x2, 0, 7.6); if (l2) { if (load2.parent !== car2.spreader) car2.carry(load2); load2.visible = true; } else load2.visible = false; }
  function medicineRun(m, p) { const T = medT(p); const on = T !== null && m >= T - 10;
    crate.visible = T !== null && m >= T - 12 && m < T - 8.5; trolley.position.x = T !== null && m >= T - 12 ? lerp(-40.6, -44.6, seg(m, T - 11, T - 9)) : -40.6;
    asha.position.x = T !== null && m >= T - 12 ? lerp(-41.6, -45.2, seg(m, T - 11, T - 9)) : -41.6; asha.face(T !== null && m >= T - 12 ? 'grin' : 'flat');
    // the boat: at the steps, then across the river mouth to the hospital's own steps
    const k = T === null ? 0 : seg(m, T - 9, T - 1); boat.position.set(lerp(-46.5, -57.5, k), 0, lerp(2.6, 4.6, k) + Math.sin(k * Math.PI) * 2.2); boatCrate.visible = on && m < T + 30;
    wake.material.opacity = T !== null && m > T - 9 && m < T ? 0.45 * Math.sin(seg(m, T - 9, T) * Math.PI) : 0; wake.scale.set(1.0, 7 * k + 0.1, 1); wake.position.set(lerp(-46.5, -57.5, k) + 3.6 * k, boat.children[0].position.y + 0.04, lerp(2.6, 4.6, k) + Math.sin(k * Math.PI) * 2.2); wake.rotation.z = Math.PI / 2;
    hospWin.forEach((w, i) => { w.emissiveIntensity = hospCame ? hospLit[i] : Math.max(hospLit[i], i === 2 ? 2.2 : i === 3 && T !== null && m >= T ? 2.2 : 0); }); }
  function gateAndLorries(m, p) {
    // lorry 0, Priya's: early; it loads at once, or waits; lorry 1 arrives; lorry 2 is the next lorry, lorry 3 the late one
    const leave0 = p.e1 === 'no' ? 22 : 12, a1 = 40, leave1 = 104, a2 = 120, e8 = 160, leave2 = p.e8 === 'no' ? 172 : 162, a3 = 166, leave3 = p.e8 === 'no' ? 164 : 174;
    const road = (l, arrive, leave) => { const inZ = -23.5, farZ = -70; let z = farZ, vis = false, turn = Math.PI / 2;
      if (arrive <= m && m < leave) { z = lerp(farZ, inZ, seg(m, arrive, arrive + 4)); vis = true; turn = -Math.PI / 2; if (m >= arrive + 4) turn = -Math.PI / 2; }
      if (m >= leave) { z = lerp(inZ, farZ, seg(m, leave, leave + 4)); vis = m < leave + 4; turn = Math.PI / 2; }
      l.position.set(turn > 0 ? LANE : LANE - 3.2, 0, z); l.rotation.y = turn; l.visible = vis; };
    road(lorries[0], -10, leave0); road(lorries[1], a1, leave1); road(lorries[2], a2, leave2); road(lorries[3], a3, Math.max(leave3, a3 + 5));
    const moving = [[leave0], [a1], [leave1], [a2], [leave2], [a3], [leave3]].some(([t]) => m >= t - 0.5 && m < t + 2); port.gate.lift(moving ? 1 : Math.max(0, 0));
    priya.visible = m < leave0 + 1; rumble.face(m >= e8 && m < e8 + 3 ? 'wonder' : 'happy'); }
  function wind(m, p) {
    // the box in the wind: on pad 2, crooked, from 19:51 until Jonah has straightened it twenty minutes later
    const keep = p.e7 === 'keep'; crooked.visible = keep && m >= 141.5 && m < 161; crooked.rotation.y = 0.42; crooked.rotation.z = 0.06;
    if (keep && m >= 141) { const k = seg(m, 141, 145); jonah.position.set(lerp(CRANE_PLACES.E1.x - 3.9, PADS[2].x + 3.2, k), 0, lerp(RAIL_Z - 2.9, PADS[2].z + 2.6, k)); faceTo(jonah, PADS[2].x, PADS[2].z); jonah.pose(m < 145 ? 'walk' : 'hold', Math.sin(m * 6)); jonah.face(m < 152 ? 'o' : 'smile'); }
    else { jonah.position.set(CRANE_PLACES.E1.x - 3.9, 0, RAIL_Z - 2.9); faceTo(jonah, CRANE_PLACES.E1.x - 3.2, RAIL_Z - 2.2); jonah.pose('reach'); }
    lofty.face(keep && m >= 140 && m < 150 ? 'wonder' : 'happy');
    // box 41: a fresh slip and a green plug lamp when Marla has looked
    const opened = p.e2 === 'open' && m >= 32; slip41new.visible = opened; slip41.visible = !opened; lamp41.emissiveIntensity = opened ? 2.4 : 0; }
  function kittiwake(m) { const k = seg(m, 44, 60); const x0 = 74, z0 = zOf('kittiwake') + 8; kitti.position.set(lerp(x0, 0, k), 0, lerp(z0, zOf('kittiwake'), ez(clamp((m - 50) / 10)))); kitti.visible = m >= 40; }
  // the agents' signal flags: up while their question is open
  function flags(open) { for (const [n, a] of Object.entries(AG)) a.ask(open === n); }
  let lastHorn = false;
  function setMin(m, p) { setLook(m); port.setClock(Math.floor((START * 60 + m) / 60), Math.floor((START * 60 + m) % 60)); kittiwake(m); cranes(m, p); carriers(m, p); medicineRun(m, p); gateAndLorries(m, p); wind(m, p);
    const horn = m >= 46 && m < 48; if (horn && !lastHorn && soundsOn) { sound('horn', { gain: 0.5 }); kitti.horn(); } lastHorn = horn; }
  let soundsOn = false; const sounds = (on) => { soundsOn = on; };

  s.tick = (t, dt) => { port.tick(t, dt); for (const o of cast) o.tick && o.tick(t, dt); for (const f of extra) f(t, dt); if (s.sky) s.sky.tick(t, cam.position); };

  // ---- screen helpers ----------------------------------------------------------------------------------------------------------------------
  const v3 = new THREE.Vector3(), box3 = new THREE.Box3();
  const toView = (p) => { v3.set(p[0], p[1], p[2]).project(cam); return [(v3.x + 1) / 2 * view.clientWidth, (1 - v3.y) / 2 * view.clientHeight, v3.z < 1]; };
  const rectOf = (o) => { box3.setFromObject(o); const xs = [], ys = []; for (const x of [box3.min.x, box3.max.x]) for (const y of [box3.min.y, box3.max.y]) for (const z of [box3.min.z, box3.max.z]) { const [a, b] = toView([x, y, z]); xs.push(a); ys.push(b); } return { x0: Math.min(...xs), x1: Math.max(...xs), y0: Math.min(...ys), y1: Math.max(...ys) }; };
  const headOf = (o) => { box3.setFromObject(o); const c = new THREE.Vector3(); box3.getCenter(c); return toView([c.x, box3.max.y, c.z]); };
  return { front, blowDrops, drops: () => rain.filter((r) => r.left > 0).length, sway, lightHospital, hospitalDark, hospitalWaits, hospitalSeen, hospOrder, hospitalWindows: hospWin.length, s, port, cast, extra, AG, marla, finn, mg, jonah, priya, asha, bo, boat, puffin, kitti, crooked, b41, chip, salty, anchor, VIEWS, FACES, setMin, flags, turnPeople, sounds, toView, rectOf, headOf, faceTo, CAM };
}

// The port's builder widened the balcony into a terrace on the east side (port/QUESTIONS.md 1 and 2), which stands in front of this level's
// camera. Here the balcony is drawn as the direction's narrow ring: the floor, the terrace's underside and the rails are cut back to the ring,
// the mast moves to the ring's south-east corner, and the string of pennants, which ran to the terrace's far corner, is not shown.
function narrowBalcony(tower) { const H = 22, cut = 2.8;
  for (const o of [...tower.children]) { const p = o.position, g = o.geometry && o.geometry.parameters;
    if (o.name === 'pennants') { o.visible = false; continue; }
    if (g && Math.abs(p.y - (H + 0.2)) < 0.05 && Math.abs(g.width - 10.3) < 0.01) { o.scale.x = (cut + 3.65) / 10.3; p.x = (cut - 3.65) / 2; continue; }   // the floor
    if (g && Math.abs(p.y - (H - 0.6)) < 0.05 && Math.abs(g.width - 3.6) < 0.01) { o.visible = false; continue; }                                // the terrace's underside
    if (g && Math.abs(g.width - 10.3) < 0.01 && p.y > H) { o.scale.x = (cut + 3.65) / 10.3; p.x = (cut - 3.65) / 2; continue; }                // the long rails
    if (g && Math.abs(p.x - 6.55) < 0.01 && p.y > H) { o.visible = false; continue; }                                                 // the east rail and its posts: the camera looks over this edge, so it is left out
    if (g && p.y > H && Math.abs(g.width - 0.06) < 0.01 && p.x > cut + 0.01) { o.visible = false; continue; }                                  // the posts along the terrace
    if (!o.isMesh && Math.abs(p.x - 6.15) < 0.01 && p.y > H) { p.x = cut - 0.3; p.z = 5.75; }                                                    // the mast
  }
}

// the great east window reaches nearly to the floor in this level, so that the port below can be seen over it from where the child stands (the
// port's sill round the glass room is 0.85 high and stood in front of the quay; here the east sill is a low step and its mullions reach down to it)
function lowWindow(tower) { const room = tower.children.find((o) => o.name === 'glass room'); if (!room) return;
  for (const o of room.children) { const g = o.geometry && o.geometry.parameters, p = o.position; if (!g) continue;
    if (Math.abs(p.x - 2.55) < 0.01 && Math.abs(g.height - 0.85) < 0.01) { o.scale.y = 0.2 / 0.85; p.y = 0.1; }
    if (Math.abs(p.x - 2.66) < 0.01 && Math.abs(g.height - 2.4) < 0.01) { o.scale.y = 3.05 / 2.4; p.y = 0.2 + 3.05 / 2; } } }
