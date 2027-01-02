// City Streets, the closing: "The district's own goals" (minutes 54 to 60). A playable piece. Every word for children is a placeholder.
// The family rides home along Cross Street in the evening. The street and the town are as improved as the record of the child's work says: the
// record gives the bus route, the six spaces of Cross Street, the shuttle's tests and the change made in the morning rush. The child then puts up to
// three of six pictures on the Goal board, the goals go up on the bridge, and the district opens. The goals are written to the record.
// There is no score. If the record or a part of it is missing, a ready-made value is used for the scene and the page still plays by itself.
// Mission Debrief and Florence's three questions (7 Dec 2026, docs/redesign/DEBRIEF-AND-QUIZ.md, game 2): the third look of the ride home ("What you did today")
// is replaced by the Mission Debrief, a poster in the glass case of a bus shelter where the bus stops, then Florence's three questions, then the Goal board as
// before. The debrief and the questions use only what the record really holds (shelter-poster.js); the answer clicked first is kept in the record as `quiz`.
import { ui, btn, setPlace, says, setTray, $ } from '../../level-kit/shell.js';
import { use as useDebrief, board as dqBoard, question } from '../../debrief/debrief.js';
import { facts, columns, questions, shelter, questionCase, lamp, SAMPLE, POOR } from './shelter-poster.js';
import { newScene, setScene, start, plate, glowMarks, hitBox, project, hover, SPEED, cur, tw, wait, cam, canvas } from '../../level-kit/stage.js';
import { frame } from '../../level-kit/blocks.js';
import { beep, chime } from '../../level-kit/sound.js';
import { buildDistrict, districtLook } from '../district/district.js';
import { tag, hopThings } from '../alive/alive.js'; import { addLure } from '../game/click.js'; import { restRings } from '../game/engage-round.js';
import { setSpeed, unitFor } from '../../engage/base.js'; import { pull } from '../../engage/hand.js'; import { breath, music } from '../../engage/breath.js'; import { wave } from '../../engage/wave.js'; import { makeBursts } from '../../engage/burst.js';   // the engagement round (../game/ENGAGE-NOTES.md, CS-2)
import { aliveDistrict, looseThing } from '../alive/district-things.js';
import { THREE, B, blk, group, fig, FAMILY, GL, hot, QS, PI, INK, PAPER, TEAL, readRecord, writeRecord, tellParent, cut, board, R, T, WORDS, card, cardPic, person, kid, walkers, car, bus as makeBus, family, fromBus,
  lookFrom, gateway, tree, waits, el, setLabel } from './common.js';

setPlace({ number: 2, town: 'City Streets', level: 'The town’s own goals' }); setLabel();

// ---- the three pieces (../game/PART-2-PLAN.md, section 7.1) --------------------------------------------------------------------------------------
// ?seg=goals plays the ride home and the Goal board, up to the goals on the bridge and the gate lifting; ?seg=debrief plays the Mission Debrief and Florence's three
// questions; ?seg=farewell plays the buses driving away. The page of the whole game opens them one at a time, with the Street Studio between the first and the second.
// Without seg the page plays from start to end as it did before
const SEG = ['goals', 'debrief', 'farewell'].includes(QS.get('seg')) ? QS.get('seg') : null, GO_ON = 'Go on', TO_START = 'Back to the start screen';

// ---- the record of the child's work, with a ready-made value for anything that is missing ---------------------------------------------------
// ?record=sample, poor or none uses a ready-made record (or none) instead of the device's, for checking only, and then nothing is written to the device
const REC_Q = ['sample', 'poor', 'none'].includes(QS.get('record')) ? QS.get('record') : null;
const rec = REC_Q === 'sample' ? SAMPLE : REC_Q === 'poor' ? POOR : REC_Q === 'none' ? {} : readRecord(), KINDS = ['cars', 'bus', 'bikes', 'trees', 'parking', 'walking'], list = (a) => (Array.isArray(a) ? a.map(String) : []);
const goal = ['cars', 'bus', 'crossing'].includes(rec.goal) ? rec.goal : 'crossing';
const route = rec.route && Array.isArray(rec.route.stops) && rec.route.stops.length ? { stops: list(rec.route.stops), servesFarHomes: !!rec.route.servesFarHomes } : { stops: ['Shops', 'School', 'Hospital', 'Park', 'Far homes'], servesFarHomes: true };
const street = Array.isArray(rec.street) && rec.street.length === 6 && rec.street.every((k) => KINDS.includes(k)) ? rec.street : ['walking', 'trees', 'cars', 'bus', 'bikes', 'walking'];
const shuttle = rec.shuttle && Array.isArray(rec.shuttle.passed) ? { passed: list(rec.shuttle.passed), untested: list(rec.shuttle.untested) } : { passed: ['A clear day', 'Rain', 'A ball in the road'], untested: ['Fog'] };
const rush = rec.rush && typeof rec.rush.change === 'string' && rec.rush.change ? { change: rec.rush.change, concert: list(rec.rush.concert) } : { change: 'an extra bus in the morning', concert: ['late buses after the concert'] };
// how far the district has improved, from 0.4 to 1: the more of the street the child gave to buses, bikes, trees and walking, the more stops the route has,
// and the more tests the shuttle passed, the brighter and greener the town is
const kind = (k) => street.filter((q) => q === k).length, greenSpaces = street.filter((k) => k !== 'cars' && k !== 'parking').length;
const better = Math.min(1, 0.4 + Math.min(3, route.stops.length) * 0.04 + (route.servesFarHomes ? 0.05 : 0) + greenSpaces * 0.05 + (kind('trees') ? 0.04 : 0) + Math.min(3, shuttle.passed.length) * 0.02 + 0.04);

// ---- the town in the evening ---------------------------------------------------------------------------------------------------------------------
const base = districtLook({ better, view: 'street' }), EVSKY = ['#3a86dc', '#a9d5f3', '#ffe4b6'];
const L = { ...base, skies: [EVSKY, EVSKY, EVSKY], sun: [-58, 36, 28], sunColour: '#ffdcae', sunPower: 3.5, lightPower: 1.7, groundLight: '#f0cfa0' };
const s = newScene(62, L), g = s.g; Object.assign(s, { still: true, minAspect: 1.7, bloom: L.bloom });
const town = buildDistrict(g, { better, hour: 18, minute: 0, stops: false, crossStreet: false });
// the district puts lamps and trees where the lanes of the wide stretch were; this page lays that stretch itself, so they are left out
town.group.children.forEach((m) => { if (m.isGroup && m.position.x > -57 && m.position.x < -9 && Math.abs(m.position.z) < 6.3 && m.position.y < 0.4) m.visible = false; });
aliveDistrict(town);   // every thing of the district answers the mouse (alive/)
const G = { step: 'load', picked: [null, null, null] }; let busy = false;
// a planter of the improved square stands just where the Goal board goes, so it is left out
town.group.children.forEach((m) => { if (m.isMesh && Math.abs(m.position.x + 54.8) < 0.6 && Math.abs(m.position.z - 12.5) < 0.6) m.visible = false; });
const lampOn = GL(hot('#ffd98a', 2.3));
for (const q of town.lamps) if (!(q.x > -57 && q.x < -9)) blk(g, q.x, q.z - Math.sign(q.z) * 1.2, 0.74, 0.74, 4.43, 0.4, '#fff', { shadow: false, mat: lampOn });

// ---- Cross Street as the child laid it out: six spaces, each 3 wide, from the northern shops to the southern shops ---------------------------
const X1 = -57, X2 = -9, CX = (X1 + X2) / 2, LEN = X2 - X1, zOf = (i) => -7.5 + i * 3, NOSH = { shadow: false };
const SHORT = { cars: 'Cars', bus: 'Bus lane', bikes: 'Cycle lane', trees: 'Trees', parking: 'Parking', walking: 'Walking' };
const ONE = { cars: 'lane for cars', bus: 'bus lane', bikes: 'cycle lane', trees: 'row of trees', parking: 'space for parking', walking: 'space for walking' }, MANY = { cars: 'lanes for cars', bus: 'bus lanes', bikes: 'cycle lanes', trees: 'rows of trees', parking: 'spaces for parking', walking: 'spaces for walking' };
const NUM = ['no', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve'];
// things that drive or ride along the street and come round again: each is { o, z, v } and moves along x between the two ends of the wide stretch
const rolling = [];
const roll = (o, z, v, x) => { o.position.x = x; o.position.z = z; rolling.push({ o, z, v }); return o; };
function cyclist(x, z, dir, i) { const p = group(g, x, 0.1, z); p.rotation.y = dir; for (const a of [-0.55, 0.55]) B(p, a, 0, 0.6, 0.1, 0, 0.6, '#2a2f3c'); B(p, 0, 0, 1.0, 0.08, 0.45, 0.1, ['#e0503a', '#3f78b5', '#e9ad1c'][i % 3]); B(p, 0.45, 0, 0.08, 0.5, 0.75, 0.08, '#2a2f3c');
  fig(p, -0.1, 0.5, 0, { shirt: ['#e0a23a', '#16a3a3', '#8a5fc2'][i % 3], sit: true, turn: PI / 2, arms: ['fwd', 'fwd'], hat: ['#ffd257', '#fff', '#e0503a'][i % 3], k: 0.95 }); return tag(p, 'bicycle'); }
// the drivable space the family's bus uses on the way home: a bus lane if there is one, otherwise a lane for cars
const driveIdx = (() => { const pick = (k, south) => street.findIndex((q, i) => q === k && (!south || i >= 3)); for (const [k, sth] of [['bus', true], ['bus', false], ['cars', true], ['cars', false], ['parking', false], ['bikes', false]]) { const i = pick(k, sth); if (i >= 0) return i; } return 3; })();
street.forEach((k, i) => { const z = zOf(i), east = i < 3, dir = east ? 0 : PI, v = east ? 1 : -1;
  if (k === 'cars' || k === 'parking') { B(g, CX, z, LEN, 3, 0, 0.1, k === 'cars' ? '#5f6676' : '#727a8c', NOSH); for (const sd of [-1, 1]) blk(g, CX, z + sd * 1.42, LEN, 0.1, 0.1, 0.02, '#f1efe8', NOSH);
    if (k === 'parking') { for (let x = X1 + 4; x < X2; x += 5.2) { blk(g, x - 2.6, z, 0.12, 2.6, 0.1, 0.02, '#f1efe8', NOSH); if (Math.round(x) % 3) car(g, x, z, dir, Math.round(x) + i, { pale: true }); } }
    else if (i !== driveIdx) [0, 1].forEach((n) => roll(car(g, 0, z, dir, n + i, { pale: true }), z, v * (2.6 + n * 0.5), X1 + 10 + n * 24)); }
  else if (k === 'bus') { B(g, CX, z, LEN, 3, 0, 0.1, '#c0664e', NOSH); for (let x = X1 + 5; x < X2; x += 8) blk(g, x, z, 2.4, 0.5, 0.1, 0.02, '#fff3d6', NOSH); for (const sd of [-1, 1]) blk(g, CX, z + sd * 1.42, LEN, 0.1, 0.1, 0.02, '#fff3d6', NOSH);
    if (i !== driveIdx) roll(makeBus(g, 0, z, dir, { colour: '#2e9b5a', sign: 'City Streets', riders: [[0, -0.6, 1], [1, 0.6, 3], [2, -0.6, 4], [3, 0.6, 2]] }), z, v * 2.2, X1 + 16); }
  else if (k === 'bikes') { B(g, CX, z, LEN, 3, 0, 0.1, '#3f9e6e', NOSH); for (let x = X1 + 4; x < X2; x += 6) blk(g, x, z, 0.6, 0.6, 0.1, 0.02, '#e9fbe9', NOSH); [0, 1, 2].forEach((n) => roll(cyclist(0, z + (n % 2 ? 0.5 : -0.5), dir, n + i), z + (n % 2 ? 0.5 : -0.5), v * (3.4 + n * 0.5), X1 + 6 + n * 15)); }
  else if (k === 'trees') { B(g, CX, z, LEN, 3, 0, 0.26, '#d8cbb4'); B(g, CX, z, LEN - 0.6, 2.2, 0.26, 0.12, '#7fd65c', { tex: 'grass' }); for (let x = X1 + 3; x < X2; x += 5.5) { tag(tree(g, x, 0.36, z, 1.85, ['#58b24a', '#e9a23a', '#6fbf4f', '#47a03f'][Math.abs(Math.round(x)) % 4]), 'tree'); for (const a of [1.8, 3.3]) B(g, x + a, z + (a > 2 ? 0.5 : -0.5), 0.4, 0.4, 0.38, 0.3, ['#e0503a', '#ffd257', '#fff', '#8a5fc2'][Math.round(x + a) & 3]); } }
  else { B(g, CX, z, LEN, 3, 0, 0.25, '#f0e2c6', { tex: 'pave' }); for (let x = X1 + 8; x < X2; x += 12) { B(g, x, z + (i < 3 ? -0.9 : 0.9), 2.0, 0.55, 0.65, 0.14, '#c98a5a', { tex: 'board' }); for (const a of [-0.8, 0.8]) B(g, x + a, z + (i < 3 ? -0.9 : 0.9), 0.14, 0.45, 0.25, 0.4, '#2f3a55'); looseThing(g, { kind: 'furniture', x, z: z + (i < 3 ? -0.9 : 0.9), w: 2.3, d: 0.8, y0: 0.24, y1: 0.95 }); }
    [0, 1, 2, 3].forEach((n) => { const x = X1 + 5 + n * 11, zz = z + (n % 2 ? 0.6 : -0.3), f = (n === 2 ? kid : person)(g, x, zz, 0, n + i * 2, { arms: n % 2 ? ['up', 'down'] : ['down', 'down'], step: 0.12 }); walkers.add(f, [[x, zz], [x + 9, zz + 0.3]], { loop: true, speed: 1.0 + n * 0.2 }); }); } });
for (const sd of [-1, 1]) for (let x = X1 + 6; x < X2; x += 12) { B(g, x, sd * 8.75, 0.22, 0.22, 0.2, 4.7, '#2f3a55'); blk(g, x, sd * 8.3, 0.7, 0.7, 4.45, 0.36, '#fff', { shadow: false, mat: lampOn }); looseThing(g, { kind: 'lamp', x, z: sd * 8.5, w: 0.9, d: 1.3, y0: 0.2, y1: 4.95 }); }
// the family's bus, the shuttle that follows it if it passed any test, and a few people who wave
const dz = zOf(driveIdx), theBus = makeBus(g, -12, dz, PI, { sign: 'Eco Town' }); family(theBus, { heads: [0.3, 0, -0.3], arms: [['up', 'down'], ['up', 'up'], ['down', 'up']] }); let busV = 0, busTo = -38;
const pod = group(g, 6, 0.1, dz); if (shuttle.passed.length) { tag(pod, 'shuttle'); pod.rotation.y = PI; B(pod, 0, 0, 3.4, 1.9, 0.3, 1.9, '#f8f9fb'); B(pod, 0, 0, 3.44, 1.94, 1.1, 0.75, '#bfe6ff'); B(pod, 0, 0, 3.44, 1.94, 0.3, 0.3, TEAL); B(pod, 0, 0, 2.6, 1.5, 2.2, 0.2, TEAL); for (const a of [-1, 1]) for (const b of [-0.85, 0.85]) B(pod, a, b, 0.7, 0.3, 0, 0.7, '#2a2f3c'); }
town.signals.forEach((q) => q.set('green'));

// ---- the gateway on the bridge, and the Goal board on the square at its foot ---------------------------------------------------------------------
const gate = gateway(g); gate.light(0);
const GOALS = ['safe', 'btime', 'air', 'quiet', 'hospital', 'homes'], COLS = [-2.7, 0, 2.7], chosen = () => G.picked.filter(Boolean);
// The Goal board is wide and low: three places for goals in the top row, and the six pictures in one row beneath, so that every tile is large. Each goal keeps its own place:
// when one is taken back, the others stay where they are.
const gb = (() => { const p = group(g, -52.2, 0.25, 13.5); p.rotation.y = -PI / 2; B(p, 0, 0, 16.2, 1.4, 0, 0.4, '#8d95a8'); B(p, 0, 0, 15.6, 1.0, 0.4, 7.6, '#2b3a55'); B(p, 0, 0, 16, 1.2, 8.0, 0.3, TEAL);
  board(p, 0, 6.95, 0.52, 9.4, 0.95, 0, (k, W, H) => { R(k, 0, 0, W, H, '#2b3a55'); T(k, 'The town’s goals', 50, H * 0.78, 7.6, '#fff'); }); B(p, 0, 0.5, 8.4, 0.06, 4.25, 2.6, PAPER);
  const frames = COLS.map((x) => frame(p, x, 4.42, 0.56, 2.4, 2.25, true, { fill: 0.92, t: 0.14, c: PAPER })) /* 7 Dec 2026: an empty place cannot be pressed, so it is pale paper with its dashes, not yellow (../CLICK-AUDIT.md) */, placed = COLS.map((x) => { const c = card(p, 'safe', x, 4.44, 0.6, 2.36, 0, 'on'); c.visible = false; return c; });
  const lamps = COLS.map((x) => blk(p, x, 0.3, 0.7, 0.5, 8.3, 0.5, '#fff', { shadow: false, mat: GL('#7d8598') })), cards = {}; tag(p, 'sign');
  GOALS.forEach((id, i) => { const x = -6.25 + i * 2.5, y = 1.35; board(p, x, y + 0.2, 0.52, 2.2, 1.9, 0, (k, W, H) => { R(k, 0, 0, W, H, '#3d4c6a'); k.strokeStyle = '#8d95a8'; k.lineWidth = 2.5; k.setLineDash([7, 6]); k.strokeRect(5, 5, W - 10, H - 10); });
    cards[id] = card(p, id, x, y, 0.58, 2.4); const h = hitBox(s, p, x, y, 0.5, 2.5, 2.3, 0.8, () => G.step === 'goals' && !busy && !G.picked.includes(id), () => toggle(id)); h.id = id; });
  COLS.forEach((x, n) => { const h = hitBox(s, p, x, 4.42, 0.6, 2.5, 2.3, 0.8, () => G.step === 'goals' && !busy && !!G.picked[n], () => toggle(G.picked[n])); h.slot = n; });
  let hov = null; const paint = () => { GOALS.forEach((id) => { const on = G.picked.includes(id); cards[id].visible = !on; if (!on) cards[id].set(id === hov ? 'hover' : chosen().length >= 3 ? 'dim' : ''); }); COLS.forEach((x, n) => { const id = G.picked[n]; placed[n].visible = !!id; frames[n].visible = !id; if (id) placed[n].set(id === hov ? 'hover' : 'on', id); lamps[n].material = id ? lampOn : GL('#7d8598'); }); };
  return { p, paint, hover(id) { if (id !== hov) { hov = id; paint(); } }, at(id) { const m = G.picked.includes(id) ? placed[G.picked.indexOf(id)] : cards[id], v = m.getWorldPosition(new (m.position.constructor)()); return [v.x, v.y, v.z]; } }; })();
// the district's trees that would stand in front of the board are left out
town.group.children.forEach((m) => { if (m.isGroup && m.position.x > -60 && m.position.x < -49 && m.position.z > 9.5 && m.position.z < 24 && m.position.y < 0.4) m.visible = false; });
// the family beside the board, and people at the bridge who wave when the district opens
const standing = group(g, 0, 0, 0); standing.visible = false;
const standers = [fig(standing, -53.2, 0.25, 4.9, { ...FAMILY[0], k: 1.15, pack: '#ffd257', turn: -1.0, head: -0.4, arms: ['down', 'up'] }), fig(standing, -54.3, 0.25, 4.0, { ...FAMILY[1], k: FAMILY[1].k * 0.95, turn: -1.3, head: 0.4, arms: ['down', 'down'] }), fig(standing, -53.2, 0.25, 22.3, { ...FAMILY[2], k: FAMILY[2].k * 0.95, turn: -2.0, head: 0.3, arms: ['up', 'down'] })];
standers.forEach((f, i) => tag(f, 'family', { order: i, size: i ? 'grown' : 'child', members: () => standers }));
[[-72, -5.6, -2.2, 3], [-70.5, -6.2, -2.0, 6], [-73.6, -6.0, -2.4, 8], [-71, 5.8, -1.0, 2], [-73, 6.2, -0.9, 5]].forEach(([x, z, t, i]) => (i % 3 === 2 ? kid : person)(g, x, z, t, i, { y: 0.05, arms: ['up', 'up'] }));
const greenBus = makeBus(g, -79, -1.5, 0, { colour: '#2e9b5a', sign: 'City Streets', riders: [[0, -0.6, 1], [0, 0.6, 3], [1, 0.6, 5], [2, -0.6, 2], [3, 0.6, 4]] });
const spacePlates = street.map((k, i) => { const p = plate(s, SHORT[k], [0, 1.2 + (i % 2) * 1.6, zOf(i)], 'space') /* repair 1 Dec 2026: every second label sits higher so that neighbours never overlap */; p.hide = true; return p; });

// ---- the cameras: on the ride home the bus carries the camera -----------------------------------------------------------------------------------
let ride = null;
const RIDE = { faces: () => [fromBus(theBus, 10.2, 4.6, -0.8), fromBus(theBus, 1, 6.25, 1.8), 50], street: () => { const x = theBus.position.x; return [[x + 8, 11, 0], [x - 15, 0.3, 0], 46]; }, side: () => [fromBus(theBus, -3.6, 6.3, 1.0), fromBus(theBus, 14, 2.6, -0.4), 46] };
function rideCam() { if (!ride) return; const [e, a, fov] = RIDE[ride](); s.eye = e; s.at = a; s.fov = fov; s.sun.position.set(e[0] + L.sun[0], L.sun[1], L.sun[2]); s.sun.target.position.set(e[0], 0, 0); if (ride === 'street') spacePlates.forEach((p) => { p.pos.x = theBus.position.x - 12; }); }

// ---- the steps ------------------------------------------------------------------------------------------------------------------------------------
const cap = (t) => t.charAt(0).toUpperCase() + t.slice(1);   // repair 7 Dec 2026: a count at the start of a sentence begins with a capital letter
const say = { street: () => { const parts = KINDS.filter((k) => kind(k)).map((k) => `${NUM[kind(k)]} ${kind(k) === 1 ? ONE[k] : MANY[k]}`); return `This is Cross Street as you laid it out: ${parts.length > 1 ? `${parts.slice(0, -1).join(', ')} and ${parts[parts.length - 1]}` : parts[0]}.`; },
  route: () => `Your bus route has ${NUM[route.stops.length] || route.stops.length} stop${route.stops.length === 1 ? '' : 's'}, and it ${route.servesFarHomes ? 'reaches' : 'does not reach'} the far homes.`,
  shuttle: () => `The shuttle passed ${NUM[shuttle.passed.length] || shuttle.passed.length} of your tests.${shuttle.untested.length ? ` ${shuttle.untested.length === 1 ? 'One situation is' : `${cap(NUM[shuttle.untested.length] || String(shuttle.untested.length))} situations are`} still untested.` : ''}`,
  rush: () => `In the morning rush you made one change: ${rush.change}.${rush.concert.length ? ' When the concert came, you changed the plan again.' : ''}` };
// 1. the ride home, in three looks: the family's faces, the street from above the deck, and the way ahead to the bridge from behind the family
function stepRide() { G.step = 'ride'; ride = 'faces'; busV = 1.25; ui({ step: 'The ride home', say: ['Look at Cross Street now. You chose what mattered here, and I helped you do it.', 'It is 6:00 in the evening, and we are riding home to Eco Town.'], tray: [btn('Look at the street', 'sun', lookStreet)] }); }
async function lookStreet() { if (busy) return; busy = true; beep(520, 0.1); await cut(() => { ride = 'street'; spacePlates.forEach((p) => { p.hide = false; }); G.step = 'street'; ui({ step: 'The street you laid out', say: [say.street(), say.route()], tray: [btn('Next', 'sun', SEG === 'goals' ? () => toGoals() : lookSide)] }); }); busy = false; }
// 2. the Mission Debrief: the bus stops at the shelter halfway along Cross Street, and the poster in its glass case shows what happened, the important trade-off
// and what the child did (shelter-poster.js). Then Florence's three questions, one at a time. "Skip the questions" and "Go on" always lead to the Goal board at once
const D = facts(rec), DQ = { lead: 'I have three questions about today. There is no score. If you are not sure, press “Give me a hint”.' /* Eco Town's sentence, word for word (../QUIZ-RETHINK.md, section 3) */, say: 'Here is your mission debrief. It shows what happened, and what you did.',
  three: "Florence's three questions", thanks: 'Thank you. Those were my three questions.' };
useDebrief({ into: $('view'), say: says, tray: (els) => setTray(els), button: (label, kind, fn) => btn(label, kind === 'sun' ? 'sun' : '', fn), note: () => beep(560, 0.09), ding: chime });
const STOP_X = -31; let shownBoard = null, clapping = 0; const quiz = [];
const closeBoard = () => { if (shownBoard) shownBoard.close(); shownBoard = null; for (const q of $('view').querySelectorAll('.dq-q')) q.remove(); document.body.classList.remove('debrief', 'quiz'); };
// the bus stands at the stop, and the camera stands on the top deck behind the family, looking across the pavement to the shelter
function atStop() { ride = null; busV = 0; spacePlates.forEach((p) => { p.hide = true; }); theBus.position.x = STOP_X; pod.position.x = STOP_X + 15; const side = dz > 0 ? -1 : 1;
  family(theBus, { heads: [0.55 * side, 0.7 * side, 0.5 * side], arms: [['down', 'down'], ['down', 'down'], ['down', 'down']] });
  lookFrom(s, L, fromBus(theBus, -2.2, 5.9, 0.4 * -side), fromBus(theBus, 24, 4.0, 3 * side), 52, [STOP_X - 14, dz]); }
// the family on the bus clap: their arms go up and down together a few times
async function clap() { const me = ++clapping, side = dz > 0 ? -1 : 1; for (let n = 0; n < 6 && me === clapping; n++) { family(theBus, { heads: [0.55 * side, 0.7 * side, 0.5 * side], arms: n % 2 ? [['fwd', 'fwd'], ['fwd', 'fwd'], ['fwd', 'fwd']] : [['up', 'up'], ['up', 'up'], ['up', 'up']], glad: true }); await wait(0.22); }
  if (me === clapping) family(theBus, { heads: [0.55 * side, 0.7 * side, 0.5 * side], arms: [['up', 'down'], ['down', 'up'], ['up', 'down']], glad: true }); }
// a thing that is only alive, added after the shared code has looked for them: it wobbles under the pointer and hops when clicked, with the soft note
const toy = (t) => { if (t.dataset.toyOn) return; t.dataset.toyOn = '1'; const play = (c) => { t.classList.remove('dq-wobble', 'dq-hop'); void t.offsetWidth; t.classList.add(c); beep(560, 0.09); };
  t.addEventListener('pointerenter', () => play('dq-wobble')); t.addEventListener('click', (e) => { e.stopPropagation(); play('dq-hop'); }); t.addEventListener('animationend', () => t.classList.remove('dq-wobble', 'dq-hop')); };
const keepQuiz = () => { if (!REC_Q) writeRecord({ quiz: [...quiz] }); };
async function lookSide() { if (busy) return; busy = true; beep(520, 0.1); await cut(() => { atStop(); showDebrief(); }); busy = false; }
function showDebrief() { closeBoard(); G.step = 'debrief'; document.body.classList.add('debrief');
  shownBoard = dqBoard({ title: 'Mission Debrief', frame: shelter(D.goal), columns: columns(D, say), cls: 'cs-board' });
  ui({ step: '', say: [DQ.say], tray: [btn(DQ.three, 'sun', () => { if (SEG) tellParent('debriefed', 'closing'); ask(0); })] }); }
async function ask(n) { closeBoard(); document.body.classList.add('quiz'); ui({ step: '', say: [], tray: [] }); const qs = questions(D); quiz.length = Math.min(quiz.length, n); let skipped = false;
  for (let k = n; k < 3; k++) { G.step = `q${k + 1}`; const p = question({ ...qs[k], number: k + 1, of: 3, lead: k === 0 ? DQ.lead : undefined, cls: 'cs-q',
      reward: (i, el) => { lamp(el, 'green'); clap(); } });
    const scr = $('view').querySelector('.dq-q.cs-q'); if (scr) { questionCase(scr, D.goal); for (const t of scr.querySelectorAll('.cs-gf')) toy(t); }
    const a = await p; quiz[k] = a; if (a === 'skipped') { for (let j = k + 1; j < 3; j++) quiz[j] = 'skipped'; skipped = true; } keepQuiz(); if (skipped) break; }
  document.body.classList.remove('quiz'); if (SEG === 'debrief') asked(!skipped); else toGoals(!skipped); }
// the end of the debrief piece: the poster and the questions are put away, the bus stands at the shelter, and one button goes on
function asked(thanks) { G.step = 'asked'; clapping++; closeBoard(); beep(520, 0.1); ui({ step: '', say: thanks ? [DQ.thanks] : [], tray: [btn(GO_ON, 'sun', () => tellParent('asked', 'closing'))] }); }
// 3. the child chooses the district's own goals
const chosenRow = () => { const row = el('div', 'chosen'); for (let n = 0; n < 3; n++) row.append(G.picked[n] ? cardPic(G.picked[n], 120) : el('div', 'slot', 'An empty place')); return row; };
function goalsUi() { const names = chosen().map((id) => WORDS[id]), n = names.length, listed = n > 1 ? `${names.slice(0, -1).join(', ')} and ${names[n - 1]}` : names[0];
  ui({ step: 'Choose the town’s own goals', say: n === 0 ? [...(thanked ? [DQ.thanks] : []), 'This morning the Goal frame was empty and I waited. Now you know the town.', 'What matters most to you here? Click up to three pictures on the board.'] : n < 3 ? [`You have chosen: ${listed}.`, 'You can choose up to three. Click a chosen picture to take it back.'] : [`You have chosen: ${listed}.`, 'You decide what is best, and I work towards it.'],
    tray: [chosenRow(), ...(n ? [btn(n === 1 ? 'Put this goal on the bridge' : 'Put these goals on the bridge', n === 3 ? 'sun big' : 'sun', openDistrict)] : [])] }); gb.paint(); }
let thanked = false;   // after the third question Florence thanks the child once, on the Goal board
async function toGoals(thanks = false) { if (busy) return; busy = true; thanked = thanks === true; clapping++; closeBoard(); beep(520, 0.1); await cut(() => { ride = null; busV = 0; spacePlates.forEach((p) => { p.hide = true; }); theBus.position.x = -44; standing.visible = true; lookFrom(s, L, [-62.6, 3.4, 13.5], [-52.2, 5.25, 13.5], 49, [-50, 10]) /* repair 1 Dec 2026: looks a little higher so the board title clears the step pill */; G.step = 'goals'; goalsUi(); }); busy = false; }
function toggle(id) { if (busy || !id) return; const i = G.picked.indexOf(id), free = G.picked.indexOf(null); if (i >= 0) { G.picked[i] = null; beep(380, 0.1); } else if (free >= 0) { G.picked[free] = id; chime(); } else { beep(300, 0.12); return; } goalsUi(); }
// 4. the goals go on the bridge, and the district opens
function onBridge() { ride = null; busV = 0; standing.visible = false; theBus.position.set(-50, 0.1, 1.5); family(theBus, { heads: [0.2, 0, -0.5], arms: [['up', 'up'], ['up', 'up'], ['up', 'up']], glad: true }); pod.visible = false; lookFrom(s, L, [-90, 4.2, -5.4], [-66, 9.7, 0.3], 56, [-62, 0]); gate.sign(chosen()); }
async function openDistrict() { if (busy || !chosen().length) return; busy = true; G.step = 'open'; writeRecord({ districtGoals: chosen().map((id) => WORDS[id]) }); chime();
  await cut(() => { onBridge();
    ui({ step: 'The goals go on the bridge', say: ['Your goals are on the bridge. Click the lever, or pull it down, to open the town.'] }); });   // W-R-CS-1, docs/redesign/engagement/review/WORDS-WRITTEN.md
  await leverPulled(); G.pulled = true; ui({ step: 'The goals go on the bridge', say: ['Your goals are on the bridge for everyone to see.'] }); await breath({ sec: 0.4 }); music({ mood: 'bright' });
  for (const [x, y, z] of gate.posts.slice(0, 2)) { const at = { x, y: y + 5, z }; bursts.burst('streamers', at, { size: 'l', dir: [-0.25, 1, Math.sign(z) * 0.55], unit: unitFor(cam, at, $('view'), { person: 4 }) }); }
  restRings(4.6); tw(0.45, (k) => gate.lift(1 - (1 - k) ** 3)); await wave({ from: [-66, 0, 0], things: hopThings(), sec: 1.6, size: 'l' });   // the barrier flies up, a large burst of streamers leaves the top of each of the two front posts of the gate, against the sky, and every thing of the district hops, from the gate to the far end. The large chord takes the place of the tune
  if (SEG === 'goals') { G.step = 'set'; tellParent('complete', 'closing'); ui({ step: 'The goals go on the bridge', say: ['Your goals are on the bridge for everyone to see.'], tray: [btn(QS.get('alone') ? TO_START : GO_ON, 'sun', () => tellParent('next', 'goals'))] }); busy = false; return; }
  await busesGo(); }
// CS-2: the child opens the town with a lever beside the gate. The three gate lights come on at a third, two thirds and the whole of the pull. A plain click does it all, and a child who does nothing
// sees it go down by itself after eight seconds, as the lights came on by themselves before
const bursts = makeBursts(THREE, s.scene); setSpeed(SPEED); let handle = null, lastB = 0; const leverOn = () => !!handle;
const halo = group(g, 0, 0, 0); halo.rotation.z = PI / 2;   // the ring of a next press stands upright round the handle, facing the camera, and goes with it
addLure(halo, { at: () => { halo.position.set(...gate.lever.tipAt(handle ? handle.k() : 0)); return [0, 0, 0]; }, r: 1.25, can: leverOn });
function leverPulled() { return new Promise((res) => { gate.lever.g.visible = true; let lit = 0; const view = $('view'), px = (k) => project(...gate.lever.tipAt(k), canvas.getBoundingClientRect()), near = (e) => { const r = canvas.getBoundingClientRect(), a = px(handle ? handle.k() : 0), f = project(...gate.lever.foot, r), d = [a[0] - f[0], a[1] - f[1]], q = Math.max(0, Math.min(1, ((e.clientX - f[0]) * d[0] + (e.clientY - f[1]) * d[1]) / (d[0] ** 2 + d[1] ** 2 || 1))); return Math.hypot(e.clientX - f[0] - d[0] * q, e.clientY - f[1] - d[1] * q) < 34; };
  const over = (e) => view.classList.toggle('can', near(e)); addEventListener('pointermove', over);
  const light = (k) => { const n = Math.min(3, Math.floor(k * 3 + 0.02)); if (n === lit) return; if (n > lit) beep(520 + n * 130, 0.14); lit = n; gate.light(n); };
  handle = pull({ view, hit: near, from: () => px(0), to: () => px(1), idle: 8, autoSec: 0.9, onHint: (k) => gate.lever.pull(k), onProgress: (k, i) => { gate.lever.pull(k, i.shake); light(k); }, onDone: () => { light(1); gate.lever.used(); handle = null; removeEventListener('pointermove', over); view.classList.remove('can'); res(); } }); G.lever = { px, get k() { return handle ? handle.k() : 1; } }; }); }
// the family's bus drives home over the bridge and the green bus comes in; then the line for the leader
async function busesGo() { await tw(6.5, (k) => { const e = k * k * (3 - 2 * k); theBus.position.x = -50 - 26 * e; greenBus.position.x = -79 + 36 * e; });
  G.step = 'end'; tellParent('end', 'closing'); const lead = el('div', 'leader', '<b>For the leader.</b> Ask the group the question from the brief: “When Florence followed your goal but the town still turned out badly, what was missing from the goal or the plan?”');
  ui({ step: 'The town is open', say: ['Your goals are on the bridge for everyone to see.', 'You decided what is best here, and I will work towards it.'], tray: [lead, SEG ? btn(TO_START, 'sun', () => tellParent('next', 'farewell')) : btn('Play again', '', () => location.reload())], wide: true }); busy = false; }
// the farewell piece: the bridge with the child's goals on it and the gate already open
function farewell() { busy = true; G.step = 'open'; const ids = list(rec.districtGoals).map((w) => GOALS.find((id) => WORDS[id] === w)).filter(Boolean).slice(0, 3); G.picked = [0, 1, 2].map((n) => ids[n] || null);
  onBridge(); for (let n = 1; n <= 3; n++) gate.light(n); gate.lift(1); gate.lever.used(); ui({ step: 'The town is open', say: ['Your goals are on the bridge for everyone to see.'], tray: [] }); }

// ---- every picture ----------------------------------------------------------------------------------------------------------------------------------
let lastT = 0;
s.tick = (t) => { const dt = Math.min(1.5, lastT ? t - lastT : 0) * SPEED; lastT = t; walkers.tick(t, dt);
  for (const r of rolling) { r.o.position.x += r.v * dt; if (r.o.position.x > X2 - 2) r.o.position.x = X1 + 2; if (r.o.position.x < X1 + 2) r.o.position.x = X2 - 2; }
  if (busV && theBus.position.x > busTo) { theBus.position.x = Math.max(busTo, theBus.position.x - busV * dt); pod.position.x = theBus.position.x + 15; }
  bursts.tick(Math.min(0.1, Math.max(0, t - lastB))); lastB = t;
  rideCam(); const h = cur === s && hover && G.step === 'goals' ? (hover.id || G.picked[hover.slot]) : null; gb.hover(h || null); waits.tick(); };

window.part = { G, s, gate, better, street, route, D, quiz, debrief: showDebrief, ask, get busy() { return busy; }, spot: (name, id) => gb.at(id) }; window.partProject = project;
async function go() { try { await document.fonts.load('800 20px Nunito'); } catch (e) { /* the boards still draw with the next font in the list */ } gb.paint();
  if (SEG === 'farewell') { farewell(); setScene(s); start(); busesGo(); return; }   // the buses go after setScene, which stops every movement that has begun
  if (SEG === 'debrief') { atStop(); setScene(s); if (QS.get('at') === 'q1') ask(0); else showDebrief(); start(); return; }
  ride = 'faces'; rideCam(); setScene(s); stepRide(); start();
  // ?at=debrief, q1, q2 or q3 opens those screens straight away, for checking (the plan's section 3)
  const at = QS.get('at'), q = { q1: 0, q2: 1, q3: 2 }[at]; if (at === 'debrief' || q !== undefined) { atStop(); if (q === undefined) showDebrief(); else ask(q); return; }
  const j = QS.get('jump'); if (j === 'street') lookStreet(); else if (j === 'side' || j === 'debrief') lookSide(); else if (j === 'goals') toGoals(); else if (j === 'open') { G.picked = ['safe', 'air', 'hospital']; openDistrict(); } }
go();
