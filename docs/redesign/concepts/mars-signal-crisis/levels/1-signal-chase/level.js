// Signal Chase (BRIEF.md in this folder): follow a strange order backwards through the tapes, plant a flag where it came in, and play it forward to test the guess.
// The picture is scene.js, the words are words.js, and every tape, time and count comes from ../../ridge/net-model.js.
//   st        what is on the table now.  paint() draws everything that can be pressed from st, so that a press during a movement can never leave a wrong button behind
//   window.ridge   { step, counts, record(), targets(), st, ready }   for the play scripts, which press only with the mouse
import { says, setTray, btn } from '../../../level-kit/shell.js';
import { beep } from '../../../level-kit/sound.js';
import { tw, wait, QS, SPEED } from '../../../level-kit/stage.js';
import { showTitle, cornerButton } from '../../../pressable/pressable.js';
import { runKey } from '../../../mars-chapter/shell/attempt.js';
import { pages, hold, point, ghost } from '../../../instruct/instruct.js';
import { glass, found } from '../../../discovery/discovery.js';
import { DISCOVERIES } from '../../ridge/discoveries.js';
import { PLACES, COLOURS } from '../../ridge/layout.js';
import { PLAYS, spread, test, hm } from '../../ridge/net-model.js';
import { rings, ring } from '../../ridge/click.js';
import * as REC from '../../ridge/record.js';
import { sfx, ping, ambience } from '../../ridge/ridge-sound.js';
import { READY as PICS, pic, say as write, rr } from '../../ridge/pics.js';
import * as T from '../../ridge/things.js';
import { table, view } from './scene.js';
import { W, fill, inSentence } from './words.js';
import { scale, chord } from '../../../engage/sound.js';
import { run as moves } from '../../../engage/base.js';
import { heldBreath, success } from '../../ridge/tune.js';

const ORDER = ['told-1', 'told-2', 'try', 'tape', 'two-copies', 'loop', 'sky', 'house-tape', 'flag', 'test', 'result', 'result-all', 'end'];
const AT = QS.get('at') || '', KEEP = QS.get('record') !== 'none', stored = KEEP ? REC.read().chase : null;
// the later message comes once the first one has been traced to its entry point; ?play=2 asks for it
const PLAY = [1, 2].includes(+QS.get('play')) ? +QS.get('play') : stored && stored.last && stored.last.matched === 11 ? 2 : 1;
const M = PLAYS[PLAY], REAL = spread(M.at, M.minute), hour = Math.floor(M.minute / 60), colour = COLOURS[(KEEP ? REC.field('sign') : REC.READY.sign).colour] || COLOURS.sky;
const nm = (id) => PLACES[id].name, the = (id) => inSentence(id, nm(id)), label = (id) => nm(id).replace(/^the /, '');
const C = { moveOn: 0, next: 0, decisions: 0, longestWait: 0, repeats: 0, first: null, t0: performance.now() };
const firstAct = (k) => { if (!C.first) C.first = { what: k, ms: Math.round(performance.now() - C.t0) }; };

const st = { phase: 'told', open: null, pins: [], off: null, read: [], loops: 0, picked: {}, flag: null, held: null, flagOut: false, tries: [], show: null, said5: false, said8: false, told9: false, holding: false, after: null, tested: null, first: null, sky: false };
const Z = table({ colour, table2nd: QS.get('table') === 'birch' ? ['#cdb38f', '#dcc7a6'] : null, busy: () => !!st.held || st.phase === 'test' }), AT0 = Z.AT;
const layer = document.createElement('div'); layer.className = 'sc-layer'; view.append(layer);
const fitLayer = () => { const k = view.clientWidth / 1280; layer.style.top = `${view.clientHeight / 2 - 265 * k}px`; layer.style.transform = `scale(${k})`; }; new ResizeObserver(fitLayer).observe(view); fitLayer();
const page = (x, y) => { const r = layer.getBoundingClientRect(), k = r.width / 1280; return { x: r.left + x * k, y: r.top + y * k }; }, inPic = (e) => { const r = layer.getBoundingClientRect(), k = r.width / 1280; return [(e.clientX - r.left) / k, (e.clientY - r.top) / k]; };
const el = (tag, cls, into = layer) => { const e = document.createElement(tag); e.className = cls; if (into) into.append(e); return e; };
const step = (s) => { window.ridge.step = s; };
let standing = ''; const tell = (...t) => { standing = t; says(t); };

// ---- the record -----------------------------------------------------------------------------------------------------------------------------------
const pinned = () => st.pins.filter((p) => p.at !== 'sky').map((p) => p.at);
const record = () => { const l = st.tries[st.tries.length - 1]; return { play: PLAY, read: [...st.read], pins: pinned(), loops: st.loops, flag: st.flag, ...(l ? { last: { flag: l.flag, matched: l.r.matched } } : {}), tries: C.runs || 0 }; };
const keep = () => { if (!KEEP) return; const old = REC.read().chase || {}; REC.put('chase', { ...record(), ...(old.first ? { first: old.first } : {}) }); };

// ---- a tape in the tray ----------------------------------------------------------------------------------------------------------------------------
const lineOf = (l) => ({ time: hm(l.at), pic: l.from, name: l.from === 'sky' ? W.sky : nm(l.from), bars: l.bars });
const cv = (w, h, draw) => { const c = document.createElement('canvas'); c.width = w * 3; c.height = h * 3; const x = c.getContext('2d'); x.scale(3, 3); draw(x, w, h); return c; };
const RG = rings(layer), tapeBox = el('div', 'sc-tape'), lines = [];
let glowOff = null; const unGlow = () => { if (glowOff) glowOff(); glowOff = null; };
// the pointer over a line: the ring of the place it came from thickens, and the thread between the two places brightens to full white
function glowLine(id, from) { unGlow(); const g = Z.glow(id, from), b = layer.querySelector(`[data-sc="place-${from}"]`); if (b) b.classList.add('sc-from'); glowOff = () => { g.off(); if (b) b.classList.remove('sc-from'); }; }
const drawerPic = () => { const d = cv(286, 58, (x) => { rr(x, 2, 0, 282, 57, 7); x.fillStyle = '#a9764c'; x.fill(); rr(x, 9, 6, 158, 45, 4); x.fillStyle = '#4a3122'; x.fill(); x.fillStyle = 'rgba(0,0,0,.28)'; x.fillRect(9, 6, 158, 9); rr(x, 172, 11, 107, 36, 4); x.fillStyle = '#f7f1e2'; x.fill(); write(x, `${hm(hour * 60)}–${hm(hour * 60 + 60)}`, 225.5, 35, { size: 16.5, weight: 800, face: 'Bricolage', align: 'center' }); }); d.className = 'sc-drawer'; const b = document.createElement('div'); b.className = 'sc-drawerbox'; const w = document.createElement('b'); w.className = 'sc-drawerword'; w.dataset.told = 'picture'; w.textContent = W.w20; b.append(d, w); return b; };
// extra: the Signal House's sent drawer stands under the tape at the end; the tray has room for three things, so a tape of three lines then shows its two earliest
function drawTape(id, roll = true, extra = false) { unGlow(); tapeBox.replaceChildren(); lines.length = 0; tapeBox.classList.remove('roll'); st.tape = id || null; if (!id) return;
  const h = el('div', 'sc-head', tapeBox), hw = document.createElement('span'); hw.dataset.told = 'picture'; hw.textContent = label(id); h.append(cv(24, 24, (x) => pic(x, id, 12, 12, 22)), hw); const L = REAL.tapes[id], shown = extra && id !== 'house' ? L.slice(0, 2) : L;
  shown.forEach((l, i) => { const b = el('button', 'sc-line still', tapeBox); b.type = 'button'; b.style.top = `${26 + i * 64}px`; b.dataset.sc = `line-${id}-${l.from}`; b.setAttribute('aria-label', `${hm(l.at)} ${l.from === 'sky' ? W.sky : nm(l.from)}`); b.dataset.sound = '1';
    b.append(cv(278, 50, (x) => { x.fillStyle = '#f7f1e2'; x.fillRect(0, 0, 278, 50); x.scale(278 / 294, 278 / 294); x.translate(0, -3.6); T.tape([lineOf(l)])(x, 294, 60); })); b.addEventListener('click', () => follow(id, i)); b.addEventListener('pointerenter', () => glowLine(id, l.from)); b.addEventListener('pointerleave', unGlow); lines.push(b); });
  if (id === 'house' || extra) { const d = drawerPic(); d.style.top = `${26 + shown.length * 64}px`; tapeBox.append(d); }
  if (roll) { void tapeBox.offsetWidth; tapeBox.classList.add('roll'); sfx('tape'); } }
tapeBox.addEventListener('animationend', (e) => { if (e.target === tapeBox) tapeBox.classList.remove('roll'); });   // while a tape rolls in, its lines are still under its clip and cannot be pressed
const stubs = {}; const stub = (id) => { if (stubs[id]) return; const e = el('div', 'sc-stub'); e.style.left = `${AT0[id][0] + 26}px`; e.style.top = `${AT0[id][1] + 10}px`; stubs[id] = e; };

// ---- two times side by side, at the place whose tape the two lines are on (at the place the trail came back to, for a loop) -------------------------
const anchor = (id) => { const t = Z.top(id), y = id === 'garage' || id === 'base' || id === 'house' ? AT0[id][1] - 40 : t[1] - 8; return [Math.min(1190, AT0[id][0]), Math.max(30, y)]; };
let pairEl = null, pairAt = null; function pair(cards, id) { if (pairEl) pairEl.remove(); pairEl = null; pairAt = null; if (!cards) return; pairAt = id; pairEl = el('div', 'sc-pair'); for (const c of cards) { const b = document.createElement('b'); b.append(...(c.after ? [document.createTextNode(c.time), c.pic] : [c.pic, document.createTextNode(c.time)])); pairEl.append(b); } placePair(); return pairEl; }
// side by side; one above the other if that covers a ring, a pin or a button; and moved sideways by the least that clears them if that still covers one
function placePair() { if (!pairEl) return; const [ax, ay] = anchor(pairAt), things = Object.values(AT0).map(([x, y]) => [x - 28, y - 16, x + 28, y + 20]); for (const e of layer.querySelectorAll('.sc-pin:not(.lift), .sc-btn')) { const x = parseFloat(e.style.left), y = parseFloat(e.style.top); if (!e.offsetWidth) continue; things.push(e.classList.contains('sc-pin') ? [x - 15, y - 40, x + 15, y] : [x - e.offsetWidth / 2, y - e.offsetHeight / 2, x + e.offsetWidth / 2, y + e.offsetHeight / 2]); }
  const tries = [[0, 0], [1, 0]]; for (let d = 4; d < 160; d += 4) tries.push([1, -d], [1, d]); for (const [stack, dx] of tries) { pairEl.classList.toggle('stack', !!stack); const w = pairEl.offsetWidth, h = pairEl.offsetHeight, l = ax + dx - w / 2, t = ay - h; pairEl.style.left = `${l}px`; pairEl.style.top = `${t}px`; pairEl.dataset.laid = `${stack ? 'stacked' : 'side by side'}, moved ${dx}`; if (l > 6 && !things.some(([a, b, c, d]) => l < c + 2 && l + w > a - 2 && t < d + 2 && t + h > b - 2)) return; } }
const nameCard = (l) => ({ time: hm(l.at), pic: cv(20, 20, (x) => pic(x, l.from, 10, 10, 20)) });
// leaving a place and coming back to it: the place's own picture with an arrow going out of it, or into it
const wayCard = (id, time, out) => ({ time: hm(time), pic: cv(46, 20, (x) => { pic(x, id, out ? 10 : 36, 10, 20); x.strokeStyle = '#1d2433'; x.lineWidth = 2.6; x.lineCap = x.lineJoin = 'round'; const a = out ? 24 : 3, b = out ? 43 : 22; x.beginPath(); x.moveTo(a, 10); x.lineTo(b, 10); x.moveTo(b - 6, 5); x.lineTo(b, 10); x.lineTo(b - 6, 15); x.stroke(); }) });

// ---- pins ----------------------------------------------------------------------------------------------------------------------------------------------
const pinSvg = (n) => `<svg viewBox="0 0 30 40" width="30" height="40" aria-hidden="true"><path d="M15 39 L5 23 A13 13 0 1 1 25 23 Z" fill="${colour}" stroke="#1f2a44" stroke-width="2.4" stroke-linejoin="round"/><circle cx="15" cy="14.5" r="9.2" fill="#fff"/><text x="15" y="20" text-anchor="middle" font-family="Bricolage, Inter, sans-serif" font-weight="800" font-size="15.5" fill="#1f2a44">${n}</text></svg>`;
const pinSpot = (at, from) => { if (at !== 'sky') return [AT0[at][0] + 34, AT0[at][1] + 2]; const [x, y] = Z.top(from); return [x + 6, y]; };
function pinDom(n, at, from, drop = true) { const e = el('div', `sc-pin${drop ? ' drop' : ''}`); e.innerHTML = pinSvg(n); const [x, y] = pinSpot(at, from); e.style.left = `${x}px`; e.style.top = `${y}px`; return e; }
function addPin(at, from, quiet = false) { const p = { at, from, dom: pinDom(st.pins.length + 1, at, from, !quiet), th: Z.thread(at, from) }; st.pins.push(p); if (!st.flagOut) { st.flagOut = true; Z.flagShown(true); } if (!quiet) sfx('mug'); return p; }
const dropPin = (p) => { p.th.off(); p.dom.classList.remove('drop'); p.dom.classList.add('lift'); p.dom.style.animation = 'sc-up .45s ease-in forwards'; setTimeout(() => p.dom.remove(), 500); };
let loopOn = null; const endLoop = () => { if (loopOn) { loopOn.l.off(); loopOn.pin.remove(); loopOn = null; } };

// ---- reading and following ------------------------------------------------------------------------------------------------------------------------------
// the names that stand on the table: the place whose tape is out, every place named on its lines, and the place where two times stand
let named = []; const nameAt = (id) => { const e = el('div', 'sc-tell'), low = id === 'house' && boardEl.style.display !== 'none'; e.dataset.told = 'picture'; e.textContent = label(id); e.style.left = `${AT0[id][0] - (low ? 88 : 0)}px`; e.style.top = `${AT0[id][1] + (low ? -8 : 18)}px`; return e; };
function names() { for (const n of named) n.e.remove(); const ids = new Set(); if (st.tape) { ids.add(st.tape); for (const l of REAL.tapes[st.tape]) if (l.from !== 'sky') ids.add(l.from); } if (pairAt) ids.add(pairAt); named = [...ids].map((id) => ({ id, e: nameAt(id) })); }
let hoverEl = null; const hover = (id) => { if (hoverEl) hoverEl.remove(); hoverEl = null; if (!id || named.some((n) => n.id === id)) return; hoverEl = nameAt(id); };
function two(id) { const L = REAL.tapes[id], best = Math.max(...L.map((l) => l.bars)), strong = L.filter((l) => l.bars === best); if (strong.length > 1) return fill(W.w5c, { 'early place': the(L[0].from), 'first place': the(strong[0].from), 'second place': the(strong[1].from) }); if (strong[0] === L[0]) return fill(W.w5b, { place: the(L[0].from) }); return fill(W.w5a, { 'strong place': the(strong[0].from), 'early place': the(L[0].from) }); }
// open(id): the tape of a place rolls into the tray.  words: what Florence says instead of the standing sentence (she speaks of a loop or of the sky first)
function open(id, { quiet = false, keepPair = false, words = null } = {}) { hover(null); const was = st.open; if (was && was !== id) Z.lamp(was, null); if (!keepPair) pair(null); if (was === id && !quiet && !words) { drawTape(id); } else drawTape(id, !quiet); st.open = id; Z.lamp(id, 'open');
  if (!st.read.includes(id)) st.read.push(id); stub(id); const L = REAL.tapes[id], tie = L.length > 1 && L[0].at === L[1].at && id === 'house';
  if (id === 'house' && !st.said8) { st.said8 = true; words = words || W.w8; step('house-tape'); } else if (L.length > 1 && !st.said5 && !tie) { st.said5 = true; words = words || two(id); step('two-copies'); } else if (st.phase === 'trace') step('tape');
  if (st.phase !== 'told' && st.phase !== 'try') tell(words || W.w4); if (!quiet) { Z.rafi.look(eyes(id)); Z.noor.look(st.sky ? [1.2, 1.7, -4.6] : eyes(id)); }
  if (!quiet && st.read.length > 1 && st.read.includes('house')) found(DISCOVERIES, 'chase.inspect', { at: tapeBox, slip: 'top' }); keep(); paint(); }
const eyes = (id) => { const q = Z.P.tops[id]; return [q.x, q.y, q.z]; };
function follow(id, i) { if (st.phase !== 'trace' || st.held || st.holding || st.open !== id) return; firstAct('line'); C.decisions++; endLoop(); pair(null); if (!st.read.includes(id)) st.read.push(id); stub(id); const L = REAL.tapes[id], l = L[i], to = l.from, seen = (st.picked[id] = st.picked[id] || new Set()); seen.add(i);
  const been = to !== 'sky' && (st.pins.some((p) => p.at === to) || st.off === to); if (!st.off) st.off = id;
  if (seen.size > 1) { const a = [...seen].slice(-2).sort((x, y) => x - y); pair(a.map((q) => nameCard(L[q])), id); found(DISCOVERIES, 'chase.compare', { at: pairEl, slip: 'top' }); }
  // the trail doubles back: this copy left this place earlier and has come round to it again
  if (been && i > 0) { st.loops++; step('loop'); const e = pinDom(st.pins.length + 1, to, id); e.style.left = `${AT0[to][0] + 58}px`; loopOn = { l: Z.loop(id, to), pin: e }; for (const p of st.pins) if (p.at === to || p.at === id) { p.dom.classList.remove('drop', 'rock'); void p.dom.offsetWidth; p.dom.classList.add('rock'); } setTimeout(() => { e.classList.remove('drop'); e.classList.add('lift'); }, 460); sfx('hum'); setTimeout(() => sfx('hum'), 260);
    if (!(seen.size > 1 && seen.has(0))) pair([wayCard(id, L[0].at, true), { ...wayCard(id, l.at, false) }], to); tell(W.w6); keep(); paint(); return; }
  if (to === 'sky') { if (!st.pins.some((p) => p.at === 'sky')) addPin('sky', id); st.sky = true; Z.timetable(true); sfx('card'); step('sky'); tell(PLAY === 2 ? W.w7.replace('14:30', hm(M.minute)) : W.w7); keep(); paint(); return; }
  if (!been) addPin(to, id); open(to, { keepPair: seen.size > 1 }); }
function lastPin() { if (!st.pins.length || st.phase !== 'trace' || st.held) return; C.decisions++; endLoop(); dropPin(st.pins.pop()); sfx('sink'); if (!st.pins.length) st.off = null; tell(W.w4); keep(); paint(); }
function allPins() { if (st.phase !== 'trace' || st.held) return; C.decisions++; endLoop(); st.pins.splice(0).forEach(dropPin); st.off = null; st.picked = {}; pair(null); st.flag = null; Z.flagRest(); Z.flagHome(); sfx('sink'); tell(W.w4); keep(); paint(); }

// ---- the flag ------------------------------------------------------------------------------------------------------------------------------------------------
const flagBtn = el('button', 'sc-flag'); flagBtn.type = 'button'; flagBtn.dataset.sc = 'flag'; flagBtn.dataset.pressShine = 'no'; flagBtn.dataset.sound = '1'; flagBtn.style.display = 'none';
const flagSpot = (id) => [AT0[id][0] - 22, AT0[id][1] + 4], FK = 0.62;
function layFlag() { Z.flagRest(); if (st.flag) Z.flagTo(...flagSpot(st.flag), FK); else Z.flagHome(); }
flagBtn.addEventListener('pointerdown', (e) => { if (e.button || !st.flagOut || st.phase !== 'trace' || st.held || st.holding) return; e.preventDefault(); pick(e); });
function pick(e) { firstAct('flag'); endLoop(); C.decisions++; const c = el('div', 'sc-catch'), h = { from: st.flag, x0: e.clientX, y0: e.clientY, moved: false, up: false, c }; st.held = h; sfx('flag'); step('flag'); layFlag(); Z.flagCarry(Object.keys(AT0).map((id) => [...flagSpot(id), FK]));
  if (!st.told9) { st.told9 = true; st.holding = true; hold([W.w9a], { say: tell, tray: setTray, button: btn }).then(() => { C.next++; st.holding = false; if (st.after) { tell(st.after); st.after = null; } paint(); }); }
  const move = (q) => { const [x, y] = inPic(q); if (Math.hypot(q.clientX - h.x0, q.clientY - h.y0) > 7) h.moved = true; Z.flagMove(Math.max(30, Math.min(1250, x)), Math.max(150, Math.min(520, y)) + 14, 0.85, 0.02); };
  const over = (q) => { const r = view.getBoundingClientRect(); return q.clientX >= r.left && q.clientX <= r.right && q.clientY >= r.top && q.clientY <= r.bottom; };
  const end = (q) => { removeEventListener('pointermove', move); removeEventListener('pointerup', up); c.remove(); st.held = null; const [x, y] = inPic(q); drop(h, x, y, over(q)); };
  // press, move and let go is a drag; a press that does not move leaves the flag in the hand until the next click in the picture
  const up = (q) => { if (!h.up) { h.up = true; if (h.moved) end(q); return; } }; c.addEventListener('click', (q) => { if (h.up && !h.moved0) end(q); }); addEventListener('pointermove', move); addEventListener('pointerup', up); move(e); h.moved = false; paint(); }
function drop(h, x, y, inside) { let best = null, bd = 52; for (const id of Object.keys(AT0)) { const d = Math.min(Math.hypot(AT0[id][0] - x, AT0[id][1] - y), Math.hypot(AT0[id][0] - x, (AT0[id][1] - 34 - y) * 0.9)); if (d < bd) { bd = d; best = id; } }
  if (inside && best) { st.flag = best; Z.flagLand([...flagSpot(best), FK]); if (!st.holding) tell(W.w9a); } else { st.flag = h.from && !inside ? h.from : null; Z.flagLand(st.flag ? [...flagSpot(st.flag), FK] : null); if (st.holding) st.after = W.w18; else tell(W.w18); }
  keep(); paint(); }

// ---- the test ------------------------------------------------------------------------------------------------------------------------------------------------
const marks = {}; function clearMarks() { for (const k in marks) { for (const e of marks[k]) e.remove(); delete marks[k]; } Z.lamps(null); }
const twoTimes = (id, p, ms = 0) => { const e = el('div', 'sc-two'), [x, y] = anchor(id); e.innerHTML = `<b>${hm(p.tape)}</b><b>${hm(p.bead)}</b>`; e.style.left = `${x}px`; e.style.top = `${y}px`; (marks[id] = marks[id] || []).push(e); if (ms) setTimeout(() => e.remove(), ms / SPEED); return e; };
const lookAgain = (id) => { const e = el('div', 'sc-look'); e.innerHTML = '<svg viewBox="0 0 66 42" width="66" height="42"><ellipse cx="33" cy="21" rx="29" ry="17"/></svg>'; e.style.left = `${AT0[id][0]}px`; e.style.top = `${AT0[id][1]}px`; (marks[id] = marks[id] || []).push(e); };
const boardEl = el('div', 'sc-board'); boardEl.style.display = 'none'; boardEl.dataset.sc = 'board';
const words10 = (n) => (n === 11 ? W.w10a : fill(W.w10b, { n }));
function board(r, mark) { boardEl.style.display = r ? 'flex' : 'none'; if (!r) return; boardEl.replaceChildren(); const s = document.createElement('span'); s.textContent = words10(r.matched); boardEl.append(s); if (mark) { const i = document.createElement('i'); i.className = r.matched === 11 ? 'g' : 'f'; i.textContent = r.matched === 11 ? '✓' : '–'; boardEl.append(i); } }
const talk = (r) => [words10(r.matched), ...(r.arrivedElsewhere ? [W.w11] : [])].join(' ');
async function play() { if (st.phase !== 'trace' || !st.flag || st.held || st.holding) return; firstAct('play'); C.decisions++; C.runs = (C.runs || 0) + 1; const fast = C.runs > 1, flag = st.flag, r = test(PLAY, flag), run = spread(flag, r.start, { sky: false }), sec = fast ? 2.75 : 5.5, B = Z.beads(flag, run), done = new Set(); if (fast) C.repeats++;
  st.phase = 'test'; st.tested = flag; step('test'); endLoop(); pair(null); hover(null); drawTape(flag); st.open = null; Z.strange(false); Z.lamps('wait'); clearLookers(); if (fast) tell(W.w13); paint(); heldBreath(); const t0 = performance.now();
  // the right places answer with the rising notes of one scale; the last place of all waits half a second longer before it answers
  const latest = Object.keys(r.places).reduce((a, b) => (r.places[b].bead >= r.places[a].bead ? b : a)), row = scale({ steps: 11 }); let late = null; st.notes = [];
  let k = 0; const span = r.end - r.start + 0.55, arrive = (id) => { done.add(id); const p = r.places[id]; Z.sway(id); st.notes.push([id, Math.round(performance.now() - t0)]); if (p.same) { Z.lamp(id, 'on'); k++; row.next(); } else { Z.lamp(id, null); lookAgain(id); ping(k++, { sour: true }); } twoTimes(id, p, AT === 'test' || !p.same ? 6e5 : fast ? 1000 : 1700); };
  if (AT === 'test' && !st.jumped) { st.jumped = true; const m = r.start + 3.4; B.at(m); Z.clock(hm(Math.floor(m))); for (const id in r.places) if (r.places[id].bead <= m) arrive(id); window.ready = true; await wait(600); }
  await tw(sec, (q) => { const m = r.start + q * span; B.at(m); Z.clock(hm(Math.floor(m + 1e-6))); for (const id in r.places) if (!done.has(id) && r.places[id].bead <= m + 1e-6) { if (id !== latest) arrive(id); else if (!late) late = wait(0.5).then(() => arrive(id)); } });
  B.off(); for (const id in r.places) if (!done.has(id) && id !== latest) arrive(id); if (!done.has(latest)) await (late || wait(0.5).then(() => arrive(latest))); if (r.matched === 11) { row.finish(false); chord({ size: 'm' }); moves(1, (q) => Z.glowTable(0.1 * Math.sin(q * Math.PI))); } st.tries = st.tries.filter((t) => t.flag !== flag); st.tries.push({ flag, r }); const now = record().last; st.first = st.first || now; keep(); if (KEEP) REC.putFirst('chase', 'first', now); C.longestWait = Math.max(C.longestWait, Math.round(performance.now() - t0) + 450);
  await wait(0.45); for (const id in marks) marks[id].filter((e) => e.classList.contains('sc-two')).forEach((e) => e.remove()); await result(r, true); }
const clearLookers = () => { Z.rafi.look([0.2, 1, -3.6]); Z.noor.look([-1.2, 1.1, -3.4]); };
// the evidence stands first (lamps and rings), then the board's sentence, and the mark comes last
async function result(r, live = false) { if (!live) { clearMarks(); st.tested = r.flag; Z.flagTo(...flagSpot(r.flag), FK); for (const id in r.places) { if (r.places[id].same) Z.lamp(id, 'on'); else lookAgain(id); } } st.show = r; st.phase = 'result'; Z.strange(false); if (!live) { if (st.tape !== r.flag) drawTape(r.flag, r.flag !== st.flag || !!st.tape); Z.clock(hm(r.end)); } step(r.matched === 11 ? 'result-all' : 'result'); board(r, !live); tell(talk(r)); paint(true);
  if (live) { await wait(0.7); if (st.show !== r) return; if (r.matched === 11) { await new Promise((go) => success({ ok: () => { if (st.show !== r) go(); return st.show === r; }, tick: () => { board(r, true); beep(880, 0.12); setTimeout(() => beep(1175, 0.22), 110); Z.rafi.poke(); found(DISCOVERIES, 'chase.trace', { at: flagBtn, slip: 'top' }); go(); }, scene: Z.s.g, from: Z.P.model[r.flag].position, masts: Z.masts(), radius: 3.4, V: Z.V, notes: false })); } else { board(r, true); beep(440, 0.12); } } paint(); }
function again() { if (st.phase !== 'result') return; C.decisions++; firstAct('again'); leaveResult(); if (st.tape !== st.flag) drawTape(st.flag); st.open = st.tape; if (st.open) Z.lamp(st.open, 'open'); tell(W.w13); paint(); }
function leaveResult() { st.phase = 'trace'; st.show = null; step('trace'); board(null); clearMarks(); Z.clock(NOW); Z.strange(true); layFlag(); }
function showTry(t) { if (st.phase === 'result' && st.show === t.r) return; if (st.phase !== 'result' && st.phase !== 'trace') return; if (st.held || st.holding) return; endLoop(); pair(null); hover(null); if (st.open) Z.lamp(st.open, null); st.open = null; result(t.r); }

// ---- everything that can be pressed, drawn from st -------------------------------------------------------------------------------------------------------------
const NOW = PLAY === 2 ? '09:22' : '14:40', rim = (cls, text, x, y, name, fn) => { const b = el('button', `sc-btn ${cls}`); b.type = 'button'; b.textContent = text; b.style.left = `${x}px`; b.style.top = `${y}px`; b.dataset.sc = name; b.addEventListener('click', fn); b.style.display = 'none'; return b; };
const B9 = rim('sc-play', W.w9, 1172, 491, 'play', () => play()), B12 = rim('sc-play', W.w12, 1172, 491, 'again', () => again()), B14 = rim('sc-small', W.w14, 812, 506, 'pin-off', () => lastPin()), B15 = rim('sc-small', W.w15, 968, 506, 'all-off', () => allPins());
const show = (b, on) => { b.style.display = on ? '' : 'none'; }, tryPic = (t) => cv(56, 48, (x) => { x.fillStyle = '#56616e'; x.fillRect(0, 0, 56, 48); x.fillStyle = '#c98a66'; x.beginPath(); x.ellipse(28, 16, 25, 13, 0, 0, 7); x.fill(); const [a, b] = AT0[t.flag], px = 28 + (a - 672) / 300 * 19, py = 16 + (b - 330) / 170 * 9; x.strokeStyle = '#fff'; x.lineWidth = 2; x.beginPath(); x.moveTo(px, py + 1); x.lineTo(px, py - 11); x.stroke(); x.fillStyle = colour; x.fillRect(px, py - 11, 11, 7); x.fillStyle = '#f7f1e2'; x.fillRect(0, 29, 56, 19); write(x, String(t.r.matched), 28, 45.5, { size: 20, weight: 800, face: 'Bricolage', align: 'center' }); });
let ringKey = '';
function paint(waiting = false) { view.parentElement.classList.toggle('sc-result', st.phase === 'result'); names(); const trace = st.phase === 'trace', free = trace && !st.held && !st.holding, places = st.phase === 'try' || (trace && (!st.holding || !!st.held));
  const key = `${st.phase}|${places}|${!!st.held}`; if (key !== ringKey) { ringKey = key; hover(null); const ids = Object.keys(AT0), garageFirst = st.phase === 'try', list = RG.step(places ? ids.filter((id) => !(garageFirst && id === 'garage')).map((id) => ({ at: AT0[id], size: 56, flat: true, label: nm(id), takes: !!st.held, onPress: () => press(id) })) : []);
    if (garageR) { garageR.remove(); garageR = null; } if (places) ids.filter((id) => !(garageFirst && id === 'garage')).forEach((id, i) => dress(list[i], id)); if (places && garageFirst) { garageR = ring(layer, { at: AT0.garage, size: 56, label: nm('garage'), onPress: () => press('garage') }); dress(garageR, 'garage'); garageR.classList.add('next'); } if (st.held) RG.held(true); }
  if (garageR) garageR.classList.toggle('next', !st.read.length);
  for (const b of lines) { b.classList.toggle('still', !free); if (free) delete b.dataset.pressShine; else b.dataset.pressShine = 'no'; } show(flagBtn, st.flagOut && free); { const [x, y, w, h] = st.flag ? [...flagSpot(st.flag), 38, 62] : [1100, 480, 96, 118]; Object.assign(flagBtn.style, { left: `${x - (st.flag ? 4 : 0)}px`, top: `${y + (st.flag ? 14 : 0)}px`, width: `${w}px`, height: `${h}px` }); }
  const ready = free && !!st.flag; show(B9, ready); B9.classList.toggle('next', ready && st.flag !== st.tested); show(B14, free && st.pins.length > 0); show(B15, free && (st.pins.length > 0 || !!st.flag)); const res = st.phase === 'result' && !waiting; show(B12, res); B12.classList.toggle('next', res && st.show.matched < 11);
  if (st.phase === 'result' || (trace && !st.holding)) { const els = [], list = st.tries.slice(-4), more = st.phase === 'trace' ? list.length > 0 : list.length > 1; if (more) { const box = document.createElement('div'); box.className = 'sc-tries'; [...list].reverse().forEach((t) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'sc-try'; b.dataset.sc = `try-${t.flag}`; b.setAttribute('aria-label', `${nm(t.flag)} ${t.r.matched}`); b.append(tryPic(t)); if (st.show === t.r) { b.classList.add('on'); b.disabled = true; } b.addEventListener('click', () => showTry(t)); box.append(b); }); els.push(box); }
    if (res) { const f = btn(W.w19, st.show.matched === 11 ? 'sc-finish' : 'sc-finish small', () => { C.moveOn++; ending(); }); f.dataset.sc = 'finish'; if (st.show.matched === 11) f.classList.add('sun', 'next'); else { f.dataset.pressOwn = ''; f.dataset.press = 'quiet'; f.dataset.pressShine = 'no'; } els.push(f); } setTray(els); } placePair(); }
let garageR = null; const press = (id) => { if (st.phase === 'try' || (st.phase === 'trace' && !st.held && !st.holding)) { firstAct('place'); endLoop(); open(id); } };
const dress = (b, id) => { b.dataset.sc = `place-${id}`; b.dataset.instructTry = ''; b.dataset.pressShine = 'no'; b.dataset.sound = '1'; b.addEventListener('pointerenter', () => hover(id)); b.addEventListener('pointerleave', () => hover(null)); };

// ---- speech bubbles, the instruction pages and the end -------------------------------------------------------------------------------------------------------------
let bub = null; const bubble = (text, side, x, y, w = 330) => { if (bub) bub.remove(); bub = null; if (!text) return; bub = el('div', `sc-bubble ${side}`); bub.textContent = text; bub.style.maxWidth = `${w}px`; bub.style.top = `${y}px`; if (side === 'right') bub.style.right = `${1280 - x}px`; else bub.style.left = `${x}px`; };
const PAGES = [
  { say: [W.w0], show() { step('told-1'); bubble(W.w1, 'right', 1066, 8, 410); Z.noor.look([-1, 1.3, -1]); const p = page(655, 320); point({ ...p, w: 690 * page(1, 0).x - 690 * page(0, 0).x, h: 370 * page(1, 0).x - 370 * page(0, 0).x }); }, hide() { point(null); bubble(null); } },
  { say: [PLAY === 2 ? W.w2b : W.w2], show() { step('told-2'); point({ ...page(633, 400), r: 46 }); }, hide() { point(null); } },
  { say: [W.w3], show() { step('try'); st.phase = 'try'; paint(); }, hide() { st.phase = 'told'; paint(); }, tryIt: { ready: () => st.read.length > 0, showMe: () => ghost([{ at: page(633, 410), press: true, then: () => open('garage') }]) } },
];
async function told(from) { const run = pages(PAGES, { say: tell, tray: setTray, button: btn, seen: KEEP ? runKey('marssignal', 'marssignal.chase.told') : null }); for (let i = 0; i < from; i++) document.querySelector('[data-instruct="next"]').click(); const how = await run; bubble(null); st.phase = 'trace'; step('trace'); if (st.open) open(st.open, { quiet: true }); else tell(W.w3); paint(); return how; }
function ending() { if (st.phase === 'end') return; const t = st.tries.find((q) => q.r.matched === 11) || st.tries[st.tries.length - 1], l = t && { flag: t.flag, matched: t.r.matched }; if (t && st.show !== t.r) result(t.r); st.phase = 'end'; st.flag = l ? l.flag : st.flag; if (l) drawTape(l.flag, true, true); Z.clock(NOW); keep(); step('end'); setTray([]); Z.question(l && l.matched === 11 ? l.flag : null); Z.hang(); sfx('radio'); bubble(W.w16, 'left', 292, 26, 300); Z.rafi.look([0.4, 1.7, 0]);
  tell(!l ? W.w17n : l.matched === 11 ? fill(W.w17a, { place: the(l.flag) }) : fill(W.w17b, { place: the(l.flag), n: l.matched })); paint(); try { parent.postMessage({ marsSignal: 'end', part: 'chase' }, '*'); } catch (e) { /* played alone */ }
  const next = QS.get('next'), b = btn(next || 'Play again', 'sun', () => { C.moveOn++; try { parent.postMessage({ marsSignal: 'next', part: 'chase' }, '*'); } catch (e) { /* played alone */ } if (!next) { const u = new URL(location.href); u.searchParams.delete('at'); u.searchParams.delete('play'); location.href = u.href; } }); b.dataset.sc = 'end'; setTray([b]); }

// ---- after a result, the pointer over a place shows its two times again: a toy response, so nothing here is a button -----------------------------------------------------
let again2 = null; view.addEventListener('pointermove', (e) => { const on = (st.phase === 'result' || st.phase === 'end') && st.show && !(e.target.closest && e.target.closest('button')); let id = null; if (on) { const [x, y] = inPic(e); let bd = 34; for (const k in AT0) { const t = Z.top(k), d = Math.min(Math.hypot(AT0[k][0] - x, (AT0[k][1] - y) * 1.3), Math.hypot(t[0] - x, t[1] - y) * 1.6); if (d < bd) { bd = d; id = k; } } } if ((again2 && again2.id) === (id || null)) return; if (again2) again2.e.remove(); again2 = id ? { id, e: twoTimes(id, st.show.places[id]) } : null; }); view.addEventListener('pointerleave', () => { if (again2) again2.e.remove(); again2 = null; });

// ---- where the targets are, for the scripts that press with the mouse ------------------------------------------------------------------------------------------------
function targets() { const out = {}; for (const e of document.querySelectorAll('[data-sc], [data-instruct]')) { if (e.disabled || !e.offsetWidth || e === document.body || e.classList.contains('still') || e.closest('.sc-tape.roll')) continue; const r = e.getBoundingClientRect(); out[e.dataset.sc || `instruct-${e.dataset.instruct}`] = [Math.round(r.left + r.width / 2), Math.round(r.top + r.height / 2)]; } return out; }
window.ridge = { step: 'start', counts: C, record: () => (KEEP ? REC.read().chase : null), targets, st, Z, places: Object.fromEntries(Object.keys(AT0).map((id) => [id, () => page(...AT0[id])])) };
document.addEventListener('click', (e) => { const b = e.target.closest('[data-instruct]'); if (!b || b === document.body) return; const k = b.dataset.instruct; firstAct(k); if ((k === 'next' || k === 'last') && e.isTrusted) C.next++; }, true);
addEventListener('pointerdown', () => { if (!room.on) { room.on = true; room.level(1); } });
// a double click counts as one press: its second half never presses the thing that has just taken the first one's place (taking pins off one after another is free)
addEventListener('click', (e) => { const b = e.target.closest && e.target.closest('button, .sc-catch'); if (b && e.detail > 1 && b.dataset.sc !== 'pin-off') { e.stopImmediatePropagation(); e.preventDefault(); } }, true);
const room = ambience('inside');

async function main() { if (document.fonts) await document.fonts.ready; await PICS; Z.go(); Z.flagShown(false); Z.strange(true); Z.clock(NOW); glass(DISCOVERIES, { slip: 'top' }); cornerButton({ into: view, icon: 'map', map: () => { try { parent.postMessage({ marsSignal: 'map', part: 'chase' }, '*'); } catch (e) { /* played alone */ } } }); tell(W.w0); setTray([]);
  let n = 0; await new Promise((r) => { const f = () => (++n < 4 ? requestAnimationFrame(f) : r()); f(); }); C.t0 = performance.now(); const i = ORDER.indexOf(AT), ready = () => setTimeout(() => { window.ready = true; }, 250);
  if (i <= 2) { if (i < 1) showTitle(view, 'Mars Signal Crisis', 'Signal Chase', 3000); ready(); await told(Math.max(0, i)); return; }
  // one step alone: the trail as the sample path has it at that moment, laid without movement
  st.phase = 'trace'; st.off = 'garage'; st.read = ['garage']; const Q = { quiet: true }, first = PLAY === 1, trail = first ? [['crater', 'garage'], ['north', 'crater'], ['well', 'north'], ['far', 'well'], ['canyon', 'far']] : [['crater', 'garage'], ['north', 'crater'], ['well', 'north'], ['far', 'well']], lay = (k) => { for (const [a, b] of trail.slice(0, k)) { addPin(a, b, true); if (!st.read.includes(a)) st.read.push(a); } };
  const put = (f) => { st.flagOut = true; Z.flagShown(true); st.flag = f; layFlag(); }; paint();
  if (AT === 'tape') open(QS.get('place') || 'garage', Q); if (AT === 'two-copies') { lay(1); open('crater', Q); st.picked.crater = new Set([0]); follow('crater', 1); } if (AT === 'loop') { lay(2); st.said5 = true; open('north', Q); follow('north', REAL.tapes.north.findIndex((l) => l.from === 'crater')); }
  if (AT === 'sky') { lay(9); const id = M.at; open(id, Q); follow(id, 0); } if (AT === 'house-tape') { lay(3); open('house'); } if (AT === 'flag') { lay(3); open('north', Q); put('north'); tell(W.w9a); step('flag'); }
  if (AT === 'test') { lay(3); put('north'); tell(W.w9a); paint(); play(); return; } if (AT === 'result') { lay(3); put(QS.get('flag') || 'north'); const r = test(PLAY, st.flag); st.tries.push({ flag: st.flag, r }); result(r); } if (AT === 'result-all' || AT === 'end') { lay(9); addPin('sky', M.at, true); st.sky = true; Z.timetable(true); const a = test(PLAY, 'north'), r = test(PLAY, M.at); st.tries.push({ flag: 'north', r: a }, { flag: M.at, r }); put(M.at); result(r); if (AT === 'end') ending(); }
  paint(); ready(); }
main();
