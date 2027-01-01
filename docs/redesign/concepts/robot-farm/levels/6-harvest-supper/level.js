// Level 6, the closing: Harvest Supper (BRIEF.md). The farmyard at 20:00 on the autumn night. The child opens the picture book they made,
// sees the first day beside the last, answers Florence's three questions, hears the teacher's question and says good night.
// With ?seg=ending the game page plays it as the end of the mission, in pieces (../../game/PART-2-PLAN.md, section 6.2): after the debrief, the questions,
// the reveal of the postcard and the badge, and the farewell it sends 'debriefed', 'asked', 'revealed', and 'end' with 'next'. &at=q1, &at=reveal and
// &at=question start at that piece. Without it the supper plays whole, with no reveal, as its sign on the farm map opens it.
// The place is in scene.js, the pages and sentences in book.js, the painted pictures in paint.js, the puzzles' pictures in thought.js and
// the night's own sounds in night-sound.js. Every word for the child is a placeholder from the brief.
import { setPlace, says, setTray, btn, $ } from '../../../level-kit/shell.js';
import { setScene, start, cam, view, glide, tw, wait, ease, hitBox, QS, SPEED, THREE } from '../../../level-kit/stage.js';
import { chime, jingle, beep } from '../../../level-kit/sound.js';
import { put, KEY } from '../../farm/record.js';
import { load as loadRecord, MODE as RECORD_MODE } from './debrief-record.js';
import { ask as askQuestions, QW } from './quiz.js';
import { alive } from '../../farm/alive.js';
import { reveal } from '../../../explorer/reveal.js';
import { mission } from '../../../explorer/record.js';
import { speakable } from '../../../explorer/speak.js';
import { REWARDS } from '../../game/rewards-data.js';
import { sound, ambience } from '../../farm/farm-sound.js';
import { heldBreath, mark } from '../../farm/engage.js';   // the engagement round (MU-d)
import { TRIM } from '../../farm/robots.js';
import { buildSupper, CAMS, TABLE, pxSize, headAt, onPage } from './scene.js';
import { pages, firstLast, tradeoff } from './book.js';
import { example, result, wastedPic } from './paint.js';
import { photo, thought, preload, portrait } from './thought.js';
import { play as night, hush } from './night-sound.js';

const PART = '6-harvest-supper', AT = QS.get('at') || 'open', NEXT = QS.get('next'), framed = window.parent !== window, SEG = QS.get('seg') === 'ending';
setPlace({ number: 4, town: 'Robot Farm', level: 'Harvest Supper' });
const W = {
  open: 'The harvest is in, and the supper is for you. This is the book you made for the robots. Click it to open it.',
  book: 'This is the book you made for the robots.',
  seeFL: 'See the first day and the last', first: 'The first time', now: 'Now',
  fl: 'Here is the farm the first time you tried, and the farm now. The robots did not get cleverer by themselves. What changed was their examples.',
  more: 'One more thing', skip: 'Skip this one',
  q: 'Why did the robot fail when the farm looked different from its examples?', q2: 'What would you show a robot that had to work at your school?',
  qSay: 'This question is for your whole class. Talk about it with your teacher.', night: 'Say good night',
  bye: 'The city will eat well this winter. Good night, robot trainer. I wonder what Biscuit has heard, down by the river.', again: 'Play again',
  // the Mission Debrief (docs/redesign/DEBRIEF-AND-QUIZ.md, section 2 and game 4): the book's pages carry the three headings
  debriefSay: 'Here is your mission debrief. It shows what happened, and what you did.', threeQ: "Florence's three questions",
  goOn: 'Go on',   // E-after-questions, ../../game/PART-2-WORDS-WRITTEN.md
  title: 'Mission Debrief', happened: 'What happened', tradeoff: 'The important trade-off', did: 'What you did', but: 'but',
};
// Florence's three questions take the place of the three puzzles below. The puzzles' code is kept, unused, so that it can be put back:
// set OLD_PUZZLES to true (or open the level with ?at=puzzle1) to play them again
const OLD_PUZZLES = false;
const PUZZLES = [
  { name: 'winter', robot: 'digby', say: 'In winter, snow lies on the cabbages, and Digby is not sure what they are. Which photograph should go in Digby\'s book?', ask: 'Which photograph should go in Digby\'s book?',
    photos: [{ id: 'snowman', hint: 'A snowman is snowy, but it is not something Digby will meet in the rows.' }, { id: 'snow-cabbage', right: true }, { id: 'summer-cabbage', hint: 'Digby already has summer cabbages. It is the snow that is new.' }] },
  { name: 'hens', robot: 'pip', say: 'Nell\'s new hens lay blue eggs. Pip collects brown eggs and leaves these behind. Which photograph should go in Pip\'s book?', ask: 'Which photograph should go in Pip\'s book?',
    photos: [{ id: 'blue-egg', right: true }, { id: 'brown-eggs', hint: 'Pip has plenty of brown eggs already. More of the same will not help.' }, { id: 'pebble', hint: 'That is blue, but it is a pebble. Labelled as an egg, it would teach Pip something wrong.' }] },
  { name: 'night', robot: 'pip', say: 'Tonight Pip is picking by lantern light, and the apples look different again. Which photograph should go in Pip\'s book?', ask: 'Which photograph should go in Pip\'s book?',
    photos: [{ id: 'day-apple', hint: 'Pip knows apples in daylight. It is the light that is new.' }, { id: 'lantern', hint: 'Pip does not need to know lanterns. Pip needs to know apples under them.' }, { id: 'lantern-apple', right: true }] },
];

// ---- the record, the counts and what the play scripts can read ----------------------------------------------------------------------------
// the record: the device's own, or ?record=sample, poor or none for checking (debrief-record.js). A level not played is shown as not played
const { rec, played } = loadRecord(), PAGES = pages(rec, played), FL = firstLast(rec, played), TRADE = tradeoff(rec, played);
const counts = { moveOn: 0, decisions: 0, longestWait: 0, firstAction: 0 };
const picks = [];
const T0 = performance.now(); let acted = false;
const act = () => { if (acted) return; acted = true; counts.firstAction = Math.round((performance.now() - T0) * SPEED / 100) / 10; };
// a wait is a time when the child has nothing to do; it is measured by the clock and given at normal speed
let lockT = 0; const lock = () => { lockT = performance.now(); }; const unlock = () => { if (!lockT) return; counts.longestWait = Math.max(counts.longestWait, Math.round((performance.now() - lockT) * SPEED / 100) / 10); lockT = 0; };
const farm = window.farm = { step: '', counts, ready: false, record: () => { try { return JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) { return null; } }, picks, pages: PAGES, firstLast: FL, tradeoff: TRADE, played, recordMode: RECORD_MODE, quiz: null };

// what the game page hears; farm.told keeps the list for the check scripts
farm.told = [];
function tell(type) { farm.told.push(type); try { if (framed) window.parent.postMessage({ robotFarm: type, part: PART }, '*'); } catch (e) { /* played by itself */ } }

// ---- the place --------------------------------------------------------------------------------------------------------------------------
const S = buildSupper(rec); const s = S.s; if (QS.has('debug')) window.__S = { S, onPage, THREE };
const toys = alive(s, { farm: S.farm, things: [...S.cast, ...S.things] });
const anchors = [];   // page elements that follow a place in the picture: { el, pos: Vector3, dx, dy }
s.tick = (t, dt) => { S.farm.tick(t, dt); for (const o of S.cast) o.tick && o.tick(t, dt); S.tick(t); toys.tick(t); if (s.sky && s.sky.tick) s.sky.tick(t, cam.position); chatter(t); plateGlow(t);
  const r = view.getBoundingClientRect(); for (const a of anchors) { const v = a.pos.clone().project(cam); a.el.style.left = `${(v.x + 1) / 2 * r.width + (a.dx || 0)}px`; a.el.style.top = `${(1 - v.y) / 2 * r.height + (a.dy || 0)}px`; } };
setScene(s); start(); preload();
const L = document.createElement('div'); L.className = 'sup'; view.append(L);
const el = (tag, cls, html = '') => { const e = document.createElement(tag); if (cls) e.className = cls; if (html) e.innerHTML = html; return e; };
const esc = (x) => String(x).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

// the table talks and laughs softly: now and then two people turn to each other, and one laughs
const P = S.people, R = S.robots; let talkOn = true, nextTalk = 2;
const headPos = (o) => { const h = o.joints ? o.joints.head : o.head; return h.getWorldPosition(new THREE.Vector3()); };
function chatter(t) { if (!talkOn || t < nextTalk) return; nextTalk = t + 2.2 + Math.random() * 2.5; const names = ['joe', 'mina', 'nell', 'kit', 'rosa'], a = names[Math.floor(Math.random() * 5)]; let b = names[Math.floor(Math.random() * 5)]; if (b === a) b = a === 'joe' ? 'nell' : 'joe';
  const pa = P[a], pb = P[b]; if (!pa || !pb || !pa.visible || !pb.visible) return; const hb = headPos(pb), ha = headPos(pa); pa.lookAt3(hb.x, hb.y, hb.z); pb.lookAt3(ha.x, ha.y, ha.z); pa.face('open'); pa.nod();
  setTimeout(() => { pa.face('grin'); if (talkOn) { pa.lookAt3(...cam.position.toArray()); pb.lookAt3(...cam.position.toArray()); } }, 1600 + Math.random() * 600); }
const allLook = (p) => { for (const o of Object.values(P)) o.lookAt3(p.x, p.y, p.z); };
const lookCam = () => allLook(cam.position);

// ---- the closed book on its yellow plate ---------------------------------------------------------------------------------------------
let bookCan = true; const plateMat = S.bookPlate[1].material;
function plateGlow(t) { plateMat.emissiveIntensity = bookCan ? 0.45 + Math.sin(t * 3) * 0.2 : 0; }
function bookOff() { bookCan = false; plateMat.color.set('#e9dcc0'); }   // a book that cannot be clicked loses its yellow plate
{ const m = S.bookMid(); hitBox(s, s.g, m.x, m.y - 0.15, m.z, 1.0, 0.5, 0.9, () => bookCan && farm.step === 'open', () => openBook()); }

// ---- the band ---------------------------------------------------------------------------------------------------------------------------
// the button that moves the story on lives at the right end of the band; it appears half a second after it is earned, and a press counts once
let goBusy = false;
function go(label, fn) { setTray([]); setTimeout(() => { const b = btn(label, 'sun', () => { if (goBusy) return; goBusy = true; counts.moveOn++; sound('pop'); setTray([]); Promise.resolve(fn()).finally(() => { goBusy = false; }); }); b.dataset.t = 'go'; setTray([b]); }, 500 / Math.max(1, SPEED)); }
let skipBtn = null; function skipShow(on, fn) { if (skipBtn) { skipBtn.remove(); skipBtn = null; } if (!on) return; skipBtn = btn(W.skip, 'sun skip', fn); skipBtn.dataset.t = 'skip'; $('say').before(skipBtn); }

// ---- step 1: the level opens live -------------------------------------------------------------------------------------------------------
function stepOpen() { farm.step = 'open'; says(W.open); setTray([]); lookCam(); }

// ---- step 2: the book ------------------------------------------------------------------------------------------------------------------
const B = el('div', 'book'); B.innerHTML = '<div class="pages"><div class="pg l"></div><div class="pg r"></div><i class="spine"></i></div><div class="leaf"></div>'; L.append(B);
const Zm = el('div', 'zoom'); L.append(Zm); let zoomAt = 0;
let page = 0, turned = false;
const ROBOT_NAME = { pip: 'Pip', digby: 'Digby', fern: 'Fern', drip: 'Drip' };
function thumb(item, size, robot) { const f = el('button', 'ex'); f.dataset.t = 'ex'; f.dataset.id = item.thing ? item.thing.id : item.clue; f.append(example(item, size));
  f.onclick = (e) => { e.stopPropagation(); act(); counts.decisions++; sound('pop'); showZoom(item, robot); }; return f; }
// "Mission Debrief" and one heading, as plain ink words on the paper (no fill, no edge, no shadow): they are only alive, never buttons
function dbHead(heading) { const d = el('div', 'dbh'); const t = el('span', 'rf-title', esc(W.title)), h = el('span', 'rf-head', esc(heading)); toys.label(t); toys.label(h); d.append(t, h); return d; }
// the pictures shrink step by step until both sides of the page hold all of them (a big book has more examples)
const SIZES = [56, 46, 38, 32, 27];
function drawPage(i, fit = -1) { const pg = PAGES[i], [l, r] = B.querySelectorAll('.pg'); l.replaceChildren(); r.replaceChildren(); B.style.setProperty('--trim', TRIM[pg.robot]); B.dataset.robot = pg.robot;
  const head = el('div', 'head'); head.append(dbHead(W.did)); head.append(portrait(pg.robot, 58)); head.append(el('div', 'line', `<b>${ROBOT_NAME[pg.robot]}</b><span>${esc(pg.line)}</span>`)); B.querySelector('.pages').querySelectorAll('.head').forEach((h) => h.remove()); B.querySelector('.pages').prepend(head); toys.label(head);
  const side = (box, half) => { if (!half) return; if (half.empty) { const g = el('div', 'rf-gap', esc(half.empty)); toys.label(g); box.append(g); return; } if (half.title) box.append(el('h4', '', esc(half.title)));
    if (half.clues) { const row = el('div', 'clues'); for (const c of half.clues.filter((x) => x.hung)) { const w = el('div', 'clue'); w.append(thumb({ clue: c.clue, label: c.label }, 78, pg.robot)); w.append(el('span', '', esc(c.label))); row.append(w); } box.append(row); return; }
    for (const g of half.groups) { const row = el('div', 'grp'); if (g.label) row.append(el('span', 'lab', esc(g.label))); const th = el('div', 'ths'); for (const it of g.items) { const w = el('div', 'it'); w.append(thumb(it, SIZES[Math.max(fit, half.big ? 0 : 2)], pg.robot)); if (it.words) w.append(el('span', 'w', esc(it.label))); th.append(w); } row.append(th); box.append(row); } };
  side(l, pg.left); side(r, pg.right);
  // the yellow arrows at the page corners
  if (i > 0) { const a = el('button', 'arrow prev', '<svg viewBox="0 0 40 40"><path d="M25 8 L12 20 L25 32" /></svg>'); a.dataset.t = 'prev'; a.onclick = (e) => { e.stopPropagation(); turn(-1); }; l.append(a); }
  if (i < PAGES.length - 1) { const a = el('button', 'arrow next', '<svg viewBox="0 0 40 40"><path d="M15 8 L28 20 L15 32" /></svg>'); a.dataset.t = 'next'; a.onclick = (e) => { e.stopPropagation(); turn(1); }; r.append(a); }
  const over = [l, r].some((b) => [...b.children].some((c) => !c.classList.contains('arrow') && c.offsetTop + c.offsetHeight > b.clientHeight - 4)); if (over && fit < SIZES.length - 1) drawPage(i, fit < 0 ? (pg.left?.big || pg.right?.big ? 1 : 3) : fit + 1); }
// the robot whose page it is leans in and speaks its notes
function leanIn(name) { const r = R[name]; if (!r) return; sound(name); r.nod && r.nod(); const p0 = r.userData.home || (r.userData.home = r.position.clone()), d = new THREE.Vector3((TABLE.x0 + TABLE.x1) / 2 + 1.5 - p0.x, 0, TABLE.z - p0.z).normalize().multiplyScalar(0.28);
  tw(0.9, (k) => { const on = Math.sin(k * Math.PI); r.position.set(p0.x + d.x * on, p0.y, p0.z + d.z * on); }); }
let turning = false;
async function turn(dir) { const to = page + dir; if (turning || to < 0 || to >= PAGES.length || farm.step !== 'book') return; turning = true; act(); counts.decisions++; hideZoom(); night('page');
  const leaf = B.querySelector('.leaf'); leaf.className = `leaf ${dir > 0 ? 'fwd' : 'back'}`; void leaf.offsetWidth; leaf.classList.add('go');
  await wait(0.22); page = to; drawPage(page); leanIn(PAGES[page].robot); await wait(0.3); leaf.className = 'leaf'; turning = false;
  if (!turned) { turned = true; go(W.seeFL, () => stepFirstLast()); } }
function placeBook() { const m = onPage(S.bookMid()); B.style.setProperty('--ox', `${m.x}px`); B.style.setProperty('--oy', `${m.y}px`); }
async function openBook(instant = false) { if (farm.step !== 'open') return; act(); farm.step = 'book'; bookOff(); lock(); night('cover'); S.book.visible = false; page = 0; drawPage(0);
  placeBook(); B.className = 'book on'; says(W.book); hush(0.5);
  if (!instant) await wait(0.5); unlock(); leanIn('pip'); }
function showZoom(item, robot) { zoomAt = performance.now(); Zm.replaceChildren(); Zm.className = 'zoom on'; Zm.dataset.t = 'zoom'; Zm.dataset.id = item.thing ? item.thing.id : item.clue;
  const a = el('figure'), b = el('figure'); a.append(el('b', '', 'Your example')); a.append(example(item, 150)); if (item.label) a.append(el('span', 'lab', esc(item.label))); b.append(el('b', '', `${ROBOT_NAME[robot]}'s eye`)); const m = example(item, 150, true); m.classList.add('mos'); b.style.setProperty('--trim', TRIM[robot]); b.append(m); Zm.append(a, b); }
function hideZoom() { Zm.className = 'zoom'; }
Zm.onclick = () => { if (performance.now() - zoomAt > 500) hideZoom(); };
toys.label(Zm);

// ---- step 3: the first day and the last ----------------------------------------------------------------------------------------------
const Big = el('div', 'big'); L.append(Big); let bigAt = 0;
Big.onclick = () => { if (performance.now() - bigAt > 500) Big.className = 'big'; };
// an enlarged evidence card closes with a click anywhere (docs/redesign/DEBRIEF-AND-QUIZ.md, item 4)
document.addEventListener('pointerdown', (e) => { if (Big.classList.contains('wide') && Big.classList.contains('on') && performance.now() - bigAt > 400 && !e.target.closest('.rf-tcard')) Big.className = 'big'; }, true);
async function stepFirstLast(instant = false) { farm.step = 'firstlast'; hideZoom(); night('page'); hush(0.4);
  if (instant) { placeBook(); bookOff(); S.book.visible = false; }
  B.className = 'book on fl'; B.querySelectorAll('.head').forEach((h) => h.remove()); const [l, r] = B.querySelectorAll('.pg'); l.replaceChildren(); r.replaceChildren(); B.style.setProperty('--trim', '#2f5a46'); B.dataset.robot = '';
  const old = B.querySelector('.flrows'); if (old) old.remove(); const rows = el('div', 'flrows'); B.querySelector('.pages').append(rows);
  // the Mission Debrief's title, then "What happened" over the first day and the last
  const top = el('div', 'flhead'); const t0 = el('span', 'rf-title', esc(W.title)); toys.label(t0); top.append(t0); rows.append(top);
  // the spread: "What happened" on the left page, "The important trade-off" on the right
  const left = el('div', 'flleft'), right = el('div', 'flright'); rows.append(left, right);
  const hh = el('h3', 'rf-head', esc(W.happened)); toys.label(hh); left.append(hh);
  const hd = el('div', 'flrow hd'); const h1 = el('h3', '', esc(W.first)), h2 = el('h3', '', esc(W.now)); toys.label(h1); toys.label(h2); hd.append(h1, el('span'), h2); left.append(hd);
  for (const pair of FL) { if (pair.empty) { const row = el('div', 'flrow is-gap'); row.dataset.id = pair.id; const g = el('div', 'rf-gap', esc(pair.line)); toys.label(g); row.append(g); left.append(row); continue; }
    const row = el('div', 'flrow'); row.dataset.id = pair.id; const mk = (r0, which) => { const b = el('button', 'pic'); b.dataset.t = 'pic'; b.dataset.which = which; b.dataset.id = pair.id; b.append(result(r0, 112, 63));
      b.onclick = (e) => { e.stopPropagation(); act(); counts.decisions++; sound('pop'); bigAt = performance.now(); Big.dataset.id = `${pair.id} ${which}`; Big.replaceChildren(el('b', '', esc(which === 'first' ? W.first : W.now)), result(r0, 440, 248), el('p', '', esc(pair.line))); Big.className = 'big on'; Big.dataset.t = 'big'; }; return b; };
    const line = el('p', 'flline', esc(pair.line)); toys.label(line); row.append(mk(pair.first, 'first'), line, mk(pair.last, 'last')); left.append(row); }
  // "The important trade-off": two evidence cards from Crop Doctor side by side, with "but" between them
  const ht = el('h3', 'rf-head', esc(W.tradeoff)); toys.label(ht); right.append(ht);
  // repair (7 Dec 2026): the plan's form stays card, "but", card. The second card's own sentence also begins with "but", so on the small card that
  // first word is hidden (not removed or reworded), and "but" is read once, between the cards
  const tr = el('div', 'rf-trade'); TRADE.forEach((c, i) => { if (i) { const j = el('span', 'rf-but', esc(W.but)); toys.label(j); tr.append(j); } tr.append(tradeCard(c, i > 0)); }); right.append(tr);
  fitFL(); requestAnimationFrame(fitFL);
  // the brief's sentence about the first time and now is said only when at least one level's first day and last can be shown
  says(FL.some((x) => !x.empty) ? [W.debriefSay, W.fl] : [W.debriefSay]); go(W.threeQ, () => { if (OLD_PUZZLES) return stepPuzzles(); if (SEG) tell('debriefed'); return stepQuiz(0); }); }
// an evidence card of the plan's form: a white face, a yellow edge, a small yellow tab with a magnifying glass; under the pointer it lifts with the
// soft note, and a click shows its picture 520 pixels wide with its sentence (a click anywhere closes it). A level not played gives a dashed card
const LENS = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10" cy="10" r="6.5" fill="#fff" stroke="currentColor" stroke-width="3"/><path d="M15 15l6 6" stroke="currentColor" stroke-width="3.4" stroke-linecap="round"/></svg>';
const tradePic = (c, w, h) => (c.id === 'wasted' ? wastedPic(c.n, w, h) : result({ kind: 'doctor', n: c.n, outOf: 6 }, w, h));
function tradeCard(c, afterBut = false) { if (c.empty) { const d = el('div', 'dq-card is-empty rf-tcard'); d.append(el('span', 'dq-text', esc(c.text))); toys.label(d); return d; }
  const b = el('button', 'dq-card rf-tcard'); b.type = 'button'; b.dataset.t = 'tcard'; b.dataset.id = c.id; b.append(el('span', 'dq-tab', LENS)); const pic = el('span', 'dq-pic'); pic.append(tradePic(c, 220, 124));
  // a card that stands after the "but" hides its own leading "but" (the word stays in the page, only not shown), so that "but" is read once
  const txt = el('span', 'dq-text'), lead = afterBut ? /^\s*but\s+/i.exec(c.text) : null;
  if (lead) { const h = el('span', 'rf-hide', esc(lead[0])); h.hidden = true; txt.append(h, document.createTextNode(c.text.slice(lead[0].length))); } else txt.textContent = c.text;
  b.append(pic, txt);
  b.addEventListener('pointerenter', () => beep(560, 0.09));
  // repair (7 Dec 2026): the two cards are the two halves of one sentence (the first ends with a comma, the second begins with "but"), so the card
  // shown large carries the whole sentence, both halves in their order, with "but" once; the words are the cards' own
  const whole = TRADE.filter((t) => !t.empty).map((t) => t.text).join(' ');
  b.onclick = (e) => { e.stopPropagation(); act(); counts.decisions++; beep(560, 0.09); bigAt = performance.now(); Big.dataset.id = `trade ${c.id}`; Big.replaceChildren(tradePic(c, 520, 293), el('p', '', esc(whole))); Big.className = 'big on wide'; Big.dataset.t = 'big'; };
  return b; }
// the first day and the last stands on the table and grows upwards: its small pictures shrink step by step until the book stays below the corner chip
function fitFL() { if (!B.classList.contains('fl')) return; const chip = document.querySelector('.chip'), vr = view.getBoundingClientRect(), topMin = chip && chip.offsetParent ? chip.getBoundingClientRect().bottom - vr.top + 8 : 70;   /* the chip is no longer shown (click.css), so the book keeps below the corner button */
  const sizes = vr.height > 760 ? [150, 136, 124, 112, 102, 92, 84, 76, 68] : [112, 102, 92, 84, 76, 68];
  // the sentence between the two small pictures keeps at least 170 pixels, so that it never becomes a thin column of single words
  const col = B.querySelector('.flleft'), cw = col ? col.clientWidth : 999;
  for (const pw of sizes) { if (cw - 2 * (pw + 12) - 16 < 170 && pw > sizes[sizes.length - 1]) continue; B.style.setProperty('--pw', `${pw}px`); if (B.offsetTop >= topMin) return; } }
window.addEventListener('resize', () => requestAnimationFrame(fitFL));

// ---- step 4: three small puzzles ----------------------------------------------------------------------------------------------------
const Th = thought(232); const ThBox = el('div', 'thought'); ThBox.append(Th.el); ThBox.append(el('i', 'b1')); ThBox.append(el('i', 'b2')); L.append(ThBox); toys.label(ThBox);
const Deal = el('div', 'deal'); L.append(Deal);
let pz = -1, pzDone = false;
function clearBook() { B.className = 'book'; const rows = B.querySelector('.flrows'); if (rows) rows.remove(); Big.className = 'big'; hideZoom(); }
async function stepPuzzles() { clearBook(); S.book.visible = true; bookOff(); night('cover'); lock(); await wait(0.4); puzzle(0); }

// ---- step 4, as the plan has it: Florence's three questions (quiz.js), in place of the three puzzles --------------------------------------
// The first answer of each question, or 'skipped', is kept in the record on this device (supper.quiz, and supper.picks for the brief's field).
// Nothing reads it, nothing is counted, and nothing is sent anywhere
let quizKept = null;
// (repair, 9 Dec 2026, QUESTIONS.md 35) the child's first answers are kept: when the record on this device already holds answers to Florence's
// three questions from an earlier play, a replay writes those same answers back and never its own. farm.quiz still gives this play's answers
const FIRST_QUIZ = (() => { try { const r = JSON.parse(localStorage.getItem(KEY) || 'null'), q = r && r.supper && r.supper.quiz; return Array.isArray(q) && q.length ? [...q] : null; } catch (e) { return null; } })();
const keepQuiz = (quiz, done = false) => { quizKept = [...quiz]; while (quizKept.length < 3) quizKept.push('skipped'); farm.quiz = quizKept; const kept = FIRST_QUIZ || quizKept; put('supper', { picks: kept, quiz: kept, done }); };
async function stepQuiz(n = 0) { clearBook(); S.book.visible = true; bookOff(); night('cover'); talkOn = false; hush(0.3); farm.step = `q${n + 1}`; lock(); await wait(0.4); unlock();
  const res = await askQuestions({ into: L, rec, played, robots: R, clap, night, wait, dealArm,
    joeHand: () => onPage(P.joe.joints.armR.hand.getWorldPosition(new THREE.Vector3())),
    onQuestion: (k) => { farm.step = `q${k + 1}`; sound('hm', { gain: 0.6 }); const jh = headPos(P.joe); allLook(jh); P.joe.face('grin'); setTimeout(() => { if (farm.step === `q${k + 1}`) lookCam(); }, 1400 / Math.max(1, SPEED)); },
    keep: (quiz) => { act(); keepQuiz(quiz); } }, n);
  keepQuiz(res.quiz);
  if (!SEG) { stepQuestion(false, res.thanked); return; }
  // in the ending, Florence's thanks stays in the band (only when the third question was answered) with one button
  farm.step = 'asked'; says(res.thanked ? [QW.thanks] : []); lookCam(); go(W.goOn, () => { tell('asked'); stepReveal(); }); }
// ---- the reveal, only in the ending: the wide view of the table with everybody looking at the child, and over it the shared postcard, badge and stamp -----
async function stepReveal(instant = false) { farm.step = 'reveal'; says([]); setTray([]); clearBook(); bookOff(); S.book.visible = true; talkOn = false; hush(0.25); lookCam();
  if (instant) { s.eye = [...CAMS.wide.eye]; s.at = [...CAMS.wide.at]; s.fov = CAMS.wide.fov; } else { lock(); await glide(CAMS.wide, 2); unlock(); }
  lookCam();
  heldBreath(0.5); mark('reveal');
  reveal({ ...REWARDS, stamped: mission('robot').stamped(), onDone: () => { clap(); night('clap'); if (R.pip.hop) R.pip.hop(); tell('revealed'); stepQuestion(); } }); }
// Grandad Joe's dealing hand: his right arm reaches over the table and back
function dealArm() { const J = P.joe.joints, sh = J.armR.sh, e = J.armR.el, r0 = sh.rotation.clone(), e0 = e.rotation.x; return tw(0.42, (k) => { const on = Math.sin(k * Math.PI); sh.rotation.x = r0.x - on * 0.75; sh.rotation.z = r0.z - on * 0.25; e.rotation.x = e0 + on * 0.6; }); }
async function puzzle(i) { pz = i; pzDone = false; const Z = PUZZLES[i]; farm.step = `puzzle${i + 1}`; lock(); talkOn = false; hush(0.3); Deal.replaceChildren(); Big.className = 'big';
  // the thought: a round picture of the robot's trouble, with two small bubbles down towards that robot
  Th.show(Z.name); ThBox.className = 'thought on'; ThBox.dataset.robot = Z.robot; R[Z.robot].lamp('unsure'); sound('hm', { gain: 0.6 });
  says(Z.say); skipShow(true, () => { if (pzDone || pz !== i) return; act(); if (picks[i] === undefined) picks[i] = 'skipped'; nextPuzzle(); });
  const jh = headPos(P.joe); allLook(jh); P.joe.face('grin');
  // Grandad Joe takes three photographs from his waistcoat and deals them onto the table like cards
  const from = onPage(P.joe.joints.armR.hand.getWorldPosition(new THREE.Vector3()));
  Z.photos.forEach((ph, k) => { const c = el('button', 'photo'); c.dataset.t = 'photo'; c.dataset.id = ph.id; c.append(photo(ph.id, 170, 128)); c.style.setProperty('--fx', `${from.x}px`); c.style.setProperty('--fy', `${from.y}px`); c.style.setProperty('--rot', `${[-5, 2, 6][k]}deg`); c.style.setProperty('--k', k);
    c.onclick = (e) => { e.stopPropagation(); choose(i, ph, c); }; Deal.append(c); });
  for (let k = 0; k < 3; k++) { dealArm(); night('deal'); await wait(0.34); if (pz !== i) return; const d = Deal.children[k]; if (d) { d.classList.add('down'); setTimeout(() => d.classList.add('ready'), 450); } }
  await wait(0.3); if (pz === i) allLook(cam.position); unlock(); }
async function choose(i, ph, c) { if (pzDone || pz !== i || !c.classList.contains('down')) return; act(); counts.decisions++; if (picks[i] === undefined) picks[i] = ph.id; const Z = PUZZLES[i];
  if (ph.right) { pzDone = true; skipShow(false); Th.lamp(true); R[Z.robot].lamp('sure'); R[Z.robot].hop && R[Z.robot].hop(); chime(); night('clap'); c.classList.add('yes'); for (const o of Deal.children) if (o !== c) o.classList.add('gone'); clap();
    lock(); await wait(2.2); nextPuzzle(); }
  else { sound('hm'); for (const o of Deal.children) o.classList.remove('no'); void c.offsetWidth; c.classList.add('no'); says([ph.hint, Z.ask]); } }
async function nextPuzzle() { pzDone = true; skipShow(false); const i = pz; pz = -1; for (const o of Deal.children) o.classList.add('away'); ThBox.className = 'thought'; R[PUZZLES[i].robot].lamp('sure'); await wait(0.45); Th.hide(); unlock();
  if (i < PUZZLES.length - 1) puzzle(i + 1); else stepQuestion(); }
// the family claps: both hands meet in front, five times
function clap() { for (const who of ['joe', 'mina', 'nell', 'kit', 'rosa']) { const p = P[who]; if (!p) continue; const J = p.joints, L0 = J.armL.sh.rotation.clone(), R0 = J.armR.sh.rotation.clone(), le = J.armL.el.rotation.x, re = J.armR.el.rotation.x; p.face('open');
    tw(1.3, (k) => { const on = Math.min(1, k * 6, (1 - k) * 6), beat = Math.abs(Math.sin(k * Math.PI * 5)) * on; J.armL.sh.rotation.set(L0.x + (-1.1 - L0.x) * on, 0, L0.z + (-0.25 + beat * 0.35 - L0.z) * on); J.armR.sh.rotation.set(R0.x + (-1.1 - R0.x) * on, 0, R0.z + (0.25 - beat * 0.35 - R0.z) * on); J.armL.el.rotation.x = le + (-0.7 - le) * on; J.armR.el.rotation.x = re + (-0.7 - re) * on; if (k >= 1) p.face('grin'); }); } }

// ---- step 5: the teacher's question ----------------------------------------------------------------------------------------------------
const Q = el('div', 'qcard', `<p class="q">${esc(W.q)}</p><p class="q2">${esc(W.q2)}</p>`); L.append(Q); toys.label(Q); speakable(Q);
async function stepQuestion(instant = false, thanked = false) { farm.step = 'question'; skipShow(false); Deal.replaceChildren(); ThBox.className = 'thought'; bookOff();
  // after the third of Florence's questions she thanks the child; after "Skip the questions" she goes straight on
  const said = thanked ? [QW.thanks] : []; says(said);
  talkOn = false; hush(0.25); lock(); if (instant) { s.eye = [...CAMS.wide.eye]; s.at = [...CAMS.wide.at]; s.fov = CAMS.wide.fov; } else await glide(CAMS.wide, 2); unlock();
  lookCam(); says([...said, W.qSay]); Q.className = 'qcard on'; go(W.night, () => stepNight()); }

// ---- step 6: good night (the three job cards that hung here are gone: the badge carries the career sentence, PART-2-PLAN.md section 6.2) ------------------
// (proud plan, round 2, item 1) the good night's helpers. The moon of the good night stands low in the north-north-east (21 degrees east of north,
// 6.5 degrees up), its disc about 63 pixels across in the picture (the plan's range is 56 to 70); pale cream, as the shared sky draws it
const MOON_NIGHT = new THREE.Vector3(0.356, 0.113, -0.928), MOON_PX = +QS.get('moonpx') || 63;
const HIDE_X = +QS.get('hidex') || 46;   // where on Farm Road the farmhouse hides the truck from the good night view (measured: its lamps are clear from x 18 to 44.7)
function moonInView() { const m = s.sky && s.sky.moon; if (!m || !m.visible) return false; const v = m.getWorldPosition(new THREE.Vector3()).project(cam), e = 0.12; return v.z < 1 && Math.abs(v.x) < 1 + e && Math.abs(v.y) < 1 + e; }
function nightMoon() { if (!s.sky || !s.look) return; s.sky.setLook({ ...s.look, moonDir: MOON_NIGHT.clone() }); const h = view.clientHeight || 525, f = CAMS.night.fov * Math.PI / 180, d = s.sky.moon.position.length() || 700;
  s.sky.moon.scale.setScalar(MOON_PX * d * 2 * Math.tan(f / 2) / (32 * h)); }
// Pip and Fern roll to the east end of the table and turn to face the camera
const ROLL = { pip: [10.4, -13.0], fern: [11.2, -14.6] };
function rollRobots(sec) { const e = CAMS.night.eye; for (const [name, [x, z]] of Object.entries(ROLL)) { const r = R[name]; if (!r) continue; const p0 = r.position.clone(), a0 = r.rotation.y, a1 = Math.atan2(e[0] - x, e[2] - z);
    let da = a1 - a0; while (da > Math.PI) da -= 2 * Math.PI; while (da < -Math.PI) da += 2 * Math.PI; r.userData.home = new THREE.Vector3(x, p0.y, z);
    const at = (k) => { const q = ease(k); r.position.set(p0.x + (x - p0.x) * q, p0.y, p0.z + (z - p0.z) * q); r.rotation.y = a0 + da * q; };
    if (sec <= 0) at(1); else tw(sec, at); } }
// Grandad Joe and Mina sit with their backs to the good night camera: each turns on the bench by 60 degrees towards it, then everybody looks at the child
function turnToCamera() { const e = CAMS.night.eye; const turns = ['joe', 'mina'].map((w) => { const p = P[w]; if (!p) return null; const a0 = p.rotation.y, want = Math.atan2(e[0] - p.position.x, e[2] - p.position.z);
    let da = want - a0; while (da > Math.PI) da -= 2 * Math.PI; while (da < -Math.PI) da += 2 * Math.PI; return [p, a0, Math.sign(da) * Math.min(Math.abs(da), Math.PI / 3)]; }).filter(Boolean);
  tw(0.6, (k) => { for (const [p, a0, da] of turns) p.rotation.y = a0 + da * ease(k); }).then(() => { lookCam(); farm.settled = true; }); }
async function stepNight(instant = false) { farm.step = 'night'; skipShow(false); Q.className = 'qcard'; bookOff();
  // (proud plan U1) the good night has its own camera, low at the south-west end of the table; it glides there in 2.5 seconds
  // (proud plan, round 2, item 1) during the glide Pip and Fern roll to the east end of the table and face the camera, and the moon moves to the
  // low north-north-east once the old moon has left the picture (it never jumps while it is in view)
  lock(); if (instant) { s.eye = [...CAMS.night.eye]; s.at = [...CAMS.night.at]; s.fov = CAMS.night.fov; rollRobots(0); nightMoon(); }
  else { const g = glide(CAMS.night, 2.5); rollRobots(2); let moved = false; tw(2.5, (k) => { if (moved || k < 0.5) return; if (!moonInView() || k >= 1) { moved = true; nightMoon(); } }); await g; if (!moved) nightMoon(); }
  says(W.bye); hush(0.6);
  // Rosa waves and goes off to drive the truck
  const rosa = P.rosa; rosa.wave(); await wait(1.0); const r0 = rosa.position.clone(); rosa.rotation.y = Math.PI; rosa.pose('walk', 0);
  await tw(2.2, (k) => { rosa.position.set(r0.x - 0.4 * k, 0, r0.z - 6 * k); rosa.pose('walk', Math.sin(k * Math.PI * 7)); });
  rosa.visible = false;
  // far off on Farm Road, the truck toots twice and its lights move away east, towards the glow of the city
  night('toot'); const tr = S.truck; tr.lights(1); const t0 = tr.position.clone(); allLook(tr.position);
  for (const o of Object.values(P)) if (o !== rosa) o.wave(); for (const r of Object.values(R)) r.wave && r.wave();
  // (proud plan, round 2, item 1) it pulls away east and reaches x 48 after 9 seconds, at an even speed after the first second; when it has gone
  // behind the farmhouse, Grandad Joe and Mina turn on the bench towards the camera and everybody looks at the child
  { const D = 48 - t0.x, v = D / 8.5; let turned = false;
    tw(9, (k) => { const t = k * 9, d = t < 1 ? v * t * t / 2 : v * (t - 0.5); tr.position.set(t0.x + d, 0, t0.z); if (!turned && tr.position.x >= HIDE_X) { turned = true; turnToCamera(); } }).then(() => { if (!turned) turnToCamera(); }); }
  await wait(2.2);
  // Biscuit lifts his head, ears up, looks south towards the woods and the river, and gives one soft bark
  const bis = S.biscuit; bis.sit && bis.sit(true); const ear = bis.head.children.find((c) => c.rotation && Math.abs(c.rotation.z + 1.0) < 0.01); if (ear) ear.rotation.z = 0; bis.head.rotation.y = 0.9; await wait(0.6); bis.bark(); night('woof');
  S.farm.setClock(20, 5); await wait(0.5); lookCam(); unlock();
  if (OLD_PUZZLES || picks.length) put('supper', { picks: PUZZLES.map((_, k) => picks[k] ?? 'skipped'), done: true }); else keepQuiz(quizKept || (Array.isArray(rec.supper.quiz) ? rec.supper.quiz : []), true);
  tell('end');
  jingle(); farm.done = true;
  go(NEXT || W.again, () => { if (NEXT) tell('next'); if (!NEXT || (!framed && !SEG)) location.reload(); }); }

// ---- where each target is on the screen, for the mouse script only -------------------------------------------------------------------
Object.defineProperty(farm, 'targets', { get() { const out = {}; const c = (e) => { const b = e.getBoundingClientRect(); return { x: Math.round(b.left + b.width / 2), y: Math.round(b.top + b.height / 2), w: Math.round(b.width), h: Math.round(b.height), id: e.dataset.id || e.dataset.which || '' }; };
  if (farm.step === 'open' && bookCan) { const m = onPage(S.bookMid()), r = view.getBoundingClientRect(); out.book = [{ x: Math.round(r.left + m.x), y: Math.round(r.top + m.y) }]; }
  for (const e of document.querySelectorAll('[data-t]')) { if (!e.isConnected || !e.getClientRects().length) continue; if ((e.classList.contains('zoom') || e.classList.contains('big')) && !e.classList.contains('on')) continue;
    if (e.closest('.book') && !B.classList.contains('on')) continue; if (e.closest('.deal') && (!e.classList.contains('ready') || e.classList.contains('away'))) continue;
    if ((e.classList.contains('rf-deal') && !e.classList.contains('ready')) || e.disabled) continue;
    const k = e.dataset.t; (out[k] = out[k] || []).push(c(e)); }
  return out; } });
// where each thing that is only alive is on the screen (for the mouse script's hovers): the middle of its box, if it is in the picture
farm.toyspots = () => { const r = view.getBoundingClientRect(), out = [], ray = new THREE.Raycaster(), v2 = new THREE.Vector2(); let i = -1;
  // a point counts only if the first thing under it in the picture is this thing (a thing behind a wall or a person is not offered)
  const mine = (o, w) => { const c = w.clone().project(cam); if (c.z > 1 || Math.abs(c.x) > 0.92 || Math.abs(c.y) > 0.92) return null; v2.set(c.x, c.y); ray.setFromCamera(v2, cam);
    const h = ray.intersectObjects(s.scene.children, true).find((x) => x.object.visible && !x.object.isSprite && !x.object.isLine && !x.object.isPoints); if (!h) return null; for (let q = h.object; q; q = q.parent) if (q === o) return c; return null; };
  for (const o of toys.list) { i++; if (!o.visible) continue; const b = new THREE.Box3().setFromObject(o); if (b.isEmpty()) continue; const cands = [b.getCenter(new THREE.Vector3())]; o.traverse((m) => { if (m.isMesh && cands.length < 24) cands.push(m.getWorldPosition(new THREE.Vector3())); });
    let c = null; for (const w of cands) { c = mine(o, w); if (c) break; } if (!c) continue;
    out.push({ i, name: `${o.userData.kind || 'thing'}${o.userData.who ? ' ' + o.userData.who : ''}`, x: Math.round(r.left + (c.x + 1) / 2 * r.width), y: Math.round(r.top + (1 - c.y) / 2 * r.height) }); } return out; };
// how a thing stands at this moment, as one number from every part's place and turn (the mouse script compares it before and after a hover)
farm.pose = (i) => { const o = [...toys.list][i]; let n = 0; if (!o) return 0; o.traverse((x) => { n += Math.abs(x.position.x) * 1.3 + Math.abs(x.position.y) * 1.7 + Math.abs(x.position.z) * 1.1 + Math.abs(x.rotation.x) * 2.3 + Math.abs(x.rotation.y) * 2.9 + Math.abs(x.rotation.z) * 3.1 + x.scale.x * 0.7; }); return n; };
// whether the farm's own hover answer ran on a thing (the mouse script watches one thing at a time): its moves are wrapped, and its wobble, swing and spin are read
const WATCH = ['lookAt3', 'wag', 'peck', 'chew', 'wake', 'shake', 'swirl', 'flap', 'dive'];
farm.watch = (i) => { const o = [...toys.list][i]; if (!o) return; o.__hit = false; o.__was = [o.userData.wob || 0, o.userData.swing || 0, o.extra || 0];
  for (const k of WATCH) if (typeof o[k] === 'function' && !o['__' + k]) { const f = o[k]; o['__' + k] = f; o[k] = function (...a) { o.__hit = true; return f.apply(this, a); }; } };
farm.hit = (i) => { const o = [...toys.list][i]; if (!o) return false; const w = o.__was || [0, 0, 0]; return !!o.__hit || (o.userData.wob || 0) > w[0] + 1e-3 || (o.userData.swing || 0) > w[1] + 1e-3 || (o.extra || 0) > w[2] + 1e-3; };
farm.sizes = () => Object.fromEntries([...Object.entries(P), ...Object.entries(R)].map(([k, o]) => [k, [pxSize(o), headAt(o)]]));
// a click on the empty picture gets a kind word: Florence says again what to do now
view.addEventListener('click', (e) => { if (e.target !== $('c')) return; if (farm.step === 'open' && bookCan) says(W.open); });

// ---- the start, or a jump to a named step --------------------------------------------------------------------------------------------
ambience(20);
async function begin() { stepOpen(); await wait(0.1);
  if (AT === 'book') await openBook(true);
  if (AT === 'firstlast' || AT === 'debrief') await stepFirstLast(true);
  if (/^q[123]$/.test(AT)) { bookOff(); S.book.visible = true; stepQuiz(+AT[1] - 1); }
  if (AT.startsWith('puzzle')) { bookOff(); const n = Math.max(1, Math.min(3, +AT.slice(6) || 1)); for (let k = 0; k < n - 1; k++) picks[k] = 'skipped'; puzzle(n - 1); }
  if (AT === 'reveal' && SEG) stepReveal(true);
  if (AT === 'question') await stepQuestion(true);
  if (AT === 'night') await stepNight(true);
  farm.ready = true; }
setTimeout(begin, 300);
