// Community Planners, level 1: Place Housing and Services (BRIEF.md in this folder). The child drags homes and services onto a table model of First Street, pays for each from Greta's tin,
// watches a morning walk, asks Florence for plans and compares them. The steps, places and rules are the brief's; the rules and prices are place-model.js's; the words are the writer's (words.js).
import { $, btn, says, setTray, setPlace } from '../../../level-kit/shell.js';
import { setScene, start, tw, QS, SPEED, view, canvas } from '../../../level-kit/stage.js';
import { cornerButton, showTitle } from '../../../pressable/pressable.js';
import { pages, hold, point, ghost } from '../../../instruct/instruct.js';
import { glass, found } from '../../../discovery/discovery.js';
import { DISCOVERIES } from '../../yard/discoveries.js';
import { lightScene } from '../../yard/light.js';
import { CAMERAS, pic } from '../../yard/cam.js';
import { buildHut, planPicture } from '../../yard/hut.js';
import { coinDisc, coinHTML } from '../../yard/coins.js';
import { drag } from '../../yard/click.js';
import { makeAlive } from '../../yard/alive.js';
import { sfx, bed } from '../../yard/sounds.js';
import { record, save, finish, RECORDS } from '../../yard/record.js';
import { IDS, WHO, ROUND1, PLOTS, SLOPE, PURSE, get, set, empty, canDrop, moods, spare, tin as purse, forOne, forAll, trail } from '../../yard/place-model.js';
import { makeTable } from './table.js';
import { handover, filmAt } from './outside.js';
import { figure, needPicture } from './figures.js';
import * as W from './words.js';

const AT = QS.get('at') || '', sleep = (s) => new Promise((r) => setTimeout(r, s * 1000 / SPEED));
await Promise.all([document.fonts.load('800 20px Bricolage'), document.fonts.load('700 20px Inter')]);
setPlace({ number: 1, town: 'Willowbank', level: '', label: '' });
cornerButton({ into: view, map: () => { keepTable(); try { if (parent !== window) parent.postMessage({ planners: 'map', part: 'place' }, '*'); } catch (e) { /* played alone */ } }, label: W.B.map });

// ---- the layer of the brief's own pixels over the picture -------------------------------------------------------------------------------
const lay = document.createElement('div'); lay.id = 'lay'; view.append(lay); let K = 1, OFF = 0;
const fitLay = () => { K = view.clientWidth / 1280; OFF = view.clientHeight / 2 - 285 * K; lay.style.transform = `translate(0, ${OFF}px) scale(${K})`; }; new ResizeObserver(fitLay).observe(view); fitLay();
const L = (e) => { const r = canvas.getBoundingClientRect(); return [(e.clientX - r.left) / K, (e.clientY - r.top - OFF) / K]; }, page = ([x, y]) => { const r = view.getBoundingClientRect(); return [r.left + x * K, r.top + OFF + y * K]; };
const el = (tag, id, cls = '', html = '') => { const e = document.createElement(tag); if (id) e.id = id; e.className = cls; e.innerHTML = html; return e; };
const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); svg.id = 'marks'; svg.setAttribute('viewBox', '0 0 1280 570'); lay.append(svg);

// ---- the hut --------------------------------------------------------------------------------------------------------------------------------
const V = pic(CAMERAS.table), s = V.use(lightScene('tableLight', { half: 6, focus: [0, 0, 1.6], ao: 0.4 })), H = buildHut(s, V, { round: 1, plan: null, tray: IDS }), T = makeTable(s, V, H, svg);
const lab = el('div', 'spareLab', 'told'); lab.textContent = W.LABEL.spare; lab.style.left = '284px'; lab.style.top = '492px'; lay.append(lab);
const PEOPLE = { wilf: ['wilf'], novak: ['marta', 'bram', 'esme'], amir: ['amir'], halima: ['halima'], tovi: ['tovi'] };
let bedOn = null; addEventListener('pointerdown', () => { bedOn ??= bed('stove'); }, { once: true });
const G = { step: '', round: 1, plan: empty(), held: null, shown: null, ask: null, walks: [], asked: [], used: null, opened: new Set(), firstOf: {}, card: null, list: null, first: null, film: false, dragOnly: null, free: false, moveOn: 0, decisions: 0, missed: null, drops: 0, t0: performance.now(), firstAct: 0 };
const act = () => { G.decisions++; if (!G.firstAct) G.firstAct = performance.now(); };
const cur = () => (G.shown ? G.shown.plan : G.plan), allDown = (p = cur()) => IDS.every((id) => get(p, id)), copy = (p) => JSON.parse(JSON.stringify(p)), same = (a, c) => { const key = (p) => IDS.slice(0, 7).map((id) => get(p, id)).join() + [...p.plain].map(String).sort().join(); return key(a) === key(c); };
const letters = (m) => ({ W: m.wilf, N: m.novak, A: m.amir, H: m.halima, T: m.tovi });
const setStep = (n) => { G.step = n; };

// ---- how the five stand: the model's answer for the plan on the table -----------------------------------------------------------------------
let stood = {}; const stand = (m) => { for (const w of WHO) if (stood[w] !== m[w]) { stood[w] = m[w]; for (const p of PEOPLE[w]) H.people[p].mood(m[w] ?? null); } };
const none = Object.fromEntries(WHO.map((w) => [w, null]));
function refresh() { if (!G.film) stand(G.sample || moods(G.held ? set(cur(), G.held.id, null) : cur())); T.draw(); board(); tabs(); }
function lay2(plan) { T.round = G.round; T.show(plan); refresh(); }

// ---- the record and the table as the child left it (kept beside the level's own field, so that "Replay Mission" clears both) -----------------------
function fieldNow(kept = null) { const p = G.plan, last = kept || (allDown(p) ? moods(p) : null); return { walks: G.walks.length, asked: [...G.asked], used: G.used, plan: copy(p), spare: spare(p, 2), first: G.first, kept: last && letters(last) }; }
function keepTable() { if (AT) return; save('placeTable', { plan: G.plan, round: G.round, walks: G.walks.map((w) => w.plan), asked: G.asked, used: G.used, first: G.first }); }

// ---- Greta's words: one paper bubble; it goes when the child does the next thing ---------------------------------------------------------------------
let gb = null; const greta = (t) => { gb?.remove(); gb = null; if (!t) return; gb = el('div', 'greta'); gb.textContent = t; lay.append(gb); H.people.greta.wave(1); sfx('hello'); };

// ---- the need cards: a yellow tab on the card each neighbour holds --------------------------------------------------------------------------------------
const CARD = { wilf: 'wilf', novak: 'marta', amir: 'amir', halima: 'halima', tovi: 'tovi' }, TAB = { wilf: [362, 152], novak: [490, 146], amir: [601, 152], halima: [710, 154], tovi: [857, 170] }, tabEl = {};
for (const w of WHO) { const t = el('button', '', 'tab hot', '<i></i>'); t.type = 'button'; t.dataset.id = `tab-${w}`; t.dataset.sound = 'own'; t.setAttribute('aria-label', W.NAME[w]); t.style.left = `${TAB[w][0]}px`; t.style.top = `${TAB[w][1]}px`; t.onclick = () => openCard(w); tabEl[w] = t; lay.append(t); }
const tabs = () => { for (const w of WHO) { tabEl[w].hidden = !G.free; tabEl[w].classList.toggle('on', G.card === w); } };
function openCard(w) { if (!G.free || G.held) return; greta(null); sfx('paper'); if (G.card === w) { G.card = null; right(); tabs(); return; } act(); G.card = w; G.opened.add(w); right(); tabs(); }
// the right wall holds one paper at a time: the open need card, or else the result list
let paperEl = null; function right() { paperEl?.remove(); paperEl = null; if (G.card) { const w = G.card; paperEl = el('div', 'need', 'paper', `${figure(w, null, 46)}<p></p>${needPicture(w)}`); paperEl.querySelector('p').textContent = W.NEED[w]; lay.append(paperEl); } else if (G.list) { paperEl = G.list; lay.append(paperEl); } }

// ---- the result: one object, and every sentence, row and mark is made from it ----------------------------------------------------------------------------
function resultOf(plan) { const m = moods(plan), left = spare(plan, 2); return { plan: copy(plan), moods: m, spare: left, rows: WHO.map((w) => ({ who: w, mood: m[w], text: w === 'novak' && m[w] === 0 && plan.school[1] === '4' ? W.NOVAK_ROAD : W.RESULT[w][m[w]], mark: 'pfg'[m[w]] })) }; }
const MARKS = { g: '✓', f: '–', p: '✕' };
const tie = (t) => { const i = t.lastIndexOf(' '); return [t.slice(0, i + 1), t.slice(i + 1)]; };
function listOf(R) { const e = el('div', 'list', 'paper'); for (const r of R.rows) { const row = el('div', '', 'row', `${figure(r.who, r.mood, 30)}<span></span>`), [a, z] = tie(r.text), sp = row.lastChild, nb = el('span', '', 'nb'); row.dataset.row = r.who; nb.append(z, el('span', '', `mk ${r.mark}`, MARKS[r.mark])); sp.append(a, nb); e.append(row); }
  const row = el('div', '', 'row', `<span></span><span></span>`); row.dataset.row = 'tin'; row.style.gridTemplateColumns = '1fr'; row.firstChild.remove(); row.lastChild.innerHTML = `${R.spare ? `${coinHTML(R.spare, 19)} ` : ''}`; row.lastChild.append(W.W256[R.spare]); e.append(row); return e; }
async function pinList(R, slow) { G.card = null; G.list = listOf(R); right(); tabs(); const rows = [...G.list.children], mine = G.list; if (!slow) { rows.forEach((r) => { r.classList.add('in'); r.querySelector('.mk')?.classList.add('in'); }); return; }
  for (const r of rows) { r.classList.add('in'); sfx('pencil'); await sleep(0.5); r.querySelector('.mk')?.classList.add('in'); await sleep(0.14); if (G.list !== mine) return; } }

// ---- the cork board: the photographs. A yellow edge says that a photograph can be clicked ----------------------------------------------------------------------
let photos = []; function photo(cls, plan, o = {}) { const small = cls === 'small', e = el('button', '', `photo hot ${cls}`), c = document.createElement('canvas'), [w, h] = small ? [43, 36] : [78, 78]; e.type = 'button'; e.dataset.id = o.id; e.dataset.sound = 'own'; c.width = w * 3; c.height = h * 3; c.style.width = `${w}px`; c.style.height = `${h}px`; const x = c.getContext('2d'); x.scale(3 * w / 104, 3 * h / (small ? 87 : 104)); planPicture(x, plan, 104, small ? 87 : 104); e.append(c); e.setAttribute('aria-label', o.title || W.LABEL.mine);
  if (!small) { const m = moods(plan), n = spare(plan, 2), d = el('div', '', ''); d.innerHTML = `<b></b><div class="figs">${WHO.map((q) => figure(q, m[q], 25)).join('')}</div><span class="p"></span>`; d.querySelector('b').textContent = o.title; d.querySelector('.p').innerHTML = n ? `${coinHTML(n, 13)} ` : ''; d.querySelector('.p').append(W.W257[n]); e.append(d); } if (o.top) e.style.top = `${o.top}px`; if (o.left) e.style.left = `${o.left}px`; e.classList.toggle('on', !!o.on); e.onclick = () => o.press(e); photos.push(e); lay.append(e); return e; }
let boardKey = ''; function board() { const key = JSON.stringify([G.free, G.film, G.plan, G.shown && [G.shown.kind, G.shown.i], !!G.ask?.res, G.walks.length, G.ask?.res?.plan]); if (key === boardKey) return; boardKey = key; photos.forEach((e) => e.remove()); photos = []; if (G.film || G.round < 2) return;
  const two = G.ask && G.ask.res; if (two || G.shown) photo('big', G.plan, { id: 'photo-mine', title: W.LABEL.mine, top: 27, on: !G.shown, press: (e) => look(null, e) }); if (two) photo('big', G.ask.res.plan, { id: 'photo-hers', title: W.LABEL.hers, top: 114, on: G.shown?.kind === 'hers', press: (e) => look({ kind: 'hers', plan: copy(G.ask.res.plan) }, e) });
  G.walks.slice(-4).forEach((w, j, a) => { const i = G.walks.length - a.length + j; photo('small', w.plan, { id: `photo-walk-${j + 1}`, left: 1050 + j * 52, on: !!(G.shown?.kind === 'walk' && G.shown.i === i), press: (e) => look({ kind: 'walk', i, plan: copy(w.plan) }, e) }); }); }
// a click on a photograph shows that plan solid on the table, with its moods and trails; the child's own plan waits in its photograph
function look(v, e) { if (!G.free || G.held || G.film) return; greta(null); sfx('paper'); const to = v ? v.plan : G.plan; if (same(to, cur()) && (!v || !G.shown || G.shown.kind === v.kind)) { if (!v) return; if (same(to, G.plan) && !G.shown && v.kind === 'walk') { if (G.walks[v.i]) pinList(G.walks[v.i]); return; } }
  act(); const r = e.getBoundingClientRect(); if (!same(to, cur())) found(DISCOVERIES, 'place.compare', { at: [r.left + r.width / 2, r.top + r.height / 2] }); G.shown = v; if (v?.kind === 'walk') { pinList(G.walks[v.i]); tellWalk(G.walks[v.i]); } else { if (!v && !G.ask?.res) says([W.W18]); G.list = null; right(); } ghosts(); lay2(cur()); trayNow(); if (G.step !== 'ghosts') setStep(v ? 'shown' : 'round-2'); }

// ---- Florence's band and the tray ---------------------------------------------------------------------------------------------------------------------------------
const still = (b) => { b.dataset.pressOwn = ''; b.dataset.press = 'quiet'; b.dataset.pressShine = 'no'; return b; }, button = (label, cls, id, fn) => { const b = btn(label, cls, () => { if (G.held) { putBack(); return; } if (performance.now() < G.guard) return; fn(); }); b.type = 'button'; b.dataset.id = id; return b; };
function trayNow() { const t = []; if (!G.free) return; const p = cur(), down = allDown(p), anyDown = IDS.some((id) => get(p, id));
  if (G.ask && G.ask.res) { setTray([button(W.B.keepMine, '', 'keep-mine', keepMine), button(W.B.use, '', 'use-hers', useHers)]); $('tray').classList.remove('faces'); return; }
  if (G.shown) { setTray([button(W.B.keepMine, '', 'keep-mine', keepMine), button(W.B.watch, 'sun', 'watch', walkNow)]); return; }
  if (G.round === 2 && anyDown) t.push(still(button(W.B.clear, 'small', 'clear', askClear)));
  if (G.round === 2 && down) { const last = G.walks[G.walks.length - 1], walked = last && same(last.plan, p), fine = walked && WHO.every((w) => last.moods[w] > 0); if (G.walks.length) t.push(button(W.B.ask, '', 'ask', askNow), button(W.B.keep, fine ? 'sun' : '', 'keep', keepPlan)); t.push(button(W.B.watch, walked ? '' : 'sun', 'watch', walkNow)); }
  setTray(t); }
const held = async (words, who) => { setTray([]); await sleep(0.5); /* the second half of a double click must not press the next "Next" */ if (who === 'greta') greta(words); const say = who === 'greta' ? () => {} : says; await hold([words], { say, tray: setTray, button: btn }); G.moveOn++; greta(null); G.guard = performance.now() + 600; };

// ---- dragging: a piece follows the pointer exactly; a drag and a click and then a click both work ------------------------------------------------------------------------
function adopt() { if (!G.shown) return; if (G.shown.kind === 'hers') G.used = 'mixed'; G.plan = copy(G.shown.plan); G.shown = null; }
const canPick = (e) => { if (!G.free || G.film || G.held) return null; const id = T.pieceAt(e, L(e)); if (G.dragOnly && id !== G.dragOnly) return null; if (!G.shown && G.ask?.res) { const p = T.plotAt(e), g = p && L(e)[1] < 474 && T.ghostAt(p); if (g && (g.full || !id || get(G.plan, id) === p || !get(G.plan, id))) { takeGhost(g); return null; } } return id; };
drag(canvas, { can: canPick,
  start(e, id) { act(); greta(null); if (G.ask && !G.ask.res) G.ask = null; adopt(); G.missed = null; G.held = { id, from: get(G.plan, id) }; document.body.classList.add('holding'); sfx('wood'); T.plan = G.plan; T.hold(id, e); T.lifts(id); G.list = null; right(); refresh(); move(e); },
  move(e) { if (!G.held) return; move(e); }, drop(e) { if (!G.held) return; const { id } = G.held, p = T.plotAt(e); G.drops++; const was = set(G.plan, id, null); if (!p) return putBack('off'); if (p === G.held.from) return putBack(); const c = canDrop(was, id, p, G.round); if (!c.ok) return putBack(c.why); place(id, p, e); } });
function move(e) { T.carry(e); const p = T.plotAt(e); T.lift(p && canDrop(set(G.plan, G.held.id, null), G.held.id, p, G.round).ok ? p : null); }
async function putBack(why) { const { id } = G.held; T.lift(null); G.held = null; document.body.classList.remove('holding'); sfx('cloth'); if (why === 'off' || why === 'soft' || why === 'bus') greta(W.MISS[why]); if (why === 'noSpare') { greta(W.W253[G.round]); H.tin.missing(PURSE[G.round].small, 'small'); } G.missed = why || null; await T.letGo(T.home(id), 0.32); if (G.held?.id === id) return; T.lifted = null; T.lifts(null); refresh(); trayNow(); if (why) G.last = why; }
async function place(id, p, e) { const from = G.held.from; G.held = null; document.body.classList.remove('holding'); T.lift(null); T.letGo(null); G.plan = set(G.plan, id, p); if (G.used && G.used !== 'mixed') G.used = G.used === 'florence' ? 'mixed' : G.used; T.lifted = null; T.show(G.plan); sfx('wood'); refresh();
  if (!from && !G.firstOf[G.round]) { G.firstOf[G.round] = 1; if (G.opened.size >= 2) found(DISCOVERIES, 'place.needs', { at: [e.clientX, e.clientY] }); } if (G.step === 'round-1' && !G.told254) { G.told254 = true; says([W.W18]); } if (G.round === 2) { ghosts(); if (!['ghosts'].includes(G.step)) { says([W.W18]); setStep(allDown() ? 'all-placed' : 'round-2'); } } trayNow(); keepTable(); G.onPlace?.(id, p); }
canvas.addEventListener('pointermove', (e) => { const id = G.held ? null : G.free && !G.film && T.pieceAt(e, L(e)), gh = !G.held && !G.shown && G.ask?.res && T.plotAt(e) && T.ghostAt(T.plotAt(e)); canvas.style.cursor = G.held ? 'grabbing' : (id && (!G.dragOnly || id === G.dragOnly)) ? 'grab' : gh ? 'pointer' : ''; });

// ---- Florence's plans ------------------------------------------------------------------------------------------------------------------------------------------------------------
function askNow() { act(); greta(null); G.ask = { who: null }; G.guard = performance.now() + 500; setStep('ask'); says([W.W28]); const face = (w) => { const b = button('', 'face', `ask-${w}`, () => choose(w)); b.innerHTML = figure(w, null, 54); b.setAttribute('aria-label', W.NAME[w]); return b; }, all = button('', 'face all', 'ask-all', () => choose('all')); all.innerHTML = `<svg viewBox="0 0 84 52" width="84" height="52" aria-hidden="true">${['tovi', 'wilf', 'halima', 'novak', 'amir'].map((w, i) => `<g transform="translate(${[0, 46, 14, 34, 24][i]} ${[2, 2, 0, 0, 8][i]}) scale(.95)">${figure(w, null, 46).replace(/^<svg[^>]*>|<\/svg>$/g, '')}</g>`).join('')}</svg>`; all.setAttribute('aria-label', 'everyone'); setTray([...WHO.map(face), all, still(button(W.B.keepMine, 'small', 'keep-mine', keepMine))]); $('tray').classList.add('faces'); refresh(); }
function choose(who) { act(); const plan = copy(G.plan), res = who === 'all' ? forAll(plan) : forOne(plan, who), n = res.moves.length, was = moods(plan); if (!G.asked.includes(who)) G.asked.push(who); G.guard = performance.now() + 500; sfx('pencil'); const others = WHO.filter((w) => w !== who && res.moods[w] !== was[w]);
  says([who === 'all' ? W.W31(res.spare) : W.W30(who, n, !others.length, res.spare)]); if (!n) { G.ask = null; setStep('round-2'); trayNow(); refresh(); return; } G.ask = { who, res, taken: 0 }; G.list = null; right(); setStep('ghosts'); ghosts(); trayNow(); refresh(); }
const left = () => (G.ask?.res ? G.ask.res.moves.filter((m) => get(G.plan, m.id) !== m.to) : []);
function ghosts() { T.ghosts(G.shown ? [] : left().map((m) => ({ ...m, from: get(G.plan, m.id) }))); }
// one move of Florence's. When the plot is still taken by a piece that she also moves, or needs a coin that another of her moves frees, those moves come with it
function takeGhost(g) { act(); let need = [g.id]; const legal = (ids) => { let q = G.plan; for (const id of ids) q = set(q, id, null); for (const id of ids) { const to = G.ask.res.moves.find((m) => m.id === id).to; if (!canDrop(q, id, to, 2).ok) return { ok: false, to }; q = set(q, id, to); } return { ok: true, q }; }; let r = legal(need); while (!r.ok) { const rest = left().filter((m) => !need.includes(m.id)), next = rest.find((m) => get(G.plan, m.id) === r.to) || rest.find((m) => SLOPE.includes(get(G.plan, m.id))) || rest[0]; if (!next) return; need = [...need, next.id]; r = legal(need); }
  G.plan = r.q; G.used = 'mixed'; G.ask.taken++; sfx('wood'); T.show(G.plan); if (!left().length) { G.ask = null; setStep('round-2'); } ghosts(); refresh(); trayNow(); keepTable(); }
function keepMine() { act(); G.ask = null; G.shown = null; G.guard = performance.now() + 500; ghosts(); setStep('round-2'); says([W.W18]); G.list = null; right(); lay2(G.plan); trayNow(); }
function useHers() { act(); G.plan = copy(G.ask.res.plan); G.used = G.ask.taken || G.used === 'mixed' ? 'mixed' : 'florence'; G.ask = null; G.shown = null; G.guard = performance.now() + 500; ghosts(); setStep('round-2'); says([W.W18]); lay2(G.plan); trayNow(); keepTable(); }

// ---- "Clear the table" asks once -----------------------------------------------------------------------------------------------------------------------------------------------------------
function askClear() { setStep('clear'); G.guard = performance.now() + 500; G.free = false; tabs(); says([W.W29]); const back = () => { G.free = true; G.guard = performance.now() + 500; setStep('round-2'); says([W.W18]); trayNow(); refresh(); };
  const t = [btn(W.B.yes, 'small', () => { if (performance.now() < G.guard) return; act(); G.plan = empty(); G.list = null; right(); T.deal(IDS); back(); lay2(G.plan); trayNow(); keepTable(); }), btn(W.B.no, 'small', () => { if (performance.now() >= G.guard) back(); })]; t[0].dataset.id = 'clear-yes'; t[1].dataset.id = 'clear-no'; setTray(t); }

// ---- the morning walk ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
const PAUSE = '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M6 4h4.500v16H6zM13.500 4H18v16h-4.500z" fill="currentColor"/></svg>', PLAY = '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M6 3.500l14 8.500-14 8.500z" fill="currentColor"/></svg>';
function pauseTray(set2) { let on = false; const from = performance.now() + 600; const b = still(btn('', 'pause', () => { if (performance.now() < from) return; on = !on; set2(on); draw(); })), draw = () => { b.innerHTML = `${on ? PLAY : PAUSE}<span>${W.B.pause}</span>`; }; b.dataset.id = 'pause'; draw(); setTray([b]); }
async function walkNow() { if (!allDown()) return; act(); greta(null); adopt(); G.ask = null; ghosts(); G.free = false; G.film = true; G.card = null; G.list = null; right(); setStep('walk'); says([W.W18]); T.show(G.plan); await T.settled(); refresh(); stand(none); pauseTray((v) => T.pause(v)); await T.walk(G.plan, G.walks.length ? 5 : 10); setTray([]); walked(true); }
const tellWalk = (R, again) => { const v = Object.values(R.moods); says([W.W37[`${v.filter((x) => x === 2).length} ${v.filter((x) => x === 0).length}`], again ? W.W38 : null]); };
async function walked(slow) { const R = resultOf(G.plan), before = G.walks[G.walks.length - 1], again = !!before; G.film = false; G.walks.push(R); if (!G.first) G.first = letters(R.moods); stand(R.moods); T.draw(); save('place', fieldNow(R.moods)); keepTable(); setStep('result');
  tellWalk(R, again); if (slow) await sleep(0.7); await pinList(R, slow); G.free = true; G.guard = performance.now() + 300; trayNow(); refresh();
  if (again && WHO.some((w) => R.moods[w] > before.moods[w]) && WHO.every((w) => R.moods[w] >= before.moods[w])) found(DISCOVERIES, 'place.improve', { at: page([1140, 400]) }); setStep('result-ready'); }

// ---- "Keep this plan" and the hand-over ----------------------------------------------------------------------------------------------------------------------------------------------------------------------
async function keepPlan() { act(); greta(null); G.free = false; tabs(); const m = moods(G.plan), sad = WHO.filter((w) => m[w] === 0); save('place', fieldNow(m)); keepTable(); if (sad.length) { setStep('keep-unhappy'); await held(W.W39(sad)); } await over(); }
async function over(rec = null, from = 'painting') { const place = rec || fieldNow(moods(G.plan)); bedOn?.stop?.(); toys?.stop(); greta(null); paperEl?.remove(); photos.forEach((e) => e.remove()); svg.remove(); lab.remove(); for (const w of WHO) tabEl[w].remove(); G.film = true;
  await handover({ rec: { place }, from, setStep, say: says, pauseTray, setTray, sleep, bubble: (t) => { gb?.remove(); gb = null; if (t) { gb = el('div', 'greta', 'out'); gb.textContent = t; lay.append(gb); } }, held: async () => { setTray([]); await sleep(0.5); await hold([], { say: () => {}, tray: setTray, button: btn }); G.moveOn++; } });
  if (!AT) finish(1); setStep('end'); G.done = true; try { if (parent !== window) parent.postMessage({ planners: 'end', part: 'place' }, '*'); } catch (e) { /* played alone */ } }

// ---- the three pages ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
const nextMark = el('i', 'nx', 'next'); nextMark.dataset.pressable = ''; Object.assign(nextMark.style, { pointerEvents: 'none', borderRadius: '10px', transform: 'translate(-50%, -50%)' });
function example() { const at = G.plan.wilf || 'B3', two = PLOTS.filter((p) => p !== at && trail({ wilf: at, shop: p }, 'wilf')[0].plots.length === 2)[0]; T.sample = { wilf: at, shop: two }; G.sample = { ...none, wilf: 2 }; refresh(); }
async function told() { const wilfPx = () => { const [x, y] = page(T.trayPx('wilf')); return { x, y }; }, plotPx = (p) => { const [x, y] = page(V.px(H.spot(p))); return { x, y }; };
  await pages([
    { say: [W.W15], show() { setStep('told-1'); point(() => { const [x, y] = page([612, 324]); return { x, y, w: 700 * K, h: 330 * K }; }); }, hide() { point(null); } },
    { say: [W.W16], show() { setStep('told-2'); G.free = true; G.dragOnly = 'wilf'; tabs(); for (const w of WHO) tabEl[w].hidden = true; const [x, y] = T.trayPx('wilf'); Object.assign(nextMark.style, { left: `${x}px`, top: '528px', width: '84px', height: '72px' }); if (!G.plan.wilf) lay.append(nextMark); G.onPlace = () => nextMark.remove(); }, hide() { G.free = false; G.dragOnly = null; nextMark.remove(); G.onPlace = null; if (G.held) putBack(); },
      tryIt: { ready: () => !!G.plan.wilf && !G.held, showMe: async () => { nextMark.remove(); const e = (a) => ({ clientX: a.x, clientY: a.y }); G.free = false; let run = true; await ghost([{ at: wilfPx, press: true, hold: 200, then: () => { G.held = { id: 'wilf', from: null }; T.plan = G.plan; T.hold('wilf', e(wilfPx())); T.lifts('wilf'); const a = wilfPx(), z = plotPx('B3'); tw(0.9 * SPEED, (k) => { if (run) move(e({ x: a.x + (z.x - a.x) * k, y: a.y + (z.y - a.y) * k })); }); } }, { at: () => plotPx('B3'), ms: 900, press: true, then: () => { run = false; place('wilf', 'B3', e(plotPx('B3'))); } }]); G.free = true; } } },
    { say: [W.W17], show() { setStep('told-3'); example(); }, hide() { T.sample = null; G.sample = null; refresh(); } },
  ], { say: says, tray: setTray, button: btn, seen: 'planners.place.told' }); }

// ---- the order of the level -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
const placed = (n) => new Promise((r) => { const go = () => { if (ROUND1.every((id) => get(G.plan, id))) { G.onPlace = null; r(); return true; } return false; }; if (!go()) G.onPlace = () => go(); });
async function round1() { G.free = true; setStep('round-1'); says([W.W254]); trayNow(); refresh(); await placed(); await T.settled(); await sleep(1.6); while (G.held) await sleep(0.1); }
async function gretaTips(show = true) { G.free = false; tabs(); setStep('greta'); const rest = IDS.filter((id) => !ROUND1.includes(id)); G.round = T.round = 2; T.deal(rest, show); T.show(G.plan, { now: true }); const t = purse(G.plan, 2); if (show) { H.tin.set(t.large - 9, t.small - 1); H.people.greta.wave(2); const from = H.people.greta.root.position, make = (n, dx) => Array.from({ length: n }, (_, i) => { const d = coinDisc(0.055); d.position.set(from.x + 0.3 + dx + (i % 3) * 0.12, from.y + 1.5, from.z + 0.5); s.scene.add(d); return d; }); await sleep(0.5); sfx('coinLow'); await Promise.all([H.tin.back(make(9, 0), 'large'), H.tin.back(make(1, 0.4), 'small')]); sfx('coinLow'); } refresh(); }
async function gretaSays(from = 0) { says([W.W18]); if (from < 1) await held(W.W19, 'greta'); setStep('greta-coins'); await held(W.W255[Math.max(1, spare(G.plan, 2))], 'greta'); }
function round2() { G.free = true; G.guard = performance.now() + 600; setStep(allDown() ? 'all-placed' : 'round-2'); says([W.W18]); trayNow(); refresh(); keepTable(); }

const toys = makeAlive(s, H.things.filter((t) => t.kind !== 'building'), { busy: () => G.film || !!G.held || document.body.classList.contains('holding') });
{ const old = s.tick; s.tick = (t, dt) => { old?.(t, dt); H.tick(t, dt); T.tick(); }; }
setScene(s); start(); glass(DISCOVERIES, { slip: 'top' });
// what the check scripts read: where each thing is on the screen. They press with the mouse; nothing here presses anything
window.yard = { get step() { return G.step; }, get G() { return G; }, T, coins: () => T.coinCheck(), tinLabel: () => H.tin.total(), targets() { const o = { buttons: {}, pieces: {}, plots: {}, ghosts: {}, people: {} }, r = (e) => { const q = e.getBoundingClientRect(); return [q.left + q.width / 2, q.top + q.height / 2, q.width, q.height]; }; for (const e of document.querySelectorAll('[data-id], [data-instruct]')) if (e.offsetParent !== null && !e.hidden) o.buttons[e.dataset.id || `instruct-${e.dataset.instruct}`] = r(e); for (const id of T.inTray()) o.pieces[id] = page(T.trayPx(id)); for (const id of IDS) { const p = !T.lifted && get(T.plan, id); if (p) { const [x, y, z] = H.spot(p); o.pieces[id] = page(V.px([x - 0.05, y + 0.18, z + 0.2])); } } for (const p of [...PLOTS, 'A1', 'A2', 'B1', 'C2']) o.plots[p] = page(V.px(H.spot(p))); for (const g of T.ghostList()) o.ghosts[g.id] = page(V.px(H.spot(g.to))); for (const [k, P] of Object.entries(H.people)) { const q = P.head.getWorldPosition(P.root.position.clone()); o.people[k] = page(V.px([q.x, q.y + 0.2, q.z])); } return o; }, film: () => T.filmAt() || filmAt(), handAt: () => { const p = T.handPx(); return p && page(p); }, moods: () => moods(cur()), dots: () => T.dots, record, toys: () => toys.list.map((t) => { const q = t.obj.getWorldPosition(t.obj.position.clone()); let v = 0; (t.p?.root || t.obj).traverse((o) => { v += o.rotation.x + o.rotation.y * 1.3 + o.rotation.z * 1.7 + o.position.y + o.scale.z; }); return { kind: t.kind, at: page(V.px([q.x, q.y + 0.12, q.z])), v }; }) };

// ---- the names for ?at=, each opened alone ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
const ONE = { ...empty(), wilf: 'C3', doctor: 'D2', shop: 'D3' }, FULL = { shop: 'D3', school: 'B3', doctor: 'D2', wilf: 'C3', novak: 'A3', halima: 'B2', tovi: 'C4', plain: ['D4', 'E3', 'E2'] }, POOR = { shop: 'B4', school: 'C4', doctor: 'A4', wilf: 'E4', novak: 'D4', halima: 'E3', tovi: 'A3', plain: ['B3', 'D3', 'E2'] };
const setTable = (plan, round) => { G.plan = copy(plan); G.round = T.round = round; T.deal(round === 1 ? ROUND1 : allDown(plan) || IDS.filter((id) => !get(plan, id)).length > 7 ? IDS : IDS.filter((id) => !ROUND1.includes(id) || !get(plan, id))); T.show(G.plan, { now: true }); refresh(); };
const FAKE = (e) => { const [x, y] = page(e); return { clientX: x, clientY: y }; };
const ATS = {
  'round-1': async () => { setTable({ ...empty(), wilf: 'C3' }, 1); G.free = true; setStep('round-1'); says([W.W254]); refresh(); await placed(); },
  greta: async () => { setTable(ONE, 1); await gretaTips(true); await gretaSays(); round2(); }, 'greta-coins': async () => { setTable(ONE, 2); await gretaSays(1); round2(); },
  'slope-paid': () => { setTable({ ...ONE, doctor: 'C1' }, 2); round2(); }, 'slope-refused': async () => { setTable({ ...ONE, doctor: 'C1', school: 'E1' }, 2); round2(); await sleep(0.5); G.held = { id: 'novak', from: null }; T.hold('novak', FAKE(V.px(H.spot('D1')))); T.lifts('novak'); await sleep(0.4); putBack('noSpare'); },
  'card-wilf': () => { setTable(ONE, 2); round2(); openCard('wilf'); }, 'card-halima': () => { setTable(ONE, 2); round2(); openCard('halima'); }, 'all-placed': () => { setTable(FULL, 2); round2(); }, walk: () => { setTable(FULL, 2); round2(); walkNow(); },
  result: async () => { setTable(FULL, 2); await walked(false); }, ask: async () => { setTable(FULL, 2); await walked(false); askNow(); }, 'ghost-one': async () => { setTable(FULL, 2); await walked(false); askNow(); choose('halima'); }, 'ghost-all': async () => { setTable(POOR, 2); await walked(false); askNow(); choose('all'); },
  board: async () => { setTable(POOR, 2); await walked(false); askNow(); choose('all'); G.shown = { kind: 'hers', plan: copy(G.ask.res.plan) }; ghosts(); lay2(cur()); trayNow(); }, 'second-walk': async () => { setTable(FULL, 2); await walked(false); G.plan = set(G.plan, 'halima', 'C1'); setTable(G.plan, 2); await walked(false); },
  'keep-unhappy': async () => { setTable(POOR, 2); await walked(false); await keepPlan(); }, painting: () => over((RECORDS[QS.get('rec')] || RECORDS.one).place), gate: () => over((RECORDS[QS.get('rec')] || RECORDS.one).place, 'gate') };
async function main() {
  if (ATS[AT]) { window.ready = true; await ATS[AT](); return; }
  const rec = record(), left0 = !AT && rec.placeTable; T.deal(ROUND1); if (left0) { G.asked = left0.asked || []; G.used = left0.used; G.first = left0.first; G.walks = (left0.walks || []).map(resultOf); setTable(left0.plan, left0.round); if (left0.round === 2) T.deal(IDS.filter((id) => !ROUND1.includes(id) || !get(G.plan, id)).length > 7 ? IDS : IDS.filter((id) => !ROUND1.includes(id) || !get(G.plan, id))); } else T.show(G.plan, { now: true });
  G.used ??= 'mine'; const skip = { 'told-2': 1, 'told-3': 2 }[AT] || 0; if (skip === 2) setTable({ ...empty(), wilf: 'C3' }, 1); refresh(); if (!AT) showTitle(view, W.LABEL.game, W.LABEL.level, 3000); window.ready = true; const P = told(); for (let i = 0; i < skip; i++) { await sleep(0.3); document.querySelector('.ins-next')?.click(); } await P; G.told = true;
  if (G.round === 1) { await round1(); await gretaTips(); await gretaSays(); } round2(); }
main();
