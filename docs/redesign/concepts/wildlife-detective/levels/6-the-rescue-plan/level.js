// Step 6 of Wildlife Detective: The Rescue Plan, the final challenge. Built from BRIEF.md in this folder, on the shared reserve (../../reserve/) and
// the level kit. At sunset on the angler's jetty the child chooses the one job the crew will do tomorrow. Moving the mink or blocking the Old Pipe
// is done in a moment and then three weeks pass with the carpet still growing. Clearing the weed means placing the one floating barrier from
// above, dragging rafts of weed to the heap on the bank, and watching three weeks pass while the pool comes back to life. Florence is never wrong;
// the only machine answer here is Spotter's, and the child decides whether to agree with it.
// Every word on the screen is a placeholder from the brief; the few the brief did not give are marked * and listed in QUESTIONS.md.
import { $, btn, says, setTray, setPlace, esc } from '../../../level-kit/shell.js';
import { THREE, newScene, setScene, start, QS, SPEED, cam, view, canvas, tw, wait, ease, glide, resize } from '../../../level-kit/stage.js';
import { beep, chime, jingle } from '../../../level-kit/sound.js';
import { buildReserve, reserveLook, applyLook } from '../../reserve/reserve.js';
import { mixLook } from '../../reserve/looks.js';
import { alive } from '../../reserve/alive.js';
import { classDone } from '../../reserve/settle.js';
import { ambience, voice } from '../../reserve/reserve-sound.js';
import { pull, hold as holdOn } from '../../../engage/hand.js';
import { makeBursts } from '../../../engage/burst.js';
import { wave } from '../../../engage/wave.js';
import { sfx } from '../../../engage/sound.js';
import { breath, bright, heldBreath, mood, openOut, unitAt } from '../../reserve/engage.js';
import { MINE, GUESS, sureHTML, barrier as makeBarrier, rake as makeRake, boat as makeBoat } from '../../reserve/machines.js';
import { ranger as makeRanger, angler as makeAngler, volunteer as makeVolunteer, family as makeFamily } from '../../reserve/people.js';
import { plant } from '../../reserve/flora.js';
import { mink as makeMink } from '../../reserve/animals.js';
import { shoot, photo, underwater, tube, emptyNet, PW, PH } from './pics.js';
import { CAMERAS, SAMPLES } from '../../reserve/layout.js';
import { speakable, speaker } from '../../../explorer/speak.js';

const PART = '6-the-rescue-plan', KEY = 'wildlife.v1', AT = QS.get('at'), NEXT = QS.get('next');
const FRAMED = (() => { try { return window.parent !== window; } catch (e) { return true; } })();
const tell = (what) => { try { if (FRAMED) window.parent.postMessage({ wildlife: what, part: PART }, '*'); } catch (e) { /* played by itself */ } };
setPlace({ number: 5, town: 'Wildlife Detective,', level: 'The Rescue Plan' });

// ---- the record -------------------------------------------------------------------------------------------------------------------------------
const readRecord = () => { try { const r = JSON.parse(localStorage.getItem(KEY)); return r && typeof r === 'object' && !Array.isArray(r) ? r : {}; } catch (e) { return {}; } };
const writePart = (part, value) => { try { localStorage.setItem(KEY, JSON.stringify({ ...readRecord(), [part]: value })); } catch (e) { /* the level still plays without the record */ } };
// ?ready: the ready-made record of the levels before this one (their sample paths), for the parts that are not there yet
if (QS.has('ready')) { try { const r = readRecord(); localStorage.setItem(KEY, JSON.stringify({ colour: 'turquoise', quiet: ['kingfisher', 'fish', 'dragonfly', 'otter', 'heron'],
  cameras: { photos: [{ n: 2, answer: 'else', choice: 'mink', visited: true, truth: 'mink' }, { n: 3, answer: 'agree', visited: true, truth: 'branch' }], visited: ['jetty', 'footbridge', 'riffle', 'reedbeds', 'bank'] },
  ripple: { fork: 'guess', footbridge: 'signs', answer: 'food', journeys: 1 },
  water: { sampled: ['S1', 'S2', 'S4', 'S5', 'S3'], untested: ['S6'], buoy3: { askedAgain: 2, secondSample: false, lifted: true }, trust: 'samples', rounds: 1 },
  picture: { label: 'Carpet weed on water', lit: 4, arrow: 'downstream' },
  board: { pinned: 'weed', heights: { hunter: -2, pipe: -1, weed: 5 }, stamps: [{ slip: 'pike', reason: 3, words: 'Spotter: Pike.' }], presented: true, report: { seen: 10, sentBack: 0, done: true } }, ...r })); } catch (e) { /* none */ } }
const REC = readRecord();
const COLOUR = MINE[REC.colour] ? REC.colour : 'turquoise', COL = MINE[COLOUR];
document.documentElement.style.setProperty('--mine', COL); document.documentElement.style.setProperty('--guess', GUESS);
const BOARD = REC.board || {}, PINNED = ['hunter', 'pipe', 'weed'].includes(BOARD.pinned) ? BOARD.pinned : null;
const REPORTED = !!(BOARD.report && BOARD.report.done);   // the child wrote the case report on The Case Board (../../game/PART-2-PLAN.md section 6)
const ARROW = (REC.picture && ['east', 'downstream', 'west', 'upstream'].includes(REC.picture.arrow)) ? REC.picture.arrow : null;

// ---- the words of the brief, word for word (the ones marked * are this builder's placeholders, listed in QUESTIONS.md) --------------------------
const W = {
  rangerAsk: 'We can do one job tomorrow. You made the case, detective. Which job?',
  floPlan: 'Choose a plan. Then we shall see the river three weeks later.',
  see: 'See the river in three weeks', faster: 'This time the days pass twice as fast.',
  wrongFlo: { mink: 'The mink has a new home. Kingfisher Pool still has no fish, and the carpet has reached the Reedbeds.',
    pipe: 'The Old Pipe is blocked. Kingfisher Pool still has no fish, and the carpet has reached the Reedbeds.' },           // * the second sentence for the pipe
  rangerWrong: 'That was not the cause, then. We lost three weeks. Shall we look at the case again?',
  tryAnother: 'Try another plan', caseBoard: 'Look at the case board', back: 'Back to the river',                               // * the last
  rangerBarrier: 'First we stop it spreading. We have one floating barrier.',
  floBarrier: 'Where should the barrier go? Remember which way the carpet is growing.',
  bars: { above: 'Across the river above the pool', brook: 'Across the mouth of Alder Brook', below: 'Across the river below the pool' },
  moveBarrier: 'Move the barrier',                                                                                                 // *
  floRake: 'Now we pull the weed to the bank. Drag a raft by its yellow ring, or just click the ring.',   // the writer's words (docs/redesign/engagement/review/WORDS-WRITTEN.md, W-R-WD-3)
  rangerCrew: 'We can finish the rest, if you like', crew: 'Let the crew finish',
  heap: 'The heap',                                                                                                                // *
  floSpotter: 'Spotter says brown trout and is very sure. Do you agree?', agree: 'I agree with Spotter', guide: 'Open the field guide',
  closeGuide: 'Close the field guide', trout: 'Brown trout',                                                                       // *
  floGood: 'The camera, your tube and the buoy all agree: the fish are back in Kingfisher Pool.',
  floCaught: 'The barrier caught the scraps.',
  floPatch: 'A new patch has started at the Reedbeds. Scraps floated downstream, past where no barrier was.',
  again: 'Move the barrier and see again', keep: 'Keep this',
  rangerEnd: 'You did not believe the first answer you were given. That is why the river is alive.',
  map: 'Go to the reserve map',
  // the captions under the proofs (* all but the tube's)
  capDark: "The pool's underwater camera is dark green.", capClear: "The pool's underwater camera.", tubeBad: 'Too little oxygen for fish.', tubeGood: 'Plenty of oxygen for fish.',
  capNet: "The angler's net is empty.", capBuoy: 'Buoy 3 is clean.', buoyRead: 'Good.', capPatch: 'A new patch at the Reedbeds.',
  spotter: 'Brown trout.', yourBoard: 'Your case board', notTrusted: 'Not trusted',                                                 // * the last two
  // the line of the child's case report that said what nobody knew yet (../../game/PART-2-WORDS-WRITTEN.md, F-)
  knownNow: 'Your report said nobody knew yet whether the fish would come back. Now you have seen it.', stillUnknown: 'The fish have not come back, so that line of your report is still open. You can try another plan.',
  tryWas: 'Your earlier try', day: 'Day',                                                                                          // *
};
const PLANS = {
  mink: { title: 'Move the mink away.', text: 'The ranger catches the mink gently in a carrying box and takes it to another river.', theory: 'hunter', short: 'Move the mink' },
  pipe: { title: 'Block the Old Pipe.', text: 'The crew caps the pipe and digs out the orange mud.', theory: 'pipe', short: 'Block the pipe' },
  weed: { title: 'Clear the carpet weed.', text: 'The crew stops the weed from spreading and pulls it out of the pool.', theory: 'weed', short: 'Clear the weed' },
};
const ORDER = (() => { const o = ['mink', 'pipe', 'weed'], first = o.find((k) => PLANS[k].theory === PINNED); return first ? [first, ...o.filter((k) => k !== first)] : o; })();
const THEORY_TEXT = { hunter: 'A hunter is eating the fish.', pipe: 'The Old Pipe is making the water dirty.', weed: 'Carpet weed has covered Kingfisher Pool.' };

// ---- the counts (DIRECTION.md section 11) ------------------------------------------------------------------------------------------------------
const counts = { moveOn: 0, decisions: 0, longestWait: 0, firstAction: null }, moveKinds = new Set(), decisionLog = [];
const moved = (kind) => { if (!moveKinds.has(kind)) { moveKinds.add(kind); counts.moveOn = moveKinds.size; } };
const decide = (what) => { counts.decisions++; decisionLog.push(what); };
const waited = (sec) => { counts.longestWait = Math.max(counts.longestWait, Math.round(sec * 10) / 10); };

// =====================================================================================================================================================
// The place: Kingfisher Pool at 20:00, seen from the base of the angler's jetty, 1.5 above the planks, looking east-south-east over the pool
// =====================================================================================================================================================
const LOOK = reserveLook('sunset');
// The picture keeps the same width of the world at every window size (the people keep their size when Florence's band grows taller; a squarer
// window sees more sky and jetty instead): the kit widens the view for any shape narrower than MINA, and every window here is narrower.
const HT = 1.36, MINA = 3.2, FOV = 2 * Math.atan(HT / MINA) * 180 / Math.PI;
const EYE = [-22.4, 2.26, 8.1], AIM = [2.6, 0, 24.5], HIGH = { eye: [-46, 24, 15], at: [-4, 0, 16], fov: FOV }, LOW = { eye: EYE, at: AIM, fov: FOV };
const s = newScene(60); s.still = true; s.minAspect = MINA; Object.assign(s, { eye: [...EYE], at: [...AIM], fov: FOV }); cam.near = 0.05; cam.far = 700;
const START_WEED = 7.6;
const R = buildReserve(s, { weed: START_WEED, cleared: 'all', life: 'quiet', people: {} });
// (plan round 1, item 3) the glow of the picture is never more than 0.35 in this level, so that no bright sky burns out to a white patch
// (plan round 2, item 2) while the weeks pass the cap is 0.20; the plan's ladder (0.15, 0.10, then the bright day's glow and sun) is tuned with ?bloomcap=,
// ?glowk= and ?sunk= and the values kept are written here. Tuned on 9 Dec 2026 (pictures/r2-try-e, r2-try-f): no rung reached 2 per cent, so the last
// rung is kept as the plan says (bloom cap 0.10, glow factor 0.45, sun factor 0.6: 3.35, 3.25 and 3.13 per cent at seconds 2, 6 and 10; mean 121.3 at 6)
// (repairs after the release of 9 Dec 2026, repair 3c) with the sun turned away (see DAYLOOKS) every count was 0.01 per cent or less, so the plan's one try at
// giving the day its brightness back was taken and kept: bloom cap 0.20, SUN_K 0.75, GLOW_K 0.6 (pictures/rep-l6-4: 0.01, 0.01, 0.00 per cent; mean 120.4 at 6)
const WEEKS_BLOOM = +(QS.get('bloomcap') || 0.20), inWeeks = { on: false };   // inWeeks.on: true while step is 'weeks'
const lookOn = (L) => { applyLook(s, L, { centre: [-6, 18], half: 60 }); s.bloom = Math.min(s.bloom ?? 0.5, inWeeks.on ? WEEKS_BLOOM : 0.35); };
lookOn(LOOK);
const g = R.group, WD = R.weed, J = R.buildings.jetty, A = R.animals;
R.clearFlora(3, 18, 26, ['lily']);                         // the pool's own lilies come back only when the pool is clear (they grow on Day 11)
// (repairs after the release of 9 Dec 2026, repair 3b) two clearings on the camera's side of the heap and of the puller, so that no reed blade stands in front
// of them in the raking view (and the heap stands clear of reeds in the three weeks). Tuning rule: ?reedr=N raises both radii by 0.5 N times (at most twice),
// then ?reedgrass adds 'grass' to both lists
const REED_UP = 0.5 * Math.min(2, +(QS.get('reedr') || 0)), REED_KINDS = ['reed', 'sedge', 'fern', 'marram', ...(QS.has('reedgrass') ? ['grass'] : [])];
R.clearFlora(-19.6, 18.2, 1.6 + REED_UP, REED_KINDS); R.clearFlora(-18.4, 17.2, 1.4 + REED_UP, REED_KINDS);
// seen this low, the carpet's own leaves read like lily pads: a mat of dark green under each of its cells, and a little of its own glow, make it a carpet
WD.mesh.material.emissive = new THREE.Color('#243f08');
// (plan round 2, item 1) the same fill as The Whole Picture's low look under its carpet (level 4, carpetUnder: '#6fa84a', the green of the carpet's own leaves)
const underGeo = new THREE.BoxGeometry(1.62, 0.02, 1.62), underMat = new THREE.MeshLambertMaterial({ color: '#6fa84a' });
const UNDER_Y = +(QS.get('undery') || 0.004);   // raised to 0.02 by the plan's rule if water still shows between cells
const under = new THREE.InstancedMesh(underGeo, underMat, WD.cells.length); under.receiveShadow = true; g.add(under);
const uShow = new Float32Array(WD.cells.length), fading = new Map();   // cell index -> the time its raft was pulled (its mat then fades over 1 second)
const o3 = new THREE.Object3D();
function tickUnder(now) { WD.cells.forEach((c, i) => { let k = c.show; const f = fading.get(i); if (f != null) { const q = Math.min(1, (now - f) / (1000 / SPEED)); k = Math.max(k, 1 - q); if (q >= 1) fading.delete(i); }
    if (k >= 0.5) k = 1;   // (plan round 2, item 1) a cell shown at half or more draws its mat at full size, so the carpet reads as one unbroken mat
    if (Math.abs(k - uShow[i]) < 0.001 && !refreshAll) return; uShow[i] = k; o3.position.set(c.x, UNDER_Y, c.z); o3.rotation.set(0, 0, 0); o3.scale.set(k, 1, k); o3.updateMatrix(); under.setMatrixAt(i, o3.matrix); });
  under.instanceMatrix.needsUpdate = true; refreshAll = false; }
let refreshAll = true;
const refreshWeed = () => WD.pull({ cells: [], x: 0, z: 0, out: 0 }, 0.0001);     // draws the carpet again after cells were hidden or shown by hand
const gy = (x, z) => R.groundAt(x, z);

// ---- the people: the ranger on the jetty at the left, two volunteers in the shallows, the family and the angler on the bank at the right ------
const faceEye = (o, wx = o.position.x, wz = o.position.z) => Math.atan2(EYE[0] - wx, EYE[2] - wz);
const ranger = makeRanger(g, [-17.6, J.y ?? 0.76, 9.0]); ranger.rotation.y = faceEye(ranger) - 0.25;
const v1 = makeVolunteer(g, [-19.2, -0.2, 12.2]), v2 = makeVolunteer(g, [-15.0, -0.3, 7.0], { which: 1 }); v1.rotation.y = faceEye(v1) + 0.5; v2.rotation.y = faceEye(v2) - 0.6;
// (plan round 2, item 1) the family stands behind the heap, inland, each member turned to face the rafts' middle (RAFT_MID, below); ?famwest=0.8 moves all
// three 0.8 further west together, once, if a tree or a clump of reeds stands within 0.8 of a member
const FAM_POS = [[-22.4, 16.0], [-23.0, 16.9], [-22.6, 17.8]].map(([x, z]) => [x - +(QS.get('famwest') || 0), z]), FAM_FACE = [-10.5, 19.5];
const fam = makeFamily(g, [FAM_POS[0][0], 0, FAM_POS[0][1]], { turn: 0 }); fam.rotation.y = 0;
fam.members.forEach((m, i) => { const [wx, wz] = FAM_POS[i]; m.position.set(wx - fam.position.x, R.groundAt(wx, wz) - fam.position.y, wz - fam.position.z); m.rotation.y = Math.atan2(FAM_FACE[0] - wx, FAM_FACE[1] - wz); });
const angler = makeAngler(g, [-20.6, 0.5, 20.5], { sit: true }); angler.rotation.y = 1.9;
const boat = makeBoat(g, [-11.5, 0, 6.3], { turn: Math.PI / 2, lamp: false });
// the ranger's clipboard, and the volunteers' rakes
{ const cb = new THREE.Group(), b = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.44, 0.04), new THREE.MeshLambertMaterial({ color: '#7a5634' })), p = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.34, 0.01), new THREE.MeshLambertMaterial({ color: '#f4efe2' }));
  p.position.set(0, -0.03, 0.025); cb.add(b, p); cb.position.set(0, -0.62, 0.16); cb.rotation.x = -1.0; ranger.arms[0].add(cb); ranger.arms[0].rotation.x = -0.75; }
const rakes = [v1, v2].map((v, i) => { const r = makeRake(v, [i ? -0.42 : 0.42, -0.9, 0.25]); r.rotation.x = 0.12; v.arms[i ? 0 : 1].rotation.x = -0.45; return r; });
ranger.face('smile');

// ---- the digital sign of the day on its post at the jetty's base: amber figures on a dark face (amber, never yellow) ----------------------------
const signC = document.createElement('canvas'); signC.width = 256; signC.height = 112; const signT = new THREE.CanvasTexture(signC); signT.colorSpace = THREE.SRGBColorSpace;
const sign = new THREE.Group(); sign.position.set(-18.6, 0.76, 7.45); g.add(sign);
{ const post = new THREE.Mesh(new THREE.BoxGeometry(0.1, 1.55, 0.1), new THREE.MeshLambertMaterial({ color: '#3a2c22' })); post.position.y = 0.78; sign.add(post);
  const face = new THREE.Mesh(new THREE.BoxGeometry(0.74, 0.36, 0.08), new THREE.MeshLambertMaterial({ color: '#1d2329' })); face.position.y = 1.7; sign.add(face);
  const scr = new THREE.Mesh(new THREE.PlaneGeometry(0.68, 0.3), new THREE.MeshBasicMaterial({ map: signT, toneMapped: false })); scr.position.set(0, 1.7, 0.045); sign.add(scr);
  sign.rotation.y = faceEye(sign) + 0.15; sign.userData.machine = true; sign.act = () => { voice('chink'); return tw(0.4, (k) => { sign.rotation.z = Math.sin(k * Math.PI * 3) * 0.03 * (1 - k); }); }; }
let signDay = 0;
function setDay(d) { if (d === signDay) return; signDay = d; const x = signC.getContext('2d'); x.fillStyle = '#0d1114'; x.fillRect(0, 0, 256, 112); x.fillStyle = '#ff9a3c'; x.shadowColor = '#ff8a2a'; x.shadowBlur = 14;
  x.font = '800 66px "Courier New", monospace'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(`${W.day} ${d}`, 128, 60); x.shadowBlur = 0; signT.needsUpdate = true; }
setDay(1);

// ---- the heap on the bank at the right, which grows with each raft --------------------------------------------------------------------------
const HEAP = [-20.4, gy(-20.4, 16.6), 16.6];   // (plan round 2, item 1) on the bank beside the line of the pull, seen with the rafts from the water
// (plan round 1, item 2) the heap starts empty, as a low timber frame; each raft that lands adds one bright green slab, laid crosswise on the last,
// so that after six the stack is about 1.6 high
const heap = new THREE.Group(); heap.position.set(...HEAP); g.add(heap);
const WEED_TOP = '#8cc23e', WEED_UNDER = '#5f8f22', WEED_GLOW = '#2e4c0a';   // the bright green of the carpet in proud-1 picture 033
const weedMat = new THREE.MeshLambertMaterial({ color: WEED_TOP, emissive: WEED_GLOW }), underSideMat = new THREE.MeshLambertMaterial({ color: WEED_UNDER });
{ const wood = new THREE.MeshLambertMaterial({ color: '#6b4a30' });
  for (const [w, d, x, z] of [[2.2, 0.16, 0, -0.72], [2.2, 0.16, 0, 0.72], [0.16, 1.6, -1.02, 0], [0.16, 1.6, 1.02, 0]]) { const m = new THREE.Mesh(new THREE.BoxGeometry(w, 0.16, d), wood); m.position.set(x, 0.08, z); m.castShadow = true; heap.add(m); } }
const HEAP_SLAB = 0.24, heapSlabs = Array.from({ length: 6 }, (_, i) => { const sg = new THREE.Group(), top = new THREE.Mesh(new THREE.BoxGeometry(1.8, HEAP_SLAB * 0.55, 1.3), weedMat), und = new THREE.Mesh(new THREE.BoxGeometry(1.76, HEAP_SLAB * 0.45, 1.26), underSideMat);
  top.position.y = HEAP_SLAB * 0.725; und.position.y = HEAP_SLAB * 0.225; top.castShadow = und.castShadow = true; sg.add(und, top);
  for (let k = 0; k < 6; k++) { const lip = new THREE.Mesh(new THREE.BoxGeometry(0.3 + (k % 3) * 0.12, 0.08, 0.22), weedMat); const a = k / 6 * Math.PI * 2 + i; lip.position.set(Math.cos(a) * 0.92, HEAP_SLAB * 0.4 - (k % 2) * 0.06, Math.sin(a) * 0.66); lip.rotation.set(0, a, (k % 2 ? 0.4 : -0.3)); sg.add(lip); }
  sg.position.y = 0.16 + i * HEAP_SLAB; sg.rotation.y = i % 2 ? Math.PI / 2 : 0.1 * (i % 3); sg.visible = false; heap.add(sg); return sg; });
let heapN = 0; heap.visible = false;
const showHeap = () => heapSlabs.forEach((sl, i) => { sl.visible = i < heapN; sl.scale.set(1, 1, 1); });
// drops of water: small pale drops that fall from a point and are gone (drips from the heap, water streaming off a tipping raft, drops from the rope)
const dropMat = new THREE.MeshBasicMaterial({ color: '#dcefff', transparent: true, opacity: 0.85 }), dropGeo = new THREE.BoxGeometry(0.05, 0.13, 0.05), liveDrops = [];
function dropFrom(x, y, z, to = 0) { const m = new THREE.Mesh(dropGeo, dropMat); m.position.set(x, y, z); g.add(m); liveDrops.push({ m, v: 0, to }); }
function tickDrops(dt) { for (let i = liveDrops.length - 1; i >= 0; i--) { const d = liveDrops[i]; d.v += 9.8 * dt * SPEED; d.m.position.y -= d.v * dt * SPEED; if (d.m.position.y <= d.to) { d.m.removeFromParent(); liveDrops.splice(i, 1); if (d.to <= 0.05) R.ring(d.m.position.x, d.m.position.z, 0.3); } } }
let dripUntil = 0; const heapTop = () => [HEAP[0], HEAP[1] + 0.16 + heapN * HEAP_SLAB, HEAP[2]];

// ---- the floating barrier, drawn in the child's colour, and its three places -----------------------------------------------------------------
const BARS = { above: [[-12.4, -4], [17, -4]], brook: [[-20, 0.3], [-20, 5.5]], below: [[-6.8, 37], [8.0, 37]] };
const bar3 = makeBarrier(g, [[0, -200], [0.5, -200]]); bar3.visible = false;
const mineCol = new THREE.Color(COL), mineTop = new THREE.Color(COL).offsetHSL(0, 0, 0.08);
function setBarrier(P) { bar3.set(P); bar3.traverse((o) => { if (!o.isMesh || !o.geometry.attributes.color) return; const c = o.geometry.attributes.color;
  for (let i = 0; i < c.count; i++) { const r = c.getX(i), gg = c.getY(i), b = c.getZ(i); if (r > gg * 1.6 && r > b * 1.6) { const t = r > 0.7 ? mineTop : mineCol; c.setXYZ(i, t.r, t.g, t.b); } } c.needsUpdate = true; }); }
// the work boat that draws the barrier out (a second boat, so that the boat at the jetty stays where it is)
const tug = makeBoat(g, [0, 0, 0], { turn: 0, lamp: false }); tug.visible = false; tug.scale.setScalar(0.8);

// ---- the lilies that open on Day 11, the perch post for Flash, the scraps of weed, the angler's float ---------------------------------------
const LILY = [[-9, 17], [-4.5, 22], [-11.5, 22.5], [1, 14], [-6.5, 12.5], [4, 25], [-1.5, 27]];
const lilies = LILY.map(([x, z], i) => { const lg = new THREE.Group(); lg.position.set(x, 0.02, z); g.add(lg); plant(lg, 'lily', [[0, 0, 0, 1.25, i * 1.3]]);
  for (const [fx, fz] of [[0.1, 0.05], [0.6, 0.45]]) { const f = new THREE.Group(); f.position.set(fx, 0.06, fz); lg.add(f); for (let k = 0; k < 6; k++) { const p = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.06, 0.26), new THREE.MeshLambertMaterial({ color: '#fbfaf4', emissive: '#3a3630' })); p.position.set(Math.sin(k) * 0.1, 0.04, Math.cos(k) * 0.1); p.rotation.y = k; p.rotation.x = -0.4; f.add(p); }
    const mid = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.08, 0.08), new THREE.MeshLambertMaterial({ color: '#f2c84a' })); mid.position.y = 0.08; f.add(mid); }
  lg.scale.setScalar(0.001); lg.visible = false; return lg; });
const PERCH = [-14.2, 0, 12.4];
const perch = new THREE.Mesh(new THREE.BoxGeometry(0.14, 2.0, 0.14), new THREE.MeshLambertMaterial({ color: '#5a4330' })); perch.position.set(PERCH[0], 0.6, PERCH[2]); perch.castShadow = true; g.add(perch);
const flashHome = { p: A.flash.position.clone(), r: A.flash.rotation.y, s: A.flash.scale.x };
const greyHome = { p: A.oldGrey.position.clone(), r: A.oldGrey.rotation.y, s: A.oldGrey.scale.x }, heronHome = () => { A.oldGrey.position.copy(greyHome.p); A.oldGrey.rotation.y = greyHome.r; A.oldGrey.scale.setScalar(greyHome.s); };
const rippleHome = { p: A.ripple.position.clone(), r: A.ripple.rotation.y };
const dartHome = A.dart ? A.dart.position.clone() : null;
const scraps = Array.from({ length: 8 }, (_, i) => { const m = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.05, 0.4), new THREE.MeshLambertMaterial({ color: ['#5f8f22', '#6fa84a'][i % 2], emissive: '#1a2e06' })); m.visible = false; g.add(m); return m; });
const float = new THREE.Group(); { const a = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.2, 0.22), new THREE.MeshLambertMaterial({ color: '#d23a2e' })), b = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.14, 0.16), new THREE.MeshLambertMaterial({ color: '#ffffff' })); b.position.y = 0.16; float.add(a, b); }
float.position.set(-13.4, 0.05, 19.2); float.visible = false; float.scale.setScalar(1.4); g.add(float);
const lineGeo = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(), new THREE.Vector3()]), fishLine = new THREE.Line(lineGeo, new THREE.LineBasicMaterial({ color: '#e8e2d4', transparent: true, opacity: 0.7 })); fishLine.visible = false; g.add(fishLine);
// a small brown trout that flicks out of the water where a raft was pulled
const flick = new THREE.Group(); { const body = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.2, 0.62), new THREE.MeshLambertMaterial({ color: '#9a7448' })); const belly = new THREE.Mesh(new THREE.BoxGeometry(0.17, 0.06, 0.5), new THREE.MeshLambertMaterial({ color: '#e2cfa0' })); belly.position.y = -0.08;
  const tail = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.24, 0.16), new THREE.MeshLambertMaterial({ color: '#7a5a34' })); tail.position.z = -0.36; flick.add(body, belly, tail);
  for (const [y, z] of [[0.05, 0.1], [0.02, -0.08], [0.06, -0.18], [-0.01, 0.2]]) { const sp = new THREE.Mesh(new THREE.BoxGeometry(0.17, 0.04, 0.04), new THREE.MeshLambertMaterial({ color: '#3a2a18' })); sp.position.set(0, y, z); flick.add(sp); } }
flick.visible = false; flick.scale.setScalar(1.6); g.add(flick);

// =====================================================================================================================================================
// The six rafts: groups of the carpet's cells in front of the jetty, chosen so that each rope loop stands clear of the people and of the others
// =====================================================================================================================================================
// (plan round 1, item 2) The rafts are things in the picture: six slabs of carpet, each 1.8 across x by 2.4 along z and 0.12 thick, in two rows of
// three, cut apart by the crew with gaps of 0.15 of dark water. The middle of the six is the middle of the six rafts of the first build (-10.9, 19.6),
// moved to (-10.5, 19.5) so that the slabs' edges lie on the carpet's own squares of 1.5. The raft nearest the heap is pulled first.
const RAFT_X = 1.8, RAFT_Z = 2.4, RAFT_T = 0.12, RAFT_GAP = 0.15, RAFT_MID = [-10.5, 19.5];
// The block of six faces the heap: U is the way from the block's middle to the heap (each raft's short side, 1.8, lies along it, two rows deep) and
// A runs across it (each raft's long side, 2.4, three rafts side by side), so that from the bank the three rafts of a row stand side by side.
const U = (() => { const dx = HEAP[0] - RAFT_MID[0], dz = HEAP[2] - RAFT_MID[1], l = Math.hypot(dx, dz); return [dx / l, dz / l]; })(), AX = [-U[1], U[0]], RAFT_TURN = Math.atan2(AX[0], AX[1]);   // AX is the "A" above (A is the reserve's animals)
const toLocal = (x, z, r) => { const dx = x - r[0], dz = z - r[1]; return [dx * U[0] + dz * U[1], dx * AX[0] + dz * AX[1]]; };   // [along U, along A]
const rafts = (() => { const list = []; for (const du of [0.5, -0.5]) for (const k of [-1, 0, 1]) { const su = du * (RAFT_X + RAFT_GAP), sa = k * (RAFT_Z + RAFT_GAP); list.push({ x: RAFT_MID[0] + U[0] * su + AX[0] * sa, z: RAFT_MID[1] + U[1] * su + AX[1] * sa, su, sa, cells: [], done: false }); }
  list.sort((a, b) => Math.hypot(a.x - HEAP[0], a.z - HEAP[2]) - Math.hypot(b.x - HEAP[0], b.z - HEAP[2])); list.forEach((r, i) => { r.i = i; });
  // the carpet's squares under each raft (their middles inside the raft), which the raft replaces when the crew cuts it
  WD.cells.forEach((c, ci) => { for (const r of list) { const [lu, la] = toLocal(c.x, c.z, [r.x, r.z]); if (Math.abs(lu) < RAFT_X / 2 + RAFT_GAP / 2 && Math.abs(la) < RAFT_Z / 2 + RAFT_GAP / 2) { r.cells.push(ci); break; } } });
  return list; })();
const raftShown = (r) => r.cells.filter((i) => WD.cells[i].show > 0.5);
// every square of the carpet whose middle lies inside the block of six rafts (0.4 in from its edge): the slabs take their place when the crew cuts them
const cutCells = (() => { const hu = RAFT_X + RAFT_GAP / 2 - 0.4, ha = 1.5 * RAFT_Z + RAFT_GAP - 0.4;
  return WD.cells.map((c, i) => { const [lu, la] = toLocal(c.x, c.z, RAFT_MID); return Math.abs(lu) < hu && Math.abs(la) < ha ? i : -1; }).filter((i) => i >= 0); })();
const bursts = makeBursts(THREE, s.scene);
const cleared = new Set();   // squares of the carpet the raking has opened (the cut, the rafts' places and their wakes); they stay open until a reset
function openCells(list) { const now = performance.now(); let any = false; for (const ci of list) { if (cleared.has(ci)) continue; cleared.add(ci); const c = WD.cells[ci]; if (c.show > 0) fading.set(ci, now); c.show = 0; c.want = 0; any = true; } if (any) { refreshWeed(); refreshAll = true; } }
const cellsNear = (x, z, ru, ra) => WD.cells.map((c, i) => { if (!(c.show > 0)) return -1; const [lu, la] = toLocal(c.x, c.z, [x, z]); return Math.abs(lu) < ru && Math.abs(la) < ra ? i : -1; }).filter((i) => i >= 0);
// one slab: a bright green top with the carpet's own small leaves on it, a darker wet underside, ragged lips round its edge, and the crew's hook in the middle
function raftMesh(r) { const grp = new THREE.Group(), body = new THREE.Group(); grp.add(body);
  const top = new THREE.Mesh(new THREE.BoxGeometry(RAFT_X, RAFT_T * 0.5, RAFT_Z), weedMat); top.position.y = RAFT_T * 0.25; top.castShadow = true; top.receiveShadow = true;
  const und = new THREE.Mesh(new THREE.BoxGeometry(RAFT_X - 0.04, RAFT_T * 0.5, RAFT_Z - 0.04), underSideMat); und.position.y = -RAFT_T * 0.25; body.add(und, top);
  for (const sz of [-0.62, 0.62]) { const leaves = new THREE.Mesh(WD.mesh.geometry, WD.mesh.material); leaves.position.set(0, RAFT_T * 0.5 + 0.005, sz); leaves.scale.set(RAFT_X / 1.75, 1, RAFT_Z / 2 / 1.75); leaves.rotation.y = (r.i % 2) * Math.PI; body.add(leaves); }
  for (let k = 0; k < 14; k++) { const side = k % 4, t = ((k * 0.37 + r.i * 0.13) % 1) - 0.5, w = 0.25 + ((k * 7 + r.i) % 5) * 0.07, out = 0.06 + ((k * 3 + r.i) % 4) * 0.05;
    const lip = new THREE.Mesh(new THREE.BoxGeometry(side < 2 ? out * 2 : w, RAFT_T * 0.6, side < 2 ? w : out * 2), k % 3 ? weedMat : underSideMat);
    if (side === 0) lip.position.set(RAFT_X / 2, 0, t * RAFT_Z); else if (side === 1) lip.position.set(-RAFT_X / 2, 0, t * RAFT_Z); else if (side === 2) lip.position.set(t * RAFT_X, 0, RAFT_Z / 2); else lip.position.set(t * RAFT_X, 0, -RAFT_Z / 2);
    lip.rotation.y = (k % 5 - 2) * 0.12; body.add(lip); }
  const hook = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.04, 6, 12), new THREE.MeshLambertMaterial({ color: '#3a3a3a' })); hook.rotation.x = Math.PI / 2; hook.position.y = RAFT_T * 0.5 + 0.06; body.add(hook);
  grp.position.set(r.x, 0.04, r.z); grp.rotation.y = RAFT_TURN; grp.visible = false; g.add(grp); r.mesh = grp; r.body = body; r.bob = 0; r.shake = [0, 0]; return grp; }
for (const r of rafts) raftMesh(r);
// the rope from the hook of the raft being pulled to the crew member's hands on the bank
const ropeGeo = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3()]);
const rope3 = new THREE.Line(ropeGeo, new THREE.LineBasicMaterial({ color: '#d9c7a0' })); rope3.visible = false; rope3.frustumCulled = false; g.add(rope3);
// (plan round 2, item 1) the camera for the raking is seen from the water, from the south: the heap and the puller at the left, the six rafts at the right,
// and a pulled raft travels from right to left across the picture. ?rakecam=ex,ey,ez,ax,ay,az,fov is for tuning by the plan's rule
const RAKE = (() => { const c = { eye: [-13.5, 6.0, 31.5], at: [-14.5, 0.3, 18.0], fov: 34, min: 1 }, q = (QS.get('rakecam') || '').split(',').map(Number);
  if (q.length >= 7 && q.every((n) => Number.isFinite(n))) { c.eye = q.slice(0, 3); c.at = q.slice(3, 6); c.fov = q[6]; } return c; })();
// the views of this level and how wide each is: the level's own views keep the picture's width at every window (MINA); the raking view has its
// field of view as it is. glideView moves between them without a jump in the angle of view.
const effFov = (f, min) => (cam.aspect >= min ? f : 2 * Math.atan(Math.tan(f * Math.PI / 360) * min / cam.aspect) * 180 / Math.PI);
async function glideView(v, sec) { s.fov = cam.fov; s.minAspect = 1; await glide({ eye: v.eye, at: v.at, fov: effFov(v.fov, v.min ?? MINA) }, sec); s.fov = v.fov; s.minAspect = v.min ?? MINA; s.eye = [...v.eye]; s.at = [...v.at]; }

// =====================================================================================================================================================
// The layer over the picture: the yellow targets, the speech of the ranger, the proofs, the round picture of the job, the sheets
// =====================================================================================================================================================
const mk = (cls, parent, tag = 'div') => { const e = document.createElement(tag); if (cls) e.className = cls; parent.append(e); return e; };
const targets = mk('', $('view')); targets.id = 'targets';
const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); svg.classList.add('bars'); targets.append(svg);
const ov = mk('', $('view')); ov.id = 'ov';
const rsay = mk('rsay', ov); rsay.hidden = true;
const proofs = mk('proofs', ov); proofs.hidden = true;
const inset = mk('inset', ov); inset.hidden = true; const insetC = document.createElement('canvas'); insetC.width = 320; insetC.height = 320; inset.append(insetC);
const sheet = mk('sheet', ov); sheet.hidden = true;
const acts = document.createElement('div'); acts.id = 'acts'; $('say').after(acts);
const setActs = (list) => { acts.replaceChildren(...list); };
const v3 = new THREE.Vector3();
const proj = (x, y, z) => { v3.set(x, y, z).project(cam); return [(v3.x + 1) / 2 * view.clientWidth, (1 - v3.y) / 2 * view.clientHeight, v3.z]; };
// the ranger speaks in a white box beside her head (the sky there holds nothing the child needs)
// (plan round 2, item 2) at the end of the jetty she first turns in 0.4 seconds to face the camera, then speaks
let sayTok = 0;
function rangerSays(text) { const tok = ++sayTok; if (!text) { rsay.hidden = true; return; }
  if (rangerOut) { const r0 = ranger.rotation.y, r1 = faceEye(ranger); if (Math.abs(wrapA(r1 - r0)) > 0.02) { rsay.hidden = true; tw(0.4, (q) => { ranger.rotation.y = r0 + wrapA(r1 - r0) * ease(q); }).then(() => { if (tok === sayTok) showRangerSpeech(text); }); return; } }
  showRangerSpeech(text); }
function showRangerSpeech(text) { rsay.innerHTML = `<b>The ranger</b><p>${esc(text)}</p>`; speakable(rsay); rsay.hidden = false; placeSpeech(); ranger.face('smile'); }
function placeSpeech() { if (rsay.hidden) return; ranger.head.getWorldPosition(v3); const [hx, hy] = proj(v3.x, v3.y + 0.3, v3.z), W2 = view.clientWidth;
  const w = rsay.offsetWidth, h = rsay.offsetHeight; let x = hx + 46, y = Math.max(74, hy - h - 6); if (x + w > W2 - 12) x = W2 - 12 - w;
  // (repair pass, 14 Dec 2026) while the barrier lines show, the bubble stands where it covers none of them or their names: beside the head, then to its left, then below it
  if (showBars) { const vr = view.getBoundingClientRect(), H2 = view.clientHeight, keep = [];
    for (const e of Object.values(barEls)) for (const el of [e.l, e.lab]) { if (!el || el.hidden) continue; const r = el.getBoundingClientRect(); if (r.width || r.height) keep.push({ l: r.left - vr.left - 8, t: r.top - vr.top - 8, r: r.right - vr.left + 8, b: r.bottom - vr.top + 8 }); }
    const clear = (cx, cy) => !keep.some((o) => cx < o.r && o.l < cx + w && cy < o.b && o.t < cy + h);
    const fitX = (v) => Math.max(12, Math.min(W2 - 12 - w, v)), fitY = (v) => Math.max(74, Math.min(H2 - 12 - h, v));
    const tries = [[x, y], [fitX(hx - 46 - w), y], [fitX(hx - w / 2), fitY(hy + 40)], [fitX(hx + 46), fitY(hy + 40)], [fitX(hx - 46 - w), fitY(hy + 40)]];
    let ok = tries.find(([cx, cy]) => clear(cx, cy));
    // none of those is clear: the clear place nearest the first one, looked for in steps of 16 pixels over the picture
    if (!ok) { let best = Infinity; for (let cy = 74; cy <= H2 - 12 - h; cy += 16) for (let cx = 12; cx <= W2 - 12 - w; cx += 16) { const d = Math.hypot(cx - x, cy - y); if (d < best && clear(cx, cy)) { best = d; ok = [cx, cy]; } } }
    if (ok) [x, y] = ok; }
  rsay.style.left = `${Math.round(x)}px`; rsay.style.top = `${Math.round(y)}px`;
  rsay.style.setProperty('--tail', `${Math.max(14, Math.min(w - 30, hx - x))}px`); }

// ---- the rope loops and the heap plate -------------------------------------------------------------------------------------------------------
// (plan round 1, item 2) the rope loop lying on each raft: a yellow ring 54 pixels across with the raft's hook in its middle, the only yellow in the
// scene. One press on it sends the raft to the heap (the crew pulls it in). The loop of the raft nearest the heap is the next press ("due").
const LOOP = '<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="5"/></svg>';
for (const r of rafts) { const e = mk('loop', targets, 'button'); e.setAttribute('aria-label', 'A raft of weed'); e.innerHTML = LOOP; e.hidden = true; r.el = e;
  e.onclick = () => pressRaft(r); e.onpointerenter = () => { voice('rope'); hoverRaft(r); }; }
// the heap's name: white words over it, shown only while the pointer is on the heap or Florence's words speak of it
const heapAt = () => { const p = proj(HEAP[0], HEAP[1] + 0.5, HEAP[2]); return [p[0], p[1]]; };
const heapName = mk('heapname', targets); heapName.textContent = W.heap; heapName.hidden = true;
let heapHover = false;
// the three bars for the barrier, with their names beside them, and the child's arrow from level 4 lying faintly on the water
const barEls = {}; for (const id of Object.keys(BARS)) { const l = document.createElementNS(svg.namespaceURI, 'line'); l.classList.add('bar'); const hit = document.createElementNS(svg.namespaceURI, 'line'); hit.classList.add('barhit');
  hit.addEventListener('click', () => placeBarrier(id)); hit.addEventListener('pointerenter', () => { l.classList.add('hov'); voice('rope'); }); hit.addEventListener('pointerleave', () => l.classList.remove('hov'));
  svg.append(l, hit); const lab = mk('tlabel', targets, 'button'); lab.textContent = W.bars[id]; lab.onclick = () => placeBarrier(id); lab.hidden = true; barEls[id] = { l, hit, lab }; }
const arrowEl = document.createElementNS(svg.namespaceURI, 'path'); arrowEl.classList.add('arrow4'); svg.prepend(arrowEl);
const ropeEl = document.createElementNS(svg.namespaceURI, 'path'); ropeEl.classList.add('rope'); svg.prepend(ropeEl);
const ARROW_DIR = { east: [1, 0], downstream: [0, 1], west: [-1, 0], upstream: [0, -1] };
let showBars = false;

// ---- laying everything out over the picture, each frame -----------------------------------------------------------------------------------
function layout() {
  const W2 = view.clientWidth, H2 = view.clientHeight; svg.setAttribute('viewBox', `0 0 ${W2} ${H2}`);
  // the loops lie on their rafts, placed from the raft's hook every frame; they show only while a raft can be pressed (not during the cut or a pull)
  const vis = rafts.filter((r) => step === 'rake' && cutDone && !r.done && !pulling && !crewOn && (!hauling || hauling === r)), due = vis[0] || null;
  for (const r of rafts) { r.el.hidden = !vis.includes(r); if (!vis.includes(r)) continue; const p = r.mesh.position, a = proj(p.x, p.y + RAFT_T * 0.5 + 0.06, p.z); r.at = a; r.el.style.left = `${a[0] + r.shake[0]}px`; r.el.style.top = `${a[1] + r.shake[1]}px`; r.el.classList.toggle('due', r === due); }
  const hp = heapAt(), sayHeap = /heap/i.test($('say').textContent || ''); heapName.hidden = !(heap.visible && (heapHover || sayHeap)); if (!heapName.hidden) { heapName.style.left = `${hp[0]}px`; heapName.style.top = `${hp[1] - 40}px`; }
  for (const [id, e] of Object.entries(barEls)) { const [[x0, z0], [x1, z1]] = BARS[id], a = proj(x0, 0.2, z0), b = proj(x1, 0.2, z1), on = showBars;
    for (const l of [e.l, e.hit]) { l.setAttribute('x1', a[0]); l.setAttribute('y1', a[1]); l.setAttribute('x2', b[0]); l.setAttribute('y2', b[1]); l.style.display = on ? '' : 'none'; }
    e.l.classList.toggle('placed', bar === id); e.lab.hidden = !on; if (on) { const m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], off = LABEL_OFF[id]; const lw = e.lab.offsetWidth || 340; e.lab.style.left = `${Math.max(8, Math.min(view.clientWidth - lw - 8, m[0] + off[0]))}px`; e.lab.style.top = `${m[1] + off[1]}px`; e.lab.classList.toggle('placed', bar === id); } }
  if (showBars && ARROW) { const [dx, dz] = ARROW_DIR[ARROW], c = [3, 16], L = 9, a = proj(c[0] - dx * L / 2, 0.1, c[1] - dz * L / 2), b = proj(c[0] + dx * L / 2, 0.1, c[1] + dz * L / 2), ang = Math.atan2(b[1] - a[1], b[0] - a[0]), hl = 26;
    const h1 = [b[0] - Math.cos(ang - 0.5) * hl, b[1] - Math.sin(ang - 0.5) * hl], h2 = [b[0] - Math.cos(ang + 0.5) * hl, b[1] - Math.sin(ang + 0.5) * hl];
    arrowEl.setAttribute('d', `M${a[0]} ${a[1]}L${b[0]} ${b[1]}M${h1[0]} ${h1[1]}L${b[0]} ${b[1]}L${h2[0]} ${h2[1]}`); arrowEl.style.display = ''; } else arrowEl.style.display = 'none';
  placeSpeech(); }
// where each bar's name stands, from the middle of the bar, in pixels (so that no name covers another bar or the arrow)
const LABEL_OFF = { above: [-380, -70], brook: [-172, 40], below: [16, -60] };   // each name sits beside its bar, never over it

// =====================================================================================================================================================
// The state of the level
// =====================================================================================================================================================
let step = 'loading', ready = false, plan = null, bar = null, tries = [], current = null, crewOn = false, crewDone = false, weeksSeen = 0, guideFirst = null, guideOpened = false, agreed = false;
let endSent = false, mapPressed = false, kept = null, drag = null, sel = null, moveOpen = false, poolState = START_WEED, PIC = null, UW = null, life = null;
let cutDone = false, pulling = false, hauling = null, weeksAt = 0, weeksLong = 0;
const pulledCount = () => rafts.filter((r) => r.done).length;
function saveRecord() { writePart('rescue', { tries: tries.map((t) => ({ plan: t.plan, barrier: t.barrier || null, clear: t.clear, patch: t.patch })), kept, barrier: bar, rafts: pulledCount(), crewFinished: crewDone,
  clear: !!(current && current.clear), patch: !!(current && current.patch), guideFirst, guideOpened, agreed }); }

// =====================================================================================================================================================
// The pictures on the plan cards and the proofs, taken once the reserve has been drawn
// =====================================================================================================================================================
async function takePictures() { const sc = s.scene, P = R.places;
  const pics = {};
  // the mink by the Footbridge, the Old Pipe with its orange stain, and the carpet over the pool seen low from the bank
  // (a mink made for this picture on the open bank west of the Footbridge, where the camera can see it whole, as in level 5; Dart stays where he is)
  { const fb = P.footbridge, mx = fb.stand[0] + 1.2, mz = fb.stand[1] + 1.8, mk2 = makeMink(g, [mx, gy(mx, mz), mz], { turn: 0 }); mk2.updateMatrixWorld(true); const d = new THREE.Box3().setFromObject(mk2).getCenter(new THREE.Vector3());
    pics.mink = photo(sc, [d.x + 1.0, d.y + 0.55, d.z + 0.8], d.toArray(), 36, PW, PH, 3); mk2.removeFromParent(); }
  const pm = [12.9, 0.95, -21.2]; pics.pipe = photo(sc, [pm[0] - 3.6, 3.6, pm[2] + 4.6], [pm[0] - 0.2, 0.2, pm[2] + 0.4], 46, PW, PH, 5); void P.oldPipe;
  pics.weed = photo(sc, [-21, 4.2, 24], [-3, -0.5, 13], 42, PW, PH, 7);
  const b3 = R.machines.buoys && R.machines.buoys.B3; if (b3) { b3.updateMatrixWorld(true); const c = new THREE.Box3().setFromObject(b3).getCenter(new THREE.Vector3()); pics.buoyAt = [c.x, c.y, c.z]; }
  pics.tubeBad = tube(false); pics.tubeGood = tube(true); pics.net = emptyNet();
  return pics; }
// the camera's picture is drawn into a corner of the page's own canvas, so the main view is drawn again in the same step and the child never sees the small copy
const again = (pic) => { resize(); return pic; };
const buoyShot = () => { const c = PIC.buoyAt || [8.4, 0.5, 18.6]; return again(photo(s.scene, [c[0] - 2.6, c[1] + 1.2, c[2] - 2.0], c, 32, PW, PH, 9)); };
const patchShot = () => again(photo(s.scene, [-6, 4.2, 30], [2, 0, 41], 42, PW, PH, 11));
const day21Shot = () => again(photo(s.scene, EYE, AIM, FOV, 300, 124, 13));

// =====================================================================================================================================================
// Step 1: the three plans
// =====================================================================================================================================================
function planCard(id) { const p = PLANS[id], b = document.createElement('button'); b.className = 'plancard'; b.dataset.plan = id;
  b.innerHTML = `<img alt="" src="${PIC[id]}"><span><b>${esc(p.title)}</b><small>${esc(p.text)}</small></span>${PLANS[id].theory === PINNED ? '<i class="mypin" aria-label="Your pin"></i>' : ''}`;
  b.onclick = () => choosePlan(id); b.onpointerenter = () => voice('leaf'); return b; }
function triesEls() { return tries.map((t, i) => { const b = document.createElement('button'); b.className = 'trythumb'; b.innerHTML = `<img alt="" src="${t.thumb}"><span>${esc(PLANS[t.plan].short)}${t.barrier ? '' : ''}</span>`;
  b.setAttribute('aria-label', `${W.tryWas}: ${PLANS[t.plan].title}`); b.onclick = () => showTry(i); b.onpointerenter = () => voice('leaf'); return b; }); }
function trayNow(extra = []) { setTray([...extra, ...triesEls()], true); }
async function startPlans(first = false) {
  step = 'plans'; plan = null; current = null; proofs.hidden = true; inset.hidden = true; sheet.hidden = true; showBars = false;
  if (!first) await resetPool();
  rangerSays(W.rangerAsk); says([W.floPlan]); setActs([]);
  trayNow(ORDER.map((id) => { const b = planCard(id), w = document.createElement('span'), sp = speaker({ read: () => b }); w.className = 'planhold'; sp.classList.add('spk-corner'); w.append(b, sp); return w; })); }
async function choosePlan(id) { if (step !== 'plans') return; decide(`plan:${id}`); plan = id; beep(560, 0.08); rangerSays(''); setTray(triesEls(), true);
  if (id === 'weed') return barrierStep(); return jobStep(); }

// ---- a reset to the evening before a job: the carpet as the last three weeks left it, the crew back in the water ---------------------------------
async function resetPool() { await setLookNow(LOOK); setDay(1);
  for (const r of rafts) { r.done = false; r.mesh.visible = false; r.mesh.position.set(r.x, 0.04, r.z); r.mesh.rotation.set(0, RAFT_TURN, 0); r.mesh.scale.set(1, 1, 1); }
  if (s.eye[0] !== EYE[0] || s.eye[2] !== EYE[2] || s.fov !== FOV) await glideView(LOW, 1);
  cleared.clear(); cutDone = false; pulling = false; rope3.visible = false;
  WD.setSize(poolState); fading.clear(); refreshAll = true; heapN = 0; showHeap(); heap.visible = false; crewOn = false; crewDone = false; sel = null; drag = null;
  bar = null; bar3.visible = false; tug.visible = false; lilies.forEach((l) => { l.visible = false; l.scale.setScalar(0.001); }); scraps.forEach((m) => { m.visible = false; });
  tell('away'); mood(null); heronHome(); A.flash.position.copy(flashHome.p); A.flash.rotation.y = flashHome.r; A.flash.scale.setScalar(flashHome.s); rippleBack(); A.ripple.rotation.y = rippleHome.r;
  for (const v of [v1, v2, boat]) v.visible = true; v1.position.set(...V1HOME); v1.rotation.y = faceEye(v1) + 0.5; R.water.setLife('quiet'); rangerHome(); }
async function setLookNow(L) { lookOn(L); }

// =====================================================================================================================================================
// Step 2a: the mink or the pipe. A round picture shows the job for three seconds; then the weeks
// =====================================================================================================================================================
const staged = [];
function stageJob(id) { for (const o of staged) o.removeFromParent(); staged.length = 0;
  // the box stands on the open bank west of the Footbridge (where the plan card's picture of the mink was taken); Dart's den is in the earth
  // bank, where no camera can see, so a mink made for this job runs into the box and Dart is gone from his den afterwards
  if (id === 'mink') { const fb = R.places.footbridge, bx = fb.stand[0] + 1.2, bz = fb.stand[1] + 1.8, by = gy(bx, bz), d = makeMink(g, [bx - 1.0, gy(bx - 1.0, bz - 0.3), bz - 0.3], { turn: 0 }), dp = d.position.clone(); staged.push(d);
    const crate = new THREE.Group(); crate.position.set(bx, by, bz); g.add(crate); staged.push(crate);
    const body = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.5, 0.55), new THREE.MeshLambertMaterial({ color: '#8a6a44' })); body.position.y = 0.25; body.castShadow = true; crate.add(body);
    for (let k = 0; k < 3; k++) { const sl = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.4, 0.02), new THREE.MeshLambertMaterial({ color: '#2a2018' })); sl.position.set(-0.2 + k * 0.2, 0.27, 0.285); crate.add(sl); }
    const lid = new THREE.Group(); lid.position.set(0, 0.5, -0.275); crate.add(lid); const lm = new THREE.Mesh(new THREE.BoxGeometry(0.84, 0.05, 0.58), new THREE.MeshLambertMaterial({ color: '#6e5234' })); lm.position.z = 0.29; lid.add(lm); lid.rotation.x = -1.6;
    const rg = makeRanger(g, [bx - 0.6, gy(bx - 0.6, bz - 1.0), bz - 1.0]); rg.rotation.y = Math.atan2(0.6, 1.0); staged.push(rg);
    const from = dp.clone();
    return { eye: [bx + 1.7, by + 0.95, bz + 1.4], at: [bx - 0.4, by + 0.35, bz - 0.3], fov: 52,
      anim: (k) => { if (d) { const q = Math.min(1, k / 0.45), e = ease(q); d.position.set(from.x + (bx - from.x) * e, from.y + Math.sin(q * Math.PI) * 0.3, from.z + (bz - from.z) * e); d.visible = q < 0.98; }
        lid.rotation.x = -1.6 * (1 - ease(Math.max(0, Math.min(1, (k - 0.45) / 0.2)))); const lift = ease(Math.max(0, (k - 0.7) / 0.3)); crate.position.y = by + lift * 0.55; rg.arms[0].rotation.x = -1.1 * Math.min(1, k * 3); rg.arms[1].rotation.x = -1.1 * Math.min(1, k * 3); },
      done: () => { d.visible = false; if (A.dart) A.dart.visible = false; } }; }
  const P = R.places.oldPipe, m = [12.9, 0.95, -21.2], st = [12.2, gy(12.2, -20.3), -20.3];
  const cap = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.9, 0.4), new THREE.MeshLambertMaterial({ color: '#4a5058' })); cap.castShadow = true; g.add(cap); staged.push(cap);
  const mud = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.4, 0.8), new THREE.MeshLambertMaterial({ color: '#b9783a' })); mud.position.set(st[0] - 1.6, st[1] + 0.2, st[2] + 1.2); g.add(mud); staged.push(mud);
  const w1 = makeVolunteer(g, [st[0] - 0.9, st[1], st[2] + 0.6]), w2 = makeVolunteer(g, [st[0] + 0.5, st[1], st[2] + 0.9], { which: 1 }); w1.rotation.y = 2.6; w2.rotation.y = -2.8; staged.push(w1, w2);
  const rk = [makeRake(w1, [0.42, -0.9, 0.3]), makeRake(w2, [-0.42, -0.9, 0.3])]; rk.forEach((r) => { r.rotation.x = 0.5; });
  void P; return { eye: [m[0] - 3.0, m[1] + 2.2, m[2] + 6.0], at: [m[0] - 0.8, m[1] - 0.1, m[2] + 1.0], fov: 52,
    anim: (k) => { const q = ease(Math.min(1, k / 0.4)); cap.position.set(m[0], m[1] + (1 - q) * 1.4, m[2]); rk.forEach((r, i) => { r.rotation.x = 0.4 + Math.sin(k * 18 + i) * 0.35; }); mud.scale.setScalar(0.2 + k * 0.8); }, done: () => {}, keep: cap }; }
let insetJob = null;
async function jobStep() { step = 'job'; says([PLANS[plan].text]); setActs([]);
  insetJob = stageJob(plan); inset.hidden = false; inset.classList.remove('out'); voice(plan === 'mink' ? 'creak' : 'chink'); waited(3);
  // the round picture is drawn in its own small task between the frames of the stage (drawn inside the stage's frame, it was overwritten)
  const job = insetJob, draw = () => shoot(s.scene, job.eye, job.at, job.fov, 320, 320, insetC); draw(); const live = setInterval(draw, 50);
  await tw(3, (k) => job.anim(k)); job.done(); draw(); clearInterval(live); await wait(0.4); await Promise.all([classDone(inset, 'out'), wait(0.4)]); inset.hidden = true;   // (8 Dec 2026) hidden only once it has faded
  // the people and things of the job go; the cap stays on the Old Pipe, and the mink stays at its new home
  for (const o of staged) if (o !== insetJob.keep) o.removeFromParent(); insetJob = null;
  step = 'ready'; setActs([btn(W.see, 'sun big', () => weeks())]); }

// =====================================================================================================================================================
// Step 2b: the barrier, placed from above
// =====================================================================================================================================================
async function barrierStep() { step = 'barrier'; rangerSays(W.rangerBarrier); says([W.floBarrier]); setActs([]); waited(3); await glide(HIGH, 3); showBars = true; step = 'barrier'; }   // (backlog plan 12.3) the ranger's words stay until the child places the barrier
async function placeBarrier(id) {
  if (!(step === 'barrier' || step === 'moving' || step === 'again')) return; if (bar === id && step === 'barrier') return; const wasStep = step; decide(`barrier:${id}`); rangerSays(''); bar = id; beep(620, 0.08); voice('paddle'); showBars = true;
  step = 'drawing'; const [[x0, z0], [x1, z1]] = BARS[id], fast = wasStep !== 'barrier' ? 0.8 : 1.6; tug.visible = true; bar3.visible = true; waited(fast);
  await tw(fast, (k) => { const e = ease(k), x = x0 + (x1 - x0) * e, z = z0 + (z1 - z0) * e; tug.position.set(x, 0, z); tug.rotation.y = Math.atan2(x1 - x0, z1 - z0); if (k > 0.04) setBarrier([[x0, z0], [x, z]]); });
  setBarrier([[x0, z0], [x1, z1]]); tug.visible = false; voice('rope');
  if (wasStep === 'again') { await wait(0.5); showBars = false; await glide(LOW, 1.5); step = 'ready'; return weeks(); }
  // (plan round 1, item 2) from the barrier view straight to the raking view, in 2 seconds
  await wait(0.6); showBars = false; waited(2); await glideView(RAKE, 2); if (wasStep === 'moving') { step = 'rake'; rakeBand(); return; } rakeStep(); }
async function moveBarrierOpen() { if (step !== 'rake' || pulledCount() > 0 || pulling || !cutDone) return; decide('move the barrier'); step = 'moving'; setActs([]); sel = null; await glideView(HIGH, 1.5); showBars = true; says([W.floBarrier]); }

// =====================================================================================================================================================
// Step 3: dragging the rafts of weed to the heap
// =====================================================================================================================================================
const V1HOME = [-19.2, -0.2, 12.2];
// (plan round 2, item 1) the crew member who pulls stands at the water's edge beside the line of the pull
const V1PULL = [-18.9, gy(-18.9, 15.7), 15.7];
async function rakeStep() { step = 'rake'; heap.visible = true; showHeap(); rakeBand();
  // the volunteer in front wades to the bank beside the heap, to pull the rafts in
  const from = v1.position.clone(); v1.rotation.order = 'YXZ'; v1.rotation.y = Math.atan2(V1PULL[0] - from.x, V1PULL[2] - from.z); voice('paddle');
  tw(1.4, (k) => { v1.position.set(from.x + (V1PULL[0] - from.x) * k, from.y + (V1PULL[1] - from.y) * k + Math.sin(k * 12) * 0.03, from.z + (V1PULL[2] - from.z) * k); }).then(() => { v1.rotation.y = faceRaft(rafts[0]); });
  if (!cutDone) await cutRafts(); }
const faceRaft = (r) => Math.atan2(r.mesh.position.x - v1.position.x, r.mesh.position.z - v1.position.z);
// the cut: the work boat passes along the block of carpet in 1.5 seconds; behind it the rafts part, with gaps of dark water between them
async function cutRafts() { openCells(cutCells); for (const r of rafts) { openCells(r.cells); r.mesh.visible = true; }
  // the boat runs along the block (along A), between the two rows; each raft moves out to its place as the boat passes it
  const s0 = -2 * RAFT_Z, s1 = 2 * RAFT_Z, packed = (r) => { const su = r.su * RAFT_X / (RAFT_X + RAFT_GAP), sa = r.sa * RAFT_Z / (RAFT_Z + RAFT_GAP); return [RAFT_MID[0] + U[0] * su + AX[0] * sa, RAFT_MID[1] + U[1] * su + AX[1] * sa]; };
  for (const r of rafts) { const p = packed(r); r.mesh.position.set(p[0], 0.04, p[1]); r.mesh.scale.set(1.04, 1, 1.03); }
  tug.visible = true; tug.rotation.y = RAFT_TURN; voice('paddle'); waited(1.5);
  await tw(1.5, (k) => { const sa = s0 + (s1 - s0) * k, bx = RAFT_MID[0] + AX[0] * sa, bz = RAFT_MID[1] + AX[1] * sa; tug.position.set(bx, 0, bz); if (Math.random() < 0.12) R.ring(bx - AX[0], bz - AX[1], 0.7);
    for (const r of rafts) { const q = Math.max(0, Math.min(1, (sa - r.sa + 0.6) / 1.2)), e = ease(q), p = packed(r); r.mesh.position.set(p[0] + (r.x - p[0]) * e, 0.04, p[1] + (r.z - p[1]) * e); r.mesh.scale.set(1.04 - 0.04 * e, 1, 1.03 - 0.03 * e); } });
  tug.visible = false; for (const r of rafts) { r.mesh.position.set(r.x, 0.04, r.z); r.mesh.scale.set(1, 1, 1); } cutDone = true; for (const r of rafts) armRaft(r); }
function rakeBand() { const n = pulledCount();
  if (rafts.every((r) => r.done)) { says([]); rangerSays(''); setActs([btn(W.see, 'sun big', () => weeks())]); return; }
  // the loop of the next raft is the one next press, so the two buttons beside the raking are quiet buttons
  says([W.floRake]); const list = []; if (n === 0) list.push(btn(W.moveBarrier, 'quiet', moveBarrierOpen)); if (n >= 3 && !crewOn) { list.push(btn(W.crew, 'quiet', crewFinish)); } setActs(list); }
// (plan round 1, item 2) one press on a raft's loop: the rope goes taut from the hook to the crew member on the bank (0.3 s), the raft slides to the
// bank (1.4 s) leaving a wake of open water and two rings, tips up over the edge with water streaming off it (0.4 s) and lands on the heap; the crew
// member leans back while pulling and stands up after. quick: the crew finishing the rest, a little faster.
// where a raft leaves the water: the water's edge on the way from the block of rafts to the heap
const BANK = (() => { for (let d = 0; d < 20; d += 0.25) { const x = RAFT_MID[0] + U[0] * d, z = RAFT_MID[1] + U[1] * d; if (R.layout.waterAt(x, z) < 0.4) return [x - U[0] * 1.0, z - U[1] * 1.0]; } return [HEAP[0] - U[0] * 2.5, HEAP[2] - U[1] * 2.5]; })();
function ropeTo(r) { const hk = r.mesh.localToWorld(new THREE.Vector3(0, RAFT_T * 0.5 + 0.06, 0)), hand = v1.localToWorld(new THREE.Vector3(0, 1.05, 0.35)), mid = hk.clone().lerp(hand, 0.5);
  const pa = ropeGeo.attributes.position; pa.setXYZ(0, hk.x, hk.y, hk.z); pa.setXYZ(1, mid.x, mid.y - (r.slack || 0), mid.z); pa.setXYZ(2, hand.x, hand.y, hand.z); pa.needsUpdate = true; }
async function pullRaft(r, quick = false) { if (r.done) return; r.done = true; pulling = true; const k = quick ? 0.6 : 1, m = r.mesh, from = m.position.clone(), to = new THREE.Vector3(BANK[0], 0.04, BANK[1]);
  v1.rotation.y = faceRaft(r); r.slack = 0.5; rope3.visible = true; ropeTo(r); voice('rope');
  await tw(0.3 * k, (q) => { r.slack = 0.5 * (1 - q); ropeTo(r); v1.rotation.x = -0.25 * q; });
  R.ring(from.x, from.z, 1.6); voice('glug'); let ringed = false;
  await tw(1.4 * k, (q) => { const e = ease(q); m.position.set(from.x + (to.x - from.x) * e, 0.04 + Math.sin(q * Math.PI * 6) * 0.015, from.z + (to.z - from.z) * e); m.rotation.y = RAFT_TURN + Math.sin(q * Math.PI) * 0.12;
    openCells(cellsNear(m.position.x, m.position.z, RAFT_X / 2 + 0.3, RAFT_Z / 2 + 0.3)); if (q > 0.5 && !ringed) { ringed = true; R.ring(m.position.x, m.position.z, 1.2); }
    v1.rotation.x = -0.25 - Math.sin(q * Math.PI * 4) * 0.04; ropeTo(r); });
  await landRaft(r, k); }
// (engagement plan WD-3) the child's own haul. A press on a raft's loop and a drag towards the bank take the raft along the same way, with the rope taut and a creak at each tenth;
// let go beyond half, it goes on by itself and lands as it always did, with a small burst of drops. Let go sooner, it floats back. A plain click is the crew's pull, as before
function armRaft(r) { if (r.P) r.P.stop(); const m = r.mesh, e = r.el; let a = [0, 0], b = [1, 0], ticks = 0, half = false;
  const free = () => step === 'rake' && !r.done && !pulling && !crewOn && cutDone, set = (k) => { m.position.set(r.x + (BANK[0] - r.x) * k, 0.04, r.z + (BANK[1] - r.z) * k); m.rotation.y = RAFT_TURN + Math.sin(k * Math.PI) * 0.12; };
  const off = () => { hauling = null; r.shake = [0, 0]; rope3.visible = false; v1.rotation.x = 0; };
  r.P = pull({ view: e, sound: false, next: () => !e.hidden && !hauling && e.classList.contains('due'), from: () => a, to: () => b,
    hit: () => { if (!free()) return false; const q = e.getBoundingClientRect(), vr = view.getBoundingClientRect(), t = proj(BANK[0], 0.04 + RAFT_T * 0.5 + 0.06, BANK[1]); a = [q.left + q.width / 2, q.top + q.height / 2]; b = [vr.left + t[0], vr.top + t[1]]; ticks = 0; half = false;
      hauling = r; v1.rotation.y = faceRaft(r); r.slack = 0.5; rope3.visible = true; ropeTo(r); voice('rope'); return true; },
    onHint: (k) => { if (free() && !hauling) set(k); },
    onProgress: (k, { held, shake }) => { set(k); r.shake = shake; r.slack = Math.max(0, 0.5 - k * 4); v1.rotation.x = -0.25 * Math.min(1, k * 4); ropeTo(r); const n = Math.floor(k * 10 + 1e-6); if (n > ticks) { sfx('creak', { gain: 0.7 }); if (n === 1) R.ring(r.x, r.z, 1.6); } ticks = n;
      if (k > 0.05) openCells(cellsNear(m.position.x, m.position.z, RAFT_X / 2 + 0.3, RAFT_Z / 2 + 0.3)); if (k > 0.5 && !half) { half = true; R.ring(m.position.x, m.position.z, 1.2); } if (!held && k === 0) off(); },
    onDone: () => { off(); rope3.visible = true; v1.rotation.x = -0.25; r.done = true; pulling = true; decide(`raft:${r.i}`); rangerSays(''); setActs([]);
      const p = [BANK[0], 0.15, BANK[1]]; bursts.burst('drops', { x: p[0], y: p[1], z: p[2] }, { size: 'm', unit: unitAt(cam, p, canvas) }); sfx('splash', { gain: 0.6 }); landRaft(r, 1).then(() => afterRaft()); } }); }
// over the edge: the raft tips up, water streams off it, and it comes down crosswise on the heap
async function landRaft(r, k) { const m = r.mesh;
  const top = heapTop(), lift = m.position.clone(); voice('plop');
  for (let d = 0; d < 6; d++) setTimeout(() => { const p = m.localToWorld(new THREE.Vector3(-RAFT_X / 2, -0.05, (d % 3 - 1) * 0.7)); dropFrom(p.x, p.y, p.z, 0.02); }, (120 + d * 55) * k / SPEED);
  await tw(0.4 * k, (q) => { const e = ease(q); m.rotation.z = 1.1 * Math.sin(q * Math.PI * 0.5); m.position.set(lift.x + (top[0] - lift.x) * e * 0.5, 0.04 + Math.sin(q * Math.PI * 0.5) * 1.2, lift.z + (top[2] - lift.z) * e * 0.5); ropeTo(r); });
  rope3.visible = false; const mid = m.position.clone(), turn = heapSlabs[Math.min(5, heapN)].rotation.y, r0 = m.rotation.y;
  await tw(0.45 * k, (q) => { const e = ease(q); m.position.set(mid.x + (top[0] - mid.x) * e, mid.y + (top[1] + 0.06 - mid.y) * e + Math.sin(q * Math.PI) * 0.3, mid.z + (top[2] - mid.z) * e); m.rotation.z = 1.1 * (1 - e); m.rotation.y = r0 + (turn - r0) * e; m.scale.set(1 - 0.05 * e, 1, 1 - 0.46 * e); v1.rotation.x = -0.25 * (1 - q); });
  m.visible = false; m.rotation.set(0, RAFT_TURN, 0); m.scale.set(1, 1, 1); heapN++; showHeap(); const sl = heapSlabs[heapN - 1]; voice('leaf'); beep(700 + heapN * 40, 0.08, 'sine', 0.05);
  tw(0.25, (q) => { sl.scale.set(1 + 0.08 * Math.sin(q * Math.PI), 1 - 0.25 * Math.sin(q * Math.PI), 1 + 0.08 * Math.sin(q * Math.PI)); }); dripUntil = performance.now() + 2000 / SPEED;
  setTimeout(() => voice(['frog', 'kingfisher', 'coot', 'plop', 'quack', 'otter'][pulledCount() % 6]), 300 / SPEED);
  if (pulledCount() === 3) fishFlick(r.x, r.z);
  pulling = false; }
function hoverRaft(r) { if (r.el.classList.contains('due') || r.done) return; bobRaft(r); }
function bobRaft(r) { if (r.bobbing) return; r.bobbing = true; tw(0.6, (q) => { r.body.position.y = Math.sin(q * Math.PI * 2) * 0.05 * (1 - q); }).then(() => { r.bobbing = false; r.body.position.y = 0; }); }
function pressRaft(r) { if (step !== 'rake' || r.done || pulling || crewOn || !cutDone) return; if (r.P) r.P.stop(); r.P = null; hauling = null; r.shake = [0, 0]; decide(`raft:${r.i}`); rangerSays(''); setActs([]); beep(420, 0.05);
  pullRaft(r).then(() => afterRaft()); }
const back3 = (t) => { const c = 1.7; return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2); };
function afterRaft() { const n = pulledCount(); if (n === 3 && !crewOn && !crewDone) rangerSays(W.rangerCrew); else if (n !== 3) rangerSays(''); rakeBand(); saveRecord(); }
async function crewFinish() { if (step !== 'rake' || crewOn) return; decide('let the crew finish'); crewOn = true; for (const r of rafts) { if (r.P) r.P.stop(); r.P = null; } rangerSays(''); setActs([]); says([]); sel = null; waited(3);
  // (plan round 1, item 2) the crew pulls the rest in one after another, each the same way as the child's, a little faster; every raft is on the heap first
  for (const r of rafts.filter((x) => !x.done)) await pullRaft(r, true); await wait(0.5); crewOn = false; crewDone = true; rakeBand(); saveRecord(); }
async function fishFlick(x, z) { flick.visible = true; const ry = Math.random() * 6; await tw(0.75, (k) => { flick.position.set(x + Math.sin(ry) * k * 1.2, Math.sin(k * Math.PI) * 1.1 - 0.1, z + Math.cos(ry) * k * 1.2); flick.rotation.set(-Math.cos(k * Math.PI) * 0.9, ry, Math.sin(k * 9) * 0.2); });
  flick.visible = false; R.ring(x + Math.sin(ry) * 1.2, z + Math.cos(ry) * 1.2, 1.2); voice('plop'); }

// =====================================================================================================================================================
// Step 4: three weeks pass. The sign counts the days; the sun and the moon cross the sky seven times
// =====================================================================================================================================================
// (plan round 1, item 3) each week is one slow day (3.2 of its 4 seconds) and one short night (0.8 seconds): sunset, night, dawn, the bright day, sunset.
// The bright day's sun is never stronger than the clear dawn's (and lookOn keeps the glow at 0.35 or less), so that no sky burns out to white.
// (plan round 2, item 2) the bright day: { ...bright, sunPow: 0.75 * dawn.sunPow, glow: 0.6 * (bright.glow ?? 1) }; the factors 0.75 and 0.6 are the plan's
// starting values, and ?sunk= and ?glowk= try the ladder's lower rungs (glow 0.45, then sun 0.6). In a look, `glow` is the glow's colour and its strength
// is `glowK`, so the plan's factor is put on glowK (QUESTIONS.md, point 55)
const SUN_K = +(QS.get('sunk') || 0.75), GLOW_K = +(QS.get('glowk') || 0.6);   // the first values of round 2, given back by repair 3c (see WEEKS_BLOOM above)
// (repairs after the release of 9 Dec 2026, repair 3c) the white was the sun's own disc and the sky round it, just outside the left edge of the wide view,
// so the bright day's sun is turned to 85 degrees left of the view (sunDir [0.61, 0.17, -0.77]), at the same height. The ladder, tried with ?sunrung=N
// (N rungs, 1 to 3): 1, discK 1.0; 2, also sunDir [0.39, 0.17, -0.90] (100 degrees left); 3, also glint 0.8
const SUN_RUNG = Math.max(0, Math.min(3, +(QS.get('sunrung') || 0)));
const DAY_EXTRA = { sunDir: SUN_RUNG >= 2 ? [0.39, 0.17, -0.90] : [0.61, 0.17, -0.77], ...(SUN_RUNG >= 1 ? { discK: 1.0 } : {}), ...(SUN_RUNG >= 3 ? { glint: 0.8 } : {}) };
const DAYLOOKS = (() => { const sun = reserveLook('sunset'), night = reserveLook('night'), dawn = reserveLook('dawn-clear'), bright = reserveLook('dawn-bright'), day = { ...bright, sunPow: SUN_K * dawn.sunPow, glowK: GLOW_K * (bright.glowK ?? 1), ...DAY_EXTRA };
  return [[0, sun], [0.06, night], [0.14, night], [0.2, dawn], [0.35, day], [0.85, day], [1, sun]]; })();
function lookOfPhase(p) { for (let i = 0; i < DAYLOOKS.length - 1; i++) { const [a, la] = DAYLOOKS[i], [b, lb] = DAYLOOKS[i + 1]; if (p >= a && p <= b) return mixLook(la, lb, (p - a) / (b - a || 1)); } return DAYLOOKS[0][1]; }
// (engagement plan WD-5) the weeks' own clock. It runs by itself as before; while the child presses on the picture it runs at double speed, when the button is let go it stops on that day, and
// 3 seconds later it goes on by itself. days.now() is the same time in milliseconds, for the weed, which grows and goes with the days; it runs on after the last day
const days = { t: 0, mode: 'run', now: () => 0 };
function runDays(D, fn) { days.t = 0; days.mode = 'run'; let quiet = 0, last = performance.now(), end = 0; days.now = () => days.t * 1000 + (end ? (performance.now() - end) * SPEED : 0);
  const H = holdOn({ view, sec: 1e6, click: false, sound: false, hit: (e) => { if (e.target.closest && e.target.closest('button, .press-corner')) return false; days.mode = 'fast'; return true; }, onRelease: () => { days.mode = 'stop'; quiet = 0; } });
  return new Promise((done) => { const step_ = () => { const now = performance.now(), dt = Math.max(0, now - last) / 1000 * SPEED; last = now;
    if (days.mode === 'stop') { quiet += dt; if (quiet >= 3) days.mode = 'run'; } else days.t = Math.min(D, days.t + dt * (days.mode === 'fast' ? 2 : 1));
    fn(days.t / D); if (days.t < D) { requestAnimationFrame(step_); return; } end = now; H.stop(); done(); }; requestAnimationFrame(step_); }); }
const clearWater = new THREE.Color(), POOL_SHOW_LILIES = [0, 1, 2];   // the three lilies that open in week 3
async function weeks() { if (!['ready', 'rake'].includes(step) || (step === 'rake' && !rafts.every((r) => r.done))) return; moved('weeks'); const fast = weeksSeen > 0; weeksSeen++;
  // (round 1 repair, 9 Dec 2026) the earlier tries' yellow pictures cannot be opened while the weeks pass, so they are not shown then (yellow is only
  // for what can be pressed); weeksAt goes back to 0 until the weeks really start, so that a second time is timed from its own start
  step = 'weeks'; heldBreath(); inWeeks.on = true; weeksAt = 0; setActs([]); rangerSays(''); sel = null; says(fast ? [W.faster] : []); setTray([], true); proofs.hidden = true; litProof(null);
  // back to the jetty's own view first (the raking view is nearer the bank); (plan round 2, item 2) meanwhile the ranger walks to the end of the jetty
  const glides = s.eye[0] !== EYE[0] || s.eye[1] !== EYE[1] || s.eye[2] !== EYE[2] || s.fov !== FOV;
  await Promise.all([glides ? glideView(LOW, 1.6) : Promise.resolve(), rangerToJettyEnd(1.6)]);
  for (const v of [v1, v2, boat]) v.visible = false; heap.visible = heap.visible && plan === 'weed';
  // (plan round 1, item 3) the first time 12 seconds, three weeks of 4; a repeat 6 seconds, every time in it halved
  const D = fast ? 6 : 12, f = D / 12; waited(D); voice('rise'); weeksLong = D; weeksAt = performance.now();
  const good = plan === 'weed', fired = new Set(), once = (key, fn) => { if (!fired.has(key)) { fired.add(key); fn(); } };
  const pend = [], keep = (p) => { pend.push(p); return p; };   // (8 Dec 2026) every growth and arrival started below is waited for before the result
  const push = 0.06, tanF = Math.tan(FOV * Math.PI / 360);
  await runDays(D, (k) => { const t = k * D / f;   // t: the second of the first-time weeks, 0 to 12
    setDay(Math.min(21, 1 + Math.floor(k * 20.0001)));
    // the camera stays at EYE and AIM and pushes in slowly: the picture grows by 6 per cent over the weeks. (Round 1 repair, 9 Dec 2026: this was done
    // by moving the eye 6 per cent of the way to the aim, which is 1.8 units and made the ranger 5 units away half as large again, r1-g weeks-hold.jpg;
    // the eye now stays where it is and the angle of view narrows)
    s.fov = 2 * Math.atan(tanF / (1 + push * k)) * 180 / Math.PI;
    const L = lookOfPhase(k >= 1 ? 0 : (t / 4) % 1); lookOn(L);
    if (!good) { once('grow', () => keep(WD.setSize(8.74, D * 0.42, days.now))); if (t >= 6) once('grown', () => keep(WD.setSize('grown', D * 0.48, days.now))); return; }
    // week 1: the weed goes, and the scraps drift down to the barrier
    once('clear', () => keep(WD.setSize('none', 3.4 * f, days.now))); driftScraps(Math.min(1, t / 4), D);
    // week 2: the water clears from green-brown to the reserve's clear water; the new patch if the barrier was not below
    const qc = ease(Math.max(0, Math.min(1, (t - 4) / 4))); clearWater.set(L.water[1]); R.water.uniforms.uPoolCol.value.lerp(clearWater, qc);
    if (t >= 4.5 && bar !== 'below') once('patch', () => keep(WD.setSize('patch', 2.5 * f, days.now)));
    // week 3: three lilies open one after another from second 8.5. The animals come after the last day (homecoming, below)
    POOL_SHOW_LILIES.forEach((li, n) => { if (t >= 8.5 + n * 0.5) once(`lily${n}`, () => { const l = lilies[li]; l.visible = true; voice('leaf'); keep(tw(0.5 * f, (q) => l.scale.setScalar(Math.max(0.001, back3(q))))); }); }); });
  await Promise.all(pend); if (good) await homecoming();
  // after Day 21 the picture is held for 3 seconds with nothing over it but the sign of the day; this is the picture of Day 21
  says([]); rangerSays(''); setActs([]); setDay(21); if (good) R.water.uniforms.uPoolCol.value.set(LOOK.water[1]);
  const thumb = day21Shot(); await wait(3); inWeeks.on = false;
  return good ? goodResult(thumb) : wrongResult(thumb); }
// (engagement plan WD-6) the clear pool lies empty for a breath of 1 second. Then the animals come home in a wave over 2.4 seconds, the fish, the kingfisher, the heron and Ripple, each with its
// note, and a large chord at the end. In the game the music of the level begins here, from a little way off, and opens out over 6 seconds
async function homecoming() { const pend = []; R.water.uniforms.uPoolCol.value.set(LOOK.water[1]); await breath({ sec: 1 }); openOut(6); tell('home');
  const fish = () => { R.water.setLife('full'); [[-8, 15], [-3, 20], [-11, 19], [2, 12], [-6, 25]].forEach(([x, z], i) => setTimeout(() => { R.ring(x, z, 1.8); voice('plop'); }, i * 120 / SPEED)); pend.push(fishFlick(-10.5, 17.5)); };
  await wave({ from: [0, 0, 0], sec: 2.4, size: 'l', things: [fish, () => pend.push(flashLands(0.8)), () => pend.push(heronLands(1)), () => pend.push(rippleCross(1.6))].map((on, i) => ({ at: [i, 0, 0], on })) });
  await Promise.all(pend); }
const GREY_AT = (QS.get('grey') || '-11.5,24.5,1.9').split(',').map(Number);   // where the heron comes down: x, z and his size (?grey= is for tuning)
async function heronLands(sec) { const h = A.oldGrey, [x, z, big] = GREY_AT, to = new THREE.Vector3(x, -0.12, z), from = to.clone().add(new THREE.Vector3(9, 5, 5)); h.visible = true; h.scale.setScalar(greyHome.s * big); voice('heron'); h.rotation.y = Math.atan2(to.x - from.x, to.z - from.z); const turnTo = Math.atan2(EYE[0] - to.x, EYE[2] - to.z) + 0.7, r0 = h.rotation.y;
  await tw(sec, (k) => { const e = ease(k); h.position.lerpVectors(from, to, e); h.position.y += Math.sin(k * Math.PI) * 0.5; h.rotation.y = r0 + wrapA(turnTo - r0) * ease(Math.max(0, (k - 0.6) / 0.4)); }); R.ring(to.x, to.z, 1.3); voice('plop'); }
// (plan round 2, item 2) the ranger watches from the end of the jetty: she walks from her home to 0.8 short of the jetty's far end (?rangerback=N moves the
// place 0.6 back towards the bank N times, at most twice, if she covers the kingfisher's post), with the volunteer's small step bob, then turns to look at the
// pool's middle and then 0.5 radians back towards the camera, so that her cheek shows. She stays there through the weeks, the hold and the result
const RANGER_HOME = [-17.6, J.y ?? 0.76, 9.0], RANGER_HOME_TURN = () => Math.atan2(EYE[0] - RANGER_HOME[0], EYE[2] - RANGER_HOME[2]) - 0.25;
const RANGER_END = [J.end[0] - 0.8 - 0.6 * Math.min(2, +(QS.get('rangerback') || 0)), J.y ?? 0.76, J.z], POOL_MID = [-4, 18];
let rangerOut = false;
const wrapA = (a) => Math.atan2(Math.sin(a), Math.cos(a));
// (repairs after the release of 9 Dec 2026, repair 3e) the turn back towards the camera is 1.1 radians, not 0.5, so that she stands side on with her face
// towards the right of the picture; tuning rule ?rangerturn=1.3, then 1.4, and no further. At 1.1 only a sliver of her face showed at the hold
// (pictures/r3-weeks/weeks-hold.jpg); at 1.3 her eye and the front of her face show (pictures/rep-l6-6/weeks-hold-t13.jpg), so 1.3 is kept
const RANGER_TURN = Math.min(1.4, +(QS.get('rangerturn') || 1.3));
function rangerWatchTurn() { const [x, , z] = RANGER_END, a = Math.atan2(POOL_MID[0] - x, POOL_MID[1] - z), e = Math.atan2(EYE[0] - x, EYE[2] - z); return a + RANGER_TURN * Math.sign(wrapA(e - a) || 1); }
async function rangerToJettyEnd(sec) { if (rangerOut) return; rangerOut = true; const from = ranger.position.clone(), to = RANGER_END, walkTurn = Math.atan2(to[0] - from.x, to[2] - from.z), r0 = ranger.rotation.y, r1 = rangerWatchTurn();
  await tw(sec, (k) => { const e = ease(k); ranger.position.set(from.x + (to[0] - from.x) * e, from.y + (to[1] - from.y) * e + Math.abs(Math.sin(k * 12)) * 0.03 * (k < 1 ? 1 : 0), from.z + (to[2] - from.z) * e);
    ranger.rotation.y = k < 0.2 ? r0 + wrapA(walkTurn - r0) * (k / 0.2) : k < 0.75 ? walkTurn : walkTurn + wrapA(r1 - walkTurn) * ease((k - 0.75) / 0.25); });
  ranger.position.set(...to); ranger.rotation.y = r1; }
function rangerHome() { rangerOut = false; ranger.position.set(...RANGER_HOME); ranger.rotation.y = RANGER_HOME_TURN(); }
function driftScraps(k, D) { const stopZ = bar === 'below' ? 36.2 : 46; scraps.forEach((m, i) => { const t0 = 0.1 + (i / scraps.length) * 0.55, q = Math.max(0, Math.min(1, (k - t0) / 0.35)); m.visible = q > 0 && q < 1.01;
  const x = -2 + (i % 4) * 2.2 + Math.sin(i * 3.1) * 0.6, z = Math.min(stopZ - (i % 3) * 0.3, 30 + q * 16); m.position.set(x, 0.03, z); m.rotation.y = i + q * 2; }); void D; }
// (the review's repair) Ripple swims into the near water between the post of the jetty and the grass bank, larger and with her head up, and stays there side on to the child through the hold of Day 21
const RIPPLE_IN = [[-9.6, 18.6], [-13.0, 15.5]], RIPPLE_BIG = 1.75;
async function rippleCross(sec) { const r = A.ripple, [a, b] = RIPPLE_IN; r.visible = true; if (r.swim) r.swim(true); r.scale.setScalar(RIPPLE_BIG); if (r.head) r.head.rotation.x = -0.25; const go = Math.atan2(b[0] - a[0], b[1] - a[1]), rest = Math.atan2(EYE[0] - b[0], EYE[2] - b[1]) + 1.05; r.rotation.y = go; voice('otter');
  await tw(Math.max(1.2, sec), (k) => { const e = ease(k); r.position.set(a[0] + (b[0] - a[0]) * e, 0.12, a[1] + (b[1] - a[1]) * e); r.rotation.y = go + wrapA(rest - go) * ease(Math.max(0, (k - 0.55) / 0.45)); if (Math.random() < 0.08) R.ring(r.position.x, r.position.z, 0.8); }); r.look(EYE[0], EYE[2]); R.ring(b[0], b[1], 1.3); }
const rippleBack = () => { A.ripple.position.copy(rippleHome.p); A.ripple.scale.setScalar(1); if (A.ripple.head) A.ripple.head.rotation.x = 0; };
async function flashLands(sec) { const f = A.flash, to = new THREE.Vector3(PERCH[0], 1.62, PERCH[2]), from = to.clone().add(new THREE.Vector3(5, 2.2, 6)); f.scale.setScalar(flashHome.s * 1.7); f.rotation.y = Math.atan2(EYE[0] - to.x, EYE[2] - to.z) + 0.9; voice('kingfisher');
  await tw(Math.max(0.6, sec), (k) => { const e = ease(k); f.position.lerpVectors(from, to, e); f.position.y += Math.sin(k * Math.PI) * 0.4; }); }

// =====================================================================================================================================================
// Step 5: the result, evidence first and a mark beside each after it
// =====================================================================================================================================================
const MARKS = { g: '✓', f: '–', p: '✕' };
function proofCard(p) { return `<figure class="proof${p.big ? ' big' : ''}" data-k="${p.k}"><div class="ph"><img alt="" src="${p.img}">${p.label || ''}</div><figcaption><span>${esc(p.cap)}</span>${p.extra || ''}<i class="mark ${p.mark}" hidden>${MARKS[p.mark]}</i></figcaption></figure>`; }
// (plan round 1, item 3) the proofs come one at a time, 0.8 seconds apart, as a column down the right-hand edge, so that the pool stays uncovered;
// while the pointer is on a proof, the thing it proves is lit in the picture with a soft white ring (never yellow)
const PROVES = { cam: () => [CAMERAS.C4.x, 0.14, CAMERAS.C4.z, 1.3], tube: () => [SAMPLES.S4.x, 0.14, SAMPLES.S4.z, 1.3], buoy: () => { const b = PIC && PIC.buoyAt; return b ? [b[0], 0.14, b[2], 1.2] : null; },
  net: () => [angler.position.x, angler.position.y + 0.06, angler.position.z, 1.1], patch: () => [2, 0.14, 41, 3.2] };
const litRing = new THREE.Mesh(new THREE.RingGeometry(0.82, 1, 48), new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0, depthWrite: false, toneMapped: false, side: THREE.DoubleSide }));
litRing.rotation.x = -Math.PI / 2; litRing.visible = false; litRing.renderOrder = 5; g.add(litRing); let litOn = null;
function litProof(k) { const at = k && PROVES[k] ? PROVES[k]() : null; litOn = at ? k : null; litRing.visible = !!at; if (at) { litRing.position.set(at[0], at[1], at[2]); litRing.scale.setScalar(at[3]); } }
function wireProof(e) { e.onpointerenter = () => { voice('leaf'); litProof(e.dataset.k); }; e.onpointerleave = () => { if (litOn === e.dataset.k) litProof(null); }; }
// (round 1 repair, 9 Dec 2026) the column must fit above Florence's band: in r1-g result.jpg the fourth card was cut off at the bottom. The words keep
// their size; only the cards' pictures grow smaller, 4 pixels at a time down to 64 wide, until the column fits; if it still does not, it scrolls
function fitProofs() { if (proofs.hidden || proofs.parentElement !== ov) return; const imgs = [...proofs.querySelectorAll('.proof img')]; let w = 108;
  const set = (px) => imgs.forEach((im) => { im.style.width = `${px}px`; }); set(w); proofs.style.overflowY = '';
  while (proofs.scrollHeight > proofs.clientHeight + 1 && w > 64) { w -= 4; set(w); }
  if (proofs.scrollHeight > proofs.clientHeight + 1) proofs.style.overflowY = 'auto'; }
addEventListener('resize', () => fitProofs());
async function showProofs(list, { keep = false } = {}) { proofs.hidden = false; if (!keep) proofs.innerHTML = ''; const els = [];
  for (const p of list) { proofs.insertAdjacentHTML('beforeend', proofCard(p)); const e = proofs.lastElementChild; wireProof(e); els.push(e); fitProofs(); voice('pin'); await wait(0.8); }
  for (const e of els) { const m = e.querySelector('.mark'); if (m) { m.hidden = false; beep(e.querySelector('.mark.g') ? 760 : 420, 0.07, 'sine', 0.05); } await wait(0.18); } }
async function wrongResult(thumb = day21Shot()) { step = 'result';
  const list = [{ k: 'cam', img: UW.dark, cap: W.capDark, mark: 'f' }, { k: 'tube', img: PIC.tubeBad, cap: W.tubeBad, mark: 'f' }, { k: 'net', img: PIC.net, cap: W.capNet, mark: 'f' }];
  current = { plan, barrier: null, clear: false, patch: false, thumb, proofs: list, flo: [W.wrongFlo[plan]] }; tries.push(current); poolState = 'grown';
  await showProofs(list); says([W.wrongFlo[plan], REPORTED && W.stillUnknown]); setTray(triesEls(), true); await wait(0.5); rangerSays(W.rangerWrong); angler.face('thought');
  setActs([btn(W.tryAnother, 'sun', () => { decide('try another plan'); startPlans(); }), btn(W.caseBoard, 'sun', openBoard)]); saveRecord(); requestAnimationFrame(fitProofs); }
async function goodResult(thumb = day21Shot()) { const patch = bar !== 'below'; step = 'spotter';
  // (repairs after the release of 9 Dec 2026, repair 3f) the two volunteers stay out of the picture through the result, as through the weeks; resetPool brings them back
  v1.face('smile');
  const cam4 = { k: 'cam', img: UW.clear, cap: W.capClear, mark: 'g', big: true, label: `<span class="spot" id="spotLabel"><b>Spotter:</b> ${esc(W.spotter)} ${sureHTML(5)}</span>` };
  current = { plan, barrier: bar, clear: true, patch, thumb, proofs: [], flo: [] }; tries.push(current);
  proofs.hidden = false; proofs.innerHTML = proofCard(cam4); wireProof(proofs.lastElementChild); voice('pin'); setTray(triesEls(), true); requestAnimationFrame(fitProofs);
  await wait(0.6); says([W.floSpotter]); setActs([btn(W.agree, 'sun', agree), btn(W.guide, 'sun', openGuide)]); saveRecord(); }
async function agree() { if (step !== 'spotter') return; decide(guideOpened ? 'agree after the guide' : 'agree'); if (guideFirst == null) guideFirst = guideOpened; agreed = true; setActs([]); sheet.hidden = true;
  const lab = $('spotLabel'); if (lab) lab.classList.add('agreed'); chime(); if (current && !current.patch) bright(); step = 'proofs';
  const mk1 = proofs.querySelector('.mark'); if (mk1) mk1.hidden = false;
  const rest = [{ k: 'tube', img: PIC.tubeGood, cap: W.tubeGood, mark: 'g' }, { k: 'buoy', img: buoyShot(), cap: W.capBuoy, mark: 'g', extra: `<em class="reading"><b>Buoy 3:</b> ${esc(W.buoyRead)}</em>` }];
  if (current.patch) rest.push({ k: 'patch', img: patchShot(), cap: W.capPatch, mark: 'f' });
  await showProofs(rest, { keep: true });
  current.proofs = [...proofs.querySelectorAll('figure')].map((f) => f.outerHTML); current.flo = [W.floGood, current.patch ? W.floPatch : W.floCaught];
  says([...current.flo, REPORTED && W.knownNow]); step = 'result'; ranger.face('smile'); ranger.wave();
  setActs([btn(W.again, 'sun', seeAgain), btn(W.keep, 'sun', keepThis)]); saveRecord(); requestAnimationFrame(fitProofs); }
function openGuide() { if (step !== 'spotter') return; if (!guideOpened) decide('open the field guide'); guideOpened = true; voice('leaf');
  sheet.innerHTML = `<div class="page guide"><header><h2>${esc(W.trout)}</h2><button class="btn sun" id="closeSheet">${esc(W.closeGuide)}</button></header><img alt="" src="${UW.clear}"></div>`; sheet.hidden = false;
  $('closeSheet').onclick = () => { sheet.hidden = true; voice('leaf'); }; }
function openBoard() { if (step !== 'result') return; decide('look at the case board'); voice('pin');
  const h = BOARD.heights || {}, max = Math.max(1, ...Object.values(h).map((v) => Math.abs(v || 0)));
  const rows = ['hunter', 'pipe', 'weed'].map((t) => { const v = h[t] || 0, w = Math.round(Math.abs(v) / max * 100); return `<div class="brow${BOARD.pinned === t ? ' pinned' : ''}"><p>${esc(THEORY_TEXT[t])}</p><span class="hbar ${v < 0 ? 'down' : 'up'}"><i style="width:${w}%"></i></span>${BOARD.pinned === t ? '<i class="mypin" aria-label="Your pin"></i>' : ''}</div>`; }).join('');
  const st = Array.isArray(BOARD.stamps) ? BOARD.stamps.map((x) => `<li><b>${esc(W.notTrusted)}:</b> ${esc(x.words || x.slip)}</li>`).join('') : '';
  sheet.innerHTML = `<div class="page board"><header><h2>${esc(W.yourBoard)}</h2><button class="btn sun" id="closeSheet">${esc(W.back)}</button></header>${rows}${st ? `<ul>${st}</ul>` : ''}</div>`; sheet.hidden = false;
  $('closeSheet').onclick = () => { sheet.hidden = true; voice('leaf'); }; }
function showTry(i) { const t = tries[i]; if (!t || ['weeks', 'drawing', 'job'].includes(step)) return; voice('leaf');
  const html = Array.isArray(t.proofs) && typeof t.proofs[0] === 'string' ? t.proofs.join('') : t.proofs.map((p) => proofCard(p)).join('');
  sheet.innerHTML = `<div class="page tryview"><header><h2>${esc(W.tryWas)}: ${esc(PLANS[t.plan].title)}</h2><button class="btn sun" id="closeSheet">${esc(W.back)}</button></header><div class="tryrow"><div class="proofs inline">${html}</div><p class="trysay">${t.flo.map(esc).join(' ')}</p></div></div>`;
  sheet.querySelectorAll('.mark').forEach((m) => { m.hidden = false; }); sheet.hidden = false; $('closeSheet').onclick = () => { sheet.hidden = true; voice('leaf'); }; }
async function seeAgain() { if (step !== 'result' || plan !== 'weed') return; decide('move the barrier and see again'); setActs([]); proofs.hidden = true; sheet.hidden = true; says([W.floBarrier]); rangerSays('');
  // the pool as the raking left it, and the barrier where it was
  await setLookNow(LOOK); setDay(1); WD.setSize(START_WEED); for (const ci of cleared) { WD.cells[ci].show = 0; WD.cells[ci].want = 0; } refreshWeed(); refreshAll = true; R.water.uniforms.uPoolCol.value.set(LOOK.water[2]);
  lilies.forEach((l) => { l.visible = false; l.scale.setScalar(0.001); }); scraps.forEach((m) => { m.visible = false; }); tell('away'); mood(null); heronHome(); A.flash.position.copy(flashHome.p); A.flash.scale.setScalar(flashHome.s); rippleBack(); R.water.setLife('quiet');
  step = 'again'; await glide(HIGH, 1.5); showBars = true; }
async function keepThis() { if (step !== 'result') return; moved('keep'); kept = { plan, barrier: bar }; step = 'end'; setActs([]); proofs.hidden = true; says([]); saveRecord();
  // the angler casts, and his float bobs on the open water
  angler.face('smile'); const arm = angler.arms[1]; await tw(0.5, (k) => { arm.rotation.x = -0.7 - Math.sin(k * Math.PI) * 1.4; }); float.visible = true; fishLine.visible = true; voice('plop'); R.ring(float.position.x, float.position.z, 1.2);
  rangerSays(W.rangerEnd); fam.members.forEach((m) => m.face('smile')); fam.wave();
  const last = FRAMED && NEXT ? NEXT : W.map; setActs([btn(last, 'sun', goMap)]);
  if (!endSent) { endSent = true; tell('end'); setTimeout(jingle, 600); } }
function goMap() { if (step !== 'end') return; moved('map'); mapPressed = true; beep(660, 0.1); saveRecord(); tell('next'); }

// =====================================================================================================================================================
// The pile of evidence in the top right: five small pictures that fill in as levels 1 to 5 are done (not a score, no numbers)
// =====================================================================================================================================================
const evid = document.createElement('div'); evid.className = 'evid'; evid.setAttribute('role', 'img');
{ const pics = ['<rect x="4" y="6" width="22" height="18" rx="3"/><circle cx="15" cy="15" r="5"/>', '<ellipse cx="15" cy="19" rx="6" ry="5"/><circle cx="8" cy="10" r="2.6"/><circle cx="13" cy="7" r="2.6"/><circle cx="18" cy="7" r="2.6"/><circle cx="23" cy="10" r="2.6"/>', '<path d="M11 4h8M12 4v17a3 3 0 0 0 6 0V4"/><path d="M12 14h6"/>', '<path d="M4 8l7-3 8 3 7-3v18l-7 3-8-3-7 3z"/><path d="M11 5v18M19 8v18"/>', '<rect x="4" y="5" width="22" height="20" rx="2"/><path d="M9 11h12M9 16h12M9 21h7"/>'];
  evid.innerHTML = pics.map((d) => `<svg viewBox="0 0 30 30" aria-hidden="true">${d}</svg>`).join(''); const top = document.querySelector('.top'); if (top) top.insertBefore(evid, $('label'));
  const got = [!!REC.cameras, !!REC.ripple, !!REC.water, !!REC.picture, !!REC.board]; evid.querySelectorAll('svg').forEach((e, i) => e.classList.toggle('on', got[i])); evid.setAttribute('aria-label', `Your evidence: ${got.filter(Boolean).length} kinds`); }

// =====================================================================================================================================================
// Aliveness, the frame and the start
// =====================================================================================================================================================
life = alive(s, R); for (const o of [ranger, v1, v2, fam, angler, boat, sign, ...rakes]) life.add(o);
// (repairs after the release of 9 Dec 2026, repair 5, item 6) toys, never buttons: the kingfisher's post wobbles 0.03 radians and back with a chink; each
// open lily dips 0.03 with one ring and a plop (a lily is answered only while it is shown, once it has opened in the weeks)
// (closing the open items, 9 December, item G) each toy counts its starts and its sounds for window.wild.toyState, and a second click while the post
// still wobbles does not start another wobble
const perchCount = { acts: 0, sounds: 0 }, lilyCount = LILY.map(() => ({ acts: 0, sounds: 0 }));
perch.act = () => { if (perch.wobbling) return Promise.resolve(); perch.wobbling = true; perchCount.acts++; perchCount.sounds++; voice('chink'); return tw(0.4, (k) => { perch.rotation.z = Math.sin(k * Math.PI * 3) * 0.03 * (1 - k); }).then(() => { perch.rotation.z = 0; perch.wobbling = false; }); };
life.add(perch);
lilies.forEach((lg, i) => { lg.act = () => { if (lg.dipping) return Promise.resolve(); lg.dipping = true; lilyCount[i].acts++; lilyCount[i].sounds++; voice('plop'); R.ring(lg.position.x, lg.position.z, 0.9);
  return tw(0.4, (k) => { lg.position.y = 0.02 - Math.sin(k * Math.PI) * 0.03; }).then(() => { lg.position.y = 0.02; lg.dipping = false; }); }; life.add(lg); });
let bob = 0;
// (plan round 1, item 2) toys: pointing at a raft that is not the next one makes it bob; pointing at the heap makes a drip fall and shows its name
const hovRay = new THREE.Raycaster(), hovV = new THREE.Vector2(); let lastHeapDrip = 0;
canvas.addEventListener('pointermove', (e) => { const rc2 = canvas.getBoundingClientRect(); hovV.set((e.clientX - rc2.left) / rc2.width * 2 - 1, -((e.clientY - rc2.top) / rc2.height) * 2 + 1); hovRay.setFromCamera(hovV, cam);
  const onHeap = heap.visible && hovRay.intersectObject(heap, true).length > 0; heapHover = onHeap;
  if (onHeap && performance.now() - lastHeapDrip > 500) { lastHeapDrip = performance.now(); const tp = heapTop(); dropFrom(tp[0] + (Math.random() - 0.5) * 1.4, tp[1] - 0.05, tp[2] + 0.6, HEAP[1]); voice('plop'); }
  for (const r of rafts) if (r.mesh.visible && !r.done && !(r.el && r.el.classList.contains('due')) && hovRay.intersectObject(r.mesh, true).length) bobRaft(r); });
canvas.addEventListener('pointerleave', () => { heapHover = false; });
s.tick = (t, dt) => { R.tick(t, dt); bursts.tick(dt); tickUnder(performance.now()); tickDrops(dt);
  if (litOn && (proofs.hidden || !sheet.hidden)) litProof(null); if (litRing.visible) litRing.material.opacity = 0.55 + Math.sin(performance.now() / 260) * 0.2;
  if (performance.now() < dripUntil && Math.random() < dt * 5) { const tp = heapTop(); dropFrom(tp[0] + (Math.random() - 0.5) * 1.6, tp[1] - 0.04, tp[2] + (Math.random() - 0.5) * 1.1, HEAP[1]); }
  if (float.visible) { bob += dt; float.position.y = 0.04 + Math.sin(bob * 3.1) * 0.05 + (Math.sin(bob * 0.7) > 0.95 ? -0.08 : 0); const rod = angler.rod; if (rod) { const tip = rod.localToWorld(new THREE.Vector3(0, 3.35, 0)), pa = lineGeo.attributes.position; pa.setXYZ(0, tip.x, tip.y, tip.z); pa.setXYZ(1, float.position.x, float.position.y + 0.25, float.position.z); pa.needsUpdate = true; } }
  layout(); };
setScene(s); start();
window.wild = { get step() { return step; }, get ready() { return ready; }, get pulling() { return pulling; }, get weeksAt() { return weeksAt; }, get weeksLong() { return weeksLong; },
  heapAt: () => { const vr = view.getBoundingClientRect(), p = heapAt(); return [Math.round(vr.left + p[0]), Math.round(vr.top + p[1] + 30)]; },
  // (plan round 1, item 2) the width of each raft in the picture, from the four corners of its own top face (the world box of a turned raft is wider than the raft)
  raftSizes: () => rafts.map((r) => { r.mesh.updateMatrixWorld(true); const xs = [], ys = []; for (const x of [-RAFT_X / 2, RAFT_X / 2]) for (const z of [-RAFT_Z / 2, RAFT_Z / 2]) { const w = r.mesh.localToWorld(new THREE.Vector3(x, RAFT_T * 0.5, z)), p = proj(w.x, w.y, w.z); xs.push(p[0]); ys.push(p[1]); }
    return { i: r.i, w: Math.round(Math.max(...xs) - Math.min(...xs)), x0: Math.round(Math.min(...xs)), x1: Math.round(Math.max(...xs)), y0: Math.round(Math.min(...ys)), y1: Math.round(Math.max(...ys)), loop: r.at ? r.at.map(Math.round) : null }; }),
  heapBox: () => { const b = new THREE.Box3().setFromObject(heap), xs = [], ys = []; for (const x of [b.min.x, b.max.x]) for (const y of [b.min.y, b.min.y + 1.75]) for (const z of [b.min.z, b.max.z]) { const p = proj(x, y, z); if (p[2] > 1) { xs.push(NaN); } xs.push(p[0]); ys.push(p[1]); } return [Math.round(Math.min(...xs)), Math.round(Math.min(...ys)), Math.round(Math.max(...xs)), Math.round(Math.max(...ys))]; },
  // for the proof script: where a raft leaves the water, and the time in the three weeks, as a day with its part
  bank: () => { const vr = view.getBoundingClientRect(), p = proj(BANK[0], 0.16, BANK[1]); return [Math.round(vr.left + p[0]), Math.round(vr.top + p[1])]; }, day: () => 1 + days.t / (weeksLong || 12) * 20,
  view: () => [view.clientWidth, view.clientHeight], record: () => { try { return localStorage.getItem(KEY) || ''; } catch (e) { return ''; } }, counts, decisions: decisionLog,
  florence: () => $('say').innerText, ranger: () => (rsay.hidden ? '' : rsay.innerText), plan: () => plan, barrier: () => bar, tries: () => tries.map((t) => ({ plan: t.plan, barrier: t.barrier, clear: t.clear, patch: t.patch })),
  // where things are on the page, for the scripts that play the level with a real mouse
  targets: () => { const vr = view.getBoundingClientRect(), at = (e) => { if (!e || e.hidden) return null; const r = e.getBoundingClientRect(); return [Math.round(r.left + r.width / 2), Math.round(r.top + r.height / 2), Math.round(r.width), Math.round(r.height)]; };
    return { rafts: rafts.map((r) => ({ i: r.i, done: r.done, at: at(r.el), due: r.el.classList.contains('due') })), heap: null,
      bars: Object.fromEntries(Object.entries(barEls).map(([id, e]) => { if (e.l.style.display === 'none') return [id, null]; const x1 = +e.l.getAttribute('x1'), y1 = +e.l.getAttribute('y1'), x2 = +e.l.getAttribute('x2'), y2 = +e.l.getAttribute('y2'); return [id, { mid: [Math.round(vr.left + (x1 + x2) / 2), Math.round(vr.top + (y1 + y2) / 2)], label: at(e.lab) }]; })),
      plans: [...document.querySelectorAll('.plancard')].map((b) => ({ plan: b.dataset.plan, at: at(b) })), buttons: [...acts.querySelectorAll('button')].map((b) => ({ text: b.textContent, at: at(b) })),
      tries: [...document.querySelectorAll('.trythumb')].map((b) => at(b)), close: at($('closeSheet')) }; },
  debug: () => ({ rafts: rafts.map((r) => ({ x: +r.x.toFixed(2), z: +r.z.toFixed(2), n: r.cells.length, shown: raftShown(r).length, p: proj(r.x, 0.1, r.z).map(Math.round), hidden: r.el.hidden, style: r.el.style.cssText })) }),
  // (plan round 1) facts about the place for the building scripts: the heap, the jetty, the carpet in the pool, and the ground and water along lines
  dev: () => { const pool = WD.cells.filter((c) => c.inPool && c.show > 0.5), xs = pool.map((c) => c.x), zs = pool.map((c) => c.z);
    const line = [], wat = (x, z) => { try { return R.layout && R.layout.waterAt ? +R.layout.waterAt(x, z).toFixed(2) : null; } catch (e) { return null; } };
    for (let x = -26; x <= 4; x += 2) line.push([x, +gy(x, 12.4).toFixed(2), wat(x, 12.4)]);
    return { heap: HEAP, jetty: { y: J.y, end: J.end, z: J.z, keys: Object.keys(J) }, eye: EYE, aim: AIM, v1: V1PULL, trees: (() => { try { const T0 = R.trees, list = Array.isArray(T0) ? T0 : T0 && T0.isObject3D ? T0.children : Object.values(T0 || {}); return list.filter((t) => t && (t.position || Number.isFinite(t.x))).map((t) => { const p = t.position || t; return [+(+p.x).toFixed(2), +(+p.z).toFixed(2)]; }).filter(([x, z]) => FAM_POS.some(([fx, fz]) => Math.hypot(x - fx, z - fz) < 4)); } catch (e) { return String(e); } })(), pool: { n: pool.length, x: [Math.min(...xs), Math.max(...xs)], z: [Math.min(...zs), Math.max(...zs)] },
      cells: pool.map((c) => [c.x, c.z]), groundZ12: line, cam: [cam.position.x, cam.position.y, cam.position.z].map((v) => +v.toFixed(2)) }; },
  // (plan round 2) measures for the conditions of items 1 and 2: the kingfisher's post, the sign of the day and the boxes of things in the picture, in pixels
  // of the view; the nearest two rope loops, centre to centre
  measure: () => { const box = (o) => { if (!o.visible) return null; o.updateMatrixWorld(true); const b = new THREE.Box3().setFromObject(o); const xs = [], ys = []; for (const x of [b.min.x, b.max.x]) for (const y of [b.min.y, b.max.y]) for (const z of [b.min.z, b.max.z]) { const p = proj(x, y, z); xs.push(p[0]); ys.push(p[1]); } return [Math.round(Math.min(...xs)), Math.round(Math.min(...ys)), Math.round(Math.max(...xs)), Math.round(Math.max(...ys))]; };
    const loops = rafts.filter((r) => !r.el.hidden && r.at).map((r) => r.at); let minLoop = null; for (let i = 0; i < loops.length; i++) for (let j = i + 1; j < loops.length; j++) { const d = Math.hypot(loops[i][0] - loops[j][0], loops[i][1] - loops[j][1]); if (minLoop == null || d < minLoop) minLoop = Math.round(d); }
    return { view: [view.clientWidth, view.clientHeight], heap: box(heap), puller: box(v1), ranger: box(ranger), angler: box(angler), v2: box(v2), boat: box(boat), sign: box(sign), perch: box(perch), kingfisher: box(A.flash),
      family: fam.members.map((m) => { const w = new THREE.Vector3(); m.getWorldPosition(w); return { box: box(m), at: [+w.x.toFixed(2), +w.z.toFixed(2)] }; }), rafts: rafts.filter((r) => r.mesh.visible).map((r) => box(r.mesh)), minLoop, heads: Object.fromEntries(Object.entries({ ranger, puller: v1, v2, angler, kid: fam.members[0], mum: fam.members[1], dad: fam.members[2] }).map(([k, p]) => { if (!p.visible || !p.head) return [k, null]; const w = new THREE.Vector3(); p.head.getWorldPosition(w); return [k, proj(w.x, w.y, w.z).slice(0, 2).map(Math.round)]; })), rangerOut, rangerAt: ranger.position.toArray().map((v) => +v.toFixed(2)) }; },
  // the height of each person in the picture, in pixels
  people: () => Object.fromEntries(Object.entries({ ranger, v1, v2, kid: fam.members[0], mum: fam.members[1], dad: fam.members[2], angler }).map(([k, p]) => { if (!p.visible) return [k, null]; p.updateMatrixWorld(true); const bb = new THREE.Box3().setFromObject(p), a = proj((bb.min.x + bb.max.x) / 2, bb.min.y, (bb.min.z + bb.max.z) / 2), b2 = proj((bb.min.x + bb.max.x) / 2, bb.max.y, (bb.min.z + bb.max.z) / 2);
    const xs = [], cs = [[bb.min.x, bb.min.z], [bb.max.x, bb.max.z], [bb.min.x, bb.max.z], [bb.max.x, bb.min.z]].map(([x, z]) => proj(x, (bb.min.y + bb.max.y) / 2, z)[0]); xs.push(...cs);
    return [k, { tall: Math.round(a[1] - b2[1]), top: Math.round(b2[1]), left: Math.round(Math.min(...xs)), right: Math.round(Math.max(...xs)) }]; })) };

// (closing the open items, 9 December, item G) the proof of the toys. window.wild.toys() lists each toy on show now with a point on it in pixels of the
// page that a real click reaches: the toy is the first thing the pointer's ray meets there, nearer than the water, and nothing on the page lies over the
// picture there. window.wild.toyState(name) gives how many times its act() has started, how many sounds that act() has called, and its moving value.
// "lily-0" is the first lily of the list that is open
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
const openLily = () => lilies.findIndex((lg) => toyShown(lg) && lg.scale.x > 0.5);
const TOYS = {
  post: { c: () => perchCount, obj: () => perch, on: () => toyShown(perch), value: () => perch.rotation.z, rest: () => 0, amp: 0.03, sec: 0.4 },
  'lily-0': { c: () => lilyCount[Math.max(0, openLily())], obj: () => lilies[openLily()], on: () => openLily() >= 0, value: () => lilies[Math.max(0, openLily())].position.y, rest: () => 0.02, amp: 0.03, sec: 0.4 } };
window.wild.toys = () => Object.entries(TOYS).filter(([, t]) => t.on()).map(([name, t]) => { const p = toyPoint(t.obj(), s.scene); return { name, x: p ? p.x : null, y: p ? p.y : null }; });
window.wild.toyState = (name) => { const t = TOYS[name]; if (!t) return null; const c = t.c(); return { acts: c.acts, sounds: c.sounds, value: +(+t.value()).toFixed(5), rest: +(+t.rest()).toFixed(5), amp: t.amp, sec: t.sec }; };

requestAnimationFrame(() => requestAnimationFrame(async () => {
  PIC = await takePictures(); UW = underwater(); lookOn(LOOK);
  ambience('sunset', 'kingfisherPool', { weed: true });
  await startPlans(true); ready = true; counts.firstAction = Math.round(performance.now() / 100) / 10; ranger.wave && ranger.wave();
  if (!AT || AT === 'plans') return;
  if (AT === 'pictures') { const all = { ...Object.fromEntries(Object.entries(PIC).filter(([, v]) => typeof v === 'string')), dark: UW.dark, clear: UW.clear, buoy: buoyShot(), patch: patchShot(), day21: day21Shot() };
    sheet.innerHTML = `<div class="picsheet">${Object.entries(all).map(([k, u]) => `<figure><img src="${u}"><figcaption>${k}</figcaption></figure>`).join('')}</div>`; sheet.hidden = false; return; }
  // the addresses for checking: each plays the level quickly to one step
  const want = QS.get('plan') || (['job', 'weeks', 'wrong'].includes(AT) ? 'pipe' : 'weed'), wantBar = QS.get('bar') || 'below';
  choosePlan(want); if (AT === 'job') return;
  if (want !== 'weed') { while (step !== 'ready') await wait(0.1); if (AT === 'weeks') { weeks(); return; } await weeks(); return; }
  while (step !== 'barrier' || !showBars) await wait(0.1); if (AT === 'barrier') return;
  placeBarrier(wantBar); while (step !== 'rake') await wait(0.1); if (AT === 'rake') return;
  while (!cutDone) await wait(0.1);
  if (AT === 'rake3') { for (const r of rafts.slice(0, 3)) await pullRaft(r, true); afterRaft(); return; }
  for (const r of rafts) await pullRaft(r, true); afterRaft(); if (AT === 'test') return;
  await weeks(); if (AT === 'spotter') return; await agree(); if (AT === 'result') return; await keepThis();
}));
