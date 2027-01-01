// Step 4 of Wildlife Detective, The Whole Picture (BRIEF.md in this folder). After the rain the child sends the survey drone up from the Lookout Oak,
// switches the four kinds of evidence on over the real land, flies down to check Spotter's names, gives the carpet of weed its right name, pulls a ring of
// light round the trouble, and finds which way the carpet is growing. One scene: the shared reserve (../../reserve/), seen from the oak's platform, from
// one fixed place high above the western edge, and in short low looks.
// Addresses for checking: ?at=platform | high | patches | pool | ring | dates | arrow | result, ?speed=N, ?next=<words>, ?ready, ?fx=on, ?plain.
// EVERY WORD ON SCREEN IS A PLACEHOLDER.
import { newScene, setScene, start, cam, tw, wait, ease, project, QS, SPEED, canvas, THREE } from '../../../level-kit/stage.js';
import * as stage from '../../../level-kit/stage.js';
import { btn, $, setPlace, says, esc } from '../../../level-kit/shell.js';
import { beep, chime, jingle } from '../../../level-kit/sound.js';
import { buildReserve, reserveLook, applyLook } from '../../reserve/reserve.js';
import { alive } from '../../reserve/alive.js';
import { ambience, voice } from '../../reserve/reserve-sound.js';
import { MINE, GUESS, sureHTML } from '../../reserve/machines.js';
import { trout } from '../../reserve/animals.js';
import { Boxes, vcMat, G } from '../../reserve/common.js';
import { weedOutline, weedCells, PLACES, CAMERAS, SAMPLES, river, TILE, waterAt } from '../../reserve/layout.js';
import { pages, hold as holdOn, point, ghost as showHand } from '../../../instruct/instruct.js';
import { glass as discGlass, found as discFound } from '../../../discovery/discovery.js';
import { DISCOVERIES } from '../../reserve/discoveries.js';
import { findingFlow } from '../../reserve/found-step.js';
import { note, chord } from '../../../engage/sound.js';
import { breath, bright } from '../../reserve/engage.js';
import { speakable } from '../../../explorer/speak.js';   // the speaker button on the ranger's sheet (../../game/PART-2-PLAN.md section 9.4)

const PART = '4-the-whole-picture', KEY = 'wildlife.v1';
// ---- the words, copied from BRIEF.md. Those marked (builder) are placeholders of this builder where the brief gives none: see QUESTIONS.md ----------
const WORDS = {
  launch: 'We have three kinds of evidence, and the drone will bring a fourth. Click the drone to send it up.',
  drone: 'The survey drone',                                                                                                   // (builder)
  layers: 'Here is the whole reserve. Switch on each kind of evidence and look.',
  sw: { cameras: 'What the cameras saw', ripple: 'Where Ripple went', water: 'What the water said', air: 'Spotter’s picture from the air' },
  // what Florence says as each layer first comes on. Only the water's sentence is the brief's; the others are (builder)
  onCameras: 'The cameras saw many fish and the kingfisher at the Upper Riffle. At Kingfisher Pool and Kingfisher Bank they saw no animals.',
  onRipple: 'The violet dots are the Tracker’s guess: into the pool. The solid line is where Ripple really went: up to the Upper Riffle.',
  onWater: 'The oxygen is low at the pool and on the line just below it.',
  onWaterNoS5: 'The oxygen is low at the pool. We did not test just below it.',                                              // (builder)
  onWaterNoS4: 'We did not test the water of Kingfisher Pool. Everywhere we tested has enough oxygen for fish.',              // (builder)
  dotted: 'The violet dotted names are Spotter’s guesses.',   // (backlog plan 12.5) WORDS-BACKLOG.md E2, said the first time Spotter's picture is switched on
  patches: 'Spotter has named every patch of ground. Look closely. Is every name right? Click any patch to fly down and look.',
  spot: { wood: 'Wood', meadow: 'Meadow grass', reeds: 'Reeds', water: 'Water', pipe: 'Pollution', pool: 'Meadow grass' },
  // what Florence says in each low look. The pipe's and the pool's are the brief's; the others are (builder)
  look: { wood: 'Spotter said that this is a wood, and it is a wood: wet alders, ferns, and Hoot on a branch.',
    meadow: 'Spotter said that this is meadow grass, and it is: wet flowers, long grass and two deer.',
    reeds: 'Spotter said that these are reeds, and they are. Nib the water vole lives here.',
    water: 'Spotter said that this is water, and it is: the Upper Riffle, with trout rising.',
    pipe: 'Spotter is quite sure that this is pollution. The stain is certainly orange. Remember what the water said here.',
    pipeNo: 'Spotter is quite sure that this is pollution. The stain is certainly orange. We did not test the water here.',
    pool: 'Spotter was very sure that this is meadow grass. It is lying on the water of Kingfisher Pool.' },
  name: 'Which name is right for this patch? Click a label.',                                                                  // (builder)
  labels: ['Meadow grass', 'Carpet weed on water', 'Reeds'],
  wrongLabel: 'The coot is walking on it and the ranger’s pole went through into water.',
  rightLabel: 'Your name for the patch is on the land now.',                                                                  // (builder)
  backUp: 'Back up',
  ringPlate: 'The ring',                                                                                                       // (builder)
  ring: 'Where is the trouble? Drag the ring on to the land, and pull its handle to make it larger or smaller. The four threads light when the ring holds evidence of trouble of each kind.',
  large: 'The ring is very large. Can a smaller ring still explain all four?',
  dates: 'The drone has flown this way before. Look at four weeks ago, two weeks ago and today.',
  dateNames: [['16/05', 'Four weeks ago'], ['30/05', 'Two weeks ago'], ['13/06', 'Today']],                                 // (builder) the dates
  arrowAsk: 'Which way is the carpet growing? Click an arrow.',
  grown: 'The carpet has grown downstream, the way the river flows, towards the Reedbeds.',
  arrowName: { upstream: 'Upstream', downstream: 'Downstream', east: 'East', west: 'West' },                                   // (builder)
  dirWord: { upstream: 'upstream', downstream: 'downstream', east: 'east', west: 'west' },
  ranger: 'Then we know where. Tonight we work out why, at the Station.',
  rangerWho: 'The ranger', toMap: 'Go to the reserve map',
  twice: 'The same again, at twice the speed.',                                                                                // (builder)
  kinds: { cameras: 'what the cameras saw', ripple: 'where Ripple went', water: 'the water', air: 'the picture from the air' },
  notTested: 'Not tested',
  legend: ['Oxygen in the water', 'Plenty for fish', 'Enough for fish', 'Too little for fish'],                               // the band names of level 3
  most: 'most of the reserve',
  // (backlog plan 7) the plan's working names for the ring's buttons; the writer gives the final words (NEW-WORDS.md, G1 to G7)
  smaller: 'Smaller', larger: 'Larger', undo: 'Undo', again: 'Start again', confirm: 'This is the place', makeSmaller: 'Make it smaller', tryAgain: 'Try again', goOn: 'Go on',
  // (backlog plan 7) the writer's words, WORDS-BACKLOG.md G1 to G8 and F5
  g1: 'Your ring holds all four kinds of evidence, and it is small. Now let us see how the carpet has changed.',
  g2: 'Your ring holds all four kinds of evidence, but a ring round everything shows nothing. Can a smaller ring still hold all four?',
  g3: { 3: (a, b, c, d) => `Your ring holds three of the four kinds of evidence: ${a}, ${b} and ${c}. It does not hold ${d}.`, 2: (a, b, c, d) => `Your ring holds two of the four kinds of evidence: ${a} and ${b}. It does not hold ${c} or ${d}.`,
    1: (a, b, c, d) => `Your ring holds only one of the four kinds of evidence: ${a}. It does not hold ${b}, ${c} or ${d}.`, 0: () => 'Your ring holds none of the four kinds of evidence. Try the ring somewhere else.' },
  g3kinds: { cameras: 'what the cameras saw', ripple: 'where Ripple went', water: 'what the water said', air: 'the picture from the air' },
  g4: 'Look at the teal ring on the land. That kind of evidence is there, and your ring does not hold it yet.',
  told: ['This is the whole reserve from the air. Each layer shows one kind of evidence.', 'Make the ring smaller once. Use the round handle on its edge, or press “Smaller”.', 'Your aim is the smallest ring that still holds all four kinds of evidence.'],
  kindsLine: ['None of the four kinds of evidence are inside the ring.', 'One of the four kinds of evidence is inside the ring.', 'Two of the four kinds of evidence are inside the ring.', 'Three of the four kinds of evidence are inside the ring.', 'All four kinds of evidence are inside the ring.'],
  liftWords: 'Click where the ring should go.',
  found: 'A green carpet covers Kingfisher Pool, and it is growing downstream. We do not yet know whether the carpet is the cause of the trouble, or only a sign of it.',
  nextW: 'Next',                                                                                                 // (builder)
};
const KINDS = ['cameras', 'ripple', 'water', 'air'];
const NUM = ['none', 'one', 'two', 'three', 'four'];
const listOf = (l) => l.length > 1 ? `${l.slice(0, -1).join(', ')} and ${l[l.length - 1]}` : l[0] || '';

// ---- the record, the messages to the page that holds this one, and the counts --------------------------------------------------------------------
const readRecord = () => { try { const r = JSON.parse(localStorage.getItem(KEY)); return r && typeof r === 'object' && !Array.isArray(r) ? r : {}; } catch (e) { return {}; } };
const writePart = (part, value) => { try { localStorage.setItem(KEY, JSON.stringify({ ...readRecord(), [part]: value })); } catch (e) { /* the level still plays without the record */ } };
// ?ready: the ready-made record of the levels before this one (their sample paths), so that the level can be played alone
if (QS.has('ready') && !readRecord().water) { try { const r = readRecord(); localStorage.setItem(KEY, JSON.stringify({ colour: 'turquoise', quiet: ['kingfisher', 'fish', 'dragonfly', 'otter', 'heron'],
  cameras: { visited: ['upperRiffle', 'footbridge', 'otterHolt', 'anglersJetty', 'reedbeds'] }, ripple: { fork: 'guess', footbridge: 'signs', answer: 'food', journeys: 1 },
  water: { sampled: ['S1', 'S2', 'S4', 'S5', 'S3'], untested: ['S6'], buoy3: { askedAgain: 2, secondSample: false, lifted: true }, trust: 'samples', rounds: 1 }, ...r })); } catch (e) { /* none */ } }
const REC = readRecord();
const framed = (() => { try { return window.parent !== window; } catch (e) { return true; } })();
const tell = (what) => { try { if (framed) window.parent.postMessage({ wildlife: what, part: PART }, '*'); } catch (e) { /* alone */ } };
const counts = { moveOn: 0, decisions: 0, longestWait: 0, firstAction: null };
const waited = (sec) => { counts.longestWait = Math.max(counts.longestWait, Math.round(sec * 10) / 10); };
const firstAct = () => { if (counts.firstAction == null) counts.firstAction = Math.round(performance.now() / 100) / 10; };
const colour = ['coral', 'turquoise', 'sky', 'rose'].includes(REC.colour) ? REC.colour : 'turquoise', C = MINE[colour];
document.documentElement.style.setProperty('--c', C);
// which points were sampled in level 3: its record, or its sample path when there is none
const SAMPLED = new Set(REC.water && Array.isArray(REC.water.sampled) ? REC.water.sampled : ['S1', 'S2', 'S4', 'S5', 'S3']);
// what the water really holds at each point (level 3's brief): plenty, enough, on the line between enough and too little, and too little
const OXY = { S1: 'plenty', S2: 'plenty', S3: 'plenty', S4: 'little', S5: 'line', S6: 'plenty' };

let step = 'loading', ready = false, mode = 'platform';     // mode: platform, rise, high, glide, low
const layers = { cameras: false, ripple: false, water: false, air: false }, everOn = new Set();
const visited = new Set(); let myLabel = null; const labelTries = [];
let ring = null; const tried = []; let threads = { cameras: false, ripple: false, water: false, air: false }, askedLarge = false;
let arrow = null; const datesSeen = new Set(); let lowSeen = new Set();

// =====================================================================================================================================================
// The reserve, its light, and the camera
// =====================================================================================================================================================
const sR = newScene(140);
const R = buildReserve(sR, { weed: 'today', cleared: 'all', life: 'quiet', people: { ranger: 'platformRanger' } });
const LOOK = reserveLook('after-rain');
// (plan round 1, item 4) the high view keeps the after-rain look without its shafts of light, which read as stripes across the sea from up there
const LOOK_HIGH = { ...LOOK, shafts: false };
const light = (centre, half, haze) => applyLook(sR, LOOK, { centre, half, haze });
const lightHighView = () => applyLook(sR, LOOK_HIGH, { centre: [2, 10], half: 140, haze: 0.4 });
const V = { eye: new THREE.Vector3(), at: new THREE.Vector3(), fov: 56, minA: 1.7 };
sR.camera = (c) => { const f = V.fov * Math.PI / 180; c.fov = c.aspect >= V.minA ? V.fov : 2 * Math.atan(Math.tan(f / 2) * V.minA / c.aspect) * 180 / Math.PI;
  c.position.copy(V.eye); c.lookAt(V.at); c.near = 0.15; c.far = 900; };
const setView = (v) => { V.eye.set(...v.eye); V.at.set(...v.at); V.fov = v.fov; V.minA = v.minA || 1.7; };
const P = R.oak.platform;
// the platform: the camera at the child's height at the west end of the platform, looking east over the pool through the oak's leaves
const PLATFORM = { eye: [P.x - 1.4, P.y + 1.3, P.z + 2.2], at: [-6, P.y - 7.4, 19], fov: 52, minA: 1.7 };   // a child's height at the back of the platform, under the leaves (they start 1.55 above the floor)
// the high view: high above the western edge of the reserve, looking east and steeply down (about 55 degrees), the whole river across the picture
const HIGH = { eye: [-66, 96, 7], at: [8, 0, 7], fov: 36, minA: 2.4 };   // the reserve's own high view (samples/l4-high.jpg), a little closer because the band takes the bottom of the screen
// the low looks: 2 units above the ground, each composed with the sun behind or beside the camera
const gy = (x, z, up = 0) => Math.max(0, R.groundAt(x, z)) + up;
// where the animal of each look stands: in the middle of the picture, about 5 units from the camera, with a small clearing of plants between them
const LOOK_AT = { wood: [42.2, -31.8], meadow: [-49.5, -31.4], reeds: [-4.4, 36.4] };
const LOWS = {
  wood: { eye: [36.8, gy(36.8, -29.6, 2.0), -29.6], at: [43.5, gy(43.5, -32.2, 1.4), -32.2], fov: 46, place: 'wetWood' },
  meadow: { eye: [-55.8, gy(-55.8, -27.6, 2.0), -27.6], at: [-47.5, gy(-47.5, -32.6, 0.9), -32.6], fov: 46, place: 'meadow' },
  reeds: { eye: [-9.6, gy(-9.6, 36.2, 2.0), 36.2], at: [-1.5, gy(-1.5, 36.6, 0.6), 36.6], fov: 46, place: 'reedbeds' },
  water: { eye: [1.0, 2.0, -34.6], at: [4.2, 0.2, -42.6], fov: 46, place: 'upperRiffle' },
  pipe: { eye: [6.0, 2.0, -17.6], at: [12.4, 0.7, -21.4], fov: 46, place: 'oldPipe' },
  // (plan round 1, item 1) the low look at the pool looks into the middle of the carpet, not at the open west end of the pool (plan's starting values)
  // tuned by the plan's rule: eye and aim moved together by (+7.3, -3.25), the whole way to the middle of today's carpet, until no open water showed at the bottom
  pool: { eye: [-6.2, 2.2, 11.25], at: [8.8, 0.1, 18.25], fov: 38, place: 'kingfisherPool' },
};
if (QS.get('poolcam')) { const n = QS.get('poolcam').split(',').map(Number); if (n.length >= 6) Object.assign(LOWS.pool, { eye: n.slice(0, 3), at: n.slice(3, 6), fov: n[6] || LOWS.pool.fov }); }   // a checking address for tuning
// (plan round 1, item 1) the carpet as it is today, for the low look: which places it covers, and how deep inside it a point lies
const WEED5 = new Set(weedCells(5).map(([x, z]) => `${Math.round(x / TILE * 2)},${Math.round(z / TILE * 2)}`));
const weedAtP = (x, z) => WEED5.has(`${Math.round((Math.floor(x / TILE) * TILE + TILE / 2) / TILE * 2)},${Math.round((Math.floor(z / TILE) * TILE + TILE / 2) / TILE * 2)}`);
const deepIn = (x, z, r) => { if (!weedAtP(x, z)) return false; for (let a = 0; a < 16; a++) for (const rr of [r / 2, r]) if (!weedAtP(x + Math.cos(a / 16 * Math.PI * 2) * rr, z + Math.sin(a / 16 * Math.PI * 2) * rr)) return false; return true; };
// no lily pads inside the carpet: lilies come only when the pool recovers in The Rescue Plan
for (const [x, z] of weedCells(5)) R.clearFlora(x, z, 1.1, ['lily']);

// ---- the ranger with the drone on her open hands, at the left of the platform ---------------------------------------------------------------------
const ranger = R.people.ranger, drone = R.machines.drone;
// The oak's lowest leaves hang 1.55 above the front of the platform, lower than the ranger's head, so she sits on the boards at the front edge,
// her legs out towards the pool, with the drone on her open hands (a question for the director in QUESTIONS.md)
const RANGER_PLATFORM = [P.x + 1.5, P.y, P.z - 0.2, -0.75], SEAT_DROP = 0.46;
let seated = false;
function rangerOnPlatform() { ranger.position.set(RANGER_PLATFORM[0], RANGER_PLATFORM[1], RANGER_PLATFORM[2]); ranger.rotation.y = RANGER_PLATFORM[3]; ranger.visible = true;
  for (const a of ranger.arms) { a.rotation.set(-0.7, 0, 0); } if (!seated) { seated = true; ranger.sit(true, 0); } }
function rangerStands() { if (seated) { seated = false; ranger.sit(false); } }
rangerOnPlatform();
// the yellow plate on her hands, under the drone
const dronePlate = new THREE.Mesh(new THREE.BoxGeometry(0.86, 0.12, 0.86), new THREE.MeshBasicMaterial({ color: new THREE.Color('#ffdf3d').multiplyScalar(1.25), toneMapped: false }));
sR.scene.add(dronePlate);
const handsAt = () => { ranger.updateMatrixWorld(true); return ranger.localToWorld(seated ? new THREE.Vector3(0, 0.66, 0.86) : new THREE.Vector3(0, 1.36, 0.98)); };   // seated: the drone rests low on her open hands, below her face
function droneOnHands() { const h = handsAt(); dronePlate.position.copy(h); dronePlate.visible = true; drone.position.set(h.x, h.y + 0.08, h.z); drone.rotation.y = ranger.rotation.y; drone.visible = true; drone.fly(false); }
droneOnHands();
const droneHit = stage.hitBox(sR, sR.scene, 0, 0, 0, 1.6, 1.2, 1.6, () => step === 'platform' && ready, () => launch());
function placeDroneHit() { const h = handsAt(); droneHit.mesh.position.set(h.x, h.y + 0.5, h.z); }
placeDroneHit();

// ---- steam rising from the wet wood, and drops falling from wet leaves -------------------------------------------------------------------------------
const softTex = (() => { const cv = document.createElement('canvas'); cv.width = cv.height = 64; const x = cv.getContext('2d'), g = x.createRadialGradient(32, 32, 2, 32, 32, 30); g.addColorStop(0, 'rgba(255,255,255,0.9)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 64, 64); return new THREE.CanvasTexture(cv); })();
const steam = []; for (let i = 0; i < 14; i++) { const m = new THREE.Sprite(new THREE.SpriteMaterial({ map: softTex, transparent: true, depthWrite: false, opacity: 0, color: '#fff4ec' }));
  m.userData = { x: 40 + (i * 37 % 34), z: -50 + (i * 23 % 34), ph: i / 14 }; m.scale.setScalar(7); sR.scene.add(m); steam.push(m); }
const drops = new THREE.InstancedMesh(new THREE.BoxGeometry(0.035, 0.16, 0.035), new THREE.MeshBasicMaterial({ color: '#dceeff', transparent: true, opacity: 0.8 }), 40); drops.frustumCulled = false; sR.scene.add(drops);
let dropsAt = null; const dropState = Array.from({ length: 40 }, (_, i) => ({ x: Math.sin(i * 12.9) * 2.6, z: Math.cos(i * 7.3) * 2.6, y: (i * 0.37) % 4, top: 3.2 + (i % 5) * 0.5 }));
const dm = new THREE.Object3D();
function tickDrops(dt) { if (!dropsAt) { drops.visible = false; return; } drops.visible = true; dropState.forEach((d, i) => { d.y -= dt * 6; if (d.y < 0) { d.y = d.top; } dm.position.set(dropsAt[0] + d.x, dropsAt[1] + d.y, dropsAt[2] + d.z); dm.updateMatrix(); drops.setMatrixAt(i, dm.matrix); }); drops.instanceMatrix.needsUpdate = true; }

// =====================================================================================================================================================
// Geometry helpers for the layers: flat strips along a line, dots along a line, flat shapes, all lying on the land
// =====================================================================================================================================================
function resample(pts, stepL, closed = false) { const out = [], n = pts.length, m = closed ? n : n - 1; let carry = 0;
  for (let i = 0; i < m; i++) { const a = pts[i], b = pts[(i + 1) % n], L = Math.hypot(b[0] - a[0], b[1] - a[1]); let d = carry; while (d < L) { out.push([a[0] + (b[0] - a[0]) * d / L, a[1] + (b[1] - a[1]) * d / L]); d += stepL; } carry = d - L; } return out; }
function stripGeo(pts, width, closed = false) { const n = pts.length, pos = [], idx = [];
  for (let i = 0; i < n; i++) { const p = pts[i], a = pts[closed ? (i - 1 + n) % n : Math.max(0, i - 1)], b = pts[closed ? (i + 1) % n : Math.min(n - 1, i + 1)];
    let dx = b[0] - a[0], dz = b[1] - a[1]; const L = Math.hypot(dx, dz) || 1; dx /= L; dz /= L; pos.push(p[0] - dz * width / 2, 0, p[1] + dx * width / 2, p[0] + dz * width / 2, 0, p[1] - dx * width / 2); }
  const m = closed ? n : n - 1; for (let i = 0; i < m; i++) { const j = (i + 1) % n; idx.push(2 * i, 2 * j, 2 * i + 1, 2 * i + 1, 2 * j, 2 * j + 1); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); return g; }
const smooth = (pts, n = 8) => { const c = new THREE.CatmullRomCurve3(pts.map(([x, z]) => new THREE.Vector3(x, 0, z)), false, 'centripetal'); return c.getSpacedPoints(Math.max(8, pts.length * n)).map((p) => [p.x, p.z]); };
const overMat = (colour, opacity, k = 1) => new THREE.MeshBasicMaterial({ color: new THREE.Color(colour).multiplyScalar(k), transparent: true, opacity, depthTest: false, depthWrite: false, toneMapped: false, fog: false, side: THREE.DoubleSide });
const glowMat = (colour, opacity, k = 1.3) => new THREE.MeshBasicMaterial({ color: new THREE.Color(colour).multiplyScalar(k), transparent: true, opacity, depthWrite: false, toneMapped: false, fog: false, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -2 });
function shapeGeo(pts) { const sh = new THREE.Shape(pts.map(([x, z]) => new THREE.Vector2(x, -z))); const g = new THREE.ShapeGeometry(sh); g.rotateX(-Math.PI / 2); return g; }
function dotsMesh(pts, r, mat) { const geo = new THREE.CircleGeometry(r, 12); geo.rotateX(-Math.PI / 2); const m = new THREE.InstancedMesh(geo, mat, Math.max(1, pts.length)), o = new THREE.Object3D();
  pts.forEach(([x, z], i) => { o.position.set(x, 0, z); o.updateMatrix(); m.setMatrixAt(i, o.matrix); }); m.count = pts.length; m.frustumCulled = false; return m; }
const roundRect = (x0, z0, x1, z1, rr = 5) => { const out = []; const cs = [[x1 - rr, z0 + rr, -Math.PI / 2], [x1 - rr, z1 - rr, 0], [x0 + rr, z1 - rr, Math.PI / 2], [x0 + rr, z0 + rr, Math.PI]];
  for (const [cx, cz, a0] of cs) for (let k = 0; k <= 6; k++) { const a = a0 + k / 6 * Math.PI / 2; out.push([cx + Math.cos(a) * rr, cz + Math.sin(a) * rr]); } return out; };
const blob = (cx, cz, rx, rz, n = 28) => Array.from({ length: n }, (_, i) => { const a = i / n * Math.PI * 2, w = 1 + Math.sin(a * 3 + 1) * 0.08; return [cx + Math.cos(a) * rx * w, cz + Math.sin(a) * rz * w]; });

// =====================================================================================================================================================
// The four layers. 3D parts lie on the land; prints, labels and words are HTML marks placed from the world every picture
// =====================================================================================================================================================
const marks = document.createElement('div'); marks.id = 'marks'; $('view').append(marks);
const MARKS = [];   // { el, pos: Vector3, layer, hide() }
function mark(el, pos, layer) { marks.append(el); const m = { el, pos: new THREE.Vector3(...pos), layer }; MARKS.push(m); return m; }
const L3 = { cameras: new THREE.Group(), ripple: new THREE.Group(), water: new THREE.Group(), air: new THREE.Group() };
const overlays = new THREE.Group(); sR.scene.add(overlays);   // the four layers belong to the picture from the air: the low looks and the platform show the reserve alone
for (const g of Object.values(L3)) { g.visible = false; overlays.add(g); }
const fades = { cameras: 0, ripple: 0, water: 0, air: 0 };

// 1. What the cameras saw: at each camera a post with a pinned print showing what is there (prints to the north of each place, so to the left)
const PIC = {
  fish: '<rect width="56" height="44" fill="#9cc7dc"/><path d="M0 34 H56 V44 H0z" fill="#c9b893"/>' + [[12, 14], [30, 10], [44, 20], [20, 26], [38, 30]].map(([x, y]) => `<g transform="translate(${x} ${y})"><ellipse rx="7" ry="3.2" fill="#7b5a3a"/><path d="M6 0 l5 -3.5 v7z" fill="#7b5a3a"/><circle cx="-4" cy="-0.8" r="0.9" fill="#fff"/><circle cx="0" cy="0.6" r="0.7" fill="#3d2a1a"/><circle cx="2.4" cy="-1" r="0.7" fill="#3d2a1a"/></g>`).join(''),
  kingfisher: '<rect width="56" height="44" fill="#cfe3c8"/><path d="M4 33 L52 29" stroke="#6b5440" stroke-width="3"/><ellipse cx="27" cy="24" rx="9" ry="6.5" fill="#2e86d6"/><path d="M19 26 q8 7 16 0 z" fill="#e8823a"/><circle cx="35" cy="17" r="5" fill="#2e86d6"/><path d="M39 16 l10 1.5 -10 1.5z" fill="#2a2a2a"/><circle cx="36" cy="16" r="1.2" fill="#111"/><path d="M18 22 l-9 3 9 1z" fill="#1d5fa0"/>',
  mink: '<rect width="56" height="44" fill="#c3d6b4"/><path d="M0 36 H56 V44 H0z" fill="#7d9a68"/><path d="M8 30 q14 -9 30 -3 q6 -6 12 -2 l-2 4 q-4 0 -6 2 q-16 6 -34 3z" fill="#2c221c"/><circle cx="45" cy="25" r="1" fill="#e9e2d8"/><path d="M8 30 l-6 -3" stroke="#2c221c" stroke-width="3" stroke-linecap="round"/>',
  otter: '<rect width="56" height="44" fill="#a9c9d6"/><path d="M0 32 H56 V44 H0z" fill="#6d8fa0"/><path d="M6 31 q16 -12 34 -6 q6 -5 11 -1 q1 5 -4 7 q-18 5 -41 0z" fill="#7a5233"/><circle cx="47" cy="25" r="1.1" fill="#111"/><path d="M46 28 h4" stroke="#e8dccb" stroke-width="1.6"/><path d="M6 31 q-3 -1 -5 2" stroke="#7a5233" stroke-width="4" stroke-linecap="round" fill="none"/>',
  vole: '<rect width="56" height="44" fill="#c9d8a8"/><path d="M0 34 H56 V44 H0z" fill="#8a9a5c"/><ellipse cx="27" cy="27" rx="13" ry="9" fill="#7a5438"/><circle cx="38" cy="24" r="7" fill="#7a5438"/><circle cx="36" cy="18.5" r="2.2" fill="#6a4630"/><circle cx="41" cy="23" r="1.2" fill="#111"/><circle cx="45" cy="26" r="1" fill="#2a1a12"/><path d="M14 30 q-6 2 -9 0" stroke="#6a4630" stroke-width="2" fill="none"/>',
  noFish: '<rect width="56" height="44" fill="#d9dde3"/><g transform="translate(28 22)" fill="none" stroke="#7a8496" stroke-width="2" stroke-dasharray="3 3"><ellipse rx="14" ry="6.5"/><path d="M13 0 l9 -7 v14z"/></g>',
  noBird: '<rect width="56" height="44" fill="#d9dde3"/><g fill="none" stroke="#7a8496" stroke-width="2" stroke-dasharray="3 3"><ellipse cx="26" cy="25" rx="10" ry="7"/><circle cx="35" cy="17" r="5"/><path d="M40 16 l9 1.5 -9 1.5z"/><path d="M4 34 L52 30"/></g>',
};
const svgPic = (k) => `<svg viewBox="0 0 56 44" aria-hidden="true">${PIC[k]}</svg>`;
const PRINTS = [{ cam: 'C1', pics: ['fish', 'kingfisher'], label: 'Many fish and the kingfisher at the Upper Riffle' }, { cam: 'C2', pics: ['mink'], label: 'The mink at the Footbridge' },
  { cam: 'C3', pics: ['otter'], label: 'The otter at her holt' }, { cam: 'C4', pics: ['noFish'], label: 'No animals in Kingfisher Pool' }, { cam: 'C5', pics: ['noBird'], label: 'No animals at Kingfisher Bank' },
  { cam: 'C6', pics: ['vole'], label: 'The vole at the Reedbeds' }];
const POST_H = 4.2;
for (const p of PRINTS) { const c = CAMERAS[p.cam], gy = Math.max(0, R.groundAt(c.x, c.z)); const b = new Boxes(); b.box(c.x, gy - 0.2, c.z, 0.3, POST_H + 0.2, 0.3, '#5e4a38', { top: '#6e5844' });
  const post = b.mesh(vcMat('plain')); L3.cameras.add(post); const pin = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.7, 0.7), glowMat(C, 1, 1.4)); pin.position.set(c.x, gy + POST_H + 0.25, c.z); L3.cameras.add(pin);
  const el = document.createElement('figure'); el.className = `print${p.pics.length > 1 ? ' pair' : ''}`; el.setAttribute('role', 'img'); el.setAttribute('aria-label', p.label); el.style.margin = '0';
  el.innerHTML = `<div class="pics">${p.pics.map(svgPic).join('')}</div>`; el.dataset.cam = p.cam; el.addEventListener('pointerenter', () => voice('chink'));
  mark(el, [c.x, gy + POST_H + 0.4, c.z], 'cameras'); }

// 2. Where Ripple went: the Tracker's guess in violet dots into the pool, and Ripple's true way solid in the child's colour up to the riffle (level 2)
const GUESS_WAY = [[-12, -8.6], [-8, -3], [-7.2, 1.5], [-3, 8], [2, 14], [5, 18]];
const TRUE_WAY = [[-12.6, -8.4], [-9.6, -4.2], [-7.4, -0.8], [-3.0, -1.2], [1.6, -4.0], [4.0, -10.0], [3.4, -16.0], [1.4, -21.5], [1.2, -27.3], [1.8, -31.0], [3.4, -35.6], [3.6, -40]];
{ const truth = new THREE.Mesh(stripGeo(smooth(TRUE_WAY), 1.5), glowMat(C, 0.95, 1.35)); truth.position.y = 0.18; truth.renderOrder = 3; L3.ripple.add(truth);
  const halo = new THREE.Mesh(stripGeo(smooth(TRUE_WAY), 3.2), glowMat('#ffffff', 0.35, 1.0)); halo.position.y = 0.16; halo.renderOrder = 2; L3.ripple.add(halo);
  const dots = dotsMesh(resample(smooth(GUESS_WAY), 1.7), 0.62, glowMat(GUESS, 0.95, 1.3)); dots.position.y = 0.2; dots.renderOrder = 3; L3.ripple.add(dots);
  const end = new THREE.Mesh(new THREE.CylinderGeometry(1.2, 1.2, 0.3, 20), glowMat(C, 1, 1.5)); end.position.set(3.6, 0.2, -40); L3.ripple.add(end); }

// 3. What the water said: at each sampled point a column of light whose height is its oxygen, against the three bands; "Not tested" where none was taken
const BAND = { little: 4, enough: 8, top: 11 }, HGT = { plenty: 10, enough: 6.2, line: 4.0, little: 1.6 };
const columns = [];
for (const [id, s] of Object.entries(SAMPLES)) { const x = s.x, z = s.z;
  if (!SAMPLED.has(id)) { const b = new Boxes(); b.box(x, -0.3, z, 0.22, 5.6, 0.22, '#8a90a0'); const post = b.mesh(vcMat('plain')); L3.water.add(post);
    const el = document.createElement('div'); el.className = 'nottested'; el.textContent = WORDS.notTested; el.dataset.sample = id; mark(el, [x, 5.4, z], 'water'); continue; }
  const g = new THREE.Group(); g.position.set(x, 0, z); L3.water.add(g);
  const sleeve = new THREE.Mesh(new THREE.BoxGeometry(3.3, BAND.top, 3.3), new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.16, depthWrite: false })); sleeve.position.y = BAND.top / 2; g.add(sleeve);
  const tick = new Boxes(); for (const y of [BAND.little, BAND.enough]) tick.box(0, y - 0.15, 0, 3.9, 0.3, 3.9, '#1f2a44'); tick.box(0, BAND.top - 0.1, 0, 3.4, 0.2, 3.4, '#ffffff'); tick.box(0, -0.2, 0, 3.9, 0.4, 3.9, '#1f2a44');
  g.add(tick.mesh(vcMat('plain')));
  const core = new THREE.Mesh(new THREE.BoxGeometry(2.6, 1, 2.6), glowMat(C, 0.95, 1.45)); core.position.y = 0.5; core.renderOrder = 4; g.add(core);
  columns.push({ id, g, core, h: HGT[OXY[id]] }); }
const legend = document.createElement('div'); legend.className = 'legend';
legend.innerHTML = `<b>${esc(WORDS.legend[0])}</b>${[3, 2, 1].map((h, i) => `<div class="row"><span class="bar h${h}"></span>${esc(WORDS.legend[i + 1])}</div>`).join('')}`; marks.append(legend);
const legendMark = { el: legend, pos: null, layer: 'water', fixed: true }; MARKS.push(legendMark);

// 4. Spotter's picture from the air: soft violet-edged patches on the land, each with Spotter's label and lamps (labels to the east, so above)
const riverPatch = (() => { const left = [], right = []; for (let v = 1.0; v <= 6.7; v += 0.25) { const r = river(v), x = (r.u - 16) * 6, hw = r.w * 3 + 1.2, z = (v - 12) * 6; left.push([x - hw, z]); right.push([x + hw, z]); } return [...left, ...right.reverse()]; })();
const PATCHES = {
  wood: { poly: roundRect(37, -53, 77, -14, 6), lamps: 5, tag: [39, 1, -26] },
  meadow: { poly: roundRect(-71, -47, -37, -13, 6), lamps: 5, tag: [-32, 2, -26] },
  reeds: { poly: roundRect(-12, 31, 18, 47, 5), lamps: 5, tag: [-12, 1, 42] },
  water: { poly: riverPatch, lamps: 5, tag: [-8, 1, -56] },
  pipe: { poly: blob(12.6, -21.2, 3.4, 3.0), lamps: 3, tag: [3, 1, -24] },
  pool: { poly: weedOutline(5), lamps: 5, tag: [24, 1, -11] },
};
const hotEdgeMat = overMat('#ffdf3d', 1, 1.3), dotMat = overMat(GUESS, 0.95, 1.25);
for (const [k, p] of Object.entries(PATCHES)) { const g = new THREE.Group(); L3.air.add(g); p.g = g;
  p.fill = new THREE.Mesh(shapeGeo(p.poly), overMat(GUESS, 0.16)); p.fill.position.y = 0.6; p.fill.renderOrder = 6; g.add(p.fill);
  p.dots = dotsMesh(resample(p.poly, 1.6, true), 0.45, dotMat); p.dots.position.y = 0.62; p.dots.renderOrder = 7; g.add(p.dots);
  p.edge = new THREE.Mesh(stripGeo(resample(p.poly, 0.8, true), 0.75, true), hotEdgeMat); p.edge.position.y = 0.64; p.edge.renderOrder = 8; p.edge.visible = false; g.add(p.edge);
  p.mine = new THREE.Mesh(stripGeo(resample(p.poly, 0.8, true), 0.7, true), overMat(C, 1, 1.3)); p.mine.position.y = 0.63; p.mine.renderOrder = 8; p.mine.visible = false; g.add(p.mine);
  const el = document.createElement('div'); el.className = 'ptag'; el.dataset.patch = k; el.setAttribute('role', 'button'); el.tabIndex = 0;
  el.innerHTML = `${esc(WORDS.spot[k])}${sureHTML(p.lamps)}`; el.setAttribute('aria-label', `Spotter: ${WORDS.spot[k]}`);
  el.addEventListener('click', () => { if (canPatch()) flyDown(k); }); el.addEventListener('pointerenter', () => voice('chink'));
  p.el = el; p.mark = mark(el, p.tag, 'air');
  p.pick = { mesh: p.fill, can: () => canPatch(), on: () => flyDown(k) }; sR.picks.push(p.pick); }
const canPatch = () => ready && mode === 'high' && layers.air && !drag && !carry && ['patches', 'ring', 'dates', 'arrow', 'result'].includes(step);
// (plan round 1, item 4) the carpet seen from above: one flat, even, bright green surface with no dark speckle, close to the green of the real water meadow.
// It fades in over the reserve's own carpet of rosettes as the camera climbs above 30 and is whole above 40, so the low looks keep the rosettes.
const carpetTop = new THREE.Mesh(shapeGeo(weedOutline(5)), new THREE.MeshLambertMaterial({ color: '#8fc23a', emissive: '#3a5a10', emissiveIntensity: 0.5, transparent: true, opacity: 0, depthWrite: false }));
carpetTop.position.y = 0.09; carpetTop.renderOrder = 1; carpetTop.visible = false; sR.scene.add(carpetTop);
// (plan round 1, item 1) close to, the carpet is unbroken: under the reserve's rosettes, the gaps are filled with the green of its own low mats, so no open water shows through
const carpetUnder = new THREE.Mesh(carpetTop.geometry, new THREE.MeshLambertMaterial({ color: '#6fa84a' })); carpetUnder.position.y = 0.004; carpetUnder.visible = false; sR.scene.add(carpetUnder);
function poolPatchTo(weeks) { const p = PATCHES.pool, poly = weedOutline(weeks); p.poly = poly; carpetTop.geometry.dispose(); carpetTop.geometry = shapeGeo(poly); carpetUnder.geometry = carpetTop.geometry; for (const [m, geo] of [[p.fill, shapeGeo(poly)], [p.edge, stripGeo(resample(poly, 0.8, true), 0.75, true)], [p.mine, stripGeo(resample(poly, 0.8, true), 0.7, true)]]) { m.geometry.dispose(); m.geometry = geo; }
  p.g.remove(p.dots); p.dots = dotsMesh(resample(poly, 1.6, true), 0.45, dotMat); p.dots.position.y = 0.62; p.dots.renderOrder = 7; p.dots.visible = !myLabel; p.g.add(p.dots); }
function showMyLabel() { const p = PATCHES.pool; p.el.classList.add('mine'); marks.classList.add('calm'); p.el.innerHTML = `<span class="mine-dot"></span><span>${esc(WORDS.labels[1])}</span><span class="was">${esc(WORDS.spot.pool)}</span>`;
  p.el.setAttribute('aria-label', `Your label: ${WORDS.labels[1]}. Spotter's label, struck through: ${WORDS.spot.pool}`); p.fill.material = overMat(C, 0.12); p.dots.visible = false; p.mine.visible = true; }

// ---- switching a layer on and off ---------------------------------------------------------------------------------------------------------------
const FIRST_SAY = { cameras: () => WORDS.onCameras, ripple: () => WORDS.onRipple, water: () => !SAMPLED.has('S4') ? WORDS.onWaterNoS4 : SAMPLED.has('S5') ? WORDS.onWater : WORDS.onWaterNoS5, air: () => WORDS.patches };
const LAYER_VOICE = { cameras: 'chink', ripple: 'otter', water: 'plop', air: 'drone' };
// (plan round 1, item 4) the name labels of a layer show for 4 seconds when it is switched on, and then only under the pointer: one layer's at a time
const layerOnAt = {}; let lastLayer = null, ptr = [-999, -999];
window.addEventListener('pointermove', (e) => { ptr = [e.clientX, e.clientY]; }, { passive: true });
function shyLabels() { const now = performance.now(), off = mode !== 'high';
  for (const m of MARKS) { const e = m.el; if (!(e.classList.contains('ptag') || e.classList.contains('nottested'))) continue;
    if (off || e.classList.contains('mine')) { e.classList.remove('shy'); continue; }
    const r = e.getBoundingClientRect(), dx = Math.max(r.left - ptr[0], 0, ptr[0] - r.right), dy = Math.max(r.top - ptr[1], 0, ptr[1] - r.bottom);
    const fresh = m.layer === lastLayer && now - (layerOnAt[m.layer] || -1e9) < 4000, near = Math.hypot(dx, dy) <= 60, hot = e.classList.contains('hot');
    e.classList.toggle('shy', !(fresh || near || hot)); } }
function setLayer(k, on, sec = 1) { layers[k] = on; if (on) { layerOnAt[k] = performance.now(); lastLayer = k; } const b = swBtns[k]; if (b) { b.classList.toggle('on', on); b.setAttribute('aria-pressed', String(on)); }
  if (on) L3[k].visible = true; const from = fades[k], to = on ? 1 : 0; return tw(sec, (q) => { fades[k] = from + (to - from) * ease(q); applyFade(k); if (q >= 1 && !on) L3[k].visible = false; }); }
function applyFade(k) { const f = fades[k];
  if (k === 'water') for (const c of columns) { const h = Math.max(0.05, c.h * f); c.core.scale.y = h; c.core.position.y = h / 2; }
  L3[k].traverse((o) => { if (o.material && o.material.transparent) { if (o.userData.op == null) o.userData.op = o.material.opacity; o.material.opacity = o.userData.op * Math.min(1, f * 1.2); } });
  if (k === 'cameras' || k === 'air') L3[k].scale.y = 1; }
async function pressSwitch(k) { if (!ready || !['layers', 'patches', 'ring', 'dates', 'arrow', 'result'].includes(step) || mode !== 'high' || drag) return;
  firstAct(); const on = !layers[k]; counts.decisions++; beep(on ? 560 + KINDS.indexOf(k) * 60 : 420, 0.07); if (on) voice(LAYER_VOICE[k]); setLayer(k, on);
  for (const b of Object.values(swBtns)) b.classList.remove('wake');
  if (on && !everOn.has(k)) { everOn.add(k); sayLayer(k); } else if (step === 'layers' || step === 'patches') sayPatches();
  if (on && KINDS.filter((q) => layers[q]).length >= 2) discFound(DISCOVERIES, 'picture.layers', { at: swBtns[k] });
  if (layers.air && step === 'layers') step = 'patches';
  writeRecord(); }
function sayLayer(k) { const first = FIRST_SAY[k](); if (k === 'air') { says([WORDS.dotted, first]); return; } says(k !== 'air' && layers.air && !visited.has('pool') && (step === 'layers' || step === 'patches') ? [first, WORDS.patches] : [first]); }
function sayPatches() { if (layers.air && !visited.has('pool')) says([WORDS.patches]); else if (!layers.air) says([WORDS.layers]); }

// ---- the band: Florence's words, the buttons under them, the tools of the step, and the four switches ------------------------------------------------
const right = document.querySelector('.band .right'), acts = document.createElement('div'); acts.id = 'acts'; right.append(acts);
const swBox = document.createElement('div'); swBox.id = 'sw'; swBox.hidden = true; right.append(swBox);
const ICON = { cameras: '<rect x="4" y="7" width="22" height="17" rx="3"/><circle cx="15" cy="15.5" r="5"/><path d="M10 7l2-3h6l2 3"/>',
  ripple: '<ellipse cx="15" cy="19" rx="6" ry="5"/><circle cx="8" cy="10" r="2.6"/><circle cx="13" cy="7" r="2.6"/><circle cx="18" cy="7" r="2.6"/><circle cx="23" cy="10" r="2.6"/>',
  water: '<path d="M11 3h8M12 3v18a3 3 0 0 0 6 0V3"/><path d="M12 14h6"/>',
  air: '<path d="M4 8l7-3 8 3 7-3v18l-7 3-8-3-7 3z"/><path d="M11 5v18M19 8v18"/>' };
const swBtns = {};
for (const k of KINDS) { const b = document.createElement('button'); b.className = 'lay'; b.setAttribute('aria-pressed', 'false'); b.innerHTML = `<svg viewBox="0 0 30 30" aria-hidden="true">${ICON[k]}</svg><span>${esc(WORDS.sw[k])}</span><i class="lamp"></i>`;
  b.onclick = () => pressSwitch(k); swBtns[k] = b; swBox.append(b); }
// (backlog plan 7, item 4) a plain line under the four switches says, in words, how many kinds of evidence are inside the ring; it changes during a drag
const kindsEl = document.createElement('p'); kindsEl.className = 'kinds'; kindsEl.hidden = true; swBox.append(kindsEl);
function kindsShow() { const n = ring && mode === 'high' ? KINDS.filter((k) => threads[k]).length : -1; kindsEl.hidden = n < 0; if (n >= 0 && kindsEl.textContent !== WORDS.kindsLine[n]) kindsEl.textContent = WORDS.kindsLine[n]; }
const setActs = (els) => acts.replaceChildren(...els);
const tray = (els) => $('tray').replaceChildren(...els);
const targets = document.createElement('div'); targets.id = 'targets'; $('view').append(targets);
const speech = document.createElement('div'); speech.className = 'speech'; speech.hidden = true; $('view').append(speech);
const settle = () => wait(0.5);

setPlace({ number: 5, town: 'Wildlife Detective,', level: 'The Whole Picture' });
// the pile of evidence in the top right: a photograph, a paw print, a tube and a map. The map fills in at the end of this level
const evid = (() => { const top = document.querySelector('.top'), ev = document.createElement('div'); ev.className = 'evid'; ev.setAttribute('role', 'img');
  ev.innerHTML = [ICON.cameras, ICON.ripple, ICON.water, ICON.air].map((d) => `<svg viewBox="0 0 30 30" aria-hidden="true">${d}</svg>`).join(''); if (top) top.insertBefore(ev, document.getElementById('label'));
  const svgs = ev.querySelectorAll('svg'); if (REC.cameras) svgs[0].classList.add('on'); if (REC.ripple) svgs[1].classList.add('on'); if (REC.water) svgs[2].classList.add('on');
  const label = () => ev.setAttribute('aria-label', `Your evidence: ${[...svgs].filter((s) => s.classList.contains('on')).length} of four kinds`); label();
  return { map() { svgs[3].classList.add('on', 'new'); label(); } }; })();

// =====================================================================================================================================================
// Positions on the screen, and the land under a point of the screen
// =====================================================================================================================================================
const vw = () => $('view').clientWidth, vh = () => $('view').clientHeight;
const toView = (x, y, z) => { const v = new THREE.Vector3(x, y, z).project(cam); return [(v.x + 1) / 2 * vw(), (1 - v.y) / 2 * vh(), v.z]; };
const ray = new THREE.Raycaster(), ndc = new THREE.Vector2(), PLANE = new THREE.Plane(new THREE.Vector3(0, 1, 0), -0.3);
function landAt(clientX, clientY) { const r = $('view').getBoundingClientRect(); ndc.set((clientX - r.left) / r.width * 2 - 1, -((clientY - r.top) / r.height) * 2 + 1); ray.setFromCamera(ndc, cam);
  const p = new THREE.Vector3(); if (!ray.ray.intersectPlane(PLANE, p)) return null; if (Math.abs(p.x) > 95 || Math.abs(p.z) > 71) return null; return p; }
const inView = (cx, cy) => { const r = $('view').getBoundingClientRect(); return cx >= r.left && cx <= r.right && cy >= r.top + 60 && cy <= r.bottom; };

function placeMarks() { const off = mode !== 'high'; marks.classList.toggle('off', off); if (off) return;
  for (const m of MARKS) { const on = !m.layer || layers[m.layer]; m.el.classList.toggle('in', on); m.el.style.pointerEvents = on ? '' : 'none'; if (m.fixed || !on && !m.el.classList.contains('in')) continue;
    const [x, y, z] = toView(m.pos.x, m.pos.y, m.pos.z); m.el.style.left = `${x}px`; m.el.style.top = `${y}px`; m.el.style.display = z < 1 ? '' : 'none'; } }

// =====================================================================================================================================================
// The ring of light, its threads, its handle, earlier rings and the four arrows: one SVG over the land, on top of every layer
// =====================================================================================================================================================
const SVGNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(SVGNS, 'svg'); svg.id = 'ringsvg'; $('view').append(svg);
const el = (tag, attrs = {}, parent = svg) => { const e = document.createElementNS(SVGNS, tag); for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v); parent.append(e); return e; };
const gOld = el('g'), pFill = el('path', { class: 'fillin' }), pEdge = el('path', { class: 'edge' }), pRim = el('path', { class: 'rim' }), pRope = el('path', { class: 'rope' }), pHit = el('path', { class: 'rimhit' });
const gThreads = el('g'), threadEls = KINDS.map((k) => ({ k, line: el('path', { class: 'thread' }, gThreads) })), knot = el('circle', { class: 'knot', r: 8 }, gThreads);
const TPIC = { cameras: ICON.cameras, ripple: ICON.ripple, water: ICON.water, air: ICON.air };
const tpics = KINDS.map((k) => { const g = el('g', { class: 'tpic' }, gThreads); el('circle', { r: 19 }, g); const inner = el('g', { transform: 'translate(-12 -12) scale(0.8)' }, g); inner.innerHTML = TPIC[k]; for (const q of inner.children) q.classList.add('ic'); return g; });
const myArrow = el('path', { class: 'myarrow' });
const mkKnob = (cls, icon, label) => { const g = el('g', { class: cls, role: 'button', 'aria-label': label }); el('circle', { class: 'face', r: 26 }, g); const ic = el('path', { d: icon }, g); return g; };
const grip = mkKnob('grip', 'M0 -14 V14 M-14 0 H14 M0 -14 l-5 5 M0 -14 l5 5 M0 14 l-5 -5 M0 14 l5 -5 M-14 0 l5 -5 M-14 0 l5 5 M14 0 l-5 -5 M14 0 l-5 5', 'Move the ring');   // (builder) names for screen readers
const handle = mkKnob('handle', 'M-11 0 H11 M-11 0 l5 -5 M-11 0 l5 5 M11 0 l-5 -5 M11 0 l-5 5', 'Make the ring larger or smaller'); handle.querySelector('circle.face').setAttribute('r', 18);   // (plan round 1, item 4) radius 18
const ghost = el('circle', { class: 'ghost', r: 40 }); ghost.style.display = 'none';

// (backlog plan 7) the largest ring is 40, not 75: the middle stays in the picture and at least three quarters of the rim is inside it (fitRing)
const R0 = 8, RMIN = 3, RMAX = 40, LARGE = 34, RSTEP = 3;
const ringPts = (x, z, r, n = 72) => Array.from({ length: n }, (_, i) => { const a = i / n * Math.PI * 2; return toView(x + Math.cos(a) * r, 0.4, z + Math.sin(a) * r); });
const pathOf = (pts) => `M${pts.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join(' L')} Z`;
// a point of the ring at a world angle: 0 is east (the far side, at the top), pi/2 south (right), pi west (near, at the bottom), -pi/2 north (left)
const ringAt = (a, rr = ring.r) => toView(ring.x + Math.cos(a) * rr, 0.4, ring.z + Math.sin(a) * rr);
const clampV = ([x, y], m = 30) => [Math.max(m, Math.min(vw() - m, x)), Math.max(m + 56, Math.min(vh() - m, y))];
const DIRS = { east: 0, downstream: Math.PI / 2, west: Math.PI, upstream: -Math.PI / 2 };
let showArrows = false; const arrowBtns = {};
function drawRing() { const show = mode === 'high' && !!ring; svg.style.display = mode === 'high' ? '' : 'none'; for (const e of [pFill, pEdge, pRim, pRope, pHit, gThreads, grip, handle]) e.style.display = show ? '' : 'none';
  drawOld(); if (!show) { myArrow.style.display = 'none'; for (const b of Object.values(arrowBtns)) b.style.display = 'none'; return; }
  const pts = ringPts(ring.x, ring.z, ring.r), d = pathOf(pts); for (const e of [pFill, pEdge, pRim, pRope, pHit]) e.setAttribute('d', d);
  // (plan round 1, item 4) the threads' pictures show only while the pointer is on the ring
  { const vr = $('view').getBoundingClientRect(), px = ptr[0] - vr.left, py = ptr[1] - vr.top; let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity; for (const [x, y] of pts) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
    svg.classList.toggle('hov', !!drag || !!carry || (px > x0 - 30 && px < x1 + 30 && py > y0 - 30 && py < y1 + 30)); }
  // the threads rise from the far side, between east and south, to a knot above and to the right; each has its picture on a fan under the knot
  const top = ringAt(0), rgt = ringAt(Math.PI / 2);
  // the knot stands out to the right of the ring, over the open water of the Estuary, where nothing else is drawn
  const cy0 = toView(ring.x, 0.4, ring.z)[1], kx = Math.min(vw() - 140, Math.max(top[0], rgt[0]) + 200);
  let ky = Math.max(120, Math.min(vh() - 150, cy0 - 150));
  if (layers.water) { const vr = $('view').getBoundingClientRect(), lr = legend.getBoundingClientRect(); if (lr.width && kx + 110 > lr.left - vr.left) ky = Math.max(ky, lr.bottom - vr.top + 34); }   // below the legend of the water, never on it
  const lit = KINDS.filter((k) => threads[k]).length; knot.setAttribute('cx', kx); knot.setAttribute('cy', ky); knot.classList.toggle('lit', lit === 4);
  threadEls.forEach((t, i) => { const a = 0.3 + i * 0.27, [sx, sy] = ringAt(a), px = kx + (i - 1.5) * 44, py = ky + 54;
    t.line.setAttribute('d', `M${sx.toFixed(1)} ${sy.toFixed(1)} C${sx.toFixed(1)} ${(sy - 40).toFixed(1)} ${px.toFixed(1)} ${(py + 40).toFixed(1)} ${px.toFixed(1)} ${py.toFixed(1)} L${kx.toFixed(1)} ${ky.toFixed(1)}`);
    t.line.classList.toggle('lit', threads[t.k]); tpics[i].setAttribute('transform', `translate(${px.toFixed(1)} ${py.toFixed(1)})`); tpics[i].classList.toggle('lit', threads[t.k]); });
  // (backlog plan 7) the move handle sits at the ring's middle; the size handle is on the rim, under the pointer while it is dragged, and at rest at the
  // point of the rim nearest the picture's middle, so that it is never off the ring, off the picture or under the legend
  const [gx, gy] = toView(ring.x, 0.4, ring.z), [hx, hy] = ringAt(drag && drag.kind === 'size' && drag.ang != null ? drag.ang : restAngle()); grip.setAttribute('transform', `translate(${gx.toFixed(1)} ${gy.toFixed(1)})`); handle.setAttribute('transform', `translate(${hx.toFixed(1)} ${hy.toFixed(1)})`);
  // the four arrows round the ring, and the child's arrow drawn on the land
  for (const [k, a] of Object.entries(DIRS)) { const b = arrowBtns[k]; if (!b) continue; b.style.display = showArrows ? '' : 'none'; if (!showArrows) continue;
    const [cx, cy] = toView(ring.x, 0.4, ring.z), [ex, ey] = ringAt(a), ang = Math.atan2(ey - cy, ex - cx), out = 34, [bx, by] = clampV([ex + Math.cos(ang) * out, ey + Math.sin(ang) * out], 40);
    b.style.left = `${bx}px`; b.style.top = `${by}px`; b.querySelector('svg').style.transform = `rotate(${ang}rad)`; }
  if (arrow) { const [cx, cy] = toView(ring.x, 0.4, ring.z), [ex, ey] = ringAt(DIRS[arrow], ring.r + 1), ang = Math.atan2(ey - cy, ex - cx), L = 64, w = 11, hx2 = ex + Math.cos(ang) * L, hy2 = ey + Math.sin(ang) * L, nx = -Math.sin(ang), ny = Math.cos(ang);
    const P2 = (k, s) => `${(ex + Math.cos(ang) * k + nx * s).toFixed(1)} ${(ey + Math.sin(ang) * k + ny * s).toFixed(1)}`;
    myArrow.setAttribute('d', `M${P2(0, -w / 2)} L${P2(L - 22, -w / 2)} L${P2(L - 22, -w * 1.6)} L${hx2.toFixed(1)} ${hy2.toFixed(1)} L${P2(L - 22, w * 1.6)} L${P2(L - 22, w / 2)} L${P2(0, w / 2)} Z`); myArrow.style.display = showArrows ? '' : 'none'; } else myArrow.style.display = 'none'; }
function restAngle() { const m = landAt(...viewMiddle()); if (!m || Math.hypot(m.x - ring.x, m.z - ring.z) < 0.01) return Math.PI * 0.78; return Math.atan2(m.z - ring.z, m.x - ring.x); }
const viewMiddle = () => { const r = $('view').getBoundingClientRect(); return [r.left + r.width / 2, r.top + 56 + (r.height - 56) / 2]; };
// (backlog plan 7) the picture is the view below its top row; the ring's middle must be in it, and at least three quarters of the rim
const inPic = ([x, y, z]) => z < 1 && x >= 0 && x <= vw() && y >= 56 && y <= vh();
const middleIn = (x, z) => inPic(toView(x, 0.4, z));
function fitRing(r) { let rr = clamp(r.r, RMIN, RMAX); while (rr > RMIN) { const pts = ringPts(r.x, r.z, rr, 48); if (pts.filter(inPic).length >= 0.75 * pts.length) break; rr = Math.max(RMIN, rr - 0.5); } r.r = rr; return r; }
function drawOld() { gOld.replaceChildren(); if (mode !== 'high') return; for (const o of tried.slice(-6)) { if (ring && Math.abs(o.x - ring.x) < 0.5 && Math.abs(o.z - ring.z) < 0.5 && Math.abs(o.r - ring.r) < 0.5) continue;
    el('path', { class: 'old', d: pathOf(ringPts(o.x, o.z, o.r, 48)) }, gOld); const [tx, ty] = clampV(toView(o.x, 0.4, o.z - o.r), 24);   // on the upstream side of the old ring, away from the threads and the labels above it
    const g = el('g', { transform: `translate(${tx.toFixed(1)} ${ty.toFixed(1)})` }, gOld); el('rect', { class: 'oldtag', x: -27, y: -13, width: 54, height: 26, rx: 8 }, g); const t = el('text', { class: 'oldtxt', 'text-anchor': 'middle', y: 5 }, g); t.textContent = `${o.n} of 4`; } }

// ---- what the ring holds -------------------------------------------------------------------------------------------------------------------------
const C4 = CAMERAS.C4, C5 = CAMERAS.C5, S4 = SAMPLES.S4, STAIN = [12.2, -21.2], LEFT_MID = [-3, 8];
const WEED_TODAY = weedCells(5);
function holds(r) { const inR = ([x, z]) => Math.hypot(x - r.x, z - r.z) <= r.r;
  const weedIn = WEED_TODAY.filter((c) => inR(c)).length / WEED_TODAY.length;
  return { cameras: inR([C4.x, C4.z]) || inR([C5.x, C5.z]), ripple: inR(LEFT_MID), water: SAMPLED.has('S4') && inR([S4.x, S4.z]), air: weedIn >= 0.3 || inR(STAIN) }; }
const possible = () => KINDS.filter((k) => k !== 'water' || SAMPLED.has('S4'));
function placeName(r) { if (r.r > LARGE) return WORDS.most; let best = null, bd = Infinity; for (const p of Object.values(PLACES)) { const d = Math.hypot(p.x - r.x, p.z - r.z); if (d < bd) { bd = d; best = p; } }
  return best.name.replace(/^The /, 'the '); }
// Florence's words about the ring are built from the threads, which are built from the ring as it lies: the two always agree
function ringWords(th = threads) { const lit = KINDS.filter((k) => th[k]), n = lit.length;
  return `Your ring explains ${NUM[n]} of the four kinds of evidence${n > 0 && n < 4 ? `: ${listOf(lit.map((k) => WORDS.kinds[k]))}` : ''}.`; }
function resultWords() { const place = placeName(ring), s = [ringWords()];
  if (arrow === 'downstream') s.push(`It lies round ${place}, and the trouble is growing downstream.`); else s.push(`It lies round ${place}. Your arrow points ${WORDS.dirWord[arrow]}, and the carpet has grown downstream.`);   // (builder) the second form
  return [s.join(' ')]; }
// (engagement plan WD-7) each thread that the ring takes plays the next note of one row, and gives its note up when it is let go, so that four held threads are the whole row
let whole = false;
async function lightThreads(prev) { const now = threads; let n = KINDS.filter((k) => now[k] && prev[k]).length; if (!KINDS.every((k) => now[k])) whole = false; for (const k of KINDS) if (now[k] && !prev[k]) { note(n++); await wait(0.12); } }
// when the ring is let go with all four held: a breath of 0.4 seconds, a large chord, and the light of the land up by a tenth for one second. Once each time the ring comes to hold all four
async function gather() { if (whole || !KINDS.every((k) => threads[k])) return; whole = true; await breath({ sec: 0.4 }); if (!whole) return; chord({ size: 'l' }); let f = 1;
  await tw(1.3, (k) => { const q = 1 + 0.1 * (k < 1 ? Math.min(1, k * 8, (1 - k) * 8) : 0); sR.sun.intensity *= q / f; sR.hemi.intensity *= q / f; f = q; }); }

// =====================================================================================================================================================
// Dragging and clicking: the ring from its plate, moving it, its handle. Every drag can also be done as two clicks
// =====================================================================================================================================================
let drag = null, carry = null;      // drag: { kind: 'plate' | 'move' | 'size', ... }; carry: 'plate' | 'move' | 'size' after a click without a drag
const catcher = document.createElement('div'); catcher.id = 'catch'; $('view').append(catcher);
let ringPlate = null;
function makeRingPlate() { const b = document.createElement('button'); b.className = 'ringplate'; b.setAttribute('aria-label', WORDS.ringPlate);
  b.innerHTML = `<svg viewBox="0 0 70 62" aria-hidden="true"><ellipse cx="35" cy="34" rx="28" ry="20" fill="none" stroke="#1f2a44" stroke-width="11"/><ellipse cx="35" cy="34" rx="28" ry="20" fill="none" stroke="${C}" stroke-width="7"/><ellipse cx="35" cy="34" rx="28" ry="20" fill="none" stroke="#fff" stroke-width="2.5" stroke-dasharray="5 9"/></svg><span>${esc(WORDS.ringPlate)}</span>`;
  b.addEventListener('pointerdown', (e) => startDrag(e, 'plate')); ringPlate = b; return b; }
grip.addEventListener('pointerdown', (e) => startDrag(e, 'move')); pHit.addEventListener('pointerdown', (e) => startDrag(e, 'inside')); handle.addEventListener('pointerdown', (e) => startDrag(e, 'size'));
pFill.addEventListener('pointerdown', (e) => startDrag(e, 'inside'));   // (backlog plan 7) the ring is moved by dragging anywhere inside it
const canRing = () => ready && mode === 'high' && ['ring', 'dates', 'arrow', 'result'].includes(step);
// (backlog plan 7) a press inside the ring that lands on a handle's circle is that handle's press, whatever the browser's hit test of the picture says
// (in the cloud's slow drawing a press on the move handle was found reaching the inside of the ring under it)
function knobAt(e) { if (!ring) return null; const vr = $('view').getBoundingClientRect(), x = e.clientX - vr.left, y = e.clientY - vr.top, [gx, gy] = toView(ring.x, 0.4, ring.z), [hx, hy] = ringAt(restAngle());
  if (Math.hypot(x - hx, y - hy) <= 20) return 'size'; if (Math.hypot(x - gx, y - gy) <= 27) return 'move'; return null; }
function startDrag(e, kind) { if (!canRing()) return; e.preventDefault(); e.stopPropagation(); if (carry) endCarry(); if (kind === 'inside') kind = knobAt(e) || kind;
  const p = landAt(e.clientX, e.clientY); drag = { kind, x0: e.clientX, y0: e.clientY, moved: false, off: p && ring ? [ring.x - p.x, ring.z - p.z] : [0, 0], was: ring ? { ...ring } : null };
  window.addEventListener('pointermove', onDrag); window.addEventListener('pointerup', endDrag, { once: true }); }
function onDrag(e) { if (!drag) return; if (!drag.moved && Math.hypot(e.clientX - drag.x0, e.clientY - drag.y0) < 7) return;
  if (!drag.moved) { drag.moved = true; if (drag.kind === 'plate') { ringPlate.classList.add('used'); voice('rope'); } else if (drag.was) undoRing = { ...drag.was }; }
  const p = landAt(e.clientX, e.clientY), r = $('view').getBoundingClientRect();
  if (drag.kind === 'plate') { ghost.style.display = ''; ghost.setAttribute('cx', e.clientX - r.left); ghost.setAttribute('cy', e.clientY - r.top); return; }
  if (!p) return; if (drag.kind === 'move' || drag.kind === 'inside') { const x = clamp(p.x + drag.off[0], -90, 90), z = clamp(p.z + drag.off[1], -68, 68); if (middleIn(x, z)) { ring.x = x; ring.z = z; fitRing(ring); } }
  else { drag.ang = Math.atan2(p.z - ring.z, p.x - ring.x); ring.r = clamp(Math.hypot(p.x - ring.x, p.z - ring.z), RMIN, RMAX); fitRing(ring); } live(); }
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
function endDrag(e) { window.removeEventListener('pointermove', onDrag); const d = drag; drag = null; ghost.style.display = 'none'; if (!d) return;
  // (backlog plan 7) a press without a drag: the move handle lifts the ring (its clicking twin); the size handle has no carry mode, and makes the
  // "Smaller" and "Larger" buttons pulse once instead; a press inside the ring without a drag does nothing
  if (!d.moved) { if (d.kind === 'plate' || d.kind === 'move') beginCarry(d.kind); else if (d.kind === 'size') pulseSizers(); else passClick(e); return; }
  if (d.kind === 'plate') { const p = inView(e.clientX, e.clientY) ? landAt(e.clientX, e.clientY) : null; if (!p) { backToPlate(); return; } putRing(p.x, p.z, R0); return; }
  released(d.kind); }
// a press inside the ring without a drag reaches whatever lies under the ring (a patch's name, the land), as it did before the inside could be dragged
function passClick(e) { const was = [pFill.style.pointerEvents, pHit.style.pointerEvents]; pFill.style.pointerEvents = pHit.style.pointerEvents = 'none';
  const t = document.elementFromPoint(e.clientX, e.clientY); [pFill.style.pointerEvents, pHit.style.pointerEvents] = was;
  if (t && t !== pFill && t !== pHit) t.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true, clientX: e.clientX, clientY: e.clientY })); }
function beginCarry(kind) { carry = kind; catcher.classList.add('on'); voice('rope'); beep(500, 0.05);
  if (kind === 'plate') ringPlate.classList.add('carry'); if (kind === 'move') { grip.classList.add('carry'); svg.classList.add('lifted');
    // (backlog plan 7, item 2) white words over the lifted ring say what to do
    liftEl = document.createElement('div'); liftEl.className = 'liftwords'; liftEl.textContent = WORDS.liftWords; $('view').append(liftEl); const [gx, gy] = toView(ring.x, 0.4, ring.z - ring.r);
    liftEl.style.left = `${Math.max(12, Math.min($('view').clientWidth - liftEl.offsetWidth - 12, gx - liftEl.offsetWidth / 2))}px`; liftEl.style.top = `${Math.max(64, gy - 44)}px`; } }
let liftEl = null;
function endCarry() { carry = null; catcher.classList.remove('on'); ringPlate?.classList.remove('carry'); grip.classList.remove('carry'); svg.classList.remove('lifted'); ghost.style.display = 'none'; if (liftEl) { liftEl.remove(); liftEl = null; } }
catcher.addEventListener('pointermove', (e) => { if (carry !== 'plate') return; const r = $('view').getBoundingClientRect(); ghost.style.display = ''; ghost.setAttribute('cx', e.clientX - r.left); ghost.setAttribute('cy', e.clientY - r.top); });
catcher.addEventListener('click', (e) => { const kind = carry; endCarry();
  // (backlog plan 7) a click on the lifted ring's move handle puts it back where it was
  if (kind === 'move') { const vr = $('view').getBoundingClientRect(), [gx, gy] = toView(ring.x, 0.4, ring.z); if (Math.hypot(e.clientX - vr.left - gx, e.clientY - vr.top - gy) <= 28) { beep(420, 0.05); voice('rope'); return; } }
  const p = landAt(e.clientX, e.clientY); if (!p || (kind === 'move' && !middleIn(p.x, p.z))) { beep(300, 0.06); return; }
  if (kind === 'plate') putRing(p.x, p.z, R0); else if (kind === 'move') { undoRing = { ...ring }; ring.x = p.x; ring.z = p.z; fitRing(ring); released('move'); } });
function backToPlate() { ringPlate?.classList.remove('used'); beep(300, 0.06); voice('rope'); }
function putRing(x, z, r) { ring = fitRing({ x, z, r }); ringPlate?.classList.add('used'); if (step === 'ring') ringTools(); else tray([]); released('place'); }
let liveT = 0; function live() { const th = holds(ring); if (KINDS.some((k) => th[k] !== threads[k])) { const prev = threads; threads = th; lightThreads(prev); } kindsShow(); }
function released(kind) { counts.decisions++; voice('rope'); beep(kind === 'size' ? 640 : 600, 0.06); firstAct();
  const prev = threads; threads = holds(ring); lightThreads(prev); const n = KINDS.filter((k) => threads[k]).length; kindsShow();
  if (telling) { if (kind === 'size' && ring.r < telling.r0 - 0.01) telling.shrunk = true; return; }
  gather(); const all = possible().every((k) => threads[k]), large = ring.r > LARGE;
  if (step === 'result') { says([...resultWords(), ...(all && large ? [WORDS.large] : [])]); writeRecord(); return; }
  // (backlog plan 7) nothing moves on by itself after a release: the child confirms the ring with "This is the place"
  if (step === 'ring' && confirming) ringTools();
  const words = [ringWords()]; if (all && large) words.push(WORDS.large); if (step === 'dates') words.push(WORDS.dates); if (step === 'arrow') words.push(WORDS.arrowAsk); says(words); writeRecord(); }

// ---- (backlog plan 7) the ring's tools in the tray: "Smaller", "Larger", "Undo", "Start again" and the confirming "This is the place" ----------------
let undoRing = null, confirming = false, missed = 0; const sizers = [];
function change(fn, kind = 'size') { if (!ring || !canRing()) return; undoRing = { ...ring }; fn(); fitRing(ring); released(kind); }
function ringTools() { confirming = false; sizers.length = 0; const box = document.createElement('div'); box.className = 'ringtools';
  const small = btn(WORDS.smaller, 'tool', () => change(() => { ring.r = Math.max(RMIN, ring.r - RSTEP); })), large = btn(WORDS.larger, 'tool', () => change(() => { ring.r = Math.min(RMAX, ring.r + RSTEP); }));
  const undo = btn(WORDS.undo, 'tool', () => { if (!ring || !canRing()) return; if (!undoRing) { beep(300, 0.06); return; } ring = { ...undoRing }; undoRing = null; released('move'); });
  const again = btn(WORDS.again, 'tool', () => { const m = landAt(...viewMiddle()); if (!m) return; change(() => { ring.x = m.x; ring.z = m.z; ring.r = R0; }, 'move'); });
  sizers.push(small, large); box.append(small, large, undo, again); tray([box, btn(WORDS.confirm, 'sun', confirmRing)]); }
function pulseSizers() { beep(440, 0.05); for (const b of sizers) { b.classList.remove('pulse'); void b.offsetWidth; b.classList.add('pulse'); } }
function confirmRing() { if (!ring || !canRing() || step !== 'ring') return; firstAct(); counts.decisions++; voice('stamp'); beep(700, 0.08);
  svg.classList.remove('flash'); void svg.getBoundingClientRect(); svg.classList.add('flash');
  threads = holds(ring); const n = KINDS.filter((k) => threads[k]).length, all = possible().every((k) => threads[k]), large = ring.r > LARGE;
  tried.push({ x: Math.round(ring.x * 10) / 10, z: Math.round(ring.z * 10) / 10, r: Math.round(ring.r * 10) / 10, n }); writeRecord();
  // the replies are built from what the ring holds (the writer's words G1 to G4)
  kindsShow(); point(null);
  if (all && !large) { ready = false; discFound(DISCOVERIES, 'picture.agree', { at: grip }); datesStep([WORDS.g1]); return; }
  confirming = true; const goOn = btn(WORDS.goOn, 'sun', () => { if (!canRing() || step !== 'ring') return; ready = false; datesStep(); });
  goOn.classList.remove('sun');   // the way back to the ring is the likelier next press; "Go on" is still always there
  if (all) { says([WORDS.g2]); tray([btn(WORDS.makeSmaller, 'sun', () => change(() => { ring.r = Math.max(RMIN, ring.r - RSTEP); })), goOn]); return; }
  missed++; const inK = KINDS.filter((k) => threads[k]), outK = KINDS.filter((k) => !threads[k]), nm = (k) => WORDS.g3kinds[k];
  const words = [WORDS.g3[inK.length](...inK.map(nm), ...outK.map(nm))];
  // after three confirmed tries without every kind, the evidence the ring does not hold yet pulses on the land inside the teal ring
  if (missed >= 3) { words.push(WORDS.g4); point(outK.filter((k) => possible().includes(k)).map((k) => () => { const [x, z] = EVIDENCE_AT[k](), [vx, vy] = toView(x, 0.4, z), vr = $('view').getBoundingClientRect(); return { x: vr.left + vx, y: vr.top + vy, r: 34 }; })); }
  says(words); tray([btn(WORDS.tryAgain, 'sun', () => { if (!canRing()) return; point(null); ringTools(); says([ringWords()]); }), goOn]); }
// where each kind's evidence lies on the land (the same places as holds())
const EVIDENCE_AT = { cameras: () => [C4.x, C4.z], ripple: () => LEFT_MID, water: () => [S4.x, S4.z], air: () => [WEED_TODAY.reduce((a, c) => a + c[0], 0) / WEED_TODAY.length, WEED_TODAY.reduce((a, c) => a + c[1], 0) / WEED_TODAY.length] };

// =====================================================================================================================================================
// The low looks: the camera drops in 2 seconds to a low view of a patch, and goes back up when the child clicks "Back up"
// =====================================================================================================================================================
const keep = new Map(); const hold = (o) => { if (o && !keep.has(o)) keep.set(o, { p: o.position.clone(), r: o.rotation.y, s: o.body ? o.body.scale.x : o.scale.x, v: o.visible }); };
function restoreAll() { for (const [o, k] of keep) { o.position.copy(k.p); o.rotation.y = k.r; if (o.body) o.body.scale.setScalar(k.s); else o.scale.setScalar(k.s); o.visible = k.v; } keep.clear(); }
// small things a low look needs that the reserve does not give: a branch for Hoot, small fish in the clear water below the Old Pipe, a pole, the dark water
// Hoot's branch: a young alder beside the camera's line, with a level branch under Hoot (Hoot stands at the group's origin, 2.22 above the ground)
const owlBranch = (() => { const b = new Boxes(); b.box(1.3, 0, -0.5, 0.5, 4.6, 0.5, '#5b4a3c'); b.box(0.35, 1.28, -0.2, 2.4, 0.22, 0.26, '#5b4a3c', { rz: 0.08 }); b.box(1.3, 4.2, -0.5, 2.6, 1.6, 2.4, '#4b7a42', { top: '#5a8a4c' });
  const m = b.mesh(vcMat('wet')); const g = new THREE.Group(); g.add(m); g.visible = false; g.position.set(LOOK_AT.wood[0], gy(...LOOK_AT.wood), LOOK_AT.wood[1]); g.rotation.y = 0.35; R.group.add(g); return g; })();
// small clearings, so that nothing stands between a low look's camera and its animal (a few units across; too small to see from the air)
for (const k of Object.keys(LOOK_AT)) { const L = LOWS[k], [ax, az] = LOOK_AT[k]; for (let i = 1; i <= 5; i++) { const q = i / 5; R.clearFlora(L.eye[0] + (ax - L.eye[0]) * q, L.eye[2] + (az - L.eye[2]) * q, k === 'wood' ? 3.2 : 1.3); } }
const pipeFish = new THREE.Group(); pipeFish.visible = false; R.group.add(pipeFish);
const FISH_AT = [[8.7, -19.0], [9.5, -19.9], [7.9, -20.3], [9.9, -18.5], [7.4, -19.2]];   // in the clear water between the camera and the stain
const fishes = FISH_AT.map(([x, z], i) => { const f = trout(pipeFish, [x, -0.05, z], { turn: 1.2 + i * 0.6 }); f.scale.setScalar(1.9); f.userData.home = [x, z]; f.userData.ph = i; return f; });
const pole = (() => { const b = new Boxes(); b.box(0, 0, 0, 0.09, 7.4, 0.09, '#a8875e', { top: '#b8966a' }); const m = b.mesh(vcMat('wet')); const g = new THREE.Group(); g.add(m); g.visible = false; R.group.add(g); return g; })();
const well = new THREE.Mesh(new THREE.CircleGeometry(1, 28), new THREE.MeshBasicMaterial({ color: '#0f1c1a', transparent: true, opacity: 0.92 })); well.rotation.x = -Math.PI / 2; well.position.y = 0.09; well.visible = false; R.group.add(well);
const jumper = trout(R.group, [3.2, 0, -39.2], { turn: 0.6 }); jumper.scale.setScalar(2.6); jumper.visible = false;
const POLE_TIP = [-4.6, 10.4];

async function glideTo(view, sec) { const a = { eye: V.eye.clone(), at: V.at.clone(), fov: V.fov, minA: V.minA }, b = { eye: new THREE.Vector3(...view.eye), at: new THREE.Vector3(...view.at), fov: view.fov, minA: view.minA || 1.7 };
  const me = stage.run, lead = sec >= 2 ? 0.4 : 0.2;
  // (plan round 1, item 5) one eased curve, slow, fast, slow, for the eye; the aim arrives 0.4 seconds before the eye, so the child sees where they are going
  await tw(sec, (k) => { const e = ease(k), ea = ease(Math.min(1, k * sec / (sec - lead))); V.eye.lerpVectors(a.eye, b.eye, e);
    V.at.lerpVectors(a.at, b.at, ea); V.fov = a.fov + (b.fov - a.fov) * e; V.minA = a.minA + (b.minA - a.minA) * e; });
  return me === stage.run; }
let lowNow = null, lowRepeat = false;
async function flyDown(k) { if (!canPatch()) return; ready = false; firstAct(); const again = lowSeen.has(k); lowRepeat = again; lowSeen.add(k); counts.decisions++; visited.add(k); PATCHES[k].el.classList.add('visited');
  beep(620, 0.07); voice('drone'); const back = step; lowNow = { k, back }; mode = 'glide'; setActs([]); tray([]); swBox.hidden = true; hideArrows(); says(again ? [WORDS.twice] : []);
  stageLow(k); const L = LOWS[k]; const sec = again ? 1 : 3; waited(sec); if (k === 'pool') { pool.phase = 'walk'; cootP = cootWalk(again ? 1.5 : 3); }
  light([L.at[0], L.at[2]], 40, 1); ambience('after-rain', L.place, { weed: true });
  if (!(await glideTo(L, sec))) return; mode = 'low'; step = 'low';
  if (k === 'pool') { closeLane(); await poolReveal(again); return; }
  says([k === 'pipe' && !SAMPLED.has('S2') ? WORDS.look.pipeNo : WORDS.look[k]]); 
  // (Part 2, section 3.2) the child went to look where Spotter was least sure, from the patches or from the ring, before a ring was accepted
  if (k === 'pipe' && (back === 'patches' || back === 'ring')) discFound(DISCOVERIES, 'picture.gap', { at: PATCHES.pipe.el });
  await settle(); setActs([btn(WORDS.backUp, 'sun', backUp)]); ready = true; writeRecord(); }
function stageLow(k) { restoreAll(); strand.visible = false; lane.visible = false; for (const d of dips) d.w = 0; owlBranch.visible = false; pipeFish.visible = false; pole.visible = false; well.visible = false; jumper.visible = false; dropsAt = null;
  const A = R.animals;
  if (k === 'wood') { const [x, z] = LOOK_AT.wood; owlBranch.visible = true; hold(A.hoot); A.hoot.position.set(x, gy(x, z, 1.5), z); A.hoot.rotation.y = -1.2; A.hoot.body.scale.setScalar(1.9); }
  if (k === 'meadow') { const [x, z] = LOOK_AT.meadow; for (const d of A.deer) hold(d); A.deer[0].position.set(x, gy(x, z), z); A.deer[0].rotation.y = -1.9; A.deer[1].position.set(x + 2.6, gy(x + 2.6, z - 2.2), z - 2.2); A.deer[1].rotation.y = -2.6; }
  if (k === 'reeds') { const [x, z] = LOOK_AT.reeds; hold(A.nib); A.nib.position.set(x, gy(x, z, 0.62), z); A.nib.rotation.y = -1.3; A.nib.body.scale.setScalar(2.2); }
  if (k === 'water') { jumper.visible = true; jumper.userData.t0 = performance.now(); }
  if (k === 'pipe') { pipeFish.visible = true; }
  if (k === 'pool') { hold(A.coot); hold(ranger); R.weed.setSize(5);   // (plan round 1, item 1) the carpet at its full size of today, as in the high view
    const C0 = POOL_STAGE.coot; A.coot.position.set(C0[0], CARPET_TOP + 0.02, C0[1]); A.coot.rotation.y = POOL_STAGE.cootTurn; A.coot.body.scale.setScalar(5.2);
    const cn = R.machines.canoe; if (cn) { hold(cn); cn.position.set(POOL_STAGE.ranger[0], 0.02, POOL_STAGE.ranger[1]); cn.rotation.y = POOL_STAGE.canoeTurn; cn.visible = true; }
    if (!seated) { seated = true; ranger.sit(true, 0); } ranger.position.set(POOL_STAGE.ranger[0], 0.12, POOL_STAGE.ranger[1]); ranger.rotation.y = POOL_STAGE.rangerTurn; for (const a of ranger.arms) a.rotation.set(-0.9, 0, 0); dronePlate.visible = false; drone.visible = false;
    pole.visible = true; well.visible = false; well.scale.setScalar(0.01); strand.visible = false; setPole(0);
    placeUnderPiece(); placeLane(); } }   // (plan round 2, item 9)
// (plan round 1, item 1) where the coot, the ranger and the pole's tip are for the low look at the pool, worked out from its camera: the coot stands on the
// carpet at least 3 units inside its edge, on the camera's line; the pole goes through the carpet within 4 units of the camera's aim; the ranger stands on
// the nearest dry ground to the right of the camera, so that her pole reaches in from the side of the picture
const CARPET_TOP = 0.07;
const POOL_STAGE = (() => { const L = LOWS.pool, ex = L.eye[0], ez = L.eye[2], dx = L.at[0] - ex, dz = L.at[2] - ez, d = Math.hypot(dx, dz), ux = dx / d, uz = dz / d;
  // the coot stands a little to the left of the camera's line, so that it never hides the pole's hole, which is on the right towards the ranger
  let coot = [ex + ux * 8 + uz * 2.4, ez + uz * 8 - ux * 2.4]; for (let s = 6; s <= 16; s += 0.25) { const x = ex + ux * s + uz * 2.4, z = ez + uz * s - ux * 2.4; if (deepIn(x, z, 3)) { coot = [x, z]; break; } }
  // no dry ground lies within a pole's reach of the middle of the carpet, so the ranger sits in her canoe in the carpet, to the right of the camera's line
  // (a choice written in QUESTIONS.md, point 18); the pole's tip is 3.6 units from the camera's aim, on the side towards her
  const rx = -uz, rz = ux, ranger = [ex + ux * 9 + rx * 3.5, ez + uz * 9 + rz * 3.5], ta = Math.hypot(ranger[0] - L.at[0], ranger[1] - L.at[2]) || 1;
  const tip = [L.at[0] + (ranger[0] - L.at[0]) / ta * 3.6, L.at[2] + (ranger[1] - L.at[2]) / ta * 3.6];
  return { coot, cootTurn: Math.atan2(-ux, -uz) + 1.2, tip, ranger, canoeTurn: Math.atan2(ux, uz), rangerTurn: Math.atan2(tip[0] - ranger[0], tip[1] - ranger[1]) }; })();
// (plan round 2, item 9) one more piece of the carpet's fill, 6 wide and 4 deep (?underpiece=8x5 for the plan's larger size), centred on the water seen at
// the bottom middle of the picture at the low look at the pool, so that no open water shows below the coot
const UNDER_PIECE = (QS.get('underpiece') || '6x4').split('x').map(Number);
const underPiece = (() => { const geo = new THREE.PlaneGeometry(1, 1); geo.rotateX(-Math.PI / 2); const m = new THREE.Mesh(geo, carpetUnder.material); m.position.y = 0.004; m.receiveShadow = true;
  const g = new THREE.Group(); g.add(m); g.visible = false; sR.scene.add(g); return g; })();
function placeUnderPiece() { const L = LOWS.pool, vr = $('view').getBoundingClientRect(), asp = vr.width / Math.max(1, vr.height), minA = L.minA || 1.7, f = L.fov * Math.PI / 180;
  const c = new THREE.PerspectiveCamera(asp >= minA ? L.fov : 2 * Math.atan(Math.tan(f / 2) * minA / asp) * 180 / Math.PI, asp, 0.15, 900);
  c.position.set(...L.eye); c.lookAt(...L.at); c.updateMatrixWorld(true); c.updateProjectionMatrix();
  const rc = new THREE.Raycaster(); rc.setFromCamera(new THREE.Vector2(0, -1), c); const p = new THREE.Vector3(); if (!rc.ray.intersectPlane(new THREE.Plane(new THREE.Vector3(0, 1, 0), 0), p)) return;
  underPiece.position.set(p.x, 0, p.z); underPiece.rotation.y = Math.atan2(L.at[0] - L.eye[0], L.at[2] - L.eye[2]); underPiece.children[0].scale.set(UNDER_PIECE[0], 1, UNDER_PIECE[1]); }
// (plan round 2, item 9) behind the canoe, at its end away from the pole, a lane of dark water 0.8 wide and 4 long where it came through the carpet; it closes
// over 6 seconds after the camera arrives, from the far end first (the lane's near end stays at the canoe and its length shrinks to nothing)
const LANE = { w: 0.8, len: 4, close: 6 };
const lane = (() => { const geo = new THREE.PlaneGeometry(1, 1); geo.rotateX(-Math.PI / 2); geo.translate(0, 0, 0.5);
  const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color: '#12303a', transparent: true, opacity: 0.92 })); m.position.y = 0.09; const g = new THREE.Group(); g.add(m); g.visible = false; R.group.add(g); return g; })();
function placeLane() { const cn = R.machines.canoe, [rx, rz] = POOL_STAGE.ranger, [tx, tz] = POOL_STAGE.tip, a = POOL_STAGE.canoeTurn, fwd = [Math.sin(a), Math.cos(a)];
  const s = fwd[0] * (rx - tx) + fwd[1] * (rz - tz) > 0 ? 1 : -1, dir = [fwd[0] * s, fwd[1] * s];   // the canoe's end that lies away from the pole
  let back = 1.2; if (cn) { const r0 = cn.rotation.y; cn.rotation.y = 0; cn.updateMatrixWorld(true); const b = new THREE.Box3().setFromObject(cn); cn.rotation.y = r0; cn.updateMatrixWorld(true);
    if (!b.isEmpty()) back = s > 0 ? b.max.z - cn.position.z : cn.position.z - b.min.z; }
  lane.position.set(rx + dir[0] * back, 0, rz + dir[1] * back); lane.rotation.y = Math.atan2(dir[0], dir[1]); lane.children[0].scale.set(LANE.w, 1, LANE.len); lane.visible = true; }
function closeLane() { const me = stage.run; tw(LANE.close, (q) => { if (me !== stage.run) return; lane.children[0].scale.z = Math.max(0.001, LANE.len * (1 - q)); if (q >= 1) lane.visible = false; }); }
// the carpet dips under the coot's feet, the pole and the pointer: up to three soft dips added to the reserve's own swell of the carpet (this level only)
const dips = [new THREE.Vector4(0, 0, 0.5, 0), new THREE.Vector4(0, 0, 0.5, 0), new THREE.Vector4(0, 0, 0.5, 0)];
{ const m = R.weed.mesh.material, prev = m.onBeforeCompile; m.onBeforeCompile = (sh, rr) => { if (prev) prev(sh, rr); sh.uniforms.uDips = { value: dips };
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nuniform vec4 uDips[3];').replace('#include <begin_vertex>', `#include <begin_vertex>
#ifdef USE_INSTANCING
  { vec2 dp = (instanceMatrix * vec4(transformed, 1.0)).xz; for (int i = 0; i < 3; i++) { float dd = length(dp - uDips[i].xy); transformed.y -= uDips[i].w * (1.0 - smoothstep(0.0, uDips[i].z, dd)); } }
#endif`); }; m.customProgramCacheKey = () => 'weed-dips-l4'; m.needsUpdate = true; }
const dipAt = (i, x, z, r, amt) => { dips[i].set(x, z, r, amt); };
// a strand of weed that hangs from the pole when it lifts, and three drops that fall from it
const strand = (() => { const b = new Boxes(); b.box(0, -0.25, 0, 0.09, 0.5, 0.05, '#7bb455'); b.box(0.04, -0.62, 0.01, 0.07, 0.32, 0.05, '#6fa84a', { rz: 0.25 }); b.box(-0.03, -0.42, -0.02, 0.18, 0.05, 0.12, '#86bd5e', { ry: 0.6 }); const g = new THREE.Group(); g.add(b.mesh(vcMat('wet'))); g.visible = false; R.group.add(g); return g; })();
const strandDrops = [0, 1, 2].map(() => { const m = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.1, 0.05), new THREE.MeshBasicMaterial({ color: '#dceeff', transparent: true, opacity: 0.85 })); m.visible = false; R.group.add(m); return m; });
// the dark water under the hole: a ragged disc
{ const g = new THREE.CircleGeometry(1, 28), p = g.attributes.position; for (let i = 1; i < p.count; i++) { const k = 0.82 + 0.3 * Math.abs(Math.sin(i * 2.7) * Math.cos(i * 1.3)); p.setXY(i, p.getX(i) * k, p.getY(i) * k); } well.geometry.dispose(); well.geometry = g; well.material.color.set('#12303a'); }
// the coot walks four steps across the carpet in 3 seconds, a small bob with each step and a dip under each footfall, then stops and turns its head to the child
function cootWalk(sec = 3) { const c = R.animals.coot, from = c.position.clone(), a = c.rotation.y, dir = new THREE.Vector3(Math.sin(a), 0, Math.cos(a)), y0 = CARPET_TOP + 0.02;
  let fell = -1; return tw(sec, (q) => { const s = Math.min(4, q * 4), i = Math.min(3, Math.floor(s)), f = q >= 1 ? 1 : s - i; c.position.set(from.x + dir.x * 0.25 * s, y0 + Math.sin(f * Math.PI) * 0.04, from.z + dir.z * 0.25 * s);
    if (f > 0.9 && fell < i) { fell = i; footfall(c.position.x, c.position.z); } if (q >= 1) { const e = V.eye; c.look(e.x, e.z); } }); }
let footT = -1e9, footXZ = [0, 0], cootHover = false, cootHop = false; const CARPET_PLANE = new THREE.Plane(new THREE.Vector3(0, 1, 0), -CARPET_TOP);
function footfall(x, z) { footT = performance.now(); footXZ = [x, z]; }
// the pole: from the ranger's hands out over the water; k = 0 held up, 1 touching the carpet, 1.3 pushed through
const poleTip = new THREE.Vector3();
function setPole(k) { ranger.updateMatrixWorld(true); const [px, pz] = POOL_STAGE.tip, h = ranger.localToWorld(new THREE.Vector3(0, 1.4, 0.5)), tip = poleTip.set(px, 1.6 - Math.min(1, k) * 1.55 - Math.max(0, k - 1) * 2.2, pz);
  const dir = tip.clone().sub(h), L = dir.length(); pole.position.copy(h); pole.children[0].scale.y = L / 7.4; pole.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize()); }
let cootP = null; const pool = { phase: null, t0: 0 };
// (plan round 1, item 1) the pole goes down through the carpet: it parts in a ragged hole of dark water (0.6 s) with three slow rings, the pole lifts
// (1.0 s) with a strand of weed hanging from it that drips three drops, and the hole closes over 2.5 s
async function poolReveal(again) { const me = stage.run, T = (s) => again ? s / 2 : s, [tx, tz] = POOL_STAGE.tip; waited(T(5.4) + (again ? 1 : 2));
  await wait(T(0.4)); if (me !== stage.run) return;
  await tw(T(1.2), (q) => setPole(ease(q))); voice('creak'); if (me !== stage.run) return;
  pool.phase = 'push'; pool.t0 = performance.now(); well.position.set(tx, 0.1, tz); well.visible = true; voice('glug');
  for (let i = 0; i < 3; i++) setTimeout(() => R.ring(tx, tz, 1.4), T(0.5) * i * 1000);
  await tw(T(0.6), (q) => { const e = ease(q); setPole(1 + 0.3 * e); well.scale.setScalar(0.02 + 0.88 * e); dipAt(1, tx, tz, 1.5, 0.03 * e); }); if (me !== stage.run) return;
  await wait(T(0.6)); if (me !== stage.run) return;
  pool.phase = 'lift'; strand.visible = true;
  await tw(T(1.0), (q) => { setPole(1.3 * (1 - ease(q))); strand.position.copy(poleTip); }); if (me !== stage.run) return;
  pool.phase = 'close'; const close = tw(T(2.5), (q) => { const e = ease(q); well.scale.setScalar(Math.max(0.01, 0.9 * (1 - e))); dipAt(1, tx, tz, 1.5, 0.03 * (1 - e)); if (q >= 1) well.visible = false; });
  const drip = (async () => { for (const d of strandDrops) { d.visible = true; const y0 = poleTip.y - 0.75; await tw(T(0.45), (q) => d.position.set(poleTip.x + 0.03, y0 - q * q * Math.max(0.2, y0 - CARPET_TOP), poleTip.z)); d.visible = false; } })();
  await Promise.all([close, drip, cootP]); if (me !== stage.run) return; strand.visible = false; pool.phase = 'done';
  says([WORDS.look.pool, WORDS.name]); await settle(); if (me !== stage.run) return; offerLabels(); setActs([btn(WORDS.backUp, 'sun', backUp)]); ready = true; writeRecord(); }
function offerLabels() { const box = document.createElement('div'); box.className = 'labels';
  WORDS.labels.forEach((w, i) => { const b = btn(w, 'sun', () => chooseLabel(i)); box.append(b); }); tray([box]); }
function chooseLabel(i) { if (!ready || step !== 'low' || lowNow?.k !== 'pool') return; counts.decisions++; labelTries.push(WORDS.labels[i]); firstAct();
  if (i !== 1) { beep(330, 0.08); says([WORDS.wrongLabel]); writeRecord(); return; }
  myLabel = WORDS.labels[1]; beep(700, 0.1); voice('pin'); showMyLabel(); says([WORDS.rightLabel]); tray([]); writeRecord(); }
async function backUp() { if (!ready || step !== 'low') return; ready = false; beep(560, 0.07); voice('drone'); setActs([]); tray([]); says([]);
  const L = lowNow; mode = 'glide'; const sec = lowRepeat ? 1 : 3; waited(sec); if (!(await glideTo(HIGH, sec))) return; restoreAll(); stageLow(null); rangerOnPlatform(); dronePlate.visible = false; drone.visible = false;
  mode = 'high'; lightHighView(); ambience('after-rain', 'map', { weed: true }); swBox.hidden = false; lowNow = null;
  if (L.back === 'patches' && myLabel) { await ringStep(); return; }
  step = L.back; resumeStep(); }
function resumeStep() { if (step === 'patches' || step === 'layers') { says(myLabel ? [WORDS.ring] : layers.air ? [WORDS.patches] : [WORDS.layers]); ready = true; return; }
  if (step === 'ring') { says([ring ? ringWords() : WORDS.ring]); if (!ring) tray([makeRingPlate()]); ready = true; return; }
  if (step === 'dates') { says([WORDS.dates]); showDates(); ready = true; return; }
  if (step === 'arrow') { says([WORDS.arrowAsk]); showArrows = true; ready = true; return; }
  if (step === 'result') { showResult(false); } }
function hideArrows() { showArrows = false; }

// =====================================================================================================================================================
// The level, step by step
// =====================================================================================================================================================
// 1. On the platform: the ranger holds the drone on a yellow plate
async function atPlatform() { step = 'platform'; mode = 'platform'; ready = false; setView(PLATFORM); light([-30, 20], 60, 1); ambience('after-rain', 'lookoutOak', { weed: true });
  rangerOnPlatform(); droneOnHands(); placeDroneHit(); dropsAt = null; says([WORDS.launch]); await wait(0.4);
  const lab = document.createElement('div'); lab.className = 'tlabel'; lab.textContent = WORDS.drone; lab.dataset.name = 'drone'; lab.onclick = () => launch(); targets.append(lab); droneLabel = lab; placeDroneLabel();
  ready = true; firstAct(); }
let droneLabel = null;
function placeDroneLabel() { if (!droneLabel) return; const h = handsAt(), [x, y] = toView(h.x, h.y + 0.25, h.z); droneLabel.style.left = `${x + 70}px`; droneLabel.style.top = `${y - 26}px`; }
// 2. The drone rises, and the camera rises with it once, in 6 seconds, to the high view
async function launch() { if (step !== 'platform' || !ready) return; ready = false; counts.moveOn++; firstAct(); beep(600, 0.1); droneLabel?.remove(); droneLabel = null; says([]); step = 'rise'; mode = 'rise'; dropsAt = null;
  const me = stage.run, from = drone.position.clone(), eye0 = V.eye.clone(), at0 = V.at.clone(), eye1 = new THREE.Vector3(...HIGH.eye), at1 = new THREE.Vector3(...HIGH.at); waited(6);
  drone.fly(true); voice('drone'); for (const a of ranger.arms) a.rotation.set(-1.6, 0, 0);
  // (plan round 1, item 5) the camera starts 0.6 lower and climbs through the oak's top in the first 1.5 seconds, past two leafy branches; the haze thins to
  // 40 percent of the look's by second 4; the horizon and the sea come into view last
  placeRiseBranches(eye0); crownToWorld(); const fog0 = LOOK.fog[2];
  await tw(6, (k) => { const lift = Math.min(1, k / 0.25), e1 = ease(lift); dronePlate.visible = k < 0.05;
    // first the drone lifts off her hands and the camera looks up at it; then both rise together and the camera turns down to the land
    // (repair, 9 Dec 2026: the height used to follow a fast-then-slow curve, so that the camera was nearly at the top by second 4 and the pictures at 4
    // and 6 seconds were about as high as each other; it now climbs on the same slow, fast, slow curve as the rest of the move)
    const up = Math.max(0, (k - 0.2) / 0.8), e2 = ease(up), ey = e2, early = (-0.6 + 9.0 * ease(Math.min(1, k / 0.25))) * (1 - e2);   // the oak's crown is about 8 units deep: the camera is through it by 1.5 seconds
    V.eye.set(eye0.x + (eye1.x - eye0.x) * e2, eye0.y + early + (eye1.y - eye0.y) * ey, eye0.z + (eye1.z - eye0.z) * e2);
    // (plan round 2, item 9) each leafy branch shows only round its own moment (0.3 and 0.9 seconds), so it crosses the frame once and is gone
    for (const br of riseBranches) br.visible = Math.abs(k * 6 - br.userData.at) <= RISE_SHOW;
    // (plan round 2, item 9) the oak's crown is not drawn while the eye is inside its box or within 0.5 of it; the trunk and limbs stay
    if (crown) { const inC = crown.box.distanceToPoint(V.eye) <= 0.5; crown.tree.visible = !inC; crown.trunk.visible = inC; }
    crownLog.push([+(k * 6).toFixed(2), +V.eye.y.toFixed(2), crown ? !crown.tree.visible : null]);   // for checking: the time, the eye's height, whether the crown is hidden
    G.uFogD.value = fog0 * (1 - 0.6 * ease(Math.min(1, k / (4 / 6))));
    const dp = new THREE.Vector3(from.x + 1.2 * e1, from.y + 2.4 * e1, from.z + 0.4 * e1); if (up > 0) dp.set(V.eye.x + 3.5, V.eye.y + 2.2 + up * 6, V.eye.z - 1.2);
    drone.position.copy(dp); drone.rotation.z = Math.sin(k * 20) * 0.03;
    // (plan round 1, item 5) the camera looks out past the leaves, not up into them
    // (repair, 9 Dec 2026: this comment used to stand in front of the three settings below on the same line, so that the aim, the angle of view and
    // the shape never moved during the rise and jumped to the high view at its end)
    const look = at0.clone().lerp(dp, 0.15 * e1 * (1 - e2));
    V.at.copy(look.lerp(at1, e2)); V.fov = PLATFORM.fov + (HIGH.fov - PLATFORM.fov) * e2; V.minA = PLATFORM.minA + (HIGH.minA - PLATFORM.minA) * e2;
    if (k > 0.5 && !lightHigh) { lightHigh = true; lightHighView(); ambience('after-rain', 'map', { weed: true }); } });
  for (const br of riseBranches) br.visible = false; if (crown) { crown.tree.visible = true; crown.trunk.visible = false; }
  if (me !== stage.run) return; drone.visible = false; await atHigh(); }
let lightHigh = false;
// (plan round 1, item 5; round 2, item 9) two branches of the oak with leaves that the camera climbs past: each is placed at the height the eye has at its
// own moment, 0.3 and 0.9 seconds into the rise, and shows only within RISE_SHOW seconds of it (the height is the same curve as in launch: in the first
// 1.2 seconds the eye only climbs, by -0.6 + 9 * ease(t / 1.5))
const RISE_AT = [0.3, 0.9], RISE_SHOW = 0.35;
const riseBranches = [[-0.6, 0.2, 3.4, 0.5], [0.7, 0.9, 3.0, -0.4]].map(([ox, oz, len, ry], n) => { const b = new Boxes(), L = ['#4f8a44', '#5a9650', '#467f3e', '#63a058'];
  b.box(ox, 0, oz, len, 0.16, 0.16, '#5b4a3c', { ry });
  for (let i = 0; i < 9; i++) { const t = (i / 8 - 0.5) * len, x = ox + Math.cos(ry) * t, z = oz - Math.sin(ry) * t; b.box(x, 0.12 + (i % 3) * 0.07, z + ((i % 2) - 0.5) * 0.3, 0.55, 0.12, 0.42, L[i % 4], { ry: ry + i }); }
  const g = new THREE.Group(); g.add(b.mesh(vcMat('wet'))); g.visible = false; g.userData.at = RISE_AT[n]; sR.scene.add(g); return g; });
function placeRiseBranches(eye) { const d = new THREE.Vector3().subVectors(V.at, eye).setY(0).normalize();
  for (const br of riseBranches) { const early = -0.6 + 9.0 * ease(Math.min(1, br.userData.at / 6 / 0.25)); br.position.set(eye.x + d.x * 1.9, eye.y + early, eye.z + d.z * 1.9); br.rotation.y = Math.atan2(d.x, d.z); } }
// (plan round 2, item 9) the oak's crown, apart from its trunk and limbs: the tree's leaves are its green faces, so a copy of the tree's mesh keeping only
// the brown faces (trunk, roots and limbs) stands in for the tree while the eye is inside the crown's box or within 0.5 of it
// (repair, 9 Dec 2026) the crown's box is also made from the leaf blobs' own extents in reserve/flora.js (x -7.1 to 7.2, y 8.2 to 15.6, z -6.6 to 6.7 from
// the oak's foot), so that the box is right even if the colours do not split; crownWhy says what was found, for checking
let crownWhy = '', crownLocal = null;
function crownToWorld() { if (!crown || !crownLocal) return; crown.tree.updateWorldMatrix(true, false); crown.box.copy(crownLocal).applyMatrix4(crown.tree.matrixWorld); }
const crown = (() => { const t = R.oak && R.oak.tree; if (!t) { crownWhy = 'no tree'; return null; }
  const g = t.geometry, pos = g.attributes.position, col = g.attributes.color, box = new THREE.Box3(), v = new THREE.Vector3(), keep = [];
  if (col) { const n = g.index ? g.index.count : pos.count, at = (i) => (g.index ? g.index.getX(i) : i), leafy = (j) => col.getY(j) > col.getX(j) * 1.15;
    for (let i = 0; i + 2 < n; i += 3) { const a = at(i), b = at(i + 1), c = at(i + 2); if (leafy(a)) { for (const j of [a, b, c]) box.expandByPoint(v.fromBufferAttribute(pos, j)); } else keep.push(a, b, c); } }
  box.union(new THREE.Box3(new THREE.Vector3(-7.1, 8.2, -6.6), new THREE.Vector3(7.2, 15.6, 6.7)));
  let trunk = new THREE.Group(); if (keep.length) { const tg = g.clone(); tg.setIndex(keep); trunk = new THREE.Mesh(tg, t.material); trunk.castShadow = trunk.receiveShadow = true; }
  trunk.position.copy(t.position); trunk.quaternion.copy(t.quaternion); trunk.scale.copy(t.scale); trunk.visible = false; t.parent.add(trunk);
  // (repair, 9 Dec 2026) the box was left in the tree's own coordinates, because updateMatrixWorld on the tree alone did not bring its parents up to date
  // first; the local box is kept and turned into the world's at the start of every rise (crownToWorld)
  crownLocal = box.clone(); t.updateWorldMatrix(true, false); box.applyMatrix4(t.matrixWorld); crownWhy = `colour ${!!col}, kept ${keep.length / 3} of ${(g.index ? g.index.count : pos.count) / 3} faces, name ${t.name}, parent ${t.parent && t.parent.type}`;
  return { tree: t, trunk, box }; })();
const crownLog = [];
// 3. The high view: switch the layers on
async function atHigh() { step = 'layers'; mode = 'high'; setView(HIGH); lightHighView(); swBox.hidden = false; says([WORDS.layers]); for (const b of Object.values(swBtns)) b.classList.add('wake'); await settle(); ready = true; }
// 4. The ring
async function ringStep() { step = 'ring'; ready = false; if (!toldRing) { toldRing = true; const me = stage.run; await tellRing(); if (me !== stage.run) return; }
  says([WORDS.ring]); tray([makeRingPlate()]); await settle(); ready = true; writeRecord(); }
// (backlog plan 7, item 8) three pages before the ring: the layers, a practice ring the child makes smaller once (by its handle or "Smaller"), and the aim.
// The practice ring is taken away afterwards and the ring comes from its plate as before.
let toldRing = false, telling = null;
// (repair pass, 14 Dec 2026) the ring on page 1 goes round the four layer buttons only
const layersRing = () => { const bs = Object.values(swBtns).filter((b) => b && b.isConnected).map((b) => b.getBoundingClientRect()).filter((r) => r.width > 0); if (!bs.length) return null;
  const l = Math.min(...bs.map((r) => r.left)), t = Math.min(...bs.map((r) => r.top)), r = Math.max(...bs.map((q) => q.right)), b = Math.max(...bs.map((q) => q.bottom));
  // (small points, 14 Dec 2026) the four buttons fill the band's corner, so no oval can pass outside their corners and stay on the screen (the oval of 1.42
  // times the box ran off the bottom and right). The ring is therefore drawn as a rounded box round the four buttons (class wd-boxring, level.css): up to 10
  // pixels outside them, less where the window's edge or the instructions' "Next" is nearer, so that it stays on the screen at the top of its pulse (1.07 times)
  const x = (l + r) / 2, y = (t + b) / 2, hw = (r - l) / 2, hh = (b - t) / 2;
  const left = [...document.querySelectorAll('[data-instruct]')].map((e) => e.getBoundingClientRect()).filter((q) => q.width > 0 && q.right <= l && q.bottom > t - 20 && q.top < b + 20);
  const roomX = Math.min(innerWidth - x, x - (left.length ? Math.max(...left.map((q) => q.right)) : 0)), roomY = Math.min(innerHeight - y, y);
  const fit = (room, half) => Math.max(2, Math.min(10, (room - 3) / 1.07 - half)), px = fit(roomX, hw), py = fit(roomY, hh);
  return { x, y, w: (hw + px) * 2, h: (hh + py) * 2 }; };
// the rounded box shape for that ring: the instructions module draws its rings as ovals, so the level marks this one after point() has made it
const boxRing = () => { for (const e of document.querySelectorAll('#ins-rings .ins-ring')) e.classList.add('wd-boxring'); };
async function tellRing() { const m = landAt(...viewMiddle()); let box = null;
  const place = () => { if (ring || !m) return; ring = fitRing({ x: m.x, z: m.z, r: R0 + RSTEP }); telling.r0 = ring.r; threads = holds(ring); kindsShow(); handle.setAttribute('data-instruct-try', ''); };
  const unplace = () => { handle.removeAttribute('data-instruct-try'); };
  telling = { shrunk: false, r0: 0 }; ready = true;
  const sm = () => { const b = btn(WORDS.smaller, 'tool', () => change(() => { ring.r = Math.max(RMIN, ring.r - RSTEP); })); return b; };
  const trayWith = (els) => tray(box ? [box, ...els] : els);   // the instruct module draws the tray before a page's show(), so show() also puts the box in the tray itself
  await pages([
    { say: [WORDS.told[0]], show: () => { point(layersRing); boxRing(); }, hide: () => point(null) },
    { say: [WORDS.told[1]], show: () => { place(); box = document.createElement('div'); box.className = 'ringtools'; box.append(sm()); $('tray').prepend(box); }, hide: () => { box = null; unplace(); },
      tryIt: { ready: () => telling && telling.shrunk, showMe: async () => { if (!ring) return; const h = handle, r1 = ring.r; await showHand([{ at: h, press: true, then: () => { ring.r = Math.max(RMIN, ring.r - RSTEP); fitRing(ring); threads = holds(ring); kindsShow(); } }]); await wait(0.9); if (ring && !telling.shrunk) { ring.r = r1; fitRing(ring); threads = holds(ring); kindsShow(); } } } },
    { say: [WORDS.told[2]] },
  ], { say: says, tray: trayWith, button: btn, seen: 'wildlife.picture.told' });
  point(null); unplace(); telling = null; ring = null; undoRing = null; threads = { cameras: false, ripple: false, water: false, air: false }; kindsShow(); ready = false; }
// 5. Which way is it spreading?
async function datesStep(lead = []) { step = 'dates'; ready = false; says([...lead, WORDS.dates]); await settle(); showDates(); ready = true; writeRecord(); }
let dateBtns = [];
function showDates() { const box = document.createElement('div'); box.className = 'dates'; dateBtns = WORDS.dateNames.map(([d, w], i) => { const b = document.createElement('button'); b.className = 'datep'; b.innerHTML = `<b>${esc(d)}</b><span>${esc(w)}</span>`;
  b.setAttribute('aria-label', `${d}, ${w}`); b.onclick = () => pickDate(i); box.append(b); return b; }); tray([box]); }
const WEEKS = [1, 3, 5];
async function pickDate(i) { if (!ready || !['dates', 'arrow'].includes(step) || mode !== 'high') return; firstAct(); beep(520 + i * 80, 0.07); voice('drone'); dateBtns.forEach((b, j) => b.classList.toggle('chosen', j === i)); datesSeen.add(i);
  poolPatchTo(WEEKS[i]); R.weed.setSize(WEEKS[i], 1.0 / SPEED); writeRecord();
  if (step === 'dates' && datesSeen.size === 3) { ready = false; await wait(1.2); step = 'arrow'; says([WORDS.arrowAsk]); await settle(); showArrows = true; ready = true; } }
// the arrows: four yellow plates round the ring, pointing upstream, downstream, east and west
const ARROW_SVG = '<svg viewBox="0 0 46 46" aria-hidden="true"><path d="M40 23 L24 9 V17 H6 V29 H24 V37 Z"/></svg>';
for (const k of Object.keys(DIRS)) { const b = document.createElement('button'); b.className = 'arrowp'; b.setAttribute('aria-label', WORDS.arrowName[k]); b.dataset.dir = k; b.innerHTML = ARROW_SVG; b.style.display = 'none'; b.onclick = () => pickArrow(k); targets.append(b); arrowBtns[k] = b; }
let growPlays = 0;
async function pickArrow(k) { if (!ready || !['arrow', 'result'].includes(step) || mode !== 'high') return; ready = false; firstAct(); counts.decisions++; arrow = k; beep(640, 0.08); voice('pin');
  for (const [q, b] of Object.entries(arrowBtns)) b.classList.toggle('chosen', q === k); const sec = growPlays ? 2 : 4; growPlays++; waited(sec); says(growPlays > 1 ? [WORDS.twice] : []);
  const me = stage.run; for (let i = 0; i < 3; i++) { dateBtns.forEach((b, j) => b.classList.toggle('chosen', j === i)); poolPatchTo(WEEKS[i]); const grow = R.weed.setSize(WEEKS[i], 0.8 * sec / 3 / SPEED); voice('drone'); await Promise.all([grow, wait(sec / 3)]); if (me !== stage.run) return; }   // (8 Dec 2026) the weed has finished growing before the next date or the result
  arrowBtns.downstream.classList.add('said');   // (plan round 1, item 4) Florence has now spoken of downstream: only that arrow may have the turning outline
  writeRecord(); if (step === 'arrow') { await holdOn([WORDS.grown], { say: says, tray: setActs, button: btn, next: WORDS.nextW }); if (me !== stage.run) return; showResult(true); } else { says([WORDS.grown, ...resultWords()]); ready = true; } }
// 6. The result
async function showResult(first) { step = 'result'; ready = false; tray([]); showArrows = true; const fading = []; for (const k of KINDS) if (!layers[k]) fading.push(setLayer(k, true, 0.6)); says(resultWords());
  if (first) { bright(); jingle(); evid.map(); }
  speech.hidden = true; writeRecord(); if (first) tell('end'); await Promise.all([wait(0.6), ...fading]); /* (8 Dec 2026) every layer has faded in before the way on appears */
  // (plan round 1, item 4) before any card: the arrows, handles, threads' pictures and legend fade (0.3 s), and the clear picture of the child's ring and
  // the Tracker's dotted guess holds for 2 seconds; then the ranger's card comes in at the right-hand edge, no wider than 340 pixels
  const me = stage.run; $('view').classList.add('clear'); await wait(0.3); await wait(2); if (me !== stage.run) return;
  speech.innerHTML = `<span class="who">${esc(WORDS.rangerWho)}</span>${esc(WORDS.ranger)}`; speech.hidden = false; speakable(speech);
  setActs([btn(WORDS.nextW, 'sun', finding)]); ready = true; }
// (backlog plan 1.5) what we found: card 9 comes up from the ring, is put in the case file, and the ranger says the next question (none after this level)
async function finding() { if (step !== 'result' || !ready) return; ready = false; step = 'finding'; setActs([]); const me = stage.run;
  await findingFlow({ part: 'picture', rec: readRecord(), scene: { s: sR, R, applyLook, reserveLook, wait: (sec) => wait(sec) }, say: says, tray: setActs, button: btn, colour: C, from: grip, sayWords: [WORDS.found], ranger: null });
  if (me !== stage.run) return; step = 'result'; says(resultWords()); const next = QS.get('next'); setActs([btn(next || WORDS.toMap, 'sun', goOn)]); ready = true; }
function goOn() { if (step !== 'result' || !ready) return; ready = false; counts.moveOn++; beep(660, 0.1); step = 'done'; writeRecord(); tell('next'); }

function writeRecord() { writePart('picture', { visited: [...visited], label: myLabel, labelTries: [...labelTries], ring: ring ? { x: Math.round(ring.x * 10) / 10, z: Math.round(ring.z * 10) / 10, r: Math.round(ring.r * 10) / 10, place: placeName(ring) } : null,
  threads: { ...threads }, lit: KINDS.filter((k) => threads[k]).length, rings: tried.map((t) => ({ ...t })), arrow, datesSeen: [...datesSeen].map((i) => WORDS.dateNames[i][0]), layersOn: KINDS.filter((k) => layers[k]) }); }

// =====================================================================================================================================================
// The tick: the reserve, the marks over the land, the ring, the steam, the drops, the fish
// =====================================================================================================================================================
const life = alive(sR, R); life.add(ranger); life.add(pipeFish); life.add(jumper);
// (repairs after the release of 9 December, repair 5) the ranger's canoe at the low look at the pool is a toy, not a button: a click rocks it 0.05
// radians each way over 0.6 seconds, with the sound of a paddle and one ring on the water beside it
// (closing the open items, 9 December, items F and G) the rock is one smooth movement out and back (the sine of the time over half a turn), as section F
// confirms for the canoe; its size 0.05 and its time 0.6 seconds are unchanged. The toy counts its starts and its sounds for window.wild.toyState
const canoeCount = { acts: 0, sounds: 0 }; let canoeZ0 = null;
{ const cn = R.machines.canoe; if (cn) { let rocking = false; cn.userData.machine = true;
  cn.act = async () => { if (rocking) return; rocking = true; canoeCount.acts++; canoeCount.sounds++; voice('paddle'); const a = cn.rotation.y; R.ring(cn.position.x + Math.cos(a) * 0.9, cn.position.z - Math.sin(a) * 0.9, 0.9);
    const z0 = cn.rotation.z; canoeZ0 = z0; await tw(0.6, (q) => { cn.rotation.z = z0 + Math.sin(q * Math.PI) * 0.05; }); cn.rotation.z = z0; canoeZ0 = null; rocking = false; };
  life.add(cn); } }
sR.tick = (t, dt) => { R.tick(t, dt); tickDrops(dt);
  // (plan round 2, item 9; repair) the crown's hiding is also applied after the reserve's own tick, every frame of the rise, in case anything sets it back
  if (crown && mode === 'rise') { const inC = crown.box.distanceToPoint(V.eye) <= 0.5; crown.tree.visible = !inC; crown.trunk.visible = inC; } overlays.visible = V.eye.y > 30;
  { const k = Math.max(0, Math.min(1, (V.eye.y - 30) / 10)); carpetTop.material.opacity = k; carpetTop.visible = k > 0.01; carpetUnder.visible = !!(lowNow && lowNow.k === 'pool'); underPiece.visible = carpetUnder.visible; }
  // (plan round 1, item 1) at the low look at the pool: the carpet dips 0.03 under each footfall and springs back in 0.4 s, and dips softly under the
  // pointer; the coot hops 0.15 and calls when the pointer comes on to it. Neither looks like a button
  if (lowNow && lowNow.k === 'pool' && mode === 'low' || pool.phase === 'walk') { const sf = Math.max(0, 1 - (performance.now() - footT) / 400); dipAt(0, footXZ[0], footXZ[1], 0.5, 0.03 * sf);
    const vr = $('view').getBoundingClientRect(); ndc.set((ptr[0] - vr.left) / vr.width * 2 - 1, -((ptr[1] - vr.top) / vr.height) * 2 + 1); ray.setFromCamera(ndc, cam);
    const onCoot = ray.intersectObject(R.animals.coot, true).length > 0; if (onCoot && !cootHover && !cootHop) { cootHop = true; voice('coot'); const c = R.animals.coot, y0 = c.position.y; tw(0.3, (q) => { c.position.y = y0 + Math.sin(q * Math.PI) * 0.15; if (q >= 1) cootHop = false; }); } cootHover = onCoot;
    const p = new THREE.Vector3(); if (!onCoot && ray.ray.intersectPlane(CARPET_PLANE, p) && weedAtP(p.x, p.z)) dipAt(2, p.x, p.z, 0.5, 0.03); else dipAt(2, 0, 0, 0.5, 0); }
  for (const s of steam) { const u = (t * 0.06 + s.userData.ph) % 1; s.position.set(s.userData.x + Math.sin(t * 0.3 + s.userData.ph * 9) * 1.5, 1 + u * 12, s.userData.z); s.material.opacity = Math.sin(u * Math.PI) * 0.35 * (mode === 'high' || mode === 'rise' ? 1 : 0.5); }
  if (pipeFish.visible) fishes.forEach((f) => { const [x, z] = f.userData.home, a = t * 0.6 + f.userData.ph; f.position.set(x + Math.sin(a) * 0.6, -0.05, z + Math.cos(a * 0.8) * 0.5); f.rotation.y = Math.atan2(Math.cos(a) * 0.6, -Math.sin(a * 0.8) * 0.4); });
  if (jumper.visible) { const u = ((performance.now() - jumper.userData.t0) / 1000 % 3.2) / 1.0; if (u < 1) { jumper.position.set(3.2 + u * 1.2, Math.sin(u * Math.PI) * 1.2 - 0.1, -39.2 - u * 0.3); jumper.rotation.z = (0.5 - u) * 1.4; if (u > 0.95 && !jumper.userData.splash) { jumper.userData.splash = true; R.ring(4.4, -39.5, 1.0); voice('rise'); } } else { jumper.position.y = -0.6; jumper.userData.splash = false; } }
  // (8 Dec 2026) Spotter's labels can be clicked only when the child can fly down to a patch; at any other time they are plain labels, not yellow
  const can = canPatch(); for (const p of Object.values(PATCHES)) { const hot = (stage.hover === p.pick || p.el.matches(':hover')) && can; p.edge.visible = hot; p.el.classList.toggle('hot', hot);
    if (p.el.getAttribute('aria-disabled') !== String(!can)) p.el.setAttribute('aria-disabled', String(!can)); }
  if (mode === 'platform') placeDroneLabel();
  placeMarks(); drawRing(); try { dodgeMarks(); } catch (e) { /* the ring is not built yet */ } shyLabels(); };

// (8 Dec 2026) no label lies under an arrow, a thread's picture, the legend, the ranger's words or another label: a label that would is moved the
// shortest way clear (at most 170 pixels), inside the picture, every frame
function dodgeMarks() {
  if (mode !== 'high') return;
  const vr = $('view').getBoundingClientRect(), pad = 8, obs = [];
  // (plan round 1, item 4 leftover, 9 Dec 2026) a label or a print that has just come in is still growing from 0.7 or 0.6 of its size (a 0.6-second
  // transition), so its measured box is too small and two labels could be let lie on each other: their boxes are worked out at their full size instead,
  // from where they are placed and their own width and height (the labels stand above their point, a print above and to the left of it)
  const full = (e) => { const w = e.offsetWidth, h = e.offsetHeight, x = vr.left + parseFloat(e.style.left), y = vr.top + parseFloat(e.style.top), left = e.classList.contains('print') ? x - w : x - w / 2;
    return { left, right: left + w, top: y - h, bottom: y, width: w, height: h }; };
  const add = (e, r = e && e.getBoundingClientRect()) => { if (!e || e.style.display === 'none') return; if (r.width > 1 && r.height > 1) obs.push(r); };
  for (const b of Object.values(arrowBtns)) add(b);
  if (gThreads.style.display !== 'none') { for (const g of tpics) add(g); add(knot); }
  for (const g of gOld.children) if (g.tagName === 'g') add(g);   // (repair, 9 Dec 2026) nor on an earlier ring's "n of 4" (it lay on "Carpet weed on water" in r1-l4-a/result.jpg)
  add(grip); add(handle); if (!speech.hidden) add(speech); if (legend.classList.contains('in')) add(legend);
  for (const m of MARKS) if (m.el.classList.contains('print') && m.el.classList.contains('in') && m.el.style.display !== 'none') add(m.el, full(m.el));   // (plan round 1, item 4) nor under a camera's print
  const hit = (a, b) => a.left < b.right + pad && a.right > b.left - pad && a.top < b.bottom + pad && a.bottom > b.top - pad;
  const order = MARKS.filter((m) => !m.fixed && m.el.classList.contains('in') && m.el.style.display !== 'none' && (m.el.classList.contains('ptag') || m.el.classList.contains('nottested')))
    .sort((a, b) => (b.el.classList.contains('mine') ? 1 : 0) - (a.el.classList.contains('mine') ? 1 : 0));
  for (const m of order) { const e = m.el, r = full(e); if (!r.width) continue;
    if (!obs.some((o) => hit(r, o))) { obs.push(r); continue; }
    const cands = []; for (const o of obs) cands.push([0, o.top - pad - 1 - r.bottom], [0, o.bottom + pad + 1 - r.top], [o.left - pad - 1 - r.right, 0], [o.right + pad + 1 - r.left, 0]);
    // (repair, 9 Dec 2026) the moves along one obstacle's edges could all be blocked by the prints and labels round about, and then the label stayed on
    // top of another ("Wood" under "Pollution" in r1-l4-a/layers4-fresh.jpg): every point of a 10-pixel grid within the same 170 pixels is tried as well
    for (let gx = -170; gx <= 170; gx += 10) for (let gy = -170; gy <= 170; gy += 10) if (gx || gy) cands.push([gx, gy]);
    cands.sort((a, b) => Math.hypot(a[0], a[1]) - Math.hypot(b[0], b[1]));
    let best = null;
    for (const [dx, dy] of cands) { if (Math.hypot(dx, dy) > 170) break; const q = { left: r.left + dx, right: r.right + dx, top: r.top + dy, bottom: r.bottom + dy };
      if (q.left < vr.left + 4 || q.right > vr.right - 4 || q.top < vr.top + 56 || q.bottom > vr.bottom - 4 || obs.some((o) => hit(q, o))) continue; best = [dx, dy]; break; }
    if (!best) { obs.push(r); continue; }
    e.style.left = `${parseFloat(e.style.left) + best[0]}px`; e.style.top = `${parseFloat(e.style.top) + best[1]}px`;
    obs.push({ left: r.left + best[0], right: r.right + best[0], top: r.top + best[1], bottom: r.bottom + best[1] }); } }

// sizes on the screen, for the checks of the brief: how tall a person is and how wide an animal is, in pixels (0 when it cannot be seen)
function sizeOf(o) { if (!o || !o.visible) return 0; const b = new THREE.Box3().setFromObject(o.body || o); let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity;
  for (const x of [b.min.x, b.max.x]) for (const y of [b.min.y, b.max.y]) for (const z of [b.min.z, b.max.z]) { const [px, py, pz] = toView(x, y, z); if (pz > 1) continue; x0 = Math.min(x0, px); x1 = Math.max(x1, px); y0 = Math.min(y0, py); y1 = Math.max(y1, py); }
  return x1 > x0 ? { w: Math.round(x1 - x0), h: Math.round(y1 - y0) } : 0; }
window.wild = { get step() { return step; }, get ready() { return ready; }, get mode() { return mode; }, get pool() { return pool.phase; }, record: () => { try { return localStorage.getItem(KEY) || ''; } catch (e) { return ''; } }, counts,
  get ring() { return ring ? { ...ring } : null; }, get threads() { return { ...threads }; }, get label() { return myLabel; }, get arrow() { return arrow; }, get layers() { return { ...layers }; },
  screen: (x, z, y = 0.4) => { const r = $('view').getBoundingClientRect(), [px, py] = toView(x, y, z); return [Math.round(r.left + px), Math.round(r.top + py)]; },
  debug: () => ({ eye: V.eye.toArray().map((v) => +v.toFixed(2)), at: V.at.toArray(), P: [P.x, P.y, P.z].map((v) => +v.toFixed(2)), ranger: ranger.getWorldPosition(new THREE.Vector3()).toArray().map((v) => +v.toFixed(2)), drone: drone.getWorldPosition(new THREE.Vector3()).toArray().map((v) => +v.toFixed(2)), fov: cam.fov }),
  crown: () => ({ why: crownWhy, box: crown ? [crown.box.min.toArray().map((v) => +v.toFixed(1)), crown.box.max.toArray().map((v) => +v.toFixed(1))] : null, eye0: [P.x - 1.4, P.y + 1.3, P.z + 2.2].map((v) => +v.toFixed(1)), log: crownLog.filter((e, i) => i % 6 === 0) }),
  sizes: () => ({ ranger: sizeOf(ranger), hoot: sizeOf(R.animals.hoot), nib: sizeOf(R.animals.nib), deer: sizeOf(R.animals.deer[0]), coot: sizeOf(R.animals.coot), fish: sizeOf(fishes[1]), jumper: sizeOf(jumper) }) };

// (closing the open items, 9 December, item G) the proof of the toys. window.wild.toys() lists each toy on show now with a point on it in pixels of the
// page that a real click reaches: the toy is the first thing the pointer's ray meets there, nearer than the water, and nothing on the page lies over the
// picture there. window.wild.toyState(name) gives how many times its act() has started, how many sounds that act() has called, and its moving value
const toyShown = (o) => { for (let q = o; q; q = q.parent) if (!q.visible) return false; return true; };
const toyOwner = (o) => { for (let q = o; q; q = q.parent) if (q.look || q.act || q.userData?.animal || q.userData?.person) return q; return null; };
const toyBlocks = (h) => { const o = h.object; if (!o.isMesh || !toyShown(o)) return false; return [].concat(o.material || []).some((m) => m.visible !== false && !(m.transparent && m.opacity < 0.35)); };
function toyPoint(obj, scene) { if (!obj || !toyShown(obj)) return null; obj.updateMatrixWorld(true); cam.updateMatrixWorld(); const b = new THREE.Box3().setFromObject(obj); if (b.isEmpty()) return null;
  const cr = canvas.getBoundingClientRect(), pj = (v) => { const q = v.clone().project(cam); return [cr.left + (q.x + 1) / 2 * cr.width, cr.top + (1 - q.y) / 2 * cr.height, q.z]; };
  const cs = []; for (const x of [b.min.x, b.max.x]) for (const y of [b.min.y, b.max.y]) for (const z of [b.min.z, b.max.z]) { const p = pj(new THREE.Vector3(x, y, z)); if (p[2] < 1) cs.push(p); } if (!cs.length) return null;
  const c = pj(b.getCenter(new THREE.Vector3())), x0 = Math.max(cr.left + 2, Math.min(...cs.map((p) => p[0]))), x1 = Math.min(cr.right - 2, Math.max(...cs.map((p) => p[0]))), y0 = Math.max(cr.top + 2, Math.min(...cs.map((p) => p[1]))), y1 = Math.min(cr.bottom - 2, Math.max(...cs.map((p) => p[1])));
  if (x1 < x0 || y1 < y0) return null;
  const pts = []; for (let i = 0; i <= 8; i++) for (let j = 0; j <= 8; j++) pts.push([x0 + (x1 - x0) * i / 8, y0 + (y1 - y0) * j / 8]); pts.sort((a, d) => Math.hypot(a[0] - c[0], a[1] - c[1]) - Math.hypot(d[0] - c[0], d[1] - c[1]));
  const rc = new THREE.Raycaster(), v2 = new THREE.Vector2(), ground = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0), gp = new THREE.Vector3(), water = R.water && R.water.mesh;
  for (const [x, y] of pts) { if (document.elementFromPoint(x, y) !== canvas) continue; v2.set((x - cr.left) / cr.width * 2 - 1, -((y - cr.top) / cr.height) * 2 + 1); rc.setFromCamera(v2, cam);
    const own = rc.intersectObject(obj, true).find(toyBlocks); if (!own || toyOwner(own.object) !== obj) continue;   // as reserve/alive.js finds whose answer counts
    const first = rc.intersectObjects(scene.children, true).find(toyBlocks); if (!first || first.distance < own.distance - 1e-4) continue;
    const w = water ? rc.intersectObject(water, false)[0] : null, gd = w ? w.distance : rc.ray.intersectPlane(ground, gp) ? rc.ray.origin.distanceTo(gp) : Infinity; if (gd < own.distance) continue;
    return { x: Math.round(x), y: Math.round(y) }; } return null; }
const TOYS = { canoe: { c: canoeCount, obj: () => R.machines.canoe, on: () => !!(R.machines.canoe && lowNow && lowNow.k === 'pool' && mode === 'low' && toyShown(R.machines.canoe)),
  value: () => R.machines.canoe.rotation.z, rest: () => (canoeZ0 != null ? canoeZ0 : R.machines.canoe.rotation.z), amp: 0.05, sec: 0.6 } };
window.wild.toys = () => Object.entries(TOYS).filter(([, t]) => t.on()).map(([name, t]) => { const p = toyPoint(t.obj(), sR.scene); return { name, x: p ? p.x : null, y: p ? p.y : null }; });
window.wild.toyState = (name) => { const t = TOYS[name]; if (!t) return null; return { acts: t.c.acts, sounds: t.c.sounds, value: +(+t.value()).toFixed(5), rest: +(+t.rest()).toFixed(5), amp: t.amp, sec: t.sec }; };

// =====================================================================================================================================================
// Start: on the platform, or at the step that ?at= asks for
// =====================================================================================================================================================
setScene(sR); start();
discGlass(DISCOVERIES, { slip: 'right' });
const AT = QS.get('at');
(async () => {
  if (!AT || AT === 'platform') { await atPlatform(); }
  else { dronePlate.visible = false; drone.visible = false; await atHigh(); ready = false;
    if (AT !== 'high') { for (const k of KINDS) { setLayer(k, true, 0.01); everOn.add(k); } step = 'patches'; says([WORDS.patches]); }
    if (AT === 'pool') { ready = true; await flyDown('pool'); }
    else if (AT.startsWith('low-') && PATCHES[AT.slice(4)]) { ready = true; await flyDown(AT.slice(4)); }
    else if (AT === 'ring' || AT === 'dates' || AT === 'arrow' || AT === 'result') { visited.add('pool'); visited.add('pipe'); PATCHES.pool.el.classList.add('visited'); PATCHES.pipe.el.classList.add('visited'); myLabel = WORDS.labels[1]; showMyLabel(); lowSeen = new Set(['pool', 'pipe']);
      if (AT === 'ring') await ringStep();
      else { ring = { x: 0, z: 15, r: 17.5 }; threads = holds(ring); tried.push({ x: 13.6, z: -21.2, r: R0, n: 1 }, { ...ring, n: KINDS.filter((k) => threads[k]).length });
        if (AT === 'dates') await datesStep();
        else { showDates(); [0, 1, 2].forEach((i) => datesSeen.add(i)); if (AT === 'arrow') { step = 'arrow'; says([WORDS.arrowAsk]); showArrows = true; ready = true; } else { arrow = 'downstream'; for (const [q, b] of Object.entries(arrowBtns)) b.classList.toggle('chosen', q === arrow); growPlays = 1; await showResult(true); } } } }
    else ready = true; }
})();
requestAnimationFrame(() => requestAnimationFrame(() => $('veil')?.classList.add('gone')));
// the sounds of the reserve begin only after the child's first press (reserve-sound.js)
