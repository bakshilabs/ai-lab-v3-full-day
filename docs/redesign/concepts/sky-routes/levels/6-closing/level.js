// Step 6 of Sky Routes, the closing: Your Rule Book. Built from BRIEF.md on the shared town (../../district/) and the level kit.
// Every word a child reads is a placeholder, word for word from BRIEF.md (book.js holds the sentences that are made from the record).
// The level reads the whole record and writes only whoDecides and done.
import { $, esc, setPlace, setTray, btn, ui, says } from '../../../level-kit/shell.js';
import { THREE, newScene, setScene, start, tw, ease, glide, fit, cam, view, QS, SPEED } from '../../../level-kit/stage.js';
import { B, group, FAMILY } from '../../../level-kit/blocks.js';
import { beep, chime, jingle } from '../../../level-kit/sound.js';
import { buildDistrict, districtLook, applyLook } from '../../district/district.js';
import { drone, emergencyDrone, taxi, noFly, child, fleetColour } from '../../district/craft.js';
import { POINTS, SITES, PLACES, groundAt } from '../../district/layout.js';
import { findWay, cellMiddle } from '../../district/routes.js';
import * as SS from '../../district/sky-sound.js';
import { paper, sparks, dust, swell, soft, inView } from './feel.js';
import * as BK from './book.js';
import * as MD from './mission-debrief.js';
import { skyPress } from '../../press/press.js';
import { makeFlight } from '../../drone-playground/flight.js';
import { setSpeed, unitFor } from '../../../engage/base.js';
import { makeBursts } from '../../../engage/burst.js';

// The closing in pieces (game/PART-2-PLAN.md, section 7.1), so that the joined game can put the reveal between them:
//   no ?seg=        the whole closing, without the jobs; it sends 'end' and 'next' as before
//   ?seg=debrief    the night, "Who decides?", the rule book page and the three questions; it sends 'debriefed' when the button of the rule book page is pressed
//                   and 'asked' when the button after the questions is pressed. ?seg=debrief&at=q1 starts at the first question
//   ?seg=farewell   the hill, the family and the drone sent to Robot Farm; it sends 'end' when the drone has gone and 'next' on the last button
const SEG = QS.get('seg'), GO_ON = 'Go on';   // GO_ON: E-after-questions of game/PART-2-WORDS-WRITTEN.md
const tell = (what) => { try { if (window.parent !== window) window.parent.postMessage({ skyRoutes: what, part: '6-closing' }, '*'); } catch (e) { /* played by itself */ } };

// B4: the level shows only sky blue until its first picture is drawn, and then fades in over 0.4 seconds
const veil = document.createElement('div'); veil.id = 'veil'; document.body.append(veil);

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
Object.assign(s, { eye: [-3, 64, 97], at: [-3, 16, -3], fov: 40, still: true, minAspect: 1.7 });

// The town's block clouds drift at heights 70 to 90 in lanes that the circling camera of this level passes through, so here they are left out (QUESTIONS.md, 7)
for (const c of town.clouds.list) c.p.visible = false;
// the faint red glass of the child's zones
// The director's decisions (QUESTIONS.md, 15, and DIRECTOR-AFTER-REVIEW.md, 4) and the independent review: a faint tint with a crisp glowing rim on
// the ground and at the top. The shared noFly now draws this, with its rims and its faint floor; this level keeps those as they are and only dims the
// glass's colour, because the glass is unlit and at night it would otherwise be brighter than the child's paths and the fleet's lights.
const zoneMats = [];
for (const cell of E.rules.painted) noFly(s.g, cell, { faint: true }).group.traverse((o) => { if (o.isMesh && o.material && o.material.map && o.material.transparent) { o.material.color.set('#c0303a').multiplyScalar(0.3); zoneMats.push(o.material); } });
// the movement of the Mission Debrief's first question (DEBRIEF-AND-QUIZ.md, game 3): the red glass of the child's zones glows once in the town behind
const glowZones = () => { const mats = [...new Set(zoneMats)]; tw(1.6, (k) => { const g = 0.3 + 0.7 * Math.sin(Math.min(1, k) * Math.PI); for (const m of mats) m.color.set('#c0303a').multiplyScalar(g); }); };

// Since the town's upgrade the Sky Tower sends out a pale turning beam at night. Seen from this level's high camera it is a wide white wedge over the
// middle of the town and hides craft and rings, so here it is kept at about a fifth of its strength (QUESTIONS.md, 28)
town.group.traverse((o) => { if (o.isMesh && o.geometry && o.geometry.type === 'ConeGeometry' && o.material && o.material.blending === THREE.AdditiveBlending) o.material.opacity = 0.03; });
// ---- B6 (1): more stars over the night town, and light on Heron Lake (the shared sky gives the moon) -----------------------------------------
// The stars sit on a ball round the camera, so they are always far away; the same stars are seen from the Hill Top green.
let lastFlight = false;   // true while the last drone is in the air: the button in the tray can be pressed, but its turning outline waits until the drone has flown away
let seed = 7; const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
const sky3 = new THREE.Group(); s.scene.add(sky3);
{ const N = 1100, pos = new Float32Array(N * 3), col = new Float32Array(N * 3);
  for (let i = 0; i < N; i++) { const y = 0.03 + Math.pow(rnd(), 0.8) * 0.97, a = rnd() * Math.PI * 2, r = Math.sqrt(1 - y * y), k = 0.55 + rnd() * 0.45; pos.set([r * Math.cos(a) * 330, y * 330, r * Math.sin(a) * 330], i * 3); col.set([k, k, k * (0.9 + rnd() * 0.1)], i * 3); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  sky3.add(new THREE.Points(g, new THREE.PointsMaterial({ size: 2.4, sizeAttenuation: false, vertexColors: true, fog: false, transparent: true, depthWrite: false })));
  // The shared sky now has its own moon (south-east at 20:00), so this level no longer adds one (QUESTIONS.md, 22)
}
const lake = PLACES.lake, glints = [];
{ const gm = group(s.g, lake.x, -0.2, lake.z);
  for (let k = 0; k < 9; k++) { const w = lake.w * (0.16 + 0.34 * Math.sin((k + 1) / 10 * Math.PI)), m = new THREE.Mesh(new THREE.PlaneGeometry(w, 0.42), new THREE.MeshBasicMaterial({ color: new THREE.Color('#fff1cf').multiplyScalar(1.5), transparent: true, opacity: 0.6, depthWrite: false, blending: THREE.AdditiveBlending }));
    m.rotation.x = -Math.PI / 2; m.position.set((rnd() - 0.5) * 2, 0, -lake.d / 2 + 1.2 + k * (lake.d - 2.4) / 8); gm.add(m); glints.push(m); } }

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
const NIGHT_K = 1.6, jobs = [];
E.pads.forEach((n, k) => { for (let m = 0; m < 4; m++) jobs.push(['d', L, SITES[n - 1].at]); });
for (let m = 0; m < 4; m++) jobs.push(['d', L, POINTS.hospitalPad]);
for (const [x, z] of [[-12, -48], [6, -36], [60, -18], [66, -3]]) jobs.push(['d', L, ground(x, z)]);
for (const st of [ST.west, ST.west, ST.lakeside, ST.lakeside, ST.oldTown, ST.oldTown]) jobs.push(['t', L, st]);
jobs.push(['t', ST.west, ST.oldTown], ['t', ST.lakeside, ST.oldTown]);
const CRAFT = jobs.map(([kind, a, b], k) => {
  const sp = kind === 'd' ? 4.5 : 3.5, segs = [...legs(a, b, HT[0], sp), ...legs(b, a, HT[1], sp)], total = segs.reduce((v, q) => v + q.d, 0);
  const c = kind === 'd' ? drone(s.g, { colour: E.colour, size: 2.5 }) : taxi(s.g, { colour: E.colour, size: 2.5 }); c.group.scale.setScalar(NIGHT_K);
  return { c, b, sp, segs, total, off: ((k + 1) * 0.618034 % 1) * total + 0.4 * (k + 1), heading: 0 };
});
// The director's decision (QUESTIONS.md, 29): from the high camera every craft is drawn 1.6 times larger, with its own light in the fleet's colour
// and a short glowing trail, so that the craft read as craft and not as small white crosses. On the hill they go back to their own size.
const segAt = (cr, t) => { let u = ((t + cr.off) % cr.total + cr.total) % cr.total; for (let i = 0; i < cr.segs.length; i++) { if (u <= cr.segs[i].d) return i; u -= cr.segs[i].d; } return 0; };
// B3.5: a landing is felt. Where a craft touches down a pale ring of dust opens on the pad (without a sound, as thirty craft land all the time far below)
const DUST = Array.from({ length: 16 }, () => { const m = new THREE.Mesh(new THREE.RingGeometry(0.72, 1, 40), new THREE.MeshBasicMaterial({ color: new THREE.Color('#fff0cc').multiplyScalar(1.4), transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide }));
  m.rotation.x = -Math.PI / 2; m.visible = false; s.g.add(m); return { m, t: -1, k: 1 }; });
let dustI = 0; const puff = (p, k) => { const d = DUST[dustI++ % DUST.length]; d.m.position.set(p[0], p[1] + 0.2, p[2]); d.t = 0; d.k = k; d.m.visible = true; };
function dustTick(dt) { for (const d of DUST) if (d.t >= 0) { d.t += dt * SPEED; const u = d.t / 0.7; if (u >= 1) { d.t = -1; d.m.visible = false; } else { d.m.scale.setScalar(d.k * (0.5 + 2.6 * ease(u))); d.m.material.opacity = 0.85 * (1 - u); } } }
const posAt = (cr, t) => { let u = ((t + cr.off) % cr.total + cr.total) % cr.total; for (const q of cr.segs) { if (u <= q.d) { const k = u / q.d; return [q.p[0] + (q.q[0] - q.p[0]) * k, q.p[1] + (q.q[1] - q.p[1]) * k, q.p[2] + (q.q[2] - q.p[2]) * k]; } u -= q.d; } return cr.segs[0].p; };
// emergency drones 29 and 30 stand on the hospital roof, beside the pad
const EMG = [emergencyDrone(s.g, { size: 2.5 }).set(-61, 15, -4.5, 0), emergencyDrone(s.g, { size: 2.5 }).set(-53, 15, -4.5, 0)]; for (const e of EMG) e.group.scale.setScalar(NIGHT_K);
// trails 8 units long in the fleet's colour: eight glowing beads behind each moving craft, one unit apart
const BEADS = 8, trailMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(COL).multiplyScalar(1.7) });
const trail = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), trailMat, CRAFT.length * BEADS); trail.frustumCulled = false; s.g.add(trail);
const dummy = new THREE.Object3D(), TILT = 12 * Math.PI / 180; let beadK = 1.05;
// the craft's own lights and short glowing trails (QUESTIONS.md, 29): a soft glow of the fleet's colour on each craft, and smaller fading glows on
// the first four beads of its trail; made once the glow picture exists (below), and hidden on the hill
const GLOW_T = 4; let glows = null;
// B5 and the director's decision (QUESTIONS.md, 24): the far fleet's landings use the kit's soft landing sound, quietly, at most one in 0.9 seconds
let lastLand = 0; const landSound = () => { if (beadK < 0.5) return; const n = performance.now(); if (n - lastLand < 900) return; lastLand = n; SS.thud(true); };
function flyAll(T) {
  CRAFT.forEach((cr, ci) => {
    if (cr.gone) return;
    const si = segAt(cr, T); if (cr.si !== undefined && si !== cr.si && cr.segs[si].d === 3) { puff(cr.segs[si].p, beadK > 0.5 ? 2.5 : 1); landSound(); } cr.si = si;
    const p = posAt(cr, T), p0 = posAt(cr, T - 0.5), p1 = posAt(cr, T + 0.5), dx = p1[0] - p0[0], dz = p1[2] - p0[2], moving = Math.hypot(dx, dz) > 0.3;
    if (moving) cr.heading = Math.atan2(dx, dz); cr.c.set(p[0], p[1], p[2], cr.heading); cr.c.setTilt(moving ? TILT : 0, 0);
    let prev = p;
    for (let i = 1; i <= BEADS; i++) { const q = posAt(cr, T - i / cr.sp), step = Math.hypot(q[0] - prev[0], q[1] - prev[1], q[2] - prev[2]), k = step > 0.3 ? beadK * (1 - (i - 1) / BEADS) : 0;
      dummy.position.set(q[0], q[1] + 0.9, q[2]); dummy.scale.setScalar(Math.max(0.0001, k)); dummy.updateMatrix(); trail.setMatrixAt(ci * BEADS + i - 1, dummy.matrix);
      if (glows && i <= GLOW_T) glows.tail.setXYZ(ci * GLOW_T + i - 1, k > 0 ? q[0] : 0, k > 0 ? q[1] + 0.9 : -999, k > 0 ? q[2] : 0); prev = q; }
    if (glows) glows.head.setXYZ(ci, p[0], p[1] + 0.3, p[2]);
  });
  trail.instanceMatrix.needsUpdate = true; if (glows) { glows.head.needsUpdate = true; glows.tail.needsUpdate = true; }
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
for (const r of RINGS) { r.el = document.createElement('button'); r.el.className = 'ring'; r.el.dataset.pressShine = 'no'; r.el.dataset.k = r.k; r.el.setAttribute('aria-label', r.text); ov.append(r.el);
  // B2.1 and B1.3: the note, the ring swells and opens a ring of sparks of the fleet's colour, and the camera leans towards the place
  r.el.onclick = () => { beep(660); swell(r.el); sparks(ov, parseFloat(r.el.style.left), parseFloat(r.el.style.top), COL); leanTo(r.at);
    r.el.classList.add('seen'); openRing = r; side = 'above'; signEl.textContent = r.text; signEl.hidden = false; signEl.style.animation = 'none'; void signEl.offsetWidth; signEl.style.animation = ''; }; }
const v3 = new THREE.Vector3();
const toPage = (p) => { v3.set(p[0], p[1], p[2]).project(cam); const w = view.clientWidth, h = view.clientHeight; return { x: (v3.x + 1) / 2 * w, y: (1 - v3.y) / 2 * h, ok: v3.z < 1 && Math.abs(v3.x) < 1.05 && Math.abs(v3.y) < 1.05 }; };
let ringsOn = true;
function placeMarks() {
  const qs = RINGS.map((r) => toPage(r.at));
  // two rings never sit on top of each other: where two come closer than 62 pixels on the page (seen from some sides, the ring over a zone stands
  // just above the hospital's), they are pushed apart along the line between them, each by half of what is missing (QUESTIONS.md, 21)
  for (let n = 0; n < 3; n++) for (let i = 0; i < qs.length; i++) for (let j = i + 1; j < qs.length; j++) { const a = qs[i], c = qs[j]; if (!a.ok || !c.ok) continue;
    let dx = c.x - a.x, dy = c.y - a.y; const d = Math.hypot(dx, dy); if (d >= 62) continue; if (d < 0.01) { dx = 1; dy = 0; } const k = (62 - d) / 2 / Math.max(d, 1);
    a.x -= dx * k; a.y -= dy * k; c.x += dx * k; c.y += dy * k; }
  RINGS.forEach((r, i) => { const q = qs[i]; r.el.style.left = `${q.x}px`; r.el.style.top = `${q.y}px`; r.el.hidden = !ringsOn || !q.ok; });
  if (flightPlate) { const q = toPage([lineMid[0], lineMid[1] + 1, lineMid[2]]), pw = flightPlate.offsetWidth, ph = flightPlate.offsetHeight;
    // the plate stands above its place on the line; when a ring would be under it there (the closer camera brings the Sky Tower's ring near it),
    // it stands below the line instead, or to one side, so that no ring is covered (QUESTIONS.md, 21)
    const under = (x, y) => RINGS.some((o) => !o.el.hidden && Math.abs(parseFloat(o.el.style.left) - x) < pw / 2 + 30 && parseFloat(o.el.style.top) > y - ph - 30 && parseFloat(o.el.style.top) < y + 30);
    const spots = [[q.x, Math.max(116, q.y - 30)], [q.x, Math.max(116, q.y + 30 + ph)], [q.x - pw / 2 - 40, Math.max(116, q.y - 10)], [q.x + pw / 2 + 40, Math.max(116, q.y - 10)]];
    const [px, py] = spots.find(([x, y]) => !under(x, y)) || spots[0];
    flightPlate.style.left = `${px}px`; flightPlate.style.top = `${py}px`; flightPlate.hidden = !ringsOn || !q.ok; }
  if (openRing && !signEl.hidden) { const q = { x: parseFloat(openRing.el.style.left), y: parseFloat(openRing.el.style.top) }, sw = signEl.offsetWidth, sh = signEl.offsetHeight, costs = {};
    // the sign stands above its ring, or below, right or left of it, wherever it covers the fewest other rings and the sign "Your first flight" (QUESTIONS.md, 19)
    for (const sd of SIDES) costs[sd] = signCost(signAt(q, sd, sw, sh), sw, sh, q);
    const best = SIDES.reduce((a, sd) => (costs[sd] < costs[a] ? sd : a), side); if (costs[best] < costs[side]) side = best;
    const r = signAt(q, side, sw, sh); signEl.style.left = `${r.x}px`; signEl.style.top = `${r.y}px`; signEl.hidden = !ringsOn;
    // where no side is free and the open sign would lie over the sign "Your first flight", that one steps aside (is hidden) while the sign is open
    if (flightPlate && !flightPlate.hidden) { const pw = flightPlate.offsetWidth, ph = flightPlate.offsetHeight, px = parseFloat(flightPlate.style.left) - pw / 2, py = parseFloat(flightPlate.style.top) - ph;
      if (px < r.x + sw && px + pw > r.x && py < r.y + sh && py + ph > r.y) flightPlate.hidden = true; } }
}
const SIDES = ['above', 'below', 'right', 'left']; let side = 'above';
function signAt(q, sd, sw, sh) { const w = view.clientWidth, h = view.clientHeight;
  const r = sd === 'above' ? { x: q.x - sw / 2, y: q.y - 36 - sh } : sd === 'below' ? { x: q.x - sw / 2, y: q.y + 36 } : sd === 'right' ? { x: q.x + 38, y: q.y - sh / 2 } : { x: q.x - 38 - sw, y: q.y - sh / 2 };
  return { x: Math.max(10, Math.min(w - sw - 10, r.x)), y: Math.max(72, Math.min(h - sh - 8, r.y)) }; }
function signCost(r, sw, sh, own) { let n = 0; const hit = (x, y, pad) => x > r.x - pad && x < r.x + sw + pad && y > r.y - pad && y < r.y + sh + pad;
  if (hit(own.x, own.y, 22)) n += 3;
  for (const o of RINGS) { if (o === openRing || o.el.hidden) continue; if (hit(parseFloat(o.el.style.left), parseFloat(o.el.style.top), 30)) n += 2; }
  if (flightPlate && !flightPlate.hidden) { const pw = flightPlate.offsetWidth, ph = flightPlate.offsetHeight, px = parseFloat(flightPlate.style.left) - pw / 2, py = parseFloat(flightPlate.style.top) - ph;
    if (px < r.x + sw && px + pw > r.x && py < r.y + sh && py + ph > r.y) n += 2; }
  return n; }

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
// B6 (3): more lights at Robot Farm, dark at first, that come on one after another as if in answer when the seed drone becomes a star:
// a row of lamps along the farm track, and the roof of a long glasshouse
const DARKC = new THREE.Color('#2b2731'), WARMC = new THREE.Color('#ffc86a').multiplyScalar(2.6), ROOFC = new THREE.Color('#fff0c8').multiplyScalar(1.9), answer = [];
// Since the town's upgrade, woods on the land between the hill and the farm hide anything lower than about 5 units there, so the lamps stand on
// posts 8.5 high and each has a soft glow that comes on with it (QUESTIONS.md, 26)
const glowTex = (() => { const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'), gr = x.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, 'rgba(255,220,150,1)'); gr.addColorStop(0.35, 'rgba(255,200,110,.45)'); gr.addColorStop(1, 'rgba(255,190,100,0)'); x.fillStyle = gr; x.fillRect(0, 0, 64, 64); return new THREE.CanvasTexture(c); })();
{ for (let k = 0; k < 7; k++) { const x = -128 - k * 8.5, z = 62 + k * 4.4, m = new THREE.MeshBasicMaterial({ color: DARKC.clone() }); b(farm, x, z, 0.5, 0.5, 0, 8.5, '#3a3440'); B(farm, x, z, 1.5, 1.5, 8.5, 1.2, '#2b2731', { mat: m, shadow: false });
    const gg = new THREE.BufferGeometry(); gg.setAttribute('position', new THREE.Float32BufferAttribute([x, 9.1, z], 3)); const glow = new THREE.Points(gg, new THREE.PointsMaterial({ map: glowTex, size: 26, sizeAttenuation: false, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false })); glow.visible = false; farm.add(glow);
    answer.push([m, WARMC, glow]); }
  { const tint = (a) => { const c = new THREE.Color(COL); return new THREE.Color(c.r * a + (1 - a), c.g * a + (1 - a), c.b * a + (1 - a)); };
    const mk = (n, size, op, col) => { const gg = new THREE.BufferGeometry(); gg.setAttribute('position', new THREE.BufferAttribute(new Float32Array(n * 3).fill(-999), 3));
      const pts = new THREE.Points(gg, new THREE.PointsMaterial({ map: glowTex, color: col, size, sizeAttenuation: true, transparent: true, opacity: op, depthWrite: false, blending: THREE.AdditiveBlending, fog: false })); pts.frustumCulled = false; s.g.add(pts); return pts; };
    const head = mk(CRAFT.length, 9, 1, tint(0.85).multiplyScalar(1.15)), tail = mk(CRAFT.length * GLOW_T, 4.5, 0.85, tint(0.95));
    glows = { head: head.geometry.attributes.position, tail: tail.geometry.attributes.position, objs: [head, tail] }; }
  const roof = new THREE.MeshBasicMaterial({ color: DARKC.clone() }); b(farm, -172, 90, 20, 7, 0, 3, '#3a4650'); B(farm, -172, 90, 20.6, 7.6, 3, 1.8, '#2b2731', { mat: roof, shadow: false }); answer.push([roof, ROOFC]); }

// ---- the clock of the scene and the camera ------------------------------------------------------------------------------------------------------
let T = 0, camT = 0, circling = true, dronePlay = null;
// The director's decision (QUESTIONS.md, 21): a closer circle, closer still than the proposed radius of 120 at a height of 76: a radius of 100 at a height of 64, so that the lit town fills the width
const R = 100, H = 64, CX = -3, CZ = -3;
function circle() { const a = camT / 120 * Math.PI * 2; s.eye = [CX + R * Math.sin(a), H, CZ + R * Math.cos(a)]; s.at = [-3, 16, -3]; s.fov = 40; }
// The camera (B1). 'circle': the brief's slow circle. 'stopping': the circle slows to a stop over 1.2 seconds instead of stopping dead.
// 'glide': the kit's glide moves it. 'still': it holds its place and drifts by half a degree over 9 seconds and back, except while a card is dragged.
// A lean moves it 6 per cent of the way towards a place in 0.4 seconds and back in 0.8, whenever something important happens there.
let nearRing = false, holdK = 1;
addEventListener('pointermove', (e) => { const r0 = view.getBoundingClientRect(); nearRing = ringsOn && RINGS.some((r) => !r.el.hidden && Math.hypot(parseFloat(r.el.style.left) + r0.left - e.clientX, parseFloat(r.el.style.top) + r0.top - e.clientY) < 90); });
let mode = 'circle', circRate = 1, base = null, idle = 0, dragging = false, lean = null;
const leanTo = (p) => { lean = { p, t: 0 }; };
function camTick(dt) {
  // REVIEW-played.md, fault 19: while the pointer is near a ring, the circle slows to a stop in about half a second, so the rings stay still under the hand and can be clicked; it goes on when the pointer leaves
  holdK += ((nearRing ? 0 : 1) - holdK) * Math.min(1, dt * 6);
  if (mode === 'circle' || mode === 'stopping') { camT += dt * SPEED * circRate * holdK; circle(); if (mode === 'stopping' && circRate <= 0) { mode = 'still'; base = [...s.eye]; idle = 0; } }
  if (mode === 'still' && base) { if (!dragging) idle += dt * SPEED; const th = 0.5 * Math.PI / 180 * (0.5 - 0.5 * Math.cos(idle / 18 * Math.PI * 2)), c = Math.cos(th), sn = Math.sin(th), dx = base[0] - s.at[0], dz = base[2] - s.at[2];
    s.eye = [s.at[0] + dx * c - dz * sn, base[1], s.at[2] + dx * sn + dz * c]; }
  if (lean && mode !== 'glide') { lean.t += dt * SPEED; const t = lean.t, k = t < 0.4 ? 0.06 * ease(t / 0.4) : t < 1.2 ? 0.06 * (1 - ease((t - 0.4) / 0.8)) : -1;
    if (k < 0) lean = null; else s.eye = s.eye.map((v, i) => v + (lean.p[i] - v) * k); }
}
// B5: the world's sound. One soft hum follows the nearest craft, louder as it nears the camera; ambience runs under everything when the town has it
let fleetHum = null;
addEventListener('pointerdown', () => { setTimeout(() => { if (!fleetHum) fleetHum = SS.hum('drone'); if (typeof SS.ambience === 'function') { try { SS.ambience(20); } catch (e) { /* none */ } } }, 30); }, { once: true });
let frames = 0;
s.tick = (t, dt) => {
  T += dt * SPEED; camTick(dt);
  town.tick(t); flyAll(T); for (const cr of CRAFT) if (!cr.gone) cr.c.tick(t); for (const e of EMG) e.tick(t); sails.rotation.z = t * 0.6; dustTick(dt);
  sky3.position.copy(cam.position); glints.forEach((m, k) => { m.material.opacity = 0.3 + 0.32 * (0.5 + 0.5 * Math.sin(t * 1.7 + k * 1.9)); });
  if (fleetHum) { let dmin = 1e9; for (const cr of CRAFT) if (!cr.gone) dmin = Math.min(dmin, cam.position.distanceTo(cr.c.group.position)); fleetHum.near(0.08 + 0.7 * Math.max(0, 1 - dmin / 45)); }
  if (dronePlay) dronePlay(t, dt);
  fit(); placeMarks(); if (++frames === 6) { window.ready = true; veil.classList.add('off'); }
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
// the independent review: each line of the rule book has a small picture of what its rule is about, in the same order as BK.bookLines
const S = (body) => `<svg viewBox="0 0 24 24" aria-hidden="true">${body}</svg>`, ST2 = `stroke="${INK}" stroke-width="2"`;
const RULE_ICONS = [
  S(`<circle cx="12" cy="12" r="10" fill="#ff8a2a" ${ST2}/><path d="M8.5 7v10M15.5 7v10M8.5 12h7" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/>`),
  S(`<rect x="3" y="3" width="18" height="18" rx="2" fill="#ffd9dc" stroke="#e5484d" stroke-width="2.4"/><path d="M5 19L19 5" stroke="#e5484d" stroke-width="2.4"/>`),
  S(`<circle cx="4.5" cy="12" r="3" fill="#3f78b5" ${ST2}/><circle cx="19.5" cy="12" r="3" fill="#3f78b5" ${ST2}/><path d="M8.5 12h7M10.5 9.5L8.2 12l2.3 2.5M13.5 9.5l2.3 2.5-2.3 2.5" fill="none" ${ST2} stroke-linecap="round" stroke-linejoin="round"/>`),
  S(`<path d="M7 20V5M3.5 8.5L7 4.5l3.5 4M17 4v15M13.5 15.5L17 19.5l3.5-4" fill="none" ${ST2} stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>`),
  S(`<circle cx="12" cy="12" r="10" fill="#fff" ${ST2}/><path d="M12 6.5v11M6.5 12h11" stroke="#e5484d" stroke-width="3.4"/>`),
  S(`<rect x="2.5" y="12" width="9" height="8" fill="#d9a066" ${ST2}/><rect x="12.5" y="12" width="9" height="8" fill="#d9a066" ${ST2}/><rect x="7.5" y="4" width="9" height="8" fill="#e8b97e" ${ST2}/>`),
  S(`<path d="M3 8h11a3 3 0 1 0-3-3M3 13h15a3 3 0 1 1-3 3M3 18h7" fill="none" ${ST2} stroke-width="2.2" stroke-linecap="round"/>`),
  S(`<circle cx="12" cy="12" r="10" fill="#c9c9cf" ${ST2}/><path d="M7.5 7.5l9 9M16.5 7.5l-9 9" stroke="#e5484d" stroke-width="3" stroke-linecap="round"/>`),
  S(`<path d="M12 2.5L22 20.5H2z" fill="#ffdf3d" ${ST2} stroke-linejoin="round"/><rect x="11" y="8.5" width="2" height="6.5" rx="1" fill="${INK}"/><circle cx="12" cy="17.6" r="1.3" fill="${INK}"/>`),
];
// REVIEW-played.md, fault 5: where the first day and the last day have the same four numbers, one board and a sentence say so, instead of two equal boards that look as if they differed
const sameDays = (f, l) => ['close', 'finished', 'late', 'noisy'].every((k) => f[k] === l[k]);
const dayBoard = (title, d) => { const lines = BK.dayLines(d), keys = ['close', 'finished', 'late', 'noisy']; return `<div class="day"><b>${esc(title)}</b><ul>${lines.map((l, i) => `<li>${ICONS[keys[i]]}<span>${esc(l)}</span></li>`).join('')}</ul></div>`; };

// ---- B3.3: a wave of warm light in the fleet's colour that runs outward across the town from the Sky Tower in 1.2 seconds -----------------------
const waveMesh = new THREE.Mesh(new THREE.RingGeometry(0.93, 1, 160), new THREE.MeshBasicMaterial({ color: new THREE.Color(COL).lerp(new THREE.Color('#fff1c4'), 0.7).multiplyScalar(1.6), transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending }));
waveMesh.rotation.x = -Math.PI / 2; waveMesh.visible = false; s.g.add(waveMesh);
function lightWave() { waveMesh.position.set(tow.x, 9.5, tow.z); waveMesh.visible = true; leanTo([tow.x, tow.y, tow.z]);
  // sky.freezeWave holds the wave at one moment, for the checklist pictures only (play.mjs --feel); the game never sets it
  tw(1.2, (k0) => { const k = sky.freezeWave == null ? k0 : sky.freezeWave; waveMesh.scale.setScalar(3 + 140 * ease(k)); waveMesh.material.opacity = 0.9 * Math.min(1, k * 6) * (1 - k); if (k0 >= 1 && sky.freezeWave == null) waveMesh.visible = false; }); }
sky.hideWave = () => { waveMesh.visible = false; };

// ---- the steps ------------------------------------------------------------------------------------------------------------------------------
const moveOn = (fn) => () => { counts.moveOn++; beep(520); fn(); };
function stepNight() {
  sky.step = 'night'; ringsOn = true; circling = true;
  ui({ step: 'Sky Routes at night', say: ['It is 8 o\'clock at night, and your sky is still at work. Every light up there is following your rules.', 'Click the yellow rings to see what you made.'], tray: [btn('Next', 'sun', moveOn(stepWho))] }); soft();
}

// ---- the Mission Debrief and Florence's three questions (DEBRIEF-AND-QUIZ.md, game 3) ---------------------------------------------------------------
// The debrief is the rule book page, which used to come before "Who decides?"; it now comes after it, so that the debrief and the questions stand together.
// The town at night goes on turning behind the page; a click on the town round the page opens a small ring of sparks of the fleet's colour with the soft note
const P = MD.playedOf(QS.get('record'));
const dctx = { E, rec, P, COL, droneSvg, dayBoard, sameDays, RULE_ICONS, view, ov, zones: glowZones, onQuestion: (k) => { sky.step = `q${k + 1}`; } };
view.addEventListener('pointerdown', (e) => { if (!document.body.classList.contains('debrief') && !document.body.classList.contains('quiz')) return; if (e.target !== view && !(e.target instanceof HTMLCanvasElement) && e.target !== ov) return;
  const r = view.getBoundingClientRect(); sparks(ov, e.clientX - r.left, e.clientY - r.top, COL); beep(560, 0.09); });
function turnAgain() { if (mode === 'circle') return; mode = 'circle'; circRate = 0; tw(1.2, (k) => { circRate = ease(k); if (k >= 1) circRate = 1; }); }
function stepBook() {
  sky.step = 'debrief'; ringsOn = false; signEl.hidden = true; openRing = null; circling = true; turnAgain();
  document.querySelector('.band').classList.add('bookband');
  MD.debrief(dctx, moveOn(() => { if (SEG === 'debrief') tell('debriefed'); stepQuestions(0); }));
  // the book opens like a real book (its cover swings open with a soft paper sound), and its lines write themselves in one after another
  setTimeout(() => paper(0.42, 1300, 2600, 0.06), 120); for (let i = 0; i < 9; i++) setTimeout(() => paper(0.12, 2800, 3600, 0.012), 700 + i * 120);
  soft();
}
function stepQuestions(n) {
  sky.step = `q${n + 1}`; ringsOn = false; signEl.hidden = true; openRing = null; document.querySelector('.band').classList.remove('bookband'); MD.placeQuestions(dctx); turnAgain();
  MD.ask(dctx, n, (thanked) => { MD.close(); if (SEG === 'debrief') stepAsked(thanked); else stepFarewell(thanked); });
}
// the end of the piece ?seg=debrief: the town at night, Florence's thanks if all three questions were answered, and one button
function stepAsked(thanked) {
  sky.step = 'asked'; ringsOn = false; signEl.hidden = true;
  ui({ step: '', say: thanked ? [MD.W.thanks] : [], tray: [btn(GO_ON, 'sun', moveOn(() => { setTray([]); tell('asked'); }))] }); soft();
}

// ---- who decides -----------------------------------------------------------------------------------------------------------------------------
const first = [null, null, null, null, null];
function stepWho() {
  sky.step = 'who'; document.querySelector('.band').classList.remove('bookband'); ringsOn = false; circling = false; signEl.hidden = true; openRing = null;
  // the camera stops turning, slowing over 1.2 seconds rather than stopping dead (B1.1)
  if (mode === 'circle') { mode = 'stopping'; tw(1.2, (k) => { circRate = 1 - ease(k); if (k >= 1) circRate = 0; }); }
  ui({ step: 'Who decides?', say: 'Some things in the sky were decided by people, and some by the autopilot. Put each card where you think it belongs.', tray: [] }); soft();
  const wrap = document.createElement('div'); wrap.className = 'who';
  wrap.innerHTML = `<div class="cards"></div><div class="boxes"><div class="dbox" data-box="people"><h3>${personSvg}People decide</h3><div class="slot"></div></div><div class="dbox" data-box="autopilot"><h3>${droneSvg(COL)}The autopilot decides</h3><div class="slot"></div></div></div>`;
  ov.append(wrap);
  const row = wrap.querySelector('.cards'), boxes = [...wrap.querySelectorAll('.dbox')], slot = (name) => wrap.querySelector(`.dbox[data-box="${name}"] .slot`);
  let sel = null, placedN = 0, settled = 0;
  const hotBoxes = (on) => boxes.forEach((x) => { x.classList.toggle('hot', on); if (!on) x.classList.remove('near'); });
  const cards = BK.CARDS.map((c, i) => { const el = document.createElement('div'); el.className = 'wcard'; el.dataset.card = i + 1; el.textContent = c.text; el.style.animationDelay = `${0.08 * i}s`; row.append(el); return el; });
  // B2.3: a card flies from where it was to its place in the box, and lands with a soft knock, a small ring of dust and the note
  function flyTo(el, from, sec, rot, then) {
    const z = el.getBoundingClientRect(); el.style.transition = 'none'; el.style.transform = `translate(${from.left - z.left}px, ${from.top - z.top}px) rotate(${rot}deg)`; void el.offsetWidth;
    el.style.transition = `transform ${sec / SPEED}s cubic-bezier(.3,.7,.4,1)`; el.style.transform = 'none';
    setTimeout(() => { el.style.transition = ''; el.classList.remove('land'); void el.offsetWidth; el.classList.add('land'); SS.thud(true); setTimeout(() => beep(560 + placedN * 70), 100); if (then) then(); }, sec * 1000 / SPEED);
  }
  function place(i, box, from, rot = 0) {
    const el = cards[i], c = BK.CARDS[i]; if (first[i]) return; first[i] = box; counts.decisions++; placedN++;
    const a = from || el.getBoundingClientRect();
    const gap = document.createElement('div'); gap.className = 'wcard gone'; gap.textContent = c.text; el.replaceWith(gap);
    el.classList.remove('sel'); el.classList.add('placed'); el.style.cursor = 'default'; el.style.opacity = ''; el.style.animation = 'none'; slot(box).append(el); sel = null; hotBoxes(false);
    says(c.say); soft(['say']);
    const done = () => { settled++; if (settled === 5) finish(); };
    flyTo(el, a, 0.26, rot, () => {
      if (box !== c.box) {   // it slides gently across to the box that Florence's sentence names
        setTimeout(() => { const b0 = el.getBoundingClientRect(); slot(c.box).append(el); const z = el.getBoundingClientRect(); el.style.transition = 'none'; el.style.transform = `translate(${b0.left - z.left}px, ${b0.top - z.top}px)`;
          void el.offsetWidth; el.style.transition = `transform ${0.9 / SPEED}s cubic-bezier(.45,.05,.3,1)`; el.style.transform = 'none';
          setTimeout(() => { el.style.transition = ''; el.classList.remove('land'); void el.offsetWidth; el.classList.add('land'); el.dataset.slid = '1'; SS.thud(true); done(); }, 950 / SPEED); }, 640 / SPEED);
      } else done();
    });
  }
  // B3.3: when every card has settled, a wave of warm light in the fleet's colour runs outward across the town from the Sky Tower, and the ding plays
  function finish() { BK.write({ whoDecides: [...first] }); setTimeout(chime, 120); lightWave();
    ui({ step: 'Who decides?', say: 'People decide what matters and set the rules. The autopilot makes thousands of small choices inside them.', tray: [btn('Next', 'sun', moveOn(() => { wrap.remove(); stepBook(); }))], over: null }); soft(); }
  // a card let go where it does not fit springs back along a curve to its place, with a lower, softer note (B2.3)
  function springBack(ghost, el) { const g0 = ghost.getBoundingClientRect(), h = el.getBoundingClientRect(), t0 = performance.now(), d = 380 / SPEED; beep(330, 0.09, 'triangle', 0.045);
    const stepB = (now) => { const k = Math.min(1, (now - t0) / d), e = ease(k), x = g0.left + (h.left - g0.left) * e, y = g0.top + (h.top - g0.top) * e - Math.sin(k * Math.PI) * 46;
      ghost.style.left = `${x}px`; ghost.style.top = `${y}px`; ghost.style.transform = `rotate(${(1 - e) * 6}deg)`; if (k < 1) requestAnimationFrame(stepB); else { ghost.remove(); el.style.opacity = ''; } };
    requestAnimationFrame(stepB); }
  const boxNear = (x, y) => boxes.find((b) => { const q = b.getBoundingClientRect(); return x >= q.left - 24 && x <= q.right + 24 && y >= q.top - 24 && y <= q.bottom + 24; });
  // drag a card, or click a card and then a box
  cards.forEach((el, i) => {
    el.addEventListener('pointerdown', (ev) => {
      if (first[i]) return; ev.preventDefault(); const r = el.getBoundingClientRect(), dx = ev.clientX - r.left, dy = ev.clientY - r.top, x0 = ev.clientX, y0 = ev.clientY; let ghost = null, lx = ev.clientX, rot = 0;
      const move = (m) => { if (!ghost && Math.hypot(m.clientX - x0, m.clientY - y0) > 6) { ghost = el.cloneNode(true); ghost.classList.add('drag'); ghost.style.animation = 'none'; ghost.style.width = `${r.width}px`; ghost.style.left = `${r.left}px`; ghost.style.top = `${r.top}px`; (el.closest('.ui') || document.body).append(ghost); el.style.opacity = '0.35'; hotBoxes(true); dragging = true; }
        if (ghost) { rot = rot * 0.75 + Math.max(-9, Math.min(9, (m.clientX - lx) * 0.8)) * 0.25; lx = m.clientX; ghost.style.left = `${m.clientX - dx}px`; ghost.style.top = `${m.clientY - dy}px`; ghost.style.transform = `rotate(${rot}deg) scale(1.04)`;
          const nb = boxNear(m.clientX, m.clientY); boxes.forEach((b) => b.classList.toggle('near', b === nb)); } };
      const up = (u) => { removeEventListener('pointermove', move); removeEventListener('pointerup', up); dragging = false;
        if (ghost) { const over = boxNear(u.clientX, u.clientY);
          if (over) { const from = ghost.getBoundingClientRect(); ghost.remove(); place(i, over.dataset.box, from, rot); } else { hotBoxes(!!sel); springBack(ghost, el); } return; }
        // a click: choose this card, then a box
        cards.forEach((c2) => c2.classList.remove('sel')); if (sel === i) { sel = null; hotBoxes(false); return; } sel = i; el.classList.add('sel'); hotBoxes(true); beep(600); };
      addEventListener('pointermove', move); addEventListener('pointerup', up);
    });
  });
  boxes.forEach((x) => x.addEventListener('click', () => { if (sel !== null) place(sel, x.dataset.box); }));
}

// ---- on to Robot Farm -------------------------------------------------------------------------------------------------------------------------
async function stepFarewell(thanked = false) {
  sky.step = 'farewell'; MD.close(); document.querySelector('.band').classList.remove('bookband'); ringsOn = false; circling = false; signEl.hidden = true;
  applyLook(s, lookStreet, { centre: [-60, -30] });
  // From among the people craft are drawn at size 1 (DIRECTION.md section 5). The drones that land on a pad where the family stands are taken out of
  // this picture, and the one tree of the Hill Top green that stands between the camera and the family is hidden (QUESTIONS.md, 8)
  for (const cr of CRAFT) { if (Math.hypot(cr.b[0] + 58, cr.b[2] + 34) < 6) { cr.gone = true; cr.c.dispose(); for (let i = 0; i < BEADS; i++) { dummy.scale.setScalar(0.0001); dummy.updateMatrix(); trail.setMatrixAt(CRAFT.indexOf(cr) * BEADS + i, dummy.matrix); } } else cr.c.group.scale.setScalar(1); }
  for (const e of EMG) e.group.scale.setScalar(1); beadK = 0.42; if (glows) for (const o of glows.objs) o.visible = false;
  // the line of the first flight is drawn for the high view; from among the people it would pass the camera as a thick bar, so it is hidden here (QUESTIONS.md, 16)
  if (lineTube) lineTube.visible = false;
  // Since the town's upgrade, the tower's turning beam reaches the Hill Top green and sweeps through this camera as a white bar, and the pale cone
  // over the family's pad washes the family out. Both are taken out of this picture only (QUESTIONS.md, 28)
  town.group.traverse((o) => { if (o.isMesh && o.material && o.material.blending === THREE.AdditiveBlending && o.geometry && (o.geometry.type === 'ConeGeometry' || (o.geometry.type === 'CylinderGeometry' && o.parent && Math.hypot(o.parent.position.x + 58, o.parent.position.z + 34) < 8))) o.userData.cut = true; });
  { const cut = []; town.group.traverse((o) => { if (o.userData.cut) cut.push(o); }); cut.forEach((o) => o.removeFromParent()); }
  // The white flagpole of the Hill Top green stands three units in front of this camera and split the picture from top to bottom. It is merged
  // into the town's baked blocks, so its corners are folded away in this picture only; its pennant is hidden with it (QUESTIONS.md, 28)
  town.group.traverse((o) => { if (!o.isMesh || o.isInstancedMesh || !o.parent || o.parent.name !== 'district-static' || !o.geometry || !o.geometry.attributes.position) return;
    const pa = o.geometry.attributes.position, v = new THREE.Vector3(); let hit = false; o.updateMatrixWorld();
    for (let i = 0; i < pa.count; i++) { v.fromBufferAttribute(pa, i).applyMatrix4(o.matrixWorld); if (v.x > -51.85 && v.x < -51.35 && v.z > -38.85 && v.z < -38.35 && v.y > 8.95 && v.y < 17.35) { pa.setXYZ(i, pa.getX(i), -50, pa.getZ(i)); hit = true; } }
    if (hit) { pa.needsUpdate = true; o.geometry.computeBoundingSphere(); } });
  town.group.traverse((o) => { if (o.type === 'Group' && Math.abs(o.position.x + 51.6) < 0.05 && Math.abs(o.position.y - 16.4) < 0.05 && Math.abs(o.position.z + 38.6) < 0.05) o.visible = false; });
  if (town.hillTree) town.hillTree.visible = false;
  else for (const o of town.group.children) if (o.type === 'Group' && Math.hypot(o.position.x + 52.6, o.position.z + 37.4) < 0.5 && Math.abs(o.position.y - 9) < 0.5) o.visible = false;
  // the family on the Hill Top green, seen from behind, with the grandmother beside them, all looking south-west. The child stands at the place nearest
  // the camera, so that a grown-up does not hide the child (QUESTIONS.md, 9)
  const SW = -Math.PI / 4, fam = [child(s.g, { ...FAMILY[0], pack: '#ffd257' }, { at: [-56.4, 9, -34.6], heading: SW }), child(s.g, FAMILY[1], { at: [-58, 9, -34], heading: SW }), child(s.g, FAMILY[2], { at: [-59.4, 9, -34.8], heading: SW })];
  const gran = town.people.grandmother; if (gran) gran.set(-61.2, 9, -35.6, SW);
  // the independent review: two of them are turned to the side, so that the camera sees their faces in profile looking up at the sky, the parent
  // towards the child and the grandmother towards the family
  fam[1].set(-58, 9, -34, SW - Math.PI / 2).lookUp(true); if (gran) { gran.set(-61.2, 9, -35.6, SW + Math.PI / 2); if (gran.lookUp) gran.lookUp(true); }
  // the drone of the child's colour with its box of seeds, on the grass in front of them and a little to the left as the camera sees it, so that nobody hides it
  const d = drone(s.g, { colour: E.colour, size: 1 }), D0 = [-59.5, 10.1, -29.5]; d.set(...D0, SW);
  // The family is seen from behind at night, so a warm lamp light from the camera's side falls on their backs and raised arms (QUESTIONS.md, 20)
  const lamp = new THREE.PointLight('#ffd9a8', 70, 20, 2); lamp.position.set(-57, 14, -38); s.g.add(lamp);
  // B6 (3): the drone's light, which stays the same size on the page as the drone grows small, and becomes one more star; it is round, and twice
  // its first size with a larger soft glow (the director's decision, QUESTIONS.md, 29)
  const starG = new THREE.BufferGeometry(); starG.setAttribute('position', new THREE.BufferAttribute(new Float32Array(3), 3));
  const starM = new THREE.PointsMaterial({ color: new THREE.Color('#fff4dc').multiplyScalar(1.6), size: 12, sizeAttenuation: false, fog: false, transparent: true, opacity: 0, depthWrite: false, map: (() => { const c = document.createElement('canvas'); c.width = c.height = 32; const x = c.getContext('2d'), gr = x.createRadialGradient(16, 16, 0, 16, 16, 16); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.55, 'rgba(255,255,255,1)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = gr; x.fillRect(0, 0, 32, 32); return new THREE.CanvasTexture(c); })() }), star = new THREE.Points(starG, starM); star.frustumCulled = false; s.g.add(star);
  const haloM = new THREE.PointsMaterial({ color: '#ffe7b0', size: 44, sizeAttenuation: false, fog: false, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, map: (() => { const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'), gr = x.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, 'rgba(255,255,255,0.9)'); gr.addColorStop(0.35, 'rgba(255,255,255,0.25)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = gr; x.fillRect(0, 0, 64, 64); return new THREE.CanvasTexture(c); })() }), halo = new THREE.Points(starG, haloM); halo.frustumCulled = false; s.g.add(halo);
  let ownTick = null; const people = [...fam, gran].filter(Boolean); let lift = 0, liftTo = 0, flying = false, starOn = 0, droneHum = null;
  const prevTick = s.tick; s.tick = (t, dt) => { prevTick(t, dt); for (const p of fam) p.tick(t); d.tick(t); if (ownTick) ownTick(dt);
    // B2.2: the drone lifts 0.3 units while the pointer rests on its ring
    if (!flying) { lift += (liftTo - lift) * Math.min(1, dt * 10); d.set(D0[0], D0[1] + lift, D0[2], SW); }
    if (starOn) { starM.opacity = starOn * (0.82 + 0.18 * Math.sin(t * 5.3) * Math.sin(t * 2.1)); haloM.opacity = starOn * (0.55 + 0.2 * Math.sin(t * 1.7)); } };
  ui({ step: 'On to Robot Farm', say: [...(thanked ? [MD.W.thanks] : []), 'The farm robots at Robot Farm have asked for help. They need to learn what a ripe tomato looks like. Click your drone to send them a box of seeds.'], tray: [] }); soft();
  counts.longestWait = Math.max(counts.longestWait, 2.5);
  mode = 'glide'; lean = null;
  // the independent review: the camera is a little closer to the family than the brief's, so that they are about 120 pixels tall
  await glide({ eye: [-50.4, 12.1, -38.6], at: [-90, 9, 0], fov: 50 }, 2.5);
  base = [...s.eye]; idle = 0; mode = 'still';
  // the drone's yellow ring
  const ring = document.createElement('button'); ring.className = 'ring big'; ring.dataset.pressShine = 'no'; ring.dataset.k = 'drone'; ring.setAttribute('aria-label', 'Your drone'); ov.append(ring);
  ring.onpointerenter = () => { liftTo = 0.3; }; ring.onpointerleave = () => { liftTo = 0; };
  let gone = false, ended = false; lastFlight = false;
  // the engagement round, SR-4: the last flight is the child's. The drone follows the pointer over the hills with the flight of the Drone Playground (its lean included) for up to 15 seconds;
  // while the mouse button is held, seeds fall from it in the fleet's colour. After that, or when the pointer has not moved for 4 seconds, it flies away by itself. Nothing is counted
  setSpeed(SPEED); const FL = makeFlight({ town, tell: () => {}, onNear: () => {}, onStep: () => {} }), W = FL.weight, bursts = makeBursts(THREE, s.g, { max: 400 }), PT = { x: 0, y: 0, t: 0, held: false }, own = { on: false, t: 0, acc: 0, seed: 9, seeds: 0, done: null };
  bursts.mesh.material.emissive.set(COL); bursts.mesh.material.emissiveIntensity = 0.8;   // the seeds shine a little, or nobody would see them against the night
  const DEEP = 24, ray = new THREE.Vector3(), fwd = new THREE.Vector3(), seen = (e) => { const r = view.getBoundingClientRect(), x = ((e.clientX - r.left) / r.width) * 2 - 1, y = 1 - ((e.clientY - r.top) / r.height) * 2; if (Math.abs(x) > 1 || Math.abs(y) > 1) return; if (Math.hypot(e.clientX - PT.px, e.clientY - PT.py) >= 1 || PT.px === undefined) { PT.t = 0; PT.px = e.clientX; PT.py = e.clientY; } PT.x = x; PT.y = y; };
  view.addEventListener('pointermove', seen); view.addEventListener('pointerdown', (e) => { if (e.button === 0 && own.on) { PT.held = true; seen(e); } }); for (const ev of ['pointerup', 'pointercancel', 'blur']) addEventListener(ev, () => { PT.held = false; });
  // the point the pointer shows, on a sheet of air 24 units in front of the camera, never below the top of the grass
  const pointAt = () => { ray.set(PT.x, PT.y, 0.5).unproject(cam).sub(cam.position).normalize(); cam.getWorldDirection(fwd); const k = DEEP / ray.dot(fwd), p = [0, 1, 2].map((i) => cam.position.getComponent(i) + ray.getComponent(i) * k); p[1] = Math.max(8, Math.min(26, p[1])); return p; };
  function ownFlight(dt) { bursts.tick(dt); if (!own.on) return; dt = Math.min(dt, 0.25) * SPEED; own.t += dt; PT.t += dt; own.seed += dt; own.acc += dt; const F = FL.F, p = pointAt();
    F.auto = { pts: [p], i: 0, slow: Math.hypot(p[0] - F.x, p[1] - F.y, p[2] - F.z) < 5 }; while (own.acc >= 1 / 60) { FL.flyStep(1 / 60); own.acc -= 1 / 60; }
    d.set(F.x, F.y, F.z, F.h); d.setTilt(F.pitch, F.roll); starG.attributes.position.array.set([F.x, F.y + 0.25, F.z]); starG.attributes.position.needsUpdate = true; if (droneHum) droneHum.near(0.75);
    if (PT.held && own.seed >= 0.3) { own.seed = 0; own.seeds++; const at = new THREE.Vector3(F.x, F.y - 0.6, F.z); bursts.burst('leaves', at, { size: 'l', dir: [0, -1, 0], colour: COL, unit: unitFor(cam, at, view) }); }
    if (own.t >= 15 || PT.t >= 4) { own.on = false; own.done(); } }
  sky.own = () => ({ on: own.on, t: +own.t.toFixed(2), still: +PT.t.toFixed(2), seeds: own.seeds, at: [d.x, d.y, d.z].map((v) => +v.toFixed(1)), weight: W.now(), bursts: bursts.alive() });   // for checking only
  const end = () => { if (ended) return; ended = true; BK.write({ done: true }); try { if (framed) window.parent.postMessage({ skyRoutes: 'end', part: '6-closing' }, '*'); } catch (e) { /* played by itself */ } };
  const follow = () => { if (gone || !ring.isConnected) return; const q = toPage([d.x, d.y + 0.4, d.z]); ring.style.left = `${q.x}px`; ring.style.top = `${q.y}px`; requestAnimationFrame(follow); }; follow();
  const NOSE = 8 * Math.PI / 180; ring.onclick = async () => {
    // B2.1: the note, the drone swells and settles, a ring of sparks opens from it, and the camera leans towards it (B1.3)
    lastFlight = true; beep(700); sparks(ov, parseFloat(ring.style.left), parseFloat(ring.style.top), COL); ring.remove(); leanTo(D0); counts.longestWait = Math.max(counts.longestWait, 6);
    tw(0.18, (k) => { d.group.scale.setScalar(1 + 0.15 * Math.sin(Math.min(1, k) * Math.PI)); });
    for (const p of people) if (p.wave) p.wave(6.5);
    droneHum = SS.hum('drone');
    const last = framed && NEXT ? btn(NEXT, 'sun', () => { counts.moveOn++; end(); try { window.parent.postMessage({ skyRoutes: 'next', part: '6-closing' }, '*'); } catch (e) { /* played by itself */ } })
      : btn('Play again', 'sun', () => { counts.moveOn++; location.reload(); });
    says('Your drone follows your mouse. Hold the mouse button to drop seeds from it.');   // W-R-SR-1, docs/redesign/engagement/review/WORDS-WRITTEN.md. The band is empty again once the drone flies away
    setTray([last]); soft(['say', 'tray']);
    // it rises, then flies away to the south-west towards the far lights, growing small, in 6 seconds; its light becomes one more star in the sky above Robot Farm
    const P0 = [D0[0], 15, D0[2]], P2 = [-160, 36, 74]; flying = true; const up = lift; ownTick = ownFlight;
    await tw(1.2, (k) => { d.set(D0[0], D0[1] + up + (P0[1] - D0[1] - up) * ease(k), D0[2], SW); d.setTilt(0, 0); });
    Object.assign(FL.F, { x: P0[0], y: P0[1], z: P0[2], h: SW, phase: 'fly' }); W.begin(7); PT.t = 0; own.on = true; await new Promise((ok) => { own.done = ok; }); says([]);   // the child flies it
    const F = FL.F, P1 = [F.x, F.y, F.z], h1 = F.h, turnBy = Math.atan2(Math.sin(SW - h1), Math.cos(SW - h1)), p1 = F.pitch, r1 = F.roll; for (const p of people) if (p.wave) p.wave(5);
    tw(4.8, (q) => { const k = 0.2 + 0.8 * q, f = q * q * (3 - 2 * q) * 0.35 + q * 0.65, p = P1.map((v, i) => v + (P2[i] - v) * f), e = ease(Math.min(1, q * 4));
      d.set(p[0], p[1], p[2], h1 + turnBy * e); d.setTilt(p1 + (NOSE - p1) * e, r1 * (1 - e)); sky.droneAt = p; starG.attributes.position.array.set([p[0], p[1] + 0.25, p[2]]); starG.attributes.position.needsUpdate = true;
      starOn = Math.min(1, Math.max(0, (k - 0.25) / 0.5)); if (droneHum) droneHum.near(Math.max(0, 1 - k * 1.4) * 0.9);
      if (k >= 1) { gone = true; lastFlight = false; d.group.visible = false; starOn = 1; if (droneHum) droneHum.stop(); says('Well done, sky planner. Sky Routes is flying by your rules.'); soft(['say']); jingle(); end(); sky.step = 'end';
        // and the lights of Robot Farm come on one after another, as if in answer
        answer.forEach(([m, c, glow], j) => setTimeout(() => { m.color.copy(c); if (glow) glow.visible = true; if (j === answer.length - 1) beep(990, 0.12, 'sine', 0.035); }, (700 + j * 150) / SPEED)); } });
  };
  sky.step = 'farewell';
}

// ---- the click revision (7 Dec 2026): what can be pressed waits with the shared effects; a ring not yet opened is the next press ----
skyPress({ title: SEG === 'farewell' ? '' : 'Your Rule Book', press: '.ring, .wcard, .dbox.hot, .dq-card:not(.is-empty), .dq-ans', next: '.ring:not(.seen)',
  off: (el) => (lastFlight && !!el.closest('.tray')) || el.classList.contains('placed') || el.classList.contains('gone') || el.classList.contains('drag') || (el.classList.contains('dbox') && !el.classList.contains('hot'))
    || ['is-other', 'is-off', 'is-meant'].some((c) => el.classList.contains(c)) });

// ---- the start and the address --------------------------------------------------------------------------------------------------------------
const at = QS.get('at') || (SEG === 'farewell' ? 'farewell' : null);
if (at !== 'farewell') stepNight();
if (at === 'book' || at === 'debrief') stepBook();
else if (at === 'q1' || at === 'q2' || at === 'q3') stepQuestions(+at[1] - 1);
else if (at === 'who') stepWho();
else if (at === 'farewell') stepFarewell();
