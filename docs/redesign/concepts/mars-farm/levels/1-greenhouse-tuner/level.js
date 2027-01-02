// Greenhouse Tuner: the play (BRIEF.md in this folder). scene.js holds the picture. This file moves the four controls, lets the plants grow by ../../dome/grow-model.js, lays the strips on the test board,
// opens Yusuf's notes, clips the care cards and keeps the record. Every sentence is copied from the writer's file by make-words.mjs; none is written or joined here.
import { $, btn, says, setTray, setPlace } from '../../../level-kit/shell.js';
import { wait, tw, ease, view, canvas, QS, SPEED } from '../../../level-kit/stage.js';
import { showTitle, cornerButton, markPressable } from '../../../pressable/pressable.js';
import { runKey } from '../../../mars-chapter/shell/attempt.js';
import { pages, point, ghost } from '../../../instruct/instruct.js';
import { glass, found as award } from '../../../discovery/discovery.js';
import { pauseButton, soundWon, soundLost } from '../../../mars-chapter/shell/figures.js';
import { DISCOVERIES } from '../../dome/discoveries.js';
import { onPicture } from '../../dome/click.js';
import { sfx, hold as loop } from '../../dome/dome-sound.js';
import { grow, bestCare, signs, markHealth } from '../../dome/grow-model.js';
import { save, record } from '../../dome/record.js';
import { heldBreath, bright, low, full } from '../../dome/tune.js';
import { hum, scale } from '../../../engage/sound.js';
import { WD, CTRL, CROP, fill } from './words.js';
import * as Z from './scene.js';
const KEEP = QS.get('record') !== 'none', AT = QS.get('at') || '', KEYS = ['W', 'L', 'H', 'F'], SOLS = 10, FIRST_SOL = 2;
const ORDER = ['told-1', 'told-2', 'told-3', 'set', 'grow', 'result-1', 'read', 'healthy', 'lettuce', 'bolt', 'lettuce-healthy', 'result', 'end'], at = ORDER.includes(AT) ? ORDER.indexOf(AT) : -1;
const GIVEN = (d) => { const c = QS.get('care'); return /^[0-4]{4}$/.test(c || '') ? Object.fromEntries(KEYS.map((k, i) => [k, +c[i]])) : d; };
const found = (...a) => KEEP && award(...a);   // a picture taken with ?record=none makes no discovery
const four = ({ W, L, H, F }) => ({ W, L, H, F }), same = (a, b) => KEYS.every((k) => a[k] === b[k]), ONE = { W: 1, L: 1, H: 1, F: 1 };
const layer = document.createElement('div'); layer.className = 'layer'; view.append(layer); setPlace({ number: 16, town: '', level: '', label: '' });
const el = (cls, t = '') => { const e = document.createElement('div'); e.className = cls; e.textContent = t; return e; };

// ---- the state, the record and the counts ----
const R = { tomato: { tests: [], kept: four(bestCare('tomato')), byKofi: false }, lettuce: { tests: [], kept: four(bestCare('lettuce')), byKofi: false }, first: null, last: null, tries: 1 };
const st = { phase: 'told', crop: 'tomato', tested: null, unread: [], read: new Set(), moved: false, runs: 0, told10: false, growing: false }, K = { moveOn: 0, decisions: 0, nexts: 0, longestWait: 0, firstAction: null }, T0 = performance.now();
const keep = () => { if (KEEP) save('tuner', JSON.parse(JSON.stringify(R))); }, step = (n) => { base.step = n; };
document.addEventListener('pointerdown', () => { if (K.firstAction === null) K.firstAction = Math.round((performance.now() - T0) / 100) / 10; }, { capture: true, once: true });
document.addEventListener('click', (e) => { const b = e.target.closest('[data-instruct]'); if (b && ['next', 'last', 'hold'].includes(b.dataset.instruct)) K.nexts++; }, true);
let waiting = 0; const busy = (on) => { layer.classList.toggle('busy', on); if (on && !waiting) waiting = performance.now(); if (!on && waiting) { K.longestWait = Math.max(K.longestWait, Math.round((performance.now() - waiting) / 100) / 10); waiting = 0; } };

// ---- the one next press: only this has the turning outline; every other yellow thing stays still ----
let NEXT = null; const still = (e) => { if (!e) return; e.dataset.pressOwn = ''; e.dataset.press = 'quiet'; e.dataset.pressShine = 'no'; }, own = (e) => { still(e); return e; };
const next = (e) => { if (NEXT === e) return; if (NEXT) still(NEXT); NEXT = e || null; if (NEXT) { NEXT.dataset.pressOwn = ''; markPressable(NEXT, 'next'); } };
const S = () => Z.stations()[st.crop];

// ---- the sol counter and Yusuf's bubble ----
const solEl = el('sol'); solEl.style.left = '91.8%'; solEl.style.top = '6%'; layer.append(solEl); const sol = (n) => { solEl.textContent = fill(WD.W9, { sol: FIRST_SOL + n, total: FIRST_SOL + SOLS }); };
let BUB = null; const bubbleOff = () => { if (BUB) BUB.remove(); BUB = null; }; const bubble = (t, x = 22.6, y = 15.5) => { bubbleOff(); BUB = el('bubble', t); BUB.style.left = `${x}%`; BUB.style.top = `${y}%`; layer.append(BUB); };

// ---- the four controls: a drag that follows the pointer exactly, a click on a notch, or a click on the handle and then a click on a notch ----
const ctl = [], VOICE = ['squeak', 'lampUp', 'clunk', 'plink']; let held = null, tone = null;   // tone: the held note that follows a dial while it is turned
const mayMove = (i) => !st.growing && !layer.classList.contains('busy') && (st.phase === 'play' || (st.phase === 'told' && document.body.dataset.instruct === 'try' && i === 0));
function setCare(i, v, free = null) { const s = S(), k = KEYS[i], d = s.dials[i]; if (s.care[k] !== v) { s.care = { ...s.care, [k]: v }; sfx(i === 1 && v < d.value ? 'lampDown' : VOICE[i]); st.moved = true; } d.set(v, free); if (st.phase === 'told' && v !== 1) next(null); if (free === null) after(); }
function valueAt(i, x, y, off = 0, was = null) { const d = S().dials[i]; if (i === 2) { const [, a] = d.notch(0), [, b] = d.notch(4); return Math.max(0, Math.min(4, ((a - y) / (a - b)) * 4 + off)); } const [mx, my] = d.middle(); let a = Math.atan2(x - mx, my - y) + off; if (was !== null) { while (a - was > Math.PI) a -= 6.2832; while (a - was < -Math.PI) a += 6.2832; } return { a }; }
const ANG = (v) => -2.2 + v * 1.1, VAL = (a) => Math.max(0, Math.min(4, (a + 2.2) / 1.1));
const nearNotch = (i, x, y) => { const d = S().dials[i]; let best = 0, bd = 1e9; for (let n = 0; n < 5; n++) { const [a, b] = d.notch(n), q = i === 2 ? Math.abs(b - y) : Math.hypot(a - x, b - y); if (q < bd) { bd = q; best = n; } } return best; };
const onHandle = (i, x, y) => { const d = S().dials[i], [a, b] = i === 2 ? d.handle() : d.middle(), [p] = d.corners(), k = view.clientWidth / 1280; void p; return i === 2 ? Math.abs(x - a) < 27 * k && Math.abs(y - b) < 14 * k : Math.hypot(x - a, y - b) < 28 * k && ![0, 1, 2, 3, 4].some((n) => { const [u, w] = d.notch(n); return n !== d.value && Math.hypot(u - x, w - y) < 10 * k; }); };
for (let i = 0; i < 4; i++) { const e = el('gt-ctl'); e.setAttribute('role', 'slider'); e.setAttribute('aria-label', CTRL[i]); e.dataset.instructTry = ''; still(e); layer.append(e); ctl.push(e);
  e.addEventListener('pointermove', (ev) => { if (!held) e.classList.toggle('grab', onHandle(i, ev.clientX, ev.clientY)); });
  e.addEventListener('pointerdown', (ev) => { if (!mayMove(i) || ev.button) return; ev.preventDefault(); if (!onHandle(i, ev.clientX, ev.clientY)) { setCare(i, nearNotch(i, ev.clientX, ev.clientY)); return; }
    const d = S().dials[i]; held = { i, x0: ev.clientX, y0: ev.clientY, was: d.value, last: ANG(d.value), off: i === 2 ? d.value - valueAt(2, 0, ev.clientY) : ANG(d.value) - valueAt(i, ev.clientX, ev.clientY).a, moved: false }; try { e.setPointerCapture(ev.pointerId); } catch (q) { /* a scripted press */ } e.classList.add('held'); });
  e.addEventListener('pointermove', (ev) => { if (!held || held.i !== i) return; if (!held.moved && Math.hypot(ev.clientX - held.x0, ev.clientY - held.y0) < 3) return; held.moved = true; if (!tone) tone = hum(); let v; if (i === 2) v = valueAt(2, 0, ev.clientY, held.off); else { held.last = valueAt(i, ev.clientX, ev.clientY, held.off, held.last).a; v = VAL(held.last); } tone.set(v / 4); setCare(i, Math.round(v), v); });
  const up = () => { if (!held || held.i !== i) return; held = null; if (tone) tone.stop(); tone = null; e.classList.remove('held'); const d = S().dials[i]; if (d.shown !== d.value) { const a = d.shown, b = d.value; tw(0.12, (k) => { if (!held && d.value === b) d.set(b, k < 1 ? a + (b - a) * k : null); }); } after(); }; e.addEventListener('pointerup', up); e.addEventListener('pointercancel', up); }
const setAll = async (care, sec) => { const s = S(), a = { ...s.care }; if (sec) await tw(sec, (k) => s.dials.forEach((d, i) => { const v = a[KEYS[i]] + (care[KEYS[i]] - a[KEYS[i]]) * ease(k); d.set(Math.round(v), v); s.care[KEYS[i]] = Math.round(v); })); s.set(care); };

// ---- the buttons in the picture and in the band ----
const G = onPicture(layer, WD.W20, [1080, 468], () => { if (st.phase === 'play' && !st.growing) fire('grow'); }, { w: 190, h: 56, size: 20, pad: '4px 8px' }); own(G); G.hidden = true;
const AGAIN = onPicture(layer, WD.W39d, [1080, 468], () => { fire('again'); }, { w: 190, h: 56, size: 20, pad: '2px 8px' }); own(AGAIN); AGAIN.hidden = true;
const story = (label, name) => { const b = own(btn(label, 'gt-go', () => { b.disabled = true; if (name !== 'next') K.moveOn++; fire('go'); })); b.type = 'button'; b.dataset.ef = 'story'; if (name === 'next') b.dataset.instruct = 'hold'; return b; }; let STORY = null;
let tell = null; const fire = (n) => { if (tell) { const f = tell; tell = null; f(n); } }, asked = () => new Promise((r) => { tell = r; });

// ---- after anything has changed: what may be pressed, and which press is the likely next one ----
function after() { if (st.phase !== 'play' || st.growing) return; const t = st.tested, changed = t && !same(t.care, S().care); G.hidden = false;
  if (!t) return next(st.moved || st.crop === 'lettuce' ? G : null); if (changed) return next(G); next(rings.find((q) => !q.classList.contains('read')) || (t.good ? STORY : null)); }

// ---- reading a plant: which sign a part shows, furthest from the best first, and Yusuf's sentence for it ----
const NOTES = { W: { low: ['leaves', 'W24'], high: ['roots', 'W25'], fruit: ['fruit', 'W26'] }, L: { low: ['stem', 'W27'], high: ['leaves', 'W28'] }, H: { low: ['leaves', 'W29'], high: ['leaves', 'W30'] }, F: { low: ['leaves', 'W31'], high: ['leaves', 'W32'] } };
function readings(crop, care) { const b = bestCare(crop), g = signs({ ...care, thin: 0, early: 0, lampHigh: 0 }, crop), out = {}; const put = (part, id, far) => { if (!out[part] || far > out[part].far) out[part] = { id, far }; };
  for (const k of KEYS) { const d = care[k] - b[k]; if (!d) continue; const n = NOTES[k][d < 0 ? 'low' : 'high']; if (g.bolt && k === 'L' && d < 0) continue; if (crop === 'lettuce' && d > 0 && (k === 'L' || k === 'H')) continue; put(n[0], n[1], Math.abs(d)); if (k === 'W' && d > 0 && crop === 'tomato' && g.fruit > 0) put('fruit', 'W26', d); } if (g.bolt) out.stem = { id: care.H > b.H && care.L > b.L ? 'W38' : care.H > b.H ? 'W38a' : care.L > b.L ? 'W38b' : 'W38', far: 9 }; return out; }
const PARTS = ['leaves', 'stem', 'fruit', 'roots'], LEAF = '<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M8 33C6 15 18 6 35 6c0 18-9 29-27 27z" fill="#3f9a4a" stroke="#1f2a44" stroke-width="2.6" stroke-linejoin="round"/><path d="M6 36C13 24 20 17 29 12" fill="none" stroke="#1f2a44" stroke-width="2.6" stroke-linecap="round"/></svg>'; let rings = [], NOTE = null, noteAt = null;
const noteOff = () => { if (NOTE) NOTE.remove(); NOTE = null; noteAt = null; }, ringsOff = () => { rings.forEach((q) => q.remove()); rings = []; noteOff(); };
function openNote(part) { if (st.phase !== 'play' || st.growing || !st.tested) return; const q = readings(st.crop, st.tested.care)[part]; noteOff(); bubbleOff(); NOTE = el('gt-note', WD[q ? q.id : 'W33']); if (part === 'leaves') NOTE.insertAdjacentHTML('afterbegin', LEAF); else NOTE.classList.add('plain'); layer.append(NOTE); noteAt = part; placeNote(); sfx('rustle'); Z.yusuf.nod();
  const r = rings.find((e) => e.dataset.part === part); if (r) r.classList.add('read'); if (!st.tested.byKofi) { st.read.add(part); if (st.read.size >= 2) found(DISCOVERIES, 'tuner.inspect', { at: r || Z.partAt && spotPage(part) }); } after(); }
const spotPage = (part) => S().spot(part, st.tested ? st.tested.care : S().care);
function placeNote() { if (!NOTE) return; const r = view.getBoundingClientRect(), k = r.width / 1280, [x, y] = spotPage(noteAt), w = NOTE.offsetWidth, h = NOTE.offsetHeight, lo = 335 * k, hi = 978 * k, mid = Math.max(lo + w / 2, Math.min(hi - w / 2, x - r.left - ({ fruit: 25, stem: 0 }[noteAt] || 0) * k)); let top = y - r.top - 42 - h, under = false; const sl = document.querySelector('.disc-slip'), sb = sl && sl.getBoundingClientRect(); if (top < 6 || (sb && sb.width && sb.right - r.left > mid - w / 2 && sb.left - r.left < mid + w / 2 && sb.bottom - r.top > top)) { top = y - r.top + 44; under = true; } NOTE.classList.toggle('under', under); NOTE.style.left = `${mid - w / 2}px`; NOTE.style.top = `${top}px`; NOTE.style.setProperty('--tail', `${Math.max(16, Math.min(w - 16, x - r.left - mid + w / 2))}px`); }
function ringsOn() { ringsOff(); const q = readings(st.crop, st.tested.care); for (const p of PARTS) if (q[p]) { const b = document.createElement('button'); b.type = 'button'; b.className = 'gt-ring'; b.dataset.part = p; b.setAttribute('aria-label', p); own(b); b.addEventListener('click', () => openNote(p)); layer.append(b); rings.push(b); } }
canvas.addEventListener('click', (e) => { if (st.phase !== 'play' || st.growing || !st.tested || document.body.dataset.instruct || layer.classList.contains('busy')) return; const p = Z.partAt(e.clientX, e.clientY, st.crop); if (!p) return; const q = readings(st.crop, st.tested.care), bolt = /^W38/.test(q.stem?.id || ''); openNote(p === 'flowers' ? (bolt ? 'stem' : 'leaves') : p === 'leaves' && bolt && !q.leaves ? 'stem' : p); });

// what lies over the picture follows the picture
Z.setNames(CTRL); Z.build(() => document.body.dataset.instruct === 'on' || 'marsPaused' in document.body.dataset || layer.classList.contains('busy'));
Z.everyTick(() => { const r = view.getBoundingClientRect(), s = S(), show = st.phase === 'play' || st.phase === 'told'; ctl.forEach((e, i) => { e.style.display = show ? '' : 'none'; if (!show) return; const [a, b] = s.dials[i].corners(); Object.assign(e.style, { left: `${a[0] - r.left}px`, top: `${a[1] - r.top}px`, width: `${b[0] - a[0]}px`, height: `${b[1] - a[1]}px` }); });
  for (const q of rings) { const [x, y] = spotPage(q.dataset.part); q.style.left = `${x - r.left}px`; q.style.top = `${y - r.top}px`; } placeNote(); });

// ---- growing ten sols: 8 seconds the first time, 4 on a repeat; the sols stand still the moment "Pause" is pressed ----
// each sol the four plants take their step one after another: it goes a little too far and settles, and the first step of each sol plays the next note of one scale of ten, when all four plants are healthy at that sol. The notes are the tune meanwhile, so the piece is low
async function growTen(care, seconds) { const notes = scale({ steps: SOLS }), steps = [0, 0, 0, 0]; let sunk = performance.now() - 4400; const s = S(); busy(true); st.growing = true; ringsOff(); G.hidden = true; next(null); s.seed(); Z.yusuf.look(); loop('water', 1); shimmer(true); let k = 0, last = performance.now(); base.k = 0; const P = pauseButton({ view, onPause: () => { shimmer(false); }, onResume: () => { last = performance.now(); shimmer(true); } }); setTray([P.el]); base.pause = P;
  await new Promise((done) => { const off = Z.everyTick(() => { const now = performance.now(), dt = Math.min(0.5, (now - last) / 1000); last = now; if (now - sunk > 5000) { sunk = now; low(); } if (P.paused) return; const was = Math.floor(k * SOLS); k = Math.min(1, k + dt * SPEED / seconds); base.k = k; s.grow(care, k); for (let j = 0; j < 4; j++) { const z = k * SOLS + 0.6 - 0.2 * j + 1e-6, m = Math.floor(z); if (m > steps[j]) { steps[j] = m; if (!j && s.health(care, k)) notes.next(); } s.swell(j, k < 1 && steps[j] ? (z - m) / 0.5 : 1); } const n = Math.min(SOLS, Math.floor(k * SOLS)); if (n !== was) { sol(n); if (n % 3 === 0) sfx('rustle'); } Z.solLight(k < 1 ? (k * SOLS) % 1 : null); if (k >= 1) { off(); done(); } }); });
  notes.finish(s.health(care, 1)); full(); P.remove(); setTray([]); shimmer(false); sol(SOLS); loop('water', 0); st.growing = false; }
const shimmer = (on) => { loop('lamp', on ? 1 : 0); loop('bees', on ? 0.6 : 1); };

// ---- one test, evidence first: the plants as they ended, then the strip, then the mark, and only then Florence's sentence ----
// One rule for the mark, the sentence, the discovery and Yusuf's help: good is a health of 6 or more and no bolting. Florence says "healthy" only when no part shows a sign
const isGood = (o, care, crop) => o.health >= 6 && !signs({ ...care, thin: 0, early: 0, lampHigh: 0 }, crop).bolt, clean = (care, crop) => !Object.keys(readings(crop, care)).length;
const sayResult = (o, care, crop) => { const c = crop === 'tomato' ? 'tomatoes' : 'red lettuce'; says([isGood(o, care, crop) ? (clean(care, crop) ? WD.W34[c] : WD.W34b[c]) : o.health >= 4 ? WD.W35 : WD.W36]); };
const react = async (m, bolt) => { Z.yusuf.board(); Z.yusuf.pose('point'); await wait(1); Z.yusuf.pose('show'); Z.yusuf.look(); if (m === 'tick') Z.yusuf.cheer(); else if (m === 'cross' || bolt) { Z.yusuf.mood('oh'); await wait(1); Z.yusuf.mood('calm'); } };
async function test(quick, byKofi = false) { const s = S(), crop = st.crop, care = four(s.care), o = grow({ ...care, thin: 0, early: 0, lampHigh: 0 }, crop), good = isGood(o, care, crop), m = good ? 'tick' : markHealth(Math.min(o.health, 5)), bolt = signs(care, crop).bolt; if (!byKofi) K.decisions++; st.phase = 'play'; step('growing');
  if (!quick) { if (!byKofi) heldBreath(); if (st.runs && !st.told10) { st.told10 = true; says([WD.W10]); } await growTen(care, byKofi || st.runs ? 4 : 8); st.runs++; } else { s.grow(care, 1); sol(SOLS); st.runs++; }
  st.tested = { care, health: o.health, good, byKofi }; Z.yusuf.mood('smile'); s.dials.forEach((d) => d.set(d.value)); step('evidence'); if (!quick) { sfx('rustle'); await wait(0.9); }
  const q = await s.addStrip(care, m, quick); if (!quick) { sfx('paper'); await wait(0.45); q.mark(m); if (m === 'tick') { soundWon(); bright(); } else if (m === 'cross') soundLost(); else sfx('tick2'); if (!byKofi || m === 'tick') react(m, bolt); await wait(0.35); }
  sayResult(o, care, crop); if (!byKofi) { const T = R[crop].tests; T.push({ ...care, health: o.health, kg: o.kg }); if (crop === 'tomato') { if (!R.first) R.first = { health: o.health }; R.last = { health: o.health }; } if (good) { R[crop].kept = care; R[crop].byKofi = false; } keep();
    if (T.length > 1 && !same(T[T.length - 1], T[0]) && s.strips.length > 1) { const b = s.stripBox(q); found(DISCOVERIES, 'tuner.test', { at: [b[0] + b[2] / 2, b[1] + b[3] / 2] }); } if (good) found(DISCOVERIES, 'tuner.balance', { at: s.spot('leaves', care) }); }
  if (crop === 'lettuce' && bolt && !byKofi) { bubble(WD.W37d); } else if (!byKofi) bubbleOff();
  ringsOn(); busy(false); return o; }

// ---- one crop: set, grow, read, and as often as the child likes, until the child goes on ----
async function crop(name, start) { st.crop = name; st.tested = null; st.moved = false; st.read = new Set(); st.phase = 'play'; busy(false); sol(0); const s = S(); step(name === 'tomato' ? 'set' : 'lettuce'); says([name === 'tomato' ? WD.W23c : WD.W37c]); setTray([]); G.hidden = false; after();
  const offer = () => { STORY = story(name === 'tomato' ? WD.W37a : WD.W37e, 'story'); setTray([STORY]); after(); };
  if (start) { for (const c of start.runs) { await setAll(c); await test(true); } offer(); step('read'); if (start.open && rings[0]) openNote(rings[0].dataset.part); } else if (start === 0) { await setAll(GIVEN({ W: 2, L: 3, H: 2, F: 2 })); setTimeout(() => fire('grow'), 0); }
  for (;;) { const what = await asked(); if (what === 'grow') { st.moved = false; await test(false); offer(); step('read'); continue; } break; }
  // going on: the child's own numbers when the plants on show are good, and Yusuf's when they are not
  busy(true); next(null); setTray([]); noteOff(); const label = () => story(name === 'tomato' ? WD.W37a : WD.W37e, 'story');
  if (!st.tested.good) { bubbleOff(); ringsOff(); G.hidden = true; const b = four(bestCare(name)); step('yusuf-sets'); Z.yusuf.board(); Z.yusuf.pose('reach'); await setAll(b, 1); Z.yusuf.pose('show'); R[name].kept = b; R[name].byKofi = true; bubble(name === 'tomato' ? WD.W37b : WD.W37f); Z.yusuf.look('eye'); await test(false, true); ringsOff(); st.phase = 'still'; step('yusuf-set'); keep(); busy(false); STORY = label(); setTray([STORY]); next(STORY); await asked(); busy(true); next(null); setTray([]); }
  else { ringsOff(); G.hidden = true; st.phase = 'still'; R[name].kept = { ...st.tested.care }; R[name].byKofi = false; keep(); }
  bubbleOff(); if (name === 'tomato') { step('card'); await pin(); await wait(1.2); } }
const titleOf = (n) => fill(WD.N23, { Crop: CROP[n] });
// the tomato's care card flies from Yusuf's hand to the test board
async function pin() { Z.yusuf.board(); Z.yusuf.pose('hold'); sfx('paper'); await wait(0.5); await Z.stations().tomato.pin(titleOf('tomato'), R.tomato.kept, Z.yusuf.hand()); sfx('wood'); Z.yusuf.pose('show'); }

// ---- the end: the two care cards, large, above both racks, with everything to say and to press at once ----
const harvest = () => { bubble(WD.W39c, 23.2, 2.6); BUB.classList.add('down'); };
async function end(quick) { bubbleOff(); st.phase = 'end'; step('to-result'); solEl.hidden = true; G.hidden = true; says([R.tomato.byKofi || R.lettuce.byKofi ? WD.W39b : WD.W39a]); Z.showCards(['tomato', 'lettuce'].map((n) => [titleOf(n), R[n].kept])); await Z.view('both', quick ? 0 : 2); busy(false); harvest(); Z.yusuf.look('eye'); soundWon(); bright(); Z.yusuf.cheer(); keep(); try { parent.postMessage({ marsFarm: 'end', part: 'tuner' }, '*'); } catch (e) { /* alone */ }
  AGAIN.hidden = false; const b = story(QS.get('next') || 'Next', 'story'); setTray([b]); next(b); step('end'); const what = await asked(); AGAIN.hidden = true; next(null); setTray([]);
  if (what === 'again') { bubbleOff(); K.decisions++; busy(true); R.tries++; for (const n of ['tomato', 'lettuce']) { const s = Z.stations()[n]; s.clearStrips(); s.seed(); s.set(ONE); R[n] = { tests: [], kept: R[n].kept, byKofi: false }; } st.crop = 'tomato'; says([WD.W23c]); await Z.view('tomato', 2); solEl.hidden = false; return true; }
  try { parent.postMessage({ marsFarm: 'next', part: 'tuner' }, '*'); } catch (e) { /* alone */ } if (!QS.get('next')) location.href = location.pathname + (QS.get('speed') ? `?speed=${QS.get('speed')}` : ''); return false; }

// ---- the three instruction pages ----
const ctlMid = (i) => () => { const [a, b] = Z.stations().tomato.dials[i].corners(); return { x: (a[0] + b[0]) / 2, y: (a[1] + b[1]) / 2, w: (b[0] - a[0]) * 1.17, h: (b[1] - a[1]) * 1.14 }; }; let ringT = 0; const turnRing = (list, ms) => { let i = 0; const one = () => point(list[i++ % list.length]); one(); clearInterval(ringT); ringT = setInterval(one, ms / SPEED); };
const PAGES = [{ say: [WD.W22], show() { step('told-1'); G.hidden = true; bubble(WD.W21); Z.yusuf.look('eye'); turnRing([0, 1, 2, 3].map(ctlMid), 1300); }, hide() { clearInterval(ringT); point(null); bubbleOff(); Z.yusuf.look(); } },
  { say: [WD.W23], show() { step('told-2'); G.hidden = false; turnRing([G, solEl], 1900); }, hide() { clearInterval(ringT); point(null); } },
  { say: [WD.W23b], show() { step('told-3'); G.hidden = true; point(ctlMid(0)); next(ctl[0]); }, hide() { point(null); next(null); }, tryIt: { ready: () => Z.stations().tomato.care.W !== 1, showMe: async () => { const d = Z.stations().tomato.dials[0], P = (v) => () => { const [x, y] = d.handle(v); return { x, y }; }; await ghost([{ at: P(1), press: true, hold: 250 }, { at: P(2), ms: 800 }]); setCare(0, 2); } } }];
async function told(from) { const run = pages(PAGES, { say: says, tray: setTray, button: btn, seen: AT ? null : runKey('marsfarm', 'marsfarm.tuner.told') }); for (let i = 0; i < from; i++) { const b = document.querySelector('[data-instruct="next"]'); if (b) b.click(); } await run; point(null); next(null); K.nexts -= from; }

// ---- the page: the corner, the glass, the toys' sounds, and the order of the level ----
cornerButton({ into: view, map: () => { try { parent.postMessage({ marsFarm: 'map', part: 'tuner' }, '*'); } catch (e) { /* alone */ } } }); glass(DISCOVERIES, { slip: 'top' });
document.addEventListener('pointerdown', () => { loop('fans', 1); loop('bees', 1); }, { once: true });
const pt = (e) => { if (!e || !e.isConnected || !e.offsetWidth) return null; const b = e.getBoundingClientRect(); return [Math.round(b.left + b.width / 2), Math.round(b.top + b.height / 2)]; };
const base = window.dome = { step: '', counts: K, state: st, k: 0, record: () => (KEEP ? record() : { tuner: R }), careNow: () => ({ ...S().care }), effects: () => S().effects(), rack: () => S(), toys: Z.toyInfo, yellow: Z.yellow,
  targets() { const s = S(), out = { controls: st.phase === 'play' || st.phase === 'told' ? s.dials.map((d) => ({ name: CTRL[d.i], handle: d.handle().map(Math.round), middle: d.middle().map(Math.round), notches: [0, 1, 2, 3, 4].map((n) => d.notch(n).map(Math.round)) })) : [], rings: Object.fromEntries(rings.map((r) => [r.dataset.part, pt(r)])), card: s.card ? s.cardBox().map(Math.round) : null, grow: G.hidden ? null : pt(G), again: AGAIN.hidden ? null : pt(AGAIN), story: pt(document.querySelector('[data-ef="story"]')), pause: pt(document.querySelector('.mf-pause')), note: pt(NOTE), bubble: pt(BUB), sol: solEl.hidden ? null : pt(solEl) };
    for (const b of document.querySelectorAll('[data-instruct]')) if (b !== document.body && pt(b)) out[b.dataset.instruct] = pt(b); return out; } };
let shown = 0; const ready = () => { if (++shown < 3) return requestAnimationFrame(ready); window.ready = true; };
async function main() { sol(0); requestAnimationFrame(ready); const best = { W: 2, L: 3, H: 3, F: 2 }, lb = { W: 3, L: 2, H: 1, F: 1 }, X4 = { W: 4, L: 4, H: 4, F: 4 };
  const toLettuce = async (quick) => { st.crop = 'lettuce'; st.phase = 'still'; const s = S(); s.set(R.tomato.kept); s.seed(); s.press(true); s.pin(titleOf('tomato'), R.tomato.kept); sol(0); bubbleOff(); says([WD.W37c]); await Z.view('lettuce', quick ? 0 : 2); };
  if (at < 0 && !AT) showTitle(view, 'Mars Farm', 'Greenhouse Tuner', 3000);
  if (at < 3) await told(Math.max(0, at)); let i = at;
  for (let first = true; ; first = false) { const go = first ? i : -1;
    if (go < 8) { await crop('tomato', !first || go < 4 ? undefined : go === 4 ? 0 : { runs: go === 7 ? [X4, GIVEN(best)] : [GIVEN(X4)], open: go === 6 }); await toLettuce(false); } else { R.tomato.kept = best; R.tomato.tests = [{ ...best, health: 8, kg: 12 }]; Z.stations().tomato.set(best); Z.stations().tomato.grow(best, 1); st.runs = 1; if (go < 11) await toLettuce(true); }
    if (go < 11) await crop('lettuce', !first || go < 9 ? undefined : { runs: go === 9 ? [GIVEN(best)] : [best, GIVEN(lb)] }); else { R.lettuce.kept = lb; const s = Z.stations().lettuce; s.set(lb); s.grow(lb, 1); }
    if (!(await end(go >= 11))) return; } }
main();
