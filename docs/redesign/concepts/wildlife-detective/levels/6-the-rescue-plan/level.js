// Step 6 of Wildlife Detective: The Rescue Plan, the final challenge. Built from BRIEF.md in this folder, on the shared reserve (../../reserve/) and
// the level kit. At sunset on the angler's jetty the child chooses the one job the crew will do tomorrow. Moving the mink or blocking the Old Pipe
// is done in a moment and then three weeks pass with the carpet still growing. Clearing the weed means placing the one floating barrier from
// above, dragging rafts of weed to the heap on the bank, and watching three weeks pass while the pool comes back to life. Florence is never wrong;
// the only machine answer here is Spotter's, and the child decides whether to agree with it.
// Every word on the screen is a placeholder from the brief; the few the brief did not give are marked * and listed in QUESTIONS.md.
import { $, btn, says, setTray, setPlace, esc } from '../../../level-kit/shell.js';
import { THREE, newScene, setScene, start, QS, SPEED, cam, view, tw, wait, ease, glide } from '../../../level-kit/stage.js';
import { beep, chime, jingle } from '../../../level-kit/sound.js';
import { buildReserve, reserveLook, applyLook } from '../../reserve/reserve.js';
import { mixLook } from '../../reserve/looks.js';
import { alive } from '../../reserve/alive.js';
import { ambience, voice } from '../../reserve/reserve-sound.js';
import { MINE, GUESS, sureHTML, barrier as makeBarrier, rake as makeRake, boat as makeBoat } from '../../reserve/machines.js';
import { ranger as makeRanger, angler as makeAngler, volunteer as makeVolunteer, family as makeFamily } from '../../reserve/people.js';
import { plant } from '../../reserve/flora.js';
import { mink as makeMink } from '../../reserve/animals.js';
import { shoot, photo, underwater, tube, emptyNet, PW, PH } from './pics.js';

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
  board: { pinned: 'weed', heights: { hunter: -2, pipe: -1, weed: 5 }, stamps: [{ slip: 'pike', reason: 3, words: 'Spotter: Pike.' }], presented: true }, ...r })); } catch (e) { /* none */ } }
const REC = readRecord();
const COLOUR = MINE[REC.colour] ? REC.colour : 'turquoise', COL = MINE[COLOUR];
document.documentElement.style.setProperty('--mine', COL); document.documentElement.style.setProperty('--guess', GUESS);
const BOARD = REC.board || {}, PINNED = ['hunter', 'pipe', 'weed'].includes(BOARD.pinned) ? BOARD.pinned : null;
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
  floRake: 'Now pull the weed to the bank. Drag a raft of weed to the heap.',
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
applyLook(s, LOOK, { centre: [-6, 18], half: 60 });
const g = R.group, WD = R.weed, J = R.buildings.jetty, A = R.animals;
R.clearFlora(3, 18, 26, ['lily']);                         // the pool's own lilies come back only when the pool is clear (they grow on Day 11)
// seen this low, the carpet's own leaves read like lily pads: a mat of dark green under each of its cells, and a little of its own glow, make it a carpet
WD.mesh.material.emissive = new THREE.Color('#243f08');
const underGeo = new THREE.BoxGeometry(1.62, 0.02, 1.62), underMat = new THREE.MeshLambertMaterial({ color: '#5f8f22' });
const under = new THREE.InstancedMesh(underGeo, underMat, WD.cells.length); under.receiveShadow = true; g.add(under);
const uShow = new Float32Array(WD.cells.length), fading = new Map();   // cell index -> the time its raft was pulled (its mat then fades over 1 second)
const o3 = new THREE.Object3D();
function tickUnder(now) { WD.cells.forEach((c, i) => { let k = c.show; const f = fading.get(i); if (f != null) { const q = Math.min(1, (now - f) / (1000 / SPEED)); k = Math.max(k, 1 - q); if (q >= 1) fading.delete(i); }
    if (Math.abs(k - uShow[i]) < 0.001 && !refreshAll) return; uShow[i] = k; o3.position.set(c.x, 0.004, c.z); o3.rotation.set(0, 0, 0); o3.scale.set(k, 1, k); o3.updateMatrix(); under.setMatrixAt(i, o3.matrix); });
  under.instanceMatrix.needsUpdate = true; refreshAll = false; }
let refreshAll = true;
const refreshWeed = () => WD.pull({ cells: [], x: 0, z: 0, out: 0 }, 0.0001);     // draws the carpet again after cells were hidden or shown by hand
const gy = (x, z) => R.groundAt(x, z);

// ---- the people: the ranger on the jetty at the left, two volunteers in the shallows, the family and the angler on the bank at the right ------
const faceEye = (o, wx = o.position.x, wz = o.position.z) => Math.atan2(EYE[0] - wx, EYE[2] - wz);
const ranger = makeRanger(g, [-17.6, J.y ?? 0.76, 9.0]); ranger.rotation.y = faceEye(ranger) - 0.25;
const v1 = makeVolunteer(g, [-19.2, -0.2, 12.2]), v2 = makeVolunteer(g, [-15.0, -0.3, 7.0], { which: 1 }); v1.rotation.y = faceEye(v1) + 0.5; v2.rotation.y = faceEye(v2) - 0.6;
const fam = makeFamily(g, [-19.0, 0.6, 16.0], { turn: 0 }); fam.rotation.y = 0;
{ const pos = [null, [-19.8, 17.0], [-18.6, 17.6]]; fam.members.forEach((m, i) => { if (pos[i]) m.position.set(pos[i][0] - fam.position.x, 0, pos[i][1] - fam.position.z); const wx = fam.position.x + m.position.x, wz = fam.position.z + m.position.z; m.rotation.y = Math.atan2(EYE[0] - wx, EYE[2] - wz) + 0.5; }); }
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
const HEAP = [-20.6, gy(-20.6, 12.4), 12.4];
const heap = new THREE.Group(); heap.position.set(...HEAP); g.add(heap);
{ const cols = ['#2c4a1c', '#24401a', '#335524', '#1f3816']; /* wet, dark pulled weed, so that the heap never reads as yellow */ for (let i = 0; i < 16; i++) { const a = i * 2.4, r = (i % 5) * 0.14, m = new THREE.Mesh(new THREE.BoxGeometry(0.5 - r * 0.4, 0.22, 0.42 - r * 0.3), new THREE.MeshLambertMaterial({ color: cols[i % 4] }));
  m.position.set(Math.cos(a) * r, 0.1 + Math.floor(i / 5) * 0.16, Math.sin(a) * r); m.rotation.y = a; m.castShadow = true; heap.add(m); } }
let heapN = 0; const heapScale = () => 0.25 + heapN * 0.22; heap.scale.setScalar(heapScale()); heap.visible = false;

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
// where each raft sits, as pixels of the picture at 1280 by 530 (the window at 1280 by 720), turned into points on the water once
// (while the crew rakes, the volunteer in front of the bank wades over to the heap, so that the water between the ranger and the bank is open)
const RAFT_PX = [[598, 339], [704, 337], [809, 335], [651, 281], [757, 279], [862, 277]];
// (the camera of the first sketches, on which these pixels were chosen)
const rafts = (() => { const c = new THREE.PerspectiveCamera(56, 1280 / 530, 0.05, 700); c.position.set(...EYE); c.lookAt(...AIM); c.updateMatrixWorld(); c.updateProjectionMatrix();
  const E = new THREE.Vector3(...EYE);
  const centres = RAFT_PX.map(([px, py]) => { const d = new THREE.Vector3(px / 1280 * 2 - 1, -(py / 530 * 2 - 1), 0.5).unproject(c).sub(E).normalize(), t = -E.y / d.y; return [E.x + d.x * t, E.z + d.z * t]; });
  const list = centres.map(([x, z], i) => ({ i, x, z, cells: [], done: false, held: false }));
  WD.cells.forEach((cell, ci) => { if (!cell.inPool) return; let best = -1, bd = 2.2; centres.forEach(([x, z], k) => { const d = Math.hypot(cell.x - x, cell.z - z); if (d < bd) { bd = d; best = k; } }); if (best >= 0) list[best].cells.push(ci); });
  return list; })();
const raftShown = (r) => r.cells.filter((i) => WD.cells[i].show > 0.5);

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
function rangerSays(text) { if (!text) { rsay.hidden = true; return; } rsay.innerHTML = `<b>The ranger</b><p>${esc(text)}</p>`; rsay.hidden = false; placeSpeech(); ranger.face('smile'); }
function placeSpeech() { if (rsay.hidden) return; ranger.head.getWorldPosition(v3); const [hx, hy] = proj(v3.x, v3.y + 0.3, v3.z), W2 = view.clientWidth;
  const w = rsay.offsetWidth, h = rsay.offsetHeight; let x = hx + 46, y = Math.max(74, hy - h - 6); if (x + w > W2 - 12) x = W2 - 12 - w; rsay.style.left = `${Math.round(x)}px`; rsay.style.top = `${Math.round(y)}px`;
  rsay.style.setProperty('--tail', `${Math.max(14, Math.min(w - 30, hx - x))}px`); }

// ---- the rope loops and the heap plate -------------------------------------------------------------------------------------------------------
const LOOP = '<svg viewBox="0 0 40 40" aria-hidden="true"><ellipse cx="20" cy="17" rx="11" ry="9"/><path d="M20 26v10"/></svg>';
for (const r of rafts) { const e = mk('loop', targets, 'button'); e.setAttribute('aria-label', 'A raft of weed'); e.innerHTML = LOOP; e.hidden = true; r.el = e;
  e.onpointerdown = (ev) => pressRaft(ev, r); e.onpointerenter = () => { if (!drag) voice('rope'); }; }
// the plate sits just below the heap on the bank, so that the heap itself stays in sight as it grows
// (when the band is tall and there is no room below the heap, the plate sits to the left of the heap instead)
const heapAt = () => { const p = proj(HEAP[0], HEAP[1], HEAP[2]), H2 = view.clientHeight; return p[1] + 58 + 40 <= H2 ? [p[0], p[1] + 58] : [p[0] - 150, Math.min(p[1] + 10, H2 - 44)]; };
const heapEl = mk('heapplate', targets, 'button'); heapEl.hidden = true; heapEl.innerHTML = `<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M6 32c4-10 10-14 14-14s10 4 14 14z"/><path d="M14 22l-3-6M22 18l1-7M28 23l4-5"/></svg><span>${esc(W.heap)}</span>`;
heapEl.onclick = () => { if (sel && !drag) { dropOnHeap(sel); return; } voice('leaf'); try { heapEl.animate([{ marginLeft: '0px' }, { marginLeft: '-6px' }, { marginLeft: '6px' }, { marginLeft: '0px' }], { duration: 280 }); } catch (e) { /* no movement */ } };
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
  // the loops sit on their rafts; where two would touch (on a narrower window), they are pushed apart and a rope runs from the loop to its raft
  const vis = rafts.filter((r) => step === 'rake' && !r.done && !crewOn);
  for (const r of rafts) { r.el.hidden = !vis.includes(r); r.at = proj(r.x, 0.1, r.z); r.lp = r.held ? [...r.pos] : [r.at[0], r.at[1]]; }
  for (let it = 0; it < 12; it++) for (let a = 0; a < vis.length; a++) for (let b = a + 1; b < vis.length; b++) { const A2 = vis[a], B2 = vis[b]; if (A2.held || B2.held) continue; const dx = B2.lp[0] - A2.lp[0], dy = B2.lp[1] - A2.lp[1], d = Math.hypot(dx, dy) || 1, need = 78;
    if (d < need) { const push = (need - d) / 2, ux = dx / d, uy = dy / d; A2.lp[0] -= ux * push; A2.lp[1] -= uy * push * 1.4; B2.lp[0] += ux * push; B2.lp[1] += uy * push * 1.4; } }
  const ropes = vis.map((r) => (Math.hypot(r.lp[0] - r.at[0], r.lp[1] - r.at[1]) > 6 && !r.held ? `M${r.at[0]} ${r.at[1]}L${r.lp[0]} ${r.lp[1]}` : '')).join(''); ropeEl.setAttribute('d', ropes);
  for (const r of vis) { r.el.style.left = `${r.lp[0]}px`; r.el.style.top = `${r.lp[1]}px`; r.el.classList.toggle('chosen', sel === r); }
  const hp = heapAt(); heapEl.hidden = !(step === 'rake' && rafts.some((r) => !r.done) && !crewOn); heapEl.style.left = `${hp[0]}px`; heapEl.style.top = `${hp[1]}px`; heapEl.classList.toggle('target', !!(sel || drag));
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
const buoyShot = () => { const c = PIC.buoyAt || [8.4, 0.5, 18.6]; return photo(s.scene, [c[0] - 2.6, c[1] + 1.2, c[2] - 2.0], c, 32, PW, PH, 9); };
const patchShot = () => photo(s.scene, [-6, 4.2, 30], [2, 0, 41], 42, PW, PH, 11);
const day21Shot = () => photo(s.scene, EYE, AIM, FOV, 300, 124, 13);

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
  trayNow(ORDER.map(planCard)); }
async function choosePlan(id) { if (step !== 'plans') return; decide(`plan:${id}`); plan = id; beep(560, 0.08); rangerSays(''); setTray(triesEls(), true);
  if (id === 'weed') return barrierStep(); return jobStep(); }

// ---- a reset to the evening before a job: the carpet as the last three weeks left it, the crew back in the water ---------------------------------
async function resetPool() { await setLookNow(LOOK); setDay(1);
  for (const r of rafts) { r.done = false; r.held = false; if (r.copy) { r.copy.removeFromParent(); r.copy = null; } }
  WD.setSize(poolState); fading.clear(); refreshAll = true; heapN = 0; heap.scale.setScalar(heapScale()); heap.visible = false; crewOn = false; crewDone = false; sel = null; drag = null;
  bar = null; bar3.visible = false; tug.visible = false; lilies.forEach((l) => { l.visible = false; l.scale.setScalar(0.001); }); scraps.forEach((m) => { m.visible = false; });
  A.flash.position.copy(flashHome.p); A.flash.rotation.y = flashHome.r; A.flash.scale.setScalar(flashHome.s); A.ripple.position.copy(rippleHome.p); A.ripple.rotation.y = rippleHome.r;
  for (const v of [v1, v2, boat]) v.visible = true; v1.position.set(...V1HOME); v1.rotation.y = faceEye(v1) + 0.5; R.water.setLife('quiet'); }
async function setLookNow(L) { applyLook(s, L, { centre: [-6, 18], half: 60 }); }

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
  await tw(3, (k) => job.anim(k)); job.done(); draw(); clearInterval(live); await wait(0.4); inset.classList.add('out'); await wait(0.4); inset.hidden = true;
  // the people and things of the job go; the cap stays on the Old Pipe, and the mink stays at its new home
  for (const o of staged) if (o !== insetJob.keep) o.removeFromParent(); insetJob = null;
  step = 'ready'; setActs([btn(W.see, 'sun big', () => weeks())]); }

// =====================================================================================================================================================
// Step 2b: the barrier, placed from above
// =====================================================================================================================================================
async function barrierStep() { step = 'barrier'; rangerSays(W.rangerBarrier); says([W.floBarrier]); setActs([]); waited(3); await glide(HIGH, 3); rangerSays(''); showBars = true; step = 'barrier'; }
async function placeBarrier(id) {
  if (!(step === 'barrier' || step === 'moving' || step === 'again')) return; if (bar === id && step === 'barrier') return; const wasStep = step; decide(`barrier:${id}`); bar = id; beep(620, 0.08); voice('paddle'); showBars = true;
  step = 'drawing'; const [[x0, z0], [x1, z1]] = BARS[id], fast = wasStep !== 'barrier' ? 0.8 : 1.6; tug.visible = true; bar3.visible = true; waited(fast);
  await tw(fast, (k) => { const e = ease(k), x = x0 + (x1 - x0) * e, z = z0 + (z1 - z0) * e; tug.position.set(x, 0, z); tug.rotation.y = Math.atan2(x1 - x0, z1 - z0); if (k > 0.04) setBarrier([[x0, z0], [x, z]]); });
  setBarrier([[x0, z0], [x1, z1]]); tug.visible = false; voice('rope');
  if (wasStep === 'again') { await wait(0.5); showBars = false; await glide(LOW, 1.5); step = 'ready'; return weeks(); }
  await wait(0.6); showBars = false; waited(2); await glide(LOW, 2); if (wasStep === 'moving') { step = 'rake'; rakeBand(); return; } rakeStep(); }
async function moveBarrierOpen() { if (step !== 'rake' || pulledCount() > 0 || drag) return; decide('move the barrier'); step = 'moving'; setActs([]); sel = null; await glide(HIGH, 1.5); showBars = true; says([W.floBarrier]); }

// =====================================================================================================================================================
// Step 3: dragging the rafts of weed to the heap
// =====================================================================================================================================================
const V1HOME = [-19.2, -0.2, 12.2], V1HEAP = [-19.4, -0.15, 14.2];
function rakeStep() { step = 'rake'; heap.visible = true; rakeBand();
  // the volunteer in front wades to the heap, to fork the weed onto it
  const from = v1.position.clone(); v1.rotation.y = Math.atan2(V1HEAP[0] - from.x, V1HEAP[2] - from.z); voice('paddle');
  tw(1.4, (k) => { v1.position.set(from.x + (V1HEAP[0] - from.x) * k, V1HEAP[1] + Math.sin(k * 12) * 0.03, from.z + (V1HEAP[2] - from.z) * k); }).then(() => { v1.rotation.y = faceEye(v1) - 0.4; }); }
function rakeBand() { const n = pulledCount();
  if (rafts.every((r) => r.done)) { says([]); rangerSays(''); setActs([btn(W.see, 'sun big', () => weeks())]); return; }
  says([W.floRake]); const list = []; if (n === 0) list.push(btn(W.moveBarrier, 'sun', moveBarrierOpen)); if (n >= 3 && !crewOn) { list.push(btn(W.crew, 'sun', crewFinish)); } setActs(list); }
const plane = new THREE.Plane(new THREE.Vector3(0, -1, 0), 0.05), rc = new THREE.Raycaster(), hitP = new THREE.Vector3();
function waterUnder(px, py) { const W2 = view.clientWidth, H2 = view.clientHeight, E = cam.position, d = new THREE.Vector3(px / W2 * 2 - 1, -(py / H2 * 2 - 1), 0.5).unproject(cam).sub(E).normalize();
  if (d.y > -0.01) return null; const t = (0.05 - E.y) / d.y; return hitP.set(E.x + d.x * t, 0.05, E.z + d.z * t).clone(); }
void plane; void rc;
function makeCopy(r) { const cells = raftShown(r), n = cells.length || 1, grp = new THREE.Group(); grp.position.set(r.x, 0, r.z); g.add(grp);
  const wm = new THREE.InstancedMesh(WD.mesh.geometry, WD.mesh.material, n), um = new THREE.InstancedMesh(underGeo, underMat, n); const o = new THREE.Object3D();
  cells.forEach((ci, k) => { const c = WD.cells[ci]; o.position.set(c.x - r.x, 0.03, c.z - r.z); o.rotation.set(0, c.ry || 0, 0); o.scale.set(1, 1, 1); o.updateMatrix(); wm.setMatrixAt(k, o.matrix); o.position.y = 0.012; o.rotation.set(0, 0, 0); o.updateMatrix(); um.setMatrixAt(k, o.matrix); });
  wm.instanceMatrix.needsUpdate = true; um.instanceMatrix.needsUpdate = true; grp.add(um, wm); r.copy = grp; r.copyCells = cells;
  for (const ci of cells) { WD.cells[ci].show = 0; WD.cells[ci].want = 0; uShow[ci] = 1; } refreshWeed(); refreshAll = true; return grp; }
function unCopy(r) { for (const ci of r.copyCells || []) { WD.cells[ci].show = 1; WD.cells[ci].want = 1; } refreshWeed(); refreshAll = true; if (r.copy) r.copy.removeFromParent(); r.copy = null; r.held = false; }
function pressRaft(ev, r) { if (step !== 'rake' || r.done || drag || crewOn) return; ev.preventDefault();
  const vr = view.getBoundingClientRect(), px = ev.clientX - vr.left, py = ev.clientY - vr.top;
  if (sel && sel !== r) { sel = null; }
  const startW = waterUnder(px, py) || new THREE.Vector3(r.x, 0, r.z);
  drag = { r, x0: px, y0: py, moved: 0, off: [r.x - startW.x, r.z - startW.z], id: ev.pointerId }; r.held = true; r.pos = [px, py]; if (!r.copy) makeCopy(r); voice('rope'); beep(420, 0.05);
  try { r.el.setPointerCapture(ev.pointerId); } catch (e) { /* the window still follows the pointer */ }
  r.el.onpointermove = (e2) => { if (!drag || drag.r !== r) return; const qx = e2.clientX - vr.left, qy = e2.clientY - vr.top; drag.moved = Math.max(drag.moved, Math.hypot(qx - drag.x0, qy - drag.y0)); r.pos = [qx, qy];
    const w = waterUnder(qx, qy); if (w && r.copy) { r.copy.position.set(w.x + drag.off[0], 0, w.z + drag.off[1]); } const hp = heapAt(); heapEl.classList.toggle('near', Math.hypot(qx - hp[0], qy - hp[1]) < 90); };
  r.el.onpointerup = (e2) => { if (!drag || drag.r !== r) return; const qx = e2.clientX - vr.left, qy = e2.clientY - vr.top, hp = heapAt(); r.el.onpointermove = null; r.el.onpointerup = null; heapEl.classList.remove('near');
    const d = drag; drag = null;
    if (Math.hypot(qx - hp[0], qy - hp[1]) < 90) { sel = null; dropOnHeap(r); return; }
    if (d.moved < 8) { sel = sel === r ? null : r; slideBack(r, 0.2); return; }   // a click: the raft is chosen, and a click on the heap takes it there
    sel = null; slideBack(r, 0.4); }; }
async function slideBack(r, sec) { const c = r.copy; if (!c) { r.held = false; return; } const from = c.position.clone(); await tw(sec, (k) => { const e = ease(k); c.position.set(from.x + (r.x - from.x) * e, 0, from.z + (r.z - from.z) * e); }); if (sel !== r) unCopy(r); else { unCopy(r); } r.held = false; }
async function dropOnHeap(r, quick = false) { if (r.done) return; if (!r.copy) makeCopy(r); r.done = true; r.held = false; sel = null; if (!quick) decide(`raft:${r.i}`);
  const c = r.copy, from = c.position.clone(), to = new THREE.Vector3(HEAP[0], HEAP[1] + 0.25, HEAP[2]), cells = r.copyCells || [], now = performance.now();
  for (const ci of cells) fading.set(ci, now); R.ring(r.x, r.z, 3.2); voice('glug'); v1.look(r.x, r.z); fishFlick(r.x, r.z);
  const sec = quick ? 0.55 : 0.9; waited(sec);
  const done = tw(sec, (k) => { const e = ease(k); c.position.set(from.x + (to.x - from.x) * e, Math.sin(k * Math.PI) * 0.8 + (to.y) * e, from.z + (to.z - from.z) * e); c.scale.setScalar(1 - 0.7 * e); rakes[0].rotation.x = 0.12 + Math.sin(k * Math.PI) * 0.5; });
  setTimeout(() => voice(['frog', 'kingfisher', 'coot', 'plop', 'quack', 'otter'][pulledCount() % 6]), 500 / SPEED);
  await done; c.removeFromParent(); r.copy = null; heapN++; tw(0.3, (k) => heap.scale.setScalar(heapScale() - 0.22 * (1 - back3(k)))); voice('leaf'); chime && beep(700 + pulledCount() * 40, 0.08, 'sine', 0.05);
  if (!quick) afterRaft(); }
const back3 = (t) => { const c = 1.7; return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2); };
function afterRaft() { const n = pulledCount(); if (n === 3 && !crewOn && !crewDone) rangerSays(W.rangerCrew); else if (n !== 3) rangerSays(''); rakeBand(); saveRecord(); }
async function crewFinish() { if (step !== 'rake' || crewOn) return; decide('let the crew finish'); crewOn = true; rangerSays(''); setActs([]); says([]); sel = null; waited(3);
  const left = rafts.filter((r) => !r.done); for (const r of left) { dropOnHeap(r, true); await wait(Math.min(0.8, 2.4 / left.length)); } await wait(0.7); crewOn = false; crewDone = true; rakeBand(); saveRecord(); }
async function fishFlick(x, z) { flick.visible = true; const ry = Math.random() * 6; await tw(0.75, (k) => { flick.position.set(x + Math.sin(ry) * k * 1.2, Math.sin(k * Math.PI) * 1.1 - 0.1, z + Math.cos(ry) * k * 1.2); flick.rotation.set(-Math.cos(k * Math.PI) * 0.9, ry, Math.sin(k * 9) * 0.2); });
  flick.visible = false; R.ring(x + Math.sin(ry) * 1.2, z + Math.cos(ry) * 1.2, 1.2); voice('plop'); }

// =====================================================================================================================================================
// Step 4: three weeks pass. The sign counts the days; the sun and the moon cross the sky seven times
// =====================================================================================================================================================
const DAYLOOKS = (() => { const sun = reserveLook('sunset'), night = reserveLook('night'), dawn = reserveLook('dawn-clear'), day = reserveLook('dawn-bright'); return [[0, sun], [0.16, night], [0.5, night], [0.62, dawn], [0.76, day], [1, sun]]; })();
function lookOfPhase(p) { for (let i = 0; i < DAYLOOKS.length - 1; i++) { const [a, la] = DAYLOOKS[i], [b, lb] = DAYLOOKS[i + 1]; if (p >= a && p <= b) return mixLook(la, lb, (p - a) / (b - a || 1)); } return DAYLOOKS[0][1]; }
async function weeks() { if (!['ready', 'rake'].includes(step) || (step === 'rake' && !rafts.every((r) => r.done))) return; moved('weeks'); const fast = weeksSeen > 0; weeksSeen++;
  step = 'weeks'; setActs([]); rangerSays(''); sel = null; says(fast ? [W.faster] : []); setTray(triesEls(), true); proofs.hidden = true;
  for (const v of [v1, v2, boat]) v.visible = false; heap.visible = heap.visible && plan === 'weed';
  const D = fast ? 4 : 8; waited(D); voice('rise');
  const good = plan === 'weed', fired = new Set(), once = (k, fn) => { if (!fired.has(k)) { fired.add(k); fn(); } };
  let frame = 0;
  await tw(D, (k) => { const day = Math.min(21, 1 + Math.floor(k * 20.0001)); setDay(day); if (frame++ % 2 === 0 || k >= 1) applyLook(s, lookOfPhase((k * 7) % 1 || (k >= 1 ? 0 : 0)), { centre: [-6, 18], half: 60 });
    if (!good) { once('grow', () => WD.setSize(8.74, D * 0.42)); if (day >= 11) once('grown', () => WD.setSize('grown', D * 0.48)); return; }
    once('clear', () => WD.setSize('none', D * 0.28));
    if (day >= 3 && day <= 19) driftScraps(k, D);
    if (day >= 6) once('rings', () => { R.water.setLife('full'); [[-8, 15], [-3, 20], [-11, 19], [2, 12], [-6, 25]].forEach(([x, z], i) => setTimeout(() => { R.ring(x, z, 1.8); voice('plop'); }, i * 160 / SPEED)); });
    if (day >= 11) once('lilies', () => lilies.forEach((l, i) => { l.visible = true; setTimeout(() => tw(0.7, (q) => l.scale.setScalar(Math.max(0.001, back3(q)))), i * 90 / SPEED); }));
    if (day >= 12 && bar !== 'below') once('patch', () => WD.setSize('patch', D * 0.35));
    if (day >= 15) once('ripple', () => rippleCross(D * 0.22));
    if (k >= 0.93) once('flash', () => flashLands(D * 0.08)); });
  applyLook(s, LOOK, { centre: [-6, 18], half: 60 }); setDay(21);
  return good ? goodResult() : wrongResult(); }
function driftScraps(k, D) { const stopZ = bar === 'below' ? 36.2 : 46; scraps.forEach((m, i) => { const t0 = 0.1 + (i / scraps.length) * 0.55, q = Math.max(0, Math.min(1, (k - t0) / 0.35)); m.visible = q > 0 && q < 1.01;
  const x = -2 + (i % 4) * 2.2 + Math.sin(i * 3.1) * 0.6, z = Math.min(stopZ - (i % 3) * 0.3, 30 + q * 16); m.position.set(x, 0.03, z); m.rotation.y = i + q * 2; }); void D; }
async function rippleCross(sec) { const r = A.ripple; r.visible = true; if (r.swim) r.swim(true); const a = [-1.5, 0, 9], b = [-8.5, 0, 24]; r.rotation.y = Math.atan2(b[0] - a[0], b[2] - a[2]); voice('otter');
  await tw(Math.max(1.2, sec), (k) => { r.position.set(a[0] + (b[0] - a[0]) * k, -0.05, a[2] + (b[2] - a[2]) * k); if (Math.random() < 0.05) R.ring(r.position.x, r.position.z, 0.8); }); }
async function flashLands(sec) { const f = A.flash, to = new THREE.Vector3(PERCH[0], 1.62, PERCH[2]), from = to.clone().add(new THREE.Vector3(5, 2.2, 6)); f.scale.setScalar(flashHome.s * 1.7); f.rotation.y = Math.atan2(EYE[0] - to.x, EYE[2] - to.z) + 0.9; voice('kingfisher');
  await tw(Math.max(0.6, sec), (k) => { const e = ease(k); f.position.lerpVectors(from, to, e); f.position.y += Math.sin(k * Math.PI) * 0.4; }); }

// =====================================================================================================================================================
// Step 5: the result, evidence first and a mark beside each after it
// =====================================================================================================================================================
const MARKS = { g: '✓', f: '–', p: '✕' };
function proofCard(p) { return `<figure class="proof${p.big ? ' big' : ''}" data-k="${p.k}"><div class="ph"><img alt="" src="${p.img}">${p.label || ''}</div><figcaption><span>${esc(p.cap)}</span>${p.extra || ''}<i class="mark ${p.mark}" hidden>${MARKS[p.mark]}</i></figcaption></figure>`; }
async function showProofs(list, { keep = false } = {}) { proofs.hidden = false; if (!keep) proofs.innerHTML = ''; const els = [];
  for (const p of list) { proofs.insertAdjacentHTML('beforeend', proofCard(p)); const e = proofs.lastElementChild; e.onpointerenter = () => voice('leaf'); els.push(e); voice('pin'); await wait(0.35); }
  await wait(0.5); for (const e of els) { const m = e.querySelector('.mark'); if (m) { m.hidden = false; beep(e.querySelector('.mark.g') ? 760 : 420, 0.07, 'sine', 0.05); } await wait(0.18); } }
async function wrongResult() { step = 'result'; const thumb = day21Shot();
  const list = [{ k: 'cam', img: UW.dark, cap: W.capDark, mark: 'f' }, { k: 'tube', img: PIC.tubeBad, cap: W.tubeBad, mark: 'f' }, { k: 'net', img: PIC.net, cap: W.capNet, mark: 'f' }];
  current = { plan, barrier: null, clear: false, patch: false, thumb, proofs: list, flo: [W.wrongFlo[plan]] }; tries.push(current); poolState = 'grown';
  await showProofs(list); says([W.wrongFlo[plan]]); setTray(triesEls(), true); await wait(0.5); rangerSays(W.rangerWrong); angler.face('thought');
  setActs([btn(W.tryAnother, 'sun', () => { decide('try another plan'); startPlans(); }), btn(W.caseBoard, 'sun', openBoard)]); saveRecord(); }
async function goodResult() { const patch = bar !== 'below'; step = 'spotter'; const thumb = day21Shot();
  for (const v of [v1, v2]) v.visible = true; v1.face('smile');
  const cam4 = { k: 'cam', img: UW.clear, cap: W.capClear, mark: 'g', big: true, label: `<span class="spot" id="spotLabel"><b>Spotter:</b> ${esc(W.spotter)} ${sureHTML(5)}</span>` };
  current = { plan, barrier: bar, clear: true, patch, thumb, proofs: [], flo: [] }; tries.push(current);
  proofs.hidden = false; proofs.innerHTML = proofCard(cam4); voice('pin'); setTray(triesEls(), true);
  await wait(0.6); says([W.floSpotter]); setActs([btn(W.agree, 'sun', agree), btn(W.guide, 'sun', openGuide)]); saveRecord(); }
async function agree() { if (step !== 'spotter') return; decide(guideOpened ? 'agree after the guide' : 'agree'); if (guideFirst == null) guideFirst = guideOpened; agreed = true; setActs([]); sheet.hidden = true;
  const lab = $('spotLabel'); if (lab) lab.classList.add('agreed'); chime(); step = 'proofs';
  const mk1 = proofs.querySelector('.mark'); if (mk1) mk1.hidden = false;
  const rest = [{ k: 'tube', img: PIC.tubeGood, cap: W.tubeGood, mark: 'g' }, { k: 'buoy', img: buoyShot(), cap: W.capBuoy, mark: 'g', extra: `<em class="reading"><b>Buoy 3:</b> ${esc(W.buoyRead)}</em>` }];
  if (current.patch) rest.push({ k: 'patch', img: patchShot(), cap: W.capPatch, mark: 'f' });
  await showProofs(rest, { keep: true });
  current.proofs = [...proofs.querySelectorAll('figure')].map((f) => f.outerHTML); current.flo = [W.floGood, current.patch ? W.floPatch : W.floCaught];
  says(current.flo); step = 'result'; ranger.face('smile'); ranger.wave();
  setActs([btn(W.again, 'sun', seeAgain), btn(W.keep, 'sun', keepThis)]); saveRecord(); }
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
  await setLookNow(LOOK); setDay(1); WD.setSize(START_WEED); for (const r of rafts) for (const ci of r.cells) { WD.cells[ci].show = 0; WD.cells[ci].want = 0; } refreshWeed(); refreshAll = true;
  lilies.forEach((l) => { l.visible = false; l.scale.setScalar(0.001); }); scraps.forEach((m) => { m.visible = false; }); A.flash.position.copy(flashHome.p); A.flash.scale.setScalar(flashHome.s); A.ripple.position.copy(rippleHome.p); R.water.setLife('quiet');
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
let bob = 0;
s.tick = (t, dt) => { R.tick(t, dt); tickUnder(performance.now());
  if (float.visible) { bob += dt; float.position.y = 0.04 + Math.sin(bob * 3.1) * 0.05 + (Math.sin(bob * 0.7) > 0.95 ? -0.08 : 0); const rod = angler.rod; if (rod) { const tip = rod.localToWorld(new THREE.Vector3(0, 3.35, 0)), pa = lineGeo.attributes.position; pa.setXYZ(0, tip.x, tip.y, tip.z); pa.setXYZ(1, float.position.x, float.position.y + 0.25, float.position.z); pa.needsUpdate = true; } }
  layout(); };
setScene(s); start();
window.wild = { get step() { return step; }, get ready() { return ready; }, record: () => { try { return localStorage.getItem(KEY) || ''; } catch (e) { return ''; } }, counts, decisions: decisionLog,
  florence: () => $('say').innerText, ranger: () => (rsay.hidden ? '' : rsay.innerText), plan: () => plan, barrier: () => bar, tries: () => tries.map((t) => ({ plan: t.plan, barrier: t.barrier, clear: t.clear, patch: t.patch })),
  // where things are on the page, for the scripts that play the level with a real mouse
  targets: () => { const vr = view.getBoundingClientRect(), at = (e) => { if (!e || e.hidden) return null; const r = e.getBoundingClientRect(); return [Math.round(r.left + r.width / 2), Math.round(r.top + r.height / 2), Math.round(r.width), Math.round(r.height)]; };
    const hp = heapAt();
    return { rafts: rafts.map((r) => ({ i: r.i, done: r.done, at: at(r.el) })), heap: heapEl.hidden ? null : [Math.round(vr.left + hp[0]), Math.round(vr.top + hp[1])],
      bars: Object.fromEntries(Object.entries(barEls).map(([id, e]) => { if (e.l.style.display === 'none') return [id, null]; const x1 = +e.l.getAttribute('x1'), y1 = +e.l.getAttribute('y1'), x2 = +e.l.getAttribute('x2'), y2 = +e.l.getAttribute('y2'); return [id, { mid: [Math.round(vr.left + (x1 + x2) / 2), Math.round(vr.top + (y1 + y2) / 2)], label: at(e.lab) }]; })),
      plans: [...document.querySelectorAll('.plancard')].map((b) => ({ plan: b.dataset.plan, at: at(b) })), buttons: [...acts.querySelectorAll('button')].map((b) => ({ text: b.textContent, at: at(b) })),
      tries: [...document.querySelectorAll('.trythumb')].map((b) => at(b)), close: at($('closeSheet')) }; },
  debug: () => ({ rafts: rafts.map((r) => ({ x: +r.x.toFixed(2), z: +r.z.toFixed(2), n: r.cells.length, shown: raftShown(r).length, p: proj(r.x, 0.1, r.z).map(Math.round), hidden: r.el.hidden, style: r.el.style.cssText })) }),
  // the height of each person in the picture, in pixels
  people: () => Object.fromEntries(Object.entries({ ranger, v1, v2, kid: fam.members[0], mum: fam.members[1], dad: fam.members[2], angler }).map(([k, p]) => { if (!p.visible) return [k, null]; p.updateMatrixWorld(true); const bb = new THREE.Box3().setFromObject(p), a = proj((bb.min.x + bb.max.x) / 2, bb.min.y, (bb.min.z + bb.max.z) / 2), b2 = proj((bb.min.x + bb.max.x) / 2, bb.max.y, (bb.min.z + bb.max.z) / 2);
    const xs = [], cs = [[bb.min.x, bb.min.z], [bb.max.x, bb.max.z], [bb.min.x, bb.max.z], [bb.max.x, bb.min.z]].map(([x, z]) => proj(x, (bb.min.y + bb.max.y) / 2, z)[0]); xs.push(...cs);
    return [k, { tall: Math.round(a[1] - b2[1]), top: Math.round(b2[1]), left: Math.round(Math.min(...xs)), right: Math.round(Math.max(...xs)) }]; })) };

requestAnimationFrame(() => requestAnimationFrame(async () => {
  PIC = await takePictures(); UW = underwater(); applyLook(s, LOOK, { centre: [-6, 18], half: 60 });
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
  if (AT === 'rake3') { for (const r of rafts.slice(0, 3)) await dropOnHeap(r); return; }
  for (const r of rafts) await dropOnHeap(r); if (AT === 'test') return;
  await weeks(); if (AT === 'spotter') return; await agree(); if (AT === 'result') return; await keepThis();
}));
