// The reward pictures of stage 1 (game/PART-2-PLAN.md section 10), each built from the shared city in ../../city/. shoot.html?shot=... opens one, and
// window.shotReady is true when it has been drawn. Nothing here is loaded by the game.
import '../../../level-kit/shell.js';
import { newScene, setScene, start, QS, THREE } from '../../../level-kit/stage.js';
import { buildCity, LINES, COLOURS, shiftLens } from '../../city/city.js';
import { LINES_IN } from '../../city/layout.js';
import { M, G, AMBER, setChildColour } from '../../city/mats.js';
import { jar } from '../../city/things.js';
import { hotRockStation } from './station.js';

const shot = QS.get('shot') || 'postcard', CAM = (QS.get('cam') || '').split(',').map(Number), colour = QS.get('colour') || 'mint';
const camOf = (o) => ({ ...(CAM.length >= 6 && CAM.every(Number.isFinite) ? { eye: CAM.slice(0, 3), at: CAM.slice(3, 6), fov: CAM[6] || o.fov } : o), minAspect: 1, still: true });
// the page is ready after a number of pictures, so that the lights, the arms and the beads have all reached their places
const ready = (frames) => { let n = 0; const f = () => { if (++n > frames) window.shotReady = true; else requestAnimationFrame(f); }; requestAnimationFrame(f); };
const WARM = 40;   // the small steps of time that are played before the first picture is drawn
const warm = (s) => { for (let i = 0; i < WARM; i++) s.tick(20 + i * 0.1, 0.1); };

// ---- the postcard, "the lights are on": Canal Square at 19:24, everything lit, nine jars, the Old Engine cold -------------------------------------
function postcard() {
  const v = camOf({ eye: [8, 2.4, 19], at: [13, 6.5, -12], fov: 50 }), s = newScene(100, { haze: 0.002 }); Object.assign(s, v);
  const city = buildCity(s, { hour: 19.4, colour, jars: 9, lit: 1, walkers: true, trams: 'run', people: ['amara', 'parentA', 'parentB', 'olderChild', 'youngerChild'], centre: [13, 0], shadowHalf: 60, alive: false });
  city.setEngine(0); city.setTurbineGlow(1); city.setWind(0.6); for (const n of Object.keys(LINES)) city.flow(n, n === 'engine' ? 0 : LINES_IN.includes(n) ? 8 : 5);
  // the five people stand across the lower left; the square's bench (6.5, 13) is in front of Amara's legs, and the family stands to the right of it
  const P = city.people, put = (p, x, z, turn = 0) => { p.at(x, 0, z).face(Math.atan2(v.eye[0] - x, v.eye[2] - z) + turn).smile(1e4); p.look([v.eye[0], 2, v.eye[2]]); };
  put(P.amara, 7.0, 12.1, 0.55); put(P.olderChild, 8.35, 12.8, 0.1); put(P.youngerChild, 9.15, 13.1, -0.05); put(P.parentA, 10.0, 12.2, -0.2); put(P.parentB, 11.0, 12.0, -0.35);
  P.olderChild.cheer(1e4); P.youngerChild.cheer(1e4); city.pigeons.root.visible = false;
  // Amara holds the keeper's lantern up in her left hand; the lantern hangs straight down from it
  s.tick = (t, dt) => { city.tick(t, dt); const [LA] = P.amara.arms; LA.rotation.x = -2.5; LA.rotation.z = -0.4; P.amara.lantern.rotation.set(2.5, 0, 0); };
  setScene(s); warm(s); start(); ready(8); }

// ---- the cover: the city map's own camera at 19:36, the city lit to four tenths, one jar and the Old Engine running ---------------------------------
function cover() {
  const s = newScene(100, { haze: 0.002 }); Object.assign(s, camOf({ eye: [40, 55, 100], at: [-12, 10, -6], fov: 44 }));
  const city = buildCity(s, { hour: 19.6, colour, jars: 1, lit: 0.4, trams: 'run', centre: [0, 0], shadowHalf: 100, alive: false }); city.setEngine(1); city.flow('engine', 6, 'engine');
  s.tick = (t, dt) => city.tick(t, dt); setScene(s); warm(s); start(); ready(8); }

// ---- the fact: a cutaway of the ground, with the hot rock far below, the station on the grass and two small houses that it lights ----------------------
function fact() {
  const s = newScene(40, { haze: 0.002 }); { const v = camOf({ eye: [0, 6, 46], at: [0, -2, 0], fov: 30 }); Object.assign(s, v, { camera: shiftLens(v) }); }   // the shifted lens keeps the pipes upright
  const city = buildCity(s, { hour: 10, colour, people: false, walkers: false, trams: 'none', land: false, clouds: false, centre: [0, 0], shadowHalf: 26, alive: false }); city.root.visible = false;
  const g = new THREE.Group(); s.g.add(g); const add = (geo, mat, x, y, z, sh = true) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = m.receiveShadow = sh; g.add(m); return m; }, B = (x, y, z, w, h, d, mat, sh) => add(new THREE.BoxGeometry(w, h, d), mat, x, y + h / 2, z, sh);
  const W = 36, D = 12, FR = D / 2;
  // grass, and the three layers of the cut face
  B(0, -0.35, 0, W, 0.35, D, M('#79b356')); B(0, -2, 0, W, 1.65, D, M('#7a5233')); B(0, -6, 0, W, 4, D, M('#b9b5ac')); B(0, -14, 0, W, 8, D, G('#ff7a3a', 1));   // the hot rock goes on below the picture's edge
  // small stones in the soil, seams in the rock and brighter streaks in the hot rock, all lying in the cut face
  const face = (x, y, w, h, mat) => B(x, y, FR + 0.02, w, h, 0.06, mat, false), rnd = (i, k) => { const v = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453; return v - Math.floor(v); };
  for (let i = 0; i < 26; i++) face(-17.3 + rnd(i, 1) * 34.6, -1.85 + rnd(i, 2) * 1.3, 0.25 + rnd(i, 3) * 0.4, 0.16, M(rnd(i, 4) > 0.5 ? '#9a7048' : '#5f3f27'));
  for (let i = 0; i < 24; i++) face(-16.5 + rnd(i, 5) * 33, -5.7 + rnd(i, 6) * 3.3, 1 + rnd(i, 7) * 2, 0.14, M(rnd(i, 8) > 0.5 ? '#a39f96' : '#cbc8c0'));
  for (let i = 0; i < 26; i++) face(-16.5 + rnd(i, 9) * 33, -9.7 + rnd(i, 10) * 3.3, 0.8 + rnd(i, 11) * 2, 0.2, G(rnd(i, 12) > 0.45 ? '#ffb25c' : '#e2521f', 1));
  // the station at the left third, and its two pipes down the cut face: blue water goes down, and orange hot water comes up
  const st = hotRockStation(g); st.root.position.set(-7.5, 0, 1.2);
  const BLUE = M('#3f8fe0'), ORANGE = M('#ff8a2a'), pipe = (x, mat) => { const m = add(new THREE.CylinderGeometry(0.25, 0.25, 9.2, 18), mat, x, -3.9, FR + 0.28); const top = add(new THREE.CylinderGeometry(0.25, 0.25, 2.6, 18), mat, x, 0.62, FR - 1.0); top.rotation.x = Math.PI / 2; add(new THREE.SphereGeometry(0.27, 18, 14), mat, x, 0.66, FR + 0.28); add(new THREE.SphereGeometry(0.3, 18, 14), mat, x, -8.5, FR + 0.28); return m; };
  const xb = -11, xo = -7.2; pipe(xb, BLUE); pipe(xo, ORANGE);
  // five flat pale chevrons beside the orange pipe, pointing up
  const sh = new THREE.Shape(); sh.moveTo(-0.62, -0.42); sh.lineTo(0, 0.2); sh.lineTo(0.62, -0.42); sh.lineTo(0.62, -0.02); sh.lineTo(0, 0.6); sh.lineTo(-0.62, -0.02); sh.closePath();
  for (let i = 0; i < 5; i++) add(new THREE.ShapeGeometry(sh), new THREE.MeshBasicMaterial({ color: '#fff3dc' }), xo + 1.4, -8.3 + i * 1.55, FR + 0.12, false);
  // the line of light to two small houses with lit windows
  const y = 3.2, x0 = -2.9, x1 = 12, z = 1.2, line = add(new THREE.CylinderGeometry(0.1, 0.1, x1 - x0, 10), new THREE.MeshLambertMaterial({ color: '#cfeff2', transparent: true, opacity: 0.6 }), (x0 + x1) / 2, y, z, false); line.rotation.z = Math.PI / 2;
  for (const x of [x0 + 0.2, 1.0, 4.6]) { B(x, 0, z, 0.2, y, 0.2, M('#b8683a')); B(x, y - 0.05, z, 0.45, 0.2, 0.45, M('#b8683a')); }
  for (let x = x0 + 0.7; x < 5.4; x += 0.95) add(new THREE.SphereGeometry(0.24, 16, 12), G(COLOURS.mint, 1), x, y, z, false); for (const x of [9.7]) add(new THREE.SphereGeometry(0.24, 16, 12), G(COLOURS.mint, 1), x, y, z, false);
  const house = (x, wall, roof) => { B(x, 0, z, 3.6, 3.7, 3.6, M(wall)); B(x, 3.7, z, 4, 0.5, 4, M(roof)); B(x, 4.2, z, 2.6, 0.5, 2.6, M(roof)); B(x, 0, z + 1.82, 0.8, 1.6, 0.1, M('#8a5a2e')); for (const dx of [-1.15, 1.15]) { B(x + dx, 1.9, z + 1.82, 0.9, 1, 0.08, M('#fbf4e4')); B(x + dx, 1.99, z + 1.86, 0.72, 0.82, 0.08, G(AMBER, 1.25)); } };
  house(7.4, '#e7cfa6', '#c0633c'); house(12.0, '#dbb98a', '#5fa893');
  for (const [x, zz, h] of [[-15.6, -2.4, 3.4], [-14, 0.4, 2.4], [2.8, -3.4, 2.4], [15.4, -3, 2.8]]) { B(x, 0, zz, 0.4, h * 0.4, 0.4, M('#7a5233')); B(x, h * 0.35, zz, 1.7, h * 0.55, 1.7, M('#4f9450')); B(x, h * 0.85, zz, 1.1, h * 0.35, 1.1, M('#62a85c')); }
  s.tick = (t, dt) => { city.tick(t, dt); }; setScene(s); warm(s); start(); ready(8); }

// ---- the badge: the great brass balance, a jar of light on one pan and a small house on the other, alone on plain paper ----------------------------------
function badge() {
  const c = document.createElement('canvas'); c.id = 'badge'; document.body.append(c); const r = new THREE.WebGLRenderer({ canvas: c, antialias: true, preserveDrawingBuffer: true }); r.setPixelRatio(devicePixelRatio); r.setSize(innerWidth, innerHeight, false); r.outputColorSpace = THREE.SRGBColorSpace; r.shadowMap.enabled = true;
  const s = new THREE.Scene(); s.background = new THREE.Color('#fffdf6'); s.add(new THREE.HemisphereLight('#ffffff', '#e0c090', 2.3)); const d = new THREE.DirectionalLight('#fff3dd', 2.6); d.position.set(-4, 7, 6); d.castShadow = true; d.shadow.mapSize.set(2048, 2048); d.shadow.normalBias = 0.02; Object.assign(d.shadow.camera, { left: -3, right: 3, top: 3, bottom: -3 }); s.add(d);
  setChildColour(COLOURS.mint); const BR = M('#c8963e'), BD = M('#a87628'), mesh = (geo, mat, x, y, z, p = s) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; p.add(m); return m; }, box = (x, y, z, w, h, dd, mat, p) => mesh(new THREE.BoxGeometry(w, h, dd), mat, x, y + h / 2, z, p);
  // the foot, the post 2.4 high and the level beam 2.6 wide
  box(0, 0, 0, 1.1, 0.12, 0.7, BD); box(0, 0.12, 0, 0.8, 0.12, 0.5, BR); mesh(new THREE.CylinderGeometry(0.075, 0.1, 2.2, 20), BR, 0, 1.3, 0); mesh(new THREE.SphereGeometry(0.15, 20, 16), BD, 0, 2.5, 0); box(0, 2.24, 0, 2.6, 0.13, 0.14, BR);
  for (const sx of [-1, 1]) { const x = sx * 1.2, py = 0.72; mesh(new THREE.SphereGeometry(0.09, 16, 12), BD, x, 2.3, 0); mesh(new THREE.CylinderGeometry(0.62, 0.5, 0.1, 36), BR, x, py, 0); const rim = mesh(new THREE.TorusGeometry(0.62, 0.035, 8, 40), BD, x, py + 0.05, 0); rim.rotation.x = Math.PI / 2;
    for (const [ax, az] of [[-0.58, 0], [0.58, 0], [0, -0.58]]) { const a = new THREE.Vector3(x, 2.24, 0), b = new THREE.Vector3(x + ax, py + 0.06, az), m = mesh(new THREE.CylinderGeometry(0.018, 0.018, a.distanceTo(b), 8), BD, 0, 0, 0); m.position.copy(a).add(b).multiplyScalar(0.5); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), a.clone().sub(b).normalize()); } }
  // the jar of light, made as the city makes it and drawn 1.1 high; its light is lowered so that its colour shows without the glow of the game
  const hold = new THREE.Group(); hold.position.set(-1.2, 0.77, 0.02); hold.scale.setScalar(1.1 / 5.6); s.add(hold); const j = jar(hold, { h: 5.6, r: 1.35 }); j.set(1, true); j.setBright(0.42); j.tick(1, 0.1);
  // the small house, with two amber windows
  const h = new THREE.Group(); h.position.set(1.2, 0.77, 0.02); s.add(h); box(0, 0, 0, 0.62, 0.62, 0.5, M('#e2c08c'), h); box(0, 0.62, 0, 0.72, 0.1, 0.6, M('#b8683a'), h); box(0, 0.72, 0, 0.48, 0.1, 0.4, M('#b8683a'), h); box(0, 0.82, 0, 0.24, 0.08, 0.2, M('#b8683a'), h); for (const x of [-0.15, 0.15]) box(x, 0.24, 0.25, 0.17, 0.22, 0.02, new THREE.MeshBasicMaterial({ color: '#ffb02e' }), h);
  const v = camOf({ eye: [0, 3.1, 8.2], at: [0, 1.32, 0], fov: 30 }), k = new THREE.PerspectiveCamera(v.fov, innerWidth / innerHeight, 0.1, 100); k.position.set(...v.eye); k.lookAt(...v.at);
  r.render(s, k); requestAnimationFrame(() => { r.render(s, k); window.shotReady = true; }); }

// ---- the invitation: the child's island at night from its jetty, with three islanders on the shore (stage 2; the scene is ../../island/) ----------------------------
async function invite() { const [{ makeIsland, VIEWS }, { inviteWorld }] = await Promise.all([import('../../island/island.js'), import('../../island/sample.js')]), I = makeIsland({ colour, view: 'jetty' }), s = I.s; I.write(inviteWorld()); I.setStock(5); Object.assign(s, camOf(VIEWS.jetty));
  setScene(s); start(); for (let i = 0; i < WARM; i++) s.tick(20 + i * 0.1, 0.1); I.toShore(3, true); for (const p of I.crowd) if (p.shore) p.wave(1e4).smile(1e4); const { tick } = s; s.tick = (t, dt) => { I.setStock(5); tick(t, dt); }; ready(30); }

({ postcard, cover, fact, badge, invite })[shot]();
