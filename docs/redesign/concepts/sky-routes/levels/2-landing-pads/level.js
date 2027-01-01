// Landing Pads (step 2 of Sky Routes), built from BRIEF.md in this folder on the shared town and the level kit.
// The child drags three landing pads on to a model of the town, sends the parcels to each pad, and sees what happened.
// Every word a child reads is copied from the brief, and all of them are placeholders. Small choices the brief did not make are in QUESTIONS.md.
import { $, ui, says, setStep, setTray, setPlace, btn, esc, MARK } from '../../../level-kit/shell.js';
import { THREE, newScene, setScene, start, tw, wait, plate, cam, canvas, view, QS, SPEED, ease, project } from '../../../level-kit/stage.js';
import * as stage from '../../../level-kit/stage.js';
import { skyPress, lure } from '../../press/press.js';
import { heldBreath, bright } from '../../district/tune.js';
import { blk, group, patTex } from '../../../level-kit/blocks.js';
import { beep, chime, jingle } from '../../../level-kit/sound.js';
import { buildDistrict, districtLook, applyLook } from '../../district/district.js';
import { drone, pad, child, LOOKS, flyTo, fleetColour } from '../../district/craft.js';
import { inPlot, kindAt, groundAt, COLS, ROWS, SQ, POINTS } from '../../district/layout.js';
import * as SKY from '../../district/sky-sound.js';
const { bell, alert: alertSound, flap, whoosh } = SKY;
import * as Mo from './model.js';
import { glass, found } from '../../../discovery/discovery.js';
import { DISCOVERIES } from '../../district/discoveries.js';
import { speakable } from '../../../explorer/speak.js';

const PART = '2-landing-pads', KEY = 'skyroutes.v1';
setPlace({ number: 3, town: 'Sky Routes', level: 'Landing Pads', label: 'This is a trial level. Its words are placeholders.' });

// ---- the record ------------------------------------------------------------------------------------------------------------------------------
const readRec = () => { try { const r = JSON.parse(localStorage.getItem(KEY) || '{}'); return r && typeof r === 'object' && !Array.isArray(r) ? r : {}; } catch (e) { return {}; } };
let colour = 'orange'; try { const c = readRec().colour; if (typeof c === 'string' && ['orange', 'teal', 'pink', 'purple'].includes(c)) colour = c; } catch (e) { /* the ready-made colour */ }
const writePads = (p, market) => { try { const r = readRec(); r.pads = [...p]; if (market) r.padsMarket = true; else delete r.padsMarket; localStorage.setItem(KEY, JSON.stringify(r)); } catch (e) { /* the level still plays */ } };

// ---- the counts for the lessons (DIRECTION.md section 8b) ------------------------------------------------------------------------------------
const counts = { moveOn: 0, decisions: 0, longestWait: 0, firstAction: 0 };
// market: market day is on for the rest of the visit; mk: the table on show is market day's (an earlier try of an ordinary day keeps its own walks)
const S = { market: false, mk: false, step: 'place', pads: [], seqN: 0, tries: [], shown: -1, held: null, sel: null, locked: false, saidFaster: false, clockMin: 0, sentAt: 0, tt: 0 };
window.sky = { get step() { return S.step; }, record: () => { try { return localStorage.getItem(KEY) || ''; } catch (e) { return ''; } }, counts, spot: (n) => spot(n), get tries() { return S.tries.map((t) => t.sites); } };

// ---- the table: the town as a planning model ----------------------------------------------------------------------------------------------
const look = districtLook({ time: 12, view: 'high' });
const s = newScene(108, look); applyLook(s, look, { centre: [-3, -3], half: 108 }); s.still = true;
const town = buildDistrict(s.g, { hour: 12, minute: 0, people: false, pads: [], colour, stops: true, traffic: false });   // the table model has no traffic: the cars drove off the board's edge over the dark floor (decision 7)
const V = new THREE.Vector3();
// The table: everything outside the plot goes (the land round it, the far hills, the clouds and the squares of the ground picture outside the oval),
// and a plinth, a board of pale wood with a darker rim, and a dark floor come in. It gives back the parts that the dive of "Your pads are built" moves.
function makeTable(tn, parent) {
  const outer = [];
  for (const m of [...tn.group.children]) {
    const p = m.geometry && m.geometry.parameters; if (m.isMesh && p && m.geometry.type === 'BoxGeometry' && (p.width >= 600 || p.depth >= 600)) { m.visible = false; outer.push(m); }
    if (m.isGroup && Math.hypot(m.position.x, m.position.z) > 200) { m.visible = false; outer.push(m); }
    if (m.isMesh && p && m.geometry.type === 'PlaneGeometry' && p.width === COLS * SQ && p.height === ROWS * SQ && m.material.map) {
      const cv = m.material.map.image, x = cv.getContext('2d'), PX = cv.width / COLS; for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) if (!inPlot(c, r)) x.clearRect(c * PX, r * PX, PX, PX); m.material.map.needsUpdate = true; }
  }
  for (const m of outer) m.userData.y0 = m.position.y;
  const clouds = tn.clouds.list.map((c) => c.p); for (const c of clouds) c.visible = false;
  // the plinth: the edge of the model, 0.6 deep, under every square of the plot except the lake
  const cells = []; for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) if (inPlot(c, r) && kindAt(c, r) !== 'water') cells.push([c, r]);
  const im = new THREE.InstancedMesh(new THREE.BoxGeometry(SQ, 0.58, SQ), new THREE.MeshLambertMaterial({ color: '#6c9c4c' }), cells.length), mm = new THREE.Matrix4();
  cells.forEach(([c, r], k) => { mm.makeTranslation((c - 14) * SQ, -0.6 + 0.29, (r - 11) * SQ); im.setMatrixAt(k, mm); }); im.receiveShadow = true; parent.add(im);
  // the board of pale wood with its darker rim, an oval round the plot (QUESTIONS.md 1), lit like a model: a warm pool of light in the middle, darker towards the rim
  const board = new THREE.Group(); parent.add(board);
  const rim = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 2, 96), new THREE.MeshLambertMaterial({ color: '#b98a55' })); rim.scale.set(90, 1, 72); rim.position.set(-3, -1.6, 0); rim.receiveShadow = true; board.add(rim);
  const wood = patTex('board').clone(); wood.wrapS = wood.wrapT = THREE.RepeatWrapping; wood.repeat.set(26, 20); wood.needsUpdate = true;
  const top = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 0.2, 96), new THREE.MeshLambertMaterial({ color: '#d9b98a', map: wood })); top.scale.set(88, 1, 70); top.position.set(-3, -0.69, 0); top.receiveShadow = true; board.add(top);
  const shade = new THREE.Mesh(new THREE.CircleGeometry(1, 96), new THREE.MeshBasicMaterial({ map: radial([[0, 'rgba(40,24,8,0)'], [0.62, 'rgba(40,24,8,0)'], [1, 'rgba(40,24,8,0.42)']]), transparent: true, depthWrite: false }));
  shade.rotation.x = -Math.PI / 2; shade.scale.set(90, 72, 1); shade.position.set(-3, -0.57, 0); shade.renderOrder = 1; board.add(shade);
  // the room at the top of the Sky Tower (the director's decision 1 after the review): the board lies on a wide wooden table; behind it a wall with a wide window
  // that shows the sky and the town; warm light comes in from the left. Everything of the room fades as the dive of "Your pads are built" begins.
  const room = makeRoom(parent);
  return { outer, clouds, board, floors: room.fade, room };
}
function makeRoom(parent) {
  const g = new THREE.Group(); parent.add(g); const fade = [];
  const mat = (o) => { const m = new THREE.MeshLambertMaterial({ transparent: true, fog: false, ...o }); return m; };
  const box = (w, h, d, x, y, z, m, cast = false) => { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); b.position.set(x, y, z); b.receiveShadow = true; b.castShadow = cast; g.add(b); fade.push(b); return b; };
  const grain = patTex('board').clone(); grain.wrapS = grain.wrapT = THREE.RepeatWrapping; grain.repeat.set(30, 22); grain.needsUpdate = true;
  // the table: a top of quiet mid-brown wood, a little wider than the board, on four thick legs; its top is 32 units above the floor.
  // Round 3 (the director's decision 2): the room's orange is toned down a step, so that the model is the brightest and most colourful thing
  const top = mat({ color: '#94785e', map: grain }); box(230, 5, 204, -3, -5.1, -2, top); box(234, 2.2, 208, -3, -2.9, -2, mat({ color: '#7c6350' }));
  for (const [x, z] of [[-111, -98], [105, -98], [-111, 94], [105, 94]]) box(9, 19, 9, x, -16, z, mat({ color: '#6c5646' }));   /* round 3: a table at the people's waist height */
  // the floor of the room: long pale boards
  const fl = patTex('board').clone(); fl.wrapS = fl.wrapT = THREE.RepeatWrapping; fl.repeat.set(40, 40); fl.needsUpdate = true;
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(1600, 1600), mat({ color: '#cdbfa8', map: fl })); floor.rotation.x = -Math.PI / 2; floor.position.set(0, -24, -200); floor.receiveShadow = true; g.add(floor); fade.push(floor);
  // the wall with its wide window: the window shows the sky and, far below, the roofs and fields of the town
  const wall = mat({ color: '#ece7dd' }), wz = -232, wx0 = -205, wx1 = 205, wy0 = 2, wy1 = 196;
  box(900, 30, 4, 0, -13, wz, wall); box(900, 120, 4, 0, wy1 + 60, wz, wall); box(400, 260, 4, wx0 - 200, 80, wz, wall); box(400, 260, 4, wx1 + 200, 80, wz, wall);
  const view = new THREE.Mesh(new THREE.PlaneGeometry(wx1 - wx0, wy1 - wy0), new THREE.MeshBasicMaterial({ map: windowPicture(), transparent: true, fog: false })); view.position.set(0, (wy0 + wy1) / 2, wz - 1); g.add(view); fade.push(view);
  // round 3 (the director's decision 2): a few soft clouds drift slowly across the window, and now and then one or two small drones pass far off
  const ct = cloudPicture(); ct.wrapS = THREE.RepeatWrapping; ct.repeat.set(1, 1);
  const cl = new THREE.Mesh(new THREE.PlaneGeometry(wx1 - wx0, wy1 - wy0), new THREE.MeshBasicMaterial({ map: ct, transparent: true, depthWrite: false, fog: false })); cl.position.set(0, (wy0 + wy1) / 2, wz - 0.6); g.add(cl); fade.push(cl);
  const far = [0, 1].map((i) => { const d = drone(g, { colour: i ? 'teal' : 'orange', size: 4, parcel: true }); d.group.visible = false; return { d, t0: 6 + i * 11, y: 150 - i * 34, dir: i ? -1 : 1 }; });
  let last = performance.now();
  cl.onBeforeRender = () => { const n = performance.now(), dt = Math.min(0.1, (n - last) / 1000) * SPEED; last = n; ct.offset.x = (ct.offset.x + dt * 0.006) % 1;
    const sec = n / 1000 * SPEED, on = cl.material.opacity > 0.5;
    for (const q of far) { const k = ((sec + q.t0) % 22) / 9; const vis = on && k < 1; q.d.group.visible = vis; if (vis) { const x = q.dir * (-(wx1 - wx0) / 2 + 10 + k * (wx1 - wx0 - 20)); q.d.set(x, q.y + Math.sin(k * 6) * 3, wz + 1.5, q.dir > 0 ? Math.PI / 2 : -Math.PI / 2); q.d.tick(sec); } } };
  const frameM = mat({ color: '#fbf6ec' }); box(wx1 - wx0 + 12, 6, 8, 0, wy0 - 1, wz + 3, frameM); box(wx1 - wx0 + 12, 6, 8, 0, wy1 + 1, wz + 3, frameM);
  for (let i = 0; i <= 4; i++) box(5, wy1 - wy0, 7, wx0 + (wx1 - wx0) * i / 4, (wy0 + wy1) / 2, wz + 3, frameM);
  box(wx1 - wx0 + 30, 3, 18, 0, wy0 - 4, wz + 9, mat({ color: '#e7d7b8' }));
  // warm light from the left side of the room, as from a low afternoon window
  const warm = new THREE.DirectionalLight('#ffc78a', 1.1); warm.position.set(-320, 160, 60); warm.target.position.set(0, 0, -20); g.add(warm); g.add(warm.target);
  return { group: g, fade, warm };
}
// the picture in the window (round 3, the director's decision 2): a soft blue sky seen from a high room, the light warmer near the horizon, and far blue-green hills at the bottom
function windowPicture() { const c = document.createElement('canvas'); c.width = 1024; c.height = 512; const x = c.getContext('2d');
  const sky = x.createLinearGradient(0, 0, 0, 512); sky.addColorStop(0, '#5d9fe0'); sky.addColorStop(0.6, '#a9d2f0'); sky.addColorStop(0.9, '#e4eef2'); sky.addColorStop(1, '#eef1ea'); x.fillStyle = sky; x.fillRect(0, 0, 1024, 512);
  const sun = x.createRadialGradient(150, 360, 0, 150, 360, 300); sun.addColorStop(0, 'rgba(255,240,214,0.55)'); sun.addColorStop(1, 'rgba(255,240,214,0)'); x.fillStyle = sun; x.fillRect(0, 0, 1024, 512);
  const hills = (base, amp, f, ph, col) => { x.fillStyle = col; x.beginPath(); x.moveTo(0, 512); for (let i = 0; i <= 64; i++) { const px = i * 16; x.lineTo(px, base - amp * (0.55 + 0.45 * Math.sin(px * f + ph)) - amp * 0.3 * Math.sin(px * f * 2.7 + ph * 2)); } x.lineTo(1024, 512); x.fill(); };
  hills(468, 46, 0.006, 1.2, '#b7cfd6'); hills(494, 34, 0.009, 4.1, '#9cbcbf');
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; }
// the clouds in the window, on their own layer so that they can drift: soft, rounded and few
function cloudPicture() { const c = document.createElement('canvas'); c.width = 1024; c.height = 512; const x = c.getContext('2d');
  const puff = (cx, cy, r) => { const g = x.createRadialGradient(cx, cy, 0, cx, cy, r); g.addColorStop(0, 'rgba(255,255,255,0.95)'); g.addColorStop(0.6, 'rgba(255,255,255,0.75)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.beginPath(); x.arc(cx, cy, r, 0, Math.PI * 2); x.fill(); };
  for (const [cx, cy, w] of [[180, 110, 1], [560, 70, 1.3], [860, 180, 0.8]]) for (const [dx, dy, r] of [[-60, 10, 42], [-20, -12, 54], [30, -4, 50], [72, 12, 38], [0, 18, 46]]) puff(cx + dx * w, cy + dy * w, r * w);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; }
function radial(stops) { const c = document.createElement('canvas'); c.width = c.height = 256; const x = c.getContext('2d'), g = x.createRadialGradient(128, 128, 0, 128, 128, 128);
  for (const [o, col] of stops) g.addColorStop(o, col); x.fillStyle = g; x.fillRect(0, 0, 256, 256); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; }
makeTable(town, s.g);
town.setClock(12, 0);

// ---- the camera: one view for placing and testing (eye, look-at and angle from the brief) ---------------------------------------------------
// The band under the picture leaves a wide, low window. So that the tray at the front is not cut off, the picture's window is moved down
// (the eye and the angle stay as the brief gives them), and only in a window too low for that is the angle widened (QUESTIONS.md 2).
const EYE = [0, 66, 200], AT = [-3, 4, -2];   /* round 3: a little higher and nearer, so that the model is the hero */ //   // after the review: lower and nearer, so that the model fills three quarters of the width and the room shows behind it
// what must be in the picture: the front of the tray 8 pixels above the bottom, and the signs of the four groups at least 124 pixels below the top,
// so that the pills along the top never cover them; the angle widens from 40 only as far as that needs
const TOPS = () => Object.values(groups || {}).filter((g) => g.signAt === 'above').map((g) => [g.x, g.y + 7.4, g.z]);
function tableView(c, pos = EYE, at = AT, fov = 40, k = 1) {
  // the angle starts at 26 degrees and widens only as far as needed to keep the tray at the front and both sides of the model in the picture
  c.clearViewOffset(); c.position.set(...pos); c.up.set(0, 1, 0); c.lookAt(...at); const w = view.clientWidth || 1, h = view.clientHeight || 1, mb = 2 * 8 / h; let f = k < 1 ? fov : 26;
  for (let n = 0; n < 120 && k >= 1; n++) { c.fov = f; c.updateProjectionMatrix(); c.updateMatrixWorld();
    const yF = V.set(0, -2.6, 86).project(c).y, xL = V.set(-93, 0, 30).project(c).x, xR = V.set(87, 0, 30).project(c).x;
    if (yF >= -1 + mb && xL >= -0.92 && xR <= 0.92) break; f += 0.25; }
  c.fov = k < 1 ? fov : f; c.updateProjectionMatrix(); c.updateMatrixWorld();
}
s.camera = (c) => tableView(c);
// the camera drifts by half a degree and back every 18 seconds while nothing is being dragged, and leans towards a place where something happens
const now = () => performance.now() / 1000 * SPEED;
const camFx = { drift: 0, last: 0, to: null, k: 0 };
function lean(p) { camFx.to = p; const me = stage.run; tw(0.4, (k) => { camFx.k = ease(k); }).then(() => { if (me === stage.run) tw(0.8, (k) => { camFx.k = 1 - ease(k); }); }); }
function moveCam(c, eye = EYE, at = AT) { const t = now(), dt = Math.min(0.1, t - (camFx.last || t)); camFx.last = t; if (!holding()) camFx.drift += dt;
  const a = 0.5 * Math.PI / 180 * Math.sin(camFx.drift * Math.PI / 9), dx = eye[0] - at[0], dz = eye[2] - at[2], lx = camFx.to ? (camFx.to[0] - at[0]) * 0.06 * camFx.k : 0, lz = camFx.to ? (camFx.to[2] - at[2]) * 0.06 * camFx.k : 0;
  c.position.set(at[0] + dx * Math.cos(a) + dz * Math.sin(a) + lx, eye[1], at[2] - dx * Math.sin(a) + dz * Math.cos(a) + lz); camFx.look = [at[0] + lx, at[1], at[2] + lz]; c.lookAt(...camFx.look); c.updateMatrixWorld(); }
// the camera's two moves in from the table view (the director's decisions 1 and 2):
// CLOSE: while a pad's parcels are sent, the camera pushes in to a close view of that pad and its neighbourhood, holds there, and eases back;
// LEANP: the lean towards a pad while it was held and just after it was set down; since the second played review it is no longer started (see FROZE)
const CLOSE = { k: 0, eye: [0, 0, 0], at: [0, 0, 0], fov: 40 }, LEANP = { k: 0, p: null, want: null, until: -9 };
const VA = new THREE.Vector3(), VB = new THREE.Vector3();
function mixCam(c) {
  const w = view.clientWidth || 1, h = view.clientHeight || 1; let fov = c.fov, off = c.view && c.view.enabled ? c.view.offsetY : 0; VA.set(...(camFx.look || AT));
  if (LEANP.k > 0.001 && LEANP.p) { const e = ease(LEANP.k); VB.set(...LEANP.p); c.position.lerp(VB, e / 3); VA.lerp(VB, e * 0.4); }
  if (CLOSE.k > 0.001) { const e = ease(CLOSE.k); c.position.lerp(VB.set(...CLOSE.eye), e); VA.lerp(VB.set(...CLOSE.at), e); fov += (CLOSE.fov - fov) * e; off *= 1 - e; }
  c.lookAt(VA); c.fov = fov; if (off > 0.5) c.setViewOffset(w, h, 0, off, w, h); else c.clearViewOffset(); c.updateProjectionMatrix(); c.updateMatrixWorld(); }
// the second played review: from the moment a pad is pressed until it is let go (or, after a click, until it is put down), the camera holds completely
// still, so that the ring the child is aiming at never moves away under the pointer. The pose at the press is kept and given back on every frame
const holding = () => !!(S.held || S.sel || (press && press.P && movable(press.P)));
let FROZE = null;
s.camera = (c) => { const hold = holding(), w = view.clientWidth || 1, h = view.clientHeight || 1;
  if (hold && FROZE && FROZE.w === w && FROZE.h === h) { c.position.copy(FROZE.p); c.quaternion.copy(FROZE.q); c.fov = FROZE.fov; if (FROZE.off > 0.5) c.setViewOffset(w, h, 0, FROZE.off, w, h); else c.clearViewOffset(); c.updateProjectionMatrix(); c.updateMatrixWorld(); return; }
  tableView(c); moveCam(c); mixCam(c);
  FROZE = hold ? { p: c.position.clone(), q: c.quaternion.clone(), fov: c.fov, off: c.view && c.view.enabled ? c.view.offsetY : 0, w, h } : null; };
// the close view of a pad: it looks at the pad, its neighbours and what happens there, from 55 units away and 33 degrees up, so that the figures stand
// more than 60 pixels tall in a window 1280 by 720; for the aeroplane and the herons it stands back a little and looks higher, so that they and the pad are both in the picture
const CLOSEAT = { 1: { at: [-62, 6, -30], d: 48, up: 0.7, yaw: -0.8 }, 2: { at: [-31, 5, 16], d: 44, up: 0.4 }, 3: { at: [-59, 2, 29], d: 50 }, 4: { at: [48, 9, 18], d: 60, up: 0.42, yaw: 0.1 },
  5: { at: [43, 11, -34], d: 40, up: 0.3, yaw: 2.84 }, 6: { at: [37, 3, -42], d: 48, up: 0.45, yaw: 2.85 }, 7: { at: [41, 5, 15], d: 54 }, 8: { at: [50, 3, 28], d: 52 } };
// after the review (the director's decision 2): the view is low, down among the people, at a little over half the old height and a narrower angle, so that the people stand about 100 pixels tall
const LOWAT = { 1: { low: 0.8, d: 1.05, yaw: -1.25, aty: 1 }, 8: { yaw: -0.45 } };   // the hilltop is ringed by tall trees and a tower, so its view stays higher; Old Town lane is seen from the south-west, past its trees
function closeView(n) { const o = CLOSEAT[n], lo = LOWAT[n] || {}, up = (o.up || 0.55) * (lo.low || 0.55), yaw = lo.yaw ?? o.yaw ?? 0.12, d = o.d * (lo.d || 0.9); const ay = o.at[1] * (lo.aty || 0.6); CLOSE.at = [o.at[0], ay, o.at[2]];
  CLOSE.eye = [o.at[0] + Math.sin(yaw) * Math.cos(up) * d, ay + Math.sin(up) * d, o.at[2] + Math.cos(yaw) * Math.cos(up) * d]; CLOSE.fov = 30; }
// small effects that run by themselves for a fixed time and then go: sparks, rings of dust, the wave of light
const FX = [];
function fx(dur, made, step) { FX.push({ o: made, t0: now(), dur, step }); step(0, made); }
function runFx() { const t = now(); for (let i = FX.length - 1; i >= 0; i--) { const e = FX[i], k = Math.min(1, (t - e.t0) / e.dur); e.step(k, e.o); if (k >= 1) { e.o.removeFromParent(); FX.splice(i, 1); } } }
const FLEET = fleetColour(colour), SPARK = new THREE.BoxGeometry(3, 3, 3), PUFF = new THREE.BoxGeometry(2.4, 2.4, 2.4), RINGG = new THREE.RingGeometry(0.6, 1, 64);
// sized for the table view, where one unit is about two and a half pixels: the sparks open to about 70 pixels across and the dust ring to about 60 (decision 3)
function sparks(x, y, z, r0 = PADR, parent = s.g) { const g = new THREE.Group(), m = new THREE.MeshBasicMaterial({ color: FLEET, transparent: true, depthWrite: false }); g.position.set(x, y, z);
  for (let i = 0; i < 12; i++) { const b = new THREE.Mesh(SPARK, m); b.userData.a = i / 12 * Math.PI * 2; b.renderOrder = 5; g.add(b); } parent.add(g);
  fx(0.5, g, (k, o) => { const r = r0 * (0.9 + 1.4 * ease(k)); for (const b of o.children) { b.position.set(Math.cos(b.userData.a) * r, 1 + k * 3, Math.sin(b.userData.a) * r); b.scale.setScalar(1 - 0.6 * k); } m.opacity = 1 - k * k; });
  ringFx(x, y + 0.6, z, r0 * 0.8, r0 * 2.3, 0.45, FLEET, 0.9, parent); }
function ringFx(x, y, z, r0, r1, dur, col = '#f3e6c8', op = 0.85, parent = s.g, add = false) { const m = new THREE.Mesh(RINGG, new THREE.MeshBasicMaterial({ color: col, transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: add ? THREE.AdditiveBlending : THREE.NormalBlending, depthTest: !add }));
  m.rotation.x = -Math.PI / 2; m.position.set(x, y, z); m.renderOrder = 4; parent.add(m); fx(dur, m, (k, o) => { const r = r0 + (r1 - r0) * ease(k); o.scale.set(r, r, 1); o.material.opacity = op * (1 - k * k); }); }
// a ring of dust and ten puffs that roll outwards and rise
function dust(x, y, z, parent = s.g, r = PADR) { ringFx(x, y + 0.3, z, r * 0.9, r * 2.3, 0.7, '#fff6e2', 0.95, parent);
  const g = new THREE.Group(), m = new THREE.MeshBasicMaterial({ color: '#efe2c6', transparent: true, depthWrite: false }); g.position.set(x, y, z);
  for (let i = 0; i < 10; i++) { const b = new THREE.Mesh(PUFF, m); b.userData.a = i / 10 * Math.PI * 2 + 0.3; b.renderOrder = 5; g.add(b); } parent.add(g);
  fx(0.8, g, (k, o) => { const rr = r * (1 + 1.2 * ease(k)); for (const b of o.children) { b.position.set(Math.cos(b.userData.a) * rr, 0.8 + k * 2.5, Math.sin(b.userData.a) * rr); b.scale.setScalar((1 + k) * (r / PADR)); } m.opacity = 0.95 * (1 - k); }); }
// a soft red tint that pulses once round the edge of the picture when a place is disturbed
function hurt() { const el = $('view').querySelector('.hurt') || Object.assign(document.createElement('div'), { className: 'hurt' }); if (!el.parentElement) $('view').append(el); el.classList.remove('on'); void el.offsetWidth; el.classList.add('on'); }
const spotOf = (x, y, z) => { const r = canvas.getBoundingClientRect(); return project(x, y, z, r).map(Math.round); };

// ---- the four groups of neighbours, the children and teacher in the playground, the pilot and the ranger ------------------------------------
const BIG = 3 * 1.16, KID = 3 * 0.86;
const ADULTS = [{ shirt: '#5aa9e6', legs: '#2b3a55', skin: '#f1c9a0', hair: '#3a2a1c' }, { shirt: '#e5484d', legs: '#3b4a66', skin: '#8a5a3c', hair: '#1f2a44', long: true },
  { shirt: '#2bb3a3', legs: '#5b5d68', skin: '#c98d5e', hair: '#7a4a22' }, { shirt: '#8a63e6', legs: '#2b3a55', skin: '#f6d7b8', hair: '#b5553a', long: true },
  { shirt: '#3f8a56', legs: '#3b4a66', skin: '#f1c9a0', hair: '#c9c9cf' }, { shirt: '#2f86d8', legs: '#5b5d68', skin: '#8a5a3c', hair: '#3a2a1c', long: true },
  { shirt: '#e0a23a', legs: '#2b3a55', skin: '#c98d5e', hair: '#1f2a44' }, { shirt: '#b79ae0', legs: '#3b4a66', skin: '#f6d7b8', hair: '#7a4a22', long: true }];
const KIDS = ['#f0509b', '#19b5a5', '#ff8a2a', '#5aa9e6', '#8a63e6', '#e5484d', '#3f8a56', '#2f86d8'];
const kidLook = (i) => ({ k: KID, shirt: KIDS[i % 8], legs: ['#2b3a55', '#3b4a66', '#5b5d68'][i % 3], skin: ['#f1c9a0', '#c98d5e', '#8a5a3c', '#f6d7b8'][i % 4], hair: ['#3a2a1c', '#7a4a22', '#1f2a44', '#b5553a'][(i * 3) % 4], long: i % 3 === 1 });
// each group: two grown-ups and a child, side by side, facing the camera. `off` moves a group a little so that no figure stands on a pad (QUESTIONS.md 4)
const OFF = { hill: [0, 0], west: [-2.5, 1], lake: [-1.5, 0], old: [-4.5, 1.5] };
var groups = {};
// where each group's sign sits, so that no sign covers a ring (QUESTIONS.md 6): to the left over the edge of the board, below, or above
const SIGN_AT = { hill: 'left', west: 'left', lake: 'above', old: 'below' };
Mo.HOODS.forEach((h, n) => {
  const [hx, , hz] = h.at, [ox, oz] = OFF[h.id], cx = hx + ox, cz = hz + oz, figs = [];
  [[-3.5, 0, ADULTS[2 * n]], [0, 1.2, kidLook(n + 2)], [3.5, 0, ADULTS[2 * n + 1]]].forEach(([dx, dz, lk]) => {
    const x = cx + dx, z = cz + dz; figs.push(child(s.g, { k: BIG, ...lk }, { at: [x, groundAt(x, z), z], heading: 0 })); });
  const y = Math.max(...figs.map((f) => f.group.position.y)), signAt = SIGN_AT[h.id];
  const sign = plate(s, '', signAt === 'left' ? [cx - 5.5, y + 3, cz] : signAt === 'below' ? [cx, y, cz + 2.5] : [cx, y + 7.4, cz], `nb ${signAt}`);
  groups[h.id] = { h, figs, sign, signAt, x: cx, z: cz, y, pose: 'down', look: [ADULTS[2 * n], kidLook(n + 2), ADULTS[2 * n + 1]], base: figs.map((f) => f.group.position.toArray()), shownN: null, roll: 0 };
});
// the people in the room (the director's decision 1 after the review): two grown-ups stand behind the table, at about 150 pixels from the table top to the top of the head,
// with a child between them; they react to what the child does at the table. Only two grown-ups fit at that size: see QUESTIONS.md 27.
// Round 3 (the director's decision 1): they stand at the two ends of the table, turned three quarters towards the model, seen from about the waist up,
// with heads no wider than about 90 pixels: the grandmother and the friend at the right end, the crew member at the left (the left end has the signs of the Hill Homes and the West Homes). Nobody stands behind the middle.
const ROOMFOLK = [[{ ...LOOKS.grandmother, k: 28 }, [141, -24, -84], -1.0], [{ k: 23, shirt: '#19b5a5', legs: '#2b3a55', skin: '#c98d5e', hair: '#1f2a44' }, [133, -24, -42], -1.15], [{ ...LOOKS.crew, k: 29 }, [-146, -24, -86], 1.0]];
const roomPeople = ROOMFOLK.map(([lk, at, heading]) => child(s.g, lk, { at, heading }));
function roomReact(kind, i = -1) { const me = stage.run, who = i >= 0 ? [roomPeople[i]] : roomPeople;
  for (const f of who) { if (kind === 'wave') f.wave(2.2); else if (kind === 'cheer') { f.setArms(['up', 'up']); } else if (kind === 'worry') f.setArms(['ears', 'ears']); else if (kind === 'shrug') f.setArms(['fwd', 'fwd']); else f.setArms(['down', 'down']); }
  if (kind !== 'wave') wait(kind === 'worry' ? 1.6 : 2.4).then(() => { if (me === stage.run) for (const f of who) f.setArms(['down', 'down']); }); }
function roomPoint(x, z) { const f = x < 10 ? roomPeople[2] : roomPeople[0], me = stage.run; f.point(x, z); wait(1.4).then(() => { if (me === stage.run) { f.setArms(['down', 'down']); f.set(...f.group.position.toArray(), ROOMFOLK[roomPeople.indexOf(f)][2]); } }); }
const playground = [];
for (let i = 0; i < 8; i++) { const x = -37.6 + (i % 4) * 3.2 + (i > 3 ? 1.4 : 0), z = i > 3 ? 20.2 : 17.6; playground.push(child(s.g, kidLook(i), { at: [x, 0, z], heading: 0 })); }
const teacherFig = child(s.g, { ...LOOKS.teacher, k: BIG }, { at: [-24.5, 0, 19], heading: -0.3 });
const pilotFig = child(s.g, { ...LOOKS.pilot, k: BIG }, { at: [64, 0, 18.5], heading: -0.2 });
const rangerFig = child(s.g, { ...LOOKS.ranger, k: BIG }, { at: [28.5, 0, -30.5], heading: 0.5 });
const WALKER_SVG = '<svg viewBox="0 0 15 22" aria-hidden="true"><circle cx="8.5" cy="3" r="2.6" fill="#1f2a44"/><path d="M8 6.5 6 13l-3 7M7 10l4.5 3.5 1.5 6M6.5 8.5 3 11" fill="none" stroke="#1f2a44" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
// the walk on each sign rolls to its new number in 0.3 seconds and the sign swells once
function setSigns() { const w = Mo.walks(placedSites(), S.mk);
  for (const g of Object.values(groups)) { const n = w[g.h.id].n, from = g.shownN == null ? n : g.shownN, id = ++g.roll; g.shownN = n;
    const draw = (v) => { g.sign.el.innerHTML = `<span>${esc(g.h.name)}:</span><span>${WALKER_SVG}${esc(Mo.walkWords(v))}</span>`; };
    if (from === n) { draw(n); continue; } g.fresh = performance.now() + 3000 / SPEED;
    const t0 = performance.now(), step = () => { if (g.roll !== id) return; const k = Math.min(1, (performance.now() - t0) / 300 * SPEED); draw(Math.round(from + (n - from) * ease(k))); if (k < 1) requestAnimationFrame(step); }; step();
    g.sign.el.classList.remove('swell'); void g.sign.el.offsetWidth; g.sign.el.classList.add('swell'); } }
function pose(g, p) { g.pose = p; for (const f of g.figs) if (p === 'ears') f.coverEars(true); else f.setArms(p === 'cheer' ? ['up', 'up'] : p === 'shrug' ? ['fwd', 'fwd'] : ['down', 'down']); }
// neighbours who get a short walk jump and wave
function jump(g) { const me = stage.run; g.figs[2].wave(1.2); tw(1.2, (k) => { if (me !== stage.run) return; g.figs.forEach((f, i) => { const b = g.base[i]; f.set(b[0], b[1] + Math.abs(Math.sin(k * Math.PI * 3 + i * 0.5)) * 1.6 * (1 - k * 0.3), b[2], 0); }); })
  .then(() => { g.figs.forEach((f, i) => f.set(...g.base[i], 0)); }); }
function cheerOnce(g) { if (g.pose !== 'down') return; pose(g, 'cheer'); jump(g); const me = stage.run; wait(1.2).then(() => { if (me === stage.run && g.pose === 'cheer' && (S.step === 'place' || S.step === 'send')) pose(g, 'down'); }); }
const school = (on) => { for (const k of playground) k.coverEars(on); teacherFig.coverEars(on); };

// the speech signs of the four events. So that no sign covers a pad, a ring or a face, each stands on the floor beside the board,
// joined by a thin dark line to the head of the one who speaks it (QUESTIONS.md 7)
const INK = new THREE.MeshBasicMaterial({ color: '#1f2a44' });
function leader(a, b) { const d = new THREE.Vector3(b[0] - a[0], b[1] - a[1], b[2] - a[2]), m = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, d.length(), 6), INK);
  m.position.set((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2); m.userData.L0 = d.length(); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); s.g.add(m); return m; }
function moveLeader(m, a, b) { const d = new THREE.Vector3(b[0] - a[0], b[1] - a[1], b[2] - a[2]); m.position.set((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2); m.scale.y = d.length() / m.userData.L0; m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); }
const SPEAK = {
  2: { head: [-24.5, 6.6, 19], at: [-86, -0.6, 60], cls: 'to-left' },
  8: { head: () => [groups.old.x - 3.5, groups.old.y + 6.6, groups.old.z], at: [88, -0.6, 60], cls: 'to-right' },
  4: { head: [64, 6.6, 18.5], at: [97, -0.6, 28], cls: 'to-right' },
  5: { head: [28.5, 6.6, -30.5], at: [112, -0.6, -72], cls: 'to-right' },
};
const speech = {};
for (const n of [2, 8, 4, 5]) { const o = SPEAK[n], head = typeof o.head === 'function' ? o.head() : o.head, p = plate(s, Mo.SPEECH[n].text, o.at, `speech ${o.cls}`); p.hide = true; p.line = leader(head, o.at); p.line.visible = false; speech[n] = p; }
const say = (n, on) => { speech[n].on = on; speech[n].hide = !on; speech[n].line.visible = on && !speech[n].up; };
// in a close view only the sign over the speaker's head shows; the others wait until the camera is back
function speechTick() { for (const p of Object.values(speech)) { const off = !p.on || (CLOSE.k > 0.2 && !p.up); p.hide = off; p.line.visible = !off && !p.up; } }
// in the close view the speech sign stands over the head of the one who speaks, without its line; back in the table view it returns to the floor
const headOf = (n) => (typeof SPEAK[n].head === 'function' ? SPEAK[n].head() : SPEAK[n].head);
function bubble(n, up) { const p = speech[n], o = SPEAK[n]; p.up = up; if (up) { const h = headOf(n); p.pos.set(h[0], h[1] + (n === 5 ? 7 : 2.5), h[2]); } else p.pos.set(...o.at);
  p.el.classList.toggle('up', up); p.el.classList.toggle(o.cls, !up); p.line.visible = !p.hide && !up; }
// ---- the four people the child can ask (game/PART-2-PLAN.md, section 5.2, stage 1) ------------------------------------------------------------------
// The teacher, the pilot and the ranger already stand on the table for the events of the sending, so they are the ones who are asked; the baker is new. Over each head
// stands a round yellow button with a speech bubble, before the first pad of a try is sent. A click opens that person's speech sign for 5 seconds, one sign at a time.
// The three sentences are the town map's own (W.people in ../../game/game.js, word for word); the baker's is game/PART-2-WORDS-WRITTEN.md's.
const bakerFig = child(s.g, { ...LOOKS.baker, k: BIG }, { at: [51, 0, 36], heading: -0.2 });
const ASK = [{ id: 'teacher', f: teacherFig, text: 'Please keep the sky above our school quiet.' }, { id: 'pilot', f: pilotFig, text: 'Aeroplanes land over the meadow. They cannot stop for a drone.' },
  { id: 'ranger', f: rangerFig, text: 'The herons nest on this lake.' }, { id: 'baker', f: bakerFig, text: 'The windows in Old Town lane are very close to the street. We like quiet.' }];
const asked = new Set(); let askOpen = null;
for (const a of ASK) { const p = a.f.group.position; a.at = [p.x, p.y + 7.9, p.z];
  a.sign = plate(s, a.text, a.at, 'speech asksay'); a.sign.hide = true; a.sign.el.style.pointerEvents = 'none';
  const e = a.el = document.createElement('button'); e.type = 'button'; e.className = 'askb'; e.dataset.k = a.id; e.dataset.pressShine = 'no'; e.setAttribute('aria-label', a.text);
  e.innerHTML = '<svg viewBox="0 0 26 26" aria-hidden="true"><path d="M4 5h18a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H13l-6 5v-5H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z" fill="#fff" stroke="#1f2a44" stroke-width="2.6" stroke-linejoin="round"/><path d="M8 11.6h.01M13 11.6h.01M18 11.6h.01" stroke="#1f2a44" stroke-width="3.2" stroke-linecap="round"/></svg>';
  view.append(e); e.onclick = () => { beep(660, 0.07); askOpen = { a, until: performance.now() + 5000 / SPEED }; a.f.wave(1.6); asked.add(a.id); if (asked.size === 2) found(DISCOVERIES, 'pads.people', { at: e }); }; }
function askTick() { const on = (S.step === 'place' || S.step === 'send') && !S.locked && !S.sending && !S.held && !S.sel && S.pads.every((P) => !P.sent && !P.busy), r = view.getBoundingClientRect();
  if (askOpen && (!on || performance.now() > askOpen.until)) askOpen = null;
  for (const a of ASK) { a.el.hidden = !on || (askOpen && askOpen.a === a); a.sign.hide = !(askOpen && askOpen.a === a); if (on) { const q = spotOf(...a.at); a.el.style.left = `${q[0] - r.left}px`; a.el.style.top = `${q[1] - r.top}px`; }
    if (!a.sign.hide) { const el = a.sign.el; el.style.marginLeft = ''; const b = el.getBoundingClientRect(), dx = Math.max(0, r.left + 8 - b.left) - Math.max(0, b.right - (r.right - 8)); if (dx) el.style.marginLeft = `${Math.round(dx)}px`; } } }

// ---- the Depot, the eight sites with their rings and names, and the tray ----------------------------------------------------------------------
const DEPOT_DOOR = [39, 0, -1.5];
const depotSign = plate(s, 'The Depot. People can collect parcels here too.', [95, -0.6, -12], 'depot'); const depotLine = leader([45, 2.5, -9], [95, -0.6, -12]);
// market day (game/PART-2-PLAN.md, section 5.2, stage 3): twelve parcel boxes in a pile on the Depot's roof under a sign, and the Depot's own sign says that collecting takes longer
// (game/PROUD-PLAN.md, Part 2 stage 3, item 3) the pile is drawn 1.7 times as large about the middle of its foot on the roof, in three colours of card, each box with a dark band
const PILE = [40.85, 5, -12.325], PILE_K = 1.7, PILE_TOP = 5 + (4 + 0.8 * 2.4) * PILE_K, pileTops = []; let pileN = 0;
const pileG = new THREE.Group(); pileG.visible = false; pileG.position.set(...PILE); pileG.scale.setScalar(PILE_K); s.g.add(pileG);
const pileBox = (x, y, z, k) => { const g = new THREE.Group(), a = 0.8 * k; g.position.set(x - PILE[0], y - PILE[1], z - PILE[2]); pileG.add(g); blk(g, 0, 0, a, a, 0, a, ['#c9a36b', '#e8c486', '#b98a52'][pileN++ % 3]); blk(g, 0, 0, a * 0.12, a + 0.04, 0.02, a, '#1f2a44'); if (y === 9) pileTops.push(g); };
[[0, 0], [1, 0], [2, 0], [0, 1], [1, 1], [2, 1]].forEach(([i, k], n) => pileBox(38.7 + i * 2.15, 5, -13.4 + k * 2.15, 2.4 + (n % 2) * 0.1));
[[0.5, 0], [1.5, 0], [0.5, 1], [1.5, 1]].forEach(([i, k]) => pileBox(38.7 + i * 2.15, 7, -13.4 + k * 2.15, 2.4));
[[0.6, 0.5], [1.5, 0.5]].forEach(([i, k]) => pileBox(38.7 + i * 2.15, 9, -13.4 + k * 2.15, 2.4));
// on market day the Depot has one sign that holds both sentences, and its line ends on the top of the pile (item 4)
const MKT_AT = [68, -0.6, 23], DEPOT_AT = [95, -0.6, -12];   // on market day the sign hangs lower, clear of the white aeroplane (small faults, 30 Dec 2026, item 5)
function setMarket(on) { if (S.mk === on) return; S.mk = on; pileG.visible = on; depotSign.el.classList.toggle('mkt', !!on); depotSign.el.style.marginTop = '';
  if (on) depotSign.el.innerHTML = '<b>Market day. The Depot is very busy.</b><span>You can still collect parcels here, but today it takes 10 minutes longer.</span>'; else depotSign.el.textContent = 'The Depot. People can collect parcels here too.';
  moveLeader(depotLine, on ? [PILE[0], PILE_TOP, PILE[2]] : [45, 2.5, -9], on ? MKT_AT : DEPOT_AT); depotSign.pos.set(...(on ? MKT_AT : DEPOT_AT)); }
const YELLOW = new THREE.Color('#ffdf3d');
const ringMat = () => new THREE.MeshBasicMaterial({ color: YELLOW.clone(), transparent: true, opacity: 0.5, depthWrite: false, side: THREE.DoubleSide });
// where each site's name sign sits while a pad is held, as a CSS transform from the middle of its ring, chosen so that no name covers another ring, a sign or a face (QUESTIONS.md 5)
const RIGHT = 'translate(16px, -50%)', LEFT = 'translate(calc(-100% - 16px), -50%)';
const NAME_AT = { 1: RIGHT, 2: 'translate(-50%, calc(-100% - 14px))', 3: 'translate(-20%, 14px)', 4: LEFT, 5: RIGHT, 6: RIGHT, 7: LEFT, 8: RIGHT };
// two flat ring shapes as one shape, for the dark edges of a ring
function mergeTwo(a, b) { const g = new THREE.BufferGeometry(), pa = a.attributes.position.array, pb = b.attributes.position.array, n = pa.length / 3, ia = [...a.index.array], ib = [...b.index.array].map((i) => i + n);
  g.setAttribute('position', new THREE.Float32BufferAttribute([...pa, ...pb], 3)); g.setIndex([...ia, ...ib]); return g; }
const sites = Mo.SITES.map((st) => { if (!st) return null; const [x, y, z] = st.at;
  /* the third played review: the rings were small and pale, so a ring is now a broad yellow band (3.2 to 4.5) with a thin dark edge inside and out, so that it reads on grass, roofs and paving alike */
  const ring = new THREE.Mesh(new THREE.RingGeometry(3.2, 4.5, 56), ringMat()); ring.rotation.x = -Math.PI / 2; ring.position.set(x, y + 0.12, z); ring.renderOrder = 3; s.g.add(ring);
  const edge = new THREE.Mesh(new THREE.BufferGeometry(), new THREE.MeshBasicMaterial({ color: '#1d2a44', transparent: true, opacity: 0.9, depthWrite: false, side: THREE.DoubleSide }));
  { const a = new THREE.RingGeometry(4.5, 4.85, 56), b = new THREE.RingGeometry(2.85, 3.2, 56); edge.geometry = mergeTwo(a, b); } edge.position.z = 0.01; edge.renderOrder = 3; ring.add(edge);
  const fill = new THREE.Mesh(new THREE.CircleGeometry(3.2, 48), new THREE.MeshBasicMaterial({ color: '#fff6c2', transparent: true, opacity: 0.25, depthWrite: false })); fill.rotation.x = -Math.PI / 2; fill.position.set(x, y + 0.1, z); s.g.add(fill);
  const name = plate(s, st.name, [x, y + 0.3, z], 'site'); name.hide = true; name.el.style.transform = NAME_AT[st.n];
  return { ...st, x, y, z, ring, fill, name }; });
const TRAY = [[-14, -0.6, 70], [0, -0.6, 70], [14, -0.6, 70]];
const PADK = 2.5, PADR = 2.5 * PADK;
const HALO = new THREE.CircleGeometry(1, 24);
for (let i = 0; i < 3; i++) { const p = pad(s.g, { at: TRAY[i], colour }); p.group.scale.setScalar(PADK);
  // the shared pad's own eight rim lights (decision 7) run while the pad stands on a site and are off in the tray; over each one the level lays a soft halo
  // about 12 pixels across in the table view, so that the running lights read from the table (decision 3), and a soft glow while the pointer rests on the pad
  p.setLights(false); const bulbs = []; for (let k = 0; k < 0; k++) {   /* round 3 (question 15): the pad's own lights only; the level's halos are dropped */ const a = k / 8 * Math.PI * 2, m = {}; bulbs.push(m);
    const halo = new THREE.Mesh(HALO, new THREE.MeshBasicMaterial({ color: '#7dffb0', transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending })); halo.rotation.x = -Math.PI / 2; halo.position.set(Math.sin(a) * 2.3, 0.46, Math.cos(a) * 2.3); halo.renderOrder = 6; p.group.add(halo); m.halo = halo; }
  const glow = new THREE.Mesh(new THREE.CircleGeometry(2.5, 40), new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending })); glow.rotation.x = -Math.PI / 2; glow.position.y = 0.33; p.group.add(glow); p.bulbs = bulbs; p.glow = glow;
  const ring = new THREE.Mesh(new THREE.RingGeometry(7.2, 8.4, 56), ringMat()); ring.rotation.x = -Math.PI / 2; ring.renderOrder = 3; ring.visible = false; s.g.add(ring);
  const sendSign = plate(s, 'Send parcels here', [0, 0, 0], 'on tap send'); sendSign.hide = true;
  const P = { i, site: 0, seq: 0, sent: false, busy: false, p, ring, sendSign, parcels: [], base: [...TRAY[i]], hov: 0, anim: 0, flash: -9, tilt: [0, 0] }; sendSign.el.onclick = () => clickSend(P); S.pads.push(P); }
const held = new THREE.Mesh(new THREE.CircleGeometry(PADR * 0.95, 40), new THREE.MeshBasicMaterial({ color: '#0b1430', transparent: true, opacity: 0.25, depthWrite: false })); held.rotation.x = -Math.PI / 2; held.visible = false; s.g.add(held);

const padAt = (P) => (P.site ? [sites[P.site].x, sites[P.site].y, sites[P.site].z] : TRAY[P.i]);
function putPad(P, pos = padAt(P), lift = 0) { P.base = [pos[0], pos[1] + lift, pos[2]]; P.p.group.position.set(...P.base); }
// a pad moves along a gentle curve; `arc` is how high it rises half-way
function glide(P, to, sec, arc = 0) { const from = [...P.base], id = ++P.anim;
  return tw(sec, (k) => { if (P.anim !== id) return; const e = ease(k); putPad(P, [from[0] + (to[0] - from[0]) * e, from[1] + (to[1] - from[1]) * e + Math.sin(Math.PI * k) * arc, from[2] + (to[2] - from[2]) * e]); })
    .then(() => { if (P.anim !== id) return false; putPad(P, to); return true; }); }
// a press on a pad: the note, a swell to 1.15 of its size that settles in 0.18 seconds, and eight sparks of the fleet's colour
function pressFx(P) { const g = P.p.group, id = ++P.swell || (P.swell = 1); tw(0.18, (k) => { if (P.swell === id) g.scale.setScalar(PADK * (1.15 - 0.15 * ease(k))); }); sparks(...P.base); }
// what the pads do every frame: the hover glow and lift, the tilt while dragged, and the rim lights
function padsTick(t) { for (const P of S.pads) { const tgt = P === S.hover && !S.held && !S.sel && !S.locked && P.anim >= 0 ? 1 : 0; P.hov += (tgt - P.hov) * 0.25;
    const g = P.p.group; g.position.set(P.base[0], P.base[1] + P.hov * 0.75, P.base[2]); g.rotation.set(P.tilt[1], 0, -P.tilt[0]); P.tilt = P.tilt.map((v) => v * 0.85); g.userData.hov = P.hov; P.p.glow.material.opacity = P.hov * 0.35;
    const lit = !!P.site; if (P.lit !== lit) { P.lit = lit; P.p.setLights(lit); } const fast = t - P.flash < 1, run = fast ? Math.floor((t - P.flash) * 16) % 8 : Math.floor(S.tt * 8) % 8;   // S.tt is the town's own clock, so each halo sits on the shared light that is on
    P.p.bulbs.forEach((b, k) => { let on = P.site && (fast || k === run || k === (run + 7) % 8); if (fast && k > run) on = false; b.halo.material.opacity = on ? (k === run ? 0.95 : 0.6) : 0; }); } }
const placed = () => S.pads.filter((P) => P.site).sort((a, b) => a.seq - b.seq);
const placedSites = () => placed().map((P) => P.site);
const padOn = (n) => S.pads.find((P) => P.site === n);
function spot(name) { const m = /^tray(\d)$/.exec(name), q = /^site(\d)$/.exec(name); if (m) { const t = TRAY[+m[1]]; return spotOf(t[0], t[1] + 0.8, t[2]); } if (q) { const st = sites[+q[1]]; return st ? spotOf(st.x, st.y + 0.5, st.z) : null; } return null; }

// rings: pale while nothing is held; while a pad is held (dragged or picked by a click) every free ring glows, pulses and shows its name
// after the played review: a ring that a building hides from the table view (the Hill Top green, behind the hospital) is drawn through the building
// while a pad is held, so that it can always be seen; this is worked out once, from the camera, the first time a pad is held
let hiddenRings = null;
function findHiddenRings() { hiddenRings = new Set(); s.g.updateMatrixWorld(true); const no = new Set([held]); for (const st of sites) if (st) { no.add(st.ring); no.add(st.fill); no.add(st.ring.children[0]); } for (const P of S.pads) { P.p.group.traverse((q) => no.add(q)); no.add(P.ring); }
  const meshes = []; s.g.traverse((o) => { const m = o.material; if (o.isMesh && !no.has(o) && m && !(m.transparent && m.opacity < 0.3)) meshes.push(o); });
  const rc = new THREE.Raycaster(), E = cam.position.clone();
  for (const st of sites) { if (!st) continue; let blocked = 0; for (let k = 0; k < 8; k++) { const a = k / 8 * Math.PI * 2, p = new THREE.Vector3(st.x + Math.sin(a) * 3.9, st.y + 0.15, st.z + Math.cos(a) * 3.9), dir = E.clone().sub(p), L = dir.length(); rc.set(p, dir.normalize()); rc.near = 0.05; rc.far = L; if (rc.intersectObjects(meshes, false).length) blocked++; }
    if (blocked >= 2) hiddenRings.add(st.n); } }
// everything in the town that can stand in front of a held pad: the buildings, trees and ground, but not the pads, rings and signs of the level
const OCC = new THREE.Raycaster(); let occList = null;
function occluders() { if (occList) return occList; s.g.updateMatrixWorld(true); const no = new Set([held, flagG]); for (const st of sites) if (st) { no.add(st.ring); no.add(st.fill); } for (const P of S.pads) { P.p.group.traverse((q) => no.add(q)); no.add(P.ring); }
  const out = []; const walk = (o) => { if (no.has(o) || !o.visible) return; const m = o.material; if ((o.isMesh || o.isInstancedMesh) && m && !(m.transparent && m.opacity < 0.3)) out.push(o); for (const c of o.children) walk(c); }; walk(s.g); occList = out; return out; }
// the screen box of a flat disc of radius R round a point, in the page's pixels
function discBox(x, y, z, R) { const p = [spotOf(x, y, z), spotOf(x + R, y, z), spotOf(x - R, y, z), spotOf(x, y, z + R), spotOf(x, y, z - R)]; const xs = p.map((q) => q[0]), ys = p.map((q) => q[1]);
  return { l: Math.min(...xs), r: Math.max(...xs), t: Math.min(...ys), b: Math.max(...ys), cx: p[0][0], cy: p[0][1] }; }
const hits = (a, b, m = 0) => a.l < b.r + m && a.r > b.l - m && a.t < b.b + m && a.b > b.t - m;
// after the played review: each name stands beside its ring, never on a ring, on the held pad, on another name or under a sign; the ring the held pad
// would land on is named first, then the rings nearest the pad.
// The second played review: every free ring's name shows while a pad is held. A name stands right beside its ring when there is room; when there is not,
// it stands further out and a thin line joins it to its ring. A name always stands over the board, never in the sky or out over the room, and once it
// has a good place it keeps it while that place stays good, so that the names do not jump about while the pad moves.
const NAME_SVG = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); NAME_SVG.setAttribute('class', 'name-lines'); NAME_SVG.setAttribute('aria-hidden', 'true');
NAME_SVG.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:2;overflow:visible'; view.insertBefore(NAME_SVG, document.getElementById('plates'));
const NR = new THREE.Raycaster(), NV = new THREE.Vector2(), NPL = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0.6), NH = new THREE.Vector3();
// whether a point of the page lies over the board: the line of sight through it meets the board's top inside its oval (centre x -3, radii 88 and 70);
// with `table`, over the table round the board is good enough (its top runs from x -120 to 114 and z -106 to 102)
function overBoard(px, py, table = false) { const r = canvas.getBoundingClientRect(); NV.set((px - r.left) / r.width * 2 - 1, -((py - r.top) / r.height) * 2 + 1); NR.setFromCamera(NV, cam);
  if (!NR.ray.intersectPlane(NPL, NH)) return false; if (((NH.x + 3) / 86) ** 2 + (NH.z / 68) ** 2 <= 1) return true; return table && Math.abs(NH.x + 3) < 112 && Math.abs(NH.z + 2) < 98; }
// the point where the line from the middle of a ring towards (x, y) leaves the ring's screen oval
function ringEdge(R, x, y) { const ax = Math.max(4, (R.r - R.l) / 2), ay = Math.max(3, (R.b - R.t) / 2), dx = x - R.cx, dy = y - R.cy, L = Math.hypot(dx / ax, dy / ay) || 1; return [R.cx + dx / L, R.cy + dy / L]; }
// the nearest point of a box to (x, y)
const nearIn = (b, x, y) => [Math.max(b.l, Math.min(b.r, x)), Math.max(b.t, Math.min(b.b, y))];
const segHits = (a, b, box, m = 2) => { for (let k = 1; k < 16; k++) { const x = a[0] + (b[0] - a[0]) * k / 16, y = a[1] + (b[1] - a[1]) * k / 16; if (x > box.l - m && x < box.r + m && y > box.t - m && y < box.b + m) return true; } return false; };
function placeNames(active, mover) { const cr = canvas.getBoundingClientRect(), vr = view.getBoundingClientRect(), V = { l: cr.left + 4, t: cr.top + 4, r: cr.right - 4, b: cr.bottom - 4 };
  const free = sites.filter((st) => st && !st.name.hide); const lines = [];
  if (!active || !free.length) { for (const st of sites) if (st) st.nameAt = null; if (NAME_SVG.childElementCount) NAME_SVG.replaceChildren(); return; }
  const rb = {}; for (const st of sites) if (st && st.ring.visible) rb[st.n] = discBox(st.x, st.y + 0.12, st.z, 5.0);
  const pad = mover ? discBox(mover.base[0], mover.base[1] + 0.3, mover.base[2], PADR) : null; const pc = pad ? [pad.cx, pad.cy] : [0, 0];
  const signs = [...document.querySelectorAll('.top > *, .plate.speech')].filter((q) => q.style.visibility !== 'hidden' && q.style.display !== 'none').map((q) => { const r = q.getBoundingClientRect(); return { l: r.left, t: r.top, r: r.right, b: r.bottom }; }).filter((q) => q.r > q.l);
  free.forEach((st) => { st.pri = st === S.target ? -1 : Math.hypot(rb[st.n].cx - pc[0], rb[st.n].cy - pc[1]); }); free.sort((a, b) => a.pri - b.pri);
  const done = [];
  for (const st of free) { const el = st.name.el; if (el.offsetWidth) { st.w = el.offsetWidth; st.h = el.offsetHeight; } const w = st.w || 120, h = st.h || 30, R = rb[st.n], A = spotOf(st.x, st.y + 0.3, st.z);
    const order = { [RIGHT]: ['r', 'l', 'u', 'd'], [LEFT]: ['l', 'r', 'u', 'd'] }[NAME_AT[st.n]] || (st.n === 2 ? ['u', 'r', 'l', 'd'] : ['d', 'r', 'l', 'u']);
    const diag = ['ur', 'ul', 'dr', 'dl'];
    const out = (side, g) => { const d = g * 0.7; return { r: [R.r + g, R.cy - h / 2], l: [R.l - g - w, R.cy - h / 2], u: [R.cx - w / 2, R.t - g - h], d: [R.cx - w / 2, R.b + g],
      ur: [R.r + d, R.t - d - h], ul: [R.l - d - w, R.t - d - h], dr: [R.r + d, R.b + d], dl: [R.l - d - w, R.b + d] }[side]; };
    const tries = []; for (const g of [8, 30, 56, 86, 120, 160, 210, 270]) for (const q of [...order, ...diag]) tries.push(out(q, g));
    const lineOf = (x, y) => { const b = { l: x, t: y, r: x + w, b: y + h }, c = nearIn(b, R.cx, R.cy), e = ringEdge(R, c[0], c[1]); return Math.hypot(c[0] - e[0], c[1] - e[1]) > 2 ? [e, c] : null; };   /* the third played review: every name is joined to its ring by a line, however near it stands */
    const ok = (x, y, strict, table = false, loose = false) => { const b = { l: x, t: y, r: x + w, b: y + h }; if (b.l < V.l || b.r > V.r || b.t < V.t || b.b > V.b) return false; if (pad && hits(b, pad, 4)) return false;
      if (![[b.l - 4, b.t - 4], [b.r + 4, b.t - 4], [b.l - 4, b.b + 4], [b.r + 4, b.b + 4]].every(([px, py]) => overBoard(px, py, table))) return false;   /* never in the sky, with a little room to spare */
      if (!loose && lines.some((M) => segHits(M[0], M[1], b, 3))) return false;   /* never across another name's line */
      if (Object.values(rb).some((q) => hits(b, q, 3)) || done.some((q) => hits(b, q, 4))) return false; if (strict && signs.some((q) => hits(b, q, 2))) return false;
      const L = lineOf(x, y); if (L) { if (pad && segHits(L[0], L[1], pad, 2)) return false; if (done.some((q) => segHits(L[0], L[1], q, 2))) return false;
        if (!loose && Object.entries(rb).some(([n, q]) => +n !== st.n && segHits(L[0], L[1], q, 1))) return false; if (!loose && lines.some((M) => crosses(M, L))) return false; }
      return true; };
    const keepAt = st.nameAt ? [R.cx + st.nameAt[0], R.cy + st.nameAt[1]] : null;
    const at = (keepAt && ok(...keepAt, true, true) ? keepAt : null) || tries.find(([x, y]) => ok(x, y, true)) || tries.find(([x, y]) => ok(x, y, true, true)) || tries.find(([x, y]) => ok(x, y, false, true)) || tries.find(([x, y]) => ok(x, y, false, true, true));   /* the third played review: as a last try, a line may cross another line or pass a ring, rather than a name be missing */
    if (!at) { el.style.visibility = 'hidden'; st.nameOff = true; st.nameAt = null; continue; } st.nameOff = false; st.nameAt = [at[0] - R.cx, at[1] - R.cy];
    el.style.transform = `translate(${Math.round(at[0] - A[0])}px, ${Math.round(at[1] - A[1])}px)`; done.push({ l: at[0], t: at[1], r: at[0] + w, b: at[1] + h });
    const L = lineOf(...at); st.hasLine = !!L; if (L) lines.push(L); }
  const svg = lines.map(([a, b]) => { const ax = a[0] - vr.left, ay = a[1] - vr.top, bx = b[0] - vr.left, by = b[1] - vr.top;
    return `<line x1="${ax.toFixed(1)}" y1="${ay.toFixed(1)}" x2="${bx.toFixed(1)}" y2="${by.toFixed(1)}" stroke="#ffffff" stroke-width="6" stroke-linecap="round" opacity="0.9"/><line x1="${ax.toFixed(1)}" y1="${ay.toFixed(1)}" x2="${bx.toFixed(1)}" y2="${by.toFixed(1)}" stroke="#1d2a44" stroke-width="2.8" stroke-linecap="round"/><circle cx="${ax.toFixed(1)}" cy="${ay.toFixed(1)}" r="4" fill="#1d2a44" stroke="#ffffff" stroke-width="1.5"/>`; }).join('');
  if (NAME_SVG.innerHTML !== svg) NAME_SVG.innerHTML = svg; S.nameLines = lines.length; }
// whether two lines cross
function crosses([a, b], [c, d]) { const o = (p, q, r) => Math.sign((q[0] - p[0]) * (r[1] - p[1]) - (q[1] - p[1]) * (r[0] - p[0])); return o(a, b, c) !== o(a, b, d) && o(c, d, a) !== o(c, d, b); }
function rings(t = performance.now() / 1000) {
  const active = !!(S.held || S.sel), mover = S.held || S.sel; if (active && !hiddenRings) findHiddenRings();
  if (!S.held && !S.sel) S.target = null;
  for (const st of sites) { if (!st) continue; const taken = S.pads.some((P) => P.site === st.n && P !== mover); st.ring.visible = st.fill.visible = !taken;
    const tg = active && S.target === st, k = tg ? 1.3 : active ? 1 + Math.sin(t * 6) * 0.08 : 1; st.ring.scale.set(k, k, 1); st.ring.material.opacity = active ? 1 : 0.5; st.ring.material.color.copy(YELLOW).multiplyScalar(active ? 1.35 : 1); if (tg) st.ring.material.color.lerp(new THREE.Color('#ffffff'), 0.45);
    st.fill.material.opacity = tg ? 0.8 : active ? 0.55 : 0.25; st.name.hide = !active || taken;
    const through = active && hiddenRings && hiddenRings.has(st.n) && !(S.held && tg); st.ring.material.depthTest = st.fill.material.depthTest = st.ring.children[0].material.depthTest = !through; st.ring.children[0].material.opacity = active ? 0.9 : 0.55; }
  placeNames(active, mover);
  for (const P of S.pads) { const on = S.step === 'send' && P.site && !P.sent && !S.locked && !S.sending && P !== mover; P.ring.visible = on; P.sendSign.hide = !on;
    if (on) { const [x, y, z] = padAt(P), k = 1 + Math.sin(t * 5 + P.i) * 0.06; P.ring.position.set(x, y + 0.9, z); P.ring.scale.set(k, k, 1); const side = P.site === 6 && S.pads.some((Q) => Q.site === 5), low = !side && (P.site === 5 || P.site === 6); /* with pads on both 5 and 6, the sign of 6 stands to the right of its pad so the two signs do not stack */ P.sendSign.el.classList.toggle('under', low); P.sendSign.pos.set(side ? x + PADR + 7 : x, y + 2, side ? z + 2 : low ? z + PADR + 1 : z - PADR - 1); } }
}

// ---- moving the pads with the mouse ---------------------------------------------------------------------------------------------------------
const ray = new THREE.Raycaster(), ndc = new THREE.Vector2(), PL = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0), HIT = new THREE.Vector3();
function rayAt(e) { const r = canvas.getBoundingClientRect(); ndc.set((e.clientX - r.left) / r.width * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1); ray.setFromCamera(ndc, cam); }
const onPlane = (y) => { PL.constant = -y; return ray.ray.intersectPlane(PL, HIT) ? [HIT.x, HIT.z] : null; };
function padUnder(e) { const r = canvas.getBoundingClientRect(); let best = null, bd = Infinity;
  for (const P of S.pads) { const [x, y, z] = P.p.group.position.toArray(), c = project(x, y + 0.6, z, r), ed = project(x + PADR, y + 0.6, z, r), rad = Math.max(24, Math.hypot(ed[0] - c[0], ed[1] - c[1]) * 1.1), d = Math.hypot(e.clientX - c[0], e.clientY - c[1]); if (d < rad && d < bd) { bd = d; best = P; } }
  return best; }
function siteUnder(mover) { let best = null, bd = 9; for (const st of sites) { if (!st) continue; const other = S.pads.find((P) => P.site === st.n && P !== mover); if (other) continue; const q = onPlane(st.y); if (!q) continue; const d = Math.hypot(q[0] - st.x, q[1] - st.z); if (d < bd) { bd = d; best = st; } } return best; }
function trayUnder() { const q = onPlane(-0.6); return q && q[1] > 60 && q[1] < 82 && Math.abs(q[0]) < 30; }
const movable = (P) => !S.locked && !S.sending && !P.busy && (S.step === 'place' || S.step === 'send');
let press = null;
canvas.addEventListener('pointerdown', (e) => { if (!S.air) { S.air = true; try { SKY.ambience(12); } catch (er) { /* no sound */ } }   // the shared town's quiet bed of open air, after the first press
  if (e.button !== 0 || S.locked || !(S.step === 'place' || S.step === 'send')) return; rayAt(e); press = { x: e.clientX, y: e.clientY, P: padUnder(e), drag: false }; if (press.P && movable(press.P)) { pressFx(press.P); beep(600, 0.05); } try { canvas.setPointerCapture(e.pointerId); } catch (er) { /* fine */ } });
canvas.addEventListener('pointermove', (e) => {
  rayAt(e); hotGroup(e); if (!press) { const P = (S.step === 'place' || S.step === 'send') && !S.locked ? padUnder(e) : null; S.hover = P; if (S.sel) S.target = siteUnder(S.sel); view.classList.toggle('point', !!P || !!S.target); return; }
  if (!press.drag && press.P && movable(press.P) && Math.hypot(e.clientX - press.x, e.clientY - press.y) > 6) { press.drag = true; if (S.sel) unselect(); S.held = press.P; S.held.anim++; S.hover = null; view.classList.add('grabbing'); whoosh(); }
  if (press.drag) { press.lastE = { clientX: e.clientX, clientY: e.clientY }; dragAt(press.lastE); }
});
// the neighbourhood under the pointer (within 70 pixels of its middle) shows its walk sign first
function hotGroup(e) { const r = view.getBoundingClientRect(); let best = null, bd = 70; for (const g of Object.values(groups)) { const v = new THREE.Vector3(g.x, g.y + 2, g.z).project(cam), d = Math.hypot((v.x + 1) / 2 * r.width + r.left - e.clientX, (1 - v.y) / 2 * r.height + r.top - e.clientY); if (d < bd) { bd = d; best = g; } } S.hotG = best; }
// the held pad follows the pointer; this runs on every move and on every frame, so that the pad stays under the pointer while the camera leans in
function dragAt(e) { rayAt(e); const st = siteUnder(S.held), lift = 4; S.target = st;
  /* after the played review: the pad is no longer pulled on to a ring; it stays exactly under the pointer at the height it would land at, and the ring it
     would land on lights up instead (see rings()). The height and the point under the pointer are worked out together, a few times over, on a slope */
  let y = st ? st.y : 0, q = onPlane(y + lift); if (!st) for (let k = 0; k < 4 && q; k++) { y = groundAt(q[0], q[1]); q = onPlane(y + lift) || q; }
  if (q) { // it tilts into its movement
    const P = S.held, was = P.base; let at = [q[0], y, q[1]];
    /* where a building or a tree stands between the eye and that point, the pad comes forward along the same line of sight until it is in front of it,
       so that it is always seen, still exactly under the pointer */
    { const want = new THREE.Vector3(q[0], y + lift, q[1]), o = ray.ray.origin, L = want.distanceTo(o); OCC.ray.copy(ray.ray); OCC.near = 0.1; OCC.far = L; const h = OCC.intersectObjects(occluders(), false)[0];
      if (h) { const k = Math.max(1, h.distance - 3), p2 = o.clone().addScaledVector(ray.ray.direction, k); at = [p2.x, p2.y - lift, p2.z]; } }
    putPad(P, at, lift); P.tilt = [Math.max(-0.35, Math.min(0.35, P.tilt[0] + (q[0] - was[0]) * 0.04)), Math.max(-0.35, Math.min(0.35, P.tilt[1] + (q[1] - was[2]) * 0.04))];
    held.visible = true; held.position.set(q[0], y + 0.15, q[1]); } }
// the lean while placing: in over about a third of a second towards the held pad (or the pad just set down, for 1.8 seconds), and out again
let leanT = 0;
function leanTick(t) { const dt = Math.min(0.1, t - (leanT || t)); leanT = t;
  /* the second played review: no lean at all while a pad is held; the lean keeps its value, so that the camera does not jump when the pad is let go */
  if (holding()) { LEANP.until = -9; if (press && press.drag && press.lastE && S.held) dragAt(press.lastE); return; }
  const want = t < LEANP.until ? LEANP.want : null;
  if (want) { LEANP.p = LEANP.p ? LEANP.p.map((v, i) => v + (want[i] - v) * Math.min(1, dt * 2.5)) : [...want]; }
  LEANP.k = Math.max(0, Math.min(1, LEANP.k + (want ? dt / 0.35 : -dt / 0.8)));
  if (press && press.drag && press.lastE && S.held) dragAt(press.lastE); }
canvas.addEventListener('pointerup', (e) => { if (!press) return; const pr = press; press = null; rayAt(e); view.classList.remove('grabbing');
  if (pr.drag) { const P = S.held; S.held = null; held.visible = false; const st = siteUnder(P); S.target = null; if (st) placeOn(P, st.n); else if (trayUnder() && P.site) toTray(P); else { springBack(P); missed(); } return; }
  const P = padUnder(e);
  /* the second played review: a click on a placed pad no longer sends its parcels; it picks the pad up, the same as in the tray, and a click on a ring moves it.
     Its parcels are sent with its own 'Send parcels here' button */
  if (P && movable(P)) { if (S.sel === P) unselect(); else { if (S.sel) unselect(); S.sel = P; glide(P, [...padAt(P)].map((v, k) => (k === 1 ? v + 2 : v)), 0.15); says(['Now click a yellow ring to put this pad there.']); } return; }   /* placeholder words, QUESTIONS.md 41 */
  if (S.sel) { const sel = S.sel, st = siteUnder(sel); unselect(); S.target = null; if (st) placeOn(sel, st.n); else if (trayUnder() && sel.site) toTray(sel); else missed(); }
});
function unselect() { const P = S.sel; S.sel = null; if (P) glide(P, padAt(P), 0.15); }
// let go where it does not fit: back along a curve with a lower, softer note
// after the played review: a pad let go away from every ring goes back, and Florence says how to place it, both ways (placeholder words, QUESTIONS.md 41)
function missed() { says([S.step === 'send' ? 'That pad went back. To move a pad, let go of it over a yellow ring, or click it and then click a ring. To send its parcels, click \u201cSend parcels here\u201d.' : 'That pad went back. Let go of a pad over a yellow ring. Or click a pad, then click a yellow ring.']); }
function springBack(P) { beep(330, 0.08, 'sine', 0.05); glide(P, padAt(P), 0.38, 3); }
// set down on a site: the last stretch down, a soft knock, a small ring of dust and the note
function setDown(P, note) { const id = P.anim + 1; glide(P, padAt(P), P.base[1] - padAt(P)[1] > 1 || Math.hypot(P.base[0] - padAt(P)[0], P.base[2] - padAt(P)[2]) > 1 ? 0.22 : 0.12, 0).then((ok) => {
  if (!ok || P.anim !== id) return; SKY.thud(true); note(); const [x, y, z] = padAt(P); dust(x, y, z); P.flash = now(); /* the second played review: no lean after a set-down either, so that the next pad does not move away under the pointer */ }); }

function placeOn(P, n) {
  if (P.site === n) { putPad(P); return; }
  const before = Mo.walks(placedSites(), S.mk); if (P.sent) clearSent(P);
  if (P.site) { const q = spotOf(sites[n].x, sites[n].y + 0.5, sites[n].z); found(DISCOVERIES, 'pads.compare', { at: q }); }   // a pad that stood on one site is set on another, so the walk has been said for both
  clearPreview(P); P.site = n; if (!P.seq) P.seq = ++S.seqN; counts.decisions++;
  const pitch = 520 + 90 * placed().length; setDown(P, () => beep(pitch, 0.1));
  const after = Mo.walks(placedSites(), S.mk); setSigns();
  for (const g of Object.values(groups)) if (before[g.h.id].n > Mo.SHORT && after[g.h.id].n <= Mo.SHORT) cheerOnce(g); { const st = sites[n]; roomPoint(st.x, st.z); }
  const better = Object.keys(Mo.SITES[n].serves).filter((id) => after[id].n < before[id].n && after[id].from === n); if (better.length) preview(P, better);
  const words = [Mo.placeSentence(n, before, after)];
  if (placed().length === 3) { words.push('All 3 pads are placed. Now send the parcels: click \u201cSend parcels here\u201d beside each pad. To move a pad first, drag it, or click it and then click a ring.'); toSend(); }
  says(words);
}
function toTray(P) { if (P.sent) clearSent(P); clearPreview(P); P.site = 0; P.seq = 0; setDown(P, () => beep(380, 0.08)); setSigns(); if (S.step === 'send') { S.step = 'place'; setStep('Place 3 landing pads'); }
  says(['People walk to a pad to collect their parcels, and everybody would like a short walk. Drag each pad on to a yellow ring, or click a pad and then click a ring.']); }
function toSend() { flagG.visible = false; S.step = 'send'; setStep('Send the parcels'); }

// ---- sending the parcels ---------------------------------------------------------------------------------------------------------------------
const F = () => (S.tries.length ? 0.5 : 1);   // from the second try on, everything takes half as long
const parcelBox = (parent, x, y, z, k = PADK) => blk(parent, x, z, 0.8 * k, 0.8 * k, y, 0.8 * k, '#c9a36b');
const walkers = [], dots = [];
// the dots of a walk: thick white blocks on a dark edge, large enough to read from the table view (decision 2)
const DOT = new THREE.MeshBasicMaterial({ color: '#ffffff' }), DOTEDGE = new THREE.MeshBasicMaterial({ color: '#1f2a44' }), DOTG = new THREE.BoxGeometry(1.6, 0.3, 1.6), EDGEG = new THREE.BoxGeometry(2.3, 0.2, 2.3);
function dotted(a, b, yEnd) { const list = dotLine(a, b, yEnd); dots.push(...list); return list; }
function dotLine(a, b, yEnd) { const n = Math.max(2, Math.floor(Math.hypot(b[0] - a[0], b[2] - a[2]) / 3)), list = [];
  for (let k = 1; k < n; k++) { const f = k / n, x = a[0] + (b[0] - a[0]) * f, z = a[2] + (b[2] - a[2]) * f, y = walkY(a, b, f, yEnd); const m = new THREE.Mesh(DOTG, DOT); m.position.set(x, y + 0.25, z);
    const e = new THREE.Mesh(EDGEG, DOTEDGE); e.position.y = -0.18; m.add(e); s.g.add(m); list.push(m); }
  return list; }
// the height of a walker part of the way along: on the ground, and over the last stretch up to a pad on a roof or on the jetty
function walkY(a, b, f, yEnd) { const x = a[0] + (b[0] - a[0]) * f, z = a[2] + (b[2] - a[2]) * f, g = groundAt(x, z); return f > 0.75 && yEnd > g ? g + (yEnd - g) * (f - 0.75) / 0.25 : g; }
// when a pad is set down, the walk of its neighbourhood draws itself as a dotted line, and one of them walks along it to the pad
const previews = new Map();
function clearPreview(P) { const list = previews.get(P); if (!list) return; previews.delete(P); for (const o of list) (o.dispose ? o.dispose() : o.removeFromParent()); }
function preview(P, ids) { clearPreview(P); const me = stage.run, st = sites[P.site], list = []; previews.set(P, list); const alive = () => me === stage.run && previews.get(P) === list;
  for (const id of ids) { const g = groups[id], dir = Math.atan2(g.x - st.x, g.z - st.z), edge = [st.x + Math.sin(dir) * (PADR - 0.5), st.y, st.z + Math.cos(dir) * (PADR - 0.5)], from = [g.x, groundAt(g.x, g.z + 3), g.z + 3];
    const line = dotLine(from, edge, st.y + 0.75); list.push(...line); line.forEach((m) => { m.visible = false; });
    tw(0.6, (k) => { if (alive()) line.forEach((m, i) => { m.visible = i < k * line.length + 0.5; }); }).then(() => { if (!alive()) return;
      const fig = child(s.g, { k: BIG, ...g.look[0] }, { at: from, heading: 0 }), out = Math.atan2(edge[0] - from[0], edge[2] - from[2]); list.push(fig);
      tw(1.8, (k) => { if (!alive()) return; const x = from[0] + (edge[0] - from[0]) * k, z = from[2] + (edge[2] - from[2]) * k; fig.set(x, walkY(from, edge, k, st.y + 0.75) + Math.abs(Math.sin(k * 22)) * 0.25, z, out); })
        .then(() => { if (!alive()) return; fig.set(edge[0], st.y + 0.75, edge[2], 0); fig.wave(1.2); return wait(1.6); }).then(() => { if (alive()) clearPreview(P); }); }); } }
// one walker from a group to a point and back, with a parcel on the way back, in `sec` seconds
async function walk(g, to, yEnd, sec) {
  const me = stage.run, from = [g.x, groundAt(g.x, g.z + 3), g.z + 3], fig = child(s.g, { k: BIG, ...g.look[0] }, { at: from, heading: 0 }); walkers.push(fig);
  dotted(from, to, yEnd); const out = Math.atan2(to[0] - from[0], to[2] - from[2]), box = parcelBox(fig.group, 0, 2.6, 2.3, 2.4); box.visible = false;
  const go = (a, b, k, back) => { const f = back ? 1 - k : k, x = from[0] + (to[0] - from[0]) * f, z = from[2] + (to[2] - from[2]) * f; fig.set(x, walkY(from, to, f, yEnd) + Math.abs(Math.sin(k * 26)) * 0.25, z, back ? out + Math.PI : out); };
  await tw(sec * 0.44, (k) => go(from, to, k, false)); if (me !== stage.run) return;
  fig.setArms(['fwd', 'fwd']); box.visible = true; await wait(sec * 0.08); if (me !== stage.run) return;
  await tw(sec * 0.44, (k) => go(from, to, k, true)); if (me !== stage.run) return;
  fig.set(...from, 0);
}
function clockTo(min) { S.clockMin = min; const h = 12 + Math.floor(min / 60), m = min % 60; town.setClock(h, m); }
function clickSend(P) { if (S.step !== 'send' || !P.site || P.sent || S.locked || S.sending) return; send(P); }
/* for checking only: a picture takes 4 to 8 seconds on the test machine, longer than the low view, so the play script can hold the low view with
   window.sky.holdClose(true) before the press and let it go with holdClose(false); the time it was held is not counted in the longest wait */
let CLOSEHOLD = false; const untilFree = async (P) => { while (CLOSEHOLD && P.holdMe) await new Promise((r) => setTimeout(r, 100)); };
async function send(P) {
  const me = stage.run, f = F(), st = sites[P.site], [x, y, z] = [st.x, st.y, st.z], top = y + 0.75, n = P.site;
  if (!S.pads.some((Q) => Q.sent)) heldBreath();   // the test begins with the first pad that is sent
  clearPreview(P); P.sent = true; P.busy = true; P.holdMe = CLOSEHOLD;   /* only a pad sent while the hold is on is held */
   beep(700, 0.08); pressFx(P); let hm = null; try { hm = SKY.hum('drone'); hm.near(0.35); } catch (e) { /* no sound */ } const m0 = S.clockMin; tw(5 * f, (k) => clockTo(m0 + Math.round(20 * k)));
  const last = S.pads.every((Q) => Q.sent); if (last) { S.locked = true; S.sentAt = performance.now(); }
  // the low view (the director's decision 2 after the review): it glides in from 0.4 to 1 second, holds about 2 seconds while the first drones land
  // and the people there react, and glides back to the table from 3 to 3.6 seconds; at double speed every time is halved
  S.sending = P; closeView(n); wait(0.4 * f).then(() => { if (me === stage.run && S.sending === P) return tw(0.6 * f, (k) => { if (S.sending === P) CLOSE.k = Math.max(CLOSE.k, k); }); });
  wait(3 * f).then(async () => { await untilFree(P); if (me === stage.run && S.sending === P) return tw(0.6 * f, (k) => { if (S.sending === P) CLOSE.k = Math.min(CLOSE.k, 1 - k); }); });
  rings();
  // the four drones
  const L = POINTS.launch;
  for (let k = 0; k < 4; k++) (async () => { await wait(0.6 * f * k); if (me !== stage.run) return;
    const d = drone(s.g, { colour, size: 2.5, parcel: false }), box = parcelBox(d.body, 0, -0.82, 0, 1); d.set(L[0], L[1], L[2], 0); flying.push(d);
    const land = top + 2.1, out = [[L[0], 22, L[2]], [x, 22, z], [x, land, z]], len = pathLen([L, ...out]);
    await flyTo(d, out, len / (1.4 * f)); if (me !== stage.run) return;
    box.removeFromParent(); dust(x, top, z, s.g, 4.6); if (k === 0) { SKY.thud(); P.flash = now(); } const a = (k / 4) * Math.PI * 2 + Math.PI / 4; P.parcels.push(parcelBox(s.g, x + Math.cos(a) * 4.3, top, z + Math.sin(a) * 4.3, 2));
    if (k === 0) { landed(n, f); says([Mo.sentWords(n)]); }
    await wait(0.2 * f); if (me !== stage.run) return;
    const back = [[x, 22, z], [L[0], 22, L[2]], L]; await flyTo(d, back, pathLen([[x, land, z], ...back]) / (1.4 * f)); if (me !== stage.run) return;
    flying.splice(flying.indexOf(d), 1); d.dispose(); })();
  if (n === 4) planeIn(f);
  for (const id of Object.keys(Mo.SITES[n].serves)) { const g = groups[id], dir = Math.atan2(g.x - x, g.z - z), edge = [x + Math.sin(dir) * (PADR - 0.5), y, z + Math.cos(dir) * (PADR - 0.5)];
    wait(0.4 * f).then(() => { if (me === stage.run) walk(g, edge, top, 4.4 * f); }); }
  await wait(5 * f); try { hm && hm.stop(); } catch (e) { /* fine */ } if (me !== stage.run) return;
  { const t0 = performance.now(); await untilFree(P); if (S.locked) S.sentAt += performance.now() - t0; } if (me !== stage.run) return;
  CLOSE.k = 0; S.sending = null; if (speech[n]) bubble(n, false);
  P.busy = false; says([Mo.sentWords(n)]);
  if (S.pads.every((Q) => Q.sent && !Q.busy)) finish(me);
  else rings();
}
const pathLen = (pts) => { let l = 0; for (let k = 1; k < pts.length; k++) l += Math.hypot(pts[k][0] - pts[k - 1][0], pts[k][1] - pts[k - 1][1], pts[k][2] - pts[k - 1][2]); return l; };
// what happens at a site when the first drone lands there
function landed(n, f) {
  const st = sites[n];
  if (n === 2) { roomReact('worry'); school(true); bell(); bubble(2, true); say(2, true); lean([st.x, 0, st.z]); hurt(); }
  else if (n === 8) { roomReact('worry'); pose(groups.old, 'ears'); bubble(8, true); say(8, true); whoosh(); lean([st.x, 0, st.z]); hurt(); }
  else if (n === 5) { roomReact('worry'); town.herons.flyUp(); flap(); bubble(5, true); say(5, true); lean([st.x, 0, st.z]); hurt(); }
  else if (n !== 4) for (const id of Object.keys(Mo.SITES[n].serves)) if (groups[id].pose !== 'ears') { pose(groups[id], 'cheer'); jump(groups[id]); }
}
// the aeroplane comes in along the meadow's dotted line (the path of the town's own landing), and climbs away as the first drone comes down across it
function planeIn(f) { const a = town.plane.craft, v = 37 / f, x0 = 34 - v * 1.2 * f, me = stage.run;
  tw(1.2 * f, (k) => { const x = x0 + v * 1.2 * f * k; let yy = 22, zz = 15, pitch = 0; if (x > 18) { const q = (x - 18) / 44; yy = 22 * (1 - q); zz = 15 - 3 * q * q; pitch = 0.06; } a.set(x, yy, zz, Math.PI / 2); a.setTilt(pitch, 0); })
    .then(() => { if (me !== stage.run) return; town.plane.climbAway(6 * f); alertSound(); if (S.sending && S.sending.site === 4) bubble(4, true); say(4, true); lean([39, 0, 15]); hurt(); }); }
// moving a pad after it was sent clears what was sent there
function clearSent(P) { P.sent = false; for (const b of P.parcels) b.removeFromParent(); P.parcels = []; if (speech[P.site]) say(P.site, false);
  if (P.site === 2) school(false); if (P.site === 5) town.herons.settle(); if (P.site === 4) town.plane.park();
  for (const id of Object.keys(Mo.SITES[P.site].serves)) pose(groups[id], 'down'); }
const flying = [];

// all three are sent: the neighbourhoods that still walk more than 3 minutes go to the Depot and shrug, and then the result
let finishing = false;
async function finish(me) {
  if (finishing) return; finishing = true;
  const f = F(), w = Mo.walks(placedSites(), S.mk);
  for (const g of Object.values(groups)) { const ww = w[g.h.id]; if (ww.n <= Mo.SHORT) continue; pose(g, 'shrug'); if (!ww.from) walk(g, DEPOT_DOOR, 0, 4 * f); }
  await wait(4 * f + 0.1); finishing = false; if (me !== stage.run) return;
  counts.longestWait = Math.max(counts.longestWait, Math.round((performance.now() - S.sentAt) / 1000 * SPEED * 10) / 10);
  S.tries.push({ sites: placedSites(), market: S.mk }); S.shown = S.tries.length - 1; showResult();
  if (Mo.results(placedSites(), S.mk).allGood) { goodWave(); bright(); }
}
// every check is good: a wave of warm light in the fleet's colour runs out across the town from the Sky Tower, and the people it passes cheer
const WAVEG = new THREE.RingGeometry(0.86, 1, 128);
function goodWave() { const tower = town.places.skyTower, me = stage.run;
  for (const y of [0.35, 3.35, 6.35, 9.35]) { const m = new THREE.Mesh(WAVEG, new THREE.MeshBasicMaterial({ color: FLEET, transparent: true, depthWrite: false, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -2 })); m.rotation.x = -Math.PI / 2; m.position.set(tower.x, y, tower.z); m.renderOrder = 4; s.g.add(m);
    fx(1.2, m, (k, o) => { const r = 3 + 92 * ease(k); o.scale.set(r, r, 1); o.material.opacity = 0.55 * (1 - k) ** 1.5; }); }
  for (const g of Object.values(groups)) { const d = Math.hypot(g.x - tower.x, g.z - tower.z); wait(1.2 * d / 95).then(() => { if (me === stage.run && S.step === 'result') { pose(g, 'cheer'); jump(g); } }); }
  wait(1.2 * 40 / 120).then(() => { if (me === stage.run) for (const k of playground) k.setArms(['up', 'up']); }); }

// ---- the result ---------------------------------------------------------------------------------------------------------------------------------
const EAR = '<svg class="ic" viewBox="0 0 34 30" aria-hidden="true"><path d="M12 22c0 4 3 6 6 6s5-2 6-5c1-3 4-5 4-11A11 11 0 0 0 6 12" fill="#f1c9a0" stroke="#1f2a44" stroke-width="2.6" stroke-linejoin="round"/><path d="M12 12a5 5 0 0 1 10 0c0 3-3 3-3 6" fill="none" stroke="#1f2a44" stroke-width="2.4" stroke-linecap="round"/></svg>';
const PLANE = '<svg class="ic" viewBox="0 0 34 30" aria-hidden="true"><path d="M3 17h26c2 0 3-1 3-2s-1-2-3-2H21l-6-9h-4l3 9H7l-2-4H2l1 6z" fill="#fff" stroke="#1f2a44" stroke-width="2.2" stroke-linejoin="round"/><path d="M14 17l-3 8h4l6-8" fill="#fff" stroke="#1f2a44" stroke-width="2.2" stroke-linejoin="round"/></svg>';
const HERON = '<svg class="ic" viewBox="0 0 34 30" aria-hidden="true"><path d="M4 16c6-1 10-4 14-4 3 0 6 1 8-1l2-6c1-2 4-2 4 0l-1 4" fill="none" stroke="#1f2a44" stroke-width="2.4" stroke-linecap="round"/><path d="M4 16c5 4 13 5 19 1l-5-5" fill="#eef0f2" stroke="#1f2a44" stroke-width="2.2" stroke-linejoin="round"/><path d="M31 9l3 1" stroke="#e0803a" stroke-width="2.4" stroke-linecap="round"/><path d="M13 19l-1 8M17 19l1 8" stroke="#1f2a44" stroke-width="2"/></svg>';
const PARCEL = '<svg class="pcl" viewBox="0 0 22 20" aria-hidden="true"><path d="M2 5h18v13H2z" fill="#c9a36b" stroke="#1f2a44" stroke-width="2.4" stroke-linejoin="round"/><path d="M11 5v13" stroke="#9b7a4a" stroke-width="3"/></svg>';
const MARKWORD = { g: 'tick', f: 'dash', p: 'cross' };
function rowsHtml(sites) { const r = Mo.results(sites, S.mk);
  const pic = (row) => row === r.walk ? row.walks.map((w) => `<span class="wk${w.long ? ' long' : ''}">${WALKER_SVG}<span><b>${esc(w.name)}</b><em>${esc(Mo.minutes(w.n))}</em></span></span>`).join('')
    : row === r.quiet ? row.loud.map(() => EAR).join('') : row.unsafe.map((n) => (n === 4 ? PLANE : HERON)).join('');
  return [r.walk, r.quiet, r.safe].map((row) => `<div class="rrow${row === r.walk ? ' wide' : ''}"><b>${esc(row.check)}</b><div class="rb"><span class="pic${row === r.walk ? ' walks' : ''}">${pic(row)}</span><p>${esc(row.text)}</p></div><i class="mark ${row.mark}" role="img" aria-label="${MARKWORD[row.mark]}">${MARK[row.mark]}</i></div>`).join(''); }
// the director's decision 7 after the review: the three checks stand as small flags on the table in front of the board, each with its mark's shape
// (a circle with a tick, a rounded square with a dash, an eight-sided sign with a cross) and the check's name, as in the result cards
const FLAGCOL = { g: '#1c7a45', f: '#5d6577', p: '#b3243a' };
const flagG = new THREE.Group(); flagG.visible = false; s.g.add(flagG);
const flags = [-62, -16, 30].map((x, i) => { const g = new THREE.Group(); g.position.set(x, -2.6, 84 - Math.abs(i - 1) * 2); flagG.add(g);
  const wood = new THREE.MeshLambertMaterial({ color: '#7a4a26' });
  const base = new THREE.Mesh(new THREE.CylinderGeometry(2.2, 2.6, 1.2, 16), wood); base.position.y = 0.6; g.add(base);
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.35, 11, 8), new THREE.MeshLambertMaterial({ color: '#efe6d6' })); pole.position.y = 5.5; g.add(pole);
  const cv = document.createElement('canvas'); cv.width = 512; cv.height = 200; const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
  const cloth = new THREE.Mesh(new THREE.PlaneGeometry(19.5, 7.6), new THREE.MeshBasicMaterial({ map: tex, transparent: true, fog: false })); cloth.position.set(10.2, 7.2, 0); g.add(cloth);
  return { g, cv, tex, cloth, i }; });
function drawFlag(F, name, mark) { const c = F.cv.getContext('2d'), W = 512, H = 200; c.clearRect(0, 0, W, H);
  c.fillStyle = '#fffaf0'; c.strokeStyle = '#1f2a44'; c.lineWidth = 10; c.beginPath(); c.roundRect(6, 6, W - 12, H - 12, 22); c.fill(); c.stroke();
  const cx = 100, cy = H / 2, r = 62; c.fillStyle = FLAGCOL[mark]; c.beginPath();
  if (mark === 'g') c.arc(cx, cy, r, 0, Math.PI * 2); else if (mark === 'f') c.roundRect(cx - r, cy - r, 2 * r, 2 * r, 26); else for (let k = 0; k < 8; k++) { const a = Math.PI / 8 + k * Math.PI / 4; c[k ? 'lineTo' : 'moveTo'](cx + Math.cos(a) * r * 1.08, cy + Math.sin(a) * r * 1.08); }
  c.closePath(); c.fill(); c.strokeStyle = '#fff'; c.lineWidth = 15; c.lineCap = c.lineJoin = 'round'; c.beginPath();
  if (mark === 'g') { c.moveTo(cx - 28, cy + 2); c.lineTo(cx - 8, cy + 22); c.lineTo(cx + 30, cy - 20); } else if (mark === 'f') { c.moveTo(cx - 28, cy); c.lineTo(cx + 28, cy); } else { c.moveTo(cx - 24, cy - 24); c.lineTo(cx + 24, cy + 24); c.moveTo(cx + 24, cy - 24); c.lineTo(cx - 24, cy + 24); }
  c.stroke(); c.fillStyle = '#1f2a44'; c.font = '800 64px "Bricolage", "Inter", system-ui, sans-serif'; c.textBaseline = 'middle'; c.fillText(name, 186, cy + 4, W - 210); F.tex.needsUpdate = true; }
function setFlags(sites) { const r = Mo.results(sites, S.mk); [r.walk, r.quiet, r.safe].forEach((row, i) => drawFlag(flags[i], row.check, row.mark));
  const me = stage.run; flagG.visible = true; flags.forEach((F, i) => { F.g.scale.setScalar(0.01); wait((0.25 + i * 0.35)).then(() => { if (me !== stage.run) return; tw(0.3, (k) => F.g.scale.setScalar(Math.max(0.01, ease(k)))); }); });
  roomReact(r.allGood ? 'cheer' : 'shrug'); }
function showResult() {
  S.step = 'result'; S.locked = false; rings(); const t = S.tries[S.shown]; $('view').parentElement.classList.add('lpres');
  const box = document.createElement('div'); box.className = 'lpbox';
  box.innerHTML = `<div class="rows">${rowsHtml(t.sites)}</div><div class="side"><div class="btns"></div><div class="tried"><b>Pads you have tried</b><div class="tryrow"><div class="chips">${S.tries.map((q, i) => `<button class="trybtn${i === S.shown ? ' on' : ''}" data-t="${i}" aria-pressed="${i === S.shown}">${q.market ? PARCEL : ''}${esc(Mo.tryName(i))}</button>`).join('')}</div><div class="pager" hidden><button class="pg" data-d="-1">Earlier</button><button class="pg" data-d="1">More</button></div></div><p class="shown">${esc(Mo.siteList(t.sites))}</p></div></div>`;
  box.querySelector('.btns').append(btn('Keep these pads', 'sun', keep), btn('Move the pads and try again', '', again));
  for (const b of box.querySelectorAll('.trybtn')) b.onclick = () => { const i = +b.dataset.t; if (i === S.shown) return; beep(560, 0.06); showTry(i); };
  ui({ step: 'What happened', say: Mo.resultSay(t.sites, S.mk), tray: [box], wide: true }); speakable(box.querySelector('.rows')); setFlags(t.sites);
  requestAnimationFrame(pager); chime();
  // the rows arrive one at a time, 0.35 seconds apart: the picture, then the sentence, then the mark, which draws itself with its own small sound
  const run = stage.run; document.querySelectorAll('.rrow').forEach((row, i) => { setTimeout(() => { if (run !== stage.run) return; row.classList.add('in');
    const m = row.querySelector('.mark').classList; setTimeout(() => (m.contains('g') ? beep(988, 0.09, 'triangle', 0.06) : m.contains('f') ? beep(620, 0.09, 'triangle', 0.05) : beep(262, 0.14, 'sine', 0.05)), 220 / SPEED); }, (250 + i * 350) / SPEED); });
}
function pager() { const box = document.querySelector('.chips'); if (!box) return; const pg = document.querySelector('.pager'), [up, down] = pg.querySelectorAll('.pg'), on = box.querySelector('.trybtn.on'), ROW = 40;
  if (box.scrollHeight > box.clientHeight + 4) pg.hidden = false; const max = () => Math.max(0, Math.ceil((box.scrollHeight - box.clientHeight) / ROW) * ROW), go = (top) => { box.scrollTop = Math.max(0, Math.min(max(), Math.round(top / ROW) * ROW)); up.disabled = box.scrollTop <= 0; down.disabled = box.scrollTop >= max() - 2; };
  go(on ? on.offsetTop : 0); for (const b of [up, down]) b.onclick = () => { beep(500, 0.06); go(box.scrollTop + (+b.dataset.d) * ROW); }; }
// an earlier try on show again: its pads, parcels, poses and speech signs, without sending again
function showTry(i) { S.shown = i; const t = S.tries[i]; setMarket(!!t.market); arrange(t.sites); endState(t.sites); showResult(); }
function arrange(list) { for (const P of S.pads) { for (const b of P.parcels) b.removeFromParent(); P.parcels = []; P.site = 0; P.seq = 0; P.sent = false; }
  list.forEach((n, k) => { const P = S.pads[k]; P.site = n; P.seq = ++S.seqN; P.anim++; putPad(P); }); S.pads.filter((P) => !P.site).forEach((P) => { P.anim++; putPad(P); }); setSigns(); }
function endState(list) { const w = Mo.walks(list, S.mk); clearScene();
  for (const P of S.pads) { if (!P.site) continue; P.sent = true; const st = sites[P.site]; for (let k = 0; k < 4; k++) { const a = (k / 4) * Math.PI * 2 + Math.PI / 4; P.parcels.push(parcelBox(s.g, st.x + Math.cos(a) * 4.3, st.y + 0.75, st.z + Math.sin(a) * 4.3, 2)); } }
  for (const n of list) { if ([1, 3, 6, 7].includes(n)) for (const id of Object.keys(Mo.SITES[n].serves)) pose(groups[id], 'cheer'); }
  for (const g of Object.values(groups)) if (w[g.h.id].n > Mo.SHORT) pose(g, 'shrug');
  if (list.includes(8)) pose(groups.old, 'ears'); if (list.includes(2)) school(true);
  for (const n of [2, 8, 4, 5]) say(n, list.includes(n)); clockTo(60); }
// takes away everything a sending left behind: walkers, dotted lines, speech signs, poses; the clock goes back to 12:00
function clearScene() { for (const P of S.pads) clearPreview(P); camFx.k = 0; CLOSE.k = 0; LEANP.k = 0; LEANP.until = -9; S.sending = null; for (const n of [2, 8, 4, 5]) bubble(n, false); for (const f of walkers.splice(0)) f.dispose(); for (const d of dots.splice(0)) d.removeFromParent(); for (const d of flying.splice(0)) d.dispose();
  for (const n of [2, 8, 4, 5]) say(n, false); for (const g of Object.values(groups)) pose(g, 'down'); school(false); town.herons.settle(); town.plane.park(); clockTo(0); }

function again() { beep(520, 0.06); $('view').parentElement.classList.remove('lpres'); stage.setScene(s); // stops whatever was still moving
  setMarket(S.market); clearScene(); for (const P of S.pads) { for (const b of P.parcels) b.removeFromParent(); P.parcels = []; P.sent = false; P.busy = false; P.anim++; putPad(P); }
  setSigns(); const all = placed().length === 3; S.step = all ? 'send' : 'place';
  const words = []; if (!S.saidFaster) { words.push('The drones fly faster this time.'); S.saidFaster = true; }
  words.push(all ? 'All 3 pads are placed. Now send the parcels: click \u201cSend parcels here\u201d beside each pad. To move a pad first, drag it, or click it and then click a ring.' : 'People walk to a pad to collect their parcels, and everybody would like a short walk. Drag each pad on to a yellow ring, or click a pad and then click a ring.');
  ui({ step: all ? 'Send the parcels' : 'Place 3 landing pads', say: words, tray: [] }); rings(); }

// ---- keeping the pads, and the built town ---------------------------------------------------------------------------------------------------------
function keep() { counts.moveOn++; const list = S.tries[S.shown].sites;
  { const now0 = Mo.results(list, S.mk), rough = S.tries.some((t, i) => i !== S.shown && [Mo.results(t.sites, t.market)].some((r) => r.quiet.mark === 'p' || r.safe.mark === 'p')); if (now0.quiet.mark === 'g' && now0.safe.mark === 'g' && (asked.size >= 2 || rough)) found(DISCOVERIES, 'pads.needs', { at: document.querySelectorAll('.rrow')[1] }); }
  writePads(list, S.mk); built(list); }
// the last spot of the dive of "Your pads are built" (after the played review): spots round the pad are tried in turn, lowest and nearest the old
// direction first, and the first one wins where nothing at all stands between the camera and the pad, its rim and the visitor's last spot, nothing
// stands within 5 units in front of the lens anywhere in the picture, and the camera's way down from above is open
function clearEye(root, skip, P0) {
  root.updateMatrixWorld(true); const no = new Set(); for (const o of skip) if (o) o.traverse((q) => no.add(q));
  const meshes = []; const walk = (o) => { if (!o.visible || no.has(o)) return; const m = o.material; if (o.isMesh && m && m.visible !== false && !(m.transparent && m.opacity < 0.3)) meshes.push(o); for (const c of o.children) walk(c); }; walk(root);
  const rc = new THREE.Raycaster(), V = (a) => new THREE.Vector3(...a), T = V([P0[0], P0[1] + 1.5, P0[2]]);
  const marks = [T, V([P0[0] + 3.2, P0[1] + 0.6, P0[2]]), V([P0[0] - 3.2, P0[1] + 0.6, P0[2]]), V([P0[0], P0[1] + 0.6, P0[2] + 3.2]), V([P0[0], P0[1] + 0.6, P0[2] - 3.2]), V([P0[0] - 2.6, P0[1] + 2, P0[2] + 1.6])];
  const open = (a, b, near = 0.05) => { const dir = b.clone().sub(a), L = dir.length(); rc.set(a, dir.normalize()); rc.near = near; rc.far = L; return !rc.intersectObjects(meshes, false).length; };
  const lens = new THREE.PerspectiveCamera(48, cam.aspect, 0.1, 400), base = Math.atan2(10, 12);
  const clear = (E) => { if (!marks.every((m) => open(m, E))) return false; const top = V([P0[0] + (E.x - P0[0]) * 0.4, E.y + 22, P0[2] + (E.z - P0[2]) * 0.4]); if (!open(E, top)) return false;
    lens.position.copy(E); lens.lookAt(T); lens.updateMatrixWorld(true); for (let i = 0; i <= 4; i++) for (let j = 0; j <= 4; j++) { rc.setFromCamera(new THREE.Vector2(i / 2 - 1, j / 2 - 1), lens); rc.near = 0.1; rc.far = 5; if (rc.intersectObjects(meshes, false).length) return false; } return true; };
  const turns = [0, 20, -20, 40, -40, 60, -60, 80, -80, 100, -100, 130, -130, 160, -160, 180];
  for (const h of [4, 6, 8, 11, 14, 18]) for (const dk of turns) for (const r of [15.6, 13, 18]) { const a = base + dk * Math.PI / 180, E = V([P0[0] + Math.sin(a) * r, P0[1] + h, P0[2] + Math.cos(a) * r]); if (clear(E)) { window.sky.eyeFound = { h, dk, r }; return E.toArray(); } }
  window.sky.eyeFound = null; return [P0[0] + 10, P0[1] + 24, P0[2] + 12]; }
function built(list) {
  S.step = 'built'; flagG.visible = false; $('view').parentElement.classList.remove('lpres'); jingle();
  const lk = districtLook({ time: 13, view: 'street' }), b = newScene(108, lk); applyLook(b, lk, { centre: [-3, -3], half: 108 });
  const t2 = buildDistrict(b.g, { hour: 13, minute: 0, night: lk.night, people: true, pads: list, colour, stops: true }); t2.setClock(13, 0); b.scene.fog.density = look.haze; const tb = makeTable(t2, b.g);
  const n = Mo.BUILT_ORDER.find((q) => list.includes(q)), st = sites[n], P0 = [st.x, st.y, st.z];
  const d = drone(b.g, { colour, parcel: false }), carried = parcelBox(d.body, 0, -0.82, 0, 1); d.set(P0[0] - 24, P0[1] + 22, P0[2] - 26, 0);
  const visitor = child(b.g, { k: 1.16, ...ADULTS[4] }, { at: [P0[0] - 7, P0[1], P0[2] + 4], heading: Math.PI / 2 });
  /* the same three people stand in the room behind the table when the dive begins, and go with the room */
  const folk = ROOMFOLK.map(([lk, at, heading]) => child(b.g, lk, { at, heading }));
  /* after the played review: the last spot of the dive is searched for, so that no tree, roof or wall stands in front of the camera or between it and the pad */
  const E1 = clearEye(b.g, [d.group, visitor.group, ...folk.map((q) => q.group), tb.board, tb.room.group, ...tb.clouds, ...tb.outer], P0);
  const to = { eye: E1, at: [P0[0], P0[1] + 1.5, P0[2]], fov: 48 }, F0 = cam.fov, cv = { eye: [...EYE], at: [...AT], fov: F0, k: 1 };
  b.camera = (c) => tableView(c, cv.eye, cv.at, cv.fov, cv.k);
  b.tick = (t) => { runFx(); t2.tick(t); d.tick(t); visitor.tick(t); for (const q of folk) q.tick(t); };
  setScene(b);
  const nextWords = window.parent !== window && QS.get('next');
  const last = nextWords ? btn(nextWords, 'sun', () => { counts.moveOn++; try { window.parent.postMessage({ skyRoutes: 'next', part: PART }, '*'); } catch (e) { /* fine */ } })
    : btn('Play again', 'sun', () => { counts.moveOn++; const q = new URLSearchParams(); if (QS.get('speed')) q.set('speed', QS.get('speed')); location.href = location.pathname + (q.toString() ? `?${q}` : ''); });
  ui({ step: 'Your pads are built', say: ['Your 3 pads are built. Every parcel in Sky Routes will land where you decided.'], tray: [btn('Plan again for market day', '', () => marketDay(list)), last] }); document.getElementById('tray').firstElementChild?.classList.add('mkday');
  try { if (window.parent !== window) window.parent.postMessage({ skyRoutes: 'end', part: PART }, '*'); } catch (e) { /* fine */ }
  const me = stage.run;
  // the dive (decision 5): the camera first rises 30 units while it moves across, high over every roof, and is over its last spot before it comes down;
  // only then does it drop almost straight down to the pad
  // it starts once the new scene has drawn three frames, so that the first heavy frame of the full-size town does not swallow the start of the move
  (async () => { for (let i = 0; i < 3; i++) await new Promise((r) => requestAnimationFrame(r)); if (me !== stage.run) return;
  /* for checking only: ?dive=0.6 holds the dive at that point of its move, so that a picture can show it */
  const HOLD = QS.get('dive') != null ? Math.min(1, Math.max(0, Number(QS.get('dive')))) : null;
  /* for checking only: window.sky.diveAt(k) draws the dive at point k of its move and holds it there, until diveAt(null) lets it finish; a picture takes longer than the move */
  let held = null; window.sky.diveAt = (k) => { held = k; frame(k == null ? 1 : k); }; const frame = (k0) => { const k = HOLD ?? k0, e = ease(k), part = (a, z) => Math.min(1, Math.max(0, (e - a) / (z - a))), eH = ease(part(0, 0.7)), eV = ease(part(0.5, 1)), mix = (p, q, w) => p.map((v, i) => v + (q[i] - v) * w);
    /* across the town the camera heads for a spot above the pad's side of the hill (B), and comes down from there along a slant to its last spot,
       so that it comes down through the open air in front of the trees beside its last spot and not through their crowns */
    const B = [P0[0] + (E1[0] - P0[0]) * 0.4, P0[2] + (E1[2] - P0[2]) * 0.4], hx = (i, j) => EYE[i] + (B[j] - EYE[i]) * eH + (to.eye[i] - B[j]) * eV;
    cv.eye = [hx(0, 0), EYE[1] + (to.eye[1] - EYE[1]) * eV + 30 * Math.sin(Math.PI * Math.min(1, part(0, 0.5) * 0.5 + part(0.5, 1) * 0.5)) * (1 - eV), hx(2, 1)];
    cv.at = mix(AT, to.at, ease(part(0, 0.85))); cv.fov = F0 + (48 - F0) * e; cv.k = 1 - e; b.scene.fog.density = look.haze + (lk.haze - look.haze) * e;
    // the table's rim falls away, the dark floor fades and the sky opens, the land beyond the town rises into place, and the clouds come back
    tb.board.position.y = -45 * part(0.12, 0.6) ** 2;
    const fo = 1 - part(0.1, 0.5); for (const fl of tb.floors) { fl.material.opacity = fo; fl.visible = fo > 0.01; }
    for (const m of tb.outer) { const r = part(0.3, 0.85); m.visible = r > 0; m.position.y = m.userData.y0 - 14 * (1 - ease(r)); }
    for (const c of tb.clouds) c.visible = e > 0.55; tb.room.warm.intensity = 1.1 * fo; const fp = part(0.01, 0.2); folk.forEach((q, i) => { q.group.position.y = ROOMFOLK[i][1][1] - 110 * fp; q.group.visible = fo > 0.02; }); };   /* the people sink away with the room */
  tw(3.2, (k0) => { if (held == null) frame(k0); });
  (async () => { await wait(2.2); if (me !== stage.run) return;
    const land = P0[1] + 0.3 + 0.85; await flyTo(d, [[P0[0] - 6, P0[1] + 10, P0[2] - 6], [P0[0], P0[1] + 4, P0[2]], [P0[0], land, P0[2]]], 14); if (me !== stage.run) return;
    carried.removeFromParent(); SKY.thud(); dust(P0[0], P0[1] + 0.3, P0[2], b.g, 2.5); const parcel = parcelBox(b.g, P0[0] - 1.4, P0[1] + 0.3, P0[2] + 0.6, 1); await wait(0.4); if (me !== stage.run) return;
    flyTo(d, [[P0[0], P0[1] + 6, P0[2]], [P0[0] + 30, P0[1] + 24, P0[2] - 30]], 9);
    const from = [P0[0] - 7, P0[1], P0[2] + 4], dest = [P0[0] - 2.6, P0[1], P0[2] + 1.6];
    await tw(2, (k) => visitor.set(from[0] + (dest[0] - from[0]) * k, P0[1] + Math.abs(Math.sin(k * 14)) * 0.08, from[2] + (dest[2] - from[2]) * k, Math.atan2(dest[0] - from[0], dest[2] - from[2]))); if (me !== stage.run) return;
    parcel.removeFromParent(); visitor.setArms(['fwd', 'fwd']); parcelBox(visitor.group, 0, 0.95, 0.75, 1); await wait(0.6); if (me !== stage.run) return;
    visitor.set(dest[0], P0[1], dest[2], 0.5); visitor.wave(4); })(); })();
}

// "Plan again for market day": back to the table with the pads where they are and nothing sent. Market day stays on for the rest of the visit
function marketDay(list) { beep(620, 0.06); S.market = true; setMarket(true); applyLook(s, look, { centre: [-3, -3], half: 108 }); stage.setScene(s); clearScene(); arrange(list); for (const P of S.pads) P.busy = false; S.locked = false; toSend();
  ui({ step: 'Send the parcels', say: ['It is market day and the Depot is full, so collecting there takes 10 minutes longer for everyone. You can move the pads and send the parcels again.'], tray: [] }); rings(); }

// ---- the tick, the start, and the address for checking --------------------------------------------------------------------------------------------
// the signs on the floor beside the board are kept inside the window: in a narrow window a sign slides inwards along its line (QUESTIONS.md 7)
const floorSigns = () => [...document.querySelectorAll('.plate.depot, .plate.speech:not(.asksay)')];
function keepIn() { const vw = view.clientWidth, vh = view.clientHeight;
  // a group's sign that would run under the band in a close view waits out of sight until the camera is back
  const only = CLOSE.k > 0.2 && S.sending ? Mo.SITES[S.sending.site].serves : null; const pills = [...document.querySelectorAll('.top > *')].map((q) => q.getBoundingClientRect());   // a sign that would sit under a pill at the top waits out of sight
  for (const [id, g] of Object.entries(groups)) { const el = g.sign.el; el.style.marginLeft = ''; if (only && !(id in only)) { el.style.visibility = 'hidden'; continue; }
    el.style.marginTop = ''; { const r0 = el.getBoundingClientRect(); for (const sp of Object.values(speech)) { if (sp.hide || !sp.up) continue; const q = sp.el.getBoundingClientRect(); if (q.width && r0.left < q.right && r0.right > q.left && r0.top < q.bottom && r0.bottom > q.top) el.style.marginTop = `${Math.round(q.bottom - r0.top + 6)}px`; } } const r = el.getBoundingClientRect(), v = view.getBoundingClientRect(), dx = Math.max(0, v.left + 8 - r.left) + Math.min(0, v.right - 8 - r.right);
    el.style.marginLeft = dx ? `${Math.round(dx)}px` : ''; const hit = (a) => pills.find((q) => a.left < q.right && a.right > q.left && a.top < q.bottom && a.bottom > q.top);
    /* a sign that would sit under a pill at the top steps to the pill's right, beside its own neighbours, instead of going out of sight */
    { const q = hit(el.getBoundingClientRect()); if (q) { const r1 = el.getBoundingClientRect(), d2 = q.right + 8 - r1.left; if (r1.right + d2 < v.right - 8) el.style.marginLeft = `${Math.round(dx + d2)}px`; } }
    const r2 = el.getBoundingClientRect(), talk = Object.values(speech).some((sp) => { if (sp.hide) return false; const q = sp.el.getBoundingClientRect(); return q.width && r2.left < q.right && r2.right > q.left && r2.top < q.bottom && r2.bottom > q.top; });
    el.style.visibility = r2.bottom > v.bottom - 4 || r2.top < v.top || hit(r2) || talk ? 'hidden' : ''; }
  /* after the played review: on the result a speech sign on the floor never covers a flag; it steps back across the floor, with its line, until it is clear */
  if (flagG.visible) { const fr = flags.map((F) => { const bx = new THREE.Box3().setFromObject(F.g), xs = [], ys = []; for (const X of [bx.min.x, bx.max.x]) for (const Y of [bx.min.y, bx.max.y]) for (const Z of [bx.min.z, bx.max.z]) { const q = spotOf(X, Y, Z); xs.push(q[0]); ys.push(q[1]); } return { l: Math.min(...xs), r: Math.max(...xs), t: Math.min(...ys), b: Math.max(...ys) }; });
    const vr = view.getBoundingClientRect(), box = (n, at) => { const o = SPEAK[n], p = speech[n], w = p.el.offsetWidth, h = p.el.offsetHeight, [ax, ay] = spotOf(...at), l0 = (o.cls === 'to-left' ? ax - w : ax) - vr.left, l = vr.left + l0 + Math.min(0, vw - 10 - (l0 + w)) + Math.max(0, 10 - l0); return { l, r: l + w, t: ay - h / 2, b: ay + h / 2 }; };
    /* a sign that does not need to move stays where it is and the others keep clear of it too */
    const live = Object.entries(speech).filter(([, p]) => !p.up && !p.hide && p.el.offsetWidth), fixed = live.filter(([n]) => !fr.some((q) => hits(box(n, SPEAK[n].at), q, 6))).map(([n]) => box(n, SPEAK[n].at));
    for (const [n, p] of live) { const o = SPEAK[n], w = p.el.offsetWidth, h = p.el.offsetHeight; const at = [...o.at]; if (!fr.some((q) => hits(box(n, at), q, 6))) { p.pos.set(...at); moveLeader(p.line, headOf(n), at); continue; }
      for (let k = 0; k < 30; k++) { const b0 = box(n, at); if (!fr.some((q) => hits(b0, q, 6)) && !fixed.some((q) => hits(b0, q, 4))) break; at[2] -= 3; } fixed.push(box(n, at));
      p.pos.set(...at); moveLeader(p.line, headOf(n), at); } }
  else for (const [n, p] of Object.entries(speech)) if (!p.up && p.pos.z !== SPEAK[n].at[2]) { p.pos.set(...SPEAK[n].at); moveLeader(p.line, headOf(n), SPEAK[n].at); }
  for (const el of floorSigns()) { if (el.style.display === 'none') continue; const left = parseFloat(el.style.left) || 0, w = el.offsetWidth, toLeft = el.classList.contains('to-left'), mid = el.classList.contains('up');
  const a = mid ? left - w / 2 : toLeft ? left - w : left, shift = Math.min(0, vw - 10 - (a + w)) + Math.max(0, 10 - a); el.style.marginLeft = `${Math.round(shift)}px`; }
  /* after the played review: a 'Send parcels here' sign never covers a pad, another such sign or a walk sign, and it stays right beside its own pad:
     just above it, else just to its right, its left or below it, else a little higher; the first of these places that is clear wins */
  const ss = holding() ? [] : S.pads.filter((P) => !P.sendSign.hide); for (const P of S.pads) P.sendSign.el.style.translate = '';   /* the kit's nod animates margin-top, so the step uses translate */
  if (ss.length) { const cr = canvas.getBoundingClientRect(), rect = (q) => { const r = q.getBoundingClientRect(); return { l: r.left, t: r.top, r: r.right, b: r.bottom }; };
    /* the third played review: speech bubbles count too, so that a button never lies on what someone is saying */
    const other = [...document.querySelectorAll(S.mk ? '.top > *, .plate.speech, .plate.depot' : '.top > *, .plate.speech')].filter((q) => q.style.visibility !== 'hidden' && q.style.display !== 'none').map(rect).filter((q) => q.r > q.l);
    /* the second played review: every pad counts, wherever it is drawn now (lifted, gliding or still in the tray), with a little room round its rim */
    const discs = new Map(S.pads.map((P) => [P, discBox(P.base[0], P.base[1] + 0.6, P.base[2], PADR * 1.08)]));
    const done = []; ss.sort((a, b) => discs.get(a).t - discs.get(b).t);
    for (const P of S.pads) P.sendWait = false;
    for (const P of ss) { const B0 = rect(P.sendSign.el), w = B0.r - B0.l, h = B0.b - B0.t, own = discs.get(P);
      /* a button that is coming back into sight has no size yet in this frame; it waits one frame out of sight rather than flash in a wrong place */
      if (w < 1) { P.sendWait = true; continue; }
      const spots = []; for (const g of [4, 18, 36, 60, 90]) spots.push([own.cx - w / 2, own.t - g - h], [own.r + g, own.cy - h / 2], [own.l - g - w, own.cy - h / 2], [own.cx - w / 2, own.b + g],
        [own.r + g * 0.5, own.t - g * 0.5 - h], [own.l - g * 0.5 - w, own.t - g * 0.5 - h], [own.r + g * 0.5, own.b + g * 0.5], [own.l - g * 0.5 - w, own.b + g * 0.5]);
      /* each box counts the button's nod (6 pixels up) and its shadow (5 pixels down), so that neither ever reaches a pad */
      const clear = ([x, y]) => { const b = { l: x, r: x + w, t: y - 7, b: y + h + 6 }; return b.l > cr.left + 4 && b.r < cr.right - 4 && b.t > cr.top + 4 && b.b < cr.bottom - 4 && ![...discs.values()].some((q) => hits(b, q, 1)) && !done.some((q) => hits(b, q, 4)) && !other.some((q) => hits(b, q, 2)); };
      /* the second played review: a button keeps its place while that place stays clear, so that it does not move away from the pointer; a walk sign
         that would lie on a button waits out of sight instead (see limitSigns) */
      const was = P.sendAt ? [own.cx + P.sendAt[0], own.cy + P.sendAt[1]] : null;
      const at = (was && clear(was) ? was : null) || spots.find(clear) || spots.find(([x, y]) => { const b = { l: x, r: x + w, t: y - 7, b: y + h + 6 }; return b.l > cr.left + 4 && b.r < cr.right - 4 && b.t > cr.top + 4 && b.b < cr.bottom - 4 && ![...discs.values()].some((q) => hits(b, q, 1)) && !done.some((q) => hits(b, q, 4)); }) || spots[0];
      const nod = parseFloat(getComputedStyle(P.sendSign.el).marginTop) || 0; P.sendAt = [at[0] - own.cx, at[1] - own.cy]; P.sendSign.el.style.translate = `${Math.round(at[0] - B0.l)}px ${Math.round(at[1] - B0.t + nod)}px`;   /* the nod still shows */ done.push({ l: at[0], r: at[0] + w, t: at[1], b: at[1] + h }); } } }
// (it moves only for an overlap of more than 4 pixels, because the plate has empty room round its words and the picture sways by less than a pixel)
// on market day the Depot's sign moves up until it is clear of the 'Send parcels here' labels, the speech buttons and the neighbourhoods' signs, and at most to 10 pixels under the top of the picture
function clearDepot() { const el = depotSign.el; if (depotSign.hide || !el.offsetWidth) return; const was = parseFloat(el.style.marginTop) || 0, q = el.getBoundingClientRect(), v = view.getBoundingClientRect(), box = { l: q.left, r: q.right, t: q.top - was, b: q.bottom - was }, seen = (e) => e.offsetWidth && e.style.visibility !== 'hidden' && !e.hidden;
  const others = [...S.pads.filter((P) => !P.sendSign.hide).map((P) => P.sendSign.el), ...ASK.map((a) => a.el), ...Object.values(groups).map((g) => g.sign.el)].filter(seen).map((e) => { const r = e.getBoundingClientRect(); return { l: r.left, r: r.right, t: r.top, b: r.bottom }; });
  let up = 0; const most = Math.max(0, box.t - v.top - 10); for (let k = 0; k < 8; k++) { const at = { ...box, t: box.t - up, b: box.b - up }, hit = others.filter((o) => hits(at, o, was ? 0 : -4)); if (!hit.length || up >= most) break; up = Math.min(most, Math.max(...hit.map((o) => box.b - o.t)) + 8); }
  if (Math.abs(up + was) > 0.5) el.style.marginTop = up ? `${-Math.round(up)}px` : ''; }
s.tick = (t) => { S.tt = t; if (S.step !== 'result') flagG.visible = false; leanTick(now()); speechTick(); askTick(); bakerFig.tick(t); depotSign.hide = CLOSE.k > 0.2; if (S.mk) pileTops.forEach((g, n) => { g.position.y = 9 - PILE[1] + 0.25 * Math.abs(Math.sin(t * 2.2 + n)); }); depotLine.visible = !depotSign.hide; keepIn(); runFx(); padsTick(now()); town.tick(t); for (const g of Object.values(groups)) for (const f of g.figs) f.tick(t); for (const f of roomPeople) f.tick(t); for (const d of flying) d.tick(t); rings(t); limitSigns(); if (S.mk) clearDepot(); };
// after the review: at most four signs on show at once. Speech comes first, then 'Send parcels here', then the name of the ring under a held pad,
// then the walk signs (one that has just changed or is under the pointer before the others), and the Depot sign last
function limitSigns() { let room = 4; const keep = (el, on) => { const ok = on && room > 0; if (ok) room--; el.style.visibility = ok ? '' : 'hidden'; };
  for (const p of Object.values(speech)) if (!p.hide) keep(p.el, true);
  /* on market day the Depot's sign is what the day is about, so it shows beside the four, except while a pad is held */
  if (S.mk) depotSign.el.style.visibility = holding() ? 'hidden' : '';
  const hold = holding(); for (const P of S.pads) if (!P.sendSign.hide) keep(P.sendSign.el, !hold && !P.sendWait);   /* the second played review: no 'Send parcels here' while a pad is held */
  /* the second played review: while a pad is held, every free ring's name shows, whatever else is on show; the walk signs and the Depot wait */
  for (const st of sites) if (st && !st.name.hide) st.name.el.style.visibility = st.nameOff ? 'hidden' : '';
  if (hold && sites.some((st) => st && !st.name.hide)) room = 0;
  const tnow = performance.now(), gs = Object.values(groups).filter((g) => g.sign.el.style.visibility !== 'hidden'), rank = (g) => (tnow < (g.fresh || 0) ? 2 : 0) + (S.hotG === g ? 1 : 0);
  const btn = S.pads.filter((P) => !P.sendSign.hide && P.sendSign.el.style.visibility !== 'hidden').map((P) => { const r = P.sendSign.el.getBoundingClientRect(); return { l: r.left, t: r.top, r: r.right, b: r.bottom }; });
  gs.sort((a, b) => rank(b) - rank(a)); for (const g of gs) { const r = g.sign.el.getBoundingClientRect(); keep(g.sign.el, !btn.some((q) => hits({ l: r.left, t: r.top, r: r.right, b: r.bottom }, q, 2))); }
  if (!depotSign.hide) { if (!S.mk) keep(depotSign.el, true); depotLine.visible = depotSign.el.style.visibility !== 'hidden'; } }
// decision 6: Florence's new words fade in over her old ones, so that her box is never empty; the old words stay on top while they fade out
{ const box = $('say'); new MutationObserver((recs) => { const gone = recs.flatMap((r) => [...r.removedNodes]).filter((q) => q.nodeType === 1 && !q.classList.contains('ghost')); if (!gone.length) return;
    const now2 = [...box.children].filter((q) => !q.classList.contains('ghost')); if (gone.map((q) => q.textContent).join('|') === now2.map((q) => q.textContent).join('|')) { now2.forEach((q) => q.classList.add('same')); return; }
    const g = document.createElement('div'); g.className = 'ghost'; g.setAttribute('aria-hidden', 'true'); g.append(...gone.map((q) => q.cloneNode(true))); box.append(g); setTimeout(() => g.remove(), 450); }).observe(box, { childList: true }); }
setScene(s); start(); setSigns(); rings();
window.sky.spotAt = (x, y, z) => spotOf(x, y, z);
// for checking only (after the played review): where a pad is drawn, in the page's pixels, and every overlap of a name, a 'Send parcels here' sign or a speech sign
// with what it must not cover (a ring, the held pad, another pad or its yellow ring, a flag)
window.sky.padPx = (i) => { const P = S.pads[i]; return spotOf(P.base[0], P.base[1] + 0.3, P.base[2]); };
window.sky.names = () => sites.filter((st) => st && !st.name.hide).map((st) => ({ n: st.n, shown: st.name.el.style.visibility !== 'hidden', line: !!st.hasLine }));
window.sky.lines = () => NAME_SVG.querySelectorAll('circle').length;
window.sky.sendPx = (n) => { const P = S.pads.find((Q) => Q.site === n); if (!P || P.sendSign.hide || P.sendSign.el.style.visibility === 'hidden') return null; const r = P.sendSign.el.getBoundingClientRect(); return r.width ? [Math.round(r.left + r.width / 2), Math.round(r.top + r.height / 2)] : null; };
window.sky.camPose = () => [...cam.position.toArray(), ...cam.quaternion.toArray(), cam.fov].map((v) => Math.round(v * 1e4) / 1e4);
window.sky.clashes = () => { const out = [], box = (el) => { const r = el.getBoundingClientRect(); return { l: r.left, t: r.top, r: r.right, b: r.bottom }; }, shown = (el) => el.style.display !== 'none' && el.style.visibility !== 'hidden' && el.offsetWidth;
  const mover = S.held || S.sel, pad = mover ? discBox(mover.base[0], mover.base[1] + 0.3, mover.base[2], PADR * 0.85) : null;
  for (const st of sites) { if (!st) continue; if (mover && !st.name.hide && !shown(st.name.el)) out.push(`name ${st.name.el.textContent} missing`); if (!shown(st.name.el)) continue; const b = box(st.name.el); if (pad && hits(b, pad)) out.push(`name ${st.name.el.textContent} on the held pad`); if (!st.hasLine) out.push(`name ${st.name.el.textContent} has no line to its ring`);
    if (![[b.l, b.t], [b.r, b.t], [b.l, b.b], [b.r, b.b]].every(([x, y]) => overBoard(x, y, true))) out.push(`name ${st.name.el.textContent} not over the board or the table`);
    for (const o of sites) if (o && o.ring.visible && hits(b, discBox(o.x, o.y + 0.12, o.z, 4.5))) out.push(`name ${st.name.el.textContent} on the ring of ${o.name.el.textContent}`); }
  for (const P of S.pads) { if (P.sendSign.hide || !shown(P.sendSign.el)) continue; if (mover) out.push('a send sign shows while a pad is held'); const b = box(P.sendSign.el); for (const Q of S.pads) { const [x, y, z] = Q.base; if (hits(b, discBox(x, y + 0.6, z, PADR * 0.95))) out.push(`send sign of ${sites[P.site].name.el.textContent} on the pad ${Q.site ? `at ${sites[Q.site].name.el.textContent}` : 'in the tray'}`); } for (const q of Object.values(speech)) if (!q.hide && shown(q.el) && hits(b, box(q.el))) out.push(`send sign of ${sites[P.site].name.el.textContent} on speech '${q.el.textContent}'`); }
  if (flagG.visible) for (const p of Object.values(speech)) { if (p.hide || !shown(p.el)) continue; const b = box(p.el); for (const F of flags) { const bx = new THREE.Box3().setFromObject(F.g), c = [spotOf(bx.min.x, bx.max.y, bx.max.z), spotOf(bx.max.x, bx.min.y, bx.max.z)]; if (hits(b, { l: c[0][0], t: c[0][1], r: c[1][0], b: c[1][1] })) out.push(`speech '${p.el.textContent}' on flag ${F.i + 1}`); } for (const q of Object.values(speech)) if (q !== p && !q.hide && shown(q.el) && hits(b, box(q.el))) out.push(`speech '${p.el.textContent}' on speech '${q.el.textContent}'`); }
  return out; };
// for checking: whether the camera is back in the table view, and how tall the neighbours' figures stand in the picture, in pixels
window.sky.camStill = () => CLOSE.k < 0.01 && LEANP.k < 0.01 && !S.sending;
window.sky.padSites = () => S.pads.map((P) => P.site);
window.sky.sentSites = () => S.pads.filter((P) => P.sent).map((P) => P.site);
window.sky.holdClose = (on) => { CLOSEHOLD = !!on; if (!on) for (const Q of S.pads) Q.holdMe = false; };   /* letting go frees every held pad at once, so a quick hold for the next pad cannot catch the last one */
window.sky.state = () => ({ step: S.step, sel: S.sel ? S.sel.site : null, held: !!S.held, sending: !!S.sending, locked: !!S.locked, busy: S.pads.map((P) => P.busy), close: CLOSE.k, lean: LEANP.k });
window.sky.figPx = () => Object.fromEntries(Object.values(groups).map((g) => { const b = new THREE.Box3().setFromObject(g.figs[0].group), c = b.getCenter(new THREE.Vector3()); return [g.h.id, Math.round(Math.abs(spotOf(c.x, b.min.y, c.z)[1] - spotOf(c.x, b.max.y, c.z)[1]))]; }));
window.sky.where = () => ({ fov: Math.round(cam.fov * 10) / 10, groups: Object.fromEntries(Object.values(groups).map((g) => [g.h.id, spotOf(g.x, g.y, g.z)])), sites: sites.filter(Boolean).map((st) => [st.n, ...spotOf(st.x, st.y, st.z)]) });
const AT_STEP = QS.get('at'), PADS = (QS.get('pads') || '').split('').map(Number).filter((n) => n >= 1 && n <= 8).slice(0, 3);
const TRIED = (QS.get('tried') || '').split(',').map((t) => t.split('').map(Number).filter((n) => n >= 1 && n <= 8)).filter((t) => t.length === 3);
for (const t of TRIED) S.tries.push({ sites: t });
if (QS.has('market')) { S.market = true; setMarket(true); }   // for checking only: market day is already on
const opening = ['A drone needs a safe place to land. The town can build 3 landing pads. There are 4 neighbourhoods, and 8 places a pad could go.', 'People walk to a pad to collect their parcels, and everybody would like a short walk. Drag each pad on to a yellow ring, or click a pad and then click a ring.', 'Four people are standing by places they care about. Click their speech buttons to ask them.'];
if (AT_STEP === 'built' && PADS.length === 3) built(PADS);
else if ((AT_STEP === 'send' || AT_STEP === 'result') && PADS.length === 3) {
  arrange(PADS); toSend(); ui({ step: 'Send the parcels', say: ['All 3 pads are placed. Now send the parcels: click \u201cSend parcels here\u201d beside each pad. To move a pad first, drag it, or click it and then click a ring.'], tray: [] });
  if (AT_STEP === 'result') { endState(PADS); S.tries.push({ sites: PADS, market: S.mk }); S.shown = S.tries.length - 1; showResult(); }
} else if (S.tries.length) { S.shown = S.tries.length - 1; arrange(S.tries[S.shown].sites); endState(S.tries[S.shown].sites); showResult(); }
else ui({ step: 'Place 3 landing pads', say: opening, tray: [] });
if (QS.has('close')) { const n = +QS.get('close'); closeView(n); CLOSE.k = 1; }   // for checking only: holds the low view of a place, as while its drones land
if (QS.has('hold')) { S.sel = S.pads[+QS.get('hold') || 0]; putPad(S.sel, padAt(S.sel), 2); }   // for checking only: shows the rings and names as while a pad is held
counts.firstAction = Math.round(performance.now() / 100) / 10;
requestAnimationFrame(() => requestAnimationFrame(() => { const f = document.getElementById('skyfade'); if (f) f.classList.add('gone'); }));

// ---- what can be pressed (the click revision, CLICKABLE-AND-CLUTTER.md, 7 December 2026) ----------------------------------------------------------
// a pad in the tray has a lure (ring, beam and sparkles); a pad on a site can be picked up again, so it has a quiet one; while a pad is held or picked,
// every free site has a lure without a beam, so that the places where it can go stand out. The "Send parcels here" signs and the buttons are the next press
for (const P of S.pads) { const at = () => P.base, free = () => movable(P) && !S.held && !S.sel && P.anim >= 0;
  lure(s.g, { r: PADR * 1.08, beam: 3, follow: at, can: () => free() && !P.site });
  lure(s.g, { r: PADR * 1.02, beam: 0, small: true, follow: at, can: () => free() && !!P.site }); }
for (const st of sites) { if (!st) continue; lure(s.g, { x: st.x, y: st.y, z: st.z, r: 5.2, beam: 0, can: () => { const m = S.held || S.sel; return !!m && !S.pads.some((P) => P.site === st.n && P !== m); } }); }
glass(DISCOVERIES, { slip: 'top' });
skyPress({ title: 'Landing Pads', press: '.trybtn, .pg, .askb', next: '.plate.send', off: (el) => el.classList.contains('trybtn') && el.classList.contains('on') });
