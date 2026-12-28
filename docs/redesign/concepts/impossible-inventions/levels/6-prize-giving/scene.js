// The Prize-Giving's picture (levels/6-prize-giving/BRIEF.md, "Place, time and light" and "The two views"): the Round and the fair stage at 20:30, a deep
// blue night with stars, warm white lanterns, the lit tower behind the stage and the rocket floodlit far away. The yard is the shared one (../../yard/);
// this file places the yard's people for this level's views, adds the level's own props (the name board that Ms Fizz holds up, the two small lanterns
// on the invention, Gus's camera on its tripod) and plays the bedtime ride on the real tower as a film. Every part, person and animal comes from the yard.
//
// The views: 'stage' (in the Round, close to the front of the stage, looking north-east), 'debrief' (a step back, so that the banner of the Mission
// Debrief can hang over the stage while the faces stay in view under it), 'tower' (the Showdown's tower view, at night) and 'photo' (everybody in front
// of the stage, with Gus's camera in the foreground). The camera is placed by this file (s.camera) with a vertical lens shift, as in the Showdown.
import { THREE, view, project, newScene, cam, renderer } from '../../../level-kit/stage.js';
import { buildYard, TOWER, STAGE } from '../../yard/yard.js';
import { HOURS } from '../../yard/layout.js';
import { M, box, cyl, ball, group, COL } from '../../yard/mats.js';
import { invention } from '../../yard/parts.js';
import { pickle as makePickle } from '../../yard/folk.js';

const TUNE = (() => { try { return JSON.parse(new URLSearchParams(location.search).get('tune') || '{}'); } catch (e) { return {}; } })();
const TO = TOWER, FACE = TO.face, ST = TO.stairs, Z_OUT = FACE + 1.2 + ST.width / 2, Z_WALK = FACE + 0.62;
const SX = STAGE.x, SZ = STAGE.z, SH = STAGE.h, FRONT = SZ + STAGE.d / 2;
// the views. eye and at are [x, y, z]; fov is the vertical angle; shift moves the picture up by that part of its half height (a lens shift)
export const CAM = {
  // PROUD-PLAN round 2 item 2: the stage and the photograph seen with a longer lens, nearer, so that the people are large and the paving small
  stage: { eye: [-5.85, 1.68, -3.4], at: [-4.0, 2.06, -11.45], fov: 40, shift: 0 },   // the plan's start was [-5.3, 1.68, -3.93] to [-1.8, 2.06, -10.6]: Juno and Ms Fizz fell outside it
  debrief: { eye: [-6.6, 1.5, -2.2], at: [-3.1, 2.3, -9.6], fov: 50, shift: -0.42 },
  tower: { eye: [11.0, 1.4, 0.6], at: [11.0, 7.4, -40], fov: 60, shift: 0.12 },
  // PROUD-PLAN item 2: before the press, Tower Court at the height of Nan Dot's shoulder, looking up the clear strip of wall, Nan Dot and Pickle in the
  // seat in the near third; during the ride the view follows the seat (as in Inventor Showdown); at the top it comes level with the loft balcony
  court: { eye: [11.75, 1.6, -4.55], at: [11.0, 1.6, -40], fov: 40, shift: 0.3 },
  ride: { back: 5.6, side: 1.6, below: -0.6, fov: 36, minY: 2.2 },
  loft: { eye: [0.6, 12.9, 4.0], at: [-0.7, 12.6, -0.2], fov: 36, shift: 0 },   // relative to the place where Pickle stops on the balcony
  photo: { eye: [-7.06, 1.23, -2.79], at: [-5.4, 1.9, -9.4], fov: 40, shift: 0.3 },   // the plan's start eye [-6.84, 1.32, -3.65] made the people 300 pixels tall and cut them; the shift keeps the faces under the print
  ...(TUNE.cam || {}) };
// where the people stand: [x, y, z] in the world (y is the floor they stand on)
export const PLACE = {
  juno: [SX - 1.2, SH, FRONT - 0.4], fizz: [SX, SH, FRONT - 0.5], gus: [SX + 1.2, SH, FRONT - 0.4],
  nan: [SX + 2.4, 0, FRONT + 0.9], pickle: [SX + 2.1, 0, FRONT + 1.55], popper: [SX - 3.4, 0, FRONT - 0.2],
  soupA: [SX - 4.3, 0, FRONT + 3.4], soupB: [SX - 3.5, 0, FRONT + 3.9], inv1: [SX + 4.2, 0, FRONT + 1.0], inv2: [SX - 5.2, 0, FRONT + 1.6], inv3: [SX + 4.9, 0, FRONT - 0.4], inv4: [SX - 4.6, 0, FRONT + 4.8],
  bao: [SX + 3.6, 0, FRONT + 1.9],
  // the photograph: everybody in a row in front of the stage, the name board in the middle
  pNan: [SX - 1.7, 0, FRONT + 1.0], pJuno: [SX - 1.0, 0, FRONT + 1.35], pFizz: [SX + 0.55, 0, FRONT + 1.0], pGus: [SX + 1.6, 0, FRONT + 1.15], pBao: [SX + 2.65, 0, FRONT + 0.85],
  towerNan: [-0.8, 2.1, 0.7],   // at the tower: [x, z] from the invention's foot, and the way she faces
  pPopper: [SX - 2.95, 0, FRONT + 0.6], pPickle: [SX - 1.15, 0, FRONT + 1.75], pBoard: [SX - 0.15, 0, FRONT + 1.7], tripod: [SX - 1.31, 0, FRONT + 4.01],   // moved with the photograph's eye (round 2 item 2)
 
  ...(TUNE.place || {}) };
export const POSTCARD_SHIFT = 0;   // how far down the row stands in the postcard's copy of the photograph
export const DUR = 6;   // the bedtime ride
const lerp = (a, b, k) => a + (b - a) * k, ease = (k) => k * k * (3 - 2 * k), cl = (k) => Math.max(0, Math.min(1, k)), seg = (t, a, b) => cl((t - a) / (b - a));
const STAIRWAY = (w) => w === 'crawler' || w === 'carpet';
const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
const toward = (p, q) => Math.atan2(q[0] - p[0], q[2] - p[2]);

export function makeWorld(o = {}) {
  const s = newScene(16); s.still = true;
  const yard = buildYard(s, { hour: HOURS.prize, paint: o.paint, stamp: o.stamp }); yard.setClock('20:30'); s.bloom = 0.32;
  const F = yard.folk, root = yard.root, paintHex = COL.paints[o.paint] || o.paint || COL.paints.teal;

  // ---- the camera ---------------------------------------------------------------------------------------------------------------------------------
  const C = { eye: [...CAM.stage.eye], at: [...CAM.stage.at], fov: CAM.stage.fov, shift: CAM.stage.shift };
  s.camera = (c) => { const min = 2.25, f = C.fov * Math.PI / 180; c.fov = c.aspect >= min ? C.fov : 2 * Math.atan(Math.tan(f / 2) * min / c.aspect) * 180 / Math.PI;
    c.position.set(...C.eye); c.lookAt(...C.at); c.setViewOffset(1, 1, 0, -C.shift / 2, 1, 1); };
  Object.assign(s, { eye: C.eye, at: C.at, fov: C.fov });
  const setCam = (to) => { Object.assign(C, { eye: [...to.eye], at: [...to.at], fov: to.fov, shift: to.shift ?? 0 }); };
  const camNow = () => ({ eye: [...C.eye], at: [...C.at], fov: C.fov, shift: C.shift });
  const mixCam = (a, b, k) => ({ eye: a.eye.map((v, i) => lerp(v, b.eye[i], k)), at: a.at.map((v, i) => lerp(v, b.at[i], k)), fov: lerp(a.fov, b.fov, k), shift: lerp(a.shift ?? 0, b.shift ?? 0, k) });

  // ---- the night light: a blue fill from above, so that faces, brick and bunting stay readable, and warm white from the stage lanterns -----------------
  const fill = new THREE.HemisphereLight('#9fb4ff', '#3a3550', 0.55); root.add(fill);
  const faceFill = new THREE.PointLight('#fff0dc', 5, 9, 1.6); faceFill.position.set(SX + 0.4, 2.2, FRONT + 3.6); root.add(faceFill);
  // Popper glows white from inside
  const popGlow = new THREE.PointLight('#eaf4ff', 6, 5, 1.6); root.add(popGlow);

  // ---- the name board that Ms Fizz holds up: a painted board in the child's colour with the invention's name ------------------------------------------
  const boardC = document.createElement('canvas'); boardC.width = 512; boardC.height = 160; const boardT = new THREE.CanvasTexture(boardC); boardT.colorSpace = THREE.SRGBColorSpace;
  const nameBoard = group(root, 0, 0, 0); box(nameBoard, 0, -0.3, 0, 1.25, 0.42, 0.06, M('#6e4a2e'));
  const face = new THREE.Mesh(new THREE.PlaneGeometry(1.17, 0.35), new THREE.MeshLambertMaterial({ map: boardT, emissive: new THREE.Color('#ffffff'), emissiveMap: boardT, emissiveIntensity: 0.18 })); face.position.set(0, -0.09, 0.035); nameBoard.add(face);
  function drawName(text) { const x = boardC.getContext('2d'); x.fillStyle = paintHex; x.fillRect(0, 0, 512, 160); x.fillStyle = '#fbf3e4'; x.fillRect(12, 12, 488, 136); x.fillStyle = '#26355e'; x.textAlign = 'center'; x.textBaseline = 'middle';
    let px = 64; x.font = `800 ${px}px "Trebuchet MS", sans-serif`; while (x.measureText(text).width > 466 && px > 24) { px -= 2; x.font = `800 ${px}px "Trebuchet MS", sans-serif`; } x.fillText(text, 256, 82); boardT.needsUpdate = true; }
  drawName(o.name || '');
  // the board's stand for the photograph (two legs), hidden while Ms Fizz holds it
  const legs = group(nameBoard, 0, 0, 0); for (const sx of [-1, 1]) box(legs, sx * 0.5, -1.3, -0.02, 0.07, 1.0, 0.07, M('#5a3a22')); legs.visible = false;

  // ---- Gus's camera on its tripod: a wooden box with a brass lens on three legs ----------------------------------------------------------------------
  const tripod = group(root, ...[PLACE.tripod[0], 0, PLACE.tripod[2]]); tripod.rotation.y = Math.PI + 0.12;
  for (let i = 0; i < 3; i++) { const a = i / 3 * Math.PI * 2; const leg = box(tripod, Math.cos(a) * 0.18, 0, Math.sin(a) * 0.18, 0.04, 1.08, 0.04, M('#3a2a20')); leg.rotation.z = Math.cos(a) * 0.16; leg.rotation.x = -Math.sin(a) * 0.16; }
  const camBox = box(tripod, 0, 1.05, 0, 0.42, 0.32, 0.34, M('#6e4a2e', { shine: 30 })); cyl(tripod, 0, 1.21, 0.2, 0.09, 0.11, 0.14, M('#c0703f', { shine: 90 }), { rx: Math.PI / 2 }).position.set(0, 1.21, 0.22);
  box(tripod, 0, 1.37, -0.02, 0.16, 0.05, 0.12, M('#3a3f4a'));
  const flashBulb = ball(tripod, 0.17, 1.5, -0.02, 0.06, M('#f4f6fa', { shine: 120 }));
  tripod.visible = false;

  // ---- the invention on the real tower, with two small lanterns on it -------------------------------------------------------------------------------
  let inv = null, invRoot = null, way = null; const lanterns = [];
  const LANT = (g, x, y, z) => { const l = group(g, x, y, z); box(l, 0, 0.16, 0, 0.05, 0.08, 0.05, M('#3a3f4a')); const b = ball(l, 0, 0, 0, 0.11, new THREE.MeshBasicMaterial({ color: new THREE.Color('#fff1dc').multiplyScalar(1.6) })); const pl = new THREE.PointLight('#ffe2bf', 2.2, 4, 1.6); l.add(pl); lanterns.push(l); return l; };
  function setInvention(parts) {
    if (invRoot) root.remove(invRoot); lanterns.length = 0;
    const p = { wayUp: parts.wayUp || 'hoist', seat: parts.seat || null, extras: [...(parts.extras || [])] }; way = p.wayUp;
    const stair = STAIRWAY(way), fx = stair ? ST.x1 - 0.75 : TO.beam.x, fz = stair ? Z_OUT : FACE + TO.beam.out - 0.25;
    invRoot = group(root, 0, 0, 0); const opt = {}; if (way === 'hoist') { opt.mode = 'tower'; opt.ropeTop = TO.beam.y - 0.32; } if (stair) opt.mode = 'tower';
    inv = invention(invRoot, p, opt); invRoot.position.set(fx, 0, fz);
    inv.root.traverse((m) => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } });
    if (way === 'hoist' && inv.parts.hoist.userData.pulley) inv.parts.hoist.userData.pulley.visible = false;
    LANT(inv.carrier, -0.72, inv.seatAt.y + 0.55, 0.32); LANT(inv.carrier, 0.72, inv.seatAt.y + 0.55, 0.32);
    restPose(); return inv; }
  const sitPoint = () => { const v = inv.seatAt.clone(); inv.carrier.updateWorldMatrix(true, false); inv.carrier.localToWorld(v); return v; };
  // PROUD-PLAN round 2 item 1: in the kennel pod the rider sits with the door open and his head out of the door at the pod's own +x end
  const POD_OUT = 0.57;
  const inPod = () => !!(inv && inv.inv.seat === 'pod' && inv.parts.pod);
  const podDir = () => { const pod = inv.parts.pod; pod.updateWorldMatrix(true, false); const a = pod.localToWorld(v3(0, 0, 0)), b = pod.localToWorld(v3(1, 0, 0)); return b.sub(a).setY(0).normalize(); };
  const seatIn = () => { const p = sitPoint(); if (inPod()) p.add(podDir().multiplyScalar(POD_OUT)); return p; };
  const seatFace = () => { if (!inPod()) return Math.PI / 2; const k = podDir(); return Math.atan2(k.x, k.z); };
  const podDoor = (open) => { if (inPod() && inv.parts.pod.userData.door) inv.parts.pod.userData.door.rotation.z = open ? 1.2 : 0; };
  let wagged = false;
  function stairPath(k) { const fl = yard.tower.flights; const parts = [{ a: [ST.x1 - 0.75, 0], b: [ST.x1, 0], w: 0.08 }, ...fl.map((f) => ({ a: [f.xa, f.y0], b: [f.xb, f.y0 + 4], w: 0.3 }))];
    let u = cl(k), acc = 0; for (const p of parts) { if (u <= acc + p.w + 1e-6 || p === parts[parts.length - 1]) { const q = cl((u - acc) / p.w); return { x: lerp(p.a[0], p.b[0], q), y: lerp(p.a[1], p.b[1], q), dir: Math.sign(p.b[0] - p.a[0]) }; } acc += p.w; }
    return { x: ST.x2, y: 12, dir: 1 }; }
  function setCarrier(k) { if (!inv) return; const top = 12 - inv.seatAt.y + 0.08;
    if (STAIRWAY(way)) { const p = stairPath(k); inv.carrier.position.set(p.x - invRoot.position.x, p.y + (way === 'carpet' ? 0.1 : 0), 0); inv.carrier.rotation.y = p.dir < 0 ? Math.PI : 0; return; }
    if (way === 'hoist') { inv.lift(Math.max(0, k)); return; }
    inv.carrier.position.set(0, Math.max(0, k * top), 0); }

  // ---- Pickle's face at the loft window: a second Pickle of which only the head shows --------------------------------------------------------------
  const winPickle = makePickle(root); winPickle.root.traverse((m) => { if (m.isMesh) m.visible = false; }); winPickle.head.traverse((m) => { if (m.isMesh) m.visible = true; });
  const winAt = (() => { const v = new THREE.Vector3(); yard.tower.loftWin.getWorldPosition(v); return v; })(); winPickle.root.visible = false;
  const loftLight = new THREE.PointLight('#ffd9a8', 0, 5, 1.6); loftLight.position.set(winAt.x, winAt.y, winAt.z + 0.8); root.add(loftLight);
  // the cushion on which Gus carries Pickle up the stairs, and the lantern on Tin Pickle's back
  const cushion = group(root, 0, 0, 0); box(cushion, 0, 0, 0, 0.9, 0.16, 0.6, M('#ef6a55')); cushion.visible = false;
  const tinLamp = group(F.tin.root, 0, 0.62, -0.05); { box(tinLamp, 0, 0.14, 0, 0.04, 0.1, 0.04, M('#3a3f4a')); ball(tinLamp, 0, 0, 0, 0.1, new THREE.MeshBasicMaterial({ color: new THREE.Color('#fff1dc').multiplyScalar(1.6) })); tinLamp.add(new THREE.PointLight('#ffe2bf', 2, 3.5, 1.6)); } tinLamp.visible = false;

  // ---- where everybody stands in each view ---------------------------------------------------------------------------------------------------------
  const E = () => [C.eye[0], 0, C.eye[2]];
  const crowd = ['soupA', 'soupB', 'inv1', 'inv2', 'inv3', 'inv4'];
  function stageView() {
    tripod.visible = false; legs.visible = false;
    F.juno.at(...PLACE.juno).face(toward(PLACE.juno, CAM.stage.eye) - 0.15).pose('hips');
    F.fizz.at(...PLACE.fizz).face(toward(PLACE.fizz, CAM.stage.eye)).pose('hold');
    F.gus.at(...PLACE.gus).face(toward(PLACE.gus, CAM.stage.eye) + 0.2).pose('stand');
    F.nanDot.at(...PLACE.nan).face(toward(PLACE.nan, CAM.stage.eye) + 0.45).pose('stand');
    F.pickle.at(...PLACE.pickle).face(toward(PLACE.pickle, CAM.stage.eye) + 0.9).sit(true); F.pickle.root.visible = true; F.pickle.root.rotation.x = 0;
    yard.popper.at(...PLACE.popper); yard.popper.root.rotation.y = toward(PLACE.popper, CAM.stage.eye);
    for (const k of crowd) if (F[k]) { const p = PLACE[k]; F[k].at(...p).face(toward(p, [SX, 0, SZ])).pose(k === 'soupA' || k === 'soupB' ? 'clap' : 'stand'); }
    F.bao.at(...PLACE.bao).face(toward(PLACE.bao, [SX, 0, SZ])).pose('stand'); if (F.mango) F.mango.at(PLACE.bao[0] + 0.7, 0, PLACE.bao[2] + 0.2).face(-1.2);
    holdBoard(); placeGlow(); }
  // the name board in Ms Fizz's hands, raised in front of her chest
  function holdBoard() { const v = v3(0, 1.62, 0.42); F.fizz.root.localToWorld(v); nameBoard.position.copy(v); nameBoard.rotation.set(0, F.fizz.root.rotation.y, 0); nameBoard.visible = true; }
  function placeGlow() { const p = yard.popper.root.position; popGlow.position.set(p.x, p.y + 1.4, p.z + 0.4); }
  function photoView() {
    tripod.visible = true; const at = (k, p, pose) => { F[k].at(...p).face(toward(p, CAM.photo.eye)).pose(pose); };
    at('nanDot', PLACE.pNan, 'stand'); at('juno', PLACE.pJuno, 'hips'); at('fizz', PLACE.pFizz, 'wide'); at('gus', PLACE.pGus, 'stand'); at('bao', PLACE.pBao, 'stand');
    F.pickle.at(...PLACE.pPickle).face(toward(PLACE.pPickle, CAM.photo.eye)).sit(true);
    yard.popper.at(...PLACE.pPopper); yard.popper.root.rotation.y = toward(PLACE.pPopper, CAM.photo.eye);
    // Mango sits on Mr Bao's shoulder
    if (F.mango) { const v = v3(0.34, 1.86, 0); F.bao.root.localToWorld(v); F.mango.at(v.x, v.y, v.z).face(toward([v.x, 0, v.z], CAM.photo.eye)); }
    nameBoard.position.set(PLACE.pBoard[0], 1.55, PLACE.pBoard[2]); nameBoard.rotation.set(0, toward(PLACE.pBoard, CAM.photo.eye), 0); legs.visible = true;
    for (const k of crowd) if (F[k]) F[k].at(0, -60, 0); placeGlow(); }

  // ---- the bedtime ride, as a film. out: { rider: 'pickle'|'tin', lifts } ------------------------------------------------------------------------------
  const T_IN = 1.3, T_UP = 4.6, PK = F.pickle, TIN = F.tin;
  const FOOT = () => { const r = invRoot.position; return v3(r.x + 1.3, 0, r.z + 1.0); };
  function restPose() { if (!inv) return; setCarrier(0); inv.carrier.rotation.set(0, 0, 0); winPickle.root.visible = false; loftLight.intensity = 0; cushion.visible = false; tinLamp.visible = false; podDoor(false); PK.lookUp(0);
    TIN.root.position.set(0, -60, 0); }
  function towerCast() { // who stands at the foot of the tower for the ride
    const f = FOOT(); PK.at(f.x, 0, f.z).face(-2.4).sit(true); PK.root.rotation.x = 0; PK.root.visible = true;
    F.gus.at(f.x + 1.3, 0, f.z + 0.4).face(-2.2).pose('stand'); const r0 = invRoot.position, nd = PLACE.towerNan; F.nanDot.at(r0.x + nd[0], 0, r0.z + nd[1]).face(nd[2]).pose('stand');   // PROUD-PLAN item 2: beside the seat, turned to it and to the child
    for (const k of ['juno', 'fizz', 'bao']) F[k].at(0, -60, 0); }
  function pose(out, t) { restPose(); towerCast(); const f = FOOT(), P = out.rider === 'pickle';
    const put = (obj, p, face = Math.PI / 2) => { obj.root.position.copy(p); obj.root.rotation.set(0, face, 0); };
    const door = v3(TO.doors.loft.x, 12.02, FACE + 0.35);
    if (P) { // Pickle walks to the seat, rides up by lantern light, trots in through the loft door, and the loft window lights with his outline
      if (t < T_IN) { const q = ease(seg(t, 0, T_IN)); const sp = seatIn(); const p = f.clone().lerp(sp, q); p.y = lerp(0, sp.y, q) + Math.sin(q * Math.PI) * 0.3; put(PK, p, Math.atan2(sp.x - f.x, sp.z - f.z)); PK.sit(q > 0.85); wagged = false; }
      else if (t < T_UP) { setCarrier(ease(seg(t, T_IN, T_UP))); put(PK, seatIn(), seatFace()); podDoor(true); PK.sit(true); if (inv.parts.hoist) inv.parts.hoist.userData.crank.rotation.x = t * 9; }
      else { setCarrier(1); const top = sitPoint(); const edge = STAIRWAY(way) ? v3(ST.x2 - 0.6, 12.02, Z_WALK) : v3(top.x, 12.02, FACE + 0.12); const q = seg(t, T_UP, DUR);
        yard.tower.gate.rotation.y = -1.3 * seg(t, T_UP, T_UP + 0.4);
        let p; if (q < 0.35) { const r = q / 0.35; p = top.clone().lerp(edge, ease(r)); p.y = lerp(top.y, edge.y, r) + Math.sin(r * Math.PI) * 0.35; put(PK, p, Math.atan2(edge.x - top.x, edge.z - top.z)); }
        // PROUD-PLAN item 2: he steps out onto the balcony and stops beside the loft door, side on to the child, and the loft window lights up
        else { const stop = balcony(edge, door), r = cl((q - 0.35) / 0.4); p = edge.clone().lerp(stop, ease(r)); p.y += r < 1 ? Math.abs(Math.sin(r * 14)) * 0.04 : 0; const walk = Math.atan2(stop.x - edge.x, stop.z - edge.z);
          // PROUD-PLAN round 2 item 1: once he has stopped, a quarter of a second turns him to face the loft view, his head a little up, with one wag
          const tStop = T_UP + 0.75 * (DUR - T_UP), u = ease(cl((t - tStop) / 0.25)); const e = loftCam().eye; let to = Math.atan2(e[0] - p.x, e[2] - p.z), d = to - walk; d = Math.atan2(Math.sin(d), Math.cos(d));
          put(PK, p, walk + d * u); if (u > 0) PK.lookUp(0.4 * u); if (u >= 1 && !wagged) { wagged = true; PK.wag(1.5); } }
        PK.sit(false); if (q >= 0.8) loftLight.intensity = 6 * seg(q, 0.8, 0.95); }
      return; }
    // Tin Pickle goes up with a lantern on his back, and Gus carries Pickle up the stairs on a cushion
    tinLamp.visible = true;
    if (out.lifts) { if (t < T_IN) { const q = ease(seg(t, 0, T_IN)); const sp = seatIn(); const a = f.clone().add(v3(-0.5, 0, 0.3)); const p = a.lerp(sp, q); p.y += Math.sin(q * Math.PI) * 0.6; put(TIN, p); }
      else { setCarrier(ease(seg(t, T_IN, T_UP))); put(TIN, seatIn(), seatFace()); podDoor(true); if (inv.parts.hoist) inv.parts.hoist.userData.crank.rotation.x = t * 9; } }
    else { const p = stairPath(seg(t, 0.2, DUR - 0.4)); put(TIN, v3(p.x + 0.55 * p.dir, p.y, Z_OUT + 0.1), p.dir > 0 ? Math.PI / 2 : -Math.PI / 2); }
    // Gus up the stairs, Pickle on the cushion in his arms
    const g = stairPath(seg(t, 0.4, DUR)); const gp = v3(g.x, g.y, Z_OUT); F.gus.at(gp.x, gp.y, gp.z).face(g.dir > 0 ? Math.PI / 2 : -Math.PI / 2).pose('hold');
    const st = Math.sin(t * 10); F.gus.L.rotation.x = st * 0.4; F.gus.R.rotation.x = -st * 0.4;
    const hands = v3(0, 1.08, 0.45); F.gus.root.localToWorld(hands); cushion.visible = true; cushion.position.copy(hands); cushion.rotation.y = F.gus.root.rotation.y;
    put(PK, hands.clone().add(v3(0, 0.08, 0)), F.gus.root.rotation.y + Math.PI / 2); PK.sit(true);
    if (t > DUR - 0.5) { loftLight.intensity = 6 * seg(t, DUR - 0.5, DUR); } }

  // ---- the views ---------------------------------------------------------------------------------------------------------------------------------
  const camOf = (name) => ({ ...CAM[name] });
  // PROUD-PLAN item 2: where Pickle stops on the balcony (on the landing of the stairs, beside the loft door), and the views that follow the ride
  function balcony(edge, door) { return edge.clone().lerp(door, 0.75); }
  function stopPoint() { if (!inv) return v3(TO.doors.loft.x, 12.02, FACE + 0.35); const keep = inv.carrier.position.clone(), kr = inv.carrier.rotation.clone(); setCarrier(1); const top = sitPoint(); inv.carrier.position.copy(keep); inv.carrier.rotation.copy(kr);
    const door = v3(TO.doors.loft.x, 12.02, FACE + 0.35), edge = STAIRWAY(way) ? v3(ST.x2 - 0.6, 12.02, Z_WALK) : v3(top.x, 12.02, FACE + 0.12); return balcony(edge, door); }
  function loftCam() { const p = stopPoint(), L = CAM.loft; return { eye: [p.x + L.eye[0], L.eye[1], p.z + L.eye[2]], at: [p.x + L.at[0], L.at[1], p.z + L.at[2]], fov: L.fov, shift: L.shift }; }
  function rideCam(out, t) { const R = CAM.ride, P = out.rider === 'pickle'; let f;
    if (P) f = PK.root.position.clone(); else if (out.lifts) f = TIN.root.position.clone(); else f = PK.root.position.clone();
    f.y += 0.3; const to = { eye: [f.x + R.side, Math.max(R.minY, f.y - R.below), FACE + R.back], at: [f.x, f.y, f.z], fov: R.fov, shift: 0 };
    // from the arrival at the top, the view comes level with the balcony and stays there
    const k = ease(seg(t, T_UP - 0.4, T_UP + 0.6)); return k > 0 ? mixCam(to, loftCam(), k) : to; }
  function followBed(out, t) { setCam(rideCam(out, t)); }
  // ---- the places of things in pixels of the picture ---------------------------------------------------------------------------------------------
  const wp = (obj) => { const v = new THREE.Vector3(); obj.getWorldPosition(v); return v; };
  const headOf = (p, up = 0.45) => { const v = wp(p.head); v.y += up; return v; };
  const anchors = { nan: () => headOf(F.nanDot, 0.45), juno: () => headOf(F.juno, 0.5), fizz: () => headOf(F.fizz, 0.85), gus: () => headOf(F.gus, 0.55),
    junoChest: () => headOf(F.juno, -0.55), soupA: () => headOf(F.soupA, -0.6), soupB: () => headOf(F.soupB, -0.6),
    board: () => { const v = v3(0.6, -0.28, 0.08); nameBoard.localToWorld(v); return v; }, lantern: () => (lanterns[0] ? wp(lanterns[0].children[1]) : v3(TO.beam.x, 1, FACE + 2)),
    shutter: () => { const v = v3(0, 1.42, -0.02); tripod.localToWorld(v); return v; }, junoHand: () => { const v = v3(0.3, 1.1, 0.5); F.juno.root.localToWorld(v); return v; } };
  const pxBox = (obj) => { const b = new THREE.Box3().setFromObject(obj); let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; for (const x of [b.min.x, b.max.x]) for (const y of [b.min.y, b.max.y]) for (const z of [b.min.z, b.max.z]) { const [px, py] = toView(new THREE.Vector3(x, y, z)); x0 = Math.min(x0, px); y0 = Math.min(y0, py); x1 = Math.max(x1, px); y1 = Math.max(y1, py); } return [Math.round(x0), Math.round(y0), Math.round(x1), Math.round(y1)]; };
  const measure = () => ({ seat: inv && inv.inv.seat && inv.parts[inv.inv.seat] ? pxBox(inv.parts[inv.inv.seat]) : null, lantern: lanterns[0] ? pxBox(lanterns[0]) : null, juno: pxBox(F.juno.root), fizz: pxBox(F.fizz.root), gus: pxBox(F.gus.root), nanDot: pxBox(F.nanDot.root), pickle: pxBox(F.pickle.root), lanterns: yard.stage.lanterns.map((l) => pxBox(l)), tower: pxBox(yard.tower.group), board: pxBox(nameBoard) });
  // a photograph of the picture as it is now, cut to w by h round the middle of the picture
  function snap(w = 480, h = 300, focus = null) { try { renderer.setRenderTarget(null); renderer.render(s.scene, cam); const c = renderer.domElement, W = view.clientWidth, H = view.clientHeight, k = c.width / W;
      const [fx, fy] = focus ? toView(focus) : [W / 2, H * 0.5]; const ch = H * 0.9, cw = Math.min(W, ch * w / h); const cx = Math.max(0, Math.min(W - cw, fx - cw / 2)), cy = Math.max(0, Math.min(H - ch, fy - ch / 2));
      const o2 = document.createElement('canvas'); o2.width = w; o2.height = h; o2.getContext('2d').drawImage(c, cx * k, cy * k, cw * k, ch * k, 0, 0, w, h); return o2.toDataURL('image/jpeg', 0.82); } catch (e) { return ''; } }

  // the postcard's copy of the photograph: the same moment and camera in a picture of the postcard's own shape, so that everybody in the row is in it.
  // setViewOffset() sets the camera's shape to a square, so the shape is given again after it: the people are as tall as they are.
  // It is drawn in a corner of the canvas and copied at once; the next picture of the game draws over it
  function snapWhole(w = 840, h = 540) { const W = view.clientWidth, H = view.clientHeight, was = cam.aspect; try { const vh = Math.min(H, W * h / w), vw = vh * w / h, c = renderer.domElement, k = c.width / W;
      renderer.setRenderTarget(null); renderer.setViewport(0, 0, vw, vh); cam.aspect = w / h; s.camera(cam); cam.aspect = w / h; cam.setViewOffset(1, 1, 0, -POSTCARD_SHIFT / 2, 1, 1); cam.aspect = w / h; cam.updateProjectionMatrix(); cam.updateMatrixWorld(); renderer.render(s.scene, cam);
      const o2 = document.createElement('canvas'); o2.width = w; o2.height = h; o2.getContext('2d').drawImage(c, 0, (H - vh) * k, vw * k, vh * k, 0, 0, w, h); return o2.toDataURL('image/jpeg', 0.8); } catch (e) { return ''; }
    finally { renderer.setViewport(0, 0, W, H); cam.aspect = was; s.camera(cam); cam.updateProjectionMatrix(); cam.updateMatrixWorld(); } }

  s.tick = (t, dt) => { yard.tick(t, dt); if (inv) inv.tick(t, dt); winPickle.tick(t, dt);
    for (const l of lanterns) l.rotation.z = Math.sin(t * 1.3 + l.position.x) * 0.08; };
  return { s, yard, F, setInvention, get inv() { return inv; }, pose, restPose, stageView, photoView, towerCast, setCam, camNow, mixCam, camOf, anchors, measure, snap, snapWhole, drawName, nameBoard, tripod, flashBulb, C,
    followBed, loftCam, T_IN };
}
export function toView(v) { const r = view.getBoundingClientRect(); const [x, y] = project(v.x, v.y, v.z, r); return [x - r.left, y - r.top]; }
export { cam };
