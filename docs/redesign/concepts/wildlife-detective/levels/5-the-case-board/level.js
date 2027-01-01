// Step 5 of Wildlife Detective: The Case Board. Built from BRIEF.md in this folder, on the shared reserve (../../reserve/) and the level kit.
// In the evening, inside the Ranger Station with everyone gathered, the child pins their own evidence cards under three theories with string,
// weighs the theories on their cords, stamps one machine answer as not trusted with the card that shows why, pins the most likely cause, and
// presents the case to the people in the room. Florence is never wrong: the guesses belong to Spotter, the Tracker and Buoy 3.
// Every word on the screen is a placeholder from the brief; the few the brief did not give are listed in QUESTIONS.md.
import { $, ui, btn, says, setPlace, esc, setTray } from '../../../level-kit/shell.js';
import { THREE, newScene, setScene, start, QS, SPEED, cam, view, tw, wait, ease } from '../../../level-kit/stage.js';
import { beep, chime, jingle } from '../../../level-kit/sound.js';
import { buildReserve, reserveLook, applyLook } from '../../reserve/reserve.js';
import { alive } from '../../reserve/alive.js';
import { ambience, voice } from '../../reserve/reserve-sound.js';
import { MINE, GUESS, sureHTML } from '../../reserve/machines.js';
import { makePictures } from './pics.js';
import { findings, checks, WEIGHS, weighsOf, ASK_ORDER, reasonFor as reasonLine, pinStands, alsoFits, weighBoard, bothLine, LEVEL_IDS } from '../../reserve/findings.js';
import { pages, point, ghost as showHand } from '../../../instruct/instruct.js';
import { glass as discGlass, found as discFound } from '../../../discovery/discovery.js';
import { DISCOVERIES } from '../../reserve/discoveries.js';
import { speakable } from '../../../explorer/speak.js';
import { bright, heldBreath } from '../../reserve/engage.js';
import { B, openReport, foldedReport } from './report.js';   // the case report (../../game/PART-2-PLAN.md section 5)

const PART = '5-the-case-board', KEY = 'wildlife.v1', AT = QS.get('at'), NEXT = QS.get('next');
const FRAMED = (() => { try { return window.parent !== window; } catch (e) { return true; } })();
const tell = (what) => { try { if (FRAMED) window.parent.postMessage({ wildlife: what, part: PART }, '*'); } catch (e) { /* played by itself */ } };
setPlace({ number: 5, town: 'Wildlife Detective,', level: 'The Case Board' });

// ---- the record -------------------------------------------------------------------------------------------------------------------------------
const readRecord = () => { try { const r = JSON.parse(localStorage.getItem(KEY)); return r && typeof r === 'object' && !Array.isArray(r) ? r : {}; } catch (e) { return {}; } };
const writePart = (part, value) => { try { localStorage.setItem(KEY, JSON.stringify({ ...readRecord(), [part]: value })); } catch (e) { /* the level still plays without the record */ } };
// ?ready: the ready-made record of the levels before this one (their sample paths), for the parts that are not there yet
if (QS.has('ready')) { try { const r = readRecord(); localStorage.setItem(KEY, JSON.stringify({ colour: 'turquoise', quiet: ['kingfisher', 'fish', 'dragonfly', 'otter', 'heron'],
  cameras: { photos: [{ n: 2, answer: 'else', choice: 'mink', visited: true, truth: 'mink' }, { n: 3, answer: 'agree', visited: true, truth: 'branch' }], visited: ['jetty', 'footbridge', 'riffle', 'reedbeds', 'bank'] },
  ripple: { fork: 'guess', footbridge: 'signs', answer: 'food', journeys: 1 },
  water: { sampled: ['S1', 'S2', 'S4', 'S5', 'S3'], untested: ['S6'], buoy3: { askedAgain: 2, secondSample: false, lifted: true }, trust: 'samples', rounds: 1 },
  picture: { label: 'Carpet weed on water', lit: 4 }, ...r })); } catch (e) { /* none */ } }
const REC = readRecord();
const COLOUR = MINE[REC.colour] ? REC.colour : 'turquoise', COL = MINE[COLOUR];
document.documentElement.style.setProperty('--mine', COL); document.documentElement.style.setProperty('--guess', GUESS);
// what the child found in the earlier levels: the shared reserve/findings.js reads the record (backlog plan 8.1); meadow is this level's own
const FOUND = { ...checks(REC), meadow: !!(REC.picture && REC.picture.label === 'Meadow grass') };

// ---- the words of the brief, word for word (the ones marked * are this builder's placeholders, listed in QUESTIONS.md) --------------------------
const W = {
  start: "We have four kinds of evidence and three theories. Take a card and pin it under the theory it tells us about. Pin it on 'Fits' or on 'Does not fit'.",
  meadow: 'The ranger pushed a pole through the green patch and found water under it. She calls the plant carpet weed.',
  ranger: 'Take your time. Everyone here saw a piece of this.',
  weigh: 'Weigh the theories', weighAgain: 'Weigh again', yes: 'Move it', no: 'Leave it',   // (backlog B7)
  moveIt: 'Move the card, then weigh the theories.',                                                                                // *
  changed: 'The board has changed since you weighed it. Weigh again to see the theories move.',                                       // *
  stampSay: 'Five answers came from machines. Which one do you not trust? Stamp it, and then click the card that shows why.',
  whySay: 'Click the card that shows why.',                                                                                           // *
  wrong: 'That card does not tell us about this answer. Try another card.',
  never: 'We never checked this one, so we have no evidence against it. You can stamp another, or go back to the Hide and look.',
  pinSay: "Which theory is the most likely cause? Pin your detective's pin on it.",
  present: 'Present the case', rangerYes: 'That is a case. Tomorrow evening we act on it.',
  rangerNo: (pin, high) => `Your pin is on the ${pin}, and your own board holds the ${high} higher. A detective follows the evidence. You can move the pin, or we can act on your theory tomorrow and see.`,
  movePin: 'Move my pin', map: 'Go to the reserve map', back: 'Back to the board',                                                    // * (the last)
  // (backlog plan 8, the writer's B1 to B5 and K7)
  dotted: 'The violet dotted slips are the machines’ answers.',   // (backlog plan 12.5) WORDS-BACKLOG.md E2, on the first page after the cards arrive
  told: ['These are your findings. These are the three theories about what is wrong with the river.', 'Pin a card under a theory. Use the strip that says “Fits”, or the strip that says “Does not fit”.', 'When your cards are pinned, press “Weigh the theories” to see how the board stands.'],
  check: 'Go and check', change: 'Change my board', close: 'Close', nextW: 'Next',
  fits: 'Fits', not: 'Does not fit', stampPrint: 'Not trusted', lift: 'Lift off', stamp: 'The stamp', pin: 'Your pin',               // * (the last three)
};
const NUMW = ['no', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'], cap1 = (t) => t[0].toUpperCase() + t.slice(1);
const THEORIES = [
  { id: 'hunter', text: 'A hunter is eating the fish.', name: 'hunter' },
  { id: 'pipe', text: 'The Old Pipe is making the water dirty.', name: 'pipe' },
  { id: 'weed', text: 'Carpet weed has covered Kingfisher Pool.', name: 'carpet weed' },
];
const TH = Object.fromEntries(THEORIES.map((t) => [t.id, t]));
// the ten evidence cards are the child's own findings (backlog plan 8.1): reserve/findings.js gives each in its found or its open form, in the order of
// the chain. CARD_LIST is that order (the tray and the arrival); CARDS[n] is card n.
const CARD_LIST = findings(REC), CARDS = [null]; for (const c of CARD_LIST) CARDS[c.n] = c;
const FIT_ORDER = [6, 8, 5, 9, 10, 1, 2, 3, 4, 7];
// the five machine answers on the violet clip
const SLIPS = [
  { id: 'pike', who: 'Spotter', text: 'Pike.', lamps: 5, quote: "Spotter's 'Pike. Very sure.'" },
  { id: 'tracker', who: 'The Tracker', text: 'Ripple will swim to Kingfisher Pool.', lamps: 5, quote: "the Tracker's 'Ripple will swim to Kingfisher Pool. Very sure.'" },
  { id: 'buoy', who: 'Buoy 3', text: 'Oxygen good.', lamps: 0, quote: "Buoy 3's 'Oxygen good.'" },
  { id: 'meadow', who: 'Spotter', text: 'Meadow grass.', lamps: 5, quote: "Spotter's 'Meadow grass. Very sure.'" },
  { id: 'report', who: "Spotter's weekly report", text: 'The most likely cause is a pike eating the fish.', lamps: 5, quote: "Spotter's weekly report" },
];
const SL = Object.fromEntries(SLIPS.map((s) => [s.id, s]));

// ---- the counts (DIRECTION.md section 11) ------------------------------------------------------------------------------------------------------
const counts = { moveOn: 0, decisions: 0, longestWait: 0, firstAction: null }, moveKinds = new Set(), decisionLog = [];
const moved = (kind) => { if (!moveKinds.has(kind)) { moveKinds.add(kind); counts.moveOn = moveKinds.size; } };
const decide = (what) => { counts.decisions++; decisionLog.push(what); };
const waited = (sec) => { counts.longestWait = Math.max(counts.longestWait, Math.round(sec * 10) / 10); };

// ---- the state of the child's board -----------------------------------------------------------------------------------------------------------
const pins = {};              // card number -> { theory, strip: 'fits' | 'not' }
let pinOrder = [];            // card numbers in the order they were pinned
const stamps = {};            // slip id -> { reason: card number | null }
let pinTheory = null, asked = null, looked = false, weighs = 0, shown = { hunter: 0, pipe: 0, weed: 0 }, weighed = null, dirty = false, marks = [];
let step = 'loading', ready = false, reasonFor = null, held = null, presented = 0, tries = 0, endSent = false, mapPressed = false;
let report = null, folded = null;   // the case report: { seen: a card's number, sentBack, done }; it is written into the record when it is done, and moving the pin keeps it
const pinnedCount = () => Object.keys(pins).length;
// The one function from which the heights, the step markers, Florence's sentences, the highest theory and the case are all computed
// (backlog plan 8.3) the heights come from the shared table: a pin that agrees with it adds the card's whole row, so a card that fits two theories
// counts for both; a pin on a theory the card says nothing about weighs nothing; a pin against the table counts as the child pinned it
function boardNow() { const own = {}; for (const n of pinOrder) if (pins[n]) own[n] = pins[n]; const b = weighBoard(own, CARDS);
  for (const t of THEORIES) b[t.id].cards = b[t.id].cards.filter((c) => c.dir).sort((a, c) => pinOrder.indexOf(a.n) - pinOrder.indexOf(c.n)); return b; }
const highest = (b) => { const top = Math.max(...THEORIES.map((t) => b[t.id].net)); return THEORIES.filter((t) => b[t.id].net === top).map((t) => t.id); };
const cardsWord = (k) => `${NUMW[k] || k} card${k === 1 ? '' : 's'}`;
// what Florence says after weighing: from the weighed board, highest first
function boardWords(b) { const order = [...THEORIES].sort((a, c) => b[c.id].net - b[a.id].net), out = [];
  order.forEach((t, i) => { const x = b[t.id], head = i === 0 ? `On your board, the ${t.name} theory` : `The ${t.name} theory`;
    if (!x.up && !x.down) out.push(i === 0 ? `On your board, no card is pinned under the ${t.name} theory.` : `No card is pinned under the ${t.name} theory.`);
    else if (x.up && x.down) out.push(`${head} is held up by ${cardsWord(x.up)} and let down by ${NUMW[x.down] || x.down}.`);
    else if (x.up) out.push(`${head} is held up by ${cardsWord(x.up)}.`); else out.push(`${head} is let down by ${cardsWord(x.down)}.`); });
  return out.join(' '); }
// (backlog plan 8.3, item 4) at the weighing Florence asks about at most two pins that go against the table, in the fixed order of ASK_ORDER
let askedCards = [];
const standOf = (n) => (pins[n] ? pinStands(CARDS[n], pins[n].theory, pins[n].strip) : null);
function contradiction() { if (askedCards.length >= 2) return null; return ASK_ORDER.find((n) => standOf(n) === 'against' && !askedCards.includes(n)) || null; }
const askWords = (n) => `Look at this card again. ${reasonLine(CARDS[n], pins[n].theory)} Do you want to move it?`;   // (backlog B7)
// whether a card is a reason that holds for not trusting a machine's answer (the brief's fixed list)
function reasonHolds(slip, n) { const c = CARDS[n];
  if (slip === 'pike') return n === 3 && weighsOf(c).hunter < 0;
  if (slip === 'tracker') return n === 5; if (slip === 'buoy') return n === 6 || n === 8; if (slip === 'meadow') return n === 9;
  // (backlog plan 8.3, item 6) the report: card 3 found, or a card that the table says fits another theory, pinned so, on a theory now above the hunter
  if (slip === 'report') { if (n === 3 && weighsOf(c).hunter < 0) return true; const p = pins[n], b = weighed || boardNow(); return !!(p && p.strip === 'fits' && p.theory !== 'hunter' && standOf(n) === 'agree' && (WEIGHS[n] || {})[p.theory] > 0 && b[p.theory].net > b.hunter.net); }
  return false; }
const anyReason = (slip) => CARD_LIST.some((c) => reasonHolds(slip, c.n));
const validStamps = () => Object.entries(stamps).filter(([, v]) => v.reason != null);
// the case that is read out, built from the board
function caseWords() { const b = weighed || boardNow(), t = TH[pinTheory], fits = FIT_ORDER.filter((n) => pins[n] && pins[n].theory === pinTheory && pins[n].strip === 'fits').map((n) => CARDS[n].fit);
  const list = fits.length > 1 ? `${fits.slice(0, -1).join(', ')}, and ${fits[fits.length - 1]}` : fits[0];
  const out = [`We think that ${t.text[0].toLowerCase()}${t.text.slice(1)}`, fits.length ? `${cap1(cardsWord(fits.length))} fit${fits.length === 1 ? 's' : ''}: ${list}.` : 'No card fits it yet.'];   // * the second is mine
  for (const [id, v] of Object.entries(stamps)) out.push(v.reason != null ? `We did not trust ${SL[id].quote}, because ${CARDS[v.reason].fit}.` : `We did not trust ${SL[id].quote}, but we have no evidence against it yet.`);   // * the second is mine
  void b; return out.join(' '); }
function saveRecord() { const b = weighed || boardNow();
  writePart('board', { pins: Object.fromEntries(Object.entries(pins).map(([n, p]) => [n, { ...p }])), order: [...pinOrder], tray: CARD_LIST.filter((c) => !pins[c.n]).map((c) => c.n),
    cards: Object.fromEntries(CARD_LIST.map((c) => [c.n, c.text])), asked: asked ? { ...asked } : null, askedCards: [...askedCards], looked, weighs, heights: Object.fromEntries(THEORIES.map((t) => [t.id, b[t.id].net])),
    stamps: Object.entries(stamps).map(([slip, v]) => ({ slip, reason: v.reason, words: SL[slip].who + ': ' + SL[slip].text })), pinned: pinTheory, presented: presented > 0, highest: highest(b), tries, ...(report && report.done ? { report: { seen: report.seen, sentBack: report.sentBack, done: true } } : {}) }); }

// =====================================================================================================================================================
// The room: the inside of the Ranger Station at 19:30, the cork board on the long wall, the people at both sides of it
// =====================================================================================================================================================
const LOOK = reserveLook('evening-indoors');
const s = newScene(60); s.still = true; cam.near = 0.15; s.bloom = 0.7;
const R = buildReserve(s, { weed: 'today', cleared: 'all', life: 'quiet', people: { ranger: 'roomA', angler: 'roomB', scientist: 'roomC', family: 'roomD' } });
const ST = R.buildings.station, RM = ST.room, F = RM.floor, CX = ST.x, WZ = RM.longWall.z;
ST.inside(true); applyLook(s, LOOK, { centre: [CX, WZ + 3], half: 30 });
const room = new THREE.Group(); s.scene.add(room);
const lam = (c, o = {}) => new THREE.MeshLambertMaterial({ color: c, ...o });
const boxM = (w, h, d, mat, x, y, z, parent = room) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat); m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true; parent.add(m); return m; };
// a floor of warm boards over the whole room, so that nothing of the land shows through, and a woven rug in front of the board
{ const c = document.createElement('canvas'); c.width = 512; c.height = 512; const x = c.getContext('2d');
  for (let i = 0; i < 16; i++) { x.fillStyle = ['#8e6a48', '#9a7550', '#86633f', '#a07a54'][i % 4]; x.fillRect(0, i * 32, 512, 32); x.fillStyle = 'rgba(40,24,10,0.35)'; x.fillRect(0, i * 32, 512, 2); x.fillRect((i * 173) % 512, i * 32, 2, 32); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(3, 2);
  boxM(RM.x1 - RM.x0, 0.04, RM.z1 - RM.z0, lam('#ffffff', { map: t }), (RM.x0 + RM.x1) / 2, F + 0.0, (RM.z0 + RM.z1) / 2);
  const r = document.createElement('canvas'); r.width = 256; r.height = 128; const y = r.getContext('2d'); y.fillStyle = '#7a3b2e'; y.fillRect(0, 0, 256, 128);
  ['#a85a3a', '#3f5a48', '#d9b98a', '#3f5a48', '#a85a3a'].forEach((col, i) => { y.fillStyle = col; y.fillRect(0, 14 + i * 22, 256, 10); }); y.fillStyle = '#5a2a20'; for (let i = 0; i < 32; i++) y.fillRect(i * 8, 0, 3, 8), y.fillRect(i * 8, 120, 3, 8);
  const rt = new THREE.CanvasTexture(r); rt.colorSpace = THREE.SRGBColorSpace; boxM(4.6, 0.02, 2.2, lam('#ffffff', { map: rt }), CX, F + 0.03, WZ + 2.4); }
// the great cork board: cork in a timber frame, sized every time the window changes so that it fills 70 per cent of the picture's width
// (6 m wide on a wide screen; on a squarer screen such as 1024 by 768 the board is narrower, so that it can be taller under the low ceiling)
let BW = 6; const BZ = WZ + 0.06;
const corkTex = (() => { const c = document.createElement('canvas'); c.width = 512; c.height = 256; const x = c.getContext('2d'); x.fillStyle = '#b98a5a'; x.fillRect(0, 0, 512, 256);
  for (let i = 0; i < 5200; i++) { const r = Math.random(); x.fillStyle = r < 0.45 ? 'rgba(120,80,45,0.35)' : r < 0.8 ? 'rgba(220,180,130,0.35)' : 'rgba(80,50,25,0.4)'; x.fillRect(Math.random() * 512, Math.random() * 256, 1 + Math.random() * 3, 1 + Math.random() * 2); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; })();
const cork = boxM(1, 1, 0.06, lam('#ffffff', { map: corkTex }), CX, F + 1.5, BZ);
const frameMat = lam('#6e4a2c'), frame = ['t', 'b', 'l', 'r'].map(() => boxM(1, 1, 0.12, frameMat, CX, F, BZ + 0.02));
const railMat = lam('#4a3626'), rail = boxM(1, 0.08, 0.1, railMat, CX, F, BZ + 0.1);
let BOARD = { top: F + 2.6, bot: F + 0.4 };
function sizeBoard(top, bot) { BOARD = { top, bot }; const h = top - bot, my = (top + bot) / 2; cork.scale.set(BW, h, 1); cork.position.set(CX, my, BZ);
  const t = 0.12; frame[0].scale.set(BW + 2 * t, t, 1); frame[0].position.set(CX, top + t / 2, BZ + 0.02); frame[1].scale.set(BW + 2 * t, t, 1); frame[1].position.set(CX, bot - t / 2, BZ + 0.02);
  frame[2].scale.set(t, h, 1); frame[2].position.set(CX - BW / 2 - t / 2, my, BZ + 0.02); frame[3].scale.set(t, h, 1); frame[3].position.set(CX + BW / 2 + t / 2, my, BZ + 0.02);
  rail.scale.set(BW * 0.76, 1, 1); rail.position.set(CX - BW * 0.12, top - 0.05, BZ + 0.07); }
// two windows on the long wall, beside the board, showing the deep blue dusk and the wet reserve beyond
const duskTex = (() => { const c = document.createElement('canvas'); c.width = 256; c.height = 256; const x = c.getContext('2d'), g = x.createLinearGradient(0, 0, 0, 256);
  g.addColorStop(0, '#1d3270'); g.addColorStop(0.45, '#4962a8'); g.addColorStop(0.62, '#8e9fcf'); g.addColorStop(0.63, '#243048'); g.addColorStop(1, '#1a2436'); x.fillStyle = g; x.fillRect(0, 0, 256, 256);
  x.fillStyle = '#fff'; for (let i = 0; i < 26; i++) x.fillRect((i * 97) % 256, (i * 41) % 90, i % 5 ? 1 : 2, i % 5 ? 1 : 2);
  x.fillStyle = '#16243a'; for (let i = 0; i < 9; i++) { const bx = i * 30 - 6, h = 30 + ((i * 37) % 28); x.fillRect(bx, 160 - h, 34, h + 4); x.fillRect(bx + 10, 150 - h, 14, 12); }
  x.fillStyle = 'rgba(160,180,230,0.55)'; x.fillRect(0, 196, 256, 6); x.fillStyle = 'rgba(200,215,255,0.35)'; for (let i = 0; i < 6; i++) x.fillRect(20 + i * 40, 212 + (i % 2) * 10, 26, 3);
  x.fillStyle = '#ffb066'; x.fillRect(196, 150, 4, 4);   // a far lamp at the Boathouse Lab
  x.strokeStyle = 'rgba(200,215,255,0.25)'; x.lineWidth = 1; for (let i = 0; i < 40; i++) { const a = (i * 53) % 256, b = (i * 89) % 256; x.beginPath(); x.moveTo(a, b); x.lineTo(a - 2, b + 9); x.stroke(); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; })();
const WIN = [];
for (const sx of [-1, 1]) { const wx = CX + sx * 3.95, wy = F + 2.3, g = new THREE.Group(); g.position.set(wx, wy, WZ + 0.02); room.add(g);
  const glass = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 1.2), new THREE.MeshBasicMaterial({ map: duskTex })); glass.position.z = 0.01; g.add(glass);
  for (const [w, h, x, y] of [[1.3, 0.1, 0, 0.65], [1.3, 0.14, 0, -0.65], [0.1, 1.3, -0.6, 0], [0.1, 1.3, 0.6, 0], [0.06, 1.2, 0, 0], [1.1, 0.05, 0, 0.1]]) boxM(w, h, 0.08, lam('#5a3f28'), x, y, 0.04, g);
  const blue = new THREE.PointLight('#6f86d0', 1.2, 4, 1.8); blue.position.set(0, 0, 0.6); g.add(blue); WIN.push(g); }
// two lamps on the wall above the people, and the stove's glow from the left
const LAMPS = [];
for (const sx of [-1, 1]) { const g = new THREE.Group(); g.position.set(CX + sx * 3.45, F + 3.12, WZ + 0.18); room.add(g); boxM(0.08, 0.3, 0.08, lam('#2c2c2c'), 0, -0.05, -0.06, g);
  const shade = boxM(0.34, 0.2, 0.3, lam('#3c2c1e'), 0, -0.24, 0.06, g); void shade; const bulb = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.08, 0.2), new THREE.MeshBasicMaterial({ color: new THREE.Color('#ffb066').multiplyScalar(2.2) })); bulb.position.set(0, -0.36, 0.06); g.add(bulb);
  const l = new THREE.PointLight('#ffb070', 5, 7, 1.6); l.position.set(0, -0.5, 0.5); g.add(l); g.userData.machine = true; g.light = l; g.bulb = bulb;
  g.act = () => { voice('lamp'); const was = l.intensity; return tw(0.5, (k) => { l.intensity = was * (1 + Math.sin(k * Math.PI * 5) * 0.5 * (1 - k)); }).then(() => { l.intensity = was; }); }; LAMPS.push(g); }
const stoveGlow = new THREE.PointLight('#ff8a3a', 4, 9, 1.6); stoveGlow.position.set(CX - 5.2, F + 0.6, WZ + 4.5); room.add(stoveGlow);

// ---- the people: the ranger and the angler at the left of the board, the river scientist and the family at the right ----------------------------
const PE = R.people, ranger = PE.ranger, angler = PE.angler, scientist = PE.scientist, fam = PE.family, kid = fam.kid, [, mum, dad] = fam.members;
const HOME = {}, HOME6 = {
  ranger: [CX - 2.85, WZ + 1.55, 0.6], angler: [CX - 3.75, WZ + 0.75, 0.75], scientist: [CX + 3.55, WZ + 0.6, -0.7],
  kid: [CX + 3.0, WZ + 1.9, -0.7], mum: [CX + 3.4, WZ + 1.2, -0.75], dad: [CX + 4.1, WZ + 2.4, -0.7],
};
if (angler.rod) angler.rod.visible = false; if (angler.arms && angler.arms[1]) angler.arms[1].rotation.x = 0;
const BODY = { ranger, angler, scientist, kid, mum, dad };
fam.position.set(0, 0, 0); fam.rotation.set(0, 0, 0);
const standAt = (p, [x, z, turn]) => { const wp = p.parent ? p.parent.worldToLocal(new THREE.Vector3(x, F, z)) : new THREE.Vector3(x, F, z); p.position.copy(wp); p.rotation.y = turn; };
// (their places beside the board are set from the camera, so that at every window shape each person stands whole in the 15 per cent of the
// picture at each side of the board: [the share of the picture's width from the left, the distance out from the long wall in metres, the turn])
// (repair of 7 Dec 2026: before this, the places were fixed in the room, and the edges of the picture cut faces, or left the angler out at 1024 by 768)
// (at the right, the mother stands a step further back between the scientist and the father, so that the three grown-up faces fit side by side even
// in the narrow strip of a 1024 by 768 window; the child stands in front, lower, below their faces)
const SIDE = { ranger: [0.058, 0.6, 0.6], angler: [0.114, 1.4, 0.75], scientist: [0.884, 1.0, -0.3], mum: [0.927, 0.3, -0.3], dad: [0.968, 1.0, -0.3], kid: [0.9, 2.4, -0.45] };
const homeFor = () => { const tan = (BW / 0.7 / 2) / 7.6; for (const [k, [fx, dz, turn]] of Object.entries(SIDE)) HOME[k] = [CX + (2 * fx - 1) * tan * (7.6 - dz), WZ + dz, turn]; void HOME6; };
homeFor(); for (const [k, v] of Object.entries(HOME)) standAt(BODY[k], v);
// the reserve's people are made for the open air; in the low room they are drawn smaller, so that they stand whole beside the board
// (repair of 7 Dec 2026: 0.54 instead of 0.74, so that the four people at the right fit in the 15 per cent of the picture beside the board, each
// still at least 170 pixels tall)
// (and on a squarer window, where the strip beside the board is narrower in pixels, at 0.47, which still keeps everyone above 170 pixels)
const PS = () => (BW < 6 ? 0.47 : 0.54);
for (const p of Object.values(BODY)) p.scale.setScalar(PS());
// the station's hanging lamps glow right in front of the board's top edge from this camera: their glowing boxes are switched off (the lamps'
// shades stay), and the room keeps its light from the two wall lamps and the stove
for (const c of (ST.mesh.parent ? ST.mesh.parent.children : [])) { if (c === ST.mesh || !c.isMesh || !c.geometry) continue; c.geometry.computeBoundingBox(); c.updateMatrixWorld(true); const bb = c.geometry.boundingBox.clone().applyMatrix4(c.matrixWorld);
  if (bb.min.x < ST.x - 8 || bb.max.x > ST.x + 8 || bb.min.z < ST.z - 5.2 || bb.max.z > ST.z + 5.2) continue; const dusky = c.material && c.material.color && c.material.color.r < 0.6 && c.material.color.b > c.material.color.r; if (!dusky) c.visible = false; }
angler.sit && angler.sit(true, 0.5); if (angler.stool) angler.stool.visible = true;
ranger.face('smile'); scientist.face('thought'); kid.face('smile');
// leaning in: a person's body tips forward a little, and back
const lean = { ranger: 0, angler: 0, scientist: 0, kid: 0, mum: 0, dad: 0 }, leanNow = { ...lean };
const leanIn = (who) => { for (const k of Object.keys(lean)) lean[k] = 0; if (who) { lean[who] = 0.2; if (who === 'ranger') lean.kid = 0.08; } };
function tickLean(dt) { for (const k of Object.keys(lean)) { leanNow[k] += (lean[k] - leanNow[k]) * Math.min(1, dt * 5); const b = BODY[k]; if (b && b.torso) b.torso.rotation.x = leanNow[k]; } }
const everyone = Object.values(BODY);
const lookAt = (x, z, who = everyone) => who.forEach((p) => p.look && p.look(x, z));
const murmur = () => { [0, 110, 240].forEach((d, i) => setTimeout(() => beep(150 + i * 22, 0.22, 'sine', 0.025), d)); };

// =====================================================================================================================================================
// The camera: at a child's height, square to the board, so that the board fills 70 per cent of the picture's width. At the end it turns to the people
// =====================================================================================================================================================
const DIST = 7.6, EYE0 = [CX, F + 1.8, WZ + DIST], AT0 = [CX, F + 1.8, WZ]; let TAN0 = (BW / 0.7 / 2) / DIST;
// (repair of 7 Dec 2026: the people are drawn smaller beside the board, so the turned camera looks a little narrower, to keep them at least 220
// pixels tall when they face the child)
const PRES = { eye: [CX - 1.1, F + 1.4, WZ + 6.7], at: [CX + 2.4, F + 1.1, WZ + 3.0], tan: 0.64 };
const CAMV = { eye: [...EYE0], at: [...AT0], tan: TAN0 };
let camBusy = false, lastKey = '';
// the board's width for the shape of the window (the whole window, not the picture, so that it does not change when Florence says more)
function setBW() { const bw = innerWidth / Math.max(1, innerHeight) < 1.5 ? 4.6 : 6; if (bw === BW) return; BW = bw; TAN0 = (BW / 0.7 / 2) / DIST; PRES.tan = BW < 6 ? 0.5 : 0.64; EYE0[1] = AT0[1] = F + (BW < 6 ? 1.66 : 1.8); homeFor();
  for (const p of Object.values(BODY)) p.scale.setScalar(PS());
  if (!camBusy && !['presenting', 'result', 'returning'].includes(step)) { CAMV.eye = [...EYE0]; CAMV.at = [...AT0]; CAMV.tan = TAN0; for (const [k, v] of Object.entries(HOME)) standAt(BODY[k], v); } }
s.camera = (c) => { if (`${innerWidth}x${innerHeight}` !== setBW.key) { setBW.key = `${innerWidth}x${innerHeight}`; setBW(); } c.fov = 2 * Math.atan(CAMV.tan / c.aspect) * 180 / Math.PI; c.position.set(...CAMV.eye); c.lookAt(...CAMV.at); c.updateProjectionMatrix(); c.updateMatrixWorld();
  const key = `${view.clientWidth}x${view.clientHeight}`; if (key !== lastKey || camBusy || step === 'presenting' || step === 'result') { lastKey = key; layout(); } };
const mix = (a, b, k) => a.map((v, i) => v + (b[i] - v) * k);
async function camGo(to, sec) { camBusy = true; const a = { eye: [...CAMV.eye], at: [...CAMV.at], tan: CAMV.tan }; waited(sec);
  await tw(sec, (k) => { const e = ease(k); CAMV.eye = mix(a.eye, to.eye, e); CAMV.at = mix(a.at, to.at, e); CAMV.tan = a.tan + (to.tan - a.tan) * e; }); camBusy = false; layout(); }
const v3 = new THREE.Vector3();
const proj = (x, y, z) => { v3.set(x, y, z).project(cam); return [(v3.x + 1) / 2 * view.clientWidth, (1 - v3.y) / 2 * view.clientHeight, v3.z]; };
// the world point on the board's face under a pixel of the picture (in the square view only)
const onBoard = (px, py) => { const W2 = view.clientWidth, H2 = view.clientHeight, d = EYE0[2] - BZ, tv = TAN0 / (W2 / H2); return [CX + (px / W2 * 2 - 1) * TAN0 * d, EYE0[1] + (1 - py / H2 * 2) * tv * d, BZ]; };

// =====================================================================================================================================================
// The board over the picture: paper, string and pins, laid exactly on the cork in the picture
// =====================================================================================================================================================
const ov = document.createElement('div'); ov.id = 'ov'; $('view').append(ov);
const mk = (cls, parent = ov, tag = 'div') => { const e = document.createElement(tag); if (cls) e.className = cls; parent.append(e); return e; };
const boardEl = mk('cboard'), svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); svg.classList.add('strings'); boardEl.append(svg);
const railEl = mk('crail', boardEl), noteEl = mk('note'), ghost = mk('ghost'), rangerSay = mk('rsay'); noteEl.hidden = true; ghost.hidden = true; rangerSay.hidden = true;
const themEl = {}, stripEl = {}, slipEl = {}, cardEl = {}, pinEl = mk('dpin', boardEl, 'button'); pinEl.hidden = true; pinEl.setAttribute('aria-label', W.pin); pinEl.innerHTML = '<i></i>';
let PIC = null;
const STRIP_ICON = { fits: '<svg viewBox="0 0 40 20" aria-hidden="true"><path d="M3 4h14v4h3v4h-3v4H3z"/><path d="M20 8h3V4h14v12H23v-4h-3"/></svg>', not: '<svg viewBox="0 0 40 20" aria-hidden="true"><path d="M2 4h12v4h3v4h-3v4H2z"/><path d="M24 8h2V4h12v12H26v-4h-2"/></svg>' };
const CHAIN = '<svg viewBox="0 0 34 18" aria-hidden="true"><rect x="2" y="5" width="12" height="8" rx="4"/><rect x="20" y="5" width="12" height="8" rx="4"/><path d="M16 3l2 12"/></svg>';
function buildBoard() {
  for (const t of THEORIES) { const e = mk('theory', boardEl); e.dataset.theory = t.id; e.innerHTML = `<i class="cord l"></i><i class="cord r"></i><div class="tcard"><img alt="" src="${PIC.theory[t.id]}"><p>${esc(t.text)}</p><div class="moved"></div></div>`;
    e.querySelector('.tcard').onpointerenter = () => { if (!held) { voice('rope'); e.classList.remove('sway'); void e.offsetWidth; e.classList.add('sway'); } }; themEl[t.id] = e;
    for (const k of ['fits', 'not']) { const sp = mk(`strip ${k}`, boardEl); sp.dataset.drop = `${t.id}:${k}`; sp.innerHTML = `<b>${STRIP_ICON[k]}<span>${esc(W[k])}</span></b>`; stripEl[`${t.id}:${k}`] = sp; } }
  const trayEl = mk('ctray', boardEl); trayEl.dataset.drop = 'tray'; stripEl.tray = trayEl;
  const clip = mk('clip', boardEl); clip.innerHTML = '<i class="clamp"></i>';
  for (const sl of SLIPS) { const e = mk('slip', clip); e.dataset.slip = sl.id; e.innerHTML = `<p><b>${esc(sl.who)}:</b> ${esc(sl.text)}${sl.lamps ? ` ${sureHTML(sl.lamps)}` : ''}</p><div class="print" hidden><span>${CHAIN}${esc(W.stampPrint)}</span><button class="lift">${esc(W.lift)}</button></div>`;
    e.onpointerenter = () => { if (!held) { voice('chink'); e.classList.remove('sway'); void e.offsetWidth; e.classList.add('sway'); } };
    e.querySelector('.lift').onclick = (ev) => { ev.stopPropagation(); liftStamp(sl.id); }; slipEl[sl.id] = e; }
  // (plan round 2, item 4) a card in the tray shows its picture and, under it, the card's own name (c.kind); a pinned card is a stub
  for (const c of CARD_LIST) { const e = mk('ecard', boardEl, 'button'); e.dataset.card = c.n; e.setAttribute('aria-label', c.text); e.innerHTML = `<img alt="" draggable="false" src="${PIC.card[c.alt ? `${c.n}alt` : c.n] || PIC.card[c.n]}"><span class="mine"></span><b class="kind">${esc(c.kind)}</b><i class="pin"></i>`;
    e.onpointerdown = (ev) => press(ev, { kind: 'card', n: c.n, el: e }); e.onpointerenter = (ev) => hoverCard(c.n, e, ev); e.onpointerleave = () => hideNote(true); cardEl[c.n] = e; if (c.alt) e.classList.add('open'); }
  pinEl.onpointerdown = (ev) => press(ev, { kind: 'pin', el: pinEl });
}
// the geometry of the board, worked out from its size in pixels
let G = null;
function layoutBoard(w, h) { const pad = 10, clipW = Math.round(Math.max(198, Math.min(232, w * 0.225))), clipX = w - pad - clipW, TA = clipX - 12 - pad, gap = 12, colW = (TA - 2 * gap) / 3;
  const g = { w, h, pad, clipW, clipX, colW, colX: [0, 1, 2].map((i) => pad + i * (colW + gap)) };
  // the theory cards: measure one at its width, then leave room for the cords to raise and lower it
  for (const t of THEORIES) themEl[t.id].querySelector('.tcard').style.width = `${colW - 4}px`;
  // (the theory card's picture is as large as its column leaves room for, beside a sentence that still wraps whole)
  boardEl.style.setProperty('--timg', `${Math.round(Math.max(58, Math.min(110, colW * 0.36)))}px`);
  // (on a narrow board, such as at 1024 by 768, the picture lies across the top of the theory card, so that a long word such as "Kingfisher" is never
  // pushed over the card's edge)
  boardEl.classList.toggle('stacktheory', colW < 190);
  // (plan round 2, item 4) the sizes of 1280 by 720 and the order in which they give way when things do not fit:
  // first the weighing step (12, 11, 10, 9 pixels), then the stubs (46 to 40, 30 to 26), then the tray picture's height (58 to 50).
  // The names' size and the rule that nothing overlaps never give way. Each theory hangs at its count, held between 2 steps on the side of
  // "Does not fit" and 5 on the side of "Fits", times the step, from its place of rest.
  const free = CARD_LIST.filter((c) => !pins[c.n]).length, rows = free > 5 ? 2 : free > 0 ? 1 : 0;
  const sw = (colW - 6) / 2;
  THEORIES.forEach((t, i) => { ['fits', 'not'].forEach((k, j) => { const sp = stripEl[`${t.id}:${k}`]; sp.style.left = `${g.colX[i] + j * (sw + 6)}px`; sp.style.width = `${sw}px`; }); });
  boardEl.classList.toggle('narrowstrips', sw < 128);
  const lab = stripEl['hunter:fits'].querySelector('b').offsetHeight + 7;
  const cardHs = Object.fromEntries(THEORIES.map((t) => [t.id, themEl[t.id].querySelector('.tcard').offsetHeight]));
  const stripN = []; for (const t of THEORIES) for (const k of ['fits', 'not']) stripN.push(pinOrder.filter((n) => pins[n] && pins[n].theory === t.id && pins[n].strip === k).length);
  let pick = null;
  // (the tray's bottom edge moves down to 2 pixels above the cork's edge, 8 lower than before, so that the taller cards fit)
  for (const [step2, big, small, pic] of BOARD_FIT) { const th = pic + 38, trayH = rows === 2 ? 2 * th + 8 + 4 : rows === 1 ? th + 4 : 40, trayTop = h - 2 - trayH;
    const content = Math.max(...stripN.map((n) => { const p = stubPlan(n, big, small); return p.rows * p.h + (p.rows - 1) * p.g; })), stripH = lab + content + 4, stripTop = trayTop - 8 - stripH, top0 = 22 + 5 * step2;
    const lowest = Math.max(...THEORIES.map((t) => top0 + Math.max(0, -netOf(t.id)) * step2 + cardHs[t.id]));
    pick = { stepPx: step2, big, small, pic, th, trayH, trayTop, stripH, stripTop, top0, tz: stripTop - 6, lowest, fits: lowest <= stripTop + 3 - 8 }; if (pick.fits) break; }
  Object.assign(g, pick, { rows, lab }); boardEl.style.setProperty('--pich', `${pick.pic}px`);
  railEl.style.cssText = `left:${pad - 4}px;width:${TA + 8}px;top:6px`;
  THEORIES.forEach((t, i) => { const e = themEl[t.id]; e.style.left = `${g.colX[i] + 2}px`; e.style.width = `${colW - 4}px`; e.style.setProperty('--tz', `${g.tz}px`);
    ['fits', 'not'].forEach((k) => { const sp = stripEl[`${t.id}:${k}`]; sp.style.top = `${g.stripTop}px`; sp.style.height = `${g.stripH}px`; }); });
  stripEl.tray.style.cssText = `left:${pad}px;top:${g.trayTop}px;width:${TA}px;height:${g.trayH}px`;
  const clip = boardEl.querySelector('.clip'); clip.style.cssText = `left:${clipX}px;top:${pad}px;width:${clipW}px;height:${h - 2 * pad}px`;
  G = g; placeTheories(); placeCardsNow(); fitPeople(); }
// (plan round 2, item 4) the order in which sizes give way: [weighing step, stub for one to four cards, stub for five or more, tray picture's height]
const BOARD_FIT = [[12, 46, 30, 58], [11, 46, 30, 58], [10, 46, 30, 58], [9, 46, 30, 58], [9, 40, 26, 58], [9, 40, 26, 50]];
const clampNet = (v) => Math.max(-2, Math.min(5, v));
const netOf = (id) => (weighed ? clampNet(weighed[id].net) : 0);
// a strip with one to four cards lays its stubs in rows of two, 6 apart; with five or more, smaller stubs in rows of three, 4 apart
const stubPlan = (n, big, small) => (n >= 5 ? { w: small, h: Math.round(small * 0.9), g: 4, cols: 3, rows: Math.ceil(n / 3) } : { w: big, h: Math.round(big * 42 / 46), g: 6, cols: 2, rows: Math.max(1, Math.ceil(n / 2)) });
// (plan round 2, item 4) the closing picture moves the theories by these offsets in pixels, and dims the ones not chosen
let closeOff = {}; const glowCards = new Set();
function placeTheories() { if (!G) return; for (const t of THEORIES) { const e = themEl[t.id], y = G.top0 - clampNet(shown[t.id]) * G.stepPx + (closeOff[t.id] || 0); e.style.top = '0px'; e.style.height = `${G.tz}px`; e.querySelector('.tcard').style.top = `${y}px`; e.style.setProperty('--cy', `${y}px`); } drawStrings(); }
// where each card lies: in its slot in the tray, or as a stub in its strip (worked out again from the whole board whenever a card moves)
function placeCards() { if (!G) return; if (!held) { const g = G; G = null; layoutBoard(g.w, g.h); return; } placeCardsNow(); }
function placeCardsNow() { if (!G) return; const free = CARD_LIST.filter((c) => !pins[c.n]);
  // (plan round 2, item 4) tray cards 120 wide and 96 tall (88 with the lower picture), 8 apart, five in a row
  const trayW = stripEl.tray.offsetWidth || parseFloat(stripEl.tray.style.width), cw = Math.min(120, (trayW - 8 - 4 * 8) / 5), ch = G.th, x0 = G.pad + (trayW - (5 * cw + 4 * 8)) / 2;
  free.forEach((c, i) => { const e = cardEl[c.n], col = i % 5, row = Math.floor(i / 5), x = x0 + col * (cw + 8), y = G.trayTop + 2 + row * (ch + 8);
    Object.assign(e.style, { left: `${x}px`, top: `${y}px`, width: `${cw}px`, height: `${ch}px`, '--tilt': `${((i * 37) % 7 - 3) * 0.6}deg`, zIndex: '' }); e.style.setProperty('--w', `${cw}px`); e.style.setProperty('--h', `${ch}px`); e.classList.remove('pinned', 'pale'); });
  for (const t of THEORIES) for (const k of ['fits', 'not']) { const sp = stripEl[`${t.id}:${k}`], list = pinOrder.filter((n) => pins[n] && pins[n].theory === t.id && pins[n].strip === k), sw = parseFloat(sp.style.width), sx = parseFloat(sp.style.left), y0 = G.stripTop + G.lab;
    // (plan round 2, item 4) a pinned card is a stub, its picture only with its pin; stubs never overlap
    const p = stubPlan(list.length, G.big, G.small), rowW = p.cols * p.w + (p.cols - 1) * p.g, xs = sx + (sw - rowW) / 2;
    list.forEach((n, j) => { const e = cardEl[n], cx = j % p.cols, ry = Math.floor(j / p.cols);
      Object.assign(e.style, { left: `${xs + cx * (p.w + p.g)}px`, top: `${y0 + ry * (p.h + p.g)}px`, width: `${p.w}px`, height: `${p.h}px`, '--tilt': '0deg', zIndex: 10 + j }); e.style.setProperty('--w', `${p.w}px`); e.style.setProperty('--h', `${p.h}px`); e.classList.add('pinned'); e.classList.toggle('pale', standOf(n) === 'nothing'); }); }
  if (pinTheory) { const tc = themEl[pinTheory].querySelector('.tcard'), x = parseFloat(themEl[pinTheory].style.left) + tc.offsetWidth - 18, y = parseFloat(tc.style.top) + 4; pinEl.style.left = `${x}px`; pinEl.style.top = `${y}px`; }
  drawStrings(); }
// strings: from each pinned card to its theory card (straight for "Fits", with a knot cut through for "Does not fit"), and from a stamped slip to its reason
// a thing's box in the board's own pixels, from the layout (so that it is right also while the board is seen at an angle)
// (where a place was set by the layout, its set value is used, not the measured one, because a card that is still sliding into place would
// otherwise tie its string to where it was a moment ago)
const bx = (el) => { let x = 0, y = 0, e = el; while (e && e !== boardEl) { const st = e.style; x += st.left ? parseFloat(st.left) : e.offsetLeft; y += st.top ? parseFloat(st.top) : e.offsetTop; e = e.offsetParent; }
  return { x, y, w: el.style.width ? parseFloat(el.style.width) : el.offsetWidth, h: el.style.height ? parseFloat(el.style.height) : el.offsetHeight }; };
function drawStrings() { if (!G) return; const rel = bx;
  const inPresent = step === 'presenting' || step === 'result'; let out = '';
  for (const t of THEORIES) { const tc = rel(themEl[t.id].querySelector('.tcard')), col = themEl[t.id], x0 = parseFloat(col.style.left), cy = tc.y;
    // the two cords over their pulleys, and the marker of steps beside the left cord
    out += `<g class="cords"><circle cx="${tc.x + 16}" cy="12" r="6"/><circle cx="${tc.x + tc.w - 16}" cy="12" r="6"/><line x1="${tc.x + 16}" y1="12" x2="${tc.x + 16}" y2="${cy}"/><line x1="${tc.x + tc.w - 16}" y1="12" x2="${tc.x + tc.w - 16}" y2="${cy}"/></g>`;
    const zy = G.top0 + 2, mx = x0 - 4; out += `<g class="steps"><line x1="${mx - 5}" y1="${zy}" x2="${mx + 5}" y2="${zy}" class="zero"/>`;
    for (const m of marks) out += `<line x1="${mx - 4}" y1="${zy - m[t.id] * G.stepPx}" x2="${mx + 4}" y2="${zy - m[t.id] * G.stepPx}" class="was"/>`;
    const n = Math.round(shown[t.id]); for (let k = 1; k <= Math.abs(n); k++) out += `<line x1="${mx - 3}" y1="${zy - Math.sign(n) * k * G.stepPx}" x2="${mx + 3}" y2="${zy - Math.sign(n) * k * G.stepPx}"/>`;
    out += `<circle cx="${mx}" cy="${zy - shown[t.id] * G.stepPx}" r="3.5" class="bead"/></g>`;
    const list = pinOrder.filter((k) => pins[k] && pins[k].theory === t.id);
    list.forEach((k, j) => { const c = rel(cardEl[k]), ax = c.x + c.w / 2, ay = c.y + 3, bx = tc.x + 14 + (tc.w - 28) * (list.length > 1 ? j / (list.length - 1) : 0.5), by = tc.y + tc.h - 2;
      // (plan round 1, item 8) a "Fits" string is green and a "Does not fit" string is red, each one line 3 pixels wide (level.css)
      const gl = glowCards.has(k) ? ' glow' : '';   // (plan round 2, item 4) the closing picture: the chosen theory's strings glow white in turn
      if (pins[k].strip === 'fits') out += `<line class="str fit${gl}" x1="${ax}" y1="${ay}" x2="${bx}" y2="${by}"/>`;
      else { const mx2 = (ax + bx) / 2, my2 = (ay + by) / 2, dx = (bx - ax), dy = (by - ay), L = Math.hypot(dx, dy) || 1, ux = dx / L, uy = dy / L, gp = 7;
        out += `<line class="str nofit${gl}" x1="${ax}" y1="${ay}" x2="${mx2 - ux * gp}" y2="${my2 - uy * gp}"/><line class="str nofit${gl}" x1="${mx2 + ux * gp}" y1="${my2 + uy * gp}" x2="${bx}" y2="${by}"/>`;
        out += `<circle class="knot" cx="${mx2 - ux * gp}" cy="${my2 - uy * gp}" r="3.6"/><circle class="knot" cx="${mx2 + ux * gp}" cy="${my2 + uy * gp}" r="3.6"/>`; } }); }
  // (backlog plan 8.3, item 2) a card that fits two theories: a second, thinner thread to the other theory
  for (const k of pinOrder) { const p = pins[k], other = p && alsoFits(CARDS[k], p.theory, p.strip); if (!other) continue; const c = rel(cardEl[k]), tc = rel(themEl[other].querySelector('.tcard'));
    out += `<line class="str fit two${glowCards.has(k) ? ' glow' : ''}" x1="${c.x + c.w / 2}" y1="${c.y + 3}" x2="${tc.x + tc.w / 2}" y2="${tc.y + tc.h - 2}"/>`; }
  for (const [id, v] of Object.entries(stamps)) { if (v.reason == null) continue; const a = rel(slipEl[id]), c = rel(cardEl[v.reason]), ax = a.x + 2, ay = a.y + a.h / 2, bx = c.x + c.w / 2, by = c.y + c.h / 2;
    out += `<path class="why" d="M${ax},${ay} Q${(ax + bx) / 2},${Math.max(ay, by) + 30} ${bx},${by}"/><path class="why in" d="M${ax},${ay} Q${(ax + bx) / 2},${Math.max(ay, by) + 30} ${bx},${by}"/>`; }
  if (falling) out += falling;
  svg.setAttribute('viewBox', `0 0 ${G.w} ${G.h}`); svg.innerHTML = out; void inPresent; }
let falling = '';
// the board's place in the picture: the cork's corners as seen by the camera. Square on, it is a plain rectangle; while the camera turns it is a
// projected quadrilateral, so that the child's board stays on the wall at the edge of the picture
const corners = () => { const x0 = CX - BW / 2, x1 = CX + BW / 2; return [[x0, BOARD.top], [x1, BOARD.top], [x0, BOARD.bot], [x1, BOARD.bot]].map(([x, y]) => proj(x, y, BZ + 0.035)); };
function layout() { if (!view.clientWidth || !themEl.hunter) return; const W2 = view.clientWidth, H2 = view.clientHeight;
  if (!camBusy && step !== 'presenting' && step !== 'result' && step !== 'returning') {
    // size the cork so that it fills the picture between the pills at the top and a small margin at the bottom, no taller than the wall allows
    const d = EYE0[2] - BZ, tv = TAN0 / (W2 / H2), yAt = (py) => EYE0[1] + (1 - py / H2 * 2) * tv * d; let top = Math.min(F + 3.08, yAt(74)), bot = Math.max(F + 0.22, yAt(H2 - 12)); if (top - bot > 2.9) bot = top - 2.9; sizeBoard(top, bot);
    const c = corners(), w = c[1][0] - c[0][0], h = c[2][1] - c[0][1]; boardEl.style.transform = ''; boardEl.style.left = `${c[0][0].toFixed(1)}px`; boardEl.style.top = `${c[0][1].toFixed(1)}px`; boardEl.style.width = `${w.toFixed(1)}px`; boardEl.style.height = `${h.toFixed(1)}px`;
    if (!G || Math.abs(G.w - w) > 0.5 || Math.abs(G.h - h) > 0.5) { layoutBoard(w, h); fitPeople(); } }
  else if (G) { const c = corners(), m = homography([0, 0, G.w, 0, 0, G.h, G.w, G.h], c.flatMap((p) => [p[0], p[1]])); boardEl.style.left = '0px'; boardEl.style.top = '0px'; boardEl.style.transform = `matrix3d(${m.map((v) => v.toFixed(8)).join(',')})`; }
  if (!rangerSay.hidden) { ranger.updateMatrixWorld(true); const h = ranger.head.getWorldPosition(new THREE.Vector3()), p = proj(h.x, h.y + 0.55, h.z); const atBoard = step !== 'presenting' && step !== 'result', bl = G ? parseFloat(boardEl.style.left) : W2 * 0.15, room3 = atBoard ? Math.max(128, bl - 18) : 300; rangerSay.style.maxWidth = `${room3}px`;
    const right = atBoard ? bl - 8 - rangerSay.offsetWidth : W2 - rangerSay.offsetWidth - 12; rangerSay.style.left = `${Math.max(8, Math.min(right, p[0] - rangerSay.offsetWidth * 0.3)).toFixed(1)}px`; rangerSay.style.top = `${Math.max(70, p[1] - rangerSay.offsetHeight - 8).toFixed(1)}px`; } }
// a projective map from a rectangle to four points, as a CSS matrix3d
function homography(src, dst) { const adj = (m) => [m[4] * m[8] - m[5] * m[7], m[2] * m[7] - m[1] * m[8], m[1] * m[5] - m[2] * m[4], m[5] * m[6] - m[3] * m[8], m[0] * m[8] - m[2] * m[6], m[2] * m[3] - m[0] * m[5], m[3] * m[7] - m[4] * m[6], m[1] * m[6] - m[0] * m[7], m[0] * m[4] - m[1] * m[3]];
  const mm = (a, b) => { const c = []; for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) { let s2 = 0; for (let k = 0; k < 3; k++) s2 += a[3 * i + k] * b[3 * k + j]; c[3 * i + j] = s2; } return c; };
  const mv = (m, v) => [m[0] * v[0] + m[1] * v[1] + m[2] * v[2], m[3] * v[0] + m[4] * v[1] + m[5] * v[2], m[6] * v[0] + m[7] * v[1] + m[8] * v[2]];
  const basis = (p) => { const m = [p[0], p[2], p[4], p[1], p[3], p[5], 1, 1, 1], v = mv(adj(m), [p[6], p[7], 1]); return mm(m, [v[0], 0, 0, 0, v[1], 0, 0, 0, v[2]]); };
  const t = mm(basis(dst), adj(basis(src))); for (let i = 0; i < 9; i++) t[i] /= t[8]; return [t[0], t[3], 0, t[6], t[1], t[4], 0, t[7], 0, 0, 1, 0, t[2], t[5], 0, t[8]]; }

// ---- the note that shows a card's sentence large, beside the card under the pointer --------------------------------------------------------
function hoverCard(n, e) { if (held || step === 'presenting' || step === 'result' || step === 'loading') return; voice('leaf'); const c = CARDS[n], r = e.getBoundingClientRect(), vr = view.getBoundingClientRect();
  clearTimeout(noteTimer); const p = pins[n], why = p && standOf(n) !== 'against' ? reasonLine(c, p.theory) : '';
  // (backlog plan 8.1, item 4; 8.3) the note names the level the card came from, keeps the reason line of the child's pin, and on an open card holds
  // "Go and check", which opens that level from the board
  noteEl.innerHTML = `<img alt="" src="${e.querySelector('img').src}"><div><small>${esc(c.levelName)}</small><p>${esc(c.text)}</p>${why ? `<p class="why">${esc(why)}</p>` : ''}${c.alt ? `<button class="btn sun gocheck" data-card="${c.n}">${esc(W.check)}</button>` : ''}</div>`; noteEl.hidden = false;
  noteEl.classList.toggle('open', !!c.alt); const gb = noteEl.querySelector('.gocheck'); if (gb) gb.onclick = (ev) => { ev.stopPropagation(); goCheck(c.n); };
  const nw = noteEl.offsetWidth, nh = noteEl.offsetHeight; let x = r.left - vr.left + r.width / 2 - nw / 2, y = r.top - vr.top - nh - 12; if (y < 8) y = r.bottom - vr.top + 12;
  x = Math.max(8, Math.min(vr.width - nw - 8, x)); noteEl.style.left = `${x}px`; noteEl.style.top = `${y}px`; }
let noteTimer = 0;
// (an open card's note holds a button, so it stays while the pointer moves from the card onto it)
const hideNote = (soon) => { clearTimeout(noteTimer); if (soon === true && noteEl.classList.contains('open')) { noteTimer = setTimeout(() => { if (!noteEl.matches(':hover')) noteEl.hidden = true; }, 450); return; } noteEl.hidden = true; };
noteEl.addEventListener('pointerleave', () => { if (noteEl.classList.contains('open')) noteEl.hidden = true; });
// (backlog plan 8.1, item 4) "Go and check": the board is saved, and the game page opens the level where the card can be checked, then brings the
// child back to the board with the card in its found form
function goCheck(n) { const c = CARDS[n]; if (!c || !c.alt) return; saveRecord(); beep(660, 0.08); decide(`go and check ${n}`);
  try { if (FRAMED) { window.parent.postMessage({ wildlife: 'check', part: PART, level: c.level }, '*'); return; } } catch (e) { /* played by itself */ }
  location.href = `../${LEVEL_IDS[c.level]}/index.html`; }

// =====================================================================================================================================================
// Holding and placing: every drag can also be done as two clicks. A dragged thing snaps to the nearest place within 60 pixels; anywhere else it
// goes gently back. The camera never moves while anything is held.
// =====================================================================================================================================================
let pressing = null;
const canMoveCards = () => ['pin', 'stamp', 'choose', 'ready'].includes(step);
function press(ev, item) { if (ev.button !== 0) return; ev.preventDefault(); ev.stopPropagation(); hideNote();
  if (step === 'reason' && item.kind === 'card') { chooseReason(item.n); return; }
  if (item.kind === 'card' && !canMoveCards()) return; if (item.kind === 'stamp' && !['stamp', 'choose', 'ready'].includes(step)) return; if (item.kind === 'pin' && !['choose', 'ready'].includes(step)) return;
  // holding a card by two clicks, a click on a card that lies in a strip (or in the tray) means that place
  if (held && held.two && held.kind === 'card' && item.kind === 'card' && item.n !== held.n) { const p = pins[item.n], t = p ? dropTargets('card').find((d) => d.k === `${p.theory}:${p.strip}`) : dropTargets('card').find((d) => d.k === 'tray');
    if (t) { placeOn(t); return; } }
  if (held && held.two && held.kind === 'pin' && item.kind === 'pin') { putBack(false); return; }
  pressing = { item, x: ev.clientX, y: ev.clientY, drag: false, wasHeld: held && held.kind === item.kind && held.n === item.n }; }
window.addEventListener('pointermove', (ev) => { if (pressing && !pressing.drag && Math.hypot(ev.clientX - pressing.x, ev.clientY - pressing.y) > 6) { pressing.drag = true; take(pressing.item, true); }
  if (held && (pressing?.drag || held.two)) moveGhost(ev.clientX, ev.clientY); if (held) glowNear(ev.clientX, ev.clientY); });
window.addEventListener('pointerup', (ev) => { const p = pressing; pressing = null; if (!p) return;
  if (p.drag) { const t = nearest(ev.clientX, ev.clientY); if (t) placeOn(t); else putBack(true); return; }
  if (p.wasHeld) { putBack(false); return; } take(p.item, false); moveGhost(ev.clientX, ev.clientY); });
// a click on a place while something is held by two clicks
ov.addEventListener('pointerdown', (ev) => { if (!held || pressing) return; const t = ev.target.closest('[data-drop],[data-slip],.theory .tcard'); const tg = t && targetFor(t);
  if (tg && tg.ok) { ev.preventDefault(); placeOn(tg); } else if (!ev.target.closest('.ecard,.dpin,.tool')) putBack(true); });
document.addEventListener('pointerdown', (ev) => { if (held && !pressing && !ov.contains(ev.target) && !ev.target.closest('.tool')) putBack(true); }, true);
function take(item, dragging) { if (held) clearTargets(); held = { ...item, two: !dragging };
  const src = item.el; ghost.innerHTML = item.kind === 'card' ? `<img alt="" src="${src.querySelector('img').src}">` : src.innerHTML; ghost.className = `ghost ${item.kind}`; ghost.hidden = false;
  if (item.kind === 'card') src.classList.add('lifted'); else src.classList.add('lifted');
  showTargets(item.kind); voice(item.kind === 'stamp' ? 'creak' : 'leaf'); beep(700, 0.03, 'square', 0.025);
  if (item.kind === 'card') { const c = CARDS[item.n]; says([c.text]); leanIn(c.who); const r = src.getBoundingClientRect(), b = onBoard(r.left - view.getBoundingClientRect().left + r.width / 2, r.top - view.getBoundingClientRect().top); lookAt(b[0], b[2] + 0.5); } }
function moveGhost(x, y) { const vr = view.getBoundingClientRect(); ghost.style.left = `${x - vr.left}px`; ghost.style.top = `${y - vr.top}px`; }
// the places that a held thing can go, filled yellow while it is held
function dropTargets(kind) { if (kind === 'card') { const out = Object.entries(stripEl).filter(([k]) => k !== 'tray').map(([k, e]) => ({ el: e, k })); if (held && pins[held.n]) out.push({ el: stripEl.tray, k: 'tray' }); return out; }
  if (kind === 'stamp') return SLIPS.filter((sl) => !stamps[sl.id]).map((sl) => ({ el: slipEl[sl.id], k: `slip:${sl.id}` }));
  if (kind === 'pin') return THEORIES.filter((t) => t.id !== pinTheory).map((t) => ({ el: themEl[t.id].querySelector('.tcard'), k: `theory:${t.id}` })); return []; }
function targetFor(el) { if (!held) return null; const list = dropTargets(held.kind); const hit = list.find((t) => t.el === el || t.el.contains(el)); return hit ? { ...hit, ok: true } : null; }
const showTargets = (kind) => { for (const t of dropTargets(kind)) t.el.classList.add('target'); boardEl.classList.add(`holding-${kind}`); };
const clearTargets = () => { boardEl.querySelectorAll('.target,.near').forEach((e) => e.classList.remove('target', 'near')); boardEl.classList.remove('holding-card', 'holding-stamp', 'holding-pin'); };
const distTo = (r, x, y) => Math.hypot(Math.max(r.left - x, 0, x - r.right), Math.max(r.top - y, 0, y - r.bottom));
function nearest(x, y) { if (!held) return null; let best = null, bd = 60; for (const t of dropTargets(held.kind)) { const d = distTo(t.el.getBoundingClientRect(), x, y); if (d < bd || (d === 0 && best && best.d > 0)) { bd = d; best = { ...t, d }; } } return best; }
function glowNear(x, y) { const n = nearest(x, y); boardEl.querySelectorAll('.near').forEach((e) => e.classList.remove('near')); if (n) n.el.classList.add('near'); }
function putBack(soft) { if (!held) return; const h = held; held = null; clearTargets(); ghost.hidden = true; h.el.classList.remove('lifted'); leanIn(null); if (soft) { voice('leaf'); beep(300, 0.05, 'sine', 0.02); } band(); }
function placeOn(t) { const h = held; held = null; clearTargets(); ghost.hidden = true; h.el.classList.remove('lifted'); leanIn(null);
  if (h.kind === 'card') { if (t.k === 'tray') unpinCard(h.n); else { const [theory, strip] = t.k.split(':'); pinCard(h.n, theory, strip); } }
  else if (h.kind === 'stamp') stampSlip(t.k.split(':')[1]);
  else if (h.kind === 'pin') pinOn(t.k.split(':')[1]); }

// ---- pinning the evidence -----------------------------------------------------------------------------------------------------------------------
function pinCard(n, theory, strip) { const was = pins[n]; if (was && was.theory === theory && was.strip === strip) { band(); return; }
  pins[n] = { theory, strip }; pinOrder = [...pinOrder.filter((k) => k !== n), n]; decide(`pin ${n} ${theory} ${strip}`); if (weighed) dirty = true;
  if (asked && asked.card === n && asked.answer === 'yes') asked.moved = true;
  voice('pin'); beep(520 + pinnedCount() * 40, 0.08); placeCards(); const e = cardEl[n]; e.classList.remove('popin'); void e.offsetWidth; e.classList.add('popin');
  const who = BODY[CARDS[n].who]; if (who && who.nod) who.nod(); setTimeout(() => { kid.nod && kid.nod(); }, 250); if (Math.random() < 0.6) setTimeout(murmur, 300);
  if (step === 'ask') step = 'pin'; saveRecord(); band(pinWords(n)); }
// (backlog plan 8.3) after the child's own pin: the reason when the pin agrees with the table (and, for a card that fits two theories, the line beside
// its second thread), the plain line when the card says nothing about this theory, and only the card's own words when the pin goes against the table
function pinWords(n) { const c = CARDS[n], p = pins[n], st = standOf(n); if (!p || st === 'against') return [c.text];
  const out = [reasonLine(c, p.theory)], other = alsoFits(c, p.theory, p.strip); if (other) out.push(bothLine(other)); return out; }
function unpinCard(n) { if (!pins[n]) { band(); return; } delete pins[n]; pinOrder = pinOrder.filter((k) => k !== n); decide(`unpin ${n}`); if (weighed) dirty = true;
  for (const [id, v] of Object.entries(stamps)) if (v.reason === n && !reasonHolds(id, n)) v.reason = null;
  voice('leaf'); placeCards(); saveRecord(); band([CARDS[n].text]); }

// ---- the band: Florence's words and the one thing to do ------------------------------------------------------------------------------------------
const tool = (kind) => { const b = document.createElement('button'); b.className = `tool ${kind}`; b.dataset.tool = kind; b.setAttribute('aria-label', W[kind]);
  b.innerHTML = kind === 'stamp' ? `<svg viewBox="0 0 60 60" aria-hidden="true"><rect x="22" y="4" width="16" height="22" rx="6" class="wood"/><rect x="26" y="24" width="8" height="10" class="wood2"/><rect x="10" y="33" width="40" height="10" rx="2" class="metal"/><rect x="12" y="43" width="36" height="7" rx="1" class="rubber"/></svg><span>${esc(W.stamp)}</span>`
    : `<svg viewBox="0 0 60 60" aria-hidden="true"><path d="M30 30 L30 56" class="needle"/><circle cx="30" cy="22" r="14" class="head"/><circle cx="25" cy="17" r="4" class="shine"/></svg><span>${esc(W.pin)}</span>`;
  b.onpointerdown = (ev) => press(ev, { kind, el: b }); b.onclick = (ev) => ev.preventDefault(); b.onpointerenter = () => voice(kind === 'stamp' ? 'chink' : 'leaf'); return b; };
let weighBtn = null;
function band(extra = null) { if (document.body.dataset.instruct) return; if (['presenting', 'result', 'weighing', 'loading', 'returning', 'arriving', 'told', 'finished', 'report'].includes(step)) return; const say = [], tray = [];
  if (step === 'ask') return;
  if (step === 'reason') { ui({ say: extra || [W.whySay], tray: [] }); return; }
  if (!weighed) { if (extra) say.push(...extra); else { if (FOUND.meadow) say.push(W.meadow); say.push(W.start); } if (asked && asked.answer === 'yes' && !extra) say.splice(0, say.length, W.moveIt);
    if (pinnedCount() >= 6) { weighBtn = btn(W.weigh, 'sun', () => weighPress()); tray.push(weighBtn); } }
  else { if (extra) say.push(...extra); else if (!validStamps().length) say.push(stampNext ? W.stampSay : boardWords(weighed)); else say.push(W.pinSay); if (dirty && !extra) say.push(W.changed);
    if (!validStamps().length && !stampNext && !extra) { step = 'stamp'; const nb = btn(W.nextW, 'sun ins-next', () => { if (stampNext) return; stampNext = true; chime(); band(); }); nb.dataset.instruct = 'hold'; ui({ say, tray: [nb] }); return; }
    if (!validStamps().length) { step = 'stamp'; tray.push(tool('stamp')); }
    else { step = pinTheory ? 'ready' : 'choose'; if (!pinTheory) tray.push(tool('pin')); tray.push(tool('stamp')); if (pinTheory) tray.push(report && report.done ? btn(W.present, 'sun', () => present()) : btn(B.open, 'sun', () => writeReport())); }
    tray.push(btn(W.weighAgain, '', () => weigh(true))); }
  ui({ say, tray }); boardEl.classList.toggle('pinStep', step === 'choose'); }

// ---- Florence's one look over the board, and the weighing ------------------------------------------------------------------------------------------
function weighPress() { if (step !== 'pin') return; moved('weigh');
  looked = true; { const n = contradiction(); if (n) { askedCards.push(n); asked = { card: n, answer: null }; step = 'ask'; saveRecord(); cardEl[n].classList.add('asked');
      ui({ say: [askWords(n)], tray: [btn(W.yes, 'sun', () => answerAsk('yes')), btn(W.no, 'sun', () => answerAsk('no'))] }); voice('chink'); return; } }
  weigh(false); }
function answerAsk(a) { if (step !== 'ask') return; asked.answer = a; decide(`answer ${a}`); cardEl[asked.card].classList.remove('asked'); saveRecord();
  if (a === 'yes') { step = 'pin'; cardEl[asked.card].classList.add('look'); setTimeout(() => cardEl[asked.card].classList.remove('look'), 2600); band(); } else { step = 'pin'; weighPress(); } }
let weighing = false, weighTook = null;   // weighTook: how long the last first-time weighing took (for the checks, window.wild.weighTook)
async function weigh(again) { if (weighing || !['pin', 'stamp', 'choose', 'ready', 'ask'].includes(step)) return; if (pinnedCount() < 1) return; weighing = true; heldBreath(); if (held) putBack(false); hideNote();
  const was = step; step = 'weighing'; ui({ say: [], tray: [] }); const b = boardNow(), seq = [];
  // (backlog plan 8.3) each pinned card moves every theory that the table says it moves: a card that fits two theories pulls both
  for (const n of pinOrder) for (const t of THEORIES) for (const c of b[t.id].cards) if (c.n === n) seq.push({ n, t: t.id, d: c.dir });
  if (weighs > 0) marks.push({ ...Object.fromEntries(THEORIES.map((t) => [t.id, Math.round(shown[t.id])])) }); if (marks.length > 4) marks.shift();
  // (plan round 2, item 4) each move takes 0.6 seconds, swings 6 pixels past its place and settles back in 0.4 seconds
  const os = 6 / (G ? G.stepPx : 12);
  if (again && weighed) { const from = { ...shown }, total = THEORIES.reduce((a, t) => a + Math.abs(b[t.id].net - from[t.id]), 0); waited(1.0); tries++;
    seq.forEach((q) => cardEl[q.n].classList.add('pull')); voice('creak');
    let lastStep = -1; await tw(0.6, (k) => { const e = ease(k); for (const t of THEORIES) { const d = b[t.id].net - from[t.id]; shown[t.id] = from[t.id] + d * e + Math.sign(d) * os * e; } const st = Math.floor(e * total); if (st !== lastStep && total) { lastStep = st; beep(440 + st * 30, 0.06, 'triangle', 0.03); } placeTheories(); });
    await tw(0.4, (k) => { const e = ease(k); for (const t of THEORIES) { const d = b[t.id].net - from[t.id]; shown[t.id] = b[t.id].net + Math.sign(d) * os * (1 - e); } placeTheories(); });
    seq.forEach((q) => cardEl[q.n].classList.remove('pull')); }
  // (repairs after the release of 9 December, repair 6, point 47) with more than six cards pinned, each card's move is shortened so that the whole
  // weighing takes no more than 6 seconds: each card takes 6 divided by the number of cards, split 60 to 40 between the move and the settle
  else { for (const t of THEORIES) shown[t.id] = 0; placeTheories(); const per = seq.length > 6 ? 6 / seq.length : 1.0; waited(seq.length * per); const run = { hunter: 0, pipe: 0, weed: 0 };
    weighTook = performance.now();
    for (const q of seq) { const e = cardEl[q.n]; e.classList.add('pull'); const a = run[q.t]; run[q.t] += q.d; beep(q.d > 0 ? 520 + run[q.t] * 45 : 360 + run[q.t] * 25, 0.09, 'triangle', 0.04); voice('rope');
      await tw(per * 0.6, (k) => { shown[q.t] = a + q.d * (1 + os) * ease(k); placeTheories(); });
      await tw(per * 0.4, (k) => { shown[q.t] = a + q.d * (1 + os * (1 - ease(k))); placeTheories(); }); e.classList.remove('pull'); }
    weighTook = { cards: seq.length, perCard: Math.round(per * 1000) / 1000, planned: Math.round(seq.length * per * 100) / 100, ms: Math.round(performance.now() - weighTook) }; }
  for (const t of THEORIES) shown[t.id] = b[t.id].net; placeTheories(); weighed = b; weighs++; dirty = false; drawMoved();
  if (new Set(pinOrder.filter((n) => pins[n]).map((n) => pins[n].theory)).size >= 2) discFound(DISCOVERIES, 'board.weigh', { at: themEl[highest(b)[0]].querySelector('.tcard') });
  // the people look up at the highest card, and murmur when it settles
  const top = highest(b)[0], tc = themEl[top].querySelector('.tcard').getBoundingClientRect(), vr = view.getBoundingClientRect(), w = onBoard(tc.left - vr.left + tc.width / 2, tc.top - vr.top);
  lookAt(w[0], w[2] + 0.6); murmur(); setTimeout(() => chime(), 150); weighing = false; saveRecord();
  step = was === 'ask' ? 'pin' : was; if (step === 'pin') step = 'stamp';
  // what the board shows comes first, on its own; the next instruction follows a moment later, so that the band never holds both at once
  // (backlog plan 12.3) the board's words are held with "Next" (shared instruct rule), instead of being replaced by the stamp's instruction after 3.6 seconds
  stampNext = false; band(); }
let stampNext = true;
// under each theory, in one line, the cards that moved it: their small pictures, with an arrow up or down
function drawMoved() { for (const t of THEORIES) { const el = themEl[t.id].querySelector('.moved'), x = weighed ? weighed[t.id] : null;
    el.innerHTML = x ? x.cards.map((c) => `<span class="${c.dir > 0 ? 'up' : 'dn'}"><img alt="" src="${cardEl[c.n].querySelector('img').src}"><i>${c.dir > 0 ? '▲' : '▼'}</i></span>`).join('') : ''; }
  if (G) { const g = G; G = null; layoutBoard(g.w, g.h); } }

// ---- the stamp, and the card that shows why --------------------------------------------------------------------------------------------------------
async function stampSlip(id) { if (stamps[id]) return; stamps[id] = { reason: null }; decide(`stamp ${id}`); voice('stamp'); beep(120, 0.12, 'square', 0.05);
  const e = slipEl[id]; e.classList.add('stamped'); e.querySelector('.print').hidden = false; e.classList.remove('thump'); void e.offsetWidth; e.classList.add('thump'); saveRecord();
  if (G) { const g = G; G = null; layoutBoard(g.w, g.h); }
  if (!anyReason(id)) { step = validStamps().length ? (pinTheory ? 'ready' : 'choose') : 'stamp'; band([W.never]); return; }
  reasonFor = id; step = 'reason'; boardEl.classList.add('reasoning'); ui({ say: [W.whySay], tray: [] }); }
function chooseReason(n) { if (step !== 'reason' || !reasonFor) return; const id = reasonFor;
  if (reasonHolds(id, n)) { stamps[id].reason = n; decide(`reason ${id} ${n}`); reasonFor = null; boardEl.classList.remove('reasoning'); voice('rope'); beep(660, 0.1); drawStrings(); saveRecord();
    const who = BODY[CARDS[n].who]; if (who && who.nod) who.nod(); discFound(DISCOVERIES, 'board.stamp', { at: slipEl[id] }); step = pinTheory ? 'ready' : 'choose'; band(); return; }
  // the string falls away softly
  const br = boardEl.getBoundingClientRect(), a = slipEl[id].getBoundingClientRect(), c = cardEl[n].getBoundingClientRect(), sx = br.width / G.w, sy = br.height / G.h, ax = (a.left - br.left) / sx + 2, ay = (a.top - br.top + a.height / 2) / sy, bx = (c.left - br.left + c.width / 2) / sx, by = (c.top - br.top + c.height / 2) / sy;
  decide(`reason tried ${id} ${n}`); beep(260, 0.12, 'sine', 0.03);
  tw(0.9, (k) => { falling = `<path class="why fall" style="opacity:${(1 - k).toFixed(2)}" d="M${ax},${ay} Q${(ax + bx) / 2},${Math.max(ay, by) + 30 + k * 120} ${bx},${by + k * 60}"/>`; drawStrings(); }).then(() => { falling = ''; drawStrings(); });
  ui({ say: [W.wrong], tray: [] }); }
function liftStamp(id) { if (!stamps[id] || !['stamp', 'choose', 'ready', 'reason'].includes(step)) return; delete stamps[id]; if (reasonFor === id) { reasonFor = null; boardEl.classList.remove('reasoning'); }
  const e = slipEl[id]; e.classList.remove('stamped'); e.querySelector('.print').hidden = true; voice('leaf'); decide(`lift ${id}`); drawStrings(); saveRecord(); if (G) { const g = G; G = null; layoutBoard(g.w, g.h); }
  step = validStamps().length ? (pinTheory ? 'ready' : 'choose') : 'stamp'; band(); }

// ---- the detective's pin ---------------------------------------------------------------------------------------------------------------------------
function pinOn(id) { pinTheory = id; decide(`pin theory ${id}`); voice('pin'); beep(880, 0.08); pinEl.hidden = false; pinEl.classList.remove('popin'); void pinEl.offsetWidth; pinEl.classList.add('popin'); placeCards();
  const tc = themEl[id].querySelector('.tcard').getBoundingClientRect(), vr = view.getBoundingClientRect(), w = onBoard(tc.left - vr.left + tc.width / 2, tc.top - vr.top); lookAt(w[0], w[2] + 0.6); murmur(); if (folded) folded.set(reportSlips()); saveRecord(); step = 'ready'; band(); }

// ---- the case report (../../game/PART-2-PLAN.md section 5): after the pin, before presenting ----------------------------------------------------------
// the seen slip: the child's own found card on "Fits" under the pinned theory with the greatest weight for it (the first pinned if two are equal), else the first
// found card pinned anywhere, else finding 10
function seenCard() { const found = (n) => CARDS[n] && !CARDS[n].alt; let best = null, w = -Infinity;
  for (const n of pinOrder) { const p = pins[n]; if (!p || p.theory !== pinTheory || p.strip !== 'fits' || !found(n)) continue; const x = weighsOf(CARDS[n])[pinTheory] || 0; if (x > w) { w = x; best = n; } }
  return best ?? pinOrder.find(found) ?? 10; }
const cardPic = (n) => PIC.card[CARDS[n].alt ? `${n}alt` : n] || PIC.card[n];
const reportSlips = () => [{ row: 'seen', pic: cardPic(report.seen), text: CARDS[report.seen].text }, { row: 'worked', pic: PIC.theory[pinTheory], text: B.worked[pinTheory] }, { row: 'unknown', pic: cardPic(10), text: B.unknown, mark: true }];
const showFolded = () => { if (!folded) folded = foldedReport(stripEl.tray, reportSlips()); };
function writeReport() { if (step !== 'ready' || !pinTheory || (report && report.done)) return; if (held) putBack(false); hideNote(); rangerSay.hidden = true; moved('report'); step = 'report'; report = { seen: seenCard(), sentBack: 0, done: false }; ui({ say: [], tray: [] });
  const done = async (sheet, dim) => { report.done = true; showFolded(); const a = sheet.getBoundingClientRect(), z = folded.el.getBoundingClientRect(); folded.el.style.visibility = 'hidden'; voice('leaf');
    dim.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 500 / SPEED, fill: 'forwards' });
    sheet.animate([{ transform: 'translate(-50%, -50%)' }, { transform: `translate(calc(-50% + ${z.left + z.width / 2 - a.left - a.width / 2}px), calc(-50% + ${z.top + z.height / 2 - a.top - a.height / 2}px)) scale(${z.width / a.width}, ${z.height / a.height}) rotate(-3deg)` }], { duration: 500 / SPEED, easing: 'ease-in-out', fill: 'forwards' });
    await wait(0.5); folded.el.style.visibility = ''; reportNow.close(); reportNow = null; saveRecord(); step = 'ready'; band([B.done]); };
  done.nod = async () => { for (const p of Object.values(BODY)) if (p.visible && p.nod) p.nod(); murmur(); };
  reportNow = openReport({ ov, slips: reportSlips(), onSentBack: (r) => { report.sentBack++; decide(`report: ${r} sent back`); }, onPlaced: (r) => decide(`report: ${r}`), onDone: done }); }
let reportNow = null;

// =====================================================================================================================================================
// Presenting the case: the camera turns once to the people, who face the child; Florence reads the case from the board; the people answer
// =====================================================================================================================================================
// (repair of 7 Dec 2026: the people step a little nearer to the child than before, because they are drawn smaller in this room; so they stand at
// least 220 pixels tall when they face the child)
const PSPOT = { ranger: [CX + 1.0, WZ + 3.95], angler: [CX + 2.05, WZ + 3.55], scientist: [CX + 3.05, WZ + 3.75], kid: [CX + 1.75, WZ + 4.85], mum: [CX + 2.6, WZ + 5.0], dad: [CX + 3.4, WZ + 4.35] };
const faceCam = (x, z) => Math.atan2(PRES.eye[0] - x, PRES.eye[2] - z);
async function walkPeople(to, sec) { const from = {}; for (const [k, p] of Object.entries(BODY)) { from[k] = p.getWorldPosition(new THREE.Vector3()); from[k].r = p.rotation.y; }
  if (to === PSPOT && angler.sit) angler.sit(false); if (angler.stool) angler.stool.visible = to !== PSPOT;
  await tw(sec, (k) => { const e = ease(k); for (const [n, p] of Object.entries(BODY)) { const a = from[n], b = to[n], bx = b[0], bz = b[1], tr = to === PSPOT ? faceCam(bx, bz) : b[2];
      const x = a.x + (bx - a.x) * e, z = a.z + (bz - a.z) * e; const lp = p.parent.worldToLocal(new THREE.Vector3(x, F, z)); p.position.copy(lp);
      const walkDir = Math.atan2(bx - a.x, bz - a.z), moving = Math.hypot(bx - a.x, bz - a.z) > 0.2; let r = moving && k < 0.8 ? walkDir : tr; let d = r - p.rotation.y; d = Math.atan2(Math.sin(d), Math.cos(d)); p.rotation.y += d * Math.min(1, 0.12 + k * 0.3); } });
  for (const [n, p] of Object.entries(BODY)) p.rotation.y = to === PSPOT ? faceCam(to[n][0], to[n][1]) : to[n][2];
  if (to !== PSPOT) { if (angler.sit) angler.sit(true, 0.5); } }
async function present() { if (!['ready'].includes(step) || !pinTheory || !validStamps().length || !(report && report.done)) return; if (held) putBack(false); hideNote(); moved('present');
  if (dirty || !weighed) { await weigh(true); step = 'ready'; }
  step = 'presenting'; ui({ say: [], tray: [] }); presented++; const sec = presented > 1 ? 1.5 : 3; waited(sec);
  // (plan round 2, item 4) from the start of presenting, nothing on the board is yellow and the stamp cannot be lifted (level.css, .cboard.away)
  boardEl.classList.add('away'); await closing();
  for (const p of Object.values(BODY)) p.visible = true;
  await Promise.all([walkPeople(PSPOT, sec * 0.95), camGo(PRES, sec)]);   // (8 Dec 2026) the people have arrived before the result
  const b = weighed, hi = highest(b), ok = hi.includes(pinTheory); step = 'result'; saveRecord(); if (ok && report.sentBack <= 1) discFound(DISCOVERIES, 'board.case', { at: [innerWidth / 2, innerHeight * 0.4] }); chime(); if (ok) bright(); setTimeout(() => beep(392, 0.6, 'sine', 0.04), 120);
  ui({ say: [caseWords()], tray: [] });
  await wait(0.9);
  rangerSay.innerHTML = `<b>The ranger</b><p>${esc(ok ? W.rangerYes : W.rangerNo(TH[pinTheory].name, TH[hi[0]].name))}</p>`; speakable(rangerSay); rangerSay.hidden = false; layout(); ranger.face('smile'); if (ok) { angler.nod(); setTimeout(() => angler.nod(), 900); ranger.wave && ranger.wave(); } else ranger.nod();
  await wait(0.6); const last = FRAMED && NEXT ? NEXT : W.map;
  // (the brief: when the pinned theory is the highest there is one button only; otherwise "Move my pin" and the last button)
  ui({ say: [caseWords()], tray: ok ? [btn(last, 'sun', goMap)] : [btn(W.movePin, 'sun', () => backToBoard(true)), btn(last, 'sun', goMap)] });
  if (!endSent) { endSent = true; tell('end'); setTimeout(jingle, 600); } }
function goMap() { if (step !== 'result') return; moved('map'); mapPressed = true; beep(660, 0.1); saveRecord(); tell('next'); }
async function backToBoard(movePin) { if (step !== 'result') return; tries++; decide(movePin ? 'move my pin' : 'back to the board'); step = 'returning'; rangerSay.hidden = true; ui({ say: [], tray: [] });
  closeOff = {}; for (const t of THEORIES) themEl[t.id].style.opacity = ''; glowCards.clear();
  walkPeople(HOME, 0.75); await camGo({ eye: EYE0, at: AT0, tan: TAN0 }, 0.8); boardEl.classList.remove('away'); step = 'choose'; layout(); if (G) { const g = G; G = null; layoutBoard(g.w, g.h); }
  for (const [k, v] of Object.entries(HOME)) standAt(BODY[k], v); fitPeople(); step = pinTheory ? 'ready' : 'choose'; band(movePin ? [W.pinSay] : null); }
// (plan round 2, item 4) the closing picture: the chosen theory lowers to the middle of the height its card can hang in, its strings glow white
// for 1 second one after another (0.15 seconds apart), and the other two rise to the top and dim to 60 per cent
async function closing() { if (!G || !pinTheory) return; const cur = {}; for (const t of THEORIES) cur[t.id] = G.top0 - clampNet(shown[t.id]) * G.stepPx;
  const ch = themEl[pinTheory].querySelector('.tcard').offsetHeight, lowY = G.stripTop + 3 - 8 - ch, mid = (22 + lowY) / 2, to = {};
  for (const t of THEORIES) to[t.id] = t.id === pinTheory ? mid - cur[t.id] : Math.min(0, 22 - cur[t.id]);
  voice('rope'); await tw(0.6, (k) => { const e = ease(k); for (const t of THEORIES) { closeOff[t.id] = to[t.id] * e; if (t.id !== pinTheory) themEl[t.id].style.opacity = String(1 - 0.4 * e); } placeTheories(); });
  const list = pinOrder.filter((n) => pins[n] && pins[n].theory === pinTheory);
  list.forEach((n, i) => setTimeout(() => { glowCards.add(n); drawStrings(); beep(700 + i * 40, 0.06, 'sine', 0.03); setTimeout(() => { glowCards.delete(n); drawStrings(); }, 1000 / SPEED); }, i * 150 / SPEED));
  await wait(list.length * 0.15 + 1.0); }
// (plan round 2, item 4) a person whose body crosses the left or right edge of the picture moves towards the middle of the room by the least
// amount that brings them 12 pixels inside it; if that makes them cover the tray or the machines' answers by more than 10 pixels, they are not
// drawn in the board view. People cut by the bottom edge stay as they are.
function fitPeople() { if (!view.clientWidth || !G || ['presenting', 'result', 'returning'].includes(step)) return; const W2 = view.clientWidth;
  const bl = parseFloat(boardEl.style.left) || 0, bt = parseFloat(boardEl.style.top) || 0;
  const tray = { l: bl + G.pad, r: bl + G.pad + parseFloat(stripEl.tray.style.width), t: bt + G.trayTop, b: bt + G.trayTop + G.trayH }, clipR = { l: bl + G.clipX, r: bl + G.clipX + G.clipW, t: bt + G.pad, b: bt + G.h - G.pad };
  // (the box is taken over the parts that are drawn only: a hidden rod or pole must not count)
  const box = (p) => { p.updateMatrixWorld(true); const bb = new THREE.Box3(), part = new THREE.Box3(), xs = [], ys = [];
    p.traverseVisible((o) => { if (o.isMesh && o.geometry) { if (!o.geometry.boundingBox) o.geometry.computeBoundingBox(); part.copy(o.geometry.boundingBox).applyMatrix4(o.matrixWorld); bb.union(part); } }); for (const X of [bb.min.x, bb.max.x]) for (const Y of [bb.min.y, bb.max.y]) for (const Z of [bb.min.z, bb.max.z]) { const q = proj(X, Y, Z); xs.push(q[0]); ys.push(q[1]); }
    return { l: Math.min(...xs), r: Math.max(...xs), t: Math.min(...ys), b: Math.max(...ys) }; };
  const over = (a, c) => Math.min(a.r, c.r) - Math.max(a.l, c.l) > 10 && Math.min(a.b, c.b) - Math.max(a.t, c.t) > 10;
  // (each time from the person's own place beside the board, so that the same window always gives the same answer)
  fitPeople.last = {};
  for (const [k, p] of Object.entries(BODY)) { if (HOME[k]) standAt(p, HOME[k]); p.visible = true; const b = box(p); let dpx = 0; if (b.l < 12) dpx = 12 - b.l; else if (b.r > W2 - 12) dpx = W2 - 12 - b.r;
    fitPeople.last[k] = { l: Math.round(b.l), r: Math.round(b.r), moved: Math.round(dpx) }; if (!dpx) continue;
    const wp = p.getWorldPosition(new THREE.Vector3()), d = Math.max(0.5, EYE0[2] - wp.z); wp.x += dpx * 2 * TAN0 * d / W2; wp.y = F; p.position.copy(p.parent ? p.parent.worldToLocal(wp) : wp);
    const b2 = box(p); fitPeople.last[k].after = [Math.round(b2.l), Math.round(b2.r)]; if (over(b2, tray) || over(b2, clipR)) { p.visible = false; fitPeople.last[k].hidden = true; } } }

// ---- the pile of evidence in the top right: four small pictures that fill in as levels 1 to 4 are done (not a score, no numbers) ------------------
const evid = document.createElement('div'); evid.className = 'evid'; evid.setAttribute('role', 'img');
{ const pics = ['<rect x="4" y="6" width="22" height="18" rx="3"/><circle cx="15" cy="15" r="5"/>', '<ellipse cx="15" cy="19" rx="6" ry="5"/><circle cx="8" cy="10" r="2.6"/><circle cx="13" cy="7" r="2.6"/><circle cx="18" cy="7" r="2.6"/><circle cx="23" cy="10" r="2.6"/>', '<path d="M11 4h8M12 4v17a3 3 0 0 0 6 0V4"/><path d="M12 14h6"/>', '<path d="M4 8l7-3 8 3 7-3v18l-7 3-8-3-7 3z"/><path d="M11 5v18M19 8v18"/>'];
  evid.innerHTML = pics.map((d) => `<svg viewBox="0 0 30 30" aria-hidden="true">${d}</svg>`).join(''); const top = document.querySelector('.top'); if (top) top.insertBefore(evid, $('label'));
  const got = [!!REC.cameras, !!REC.ripple, !!REC.water, !!REC.picture]; evid.querySelectorAll('svg').forEach((e, i) => e.classList.toggle('on', got[i])); evid.setAttribute('aria-label', `Your evidence: ${got.filter(Boolean).length} kinds`); }

// =====================================================================================================================================================
// Aliveness, the frame and the start
// =====================================================================================================================================================
const life = alive(s, R); for (const l of LAMPS) life.add(l);
for (const w2 of WIN) { w2.userData.machine = true; w2.act = () => { voice('plink'); return Promise.resolve(); }; life.add(w2); }
// the station's middle hanging lamp hangs between the camera and the top of the board, and its light made a bright glare there: it is kept dark
const midLamp = ST.lights && ST.lights[1];
s.tick = (t, dt) => { R.tick(t, dt); if (midLamp) midLamp.intensity = 0; tickLean(dt); for (const l of LAMPS) l.bulb.material.color.setScalar(2.1 + Math.sin(t * 7.3 + l.position.x) * 0.04).multiply(new THREE.Color('#ffb066')); if (step === 'presenting' || step === 'result' || weighing) drawStrings(); };
setScene(s); start();
window.addEventListener('resize', () => { lastKey = ''; });
window.wild = { get step() { return step; }, endArrive: () => arriveEnd && arriveEnd(), tryCard: () => tellTryCard, get ready() { return ready; }, record: () => { try { return localStorage.getItem(KEY) || ''; } catch (e) { return ''; } }, counts, decisions: decisionLog,
  get report() { return report ? { ...report } : null; },
  florence: () => $('say').innerText, ranger: () => (rangerSay.hidden ? '' : rangerSay.innerText), heights: () => ({ ...shown }), board: () => ({ pins: { ...pins }, stamps: JSON.parse(JSON.stringify(stamps)), pinTheory, weighed: weighed ? Object.fromEntries(THEORIES.map((t) => [t.id, weighed[t.id].net])) : null }),
  cards: () => CARD_LIST.map((c) => ({ n: c.n, text: c.text, alt: !!c.alt })), found: FOUND, get weighTook() { return weighTook; },
  // (plan round 2, item 4) which sizes the board took, whether everything fitted, and who is drawn
  fit: () => (G ? { stepPx: G.stepPx, stub: [G.big, G.small], pic: G.pic, fits: G.fits, lowest: Math.round(G.lowest), headings: Math.round(G.stripTop + 3), theories: Object.fromEntries(THEORIES.map((t) => [t.id, Math.round(parseFloat(themEl[t.id].querySelector('.tcard').style.top))])), drawn: Object.fromEntries(Object.entries(BODY).map(([k, p]) => [k, p.visible])), people: fitPeople.last } : null),
  // for the proof scripts: what the board says, worked out again from the pins by the one function, beside what is shown
  check: () => { const b = boardNow(), steps = {}; for (const t of THEORIES) { const g2 = svg.querySelectorAll('g.steps')[THEORIES.indexOf(t)]; steps[t.id] = g2 ? g2.querySelectorAll('line:not(.zero):not(.was)').length : null; }
    return { nets: Object.fromEntries(THEORIES.map((t) => [t.id, b[t.id].net])), shown: { ...shown }, steps, words: boardWords(b), dirty }; },
  // the height of each person in the picture, in pixels (for the rule that they stay at least 170, and 220 when the case is presented)
  people: () => Object.fromEntries(Object.entries(BODY).map(([k, p]) => { p.updateMatrixWorld(true); const bb = new THREE.Box3().setFromObject(p), a = proj((bb.min.x + bb.max.x) / 2, bb.min.y, (bb.min.z + bb.max.z) / 2), b2 = proj((bb.min.x + bb.max.x) / 2, bb.max.y, (bb.min.z + bb.max.z) / 2);
    const xs = []; for (const X of [bb.min.x, bb.max.x]) for (const Y of [bb.min.y, bb.max.y]) for (const Z of [bb.min.z, bb.max.z]) xs.push(proj(X, Y, Z)[0]);
    return [k, { tall: Math.round(a[1] - b2[1]), x: Math.round(a[0]), top: Math.round(b2[1]), left: Math.round(Math.min(...xs)), right: Math.round(Math.max(...xs)) }]; })),
  // where the board lies in the picture, in pixels (for the check that nobody stands behind it)
  boardBox: () => { const r = boardEl.getBoundingClientRect(), v = view.getBoundingClientRect(); return { left: Math.round(r.left - v.left), right: Math.round(r.right - v.left), w: Math.round(v.width), h: Math.round(v.height) }; } };

// ---- (backlog plan 8.1) the cards arrive from the case file, one at a time in the order of the chain, each with the name of its level above it -------
let arriveEnd = null;
async function arrive() { if (!G) return; const fold = mk('cfolder', boardEl), tr = bx(stripEl.tray), fx = tr.x + tr.w / 2 - 60, fy = tr.y + tr.h / 2 - 40;
  fold.style.left = `${fx}px`; fold.style.top = `${fy}px`; boardEl.classList.add('arriving'); for (const c of CARD_LIST) cardEl[c.n].style.visibility = 'hidden';
  ui({ say: [], tray: [] }); let over = false; const lbls = [];
  const end = () => { if (over) return; over = true; for (const c of CARD_LIST) { const e = cardEl[c.n]; e.style.visibility = ''; e.getAnimations().forEach((a) => a.finish()); } };
  arriveEnd = end; const skip = (ev) => { if (ev.button === 0) end(); }; addEventListener('pointerdown', skip, true);
  for (const c of CARD_LIST) { if (over) break; const e = cardEl[c.n], b = bx(e); e.style.visibility = '';
    const lb = mk('from', boardEl); lb.textContent = c.levelName; lb.style.left = `${b.x + b.w / 2}px`; lb.style.top = `${b.y - 4}px`; lbls.push(lb);
    e.animate([{ translate: `${fx + 60 - b.x - b.w / 2}px ${fy + 40 - b.y - b.h / 2}px`, scale: 0.5, opacity: 0 }, { translate: '0px 0px', scale: 1, opacity: 1 }], { duration: 420 / SPEED, easing: 'cubic-bezier(.2,.8,.3,1.1)' });
    voice('leaf'); beep(560 + CARD_LIST.indexOf(c) * 30, 0.05, 'triangle', 0.025); await wait(0.48); }
  end(); removeEventListener('pointerdown', skip, true); arriveEnd = null; await wait(0.5);
  fold.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 400 / SPEED }).finished.then(() => fold.remove()); for (const lb of lbls) lb.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 400 / SPEED }).finished.then(() => lb.remove());
  boardEl.classList.remove('arriving'); }
// ---- (backlog plan 8.1, item 3) three pages: your findings and the three theories; pin one card (tried by the child); then weigh the board ----------
let tellTryCard = null;
async function tellBoard() { step = 'told'; const one = CARD_LIST.find((c) => !pins[c.n]), oneEl = one && cardEl[one.n];
  const tryOn = (on) => { for (const e of [oneEl, ...Object.entries(stripEl).filter(([k]) => k !== 'tray').map(([, v]) => v)]) if (e) { if (on) e.setAttribute('data-instruct-try', ''); else e.removeAttribute('data-instruct-try'); } };
  tellTryCard = one ? one.n : null;
  await pages([
    { say: [W.told[0], W.dotted], show: () => point([stripEl.tray, ...THEORIES.map((t) => themEl[t.id].querySelector('.tcard'))]), hide: () => point(null) },
    { say: [W.told[1]], show: () => { tryOn(true); step = 'pin'; point(oneEl); }, hide: () => { tryOn(false); if (step === 'pin') step = 'told'; point(null); },
      tryIt: { ready: () => pinnedCount() > 0,
        showMe: () => { const to = stripEl['weed:fits']; return showHand([{ at: oneEl, press: true, then: () => oneEl.classList.add('lifted') }, { at: to, ms: 900, press: true, then: () => { to.classList.add('near'); oneEl.classList.remove('lifted'); setTimeout(() => to.classList.remove('near'), 600); } }]); } } },
    { say: [W.told[2]], show: () => point(null) },
  ], { say: says, tray: (els) => setTray(els), button: btn, seen: 'wildlife.board.told', words: { next: W.nextW } });
  tryOn(false); point(null); tellTryCard = null; }
// ---- (backlog plan 8.4) the board rebuilt from the record ---------------------------------------------------------------------------------------
function restoreBoard(B0) { rangerSay.hidden = true;
  for (const k of B0.order) { const n = +k, p = B0.pins && B0.pins[k]; if (CARDS[n] && p && THEORIES.some((t) => t.id === p.theory) && (p.strip === 'fits' || p.strip === 'not')) { pins[n] = { theory: p.theory, strip: p.strip }; pinOrder.push(n); } }
  weighs = +B0.weighs || 0; tries = +B0.tries || 0; looked = !!B0.looked; askedCards = Array.isArray(B0.askedCards) ? B0.askedCards.filter((n) => CARDS[n]) : []; asked = B0.asked || null;
  if (weighs > 0 && pinnedCount()) { weighed = boardNow(); for (const t of THEORIES) shown[t.id] = weighed[t.id].net; }
  for (const st of Array.isArray(B0.stamps) ? B0.stamps : []) if (st && SL[st.slip]) { stamps[st.slip] = { reason: st.reason != null && CARDS[st.reason] && reasonHolds(st.slip, st.reason) ? st.reason : null }; const e = slipEl[st.slip]; e.classList.add('stamped'); e.querySelector('.print').hidden = false; }
  if (B0.pinned && TH[B0.pinned] && weighed) { pinTheory = B0.pinned; pinEl.hidden = false; }
  if (B0.report && B0.report.done && pinTheory) { report = { seen: CARDS[B0.report.seen] ? +B0.report.seen : 10, sentBack: +B0.report.sentBack || 0, done: true }; showFolded(); }
  if (G) { const g = G; G = null; layoutBoard(g.w, g.h); } drawMoved(); placeCards();
  const onward = () => (!weighed ? 'pin' : !validStamps().length ? 'stamp' : pinTheory ? 'ready' : 'choose');
  if (B0.presented && weighed && pinTheory) { step = 'finished'; presented = 1; endSent = true;
    ui({ say: [caseWords()], tray: [btn(W.change, 'sun', () => { if (step !== 'finished') return; decide('change my board'); step = onward(); band(); }), btn(W.close, '', () => { if (step !== 'finished') return; mapPressed = true; tell('next'); })] }); return; }
  step = onward(); stampNext = true; band(); }
// the sample pins of the brief, for ?at=
const SAMPLE = [[1, 'hunter', 'not'], [2, 'hunter', 'fits'], [3, 'hunter', 'not'], [7, 'pipe', 'not'], [5, 'weed', 'fits'], [6, 'weed', 'fits'], [8, 'weed', 'fits'], [9, 'weed', 'fits'], [10, 'weed', 'fits']];
requestAnimationFrame(() => requestAnimationFrame(async () => {
  PIC = await makePictures({ s, R, applyLook, reserveLook, wait: (sec) => wait(sec * SPEED) }); applyLook(s, LOOK, { centre: [CX, WZ + 3], half: 30 }); ST.inside(true);
  ambience('evening-indoors', 'rangerStation', { weed: true });
  buildBoard(); lastKey = ''; layout(); discGlass(DISCOVERIES, { slip: 'right' });
  // (backlog plan 8.4) a board the child has already made is rebuilt as it was left, also after "Go and check"
  const B0 = !AT && REC.board && Array.isArray(REC.board.order) && REC.board.order.length ? REC.board : null;
  if (B0) { restoreBoard(B0); ready = true; counts.firstAction = Math.round(performance.now() / 100) / 10; return; }
  // (backlog plan 8.1, items 2 and 3) the cards arrive from the case file, then three pages
  if (!AT || AT === 'arrive' || AT === 'told') { step = 'arriving'; await arrive(); await tellBoard(); }
  step = 'pin'; ready = true; counts.firstAction = Math.round(performance.now() / 100) / 10;
  rangerSay.innerHTML = `<b>The ranger</b><p>${esc(W.ranger)}</p>`; speakable(rangerSay); rangerSay.hidden = false; layout(); setTimeout(() => { if (step === 'pin' && !weighed) { rangerSay.hidden = true; } }, 7000);
  ranger.wave && ranger.wave(); band();
  if (!AT || AT === 'pin') return;
  if (AT === 'pictures') { ov.innerHTML = `<div class="picsheet">${Object.entries({ ...PIC.card, ...Object.fromEntries(Object.entries(PIC.theory).map(([k, v]) => [`theory-${k}`, v])) }).map(([k, u]) => `<figure><img src="${u}"><figcaption>${k}</figcaption></figure>`).join('')}</div>`; return; }
  rangerSay.hidden = true; const pinIt = (list) => { for (const [n, t, k] of list) { pins[n] = { theory: t, strip: k }; pinOrder.push(n); } placeCards(); band(); };
  if (AT === 'ask') { pinIt([...SAMPLE.filter((p) => p[0] !== 7), [7, 'pipe', 'fits']]); weighPress(); return; }
  if (AT === 'allten') { pinIt(CARD_LIST.map((c) => [c.n, 'weed', c.n % 3 ? 'fits' : 'not'])); return; }   // the crowded board the brief asks to size first
  pinIt(SAMPLE.filter((p) => String(p[0]) !== QS.get('drop'))); if (AT === 'pinned') return;   // (?drop=N leaves card N in the tray, for the before-and-after proof of one pin)
  await weigh(false); if (AT === 'weighed') return;
  stampSlip('pike'); if (AT === 'reason') return; chooseReason(3); if (AT === 'choose') return;
  pinOn('weed'); if (AT === 'report') { writeReport(); return; } if (AT === 'pin-on') return; report = { seen: 10, sentBack: 0, done: true }; showFolded(); band(); if (AT === 'present' || AT === 'result') present();
}));
