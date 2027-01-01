// Community Planners, the closing (BRIEF.md in this folder): the photograph, then and now, the Mission Debrief, one sentence about Florence, her questions, the reward and the goodbye. The words are the writer's (words.js); what the record shows is worked out in story.js.
import { $, btn, says, setTray, setPlace } from '../../../level-kit/shell.js';
import { setScene, start, QS, SPEED, view, cam, THREE } from '../../../level-kit/stage.js';
import { cornerButton } from '../../../pressable/pressable.js';
import { hold } from '../../../instruct/instruct.js';
import { glass } from '../../../discovery/discovery.js';
import { use, board, question } from '../../../debrief/debrief.js';
import { DISCOVERIES } from '../../yard/discoveries.js';
import { lightScene, setLook, clouds } from '../../yard/light.js';
import { CAMERAS, pic } from '../../yard/cam.js';
import { buildSite, buildDeck, asThings } from '../../yard/site.js';
import { makeAlive } from '../../yard/alive.js';
import { sfx, bed } from '../../yard/sounds.js';
import { field, record, has, finish, quiz, saveQuiz, rewards, saveRewards, dream } from '../../yard/record.js';
import { layer, still, sleep, film, filmAt, runFilm, pauseButton } from '../0-opening/frame.js';
import { photoScene, schoolTime, crop, MAPSKY } from '../../game/photo.js';
import { ownRewards, factPicture } from '../../game/reward.js';
import { NAMES } from '../../game/rewards-data.js';
import { reveal } from '../../../explorer/reveal.js';
import { breath } from '../../../engage/breath.js';
import { mission } from '../../../explorer/record.js';
import { ending } from '../../../mars-chapter/shell/ending.js';
import { RECS } from './records.js';
import { story } from './story.js';
import * as P from './pics.js';
import * as W from './words.js';

const AT = QS.get('at') || '', TEST = AT || QS.has('rec'), REC = RECS[QS.get('rec') || { 'q3-door1': 'door1', 'q3-door2': 'door2', 'q3-door3': 'door3', 'q3-square': 'quick' }[AT]] || (TEST ? RECS.one : Object.fromEntries(['place', 'poles', 'year', 'doors', 'square'].map((k) => [k, field(k)])));
await Promise.all([document.fonts.load('800 20px Bricolage'), document.fonts.load('700 20px Inter')]);
setPlace({ number: 1, town: 'Willowbank', level: '', label: '' });
const post = (m) => { try { if (parent !== window) parent.postMessage({ planners: m, part: 'closing' }, '*'); } catch (e) { /* played alone */ } };
cornerButton({ into: view, map: () => post('map'), label: W.B.map });
const S = story(REC, TEST ? null : has('polesYard') ? record().polesYard : null), { lay, el } = layer(), G = { step: '', moveOn: 0, decisions: 0, t0: performance.now(), firstAct: 0, done: false, order: null, right: 0, story: S };
// the reward: what was earned is read from the device; played alone, or for a picture, ?stamp= says it
glass(DISCOVERIES, { slip: 'top' }); const M = mission('plan'); if (!TEST && !M.isComplete()) M.complete(DISCOVERIES);   // the closing opened by itself; in the joined game the final challenge has already said so
const card0 = () => { const p = rewards().postcard; return p && typeof p === 'object' ? p : null; }; if (!TEST && !card0()) saveRewards({ done: true, postcard: REC }); const STAMP = QS.has('stamp') ? QS.get('stamp') !== '0' : TEST ? false : M.stamped(), CARD = (!TEST && card0()) || REC; void NAMES;
const setStep = (n) => { G.step = n; }, act = () => { G.decisions++; if (!G.firstAct) G.firstAct = performance.now(); }, flo = (t) => says([].concat(t || []));
use({ into: view, say: says, tray: setTray, button: (label, kind, fn) => btn(label, kind === 'sun' ? 'sun' : 'small', fn), note: () => sfx('beep'), ding: () => sfx('glad') });
let toys = null, bedOn = null; addEventListener('pointerdown', () => { bedOn ??= bed('summer'); }, { once: true });
const glassOn = (on) => { if (!document.querySelector('.disc-glass')) glass(DISCOVERIES, { slip: 'top' }); document.body.classList.toggle('noglass', !on); };
// one press of a yellow button, with anything else that may stand beside it
const press = (label, id, beside = []) => new Promise((go) => { const from = performance.now() + 350, b = btn(label, 'sun', () => { if (G.gone === b || performance.now() < from) return; G.gone = b; act(); G.moveOn++; setTray([]); go(id); }); b.dataset.id = id; setTray([...beside, b]); });
const held = async (words) => { setTray([]); if (!AT) await sleep(0.4); await hold([words], { say: (p) => says(p), tray: setTray, button: btn }); G.moveOn++; };

// ---- 1. the photograph -------------------------------------------------------------------------------------------------------------------------------------------------
let Y = null; function gather() { Y = photoScene(REC); Y.s.tick = (t, dt) => { Y.tick(t, dt); runFilm(t); }; setScene(Y.s); toys = makeAlive(Y.s, Y.things, { busy: () => !!filmAt() || !!document.querySelector('.dq-q, .dq-board, .cp-page, #album.on, .ms-reveal') }); glassOn(true); flo(W.W215); setStep('gather'); }
const album = el('div', 'album'), mine = el('div', '', 'snapshot'), first = el('div', '', 'snapshot'), flash = el('div', 'flash'), CROP = [250, 0, 780, 570];
const put = (e, x, y, w, h, r = 0) => { Object.assign(e.style, { left: `${x}px`, top: `${y}px`, width: `${w}px`, height: `${h}px`, transform: `rotate(${r}deg)` }); e.style.position = 'absolute'; };
const RIGHT = [650, 74, 604, 446, 1], LEFT = [26, 74, 604, 446, -1];
function photo() { sfx('shutter'); const c = P.evening(REC); mine.replaceChildren(crop(c, ...CROP)); put(mine, ...RIGHT); lay.append(album, mine, flash); setStep('photo'); }
// the photograph is the same cut of the same picture as the first yard beside it, so that the two are plainly the same place from the same spot; it comes in the middle first and then moves to the right
const poseMine = (k) => { const e = k * k * (3 - 2 * k), x0 = 640 - 302, [x1, y1, w, h, r] = RIGHT; put(mine, x0 + (x1 - x0) * e, y1, w, h, r * e); };
async function take() { photo(); poseMine(0); mine.style.opacity = 0; const pause = () => setTray([pauseButton(W.B)]); pause(); await film(1.5, (k) => { flash.style.opacity = k < 0.14 ? k / 0.14 : Math.max(0, 1 - (k - 0.14) / 0.3); mine.style.opacity = k > 0.14 ? 1 : 0; album.classList.toggle('on', k > 0.14); }); flash.remove(); first.replaceChildren(crop(P.grey(), ...CROP)); put(first, ...LEFT); first.style.opacity = 0; lay.insertBefore(first, mine); flo(W.W216); setStep('then-and-now'); sfx('paper'); await film(1.2, (k) => { poseMine(k); first.style.opacity = Math.max(0, k * 1.6 - 0.6); }); }
function thenNow() { photo(); flash.remove(); album.classList.add('on'); poseMine(1); first.replaceChildren(crop(P.grey(), ...CROP)); put(first, ...LEFT); lay.insertBefore(first, mine); flo(W.W216); setStep('then-and-now'); }
const albumOff = () => { album.remove(); mine.remove(); first.remove(); };

// ---- 3. the Mission Debrief ----------------------------------------------------------------------------------------------------------------------------------------------------
const pc = (c) => { c.classList.add('pc'); return c; }, copy = (c) => pc(crop(c, 0, 0, c.width, c.height));
function columns() { const up = REC.poles.floors.some(Boolean), what = [{ pic: copy(P.painted(REC)), text: W.W217.plan, id: 'plan' }, ...(up ? [{ pic: copy(P.built(REC)), text: W.W217.built, id: 'built' }] : []), { pic: copy(crop(P.square(REC, REC.square.places, REC.square.moods || null), 130, 0, 1010, 570)), text: W.W217.square, id: 'square' }], out = [{ heading: W.HEADS.what, cards: what, key: 'what' }];
  if (S.trade) { const [a, c] = P.trade(S.trade, REC, S.waits), t = S.trade === 'square' ? [W.W218.square[0], W.W218.square[1][S.waits]] : W.W218[S.trade]; out.push({ heading: W.HEADS.trade, join: W.HEADS.but, cards: [{ pic: copy(a), text: t[0], id: 'one' }, { pic: copy(c), text: t[1], id: 'two' }], key: 'trade' }); } return out; }
const note = ([k, v]) => (k === 'tests' ? W.W219.tests(v) : k === 'fix' ? W.W219.fix[v] : k === 'waits' ? W.W219.waits[v] : W.W219[k]);
// the shared card shown large, with what this game adds: a trade-off card carries the whole sentence, a round yellow button closes it, and nothing in the band can be pressed meanwhile
function large(el) { el.addEventListener('click', (e) => { const card = e.target.closest?.('.dq-card'), big = card && document.querySelector('.dq-big'); if (!big) return; const id = card.dataset.card, fig = big.querySelector('.dq-bigcard'), x = document.createElement('button'), bar = document.getElementById('tray');
  if (id === 'one' || id === 'two') { fig.classList.add('whole'); const [a, c] = ['one', 'two'].map((k) => el.querySelector(`[data-card="${k}"] .dq-text`).textContent); big.querySelector('.dq-text').textContent = `${a.replace(/,\s*$/, '')}, ${W.HEADS.but} ${c}`; }
  x.type = 'button'; x.className = 'cl-shut'; x.dataset.id = 'shut'; x.setAttribute('aria-label', W.B.close); x.innerHTML = '<svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true"><path d="M4 4l12 12M16 4L4 16" stroke="#1f2a44" stroke-width="3.6" stroke-linecap="round"/></svg>'; fig.append(x);
  bar.inert = true; bar.classList.add('faint'); new MutationObserver((l, o) => { if (big.isConnected) return; o.disconnect(); bar.inert = false; bar.classList.remove('faint'); }).observe(big.parentNode, { childList: true }); }); }
function pageTwo() { const p = document.createElement('div'); p.className = 'cp-page'; const h = document.createElement('h2'); h.textContent = W.HEADS.did; const n = document.createElement('div'); n.className = 'notes'; for (const l of S.notes) { const q = document.createElement('div'), s = document.createElement('span'); q.className = 'note'; s.textContent = note(l); q.append(P.notePic(l, S, REC), s); n.append(q); } p.append(h, n); view.append(p); return p; }
const quiet = (label, id, fn) => { const from = performance.now() + 450, e = still(btn(label, 'small', () => { if (performance.now() >= from) fn(); })); e.dataset.id = id; return e; };
// the shared card makes its large picture by cloning, and a cloned canvas is empty, so every card brings a drawn copy of its picture for the large one
const withBig = (cols) => cols.map((c) => ({ ...c, cards: c.cards.map((k) => (k.pic instanceof HTMLCanvasElement ? { ...k, big: copy(k.pic) } : k)) }));
async function debrief(page = 1) { for (;;) { setStep(page === 1 ? 'debrief' : 'debrief-page-2'); flo(W.W216); const B = page === 1 ? board({ title: W.HEADS.title, cls: 'cl-board', columns: withBig(columns()) }) : null; if (B) large(B.el); const pg = page === 2 ? pageTwo() : null; sfx('paper');
    const a = await new Promise((go) => { const other = quiet(page === 1 ? W.B.page : W.B.back, 'turn', () => { act(); go('turn'); }); press(W.B.next, 'on', [other]).then(go); }); B?.close(); pg?.remove(); if (a !== 'turn') return; page = 3 - page; } }

// ---- 5. Florence's questions ----------------------------------------------------------------------------------------------------------------------------------------------------------
const first3 = (n, a) => { const q = quiz(); if (TEST || q[n] !== undefined) return; saveQuiz({ ...q, [n]: a }); };
// the answer Florence is looking for never stands in the same place in every question: its place is the question's own number, so that it is the same each time the child comes back
const ORDERS = [[1, 0, 2], [2, 1, 0], [0, 2, 1]];
function askOf(n) { const o = ORDERS[(n - 1) % 3], base = { number: n, of: S.count, lead: n === 1 ? W.LEAD[S.count] : undefined, kind: 'words' };
  if (n === 1) return { ...base, id: 'q1', o, ask: W.Q1.ask, texts: W.Q1.a, yes: W.Q1.yes[S.q1.own ? 'own' : 'ready'], no: W.Q1.no, hint: W.Q1.hint, evidence: P.evQ1(S.q1) };
  if (n === 2) return { ...base, id: 'q2', o, ask: W.Q2.ask, texts: W.Q2.a, yes: W.Q2.yes, no: W.Q2.no, hint: W.Q2.hint, evidence: P.evQ2(S.q2), two: true };
  const q = S.q3; if (q.kind === 'door') { const T = W.Q3[q.door]; return { ...base, id: `q3-${q.door.replace('d', 'door')}`, o, ask: T.ask, texts: [T.a[0][q.who], T.a[1], T.a[2]], yes: T.yes[q.who], no: T.no, hint: W.Q3.hint, evidence: P.evDoor(q, REC) }; }
  const T = W.Q3.square; return { ...base, id: 'q3-square', o, ask: T.ask, texts: T.a, yes: T.yes, no: T.no, hint: T.hint, evidence: P.evSquare(q, REC) }; }
async function ask(n) { const Q = askOf(n), right = Q.o.indexOf(0); G.order = Q.o; G.right = right; setStep(Q.id); glassOn(false); setTray([]); const p = question({ number: Q.number, of: Q.of, lead: Q.lead, ask: Q.ask, kind: 'words', evidence: Q.evidence, answers: Q.o.map((i) => ({ text: Q.texts[i] })), right, yes: () => Q.yes, hint: (i) => Q.no[Q.o[i]], clue: Q.hint, cls: 'cl-q' });
  if (Q.two) document.querySelectorAll('.dq-q > .dq-body .dq-answers .dq-ans').forEach((b, i) => { b.classList.add('has-two'); const t = b.textContent, s = document.createElement('span'); s.textContent = t; b.replaceChildren(P.pairPic(Q.o[i]), s); });
  const a = await p; if (a === 'skipped') { act(); return false; } act(); first3(Q.id.slice(0, 2), Q.id.length > 2 ? `${Q.id}:${Q.o[a]}` : Q.o[a]); return true; }
async function questions(from = 1) { for (let n = from; n <= S.count; n++) if (!(await ask(n))) break; G.moveOn++; }

// ---- 6 and 7. the reward and the goodbye ------------------------------------------------------------------------------------------------------------------------------------------------------
async function reward(at = '', stamp = STAMP) { glassOn(false); setTray([]); setStep('reward'); breath({ sec: 0.5 }); await new Promise((done) => { const r = reveal({ ...ownRewards(CARD), into: view, stamped: stamp, keep: TEST ? false : undefined, onDone: done }); window.reveal = r; if (stamp && at) r.press(); }); setTray([]); G.moveOn++; }
// a child who has a dream neighbourhood sees it here, with its own lamps (level 6 keeps it, and its draw.js draws it)
async function goodbye() { const D = TEST && !QS.has('dream') ? null : dream(), own = D?.from && Array.isArray(D.things) ? await import('../6-my-dream-neighbourhood/draw.js').catch(() => null) : null, V = pic(CAMERAS.map), s = V.use(lightScene('goodbye', { half: 46, focus: [0, 0, 0] })), site = own ? own.dreamSite(s, D.from, { night: true, folk: false, time: '20:45' }) : buildSite(s, { stage: 5, rec: REC, folk: false, time: '20:45' }), deck = buildDeck(s, V, { night: true }), mine = own?.makeDream(s, site, { night: true, V, deck }), sky = clouds(s, MAPSKY, { hex: '#8f8fc0', op: 0.6 }), greta = deck.greta; schoolTime(site, '20:45'); mine?.sync(D.things, { quiet: true }); const at = V.deep(1000, 575, 4.3); greta.root.position.set(at[0], greta.root.position.y, at[2]); greta.face(V.turn(at) - 0.2); greta.look(V.C.eye); greta.pose('stand');
  s.tick = (t, dt) => { site.tick(t, dt); sky.tick(t); greta.tick(t, dt); mine?.tick(t, dt); runFilm(t); }; setScene(s); toys?.stop?.(); toys = makeAlive(s, [...site.things, ...sky.things, ...asThings([greta])], { busy: () => !!filmAt() }); document.body.dataset.dq = ''; document.body.removeAttribute('data-dq'); glassOn(true); setStep('goodbye'); setTray([]);
  says([W.W251, W.W252]); $('say').lastElementChild.classList.add('leader'); greta.wave(6); sfx('hello'); if (!AT) { finish(7); setTray([pauseButton(W.B)]); await film(3, (k) => setLook(s, 'goodbye', k, 'evening')); } setLook(s, 'goodbye'); await press(W.B.world, 'world'); setStep('end'); G.done = true; post('world'); if (parent === window) location.href = new URL('../../../world/index.html?from=planners', import.meta.url).href; }

// ---- the order --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
// the pictures of the debrief and the questions are drawn one after another while the child looks at the two photographs, so that no step waits for them
async function prepare() { const l = [() => P.grey(), () => P.painted(REC), () => P.built(REC), () => P.square(REC, REC.square.places, REC.square.moods || null), () => S.trade && P.trade(S.trade, REC, S.waits), () => S.q1.plans.forEach(P.topYard), () => S.q2.floors.forEach(P.topYard), () => S.q3 && (S.q3.kind === 'door' ? P.evDoor(S.q3, REC) : P.evSquare(S.q3, REC))]; for (const f of l) { await sleep(0.12); while (filmAt()) await sleep(0.1); if (['gather', 'photo', 'then-and-now', 'debrief', 'debrief-page-2'].includes(G.step)) f(); } }
const box = (e) => { const r = e.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; };
window.yard = { G, get step() { return G.step; }, film: filmAt, targets: () => ({ buttons: Object.fromEntries([...document.querySelectorAll('button')].filter((e) => { const r = e.getBoundingClientRect(); return r.width > 1 && !e.disabled && getComputedStyle(e).visibility !== 'hidden' && !e.closest('.press-corner, .dq-measure'); }).map((e) => [e.dataset.id || (e.dataset.card ? `card-${e.dataset.card}` : '') || (e.classList.contains('dq-ans') ? `answer-${[...e.parentNode.children].indexOf(e) + 1}` : '') || (e.dataset.instruct ? `instruct-${e.dataset.instruct}` : '') || (e.classList.contains('dq-on') ? 'on' : e.classList.contains('dq-skip') ? 'skip' : e.classList.contains('dq-hint') ? 'hint' : e.innerText), box(e)])) }), toys: () => (toys?.list || []).map((t) => { const p = new THREE.Vector3(); (t.hit || t.obj).getWorldPosition(p); const q = p.project(cam), r = view.getBoundingClientRect(); return { kind: t.kind, at: [r.left + (q.x + 1) / 2 * r.width, r.top + (1 - q.y) / 2 * r.height] }; }) };
const pose = async () => { const how = QS.get('q') || (/-other$/.test(AT) ? 'other' : /-shown$/.test(AT) ? 'shown' : ''); if (!how) return; await sleep(0.5); const b = [...document.querySelectorAll('.dq-q > .dq-body .dq-ans')], wrong = b.filter((_, i) => i !== G.right); if (how === 'hint') document.querySelector('.dq-hint')?.click(); else if (how === 'yes') b[G.right].click(); else { wrong[0].click(); if (how === 'shown') { await sleep(1); wrong[1].click(); } } };
if (AT === 'fact-picture') { view.append(factPicture()); start(); } else if (AT) { gather(); const showed = { 'showed-goal': 'goal', 'showed-fix': 'fix', 'showed-wait': 'wait' }[AT];
  if (AT === 'gather') press(W.B.photo, 'photo'); else if (AT === 'photo') { photo(); poseMine(0); album.classList.add('on'); flash.remove(); setTray([]); } else if (AT === 'then-and-now') { thenNow(); press(W.B.next, 'on'); } else if (AT.startsWith('debrief')) debrief(AT === 'debrief' ? 1 : 2); else if (showed) held(W.SHOWED[showed]); else if (/^q\d/.test(AT)) { ask(+AT[1]); pose(); } else if (AT.startsWith('reward')) reward(AT.replace('reward-', '').replace('no-stamp', 'badge'), /stamp|fact/.test(AT) && !/no-stamp/.test(AT)); else if (AT === 'goodbye') goodbye(); start(); }
else { const go = async () => { gather(); setTray([]); await ending({ id: 'plan', D: DISCOVERIES, keep: !TEST, steps: {
  async debrief() { await press(W.B.photo, 'photo'); void prepare(); await take(); await press(W.B.next, 'on'); albumOff(); await debrief(); if (S.showed) { setStep(`showed-${S.showed}`); await held(W.SHOWED[S.showed]); } },
  async questions() { flo([]); await questions(); }, reveal: () => reward(), farewell: () => goodbye() } }); }; void go(); start(); }
let n = 0; const seen = () => { if (++n < 8) requestAnimationFrame(seen); else window.ready = true; }; requestAnimationFrame(seen); void SPEED;
