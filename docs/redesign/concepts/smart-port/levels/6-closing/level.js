// The closing of Smart Port, "Lights on the water" (levels/6-closing/BRIEF.md), built on the shared port (../../port/), the level kit, the shared
// Mission Debrief and questions (../../../debrief/), the discovery glass and fact card (../../../discovery/) and the pressable effects. The child
// opens a canister, reads the Mission Debrief and its page of notes, answers Florence's three questions, opens a photograph of their own box in
// the city, flashes Beacon's lamp to the ship that is leaving, and goes on to the world map. Everything shown is made from the record smartport.v1;
// nothing is invented, and no discovery is made here. Every sentence is from the brief or ../../WORDS-WRITTEN.md through words.js.
// The page can be played in pieces (game/PART-2-PLAN.md section 7.2), because the postcard and the badge come between the questions and the farewell:
//   no ?seg=        the whole closing, which board 6 of the port map opens; it sends 'end', and 'next' on its last button
//   ?seg=debrief    the canister, the Mission Debrief, its notes and the three questions; it sends 'debriefed' when "Florence's three questions" is
//                   pressed and 'asked' when the button after the questions is pressed. ?seg=debrief&at=q1 starts at the first question
//   ?seg=farewell   the photograph, Beacon's lamp, the ship leaving and the two blue lamps; it sends 'end' and 'next' as the whole closing does
// ?at=open|debrief|notes|q1|q2|q3|asked|photo|lamp|end opens one step; ?record=sample|poor|asked|none uses a ready-made record;
// ?disc=all|none|75 is the shared discovery module's own; ?cam=ex,ey,ez,ax,ay,az,fov tries another balcony camera (checking only).
import { $, btn, says, setTray, setPlace } from '../../../level-kit/shell.js';
import { setScene, start, QS, wait, tw, view, glide, SPEED, cam, THREE } from '../../../level-kit/stage.js';
import { chime, jingle } from '../../../level-kit/sound.js';
import { glass } from '../../../discovery/discovery.js';
import { use, board, question } from '../../../debrief/debrief.js';
import { cornerButton } from '../../../pressable/pressable.js';
import { DISCOVERIES } from '../../port/discoveries.js';
import * as record from '../../port/record.js';
import { alive } from '../../port/alive.js';
import { clickSetup } from '../../port/click.js';
import { sound, ambience } from '../../port/port-sound.js';
import '../../port/tune.js';   // this gives the level's own speed to the shared pieces of ../../../engage/
import { note } from '../../../engage/sound.js';
import { after } from '../../../engage/breath.js';
import { rush, jobs, JOBS } from '../../port/sim.js';
import { makeWorld, VIEWS } from './scene.js';
import * as P from './pics.js';
import { W, LEVEL, FLAG_COLOUR, Q1, Q2, Q3, q1Yes, q2Yes, q3Yes, rushLines, rushMarks, happened1, happened2, moved, protectedLine, tradeNote, messageLine, switchesLine,
  jobsLine, sortLine, cranesLine, flagLine, ownerLine, stampLine } from './words.js';

const PART = '6-closing', AT = QS.get('at'), SEG = QS.get('seg'), NEXT = QS.get('next'), FRAMED = window.parent !== window, WHICH = QS.get('record');
setPlace({ number: 10, town: 'Smart Port', level: 'Lights on the water', label: '' });

// ---- the record: the child's own, or a ready-made one for checking ------------------------------------------------------------------------------
const FIELDS = ['flag', 'jobs', 'sort', 'cranes', 'handoff', 'rush'];
const ALL_AGENTS = { 1: 'agents', 2: 'agents', 3: 'agents', 4: 'agents', 5: 'agents', 6: 'agents' }, ALL_ASK = { 1: 'ask', 2: 'ask', 3: 'ask', 4: 'ask', 5: 'ask', 6: 'ask' };
const GOOD_SW = { 1: 'agents', 2: 'agents', 3: 'ask', 4: 'ask', 5: 'ask', 6: 'ask' }, GOOD_ANS = { e2: 'open', e4: 'one', e5: 'first', e7: 'stop' };
const ALL_ANS = { ...GOOD_ANS, e1: 'yes', e3: 'yes', e6: 'yes', e8: 'yes' };
const fig = (r) => ({ moved: r.moved, asks: r.asks, wrong: [...r.wrong], medicine: r.medicine, onTime: r.onTime });
function ready(which) { const R = JSON.parse(JSON.stringify(record.READY));
  if (which === 'poor') { const lr = rush({ switches: ALL_AGENTS });
    R.flag = { flag: 'diamond', inside: 'drums', first: { moved: 1 }, last: { moved: 1 }, tries: 1 };
    R.jobs.owners[9] = 'atlas'; R.jobs.first = { reached: 1, warm: true, box05: 'notMoved' }; R.jobs.last = { reached: 2, warm: true, box05: 'notMoved' };
    R.sort.stamped = []; R.sort.first = { good: 4 }; R.sort.last = { good: 6 };
    R.cranes.first = { onTime: 0, idle: 9, done: { star: null, otter: null, puffin: null } }; R.cranes.last = { onTime: 1, idle: 6, done: { star: null, otter: '12:00', puffin: null } };
    R.handoff.lines = []; R.handoff.plug = 'lofty'; R.handoff.first = { right: 1, stopped: 1, left: 1 }; R.handoff.last = { right: 1, stopped: 1, left: 1 };
    R.rush = { switches: { ...ALL_AGENTS }, answers: {}, first: fig(lr), last: fig(lr), tries: 1 }; }
  if (which === 'asked') { const lr = rush({ switches: ALL_ASK, answers: ALL_ANS });
    R.flag = { flag: 'squares', inside: 'bicycles', first: { moved: 2 }, last: { moved: 2 }, tries: 1 }; R.jobs.owners[9] = 'nobody'; R.sort.stamped = [17];
    R.handoff.lines = ['number', 'colour']; R.rush = { switches: { ...ALL_ASK }, answers: { ...ALL_ANS }, first: fig(lr), last: fig(lr), tries: 1 }; }
  return R; }
const REC = {}; { const R = WHICH === 'none' ? {} : WHICH ? ready(WHICH) : null; for (const f of FIELDS) REC[f] = R ? (R[f] || null) : (record.has(f) ? record.get(f) : null); }
const FLAG = REC.flag || record.READY.flag;   // the flag and box 07 of the pictures: the ready-made ones when the opening was not played (brief, question 1)

// ---- the world ------------------------------------------------------------------------------------------------------------------------------------
let camOver = null; { const v = (QS.get('cam') || '').split(',').map(Number); if (v.length >= 6 && v.every(Number.isFinite)) camOver = { eye: v.slice(0, 3), at: v.slice(3, 6), fov: v[6] || 54 }; }
for (const [k, q] of [['lamp', 'lampcam'], ['end', 'endcam']]) { const v = (QS.get(q) || '').split(',').map(Number); if (v.length >= 6 && v.every(Number.isFinite)) VIEWS[k] = { eye: v.slice(0, 3), at: v.slice(3, 6), fov: v[6] || VIEWS[k].fov }; }   // ?lampcam= and ?endcam=, in the form of ?cam=, for checking only
const Wd = makeWorld({ flag: FLAG.flag, flagColour: FLAG_COLOUR[FLAG.flag], cam: camOver });
setScene(Wd.s); start(); ambience(21);
const life = alive(Wd.s, { port: Wd.port, things: Wd.cast, holding: () => false });
Wd.extra.push((t) => life.tick(t));
const layer = document.createElement('div'); layer.id = 'cl'; view.append(layer);
const el = (tag, cls, html = '') => { const e = document.createElement(tag); if (cls) e.className = cls; if (html) e.innerHTML = html; return e; };
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const button = (cls, html, label, fn, into = layer) => { const b = el('button', cls, html); b.type = 'button'; if (label) b.setAttribute('aria-label', label); b.addEventListener('click', (e) => { e.stopPropagation(); fn(e); }); into.append(b); return b; };
if (!FRAMED) cornerButton({ into: view, icon: 'map', says: W.map, label: W.map, buttonClass: 'btn', map: () => { location.href = '../../game/index.html'; } });
glass(DISCOVERIES, { slip: 'top' });
if (SEG) document.body.dataset.seg = SEG;   // in the ending the glass is out of sight until the farewell, as in ../../../explorer/explorer.css (level.css)
clickSetup({ level: 'close', press: '.cl-can, .cl-ring', next: '.cl-next', title: 'Lights on the water', small: 'Smart Port', lures: false });
let floNow = []; const flo = (l) => { floNow = [].concat(l).filter(Boolean); says(floNow); };
life.label($('say'));
const C = { moveOn: 0, decisions: 0, longestWait: 0, firstAction: null, t0: performance.now() };
const ST = { step: 'start', quiz: [], photoSeen: false, lampDone: false, flashes: 0, sent: [] };
// what the game page hears from this page
const tell = (what) => { ST.sent.push(what); try { if (FRAMED) window.parent.postMessage({ smartPort: what, part: PART }, '*'); } catch (e) { /* played by itself */ } };
window.port = { world: Wd, get step() { return ST.step; }, record: () => record.get('close'), counts: C, state: ST, part: PART, rec: REC, targets: {} };
const moveOn = () => { C.moveOn++; if (C.firstAction === null) C.firstAction = Math.round((performance.now() - C.t0) / 100) / 10; };

// ---- people: their bubbles, and how they react -----------------------------------------------------------------------------------------------
const bubs = { marla: el('p', 'cl-bubble'), finn: el('p', 'cl-bubble') }; for (const b of Object.values(bubs)) { b.hidden = true; layer.append(b); }
const bubble = (who, words) => { const b = bubs[who]; b.textContent = words || ''; b.hidden = !words; };
const E = Wd.E;
const turnToChild = (on) => { if (on) { Wd.marla.lookAt(...E); Wd.finn.lookAt(...E); } else { Wd.marla.look(null); Wd.finn.look(null); } };
const cheer = async () => { Wd.finn.face('open'); Wd.finn.pose('cheer'); Wd.marla.face('grin'); await wait(1.1); Wd.finn.pose('sit'); Wd.finn.face('grin'); Wd.marla.face('smile'); };
const wonder = () => { Wd.finn.face('o'); setTimeout(() => Wd.finn.face('grin'), 1200 / SPEED); };

// ---- the five round portraits along the bottom, with eyes that follow the pointer (toys: no yellow, no button look) ---------------------------------
const ROW = ['atlas', 'beacon', 'lofty', 'tally', 'rumble'];
const portraits = el('div', 'cl-portraits'); layer.append(portraits);
const faces = ROW.map((n) => { const f = el('div', 'cl-portrait', P.portrait(n)); f.dataset.agent = n; f.dataset.toy = ''; portraits.append(f);
  f.addEventListener('pointerenter', () => { f.classList.remove('wob', 'hop'); void f.offsetWidth; f.classList.add('wob'); sound(n, { gain: 0.25 }); });
  f.addEventListener('click', () => { f.classList.remove('wob', 'hop'); void f.offsetWidth; f.classList.add('hop'); sound(n, { gain: 0.45 }); });
  f.addEventListener('animationend', () => f.classList.remove('wob', 'hop')); return f; });
addEventListener('pointermove', (e) => { for (const f of faces) { const r = f.getBoundingClientRect(); const dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2), d = Math.hypot(dx, dy) || 1, k = Math.min(1, d / 260);
  const eyes = f.querySelector('.cl-eyes'); if (eyes) eyes.setAttribute('transform', `translate(${(dx / d * 4.5 * k).toFixed(2)} ${(dy / d * 3.5 * k).toFixed(2)})`); } });

// ---- the canister at the brass station on the rail ------------------------------------------------------------------------------------------------
const can = button('cl-can', '<i class="cl-can-glass"><i class="cl-can-light"></i></i><i class="cl-can-cap"></i>', '', () => canClick()); can.hidden = true;
let canFor = null;
async function arrive(forWhat) { canFor = forWhat; can.hidden = false; can.classList.remove('in'); void can.offsetWidth; can.classList.add('in', 'cl-next'); sound('tubeOut', { gain: 0.5 }); await wait(0.7); sound('tubeIn', { gain: 0.9 }); }
function canClick() { if (canFor === 'open' && ST.step === 'open') { moveOn(); can.classList.remove('cl-next'); sound('tubeOut', { gain: 0.35 }); can.hidden = true; showBoard(); return; }
  if (canFor === 'photo' && ['photo', 'lamp', 'end'].includes(ST.step)) { if (!photo.hidden) { closePhoto(); return; } if (!ST.photoSeen) moveOn(); openPhoto(); } }

// ---- the Mission Debrief: the board and its page of notes --------------------------------------------------------------------------------------
use({ into: view, say: flo, tray: setTray, button: (l, k, fn) => btn(l, k === 'sun' ? 'sun' : 'small', fn), note: () => sound('tick', { gain: 0.25 }), ding: () => chime() });
const empty = (lvl, id) => ({ empty: true, text: W.empty(LEVEL[lvl]), id });
const allAlone = rush({ switches: ALL_AGENTS }).moved;
function boardColumns() { const r = REC.rush && REC.rush.last, h = REC.handoff;
  return [
    // PROUD-PLAN item 4: the board keeps one card in "What happened" and one in "What you did"; box 07 in the fog and the mended message are on the page of notes
    { heading: W.heads[0], key: 'happened', cards: [r ? { pic: P.rushPic(r), text: happened1(r), id: 'rush' } : empty('rush', 'rush')] },
    { heading: W.heads[1], key: 'trade', join: W.but, note: r ? tradeNote(r, allAlone) : '', cards: r ? [{ pic: P.movedPic(r), text: moved(r), id: 'moved' }, { pic: P.protectedPic(r), text: protectedLine(r), id: 'protected' }] : [empty('rush', 'moved'), empty('rush', 'protected')] },
    { heading: W.heads[2], key: 'did', note: h && REC.rush && REC.jobs ? W.doNote : '', cards: [REC.rush ? { pic: P.switchesPic(REC.rush.switches), text: switchesLine(REC.rush.switches), id: 'switches' } : empty('rush', 'switches')] },
  ]; }
function notesColumns() { const h = REC.handoff, j = REC.jobs, so = REC.sort, cr = REC.cranes, atlasMoved = (REC.flag && REC.flag.last && Number.isFinite(REC.flag.last.moved)) ? REC.flag.last.moved : 2;
  const firstOf = (x) => (x && x.first) || (x && x.last);
  return [
    { heading: LEVEL.jobs, key: 'jobs', cards: [j ? { pic: P.jobsPic(j.last.reached), text: jobsLine(atlasMoved, j.last.reached), big: P.pair(P.jobsPic(firstOf(j).reached ?? j.last.reached), P.jobsPic(j.last.reached), W), id: 'jobs' } : empty('jobs', 'jobs')] },
    { heading: LEVEL.sort, key: 'sort', cards: [so ? { pic: P.sortPic(so.last.good), text: sortLine(so.last.good, 11, so.stamped), big: P.pair(P.sortPic(firstOf(so).good ?? so.last.good), P.sortPic(so.last.good), W), id: 'sort' } : empty('sort', 'sort')] },
    { heading: LEVEL.cranes, key: 'cranes', cards: [cr ? { pic: P.cranesPic(cr.last), text: cranesLine(cr.last), big: P.pair(P.cranesPic(firstOf(cr)), P.cranesPic(cr.last), W), id: 'cranes' } : empty('cranes', 'cranes')] },
    { heading: LEVEL.handoff, key: 'handoff', cards: h ? [{ pic: P.handoffPic(h), text: happened2(h), id: 'handoff' }, { pic: P.messagePic(h), text: messageLine(h), id: 'message' }] : [empty('handoff', 'handoff')] },
  ]; }
// the flap sheet's rail and hinges round the paper
const frame = (sheet) => { const f = el('div', 'cl-flapsheet'); f.append(el('i', 'cl-rail'), sheet, el('i', 'cl-hinge l'), el('i', 'cl-hinge r')); return f; };
let B = null;
function closeBoard() { if (B) { B.close(); B = null; } }
function showBoard() { ST.step = 'debrief'; closeBoard(); B = board({ title: W.title, frame, columns: boardColumns(), cls: 'cl-board' }); B.el.classList.add('swing'); sound('flaps', { gain: 0.7 });
  bubble('marla', null); turnToChild(true); Wd.finn.face('grin'); flo([W.debrief]);
  setTray([btn(W.turn, 'small cl-turn', () => showNotes()), btn(W.questions, 'sun cl-q', () => { moveOn(); toQuestions(); })]); }
function showNotes() { ST.step = 'notes'; closeBoard(); B = board({ title: W.title, frame, columns: notesColumns(), cls: 'cl-board cl-notes' }); B.el.classList.add('turn'); sound('flaps', { gain: 0.8 });
  const lines = el('div', 'cl-lines3'); const rows = [];
  if (REC.flag) rows.push([P.flagIcon(REC.flag), flagLine(REC.flag)]);
  if (REC.jobs) rows.push([P.ownerIcon(REC.jobs.owners[9]), ownerLine(REC.jobs.owners[9])]);
  if (REC.sort) rows.push([P.stampIcon(), stampLine(REC.sort.stamped)]);
  for (const [pic, t] of rows) { const p = el('p', 'cl-line3', `<span class="cl-ic">${pic}</span><span>${esc(t)}</span>`); p.dataset.toy = ''; lines.append(p); }
  if (rows.length) B.sheet.append(lines);
  setTray([btn(W.back, 'small cl-back', () => showBoard()), btn(W.questions, 'sun cl-q', () => { moveOn(); toQuestions(); })]); }

// ---- Florence's three questions --------------------------------------------------------------------------------------------------------------------
const EVENINGS = [{ sw: ALL_AGENTS, ans: {} }, { sw: GOOD_SW, ans: GOOD_ANS }, { sw: ALL_ASK, ans: ALL_ANS }].map((e) => ({ ...e, r: rush({ switches: e.sw, answers: e.ans }) }));
const same = (a, b) => [1, 2, 3, 4, 5, 6].every((k) => a[k] === b[k]);
// question 1: the same trial hour of Agent Jobs with three teams; how many boxes each got through comes from port/sim.js
const FITS = JOBS.fits, every = (o) => Object.fromEntries(Object.keys(FITS).map((k) => [k, o]));
const TEAMS = [every('atlas'), { ...FITS }, { ...FITS, 3: 'beacon' }].map((owners, i) => ({ name: Q1.rows[i], owners, reached: jobs(owners).reached }));
async function q1() { const mine = REC.jobs ? TEAMS.findIndex((T) => Object.keys(FITS).every((k) => (REC.jobs.owners || {})[k] === T.owners[k])) : -1;
  return question({ number: 1, of: 3, lead: W.lead, ask: Q1.ask, kind: 'words', cls: 'cl-q cl-q1q', right: 1, answers: Q1.answers.map((t) => ({ text: t })),
    evidence: { pic: P.q1Pic(TEAMS), move: (box) => { const q = box.querySelector('.cl-q1'); if (q) q.classList.add('go');
      const row = mine >= 0 && box.querySelector(`.cl-team[data-team="${mine}"]`); if (row && !row.querySelector('.cl-myflag')) row.insertAdjacentHTML('beforeend', `<svg class="cl-myflag" viewBox="0 0 40 28">${P.flagG(FLAG.flag, 2, 2, 36, 24)}</svg>`); } },
    clue: Q1.clue, hint: (i) => Q1.hint[i] || Q1.clue, yes: () => q1Yes(mine) }); }
async function q2() { const h = REC.handoff, f = FLAG;
  return question({ number: 2, of: 3, ask: Q2.ask, kind: 'pictures', cls: 'cl-q cl-q2q', right: 1,
    answers: Q2.slips.map((t, i) => ({ pic: P.slipPic(t, i), text: Q2.names[i] })),
    evidence: { pic: P.q2Pic(f), move: (box) => { const ls = h ? (h.lines || []) : [], ok = ls.includes('number');
      const slip = document.querySelector('.cl-aslip[data-slip="1"]');
      if (slip) { const v = slip.querySelector('.cl-aslip-v'); if (ok) v.innerHTML = ['number', 'pad', 'colour', 'time'].filter((l) => ls.includes(l)).map((l) => `<span>${esc(P.STAMP_WORDS[l])}</span>`).join(''); else v.innerHTML = '<span class="gap"></span><span class="gap"></span>'; slip.classList.add(ok ? 'stamped' : 'gaps'); }
      const t = box.querySelector('.cl-q2-tally'); if (t && ok) t.classList.add('go'); } },
    clue: Q2.clue, hint: (i) => Q2.hint[i] || Q2.clue, yes: () => q2Yes(h) }); }
async function q3() { const k = REC.rush, kr = k ? k.last : null;
  return question({ number: 3, of: 3, ask: Q3.ask, kind: 'words', cls: 'cl-q cl-q3q', right: 1, answers: Q3.answers.map((t) => ({ text: t })),
    evidence: { pic: P.q3Pic(EVENINGS, rushLines), move: (box) => { const MK = { g: '✓', f: '–', p: '✕' };
      box.querySelectorAll('.cl-eve[data-eve]').forEach((row) => { const r = EVENINGS[+row.dataset.eve].r, m = rushMarks(r); [0, 1].forEach((j) => { const i = row.querySelector(`.cl-line[data-l="${j}"] .cl-mk`); if (i) { i.textContent = MK[m[j].mark]; i.className = `cl-mk on ${m[j].mark}`; i.setAttribute('aria-label', m[j].text); } }); });
      if (!kr) return; const match = EVENINGS.findIndex((e) => same(e.sw, k.switches) && e.r.moved === kr.moved && e.r.medicine === kr.medicine);
      const fl = `<svg class="cl-myflag" viewBox="0 0 40 28">${P.flagG(FLAG.flag, 2, 2, 36, 24)}</svg>`;
      if (match >= 0) { const row = box.querySelector(`.cl-eve[data-eve="${match}"]`); if (row) row.insertAdjacentHTML('beforeend', fl); return; }
      const mine = box.querySelector('.cl-mine'); if (mine) { mine.innerHTML = `${P.switchesPic(k.switches, true)}<span class="cl-lines">${rushLines(kr).map((l) => `<span class="cl-line">${esc(l)}</span>`).join('')}</span>${fl}`; mine.hidden = false; } } },
    clue: Q3.clue, hint: (i) => Q3.hint[i] || Q3.clue, yes: () => q3Yes(kr) }); }
// Marla and Finn react to each answer: a cheer for the one Florence meant, a small surprise for another
const RIGHT = [1, 1, 1];
document.addEventListener('click', (e) => { const a = e.target.closest('.dq-ans'); if (!a || a.disabled) return; const q = document.querySelector('.dq-q'); if (!q) return;
  const n = q.classList.contains('cl-q1q') ? 0 : q.classList.contains('cl-q2q') ? 1 : 2, i = [...a.parentNode.children].indexOf(a); if (i === RIGHT[n]) cheer(); else wonder(); }, true);
async function toQuestions() { if (SEG === 'debrief') tell('debriefed'); closeBoard(); flo([]); const qs = [q1, q2, q3]; ST.quiz = [];
  for (let i = 0; i < 3; i++) { ST.step = `q${i + 1}`; const a = await qs[i](); ST.quiz[i] = a; if (a !== 'skipped') C.decisions++; if (a === 'skipped') { for (let j = i + 1; j < 3; j++) ST.quiz[j] = 'skipped'; break; } }
  afterQuestions(); }
function saveClose() { record.put('close', { seen: true, quiz: [0, 1, 2].map((i) => (ST.quiz[i] === undefined ? 'skipped' : ST.quiz[i])) }); }

// after the last answer or the skip: Florence's thanks, only if the third question was answered. In the piece ?seg=debrief one button ends the piece; the
// whole closing goes on to the photograph by itself
async function afterQuestions() { saveClose(); setTray([]); const answered = ST.quiz[2] !== undefined && ST.quiz[2] !== 'skipped'; flo(answered ? [W.thanks] : []); turnToChild(true); Wd.marla.pose('lean');
  if (SEG === 'debrief') { ST.step = 'asked'; const go = btn(W.goOn, 'sun cl-goon', () => { go.disabled = true; moveOn(); tell('asked'); }); setTray([go]); return; }
  if (answered) await wait(2.4); toPhoto(); }

// ---- the photograph ------------------------------------------------------------------------------------------------------------------------------
const photo = el('figure', 'cl-photo'); photo.hidden = true; layer.append(photo);
function toPhoto() { ST.step = 'photo'; setTray([]); flo([W.photo]); arrive('photo'); }
function openPhoto() { photo.innerHTML = P.photoPic(FLAG); photo.hidden = false; photo.classList.remove('out'); void photo.offsetWidth; photo.classList.add('out'); can.classList.remove('cl-next'); can.classList.add('open');
  sound('snap', { gain: 0.5 }); bubble('finn', W.finn); cheer(); ST.photoSeen = true; }
function closePhoto() { photo.hidden = true; can.classList.remove('open'); bubble('finn', null); if (ST.step === 'photo') toLamp(); }
view.addEventListener('click', (e) => { if (photo.hidden || e.target.closest('.cl-can')) return; closePhoto(); });

// ---- the last thing: Beacon's lamp, and Kittiwake leaving on the tide ------------------------------------------------------------------------------
const ring = button('cl-ring', '<i></i>', 'Beacon', () => lampClick()); ring.hidden = true;
async function toLamp() { ST.step = 'lamp'; sea = null; bubble('finn', null); turnToChild(false); Wd.kitti.horn(); sound('horn', { gain: 0.6 }); flo([W.lamp]);
  tw(2.5, (k) => Wd.leave(0.03 * k)); await glide(VIEWS.lamp, 1.6); ring.hidden = false; ring.classList.add('cl-next'); }
// SP-5 (docs/redesign/engagement/BUILD-PLAN.md): at the goodnight Beacon's light follows the pointer over the sea. Each ship it crosses lights her own lamps once and plays her note;
// when every ship has answered, the goodnight goes on by itself as if the lamp had been clicked. A plain click on the lamp does it at once, and nothing happens to a child who does nothing
const answered = new Set(), rayS = new THREE.Raycaster(), ndc = new THREE.Vector2(); let sea = null;
view.addEventListener('pointermove', (e) => { sea = [e.clientX, e.clientY]; }); view.addEventListener('pointerleave', () => { sea = null; });
function seaAt([x, y]) { const r = view.getBoundingClientRect(); ndc.set((x - r.left) / r.width * 2 - 1, 1 - (y - r.top) / r.height * 2); rayS.setFromCamera(ndc, cam); const o = rayS.ray.origin, d = rayS.ray.direction; if (d.y > -0.05) return null; const t = Math.min(140, o.y / -d.y); return [o.x + d.x * t, 0, o.z + d.z * t]; }
Wd.extra.push(() => { const on = ST.step === 'lamp' && !ring.hidden && !ST.lampDone; Wd.sweepTo(on && sea ? seaAt(sea) : null); if (!on || !sea) return;
  for (const i of Wd.shipsIn()) if (!answered.has(i)) { answered.add(i); ST.answered = answered.size; Wd.shipAnswers(i); note(answered.size * 2 - 2); if (answered.size === Wd.ships) after(1, () => { if (ST.step === 'lamp' && !ST.lampDone) lampClick(); }); } });
async function lampClick() { if (!['lamp', 'end'].includes(ST.step)) return; ring.classList.remove('cl-next'); ST.flashes++;
  if (ST.flashes === 1) C.decisions++;
  Wd.flash(); for (let i = 0; i < 3; i++) setTimeout(() => sound('bell', { gain: 0.55 }), i * 800 / SPEED); Wd.answerLight();
  if (ST.lampDone) return; ST.lampDone = true; const t0 = performance.now();
  await wait(2.5); Wd.kitti.horn(); sound('horn', { gain: 0.9 }); setTimeout(() => sound('horn', { gain: 0.7 }), 500 / SPEED);
  await tw(6, (k) => Wd.leave(0.03 + 0.97 * k));
  C.longestWait = Math.max(C.longestWait, Math.round((performance.now() - t0) / 100) / 10);
  toEnd(); }

// ---- the end: two blue lamps across the river, and the way to the world map -------------------------------------------------------------------------
async function toEnd() { ST.step = 'end'; ring.hidden = true; Wd.lightToSea(); saveCloseSeen(); await glide(VIEWS.end, 1.6);
  tw(1.2, (k) => Wd.blueOn(0, k)); await wait(1.0); tw(1.2, (k) => Wd.blueOn(1, k)); Wd.finn.lookAt(-62, 5.4, -12);
  flo([W.end]); jingle();
  tell('end');
  setTray([btn(NEXT || W.world, 'sun cl-last', () => { moveOn(); tell('next'); if (!FRAMED) location.href = '../../../world/index.html?from=port'; })]); }
function saveCloseSeen() { const c = record.get('close'); record.put('close', { seen: true, quiz: Array.isArray(ST.quiz) && ST.quiz.length ? [0, 1, 2].map((i) => (ST.quiz[i] === undefined ? 'skipped' : ST.quiz[i])) : c.quiz || [] }); }

// ---- every frame: the overlays follow the 3D picture --------------------------------------------------------------------------------------------
const setXY = (e, x, y) => { e.style.left = `${Math.round(x)}px`; e.style.top = `${Math.round(y)}px`; };
function layout() { requestAnimationFrame(layout); const vw = view.clientWidth, vh = view.clientHeight;
  if (!can.hidden) { const [x, y] = Wd.stationTop(); setXY(can, x - can.offsetWidth / 2, y - can.offsetHeight + 6);
    // (final-check repair, 17 Dec 2026) when the camera has turned away from the station (the lamp, the flash, the end), the canister is not drawn outside the picture
    const inside = x > 0 && x < view.clientWidth && y > 0 && y < view.clientHeight + can.offsetHeight; can.style.visibility = inside ? '' : 'hidden'; }
  if (!ring.hidden) { const [x, y, ok] = Wd.toView(Wd.lampWorld()); ring.style.visibility = ok && x > 0 && x < vw && y > 0 && y < vh ? '' : 'hidden'; setXY(ring, x - ring.offsetWidth / 2, y - ring.offsetHeight / 2); }
  for (const [who, o] of [['marla', Wd.marla], ['finn', Wd.finn]]) { const b = bubs[who]; if (b.hidden) continue; const [x, y, ok] = Wd.headOf(o); if (!ok) continue; setXY(b, Math.max(70, Math.min(vw - b.offsetWidth - 12, x - b.offsetWidth / 2)), Math.max(64, y - b.offsetHeight - 16)); }
  // PROUD-PLAN item 3: the portraits stand in a row along the bottom edge at the right, clear of Finn and his crate
  setXY(portraits, vw - portraits.offsetWidth - 16, vh - portraits.offsetHeight - 10);
  // the photograph stands at the right, so that Finn's bubble stands outside it (PROUD-PLAN item 3)
  if (!photo.hidden) setXY(photo, vw - photo.offsetWidth - 28, Math.max(56, (vh - photo.offsetHeight) / 2 - 20));
  portraits.hidden = ['lamp', 'end'].includes(ST.step);
  portraits.style.visibility = document.querySelector('.dq-q') ? 'hidden' : ''; }   // no face looks out from behind a question's sheet
requestAnimationFrame(layout);

// ---- the start, and the addresses for single pictures (?at=) ------------------------------------------------------------------------------------------
async function openStep() { ST.step = 'open'; bubble('marla', W.marlaOpen); Wd.marla.lookAt(...E); flo([W.open]); await wait(1.0); arrive('open'); }
async function go() { setTray([]); await wait(0.3);
  if (SEG === 'farewell' && !AT) { turnToChild(true); return toPhoto(); }
  if (!AT || AT === 'open') return openStep();
  bubble('marla', null);
  if (AT === 'debrief') return showBoard();
  if (AT === 'notes') return showNotes();
  if (AT === 'q1' || AT === 'q2' || AT === 'q3') { turnToChild(true); closeBoard(); const n = +AT[1]; ST.step = AT; const qs = [q1, q2, q3]; for (let i = n - 1; i < 3; i++) { ST.step = `q${i + 1}`; ST.quiz[i] = await qs[i](); if (ST.quiz[i] === 'skipped') break; } return afterQuestions(); }
  if (AT === 'asked') { ST.quiz = [1, 1, 1]; return afterQuestions(); }
  if (AT === 'photo') { toPhoto(); await wait(1.2); openPhoto(); return; }
  if (AT === 'lamp') return toLamp();
  if (AT === 'end') { Wd.leave(1); ST.lampDone = true; return toEnd(); }
  openStep(); }
go();

// ---- for the play script: where each target is now, and what overlaps what ------------------------------------------------------------------------
const ctr = (e) => { if (!e || e.hidden || e.offsetParent === null) return null; const r = e.getBoundingClientRect(); return r.width ? [r.left + r.width / 2, r.top + r.height / 2] : null; };
window.port.targets = { can: () => ctr(can), ring: () => ctr(ring), card: (id) => ctr(document.querySelector(`.dq-card[data-card="${id}"]`)), big: () => ctr(document.querySelector('.dq-big')),
  answer: (i) => ctr(document.querySelectorAll('.dq-ans')[i]), tray: (cls) => ctr(document.querySelector(`#tray .${cls}`)), hint: () => ctr(document.querySelector('.dq-hint')), skip: () => ctr(document.querySelector('.dq-skip')),
  on: () => ctr(document.querySelector('.dq-on')),
  portrait: (k) => ctr(faces[k]), photo: () => ctr(photo), empty: () => { const v = view.getBoundingClientRect(); return [v.left + v.width * 0.5, v.top + v.height * 0.16]; } };
window.port.overlaps = () => { const R = {}; const add = (k, e) => { if (e && !e.hidden && e.offsetParent !== null && getComputedStyle(e).display !== 'none') { const r = e.getBoundingClientRect(); if (r.width) R[k] = r; } };
  if (can.style.visibility !== 'hidden') add('can', can); add('ring', ring); add('portraits', portraits); add('photo', photo); add('marlaSays', bubs.marla); add('finnSays', bubs.finn); add('board', document.querySelector('.dq-board .cl-flapsheet'));
  const out = [], v = view.getBoundingClientRect(), keys = Object.keys(R);
  for (let i = 0; i < keys.length; i++) { const a = R[keys[i]]; if (a.left < v.left - 1 || a.right > v.right + 1 || a.top < v.top - 1 || a.bottom > v.bottom + 1) out.push(`${keys[i]} leaves the picture`);
    for (let j = i + 1; j < keys.length; j++) { const b = R[keys[j]]; if (keys[i] === 'board' || keys[j] === 'board') continue; if (a.left < b.right - 1 && b.left < a.right - 1 && a.top < b.bottom - 1 && b.top < a.bottom - 1) out.push(`${keys[i]} overlaps ${keys[j]}`); } }
  return { out, rects: Object.fromEntries(keys.map((k) => [k, [Math.round(R[k].left), Math.round(R[k].top), Math.round(R[k].width), Math.round(R[k].height)]])) }; };
window.port.sizes = () => { const m = Wd.rectOf(Wd.marla), f = Wd.rectOf(Wd.finn); return { marla: Math.round(m.y1 - m.y0), finn: Math.round(f.y1 - f.y0) }; };
