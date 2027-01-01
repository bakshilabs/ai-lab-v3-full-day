// Step 7 of Wildlife Detective, The River at Dawn (the closing). Built from BRIEF.md in this folder, on the shared reserve (../../reserve/) and the kit.
// Three weeks after the rescue, at 05:30 on a brilliant morning, the camera walks at a child's height along the west bank of Kingfisher Pool from the
// Hide to the angler's jetty in four stops that the child starts. At each stop the child greets an animal or person that has come back. At the jetty the
// ranger hands over the notebook, and the child sorts three machine answers, taken from the child's own record, into "I trusted it", "I questioned it"
// and "I did not trust it", gluing the evidence that made them decide beside each. Florence reads the page back exactly. The notebook goes on the shelf
// in the Hide, the camera rises once over the living river, and the Mission Debrief with Florence's three questions follows (debrief.js).
// It can also play one of its two pieces, for the ending that the game's page runs (../../game/PART-2-PLAN.md section 7):
//   no ?seg=        the whole of it, which the plate on the map opens; it sends 'end', and 'next' on its last button
//   ?seg=debrief    the walk, the notebook, the Mission Debrief and the three questions; it sends 'debriefed' when the questions begin, and 'asked' when the
//                   button after them is pressed. ?seg=debrief&at=q1 starts at the first question, with the child's own saved page
//   ?seg=farewell   the last picture, from the child's saved page; it writes nothing. It sends 'end' and 'next' as the whole of it does
// Addresses for checking: ?at=s1 | s2 | s3 | s4 | book | full | last | debrief, ?speed=N, ?next=<words>, ?ready, ?fx=on, ?plain.
// The words the brief did not give are marked (builder) and listed in QUESTIONS.md.
import { newScene, setScene, start, cam, tw, wait, ease, hitBox, project, QS, canvas, THREE } from '../../../level-kit/stage.js';
import * as stage from '../../../level-kit/stage.js';
import { btn, $, setPlace, says, esc } from '../../../level-kit/shell.js';
import { beep, chime, jingle } from '../../../level-kit/sound.js';
import { buildReserve, reserveLook, applyLook } from '../../reserve/reserve.js';
import { alive } from '../../reserve/alive.js';
import { classDone } from '../../reserve/settle.js';
import { ambience, voice } from '../../reserve/reserve-sound.js';
import { MINE, GUESS, sureHTML } from '../../reserve/machines.js';
import { heron, kingfisher, otter, otterTricks, trout, dragonfly } from '../../reserve/animals.js';
import { plant } from '../../reserve/flora.js';
import * as P from './props.js';
import { initDebrief, showDebrief, askQuestions } from './closing-debrief.js';
import { findings, checks } from '../../reserve/findings.js';
import { bright } from '../../reserve/engage.js';

const PART = '7-the-river-at-dawn', KEY = 'wildlife.v1', AT = QS.get('at'), NEXT = QS.get('next'), SEG = QS.get('seg');
if (SEG) document.body.dataset.seg = SEG;
const FRAMED = (() => { try { return window.parent !== window; } catch (e) { return true; } })();
const tell = (what) => { try { if (FRAMED) window.parent.postMessage({ wildlife: what, part: PART }, '*'); } catch (e) { /* played by itself */ } };

// ---- the record ----------------------------------------------------------------------------------------------------------------------------------
const readRecord = () => { try { const r = JSON.parse(localStorage.getItem(KEY)); return r && typeof r === 'object' && !Array.isArray(r) ? r : {}; } catch (e) { return {}; } };
const writePart = (part, value) => { try { localStorage.setItem(KEY, JSON.stringify({ ...readRecord(), [part]: value })); } catch (e) { /* the level still plays without the record */ } };
// ?ready (or ?record=sample): the ready-made record of the levels before this one (their sample paths), for the parts that are not there yet.
// ?record=poor: a child who changed nothing, checked nothing and tried nothing twice. ?record=none: no record at all (DEBRIEF-AND-QUIZ.md, section 3)
const RECQ = QS.get('record');
if (RECQ === 'none') { try { localStorage.removeItem(KEY); } catch (e) { /* none */ } }
if (RECQ === 'poor') { try { localStorage.setItem(KEY, JSON.stringify({ colour: 'coral', quiet: ['kingfisher'],
  cameras: { photos: [{ n: 2, spotter: 'Otter', lamps: 2, answer: 'agree', checks: [], visited: false, truth: null }, { n: 3, spotter: 'Pike', lamps: 5, answer: 'agree', checks: [], visited: false, truth: null },
    { n: 4, spotter: 'Brown trout', lamps: 5, answer: 'agree', checks: [], visited: false, truth: null }], visited: [] },
  ripple: { fork: 'guess', footbridge: 'guess', answer: 'food', journeys: 1 }, water: { sampled: ['S1'], buoy3: { askedAgain: 0, secondSample: false, lifted: false }, trust: 'buoy', rounds: 1 },
  picture: { label: 'Meadow grass', lit: 1, threads: { cameras: true, ripple: false, water: false, air: false } }, board: { stamps: [], pinned: 'hunter' }, rescue: { tries: [{ plan: 'weed', barrier: 'above', clear: true, patch: true }], kept: { plan: 'weed', barrier: 'above' }, barrier: 'above', clear: true, patch: true } })); } catch (e) { /* none */ } }
if (QS.has('ready') || RECQ === 'sample') { try { const r = readRecord(); localStorage.setItem(KEY, JSON.stringify({ colour: 'turquoise', quiet: ['kingfisher', 'fish', 'dragonfly', 'otter', 'heron'],
  cameras: { photos: [{ n: 2, spotter: 'Otter', lamps: 2, answer: 'else', choice: 'mink', checks: ['guide'], visited: true, truth: 'mink' }, { n: 3, spotter: 'Pike', lamps: 5, answer: 'agree', checks: [], visited: true, truth: 'branch' },
    { n: 4, spotter: 'Brown trout', lamps: 5, answer: 'agree', checks: [], visited: true, truth: 'trout' }], visited: ['jetty', 'footbridge', 'riffle', 'reedbeds', 'bank'] },
  ripple: { fork: 'guess', footbridge: 'signs', answer: 'food', journeys: 1 },
  water: { sampled: ['S1', 'S2', 'S4', 'S5', 'S3'], untested: ['S6'], buoy3: { askedAgain: 2, secondSample: false, lifted: true }, trust: 'samples', rounds: 1 },
  picture: { label: 'Carpet weed on water', lit: 4, threads: { cameras: true, ripple: true, water: true, air: true } },
  board: { stamps: [{ slip: 'pike', reason: 3 }], pinned: 'weed' },
  rescue: { tries: [{ plan: 'mink', barrier: null, clear: false, patch: false }, { plan: 'weed', barrier: 'below', clear: true, patch: false }], kept: { plan: 'weed', barrier: 'below' }, barrier: 'below', clear: true, patch: false }, ...(RECQ === 'sample' ? {} : r) })); } catch (e) { /* none */ } }
const REC = readRecord();
const COLOUR = MINE[REC.colour] ? REC.colour : 'turquoise', COL = MINE[COLOUR];
document.documentElement.style.setProperty('--mine', COL); document.documentElement.style.setProperty('--guess', GUESS);

// ---- the words of the brief, word for word (those marked (builder) are this builder's placeholders, listed in QUESTIONS.md) ----------------------------
const W = {
  s1: 'It is three weeks later. Say good morning to everyone who has come back. Click the heron.',
  s2: 'Click the kingfisher.', s3: 'Click Ripple.', s4: 'Click the angler.',                                                   // (builder)
  walk: 'Click the footprints to walk on.', walkName: 'Walk on',                                                             // (builder)
  names: { heron: 'The heron', kingfisher: 'The kingfisher', otter: 'Ripple and her cubs', angler: 'The angler' },             // (builder)
  page: 'Here are three answers that machines gave you. Put each one where it belongs for you.',
  decide: 'What made you decide? Click the evidence.',
  none: 'I had no evidence for this one.',
  notLooked: 'We did not go to look.',
  spaces: { trusted: 'I trusted it', questioned: 'I questioned it', not: 'I did not trust it' },
  questions: 'Florence’s three questions',
  notebook: 'My detective notebook',                                                                                         // (builder) the title of the page
  last: 'A machine’s answer is a guess, even when it is very sure. You checked. Riverbend Reserve is alive because of it.',
  power: 'Power City has a question about tomorrow’s weather. They will need a detective who checks.',
  map: 'Go to the reserve map', again: 'Play again',
  goOn: 'Go on',   // E-after-questions of ../../game/PART-2-WORDS-WRITTEN.md
};
const NUM = ['No things were', 'One thing was', 'Two things were', 'Three things were', 'Four things were'];
const BACK = ['', 'It is back.', 'Both are back.', 'All three are back.', 'All four are back.'];
// Florence's sentence at the jetty: the number is the number of the four that the child found missing in the opening
const MISSING4 = ['kingfisher', 'otter', 'fish', 'heron'];
const quietList = Array.isArray(REC.quiet) ? REC.quiet : null;
const foundMissing = quietList ? MISSING4.filter((k) => quietList.includes(k)) : [];
const backWords = () => (foundMissing.length ? `${NUM[foundMissing.length]} missing. ${BACK[foundMissing.length]}` : 'Everything that lives here is back.');   // the last is (builder)

// ---- the three machine answers, chosen from the child's own record --------------------------------------------------------------------------------
const camRec = REC.cameras && Array.isArray(REC.cameras.photos) ? REC.cameras : null;
const photo = (n) => (camRec ? camRec.photos.find((p) => p && p.n === n) : null) || null;
const seen = new Set(camRec && Array.isArray(camRec.visited) ? camRec.visited : []);
const checksOf = (n) => new Set(Array.isArray(photo(n)?.checks) ? photo(n).checks : []);
const sawJetty = seen.has('jetty') || seen.has('anglersJetty'), sawBridge = seen.has('footbridge'), sawRiffle = seen.has('riffle');
const SLIPS = {
  trout: { who: 'Spotter', name: 'Brown trout', lamps: 5, words: 'Brown trout.', dealt: !!camRec },
  otter: { who: 'Spotter', name: 'Otter', lamps: 2, words: 'Otter.', dealt: !!camRec },
  pike: { who: 'Spotter', name: 'Pike', lamps: 5, words: 'Pike.', dealt: !!camRec || !!REC.board },
  tracker: { who: 'The Tracker', name: 'Ripple will swim to Kingfisher Pool', lamps: 5, words: 'Ripple will swim to Kingfisher Pool.', dealt: !!REC.ripple },
  buoy: { who: 'Buoy 3', name: 'Oxygen good', lamps: 0, words: 'Oxygen good.', dealt: !!REC.water },
  meadow: { who: 'Spotter', name: 'Meadow grass', lamps: 5, words: 'Meadow grass.', dealt: !!REC.picture },
  report: { who: 'Spotter’s weekly report', name: 'The most likely cause is a pike eating the fish', lamps: 5, words: 'The most likely cause is a pike eating the fish.', dealt: !!REC.board },
};
function chooseSlips() { const stamps = Array.isArray(REC.board?.stamps) ? REC.board.stamps.map((s) => s && s.slip).filter((s) => SLIPS[s]) : [];
  const third = stamps.includes('pike') || !stamps.length ? 'pike' : stamps[0];
  let list = ['trout', 'otter', third].filter((id) => SLIPS[id].dealt);
  for (const id of ['pike', 'tracker', 'buoy', 'meadow', 'report']) if (list.length < 3 && SLIPS[id].dealt && !list.includes(id)) list.push(id);
  for (const id of ['trout', 'otter', 'pike']) if (list.length < 3 && !list.includes(id)) list.push(id);
  return list.slice(0, 3); }
// the child's own evidence for each answer, from the record only. because is how Florence names it when she reads the page back
// (backlog plan 10.3) where a line is one of the child's own findings, it quotes the sentence the child filed (reserve/findings.js)
const FD = Object.fromEntries(findings(REC).map((c) => [c.n, c])), filed = (n) => (FD[n] && FD[n].state === 'found' ? FD[n] : null);
function evidenceFor(id) { const out = [], add = (key, pic, text, because) => out.push({ key, pic, text, because });
  if (id === 'trout' && camRec) { const c = checksOf(4); add('bright', 'photo', 'The picture was bright and clear.', 'the picture was bright and clear');
    if (c.has('guide')) add('guide', 'book', 'The field guide showed brown trout.', 'the field guide showed brown trout');
    if (sawRiffle) add('visit', 'dawn', 'At dawn I saw trout at the Upper Riffle.', 'you went to look at dawn'); }
  if (id === 'otter') { const c = checksOf(2);
    if (c.has('guide')) add('guide', 'book', 'The field guide showed a mink.', 'the field guide showed a mink');
    if (filed(2) && checks(REC).mink) add('found', 'photo', filed(2).text, filed(2).says); else if (sawBridge) add('visit', 'dawn', 'At dawn I saw a mink at the Footbridge.', 'you saw a mink at the Footbridge at dawn'); }
  if (id === 'pike') { const c = checksOf(3);
    if (filed(3) && checks(REC).branch) add('found', 'photo', filed(3).text, filed(3).says); else if (sawJetty) add('visit', 'dawn', 'The dawn photograph showed a sunken branch.', 'the pike was a branch');
    if (c.has('guide')) add('guide', 'book', 'The field guide showed a pike beside a branch.', 'the field guide showed how a branch can look like a pike'); }
  if (id === 'tracker' && REC.ripple) { if (filed(5)) add('cards', 'postcard', filed(5).text, filed(5).says); else add('cards', 'postcard', 'My postcards showed Ripple fishing at the Upper Riffle.', 'your postcards showed Ripple at the Upper Riffle');
    if (REC.ripple.fork === 'signs' || REC.ripple.footbridge === 'signs') add('signs', 'paw', 'I followed the signs on the water.', 'you followed the signs on the water'); }
  if (id === 'buoy' && REC.water) { const b = REC.water.buoy3 || {};
    if (Array.isArray(REC.water.sampled) && REC.water.sampled.includes('S4')) { if (filed(6)) add('sample', 'tube', filed(6).text, filed(6).says); else add('sample', 'tube', 'My own sample from the pool had too little oxygen.', 'your own sample had too little oxygen'); }
    if (b.secondSample) add('second', 'tube', 'A second sample beside the buoy agreed.', 'a second sample agreed');
    if (b.lifted) { if (filed(8) && checks(REC).lifted) add('lifted', 'buoy', filed(8).text, filed(8).says); else add('lifted', 'buoy', 'Its sensor was wrapped in weed.', 'its sensor was wrapped in weed'); } }
  if (id === 'meadow') { if (REC.picture && REC.picture.label && REC.picture.label !== 'Meadow grass') { if (filed(9)) add('drone', 'drone', filed(9).text, filed(9).says); else add('drone', 'drone', 'The drone flew low and saw weed on water.', 'the drone showed weed on water'); }
    if (REC.board) add('pole', 'pole', 'The ranger found water under the green patch.', 'the ranger found water under it'); }
  if (id === 'report' && REC.board) { if (REC.board.pinned === 'weed') add('board', 'board', 'My case board held the carpet weed theory up.', 'your case board pointed to the carpet weed');
    if (filed(3) && checks(REC).branch) add('found', 'photo', filed(3).text, filed(3).says); else if (sawJetty) add('visit', 'dawn', 'The pike was a sunken branch.', 'the pike was a branch'); }
  return out.slice(0, 4); }
const SPACE_IDS = ['trusted', 'questioned', 'not'];
const VERB = { trusted: 'You trusted', questioned: 'You questioned', not: 'You did not trust' };
// the page: for each slip its space and its evidence. Florence's reading and the drawn page are both made from this one object
const ORDER = chooseSlips();
const pageNow = Object.fromEntries(ORDER.map((id) => [id, { space: null, evidence: null }]));
const EVID = Object.fromEntries(ORDER.map((id) => [id, evidenceFor(id)]));
const pageFull = () => ORDER.every((id) => pageNow[id].space && (pageNow[id].evidence || !EVID[id].length));
function sentenceFor(id) { const p = pageNow[id], e = EVID[id].find((x) => x.key === p.evidence), q = `‘${SLIPS[id].name}’`;
  return e ? `${VERB[p.space]} ${q} because ${e.because}.` : `${VERB[p.space]} ${q}, and you had no evidence for it.`; }   // the last form is (builder)
function readBack() { return ORDER.filter((id) => pageNow[id].space).map(sentenceFor).join(' '); }
let rowsBack = false;

// ---- the counts (DIRECTION.md section 11) --------------------------------------------------------------------------------------------------------
const counts = { moveOn: 0, decisions: 0, longestWait: 0, firstAction: null }, decisionLog = [];
const decide = (what) => { counts.decisions++; decisionLog.push(what); };
const waited = (sec) => { counts.longestWait = Math.max(counts.longestWait, Math.round(sec * 10) / 10); };
const firstAct = () => { if (counts.firstAction == null) counts.firstAction = Math.round(performance.now() / 100) / 10; };

let step = 'loading', ready = false, greeted = [], closed = false, quiz = null;
const saveRecord = () => writePart('dawn', { greeted: [...greeted], ...(quiz ? { quiz: [...quiz] } : {}), slips: ORDER.map((id) => ({ id, words: `${SLIPS[id].who}: ${SLIPS[id].words}`, space: pageNow[id].space, evidence: pageNow[id].evidence,
  evidenceWords: EVID[id].find((x) => x.key === pageNow[id].evidence)?.text || (EVID[id].length ? null : W.none) })), full: pageFull(), closed, readBack: readBack() });

window.wild = { get step() { return step; }, get ready() { return ready; }, record: () => { try { return localStorage.getItem(KEY) || ''; } catch (e) { return ''; } }, counts, decisionLog,
  get slips() { return [...ORDER]; }, get page() { return JSON.parse(JSON.stringify(pageNow)); }, get evidence() { return JSON.parse(JSON.stringify(EVID)); }, get greeted() { return [...greeted]; }, get said() { return $('say').textContent; },
  where: (name) => { const f = WHERE[name]; if (!f) return null; return project(...f(), canvas.getBoundingClientRect()); },
  // (backlog plan 10.2, for the checks only) where each person's feet are, the ground or deck under them, and whether water is under them; and a camera for pictures
  people: () => [['ranger', ranger], ...(fam.visible ? (fam.members || []).map((m, i) => [`family${i}`, m]) : []), ['angler', angler]].map(([k, o]) => { const w = o.getWorldPosition(new THREE.Vector3()), deck = onDeck(w.x, w.z), under = deck ? (J.y ?? 0.76) : gy(w.x, w.z);
    return { who: k, x: +w.x.toFixed(2), z: +w.z.toFixed(2), y: +w.y.toFixed(2), under: +under.toFixed(2), off: +Math.abs(w.y - under).toFixed(2), deck, water: !deck && !onLand(w.x, w.z) }; }),
  look: (eye, at, fov = 50) => { s.eye = eye; s.at = at; s.fov = fov; } };
const WHERE = {};

setPlace({ number: 5, town: 'Wildlife Detective,', level: 'The River at Dawn' });
// the pile of evidence in the top right: four small pictures, filled in for the levels the record holds (not a score)
{ const top = document.querySelector('.top'), ev = document.createElement('div'); ev.className = 'evid'; ev.setAttribute('role', 'img');
  const pics = ['<rect x="4" y="6" width="22" height="18" rx="3"/><circle cx="15" cy="15" r="5"/>', '<ellipse cx="15" cy="19" rx="6" ry="5"/><circle cx="8" cy="10" r="2.6"/><circle cx="13" cy="7" r="2.6"/><circle cx="18" cy="7" r="2.6"/><circle cx="23" cy="10" r="2.6"/>', '<path d="M11 4h8M12 4v17a3 3 0 0 0 6 0V4"/><path d="M12 14h6"/>', '<path d="M4 8l7-3 8 3 7-3v18l-7 3-8-3-7 3z"/><path d="M11 5v18M19 8v18"/>'];
  ev.innerHTML = pics.map((d) => `<svg viewBox="0 0 30 30" aria-hidden="true">${d}</svg>`).join(''); if (top) top.insertBefore(ev, document.getElementById('label'));
  const on = [REC.cameras, REC.ripple, REC.water, REC.picture]; ev.querySelectorAll('svg').forEach((s, i) => { if (on[i]) s.classList.add('on'); });
  ev.setAttribute('aria-label', `Your evidence: ${on.filter(Boolean).length} of four kinds`); }
const right = document.querySelector('.band .right'), acts = document.createElement('div'); acts.id = 'acts'; right.append(acts);
const setActs = (els) => acts.replaceChildren(...els);
const layer = document.createElement('div'); layer.id = 'targets'; $('view').append(layer);
const marks = document.createElement('div'); marks.id = 'marks'; $('view').append(marks);

// =====================================================================================================================================================
// The reserve at a brilliant dawn, three weeks later: no weed, life everywhere
// =====================================================================================================================================================
const LOOK = reserveLook('dawn-bright');
const s = newScene(60); s.minAspect = 1.7; s.still = true; cam.near = 0.15; cam.far = 900; s.bloom = 0.55;
const JA = [-14.4, 0.76, 10.15, -0.45, true];                       // the angler where he sat in the opening
const R = buildReserve(s, { weed: 'none', cleared: 'all', life: 'full', people: { ranger: [-19.6, 0.5, 19.8, 0], angler: JA, family: [-21.2, 0.5, 24.5, 0] } });
const light = (centre) => { applyLook(s, LOOK, { centre, half: 60 }); lampsOut(); };
light([-17, 18]);
const ranger = R.people.ranger, angler = R.people.angler, fam = R.people.family, H = R.buildings.hide, J = R.buildings.jetty;
const gy = (x, z) => R.groundAt(x, z);
// the reserve's own heron and Ripple stand elsewhere on the pool in the full life; the closing brings its own, close to the bank, so those two are hidden
for (const a of [R.animals.oldGrey, R.animals.ripple, ...(R.animals.ripple?.cubs || [])]) if (a) a.visible = false;
const life = alive(s, R);

// ---- the four stops: the camera at a child's height on the west bank, looking out over the pool (away from the low sun in the east-north-east) -------
const eyeY = (x, z) => gy(x, z) + 1.3;
// Each stop looks south-east over the pool, because the sun is low in the east-north-east and its mirror on the water would glare in any view
// further north. The ranger has walked ahead and stands at the water's edge at the left of the picture.
const STOP = [
  { eye: [-21.6, 0, 21.2], at: [-15.5, 0.5, 24.7], fov: 50, ranger: [-16.1, 21.0] },
  { eye: [-21.0, 0, 17.6], at: [-14.8, 0.9, 20.9], fov: 50, ranger: [-15.6, 17.4] },
  { eye: [-21.6, 0, 10.8], at: [-15.6, 0.45, 15.0], fov: 46, ranger: [-15.6, 12.2] },
  { eye: [-19.2, 4.1, 8.4], at: [-4.0, -0.6, 19.0], fov: 46, ranger: [-12.4, 9.3], jetty: true },     // the view of the opening's photograph
];
STOP.forEach((v, i) => { if (!v.jetty) v.eye[1] = eyeY(v.eye[0], v.eye[2]); });
// (backlog plan 10.2) the ranger stood in the pool at the first three stops. A point over water is moved towards the family's path (the child's
// eye at that stop, where the family walks) until the ground under it is land, and then 0.6 further; a point on the jetty's deck stays where it is
const DECK = { x0: -22.5, x1: -11.8, z0: 8.0, z1: 10.4 };
const onDeck = (x, z) => x >= DECK.x0 + 0.2 && x <= DECK.x1 - 0.2 && z >= DECK.z0 + 0.2 && z <= DECK.z1 - 0.2;
const onLand = (x, z) => gy(x, z) > 0.05;
function ashore([x, z], [tx, tz]) { if (onLand(x, z) || onDeck(x, z)) return [x, z]; const L = Math.hypot(tx - x, tz - z); if (L < 1e-6) return [x, z]; const dx = (tx - x) / L, dz = (tz - z) / L;
  for (let d = 0.1; d <= L + 3; d += 0.1) { const px = x + dx * d, pz = z + dz * d; if (onLand(px, pz)) return [px + dx * 0.6, pz + dz * 0.6]; } return [x, z]; }
STOP.forEach((v) => { if (!v.jetty) v.ranger = ashore(v.ranger, [v.eye[0], v.eye[2]]); });
// the ranger's way from one stop to the next: points every 0.5 along the straight line, each one tested the same way against the family's path there
function rangerPath(a, b) { const A = a.ranger, B = b.ranger, n = Math.max(2, Math.ceil(Math.hypot(B[0] - A[0], B[1] - A[1]) / 0.5)), pts = [];
  for (let i = 1; i <= n; i++) { const k = i / n, p = [A[0] + (B[0] - A[0]) * k, A[1] + (B[1] - A[1]) * k], e = [a.eye[0] + (b.eye[0] - a.eye[0]) * k, a.eye[2] + (b.eye[2] - a.eye[2]) * k]; pts.push(i === n ? [...B] : ashore(p, e)); }
  return pts; }
// her feet are on the ground, or on the deck; she turns by the short way round (near) and never snaps round
const near = (h, ref) => h + Math.round((ref - h) / (Math.PI * 2)) * Math.PI * 2;
const feetY = (x, z) => (onDeck(x, z) ? (J.y ?? 0.76) : gy(x, z));
let rWalk = null;   // { pts, i, head } while the ranger walks her path
const setView = (v) => { s.eye = [...v.eye]; s.at = [...v.at]; s.fov = v.fov; };
// keep trees out of the path of the walk and away from the eye at each stop
for (let i = 0; i < 3; i++) { const a = STOP[i], b = STOP[i + 1]; for (let k = 0; k <= 10; k++) { const x = a.eye[0] + (b.eye[0] - a.eye[0]) * k / 10, z = a.eye[2] + (b.eye[2] - a.eye[2]) * k / 10; R.clearFlora(x, z, 2.2, ['alder', 'willow', 'oak', 'hazel']); R.clearFlora(x, z, 1.4, ['reed', 'sedge', 'grass']); } }

// ---- the animals of the walk, close and large, and the things the closing adds ------------------------------------------------------------------------
const HERON = [-17.9, 23.7], POST = [-17.2, 19.2], OTTER = [-16.7, 13.7], FLOAT = [-11.6, 12.9];
// where the four stood last spring in the ranger's photograph (the opening's own places), so that the last picture of the walk is that photograph alive
const SPRING = { heron: [-12.7, 23.2], otter: [-12.3, 19.1], post: [-11.4, 13.8] };
// the near reeds, grass and flowers are kept out of the way between the child and each animal, so that nothing hides it
const clearLine = (a, b, r) => { for (let k = 0; k <= 12; k++) { const x = a[0] + (b[0] - a[0]) * k / 12, z = a[1] + (b[1] - a[1]) * k / 12; R.clearFlora(x, z, r, ['reed', 'sedge', 'grass', 'flowers', 'fern', 'lily']); } };
for (const [i, to] of [[0, HERON], [1, POST], [2, OTTER]]) { const e = [STOP[i].eye[0], STOP[i].eye[2]]; R.clearFlora(e[0], e[1], 3.4, ['reed', 'sedge', 'grass', 'flowers', 'fern']); clearLine(e, to, 1.4); clearLine(e, STOP[i].ranger, 0.9); }
const oldGrey = heron(R.group, [HERON[0], -0.12, HERON[1]], { turn: Math.PI - 0.5, scale: 1.6 });
P.perchPost(R.group, POST[0], POST[1], 1.25); P.perchPost(R.group, SPRING.post[0], SPRING.post[1], 1.25);
// a brilliant morning: the lanterns of the reserve are out
function lampsOut() { for (const l of [...(R.machines.lanterns || []), R.machines.boat?.lamp]) { l?.setNight?.(0); l?.set?.(false); } }
const flash = kingfisher(R.group, [POST[0], 1.27, POST[1]], { turn: Math.PI - 0.4, scale: 4.4 });
const ripple = otterTricks(otter(R.group, [OTTER[0] + 5, 0, OTTER[1] + 1], { turn: -1.6, swim: true, scale: 1.7 })); ripple.swim(true);
const cubs = [otter(R.group, [OTTER[0] + 6, 0, OTTER[1] + 1.8], { turn: -1.6, swim: true, scale: 0.9, tag: false }), otter(R.group, [OTTER[0] + 6.2, 0, OTTER[1] + 0.2], { turn: -1.6, swim: true, scale: 0.85, tag: false })];
cubs.forEach((c) => otterTricks(c).swim(true));
// an old willow leaning over the water just south of the stop where Ripple comes in, with its roots in the shallows
plant(R.group, 'willow', [[-19.4, gy(-19.4, 15.5), 15.5, 0.7, 0.4]]); P.willowRoots(R.group, -18.4, 14.7, gy(-18.4, 14.7));
// the angler's float and line, and the dragonfly from the opening resting on his rod
const fl = P.floatAndLine(R.group, [FLOAT[0], 0, FLOAT[1]]);
const rodTip = new THREE.Object3D(); if (angler.rod) { angler.rod.add(rodTip); rodTip.position.set(0, 3.35, 0); }
const fly = dragonfly(R.group, [0, 0, 0], { scale: 2.6 });
// Power City far to the north-west, beyond the Ranger Station
P.powerCity(R.group, -175, -300);
// the field guide on the Hide's window shelf, and the place where the notebook will lie beside it
const SHELF = { x: H.window.x - 0.55, y: H.floor + 0.89, z: H.z };
P.book(R.group, [SHELF.x, SHELF.y, SHELF.z - 0.55], '#3f6a44', { turn: 0.15, band: '#e9e2cc' });
const shelfBook = P.book(R.group, [SHELF.x, SHELF.y, SHELF.z + 0.15], COL, { turn: -0.1, band: '#2a2f3c' }); shelfBook.visible = false;
const handBook = P.book(ranger.arms[1], [0, -0.75, 0.16], COL, { band: '#2a2f3c' }); handBook.rotation.x = Math.PI / 2; handBook.visible = false;
for (const a of [oldGrey, flash, ripple, ...cubs, fly]) life.add(a);
// the family follows behind; they are out of the picture on the walk and step on to the jetty at the last stop
fam.visible = false;

// ---- the reserve's tick and this level's after it --------------------------------------------------------------------------------------------------
const extra = []; const bursts = [];
// (backlog plan 10.2) while the ranger walks, her height follows the ground or the deck under her and her heading eases round the short way
extra.push((t, dt) => { if (!rWalk) return; const p = ranger.position; p.y = feetY(p.x, p.z); const want = near(rWalk.want, rWalk.head); rWalk.head += (want - rWalk.head) * Math.min(1, dt * 8); ranger.rotation.y = rWalk.head; });
async function walkRanger(pts, sec) { let len = 0, prev = [ranger.position.x, ranger.position.z]; for (const q of pts) { len += Math.hypot(q[0] - prev[0], q[1] - prev[1]); prev = q; }
  const speed = Math.max(0.2, len / sec); rWalk = { head: ranger.rotation.y, want: ranger.rotation.y };
  for (const q of pts) { const from = [ranger.position.x, ranger.position.z]; if (Math.hypot(q[0] - from[0], q[1] - from[1]) < 0.01) continue; const head = rWalk.head; rWalk.want = Math.atan2(q[0] - from[0], q[1] - from[1]);
    const w = ranger.walkTo(q[0], q[1], speed); ranger.rotation.y = head; await w; }
  ranger.position.y = feetY(ranger.position.x, ranger.position.z); rWalk = null; }
let riseT = 0;
s.tick = (t, dt) => { R.tick(t, dt); for (const f of [...extra]) f(t, dt); for (let i = bursts.length - 1; i >= 0; i--) if (!bursts[i].tick(dt)) bursts.splice(i, 1); place(); };
// fish rise all over the pool: rings appear every second somewhere in front of the camera
extra.push((t, dt) => { riseT -= dt; if (riseT > 0) return; riseT = 0.7 + Math.random() * 0.8; const x = -15 + Math.random() * 18, z = 8 + Math.random() * 18; R.ring(x, z, 0.9 + Math.random() * 0.8); });
// the float rides the water, the line follows the rod, and the dragonfly sits on the rod near its tip
let floatDown = 0; extra.push((t) => { fl.float.position.y = Math.sin(t * 1.7) * 0.03 - floatDown; const tip = new THREE.Vector3(); rodTip.getWorldPosition(tip); fl.setLine(tip);
  const on = new THREE.Vector3(); if (angler.rod) { angler.rod.localToWorld(on.set(0, 2.2, 0)); if (!fly.flying) { fly.position.copy(on); fly.position.y += 0.07; } } });

// =====================================================================================================================================================
// Targets in the scene: the yellow ring at each animal's feet, the footprint plate on the path ahead, and the dotted outlines from the opening
// =====================================================================================================================================================
const T = {};                // name -> { el, at(), size, label }
function target(name, at, size, label, cls, fn) { const el = document.createElement('button'); el.className = `ring ${cls || ''}`; el.dataset.name = name; el.setAttribute('aria-label', label);
  // (backlog plan 10.1) the footprints and the words "Walk on" are one yellow button: a click on the words is a click on the button, and no separate name is made
  if (cls === 'feet') el.innerHTML = `<svg viewBox="0 0 40 40" aria-hidden="true"><ellipse cx="14" cy="24" rx="5" ry="8"/><circle cx="11" cy="13" r="1.6"/><circle cx="14" cy="12" r="1.6"/><circle cx="17" cy="13" r="1.6"/><ellipse cx="27" cy="18" rx="5" ry="8"/><circle cx="24" cy="7" r="1.6"/><circle cx="27" cy="6" r="1.6"/><circle cx="30" cy="7" r="1.6"/></svg><span class="fw">${label}</span>`;
  const name2 = cls === 'feet' ? null : document.createElement('span'); if (name2) { name2.className = 'tname'; name2.textContent = label; }
  el.addEventListener('click', (e) => { e.stopPropagation(); fn(); }); layer.append(...[el, name2].filter(Boolean)); T[name] = { el, name: name2, at, size, wide: cls === 'feet' }; WHERE[name] = at; return T[name]; }
function untarget(name) { const t = T[name]; if (!t) return; t.el.remove(); t.name?.remove(); delete T[name]; }
const SHAPES = {
  kingfisher: { w: 1.2, svg: '<path d="M22 70 C22 48 36 36 52 36 C60 36 66 40 70 46 L96 44 L72 54 C72 66 62 76 48 78 L38 92 L36 78 C28 76 22 74 22 70 Z"/><circle cx="60" cy="46" r="2.5"/>', foot: 0.95 },
  otter: { w: 2.0, svg: '<path d="M18 74 C20 48 36 34 50 34 C64 34 80 48 82 74"/><circle cx="30" cy="38" r="6"/><circle cx="70" cy="38" r="6"/><circle cx="41" cy="52" r="2.5"/><circle cx="59" cy="52" r="2.5"/><path d="M6 78 Q50 70 94 78"/>', foot: 0.82 },
  fish: { w: 2.4, flat: true, svg: '<ellipse cx="22" cy="40" rx="17" ry="8"/><ellipse cx="22" cy="40" rx="8" ry="3.6"/><ellipse cx="74" cy="34" rx="20" ry="9"/><ellipse cx="74" cy="34" rx="9" ry="4"/><ellipse cx="46" cy="72" rx="18" ry="8"/><ellipse cx="46" cy="72" rx="8" ry="3.6"/>', foot: 0.5 },
  heron: { w: 2.6, svg: '<path d="M50 96 L52 66 M58 96 L56 66"/><path d="M38 64 C34 50 44 40 56 42 C66 44 68 56 62 64 Z"/><path d="M58 44 C60 30 52 22 54 12 L60 8 L84 12 L62 16 C60 22 66 32 64 44"/>', foot: 0.97 },
};
const outlines = {};
function outline(k, at) { if (!foundMissing.includes(k)) return; const el = document.createElement('div'); el.className = `mark ${k}${k === 'heron' ? ' flip' : ''}`; el.innerHTML = `<svg viewBox="0 0 100 100" aria-hidden="true">${SHAPES[k].svg}</svg>`; marks.append(el); outlines[k] = { el, at };
  // (plan round 2, item 10 = first plan item 16) the outline is not drawn until the level's title has gone: it has the same hold as the speech boxes
  // (reserve/click.js holdSpeech puts wd-title-on on the page while the title shows, and level.css hides the outlines then), and it does not begin to
  // fade in while that hold is on; the short first wait lets a title that is about to appear put its hold on first
  (async () => { await wait(0.3); while (document.documentElement.classList.contains('wd-title-on')) await wait(0.1); if (outlines[k] && outlines[k].el === el) el.classList.add('in'); })(); }
async function fillOutline(k) { const o = outlines[k]; if (!o) return; o.el.classList.add('full'); await wait(1.6); await Promise.all([classDone(o.el, 'gone'), wait(0.8)]); o.el.remove();   /* (8 Dec 2026) removed only once faded */ delete outlines[k]; }
function place() { const r = canvas.getBoundingClientRect(), vr = $('view').getBoundingClientRect(), right = new THREE.Vector3().setFromMatrixColumn(cam.matrixWorld, 0);
  // every target stays wholly inside the picture, clear of the band and of the edges, with room for its name at the right
  for (const t of Object.values(T)) { let [x, y] = project(...t.at(), r);
    if (t.wide) { const hw = t.el.offsetWidth / 2 || 90, hh = t.el.offsetHeight / 2 || 30; x = Math.min(Math.max(x, vr.left + hw + 12), vr.right - hw - 12); y = Math.min(Math.max(y, vr.top + 90), vr.bottom - hh - 18); t.el.style.left = `${x - vr.left}px`; t.el.style.top = `${y - vr.top}px`; continue; }
    x = Math.min(Math.max(x, vr.left + t.size), vr.right - t.size / 2 - 190); y = Math.min(Math.max(y, vr.top + 90), vr.bottom - t.size / 2 - 18); t.el.style.left = `${x - vr.left}px`; t.el.style.top = `${y - vr.top}px`; t.el.style.width = t.el.style.height = `${t.size}px`;
    t.name.style.left = `${x - vr.left + t.size / 2 + 10}px`; t.name.style.top = `${y - vr.top}px`; }
  for (const [k, o] of Object.entries(outlines)) { const p = o.at(), [x, y] = project(...p, r), q = project(p[0] + right.x * SHAPES[k].w, p[1], p[2] + right.z * SHAPES[k].w, r), size = Math.max(80, Math.hypot(q[0] - x, q[1] - y) * 1.2);
    o.el.style.width = `${size}px`; o.el.style.height = `${size * (SHAPES[k].flat ? 0.62 : 1)}px`; o.el.style.left = `${x - vr.left}px`; o.el.style.top = `${y - vr.top}px`; o.el.style.setProperty('--foot', SHAPES[k].foot); } }

// =====================================================================================================================================================
// The walk: four stops, three short glides of 4 seconds that the child starts with the footprint plate
// =====================================================================================================================================================
const WHO = ['heron', 'kingfisher', 'otter', 'angler'], SAY = [W.s1, W.s2, W.s3, W.s4];
let stopN = 0, hits = [];
const thing = { heron: oldGrey, kingfisher: flash, otter: ripple, angler };
const feetOf = { heron: () => [HERON[0], 0.05, HERON[1]], kingfisher: () => [POST[0], 0.05, POST[1]], otter: () => [ripple.position.x, 0.05, ripple.position.z], angler: () => [JA[0] + 0.2, JA[1] + 0.02, JA[2] + 0.9] };
const outlineAt = { heron: () => [HERON[0], -0.1, HERON[1]], kingfisher: () => [POST[0], 1.27, POST[1]], otter: () => [OTTER[0], 0.05, OTTER[1]], angler: () => [FLOAT[0], 0.05, FLOAT[1]] };
const outlineKind = { heron: 'heron', kingfisher: 'kingfisher', otter: 'otter', angler: 'fish' };
function faceRanger(v) { ranger.rotation.y = Math.atan2(v.eye[0] - ranger.position.x, v.eye[2] - ranger.position.z); ranger.look(v.eye[0], v.eye[2]); ranger.face('smile'); }
async function atStop(n, direct) {
  stopN = n; const v = STOP[n], who = WHO[n]; step = `s${n + 1}`; ready = false; setActs([]);
  if (direct) { setView(v); const [rx, rz] = v.ranger; ranger.position.set(rx, feetY(rx, rz), rz); }
  faceRanger(v); light(n === 3 ? [-10, 15] : [v.at[0], v.at[2]]);
  ambience('dawn-bright', n === 0 ? 'hide' : n === 3 ? 'anglersJetty' : 'kingfisherPool', { weed: false });
  if (n === 2) { // Ripple swims in close, and her cubs follow
    const go = [ripple.goTo(OTTER[0], OTTER[1], direct ? 99 : 2.2), cubs[0].goTo(OTTER[0] + 0.9, OTTER[1] + 1.3, direct ? 99 : 2.0), cubs[1].goTo(OTTER[0] + 1.2, OTTER[1] - 0.6, direct ? 99 : 1.9)];
    if (!direct) { waited(2.2); await Promise.race([Promise.all(go), wait(2.4)]); } ripple.rotation.y = Math.atan2(v.eye[0] - OTTER[0], v.eye[2] - OTTER[1]) + 0.5; voice('otter'); }
  if (n === 3) { fam.visible = true; }
  thing[who].look?.(v.eye[0], v.eye[2]);
  says([SAY[n]]); outline(outlineKind[who], outlineAt[who]);
  const sz = who === 'angler' ? 70 : 76;
  target(who, feetOf[who], sz, W.names[who], '', () => greet(who));
  const t = thing[who]; if (who !== 'angler') life.remove(t);
  const hb = who === 'heron' ? hitBox(s, R.group, HERON[0], -0.2, HERON[1], 1.4, 2.4, 1.4, () => ready && step === `s${n + 1}`, () => greet(who))
    : who === 'kingfisher' ? hitBox(s, R.group, POST[0], 0.9, POST[1], 1.4, 1.4, 1.4, () => ready && step === `s${n + 1}`, () => greet(who))
    : who === 'otter' ? hitBox(s, R.group, OTTER[0], -0.4, OTTER[1], 3.0, 1.4, 3.0, () => ready && step === `s${n + 1}`, () => greet(who))
    : hitBox(s, R.group, JA[0], JA[1], JA[2], 1.4, 2.2, 1.4, () => ready && step === `s${n + 1}`, () => greet(who));
  hits.push(hb);
  WHERE[`${who}Body`] = who === 'heron' ? () => [HERON[0], 1.0, HERON[1]] : who === 'kingfisher' ? () => [POST[0], 1.45, POST[1]] : who === 'otter' ? () => [OTTER[0], 0.2, OTTER[1]] : () => [JA[0], JA[1] + 1.2, JA[2]];
  ready = true; firstAct();
  // nobody has to greet: if the child does nothing for a while, the way on still appears
  const me = n; setTimeout(() => { if (stopN === me && step === `s${me + 1}` && !greetedHere) showWay(); }, 9000);
}
let greetedHere = false, wayShown = false, greeting = false, walkWanted = false;
async function greet(who) {
  if (!ready || greeting || step !== `s${stopN + 1}` || WHO[stopN] !== who) return; greeting = true; firstAct();
  untarget(who); beep(700, 0.08); if (!greeted.includes(who)) { greeted.push(who); decide(`greet ${who}`); } greetedHere = true; saveRecord();
  const done = fillOutline(outlineKind[who]);
  if (who === 'heron') await heronSpears(); else if (who === 'kingfisher') await kingfisherDives(); else if (who === 'otter') await otterRolls(); else await anglerLifts();
  await done; chime(); greeting = false;
  if (who !== 'angler') { life.add(thing[who]); showWay();
    // (backlog plan 10.1) a press on "Walk on" during the greeting was kept: the walk begins the moment the greeting ends
    if (walkWanted) { walkWanted = false; walkOn(); } }
  else await handNotebook();
}
function showWay() { if (stopN >= 3 || wayShown) return; wayShown = true; const v = STOP[stopN], nx = STOP[stopN + 1];
  // the plate lies on the bank a little ahead and to the left, the side where the path goes on (north), so that it is always in the picture
  const fl = Math.hypot(v.at[0] - v.eye[0], v.at[2] - v.eye[2]), fx = (v.at[0] - v.eye[0]) / fl, fz = (v.at[2] - v.eye[2]) / fl, d = 2.4;
  const at = [v.eye[0] + d * (0.87 * fx + 0.5 * fz), 0, v.eye[2] + d * (0.87 * fz - 0.5 * fx)]; at[1] = Math.max(gy(at[0], at[2]), -0.3) + 0.03; void nx;
  says([W.walk]); target('feet', () => at, 66, W.walkName, 'feet', walkOn); }
async function walkOn() {
  // (backlog plan 10.1) a press during a greeting is never thrown away: it is remembered, the button shows itself pressed, and a second press adds nothing
  if (ready && stopN < 3 && greeting) { if (!walkWanted) { walkWanted = true; T.feet?.el.classList.add('held'); beep(560, 0.05); } return; }
  if (!ready || stopN >= 3) return; ready = false; counts.moveOn++; beep(560, 0.08); voice('step'); untarget('feet'); untarget(WHO[stopN]);
  for (const k of Object.keys(outlines)) { outlines[k].el.remove(); delete outlines[k]; }
  if (!greeted.includes(WHO[stopN])) life.add(thing[WHO[stopN]]);
  says([]); const a = STOP[stopN], b = STOP[stopN + 1], dur = 4 / (QS.has('again') ? 2 : 1); waited(dur);
  step = 'walk'; const [rx, rz] = b.ranger; const rTo = b.jetty ? [rx, rz] : [rx, rz];
  void rTo; walkRanger(rangerPath(a, b), dur * 0.8);   // (backlog plan 10.2) along a path on land, a little ahead of the family, not straight through the pool
  if (b.jetty) { famOffJetty(); fam.position.set(-20.5, gy(-20.5, 12), 12); fam.rotation.y = -0.6; fam.visible = true; springPlaces(false); }
  // the camera walks: a gentle step in its height, and it turns first towards the way ahead (north), then out over the pool again
  const mid = [(a.eye[0] + b.eye[0]) / 2 - 0.4, 0, (a.eye[2] + b.eye[2]) / 2];
  await tw(dur, (k) => { const e = ease(k), eye = a.eye.map((q, i) => q + (b.eye[i] - q) * e), at = a.at.map((q, i) => q + (b.at[i] - q) * e), turn = Math.sin(k * Math.PI) * 0.75;
    const dx = at[0] - eye[0], dz = at[2] - eye[2], c = Math.cos(-turn), sn = Math.sin(-turn); at[0] = eye[0] + dx * c - dz * sn; at[2] = eye[2] + dx * sn + dz * c;
    eye[1] += Math.abs(Math.sin(k * Math.PI * 5)) * 0.05 * (b.jetty ? 1 - e : 1); s.eye = eye; s.at = at; s.fov = a.fov + (b.fov - a.fov) * e; void mid; });
  if (b.jetty) { ranger.position.set(rx, J.y ?? 0.76, rz); famOnJetty(); }
  walkWanted = false; wayShown = false; greetedHere = false; await atStop(stopN + 1, false);
}

// the family stand on the jetty beside the ranger, beyond the angler, looking back at the child
// (backlog plan 10.2) two of them stood over the water. Now they stand in single file along the deck's middle line (z 9.2), 0.8 apart, feet on the deck,
// the nearest 0.8 behind the ranger (so no closer than 0.6 to the deck's end, and not in her place); any who do not fit stand on the bank at its foot
const FAM_HOME = fam.members ? fam.members.map((m) => m.position.clone()) : [];
function famOffJetty() { (fam.members || []).forEach((m, i) => { m.position.copy(FAM_HOME[i]); }); }
function famOnJetty() { fam.visible = true; fam.position.set(0, 0, 0); fam.rotation.y = 0; fam.updateMatrixWorld(true);
  const y = J.y ?? 0.76, first = Math.min(DECK.x1 - 0.6, STOP[3].ranger[0] - 0.8), foot = [DECK.x0 - 0.8, 9.2];
  (fam.members || []).forEach((m, i) => { let x = first - i * 0.8, z = 9.2, yy = y; if (x < DECK.x0 + 0.4) { x = foot[0] - (i * 0.8 - (first - DECK.x0 - 0.4)); yy = gy(x, z); }
    const w = new THREE.Vector3(x, yy, z); fam.worldToLocal(w); m.position.copy(w); m.rotation.y = Math.atan2(STOP[3].eye[0] - x, STOP[3].eye[2] - z); });
  fam.look(STOP[3].eye[0], STOP[3].eye[2]); }
// on the way to the jetty the animals go back to where they were in the ranger's photograph of last spring
function springPlaces(direct) { const sp = direct ? 99 : 1;
  oldGrey.goTo(SPRING.heron[0], SPRING.heron[1], 1.6 * sp, { y: -0.12 }).then(() => { oldGrey.rotation.y = 2.0; });
  ripple.goTo(SPRING.otter[0], SPRING.otter[1], 2.2 * sp).then(() => { ripple.rotation.y = -2.4; }); cubs[0].goTo(SPRING.otter[0] + 0.9, SPRING.otter[1] + 1.1, 2.2 * sp); cubs[1].goTo(SPRING.otter[0] + 1.1, SPRING.otter[1] - 0.7, 2.2 * sp);
  const from = flash.position.clone(), to = new THREE.Vector3(SPRING.post[0], 1.27, SPRING.post[1]); flash.flying = true;
  tw(direct ? 0.01 : 2.2, (k) => { flash.position.lerpVectors(from, to, ease(k)); flash.position.y += Math.sin(k * Math.PI) * 1.5; flash.rotation.y = Math.atan2(to.x - from.x, to.z - from.z); if (k >= 1) { flash.flying = false; flash.rotation.y = -0.9; } }); }
// ---- the greetings -----------------------------------------------------------------------------------------------------------------------------------------
async function heronSpears() { // a slow step and a croak, then he stabs into the water and comes up with a fish
  await oldGrey.act(); const head = oldGrey.head, neck = head.parent, b0 = oldGrey.body.rotation.x;
  await tw(0.5, (k) => { oldGrey.body.rotation.x = b0 + ease(k) * 0.55; neck.rotation.x = ease(k) * 0.9; });
  const p = new THREE.Vector3(); head.getWorldPosition(p); R.ring(p.x, p.z, 1.2); voice('plop'); bursts.push(P.drops(R.group, p.x, 0.05, p.z, 12, 0.05));
  const f = trout(head, [0, -0.02, 0.32], { turn: Math.PI / 2, scale: 1.6 });
  await tw(0.6, (k) => { oldGrey.body.rotation.x = b0 + (1 - ease(k)) * 0.55; neck.rotation.x = (1 - ease(k)) * 0.9 - 0.2 * Math.sin(k * Math.PI); });
  voice('rise'); await wait(1.3); f.visible = false; head.remove(f); }
async function kingfisherDives() { // he dives, comes up in a burst of drops with a fish, and whistles
  const from = flash.position.clone(), low = new THREE.Vector3(POST[0] - 0.9, -0.25, POST[1] + 0.4); flash.flying = true;
  await tw(0.45, (k) => { flash.position.lerpVectors(from, low, k * k); flash.body.rotation.x = 1.0 * k; });
  R.ring(low.x, low.z, 1.4); voice('plop'); bursts.push(P.drops(R.group, low.x, 0.05, low.z, 18, 0.06));
  const f = trout(flash.head, [0, -0.01, 0.12], { turn: Math.PI / 2, scale: 0.55 });
  await tw(0.7, (k) => { flash.position.lerpVectors(low, from, ease(k)); flash.position.y += Math.sin(k * Math.PI) * 0.6; flash.body.rotation.x = 1.0 * (1 - k) - 0.4 * Math.sin(k * Math.PI); });
  flash.body.rotation.x = 0; flash.flying = false; voice('kingfisher'); await wait(1.4); flash.head.remove(f); }
async function otterRolls() { // Ripple rolls and chirps, and her cubs tumble over her
  const a = ripple.act(), p0 = cubs.map((c) => c.position.clone()), over = ripple.position.clone();
  await tw(1.3, (k) => { cubs.forEach((c, i) => { const q = Math.min(1, Math.max(0, k * 1.4 - i * 0.35)), side = i ? -1 : 1, x = over.x + side * (0.9 - q * 1.8) * 0.8, z = over.z + (i ? -0.5 : 0.5);
    c.position.set(p0[i].x + (x - p0[i].x) * Math.min(1, q * 3), Math.sin(q * Math.PI) * 0.7, p0[i].z + (z - p0[i].z) * Math.min(1, q * 3)); c.body.rotation.z = q * Math.PI * 2 * side; }); });
  cubs.forEach((c) => { c.body.rotation.z = 0; c.position.y = 0; R.ring(c.position.x, c.position.z, 0.8); }); voice('otter'); await a; await wait(0.6); }
async function anglerLifts() { // he raises his hand to his hat and nods, and the float bobs under
  angler.face('smile'); voice('hello'); const arm = angler.arms[0];
  await tw(0.6, (k) => { arm.rotation.x = -ease(k) * 2.5; arm.rotation.z = ease(k) * 0.5; }); angler.nod?.();
  await tw(0.5, (k) => { floatDown = Math.sin(k * Math.PI / 2) * 0.32; }); R.ring(FLOAT[0], FLOAT[1], 1.1); voice('plop');
  await tw(0.7, (k) => { arm.rotation.x = -(1 - ease(k)) * 2.5; arm.rotation.z = (1 - ease(k)) * 0.5; });
  await tw(0.6, (k) => { floatDown = 0.32 * (1 - ease(k)); }); voice('rise'); }

// =====================================================================================================================================================
// The notebook page
// =====================================================================================================================================================
const ICONS = {
  photo: '<rect x="5" y="9" width="30" height="22" rx="3"/><circle cx="20" cy="20" r="6"/><path d="M12 9l3-4h10l3 4"/>',
  book: '<path d="M20 9c-4-3-10-3-14-2v24c4-1 10-1 14 2 4-3 10-3 14-2V7c-4-1-10-1-14 2z"/><path d="M20 9v24"/>',
  next: '<rect x="4" y="12" width="20" height="16" rx="2"/><rect x="16" y="6" width="20" height="16" rx="2"/>',
  dawn: '<path d="M4 28h32"/><path d="M10 28a10 10 0 0 1 20 0"/><path d="M20 8v4M8 14l3 3M32 14l-3 3"/><path d="M8 33h6M18 33h6M28 33h4"/>',
  postcard: '<rect x="4" y="9" width="32" height="22" rx="2"/><path d="M22 13v14M26 15h6M26 19h6M8 24c3-6 6-6 10 0"/>',
  paw: '<ellipse cx="20" cy="25" rx="7" ry="6"/><circle cx="11" cy="15" r="3"/><circle cx="17" cy="11" r="3"/><circle cx="23" cy="11" r="3"/><circle cx="29" cy="15" r="3"/>',
  tube: '<path d="M15 4h10M16 4v24a4 4 0 0 0 8 0V4"/><path d="M16 18h8"/>',
  buoy: '<path d="M20 4v10"/><rect x="13" y="14" width="14" height="12" rx="3"/><path d="M6 30c4-3 8-3 12 0s8 3 12 0"/><circle cx="20" cy="33" r="3"/>',
  drone: '<rect x="14" y="16" width="12" height="7" rx="2"/><path d="M6 12h10M24 12h10M11 12v4M29 12v4"/><path d="M20 23v5"/>',
  pole: '<path d="M26 4L14 34"/><path d="M4 30c4-3 8-3 12 0s8 3 12 0 6-2 8-1"/>',
  board: '<rect x="5" y="6" width="30" height="26" rx="2"/><path d="M11 13h8M11 19h12M11 25h6"/><circle cx="29" cy="12" r="2"/>',
  trusted: '<circle cx="20" cy="20" r="15"/><path d="M12 20l6 6 11-12"/>',
  questioned: '<circle cx="17" cy="17" r="10"/><path d="M24.5 24.5L34 34"/><path d="M14 14c0-3 6-3 6 0 0 2-3 2-3 5M17 22v.5"/>',
  not: '<circle cx="20" cy="20" r="15"/><path d="M13 13l14 14M27 13L13 27"/>',
};
const svg = (k, cls = '') => `<svg class="${cls}" viewBox="0 0 40 40" aria-hidden="true">${ICONS[k]}</svg>`;
const book = document.createElement('div'); book.id = 'book'; book.hidden = true; document.querySelector('.app').append(book);
let held = null, drag = null;
const slipHTML = (id, small) => { const sl = SLIPS[id]; return `<span class="grip" aria-hidden="true"></span><span class="slw"><b>${esc(sl.who)}:</b> ${esc(sl.words)}${sl.lamps ? ` <span class="lamps">${sureHTML(sl.lamps)}</span>` : ''}</span>`; };
function drawBook() {
  const full = pageFull();
  book.innerHTML = `<div class="cover"><div class="head"><span class="ttl">${esc(W.notebook)}</span><p class="fsay" id="fsay"></p><div class="foot" id="bookFoot"></div></div>
    <div class="pages"><div class="pg left" id="left"></div><div class="spine"></div><div class="pg rightp" id="spaces"></div></div></div>`;
  const left = $('left'), sp = $('spaces'); book.classList.toggle('full', full && !rowsBack);
  // when the page is full, Florence's reading takes the left page (it is too long for the head on a small screen); a click on an answer's glued evidence
  // brings that answer's evidence back to change it
  if (full && !rowsBack) { left.classList.add('reading'); left.innerHTML = `<div class="readback">${ORDER.map((id) => `<p>${esc(sentenceFor(id))}</p>`).join('')}</div>`; }
  else for (const id of ORDER) { const row = document.createElement('div'); row.className = 'row'; row.dataset.slip = id; const p = pageNow[id];
    if (!p.space) { const sl = document.createElement('div'); sl.className = `slip${held === id ? ' held' : ''}`; sl.dataset.slip = id; sl.innerHTML = slipHTML(id); sl.setAttribute('role', 'button'); sl.setAttribute('aria-label', `${SLIPS[id].who}: ${SLIPS[id].words}`); hookSlip(sl, id); row.append(sl); }
    else { row.classList.add('ev'); const tag = document.createElement('div'); tag.className = 'evfor'; tag.innerHTML = `<b>${esc(SLIPS[id].name)}</b>`; row.append(tag);
      const list = document.createElement('div'); list.className = 'cards';
      if (!EVID[id].length) { list.innerHTML = `<p class="none">${esc(W.none)}${id === 'pike' && !sawJetty ? ` <span>${esc(W.notLooked)}</span>` : ''}</p>`; }
      for (const e of EVID[id]) { const c = document.createElement('button'); c.className = `card${p.evidence === e.key ? ' chosen' : ''}`; c.dataset.slip = id; c.dataset.key = e.key; c.innerHTML = `${svg(e.pic)}<span>${esc(e.text)}</span>`;
        c.onclick = (ev) => { ev.stopPropagation(); glue(id, e.key); }; list.append(c); }
      row.append(list); }
    left.append(row); }
  for (const sid of SPACE_IDS) { const col = document.createElement('div'); col.className = `space${held || drag ? ' open' : ''}`; col.dataset.space = sid; col.setAttribute('role', 'button'); col.setAttribute('aria-label', W.spaces[sid]);
    col.innerHTML = `<div class="sh">${svg(sid, 'big')}<span>${esc(W.spaces[sid])}</span></div><div class="zone"></div>`;
    const zone = col.querySelector('.zone');
    for (const id of ORDER.filter((x) => pageNow[x].space === sid)) { const it = document.createElement('div'); it.className = 'placed'; const sl = document.createElement('div'); sl.className = `slip small${held === id ? ' held' : ''}`; sl.dataset.slip = id; sl.innerHTML = slipHTML(id, true); hookSlip(sl, id); it.append(sl);
      const e = EVID[id].find((x) => x.key === pageNow[id].evidence); if (e) { const g = document.createElement('div'); g.className = 'glued'; g.innerHTML = `${svg(e.pic)}<span>${esc(e.text)}</span>`; it.append(g);
        g.onclick = (ev) => { ev.stopPropagation(); if (step !== 'book' || !full) return; rowsBack = true; beep(480, 0.06); voice('rustle'); drawBook(); }; }
      else if (!EVID[id].length) { const g = document.createElement('div'); g.className = 'glued none'; g.textContent = W.none; it.append(g); }
      zone.append(it); }
    col.onclick = () => { if (held) put(held, sid); }; sp.append(col); }
  $('fsay').textContent = bookSay();
  if (full && step === 'book') { const b = btn(W.questions, 'sun', toQuestions); $('bookFoot').append(b); }
  layoutBook();
}
let bookSayNow = W.page;
const bookSay = () => (pageFull() ? (rowsBack ? W.decide : '') : bookSayNow);
function layoutBook() { if (book.hidden) return; const vr = $('view').getBoundingClientRect(), flo = $('flo').getBoundingClientRect(), app = document.querySelector('.app').getBoundingClientRect();
  const top = vr.bottom - vr.height / 3; book.style.left = `${Math.round(flo.right + 6 - app.left)}px`; book.style.top = `${Math.round(top - app.top)}px`; book.style.right = '10px'; book.style.bottom = '8px'; }
addEventListener('resize', layoutBook);
function hookSlip(el, id) {
  el.addEventListener('pointerdown', (e) => { if (step !== 'book' || e.button !== 0) return; e.preventDefault(); const r = el.getBoundingClientRect();
    drag = { id, x0: e.clientX, y0: e.clientY, dx: e.clientX - r.left, dy: e.clientY - r.top, w: r.width, moved: false, ghost: null, el }; el.setPointerCapture?.(e.pointerId); });
  el.addEventListener('pointermove', (e) => { if (!drag || drag.id !== id) return; if (!drag.moved && Math.hypot(e.clientX - drag.x0, e.clientY - drag.y0) < 7) return;
    if (!drag.moved) { drag.moved = true; held = null; const g = el.cloneNode(true); g.classList.add('ghost'); g.style.width = `${drag.w}px`; document.body.append(g); drag.ghost = g; el.classList.add('lifted'); book.querySelectorAll('.space').forEach((s2) => s2.classList.add('open')); voice('rustle'); }
    drag.ghost.style.left = `${e.clientX - drag.dx}px`; drag.ghost.style.top = `${e.clientY - drag.dy}px`; const sp = spaceNear(e.clientX, e.clientY); book.querySelectorAll('.space').forEach((s2) => s2.classList.toggle('hot', s2 === sp)); });
  el.addEventListener('pointerup', (e) => { if (!drag || drag.id !== id) return; const d = drag; drag = null;
    if (!d.moved) { held = held === id ? null : id; beep(held ? 620 : 480, 0.06); voice('rustle'); drawBook(); return; }
    d.ghost.remove(); const sp = spaceNear(e.clientX, e.clientY); if (sp) put(id, sp.dataset.space); else { beep(330, 0.08); held = null; drawBook(); } });
  el.addEventListener('pointercancel', () => { if (drag?.ghost) drag.ghost.remove(); drag = null; drawBook(); });
}
// the space under the pointer, or the nearest within 60 pixels
function spaceNear(x, y) { let best = null, bd = 61; book.querySelectorAll('.space').forEach((s2) => { const r = s2.getBoundingClientRect(), dx = Math.max(r.left - x, 0, x - r.right), dy = Math.max(r.top - y, 0, y - r.bottom), d = Math.hypot(dx, dy); if (d < bd) { bd = d; best = s2; } }); return best; }
function put(id, sid) { if (step !== 'book') return; const p = pageNow[id], first = !p.space; held = null; if (p.space === sid) { drawBook(); return; }
  p.space = sid; if (first) decide(`place ${id}`); beep(520 + ORDER.indexOf(id) * 90, 0.09); voice('pin');
  bookSayNow = EVID[id].length && !p.evidence ? W.decide : bookSayNow === W.decide && ORDER.some((x) => pageNow[x].space && !pageNow[x].evidence && EVID[x].length) ? W.decide : W.page;
  if (EVID[id].length && !p.evidence) bookSayNow = W.decide;
  saveRecord(); drawBook(); }
function glue(id, key) { if (step !== 'book') return; const p = pageNow[id]; if (!p.evidence) decide(`evidence ${id}`); p.evidence = key; beep(760, 0.06); voice('chink');
  bookSayNow = ORDER.some((x) => pageNow[x].space && !pageNow[x].evidence && EVID[x].length) ? W.decide : W.page; rowsBack = false; saveRecord(); drawBook(); if (pageFull()) chime(); }
document.addEventListener('click', (e) => { if (step === 'book' && held && !e.target.closest('.slip, .space')) { held = null; drawBook(); } });

async function handNotebook() {
  step = 'hand'; ready = false; says([backWords()]); waited(3.2);
  await wait(1.6); faceRanger(STOP[3]); handBook.visible = true; voice('rustle');
  await tw(0.8, (k) => { ranger.arms[1].rotation.x = -ease(k) * 1.3; }); await wait(0.6);
  handBook.visible = false; ranger.arms[1].rotation.x = 0; openSpread();
}
// ---- the Mission Debrief, Florence's three questions (DEBRIEF-AND-QUIZ.md, game 5): the notebook opens first at the debrief, then at the page ----
initDebrief({ into: $('view'), say: says, tray: (els) => setActs(els), note: () => beep(560, 0.09), ding: chime,
  button: (label, kind, fn) => btn(label, kind === 'sun' ? 'sun' : '', () => { if (label !== 'Try again') counts.moveOn++; fn(); }) });
document.addEventListener('click', (e) => { if (e.target.closest('.dq-ans:not(:disabled)')) decide('answer a question'); }, true);
function openSpread() { step = 'debrief'; ready = true; voice('rustle');
  showDebrief({ rec: readRecord(), colour: COL, shapes: SHAPES, found: foundMissing, back: backWords(), onNext: () => { voice('rustle'); openBook(); } }); }
const quizMoves = {
  q1: () => { for (let i = 0; i < 3; i++) setTimeout(() => R.ring(FLOAT[0] + 1.5 - i * 0.6, FLOAT[1] + 2.4 + i * 0.4, 0.7 + i * 0.2), i * 260); voice('rise'); },   // a trout rises: what was really in the water
  q2: () => { kingfisherDives(); },
  q3: () => { otterRolls(); } };
async function toQuestions(ev, from = 1) {
  if (step !== 'book' || !pageFull()) return; if (SEG === 'debrief') tell('debriefed'); step = 'quiz'; ready = true; closed = true; if (from === 1) counts.moveOn++; saveRecord(); beep(600, 0.1); voice('rustle');
  if (from === 1) await Promise.all([classDone(book, 'shut'), wait(0.8)]); else { book.classList.add('shut'); await wait(0.01); } /* (8 Dec 2026) the book has closed before it goes */ book.hidden = true; document.body.classList.remove('booking');
  const pike = pageNow.pike, e = pike && EVID.pike.find((x) => x.key === pike.evidence);
  quiz = await askQuestions({ rec: readRecord(), colour: COL, pageEvidence: e ? e.text : null, moves: quizMoves, from, onAnswer: (a) => { quiz = a; saveRecord(); } });
  saveRecord(); if (!quiz.includes('skipped')) await wait(1.6);
  // in the piece ?seg=debrief Florence's present sentence stays, with one button that ends the piece
  if (SEG === 'debrief') { step = 'asked'; ready = true; const go = btn(W.goOn, 'sun', () => { if (step !== 'asked') return; step = 'done'; go.disabled = true; counts.moveOn++; beep(660, 0.1); tell('asked'); }); setActs([go]); return; }
  await lastPicture(false); }
function openBook() { step = 'book'; ready = true; says([]); book.hidden = false; book.classList.remove('shut'); requestAnimationFrame(() => book.classList.add('open'));
  document.body.classList.add('booking'); voice('rustle'); drawBook(); }

// =====================================================================================================================================================
// The last picture: the notebook on the shelf in the Hide, then the camera rises once over the living river and looks north
// =====================================================================================================================================================
const veil = $('veil');
async function lastPicture(direct) {
  step = 'shelf'; ready = false; says([]); setActs([]); for (const k of Object.keys(T)) untarget(k);
  if (!direct) await Promise.all([classDone(veil, 'on'), wait(0.7)]);   // (8 Dec 2026) the veil covers the picture fully before the view changes under it
  // the ranger stands inside the Hide at the open window and lays the notebook on the shelf beside the field guide
  // seen from inside the Hide: the ranger at the open window, the morning light beyond it, and the shelf with the field guide
  const IN = H.inside || { x0: SHELF.x - 3, z1: SHELF.z + 3 };
  H.shutter.set(1); ranger.position.set(SHELF.x - 0.95, H.floor, SHELF.z - 0.75); ranger.rotation.y = Math.PI / 2 - 0.5; fam.visible = false;
  const VIEW = { eye: [IN.x0 + 0.45, H.floor + 1.45, Math.min(IN.z1 - 0.3, SHELF.z + 2.6)], at: [SHELF.x - 0.15, SHELF.y + 0.25, SHELF.z - 0.35], fov: 56 }; setView(VIEW); light([SHELF.x, SHELF.z]);
  ranger.rotation.y = Math.atan2(VIEW.eye[0] - ranger.position.x, VIEW.eye[2] - ranger.position.z) + 0.85; ranger.face?.('smile');   // three-quarters towards us, turned to the shelf
  veil.classList.remove('on'); handBook.visible = true; ranger.arms[1].rotation.x = -1.2; await wait(direct ? 0.05 : 0.8);
  const from = new THREE.Vector3(); handBook.getWorldPosition(from); handBook.visible = false; shelfBook.visible = true; const to = shelfBook.position.clone();
  await tw(direct ? 0.01 : 0.7, (k) => { shelfBook.position.lerpVectors(from, to, ease(k)); }); voice('creak'); ranger.arms[1].rotation.x = 0; waited(5);
  await wait(direct ? 0.05 : 1.0);
  // the rise: slowly, once, up over the pool, turning to look north up the whole river to Eco Town
  step = 'rise'; const A = { eye: [...s.eye], at: [...s.at], fov: s.fov }, B = { eye: [-6, 34, 46], at: [-14, -2, -96], fov: 52 };
  ambience('dawn-bright', 'map', { weed: false });
  says([W.last]); waited(8.8);   // from Florence's thanks to the end button: the shelf and the rise, the longest stretch without something to do (see NOTES.md)
  await tw(direct ? 0.01 : 4.0, (k) => { const e = ease(k); s.eye = A.eye.map((q, i) => q + (B.eye[i] - q) * e); s.at = A.at.map((q, i) => q + (B.at[i] - q) * e); s.fov = A.fov + (B.fov - A.fov) * e; s.eye[1] += Math.sin(k * Math.PI) * 4; light([s.at[0] * 0.3 + s.eye[0] * 0.7, s.at[2] * 0.3 + s.eye[2] * 0.7]); });
  step = 'last'; jingle(); bright(); says([W.last, W.power]); WHERE.power = () => [-175, 70, -300];
  tell('end'); showEnd(); }
function showEnd() { step = 'end'; ready = true;
  const go = btn(FRAMED && NEXT ? NEXT : W.map, 'sun', goOn), els = [go]; if (!FRAMED) els.push(btn(W.again, '', () => { location.href = location.pathname + (QS.has('ready') ? '?ready' : ''); }));
  setActs(els); }
let goneOn = false;
function goOn() { if (step !== 'end' || goneOn) return; goneOn = true; counts.moveOn++; beep(660, 0.1); setActs([]); step = 'done'; tell('next'); }

// =====================================================================================================================================================
// Start
// =====================================================================================================================================================
setView(STOP[0]); setScene(s); start();
requestAnimationFrame(() => requestAnimationFrame(() => veil.classList.remove('on', 'first')));
const fillSample = () => { const plan = { trout: ['trusted', 'visit'], otter: ['questioned', 'guide'], pike: ['not', 'visit'] };
  for (const id of ORDER) { const [sp, ev] = plan[id] || ['questioned', null]; pageNow[id].space = sp; pageNow[id].evidence = EVID[id].find((e) => e.key === ev)?.key || EVID[id][0]?.key || null; } };
// the child's own page, from the record. If something is missing from it, the notebook stays open and the child finishes it before the questions
const fillSaved = () => { const d = REC.dawn || {}; if (Array.isArray(d.greeted)) greeted = [...d.greeted];
  for (const k of Array.isArray(d.slips) ? d.slips : []) { if (!k || !pageNow[k.id] || !SPACE_IDS.includes(k.space)) continue; pageNow[k.id].space = k.space; pageNow[k.id].evidence = EVID[k.id].find((e) => e.key === k.evidence)?.key || null; } };
(async () => {
  if (SEG === 'farewell') { await lastPicture(false); return; }
  if (!AT || AT === 's1') await atStop(0, true);
  else if (['s2', 's3', 's4'].includes(AT)) { const n = Number(AT[1]) - 1; if (n === 3) { famOnJetty(); springPlaces(true); } await atStop(n, true); }
  else if (['book', 'full', 'debrief', 'q1', 'q2', 'q3'].includes(AT)) { stopN = 3; setView(STOP[3]); const [rx, rz] = STOP[3].ranger; ranger.position.set(rx, J.y ?? 0.76, rz); famOnJetty(); springPlaces(true); faceRanger(STOP[3]); light([-10, 15]);
    if (AT === 'debrief') openSpread();
    else { if (SEG) fillSaved(); else if (AT !== 'book') fillSample(); openBook(); if (AT[0] === 'q' && pageFull()) await toQuestions(null, Number(AT[1])); } }
  else if (AT === 'last' || AT === 'shelf') { fillSample(); closed = true; saveRecord(); await lastPicture(AT === 'last'); }
})();
