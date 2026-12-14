// The Invention Yard, built once and shared by every level (DIRECTION.md sections 4 and 14). It builds the place, its people, Popper and the light
// of the hour, and gives positions. It makes no camera, no activity and no interface. README.md says how a level uses it. In short:
//   const s = newScene(40);                                  the kit's scene (newScene from level-kit/stage.js)
//   const yard = buildYard(s, { hour: 9.5, paint: 'coral', stamp: 'paw' });
//   Object.assign(s, CAMERAS.brief);                         the level's own camera
//   s.tick = (t, dt) => yard.tick(t, dt);                    the yard must be ticked every picture
//
// options: hour (9 to 20.5), paint and stamp (the child's mark; paint null leaves the shed door grey), open (a list of walls the camera looks
// through: 'shed' takes away the south wall of the child's shed, which still casts its shadow), lever ('press' gives Popper's lever its yellow
// handle), people (false for none), rain (0 to 1), rainbow (0 to 1), clock (words for the tower's clock; the hour by default)
import { THREE } from '../../level-kit/stage.js';
import * as stage from '../../level-kit/stage.js';
import { M, G, COL, T, TM, box, cyl, ball, tbox, group, painted, FONT, setChild, CHILD, childMat, PRESS_YELLOW } from './mats.js';
import { TOWER, COURT, BRIEF_BOARD, ROUND, FOUNTAIN, STAGE, LANE, GATE, TENT, SHEDS, DOME, WALL_OF_FLOPS, PARTS_YARD, HORIZON, PLOT, SQ, toWorld, rect, CAMERAS } from './layout.js';
import { lookAt, clockText } from './look.js';
import { person, FOLK, pickle, tinPickle, mango, popper } from './folk.js';
import { setMark, badge, rope, drawStamp } from './parts.js';
export { CAMERAS, TOWER, COURT, BRIEF_BOARD, ROUND, FOUNTAIN, STAGE, LANE, GATE, TENT, SHEDS, DOME, WALL_OF_FLOPS, PARTS_YARD };

const ghost = (m) => { m.material = m.material.clone(); m.material.colorWrite = false; m.material.depthWrite = false; m.castShadow = true; m.receiveShadow = false; return m; };
const plain = (hex) => M(hex);

export function buildYard(s, o = {}) {
  const hour = o.hour ?? 9, L = lookAt(hour), root = group(s.g); root.name = 'yard';
  const open = new Set(o.open || []), lamps = [], windows = [], toys = [], spinners = [], bubbles = [], flags = [], lanternBulbs = [];
  const PAINT = { teal: COL.paints.teal, coral: COL.paints.coral, navy: COL.paints.navy, plum: COL.paints.plum, green: COL.paints.green };
  setChild(o.paint ? PAINT[o.paint] || o.paint : '#8c939c'); setMark(o.stamp || 'cog', CHILD.hex);

  // ---- light and sky ------------------------------------------------------------------------------------------------------------------
  const sunDir = new THREE.Vector3(...L.sun).normalize(); s.sun.position.copy(sunDir.clone().multiplyScalar(80)); s.sun.target.position.set(0, 0, 0); s.sun.color.set(L.sunColour); s.sun.intensity = L.sunPower;
  Object.assign(s.sun.shadow.camera, { left: -40, right: 40, top: 40, bottom: -40, near: 1, far: 200 }); s.sun.shadow.camera.updateProjectionMatrix(); s.sun.shadow.bias = -0.0004; s.sun.shadow.normalBias = 0.03; s.sun.shadow.radius = 3;
  s.hemi.color.set(L.skyLight); s.hemi.groundColor.set(L.groundLight); s.hemi.intensity = L.lightPower;
  const air = stage.drawSky(0, 0, [L.sky, L.sky, L.sky]); s.scene.fog = new THREE.FogExp2(air, L.haze);
  s.bloom = 0.55 + L.night * 0.35; s.ao = 0.85;
  // the sky dome behind everything: the kit's sky picture, with stars at night
  if (L.night > 0.5) { const sp = []; for (let i = 0; i < 700; i++) { const a = Math.random() * Math.PI * 2, e = 0.12 + Math.random() * 1.3; sp.push(Math.cos(a) * Math.cos(e) * 300, Math.sin(e) * 300, Math.sin(a) * Math.cos(e) * 300); }
    const st = new THREE.Points(new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(sp, 3)), new THREE.PointsMaterial({ color: '#e8eeff', size: 1.4, sizeAttenuation: false, fog: false, transparent: true, opacity: 0.9 })); s.scene.add(st); }

  // ---- the ground: paving everywhere in the yard, grass and fields beyond, a road east to the road to Rocket Base ----------------------------
  const far = new THREE.Mesh(new THREE.PlaneGeometry(900, 900), TM(T.grass(), 160, 160)); far.rotation.x = -Math.PI / 2; far.position.y = -0.05; far.receiveShadow = true; root.add(far);
  tbox(root, PLOT.x, -0.3, PLOT.z, PLOT.w + 1, 0.32, PLOT.d + 1, T.paving(), 3, 3);
  tbox(root, ROUND.x, 0, ROUND.z, 10.4, 0.04, 10.4, T.paving('#d9cdb6'), 2.2, 2.2);
  tbox(root, (LANE.x1 + PLOT.x2) / 2, 0, LANE.z, PLOT.x2 - LANE.x1, 0.03, LANE.w, T.paving('#c2b49c'), 2.5, 2.5);
  tbox(root, PARTS_YARD.x, 0, PARTS_YARD.z, PARTS_YARD.w - 0.6, 0.05, PARTS_YARD.d - 0.6, T.gravel(), 3, 3);
  // the road from the gate east to the road that goes north to Rocket Base
  tbox(root, PLOT.x2 + 22, -0.02, LANE.z, 44, 0.04, 5.5, T.gravel(), 4, 4, { color: '#c9b9a0' }); tbox(root, PLOT.x2 + 46, -0.02, -40, 6, 0.04, 140, T.gravel(), 4, 4, { color: '#c9b9a0' });
  // the clipped hedge round the edges, with gaps for the gate
  const hedge = (x, z, w, d) => tbox(root, x, 0, z, w, 1.3, d, T.leaves(), 1.5, 1.5);
  hedge(PLOT.x, PLOT.z1 + 0.4, PLOT.w, 0.8); hedge(PLOT.x, PLOT.z2 - 0.4, PLOT.w, 0.8); hedge(PLOT.x1 + 0.4, PLOT.z, 0.8, PLOT.d);
  hedge(PLOT.x2 - 0.4, (PLOT.z1 + LANE.z - 3) / 2, 0.8, LANE.z - 3 - PLOT.z1); hedge(PLOT.x2 - 0.4, (PLOT.z2 + LANE.z + 3) / 2, 0.8, PLOT.z2 - LANE.z - 3);

  // ---- the tower ------------------------------------------------------------------------------------------------------------------------
  const TW = group(root, 0, 0, 0); TW.name = 'tower'; const brick = T.brick(); const TO = TOWER;
  tbox(TW, TO.x, 0, TO.z, TO.w, TO.top, TO.d, brick, 2, 1, { phong: 6 });
  // stone bands at each floor and a cornice
  for (const y of [4, 8, 11.7]) box(TW, TO.x, y - 0.12, TO.z, TO.w + 0.24, y === 11.7 ? 0.42 : 0.24, TO.d + 0.24, M('#e3d3b6'));
  // windows on the east, west and north faces and on the stairs half of the south face, lit at night
  const winMat = () => { const m = new THREE.MeshPhongMaterial({ color: '#2a3446', shininess: 90, specular: new THREE.Color('#a8c8e8').multiplyScalar(0.5), emissive: new THREE.Color('#ffc27a').multiplyScalar(L.lamps * 0.9) }); windows.push(m); return m; };
  const window_ = (g, x, y, z, ry, w = 0.9, h = 1.4) => { const f = group(g, x, y, z, ry); box(f, 0, -0.12, 0.02, w + 0.3, 0.14, 0.18, M('#e9dcc2')); box(f, 0, 0, 0.0, w + 0.16, h + 0.16, 0.06, M('#efe6d4')); box(f, 0, 0.08, 0.02, w, h - 0.16, 0.06, winMat()); box(f, 0, h / 2, 0.06, 0.06, h - 0.16, 0.02, M('#efe6d4')); return f; };
  for (const y of [1.2, 5.2, 9.2]) { window_(TW, TO.x1 - 0.02, y, TO.z - 1.2, -Math.PI / 2); window_(TW, TO.x1 - 0.02, y, TO.z + 1.2, -Math.PI / 2); window_(TW, TO.x2 + 0.02, y, TO.z - 1.2, Math.PI / 2); window_(TW, TO.x2 + 0.02, y, TO.z + 1.2, Math.PI / 2); window_(TW, TO.x, y, TO.z - TO.d / 2 - 0.02, Math.PI); }
  window_(TW, TO.x + 2.2, 9.0, TO.face + 0.02, 0, 0.8, 1.3);
  // the ground floor store has a wide wooden door on the east face
  box(TW, TO.x2 + 0.02, 0, TO.z, 0.1, 2.6, 2.0, TM(T.planks('#5d7c78'), 1, 1));
  // Mr Bao's green door on the first landing, with a pot of herbs; Nan Dot's loft door on the top landing
  const door = (x, y, hex, ry = 0) => { const d = group(TW, x, y, TO.face + 0.02, ry); box(d, 0, 0, 0, 1.1, 2.35, 0.08, M('#e3d3b6')); box(d, 0, 0, 0.05, 0.9, 2.2, 0.08, M(hex, { shine: 25 })); for (const yy of [0.5, 1.4]) box(d, 0, yy, 0.1, 0.62, 0.6, 0.02, M(new THREE.Color(hex).multiplyScalar(0.85).getStyle())); ball(d, 0.32, 1.1, 0.12, 0.05, M(COL.copper, { shine: 90 })); return d; };
  const baoDoor = door(TO.doors.bao.x, TO.doors.bao.y, '#3d8a4a'); const pot = group(TW, TO.doors.bao.x + 0.9, 4.0, TO.face + 0.5); cyl(pot, 0, 0, 0, 0.22, 0.16, 0.34, M('#b8643a')); ball(pot, 0, 0.45, 0, 0.26, M('#4f9a48'), { seg: 8, seg2: 6 });
  // the loft room on the roof, with its window (Pickle's face appears there) and its door; the beam and the forgotten pulley above the strip
  const LF = TO.loft; tbox(TW, (LF.x1 + LF.x2) / 2, TO.top, TO.z, LF.x2 - LF.x1, LF.h, TO.d - 0.6, brick, 2, 1, { phong: 6 }); box(TW, (LF.x1 + LF.x2) / 2, TO.top + LF.h, TO.z, LF.x2 - LF.x1 + 0.3, 0.2, TO.d - 0.3, M('#7a4a34'));
  const loftDoor = door(TO.doors.loft.x, TO.top, '#7a3f6e'); loftDoor.position.z = TO.face - 0.28;
  const loftWin = window_(TW, LF.x1 + 2.0, TO.top + 0.9, TO.face - 0.28, 0, 0.9, 1.2);
  const beam = group(TW, TO.beam.x, TO.beam.y, TO.face); box(beam, 0, 0, TO.beam.out / 2 - 0.3, 0.34, 0.34, TO.beam.out + 0.6, TM(T.planks('#6e4a2e'), 0.3, 1)); const pul = group(beam, 0, -0.32, TO.beam.out - 0.25);
  const pw = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.06, 8, 20), M('#8e4a26', { shine: 30 })); pw.rotation.y = Math.PI / 2; pul.add(pw); box(pul, 0, 0.1, 0, 0.08, 0.34, 0.08, M('#4a3a30'));
  // the iron tank on legs, with the digital clock on its south side
  const TK = TO.tank, tank = group(TW, TO.x - 0.2, TK.y, TO.z); for (const [x, z] of [[-1.6, -1.6], [1.6, -1.6], [-1.6, 1.6], [1.6, 1.6]]) box(tank, x, -(TK.y - TO.top - LF.h - 0.2), z, 0.22, TK.y - TO.top - LF.h - 0.2, 0.22, M('#3a3f4a'));
  cyl(tank, 0, 0, 0, TK.r, TK.r, TK.h, new THREE.MeshPhongMaterial({ map: T.iron(), shininess: 30 }), { seg: 28 }); const lid = new THREE.Mesh(new THREE.ConeGeometry(TK.r + 0.2, 1.0, 28), M('#5a3a2a', { shine: 20 })); lid.position.y = TK.h + 0.5; lid.castShadow = true; tank.add(lid);
  for (const y of [0.3, 1.5, 2.7]) { const r = new THREE.Mesh(new THREE.TorusGeometry(TK.r + 0.02, 0.05, 6, 32), M('#2e333c')); r.rotation.x = Math.PI / 2; r.position.y = y; tank.add(r); }
  const clockBox = group(tank, 0, 0.5, TK.r - 0.05); box(clockBox, 0, 0, 0, 2.2, 1.0, 0.3, M('#1b2230', { shine: 40 }));
  const clockText_ = o.clock || clockText(hour); const clock = painted(clockBox, 1.95, 0.8, (x, w, h) => drawClock(x, w, h, clockText_), { glow: 1.25, res: 160 }); clock.position.set(0, 0.5, 0.16);
  // the pigeon that hops along the tank
  const pigeon = group(tank, 0.8, TK.h + 0.05, TK.r - 0.4); box(pigeon, 0, 0.08, 0, 0.14, 0.14, 0.26, M('#8a93a0')); box(pigeon, 0, 0.2, 0.12, 0.1, 0.1, 0.1, M('#5a6878')); toys.push({ obj: pigeon, kind: 'pigeon' });
  // ---- the iron stairs: walkways at 4, 8 and 12 along the stairs half of the face, and three flights on the outer side that zigzag up ----------
  const ST = TO.stairs, iron = M('#353b46', { shine: 50, specK: 0.3 }), rail = M('#2a2f38'), zIn = TO.face + 0.6, zOut = TO.face + 1.2 + ST.width / 2;
  for (const y of [4, 8, 12]) { const wx = (ST.x1 + ST.x2) / 2, ww = ST.x2 - ST.x1; box(TW, wx, y - 0.08, TO.face + 0.62, ww, 0.08, 1.24, iron); for (let i = 0; i <= 12; i++) box(TW, ST.x1 + i * ww / 12, y - 0.04, TO.face + 1.22, 0.035, 1.0, 0.035, rail);
    box(TW, wx, y + 0.94, TO.face + 1.22, ww, 0.05, 0.05, rail); for (const x of [ST.x1 + 0.2, ST.x2 - 0.2]) { const br = box(TW, x, y - 1.0, TO.face + 0.62, 0.08, 1.0, 0.08, rail); br.rotation.x = -0.9; } }
  const flights = []; [[0, ST.x1, ST.x2], [4, ST.x2, ST.x1], [8, ST.x1, ST.x2]].forEach(([y0, xa, xb], fi) => { const f = group(TW, 0, 0, 0); const n = 16, run = xb - xa;
    for (let i = 0; i < n; i++) { const k = (i + 0.5) / n; box(f, xa + run * k, y0 + 4 * (i + 1) / n - 0.06, zOut, Math.abs(run) / n + 0.05, 0.06, ST.width, iron); }
    const len = Math.hypot(run, 4), ang = Math.atan2(4, run); for (const dz of [-ST.width / 2, ST.width / 2]) { const sg = box(f, xa + run / 2, y0 + 2 - 0.18, zOut + dz, len, 0.2, 0.06, iron); sg.position.y = y0 + 2 - 0.1; sg.rotation.z = ang; const hr = box(f, xa + run / 2, y0 + 2 + 0.9, zOut + dz, len, 0.05, 0.05, rail); hr.rotation.z = ang; hr.position.y = y0 + 2 + 0.9;
      for (let i = 1; i < 6; i++) { const k = i / 6; box(f, xa + run * k, y0 + 4 * k, zOut + dz, 0.03, 0.95, 0.03, rail); } }
    flights.push({ y0, xa, xb, z: zOut }); });
  // the posts that carry the stairs down to the ground
  for (const x of [ST.x1, ST.x2]) for (const z of [TO.face + 1.22, zOut + ST.width / 2]) box(TW, x, 0, z, 0.12, 12, 0.12, iron);
  // the balcony gate on the top landing, at the head of the last flight
  const gate = group(TW, ST.x2 - 0.1, 12, TO.face + 0.62); const gateLeaf = group(gate, 0, 0, -0.55); for (let i = 0; i < 6; i++) box(gateLeaf, 0, 0, 0.1 + i * 0.2, 0.03, 0.95, 0.03, rail); box(gateLeaf, 0, 0.92, 0.55, 0.05, 0.05, 1.1, rail); box(gateLeaf, 0, 0.45, 0.55, 0.05, 0.05, 1.1, rail);
  // the clear strip on the left half stays clear: two climbing roses at its foot only, low
  // ---- Tower Court: Nan Dot's bench, her tubs of geraniums, her shopping trolley, and the Brief Board ---------------------------------------
  const court = group(root); const bench = group(court, TO.x - 2.4, 0, TO.face + 3.4); box(bench, 0, 0.42, 0, 1.9, 0.1, 0.5, TM(T.planks(), 0.8, 0.3)); box(bench, 0, 0.75, -0.24, 1.9, 0.46, 0.08, TM(T.planks(), 0.8, 0.3)); for (const x of [-0.8, 0.8]) { box(bench, x, 0, 0.05, 0.08, 0.44, 0.4, M('#3a3f4a')); box(bench, x, 0.44, -0.2, 0.08, 0.6, 0.08, M('#3a3f4a')); }
  const geranium = (x, z, r = 0.42) => { const g = group(court, x, 0, z); cyl(g, 0, 0, 0, r, r * 0.8, r * 1.1, TM(T.copper(), 2, 1, { phong: 40 }), { seg: 16 }); ball(g, 0, r * 1.25, 0, r * 0.95, M('#3f7a3e'), { seg: 10, seg2: 8, scale: [1, 0.6, 1] }); for (let i = 0; i < 9; i++) { const a = i * 2.4, rr = r * 0.6 * Math.sqrt((i + 1) / 9); ball(g, Math.cos(a) * rr, r * 1.55, Math.sin(a) * rr, 0.09, M(i % 3 ? '#e8394a' : '#ff7a8a', { em: 0.12 }), { seg: 6, seg2: 5 }); } toys.push({ obj: g, kind: 'flowers' }); return g; };
  geranium(TO.x - 4.0, TO.face + 2.0); geranium(TO.x - 4.2, TO.face + 4.6, 0.36); geranium(TO.x2 + 2.4, TO.face + 1.4, 0.38); geranium(TO.x2 + 2.9, TO.face + 3.5, 0.3);
  const trolley = group(court, TO.x - 1.2, 0, TO.face + 2.8, 0.3); box(trolley, 0, 0.14, 0, 0.5, 0.8, 0.38, TM(T.stripes('#7a3f6e', '#5e2f55', 6), 1, 1)); for (const sz of [-1, 1]) cyl(trolley, -0.15, 0.1, sz * 0.22, 0.1, 0.1, 0.05, M('#2a2a33'), { rx: Math.PI / 2 }).position.set(-0.15, 0.1, sz * 0.22);
  const handle = box(trolley, 0.18, 0.9, 0, 0.04, 0.5, 0.04, M('#3a3f4a')); box(trolley, 0.18, 1.38, 0, 0.04, 0.04, 0.42, M('#3a3f4a'));
  // the vet's card hangs on the trolley's handle
  const vetCard = group(trolley, 0.22, 1.12, 0.0); const vc = painted(vetCard, 0.26, 0.18, (x, w, h) => { x.fillStyle = '#fbf8f0'; x.fillRect(0, 0, w, h); x.strokeStyle = '#26355e'; x.lineWidth = 4; x.strokeRect(2, 2, w - 4, h - 4); x.fillStyle = '#8a4a26'; x.fillRect(w * 0.15, h * 0.45, w * 0.6, h * 0.22); x.fillRect(w * 0.7, h * 0.32, w * 0.14, h * 0.2); }, { res: 300 }); vc.rotation.y = Math.PI / 2; vc.position.x = 0.03;
  // the Brief Board: a tall chalk sandwich board (Crazy Brief draws on it); its face looks south-east towards the court
  const BB = group(root, BRIEF_BOARD.x, 0, BRIEF_BOARD.z, BRIEF_BOARD.ry); const bbFace = group(BB, 0, 0, 0.18); box(BB, 0, 0, 0, 1.7, 2.5, 0.12, TM(T.planks('#6e4a2e'), 1, 1)); const chalk = box(bbFace, 0, 0.25, 0, 1.5, 2.1, 0.03, TM(T.chalk(), 1, 1)); for (const sx of [-1, 1]) { const leg = box(BB, sx * 0.7, 0, -0.5, 0.1, 2.3, 0.1, M(COL.woodDark)); leg.rotation.x = 0.25; }
  const bbTitle = painted(bbFace, 1.36, 0.3, (x, w, h) => { x.fillStyle = 'rgba(0,0,0,0)'; x.clearRect(0, 0, w, h); x.fillStyle = '#eef3ea'; x.font = FONT(h * 0.62, 700); x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('Brief', w / 2, h / 2); }, { res: 200, alpha: true }); bbTitle.position.set(0, 2.1, 0.03);

  // ---- the Round: paved, with the whirligig fountain that blows bubbles -------------------------------------------------------------------
  const F = group(root, FOUNTAIN.x, 0, FOUNTAIN.z); cyl(F, 0, 0, 0, 2.2, 2.3, 0.55, TM(T.brick('#9a8f86'), 4, 0.5), { seg: 32 }); const water = new THREE.Mesh(new THREE.CircleGeometry(2.0, 32), M('#5fb8c8', { shine: 120, op: 0.85, em: 0.1 })); water.rotation.x = -Math.PI / 2; water.position.y = 0.5; F.add(water);
  cyl(F, 0, 0.5, 0, 0.18, 0.24, 1.6, TM(T.copper(), 1, 2, { phong: 60 })); const whirl = group(F, 0, 2.2, 0); for (let i = 0; i < 6; i++) { const v = box(whirl, 0, 0, 0, 0.12, 0.04, 0.9, M(i % 2 ? COL.coral : COL.teal, { shine: 40 })); v.rotation.y = i * Math.PI / 3; v.position.set(Math.sin(i * Math.PI / 3) * 0.45, 0, Math.cos(i * Math.PI / 3) * 0.45); v.rotation.z = 0.4; }
  spinners.push({ obj: whirl, speed: 1.2 }); toys.push({ obj: F, kind: 'fountain' });
  const bubMat = new THREE.MeshPhongMaterial({ color: '#e8f8ff', transparent: true, opacity: 0.3, shininess: 160, specular: new THREE.Color('#ffffff'), emissive: new THREE.Color('#b8e8ff').multiplyScalar(0.18), depthWrite: false });
  for (let i = 0; i < 46; i++) { const b = new THREE.Mesh(new THREE.SphereGeometry(0.08 + Math.random() * 0.14, 14, 10), bubMat); b.userData = { p: Math.random(), a: Math.random() * 6.28, sp: 0.6 + Math.random() * 0.8, dr: 3 + Math.random() * 14 }; root.add(b); bubbles.push(b); }

  // ---- the fair stage: a bandstand with a striped canopy, facing south onto the Round --------------------------------------------------------
  const SG = group(root, STAGE.x, 0, STAGE.z); tbox(SG, 0, 0, 0, STAGE.w, STAGE.h, STAGE.d, T.planks('#8a5a3a'), 1.2, 1.2); box(SG, 0, STAGE.h, 0, STAGE.w + 0.2, 0.08, STAGE.d + 0.2, M('#c0703f', { shine: 40 }));
  for (let i = 0; i < 3; i++) box(SG, 0, 0, STAGE.d / 2 + 0.2 + i * 0.3, 2.0, STAGE.h - i * 0.36, 0.3, TM(T.planks('#8a5a3a'), 1, 0.3));
  for (const [x, z] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) cyl(SG, x * (STAGE.w / 2 - 0.2), STAGE.h, z * (STAGE.d / 2 - 0.2), 0.1, 0.1, 3.0, TM(T.copper(), 1, 3, { phong: 50 }), { seg: 10 });
  const canopy = new THREE.Mesh(new THREE.ConeGeometry(STAGE.w * 0.78, 1.6, 4, 1, false, Math.PI / 4), TM(T.stripes(COL.teal, COL.cream, 12), 1, 1, { side: THREE.DoubleSide })); canopy.position.set(0, STAGE.h + 3.8, 0); canopy.scale.z = STAGE.d / STAGE.w; canopy.castShadow = true; SG.add(canopy);
  for (let i = 0; i < 12; i++) { const a = (i + 0.5) / 12; const fl = new THREE.Mesh(new THREE.ConeGeometry(0.22, 0.4, 3), M(i % 2 ? COL.coral : COL.cream)); fl.rotation.x = Math.PI; fl.position.set(-STAGE.w / 2 - 0.2 + a * (STAGE.w + 0.4), STAGE.h + 2.85, STAGE.d / 2 + 0.25); SG.add(fl); }
  // three large paper lanterns across the top of the stage (scenery and toys, warm white)
  const stageLanterns = [-1.5, 0, 1.5].map((x) => { const l = group(SG, x, STAGE.h + 2.4, STAGE.d / 2 - 0.1); const p = ball(l, 0, 0, 0, 0.42, new THREE.MeshLambertMaterial({ color: '#fbf3e4', emissive: new THREE.Color('#ffd8a8').multiplyScalar(0.25 + L.lamps * 1.2) }), { scale: [1, 0.9, 1] }); p.castShadow = false; cyl(l, 0, 0.32, 0, 0.18, 0.18, 0.1, M('#7a3f6e')); cyl(l, 0, -0.44, 0, 0.16, 0.16, 0.08, M('#7a3f6e')); toys.push({ obj: l, kind: 'lantern' }); lanternBulbs.push(p.material); return l; });
  if (L.lamps > 0.5) { const pl = new THREE.PointLight('#ffcf9a', 7 * L.lamps, 12, 1.6); pl.position.set(STAGE.x, STAGE.h + 2.2, STAGE.z + 2.2); root.add(pl); }

  // ---- Popper's tent: a round tent in teal and cream stripes with its flaps tied back; inside, a round table and lanterns -----------------------
  const TE = group(root, TENT.x, 0, TENT.z); const stripeOut = TM(T.stripes(COL.teal, COL.cream, 24), 1, 1, { side: THREE.DoubleSide });
  const stripeIn = new THREE.MeshLambertMaterial({ map: T.stripes('#2aa59e', '#fff2dc', 24), side: THREE.BackSide, emissive: new THREE.Color('#fff1d8').multiplyScalar(0.2), emissiveMap: T.stripes('#7fd8d0', '#fff6e8', 24) });
  const doorA = TENT.door, gap = 0.9; const wallG = new THREE.CylinderGeometry(TENT.r, TENT.r, TENT.wall, 48, 1, true, doorA + Math.PI / 2 + gap / 2, Math.PI * 2 - gap);
  const wallOut = new THREE.Mesh(wallG, stripeOut); wallOut.position.y = TENT.wall / 2; wallOut.castShadow = true; TE.add(wallOut); const wallIn = new THREE.Mesh(wallG, stripeIn); wallIn.position.y = TENT.wall / 2; TE.add(wallIn);
  const roofG = new THREE.ConeGeometry(TENT.r + 0.35, TENT.peak - TENT.wall, 48, 1, true); const roofOut = new THREE.Mesh(roofG, stripeOut); roofOut.position.y = TENT.wall + (TENT.peak - TENT.wall) / 2; roofOut.castShadow = true; TE.add(roofOut); const roofIn = new THREE.Mesh(roofG, stripeIn); roofIn.position.copy(roofOut.position); TE.add(roofIn);
  for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2; const v = new THREE.Mesh(new THREE.ConeGeometry(0.3, 0.45, 3), M(i % 2 ? COL.coral : COL.teal)); v.rotation.x = Math.PI; v.position.set(Math.sin(a) * (TENT.r + 0.38), TENT.wall - 0.05, Math.cos(a) * (TENT.r + 0.38)); v.rotation.y = a; TE.add(v); }
  cyl(TE, 0, TENT.peak - 0.4, 0, 0.12, 0.12, 1.0, TM(T.planks('#8a5a3a'), 0.3, 2), { seg: 10 }); const pennant = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 0.5), M(COL.coral, { side: THREE.DoubleSide })); pennant.position.set(0.47, TENT.peak + 0.35, 0); TE.add(pennant); flags.push(pennant);
  // the tied-back flaps at the door
  for (const sgn of [-1, 1]) { const a = doorA + Math.PI / 2 + sgn * gap / 2 * 1.05; const fl = new THREE.Mesh(new THREE.ConeGeometry(0.35, TENT.wall, 6, 1, true), TM(T.stripes(COL.teal, COL.cream, 4), 1, 1, { side: THREE.DoubleSide })); fl.position.set(Math.sin(a) * TENT.r, TENT.wall / 2, Math.cos(a) * TENT.r); TE.add(fl); }
  // inside: the tent hangs from its peak with no pole to the floor; a round wooden table near the middle (the turntable of Idea Storm stands on
  // it), paper lanterns hung from the peak, a rug and crates
  const tableG = group(TE, -0.5, 0, -0.3); cyl(tableG, 0, 0, 0, 0.35, 0.5, 0.5, TM(T.planks('#6e4a2e'), 1, 0.5), { seg: 20 }); cyl(tableG, 0, 0.5, 0, 1.0, 1.0, 0.12, TM(T.planks('#8a5a3a'), 1, 1, { phong: 20 }), { seg: 40 });
  const rug = new THREE.Mesh(new THREE.CircleGeometry(3.6, 40), TM(T.stripes('#7a3f6e', '#a8556a', 14), 1, 1)); rug.rotation.x = -Math.PI / 2; rug.position.y = 0.03; rug.receiveShadow = true; TE.add(rug);
  for (const [x, z, a] of [[-2.6, 1.6, 0.3], [2.4, 2.4, -0.4], [-3.0, -1.0, 0.8]]) box(TE, x, 0, z, 0.8, 0.7, 0.8, TM(T.planks('#9a7048'), 0.5, 0.5), { ry: a });
  const tentLanterns = [[0, 4.1, 0], [-0.4, 3.8, 0.4], [0.4, 3.6, -0.3]].map(([x, y, z], i) => { const l = group(TE, x, y, z); const p = ball(l, 0, 0, 0, 0.26, new THREE.MeshLambertMaterial({ color: ['#fbf3e4', '#f7c8b8', '#c8ece8'][i], emissive: new THREE.Color('#ffe8c8').multiplyScalar(0.9) })); p.castShadow = false; toys.push({ obj: l, kind: 'lantern' }); return l; });
  const tentLight = new THREE.PointLight('#fff0d8', 3.5, 9, 1.4); tentLight.position.set(0, 3.6, 0); TE.add(tentLight);

  // ---- the row of sheds on the south side of Fair Lane: old shipping containers with doors cut into them ------------------------------------
  const shed = (key, hex, o2 = {}) => { const S = SHEDS[key], g = group(root, S.x, 0, S.z); g.name = 'shed-' + key; const ribs = T.ribs(hex), pan = (x, y, z, w, h, d) => tbox(g, x, y, z, w, h, d, ribs, 0.8, 4, { phong: 20 });
    // the north wall has the door cut into it: 1.5 wide and 2.5 high, its middle 0.9 west of the shed's middle
    const holed = (f, z, d) => [f(-S.w / 2 + (S.w / 2 - 1.65) / 2, 0, z, S.w / 2 - 1.65, S.h, d), f((S.w / 2 - 0.15) / 2, 0, z, S.w / 2 + 0.15, S.h, d), f(-0.9, 2.5, z, 1.5, S.h - 2.5, d)];
    const back = holed(pan, -S.d / 2 + 0.06, 0.12), front = pan(0, 0, S.d / 2 - 0.06, S.w, S.h, 0.12), left = pan(-S.w / 2 + 0.06, 0, 0, 0.12, S.h, S.d), right = pan(S.w / 2 - 0.06, 0, 0, 0.12, S.h, S.d), roof = pan(0, S.h, 0, S.w + 0.1, 0.12, S.d + 0.1);
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) box(g, sx * (S.w / 2 - 0.05), 0, sz * (S.d / 2 - 0.05), 0.22, S.h + 0.1, 0.22, M(new THREE.Color(hex).multiplyScalar(0.7).getStyle()));
    // the floor, the cream inside of the walls, the skylight and the flagpole
    tbox(g, 0, 0, 0, S.w - 0.25, 0.08, S.d - 0.25, T.planks('#9a7048'), 1.2, 1.2);
    if (o2.inside) { const cream = (x, y, z, w, h, d) => tbox(g, x, y + 0.08, z, w, h - 0.1, d, T.ribs('#efe4cc'), 0.8, 4); holed(cream, -S.d / 2 + 0.13, 0.02);
      for (const [x, z, w, d] of [[-S.w / 2 + 0.13, 0, 0.02, S.d - 0.3], [S.w / 2 - 0.13, 0, 0.02, S.d - 0.3]]) cream(x, 0, z, w, S.h, d); box(g, 0, S.h - 0.02, 0, S.w - 0.3, 0.02, S.d - 0.3, M('#e8dcc2')); }
    const sky = box(g, 0.4, S.h + 0.12, 0, 1.4, 0.12, 1.1, M('#cfeff0', { op: 0.5, shine: 120 })); sky.castShadow = false; box(g, 0.4, S.h + 0.12, -0.6, 1.5, 0.14, 0.1, M('#5a616e')); box(g, 0.4, S.h + 0.12, 0.6, 1.5, 0.14, 0.1, M('#5a616e'));
    const pole = group(g, S.w / 2 - 0.35, S.h, -S.d / 2 + 0.35); cyl(pole, 0, 0, 0, 0.05, 0.05, 2.4, M('#c9ced6', { shine: 80 })); ball(pole, 0, 2.45, 0, 0.08, M(COL.copper, { shine: 90 }));
    // the door, cut into the north wall onto the lane, with its frame
    const dg = group(g, -0.9, 0, -S.d / 2 - 0.02); for (const sx of [-1, 1]) box(dg, sx * 0.78, 0, 0, 0.1, 2.56, 0.16, M('#3a3f4a')); box(dg, 0, 2.5, 0, 1.66, 0.12, 0.16, M('#3a3f4a')); return { g, S, back, front, left, right, roof, dg, pole }; };
  const juno = shed('juno', '#26355e'), soup = shed('soup', '#c0703f'), mine = shed('child', '#8c939c', { inside: true });
  // the doors: Juno's navy with rockets on the roof; the Soup Twins' copper with a giant spoon turning on the roof; the child's grey until painted
  const doorLeaf = (sh, mat, ajar = 0) => { const pv = group(sh.dg, -0.68, 0.06, -0.06); pv.rotation.y = -ajar; const l = box(pv, 0.68, 0, 0, 1.32, 2.36, 0.08, mat); box(pv, 1.2, 1.1, -0.06, 0.06, 0.2, 0.06, M(COL.copper, { shine: 80 })); return { pv, l }; };
  doorLeaf(juno, M('#3a4f8a', { shine: 20 }), 0.3); doorLeaf(soup, M('#e0904f', { shine: 20 }), 0.0);
  const myDoor = doorLeaf(mine, o.paint ? childMat(1) : M('#8c939c'), o.doorOpen ?? 0); const myMark = badge(myDoor.pv, 0.68, 1.35, -0.06, 0.36, Math.PI); myMark.visible = !!o.paint || !!o.stampOnDoor;
  // the flags: the child's flag carries the maker's mark once chosen
  const flag = (sh, draw, colour) => { const f = painted(sh.pole, 1.0, 0.64, draw, { res: 160, double: true }); f.position.set(-0.54, 2.05, 0); flags.push(f); return f; };
  flag(juno, (x, w, h) => { x.fillStyle = '#26355e'; x.fillRect(0, 0, w, h); x.fillStyle = '#f2e6cc'; x.beginPath(); x.moveTo(w * 0.3, h * 0.8); x.lineTo(w * 0.5, h * 0.15); x.lineTo(w * 0.7, h * 0.8); x.fill(); });
  flag(soup, (x, w, h) => { x.fillStyle = '#c0703f'; x.fillRect(0, 0, w, h); x.fillStyle = '#fbf8f0'; x.beginPath(); x.ellipse(w / 2, h * 0.42, w * 0.16, h * 0.2, 0, 0, 7); x.fill(); x.fillRect(w * 0.47, h * 0.55, w * 0.06, h * 0.35); });
  const myFlag = flag(mine, (x, w, h) => drawChildFlag(x, w, h, o.paint ? CHILD.hex : '#9aa0a8', o.paint ? (o.stamp || 'cog') : null)); myFlag.visible = o.flag !== false && !!o.paint;
  for (let i = 0; i < 3; i++) { const r = group(juno.g, -1.6 + i * 1.3, juno.S.h + 0.12, 0.2); cyl(r, 0, 0, 0, 0.14, 0.14, 0.8, M('#f4f0e8', { shine: 60 })); const n = new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.34, 12), M(COL.coral)); n.position.y = 0.97; r.add(n); for (let k = 0; k < 3; k++) box(r, Math.sin(k * 2.1) * 0.14, 0, Math.cos(k * 2.1) * 0.14, 0.03, 0.24, 0.14, M(COL.teal), { ry: k * 2.1 }); toys.push({ obj: r, kind: 'rocket' }); }
  const spoon = group(soup.g, 0, soup.S.h + 0.12, 0); cyl(spoon, 0, 0, 0, 0.08, 0.08, 1.4, M('#c9ced6', { shine: 120 })); ball(spoon, 0.55, 1.45, 0, 0.32, M('#c9ced6', { shine: 140, specK: 0.8 }), { scale: [1.3, 0.5, 1] }); cyl(spoon, 0.25, 1.38, 0, 0.05, 0.05, 0.7, M('#c9ced6', { shine: 120 }), { rz: Math.PI / 2 }).position.set(0.3, 1.42, 0); spinners.push({ obj: spoon, speed: 0.6 }); toys.push({ obj: spoon, kind: 'spoon' });
  // the Soup Twins' soup machine stands out on the lane in front of their shed: a copper boiler with a lid that pops
  const soupM = group(root, SHEDS.soup.x - 1.2, 0, SHEDS.soup.z - SHEDS.soup.d / 2 - 1.0); cyl(soupM, 0, 0, 0, 0.55, 0.6, 1.2, TM(T.copper(), 2, 1, { phong: 70 }), { seg: 20 }); const soupLid = group(soupM, 0, 1.2, 0); cyl(soupLid, 0, 0, 0, 0.6, 0.5, 0.14, M('#8e4a26', { shine: 60 })); ball(soupLid, 0, 0.2, 0, 0.09, M('#3a3f4a'));
  cyl(soupM, 0.55, 0.6, 0, 0.06, 0.06, 0.6, M('#5a616e'), { rz: Math.PI / 2 }).position.set(0.8, 0.7, 0); for (const sx of [-1, 1]) box(soupM, sx * 0.35, 0, 0.4, 0.1, 0.4, 0.1, M('#3a3f4a')); toys.push({ obj: soupM, kind: 'soup', lid: soupLid });
  // the child's shed: in the doll's house view its south wall is taken away from the camera, but it still casts its shadow
  if (open.has('shed')) { ghost(mine.front); }
  // inside the child's shed: the pegboard on the left wall, the chalkboard with the tower drawn on it on the right wall, a workbench at the back
  const IN = group(mine.g); const S0 = SHEDS.child;
  const peg = painted(IN, 1.9, 1.9, (x, w, h) => { x.fillStyle = '#c9a274'; x.fillRect(0, 0, w, h); x.fillStyle = '#8a6a48'; for (let i = 10; i < w; i += 22) for (let j = 10; j < h; j += 22) { x.beginPath(); x.arc(i, j, 3, 0, 7); x.fill(); } }, { res: 120 }); peg.position.set(-S0.w / 2 + 0.16, 1.45, 0.15); peg.rotation.y = Math.PI / 2;
  const board = painted(IN, 1.75, 1.45, (x, w, h) => drawChalkTower(x, w, h), { res: 140 }); board.position.set(S0.w / 2 - 0.16, 1.55, 0.0); board.rotation.y = -Math.PI / 2; box(IN, S0.w / 2 - 0.18, 0.78, 0, 0.06, 0.06, 1.85, M('#6e4a2e'));
  box(IN, 0.4, 0, -S0.d / 2 + 0.55, 2.0, 0.9, 0.7, TM(T.planks('#8a5a3a'), 1, 0.5)); for (let i = 0; i < 5; i++) box(IN, -0.3 + i * 0.35, 0.9, -S0.d / 2 + 0.45, 0.12, 0.08 + (i % 3) * 0.08, 0.2, M([COL.copper, '#5a616e', COL.teal][i % 3], { shine: 50 }));
  const cord = group(IN, S0.w / 2 - 0.3, 2.4, 0.95); cyl(cord, 0, -1.0, 0, 0.012, 0.012, 1.0, M('#d9c49a')); cyl(cord, 0, -1.22, 0, 0.05, 0.05, 0.22, M('#a6744a'));
  // the shaft of sun from the skylight, with dust in it
  const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.95, S0.h, 4, 1, true), new THREE.MeshBasicMaterial({ color: new THREE.Color('#fff2d0').multiplyScalar(0.55), transparent: true, opacity: 0.16, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide })); shaft.rotation.y = Math.PI / 4; shaft.position.set(0.4 - 0.25, S0.h / 2, 0.25); IN.add(shaft); shaft.visible = open.has('shed');
  const dust = []; if (open.has('shed')) for (let i = 0; i < 60; i++) { const d = new THREE.Mesh(new THREE.SphereGeometry(0.012, 4, 3), G('#fff6e0', 1.6)); d.userData = { a: Math.random() * 6.28, y: Math.random() * S0.h, r: Math.random() * 0.7, s: 0.1 + Math.random() * 0.2 }; IN.add(d); dust.push(d); }
  const shedSun = new THREE.SpotLight('#fff1d6', open.has('shed') ? 26 : 0, 8, 0.42, 0.55, 1.2); shedSun.position.set(0.4, S0.h + 0.6, 0); shedSun.target.position.set(0.15, 0, 0.35); IN.add(shedSun); IN.add(shedSun.target); shedSun.castShadow = open.has('shed'); shedSun.shadow.mapSize.set(1024, 1024);
  if (open.has('shed')) { const fill = new THREE.PointLight('#ffe8c8', 2.0, 7, 1.5); fill.position.set(0, 2.4, 1.6); IN.add(fill); }

  // ---- the Crash Dome: a glass dome of triangles on a low ring of teal steel; inside, the practice tower, the mats, the net, the rain pipes ---------
  const DM = group(root, DOME.x, 0, DOME.z); DM.name = 'dome';
  const ring = cyl(DM, 0, 0, 0, DOME.r, DOME.r + 0.1, DOME.ring, M('#1f8f8a', { shine: 50 }), { seg: 30, open: true }); ring.material = M('#1f8f8a', { shine: 50, side: THREE.DoubleSide });
  const domeGeo = new THREE.SphereGeometry(DOME.r, 14, 7, 0, Math.PI * 2, 0, Math.PI / 2); const domeGlass = new THREE.Mesh(domeGeo, new THREE.MeshPhongMaterial({ color: '#d8f4f6', transparent: true, opacity: 0.16, shininess: 160, specular: new THREE.Color('#ffffff'), side: THREE.DoubleSide, depthWrite: false, flatShading: true }));
  domeGlass.position.y = DOME.ring; domeGlass.castShadow = false; DM.add(domeGlass);
  const domeEdges = new THREE.LineSegments(new THREE.EdgesGeometry(domeGeo, 1), new THREE.LineBasicMaterial({ color: '#2c6f6c' })); domeEdges.position.y = DOME.ring; DM.add(domeEdges);
  // thicker struts along the edges, so that the frame reads in the picture and throws a web of shadow
  const eg = new THREE.EdgesGeometry(domeGeo, 1), ep = eg.attributes.position; const strut = M('#2a7f7a', { shine: 60 }); for (let i = 0; i < ep.count; i += 2) { const a = new THREE.Vector3().fromBufferAttribute(ep, i), b = new THREE.Vector3().fromBufferAttribute(ep, i + 1); a.y += DOME.ring; b.y += DOME.ring; const m = rope(DM, a.toArray(), b.toArray(), '#2a7f7a', 0.05); m.material = strut; }
  // the tall double door facing the Round (east)
  const dd = group(DM, DOME.r - 0.05, 0, 0, Math.PI / 2); box(dd, 0, 0, 0, 2.4, 3.0, 0.2, M('#1f8f8a', { shine: 40 })); for (const sx of [-1, 1]) box(dd, sx * 0.55, 0.05, 0.12, 1.0, 2.8, 0.06, M('#d8f4f6', { op: 0.35, shine: 140 }));
  const DI = group(DM, 0, 0, 0); DI.name = 'domeInside';
  const mats_ = new THREE.MeshLambertMaterial({ color: '#2aa59e' }); for (const [x, z, w, d] of [[1.6, -1.6, 4.4, 3.4], [-0.6, 1.0, 3.2, 2.6], [1.8, 1.6, 2.6, 2.0]]) { const m = box(DI, x, 0.02, z, w, 0.32, d, mats_); m.material = M('#2aa59e', { shine: 8 }); box(DI, x, 0.34, z, w - 0.1, 0.01, 0.06, M('#1a7f79')); }
  // the practice tower: one storey of the real tower's south face in painted boards, a flight of iron stairs on its right half, a clear strip on its
  // left half, a beam with a pulley at the top left, and a small landing with a gate at the top. It faces the camera of Crash Test (south-west)
  const RIG = group(DI, 1.3, 0.34, -1.6, -0.62); RIG.name = 'rig';
  tbox(RIG, 0, 0, -0.35, 3.6, 4.0, 0.3, T.planks('#c9644a'), 1.2, 1.2); for (let i = 0; i < 6; i++) box(RIG, -1.8 + i * 0.72, 0, -0.18, 0.04, 4.0, 0.02, M('#8a3e2b'));
  box(RIG, 0, 3.96, -0.35, 3.8, 0.14, 0.46, M('#e3d3b6')); const rb = group(RIG, -1.15, 3.7, -0.2); box(rb, 0, 0, 0.6, 0.26, 0.26, 1.3, TM(T.planks('#6e4a2e'), 0.3, 1)); const rp = new THREE.Mesh(new THREE.TorusGeometry(0.17, 0.05, 8, 18), M('#8e4a26')); rp.rotation.y = Math.PI / 2; rp.position.set(0, -0.26, 1.1); rb.add(rp);
  for (let i = 0; i < 12; i++) box(RIG, 0.15 + (i + 0.5) * 1.55 / 12, (i + 1) * 4 / 12 - 0.05, 0.45, 1.55 / 12 + 0.04, 0.05, 0.9, iron);
  for (const dz of [0, 0.9]) { const sg = box(RIG, 0.93, 1.9, dz, Math.hypot(1.55, 4), 0.14, 0.05, iron); sg.position.y = 2.0; sg.rotation.z = Math.atan2(4, 1.55); }
  box(RIG, 1.3, 3.92, 0.2, 0.9, 0.08, 1.1, iron); const rgate = group(RIG, 1.72, 3.96, 0.2); for (let i = 0; i < 5; i++) box(rgate, 0, 0, -0.45 + i * 0.22, 0.03, 0.8, 0.03, rail); box(rgate, 0, 0.78, 0, 0.04, 0.04, 1.0, rail);
  // the net slung under the roof, and the ring of rain pipes
  const net = new THREE.Mesh(new THREE.SphereGeometry(DOME.r * 0.8, 20, 8, 0, Math.PI * 2, Math.PI * 0.62, Math.PI * 0.2), new THREE.MeshBasicMaterial({ color: '#d8d0c0', wireframe: true, transparent: true, opacity: 0.55 })); net.position.y = DOME.ring + DOME.r * 0.95; net.rotation.x = Math.PI; DI.add(net);
  const pipes = new THREE.Mesh(new THREE.TorusGeometry(2.4, 0.07, 8, 40), M('#9aa4b0', { shine: 90 })); pipes.rotation.x = Math.PI / 2; pipes.position.set(1.1, 5.2, -1.2); DI.add(pipes); for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2; cyl(DI, 1.1 + Math.cos(a) * 2.4, 5.0, -1.2 + Math.sin(a) * 2.4, 0.05, 0.08, 0.16, M('#6e7686')); }
  // white spotlights on stands, with their beams
  const spots = []; for (const [x, z] of [[-2.8, -1.6], [3.8, 1.6]]) { const st = group(DI, x, 0, z); cyl(st, 0, 0, 0, 0.05, 0.05, 3.4, M('#3a3f4a')); const head = group(st, 0, 3.4, 0); cyl(head, 0, -0.2, 0, 0.18, 0.26, 0.42, M('#2a2f38', { shine: 40 }), { rx: 0.9 }); const lens = new THREE.Mesh(new THREE.CircleGeometry(0.2, 18), G('#ffffff', 2.4)); lens.position.set(0, -0.08, 0.2); lens.rotation.x = -0.65; head.add(lens);
    head.lookAt(new THREE.Vector3(DM.position.x + 1.3, 1.8, DM.position.z - 1.6)); const sl = new THREE.SpotLight('#ffffff', 40, 14, 0.5, 0.6, 1.2); sl.position.set(DM.position.x + x, 3.4, DM.position.z + z); sl.target.position.set(DM.position.x + 1.3, 1.5, DM.position.z - 1.6); root.add(sl); root.add(sl.target); sl.castShadow = true; sl.shadow.mapSize.set(1024, 1024); spots.push(sl); }
  const domeFill = new THREE.PointLight('#7fe0d8', 3.0, 10, 1.5); domeFill.position.set(DOME.x - 1, 3.0, DOME.z + 1); root.add(domeFill);
  // the control desk across the front (Crash Test puts its four controls on it), and the glass screen for the people who watch
  const desk = group(DI, -1.8, 0, 2.0, -0.62); box(desk, 0, 0, 0, 3.4, 0.82, 0.8, M('#26355e', { shine: 30 })); box(desk, 0, 0.82, 0, 3.5, 0.08, 0.9, M('#1f8f8a', { shine: 50 }));
  const screen = box(DI, 2.6, 0.34, 2.6, 0.06, 2.2, 2.0, M('#d8f4f6', { op: 0.25, shine: 140 }), { ry: -0.62 }); screen.castShadow = false;
  // the results gantry over the rig (Crash Test hangs its four plates on it)
  const gantry = group(DI, 1.0, 0, -0.4, -0.62); for (const sx of [-1, 1]) box(gantry, sx * 2.6, 0, 0, 0.12, 5.6, 0.12, M('#3a3f4a')); box(gantry, 0, 5.4, 0, 5.4, 0.16, 0.16, M('#3a3f4a'));

  // ---- the Wall of Glorious Flops: a long brick wall hung with framed drawings of inventions that did not work, with broken machines in front ----
  const WF = WALL_OF_FLOPS, wallG2 = group(root); tbox(wallG2, (WF.x1 + WF.x2) / 2, 0, WF.z, WF.x2 - WF.x1, WF.h, 0.5, brick, 2, 1); box(wallG2, (WF.x1 + WF.x2) / 2, WF.h, WF.z, WF.x2 - WF.x1 + 0.2, 0.2, 0.7, M('#e3d3b6'));
  const frames = []; for (let i = 0; i < 7; i++) { const x = WF.x1 + 1.3 + i * (WF.x2 - WF.x1 - 2.6) / 6; const fg = group(wallG2, x, 1.6, WF.z + 0.27); box(fg, 0, -0.6, 0, 1.3, 1.1, 0.08, M('#8e4a26', { shine: 60 })); const pic = painted(fg, 1.1, 0.9, (c, w, h) => drawFlop(c, w, h, i), { res: 120 }); pic.position.set(0, -0.05, 0.05); toys.push({ obj: fg, kind: 'frame' }); frames.push(fg); }
  for (const [x, k] of [[WF.x1 + 2.0, 0], [WF.x1 + 8.2, 1], [WF.x2 - 2.6, 2]]) { const pl = group(wallG2, x, 0, WF.z + 1.3); box(pl, 0, 0, 0, 0.8, 0.8, 0.8, M('#e3d3b6')); brokenMachine(pl, k); }
  // ---- the parts yard: tidy heaps of wheels, pipes, springs and cogs --------------------------------------------------------------------
  const PY = group(root, PARTS_YARD.x, 0, PARTS_YARD.z); for (let i = 0; i < 9; i++) { const x = -3.6 + (i % 3) * 3.6, z = -3.4 + Math.floor(i / 3) * 3.4; heap(PY, x + (i % 2) * 0.4, z, i); }
  // ---- the gate arch: two giant spanners and a row of cogs that turn slowly, with the sign ---------------------------------------------------
  const GA = group(root, GATE.x, 0, GATE.z, -Math.PI / 2); const cogs = [];
  for (const sx of [-1, 1]) { const sp = group(GA, sx * 2.9, 0, 0); box(sp, 0, 0, 0, 0.5, 5.2, 0.3, M('#9aa4b0', { shine: 100, specK: 0.6 })); const jaw = group(sp, 0, 5.2, 0); for (const jx of [-0.42, 0.42]) box(jaw, jx, 0, 0, 0.3, 0.9, 0.3, M('#9aa4b0', { shine: 100, specK: 0.6 })); box(jaw, 0, -0.1, 0, 1.14, 0.3, 0.3, M('#9aa4b0', { shine: 100, specK: 0.6 })); cyl(sp, 0, -0.01, 0, 0.6, 0.7, 0.3, M('#5a616e')); }
  for (let i = 0; i < 5; i++) { const c = group(GA, -2.2 + i * 1.1, 5.6 + (i % 2) * 0.25, 0); const cg = cog(c, 0.55 - (i % 2) * 0.08, i % 2 ? COL.copper : COL.teal); cogs.push({ g: cg, dir: i % 2 ? -1 : 1 }); toys.push({ obj: c, kind: 'cog', spin: cg }); }
  const sign = painted(GA, 5.6, 0.95, (x, w, h) => { x.fillStyle = '#26355e'; x.fillRect(0, 0, w, h); x.strokeStyle = COL.copper; x.lineWidth = h * 0.08; x.strokeRect(h * 0.05, h * 0.05, w - h * 0.1, h - h * 0.1); x.fillStyle = '#f2e6cc'; x.font = FONT(h * 0.5, 900); x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('Impossible Inventions', w / 2, h * 0.54); }, { res: 140 });
  sign.position.set(0, 4.5, 0.2); const signBack = sign.clone(); signBack.rotation.y = Math.PI; signBack.position.z = -0.2; GA.add(signBack); box(GA, 0, 3.95, 0, 5.9, 1.1, 0.3, M('#1d2747'));
  // ---- bunting in teal, coral, cream and navy on poles, strings of lanterns, and whirligigs on poles round the edges -------------------------
  const BUNT = ['#1f8f8a', '#ef6a55', '#f2e6cc', '#26355e'];
  const string = (a, b, sag, n, kind) => { const pts = []; for (let i = 0; i <= n; i++) { const k = i / n; pts.push(new THREE.Vector3(a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k - Math.sin(k * Math.PI) * sag, a[2] + (b[2] - a[2]) * k)); } const line = new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), new THREE.LineBasicMaterial({ color: '#3a3f4a' })); root.add(line);
    for (let i = 1; i < n; i++) { const p = pts[i]; if (kind === 'flags') { const fl = new THREE.Mesh(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(-0.17, 0, 0), new THREE.Vector3(0.17, 0, 0), new THREE.Vector3(0, -0.42, 0)]), M(BUNT[i % 4], { side: THREE.DoubleSide })); fl.geometry.computeVertexNormals(); fl.position.copy(p); fl.lookAt(p.clone().add(new THREE.Vector3(-(b[2] - a[2]), 0, b[0] - a[0]))); root.add(fl); flags.push(fl); }
      else { const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.1, 10, 8), new THREE.MeshBasicMaterial({ color: new THREE.Color('#fff1dc').multiplyScalar(0.55 + L.lamps * 1.7) })); bulb.position.copy(p); bulb.position.y -= 0.12; root.add(bulb); lanternBulbs.push(bulb.material); } } };
  const pole = (x, z, h = 5) => { cyl(root, x, 0, z, 0.08, 0.1, h, M('#3a3f4a', { shine: 30 }), { seg: 8 }); ball(root, x, h + 0.05, z, 0.12, M(COL.copper, { shine: 90 })); return [x, h - 0.1, z]; };
  const P1 = pole(ROUND.x1 - 0.2, ROUND.z1 - 0.2), P2 = pole(ROUND.x2 + 0.2, ROUND.z1 - 0.2, 5.2), P3 = pole(ROUND.x2 + 0.2, ROUND.z2 + 0.2), P4 = pole(ROUND.x1 - 0.2, ROUND.z2 + 0.2, 5.2), P5 = pole(COURT.x1 + 0.4, COURT.z2 - 0.3, 5.4), P6 = pole(GATE.x - 4, LANE.z - 2.6), P7 = pole(GATE.x - 4, LANE.z + 2.6), P8 = pole(COURT.x2 - 0.5, COURT.z2 - 0.3, 5.2);
  string(P1, P2, 0.7, 14, 'flags'); string(P2, P3, 0.7, 14, 'flags'); string(P3, P4, 0.7, 14, 'flags'); string(P4, P1, 0.7, 14, 'flags'); string(P2, P5, 0.8, 16, 'flags'); string(P5, P8, 0.8, 18, 'flags'); string(P6, P7, 0.5, 8, 'flags'); string(P8, P6, 0.9, 18, 'flags');
  string([P1[0], P1[1] - 0.6, P1[2]], [P3[0], P3[1] - 0.6, P3[2]], 0.9, 22, 'lamps'); string([P2[0], P2[1] - 0.6, P2[2]], [P4[0], P4[1] - 0.6, P4[2]], 0.9, 22, 'lamps'); string([P5[0], P5[1] - 0.5, P5[2]], [P6[0], P6[1] - 0.5, P6[2]], 1.0, 26, 'lamps');
  if (L.lamps > 0.5) for (const p of [[ROUND.x, 3.4, ROUND.z], [COURT.x, 3.6, COURT.z2 - 1], [GATE.x - 5, 3.4, LANE.z]]) { const pl = new THREE.PointLight('#ffd2a0', 6 * L.lamps, 14, 1.6); pl.position.set(...p); root.add(pl); }
  for (const [x, z] of [[PLOT.x1 + 1.2, PLOT.z1 + 1.3], [PLOT.x1 + 1.2, PLOT.z2 - 1.3], [PLOT.x2 - 1.4, PLOT.z1 + 1.2], [PLOT.x2 - 1.4, PLOT.z2 - 1.3], [-1, PLOT.z1 + 1.4], [PLOT.x1 + 1.2, 1.5], [8, PLOT.z2 - 1.3], [-12, PLOT.z2 - 1.3], [ROUND.x2 + 1.8, ROUND.z2 + 1], [TENT.x + 4.4, TENT.z + 4.0], [GATE.x - 2.4, LANE.z - 3.4], [COURT.x2 + 2.0, COURT.z1 + 1.0]]) whirligig(root, x, z, spinners, toys);
  // ---- the horizon: Rocket Base's rocket on its pad, the Sky Tower with tiny drones, the flags and the stage roof of Festival Frenzy -------------
  const HZ = group(root); const rk = group(HZ, HORIZON.rocket.x, 0, HORIZON.rocket.z); box(rk, 0, 0, 0, 10, 1.4, 10, M('#9aa4b0')); for (const sx of [-1, 1]) box(rk, sx * 4, 1.4, 0, 0.9, 24, 0.9, M('#c0703f'));
  cyl(rk, 0, 1.4, 0, 1.7, 1.7, 20, M('#f4f0e8', { shine: 40, em: L.night * 0.5 }), { seg: 20 }); const nose = new THREE.Mesh(new THREE.ConeGeometry(1.7, 6, 20), M('#ef6a55', { em: L.night * 0.4 })); nose.position.y = 24.4; rk.add(nose); for (let k = 0; k < 4; k++) box(rk, Math.sin(k * 1.57) * 1.9, 1.4, Math.cos(k * 1.57) * 1.9, 0.3, 4, 1.4, M('#26355e'), { ry: k * 1.57 });
  if (L.night > 0.5) { const fl = new THREE.SpotLight('#dfe8ff', 900, 80, 0.35, 0.5, 1.2); fl.position.set(HORIZON.rocket.x - 22, 2, HORIZON.rocket.z + 18); fl.target.position.set(HORIZON.rocket.x, 14, HORIZON.rocket.z); root.add(fl); root.add(fl.target); }
  const skyT = group(HZ, HORIZON.skyTower.x, 0, HORIZON.skyTower.z); cyl(skyT, 0, 0, 0, 2.2, 3.2, 34, M('#cfd8e2', { em: L.night * 0.3 }), { seg: 14 }); cyl(skyT, 0, 34, 0, 5, 4, 2, M('#1f8f8a', { em: L.night * 0.3 }), { seg: 14 }); const drones = []; for (let i = 0; i < 5; i++) { const d = box(skyT, 0, 0, 0, 0.9, 0.25, 0.9, M('#26355e')); drones.push(d); }
  const fest = group(HZ, HORIZON.festival.x, 0, HORIZON.festival.z); const froof = new THREE.Mesh(new THREE.ConeGeometry(14, 9, 6), TM(T.stripes('#ef6a55', '#f2e6cc', 12), 1, 1)); froof.position.y = 9; fest.add(froof); for (let i = 0; i < 6; i++) { const x = -18 + i * 7; cyl(fest, x, 0, 6, 0.2, 0.2, 14, M('#3a3f4a')); const ff = box(fest, x + 1.2, 12, 6, 2.4, 1.4, 0.1, M(BUNT[i % 4])); flags.push(ff); }
  // trees round the yard, and low hills
  const treeAt = (x, z, k = 1) => { const t = group(HZ, x, 0, z); cyl(t, 0, 0, 0, 0.3 * k, 0.4 * k, 2.4 * k, M('#6e4a2e')); ball(t, 0, 3.6 * k, 0, 2.0 * k, M(['#3f7a3e', '#4f8a42', '#5a9a48'][Math.abs(Math.round(x + z)) % 3]), { seg: 9, seg2: 7, scale: [1, 1.15, 1] }); };
  for (let i = 0; i < 70; i++) { const a = i / 70 * Math.PI * 2 + Math.sin(i * 7) * 0.05, r = 40 + (i * 37 % 30); const x = Math.cos(a) * r * 1.1, z = Math.sin(a) * r; if (x > 26 && Math.abs(z - LANE.z) < 6) continue; if (x > 64 && x < 76) continue; treeAt(x, z, 0.9 + (i * 13 % 7) / 10); }
  for (let i = 0; i < 9; i++) { const h = new THREE.Mesh(new THREE.SphereGeometry(60, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2), M(['#7fae6a', '#8fbb74', '#76a463'][i % 3])); const a = i / 9 * Math.PI * 2 + 0.3; h.position.set(Math.cos(a) * 280, -38, Math.sin(a) * 280); h.scale.y = 0.5; HZ.add(h); }

  // ---- the people, the dogs, the cat and Popper -------------------------------------------------------------------------------------------
  const folk = {}; if (o.people !== false) { for (const k of Object.keys(FOLK)) folk[k] = person(root, FOLK[k]); folk.pickle = pickle(root); folk.tin = tinPickle(root); folk.mango = mango(root);
    // where they are when a level does not place them: going about the fair
    folk.nanDot.at(TO.x - 1.6, 0, TO.face + 2.6).face(0.4); folk.pickle.at(ST.x1 + 0.3, 0, TO.face + 2.0).face(Math.PI); folk.juno.at(SHEDS.juno.x - 1, 0, LANE.z + 0.5).face(-0.6); folk.bao.at(TO.doors.bao.x + 0.5, 4, TO.face + 0.6).face(0);
    folk.fizz.at(STAGE.x + 0.5, STAGE.h, STAGE.z + 0.6).face(0); folk.gus.at(DOME.x + DOME.r + 1.2, 0, DOME.z + 1.5).face(1.2); folk.soupA.at(SHEDS.soup.x + 0.4, 0, SHEDS.soup.z - SHEDS.soup.d / 2 - 1.2).face(Math.PI * 0.6); folk.soupB.at(SHEDS.soup.x + 2.8, 0, SHEDS.soup.z - SHEDS.soup.d / 2 - 1.1).face(-Math.PI * 0.6);
    folk.inv1.at(PARTS_YARD.x - 1, 0, PARTS_YARD.z - 1).face(2.4); folk.inv2.at(ROUND.x - 3, 0, ROUND.z + 3).face(0.9); folk.inv3.at(WALL_OF_FLOPS.x1 + 4, 0, WALL_OF_FLOPS.z + 2.2).face(Math.PI); folk.inv4.at(ROUND.x + 3.2, 0, ROUND.z - 3.6).face(-2.2);
    folk.tin.at(DOME.x + 1.2, 0.34, DOME.z + 0.6).face(-0.6); folk.mango.at(ST.x1 + 1.6, 2.0, TO.face + 1.8).face(Math.PI / 2); }
  const pop = popper(root, { lever: o.lever === 'press' ? 'press' : 'still', light: 4 + L.night * 2 }); pop.at(TENT.x + 0.25, 0, TENT.z - 1.9).face(0.25);

  // ---- weather: the evening shower and the rainbow ------------------------------------------------------------------------------------------
  const rain = new THREE.LineSegments(new THREE.BufferGeometry(), new THREE.LineBasicMaterial({ color: '#dfe8f4', transparent: true, opacity: 0.55 })); { const p = []; for (let i = 0; i < 2600; i++) { const x = -30 + Math.random() * 60, y = Math.random() * 22, z = -30 + Math.random() * 60; p.push(x, y, z, x + 0.08, y - 0.7, z); } rain.geometry.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); } root.add(rain); rain.visible = (o.rain || 0) > 0;
  const bow = new THREE.Mesh(new THREE.TorusGeometry(70, 4.5, 8, 80, Math.PI), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, fog: false, uniforms: { k: { value: o.rainbow || 0 } },
    vertexShader: 'varying vec2 vU; void main(){ vU = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
    fragmentShader: 'uniform float k; varying vec2 vU; vec3 hue(float h){ return clamp(abs(mod(h*6.0+vec3(0.0,4.0,2.0),6.0)-3.0)-1.0,0.0,1.0); } void main(){ float t = vU.y; vec3 c = hue(0.78 - t*0.78); float a = smoothstep(0.0,0.2,t)*smoothstep(1.0,0.8,t)*0.42*k; gl_FragColor = vec4(c, a); }' }));
  bow.position.set(HORIZON.rocket.x * 0.75, -6, HORIZON.rocket.z * 0.9); bow.lookAt(0, 0, 0); root.add(bow); bow.visible = (o.rainbow || 0) > 0;

  // ---- ticking -------------------------------------------------------------------------------------------------------------------------
  const allFolk = () => Object.values(folk).concat([pop]);
  const api = { root, look: L, hour, folk, popper: pop, tower: { group: TW, baoDoor, loftDoor, loftWin, beam, pulley: pul, gate: gateLeaf, flights, clock, tank }, court: { bench, trolley, vetCard, board: BB, boardFace: bbFace },
    tent: { group: TE, table: tableG, lanterns: tentLanterns }, sheds: { juno, soup, child: mine, door: myDoor, mark: myMark, flag: myFlag, inside: IN, pegboard: peg, chalkboard: board, cord }, soupMachine: soupM, soupLid,
    dome: { group: DM, inside: DI, rig: RIG, desk, screen, gantry, net, pipes }, stage: { group: SG, lanterns: stageLanterns }, wall: { group: wallG2, frames }, gate: GA, fountain: F, toys, spinners,
    // the clock shows any words in figures, for example '18:30'
    setClock(text) { clock.userData.redraw((x, w, h) => drawClock(x, w, h, text)); },
    // the child's colour and maker's mark, chosen in the opening: the door, the flag and every part read them at once
    setPaint(name) { setChild(PAINT[name] || name); myDoor.l.material = childMat(1); myMark.visible = true; myFlag.visible = true; myFlag.userData.redraw((x, w, h) => drawChildFlag(x, w, h, CHILD.hex, markName)); setMark(markName, CHILD.hex); },
    setStamp(name) { markName = name; setMark(name, CHILD.hex); myFlag.visible = true; myFlag.userData.redraw((x, w, h) => drawChildFlag(x, w, h, CHILD.hex, name)); },
    setRain(k) { rain.visible = k > 0; rain.material.opacity = 0.55 * k; }, setRainbow(k) { bow.visible = k > 0; bow.material.uniforms.k.value = k; },
    tick(t, dt) {
      for (const p of allFolk()) p.tick && p.tick(t, dt);
      for (const sp of spinners) sp.obj.rotation.y += dt * sp.speed * (sp.boost > 0 ? 4 : 1), sp.boost = Math.max(0, (sp.boost || 0) - dt);
      for (const c of cogs) c.g.rotation.z += dt * 0.25 * c.dir;
      for (const f of flags) f.rotation.z = Math.sin(t * 2.2 + f.position.x * 0.7) * 0.06;
      for (const b of bubbles) { const u = b.userData; u.p = (u.p + dt * 0.05 * u.sp) % 1; const r = 0.5 + u.p * u.dr; b.position.set(FOUNTAIN.x + Math.cos(u.a + u.p * 2) * r, 2.0 + u.p * 4.5 + Math.sin(t * 2 + u.a) * 0.15, FOUNTAIN.z + Math.sin(u.a + u.p * 2) * r); b.scale.setScalar(Math.sin(u.p * Math.PI) + 0.05); }
      drones.forEach((d, i) => { const a = t * 0.3 + i * 1.25; d.position.set(Math.cos(a) * 8, 26 + Math.sin(t + i) * 3, Math.sin(a) * 8); });
      for (const d of dust) { const u = d.userData; u.y = (u.y + dt * u.s * 0.2) % S0.h; d.position.set(0.15 + Math.cos(u.a + t * 0.1) * u.r * (0.6 + u.y / S0.h * 0.5), u.y, 0.25 + Math.sin(u.a + t * 0.1) * u.r * 0.6); }
      if (rain.visible) { const p = rain.geometry.attributes.position; for (let i = 0; i < p.count; i += 2) { let y = p.getY(i) - dt * 26; if (y < 0) y += 22; p.setY(i, y); p.setY(i + 1, y - 0.7); } p.needsUpdate = true; }
      pigeon.position.x = 0.8 + Math.sin(t * 0.4) * 0.6;
      for (const ty of toys) if (ty.t > 0) { ty.t -= dt; const k = ty.t; if (ty.kind === 'frame') ty.obj.rotation.z = Math.sin(k * 14) * k * 0.2; else if (ty.kind === 'cog' && ty.spin) ty.spin.rotation.z += dt * 6; else if (ty.kind === 'soup') ty.lid.position.y = 1.2 + Math.abs(Math.sin(k * 6)) * 0.4 * k; else if (ty.kind === 'lantern') ty.obj.rotation.z = Math.sin(k * 8) * k * 0.25; else ty.obj.rotation.y = Math.sin(k * 10) * k * 0.15; } } };
  let markName = o.stamp || 'cog';
  return api;
}

// ---- drawings ----------------------------------------------------------------------------------------------------------------------------
// the digital clock: figures in soft mint on a dark panel, in seven-segment style
function drawClock(x, w, h, text) { x.fillStyle = '#121822'; x.fillRect(0, 0, w, h); x.strokeStyle = '#3a4456'; x.lineWidth = h * 0.05; x.strokeRect(0, 0, w, h);
  const glyphs = { '0': 'abcdef', '1': 'bc', '2': 'abged', '3': 'abgcd', '4': 'fgbc', '5': 'afgcd', '6': 'afgedc', '7': 'abc', '8': 'abcdefg', '9': 'abcdfg' };
  const cw = h * 0.42, ch = h * 0.7, th = h * 0.085, gap = h * 0.12; const chars = text.split(''); const total = chars.reduce((a, c) => a + (c === ':' ? h * 0.16 : cw) + gap, -gap); let cx = (w - total) / 2; const top = (h - ch) / 2;
  const seg = (c, on) => { x.fillStyle = on ? '#9ff6e4' : 'rgba(159,246,228,0.07)'; x.shadowColor = on ? '#5fe3c4' : 'transparent'; x.shadowBlur = on ? h * 0.12 : 0;
    const L = { a: [th, 0, cw - 2 * th, th], d: [th, ch - th, cw - 2 * th, th], g: [th, ch / 2 - th / 2, cw - 2 * th, th], f: [0, th, th, ch / 2 - th * 1.2], b: [cw - th, th, th, ch / 2 - th * 1.2], e: [0, ch / 2 + th * 0.2, th, ch / 2 - th * 1.2], c: [cw - th, ch / 2 + th * 0.2, th, ch / 2 - th * 1.2] }[c]; x.fillRect(cx + L[0], top + L[1], L[2], L[3]); };
  for (const c of chars) { if (c === ':') { x.fillStyle = '#9ff6e4'; x.shadowColor = '#5fe3c4'; x.shadowBlur = h * 0.12; for (const y of [0.35, 0.65]) x.fillRect(cx + h * 0.03, top + ch * y - th / 2, th, th); cx += h * 0.16 + gap; continue; }
    for (const sg of 'abcdefg') seg(sg, (glyphs[c] || '').includes(sg)); cx += cw + gap; } x.shadowBlur = 0; }
function drawChildFlag(x, w, h, hex, stamp) { x.fillStyle = hex; x.fillRect(0, 0, w, h); if (stamp) { x.fillStyle = '#fbf3e4'; x.beginPath(); x.arc(w / 2, h / 2, h * 0.36, 0, 7); x.fill(); drawStamp(x, stamp, w / 2, h / 2, h * 0.27, hex); } }
// the chalk drawing of the tower and its stairs on the shed's chalkboard
function drawChalkTower(x, w, h) { x.fillStyle = '#2f3b36'; x.fillRect(0, 0, w, h); x.strokeStyle = '#6e4a2e'; x.lineWidth = w * 0.03; x.strokeRect(0, 0, w, h); x.strokeStyle = 'rgba(240,244,236,0.85)'; x.lineWidth = w * 0.012; x.lineCap = 'round';
  const L = w * 0.18, R = w * 0.62, B = h * 0.9, Tp = h * 0.18; x.strokeRect(L, Tp, R - L, B - Tp); x.beginPath(); x.ellipse((L + R) / 2, Tp - h * 0.06, (R - L) * 0.4, h * 0.06, 0, 0, 7); x.stroke();
  x.beginPath(); x.moveTo((L + R) / 2, B); x.lineTo(R + w * 0.12, B - (B - Tp) / 3); x.lineTo((L + R) / 2, B - 2 * (B - Tp) / 3); x.lineTo(R + w * 0.12, Tp); x.stroke(); x.beginPath(); x.moveTo(L + w * 0.05, Tp + h * 0.02); x.lineTo(L - w * 0.08, Tp + h * 0.02); x.stroke(); }
// the framed drawings on the Wall of Glorious Flops: inventions that did not work, drawn in ink on paper
function drawFlop(x, w, h, i) { x.fillStyle = '#f4ecd8'; x.fillRect(0, 0, w, h); x.strokeStyle = '#26355e'; x.fillStyle = '#26355e'; x.lineWidth = w * 0.025; x.lineCap = 'round';
  const d = [() => { x.beginPath(); x.arc(w * 0.5, h * 0.5, h * 0.25, 0, 7); x.stroke(); for (let k = 0; k < 8; k++) { const a = k * 0.8; x.beginPath(); x.moveTo(w * 0.5 + Math.cos(a) * h * 0.25, h * 0.5 + Math.sin(a) * h * 0.25); x.lineTo(w * 0.5 + Math.cos(a) * h * 0.36, h * 0.5 + Math.sin(a) * h * 0.36); x.stroke(); } },
    () => { x.strokeRect(w * 0.2, h * 0.45, w * 0.5, h * 0.3); x.beginPath(); x.arc(w * 0.3, h * 0.8, h * 0.07, 0, 7); x.arc(w * 0.6, h * 0.8, h * 0.07, 0, 7); x.stroke(); x.beginPath(); x.moveTo(w * 0.7, h * 0.5); x.lineTo(w * 0.85, h * 0.2); x.stroke(); },
    () => { x.beginPath(); x.moveTo(w * 0.2, h * 0.8); x.quadraticCurveTo(w * 0.5, h * 0.05, w * 0.8, h * 0.8); x.stroke(); x.beginPath(); x.arc(w * 0.5, h * 0.35, h * 0.08, 0, 7); x.fill(); },
    () => { for (let k = 0; k < 5; k++) { x.beginPath(); x.arc(w * (0.25 + k * 0.12), h * (0.4 + (k % 2) * 0.12), h * 0.09, 0, 7); x.stroke(); } x.beginPath(); x.moveTo(w * 0.2, h * 0.8); x.lineTo(w * 0.8, h * 0.8); x.stroke(); },
    () => { x.beginPath(); x.moveTo(w * 0.3, h * 0.85); x.lineTo(w * 0.5, h * 0.15); x.lineTo(w * 0.7, h * 0.85); x.closePath(); x.stroke(); x.beginPath(); x.moveTo(w * 0.42, h * 0.55); x.lineTo(w * 0.58, h * 0.55); x.stroke(); },
    () => { x.strokeRect(w * 0.3, h * 0.2, w * 0.4, h * 0.55); x.beginPath(); x.moveTo(w * 0.3, h * 0.47); x.lineTo(w * 0.7, h * 0.47); x.stroke(); x.beginPath(); x.moveTo(w * 0.5, h * 0.75); x.lineTo(w * 0.5, h * 0.9); x.stroke(); },
    () => { x.beginPath(); x.ellipse(w * 0.5, h * 0.55, w * 0.28, h * 0.16, 0, 0, 7); x.stroke(); x.beginPath(); x.moveTo(w * 0.5, h * 0.39); x.lineTo(w * 0.5, h * 0.15); x.stroke(); x.beginPath(); x.arc(w * 0.5, h * 0.14, h * 0.05, 0, 7); x.fill(); }];
  d[i % d.length](); x.strokeStyle = '#ef6a55'; x.lineWidth = w * 0.03; x.beginPath(); x.moveTo(w * 0.12, h * 0.12); x.lineTo(w * 0.28, h * 0.28); x.moveTo(w * 0.28, h * 0.12); x.lineTo(w * 0.12, h * 0.28); x.stroke(); }
function cog(g, r, hex) { const sh = new THREE.Shape(); const n = 12; for (let i = 0; i < n * 2; i++) { const a = i / (n * 2) * Math.PI * 2, rr = i % 2 ? r * 0.8 : r; const p = [Math.cos(a) * rr, Math.sin(a) * rr]; if (i === 0) sh.moveTo(...p); else sh.lineTo(...p); } const hole = new THREE.Path(); hole.absarc(0, 0, r * 0.3, 0, Math.PI * 2, true); sh.holes.push(hole);
  const m = new THREE.Mesh(new THREE.ExtrudeGeometry(sh, { depth: 0.16, bevelEnabled: false }), M(hex, { shine: 90, specK: 0.6 })); m.position.z = -0.08; m.castShadow = true; const pv = new THREE.Group(); pv.add(m); g.add(pv); return pv; }
function whirligig(root, x, z, spinners, toys) { const g = group(root, x, 0, z); cyl(g, 0, 0, 0, 0.04, 0.05, 2.4, M('#3a3f4a')); const w = group(g, 0, 2.4, 0.08); for (let i = 0; i < 4; i++) { const b = new THREE.Mesh(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(0, 0, 0), new THREE.Vector3(0.4, 0.1, 0), new THREE.Vector3(0.18, 0.36, 0)]), M([COL.coral, COL.teal, COL.cream, COL.plum][i], { side: THREE.DoubleSide })); b.geometry.computeVertexNormals(); b.rotation.z = i * Math.PI / 2; w.add(b); }
  ball(w, 0, 0, 0.02, 0.05, M(COL.copper)); spinners.push({ obj: { rotation: { get y() { return w.rotation.z; }, set y(v) { w.rotation.z = v; } } }, speed: 2.2 + Math.random() }); toys.push({ obj: g, kind: 'whirligig' }); }
function heap(g, x, z, i) { const h = group(g, x, 0, z); const k = i % 3; if (k === 0) for (let j = 0; j < 7; j++) { const w = cyl(h, (j % 3 - 1) * 0.55, 0.1 + Math.floor(j / 3) * 0.24, (j % 2) * 0.3, 0.32, 0.32, 0.2, M('#2a2a33'), { rx: 0.08 * j }); }
  if (k === 1) for (let j = 0; j < 6; j++) cyl(h, 0, 0.12 + (j % 3) * 0.24, -0.6 + j * 0.24, 0.12, 0.12, 2.0, M(j % 2 ? COL.copper : '#9aa4b0', { shine: 70 }), { rz: Math.PI / 2 }).position.set(0, 0.12 + (j % 3) * 0.24, -0.6 + j * 0.2);
  if (k === 2) for (let j = 0; j < 5; j++) { const c = group(h, (j - 2) * 0.45, 0.4 + (j % 2) * 0.3, 0); c.rotation.x = -0.3; cog(c, 0.4, j % 2 ? COL.copper : COL.teal); } }
function brokenMachine(g, k) { const t = group(g, 0, 0.8, 0); if (k === 0) { cyl(t, 0, 0, 0, 0.3, 0.3, 0.9, M('#9aa4b0', { shine: 70 }), { rz: 0.4 }); for (const s of [-1, 1]) box(t, s * 0.4, 0.4, 0, 0.6, 0.05, 0.2, M(COL.coral), { rz: s * 0.6 }); }
  if (k === 1) { box(t, 0, 0, 0, 0.6, 0.5, 0.5, M(COL.teal, { shine: 30 })); cyl(t, 0.2, 0.5, 0, 0.05, 0.05, 0.6, M('#3a3f4a'), { rz: 0.8 }); ball(t, 0.5, 0.95, 0, 0.12, M(COL.coral)); }
  if (k === 2) { const s = new THREE.Mesh(new THREE.TorusKnotGeometry(0.25, 0.06, 40, 6), M(COL.copper, { shine: 80 })); s.position.y = 0.35; s.castShadow = true; t.add(s); } }
