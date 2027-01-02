// Step 3 of Wildlife Detective, Rain on the River (BRIEF.md in this folder). In soft rain at 12:30 the child dips a bottle into the river at chosen
// points, tests the water at the bench of the Boathouse Lab, and settles a disagreement with Buoy 3. One scene: the shared reserve (../../reserve/)
// in the rain, with this level's bench, testers and river rack on the lab's deck (props.js). The camera stands on the deck, on the banks, over the
// bench and in the ranger's canoe.
// Addresses for checking: ?at=deck | bank | bench | second | buoy | canoe | trust | result, ?speed=N, ?next=<words>, ?ready, ?fx=on, ?plain.
// EVERY WORD ON SCREEN IS A PLACEHOLDER.
import { newScene, setScene, start, cam, tw, wait, ease, plate, project, QS, SPEED, canvas, resize, THREE } from '../../../level-kit/stage.js';
import * as stage from '../../../level-kit/stage.js';
import { btn, $, setPlace, says, esc } from '../../../level-kit/shell.js';
import { beep, chime, jingle } from '../../../level-kit/sound.js';
import { buildReserve, reserveLook, applyLook } from '../../reserve/reserve.js';
import { alive } from '../../reserve/alive.js';
import { ambience, voice } from '../../reserve/reserve-sound.js';
import { MINE, dipper } from '../../reserve/machines.js';
import { waterAt } from '../../reserve/layout.js';
import { Boxes, vcMat } from '../../reserve/common.js';
import * as P from './props.js';
import { pages, hold, point, ghost } from '../../../instruct/instruct.js';
import { speakable } from '../../../explorer/speak.js';   // the speaker button on the river scientist's sheet (../../game/PART-2-PLAN.md section 9.4)
import { glass as discGlass, found as discFound } from '../../../discovery/discovery.js';
import { DISCOVERIES } from '../../reserve/discoveries.js';
import { findingFlow } from '../../reserve/found-step.js';
import { pull } from '../../../engage/hand.js';
import { makeBursts } from '../../../engage/burst.js';
import { sfx } from '../../../engage/sound.js';
import { after, bright, heldBreath, unitAt } from '../../reserve/engage.js';

const PART = '3-rain-on-the-river', KEY = 'wildlife.v1';
// ---- the readings of the six sampling points and the four buoys (BRIEF.md, "The readings"). Florence's words and every tube are built from these --
// h is the height of blue in a tube (0 to 1, against the three bands: too little below 1/3, enough to 2/3, plenty above); murk is how much the water hides
const READ = {
  S1: { oxy: 'plenty', h: 0.86, tint: '#d3eaee', murk: 0.04, warm: 14 },
  S2: { oxy: 'plenty', h: 0.83, tint: '#f0cfa8', murk: 0.1, warm: 14 },
  S3: { oxy: 'plenty', h: 0.88, tint: '#d6ece4', murk: 0.03, warm: 13 },
  S4: { oxy: 'little', h: 0.16, tint: '#2c5524', murk: 0.95, warm: 15, weed: true },
  S5: { oxy: 'enough', h: 0.345, tint: '#7fa06e', murk: 0.6, warm: 15 },
  S6: { oxy: 'plenty', h: 0.8, tint: '#dccb9c', murk: 0.38, warm: 14 },
};
const POINTS = ['S1', 'S2', 'S3', 'S4', 'S5', 'S6'];
const BUOY_AT = { B1: 'S1', B2: 'S3', B3: 'S4', B4: 'S5' };              // which slot of the rack each buoy stands over
const buoyRead = { B1: 'Good', B2: 'Good', B3: 'Good', B4: 'Fair' };
// ---- the words, copied from BRIEF.md. Those marked (builder) are placeholders of this builder where the brief gives none: see QUESTIONS.md ---------
const WORDS = {
  name: { S1: 'The Upper Riffle', S2: 'Below the Old Pipe', S3: 'The mouth of Alder Brook', S4: 'Kingfisher Pool', S5: 'The Reedbeds', S6: 'The Estuary' },
  start: ['The buoys say the river is good. The angler says the fish have gone. Let us test the water ourselves. The rack holds three bottles. Click a place on the river to take a sample there.'],
  more: 'Click a place on the river to take a sample there.',                                                    // the last sentence of the start, for the later visits
  dip: ['Drag the dipper down into the yellow ring on the water.'],                                                 // (builder)
  full: ['The bottle is full. Take it back to the lab.'],                                                            // (builder)
  back: 'Back to the lab',
  handFirst: ['Drag the bottle on to each tester: the oxygen tube, the clearness tube and the strips.'],             // (builder)
  handNext: 'Drag the bottle on to the next tester.',                                                               // (builder)
  stand: ['Drag the next bottle on to the test stand.'],                                                            // (builder)
  tester: { oxygen: 'Oxygen', clear: 'Clearness', strips: 'Pollution strips', stand: 'Test stand' },                // (builder) names beside the testers
  poolFirst: ['Kingfisher Pool has too little oxygen for fish. One low reading could be chance. Two more bottles: which places would tell us whether it is real, and how far it goes?'],
  allFine: ['Everything we have tested is fine for fish. We have not tested everywhere. Two more bottles.'],
  twoMore: 'Take two more samples',                                                                                 // (builder)
  disagree: ['Buoy 3 says the oxygen is good. Your sample says there is too little. They cannot both be right. How shall we check?'],
  ask: 'Ask Buoy 3 again', second: 'Take a second sample beside Buoy 3', lift: 'Lift Buoy 3 out and look',
  askSaid: ['The same machine has given the same answer. That tells us nothing new.'],
  secondSaid: ['The second sample also has too little oxygen for fish.'],                                           // (builder)
  liftDo: ['Drag Buoy 3 up out of the water by its yellow plate.'],                                                 // (builder)
  weedDo: ['Buoy 3 has weed wrapped round it. Drag the weed away, or just click it.'], weedName: 'The weed on Buoy 3',   // the writer's words (docs/redesign/engagement/review/WORDS-WRITTEN.md, W-R-WD-1 and 2)
  liftSaid: ['Its sensor was wrapped in weed. Now that it is clean, Buoy 3 says Poor.'],                            // (builder)
  goOn: 'Go on',                                                                                                    // (builder)
  trustQ: ['For Kingfisher Pool, which do you trust?'],
  mine: 'My own samples', buoy: 'Buoy 3’s first answer',
  trustBuoy: ['You have chosen the buoy’s first answer. Your samples say otherwise. You can lift the buoy out to see why.'],
  seeRack: 'See the whole rack',                                                                                    // (builder)
  sci: 'So the trouble starts at the pool. Something there is using up the air in the water.',
  toMap: 'Go to the reserve map', again: 'Take more samples',
  againSay: ['Take another sample anywhere on the river, even at a place you have tested. We go round at twice the speed.'],   // (builder)
  notTested: 'Not tested', screen: 'The buoys', scientist: 'The river scientist', ranger: 'The ranger',            // (builder) the title of the buoys' screen
  buoyName: { B1: 'Buoy 1, Upper Riffle', B2: 'Buoy 2, the Fork', B3: 'Buoy 3, Kingfisher Pool', B4: 'Buoy 4, the Reedbeds' },
  buoyShort: { B1: 'Buoy 1', B2: 'Buoy 2', B3: 'Buoy 3', B4: 'Buoy 4' },
  // (backlog plan 6) the writer's words, WORDS-BACKLOG.md W1 to W5, E1, F4, R4 and J1
  told: ['Rain has stirred the river. The buoys on the screen give their readings. Now we will test the water ourselves.', 'Fill a bottle at a place on the river, and then put the bottle on a tester. Try it once.',
    'Buoy 3 says the oxygen in Kingfisher Pool is good. We can check what Buoy 3 says.'],
  askNew: ['Buoy 3 gave the same answer. Asking the same machine again is not a new check. Try a check that is different.'],
  cols: ['What Buoy 3 said', 'What you did', 'What it showed'],
  place: { S1: 'the Upper Riffle', S3: 'the mouth of Alder Brook', S4: 'Kingfisher Pool', S5: 'the Reedbeds', S6: 'the Estuary' },   // S2 waits for the writer (NEW-WORDS.md)
  readOxy: { plenty: (pl) => `At ${pl}, the oxygen is plenty for fish.`, enough: (pl) => `At ${pl}, the oxygen is enough for fish.`, little: (pl) => `At ${pl}, the oxygen is too little for fish.` },
  readClear: (pl, word) => word === 'clear' ? `At ${pl}, the water is clear.` : `At ${pl}, the water is ${word}.`,
  readStrip: (pl) => `At ${pl}, the pollution strip stayed white.`,
  found: { P: { yes: 'Kingfisher Pool has too little oxygen for fish.', no: 'We have not tested the water in Kingfisher Pool yet, and that is the place to test.' },
    O: { yes: 'The water below the Old Pipe is clean.', no: 'We did not test the water below the Old Pipe.' },
    B: { yes: 'Buoy 3 said the oxygen was good only because weed was wrapped round its sensor.', no: 'We have not yet seen why Buoy 3 says something different from the samples.' },
    U: 'We do not yet know what is using up the oxygen.' },
  rangerQ: { both: 'The water below the Old Pipe is clean, and the pool is short of oxygen. Now we need to see the whole reserve from above.',
    noPipe: 'The pool is short of oxygen, but we did not test below the Old Pipe, so we cannot leave the pipe out yet. Now we need to see the whole reserve from above.',
    noPool: 'We have not tested Kingfisher Pool yet. Take a sample there first, and then we will see the whole reserve from above.' },
  another: 'Take another sample', nextW: 'Next',
};
// the level's own clearness words (as in the record), used in the bench's sentence about each reading
const clearWord = (p) => READ[p].murk < 0.2 ? 'clear' : READ[p].murk < 0.5 ? 'a little cloudy' : 'murky';
const HOLD = { say: (ps) => says(ps), tray: (els) => setActs(els), button: (l, c, f) => btn(l, c, f), next: 'Next' };
// Florence's sentence about the rack, built from what the rack holds (the same data as the tubes)
function trustWords() { const s = buoyCheck.second > 0, l = buoyCheck.lifted;
  if (s && l) return ['Two samples agree, and the buoy’s sensor was covered in weed.']; if (s) return ['Two samples agree.']; if (l) return ['The buoy’s sensor was covered in weed.']; return ['Your sample says there is too little oxygen for fish.']; }
function resultWords() { const has = (p) => tubes.some((t) => t.p === p), out = [];
  if (has('S4')) { out.push(`The oxygen is too little for fish only at Kingfisher Pool${has('S5') ? ', and it is on the line at the Reedbeds, just below' : ''}.`);
    if (!has('S5')) out.push('We did not test the Reedbeds, just below.');                                                        // (builder)
    if (['S1', 'S2', 'S3'].some(has)) out.push('Above the pool the water is good.'); }
  else out.push('Everything we have tested is fine for fish. We did not test Kingfisher Pool.');                                  // (builder)
  if (new Set(tubes.map((t) => t.p)).size > 1) out.push('The water is about as warm everywhere, so warmth is not the cause.');
  out.push(has('S2') ? 'Every pollution strip stayed white, even below the Old Pipe.' : 'Every strip we used stayed white. We did not test below the Old Pipe.');
  return [out.join(' ')]; }

// ---- the record, the messages to the page that holds this one, and the counts ------------------------------------------------------------------
const readRecord = () => { try { const r = JSON.parse(localStorage.getItem(KEY)); return r && typeof r === 'object' && !Array.isArray(r) ? r : {}; } catch (e) { return {}; } };
const writePart = (part, value) => { try { localStorage.setItem(KEY, JSON.stringify({ ...readRecord(), [part]: value })); } catch (e) { /* the level still plays without the record */ } };
// ?ready: the ready-made record of the levels before this one (their sample paths), so that the level can be played alone
if (QS.has('ready') && !readRecord().colour) { try { localStorage.setItem(KEY, JSON.stringify({ ...readRecord(), colour: 'turquoise', quiet: ['kingfisher', 'fish', 'dragonfly', 'otter', 'heron'],
  ripple: { fork: 'guess', footbridge: 'signs', answer: 'food', journeys: 1 } })); } catch (e) { /* none */ } }
const framed = (() => { try { return window.parent !== window; } catch (e) { return true; } })();
const tell = (what) => { try { if (framed) window.parent.postMessage({ wildlife: what, part: PART }, '*'); } catch (e) { /* alone */ } };
const counts = { moveOn: 0, decisions: 0, longestWait: 0, firstAction: null };
const waited = (sec) => { counts.longestWait = Math.max(counts.longestWait, Math.round(sec * 10) / 10); };
const firstAct = () => { if (counts.firstAction == null) counts.firstAction = Math.round(performance.now() / 100) / 10; };
const colour = ['coral', 'turquoise', 'sky', 'rose'].includes(readRecord().colour) ? readRecord().colour : 'turquoise', C = MINE[colour];
document.documentElement.style.setProperty('--c', C);
let step = 'loading', ready = false, G = 1;               // G: 2 on the try-again round, when the glides play at twice the speed
const T = (sec) => sec / G;
// what the child has done
const order = [];                 // every sample taken, in order: { p, n } (n: the bottle's number)
const waiting = [];               // bottles brought back and not yet tested: { p, obj }
const tubes = [];                 // every tested tube in the rack: { p, obj, k (its place in its slot), second }
const buoyCheck = { asked: 0, second: 0, lifted: false, trust: null, log: [] };
let handDone = false, round = 1, disagreed = false;

window.wild = { get step() { return step; }, get ready() { return ready; }, record: () => { try { return localStorage.getItem(KEY) || ''; } catch (e) { return ''; } }, counts,
  get colour() { return colour; }, get order() { return order.map((o) => o.p); }, get tubes() { return tubes.map((t) => t.p); }, get buoy() { return { ...buoyCheck }; },
  get said() { return $('say').textContent; },
  // what the picture shows at a point (for the builders): the nearest thing hit, its material's colour and emissive, and how many vertices it has
  probe: (x, y) => { const r = canvas.getBoundingClientRect(), rc = new THREE.Raycaster(); rc.setFromCamera(new THREE.Vector2((x - r.left) / r.width * 2 - 1, -((y - r.top) / r.height) * 2 + 1), cam);
    const h = rc.intersectObjects(sR.scene.children, true).filter((q) => q.object.visible && q.object.isMesh)[0]; if (!h) return 'nothing';
    const o = h.object, m = Array.isArray(o.material) ? o.material[0] : o.material, path = []; for (let p = o; p; p = p.parent) path.push(p.name || p.type);
    return JSON.stringify({ dist: +h.distance.toFixed(2), point: h.point.toArray().map((v) => +v.toFixed(2)), path: path.slice(0, 5), mat: m && m.type, colour: m && m.color && m.color.getHexString(), emissive: m && m.emissive && m.emissive.getHexString(), vc: !!(m && m.vertexColors), verts: o.geometry.attributes.position.count }); },
  where: (name) => { const f = WHERE[name]; if (!f) return null; const r = canvas.getBoundingClientRect(); return project(...f(), r); }, at: (x, y, z) => project(x, y, z, canvas.getBoundingClientRect()) };
const WHERE = {};
let weedTo = null; window.wild.weedWay = () => weedTo;   // for the proof script: where the pull of the weed ends, in pixels of the page

setPlace({ number: 5, town: 'Wildlife Detective,', level: 'Rain on the River' });
// the pile of evidence in the top right: a photograph, a paw print, a tube and a map. The tube fills in at the end of this level
const evid = (() => { const top = document.querySelector('.top'), ev = document.createElement('div'); ev.className = 'evid'; ev.setAttribute('role', 'img');
  const pics = ['<rect x="4" y="6" width="22" height="18" rx="3"/><circle cx="15" cy="15" r="5"/>', '<ellipse cx="15" cy="19" rx="6" ry="5"/><circle cx="8" cy="10" r="2.6"/><circle cx="13" cy="7" r="2.6"/><circle cx="18" cy="7" r="2.6"/><circle cx="23" cy="10" r="2.6"/>', '<path d="M11 4h8M12 4v17a3 3 0 0 0 6 0V4"/><path d="M12 14h6"/>', '<path d="M4 8l7-3 8 3 7-3v18l-7 3-8-3-7 3z"/><path d="M11 5v18M19 8v18"/>'];
  ev.innerHTML = pics.map((d) => `<svg viewBox="0 0 30 30" aria-hidden="true">${d}</svg>`).join(''); if (top) top.insertBefore(ev, document.getElementById('label'));
  const svgs = ev.querySelectorAll('svg'), rec = readRecord(); if (rec.cameras) svgs[0].classList.add('on'); if (rec.ripple) svgs[1].classList.add('on'); if (rec.water) svgs[2].classList.add('on');
  const label = () => ev.setAttribute('aria-label', `Your evidence: ${[...svgs].filter((s) => s.classList.contains('on')).length} of four kinds`); label();
  return { tube() { svgs[2].classList.add('on', 'new'); label(); } }; })();
const right = document.querySelector('.band .right'), acts = document.createElement('div'); acts.id = 'acts'; right.append(acts);
const setActs = (els) => acts.replaceChildren(...els);
const targets = document.createElement('div'); targets.id = 'targets'; $('view').append(targets);
const posts = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); posts.setAttribute('class', 'posts');
const peek = document.createElement('div'); peek.id = 'peek'; peek.innerHTML = '<div class="disc"></div><div class="water"></div>'; $('view').append(peek);

// =====================================================================================================================================================
// The reserve in the rain, and this level's things on the Boathouse Lab's deck
// =====================================================================================================================================================
const sR = newScene(60); sR.minAspect = 1.7;
const R = buildReserve(sR, { weed: 'today', cleared: 'all', life: 'quiet', people: { scientist: [-7.0, 0.46, -18.27, -2.5], ranger: [6.3, 0, 20.2, 0, true] } });
// The rain look of the reserve, made brighter and stronger in colour for this level (the brief's first likely fault: the rain must not grey the picture
// out). The reserve's own look is not changed; this copy belongs to the level (see NOTES.md)
const RAIN = { ...reserveLook('rain'), sky: ['#8796a8', '#b9c3ce', '#dfe4e8'], hemi: ['#eef3f8', '#62804f', 2.25], fog: ['#b8c3cd', '#d2d9df', 0.0105], sunPow: 1.05, sunCol: '#eef2f7',
  water: ['#33505e', '#7b93a2', '#2a4230', '#5b4a3a', '#dfe7ee'], mist: [0.018, 0.4, '#d6dde3'], glint: 0.55, bloom: 0.5, reflK: 1 };
const LOOK = QS.has('greyrain') ? reserveLook('rain') : RAIN;
let lookAt = [-6, 0];
const light = (centre) => { lookAt = centre; applyLook(sR, LOOK, { centre, half: 60 }); };
light([-6, 0]);
const LAB = R.buildings.lab, DECK = LAB.deckY, sci = R.people.scientist, ranger = R.people.ranger;
// the bench across the south end of the deck, just under the awning's edge; the curtain of drops falls behind it
// (the bench stands across the deck a little north of its open south end, so that the camera can stand at that end and look out over the river)
const BZ = -18.62;
const BENCH = { x: -8.55, z: BZ, w: 2.5, d: 0.9, y: DECK, top: DECK + 0.92 };
P.testBench(R.group, BENCH);
const TOP = BENCH.top;
// the three testers stand on a tray at the left end of the bench, the crate of bottles at the right end, and the river rack runs along the back
// on a raised step, so that its tubes stand clear above the testers
const oxy = P.oxygenTube(R.group, [-7.72, TOP, BZ - 0.12]), clr = P.clearTube(R.group, [-8.1, TOP, BZ - 0.12]), jar = P.stripJar(R.group, [-8.45, TOP, BZ - 0.14]);
P.standTray(R.group, [-8.08, TOP - 0.005, BZ - 0.14], 1.05);
// the shelf: high enough that, seen from where the child stands, the rack's tubes stand just above the testers and never behind them
const RISE = 0.58; { const b = new Boxes(); b.box(-8.55, TOP + RISE - 0.05, BZ + 0.33, 2.46, 0.05, 0.34, '#7a5c40', { top: '#9a7650' });
  for (const x of [-7.36, -9.74]) b.box(x, TOP, BZ + 0.33, 0.07, RISE - 0.05, 0.3, '#6f563e'); R.group.add(b.mesh(vcMat('plain'))); }
const rack = P.riverRack(R.group, { x: -8.55, y: TOP + RISE, z: BZ + 0.3, len: 2.2 });
const box = P.crate(R.group, [-9.3, TOP, BZ - 0.2], 3);
// the bottle being tested waits at the front of the bench, between the testers and the crate
const TESTSPOT = new THREE.Vector3(-8.8, TOP, BZ - 0.3);
// where the scientist stands: beside the bench's left end, turned towards it and towards the child
// (repair of 7 Dec 2026: he is drawn at 0.7 of his size and stands just past the bench's end, so that from the bench and the rack he is seen whole,
// with his face inside the picture, instead of as a large block cut by the frame)
// (plan round 1, item 7) 0.8 further from the camera along the bench view's line, which runs straight along +z
const SCI_AT = [-6.8, BZ + 0.85 + 0.8, -2.55];
sci.scale.setScalar(0.7);
// the names of the three bands, beside the right end of the rack (the band board's own words are hidden behind the tubes)
const bandWords = P.BAND_ROWS.map(([words], i) => { const pl = plate(sR, words, rack.localToWorld(new THREE.Vector3(-1.2, 0.07 + (2 - i + 0.5) / 3 * P.TUBE_H, 0.12)).toArray(), `bandname b${3 - i}`); pl.hide = true; return pl; });
sci.position.set(SCI_AT[0], DECK, SCI_AT[1]); sci.rotation.y = SCI_AT[2];
// the awning's edge runs at z = -16; its height falls slightly towards the west
P.dripCurtain(R.group, -10.15, -6.65, -15.96, (x) => 3.36 + (x + 6.6) * 0.14 * 0.55, DECK + 0.02, 54);
// the screen of the buoys on the lab's wall, with the four violet readings
// (the reserve's screen plane sits a hair inside its dark backing box, so only the box shows; for the opening picture this level brings it 4 cm
// forward, and puts it back afterwards, because from the bench it would be seen edge-on as a smear of tilted words at the left)
const SCREEN_X = LAB.screen.position.x, screenForward = (on) => { LAB.screen.position.x = SCREEN_X - (on ? 0.04 : 0); };
// (backlog plan 6) the lab's 12:30 clock was removed: no task used it
const screen = P.buoyScreen(LAB.screen, ['B1', 'B2', 'B3', 'B4'].map((id) => ({ id, name: WORDS.buoyName[id], get value() { return buoyRead[id]; } })), WORDS.screen);
// the canoe waits beside Buoy 3 in the pool, with the ranger sitting in it
// the canoe lies alongside the buoy, south of it; the camera looks at both from the north-west, so that the ranger never stands between
const canoe = R.machines.canoe, b3 = R.machines.buoys.B3; canoe.position.set(b3.position.x - 0.2, 0, b3.position.z + 1.3); canoe.rotation.y = Math.PI / 2;
canoe.add(ranger); ranger.position.set(0, 0.05, 0.2); ranger.rotation.y = Math.PI / 2 + 0.2; ranger.scale.setScalar(0.85);
// the dipper, which the level moves to each bank
const dip = dipper(R.group, [0, 0, 0], {}); dip.visible = false; const dipBottle = dip.bottle;
// the weed that the bottle brings up from Kingfisher Pool, trailing from its bottom
const dipWeed = (() => { const b = new Boxes(); for (let i = 0; i < 6; i++) b.box(-0.06 + i * 0.024, -0.3 - (i % 3) * 0.06, (i % 2) * 0.03 - 0.015, 0.018, 0.3 + (i % 3) * 0.08, 0.018, ['#86c43c', '#79b336', '#9bd14a'][i % 3]); const m = b.mesh(vcMat('plain')); m.visible = false; dipBottle.add(m); return m; })();
R.clearFlora(-8.5, -17.5, 2.5, ['alder', 'willow', 'oak', 'hazel']);

// ---- the camera: one view at a time, set from an eye, a point to look at and an angle of view; glides move it -------------------------------------
const V = { eye: new THREE.Vector3(-8.2, DECK + 1.7, -19.9), at: new THREE.Vector3(-6.8, 0.8, 6), fov: 56 };
let pressed = false; window.addEventListener('pointerdown', () => { pressed = true; }, true); window.addEventListener('pointerup', () => { pressed = false; }, true);
sR.camera = (c) => { const min = sR.minAspect, f = V.fov * Math.PI / 180; c.fov = c.aspect >= min ? V.fov : 2 * Math.atan(Math.tan(f / 2) * min / c.aspect) * 180 / Math.PI;
  c.position.copy(V.eye); c.lookAt(V.at); c.near = 0.05; c.far = 700; };
const VIEWS = {
  deck: { eye: [-8.7, DECK + 2.0, -15.55], at: [-5.2, -0.3, 15], fov: 60 },
  screen: { eye: [-8.75, DECK + 2.1, -16.35], at: [-6.75, DECK + 1.75, -18.25], fov: 50 },               // the opening, at the buoys' screen
  // (plan round 1, item 7) the bench and the rack views: eye and aim both moved by +0.7 in x
  bench: { eye: [-7.8, TOP + 1.12, BZ - 2.05], at: [-7.8, TOP + 0.42, BZ + 0.3], fov: 46 },
  rack: { eye: [-7.6, TOP + 1.35, BZ - 2.3], at: [-7.8, TOP + 0.9, BZ + 0.35], fov: 40 },
  peek: { eye: [-8.1, TOP + 1.25, BZ - 0.14], at: [-8.1, TOP, BZ - 0.1], fov: 40 },
  canoe: { eye: [b3.position.x - 3.3, 1.5, b3.position.z - 2.6], at: [b3.position.x - 0.1, 0.95, b3.position.z + 0.5], fov: 54 },
};
// the six bank views: low on the bank, 1 unit up, looking across the water. dip: where the dipper goes in; post: where the dipper leans; place: for the sound
const BANKS = {
  S1: { eye: [-2.6, 0, -47.2], at: [4.5, 0.2, -30], place: 'upperRiffle' },
  S2: { eye: [14.3, 0, -18.6], at: [-6, 0.8, -21.5], place: 'oldPipe' },
  S3: { eye: [-22.6, 0, -3.4], at: [-14, 0.2, 12], place: 'fork' },
  S4: { eye: [24.5, 0, 26.5], at: [8, 0.3, 18], place: 'kingfisherPool' },
  S5: { eye: [-11.4, 0, 43.2], at: [4, 0.5, 40], place: 'reedbeds' },
  S6: { eye: [-27.6, 0, 66.2], at: [6, 0.2, 76], place: 'estuary', reach: 2.6 },               // past the pale shallows, into the water
};
for (const b of Object.values(BANKS)) { b.eye[1] = R.groundAt(b.eye[0], b.eye[2]) + 1; b.fov = 54;
  // the dipping place: the first open water straight ahead, a little way out; the post stands on the bank to the right
  const dx = b.at[0] - b.eye[0], dz = b.at[2] - b.eye[2], L = Math.hypot(dx, dz), fx = dx / L, fz = dz / L; let d = 0.5; while (d < 30 && waterAt(b.eye[0] + fx * d, b.eye[2] + fz * d) < 0.6) d += 0.25;
  const out = b.reach || 0.9; b.edge = d; b.dip = [b.eye[0] + fx * (d + out), 0, b.eye[2] + fz * (d + out)]; const rx = -fz, rz = fx; b.post = [b.eye[0] + fx * (d - 0.55) - rx * 1.15, b.eye[2] + fz * (d - 0.55) - rz * 1.15]; b.right = [-rx, -rz];
  R.clearFlora(b.eye[0] + fx * d * 0.5, b.eye[2] + fz * d * 0.5, d * 0.5 + 1.6, ['reed', 'sedge', 'grass', 'fern', 'flowers', 'marram']); R.clearFlora(b.eye[0], b.eye[2], 2.2); }
// the canoe view also has a dipping place beside the buoy, and the dipper leans on the canoe's side
BANKS.B3 = { ...VIEWS.canoe, place: 'kingfisherPool', dip: [b3.position.x - 1.3, 0, b3.position.z - 0.2], post: null };
// (plan round 2, item 5) a lit timber panel of five planks, hung on the room side of the cabin's wall (x about -6.77) 0.03 in front of it, over
// the part of the wall that the bench and rack views see, from the deck to the eave (found with shot.mjs --probe: z -19.8 to -16.5, y 0.46 to 3.15).
// It belongs to this level only; the reserve's building is not changed. If it would cut through the scientist, it stops 0.15 short of her.
// ?panelemis=3a2a18 or 4a3620: the brighter glows the plan allows if the panel still reads dark
const PANEL = (() => { const face = -6.77 - 0.03, x = face - 0.015, y0 = DECK, y1 = 3.14, z0 = -20.6; let z1 = -16.45;
  sci.updateMatrixWorld(true); const sb = new THREE.Box3(), part = new THREE.Box3();
  sci.traverseVisible((o) => { if (o.isMesh && o.geometry) { if (!o.geometry.boundingBox) o.geometry.computeBoundingBox(); part.copy(o.geometry.boundingBox).applyMatrix4(o.matrixWorld); sb.union(part); } });
  if (!sb.isEmpty() && sb.max.x > face - 0.03 && sb.min.z < z1 && sb.max.z > z0) z1 = sb.min.z - 0.15;
  // (repairs after the release of 9 December, repair 5) the group stands at the panel's middle, so that it rocks about its own middle when clicked
  const g = new THREE.Group(), H = y1 - y0, emis = `#${QS.get('panelemis') || '2c1f12'}`, cy = (y0 + y1) / 2, cz = (z0 + z1) / 2; g.position.set(x, cy, cz);
  for (let i = 0; i < 5; i++) { const m = new THREE.Mesh(new THREE.BoxGeometry(0.03, H / 5 - 0.02, z1 - z0), new THREE.MeshLambertMaterial({ color: i % 2 ? '#8d6b47' : '#9a7650', emissive: emis }));
    m.position.set(0, y0 + (i + 0.5) * H / 5 - cy, 0); m.receiveShadow = true; g.add(m); }
  R.group.add(g); return { g, face, y0, y1, z0, z1 }; })();
const setView = (v) => { V.eye.set(...v.eye); V.at.set(...v.at); V.fov = v.fov; };
// a glide: the camera flies along a curve from where it is to a view. Long flights rise over the trees; short ones stay low
async function glideTo(v, sec, o = {}) { const me = stage.run, a = { eye: V.eye.clone(), at: V.at.clone(), fov: V.fov }, e1 = new THREE.Vector3(...v.eye), a1 = new THREE.Vector3(...v.at), dist = a.eye.distanceTo(e1);
  const pts = [a.eye.clone()]; for (const q of o.via || []) pts.push(new THREE.Vector3(...q)); if (o.outOfLab) pts.push(new THREE.Vector3(a.eye.x + 0.3, a.eye.y + 0.2, -14.6));
  if (dist > 12) { const mid = a.eye.clone().lerp(e1, 0.5); mid.y = Math.max(a.eye.y, e1.y) + Math.min(14, dist * 0.22); pts.push(mid); }
  if (o.intoLab) pts.push(new THREE.Vector3(e1.x + 0.3, e1.y + 0.25, -14.6)); pts.push(e1.clone());
  const curve = pts.length > 2 ? new THREE.CatmullRomCurve3(pts, false, 'centripetal') : null; waited(sec * G > 0 ? T(sec) : 0);
  let lastLight = 0;
  await tw(T(sec), (k) => { const e = Math.max(0, Math.min(1, ease(Math.max(0, Math.min(1, k))))); if (curve) V.eye.copy(curve.getPointAt(e)); else V.eye.lerpVectors(a.eye, e1, e); V.at.lerpVectors(a.at, a1, ease(Math.min(1, k * 1.25))); V.fov = a.fov + (v.fov - a.fov) * e;
    const now = performance.now(); if (now - lastLight > 250) { lastLight = now; light([V.eye.x + (V.at.x - V.eye.x) * 0.3, V.eye.z + (V.at.z - V.eye.z) * 0.3]); } });
  if (me !== stage.run) return false; setView(v); light([v.eye[0] + (v.at[0] - v.eye[0]) * 0.3, v.eye[2] + (v.at[2] - v.eye[2]) * 0.3]); return true; }

// ---- the reserve's own tick, and the level's after it ------------------------------------------------------------------------------------------
const extra = [], bursts = makeBursts(THREE, sR.scene);
sR.tick = (t, dt) => { bursts.tick(dt); R.tick(t, dt); P.tickProps(t, dt); for (const f of [...extra]) f(t, dt); };
const life = alive(sR, R); for (const o of [oxy, clr, jar, box, dip, rack]) life.add(o);
// (repairs after the release of 9 December, repair 5) two toys on the lab's wall, neither of them a button (no outline, no yellow, no pointer hand):
// the timber panel creaks and rocks 0.01 radians and back in 0.4 seconds (backlog plan 6: the clock toy went with the clock)
// (closing the open items, 9 December, item G) each toy counts its starts and its sounds for window.wild.toyState
const panelCount = { acts: 0, sounds: 0 };
{ const g = PANEL.g; g.userData.machine = true; let rocking = false;
  g.act = async () => { if (rocking) return; rocking = true; panelCount.acts++; panelCount.sounds++; voice('creak'); await tw(0.4, (k) => { g.rotation.x = Math.sin(k * Math.PI) * 0.01; }); g.rotation.x = 0; rocking = false; };
  life.add(g); }
// (closing the open items, 9 December, item G) the proof of the toys. window.wild.toys() lists each toy on show now with a point on it in pixels of the
// page that a real click reaches: the toy is the first thing the pointer's ray meets there, nearer than the water, and nothing on the page lies over the
// picture there. window.wild.toyState(name) gives how many times its act() has
// started, how many sounds that act() has called, and its moving value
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
const TOYS = {
  panel: { c: panelCount, on: () => toyShown(PANEL.g), point: () => toyPoint(PANEL.g, sR.scene), value: () => PANEL.g.rotation.x, rest: () => 0, amp: 0.01, sec: 0.4 } };
window.wild.toys = () => Object.entries(TOYS).filter(([, t]) => t.on()).map(([name, t]) => { const p = t.point(); return { name, x: p ? p.x : null, y: p ? p.y : null }; });
window.wild.toyState = (name) => { const t = TOYS[name]; if (!t) return null; return { acts: t.c.acts, sounds: t.c.sounds, value: +(+t.value()).toFixed(5), rest: +(+t.rest()).toFixed(5), amp: t.amp, sec: t.sec }; };

// =====================================================================================================================================================
// Targets over the picture: yellow rings, yellow plates to drag by, and their names beside them
// =====================================================================================================================================================
const vrect = () => $('view').getBoundingClientRect();
function toView(p) { const r = canvas.getBoundingClientRect(), vr = vrect(), [x, y] = project(...(p.isVector3 ? p.toArray() : p), r); return [x - vr.left + 0, y - vr.top]; }
const VH = () => vrect().height, VW = () => vrect().width;
function label(text, at, size, side, cls = '') { const l = document.createElement('div'); l.className = `tlabel ${cls}`; l.textContent = text; l.style.visibility = 'hidden'; targets.append(l);
  const w = l.offsetWidth, h = l.offsetHeight, g = size / 2 + 10; let x = at[0], y = at[1];
  if (side === 'right') { x += g; y -= h / 2; } else if (side === 'left') { x -= g + w; y -= h / 2; } else if (side === 'below') { x -= w / 2; y += g; } else { x -= w / 2; y -= g + h; }
  const vw = VW(), vh = VH(); x = Math.max(8, Math.min(vw - w - 8, x)); y = Math.max(70, Math.min(vh - h - 6, y)); l.style.left = `${x}px`; l.style.top = `${y}px`; l.style.visibility = ''; return l; }
// (plan round 1, item 11) the dodge rule of level 4: two names that come within 8 pixels of each other are moved apart, up and down, until they are
// 8 pixels clear, each by at most 170 pixels, and always inside the picture
function dodgeLabels(list) { const vh = VH(), box = (l) => ({ x: l.offsetLeft, y: l.offsetTop, w: l.offsetWidth, h: l.offsetHeight }), moved = new Map(list.map((l) => [l, 0]));
  for (let pass = 0; pass < 6; pass++) { let any = false;
    for (let i = 0; i < list.length; i++) for (let j = i + 1; j < list.length; j++) { const a = box(list[i]), b = box(list[j]);
      if (a.x > b.x + b.w + 8 || b.x > a.x + a.w + 8 || a.y > b.y + b.h + 8 || b.y > a.y + a.h + 8) continue;
      // the higher of the two goes up and the lower goes down, each by half of what is needed
      const [hi, lo, H, L] = a.y + a.h / 2 <= b.y + b.h / 2 ? [list[i], list[j], a, b] : [list[j], list[i], b, a], need = H.y + H.h + 8 - L.y, half = need / 2;
      const up = Math.min(half, 170 - Math.abs(moved.get(hi)), H.y - 70), down = Math.min(need - Math.max(0, up), 170 - Math.abs(moved.get(lo)), vh - 6 - (L.y + L.h));
      if (up > 0) { hi.style.top = `${H.y - up}px`; moved.set(hi, moved.get(hi) - up); any = true; } if (down > 0) { lo.style.top = `${L.y + down}px`; moved.set(lo, moved.get(lo) + down); any = true; } }
    if (!any) break; } }
function ring(name, text, at, size, side, on) { const b = document.createElement('button'); b.className = 'ring'; b.setAttribute('aria-label', text); b.dataset.name = name;
  b.style.width = b.style.height = `${size}px`; b.style.left = `${at[0]}px`; b.style.top = `${at[1]}px`; targets.append(b);
  const l = text ? label(text, at, size, side) : null; const go = () => { if (b.classList.contains('done')) return; on(b, l); }; b.onclick = go; if (l) l.onclick = go; return { b, l, at, size }; }
const GRIP = { dipper: '<svg viewBox="0 0 46 46"><path d="M10 6 L30 34"/><rect x="26" y="30" width="12" height="12" rx="3"/></svg>', bottle: '<svg viewBox="0 0 46 46"><path d="M19 5h8M20 5v8l-6 6v20a3 3 0 0 0 3 3h12a3 3 0 0 0 3-3V19l-6-6V5"/><path d="M14 27h18"/></svg>',
  up: '<svg viewBox="0 0 46 46"><path d="M23 40V8M11 20l12-12 12 12"/></svg>' };
const clearTargets = () => { targets.replaceChildren(); posts.replaceChildren(); targets.append(posts); grabbed = null; };
const settle = () => wait(0.5);
WHERE.ring = () => null;

// ---- dragging: the thing follows the pointer on a plane facing the camera; within 60 pixels of a target it snaps; elsewhere it goes back -----------
// Every drag can also be done as two clicks: click the plate (the thing is chosen and lifts), then click the target.
let grabbed = null;
function draggable({ obj, grip, icon, name, targetsOf, onDrop, lift = 0.06, vertical = false, onMove }) {
  const g = document.createElement('button'); g.className = 'grip'; g.innerHTML = GRIP[icon] || ''; g.setAttribute('aria-label', name); const at = toView(grip); g.style.left = `${at[0]}px`; g.style.top = `${at[1]}px`; targets.append(g);
  const home = obj.position.clone(), homeRot = obj.rotation.clone(), plane = new THREE.Plane(), ray = new THREE.Raycaster(), v2 = new THREE.Vector2(), hit = new THREE.Vector3(), off = new THREE.Vector3(); let down = null, moved = false, snapT = null, gone = false;
  const ndc = (e) => { const r = canvas.getBoundingClientRect(); v2.set((e.clientX - r.left) / r.width * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1); ray.setFromCamera(v2, cam); };
  const near = (e) => { const vr = vrect(), x = e.clientX - vr.left, y = e.clientY - vr.top; let best = null, bd = 1e9; for (const t of targetsOf()) { const d = Math.hypot(t.at[0] - x, t.at[1] - y); if (d < Math.max(60, t.size / 2 + 12) && d < bd) { bd = d; best = t; } } return best; };
  const follow = (e) => { const vr = vrect(); g.style.left = `${e.clientX - vr.left}px`; g.style.top = `${e.clientY - vr.top}px`;
    if (vertical) { if (onMove) onMove(Math.max(0, Math.min(1, (down.y - e.clientY) / (VH() * 0.32)))); }
    else { ndc(e); if (ray.ray.intersectPlane(plane, hit)) { const p = hit.clone().sub(off); obj.parent.worldToLocal(p); obj.position.copy(p); } }
    const t = near(e); if (t !== snapT) { if (snapT) snapT.b.classList.remove('snap'); snapT = t; if (t) { t.b.classList.add('snap'); voice('chink'); } } };
  const back = async () => { voice('plop'); const from = obj.position.clone(); g.classList.remove('held'); const a = toView(grip); g.style.left = `${a[0]}px`; g.style.top = `${a[1]}px`; if (onMove) onMove(0);
    await tw(0.35, (k) => { obj.position.lerpVectors(from, home, ease(k)); }); obj.rotation.copy(homeRot); };
  const done = (t) => { gone = true; g.remove(); grabbed = null; for (const q of targetsOf()) q.b.classList.remove('snap'); onDrop(t); };
  g.addEventListener('pointerdown', (e) => { if (gone || !ready) return; e.preventDefault(); g.setPointerCapture(e.pointerId); down = { x: e.clientX, y: e.clientY }; moved = false;
    const wp = new THREE.Vector3(); obj.getWorldPosition(wp); const n = new THREE.Vector3(); cam.getWorldDirection(n); plane.setFromNormalAndCoplanarPoint(n, wp); ndc(e); if (ray.ray.intersectPlane(plane, hit)) off.copy(hit).sub(wp); else off.set(0, 0, 0); });
  g.addEventListener('pointermove', (e) => { if (!down || gone) return; if (!moved && Math.hypot(e.clientX - down.x, e.clientY - down.y) > 6) { moved = true; g.classList.add('held'); document.body.classList.add('dragging'); grabbed = null; g.classList.remove('chosen'); } if (moved) follow(e); });
  const up = (e) => { if (!down || gone) return; const was = down; down = null; document.body.classList.remove('dragging');
    if (!moved) { grabbed = grabbed === api ? null : api; g.classList.toggle('chosen', grabbed === api); voice('chink'); obj.position.y = home.y + (grabbed === api ? lift : 0); return; }
    const t = vertical ? (onMove && (was.y - e.clientY) / (VH() * 0.32) > 0.55 ? targetsOf()[0] : null) : near(e); if (snapT) snapT.b.classList.remove('snap'); snapT = null;
    if (t) done(t); else back(); };
  g.addEventListener('pointerup', up); g.addEventListener('pointercancel', () => { if (down) { down = null; back(); } });
  const api = { el: g, pick: (t) => { if (gone) return; obj.position.copy(home); done(t); } }; return api; }
// a click on a target while a thing is chosen puts the thing there
const targetClick = (t) => { if (!grabbed || !ready) return false; grabbed.pick(t); return true; };

// =====================================================================================================================================================
// The level, step by step
// =====================================================================================================================================================
const deckBottles = [];           // the bottles standing in the crate on the bench
function placeInCrate() { deckBottles.forEach((b, i) => { const p = box.slot(i); b.position.copy(b.parent.worldToLocal(p)); b.rotation.set(0, 0, 0); b.visible = true; }); }
const sampled = () => new Set(order.map((o) => o.p));
const slotTag = {}, capTag = new Map();
// the names under the rack's slots, and "Not tested" on an empty slot
const slotNames = POINTS.map((p, i) => { const pl = plate(sR, WORDS.name[p], rack.slotWorld(i).toArray(), 'slot'); pl.pos.y -= 0.08; pl.pos.z -= 0.12; pl.hide = true; return pl; });
const untested = POINTS.map((p, i) => { const pl = plate(sR, WORDS.notTested, rack.slotWorld(i).add(new THREE.Vector3(0, 0.22, 0)).toArray(), 'untested'); pl.hide = true; return pl; });
const guessTags = {}; for (const [b, p] of Object.entries(BUOY_AT)) { const i = POINTS.indexOf(p), pl = plate(sR, '', rack.slotWorld(i).add(new THREE.Vector3(0, P.TUBE_H + 0.17, 0.02)).toArray(), 'guess'); pl.hide = true; guessTags[b] = pl; }
// at the bench only the names show; seen from above the rack, the empty slots also say "Not tested" and each cap its warmth
// (repair of 7 Dec 2026: the rack is calmer and shows where to start. Kingfisher Pool's name is ringed in the child's colour once it holds a tube,
// and while the buoys' plates stand over the rack, all but Buoy 3's are quieter)
const showRackSigns = (on, all = on && step !== 'bench') => { slotNames.forEach((s, i) => { s.hide = !on; s.el.classList.toggle('focus', POINTS[i] === 'S4' && tubes.some((t) => t.p === 'S4')); }); POINTS.forEach((p, i) => { untested[i].hide = !all || tubes.some((t) => t.p === p); }); const top = new Map(tubes.map((t) => [t.p, t.obj])), seen = new Set(top.values()); for (const [t, c] of capTag) c.hide = !on || !seen.has(t); /* a place with two tubes shows the newest one's warmth only, so that no mark stands behind another */ bandWords.forEach((b) => { b.hide = !all; }); };
// (plan round 1, item 7) a buoy's answers are one row: its name as white words, then one swatch in the band's colour for each answer, with the
// answer's word under it, left to right in the order the answers were given (the first answer, each answer when asked again, the answer once cleaned)
const READ_BAND = { Good: 'b3', Fair: 'b2', Poor: 'b1' };
function drawGuessTags(on = disagreed) { for (const [b, pl] of Object.entries(guessTags)) { pl.hide = !on; if (!on) continue; const extraGood = b === 'B3' ? buoyCheck.asked : 0;
    const reads = b === 'B3' && buoyCheck.lifted ? ['Good', ...Array.from({ length: extraGood }, () => 'Good'), buoyRead[b]] : [buoyRead[b], ...Array.from({ length: extraGood }, () => 'Good')];
    pl.el.innerHTML = `<span class="bname">${esc(WORDS.buoyShort[b])}</span>${reads.map((r, i) => `<span class="rd ${READ_BAND[r] || 'b3'}${i && i === reads.length - 1 && extraGood && !buoyCheck.lifted ? ' again' : ''}"><i></i>${esc(r)}</span>`).join('')}`;
    pl.el.classList.add('row'); pl.el.classList.toggle('poor', buoyRead[b] === 'Poor'); pl.el.classList.toggle('quiet', b !== 'B3'); }
  // (repair, 9 Dec 2026) Buoy 3's one row grows with every answer and reached over the quieter tags of Buoy 2 and Buoy 4, so words lay on words
  // (picture r1-lab-a/trust): a quieter tag that comes within 8 pixels of Buoy 3's row is not shown while it would
  if (on) requestAnimationFrame(() => requestAnimationFrame(() => { const m = guessTags.B3.el.getBoundingClientRect(); if (!m.width) return;
    for (const [b, pl] of Object.entries(guessTags)) { if (b === 'B3' || pl.hide) continue; const q = pl.el.getBoundingClientRect();
      if (q.width && q.left < m.right + 8 && m.left < q.right + 8 && q.top < m.bottom + 8 && m.top < q.bottom + 8) pl.hide = true; } })); }

// where each sampling point's post meets the water, as seen from the deck. The Upper Riffle and below the Old Pipe lie upstream, behind the
// lab's cabin, so their posts stand in the nearest water at the left of the view, the side they lie on (QUESTIONS.md)
const ANCHOR = { S1: [-3.6, 0.1, -12.6], S2: [-1.4, 0.1, -10.2], S3: [R.samples.S3.x, 0.1, R.samples.S3.z], S4: [R.samples.S4.x, 0.1, R.samples.S4.z], S5: [R.samples.S5.x, 0.1, R.samples.S5.z], S6: [R.samples.S6.x, 0.1, R.samples.S6.z] };
// each ring's place in the picture, as a share of the view's width and height: the three far places fan out from the one far line they share
const RING_AT = { S1: [0.102, 0.472], S2: [0.234, 0.623], S3: [0.844, 0.415], S4: [0.617, 0.321], S5: [0.367, 0.283], S6: [0.453, 0.151] };
const SIDE = { S1: 'right', S2: 'right', S3: 'above', S4: 'right', S5: 'left', S6: 'left' }, SIDE_NARROW = { S4: 'left' }, SIZE = { S1: 80, S2: 80, S3: 76, S4: 84, S5: 70, S6: 66 };
window.wild.anchors = () => Object.fromEntries(POINTS.map((p) => [p, toView(ANCHOR[p]).map(Math.round)]));
// 1. The start, on the deck
async function atDeck(first) {
  step = 'deck'; ready = false; clearTargets(); setActs([]); showRackSigns(false); drawGuessTags(false); peek.classList.remove('on');
  sci.position.set(SCI_AT[0], DECK, SCI_AT[1]); sci.rotation.y = SCI_AT[2]; sci.visible = true; sci.face('thought');
  ambience('rain', 'boathouseLab', { weed: false }); placeInCrate();
  screen.draw();
  // (backlog plan 12.3) on the first visit the start words wait until the pages are done and the rings stand, instead of being replaced by the pages on a timer
  says(first ? [] : round > 1 ? WORDS.againSay : [WORDS.more]);
  if (first) {
    // the opening: under the awning, the scientist beside the buoys' screen points at its four violet "Good"s; then the camera lifts over the
    // test bench and out to the deck's open end, over the river
    // (the scientist steps out of this picture: on this narrow deck anywhere he could stand would cover the readings or be hidden by the rack)
    setView(VIEWS.screen); screenForward(true); sci.visible = false; await wait(0.3);
    // ?hold: stop here, for pictures (repair, 9 Dec 2026: this comment stood in front of the two calls after it on the same line, so they never ran)
    screen.draw({ blink: 'B3', on: true }); voice('pin'); await wait(1.3); if (QS.has('hold')) { step = 'opening'; ready = true; return; }
    screen.draw(); waited(1.9);
    const ok = await glideTo(VIEWS.deck, 1.6); if (!ok) return;
    sci.visible = true; sci.position.set(SCI_AT[0], DECK, SCI_AT[1]); sci.rotation.y = SCI_AT[2]; screenForward(false);
    const me = stage.run; await tellTest(); if (me !== stage.run) return; says(WORDS.start);
  }
  await settle();
  // the rings: each stands on a thin post above its own place on the river. Kingfisher Pool and the places downstream can be seen from the deck; the
  // Upper Riffle and below the Old Pipe lie upstream behind the lab's cabin, so their rings stand at the left, over the water nearest them (QUESTIONS.md)
  const h = VH(), w = VW(), k = h / 530, done = sampled(), all = round > 1;
  const shade = document.createElementNS('http://www.w3.org/2000/svg', 'g'); posts.append(shade);
  for (const p of POINTS) { if (done.has(p) && !all) continue;
    // the ring sits at a fixed place in the picture (a fraction of its width from the middle, and of its height from the top); its post runs down to the water
    const a0 = toView(ANCHOR[p]), a = [Math.max(14, Math.min(w - 14, a0[0])), Math.min(h - 14, a0[1])], at = [RING_AT[p][0] * w, RING_AT[p][1] * h], s = Math.round(SIZE[p] * Math.max(0.85, Math.min(1.15, k)));
    for (const cls of ['shade', '']) { const ln = document.createElementNS('http://www.w3.org/2000/svg', 'line'); ln.setAttribute('x1', a[0]); ln.setAttribute('y1', a[1]); ln.setAttribute('x2', at[0]); ln.setAttribute('y2', at[1] + s / 2); if (cls) ln.setAttribute('class', cls); shade.append(ln); }
    const foot = document.createElementNS('http://www.w3.org/2000/svg', 'circle'); foot.setAttribute('cx', a[0]); foot.setAttribute('cy', a[1]); foot.setAttribute('r', 4); shade.append(foot);
    ring(p, WORDS.name[p], at, s, (w < 1100 && SIDE_NARROW[p]) || SIDE[p], () => takeSample(p)); WHERE[p] = () => null; }
  dodgeLabels([...targets.querySelectorAll('.tlabel')]);
  ready = true; firstAct();
}

// (backlog plan 6, item 1) three pages before the first sample; on the second the child tries one bottle on one tester, drawn small over the picture
// (drag the bottle on to the tester, or click the bottle and then the tester). It measures nothing: it only shows how a test is started.
async function tellTest() { let demo = null, tried = false;
  const build = () => { if (demo) return; demo = document.createElement('div'); demo.className = 'trydemo';
    demo.innerHTML = `<button type="button" class="tdbottle" data-instruct-try aria-label="${esc(WORDS.name.S1)}">${GRIP.bottle}</button>`
      + `<button type="button" class="tdtester" data-instruct-try aria-label="${esc(WORDS.tester.oxygen)}"><svg viewBox="0 0 40 90" aria-hidden="true"><rect class="glass" x="8" y="4" width="24" height="80" rx="10"/><rect class="fill" x="11" y="8" width="18" height="73" rx="7"/></svg><span>${esc(WORDS.tester.oxygen)}</span></button>`;
    $('view').append(demo); const b = demo.querySelector('.tdbottle'), t = demo.querySelector('.tdtester'); let chosen = false, down = null;
    demo.put = (byChild) => { if (demo.classList.contains('poured')) return; demo.classList.add('poured'); b.classList.remove('chosen'); chosen = false; b.style.translate = ''; voice('glug'); beep(620, 0.08); if (byChild) tried = true; };
    demo.reset = () => { demo.classList.remove('poured'); b.style.translate = ''; };
    b.addEventListener('pointerdown', (e) => { if (demo.classList.contains('poured')) return; e.preventDefault(); b.setPointerCapture(e.pointerId); down = { x: e.clientX, y: e.clientY, moved: false }; });
    b.addEventListener('pointermove', (e) => { if (!down) return; const dx = e.clientX - down.x, dy = e.clientY - down.y; if (Math.hypot(dx, dy) > 6) down.moved = true; if (down.moved) b.style.translate = `${dx}px ${dy}px`; });
    b.addEventListener('pointerup', (e) => { if (!down) return; const was = down; down = null;
      if (!was.moved) { chosen = !chosen; b.classList.toggle('chosen', chosen); voice('chink'); return; }
      const r = t.getBoundingClientRect(); if (e.clientX > r.left - 30 && e.clientX < r.right + 30 && e.clientY > r.top - 30 && e.clientY < r.bottom + 30) demo.put(true); else { b.style.translate = ''; voice('plop'); } });
    t.addEventListener('click', () => { if (chosen) demo.put(true); });
    demo.parts = { b, t }; };
  const drop = () => { if (demo) { demo.remove(); demo = null; } };
  step = 'told'; ready = true;
  await pages([
    { say: [WORDS.told[0]] },
    { say: [WORDS.told[1]], show: build, hide: drop,
      tryIt: { ready: () => tried, showMe: async () => { if (!demo) return; const d = demo; d.reset(); await ghost([{ at: d.parts.b, press: true }, { at: d.parts.t, press: true, then: () => d.put(false) }]); await wait(1.2); if (demo === d && !tried) d.reset(); } } },
    { say: [WORDS.told[2]] },
  ], { say: says, tray: setActs, button: btn, seen: 'wildlife.water.told' });
  drop(); point(null); ready = false; step = 'deck'; }

// 2. Taking a sample: the glide to the bank, the dipper, the bottle
let bankP = null;
async function takeSample(p, beside) { if (!ready || (step !== 'deck' && step !== 'buoyCheck')) return; ready = false; clearTargets(); counts.decisions++; beep(600, 0.08); voice('step');
  const n = order.length + 1; bankP = p; step = 'toBank';
  const B = beside ? BANKS.B3 : BANKS[p];
  const ok = await glideTo(B, 2, { outOfLab: true }); if (!ok) return;
  ambience('rain', B.place, { weed: p === 'S4' });
  // the dipper leans on a post at the right of the view (in the canoe, on the canoe's side), on a yellow plate
  dip.visible = true; dipBottle.fill(null); dipWeed.visible = false; dip.rotation.order = 'YXZ';
  if (!B.post) { dip.position.set(b3.position.x - 1.5, 0.2, b3.position.z + 1.25); dip.rotation.set(-0.35, Math.PI * 0.8, 0); }
  postAt(B); step = 'bank'; says(WORDS.dip); await settle();
  const ringAt = toView([B.dip[0], 0.05, B.dip[2]]), size = beside ? 88 : 96, targ = ring('dipRing', '', ringAt, size, 'above', () => { if (grabbed) grabbed.pick(targ); });
  const grip = new THREE.Vector3(); dip.localToWorld(grip.set(0, 0.25, 0));
  draggable({ obj: dip, grip, icon: 'dipper', name: 'The dipper', targetsOf: () => [targ], onDrop: () => fillAt(p, B, n, beside) });
  WHERE.dipper = () => grip.toArray(); WHERE.dipRing = () => [B.dip[0], 0.05, B.dip[2]];
  ready = true; firstAct(); }
const postMesh = (() => { const g = new THREE.Group(), m = new THREE.Mesh(new THREE.BoxGeometry(0.16, 1.5, 0.16), new THREE.MeshLambertMaterial({ color: '#6e533c' })); m.position.y = 0.75; g.add(m); const cap = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.06, 0.2), new THREE.MeshLambertMaterial({ color: '#5a4330' })); cap.position.y = 1.5; g.add(cap); g.visible = false; R.group.add(g); return g; })();
function postAt(B) { if (!B.post) { postMesh.visible = false; return; } postMesh.position.set(B.post[0], R.groundAt(B.post[0], B.post[1]), B.post[1]); postMesh.visible = true;
  // the dipper leans against the post: its foot on the ground beside it, its bottle end up against the post's top
  dip.position.set(B.post[0] + B.right[0] * 0.5, R.groundAt(B.post[0], B.post[1]), B.post[1] + B.right[1] * 0.5); dip.rotation.order = 'YXZ'; dip.rotation.set(-0.36, Math.atan2(-B.right[0], -B.right[1]), 0); }
// the bottle goes down into the water, sinks, glugs and comes up full of that place's water; the scientist writes the place's name on it
async function fillAt(p, B, n, beside) { ready = false; step = 'filling'; clearTargets(); const r = READ[p];
  const top = new THREE.Vector3(B.dip[0], 0, B.dip[2]), foot = new THREE.Vector3(...dip.position.toArray()); dip.rotation.order = 'YXZ';
  // swing the dipper so that its bottle end comes down into the ring
  const toward = Math.atan2(top.x - foot.x, top.z - foot.z), len = 2.45, flat = Math.hypot(top.x - foot.x, top.z - foot.z), reach = Math.min(1, flat / len), tilt = Math.asin(reach);
  const r0 = { x: dip.rotation.x, y: dip.rotation.y }; waited(T(3.2));
  await tw(T(0.9), (k) => { const e = ease(k); dip.rotation.y = r0.y + (toward - r0.y) * e; dip.rotation.x = r0.x + (tilt - r0.x) * e; });
  voice('plop'); R.ring(top.x, top.z, 1.2); if (p === 'S4' || beside) { voice('plop'); }
  await tw(T(0.8), (k) => { dip.position.y = foot.y - Math.sin(k * Math.PI) * 0.5; if (Math.random() < 0.3) R.ring(top.x + (Math.random() - 0.5), top.z + (Math.random() - 0.5), 0.5); });
  voice('glug'); dipBottle.fill(r.tint); dipWeed.visible = !!r.weed;
  await tw(T(0.9), (k) => { const e = ease(k); dip.rotation.x = tilt + (-0.15 - tilt) * e; dip.rotation.y = toward; });
  // the scientist writes the name on the bottle
  const tag = plate(sR, WORDS.name[p], dipBottle.localToWorld(new THREE.Vector3(0, 0.62, 0)).toArray(), 'written'); voice('patter');
  extra.push(() => { tag.pos.copy(dipBottle.localToWorld(new THREE.Vector3(0, 0.62, 0))); });
  order.push({ p, n, beside: !!beside }); waiting.push({ p, beside: !!beside });
  says(WORDS.full); await settle();
  step = 'bankFull'; ready = true;
  setActs([btn(WORDS.back, 'sun', async () => { if (step !== 'bankFull' || !ready) return; ready = false; setActs([]); beep(520, 0.08); tag.hide = true; dip.visible = false; postMesh.visible = false; await backToLab(); })]); }

// back on the deck the bottle stands in the crate; after the third bottle (and after the fifth) the view goes on to the bench
async function backToLab() { step = 'toLab'; const ok = await glideTo(VIEWS.deck, 2, { intoLab: true }); if (!ok) return;
  const r = READ[waiting[waiting.length - 1].p], bt = P.sampleBottle(R.group, [0, 0, 0], r); life.add(bt); waiting[waiting.length - 1].obj = bt; deckBottles.push(bt); placeInCrate(); voice('chink'); beep(560 + deckBottles.length * 60, 0.06);
  const first = order.filter((o) => !o.beside).length;
  if (bankP && waiting[waiting.length - 1].beside) { await wait(T(0.4)); return toBench(); }
  if (first >= 5 || (first === 3 && round === 1) || round > 1) { await wait(T(0.6)); return toBench(); }
  await atDeck(false); }

// 3. At the bench: the first bottle by hand (three drags), every later bottle with one drag on to the test stand
async function toBench() { step = 'toBench'; ready = false; clearTargets(); says([]); const ok = await glideTo(VIEWS.bench, 1.4); if (!ok) return;
  sci.position.set(SCI_AT[0], DECK, SCI_AT[1]); sci.rotation.y = SCI_AT[2]; sci.face('smile'); showRackSigns(false); await benchNext(); }
const TESTERS = { oxygen: () => oxy.top(), clear: () => clr.top(), strips: () => jar.top() };
async function benchNext() { clearTargets(); step = 'bench'; ready = false;
  const nb = waiting[0];
  if (!nb) return afterBench();
  // the bottle to test comes from the crate to the front of the bench
  const bt = nb.obj; deckBottles.splice(deckBottles.indexOf(bt), 1); const from = bt.position.clone(), to = bt.parent.worldToLocal(TESTSPOT.clone()); await tw(T(0.5), (k) => { bt.position.lerpVectors(from, to, ease(k)); bt.position.y += Math.sin(k * Math.PI) * 0.12; }); voice('chink');
  const r = READ[nb.p]; const capPlate = plate(sR, `${r.warm}°`, bt.localToWorld(new THREE.Vector3(0, 0.55, 0)).toArray(), 'cap');
  extra.push(() => { capPlate.pos.copy(bt.localToWorld(new THREE.Vector3(0, 0.55, 0))); });
  const tag = plate(sR, WORDS.name[nb.p], bt.localToWorld(new THREE.Vector3(0.0, -0.05, -0.25)).toArray(), 'slot'); extra.push(() => { tag.pos.copy(bt.localToWorld(new THREE.Vector3(0, -0.02, -0.2))); });
  const byHand = !handDone; const left = byHand ? new Set(['oxygen', 'clear', 'strips']) : new Set(['stand']);
  oxy.clear(); clr.clear();
  says(byHand ? WORDS.handFirst : WORDS.stand); await settle();
  const drawTargets = () => { clearTargets(); const T2 = []; const sz = 74;
    for (const id of left) { const at = toView(id === 'stand' ? new THREE.Vector3(-8.08, TOP + 0.5, BZ - 0.14) : TESTERS[id]()); const side = id === 'strips' ? 'right' : 'below';   // (repair of 7 Dec 2026: "Oxygen" stands below its ring, not at its left, where it covered the scientist's face)
      // each ring sits over the tester's glass, not above it, so that it never covers the rack behind
      const t = ring(id, WORDS.tester[id], [at[0], at[1] + (id === 'stand' ? 0 : id === 'strips' ? 20 : 44)], id === 'stand' ? 120 : sz, side, () => { if (grabbed) grabbed.pick(t); }); t.id = id; T2.push(t); }
    const gp = bt.localToWorld(new THREE.Vector3(0, 0.1, 0)); WHERE.bottle = () => gp.toArray(); for (const t of T2) WHERE[t.id] = () => null;
    draggable({ obj: bt, grip: gp, icon: 'bottle', name: WORDS.name[nb.p], targetsOf: () => T2, onDrop: (t) => runTest(t.id) }); ready = true; };
  const runTest = async (id) => { ready = false; heldBreath(); clearTargets(); bt.position.copy(to); left.delete(id); if (byHand) counts.decisions++;
    if (id === 'oxygen' || id === 'stand') { await pourInto(bt, oxy); await oxy.fill(r.tint, 0.18 + r.murk * 0.6); await oxy.rise(r.h, T(1.4)); }
    if (id === 'clear' || id === 'stand') { await pourInto(bt, clr); await clr.pour(r.tint, r.murk); await lookDown(r, id === 'stand' ? 0.9 : 1.6); }
    if (id === 'strips' || id === 'stand') await dipStrip(bt);
    if ((byHand && left.size <= 1) || id === 'stand') discFound(DISCOVERIES, 'water.two', { at: midView() });
    if (left.size) { says([WORDS.handNext]); await settle(); drawTargets(); return; }
    // every test is done: the bottle becomes a tube in the river rack
    handDone = true; capPlate.hide = true; tag.hide = true; waiting.shift(); await toRack(nb, bt);
    // (backlog plan 6, item 3) the bench says what each reading counts and names its place, held with "Next"
    const pl = WORDS.place[nb.p]; if (pl) { const me = stage.run; await hold([[WORDS.readOxy[r.oxy](pl), WORDS.readClear(pl, clearWord(nb.p)), WORDS.readStrip(pl)].join(' ')], HOLD); if (me !== stage.run) return; }
    await benchNext(); };
  drawTargets(); firstAct(); }
async function pourInto(bt, tester) { const from = bt.position.clone(), top = bt.parent.worldToLocal(tester.top().add(new THREE.Vector3(0.12, 0.12, -0.02)));
  await tw(T(0.35), (k) => { bt.position.lerpVectors(from, top, ease(k)); bt.rotation.z = 1.9 * ease(k); }); voice('glug'); await wait(T(0.25)); await tw(T(0.3), (k) => { bt.position.lerpVectors(top, from, ease(k)); bt.rotation.z = 1.9 * (1 - ease(k)); }); }
// the camera looks down the clearness tube for a moment: the disc is sharp, fuzzy or gone
async function lookDown(r, sec) { const keep = { eye: V.eye.toArray(), at: V.at.toArray(), fov: V.fov }; await glideTo(VIEWS.peek, 0.6);
  const w = peek.querySelector('.water'), d = peek.querySelector('.disc'); w.style.background = r.tint; w.style.opacity = String(0.08 + r.murk * 0.9); d.style.filter = `blur(${(r.murk * 9).toFixed(1)}px)`; peek.classList.add('on'); voice('plink');
  await wait(T(sec)); peek.classList.remove('on'); await glideTo(keep, T(0.6)); }
async function dipStrip(bt) { const s = jar.strip, home = s.position.clone(), hr = s.rotation.clone(), wp = bt.localToWorld(new THREE.Vector3(0, 0.55, 0)), local = s.parent.worldToLocal(wp.clone());
  await tw(T(0.45), (k) => { s.position.lerpVectors(home, local, ease(k)); s.rotation.z = hr.z * (1 - k); }); voice('plop'); await wait(T(0.35)); await tw(T(0.4), (k) => { s.position.lerpVectors(local, home, ease(k)); }); s.rotation.copy(hr); }
// the tube flies into its slot; the kit's note plays a little higher for each tube in the rack
async function toRack(nb, bt) { const i = POINTS.indexOf(nb.p), k = tubes.filter((t) => t.p === nb.p).length, r = READ[nb.p], wp = rack.slotWorld(i, k);
  const tube = P.rackTube(R.group, [bt.position.x, bt.position.y, bt.position.z], { tint: r.tint, murk: r.murk, weed: r.weed }); bt.visible = false; life.add(tube);
  const from = tube.position.clone(), to = tube.parent.worldToLocal(wp.clone()); voice('chink');
  await tw(T(0.7), (q) => { tube.position.lerpVectors(from, to, ease(q)); tube.position.y += Math.sin(q * Math.PI) * 0.3; });
  tube.strip(true); await tube.set(r.h, T(0.6)); tubes.push({ p: nb.p, obj: tube, k, second: nb.beside }); beep(520 + tubes.length * 55, 0.08);
  if (poolAndAbove()) discFound(DISCOVERIES, 'water.compare', { at: midView() });
  const cp = plate(sR, `${r.warm}°`, tube.capAt().toArray(), 'cap'); cp.hide = step === 'bench'; capTag.set(tube, cp); untested[i].hide = true; writeRecord(); }

// 4. After the bench: one reading is not enough; the disagreement; the result
async function afterBench() { clearTargets(); ready = false; step = 'benchDone';
  const firstRound = order.filter((o) => !o.beside).length;
  if (round === 1 && firstRound < 5) { const pool = tubes.some((t) => t.p === 'S4'); await glideTo(VIEWS.rack, 1.0); showRackSigns(true, true); says(pool ? WORDS.poolFirst : WORDS.allFine); await settle(); step = 'oneNotEnough'; ready = true;
    setActs([btn(WORDS.twoMore, 'sun', async () => { if (step !== 'oneNotEnough' || !ready) return; ready = false; counts.moveOn++; setActs([]); beep(560, 0.08); showRackSigns(false); await glideTo(VIEWS.deck, 1.2); await atDeck(false); })]); return; }
  if (tubes.some((t) => t.p === 'S4')) return disagreement();
  return resultStep(); }

async function disagreement() { step = 'buoyCheck'; ready = false; clearTargets(); disagreed = true; await glideTo(VIEWS.rack, 1.0); showRackSigns(true); drawGuessTags(true); voice('pin');
  says(buoyCheck.second || buoyCheck.lifted ? trustWords() : WORDS.disagree); showChecks(); await settle(); checkButtons(); ready = true; }
// (backlog plan 6, item 2) after each of Buoy 3's checks the band shows, side by side, what the buoy said, what the child did and what it showed
const DID = { ask: () => WORDS.ask, second: () => WORDS.second, lift: () => WORDS.lift };
const SHOWED = { ask: () => WORDS.askNew[0], second: () => WORDS.secondSaid[0], lift: () => WORDS.liftSaid[0] };
function showChecks() { const log = buoyCheck.log; if (!log.length) { $('tray').replaceChildren(); return; }
  const t = document.createElement('div'); t.className = 'checks3';
  t.innerHTML = `<div class="ch">${WORDS.cols.map((c) => `<b>${esc(c)}</b>`).join('')}</div>` + log.map((k) => `<div class="cr"><span class="said">${esc('Good')}</span><span>${esc(DID[k]())}</span><span>${esc(SHOWED[k]())}</span></div>`).join('');
  $('tray').replaceChildren(t); }
const ICON = { ask: '<svg viewBox="0 0 40 40"><rect x="6" y="6" width="28" height="20" rx="4"/><path d="M14 32h12M20 26v6M12 16h4M18 16h4M24 16h4"/></svg>',
  second: '<svg viewBox="0 0 40 40"><path d="M16 4h8M17 4v7l-5 5v18a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V16l-5-5V4"/><path d="M12 24h16"/></svg>',
  lift: '<svg viewBox="0 0 40 40"><path d="M20 30V6M12 14l8-8 8 8"/><circle cx="20" cy="33" r="4"/></svg>' };
function picBtn(words, icon, fn, done) { const b = btn('', `sun pic${done ? ' done-check' : ''}`, fn); b.innerHTML = `${ICON[icon]}<span>${esc(words)}</span>`; b.setAttribute('aria-label', words); return b; }
function checkButtons() { const els = [picBtn(WORDS.ask, 'ask', askAgain), picBtn(WORDS.second, 'second', secondSample, buoyCheck.second > 0), picBtn(WORDS.lift, 'lift', liftBuoy, buoyCheck.lifted)];
  if (buoyCheck.second > 0 || buoyCheck.lifted) els.push(btn(WORDS.goOn, 'sun', goTrust)); setActs(els); }
async function askAgain() { if (step !== 'buoyCheck' || !ready) return; ready = false; buoyCheck.asked++; counts.decisions++; beep(980, 0.05, 'sine'); voice('chink');
  const pl = guessTags.B3; pl.el.classList.remove('blink'); void pl.el.offsetWidth; pl.el.classList.add('blink'); drawGuessTags(true); screen.draw({ blink: 'B3', on: true }); setTimeout(() => screen.draw(), 500);
  buoyCheck.log.push('ask'); says(WORDS.askNew); showChecks(); writeRecord(); await wait(0.5); checkButtons(); ready = true; }
async function secondSample() { if (step !== 'buoyCheck' || !ready || buoyCheck.second > 0) return; setActs([]); drawGuessTags(false); showRackSigns(false); await takeSample('S4', true); }
// "Take a second sample beside Buoy 3" comes back to the bench, where one drag on to the test stand tests it; then the checks again
const _afterBench = afterBench;
async function liftBuoy() { if (step !== 'buoyCheck' || !ready || buoyCheck.lifted) return; ready = false; counts.decisions++; beep(600, 0.08); clearTargets(); setActs([]); drawGuessTags(false); showRackSigns(false);
  step = 'toCanoe'; const ok = await glideTo(VIEWS.canoe, 2, { outOfLab: true }); if (!ok) return; ambience('rain', 'kingfisherPool', { weed: true }); step = 'canoe';
  const tag = plate(sR, '', [b3.position.x + 0.5, 1.75, b3.position.z - 0.6], 'guess over'); tag.el.innerHTML = `${esc(WORDS.buoyShort.B3)}<b>${esc(buoyRead.B3)}</b>`;
  says(WORDS.liftDo); await settle();
  const body = b3.children[0], ball = body.children.find((c) => c.isGroup && c !== body.children[0]) || null, base = b3.position.y;
  // (repair of 7 Dec 2026: the ball of weed is drawn half as large again in this level, so that it reads as big as a football at 1280 by 720;
  // it is grown round its own middle, which hangs 1.85 m under the buoy's body)
  if (ball && !ball.userData.big) { ball.userData.big = true; ball.scale.setScalar(1.5); ball.position.y = 1.85 * 0.5; }
  const up = { b: null, at: null, size: 100 }; up.at = toView([b3.position.x, 2.35, b3.position.z]); const upRing = ring('liftTo', '', up.at, 92, 'above', () => { if (grabbed) grabbed.pick(upRing); });
  const gp = new THREE.Vector3(b3.position.x, 0.9, b3.position.z);
  draggable({ obj: b3, grip: gp, icon: 'up', name: WORDS.lift, vertical: true, targetsOf: () => [upRing],
    onMove: (k) => { b3.position.y = base + k * 2.1; if (ball) ball.visible = k > 0.3; if (k > 0.05 && Math.random() < 0.2) R.ring(b3.position.x, b3.position.z, 0.7); },
    onDrop: async () => { clearTargets(); ready = false; says([]); const from = b3.position.y; voice('glug'); await tw(T(0.6), (k) => { b3.position.y = from + (base + 2.1 - from) * ease(k); }); if (ball) ball.visible = true; voice('plop');
      // the reveal: the sensor comes out wrapped in a dripping green ball of weed as big as a football; the ranger pulls it away
      waited(T(3.2)); await wait(T(0.9));
      if (!ball || !await tearWeed(ball)) { ranger.point(b3.position.x, 0.6, b3.position.z); await wait(T(0.6)); voice('plop');
        if (ball) { const bp = ball.position.clone(); await tw(T(0.8), (k) => { ball.position.set(bp.x - k * 0.9, bp.y - k * 0.4, bp.z + k * 0.6); }); ball.visible = false; ball.position.copy(bp); R.ring(b3.position.x - 1, b3.position.z + 0.6, 1.0); } }
      ranger.lower(); await wait(T(2)); buoyRead.B3 = 'Poor'; tag.el.innerHTML = `${esc(WORDS.buoyShort.B3)}<b>${esc(buoyRead.B3)}</b>`; tag.el.classList.add('poor', 'blink'); beep(980, 0.05, 'sine'); screen.draw();
      buoyCheck.lifted = true; buoyCheck.log.push('lift'); writeRecord(); says(WORDS.liftSaid); await settle(); step = 'canoeDone'; ready = true;
      setActs([btn(WORDS.back, 'sun', async () => { if (step !== 'canoeDone' || !ready) return; ready = false; setActs([]); beep(520, 0.08); tag.hide = true; await glideTo(VIEWS.bench, 2, { intoLab: true }); await disagreement(); })]); } });
  WHERE.buoy = () => gp.toArray(); ready = true; }
// (engagement plan WD-2) the ball of weed is the next press. The child pulls it away from the buoy: it stretches, and at the end it comes off with a slap and a few drops, and the canoe
// rocks by 2 degrees. Gives true when the child has torn it off; false after a plain click, or after 6 seconds without a press, and then the ranger pulls it away as before
const WEED_WAY = [-0.9, -0.4, 0.6];
function tearWeed(ball) { return new Promise((go) => { const bp = ball.position.clone(), bs = ball.scale.clone(), mid = () => new THREE.Vector3(b3.position.x + ball.position.x - bp.x, b3.position.y - 1.85 + ball.position.y - bp.y, b3.position.z + ball.position.z - bp.z);
  const m0 = mid(), m1 = m0.clone().add(new THREE.Vector3(...WEED_WAY)), vr = vrect(), a = toView(m0), b = toView(m1); let P = null, late = null, ticks = 0, over = false;
  const place = (k, shake = [0, 0]) => { ball.scale.set(bs.x * (1 + 0.5 * k), bs.y * (1 - 0.12 * k), bs.z * (1 + 0.15 * k)); ball.position.set(bp.x + WEED_WAY[0] * k, bp.y + WEED_WAY[1] * k + 1.85 * (ball.scale.y - bs.y), bp.z + WEED_WAY[2] * k);
    const q = [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k]; r.b.style.left = `${q[0] + shake[0]}px`; r.b.style.top = `${q[1] + shake[1]}px`; };
  const end = (torn) => { if (over) return; over = true; if (late) late(); P.stop(); r.b.remove(); says([]); if (!torn) { place(0); ball.position.copy(bp); ball.scale.copy(bs); go(false); return; }
    sfx('slap'); const p = [m1.x, Math.max(0.15, m1.y), m1.z]; bursts.burst('drops', { x: p[0], y: p[1], z: p[2] }, { size: 'm', unit: unitAt(cam, p, canvas) }); R.ring(m1.x, m1.z, 1.0); ball.visible = false; ball.position.copy(bp); ball.scale.copy(bs);
    const body = canoe.body; if (body) tw(1.2, (k) => { body.rotation.z = Math.sin(k * Math.PI * 3) * 0.035 * (1 - k); }); go(true); };
  weedTo = [vr.left + b[0], vr.top + b[1]];
  says(WORDS.weedDo); const r = ring('weed', '', a, 110, 'above', () => end(false)), wait6 = () => { if (late) late(); late = after(6, () => end(false)); };
  r.b.setAttribute('aria-label', WORDS.weedName);
  P = pull({ view: r.b, hit: () => { if (late) late(); late = null; return true; }, from: [vr.left + a[0], vr.top + a[1]], to: [vr.left + b[0], vr.top + b[1]], sound: false, onHint: (k) => place(k),
    onProgress: (k, { held, shake }) => { place(k, shake); const n = Math.floor(k * 10 + 1e-6); if (n > ticks && held) sfx('squeak', { gain: 0.8 }); ticks = n; if (!held && k === 0) wait6(); }, onDone: () => end(true) });
  ready = true; wait6(); }).then((torn) => { ready = false; return torn; }); }
async function goTrust() { if (step !== 'buoyCheck' || !ready) return; ready = false; counts.moveOn++; beep(600, 0.08); setActs([]); $('tray').replaceChildren(); await trustStep(); }
// a tube of the pool and at least one from above it (the same rule as water.compare)
const poolAndAbove = () => tubes.some((t) => t.p === 'S4') && tubes.some((t) => ['S1', 'S2', 'S3'].includes(t.p));
async function trustStep() { step = 'trust'; ready = false; says(WORDS.trustQ); await settle();
  const pick = (who) => async () => { if (step !== 'trust' || !ready) return; ready = false; const changed = buoyCheck.trust && buoyCheck.trust !== who; buoyCheck.trust = who; if (!changed) counts.decisions++; beep(660, 0.1); voice('pin');
    says(who === 'samples' ? trustWords() : WORDS.trustBuoy); writeRecord(); await wait(0.5); drawTrust(); ready = true; };
  const drawTrust = () => { const a = btn(WORDS.mine, 'sun', pick('samples')), b = btn(WORDS.buoy, 'sun', pick('buoy')); if (buoyCheck.trust === 'samples') a.classList.add('chosen'); if (buoyCheck.trust === 'buoy') b.classList.add('chosen');
    const els = [a, b]; if (buoyCheck.trust === 'buoy' && !buoyCheck.lifted) els.push(picBtn(WORDS.lift, 'lift', async () => { if (!ready) return; step = 'buoyCheck'; await liftBuoy(); }));
    if (buoyCheck.trust) els.push(btn(WORDS.seeRack, 'sun', async () => { if (step !== 'trust' || !ready) return; ready = false; counts.moveOn++; beep(600, 0.08); setActs([]);
      if (buoyCheck.trust === 'samples' && (buoyCheck.second > 0 || buoyCheck.lifted) && poolAndAbove()) discFound(DISCOVERIES, 'water.habitat', { at: midView() });   // (Part 2, section 3.2)
      await resultStep(); })); setActs(els); };
  drawTrust(); ready = true; }

// 5. The result: the rack fills the picture, with the rain behind it
async function resultStep() { step = 'result'; ready = false; clearTargets(); setActs([]); await glideTo(VIEWS.rack, 1.2); showRackSigns(true); drawGuessTags(disagreed);
  says(resultWords()); jingle(); bright();
  const hasPool = tubes.some((t) => t.p === 'S4'); let sp = null;
  if (hasPool) { sp = plate(sR, '', [SCI_AT[0], TOP + 0.95, SCI_AT[1]], 'speech'); sp.el.innerHTML = `<span class="who">${esc(WORDS.scientist)}</span>${esc(WORDS.sci)}`; speakable(sp.el); resultSpeech = sp;
    // keep the whole speech box inside the picture on narrow screens: it slides sideways and its tail stays pointing at the scientist
    // (repair of 7 Dec 2026: it also slides left of any warmth chip or buoy plate beside it, so that it never covers "14°" on the first tube)
    let shift = 0, shiftY = 0; extra.push(() => { if (sp.hide) return; const r = sp.el.getBoundingClientRect(), vr = vrect(); if (!r.width) return; const base = r.left - shift; let want = Math.max(0, vr.left + 10 - base) - Math.max(0, base + r.width - (vr.right - 10));
      const top = r.top, bot = r.bottom; for (const e of document.querySelectorAll('.plate.cap, .plate.guess, .plate.slot')) { if (e === sp.el || e.style.display === 'none') continue; const c = e.getBoundingClientRect(); if (!c.width || c.bottom < top - 4 || c.top > bot + 4) continue;
        if (base + want + r.width > c.left - 8 && base + want < c.right + 8) want = Math.min(want, c.left - 8 - r.width - base); }
      want = Math.max(want, vr.left + 10 - base);
      const baseY = r.top - shiftY, wantY = Math.max(0, vr.top + 66 - baseY);                                     // below the title chip
      if (Math.abs(want - shift) > 0.5) { shift = want; sp.el.style.setProperty('--shift', `${Math.round(shift)}px`); }
      if (Math.abs(wantY - shiftY) > 0.5) { shiftY = wantY; sp.el.style.setProperty('--shifty', `${Math.round(shiftY)}px`); } }); }
  // on the result only Buoy 3's plate stays over the rack, with its first answer and its answer once cleaned; the others would crowd the scientist
  for (const b of ['B1', 'B2', 'B4']) guessTags[b].hide = true;
  writeRecord(); evid.tube(); tell('end');
  await wait(0.6);
  setActs([btn(WORDS.another, '', moreSamples), btn(WORDS.nextW, 'sun', finding)]); ready = true; }
// (backlog plan 1.5 and 6, item 4) what we found: cards 6, 7 and 8 from the rack, put in the case file; then the ranger's question by what was sampled
async function finding() { if (step !== 'result' || !ready) return; ready = false; step = 'finding'; setActs([]); const me = stage.run, rec = readRecord(), w = rec.water || {}, sm = new Set(w.sampled || []), pool = sm.has('S4'), pipe = sm.has('S2'), lifted = !!(w.buoy3 && w.buoy3.lifted);
  const F = WORDS.found, say = [F.P[pool ? 'yes' : 'no'], F.O[pipe ? 'yes' : 'no'], F.B[lifted ? 'yes' : 'no'], F.U].join(' ');
  await findingFlow({ part: 'water', rec, scene: { s: sR, R, applyLook, reserveLook, wait: (sec) => wait(sec) }, say: says, tray: setActs, button: btn, colour: C, from: $('view'), sayWords: [say],
    ranger: WORDS.rangerQ[!pool ? 'noPool' : pipe ? 'both' : 'noPipe'] });
  if (me !== stage.run) return; step = 'result'; says(resultWords()); const next = QS.get('next');
  setActs([btn(WORDS.another, '', moreSamples), btn(next || WORDS.toMap, 'sun', goOn)]); ready = true; }
let resultSpeech = null;
async function moreSamples() { if (step !== 'result' || !ready) return; ready = false; beep(520, 0.08); setActs([]); if (resultSpeech) resultSpeech.hide = true; round++; G = 2; drawGuessTags(false); await glideTo(VIEWS.deck, 1.2); await atDeck(false); }
function goOn() { if (step !== 'result' || !ready) return; ready = false; counts.moveOn++; beep(660, 0.1); step = 'done'; tell('next'); }

function writeRecord() { const s = sampled(); writePart('water', { sampled: order.map((o) => o.p), readings: Object.fromEntries([...new Set(tubes.map((t) => t.p))].map((p) => [p, { oxygen: READ[p].oxy, warmth: READ[p].warm, strip: 'white', clearness: READ[p].murk < 0.2 ? 'clear' : READ[p].murk < 0.5 ? 'a little cloudy' : 'murky' }])),
  untested: POINTS.filter((p) => !s.has(p)), tubes: tubes.map((t) => ({ at: t.p, second: !!t.second })), buoy3: { askedAgain: buoyCheck.asked, secondSample: buoyCheck.second > 0, lifted: buoyCheck.lifted, reads: buoyRead.B3 }, trust: buoyCheck.trust, rounds: round }); }

// a second sample beside Buoy 3 is tested at the bench like any later bottle, and then the checks show again
const benchDoneHook = () => { if (waiting.length === 0 && order.some((o) => o.beside) && !buoyCheck.second) { buoyCheck.second = 1; buoyCheck.log.push('second'); writeRecord(); } };
const midView = () => { const r = vrect(); return [r.left + r.width / 2, r.top + r.height / 2]; };
extra.push(() => benchDoneHook());
afterBenchWrap();
function afterBenchWrap() { /* a second sample goes through toBench → benchNext → afterBench, which returns to the disagreement because the pool has a tube */ }

// =====================================================================================================================================================
// Start: the deck (or the step that ?at= asks for)
// =====================================================================================================================================================
setView(VIEWS.deck); setScene(sR); start();
discGlass(DISCOVERIES, { slip: 'right' });
const AT = QS.get('at');
const fake = async (list) => { for (const p of list) { order.push({ p, n: order.length + 1 }); const r = READ[p], i = POINTS.indexOf(p), k = tubes.filter((t) => t.p === p).length, wp = rack.slotWorld(i, k);
  const tube = P.rackTube(R.group, [wp.x, wp.y, wp.z], { tint: r.tint, murk: r.murk, weed: r.weed }); tube.strip(true); tube.set(r.h, 0.01); life.add(tube); tubes.push({ p, obj: tube, k }); capTag.set(tube, plate(sR, `${r.warm}°`, tube.capAt().toArray(), 'cap')); } handDone = true; };
(async () => {
  if (!AT || AT === 'deck') await atDeck(true);
  else if (AT === 'bank') { setView(VIEWS.deck); step = 'deck'; ready = true; await takeSample(POINTS.includes(QS.get('p')) ? QS.get('p') : 'S1'); }
  else if (AT === 'bench') { for (const p of ['S1', 'S2', 'S4']) { order.push({ p, n: order.length + 1 }); const bt = P.sampleBottle(R.group, [0, 0, 0], READ[p]); waiting.push({ p, obj: bt }); deckBottles.push(bt); } placeInCrate(); setView(VIEWS.bench); await toBench(); }
  else if (AT === 'second') { await fake(['S1', 'S2', 'S4']); setView(VIEWS.bench); showRackSigns(true); await afterBench(); }
  else if (AT === 'buoy') { await fake(['S1', 'S2', 'S4', 'S5', 'S3']); setView(VIEWS.rack); await disagreement(); }
  else if (AT === 'canoe') { await fake(['S1', 'S2', 'S4', 'S5', 'S3']); disagreed = true; setView(VIEWS.rack); step = 'buoyCheck'; ready = true; await liftBuoy(); }
  else if (AT === 'trust') { await fake(['S1', 'S2', 'S4', 'S5', 'S3']); disagreed = true; buoyCheck.asked = 2; buoyCheck.lifted = true; buoyRead.B3 = 'Poor'; setView(VIEWS.rack); showRackSigns(true); drawGuessTags(true); await trustStep(); }
  else { await fake(['S1', 'S2', 'S4', 'S5', 'S3']); disagreed = true; buoyCheck.asked = 2; buoyCheck.lifted = true; buoyCheck.trust = 'samples'; buoyRead.B3 = 'Poor'; setView(VIEWS.rack); await resultStep(); }
})();
requestAnimationFrame(() => requestAnimationFrame(() => $('rainveil')?.classList.add('gone')));
// the sounds of the reserve begin only after the child's first press (reserve-sound.js)
