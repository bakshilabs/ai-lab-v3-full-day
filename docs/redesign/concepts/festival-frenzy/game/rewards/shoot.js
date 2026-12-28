// The reward pictures of stage 1 (../PART-2-PLAN.md section 10), built from the shared ground (../../ground/) and the finale's place
// (../../levels/6-finale/scene.js). shoot.html?shot=... opens one, and window.shotReady is true when it has been drawn. Nothing here is loaded by the game.
import '../../../level-kit/shell.js';
import { setScene, start, QS, cam, THREE, newScene } from '../../../level-kit/stage.js';
import { buildGround } from '../../ground/ground.js';
import { CAMERAS, cellX, cellZ, VIOLET, TEAL, CORAL } from '../../ground/layout.js';
import { named } from '../../ground/folk.js';
import { tipBot } from '../../ground/tipbot.js';
import { crowdPlan, buildCrowd } from '../../ground/crowd.js';
import { M, group, slab, cyl, ball, box } from '../../ground/mats.js';
import { buildPlace, droneShow } from '../../levels/6-finale/scene.js';

const shot = QS.get('shot') || 'postcard', CAM = (QS.get('cam') || '').split(',').map(Number);
const camOf = (o) => (CAM.length >= 6 && CAM.every(Number.isFinite) ? { eye: CAM.slice(0, 3), at: CAM.slice(3, 6), fov: CAM[6] || o.fov } : o);
const ready = (frames = 6) => { let n = 0; const f = () => { if (++n > frames) window.shotReady = true; else requestAnimationFrame(f); }; requestAnimationFrame(f); };
const up = (deg) => Math.tan(deg * Math.PI / 180) * 10;

// ---- the postcard, "your emblem over your festival": the finale's place at 21:30 when the show has ended -----------------------------------------
function postcard() {
  const emblem = QS.get('emblem') || 'kite', s = newScene(40, { haze: 0 }), P = buildPlace(s, { emblem, look: { wrenPot: true, boHelmet: true } }), { ground, R, people, tip, crumbs } = P, show = droneShow(ground, R, emblem);
  const back = +(QS.get('back') || 0), tilt = +(QS.get('tilt') || 22), v = camOf({ eye: [0, 1.35, -2 + back], at: [0, 1.35 + up(tilt), -12 + back], fov: 60 });
  Object.assign(s, { ...v, minAspect: 1 });
  // as in the finale, no string of bunting or lanterns crosses the picture: the strings over the Long Walk stand behind the camera, and the strings round
  // the front of the plaza are lower than the stage's roof
  const MOVE = (x, y, z) => (Math.abs(x) < 3.39 && y < 4.3 && z > -11.7 && z < 0.6 ? [0, 0, 18] : z > -10.4 && z < -7.2 && Math.abs(x) < 17 && y > 3.0 ? [0, -1.4, 0] : null);
  { const b = ground.bunting, inst = b.inst, set0 = b.set.bind(b), m4 = new THREE.Matrix4(), q = new THREE.Vector3();
    b.set = (t, wind) => { set0(t, wind); for (let i = 0; i < inst.count; i++) { inst.getMatrixAt(i, m4); q.setFromMatrixPosition(m4); const d = MOVE(q.x, q.y, q.z); if (d) { m4.elements[12] += d[0]; m4.elements[13] += d[1]; m4.elements[14] += d[2]; inst.setMatrixAt(i, m4); } } inst.instanceMatrix.needsUpdate = true; }; b.set(0, 1);
    R.traverse((o) => { if (!o.isLine || !o.geometry.attributes.position) return; const a = o.geometry.attributes.position, mid = new THREE.Vector3().fromBufferAttribute(a, Math.floor(a.count / 2)), d = MOVE(mid.x, mid.y, mid.z); if (d) o.position.set(...d); });
    for (const l of ground.lanterns) { const d = MOVE(l.position.x, l.position.y + 0.35, l.position.z); if (d) l.position.set(l.position.x + d[0], l.position.y + d[1], l.position.z + d[2]); } }
  show.go(); show.hang(); show.late(1);
  people.marlo.pose('clipboard'); people.bo.pose('stand'); for (const n of ['marlo', 'pia', 'tariq', 'wren', 'ines', 'bo']) { const p = people[n], q = p.root.position; p.face(Math.atan2(v.eye[0] - q.x, v.eye[2] - q.z)); p.look([...v.eye]); p.feel('grin'); }
  people.pia.pose('up'); people.tariq.pose('up'); tip.face(Math.atan2(v.eye[0] - tip.root.position.x, v.eye[2] - tip.root.position.z));
  let n = 0; s.tick = (t, dt) => { ground.tick(t, dt); show.tick(dt); for (const m of P.moving) if (m.tick) m.tick(m === tip ? n++ * 0.02 : t, m === tip ? 0.02 : dt); }; void crumbs;   // Tip's own time is slow, so that no picture catches a blink
  setScene(s); start(); ready(14); }

// ---- the cover: the festival ground's home camera at 14:30, with the crowd and Tip, and no banners --------------------------------------------------
function cover() {
  const s = newScene(40, { haze: 0 }), ground = buildGround(s, { hour: 14.5, emblem: 'kite' }), R = ground.root; ground.lookout.clock('14:30');
  Object.assign(s, { ...camOf({ eye: [...CAMERAS.home.eye], at: [...CAMERAS.home.at], fov: CAMERAS.home.fov }), minAspect: 1 });
  const tip = tipBot(R, { emblem: 'kite', jars: { music: 3, games: 2, food: 2, sport: 2, making: 2 } }); tip.at(cellX(10) - 1.5, 0, cellZ(13)); tip.face(Math.PI * 0.1);
  const crowd = buildCrowd(R, crowdPlan(110, { skip: ['tentSpur'] }), { THREE, scale: 1, band: '#3fe0d0', clear: [CAMERAS.home.eye[0], CAMERAS.home.eye[2], 0] });
  s.tick = (t, dt) => { ground.tick(t, dt); tip.tick(t, dt); crowd.tick(t, dt); }; setScene(s); start(); ready(); }

// ---- the fact: Luna Loop's song becomes a fingerprint --------------------------------------------------------------------------------------------------
function plain(colour, build) {   // a scene of its own: a plain floor and wall with one soft light, drawn on a canvas that covers the page
  const c = document.createElement('canvas'); c.id = 'badge'; document.body.append(c); const r = new THREE.WebGLRenderer({ canvas: c, antialias: true, preserveDrawingBuffer: true }); r.setPixelRatio(devicePixelRatio); r.setSize(innerWidth, innerHeight, false); r.outputColorSpace = THREE.SRGBColorSpace; r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFSoftShadowMap;
  const s = new THREE.Scene(); s.background = new THREE.Color(colour); const v = camOf(build(s)), k = new THREE.PerspectiveCamera(v.fov, innerWidth / innerHeight, 0.1, 200); k.position.set(...v.eye); k.lookAt(...v.at);
  r.render(s, k); requestAnimationFrame(() => { r.render(s, k); window.shotReady = true; }); }
const lights = (s, sky, ground, k, sun) => { s.add(new THREE.HemisphereLight(sky, ground, k)); const d = new THREE.DirectionalLight('#fff3dd', sun); d.position.set(-5, 9, 9); d.castShadow = true; d.shadow.mapSize.set(2048, 2048); d.shadow.normalBias = 0.03; Object.assign(d.shadow.camera, { left: -9, right: 9, top: 9, bottom: -9 }); s.add(d); };
const fact = () => plain('#33205e', (s) => {
  lights(s, '#ffffff', '#b9a6d8', 1.7, 2.2); slab(s, 0, -0.2, 0, 40, 0.2, 14, M('#f6ecd6')); box(s, 0, 7, -2.2, 40, 16, 0.2, M('#3a2468'));
  const LX = -2.85, luna = named(s, 'luna'); luna.at(LX, 0, 0); luna.face(0.35); luna.feel('grin'); luna.pose('stand'); for (let i = 0; i < 60; i++) luna.tick(i / 30, 1 / 30);
  // her microphone on its stand
  const mic = group(s, LX + 0.62, 0, 0.62); cyl(mic, 0, 0.03, 0, 0.24, 0.26, 0.06, M('#2a2f3c'), 24); cyl(mic, 0, 0.72, 0, 0.03, 0.03, 1.36, M('#8a93a3'), 10); const h = group(mic, 0, 1.42, 0); h.rotation.set(0.5, 0, 0.35); cyl(h, 0, 0, 0, 0.055, 0.04, 0.26, M('#2a2f3c'), 14); ball(h, 0, 0.17, 0, 0.11, M('#b9c0cc'), 18);
  const COL = [VIOLET, TEAL, CORAL], glow = (c, k = 0.35) => M(c === VIOLET ? '#9a6df0' : c, { emissive: [c === VIOLET ? '#9a6df0' : c, k] });
  // the wave is a row of fourteen upright bars from the microphone, and the print is seven arcs, one inside another and open at the bottom. The last five bars
  // are the left feet of the five outer arcs: each rises out of the row, bends to its own ridge and goes over the top to the other side
  const HT = [0.42, 0.74, 1.12, 0.66, 1.42, 0.92, 1.6, 1.06, 0.62, 1.3, 1.12, 0.94, 0.72, 0.5], X0 = LX + 1.55, Y0 = 1.35, PX = 2.6, PY = 1.95, Z = 0;
  for (let i = 0; i < 9; i++) { const b = new THREE.Mesh(new THREE.CapsuleGeometry(0.09, HT[i] - 0.18, 6, 14), glow(COL[i % 3])); b.position.set(X0 + i * 0.28, Y0, Z); b.castShadow = true; s.add(b); }
  for (let i = 0; i < 7; i++) { const rx = 1.3 - i * 0.19, ry = rx * 1.08, bar = i < 5, pts = [], m = glow(COL[(bar ? i + 9 : i + 9) % 3]), a0 = bar ? Math.PI : Math.PI * 1.5 - 0.75;
    if (bar) { const x = X0 + (9 + i) * 0.28; for (const y of [Y0 - HT[9 + i] / 2, Y0 - HT[9 + i] / 4, Y0]) pts.push(new THREE.Vector3(x, y, Z)); }
    const a1 = -Math.PI / 2 + 0.75; for (let k = bar ? 1 : 0; k <= 50; k++) { const a = a0 + (a1 - a0) * k / 50; pts.push(new THREE.Vector3(PX + Math.cos(a) * rx, PY + Math.sin(a) * ry, Z)); }
    const tube = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, false, 'centripetal'), 140, 0.072, 12, false), m); tube.castShadow = true; s.add(tube); for (const e of [pts[0], pts.at(-1)]) ball(s, e.x, e.y, e.z, 0.072, m, 14); }
  return { eye: [0, 2.6, 9.2], at: [0, 1.6, 0], fov: 38 }; });

// ---- the badge: Tip with its jars, alone on plain paper -----------------------------------------------------------------------------------------------------
const badge = () => plain('#fffdf6', (s) => { lights(s, '#ffffff', '#e8d9c0', 2.0, 2.3);
  const tip = tipBot(s, { emblem: 'kite', jars: { music: 3, games: 5, food: 2, sport: 4, making: 1 } }); tip.face(0); tip.eyes(-0.7, 0.1); for (let i = 0; i < 40; i++) tip.tick(i / 30, 1 / 30);
  return { eye: [-1.6, 1.55, 6.8], at: [0.06, 1.14, 0], fov: 25 }; });

({ postcard, cover, fact, badge })[shot]();
