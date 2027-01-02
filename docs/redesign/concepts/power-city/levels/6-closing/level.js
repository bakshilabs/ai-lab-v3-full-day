// Lights On, the closing of Power City (levels/6-closing/BRIEF.md), built on the shared city (../../city/) and the level kit.
// On the Grid Hall's roof at 19:00 on the evening after the storm, the child opens the three places where the Forecaster's guess and the real shift
// parted, takes the keeper's lantern, turns to the east and sends the evening's light to the five other towns of chapter 1, and the chapter ends on the
// world map. The round pictures are drawn fresh from the shared city and the child's own record (shift.js); nothing is read from a stored image.
// The words come from the brief and from the writer's files in ../../game/; the few the brief does not give are listed in QUESTIONS.md.
import { $, ui, btn, says, setPlace, esc, setTray } from '../../../level-kit/shell.js';
import { hold } from '../../../instruct/instruct.js';
import { THREE, newScene, setScene, start, hitBox, QS, cam, view, canvas, renderer, tw, wait, SPEED, drawSky } from '../../../level-kit/stage.js';
import { beep, chime, jingle } from '../../../level-kit/sound.js';
import { buildCity } from '../../city/city.js';
import { U } from '../../city/mats.js';
// the engagement round (docs/redesign/engagement/BUILD-PLAN.md, 2.6, PC-4 and PC-8): the lantern is carried up by hand, and the six towns answer together
import { unitFor } from '../../../engage/base.js';
import { carry3d } from '../../../engage/carry.js';
import { makeBursts } from '../../../engage/burst.js';
import { wave, pulse } from '../../../engage/wave.js';
import { breath } from '../../../engage/breath.js';
import { chord } from '../../../engage/sound.js';
import '../../city/tune.js';   // the pieces follow the level's ?speed=
import { buildTowns } from './towns.js';
import { readShift } from './shift.js';
import { runDebrief, recordFor } from './debrief-pc.js';
import { buildWorld, TOWNS, wx, wz } from '../../../city-streets/journey/world.js';

// (game/PART-2-PLAN.md section 7.1) ?seg=debrief plays the three reasons, the Mission Debrief and Florence's three questions; ?seg=farewell plays the keeper's
// lantern, the five towns and the world map. Without it both play, one after the other, so that the level can be checked by itself
const SEG = QS.get('seg');
const PART = '6-closing', LEVEL = 6, NEXT = QS.get('next'), FRAMED = (() => { try { return window.parent !== window; } catch (e) { return true; } })();
setPlace({ number: 6, town: 'Power City,', level: 'Lights On', label: '' });

// ---- the record powercity.v1 ------------------------------------------------------------------------------------------------------------
const REC = 'powercity.v1';
const readRec = () => { try { const r = JSON.parse(localStorage.getItem(REC) || '{}'); return r && typeof r === 'object' && !Array.isArray(r) ? r : {}; } catch (e) { return {}; } };
const writeRec = (fn) => { try { const r = readRec(); fn(r); localStorage.setItem(REC, JSON.stringify(r)); } catch (e) { /* the level still plays */ } };
const SH = readShift(readRec()), COL = SH.colour;
document.documentElement.style.setProperty('--child', COL);
const tell = (what) => { try { if (FRAMED) window.parent.postMessage({ powerCity: what, part: PART, level: LEVEL }, '*'); } catch (e) { /* played by itself */ } };

// ---- the words of the brief ------------------------------------------------------------------------------------------------------------------
const W = {
  ribbon: ['This is your whole shift. The pale line is what the Forecaster guessed. The bright line is what really happened. Most of the time they agree. Click a place where they part.'],
  evening: 'The evening was colder than the best guess. The weather changed.',
  stadium: 'The match went on late. People did something new.',
  gauge: 'Lightning made the gauge stick. A part broke.',
  three: 'A guess made from patterns is a good guess. It can still turn out differently, for reasons like these. So a keeper gets ready, keeps something back, and keeps looking.',
  lantern: 'Amara has a keeper\'s lantern for you. Click it to take it.',
  turn: 'Power City does not only light itself. Its light lines reach every town you have built. It is evening. Send each town its light.',
  has: (name) => `${name} has its light.`,
  waiting: (n) => `${['No', 'One', 'Two', 'Three', 'Four', 'Five'][n]} ${n === 1 ? 'town is' : 'towns are'} still waiting. Click another.`,
  six: 'Six towns, and every one of them alight. You planned the land, the streets, the sky, the farm and the river, and now you keep the lights on for all of them.',
  seeMap: 'See the world map',
  chapter: 'Chapter 1 is complete. You built the future city.',
  map: 'The future city is built and running. Next, we bring it to life.',
  back: 'Back to the city map',
  count: (n) => `Towns alight: ${n} of 6`,
};
const HOURS = [17, 18, 19, 20, 21, 22, 23, 0, 1, 2, 3, 4, 5, 6];
const hh = (h) => `${h}:00`;

// ---- the counts (BUILDER-RULES.md, "Proof by a real mouse") ----------------------------------------------------------------------------------
let T0 = performance.now(); const C = { moveOn: 0, decisions: 0, longestWait: 0, firstAction: null }; let busyAt = 0;
const acted = () => { if (C.firstAction == null) C.firstAction = +((performance.now() - T0) / 1000 * SPEED).toFixed(1); };
const busy = (on) => { if (on) { if (!busyAt) busyAt = performance.now(); } else if (busyAt) { C.longestWait = Math.max(C.longestWait, +((performance.now() - busyAt) / 1000 * SPEED).toFixed(1)); busyAt = 0; } };
const decide = (what) => { C.decisions++; pc.log.push(what); acted(); };
const moveOn = (what) => { C.moveOn++; pc.log.push(what); acted(); };
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), sm = (k) => { k = clamp(k); return k * k * (3 - 2 * k); };
let sayNow = []; const say = (...ps) => { sayNow = ps.flat().filter(Boolean); says(sayNow); $('say').classList.remove('lift'); void $('say').offsetWidth; $('say').classList.add('lift'); };

// ---- the scene: the shared city from the Grid Hall's roof, at 19:00 the evening after the storm --------------------------------------------------
// Both views stand at one point on the roof beside the beacon (QUESTIONS.md 1). The fields of view are the brief's, kept for a picture 16 wide to 9
// high: the kit's fov is the height, so each view is given the height that shows the same width in a picture three times as wide as high, and the
// kit then keeps that width at every size (minAspect 3).
const ROOF = 30.65, EYE = [11, ROOF + 1.8, -10.6], HOUR = 19.25;
const wideFov = (f169) => 2 * Math.atan(Math.tan(f169 * Math.PI / 360) * (16 / 9) / 3) * 180 / Math.PI;
// The east view stands further back, at the north-west corner of the roof, so that the family and the beacon fit at its right and the towns fill the
// rest (QUESTIONS.md 1); its height is 50 degrees (80 across at 16 by 9), narrower than the brief's 70 so that the towns are big enough.
const EYE2 = [4.6, ROOF + 3.4, -12.8];   // as if standing on the step of the Grid Hall's roof door, so that the rail is below the towns
const V1 = { yaw: Math.PI - 0.03, pitch: -0.085, fov: wideFov(55) }, V2 = { yaw: -0.245, pitch: -0.1, fov: wideFov(50) };
const atOf = (v, e = EYE) => [e[0] + Math.cos(v.yaw) * 50, e[1] + Math.tan(v.pitch) * 50, e[2] + Math.sin(v.yaw) * 50];
const polar2 = (deg, d) => [EYE2[0] + Math.cos(deg * Math.PI / 180) * d, EYE2[2] + Math.sin(deg * Math.PI / 180) * d];
const s = newScene(120);
const city = buildCity(s, { hour: HOUR, colour: COL, jars: 8, lit: 1, trams: 'run', walkers: true, people: ['amara', 'parentA', 'parentB', 'olderChild', 'youngerChild'], centre: [0, 0], shadowHalf: 90, bloomMax: 0.65 });
const snd = city.snd;
city.lightAll(1, true); city.setEngine(SH.engineUsed ? 0.14 : 0); city.setWind(0.45);
for (const n of Object.values(city.neighbours || {})) n.visible = false;   // this level draws the five towns larger (towns.js)
Object.assign(s, { eye: [...EYE], at: atOf(V1), fov: V1.fov, still: true, minAspect: 3 });
s.scene.add(cam);
const JARS_MAIN = 8;

// ---- where people stand: worked out from a place across the picture (u from -1 at the left edge to 1 at the right) and a distance -------------------
const TANH1 = Math.tan(55 / 2 * Math.PI / 180) * 16 / 9;   // the half width of the first view, as a tangent
const inView1 = (u, d) => { const a = V1.yaw + Math.atan(u * TANH1); return [EYE[0] + Math.cos(a) * d, EYE[2] + Math.sin(a) * d]; };
const onRoof = ([x, z]) => [clamp(x, 3.9, 14.1), clamp(z, -14.1, -3.9)];
const toEye = (x, z) => Math.atan2(EYE[0] - x, EYE[2] - z);
const P = city.people, AM = P.amara, F = city.forecaster, FAM = { a: P.parentA, b: P.parentB, o: P.olderChild, y: P.youngerChild };
for (const p of Object.values(P)) p.stop();
// the first view: Amara at the left, the family along the rail at the right (the younger child on a grown-up's shoulders), the cart between them
const SPOT1 = { amara: onRoof(inView1(-0.66, 5.0)), cart: onRoof(inView1(0.02, 7.6)), o: onRoof(inView1(0.6, 4.9)), a: onRoof(inView1(0.86, 6.1)), b: onRoof(inView1(0.4, 6.9)) };
const stand = (p, [x, z], look = EYE) => { p.at(x, ROOF, z).face(Math.atan2(look[0] - x, look[2] - z)); p.look(look); };
stand(AM, SPOT1.amara); AM.pose('hold'); stand(FAM.o, SPOT1.o); FAM.o.pose('hold'); stand(FAM.a, SPOT1.a); stand(FAM.b, SPOT1.b);
const shoulders = () => { const a = FAM.a.root; FAM.y.root.position.set(a.position.x, a.position.y + 1.55, a.position.z); FAM.y.face(a.rotation.y); FAM.y.pose('sit'); };
shoulders(); FAM.y.look(EYE);
F.root.position.set(SPOT1.cart[0], ROOF, SPOT1.cart[1]); F.root.rotation.y = toEye(...SPOT1.cart); F.eyeOn(1);
// the second view, east: the towns across the left two thirds, the family and Amara at the right, in front of the beacon
const SPOT2 = { o: polar2(9.5, 9.0), a: polar2(13, 9.3), b: polar2(16.5, 9.0), amara: polar2(20, 8.4) };
// the light of the beacon behind the camera, which doubles when the keeper's lantern reaches it
const beaconLight = new THREE.PointLight(new THREE.Color(COL), 0, 26, 1.4); beaconLight.position.set(city.beacon.position.x, ROOF + 2.6, city.beacon.position.z); city.root.add(beaconLight);
let beaconK = 1;
// (PROUD-PLAN round 2, item 7 = round 1, item 24) the white lamp at the bottom middle of the view of the five towns is a floodlight head of the shared
// city's stadium (found with game/probe.mjs: the stadium's merged glowing blocks). While the towns view shows, and only then, each head is covered by a
// dark block a hair larger (as Blackout Challenge does, levels/5-blackout-challenge/scene.js) and the stadium's beams are hidden; it has no pool of light
const SDp = city.places.stadium, floodCover = new THREE.Group(); city.root.add(floodCover); floodCover.visible = false;
{ const dark = new THREE.MeshBasicMaterial({ color: '#3a4256' });
  for (const [mx, mz] of [[SDp.x1 + 0.8, SDp.z1 + 0.8], [SDp.x2 - 0.8, SDp.z1 + 0.8], [SDp.x1 + 0.8, SDp.z2 - 0.8], [SDp.x2 - 0.8, SDp.z2 - 0.8]]) {
    const m = new THREE.Mesh(new THREE.BoxGeometry(2.4, 1.3, 0.5), dark); m.position.set(mx + Math.sign(SDp.x - mx) * 0.2, 16.8, mz + Math.sign(SDp.z - mz) * 0.2); m.rotation.y = Math.atan2(SDp.x - mx, SDp.z - mz); floodCover.add(m); } }
const floodBeams = []; if (city.groups.stadium) city.groups.stadium.traverse((o) => { if (o.isMesh && o.material && o.material.uniforms && o.material.uniforms.uK) floodBeams.push(o); });

// ---- the shift's ribbon: printed by the Forecaster, held out along the rail by Amara and the older child ----------------------------------------
const RIGHT1 = new THREE.Vector3(-Math.sin(V1.yaw), 0, Math.cos(V1.yaw));   // the right of the first view (north)
const RB = { y: ROOF + 0.82, h: 0.78, sag: 0.1, bow: 0.5 };
const RP0 = new THREE.Vector3(SPOT1.amara[0], RB.y, SPOT1.amara[1]).addScaledVector(RIGHT1, 0.42), RP1 = new THREE.Vector3(SPOT1.o[0], RB.y, SPOT1.o[1]).addScaledVector(RIGHT1, -0.38);
const TOCAM = new THREE.Vector3(EYE[0], 0, EYE[2]).sub(new THREE.Vector3((RP0.x + RP1.x) / 2, 0, (RP0.z + RP1.z) / 2)).normalize();
const RCV = document.createElement('canvas'); RCV.width = 2048; RCV.height = 256; const rtex = new THREE.CanvasTexture(RCV); rtex.colorSpace = THREE.SRGBColorSpace; rtex.anisotropy = 8;
const RN = 64, rgeo = new THREE.PlaneGeometry(1, 1, RN, 1), rmesh = new THREE.Mesh(rgeo, new THREE.MeshBasicMaterial({ map: rtex, transparent: true, side: THREE.DoubleSide, toneMapped: false, fog: false }));
rmesh.frustumCulled = false; city.root.add(rmesh);
// the lines on the ribbon, in jars of light from 0 to 10: the pale line is the Forecaster's guess, the bright line what really happened. They part at
// three places, by the amounts of the child's own shift: the cold evening (level 3's kept plan), the late match (2 jars, level 5) and the stuck gauge
// (the jars really there at 1:00, level 5's kept night)
const PART_AT = [{ id: 'evening', i: 2.5, w: 0.75, d: Math.max(1.5, SH.evening.guess - SH.evening.to) }, { id: 'stadium', i: 6, w: 0.42, d: 2 }, { id: 'gauge', i: 8, w: 0.42, d: Math.max(1.5, 7 - SH.gaugeTrue) }];
const base = (i) => 6.9 + 0.35 * Math.sin(i * 1.3 + 0.4);
const bright = (i) => base(i) - PART_AT.reduce((a, p) => a + p.d * Math.exp(-(((i - p.i) / p.w) ** 2)), 0);
const RX = (i) => 70 + i * (2048 - 140) / 13, RY = (v) => 184 - v * 15.5;
function drawRibbon() { const x = RCV.getContext('2d'), Wd = 2048, Hd = 256; x.clearRect(0, 0, Wd, Hd);
  x.fillStyle = 'rgba(250, 247, 238, 0.94)'; x.fillRect(0, 6, Wd, Hd - 12); x.fillStyle = '#d9d0bb'; x.fillRect(0, 6, Wd, 4); x.fillRect(0, Hd - 10, Wd, 4);
  x.fillStyle = 'rgba(160, 150, 130, .35)'; for (let k = 20; k < Wd; k += 40) { x.beginPath(); x.arc(k, 17, 3.5, 0, 7); x.arc(k, Hd - 17, 3.5, 0, 7); x.fill(); }
  // faint hour marks, and the hours in figures
  x.strokeStyle = 'rgba(120, 110, 90, .22)'; x.lineWidth = 2; for (let i = 0; i < 14; i++) { x.beginPath(); x.moveTo(RX(i), 26); x.lineTo(RX(i), 196); x.stroke(); }
  x.font = '700 40px system-ui, -apple-system, "Segoe UI", sans-serif'; x.textAlign = 'center'; x.textBaseline = 'alphabetic'; x.fillStyle = '#5c5648';
  HOURS.forEach((h, i) => x.fillText(hh(h), clamp(RX(i), 56, Wd - 56), 238));
  const path = (f) => { x.beginPath(); for (let k = 0; k <= 260; k++) { const i = k / 20; const px = RX(i), py = RY(f(i)); k ? x.lineTo(px, py) : x.moveTo(px, py); } };
  // the pale line: thinner, paper grey, a little see-through
  // the bright line: in the child's colour, thicker, with a dark edge so that it reads on the paper
  x.lineJoin = 'round'; x.lineCap = 'round'; path(bright); x.strokeStyle = '#1f2a44'; x.lineWidth = 22; x.stroke(); x.strokeStyle = COL; x.lineWidth = 14; x.stroke();
  // the pale line on top of it, in short dashes of slate grey, so that both lines can be seen where they agree
  path(base); x.setLineDash([22, 14]); x.strokeStyle = 'rgba(96, 104, 126, .9)'; x.lineWidth = 9; x.stroke(); x.setLineDash([]);
  rtex.needsUpdate = true; }
drawRibbon();
let ribbonK = 0, ribbonFlap = 0; const SLOT = (() => { const a = new THREE.Vector3(SPOT1.cart[0], RB.y, SPOT1.cart[1]), d = RP1.clone().sub(RP0); return clamp(a.clone().sub(RP0).dot(d) / d.lengthSq(), 0.1, 0.9); })();
// a point on the ribbon: f along it (0 Amara's end, 1 the older child's end), v up it (0 the bottom edge, 1 the top)
function ribbonAt(f, v, t = U.uTime.value) { const p = RP0.clone().lerp(RP1, f).addScaledVector(TOCAM, RB.bow * Math.sin(Math.PI * f));
  p.y = RB.y - RB.sag * Math.sin(Math.PI * f) + (v - 0.5) * RB.h + Math.sin(t * 2.1 + f * 9) * (0.012 + 0.05 * ribbonFlap) * Math.sin(Math.PI * f); return p; }
function placeRibbon(t) { const a = SLOT * (1 - ribbonK), b = SLOT + (1 - SLOT) * ribbonK, pos = rgeo.attributes.position, uv = rgeo.attributes.uv;
  for (let k = 0; k <= RN; k++) { const f = a + (b - a) * k / RN; for (let r = 0; r < 2; r++) { const idx = r * (RN + 1) + k, p = ribbonAt(f, r ? 0 : 1, t); pos.setXYZ(idx, p.x, p.y, p.z); uv.setXY(idx, f, r ? 0 : 1); } }
  pos.needsUpdate = true; uv.needsUpdate = true; rgeo.computeBoundingSphere(); rmesh.visible = ribbonK > 0.002; }
// where each parting is on the ribbon: at the bottom of the bright line's dip
const partPoint = (p) => ribbonAt(RX(p.i) / 2048, 1 - RY(bright(p.i)) / 256);

// ---- the keeper's lantern: small, in the child's colour, held out by Amara ------------------------------------------------------------------------
const LAN = new THREE.Group(); city.root.add(LAN); LAN.visible = false;
{ const cu = new THREE.MeshLambertMaterial({ color: '#b8683a' }), core = new THREE.MeshBasicMaterial({ color: new THREE.Color(COL).multiplyScalar(2.6) });
  const b = (x, y, z, w, h, d, m) => { const o = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); o.position.set(x, y, z); LAN.add(o); return o; };
  b(0, 0.2, 0, 0.22, 0.04, 0.22, cu); b(0, -0.12, 0, 0.24, 0.05, 0.24, cu); b(0, 0.04, 0, 0.16, 0.26, 0.16, core); for (const [x, z] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) b(x * 0.1, 0.04, z * 0.1, 0.025, 0.3, 0.025, cu); b(0, 0.27, 0, 0.03, 0.1, 0.03, cu);
  // (PC-4) the lantern is now held still in the hand, so its light is a round glow; it was a plain square before
  const gc = document.createElement('canvas'); gc.width = gc.height = 64; { const x = gc.getContext('2d'), g = x.createRadialGradient(32, 32, 4, 32, 32, 32); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.5, 'rgba(255,255,255,.35)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 64, 64); }
  const h = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(gc), color: COL, transparent: true, opacity: 0.7, depthWrite: false, blending: THREE.AdditiveBlending })); h.scale.set(0.9, 0.9, 1); LAN.add(h); LAN.userData.halo = h; }
// the keeper's lantern is the one Amara carries in her left hand: the ring sits on it, and when it is clicked hers is hidden and this one, in its place,
// rises to the beacon (QUESTIONS.md)
const AML = AM.lantern;
// (joined game, 7 Dec 2026) her lantern glared white at the bottom left of the first view: it is drawn a little smaller and its glass a little less bright
if (AML) { AML.scale.setScalar(1.15); AML.traverse((o) => { if (o.isMesh && o.material && o.material.color && Math.max(o.material.color.r, o.material.color.g, o.material.color.b) > 1) { o.material = o.material.clone(); o.material.color.multiplyScalar(0.42); } }); }
const lanAt =() => { const b = new THREE.Box3().setFromObject(AML); return b.getCenter(new THREE.Vector3()); };
LAN.scale.setScalar(1.6); LAN.userData.halo.scale.set(0.8, 0.8, 1);

// ---- the five towns, their light lines and their beads --------------------------------------------------------------------------------------------------
const TW = buildTowns(city.root, { eye: EYE2, colour: COL });
const ORDER = ['ecoTown', 'clockTower', 'skyTower', 'redBarn', 'rangerStation'];
const LINES = {}; { const copper = new THREE.MeshLambertMaterial({ color: '#4a3a34' }), postG = new THREE.CylinderGeometry(0.22, 0.3, 1, 6), beadG = new THREE.SphereGeometry(0.75, 10, 8);
  for (const T of TW.list) { const b = Math.atan2(T.lineTo[2] - EYE2[2], T.lineTo[0] - EYE2[0]), S0 = new THREE.Vector3(EYE2[0] + Math.cos(b) * 70, 5, EYE2[2] + Math.sin(b) * 70), S1 = new THREE.Vector3(...T.lineTo);
    const g = new THREE.Group(); city.root.add(g); const len = S0.distanceTo(S1), tubeM = new THREE.MeshLambertMaterial({ color: '#3a3442', emissive: new THREE.Color('#000000') });
    const tube = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, len, 8, 1, true), tubeM); tube.position.copy(S0).lerp(S1, 0.5); tube.lookAt(S1); tube.rotateX(Math.PI / 2); g.add(tube);
    const nP = Math.max(1, Math.floor(len / 11)); for (let k = 0; k <= nP; k++) { const q = S0.clone().lerp(S1, k / nP); const post = new THREE.Mesh(postG, copper); post.scale.y = 5; post.position.set(q.x, 2.5, q.z); g.add(post); }
    const N = 26, bm = new THREE.MeshBasicMaterial({ color: new THREE.Color(COL).multiplyScalar(3.2), transparent: true, depthWrite: false }), beads = new THREE.InstancedMesh(beadG, bm, N); beads.count = 0; beads.frustumCulled = false; g.add(beads);
    const st = new THREE.Sprite(new THREE.SpriteMaterial({ color: COL, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending })); st.scale.set(7, 7, 1); st.position.copy(S0); g.add(st);
    LINES[T.id] = { S0, S1, tubeM, beads, N, run: -1, flow: 0, start: st }; } }
const m4 = new THREE.Matrix4(), q0 = new THREE.Quaternion(), sc1 = new THREE.Vector3(1, 1, 1), bp = new THREE.Vector3();
function tickLines(t, dt) { for (const L of Object.values(LINES)) { let n = 0;
    if (L.run >= 0) { L.run = Math.min(1.5, L.run + dt / 3 * SPEED); const head = Math.min(1, L.run) * 1.25; for (let j = 0; j < L.N; j++) { const p = head - j * 0.03; if (p < 0 || p > 1) continue; m4.compose(bp.copy(L.S0).lerp(L.S1, p), q0, sc1.setScalar(1 - j * 0.02)); L.beads.setMatrixAt(n++, m4); }
      L.start.material.opacity = 0.9 * Math.max(0, 1 - Math.abs(L.run - 0.2) * 1.4); }
    if (L.flow > 0) for (let j = 0; j < 9; j++) { const p = (t * 0.07 + j / 9) % 1; m4.compose(bp.copy(L.S0).lerp(L.S1, p), q0, sc1.setScalar(0.85)); if (n < L.N) L.beads.setMatrixAt(n++, m4); }
    L.beads.count = n; L.beads.instanceMatrix.needsUpdate = true; L.tubeM.emissive.set('#000000').lerp(new THREE.Color(COL), 0.35 * L.flow); } }

// ---- the slow ring of light from the beacon, and the wave of light across the land ------------------------------------------------------------------
const flatRing = (y) => { const m = new THREE.Mesh(new THREE.RingGeometry(0.86, 1, 96), new THREE.MeshBasicMaterial({ color: COL, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, fog: false })); m.rotation.x = -Math.PI / 2; m.position.set(city.beacon.position.x, y, city.beacon.position.z); m.visible = false; city.root.add(m); return m; };
const RING1 = flatRing(15), WAVE = flatRing(0.6);
let ring1K = -1, waveK = -1;
function tickRings(dt) { if (ring1K >= 0) { ring1K += dt / 5 * SPEED; const k = Math.min(1, ring1K); RING1.visible = k < 1; RING1.scale.setScalar(4 + sm(k) * 170); RING1.material.opacity = 0.85 * (1 - k) * Math.min(1, k * 8); RING1.material.color.set(COL).multiplyScalar(1.6); if (ring1K > 1) ring1K = -1; }
  if (waveK >= 0) { waveK += dt / 5 * SPEED; const k = Math.min(1, waveK); WAVE.visible = k < 1; WAVE.scale.setScalar(8 + sm(k) * 300); WAVE.material.opacity = 0.75 * (1 - k) * Math.min(1, k * 6); WAVE.material.color.set(COL).multiplyScalar(1.4); if (waveK > 1) waveK = -1; } }

// ---- the stars: a few bright ones that twinkle when clicked ------------------------------------------------------------------------------------------
const STARS = []; { const tex = (() => { const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'); const g = x.createRadialGradient(32, 32, 0, 32, 32, 32); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.2, 'rgba(230,240,255,.7)'); g.addColorStop(1, 'rgba(200,220,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 64, 64); return new THREE.CanvasTexture(c); })();
  // six over the roof's west view, near its edges where the round pictures do not open, and six over the east view, above the towns' rings
  const at = [[149, 10.5, 1], [154, 13, 1], [158, 8.5, 1], [203, 12.5, 1], [207, 9, 1], [211, 10.5, 1], [-44, 9.5, 2], [-31, 11.5, 2], [-19, 10, 2], [-6, 12, 2], [6, 9.5, 2], [11, 12.5, 2]];
  for (const [deg, el, v] of at) { const a = deg * Math.PI / 180, e = el * Math.PI / 180, r = 260, o = v === 1 ? EYE : EYE2, sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, color: '#eef4ff', transparent: true, depthWrite: false, fog: false, blending: THREE.AdditiveBlending }));
    sp.position.set(o[0] + Math.cos(a) * Math.cos(e) * r, o[1] + Math.sin(e) * r, o[2] + Math.sin(a) * Math.cos(e) * r); sp.scale.setScalar(5); s.scene.add(sp); const S = { sp, tw: 0, seed: Math.random() * 9 }; STARS.push(S);
    hitBox(s, s.scene, sp.position.x, sp.position.y - 7, sp.position.z, 14, 14, 14, () => step !== 'map', () => { S.tw = 1; snd.sparkle(); }); } }

// ---- the round pictures, drawn fresh from the shared city with a second camera --------------------------------------------------------------------------
// The renderer draws the small picture into one corner of its own canvas, the corner is copied, and the stage draws the whole picture over it straight
// after, in the same moment, so the child never sees it (the way of levels/5-blackout-challenge/scene.js).
const cam2 = new THREE.PerspectiveCamera(45, 1, 0.3, 1200), vp = new THREE.Vector4(), scv = new THREE.Vector4();
function shoot(cv) { const r = renderer, pr = r.getPixelRatio(), w = Math.round(cv.width / pr), h = Math.round(cv.height / pr);
  r.getViewport(vp); r.getScissor(scv); const scOn = r.getScissorTest(); r.setRenderTarget(null); r.setViewport(0, 0, w, h); r.setScissor(0, 0, w, h); r.setScissorTest(true);
  cam2.aspect = w / h; cam2.updateProjectionMatrix(); cam2.updateMatrixWorld(); r.render(s.scene, cam2);
  const src = r.domElement; cv.getContext('2d').drawImage(src, 0, src.height - h * pr, w * pr, h * pr, 0, 0, cv.width, cv.height);
  r.setViewport(vp); r.setScissor(scv); r.setScissorTest(scOn); }
const aim = (eye, at, fov) => { cam2.position.set(...eye); cam2.fov = fov; cam2.lookAt(...at); };
const proj2 = (v, cv) => { const p = v.clone().project(cam2); return [(p.x + 1) / 2 * cv.width, (1 - p.y) / 2 * cv.height]; };
const jarPos = (k) => city.jars[k].root.getWorldPosition(new THREE.Vector3());
// each picture: draw(cv, k, t) with k the share of its 3 seconds of movement
const PICS = {
  // the Jar Hall's own view of the cold evening, with the jars falling (level 3's kept plan); the guess is drawn pale round the jars it expected
  evening(cv, k, t) { const ev = SH.evening, n = ev.from + (ev.to - ev.from) * sm(clamp((k - 0.15) / 0.8));
    aim([30.4, 2.3, -13.2], [30.4, 3.2, -4.9], 50); city.setJars(n, true); shoot(cv); city.setJars(JARS_MAIN, true);
    const x = cv.getContext('2d'); x.save(); x.setLineDash([10, 7]); x.lineWidth = 4; x.strokeStyle = 'rgba(245, 242, 232, .85)'; x.fillStyle = 'rgba(245, 242, 232, .16)';
    for (let j = 0; j < ev.guess; j++) { const c = jarPos(j), a = proj2(c.clone().add(new THREE.Vector3(-0.78, 5.9, 0)), cv), b = proj2(c.clone().add(new THREE.Vector3(0.78, -0.05, 0)), cv); if (b[0] < 0 || a[0] > cv.width) continue; x.beginPath(); x.roundRect(a[0], a[1], b[0] - a[0], b[1] - a[1], 10); x.fill(); x.stroke(); }
    x.restore(); },
  // the stadium in the rain, its floodlights blazing (if the kept night asked it to wait, they go off at the end)
  stadium(cv, k, t) { const off = SH.stadiumWaited ? sm(clamp((k - 0.72) / 0.22)) : 0, wet = U.uWet.value;
    aim([17, 9.5, -16.5], [37, 7.5, -30], 52); city.setHour(23, { storm: 0.65 }); U.uWet.value = 1; city.light('stadium', 1 - off, true); shoot(cv); city.setHour(HOUR, { storm: 0 }); U.uWet.value = wet; city.light('stadium', 1, true);
    const x = cv.getContext('2d'); x.save(); x.strokeStyle = 'rgba(200, 215, 245, .55)'; x.lineWidth = 2; for (let i = 0; i < 90; i++) { const sx = (i * 73.13 + t * 40) % cv.width, sy = (i * 151.7 + t * 520) % (cv.height + 40) - 20; x.beginPath(); x.moveTo(sx, sy); x.lineTo(sx - 6, sy + 22); x.stroke(); }
    const fl = Math.max(0, 1 - Math.abs(k - 0.35) * 14); if (fl > 0) { x.fillStyle = `rgba(235, 240, 255, ${0.55 * fl})`; x.fillRect(0, 0, cv.width, cv.height); } x.restore(); },
  // the gauge on the wall saying 10, beside the real jars (level 5's kept night: the jars really there at 1:00)
  gauge(cv, k, t) { aim([28.6, 3.0, -12.6], [33.6, 3.0, -4.9], 52); city.setJars(SH.gaugeTrue, true); shoot(cv); city.setJars(JARS_MAIN, true);
    const x = cv.getContext('2d'), Wd = cv.width; x.save(); const fl = Math.max(0, 1 - Math.abs(k - 0.12) * 10); if (fl > 0) { x.fillStyle = `rgba(235, 240, 255, ${0.6 * fl})`; x.fillRect(0, 0, Wd, Wd); }
    // a strip of wall, and the brass gauge on it with its big digital number
    x.fillStyle = 'rgba(70, 48, 30, .92)'; x.fillRect(0, 0, Wd * 0.36, Wd); const cx = Wd * 0.2, cy = Wd * 0.47, R = Wd * 0.15;
    x.fillStyle = '#c8963e'; x.beginPath(); x.arc(cx, cy, R + 8, 0, 7); x.fill(); x.fillStyle = '#1a1e2c'; x.beginPath(); x.arc(cx, cy, R, 0, 7); x.fill();
    x.strokeStyle = '#e8dcc4'; x.lineWidth = 3; for (let i = 0; i <= 10; i++) { const a = Math.PI * (0.8 + 1.4 * i / 10); x.beginPath(); x.moveTo(cx + Math.cos(a) * R * 0.78, cy + Math.sin(a) * R * 0.78); x.lineTo(cx + Math.cos(a) * R * 0.92, cy + Math.sin(a) * R * 0.92); x.stroke(); }
    const na = Math.PI * 2.2 + Math.sin(t * 31) * 0.05; x.strokeStyle = '#ff8a6a'; x.lineWidth = 4; x.beginPath(); x.moveTo(cx, cy); x.lineTo(cx + Math.cos(na) * R * 0.8, cy + Math.sin(na) * R * 0.8); x.stroke();
    x.fillStyle = '#e8f6ff'; x.font = `800 ${Math.round(R * 0.62)}px ui-monospace, Menlo, monospace`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('10', cx, cy + R * 0.42); x.restore(); },
};
for (const T of TW.list) PICS[T.id] = (cv) => { aim(T.shot.eye, T.shot.at, T.shot.fov); shoot(cv); };

// ---- the things over the picture ---------------------------------------------------------------------------------------------------------------------
const OV = document.createElement('div'); OV.id = 'ov'; view.append(OV);
const SVGNS = 'http://www.w3.org/2000/svg', THREADS = document.createElementNS(SVGNS, 'svg'); THREADS.setAttribute('style', 'position:absolute;inset:0;width:100%;height:100%;pointer-events:none;overflow:visible'); OV.append(THREADS);
const toPx = (v) => { const p = v.clone().project(cam); return [(p.x + 1) / 2 * view.clientWidth, (1 - p.y) / 2 * view.clientHeight, p.z]; };
function mkRing(big, on) { const b = document.createElement('button'); b.className = `ring${big ? ' big' : ''} gone`; b.type = 'button'; b.onclick = on; OV.append(b); return b; }
function mkName(text) { const n = document.createElement('div'); n.className = 'rname gone'; n.textContent = text; n.onclick = () => { n.classList.remove('wig'); void n.offsetWidth; n.classList.add('wig'); snd.click(); }; OV.append(n); return n; }
// a round picture with an optional sentence under it
function mkPort(kind, cap) { const el = document.createElement('div'); el.className = 'port gone'; const lens = document.createElement('div'); lens.className = 'lens'; const cv = document.createElement('canvas'); cv.width = cv.height = 300; lens.append(cv); el.append(lens);
  if (cap) { const c = document.createElement('div'); c.className = 'cap'; c.textContent = cap; el.append(c); }
  const P0 = { el, lens, cv, kind, k: -1, size: 140, open: false, thread: document.createElementNS(SVGNS, 'line') };
  P0.thread.setAttribute('stroke', 'rgba(250, 246, 236, .85)'); P0.thread.setAttribute('stroke-width', '2.5'); P0.thread.setAttribute('stroke-dasharray', '5 5'); THREADS.append(P0.thread); P0.thread.style.display = 'none';
  el.onclick = () => { if (!P0.open) return; el.classList.remove('lift'); void el.offsetWidth; el.classList.add('lift'); snd.chime(0.6); if (P0.k < 0 || P0.k >= 1) P0.k = 0; };
  OV.append(el); return P0; }

// ---- step 1 and 2: the ribbon and the three reasons ------------------------------------------------------------------------------------------------
const REASONS = PART_AT.map((p) => ({ ...p, ring: null, port: null, opened: false }));
for (const R of REASONS) { R.ring = mkRing(false, () => openReason(R)); R.ring.dataset.reason = R.id; R.port = mkPort(R.id, W[R.id]); R.port.el.dataset.reason = R.id; }
let step = 'start', openedN = 0;
function openReason(R) { if (step !== 'reasons' || R.opened) return; R.opened = true; decide(`reason ${R.id}`); openedN++; R.ring.classList.add('gone'); R.ring.blur();
  R.port.open = true; R.port.el.classList.remove('gone'); R.port.el.classList.add('open'); R.port.k = 0; snd.chime(0.4 + openedN * 0.15); beep(523 * Math.pow(2, openedN / 6), 0.14, 'triangle', 0.04);
  say(W[R.id]); if (openedN === 3) afterReasons(R); }
const waitFor = (f, max) => new Promise((res) => { const t0 = performance.now(); const go = () => { if (f() || performance.now() - t0 > max * 1000 / SPEED) res(); else requestAnimationFrame(go); }; go(); });
async function afterReasons(R) { step = 'reasonsDone'; busy(true); const me = R.port; await waitFor(() => me.k < 0 || me.k >= 1, 3.6); await wait(0.6); busy(false);
  // (BACKLOG-PLAN section 9.6) W.three stays, with one "Next", until the child goes on to the Mission Debrief
  await hold([W.three], { say: (ps) => say(...ps), tray: (els) => setTray(els), button: (l, c, fn) => btn(l, c, fn) }); setTray([]); await debriefPart(); afterQuestions(); }
// the game page is told when the questions are over; the rewards then take this page's place, and the farewell is opened after them
function afterQuestions() { tell('asked'); if (SEG === 'debrief') { step = 'asked'; say(); return; } lanternReady(); }
// (joined game, 7 Dec 2026) the Mission Debrief and Florence's three questions come after the three reasons and before the keeper's lantern
// (docs/redesign/DEBRIEF-AND-QUIZ.md, game 6). ?record=sample | poor | none and ?at=debrief | q1 | q2 | q3 are for checking only
function debriefPart(first = 0, withBoard = true) { const which = QS.get('record');
  // PROUD-PLAN item 22: when the debrief board opens, the three round pictures, their captions and their threads fade out in 0.4 seconds and do not come back
  for (const R of REASONS) { const P0 = R.port; for (const e of [P0.el, P0.thread]) { e.style.transition = 'opacity .4s ease'; e.style.opacity = '0'; }
    setTimeout(() => { P0.open = false; P0.el.classList.remove('open'); P0.el.classList.add('gone'); P0.thread.style.display = 'none'; }, 400); }
  return runDebrief({ view, say: (ps) => say(ps), onStep: (n) => { step = n; }, rec: recordFor(which, readRec()), col: COL, happened: W.three, wait, first, withBoard, onBoardDone: () => tell('debriefed'),
    keep: (quiz) => { if (!which) writeRec((r) => { r.quiz = quiz; }); },
    reward: () => { ring1K = 0; beaconK = Math.max(beaconK, 1.6); snd.chime(1); } }); }

// ---- step 3: the keeper's lantern -------------------------------------------------------------------------------------------------------------------
const LRING = mkRing(false, () => { if (!carried) takeLantern(); }); LRING.dataset.thing = 'lantern';
let lanFly = -1; const LAN_FROM = new THREE.Vector3(), LAN_TO = new THREE.Vector3(city.beacon.position.x, ROOF + 2.9, city.beacon.position.z);
function lanternReady() { step = 'lantern'; AM.pose('hold'); snd.lightOn(); say(W.lantern); setTimeout(() => { if (step === 'lantern') { LRING.classList.remove('gone'); busy(false); } }, 500 / SPEED); }
// (PC-4) a press on the lantern and a movement of the hand picks it up. It is carried at its own distance from the camera, with its light. The beacon itself stands behind the camera, so its place in the picture is
// where the lantern's own flight to it leaves the picture at the top: let go within 1.2 units of that point, or anywhere in the upper half of the picture, the lantern flies the rest of the way and everything goes on as after a click. Let go anywhere else it glides back to Amara
const CARRY = 1.2; let carried = false, lanCarry = null, lanGate = null;
const flightAt = (from, e, out = new THREE.Vector3()) => { out.copy(from).lerp(LAN_TO, e); out.y += Math.sin(Math.PI * e) * 2.2; return out; };
const atDepth = (px, py, z) => new THREE.Vector3(px / view.clientWidth * 2 - 1, 1 - py / view.clientHeight * 2, z).unproject(cam);
function gateOf(from) { let q = null; for (let e = 0; e <= 1; e += 0.01) { const p = toPx(flightAt(from, e)); if (p[2] > 1 || p[1] < 110 || p[0] < 80 || p[0] > view.clientWidth - 80) break; q = p; } return q ? atDepth(q[0], q[1], from.clone().project(cam).z) : from.clone(); }
LRING.addEventListener('pointerdown', (e) => { if (step !== 'lantern' || carried || lanCarry || e.button) return; e.preventDefault(); LRING.setPointerCapture(e.pointerId); const x0 = e.clientX, y0 = e.clientY, from = lanAt(), z = from.clone().project(cam).z, c0 = toPx(from);
  const put = (ev) => { const p = atDepth(c0[0] + ev.clientX - x0, c0[1] + ev.clientY - y0, z); lanCarry.to(p); };
  const mv = (ev) => { if (!carried) { if (Math.hypot(ev.clientX - x0, ev.clientY - y0) < 6) return; carried = true; acted(); LAN.position.copy(from); LAN.scale.setScalar(1.6); LAN.rotation.set(0, 0, 0); AML.visible = false; LAN.visible = true; lanGate = gateOf(from); snd.click();
      lanCarry = carry3d(THREE, LAN, { weight: 'normal', places: [lanGate], pullWithin: CARRY, flat: false }); LRING.classList.add('held'); } put(ev); };
  const up = async (ev) => { for (const [n, f] of [['pointermove', mv], ['pointerup', up], ['pointercancel', up]]) LRING.removeEventListener(n, f); if (!carried) return; LRING.classList.remove('held');
    const vr = view.getBoundingClientRect(), near = ev.type === 'pointerup' && (ev.clientY < vr.top + vr.height / 2 || LAN.position.distanceTo(lanGate) <= CARRY);   // anywhere in the upper half of the picture counts
    if (near) { const at = LAN.position.clone(); lanCarry.stop(); lanCarry = null; setTimeout(() => { carried = false; }, 60); takeLantern(at); return; }
    await lanCarry.miss(from); lanCarry.stop(); lanCarry = null; carried = false; if (step === 'lantern') { LAN.visible = false; AML.visible = true; } };
  LRING.addEventListener('pointermove', mv); LRING.addEventListener('pointerup', up); LRING.addEventListener('pointercancel', up); });
async function takeLantern(from = null) { if (step !== 'lantern') return; step = 'lanternGo'; moveOn('take the lantern'); LRING.classList.add('gone'); busy(true); snd.lightOn();
  // the lantern rises to the beacon behind the camera; the beacon doubles in brightness and sends one slow ring of light out over the city
  LAN_FROM.copy(from || lanAt()); LAN.rotation.set(0, 0, 0); LAN.position.copy(LAN_FROM); AML.visible = false; LAN.visible = true; lanFly = 0; await tw(1.8, (k) => { lanFly = k; }); LAN.visible = false; lanFly = -1;
  jingle(); snd.chime(1); beaconK = 2; ring1K = 0; tw(1.2, (k) => { beaconLight.intensity = 30 * Math.sin(Math.PI * Math.min(1, k * 1.2)) + 6 * k; });
  for (const p of [FAM.a, FAM.b, FAM.o, FAM.y]) p.cheer(3); AM.smile(4);
  await wait(1.0); turnEast(); }

// ---- step 4: the turn to the east, and lights on -----------------------------------------------------------------------------------------------------
async function turnEast() { step = 'turn'; say(W.turn); for (const R of REASONS) { R.port.el.classList.remove('open'); R.port.el.classList.add('gone'); R.port.thread.style.display = 'none'; R.port.open = false; }
  // the turn goes through the north (yaw from π up to just below 2π), so that the camera never passes close to the beacon, and the camera steps
  // back to the north-west corner as it turns (QUESTIONS.md 12)
  const from = { ...V1 }, to = { ...V2, yaw: V2.yaw + Math.PI * 2 }; let moved = false; AM.pose('stand'); AM.walk([[SPOT1.amara[0], SPOT1.amara[1]], [8.4, -6.2], [SPOT2.amara[0], SPOT2.amara[1]]], 2.2 * SPEED, false);
  await tw(4, (k) => { const e = sm(k), yaw = from.yaw + (to.yaw - from.yaw) * e, pitch = from.pitch + (to.pitch - from.pitch) * e, ey = EYE.map((v, i) => v + (EYE2[i] - v) * e); s.eye = ey; s.at = [ey[0] + Math.cos(yaw) * 50, ey[1] + Math.tan(pitch) * 50, ey[2] + Math.sin(yaw) * 50]; s.fov = from.fov + (to.fov - from.fov) * e; ribbonK = Math.max(0, 1 - k * 3);
    if (!moved && k > 0.45) { moved = true; for (const [key, p] of [['a', FAM.a], ['o', FAM.o], ['b', FAM.b]]) stand(p, SPOT2[key], EYE2); FAM.o.pose('stand'); shoulders(); F.root.visible = false; } });
  ribbonK = 0; AM.stop(); stand(AM, SPOT2.amara, EYE2); for (const p of Object.values(FAM)) p.look(EYE2);
  step = 'towns'; for (const T of TW.list) { T.ringEl.classList.remove('gone'); T.nameEl.classList.remove('gone'); } busy(false); counter(1); }
let litN = 0; const COUNT = document.createElement('div'); COUNT.className = 'count';
function counter(n) { COUNT.innerHTML = `${esc(W.count(n))} <i>${Array.from({ length: 6 }, (_, k) => `<b class="${k < n ? 'on' : ''}"></b>`).join('')}</i>`; COUNT.classList.remove('bump'); void COUNT.offsetWidth; COUNT.classList.add('bump'); ui({ say: sayNow, tray: [COUNT] }); }
COUNT.onclick = () => { COUNT.classList.remove('bump'); void COUNT.offsetWidth; COUNT.classList.add('bump'); snd.click(); };
for (const T of TW.list) { T.ringEl = mkRing(true, () => lightTown(T)); T.ringEl.dataset.town = T.id; T.nameEl = mkName(T.name); T.nameEl.dataset.town = T.id; T.port = mkPort(T.id, ''); T.port.el.dataset.town = T.id; T.port.size = 150; T.order = -1; }
async function lightTown(T) { if (step !== 'towns' || T.order >= 0) return; decide(`town ${T.id}`); T.order = litN++; T.ringEl.classList.add('gone'); T.ringEl.blur();
  const n = T.order, L = LINES[T.id]; L.run = 0; snd.tinkle(6); beep(392 * Math.pow(2, n / 5), 0.18, 'triangle', 0.05);
  // proud test round 1 (timing on a slow machine): the town lights when the line of light has really reached it, not after a fixed 3 seconds
  // (the line moves by frame time, which runs slower than the clock when frames are slow); 12 seconds is only a safety limit
  await Promise.all([wait(3), waitFor(() => L.run >= 1, 12)]); snd.tinkle(0); L.flow = 1; T.light(1); T.answer(); snd.lightOn(); chime(); beep([523, 587, 659, 784, 880][n], 0.5, 'sine', 0.06); T.nameEl.classList.add('lit');
  T.port.open = true; T.port.el.classList.remove('gone'); T.port.el.classList.add('open'); T.port.k = 0; T.port.size = 150; const lit = TW.list.filter((x) => x.lit).length; counter(lit + 1);
  const left = 5 - lit; say(W.has(T.name), left ? W.waiting(left) : '');
  await wait(3); T.port.size = 86; if (left === 0) sixAlight(); }

// ---- step 5: six towns alight, then the button to the world map ---------------------------------------------------------------------------------------
// (PC-8) a held breath, with nothing in Florence's band; then one pulse runs along every light line at the same time, a wash of light crosses the land from the beacon, sparks in the child's colour rise over each town, and a
// large chord sounds before the tune. The words come back after these four seconds, and the button a little later
const bursts = makeBursts(THREE, s.scene);
async function sixAlight() { if (step !== 'towns') return; step = 'six'; busy(true); ui({ say: [], tray: [] });
  await breath({ sec: 0.8 }); TW.pulse(); beaconK = 2.6; waveK = 0; city.flow('homes', 8); city.flow('ridge', 8);
  for (const p of [FAM.a, FAM.b, FAM.o, FAM.y, AM]) p.cheer(2.6);
  const B = city.beacon.position, over = (T) => T.beacon.b.getWorldPosition(new THREE.Vector3());
  await Promise.all([...TW.list.map((T) => { const L0 = LINES[T.id], mid = L0.S0.clone().lerp(L0.S1, 0.5); return pulse({ THREE, scene: s.scene, path: [L0.S0, L0.S1], sec: 1.2, colour: COL, unit: unitFor(cam, mid, view, { pulse: true }) }); }),
    wave({ from: [B.x, 0.5, B.z], sec: 1.2, notes: false, wash: { scene: s.scene, THREE, colour: COL, radius: 260 }, things: TW.list.map((T) => ({ at: T.g.position, on: () => { const q = over(T); T.shimmer(); bursts.burst('sparks', q, { size: 'l', colour: [COL, '#fff3d6'], unit: unitFor(cam, q, view, { person: 12 }) }); } })) })]);
  chord({ size: 'l' }); await wait(0.9); jingle(); snd.chime(1); await wait(1.1); say(W.six); ui({ say: sayNow, tray: [] });
  await wait(1.6); step = 'sixDone'; const b = btn(W.seeMap, 'sun', seeMap); b.dataset.go = 'map'; ui({ say: sayNow, tray: [b] }); busy(false); }

// ---- step 7: the chapter ends on the world map ------------------------------------------------------------------------------------------------------------
let MAP = null;
async function seeMap() { if (step !== 'sixDone') return; step = 'mapGo'; moveOn('see the world map'); busy(true); ui({ say: sayNow, tray: [] }); $('fade').classList.remove('gone'); $('fade').classList.add('in'); await new Promise((r) => setTimeout(r, 700));
  for (const e of OV.querySelectorAll('.ring, .rname, .port')) { e.classList.remove('open', 'lit'); e.classList.add('gone'); } for (const T of TW.list) T.port.open = false; THREADS.style.display = 'none';
  MAP = buildMap(); setScene(MAP.s); cam.far = 3000; cam.updateProjectionMatrix(); step = 'map'; $('fade').classList.remove('in'); $('fade').classList.add('gone');
  writeRec((r) => { const d = Array.isArray(r.done) ? r.done : []; if (!d.includes(LEVEL)) d.push(LEVEL); r.done = d; }); tell('end');
  jingle(); say(W.map); const t = document.createElement('div'); t.className = 'chapter'; t.textContent = W.chapter; t.onclick = () => { t.classList.remove('wig'); void t.offsetWidth; t.classList.add('wig'); snd.chime(0.8); }; OV.append(t);
  setTimeout(() => { const b = btn(NEXT || W.back, 'sun', () => { if (step !== 'map') return; step = 'left'; moveOn('back to the city map'); if (FRAMED) tell('next'); else location.reload(); }); b.dataset.go = 'back'; ui({ say: sayNow, tray: [b] }); busy(false); }, 900 / SPEED); }
// PROUD-PLAN item 23: the land is in deep dusk (haze #2a2f5e at 0.0006, sun 0.7) so that the glows and light lines are the brightest things
function buildMap() { const ms = newScene(320, { sunColour: '#ffc89a', sunPower: 0.7, lightPower: 1.05, skyLight: '#b8c4ff', groundLight: '#c8a888', haze: 0.0006, sun: [-160, 120, 60] });
  drawSky(1, 0.62); ms.scene.fog.color.set('#2a2f5e');
  const DONE = ['eco', 'roads', 'sky', 'robot', 'wild', 'power'], world = buildWorld(ms.g, { done: DONE, streets: true });   // (BACKLOG-PLAN section 3, point 2) City Streets' light line ends at its clock tower
  const at = (id) => { const t = TOWNS.find((x) => x.id === id); return new THREE.Vector3(wx(t.c[0]), 0, wz(t.c[1])); };
  // the six towns alight: a glow and a beacon in the child's colour over each, and light lines from Power City to the others
  const glowT = (() => { const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'); const g = x.createRadialGradient(32, 32, 0, 32, 32, 32); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.3, 'rgba(255,255,255,.4)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 64, 64); return new THREE.CanvasTexture(c); })();
  const beacons = [], lines = [], fest = [];
  for (const id of DONE) { const p = at(id), g = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowT, color: COL, transparent: true, opacity: 0.55, depthWrite: false, blending: THREE.AdditiveBlending, fog: false })); g.scale.set(120, 120, 1); g.position.copy(p).setY(12); ms.scene.add(g);
    const warm = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowT, color: '#ffb469', transparent: true, opacity: 0.45, depthWrite: false, blending: THREE.AdditiveBlending, fog: false })); warm.scale.set(70, 70, 1); warm.position.copy(p).setY(8); ms.scene.add(warm);
    const orb = new THREE.Mesh(new THREE.IcosahedronGeometry(4, 1), new THREE.MeshBasicMaterial({ color: new THREE.Color(COL).multiplyScalar(2.4), fog: false })); orb.position.copy(p).setY(34); ms.scene.add(orb); beacons.push({ g, orb, seed: beacons.length }); }
  const PC = at('power'); for (const id of DONE) if (id !== 'power') { const q = at(id), mid = PC.clone().lerp(q, 0.5).setY(26), curve = new THREE.QuadraticBezierCurve3(PC.clone().setY(18), mid, q.clone().setY(18));
    const m = new THREE.Mesh(new THREE.TubeGeometry(curve, 40, 1.3, 8), new THREE.MeshBasicMaterial({ color: new THREE.Color(COL).multiplyScalar(1.8), transparent: true, opacity: 0.85, fog: false })); ms.scene.add(m); lines.push({ curve, beads: [] });
    for (let j = 0; j < 6; j++) { const b = new THREE.Mesh(new THREE.SphereGeometry(2.4, 10, 8), new THREE.MeshBasicMaterial({ color: new THREE.Color(COL).multiplyScalar(3.4), fog: false })); ms.scene.add(b); lines[lines.length - 1].beads.push(b); } }
  // Festival Frenzy, the nearest land of chapter 2, shows a few coloured lights that twinkle
  { const f = at('fest'); ['#ff6fb0', '#6cc8ff', '#ffd27a', '#b79bff', '#5fe3b0', '#ff8a5a', '#9af0ff'].forEach((c, i) => { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowT, color: c, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false })); const a = i / 7 * Math.PI * 2; sp.position.set(f.x + Math.cos(a) * 14, 10 + (i % 3) * 4, f.z + Math.sin(a) * 10); sp.scale.setScalar(16); ms.scene.add(sp); fest.push({ sp, seed: i * 1.7 }); }); }
  // the camera looks down over the whole world from the south, a little to the west
  const C0 = new THREE.Vector3(-165, 0, 8); Object.assign(ms, { eye: [C0.x + 40, 330, C0.z + 300], at: [C0.x, 0, C0.z - 6], fov: 40, still: true, minAspect: 2.2, bloom: 0.75 });
  // the names of the six towns of chapter 1, and Festival Frenzy in the dusk
  const names = []; for (const t of TOWNS) { if (!DONE.includes(t.id) && t.id !== 'fest') continue; const el = document.createElement('div'); el.className = `mname ${DONE.includes(t.id) ? 'lit' : 'dusk'}`; el.textContent = t.name; el.onclick = () => { el.classList.remove('wig'); void el.offsetWidth; el.classList.add('wig'); snd.chime(0.7); }; OV.append(el); names.push({ el, p: at(t.id).setY(t.id === 'fest' ? 26 : 48) }); }
  ms.tick = (t, dt) => { U.uTime.value = t; for (const b of beacons) { const k = 0.5 + 0.5 * Math.sin(t * 1.7 + b.seed); b.g.material.opacity = 0.45 + 0.2 * k; b.orb.scale.setScalar(1 + 0.15 * k); }
    lines.forEach((L, i) => L.beads.forEach((b, j) => { b.position.copy(L.curve.getPoint((t * 0.12 + j / 6 + i * 0.1) % 1)); }));
    for (const f of fest) f.sp.material.opacity = 0.35 + 0.65 * Math.max(0, Math.sin(t * 3 + f.seed * 3));
    for (const n of names) { const [x, y, z] = toPx(n.p); n.el.style.left = `${x}px`; n.el.style.top = `${y}px`; n.el.style.display = z < 1 ? '' : 'none'; } };
  return { s: ms, world }; }

// ---- every picture -----------------------------------------------------------------------------------------------------------------------------------------
let frame = 0;
s.tick = (t, dt) => { city.tick(t, dt); TW.tick(t, dt); bursts.tick(dt); if (lanCarry) lanCarry.tick(dt); tickLines(t, dt); tickRings(dt); frame++;
  // the beacon behind the camera: doubled once the keeper's lantern reaches it
  // (in the east view the beacon stands just outside the picture, so its glow is kept soft there and does not wash over Amara)
  const east = ['towns', 'six', 'sixDone'].includes(step); city.beacon.visible = !east;
  floodCover.visible = east; for (const b of floodBeams) b.visible = !east;   // PROUD-PLAN round 2, item 7: no white lamp in the view of the towns
  // PROUD-PLAN round 2, item 7 (= round 1, item 25): Amara and the four of the family smile from the first picture of the closing to the last
  for (const p of [AM, FAM.a, FAM.b, FAM.o, FAM.y]) p.smile(1);
  // (while the camera turns it passes close to the beacon, so the beacon's glow is kept small then)
  const bu = city.beacon.userData; bu.halo.material.opacity *= beaconK * (step === 'turn' ? 0.12 : 1); bu.beamMat.uniforms.uK.value *= beaconK * (step === 'turn' ? 0.2 : 1); bu.orb.scale.setScalar(beaconK > 1 ? 1.35 : 1); beaconLight.intensity = Math.max(beaconLight.intensity * 0.995, beaconK > 1 ? 6 : 0);
  if (ribbonFlap > 0) ribbonFlap = Math.max(0, ribbonFlap - dt * 0.8); placeRibbon(t);
  if (lanFly >= 0) { const k = sm(lanFly); LAN.position.copy(LAN_FROM).lerp(LAN_TO, k); LAN.position.y += Math.sin(Math.PI * k) * 2.2; LAN.scale.setScalar(1.6 * (1 - 0.4 * k)); }
  if (LAN.visible) LAN.userData.halo.material.opacity = 0.55 + 0.2 * Math.sin(t * 3);
  for (const S of STARS) { if (S.tw > 0) S.tw = Math.max(0, S.tw - dt * 1.2); const k = 0.75 + 0.25 * Math.sin(t * (1.3 + S.seed * 0.2) + S.seed); S.sp.scale.setScalar((3.2 + 2.2 * k) * (1 + 2.2 * Math.sin(Math.PI * S.tw))); S.sp.material.opacity = 0.55 + 0.45 * k; }
  layout(t, dt); };

// the rings, names, pictures and threads follow their places in the picture every frame
function layout(t, dt) { const Wv = view.clientWidth, Hv = view.clientHeight;
  // the reasons: rings on the ribbon, round pictures above it, spread so that they never touch each other
  if (['print', 'reasons', 'reasonsDone', 'lantern', 'lanternGo'].includes(step)) {
    const top = toPx(ribbonAt(0.5, 1))[1], pts = REASONS.map((R) => toPx(partPoint(R)));
    REASONS.forEach((R, i) => { R.ring.style.left = `${pts[i][0]}px`; R.ring.style.top = `${pts[i][1]}px`; });
    // the pictures keep between Amara's face at the left and the family's faces at the right, and grow smaller if the space is narrow
    const head = (p) => { const v = p.root.getWorldPosition(new THREE.Vector3()); v.y += 1.75 * p.k; return toPx(v)[0]; };
    const lo = head(AM) + 0.05 * Wv, hi = Math.min(head(FAM.o), head(FAM.b), head(FAM.a)) - 0.04 * Wv;
    const gap = Math.max(150, Math.min(Math.max(clamp(Math.round(Hv * 0.27), 112, 150) + 70, 200), (hi - lo) / 3)), L = clamp(Math.min(Math.round(Hv * 0.27), gap - 64), 96, 150), xs = pts.map((p) => p[0]);
    for (let it = 0; it < 20; it++) { for (let i = 0; i + 1 < 3; i++) { const d = xs[i + 1] - xs[i]; if (d < gap) { const m = (gap - d) / 2; xs[i] -= m; xs[i + 1] += m; } } for (let i = 0; i < 3; i++) xs[i] = clamp(xs[i], Math.max(gap / 2 + 6, lo + gap / 2), Math.min(Wv - gap / 2 - 6, hi - gap / 2)); }
    REASONS.forEach((R, i) => { const P0 = R.port; P0.lens.style.width = P0.lens.style.height = `${L}px`; P0.el.style.width = `${gap - 16}px`; const h = P0.el.offsetHeight || L + 60, y0 = Math.max(54, top - 14 - h);
      P0.el.style.left = `${xs[i] - (gap - 16) / 2}px`; P0.el.style.top = `${y0}px`; if (P0.open) { P0.thread.style.display = ''; P0.thread.setAttribute('x1', xs[i]); P0.thread.setAttribute('y1', y0 + h); P0.thread.setAttribute('x2', pts[i][0]); P0.thread.setAttribute('y2', pts[i][1] - 30); } }); }
  if (step === 'lantern' || step === 'lanternGo') { const [x, y] = toPx(LAN.visible ? LAN.position : lanAt()); LRING.style.left = `${x}px`; LRING.style.top = `${y}px`; }
  // the towns: a ring over each, its name beside it, and its round picture above it once it is lit
  if (['towns', 'six', 'sixDone', 'turn'].includes(step)) for (const T of TW.list) { const [x, y] = toPx(new THREE.Vector3(...T.ring)); T.ringEl.style.left = `${x}px`; T.ringEl.style.top = `${y}px`;
    T.nameEl.style.left = `${clamp(x - T.nameEl.offsetWidth / 2, 6, Wv - 6 - T.nameEl.offsetWidth)}px`; T.nameEl.style.top = `${y + 42}px`;
    const P0 = T.port, cur = parseFloat(P0.lens.style.width) || P0.size, sz = cur + (P0.size - cur) * Math.min(1, dt * 6); P0.lens.style.width = P0.lens.style.height = `${sz}px`; P0.el.style.left = `${x - sz / 2 - 5}px`; P0.el.style.top = `${Math.max(74, y - 44 - sz)}px`; }
  // the round pictures move while they open, and the small town pictures stay alive (one each few frames)
  const all = [...REASONS.map((R) => R.port), ...TW.list.map((T) => T.port)];
  for (const P0 of all) { if (!P0.open) continue; if (P0.k >= 0 && P0.k < 1) { P0.k = Math.min(1, P0.k + dt / 3 * SPEED); PICS[P0.kind](P0.cv, P0.k, t); } }
  const small = TW.list.filter((T) => T.port.open && T.port.k >= 1); if (small.length && frame % 4 === 0) { const T = small[(frame / 4) % small.length | 0]; PICS[T.id](T.port.cv, 1, t); } }

// ---- the pointer on the towns: a lit town's lights shimmer; a dark one gives a soft click ------------------------------------------------------------------
{ const ray = new THREE.Raycaster(), v2 = new THREE.Vector2(); const townAt = (e) => { const r = canvas.getBoundingClientRect(); v2.set((e.clientX - r.left) / r.width * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1); ray.setFromCamera(v2, cam); let best = null, bd = 1e9; for (const T of TW.list) for (const m of T.hit) { const h = ray.intersectObject(m, false)[0]; if (h && h.distance < bd) { bd = h.distance; best = T; } } return best; };
  let lastMove = 0; canvas.addEventListener('pointermove', (e) => { if (step === 'map' || performance.now() - lastMove < 80) return; lastMove = performance.now(); const T = townAt(e); if (T && T.lit && T.shim < 0.2) T.shimmer(); });
  canvas.addEventListener('click', (e) => { if (step === 'map' || step === 'left') return; const T = townAt(e); if (T) { T.shimmer(); if (T.lit) snd.chime(0.5 + 0.1 * T.order); else snd.click(); } }); }
// the ribbon is a toy: clicked, it flutters and the Forecaster ticks
{ const mid = RP0.clone().lerp(RP1, 0.5); hitBox(s, city.root, mid.x, RB.y - RB.h / 2, mid.z, 1.4, RB.h * 0.9, Math.abs(RP1.z - RP0.z) - 1.6, () => ribbonK > 0.9 && step !== 'map', () => { ribbonFlap = 1; snd.tick(); }); }
$('flo').addEventListener('click', () => { $('flo').classList.remove('hop'); void $('flo').offsetWidth; $('flo').classList.add('hop'); snd.hello(); });

// ---- the start: the Forecaster prints, and the ribbon is held out -------------------------------------------------------------------------------------------
async function begin() { T0 = performance.now(); step = 'print'; busy(true); say(W.ribbon); ui({ say: sayNow, tray: [] });
  setTimeout(() => $('fade').classList.add('gone'), 300); await wait(0.6); snd.tick();
  if (F.print) F.print(1.2, 2.4); const ticker = setInterval(() => snd.tick(), 260); await tw(2.6, (k) => { ribbonK = sm(k); }); clearInterval(ticker); ribbonK = 1;
  step = 'reasons'; for (const R of REASONS) R.ring.classList.remove('gone'); busy(false); }

// ---- for the play script only: where things are and what happened (it never calls the level's functions) ----------------------------------------------------------
const pc = window.pc = { ready: false, log: [], counts: C, get step() { return step; }, gate: () => { const r = canvas.getBoundingClientRect(), p = toPx(gateOf(lanAt())); return [r.left + p[0], r.top + p[1]]; }, say: () => sayNow.join(' '), record: () => { try { return localStorage.getItem(REC) || ''; } catch (e) { return ''; } }, shift: SH,
  lit: () => TW.list.filter((T) => T.lit).map((T) => T.id), order: () => TW.list.filter((T) => T.order >= 0).sort((a, b) => a.order - b.order).map((T) => T.id),
  opened: () => REASONS.filter((R) => R.opened).map((R) => R.id),
  pick(x, y) { const r = canvas.getBoundingClientRect(), ray = new THREE.Raycaster(); ray.setFromCamera(new THREE.Vector2((x - r.left) / r.width * 2 - 1, -((y - r.top) / r.height) * 2 + 1), cam); ray.camera = cam; ray.params.Points = { threshold: 3 }; ray.params.Line = { threshold: 1 };
    return ray.intersectObjects(s.scene.children, true).slice(0, 4).map((h) => { const n = []; let o = h.object; while (o) { n.push(`${o.type}:${o.name || ''}`); o = o.parent; } return `${h.distance.toFixed(0)} ${n.slice(0, 4).join(' < ')} ${JSON.stringify(h.object.position.toArray().map((v) => +v.toFixed(1)))}`; }); },
  townBoxes() { const o = {}; for (const T of TW.list) { const b = new THREE.Box3(); for (const m of T.hit) b.expandByObject(m); const xs = []; for (const x of [b.min.x, b.max.x]) for (const y of [b.min.y, b.max.y]) for (const z of [b.min.z, b.max.z]) xs.push(toPx(new THREE.Vector3(x, y, z))[0]); o[T.id] = Math.round(Math.max(...xs) - Math.min(...xs)); } return o; },
  where(name) { const r = canvas.getBoundingClientRect(), at = (v) => { const p = toPx(v); return [r.left + p[0], r.top + p[1]]; };
    if (P[name]) { const p = P[name].root.getWorldPosition(new THREE.Vector3()); p.y += 1.6 * P[name].k; return at(p); }
    if (name === 'forecaster') return at(F.root.getWorldPosition(new THREE.Vector3()).add(new THREE.Vector3(0, 2.6, 0)));
    if (name === 'ribbon') return at(ribbonAt(0.33, 0.25)); if (name.startsWith('star')) return at(STARS[+name.slice(4)].sp.position);
    if (name.startsWith('town:')) { const T = TW.byId(name.slice(5)); return at(T.g.position.clone().add(new THREE.Vector3(0, 6, 0))); } return null; },
  faces() { const r = canvas.getBoundingClientRect(); return ['amara', 'parentA', 'olderChild', 'parentB', 'youngerChild'].map((n) => { const p = P[n].root.getWorldPosition(new THREE.Vector3()); p.y += 1.75 * P[n].k; const q = toPx(p); return [n, r.left + q[0], r.top + q[1], q[2] < 1]; }); } };

// a quick way into a later step, for building only (?at=reasons | lantern | towns | lit | map). The play script never uses it for its proof.
const AT = QS.get('at');
setScene(s); start();
requestAnimationFrame(async () => { pc.ready = true;
  // the farewell, and the questions of a child who left during them, begin on the roof with the ribbon held out and nothing else of the three reasons
  if (SEG === 'farewell' || (SEG === 'debrief' && AT === 'q1')) { ribbonK = 1; setTimeout(() => $('fade').classList.add('gone'), 300); if (SEG === 'farewell') { ui({ say: [], tray: [] }); lanternReady(); } else { await debriefPart(0, false); afterQuestions(); } return; }
  if (!AT) { begin(); return; }
  $('fade').classList.add('gone'); ribbonK = 1; step = 'reasons'; for (const R of REASONS) { R.opened = true; R.port.open = true; R.port.el.classList.remove('gone'); R.port.k = 0; } openedN = 3;
  if (AT === 'reasons') { say(W.three); return; }
  if (AT === 'debrief' || /^q[123]$/.test(AT)) { await debriefPart(AT === 'debrief' ? 0 : +AT[1] - 1, AT === 'debrief'); afterQuestions(); return; }
  if (AT === 'lantern') { lanternReady(); return; }
  for (const R of REASONS) { R.port.el.classList.remove('open'); R.port.el.classList.add('gone'); R.port.open = false; } ribbonK = 0; s.eye = [...EYE2]; s.at = atOf(V2, EYE2); s.fov = V2.fov; for (const [key, p] of [['a', FAM.a], ['o', FAM.o], ['b', FAM.b], ['amara', AM]]) stand(p, SPOT2[key], EYE2); FAM.o.pose('stand'); AM.pose('stand'); shoulders(); F.root.visible = false; AML.visible = false; beaconK = 2;
  step = 'towns'; for (const T of TW.list) { T.ringEl.classList.remove('gone'); T.nameEl.classList.remove('gone'); } counter(1); say(W.turn);
  if (AT === 'towns') return; for (const id of ORDER) lightTown(TW.byId(id));
  if (AT === 'lit') return; if (AT === 'map') { await waitFor(() => step === 'sixDone', 30); seeMap(); } });
