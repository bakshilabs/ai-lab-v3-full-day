// Sky Rules, step 3 of Sky Routes, built exactly from BRIEF.md in this folder. Every word on the screen is a placeholder and comes from the brief.
// The child paints no-fly zones on the town, sets the gap and the heights, and sends eight flights in three waves. The sums are in model.js.
import { $, btn, esc, ui, says, setStep, setPlace, meter, MARK } from '../../../level-kit/shell.js';
import { skyPress } from '../../press/press.js';
import { heldBreath, bright } from '../../district/tune.js';
import { glass, found } from '../../../discovery/discovery.js';
import { DISCOVERIES } from '../../district/discoveries.js';
import { speakable } from '../../../explorer/speak.js';
import { THREE, newScene, setScene, start, glide, plate, project, cam, canvas, QS, SPEED, ease, hot, view } from '../../../level-kit/stage.js';
import { beep, chime, jingle } from '../../../level-kit/sound.js';
import { buildDistrict, districtLook, applyLook } from '../../district/district.js';
import { drone, taxi, noFly, fleetColour } from '../../district/craft.js';
import { SKY_CELLS, cellOf, cellMiddle } from '../../district/routes.js';
import { AREAS, CLOSED, POINTS, SITES, groundAt } from '../../district/layout.js';
import { whoosh, alert, flap, bell, thud, hum, ambience } from '../../district/sky-sound.js';
// the town's quiet open air for three in the afternoon, from the child's first press (LOOK-AND-FEEL-UPGRADE.md B5 1; added with the sound, SOUND-NOTES.md)
window.addEventListener('pointerdown', () => { try { ambience(15); } catch (e) { /* no sound */ } }, { once: true, capture: true });
import { runTest, lockedCells, rulesRecord, parseCells, GAP_WORDS } from './model.js';

const T0 = performance.now();
setPlace({ number: 3, town: 'Sky Routes', level: 'Sky Rules', label: 'This is a trial level. Its words are placeholders.' });
const PART = '3-sky-rules', KEY = 'skyroutes.v1';

// ---- the record: colour and pads are read; rules is written -------------------------------------------------------------------------------
const readRecord = () => { try { const r = JSON.parse(localStorage.getItem(KEY) || '{}'); return r && typeof r === 'object' && !Array.isArray(r) ? r : {}; } catch (e) { return {}; } };
const REC = readRecord();
const COLOUR = ['orange', 'teal', 'pink', 'purple'].includes(REC.colour) ? REC.colour : 'orange';
const PADS = Array.isArray(REC.pads) && REC.pads.length === 3 && new Set(REC.pads).size === 3 && REC.pads.every((n) => Number.isInteger(n) && n >= 1 && n <= 8) ? REC.pads : [1, 3, 6];
const FC = fleetColour(COLOUR);
function writeRules(rules) { try { const r = readRecord(); r.rules = rulesRecord(rules); localStorage.setItem(KEY, JSON.stringify(r)); } catch (e) { /* the level still plays without a record */ } }

// ---- the words, every one from the brief ---------------------------------------------------------------------------------------------------
const W = {
  open: ['Drones in the sky today: 8. The autopilot will fly them all, and it will do exactly what your rules say.', 'It can see buildings and flies round them by itself. It knows nothing about the school, the herons or the aeroplanes unless you tell it.', 'Paint no-fly zones on the town, set the gap and the heights, and then send out the flights.'],
  firstPaint: 'Drones will not enter a red square. They will find a way round.',
  gap: (g) => `Drones will now keep ${g} drones' length apart.`,
  two: 'Drones going out will fly low, and drones coming back will fly high.', one: 'Every drone will fly at the same height.',
  taxiSay: 'The autopilot took the shortest way. Nobody had told it about the school.',
  headOn: (a, b) => `Flights ${a} and ${b} are flying towards each other at the same height.`, waiting: 'Two flights are waiting for each other.', noWay: 'A drone could not find a way and stayed on the ground.',
  over: { school: (c) => `${c} is over the school.`, lake: (c) => `${c} is over Heron Lake.`, planes: (c) => `${c} is in the aeroplanes' way.` },
  faster: 'The flights go by faster this time.',
  speech: { school: 'We cannot hear the lesson.', lake: 'The herons have flown off their nests.', planes: 'I had to climb away from a drone.' },
  names: { school: 'The school', lake: 'Heron Lake', planes: "The aeroplanes' way in" }, padHere: 'A pad is here, so drones must fly here.',
  locked: 'Drones must be able to land here.', closed: 'Always closed',
  // placeholder sentences added after the played review (6 Dec 2026), not from the brief: what "Always closed" means, and why a place with a pad cannot be closed
  closedWhy: ['No drone may fly over these tall towers.', 'No drone may fly over the runway.'],
  padWhy: { school: 'One of your landing pads is on the school roof, so the school cannot be closed to drones.', lake: 'One of your landing pads is at Heron Lake, so the lake cannot be closed to drones.', planes: "One of your landing pads is in the aeroplanes' way in, so it cannot be closed to drones." },
  res: { area: 'The autopilot flew over a place it should keep away from, because no rule told it not to.', close: 'The gap rule let flights come very close to each other.', headOn: 'Flights going out and flights coming back met at the same height.', big: 'With a very big gap, flights spend a long time waiting for each other.', long: 'Some no-fly zones are where nobody needed them, so flights had a long way round.', all: 'Every flight kept to your rules, and every flight was safe and on time. The autopilot flew them. You decided how.' },
  end: 'These are the rules of the sky over Sky Routes now. Every drone will follow them.',
};
const ORD = ['First', 'Second', 'Third', 'Fourth', 'Fifth', 'Sixth', 'Seventh', 'Eighth', 'Ninth', 'Tenth', 'Eleventh', 'Twelfth', 'Thirteenth', 'Fourteenth', 'Fifteenth', 'Sixteenth', 'Seventeenth', 'Eighteenth', 'Nineteenth', 'Twentieth'];
const testName = (k) => (ORD[k] ? `${ORD[k]} test` : `Test ${k + 1}`);   // QUESTIONS.md: the brief gives "First test", "Second test" and so on
const rulesLine = (r) => `${r.painted.length} no-fly square${r.painted.length === 1 ? '' : 's'}, a gap of ${GAP_WORDS[r.gap]}, ${r.heights === 2 ? 'two heights' : 'one height'}`;

// ---- small pictures --------------------------------------------------------------------------------------------------------------------------
const INK = '#1f2a44';
const SVG = {
  bell: `<svg viewBox="0 0 64 64"><path d="M32 7c-11 0-17 9-17 20v10l-7 10h48l-7-10V27C49 16 43 7 32 7z" fill="#c9573f" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/><circle cx="32" cy="53" r="6" fill="#e9a66b" stroke="${INK}" stroke-width="4"/><rect x="28" y="2" width="8" height="7" rx="2" fill="${INK}"/></svg>`,
  heron: `<svg viewBox="0 0 64 64"><path d="M12 38c6-9 20-12 30-6l8 8c-9 4-25 6-38-2z" fill="#eef0f2" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/><path d="M42 32c1-8-3-14 2-20" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/><path d="M42 32c1-8-3-14 2-20" fill="none" stroke="#dfe3e8" stroke-width="2" stroke-linecap="round"/><circle cx="46" cy="11" r="4.5" fill="#eef0f2" stroke="${INK}" stroke-width="3"/><path d="M50 11l11 2-11 2z" fill="#e0803a" stroke="${INK}" stroke-width="1.5"/><path d="M28 43l-2 17M34 43l2 17" stroke="${INK}" stroke-width="3" stroke-linecap="round"/><path d="M18 36c8-3 16-3 22 0" fill="none" stroke="#aeb8c4" stroke-width="4" stroke-linecap="round"/></svg>`,
  plane: `<svg viewBox="0 0 64 64"><path d="M29 6h6l2 18 22 10v6l-22-4-1 14 7 5v4l-11-3-11 3v-4l7-5-1-14-22 4v-6l22-10z" fill="#fff" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/><path d="M32 8v44" stroke="#2f86d8" stroke-width="4"/></svg>`,
  drone: `<svg viewBox="0 0 36 24"><path d="M6 6l24 12M30 6L6 18" stroke="#3b4a66" stroke-width="3"/><g fill="#fff" stroke="${INK}" stroke-width="2"><ellipse cx="6" cy="6" rx="5" ry="3"/><ellipse cx="30" cy="6" rx="5" ry="3"/><ellipse cx="6" cy="18" rx="5" ry="3"/><ellipse cx="30" cy="18" rx="5" ry="3"/><rect x="11" y="8" width="14" height="8" rx="2"/></g><rect x="16" y="8" width="4" height="8" fill="${FC}"/></svg>`,
  clock: `<svg viewBox="0 0 40 24"><rect x="1.5" y="1.5" width="37" height="21" rx="4" fill="${INK}" stroke="${INK}" stroke-width="3"/><g fill="#ffd23f"><rect x="7" y="6" width="3" height="12" rx="1"/><rect x="13" y="6" width="7" height="3" rx="1"/><rect x="17" y="8" width="3" height="10" rx="1"/><circle cx="23.5" cy="9" r="1.5"/><circle cx="23.5" cy="15" r="1.5"/><rect x="27" y="6" width="7" height="3" rx="1"/><rect x="27" y="10.5" width="7" height="3" rx="1"/><rect x="27" y="15" width="7" height="3" rx="1"/><rect x="31" y="6" width="3" height="12" rx="1"/></g></svg>`,
  headOn: `<svg viewBox="0 0 40 40"><path d="M3 14h22l-6-6M37 26H15l6 6" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  glass: `<svg viewBox="0 0 30 30"><rect x="3" y="3" width="24" height="24" rx="3" fill="#f4b7b9" stroke="#e5484d" stroke-width="3"/><path d="M5 25L25 5M5 15L15 5M15 25L25 15" stroke="#e5484d" stroke-width="2.5" opacity=".7"/></svg>`,
};
// two drones that far apart, on one line: the picture of a stop of the gap's slider
const gapPic = (gap) => { const d = { 1: 2, 5: 10, 20: 40 }[gap], w = 10, sp = Math.round(d * 1.2) + 2, x1 = 32 - (sp + w * 2) / 2; const dr = (x) => `<g><rect x="${x}" y="6" width="${w}" height="6" rx="1.5" fill="#fff" stroke="${INK}" stroke-width="1.6"/><rect x="${x + 4}" y="6" width="2" height="6" fill="${FC}"/></g>`;
  return `<svg viewBox="0 0 64 18">${dr(x1)}${dr(x1 + w + sp)}<path d="M${x1 + w + 1} 15h${sp - 2}" stroke="${INK}" stroke-width="1.4"/></svg>`; };
const heightPic = (two) => two
  ? `<svg viewBox="0 0 74 34"><path d="M4 9h66M4 25h66" stroke="#8fc8f0" stroke-width="3"/><path d="M50 9H18m8-6l-8 6 8 6" fill="none" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/><path d="M24 25h32m-8-6l8 6-8 6" fill="none" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/></svg>`
  : `<svg viewBox="0 0 74 34"><path d="M4 17h66" stroke="#8fc8f0" stroke-width="3"/><g fill="#fff" stroke="${INK}" stroke-width="2"><rect x="14" y="12" width="14" height="10" rx="2"/><rect x="46" y="12" width="14" height="10" rx="2"/></g><path d="M30 8l7 0m-3-3l3 3-3 3M44 8h-7m3-3l-3 3 3 3" fill="none" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/></svg>`;

// ---- the scene: the town at 15:00, seen low and slanted from the south-west --------------------------------------------------------------
const look = districtLook({ time: 15, view: 'high' });
const s = newScene(104, look);
applyLook(s, look, { centre: [0, -6] });
if (s.scene.fog) { s.scene.userData.hazeBase = look.haze * 0.25; s.scene.fog.density = s.scene.userData.hazeBase; } s.bloom = 0.3;   // the haze cut on this level's camera, so that the town keeps its colours (director, round 3)
const EDGE_RED = new THREE.Color('#ff2a36').multiplyScalar(1.15), edgeMat = new THREE.MeshBasicMaterial({ color: EDGE_RED, toneMapped: false });   // the bright red of the zones' edges
const GLASS_H = 20, GLASS_OP = 0.16, rimMat = new THREE.MeshBasicMaterial({ color: new THREE.Color('#ff6670').multiplyScalar(1.3), toneMapped: false });   // the glass of the zones: two thirds of 30 high, half as dense, with a bright top rim (review, 6 Dec 2026)
const CRAFT = 4, CK = CRAFT / 2.5;   // drones and taxis 1.6 times the brief's size, with the shared town's bright light in the fleet's colour (its `high` craft), so that the flights are easy to see (director, round 3)
const town = buildDistrict(s.g, { hour: 15, minute: 0, night: look.night, pads: PADS, colour: COLOUR, people: true });
// the brief's line of sight, from the south-west, low and slanted. While the child paints, the camera stands far enough back for every square to be in the picture;
// while the child watches a test and judges its result, it comes in along the same line so that the town fills the width (coordinator, 5 Dec 2026)
const FAR = { eye: [-20, 78, 112], at: [0, 0, -14] }, NEAR = { eye: [-16, 64, 92], at: [4, 6, -18] };   // from the south and a little higher, so that the plot lies across the width and Heron Lake is large enough to paint (played review, 6 Dec 2026)
if (QS.get('far')) { const v = QS.get('far').split(',').map(Number); FAR.eye = v.slice(0, 3); FAR.at = v.slice(3, 6); }   // ?far=ex,ey,ez,ax,ay,az tries another painting camera, for checking only
if (QS.get('near')) { const v = QS.get('near').split(',').map(Number); NEAR.eye = v.slice(0, 3); NEAR.at = v.slice(3, 6); }   // ?near= the same for the close view, for checking only
const EYE = [...FAR.eye], AT = [...FAR.at];
Object.assign(s, { eye: [...EYE], at: [...AT], fov: 40, still: true, minAspect: 1.6 });
const NEARC = { from: 0, to: 0, t0: 0, k: 0 };
const nearTowards = (to) => { if (to === NEARC.to) return; NEARC.from = NEARC.k; NEARC.to = to; NEARC.t0 = performance.now(); };
const tickNear = (now) => { const k = Math.min(1, (now - NEARC.t0) / 1000 * SPEED / 1.8); NEARC.k = NEARC.from + (NEARC.to - NEARC.from) * ease(k); for (let n = 0; n < 3; n++) { EYE[n] = FAR.eye[n] + (NEAR.eye[n] - FAR.eye[n]) * NEARC.k; AT[n] = FAR.at[n] + (NEAR.at[n] - FAR.at[n]) * NEARC.k; } };
// the camera moves slowly on a circle about the point it looks at, 7 degrees towards the south, while a wave is in the air
let swing = 0, ending = false;
// Part B1: the swing eases in and out over 2.5 seconds; an idle camera drifts half a degree over 9 seconds and back (not while the child paints or drags);
// and it leans 6 per cent of the way towards a place where something happens, in 0.4 seconds, easing back in 0.8
const CAM = { from: 0, to: 0, t0: 0, driftT: 0, lean: null };
const swingTowards = (to) => { if (to === CAM.to) return; CAM.from = swing; CAM.to = to; CAM.t0 = performance.now(); };
const leanTo = (p) => { if (drag || document.querySelector('.slider.drag')) return; CAM.lean = { p, t0: performance.now() }; };
const placeCamera = (now = performance.now()) => { const dx = EYE[0] - AT[0], dz = EYE[2] - AT[2], r = Math.hypot(dx, dz), a = Math.atan2(dz, dx) - (swing + 0.5 * Math.sin(CAM.driftT * Math.PI / 9)) * Math.PI / 180;
  let k = 0; if (CAM.lean) { const e = (now - CAM.lean.t0) / 1000 * SPEED; k = e < 0.4 ? ease(e / 0.4) : e < 1.2 ? 1 - ease((e - 0.4) / 0.8) : 0; if (e >= 1.2) CAM.lean = null; }
  const o = CAM.lean ? [0, 1, 2].map((n) => (CAM.lean.p[n] - AT[n]) * 0.06 * k) : [0, 0, 0];
  s.eye = [AT[0] + r * Math.cos(a) + o[0], EYE[1] + o[1], AT[2] + r * Math.sin(a) + o[2]]; s.at = [AT[0] + o[0], AT[1] + o[1], AT[2] + o[2]]; };

// the teacher in the playground, the ranger on the jetty and the pilot by the hangar, each at 3 times their size
const P = town.people;
P.teacher.group.scale.setScalar(3); P.pilot.group.scale.setScalar(3);
P.ranger.set(39, 0.5, -33, Math.PI / 2).point(51, -33); P.ranger.group.scale.setScalar(3);
const SPEAK = { school: { at: [-26, 6, 23.5], side: 'right' }, lake: { at: [36, 2, -30], side: 'left' }, planes: { at: [66, 0, 27], side: 'left' } };   // the speech signs open where they cover no other sign and stay inside the picture at 1024 wide (QUESTIONS.md)

// ---- the cells: thin white lines on the ground, the always-closed glass, the outlines of the three areas ----------------------------------
const key = (i, j) => `${i},${j}`, SKY = new Set(SKY_CELLS.map((c) => key(...c))), LOCKED = lockedCells(PADS);
const AREA_OF = new Map(); for (const [name, list] of Object.entries(AREAS)) for (const c of list) AREA_OF.set(key(...c), name);
function strips(segs, width, y0, op, colour = '#ffffff') {   // flat strips along the ground, following the steps of the hill
  const pos = [], idx = []; let n = 0;
  for (const [ax, az, bx, bz] of segs) { const len = Math.hypot(bx - ax, bz - az), steps = Math.max(1, Math.ceil(len)), nx = -(bz - az) / len * width / 2, nz = (bx - ax) / len * width / 2;
    for (let k = 0; k < steps; k++) { const t0 = k / steps, t1 = (k + 1) / steps, p = [ax + (bx - ax) * t0, az + (bz - az) * t0], q = [ax + (bx - ax) * t1, az + (bz - az) * t1];
      const yp = groundAt(p[0], p[1]) + y0, yq = groundAt(q[0], q[1]) + y0;
      pos.push(p[0] + nx, yp, p[1] + nz, p[0] - nx, yp, p[1] - nz, q[0] + nx, yq, q[1] + nz, q[0] - nx, yq, q[1] - nz); idx.push(n, n + 2, n + 1, n + 1, n + 2, n + 3); n += 4; } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx);
  const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ color: colour, transparent: true, opacity: op, depthWrite: false, side: THREE.DoubleSide })); m.renderOrder = 1; s.g.add(m); return m; }
{ const seen = new Set(), segs = [];
  for (const [i, j] of SKY_CELLS) { const x0 = 12 * i - 87, z0 = 12 * j - 75;
    for (const [k, seg] of [[`h${i},${j}`, [x0, z0, x0 + 12, z0]], [`h${i},${j + 1}`, [x0, z0 + 12, x0 + 12, z0 + 12]], [`v${i},${j}`, [x0, z0, x0, z0 + 12]], [`v${i + 1},${j}`, [x0 + 12, z0, x0 + 12, z0 + 12]]]) if (!seen.has(k)) { seen.add(k); segs.push(seg); } }
  strips(segs, 0.15, 0.12, 0.5); }
// the white dashed outline of each area's cells, 0.4 wide
{ const segs = [];
  for (const [name, list] of Object.entries(AREAS)) { const own = new Set(list.map((c) => key(...c)));
    for (const [i, j] of list) { const x0 = 12 * i - 87, z0 = 12 * j - 75;
      for (const [di, dj, a, b] of [[0, -1, [x0, z0], [x0 + 12, z0]], [0, 1, [x0, z0 + 12], [x0 + 12, z0 + 12]], [-1, 0, [x0, z0], [x0, z0 + 12]], [1, 0, [x0 + 12, z0], [x0 + 12, z0 + 12]]]) {
        if (own.has(key(i + di, j + dj))) continue; for (let t = 0; t < 12; t += 2.4) { const t1 = Math.min(12, t + 1.5), dx = (b[0] - a[0]) / 12, dz = (b[1] - a[1]) / 12; segs.push([a[0] + dx * t, a[1] + dz * t, a[0] + dx * t1, a[1] + dz * t1]); } } } }
  strips(segs, 0.4, 0.2, 0.95); }
// the four cells that are always closed: grey-red glass, and one sign over each pair
for (const [i, j] of CLOSED) { const [x, z] = cellMiddle(i, j), g = new THREE.Group(), m = new THREE.Mesh(new THREE.BoxGeometry(12, GLASS_H, 12), new THREE.MeshBasicMaterial({ color: '#b8707a', transparent: true, opacity: 0.06, depthWrite: false, side: THREE.DoubleSide })); g.position.set(x, groundAt(x, z), z); m.position.y = GLASS_H / 2; m.renderOrder = 2; g.add(m); glassEdges(g, '#9a4f5a', 0.28); s.g.add(g); }
// each sign is set where it covers no other sign from the build camera: the west one above the glass of (6, 4), the east one low on the glass of (13, 7)
for (const [k, at] of [[-9, 0, -21], [73, 6, 15]].entries()) { const p = plate(s, '', at, 'closed'); p.el.innerHTML = `${esc(W.closed)}<em>${esc(W.closedWhy[k])}</em>`; }

// ---- the three areas: a picture sign on a thin post 34 units high, and a name sign beneath it -------------------------------------------------
const loader = (svg, cb) => { const img = new Image(); img.onload = () => cb(img); img.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg.replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" '))}`; };
const AREA_SIGNS = [], areaSigns = (on) => { for (const m of AREA_SIGNS) m.visible = on; };   // hidden while the result's pins are on show (review, 6 Dec 2026)
function pictureSign(svg, x, z) {
  const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d');
  const paint = (img) => { g.clearRect(0, 0, 256, 256); g.fillStyle = '#ffffff'; g.strokeStyle = INK; g.lineWidth = 12; g.beginPath(); g.roundRect(8, 8, 240, 240, 40); g.fill(); g.stroke(); if (img) g.drawImage(img, 28, 28, 200, 200); tex.needsUpdate = true; };
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; paint(null); loader(svg, paint);
  const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, toneMapped: false })); sp.scale.set(10, 10, 1); sp.position.set(x, 34 + 5, z); s.g.add(sp);
  const post = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 34, 8), new THREE.MeshLambertMaterial({ color: '#f4f1e6' })); post.position.set(x, 17, z); post.castShadow = true; s.g.add(post); AREA_SIGNS.push(sp, post);
  return sp; }
const SIGN_AT = { school: [-38, 10], lake: [47, -30], planes: [57, 21] } /* inside each area, where the signs cover no other sign (QUESTIONS.md) */, SIGN_PIC = { school: SVG.bell, lake: SVG.heron, planes: SVG.plane };
const padIn = (name) => PADS.some((n) => SITES[n - 1] && AREAS[name].some((c) => c[0] === SITES[n - 1].cell[0] && c[1] === SITES[n - 1].cell[1]));
const AREA_PAIRS = [];
for (const name of Object.keys(AREAS)) { const [x, z] = SIGN_AT[name]; const sp = pictureSign(SIGN_PIC[name], x, z); const p = plate(s, '', [x, 33.4, z], 'area'); AREA_PAIRS.push({ sp, plate: p }); /* it hangs from just beneath the picture sign */ p.el.innerHTML = `${esc(W.names[name])}${padIn(name) ? `<em>${esc(W.padHere)}</em>` : ''}`; }

// ---- the height sheets: very faint glass over the whole plot, one at 22 or two at 18 and 26 ------------------------------------------------
const sheets = [18, 22, 26].map((y) => { const m = new THREE.Mesh(new THREE.CircleGeometry(1, 72), new THREE.MeshBasicMaterial({ color: '#8fc8f0', transparent: true, opacity: 0.1, depthWrite: false, side: THREE.DoubleSide })); m.rotation.x = -Math.PI / 2; m.scale.set(84, 63, 1); m.position.set(-3, y, -3); m.renderOrder = 3; s.g.add(m); return { y, m }; });
const showSheets = (h) => { for (const q of sheets) q.m.visible = h === 2 ? q.y !== 22 : q.y === 22; };

// ---- the gap shown in the picture: two drones above the Depot at height 30 that far apart, with a thin line and the words between them ---------
const DEMO_W = 7.4 * CK;   // the width of a drone at size 2.5, rotor to rotor; the gap is the space between them (QUESTIONS.md)
const DX = -63, DZ = -9;   // the gap's two drones hang in the sky over the hills on the left, clear of Heron Lake and of every sign (played review, 6 Dec 2026; they were over the lake)
const demo = { a: drone(s.g, { colour: COLOUR, size: CRAFT / 1.6, high: true }), b: drone(s.g, { colour: COLOUR, size: CRAFT / 1.6, high: true }), line: null, words: plate(s, '', [DX, 18, DZ], 'gapw') };
demo.line = new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(), new THREE.Vector3()]), new THREE.LineBasicMaterial({ color: INK })); s.g.add(demo.line);
function showGap(gap) { const d = { 1: 2, 5: 10, 20: 40 }[gap] * CK, half = (d + DEMO_W) / 2, y = 30, z = DZ; demo.a.set(DX - half, y, z, Math.PI / 2); demo.b.set(DX + half, y, z, -Math.PI / 2);
  const a = demo.line.geometry.attributes.position; a.setXYZ(0, DX - d / 2, y + 0.4, z); a.setXYZ(1, DX + d / 2, y + 0.4, z); a.needsUpdate = true; demo.line.geometry.computeBoundingSphere(); demo.words.pos.set(DX, y - 12, z); /* the words sit just under the line, between the drones */ demo.words.el.textContent = GAP_WORDS[gap]; }
const demoVisible = (on) => { for (const c of [demo.a, demo.b]) { c.group.visible = on; } demo.line.visible = on; demo.words.hide = !on; };

// ---- the rules as the child sets them ---------------------------------------------------------------------------------------------------------
const S = { step: 'build', painted: new Map(), gap: 1, heights: 1, tests: [], shown: -1, firstPainted: false, rate: 1, saidFaster: false };
window.sky = { get step() { return S.step; }, counts: { moveOn: 0, decisions: 0, longestWait: 0, firstAction: null }, record: () => { try { return localStorage.getItem(KEY); } catch (e) { return null; } } };
const C = window.sky.counts;
const paintedList = () => [...S.painted.keys()].map((k) => k.split(',').map(Number)).sort((a, b) => a[1] - b[1] || a[0] - b[0]);
function paintCell(i, j, on, quiet = false) { const k = key(i, j);
  if (on && !S.painted.has(k)) { const nf = clearGlass(noFly(s.g, [i, j])); S.painted.set(k, nf); if (!quiet) riseGlass(nf, i, j); }
  else if (!on && S.painted.has(k)) { const nf = S.painted.get(k); S.painted.delete(k); if (quiet) nf.dispose(); else sinkGlass(nf); } }
const setPainted = (list) => { for (const k of [...S.painted.keys()]) paintCell(...k.split(',').map(Number), false, true); for (const c of list) paintCell(c[0], c[1], true, true); };

// ---- picking a cell with the mouse: the ground under the pointer, painted by click or by drag ------------------------------------------------
const ray = new THREE.Raycaster(), v2 = new THREE.Vector2(), plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0), hitP = new THREE.Vector3();
function cellAt(e) { const r = canvas.getBoundingClientRect(); v2.set((e.clientX - r.left) / r.width * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1); ray.setFromCamera(v2, cam);
  let y = 0; for (let k = 0; k < 3; k++) { plane.constant = -y; if (!ray.ray.intersectPlane(plane, hitP)) return null; const g = groundAt(hitP.x, hitP.z); if (g === y) break; y = g; }
  const [i, j] = cellOf(hitP.x, hitP.z); return SKY.has(key(i, j)) ? [i, j] : null; }
// the yellow outline of the cell under the pointer
const hoverMat = new THREE.MeshBasicMaterial({ color: new THREE.Color('#ffdf3d').multiplyScalar(1.3), depthTest: false, transparent: true, opacity: 0.95 });
const hover = new THREE.Group(); for (const [x, z, w, d] of [[0, -5.7, 12, 0.6], [0, 5.7, 12, 0.6], [-5.7, 0, 0.6, 12], [5.7, 0, 0.6, 12]]) { const m = new THREE.Mesh(new THREE.BoxGeometry(w, 0.2, d), hoverMat); m.position.set(x, 0, z); m.renderOrder = 20; hover.add(m); }
hover.visible = false; s.g.add(hover);
const showHover = (c) => { if (!c) { hover.visible = false; return; } const [x, z] = cellMiddle(...c); hover.position.set(x, groundAt(x, z) + 0.65, z); hover.visible = true; };
let drag = null, lockSign = null, lockTimer = 0;
function sayLocked(i, j) { const [x, z] = cellMiddle(i, j); if (lockSign) { lockSign.el.remove(); s.plates.splice(s.plates.indexOf(lockSign), 1); } lockSign = plate(s, W.locked, [x, groundAt(x, z) + 9, z], 'locked'); const me = ++lockTimer;
  setTimeout(() => { if (me !== lockTimer || !lockSign) return; lockSign.el.remove(); s.plates.splice(s.plates.indexOf(lockSign), 1); lockSign = null; }, 2500 / SPEED); beep(300, 0.08); }
function touchCell(i, j, mode) { const k = key(i, j); if (LOCKED.has(k)) return false; const has = S.painted.has(k);
  if (mode === 'paint' && !has) { paintCell(i, j, true); chimeUp(); } else if (mode === 'rub' && has) { paintCell(i, j, false); chimeDown(); } else return false;
  C.decisions++; if (!S.firstPainted && mode === 'paint') { S.firstPainted = true; says([W.firstPaint]); } refreshCount(); return true; }
canvas.addEventListener('pointerdown', (e) => { if (S.step !== 'build' || e.button !== 0) return; const c = cellAt(e); if (!c) return; const k = key(...c);
  { const [x, z] = cellMiddle(...c); sparks(x, groundAt(x, z) + 1, z); moment('press'); } if (LOCKED.has(k)) { sayLocked(...c); return; } drag = { mode: S.painted.has(k) ? 'rub' : 'paint', last: k }; touchCell(...c, drag.mode); try { canvas.setPointerCapture(e.pointerId); } catch (er) { /* no capture */ } });
canvas.addEventListener('pointermove', (e) => { if (S.step !== 'build') { showHover(null); return; } const c = cellAt(e); showHover(c); canvas.style.cursor = c ? 'pointer' : '';
  if (drag && c && key(...c) !== drag.last) { drag.last = key(...c); touchCell(...c, drag.mode); } });
const endDrag = () => { drag = null; }; canvas.addEventListener('pointerup', endDrag); canvas.addEventListener('pointercancel', endDrag); canvas.addEventListener('pointerleave', () => { if (!drag) showHover(null); });

// ---- the band of the build step: three rule cards side by side, and the two buttons -------------------------------------------------------------
let countEl = null;
let shownCount = 0, rollId = 0;   // Part B2.6: the number rolls to its new value in 0.3 seconds and swells once
const refreshCount = () => { if (!countEl) return; const to = S.painted.size, from = shownCount, me = ++rollId, t0 = performance.now(); shownCount = to;
  if (from === to || !countEl.isConnected) { countEl.textContent = `No-fly squares: ${to}`; return; } countEl.classList.remove('swell'); void countEl.offsetWidth; countEl.classList.add('swell');
  const step = () => { if (me !== rollId) return; const k = Math.min(1, (performance.now() - t0) / 300 * SPEED); countEl.textContent = `No-fly squares: ${Math.round(from + (to - from) * k)}`; if (k < 1) requestAnimationFrame(step); }; step(); };
function gapCard() {
  const card = document.createElement('div'); card.className = 'rule'; card.innerHTML = `<h3>Gap between drones</h3><div class="slider" role="slider" aria-valuemin="0" aria-valuemax="2"><div class="track"></div><i class="tick" style="left:16.6%"></i><i class="tick" style="left:50%"></i><i class="tick" style="left:83.4%"></i><div class="knob" tabindex="0"></div></div><div class="stops">${[1, 5, 20].map((g) => `<button class="stop" data-g="${g}">${gapPic(g)}<span>${esc(GAP_WORDS[g])}</span></button>`).join('')}</div>`;
  const sl = card.querySelector('.slider'), knob = card.querySelector('.knob'), POS = { 1: 16.6, 5: 50, 20: 83.4 };
  const show = () => { knob.style.left = `${POS[S.gap]}%`; sl.setAttribute('aria-valuenow', [1, 5, 20].indexOf(S.gap)); card.querySelectorAll('.stop').forEach((b) => b.classList.toggle('on', +b.dataset.g === S.gap)); };
  const set = (g, count = true) => { if (g === S.gap) return; S.gap = g; if (count) C.decisions++; beep(520 + [1, 5, 20].indexOf(g) * 120, 0.09); show(); showGap(g); says([W.gap(g)]); };
  const nearest = (clientX) => { const r = sl.getBoundingClientRect(), f = (clientX - r.left) / r.width * 100; return [1, 5, 20].reduce((a, g) => (Math.abs(POS[g] - f) < Math.abs(POS[a] - f) ? g : a), 1); };
  let from = null; // one drag of the knob is one decision, however many stops it passes
  sl.addEventListener('pointerdown', (e) => { if (S.step !== 'build') return; from = S.gap; sl.classList.add('drag'); try { sl.setPointerCapture(e.pointerId); } catch (er) { /* no capture */ } set(nearest(e.clientX), false); });
  sl.addEventListener('pointermove', (e) => { if (!sl.classList.contains('drag')) return; const r = sl.getBoundingClientRect(); knob.style.left = `${Math.max(16.6, Math.min(83.4, (e.clientX - r.left) / r.width * 100))}%`; set(nearest(e.clientX), false); });
  const up = () => { if (!sl.classList.contains('drag')) return; sl.classList.remove('drag'); if (from !== null && S.gap !== from) C.decisions++; from = null; show(); }; sl.addEventListener('pointerup', up); sl.addEventListener('pointercancel', up);
  card.querySelectorAll('.stop').forEach((b) => { b.onclick = () => set(+b.dataset.g); }); show(); return card; }
function heightsCard() {
  const card = document.createElement('div'); card.className = 'rule'; card.innerHTML = `<h3>Heights</h3><div class="pair"><button class="pick" data-h="1">${heightPic(false)}<span>Everyone at one height</span></button><button class="pick" data-h="2">${heightPic(true)}<span>Going out low, coming back high</span></button></div>`;
  const show = () => card.querySelectorAll('.pick').forEach((b) => b.classList.toggle('on', +b.dataset.h === S.heights));
  card.querySelectorAll('.pick').forEach((b) => { b.onclick = () => { const h = +b.dataset.h; if (h === S.heights) return; S.heights = h; C.decisions++; beep(h === 2 ? 700 : 560, 0.09); show(); showSheets(h); shimmerSheets(); says([h === 2 ? W.two : W.one]); }; }); show(); return card; }
function zonesCard() {
  const card = document.createElement('div'); card.className = 'rule'; card.innerHTML = `<h3>No-fly zones</h3><div class="zrow"><div class="count">${SVG.glass}<span></span></div></div>`; countEl = card.querySelector('.count span'); shownCount = S.painted.size; countEl.textContent = `No-fly squares: ${shownCount}`;
  card.querySelector('.zrow').append(btn('Rub out all', '', () => { if (!S.painted.size) return; for (const k of [...S.painted.keys()]) paintCell(...k.split(',').map(Number), false); C.decisions++; chimeDown(); refreshCount(); })); return card; }
let taxiBusy = 0;
// while the child paints, the band under the town keeps its height, so that the town never jumps under the pointer when Florence's words change (played review, 6 Dec 2026)
{ const sy = $('say'); new MutationObserver(() => { if (S.step !== 'build') { sy.style.minHeight = ''; return; } sy.style.minHeight = ''; const h = sy.offsetHeight; sy.style.minHeight = Math.max(h, sy.dataset.keep && sy.dataset.step === 'build' ? +sy.dataset.keep : 0) + 'px'; sy.dataset.keep = parseFloat(sy.style.minHeight); sy.dataset.step = 'build'; })
  .observe(sy, { childList: true }); new MutationObserver(() => { if (document.body.className !== 'build') { sy.style.minHeight = ''; sy.dataset.keep = 0; sy.dataset.step = ''; } }).observe(document.body, { attributes: true, attributeFilter: ['class'] }); }
function stepBuild(first = false) {
  fadePlates(); endCut(); areaSigns(true); S.step = 'build'; document.body.className = 'build'; ending = false; nearTowards(0); demoVisible(true); showGap(S.gap); showSheets(S.heights); clearSigns(); clearFlights(); clearPins();
  const rules = document.createElement('div'); rules.className = 'rules'; const desk = document.createElement('div'); desk.className = 'desk'; desk.append(zonesCard(), gapCard(), heightsCard());   // the three rules on one control desk (director, round 3)
  rules.append(desk);
  // the two send buttons stand beside Florence's words, so that the desk has the whole width below them (director, round 3)
  const main = document.createElement('div'); main.className = 'main'; main.append(rules);
  const btns = document.createElement('div'); btns.className = 'btns sendrow'; btns.append(btn('Send one sky taxi with no rules', 'solo', sendOneTaxi), btn('Send the first 3 flights', 'sun send', () => startTest()));
  ui({ step: 'Sky Rules', say: [...(first || !S.tests.length ? W.open : [W.open[2]]), ...Object.keys(AREAS).filter(padIn).map((n) => W.padWhy[n])], tray: [btns, main] }); }

// "Send one sky taxi with no rules": one sky taxi from the launch point straight to the West stop at height 22 in 6 seconds. It is a help, not a gate
let oneTaxi = null;
function sendOneTaxi() {
  if (S.step !== 'build') return; S.solo = true; const me = ++taxiBusy; beep(560, 0.08); clearSigns(); T.heldAt = null;
  if (!oneTaxi) oneTaxi = taxi(s.g, { colour: COLOUR, size: CRAFT / 1.6, high: true }); const L = POINTS.launch, D = POINTS.stops.west, lift = 0.7 * CK;
  const path = [[L[0], L[1], L[2]], [L[0], 22, L[2]], [D[0], 22, D[2]], [D[0], D[1], D[2]]], lens = [22 - L[1], Math.hypot(D[0] - L[0], D[2] - L[2]), 22 - D[1]], total = lens.reduce((a, b) => a + b, 0);
  oneTaxi.group.visible = true; const heading = Math.atan2(D[0] - L[0], D[2] - L[2]); let told = false; const t0 = performance.now();
  const step = () => { if (me !== taxiBusy || S.step !== 'build') { if (me === taxiBusy || S.step !== 'build') { oneTaxi.trail(false); oneTaxi.glowOn = false; } oneTaxi.group.visible = false; return; } let el = (performance.now() - t0) / 1000 * SPEED; if (T.holdK != null && el >= T.holdK) { el = T.holdK; T.heldAt = T.holdK; } const k = Math.min(1, el / 6); let d = k * total, seg = 0; while (seg < 2 && d > lens[seg]) { d -= lens[seg]; seg++; }
    const a = path[seg], b = path[seg + 1], f = lens[seg] ? Math.min(1, d / lens[seg]) : 1, p = [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, a[2] + (b[2] - a[2]) * f];
    oneTaxi.set(p[0], p[1] + lift, p[2], heading); oneTaxi.setTilt(seg === 1 ? 0.2 : 0, 0); if (!oneTaxi.glowOn && k > 0) { oneTaxi.trail(true, 16); oneTaxi.glowOn = true; }
    const [i, j] = cellOf(p[0], p[2]); if (!told && seg === 1 && AREA_OF.get(key(i, j)) === 'school') { told = true; areaHappens('school', 1); says([W.taxiSay]); }
    if (k < 1) requestAnimationFrame(step); else { oneTaxi.trail(false); oneTaxi.glowOn = false; sThud(true); dust(path[3]); moment('landing'); setTimeout(() => { if (me === taxiBusy && oneTaxi) oneTaxi.group.visible = false; }, 1500 / SPEED); } };
  requestAnimationFrame(step); }

// ---- what happens in an area when it is flown over ---------------------------------------------------------------------------------------------
const speech = {};
function speak(name) { if (speech[name]) return; const sp = SPEAK[name], p = plate(s, W.speech[name], sp.at, `speech to${sp.side}`); speech[name] = p; }
function clearSigns() { for (const name of Object.keys(speech)) { const p = speech[name]; p.el.remove(); s.plates.splice(s.plates.indexOf(p), 1); delete speech[name]; } }
const PLACE = { school: [-33, 8, 15], lake: [45, 4, -33], planes: [51, 10, 15] };
function areaHappens(name, rate = 1, quiet = false) {
  speak(name); if (quiet) return; leanTo(PLACE[name]); edgeTint(); moment('area'); cutTo(name, rate);
  if (name === 'school') { sBell(); for (const c of town.children) c.coverEars(true); setTimeout(() => { for (const c of town.children) c.coverEars(false); }, 5000 / SPEED / rate); }
  if (name === 'lake') { sFlap(); town.herons.flyUp(); }
  if (name === 'planes') { sAlert(); town.plane.climbAway(8 / rate); } }

// the low view: when a flight first crosses the school or the lake, the camera glides down to the teacher or the ranger looking up, for two seconds
// (one at double speed), and back. The test goes on while it is there, so no wave is made longer (director after the review, item 2)
const LOW = { school: { eye: [-36.5, 3.2, 29.5], at: [-33, 7, 12] }, lake: { eye: [63, 4, -35], at: [39, 8.5, -32] } };   // the teacher before the school and its bell, and the ranger on the jetty before the Sky Tower, each about 200 pixels tall
if (QS.get('low')) { const v = QS.get('low').split(',').map(Number); LOW.school = { eye: v.slice(0, 3), at: v.slice(3, 6) }; LOW.lake = { eye: v.slice(6, 9), at: v.slice(9, 12) }; }   // ?low= tries other low views, for checking only
let cut = null;
function cutTo(name, rate = 1) { if (!LOW[name] || cut) return; const me = { name, w: 0 }; cut = me; document.body.classList.add('cut'); areaSigns(false);
  effect(2 / rate, (k) => { if (cut !== me) return; me.w = k < 0.22 ? ease(k / 0.22) : k < 0.78 ? 1 : 1 - ease((k - 0.78) / 0.22); if (k >= 0.3 && !me.told) { me.told = true; moment('cut'); } }, () => { if (cut === me) { cut = null; document.body.classList.remove('cut'); areaSigns(S.step !== 'result'); } }); }
const endCut = () => { if (QS.get('lowhold')) return; cut = null; document.body.classList.remove('cut'); };
const placeCut = () => { for (const p of pins) p.post.visible = !cut; if (!cut || !cut.w) return; const L = LOW[cut.name], w = cut.w; s.eye = s.eye.map((v, n) => v + (L.eye[n] - v) * w); s.at = s.at.map((v, n) => v + (L.at[n] - v) * w); };

// ---- the test: eight flights in three waves ---------------------------------------------------------------------------------------------------
const lift = (f) => (f.craft === 'taxi' ? 0.7 : 2.1) * CK;   // the craft stands on its skids or its parcel, so its middle is a little above the point
let flights = [], pins = [], pinSay = null, R = null;
function clearFlights() { for (const f of flights) { if (f.hum) f.hum.stop(); if (f.trail) f.trail.mesh.removeFromParent(); f.c.dispose(); f.num.el.remove(); s.plates.splice(s.plates.indexOf(f.num), 1); f.line.removeFromParent(); } flights = []; }
function clearPins() { for (const p of pins) { p.el.remove(); s.plates.splice(s.plates.indexOf(p), 1); p.post.removeFromParent(); } pins = []; closePinSay(); }
function closePinSay() { if (pinSay) { pinSay.el.remove(); s.plates.splice(s.plates.indexOf(pinSay), 1); pinSay = null; } for (const p of pins) p.el.classList.remove('open'); }
const PIN_FACE = { close: '!', headon: SVG.headOn, wait: SVG.clock, school: SVG.bell, lake: SVG.heron, planes: SVG.plane };
function addPin(pin) {
  const y = pin.at[1] + 1.5, same = pins.filter((q) => Math.hypot(q.home[0] - pin.at[0], q.home[2] - pin.at[2]) < 4).length, side = same ? (same % 2 ? 1 : -1) * Math.ceil(same / 2) * 7 : 0;   // pins at one place stand side by side across the picture
  const at = [pin.at[0] + 0.69 * side, pin.at[1], pin.at[2] + 0.72 * side];
  const g = groundAt(at[0], at[2]), post = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, Math.max(0.5, y - g), 6), new THREE.MeshBasicMaterial({ color: '#ffffff' })); post.position.set(at[0], (y + g) / 2, at[2]); s.g.add(post);
  const p = plate(s, '', [at[0], y, at[2]], 'pin'); p.el.innerHTML = PIN_FACE[pin.kind] || '!'; p.el.title = ''; p.el.setAttribute('role', 'button'); p.el.dataset.kind = pin.kind; p.el.dataset.pressShine = 'no';   /* its ::after is the larger place to click (the click revision keeps it, without the shine) */
  Object.assign(p, { post, at, home: pin.at, y, text: pin.text, kind: pin.kind }); pins.push(p);
  // one pin's words at a time: the pin under the pointer shows its words, and a click keeps them until another pin is clicked or the same one again (review, 6 Dec 2026)
  const open = (sticky) => { closePinSay(); pinSay = plate(s, p.text, [p.at[0], p.y, p.at[2]], 'pinsay'); pinSay.of = p; pinSay.sticky = sticky; p.el.classList.add('open'); spreadPins(clearNums(untangle())); };
  p.el.addEventListener('pointerenter', () => { if (pinSay && pinSay.sticky) return; open(false); });
  p.el.addEventListener('pointerleave', () => { if (pinSay && pinSay.of === p && !pinSay.sticky) closePinSay(); });
  p.el.addEventListener('click', (e) => { e.stopPropagation(); const was = pinSay && pinSay.of === p && pinSay.sticky; if (was) { closePinSay(); return; } beep(660, 0.06); open(true); if (S.step === 'test' || S.step === 'result') found(DISCOVERIES, 'rules.look', { at: p.el }); });
  return p; }
// the pins never overlap: each frame they are pushed apart on the screen until their middles are at least 50 pixels apart, and clear of the speech, place and closed signs
function spreadPins(avoid = []) { if (!pins.length) return; const placed = [...avoid];
  // each pin in turn is measured as a whole box and moved the shortest way clear of every sign, note, number and pin already placed (played review, 6 Dec 2026)
  for (const p of pins) { p.el.style.translate = ''; if (p.el.style.display === 'none') continue; const b = p.el.getBoundingClientRect(); if (!b.width) continue;
    const [dx, dy] = pushOut([b.left, b.top, b.right, b.bottom], placed, 10); p.el.style.translate = `${Math.round(dx)}px ${Math.round(dy)}px`; placed.push([b.left + dx, b.top + dy, b.right + dx, b.bottom + dy]); }
  if (pinSay && pinSay.el.style.display !== 'none') { const el = pinSay.el; el.style.translate = pinSay.of.el.style.translate; const b = el.getBoundingClientRect();
    if (b.width) { const [dx, dy] = pushOut([b.left, b.top, b.right, b.bottom], placed, 4), t = (pinSay.of.el.style.translate || '0px 0px').split(' ').map(parseFloat);
      el.style.translate = `${Math.round((t[0] || 0) + dx)}px ${Math.round((t[1] || 0) + dy)}px`; } } }

// the number sign of a flight never sits on a place sign (coordinator, 6 Dec 2026): it is moved to the nearest clear edge of that sign
function clearNums(avoid) { if (!flights.length) return avoid; const placed = [...avoid];
  for (const q of flights) { const el = q.num && q.num.el; if (!el) continue; el.style.translate = ''; if (q.num.hide || el.style.display === 'none') continue; const b = el.getBoundingClientRect(); if (!b.width) continue;
    const [dx, dy] = pushOut([b.left, b.top, b.right, b.bottom], placed, 10); if (dx || dy) el.style.translate = `${Math.round(dx)}px ${Math.round(dy)}px`; placed.push([b.left + dx - 8, b.top + dy - 8, b.right + dx + 8, b.bottom + dy + 8]); }   // a number moves with its drone, so it is given room for the next frame
  return placed; }
// ---- no card, note or label ever lies on another (played review, 6 Dec 2026) ------------------------------------------------------------------
// Each frame the picture signs and the title band are fixed; then the place names, the "Always closed" signs, the gap's words, the notes and the
// "must be able to land" sign are each moved the shortest way clear of everything placed before them; then the flights' numbers; then the pins.
function pushOut(rect, boxes, pad) {   // the smallest move (made of whole edges of the other boxes) that leaves this box clear of all of them and inside the picture
  const P = boxes.map((q) => [q[0] - pad, q[1] - pad, q[2] + pad, q[3] + pad]), [x0, y0, x1, y1] = rect, cr = canvas.getBoundingClientRect();
  const free = (dx, dy) => { if (x0 + dx < cr.left + 2 || x1 + dx > cr.right - 2 || y0 + dy < cr.top + 2 || y1 + dy > cr.bottom - 2) return false;
    for (const q of P) if (!(x1 + dx <= q[0] || x0 + dx >= q[2] || y1 + dy <= q[1] || y0 + dy >= q[3])) return false; return true; };
  if (free(0, 0)) return [0, 0];
  const xs = [0], ys = [0]; for (const q of P) { xs.push(q[0] - x1, q[2] - x0); ys.push(q[1] - y1, q[3] - y0); }
  xs.push(cr.left + 2 - x0, cr.right - 2 - x1); ys.push(cr.top + 2 - y0, cr.bottom - 2 - y1);
  const c = []; for (const dx of xs) for (const dy of ys) c.push([dx, dy, dx * dx + dy * dy]); c.sort((u, v) => u[2] - v[2]);
  for (const [dx, dy] of c) if (free(dx, dy)) return [dx, dy];
  return [0, 0]; }
const shownPlate = (el) => el.style.display !== 'none' && getComputedStyle(el).display !== 'none' && +getComputedStyle(el).opacity > 0.05;
function spriteBox(sp) { if (!sp.visible) return null; const r = canvas.getBoundingClientRect(), p = sp.position, h = sp.scale.y / 2, t = project(p.x, p.y + h, p.z, r), b = project(p.x, p.y - h, p.z, r), c = project(p.x, p.y, p.z, r), w = Math.abs(b[1] - t[1]);
  return [c[0] - w / 2, Math.min(t[1], b[1]), c[0] + w / 2, Math.max(t[1], b[1])]; }
const UNTANGLE = ['area', 'closed', 'gapw', 'speech', 'locked'];
function untangle() { const fixed = [...document.querySelectorAll('.top > *')].map((el) => { const b = el.getBoundingClientRect(); return b.width ? [b.left, b.top, b.right, b.bottom] : null; }).filter(Boolean);
  const own = new Map(AREA_PAIRS.map((q) => [q.plate.el, q.sp])), sprites = AREA_PAIRS.map((q) => ({ sp: q.sp, box: spriteBox(q.sp) })).filter((q) => q.box);
  for (const q of sprites) fixed.push(q.box);
  if (S.step === 'build') { const r = canvas.getBoundingClientRect(); for (const cells of Object.values(AREAS)) for (const [i, j] of cells) { const x0 = 12 * i - 87, z0 = 12 * j - 75, y = groundAt(x0 + 6, z0 + 6), c = [[x0, z0], [x0 + 12, z0], [x0 + 12, z0 + 12], [x0, z0 + 12]].map(([x, z]) => project(x, y, z, r));
    fixed.push([Math.min(...c.map((v) => v[0])), Math.min(...c.map((v) => v[1])), Math.max(...c.map((v) => v[0])), Math.max(...c.map((v) => v[1]))]); } }   // nothing covers a square the child may want to paint
  for (const cls of UNTANGLE) for (const el of document.querySelectorAll(`#plates .plate.${cls.split(' ').join('.')}`)) { el.style.translate = ''; if (!shownPlate(el)) continue; const b = el.getBoundingClientRect(); if (!b.width) continue;
    const mine = own.get(el), against = fixed.filter((q) => !mine || !sprites.some((o) => o.sp === mine && o.box === q));   // a place's name hangs from its own picture sign
    const [dx, dy] = pushOut([b.left, b.top, b.right, b.bottom], against, 5); if (dx || dy) el.style.translate = `${Math.round(dx)}px ${Math.round(dy)}px`; fixed.push([b.left + dx, b.top + dy, b.right + dx, b.bottom + dy]); }
  return fixed; }

const nextWords = ['Send the first 3 flights', 'Send the next 3 flights', 'Send the last 2 flights'];
const T = { on: false, t: 0, waves: [], holdK: null, heldAt: null, idle: 0, lastReal: 0, events: [] };
function startTest() {
  if (S.step !== 'build') return; heldBreath(); taxiBusy++; if (oneTaxi) oneTaxi.group.visible = false; closePinSay(); clearSigns(); clearPins(); clearFlights();
  for (const c of town.children) c.coverEars(false); town.herons.settle(); town.plane.park();
  const rules = { painted: paintedList(), gap: S.gap, heights: S.heights }; R = runTest(rules, PADS);
  // the discovery rules.test: these rules differ from what flew before them in this visit (the last test, or the one sky taxi with no rules)
  { const last = S.tests[S.tests.length - 1], as = (r) => JSON.stringify([r.painted, r.gap, r.heights]); if ((S.solo && rules.painted.length) || (last && as(last.rules) !== as(rules))) found(DISCOVERIES, 'rules.test', { at: document.querySelector('.btn.send') }); }
  S.rate = S.tests.length ? 2 : 1; fadePlates(); endCut(); S.step = 'test'; document.body.className = 'test'; demoVisible(false); showHover(null);
  // a craft and its number sign for every flight, and the line of its way ahead of it
  flights = R.flights.map((f) => { const c = f.craft === 'taxi' ? taxi(s.g, { colour: COLOUR, size: CRAFT / 1.6, high: true }) : drone(s.g, { colour: COLOUR, size: CRAFT / 1.6, high: true }); c.group.visible = false;
    const num = plate(s, '', [f.from[0], f.from[1] + 8, f.from[2]], 'num'); num.hide = true; num.el.textContent = String(f.n);
    const pts = f.path ? [f.from, ...f.path.cruisePts, f.to] : [f.from], geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(new Array((pts.length + 1) * 3).fill(0), 3));
    const line = new THREE.Line(geo, new THREE.LineBasicMaterial({ color: FC })); line.visible = false; line.frustumCulled = false; s.g.add(line);
    return { f, c, num, line, pts, waiting: false, wave: f.wave, landed: false, heading: null }; });
  Object.assign(T, { on: true, t: 0, waves: [], heldAt: null, idle: 0, lastReal: performance.now(), events: [], told: new Set(), dances: [], slowUntil: 0 });
  sendWave(1); }
// the button for the next wave is on show from 2 seconds after a wave has started
function testBand() { const w = T.waves.length, nextUp = w < 3 && T.t - T.waves[w - 1].start >= 2;
  const btns = document.createElement('div'); btns.className = 'btns'; if (nextUp) btns.append(btn(nextWords[w], 'sun', () => sendWave(w + 1)));
  const sayNow = $('say').innerHTML; ui({ step: 'Your rules in the sky', say: [], tray: [btns], over: null }); $('say').innerHTML = sayNow; T.shownBtn = nextUp; }
function sendWave(w) {
  if (!T.on || T.waves.length !== w - 1) return; beep(600 + w * 60, 0.1); T.waves.push({ w, start: T.t }); T.heldAt = null;
  if (w === 1) { ui({ step: 'Your rules in the sky', say: S.rate > 1 && !S.saidFaster ? [W.faster] : [], tray: [] }); if (S.rate > 1) S.saidFaster = true; }
  const start = T.t, list = flights.filter((q) => q.wave === w), ev = (t, fn) => T.events.push({ t: start + t, fn });
  // what Florence says, one sentence at a time, and what happens, at the moment it happens
  if (list.some((q) => !q.f.flew)) ev(0.3, () => says([W.noWay]));
  for (const m of R.meetings.filter((q) => q.wave === w && q.headOn && R.rules.heights === 1)) { ev(Math.max(0.2, m.t - 2), () => says([W.headOn(m.a, m.b)])); T.dances.push({ a: m.a, b: m.b, t: m.t, w }); ev(m.t, () => moment('dance')); }
  const slowOk = R.waves[w - 1].length + 1.2 * R.closeCalls.filter((q) => q.wave === w).length <= 12;   // Part B3.1: the slowing is left out if it would make the wave longer than 12 seconds
  for (const m of R.closeCalls.filter((q) => q.wave === w)) ev(m.t, () => { if (slowOk) T.slowUntil = performance.now() + 800 / SPEED; leanTo(m.at); ring(m.at, { colour: '#ffffff', from: 1, to: 14, dur: 0.7, op: 0.95, face: true }); sWhoosh(); moment('close'); for (const q of flights) if (q.f.n === m.a || q.f.n === m.b) q.c.wobble(); });
  for (const pin of R.pins.filter((q) => q.wave === w)) ev(pin.t, () => addPin(pin));
  for (const q of list) for (const ins of q.f.ins || []) { const shift = (q.f.ins || []).filter((o) => o.tau < ins.tau).reduce((a, o) => a + o.dur, 0); ev(q.f.leave + ins.tau + shift, () => { if (!T.told.has(`wait${w}`)) { T.told.add(`wait${w}`); says([W.waiting]); } }); }
  for (const e of Object.values(R.firsts).filter((q) => q.wave === w)) ev(e.t, () => { areaHappens(e.area, S.rate); says([W.over[e.area](e.craft === 'taxi' ? 'A sky taxi' : 'A drone')]); });
  // the aeroplane is coming in to land as the flight arrives in its way
  const pe = R.firsts.planes && R.firsts.planes.wave === w ? R.firsts.planes : null; if (pe) T.plane = { start: start + pe.t, on: true };
  T.events.sort((a, b) => a.t - b.t); swingTowards(7); nearTowards(1); testBand(); }
function planeAt(tTo) { const x = 30 - 17 * tTo; let y = 22, z = 15, pitch = 0; if (x > 18) { const f = (x - 18) / 44; y = 22 * (1 - f); z = 15 - 3 * f * f; pitch = 0.06; } return { x, y, z, pitch }; }

// ---- the clock of the test, every picture ------------------------------------------------------------------------------------------------------
function tickTest(now) {
  const real = Math.min(0.5, (now - T.lastReal) / 1000); T.lastReal = now; if (!T.on) return;
  const w = T.waves.length, target = T.holdK != null && w ? T.waves[w - 1].start + T.holdK : null;
  let dt = real * SPEED * S.rate * (now < T.slowUntil ? 0.4 : 1); if (target != null) { dt = Math.max(0, Math.min(dt, target - T.t)); if (T.t >= target - 1e-6) T.heldAt = T.holdK; }
  T.t += dt;
  // the longest wait: the longest wave as the child sees it, in seconds at normal speed, slowings included and the play script's holds left out
  for (const v of T.waves) { if (v.done) continue; if (dt > 0) v.real = (v.real || 0) + real * SPEED; if (T.t >= v.start + R.waves[v.w - 1].length) { v.done = true; C.longestWait = Math.max(C.longestWait, +v.real.toFixed(2)); } }
  while (T.events.length && T.events[0].t <= T.t) T.events.shift().fn();
  // the aeroplane on its way in
  if (T.plane && T.plane.on) { const tTo = T.plane.start - T.t; if (tTo > 9) town.plane.craft.group.visible = false; else if (tTo > 0) { const a = planeAt(tTo), pc = town.plane.craft; pc.group.visible = true; pc.set(a.x, a.y, a.z, Math.PI / 2); pc.setTilt(a.pitch, 0); } else T.plane.on = false; }
  // every craft
  let flying = 0;
  for (const q of flights) { const wave = T.waves.find((v) => v.w === q.wave); if (!wave) continue; const f = q.f;
    if (!f.flew) { q.c.group.visible = true; q.c.set(f.from[0], f.from[1] + lift(f), f.from[2], q.c.heading); q.num.pos.set(f.from[0], f.from[1] + 8, f.from[2]); q.num.hide = false; continue; }
    const tw = T.t - wave.start, st = f.tl.at(tw), nx = f.tl.at(tw + 0.15), p = st.p;
    if (st.before && tw < f.leave - 0.05) { q.c.group.visible = false; q.num.hide = true; flying++; continue; }
    if (st.state === 'landed') { if (q.hum) { q.hum.stop(); q.hum = null; } if (!q.landed) { q.landed = true; q.c.trail(false); sThud(true); q.line.visible = false; dust(p); moment('landing'); q.landT = T.t; } const atLaunch = Math.abs(f.to[0] - POINTS.launch[0]) < 0.1 && Math.abs(f.to[2] - POINTS.launch[2]) < 0.1;
      if (atLaunch && T.t - q.landT > 0.8) { q.c.group.visible = false; q.num.hide = true; } else { q.c.set(p[0], p[1] + lift(f), p[2], q.c.heading); q.num.pos.set(p[0], p[1] + 8, p[2]); q.num.hide = false; } q.c.setTilt(0, 0); setWaiting(q, false); continue; }
    flying++; q.c.group.visible = true;
    const dx = nx.p[0] - p[0], dz = nx.p[2] - p[2], moving = Math.hypot(dx, dz) > 0.02; let h = q.heading ?? Math.atan2(f.to[0] - f.from[0], f.to[2] - f.from[2]);
    if (moving) { const want = Math.atan2(dx, dz); let d = want - h; d = Math.atan2(Math.sin(d), Math.cos(d)); h += d * Math.min(1, real * SPEED * S.rate * 6); } q.heading = h;
    const dn = T.dances.find((d) => (d.a === f.n || d.b === f.n) && d.w === q.wave && Math.abs(tw - d.t) < 0.6), spin = dn ? (dn.a === f.n ? 1 : -1) * Math.PI * Math.sin(Math.PI * (tw - dn.t + 0.6) / 1.2) : 0;   // Part B6.3: a half-turn as they pass
    turnedAway(q, p); if (!q.glowTrail) { q.c.set(p[0], p[1] + lift(f), p[2], h); q.c.trail(true, 16); q.glowTrail = true; }   // the short glowing trail of the shared town, behind each craft in the air
    q.c.set(p[0], p[1] + lift(f), p[2], h + spin); trailAdd(q, p, wave); humNear(q, p); q.c.setTilt(moving && p[1] > Math.min(f.from[1], f.to[1]) + 1 ? 0.21 : 0, 0);
    q.num.pos.set(p[0], p[1] + 8, p[2]); q.num.hide = false; setWaiting(q, st.state === 'waiting' || (st.state === 'ground' && !!st.q));
    // the line of its way, ahead of it
    const pts = q.pts; let best = 1, bd = Infinity; for (let k = 1; k < pts.length; k++) { const a = pts[k - 1], b = pts[k], ab = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], l2 = ab[0] ** 2 + ab[1] ** 2 + ab[2] ** 2 || 1, u = Math.max(0, Math.min(1, ((p[0] - a[0]) * ab[0] + (p[1] - a[1]) * ab[1] + (p[2] - a[2]) * ab[2]) / l2)), d = Math.hypot(a[0] + ab[0] * u - p[0], a[1] + ab[1] * u - p[1], a[2] + ab[2] * u - p[2]); if (d < bd - 1e-6) { bd = d; best = k; } }
    const arr = q.line.geometry.attributes.position, rest = [p, ...pts.slice(best)]; rest.forEach((v, k) => arr.setXYZ(k, v[0], v[1] + 0.2, v[2])); arr.needsUpdate = true; q.line.geometry.setDrawRange(0, rest.length); q.line.visible = true; }
  for (const q of flights) if (q.trail) { const v = T.waves.find((x) => x.w === q.wave), endT = v.start + R.waves[v.w - 1].length, k = (T.t - endT) / 0.6; q.trail.mesh.material.opacity = k <= 0 ? 0.8 : Math.max(0, 0.8 * (1 - k)); q.trail.mesh.visible = k < 1; }
  // the result, when the last wave has landed
  const allSent = T.waves.length === 3, landed = allSent && T.t >= Math.max(...T.waves.map((v) => v.start + R.waves[v.w - 1].length)) + 0.2;
  swingTowards(T.waves.some((v) => T.t < v.start + R.waves[v.w - 1].length) ? 7 : 0);
  if (!T.shownBtn && T.waves.length < 3 && T.t - T.waves[T.waves.length - 1].start >= 2) testBand();
  if (landed) { T.on = false; finishTest(); } }
function setWaiting(q, on) { if (q.waiting === on) return; q.waiting = on; q.num.el.innerHTML = on ? `${esc(q.f.n)} ${SVG.clock}<span>Waiting</span>` : esc(q.f.n); }

// ---- the result ----------------------------------------------------------------------------------------------------------------------------------
function rowsOf(r) {
  const rows = [], n = Object.values(r.flown).filter(Boolean).length;
  const icon = (svg, flown) => `<span class="ic">${svg}${flown ? SVG.drone.replace('<svg ', '<svg class="over" ') : ''}</span>`;
  rows.push({ check: 'Kept away', pic: `${icon(SVG.bell, r.flown.school)}${icon(SVG.heron, r.flown.lake)}${icon(SVG.plane, r.flown.planes)}`, mark: n === 0 ? 'g' : n === 1 ? 'f' : 'p',
    text: n === 0 ? ['No flight went over the school, Heron Lake or the aeroplanes\' way in.'] : [r.flown.school && 'A flight went over the school, and the lesson stopped.', r.flown.lake && 'A flight went over Heron Lake, and the herons flew off.', r.flown.planes && 'An aeroplane had to climb away from a flight over the meadow.'].filter(Boolean) });
  const cc = r.closeCalls.length;
  rows.push({ check: 'Safe gap', pic: cc ? Array.from({ length: cc }, () => '<i class="pinmini">!</i>').join('') : '<i class="none"></i>', mark: cc === 0 ? 'g' : cc === 1 ? 'f' : 'p', text: [cc === 0 ? 'No two flights came too close.' : cc === 1 ? 'Two flights came too close once.' : `Flights came too close ${cc} times.`] });
  const on = r.onTime, t = [on === 8 ? 'All 8 flights arrived on time.' : on >= 6 ? `${on} of 8 flights arrived on time. The others had to wait.` : `${on} of 8 flights arrived on time. The others waited or went a long way round.`]; if (r.noWay) t.push(`${r.noWay} could not find a way and stayed on the ground.`);
  rows.push({ check: 'On time', pic: meter(on, `${on} of 8`, 8), mark: on === 8 ? 'g' : on >= 6 ? 'f' : 'p', text: t });
  return rows; }
function floSays(r, rows) { const out = []; if (Object.values(r.flown).some(Boolean)) out.push(W.res.area); if (r.closeCalls.length) out.push(W.res.close); if (r.headOnSlow) out.push(W.res.headOn);
  if (r.rules.gap === 20 && r.late.length) out.push(W.res.big); if (r.longWay) out.push(W.res.long); if (rows.every((q) => q.mark === 'g')) out.push(W.res.all); return out; }
function finishTest() { const test = { rules: R.rules, R }; S.tests.push(test); S.shown = S.tests.length - 1; swingTowards(0); for (const q of flights) q.line.visible = false; stepResult(true);
  // the discovery rules.revise: after "Change my rules and test again" at least one of the three rows has a better mark than in the result the child came from
  if (S.cameFrom) { const rank = { p: 0, f: 1, g: 2 }, was = rowsOf(S.cameFrom.R), k = rowsOf(R).findIndex((q, i) => rank[q.mark] > rank[was[i].mark]); S.cameFrom = null; if (k >= 0) found(DISCOVERIES, 'rules.revise', { at: document.querySelectorAll('.rrow')[k] }); } }
function stepResult(fresh = false) {
  fadePlates(); endCut(); areaSigns(false); S.step = 'result'; document.body.className = 'result'; ending = false; demoVisible(false); const test = S.tests[S.shown], r = test.R, rows = rowsOf(r);
  const main = document.createElement('div'); main.className = 'main';
  main.innerHTML = `<div class="resgrid"><div class="rows">${rows.map((q, k) => `<div class="rrow${fresh ? ' arrive' : ''}" style="--k:${k}"><div class="pic"><b>${esc(q.check)}</b><span>${q.pic}</span></div><div>${q.text.map((x) => `<p>${esc(x)}</p>`).join('')}</div><i class="mark ${q.mark}">${MARK[q.mark]}</i></div>`).join('')}</div>
    <div class="tried"><b>Rules you have tried</b><div class="tryrow"><div class="chips">${S.tests.map((t, k) => `<button class="trybtn${k === S.shown ? ' on' : ''}" data-t="${k}" aria-pressed="${k === S.shown}">${esc(testName(k))}</button>`).join('')}</div><div class="pager" hidden><button class="pg" data-d="-1">▲ Earlier</button><button class="pg" data-d="1">▼ More</button></div></div><p class="shown">${esc(rulesLine(test.rules))}</p></div></div>`;
  const btns = document.createElement('div'); btns.className = 'btns';
  btns.append(btn('Keep these rules', 'sun', keepRules), btn('Change my rules and test again', '', () => { beep(500, 0.08); S.cameFrom = S.tests[S.shown]; const t = S.tests[S.shown].rules; setPainted(t.painted); S.gap = t.gap; S.heights = t.heights; stepBuild(); }));
  ui({ step: 'What happened', say: floSays(r, rows), tray: [btns, main] }); speakable(main.querySelector('.rows'));
  showOn(); main.querySelectorAll('.trybtn').forEach((b) => { b.onclick = () => { const k = +b.dataset.t; if (k === S.shown) return; beep(600, 0.08); S.shown = k; showTest(S.tests[k]); stepResult(); }; });
  if (fresh) rows.forEach((q, k) => setTimeout(() => beep({ g: 880, f: 600, p: 300 }[q.mark], 0.12, q.mark === 'p' ? 'sine' : 'triangle', q.mark === 'p' ? 0.05 : 0.07), (k * 350 + 260) / SPEED));
  if (fresh && rows.every((q) => q.mark === 'g')) setTimeout(() => { sChime(); lightWave(); bright(); moment('lightwave'); }, (2 * 350 + 600) / SPEED); }
// an earlier test again, without flying: its painted cells, gap, heights, pins, speech signs and result rows
function showTest(test) { taxiBusy++; clearFlights(); clearPins(); clearSigns(); town.herons.settle(); town.plane.park(); for (const c of town.children) c.coverEars(false);
  setPainted(test.rules.painted); S.gap = test.rules.gap; S.heights = test.rules.heights; showSheets(S.heights); showGap(S.gap); R = test.R;
  for (const pin of test.R.pins) addPin(pin); for (const name of Object.keys(test.R.firsts)) areaHappens(name, 1, true); }
// the list follows DIRECTION.md section 10: whole rows of 38 pixels, and "Earlier" and "More" turn to the other rows
function showOn() { const box = document.querySelector('.tried .chips'); if (!box) return; const pager = document.querySelector('.tried .pager'), [up, down] = pager.querySelectorAll('.pg'), on = box.querySelector('.trybtn.on'), ROW = 44;
  if (box.scrollHeight > box.clientHeight + 4) pager.hidden = false; const max = () => Math.max(0, Math.ceil((box.scrollHeight - box.clientHeight) / ROW) * ROW), go = (top) => { box.scrollTop = Math.max(0, Math.min(max(), Math.round(top / ROW) * ROW)); up.disabled = box.scrollTop <= 0; down.disabled = box.scrollTop >= max() - 2; };
  go(on && on.offsetTop + ROW > box.clientHeight ? on.offsetTop - box.clientHeight + ROW : 0); for (const b of [up, down]) b.onclick = () => { beep(500, 0.06); go(box.scrollTop + (+b.dataset.d) * Math.max(ROW, Math.floor(box.clientHeight / ROW) * ROW)); }; }

// ---- the end ---------------------------------------------------------------------------------------------------------------------------------------
let endFleet = [], endT0 = 0;
function keepRules() {
  C.moveOn++; const test = S.tests[S.shown]; writeRules(test.rules); fadePlates(); S.step = 'end'; document.body.className = 'end'; areaSigns(true); jingle(); closePinSay(); clearPins(); clearSigns(); clearFlights(); demoVisible(false);
  const framed = window.parent !== window, next = QS.get('next'); try { if (framed) window.parent.postMessage({ skyRoutes: 'end', part: PART }, '*'); } catch (e) { /* played by itself */ }
  const btns = document.createElement('div'); btns.className = 'btns';
  if (framed && next) btns.append(btn(next, 'sun', () => { C.moveOn++; window.parent.postMessage({ skyRoutes: 'next', part: PART }, '*'); })); else btns.append(btn('Play again', 'sun', () => { C.moveOn++; location.reload(); }));
  ui({ step: 'Your Sky Rules', say: [W.end], tray: [btns] });
  // six craft of the fleet fly their ways at the heights of the child's rules, past the red glass of the child's zones
  ending = true; swing = 0; CAM.from = CAM.to = 0; glide({ eye: [-60, 30, 60], at: [10, 20, -10], fov: 45 }, 2);
  const r = test.R; endFleet = r.flights.filter((f) => f.flew && f.wave <= 2).slice(0, 6).map((f) => ({ f, c: f.craft === 'taxi' ? taxi(s.g, { colour: COLOUR, size: CRAFT / 1.6, high: true }) : drone(s.g, { colour: COLOUR, size: CRAFT / 1.6, high: true }), heading: null }));
  if (rowsOf(r).every((q) => q.mark === 'g')) hangRibbons(r);   // Part B6.4
  endT0 = performance.now(); }
function tickEnd(now) { if (!endFleet.length) return; const period = Math.max(...endFleet.map((q) => q.f.tl.end)) + 1.5, t = ((now - endT0) / 1000 * SPEED) % period;
  for (const q of endFleet) { const st = q.f.tl.at(t), nx = q.f.tl.at(t + 0.15), p = st.p, dx = nx.p[0] - p[0], dz = nx.p[2] - p[2]; if (Math.hypot(dx, dz) > 0.02) q.heading = Math.atan2(dx, dz); q.c.group.visible = st.state !== 'landed' && !(st.before && t < q.f.leave - 0.05); q.c.set(p[0], p[1] + lift(q.f), p[2], q.heading ?? 0); } }

// the moments of Part B, in the order they happened, so that the play script can take their pictures
const moments = []; let fxFrozen = null; const freezeOn = new Map();
// for the play script only: sky.freezeOn(name, ms) stops every short effect, and every animation of the page, that long after the next moment of that name, until sky.unfreeze()
let freezeName = null;   // which moment the next or present freeze belongs to (for the play script's picture names)
const moment = (name) => { moments.push(name); if (freezeOn.has(name) && freezeAt === null && fxFrozen === null) { freezeAt = performance.now() + freezeOn.get(name); freezeName = name; freezeOn.delete(name); } };
let freezeAt = null;   // the effects are stopped at exactly this time, however late the next picture is drawn
// ---- the glass of the zones, as clear tinted glass with crisp red edges (director, round 3) ----------------------------------------------------
function glassEdges(g, colour, w = 0.32, h = GLASS_H) { const mat = colour === EDGE_RED ? edgeMat : new THREE.MeshBasicMaterial({ color: colour, toneMapped: false });
  for (const [dx, dz] of [[-6, -6], [6, -6], [-6, 6], [6, 6]]) { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, w), mat); m.position.set(dx, h / 2, dz); g.add(m); }
  for (const [dx, dz, a, b] of [[0, -6, 12, w], [0, 6, 12, w], [-6, 0, w, 12], [6, 0, w, 12]]) { const t = w * 1.7, m = new THREE.Mesh(new THREE.BoxGeometry(a === w ? t : a, t, b === w ? t : b), colour === EDGE_RED ? rimMat : mat); m.position.set(dx, h, dz); g.add(m); } }   // the top rim a little thicker and brighter
function clearGlass(nf) { const box = nf.group.children[0], rims = nf.group.children.slice(1); box.material.opacity = GLASS_OP; box.scale.y = GLASS_H / (box.geometry.parameters.height || GLASS_H); box.position.y = GLASS_H / 2; nf.fill = box.material;   // half the opacity and two thirds of the height (review, 6 Dec 2026)
 
  for (const m of rims) if (m.material && m.geometry && m.geometry.type !== 'PlaneGeometry') m.material = edgeMat;   // the faint floor tint is kept   // the district's ground outline, made the same bright red
  glassEdges(nf.group, EDGE_RED); paintedMark(nf); return nf; }
// a painted square must read at a glance (coordinator, 6 Dec 2026): a bright thick rim on the ground and a light red hatch on its floor
let hatchTex = null;
function paintedMark(nf) { const [i, j] = nf.cell, [x, z] = cellMiddle(i, j), y0 = groundAt(x, z) - nf.group.position.y;
  if (!hatchTex) { const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d'); g.strokeStyle = 'rgba(255,60,72,1)'; g.lineWidth = 9;
    for (let k = -64; k <= 128; k += 21) { g.beginPath(); g.moveTo(k, 0); g.lineTo(k - 64, 64); g.stroke(); } hatchTex = new THREE.CanvasTexture(c); hatchTex.wrapS = hatchTex.wrapT = THREE.RepeatWrapping; hatchTex.repeat.set(3, 3); hatchTex.colorSpace = THREE.SRGBColorSpace; }
  const hatch = new THREE.Mesh(new THREE.PlaneGeometry(11.2, 11.2), new THREE.MeshBasicMaterial({ map: hatchTex, transparent: true, opacity: 0.42, depthWrite: false, toneMapped: false }));
  hatch.rotation.x = -Math.PI / 2; hatch.position.y = y0 + 0.12; hatch.renderOrder = 3; nf.group.add(hatch);
  for (const [dx, dz, w, d] of [[0, -5.5, 12, 1], [0, 5.5, 12, 1], [-5.5, 0, 1, 12], [5.5, 0, 1, 12]]) { const m = new THREE.Mesh(new THREE.BoxGeometry(w, 0.45, d), groundRimMat); m.position.set(dx, y0 + 0.22, dz); m.renderOrder = 4; nf.group.add(m); } }
// the ground rim shows through a building standing in the square, so the painted square can always be seen
const groundRimMat = new THREE.MeshBasicMaterial({ color: EDGE_RED, toneMapped: false, depthTest: false, transparent: true, opacity: 0.9 });
function pulseGlass(nf) { if (!nf.fill || nf.pulsing) return; nf.pulsing = true; const f = nf.fill; effect(0.7, (k) => { f.opacity = GLASS_OP + 0.9 * Math.sin(Math.PI * k); }, () => { f.opacity = GLASS_OP; nf.pulsing = false; }); }
function turnedAway(q, p) { if (p[1] > 31) return; q.near = q.near || new Set();
  for (const [k, nf] of S.painted) { if (q.near.has(k)) continue; const [i, j] = k.split(',').map(Number), [x, z] = cellMiddle(i, j), dx = Math.max(0, Math.abs(p[0] - x) - 6), dz = Math.max(0, Math.abs(p[2] - z) - 6);
    if (Math.hypot(dx, dz) < 2.5) { q.near.add(k); pulseGlass(nf); moment('turned'); } } }

// ---- feel (LOOK-AND-FEEL-UPGRADE.md, Part B): sounds that never start together, sparks, rings, rising glass, ribbons of light, the edge tint, fades ----
// B5.6: when two loud sounds would start at once, the second waits a tenth of a second
let lastLoud = 0; const loud = (fn) => (...a) => { const now = performance.now(), at = Math.max(now, lastLoud + 100); lastLoud = at; if (at <= now) fn(...a); else setTimeout(() => fn(...a), at - now); };
const sWhoosh = loud(whoosh), sAlert = loud(alert), sFlap = loud(flap), sBell = loud(bell), sThud = loud(thud), sChime = loud(chime);
const chimeUp = () => { beep(660, 0.07); setTimeout(() => beep(880, 0.09), 60); }, chimeDown = () => { beep(560, 0.07, 'sine'); setTimeout(() => beep(400, 0.09, 'sine'), 60); };
// short-lived things in the picture, each run by the stage's clock
const fx = []; const effect = (dur, fn, end) => { fx.push({ t0: fxFrozen !== null ? fxFrozen : performance.now(), dur, fn, end }); fn(0); };
function tickFx(now) { if (freezeAt !== null && now >= freezeAt) { fxFrozen = freezeAt; freezeAt = null; for (const a of document.getAnimations()) { if (a.effect && a.effect.target && a.effect.target.closest && a.effect.target.closest('#say')) a.finish(); else a.pause(); } } if (fxFrozen !== null) now = fxFrozen; for (let n = fx.length - 1; n >= 0; n--) { const e = fx[n], k = Math.max(0, (now - e.t0) / 1000 * SPEED / e.dur); if (k >= 1) { e.fn(1); if (e.end) e.end(); fx.splice(n, 1); } else e.fn(k); } }
const SPARK = new THREE.BoxGeometry(1.4, 1.4, 1.4), RING = new THREE.RingGeometry(0.62, 1, 56);   /* sized for this level's far camera */
// B2.1: a ring of eight sparks of the fleet's colour opens from a press and fades in 0.4 seconds
function sparks(x, y, z) { const g = new THREE.Group(), mat = new THREE.MeshBasicMaterial({ color: hot(FC, 1.5), transparent: true, depthWrite: false }); g.position.set(x, y, z); s.g.add(g);
  const bits = Array.from({ length: 8 }, (_, n) => { const m = new THREE.Mesh(SPARK, mat); m.userData.a = n * Math.PI / 4; g.add(m); return m; });
  effect(0.4, (k) => { const r = 1.5 + 8 * ease(k); for (const m of bits) { m.position.set(Math.cos(m.userData.a) * r, 0.6 * Math.sin(k * Math.PI), Math.sin(m.userData.a) * r); m.scale.setScalar(1 - 0.6 * k); } mat.opacity = 1 - k; }, () => { g.removeFromParent(); mat.dispose(); }); }
// a flat ring that opens and fades: a close call (white), the dust of a landing, the wave of light of a good result
function ring(at, { colour = '#ffffff', from = 1, to = 8, dur = 0.6, op = 0.9, face = false, over = false } = {}) { const mat = new THREE.MeshBasicMaterial({ color: colour, transparent: true, depthWrite: false, depthTest: !face && !over, side: THREE.DoubleSide }), m = new THREE.Mesh(RING, mat);
  m.rotation.x = -Math.PI / 2; m.position.set(at[0], at[1], at[2]); m.renderOrder = face || over ? 9 : 6; s.g.add(m);   // a ring that faces the camera is seen whole, even behind the red glass
  effect(dur, (k) => { if (face) m.quaternion.copy(cam.quaternion); m.scale.setScalar(from + (to - from) * ease(k)); mat.opacity = op * (1 - k); }, () => { m.removeFromParent(); mat.dispose(); }); return m; }
let lastDust = null; const dust = (p) => (lastDust = [p[0], p[1], p[2]], ring([p[0], Math.max(p[1], groundAt(p[0], p[2])) + 0.4, p[2]], { colour: '#c9955a', from: 1.5, to: 16, dur: 1.1, op: 0.95 }));   // on the pad itself, which is often a roof
// B2.5: painted glass rises with a rising chime, swells to 1.15 and settles, and a line of light runs up its edges; rubbing out sinks it
const EDGE = new THREE.MeshBasicMaterial({ color: hot('#ffd9dc', 1.6), transparent: true, depthWrite: false });
function riseGlass(nf, i, j) { const [x, z] = cellMiddle(i, j), g = new THREE.Group(); g.position.set(x, groundAt(x, z), z); s.g.add(g);
  for (const [dx, dz, w, d] of [[0, -6, 12.4, 0.35], [0, 6, 12.4, 0.35], [-6, 0, 0.35, 12.4], [6, 0, 0.35, 12.4]]) { const m = new THREE.Mesh(new THREE.BoxGeometry(w, 0.35, d), EDGE); m.position.set(dx, 0, dz); g.add(m); }
  const mat = EDGE.clone(); g.children.forEach((m) => { m.material = mat; });
  effect(0.5, (k) => { const up = Math.min(1, k / 0.6); nf.group.scale.y = Math.max(0.02, ease(up)); const sw = Math.min(1, k * 0.5 / 0.18); nf.group.scale.x = nf.group.scale.z = 1 + 0.15 * (1 - ease(sw)); g.position.y = groundAt(x, z) + GLASS_H * ease(up); mat.opacity = k < 0.6 ? 1 : 1 - (k - 0.6) / 0.4; },
    () => { nf.group.scale.set(1, 1, 1); g.removeFromParent(); mat.dispose(); }); }
function sinkGlass(nf) { effect(0.25, (k) => { nf.group.scale.y = Math.max(0.02, 1 - ease(k)); }, () => nf.dispose()); }
// B6.1: the glass sheets of the heights shimmer once when they change, like a breeze over water
function shimmerSheets() { effect(0.8, (k) => { for (const q of sheets) { q.m.material.opacity = 0.1 + 0.2 * Math.sin(k * Math.PI); q.m.position.y = q.y + 0.4 * Math.sin(k * Math.PI * 3) * (1 - k); } }); }
// B3.2: a soft red tint pulses once round the edge of the picture
const tint = document.createElement('div'); tint.className = 'edgetint'; view.append(tint);
const edgeTint = () => { tint.classList.remove('on'); void tint.offsetWidth; tint.classList.add('on'); };
// B3.3: a wave of white and pale blue light runs outward from the Sky Tower in 1.2 seconds, and the people it passes wave
const SKY_TOWER = [12, 0.4, -18];
function lightWave() { ring(SKY_TOWER, { colour: hot('#e4f4ff', 1.3), from: 2, to: 125, dur: 1.2, op: 0.75 });   // white and pale blue, never the yellow of things to click (review, 6 Dec 2026)
  const all = [...town.children, ...Object.values(town.people)]; for (const c of all) { if (!c || !c.wave || !c.group) continue; const p = c.group.getWorldPosition(new THREE.Vector3()), d = Math.hypot(p.x - SKY_TOWER[0], p.z - SKY_TOWER[2]); setTimeout(() => c.wave(2), d / 125 * 1200 / SPEED); } }
// B4: the signs fade in at each change of step, and the level's first picture fades in from the sky blue
const fadePlates = () => { const el = document.getElementById('plates'); if (el && el.animate) el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 400 / SPEED, easing: 'ease-out' }); };
const veil = document.createElement('div'); veil.className = 'skyfade'; view.append(veil);
const fadeIn = () => { const go = () => requestAnimationFrame(() => requestAnimationFrame(() => { veil.classList.add('gone'); setTimeout(() => veil.remove(), 600 / SPEED); }));
  if (QS.get('veil') === 'hold') window.sky.unveil = go; else go(); };   // ?veil=hold keeps the sky blue until sky.unveil(), for the play script's picture of the fade only
// B6.2: each flight draws its way behind it as a ribbon of light that stays until its wave ends
function ribbonGeo(pts) { const pos = [], idx = []; pts.forEach((p, n) => { pos.push(p[0], p[1] - 0.8, p[2], p[0], p[1] + 0.8, p[2]); if (n) idx.push(2 * n - 2, 2 * n - 1, 2 * n, 2 * n - 1, 2 * n + 1, 2 * n); });
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); return g; }
const ribbonMat = () => new THREE.MeshBasicMaterial({ color: hot(FC, 1.35), transparent: true, opacity: 0.8, depthWrite: false, side: THREE.DoubleSide });
function trailAdd(q, p) { if (!q.trail) { q.trail = { pts: [], mesh: new THREE.Mesh(new THREE.BufferGeometry(), ribbonMat()) }; q.trail.mesh.frustumCulled = false; q.trail.mesh.renderOrder = 5; s.g.add(q.trail.mesh); }
  const t = q.trail, last = t.pts[t.pts.length - 1]; if (last && Math.hypot(p[0] - last[0], p[1] - last[1], p[2] - last[2]) < 1.2) return; if (t.pts.length > 600) return;
  t.pts.push([p[0], p[1] + lift(q.f), p[2]]); if (t.pts.length > 1) { t.mesh.geometry.dispose(); t.mesh.geometry = ribbonGeo(t.pts); } }
// B6.4: when all three rows are ticks, the eight ribbons stay hanging over the town for the last picture
function hangRibbons(r) { for (const f of r.flights) { if (!f.flew) continue; const pts = []; for (let t = f.leave; t <= f.tl.end; t += 0.08) { const p = f.tl.at(t).p; pts.push([p[0], p[1] + lift(f), p[2]]); }
  const m = new THREE.Mesh(ribbonGeo(pts), ribbonMat()); m.material.opacity = 0.5; m.renderOrder = 5; m.frustumCulled = false; s.g.add(m); } }
// B5.2: each craft's hum, louder as it nears the camera
function humNear(q, p) { if (!q.hum) q.hum = hum(q.f.craft); const d = Math.hypot(cam.position.x - p[0], cam.position.y - p[1], cam.position.z - p[2]); q.hum.near(Math.max(0, Math.min(1, 1 - d / 230)) * 0.8); }

// ---- the stage ----------------------------------------------------------------------------------------------------------------------------------
let lastNow = performance.now();
s.tick = (t) => { const now = performance.now(), dt = Math.min(0.5, (now - lastNow) / 1000); lastNow = now; town.tick(t); demo.a.tick(t); demo.b.tick(t); if (oneTaxi) oneTaxi.tick(t); for (const q of flights) q.c.tick(t); for (const q of endFleet) q.c.tick(t);
  if (!drag && !document.querySelector('.slider.drag')) CAM.driftT += dt * SPEED;
  if (!ending) { tickNear(now); const k = Math.min(1, (now - CAM.t0) / 1000 * SPEED / 2.5); swing = CAM.from + (CAM.to - CAM.from) * ease(k); placeCamera(now); placeCut(); }
  queueMicrotask(() => spreadPins(clearNums(untangle())));   // after the stage has placed every sign for this frame, before it is painted
  tickFx(now);
  tickTest(now); tickEnd(now); };
// the place of a cell on the screen, for the play script; and the numbers of the result on show
const cellSpot = (i, j) => { const [x, z] = cellMiddle(i, j); return project(x, groundAt(x, z), z, canvas.getBoundingClientRect()); };
Object.defineProperty(window.sky, 'heldAt', { get: () => T.heldAt }); Object.defineProperty(window.sky, 'moments', { get: () => moments.slice() }); Object.defineProperty(window.sky, 'frozen', { get: () => fxFrozen !== null }); Object.defineProperty(window.sky, 'frozenFor', { get: () => freezeName }); Object.defineProperty(window.sky, 'lastDust', { get: () => lastDust && project(...lastDust, canvas.getBoundingClientRect()).map(Math.round).concat(lastDust.map(Math.round)) }); Object.defineProperty(window.sky, 'effects', { get: () => fx.length });
window.sky.freezeOn = (name, ms = 0) => { freezeOn.set(name, ms); }; window.sky.unfreeze = () => { if (fxFrozen === null) return; const d = performance.now() - fxFrozen; for (const e of fx) e.t0 += d; fxFrozen = null; for (const a of document.getAnimations()) a.play(); };   // a getter: Object.assign would copy only its first value
Object.assign(window.sky, { root: s.g, THREE, cellSpot, proj: (x, y, z) => project(x, y, z, canvas.getBoundingClientRect()), groundAt, painted: () => [...S.painted.keys()], pick: (x, y) => cellAt({ clientX: x, clientY: y }), hold: (k) => { T.holdK = k; T.heldAt = null; },
  test: () => { const t = S.tests[S.shown]; if (!t) return null; const r = t.R; return { rules: rulesRecord(t.rules), flown: r.flown, closeCalls: r.closeCalls.length, onTime: r.onTime, noWay: r.noWay, late: r.late, headOn: r.meetings.filter((m) => m.headOn).length, longestWave: +r.longestWave.toFixed(2), waves: r.waves.map((w) => +w.length.toFixed(2)), pins: r.pins.length, marks: rowsOf(r).map((q) => q.mark), florence: floSays(r, rowsOf(r)) }; },
  pins: () => pins.map((p) => ({ kind: p.kind, text: p.text })), tests: () => S.tests.length });

setScene(s); start(); showGap(1); showSheets(1); fadeIn();
// ?at=result (or end) with paint, gap, heights and tried opens that result without flying, for checking only
const AT_STEP = QS.get('at');
if (AT_STEP === 'result' || AT_STEP === 'end') {
  const parse = (q) => { const [paint, gap, heights] = q.split(':'); return { painted: parseCells(paint), gap: [1, 5, 20].includes(+gap) ? +gap : 1, heights: +heights === 2 ? 2 : 1 }; };
  const list = (QS.get('tried') || '').split(';').filter(Boolean).map(parse); list.push({ painted: parseCells(QS.get('paint')), gap: [1, 5, 20].includes(+QS.get('gap')) ? +QS.get('gap') : 1, heights: +QS.get('heights') === 2 ? 2 : 1 });
  for (const rules of list) { const painted = rules.painted.filter((c) => SKY.has(key(...c)) && !LOCKED.has(key(...c))); S.tests.push({ rules: { ...rules, painted }, R: runTest({ ...rules, painted }, PADS) }); }
  Object.assign(NEARC, { from: 1, to: 1, k: 1 }); S.shown = S.tests.length - 1; showTest(S.tests[S.shown]); stepResult(); if (AT_STEP === 'end') keepRules();
} else stepBuild(true);
C.firstAction = +((performance.now() - T0) / 1000).toFixed(2);
if (QS.get('lowhold')) { cut = { name: QS.get('lowhold'), w: 1 }; document.body.classList.add('cut'); areaSigns(false); }   // ?lowhold=school holds a low view, for checking only

// ---- what can be pressed (the click revision, CLICKABLE-AND-CLUTTER.md, 7 December 2026) ----------------------------------------------------------
// the settings of the gap and the heights, the knob of the slider, the pins of a result (they open their words), the earlier tests and the buttons.
// A setting already chosen is not pressable. The squares of the town are painted by click or drag on the whole board: a lure on each of about ninety
// squares would bury the town, and lures on some would steer the child's rules, so the board keeps its own yellow outline under the pointer (CLICK-AUDIT.md)
glass(DISCOVERIES, { slip: 'top' });
skyPress({ title: 'Sky Rules', press: '.stop, .pick, .slider .knob, .plate.pin, .trybtn, .pg', off: (el) => ((el.classList.contains('stop') || el.classList.contains('pick') || el.classList.contains('trybtn')) && el.classList.contains('on')) || (el.classList.contains('knob') && S.step !== 'build') });
