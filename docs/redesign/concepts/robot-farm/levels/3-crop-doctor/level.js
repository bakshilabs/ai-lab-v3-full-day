// Level 3 of Robot Farm: Crop Doctor. Built from BRIEF.md in this folder, on the shared farm (../../farm/) and the level kit. Every word on the
// screen is a placeholder taken from the brief; the few words the brief does not give are listed in QUESTIONS.md.
//
// The child looks at six leaves with a magnifying glass, decides for each plant (treat it, tie a ribbon and watch it, or leave it alone), lets
// three days pass and sees what happened on the bench, gives Fern two new examples, and sends Fern down a second row. The rules are in model.js,
// the place in place.js and the fine leaf pictures in leafart.js. Every robot answer comes from farm/brain.js. Nothing is dragged.
import { $, btn, says, setTray, setPlace, MARK } from '../../../level-kit/shell.js';
import * as stage from '../../../level-kit/stage.js';
import { THREE, setScene, start, hitBox, QS, SPEED, cam, view, canvas, tw, wait, ease } from '../../../level-kit/stage.js';
import { beep, chime, jingle } from '../../../level-kit/sound.js';
import { mat, ball, group } from '../../farm/mats.js';
import { leaf as makeLeaf } from '../../farm/produce.js';
import { robotEye, matchCard } from '../../farm/eye.js';
import { alive } from '../../farm/alive.js';
import { sound, ambience } from '../../farm/farm-sound.js';
import { rub } from '../../../engage/hand.js';   // the engagement round (docs/redesign/engagement/BUILD-PLAN.md, RF-6)
import { heldBreath, bright, mark } from '../../farm/engage.js';
import { get, put, first as writeFirst } from '../../farm/record.js';
import { buildPlace, VIEWS, LEAF_AT, LEAF_TILT, BENCH, potX, ROW2, dayOneLooks, wobble } from './place.js';
import { leafArt, magnifier } from './leafart.js';
import { LETTERS, PLANTS, POTS, potOf, DOSES, fernSays, runDays, sentence, tags as tagWords, marks as markOf, card as cardWords, SECOND, secondRow, endSentence } from './model.js';
import { sfx } from './sfx.js';
import { pages as instructPages, point, ghost } from '../../../instruct/instruct.js';
import { DISCOVERIES, INSTRUCT_WORDS } from '../../farm/discoveries.js';
import { glass as discoveryGlass, found } from '../../../discovery/discovery.js';
import { speakable } from '../../../explorer/speak.js';

const PART = '3-crop-doctor', AT = QS.get('at'), NEXT = QS.get('next'), FRAMED = window.parent !== window;
setPlace({ number: 4, town: 'Robot Farm', level: 'Crop Doctor', label: '' });   // (round 2) nothing may say "trial" or "placeholder"
$('view').insertAdjacentHTML('beforeend', '<div id="hud"></div>');
const hud = $('hud');

// ---- the words of the brief ------------------------------------------------------------------------------------------------------------------
const W = {
  // (backlog plan 6) the four sentences of the old opening became two instruction pages (WORDS-BACKLOG items 48 and 49); the band then holds item 50
  open: 'Look closely at the leaf, then choose what to do.',
  page1: 'Fern says if a plant is sick. A green lamp means she has seen a leaf like it, and a blinking blue lamp means she is not sure.',
  page2: 'Move the magnifying glass over the leaf and look closely. Then you will choose what to do with the plant.',
  page2last: 'Look at the leaf',
  c: 'Fern says this one is sick too, and her lamp is green. Look closely. Do these spots have rings?',
  cWiped: "The spots wiped off. It was mud. Fern was sure, and Fern was wrong. Click Fern's answer to see why.",
  match: "Brown marks on a green leaf looked like Fern's examples of blight. Fern has never seen a muddy leaf.",
  unsureBub: 'I am not sure. Please look.',
  unsure: 'Fern has never seen a leaf like this, so Fern is asking a person. Use the magnifying glass, turn the leaf over, and compare it with the three cards.',
  joe: 'When the robot is not sure, that is my job. And yours.',
  empty: 'The bottle is empty. One bottle treats three plants. If you want to treat this plant, take a dose back from another one.',
  allSet: 'Every plant has a plan. Let three days pass to see what happens.',
  days: 'Let three days pass', treat: 'Treat it', watch: 'Tie a ribbon and watch it', leave: 'Leave it alone', next: 'Next plant',
  turn: 'Turn the leaf over', wipe: 'Wipe the leaf', change: 'Change what you did', teach: 'Teach Fern',
  teachSay: 'Fern can have two new examples. Which two of these six leaves would teach Fern the most? Click two plants.',
  send: 'Send Fern down the next row', playAgain: 'Play again',
  cards: ['Blight: brown spots with rings and a pale edge. Look under the leaf too.', 'Thirsty: dry, curled edges and no spots.', 'Just an old leaf: pale all over, at the bottom of the plant.'],
  // made by the smallest choice where the brief is silent (QUESTIONS.md)
  passing: 'Three days are passing on the bench.',
  fast: 'This time the three days will pass twice as fast.',
  clickPlant: 'Click a plant on a yellow plate to see what it turned out to be.',
  miss: 'Click a pot on the shelf to look at another plant, or choose what to do with this one.',
  missBench: 'Click a plant on a yellow plate.',
  sendNow: 'Fern has her two new pages. You can send Fern down the next row, or change the two pages first.',
  rolling: 'Fern is looking at the new row with her two new pages.',
  askRow: 'Fern is not sure about some plants on this row. Click each plant on a yellow plate and choose what to do.',
  tryName: (i) => `Try ${i + 1}`, day: (n) => `Day ${n}`,
};
const ANSWER = (f) => (f.sure ? f.answer : W.unsureBub);
const ICON = {
  treat: '<svg viewBox="0 0 24 24"><path d="M12 2 C8 9 5 12 5 16 a7 7 0 0 0 14 0 C19 12 16 9 12 2z" fill="#3f9fe6" stroke="#1f2a44" stroke-width="2"/></svg>',
  watch: '<svg viewBox="0 0 24 24"><path d="M12 12 L4 6 L4 16z M12 12 L20 6 L20 16z M12 12 L8 22 M12 12 L16 22" fill="#c2364a" stroke="#1f2a44" stroke-width="2" stroke-linejoin="round"/></svg>',
  leave: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" fill="#fff" stroke="#1f2a44" stroke-width="2"/><path d="M8 12h8" stroke="#1f2a44" stroke-width="2.5" stroke-linecap="round"/></svg>',
};

// ---- the counts of the lessons -------------------------------------------------------------------------------------------------------------------
const C = { moveOn: 0, decisions: 0, longestWait: 0, firstAction: null }, decisionLog = [];
const T0 = performance.now(); const now = () => (performance.now() - T0) / 1000 * SPEED;
const decided = (what) => { C.decisions++; decisionLog.push(what); };
let liveOn = false, deadFrom = 0;
function live(on) { if (on === liveOn) return; liveOn = on; if (!on) { deadFrom = now(); return; }
  if (C.firstAction === null) C.firstAction = +now().toFixed(1); else C.longestWait = Math.max(C.longestWait, +(now() - deadFrom).toFixed(1)); }

// ---- the place ---------------------------------------------------------------------------------------------------------------------------------------
const P = buildPlace(), s = P.s, { fern, joe, drip } = P;
const SUN0 = s.sun.position.clone().sub(s.sun.target.position), SUNI = s.sun.intensity;
const eye = robotEye(view, { robot: 'fern', corner: 'top-right' }), match = matchCard(view, { robot: 'fern' }), glass = magnifier(view);
const v3 = new THREE.Vector3(), v3b = new THREE.Vector3();
const toScreen = (x, y, z) => { v3.set(x, y, z).project(cam); return [(v3.x + 1) / 2 * view.clientWidth, (1 - v3.y) / 2 * view.clientHeight]; };
const el = (tag, cls, html = '') => { const e = document.createElement(tag); if (cls) e.className = cls; e.innerHTML = html; return e; };

// the calendar, the cork board and the bottle (fixed places), and the stand's two buttons
const cal = el('div', '', '<div class="page"><i></i><b>Day 1</b></div>'); cal.id = 'cal'; hud.append(cal); const calPage = cal.querySelector('.page'), calDay = cal.querySelector('b');
const cork = el('div', ''); cork.id = 'cork'; hud.append(cork);
{ const art = leafArt(); W.cards.forEach((w, k) => { const c = el('div', 'sym'), cv = document.createElement('canvas'); cv.width = cv.height = 96; art.paint(['blight', 'curled', 'old'][k], false); cv.getContext('2d').drawImage(art.hi, 0, 0, 96, 96); c.append(cv, el('span', '', w)); cork.append(c); speakable(c); }); }
// (backlog plan 8, doctor.compare) on a leaf Fern is not sure of, looking at two or more of the three cards before choosing
const cardsLooked = {}; [...cork.querySelectorAll('.sym')].forEach((c, k) => c.addEventListener('pointerenter', () => { if (mode !== 'leaf' || acts[curL] || fernSays(curL).sure) return; const set = (cardsLooked[curL] ??= new Set()); set.add(k);
  if (set.size >= 2) { const r = cork.getBoundingClientRect(); found(DISCOVERIES, 'doctor.compare', { at: [Math.round(r.left + r.width / 2), Math.round(r.top + r.height / 2)] }); } }));
const bottle = el('div', '', '<div class="cork"></div><div class="neck"></div><div class="body"><i class="band3"></i><i class="band3"></i><i class="band3"></i></div>'); bottle.id = 'bottle'; hud.append(bottle);
const bands = [...bottle.querySelectorAll('.band3')];
const turnBtn = btn(W.turn, 'sun stand', () => turnLeaf()); turnBtn.dataset.role = 'turn';
const wipeBtn = btn(W.wipe, 'sun stand', () => wipeLeaf()); wipeBtn.dataset.role = 'wipe';
hud.append(turnBtn, wipeBtn);
const fernBub = el('div', 'bub fern'); fernBub.dataset.role = 'bubble'; hud.append(fernBub); fernBub.hidden = true;
const joeBub = el('div', 'bub joe'); hud.append(joeBub); joeBub.hidden = true;
const pcard = el('div', 'pcard'); hud.append(pcard); pcard.hidden = true;
const small = el('div', ''); small.id = 'small'; hud.append(small);
let sendBtn = null; const tagEls = []; const labels = []; const ansEls = []; const caneTop = [];

function setDoses(left) { bands.forEach((b, k) => b.classList.toggle('used', k >= left)); P.setDoses(left); }
function flipDay(n) { calDay.textContent = W.day(n); calPage.classList.remove('flip'); void calPage.offsetWidth; calPage.classList.add('flip'); }
function calButton(on) { const old = cal.querySelector('.btn'); if (on && !old) { const b = btn(W.days, 'sun', () => letDaysPass()); b.dataset.role = 'days'; b.style.pointerEvents = 'auto'; cal.append(b); } if (!on && old) old.remove(); }
function sayNow(ps) { says(ps); }
// the band: an action place on the left of the tray and the one button that moves on at its right end
function tray(place = [], end = null, row = false) { const a = el('div', `place${row ? ' row' : ''}`); a.append(...place); const e = el('div', 'end'); if (end) e.append(end); setTray([a, e]); }
// Fern's bubble: her answer with the colour of her lamp. Only one bubble shows at a time
function showFern(text, sure, clickable = false) { joeBub.hidden = true; fernBub.hidden = false; fernBub.className = `bub fern${sure ? '' : ' unsure'}${clickable ? ' click' : ''}`; fernBub.innerHTML = `<i></i><span></span>`; fernBub.querySelector('span').textContent = text; }
function showJoe(text) { fernBub.hidden = true; joeBub.hidden = false; joeBub.textContent = text; }
function bubbles() { fernBub.hidden = true; joeBub.hidden = true; }

// ---- the cameras ---------------------------------------------------------------------------------------------------------------------------------------
let viewName = 'leaf';
function camTo(name, sec) { const v = VIEWS[name], e0 = [...s.eye], a0 = [...s.at], f0 = s.fov; viewName = name; if (sec <= 0) { s.eye = [...v.eye]; s.at = [...v.at]; s.fov = v.fov; return Promise.resolve(); }
  return tw(sec, (k) => { const q = ease(k); s.eye = e0.map((x, i) => x + (v.eye[i] - x) * q); s.at = a0.map((x, i) => x + (v.at[i] - x) * q); s.fov = f0 + (v.fov - f0) * q; }); }
const SP = P.SPOT;
function face(o, x, z) { P.face(o, x, z); }
function joeLean() { joe.pose('reach'); joe.joints.torso.rotation.x = 0.22; joe.joints.torso.rotation.z = 0.3; }
function leafPose() { fern.position.set(SP.fernLeaf[0], 0, SP.fernLeaf[1]); joe.position.set(SP.joeLeaf[0], 0, SP.joeLeaf[1]); face(fern, LEAF_AT[0], LEAF_AT[2]); face(joe, LEAF_AT[0], LEAF_AT[2]); joeLean(); joe.lookAt3(...LEAF_AT); fern.parts.telescope(1);
  P.trolley.position.x = 26.5; P.trolley.visible = P.stand.visible = P.holder.visible = true; eye.el.style.opacity = 1; cork.hidden = false; bottle.hidden = false; }
function benchPose() { fern.position.set(SP.fernBench[0], 0, SP.fernBench[1]); joe.position.set(SP.joeBench[0], 0, SP.joeBench[1]); face(fern, 26.5, 1.4); joe.pose('stand'); fern.parts.telescope(0);
  P.trolley.visible = P.stand.visible = P.holder.visible = false; eye.el.style.opacity = 0; cork.hidden = true; bottle.hidden = true; fern.lamp('sure'); fern.face('happy'); face(joe, 27.6, 1.6); }

// ---- the leaf view: looking and deciding ----------------------------------------------------------------------------------------------------
const acts = {}; let curL = 'A', under = false, busy = false, mode = 'leaf', firstUnsureSeen = false, glassSeen = false;
// the turning outline round the leaf under the magnifying glass, after the instruction pages and until the glass has passed over the leaf
let leafRing = null, leafRingRaf = 0;
function leafBox() { if (!P.leafObj) return null; const r = view.getBoundingClientRect(), b = new THREE.Box3().setFromObject(P.leafObj), xs = [], ys = []; for (const x of [b.min.x, b.max.x]) for (const y of [b.min.y, b.max.y]) for (const z of [b.min.z, b.max.z]) { v3.set(x, y, z).project(cam); xs.push((v3.x + 1) / 2 * r.width); ys.push((1 - v3.y) / 2 * r.height); } return [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)]; }
function leafRingOn() { if (glassSeen) return; if (!leafRing) { leafRing = document.createElement('div'); leafRing.className = 'cd-leafring'; leafRing.dataset.pressOwn = ''; leafRing.dataset.press = 'next'; view.append(leafRing); }
  const step = () => { leafRingRaf = requestAnimationFrame(step); const b = leafBox(); if (!b || mode !== 'leaf' || viewName !== 'leaf') { leafRing.hidden = true; return; } leafRing.hidden = false; const pad = 10; leafRing.style.left = `${b[0] - pad}px`; leafRing.style.top = `${b[1] - pad}px`; leafRing.style.width = `${b[2] - b[0] + 2 * pad}px`; leafRing.style.height = `${b[3] - b[1] + 2 * pad}px`; };
  cancelAnimationFrame(leafRingRaf); step(); }
const leafXY = () => { const r = view.getBoundingClientRect(), b = leafBox(); return b ? [Math.round(r.left + (b[0] + b[2]) / 2), Math.round(r.top + (b[1] + b[3]) / 2)] : [Math.round(r.left + r.width / 2), Math.round(r.top + r.height / 2)]; };
function leafRingOff() { cancelAnimationFrame(leafRingRaf); if (leafRing) { leafRing.remove(); leafRing = null; } }
// (backlog plan 6) the opening: two instruction pages. The first rings Fern's lamp; the second is a try-it page on which the child moves the glass over the leaf
async function openingPages() {
  const lampAt = () => { const r = view.getBoundingClientRect(); fern.updateMatrixWorld(); const p = fern.head.localToWorld(new THREE.Vector3(0, 0.31, -0.02)); p.project(cam); return { x: r.left + (p.x + 1) / 2 * r.width, y: r.top + (1 - p.y) / 2 * r.height, r: 30 }; };
  const leafAt = (dx = 0) => () => { const r = view.getBoundingClientRect(), b = leafBox(); return b ? { x: r.left + (b[0] + b[2]) / 2 + dx, y: r.top + (b[1] + b[3]) / 2 } : { x: r.left + r.width / 2, y: r.top + r.height / 2 }; };
  const res = await instructPages([
    { say: [W.page1], show: () => point(lampAt), hide: () => point(null) },
    { say: [W.page2], tryIt: { ready: () => glassSeen, showMe: () => ghost([{ at: leafAt(-60), ms: 700 }, { at: leafAt(40), ms: 900 }, { at: leafAt(0), ms: 600 }]) } },
  ], { say: sayNow, tray: setTray, button: btn, last: W.page2last, seen: 'robotfarm.doctor.told', words: INSTRUCT_WORDS });
  point(null); if (mode !== 'leaf') return res; sayNow(plantSay(curL)); leafTray(); leafRingOn(); return res; }
const seen = { turned: {}, wiped: {} };
let doses = DOSES;
const usedDoses = () => LETTERS.filter((L) => acts[L] === 'treat').length;
const allSet = () => LETTERS.every((L) => acts[L]);
function plantSay(L) { const f = fernSays(L); if (allSet()) return [W.allSet]; if (L === 'C') return [seen.wiped.C ? W.cWiped : W.c]; if (!f.sure) return [W.unsure]; return [W.open]; }
// (backlog plan 6) until the glass has passed over the leaf once, the three choices stay still (no waiting effects), and the leaf has the turning outline
function actButtons(onPick, chosen) { return ['treat', 'watch', 'leave'].map((a) => { const b = btn('', `sun act${chosen === a ? ' chosen' : ''}`, () => onPick(a)); b.innerHTML = `${ICON[a]}<span>${W[a]}</span>`; b.dataset.role = `act:${a}`; if (!glassSeen && onPick === choose) { b.dataset.pressOwn = ''; b.dataset.press = 'quiet'; } return b; }); }
function leafTray() { const nx = btn(W.next, 'sun', () => { beep(); const i = LETTERS.indexOf(curL); showPlant(LETTERS[(i + 1) % 6]); }); nx.dataset.role = 'next'; tray(actButtons(choose, acts[curL]), nx); }

async function showPlant(L, first = false) {
  if (mode !== 'leaf') return; curL = L; under = false; match.hide(); pcard.hidden = true;
  const lf = P.showLeaf(L, { wiped: seen.wiped[L] }); lf.rotation.y = 0; rubOn();
  P.shelf.forEach((it) => { it.g.position.y = 0.98 + (it.L === L ? 0.045 : 0); });
  const f = fernSays(L); fern.lamp(f.sure ? 'sure' : 'unsure'); fern.face(f.sure ? 'happy' : 'wonder'); eye.unsure(!f.sure); eye.show(PLANTS[L], {}, { now: first }); if (!first) sound('fern', { gain: 0.6 });
  if (!f.sure) sound('hm', { gain: 0.5 });
  showFern(ANSWER(f), f.sure, L === 'C' && !!seen.wiped.C);
  joe.lookAt3(...LEAF_AT); fern.lookAt3(...LEAF_AT); fern.nod();
  sayNow(plantSay(L)); leafTray();
  if (!f.sure && !firstUnsureSeen) { firstUnsureSeen = true; const me = L; setTimeout(() => { if (mode === 'leaf' && curL === me) { showJoe(W.joe); joe.face('open'); joe.nod(); sound('hm', { gain: 0.3 });
    setTimeout(() => { if (mode === 'leaf' && curL === me && !joeBub.hidden) { joe.face('smile'); showFern(ANSWER(fernSays(me)), false); } }, 4200 / SPEED); } }, 2400 / SPEED); }
}
function choose(a) {
  if (mode !== 'leaf' && mode !== 'ask') return; if (mode === 'ask') return chooseRow2(a);
  const L = curL, was = acts[L]; if (was === a) { beep(); return; }
  if (a === 'treat' && DOSES - usedDoses() <= 0) { bottle.classList.remove('shake'); void bottle.offsetWidth; bottle.classList.add('shake'); wobble(P.bottle, 1.4); sound('bonk', { gain: 0.4 }); sayNow([W.empty]); joe.face('smile'); return; }
  acts[L] = a; decided(`${L}:${a}`); beep();
  if (a === 'treat') sfx('glug'); else if (a === 'watch') sfx('swish'); else sound('rustle', { gain: 0.4 });
  if (was === 'treat' && a !== 'treat') sfx('glug');
  setDoses(DOSES - usedDoses());
  const it = P.shelf.find((x) => x.L === L); it.setMark(a); P.pots[potOf(L)].mark(a); wobble(it.g, 1);
  // Grandad Joe and Fern react to every choice, without telling the child whether it was right
  joe.nod(); joe.face(a === 'treat' ? 'grin' : 'smile'); setTimeout(() => joe.face('smile'), 1200); fern.nod(); fern.face('happy'); if (a === 'watch') joe.tip && joe.tip(0.9);
  if (allSet()) { calButton(true); sayNow([W.allSet]); } else sayNow(plantSay(L));
  leafTray();
}
async function turnLeaf() { if (busy || mode !== 'leaf') return; busy = true; sfx('swish'); sound('rustle', { gain: 0.6 }); const lf = P.leafObj, from = lf.rotation.y, to = under ? 0 : Math.PI; under = !under; if (under) seen.turned[curL] = true;
  glass.hide(); await tw(0.6, (k) => { lf.rotation.y = from + (to - from) * ease(k); }); busy = false;
  // (backlog plan 8, doctor.look) turning a leaf over and finding something on its underside
  if (under && PLANTS[curL].under) found(DISCOVERIES, 'doctor.look', { at: leafXY() });
  joe.nod(); if (under && curL === 'E') { fern.face('wonder'); joe.face('o'); setTimeout(() => joe.face('smile'), 1400); } }
// what follows when the mud is off, by the button or by the child's own rubbing
function wiped(L) { rubOff(); mark('wiped'); seen.wiped[L] = true; P.showLeaf(L, { wiped: 1 });
  sayNow([W.cWiped]); fern.face('oops'); sound('bonk', { gain: 0.35 }); joe.face('o'); setTimeout(() => joe.face('smile'), 1500); showFern(ANSWER(fernSays(L)), true, true); }
// (RF-6) the muddy leaf can also be rubbed clean: holding the mouse button and moving over the leaf takes the mud off patch by patch, and when enough has gone the rest goes by itself.
// The patches cover only the part of the leaf's picture that has mud on it (MUD: left, right, top, bottom, in shares of the picture)
let rubbing = null, rubHeld = false; const MUD = [0.14, 0.86, 0.1, 0.9], RUB = [6, 4];
const rubPlace = (e) => { if (busy && !rubHeld) return null; if (mode !== 'leaf' || !PLANTS[curL].mud || seen.wiped[curL] || under || document.body.dataset.instruct === 'on') return null; const h = leafHit(e); if (!h || h.back) return null; const u = (h.uv.x - MUD[0]) / (MUD[1] - MUD[0]), v = (1 - h.uv.y - MUD[2]) / (MUD[3] - MUD[2]); return { u: Math.min(1, Math.max(0, u)), v: Math.min(1, Math.max(0, v)) }; };
function rubOff() { if (rubbing) { rubbing.stop(); rubbing = null; } rubHeld = false; }
function rubOn() { rubOff(); if (!PLANTS[curL].mud || seen.wiped[curL]) return; const L = curL; let press = null;
  // only a press on the muddy leaf reaches the piece, so that a press on a pot or on anything else is never taken for rubbing
  const door = { addEventListener(_, f) { press = (e) => { if (!rubPlace(e)) return; rubHeld = true; glass.hide(); view.classList.remove('glassy'); f(e); }; canvas.addEventListener('pointerdown', press); }, removeEventListener() { canvas.removeEventListener('pointerdown', press); } };
  rubbing = rub({ view: door, hit: rubPlace, cells: RUB, enough: 0.7, onCell: (i, j) => { const w = (MUD[1] - MUD[0]) / RUB[0], h = (MUD[3] - MUD[2]) / RUB[1]; P.art.front.clean(MUD[0] + (i + 0.5) * w, MUD[2] + (j + 0.5) * h, w / 2, h / 2); mark('cell', { i, j }); },
    onDone: () => { if (curL !== L || mode !== 'leaf' || seen.wiped[L]) return; found(DISCOVERIES, 'doctor.look', { at: leafXY() }); wiped(L); busy = false; } }); }
addEventListener('pointerup', () => { rubHeld = false; });
async function wipeLeaf() { if (busy || mode !== 'leaf') return; busy = true; sfx('squeak'); const L = curL, mud = PLANTS[L].mud; if (mud) found(DISCOVERIES, 'doctor.look', { at: leafXY() });   // (backlog plan 8) wiping plant C's leaf
  if (under) { const lf = P.leafObj; await tw(0.4, (k) => { lf.rotation.y = Math.PI * (1 - ease(k)); }); under = false; }
  if (mud && !seen.wiped[L]) { if (rubbing && rubbing.k() > 0) { await rubbing.auto(); return; }   /* partly rubbed by hand already: the button takes the rest off, and wiped() goes on */
    const art = P.art.front; for (let i = 1; i <= 3; i++) { art.paint('mud', false, { wiped: i / 3 }); await wait(0.15); } wiped(L); }
  else { wobble(P.holder, 0.8); await wait(0.5); }
  busy = false; }
fernBub.addEventListener('click', () => { if (!fernBub.classList.contains('click')) return; beep(); const f = fernSays('C'); match.show({ seen: PLANTS.C, closest: f.closest, words: W.match }); fern.face('oops'); });

// the magnifying glass: the pointer itself whenever it is over the leaf
const ray = new THREE.Raycaster(), p2 = new THREE.Vector2(); let tinged = '';
function leafHit(e) { if (!P.leafObj || !P.holder.visible) return null; const r = canvas.getBoundingClientRect(); p2.set((e.clientX - r.left) / r.width * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1); ray.setFromCamera(p2, cam);
  const [fm, bm] = P.leafObj.children; const h = ray.intersectObjects([fm, bm], false)[0]; return h ? { uv: h.uv, back: h.object === bm, x: e.clientX - r.left, y: e.clientY - r.top } : null; }
function pxPerUnit() { const lf = P.leafObj, sz = 0.34; lf.updateMatrixWorld(); const a = new THREE.Vector3(0, 0, 0).applyMatrix4(lf.matrixWorld).project(cam), b = new THREE.Vector3(sz, 0, 0).applyMatrix4(lf.matrixWorld).project(cam);
  return Math.hypot((a.x - b.x) / 2 * view.clientWidth, (a.y - b.y) / 2 * view.clientHeight) / 1; }
let lastPtr = null;
function moveGlass(e) { if (mode !== 'leaf' || busy || rubHeld) { glass.hide(); view.classList.remove('glassy'); return; } const h = leafHit(e); if (!h) { glass.hide(); view.classList.remove('glassy'); return; }
  if (!glassSeen) { glassSeen = true; leafRingOff(); if (mode === 'leaf' && !document.body.dataset.instruct) leafTray(); }
  view.classList.add('glassy'); if (tinged !== curL + under) { tinged = curL + under; sfx('ting'); }
  // the glass is centred on the pointer, but never comes down over the stand's two buttons
  const top = Math.min(turnBtn.getBoundingClientRect().top, wipeBtn.getBoundingClientRect().top) - view.getBoundingClientRect().top; const y = Math.min(h.y, top - 82);
  glass.show(h.x, y, h.back ? P.art.back : P.art.front, h.uv.x, h.uv.y, pxPerUnit(), -LEAF_TILT, h.back); }
canvas.addEventListener('pointermove', (e) => { lastPtr = e; moveGlass(e); });
canvas.addEventListener('pointerleave', () => { glass.hide(); view.classList.remove('glassy'); });

// the shelf: a click on a pot brings its leaf to the stand
P.shelf.forEach((it) => { it.hit = hitBox(s, it.g, 0, 0, 0, 0.14, 0.17, 0.13, () => mode === 'leaf' && !busy, () => { if (it.L === curL) { wobble(it.g, 1); return; } beep(); showPlant(it.L); }); });

// ---- the three days -------------------------------------------------------------------------------------------------------------------------------
const tries = []; let shownTry = -1, firstRes = null, fast = false, lastR = null;
const DAY = 2.1, PULL = 1.0;
function sunAt(k, day) { const a = (-0.85 + 1.7 * k), q = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), a); s.sun.position.copy(s.sun.target.position).add(SUN0.clone().applyQuaternion(q)); s.sun.intensity = SUNI * (0.45 + 0.55 * Math.sin(Math.PI * Math.min(1, Math.max(0, k)))); }
function sunReset() { s.sun.position.copy(s.sun.target.position).add(SUN0); s.sun.intensity = SUNI; }
function resetBench() { clearSpread(); P.pots.forEach((p) => { dayOneLooks(p); p.mark(null); p.fresh.visible = true; if (p.plate) p.plate.visible = false; }); LETTERS.forEach((L) => { if (acts[L]) P.pots[potOf(L)].mark(acts[L]); }); drip.visible = false; drip.parts.spray && drip.parts.spray(false); for (const m of mists) m.visible = false; }
const mists = [];
function mistAt(pot) { const m = group(s.g, potX(pot), BENCH.y + 0.7, BENCH.z); const M = new THREE.MeshBasicMaterial({ color: '#dff3ff', transparent: true, opacity: 0.35, depthWrite: false }); for (let i = 0; i < 14; i++) ball(m, (Math.random() - 0.5) * 0.3, -Math.random() * 0.5, (Math.random() - 0.5) * 0.2, 0.025, M, { cast: false }); mists.push(m); m.visible = false; return m; }
const mistC = mistAt(potOf('C'));
async function spores(from, to, sec) { const g = group(s.g, 0, 0, 0), M = mat('#6a4022', { rough: 0.9 }); const bs = Array.from({ length: 7 }, () => ball(g, 0, 0, 0, 0.012, M, { cast: false })); const a = [potX(from), BENCH.y + 0.45, BENCH.z + 0.06], b = [potX(to), BENCH.y + 0.42, BENCH.z + 0.06]; sfx('spore');
  await tw(sec, (k) => { bs.forEach((o, i) => { const q = Math.min(1, Math.max(0, k * 1.3 - i * 0.05)); o.position.set(a[0] + (b[0] - a[0]) * q + Math.sin(q * 9 + i) * 0.02, a[1] + (b[1] - a[1]) * q + Math.sin(q * Math.PI) * 0.14 + i * 0.008, a[2] + Math.cos(q * 7 + i) * 0.03); o.visible = q > 0 && q < 1; }); }); s.g.remove(g); }
// one event of the three days, shown over d seconds
async function play(ev, d, r, st) { const p = P.pots[ev.pot];
  if (ev.kind === 'fade') { wobble(p.g, 0.8); await tw(d * 0.5, () => {}); p.leaves.forEach((l, k) => { if (l.state !== 'healthy') p.setLeaf(k, 'healthy'); }); sound('chime', { gain: 0.3 }); }
  if (ev.kind === 'newleaf') { p.fresh.scale.setScalar(0.001); await tw(d * 0.6, (k) => p.fresh.scale.setScalar(Math.max(0.001, ease(k)))); sound('pop', { gain: 0.4 }); }
  if (ev.kind === 'grow') { wobble(p.g, 0.6); p.leaves.forEach((l, k) => { if (l.state !== 'blight') p.setLeaf(k, 'blight'); }); }
  if (ev.kind === 'catch') { await spores(ev.from, ev.pot, d * 0.55); p.setLeaf(0, 'blight'); wobble(p.g, 1.4); sound('bonk', { gain: 0.5 }); st.caught.add(ev.pot); addSpread(ev.from, ev.pot); }
  if (ev.kind === 'joe') { const x0 = joe.position.x, z0 = joe.position.z, x1 = potX(ev.pot) + 0.25, z1 = -1.45; joe.lookAt3(potX(ev.pot), 1.1, BENCH.z);
    await tw(d * 0.45, (k) => { const q = ease(k); joe.position.set(x0 + (x1 - x0) * q, 0, z0 + (z1 - z0) * q); face(joe, potX(ev.pot), BENCH.z); joe.pose('walk', Math.sin(k * 20)); });
    joe.pose('reach'); p.mark('treat'); st.doses = Math.max(0, st.doses - 1); setDoses(st.doses); sfx('glug'); joe.nod(); await tw(d * 0.3, () => {}); joe.pose('stand'); }
  if (ev.kind === 'waste') { wobble(p.g, 0.5); sfx('glug'); }
  if (ev.kind === 'water') { drip.visible = true; const x0 = 23.0, x1 = potX(ev.pot) - 0.5, z = -1.55; face(drip, 30, z);
    await tw(d * 0.4, (k) => { drip.position.set(x0 + (x1 - x0) * ease(k), 0, z); }); face(drip, potX(ev.pot), BENCH.z); drip.parts.spray && drip.parts.spray(true); sound('patter', { gain: 0.6 }); sound('drip', { gain: 0.4 });
    await tw(d * 0.3, () => {}); p.leaves.forEach((l, k) => { if (l.state === 'curled') p.setLeaf(k, 'healthy'); }); wobble(p.g, 1); drip.parts.spray && drip.parts.spray(false);
    tw(d * 0.4, (k) => { drip.position.set(x1 + (x0 - 0.8 - x1) * ease(k), 0, z); face(drip, 20, z); }).then(() => { drip.visible = false; }); }
  if (ev.kind === 'drop') { const l = p.leaves[0], o = l.obj; if (o) { const y0 = o.position.y; await tw(d * 0.5, (k) => { o.position.y = y0 - (y0 - 0.01) * ease(k); o.rotation.z = l.rz + k * 1.4; }); p.g.remove(o); l.obj = null; l.state = 'gone'; sound('rustle', { gain: 0.4 }); } }
  if (ev.kind === 'rinse') { mistC.visible = true; sound('patter', { gain: 0.5 }); await tw(d * 0.45, (k) => { mistC.children.forEach((b, i) => { b.position.y = -((k * 0.5 + i * 0.037) % 0.5); }); }); p.leaves.forEach((l, k) => { if (l.state === 'mud') p.setLeaf(k, 'healthy'); }); mistC.visible = false; wobble(p.g, 0.6); }
}
// the end state of a result at once, for showing an earlier try again
function applyEnd(r) { resetBench(); for (const L of LETTERS) { const p = P.pots[potOf(L)], o = r.plant[L];
    if (o.healed) { p.leaves.forEach((l, k) => p.setLeaf(k, 'healthy')); p.fresh.scale.setScalar(1); }
    else if (o.truth === 'Sick') p.leaves.forEach((l, k) => p.setLeaf(k, 'blight'));
    if (o.joe) p.mark('treat');
    if (PLANTS[L].thirsty || PLANTS[L].mud) p.leaves.forEach((l, k) => p.setLeaf(k, 'healthy'));
    if (PLANTS[L].old) { const l = p.leaves[0]; if (l.obj) { p.g.remove(l.obj); l.obj = null; l.state = 'gone'; } } }
  for (const pot of r.caught) { P.pots[pot].setLeaf(0, 'blight'); P.pots[pot].ring(0, true); }
  setDoses(r.dosesLeft); flipDay(4); }

async function letDaysPass() {
  if (mode !== 'leaf' || !allSet()) return; mode = 'days'; busy = true; live(false); beep(); calButton(false); glass.hide(); view.classList.remove('glassy'); bubbles(); match.hide(); rubOff(); heldBreath(); mark('run');
  sayNow([fast ? W.fast : W.passing]); tray([], null);
  const r = runDays({ ...acts }), k = fast ? 0.5 : 1, st = { doses: DOSES - r.used, caught: new Set() };
  // the camera pulls back to the bench view, the trolley rolls away, and Fern and Grandad Joe go to the two ends of the bench
  const f0 = fern.position.clone(), j0 = joe.position.clone(); P.trolley.visible = P.stand.visible = P.holder.visible = true; eye.el.style.opacity = 0; cork.hidden = true; bottle.hidden = true; fern.parts.telescope(0); joe.pose('stand');
  const fb = new THREE.Vector3(SP.fernBench[0], 0, SP.fernBench[1]), jb = new THREE.Vector3(SP.joeBench[0], 0, SP.joeBench[1]);
  // repair, 8 Dec (proud test, round 1): wait for the walk to the bench as well as the camera, so that the bench pose is never set while they still move
  const walk = tw(PULL * k, (q) => { const e = ease(q); fern.position.lerpVectors(f0, fb, e); joe.position.lerpVectors(j0, jb, e); P.trolley.position.x = 26.5 + 4 * e; P.stand.position.x = LEAF_AT[0] + 4 * e; P.holder.position.x = LEAF_AT[0] + 4 * e; face(fern, 26.5, 1.4); face(joe, 26.5, 1.4); });
  await Promise.all([camTo('bench', PULL * k), walk]); benchPose(); P.stand.position.x = LEAF_AT[0]; P.holder.position.x = LEAF_AT[0];
  const dl = DAY * k;
  for (const day of [2, 3, 4]) { flipDay(day); sound('tick', { gain: 0.8 }); const evs = r.events.filter((e) => e.day === day), t0 = performance.now();
    const sunTw = tw(dl, (q) => sunAt(q, day));
    // the events of one day, from the left end of the bench to the right, so that the spread can be followed leaf by leaf
    const jobs = evs.map((e) => wait((0.06 + (e.pot / 12) * 0.38) * dl).then(() => play(e, dl * 0.55, r, st)));
    await Promise.all([sunTw, ...jobs]); }
  sunReset(); await showResult(r, true);
}

// ---- the result: evidence first, then the counts, then the marks --------------------------------------------------------------------------------
function benchSvg(r) { const dots = POTS.map((L, i) => { const x = 4 + i * 7, caught = r.caught.includes(i), o = L.length === 1 ? r.plant[L] : null; const sickEnd = o && o.truth === 'Sick' && !o.healed;
    const fill = caught || sickEnd ? '#7a4a22' : '#4f9a36'; const ring = caught ? 'stroke="#e0283c" stroke-width="1.6"' : 'stroke="#1f2a44" stroke-width=".6"'; return `<circle cx="${x}" cy="10" r="${o ? 3.2 : 2.4}" fill="${fill}" ${ring}/>`; }).join('');
  return `<svg viewBox="0 0 92 20"><rect x="0" y="14" width="92" height="4" rx="1" fill="#9a7048"/>${dots}</svg>`; }
function clearTags() { tagEls.forEach((t) => t.remove()); tagEls.length = 0; }
function placeTags() { const at = [[25.75, 0.72, -1.66], [27.25, 0.72, -1.66]]; tagEls.forEach((t, i) => { const [x, y] = toScreen(...at[i]); t.style.left = `${x}px`; t.style.top = `${y}px`; }); }
async function showResult(r, live_) {
  mode = 'result'; lastR = r; P.pots.forEach((p) => p.ring(0, false)); for (const pot of r.caught) P.pots[pot].ring(0, true); clearTags(); pcard.hidden = true; spreadFrom(r);
  if (live_) { tries.push({ acts: { ...r.acts }, r }); shownTry = tries.length - 1;
    if (!firstRes) { firstRes = { spread: r.spread, wasted: r.wasted }; writeFirst('doctor', firstRes); }
    put('doctor', { acts: { ...r.acts }, added: [], first: firstRes, last: { spread: r.spread, wasted: r.wasted }, second: get('doctor').second, tries: tries.length });
    await wait(0.35); }
  // the counts on two plain wooden tags, and Florence's sentence from the same result
  const words = tagWords(r); words.forEach((w) => { const t = el('div', 'tag', `<i></i><b></b>`); t.querySelector('b').textContent = w; t.dataset.n = w.match(/\d+/)[0]; hud.append(t); tagEls.push(t); toys.label(t); }); placeTags();
  sayNow([sentence(r), W.clickPlant]); if (live_) sound('knock', { gain: 0.5 });
  if (live_) await wait(0.7);
  markOf(r).forEach((m, i) => { const row = el('div', 'markrow', `<span></span><i class="mark ${m.mark}">${MARK[m.mark]}</i>`); row.querySelector('span').textContent = m.name; tagEls[i].append(row); });
  if (live_ && r.spread === 0 && r.wasted === 0) { chime(); bright(); }
  // (backlog plan 8, doctor.revise) a later result with less spread and waste than the first, or a first result with none at all
  if (live_ && firstRes && ((tries.length > 1 && r.spread <= firstRes.spread && r.wasted <= firstRes.wasted && r.spread + r.wasted < firstRes.spread + firstRes.wasted) || (tries.length === 1 && r.spread === 0 && r.wasted === 0))) {
    const vr = view.getBoundingClientRect(); P.pots[6].g.updateMatrixWorld(); const p = new THREE.Vector3(0, 0.3, 0).applyMatrix4(P.pots[6].g.matrixWorld).project(cam); found(DISCOVERIES, 'doctor.revise', { at: [Math.round(vr.left + (p.x + 1) / 2 * vr.width), Math.round(vr.top + (1 - p.y) / 2 * vr.height)] }); }
  LETTERS.forEach((L) => { P.pots[potOf(L)].plate.visible = true; });
  fern.face(r.spread ? 'neutral' : 'proud'); joe.face(r.spread ? 'smile' : 'grin'); if (!r.spread) joe.nod();
  resultTray(); busy = false; live(true); farmStep('result');
}
function resultTray() { const ch = btn(W.change, 'sun', () => changeWhatYouDid()); ch.dataset.role = 'change';
  const list = tries.map((t, i) => { const b = btn('', `try${i === shownTry ? ' on' : ''}`, () => showTry(i)); b.innerHTML = `${benchSvg(t.r)}<span>${W.tryName(i)}</span>`; b.dataset.role = `try:${i}`; return b; });
  const te = btn(W.teach, 'sun', () => { C.moveOn++; beep(); teach(); }); te.dataset.role = 'teach';
  tray([ch, ...(tries.length > 1 ? list : [])], te, true); }
function showTry(i) { if (mode !== 'result' || i === shownTry) return; beep(); shownTry = i; const t = tries[i]; Object.assign(acts, t.acts); applyEnd(t.r); showResult(t.r, false); }
function changeWhatYouDid() { if (mode !== 'result') return; beep(); clearTags(); pcard.hidden = true; const t = tries[shownTry]; Object.assign(acts, t.acts); fast = true;
  P.pots.forEach((p) => { if (p.plate) p.plate.visible = false; }); resetBench(); setDoses(DOSES - usedDoses()); flipDay(1); sunReset(); mode = 'leaf';
  camTo('leaf', 0); leafPose(); P.shelf.forEach((it) => it.setMark(acts[it.L])); calButton(true); showPlant(curL); sayNow([W.allSet]); farmStep('leaf'); }
// a click on a plant on a yellow plate shows what it turned out to be
P.pots.forEach((p) => { if (!p.patient) return; p.hit = hitBox(s, p.g, 0, -0.02, 0, 0.3, 0.7, 0.3, () => (mode === 'result' || mode === 'teach') && p.plate.visible && !busy, () => potClick(p)); });
function potClick(p) { wobble(p.g, 1.2); sound('rustle', { gain: 0.4 });
  if (mode === 'result') { beep(); pcard.hidden = false; pcard.textContent = cardWords(p.L, tries[shownTry].r, seen); pcard.dataset.letter = p.L; farm_.card = pcard.textContent; return; }
  if (mode === 'teach') pickExample(p.L); }

// ---- two new pages for Fern ---------------------------------------------------------------------------------------------------------------------
const added = []; const pageLeaves = {};
async function teach() { mode = 'teach'; busy = true; clearTags(); pcard.hidden = true; clearSpread(); showCards(true); tray([], null); P.book.visible = true; fern.face('happy'); fern.lookAt3(24.8, 1.6, -2.4); sound('rustle', { gain: 0.6 });
  sayNow([W.teachSay]); await tw(0.9, (k) => P.openBook(ease(k))); busy = false; farmStep('teach'); }
function pocketAt(k) { const pk = P.bookPages.pockets[k]; pk.updateMatrixWorld(); return pk.getWorldPosition(new THREE.Vector3()); }
async function pickExample(L) {
  if (busy) return; const i = added.indexOf(L), p = P.pots[potOf(L)];
  if (i >= 0) { added.splice(i, 1); const o = pageLeaves[L]; if (o) { s.g.remove(o.leaf); o.label.remove(); labels.splice(labels.indexOf(o.label), 1); delete pageLeaves[L]; } sfx('swish'); relayPages(); decided(`back:${L}`); }
  else { if (added.length >= 2) { sayNow([W.teachSay]); sound('hm', { gain: 0.3 }); return; } busy = true; added.push(L); decided(`page:${L}`); beep();
    const st = { A: 'blight', B: 'healthy', C: 'mud', D: 'old', E: 'dotted', F: 'curled' }[L]; const lf = makeLeaf(s.g, { at: [0, 0, 0], size: 0.24, state: L === 'C' && seen.wiped.C ? 'healthy' : st, under: L === 'E' }); lf.rotation.x = -0.18;
    p.g.updateMatrixWorld(); const a = new THREE.Vector3(0, 0.42, 0.08).applyMatrix4(p.g.matrixWorld), b = pocketAt(added.length - 1).add(new THREE.Vector3(0, 0.04, 0.03)); sfx('swish');
    await tw(0.8, (k) => { const q = ease(k); lf.position.lerpVectors(a, b, q); lf.position.y += Math.sin(q * Math.PI) * 0.35; lf.rotation.z = Math.sin(q * Math.PI) * 1.4; });
    // Grandad Joe writes the true label
    const lab = el('div', 'label'); lab.textContent = PLANTS[L].truth; hud.append(lab); labels.push(lab); pageLeaves[L] = { leaf: lf, label: lab }; joe.nod(); joe.face('grin'); setTimeout(() => joe.face('smile'), 1200); sound('fern', { gain: 0.5 }); fern.hop(); busy = false; relayPages(); }
  cardsNow();
  if (added.length === 2) { sayNow([W.sendNow]); if (!sendBtn) { sendBtn = btn(W.send, 'sun send', () => sendFern()); sendBtn.dataset.role = 'send'; hud.append(sendBtn); } }
  else { sayNow([W.teachSay]); if (sendBtn) { sendBtn.remove(); sendBtn = null; } }
}
function relayPages() { added.forEach((L, k) => { const o = pageLeaves[L]; if (!o) return; o.slot = k; const b = pocketAt(k); o.leaf.position.set(b.x, b.y + 0.04, b.z + 0.03); }); }

// ---- Fern goes down the second row -----------------------------------------------------------------------------------------------------------------
let row2 = null, rowWide = true; const row2Acts = {}; let askL = null;
async function sendFern() {
  if (mode !== 'teach' || added.length !== 2 || busy) return; mode = 'row2'; busy = true; live(false); beep(); showCards(false); if (sendBtn) { sendBtn.remove(); sendBtn = null; } P.pots.forEach((p) => { if (p.plate) p.plate.visible = false; }); labels.forEach((l) => { l.hidden = true; });
  row2 = secondRow(added); sayNow([W.rolling]); tray([], null);
  $('fade').classList.remove('gone'); await wait(0.35);
  camTo('row2', 0); fern.position.set(SP.fernRow2[0], 0, SP.fernRow2[1]); joe.position.set(SP.joeRow2[0], 0, SP.joeRow2[1]); face(joe, 21.6, 1.2); joe.pose('stand'); P.book.visible = false;
  $('fade').classList.add('gone'); farmStep('row2');
  // over Fern's shoulder at each plant in turn, then back to the whole row with Fern at its end beside Grandad Joe (8 seconds in all)
  const per = 7.25 / SECOND.length, look = (xp) => ({ eye: [xp + 0.9, 1.75, -0.2], at: [xp, 1.0, -2.05], fov: 40 });
  const v0 = look(ROW2.x0); s.eye = v0.eye; s.at = v0.at; s.fov = v0.fov; viewName = 'row2'; rowWide = false;
  for (let k = 0; k < SECOND.length; k++) { const xp = ROW2.x0 + k * ROW2.dx, x = xp - 0.32, x0 = fern.position.x, o = row2.out[k], e0 = [...s.eye], a0 = [...s.at], v = look(xp);
    face(fern, xp, -2.05); fern.parts.telescope(0); bubbles();
    await tw(per * 0.42, (q) => { const e = ease(q); fern.position.x = x0 + (x - x0) * e; s.eye = e0.map((u, i) => u + (v.eye[i] - u) * e); s.at = a0.map((u, i) => u + (v.at[i] - u) * e); });
    fern.parts.telescope(1); fern.lookAt3(xp, 1.2, -2.05); fern.lamp(o.sure ? 'sure' : 'unsure'); fern.face(o.sure ? 'happy' : 'wonder'); sound(o.sure ? 'fern' : 'hm', { gain: 0.6 });
    showFern(o.sure ? o.answer : W.unsureBub, o.sure); const a = el('div', `ans${o.sure ? '' : ' unsure'}`, '<i></i><span></span>'); a.querySelector('span').textContent = o.sure ? o.answer : W.unsureBub; a.dataset.at = k; hud.append(a); ansEls.push(a);
    await wait(per * 0.58); }
  bubbles(); fern.parts.telescope(0); const fx0 = fern.position.x; face(fern, 30, -1.45);
  const e1 = [...s.eye], a1 = [...s.at], f1 = s.fov, R = VIEWS.row2; await tw(0.75, (q) => { const e = ease(q); fern.position.x = fx0 + (23.75 - fx0) * e; s.eye = e1.map((u, i) => u + (R.eye[i] - u) * e); s.at = a1.map((u, i) => u + (R.at[i] - u) * e); s.fov = f1 + (R.fov - f1) * e; }); rowWide = true;
  face(fern, 22.2, 1.2);
  put('doctor', { ...get('doctor'), added: [...added], second: { sure: row2.sure, sureWrong: row2.sureWrong, asked: row2.asked } });
  const asked = row2.out.filter((o) => !o.sure); busy = false;
  if (!asked.length) return theEnd();
  mode = 'ask'; asked.forEach((o) => { P.row2[SECOND.indexOf(o.letter)].plate.visible = true; }); sayNow([W.askRow]); tray([], null); live(true); farmStep('ask');
}
P.row2.forEach((it, k) => { it.hit = hitBox(s, it.g, 0, -0.02, 0, 0.32, 0.7, 0.32, () => mode === 'ask' && it.plate.visible, () => openSmall(k)); });
const smallArt = leafArt(); let smallUnder = false, smallWiped = {};
function openSmall(k) { const it = P.row2[k], L = it.L; askL = k; beep(); wobble(it.g, 1); smallUnder = false;
  small.innerHTML = ''; const cv = document.createElement('canvas'); cv.width = cv.height = 460; const col = el('div', 'col');
  const draw = () => { const st = smallUnder ? (PLANTS[L].truth === 'Sick' ? (PLANTS[L].under ? 'dotted' : 'blight') : 'healthy') : (PLANTS[L].mud ? (smallWiped[L] ? 'healthy' : 'mud') : { A: 'blight', D: 'old', E: 'dotted', F: 'curled' }[L] || 'healthy');
    smallArt.paint(smallUnder && PLANTS[L].under ? 'dotted' : st, smallUnder); const x = cv.getContext('2d'); x.clearRect(0, 0, 460, 460); x.save(); if (smallUnder) { x.translate(460, 0); x.scale(-1, 1); } x.drawImage(smallArt.hi, 0, 0, 460, 460); x.restore(); };
  const t = btn(W.turn, 'sun', () => { smallUnder = !smallUnder; sfx('swish'); draw(); }); t.dataset.role = 'sturn';
  const w = btn(W.wipe, 'sun', () => { sfx('squeak'); if (PLANTS[L].mud) { smallWiped[L] = true; smallUnder = false; draw(); } }); w.dataset.role = 'swipe';
  col.append(t, w); small.append(cv, col); small.classList.add('on'); draw(); small.dataset.letter = L;
  cv.addEventListener('pointermove', (e) => { const r = cv.getBoundingClientRect(), vr = view.getBoundingClientRect(), u = (e.clientX - r.left) / r.width, v = 1 - (e.clientY - r.top) / r.height; glass.show(e.clientX - vr.left, e.clientY - vr.top, smallArt, smallUnder ? 1 - u : u, v, r.width, 0, smallUnder); view.classList.add('glassy'); });
  cv.addEventListener('pointerleave', () => { glass.hide(); view.classList.remove('glassy'); });
  tray(actButtons(choose, row2Acts[L]), null); fern.lookAt3(it.x, 1.2, -2.05); }
function chooseRow2(a) { if (askL === null) return; const it = P.row2[askL], L = it.L; if (row2Acts[L] === a) return; row2Acts[L] = a; decided(`row2:${L}:${a}`); beep(); if (a === 'treat') sfx('glug'); else if (a === 'watch') sfx('swish');
  it.setMark(a); wobble(it.g, 1); joe.nod(); const ae = ansEls[askL]; if (ae) ae.classList.add('done'); tray(actButtons(choose, a), null);
  const asked = row2.out.filter((o) => !o.sure).map((o) => o.letter); if (asked.every((x) => row2Acts[x])) { small.classList.remove('on'); glass.hide(); setTimeout(() => theEnd(), 500); } }

// ---- the end -------------------------------------------------------------------------------------------------------------------------------------------
let endCounted = false;
async function theEnd() { mode = 'end'; busy = true; small.classList.remove('on'); P.row2.forEach((it) => { it.plate.visible = false; }); farmStep('end');
  sayNow([endSentence(row2)]);
  const tr = []; if (FRAMED && NEXT) { const n = btn(NEXT, 'sun', () => { C.moveOn++; try { window.parent.postMessage({ robotFarm: 'next', part: PART }, '*'); } catch (e) { /* fine */ } }); n.dataset.role = 'last'; tr.push(n); }
  else { const pa = btn(NEXT || W.playAgain, 'sun', () => { C.moveOn++; location.href = location.pathname; }); pa.dataset.role = 'last'; tr.push(pa); }
  tray([], tr[0]); jingle(); live(true);
  if (!endCounted) { endCounted = true; try { if (FRAMED) window.parent.postMessage({ robotFarm: 'end', part: PART }, '*'); } catch (e) { /* played by itself */ } }
  // (proud plan D1) each answer over the second row becomes a small paper tag hanging from the top of its own plant's cane
  P.row2.forEach((it, k) => { it.g.updateMatrixWorld(true); caneTop[k] = new THREE.Box3().setFromObject(it.g).max.y; }); ansEls.forEach((a) => a.classList.add('hangtag'));
  // (proud plan D1) Fern's lamp glow is halved for the end
  if (fern.lampDim) fern.lampDim(0.5);
  // Grandad Joe takes his glasses off and pats Fern: he stops 0.95 units to Fern's right and 0.3 units nearer the child, turned half to Fern
  // and half to the child, with his hand on the top of Fern's head
  // (proud plan, round 2, item 5) the end view moves 0.45 units to the right along the bench (the bench runs along x), as Joe walks, and Joe
  // stops 0.80 units to Fern's right (not 0.95)
  { const v = (viewName !== 'end' && VIEWS[viewName]) || VIEWS.row2, sh = QS.has('endshift') ? +QS.get('endshift') : 0.45; VIEWS.end = { eye: [v.eye[0] + sh, v.eye[1], v.eye[2]], at: [v.at[0] + sh, v.at[1], v.at[2]], fov: v.fov }; camTo('end', 1.0); }
  const JOE_GAP = QS.has('joegap') ? +QS.get('joegap') : 0.80;
  const x0 = joe.position.x, z0 = joe.position.z, fx = fern.position.x; face(joe, fx, fern.position.z);
  await tw(1.0, (k) => { joe.position.x = x0 + (fx + JOE_GAP - x0) * ease(k); joe.position.z = z0 + (-1.5 + 0.3 - z0) * ease(k); joe.pose('walk', Math.sin(k * 18)); });
  { const toFern = Math.atan2(fx - joe.position.x, fern.position.z - joe.position.z), toChild = Math.atan2(cam.position.x - joe.position.x, cam.position.z - joe.position.z); let d = toChild - toFern; d = Math.atan2(Math.sin(d), Math.cos(d)); joe.rotation.y = toFern + d / 2; }
  joe.pose('reach'); if (joe.joints.glasses) joe.joints.glasses.visible = false; joe.face('grin'); fern.face('proud'); fern.lamp('sure'); sound('fern', { gain: 0.7 }); fern.hop(); await wait(0.6); fern.hop(); busy = false; }

// ---- repair after the independent review (7 Dec 2026): the evidence on the bench, made large enough to see --------------------------------------------
// The leaves on the bench are small in the wide bench view, so (1) every time blight reaches a neighbour, a round close-up of the spotted leaf stands
// over the plant that caught it, ringed in red, with an arrow from a close-up of the plant it came from, and (2) when Fern gets two new pages, a
// picture of each of the six leaves, as the child saw it, stands over its plant and can be clicked like the plant. Nothing here is new design: the
// leaves are the leaf view's own pictures (leafart.js), shown again over the bench.
const picArt = leafArt(), PIC = {};
function leafPic(state, under = false) { const k = `${state}${under}`; if (PIC[k]) return PIC[k]; picArt.paint(state, under); const c = document.createElement('canvas'); c.width = c.height = 512; const x = c.getContext('2d');
  if (under) { x.translate(512, 0); x.scale(-1, 1); } x.drawImage(picArt.hi, 0, 0, 512, 512); return (PIC[k] = c); }
function drawInto(cv, src, sx, sy, sw, sh) { const x = cv.getContext('2d'); x.clearRect(0, 0, cv.width, cv.height); x.drawImage(src, sx, sy, sw, sh, 0, 0, cv.width, cv.height); }
const spreadEl = el('div', ''); spreadEl.id = 'spread'; hud.append(spreadEl);
const spreadSvg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); spreadSvg.setAttribute('class', 'arrows'); spreadEl.append(spreadSvg);
let spreadItems = [], spreadLinks = [];
function lensAt(pot, kind) { let it = spreadItems.find((s) => s.pot === pot); if (it) { if (kind === 'caught' && it.kind !== 'caught') { it.kind = 'caught'; it.el.className = 'lens caught'; } return it; }
  const e = el('div', `lens ${kind}`); const cv = document.createElement('canvas'); cv.width = cv.height = 160; drawInto(cv, leafPic('blight'), 36, 36, 440, 440); e.append(cv); spreadEl.append(e);
  it = { pot, kind, el: e }; spreadItems.push(it); return it; }
function addSpread(from, to) { lensAt(from, 'source'); lensAt(to, 'caught'); if (!spreadLinks.some((l) => l.from === from && l.to === to)) { const p = document.createElementNS('http://www.w3.org/2000/svg', 'path'); spreadSvg.append(p); spreadLinks.push({ from, to, p }); } layoutSpread(); }
function clearSpread() { spreadItems.forEach((s) => s.el.remove()); spreadItems = []; spreadLinks.forEach((l) => l.p.remove()); spreadLinks = []; }
function spreadFrom(r) { clearSpread(); for (const e of r.events || []) if (e.kind === 'catch') addSpread(e.from, e.pot); }
const LENS = { source: 1.16, caught: 0.84 };
function layoutSpread() { if (!spreadItems.length) return; const at = {};
  for (const s of spreadItems) { const [x, y] = toScreen(potX(s.pot), BENCH.y + LENS[s.kind], BENCH.z); s.el.style.left = `${x}px`; s.el.style.top = `${y}px`; at[s.pot] = [x, y, s.el.offsetWidth / 2]; }
  for (const l of spreadLinks) { const a = at[l.from], b = at[l.to]; if (!a || !b) continue; const dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy) || 1, ux = dx / d, uy = dy / d;
    const x0 = a[0] + ux * (a[2] + 2), y0 = a[1] + uy * (a[2] + 2), x1 = b[0] - ux * (b[2] + 10), y1 = b[1] - uy * (b[2] + 10), mx = (x0 + x1) / 2 - uy * 18, my = (y0 + y1) / 2 + ux * 18;
    l.p.setAttribute('d', `M${x0} ${y0} Q${mx} ${my} ${x1} ${y1}`); } }
// the six leaves over their plants, when Fern gets two new pages
const cardsEl = el('div', ''); cardsEl.id = 'leafcards'; hud.append(cardsEl); cardsEl.hidden = true; const leafCards = {};
LETTERS.forEach((L) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'leafcard'; b.dataset.role = `card:${L}`; b.setAttribute('aria-label', `The leaf of this plant`);
  const cv = document.createElement('canvas'); cv.width = 132; cv.height = 200; b.append(cv); b.addEventListener('click', (e) => { e.stopPropagation(); if (mode === 'teach' && !busy) { const p = P.pots[potOf(L)]; wobble(p.g, 1.2); sound('rustle', { gain: 0.4 }); pickExample(L); } });
  cardsEl.append(b); leafCards[L] = { b, cv }; });
function showCards(on) { cardsEl.hidden = !on; if (!on) return;
  for (const L of LETTERS) { const p = PLANTS[L], st = p.mud ? (seen.wiped[L] ? 'healthy' : 'mud') : p.old ? 'old' : p.under ? 'dotted' : p.thirsty ? 'curled' : p.truth === 'Sick' ? 'blight' : 'healthy', under = !!(p.under && seen.turned[L]);
    drawInto(leafCards[L].cv, leafPic(st, under), 100, 20, 312, 472); } cardsNow(); }
function cardsNow() { for (const L of LETTERS) leafCards[L].b.classList.toggle('on', added.includes(L)); }
function layoutCards() { if (cardsEl.hidden) return; for (const L of LETTERS) { const [x, y] = toScreen(potX(potOf(L)), BENCH.y - 0.02, BENCH.z); const b = leafCards[L].b; b.style.left = `${x}px`; b.style.top = `${y}px`; } }

// ---- the frame -------------------------------------------------------------------------------------------------------------------------------------------
s.tick = (t, dt) => { P.farm.tick(t, dt); if (s.sky) s.sky.tick(t, cam.position); for (const o of P.things) o.tick && o.tick(t, dt); toys.tick(t);
  for (const o of [P.bottle, P.holder, ...P.pots.map((p) => p.g), ...P.row2.map((r) => r.g), ...P.shelf.map((x) => x.g)]) { const w = o.userData.wob || 0; if (w > 0.001) { o.rotation.z = (o === P.holder ? LEAF_TILT : 0) + Math.sin(t * 22) * 0.06 * w; o.userData.wob = w * Math.max(0, 1 - dt * 3); } else if (o.userData.wob) { o.rotation.z = o === P.holder ? LEAF_TILT : 0; o.userData.wob = 0; } }
  for (const m of mists) if (m.visible) m.rotation.y += dt;
  // the bubbles and the stand's buttons follow the picture
  if (!fernBub.hidden) { fern.updateMatrixWorld(); const hp = fern.head.getWorldPosition(v3b), [hx, hy] = toScreen(hp.x - 0.25, hp.y, hp.z); const w = fernBub.offsetWidth; fernBub.style.left = `${Math.max(16 + w, Math.min(view.clientWidth - 16, hx))}px`; fernBub.style.top = `${Math.max(90, hy)}px`; }
  if (!joeBub.hidden) { const [x, y] = toScreen(joe.position.x, 1.22, joe.position.z); joeBub.style.left = `${Math.max(140, Math.min(view.clientWidth - 140, x))}px`; joeBub.style.top = `${Math.max(150, y)}px`; }
  const showStand = mode === 'leaf' && viewName === 'leaf'; turnBtn.hidden = wipeBtn.hidden = !showStand;
  if (showStand) { const [lx, ly] = toScreen(LEAF_AT[0] - 0.115, 1.1, LEAF_AT[2]), [rx] = toScreen(LEAF_AT[0] + 0.115, 1.1, LEAF_AT[2]); turnBtn.style.left = `${lx - 18 - turnBtn.offsetWidth / 2}px`; turnBtn.style.top = `${ly - turnBtn.offsetHeight / 2}px`; wipeBtn.style.left = `${rx + 18 - wipeBtn.offsetWidth / 2}px`; wipeBtn.style.top = `${ly - wipeBtn.offsetHeight / 2}px`; }
  if (tagEls.length) placeTags(); layoutSpread(); layoutCards();
  for (const lab of labels) { const L = Object.keys(pageLeaves).find((k) => pageLeaves[k].label === lab); if (!L) continue; const b = pocketAt(pageLeaves[L].slot ?? 0); const [x, y] = toScreen(b.x, b.y - 0.13, b.z); lab.style.left = `${x}px`; lab.style.top = `${y}px`; }
  if (sendBtn) { const [x, y] = toScreen(fern.position.x, 0.35, fern.position.z); sendBtn.style.left = `${Math.max(16, x - 80)}px`; sendBtn.style.top = `${Math.min(view.clientHeight - (sendBtn.offsetHeight || 56) - 14, y)}px`; }
  ansEls.forEach((a) => { a.hidden = !rowWide; const k = +a.dataset.at; const top = mode === 'end' && caneTop[k] != null ? caneTop[k] : BENCH.y + 0.72; const [x, y] = toScreen(ROW2.x0 + k * ROW2.dx, top, BENCH.z); a.style.left = `${x}px`; a.style.top = `${y}px`; });
};
// a click that misses everything gets a kind word from Florence
canvas.addEventListener('click', (e) => { match.hide(); if (busy || stage.hover) return; if (mode === 'leaf' && !leafHit(e)) sayNow([W.miss]);
  if ((mode === 'result' || mode === 'teach' || mode === 'ask') && !stage.hover) { pcard.hidden = true; if (mode !== 'result') sayNow([mode === 'teach' ? W.teachSay : W.askRow]); else sayNow([sentence(tries[shownTry].r), W.clickPlant]); } });
addEventListener('resize', () => placeTags());

// everything the child sees answers the mouse
const toys = alive(s, { farm: P.farm, things: P.things, holding: () => false });
toys.label($('flo')); toys.label(calPage); toys.label(bottle); [...cork.children].forEach((c) => toys.label(c));

// ---- window.farm, for the play scripts -----------------------------------------------------------------------------------------------------------------
function farmStep(n) { farm_.step = n; }
const rectOf = (e) => { const r = e.getBoundingClientRect(); return [Math.round(r.left + r.width / 2), Math.round(r.top + r.height / 2), Math.round(r.width), Math.round(r.height)]; };
const farm_ = window.farm = {
  step: 'leaf', counts: C, decisions: decisionLog, card: '',
  record: () => { try { return localStorage.getItem('robotfarm.v1') || ''; } catch (e) { return ''; } },
  say: () => $('say').innerText.replace(/\s+/g, ' ').trim(),
  shown: () => { const t = tries[shownTry]; return t ? { spread: t.r.spread, wasted: t.r.wasted, sentence: sentence(t.r) } : null; },
  tags: () => tagEls.map((t) => +t.dataset.n), marks: () => tagEls.map((t) => { const m = t.querySelector('.mark'); return m ? m.className.split(' ').pop() : ''; }),
  acts: () => ({ ...acts }), cur: () => curL, mode: () => mode, busy: () => busy, row2: () => row2, added: () => [...added],
  // the screen positions of every target, for mouse.mjs only (the script still presses with the real mouse)
  targets: () => { const r = canvas.getBoundingClientRect(), out = {}; const at = (x, y, z) => { v3.set(x, y, z).project(cam); return [Math.round(r.left + (v3.x + 1) / 2 * r.width), Math.round(r.top + (1 - v3.y) / 2 * r.height)]; };
    const wp = (o, dx = 0, dy = 0, dz = 0) => { o.updateMatrixWorld(); const p = new THREE.Vector3(dx, dy, dz).applyMatrix4(o.matrixWorld); return at(p.x, p.y, p.z); };
    if (mode === 'leaf' && viewName === 'leaf') { P.shelf.forEach((it) => { out[`shelf:${it.L}`] = wp(it.g, 0, 0.06, 0); }); P.leafObj && (out.leaf = wp(P.leafObj, 0, 0, 0)); out.leafEdge = wp(P.leafObj, 0.1, 0.05, 0); }
    if (mode === 'result' || mode === 'teach') LETTERS.forEach((L) => { const p = P.pots[potOf(L)]; if (p.plate.visible) out[`plant:${L}`] = wp(p.g, 0, 0.3, 0); });
    if (mode === 'ask') P.row2.forEach((it) => { if (it.plate.visible) out[`row2:${it.L}`] = wp(it.g, 0, 0.3, 0); });
    for (const b of document.querySelectorAll('[data-role]')) if (!b.hidden && b.getClientRects().length && getComputedStyle(b).display !== 'none') out[b.dataset.role] = rectOf(b);
    out['toy:fern'] = at(fern.position.x, 0.95, fern.position.z); out['toy:joe'] = at(joe.position.x, 1.5, joe.position.z); out['toy:bottle'] = wp(P.bottle, 0, 0.15, 0); out['toy:mog'] = at(27.95, BENCH.y + 0.1, -2.62);
    out['toy:pot0'] = wp(P.pots[0].g, 0, 0.3, 0); out['toy:pot12'] = wp(P.pots[12].g, 0, 0.3, 0); out['toy:pepper'] = wp(P.pepper, 0, 0.2, 0);
    for (const e of document.querySelectorAll('#cal .page, #bottle, #cork .sym, .tag, .flo')) out[`label:${e.className || e.id}:${[...e.parentNode.children].indexOf(e)}`] = rectOf(e);
    return out; },
  // the sizes the brief asks for, measured on the picture
  measure: () => { const r = canvas.getBoundingClientRect(), box = (o) => { const b = new THREE.Box3().setFromObject(o), xs = [], ys = []; for (const x of [b.min.x, b.max.x]) for (const y of [b.min.y, b.max.y]) for (const z of [b.min.z, b.max.z]) { v3.set(x, y, z).project(cam); xs.push((v3.x + 1) / 2 * r.width); ys.push((1 - v3.y) / 2 * r.height); } return [Math.round(Math.min(...xs)), Math.round(Math.min(...ys)), Math.round(Math.max(...xs)), Math.round(Math.max(...ys))]; };
    return { leaf: P.leafObj ? box(P.leafObj) : null, fern: box(fern), joe: box(joe), joeHead: joe.joints.head ? box(joe.joints.head) : null, shelf: P.shelf.map((it) => box(it.g)) }; },
};

// ---- start ----------------------------------------------------------------------------------------------------------------------------------------------------
setScene(s); start(); discoveryGlass(DISCOVERIES, { slip: 'top' }); ambience(12.5); setDoses(DOSES); leafPose(); camTo('leaf', 0);
requestAnimationFrame(() => requestAnimationFrame(() => $('fade').classList.add('gone')));
const READY = get('doctor');
function readyActs() { Object.assign(acts, READY.acts); P.shelf.forEach((it) => it.setMark(acts[it.L])); LETTERS.forEach((L) => P.pots[potOf(L)].mark(acts[L])); setDoses(DOSES - usedDoses()); seen.wiped.C = true; seen.turned.E = true; firstUnsureSeen = true; }
(async () => {
  if (AT === 'leafC') { showPlant('C', true); live(true); return; }
  if (AT === 'days') { readyActs(); showPlant('A', true); calButton(true); await wait(0.3); letDaysPass(); return; }
  if (AT === 'result' || AT === 'teach' || AT === 'row2' || AT === 'end') { readyActs(); if (QS.get('acts')) { Object.assign(acts, JSON.parse(QS.get('acts'))); P.shelf.forEach((it) => it.setMark(acts[it.L])); LETTERS.forEach((L) => P.pots[potOf(L)].mark(acts[L])); setDoses(DOSES - usedDoses()); } mode = 'days'; camTo('bench', 0); benchPose(); const r = runDays({ ...acts }); applyEnd(r); firstRes = READY.first; await showResult(r, true);
    if (AT === 'result') return; C.moveOn++; await teach(); if (AT === 'teach') return;
    for (const L of READY.added) await pickExample(L); if (AT === 'row2') { sendFern(); return; }
    await sendFern(); if (mode === 'ask') { for (const o of row2.out.filter((x) => !x.sure)) { openSmall(SECOND.indexOf(o.letter)); chooseRow2(o.letter === 'E' || o.letter === 'A' ? 'treat' : 'leave'); } } return; }
  showPlant('A', true); live(true);
  await openingPages();
})();
