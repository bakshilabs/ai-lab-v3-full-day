// The picture of Crisis Command (BRIEF.md, "Place, camera, time and light"): Beacon Station from 15:30 to 17:00, its front wall open like a doll's
// house, with four busy rooms (the Call Room, the vehicle bays, the Map Room and the drone deck) and the watch tower's digital clock above them.
// Everything big is the shared valley's (../../valley/): the station, the people, Tally, Scout, Trundle, the vehicles, the Snow Table, the snowman,
// the road lamps and the light of each hour. This file places them, gives the five cameras (the whole station, one for each room, the tower and the
// valley), adds the few small things the brief puts in the rooms (the plough's piece and the barrier on the Snow Table, a wall clock in the rooms
// that have none in view, the sledge track on Mill Pond, the handkerchief at the hen house), moves the vehicles in and out of their bays and takes
// Scout's photographs with a camera of its own. It holds no words.
import { THREE, newScene, renderer, QS } from '../../../level-kit/stage.js';
import { buildValley } from '../../valley/valley.js';
import { PLACES, ROADS, STATION } from '../../valley/layout.js';
import { digitalClock } from '../../valley/station.js';
import { mat } from '../../valley/folk.js';
import * as record from '../../valley/record.js';

export const HOUR0 = 15.5;
const F = STATION.floor, F0 = STATION.front;

export function makeScene() {
  const s = newScene(60), colour = record.colour();
  const V = buildValley(s, { hour: HOUR0, colour, people: true, snowfall: 0.55, open: true });
  const P = V.people, S = V.station, st = V.st;
  const put = (who, [x, y, z, a = 0]) => { who.at(...st(x, y, z)).face(a); who.root.visible = true; return who; };

  // ---- the people, busy in their rooms (station frame) -------------------------------------------------------------------------------------------
  const HOME = {
    sam: [-5.75, 0, 0.7, 0.95], bo: [2.05, 0, 2.45, 0.35], kofi: [0.05, 0, 2.55, 0.5], ife: [-6.35, F, -2.05, 0.75], juno: [5.15, F, 0.55, 0.55],
  };
  put(P.sam, HOME.sam).pose('write'); put(P.bo, HOME.bo).pose('hold'); put(P.kofi, HOME.kofi).pose('stand'); put(P.ife, HOME.ife).pose('point'); put(P.juno, HOME.juno).pose('hold');
  put(V.maple, [-6.55, 0, 2.5, 0.6]).lie(true);
  // Trundle charges just west of the bays, at the foot of the partition, with its charging stand moved beside it (QUESTIONS.md)
  const charger = S.rooms.bays.charger; charger.position.set(1.45, 0, 1.15); charger.rotation.y = 0;
  const TRUNDLE_HOME = [0.95, 0, 2.15, Math.PI]; put(V.trundle, TRUNDLE_HOME); V.trundle.cells(1); if (V.trundle.sled) V.trundle.sled.visible = false;
  // the bay board hangs on the back wall nearer the open side of the bays, where the open slip does not cover it
  S.rooms.bays.board.position.x = 2.85;
  // Scout rests on its pad on the drone deck
  const PAD = [6.6, F + 0.12, -0.4]; put(V.scout, [...PAD, 0.3]); V.scout.fly(false);
  // Tally stands in the room of the newest slip
  const TALLY = { call: [-2.55, 0, 0.3, -0.6], bays: [1.0, 0, -1.2, 0.2], map: [-2.6, F, 0.4, -0.7], deck: [3.0, F, 0.9, 0.3] };
  put(V.tally, TALLY.call); V.tally.lamps(3);
  // the vehicles in their bays (the valley's places), and where each one leaves the yard
  V.inBay();

  // ---- the wall clocks: the Map Room's is on its back wall; the Call Room, the bays and the deck get one each, so that every room view has a clock -
  const clockAt = (x, y, z, w = 1.0) => { const c = digitalClock(w, w * 0.375); c.mesh.position.set(x, y, z); S.root.add(c.mesh); S.clocks.push(c); return c; };
  clockAt(-6.15, 2.85, -3.32); clockAt(6.4, 2.75, -3.32); clockAt(8.4, F + 0.62, -3.2, 0.9);
  // a clock that can be read in the Map Room's own picture, on a post beside the Snow Table: PROUD-PLAN.md, "Small faults", item 2. The bays have none of their
  // own: both places given for one were cut by the partition (../../game/NOTES.md, "Small faults carried out")
  const roomClocks = new THREE.Group(); S.root.add(roomClocks);
  { const box = (w, h, d, x, y, z, c) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat(c)); m.position.set(x, y, z); roomClocks.add(m); };
    roomClocks.add(clockAt(-2.6, F + 1.33, -0.9, 0.6).mesh); box(0.72, 0.35, 0.04, -2.6, F + 1.33, -0.93, '#f4f2ec'); box(0.08, 1.2, 0.08, -2.6, F + 0.6, -0.93, '#2a2a30'); }

  // ---- the Snow Table's two pieces: the plough's piece just back from Hillside Lane, and Captain Ife's striped barrier on Farm Lane at the Ford --
  const T = S.snowTable, tRoot = T.root;
  const onTable = (x, z) => { const [mx, mz] = T.toModel([x, z]); return [mx, T.yAt(x, z), mz]; };
  const piece = new THREE.Group(); { const [x, y, z] = onTable(ROADS.hillside.pts[0][0] + 1.5, ROADS.hillside.pts[0][1] + 1); piece.position.set(x, y, z); }
  for (const [w, h, d, yy, c] of [[0.09, 0.05, 0.12, 0.025, '#d65a48'], [0.07, 0.04, 0.05, 0.07, '#d65a48'], [0.11, 0.03, 0.02, 0.02, '#8a94a4']]) { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat(c)); m.position.y = yy; if (c === '#8a94a4') m.position.z = 0.07; m.castShadow = true; piece.add(m); }
  tRoot.add(piece);
  const barrier = new THREE.Group(); { const [x, y, z] = onTable(PLACES.ford.x, PLACES.ford.z - 3); barrier.position.set(x, y, z); }
  for (let i = 0; i < 5; i++) { const m = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.04, 0.03), mat(i % 2 ? '#f4f4f4' : '#c84a3a')); m.position.set(-0.1 + i * 0.05, 0.07, 0); barrier.add(m); }
  for (const x of [-0.11, 0.11]) { const m = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.08, 0.02), mat('#3a3e48')); m.position.set(x, 0.04, 0); barrier.add(m); }
  barrier.scale.setScalar(1.4); barrier.visible = false; tRoot.add(barrier);

  // ---- the sledge track on Mill Pond, the handkerchief at the hen house, the bags at Brook House's door -------------------------------------------
  const pond = PLACES.millPond, track = new THREE.Group(); V.root.add(track); const trackM = mat('#c8d2e4');
  for (let i = 0; i < 9; i++) for (const sx of [-0.35, 0.35]) { const m = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.02, 0.9), trackM); m.position.set(pond.x + 1.5 + sx + i * 0.25, -0.98 + 0.02, pond.z - 0.2 + i * 0.85); m.rotation.y = -0.28; track.add(m); }
  track.visible = false;
  const hk = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.3, 0.04), mat('#fbfbf6')); hk.position.set(PLACES.henHouse.x + 0.3, V.groundAt(PLACES.henHouse.x, PLACES.henHouse.z) + 1.05, PLACES.henHouse.z + 0.64); hk.visible = false; V.root.add(hk);

  // ---- the cameras ---------------------------------------------------------------------------------------------------------------------------------
  const t = (QS.get('cam') || '').split(',').map(Number);
  const C = (eye, at, fov) => ({ eye: st(...eye), at: st(...at), fov });
  const CAMS = {
    // the whole station: in front of it and a little above the yard, the four rooms and the tower's clock in view
    station: C([1.5 + (t[0] || 0), 5.6 + (t[1] || 0), 18.6 + (t[2] || 0)], [1.5 + (t[0] || 0), 4.55 + (t[1] || 0), 0], 38 + (t[3] || 0)),
    // each room fills the picture, its person in the left half and at least 300 pixels tall; the right half is left for the open slip
    call: C([-3.85, 1.95, 4.35], [-3.85, 1.05, 0.6], 50),
    bays: C([3.35, 1.95, 6.05], [3.35, 1.1, 2.1], 50),
    map: C([-4.0, F + 2.25, 1.35], [-4.0, F + 1.05, -2.0], 50),
    deck: C([6.85, F + 1.9, 4.35], [6.85, F + 1.0, 0.5], 50),
    // the watch tower's window at 17:00, looking south over the yard and the valley; Captain Ife beside the window
    tower: C([-1.45, STATION.tower.floor + 1.55, -0.2], [1.5, STATION.tower.floor + 1.05, 3.1], 52),
    // the whole valley in the blue evening, from high above the sea (the valley map's camera)
    valley: { ...V.cameras.valley },
  };
  const IFE_TOWER = [0.95, STATION.tower.floor, 1.95, -2.4];

  // ---- the vehicles: in their bays, rolling out through the open front and down the yard, and coming home -------------------------------------------
  const BAY = { plough: 3.45, truck: 6.25, van: 8.9 };
  const yard = (x, k) => st(x, 0.04, -0.4 + k * 14);       // k = 0 in the bay, 1 at the far end of the yard
  const where = { plough: 0, truck: 0, van: 0, trundle: 0, scout: 0 };   // 0 at home, 1 away
  function setVehicle(name, k) { where[name] = k; const v = V[name];
    if (name === 'trundle') { const a = st(TRUNDLE_HOME[0], 0, TRUNDLE_HOME[2]), b = st(TRUNDLE_HOME[0], 0, TRUNDLE_HOME[2] + 13); v.at(a[0], a[1] + 0.02, a[2] + (b[2] - a[2]) * k).face(k > 0.001 ? 0 : Math.PI); if (v.sled) v.sled.visible = k > 0.001; v.root.visible = k < 0.999; return; }
    if (name === 'scout') { const p = st(...PAD); v.at(p[0] + k * 2, p[1] + k * 9, p[2] + k * 4); v.fly(k > 0.001); v.root.visible = k < 0.999; return; }
    const p = yard(BAY[name], k); v.at(...p).face(0); v.engine(k > 0.001 && k < 0.999 ? 1 : 0); v.root.visible = k < 0.999; }
  for (const n of Object.keys(where)) setVehicle(n, 0);
  const vehicleHome = () => Object.keys(where).filter((n) => where[n] < 0.5);

  // ---- the garage seen from the yard, for the small window that shows a stamped slip's vehicle going out (RC-6) ----------------------------------------
  // The station's own front wall, with its three roll-up doors, is put back for this picture only, and everything is as it was afterwards.
  const garC = document.createElement('canvas'); garC.width = 480; garC.height = 300; garC.className = 'cc-garage-pic'; const garX = garC.getContext('2d'), BAYN = ['plough', 'truck', 'van'];
  const glowG = new THREE.PlaneGeometry(1, 1); glowG.rotateX(-Math.PI / 2); glowG.translate(0, 0, 0.5); const spill = BAYN.map((n) => { const m = new THREE.Mesh(glowG, new THREE.MeshBasicMaterial({ color: '#ff9c50', transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false })); m.position.set(...st(BAY[n], 0.06, F0)); m.scale.set(2.5, 1, 6.5); m.visible = false; s.g.add(m); return m; });
  // shows: a list of { v: the vehicle, door: how far its door is up, k: how far along its way it is } for the vehicles that are leaving now
  function garage(shows) { const was = [], el = renderer.domElement, front = S.front.visible; S.front.visible = true; S.bayDoors(0);
    for (const q of shows) { const v = V[q.v], r = v.root; if (!was.some((w) => w.r === r)) was.push({ r, p: r.position.clone(), y: r.rotation.y, on: r.visible }); const i = BAYN.indexOf(q.v); r.visible = true;
      if (i >= 0) { S.bayDoors(q.door, [i]); spill[i].visible = true; spill[i].material.opacity = 0.55 * q.door; v.at(...st(BAY[q.v], 0.04, -0.4 + q.k * 12.2)).face(0); }
      else if (q.v === 'scout') v.at(...st(PAD[0] - q.k * 4, PAD[1] - 0.6 - q.k * 1.4, PAD[2] + 1 + q.k * 13));
      else v.at(...st(TRUNDLE_HOME[0] + 1.2, 0.02, TRUNDLE_HOME[2] + 1.6 + q.k * 11)).face(0); }
    capCam.aspect = el.width / el.height; capCam.fov = 52; capCam.position.set(...st(12.6, 3.0, 12.2)); capCam.lookAt(...st(5.2, 1.5, 4.2)); capCam.updateProjectionMatrix(); capCam.updateMatrixWorld();
    renderer.setRenderTarget(null); renderer.render(s.scene, capCam); const w = Math.min(el.width, el.height * 1.6), h = w / 1.6; garX.drawImage(el, (el.width - w) / 2, (el.height - h) / 2, w, h, 0, 0, garC.width, garC.height);
    S.front.visible = front; S.bayDoors(0); for (const m of spill) m.visible = false; for (const w2 of was) { w2.r.position.copy(w2.p); w2.r.rotation.y = w2.y; w2.r.visible = w2.on; } }
  // the watch tower's desk with its one great switch (RC-1): out of sight until the evening's end. The yellow grip is the part that is pressed
  const desk = new THREE.Group(); desk.position.set(...st(-0.72, STATION.tower.floor, 1.16)); desk.rotation.y = Math.PI + 0.73; s.g.add(desk); desk.visible = false; const bx = (g, x, y, z, w, h, d, c) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), typeof c === 'string' ? mat(c) : c); m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true; g.add(m); return m; };
  bx(desk, 0, 0.78, 0, 1.05, 0.06, 0.5, '#8a5a3a'); for (const dx of [-0.47, 0.47]) bx(desk, dx, 0.37, 0, 0.07, 0.76, 0.42, '#6a4630'); bx(desk, 0, 0.84, 0, 0.4, 0.07, 0.32, '#4a5266'); for (const dx of [-0.13, 0.13]) bx(desk, dx, 0.91, 0, 0.05, 0.12, 0.2, '#c8ccd4');
  const arm = new THREE.Group(); arm.position.set(0, 0.92, 0); desk.add(arm); bx(arm, 0, 0.15, 0, 0.05, 0.3, 0.05, '#c8ccd4'); bx(arm, 0, 0.32, 0, 0.26, 0.09, 0.09, new THREE.MeshLambertMaterial({ color: '#ffd23f' }));
  const gripAt = () => arm.localToWorld(new THREE.Vector3(0, 0.32, 0)); const switchTo = (k) => { arm.rotation.x = -0.75 + 1.5 * k; }; switchTo(0);

  // ---- the second camera, for Scout's photographs and the large view of the Snow Table --------------------------------------------------------------
  const capCam = new THREE.PerspectiveCamera(42, 1, 0.1, 400), SIDE = 420, pc = document.createElement('canvas'); pc.width = SIDE; pc.height = Math.round(SIDE * 0.72); const px = pc.getContext('2d');
  const view = (at, back, up, turn) => ({ eye: [at[0] + Math.sin(turn) * back, at[1] + up, at[2] + Math.cos(turn) * back], at: [...at] });
  const gy = (x, z) => V.groundAt(x, z);
  const SHOTS = {
    // Scout's picture of the pond from high up in the dusk: a dark upright shape on the white ice
    'pond-high': () => { V.snowman.show(true, 'plain'); return { cam: view([pond.x + 1.5, -0.9, pond.z - 1], 18, 26, 0.5), fov: 22, dusk: 0.55, unlit: true }; },
    // the same from low, with Scout's lamp on: a snowman with a hat, a scarf and stick arms, and the sledge track leading away
    'pond-low': () => { V.snowman.show(true, 'plain'); track.visible = true; return { cam: view([pond.x + 1.8, 0.2, pond.z + 0.5], 6.5, 2.6, 0.35), fov: 46, lamp: true }; },
    // the hen house's small window, with a hand waving a handkerchief
    hen: () => { hk.visible = true; return { cam: view([PLACES.henHouse.x, gy(PLACES.henHouse.x, PLACES.henHouse.z) + 0.8, PLACES.henHouse.z], 4.2, 1.2, 0.15), fov: 44 }; },
    // the drift creeping over the road on the bridge hill
    drift: () => ({ cam: view([PLACES.bridgeHill.x, gy(PLACES.bridgeHill.x, PLACES.bridgeHill.z) + 0.4, PLACES.bridgeHill.z], 9, 7, -2.4), fov: 46 }),
    // a place seen by Scout for a look at a sound slip
    school: () => ({ cam: view([PLACES.schoolHall.x, gy(PLACES.schoolHall.x, PLACES.schoolHall.z) + 1, PLACES.schoolHall.z], 13, 8, 0.6), fov: 46 }),
    town: () => { const p = ROADS.town.pts[2]; return { cam: view([p[0], gy(p[0], p[1]), p[1]], 12, 8, 0.8), fov: 46 }; },
    pine: () => ({ cam: view([PLACES.pineRow.x, gy(PLACES.pineRow.x, PLACES.pineRow.z) + 1, PLACES.pineRow.z], 14, 8, 0.2), fov: 46 }),
    sky: () => ({ cam: view([st(0, 0, 0)[0], st(0, 0, 0)[1] + 4, st(0, 0, 0)[2]], 26, 12, 0.3), fov: 50 }),
    // the Snow Table seen from above, for the large view in the Map Room
    table: () => { const c = st(-4.55, F + 0.96, -0.6); return { cam: { eye: [c[0], c[1] + 2.6, c[2] + 1.5], at: c }, fov: 50, inside: true }; },
  };
  function shoot(key) {
    const c = SHOTS[key](); const was = V.hour; const el = renderer.domElement;
    if (c.dusk) { V.setHour(16.9); }
    if (c.lamp) V.scout.lamp(true);
    capCam.aspect = el.width / el.height; capCam.fov = c.fov || 42; capCam.position.set(...c.cam.eye); capCam.lookAt(...c.cam.at); capCam.updateProjectionMatrix(); capCam.updateMatrixWorld();
    V.setCentre([c.cam.at[0], c.cam.at[2]], c.inside ? 10 : 22);
    renderer.setRenderTarget(null); renderer.render(s.scene, capCam);
    const w = el.height / 0.72 < el.width ? el.height / 0.72 : el.width, h = w * 0.72; px.drawImage(el, (el.width - w) / 2, (el.height - h) / 2, w, h, 0, 0, pc.width, pc.height);
    if (c.dusk) V.setHour(was); V.scout.lamp(false); track.visible = false; hk.visible = false; X.restoreSnowman(); X.centre();
    return pc.toDataURL('image/jpeg', 0.88);
  }

  // ---- the light of the evening, and the things that change in the valley ----------------------------------------------------------------------------
  let snowman = { on: false, hat: 'plain' };
  const X = {
    s, V, P, S, st, CAMS, HOME, TALLY, PAD, BAY, IFE_TOWER, barrier, piece, roomClocks, where, setVehicle, vehicleHome,
    centre(c = CAMS.station) { V.setCentre([(c.eye[0] + c.at[0]) / 2, (c.eye[2] + c.at[2]) / 2], 24); },
    // the time on every clock, and the light: grey dusk at 15:30 to deep blue evening at 17:00
    setTime(min, _, warn) { const h = min / 60; V.setHour(h); S.setTime(Math.floor(min / 60), min % 60, warn); },
    photo: shoot, garage, garagePic: garC, desk, gripAt, switchTo,
    showSnowman(on, hat) { snowman = { on, hat }; V.snowman.show(on, hat); },
    restoreSnowman() { V.snowman.show(snowman.on, snowman.hat); },
    // a world point from the station's frame, for placing the page's things over the picture
    w(x, y, z) { return new THREE.Vector3(...st(x, y, z)); },
    head(name) { const p = P[name] || V[name]; return p.head ? p.head.getWorldPosition(new THREE.Vector3()) : p.root.getWorldPosition(new THREE.Vector3()).add(new THREE.Vector3(0, 1.4, 0)); },
    // Tally rolls to a room: along the back corridor, and up or down in the small lift
    tallyTo(room, k) { const a = X._tallyFrom || TALLY.call, b = TALLY[room]; const mid = [b[0] * 0.5 + a[0] * 0.5, a[1] + (b[1] - a[1]) * Math.min(1, Math.max(0, k * 2 - 0.5)), -2.6];
      const p = k < 0.5 ? a.map((v, i) => (i === 3 ? v : v + (mid[i] - v) * (k * 2))) : mid.map((v, i) => v + (b[i] - v) * ((k - 0.5) * 2)); V.tally.at(...st(p[0], p[1], p[2])).face(b[3]); if (k >= 1) X._tallyFrom = b; },
    tallyAt(room) { X._tallyFrom = TALLY[room]; put(V.tally, TALLY[room]); },
  };
  X.centre();
  return X;
}
