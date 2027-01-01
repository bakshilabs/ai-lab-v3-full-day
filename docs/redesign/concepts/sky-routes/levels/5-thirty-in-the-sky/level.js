// Thirty in the Sky (Sky Routes, step 5), built exactly from BRIEF.md on the shared town and the level kit. Every word on the page is a placeholder
// copied from the brief. What goes wrong comes only from the table of the day in model.js; this file only shows it.
// Small choices that the brief did not make are listed in QUESTIONS.md.
import { $, ui, btn, says, setStep, setPlace, esc } from '../../../level-kit/shell.js';
import { skyPress } from '../../press/press.js';
import { glass as discoveryGlass, found } from '../../../discovery/discovery.js';
import { DISCOVERIES } from '../../district/discoveries.js';
import { speakable } from '../../../explorer/speak.js';
import { heldBreath, bright, music } from '../../district/tune.js';
import { unitFor } from '../../../engage/base.js';
import { breath, after } from '../../../engage/breath.js';
import { makeBursts } from '../../../engage/burst.js';
import { wave as lightWave } from '../../../engage/wave.js';
import { THREE, newScene, setScene, start, tw, glide, plate, hitBox, QS, SPEED, cam, ease, fit } from '../../../level-kit/stage.js';
import { B, group, familyGroup } from '../../../level-kit/blocks.js';
import { chime, beep } from '../../../level-kit/sound.js';
import { buildDistrict, districtLook, applyLook } from '../../district/district.js';
import { drone, emergencyDrone, taxi, noFly, crew, nurse, baker, fleetColour } from '../../district/craft.js';
import { findWay } from '../../district/routes.js';
import { groundAt, SITES, POINTS, PLACES, toSquare, kindAt } from '../../district/layout.js';
import { alert as ping, whoosh, urgent, flap, thud, hum, wind as windSound, ambience } from '../../district/sky-sound.js';
import * as Mo from './model.js';

setPlace({ number: 3, town: 'Sky Routes', level: 'Thirty in the Sky' });
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const lerp3 = (p, q, k) => [p[0] + (q[0] - p[0]) * k, p[1] + (q[1] - p[1]) * k, p[2] + (q[2] - p[2]) * k];
const flat2 = (p, x, z) => (p[0] - x) ** 2 + (p[2] - z) ** 2;
const win = (u, a, b, r) => ease(clamp((u - a) / r)) * (1 - ease(clamp((u - b) / r)));   // 0 before a, 1 from a + r to b, 0 again after b + r
const PARTS = Mo.PART_NAMES, NEXT = { morning: 'afternoon', afternoon: 'evening' };

// ---- the record and the rules ----------------------------------------------------------------------------------------------------------
const rec = Mo.readRecord();
const R = Mo.startRules(rec);
for (const k of Mo.SURPRISE) { const v = QS.get(k); if (v && Mo.CARDS[k].choices.some(([c]) => c === v)) R[k] = v; }   // ?rush=groups and so on, for checking only
const shownCount = {};   // the number each count shows, for rolling (B2.6)
const counts = { moveOn: 0, decisions: 0, longestWait: 0, firstAction: null };
let pauseTag = null;   // the craft whose sign is open while the day is paused (see "Pause" below)
const S = { step: 'morning', pads: [...rec.pads], part: null, run: null, u: 0, clock: 480, running: false, busy: false, holdAt: QS.get('hold') ? +QS.get('hold') : null, heldAt: -1, heldMs: 0,
  runs: { morning: [], afternoon: [], evening: [] }, paused: false, pausedAt: 0, pausedMs: 0, shown: {}, restored: {}, flow: null, seenDay: false, first: null, totalRuns: 0, saidFaster: false, boardOpen: false, page: {}, h: -1, mi: -1 };

// ---- the town, seen from high up ---------------------------------------------------------------------------------------------------------
let lookT = 8, look = districtLook({ time: 8, view: 'high' });
const s = newScene(110, { haze: look.haze, skies: look.skies });
applyLook(s, look, { centre: [-3, -3], half: 110 });
// no glow by day, so that the thirty craft read as separate crisp lights over a clear town; the glow comes back as the evening darkens
function dayBloom(night) { return 0.06 + 0.5 * clamp((night - 0.25) / 0.75); }
s.bloom = dayBloom(look.night);
const town = buildDistrict(s.g, { hour: 8, minute: 0, night: look.night, pads: S.pads, colour: rec.colour });
const CEN = [-3, 6, -3];
const thetaOf = (cm) => (cm <= 720 ? (cm - 480) / 240 * Math.PI / 2 : cm <= 960 ? Math.PI / 2 + (cm - 720) / 240 * Math.PI / 2 : Math.PI + (cm - 960) / 180 * Math.PI / 2);
// the brief puts the eye 150 out and 95 up; it is brought in to 104 out and 66 up (the same angle), so that the town fills the width of the picture (QUESTIONS.md 36)
const CAM_R = 104, CAM_H = 66;
const atOf = (th) => [CEN[0] - 14 * Math.sin(th), CEN[1], CEN[2] - 14 * Math.cos(th)];   // it looks 14 units past the centre, so that the far side of the town and its pins stay inside the picture
let theta = 0; const setTheta = (th) => { theta = th; s.eye = [CEN[0] + CAM_R * Math.sin(th), CAM_H, CEN[2] + CAM_R * Math.cos(th)]; s.at = atOf(th); };
Object.assign(s, { at: CEN, fov: 40, still: true }); setTheta(0);

// the child's no-fly zones, as faint red glass
const glass = new Map();
function updateGlass() { const want = new Set(Mo.closedCells(R).map(([i, j]) => `${i},${j}`));
  for (const [k, g] of glass) if (!want.has(k)) { g.dispose(); glass.delete(k); }
  for (const k of want) if (!glass.has(k)) glass.set(k, noFly(s.g, k.split(',').map(Number), { faint: true })); }
updateGlass();

// ---- the thirty craft -------------------------------------------------------------------------------------------------------------------------
const LAUNCH = [[35.6, -9], [39, -9], [42.4, -9], [35.6, -5.6], [39, -5.6], [42.4, -5.6]];          // the six circles on the Depot roof
const HOSP = { 13: [-61.5, -11.5], 14: [-57, -11.5], 15: [-52.5, -11.5], 16: [-61.5, -6.5], 29: [-57, -6.5], 30: [-52.5, -6.5] };   // a 3 by 2 grid on the hospital roof
const PTS17 = [[-12, -48], [6, -36], [60, -18], [66, -3]];
const RING4 = [[-3.8, 0], [3.8, 0], [0, -3.8], [0, 3.8]];                                              // four places round each pad
const STOPSLOT = { 21: ['west', 0], 22: ['west', -7], 23: ['lakeside', 0], 24: ['lakeside', -7], 25: ['oldTown', 0], 26: ['oldTown', -7] };
const padAt = (p) => SITES[S.pads[p] - 1].at;
const slot = (name, dx) => { const p = POINTS.stops[name]; return [p[0] + dx, p[1], p[2]]; };
// the two ends of a craft's way: [A, B]. A is where it goes out from; it starts the day at B
function ends(c) { const k = c.k, [lx, lz] = LAUNCH[k % 6], L = [lx, 5, lz];
  if (k <= 12) { const p = padAt(c.padIdx), [dx, dz] = RING4[(k - 1) % 4]; return [L, [p[0] + dx, p[1], p[2] + dz]]; }
  if (k <= 16) { const [x, z] = HOSP[k]; return [L, [x, 15, z]]; }
  if (k <= 20) { const [x, z] = PTS17[k - 17]; return [L, [x, groundAt(x, z), z]]; }
  if (k <= 26) return [L, slot(...STOPSLOT[k])];
  if (k === 27) return [slot('west', 7), slot('oldTown', 7)];
  return [slot('lakeside', -14), slot('oldTown', -14)]; }

const FCOL = new THREE.Color(fleetColour(rec.colour));
const C = [];
for (let k = 1; k <= 30; k++) {
  const kind = k <= 20 ? 'drone' : k <= 28 ? 'taxi' : 'em';
  // high: the shared town draws a craft for a high camera 1.6 times its size, with a bright light of the fleet's colour and a glowing trail (DIRECTOR-AFTER-REVIEW.md, point 3)
  const cr = kind === 'drone' ? drone(s.g, { colour: rec.colour, size: 2.5, high: true }) : kind === 'taxi' ? taxi(s.g, { colour: rec.colour, size: 2.5, high: true }) : emergencyDrone(s.g, { size: 2.5, high: true });
  const shadow = s.g.children[s.g.children.length - 1];
  const c = { k, kind, cr, shadow, tau: 0, delay: k <= 20 ? 0.4 * k : k <= 28 ? 0.4 * (k - 20) : 0, v: kind === 'taxi' ? 3.5 : 4.5, padIdx: k <= 12 ? Math.floor((k - 1) / 4) : -1,
    hd: 0, off: [0, 0, 0], offT: 0, offD: 1, st: null, shown: null, ovW: 0, wobbleTill: 0, base: cr.group.scale.x, swell: 1 };
  c.halo = []; if (kind === 'em') cr.body.traverse((o) => { if (o.isSprite && o.scale.x > 3) c.halo.push(o); });   // the emergency drone's dusk halo, made smaller only while the camera is beside it on the hospital roof
  if (cr.trail) cr.trail(true, 24);   // the shared town's trail of the fleet's colour: thin and plain by day, glowing at dusk; 24 of the 30 units the town allows (QUESTIONS.md 42, 49)
  c.pick = hitBox(s, cr.group, 0, -0.9, 0, 3.2, 2.6, 3.2, () => !S.boardOpen && S.step !== 'end', () => clickCraft(c));
  C.push(c);
}
const byK = (k) => C[k - 1], d17 = byK(17), d29 = byK(29);
// the flickering orange light of Drone 17's broken sensor
const sensorLight = B(d17.cr.body, 0, 0, 0.55, 0.55, 0.56, 0.34, '#ff8a2a', { mat: new THREE.MeshBasicMaterial({ color: new THREE.Color('#ff8a2a').multiplyScalar(2.6) }), shadow: false }); sensorLight.visible = false;

const leg = (P0, P1, h, closed) => { const w = findWay([P0[0], h, P0[2]], [P1[0], h, P1[2]], closed), mids = w ? w.points : [[P0[0], h, P0[2]], [P1[0], h, P1[2]]], pts = [P0, ...mids, P1], cum = [0];
  for (let i = 1; i < pts.length; i++) cum.push(cum[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1], pts[i][2] - pts[i - 1][2])); return { pts, cum, len: cum[cum.length - 1] }; };
const along = (L, d) => { d = clamp(d, 0, L.len); let i = 1; while (i < L.pts.length - 1 && L.cum[i] < d) i++; const a = L.pts[i - 1], b = L.pts[i], seg = L.cum[i] - L.cum[i - 1]; return lerp3(a, b, seg ? (d - L.cum[i - 1]) / seg : 1); };
// every craft's two legs, by the rules as they stand: "going out low, coming back high" is 18 out and 26 back; one height is 22 both ways
function computeRoutes() { const closed = Mo.closedCells(R), hBack = R.heights === 1 ? 22 : 26, hOut = R.heights === 1 ? 22 : 18;
  for (const c of C) { if (c.kind === 'em') continue; const [A, Bp] = ends(c); c.A = A; c.B = Bp; c.legs = [leg(Bp, A, hBack, closed), leg(A, Bp, hOut, closed)]; c.durs = [c.legs[0].len / c.v, 3, c.legs[1].len / c.v, 3]; c.T = c.durs.reduce((a, b) => a + b, 0); } }
function cyclePos(c) { let t = ((c.tau % c.T) + c.T) % c.T; const [d1, s1, d2] = c.durs;
  if (t < d1) return along(c.legs[0], t * c.v); t -= d1; if (t < s1) return c.A; t -= s1; if (t < d2) return along(c.legs[1], t * c.v); return c.B; }
// the emergency drone's flight from the hospital to Old Town, by the clock (see QUESTIONS.md)
const E29 = leg([...[HOSP[29][0], 15, HOSP[29][1]]], [36, 0, 33], 22, []);
const E29L = leg([HOSP[29][0], 15, HOSP[29][1]], [36, 0, 33], 22, []);
const E29P = { pts: [[HOSP[29][0], 15, HOSP[29][1]], [-57, 22, -9], [36, 22, 27], [36, 0, 33]] }; E29P.cum = [0]; for (let i = 1; i < 4; i++) E29P.cum.push(E29P.cum[i - 1] + Math.hypot(...E29P.pts[i].map((v, j) => v - E29P.pts[i - 1][j]))); E29P.len = E29P.cum[3];
const E29HALF = (() => { const a = E29P.pts[1], b = E29P.pts[2], t = clamp(((-10 - a[0]) * (b[0] - a[0]) + (9 - a[2]) * (b[2] - a[2])) / ((b[0] - a[0]) ** 2 + (b[2] - a[2]) ** 2)); return (E29P.cum[1] + t * (E29P.cum[2] - E29P.cum[1])) / E29P.len; })();
void E29; void E29L;
function e29Frac(cm, way) { if (cm < 1050) return 0;
  if (way === 'none') return cm < 1056 ? E29HALF * (cm - 1050) / 6 : cm < 1070 ? E29HALF : Math.min(1, E29HALF + (1 - E29HALF) * (cm - 1070) / 6);
  if (way === 'narrow') return Math.min(1, (cm - 1050) / 20);
  return Math.min(1, (cm - 1050) / 12); }
const e29Pos = () => (S.part === 'evening' && S.run ? along(E29P, e29Frac(S.clock, S.run.rules.way) * E29P.len) : [HOSP[29][0], 15, HOSP[29][1]]);
// the cleared path of "Wide path": a pale band from the emergency drone to Old Town, which closes behind it
const band = new THREE.Mesh(new THREE.BoxGeometry(1, 0.15, 1), new THREE.MeshBasicMaterial({ color: '#ffd0d0', transparent: true, opacity: 0.38, depthWrite: false })); band.visible = false; s.g.add(band);

// ---- the things the day brings ---------------------------------------------------------------------------------------------------------------
const pile = group(s.g, 39, 5, -13); for (const [x, z, y] of [[-1.7, -0.8, 0], [0, -0.8, 0], [1.7, -0.8, 0], [-1.7, 0.9, 0], [0, 0.9, 0], [1.7, 0.9, 0], [-0.85, 0, 1.6], [0.85, 0, 1.6], [0, -0.1, 3.2]]) { B(pile, x, z, 1.5, 1.5, y, 1.5, '#c9a36b'); B(pile, x, z, 1.52, 0.22, y + 1.5, 0.04, '#9b7a4a', { shadow: false }); } pile.visible = false;
const marketSign = plate(s, 'Market day: lots of parcels at once', [39, 11, -13], 'note'); marketSign.hide = true;
const repair = group(s.g, 0, 0, 0); for (const [x, z] of [[-2.6, -2.6], [2.6, -2.6], [2.6, 2.6], [-2.6, 2.6]]) { B(repair, x, z, 0.8, 0.8, 0, 1.0, '#ff8a2a'); B(repair, x, z, 0.84, 0.84, 0.45, 0.18, '#fbfbf6', { shadow: false }); } repair.visible = false;
const repairCrew = [crew(repair, { at: [-1, 0.3, 0.6], heading: 0.4 }).setArms(['fwd', 'down']), crew(repair, { at: [1.1, 0.3, -0.5], heading: -2.4 }).setArms(['down', 'fwd'])];
const repairSign = plate(s, 'Closed for repair', [0, 0, 0], 'note'); repairSign.hide = true;
const sensorSign = plate(s, 'Drone 17: sensor broken', [0, 0, 0], 'note'); sensorSign.hide = true;
const walkerPad = crew(s.g, { at: [0, -50, 0] }), walker17 = crew(s.g, { at: [0, -50, 0] });
B(walkerPad.group, 0, 0.75, 0.8, 0.6, 0.95, 0.6, '#c9a36b');   // the parcel the walker carries across
walkerPad.group.visible = walker17.group.visible = false;
// trees and the windsock, for the strong wind
const trees = []; town.group.traverse((m) => { if (m.userData && m.userData.tree) { m.userData.z0 = m.rotation.z; trees.push(m); } });   // the shared town marks each tree inside the plot
let sock = null; town.group.traverse((o) => { if (o.userData && o.userData.sock) sock = o.userData.sock; }); const sockY = sock ? sock.rotation.y : 0;
const streaks = document.createElement('div'); streaks.className = 'streaks'; streaks.hidden = true; for (let k = 0; k < 18; k++) { const i = document.createElement('i'); i.style.top = `${6 + k * 5.2 + (k * 37 % 7)}%`; i.style.left = `${(k * 53) % 40}%`; i.style.animationDelay = `${-((k * 0.37) % 1.1).toFixed(2)}s`; streaks.append(i); }
const windSign = document.createElement('div'); windSign.className = 'windsign'; windSign.textContent = 'Strong wind'; windSign.hidden = true;
$('view').append(streaks, windSign);
let family = null;

// everyone in the town who can cover their ears, with the arms they go back to afterwards
const ARMS = new Map([[town.people.teacher, ['down', 'fwd']], [town.people.pilot, ['down', 'up']], [town.people.grandmother, ['up', 'down']], [town.people.baker, ['fwd', 'down']], [town.people.crew[0], ['fwd', 'fwd']], [repairCrew[0], ['fwd', 'down']], [repairCrew[1], ['down', 'fwd']]]);
const hearers = () => [...Object.values(town.people).flat(), ...town.children, ...repairCrew, walkerPad, walker17];

// ---- the day, played as parts ----------------------------------------------------------------------------------------------------------------
const snapRules = () => ({ zones: { ...R.zones }, extra: R.extra, gap: R.gap, heights: R.heights, way: R.way, rush: R.rush, wind: R.wind, pad: R.pad, sensor: R.sensor });
// the place where a craft is drawn, before anything is steered to an event
function basePos(c) { if (c.k === 29) return e29Pos(); if (c.k === 30) return [HOSP[30][0], 15, HOSP[30][1]]; return cyclePos(c); }
// what the rules of the part make a craft do in place of its way, and how much: [position, weight]
function override(c) { const run = S.run; if (!run || S.part !== run.part || c.kind === 'em') return null; const u = S.u, r = run.rules;
  if (run.part === 'afternoon') {
    if (r.wind === 'land') { const w = win(u, 0, 2.5, 0.5); if (w > 0) return [c.groundSpot, w]; }
    if (c.padIdx === run.closedIdx && r.pad !== 'none' + 'x') { const w = win(u, 4.6, 7.5, 0.4); if (w > 0) {
      if (r.pad === 'none' || r.pad === 'wait') { const p = padAt(run.closedIdx), a = u * 0.9 + (c.k - 1) % 4 * Math.PI / 2; return [[p[0] + Math.cos(a) * 6, p[1] + 10, p[2] + Math.sin(a) * 6], w]; }
      return [c.awaySpot, w]; } } }
  if (run.part === 'evening' && c.k === 17) {
    if (r.sensor === 'land') return [c.landSpot, ease(clamp(u / 1.2))];
    if (r.sensor === 'hover') return [[0, 22, -5], win(u, 0, 10 / 3, 0.6)]; }
  return null; }
function rate(c, u) { const run = S.run; if (c.kind === 'em') return 0; const r = run.rules;
  if (run.part === 'afternoon') { if (u < 2.5 && r.wind === 'land') return 0; if (u < 2.5 && r.wind === 'slow') return 0.5; if (c.padIdx === run.closedIdx && u >= 4.6 && u < 8) return 0; }
  if (run.part === 'evening') { if (c.k === 17 && (r.sensor === 'land' || (r.sensor === 'hover' && u < 10 / 3 + 0.3))) return 0;
    const cm = 960 + u * 18; if (r.way === 'whole' && cm >= 1050 && cm < 1062 && c.k !== 29) return 0; }
  return 1; }
// called at the start of a part: where each craft would land in the strong wind, where the closed pad's drones go, where Drone 17 lands
function prepPart(run) { const r = run.rules;
  for (const c of C) { if (c.kind === 'em') continue; const p = cyclePos(c); c.groundSpot = flat2(p, c.A[0], c.A[2]) < flat2(p, c.B[0], c.B[2]) ? c.A : c.B; }
  if (run.part === 'afternoon') { const cp = padAt(run.closedIdx), others = [0, 1, 2].filter((i) => i !== run.closedIdx).map((i) => padAt(i)), L = [39, 5, -9];
    const near = [...others, L].sort((a, b) => flat2(a, cp[0], cp[2]) - flat2(b, cp[0], cp[2]))[0]; run.nearPad = near;
    C.filter((c) => c.padIdx === run.closedIdx).forEach((c, n) => { const D = [[-5.4, -5.4], [5.4, -5.4], [5.4, 5.4], [-5.4, 5.4]][n];
      c.awaySpot = r.pad === 'depot' ? [LAUNCH[n][0], 5, LAUNCH[n][1]] : near === L ? [LAUNCH[n + 2][0], 5, LAUNCH[n + 2][1]] : [near[0] + D[0], near[1], near[2] + D[1]]; }); }
  if (run.part === 'evening') { const p = cyclePos(d17); d17.landSpot = [0, 1, 2].map(padAt).sort((a, b) => flat2(a, p[0], p[2]) - flat2(b, p[0], p[2]))[0]; } }

// a craft that is moved suddenly (a new way, a moved pad, a new part) glides there instead of jumping
function smooth(sec = 1) { const now = performance.now(); for (const c of C) { if (!c.shown) continue; const p = place(c, true); c.off = [c.shown[0] - p[0], c.shown[1] - p[1], c.shown[2] - p[2]]; c.offT = now; c.offD = sec * 1000 / SPEED; } }
// where a craft is drawn now
function place(c, noOff = false) { let p = basePos(c); const o = override(c); c.ovW = o ? o[1] : 0; if (o) p = lerp3(p, o[0], o[1]);
  const st = c.st, u = S.u; if (st && S.run && st.run === S.run) { if (u >= st.u0 && u < st.tE) { const a = ease(clamp((u - st.u0) / (st.tE - st.u0))); p = st.prev ? lerp3(st.prev, st.target, a) : lerp3(p, st.target, a); }
    else if (u >= st.tE && u < st.hE) p = st.target; else if (u >= st.hE && u < st.rE) p = lerp3(st.target, p, ease((u - st.hE) / (st.rE - st.hE))); }
  if (!noOff) { const k = 1 - ease(clamp(((S.paused ? S.pausedAt : performance.now()) - c.offT) / c.offD)); if (k > 0) p = [p[0] + c.off[0] * k, p[1] + c.off[1] * k, p[2] + c.off[2] * k]; }
  if (S.step === 'end' && c.loop) p = lerp3(p, endLoop(c.loop), ease(clamp((performance.now() - S.endT0) / 1000 * SPEED / 2.5)));
  return p; }
/* The last picture is the shared town's hilltop-19 (LOOK-AND-FEEL-UPGRADE.md, Part B, moment 4): during the 2.5-second glide every craft leaves its
   route and joins the same wide circles over the town that hilltop-19 uses, so that all thirty lights and their trails are in front of the family. */
const endLoop = (f) => { const a = f.a + (performance.now() - S.endT0) / 1000 * SPEED * f.w; return [f.cx + Math.cos(a) * f.r, f.y, f.cz + Math.sin(a) * f.r]; };
let lastNow = performance.now();
function layout() { let p; const now = performance.now(), dt = Math.min(0.2, (now - lastNow) / 1000) * SPEED; lastNow = now;
  for (const c of C) { p = place(c); const q = c.shown || p, dx = p[0] - q[0], dz = p[2] - q[2], mv = Math.hypot(dx, dz);
    if (mv > 0.02) { const want = Math.atan2(dx, dz); let d = want - c.hd; d = Math.atan2(Math.sin(d), Math.cos(d)); c.hd += d * Math.min(1, Math.max(dt * 5, mv > 3 ? 0.6 : 0)); }
    // a landing: a craft that was at least 1 unit up comes down to within 0.1 of the height of one of its ends, close above it
    if (S.running && c.kind !== 'em') { const E = [c.A, c.B].find((e) => e && flat2(p, e[0], e[2]) < 1.5), up = E ? p[1] - E[1] : 9; if (up > 1) c.up = true; else if (up < 0.1 && c.up) { c.up = false; landed(c, p); } }
    if (FEEL.hover === c) p = [p[0], p[1] + 0.3, p[2]];
    c.cr.set(p[0], p[1], p[2], c.hd); const cp = cam.position, d = Math.hypot(p[0] - cp.x, p[1] - cp.y, p[2] - cp.z);
    c.cr.group.scale.setScalar((c === pauseTag ? 1.25 : 1) * c.swell * (S.step === 'end' ? 1.4 : c.base * clamp(d / 105, S.nearView ? 0.4 : 0.7, 1.8)));   /* the last picture: about the size of hilltop-19's craft */   // a far craft is drawn larger, so that every craft is about 30 pixels across or more
    if (now > c.wobbleTill) c.cr.setTilt(mv > 0.02 && p[1] > 6 ? 0.16 : 0, 0); c.shown = FEEL.hover === c ? [p[0], p[1] - 0.3, p[2]] : p;
  } }

// the look of the day, by the clock: the sky, the sun, the windows and the Sky Tower's figures
function setTime(cm) { const h = Math.floor(cm / 60), mi = Math.floor(cm % 60); if (h !== S.h || mi !== S.mi) { town.setClock(h, mi); S.h = h; S.mi = mi; }
  const t = cm / 60; if (Math.abs(t - lookT) >= 0.1) { lookT = t; look = districtLook({ time: t, view: 'high' }); applyLook(s, look, { centre: [-3, -3], half: 110 }); town.setNight(look.night); s.bloom = dayBloom(look.night); } }

// ---- steering a craft to a line of the table, and what happens there ------------------------------------------------------------------------
const HOLD = { close: 0.6, late: 1.2, noisy: 1.2, depot: 0.8 };
const free = (c, u) => !c.st || c.st.run !== S.run || u >= c.st.rE;
function pick(x, z, n, ok) { const u = S.u, list = C.filter((c) => c.kind === 'drone' && c.ovW < 0.01 && ok(c)); list.sort((a, b) => (free(b, u) - free(a, u)) || flat2(a.shown || basePos(a), x, z) - flat2(b.shown || basePos(b), x, z)); return list.slice(0, n); }
function steer(c, ev, target, u0) { const prev = c.st && c.st.run === S.run && u0 < c.st.rE && u0 >= c.st.tE ? c.st.target : null, tE = ev.u, hE = tE + HOLD[ev.kind];
  c.st = { run: S.run, kind: ev.kind, u0: Math.min(u0, tE - 0.05), tE, hE, rE: hE + 1.5, target, prev }; }
let behindN = 0;
function assign(ev, u0) { ev.assigned = true; const run = S.run, x = ev.x, z = ev.z, broken = run.part === 'evening' && run.rules.sensor !== 'none' + 'x';
  const notBroken = (c) => !(broken && c.k === 17); ev.who = [];
  if (ev.fx === 'emergency' || ev.fx === 'ground' || ev.kind === 'depot') return;
  if (ev.fx === 'ring') { if (ev.kind === 'noisy') { const c = C.find((q) => q.padIdx === run.closedIdx && !ev.who.length && free(q, S.u)) || C.find((q) => q.padIdx === run.closedIdx); const p = padAt(run.closedIdx); steer(c, ev, [p[0] + 2, p[1] + 6, p[2]], u0); ev.who = [c]; } return; }
  if (ev.fx === 'd17') { const o = pick(x, z, 1, (c) => c.k !== 17)[0]; steer(d17, ev, [x - 2.4, 21, z], u0); steer(o, ev, [x + 2.4, 21, z], u0); ev.who = [d17, o]; return; }
  if (ev.fx === 'behind17') { const o = pick(0, -5, 1, (c) => c.k !== 17)[0]; behindN++; steer(o, ev, [-5 - 5 * behindN, 22, -5], u0); ev.who = [o]; return; }
  if (ev.fx === 'herons') { const o = pick(x, z, 1, notBroken)[0]; steer(o, ev, [x - 3, 19, z], u0); ev.who = [o]; return; }
  if (ev.fx === 'plane') { const o = pick(x, z, 1, notBroken)[0]; steer(o, ev, [x, 17, z], u0); ev.who = [o]; S.planeEv = { u0, tE: ev.u }; return; }
  if (ev.kind === 'close') { const two = pick(x, z, 2, notBroken); steer(two[0], ev, [x - 2.4, 21, z], u0); steer(two[1], ev, [x + 2.4, 21, z], u0); ev.who = two; return; }
  if (ev.kind === 'noisy') { const o = pick(x, z, 1, notBroken)[0]; steer(o, ev, [x, ev.fx === 'school' ? 14 : 13, z], u0); ev.who = [o]; return; }
  const o = pick(x, z, 1, notBroken)[0]; steer(o, ev, [x, 22, z], u0); ev.who = [o]; }
const SAY = { close: 'A close call.', late: 'A flight is late.', noisy: 'It is loud down there.' };
const later = (sec, fn) => setTimeout(fn, sec * 1000 * (S.dur || 10) / 10 / SPEED);
function waitingTag(c, sec) { if (!c) return; const t = c.cr.tag('Waiting'); later(sec, () => { if (c.cr && t && t.el.isConnected && t.el.textContent === 'Waiting') c.cr.tag(null); }); }
function fire(ev, run, instant) { ev.fired = true; makePin(ev, run); if (instant) return;
  const hold = HOLD[ev.kind]; if (SAY[ev.kind]) says([SAY[ev.kind]]); moment(ev);
  if (ev.kind === 'close') { loud(() => ping()); for (const c of ev.who || []) { if (!c) continue; c.wobbleTill = performance.now() + 700 / SPEED; c.cr.wobble(); }
    if (ev.fx === 'herons') { town.herons.flyUp(); flap(); } if (ev.fx === 'plane') { S.planeEv = null; town.plane.climbAway(4); } }
  if (ev.kind === 'late') { if (ev.fx === 'emergency') waitingTag(d29, hold + 0.6); else if (ev.fx === 'ground' || ev.fx === 'ring') { const list = ev.fx === 'ring' ? C.filter((c) => c.padIdx === run.closedIdx) : C.filter((c) => c.kind !== 'em'); list.sort((a, b) => flat2(a.shown, ev.x, ev.z) - flat2(b.shown, ev.x, ev.z)); waitingTag(list[0], hold); }
    else waitingTag((ev.who || [])[0], hold); }
  if (ev.kind === 'noisy') { whoosh(); const near = hearers().filter((p) => p.group.visible !== false && (p.group.parent === repair ? repair.visible : true) && Math.hypot(worldX(p) - ev.x, worldZ(p) - ev.z) < 12);
    for (const p of near) p.coverEars(true); later(hold + 0.4, () => { for (const p of near) { p.coverEars(false); if (ARMS.has(p)) p.setArms(ARMS.get(p)); } }); } }
const wv = new THREE.Vector3(); const worldX = (p) => p.group.getWorldPosition(wv).x, worldZ = (p) => p.group.getWorldPosition(wv).z;

// the beats of the day: Florence says each one as it happens
const BEATS = { morning: [[5, 'It is market day. Thirty extra parcels have just arrived.']], afternoon: [[0, 'A strong wind has started to blow.'], [5, 'A landing pad has been closed for repair.']], evening: [[0, 'The sensor on Drone 17 has broken. It cannot tell what is ahead of it.'], [5, 'An emergency drone is taking off.']] };
// one step of the part's clock: u is the time of a first run, from 0 to 10 seconds
function advance(uNew, instant) { const run = S.run, u0 = S.u;
  for (const c of C) { if (c.kind === 'em') continue; const a = Math.max(u0, c.delay), b = uNew; if (b > a) c.tau += rate(c, (a + b) / 2) * (b - a); }
  S.u = uNew; const [c0, c1] = Mo.PART_CLOCK[run.part]; S.clock = c0 + (c1 - c0) * uNew / 10; run.clock = S.clock;
  if (!instant) for (const [bu, words] of BEATS[run.part]) if (u0 <= bu && uNew >= bu && !run.said?.[bu]) { (run.said ||= {})[bu] = true; says([words]);
    if (run.part === 'afternoon' && bu === 0) windSound(true); if (run.part === 'evening' && bu === 5) { loud(() => urgent()); lean(-57, 15, -9); }
    if (run.part === 'morning') lean(39, 6, -13); if (run.part === 'afternoon' && bu === 5) { const p = padAt(run.closedIdx); lean(p[0], p[1], p[2]); } }
  if (!instant && run.part === 'afternoon' && u0 < 2.5 && uNew >= 2.5) windSound(false);
  for (const ev of run.events) { if (!instant && !ev.assigned && uNew >= ev.u - 2) assign(ev, Math.max(0, u0)); if (!ev.fired && uNew >= ev.u) fire(ev, run, instant); }
  setTime(S.clock); if (!instant) setTheta(camBlend(thetaOf(S.clock))); refreshCounts(); }
function camBlend(th) { const B = S.camFrom; if (!B) return th; const k = (performance.now() - B.t0) / 1000 * SPEED / 1.2; if (k >= 1) { S.camFrom = null; return th; } return B.a + (th - B.a) * ease(k); }

// A part runs as a share k from 0 to 1. Only the recording script uses S.holdAt: the part stops there until the script lets it go on, so that a picture can be taken.
// The clock of a part moves only while the day is not paused ("Pause", game/PART-2-PLAN.md, section 5.3)
const runFor = (d, fn) => new Promise((res) => { let el = 0, last = performance.now(); const step = () => { const n = performance.now(), go = !S.paused; if (go) el += (n - last) / 1000 * SPEED; last = n; const k = Math.min(1, el / d); if (go) fn(k); if (k >= 1) res(); else requestAnimationFrame(step); }; requestAnimationFrame(step); });
async function runClock(sec, fn) { let from = 0; for (;;) { const to = Math.max(from, Math.min(1, S.holdAt ?? 1)), d = Math.max(0.05, sec * (to - from)), due = performance.now() + d * 1000 / SPEED; const w0 = S.pausedMs; await runFor(d, (k) => fn(from + (to - from) * k)); if (to >= 1) return;
  S.heldAt = to; const h0 = Math.min(performance.now(), due + S.pausedMs - w0);   /* a hold counts from the moment the clock reached it, not from the slow recording machine's next picture */ while ((S.holdAt ?? 1) === to) await new Promise((r) => setTimeout(r, 100)); S.heldMs += performance.now() - h0; S.heldAt = -1; from = to; } }

async function runPart(part, { instant = false } = {}) {
  if (S.busy) return; S.busy = true; if (!instant) heldBreath();
  const list = S.runs[part], i = list.length, repeat = i > (S.restored[part] || 0), [c0, c1] = Mo.PART_CLOCK[part], closedIdx = part === 'afternoon' ? i % 3 : -1, cp = closedIdx >= 0 ? padAt(closedIdx) : [0, 0, 0];
  const run = { part, i, rules: snapRules(), events: Mo.partEvents(part, R, [cp[0], cp[2]]).map((e) => ({ ...e, u: (e.min - c0) / (c1 - c0) * 10 })), clock: c0, closedIdx, pins: [] };
  for (const p of PARTS) showPinsOf(p, -1); sentence.hide = true; sentenceOf = null;   /* only this run's pins stand, and a note left open from an earlier part closes (REVIEW-played.md, second play) */
  list.push(run); S.shown[part] = i; S.totalRuns++; behindN = 0; if (!instant) hideSpot();
  // the discovery fleet.rule: this part sets off with at least one rule changed since the last part that flew in this visit
  if (!instant) { const now0 = JSON.stringify(snapRules()), b = document.activeElement; if (S.flewWith && S.flewWith !== now0) found(DISCOVERIES, 'fleet.rule', { at: b && b.matches('.btn, .again') ? b : $('tray').querySelector('.btn') }); S.flewWith = now0; }
  if (!instant) { S.step = `${part}-run`; ui({ step: 'Thirty in the Sky', say: repeat && !S.saidFaster ? ['This part goes by faster now.'] : ['Craft in the sky today: 30. Nobody can steer thirty by hand, so the autopilot flies them all by your rules.'], tray: [pauseBtn()] });   /* Florence's box is never empty (REVIEW-played.md, fault 9): until the part's first beat she keeps the opening's own first sentence */ if (repeat) S.saidFaster = true; showCounts(true);
    S.camFrom = Math.abs(theta - thetaOf(c0)) > 0.01 ? { a: theta, t0: performance.now() } : null; }   // B1.1: the camera glides to the part's view over its first 1.2 seconds, so that no wait is added
  if (!instant) try { ambience(c0 / 60); } catch (e) { /* no sound */ }   // B5.1: the shared bed of open air, at the part's time
  S.run = run; S.part = part; S.u = 0; S.clock = c0; S.dur = repeat ? 8 : 10;   /* a repeat was 5 seconds, too short to watch (REVIEW-played.md, fault 15); 8 keeps it a little faster, as Florence says */ town.plane.park(); S.planeEv = null; town.herons.settle();
  if (!instant) { const d0 = countsNow(); for (const b of cntEl.querySelectorAll('.cnt')) { shownCount[b.dataset.k] = d0[b.dataset.k]; rollCount(b, b.dataset.k, d0[b.dataset.k]); } }   // the counts start from nothing with the run, at once, never counting down
  computeRoutes(); prepPart(run); smooth(instant ? 0.01 : 0.8); setTime(c0); if (instant || !S.camFrom) setTheta(thetaOf(c0));
  if (!instant) { setRig(1); S.cut = { run, ...chooseCut(run) }; if (!S.cut.eye) { S.cut.gen = cutEyeGen(S.cut.T, s.eye, S.cut.at, S.cut.near); S.cut.t0 = performance.now(); } }
  for (const c of C) c.up = false; S.running = true;
  if (instant) for (let k = 1; k <= 100; k++) advance(k / 10, true);
  else await runClock(S.dur, (k) => advance(k * 10, false));
  S.running = false; if (part === 'afternoon') windSound(false);
  S.busy = false; if (!instant) { saveTries(); afterPart(run);
    // the discovery fleet.calm: nothing went wrong in this part, and the child has chosen a rule for every surprise the part brings
    if (!run.events.length && Mo.PART_CARDS[part].every((k) => run.rules[k] !== 'none')) found(DISCOVERIES, 'fleet.calm', { at: pageOf(PLACES.skyTower.x, PLACES.skyTower.clockY, PLACES.skyTower.z) }); } else setTheta(thetaOf(c1));
  return run; }

const pageOf = (x, y, z) => { const v = new THREE.Vector3(x, y, z).project(cam), r = document.getElementById('c').getBoundingClientRect(); return [r.left + (v.x + 1) / 2 * r.width, r.top + (1 - v.y) / 2 * r.height]; };
// ---- the pins ---------------------------------------------------------------------------------------------------------------------------------------
const ICON = {
  close: '<svg viewBox="0 0 24 24" class="ico"><rect class="f" x="9.6" y="2.5" width="4.8" height="13" rx="2.4"/><circle class="f" cx="12" cy="20" r="2.6"/></svg>',
  late: '<svg viewBox="0 0 24 24" class="ico"><rect x="1.6" y="5" width="20.8" height="14" rx="3"/><path d="M5.5 9.5h3v5h-3M11.2 10.4v.1M11.2 13.6v.1M14 9.5h3v2.5h-3v2.5h3"/></svg>',
  noisy: '<svg viewBox="0 0 24 24" class="ico"><path d="M6 10a5.5 5.5 0 0 1 11 0c0 3.2-3.2 3.8-3.2 6.8a3 3 0 0 1-5.6 1.4"/><path d="M9.2 10a2.3 2.3 0 0 1 4.6 0c0 1.3-1.4 1.6-1.4 2.8"/><path d="M19.5 5.5c1.6 1.6 2.4 3.3 2.4 5M2.2 15.5"/></svg>',
  depot: '<svg viewBox="0 0 24 24" class="ico"><path d="M3.5 8.5 12 4l8.5 4.5v10L12 23l-8.5-4.5z"/><path d="M3.5 8.5 12 13l8.5-4.5M12 13v10M7.7 6.2l8.5 4.6"/></svg>',
};
ICON.finished = ICON.depot;
// the pictures on the keys of the control desk, one for each rule
const PIC = {
  zones: '<svg viewBox="0 0 24 24" class="ico"><circle cx="12" cy="12" r="9.5"/><path d="M5.3 5.3 18.7 18.7"/></svg>',
  gap: '<svg viewBox="0 0 24 24" class="ico"><rect class="f" x="1.5" y="9" width="5" height="5" rx="1.2"/><rect class="f" x="17.5" y="9" width="5" height="5" rx="1.2"/><path d="M8.5 11.5h7M13 9l2.5 2.5L13 14M11 9l-2.5 2.5L11 14"/></svg>',
  heights: '<svg viewBox="0 0 24 24" class="ico"><path d="M2 17h14M8 7h14M18 14l-2 3 2 3M6 4l2 3-2 3"/></svg>',
  way: '<svg viewBox="0 0 24 24" class="ico"><rect class="f" x="9.5" y="3" width="5" height="18" rx="1"/><rect class="f" x="3" y="9.5" width="18" height="5" rx="1"/></svg>',
  rush: ICON.depot,
  wind: '<svg viewBox="0 0 24 24" class="ico"><path d="M2 8h12a3 3 0 1 0-3-3M2 13h17a3 3 0 1 1-3 3M2 18h8"/></svg>',
  pad: '<svg viewBox="0 0 24 24" class="ico"><circle cx="12" cy="12" r="9.5"/><path d="M8.5 7.5v9M15.5 7.5v9M8.5 12h7"/></svg>',
  sensor: '<svg viewBox="0 0 24 24" class="ico"><path d="M1.5 12S5.5 5 12 5s10.5 7 10.5 7-4 7-10.5 7S1.5 12 1.5 12z"/><circle cx="12" cy="12" r="3"/><path d="M14 2.5 10 8l4 3-3.5 10.5"/></svg>',
};
const pinY = (ev) => (ev.kind === 'close' ? 21 : ev.kind === 'late' ? 22 : ev.kind === 'depot' ? 7 : ev.fx === 'ring' ? padAt(S.run.closedIdx)[1] + 6 : ev.fx === 'school' ? 14 : 13) + 3.5;
const sentence = plate(s, '', [0, 0, 0], 'sentence'); sentence.hide = true; let sentenceOf = null;
function makePin(ev, run) { const p = plate(s, '', [ev.x, pinY(ev), ev.z], `pin k-${ev.kind}`); p.el.innerHTML = ICON[ev.kind]; p.el.dataset.pressShine = 'no'; /* its ::after is its tail (the click revision keeps it, without the shine) */ p.ev = ev; p.part = run.part; p.el.setAttribute('role', 'button'); p.el.setAttribute('aria-label', ev.text);
  p.el.onclick = (e) => { e.stopPropagation(); openSentence(p); }; run.pins.push(p); fan(); }
function openSentence(p) { if (sentenceOf === p && !sentence.hide) { sentence.hide = true; sentenceOf = null; return; } dropPauseTag(); sentenceOf = p; sentence.el.textContent = p.ev.text; sentence.pos.copy(p.pos); sentence.el.style.marginLeft = p.el.style.marginLeft; sentence.el.style.marginTop = `${(p.off ? p.off[1] : 0) - 78}px`; sentence.hide = false;
  if (!S.running && (S.step.startsWith('after-') || S.step === 'day')) found(DISCOVERIES, 'fleet.status', { at: p.el }); }
const visiblePins = () => { const r = runNow(); if (r) return r.pins; return PARTS.flatMap((part) => { const q = S.runs[part][S.shown[part]]; return q ? q.pins : []; }); };
function showPinsOf(part, i) { for (const r of S.runs[part]) for (const p of r.pins) p.hide = r.i !== i; if (sentenceOf && sentenceOf.hide) { sentence.hide = true; sentenceOf = null; } fan(); }
function fan() { /* the pins are spread each frame by layoutPins */ }
/* REVIEW-played.md, fault 15: pins overlapped each other and hid under the title and the surprise card. Each frame every pin shown is given the nearest
   free place on the screen: its own spot if that is clear, else a step of 64 pixels sideways or downwards, never over the title, the chip, the note
   in the corner, the surprise card, the tab or another pin. A pin keeps its place from the frame before while that place stays clear, so it never jitters. */
const PIN_STEPS = [[0, 0]]; for (const r of [64, 128, 192, 256, 320, 384]) PIN_STEPS.push([r, 0], [-r, 0], [0, r], [r, r], [-r, r], [0, -r], [r, -r], [-r, -r], [r / 2, r], [-r / 2, r], [r, r / 2], [-r, r / 2]);
function layoutPins() { const view = $('view'), vr = view.getBoundingClientRect(), W = vr.width, H = vr.height, box = [];
  const rel = (el, pad = 6) => { if (!el || el.hidden || !el.isConnected || el.offsetParent === null) return; const q = el.getBoundingClientRect(); if (q.width) box.push([q.left - vr.left - pad, q.top - vr.top - pad, q.right - vr.left + pad, q.bottom - vr.top + pad]); };
  for (const el of document.querySelectorAll('.top .chip, .top .step, .top .trial, .spot, .daycard, .windsign')) rel(el);
  keepNotes(box, W, H); const hard = box.length;   // the notes in the town are kept whole in the picture and clear of the title (REVIEW-played.md, second play), then pins keep clear of them too
  const hit = (r) => r[0] < 4 || r[2] > W - 4 || r[1] < 4 || r[3] > H - 4 || box.some((b) => r[0] < b[2] && r[2] > b[0] && r[1] < b[3] && r[3] > b[1]);
  const cost = (r) => (r[0] < 4 || r[2] > W - 4 || r[1] < 4 || r[3] > H - 4 ? 1e7 : 0) + box.reduce((t, b, j) => t + (j < hard ? 1000 : 1) * Math.max(0, Math.min(r[2], b[2]) - Math.max(r[0], b[0])) * Math.max(0, Math.min(r[3], b[3]) - Math.max(r[1], b[1])), 0);   /* on a crowded day a pin may touch another pin, but never the title, the chips, the card or a note */
  const pins = visiblePins().filter((p) => !p.hide && p.el.style.display !== 'none').sort((a, b) => parseFloat(a.el.style.left) - parseFloat(b.el.style.left));
  for (const p of pins) { const ax = parseFloat(p.el.style.left), ay = parseFloat(p.el.style.top); if (!isFinite(ax)) continue;
    const at = ([dx, dy]) => [ax + dx - 31, ay + dy - 72, ax + dx + 31, ay + dy + 6];
    const prev = p.off || [0, 0]; let off = !hit(at(prev)) ? prev : PIN_STEPS.find((o) => !hit(at(o))) || PIN_STEPS.reduce((m, o) => (cost(at(o)) < cost(at(m)) ? o : m), [0, 0]);
    if (off !== prev && !hit(at([0, 0]))) off = [0, 0];
    p.off = off; box.push(at(off)); p.el.style.marginLeft = `${off[0]}px`; p.el.style.marginTop = `${off[1] - 12}px`;
    if (sentenceOf === p && !sentence.hide) placeSentence(ax, ay, off, box.slice(0, hard), W, H); } }
/* the sentence of an open pin stands above its pin, or below it or beside it when above would lie under the title, the chips or the surprise card
   (REVIEW-played.md, second play) */
function placeSentence(ax, ay, off, hardBox, W, H) { const el = sentence.el, w = el.offsetWidth, h = el.offsetHeight;
  const tries = [[off[0], off[1] - 78], [off[0], off[1] + 14 + h], [off[0] - w / 2 - 40, off[1] - 30], [off[0] + w / 2 + 40, off[1] - 30], [off[0], off[1] - 78 - 70]];
  const rect = ([mx, my]) => [ax + mx - w / 2, ay + my - h, ax + mx + w / 2, ay + my];
  const bad = (r) => r[0] < 4 || r[2] > W - 4 || r[1] < 4 || r[3] > H - 4 || hardBox.some((q) => r[0] < q[2] && r[2] > q[0] && r[1] < q[3] && r[3] > q[1]);
  const m = tries.find((t) => !bad(rect(t))) || tries[0]; el.style.marginLeft = `${m[0]}px`; el.style.marginTop = `${m[1]}px`; }
const NOTES = [marketSign, repairSign, sensorSign];
function keepNotes(box, W, H) { const top = [...document.querySelectorAll('.top .chip, .top .step, .top .trial')].filter((e) => e.offsetParent).map((e) => e.getBoundingClientRect()), vr = $('view').getBoundingClientRect();
  // the known fault of 8 Dec 2026 ("Market day" ran off the left edge in the street view): the kit places a plate after this tick, so the place read from
  // the plate was a frame old and wrong just after a cut. The note's place is worked out here from this frame's camera, and kept inside the picture.
  fit();
  for (const n of NOTES) { const el = n.el; if (n.hide || el.style.display === 'none') { el.style.marginLeft = el.style.marginTop = '0px'; continue; }
    const v = n.pos.clone().project(cam); if (v.z >= 1) continue; const ax = (v.x + 1) / 2 * W, ay = (1 - v.y) / 2 * H; el.style.left = `${ax}px`; el.style.top = `${ay}px`;
    const w = el.offsetWidth, h = el.offsetHeight; let l = ax - w / 2, t = ay - h; const dx = Math.max(8 - l, Math.min(0, W - 8 - (l + w))); l += dx;
    if (t < 8) t = 8; for (const q of top) { const b = [q.left - vr.left - 6, q.top - vr.top - 6, q.right - vr.left + 6, q.bottom - vr.top + 6]; if (l < b[2] && l + w > b[0] && t < b[3] && t + h > b[1]) t = b[3]; }
    const sp = spot.hidden || !spot.isConnected ? null : spot.getBoundingClientRect(); if (sp && sp.width) { const q = [sp.left - vr.left - 6, sp.top - vr.top - 6, sp.right - vr.left + 6, sp.bottom - vr.top + 6]; if (l < q[2] && l + w > q[0] && t < q[3] && t + h > q[1]) t = q[1] - h; }   // a note never lies under the surprise card: it stands just above it
    t = Math.max(8, Math.min(t, H - h - 8)); el.style.marginLeft = `${Math.round(l - (ax - w / 2))}px`; el.style.marginTop = `${Math.round(t - (ay - h))}px`; box.push([l - 6, t - 6, l + w + 6, t + h + 6]); } }
function pulse(kind) { const k = kind === 'finished' ? 'depot' : kind; for (const p of visiblePins()) if (p.ev.kind === k) { p.el.classList.remove('pulse'); void p.el.offsetWidth; p.el.classList.add('pulse'); } }

// ---- the four counts -------------------------------------------------------------------------------------------------------------------------------
const KINDS = ['close', 'finished', 'late', 'noisy'];
const dayNow = () => Mo.dayCounts(PARTS.map((p) => S.runs[p][S.runs[p].length - 1]));
/* REVIEW-played.md, second play, new fault 1: after "Run the whole day again" Florence said "A calm morning" while the counts still added in the old
   afternoon and evening. While a part runs and after it, the close calls, late flights and noisy moments count only the run now happening, so they always
   agree with what Florence says about that part and with the pins that stand. Journeys finished count up through the day so far: the latest run of each
   earlier part, then this run, never a later part of an older day. The whole day's board still shows the whole day. */
const runNow = () => S.run && !S.boardOpen && S.step !== 'day' ? S.run : null;
function countsNow() { const r = runNow(); if (!r) return dayNow(); const k = PARTS.indexOf(r.part), d = Mo.dayCounts(PARTS.map((p, j) => (j < k ? S.runs[p][S.runs[p].length - 1] : j === k ? r : null))), own = Mo.dayCounts([r]);
  return { close: own.close, finished: d.finished, late: own.late, noisy: own.noisy }; }
const firstDay = () => Mo.dayCounts(PARTS.map((p) => S.runs[p][0]));   // "Your first day" in the Rule Book: the first run of each part, whenever the whole day is first opened (REVIEW-played.md, fault 5)
const cntEl = document.createElement('div'); cntEl.className = 'counts'; cntEl.hidden = true;
cntEl.innerHTML = KINDS.map((k) => `<button class="cnt" data-k="${k}">${ICON[k]}<span></span></button>`).join('');
cntEl.onclick = (e) => { const b = e.target.closest('.cnt'); if (b) pulse(b.dataset.k); };
$('say').before(cntEl);
function refreshCounts() { const d = countsNow(); for (const b of cntEl.querySelectorAll('.cnt')) rollCount(b, b.dataset.k, d[b.dataset.k]); }
const showCounts = (on) => { cntEl.hidden = !on; };
refreshCounts();

// ---- the screens ----------------------------------------------------------------------------------------------------------------------------------
const app = document.querySelector('.app');
function showFirst() { S.step = 'morning'; showCounts(false);   // the four counts are all 0 here; they appear when the morning starts, so the band keeps one height without cutting Florence's three lines
  ui({ step: 'Thirty in the Sky', say: ['Craft in the sky today: 30. Nobody can steer thirty by hand, so the autopilot flies them all by your rules.', 'Today will bring things your rules have not met yet. Start the morning and watch what the autopilot does.', 'You can open your rules at any time when nothing is flying.'],
    tray: [btn('Start the morning', 'sun', () => runPart('morning')), btn('My rules', '', openBoard)] }); }
function afterPart(run) { const part = run.part, next = NEXT[part], allRun = PARTS.every((p) => S.runs[p].length), toDay = part === 'evening' || (S.seenDay && S.flow !== 'again' && allRun);
  S.step = `after-${part}`; showCounts(true); setRig(0); showSpot(run);
  const first = toDay ? btn('See the whole day', 'sun', () => { counts.moveOn++; openDay(); }) : btn(`Start the ${next}`, 'sun', () => runPart(next));
  ui({ step: 'Thirty in the Sky', say: Mo.partEndWords(run), tray: [first, btn(`Run the ${part} again`, '', () => runPart(part)), btn('My rules', '', openBoard)] }); }

// the day board, in the band
function openDay() { hideSpot(); FEEL.rows = false; FEEL.waved = false; S.step = 'day'; S.seenDay = true; S.flow = null; S.first = firstDay(); for (const p of PARTS) { S.shown[p] = S.runs[p].length - 1; showPinsOf(p, S.shown[p]); S.page[p] = null; }
  showCounts(false); app.classList.add('day'); renderDay(); }
function renderDay(line = null) { const d = dayNow(), good = KINDS.every((k) => Mo.MARKS[k](d[k]) === 'g');
  /* REVIEW-played.md, third play: Florence said "nothing went wrong" beside "1 flight was late". She now says it only when the counts beside her
     show nothing at all: no close call, no late flight, no loud moment and all 30 journeys finished. Otherwise she says the other sentence. */
  const none = d.close === 0 && d.late === 0 && d.noisy === 0 && d.finished >= 30;
  const say = line ? [line] : [none ? 'Thirty craft flew all day. Nobody steered them, and nothing went wrong, because your rules covered everything the day brought.' : 'That was the day. Each pin shows where a rule was missing, too loose or too strict. You can change your rules and run any part again.'];
  for (const old of document.querySelectorAll('.dcounts, .daycard')) old.remove();
  const dcs = document.createElement('div'); dcs.className = 'dcounts';
  dcs.innerHTML = KINDS.map((k) => { const m = Mo.MARKS[k](d[k]); return `<div class="dc">${ICON[k]}<span>${esc(Mo.COUNT_SENTENCE[k](d[k]))}</span><i class="mark ${m}">${{ g: '✓', f: '–', p: '✕' }[m]}</i></div>`; }).join('');
  $('say').before(dcs); speakable(dcs);
  const box = document.createElement('div'); box.className = 'daycard' + (S.dayOpen ? '' : ' shut');
  // a compact tab that opens on a press (the director, after the review): shut, it is one small key with a picture of three rows of tries
  box.innerHTML = `<button class="dtab" aria-expanded="${!!S.dayOpen}"><svg viewBox="0 0 40 28" aria-hidden="true"><g fill="currentColor"><rect x="2" y="3" width="8" height="5" rx="1.5"/><rect x="12" y="3" width="8" height="5" rx="1.5"/><rect x="2" y="11.5" width="8" height="5" rx="1.5"/><rect x="12" y="11.5" width="8" height="5" rx="1.5"/><rect x="22" y="11.5" width="8" height="5" rx="1.5"/><rect x="2" y="20" width="8" height="5" rx="1.5"/></g><path class="chev" d="M31 9 l4 -4 l4 4" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg><span>Mornings, Afternoons, Evenings</span></button>` + PARTS.map((p) => `<div class="drow" data-part="${p}"><b>${{ morning: 'Mornings', afternoon: 'Afternoons', evening: 'Evenings' }[p]}</b><button class="pg" data-d="-1" hidden>Earlier</button><div class="rbs"></div><button class="pg" data-d="1" hidden>More</button><button class="btn again" data-again="${p}">Run the ${p} again</button></div>`).join('');
  $('view').append(box);
  const row1 = document.createElement('div'); row1.className = 'brow'; row1.append(btn('Keep this day', 'sun', keepDay), btn('Run the whole day again', '', () => { S.flow = 'again'; app.classList.remove('day'); runPart('morning'); }), btn('My rules', '', openBoard));
  ui({ step: 'The whole day', say, tray: [row1] });
  box.onclick = (e) => { const b = e.target.closest('button'); if (!b) return; if (b.classList.contains('dtab')) { S.dayOpen = !S.dayOpen; box.classList.toggle('shut', !S.dayOpen); b.setAttribute('aria-expanded', String(S.dayOpen)); beep(700, 0.05); fillRows(); return; } const part = b.closest('.drow').dataset.part;
    if (b.dataset.again) { app.classList.remove('day'); runPart(part); return; }
    if (b.classList.contains('pg')) { S.page[part] = (S.page[part] ?? 0) + +b.dataset.d; fillRows(); return; }
    const i = +b.dataset.i; S.shown[part] = i; showPinsOf(part, i); renderDay(Mo.runLine(S.runs[part][i])); };
  fillRows(); if (!line && !FEEL.rows) { FEEL.rows = true; rowsArrive(dcs); if (good && !FEEL.waved) { FEEL.waved = true; setTimeout(() => { goodWave(); bright(); }, 4 * 350 + 300); } } }
// each row shows the runs of one part; when they do not all fit, Earlier and More turn to the other whole rows of buttons
function fillRows() { for (const row of document.querySelectorAll('.drow')) { const part = row.dataset.part, list = S.runs[part], rbs = row.querySelector('.rbs'), [pe, pm] = row.querySelectorAll('.pg');
  const room = innerWidth < 1100 ? 280 : 380, all = Math.max(1, Math.floor((room + 8) / 92)), per = list.length <= all ? list.length : Math.max(1, Math.floor((room - 2 * 92 + 8) / 92));
  const pages = Math.ceil(list.length / per); if (S.page[part] == null) S.page[part] = pages - 1; S.page[part] = clamp(S.page[part], 0, pages - 1); const from = S.page[part] * per;
  rbs.innerHTML = list.slice(from, from + per).map((r) => `<button class="rb${r.i === list.length - 1 ? ' latest' : ''}${r.i === S.shown[part] ? ' on' : ''}" data-i="${r.i}" aria-pressed="${r.i === S.shown[part]}">${Mo.ordinal(r.i)}</button>`).join('');
  pe.hidden = pm.hidden = pages <= 1; pe.disabled = S.page[part] === 0; pm.disabled = S.page[part] === pages - 1; } }

// ---- the rule board -----------------------------------------------------------------------------------------------------------------------------
const board = document.createElement('div'); board.className = 'board desk'; board.hidden = true; $('view').append(board);
let saved = null;
function openBoard() { if (S.running || S.busy) return; saved = { step: S.step, title: $('step').textContent, say: $('say').innerHTML, tray: [...$('tray').children], cnt: !cntEl.hidden, day: app.classList.contains('day') };
  S.boardOpen = true; S.step = 'rules'; saved.spot = spotOf; hideSpot(); board.hidden = false; app.classList.add('boarding'); app.classList.remove('day'); showCounts(false); sentence.hide = true; renderBoard();
  ui({ step: saved.title, say: [], tray: [btn('Back to the sky', 'sun', closeBoard)] }); }
function closeBoard() { S.moved = null; S.boardOpen = false; board.hidden = true; app.classList.remove('boarding'); S.step = saved.step; setStep(saved.title); $('say').innerHTML = saved.say; $('tray').replaceChildren(...saved.tray); showCounts(saved.cnt);
  if (saved.day) { app.classList.add('day'); renderDay(); } else if (saved.spot) showSpot(saved.spot.run); }
const cardBtn = (card, i, words, on, dis = false) => `<button class="cb${on ? ' on' : ''}" data-card="${card}" data-i="${i}" aria-pressed="${on}"${dis ? ' disabled' : ''}>${esc(words)}</button>`;
const choiceCard = (card) => `<section class="rc" data-card="${card}"><div class="hd">${PIC[card]}<h3>${esc(Mo.CARDS[card].title)}</h3></div><div class="ch">${Mo.CARDS[card].choices.map(([v, w], i) => cardBtn(card, i, w, R[card] === v)).join('')}</div></section>`;
function surpriseCard(card) { const part = Mo.CARDS[card].part, r = S.runs[part][S.runs[part].length - 1], last = r ? Mo.lastTime(r.events.filter((e) => e.card === card)) : '';
  return `<section class="rc"><div class="hd">${PIC[card]}<h3>${esc(Mo.CARDS[card].title)}</h3>${last ? `<p class="last">${esc(last)}</p>` : ''}</div><div class="ch">${Mo.CARDS[card].choices.map(([v, w], i) => cardBtn(card, i, w, R[card] === v, v === 'none' && R[card] !== 'none')).join('')}</div></section>`; }
function zonesCard() { const locked = Mo.lockedAreas(S.pads), areas = ['school', 'lake', 'planes'];
  const sw = areas.map((a) => `<button class="cb${R.zones[a] ? ' on' : ''}" data-zone="${a}" aria-pressed="${R.zones[a]}"${locked[a] ? ' disabled' : ''}><span class="tg"></span>${esc(Mo.ZONE_NAMES[a])}</button>`).join('');
  const why = areas.filter((a) => locked[a]).map((a) => `<div class="zrow"><span class="why"><b>${esc(Mo.ZONE_NAMES[a])}:</b> A pad is here, so drones must fly here.</span><button class="btn" data-move="${a}">Move the pad</button></div>`).join('');
  const extra = R.extra >= 6 ? `<div class="zrow"><span class="why">Extra no-fly squares: ${R.extra}</span><button class="btn" data-takeaway="1">Take them away</button></div>` : '';
  const moved = S.moved ? `<div class="zrow"><span class="why">${esc(S.moved)}</span></div>` : '';
  return `<section class="rc"><div class="hd">${PIC.zones}<h3>No-fly zones</h3></div><div class="zones">${sw}</div>${why}${moved}${extra}</section>`; }
function renderBoard() { board.classList.toggle('tight', Object.values(Mo.lockedAreas(S.pads)).some(Boolean) || !!S.moved); board.innerHTML = `<div class="col"><h2>Rules you made before</h2>${zonesCard()}<div class="pair">${choiceCard('gap')}${choiceCard('heights')}</div>${choiceCard('way')}</div><div class="col"><h2>Rules for surprises</h2>${Mo.SURPRISE.map(surpriseCard).join('')}</div>`; fitBoard(); }
/* REVIEW-played.md, second play: after a run each surprise gains a line "Last time: ..." and the bottom row was cut. The board now steps down, one level
   at a time, until every row shows without scrolling: the "Last time" line beside its title, then lower keys and no column titles, then the smallest
   size (no word smaller than 14 pixels). */
function fitBoard() { if (board.hidden) return; for (let f = 0; f <= 3; f++) { for (let g = 1; g <= 3; g++) board.classList.toggle(`fit${g}`, g <= f); if (board.scrollHeight <= board.clientHeight + 1) return; } }
addEventListener('resize', () => { if (!board.hidden) fitBoard(); });
board.onclick = (e) => { const b = e.target.closest('button'); if (!b || b.disabled) return;
  if (b.dataset.zone) { R.zones[b.dataset.zone] = !R.zones[b.dataset.zone]; counts.decisions++; updateGlass(); renderBoard(); return; }
  if (b.dataset.move) { movePad(b.dataset.move); return; }
  if (b.dataset.takeaway) { R.extra = 0; counts.decisions++; updateGlass(); renderBoard(); return; }
  const card = b.dataset.card, [v] = Mo.CARDS[card].choices[+b.dataset.i]; setRule(card, v); };
function setRule(card, v) { if (Mo.SURPRISE.includes(card) && v === 'none' && R[card] !== 'none') return false; R[card] = v; counts.decisions++; if (!board.hidden) renderBoard(); return true; }
// "Move the pad": the board closes, the pad is seen to fly to its new site, the switch turns on, and the board opens again
async function movePad(area) { const site = Mo.lockedAreas(S.pads)[area], idx = S.pads.indexOf(site), to = Mo.moveTarget(area, S.pads); if (!to) return; counts.decisions++;
  board.hidden = true; S.boardOpen = false; app.classList.remove('boarding'); setTray([]); const g = town.pads[idx].group, a = SITES[site - 1].at, b = SITES[to - 1].at;
  /* REVIEW-played.md, second play: Florence says in one sentence what moved and why (placeholder words, like every word in this trial level) */
  const the = (nm) => (nm.startsWith('The ') ? `the ${nm.slice(4)}` : `the ${nm}`), zone = { school: 'the school', lake: 'Heron Lake', planes: "the aeroplanes' way in" }[area];
  S.moved = `The pad has moved from ${the(SITES[site - 1].name)} to ${the(SITES[to - 1].name)}, so ${zone} can be a no-fly zone again.`; says([S.moved]);
  S.pads[idx] = to; town.pads[idx].n = to; town.pads[idx].site = SITES[to - 1]; computeRoutes(); smooth(2.5);
  await tw(2.5, (k) => { const e = ease(k); g.position.set(a[0] + (b[0] - a[0]) * e, a[1] + (b[1] - a[1]) * e + Math.sin(Math.PI * k) * 14, a[2] + (b[2] - a[2]) * e); });
  R.zones[area] = true; updateGlass(); chime(); writeRec((o) => { o.pads = [...S.pads]; });   /* the moved pad is kept at once, so that it is not lost if the child leaves without keeping the day (REVIEW-played.md, third play) */
  await new Promise((r) => setTimeout(r, 1800 / SPEED));
  S.boardOpen = true; app.classList.add('boarding'); board.hidden = false; renderBoard(); setTray([btn('Back to the sky', 'sun', closeBoard)]); }
const setTray = (els) => $('tray').replaceChildren(...els);
/* The surprise that has just happened (REVIEW-independent.md, Thirty in the Sky): when a part ends with a pin that a surprise rule could have prevented,
   that one rule stands as a single large key card of the control desk over the place where it happened, with its three choices. The full board stays
   behind "My rules". The card uses the board's own words and choices; the child may use it or leave it, so no step is added. */
const spot = document.createElement('div'); spot.className = 'spot desk'; spot.hidden = true; let spotOf = null;
// the card stands just below its place on the screen, so that the pins, which stand above their places, stay clear
const SPOT_AT = { rush: () => [39, 5, -13], wind: () => (sock ? sock.getWorldPosition(new THREE.Vector3()).toArray() : [55, 4, 12]), pad: (run) => padAt(run.closedIdx), sensor: () => [d17.cr.x, d17.cr.y, d17.cr.z] };
/* REVIEW-played.md, third play: when a part brought two surprises, only the last card was shown. Every surprise card of the part is now shown, one after
   another, in the order they happened: a choice on one card brings the next, and "Next surprise" turns to it without a choice. */
function showSpot(run) { const cards = [...new Set(run.events.map((e) => e.card).filter((c) => Mo.SURPRISE.includes(c)))]; if (!cards.length) return hideSpot();
  spotOf = { cards, k: 0, card: cards[0], run, at: SPOT_AT[cards[0]](run) }; renderSpot(); $('view').append(spot); spot.hidden = false; }
function spotTo(k) { if (!spotOf) return; spotOf.k = (k + spotOf.cards.length) % spotOf.cards.length; spotOf.card = spotOf.cards[spotOf.k]; spotOf.at = SPOT_AT[spotOf.card](spotOf.run); renderSpot(); beep(700, 0.05); }
function renderSpot() { const card = spotOf.card, r = spotOf.run, last = Mo.lastTime(r.events.filter((e) => e.card === card)), many = spotOf.cards.length > 1;
  spot.innerHTML = `<div class="hd">${PIC[card]}<h3>${esc(Mo.CARDS[card].title)}</h3>${many ? `<span class="of">${spotOf.k + 1} of ${spotOf.cards.length}</span><button class="cb nx" data-next="1">Next surprise</button>` : ''}${last ? `<p class="last">${esc(last)}</p>` : ''}</div><div class="ch">${Mo.CARDS[card].choices.filter(([v]) => v !== 'none').map(([v, w]) => { const i = Mo.CARDS[card].choices.findIndex(([q]) => q === v); return cardBtn(card, i, w, R[card] === v); }).join('')}</div>`; }
function hideSpot() { spotOf = null; spot.hidden = true; spot.remove(); }
spot.onclick = (e) => { const b = e.target.closest('button'); if (!b || b.disabled) return; if (b.dataset.next) { spotTo(spotOf.k + 1); return; }
  const card = b.dataset.card, [v] = Mo.CARDS[card].choices[+b.dataset.i]; if (R[card] !== v) setRule(card, v); renderSpot();
  if (spotOf.k < spotOf.cards.length - 1) { const at = spotOf; setTimeout(() => { if (spotOf === at && at.card === card) spotTo(at.k + 1); }, 700 / SPEED); } };
// each picture: the card stands above its place, kept whole inside the picture
function placeSpot() { if (!spotOf || spot.hidden) return; const v = new THREE.Vector3(...spotOf.at).project(cam), V = $('view'), w = V.clientWidth, h = V.clientHeight, sw = spot.offsetWidth, sh = spot.offsetHeight;
  const x = clamp((v.x + 1) / 2 * w - sw / 2, 10, w - sw - 10), y = clamp((1 - v.y) / 2 * h + 34, 70, h - sh - 10); spot.style.left = `${Math.round(x)}px`; spot.style.top = `${Math.round(y)}px`; }

// ---- what is kept between visits -------------------------------------------------------------------------------------------------------------
function writeRec(fn) { let o = {}; try { const t = localStorage.getItem('skyroutes.v1'); const v = t ? JSON.parse(t) : null; if (v && typeof v === 'object') o = v; } catch (e) { o = {}; } fn(o); try { localStorage.setItem('skyroutes.v1', JSON.stringify(o)); } catch (e) { /* the level still plays */ } }
/* REVIEW-played.md, third play: the tries of each part ("Mornings, Afternoons, Evenings") were forgotten on a new visit. The rules of each try are kept
   in the record (field fleetTries, the last 8 of each part), and on the next visit each try is run again at once, without being shown, so that the rows
   of tries and their pins come back. The first run of each part on the new visit still runs at full length. */
const TRY_KEYS = ['zones', 'extra', 'gap', 'heights', 'way', 'rush', 'wind', 'pad', 'sensor'];
function saveTries() { writeRec((o) => { o.fleetTries = Object.fromEntries(PARTS.map((p) => [p, S.runs[p].slice(-8).map((r) => r.rules)])); }); }
async function restoreTries() { let t = null; try { const o = JSON.parse(localStorage.getItem('skyroutes.v1') || 'null'); t = o && o.fleetTries; } catch (e) { t = null; } if (!t || typeof t !== 'object') return;
  const keep = JSON.parse(JSON.stringify(snapRules()));
  for (const p of PARTS) { const list = Array.isArray(t[p]) ? t[p].slice(-8) : []; for (const r of list) { if (!r || typeof r !== 'object') continue;
    for (const k of TRY_KEYS) if (k in r) R[k] = k === 'zones' ? { ...R.zones, ...r.zones } : r[k]; await runPart(p, { instant: true }); }
    S.restored[p] = S.runs[p].length; }
  for (const k of TRY_KEYS) R[k] = k === 'zones' ? { ...keep.zones } : keep[k];
  for (const p of PARTS) showPinsOf(p, -1); S.run = null; S.part = null; S.totalRuns = 0; S.u = 0; S.clock = 480; hideSpot(); setTime(480); setTheta(thetaOf(480)); for (const c of C) if (c.kind !== 'em') c.tau = 0; }

// ---- the end ----------------------------------------------------------------------------------------------------------------------------------------
function keepDay() { counts.moveOn++; let o = {}; try { const t = localStorage.getItem('skyroutes.v1'); const v = t ? JSON.parse(t) : null; if (v && typeof v === 'object') o = v; } catch (e) { o = {}; }
  o.fleet = Mo.fleetField(R, S.pads, S.totalRuns, firstDay(), dayNow()); o.pads = [...S.pads]; try { localStorage.setItem('skyroutes.v1', JSON.stringify(o)); } catch (e) { /* the level still plays */ }
  S.step = 'end'; hideSpot(); app.classList.remove('day'); app.classList.add('ending'); showCounts(false); sentence.hide = true; for (const p of PARTS) showPinsOf(p, -1);
  const framed = window.parent !== window, next = QS.get('next'); try { if (framed) window.parent.postMessage({ skyRoutes: 'end', part: '5-thirty-in-the-sky' }, '*'); } catch (e) { /* played by itself */ }
  const last = framed && next ? btn(next, 'sun', () => { counts.moveOn++; window.parent.postMessage({ skyRoutes: 'next', part: '5-thirty-in-the-sky' }, '*'); }) : btn('Play again', 'sun', () => { counts.moveOn++; location.href = location.pathname; });
  ui({ step: 'Your sky', say: ['You are not flying any of them. You wrote the rules, you watched, and you added a rule when one was missing. That is your job, and the autopilot cannot do it.'], tray: [last] });
  S.part = 'end'; S.run = null; S.endT0 = performance.now(); C.filter((c) => c.kind !== 'em').forEach((c, k) => { c.loop = { cx: -40 + (k % 6) * 18 + Math.sin(k) * 4, cz: -34 + Math.floor(k / 6) * 13, r: 5 + (k % 4) * 1.5, y: [18, 22, 26][k % 3], w: (k % 2 ? 1 : -1) * (0.18 + (k % 5) * 0.02), a: k * 1.3 }; });
  for (const c of C) { c.shadow.visible = false; if (c.cr.trail) c.cr.trail(true, 24); } smooth(1.5);
  const l = districtLook({ time: 19, view: 'street' }); lookT = 19; applyLook(s, l, { centre: [-3, -3], half: 110 }); town.setNight(l.night); s.bloom = dayBloom(l.night); town.setClock(19, 0);
  // the family stands 13 units in front of the camera, on the flat top of the hill, so that they are seen whole above the paper band
  if (!family) family = familyGroup(group(s.g, -54.2, 9, -30.2), 2.1);
  glide({ eye: [-66, 12.5, -36], at: [12, 14, -18], fov: 50 }, 2.5).then(answered); try { ambience(19); } catch (e) { /* no sound */ } }
// SR-5 (docs/redesign/engagement/BUILD-PLAN.md): the end of the day is answered. The music, the sounds and the light sink for 0.8 seconds; then the places where the thirty craft land light one after
// another from the Depot outwards, each group with its note, and the wave ends in a large chord and a large burst of sparks in the fleet's colour over the Depot. The next button's turning outline waits 3 seconds after it
const endBursts = makeBursts(THREE, s.g); let endCalm = false; const LAMP = new THREE.MeshBasicMaterial({ color: FCOL, fog: false }), FOOT = new THREE.MeshBasicMaterial({ color: '#fff3d6', fog: false });
async function answered() { const lights = []; s.scene.traverse((o) => { if (o.isLight) lights.push([o, o.intensity]); }); endCalm = true;
  const dim = (k) => { for (const [o, v] of lights) o.intensity = v * (1 - 0.12 * k); }; music({ stage: 3 }); await breath({ sec: 0.8, dim });
  const depot = PLACES.depot, D = [depot.x, 5, depot.z], col = `#${FCOL.getHexString()}`, eye = cam.position;
  const things = C.map((c) => { const [x, y, z] = c.kind === 'em' ? [HOSP[c.k][0], 15, HOSP[c.k][1]] : ends(c)[1], g = group(s.g, x, y, z), d = Math.hypot(x - eye.x, y - eye.y, z - eye.z); g.visible = false; g.userData.lamp = true;   // a slim lamp in the fleet's colour with a cream foot, sized by its distance so that every one is as tall in the picture
    B(g, 0, 0, d * 0.008, d * 0.008, 0, d * 0.12, '#ffffff', { mat: LAMP, shadow: false }); B(g, 0, 0, d * 0.016, d * 0.016, 0, d * 0.006, '#ffffff', { mat: FOOT, shadow: false });
    return { at: [x, y, z], on: () => { g.scale.y = 0.05; g.visible = true; tw(0.25, (k) => { g.scale.y = 0.05 + 0.95 * k; }).then(() => { after(1.4, () => tw(0.8, (k) => { g.scale.y = 1 - 0.8 * k; })); }); } }; });
  await lightWave({ from: D, things, sec: 2, size: 'l' }); const at = new THREE.Vector3(D[0], 38, D[2]);   /* over the Depot, high enough to be seen above the glass towers in front of it */ endBursts.burst('sparks', at, { size: 'l', colour: [col, col, '#fff3d6'], unit: unitFor(cam, at, $('view'), { person: 9 }) }); after(3, () => { endCalm = false; }); }
// ---- "Pause" (game/PART-2-PLAN.md, section 5.3, stage 3) ------------------------------------------------------------------------------------------------
// While a part plays the tray holds one still yellow button. A press stops the part's clock and every craft where it is (the rotors go on turning);
// a click on a craft then opens a sign with its name and its state. The rules board stays shut, and the time paused is taken off the wait that is counted.
let sayBefore = '';
// the craft that was clicked is drawn 1.25 times as large with a flat white ring round it, and a pin behind its sign turns pale while the sign is open (game/PROUD-PLAN.md, Part 2 stage 3, item 5; radius 2.4 and not 3.4, because the ring was 370 pixels wide in the test picture)
const lookRing = new THREE.Mesh(new THREE.TorusGeometry(2.4, 0.2, 8, 48), new THREE.MeshBasicMaterial({ color: '#ffffff', fog: false, depthTest: false })); lookRing.rotation.x = Math.PI / 2; lookRing.renderOrder = 50;
function palePins() { const sg = document.querySelector('.plate.craftsign'), q = sg && sg.getBoundingClientRect(); for (const e of document.querySelectorAll('.plate.pin')) { const r = e.getBoundingClientRect(), on = !!q && r.width > 0 && r.left < q.right && r.right > q.left && r.top < q.bottom && r.bottom > q.top; e.style.opacity = on ? '0.25' : ''; e.style.pointerEvents = on ? 'none' : ''; } }
// two white bars at the top of the picture while the sky is paused (item 6)
const pauseMark = document.createElement('div'); pauseMark.className = 'pausemark'; pauseMark.hidden = true; pauseMark.setAttribute('aria-hidden', 'true'); pauseMark.innerHTML = '<i></i><i></i>'; $('view').append(pauseMark);
const pauseBtn = () => { const b = btn('Pause', '', pauseDay); b.classList.add('pausebtn'); return b; };
function pauseDay() { if (!S.running || S.paused) return; S.paused = true; pauseMark.hidden = false; S.pausedAt = performance.now(); beep(520, 0.07); if (S.part === 'afternoon' && S.u < 2.5) windSound(false); streaks.classList.add('held');
  sayBefore = $('say').innerHTML; says(['The sky is holding still. Click any craft or pin to look at it.']); const b = btn('Carry on', 'sun', carryOn); b.classList.add('pausebtn'); setTray([b]); }
function carryOn() { if (!S.paused) return; const ms = performance.now() - S.pausedAt; S.paused = false; pauseMark.hidden = true; S.pausedMs += ms; S.heldMs += ms; for (const c of C) { c.offT += ms; c.wobbleTill += ms; c.pick.mesh.scale.setScalar(1); } dropPauseTag(); sentence.hide = true; sentenceOf = null; streaks.classList.remove('held'); beep(620, 0.07);
  if (S.part === 'afternoon' && S.u < 2.5) windSound(true); $('say').innerHTML = sayBefore; setTray([pauseBtn()]); }
function dropPauseTag() { lookRing.removeFromParent(); if (pauseTag) { pauseTag.cr.tag(null); pauseTag.tagPlate = null; pauseTag = null; } }
// the state of a craft, from the same places and rules that move it
function craftState(c) { const p = c.shown || basePos(c), stands = c.kind === 'em' ? [[HOSP[c.k][0], 15, HOSP[c.k][1]], [36, 0, 33]] : [c.A, c.B, c.groundSpot, c.awaySpot, c.landSpot];
  if (stands.some((e) => e && flat2(p, e[0], e[2]) < 4 && Math.abs(p[1] - e[1]) < 0.8)) return 'Landed';
  if (c.k === 29) return S.run.rules.way === 'none' && S.clock >= 1056 && S.clock < 1070 ? 'Waiting' : 'Flying';
  const st = c.st, u = S.u; if (st && st.run === S.run && st.kind === 'late' && u >= st.tE && u < st.hE) return 'Waiting';
  return rate(c, u) === 0 && (c.ovW < 0.01 || c.ovW > 0.9) ? 'Waiting' : 'Flying'; }
function lookAt(c) { pressed(c); if (pauseTag === c) { dropPauseTag(); return; } dropPauseTag(); sentence.hide = true; sentenceOf = null; const t = c.tagPlate = c.cr.tag(' '); if (t) { t.el.classList.add('craftsign'); t.el.innerHTML = `<b>${c.kind === 'taxi' ? 'Sky taxi' : 'Drone'} ${c.k}</b><span>${craftState(c)}</span>`; } pauseTag = c; c.cr.group.add(lookRing);
  const r = $('c').getBoundingClientRect(), q = window.sky.craftSpot(c.k - 1); found(DISCOVERIES, 'fleet.status', { at: q || [r.left + r.width / 2, r.top + r.height / 2] }); }
// while paused every craft can be clicked in a square of at least 44 pixels (48 are given)
function pausePicks() { if (!S.paused) return; const h = $('c').clientHeight; for (const c of C) { if (!c.shown) continue; const d = Math.hypot(c.shown[0] - cam.position.x, c.shown[1] - cam.position.y, c.shown[2] - cam.position.z), px = h / (2 * Math.tan(cam.fov * Math.PI / 360) * d) * c.cr.group.scale.x; c.pick.mesh.scale.set(Math.max(1, 48 / (px * 3.2)), Math.max(1, 48 / (px * 2.6)), Math.max(1, 48 / (px * 3.2))); } }
function clickCraft(c) { if (S.paused) { lookAt(c); return; } pressed(c); const t = c.tagPlate = c.cr.tag(`${c.kind === 'taxi' ? 'Sky taxi' : 'Drone'} ${c.k}. The autopilot is flying it by your rules.`); setTimeout(() => { if (t && t.el.isConnected && t.el.textContent.startsWith(c.kind === 'taxi' ? 'Sky taxi' : 'Drone')) c.cr.tag(null); }, 3000); }

// ---- every picture ---------------------------------------------------------------------------------------------------------------------------------
let windT = 0;
s.tick = (t) => { town.tick(t); if (!S.paused) windT = t; pausePicks(); for (const c of C) c.cr.tick(t); layoutPins();
  // the shared town's clouds drift at the height of this level's camera: a cloud that comes near the camera is hidden, so that it never fills the picture
  const cp = cam.position; for (const cl of town.clouds.list) { const q = cl.p.getWorldPosition(wv); cl.p.visible = Math.hypot(q.x - cp.x, q.y - cp.y, q.z - cp.z) > 90; }
  if (S.step === 'end') { endLook(cp); endBursts.tick(Math.min(0.2, (performance.now() - (S.endLast || performance.now())) / 1000)); const now = performance.now(), dt = Math.min(0.2, (now - (S.endLast || now)) / 1000) * SPEED; S.endLast = now; for (const c of C) if (c.kind !== 'em') c.tau += dt; }
  const run = S.run, part = S.part, u = S.u, r = run && run.rules;
  // market day
  const market = part === 'morning' && u >= 5; pile.visible = market; marketSign.hide = !market;
  // the strong wind
  const windy = part === 'afternoon' && S.running && u < 2.5, lean = part === 'afternoon' && S.running ? win(u, 0, 2.5, 0.4) : 0;
  streaks.hidden = !windy; windSign.hidden = !windy; for (const tr of trees) tr.rotation.z = tr.userData.z0 - 0.16 * lean * (1 + 0.15 * Math.sin(windT * 6 + tr.position.x));
  if (sock) { if (lean > 0) { sock.rotation.y = Math.PI / 2; sock.rotation.x = -0.05; sock.rotation.z = Math.sin(windT * 11) * 0.1; } else { sock.rotation.y = sockY; sock.rotation.x = 0; } }
  // the closed pad
  const closed = part === 'afternoon' && run && u >= 5 && u < 7.5; repair.visible = closed; repairSign.hide = !closed;
  for (const [n, p] of town.pads.entries()) p.setLights(!(closed && n === run.closedIdx));
  if (closed) { const p = padAt(run.closedIdx); repair.position.set(p[0], p[1], p[2]); repairSign.pos.set(p[0], p[1] + 6, p[2]); }
  const next = part === 'afternoon' && run && r.pad === 'next' && u >= 5 && u < 7.5; walkerPad.group.visible = next;
  if (next) { const a = run.nearPad, b = padAt(run.closedIdx), k = clamp((u - 5) / 2.5), x = a[0] + (b[0] - a[0]) * k, z = a[2] + (b[2] - a[2]) * k; walkerPad.set(x + 3, Math.max(groundAt(x + 3, z), Math.min(a[1], b[1])), z, Math.atan2(b[0] - a[0], b[2] - a[2])); }
  // Drone 17's broken sensor
  const broken = part === 'evening' && run; sensorLight.visible = broken && Math.sin(t * 13) > -0.2; sensorSign.hide = !broken || S.step === 'day' || S.step === 'rules'; if (broken) sensorSign.pos.set(d17.cr.x, d17.cr.y + 9, d17.cr.z);
  const help = broken && r.sensor === 'land'; walker17.group.visible = help;
  if (help) { const L = d17.landSpot, k = clamp((u - 0.6) / 1.9); walker17.set(L[0] + 9 - 6.5 * k, L[1], L[2] + 1, -Math.PI / 2); }
  // the plane on its way in, and the cleared path of the emergency drone
  if (S.planeEv && S.running && u >= S.planeEv.u0) { const k = clamp((u - S.planeEv.u0) / (S.planeEv.tE - S.planeEv.u0)); town.plane.craft.set(-20 + 56 * k, 22 - 5 * k, 15, Math.PI / 2); }
  const bandOn = part === 'evening' && r && r.way === 'wide' && S.clock >= 1049 && e29Frac(S.clock, 'wide') < 1; band.visible = bandOn;
  if (bandOn) { const p = d29.shown || e29Pos(), q = [36, 22, 27], from = [p[0], 22, p[2]], len = Math.max(0.1, Math.hypot(q[0] - from[0], q[2] - from[2])); band.position.set((from[0] + q[0]) / 2, 22, (from[2] + q[2]) / 2); band.rotation.y = Math.atan2(q[0] - from[0], q[2] - from[2]); band.scale.set(9, 1, len); }
  layout(); dodge(); keepTags(); palePins(); feelTick(t); placeSpot(); };
// a craft's small sign near the edge of the picture is moved sideways so that its words stay whole inside the picture
function keepTags() { const v = $('view').getBoundingClientRect(); for (const c of C) { const t = c.tagPlate; if (!t || !t.el || !t.el.isConnected) continue;
    const m = parseFloat(t.el.style.marginLeft) || 0, r = t.el.getBoundingClientRect(), L = r.left - m, R = r.right - m; let k = 0;
    if (R > v.right - 10) k = v.right - 10 - R; if (L + k < v.left + 10) k = v.left + 10 - L; if (Math.abs(k - m) > 0.5) t.el.style.marginLeft = k ? `${k}px` : '';
    if (t.el.classList.contains('craftsign')) { const n = parseFloat(t.el.style.marginTop) || 0, T = r.top - n, B = r.bottom - n; let q = 0; if (T < v.top + 10) q = v.top + 10 - T; if (B + q > v.bottom - 10) q = v.bottom - 10 - B; if (Math.abs(q - n) > 0.5) t.el.style.marginTop = q ? `${q}px` : ''; } } }
// a sign (market day, closed for repair, the broken sensor) that a pin would cover is lifted above the pins, so that its words stay whole
function dodge() { const pins = visiblePins().filter((p) => !p.hide && p.el.style.display !== 'none').map((p) => p.el.getBoundingClientRect());
  for (const sg of [marketSign, repairSign, sensorSign]) { if (sg.hide || sg.el.style.display === 'none') { sg.lift = 0; sg.el.style.marginTop = ''; continue; }
    const r = sg.el.getBoundingClientRect(), base = { top: r.top + (sg.lift || 0), bottom: r.bottom + (sg.lift || 0), left: r.left, right: r.right }; let lift = 0;
    for (let k = 0; k < 6; k++) { const hit = pins.filter((q) => q.right > base.left && q.left < base.right && q.bottom > base.top - lift && q.top < base.bottom - lift); if (!hit.length) break; lift = base.bottom - Math.min(...hit.map((q) => q.top)) + 16; }
    if (lift !== (sg.lift || 0)) { sg.lift = lift; sg.el.style.marginTop = lift ? `${-lift}px` : ''; } } }

// the last picture, from the Hill Top at 19:00: the red glass is fainter so that the dusk sky keeps its colour, and a craft that passes right in front of the family is not drawn
function endLook(cp) { if (!S.endGlass) { S.endGlass = true; for (const g of glass.values()) g.group.traverse((m) => { if (m.isMesh && m.material.map) m.material.opacity = 0.22; });
    // a pad within 20 units of the last picture's eye (−66, −36) keeps its lights but not its tall cone of light, which would stand like a pane of glass in front of the tower
    for (const pd of town.pads.values()) { const w = pd.group.getWorldPosition(new THREE.Vector3()); if (Math.hypot(w.x + 66, w.z + 36) < 20) pd.group.traverse((m) => { if (m.isMesh && m.material.blending === THREE.AdditiveBlending && m.geometry.type === 'CylinderGeometry') m.scale.setScalar(0); }); } }
  for (const c of C) if (c.shown) c.cr.group.visible = Math.hypot(c.shown[0] - cp.x, c.shown[1] - cp.y, c.shown[2] - cp.z) > 16; }
// ---- the feel (LOOK-AND-FEEL-UPGRADE.md, part B): the camera breathes and leans, presses answer, landings are felt, the day ends in a wave of light ----
const FEEL = { seen: {}, lean: null, idle: 0, hover: null, lastThud: 0, lastLoud: 0, rows: false, waved: false };
// B5.6: no two loud sounds start at the same instant; the second waits a tenth of a second
function loud(fn) { const now = performance.now(), wait = Math.max(0, FEEL.lastLoud + 100 - now); FEEL.lastLoud = now + wait; if (wait) setTimeout(fn, wait); else fn(); }
// B1.3: the camera leans 6 per cent of the way to a place in 0.4 seconds and eases back in 0.8
function lean(x, y, z) { FEEL.lean = { p: [x, y, z], t0: performance.now() }; }
function leanK() { const L = FEEL.lean; if (!L) return 0; const t = (performance.now() - L.t0) / 1000 * SPEED; if (t >= 1.2) { FEEL.lean = null; return 0; } return t < 0.4 ? ease(t / 0.4) : 1 - ease((t - 0.4) / 0.8); }
/* Two circles for the camera (REVIEW-independent.md, Thirty in the Sky, and DIRECTOR-AFTER-REVIEW.md, points 2 and 7). While a part runs it flies the low
   circle, 78 out and 34 up, so that the Sky Tower is in the middle distance and the craft pass close in front of it; when the part ends it glides up in
   1.2 seconds to the high circle, 104 out and 66 up, so that every pin of the part can be seen. The buttons do not wait for either glide. */
const rig = { from: 0, to: 0, t0: 0 };
const rigK = () => rig.from + (rig.to - rig.from) * ease(clamp((performance.now() - rig.t0) / 1000 * SPEED / 1.2));
function setRig(to) { const v = rigK(); Object.assign(rig, { from: v, to, t0: performance.now() }); }
/* One low cut in each run (DIRECTOR-AFTER-REVIEW.md, point 2): for two seconds of the part's clock (one second on a faster repeat, since the clock then
   runs twice as fast) the camera comes down among the people at the moment that matters, then goes back up. The clock does not stop, so no wait grows. */
// The three low views are placed by hand (the director, after the review): the market street with its stallholders looking up as the extra parcels
// fly over, the repair crew at the closed pad, and the hospital roof with its nurses as the emergency drone lifts off in its blue light. People stand
// 6 to 10 units from the camera, so that they are more than 100 pixels tall, and nothing stands between the camera and them.
const stallholders = [[27, 1.4, -2.1], [29.6, 1.9, -2.35], [32.6, 1.3, -2.55]].map(([x, z, h]) => baker(s.g, { at: [x, 0, z], heading: h }).lookUp(true));
const roofNurses = [[-62, -4.2, -1.3], [-62.2, -10.2, -1.85]].map(([x, z, h]) => nurse(s.g, { at: [x, 15, z], heading: h }).lookUp(true));
function chooseCut(run) {
  if (run.part === 'morning') return { u: 5.6, eye: [22, 2.9, -1.2], at: [33, 3.9, 1.5] };
  if (run.part === 'afternoon') { const p = padAt(run.closedIdx); return { u: 5.4, T: p, at: [p[0], p[1] + 2.2, p[2]], near: true }; }
  return { u: 5.2, eye: [-70, 17.6, -7], at: [-56, 18.6, -7] }; }
// where the low camera stands: 12 to 16 units from the place at a child's eye height, on open ground (never inside a building or under a roof), never
// looking through the red glass of a no-fly square, and where it can see the people at the place, or at least the air just above them; among the
// spots that pass, the one nearest the high camera's side is taken, so that the picture keeps the same side of the town
const cutRay = new THREE.Raycaster();
function* cutEyeGen(T, eye, A, near = false) { const base = Math.atan2(eye[0] - T[0], eye[2] - T[2]), closed = Mo.closedCells(R); cutRay.camera = cam;
  const inGlass = (px, pz) => closed.some(([i, j]) => Math.abs(px - (12 * i - 81)) < 6.8 && Math.abs(pz - (12 * j - 69)) < 6.8);
  const solid = (o, d, far) => { cutRay.set(o, d); cutRay.far = far; try { return cutRay.intersectObject(town.group, true).some((h) => h.object.visible !== false && h.object.material && !h.object.material.transparent); } catch (e) { return false; } };
  const clear = (E, y) => { const o = new THREE.Vector3(...E), d = new THREE.Vector3(T[0], T[1] + y, T[2]).sub(o), len = d.length(); return !solid(o, d.normalize(), len - 3); };
  // how much of the picture is open: nine rays across the view; a ray that meets a wall in the near half of the way to the place counts as blocked
  const open = (E, A) => { const o = new THREE.Vector3(...E), f = new THREE.Vector3(...A).sub(o), len = f.length(); f.normalize();
    const r = new THREE.Vector3().crossVectors(f, new THREE.Vector3(0, 1, 0)).normalize(), u = new THREE.Vector3().crossVectors(r, f), t = Math.tan(25 * Math.PI / 180); let n = 0;
    for (const sx of [-1.4, 0, 1.4]) for (const sy of [-0.7, 0, 0.7]) { const d = f.clone().addScaledVector(r, sx * t).addScaledVector(u, sy * t).normalize(); if (!solid(o, d, len * 0.6)) n++; }
    return n / 9; };
  let best = null, bs = -Infinity;
  for (const dist of near ? [7, 8.5, 10] : [11, 15, 19]) for (let n = 0; n < 16; n++) { const a = base + (n % 2 ? 1 : -1) * Math.ceil(n / 2) * Math.PI / 8, x = T[0] + Math.sin(a) * dist, z = T[2] + Math.cos(a) * dist;
    const sq = toSquare(x, z); if (!['grass', 'road', 'park', 'square', 'meadow', 'fields', 'hill'].includes(kindAt(sq.c, sq.r))) continue;
    let through = false; for (let f = 0; f <= 1.001 && !through; f += 0.05) through = inGlass(x + (T[0] - x) * f * 0.85, z + (T[2] - z) * f * 0.85); if (through) continue;
    for (const lift of [1.8, 3.2]) { const E = [x, Math.max(groundAt(x, z), T[1]) + lift, z];
      if (solid(new THREE.Vector3(x, 80, z), new THREE.Vector3(0, -1, 0), 80 - E[1] - 0.3)) continue;
      yield; const sc = 8 * open(E, A) + (clear(E, 1.5) ? 3 : 0) + (clear(E, 6) ? 1 : 0) - n * 0.08 - (dist - 11) * 0.06 - (lift > 2 ? 0.4 : 0); if (sc > bs) { bs = sc; best = E; } } }
  S.cutScore = bs; return best || [T[0], T[1] + 3, T[2] + 18]; }
// the search runs a few spots in each frame (stepCut, called by the tick), so that pressing a start button never stalls the picture
function stepCut(budget) { const c = S.cut; if (!c || !c.gen || c.eye) return; const t0 = performance.now(); for (;;) { const r = c.gen.next(); if (r.done) { c.eye = r.value; c.gen = null; S.cutMs = Math.round(performance.now() - c.t0); return; } if (performance.now() - t0 > budget) return; } }
function cutView(eye) { const c = S.cut; if (!c || !S.running || c.run !== S.run || S.paused) return null;   /* while paused the street view gives way to the view of the town, where the craft and the pins can be clicked */ const r = 0.4, u0 = c.u - 0.5, k = win(S.u, u0, u0 + 2 - r, r); if (k <= 0) return null;
  if (!c.eye) stepCut(1e9);
  return [k, c.eye, c.at]; }
function camera(t) { if (S.step === 'end') return; stepCut(8); const idle = !S.running && !S.boardOpen; FEEL.idle += ((idle ? 1 : 0) - FEEL.idle) * 0.05;
  const th = theta + FEEL.idle * (0.5 * Math.PI / 180) * Math.sin(t * Math.PI * 2 / 18);   // B1.2: half a degree over 9 seconds and back
  const q = rigK(), R0 = CAM_R + (78 - CAM_R) * q, H0 = CAM_H + (34 - CAM_H) * q, ahead = 14 - 8 * q;
  let eye = [CEN[0] + R0 * Math.sin(th), H0, CEN[2] + R0 * Math.cos(th)], at = [CEN[0] - ahead * Math.sin(th), CEN[1] + 4 * q, CEN[2] - ahead * Math.cos(th)]; const k = 0.06 * leanK();
  if (k > 0) { const P = FEEL.lean.p; eye = eye.map((v, i) => v + (P[i] - v) * k); at = at.map((v, i) => v + (P[i] - v) * k); }
  // the cut jumps (a glide from the high circle to street level would pass through towers); a quick dip of the picture hides each jump
  let fov = 40 + 4 * q; const cv = cutView(eye); if (cv) { const [w, E, A] = cv; if (w >= 0.5) { eye = E; at = A; fov = 50; } }
  const near = S.nearView = !!(cv && cv[0] >= 0.5);
  /* REVIEW-played.md, third play: in the morning's low view in Market Row a car or bus once drove through the camera and filled the picture with a dark
     block. While a low view is on, any vehicle of the town within a few units of the camera is left out of the picture. */
  for (const v of (town.traffic && town.traffic.list) || []) v.p.visible = !(near && Math.hypot(v.x - eye[0], v.z - eye[2]) < 5 + v.len / 2);   // in a low view a craft close by is drawn nearer its true size, so it does not fill the picture for (const c of C) for (const h of c.halo) h.scale.setScalar(near ? 1.2 : 3.4);
  const dip = cv && !S.paused ? Math.max(0, 1 - Math.abs(cv[0] - 0.5) / 0.5) : 0; if (!dipEl.isConnected) $('view').append(dipEl); dipEl.style.opacity = (dip * dip * 0.92).toFixed(3);
  s.eye = eye; s.at = at; s.fov = fov; }
const dipEl = Object.assign(document.createElement('div'), { className: 'dip' });
// small things that open and fade: sparks (B2.1), the white ring of a close call (B3.1), dust rings of landings (B3.5) and the day's wave of light (B3.3)
const fxList = [];
const SPARK = new THREE.BoxGeometry(1.3, 1.3, 1.3), RING = new THREE.RingGeometry(0.82, 1, 40);
function sparks(p, colour, r = 9) { for (let i = 0; i < 8; i++) { const m = new THREE.Mesh(SPARK, new THREE.MeshBasicMaterial({ color: colour, transparent: true, depthWrite: false })); m.position.set(...p); s.g.add(m); const a = i * Math.PI / 4;
  fxList.push({ m, t0: performance.now(), d: 0.4, f: (k) => { m.position.set(p[0] + Math.cos(a) * r * ease(k), p[1] + 0.4 * Math.sin(k * Math.PI), p[2] + Math.sin(a) * r * ease(k)); m.material.opacity = 1 - k; m.scale.setScalar(1 - 0.5 * k); } }); } }
function ring(p, colour, r0, r1, d, op = 0.9, flat = true) { const m = new THREE.Mesh(RING, new THREE.MeshBasicMaterial({ color: colour, transparent: true, depthWrite: false, side: THREE.DoubleSide })); m.position.set(...p); if (flat) m.rotation.x = -Math.PI / 2; m.renderOrder = 4; s.g.add(m);
  fxList.push({ m, t0: performance.now(), d, f: (k) => { m.scale.setScalar(r0 + (r1 - r0) * ease(k)); m.material.opacity = op * (1 - k); if (!flat) m.lookAt(cam.position); } }); return m; }
function stepFx() { const now = performance.now(); for (let i = fxList.length - 1; i >= 0; i--) { const f = fxList[i], k = clamp((now - f.t0) / 1000 * SPEED / f.d); f.f(k); if (k >= 1) { f.m.removeFromParent(); f.m.material.dispose(); fxList.splice(i, 1); } } }
// B2.1: a press on a craft: the note, a swell to 1.15 that settles in 0.18 seconds, and eight sparks of the fleet's colour
function pressed(c) { beep(700, 0.07); tw(0.18, (k) => { c.swell = 1 + 0.15 * Math.sin(Math.PI * k); }).then(() => { c.swell = 1; }); sparks(c.shown || basePos(c), FCOL); }
// B2.2: a craft under the pointer brightens (a soft halo of the fleet's colour) and lifts 0.3, and the pointer is a hand (the kit does the hand)
const halo = new THREE.Mesh(new THREE.SphereGeometry(1, 16, 12), new THREE.MeshBasicMaterial({ color: FCOL, transparent: true, opacity: 0.28, depthWrite: false, blending: THREE.AdditiveBlending })); halo.visible = false; s.g.add(halo);
const ray = new THREE.Raycaster(), ndc = new THREE.Vector2();
$('c').addEventListener('pointermove', (e) => { const r = $('c').getBoundingClientRect(); ndc.set((e.clientX - r.left) / r.width * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1); ray.setFromCamera(ndc, cam);
  let best = null, bd = Infinity; if (!S.boardOpen && S.step !== 'end') for (const c of C) { const h = ray.intersectObject(c.pick.mesh, false)[0]; if (h && h.distance < bd) { bd = h.distance; best = c; } } FEEL.hover = best; });
$('c').addEventListener('pointerleave', () => { FEEL.hover = null; });
// B3.1 and B3.2: the moment something goes wrong
const edge = document.createElement('div'); edge.className = 'edge'; $('view').append(edge);
function redEdge() { edge.classList.remove('go'); void edge.offsetWidth; edge.classList.add('go'); }
function moment(ev) { FEEL.last = ev.fx || ev.kind; FEEL.seen[FEEL.last] = (FEEL.seen[FEEL.last] || 0) + 1; lean(ev.x, ev.kind === 'close' ? 21 : 12, ev.z);
  if (ev.kind === 'close') { loud(() => whoosh()); const who = (ev.who || []).filter(Boolean); const p = who.length ? who.reduce((a, c) => a.map((v, i) => v + c.shown[i] / who.length), [0, 0, 0]) : [ev.x, 21, ev.z]; ring(p, '#ffffff', 2, 13, 0.6, 0.95, false); }
  if (ev.fx === 'school' || ev.fx === 'herons' || ev.fx === 'plane') redEdge(); }
// B3.5: a landing is felt: the shadow closes up (the town's shadow does this), a ring of dust opens, the pad's lights run once and thud plays (softly, and not more than once in two seconds)
function landed(c, p) { FEEL.lands = (FEEL.lands || 0) + 1; ring([p[0], p[1] + 0.15, p[2]], '#d9c7a4', 1, 5.5, 0.6, 0.75);
  if (c.padIdx >= 0 && Math.hypot(p[0] - padAt(c.padIdx)[0], p[2] - padAt(c.padIdx)[2]) < 7) { const pd = town.pads[c.padIdx]; pd.setLights(false); setTimeout(() => pd.setLights(true), 140); setTimeout(() => pd.setLights(false), 280); setTimeout(() => pd.setLights(true), 420); }
  const now = performance.now(); if (now - FEEL.lastThud > 2000) { FEEL.lastThud = now; loud(() => thud(true)); } }
// B3.3: a good result: a wave of warm light of the fleet's colour runs outward from the Sky Tower in 1.2 seconds, the people it passes cheer, and the ding plays
function goodWave() { FEEL.last = 'wave'; FEEL.seen.wave = (FEEL.seen.wave || 0) + 1; const T = town.places.skyTower ? [town.places.skyTower.x, 0.4, town.places.skyTower.z] : [-3, 0.4, -3]; ring(T, FCOL, 2, 120, 1.2, 0.7); ring([T[0], 0.5, T[2]], '#fff1c4', 1, 100, 1.2, 0.45);
  for (const p of [...Object.values(town.people).flat(), ...town.children]) { const d = Math.hypot(worldX(p) - T[0], worldZ(p) - T[2]); setTimeout(() => { if (p.wave) p.wave(); }, d / 120 * 1200 / SPEED); }
  setTimeout(() => chime(), 300); }
// B3.4: the day's result rows arrive one at a time: the picture, then the sentence, then the mark, which draws itself with its own small sound
function rowsArrive(box) { [...box.querySelectorAll('.dc')].forEach((r, i) => { r.style.setProperty('--d', `${i * 0.35}s`); r.classList.add('arrive'); const m = r.querySelector('.mark');
  setTimeout(() => { if (m.classList.contains('g')) beep(988, 0.09); else if (m.classList.contains('f')) beep(587, 0.09); else beep(262, 0.12, 'sine', 0.06); }, (i * 0.35 + 0.3) * 1000); }); }
// B2.6: a count that changes rolls to its new value in 0.3 seconds and swells once
function rollCount(b, k, n) { const from = shownCount[k] ?? n; shownCount[k] = n; const span = b.querySelector('span'); if (from === n) { span.textContent = Mo.COUNT_LABEL[k](n); return; }
  b.classList.remove('swell'); void b.offsetWidth; b.classList.add('swell'); const t0 = performance.now();
  const step = () => { const q = clamp((performance.now() - t0) / 300); span.textContent = Mo.COUNT_LABEL[k](Math.round(from + (n - from) * q)); if (q < 1) requestAnimationFrame(step); }; step(); }
// B6.1: the shared sky lays the cloud shadows on the town itself; B6.3: in the strong wind the clouds stream
let windOff = 0, lastT = 0;
let fleetHum = null;   // B5.2: the fleet's hum, louder when craft are near the camera (it starts with the first part, after the child's first press)
function feelTick(t) { const dt = Math.max(0, t - lastT); lastT = t; camera(t); stepFx();
  if (S.running && !fleetHum) { try { fleetHum = hum('drone'); } catch (e) { fleetHum = { near() {}, stop() {} }; } }
  if (fleetHum) { const cp = cam.position; let dmin = Infinity; for (const c of C) if (c.shown) dmin = Math.min(dmin, Math.hypot(c.shown[0] - cp.x, c.shown[1] - cp.y, c.shown[2] - cp.z)); try { fleetHum.near(S.step === 'end' ? 0.15 : clamp(1 - (dmin - 90) / 120) * (S.running ? 1 : 0.4)); } catch (e) { /* no sound */ } }
  const windy = S.part === 'afternoon' && S.running && S.u < 2.5; if (windy && !S.paused) windOff += dt * 18;
  town.clouds.list.forEach((cl, i) => { if (windOff) cl.p.position.x = ((cl.p.position.x + windOff + 260) % 520 + 520) % 520 - 260; const q = cl.p.getWorldPosition(wv), cp = cam.position; cl.p.visible = Math.hypot(q.x - cp.x, q.y - cp.y, q.z - cp.z) > 90; });   // hidden near the camera after the wind has moved it
  const h = FEEL.hover; halo.visible = !!h && S.step !== 'end'; if (h) { const p = h.shown; halo.position.set(p[0], p[1] + 1.2, p[2]); halo.scale.setScalar(h.kind === 'taxi' ? 4.2 : 3.4); } }

// ---- counting for the lessons -----------------------------------------------------------------------------------------------------------------------
let waitFrom = null, held0 = 0, seenControl = false;
/* The wait is stamped the moment the buttons change (a watcher on the page), not by a timer: on the slow recording machine a timer fires up to a second late, and that lateness was being counted as waiting. */
function watchWait() { const can = !!document.querySelector('#tray button:not(:disabled):not(.pausebtn), .board:not([hidden]) button:not(:disabled)');
  if (can) { if (!seenControl) { seenControl = true; counts.firstAction = Math.round(performance.now() / 100) / 10; }
    if (waitFrom !== null) { const w = (performance.now() - waitFrom - (S.heldMs - held0)) / 1000 * SPEED; counts.longestWait = Math.max(counts.longestWait, Math.round(w * 10) / 10); waitFrom = null; } }
  else if (seenControl && waitFrom === null) { waitFrom = performance.now(); held0 = S.heldMs; } }
new MutationObserver(watchWait).observe(document.body, { subtree: true, childList: true, attributes: true, attributeFilter: ['disabled', 'hidden'] });
setInterval(watchWait, 100);

// ---- for the play script -------------------------------------------------------------------------------------------------------------------------------
window.sky = { crafts: () => C.map((c) => { const h = $('c').clientHeight, p = c.shown || [0, 0, 0], q = new THREE.Vector3(...p).project(cam).z < 1 ? window.sky.craftSpot(c.k - 1) : [-999, -999], d = Math.hypot(p[0] - cam.position.x, p[1] - cam.position.y, p[2] - cam.position.z), k = h / (2 * Math.tan(cam.fov * Math.PI / 360) * d) * c.cr.group.scale.x; return { k: c.k, kind: c.kind, at: p, x: q[0], y: q[1], px: Math.min(3.2 * k * c.pick.mesh.scale.x, 2.6 * k * c.pick.mesh.scale.y), state: S.run ? craftState(c) : '' }; }),   // for --pause of play.mjs
  S, R, counts, get step() { return S.step; }, record: () => { try { return localStorage.getItem('skyroutes.v1'); } catch (e) { return null; } },
  rule(card, choice) { if (card === 'zones') { for (const [a, v] of Object.entries(choice)) if (!Mo.lockedAreas(S.pads)[a] && R.zones[a] !== v) { R.zones[a] = v; counts.decisions++; } updateGlass(); if (!board.hidden) renderBoard(); return true; }
    const c = Mo.CARDS[card].choices.find(([v, w]) => v === choice || w === choice); return c ? setRule(card, c[0]) : false; },
  pinSpot(n) { const p = visiblePins().filter((q) => !q.hide)[n]; if (!p) return null; const r = p.el.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; },
  // for engage.mjs only: the lamps lit by the wave at the end, the sparks in the air, and where the Depot is in the picture
  ending: () => { const v = new THREE.Vector3(PLACES.depot.x, 42, PLACES.depot.z).project(cam), h = $('c').getBoundingClientRect(); return { lit: s.g.children.filter((g) => g.userData.lamp && g.visible).length, sparks: endBursts.alive(), calm: endCalm, depot: [Math.round((v.x + 1) / 2 * h.width), Math.round((1 - v.y) / 2 * h.height)] }; },
  day: () => dayNow(), runs: S.runs, pins: () => visiblePins().length,
  pads: () => [...S.pads], lowCheck: () => { const e = cam.position, L = (town.traffic && town.traffic.list) || []; const vis = L.filter((v) => v.p.visible); return { lowView: !!S.nearView, hiddenVehicles: L.length - vis.length, nearestShownVehicle: vis.length ? Math.round(Math.min(...vis.map((v) => Math.hypot(v.x - e.x, v.z - e.z) - v.len / 2)) * 10) / 10 : null }; },
  // for feel.mjs only: what the last felt moment was, and where a craft is on the screen
  clouds: () => ({ cam: cam.position.toArray().map(Math.round), list: town.clouds.list.map((c) => [...c.p.getWorldPosition(new THREE.Vector3()).toArray().map(Math.round), c.p.visible]) }),
  feel: FEEL, craftSpot(i) { const c = C[i]; if (!c || !c.shown) return null; const v = new THREE.Vector3(...c.shown).project(cam), r = $('c').getBoundingClientRect(); return [r.left + (v.x + 1) / 2 * r.width, r.top + (1 - v.y) / 2 * r.height]; },
  // for check.mjs only: runs a part at once, with no animation, and returns what it brought
  run: async (part) => { const r = await runPart(part, { instant: true }); return r && r.events.map((e) => ({ min: e.min, kind: e.kind, fx: e.fx, card: e.card, text: e.text })); } };

// ---- the start ----------------------------------------------------------------------------------------------------------------------------------------
computeRoutes(); for (const c of C) { if (c.kind !== 'em') { const [A, Bp] = [c.A, c.B]; c.hd = Math.atan2(A[0] - Bp[0], A[2] - Bp[2]); } }
setScene(s); start(); layout();
requestAnimationFrame(() => requestAnimationFrame(() => document.body.classList.add('ready')));   // B4.3: the page fades in once the first picture is drawn
const AT = QS.get('at');
if (!AT) await restoreTries();
if (['afternoon', 'evening', 'day'].includes(AT)) {
  await runPart('morning', { instant: true }); if (AT !== 'afternoon') await runPart('afternoon', { instant: true }); if (AT === 'day') await runPart('evening', { instant: true });
  if (AT === 'day') openDay(); else afterPart(S.runs[AT === 'afternoon' ? 'morning' : 'afternoon'].at(-1));
} else showFirst();

// ---- what can be pressed (the click revision, CLICKABLE-AND-CLUTTER.md, 7 December 2026) ----------------------------------------------------------
// the buttons, the keys of the rule desk and of the surprise card, the pins (they open their sentence), the tab and the runs of the day card. A choice
// key that is chosen now and a run that is shown now are not pressable. The thirty craft answer a click with a tag but change nothing: they are toys,
// and so are the four counts (they make their pins jump); neither gets the effects or a lure
discoveryGlass(DISCOVERIES, { slip: 'top' });
skyPress({ title: 'Thirty in the Sky', press: '.desk .cb, .plate.pin, .dtab, .daycard .rb, .daycard .pg, .daycard .again', next: '.spot .cb.nx',
  off: (el) => (endCalm && !!el.closest('.tray')) || (el.classList.contains('cb') && el.classList.contains('on') && !!el.closest('.ch')) || (el.classList.contains('rb') && el.classList.contains('on')) });
