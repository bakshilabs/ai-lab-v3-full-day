// Step 6 of Sky Routes, the closing: Your Rule Book. Built from BRIEF.md on the shared town (../../district/) and the level kit.
// Every word a child reads is a placeholder, word for word from BRIEF.md (book.js holds the sentences that are made from the record).
// The level reads the whole record and writes only whoDecides and done.
import { $, esc, setPlace, btn, ui, says } from '../../../level-kit/shell.js';
import { THREE, newScene, setScene, start, tw, ease, glide, fit, cam, view, QS, SPEED } from '../../../level-kit/stage.js';
import { B, group, FAMILY } from '../../../level-kit/blocks.js';
import { beep, chime, jingle } from '../../../level-kit/sound.js';
import { buildDistrict, districtLook, applyLook } from '../../district/district.js';
import { drone, emergencyDrone, taxi, noFly, child, fleetColour } from '../../district/craft.js';
import { POINTS, SITES, PLACES, groundAt } from '../../district/layout.js';
import { findWay, cellMiddle } from '../../district/routes.js';
import * as BK from './book.js';

setPlace({ number: 3, town: 'Sky Routes', level: 'Your Rule Book' });
const rec = BK.readRecord(QS.get('record')), E = BK.effective(rec), COL = fleetColour(E.colour);
const framed = window.parent !== window, NEXT = QS.get('next');
const counts = { moveOn: 0, decisions: 0, longestWait: 0, firstAction: 0 };
const sky = window.sky = { step: '', counts, effective: E, record: () => { try { return JSON.parse(localStorage.getItem(BK.KEY) || 'null'); } catch (e) { return null; } } };
const ov = document.createElement('div'); ov.id = 'ov'; view.append(ov);

// ---- the scene: the town at 8 o'clock at night, seen from high up ---------------------------------------------------------------------------
const lookHigh = districtLook({ time: 20, view: 'high' }), lookStreet = districtLook({ time: 20, view: 'street' });
const s = newScene(104, lookHigh); applyLook(s, lookHigh, { centre: [-3, -3] });
const town = buildDistrict(s.g, { hour: 20, minute: 0, night: 1, people: true, pads: E.pads, colour: E.colour });
Object.assign(s, { eye: [-3, 95, 147], at: [-3, 6, -3], fov: 40, still: true, minAspect: 1.7 });

// The town's block clouds drift at heights 70 to 90 in lanes that the circling camera of this level passes through, so here they are left out (QUESTIONS.md, 7)
for (const c of town.clouds.list) c.p.visible = false;
// the faint red glass of the child's zones
for (const cell of E.rules.painted) noFly(s.g, cell, { faint: true });

// ---- the thirty craft, flying their ways at the heights of the child's rules (Thirty in the Sky) ----------------------------------------------
// With two heights a flight that leaves the launch point flies at 18 and one that goes to it at 26; taxis 27 and 28 never touch the launch point,
// so they fly out at 18 and back at 26 (QUESTIONS.md, 6). With one height everything flies at 22. Each rises and comes down in 1 second and stops 3 seconds at each end.
const HT = E.rules.heights === 2 ? [18, 26] : [22, 22], L = POINTS.launch, ST = POINTS.stops;
const ground = (x, z) => [x, groundAt(x, z), z];
function legs(a, b, h, sp) {
  const A = [a[0], h, a[2]], Bp = [b[0], h, b[2]], w = findWay(A, Bp, E.rules.painted), pts = w ? w.points : [A, Bp], out = [{ p: a, q: A, d: 1 }];
  for (let k = 1; k < pts.length; k++) out.push({ p: pts[k - 1], q: pts[k], d: Math.max(0.05, Math.hypot(pts[k][0] - pts[k - 1][0], pts[k][2] - pts[k - 1][2]) / sp) });
  out.push({ p: Bp, q: b, d: 1 }, { p: b, q: b, d: 3 }); return out;
}
const jobs = [];
E.pads.forEach((n, k) => { for (let m = 0; m < 4; m++) jobs.push(['d', L, SITES[n - 1].at]); });
for (let m = 0; m < 4; m++) jobs.push(['d', L, POINTS.hospitalPad]);
for (const [x, z] of [[-12, -48], [6, -36], [60, -18], [66, -3]]) jobs.push(['d', L, ground(x, z)]);
for (const st of [ST.west, ST.west, ST.lakeside, ST.lakeside, ST.oldTown, ST.oldTown]) jobs.push(['t', L, st]);
jobs.push(['t', ST.west, ST.oldTown], ['t', ST.lakeside, ST.oldTown]);
const CRAFT = jobs.map(([kind, a, b], k) => {
  const sp = kind === 'd' ? 4.5 : 3.5, segs = [...legs(a, b, HT[0], sp), ...legs(b, a, HT[1], sp)], total = segs.reduce((v, q) => v + q.d, 0);
  const c = kind === 'd' ? drone(s.g, { colour: E.colour, size: 2.5 }) : taxi(s.g, { colour: E.colour, size: 2.5 });
  return { c, b, sp, segs, total, off: ((k + 1) * 0.618034 % 1) * total + 0.4 * (k + 1), heading: 0 };
});
const posAt = (cr, t) => { let u = ((t + cr.off) % cr.total + cr.total) % cr.total; for (const q of cr.segs) { if (u <= q.d) { const k = u / q.d; return [q.p[0] + (q.q[0] - q.p[0]) * k, q.p[1] + (q.q[1] - q.p[1]) * k, q.p[2] + (q.q[2] - q.p[2]) * k]; } u -= q.d; } return cr.segs[0].p; };
// emergency drones 29 and 30 stand on the hospital roof, beside the pad
const EMG = [emergencyDrone(s.g, { size: 2.5 }).set(-61, 15, -4.5, 0), emergencyDrone(s.g, { size: 2.5 }).set(-53, 15, -4.5, 0)];
// trails 8 units long in the fleet's colour: eight glowing beads behind each moving craft, one unit apart
const BEADS = 8, trailMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(COL).multiplyScalar(1.7) });
const trail = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), trailMat, CRAFT.length * BEADS); trail.frustumCulled = false; s.g.add(trail);
const dummy = new THREE.Object3D(), TILT = 12 * Math.PI / 180; let beadK = 1.05;
function flyAll(T) {
  CRAFT.forEach((cr, ci) => {
    if (cr.gone) return;
    const p = posAt(cr, T), p0 = posAt(cr, T - 0.5), p1 = posAt(cr, T + 0.5), dx = p1[0] - p0[0], dz = p1[2] - p0[2], moving = Math.hypot(dx, dz) > 0.3;
    if (moving) cr.heading = Math.atan2(dx, dz); cr.c.set(p[0], p[1], p[2], cr.heading); cr.c.setTilt(moving ? TILT : 0, 0);
    let prev = p;
    for (let i = 1; i <= BEADS; i++) { const q = posAt(cr, T - i / cr.sp), step = Math.hypot(q[0] - prev[0], q[1] - prev[1], q[2] - prev[2]), k = step > 0.3 ? beadK * (1 - (i - 1) / BEADS) : 0;
      dummy.position.set(q[0], q[1] + 0.9, q[2]); dummy.scale.setScalar(Math.max(0.0001, k)); dummy.updateMatrix(); trail.setMatrixAt(ci * BEADS + i - 1, dummy.matrix); prev = q; }
  });
  trail.instanceMatrix.needsUpdate = true;
}

// ---- the line of the child's first flight -----------------------------------------------------------------------------------------------------
const path = E.licence.path.filter((p, k, a) => k === 0 || Math.hypot(p[0] - a[k - 1][0], p[1] - a[k - 1][1], p[2] - a[k - 1][2]) > 0.01);
let lineMid = null, lineCurve = null, lineTube = null;
if (path.length >= 2) {
  const curve = lineCurve = new THREE.CatmullRomCurve3(path.map((p) => new THREE.Vector3(...p)));
  const tube = lineTube = new THREE.Mesh(new THREE.TubeGeometry(curve, Math.max(60, path.length * 4), 0.45, 8, false), new THREE.MeshBasicMaterial({ color: new THREE.Color(COL).multiplyScalar(1.9) })); s.g.add(tube);
  const m = curve.getPointAt(0.5); lineMid = [m.x, m.y, m.z];
}

// ---- the yellow rings and their signs ---------------------------------------------------------------------------------------------------------
// A ring is drawn on the page over the thing it marks, so that it stays round and clear at any size; one sign is open at a time (QUESTIONS.md, 5)
// The pad, the square of a zone and the place on the line that carry a ring are the ones farthest from the other rings, so that rings stand apart
// as the camera turns (QUESTIONS.md, 5): first the pad, then the square, then the place on the line, each as far as it can be from those already placed.
const dep = PLACES.depot, tow = PLACES.skyTower, fixed = [[POINTS.hospitalPad[0], 15.6, POINTS.hospitalPad[2]], [dep.x, 6, dep.z], [tow.x, tow.y + 1, tow.z]];
const apart = (cands, taken) => cands.reduce((best, c) => { const d = Math.min(...taken.map((q) => Math.hypot(c.at[0] - q[0], c.at[1] - q[1], c.at[2] - q[2]))); return d > best.d ? { d, c } : best; }, { d: -1, c: cands[0] }).c;
const lineCands = lineMid ? Array.from({ length: 13 }, (_, k) => { const m = lineCurve.getPointAt(0.2 + k * 0.05); return { at: [m.x, m.y, m.z] }; }) : [];
const padPick = apart(E.pads.map((n) => ({ n, at: [SITES[n - 1].at[0], SITES[n - 1].at[1] + 1.2, SITES[n - 1].at[2]] })), [...fixed, ...(lineMid ? [lineMid] : [])]);
const zonePick = E.rules.painted.length ? apart(E.rules.painted.map((c) => ({ at: [cellMiddle(...c)[0], 30, cellMiddle(...c)[1]] })), [...fixed, padPick.at]) : null;
const linePick = lineMid ? apart(lineCands, [...fixed, padPick.at, ...(zonePick ? [zonePick.at] : [])]) : null;
const RINGS = [
  { k: 'pad', at: padPick.at, text: BK.signs.pad(padPick.n) },
  zonePick && { k: 'zone', at: zonePick.at, text: BK.signs.zone(E.rules.painted.length) },
  linePick && { k: 'flight', at: linePick.at, text: BK.signs.flight(E.licence.closeCalls) },
  { k: 'depot', at: fixed[1], text: BK.signs.depot(E.colour) },
  { k: 'hospital', at: fixed[0], text: BK.signs.hospital(E.path) },
  { k: 'tower', at: fixed[2], text: BK.signs.tower() },
].filter(Boolean);
let flightPlate = null;
if (lineMid) { flightPlate = document.createElement('i'); flightPlate.className = 'plate'; flightPlate.textContent = 'Your first flight'; ov.append(flightPlate); }
const signEl = document.createElement('div'); signEl.className = 'nsign'; signEl.hidden = true; ov.append(signEl);
let openRing = null;
for (const r of RINGS) { r.el = document.createElement('button'); r.el.className = 'ring'; r.el.dataset.k = r.k; r.el.setAttribute('aria-label', r.text); ov.append(r.el);
  r.el.onclick = () => { beep(660); r.el.classList.add('seen'); openRing = r; signEl.textContent = r.text; signEl.hidden = false; signEl.style.animation = 'none'; void signEl.offsetWidth; signEl.style.animation = ''; }; }
const v3 = new THREE.Vector3();
const toPage = (p) => { v3.set(p[0], p[1], p[2]).project(cam); const w = view.clientWidth, h = view.clientHeight; return { x: (v3.x + 1) / 2 * w, y: (1 - v3.y) / 2 * h, ok: v3.z < 1 && Math.abs(v3.x) < 1.05 && Math.abs(v3.y) < 1.05 }; };
let ringsOn = true;
function placeMarks() {
  for (const r of RINGS) { const q = toPage(r.at); r.el.style.left = `${q.x}px`; r.el.style.top = `${q.y}px`; r.el.hidden = !ringsOn || !q.ok; }
  if (flightPlate) { const q = toPage([lineMid[0], lineMid[1] + 1, lineMid[2]]); flightPlate.style.left = `${q.x}px`; flightPlate.style.top = `${Math.max(116, q.y - 30)}px`; flightPlate.hidden = !ringsOn || !q.ok; }
  if (openRing && !signEl.hidden) { const q = toPage(openRing.at), w = view.clientWidth, sw = signEl.offsetWidth, sh = signEl.offsetHeight, x = Math.max(sw / 2 + 10, Math.min(w - sw / 2 - 10, q.x));
    const above = q.y - 34, y = above - sh < 70 ? q.y + 40 + sh : above; signEl.style.left = `${x}px`; signEl.style.top = `${y}px`; signEl.hidden = !ringsOn; }
}

// ---- far off to the south-west: a few small lit barns and a windmill on the dark land (seen in the last screen) -----------------------------------
const farm = group(s.g, 0, 0, 0), WARM = new THREE.MeshBasicMaterial({ color: new THREE.Color('#ffc86a').multiplyScalar(2.4) });
const b = (p, x, z, w, d, y, h, hex, o = {}) => B(p, x, z, w, d, y, h, hex, { raw: true, ...o });
function barn(x, z, turn, k = 1) { const g = group(farm, x, 0, z); g.rotation.y = turn; g.scale.setScalar(k);
  b(g, 0, 0, 9, 13, 0, 5, '#8a3b34'); b(g, 0, 0, 9.6, 13.6, 5, 1.3, '#4a3c46'); b(g, 0, 0, 6.4, 13.6, 6.3, 1.3, '#4a3c46'); b(g, 0, 0, 3, 13.6, 7.6, 1.1, '#4a3c46');
  b(g, 0, 6.55, 3.2, 0.2, 0, 3.6, '#ffc86a', { mat: WARM, shadow: false }); for (const s2 of [-3, 0.5, 4]) b(g, 4.55, s2, 0.2, 1.4, 2.4, 1.3, '#ffc86a', { mat: WARM, shadow: false }); }
barn(-150, 72, 0.6); barn(-178, 60, -0.3, 0.9); barn(-165, 100, 1.2, 1.1);
{ const h = group(farm, -138, 0, 92); b(h, 0, 0, 7, 6, 0, 4, '#c9b89a'); b(h, 0, 0, 7.6, 6.6, 4, 1.4, '#5b3a3a'); b(h, 0, 0, 4.6, 6.6, 5.4, 1.2, '#5b3a3a'); for (const s2 of [-2, 2]) b(h, s2, 3.05, 1.2, 0.2, 1.6, 1.2, '#ffc86a', { mat: WARM, shadow: false }); }
const sails = (() => { const g = group(farm, -190, 0, 84); b(g, 0, 0, 4, 4, 0, 10, '#d9cdb8'); b(g, 0, 0, 3, 3, 10, 4, '#d9cdb8'); b(g, 0, 0, 3.6, 3.6, 14, 1.4, '#5b3a3a');
  b(g, 0, 2.05, 1.2, 0.2, 3, 1.4, '#ffc86a', { mat: WARM, shadow: false }); b(g, 0, 1.55, 1, 0.2, 10.6, 1.2, '#ffc86a', { mat: WARM, shadow: false });
  const hub = group(g, 0, 12.4, 2.2); hub.rotation.y = 0; for (let k = 0; k < 4; k++) { const arm = group(hub, 0, 0, 0); arm.rotation.z = k * Math.PI / 2; b(arm, 0, 0, 1.2, 0.3, 0.4, 8, '#efe6d2'); } return hub; })();

// ---- the clock of the scene and the camera ------------------------------------------------------------------------------------------------------
let T = 0, camT = 0, circling = true, dronePlay = null;
const R = 150, CX = -3, CZ = -3;
function circle() { const a = camT / 120 * Math.PI * 2; s.eye = [CX + R * Math.sin(a), 95, CZ + R * Math.cos(a)]; s.at = [-3, 6, -3]; s.fov = 40; }
let frames = 0;
s.tick = (t, dt) => {
  T += dt * SPEED; if (circling) { camT += dt * SPEED; circle(); }
  town.tick(t); flyAll(T); for (const cr of CRAFT) if (!cr.gone) cr.c.tick(t); for (const e of EMG) e.tick(t); sails.rotation.z = t * 0.6;
  if (dronePlay) dronePlay(t);
  fit(); placeMarks(); if (++frames === 6) window.ready = true;
};
circle(); setScene(s); start();

// ---- the drawings: a drone, a person and the four small pictures of the counts --------------------------------------------------------------------
const INK = '#1f2a44';
const droneSvg = (c) => `<svg viewBox="0 0 54 40" aria-hidden="true"><g stroke="${INK}" stroke-width="3"><line x1="12" y1="10" x2="42" y2="30"/><line x1="42" y1="10" x2="12" y2="30"/></g><g fill="#fff" stroke="${INK}" stroke-width="2.5">${[[10, 9], [44, 9], [10, 31], [44, 31]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="9" ry="3.5"/>`).join('')}</g><rect x="17" y="14" width="20" height="12" rx="3" fill="${c}" stroke="${INK}" stroke-width="3"/></svg>`;
const personSvg = `<svg viewBox="0 0 44 44" aria-hidden="true"><circle cx="22" cy="12" r="8" fill="#f2c9a0" stroke="${INK}" stroke-width="3"/><path d="M8 42c0-11 6-17 14-17s14 6 14 17z" fill="#3f78b5" stroke="${INK}" stroke-width="3"/></svg>`;
const ICONS = {
  close: `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10.5" fill="#ff8a2a" stroke="${INK}" stroke-width="2"/><rect x="10.4" y="5" width="3.2" height="9" rx="1.2" fill="${INK}"/><circle cx="12" cy="17.6" r="1.8" fill="${INK}"/></svg>`,
  finished: `<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="7" width="18" height="14" rx="1.5" fill="#d9a066" stroke="${INK}" stroke-width="2"/><path d="M3 11h18M12 7v4" stroke="${INK}" stroke-width="2"/><path d="M6 7l3-4h6l3 4" fill="#e8b97e" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/></svg>`,
  late: `<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="5" width="20" height="14" rx="3" fill="${INK}"/><g fill="#ffdf3d"><rect x="5" y="8.5" width="2.4" height="7" rx="1"/><rect x="9" y="8.5" width="2.4" height="7" rx="1"/><circle cx="13" cy="10" r="1"/><circle cx="13" cy="14" r="1"/><rect x="15" y="8.5" width="2.4" height="7" rx="1"/><rect x="18.6" y="8.5" width="1.4" height="7" rx=".7"/></g></svg>`,
  noisy: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 20c2 1.5 5 1 5.6-2 .4-2 2.4-2.6 3.4-4.6C19 9.8 17 4 11.8 4 8 4 5.6 6.8 5.6 10.2" fill="#f2c9a0" stroke="${INK}" stroke-width="2" stroke-linecap="round"/><path d="M9 10.5c0-1.8 1.2-3 2.8-3s2.8 1.2 2.6 3c-.2 1.4-1.6 1.8-1.8 3.2" fill="none" stroke="${INK}" stroke-width="2" stroke-linecap="round"/><path d="M2.5 13.5l2-1M2.5 17l2.4-.2" stroke="#e5484d" stroke-width="2" stroke-linecap="round"/></svg>`,
};
const dayBoard = (title, d) => { const lines = BK.dayLines(d), keys = ['close', 'finished', 'late', 'noisy']; return `<div class="day"><b>${esc(title)}</b><ul>${lines.map((l, i) => `<li>${ICONS[keys[i]]}<span>${esc(l)}</span></li>`).join('')}</ul></div>`; };

// ---- the steps ------------------------------------------------------------------------------------------------------------------------------
const moveOn = (fn) => () => { counts.moveOn++; beep(520); fn(); };
function stepNight() {
  sky.step = 'night'; ringsOn = true; circling = true;
  ui({ step: 'Sky Routes at night', say: ['It is 8 o\'clock at night, and your sky is still at work. Every light up there is following your rules.', 'Click the yellow rings to see what you made. Then open your rule book.'], tray: [btn('Open my rule book', 'sun', moveOn(stepBook))] });
}

let bookEl = null;
function stepBook() {
  sky.step = 'book'; ringsOn = false; signEl.hidden = true; openRing = null; circling = true;
  bookEl = document.createElement('div'); bookEl.className = 'book'; bookEl.style.setProperty('--fleet', COL);
  bookEl.innerHTML = `<div class="bhead"><span class="badge">${droneSvg(COL)}</span><h2>The Sky Rules of Sky Routes<small>Written by the town's sky planner.</small></h2></div>
    <ol>${BK.bookLines(E).map((l) => `<li>${esc(l)}</li>`).join('')}</ol>
    <div class="days">${dayBoard('Your first day', E.fleet.first)}${dayBoard('Your last day', E.fleet.last)}</div>`;
  ov.append(bookEl);
  document.querySelector('.band').classList.add('bookband'); ui({ step: 'Your rule book', say: [], tray: [btn('Next', 'sun', moveOn(stepWho))] });
  $('say').innerHTML = `<p>${esc('These are the rules you gave the autopilot. It flew every drone. You decided how.')}</p><div class="q"><small>To talk about together</small><strong>${esc('Which rules did you give the autopilot, and what happened when a rule was missing?')}</strong></div>`;
  fitBook(); requestAnimationFrame(fitBook);
}
// The page sits under the pills at the top and is never taller than the picture: its words grow smaller, down to 14 pixels at the least, until it fits
function fitBook() { if (!bookEl || !bookEl.isConnected) return; const vh = view.clientHeight, top = Math.round($('step').getBoundingClientRect().bottom - view.getBoundingClientRect().top) + 8;
  bookEl.classList.remove('tight'); let k = 1; bookEl.style.setProperty('--k', k); bookEl.style.top = `${top}px`;
  while (bookEl.offsetHeight > vh - top - 10 && k > 0.83) { k = Math.max(0.83, k - 0.03); bookEl.style.setProperty('--k', k); }
  if (bookEl.offsetHeight > vh - top - 10) bookEl.classList.add('tight');
  bookEl.style.top = `${bookEl.offsetHeight > vh - top - 10 ? Math.max(8, (vh - bookEl.offsetHeight) / 2) : top}px`; }
new ResizeObserver(() => fitBook()).observe(view);

// ---- who decides -----------------------------------------------------------------------------------------------------------------------------
const first = [null, null, null, null, null];
function stepWho() {
  sky.step = 'who'; document.querySelector('.band').classList.remove('bookband'); if (bookEl) { bookEl.remove(); bookEl = null; } ringsOn = false; circling = false;
  ui({ step: 'Who decides?', say: 'Some things in the sky were decided by people, and some by the autopilot. Put each card where you think it belongs.', tray: [] });
  const wrap = document.createElement('div'); wrap.className = 'who';
  wrap.innerHTML = `<div class="cards"></div><div class="boxes"><div class="dbox" data-box="people"><h3>${personSvg}People decide</h3><div class="slot"></div></div><div class="dbox" data-box="autopilot"><h3>${droneSvg(COL)}The autopilot decides</h3><div class="slot"></div></div></div>`;
  ov.append(wrap);
  const row = wrap.querySelector('.cards'), boxes = [...wrap.querySelectorAll('.dbox')], slot = (name) => wrap.querySelector(`.dbox[data-box="${name}"] .slot`);
  let sel = null, placedN = 0, settled = 0;
  const hotBoxes = (on) => boxes.forEach((x) => x.classList.toggle('hot', on));
  const cards = BK.CARDS.map((c, i) => { const el = document.createElement('div'); el.className = 'wcard'; el.dataset.card = i + 1; el.textContent = c.text; row.append(el); return el; });
  function place(i, box) {
    const el = cards[i], c = BK.CARDS[i]; if (first[i]) return; first[i] = box; counts.decisions++; placedN++; beep(560 + placedN * 70);
    const gap = document.createElement('div'); gap.className = 'wcard gone'; gap.textContent = c.text; el.replaceWith(gap);
    el.classList.remove('sel'); el.classList.add('placed'); el.style.cursor = 'default'; slot(box).append(el); sel = null; hotBoxes(false);
    says(c.say);
    const done = () => { settled++; if (settled === 5) finish(); };
    if (box !== c.box) {   // it slides gently across to the box that Florence's sentence names
      setTimeout(() => { const a = el.getBoundingClientRect(); slot(c.box).append(el); const z = el.getBoundingClientRect(); el.style.transition = 'none'; el.style.transform = `translate(${a.left - z.left}px, ${a.top - z.top}px)`;
        void el.offsetWidth; el.style.transition = `transform ${0.9 / SPEED}s cubic-bezier(.45,.05,.3,1)`; el.style.transform = 'none'; setTimeout(done, 950 / SPEED); }, 900 / SPEED);
    } else done();
  }
  function finish() { BK.write({ whoDecides: [...first] }); chime(); says('People decide what matters and set the rules. The autopilot makes thousands of small choices inside them.');
    ui({ step: 'Who decides?', say: 'People decide what matters and set the rules. The autopilot makes thousands of small choices inside them.', tray: [btn('Next', 'sun', moveOn(() => { wrap.remove(); stepJobs(); }))], over: null }); }
  // drag a card, or click a card and then a box
  cards.forEach((el, i) => {
    el.addEventListener('pointerdown', (ev) => {
      if (first[i]) return; ev.preventDefault(); const r = el.getBoundingClientRect(), dx = ev.clientX - r.left, dy = ev.clientY - r.top, x0 = ev.clientX, y0 = ev.clientY; let ghost = null;
      const move = (m) => { if (!ghost && Math.hypot(m.clientX - x0, m.clientY - y0) > 6) { ghost = el.cloneNode(true); ghost.classList.add('drag'); ghost.style.width = `${r.width}px`; ghost.style.left = `${r.left}px`; ghost.style.top = `${r.top}px`; document.body.append(ghost); el.style.opacity = '0.35'; hotBoxes(true); }
        if (ghost) { ghost.style.left = `${m.clientX - dx}px`; ghost.style.top = `${m.clientY - dy}px`; } };
      const up = (u) => { removeEventListener('pointermove', move); removeEventListener('pointerup', up);
        if (ghost) { ghost.remove(); el.style.opacity = ''; const over = boxes.find((x) => { const q = x.getBoundingClientRect(); return u.clientX >= q.left && u.clientX <= q.right && u.clientY >= q.top && u.clientY <= q.bottom; });
          if (over) place(i, over.dataset.box); else hotBoxes(!!sel); return; }
        // a click: choose this card, then a box
        cards.forEach((c2) => c2.classList.remove('sel')); if (sel === i) { sel = null; hotBoxes(false); return; } sel = i; el.classList.add('sel'); hotBoxes(true); beep(600); };
      addEventListener('pointermove', move); addEventListener('pointerup', up);
    });
  });
  boxes.forEach((x) => x.addEventListener('click', () => { if (sel !== null) place(sel, x.dataset.box); }));
}

// ---- on to Robot Farm -------------------------------------------------------------------------------------------------------------------------
async function stepJobs() {
  sky.step = 'jobs'; ringsOn = false; circling = false; signEl.hidden = true;
  document.querySelector('.band').classList.add('jobsband');
  applyLook(s, lookStreet, { centre: [-60, -30] });
  // From among the people craft are drawn at size 1 (DIRECTION.md section 5). The drones that land on a pad where the family stands are taken out of
  // this picture, and the one tree of the Hill Top green that stands between the camera and the family is hidden (QUESTIONS.md, 8)
  for (const cr of CRAFT) { if (Math.hypot(cr.b[0] + 58, cr.b[2] + 34) < 6) { cr.gone = true; cr.c.dispose(); for (let i = 0; i < BEADS; i++) { dummy.scale.setScalar(0.0001); dummy.updateMatrix(); trail.setMatrixAt(CRAFT.indexOf(cr) * BEADS + i, dummy.matrix); } } else cr.c.group.scale.setScalar(1); }
  for (const e of EMG) e.group.scale.setScalar(1); beadK = 0.42;
  // the line of the first flight is drawn for the high view; from among the people it would pass the camera as a thick bar, so it is hidden here (QUESTIONS.md, 16)
  if (lineTube) lineTube.visible = false;
  for (const o of town.group.children) if (o.type === 'Group' && Math.hypot(o.position.x + 52.6, o.position.z + 37.4) < 0.5 && Math.abs(o.position.y - 9) < 0.5) o.visible = false;
  // the family on the Hill Top green, seen from behind, with the grandmother beside them, all looking south-west. The child stands at the place nearest
  // the camera, so that a grown-up does not hide the child (QUESTIONS.md, 9)
  const SW = -Math.PI / 4, fam = [child(s.g, { ...FAMILY[0], pack: '#ffd257' }, { at: [-56.4, 9, -34.6], heading: SW }), child(s.g, FAMILY[1], { at: [-58, 9, -34], heading: SW }), child(s.g, FAMILY[2], { at: [-59.4, 9, -34.8], heading: SW })];
  const gran = town.people.grandmother; if (gran) gran.set(-61.2, 9, -35.6, SW);
  // the drone of the child's colour with its box of seeds, on the grass in front of them and a little to the left as the camera sees it, so that nobody hides it
  const d = drone(s.g, { colour: E.colour, size: 1 }), D0 = [-59.5, 10.1, -29.5]; d.set(...D0, SW);
  const people = [...fam, gran].filter(Boolean); const prevTick = s.tick; s.tick = (t, dt) => { prevTick(t, dt); for (const p of fam) p.tick(t); d.tick(t); };
  const jobsHtml = `<div class="jobs"><b>People who do this work</b><div class="row"><div class="job"><b>Air traffic controller.</b> Watches the sky and keeps aircraft safely apart.</div><div class="job"><b>Drone pilot.</b> Flies a drone and looks after it.</div><div class="job"><b>Town planner.</b> Decides where things like landing pads should go.</div></div></div>`;
  const setTrayJobs = (buttons) => { const t = $('tray'); t.className = 'tray wide'; t.innerHTML = jobsHtml; for (const x of buttons) t.append(x); };
  ui({ step: 'On to Robot Farm', say: 'The farm robots at Robot Farm have asked for help. They need to learn what a ripe tomato looks like. Click your drone to send them a box of seeds.', tray: [] }); setTrayJobs([]);
  counts.longestWait = Math.max(counts.longestWait, 2.5);
  await glide({ eye: [-48, 12.5, -40], at: [-90, 9, 0], fov: 50 }, 2.5);
  // the drone's yellow ring
  const ring = document.createElement('button'); ring.className = 'ring big'; ring.dataset.k = 'drone'; ring.setAttribute('aria-label', 'Your drone'); ov.append(ring);
  let gone = false, ended = false;
  const end = () => { if (ended) return; ended = true; BK.write({ done: true }); try { if (framed) window.parent.postMessage({ skyRoutes: 'end', part: '6-closing' }, '*'); } catch (e) { /* played by itself */ } };
  const follow = () => { if (gone || !ring.isConnected) return; const q = toPage([d.x, d.y + 0.4, d.z]); ring.style.left = `${q.x}px`; ring.style.top = `${q.y}px`; requestAnimationFrame(follow); }; follow();
  ring.onclick = () => {
    ring.remove(); beep(700); counts.longestWait = Math.max(counts.longestWait, 6);
    for (const p of people) p.wave(6.5);
    const last = framed && NEXT ? btn(NEXT, 'sun', () => { counts.moveOn++; end(); try { window.parent.postMessage({ skyRoutes: 'next', part: '6-closing' }, '*'); } catch (e) { /* played by itself */ } })
      : btn('Play again', 'sun', () => { counts.moveOn++; location.reload(); });
    setTrayJobs([last]);
    // it rises, then flies away to the south-west towards the far lights, growing small, in 6 seconds
    const P1 = [D0[0], 15, D0[2]], P2 = [-160, 30, 74], t0 = performance.now(); let hd = SW;
    tw(6, (k) => { let p; if (k < 0.2) { const e = ease(k / 0.2); p = [D0[0], D0[1] + (P1[1] - D0[1]) * e, D0[2]]; } else { const e = (k - 0.2) / 0.8, f = e * e * (3 - 2 * e) * 0.35 + e * 0.65; p = P1.map((v, i) => v + (P2[i] - v) * f); }
      d.set(p[0], p[1], p[2], hd); d.setTilt(k > 0.2 ? TILT : 0, 0); sky.droneAt = p;
      if (k >= 1) { gone = true; d.group.visible = false; says('Well done, sky planner. Sky Routes is flying by your rules.'); jingle(); end(); sky.step = 'end'; } });
    void t0;
  };
  sky.step = 'jobs';
}

// ---- the start and the address --------------------------------------------------------------------------------------------------------------
const at = QS.get('at');
stepNight();
if (at === 'book') stepBook();
else if (at === 'who') stepWho();
else if (at === 'jobs') stepJobs();
