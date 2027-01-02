// Step 1 of Sky Routes: Pilot Licence. Built exactly from BRIEF.md in this folder, on the shared town (../../district/) and the level kit.
// The child flies one drone by hand with the mouse pointer from the Depot to the Hill Top green and back, sees a flight report after each
// flight, and then watches thirty drones flown by thirty pilots. Every word on the screen is a placeholder and comes from the brief.
//
// Everything that takes time runs on this level's own clock (simT), in steps of 1/60 of a second, never more than a quarter of a second
// of play for each picture drawn, and faster with ?speed=N. So a slow computer plays the same flight, only more slowly, and the counts are
// in seconds of play. The kit's own animations (a wobble, a bounce, a wave) are only for the look and keep the kit's clock.
import { $, ui, btn, says, setStep, setTray, setPlace, esc } from '../../../level-kit/shell.js';
import { skyPress } from '../../press/press.js';
import { glass, found } from '../../../discovery/discovery.js';
import { DISCOVERIES } from '../../district/discoveries.js';
import { speakable } from '../../../explorer/speak.js';
import { THREE, newScene, setScene, start, hitBox, plate, QS, SPEED, cam, view, canvas, ease, hover } from '../../../level-kit/stage.js';
import { beep, chime as chime0, jingle as jingle0 } from '../../../level-kit/sound.js';
import { B } from '../../../level-kit/blocks.js';
import { buildDistrict, districtLook, applyLook } from '../../district/district.js';
import { drone, emergencyDrone, heron, child, fleetColour } from '../../district/craft.js';
import { groundAt, kindAt, PLACES, SITES, POINTS, HILL_HOMES, AREAS } from '../../district/layout.js';
import { cellOf, cellMiddle, CELL } from '../../district/routes.js';
import * as SKS from '../../district/sky-sound.js';
import { makeWeight } from '../../drone-playground/weight.js';
import { reduced as calm, unitFor } from '../../../engage/base.js';
import { makeBursts } from '../../../engage/burst.js';
import { wave as eWave } from '../../../engage/wave.js';
import { land as eLand } from '../../../engage/carry.js';
import { sfx as eSfx } from '../../../engage/sound.js';
import { heldBreath, mood, bright } from '../../district/tune.js';
const { hum, wind } = SKS;
// No two loud sounds start at the same instant: when two would, the second waits a tenth of a second (LOOK-AND-FEEL-UPGRADE.md B5)
let loudAt = 0;
function sfx(fn, ...a) { const now = performance.now(), wait = Math.max(0, loudAt + 100 - now); loudAt = now + wait; if (wait) setTimeout(() => fn(...a), wait); else fn(...a); }
const whoosh = () => sfx(SKS.whoosh), alert = () => sfx(SKS.alert), urgent = () => sfx(SKS.urgent), thud = (soft) => sfx(SKS.thud, soft), flap = () => sfx(SKS.flap);
const chime = () => sfx(chime0), jingle = () => sfx(jingle0);
const ambience = (on) => { try { if (typeof SKS.ambience === 'function') SKS.ambience(10, on); } catch (e) { /* the town's quiet air is not there yet */ } };

const PART = '1-pilot-licence', AT = QS.get('at'), NEXT = QS.get('next'), FRAMED = window.parent !== window;
setPlace({ number: 3, town: 'Sky Routes', level: 'Pilot Licence', label: 'This is a trial level. Its words are placeholders.' });

// ---- the words of the brief, word for word ----------------------------------------------------------------------------------------------
const W = {
  briefStep: 'Pilot Licence', brief: ['Drones in the sky today: 1. You are flying it.', 'The grandmother at the Hill Homes is waiting for her new glasses. Please fly them to the Hill Top green.'],
  takeOff: 'Take off', look: 'Look at the route', lookSay: 'The dashed line is the straight way to the Hill Top green. Click a yellow ring to see what is there.',
  haz: { towers: 'These towers are very tall, so a drone must fly round them or over them.', people: 'People are on the square, and a low drone sounds loud to them.', hospital: 'An emergency drone can take off from this roof at any time.', planes: 'Aeroplanes come in to land over this meadow, so drones keep out of their way.' },   // the sentences of the look, the way in and the wings are game/PART-2-WORDS-WRITTEN.md's
  warnPlanes: 'You are in the aeroplanes’ way in. Climb higher or turn away.', wings: 'Your five wings', planesNone: 'You kept out of the aeroplanes’ way in.', planesIn: 'You flew through the aeroplanes’ way in.',
  fly1Step: 'Fly to the Hill Top green', fly1: 'You have the drone. The yellow light shows where to land.', nearly: 'Nearly there. Fly over the yellow ring.',
  landStep: 'Land gently', land: 'Hold the button to come down. Let go to slow down. Touch the pad slowly.', comeDown: 'Come down',
  emergency: 'An emergency drone is taking off from the hospital. Keep out of its way.', stay: 'Let us stay over the town.',
  warn: { left: 'Watch out! A drone is coming from your left.', right: 'Watch out! A drone is coming from your right.', ahead: 'Watch out! A drone is ahead of you.', behind: 'Watch out! A drone is behind you.' },
  help: { l: 'Turn left', r: 'Turn right', u: 'Climb', d: 'Come lower' },
  report: 'Your flight report', report1Step: 'Your first flight', report1: ['That is what happened on your flight. Flying one drone takes all of your attention.', 'Now please fly back to the Depot. This time five other pilots are flying too.'],
  flyBack: 'Fly back to the Depot', fly2Step: 'Fly back to the Depot', fly2: 'Six drones are in the sky now, and each has its own pilot. Keep looking around you.',
  report2Step: 'Six pilots, six drones', report2: ['Six drones, and every pilot had to watch five others. Sky Routes wants thirty in the sky.', 'Press the button to see thirty drones flown by thirty pilots, each going straight to where they want to go.'],
  showThirty: 'Show me thirty', count: (n) => `Close calls: ${n}`, flownBy: 'Flown by a pilot',
  thirtyAfter: ['Thirty pilots cannot all watch each other. That is why Sky Routes will use an autopilot: a computer that flies every drone at once.', 'But an autopilot only knows the rules it is given. Someone has to decide the rules. That will be you.'],
  next: 'Next', endStep: 'You have your Pilot Licence', end: ['Well flown. You know what flying one drone feels like.'], licence: 'Pilot Licence',
  flown: (n) => `This pilot has flown ${n} flights over Sky Routes.`, again: 'Fly again, with wind and birds', playAgain: 'Play again',
  wind: 'There is a wind from the south today. It will push you sideways.', back: 'Back to my licence',
  close0: 'You kept well away from everything else in the sky.', close1: 'You came close to something else in the sky once.', closeN: (n) => `You came close to something else in the sky ${n} times.`,
  low0: 'You stayed high above the people below.', lowN: (places) => `You flew low over people at ${places}, and it was loud for them.`,
  gentle: 'You landed gently.', bumpy: 'You landed with a bump. The glasses are fine.',
};
const PLACE_NAME = { square: 'Tower Square', school: 'the school', homes: 'the Hill Homes' };
const joinAnd = (a) => (a.length < 2 ? a.join('') : `${a.slice(0, -1).join(', ')} and ${a[a.length - 1]}`);
const ORD = ['First', 'Second', 'Third', 'Fourth', 'Fifth', 'Sixth', 'Seventh', 'Eighth', 'Ninth', 'Tenth', 'Eleventh', 'Twelfth', 'Thirteenth', 'Fourteenth', 'Fifteenth', 'Sixteenth', 'Seventeenth', 'Eighteenth', 'Nineteenth', 'Twentieth'];
const flightName = (i) => (i < ORD.length ? `${ORD[i]} flight` : `Flight ${i + 1}`);

// ---- the record ---------------------------------------------------------------------------------------------------------------------------
const REC = 'skyroutes.v1';
const readRec = () => { try { const r = JSON.parse(localStorage.getItem(REC) || '{}'); return r && typeof r === 'object' && !Array.isArray(r) ? r : {}; } catch (e) { return {}; } };
const REC0 = readRec();
const COLOUR = ['orange', 'teal', 'pink', 'purple'].includes(REC0.colour) ? REC0.colour : 'orange', COL = fleetColour(COLOUR), GREY = '#8a94a6';
const PADS = Array.isArray(REC0.pads) ? REC0.pads.filter((n, i, a) => Number.isInteger(n) && n >= 1 && n <= 8 && a.indexOf(n) === i).slice(0, 3) : [];

// ---- the counts of the lessons (DIRECTION.md 8b) ---------------------------------------------------------------------------------------
const C = { moveOn: 0, decisions: 0, longestWait: 0, firstAction: null }, decisionLog = [];
const decide = (what) => { C.decisions++; decisionLog.push(what); };
let liveOn = false, deadFrom = 0;
function live(on) { if (on === liveOn) return; liveOn = on; if (!on) { deadFrom = simT; return; }
  if (C.firstAction === null) C.firstAction = +(performance.now() / 1000).toFixed(1); else C.longestWait = Math.max(C.longestWait, +(simT - deadFrom).toFixed(1)); }

// ---- the town ---------------------------------------------------------------------------------------------------------------------------------
const LOOK = districtLook({ time: 10, view: 'street' }), HIGH = districtLook({ time: 10, view: 'high' });
const s = newScene(100, LOOK); applyLook(s, LOOK, { centre: [-3, -3], half: 100 });
const town = buildDistrict(s.g, { hour: 10, minute: 0, night: LOOK.night, pads: PADS, colour: COLOUR, people: true });
const setHaze = (d) => { if (s.scene.fog) s.scene.fog.density = d; };
const LAUNCH = POINTS.launch, SITE1 = SITES[0].at, HOSP = POINTS.hospitalPad, ST = PLACES.skyTower;
// the view over the town for the reports and the thirty: low and close enough that the town fills the width, at an angle that shows the buildings' sides
const HIGH_VIEW = { eye: [-9, 88, 76], at: [-9, 0, -17], fov: 40 }, BRIEF_VIEW = { eye: [39, 7.2, 1.5], at: [39, 6, -9], fov: 50 };

// the towers that cannot be flown through: the Sky Tower (its shaft, and its control room from 29.6 up) and the three Glass Towers with their trims
const TOWERS = [{ id: 'sky', sky: true, x: ST.x, z: ST.z, top: 36 },
  ...[[-12.6, -17.3, 4.6, 4.4, 22], [-5, -25.4, 4, 3.2, 28], [-6.5, -17, 4.4, 3.8, 25]].map(([x, z, w, d, h], i) => ({ id: `glass${i}`, x1: x - w / 2 - 0.2, x2: x + w / 2 + 0.2, z1: z - d / 2 - 0.2, z2: z + d / 2 + 0.2, top: h + 1.7 }))];
// the three wind turbines of North Fields (district.js): a mast 1.1 wide, and from height 9.8 up to 22 the turning blades, 12 across, just south of the mast.
// The drone is pushed round them like a tower, but they are not counted as close calls and the camera does not avoid them (REVIEW-played.md fault 12).
const TURBINES = PLACES.northFields.turbines.map(([c, r], i) => { const w = town.toWorld ? town.toWorld(c, r) : null; return w && { id: `turbine${i}`, turb: true, x: w.x, z: w.z, top: 22.3 }; }).filter(Boolean);
const towerBox = (T, y) => { if (T.turb) return y > 9.8 ? { x1: T.x - 6.2, x2: T.x + 6.2, z1: T.z - 0.8, z2: T.z + 2.2 } : { x1: T.x - 0.8, x2: T.x + 0.8, z1: T.z - 0.8, z2: T.z + 0.8 }; if (!T.sky) return T; const h = y > 28.5 ? 4.9 : 2.25; return { x1: T.x - h, x2: T.x + h, z1: T.z - h, z2: T.z + h }; };
// the roofs that the drone keeps 2 units above: every home of the town, the hospital, the Depot, Market Row, the school and the fire station
const HILL = new Set(HILL_HOMES.map(([c, r]) => `${c},${r}`)), ROOF = new Map();
for (const h of town.homes) ROOF.set(`${h.c},${h.r}`, h.y + (HILL.has(`${h.c},${h.r}`) ? 4 : 5));
const sq = (x, z) => [Math.floor(x / 6 + 14.5), Math.floor(z / 6 + 11.5)];
function roofAt(x, z) { const [c, r] = sq(x, z), k = kindAt(c, r); if (k === 'hospital') return 15.3; if (k === 'depot') return 5; if (k === 'market') return 6.3; if (k === 'fireStation') return 6.5; if (k === 'school' && r === 13) return 7; return ROOF.get(`${c},${r}`) ?? 0; }
const floorAt = (x, z) => Math.max(groundAt(x, z) + 3, roofAt(x, z) + 2);
// the three places with people under them
function peoplePlace(x, z) { const [c, r] = sq(x, z); if (c >= 14 && c <= 16 && r >= 7 && r <= 9) return 'square'; if (c >= 8 && c <= 9 && r >= 13 && r <= 14) return 'school';
  if (c >= 2 && c <= 7 && r >= 4 && r <= 6 && !(c >= 4 && c <= 5 && r >= 5 && r <= 6)) return 'homes'; return null; }

// ---- the restricted area: the aeroplanes' way in (game/PART-2-PLAN.md, section 5.1, stage 3) -------------------------------------------------------
// the two cells of AREAS.planes over the meadow. Three marker boards in orange and white stripes stand on the ground at the west end and three at the east end;
// the drone is in the way in when it is over one of the two cells and lower than 30
const WAYIN = { x1: Math.min(...AREAS.planes.map(([i, j]) => cellMiddle(i, j)[0])) - CELL / 2, x2: Math.max(...AREAS.planes.map(([i, j]) => cellMiddle(i, j)[0])) + CELL / 2, z: cellMiddle(...AREAS.planes[0])[1] };
const inWayIn = (x, y, z) => { const [i, j] = cellOf(x, z); return y < 30 && AREAS.planes.some(([a, b]) => a === i && b === j); };
for (const x of [WAYIN.x1 + 0.5, WAYIN.x2 - 0.5]) for (const dz of [-CELL / 2 + 1, 0, CELL / 2 - 1]) { const y = groundAt(x, WAYIN.z + dz), g = new THREE.Group(); g.position.set(x, y, WAYIN.z + dz); s.g.add(g);
  for (let k = 0; k < 4; k++) B(g, 0, 0, 0.22, 1.2, k * 0.4, 0.4, k % 2 ? '#fbfbf6' : '#ff8a2a', { raw: true }); }
// the way in drawn in the air, so that it can be seen from every side (game/PROUD-PLAN.md, Part 2 stage 3, item 1): a pale orange floor, four faint walls 30 high, a frame along the top and striped corner posts
{ const w = WAYIN.x2 - WAYIN.x1, d = CELL, top = 30, wx = (WAYIN.x1 + WAYIN.x2) / 2, wayG = new THREE.Group(); wayG.position.set(wx, groundAt(wx, WAYIN.z), WAYIN.z); s.g.add(wayG);
  const pale = (opacity) => new THREE.MeshBasicMaterial({ color: '#ff8a2a', transparent: true, opacity, depthWrite: false, side: THREE.DoubleSide }), orange = new THREE.MeshBasicMaterial({ color: '#ff8a2a' }), white = new THREE.MeshBasicMaterial({ color: '#fbfbf6' });
  const put = (geo, mat, x, y, z, ry = 0) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.rotation.y = ry; wayG.add(m); return m; };
  put(new THREE.PlaneGeometry(w, d), pale(0.22), 0, 0.3, 0).rotation.x = -Math.PI / 2; const wall = pale(0.10);
  for (const k of [-1, 1]) { put(new THREE.PlaneGeometry(w, top), wall, 0, top / 2, k * d / 2); put(new THREE.PlaneGeometry(d, top), wall, k * w / 2, top / 2, 0, Math.PI / 2);
    put(new THREE.BoxGeometry(w + 0.5, 0.5, 0.5), orange, 0, top, k * d / 2); put(new THREE.BoxGeometry(0.5, 0.5, d + 0.5), orange, k * w / 2, top, 0);
    for (const j of [-1, 1]) for (let i = 0; i < 6; i++) put(new THREE.BoxGeometry(0.5, 5, 0.5), i % 2 ? white : orange, k * w / 2, i * 5 + 2.5, j * d / 2); } }

// ---- the people of this level ------------------------------------------------------------------------------------------------------------------
const P0 = town.people, granny = P0.grandmother, crewMan = P0.crew[1];
granny.set(-54, 9, -31, Math.atan2(SITE1[0] + 54, SITE1[2] + 31));
crewMan.set(41, 5, -8, Math.atan2(LAUNCH[0] - 41, LAUNCH[2] + 8)).lookUp(false).setArms(['fwd', 'fwd']);
const glasses = new THREE.Group(); granny.group.add(glasses); glasses.visible = false;
for (const sx of [-0.13, 0.13]) { B(glasses, sx, 0.29, 0.17, 0.04, 1.44, 0.03, '#1f2a44', { raw: true, shadow: false }); B(glasses, sx, 0.29, 0.17, 0.04, 1.54, 0.03, '#1f2a44', { raw: true, shadow: false });
  for (const ex of [-0.075, 0.075]) B(glasses, sx + ex, 0.29, 0.025, 0.04, 1.44, 0.13, '#1f2a44', { raw: true, shadow: false }); }
B(glasses, 0, 0.29, 0.1, 0.04, 1.5, 0.03, '#1f2a44', { raw: true, shadow: false });
// two grown-ups talking on Tower Square, and one gardening by a home on Lookout Hill, who look up and cover their ears when the drone is low
const adult = (look, at, heading) => child(s.g, { k: 1.16, ...look }, { at, heading });
const crowd = {
  square: [adult({ shirt: '#5a9bd4', legs: '#2b3a55', skin: '#c98d5e', hair: '#1f2a44', arms: ['down', 'fwd'] }, [3.2, 0, -18.6], 1.2), adult({ shirt: '#e0503a', legs: '#4a556e', skin: '#f1c9a0', hair: '#7a4a22', long: true, arms: ['fwd', 'down'] }, [5, 0, -18], -1.9)],
  school: town.children.filter((k) => { const p = k.group.position; return p.x > -46 && p.x < -20 && p.z > 4 && p.z < 26; }),
  homes: [adult({ shirt: '#2e9b5a', legs: '#6b5a3a', skin: '#8a5a3c', hair: '#3a2a1c', arms: ['fwd', 'fwd'] }, [-63.5, 6, -29], 0.3)],
};
if (!crowd.school.length) crowd.school.push(child(s.g, { shirt: '#e0a23a', legs: '#2b3a55', skin: '#f1c9a0', hair: '#3a2a1c', arms: ['up', 'down'] }, { at: [-33, 0, 19], heading: 0 }));
const everyone = [...crowd.square, ...crowd.homes];
const midOf = (ps) => { const q = ps.map((p) => p.group.position); return [q.reduce((a, v) => a + v.x, 0) / q.length, q.reduce((a, v) => a + v.z, 0) / q.length]; };
const CROWD_AT = { square: midOf(crowd.square), school: midOf(crowd.school), homes: midOf(crowd.homes) };

// ---- the child's drone, its parcel, the beam and the ring ------------------------------------------------------------------------------
const me = drone(s.g, { colour: COL, parcel: false });
const parcel = new THREE.Group(); B(parcel, 0, 0, 0.8, 0.8, -0.82, 0.8, '#c9a36b', { raw: true }); B(parcel, 0, 0, 0.82, 0.12, -0.5, 0.06, '#9b7a4a', { raw: true, shadow: false });
me.body.add(parcel); parcel.visible = false;
const ROT = { t: 0, rate: 1 };   // the rotors' own clock, so that they can slow to a stop after a landing
const SUN = new THREE.Color('#ffdf3d').multiplyScalar(1.3);
const beam = new THREE.Group(); s.g.add(beam); beam.visible = false;
const beamCol = new THREE.Mesh(new THREE.CylinderGeometry(1.5, 1.5, 1, 24, 1, true), new THREE.MeshBasicMaterial({ color: SUN, transparent: true, opacity: 0.6, depthWrite: false, side: THREE.DoubleSide, fog: false })); beam.add(beamCol);
const beamRing = new THREE.Mesh(new THREE.TorusGeometry(3.2, 0.32, 10, 48), new THREE.MeshBasicMaterial({ color: SUN, fog: false })); beamRing.rotation.x = -Math.PI / 2; beamRing.position.y = 0.45; beam.add(beamRing);
function showBeam(at, faint = false) { beam.visible = !!at; if (!at) return; beamCol.material.opacity = faint ? 0.16 : 0.6; beam.position.set(at[0], at[1], at[2]); const h = 40 - at[1]; beamCol.scale.set(1, h, 1); beamCol.position.y = h / 2; }

// ---- the level's clock ---------------------------------------------------------------------------------------------------------------------
const STEP = 1 / 60; let simT = 0, acc = 0, lastNow = null; const stws = [];
const sTw = (sec, fn) => new Promise((res) => stws.push({ t0: simT, d: Math.max(1e-6, sec), fn, res }));
const sWait = (sec) => sTw(sec, () => {});
function runTws() { for (const t of [...stws]) { const k = Math.min(1, (simT - t.t0) / t.d); t.fn(k); if (k >= 1) { stws.splice(stws.indexOf(t), 1); t.res(); } } }
const timers = []; const after = (sec, fn) => timers.push({ at: simT + sec, fn });
// whether a press is held anywhere on the page: the button after a landing waits until it is let go (REVIEW-played.md fault 11)
let pressHeld = false, lastUp = 0; addEventListener('pointerdown', () => { pressHeld = true; }, true); for (const ev of ['pointerup', 'pointercancel', 'blur']) addEventListener(ev, () => { pressHeld = false; lastUp = performance.now(); }, true);
const pressQuiet = () => !pressHeld && performance.now() - lastUp > 700;   // no press held, and none let go in the last 0.7 seconds (a child tapping)
let flow = 0;   // goes up by one whenever a new step starts, so that an older step's waits stop quietly

// ---- the camera: fixed views, and the view behind the drone ----------------------------------------------------------------------------
const CAM = { eye: [...BRIEF_VIEW.eye], at: [...BRIEF_VIEW.at], fov: BRIEF_VIEW.fov }; let camMode = 'fixed', camH = -Math.PI / 2, camJob = 0;
const mix = (p, q, k) => p.map((v, i) => v + (q[i] - v) * k);
const wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a)), clamp = (v, a, b) => Math.max(a, Math.min(b, v));
// the eye never goes inside a tower: when the line from the drone back to the eye enters one, the eye stops just short of it
const inTower = (x, y, z) => TOWERS.some((T) => { if (y > (T.sky ? 34.5 : T.top)) return false; const b = towerBox(T, y); return x > b.x1 - 0.6 && x < b.x2 + 0.6 && z > b.z1 - 0.6 && z < b.z2 + 0.6; });
// The eye sits 7 behind and 3 above the drone. When a tower stands between the drone and that eye, the eye swings sideways or rises until the drone is
// in clear view again (it never passes inside or looks through a building); the swing is smoothed, so there is never a cut.
const inTowerM = (x, y, z, m) => TOWERS.some((T) => { if (y > (T.sky ? 34.5 : T.top) + m) return false; const b = towerBox(T, y); return x > b.x1 - m && x < b.x2 + m && z > b.z1 - m && z < b.z2 + m; });
const eyeFor = (a, u, d = 7) => { const h = camH + a; return [F.x - Math.sin(h) * d, F.y + 3 + u, F.z - Math.cos(h) * d]; };
function clearTo(e) { for (let i = 1; i <= 24; i++) { const t = i / 24; if (inTowerM(F.x + (e[0] - F.x) * t, F.y + (e[1] - F.y) * t, F.z + (e[2] - F.z) * t, 1.6)) return false; } return true; }
// a tower close to the eye fills the picture, so a place near one costs more: nothing beyond 10, rising to 1.2 at 5
function nearTower(e) { let m = 0; for (const d of [10, 9, 8, 7, 6, 5]) { if (inTowerM(e[0], e[1], e[2], d)) m = (10 - d) * 0.24; else break; }
  // and a wall in the near part of the picture: a fan of points 3 to 11 ahead of the eye, across the middle of the view and a little above and below
  const at = [F.x + Math.sin(camH) * 10, F.y, F.z + Math.cos(camH) * 10], h0 = Math.atan2(at[0] - e[0], at[2] - e[2]), p0 = Math.atan2(at[1] - e[1], Math.hypot(at[0] - e[0], at[2] - e[2]));
  for (const da of [-0.5, -0.25, 0, 0.25, 0.5]) for (const dp of [-0.25, 0, 0.25]) for (const r of [3, 5, 7, 9, 11]) {
    const h = h0 + da, pp = p0 + dp, q = [e[0] + Math.sin(h) * Math.cos(pp) * r, e[1] + Math.sin(pp) * r, e[2] + Math.cos(h) * Math.cos(pp) * r];
    if (inTowerM(q[0], q[1], q[2], 0)) { m += (12 - r) * 0.04; break; } }
  return m; }
const CANDS = [[0, 0], [0.45, 0], [-0.45, 0], [0, 5], [0.8, 3], [-0.8, 3], [0, 10], [1.2, 6], [-1.2, 6], [1.6, 9], [-1.6, 9], [0, 16], [0.8, 12], [-0.8, 12], [0, 22]], CO = { a: 0, u: 0 };
function followView(dt = 0) {
  let best = null, bc = 1e9; for (const [a, u] of CANDS) { const e = eyeFor(a, u), cost = Math.abs(a) + u * 0.08 + 0.5 * Math.abs(a - CO.a) + 0.03 * Math.abs(u - CO.u) + nearTower(e); if (cost < bc && clearTo(e) && !inTowerM(e[0], e[1], e[2], 5)) { best = [a, u]; bc = cost; } }
  if (!best) best = [CO.a, 16]; const kk = 1 - Math.exp(-dt / 0.28); CO.a += (best[0] - CO.a) * kk; CO.u += (best[1] - CO.u) * kk;
  let e = eyeFor(CO.a, CO.u); if (!clearTo(e)) { for (let i = 20; i >= 3; i--) { const d = 7 * i / 20, q = eyeFor(CO.a, CO.u * i / 20, d); if (clearTo(q)) { e = q; break; } } }
  return { eye: e, at: [F.x + Math.sin(camH) * 10, F.y, F.z + Math.cos(camH) * 10], fov: 60 }; }
function camGo(to, sec, then = 'fixed') { const id = ++camJob, a = { eye: [...CAM.eye], at: [...CAM.at], fov: CAM.fov }; camMode = 'tween';
  return sTw(sec, (k) => { if (id !== camJob) return; const T = typeof to === 'function' ? to() : to, e = ease(k); CAM.eye = mix(a.eye, T.eye, e); CAM.at = mix(a.at, T.at, e); CAM.fov = a.fov + (T.fov - a.fov) * e; if (k >= 1) camMode = then; }); }
function camSet(v) { camJob++; camMode = 'fixed'; CAM.eye = [...v.eye]; CAM.at = [...v.at]; CAM.fov = v.fov; }
s.still = true;
// The feel of the camera (LOOK-AND-FEEL-UPGRADE.md B1): a still camera drifts by half a degree over 9 seconds and back; it leans 6 per cent
// of the way towards a place where something happens, in 0.4 seconds, and eases back in 0.8; behind the drone the field of view opens to 66
// at full speed and closes to 56 while braking, and the picture tilts a little into each turn.
const FEEL = { fov: 60, roll: 0, lean: null, slowUntil: 0 };
function lean(p) { if (p) FEEL.lean = { p: [...p], t0: simT }; }
function leanK() { const L = FEEL.lean; if (!L) return 0; const t = simT - L.t0; if (t < 0.4) return ease(t / 0.4); if (t < 1.2) return 1 - ease((t - 0.4) / 0.8); FEEL.lean = null; return 0; }
s.camera = (c) => { let eye = CAM.eye, at = CAM.at; const fov = camMode === 'follow' ? FEEL.fov : CAM.fov;
  if (camMode === 'fixed') { const a = 0.5 * Math.PI / 180 * (1 - Math.cos(simT * Math.PI / 9)) / 2, dx = eye[0] - at[0], dz2 = eye[2] - at[2]; eye = [at[0] + dx * Math.cos(a) - dz2 * Math.sin(a), eye[1], at[2] + dx * Math.sin(a) + dz2 * Math.cos(a)]; }
  const k = leanK() * 0.06; if (k) { eye = mix(eye, FEEL.lean.p, k); at = mix(at, FEEL.lean.p, k); }
  const min = 1.9, f = fov * Math.PI / 180; c.fov = c.aspect >= min ? fov : 2 * Math.atan(Math.tan(f / 2) * min / c.aspect) * 180 / Math.PI; c.position.set(...eye); c.up.set(0, 1, 0); c.lookAt(...at);
  if (camMode === 'follow' && FEEL.roll) c.rotateZ(FEEL.roll); };

// ---- small moments: rings of dust and of sparks, the lights that run round the pad --------------------------------------------------------
const fxMat = (hex, o = 1) => new THREE.MeshBasicMaterial({ color: new THREE.Color(hex), transparent: true, opacity: o, depthWrite: false, fog: false });
const DOT = new THREE.BoxGeometry(1, 1, 1);
function burst(at, { n = 8, hex = COL, size = 0.32, r0 = 0.6, r1 = 2.6, rise = 0.6, sec = 0.4, flat = false } = {}) {
  const g = new THREE.Group(); g.position.set(...at); s.g.add(g); const mat = fxMat(hex, 0.95), bits = [];
  for (let i = 0; i < n; i++) { const m = new THREE.Mesh(DOT, mat); m.scale.setScalar(size); g.add(m); bits.push([Math.cos(i / n * Math.PI * 2), Math.sin(i / n * Math.PI * 2), m]); }
  sTw(sec, (k) => { const e = 1 - (1 - k) * (1 - k), r = r0 + (r1 - r0) * e; for (const [cx, cz, m] of bits) m.position.set(cx * r, flat ? rise * e : rise * Math.sin(k * Math.PI), cz * r); mat.opacity = 0.95 * (1 - k);
    if (k >= 1) { g.removeFromParent(); mat.dispose(); } }); }
const dustRing = (at) => burst(at, { n: 18, hex: '#d9c9a3', size: 0.38, r0: 0.9, r1: 3.8, rise: 0.35, sec: 0.8, flat: true });
const sparks = (at, k = 1) => burst(at, { n: 8, hex: COL, size: 0.36 * k, r0: 0.8 * k, r1: 3.2 * k, rise: 0.4 * k, sec: 0.4 });
// the white ring of a close call, kept on the level's own clock so that it slows with the slow motion and holds for a picture
const CLOSE_RING = new THREE.RingGeometry(0.86, 1, 40);
function closeRing(at) { const m = new THREE.Mesh(CLOSE_RING, fxMat('#ffffff', 0.9)); m.material.side = THREE.DoubleSide; m.material.color.multiplyScalar(2); m.rotation.x = -Math.PI / 2; m.position.set(...at); s.g.add(m);
  sTw(0.7, (k) => { const r = 1.4 + 4.6 * (1 - (1 - k) * (1 - k)); m.scale.set(r, r, r); m.material.opacity = 0.9 * (1 - k); if (k >= 1) { m.removeFromParent(); m.material.dispose(); } }); }
// SR-3: a gentle landing. Three circles of cream lights come on from the outside to the middle, each with its note, and end in a chord; the closed circles are the shape that shows it. A heavy landing lights none
function rimWave(at) { const g = new THREE.Group(); g.position.set(at[0], at[1] + 0.25, at[2]); s.g.add(g); const mats = [];
  const things = [[3.2, 20, 0.46], [2.3, 14, 0.36], [1.5, 10, 0.28]].map(([r, n, size], j) => { const mat = fxMat('#fff3d6', 0); mat.color.multiplyScalar(1.5); mats.push(mat); for (let i = 0; i < n; i++) { const m = new THREE.Mesh(DOT, mat), a = i / n * Math.PI * 2; m.scale.set(size, 0.16, size); m.rotation.y = -a; m.position.set(Math.cos(a) * r, 0, Math.sin(a) * r); g.add(m); }
    return { at: [j, 0, 0], on: () => { mat.opacity = 1; } }; });
  eWave({ from: [-0.5, 0, 0], things, sec: 0.6, size: 'm' }).then(() => sWait(1.1)).then(() => sTw(0.5, (k) => { for (const m of mats) m.opacity = 1 - k; if (k >= 1) { for (const m of mats) m.dispose(); g.removeFromParent(); } })); }
// the drone's feet settle by 4 per cent
const settle = () => { if (!calm()) sTw(0.4, (k) => { me.body.scale.y = 1 - 0.04 * (k < 0.3 ? ease(k / 0.3) : 1 - ease((k - 0.3) / 0.7)); }); };
// a soft red tint that pulses once round the edge of the picture, when a place below is disturbed
const tintPulse = () => { const el = hud('tint'); el.classList.remove('on'); void el.offsetWidth; el.classList.add('on'); };

// ---- what lies over the picture during a flight -------------------------------------------------------------------------------------------
const INK = '#1f2a44';
const arrow = (deg, colour = INK) => `<svg viewBox="0 0 30 30" style="transform:rotate(${deg}deg)"><path d="M4 15h20M15 6l9 9-9 9" fill="none" stroke="${colour}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const droneSvg = (colour, w = 40, h = 24, tiltDeg = 0) => `<svg viewBox="0 0 40 24" width="${w}" height="${h}"><g transform="rotate(${tiltDeg} 20 12)"><rect x="3" y="5" width="12" height="3" rx="1.5" fill="#8fa0b8"/><rect x="25" y="5" width="12" height="3" rx="1.5" fill="#8fa0b8"/><rect x="8" y="7" width="3" height="5" fill="#3b4a66"/><rect x="29" y="7" width="3" height="5" fill="#3b4a66"/><rect x="10" y="10" width="20" height="7" rx="2" fill="#fbfbf6" stroke="${INK}" stroke-width="2"/><rect x="17" y="10.5" width="6" height="2.5" fill="${colour}"/></g></svg>`;
const RING = `<svg viewBox="0 0 26 26"><circle cx="13" cy="13" r="9" fill="none" stroke="${INK}" stroke-width="3.5"/></svg>`;
const PLANE = `<svg class="plane" viewBox="0 0 34 30"><path d="M3 17h26c2 0 3-1 3-2s-1-2-3-2H21l-6-9h-4l3 9H7l-2-4H2l1 6z" fill="#fff" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/><path d="M14 17l-3 8h4l6-8" fill="#fff" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/></svg>`;   // the aeroplane picture of Landing Pads
// one wing of a pilot's badge: kept, it is filled in the fleet's colour with a dark edge; given up, it is a pale outline only
const wingSvg = (kept) => `<svg class="wing${kept ? '' : ' gone'}" viewBox="0 0 40 26"><path d="M3 5c9-3 20-3 27 2 4 3 6 7 7 12-3 2-6 3-9 2 0-2-1-3-2-4 0 2 0 4-1 5-4 0-6-1-7-3v-3c-1 2-1 3-2 4-4-1-6-3-7-5l1-3-2 2C5 12 3 9 3 5z" fill="${kept ? COL : 'none'}" stroke="${kept ? INK : '#b9b2a2'}" stroke-width="${kept ? 2.4 : 1.8}" stroke-linejoin="round"/></svg>`;
const EAR = `<svg viewBox="0 0 26 26"><path d="M8 19c0 4 6 4 7 0s6-5 6-10a7 7 0 0 0-14 0" fill="#f1c9a0" stroke="${INK}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M11 10a3 3 0 0 1 6 0c0 2-2 3-3 4" fill="none" stroke="${INK}" stroke-width="2" stroke-linecap="round"/></svg>`;
const landingSvg = (bumpy) => `<svg class="wide" viewBox="0 0 64 34"><rect x="8" y="27" width="48" height="5" rx="2" fill="#fbfbf6" stroke="${INK}" stroke-width="2"/><rect x="10" y="28" width="44" height="2" fill="${COL}"/>
  <g transform="translate(${bumpy ? '0 -7' : '0 0'}) rotate(${bumpy ? -16 : 0} 32 20)"><rect x="12" y="11" width="14" height="3" rx="1.5" fill="#8fa0b8"/><rect x="38" y="11" width="14" height="3" rx="1.5" fill="#8fa0b8"/><rect x="22" y="15" width="20" height="7" rx="2" fill="#fbfbf6" stroke="${INK}" stroke-width="2"/><rect x="29" y="15.5" width="6" height="2.5" fill="${COL}"/><rect x="27.5" y="22" width="9" height="5" fill="#c9a36b" stroke="${INK}" stroke-width="1.5"/></g>
  ${bumpy ? `<path d="M14 25l-4-3M50 25l4-3M32 3v-2" stroke="${INK}" stroke-width="2" stroke-linecap="round"/>` : ''}</svg>`;
const altY = (y) => 186 - clamp(y, 0, 40) * 4.3;
const ALT = `<svg viewBox="0 0 96 196"><rect x="0" y="186" width="96" height="10" fill="#8fcf6a"/>
  <rect x="5" y="${altY(36)}" width="9" height="${186 - altY(36)}" fill="#f4f4ee" stroke="${INK}" stroke-width="2"/><rect x="2" y="${altY(34)}" width="15" height="${altY(29.6) - altY(34)}" fill="#bfe9ff" stroke="${INK}" stroke-width="2"/><rect x="4" y="${altY(26) - 3}" width="11" height="6" fill="#ff8a2a"/>
  <rect x="20" y="${altY(6) + 8}" width="3" height="${186 - altY(6) - 8}" fill="#7a5a3a"/><circle cx="21.5" cy="${altY(6) + 7}" r="7" fill="#3f9a55" stroke="${INK}" stroke-width="2"/>
  <rect x="29" y="${altY(3.5)}" width="11" height="${186 - altY(3.5)}" fill="#e9a66b" stroke="${INK}" stroke-width="2"/><path d="M27 ${altY(3.5)}l7.5 -${altY(3.5) - altY(5.2)}l7.5 ${altY(3.5) - altY(5.2)}z" fill="#c9573f" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
  <rect x="45" y="${altY(40)}" width="6" height="${186 - altY(40)}" rx="3" fill="#e6e1d3"/><rect id="altFill" x="45" y="100" width="6" height="86" rx="3" fill="${COL}"/>
  <g id="altDrone">${droneSvg(COL, 40, 24).replace('<svg ', '<svg x="54" y="-12" ')}</g></svg>`;
view.insertAdjacentHTML('beforeend', `<div id="hud">
  <div class="wisp" id="wisp"></div><div class="tint" id="tint"></div>
  <div class="help l">${arrow(180)}<span>${esc(W.help.l)}</span></div><div class="help r"><span>${esc(W.help.r)}</span>${arrow(0)}</div>
  <div class="help u">${arrow(-90)}<span>${esc(W.help.u)}</span></div><div class="help d">${arrow(90)}<span>${esc(W.help.d)}</span></div>
  <div class="toBeam" id="toBeam">${arrow(0)}</div><div class="warn" id="warn"></div><div class="planeSign" id="planeSign">${PLANE}</div><div class="alt" id="alt">${ALT}</div>
  <div class="speed" id="speed"><div class="bar" id="speedBar"></div><span id="speedTick"><svg viewBox="0 0 26 26"><path d="M5 14l5 5 11-12" fill="none" stroke="#1c9a55" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg></span></div>
  <div class="speedlines" id="speedlines">${Array.from({ length: 16 }, (_, i) => `<i style="--a:${(i * 360 / 16 + (i % 3) * 7).toFixed(0)}deg;animation-delay:-${((i * 0.29) % 0.7).toFixed(2)}s"></i>`).join('')}</div>
  <div class="repCard" id="repCard"></div><div class="marks" id="marks"></div>
  <div class="count" id="count"></div><div class="streaks" id="streaks">${Array.from({ length: 9 }, (_, i) => `<i style="top:${12 + ((i * 37) % 76)}%;left:${(i * 53) % 100}%;animation-delay:-${(i * 0.37).toFixed(2)}s"></i>`).join('')}</div></div>`);
// the level shows nothing until its first picture is drawn, and then fades in over 0.4 seconds from sky blue (B4.3); the band's words fade (B4.1)
document.body.insertAdjacentHTML('beforeend', '<div id="skyfade"></div>');
function firstPicture() { requestAnimationFrame(() => requestAnimationFrame(() => { $('skyfade').classList.add('gone'); sky.firstAt = performance.now(); })); }
new MutationObserver(() => { const el = $('step'); el.classList.remove('fadeIn'); void el.offsetWidth; el.classList.add('fadeIn'); }).observe($('step'), { childList: true, characterData: true, subtree: true });
const hud = (id) => $(id), show = (el, on) => { el.style.display = on ? '' : 'none'; };
const helps = [...document.querySelectorAll('#hud .help')];
function hudOff() { for (const h of helps) show(h, false); for (const id of ['toBeam', 'warn', 'planeSign', 'alt', 'speed', 'count', 'streaks', 'speedlines', 'repCard']) show(hud(id), false); hud('repCard').replaceChildren(); clearMarks(); }
hudOff();

// ---- the pointer over the picture --------------------------------------------------------------------------------------------------------
const PTR = { x: 0, y: 0, inside: false };
view.addEventListener('pointermove', (e) => { const r = canvas.getBoundingClientRect(); PTR.x = ((e.clientX - r.left) / r.width) * 2 - 1; PTR.y = -(((e.clientY - r.top) / r.height) * 2 - 1); PTR.inside = Math.abs(PTR.x) <= 1 && Math.abs(PTR.y) <= 1; });
view.addEventListener('pointerleave', () => { PTR.inside = false; });
view.addEventListener('pointerdown', (e) => { if (e.button === 0) F.held = true; });
for (const ev of ['pointerup', 'pointercancel', 'blur']) addEventListener(ev, () => { F.held = false; });

// ---- the flight --------------------------------------------------------------------------------------------------------------------------------
const TURN = 70 * Math.PI / 180, TILT = 12 * Math.PI / 180;
// the engagement round (docs/redesign/engagement/BUILD-PLAN.md, SR-1 to SR-3): the drone's lean and the parcel's swing, small bursts, and the landing
const WT = makeWeight(), bursts = makeBursts(THREE, s.g);
const F = { phase: 'idle', x: LAUNCH[0], y: LAUNCH[1] + 0.97, z: LAUNCH[2], h: -Math.PI / 2, vy: 0, held: false, down: false, landTo: null, auto: null, autoDone: null, touchRes: null,
  kind: '', waved: new Set(), lastY: 0, target: LAUNCH, wind: false, dist: 0, ev: {}, seen: new Set(), lowT: {}, warnAt: -99, warnIn: null, returning: false, restOff: 0.97, base: [], tellUntil: 0, helpUntil: 0, warnUntil: 0, planesUntil: 0, flight: null, others: [], hum: null, t0: 0, rate: 0, sp: 7 };
const flights = []; let shown = -1;
const newFlight = (kind) => ({ kind, path: [], close: [], low: [], lowAt: {}, planes: false, landing: null, others: [] });
// the five wings of a flight: one is given up for each of these that is true (game/PART-2-PLAN.md, 5.1)
const wingsOf = (fl) => 5 - [fl.close.length >= 1, fl.close.length >= 3, fl.low.length > 0, !!fl.planes, fl.landing === 'bumpy'].filter(Boolean).length;
const wingsHtml = (fl) => { const n = wingsOf(fl); return Array.from({ length: 5 }, (_, i) => wingSvg(i < n)).join(''); };
function placeMe() { me.set(F.x, F.y, F.z, F.h); }
placeMe();
const dz = (v, z) => (Math.abs(v) <= z ? 0 : Math.sign(v) * (Math.abs(v) - z) / (1 - z));
// Florence's box is never empty (REVIEW-played.md fault 9): the same words are not written again, so they never fade out and back in
const sayOnce = (ps) => { if ($('say').textContent !== ps.join('')) says(ps); };
const showBase = () => { if (F.base && F.base.length) sayOnce(F.base); F.tellUntil = 0; };
function tell(text, sec) { if (text) sayOnce([text]); F.tellUntil = simT + sec; }

// a close call (B3.1): time slows to four tenths for 0.8 seconds, the camera leans towards the other thing, the white ring opens and both craft wobble
function closeCall(id, at, other, toward) { const fl = F.flight; if (!fl || fl.close.some((c) => c.id === id)) return; fl.close.push({ id, at: at.map((v) => +v.toFixed(1)) }); me.wobble(); if (other) other.wobble(); closeRing([F.x, F.y, F.z]); whoosh();
  FEEL.slowUntil = performance.now() / 1000 + 0.8; lean(toward || (other ? [other.x, other.y, other.z] : at)); evt('close'); }
// while the drone is near, the people it passes are drawn up to 1.5 times their size, with a small round mark above them: a waving hand when it
// passes high, sound lines when it is low; both last 2.6 seconds and then the people ease back to their own size
var MARKS = [], MARK_SVG = {
  wave: `<svg viewBox="0 0 40 40"><path d="M14 30c-4-3-6-8-6-12m6-4 4 12m0-15 3 13m2-14 2 13m3-10 1 11c0 6-4 9-9 9" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round"/><path d="M30 6c2 1 4 3 4 6M33 3c3 2 5 5 5 9" fill="none" stroke="${INK}" stroke-width="2.5" stroke-linecap="round"/></svg>`,
  ears: `<svg viewBox="0 0 40 40"><path d="M10 15v10h6l8 6V9l-8 6z" fill="${INK}"/><path d="M28 14c2 2 2 10 0 12M32 10c4 4 4 16 0 20" fill="none" stroke="#e5484d" stroke-width="3" stroke-linecap="round"/></svg>` };
function markPeople(k, kind, sec = 2.6) { const el = document.createElement('div'); el.className = `mark ${kind}`; el.innerHTML = MARK_SVG[kind]; hud('marks').append(el);
  const m = { k, el, until: simT + sec }; MARKS.push(m);
  for (const p of crowd[k]) { const g = p.group, b = g.userData.base ?? (g.userData.base = g.scale.x); sTw(0.3, (q) => g.scale.setScalar(b * (1 + 0.5 * ease(q)))); }
  after(sec, () => { if (!MARKS.includes(m)) return; el.remove(); MARKS.splice(MARKS.indexOf(m), 1); for (const p of crowd[k]) { const g = p.group, b = g.userData.base; sTw(0.4, (q) => g.scale.setScalar(b * (1.5 - 0.5 * ease(q)))); } }); }
function clearMarks() { if (!MARKS) return; for (const m of MARKS.splice(0)) m.el.remove(); for (const ps of Object.values(crowd)) for (const p of ps) if (p.group.userData.base) p.group.scale.setScalar(p.group.userData.base); }
function marksFrame(w, h) { for (const m of MARKS) { const ps = crowd[m.k]; let x = 0, y = 0, z = 0; for (const p of ps) { x += p.group.position.x; y += p.group.position.y; z += p.group.position.z; }
  v3.set(x / ps.length, y / ps.length + 3.4, z / ps.length).project(cam); const on = v3.z < 1 && Math.abs(v3.x) < 1.05 && Math.abs(v3.y) < 1.05; m.el.style.display = on ? '' : 'none';
  if (on) { m.el.style.left = `${((v3.x + 1) / 2 * w).toFixed(0)}px`; m.el.style.top = `${((1 - v3.y) / 2 * h).toFixed(0)}px`; } } }
function lowOver(pl) { const fl = F.flight; fl.low.push(pl); fl.lowAt[pl] = [F.x, groundAt(F.x, F.z), F.z];
  lean(fl.lowAt[pl]); tintPulse(); beep(260, 0.14); markPeople(pl, 'ears', 3.5); evt('low');   // a place disturbed (B3.2): the camera leans to it, a low note, the red edge pulses once
  for (const p of crowd[pl]) { p.lookUp(true).coverEars(true); } after(3.5, () => { for (const p of crowd[pl]) { p.coverEars(false); p.lookUp(false); } }); }

// where a virtual pointer would be to steer towards a point: used by sky.fly, the same sums as the play script makes with the real mouse
function autoPointer() { const A = F.auto; let p = A.pts[A.i]; while (A.i < A.pts.length - 1 && Math.hypot(p[0] - F.x, p[2] - F.z) < 8) p = A.pts[++A.i];
  const err = wrap(Math.atan2(p[0] - F.x, p[2] - F.z) - F.h), rate = clamp(err * 2.5, -TURN, TURN), t = -rate / TURN, px = Math.abs(t) < 0.01 ? 0 : Math.sign(t) * (0.1 + 0.9 * Math.abs(t));
  const cr = clamp((p[1] - F.y) * 1.5, -5, 5) / 5, py = Math.abs(cr) < 0.01 ? 0 : Math.sign(cr) * (0.12 + 0.88 * Math.abs(cr)); return [px, py]; }

function flyStep(dt) {
  let px = 0, py = 0; if (F.auto) [px, py] = autoPointer(); else if (PTR.inside) { px = PTR.x; py = PTR.y; }
  const held = F.auto ? false : F.held, tIn = dz(clamp(px, -1, 1), 0.1), cIn = dz(clamp(py, -1, 1), 0.12);
  // a turn, climb or slowing down within 3 seconds of a warning is a decision
  if (F.warnIn) { if (simT - F.warnAt > 3) F.warnIn = null; else if (Math.abs(tIn - F.warnIn[0]) > 0.15 || Math.abs(cIn - F.warnIn[1]) > 0.15 || held !== F.warnIn[2]) { decide('a move after a warning'); F.warnIn = null; } }
  // more than 12 units outside the plot: it turns back by itself towards the Sky Tower
  const out = ((F.x + 3) / 96) ** 2 + ((F.z + 3) / 75) ** 2 > 1, inPlot = ((F.x + 3) / 84) ** 2 + ((F.z + 3) / 63) ** 2 < 1;
  if (out && !F.returning) { F.returning = true; tell(W.stay, 4); } if (F.returning && inPlot) F.returning = false;
  let rate = -tIn * TURN; if (F.returning) rate = clamp(wrap(Math.atan2(ST.x - F.x, ST.z - F.z) - F.h) * 1.5, -TURN * 0.6, TURN * 0.6);
  F.h = wrap(F.h + rate * dt); F.rate = rate;
  const sp = WT.speed(held ? 2.5 : 7, dt); F.sp = sp; F.x += Math.sin(F.h) * sp * dt; F.z += Math.cos(F.h) * sp * dt; if (F.wind) F.z -= 1.5 * dt;
  F.y += cIn * 5 * dt; F.dist += sp * dt;
  // never lower than 3 above the ground or 2 above a roof: it rises by itself, looking a little ahead so that it is never inside a wall
  const fl = Math.max(floorAt(F.x, F.z), ...[4, 8, 12].map((d) => floorAt(F.x + Math.sin(F.h) * d, F.z + Math.cos(F.h) * d)));
  if (F.y < fl) F.y = Math.min(fl, F.y + 12 * dt); F.y = Math.min(34, Math.max(F.y, floorAt(F.x, F.z)));
  towersPush(dt);
  me.set(F.x, F.y, F.z, F.h); WT.tick(dt, { rate }); me.setTilt(WT.pitch, WT.roll); WT.swing(parcel);
  if (F.hum && F.hum.speed) F.hum.speed(clamp(0.25 + (sp - 2.5) / 4.5 * 0.55 + cIn * 0.2, 0, 1));   // the hum rises with speed and climbing, and falls when slowing (SOUND-NOTES.md)
  trackPath(); watch(dt); wash(dt);
}
// SR-2: the town answers the rotors. While the drone is lower than the height at which lowOver() acts, a ring of dust (over the lake, of drops) opens every 0.4 seconds on the ground
// under it, set a quarter of a second ahead so that it opens round the drone's own place; and a tree it passes within 1.5 units drops a few leaves, once in a flight. Over people and over roofs nothing is added
const TREES = []; town.group.traverse((m) => { if (m.userData && m.userData.tree) TREES.push({ box: new THREE.Box3().setFromObject(m) }); });
const WASH = { t: 9, over: null, tree: false }, NEARP = new THREE.Vector3();
const WPT = new THREE.Vector3();
function wash(dt) { WASH.t += dt; WASH.t2 = (WASH.t2 ?? 9) + dt;
  // a ring that is still open when the drone climbs or turns is taken away before its nearest edge reaches the words
  for (const [q, t] of [[WASH.last, WASH.t], [WASH.last2, WASH.t2]]) if (q && t < 0.75 && (WPT.set(q.x - Math.sin(F.h) * 1.3, q.y, q.z - Math.cos(F.h) * 1.3).project(cam).y < -0.64 || WPT.z > 1)) { bursts.clear(); WASH.last = WASH.last2 = null; break; }
  WASH.over = null; WASH.tree = false; const g = groundAt(F.x, F.z); if (F.y - g >= 8) return;
  // the ground straight below the drone is under the lower edge of the picture, so the ring lies as far ahead as is needed for it to be seen below the drone, clear of the words "Come lower"
  // What is tested is the edge of the ring that is nearest to the camera, 1.2 units closer than its middle, now and again where it will be when the ring has lasted its 0.6 seconds and the drone has flown on. If no place within reach passes, there is no ring
  const above = (d, lim) => WPT.set(F.x + Math.sin(F.h) * d, g + 0.12, F.z + Math.cos(F.h) * d).project(cam).y > lim && WPT.z < 1;
  let ahead = F.sp * 0.25, clear = false; for (; ahead < 11; ahead += 0.5) if ((clear = above(ahead - 1.2, -0.6) && above(ahead - 1.2 - F.sp * 0.6, -0.76))) break; WASH.ahead = clear ? ahead : null;
  const x = F.x + Math.sin(F.h) * ahead, z = F.z + Math.cos(F.h) * ahead, kind = kindAt(...sq(x, z)), free = !peoplePlace(F.x, F.z) && !peoplePlace(x, z);
  if (free && roofAt(x, z) === 0) { WASH.over = kind === 'water' ? 'water' : 'ground';
    if (WASH.t >= 0.4 && clear) { WASH.t2 = WASH.t; WASH.last2 = WASH.last; WASH.t = 0; const at = WASH.last = new THREE.Vector3(x, (kind === 'water' ? 0 : groundAt(x, z)) + 0.12, z); bursts.ring(kind === 'water' ? 'drops' : 'dust', at, { radius: 1.2, sec: 0.6, unit: unitFor(cam, at, view) }); } }
  if (!free) return; NEARP.set(F.x, F.y, F.z);
  for (const T of TREES) if (T.last !== F.flight && T.box.distanceToPoint(NEARP) <= 1.5) { T.last = F.flight; WASH.tree = true; const at = new THREE.Vector3(clamp(F.x, T.box.min.x, T.box.max.x), T.box.max.y - 0.3, clamp(F.z, T.box.min.z, T.box.max.z)); bursts.burst('leaves', at, { size: 's', unit: unitFor(cam, at, view) }); eSfx('rustle', { gain: 0.6 }); } }
// within 3 units of a tower wall and lower than 2 above its top: pushed gently round it, and turned along the wall. Never a crash, never a stop
function towersPush(dt) {
  let nx = 0, nz = 0, any = false;
  for (const T of [...TOWERS, ...TURBINES]) { if (F.y >= T.top + 2) continue; const b = towerBox(T, F.y);
    let qx = clamp(F.x, b.x1, b.x2), qz = clamp(F.z, b.z1, b.z2), ux = F.x - qx, uz = F.z - qz, d = Math.hypot(ux, uz);
    if (d >= 3) continue;
    if (d < 1e-4) { const o = [[F.x - b.x1, -1, 0], [b.x2 - F.x, 1, 0], [F.z - b.z1, 0, -1], [b.z2 - F.z, 0, 1]].sort((p, q) => p[0] - q[0])[0]; ux = o[1]; uz = o[2];
      if (ux) { F.x = (ux < 0 ? b.x1 : b.x2) + ux * 1.2; } else { F.z = (uz < 0 ? b.z1 : b.z2) + uz * 1.2; } d = 1.2; }
    else { ux /= d; uz /= d; const k = (3 - d) * Math.min(1, dt * 6); F.x += ux * k; F.z += uz * k;
      qx = clamp(F.x, b.x1, b.x2); qz = clamp(F.z, b.z1, b.z2); const d2 = Math.hypot(F.x - qx, F.z - qz); if (d2 < 1.2) { F.x = qx + ux * 1.2; F.z = qz + uz * 1.2; } }
    nx += ux * (3 - d); nz += uz * (3 - d); any = true; if (!T.turb) closeCall(T.id, [F.x, F.y, F.z], null, [(b.x1 + b.x2) / 2, F.y, (b.z1 + b.z2) / 2]); }
  if (!any) return; const n = Math.hypot(nx, nz) || 1; nx /= n; nz /= n; const fx = Math.sin(F.h), fz = Math.cos(F.h);
  if (fx * nx + fz * nz < 0.2) { let tx = -nz, tz = nx; if (tx * fx + tz * fz < 0) { tx = -tx; tz = -tz; } F.h = wrap(F.h + wrap(Math.atan2(tx, tz) - F.h) * Math.min(1, dt * 4)); }
}
function trackPath() { if (F.reland) return; const p = F.flight.path, l = p[p.length - 1]; if (!l || Math.hypot(F.x - l[0], F.y - l[1], F.z - l[2]) > 1) p.push([+F.x.toFixed(2), +F.y.toFixed(2), +F.z.toFixed(2)]); }
function watch(dt) {
  if (!F.seen.has('sky') && Math.hypot(F.x - ST.x, F.z - ST.z) < 20) { F.seen.add('sky'); decide('passing the Sky Tower'); }
  if (!F.seen.has('glass') && Math.hypot(F.x + 9, F.z + 21) < 18) { F.seen.add('glass'); decide('over or round the Glass Towers'); }
  // the aeroplanes' way in is counted once in a flight
  if (!F.flight.planes && !F.reland && inWayIn(F.x, F.y, F.z)) { F.flight.planes = true; F.planesUntil = simT + 3; for (const h of helps) show(h, false); alert(); tell(W.warnPlanes, 4); evt('planes'); }
  const pl = peoplePlace(F.x, F.z); if (pl && !F.seen.has(pl)) { F.seen.add(pl); decide(`the height over ${PLACE_NAME[pl]}`); }
  for (const k of Object.keys(F.lowT)) if (k !== pl) F.lowT[k] = 0;
  // people wave up when the drone comes over them high and quietly (B6, Pilot Licence 3): within 22 units across the ground, 8 or more above it
  for (const [k, c] of Object.entries(CROWD_AT)) if (!F.waved.has(k) && !F.flight.low.includes(k) && Math.hypot(F.x - c[0], F.z - c[1]) < 22 && F.y - groundAt(F.x, F.z) >= 8) {
    F.waved.add(k); evt('wave'); markPeople(k, 'wave'); for (const p of crowd[k]) { p.lookUp(true); p.wave(1.8); } after(2.6, () => { if (!F.flight.low.includes(k)) for (const p of crowd[k]) p.lookUp(false); }); }
  if (pl) { if (F.y - groundAt(F.x, F.z) < 8) { F.lowT[pl] = (F.lowT[pl] || 0) + dt; if (F.lowT[pl] >= 1 && !F.flight.low.includes(pl)) lowOver(pl); } else F.lowT[pl] = 0; }
  const ev = F.ev, back = F.kind === 'back';
  if (!ev.pilot && (back ? F.dist >= 11 : F.x < 28)) { ev.pilot = 1; otherPilot(); }
  if (!ev.em && (back ? F.dist >= 63 : F.x < -24)) { ev.em = 1; emergency(); }
  if (F.wind && !ev.herons && F.x < 0) { ev.herons = 1; heronFlock(); }
  const dT = Math.hypot(F.x - F.target[0], F.z - F.target[2]);
  // "Nearly there" only while the drone is near and heading towards the goal (REVIEW-played.md fault 12); otherwise the flight's own words
  const toGoal = dT > 1e-6 ? ((F.target[0] - F.x) * Math.sin(F.h) + (F.target[2] - F.z) * Math.cos(F.h)) / dT : 1, nearNow = dT < 30 && (F.nearOn ? toGoal > 0.1 : toGoal > 0.5);
  if (nearNow !== !!F.nearOn) { F.nearOn = nearNow; if (nearNow) F.seen.add('near'); F.base = nearNow ? [W.nearly] : (F.flyBase || F.base); if (!F.tellUntil) showBase(); }
  if (dT < 6) approach();
}

// ---- the other things that fly -----------------------------------------------------------------------------------------------------------
// Each is { id, c (the craft), kind ('drone' or 'heron'), x, y, z, vx, vy, vz, upd(dt) }; upd moves it and gives false when it is done.
function addOther(o) { o.vx = o.vy = o.vz = 0; F.others.push(o); return o; }
function moveOther(o, x, y, z, dt) { if (dt > 0) { o.vx = (x - o.x) / dt; o.vy = (y - o.y) / dt; o.vz = (z - o.z) / dt; } const hd = Math.hypot(x - o.x, z - o.z) > 1e-4 ? Math.atan2(x - o.x, z - o.z) : o.c.heading; o.x = x; o.y = y; o.z = z; o.c.set(x, y, z, hd); }
const along = (pts) => { const segs = []; let L = 0; for (let k = 1; k < pts.length; k++) { const a = pts[k - 1], b = pts[k], l = Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]); segs.push({ a, b, l, s0: L }); L += l; }
  return { L, at(s) { s = clamp(s, 0, L); let q = segs[segs.length - 1]; for (const g of segs) if (s <= g.s0 + g.l) { q = g; break; } const t = q.l ? (s - q.s0) / q.l : 1; return [0, 1, 2].map((i) => q.a[i] + (q.b[i] - q.a[i]) * t); } }; };
function otherPilot() {
  const fx = Math.sin(F.h), fz = Math.cos(F.h), rx = -Math.cos(F.h), rz = Math.sin(F.h), S = [F.x + 34 * fx + 20 * rx, F.y, F.z + 34 * fz + 20 * rz], A = [F.x + 16 * fx, F.y, F.z + 16 * fz];
  const l = Math.hypot(A[0] - S[0], A[2] - S[2]), u = [(A[0] - S[0]) / l, (A[2] - S[2]) / l], c = drone(s.g, { colour: GREY }); let gone = 0;
  const o = addOther({ id: 'pilot', c, kind: 'drone', x: S[0], y: S[1], z: S[2] }); c.set(S[0], S[1], S[2], Math.atan2(u[0], u[1])); c.setTilt(TILT, 0);
  o.upd = (dt) => { gone += 6 * dt; if (gone > l + 60) return false; moveOther(o, S[0] + u[0] * gone, S[1], S[2] + u[1] * gone, dt); return true; };
  F.flight.others.push([S, [S[0] + u[0] * (l + 60), S[1], S[2] + u[1] * (l + 60)]]);
}
let parked = null;   // the emergency drone waits on the hospital's roof pad until it is needed
function parkEmergency() { if (parked) return; parked = emergencyDrone(s.g); parked.set(HOSP[0], HOSP[1] + 0.3, HOSP[2], Math.PI / 2); }
function emergency() {
  parkEmergency(); const c = parked; parked = null; const h = clamp(F.y, 16, 24), A = [F.x + Math.sin(F.h) * 20, h, F.z + Math.cos(F.h) * 20], D = [LAUNCH[0], h, LAUNCH[2]];
  const way = along([[HOSP[0], h, HOSP[2]], A, D]); let t = 0; const y0 = c.y;
  const o = addOther({ id: 'emergency', c, kind: 'drone', x: c.x, y: c.y, z: c.z });
  o.upd = (dt) => { t += dt; if (t < 1.5) { const e = ease(t / 1.5); moveOther(o, HOSP[0], y0 + (h - y0) * e, HOSP[2], dt); return true; } const sx = (t - 1.5) * 10; if (sx > way.L) return false; const p = way.at(sx); moveOther(o, p[0], p[1], p[2], dt); c.setTilt(TILT, 0); return true; };
  tell(W.emergency, 5); urgent(); F.flight.others.push([[HOSP[0], h, HOSP[2]], A, D]);
}
function heronFlock() {
  const A = [F.x + Math.sin(F.h) * 25, F.y, F.z + Math.cos(F.h) * 25];
  [[0, 0], [1.6, -1.2], [-1.5, -1.6], [0.6, -2.8], [-0.8, 1.2], [2.4, 0.6]].forEach(([ox, oz], i) => {
    const c = heron(s.g); c.fly(true); let x = A[0] + ox, y = A[1] + (i % 3) * 0.4 - 0.4, z = A[2] - 18 + oz, sx = 0, sy = 0, t = 0;
    const o = addOther({ id: 'herons', c, kind: 'heron', x, y, z }); c.set(x, y, z, 0);
    o.scatter = () => { sx = (i % 2 ? 1 : -1) * (1.5 + i * 0.4); sy = 1 + (i % 3) * 0.6; };
    o.upd = (dt) => { t += dt; if (t > 14) return false; moveOther(o, o.x + sx * dt, o.y + sy * dt, o.z + 5 * dt, dt); return true; }; });
}
function othersStep(dt) {
  for (const o of [...F.others]) { if (o.upd && o.upd(dt) === false) { o.c.dispose(); F.others.splice(F.others.indexOf(o), 1); } }
  if (!['fly', 'approach', 'down'].includes(F.phase)) return;
  const vx = F.phase === 'fly' ? Math.sin(F.h) * F.sp : 0, vz = F.phase === 'fly' ? Math.cos(F.h) * F.sp - (F.wind ? 1.5 : 0) : 0;
  for (const o of F.others) { const rx = o.x - F.x, ry = o.y - F.y, rz = o.z - F.z, d = Math.hypot(rx, ry, rz);
    if (d < 5) { if (o.kind === 'heron') { if (!F.flight.close.some((c) => c.id === 'herons')) { for (const h of F.others) if (h.kind === 'heron' && h.scatter) h.scatter(); flap(); } closeCall('herons', [F.x, F.y, F.z]); } else closeCall(o.id, [F.x, F.y, F.z], o.c); }
    if (o.kind === 'drone' && d < 14 && F.phase === 'fly' && rx * (o.vx - vx) + ry * o.vy + rz * (o.vz - vz) < 0 && simT - F.warnAt >= 3) warn(rx, rz, o); }
  saferStep(dt);
}
// the discovery pilot.safer: while the warning is on show the child holds the button for a second without a break, or changes height by 4 units or more;
// it is given when that other craft is more than 14 units away again. `at` is the place of the warning sign on the page
let SAFER = null;
function saferStep(dt) { const G = SAFER; if (!G) return;
  if (!G.ok) { if (simT >= F.warnUntil || F.phase !== 'fly') { SAFER = null; return; } G.held = F.held && !F.auto ? G.held + dt : 0; if (G.held >= 1 || Math.abs(F.y - G.y0) >= 4) G.ok = true; return; }
  if (F.others.includes(G.o) && Math.hypot(G.o.x - F.x, G.o.y - F.y, G.o.z - F.z) <= 14) return;
  SAFER = null; found(DISCOVERIES, 'pilot.safer', { at: G.at }); }
const midPage = (el) => { const r = el.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; };
function warn(rx, rz, o) {
  const fx = Math.sin(F.h), fz = Math.cos(F.h), a = rx * fx + rz * fz, r = rx * -Math.cos(F.h) + rz * Math.sin(F.h);
  const side = Math.abs(a) > Math.abs(r) ? (a > 0 ? 'ahead' : 'behind') : (r > 0 ? 'right' : 'left'), deg = { ahead: -90, behind: 90, left: 180, right: 0 }[side];
  F.warnAt = simT; F.warnUntil = simT + 3; F.warnIn = [dz(PTR.inside && !F.auto ? PTR.x : 0, 0.1), dz(PTR.inside && !F.auto ? PTR.y : 0, 0.12), F.held];
  if (F.auto) { const [px, py] = autoPointer(); F.warnIn = [dz(px, 0.1), dz(py, 0.12), false]; }
  const el = hud('warn'); el.className = `warn ${side}`; el.innerHTML = `${droneSvg(GREY, 46, 28)}${arrow(deg)}`; show(el, true); for (const h of helps) show(h, false);
  if (!SAFER || !SAFER.ok) SAFER = { o, y0: F.y, held: 0, ok: false, at: midPage(el) };
  alert(); tell(W.warn[side], 3);
}

// ---- the five other pilots of the flight back ----------------------------------------------------------------------------------------
// Each flies to and fro along its line at its own height. Where a line would pass within 4 units of a tower that is not below it,
// one extra point 8 units clear of the tower bends it round (worked out here, see QUESTIONS.md).
const FIVE = [[[39, -9], [-57, -9], 20, 6, 0], [[36, -45], [-60, 27], 22, 7, 2], [[-30, -60], [-30, 30], 18, 6, 4], [[36, 27], [-40, -40], 24, 7, 0], [[39, -9], [-12, -48], 20, 6, 6]];
function segBoxDist(a, b, B2) { let m = 1e9; for (let k = 0; k <= 100; k++) { const t = k / 100, x = a[0] + (b[0] - a[0]) * t, z = a[2] + (b[2] - a[2]) * t; m = Math.min(m, Math.hypot(x - clamp(x, B2.x1, B2.x2), z - clamp(z, B2.z1, B2.z2))); } return m; }
function bendRound(pts, h) {
  for (let pass = 0; pass < 4; pass++) { let changed = false;
    for (let k = 1; k < pts.length && !changed; k++) for (const T of [...TOWERS, ...TURBINES]) { if (h >= T.top + 2) continue; const b = towerBox(T, h); if (segBoxDist(pts[k - 1], pts[k], b) >= 4) continue;
      const a = pts[k - 1], c = pts[k], cx = (b.x1 + b.x2) / 2, cz = (b.z1 + b.z2) / 2, dx = c[0] - a[0], dzz = c[2] - a[2], l = Math.hypot(dx, dzz), t = clamp(((cx - a[0]) * dx + (cz - a[2]) * dzz) / (l * l), 0, 1);
      const qx = a[0] + dx * t, qz = a[2] + dzz * t; let nx = qx - cx, nz = qz - cz; const nl = Math.hypot(nx, nz); if (nl < 1e-3) { nx = -dzz / l; nz = dx / l; } else { nx /= nl; nz /= nl; }
      const half = Math.max(b.x2 - b.x1, b.z2 - b.z1) / 2 * Math.SQRT2; pts.splice(k, 0, [cx + nx * (half + 8), h, cz + nz * (half + 8)]); changed = true; break; }
    if (!changed) break; }
  return pts;
}
const FIVE_WAYS = FIVE.map(([a, b, h]) => bendRound([[a[0], h, a[1]], [b[0], h, b[1]]], h));
function fivePilots(t0) {
  FIVE.forEach(([, , h, v, delay], i) => { const way = along(FIVE_WAYS[i]), c = drone(s.g, { colour: GREY }), p0 = way.at(0); c.set(...p0, 0); c.setTilt(TILT, 0);
    const o = addOther({ id: `five${i}`, c, kind: 'drone', x: p0[0], y: p0[1], z: p0[2] });
    o.upd = (dt) => { const t = simT - t0 - delay; if (t <= 0) { o.vx = o.vy = o.vz = 0; return true; } let sx = (v * t) % (2 * way.L); if (sx > way.L) sx = 2 * way.L - sx; const p = way.at(sx); moveOther(o, p[0], p[1], p[2], dt); return true; }; });
}
function clearOthers() { for (const o of F.others) o.c.dispose(); F.others = []; }

// ---- taking off, landing ---------------------------------------------------------------------------------------------------------------------
// the town's quiet bed of open air at 10:00 (district Part A), started by the child's press on a take-off button; a second call only keeps it on
async function takeOff(kind) {
  try { if (typeof SKS.ambience === 'function') SKS.ambience(10); } catch (e) { /* no sound is fine */ }
  SAFER = null; const id = ++flow, back = kind === 'back', from = back ? SITE1 : LAUNCH; sky.step = kind === 'back' ? 'fly2' : kind === 'again' ? 'again' : 'fly1';
  heldBreath(); mood('thin');   // while the child flies, the drone's own hum carries the tune's place
  clearOthers(); clearLines(); hudOff(); parkEmergency();
  Object.assign(F, { waved: new Set(), lastY: 0, kind, phase: 'rise', target: back ? LAUNCH : SITE1, wind: kind === 'again', dist: 0, ev: {}, seen: new Set(), lowT: {}, warnAt: -99, warnIn: null, returning: false, down: false, landTo: null, vy: 0, flight: newFlight(kind), reland: null, base: [], tellUntil: 0, helpUntil: 0, warnUntil: 0, planesUntil: 0, sp: 7, rate: 0 });
  F.restOff = back ? 0.17 : 0.97; parcel.visible = !back; parcel.position.y = 0; if (!back) glasses.visible = false;
  F.x = from[0]; F.z = from[2]; F.y = from[1] + (back ? 0.1 + padH(SITE1) : 0) + F.restOff; F.h = back ? Math.PI / 2 : -Math.PI / 2; camH = F.h; placeMe();
  showBeam(F.target); setHaze(LOOK.haze); evt('takeoff');
  F.flyBase = back ? [W.fly2] : kind === 'again' ? [W.wind, W.fly1] : [W.fly1]; F.base = F.flyBase; F.nearOn = false;
  ui({ step: back ? W.fly2Step : W.fly1Step, say: F.base, tray: [] }); live(false);
  if (back) fivePilots(simT);
  if (!F.hum) { F.hum = hum('drone'); if (F.hum) F.hum.near(0.9); } ambience(true); ROT.rate = 1;
  if (kind === 'again') { wind(true); }
  crewMan.setArms(['down', 'down']);
  const y0 = F.y, y1 = from[1] + 7;
  camGo(followView, 2, 'follow'); await sTw(2, (k) => { F.y = y0 + (y1 - y0) * ease(k); F.flight && trackPath(); me.set(F.x, F.y, F.z, F.h); me.setTilt(0, 0); });
  if (id !== flow) return;
  WT.begin(7); F.phase = 'fly'; F.helpUntil = simT + 6; live(true); evt('fly');
}
const padH = (site) => (site === SITE1 && PADS.includes(1) ? 0.3 : 0);
async function approach() {
  const id = flow, [tx, ty, tz] = F.target, a = [F.x, F.y, F.z], y1 = clamp(F.y, ty + 6, ty + 8);   // between 6 and 8 above the pad, so the drone is in the picture (QUESTIONS.md 21)
  const p0 = WT.pitch, r0 = WT.roll, rear = calm() ? 0 : Math.PI / 30;   // it leans back by 6 degrees while it stops over the pad
  if (F.phase !== 'fly') return; F.phase = 'approach'; live(false); F.held = false;   // once only: this line had slipped into the comment above
  if (F.auto) { F.auto = null; if (F.autoDone) F.autoDone(); F.autoDone = null; }
  evt('approach'); hudOff(); show(hud('alt'), true); setStep(W.landStep); F.base = [W.land]; showBase(); showBeam(F.target, true);
  camGo(landView(), 1); await sTw(1, (k) => { const e = ease(k); F.x = a[0] + (tx - a[0]) * e; F.y = a[1] + (y1 - a[1]) * e; F.z = a[2] + (tz - a[2]) * e; me.set(F.x, F.y, F.z, F.h); me.setTilt(p0 * (1 - k) - rear * Math.sin(k * Math.PI), r0 * (1 - k)); trackPath(); });
  if (id !== flow) return; holdToLand();
}
// The landing view looks at a point half-way between the pad and the hovering drone, from further and higher, so that the drone stands in the
// lower half of the picture, clear of the step title, and the beam is faint while the child comes down (REVIEW-played.md fault 10).
// The eye looks from the south when it can; where the hill or a building stands in the way it turns to the first clear side (the Hill Top green
// stands on a hill, whose side filled the lower half of the picture).
const landView = () => { const [tx, ty, tz] = F.target, D = 18, ey = ty + 7.5, at = [tx, ty + 4.2, tz];
  for (const deg of [0, 30, -30, 60, -60, 90, -90, 120, -120, 150, -150, 180]) { const a = deg * Math.PI / 180, e = [tx + Math.sin(a) * D, ey, tz + Math.cos(a) * D];
    let ok = !inTowerM(e[0], e[1], e[2], 2); for (let i = 0; i <= 20 && ok; i++) { const t = i / 20, x = e[0] + (tx - e[0]) * t, y = e[1] + (ty + 0.5 - e[1]) * t, z = e[2] + (tz - e[2]) * t; if (groundAt(x, z) > y - (i === 0 ? 2.5 : 0.4)) ok = false; }
    if (ok) return { eye: e, at, fov: 48 }; }
  return { eye: [tx, ty + 9, tz + 16], at, fov: 48 }; };
function holdToLand() {
  const b = btn(W.comeDown, 'sun big hold', null); b.onclick = null; F.cdBtn = b;
  const on = (e) => { e.preventDefault(); F.down = true; if (e.pointerId !== undefined) try { b.setPointerCapture(e.pointerId); } catch (x) { /* fine */ } };
  const off = () => { F.down = false; };
  b.addEventListener('pointerdown', on); for (const ev of ['pointerup', 'pointercancel', 'lostpointercapture']) b.addEventListener(ev, off); b.addEventListener('contextmenu', (e) => e.preventDefault());
  setTray([b]); F.cdW = b.getBoundingClientRect().width || F.cdW || 0; F.phase = 'down'; F.vy = 0; show(hud('speed'), true); live(true);
}
function downStep(dt) {
  if (F.landTo != null) F.vy = Math.min(F.landTo, F.vy + 2.5 * dt); else if (F.down) F.vy = Math.min(6, F.vy + 2.5 * dt); else F.vy = Math.max(0, F.vy - 6 * dt);
  F.y -= F.vy * dt; const rest = F.target[1] + padH(F.target) + F.restOff; trackPath();
  if (F.hum && F.hum.speed) F.hum.speed(0.3 - Math.min(1, F.vy / 6) * 0.25);   // coming down, the hum sinks a little with the speed of the fall (SOUND-NOTES.md)
  if (F.y <= rest) { F.y = rest; me.set(F.x, F.y, F.z, F.h); touch(F.vy); return; }
  me.set(F.x, F.y, F.z, F.h);
}
async function touch(v) {
  const id = flow, gentle = v <= 2 + 1e-9, fl = F.flight; F.phase = 'landed'; F.down = false; live(false); setTray([]); show(hud('speed'), false); show(hud('alt'), false);
  fl.landing = gentle ? 'gentle' : 'bumpy'; fl.touch = +v.toFixed(2); decide('the speed of the landing'); trackPath(); F.landTo = null;
  if (F.hum) { F.hum.stop(); F.hum = null; } if (F.wind) { wind(false); F.wind = false; } mood(null);
  const padAt = [F.target[0], F.target[1] + padH(F.target) + 0.1, F.target[2]]; dustRing(padAt); evt('touch');
  if (gentle) { thud(true); rimWave(padAt); settle(); } else eLand(THREE, me.body, { weight: 'heavy' });   // the thud, and the feet give way by 10 per cent once
  sTw(1.5, (k) => { ROT.rate = 1 - ease(k); });   // the rotors slow to a stop
  if (!gentle) { if (parcel.visible && !calm()) sTw(0.6, (k) => { parcel.position.y = Math.abs(Math.sin(k * Math.PI * 2)) * 0.35 * (1 - k); }); }
  if (F.touchRes) { F.touchRes(); F.touchRes = null; }
  showBeam(null);
  if (F.reland) { const which = F.reland; F.reland = null; await sWait(1.2); if (id !== flow) return; report(which); return; }
  flights.push(fl); shown = flights.length - 1;
  if (fl.kind !== 'back') { await sWait(0.5); if (id !== flow) return; parcel.visible = false; granny.setArms(['fwd', 'fwd']); await sWait(0.6); if (id !== flow) return; glasses.visible = true; granny.wave(1.4); chime(); await sWait(0.9); }
  else { crewMan.setArms(['up', 'up']); await sWait(1); }
  if (id !== flow) return; report(fl.kind === 'back' ? 'second' : fl.kind === 'again' ? 'again' : 'first');
}

// ---- the report: the line over the town and the card ---------------------------------------------------------------------------------
const lines = new THREE.Group(); s.g.add(lines); const linePlates = [];
const lineMat = (hex) => new THREE.MeshBasicMaterial({ color: new THREE.Color(hex).multiplyScalar(1.15) });
function clearLines() { for (const m of [...lines.children]) { m.removeFromParent(); m.geometry && m.geometry.dispose(); } for (const p of linePlates.splice(0)) { p.el.remove(); const k = s.plates.indexOf(p); if (k >= 0) s.plates.splice(k, 1); } }
function tube(points, hex, r) { if (points.length < 2) return; const pts = points.map((p) => new THREE.Vector3(...p)), curve = new THREE.CatmullRomCurve3(pts, false, 'centripetal');
  const m = new THREE.Mesh(new THREE.TubeGeometry(curve, Math.min(900, pts.length * 3), r, 8, false), lineMat(hex)); lines.add(m); return curve; }
function dropLines(points, hex) { let next = 0, run = 0; for (let k = 1; k < points.length; k++) { const a = points[k - 1], b = points[k]; run += Math.hypot(b[0] - a[0], b[2] - a[2]);
  if (run >= next) { const g = groundAt(b[0], b[2]), h = b[1] - g; if (h > 0.5) { const m = new THREE.Mesh(new THREE.BoxGeometry(0.12, h, 0.12), lineMat(hex)); m.position.set(b[0], g + h / 2, b[2]); lines.add(m); } next = run + 10; } } }
function drawFlight(fl, hex = COL) {
  tube(fl.path, hex, 0.25); dropLines(fl.path, hex);
  for (const c of fl.close) { const m = new THREE.Mesh(new THREE.TorusGeometry(2.2, 0.35, 10, 40), new THREE.MeshBasicMaterial({ color: new THREE.Color('#ffffff').multiplyScalar(1.4) })); m.rotation.x = -Math.PI / 2; m.position.set(...c.at); lines.add(m); }
  for (const pl of fl.low) { const at = fl.lowAt[pl] || [0, 0, 0], p = plate(s, '', [at[0], at[1] + 9, at[2]], 'ear'); p.el.innerHTML = EAR; p.el.style.padding = '4px 6px 2px'; p.el.querySelector('svg').style.cssText = 'width:30px;height:30px;display:block'; linePlates.push(p); }
}
function drawOthers(fl) { for (const w of fl.others) tube(w, GREY, 0.18); }
function reportCard(fl) {
  const n = fl.close.length, el = document.createElement('div'); el.className = 'paper';
  const closeText = n === 0 ? W.close0 : n === 1 ? W.close1 : W.closeN(n), lowText = fl.low.length ? W.lowN(joinAnd(fl.low.map((p) => PLACE_NAME[p]))) : W.low0;
  // at the end of a row stands one pale wing for each wing that the row cost
  const cost = (k) => `<span class="cost" aria-hidden="true">${wingSvg(false).repeat(k)}</span>`;
  el.innerHTML = `<h3>${esc(W.report)}</h3>
    <div class="row wingRow"><span class="name">${esc(W.wings)}</span><span class="wings" aria-hidden="true">${wingsHtml(fl)}</span></div>
    <div class="row"><span class="pic">${RING.repeat(n)}</span><span>${esc(closeText)}</span>${cost(n >= 3 ? 2 : n ? 1 : 0)}</div>
    <div class="row"><span class="pic">${EAR.repeat(fl.low.length)}</span><span>${esc(lowText)}</span>${cost(fl.low.length ? 1 : 0)}</div>
    <div class="row"><span class="pic">${PLANE}</span><span>${esc(fl.planes ? W.planesIn : W.planesNone)}</span>${cost(fl.planes ? 1 : 0)}</div>
    <div class="row"><span class="pic">${landingSvg(fl.landing === 'bumpy')}</span><span>${esc(fl.landing === 'bumpy' ? W.bumpy : W.gentle)}</span>${cost(fl.landing === 'bumpy' ? 1 : 0)}</div>`;
  // the rows arrive one at a time, 0.35 seconds apart, each picture first and then its sentence, with a small note (B3.4); there are no marks
  [...el.querySelectorAll('.row')].forEach((r, i) => { r.style.setProperty('--i', i); after(0.35 * i + 0.1, () => beep(560 + i * 90, 0.05)); });
  return el;
}
function toHigh(sec = 2) { const d0 = s.scene.fog ? s.scene.fog.density : LOOK.haze; sTw(sec, (k) => setHaze(d0 + (HIGH.haze - d0) * ease(k))); return camGo(HIGH_VIEW, sec); }
function report(which) {
  ++flow; const fl = flights[shown]; sky.step = which === 'second' ? 'report2' : 'report1'; clearOthers(); hudOff(); F.phase = 'idle'; crewMan.setArms(['down', 'down']);
  clearLines(); drawFlight(fl); if (which === 'second') drawOthers(fl);
  toHigh(2); writeLicence(); evt('report');
  const card = reportCard(fl), rc = hud('repCard'); rc.replaceChildren(card); rc.classList.toggle('left', !!fl.planes); show(rc, true); speakable(card);
  // the discovery pilot.adjust: a flight back among five pilots with no close call, or fewer counted things than on the flight before it
  { const counted = (f) => f.close.length + f.low.length + (f.planes ? 1 : 0) + (f.landing === 'bumpy' ? 1 : 0), last = flights[shown - 1];
    if ((fl.kind === 'back' && !fl.close.length) || (last && counted(last) >= 1 && counted(fl) < counted(last))) found(DISCOVERIES, 'pilot.adjust', { at: card }); }
  const make = () => { const again = fl.landing === 'bumpy' ? [btn(W.landStep, '', () => { beep(620); landAgain(which); })] : [];
    if (which === 'first') return [...again, btn(W.flyBack, 'sun', () => { beep(620); takeOff('back'); })];
    if (which === 'second') return [...again, btn(W.showThirty, 'sun', () => { beep(620); thirty(); })];
    return [...again, btn(W.back, 'sun', () => { C.moveOn++; beep(520); endStep(); })]; };
  if (which === 'first') ui({ step: W.report1Step, say: W.report1, tray: [] });
  else if (which === 'second') ui({ step: W.report2Step, say: W.report2, tray: [] });
  else ui({ step: W.report, say: [W.report1[0]], tray: [] });
  trayLater(make, flow); live(true);
}
// the buttons after a landing come about a second later, and only once no press is held, so that a child still holding or tapping "Come down"
// cannot press the next button by accident (REVIEW-played.md fault 11)
function trayLater(make, id) { const wait = () => { if (id !== flow) return; if (!pressQuiet()) { after(0.1, wait); return; } setTray(keepClear(make())); evt('trayShown'); }; after(1.2, wait); }
// The buttons after a landing stand to the left of the place where "Come down" was, with an empty space where it stood, so that a child who
// keeps clicking that place presses nothing (REVIEW-played.md, second play). The space is as wide as "Come down" was, plus a gap.
function keepClear(els) { const w = F.cdW || 0; if (!w) return els; const sp = document.createElement('div'); sp.className = 'cdGap'; sp.style.cssText = `width:${w + 24}px;height:8px;grid-row:1 / span ${els.length}`; return [...els, sp]; }
// Try the landing again (REVIEW-played.md fault 12): after a bumpy landing the drone rises from the pad back to where the landing began and the
// child holds "Come down" again; the new landing replaces the old one in the same flight's report. The words are the landing's own (QUESTIONS.md 41).
async function landAgain(which) {
  const id = ++flow, fl = flights[shown], [tx, ty, tz] = F.target; sky.step = 'land'; clearLines(); clearOthers(); hudOff(); setHaze(LOOK.haze);
  F.flight = fl; F.reland = which; F.phase = 'approach'; F.down = false; F.vy = 0; F.landTo = null; live(false);
  showBeam(F.target, true); show(hud('alt'), true); ROT.rate = 1; if (!F.hum) { F.hum = hum('drone'); if (F.hum) F.hum.near(0.9); }
  F.base = [W.land]; ui({ step: W.landStep, say: F.base, tray: [] }); evt('landAgain');
  const y0 = F.y, y1 = ty + 7; camGo(landView(), 1.5);
  await sTw(1.5, (k) => { F.y = y0 + (y1 - y0) * ease(k); me.set(F.x, F.y, F.z, F.h); });
  if (id !== flow) return; holdToLand();
}

// ---- thirty drones, thirty pilots -----------------------------------------------------------------------------------------------------------
// The thirty lines and where each drone starts on its line are a fixed list, so that the count is the same on every run (see NOTES.md).
const TP = [[39, -9], [36, -45], [39, -33], [-12, -48], [-57, -33], [6, -36], [-36, -48], [60, -18], [66, -3], [-60, 27], [-54, 36], [-30, 36], [-6, 42], [10, 48]];
const TL = [[5, 12, 0.31], [4, 9, 0.1], [4, 12, 0.31], [2, 3, 0.61], [2, 13, 0.99], [0, 8, 0.87], [10, 12, 0.82], [1, 7, 0.81], [6, 11, 0.71], [0, 3, 1], [7, 11, 0.77], [6, 7, 0.45], [1, 13, 0.63], [1, 6, 0.31], [8, 11, 0.84],
  [10, 13, 0.17], [6, 10, 0.26], [4, 6, 0.82], [10, 11, 0.29], [1, 4, 0.01], [1, 12, 0.63], [2, 7, 0.63], [12, 13, 0.45], [1, 5, 0.3], [0, 13, 0.91], [2, 4, 0.35], [5, 6, 0.6], [0, 11, 0.33], [2, 12, 0.49], [0, 5, 0.2]];
const TH = { on: false, k: 0, list: [], near: new Set(), n: 0, done: null, lastWhoosh: -9 };
function thirtyPos(d, t) { const L = d.L; let sx = (d.f * 2 * L + 9 * t) % (2 * L), dir = 1; if (sx > L) { sx = 2 * L - sx; dir = -1; } const u = sx / L; return [d.a[0] + (d.b[0] - d.a[0]) * u, d.a[1] + (d.b[1] - d.a[1]) * u, dir]; }
function thirtyStep() {
  const t = TH.k / 60, ps = TH.list.map((d) => thirtyPos(d, t));
  TH.list.forEach((d, i) => { const [x, z, dir] = ps[i]; d.pos = [x, z, Math.atan2((d.b[0] - d.a[0]) * dir, (d.b[1] - d.a[1]) * dir)]; d.c.set(x, 22 + d.lift, z, d.pos[2]); });
  for (let a = 0; a < 30; a++) for (let b = a + 1; b < 30; b++) { const dd = Math.hypot(ps[a][0] - ps[b][0], ps[a][1] - ps[b][1]), key = a * 100 + b;
    if (dd < 5 && !TH.near.has(key)) { TH.near.add(key); TH.n++; TH.list[a].c.wobble(); TH.list[b].c.wobble(); { const at = [(ps[a][0] + ps[b][0]) / 2, 22, (ps[a][1] + ps[b][1]) / 2]; closeRing(at); burst(at, { n: 8, hex: '#ffffff', size: 0.9, r0: 0.6, r1: 4.5, rise: 0.8, sec: 0.45 }); } if (simT - TH.lastWhoosh > 0.3) { whoosh(); TH.lastWhoosh = simT; } } else if (dd > 6) TH.near.delete(key); }
  if (++TH.k > 600) { TH.on = false; TH.endAt = simT; evt('thirtyEnd'); if (TH.done) TH.done(); }
}
// The feel of the thirty (B2, B6): each drone draws a white trail that fades along its length, and the trails knot into a tangle that stays for
// 2 seconds after the drones stop and then fades in 2 seconds. A drone under the pointer lifts 0.3; a press swells it to 1.15 and back in
// 0.18 seconds with a ring of eight sparks of the fleet's colour. The count rolls to its new number in 0.3 seconds and swells once.
// thirty bright colours spread round the colour wheel, leaving out the yellows, which are kept for things to click
const trailColour = (i) => { let hue = (i * 0.381966) % 1; if (hue > 0.1 && hue < 0.2) hue = (hue + 0.1) % 1; return new THREE.Color().setHSL(hue, 0.92, 0.56); };
const TRAIL_N = 46, trails = new THREE.Group(); s.g.add(trails);
function newTrail(col) { const pos = new Float32Array(TRAIL_N * 2 * 3), geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const idx = []; for (let i = 0; i < TRAIL_N - 1; i++) { const a = i * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); } geo.setIndex(idx);
  const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color: col.clone().multiplyScalar(1.2), transparent: true, opacity: 0.9, depthWrite: false, side: THREE.DoubleSide, fog: false }));
  m.frustumCulled = false; m.visible = false; trails.add(m); return { m, pts: [] }; }
function clearTrails() { for (const m of [...trails.children]) { m.removeFromParent(); m.geometry.dispose(); m.material.dispose(); } }
function trailsFrame() {
  if (!TH.list.length) return; const fade = TH.endAt == null ? 1 : clamp(1 - (simT - TH.endAt - 2) / 2, 0, 1);
  for (const d of TH.list) { const T = d.trail; if (!d.pos) continue; const l = T.pts[0];
    if (!l || Math.hypot(l[0] - d.pos[0], l[1] - d.pos[1]) > 0.7) { T.pts.unshift([d.pos[0], d.pos[1]]); if (T.pts.length > TRAIL_N) T.pts.pop(); }
    const n = T.pts.length, P = T.m.geometry.attributes.position.array; T.m.visible = n > 1 && fade > 0; T.m.material.opacity = 0.9 * fade; if (n < 2) continue;
    for (let i = 0; i < TRAIL_N; i++) { const q = T.pts[Math.min(i, n - 1)], r = T.pts[Math.min(i + 1, n - 1)], w = 0.75 * (1 - i / (TRAIL_N - 1)); let dx = q[0] - r[0], dz = q[1] - r[1]; const L = Math.hypot(dx, dz);
      if (L > 1e-6) { dx /= L; dz /= L; T.dir = [dx, dz]; } else [dx, dz] = T.dir || [1, 0];
      P.set([q[0] - dz * w, 21.2, q[1] + dx * w, q[0] + dz * w, 21.2, q[1] - dx * w], i * 6); }
    T.m.geometry.attributes.position.needsUpdate = true; } }
function pressed(d) { const g = d.c.group, body = d.c.body; burst([g.position.x, 22.6, g.position.z], { n: 10, hex: `#${d.col.getHexString()}`, size: 1.3, r0: 3, r1: 11, rise: 1.4, sec: 0.5 }); closeRing([g.position.x, 22.3, g.position.z]); evt('press');
  sTw(0.18, (k) => { body.scale.setScalar(1 + 0.15 * Math.sin(k * Math.PI)); if (k >= 1) body.scale.setScalar(1); }); }
function thirtyFrame(dt) {
  if (!TH.list.length) return;
  for (const d of TH.list) { const to = hover === d.pick ? 0.3 : 0; if (Math.abs(d.lift - to) > 1e-3) { d.lift += (to - d.lift) * (1 - Math.exp(-dt / 0.08)); if (d.pos) d.c.set(d.pos[0], 22 + d.lift, d.pos[1], d.pos[2]); } }
  const el = hud('count'); if (TH.n !== TH.shownN && !TH.roll) TH.roll = { from: TH.shownN, to: TH.n, t0: simT };
  if (TH.roll) { const k = clamp((simT - TH.roll.t0) / 0.3, 0, 1), v = Math.round(TH.roll.from + (TH.roll.to - TH.roll.from) * ease(k)); el.textContent = W.count(v);
    if (k >= 1) { TH.shownN = TH.roll.to; TH.roll = null; el.classList.remove('bump'); void el.offsetWidth; el.classList.add('bump'); } } }
async function thirty() {
  const id = ++flow; sky.step = 'thirty'; clearLines(); clearOthers(); hudOff(); setTray([]); setStep(W.briefStep); says([W.report2[0]]); live(false); camSet(HIGH_VIEW); setHaze(HIGH.haze);
  for (const d of TH.list) d.c.dispose(); TH.list = []; TH.k = 0; TH.n = 0; TH.shownN = 0; TH.roll = null; TH.endAt = null; TH.near.clear(); clearTrails();
  TL.forEach(([i, j, f], di) => { const a = TP[i], b = TP[j], c = drone(s.g, { colour: GREY, size: 2.5, parcel: false }), d = { a, b, f, L: Math.hypot(b[0] - a[0], b[1] - a[1]), c, tagUntil: 0, lift: 0, pos: null, col: trailColour(di) };
    c.setTilt(TILT, 0); d.pick = hitBox(s, c.group, 0, -0.6, 0, 2.6, 1.8, 2.6, () => sky.step === 'thirty', () => { c.tag(W.flownBy); d.tagUntil = simT + 2.5; beep(700, 0.06); pressed(d); }); d.trail = newTrail(d.col); TH.list.push(d); });
  hud('count').textContent = W.count(0); show(hud('count'), true);
  await new Promise((res) => { TH.done = res; TH.on = true; }); if (id !== flow) return;
  says(W.thirtyAfter); setTray([btn(W.next, 'sun', () => { C.moveOn++; beep(520); endStep(); })]); live(true);
}

// ---- the end: the licence -------------------------------------------------------------------------------------------------------------------------
let page = 0; const PER = 4;
function licenceCard() {
  const el = document.createElement('div'); el.className = 'paper licence';
  el.innerHTML = `<svg class="badge" viewBox="0 0 74 60"><rect x="2" y="2" width="70" height="56" rx="10" fill="#f4f1e6" stroke="${INK}" stroke-width="3"/>${droneSvg(COL, 58, 36).replace('<svg ', '<svg x="8" y="12" ')}</svg>
    <div class="lines"><h3>${esc(W.licence)}</h3><p>${esc(W.flown(flights.length))}</p></div>${flights[shown] ? `<span class="wings" aria-hidden="true">${wingsHtml(flights[shown])}</span>` : ''}<div class="flights"></div>`;
  const row = el.querySelector('.flights'), pages = Math.ceil(flights.length / PER); page = clamp(page, 0, Math.max(0, pages - 1));
  if (pages > 1 && page > 0) row.append(btn('Earlier', '', () => { page--; endStep(true); }));
  flights.slice(page * PER, page * PER + PER).forEach((fl, k) => { const i = page * PER + k, b = btn(flightName(i), i === shown ? 'on' : '', () => { beep(600); lookFlight(i); }); b.setAttribute('aria-pressed', String(i === shown)); row.append(b); });
  if (pages > 1 && page < pages - 1) row.append(btn('More', '', () => { page++; endStep(true); }));
  return el;
}
function endStep(keepCamera = false) {
  ++flow; sky.step = 'end'; clearLines(); clearOthers(); hudOff(); showBeam(null); F.phase = 'idle';
  for (const d of TH.list) d.c.dispose(); TH.list = []; TH.on = false; clearTrails();
  F.x = LAUNCH[0]; F.y = LAUNCH[1] + 0.17; F.z = LAUNCH[2]; F.h = -Math.PI / 2; parcel.visible = false; placeMe(); me.setTilt(0, 0);
  if (!keepCamera) { setHaze(LOOK.haze); camGo(BRIEF_VIEW, 1.5); } clapUntil = simT + 4;
  const tray = [licenceCard(), btn(W.again, '', () => { beep(620); takeOff('again'); })];
  if (FRAMED && NEXT) tray.push(btn(NEXT, 'sun', () => { try { window.parent.postMessage({ skyRoutes: 'next', part: PART }, '*'); } catch (e) { /* fine */ } }));
  else tray.push(btn(W.playAgain, 'sun', () => location.reload()));
  ui({ step: W.endStep, say: W.end, tray }); speakable(tray[0]); writeLicence(); live(true);
  if (!keepCamera) { if (!endCounted) { C.moveOn++; endCounted = true; } jingle(); bright(); try { if (FRAMED) window.parent.postMessage({ skyRoutes: 'end', part: PART }, '*'); } catch (e) { /* played by itself */ } }
}
let endCounted = false, clapUntil = 0;
function lookFlight(i) {
  ++flow; shown = i; sky.step = 'look'; const fl = flights[i]; clearLines(); drawFlight(fl); if (fl.kind === 'back') drawOthers(fl); toHigh(2); writeLicence();
  ui({ step: W.report, say: [W.report1[0]], tray: [reportCard(fl), btn(W.back, 'sun', () => { C.moveOn++; beep(520); endStep(); })] }); speakable(document.querySelector('.tray .paper'));
}
function writeLicence() { const fl = flights[shown]; if (!fl) return;
  // the town map draws licence.path as "Your first flight": the newest flight out from the Depot to the Hill Top green (the first flight, or a
  // first flight flown again), without the points where the drone only rises or comes down in place, thinned to at most 60 points
  const out = [...flights].reverse().find((f) => f.kind === 'out' || f.kind === 'again') || fl, raw = out.path, flat = (a, b) => Math.hypot(a[0] - b[0], a[2] - b[2]) < 1.5;
  let i0 = 0, i1 = raw.length - 1; while (i0 < i1 && flat(raw[i0 + 1], raw[0])) i0++; while (i1 > i0 && flat(raw[i1 - 1], raw[raw.length - 1])) i1--;
  const p = raw.length ? [raw[0], ...raw.slice(i0 + 1, i1), raw[raw.length - 1]].filter((q, k, a) => k === 0 || q !== a[k - 1]) : [], n = Math.min(60, p.length), path = n < 2 ? p.map((q) => q.map(Math.round)) : Array.from({ length: n }, (_, k) => p[Math.round(k * (p.length - 1) / (n - 1))].map(Math.round));
  try { const r = readRec(); r.licence = { flights: flights.length, closeCalls: fl.close.length, lowOverPeople: fl.low.length, landing: fl.landing || 'gentle', path, wings: wingsOf(fl), planes: !!fl.planes }; localStorage.setItem(REC, JSON.stringify(r)); } catch (e) { /* the level still plays */ } }

// ---- the brief ---------------------------------------------------------------------------------------------------------------------------------------
function briefStep() {
  sky.step = 'brief'; camSet(BRIEF_VIEW); F.x = LAUNCH[0]; F.z = LAUNCH[2]; F.y = LAUNCH[1] + 0.17; F.h = -Math.PI / 2; placeMe();
  const go = btn(W.takeOff, 'sun', () => { beep(620); clip(true); takeOff('out'); });
  ui({ step: W.briefStep, say: W.brief, tray: [btn(W.look, '', () => { beep(620); lookRoute(); }), go] }); live(true); ambience(true);
  // the crew member clips the parcel under the drone and gives a thumbs up
  after(1.4, () => clip(false));
}

// ---- "Look at the route" (game/PART-2-PLAN.md, section 5.1, stage 1) ------------------------------------------------------------------------------
// From the high view a pale dashed line runs straight from the launch point to the Hill Top green, and four yellow rings, made as the closing level's rings
// are made, each open a sign with one sentence. "Take off" is always there, so the look is never a gate.
const GLASS_MID = [-9, -21], HAZ = [{ k: 'towers', at: [(GLASS_MID[0] + ST.x) / 2, 30, (GLASS_MID[1] + ST.z) / 2] }, { k: 'people', at: [PLACES.towerSquare.x, 1, PLACES.towerSquare.z] }, { k: 'hospital', at: [HOSP[0], HOSP[1] + 1, HOSP[2]] }, { k: 'planes', at: [(WAYIN.x1 + WAYIN.x2) / 2, 1, WAYIN.z] }];
const route = { on: false, line: null, sign: null, open: null, opened: 0 };
function lookRoute() {
  if (route.on) return; clip(true); route.on = true; route.open = null; route.opened = 0; toHigh(2); showBeam(SITE1);
  const a = [LAUNCH[0], 14, LAUNCH[2]], b = [SITE1[0], groundAt(SITE1[0], SITE1[2]) + 14, SITE1[2]], v = new THREE.Vector3(b[0] - a[0], b[1] - a[1], b[2] - a[2]), len = v.length(), n = Math.floor(len / 4), mat = new THREE.MeshBasicMaterial({ color: '#fdf6e3', fog: false, depthTest: false });
  route.line = new THREE.Group(); s.g.add(route.line);   // drawn over the towers it passes, so that the straight way can be followed with the eye
  for (let i = 0; i < n; i++) { const m = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.4, 2.4), mat), k = (i + 0.5) / n; m.position.set(a[0] + v.x * k, a[1] + v.y * k, a[2] + v.z * k); m.rotation.order = 'YXZ'; m.rotation.y = Math.atan2(v.x, v.z); m.rotation.x = -Math.asin(v.y / len); m.renderOrder = 4; route.line.add(m); }
  route.sign = document.createElement('div'); route.sign.className = 'nsign'; route.sign.hidden = true; hud('marks').parentElement.append(route.sign);
  for (const h of HAZ) { const e = h.el = document.createElement('button'); e.type = 'button'; e.className = 'ring'; e.dataset.pressShine = 'no'; e.dataset.k = h.k; e.setAttribute('aria-label', W.haz[h.k]); hud('marks').parentElement.append(e);
    e.onclick = () => { beep(700); route.open = h; route.sign.textContent = W.haz[h.k]; route.sign.hidden = false; if (e.classList.contains('seen')) return;
      e.classList.add('seen'); e.innerHTML = '<svg viewBox="0 0 26 26" aria-hidden="true"><path d="M5 14l5 5 11-12" fill="none" stroke="#1f2a44" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/></svg>'; route.opened++; decide('a look at the route'); if (route.opened === 2) found(DISCOVERIES, 'pilot.route', { at: e }); }; }
  ui({ step: W.briefStep, say: [W.lookSay], tray: [btn(W.takeOff, 'sun', () => { beep(620); setTray([]); endRoute(); camGo(BRIEF_VIEW, 1).then(() => takeOff('out')); })] });
}
function endRoute() { if (!route.on) return; route.on = false; route.line.removeFromParent(); route.line.traverse((m) => { if (m.geometry) m.geometry.dispose(); }); route.sign.remove(); for (const h of HAZ) { h.el.remove(); h.el = null; } }
function routeFrame(w, h) { if (!route.on) return;
  for (const q of HAZ) { v3.set(...q.at).project(cam); q.px = (v3.x + 1) / 2 * w; q.py = (1 - v3.y) / 2 * h; q.el.style.left = `${q.px.toFixed(0)}px`; q.el.style.top = `${q.py.toFixed(0)}px`; }
  if (route.open) { const e = route.sign, q = route.open, right = q.px < w * 0.62, sw = e.offsetWidth; e.style.left = `${clamp(right ? q.px + 44 : q.px - 44 - sw, 8, w - sw - 8).toFixed(0)}px`; e.style.top = `${clamp(q.py - e.offsetHeight / 2, 8, h - e.offsetHeight - 8).toFixed(0)}px`; } }
function clip(now) { if (parcel.visible && !now) return; parcel.visible = true; if (sky.step === 'brief') { crewMan.setArms(['down', 'up']); beep(880, 0.05); } }

// ---- ready-made flights for ?at= ---------------------------------------------------------------------------------------------------------------
function readyFlight(kind) {
  const way = kind === 'back' ? [[-57, 9.2, -33], [-57, 16, -33], [-40, 20, -33], [-9, 32, -30], [20, 24, -14], [39, 11, -9], [39, 5.2, -9]] : [[39, 6, -9], [39, 12, -9], [20, 20, -9], [16, 30, -30], [-9, 32, -32], [-40, 20, -33], [-57, 15, -33], [-57, 10, -33]];
  const w = along(way), path = []; for (let d = 0; d <= w.L; d += 1.5) path.push(w.at(d).map((v) => +v.toFixed(2)));
  const fl = newFlight(kind); fl.path = path; fl.close = kind === 'back' ? [{ id: 'five1', at: [-20, 30, -31] }, { id: 'pilot', at: [5, 28, -22] }] : [{ id: 'pilot', at: [18, 25, -18] }]; fl.landing = kind === 'back' ? 'bumpy' : 'gentle';
  if (kind === 'back') fl.others = FIVE_WAYS.map((p) => p.map((q) => [...q])); return fl;
}

// ---- the frame --------------------------------------------------------------------------------------------------------------------------------------------
function stepSim(dt) { simT += dt; if (F.phase === 'fly') flyStep(dt); else { WT.tick(dt, { flying: false, pull: F.phase === 'approach' ? -6 : 0 }); WT.swing(parcel); if (F.phase === 'down') downStep(dt); } othersStep(dt); if (TH.on) thirtyStep(); runTws();
  for (const t of [...timers]) if (simT >= t.at) { timers.splice(timers.indexOf(t), 1); t.fn(); } }
const v3 = new THREE.Vector3(); let PAUSED = false, PAUSE_AT = null, PAUSE_ON = null;   // the play script holds the clock while it takes a picture
// a named moment; the play script can ask the clock to stop a set time after one, to take a picture of it
function evt(name) { sky[`${name}At`] = simT; if (PAUSE_ON && PAUSE_ON.name === name) { PAUSE_AT = simT + PAUSE_ON.sec; PAUSE_ON = null; } }
const setPaused = (on) => { PAUSED = !!on; document.body.classList.toggle('held', PAUSED); };
s.tick = (t) => {
  const now = performance.now() / 1000; if (lastNow === null) { lastNow = now; firstPicture(); } const dt = PAUSED ? 0 : Math.min(0.25, Math.max(0, now - lastNow)) * SPEED * (now < FEEL.slowUntil ? 0.4 : 1); lastNow = now;
  acc += dt; let n = 0; while (acc >= STEP - 1e-9 && n < 400) { if (PAUSE_AT !== null && simT >= PAUSE_AT - 1e-9) { PAUSE_AT = null; acc = 0; setPaused(true); break; } stepSim(STEP); acc -= STEP; n++; }
  ROT.t += dt * ROT.rate; feelFrame(dt); bursts.tick(dt / SPEED);
  town.tick(t); me.tick(ROT.t); if (me.body.scale.y !== 1) me.body.position.y -= F.restOff * (1 - me.body.scale.y);   // its feet stay on the pad while it settles
  for (const o of F.others) o.c.tick(t); for (const d of TH.list) { d.c.tick(t); if (d.tagUntil && simT > d.tagUntil) { d.tagUntil = 0; d.c.tag(null); } } if (parked) parked.tick(t);
  for (const p of everyone) p.tick(t);
  camH += wrap(F.h - camH) * (1 - Math.exp(-dt / 0.33)); if (camMode === 'follow') { const v = followView(dt); CAM.eye = v.eye; CAM.at = v.at; CAM.fov = v.fov; }
  if (clapUntil && simT < clapUntil) crewMan.setArms(Math.floor(simT * 4) % 2 ? ['fwd', 'fwd'] : ['up', 'up']); else if (clapUntil) { clapUntil = 0; crewMan.setArms(['down', 'down']); }
  if (F.tellUntil && simT > F.tellUntil) showBase();
  hudFrame();
};
// the feel of the flight, once a picture: field of view, tilt into turns, speed lines, the cloud wisp above height 28, the thirty's trails
function feelFrame(dt) {
  const fly = F.phase === 'fly', kf = 1 - Math.exp(-dt / 0.45), kr = 1 - Math.exp(-dt / 0.3);
  FEEL.fov += ((fly ? (F.held ? 56 : 66) : 60) - FEEL.fov) * kf; FEEL.roll += ((fly ? clamp(F.rate * 0.08, -0.1, 0.1) : 0) - FEEL.roll) * kr;
  const sl = hud('speedlines'); show(sl, fly && !F.held); if (fly) sl.style.opacity = clamp((FEEL.fov - 60) / 6, 0, 1).toFixed(2);
  if (fly && F.lastY < 28 && F.y >= 28 && simT - (sky.wispAt ?? -99) > 6) { evt('wisp'); const el = hud('wisp'); el.classList.remove('on'); void el.offsetWidth; el.classList.add('on'); }
  F.lastY = F.y; trailsFrame(); thirtyFrame(dt);
}
function hudFrame() {
  const flying = F.phase === 'fly', w = view.clientWidth, h = view.clientHeight; marksFrame(w, h); routeFrame(w, h);
  for (const el of helps) show(el, flying && simT < F.helpUntil && simT >= F.warnUntil && simT >= F.planesUntil);
  show(hud('warn'), flying && simT < F.warnUntil); show(hud('planeSign'), flying && simT < F.planesUntil);
  show(hud('alt'), flying || F.phase === 'approach' || F.phase === 'down' || F.phase === 'rise');
  if (hud('alt').style.display !== 'none') { const y = altY(F.y); $('altDrone').setAttribute('transform', `translate(0 ${y.toFixed(1)})`); $('altFill').setAttribute('y', y.toFixed(1)); $('altFill').setAttribute('height', (186 - y).toFixed(1)); }
  show(hud('streaks'), flying && F.wind); if (flying && F.wind) hud('streaks').classList.toggle('rtl', -Math.sin(F.h) < 0);
  // the yellow arrow to the beam, when no part of the beam is in the picture
  const tb = hud('toBeam'); let seen = false;
  if (flying && beam.visible) { for (const y of [F.target[1], (F.target[1] + 40) / 2, 40, F.y]) { v3.set(F.target[0], y, F.target[2]).project(cam); if (v3.z < 1 && Math.abs(v3.x) < 0.94 && Math.abs(v3.y) < 0.94) { seen = true; break; } }
    if (!seen) { v3.set(F.target[0], F.y, F.target[2]).applyMatrix4(cam.matrixWorldInverse); let a = Math.atan2(v3.y, v3.x); if (v3.z > 0 && Math.abs(v3.x) < 1) a = v3.x >= 0 ? 0 : Math.PI;
      let cx = w / 2 + Math.cos(a) * (w / 2 - 52), cy = clamp(h / 2 - Math.sin(a) * (h / 2 - 52), 120, h - 52);
      // never under the height gauge (REVIEW-played.md fault 10): moved below it or to its left, whichever is the smaller move
      const g = hud('alt'); if (g.offsetWidth) { const gl = g.offsetLeft - 44, gb = g.offsetTop + g.offsetHeight + 44; if (cx > gl && cy < gb) { if (gb <= h - 52 && gb - cy <= cx - gl) cy = gb; else cx = gl; } }
      tb.style.left = `${cx}px`; tb.style.top = `${cy}px`; tb.firstElementChild.style.transform = `rotate(${(-a * 180 / Math.PI).toFixed(1)}deg)`; } }
  show(tb, flying && beam.visible && !seen);
  // the speed sign beside the drone while it comes down
  const sp = hud('speed'); if (F.phase === 'down') { v3.set(F.x, F.y, F.z).project(cam); sp.style.left = `${((v3.x + 1) / 2 * w + 60).toFixed(0)}px`; sp.style.top = `${((1 - v3.y) / 2 * h).toFixed(0)}px`;
    const ok = F.vy <= 2 + 1e-9, bar = $('speedBar'); bar.className = `bar ${ok ? 'ok' : 'fast'}`; bar.style.width = `${ok ? 30 + F.vy * 8 : 46 + (F.vy - 2) * 26}px`; show($('speedTick'), ok); }
}

// ---- window.sky, for the play script -------------------------------------------------------------------------------------------------------------
const sky = window.sky = {
  step: 'brief', counts: C, decisions: decisionLog, S: F,
  record: () => { try { return localStorage.getItem(REC) || ''; } catch (e) { return ''; } },
  state: () => { const r = canvas.getBoundingClientRect(); return { x: F.x, y: F.y, z: F.z, heading: F.h, t: simT, phase: F.phase, step: sky.step, target: F.target, near: SAFER ? 1 : 0, vy: F.vy, rate: F.rate, fov: FEEL.fov, roll: FEEL.roll, close: F.flight ? F.flight.close.length : 0, low: F.flight ? [...F.flight.low] : [], rect: { left: r.left, top: r.top, width: r.width, height: r.height } }; },
  weight: () => ({ ...WT.now(), over: WASH.over, ahead: WASH.ahead, ring: WASH.t < 0.7, tree: WASH.tree, bursts: bursts.alive() }),   // for checking only
  // for engage.mjs only: how many blocks of the bursts stand on the words "Come lower" in this picture
  onWords: () => { const r = document.querySelector('#hud .help.d').getBoundingClientRect(), c = document.getElementById('c').getBoundingClientRect(), m = new THREE.Matrix4(), p = new THREE.Vector3(), q = new THREE.Quaternion(), k = new THREE.Vector3(); let n = 0; if (bursts.mesh.visible) for (let i = 0; i < bursts.mesh.count; i++) { bursts.mesh.getMatrixAt(i, m); m.decompose(p, q, k); if (k.x < 0.01) continue; p.project(cam); const x = c.left + (p.x + 1) / 2 * c.width, y = c.top + (1 - p.y) / 2 * c.height; if (p.z < 1 && x > r.left && x < r.right && y > r.top && y < r.bottom) n++; } return n; },
  fly: (points) => new Promise((res) => { F.auto = { pts: points, i: 0 }; F.autoDone = res; }),
  land: (speed) => new Promise((res) => { F.landTo = speed; F.touchRes = res; }),
  pause: (on) => { setPaused(on); }, paused: () => PAUSED, pauseAfter: (name, sec) => { PAUSE_ON = { name, sec }; }, pauseAt: (t) => { PAUSE_AT = t; },
  thirtyScreen: (i) => { const d = TH.list[i]; if (!d) return null; const r = canvas.getBoundingClientRect(); v3.set(d.c.x, d.c.y, d.c.z).project(cam); return [r.left + (v3.x + 1) / 2 * r.width, r.top + (1 - v3.y) / 2 * r.height]; }, thirtyCount: () => TH.n, flights: () => flights.map((f) => ({ kind: f.kind, close: f.close.map((c) => c.id), low: [...f.low], landing: f.landing, planes: f.planes, wings: wingsOf(f), touch: f.touch, points: f.path.length })),
};

// ---- start ----------------------------------------------------------------------------------------------------------------------------------------------------
setScene(s); start();
if (AT === 'fly1') takeOff('out');
else if (AT === 'report1') { flights.push(readyFlight('out')); shown = 0; glasses.visible = true; report('first'); camSet(HIGH_VIEW); setHaze(HIGH.haze); }
else if (AT === 'fly2') { flights.push(readyFlight('out')); shown = 0; glasses.visible = true; takeOff('back'); }
else if (AT === 'thirty') { flights.push(readyFlight('out'), readyFlight('back')); shown = 1; glasses.visible = true; thirty(); }
else if (AT === 'end') { flights.push(readyFlight('out'), readyFlight('back')); shown = 1; glasses.visible = true; endStep(); camSet(BRIEF_VIEW); }
else briefStep();

// ---- what can be pressed (the click revision, CLICKABLE-AND-CLUTTER.md, 7 December 2026) ----------------------------------------------------------
glass(DISCOVERIES, { slip: 'top' });
// only buttons, and the rings of "Look at the route", can be pressed in this level. The thirty drones answer a click with a small tag, but change nothing: they are toys and get no lure
// the first ring not yet opened is the next press while the child looks at the route
skyPress({ title: 'Pilot Licence', press: '.ring', next: '.ring:not(.seen)' });
