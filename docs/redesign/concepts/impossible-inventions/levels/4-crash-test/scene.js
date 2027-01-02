// Crash Test's picture (levels/4-crash-test/BRIEF.md, "Place, time and light" and "The three views"): inside the Crash Dome at 15:30. The yard is the
// shared one (../../yard/); this file places the yard's people for this level's cameras, adds the level's own props (the crash mats under the rig, the
// small crane with its spring balance, the control desk, the glass screen, the rain, the catch net beyond the rig, the water of each seat, the fried egg
// on the glass) and plays the four tests as films. Every part, person and animal comes from the yard.
//
// A test is a film: pose(kind, inv, out, t) sets every moving thing for the moment t of the test (in seconds at normal speed), so that the same
// function plays the test live and plays it again slowly under the handle of the replay. Everything is placed in the practice tower's own frame
// (R, a group inside the yard's rig): x to the right along the tower's face, y up from the top of the mats, z towards the camera.
import { THREE, view, project, newScene, cam, renderer } from '../../../level-kit/stage.js';
import { buildYard } from '../../yard/yard.js';
import { HOURS } from '../../yard/layout.js';
import { M, G, box, cyl, ball, group, T, TM } from '../../yard/mats.js';
import { invention, part as makePart } from '../../yard/parts.js';
import { person, FOLK } from '../../yard/folk.js';
import { PARTS } from '../../yard/judge.js';

const TUNE = (() => { try { return JSON.parse(new URLSearchParams(location.search).get('tune') || '{}'); } catch (e) { return {}; } })();
// the cameras, in the tower's frame: the rig view (low, at the height of the desk, looking a little up) and the change view (close to the invention)
export const CAM = { rig: { eye: [1.45, 0.78, 7.6], at: [1.45, 2.95, 0], fov: 60 }, change: { dx: 1.25, eye: [1.25, 1.55, 3.6], at: [1.25, 1.35, 0], fov: 56 }, ...(TUNE.cam || {}) };
// the places of the people and the desk, in the tower's frame
export const PLACE = { gus: [-0.75, 4.75, 0.5], gusChange: [-1.25, 1.15, 0.55], nan: [3.3, 4.3], juno: [4.2, 3.9], pickle: [4.6, 4.8],   /* PROUD-PLAN round 2 item 4; its starting places hid Juno behind Nan Dot and cut Pickle off, so the second try is kept */
   desk: [0.35, 3.05, 5.4], screen: [2.85, 6.6, 4.95], rest: [-1.95, 1.25], ...(TUNE.place || {}) };
export const K = 0.85;            // the size of the invention on the practice tower
const BEAM_UP = 1.4;              // the old beam is raised on a timber post, so that the rope hoist can bring the seat level with the landing
const CAP = 4.1;                  // the top of the practice tower
const LANDING = [1.3, 3.96, 0.25], GATE_X = 1.72;
// AUTH is the length each film is written for; DUR is how long it plays, so that no test takes longer than 7 seconds with its plate and "Run all
// four again" stays within 11 seconds at twice the speed (QUESTIONS.md, Crash Test)
export const AUTH = { weigh: 4.6, ride: 6.8, wriggle: 5.2, rain: 5.4 };
export const DUR = { weigh: 4.4, ride: 5.6, wriggle: 4.8, rain: 5.0 };
const lerp = (a, b, k) => a + (b - a) * k, ease = (k) => k * k * (3 - 2 * k), cl = (k) => Math.max(0, Math.min(1, k)), seg = (t, a, b) => cl((t - a) / (b - a));
// BUILD-PLAN II-3: the moment, in seconds of the film, at which the egg leaves its cup in the ride test (see pose() below); null when it never flies
export const eggFlight = 0.8 * DUR.ride / AUTH.ride;   // how long it flies, in seconds of the film
export const eggLeaves = (out) => { const w = out.inv.wayUp; return out.egg === 'smashed' && (w === 'rockets' || w === 'spring') ? ((w === 'rockets' ? 2.2 : 1.6) + 0.2) * DUR.ride / AUTH.ride : null; };
const STAIRWAY = (w) => w === 'crawler' || w === 'carpet';

export function makeWorld(o = {}) {
  const s = newScene(14); s.still = true; s.minAspect = 1.6; s.bloom = 0.35;
  const yard = buildYard(s, { hour: HOURS.crash, paint: o.paint, stamp: o.stamp }); yard.setClock('15:30');
  const F = yard.folk, D = yard.dome, RIG = D.rig;
  // the people who are not in the dome are put away
  if (F.mango) F.mango.at(0, -60, 0);
  for (const k of ['soupA', 'soupB', 'bao', 'fizz', 'inv1', 'inv2', 'inv3', 'inv4']) if (F[k]) F[k].at(0, -60, 0);
  yard.popper.at(0, -60, 0);
  // the yard's desk, screen and gantry are put away: this level stands its own desk and screen where its camera needs them, and hangs its plates
  // from a gantry drawn over the picture. The two small mats in front are put away; the level lays its own mats under the rig
  for (const k of ['desk', 'screen', 'gantry']) if (D[k]) D[k].visible = false;
  D.inside.children.forEach((m) => { if (m.isMesh && m.geometry && m.geometry.type === 'BoxGeometry') { const p = m.position; if ((Math.abs(p.x + 0.6) < 0.01 && Math.abs(p.z - 1.0) < 0.01) || (Math.abs(p.x - 1.8) < 0.01 && Math.abs(p.z - 1.6) < 0.01)) m.visible = false; } });
  // the tower's frame
  const R = group(RIG, 0, 0, 0);
  // the old beam raised on a timber post, and the gate of the landing
  let beam = null, gate = null; for (const c of RIG.children) { if (c.isGroup && Math.abs(c.position.x + 1.15) < 0.01 && Math.abs(c.position.y - 3.7) < 0.01) beam = c; if (c.isGroup && Math.abs(c.position.x - GATE_X) < 0.01) gate = c; }
  if (beam) { beam.position.y += BEAM_UP; box(R, -1.15, CAP - 0.04, -0.2, 0.22, BEAM_UP + 0.2, 0.22, TM(T.planks('#6e4a2e'), 0.3, 1)); }
  // the dome's two white spotlights are softened for this close camera, so that the kennel pod and Tin Pickle keep their colours
  s.scene.traverse((o) => { if (o.isSpotLight && o.intensity > 30 && o.intensity < 60) o.intensity *= 0.5; });
  // ---- the crash mats: thick teal mats on the floor, under and in front of the rig ----
  const matM = M('#2aa59e', { shine: 8 }), seamM = M('#1a7f79');
  for (const [x, z, w, d] of [[-0.6, 0.9, 5.2, 2.6], [2.9, 0.9, 2.2, 2.6]]) { box(R, x, -0.345, z, w, 0.34, d, matM); box(R, x, -0.004, z, w - 0.1, 0.01, 0.05, seamM); box(R, x, 0.0, z - d / 2 + 0.2, w - 0.1, 0.01, 0.05, seamM); }
  // ---- the control desk across the bottom of the picture, and the glass screen at the right for the people who watch ----
  const [dx0, dx1, dz] = PLACE.desk; const desk = group(R, (dx0 + dx1) / 2, -0.34, dz); box(desk, 0, 0, 0, dx1 - dx0, 0.86, 0.7, M('#26355e', { shine: 30 })); box(desk, 0, 0.86, 0, dx1 - dx0 + 0.08, 0.08, 0.78, M('#1f8f8a', { shine: 50 }));
  for (let i = 0; i < 5; i++) box(desk, -(dx1 - dx0) / 2 + 0.12 + i * (dx1 - dx0 - 0.24) / 4, 0.2, 0.36, 0.05, 0.5, 0.01, M('#1d2747'));
  const [sx0, sx1, sz] = PLACE.screen; const screen = box(R, (sx0 + sx1) / 2, -0.34, sz, sx1 - sx0, 2.3, 0.05, M('#d8f4f6', { op: 0.16, shine: 160 })); screen.castShadow = false; screen.material = screen.material.clone(); screen.material.depthWrite = false;
  box(R, (sx0 + sx1) / 2, 1.94, sz, sx1 - sx0 + 0.1, 0.07, 0.09, M('#3a3f4a', { shine: 40 })); for (const x of [sx0, sx1]) box(R, x, -0.34, sz, 0.08, 2.35, 0.09, M('#3a3f4a', { shine: 40 }));
  // ---- the people: Gus at the left end of the desk; Nan Dot, Juno and Pickle (on a stool, in ear muffs) behind the glass ----
  const toward = (p, q) => Math.atan2(q[0] - p[0], q[1] - p[1]);
  const camXZ = [CAM.rig.eye[0], CAM.rig.eye[2]];
  F.gus.root.parent.remove(F.gus.root); R.add(F.gus.root);
  F.nanDot.root.parent.remove(F.nanDot.root); R.add(F.nanDot.root);
  F.juno.root.parent.remove(F.juno.root); R.add(F.juno.root);
  F.pickle.root.parent.remove(F.pickle.root); R.add(F.pickle.root);
  F.tin.root.parent.remove(F.tin.root); R.add(F.tin.root);
  const gusHome = () => { const [x, z] = PLACE.gus; F.gus.at(x, -0.34, z).face(toward([x, z], camXZ) + PLACE.gus[2]).pose('stand'); };
  gusHome();
  { const [x, z] = PLACE.nan; F.nanDot.at(x, -0.34, z).face(toward([x, z], camXZ) - 0.45).pose('stand'); }
  { const [x, z] = PLACE.juno; F.juno.at(x, -0.34, z).face(toward([x, z], camXZ) - 0.35).pose('hips'); }
  const stool = group(R, PLACE.pickle[0], -0.34, PLACE.pickle[1]); cyl(stool, 0, 0.62, 0, 0.36, 0.36, 0.07, M('#6e4a2e', { shine: 20 }), { seg: 18 });
  for (let i = 0; i < 3; i++) { const a = i * 2.09; const leg = box(stool, Math.sin(a) * 0.24, 0, Math.cos(a) * 0.24, 0.06, 0.64, 0.06, M('#5a3a22')); leg.rotation.z = Math.sin(a) * 0.12; leg.rotation.x = -Math.cos(a) * 0.12; }
  F.pickle.at(PLACE.pickle[0], 0.35, PLACE.pickle[1]).face(toward(PLACE.pickle, camXZ) - 0.4).sit(true);
  // Pickle's small pair of ear muffs: a band over his head and a soft round muff on each ear
  { const h = F.pickle.head; const band = new THREE.Mesh(new THREE.TorusGeometry(0.15, 0.022, 6, 16, Math.PI), M('#26355e')); band.position.set(0, 0.1, 0.0); band.rotation.y = Math.PI / 2; h.add(band);
    for (const sx of [-1, 1]) { const m = cyl(h, sx * 0.15, 0.02, 0.0, 0.075, 0.075, 0.07, M('#ef6a55', { shine: 20 }), { rz: Math.PI / 2 }); m.position.set(sx * 0.155, 0.04, 0.0); } }

  // PROUD-PLAN round 2 item 4: the low eye looks up through a wide lens, so each watcher is turned back about a level axis that runs from the point between
  // his feet (for Pickle, the foot of his stool) towards the camera's place on the ground, until he stands upright in the picture. Degrees, measured in the picture
  const UPRIGHT = { gus: 12, nan: -10.5, juno: -11.5, pickle: -17, ...(TUNE.upright || {}) };   // after two rounds of measuring: each within 1 degree of upright
  const tiltGroup = (objs) => { const G = group(R, 0, 0, 0); for (const o of objs) { o.parent.remove(o); G.add(o); } return G; };
  const TILT = { gus: [tiltGroup([F.gus.root]), F.gus.root], nan: [tiltGroup([F.nanDot.root]), F.nanDot.root], juno: [tiltGroup([F.juno.root]), F.juno.root], pickle: [tiltGroup([stool, F.pickle.root]), stool] };
  const tq = new THREE.Quaternion(), tp = new THREE.Vector3(), ta = new THREE.Vector3();
  function upright() { for (const [k, [G, feet]] of Object.entries(TILT)) { const f = feet.position;
      // Gus is turned only while he stands at his place at the desk (in the change view he walks to the invention, where another camera looks at him)
      if (k === 'gus' && Math.hypot(f.x - PLACE.gus[0], f.z - PLACE.gus[1]) > 0.05) { G.position.set(0, 0, 0); G.quaternion.identity(); continue; }
      ta.set(camXZ[0] - f.x, 0, camXZ[1] - f.z).normalize(); tq.setFromAxisAngle(ta, UPRIGHT[k] * Math.PI / 180); tp.set(f.x, -0.34, f.z);
      G.quaternion.copy(tq); G.position.copy(tp).sub(tp.clone().applyQuaternion(tq)); } }
  upright();

  // ---- the second Gus, who walks down the practice stairs with a laundry basket during the ride (QUESTIONS.md, Crash Test) ----
  const gus2 = person(R, FOLK.gus); gus2.root.visible = false; gus2.pose('basket'); const laundry = makePart('basket', gus2.torso); laundry.scale.setScalar(0.42); laundry.position.set(0, 0.42, 0.42);
  for (let i = 0; i < 4; i++) box(laundry, -0.3 + i * 0.2, 0.3, 0, 0.18, 0.12, 0.5, M(['#f2e6cc', '#7fb8e0', '#ef6a55', '#e9e2d0'][i]));
  // ---- the small crane with its big spring balance, at the left of the rig ----
  const crane = group(R, -2.75, 0, 0.75); box(crane, 0, 0, 0, 0.22, 4.7, 0.22, M('#3a3f4a', { shine: 40 })); box(crane, 0, -0.02, 0, 0.7, 0.12, 0.7, M('#26355e'));
  const jib = group(crane, 0, 4.7, 0); const jibArm = box(jib, 0.5, 0, 0, 1, 0.14, 0.14, M('#1f8f8a', { shine: 50 })); jibArm.position.y = 0;
  const hook = group(crane, 0, 0, 0); const hookLine = cyl(hook, 0, 0, 0, 0.012, 0.012, 1, M('#d9c49a')); const hookEnd = ball(hook, 0, 0, 0, 0.06, M('#3a3f4a', { shine: 60 }));
  // the spring balance: a round dial on the crane's post, its needle drawn on a canvas
  const dialC = document.createElement('canvas'); dialC.width = dialC.height = 256; const dialT = new THREE.CanvasTexture(dialC); dialT.colorSpace = THREE.SRGBColorSpace;
  const dial = new THREE.Mesh(new THREE.CircleGeometry(0.46, 40), new THREE.MeshLambertMaterial({ map: dialT })); dial.position.set(0.14, 2.35, 0.14); crane.add(dial);
  const dialRim = new THREE.Mesh(new THREE.TorusGeometry(0.47, 0.05, 8, 40), M('#c0703f', { shine: 90, specK: 0.6 })); dialRim.position.copy(dial.position); crane.add(dialRim);
  function drawDial(w, carry) { const x = dialC.getContext('2d'); x.fillStyle = '#fbf5e6'; x.fillRect(0, 0, 256, 256); const a = (v) => (-135 + 270 * Math.min(1, v / 32) - 90) * Math.PI / 180;
    for (let v = 0; v <= 32; v += 2) { const r0 = v % 8 ? 96 : 84; x.strokeStyle = '#26355e'; x.lineWidth = v % 8 ? 3 : 6; x.beginPath(); x.moveTo(128 + Math.cos(a(v)) * r0, 128 + Math.sin(a(v)) * r0); x.lineTo(128 + Math.cos(a(v)) * 112, 128 + Math.sin(a(v)) * 112); x.stroke(); }
    if (carry) { x.strokeStyle = '#c0703f'; x.lineWidth = 16; x.beginPath(); x.arc(128, 128, 104, a(carry) - 0.06, a(carry) + 0.06); x.stroke(); }
    x.fillStyle = '#26355e'; x.fillRect(92, 160, 72, 46); x.fillStyle = '#fff'; x.font = '900 38px "Trebuchet MS", sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(String(Math.round(w)), 128, 185);
    x.strokeStyle = '#c8343a'; x.lineWidth = 9; x.lineCap = 'round'; x.beginPath(); x.moveTo(128, 128); x.lineTo(128 + Math.cos(a(w)) * 100, 128 + Math.sin(a(w)) * 100); x.stroke(); x.fillStyle = '#3a3f4a'; x.beginPath(); x.arc(128, 128, 14, 0, 7); x.fill(); dialT.needsUpdate = true; }
  drawDial(0, 0);
  // ---- the rain: a curtain of drops from the ring of pipes, over the rig ----
  const rainG = new THREE.BufferGeometry(); { const p = []; for (let i = 0; i < 1400; i++) { const x = -3 + Math.random() * 5.6, y = Math.random() * 5.6, z = -0.6 + Math.random() * 2.6; p.push(x, y, z, x + 0.02, y - 0.42, z); } rainG.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); }
  const rain = new THREE.LineSegments(rainG, new THREE.LineBasicMaterial({ color: '#cfe6f6', transparent: true, opacity: 0.7 })); R.add(rain); rain.visible = false; const rain0 = Float32Array.from(rainG.attributes.position.array);
  // ---- the catch net beyond the rig, slung between two poles ----
  const NET = [3.4, 2.7, -2.4]; const netG = group(R, ...NET); for (const sx of [-1, 1]) cyl(netG, sx * 1.1, -3.04, 0, 0.05, 0.05, 3.3, M('#3a3f4a'));
  const netMesh = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 1.4, 10, 6), new THREE.MeshBasicMaterial({ color: '#d8d0c0', wireframe: true, transparent: true, opacity: 0.75 })); netMesh.rotation.x = -Math.PI / 2 + 0.25; netG.add(netMesh);
  const netPos = netMesh.geometry.attributes.position, net0 = Float32Array.from(netPos.array);
  const sagNet = (k) => { for (let i = 0; i < netPos.count; i++) { const x = net0[i * 3], y = net0[i * 3 + 1]; const d = Math.max(0, 1 - Math.hypot(x / 1.1, y / 0.7)); netPos.setZ(i, net0[i * 3 + 2] - d * 0.5 - d * k); } netPos.needsUpdate = true; };
  sagNet(0);
  // ---- the fried egg on the glass of the dome, and the egg in flight ----
  const eggC = document.createElement('canvas'); eggC.width = eggC.height = 128; { const x = eggC.getContext('2d'); x.fillStyle = '#fffdf6'; x.beginPath(); for (let i = 0; i <= 16; i++) { const a = i / 16 * Math.PI * 2, r = 50 + Math.sin(i * 2.7) * 8; x.lineTo(64 + Math.cos(a) * r, 64 + Math.sin(a) * r * 0.85); } x.fill();
    x.fillStyle = '#f0a030'; x.beginPath(); x.arc(58, 60, 20, 0, 7); x.fill(); x.fillStyle = 'rgba(255,255,255,.7)'; x.beginPath(); x.arc(52, 53, 6, 0, 7); x.fill(); }
  const eggT = new THREE.CanvasTexture(eggC); eggT.colorSpace = THREE.SRGBColorSpace;
  const SPLAT = [2.9, 4.6, -0.9]; const splat = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 0.9), new THREE.MeshBasicMaterial({ map: eggT, transparent: true, depthWrite: false })); splat.position.set(...SPLAT); R.add(splat); splat.visible = false;
  const flyEgg = ball(R, 0, 0, 0, 0.07, M('#fbf3e0', { shine: 30 }), { scale: [2.7, 3.75, 2.7] }); /* three times its own size, so that the eye can follow it */ flyEgg.visible = false;
  // the egg in Tin Pickle's tummy: whole, cracked (a dark zigzag) or broken (the yolk spread behind the window)
  const crackC = document.createElement('canvas'); crackC.width = crackC.height = 64; { const x = crackC.getContext('2d'); x.fillStyle = '#fbf3e0'; x.fillRect(0, 0, 64, 64); x.strokeStyle = '#3a2a20'; x.lineWidth = 4; x.beginPath(); x.moveTo(0, 30); for (let i = 1; i <= 8; i++) x.lineTo(i * 8, i % 2 ? 22 : 38); x.stroke(); }
  const crackT = new THREE.CanvasTexture(crackC); crackT.colorSpace = THREE.SRGBColorSpace;
  const EGG = { whole: F.tin.egg.material, cracked: new THREE.MeshLambertMaterial({ map: crackT }), broken: M('#f0a030', { shine: 60 }) };
  const setEgg = (st, splatOut = false) => { const e = F.tin.egg; e.visible = !(st === 'smashed' && splatOut); e.material = st === 'cracked' ? EGG.cracked : st === 'smashed' ? EGG.broken : EGG.whole; e.scale.set(st === 'smashed' ? 1.3 : 0.9, st === 'smashed' ? 0.55 : 1.25, st === 'smashed' ? 1.3 : 0.9); };
  // ---- the loose balloon that whizzes round the dome when the balloon bunch cannot lift him ----
  const loose = group(R, 0, 0, 0); ball(loose, 0, 0, 0, 0.3 * K, M('#5fc7b8', { shine: 120, specK: 0.7 }), { scale: [1, 1.18, 1] }); loose.visible = false;
  // ---- the rubber duck that bobs up in the tin tub (cream white with an orange beak: the button yellow is kept for things that can be pressed) ----
  const duck = group(R, 0, 0, 0); ball(duck, 0, 0.08, 0, 0.11, M('#f6efdf', { shine: 40 }), { scale: [1.3, 0.9, 1] }); ball(duck, 0.1, 0.2, 0, 0.07, M('#f6efdf', { shine: 40 })); box(duck, 0.18, 0.18, 0, 0.07, 0.03, 0.05, M('#e8743a')); duck.visible = false;

  // ---- the invention on the practice tower, rebuilt whenever its parts change ----
  let inv = null, invRoot = null, water = null, roofPanels = [], ways = null;
  function setInvention(parts) {
    if (invRoot) R.remove(invRoot);
    const p = { wayUp: parts.wayUp || null, seat: parts.seat || null, extras: [...(parts.extras || [])] }; ways = p.wayUp;
    invRoot = group(R, 0, 0, 0); const opt = { scale: K };
    if (p.wayUp === 'hoist') { opt.mode = 'tower'; opt.ropeTop = (3.44 + BEAM_UP) / K + 0.08; }
    if (STAIRWAY(p.wayUp)) opt.mode = 'tower';
    inv = invention(invRoot, p, opt);
    const at = STAIRWAY(p.wayUp) ? [0.2, 0, 0.45] : p.wayUp === 'hoist' ? [-1.15, 0, 0.9] : [-0.95, 0, 0.8]; invRoot.position.set(...at);
    inv.root.traverse((m) => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } });
    if (p.wayUp === 'hoist' && inv.parts.hoist.userData.pulley) inv.parts.hoist.userData.pulley.visible = false;
    // the carpet's belt laid over the whole flight of the practice stairs
    if (p.wayUp === 'carpet') { const ct = inv.parts.carpet.userData.belt; const len = Math.hypot(1.55, 4.0) + 0.3; const belt = new THREE.Mesh(new THREE.BoxGeometry(len, 0.05, 0.86), new THREE.MeshLambertMaterial({ map: ct })); ct.repeat.set(1, 6); ct.rotation = Math.PI / 2;
      belt.position.set(0.93, 2.06, 0.45); belt.rotation.z = Math.atan2(4.0, 1.55); belt.receiveShadow = true; invRoot.add(belt); belt.position.sub(invRoot.position); }
    // the water of each seat, which shows only in the rain
    water = null; roofPanels = []; const sg = p.seat && inv.parts[p.seat];
    if (sg) { const wm = new THREE.MeshPhongMaterial({ color: '#5aa6d6', transparent: true, opacity: 0.72, shininess: 120 });
      if (p.seat === 'hammock') { water = ball(sg, 0, 0.2, 0, 0.4, wm, { scale: [1.3, 1, 0.8] }); }
      else { const r = p.seat === 'tub' ? 0.62 : p.seat === 'bucket' ? 0.27 : p.seat === 'basket' ? 0.56 : 0.5; water = cyl(sg, 0, 0.03, 0, r, r, 1, wm, { seg: 24 }); water.scale.z = p.seat === 'tub' ? 0.56 : p.seat === 'basket' ? 0.58 : p.seat === 'pod' ? 0.55 : 1; }
      water.visible = false; water.castShadow = false;
      if (p.seat === 'pod') sg.children.forEach((c) => { if (c.isGroup && Math.abs(c.position.y - 0.62) < 0.01) c.children.forEach((m) => { if (m.isMesh && m.geometry.parameters && m.geometry.parameters.width > 1.3) roofPanels.push({ m, rx: m.rotation.x, y: m.position.y }); }); }); }
    restPose(); return inv; }

  // ---- where things are, in the tower's frame ----
  const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  const sitPoint = () => { const c = inv.carrier.position, sa = inv.seatAt; return v3(invRoot.position.x + (c.x + sa.x) * K, invRoot.position.y + (c.y + sa.y) * K, invRoot.position.z + (c.z + sa.z) * K); };
  // the carrier's place at k of the way up (0 at the foot, 1 level with the landing)
  const carrierAt = (k) => { const w = ways; if (!w) return [0, 0, 0];
    if (STAIRWAY(w)) { const kk = cl(k); return [kk * 1.25 / K, (kk * (CAP - 0.2)) / K, 0]; }
    const sit = inv.seatAt.y, top = w === 'hoist' ? Math.min((CAP + 0.02) / K - sit, (3.44 + BEAM_UP) / K - 1.53) : (CAP + 0.02) / K - sit; return [0, cl(k) * top, 0]; };
  const setCarrier = (k, dy = 0, dx = 0) => { const [x, y, z] = carrierAt(k); inv.carrier.position.set(x + dx, y + dy, z); if (ways === 'carpet') inv.carrier.position.y += 0.06;
    if (ways === 'hoist') { const sl = inv.parts.hoist.userData.sling; const main = sl && sl.children.find((c) => c.userData.main); if (main) { const top = (3.44 + BEAM_UP) / K, hookY = 1.45, len = Math.max(0.02, top - (hookY + inv.carrier.position.y)); main.scale.y = len / (top - hookY); main.position.y = hookY + len / 2; } }
    if (ways === 'spring' && inv.parts.spring) { const coil = inv.parts.spring.userData.coil; coil.scale.y = (1.05 + inv.carrier.position.y) / 1.05; } };
  const tin = F.tin, TIN_K = 1.0; tin.root.scale.setScalar(TIN_K);
  const tinAt = (p, face = -Math.PI / 2, rz = 0, rx = 0) => { tin.root.position.copy(p); tin.root.rotation.set(rx, face, rz); };
  const restAt = () => v3(PLACE.rest[0], 0, PLACE.rest[1]);
  // the walk from the seat at the top to the landing: hop up onto the top of the tower, trot along it, and step onto the landing by the gate
  function trotOut(q, from) { const capP = v3(Math.min(from.x + 0.3, 0.4), CAP, -0.3), land = v3(LANDING[0], LANDING[1] + 0.02, LANDING[2]), gateP = v3(GATE_X - 0.25, LANDING[1] + 0.02, LANDING[2]);
    if (STAIRWAY(ways)) { const k = ease(q); const p = from.clone().lerp(land, k); p.y += Math.sin(k * Math.PI) * 0.35; if (q > 0.6) p.lerp(gateP, (q - 0.6) / 0.4); return { p, face: Math.PI / 2 }; }
    if (q < 0.3) { const k = q / 0.3; const p = from.clone().lerp(capP, ease(k)); p.y += Math.sin(k * Math.PI) * 0.4; return { p, face: -Math.PI / 2 + k * Math.PI }; }
    if (q < 0.8) { const k = (q - 0.3) / 0.5; const p = capP.clone().lerp(v3(LANDING[0], CAP, -0.3), k); p.y += Math.abs(Math.sin(k * 14)) * 0.05; return { p, face: Math.PI / 2 }; }
    const k = (q - 0.8) / 0.2; const p = v3(LANDING[0], CAP, -0.3).lerp(gateP, ease(k)); p.y = lerp(CAP, LANDING[1] + 0.02, ease(k)) + Math.sin(k * Math.PI) * 0.15; return { p, face: Math.PI / 2 }; }
  // a fall to the mats: from a point, with a bounce at the end
  function fallTo(q, from, to, spin = 0) { const k = cl(q); const p = from.clone().lerp(to, k); const h = Math.max(0, from.y - to.y); p.y = from.y + (to.y - from.y) * k * k + Math.sin(k * Math.PI) * 0.3 * Math.min(1, h); if (k >= 1) p.y = to.y; return { p, rz: spin * k }; }
  const STAIR = (u) => v3(lerp(0.15, 1.65, u), lerp(-0.02, 3.96, u), 0.45);   // a point on the practice stairs, u from 0 (foot) to 1 (landing)

  // ---- the resting picture between tests ----
  function restPose() { if (!inv) return; setCarrier(0); tinAt(restAt(), -0.4); tin.earsUp(false); setEgg('whole'); rain.visible = false; splat.visible = false; flyEgg.visible = false; loose.visible = false; duck.visible = false;
    if (water) water.visible = false; for (const r of roofPanels) { r.m.rotation.x = r.rx; r.m.position.y = r.y; } const sg = inv.inv.seat && inv.parts[inv.inv.seat]; if (sg) sg.rotation.set(0, 0, 0), sg.position.x = 0;
    hook.visible = false; jib.scale.x = 1; gus2.root.visible = false; F.gus.root.visible = true; sagNet(0); if (gate) gate.rotation.y = 0; drawDial(0, 0); inv.carrier.rotation.set(0, 0, 0); }

  // ---- the four films ----------------------------------------------------------------------------------------------------------------------
  // out: the result of the test from yard/judge.js, made by level.js (lifts, holds, dry, egg, loud, stairs); t in seconds at normal speed
  function pose(kind, out, t) { t = t * AUTH[kind] / DUR[kind]; restPose(); const w = ways, seatId = inv.inv.seat; const sg = seatId && inv.parts[seatId];
    tin.root.visible = true; let hopIn = 0.5;
    const intoSeat = (q) => { const from = restAt(), to = sitPoint(); const p = from.clone().lerp(to, ease(q)); p.y += Math.sin(q * Math.PI) * 0.9; tinAt(p, lerp(-0.4, -Math.PI / 2, q)); };
    if (kind === 'weigh') {
      // 0 to 1.2: the crane's hook lowers Tin Pickle into the seat; 1.2 to 1.7: the balance shows his weight against what the way up can carry
      const sp = (setCarrier(0), sitPoint()); hook.visible = true; const jl = Math.max(0.6, sp.x - crane.position.x); jib.scale.x = jl; const top = 4.62;
      const q = seg(t, 0, 1.2); const y = lerp(3.3, sp.y, ease(q)); hook.position.set(jl, 0, sp.z - crane.position.z); hookLine.scale.y = Math.max(0.02, top - y - 0.2); hookLine.position.y = y + 0.2 + (top - y - 0.2) / 2 - hookLine.scale.y / 2; hookEnd.position.y = y + 0.2;
      tinAt(v3(sp.x, y, sp.z)); const wq = seg(t, 1.2, 1.7); drawDial(out.weight * ease(wq), wq > 0 ? out.carry : 0);
      if (t > 1.7) hook.visible = false;
      if (out.lifts) { const k = ease(seg(t, 1.7, 3.5)); setCarrier(k); if (t < 3.5) tinAt(sitPoint()); else { const tr = trotOut(seg(t, 3.5, 4.6), (setCarrier(1), sitPoint())); tinAt(tr.p, tr.face); } if (gate) gate.rotation.y = -1.2 * seg(t, 4.2, 4.6); }
      else { const f = seg(t, 1.7, 4.6);
        if (w === 'balloons') { const strain = Math.sin(f * 30) * 0.03 * (1 - f); setCarrier(0, Math.sin(seg(t, 1.7, 2.6) * Math.PI) * 0.18 / K + strain); const bs = inv.parts.balloons.userData.balloons; bs[3].visible = t < 2.5;
          if (t >= 2.5) { const u = seg(t, 2.5, 4.6); loose.visible = u < 1; const a = u * Math.PI * 5; loose.position.set(Math.cos(a) * (1.5 + u * 1.5) + 0.3, 3.2 + Math.sin(u * 9) * 0.8 + u * 1.6, Math.sin(a) * (1.4 + u) + 0.4); loose.rotation.z = a * 2; } }
        else if (w === 'hoist') { const k1 = seg(t, 1.7, 2.5), k2 = seg(t, 2.7, 4.4); setCarrier(0, (Math.sin(k1 * Math.PI / 2) * 0.18 - ease(k2) * 0.18) / K); }
        else if (w === 'spring') { const k1 = ease(seg(t, 1.7, 2.3)); inv.carrier.position.y = -k1 * 0.85; inv.parts.spring.userData.coil.scale.y = 1 - k1 * 0.82; }
        else setCarrier(0, Math.sin(f * 20) * 0.02);
        tinAt(sitPoint()); }
      return; }
    if (t < hopIn) { setCarrier(0); intoSeat(t / hopIn); }
    if (kind === 'ride') {
      // 0 to 1: the key winds itself; 1 to 5.6: the ride up while Gus comes down the stairs with his basket; 5.6 to 6.8: out onto the landing
      if (out.loud && t > 1.0) tin.earsUp(true);
      const k = ease(seg(t, 1.0, 5.6)); const smashShow = out.egg === 'smashed' && (w === 'rockets' || w === 'spring');
      if (t >= hopIn) { setCarrier(w === 'rockets' && smashShow ? ease(seg(t, 1.0, 2.2)) : k); tinAt(sitPoint()); }
      if (out.egg === 'cracked' && t > 2.6) setEgg('cracked');
      if (out.egg === 'smashed' && !smashShow && t > 2.6) setEgg('smashed');
      if (smashShow) { const t0 = w === 'rockets' ? 2.2 : 1.6;
        if (w === 'spring' && t < t0) { const c = seg(t, 1.0, 1.6); inv.carrier.position.y = -Math.sin(c * Math.PI / 2) * 0.6; inv.parts.spring.userData.coil.scale.y = 1 - Math.sin(c * Math.PI / 2) * 0.55; tinAt(sitPoint()); }
        if (t >= t0) { if (w === 'spring') setCarrier(Math.min(1, ease(seg(t, t0, t0 + 0.7)))); const from = (() => { const keep = inv.carrier.position.clone(); setCarrier(w === 'spring' ? 0.15 : 1); const sp2 = sitPoint(); inv.carrier.position.copy(keep); if (w === 'spring') setCarrier(Math.min(1, ease(seg(t, t0, t0 + 0.7)))); return sp2; })();
          const to = w === 'rockets' ? v3(-1.0, 6.2, 0.2) : v3(NET[0], NET[1] - 0.25, NET[2]); const q = seg(t, t0, t0 + 1.4); const p = from.clone().lerp(to, ease(q)); p.y += Math.sin(q * Math.PI) * (w === 'spring' ? 3.0 : 0.6);
          if (q >= 1) p.y += Math.sin((t - t0 - 1.4) * 9) * 0.12 * Math.max(0, 1 - (t - t0 - 1.4)); tinAt(p, -Math.PI / 2, q * Math.PI * 4 * (q < 1 ? 1 : 0));
          if (w === 'spring') sagNet(q >= 1 ? 0.25 + Math.max(0, Math.sin((t - t0 - 1.4) * 8)) * 0.2 * Math.max(0, 1 - (t - t0 - 1.4)) : 0);
          setEgg('smashed', true); const e = seg(t, t0 + 0.2, t0 + 1.0); flyEgg.visible = e > 0 && e < 1; flyEgg.position.copy(from.clone().lerp(v3(...SPLAT), e)); flyEgg.position.y += Math.sin(e * Math.PI) * 1.4; flyEgg.rotation.z = e * 12; splat.visible = e >= 1; } }
      // Gus on the stairs: down freely; climbing over the stair crawler; carried backwards up by the moving carpet
      if (t > 0.8) { gus2.root.visible = true; const g = seg(t, 1.0, 6.4); let u = 1 - g, dy = 0, dir = -Math.PI / 2;
        if (w === 'carpet') { u = Math.min(1, 0.92 - Math.sin(g * Math.PI * 3) * 0.05 + g * 0.08); dir = -Math.PI / 2; }
        if (w === 'crawler') { const uc = k; dy = 0.75 * Math.exp(-Math.pow((u - uc - 0.08) / 0.1, 2)); }
        const p = STAIR(u); gus2.at(p.x, p.y + dy, p.z + 0.05).face(dir); const step = Math.sin(t * 9); gus2.L.rotation.x = step * 0.5; gus2.R.rotation.x = -step * 0.5; }
      if (!smashShow && t >= 5.6) { const tr = trotOut(seg(t, 5.6, 6.8), (setCarrier(1), sitPoint())); tinAt(tr.p, tr.face); if (gate) gate.rotation.y = -1.2 * seg(t, 6.4, 6.8); }
      return; }
    if (kind === 'wriggle') {
      // he wriggles all the way; 0.6 to 4.4 the ride up; he falls out at half-way if the seat does not hold him
      const k = ease(seg(t, 0.6, 4.4)), wr = Math.sin(t * 22) * 0.35;
      if (t >= hopIn) { setCarrier(k); tinAt(sitPoint(), -Math.PI / 2 + wr * 0.5, wr * 0.3); }
      if (!out.holds && t >= 2.4) { setCarrier(Math.max(k, 0)); const sp = (() => { const keep = inv.carrier.position.clone(); setCarrier(ease(seg(2.4, 0.6, 4.4))); const v = sitPoint(); inv.carrier.position.copy(keep); setCarrier(k); return v; })();
        const q = seg(t, 2.4, 3.6); const land = v3(sp.x + (seatId === 'hammock' ? 0 : -0.6), 0.0, sp.z + 0.5);
        if (seatId === 'hammock' && sg) sg.rotation.x = Math.min(Math.PI, seg(t, 2.4, 2.9) * Math.PI);
        if (seatId === 'bucket' && sg) sg.rotation.z = Math.sin(seg(t, 2.0, 2.8) * Math.PI * 3) * 0.35 + seg(t, 2.6, 2.9) * 1.1;
        if (!seatId && w === 'carpet') { const p = sp.clone().lerp(STAIR(0), ease(q)); p.y = Math.max(0, p.y); tinAt(p, -Math.PI / 2, q * Math.PI * 4); }
        else { const f = fallTo(q, sp, land, 1.0); tinAt(f.p, -Math.PI / 2, f.rz * (q < 1 ? 3 : 0)); } }
      if (out.holds && t >= 4.4) { const tr = trotOut(seg(t, 4.4, 5.2), (setCarrier(1), sitPoint())); tinAt(tr.p, tr.face); if (gate) gate.rotation.y = -1.2 * seg(t, 4.9, 5.2); }
      return; }
    if (kind === 'rain') {
      // the valve is open for the whole ride: rain from 0.3; 0.8 to 4.6 the ride up; each seat fails in its own way without the umbrella
      rain.visible = t > 0.3 && t < 5.3; if (rain.visible) { const a = rainG.attributes.position; for (let i = 0; i < a.count; i++) { a.setY(i, ((rain0[i * 3 + 1] - t * 9) % 5.6 + 5.6) % 5.6 + (i % 2 ? -0.42 : 0)); } a.needsUpdate = true; }
      const k = ease(seg(t, 0.8, 4.6)); if (t >= hopIn) { setCarrier(k); tinAt(sitPoint()); }
      const wet = seg(t, 1.2, 4.4);
      if (!out.dry && sg && water) {
        if (seatId === 'basket') { water.visible = wet > 0.2; water.scale.y = 0.05 + wet * 0.12; tinAt(sitPoint().add(v3(0, -0.02, 0))); }
        if (seatId === 'bucket') { water.visible = wet > 0; water.scale.y = 0.05 + wet * 0.36; }
        if (seatId === 'tub') { water.visible = wet > 0; water.scale.y = 0.05 + wet * 0.5; if (wet > 0.6) { const f = (wet - 0.6) / 0.4; tinAt(sitPoint().add(v3(0, f * 0.28 + Math.sin(t * 5) * 0.03, 0)), -Math.PI / 2, Math.sin(t * 3) * 0.08);
            duck.visible = true; const dp = sitPoint().add(v3(0.42 * K, f * 0.22 + Math.sin(t * 4 + 1) * 0.04 - 0.05, 0.12)); duck.position.copy(dp); duck.rotation.y = Math.sin(t * 2) * 0.3; } }
        if (seatId === 'pod') { const f = seg(t, 2.0, 3.6); for (const r of roofPanels) { r.m.rotation.x = r.rx * (1 + f * 1.8); r.m.position.y = r.y - f * 0.32; } }
        if (seatId === 'hammock') { water.visible = wet > 0; const f = seg(t, 1.2, 3.0); water.scale.setScalar(0.2 + f * 0.9); water.position.y = 0.2 - f * 0.25;
          if (t >= 3.0) { const sp = (() => { const keep = inv.carrier.position.clone(); setCarrier(ease(seg(3.0, 0.8, 4.6))); const v = sitPoint(); inv.carrier.position.copy(keep); setCarrier(k); return v; })();
            const q = seg(t, 3.0, 4.0); const land = v3(sp.x, 0.05, sp.z + 0.4); const fl = fallTo(q, sp, land); tinAt(fl.p); sg.position.y = -((sp.y - 0.1) / K) * ease(q) * 1.0 - 0; water.visible = q < 0.9; } } }
      if (out.dry || !sg || seatId !== 'hammock') { if (t >= 4.6) { const tr = trotOut(seg(t, 4.6, 5.4), (setCarrier(1), sitPoint())); tinAt(tr.p, tr.face); if (gate) gate.rotation.y = -1.2 * seg(t, 5.1, 5.4); } }
      return; } }

  // the picture while Gus holds Tin Pickle up at the start
  function holdUp(on) { if (on) { const h = new THREE.Vector3(); F.gus.RA.updateMatrixWorld(true); F.gus.RA.getWorldPosition(h); R.worldToLocal(h); tinAt(h.add(v3(0.35, -0.45, 0.25)), 0.4); F.gus.pose('hold'); } else { F.gus.pose('stand'); restPose(); } }

  // ---- the pictures of the films for the plates: a plain drawing of the picture, cut to the rig and what happens round it ----
  function snap(w = 284, h = 160) { try { renderer.setRenderTarget(null); renderer.render(s.scene, cam); const c = renderer.domElement, W = view.clientWidth, H = view.clientHeight, k = c.width / W;
      const ch = H * 0.82, cw = ch * w / h, cx = Math.max(0, Math.min(W - cw, W * 0.52 - cw / 2)), cy = H * 0.02; const o2 = document.createElement('canvas'); o2.width = w; o2.height = h; o2.getContext('2d').drawImage(c, cx * k, cy * k, cw * k, ch * k, 0, 0, w, h); return o2.toDataURL('image/jpeg', 0.82); } catch (e) { return ''; } }

  // ---- the cameras ----
  const toW = (p) => { const v = new THREE.Vector3(...p); R.localToWorld(v); return v.toArray(); };
  yard.root.updateMatrixWorld(true);
  const rigCam = () => ({ eye: toW(CAM.rig.eye), at: toW(CAM.rig.at), fov: CAM.rig.fov });
  const changeCam = () => { const r = invRoot ? invRoot.position : v3(-1, 0, 0.8); const c = CAM.change; return { eye: toW([r.x + c.eye[0], c.eye[1], r.z + c.eye[2]]), at: toW([r.x + c.at[0], c.at[1], r.z + c.at[2]]), fov: c.fov }; };
  Object.assign(s, rigCam());
  // Gus walks to the invention for the change view and back to the desk afterwards
  function gusTo(where, q) { const home = [PLACE.gus[0], PLACE.gus[1]], r = invRoot ? invRoot.position : v3(-1, 0, 0.8), by = [r.x + PLACE.gusChange[0], r.z + PLACE.gusChange[1]];
    const [a, b] = where === 'change' ? [home, by] : [by, home]; const k = ease(q); const x = lerp(a[0], b[0], k), z = lerp(a[1], b[1], k);
    F.gus.at(x, -0.34, z).face(q < 1 ? toward([a[0], a[1]], [b[0], b[1]]) : where === 'change' ? toward([x, z], camXZ) + PLACE.gusChange[2] : toward([x, z], camXZ) + PLACE.gus[2]); const st = q < 1 ? Math.sin(q * 30) : 0; F.gus.L.rotation.x = st * 0.4; F.gus.R.rotation.x = -st * 0.4; }

  // ---- the places of things in pixels of the picture ----
  const wp = (obj) => { const v = new THREE.Vector3(); obj.getWorldPosition(v); return v; };
  function centre(obj) { const bb = new THREE.Box3(); obj.updateMatrixWorld(true); obj.traverse((m) => { if (m.isMesh && m.visible && m.geometry && !(m.material && m.material.visible === false)) { m.geometry.computeBoundingBox(); bb.union(m.geometry.boundingBox.clone().applyMatrix4(m.matrixWorld)); } }); const c = new THREE.Vector3(); return bb.isEmpty() ? wp(obj) : bb.getCenter(c); }
  const partXY = (id) => (inv && inv.parts[id] ? toView(centre(inv.parts[id])) : null);
  // the places where a part can go, in pixels: the way up, the seat, and three places for extras round the seat
  function placeXY() { if (!inv) return {}; const out = {}; const W2 = (lp) => { const v = new THREE.Vector3(...lp); inv.carrier.localToWorld(v); return toView(v); };
    const w = inv.inv.wayUp; out.way = w ? partXY(w) : W2([0, 0.3, 0]); const sid = inv.inv.seat; out.seat = sid ? partXY(sid) : W2([0, inv.seatAt.y + 0.2, 0]);
    const ex = inv.inv.extras.filter((e) => PARTS[e] && !PARTS[e].noPlace); const spots = [[-0.95, 0.7, 0.4], [0.95, 0.7, 0.4], [0, 1.35, 0.4]].map((p) => W2([p[0], inv.seatAt.y + p[1] - 0.5, p[2]]));
    for (let i = 0; i < 3; i++) out[`x${i}`] = ex[i] ? partXY(ex[i]) : spots[i]; return out; }
  const anchors = { gusHead: () => { const v = wp(F.gus.head); v.y += 0.55; return v; }, nanHead: () => { const v = wp(F.nanDot.head); v.y += 0.5; return v; }, junoHead: () => { const v = wp(F.juno.head); v.y += 0.45; return v; },
    rig: () => { const v = new THREE.Vector3(0, 2.1, 0); R.localToWorld(v); return v; }, tin: () => centre(tin.root), invention: () => (invRoot ? centre(invRoot) : null) };
  const pxBox = (obj) => { const b = new THREE.Box3().setFromObject(obj); let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; for (const x of [b.min.x, b.max.x]) for (const y of [b.min.y, b.max.y]) for (const z of [b.min.z, b.max.z]) { const [px, py] = toView(new THREE.Vector3(x, y, z)); x0 = Math.min(x0, px); y0 = Math.min(y0, py); x1 = Math.max(x1, px); y1 = Math.max(y1, py); } return [Math.round(x0), Math.round(y0), Math.round(x1), Math.round(y1)]; };
  const rigBox = () => { const g = new THREE.Group(); const b = new THREE.Box3(); for (const c of RIG.children) if (c !== R && c.visible) b.expandByObject(c); let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; for (const x of [b.min.x, b.max.x]) for (const y of [b.min.y, b.max.y]) for (const z of [b.min.z, b.max.z]) { const [px, py] = toView(new THREE.Vector3(x, y, z)); x0 = Math.min(x0, px); y0 = Math.min(y0, py); x1 = Math.max(x1, px); y1 = Math.max(y1, py); } return [Math.round(x0), Math.round(y0), Math.round(x1), Math.round(y1)]; };
  // the lean of each watcher in the picture: degrees from the upright of the line from the point between his feet to the middle of his head (+ leans right)
  const lean = () => { const out = {}; for (const [k, who] of [['gus', F.gus], ['nan', F.nanDot], ['juno', F.juno], ['pickle', F.pickle]]) { const [, feet] = TILT[k]; const fw = feet.getWorldPosition(new THREE.Vector3());
      if (k !== 'pickle') fw.y = feet.parent.localToWorld(new THREE.Vector3(feet.position.x, -0.34, feet.position.z)).y; const hw = who.head.getWorldPosition(new THREE.Vector3()); hw.y += k === 'pickle' ? 0.05 : 0.25;
      const [fx, fy] = toView(fw), [hx, hy] = toView(hw); out[k] = Math.round(Math.atan2(hx - fx, fy - hy) * 1800 / Math.PI) / 10; } return out; };
  const measure = () => ({ lean: lean(), gus: pxBox(F.gus.root), nanDot: pxBox(F.nanDot.root), juno: pxBox(F.juno.root), pickle: pxBox(F.pickle.root), rig: rigBox(), invention: invRoot ? pxBox(invRoot) : null, tin: pxBox(tin.root) });
  // the invention is wheeled out through the dome's tall doors at the end
  function wheelOut(q) { if (!invRoot) return; const k = ease(q); invRoot.position.z = (invRoot.userData.z0 ?? (invRoot.userData.z0 = invRoot.position.z)) + k * 3.5; invRoot.position.x = (invRoot.userData.x0 ?? (invRoot.userData.x0 = invRoot.position.x)) + k * 5.5; invRoot.scale.setScalar(1 - k * 0.1); }

  // each part by itself as a small picture, for the plates of the spares wall
  function partPictures(ids) { const out = {}; const r = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true }); r.setSize(192, 192, false); r.setPixelRatio(1); r.outputColorSpace = THREE.SRGBColorSpace; r.setClearColor(0x000000, 0);
    const sc = new THREE.Scene(); sc.add(new THREE.HemisphereLight('#fff4e0', '#8a6a48', 2.2)); const sun = new THREE.DirectionalLight('#ffffff', 2.6); sun.position.set(2, 4, 5); sc.add(sun);
    const pc = new THREE.PerspectiveCamera(28, 1, 0.1, 100);
    for (const id of ids) { const holder = group(sc); const p = makePart(id, holder); const bb = new THREE.Box3().setFromObject(p), sz = new THREE.Vector3(), mid = new THREE.Vector3(); bb.getSize(sz); bb.getCenter(mid);
      holder.rotation.y = -0.45; holder.rotation.x = 0.12; p.position.sub(mid); const big = Math.max(sz.x, sz.y, sz.z * 0.8); const dist = big / (2 * Math.tan(14 * Math.PI / 180)) * 1.12; pc.position.set(0, big * 0.12, dist); pc.lookAt(0, 0, 0);
      r.render(sc, pc); out[id] = r.domElement.toDataURL('image/png'); sc.remove(holder); }
    r.dispose(); return out; }

  s.tick = (t, dt) => { upright(); yard.tick(t, dt); if (inv) inv.tick(t, dt); gus2.tick && gus2.tick(t, dt); };
  return { s, yard, F, R, tin, gus2, setInvention, get inv() { return inv; }, get invRoot() { return invRoot; }, pose, restPose, holdUp, snap, partPictures, crane, rigCam, changeCam, gusTo, gusHome, partXY, placeXY, anchors, measure, wheelOut, setEgg };
}
export function toView(v) { const r = view.getBoundingClientRect(); const [x, y] = project(v.x, v.y, v.z, r); return [x - r.left, y - r.top]; }
export { cam };
