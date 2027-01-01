// Inventor Showdown's picture (levels/5-inventor-showdown/BRIEF.md, "Place, time and light" and "The three views"): Tower Court at 18:30, the real
// tower in golden evening light. The yard is the shared one (../../yard/); this file places the yard's people for this level's three views, adds the
// level's own props (Gus's cart of spares, Ms Fizz's crate, the catch net and mat at the foot of the strip, the name board, the crowd along the bottom)
// and plays a ride on the real tower as a film. Every part, person and animal comes from the yard.
//
// A ride is a film: pose(out, t) sets every moving thing for the moment t of the ride (in seconds at normal speed, 0 to DUR), so that the same function
// plays the ride live at any speed. The camera is placed by this file (s.camera) with a vertical lens shift, so that the tower's walls stay upright
// while the whole south face, from the paving to the tank, is in the picture.
import { THREE, view, project, newScene, cam, renderer } from '../../../level-kit/stage.js';
import { run, reduced } from '../../../engage/base.js';
import { buildYard, TOWER } from '../../yard/yard.js';
import { HOURS } from '../../yard/layout.js';
import { M, box, cyl, ball, group, T, TM, COL } from '../../yard/mats.js';
import { invention, part as makePart } from '../../yard/parts.js';
import { person, FOLK, pickle as makePickle } from '../../yard/folk.js';
import { PARTS } from '../../yard/judge.js';

const TUNE = (() => { try { return JSON.parse(new URLSearchParams(location.search).get('tune') || '{}'); } catch (e) { return {}; } })();
const TO = TOWER, FACE = TO.face, ST = TO.stairs, Z_OUT = FACE + 1.2 + ST.width / 2, Z_WALK = FACE + 0.62;
// the three views. eye and at are [x, y, z]; fov is the vertical angle; shift moves the picture up by that part of its half height (a lens shift)
export const CAM = {
  // PROUD-PLAN item 1: a low eye inside the bunting, so that the tower from its foot to the top of its tank fills the picture's height
  tower: { eye: [11.4, 1.6, -0.7], at: [11.4, 1.6, -40], fov: 46, shift: 0.55 },
  // PROUD-PLAN item 1: the ride view, used from the press of the starter until the seat stops. back: units south of the wall; side: units east of
  // the seat; below: how far the eye is below the seat (never lower than minY, so that it sees over the name board); it looks at the seat (or at the
  // rider once he has left it) and follows it up. The plan's starting values were back 7, side 2 and below 1; nearer, so that the seat is
  // 320 pixels wide, and a little above the seat, so that the rider can be seen in it and not only its underside
  ride: { back: 5.6, side: 1.6, below: -0.6, fov: 36, minY: 2.2 },
  faces: { eye: [11.35, 1.75, 3.6], at: [11.35, 1.65, -2], fov: 44, shift: 0.5 },
  change: { eye: [0.55, 1.55, 3.7], at: [0.15, 1.05, 0], fov: 50, shift: 0.0 },   // relative to the invention's foot
  ...(TUNE.cam || {}) };
// where the people stand, as [x, z] or [x, y, z] in the world
export const PLACE = {
  // PROUD-PLAN item 1: everyone stands far enough in front of the low eye to be whole in the tower view
  nan: [12.3, -4.5], pickle: [13.3, -4.5], juno: [7.9, -5.4], fizz: [8.9, -5.2], gus: [14.4, -5.8], cart: [15.5, -7.2], bench: [13.8, -7.4],
  // the faces view: Juno, Nan Dot and Ms Fizz in a row facing the camera, Pickle on the low wall in front of Nan Dot
  fJuno: [10.45, 0.15], fNan: [11.35, 0.05], fFizz: [12.3, 0.15], fPickle: [10.95, 0.45],
  net: [6.4, -9.4], ...(TUNE.place || {}) };   // PROUD-PLAN item 1: the net stands clear of the name board, so that the ride view sees Tin Pickle land in it
// the foot of the invention: the ways that hang or rise stand under the old beam's pulley; the ways that run on the stairs start at the foot of the first flight
export const FOOT = { strip: [TO.beam.x, FACE + TO.beam.out - 0.25], stairs: [ST.x1 - 0.75, Z_OUT] };
export const DUR = 6;   // a ride at normal speed; later rides play at twice the speed (3 seconds)
const lerp = (a, b, k) => a + (b - a) * k, ease = (k) => k * k * (3 - 2 * k), cl = (k) => Math.max(0, Math.min(1, k)), seg = (t, a, b) => cl((t - a) / (b - a));
const STAIRWAY = (w) => w === 'crawler' || w === 'carpet';
const v3 = (x, y, z) => new THREE.Vector3(x, y, z);

export function makeWorld(o = {}) {
  const s = newScene(16); s.still = true; s.bloom = 0.6;
  const yard = buildYard(s, { hour: HOURS.showdown, paint: o.paint, stamp: o.stamp }); yard.setClock('18:30');
  const F = yard.folk, root = yard.root, paintHex = COL.paints[o.paint] || o.paint || COL.paints.teal;
  // the people who are not at the tower are put away; the soup twins and the inventors stand in the crowd
  for (const k of ['soupA', 'soupB', 'inv1', 'inv2', 'inv3', 'inv4']) if (F[k]) F[k].at(0, -60, 0);
  if (F.mango) F.mango.at(TO.x2 + 2.2, 0, FACE + 2.6).face(-2.2);
  yard.popper.at(0, -60, 0);
  // Nan Dot's bench is carried forward into the gap in front of the tower, so that Pickle can hide under it where the camera sees him
  yard.court.bench.position.set(PLACE.bench[0], 0, PLACE.bench[1]); yard.court.bench.rotation.y = 0;
  yard.court.trolley.position.set(PLACE.bench[0] + 1.6, 0, PLACE.bench[1] - 0.4);

  // ---- the camera, placed by this file with a lens shift -------------------------------------------------------------------------------
  const C = { eye: [...CAM.tower.eye], at: [...CAM.tower.at], fov: CAM.tower.fov, shift: CAM.tower.shift };
  s.camera = (c) => { const min = 2.25, f = C.fov * Math.PI / 180; c.fov = c.aspect >= min ? C.fov : 2 * Math.atan(Math.tan(f / 2) * min / c.aspect) * 180 / Math.PI;
    c.position.set(...C.eye); c.lookAt(...C.at); c.setViewOffset(1, 1, 0, -C.shift / 2, 1, 1); };
  Object.assign(s, { eye: C.eye, at: C.at, fov: C.fov });
  const setCam = (to) => { Object.assign(C, { eye: [...to.eye], at: [...to.at], fov: to.fov, shift: to.shift ?? 0 }); };
  const camNow = () => ({ eye: [...C.eye], at: [...C.at], fov: C.fov, shift: C.shift });
  const mixCam = (a, b, k) => ({ eye: a.eye.map((v, i) => lerp(v, b.eye[i], k)), at: a.at.map((v, i) => lerp(v, b.at[i], k)), fov: lerp(a.fov, b.fov, k), shift: lerp(a.shift, b.shift ?? 0, k) });

  // ---- the level's props ------------------------------------------------------------------------------------------------------------------
  // Ms Fizz's crate, Gus's cart of spares (Tin Pickle sits on it), the catch net and the crash mat at the foot of the strip
  const crate = group(root, PLACE.fizz[0], 0, PLACE.fizz[1]); box(crate, 0, 0, 0, 0.95, 0.5, 0.7, TM(T.planks('#9a6a42'), 1, 0.5)); box(crate, 0, 0.5, 0, 1.0, 0.04, 0.75, M('#6e4a2e'));
  const cart = group(root, PLACE.cart[0], 0, PLACE.cart[1], -0.25); box(cart, 0, 0.32, 0, 1.6, 0.5, 0.9, TM(T.planks('#7a5232'), 1, 0.5)); box(cart, 0, 0.82, -0.46, 1.6, 0.9, 0.06, M('#b98a5c'));
  for (const sx of [-1, 1]) cyl(cart, sx * 0.62, 0.3, 0.5, 0.3, 0.3, 0.08, M('#3a3f4a'), { rx: Math.PI / 2 }).position.set(sx * 0.62, 0.3, 0.5);
  box(cart, 0.95, 0.6, 0, 0.6, 0.05, 0.05, M('#3a3f4a'));
  // three spare parts on the cart's board, as toys (the low step joins them once Nan Dot has asked for it)
  const cartParts = {}; [['cushion', -0.5], ['strap', 0], ['umbrella', 0.5]].forEach(([id, x]) => { const p = makePart(id, cart); p.scale.setScalar(0.38); p.position.set(x, 0.82, -0.36); cartParts[id] = p; });
  const stepToy = makePart('step', cart); stepToy.scale.setScalar(0.42); stepToy.position.set(0.5, 0.82, 0.15); stepToy.visible = false; cartParts.step = stepToy;
  const net = group(root, PLACE.net[0], 0, PLACE.net[1]); for (const [sx, sz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) cyl(net, sx * 1.0, 0, sz * 0.8, 0.05, 0.05, 1.5, M('#3a3f4a'));
  const netMesh = new THREE.Mesh(new THREE.PlaneGeometry(2.0, 1.6, 10, 8), new THREE.MeshBasicMaterial({ color: '#e8e0d0', wireframe: true, transparent: true, opacity: 0.8 })); netMesh.rotation.x = -Math.PI / 2; netMesh.position.y = 1.3; net.add(netMesh);
  const netPos = netMesh.geometry.attributes.position, net0 = Float32Array.from(netPos.array);
  const sagNet = (k) => { for (let i = 0; i < netPos.count; i++) { const x = net0[i * 3], y = net0[i * 3 + 1]; const d = Math.max(0, 1 - Math.hypot(x / 1.0, y / 0.8)); netPos.setZ(i, net0[i * 3 + 2] - d * 0.35 - d * k); } netPos.needsUpdate = true; };
  sagNet(0); const NET_AT = v3(PLACE.net[0], 0.95, PLACE.net[1]);
  box(root, FOOT.strip[0] + 0.2, 0, FOOT.strip[1] + 0.3, 2.6, 0.16, 2.2, M('#2aa59e', { shine: 8 }));
  // the name board at the foot of the invention: a painted board on two legs, in the child's colour
  const boardC = document.createElement('canvas'); boardC.width = 512; boardC.height = 160; const boardT = new THREE.CanvasTexture(boardC); boardT.colorSpace = THREE.SRGBColorSpace;
  const nameBoard = group(root, 0, 0, 0); box(nameBoard, 0, 0.92, 0, 1.7, 0.56, 0.08, M('#6e4a2e')); for (const sx of [-1, 1]) box(nameBoard, sx * 0.7, 0, -0.02, 0.08, 1.0, 0.08, M('#5a3a22'));
  const face = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 0.48), new THREE.MeshLambertMaterial({ map: boardT })); face.position.set(0, 1.2, 0.045); nameBoard.add(face);
  function drawName(text) { const x = boardC.getContext('2d'); x.fillStyle = paintHex; x.fillRect(0, 0, 512, 160); x.fillStyle = '#fbf3e4'; x.fillRect(10, 10, 492, 140); x.fillStyle = '#26355e'; x.textAlign = 'center'; x.textBaseline = 'middle';
    let px = 64; x.font = `800 ${px}px "Trebuchet MS", sans-serif`; while (x.measureText(text).width > 470 && px > 24) { px -= 2; x.font = `800 ${px}px "Trebuchet MS", sans-serif`; } x.fillText(text, 256, 82); boardT.needsUpdate = true; }
  drawName(o.name || '');
  // the crowd along the bottom of the tower view: heads and shoulders only, with a clear gap in front of the foot of the tower
  const crowd = []; [['soupA', 6.6, 2.85], ['inv2', 7.6, 3.05], ['inv3', 14.9, 3.05], ['soupB', 15.9, 2.75], ['inv1', 17.0, 2.9], ['inv4', 5.7, 3.1]].forEach(([k, x, z]) => { const p = person(root, FOLK[k]); p.at(x, -0.95, z).face(Math.PI + (x < 11 ? 0.35 : -0.35)); crowd.push(p); });
  // Pickle's face at the loft window: a second Pickle of which only the head shows, just in front of the glass
  const winPickle = makePickle(root); winPickle.root.traverse((m) => { if (m.isMesh) m.visible = false; }); winPickle.head.traverse((m) => { if (m.isMesh) m.visible = true; });
  const winAt = (() => { const v = new THREE.Vector3(); yard.tower.loftWin.getWorldPosition(v); return v; })(); winPickle.root.visible = false;
  // the spray of a wet dog's shake
  const sprayG = new THREE.BufferGeometry(); { const p = []; for (let i = 0; i < 90; i++) p.push(0, 0, 0); sprayG.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); }
  const spray = new THREE.Points(sprayG, new THREE.PointsMaterial({ color: '#dff0fb', size: 0.09, transparent: true, opacity: 0.9 })); root.add(spray); spray.visible = false; const sprayDir = Array.from({ length: 90 }, () => v3(Math.random() - 0.5, Math.random() * 0.8, Math.random() - 0.5).normalize());
  // the loose balloon that whizzes away when the balloon bunch cannot lift him
  const loose = group(root, 0, 0, 0); ball(loose, 0, 0, 0, 0.3, M('#5fc7b8', { shine: 120, specK: 0.7 }), { scale: [1, 1.18, 1] }); loose.visible = false;
  // the egg in Tin Pickle's tummy: whole, cracked or broken
  const crackC = document.createElement('canvas'); crackC.width = crackC.height = 64; { const x = crackC.getContext('2d'); x.fillStyle = '#fbf3e0'; x.fillRect(0, 0, 64, 64); x.strokeStyle = '#3a2a20'; x.lineWidth = 4; x.beginPath(); x.moveTo(0, 30); for (let i = 1; i <= 8; i++) x.lineTo(i * 8, i % 2 ? 22 : 38); x.stroke(); }
  const crackT = new THREE.CanvasTexture(crackC); crackT.colorSpace = THREE.SRGBColorSpace;
  const EGG = { whole: F.tin.egg.material, cracked: new THREE.MeshLambertMaterial({ map: crackT }), broken: M('#f0a030', { shine: 60 }) };
  const setEgg = (st) => { const e = F.tin.egg; e.material = st === 'cracked' ? EGG.cracked : st === 'smashed' ? EGG.broken : EGG.whole; e.scale.set(st === 'smashed' ? 1.3 : 0.9, st === 'smashed' ? 0.55 : 1.25, st === 'smashed' ? 1.3 : 0.9); };
  // a warm lamp at the foot of the tower, so that the invention and the faces keep their colours in the low sun
  const lamp = new THREE.PointLight('#ffd8a8', 9, 16, 1.6); lamp.position.set(11.2, 3.2, -4.5); root.add(lamp);
  // BUILD-PLAN II-4: the stage's light leaves its place, rests on one thing after another and goes back. to: a point of the world, or null for its own place
  const lampHome = lamp.position.clone(), lampI = lamp.intensity; let shineN = 0;
  function shine(to, sec = 0.12, strong = 20) { const me = ++shineN, a = lamp.position.clone(), i0 = lamp.intensity, b = to ? to.clone().add(v3(0.2, 0.5, 1.5)) : lampHome, i1 = to ? strong : lampI;
    return run(reduced() ? 0.01 : sec, (k) => { if (me !== shineN) return; lamp.position.copy(a).lerp(b, ease(k)); lamp.intensity = lerp(i0, i1, ease(k)); }); }

  // ---- the people's homes in the tower view, and in the faces view ------------------------------------------------------------------------
  const E = () => [C.eye[0], C.eye[2]], toward = (p, q) => Math.atan2(q[0] - p[0], q[1] - p[1]);
  const homes = { nan: () => [...PLACE.nan], juno: () => [...PLACE.juno], fizz: () => [...PLACE.fizz], gus: () => [...PLACE.gus] };
  const fhomes = { nan: () => [...PLACE.fNan], juno: () => [...PLACE.fJuno], fizz: () => [...PLACE.fFizz], gus: () => [...PLACE.gus] };
  const who = { nan: F.nanDot, juno: F.juno, fizz: F.fizz, gus: F.gus };
  const yOf = (k, faces) => (k === 'fizz' && !faces ? 0.54 : 0);
  let facesK = 0;   // 0 in the tower view, 1 in the faces view
  function placePeople(k = facesK) { facesK = k; const camE = [CAM.tower.eye[0], CAM.tower.eye[2]];
    for (const n of ['nan', 'juno', 'fizz']) { const a = homes[n](), b = fhomes[n](); const x = lerp(a[0], b[0], ease(k)), z = lerp(a[1], b[1], ease(k));
      const y = n === 'fizz' ? lerp(0.54, 0, ease(k)) : 0; who[n].at(x, y, z).face(k > 0.5 ? toward([x, z], [CAM.faces.eye[0], CAM.faces.eye[2]]) : toward([x, z], camE) + (n === 'nan' ? 0 : n === 'juno' ? 0.25 : 0.1)); }
    crate.position.set(lerp(PLACE.fizz[0], PLACE.fizz[0] - 0.2, k), k > 0.5 ? -2 : 0, PLACE.fizz[1]); }
  function gusHome() { F.gus.at(PLACE.gus[0], 0, PLACE.gus[1]).face(toward(PLACE.gus, [CAM.tower.eye[0], CAM.tower.eye[2]]) - 0.5).pose('stand'); }
  F.nanDot.pose('stand'); F.juno.pose('hips'); F.fizz.pose('wide'); gusHome(); placePeople(0);
  F.bao.pose('basket'); const baoBasket = makePart('basket', F.bao.torso); baoBasket.scale.setScalar(0.4); baoBasket.position.set(0, 0.42, 0.4);
  for (let i = 0; i < 4; i++) box(baoBasket, -0.3 + i * 0.2, 0.3, 0, 0.18, 0.12, 0.5, M(['#f2e6cc', '#7fb8e0', '#ef6a55', '#e9e2d0'][i]));
  const BAO_HOME = v3(TO.doors.bao.x - 0.55, 4, Z_WALK + 0.1); const baoHome = () => { F.bao.at(BAO_HOME.x, BAO_HOME.y, BAO_HOME.z).face(0.25).pose('basket'); };
  baoHome();
  // Tin Pickle sits on Gus's cart; Pickle sits at Nan Dot's feet
  const tin = F.tin; const TIN_HOME = () => { const v = v3(0.25, 0.86, -0.05); cart.localToWorld(v); return v; };
  const tinHome = () => { tin.root.position.copy(TIN_HOME()); tin.root.rotation.set(0, -0.9, 0); tin.earsUp(false); setEgg('whole'); };
  const pickleHome = () => { const p = facesK > 0.5 ? PLACE.fPickle : PLACE.pickle; F.pickle.at(p[0], facesK > 0.5 ? 0.42 : 0, p[1]).face(facesK > 0.5 ? 0.15 : -0.5).sit(true); F.pickle.root.rotation.set(0, F.pickle.root.rotation.y, 0); F.pickle.root.visible = true; };
  // the low wall in front of Nan Dot in the faces view, on which Pickle sits so that his face is in the picture
  const wall = group(root, PLACE.fPickle[0], 0, PLACE.fPickle[1]); box(wall, 0, 0, 0, 1.4, 0.42, 0.5, TM(T.brick(), 1, 0.4)); box(wall, 0, 0.42, 0, 1.5, 0.05, 0.56, M('#e3d3b6'));
  const showWall = (on) => { wall.visible = on; };
  showWall(false); tinHome(); pickleHome();

  // ---- the invention on the real tower, rebuilt whenever its parts change ----------------------------------------------------------------
  let inv = null, invRoot = null, way = null, belts = [];
  function setInvention(parts) {
    if (invRoot) root.remove(invRoot); belts = [];
    const p = { wayUp: parts.wayUp || null, seat: parts.seat || null, extras: [...(parts.extras || [])] }; way = p.wayUp;
    const stair = STAIRWAY(way), [fx, fz] = stair ? FOOT.stairs : FOOT.strip;
    invRoot = group(root, 0, 0, 0); const opt = {};
    if (way === 'hoist') { opt.mode = 'tower'; opt.ropeTop = TO.beam.y - 0.32; }
    if (stair) opt.mode = 'tower';
    inv = invention(invRoot, p, opt); invRoot.position.set(fx, 0, fz);
    inv.root.traverse((m) => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } });
    if (way === 'hoist' && inv.parts.hoist.userData.pulley) inv.parts.hoist.userData.pulley.visible = false;   // the tower's own pulley on the beam carries the rope
    // the carpet's belt laid over each of the three flights of the real stairs
    if (way === 'carpet') { const ct = inv.parts.carpet.userData.belt; ct.repeat.set(1, 6);
      for (const fl of yard.tower.flights) { const run = fl.xb - fl.xa, len = Math.hypot(run, 4) + 0.2; const b = new THREE.Mesh(new THREE.BoxGeometry(len, 0.05, ST.width - 0.15), new THREE.MeshLambertMaterial({ map: ct }));
        b.position.set((fl.xa + fl.xb) / 2 - fx, fl.y0 + 2 + 0.06, Z_OUT - fz); b.rotation.z = Math.atan2(4, run); b.receiveShadow = true; invRoot.add(b); belts.push(b); } }
    // the name board stands at the foot, to the left of the invention for the strip and in front of the stairs for the stair ways
    nameBoard.position.set(stair ? ST.x1 - 2.2 : fx - 1.75, 0, (stair ? Z_OUT : fz) + 1.2); nameBoard.rotation.y = 0.1;
    restPose(); return inv; }

  // ---- where the carrier is at k of the way up (0 at the foot, 1 at the top landing), in the invention's own frame ----------------------------
  const sitY = () => inv.seatAt.y;
  // the stairs path: along the ground to the first flight, up the three flights in turn; returns world [x, y, z] of the carrier and the direction
  function stairPath(k) { const fl = yard.tower.flights; const parts = [{ a: [ST.x1 - 0.75, 0], b: [ST.x1, 0], w: 0.08 }, ...fl.map((f) => ({ a: [f.xa, f.y0], b: [f.xb, f.y0 + 4], w: 0.3 }))];
    let u = cl(k), acc = 0; for (const p of parts) { if (u <= acc + p.w + 1e-6 || p === parts[parts.length - 1]) { const q = cl((u - acc) / p.w); return { x: lerp(p.a[0], p.b[0], q), y: lerp(p.a[1], p.b[1], q), dir: Math.sign(p.b[0] - p.a[0]) }; } acc += p.w; }
    return { x: ST.x2, y: 12, dir: 1 }; }
  function setCarrier(k, dy = 0) { if (!inv) return; const top = 12 - sitY() + 0.08;
    if (STAIRWAY(way)) { const p = stairPath(k); inv.carrier.position.set(p.x - invRoot.position.x, p.y + dy + (way === 'carpet' ? 0.1 : 0), 0); inv.carrier.rotation.y = p.dir < 0 ? Math.PI : 0; return; }
    if (way === 'hoist') { inv.lift(Math.max(0, k)); inv.carrier.position.y += dy; return; }
    inv.carrier.position.set(0, Math.max(0, k * top + dy), 0); }
  const sitPoint = () => { const v = inv.seatAt.clone(); inv.carrier.updateWorldMatrix(true, false); inv.carrier.localToWorld(v); return v; };
  // PROUD-PLAN round 2 item 1: in the kennel pod the rider sits with the door open and his head out of the door at the pod's own +x end
  const POD_OUT = 0.57;
  // round 4: the rider in the pod turns this far from the door's line towards the camera of the ride, so that his face shows and not only his side
  const POD_TURN = (TUNE.podTurn ?? 1.0);
  const inPod = () => !!(inv && inv.inv.seat === 'pod' && inv.parts.pod);
  const podDir = () => { const pod = inv.parts.pod; pod.updateWorldMatrix(true, false); const a = pod.localToWorld(v3(0, 0, 0)), b = pod.localToWorld(v3(1, 0, 0)); return b.sub(a).setY(0).normalize(); };
  function podDoor(rider, seat) { if (!inPod()) return; const d = inv.parts.pod.userData.door; const on = rider.root.visible && rider.root.position.distanceTo(seat) < 0.03; if (d) d.rotation.z = on ? 1.2 : 0;
    if (on) { const k = podDir(); rider.root.rotation.y = Math.atan2(k.x, k.z) - (rider === F.pickle ? POD_TURN : 0); } }
  const seatFront = () => { const v = v3(0, 0, 1.25); invRoot.localToWorld(v); v.y = 0; return v; };

  // ---- the resting picture between rides ------------------------------------------------------------------------------------------------
  function restPose() { if (!inv) return; setCarrier(0); inv.carrier.rotation.set(0, 0, 0); tinHome(); pickleHome(); gusHome(); baoHome(); F.nanDot.pose('stand');
    winPickle.root.visible = false; spray.visible = false; loose.visible = false; sagNet(0); yard.setRain(0); yard.tower.gate.rotation.y = 0;
    if (inv.parts.rockets) inv.parts.rockets.userData.rockets.forEach((r) => { if (r.userData.flame) r.userData.flame.visible = false; });
    if (inv.parts.spring) inv.parts.spring.userData.coil.scale.y = 1;
    if (inv.parts.balloons) inv.parts.balloons.userData.balloons.forEach((b) => { b.visible = true; });
    const sg = inv.inv.seat && inv.parts[inv.inv.seat]; if (sg) sg.rotation.set(0, 0, 0); if (inPod() && inv.parts.pod.userData.door) inv.parts.pod.userData.door.rotation.z = 0; }

  // ---- the ride, as a film ------------------------------------------------------------------------------------------------------------------
  // out: the result made by level.js from yard/judge.js: { rider: 'pickle'|'tin', lifts, holds, gentle, quiet, stairsFree, dry, step, egg, inv }
  // 0 to 1.4 getting in; 1.4 to 4.8 the ride up, with the shower from 2.2 to 3.6; 4.8 to 6 arriving at the loft
  const T_IN = 1.4, T_UP = 4.8;
  function pose(out, t) { restPose(); const w = way, P = out.rider === 'pickle', rider = P ? F.pickle : tin;
    const smash = out.egg === 'smashed' && (w === 'rockets' || w === 'spring');
    // the sitting place of the rider, and putting him there
    const put = (obj, p, face = Math.PI / 2, rz = 0) => { obj.root.position.copy(p); obj.root.rotation.set(0, face, rz); };
    const seatAt = () => { const p = sitPoint(); if (inPod()) p.add(podDir().multiplyScalar(POD_OUT)); return P ? p.clone().add(v3(0, -0.02, 0)) : p; };
    // a loud invention: Pickle runs under the bench as it starts, and only his nose shows
    const loud = !out.quiet;
    if (!P && loud) { const q = ease(seg(t, 0.2, 1.0)); const a = v3(...[PLACE.pickle[0], 0, PLACE.pickle[1]]), b = v3(PLACE.bench[0] + 0.1, 0, PLACE.bench[1] - 0.25); const p = a.lerp(b, q); F.pickle.at(p.x, 0, p.z).face(q < 1 ? -2.6 : 0).sit(false); if (q >= 1) F.pickle.sit(true); }
    // ---- getting in ----
    if (P) {
      const front = seatFront(), start = v3(PLACE.pickle[0], 0, PLACE.pickle[1]);
      if (out.step) { // he walks up the low step and in by himself, turns round once and sits
        const q = seg(t, 0, 0.9); const p = start.clone().lerp(front, ease(q)); if (t < 0.9) { put(F.pickle, p, Math.atan2(front.x - start.x, front.z - start.z)); F.pickle.sit(false); }
        else { const r = seg(t, 0.9, T_IN); const sp = seatAt(); const pp = front.clone().lerp(sp, ease(r)); pp.y = lerp(0, sp.y, ease(r)) + Math.sin(r * Math.PI) * 0.25; put(F.pickle, pp, Math.PI + r * Math.PI * 2); F.pickle.sit(r > 0.8); } }
      else { // he cannot climb in; Nan Dot reaches and stops with her hand on her back; Gus steps over and lifts him in
        const q = seg(t, 0, 0.55); const p = start.clone().lerp(front, ease(q)); put(F.pickle, p, Math.atan2(front.x - start.x, front.z - start.z)); F.pickle.sit(false);
        if (t > 0.55 && t < 0.95) F.pickle.root.rotation.x = -0.45;
        if (t > 0.5) F.nanDot.pose(t < 0.8 ? 'hold' : 'back');
        const g0 = v3(PLACE.gus[0], 0, PLACE.gus[1]), g1 = front.clone().add(v3(0.75, 0, 0.35)); const gq = seg(t, 0.35, 0.9); const gp = g0.clone().lerp(g1, ease(gq)); F.gus.at(gp.x, 0, gp.z).face(gq < 1 ? Math.atan2(g1.x - g0.x, g1.z - g0.z) : -Math.PI * 0.6);
        const st = gq > 0 && gq < 1 ? Math.sin(t * 30) : 0; F.gus.L.rotation.x = st * 0.4; F.gus.R.rotation.x = -st * 0.4;
        if (t >= 0.95) { F.gus.pose('hold'); const r = seg(t, 0.95, T_IN); const sp = seatAt(); const pp = front.clone().lerp(sp, ease(r)); pp.y = lerp(0.9, sp.y, ease(r)) + Math.sin(r * Math.PI) * 0.4; F.pickle.root.rotation.x = 0; put(F.pickle, pp, Math.PI / 2); F.pickle.sit(r > 0.8); }
        if (t > T_IN + 0.2) { const bq = seg(t, T_IN + 0.2, T_IN + 1.2); const bp = g1.clone().lerp(g0, ease(bq)); F.gus.at(bp.x, 0, bp.z).face(bq < 1 ? Math.atan2(g0.x - g1.x, g0.z - g1.z) : -0.5); F.gus.pose('stand'); } } }
    else { // Gus puts Tin Pickle in
      const a = TIN_HOME(), q = seg(t, 0.3, 1.2), sp = seatAt(); const p = a.clone().lerp(sp, ease(q)); p.y += Math.sin(q * Math.PI) * 1.2; put(tin, p, lerp(-0.9, Math.PI / 2, q)); F.gus.pose(t < 1.2 ? 'hold' : 'stand'); }
    if (t < T_IN) { setCarrier(0); return finish(); }
    // ---- the ride up ----
    const k = ease(seg(t, T_IN, T_UP));
    if (!P && loud) tin.earsUp(true);
    yard.setRain(t > 2.2 && t < 3.6 ? Math.min(1, (t - 2.2) * 3, (3.6 - t) * 3) : 0);
    if (inv.parts.hoist) { const c = inv.parts.hoist.userData.crank; c.rotation.x = t * 9; }
    if (inv.parts.rockets) inv.parts.rockets.userData.rockets.forEach((r) => { if (r.userData.flame) { r.userData.flame.visible = t < (w === 'rockets' && smash ? 3.2 : T_UP); r.userData.flame.scale.y = 0.8 + Math.sin(t * 40) * 0.25; } });
    if (!out.lifts) { // it strains and cannot lift him
      const f = seg(t, T_IN, T_UP); setCarrier(0, Math.sin(seg(t, T_IN, 2.4) * Math.PI) * 0.18 * (1 - f) + Math.sin(f * 30) * 0.02);
      if (w === 'balloons') { const bs = inv.parts.balloons.userData.balloons; bs[3].visible = t < 2.4; if (t >= 2.4) { const u = seg(t, 2.4, T_UP + 1); loose.visible = u < 1; const a = u * Math.PI * 3; const base = sitPoint(); loose.position.set(base.x + Math.cos(a) * (1 + u * 3), base.y + 2.5 + u * 9, base.z + Math.sin(a) * (1 + u)); } }
      if (w === 'spring') { inv.parts.spring.userData.coil.scale.y = 1 - ease(seg(t, T_IN, 2.0)) * 0.6; inv.carrier.position.y = -ease(seg(t, T_IN, 2.0)) * 0.6; }
      put(rider, seatAt()); return finish(); }
    if (smash) { // the rockets roar up past the landing, or the spring flings him: Tin Pickle sails into the net
      const t0 = w === 'rockets' ? 2.3 : 2.0;
      if (w === 'spring') { const c = seg(t, T_IN, 1.8); inv.parts.spring.userData.coil.scale.y = 1 - Math.sin(c * Math.PI / 2) * 0.55 + (t > 1.8 ? 1.6 * Math.sin(seg(t, 1.8, 3.4) * Math.PI) : 0); setCarrier(t < 1.8 ? 0 : Math.sin(seg(t, 1.8, 3.4) * Math.PI) * 0.62); if (t < 1.8) inv.carrier.position.y = -Math.sin(c * Math.PI / 2) * 0.5; }
      else setCarrier(t < 3.2 ? ease(seg(t, T_IN, t0)) * 1.12 : lerp(1.12, 0, ease(seg(t, 3.2, T_UP))));
      if (t < t0) put(rider, seatAt());
      else { const from = (() => { const keep = inv.carrier.position.clone(); setCarrier(w === 'rockets' ? 1.12 : 0.62); const v = seatAt(); inv.carrier.position.copy(keep); return v; })();
        const q = seg(t, t0, t0 + 1.4); const p = from.clone().lerp(NET_AT, ease(q)); p.y += Math.sin(q * Math.PI) * 2.6; if (q >= 1) p.y = NET_AT.y - 0.25 + Math.sin((t - t0 - 1.4) * 9) * 0.1 * Math.max(0, 1 - (t - t0 - 1.4));
        put(rider, p, Math.PI / 2, q < 1 ? q * Math.PI * 4 : 0); sagNet(q >= 1 ? 0.3 : 0); setEgg('smashed'); }
      return finish(); }
    setCarrier(k); put(rider, seatAt());
    if (!P && out.egg === 'cracked' && t > 2.6) setEgg('cracked');
    if (!P && out.egg === 'smashed' && t > 2.6) setEgg('smashed');
    if (!out.holds) { // half-way up, he comes out and drops onto the mat (or the stairs)
      if (t >= 3.1) { const from = (() => { const keep = inv.carrier.position.clone(); setCarrier(ease(seg(3.1, T_IN, T_UP))); const v = seatAt(); inv.carrier.position.copy(keep); return v; })();
        const land = STAIRWAY(w) ? (() => { const p = stairPath(0.12); return v3(p.x, p.y + 0.1, Z_OUT); })() : v3(FOOT.strip[0] + 0.6, 0.18, FOOT.strip[1] + 0.6);
        const q = seg(t, 3.1, 3.9); const p = from.clone().lerp(land, q); p.y = lerp(from.y, land.y, q * q) + Math.sin(q * Math.PI) * 0.3; put(rider, p, Math.PI / 2, q < 1 ? q * 7 : 0);
        const sg = inv.inv.seat && inv.parts[inv.inv.seat]; if (sg && inv.inv.seat === 'hammock') sg.rotation.x = Math.min(Math.PI, seg(t, 3.0, 3.4) * Math.PI); }
      return finish(); }
    // ---- arriving at the top: the gate swings open, he trots in through the loft door, and Pickle's face appears at the loft window ----
    if (t >= T_UP) { const q = seg(t, T_UP, DUR); const top = (() => { setCarrier(1); return seatAt(); })(); const door = v3(TO.doors.loft.x, 12.02, FACE + 0.35);
      const edge = STAIRWAY(w) ? v3(ST.x2 - 0.6, 12.02, Z_WALK) : v3(top.x, 12.02, FACE + 0.12);
      yard.tower.gate.rotation.y = -1.3 * seg(t, T_UP, T_UP + 0.4);
      let p; if (q < 0.3) { const r = q / 0.3; p = top.clone().lerp(edge, ease(r)); p.y = lerp(top.y, edge.y, r) + Math.sin(r * Math.PI) * 0.4; put(rider, p, Math.atan2(edge.x - top.x, edge.z - top.z)); }
      else { const r = (q - 0.3) / 0.6; p = edge.clone().lerp(door, ease(cl(r))); p.y += Math.abs(Math.sin(r * 14)) * 0.04; put(rider, p, Math.atan2(door.x - edge.x, door.z - edge.z)); if (r >= 1) rider.root.visible = !P; }
      if (P) { rider.sit(false); if (!out.dry && q < 0.35) { spray.visible = q > 0.05; const a = sprayG.attributes.position, c = rider.root.position; for (let i = 0; i < 90; i++) { const d = sprayDir[i], r = seg(q, 0.05, 0.35) * 1.2; a.setXYZ(i, c.x + d.x * r, c.y + 0.35 + d.y * r - r * r * 0.4, c.z + d.z * r); } a.needsUpdate = true; rider.root.rotation.z = Math.sin(q * 80) * 0.25 * (1 - q / 0.35); }
        if (q >= 0.92) { winPickle.root.visible = true; winPickle.root.position.set(winAt.x, winAt.y - 0.36, winAt.z + 0.1); winPickle.root.rotation.set(0, 0, 0); } } }
    return finish();
    // Mr Bao: with the way up on the stairs he cannot get past it and stands on his landing looking at his watch; with the stairs free he walks down
    function finish() { podDoor(rider, seatAt()); if (t >= T_IN) { if (out.stairsFree) { const g = seg(t, T_IN, DUR); const fl = yard.tower.flights[0]; const u = 1 - g; F.bao.at(lerp(fl.xa, fl.xb, u), 4 * u, Z_OUT + 0.05).face(-Math.PI / 2); const st = Math.sin(t * 9); F.bao.L.rotation.x = st * 0.5; F.bao.R.rotation.x = -st * 0.5; }
        else { F.bao.pose(t % 1.6 < 0.8 ? 'point' : 'basket'); F.bao.at(BAO_HOME.x, BAO_HOME.y, BAO_HOME.z).face(1.1); } } }
  }
  // the moment that a ride's photograph is taken: its clearest moment
  const photoT = (out) => (!out.lifts ? 3.2 : (out.egg === 'smashed' && (way === 'rockets' || way === 'spring')) ? 3.6 : !out.holds ? 3.7 : out.rider === 'pickle' ? 5.4 : 4.6);

  // ---- the photographs: a plain drawing of the picture, cut round the place where the clearest moment happens -------------------------------
  function snap(focus, w = 300, h = 190) { try { renderer.setRenderTarget(null); renderer.render(s.scene, cam); const c = renderer.domElement, W = view.clientWidth, H = view.clientHeight, k = c.width / W;
      const [fx, fy] = focus ? toView(focus) : [W / 2, H / 2]; const ch = H * 0.62, cw = ch * w / h; const cx = Math.max(0, Math.min(W - cw, fx - cw / 2)), cy = Math.max(0, Math.min(H - ch, fy - ch / 2));
      const o2 = document.createElement('canvas'); o2.width = w; o2.height = h; o2.getContext('2d').drawImage(c, cx * k, cy * k, cw * k, ch * k, 0, 0, w, h); return o2.toDataURL('image/jpeg', 0.84); } catch (e) { return ''; } }
  const focusOf = (out) => { if (!inv) return null; if (out.rider === 'pickle' && out.lifts && out.holds) return v3(11.6, 9.5, FACE + 0.5); if (!out.lifts) { const v = sitPoint(); v.y += 1.2; return v; } if (out.egg === 'smashed' && (way === 'rockets' || way === 'spring')) return NET_AT.clone().add(v3(1.6, 2.4, 0)); return sitPoint(); };

  // ---- the views ----------------------------------------------------------------------------------------------------------------------
  const towerCam = () => ({ ...CAM.tower });
  const facesCam = () => ({ ...CAM.faces });
  // PROUD-PLAN item 1: the ride view. It looks at the seat and follows it up; once the rider has left the seat (thrown into the net, dropped on the
  // mat), it looks at the rider, so that the broken egg or the raised ears are in the picture. reset: jump straight to the view (the press)
  function rideFocus(out, t) { if (!inv) return v3(...FOOT.strip.slice(0, 1), 1, FOOT.strip[1]); const rider = out.rider === 'pickle' ? F.pickle : tin; const seat = sitPoint();
    const rp = rider.root.position.clone(); const away = t >= T_IN && rider.root.visible && rp.distanceTo(seat) > 0.8; const f = away ? rp : seat; return f.clone().add(v3(0, 0.3, 0)); }
  function followRide(out, t, reset = false) { const R = CAM.ride, f = rideFocus(out, t);
    const to = { eye: [f.x + R.side, Math.max(R.minY, f.y - R.below), FACE + R.back], at: [f.x, f.y, f.z], fov: R.fov, shift: 0 };
    setCam(to); }
  const changeCam = () => { const r = invRoot ? invRoot.position : v3(...FOOT.strip.slice(0, 1), 0, FOOT.strip[1]); const c = CAM.change; return { eye: [r.x + c.eye[0], c.eye[1], r.z + c.eye[2]], at: [r.x + c.at[0], c.at[1], r.z + c.at[2]], fov: c.fov, shift: c.shift }; };

  // ---- the places of things in pixels of the picture ----------------------------------------------------------------------------------
  const wp = (obj) => { const v = new THREE.Vector3(); obj.getWorldPosition(v); return v; };
  function centre(obj) { const bb = new THREE.Box3(); obj.updateMatrixWorld(true); obj.traverse((m) => { if (m.isMesh && m.visible && m.geometry && !(m.material && m.material.visible === false)) { m.geometry.computeBoundingBox(); bb.union(m.geometry.boundingBox.clone().applyMatrix4(m.matrixWorld)); } }); const c = new THREE.Vector3(); return bb.isEmpty() ? wp(obj) : bb.getCenter(c); }
  const partXY = (id) => (inv && inv.parts[id] ? toView(centre(inv.parts[id])) : null);
  function placeXY() { if (!inv) return {}; const out = {}; const W2 = (lp) => { const v = new THREE.Vector3(...lp); inv.carrier.localToWorld(v); return toView(v); };
    const w = inv.inv.wayUp; out.way = w ? (w === 'hoist' ? (() => { const v = new THREE.Vector3(); inv.parts.hoist.userData.crank.getWorldPosition(v); return toView(v); })() : partXY(w)) : W2([0, 0.3, 0]);
    const sid = inv.inv.seat; out.seat = sid ? partXY(sid) : W2([0, inv.seatAt.y + 0.2, 0]);
    [[-1.3, 0.7, 0.4], [1.3, 0.7, 0.4], [0, 1.5, 0.4]].forEach((p, i) => { out[`x${i}`] = W2([p[0], inv.seatAt.y + p[1] - 0.5, p[2]]); }); return out; }
  const headOf = (p, up = 0.45) => { const v = wp(p.head); v.y += up; return v; };
  const anchors = { nan: () => headOf(F.nanDot, 0.5), juno: () => headOf(F.juno), fizz: () => headOf(F.fizz, 0.75), gus: () => headOf(F.gus, 0.55),
    nanFace: () => headOf(F.nanDot, 0), junoFace: () => headOf(F.juno, 0), fizzFace: () => headOf(F.fizz, 0), gusFace: () => headOf(F.gus, 0), starter: () => starterPoint(), board: () => wp(nameBoard).add(v3(0, 1.2, 0.1)),
    invention: () => (invRoot ? centre(invRoot) : null), easel: () => v3(PLACE.fizz[0] + 1.3, 1.3, PLACE.fizz[1] - 0.6) };
  // the invention's own starter (the winch key, the launch cord or the starting handle) at its foot
  function starterPoint() { if (!inv) return v3(...FOOT.strip.slice(0, 1), 0.5, FOOT.strip[1]); if (way === 'hoist') { const v = new THREE.Vector3(); inv.parts.hoist.userData.crank.getWorldPosition(v); return v; }
    const v = v3(0.95, 0.45, 0.7); invRoot.localToWorld(v); return v; }
  const pxBox = (obj) => { const b = new THREE.Box3().setFromObject(obj); let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; for (const x of [b.min.x, b.max.x]) for (const y of [b.min.y, b.max.y]) for (const z of [b.min.z, b.max.z]) { const [px, py] = toView(new THREE.Vector3(x, y, z)); x0 = Math.min(x0, px); y0 = Math.min(y0, py); x1 = Math.max(x1, px); y1 = Math.max(y1, py); } return [Math.round(x0), Math.round(y0), Math.round(x1), Math.round(y1)]; };
  const measure = () => ({ seat: inv && inv.inv.seat && inv.parts[inv.inv.seat] ? pxBox(inv.parts[inv.inv.seat]) : null, tin: pxBox(tin.root), tower: pxBox(yard.tower.group), nanDot: pxBox(F.nanDot.root), juno: pxBox(F.juno.root), fizz: pxBox(F.fizz.root), gus: pxBox(F.gus.root), bao: pxBox(F.bao.root), pickle: pxBox(F.pickle.root), invention: invRoot ? pxBox(invRoot) : null, crowd: crowd.map((p) => pxBox(p.root)) });

  // each part by itself as a small picture, for the plates of the spares pegboard
  function partPictures(ids) { const out = {}; const r = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true }); r.setSize(192, 192, false); r.setPixelRatio(1); r.outputColorSpace = THREE.SRGBColorSpace; r.setClearColor(0x000000, 0);
    const sc = new THREE.Scene(); sc.add(new THREE.HemisphereLight('#fff4e0', '#8a6a48', 2.2)); const sun = new THREE.DirectionalLight('#ffffff', 2.6); sun.position.set(2, 4, 5); sc.add(sun); const pc = new THREE.PerspectiveCamera(28, 1, 0.1, 100);
    for (const id of ids) { const holder = group(sc); const p = makePart(id, holder); const bb = new THREE.Box3().setFromObject(p), sz = new THREE.Vector3(), mid = new THREE.Vector3(); bb.getSize(sz); bb.getCenter(mid);
      holder.rotation.y = -0.45; holder.rotation.x = 0.12; p.position.sub(mid); const big = Math.max(sz.x, sz.y, sz.z * 0.8); const dist = big / (2 * Math.tan(14 * Math.PI / 180)) * 1.12; pc.position.set(0, big * 0.12, dist); pc.lookAt(0, 0, 0);
      r.render(sc, pc); out[id] = r.domElement.toDataURL('image/png'); sc.remove(holder); }
    r.dispose(); return out; }

  s.tick = (t, dt) => { yard.tick(t, dt); if (inv) inv.tick(t, dt); for (const p of crowd) p.tick && p.tick(t, dt); winPickle.tick(t, dt); };
  return { s, yard, F, tin, crowd, shine, setInvention, get inv() { return inv; }, get invRoot() { return invRoot; }, pose, restPose, photoT, snap, focusOf, setCam, camNow, mixCam, towerCam, facesCam, changeCam, followRide,
    placePeople, showWall, gusHome, pickleHome, partXY, placeXY, anchors, measure, partPictures, drawName, cartParts, setEgg, crowd, nameBoard, C };
}
export function toView(v) { const r = view.getBoundingClientRect(); const [x, y] = project(v.x, v.y, v.z, r); return [x - r.left, y - r.top]; }
export { cam };
