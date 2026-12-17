// The picture of Triage Desk (BRIEF.md, "Place, camera, time and light"): the Call Room of Beacon Station at 7:30, seen from the seat at the
// north end of the long desk, looking along it to the glass front, the yard and the valley. Everything is the shared valley's
// (../../valley/): the room, Sam, Tally, Maple, Bo, the plough and the truck, the six things that can ring and the people of the six places.
// This file only places them, puts the six things in two rows on a small wooden step at the front of the desk, turns the camera to the glass
// for the test, drives the plough and the truck out and home, and takes the round pictures of the six places. It holds no words.
import { THREE, newScene, cam, renderer, resize, tw, wait, QS } from '../../../level-kit/stage.js';
import { buildValley } from '../../valley/valley.js';
import { STANDS } from '../../valley/layout.js';
import { person, SKINS, HAIRS, mat } from '../../valley/folk.js';
import * as record from '../../valley/record.js';

export const LETTERS = ['A', 'B', 'C', 'D', 'E', 'F'];
// where the six things stand on the screen of 1280 by 524 (the picture above the band at 1280 by 720): A, B and F on the step, C, D and E in
// front of it; the cards take their places when they slide out. The three dimensional places are worked out from these once.
export const SLOT = { A: [420, 296], B: [590, 296], F: [760, 296], C: [420, 436], D: [590, 436], E: [760, 436] };
const UPPER = new Set(['A', 'B', 'F']), REF = [1280, 524];
// each thing turns its face to the seat; ?turn= (for the builder's pictures only) tries another quarter
const TURN = Number(QS.get('turn') || 0) * Math.PI / 2;
// the shared station's six things: 0, 1 and 5 are telephones, 2 is the radio handset, 3 and 4 are sensor lamps on boxes
const PHONE = { A: 1, B: 0, C: 2, D: 3, E: 4, F: 5 };

export function makeScene() {
  const s = newScene(60), colour = record.colour();
  const V = buildValley(s, { hour: 7.5, colour, people: true });
  const C = V.cameras.call, DESK = { eye: [...C.eye], at: [...C.at], fov: C.fov };
  const centreCall = [(C.eye[0] + C.at[0]) / 2, (C.eye[2] + C.at[2]) / 2];
  V.setCentre(centreCall, 26);
  Object.assign(s, { eye: [...C.eye], at: [...C.at], fov: C.fov, still: true, minAspect: 1.7 });
  const P = V.people, st = V.st, S = V.station, SC = STANDS.call;
  const put = (who, [x, y, z, a = 0]) => { who.at(...st(x, y, z)).face(a); who.root.visible = true; return who; };
  put(P.sam, SC.sam).pose('write'); P.sam.look(C.eye);
  put(V.tally, SC.tally); V.tally.lamps(0);
  put(V.maple, SC.maple);
  put(V.plough, SC.plough); put(V.truck, SC.truck); put(P.bo, SC.bo).pose('mug'); S.bayDoors(1);
  // the shared rails stand by the wall; this level hangs its cards on a larger frame of its own on the page, so the small one is put away
  S.rails.root.visible = false;
  // the wall clock is lowered onto the top rail of the glass front, so that its figures can be read from the desk
  const clockMesh = S.clocks.map((c) => c.mesh).find((m) => Math.abs(m.position.y - 3.12) < 0.02);
  if (clockMesh) { clockMesh.position.y = 2.62; clockMesh.position.z -= 0.14; clockMesh.scale.setScalar(1.06); }

  // ---- the six things, in two rows: three on a low wooden step and three in front of it ----
  const deskY = st(0, 0.8, 0)[1];
  const ref = new THREE.PerspectiveCamera(C.fov, REF[0] / REF[1], 0.1, 400); ref.position.set(...C.eye); ref.lookAt(...C.at); ref.updateMatrixWorld(); ref.updateProjectionMatrix();
  const ray = new THREE.Raycaster(), base = {}, things = {}, STEP = 0.12;
  // each thing stands where its card will lie (BRIEF.md, "let a card take the place of its ringing thing"): the ray through its slot meets the desk,
  // or the step for the upper row, close to the seat; each is sized to stand about 104 pixels wide in the picture
  for (const k of LETTERS) { const [sx, sy] = SLOT[k]; ray.setFromCamera(new THREE.Vector2(sx / REF[0] * 2 - 1, -((sy + 30) / REF[1]) * 2 + 1), ref);
    const y = deskY + (UPPER.has(k) ? STEP : 0), t = (y - ray.ray.origin.y) / ray.ray.direction.y; base[k] = ray.ray.origin.clone().addScaledVector(ray.ray.direction, t); }
  const focal = REF[1] / 2 / Math.tan(C.fov * Math.PI / 360), box3 = new THREE.Box3(), size = new THREE.Vector3();
  for (const k of LETTERS) { const p = S.phones[PHONE[k]]; s.scene.attach(p); p.position.copy(base[k]); p.rotation.set(0, Math.atan2(C.eye[0] - base[k].x, C.eye[2] - base[k].z) + TURN, 0); p.scale.setScalar(1); p.updateMatrixWorld(true);
    box3.setFromObject(p).getSize(size); const d = base[k].distanceTo(ref.position), want = 104 * d / focal; p.scale.setScalar(want / Math.max(0.05, size.x, size.z)); things[k] = p; p.userData.y0 = p.position.y; }
  // the step: a low oak shelf under A, B and F, with a darker edge
  { const xs = ['A', 'B', 'F'].map((k) => base[k].x), zs = ['A', 'B', 'F'].map((k) => base[k].z), x0 = Math.min(...xs) - 0.32, x1 = Math.max(...xs) + 0.32, z0 = Math.min(...zs) - 0.26, z1 = Math.max(...zs) + 0.2;
    const g = new THREE.Group(); s.scene.add(g);
    const b = (cx, cy, cz, w, h, d, hex) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat(hex)); m.position.set(cx, cy, cz); m.castShadow = true; m.receiveShadow = true; g.add(m); return m; };
    b((x0 + x1) / 2, deskY + STEP / 2, (z0 + z1) / 2, x1 - x0, STEP, z1 - z0, '#9a6638'); b((x0 + x1) / 2, deskY + STEP - 0.02, z1 + 0.01, x1 - x0 + 0.02, 0.05, 0.04, '#6a4224'); }
  // where the middle of each thing is, for the page's plates and cards
  // where each thing stands on the desk: its plate is drawn there and its click place rises above it
  const mid = (k) => new THREE.Vector3(things[k].position.x, things[k].userData.y0, things[k].position.z);

  // ---- ringing: a telephone jiggles on its cradle, a lamp blinks; A is the loudest, D blinks once and is quiet ----
  const ring = Object.fromEntries(LETTERS.map((k) => [k, { mode: 'off', t0: 0 }]));
  const dull = new THREE.Color('#5a3a2a'), orange = new THREE.Color('#ff8a2a').multiplyScalar(2.4), soft = new THREE.Color('#ffb070').multiplyScalar(1.6);
  const setRing = (k, mode) => { ring[k] = { mode, t0: performance.now() / 1000 }; };
  const show = (k, on) => { things[k].visible = on; };
  let T = 0;
  const tickThings = (t) => { T = t;
    for (const k of LETTERS) { const p = things[k], r = ring[k], age = t - r.t0, lamp = p.userData.lamp;
      if (lamp) { const c = r.mode === 'off' ? dull : k === 'E' ? (Math.sin(t * 14) > 0 ? orange : dull) : (r.mode === 'once' && age < 0.5 ? soft : dull); lamp.color.copy(c); p.position.y = p.userData.y0; p.rotation.z = 0; continue; }
      if (r.mode === 'off') { p.rotation.z = 0; p.position.y = p.userData.y0; continue; }
      const loud = k === 'A', burst = (Math.sin(t * 2.2) > 0.1) ? 1 : 0.25, a = (loud ? 0.11 : 0.045) * burst;
      p.rotation.z = Math.sin(t * (loud ? 46 : 34)) * a; p.position.y = p.userData.y0 + Math.abs(Math.sin(t * (loud ? 23 : 17))) * (loud ? 0.05 : 0.014) * burst; } };

  // ---- the two views and the vehicles ----
  const GLASS = { eye: st(-4.45, 1.55, 0.9), at: st(-4.0, 0.9, 16), fov: 58 };
  const GLASS_CLOCK_Y = 2.545, MAPLE_GLASS = [1.6, 0.5, Math.PI / 4];   // round 2 item 5: the clock's height in the GLASS view; Maple's move (x, z) and turn there
  const vStart = { plough: [...V.plough.root.position.toArray()], truck: [...V.truck.root.position.toArray()] }, vFace = { plough: V.plough.root.rotation.y, truck: V.truck.root.rotation.y };
  // the way out of the yard: east along the drive to Beacon Cross (world x, z); the plough goes first and the truck follows
  const pathOf = (who) => { const p = vStart[who]; return [[p[0], p[2]], [p[0] + 3.5, p[2] - 0.2], [9, 7.5], [15, 6], [21, 3], [28, -1]]; };
  const along = (pts, f) => { const L = []; let tot = 0; for (let i = 0; i < pts.length - 1; i++) { const d = Math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1]); L.push(d); tot += d; }
    let d = f * tot; for (let i = 0; i < L.length; i++) { if (d <= L[i] || i === L.length - 1) { const k = Math.min(1, d / L[i]), a = pts[i], b = pts[i + 1]; return { x: a[0] + (b[0] - a[0]) * k, z: a[1] + (b[1] - a[1]) * k, h: Math.atan2(b[0] - a[0], b[1] - a[1]) }; } d -= L[i]; } };
  const place = (who, f) => { const m = V[who], q = along(pathOf(who), f); m.at(q.x, V.groundAt(q.x, q.z) + 0.02, q.z); m.root.rotation.y = q.h; };
  const home = () => { for (const who of ['plough', 'truck']) { V[who].root.position.set(...vStart[who]); V[who].root.rotation.y = vFace[who]; V[who].engine(0); } put(P.bo, SC.bo).pose('mug'); };
  async function driveOut(sec) { P.bo.root.visible = false; V.plough.engine(1); V.truck.engine(1);
    await tw(sec, (k) => { const e = k * k * (3 - 2 * k); place('plough', Math.min(1, e * 1.08)); place('truck', Math.max(0, e * 1.08 - 0.08)); }); }
  async function driveHome(sec) { P.bo.root.visible = false; V.plough.engine(1);
    await tw(sec, (k) => { const e = k * (2 - k); place('plough', 1 - e); }); home(); }

  // ---- the round pictures: the place at the moment the crew arrives, rendered from a camera of its own ----
  const kids = [0, 1, 2, 3].map((i) => person(V.root, { k: 0.58 + (i % 2) * 0.05, skin: SKINS[[1, 3, 0, 5][i]], hair: HAIRS[[0, 4, 3, 1][i]], style: ['short', 'long', 'curly', 'bun'][i], shirt: ['#3aa0d8', '#e07ab0', '#5ab06a', '#e8a03a'][i], jacket: ['#c84a3a', '#3a7ac8', '#e86a3a', '#8a5ac8'][i], legs: '#2b3a55', boots: '#2a2a33', hat: ['#e8dcc8', '#c84a6a', '#2a6aa8', '#3ab0a0'][i], bobble: '#f2ece0', scarf: colour }));
  kids.forEach((p) => { p.root.visible = false; });
  // a fallen fir across Mill Lane, and the logs it becomes once the crew has cut it
  const tree = new THREE.Group(); V.root.add(tree); tree.visible = false; const logs = new THREE.Group(); V.root.add(logs); logs.visible = false;
  { const bark = mat('#6a4a30'), snowM = mat('#f2f5fb'), fir = mat('#2f5a44');
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.38, 7.5, 10), bark); trunk.rotation.z = Math.PI / 2; trunk.position.y = 0.36; trunk.castShadow = true; tree.add(trunk);
    for (let i = 0; i < 5; i++) { const b = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.7 - i * 0.08, 1.6 - i * 0.2), fir); b.position.set(1.0 + i * 0.7, 0.55, 0); b.castShadow = true; tree.add(b); const c = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.12, 1.5 - i * 0.2), snowM); c.position.set(1.0 + i * 0.7, 0.95 - i * 0.04, 0); tree.add(c); }
    const cap = new THREE.Mesh(new THREE.BoxGeometry(5, 0.1, 0.4), snowM); cap.position.set(-1.2, 0.72, 0); tree.add(cap);
    for (let i = 0; i < 6; i++) { const l = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.26, 1.3, 10), bark); l.rotation.z = Math.PI / 2; l.position.set(0, 0.26 + Math.floor(i / 3) * 0.46, (i % 3) * 0.52 - 0.52 + (i >= 3 ? 0.26 : 0)); if (i >= 5) continue; l.castShadow = true; logs.add(l); const end = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 1.32, 10), mat('#d8b080')); end.rotation.z = Math.PI / 2; end.position.copy(l.position); logs.add(end); } }
  const at = (who, x, z, a = 0) => { who.at(x, V.groundAt(x, z), z).face(a); who.root.visible = true; return who; };
  const faceTo = (x, z, ex, ez) => Math.atan2(ex - x, ez - z);
  // each place: a camera (eye, look), the middle of its shadows, and what stands there before and when the crew arrives
  const PLACE = {
    A: { eye: [19.6, 2.1, -29.4], at: [24.2, 1.0, -36.6], centre: [23, -35], set(state) { const car = V.beaCar; car.userData.was = car.userData.was || { p: car.position.clone(), r: car.rotation.y }; car.position.set(24.6, V.groundAt(24.6, -36.8), -36.8); car.rotation.y = 0.5;
      at(P.finch, 22.6, -35.0, faceTo(22.6, -35.0, 19.6, -29.4)).pose(state === 'before' ? 'arms' : 'mug'); if (state !== 'before') { P.finch.smile(4); at(V.plough, 27.5, -33.2, -1.2); } },
      unset() { const car = V.beaCar, w = car.userData.was; if (w) { car.position.copy(w.p); car.rotation.y = w.r; } } },
    B: { eye: [27.6, 1.95, 21.2], at: [22.2, 1.0, 16.2], centre: [22, 16], set(state, r) { const y0 = V.groundAt(22.2, 16.4); for (const [n, x, z] of [['dot', 21.6, 16.9], ['albert', 22.7, 15.8]]) { P[n].at(x, y0, z).face(faceTo(x, z, 27.6, 21.2)); P[n].root.visible = true; P[n].pose(n === 'dot' ? 'mug' : 'stand'); if (state !== 'before') P[n].smile(4); }
      at(P.lin, 24.6, 18.4, faceTo(24.6, 18.4, 27.6, 21.2)); V.light('lounge', state === 'before' ? 0.15 : r && r.state === 'warm' ? 1 : r && r.state === 'coats' ? 0.6 : 0.4, true); if (state !== 'before') at(V.truck, 19.0, 20.2, 1.3); } },
    C: { eye: [3.6, 2.2, 27.4], at: [9.2, 1.2, 32.4], centre: [9, 32], set(state) { at(V.bus, 9.8, 32.6, 0.35); at(P.mo, 7.6, 30.7, faceTo(7.6, 30.7, 3.6, 27.4)); if (state !== 'before') { P.mo.wave(6); kids.forEach((p, i) => { at(p, 6.4 + i * 0.62, 31.6 + (i % 2) * 0.5, faceTo(6.4 + i * 0.62, 31.6, 3.6, 27.4)); p.wave(6); }); at(V.plough, 13.6, 28.8, 3.4); } } },
    D: { eye: [-17.4, 1.8, -10.2], at: [-19.4, 1.25, -14.4], centre: [-19, -14], set(state, r) { V.light('ade', state === 'before' ? 0.0 : 1, true);
      if (state !== 'before') { at(P.ade, -19.2, -13.2, faceTo(-19.2, -13.2, -17.4, -10.2)).pose('stand'); P.ade.wave(8); P.ade.smile(8); if (r && r.helpedBy === 'kaur') { at(P.kaur, -18.3, -12.9, faceTo(-18.3, -12.9, -17.4, -10.2)); P.kaur.smile(8); } else at(V.truck, -14.2, -9.6, 1.6); } } },
    E: { eye: [13.4, 2.6, 17.4], at: [8.6, 0.6, 12.8], centre: [9, 13], set(state) { const y = V.groundAt(9, 12.9);
      if (state === 'before') { tree.position.set(8.8, y, 12.9); tree.rotation.y = 0.15; tree.visible = true; }
      else { logs.position.set(8.4, y, 15.1); logs.rotation.y = 0.1; logs.visible = true; at(V.plough, 11.8, 12.9, -1.57); at(P.bo, 10.0, 14.6, faceTo(10.0, 14.6, 13.4, 17.4)).pose('stand'); P.bo.wave(6); } } },
    // Orchard Farm (PROUD-PLAN item 21): the old camera looked at empty ground west of the farm; this one stands between the orchard trees and the
    // farmhouse and looks at the long barn under its snow, with Farmer Wyn in front of it and the sheep under the yard shelter at the left
    F: { eye: [32.4, 3.2, 37.2], at: [27.5, 1.5, 29.0], centre: [28, 31], set(state) { at(P.wyn, 28.8, 32.2, faceTo(28.8, 32.2, 32.4, 37.2)).pose(state === 'before' ? 'arms' : 'stand'); if (state !== 'before') { P.wyn.wave(6); P.wyn.smile(6); at(V.truck, 24.6, 31.4, 1.2); } } },
  };
  const capCam = new THREE.PerspectiveCamera(40, 1, 0.2, 300), cnv = document.createElement('canvas'); cnv.width = cnv.height = 300; const cx = cnv.getContext('2d');
  const hidden = () => { for (const n of ['finch', 'dot', 'albert', 'lin', 'mo', 'ade', 'kaur', 'wyn']) P[n].root.visible = false; kids.forEach((p) => { p.root.visible = false; }); V.bus.root.visible = false; tree.visible = false; logs.visible = false; };
  // one picture of place k: 'before' (as the reports describe it, for the need card) or 'after' (the crew arriving), at hour h
  function snap(k, state, h, r) {
    const pl = PLACE[k], keep = { hour: V.hour, plough: V.plough.root.position.clone(), pr: V.plough.root.rotation.y, truck: V.truck.root.position.clone(), tr: V.truck.root.rotation.y, bo: P.bo.root.position.clone(), br: P.bo.root.rotation.y, bov: P.bo.root.visible, ade: V.lit('ade'), lounge: V.lit('lounge') };
    hidden(); pl.set(state, r);
    for (const who of Object.values(P)) if (who.root.visible) who.tick(T + 3, 0.016);   // let a wave and a smile show in the still
    V.setCentre(pl.centre, 16); V.setHour(h);
    const c = renderer.domElement; capCam.aspect = c.width / c.height; capCam.fov = 40;
    // handover pass: an eye or a look-point written as a plain height can end below the valley's ground, which gave flat or dark round pictures; keep both above it
    const eyeY = Math.max(pl.eye[1], V.groundAt(pl.eye[0], pl.eye[2]) + 1.5), atY = Math.max(pl.at[1], V.groundAt(pl.at[0], pl.at[2]) + 0.6);
    capCam.position.set(pl.eye[0], eyeY, pl.eye[2]); capCam.lookAt(pl.at[0], atY, pl.at[2]); capCam.updateProjectionMatrix(); capCam.updateMatrixWorld();
    renderer.setRenderTarget(null); renderer.render(s.scene, capCam);
    const side = Math.min(c.width, c.height); cx.drawImage(c, (c.width - side) / 2, (c.height - side) / 2, side, side, 0, 0, 300, 300);
    const url = cnv.toDataURL('image/jpeg', 0.88);
    hidden(); if (pl.unset) pl.unset();
    V.plough.root.position.copy(keep.plough); V.plough.root.rotation.y = keep.pr; V.truck.root.position.copy(keep.truck); V.truck.root.rotation.y = keep.tr; P.bo.root.position.copy(keep.bo); P.bo.root.rotation.y = keep.br; P.bo.root.visible = keep.bov;
    V.light('ade', keep.ade, true); V.light('lounge', keep.lounge, true);
    V.setCentre(centreCall, 26); V.setHour(keep.hour); if (clockNow != null) S.setTime(Math.floor(clockNow / 60), clockNow % 60); resize();
    return url; }
  let clockNow = null;

  const api = { s, V, P, S, DESK, GLASS, things, mid, setRing, show, snap, driveOut, driveHome, home, tickThings,
    // the middle of the glass front at its foot, beside Bo in the yard: where "Send the crew out" stands
    sendAt: () => new THREE.Vector3(...st(-4.25, 0.9, 3.3)),
    tallyAt: () => V.tally.root.position.clone().add(new THREE.Vector3(0, 1.1, 0)),
    samHand: () => P.sam.root.position.clone().add(new THREE.Vector3(-0.4, 0.9, -0.2)),
    setClock: (mins) => { clockNow = mins; S.setTime(Math.floor(mins / 60), mins % 60); },
    // round 2 item 5: while the camera is the GLASS view the wall clock is smaller and lower, so all four figures stand whole above the round pictures,
    // and Maple sits further left and back, turned three quarters towards the yard, inside the left pane; at the desk both are as before
    glass(on) { if (clockMesh) { clockMesh.position.y = on ? GLASS_CLOCK_Y : 2.62; clockMesh.scale.setScalar(on ? 0.66 : 1.06); }
      const [mx, my, mz, ma] = SC.maple; if (on) put(V.maple, [mx + MAPLE_GLASS[0], my, mz + MAPLE_GLASS[1], MAPLE_GLASS[2]]); else put(V.maple, SC.maple); } };
  return api;
}
