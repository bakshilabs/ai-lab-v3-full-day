// Guest Pass Dash's core: the one scene with the shared house seen from above, the visitors and how they walk, the doors, the hall clock, the
// glow that shows what a band opens, the trails, the close-up window, the layer of things drawn over the picture, and small helpers.
// level.js runs the steps; passes.js holds the rules; walk.js turns the rules into paths through the house.
import '../../../level-kit/shell.js';
import { says, setTray, btn } from '../../../level-kit/shell.js';
import { newScene, setScene, start, QS, SPEED, cam, view, THREE, fit, renderer, canvas } from '../../../level-kit/stage.js';
import { buildHouse } from '../../house/house.js';
import { buildFolk } from '../../house/folk.js';
import { HOURS, PARTY, H } from '../../house/layout.js';
import { makeHat } from '../../house/hat.js';
import { makeVision } from '../../house/vision.js';
import { bubble, makeSaid } from '../../house/said.js';
import { makeAlive } from '../../house/alive.js';
import { sound, ambience } from '../../house/house-sound.js';
import { shelf } from '../../house/nook.js';
import { load } from '../../house/record.js';
import { bl, grp, P, canvasTex } from '../../house/parts.js';
import { M } from '../../house/mats.js';

export { THREE, view, cam, QS, SPEED, says, setTray, btn, canvas };
export const AT = QS.get('at') || '';
export const NEXT_WORDS = QS.get('next') || '';
const colourName = (() => { try { return QS.get('colour') || load().colour || 'teal'; } catch (e) { return 'teal'; } })();
export const COLOUR = PARTY[colourName] ? colourName : 'teal';
export const PARTY_HEX = PARTY[COLOUR];
export const W = (e, s, y = 0) => P(e, s, y);

// ---- the scene: the ground floor at 13:30 from above, the porch nearest; the camera never moves in this level --------------------------------
export const s = newScene(60);
export const house = buildHouse(s, { hour: HOURS.passes, open: 'above', colour: COLOUR });
// The camera of the house's postcard, a little further forward so that the porch and the top of the path are in the picture (QUESTIONS.md)
export const CAM = { eye: [0.4, 18.5, 28.0], at: [0.4, 0, 3.1], fov: 48 };
Object.assign(s, { eye: CAM.eye, at: CAM.at, fov: CAM.fov, still: true, minAspect: 1.7 });
export const folk = buildFolk(house.root, { colour: COLOUR });
export const hat = makeHat(view, { colour: COLOUR, n: 0 });
export const alive = makeAlive(house, folk, { sound });
export const vision = makeVision(house, s, { into: view });
export const said = makeSaid(view);
export const dev = house.devices;
s.viewH = view.clientHeight;
vision.button.dataset.instructTry = '';
// the porch's canopy is lifted away with the roof, so that the visitors under it can be seen from above
house.root.updateMatrixWorld(true);
{ const box = new THREE.Box3(), lo = W(24.7, 9.2), hi = W(29.3, 7.1); house.root.traverse((m) => { if (!m.isMesh) return; box.setFromObject(m); const c = box.getCenter(new THREE.Vector3());
  if (box.min.y > 3.2 && box.max.y < 3.8 && c.x > lo.x && c.x < hi.x && c.z > lo.z && c.z < hi.z) m.visible = false; });
  // the Sun Room's glass roof too, so that the guests in it can be seen (BRIEF.md: "the roof and the upper floor are lifted away")
  const a = W(18, 35), z = W(34, 27); house.root.traverse((m) => { if (!m.isMesh || !m.visible) return; box.setFromObject(m); const c = box.getCenter(new THREE.Vector3());
    if (box.min.y > H.f0 + 2.6 && c.x > a.x && c.x < z.x && c.z > a.z && c.z < z.z) m.visible = false; }); }
// the house's own 3D rings are hidden: this level draws its rings over the picture, where they can be pressed
for (const x of Object.values(dev)) if (x.ring) x.ring.visible = false;

// ---- sound -------------------------------------------------------------------------------------------------------------------------------
export function snd(name, ...a) { try { if (sound[name]) sound[name](...a); } catch (e) { /* sound is a nicety */ } }
let AC = null; const ac = () => { try { return AC || (AC = new (window.AudioContext || window.webkitAudioContext)()); } catch (e) { return null; } };
// a few small sounds this level needs that the house does not make: the doorbell's two notes, a dull knock, an owl, the stair lights' ripple, bedsprings
export function tone(f, at = 0, d = 0.2, v = 0.06, type = 'sine', slide = 0) { const c = ac(); if (!c) return; const o = c.createOscillator(), g = c.createGain(), t = c.currentTime + at;
  o.type = type; o.frequency.setValueAtTime(f, t); if (slide) o.frequency.linearRampToValueAtTime(f + slide, t + d); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + 0.015); g.gain.exponentialRampToValueAtTime(0.0008, t + d); o.connect(g).connect(c.destination); o.start(t); o.stop(t + d + 0.05); }
export const SFX = {
  doorbell: () => { tone(988, 0, 0.7, 0.09, 'triangle'); tone(784, 0.36, 0.9, 0.09, 'triangle'); },
  knock: () => { tone(110, 0, 0.12, 0.16, 'triangle', -30); tone(105, 0.18, 0.12, 0.14, 'triangle', -30); },
  owl: () => { tone(420, 0, 0.35, 0.05, 'sine', -60); tone(400, 0.5, 0.6, 0.05, 'sine', -80); },
  ripple: () => { for (let i = 0; i < 8; i++) tone(1400 + i * 120, i * 0.06, 0.12, 0.02, 'sine'); },
  springs: () => { for (let i = 0; i < 4; i++) tone(500 + (i % 2) * 180, i * 0.14, 0.12, 0.05, 'triangle', 220); },
  wheels: () => tone(140, 0, 0.5, 0.03, 'sawtooth', 20), buzz: () => tone(240, 0, 0.5, 0.025, 'sawtooth', 30),
  step: (k = 0) => tone(160 + k * 30, 0, 0.05, 0.03, 'triangle', -40), stick: () => tone(900, 0, 0.04, 0.03, 'square'),
  piano: (n = 0) => tone([262, 330, 392, 523, 440, 349][n % 6], 0, 0.6, 0.06, 'triangle'),
};

// ---- the layer of things drawn over the picture ------------------------------------------------------------------------------------------
export const layer = document.createElement('div'); layer.className = 'gp-layer'; view.append(layer);
export const trailsSvg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); trailsSvg.classList.add('gp-trails'); layer.append(trailsSvg);
export const el = (tag, cls, html = '') => { const e = document.createElement(tag); if (cls) e.className = cls; if (html) e.innerHTML = html; return e; };
// a world point on the view, in the view's pixels
export function scr(p) { if (!p) return null; const v = p.clone().project(cam); if (v.z > 1 || v.z < -1) return null; return [(v.x + 1) / 2 * view.clientWidth, (1 - v.y) / 2 * view.clientHeight]; }
export function pagePt(p) { const q = scr(p); if (!q) return null; const r = view.getBoundingClientRect(); return [r.left + q[0], r.top + q[1]]; }

// ---- the people and the two machines who visit ----------------------------------------------------------------------------------------------
// Every visitor is drawn a third larger than the people of the house's other levels, with a head half as large again, so that from above they are
// people and not dots (BRIEF.md, "The three things most likely to go wrong"; QUESTIONS.md)
export const BIG = 1.7, HEAD = 1.5;
const people = { dot: ['dot'], mabel: ['mabel'], cousins: ['pia', 'leo'], okoro: ['okoro'], juno: ['juno'], teddy: ['teddy'] };
export const V = {};
for (const [id, list] of Object.entries(people)) V[id] = { id, figs: list.map((k) => folk[k]), machine: false };
V.trolley = { id: 'trolley', figs: [], root: dev.trolley.root, machine: true };
V.pop = { id: 'pop', figs: [], root: dev.pop.root, machine: true };
for (const f of [folk.dot, folk.mabel, folk.pia, folk.leo, folk.okoro, folk.juno, folk.teddy]) { f.root.scale.setScalar(BIG); f.bigHead(HEAD); }
dev.trolley.root.scale.setScalar(1.15); dev.pop.root.scale.setScalar(1.25);
// each visitor's place on the plan [east, south], height above the ground floor, and the way it faces
for (const v of Object.values(V)) Object.assign(v, { e: 0, s: 0, y: 0, ang: 0, moving: false, shown: false, phase: Math.random() * 6 });
export function place(id, e, sv, y = null, ang = null) { const v = V[id]; v.e = e; v.s = sv; if (y !== null) v.y = y; if (ang !== null) v.ang = ang; apply(v); }
export function show(id, on = true) { const v = V[id]; v.shown = on; if (v.machine) v.root.visible = on; else v.figs.forEach((f) => f.show(on)); }
export const faceCam = (id) => { const v = V[id], p = W(v.e, v.s); return Math.atan2(s.eye[0] - p.x, s.eye[2] - p.z); };
function apply(v) {
  if (v.machine) { const p = W(v.e, v.s, v.id === 'pop' ? 2.3 + v.y : H.f0 - 0.3 + v.y); v.root.position.copy(v.root.parent.worldToLocal(p.clone())); v.root.rotation.y = v.ang; return; }
  if (v.figs.length === 2) { const dx = Math.cos(v.ang) * 0.5, dz = -Math.sin(v.ang) * 0.5; v.figs[0].atPlan(v.e - dx, v.s + dz, 0, v.y); v.figs[1].atPlan(v.e + dx, v.s - dz, 0, v.y); v.figs.forEach((f) => f.face(v.ang)); return; }
  v.figs[0].atPlan(v.e, v.s, 0, v.y).face(v.ang);
}
// the world point of a visitor's head (or middle, for the machines)
export function headOf(id) { const v = V[id];
  if (v.machine) { const q = new THREE.Vector3(); v.root.getWorldPosition(q); q.y += v.id === 'trolley' ? 2.1 * 1.15 : 0.1; return q; }
  const q = new THREE.Vector3(), r = new THREE.Vector3(); v.figs[0].head.getWorldPosition(q); if (v.figs[1]) { v.figs[1].head.getWorldPosition(r); q.lerp(r, 0.5); } return q; }
export function feetOf(id) { const v = V[id]; return W(v.e, v.s, v.machine && id === 'pop' ? 2.3 + v.y : H.f0 + v.y); }
// a walk: legs and arms swing while a person moves; a still person keeps the pose they were given
export function stride(v, dt) {
  if (v.machine) return; v.phase += dt * (v.id === 'cousins' ? 14 : v.id === 'mabel' ? 7 : 10);
  for (const f of v.figs) { if (!f.root.visible) continue;
    if (v.moving) { const a = Math.sin(v.phase) * 0.55; f.legs[0].rotation.x = a; f.legs[1].rotation.x = -a; if (f.poseName === 'stand' || f.poseName === 'run') { f.arms[0].rotation.x = -a * 0.7; f.arms[1].rotation.x = a * 0.7; } }
    else if (f.legs[0].rotation.x !== 0 && f.poseName !== 'sit' && f.poseName !== 'tiptoe') { f.legs[0].rotation.x *= 0.7; f.legs[1].rotation.x *= 0.7; if (Math.abs(f.legs[0].rotation.x) < 0.01) { f.legs[0].rotation.x = 0; f.legs[1].rotation.x = 0; f.pose(f.poseName); } } }
}
export const poseAll = (id, pose, expr) => { for (const f of V[id].figs) { if (pose) f.pose(pose); if (expr) f.expr(expr); } };

// ---- the doors: this level hangs a leaf in each doorway of the ground floor, as low as the cut walls, so that a door can swing open ahead of a
// band that opens it and stay shut for one that does not. The bookcase is the house's own.
export const DOORS = {
  hl: { e: 22, s: 11.2, along: 's', w: 1.6 }, hk: { e: 32, s: 14, along: 's', w: 1.8 }, lg: { e: 17, s: 18, along: 'e', w: 1.6 }, hb: { e: 25, s: 18, along: 'e', w: 1.6 },
  kp: { e: 33.1, s: 18, along: 'e', w: 1.5 }, kg: { e: 40, s: 18, along: 'e', w: 1.6 }, gb: { e: 20, s: 22, along: 's', w: 1.6 }, bp: { e: 28, s: 22, along: 's', w: 1.6 },
};
const wood = M('#b58250'), knob = M('#c9a24a');
for (const d of Object.values(DOORS)) {
  const hinge = grp(house.floor0), leaf = grp(hinge), hp = d.along === 'e' ? W(d.e - d.w / 2 + 0.05, d.s, H.f0) : W(d.e, d.s - d.w / 2 + 0.05, H.f0);
  hinge.position.copy(house.floor0.worldToLocal(hp.clone())); hinge.rotation.y = d.along === 'e' ? 0 : -Math.PI / 2;
  bl(leaf, (d.w - 0.1) / 2, 0, 0, d.w - 0.1, 1.18, 0.07, wood); bl(leaf, d.w - 0.3, 0.7, 0.06, 0.1, 0.1, 0.06, knob, { shadow: false });
  Object.assign(d, { hinge, base: hinge.rotation.y, k: 0, goal: 0 });
}
house.slideBookcase(0, 0);
export const bookcase = { k: 0, goal: 0 };
// the front door is the house's own leaf; shut here until the child opens it
const frontBase = house.frontDoor ? house.frontDoor.rotation.y : 0; export const front = { k: 0, goal: 0 };
function doorTick(dt) {
  for (const d of Object.values(DOORS)) { d.k += Math.max(-dt * 3, Math.min(dt * 3, d.goal - d.k)); d.hinge.rotation.y = d.base + (d.along === 'e' ? -1 : 1) * d.k * 1.5; }
  bookcase.k += Math.max(-dt * 1.6, Math.min(dt * 1.6, bookcase.goal - bookcase.k)); house.slideBookcase(bookcase.k, 0);
  front.k += Math.max(-dt * 2.5, Math.min(dt * 2.5, front.goal - front.k)); if (house.frontDoor) house.frontDoor.rotation.y = frontBase * front.k;
}

// ---- the hall's digital clock, drawn large on the wall behind the hall table, leaning towards the camera so that it can be read from above -------
let clockText = '';
const clockTex = canvasTex(512, 180, () => {});
const clockMesh = new THREE.Mesh(new THREE.PlaneGeometry(2.9, 1.02), new THREE.MeshBasicMaterial({ map: clockTex, toneMapped: false }));
clockMesh.position.copy(W(30.55, 17.72, H.f0 + 1.45)); clockMesh.rotation.x = -0.75; house.root.add(clockMesh);
export function setClock(text, night = false) { if (text === clockText) return; clockText = text; const c = clockTex.image, x = c.getContext('2d');
  x.fillStyle = '#3a2a20'; x.fillRect(0, 0, 512, 180); x.fillStyle = night ? '#0d1530' : '#13202e'; x.fillRect(12, 12, 488, 156);
  x.fillStyle = night ? '#ffcf86' : '#9feff4'; x.font = '800 128px ui-monospace, Menlo, monospace'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(text, 256, 96); clockTex.needsUpdate = true; }
setClock('13:30');
export const clockAt = (min) => { const h = Math.floor(min / 60) % 24, m = Math.floor(min % 60); return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`; };

// ---- the glow that shows what a held band would open: a soft wash in the party colour over each room's floor (never yellow) --------------------
const ROOM_R = { hall: [22, 32, 9, 18], living: [12, 22, 9, 18], kitchen: [32, 42, 9, 18], guest: [12, 20, 18, 27], library: [20, 28, 18, 27], pantry: [28, 34, 18, 27], garage: [34, 42, 18, 27],
  sun: [18, 34, 27, 35], upstairs: [22.4, 24.5, 11.6, 17.4], garden: [43, 52, 10, 22] };
const glows = {};
for (const [id, r] of Object.entries(ROOM_R)) { const [e0, e1, s0, s1] = r, m = new THREE.Mesh(new THREE.PlaneGeometry(e1 - e0 - 0.3, s1 - s0 - 0.3), new THREE.MeshBasicMaterial({ color: PARTY_HEX, transparent: true, opacity: 0, depthWrite: false, toneMapped: false }));
  m.rotation.x = -Math.PI / 2; m.position.copy(W((e0 + e1) / 2, (s0 + s1) / 2, id === 'garden' ? 0.12 : id === 'upstairs' ? H.f0 + 1.5 : H.f0 + 0.16)); m.renderOrder = 2; house.root.add(m); glows[id] = { m, k: 0, goal: 0 }; }
export function glowRooms(list = []) { for (const [id, g] of Object.entries(glows)) g.goal = list.includes(id) ? 1 : 0; }
const glowTick = (t, dt) => { for (const g of Object.values(glows)) { g.k += Math.max(-dt * 4, Math.min(dt * 4, g.goal - g.k)); g.m.material.opacity = g.k * (0.46 + Math.sin(t * 3) * 0.05); g.m.visible = g.k > 0.01; } };

// ---- the paper wristbands on the visitors, in the party colour; a band that has run out turns grey ----------------------------------------------
export const WIDTH_K = { thin: 0.07, middle: 0.14, broad: 0.22 };
const bandMat = (grey) => new THREE.MeshLambertMaterial({ color: grey ? '#a8a8a8' : PARTY_HEX, emissive: grey ? '#000000' : PARTY_HEX, emissiveIntensity: grey ? 0 : 0.25 });
const bands3d = {};
export function wearBand(id, band, grey = false) {
  for (const m of bands3d[id] || []) m.parent && m.parent.remove(m); bands3d[id] = [];
  if (!band) return; const v = V[id], w = WIDTH_K[band.width];
  const hosts = v.machine ? [v.root] : v.figs.map((f) => f.arms[1].hand || f.arms[1]);
  for (const h of hosts) { const g = new THREE.Mesh(new THREE.CylinderGeometry(v.machine ? (id === 'trolley' ? 0.66 : 0.42) : 0.1, v.machine ? (id === 'trolley' ? 0.66 : 0.42) : 0.1, v.machine ? w * 2.2 : w, 18, 1, true), bandMat(grey));
    g.material.side = THREE.DoubleSide; if (v.machine) g.position.set(0, id === 'trolley' ? 1.55 : -0.05, 0); h.add(g); bands3d[id].push(g); }
}

// ---- the close-up window: a second small camera that always shows the face and shoulders of one visitor ------------------------------------------
export const close = (() => {
  const box = el('div', 'gp-close'), cv = document.createElement('canvas'), still = document.createElement('img'); still.hidden = true; box.append(cv, still); const cap = el('div', 'gp-close-says'); cap.hidden = true; view.append(box, cap);
  const r2 = new THREE.WebGLRenderer({ canvas: cv, antialias: true, preserveDrawingBuffer: true }); r2.outputColorSpace = THREE.SRGBColorSpace; r2.toneMapping = renderer.toneMapping; r2.shadowMap.enabled = true; r2.shadowMap.type = THREE.PCFSoftShadowMap;
  r2.setPixelRatio(2); r2.setSize(200, 200, false);
  const c2 = new THREE.PerspectiveCamera(26, 1, 0.1, 200); let who = 'juno', lastT = 0, sayFor = null;
  // the small camera stands on the line from the head to the big camera, so whatever the big camera can see of a face, this one sees too
  // PROUD-PLAN item 3c: 'sunroom' looks at the guests in the Sun Room together, from the big camera's side and high enough to look over the bookcase, faces to the window
  const aimRoom = () => { const h = W(24.0, 29.1, 1.75), d = cam.position.clone().sub(h); d.y = 0; d.normalize(); d.y = 1.15; d.normalize(); c2.fov = 62; c2.position.copy(h).addScaledVector(d, 6.4); c2.lookAt(h.x, h.y - 0.35, h.z); c2.updateProjectionMatrix(); };
  const aim = (id) => { if (id === 'sunroom') return aimRoom(); c2.fov = 26; const h = headOf(id), d = cam.position.clone().sub(h).normalize(), big = id === 'cousins' ? 1.9 : id === 'trolley' ? 1.6 : id === 'pop' ? 0.85 : 1;
    const dist = 6.2 * big; c2.position.copy(h).addScaledVector(d, dist); c2.lookAt(h.x, h.y - 0.5 * big, h.z); c2.updateProjectionMatrix(); };
  // a visitor who has gone home is shown by the picture taken of them on the porch (api.faces, filled by the level)
  const api = { el: box, faces: {}, get who() { return who; },
    focus(id) { if (id && id !== who) { who = id; if (sayFor !== id) api.say(''); } },
    draw(t) { if (t - lastT < 1 / 30) return; lastT = t; const v = V[who], f = api.faces[who], gone = !!(v && !v.shown && f);
      if (gone !== !still.hidden) still.hidden = !gone; if (gone) { if (still.dataset.k !== who) { still.dataset.k = who; still.src = f; } return; }
      try { aim(who); r2.render(s.scene, c2); } catch (e) { /* the window keeps its last picture */ } },
    snap(id) { const was = who; who = id; aim(id); r2.render(s.scene, c2); const url = cv.toDataURL('image/jpeg', 0.86); who = was; return url; },
    say(text) { cap.hidden = !text; cap.textContent = text || ''; sayFor = text ? who : null; },
  };
  return api;
})();

// ---- bubbles above heads ---------------------------------------------------------------------------------------------------------------
let bubbles = [];
export const headPx = (id) => () => { const q = scr(headOf(id)); return q ? [q[0], q[1] - 18] : null; };
export function speak(who, text, at = null) { hush(); const b = bubble(view, { who: who === 'cousins' ? 'pia' : who, text, at: at || headPx(who) }); bubbles.push(b); return b; }
export function hush() { for (const b of bubbles) b.remove(); bubbles = []; }

// ---- Florence's words held until the child's next press ---------------------------------------------------------------------------------
export function holdSay(text) { says([text]); const me = text; setTimeout(() => document.addEventListener('pointerdown', (e) => { if (e.target.closest && e.target.closest('#tray')) return; const p = document.querySelector('#say p'); if (p && p.textContent === me) says([]); }, { once: true, capture: true }), 60); }

// ---- the toys: everything a child sees answers the pointer (house/alive.js); a click on empty floor gives a small pale ring and a soft tap ---------
const ray = new THREE.Raycaster(), v2 = new THREE.Vector2(); let hovT = 0;
export const toyOff = { on: false };
const toyAt = (e) => { const r = canvas.getBoundingClientRect(); v2.set((e.clientX - r.left) / r.width * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1); ray.setFromCamera(v2, cam); const hit = ray.intersectObjects(alive.toys, true).find((h) => { let p = h.object; while (p) { if (!p.visible) return false; p = p.parent; } return true; }); return hit ? hit.object : null; };
canvas.addEventListener('pointermove', (e) => { if (toyOff.on) return; const now = performance.now(); if (now - hovT < 90) return; hovT = now; alive.hover(toyAt(e)); });
canvas.addEventListener('click', (e) => { if (toyOff.on || document.body.dataset.instruct) return; if (alive.poke(toyAt(e))) return;
  const r = view.getBoundingClientRect(), ring = el('div', 'gp-tap'); ring.style.left = `${e.clientX - r.left}px`; ring.style.top = `${e.clientY - r.top}px`; view.append(ring); setTimeout(() => ring.remove(), 600); snd('pat'); });

// ---- the record's shelf, and the hat ----------------------------------------------------------------------------------------------------
export const baseClues = () => shelf({ ...load(), passes: undefined }).length;
export function setHat(n, bump = false) { hat.set(baseClues() + n, bump); house.setShelf(baseClues() + n); }

// ---- the tick ---------------------------------------------------------------------------------------------------------------------------
export const tickers = [];
let frames = 0;
s.tick = (t, dt) => {
  const d = Math.min(dt, 0.1) * SPEED;
  house.tick(t, dt); folk.tick(t, dt); s.viewH = view.clientHeight;
  for (const x of Object.values(dev)) if (x.ring) x.ring.visible = false;
  doorTick(d); glowTick(t, d);
  for (const f of tickers) f(t, d);
  for (const v of Object.values(V)) { apply(v); stride(v, d); }
  close.draw(t);
  if (++frames === 30) window.ready = true;
};
export function go() { setScene(s); start(); ambience('afternoon'); }
// for play.mjs --eval: the scene's parts, read only
window.gp = { V, folk, house, s, cam, THREE };
export { fit };
