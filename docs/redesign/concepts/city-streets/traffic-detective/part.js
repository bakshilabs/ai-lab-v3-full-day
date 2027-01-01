// City Streets, Traffic Detective: the playable part (minutes 7 to 16).
// The child follows five people through the same quarter of an hour, pins on the noticeboard where each journey went wrong,
// and then asks Florence to count cars, vehicles or people. Florence counts exactly what she is asked to count.
// The part happens before the child has changed anything, so the shared district is car town (better is 0).
// It reads nothing from the record of the game. It writes one thing: the words the child asks Florence to count (detective.asked, 7 Dec 2026). Every word on the screen is a placeholder.
import { B, blk, group, place, THREE } from '../../level-kit/blocks.js';
import { newScene, setScene, start, plate, glowMarks, hitBox, tw, wait, ease, back, project, canvas, QS, SPEED } from '../../level-kit/stage.js';
import { $, ui, btn, says, setPlace, meter, sentenceRow, esc } from '../../level-kit/shell.js';
import { beep, chime, jingle } from '../../level-kit/sound.js';
import { glass, found } from '../../discovery/discovery.js'; import { DISCOVERIES } from '../district/discoveries.js';   // the discovery glass in Florence's band (../game/PART-2-PLAN.md, section 3)
import { trial, bright } from '../game/engage-round.js';   // the music that listens (../game/ENGAGE-NOTES.md)
import { buildDistrict, districtLook } from '../district/district.js';
import { tag } from '../alive/alive.js'; import { aliveDistrict, looseThing } from '../alive/district-things.js';   // everything a child sees responds (../ALIVE-PLAN.md)
import { sign, text, rr, car, plainVan, openCar, heroVan, bus, WHO, anyone, person, PINS, pinCanvas, drawPlan, toPlan, PW, PH, INK, NO } from './things.js';

setPlace({ number: 2, town: 'City Streets', level: 'Traffic Detective', label: 'This is a trial part. Its words are placeholders.' });
const PI = Math.PI, pad = (n) => String(n).padStart(2, '0');

// ---- the town, its light and the camera ----------------------------------------------------------------------------------------------------
const look = districtLook({ better: 0, view: 'street' });
const s = newScene(50, look), g = s.g; Object.assign(s, { bloom: look.bloom, still: true, eye: [4.1, 2.4, 12.2], at: [-8.5, 3.9, 12.0], fov: 46 });
const town = buildDistrict(g, { better: 0, hour: 8, minute: 0, stops: false });
for (const o of town.group.children) if (o.isGroup && Math.abs(o.position.x + 6) < 0.01 && Math.abs(o.position.z - 6.6) < 0.01) o.visible = false;   // the district's small noticeboard makes way for this part's large one
aliveDistrict(town);
// It is eight in the morning, so the sun is low in the south-east. A soft second light from the north-west keeps faces readable in the shade.
const SUN = [34, 58, 46]; let sunKey = ''; const sunAt = (x, z) => { const k = `${Math.round(x / 8)},${Math.round(z / 8)}`; if (k === sunKey) return; sunKey = k; const cx = Math.round(x / 8) * 8, cz = Math.round(z / 8) * 8; s.sun.position.set(cx + SUN[0], SUN[1], cz + SUN[2]); s.sun.target.position.set(cx, 0, cz); };
{ const fill = new THREE.DirectionalLight('#fff0dc', 0.85); fill.position.set(-30, 36, -34); s.scene.add(fill); }
// The camera eases towards a view, or towards a view that moves with a person. cut puts it there at once.
let camT = null, camRate = 2.4; const pose = () => (typeof camT === 'function' ? camT() : camT);
const setCam = (p, cut = false, rate = 2.4) => { camT = p; camRate = rate; if (cut) { const q = pose(); s.eye = [...q.eye]; s.at = [...q.at]; s.fov = q.fov; } };

// ---- the clock: the tower clock is digital, and the same figures stand at the top of the picture ---------------------------------------------
const clockEl = document.createElement('div'); clockEl.className = 'tdclock'; clockEl.dataset.alive = 'panel'; clockEl.hidden = true; clockEl.innerHTML = '<small>The clock tower says</small><b>8:00</b>'; $('view').append(clockEl);
let minute = 0; const setTime = (m, sound = false) => { minute = m; town.setClock(8, m); clockEl.querySelector('b').textContent = `8:${pad(m)}`; if (sound) { clockEl.classList.remove('tick'); void clockEl.offsetWidth; clockEl.classList.add('tick'); beep(392, 0.05, 'triangle', 0.035); } };
const pass = async (to, each = 0.9) => { while (minute < to) { await wait(each); setTime(minute + 1, true); } };

// ---- waiting for things, and tapping things in the picture ---------------------------------------------------------------------------------
let waits = []; const until = (fn) => new Promise((res) => waits.push({ fn, res }));
const td = { want: '', point: [0, 0, 0], state: 'start', done: {}, pins: {}, seen: [] }, note = (name) => td.seen.push(name); /* seen lists the moments that have happened, for the script that plays the part through */ window.td = td; window.trial = td; window.trialProject = project;
let armed = null; const hit = hitBox(s, g, 0, 0, 0, 1, 1, 1, () => !!armed, () => { const a = armed; armed = null; td.want = ''; beep(660, 0.08); a(); });
const tap = (x, y, z, w, h, d) => new Promise((res) => { hit.mesh.position.set(x, y + h / 2, z); hit.mesh.scale.set(w, h, d); hit.mesh.updateMatrixWorld(); armed = res; td.want = 'tap'; td.point = [x, y + h / 2, z]; });
// a flat yellow place on the ground, which breathes a little so that it catches the eye
let marks = []; const mark = (x, z, w, d, y = 0.12, parent = g) => { const m = place(parent, x, z, w, d, y); glowMarks(m); marks.push(m); return m; }, unmark = (m) => { m.removeFromParent(); marks = marks.filter((q) => q !== m); };
// a picture of what the child sees now, for the photographs of a journey
const snap = () => new Promise((res) => requestAnimationFrame(() => { try { const c = document.createElement('canvas'); c.width = 400; c.height = 225; const w = Math.min(canvas.width, canvas.height * 16 / 9), h = w * 9 / 16; c.getContext('2d').drawImage(canvas, (canvas.width - w) / 2, (canvas.height - h) / 2, w, h, 0, 0, 400, 225); res(c.toDataURL('image/jpeg', 0.82)); } catch (e) { res(''); } }));
const walkTo = (p, x, z, sec, y1) => { const a = p.g.position.clone(), y = y1 ?? a.y; p.g.rotation.y = Math.atan2(x - a.x, z - a.z); return tw(sec, (k) => { p.g.position.set(a.x + (x - a.x) * k, a.y + (y - a.y) * k + Math.abs(Math.sin(k * sec * 7)) * 0.08, a.z + (z - a.z) * k); }); };

// ---- street furniture that belongs to this part -----------------------------------------------------------------------------------------------
const CAB = -10.8, STOPX = -12.5, DARK = '#20242e', YEL = '#ffdf3d';
// Florence counts each vehicle as it passes this place before the crossroads. Nothing is drawn for it (owner, 1 Dec 2026: the counting cable left the story); the lamp is kept out of sight so the code that flashes it still runs
const cableLamp = blk(g, CAB, -6.58, 0.5, 0.06, 0.95, 0.26, '#fff', { shadow: false, mat: new THREE.MeshBasicMaterial({ color: '#5a5330' }) });
cableLamp.visible = false; const cablePlate = plate(s, '', [CAB, 2.5, -6.9]); cablePlate.hide = true; let ticks = 0, onTick = null;
let tickWords = ''; const showTicks = () => { cablePlate.el.textContent = tickWords || `Florence has counted ${ticks} ${ticks === 1 ? 'car' : 'cars'}`; };
// the island in the middle of the crossing by the clock tower, and the two posts with a button and a red or green figure
const PAVE = '#d2ccbd'; B(g, -6, 0, 3.6, 1.0, 0.1, 0.2, PAVE, { raw: true }); for (const sx of [-1.65, 1.65]) B(g, -6 + sx, 0, 0.22, 0.22, 0.3, 0.9, '#f4f1e6');
const figure = (state) => (k, W, H) => { k.fillStyle = '#10141f'; k.fillRect(0, 0, W, H); const u = W / 100;
  const body = (cy, col, apart) => { k.fillStyle = col; k.strokeStyle = col; k.lineCap = 'round'; k.beginPath(); k.arc(50 * u, cy + 12 * u, 10 * u, 0, 7); k.fill(); k.fillRect(40 * u, cy + 25 * u, 20 * u, 26 * u); k.lineWidth = 9 * u; k.beginPath(); k.moveTo(46 * u, cy + 50 * u); k.lineTo((46 - apart) * u, cy + 76 * u); k.moveTo(54 * u, cy + 50 * u); k.lineTo((54 + apart) * u, cy + 76 * u); k.stroke(); if (apart) { k.beginPath(); k.moveTo(40 * u, cy + 30 * u); k.lineTo(26 * u, cy + 44 * u); k.moveTo(60 * u, cy + 30 * u); k.lineTo(74 * u, cy + 44 * u); k.stroke(); } };
  body(4 * u, state === 'green' ? '#3a2422' : '#ff4030', 0); body(92 * u, state === 'green' ? '#45ea68' : '#1e3526', 14);
  rr(k, 8 * u, 178 * u, 84 * u, 30 * u, 6 * u, state === 'wait' ? '#fff3c4' : '#2a3040'); if (state === 'wait') text(k, 'WAIT', 50 * u, 201 * u, 22 * u, INK, 'center'); };
const hotYel = new THREE.MeshBasicMaterial({ color: new THREE.Color(YEL).multiplyScalar(1.4) }), dullBtn = new THREE.MeshBasicMaterial({ color: '#8d93a0' });
function crossingPost(x, y, z, tall) { const p = group(g, x, y, z), h = tall ? 4.3 : 1.35, by = tall ? 1.05 : 0.8; B(p, 0, 0, 0.22, 0.22, 0, h, DARK); let sg = null; if (tall) { B(p, 0, 0.02, 1.1, 0.3, 2.0, 2.3, DARK); sg = sign(p, 0, 3.15, -0.14, 0.95, 2.07, figure('red'), { ry: PI, px: 105.3, tint: '#ffffff' }); }
  B(p, 0, -0.02, 0.56, 0.3, by - 0.14, 0.64, '#3a4a6a'); const button = blk(p, 0, -0.2, 0.36, 0.1, by, 0.36, YEL, { shadow: false, mat: dullBtn }); const ring = place(p, 0, 0, 1.5, 0.95, 0.02); glowMarks(ring); ring.visible = false;
  tag(p, 'signal');
  return { x, y, z, sg, ring, on: (v) => { ring.visible = v; button.material = v ? hotYel : dullBtn; } }; }
const postS = crossingPost(-7.75, 0.25, 3.45, true), postI = crossingPost(-7.4, 0.3, 0, false), figureSet = (st) => postS.sg.paint(figure(st));
// the bus stop outside the shops, where four people wait, and its sign
{ looseThing(g, { kind: 'sign', x: -30, z: -7.7, w: 0.5, d: 1.7, y0: 0, y1: 3.4 }); B(g, -30, -7.75, 0.16, 0.16, 0.25, 3, DARK); sign(g, -30, 2.85, -7.62, 1.5, 0.8, (k, W, H) => { rr(k, 0, 0, W, H, 14, '#16a3a3'); text(k, 'Bus stop', W / 2, H * 0.64, H * 0.42, '#ffffff', 'center'); }, { px: 120 }); }
const queue4 = [0, 1, 2, 3].map((i) => person(g, anyone(i * 2 + 1), -28.4 + i * 1.1, 0.25, -7.5 + (i % 2) * 0.25, { turn: 0.25 })); const leftPlate = plate(s, '4 people are left behind', [-26.7, 3.1, -7.5]); leftPlate.hide = true;
// the far homes have no bus stop. The nearest one is on Cross Street, and a narrow pavement leads to it along the long road
B(g, 48.6, 39.5, 7.4, 1, 0.06, 0.16, PAVE, { raw: true }); B(g, 51.65, 22, 1.3, 36, 0.1, 0.12, PAVE, { raw: true });
{ looseThing(g, { kind: 'sign', x: 8.4, z: 4.7, w: 0.6, d: 2.0, y0: 0, y1: 3.7 }); B(g, 8.4, 4.3, 0.16, 0.16, 0.25, 3.2, DARK); sign(g, 8.3, 3.2, 5.2, 1.5, 0.8, (k, W, H) => { rr(k, 0, 0, W, H, 14, '#16a3a3'); text(k, 'Bus stop', W / 2, H * 0.64, H * 0.42, '#ffffff', 'center'); }, { ry: -PI / 2, px: 120 });
  B(g, 8.42, 5.2, 0.08, 1.6, 2.76, 0.9, '#16a3a3'); B(g, 8.42, 5.2, 0.08, 1.6, 1.2, 1.5, '#3a4a6a'); sign(g, 8.36, 1.95, 5.2, 1.4, 1.3, (k, W, H) => { rr(k, 0, 0, W, H, 10, '#ffffff', INK, 8); text(k, 'A bus every', W / 2, H * 0.24, H * 0.15, INK, 'center', 700); text(k, '30 minutes', W / 2, H * 0.44, H * 0.17, INK, 'center'); text(k, 'Next bus', W / 2, H * 0.68, H * 0.15, INK, 'center', 700); text(k, '8:40', W / 2, H * 0.92, H * 0.24, '#b02a3a', 'center'); }, { ry: -PI / 2, px: 150 }); }
// two signposts on the nurse's way, so that each corner shows how far the stop still is
for (const [x, z, ry, words] of [[48.4, 41.2, 0, '2 more streets'], [50.4, 3.7, -PI / 2, '1 more street']]) { looseThing(g, { kind: 'sign', x, z, w: ry ? 0.6 : 2.7, d: ry ? 2.7 : 0.6, y0: 0, y1: 2.6 }); B(g, x, z, 0.16, 0.16, 0.2, 2.3, DARK); sign(g, x + (ry ? -0.1 : 0), 1.95, z + (ry ? 0 : -0.1), 2.5, 1.1, (k, W, H) => { rr(k, 0, 0, W, H, 14, '#16a3a3'); text(k, 'Bus stop', W / 2, H * 0.42, H * 0.32, '#ffffff', 'center'); text(k, words, W / 2, H * 0.84, H * 0.3, '#ffffff', 'center', 700); }, { ry: ry || PI, px: 110 }); }
// the one loading place on Park Road, behind the shops. Three parked cars have filled it
{ for (const z of [15.2, 17.0]) B(g, -19.5, z, 11.6, 0.14, 0.1, 0.03, '#f4f0e4', NO); for (let x = -24.8; x <= -14; x += 1.1) { const m = B(g, x, 16.1, 0.14, 2.2, 0.1, 0.03, '#f4f0e4', NO); m.rotation.y = 0.6; }
  looseThing(g, { kind: 'sign', x: -26.1, z: 15.25, w: 2.4, d: 0.5, y0: 0, y1: 3.4 }); B(g, -26.1, 15.2, 0.16, 0.16, 0.1, 3.4, DARK); sign(g, -26.1, 2.75, 15.3, 2.2, 1.1, (k, W, H) => { rr(k, 0, 0, W, H, 12, '#ffffff', '#3f78b5', 12); text(k, 'Loading', W / 2, H * 0.42, H * 0.3, '#2c5f96', 'center'); text(k, 'place', W / 2, H * 0.8, H * 0.3, '#2c5f96', 'center'); }, { px: 110 });
  for (const [i, x] of [-23.4, -18.3, -13.2].entries()) { const c = car(g, i * 3 + 4); c.position.set(x, 0.1, 16.15); c.brake(false); } }

// ---- the noticeboard on the open square south-west of the crossroads -----------------------------------------------------------------------
const BW = 7.6, BH = BW * PH / PW, BX = -8.5, BZ = 9.8, BY = 3.3;
{ for (const sz of [-4.05, 4.05]) B(g, BX - 0.15, BZ + sz, 0.36, 0.36, 0.2, BY + BH + 0.3, '#7a5230', { tex: 'bark' }); B(g, BX - 0.14, BZ, 0.2, BW + 0.5, BY - 0.2, BH + 0.4, '#8a5f38'); B(g, BX - 0.1, BZ, 0.9, BW + 1.7, BY + BH + 0.2, 0.24, '#b9604a'); B(g, BX - 0.1, BZ, 0.6, BW + 1.1, BY + BH + 0.44, 0.2, '#a4523f'); }
looseThing(g, { kind: 'sign', x: BX - 0.12, z: BZ, w: 1.2, d: BW + 1.8, y0: 0, y1: BY + BH + 0.7 });   // the board, its legs and roof; the pins added later stay where they are
const planSign = sign(g, BX, BY + BH / 2, BZ, BW, BH, drawPlan('cars'), { ry: PI / 2, px: PW / BW, tint: '#d6d1c5' });
if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => planSign.paint(drawPlan(mode)));
let mode = 'cars'; const onBoard = (x, z) => { const [a, b] = toPlan(x, z); return [BX + 0.07, BY + (1 - b / PH) * BH, BZ - (a / PW - 0.5) * BW]; };
const onPage = (x, y, z) => project(x, y, z, canvas.getBoundingClientRect());   // where a place in the scene is on the page
function addPin(kind, x, z) { const [px, py, pz] = onBoard(x, z), m = sign(g, px, py, pz, 0.74, 0.74, (k, W) => k.drawImage(pinCanvas(kind, W), 0, 0), { ry: PI / 2, px: 160, tint: '#f2efe8' }); m.material.transparent = true; pinMeshes.push(m);
  tw(0.5, (k) => { m.scale.setScalar(0.3 + 0.7 * back(k)); m.position.x = px + 0.9 * (1 - ease(k)); }); return m; }
const VIEW = { board: { eye: [4.1, 2.4, BZ + 2.4], at: [BX, 3.9, BZ + 2.2], fov: 46 }, pins: { eye: [0.9, 5.1, BZ], at: [BX, 5.1, BZ], fov: 46 }, count: { eye: [-1.2, 5.72, BZ], at: [BX, 5.72, BZ], fov: 46 } };

// ---- the traffic -------------------------------------------------------------------------------------------------------------------------------
// The two lanes that lead east to the crossroads are a queue. A vehicle leaves only when the light lets it go, and every one that leaves crosses the cable.
const LZ = { A: -4.5, B: -1.5 }, mk = (o, half, kind) => ({ g: o, half, kind, x: -300, z: 0, v: 0, free: false, cap: 1e9, moving: false, lane: 'A' });
const riders = (i) => (i === 14 ? { ...WHO.rider, arms: ['up', 'down'] } : anyone(i));
const cars = Array.from({ length: 18 }, (_, i) => mk(car(g, i), 2.5, 'car')), hero = mk(openCar(g), 2.5, 'hero'), busV = mk(bus(g, riders), 6, 'bus'), east = { A: [], B: [] }, rel = [];
const heroDriver = person(hero.g.seat, { ...WHO.driver, k: 1.12 }, 0, 0, 0, { sit: true, sad: true }); const heroMark = place(hero.g, 0, 0, 5.5, 2.9, 0); glowMarks(heroMark); heroMark.visible = false; busV.g.edge.visible = false;
function setEast(A, B_) { let n = 0; rel.length = 0; for (const [id, list] of [['A', A], ['B', B_]]) { east[id] = []; let x = STOPX + 2.5; for (const it of list) { const v = it === 'bus' ? busV : it === 'hero' ? hero : cars[n++]; x -= v.half; Object.assign(v, { x, z: LZ[id], lane: id, free: false, cap: 1e9, v: 0, moving: false }); x -= v.half; v.g.visible = true; east[id].push(v); } }
  for (; n < cars.length; n++) { cars[n].x = -300; cars[n].g.visible = false; } }
const C = (n) => Array(n).fill('c'), EAST = { usual: [[...C(9), 'bus'], [...C(6), 'hero', ...C(2)]], bus: [[...C(6), 'bus', 'hero', 'c'], C(9)] };
const release = (nA, nB) => { for (let i = 0; i < Math.max(nA, nB); i++) { if (i < nA) rel.push('A'); if (i < nB) rel.push('B'); } };
let relT = 0, auto = true, autoT = 4, greenT = 0; const lit = []; const light = (i, c) => { if (lit[i] !== c) { lit[i] = c; town.signals[i].set(c); } };
function tickEast(dt) { if (rel.length) { greenT = 1.2; relT -= dt; if (relT <= 0) { const id = rel[0], v = east[id].find((q) => !q.free); if (!v) rel.shift(); else if (!v.moving && v.x > STOPX - (v.half - 2.5) - 0.4) { v.free = true; rel.shift(); relT = 0.85; } else relT = 0.1; } } else { greenT -= dt; if (auto) { autoT -= dt; if (autoT <= 0) { autoT = 11; release(2, 2); } } }
  light(0, greenT > 0 ? 'green' : 'red');
  for (const id of ['A', 'B']) { const lane = east[id]; for (let i = 0; i < lane.length; i++) { const v = lane[i];
      if (v.free) { const x0 = v.x; v.v = Math.min(9, v.v + 9 * dt); v.x += v.v * dt; if (v.x > -9.5) v.z += (-1.7 - v.z) * Math.min(1, dt * 2.6); v.moving = true;
        if (x0 < CAB && v.x >= CAB) { ticks++; showTicks(); cableLamp.material.color.set('#fff3a0'); cableLamp.userData.t = 0.3; beep(880, 0.07, 'triangle', 0.07); if (onTick) onTick(v); }
        if (v.x > 74) { lane.splice(i--, 1); if (v.kind === 'car') { const last = lane[lane.length - 1]; Object.assign(v, { free: false, v: 0, z: LZ[id], x: Math.min(last ? last.x - last.half - 2.5 : -62, -62) }); lane.push(v); } else { v.g.visible = false; v.x = 300; } } continue; }
      const ahead = lane[i - 1]; let lim = STOPX - (v.half - 2.5); if (ahead) lim = Math.min(lim, ahead.x - ahead.half - v.half); lim = Math.min(lim, v.cap); const nx = Math.min(lim, v.x + 4.6 * dt); v.moving = nx > v.x + 1e-4; if (v.moving) v.x = nx; } }
  for (const v of [...cars, hero, busV]) { v.g.position.set(v.x, 0.1, v.z); v.g.brake(!v.moving && !v.free); }
  if (cableLamp.userData.t > 0 && (cableLamp.userData.t -= dt) <= 0) cableLamp.material.color.set('#5a5330'); }
const eastStill = () => !rel.length && [...east.A, ...east.B].every((v) => (v.free ? v.x > 8 : !v.moving));
// The two lanes that lead west away from the crossroads flow freely: the queue is on the way in, not on the way out.
const west = Array.from({ length: 8 }, (_, i) => ({ g: i % 4 === 3 ? plainVan(g, i) : car(g, i + 3), x: 72 - i * 19 - (i % 3) * 4, z: 1.7, lane: i % 2 })); for (const v of west) v.g.rotation.y = PI;
let westHold = false, westOuter = false, westOn = true;
function tickWest(dt) { west.sort((a, b_) => a.x - b_.x); let far = west[west.length - 1].x; for (let i = 0; i < west.length; i++) { const v = west[i], ahead = west[i - 1]; let nx = v.x - 8.5 * dt; if (ahead) nx = Math.max(nx, ahead.x + 6.2); if (westHold && v.x >= 4.4) nx = Math.max(nx, 4.4); const moved = nx < v.x - 1e-4; if (moved) v.x = nx;
    if (v.x < -78) { v.x = Math.max(80, far + 15 + (i * 7 % 9)); far = v.x; } const tz = v.x < -9 ? (westOuter || v.lane ? 4.5 : 1.5) : 1.7; v.z += (tz - v.z) * Math.min(1, dt * 2.4); v.g.visible = westOn; v.g.position.set(v.x, 0.1, v.z); v.g.brake(!moved); }
  light(1, westHold ? 'red' : 'green'); }
const crossingClear = () => west.every((v) => v.x < -11 || v.x > 4.3) && [...east.A, ...east.B].every((v) => !v.free || v.x > 2) && !rel.length;

// ---- the five journeys ---------------------------------------------------------------------------------------------------------------------------
// Each journey has a person, a sign that says what they do, three photographs with the minutes lost at each, and the place of each photograph in the town.
const JOURNEYS = [
  { id: 'driver', label: 'The driver', who: [WHO.driver], z: BZ - 4.8, pin: 'queue', photos: [['At the back of the queue', 2, [-46, 2.5], [14, 14, 17]], ['Still in the queue', 4, [-28, 2.5], [14, 14, 17]], ['Through the crossroads', 0, [-2, 2.5], [0, 0, 0]]], ask: 'Where did the driver lose time?' },
  { id: 'walker', label: 'The walk to school', who: [WHO.child, WHO.parent], z: BZ - 2.4, pin: 'crossing', photos: [['Waiting to cross', 4, [-6, 7.5], [0, 0, 2]], ['Waiting again in the middle', 3, [-1.5, -3], [0, 0, 2]], ['Across at last', 0, [-6, -11], [0, 0, 0]]], ask: 'Where did the walk to school go wrong?' },
  { id: 'nurse', label: 'The nurse', who: [WHO.nurse], z: BZ, pin: 'far', photos: [['Leaving home', 0, [30, 44], [0, 0, 1]], ['Three long streets', 12, [53, 22], [0, 0, 1]], ['At the bus stop', 0, [9, 7.5], [0, 0, 1]]], ask: 'Where did the nurse\'s journey go wrong?' },
  { id: 'bus', label: 'The bus rider', who: [WHO.rider], z: BZ + 2.4, pin: 'full', photos: [['Twenty people in the queue', 5, [-47, -8], [0, 1, 20]], ['Four people left behind', 0, [-29, -9.5], [0, 0, 4]], ['Counted as one', 5, [-14, -8.5], [0, 1, 20]]], ask: 'Where did the bus journey go wrong?' },
  { id: 'van', label: 'The van driver', who: [WHO.van], z: BZ + 4.8, pin: 'bay', photos: [['The loading place is full', 1, [-19.5, 19.5], [0, 1, 1]], ['Up and down the road', 5, [-31, 19.5], [0, 1, 1]], ['Carrying the parcels', 3, [-10.5, 19.5], [0, 0, 1]]], ask: 'Where did the van driver lose time?' },
];
const NOTE = { walker: 'Minutes spent waiting', nurse: 'Minutes spent walking' };
// the people in front of the noticeboard. Each stands on a yellow place while the child may choose them
const bp = group(g, 0, 0, 0);
for (const j of JOURNEYS) { j.fig = j.who.map((w, i) => person(bp, w, -6.6 + (j.who.length > 1 ? (i ? -0.25 : 0.25) : 0), 0.25, j.z + (j.who.length > 1 ? (i ? 0.5 : -0.45) : 0), { turn: PI / 2, ...(j.id === 'van' ? { parcel: true, arms: ['fwd', 'fwd'] } : {}) }));
  j.mark = place(bp, -6.5, j.z, 1.9, j.who.length > 1 ? 2.4 : 1.7, 0.27); glowMarks(j.mark); j.plate = plate(s, j.label, [-6.6, JOURNEYS.indexOf(j) % 2 ? 3.3 : 1.85, j.z]); /* repair 1 Dec 2026: the two rows of signs sit further apart so that neighbouring signs never overlap */ j.hit = hitBox(s, bp, -6.5, 0.2, j.z, 2.2, 2.9, 2.3, () => td.want === 'person' && j.mark.visible, () => choose(j)); j.shots = []; }
td.person = (id) => { const j = JOURNEYS.find((q) => q.id === id); return [-6.5, 1.4, j.z]; };

// ---- the steps -------------------------------------------------------------------------------------------------------------------------------------
const show = (o) => { bp.visible = !!o.people; for (const j of JOURNEYS) j.plate.hide = !o.people; clockEl.hidden = !o.clock; cablePlate.hide = !o.cable; leftPlate.hide = true; westOn = o.west !== false; westOuter = !!o.outer; };
let chosen = null; function choose(j) { if (chosen) return; chosen = j; td.want = ''; beep(660, 0.08); go(j); }
function boardStep(first) { const left = JOURNEYS.filter((j) => !td.done[j.id]); if (!left.length) return countStep(); chosen = null; td.state = 'board';
  setEast(...EAST.usual); auto = true; westHold = false; show({ people: true }); sunAt(-6, 10); setCam(VIEW.board, first, 1.8);
  for (const j of JOURNEYS) { const can = !td.done[j.id] && (td.done.driver || j.id === 'driver'); j.mark.visible = can; j.plate.el.className = `plate who${td.done[j.id] ? ' done' : can ? ' on' : ''}`; j.plate.el.textContent = (td.done[j.id] ? '✓ ' : '') + j.label; }
  ui(first ? { step: 'Traffic Detective', say: ['I was asked to count the cars at the crossroads. My map shows 14 cars in a queue.', 'I have not counted anyone else\'s morning. Will you find out what it is like? Click the driver to follow the first journey.'] }
    : { step: 'Whose journey next?', say: [`You have followed ${5 - left.length} of the 5 journeys. Each one starts again at 8 o'clock.`, 'Click a person on a yellow place to follow them.'] }); td.want = 'person'; }
const meet = (title, lines, label) => { ui({ step: title, say: lines }); td.want = 'button'; note(`meet-${title}`); return new Promise((res) => $('tray').replaceChildren(btn(label, 'sun', () => { td.want = ''; $('tray').replaceChildren(); beep(660, 0.08); res(); }))); };
const RUN = {}, tidy = () => { kid.g.visible = grown.g.visible = nurse.g.visible = vanG.visible = vanMan.g.visible = false; countPlate.hide = true; auto = true; westHold = false; }; async function go(j) { trial(); td.state = j.id; j.shots = []; for (const q of JOURNEYS) { q.mark.visible = false; } ticks = 0; tickWords = ''; showTicks(); onTick = null; setTime(0);
  await RUN[j.id](j); chime(); td.want = 'button'; await new Promise((res) => $('tray').replaceChildren(btn('See the photographs', 'sun', res))); tidy(); photoStep(j); }

// 1. The driver. The queue only creeps when the light lets a few cars through, and the cable ticks once for each car.
RUN.driver = async (j) => { setEast(...EAST.usual); auto = false; show({ clock: true, cable: true }); heroDriver.set({ sad: true }); sunAt(-40, 0);
  setCam(() => ({ eye: [hero.x + 6.2, 1.85, 2.3], at: [hero.x - 0.6, 1.5, -1.4], fov: 32 }), true);
  await meet('The driver', ['This is the driver, on the way to work. The queue I counted is all around.'], 'Go with the driver'); let beat = 0;
  setCam(() => { const x = Math.min(hero.x, -15); return beat === 1 ? { eye: [x + 7.4, 2.7, 2.0], at: [x - 3, 1.3, -2.4], fov: 42 } : { eye: [x - 9, 4.0, 0.7], at: [x + 14, 4.7, 2.6], fov: 52 }; }); await wait(2.4);
  for (let k = 0; k < 3; k++) { beat = k; if (k) await wait(1.6); says([['The light ahead is red. Every car in front is waiting.', 'The queue has stopped again. Look at the driver\'s face, and at the cars behind.', 'Nearly there. The crossroads is just ahead.'][k], 'Click the driver\'s car to move forward when the light lets a few cars go.']); heroMark.visible = true;
    await tap(hero.x, 0, hero.z, 5.4, 2.6, 2.9); heroMark.visible = false; says(['I count one more car each time a car gets to the crossroads.']); release([2, 2, 3][k], [2, 2, 3][k]); await wait(0.8);
    if (k < 2) await until(() => !rel.length && !hero.moving); else await until(() => hero.free && hero.x > 6); await pass((k + 1) * 2, 0.6); if (k === 2) heroDriver.set({ sad: false }); j.shots.push(await snap()); }
  says(['The driver took 6 minutes to pass one set of lights.', `I counted ${ticks} ${ticks === 1 ? 'car' : 'cars'}, one for each car that drove by. That is what I was asked to count.`]); await wait(1.2); };

// 2. The walk to school. The family's child and a grown-up wait for the green figure twice, and no car of theirs ever touches the cable.
const kid = person(g, WHO.child, -5.6, 0.25, 3.7, { turn: PI - 0.15 }), grown = person(g, WHO.parent, -6.6, 0.25, 3.85, { turn: PI - 0.1 }); kid.g.visible = grown.g.visible = false;
RUN.walker = async (j) => { setEast(...EAST.usual); auto = true; autoT = 5; westHold = false; show({ clock: true }); sunAt(-6, 0); figureSet('red'); postS.on(false); postI.on(false);
  kid.g.visible = grown.g.visible = true; kid.g.position.set(-5.6, 0.25, 3.7); grown.g.position.set(-6.6, 0.25, 3.85); kid.set({ sad: false, arms: ['up', 'down'], turn: PI - 0.15 }); grown.set({ arms: ['down', 'down'], turn: PI - 0.1 });
  const A = (fov) => ({ eye: [-4.9, 3.0, -2.9], at: [-6.4, 1.35, 3.6], fov }); setCam(A(24), true);
  await meet('The walk to school', ['These two are walking to school and must cross Cross Street. My map has nothing at this place.'], 'Go with them'); setCam(A(42)); await wait(1.6);
  says(['The red man is showing.', 'Click the yellow button on the post to ask to cross.']); postS.on(true); await tap(postS.x, 0.6, postS.z - 0.3, 1.5, 2.2, 1.5); postS.on(false); figureSet('wait'); note('walker-waiting');
  says(['They have pressed the button. Now they wait for the green man while the traffic goes by.']); await pass(2, 2.2); kid.set({ sad: true, arms: ['down', 'down'] }); await pass(4, 2.2); j.shots.push(await snap());
  westHold = true; auto = false; await until(crossingClear); figureSet('green'); note('walker-green'); chime(); kid.set({ sad: false }); says(['The green man! They start to cross.']);
  const over = Promise.all([walkTo(kid, -5.5, 0.05, 1.9, 0.3), walkTo(grown, -6.6, -0.05, 1.9, 0.3)]); await wait(1.3); figureSet('red'); await over; westHold = false; kid.set({ sad: true, turn: PI - 0.75 }); grown.set({ turn: PI - 0.7 });
  setCam({ eye: [-2.0, 3.0, -3.0], at: [-6.1, 1.3, 0.1], fov: 48 }); says(['The green man went out too soon. They only reached the middle of the road.', 'Click the yellow button in the middle of the road to ask again.']); await wait(1.8); j.shots.push(await snap());
  postI.on(true); await tap(postI.x, 0.5, postI.z - 0.2, 1.5, 1.8, 1.5); postI.on(false); figureSet('wait'); says(['They wait again, with cars passing on both sides.']); release(3, 3); await pass(7, 1.9); await until(() => !rel.length && [...east.A, ...east.B].every((v) => !v.free || v.x > 2));
  figureSet('green'); chime(); await Promise.all([walkTo(kid, -5.5, -2.75, 1.5), walkTo(grown, -6.6, -2.8, 1.5)]); figureSet('red'); kid.set({ sad: false, arms: ['up', 'up'], turn: PI / 2 + 0.2 }); grown.set({ turn: PI / 2 + 0.25, arms: ['down', 'up'] }); setCam({ eye: [-1.4, 2.3, -1.9], at: [-6.0, 1.35, -2.8], fov: 44 }); await wait(2); j.shots.push(await snap());
  says(['It took 7 minutes to cross one street.', 'I count cars, so I counted nothing for the two of them.']); await wait(1.2); };

// 3. The nurse. She walks three long streets from the far homes, where there is no bus stop, to the nearest one.
const nurse = person(g, WHO.nurse, 30.6, 0.22, 39.6, { turn: PI / 2 }); nurse.g.visible = false;
RUN.nurse = async (j) => { auto = true; show({ clock: true }); nurse.g.visible = true; nurse.g.position.set(30.6, 0.22, 39.6); nurse.set({ sad: false, turn: PI / 2, step: 0.12 });
  const LEGS = [{ to: [51.7, 39.6], d: [1, 0], side: [0, -1], min: 3, say: 'There is no bus stop near the far homes, so she walks along the long road.' }, { to: [51.7, 6.2], d: [0, -1], side: [1, 0], min: 7, say: 'Round the corner, the long road goes on. There is still no bus stop.' }, { to: [10.8, 6.2], d: [-1, 0], side: [0, 1], min: 12, say: 'The third street is Cross Street. The bus stop is at its far end.' }];
  const d = [1, 0], sd = [0, -1]; let aim = LEGS[0], fov = 26, camAt = performance.now(); const cam = () => { const p = nurse.g.position; const now = performance.now(), k = 1 - Math.exp(-Math.min(1.5, (now - camAt) / 1000) * 3.4 * SPEED); camAt = now; for (let i = 0; i < 2; i++) { d[i] += (aim.d[i] - d[i]) * k; sd[i] += (aim.side[i] - sd[i]) * k; } sunAt(p.x, p.z); return { eye: [p.x + d[0] * 5.2 + sd[0] * 2.0, 2.1, p.z + d[1] * 5.2 + sd[1] * 2.0], at: [p.x + d[0] * 0.5, 1.5, p.z + d[1] * 0.5], fov }; };
  setCam(cam, true); await meet('The nurse', ['This is the nurse. She lives in the far homes and is leaving for work. My map has nothing here either.'], 'Go with the nurse'); fov = 46; await wait(1.4); j.shots.push(await snap());
  for (const [k, leg] of LEGS.entries()) { aim = leg; if (k === 1) nurse.set({ arms: ['down', 'down'] }); if (k === 2) nurse.set({ sad: true }); const p = nurse.g.position, m = mark(p.x + leg.d[0] * 2.6, p.z + leg.d[1] * 2.6, 2, 2, 0.26); says([leg.say, 'Click the yellow place to walk on.']); await tap(p.x + leg.d[0] * 2.6, 0.2, p.z + leg.d[1] * 2.6, 2.6, 2.4, 2.6); unmark(m);
    const len = Math.hypot(leg.to[0] - p.x, leg.to[1] - p.z), sec = len / 5.4; says([['She walks, and the clock runs.', 'She is still walking.', 'She can see the stop now.'][k]]); pass(leg.min, sec / (leg.min - minute)); await walkTo(nurse, leg.to[0], leg.to[1], sec, k === 2 ? 0.25 : 0.22); nurse.g.rotation.y = Math.atan2(leg.d[0], leg.d[1]); await until(() => minute >= leg.min); if (k === 1) j.shots.push(await snap()); }
  nurse.set({ sad: true, step: 0, turn: -PI / 2 + 0.5 }); setCam({ eye: [3.6, 2.3, 8.0], at: [9.6, 2.15, 5.2], fov: 44 }); await wait(2.4); j.shots.push(await snap());
  says(['She walked for 12 minutes, and the sign says the next bus comes at 8:40.', 'I do my counting at the crossroads. I never saw her.']); await wait(1.2); };

// 4. The bus. Its side lifts away and its twenty passengers are counted one by one. It is full, so four people are left at the stop, and the cable ticks once.
const countPlate = plate(s, '', [0, 0, 0], 'on big'); countPlate.hide = true;
RUN.bus = async (j) => { setEast(...EAST.bus); auto = false; show({ clock: true, cable: true, outer: true }); const b = busV.g; b.open(0); for (const q of queue4) q.set({ sad: false, turn: 0.25 });
  const far = () => { const x = Math.min(busV.x, -15); sunAt(x, 0); return { eye: [x + 1.6, 4.2, 8.3], at: [x, 2.0, -4.5], fov: 44 }; }, near = () => ({ eye: [busV.x - 0.4, 4.1, 3.4], at: [busV.x - 0.5, 3.1, -4.4], fov: 46 });
  b.glass.visible = false; setCam(() => ({ eye: [busV.x - 0.75, 2.95, 2.4], at: [busV.x - 1.07, 2.35, -4.0], fov: 30 }), true); await meet('The bus rider', ['This rider with the white hair is on a bus. The bus is stuck in the same queue as the cars.'], 'Go with the bus rider'); b.glass.visible = true; setCam(far); await wait(1.6); says(['The bus has not moved.', 'Click the bus to lift its side and see who is on it.']); b.edge.visible = true;
  await tap(busV.x, 0.9, busV.z + 1.4, 11, 3, 1.4); b.edge.visible = false; setCam(near); await tw(1.3, (k) => b.open(ease(k))); await wait(1); says(['Count the people with me.']); note('bus-counting');
  countPlate.hide = false; for (let i = 0; i < 20; i++) { const h = b.people[i]; countPlate.pos.set(busV.x - 4.75 + (i % 10) * 0.92, b.headY[i < 10 ? 0 : 1] + 0.25, busV.z + (i < 10 ? -0.72 : 0.5)); countPlate.el.textContent = String(i + 1); beep(392 + i * 22, 0.07); await tw(0.42, (k) => { h.position.y = h.userData.y + Math.sin(k * PI) * 0.3; }); }
  countPlate.pos.set(busV.x - 3.6, 4.9, busV.z); countPlate.el.textContent = '20 people on one bus'; await pass(5, 0.35); j.shots.push(await snap());
  says(['There are 20 people on this bus, and it has not moved for 5 minutes.', 'Click the bus to move it on to the stop.']); b.edge.visible = true; await tap(busV.x, 0.9, busV.z + 1.4, 11, 3, 1.4); b.edge.visible = false; countPlate.hide = true; setCam(far); release(2, 2); await wait(0.8); await until(() => !rel.length && !busV.moving);
  for (const q of queue4) q.set({ sad: true, turn: -0.5 }); leftPlate.hide = false; says(['The bus is full. The 4 people at the stop cannot get on.']); await pass(7, 0.9); j.shots.push(await snap());
  says(['The bus is full, so 4 people are left behind at the stop.', 'Click the bus to move it on to the crossroads.']); b.edge.visible = true; await tap(busV.x, 0.9, busV.z + 1.4, 11, 3, 1.4); b.edge.visible = false; leftPlate.hide = true; ticks = 0; showTicks(); cablePlate.hide = true; cablePlate.pos.x = CAB;
  let seen = false; onTick = (v) => { if (v === busV) { seen = true; cablePlate.hide = false; tickWords = 'Florence counted the whole bus as one'; showTicks(); } }; release(5, 5); pass(10, 2.2); await until(() => seen); /* repair 1 Dec 2026: from the moment of counting, the sign rides along with the bus and goes when the bus has driven on, so it never hangs over an empty road */ const gone = until(() => { cablePlate.pos.x = Math.max(CAB, busV.x); return busV.x > CAB + 9; }).then(() => { cablePlate.hide = true; cablePlate.pos.x = CAB; }); await wait(0.5); j.shots.push(await snap()); await gone; await until(() => busV.x > 20); onTick = null;
  says(['I counted the whole bus as one, just as I count a car with one person in it.', 'So my count shows the bus as one vehicle.']); await until(() => minute >= 10); await wait(0.6); };

// 5. The van driver. The one loading place is taken, so the van goes up and down Park Road, and in the end the parcels are carried.
const vanG = heroVan(g), vanDriver = person(vanG.seat, { ...WHO.van, k: 1.08 }, 0, 0, 0, { sit: true }), vanMan = person(g, WHO.van, 0, 0.1, 0, { parcel: true, arms: ['fwd', 'fwd'], sad: true }), vanMark = place(vanG, -0.3, 0, 6.2, 3.1, 0); glowMarks(vanMark); vanMark.visible = vanG.visible = vanMan.g.visible = false;
RUN.van = async (j) => { auto = true; show({ clock: true }); sunAt(-20, 18); vanG.visible = true; vanDriver.g.visible = false; const v = { x: -18, z: 19.2, r: PI }, put = () => { vanG.position.set(v.x, 0.1, v.z); vanG.rotation.y = v.r; }; put(); vanG.brake(true);
  const drive = (x, sec) => { const a = v.x; vanG.brake(false); return tw(sec, (k) => { v.x = a + (x - a) * ease(k); put(); }).then(() => vanG.brake(true)); }, turn = (z) => { const a = v.r, z0 = v.z; vanG.brake(false); return tw(1.8, (k) => { v.r = a + PI * ease(k); v.z = z0 + (z - z0) * ease(k); put(); }); };
  const clickVan = async () => { vanMark.visible = true; await tap(v.x, 0.1, v.z, 5.6, 2.9, 3); vanMark.visible = false; };
  // the camera stands in the park and looks across Park Road at the backs of the shops, so the van is seen from the side as it goes up and down
  vanMan.g.visible = true; vanMan.g.position.set(-18, 0.1, 20.5); vanMan.set({ sad: false, turn: 0.05 }); let fov = 30, low = 1, on = () => v.x; setCam(() => ({ eye: [-19.5, 3.4, 25.6], at: [-19.5 + (on() + 19.5) * 0.4, 1.7, 17.6 + low * 1.6], fov }), true);
  await meet('The van driver', ['This is the van driver, with parcels for the shops. The loading place is here on Park Road, behind them.'], 'Go with the van driver');
  vanMan.g.visible = false; vanDriver.g.visible = true; vanDriver.set({ sad: true }); fov = 50; low = 0; setTime(1, true); await wait(1.8); j.shots.push(await snap());
  says(['The only loading place is full of parked cars.', 'Click the van to drive on and look for somewhere to stop.']); await clickVan();
  says(['There is nowhere to stop, so the van turns round at the end of the road and comes back.']); note('van-turning'); pass(6, 2.7); await drive(-33, 2.6); await turn(18.2); await drive(-7, 4.2); await turn(19.2); await drive(-18, 2.2); await until(() => minute >= 6); fov = 46; await wait(1.4); j.shots.push(await snap());
  says(['The loading place is still full, and it is six minutes past eight.', 'Click the van to try once more.']); await clickVan(); fov = 50; says(['Up the road and back again.']); pass(9, 2.6); await drive(-33, 2.6); await turn(18.2); await drive(-16.4, 3.0); await tw(0.8, (k) => { v.z = 18.2 + 0.4 * ease(k); put(); });
  vanDriver.g.visible = false; vanMan.g.visible = true; vanMan.g.position.set(-20.4, 0.1, 20.4); vanMan.set({ sad: true, turn: PI / 2 }); on = () => -21.5; fov = 44; low = 0.6; await walkTo(vanMan, -18.2, 20.5, 1.6); vanMan.g.rotation.y = 0.05; await until(() => minute >= 9); await wait(1); j.shots.push(await snap());
  says(['The van driver gave up after 9 minutes and is carrying the parcels in from the road.', 'The van never reached the crossroads, so my count has nothing here.']); await wait(1.2); };

// ---- the photographs and the pin ---------------------------------------------------------------------------------------------------------------
function photoStep(j) { td.state = 'photos'; show({}); sunAt(-6, 10); setCam(VIEW.pins, true); let k = -1; const name = PINS.find((q) => q[0] === j.pin)[1];
  const put = btn('Put my pin here', 'sun', () => { const ph = j.photos[k]; td.pins[j.id] = { photo: k, kind: j.pin }; j.pinned = ph; td.done[j.id] = true; $('over').innerHTML = ''; $('over').classList.remove('photos'); addPin(j.pin, ...ph[2]); if (Object.keys(td.pins).length === 2) { const q = onBoard(...ph[2]); found(DISCOVERIES, 'detective.journeys', { at: onPage(q[0], q[1], q[2]) }); } beep(520, 0.1); setTimeout(() => beep(780, 0.12), 120);
    ui({ step: 'Your pin is in', say: [`Your pin marks the place of the photograph "${ph[0]}".`, 'At the end I will count what is at each place you pinned.'], over: null }); td.want = ''; wait(2.4).then(() => boardStep(false)); }); put.disabled = true;
  const tag = document.createElement('div'); tag.className = 'pintag'; tag.dataset.alive = 'panel'; const words = document.createElement('span'); words.innerHTML = `The pin for this journey<b>${esc(name)}</b>`; tag.append(pinCanvas(j.pin, 128), words);
  const unit = NOTE[j.id] || 'Minutes lost here';
  ui({ step: j.ask, say: ['Here are three photographs of the journey. Click the one that shows where it went wrong.', 'Your pin will mark that place, and at the end I will count what is there.'], tray: [tag, put],
    over: j.photos.map(([cap, min], i) => `<div class="card photo" data-photo="${i}"><img alt="" src="${j.shots[i] || ''}"><b>${esc(cap)}</b><span>${meter(min, `${min} minutes`, 12)} ${min ? `${esc(unit)}: ${min}` : 'No minutes lost here'}</span></div>`).join('') });
  for (const c of $('over').querySelectorAll('.photo')) c.onclick = () => { k = +c.dataset.photo; beep(560, 0.06); for (const q of $('over').querySelectorAll('.photo')) q.classList.toggle('mine', q === c); put.disabled = false; }; $('over').classList.add('photos'); td.want = 'photo'; }

// ---- the last step: the child changes what Florence counts ----------------------------------------------------------------------------------
const SENTENCE = ['Florence, please count the', ['cars', 'vehicles', 'people'], 'at each place', '.'], UNIT = [['car', 'cars'], ['vehicle', 'vehicles'], ['person', 'people']], STAGES = [[14], [14, 15, 16], [0, 17, 37, 41, 43, 44, 45]], COUNTED = [
  'You asked me to count the cars. I counted 14, all at the crossroads. The other places have no cars waiting.',
  'You asked me to count the vehicles. 14 cars, 1 bus and 1 van make 16. The bus is one vehicle, the same as one car.',
  'You asked me to count the people. I counted 45. The bus alone carries 20, and the crossing, the stop and the far homes have people too.'];
const many = (n, w) => `${n} ${UNIT[w][n === 1 ? 0 : 1]}`, totalPlate = plate(s, '', [BX + 0.1, BY + BH - 1.9, BZ - 1.16], 'on big');   // repair 2 Dec 2026: the total stands right of the crossroads, clear of Offices and of every other place name totalPlate.hide = true;
// a strip under the plan says what Florence counts at each of the child's five pins. It stands clear of the plan, so it covers nothing
const stripDraw = (w) => (k, W, H) => { rr(k, 0, 0, W, H, 18, '#ffffff', INK, 8); text(k, `${['Cars', 'Vehicles', 'People'][w]} at your pins:`, 26, H * 0.66, H * 0.36); let x = 470; for (const j of JOURNEYS) if (j.pinned) { k.drawImage(pinCanvas(j.pin, 96), x, (H - 96) / 2, 96, 96); text(k, String(j.pinned[3][w]), x + 108, H * 0.7, H * 0.5); x += 226; } };
const strip = sign(g, BX + 0.02, BY - 0.42, BZ, BW, 0.56, () => {}, { ry: PI / 2, px: PW / BW, tint: '#e9e5da' }); strip.visible = false;
// The Mission Debrief (7 Dec 2026, docs/redesign/DEBRIEF-AND-QUIZ.md, game 2) needs to know what the child asked Florence to count: each word chosen is added, in order,
// to the record of the game as detective.asked. This is the only thing this part writes, and the part plays the same without it
const askedFor = (word) => { try { const KEY = 'citystreets.v1', r = JSON.parse(localStorage.getItem(KEY) || '{}'), rec = r && typeof r === 'object' && !Array.isArray(r) ? r : {}; const asked = rec.detective && Array.isArray(rec.detective.asked) && td.askedOnce ? rec.detective.asked : [];
  td.askedOnce = true; rec.detective = { asked: [...asked, word] }; localStorage.setItem(KEY, JSON.stringify(rec)); } catch (e) { /* the part plays without the record */ } };
const pinMeshes = []; function countStep() { td.state = 'count'; for (const m of pinMeshes) tw(0.6, (k) => m.scale.setScalar(1 - 0.42 * ease(k))); show({}); sunAt(-6, 10); setCam(VIEW.count, false, 1.6); const words = [undefined], tried = {}; let busy = false;
  strip.visible = false;
  const tally = document.createElement('div'); tally.className = 'tally'; tally.dataset.alive = 'panel';
  const pick = async (gap, w) => { if (busy) return; busy = true; td.want = ''; words[0] = w; mode = SENTENCE[1][w]; askedFor(mode); strip.visible = false; draw();
    for (const [n, total] of STAGES[w].entries()) { planSign.paint(drawPlan(mode, n)); totalPlate.hide = false; totalPlate.el.textContent = many(total, w); beep(440 + n * 70, 0.09); if (n === (w === 2 ? 3 : 1) && w) { note(`fill-${w}`); await until(() => !td.hold); } await wait(n === STAGES[w].length - 1 ? 0.5 : 1.1); }
    tried[w] = true; strip.paint(stripDraw(w)); strip.visible = true; if (w === 2) chime(); busy = false; draw();
    if (Object.keys(tried).length === 2) found(DISCOVERIES, 'detective.words', { at: onPage(BX, BY + BH / 2, BZ) });
    if (w === 2 && JOURNEYS.filter((j) => j.pinned && j.pinned[1] > 0).length >= 4) found(DISCOVERIES, 'detective.people', { at: onPage(BX, BY - 0.42, BZ) }); };
  const draw = () => { const [sen, row] = sentenceRow(SENTENCE, words, 0, () => {}, pick), w = words[0]; sen.style.flexBasis = 'auto'; tally.innerHTML = [0, 1, 2].map((q) => `<span class="${tried[q] ? 'on' : ''}"><b>${tried[q] ? STAGES[q][STAGES[q].length - 1] : '?'}</b> ${UNIT[q][1]}</span>`).join('');
    ui({ step: 'What should Florence count?', say: w === undefined ? ['All five pins are in. My map still shows what I was first asked to count, which is cars. Choose a word to change what I count. You may try each one.'] : busy ? [`I am counting the ${UNIT[w][1]} at each place.`] : [`${COUNTED[w]} The sign under the map shows what I count at your pins.`],
      tray: [sen, row, ...(Object.keys(tried).length && !busy ? [btn('Go on', 'sun', endStep)] : [])], wide: true }); $('say').after(tally); td.want = busy ? '' : 'word'; };
  draw(); }
const NEXT = window.parent !== window ? QS.get('next') : null, tell = (what) => { if (!NEXT) return; try { window.parent.postMessage({ cityStreets: what, part: 'traffic-detective' }, '*'); } catch (e) { /* the page of the whole game is not there */ } };
function endStep() { td.state = 'end'; totalPlate.hide = true; for (const q of document.querySelectorAll('.tally')) q.remove(); strip.visible = false; td.want = 'button'; jingle(); bright(); setCam(VIEW.board, false, 1.2); show({ people: true }); for (const j of JOURNEYS) { j.mark.visible = false; j.plate.hide = true; j.fig.forEach((f) => f.set({ arms: ['up', 'down'] })); } tell('end');
  ui({ step: 'The end of Traffic Detective', say: [`Florence counted the ${mode}, because that is what you asked her to count.`, 'Next, you will plan a bus route for the people you followed.'], tray: [btn('Play again', NEXT ? '' : 'sun', () => location.reload()), ...(NEXT ? [btn(NEXT, 'sun', () => tell('next'))] : [])] }); }

// ---- every picture ------------------------------------------------------------------------------------------------------------------------------
let lastT = 0; s.tick = (t, dt0) => { const real = Math.min(1.5, lastT ? t - lastT : dt0) * SPEED; lastT = t; for (let left = real; left > 1e-6; left -= 0.1) { const dt = Math.min(0.1, left); tickEast(dt); tickWest(dt); }   // the traffic keeps real time even when the machine draws slowly
  if (camT) { const q = pose(), k = 1 - Math.exp(-Math.min(0.5, real / SPEED) * camRate * Math.min(SPEED, 3)); for (let i = 0; i < 3; i++) { s.eye[i] += (q.eye[i] - s.eye[i]) * k; s.at[i] += (q.at[i] - s.at[i]) * k; } s.fov += (q.fov - s.fov) * k; }
  const pulse = 1 + Math.sin(t * 4.2) * 0.05; vanMark.scale.set(pulse, 1, pulse); for (const m of marks) m.scale.set(pulse, 1, pulse); for (const j of JOURNEYS) if (j.mark.visible) j.mark.scale.set(pulse, 1, pulse); heroMark.scale.set(pulse, 1, pulse); postS.ring.scale.set(pulse, 1, pulse); postI.ring.scale.set(pulse, 1, pulse);
  if (waits.length) waits = waits.filter((w) => { if (!w.fn()) return true; w.res(); return false; }); };
setScene(s); start(); glass(DISCOVERIES, { slip: 'top' });
// ?go=<a journey> starts at that journey, and ?go=count starts at the last step with five pins in. Both are for checking only.
const GO = QS.get('go'); if (GO === 'count') { for (const j of JOURNEYS) { td.done[j.id] = true; j.pinned = j.photos[1]; addPin(j.pin, ...j.pinned[2]); } boardStep(false); } else if (RUN[GO]) { td.done.driver = true; boardStep(true); choose(JOURNEYS.find((j) => j.id === GO)); } else boardStep(true);
