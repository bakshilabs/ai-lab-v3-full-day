// Operation Surprise, level 3: Nook's Clue Chain (BRIEF.md). The hall at 15:00, looking up the stairwell wall at the clue machine. The child runs the
// afternoon, works backwards from Nook's guess to the ordinary things it was made from, then fits three narrow funnels and any number of corks to five
// tubes and runs the afternoon again.
//   ?at= told-1 told-2 start guess trace trace-joined parts-1 parts-2 parts-3 fit run result result-bell result-corks closer again end
import { s, house, folk, hat, AT, NEXT_WORDS, COLOUR, PARTY_HEX, says, setTray, btn, el, stage, pageOf, stageOf, scr, snd, SFX, speak, hush, holdSay, toyOff, setHat, tickers,
  go, view, lid, hubPx, SPOTS, faceCam, W, tapRing, clock, THREE, cup, setFloor } from './core.js';
import { DEV, PORT, TOP_Y, PAN, BELL, CH, ports, tops, showFit, FUNNEL_WORDS, FUNNEL_SVG, CORK_SVG, JAR_SVG, runAfternoon, runState, tipToRail, railFrom, panFrom, split, trace,
  playScene, drawScene, failed, shutter, resetPorts, clearMarbles, demoMarble, tryPic, railAt, MARBLE, clearQueue } from './machine.js';
import { chainRun, CARDS, CHAIN_MARBLE, CHAIN_PAIRS } from '../../house/nook.js';
import { HOURS, H } from '../../house/layout.js';
import { load, save, READY } from '../../house/record.js';
import { DISCOVERIES } from '../../house/discoveries.js';
import { glass, found } from '../../../discovery/discovery.js';
import { pages, point, ghost } from '../../../instruct/instruct.js';
import { showTitle } from '../../../pressable/pressable.js';
import { wait } from '../../../level-kit/stage.js';
import { MARK } from '../../../level-kit/shell.js';
import { chime, jingle } from '../../../level-kit/sound.js';
import { heldBreath, bright } from '../../house/tune.js';

const PART = '3-nooks-clue-chain';
const P = (opts) => ({ say: says, tray: setTray, button: btn, ...opts });
const COUNTS = { moveOn: 0, pages: 0, decisions: 0, longestWait: 0, firstAction: null };
const T0 = performance.now();
document.addEventListener('pointerdown', () => { if (COUNTS.firstAction == null) COUNTS.firstAction = Math.round(performance.now() - T0) / 1000; }, true);
// "Next" presses in pages and holds; the first run's last button ("Run the afternoon") starts the afternoon and is not counted (BRIEF.md, "The four counts")
document.addEventListener('click', (e) => { const b = e.target.closest && e.target.closest('[data-instruct="next"], [data-instruct="last"], [data-instruct="hold"]'); if (b && b.textContent.trim() === 'Next') COUNTS.pages++; }, true);
const decide = () => { COUNTS.decisions++; };

// ---- the words of the brief (BRIEF.md) and of the writer (WORDS-WRITTEN.md), exactly as given --------------------------------------------------
const SAY = {
  told1: 'This is how Nook guesses. Each thing Nook collects rolls down a tube as a marble.',
  told2: 'I have set it to practice, so nothing reaches Dad. Press the button to run this afternoon.',
  run: 'Run the afternoon',
  guess: 'I have a guess! A birthday party, for Dad, today at six. Shall I tell him?',
  right: 'Nook is right, and nobody told it. Click the bell to see what the guess was made from.',
  back: 'Start at Nook’s guess in the hall, and follow the tubes back the other way.',   // D7c, the nearest written sentence (game/NEW-WORDS.md)
  plates: 'Plates mean nothing. Visitors mean nothing. Together they mean people are coming to eat.',
  parts: ['You have three narrow funnels. A funnel lets a thing do its job and collect nothing more.', 'A cork switches a thing off.', 'Drag them onto the tops of the tubes. You can also click a part and then click a tube.'],
  drop: 'Drop it on the top of a tube.',
  bellGuess: 'I have a guess! A party!', quiet: 'A quiet afternoon. Nothing to tell.',
  faster: 'This time the afternoon runs twice as fast.',
  w21: 'This job did not get done this afternoon.',                 // W21
  closerBirthday: 'The song and the calendar were both left open. Together they told Nook it is a birthday and Dad is being kept away.',
  closerDoor: 'The door is corked. Nook collected nothing there, and nobody heard Aunt Mabel ring.',
  closerApart: 'Two clues were left, and they do not belong together. Nook could not make anything of them.',
  endGood: (n) => `Nook kept ${n} clues from this afternoon, and every job in the house still works.`,
  endMore: 'You can come back and change the parts at any time.',
  startAgain: 'Start again',                                        // W10
  change: 'Change the parts', goOn: 'Go on',
};
const NAME = { peep: 'Peep, the doorbell camera', calendar: 'The family calendar', list: 'The shopping list', speaker: 'The hall speaker', lights: 'The light switches' };
// what each device's card says it collected; only the shopping list's is given in the brief, the others show the marble's own sentence (game/NEW-WORDS.md)
const CARD_ROWS = { list: [['Its job:', 'ordering what runs out.'], ['It collected:', 'every single thing on the list.']] };
const TRY_NAMES = ['First try', 'Second try', 'Third try', 'Fourth try', 'Fifth try', 'Sixth try', 'Seventh try', 'Eighth try', 'Ninth try', 'Tenth try'];
// PROUD-PLAN item 7b: when the bell rang, Florence says which joined clue rang it (the writer's words, WORDS-WRITTEN.md, Proud test, round 1, P3)
const BELL_WHY = { eat: 'The bell rang, because Nook joined two clues: six visitors came, and twenty paper plates are on the list.',
  birthday: 'The bell rang, because Nook joined two clues: somebody sang Happy Birthday, and Dad is out until six.',
  both: 'The bell rang, because Nook joined two pairs of clues: the visitors with the plates, and the song with the calendar.' };
const bellWhy = (r) => { if (!r.bell) return null; const e = r.clues.includes('joined-eat'), b = r.clues.includes('joined-birthday'); return e && b ? BELL_WHY.both : e ? BELL_WHY.eat : b ? BELL_WHY.birthday : null; };
const countWords = (r) => `${r.clues.length} ${r.clues.length === 1 ? 'clue' : 'clues'} reached Nook. ${r.jobs} of 5 jobs in the house still got done. ${r.bell ? 'The bell rang.' : 'The bell did not ring.'}`;
const panWordsOf = (n) => `${n} ${n === 1 ? 'clue' : 'clues'} in the pan`;
const jobsWordsOf = (r) => `${r.jobs} of 5 jobs in the house still got done.`;
const markOf = (fits, r) => (DEV.every((d) => fits[d] === 'open') ? 'p' : !r.bell && r.jobs === 5 ? 'g' : 'f');

// ---- the state of a play --------------------------------------------------------------------------------------------------------------------
const OPEN = () => Object.fromEntries(DEV.map((d) => [d, 'open']));
const S = { part: '', gen: 0, fit: OPEN(), tryStart: OPEN(), held: null, tries: [], shown: -1, looked: 0, rail: [], closer: 0, firstJoined: false, partsTold: false, pagesOn: false, page: -1, entry: null };
const blank = () => ({ fittings: OPEN(), first: null, kept: null, tries: 0 });
const rec = (() => { const r = load(); return r.chain && typeof r.chain === 'object' && r.chain.fittings ? JSON.parse(JSON.stringify(r.chain)) : (new URLSearchParams(location.search).get('record') === 'ready' ? JSON.parse(JSON.stringify(READY.chain)) : blank()); })();
function saveChain() { if (AT) return; const r = load(); r.chain = rec; save(r); }
const summary = (r) => ({ clues: [...r.clues], jobs: r.jobs, bell: r.bell });
window.surprise = { get step() { return S.part; }, record: () => JSON.parse(JSON.stringify(rec)), counts: COUNTS, get fittings() { return { ...S.fit }; },
  get result() { const e = S.tries[S.shown]; return e ? { ...summary(e.result), said: e.said, pan: e.panWords, jobsSign: e.jobsWords, mark: e.mark, rail: S.rail.length } : null; }, targets: {} };

// ============================================================================================================================================
// The things over the picture that the level adds: the hall table with the parts box and the jar, the bell, the words under the pan, the card
// ============================================================================================================================================
const table = el('div', 'cc-table'); const box = el('div', 'cc-box'); stage.append(table, box);
// on the third instruction page the child practises fitting: the parts, the tube tops and the wall under them (where a dropped part is let go) take
// presses there (instruct/README.md, tryIt); the level itself decides what answers
stage.dataset.instructTry = '';
const BOX = { x: [334, 400, 466], y: 452 }, JAR = { x: 556, y: 450 };
const funnelPlates = BOX.x.map((x, i) => { const b = el('button', 'cc-part', FUNNEL_SVG(40)); b.type = 'button'; b.dataset.cc = `funnel-${i}`; b.dataset.instructTry = ''; b.setAttribute('aria-label', 'A narrow funnel');
  Object.assign(b.style, { left: `${x - 29}px`, top: `${BOX.y - 35}px` }); stage.append(b); b.addEventListener('pointerdown', (e) => beginHold('funnel', 'box', e)); b.addEventListener('click', (e) => e.preventDefault()); return b; });
const jarPlate = (() => { const b = el('button', 'cc-part cc-jar', JAR_SVG); b.type = 'button'; b.dataset.cc = 'corks'; b.dataset.instructTry = ''; b.setAttribute('aria-label', 'The jar of corks');
  Object.assign(b.style, { left: `${JAR.x - 38}px`, top: `${JAR.y - 43}px` }); stage.append(b); b.addEventListener('pointerdown', (e) => beginHold('cork', 'jar', e)); b.addEventListener('click', (e) => e.preventDefault()); return b; })();
const boxWords = el('div', 'cc-tell cc-partwords', 'Collect only what the job needs'); Object.assign(boxWords.style, { left: `${BOX.x[1] - 98}px`, top: '372px' });
const jarWords = el('div', 'cc-tell', 'Switched off'); Object.assign(jarWords.style, { left: `${JAR.x - 65}px`, top: '382px', width: '130px', textAlign: 'center' });   // one line, clear of the jar (handover pass)
const leftWords = el('div', 'cc-tell cc-left'); Object.assign(leftWords.style, { left: `${BOX.x[0] - 132}px`, top: '440px', textAlign: 'right' });
stage.append(boxWords, jarWords, leftWords);
// the bell on its spring, and the yellow ring it carries when it can be pressed
const bell = el('div', 'cc-bell cc-toy', `<svg width="58" height="74" viewBox="0 0 58 74" aria-hidden="true"><path d="M29 0 v10" stroke="#5a3c16" stroke-width="3"/><path d="M22 4 q7 6 14 0 q-7 6 -14 12 q7 6 14 0" stroke="#8a6a32" stroke-width="2" fill="none"/>
  <path d="M10 58 Q10 22 29 20 Q48 22 48 58 Z" fill="url(#ccBellG)" stroke="#5a3c16" stroke-width="2.4"/><rect x="5" y="56" width="48" height="7" rx="3.5" fill="#c99a3e" stroke="#5a3c16" stroke-width="2"/><circle cx="29" cy="67" r="5" fill="#8a6a32"/>
  <path d="M18 50 Q18 30 27 27" stroke="#fff" stroke-width="3" fill="none" opacity=".7" stroke-linecap="round"/><defs><linearGradient id="ccBellG" x1="0" x2="1"><stop offset="0" stop-color="#f6dc8e"/><stop offset=".55" stop-color="#d4a548"/><stop offset="1" stop-color="#7a5524"/></linearGradient></defs></svg>`);
Object.assign(bell.style, { left: `${BELL.x}px`, top: `${BELL.y}px` }); stage.append(bell);
const bellRing = el('button', 'cc-bellring'); bellRing.type = 'button'; bellRing.dataset.cc = 'bell'; bellRing.setAttribute('aria-label', 'The bell'); Object.assign(bellRing.style, { left: `${BELL.x}px`, top: `${BELL.y + 4}px` }); bellRing.hidden = true; stage.append(bellRing);
bellRing.addEventListener('click', () => clickBell());
bell.addEventListener('click', () => { if (!bellRing.hidden) return clickBell(); ringBell(0.4); });
function ringBell(v = 1) { bell.classList.remove('cc-ringing'); void bell.offsetWidth; bell.classList.add('cc-ringing'); if (v >= 1) snd('bell'); else SFX.ovenBell(); }
const panWords = el('div', 'cc-tell cc-panwords'); Object.assign(panWords.style, { left: `${PAN.x}px`, top: `${PAN.y + 26}px` }); panWords.hidden = true; stage.append(panWords);
const jobsSign = el('div', 'cc-tell cc-jobs'); Object.assign(jobsSign.style, { left: '762px', top: '352px', width: '390px' }); jobsSign.hidden = true; stage.append(jobsSign);   // one line, above the marbles on the rail (handover pass)
const markEl = el('div', 'cc-mark'); Object.assign(markEl.style, { left: `${PAN.x + 150}px`, top: `${PAN.y + 52}px` }); markEl.hidden = true; stage.append(markEl);
const hint = el('div', 'cc-tell cc-hint'); hint.hidden = true; stage.append(hint);
let card = null;
function closeCard() { if (card) { card.remove(); card = null; } }
function openCard(d) { closeCard(); const id = CHAIN_MARBLE[d], rows = CARD_ROWS[d];
  card = el('div', 'cc-card', `<h3>${NAME[d]}</h3><svg class="cc-big" viewBox="0 10 120 100" preserveAspectRatio="xMidYMid slice" aria-hidden="true"></svg>${rows ? rows.map(([a, b]) => `<p><b>${a}</b> ${b}</p>`).join('') : `<p>${CARDS[id].text}</p>`}`); stage.append(card);
  const big = card.querySelector('svg'), t0 = clock.t, me = card; const tick = (t) => { if (card !== me) { tickers.splice(tickers.indexOf(tick), 1); return; } const k = Math.min(1, (t - t0) / 1.6); big.innerHTML = ports[d].sc.innerHTML; if (k >= 1) tickers.splice(tickers.indexOf(tick), 1); }; tickers.push(tick); }
// the portholes as toys: a click replays the scene; the plate of a porthole whose job did not get done can be pressed
for (const d of DEV) { const p = ports[d].el; p.addEventListener('click', () => { p.classList.remove('cc-poke'); void p.offsetWidth; p.classList.add('cc-poke'); snd('tick');
  if (['fit', 'back', 'guess'].includes(S.part) && !ports[d].anim) playScene(d, S.fit[d] !== 'cork', 1.4); });
  p.addEventListener('pointerenter', () => { if (!S.held) snd('eyelid'); }); }
const portPlates = {};
// the pressable part of a porthole whose job did not get done is its hanging paper cross, below the strip along the top of the picture that the
// discovery slip may cover (DIRECTION.md, section 8)
for (const d of DEV) { const b = el('button', 'cc-portplate'); b.type = 'button'; b.dataset.cc = `portplate-${d}`; b.setAttribute('aria-label', NAME[d]); const R = 26, cy = PORT.y + PORT.r + 19;
  Object.assign(b.style, { left: `${PORT.x[d] - R}px`, top: `${cy - R}px`, width: `${R * 2}px`, height: `${R * 2}px` }); b.hidden = true; stage.append(b); portPlates[d] = b;
  b.addEventListener('click', () => closerPort(d)); b.addEventListener('pointerenter', () => { if (S.part !== 'result') return; hint.textContent = SAY.w21; Object.assign(hint.style, { left: `${PORT.x[d]}px`, top: `${cy + 30}px` }); hint.hidden = false; });
  b.addEventListener('pointerleave', () => { hint.hidden = true; }); }
// a click on the bare wall of the stage: a small pale ring and a soft tap, so that no click is met with silence
view.addEventListener('click', (e) => { if (e.target === view || e.target.classList.contains('cc-stage')) { tapRing(e.clientX, e.clientY); snd('pat'); } });

// ============================================================================================================================================
// Fitting the parts: drag a part onto a tube top, or click it and then click a tube top
// ============================================================================================================================================
const fitted = {};   // the yellow plate of each fitted part while the child can change the parts
function refreshFits() {
  const live = S.part === 'fit' || (S.pagesOn && S.page === 2);
  for (const d of DEV) { const k = S.fit[d]; showFit(d, k, { open: live }); const T = tops[d];
    if (live && k !== 'open') { if (!fitted[d]) { const b = el('button', 'cc-fitted'); b.type = 'button'; b.dataset.cc = `fitted-${d}`; b.dataset.instructTry = ''; b.addEventListener('pointerdown', (e) => beginHold(S.fit[d], d, e)); b.addEventListener('click', (e) => e.preventDefault()); stage.append(b); fitted[d] = b; }
      const b = fitted[d]; b.innerHTML = k === 'funnel' ? FUNNEL_SVG(34) : CORK_SVG(30); b.setAttribute('aria-label', k === 'funnel' ? 'A narrow funnel' : 'A cork'); Object.assign(b.style, { left: `${PORT.x[d] - 29}px`, top: `${TOP_Y - 12}px` }); b.hidden = false; T.fit.hidden = true; }
    else { if (fitted[d]) fitted[d].hidden = true; T.fit.hidden = false; }
    T.words.style.top = `${TOP_Y + (live && k !== 'open' ? 50 : 38)}px`; }
  const used = DEV.filter((d) => S.fit[d] === 'funnel').length + (S.held && S.held.kind === 'funnel' && S.held.from === 'box' ? 1 : 0);
  funnelPlates.forEach((b, i) => b.classList.toggle('cc-gone', i >= 3 - used));
  box.style.visibility = used >= 3 ? 'hidden' : '';   // PROUD-PLAN item 11b: no empty tray once every funnel is out of it; the count stays
  const left = 3 - DEV.filter((d) => S.fit[d] === 'funnel').length; leftWords.textContent = `${left} of 3 funnels left`;
  if (S.part === 'fit') fitTray();
}
const floatEl = el('div', 'cc-float'); floatEl.hidden = true; document.body.append(floatEl);
const moveFloat = (x, y) => { floatEl.style.left = `${x}px`; floatEl.style.top = `${y}px`; };
const canHold = () => (S.part === 'fit' && !S.pagesOn) || (S.pagesOn && S.page === 2);
function beginHold(kind, from, e) {
  if (S.part === 'back' && !S.partsTold) { e.preventDefault(); partsPages(); return; }
  if (!canHold()) { snd('pat'); return; }
  e.preventDefault();
  if (S.held) { const same = S.held.from === from; dropHold(null, true); if (same) return; }
  hint.hidden = true; snd(kind === 'funnel' ? 'clink' : 'pat');
  S.held = { kind, from, mode: 'press', x0: e.clientX, y0: e.clientY };
  if (from !== 'box' && from !== 'jar') { S.fit[from] = 'open'; }
  floatEl.innerHTML = kind === 'funnel' ? FUNNEL_SVG(50) : CORK_SVG(42); floatEl.hidden = false; moveFloat(e.clientX, e.clientY);
  for (const d of DEV) tops[d].ring.hidden = false; refreshFits();
  const mv = (ev) => { if (!S.held) return; moveFloat(ev.clientX, ev.clientY); if (S.held.mode === 'press' && Math.hypot(ev.clientX - S.held.x0, ev.clientY - S.held.y0) > 7) S.held.mode = 'drag';
    const over = topUnder(ev.clientX, ev.clientY); for (const d of DEV) tops[d].ring.classList.toggle('cc-over', d === over); };
  const up = (ev) => { window.removeEventListener('pointerup', up, true); if (!S.held) return;
    if (S.held.mode === 'drag') { window.removeEventListener('pointermove', mv, true); finish(ev.clientX, ev.clientY); }
    else { S.held.mode = 'click'; setTimeout(() => window.addEventListener('pointerdown', second, true), 0); } };
  const second = (ev) => { if (!S.held || S.held.mode !== 'click') { window.removeEventListener('pointerdown', second, true); return; }
    const t = ev.target; if (t.closest && t.closest('.cc-part, .cc-fitted')) { window.removeEventListener('pointerdown', second, true); window.removeEventListener('pointermove', mv, true); return; }   // that part's own press takes over
    window.removeEventListener('pointerdown', second, true); window.removeEventListener('pointermove', mv, true);
    if (t.closest && t.closest('#tray')) { dropHold(null, true); return; }
    ev.preventDefault(); ev.stopPropagation(); finish(ev.clientX, ev.clientY); };
  S.held.cleanup = () => { window.removeEventListener('pointermove', mv, true); window.removeEventListener('pointerdown', second, true); window.removeEventListener('pointerup', up, true); };
  window.addEventListener('pointermove', mv, true); window.addEventListener('pointerup', up, true);
}
function topUnder(cx, cy) { const [x, y] = stageOf(cx, cy); let best = null, bd = 48; for (const d of DEV) { const dd = Math.hypot(x - PORT.x[d], y - (TOP_Y + 10)); if (dd < bd) { bd = dd; best = d; } } return best; }
const onTable = (cx, cy) => { const [x, y] = stageOf(cx, cy); return x > 260 && x < 700 && y > 360; };
function finish(cx, cy) { const d = topUnder(cx, cy); if (d) { place(d); return; } if (onTable(cx, cy)) { dropHold(null, true); snd('pat'); return; } dropHold(null, false); }
function place(d) {
  const h = S.held; if (!h) return; decide();
  const was = S.fit[d];
  S.fit[d] = h.kind; dropHold(d, true);
  if (h.kind === 'funnel') SFX.clinkGlass(); else SFX.pop();
  if (was !== 'open' && h.from !== 'box' && h.from !== 'jar' && h.from !== d) { /* the part that was there goes back to the hall table */ snd('pat'); }
  playScene(d, h.kind !== 'cork', 1.0);
  refreshFits();
}
// quietly: no word from Florence. Otherwise the part goes back to the table with a soft sound and her sentence
function dropHold(placedAt = null, quietly = true) {
  const h = S.held; if (!h) return; if (h.cleanup) h.cleanup(); S.held = null; floatEl.hidden = true;
  for (const d of DEV) { tops[d].ring.hidden = true; tops[d].ring.classList.remove('cc-over'); }
  if (!placedAt && !quietly) { snd('flutter'); holdSay(SAY.drop); }
  refreshFits();
}
for (const d of DEV) tops[d].ring.addEventListener('click', (e) => { e.preventDefault(); if (S.held) place(d); });

// ---- the band while the parts are being fitted ------------------------------------------------------------------------------------------------
const runBtn = btn(SAY.run, 'sun', () => runTest()); runBtn.dataset.cc = 'run';
const againBtn = btn(SAY.startAgain, 'cc-small', () => startAgain()); againBtn.dataset.cc = 'start-again';
Object.assign(againBtn.dataset, { pressOwn: '', press: 'quiet', pressShine: 'no', pressRing: 'no' });
const gap = () => el('span', 'cc-gap');
const anyFitted = () => DEV.some((d) => S.fit[d] !== 'open');
const changedThisTry = () => DEV.some((d) => S.fit[d] !== S.tryStart[d]);
function fitTray() { const t = []; if (anyFitted() || changedThisTry()) t.push(againBtn); t.push(runBtn); t.push(gap()); if (!sameTray(t)) setTray(t); }
let lastTray = []; const sameTray = (t) => { const now = [...document.querySelectorAll('#tray > *')]; const same = now.length === t.length && now.every((x, i) => x === t[i] || (x.classList.contains('cc-gap') && t[i].classList.contains('cc-gap'))); lastTray = t; return same; };
function startAgain() { if (S.part !== 'fit') return; decide(); dropHold(null, true); S.fit = { ...S.tryStart }; snd('flutter'); refreshFits(); says([SAY.parts[2]]); }

// ============================================================================================================================================
// The steps
// ============================================================================================================================================
// 1. The level opens: the first run of instruction pages
async function opening(o = {}) {
  S.gen++; const my = S.gen; S.part = 'told'; S.pagesOn = true; lid.goal = 0.55; setHat(0); resetPorts(); refreshFits();
  let demo = null;
  const res = await pages([
    { say: [SAY.told1], show: () => { S.page = 0; demo = demoMarble(); point(() => { const r = demo.o.el.getBoundingClientRect(); return r.width ? { x: r.left + r.width / 2, y: r.top + r.height / 2, r: 38 } : null; }); },
      hide: () => { if (demo) { demo.stop(); demo = null; } point(null); } },
    { say: [SAY.told2], show: () => { S.page = 1; lid.goal = 0.55; point(() => { const h = hubPx(); if (!h.c) return null; const r = view.getBoundingClientRect(); return { x: r.left + h.c[0], y: r.top + h.c[1], r: Math.max(56, h.r + 22) }; }); }, hide: () => point(null) },
  ], P({ seen: 'opsurprise.chain.told', last: SAY.run }));
  S.pagesOn = false; S.page = -1; if (my !== S.gen || res === 'cancelled') return;
  if (res === 'skipped') { S.part = 'ready'; says([SAY.told2]); setTray([gap(), btn(SAY.run, 'sun', () => firstRun())]); return; }
  firstRun();
}
// 2. The first run: everything collects everything; the bell rings and Nook guesses
async function firstRun() {
  S.gen++; const my = S.gen; S.part = 'first'; setTray([]); says([SAY.told1]); hush(); lid.goal = 0.55; panWords.hidden = true;
  const r = chainRun(OPEN()), t0 = performance.now();
  await runAfternoon(r, OPEN(), 1, { onLand: (n) => { panWords.textContent = panWordsOf(n); panWords.hidden = false; }, onBell: () => { ringBell(); lid.goal = 0; react(true); }, onScene: sceneSound });
  COUNTS.longestWait = Math.max(COUNTS.longestWait, Math.round((performance.now() - t0) / 100) / 10 * (+new URLSearchParams(location.search).get('speed') || 1));
  if (my !== S.gen) return;
  setHat(r.clues.length, true); S.firstRun = r; guess();
}
function guess() {
  S.part = 'guess'; lid.goal = 0; snd('nook');
  speak('nook', SAY.guess, nookSpot); says([SAY.right]); bellRing.hidden = false;
  folk.juno.expr('o'); folk.teddy.expr('o');
  // Nook's bubble stays open until the child's next press
  setTimeout(() => document.addEventListener('pointerdown', () => { if (S.part === 'guess' || S.part === 'back') hush(); }, { once: true, capture: true }), 80);
}
// the place for Nook's bubble: to the left of the hub, over the middle of the tubes, so that it covers no button
const nookSpot = () => { const h = hubPx(); return h.c ? [h.c[0] - 170, h.c[1] - 34] : null; };
// 3. Working backwards: the pan tips its marbles onto the rail
async function clickBell() {
  if (S.part !== 'guess') return; hush(); bellRing.hidden = true; ringBell(0.4); S.part = 'back';
  const items = await tipToRail(runState.pan.length ? runState.pan : panFrom(S.firstRun || chainRun(OPEN())));
  S.rail = items; railPlates(); says([SAY.back]); setFloor(SAY.back);
}
// the yellow plates under the marbles on the rail
let plates = [];
// each marble keeps the place on the rail where it was laid, so that a split marble's two halves do not move the plates of the others
const fixRail = (items) => { items.forEach((it, i) => { if (!it.pos) { it.slot = i; it.pos = railAt(i); } }); return items; };
function railPlates() { fixRail(S.rail); for (const p of plates) p.remove(); plates = [];
  S.rail.forEach((it, i) => { const [x, y] = it.pos || railAt(i); const b = el('button', `cc-railplate${it.of ? ' cc-big' : ''}${it.seen ? ' cc-seen' : ''}`); b.type = 'button'; b.dataset.cc = `rail-${it.of ? it.id : it.d}`;
    b.setAttribute('aria-label', it.of ? CARDS[it.id].title : NAME[it.d]); Object.assign(b.style, { left: `${x}px`, top: `${y}px` }); b.addEventListener('click', () => clickRail(it)); stage.append(b); plates.push(b); it.plate = b;
    const [px, py] = pageOf(x, y); window.surprise.targets[b.dataset.cc] = [px, py]; }); }
function clickRail(it) {
  if (S.part === 'result') return closerMarble(it);
  if (S.part !== 'back') return;
  decide(); S.looked++; it.seen = true; closeCard();
  if (it.of && !it.split) { const i = S.rail.indexOf(it), [x, y] = it.pos; const parts = split(it, it.slot); it.split = parts;
    // the two marbles take the joined one's place, each on its own plate, with the small card between them
    const a = { d: it.of[0], id: CHAIN_MARBLE[it.of[0]], o: parts.a, pos: [x - 34, y - 64] }, b = { d: it.of[1], id: CHAIN_MARBLE[it.of[1]], o: parts.b, pos: [x + 34, y - 64] };
    S.rail.splice(i, 1, a, b); S.cards = S.cards || []; S.cards.push(parts.card); railPlates();
    if (!S.firstJoined) { S.firstJoined = true; holdSay(it.id === 'joined-eat' ? SAY.plates : SAY.closerBirthday); } else holdSay(it.id === 'joined-eat' ? SAY.plates : SAY.closerBirthday);
    trace(it.of[0], MARBLE[it.of[0]].c); }
  else { const d = it.d; trace(d, MARBLE[d].c); playScene(d, true, 1.4); openCard(d); snd('clueRun'); railPlates(); }
  if (S.looked === 3) { const d = it.d || it.of[0]; found(DISCOVERIES, 'chain.trace', { at: pageOf(PORT.x[d], PORT.y) }); }
  if (S.looked >= 3 && !S.partsTold) setTimeout(() => { if (S.part === 'back' && !S.partsTold) partsPages(); }, 900);
}
// 4. Fitting the parts: the second run of instruction pages
async function partsPages() {
  if (S.partsTold) return; S.partsTold = true; S.gen++; const my = S.gen; closeCard(); hush(); trace(null);
  S.part = 'parts'; S.pagesOn = true; await wait(0.05);
  clearRail(); panWords.hidden = true;
  let demo = null;
  const res = await pages([
    { say: [SAY.parts[0]], show: () => { S.page = 0; point(box); }, hide: () => point(null) },
    { say: [SAY.parts[1]], show: () => { S.page = 1; point(jarPlate); }, hide: () => point(null) },
    { say: [SAY.parts[2]], show: () => { S.page = 2; refreshFits(); }, hide: () => { if (demo) { demo.remove(); demo = null; } tops.peep.words.textContent = ''; if (S.held) dropHold(null, true); },
      tryIt: { ready: () => anyFitted(), showMe: async () => {
        const plate = funnelPlates[0], to = () => { const [x, y] = pageOf(PORT.x.peep, TOP_Y + 10); return { x, y }; };
        await ghost([{ at: plate, press: true, then: () => { demo = el('div', 'cc-float', FUNNEL_SVG(50)); document.body.append(demo); const r = plate.getBoundingClientRect(); mv(r.left + r.width / 2, r.top + r.height / 2); } },
          { at: to, ms: 1100, then: () => { const p = to(); mv(p.x, p.y); tops.peep.words.textContent = FUNNEL_WORDS.peep; tops.peep.words.hidden = false; SFX.clinkGlass(); }, after: 1600 },
          { at: plate, ms: 900, then: () => { if (demo) { demo.remove(); demo = null; } tops.peep.words.textContent = ''; tops.peep.words.hidden = true; } }]);
        function mv(x, y) { if (demo) { demo.style.left = `${x}px`; demo.style.top = `${y}px`; } } } } },
  ], P({ seen: 'opsurprise.chain.parts', last: 'Next' }));
  S.pagesOn = false; S.page = -1; if (my !== S.gen || res === 'cancelled') return;
  fitting();
}
function fitting(start = null) { S.part = 'fit'; setFloor(SAY.parts[2]); S.tryStart = start ? { ...start } : { ...S.fit }; resetPorts(); clearRail(); markEl.hidden = true; jobsSign.hidden = true; panWords.hidden = true; for (const d of DEV) portPlates[d].hidden = true;
  says([SAY.parts[2]]); refreshFits(); fitTray(); }
function clearRail() { clearMarbles(); for (const p of plates) p.remove(); plates = []; S.rail = []; for (const c of S.cards || []) c.remove(); S.cards = []; trace(null); }
// 5. The test
async function runTest() {
  if (S.part !== 'fit' || runState.on) return; decide(); dropHold(null, true);
  S.gen++; const my = S.gen; S.part = 'run'; const fits = { ...S.fit }; refreshFits(); setTray([]); hush(); closeCard(); heldBreath();
  const repeat = S.tries.length > 0, fast = repeat ? 2 : 1; says([repeat ? SAY.faster : SAY.told1]); lid.goal = 0.55; panWords.hidden = true; folk.juno.expr('o'); folk.teddy.expr('grin'); folk.granny.expr('smile'); cup.tea.material.color.set('#c8925a');
  const r = chainRun(fits), t0 = performance.now();
  await runAfternoon(r, fits, fast, { onLand: (n) => { panWords.textContent = panWordsOf(n); panWords.hidden = false; }, onBell: () => { ringBell(); lid.goal = 0; react(true); }, onScene: sceneSound });
  const sp = +new URLSearchParams(location.search).get('speed') || 1; COUNTS.longestWait = Math.max(COUNTS.longestWait, Math.round((performance.now() - t0) / 100) / 10 * sp);
  if (my !== S.gen) return;
  snd('nook'); if (r.bell) speak('nook', SAY.bellGuess, nookSpot); else { lid.goal = 0.3; speak('nook', SAY.quiet, nookSpot); }
  setTimeout(() => document.addEventListener('pointerdown', () => hush(), { once: true, capture: true }), 80);
  const entry = { fittings: fits, result: r, n: S.tries.length, items: null };
  S.tries.push(entry); rec.tries = S.tries.length;
  if (!rec.first && DEV.some((d) => fits[d] !== 'open')) { rec.first = summary(r); saveChain(); }
  await result(entry, {});
}
// the people react: to the bell, and to each job that goes wrong
function react(bellRang) { if (bellRang) { folk.juno.expr('o'); folk.teddy.expr('o'); } }
function sceneSound(d, ok) { if (d === 'peep') SFX.doorbell(); else if (d === 'calendar') { if (ok) SFX.ovenBell(); } else if (d === 'list') { if (ok) SFX.bottle(); } else if (d === 'speaker') SFX.teddy(); else if (d === 'lights') { if (ok) SFX.ripple(); }
  if (!ok) setTimeout(() => { SFX.sad(); folk.juno.expr('worried'); folk.granny.expr(d === 'list' || d === 'calendar' ? 'worried' : 'o'); if (d === 'list') cup.tea.material.color.set('#2a160a'); }, 900);
  else if (d === 'list') cup.tea.material.color.set('#c8925a'); }
// 6. The result, evidence first
async function result(entry, o = {}) {
  S.gen++; const my = S.gen; S.part = 'result'; S.shown = S.tries.indexOf(entry); S.closer = 0; S.entry = entry; const r = entry.result; const dl = (sec) => (o.instant ? Promise.resolve() : wait(sec));
  setTray([]); closeCard(); trace(null); hint.hidden = true; markEl.hidden = true; jobsSign.hidden = true; for (const c of S.cards || []) c.remove(); S.cards = [];
  S.fit = { ...entry.fittings }; refreshFits();
  // the portholes freeze on the end of their scenes
  for (const d of DEV) { ports[d].anim = null; drawScene(d, 1, r.done[d]); failed(d, false); portPlates[d].hidden = true; }
  cup.tea.material.color.set(r.done.list ? '#c8925a' : '#2a160a');
  // the pan tips its marbles onto the rail
  if (o.instant) { S.rail = railFrom(r); } else { const items = runState.pan.length ? runState.pan : panFrom(r); await dl(0.5); if (my !== S.gen) return; S.rail = await tipToRail(items); }
  if (my !== S.gen) return; railPlates();
  panWords.textContent = panWordsOf(r.clues.length); panWords.hidden = false;
  // a job that did not get done is marked by shape: a grey rim with a dashed edge and a paper cross
  for (const d of DEV) if (!r.done[d]) { failed(d, true); portPlates[d].hidden = false; }
  await dl(0.6); if (my !== S.gen) return;
  // then the counts: two plain signs and one sentence from Florence, all from the same result
  entry.panWords = panWords.textContent; entry.jobsWords = jobsWordsOf(r); jobsSign.textContent = entry.jobsWords; jobsSign.hidden = false;
  entry.said = countWords(r); says(bellWhy(r) ? [entry.said, bellWhy(r)] : [entry.said]); setFloor(entry.said); setHat(r.clues.length);
  await dl(0.8); if (my !== S.gen) return;
  // then the mark
  entry.mark = markOf(entry.fittings, r); markEl.className = `cc-mark ${entry.mark}`; markEl.innerHTML = `<span>${MARK[entry.mark]}</span>`; markEl.hidden = false; if (entry.mark === 'g') { chime(); if (!o.review) bright(); }
  if (!o.review && !r.bell && r.jobs === 5) found(DISCOVERIES, 'chain.quiet', { at: pageOf(BELL.x, BELL.y) });
  resultTray(entry);
}
function resultTray(entry) {
  const t = [];
  S.tries.forEach((tr, i) => { const b = btn('', 'cc-try', () => { if (S.shown === i) return; decide(); result(tr, { instant: true, review: true }); }); b.dataset.cc = `try-${i}`; b.innerHTML = `${tryPic(tr, 84)}<span>${TRY_NAMES[i] || `${i + 1}`}</span>`; b.classList.toggle('on', i === S.shown); t.push(b); });
  const ch = btn(SAY.change, '', () => changeParts(entry)); ch.dataset.cc = 'change'; t.push(ch);
  t.push(gap());
  const on = btn(SAY.goOn, 'sun', () => { COUNTS.moveOn++; keep(entry); }); on.dataset.cc = 'go-on'; t.push(on);
  setTray(t);
}
// 7. Looking closer
function closerMarble(it) {
  const e = S.entry; if (!e) return; decide(); S.closer++; it.seen = true; if (it.plate) it.plate.classList.add('cc-seen');
  let text;
  if (it.of) { text = it.id === 'joined-eat' ? SAY.plates : SAY.closerBirthday; trace(it.of[0], MARBLE[it.of[0]].c); }
  else { text = e.result.clues.length === 2 && !e.result.joins.length ? SAY.closerApart : CARDS[it.id].text; trace(it.d, MARBLE[it.d].c); }
  holdSay(text); snd('page'); panDiscovery(it.plate);
}
function closerPort(d) {
  const e = S.entry; if (!e || S.part !== 'result') return; decide(); S.closer++; hint.hidden = true;
  holdSay(d === 'peep' ? SAY.closerDoor : SAY.w21); playScene(d, false, 1.4); snd('page'); panDiscovery(portPlates[d]);
}
function panDiscovery(elx) { const e = S.entry; if (!e || !DEV.some((d) => e.fittings[d] !== 'open')) return; const r = elx ? elx.getBoundingClientRect() : null; found(DISCOVERIES, 'chain.pan', { at: r ? [r.left + r.width / 2, r.top + r.height / 2] : undefined }); }
// 8. Trying again: every fitting stays where the child put it
function changeParts(entry) { decide(); S.gen++; hush(); S.fit = { ...entry.fittings }; fitting(entry.fittings); }
// 9. The end
// PROUD-PLAN round 2, item 5: the same five labels as Juno's list on the house map (game/game.js, LIST_WORDS); the 18:00 clock picture is dropped
const LIST_LABELS = ['The cake', 'The guests', 'The decorations', 'A polite welcome', 'The last half hour'];
const LIST = (cake, guests) => { const tick = (y) => `<path d="M38 ${y} l8 9 l16 -20" stroke="#2f8a4a" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  return `<svg width="380" height="330" viewBox="0 0 380 330" aria-hidden="true"><rect x="10" y="10" width="360" height="310" rx="6" fill="#fffdf4" stroke="#c9bba6" stroke-width="3"/><rect x="160" y="2" width="60" height="18" rx="4" fill="#ff9cc6" opacity=".8"/>
${[0, 1, 2, 3, 4].map((i) => `<line x1="34" y1="${80 + i * 52}" x2="346" y2="${80 + i * 52}" stroke="#d8e4f2" stroke-width="2"/><rect x="34" y="${42 + i * 52}" width="30" height="30" rx="6" fill="#fff" stroke="#1f2a44" stroke-width="2.5"/>`).join('')}
${cake ? tick(58) : ''}${guests ? tick(110) : ''}${tick(162)}
<g transform="translate(84 40)"><rect x="0" y="8" width="34" height="24" rx="3" fill="#fbfaf6" stroke="#1f2a44" stroke-width="2"/><rect x="6" y="16" width="22" height="10" rx="3" fill="#ffd6e4"/><circle cx="11" cy="15" r="3" fill="#ff6fae"/><circle cx="25" cy="15" r="3" fill="#9a6cf2"/></g>
<g transform="translate(84 94)"><rect x="0" y="4" width="40" height="24" rx="4" fill="#9feff4" stroke="#1f2a44" stroke-width="2"/><circle cx="12" cy="16" r="5" fill="#1f2a44"/><path d="M22 12 h12 M22 20 h9" stroke="#1f2a44" stroke-width="2.5"/></g>
<g transform="translate(84 146)"><circle cx="10" cy="16" r="9" fill="${PARTY_HEX}" stroke="#1f2a44" stroke-width="2"/><circle cx="30" cy="12" r="9" fill="${PARTY_HEX}" opacity=".8" stroke="#1f2a44" stroke-width="2"/><ellipse cx="54" cy="20" rx="12" ry="4" fill="#fff" stroke="#1f2a44" stroke-width="2"/></g>
<g transform="translate(84 198)"><path d="M16 2 C8 14 6 18 6 22 a10 10 0 0 0 20 0 c0-4-2-8-10-20Z" fill="#4fb3ff" stroke="#1f2a44" stroke-width="2"/><path d="M34 26 h22" stroke="#1f2a44" stroke-width="3"/></g>
${LIST_LABELS.map((w, i) => `<text x="${i === 4 ? 84 : 176}" y="${66 + i * 52}" font-size="19" font-weight="700" fill="#1f2a44">${w}</text>`).join('')}</svg>`; };
// Teddy carries the balloons and Granny Wren the paper plates through the library door to the Sun Room
const carry = (() => { const g = new THREE.Group(); const cols = [PARTY_HEX, '#ffffff', PARTY_HEX];
  cols.forEach((c, i) => { const b = new THREE.Mesh(new THREE.SphereGeometry(0.26, 16, 12), new THREE.MeshLambertMaterial({ color: c })); b.position.set((i - 1) * 0.3, 1.05 + (i % 2) * 0.22, 0); g.add(b);
    const str = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.01, 0.9, 4), new THREE.MeshBasicMaterial({ color: '#6a5a4a' })); str.position.set((i - 1) * 0.15, 0.55, 0); str.rotation.z = (i - 1) * -0.3; g.add(str); });
  const plates = new THREE.Group(); for (let i = 0; i < 6; i++) { const p = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.2, 0.03, 18), new THREE.MeshLambertMaterial({ color: i % 2 ? '#fbfaf4' : '#f2ece0' })); p.position.y = i * 0.035; plates.add(p); }
  g.visible = false; plates.visible = false; house.root.add(g); house.root.add(plates); return { balloons: g, plates }; })();
const walkers = [];
tickers.push((t, dt) => { for (const w of walkers) { if (w.done) continue; w.t += dt; const f = Math.min(1, w.t / w.dur), seg = w.pts.length - 1, i = Math.min(seg - 1, Math.floor(f * seg)), k = f * seg - i; const a = w.pts[i], b = w.pts[i + 1];
    const e = a[0] + (b[0] - a[0]) * k, sv = a[1] + (b[1] - a[1]) * k, y = a[2] + (b[2] - a[2]) * k; w.p.atPlan(e, sv, 0, y); w.p.face(Math.atan2(b[0] - a[0], -(b[1] - a[1])));
    const sw = Math.sin(w.t * 9) * 0.5; w.p.legs[0].rotation.x = sw; w.p.legs[1].rotation.x = -sw;
    const q = new THREE.Vector3(); w.p.root.getWorldPosition(q); if (w.thing) { w.thing.position.copy(house.root.worldToLocal(q.clone().add(new THREE.Vector3(0, w.lift, 0)))); }
    if (f >= 1) { w.done = true; w.p.show(false); if (w.thing) w.thing.visible = false; } } });
async function keep(entry) {
  S.gen++; const my = S.gen; S.part = 'end'; const r = entry.result;
  rec.fittings = { ...entry.fittings }; rec.kept = summary(r); rec.tries = S.tries.length; if (!rec.first) rec.first = summary(S.tries.find((t) => DEV.some((d) => t.fittings[d] !== 'open'))?.result || S.firstRun || chainRun(OPEN())); saveChain();
  setTray([]); hush(); closeCard(); trace(null); markEl.hidden = true; jobsSign.hidden = true; hint.hidden = true; for (const d of DEV) portPlates[d].hidden = true; for (const p of plates) p.hidden = true;
  setHat(r.clues.length, true); refreshFits();
  // a small paper shutter in the child's colour closes over each device that has a narrow funnel
  for (const d of DEV) if (entry.fittings[d] === 'funnel') { shutter(d, true); SFX.shutter(); await wait(0.25); if (my !== S.gen) return; }
  // Teddy and Granny Wren carry the balloons and the paper plates through the library to the Sun Room
  folk.teddy.pose('hold').expr('grin'); folk.granny.pose('hold').expr('smile'); cup.g.visible = false;
  carry.balloons.visible = true; carry.plates.visible = true;
  const [te, ts, ty] = SPOTS.teddy, [ge, gs] = SPOTS.granny;
  walkers.push({ p: folk.teddy, thing: carry.balloons, lift: 1.0, t: 0, dur: 5.4, pts: [[te + 0.6, ts - 0.4, ty], [25.3, 12.2, 0], [25.4, 16.6, 0], [25.0, 18.9, 0]] });
  walkers.push({ p: folk.granny, thing: carry.plates, lift: 1.05, t: 0, dur: 5.8, pts: [[ge, gs, 0], [29.0, 15.6, 0], [26.0, 17.2, 0], [25.0, 18.9, 0]] });
  snd('tiptoe'); setTimeout(() => snd('giggle'), 1200);
  const good = !r.bell && r.jobs === 5; says(good ? [SAY.endGood(r.clues.length)] : [entry.said || countWords(r), SAY.endMore]); jingle();
  const lst = el('div', 'cc-list', LIST(!!(load().cake && load().cake.kept), !!(load().passes && load().passes.kept))); stage.append(lst);
  if (parent !== window) parent.postMessage({ operationSurprise: 'end', part: PART }, '*');
  const last = btn(NEXT_WORDS || 'Play again', 'sun', () => { COUNTS.moveOn++; if (parent !== window && NEXT_WORDS) parent.postMessage({ operationSurprise: 'next', part: PART }, '*'); else { const u = new URL(location.href); u.searchParams.delete('at'); location.href = u.href; } });
  last.dataset.cc = 'last'; setTray([gap(), last]);
}

// ============================================================================================================================================
// The next press, every picture
// ============================================================================================================================================
const marks = () => [...stage.querySelectorAll('button'), runBtn, ...document.querySelectorAll('#tray .btn')];
tickers.push(() => {
  let next = null;
  if (S.pagesOn) { if (S.page === 2 && !anyFitted() && !S.held) next = funnelPlates.find((b) => !b.classList.contains('cc-gone')) || jarPlate; }
  else if (S.part === 'guess') next = bellRing;
  else if (S.part === 'back') { if (S.looked < 3) { const it = S.rail.find((x) => !x.seen); next = it ? it.plate : null; } else next = funnelPlates.find((b) => !b.classList.contains('cc-gone')) || null; }
  else if (S.part === 'fit') { if (!S.held && anyFitted()) next = runBtn; }
  else if (S.part === 'result') { const e = S.entry; if (e && !S.closer) { const f = DEV.find((d) => !e.result.done[d]); next = f ? portPlates[f] : (S.rail[0] && S.rail[0].plate) || null; }
    else if (e) next = document.querySelector(e.result.bell || e.result.jobs < 5 ? '[data-cc="change"]' : '[data-cc="go-on"]'); }
  for (const b of marks()) if (b !== next && b.classList.contains('next')) b.classList.remove('next');
  if (next && !next.classList.contains('next')) next.classList.add('next');
  // "Run the afternoon" has no turning outline until a part is fitted; "Go on" has none while a marble or a porthole waits to be looked at
  if (S.part === 'fit' && !anyFitted()) { if (!runBtn.hasAttribute('data-press-own')) Object.assign(runBtn.dataset, { pressOwn: '', press: 'wait' }); } else if (runBtn.hasAttribute('data-press-own')) { delete runBtn.dataset.pressOwn; }
  const on = document.querySelector('[data-cc="go-on"]'); if (on) { if (S.part === 'result' && !S.closer) { if (!on.hasAttribute('data-press-own')) Object.assign(on.dataset, { pressOwn: '', press: 'wait' }); } else if (on.hasAttribute('data-press-own')) delete on.dataset.pressOwn; }
  // the targets for a mouse script: where each pressable thing is on the page
  for (const b of stage.querySelectorAll('button')) if (!b.hidden && b.dataset.cc) { const q = b.getBoundingClientRect(); window.surprise.targets[b.dataset.cc] = [q.left + q.width / 2, q.top + q.height / 2]; }
});
// the people look at the marbles while they roll, and at the pointer otherwise
tickers.push(() => { const m = [...document.querySelectorAll('.cc-marble')].pop(); if (!m) { house.lookAt = null; return; } });

// ============================================================================================================================================
// The start, and ?at=
// ============================================================================================================================================
glass(DISCOVERIES, { slip: 'top' });
// PROUD-PLAN item 11a: where the parts cannot be used (the result and the end), the jar and the funnels lose their yellow fill, edge and shadow
tickers.push(() => { const still = !(canHold() || S.part === 'back'); for (const b of [jarPlate, ...funnelPlates]) if (b.classList.contains('cc-still') !== still) b.classList.toggle('cc-still', still); });
setHat(0);   // PROUD-PLAN item 7a: the hat shows the clues the child already holds from the first picture, not 0
go();
if (!AT || AT === 'start') showTitle(view, 'Operation Surprise', "Nook's Clue Chain", 3000);
const SAMPLE_FIRST = { ...OPEN(), peep: 'funnel', list: 'funnel', lights: 'funnel' };
const SAMPLE_KEPT = { ...OPEN(), peep: 'funnel', calendar: 'funnel', speaker: 'funnel' };
const CORKS = Object.fromEntries(DEV.map((d) => [d, 'cork']));
function instantTry(fits) { const r = chainRun(fits); const e = { fittings: { ...fits }, result: r, n: S.tries.length }; S.tries.push(e); return e; }
async function jump(at) {
  await wait(0.3);
  if (at === 'told-1' || at === 'start') return opening();
  if (at === 'told-2') { const p = opening(); await wait(0.5); document.querySelector('[data-instruct="next"]')?.click(); return p; }
  S.partsTold = /^parts|^fit|^run|^result|^closer|^again|^end/.test(at);
  if (at === 'guess' || at === 'trace' || at === 'trace-joined') {
    const r = chainRun(OPEN()); S.firstRun = r; panFrom(r); runState.pan = []; panWords.textContent = panWordsOf(7); panWords.hidden = false; setHat(7); lid.goal = 0;
    for (const d of DEV) drawScene(d, 1, true);
    guess(); if (at === 'guess') return; hush();
    S.part = 'back'; bellRing.hidden = true; S.rail = railFrom(r); railPlates(); says([SAY.back]);
    if (at === 'trace') { const it = S.rail.find((x) => x.d === 'lights'); clickRail(it); }
    if (at === 'trace-joined') { const it = S.rail.find((x) => x.id === 'joined-eat'); clickRail(it); }
    return; }
  if (/^parts-/.test(at)) { S.partsTold = false; S.part = 'back'; const n = +at.split('-')[1]; const p = partsPages(); await wait(0.5); for (let k = 1; k < n; k++) { document.querySelector('[data-instruct="next"]')?.click(); await wait(0.4); } return p; }
  if (at === 'fit') { S.fit = { ...SAMPLE_FIRST }; return fitting(OPEN()); }
  if (at === 'run') { S.fit = { ...SAMPLE_FIRST }; fitting(OPEN()); await wait(0.3); return runTest(); }
  if (at === 'result' || at === 'end') { instantTry(SAMPLE_FIRST); const e = instantTry(SAMPLE_KEPT); await result(e, { instant: true }); if (at === 'end') keep(e); return; }
  if (at === 'result-bell' || at === 'closer' || at === 'again') { const e = instantTry(SAMPLE_FIRST); await result(e, { instant: true });
    if (at === 'closer') { const it = S.rail.find((x) => x.id === 'joined-birthday'); if (it) closerMarble(it); }
    if (at === 'again') changeParts(e); return; }
  if (at === 'result-corks') { const e = instantTry(CORKS); await result(e, { instant: true }); return; }
}
if (AT) jump(AT); else opening();
