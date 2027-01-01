// Sensor Hunt's picture: the shared base (../../hab/) with its people, tester, test things and sensors put where BRIEF.md puts them, the two kinds of view,
// and the layer of yellow rings, labels, card and bubbles over the picture. level.js runs the steps. Nothing here writes a sentence.
// Places are given as the brief gives them, in pixels of the picture at 1280 by 570, and turned into places in the room by pt().
import { carried } from '../kit/hand.js';
import { $ } from '../../../level-kit/shell.js';
import { newScene, setScene, start, QS, SPEED, cam, canvas, view, tw, ease } from '../../../level-kit/stage.js';
import { THREE, box, cyl, round, plane, mat, flat, empty } from '../../hab/mats.js';
import { tester as makeTester, bucket, handFan } from '../../hab/machines.js';
import { buildHab } from '../../hab/hab.js';
import { CAMERAS, ROOMS as BOUNDS, DEPTH } from '../../hab/layout.js';
import { breath, mug, settle } from '../../hab/folk.js';
import { ring as ring0 } from '../../hab/click.js';
import { alive } from '../../hab/alive.js';
import { gauges } from '../../hab/gauges.js';
import { baseClock } from '../../hab/clock.js';
import { sfx as sfx0, chord } from '../../hab/hab-sound.js';
import * as REC from '../../hab/record.js';
export { THREE, view, canvas, QS, SPEED, tw, ease, REC };
export const AT = QS.get('at') || '';
export const sfx = (n) => { try { return sfx0(n); } catch (e) { return false; } };
export const el = (tag, cls = '', text = '') => { const e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; };

// ---- the base, with the child's own stripe and flag ----------------------------------------------------------------------------------------------
const given = REC.from(QS.get('record')) || REC.read(), mk = given.mark || REC.READY.mark;
export const s = newScene(40), H = buildHab(s, { stripe: mk.stripe, flag: mk.flag, look: 'morning' }), R = H.rooms;

// ---- the camera: the whole base, or inside one room. It goes from one to the other in 1.2 seconds and never moves at any other time -------------------
export let where = 'base'; const V = { eye: [...CAMERAS.base.eye], at: [...CAMERAS.base.at], fov: CAMERAS.base.fov };
export const place3 = (name) => { H.view(name); where = name; const C = CAMERAS[name]; V.eye = [...C.eye]; V.at = [...C.at]; V.fov = C.fov; s.bloom = 0.45; };
Object.assign(s, { eye: V.eye, at: V.at, fov: V.fov, still: true, minAspect: 2.2, bloom: 0.45, ao: 0.75, camera(c) { const f = V.fov * Math.PI / 180; c.near = 0.3; c.far = 420; c.fov = c.aspect >= 2.2 ? V.fov : 2 * Math.atan(Math.tan(f / 2) * 2.2 / c.aspect) * 180 / Math.PI; c.position.set(...V.eye); c.lookAt(...V.at); } });
export async function go(name) { if (name === where) return; const a = { eye: [...V.eye], at: [...V.at], fov: V.fov }, b = CAMERAS[name], mix = (p, q, k) => p.map((v, i) => v + (q[i] - v) * k);
  if (where !== 'base') H.view('base'); sfx('door');
  await tw(1.2, (k) => { const e = ease(k); V.eye = mix(a.eye, b.eye, e); V.at = mix(a.at, b.at, e); V.fov = a.fov + (b.fov - a.fov) * e; }); place3(name); }

// a place of the picture, in the brief's pixels, at depth z of a room, as a place in the base; and how many pixels one metre has there
export const pxPer = (room, z) => 285 / (Math.tan(CAMERAS[room].fov * Math.PI / 360) * (CAMERAS[room].eye[2] - z));
export function pt(room, [px, py], z) { const C = CAMERAS[room], e = new THREE.Vector3(...C.eye), f = new THREE.Vector3(...C.at).sub(e).normalize(), r = f.clone().cross(new THREE.Vector3(0, 1, 0)).normalize(), u = r.clone().cross(f), k = Math.tan(C.fov * Math.PI / 360) / 285, d = f.addScaledVector(r, (px - 640) * k).addScaledVector(u, (285 - py) * k); return d.multiplyScalar((z - e.z) / d.z).add(e); }
// a place in the base as a place on the picture now, in the page's own pixels
const pv = new THREE.Vector3(); export function scr(v) { pv.copy(v).project(cam); return [(pv.x + 1) / 2 * view.clientWidth, (1 - pv.y) / 2 * view.clientHeight]; }
// the place in the base under a point of the picture, d metres in front of the camera: where a held thing is
const ray = new THREE.Vector3(), fwd = new THREE.Vector3(); export function under(x, y, d) { ray.set(x / view.clientWidth * 2 - 1, 1 - y / view.clientHeight * 2, 0.5).unproject(cam).sub(cam.position).normalize(); cam.getWorldDirection(fwd); return ray.multiplyScalar(d / ray.dot(fwd)).add(cam.position).clone(); }
export const wpos = (o) => { o.updateWorldMatrix(true, false); return new THREE.Vector3().setFromMatrixPosition(o.matrixWorld); };

// ---- the sensors. The shared place hangs both of the Common Room's on its back wall; the air sensor is free to be moved in the second hunt ---
export const SENSOR = { bunk: R.bunk.parts.sensor, water: R.water.parts.sensor, air: R.air.parts.sensor, common: R.common.parts.heat, vent: R.common.parts.sensor };
s.g.attach(SENSOR.vent.root); SENSOR.bunk.set(21);
// where the air sensor may hang in the second hunt: beside the vent, on the wall by the door, on the pillar by the table, above the sofa
export const AIR_AT = { vent: { px: [850, 138], z: -DEPTH + 0.14, turn: 0 }, door: { px: [1048, 226], z: -4.35, turn: -0.95 }, pillar: { px: [722, 214], z: -3.52, turn: 0 }, sofa: { px: [140, 206], z: -3.0, turn: 0.9 } };
export const airWorld = (p) => pt('common', AIR_AT[p].px, AIR_AT[p].z);
export function airPut(p) { const o = SENSOR.vent.root; o.position.copy(airWorld(p)); o.rotation.set(0, AIR_AT[p].turn, 0); }

// ---- the tester: one in each room that has a use for it. shelf, beside the sensor, in the middle, by the window -----------------------------------------
const DIAL = 74;   // how wide the dial is on the picture when it is clipped or held, so that its figure is as large as the sensor's
export const CLIP = {
  bunk: { beside: [[762, 200], -4.8], middle: [[560, 330], -2.2], window: [[500, 150], -4.8] },
  common: { beside: [[776, 246], -4.4], middle: [[560, 338], -2.25], window: [[516, 206], -4.9] },
  air: { beside: [[630, 240], -4.8], middle: [[560, 330], -2.2] },
};
export const BESIDE_VENT = [[776, 138], -4.4];
export const testers = {}, shelf = {}; for (const r of ['bunk', 'common', 'air']) { const T = H.tester(r, r === 'air' ? 8 : r === 'common' ? 16 : 9); s.g.attach(T.root); testers[r] = T; shelf[r] = { pos: T.root.position.clone(), k: T.root.scale.x, rot: T.root.rotation.clone() }; }
{ const T = makeTester(s.g, 4, { max: 10 }), c = shelf.common; T.root.position.copy(c.pos); T.root.scale.setScalar(c.k); T.root.rotation.copy(c.rot); T.root.visible = false; testers.vent = T; shelf.vent = c; }   // the same tester measuring air, for the second hunt: its needle runs from 0 to 10
const sizeAt = (room, z) => DIAL / 0.6 / pxPer(room, z);
export const clipAt = (room, place, hunt2) => { const [px, z] = place === 'beside' && hunt2 ? BESIDE_VENT : CLIP[room][place]; return { pos: pt(room, px, z), k: sizeAt(room, z), px }; };
// a thin cord from the lamp holds the tester in the middle of a room that has no table there
const cords = {}; for (const r of ['bunk', 'air']) { const [px, z] = CLIP[r].middle, p = pt(r, px, z), top = BOUNDS[r].y + BOUNDS[r].h - 0.1; cords[r] = cyl(s.g, p.x, p.y, p.z, 0.012, top - p.y, '#5a6478'); cords[r].visible = false; }
export const cord = (room, on) => { for (const r in cords) cords[r].visible = on && r === room; };
export const heldSize = (d) => DIAL / 0.6 * Math.tan(V.fov * Math.PI / 360) * d / 285;

// ---- the test things: Emeka's mug, the bucket and the hand fan ---------------------------------------------------------------------------------------
const BUCKET = 90 / pxPer('water', -2.23) / 0.46;   // 90 pixels across in Emeka's hand
const makeThing = { mug(g) { const m = mug(g, 0, -0.14, 0); m.scale.setScalar(1.65); }, bucket(g) { bucket(g).root.scale.setScalar(BUCKET); }, fan(g) { handFan(g); } };
export const THINGS = {}; for (const n in makeThing) { const g = empty(s.g); makeThing[n](g); g.visible = false; THINGS[n] = g; }
const steam = breath(THINGS.mug, 0.02, 0.24, 0, 0.22);
export const EMEKA_AT = { bunk: [[226, 0], -2.75], water: [[290, 0], -2.85], air: [[290, 0], -2.85], common: [[306, 0], -3.95] };
export const thingHome = (room) => { const [[px], z] = EMEKA_AT[room]; return pt(room, [px, room === 'common' ? 330 : 332], z + 0.62); };

// ---- the people -------------------------------------------------------------------------------------------------------------------------------------
export const P = { noor: H.person('noor'), emeka: H.person('emeka'), mei: H.person('mei', { holds: 'gerald' }), idris: H.person('idris', { blanket: true, hat: true }) };
export const gerald = P.mei.gerald; const puff = breath(s.g, 0, 0, 0, 0.62); puff.root.visible = false;
const X = (r) => R[r].x, Y = (r) => BOUNDS[r].y, eyes = (r) => [CAMERAS[r].eye[0] + 0.3, Y(r) + 1.45, 2.6];
const at = (p, r, x, z, f, pose, look) => { p.root.visible = true; p.at(X(r) + x, Y(r), z).face(f).pose(pose).look(look || eyes(r)); return p; };
const onPx = (p, r, px, z, f, pose, look) => at(p, r, pt(r, [px, 285], z).x - X(r), z, f, pose, look);
export const cold = { on: true, step: 0 };   // the Bunk Room: cold until its sensor and its heater are put right
export const tired = { list: [], rub: false };   // the second hunt: who yawns, and whether Mei rubs her eyes
// puts everybody where the brief has them, for the view that is about to be seen
export function people(room, hunt) { const cosy = cold.step >= 2 && cold.on;
  for (const n in THINGS) THINGS[n].visible = false; puff.root.visible = false;
  H.scoot.root.rotation.y = -0.7;
  if (room === 'base') { at(P.emeka, 'water', 0.4, -2.0, -0.1, 'hold'); at(P.mei, 'common', 0.2, -1.2, -0.15, 'tray'); at(P.noor, 'common', -1.15, -1.9, 0.2, 'arms'); cosy ? at(P.idris, 'common', -2.3, -1.0, 0.3, 'stand') : at(P.idris, 'bunk', 0.25, -2.0, 0.25, 'stand'); H.scoot.root.position.set(...R.airlock.parts.mat); return; }
  const [[ex], ez] = EMEKA_AT[room]; onPx(P.emeka, room, ex, ez, 0.12, 'tray');
  if (hunt === 2) { onPx(P.mei, 'common', 632, -3.95, 0, 'tray'); onPx(P.noor, 'common', 428, -4.35, 0.08, 'arms'); at(P.idris, 'common', -2.45, -2.15, 1.05, 'sit'); }
  else { onPx(P.mei, 'common', 632, -3.95, 0, 'tray'); onPx(P.noor, 'common', 428, -4.35, 0.08, 'arms'); if (cosy) at(P.idris, 'common', -2.45, -2.15, 1.05, 'sit'); else at(P.idris, 'bunk', 0.17, -3.5, 0.06, 'stand'); }
  if (room === 'water' || room === 'air') { P.noor.root.visible = false; }
  if (room === 'bunk' && cold.on && !cosy) { puff.root.visible = true; }
  const sc = { bunk: [1.95, -1.9], common: [1.62, -2.3], water: [2.0, -1.0], air: [1.95, -1.5] }[room]; H.scoot.root.position.set(X(room) + sc[0], Y(room), sc[1]); }
export function bunkLook() { R.frost('bunk', cold.on ? [1 / 3, 1 / 2, 0.8][cold.step] : 0); R.bunk.parts.heater.set(cold.on ? 0 : 1); R.bunk.set(cold.on ? 0.16 : 0.6); P.idris.blanket(cold.on).hat(cold.on).mood(cold.on ? 'cold' : 'smile'); P.idris.shiver(cold.on ? 1 : 0); quilt.visible = !cold.on; }
// Noor comes to the room when a room reaches its third step
export function noorCalls(room) { if (room !== 'common') onPx(P.noor, room, 432, -3.9, 0.15, 'stand'); else P.noor.pose('stand'); P.noor.wave(); }
const quilt = round(R.bunk.root, X('bunk') + 2.45, Y('bunk') + 0.62, -3.05, 0.9, 0.24, 0.6, 0.07, mat('#4fa39d', { tex: 'quilt', rep: [2, 2] })); quilt.visible = false;
// a person walks along the floor, swinging arms and legs
export async function walk(p, r, px, z, sec = 1.3) { const a = p.root.position.clone(), b = pt(r, [px, 285], z), y = p.root.position.y; p.pose('stand').face(Math.atan2(b.x - a.x, b.z - a.z)); const f = p.root.rotation.y; await tw(sec, (k) => { p.root.position.set(a.x + (b.x - a.x) * k, y, a.z + (b.z - a.z) * k); const w = Math.sin(k * sec * 9) * 0.5 * Math.min(1, (1 - k) * 6); p.L.rotation.x = w; p.R.rotation.x = -w; p.LA.rotation.x = -w; p.RA.rotation.x = w; }); p.pose('stand'); return f; }

// at the third step of the second hunt Commander Noor walks to the bottle of spare air, turns its hand wheel and comes back
export async function openBottle() { const b = R.common.parts.bottle, q = pt('common', [428, 285], -4.35); const x = 640 + (b.root.position.x - 0.62 - R.common.x) * pxPer('common', -4.35); await walk(P.noor, 'common', x, -4.35, 1.5); P.noor.face(0.75).pose('point'); sfx('fan'); await tw(1.2, (k) => b.turn(ease(k))); await walk(P.noor, 'common', 428, -4.35, 1.5); P.noor.root.position.x = q.x; P.noor.face(0.08).pose('stand'); }
// in the third hunt a little water runs over the tank's rim and down its side
const run = empty(R.water.root); { const w = wpos(R.water.parts.tank.root); run.position.set(w.x + 0.62, w.y + 2.2, w.z + 0.9); for (const [x, n] of [[0, 1], [0.11, 0.7], [-0.1, 0.55]]) { const m = box(run, x, -0.95 * n, 0, 0.05, 1.9 * n, 0.03, flat('#7fc0ea', 0.85)); m.castShadow = false; } } run.visible = false;
export async function runOver() { run.visible = true; await tw(1.8, (k) => { run.scale.y = Math.max(0.01, ease(Math.min(1, k * 1.8))); }); run.visible = false; run.scale.y = 1; }

// ---- the water room's puddle, and the hatch of the Crawl Space in the hand-over ---------------------------------------------------------------------------
const puddle = empty(R.water.root, X('water') + 0.45, Y('water') + 0.02, -3.15); puddle.visible = false; for (const [a, b, r] of [[0, 0, 0.62], [0.55, 0.1, 0.4], [-0.55, 0.16, 0.36], [0.1, 0.3, 0.44]]) { const m = new THREE.Mesh(new THREE.CircleGeometry(r, 32), flat('#5aa7dc', 0.55)); m.rotation.x = -Math.PI / 2; m.scale.y = 0.55; m.position.set(a, 0, b); m.renderOrder = 2; puddle.add(m); } export const spill = (on) => { puddle.visible = on; };
const lid = empty(s.g, -2.5, Y('water') + 0.01, -0.95); const lidP = round(lid, 0, 0, 0.35, 1.0, 0.06, 0.7, 0.02, '#c2c8d1'); box(lid, 0, 0.05, 0.55, 0.3, 0.04, 0.06, '#5a6478'); const hole = plane(s.g, -2.5, Y('water') + 0.012, -0.6, 1.0, 0.7, new THREE.MeshBasicMaterial({ color: '#1c2648' }), { r: [-Math.PI / 2, 0, 0] }); lid.visible = hole.visible = false; lidP.castShadow = true;
export async function hatch() { lid.visible = hole.visible = true; at(P.emeka, 'water', -0.95, -1.0, 0.7, 'kneel', [-2.5, Y('water') + 0.3, -0.4]); sfx('panel'); await tw(1.4, (k) => { lid.rotation.x = -1.25 * ease(k); }); }

// ---- the layer over the picture -----------------------------------------------------------------------------------------------------------------------
export const layer = el('div', 'sh-layer'); view.append(layer);
const tracks = new Set();
// keeps an element over a place: at() gives [x, y] in the picture's own pixels
export function track(e, at0) { const t = { e, at: at0 }; tracks.add(t); if (!e.isConnected) layer.append(e); put(t); return e; } export const untrack = (e) => { for (const t of tracks) if (t.e === e) tracks.delete(t); if (e) e.remove(); };
const put = (t) => { const q = t.at(); if (q) { t.e.style.left = `${q[0]}px`; t.e.style.top = `${q[1]}px`; } };
export function ring(id, at0, size, label, onPress, square) { const b = ring0(layer, { size, label, onPress, square }); b.dataset.sh = id; track(b, at0); return b; }
export const px = (x, y) => () => { const k = view.clientHeight / 570; return [view.clientWidth / 2 + (x - 640) * k, y * k]; };   // the brief's pixels on this window
let tickers = []; export const onTick = (f) => { tickers.push(f); return () => { tickers = tickers.filter((q) => q !== f); }; };

// a thing the child can drag, or click and then click its target. o: start(), move(x, y), drop(x, y), pick(), and hand() as in ../kit/kit.js
export function draggable(b, o) { let from = null, held = false, h = null; const xy = (e) => { const r = view.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  b.addEventListener('pointerdown', (e) => { if (e.button) return; e.preventDefault(); from = xy(e); held = false; const m = xy(e), c = [parseFloat(b.style.left), parseFloat(b.style.top)]; b.off0 = [m[0] - c[0], m[1] - c[1]]; try { b.setPointerCapture(e.pointerId); } catch (q) { /* the mouse is followed anyway */ } });
  b.addEventListener('pointermove', (e) => { if (!from) return; const p = xy(e); if (!held && Math.hypot(p[0] - from[0], p[1] - from[1]) > 6) { held = true; b.classList.add('held'); o.start(); const t = o.hand(); h = t ? carried(t[0], { places: t[1] }) : null; } const go = () => o.move(p[0] - b.off0[0], p[1] - b.off0[1]); if (held) h ? h.move(go) : go(); });
  const end = (e) => { if (!from) return; const p = xy(e), was = held; from = null; held = false; b.classList.remove('held'); if (h) h.end(); h = null; if (was) o.drop(p[0] - b.off0[0], p[1] - b.off0[1]); else o.pick(); };
  b.addEventListener('pointerup', end); b.addEventListener('pointercancel', end); b.addEventListener('click', (e) => e.stopPropagation()); return b; }

// speech bubbles: white paper with the person's name; they only tell, and one stands at a time
let bub = null; export function bubble(name, text, at0, o = {}) { bubbleOff(); /* it stands between the slip's corner and the clock, at the very top, so that it covers no face and no ring, and it waits while a slip is there: one notice at a time */ const e = el('div', `sh-bubble${o.plain ? ' plain' : ''}`); e.dataset.sh = 'bubble'; e.append(el('span', 'who', name), document.createTextNode(text)); layer.append(e); bub = e; track(e, () => { const q = at0(), right = clock.el.offsetLeft - 8, free = 232; e.style.maxWidth = `${o.wide || 330}px`; e.style.visibility = document.querySelector('.disc-slip') ? 'hidden' : ''; const w = e.offsetWidth, h = e.offsetHeight, x = Math.max(w / 2 + free, Math.min(right - w / 2, q[0])), y = Math.max(h + 12, q[1]); e.style.setProperty('--tail', `${Math.max(20, Math.min(w - 20, w / 2 + q[0] - x))}px`); return [x, y]; }); return e; } export const bubbleOff = () => { if (bub) untrack(bub); bub = null; };
export const headOf = (p) => () => { const q = scr(wpos(p.head).add(new THREE.Vector3(0, 0.62, 0))); return [q[0], q[1] - 12]; };

// ---- the gauges, the clock and the chord ------------------------------------------------------------------------------------------------------------------
export const G = gauges(view, { air: 10, heat: 7, water: 10 }), clock = baseClock({ value: 430, sol: 2, into: view, at: { right: 268, top: 24 } }), hum = chord();
export const timeText = (m) => `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;

// ---- a close picture of the table as it is now, with Mei, Gerald and the tester, for the strip ------------------------------------------------------------------------------------------------------
export const snap = () => new Promise((ok) => { let n = 0; const f = () => { if (++n < 3) return requestAnimationFrame(f); const c = document.createElement('canvas'); c.width = 496; c.height = 218; try { const u = canvas.height / view.clientHeight, [x, y] = px(442, 202)(), [x2, y2] = px(823, 369)(); c.getContext('2d').drawImage(canvas, x * u, y * u, (x2 - x) * u, (y2 - y) * u, 0, 0, 496, 218); } catch (e) { /* no picture */ } ok(c); }; requestAnimationFrame(f); });

// ---- what runs in every picture --------------------------------------------------------------------------------------------------------------------------------
export const live = { busy: false }; let A = null, yawnT = 1.2;
s.tick = (t, dt0) => { const dt = Math.min(dt0, 0.1); H.tick(t, dt); if (A) A.tick(dt); steam.tick(t);
  if (puff.root.visible) { const m = wpos(P.idris.head); puff.root.position.set(m.x + 0.34, m.y + 0.12, m.z + 0.42); const q = (t % 3.2) / 3.2; puff.root.position.x += q * 0.3; puff.root.scale.setScalar(0.62 * (0.6 + q * 0.8)); puff.root.material.opacity = 0.9 * Math.sin(Math.min(1, q * 1.4) * Math.PI) * (puff.k ?? 1); }
  yawnT -= dt0; if (yawnT < 0) { yawnT = 3.4; if (where === 'common' && tired.list.length) sfx('yawn'); for (const n of tired.list) P[n].yawn(2.4); }
  if (tired.rub) { P.mei.RA.rotation.set(-1.9, 0, -0.35); P.mei.RA.fore.rotation.x = -1.75 + Math.sin(t * 9) * 0.12; }
  for (const f of tickers) f(t, dt); };
const place2 = () => { for (const t of tracks) put(t); requestAnimationFrame(place2); };
export const breathK = (k) => { puff.k = k; puff.root.visible = k > 0.02; };
export function begin() { setScene(s); start(); requestAnimationFrame(place2); A = alive(H, { camera: cam, canvas, busy: () => live.busy || !!document.body.dataset.instruct }); H.settle(); let n = 0; const f = () => { if (++n > 5) window.ready = true; else requestAnimationFrame(f); }; requestAnimationFrame(f); }
