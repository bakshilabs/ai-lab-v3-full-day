// The opening's second scene: the launch lawn at 16:00 on day one, a bright breezy afternoon (BRIEF.md, "Place, camera, time and light").
// buildLawn() is called once, when the convoy arrives, and never behind the title screen or the world map (DIRECTION.md section 6, item 7).
// The camera stands east of the Rocket Hall at a child's eye height, looking into its great door, where the real Kestrel stands plain white with two
// painters on a lift beside it (base QUESTIONS.md, question 1: the hall's great door is in its east wall). In front of the camera: the foam model on
// its air launcher, Tick with Booster on top, Captain Imani with Zara and Tomas behind her shoulder, and, at the far right under a cloth, the fan,
// the sandbag and the spring platform on three yellow plates. Nothing here writes a sentence; every word comes from level.js.
import { THREE, newScene, QS, cam, view } from '../../../level-kit/stage.js';
import { buildBase, groundAt } from '../../base/base.js';
import { mat, canvasTex, BANDS } from '../../base/mats.js';
import { patchTexture } from '../../base/rocket.js';
import { alive } from '../../base/alive.js';
import { sfx } from '../../base/base-sound.js';

// ?eye=x,z  ?fov=n  ?shift=k and the places below can be changed from the address while the picture is tuned (for checking only)
const TUNE = (n, d) => (QS.has(n) ? QS.get(n).split(',').map(Number) : d);
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), lerp = (a, b, k) => a + (b - a) * k, ease = (k) => k * k * (3 - 2 * k);
export const ROCKET = [-22.5, -3];

export function buildLawn() {
  const s = newScene(40);
  const B = buildBase(s, { hour: 16, colour: null, patch: null, flags: 1 });
  B.setRocket('hall'); B.setColour(null); B.setPatch(null); B.setFlags(1, null); B.rocket.setBadges(0); B.addPainters();
  // ---- the camera: east of the hall's great door, at a child's eye height, looking west into the door. It never moves after the arrival
  const [ex, ez] = TUNE('eye', [33, 8.5]), eyeY = groundAt(ex, ez) + 1.25, [fov] = TUNE('fov', [74]), [shift] = TUNE('shift', [0.22]);
  const CAM = { eye: [ex, eyeY, ez], at: [ROCKET[0], eyeY, ROCKET[1]], fov, shift };
  Object.assign(s, { eye: CAM.eye.slice(), at: CAM.at.slice(), fov: CAM.fov, still: true, camera: B.camera(CAM), bloom: 0.35 });
  B.focus([(ex + ROCKET[0]) / 2, (ez + ROCKET[1]) / 2], 48);
  const f = new THREE.Vector3(CAM.at[0] - ex, 0, CAM.at[2] - ez).normalize(), r = new THREE.Vector3(-f.z, 0, f.x);
  // a place on the ground d units ahead of the camera and deg degrees to the right of the middle of the picture
  const spot = (d, deg) => { const k = d * Math.tan(deg * Math.PI / 180); return [ex + f.x * d + r.x * k, ez + f.z * d + r.z * k]; };
  const toCam = (p) => Math.atan2(ex - p[0], ez - p[1]);
  const gy = (p) => groundAt(p[0], p[1]);
  // things that stand between the camera and the door (a lamp post, a lightning mast and a floodlight of the pad) are left out of this one picture
  const CLEAR = TUNE('clear', [-4, 3.6, -15, 3.6, 25, 7, -1, 7, 26, 6, -2, 6]);
  for (let i = 0; i < CLEAR.length; i += 2) { const cx0 = CLEAR[i], cz0 = CLEAR[i + 1]; B.g.traverse((o) => { if (!o.isMesh || o === B.rocket.root) return; const p = new THREE.Vector3(); o.getWorldPosition(p); if (Math.hypot(p.x - cx0, p.z - cz0) < 1.6 && !isUnder(o, B.rocket.root)) o.visible = false; }); }
  // ---- the foam model on its launcher: a little left of the middle, the plunger towards the camera on its right, the mat three steps beyond
  const [fd, fdeg, fk] = TUNE('foam', [5.7, -24, 1.6]); const FP = spot(fd, fdeg);
  B.addFoam(FP[0], FP[1], Math.atan2(-f.x, -f.z)); const foam = B.foam; foam.root.position.y = gy(FP) + 0.02; foam.root.scale.setScalar(fk); foam.setColour(null); foam.setPatch(null);
  const plungerTopMat = mat('#d8dce2', { rough: 0.5 }).clone(); foam.plungerTop.material = plungerTopMat;
  // a yellow ring round the plunger's foot shows that it can be pressed (the top itself turns yellow); both go grey when it cannot
  const pRing = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.06, 10, 32), new THREE.MeshLambertMaterial({ color: '#ffdf3d' })); pRing.rotation.x = Math.PI / 2; pRing.position.y = 0.05; foam.plunger.add(pRing);
  const plungerOn = (on) => { plungerTopMat.color.set(on ? '#ffdf3d' : '#d8dce2'); pRing.visible = !!on; };
  plungerOn(false);
  // the thrift: clumps of small pink flowers two steps to the right of the mat, where the gust lands the model
  const thrift = new THREE.Group(); foam.root.add(thrift); thrift.position.set(1.7, 0, -2.3);
  for (let i = 0; i < 9; i++) { const a = i * 2.4, rr = 0.12 + (i % 3) * 0.13, c = new THREE.Group(); c.position.set(Math.cos(a) * rr, 0, Math.sin(a) * rr); thrift.add(c);
    const tuft = new THREE.Mesh(new THREE.SphereGeometry(0.12, 8, 6), mat('#5d8a3e')); tuft.scale.y = 0.6; tuft.position.y = 0.05; c.add(tuft);
    for (let j = 0; j < 3; j++) { const fl = new THREE.Mesh(new THREE.SphereGeometry(0.045, 8, 6), mat(j % 2 ? '#f29ac0' : '#e872a8')); fl.position.set((j - 1) * 0.06, 0.16 + (j % 2) * 0.04, (j % 2 - 0.5) * 0.06); c.add(fl); } }
  // a short pale trail behind the model in flight: a few soft white dots that fade
  const trail = []; for (let i = 0; i < 14; i++) { const m = new THREE.Mesh(new THREE.SphereGeometry(0.06, 8, 6), new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0, depthWrite: false })); s.g.add(m); trail.push(m); }
  // ---- the people and Tick (proud test, round 1, items O1 and O3: Imani, Zara and Tomas side by side, a shoulder's width apart, each whole; the
  // launcher nearer and larger, so that the model is about 100 pixels tall on it and its flop can be seen)
  const [td, tdeg] = TUNE('tick', [3.3, -47]), TP = spot(td, tdeg);
  const tick = B.tick_; tick.root.visible = true; tick.root.position.set(TP[0], gy(TP), TP[1]); tick.root.rotation.y = toCam(TP) - 0.25; tick.follow(CAM.eye); tick.setClock('16:00');
  // Booster lies on top of Tick
  const cat = B.cat; cat.root.visible = true; tick.head.add(cat.root); cat.root.position.set(0.05, 0.95, -0.05); cat.root.rotation.y = 0.9; cat.root.scale.setScalar(1.0);
  const place = (p, at, turn = 0) => { p.at(at[0], gy(at), at[1]); p.face(toCam(at) + turn); p.look(CAM.eye); return p; };
  const [id, ideg] = TUNE('imani', [3.9, 8]), [zd, zdeg] = TUNE('zara', [3.9, 23.5]), [md, mdeg] = TUNE('tomas', [3.9, 38]);
  const IP = spot(id, ideg), ZP = spot(zd, zdeg), MP = spot(md, mdeg);
  const imani = place(B.person('imani'), IP, -0.35), zara = place(B.person('zara'), ZP, -0.15), tomas = place(B.person('tomas'), MP, -0.5);
  // the unusual things at the far right, on three yellow plates, under one cloth until step 9
  const [ud, u0, u1, u2] = TUNE('things', [4.3, 47, 52.5, 58]); const UP = { gust: spot(ud, u0), load: spot(ud + 0.2, u1), shake: spot(ud + 0.4, u2) };
  const plateMat = () => new THREE.MeshLambertMaterial({ color: '#ffdf3d' });
  const greyMat = mat('#c9c4b4', { rough: 0.8 });
  const things = {}; for (const [k, p] of Object.entries(UP)) { const g = new THREE.Group(); g.position.set(p[0], gy(p), p[1]); g.rotation.y = toCam(p); s.g.add(g); const pl = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.48, 0.07, 32), plateMat()); pl.position.y = 0.035; pl.receiveShadow = true; g.add(pl); pl.visible = false; things[k] = { g, plate: pl, at: p, y0: gy(p) }; }
  // the fan: a large round fan on a stand, its blades turning when it is on
  { const g = things.gust.g, st = mat('#5a606c', { metal: 0.5, rough: 0.4 }); const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.05, 0.7, 10), st); pole.position.y = 0.42; g.add(pole);
    const foot = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.28, 0.05, 16), st); foot.position.y = 0.1; g.add(foot);
    const head = new THREE.Group(); head.position.y = 0.9; head.rotation.y = 0; g.add(head); const ring = new THREE.Mesh(new THREE.TorusGeometry(0.34, 0.03, 8, 32), mat('#e8ecef', { metal: 0.3 })); head.add(ring);
    const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.12, 12), mat('#3a7fd0')); hub.rotation.x = Math.PI / 2; head.add(hub);
    const blades = new THREE.Group(); head.add(blades); for (let i = 0; i < 3; i++) { const b = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.3, 0.02), mat('#4ea4e6')); b.position.y = 0.16; const q = new THREE.Group(); q.rotation.z = i * 2.094; q.add(b); blades.add(q); }
    for (let i = 0; i < 6; i++) { const w = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.012, 0.012), mat('#c8ccd4')); w.rotation.z = i * Math.PI / 6; w.position.z = 0.05; head.add(w); }
    things.gust.head = head; things.gust.blades = blades; things.gust.spin = 0; }
  // the sandbag: a small canvas bag with a clip
  { const g = things.load.g; const bag = new THREE.Mesh(new THREE.SphereGeometry(0.22, 14, 10), mat('#c8a46a', { rough: 0.9 })); bag.scale.set(1.15, 0.7, 0.9); bag.position.y = 0.22; g.add(bag);
    const tie = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.08, 0.12, 10), mat('#a07c46')); tie.position.y = 0.4; g.add(tie);
    const clip = new THREE.Mesh(new THREE.TorusGeometry(0.06, 0.015, 6, 14), mat('#9aa2ae', { metal: 0.7 })); clip.position.y = 0.5; g.add(clip); things.load.bag = bag;
    const carry = new THREE.Group(); carry.add(bag.clone(), tie.clone(), clip.clone()); carry.children.forEach((c) => { c.position.y -= 0.55; }); carry.scale.setScalar(0.55); carry.visible = false; foam.model.add(carry); carry.position.set(0, 0.05, 0.12); things.load.carry = carry; }
  // the spring platform: a board on four fat springs
  { const g = things.shake.g; const top = new THREE.Group(); top.position.y = 0.36; g.add(top); const board = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.06, 0.8), mat('#b88a58', { rough: 0.8 })); top.add(board);
    for (const [x, z] of [[-0.28, -0.28], [0.28, -0.28], [-0.28, 0.28], [0.28, 0.28]]) { const pts = []; for (let i = 0; i <= 60; i++) { const a = i / 60 * Math.PI * 10; pts.push(new THREE.Vector3(x + Math.cos(a) * 0.07, 0.04 + i / 60 * 0.28, z + Math.sin(a) * 0.07)); } const sp = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 120, 0.014, 6), mat('#c8ccd4', { metal: 0.7, rough: 0.3 })); g.add(sp); }
    things.shake.top = top; }
  // the platform under the launcher in the shaking start: a second, the same, which appears under the launcher when Tomas lifts it on
  const under = new THREE.Group(); foam.root.add(under); under.visible = false; { const board = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.06, 1.0), mat('#b88a58', { rough: 0.8 })); board.position.y = 0.3; under.add(board);
    for (const [x, z] of [[-0.36, -0.36], [0.36, -0.36], [-0.36, 0.36], [0.36, 0.36]]) { const pts = []; for (let i = 0; i <= 60; i++) { const a = i / 60 * Math.PI * 10; pts.push(new THREE.Vector3(x + Math.cos(a) * 0.07, i / 60 * 0.28, z + Math.sin(a) * 0.07)); } under.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 120, 0.014, 6), mat('#c8ccd4', { metal: 0.7, rough: 0.3 }))); } }
  // the cloth over the three things
  const cloth = new THREE.Group(); s.g.add(cloth); { const mid = spot(ud + 0.2, (u0 + u2) / 2), w = Math.hypot(UP.gust[0] - UP.shake[0], UP.gust[1] - UP.shake[1]) + 1.3; cloth.position.set(mid[0], gy(mid), mid[1]); cloth.rotation.y = Math.atan2(UP.shake[0] - UP.gust[0], UP.shake[1] - UP.gust[1]) + Math.PI / 2;
    const geo = new THREE.BoxGeometry(w, 1.05, 1.05, 8, 4, 4); const p = geo.attributes.position; for (let i = 0; i < p.count; i++) { const y = p.getY(i), x = p.getX(i); p.setY(i, y + 0.52 - (y > 0 ? 0.25 * Math.abs(Math.sin(x * 2.2)) : 0)); } geo.computeVertexNormals();
    const cm = new THREE.Mesh(geo, mat('#e9e2cf', { rough: 0.95 })); cm.castShadow = true; cloth.add(cm); }
  for (const t of Object.values(things)) t.g.visible = false;
  // ---- the patch on the first flag, and the lawn clock moved where it can be read from here (it shows nothing until step 12)
  const flagPatch = new THREE.Group(); B.flags[0].cloth.add(flagPatch); const fpm = new THREE.MeshLambertMaterial({ transparent: true, side: THREE.DoubleSide }); { const c = new THREE.Mesh(new THREE.CircleGeometry(0.5, 24), fpm); c.position.set(1.4, 0, 0.03); flagPatch.add(c); } flagPatch.visible = false;
  const [cd, cdeg, cy] = TUNE('clock', [17, -25, 0]); const CP = spot(cd, cdeg); B.lawnClockGroup.position.set(CP[0], gy(CP) + cy, CP[1]); B.lawnClockGroup.rotation.y = toCam(CP); B.lawnClockGroup.visible = false;
  // the gulls on the flagpoles stay; one walks on the grass near the thrift, and hops out of the way of the gust
  const gull = B.gulls.list[2]; { const gp = new THREE.Vector3(1.9, 0, -1.4); foam.root.localToWorld(gp); gull.g.position.set(gp.x, gy([gp.x, gp.z]), gp.z); gull.g.rotation.y = 0.6; gull.home = gull.g.position.toArray(); }

  // ---- colour, patch and the painters
  const colourNow = new THREE.Color('#f4f5f6'); let paintFrom = null, paintTo = null, paintT = 1, paintName = null;
  function paint(name, sec = 2) { paintFrom = colourNow.clone(); paintTo = new THREE.Color(BANDS[name]); paintT = 0; paintSec = sec; paintName = name; }
  let paintSec = 2;
  function setPatch(name) { B.setPatch(name); foam.setPatch(name); fpm.map = patchTexture(name); fpm.needsUpdate = true; flagPatch.visible = !!name; }
  function setColourNow(name) { colourNow.set(name ? BANDS[name] : '#f4f5f6'); B.setColour(name); foam.setColour(name); paintT = 1; paintName = name; }

  // ---- the flight of the foam model. One flight at a time, worked out from the time since the press, so that a repeat at twice the speed is the
  // same flight. Each ends with the model lying where the brief says, and the trail fading behind it.
  const M0 = foam.model.position.clone(); const FL = { kind: null, t: 0, dur: 0, rate: 1, done: null, lie: null };
  const LAND = { calm: [0, 0.05, -2.2], gust: [1.7, 0.06, -2.35], load: [-0.62, 0.06, 0.42], shake: [-2.9, 0.08, 0.9] };
  // each path gives the model's place and its turn (x and z) at share q of its flight
  const PATHS = {
    calm: (q) => { const H = 4.2; if (q < 0.5) { const k = q / 0.5, e = 1 - (1 - k) * (1 - k); return { p: [0, 0.2 + H * e, 0], rx: 0, rz: 0 }; } const k = (q - 0.5) / 0.5, e = k * k; return { p: [0, 0.2 + H - (H - 0.06) * e, -2.2 * ease(k)], rx: -1.4 * ease(clamp(k * 1.6)), rz: 0 }; },
    gust: (q) => { const k = q, up = Math.sin(Math.min(1, k / 0.55) * Math.PI / 2) * 3.0 * (1 - clamp((k - 0.55) / 0.45) ** 2) + 0.2 * (1 - k); const side = 1.7 * Math.pow(k, 1.6) * 1.0; return { p: [side, Math.max(0.06, up + 0.06 * k), -2.35 * ease(k)], rx: -0.8 * k, rz: -1.5 * ease(k) }; },
    load: (q) => { if (q < 0.35) { const k = q / 0.35, e = 1 - (1 - k) * (1 - k); return { p: [0, 0.2 + 1.05 * e, 0], rx: 0, rz: 0 }; } if (q < 0.6) { const k = (q - 0.35) / 0.25; return { p: [-0.05 * k, 1.25 + Math.sin(k * Math.PI) * 0.05, 0.02 * k], rx: 0, rz: 0.15 * k }; } const k = (q - 0.6) / 0.4, e = k * k; return { p: [-0.05 - 0.57 * ease(k), 1.25 - (1.25 - 0.06) * e, 0.02 + 0.4 * ease(k)], rx: 0.4 * k, rz: 0.15 + 1.4 * ease(k) }; },
    shake: (q) => { const k = q, up = 2.6 * Math.sin(k * Math.PI) * (1 - 0.15 * k); return { p: [-2.9 * ease(k), Math.max(0.08, 0.5 * (1 - k) + up + 0.08 * k), 0.9 * ease(k)], rx: 0, rz: 0.35 + 4 * Math.PI * ease(k) + (k > 0.85 ? (k - 0.85) / 0.15 * (Math.PI * 0.5 - 0.35) : 0) * 0 }; },
  };
  const DUR = { calm: 3.0, gust: 2.6, load: 2.6, shake: 2.8 };
  function launch(kind, rate = 1) { return new Promise((res) => { FL.kind = kind; FL.t = 0; FL.dur = DUR[kind]; FL.rate = rate; FL.done = res; FL.trail = []; sfx('pomp'); if (kind === 'calm') setTimeout(() => sfx('rise'), 80 / rate); else setTimeout(() => sfx('slide'), 200 / rate); }); }
  function resetModel() { foam.model.position.copy(M0); foam.model.rotation.set(0, 0, 0); for (const m of trail) m.material.opacity = 0; FL.lie = null; }
  const wp = new THREE.Vector3();
  function flightTick(dt) {
    if (!FL.kind) return; FL.t += dt * FL.rate; const q = clamp(FL.t / FL.dur), P = PATHS[FL.kind](q);
    // the shaking start lifts the launcher onto the spring platform: the model leaves the tube from the top of the platform
    const lift = FL.kind === 'shake' && under.visible ? 0.34 : 0;
    foam.model.position.set(P.p[0], P.p[1] + lift * (1 - q), P.p[2]); foam.model.rotation.set(P.rx, 0, P.rz);
    if (FL.kind === 'shake' && q > 0.93) { foam.model.rotation.z = Math.PI * 4 + Math.PI * 0.55; foam.model.position.y = 0.32; }   // lands nose first, its tail up
    foam.model.getWorldPosition(wp); FL.trail.unshift(wp.clone()); if (FL.trail.length > 40) FL.trail.pop();
    trail.forEach((m, i) => { const p = FL.trail[2 + i * 2]; if (!p || q >= 1) { m.material.opacity *= 0.9; return; } m.position.copy(p); m.material.opacity = 0.55 * (1 - i / trail.length); m.scale.setScalar(1.3 - i / trail.length * 0.6); });
    if (q >= 1) { const k = FL.kind, done = FL.done; FL.kind = null; FL.lie = k; sfx(k === 'calm' ? 'thunk' : 'flumpf'); setTimeout(() => { for (const m of trail) m.material.opacity = 0; }, 900); if (done) done(k); } }

  // ---- what Tomas does with each unusual thing, in about one second
  let fanOn = 0;
  function setUp(kind, on) { under.visible = kind === 'shake' && on; things.load.carry.visible = kind === 'load' && on; foam.launcher.position.y = kind === 'shake' && on ? 0.34 : 0; if (kind === 'gust') fanOn = on ? 1 : 0; }
  function showThings(on) { for (const t of Object.values(things)) t.g.visible = on; }
  function plateOn(kind, on) { things[kind].plate.visible = true; things[kind].plate.material = on ? plateMat() : greyMat; }
  // the lift and the painters roll the colour on: the lift goes up and down the rocket while the colour spreads
  const LIFT_H = 16;
  let T = 0, painterT = 0;
  const A = alive(B, { camera: cam, canvas: document.getElementById('c'), busy: () => !!FL.kind });
  A.add(foam.model.children[0], () => { foam.model.rotation.z = 0.15; setTimeout(() => { if (!FL.kind) foam.model.rotation.z = 0; }, 260); return 'pop'; }, foam.model);
  for (const [k, t] of Object.entries(things)) A.add(t.g.children[1] || t.g.children[0], () => { t.g.rotation.y += 0.25; setTimeout(() => { t.g.rotation.y -= 0.25; }, 300); return k === 'gust' ? 'gust' : 'thunk'; }, t.g);
  s.tick = (t, dt) => {
    T += dt; B.tick(T, dt); A.tick(dt); flightTick(dt);
    // the colour, rolled on in two seconds while the lift rides up the rocket
    if (paintT < 1) { paintT = Math.min(1, paintT + dt / paintSec); colourNow.copy(paintFrom).lerp(paintTo, ease(paintT)); const hex = '#' + colourNow.getHexString(); B.rocket.setColour(hex); foam.setColour(hex); B.flags[0].cm.color.copy(colourNow);
      painterT += dt; if (paintT >= 1) { B.setColour(paintName); foam.setColour(paintName); } }
    if (B.painterLift) { const goal = paintT < 1 ? LIFT_H + Math.sin(paintT * Math.PI) * 14 : LIFT_H; B.painterLift.h = (B.painterLift.h ?? LIFT_H) + (goal - (B.painterLift.h ?? LIFT_H)) * Math.min(1, dt * 3); B.painterLift.setHeight(B.painterLift.h);
      const pa = B.people.painterA, pb = B.people.painterB; if (paintT < 1) { pa.RA.rotation.x = -1.6 + Math.sin(T * 9) * 0.6; pb.RA.rotation.x = -2.0 + Math.sin(T * 9 + 1.4) * 0.6; } }
    if (fanOn > 0) { things.gust.blades.rotation.z += dt * 26 * fanOn; }
    if (things.shake.top) { things.shake.top.position.y = 0.36 + (under.visible ? 0 : Math.sin(T * 2.5) * 0.004); }
    if (under.visible && FL.kind !== 'shake') { foam.launcher.rotation.z = Math.sin(T * 13) * 0.02; } else foam.launcher.rotation.z = 0;
    for (const f2 of tickers) f2(T, dt);
  };
  const tickers = [];
  return { s, B, CAM, foam, tick, cat, imani, zara, tomas, things, cloth, gull, thrift, spot, LAND, plungerOn, paint, setPatch, setColourNow, launch, resetModel, setUp, showThings, plateOn, tickers,
    get flying() { return !!FL.kind; }, get lie() { return FL.lie; }, A };
}
function isUnder(o, root) { for (let q = o; q; q = q.parent) if (q === root) return true; return false; }
