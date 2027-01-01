// Frankenstein Builder, level 3 of Impossible Inventions (levels/3-frankenstein-builder/BRIEF.md), built on the shared yard (../../yard/) and the level kit.
// The child drags parts from the pegboard onto the build stand (or clicks a part and then its place), watches the weight dial, opens the small tags
// where parts join, pulls the cord to try the invention as a chalk drawing on the board, and names it with two reels. Every sentence comes from the
// brief or ../../WORDS-WRITTEN.md; sentences still missing are in ../../game/NEW-WORDS.md and their places use the nearest written sentence.
import { btn, says, setTray, setPlace } from '../../../level-kit/shell.js';
import { setScene, start, QS, tw, wait, view } from '../../../level-kit/stage.js';
// the engagement pieces (docs/redesign/engagement/BUILD-PLAN.md, section 2.8: II-1, II-6 and the music)
import { carryDom } from '../../../engage/carry.js';
import { pull as handPull } from '../../../engage/hand.js';
import { burstDom } from '../../../engage/burst.js';
import { sfx } from '../../../engage/sound.js';
import { heldBreath, bright } from '../../yard/tune.js';
import { pages, point, ghost } from '../../../instruct/instruct.js';
import { glass, found } from '../../../discovery/discovery.js';
import { cornerButton } from '../../../pressable/pressable.js';
import { DISCOVERIES } from '../../yard/discoveries.js';
import { speakable } from '../../../explorer/speak.js';
import * as record from '../../yard/record.js';
import { alive } from '../../yard/alive.js';
import { clickLevel } from '../../yard/click.js';
import { sound, ambience, partSound } from '../../yard/yard-sound.js';
import { IDEAS } from '../../yard/popper.js';
import { PARTS, facts } from '../../yard/judge.js';
import { briefCard } from '../../yard/brief-card.js';
import { makeWorld, toView } from './scene.js';
import { chalk } from './chalk.js';
import { drawStamp } from '../../yard/parts.js';
import { COL } from '../../yard/mats.js';
import { shot as miniShot, inventionWith } from '../6-prize-giving/mini.js';

const PART = '3-frankenstein-builder', AT = QS.get('at'), NEXT = QS.get('next'), FRAMED = window.parent !== window;
setPlace({ number: 8, town: 'Impossible Inventions', level: 'Frankenstein Builder', label: '' });

// ---- the words: the brief's own, and WORDS-WRITTEN.md items 6 and 41 --------------------------------------------------------------------------
const W = {
  nan1: 'This weighs just what Pickle weighs. Nine. He is heavier than he looks.',
  open1: 'These are the parts you kept.',
  open2: 'Build one invention from them: a way up, a seat and up to three extras.',
  open3: 'Drag a part to the stand. Or click the part and then click where it goes.',
  open4: 'The dial shows the weight of Pickle, the seat and the extras together. The copper peg shows how much the way up can carry.',
  pullNow: 'Now pull the cord by the chalkboard to try your invention on paper.',
  seatGoes: 'A seat goes in the cradle in the middle.',
  double: 'This time it plays at double speed.',
  clean: 'The chalkboard shows nothing in the way. Chalk cannot tell us everything. The Crash Dome can.',
  inWay: (n, list) => `The chalkboard shows ${n} ${n === 1 ? 'thing' : 'things'} in the way: ${list}. Change a part and pull the cord again.`,
  still: (n) => `The chalkboard still shows ${n} ${n === 1 ? 'thing' : 'things'} in the way. You can change ${n === 1 ? 'it' : 'them'} here, or find out more in the Crash Dome.`,
  juHeavy: 'Too heavy! Something has to come off. You cannot have everything.', juHoist: 'It is so slow. Rockets would do it in one second.', juClean: 'Huh. A bit of this and a bit of that, and it works. On paper.',
  nameBtn: 'Name my invention', nameSay: 'Popper named its ideas. This one is yours. Turn the reels to name it.', wheel: 'Wheel it to the Crash Dome',
  nanEnd: 'Not with my Pickle in it yet. Gus has a tin one.', end: (nm, list) => `${nm} has ${list}. Popper never made this. You did.`,
  map: 'Go to the yard map', yardMap: 'Yard map', fetch: 'Fetch more parts from the tent', wayUp: 'Way up', seat: 'Seat', extra: 'Extra', tryN: (n) => `Try ${n}`,
  weight: (w) => `Weight ${w}.`, carry: (w, way, c) => `Weight ${w}. ${way} can carry ${c}.`,
  lifts: 'Can it lift him?', fits: 'Does he fit?', where: 'Where does it go?',   /* WORDS-WRITTEN.md, Proud test round 1, Part 3 item D */ bucket: 'The bucket is too small for a long dog.', noSeat: 'There is nothing for him to ride in.', fitsIn: (s) => `He fits in ${s}.`,
  beside: 'It goes up beside the stairs.', onStairs: 'It goes up on the stairs.', sparkles: 'It sparkles.', noSparkle: 'It has no sparkle.', fast: 'It is fast.', slow: (w) => `${w} is slow.`,
  box: 'Not tested yet: bumps, noise and wriggling. Chalk cannot tell us those.',
  reels: [['Sausage', 'Pickle', 'Wonder', 'Sky', 'Loft'], ['Lift', 'Hoist', 'Express', 'Wagon', 'Whizzer']],
};
const nm = (id) => PARTS[id].name, low = (s) => s.charAt(0).toLowerCase() + s.slice(1);
const PLURAL = new Set(['rockets']);
// the sentence on the card of a tag between two parts (BRIEF.md, "How parts get on with one another"); forms the brief does not give are in game/NEW-WORDS.md
function tagWords(kind, inv) { const way = inv.wayUp, s = inv.seat;
  if (kind === 'join') { if (way === 'crawler' || way === 'carpet') return 'The seat rides up on the stairs themselves.';
    const carry = PARTS[way].carry, load = 9 + PARTS[s].weight; if (load <= carry) return `${nm(way)} can carry ${low(nm(s))} and Pickle.`;
    return s === 'tub' ? `The tin tub is heavy. With Pickle in it, it is more than ${low(nm(way))} can carry.` : `With Pickle in it, it is more than ${low(nm(way))} can carry.`; }
  if (kind === 'cushion') return `The cushion makes ${low(nm(s))} softer.`;
  if (kind === 'strap') { if (s === 'basket') return 'The strap keeps a dog in the basket.'; if (s === 'hammock') return 'The strap keeps a dog in the hammock.'; if (s === 'bucket') return 'The strap is too short to help. The bucket is too small for a long dog.';
    return `${nm(s)} already keeps a dog in. The strap adds nothing.`; }
  return { bell: 'The bell rings every time the invention moves.', horn: 'The horn honks when it sets off.', glitter: 'The glitter trail weighs a little and leaves sparkles behind.' }[kind] || ''; }

// ---- the state of the level ---------------------------------------------------------------------------------------------------------------
const brief = record.get('brief'), storm = record.get('storm'), mark = record.get('mark');
const PLACES = ['way', 'seat', 'x0', 'x1', 'x2'], KIND_OF = { way: 'way', seat: 'seat', x0: 'extra', x1: 'extra', x2: 'extra' };
const ST = { step: 'open', fit: { way: null, seat: null, x0: null, x1: null, x2: null }, held: null, drag: null, busy: false, changed: true, tries: [], crossed: new Set(), first: null,
  juno: new Set(), tagOpen: null, compare: null, name: [0, 0], named: false, done: false, childFits: 0, trying: false, heavy: false, wasHeavy: false, rail: (storm.rail || []).slice(0, 8) };
const C = { moveOn: 0, decisions: 0, pagePresses: 0, longestWait: 0, firstAction: null, t0: performance.now() };
const inv = () => ({ wayUp: ST.fit.way, seat: ST.fit.seat, extras: ['x0', 'x1', 'x2'].map((k) => ST.fit[k]).filter(Boolean) });
const placeOf = (id) => PLACES.find((p) => ST.fit[p] === id) || null;
window.fair = { get step() { return ST.step; }, record: () => record.read(), counts: C, targets: {}, state: ST, part: PART, inv };

// ---- the world ------------------------------------------------------------------------------------------------------------------------------
const Wd = makeWorld({ paint: mark.paint, stamp: mark.stamp });
setScene(Wd.s); start();
const life = alive(Wd.yard, { busy: () => !!ST.drag || ST.busy });
window.fair.boxes = () => Wd.measure();
const layer = document.createElement('div'); layer.id = 'ii'; view.append(layer);
const el = (tag, cls, html = '') => { const e = document.createElement(tag); if (cls) e.className = cls; if (html) e.innerHTML = html; return e; };
if (!FRAMED) cornerButton({ into: view, icon: 'map', says: W.yardMap, label: W.yardMap, buttonClass: 'btn sun', map: () => { location.href = '../../game/index.html'; } });
// Florence's discovery glass in her band; the slip rises at the lower right, over Nan Dot's stool and Pickle, who cannot be pressed
glass(DISCOVERIES, { slip: 'right' });

// ---- Florence's words, and the speech bubbles of Juno and Nan Dot -----------------------------------------------------------------------------
let floNow = [];
const flo = (lines) => { floNow = [].concat(lines).filter(Boolean); says(floNow); };
let bub = null, bubAt = 0, bubWho = null;
function bubble(who, text) { closeBubble(); bub = el('div', 'ii-bub'); bub.textContent = text; layer.append(bub); bubAt = performance.now(); bubWho = who; placeBubble(); }
function closeBubble() { if (bub) bub.remove(); bub = null; bubWho = null; }
function placeBubble() { if (!bub) return; if (bubWho === 'juno' && bub.classList.contains('juno')) { bub.classList.remove('side', 'juno'); bub.style.maxWidth = ''; }
  const [x, y] = toView(bubWho === 'nan' ? Wd.anchors.nanHead() : Wd.anchors.junoHead()), w = bub.offsetWidth, h = bub.offsetHeight;
  // Juno's bubble stands to the left of the dial, so that it never hides the weight; Nan Dot's is above her head
  // PROUD-PLAN round 2 item 3: Nan Dot's bubble opens to the right of her head, its tail on its left side, never over the brief card or the chalkboard
  if (bubWho === 'nan') { const sc = view.clientHeight / 520, hp = Wd.wpos(Wd.F.nanDot.head), r = hp.clone(), tp = hp.clone(); r.x += 0.28; r.y += 0.25; tp.y += 0.55;
    const [rx] = toView(r), [, ty] = toView(tp), tabsLow = tabsBox.offsetTop + tabsBox.offsetHeight + 10 * sc;
    const left = Math.min(view.clientWidth - w - 8, rx + 28 * sc), top = Math.max(ty, tabsLow); bub.classList.add('side'); bub.style.left = `${left}px`; bub.style.top = `${top}px`; return; }
  const left = bubWho === 'juno' ? Math.max(8, Math.min(dial.offsetLeft, dialLine.offsetLeft) - w - 6) : Math.max(8, Math.min(view.clientWidth - w - 8, x - w / 2)), top = Math.max(6, y - h - 12);
  // final-check repair (17 Dec 2026): where Juno's bubble would lie over the brief card's rules, it opens to the right of her head instead, as Nan Dot's does,
  // in the first free place it finds that touches neither the card, the dial and its line, nor any ring; it narrows a little if it must
  const vr = view.getBoundingClientRect(), box = (e) => { const q = e.getBoundingClientRect(); return [q.left - vr.left, q.top - vr.top, q.right - vr.left, q.bottom - vr.top]; }, cb = box(card.el);
  const meets = (a, c) => a[0] < c[2] + 2 && a[2] > c[0] - 2 && a[1] < c[3] + 2 && a[3] > c[1] - 2;
  if (bubWho === 'juno' && meets([left, top, left + w, top + h], cb)) { bub.classList.add('side', 'juno');
    const things = [cb, ...[dial, dialLine, ...layer.querySelectorAll('.ii-ring, .ii-tag, .ii-plab, .ii-plbl')].filter((e) => e.offsetParent && getComputedStyle(e).visibility !== 'hidden').map(box)], l0 = x + 34;
    for (let mw = 270; mw >= 150; mw -= 10) for (let l2 = l0; l2 <= l0 + 120; l2 += 6) { bub.style.maxWidth = `${mw}px`; const w2 = bub.offsetWidth, h2 = bub.offsetHeight; if (l2 + w2 > view.clientWidth - 8) continue;
      const mid = y - h2 / 2, tops = [...things.flatMap((c) => [c[3] + 3, c[1] - h2 - 3])]; for (let d = 0; d <= 140; d += 4) tops.push(mid - d, mid + d);
      for (const t2 of tops.filter((t) => Math.abs(t - mid) <= 140).sort((a, b) => Math.abs(a - mid) - Math.abs(b - mid))) { if (t2 < 6 || t2 + h2 > view.clientHeight - 6) continue; const r = [l2, t2, l2 + w2, t2 + h2];
        if (!things.some((c) => meets(r, c))) { bub.style.left = `${l2}px`; bub.style.top = `${t2}px`; return; } } }
    bub.classList.remove('side', 'juno'); bub.style.maxWidth = ''; }
  bub.classList.remove('side', 'juno'); bub.style.left = `${left}px`; bub.style.top = `${top}px`; bub.style.setProperty('--tail', `${Math.max(16, Math.min(w - 16, x - left))}px`); }
const remark = (key, text) => { if (ST.juno.has(key)) return; ST.juno.add(key); bubble('juno', text); };
// a remark stays until the child's next press on anything; the first press starts the shed's sounds
document.addEventListener('pointerdown', (e) => { if (e.button !== 0) return; if (C.firstAction === null) { C.firstAction = (performance.now() - C.t0) / 1000; ambience('shed'); }
  if (performance.now() - bubAt > 150 && !document.body.dataset.instruct) closeBubble(); if (ST.tagOpen && !e.target.closest('.ii-tag, .ii-card')) closeTag(); if (ST.compare && !e.target.closest('.ii-trytab, .ii-slate')) closeCompare(); }, true);
document.addEventListener('click', (e) => { if (e.target.closest && e.target.closest('[data-instruct]')) C.pagePresses++; }, true);

// ---- the brief card at the top left, below the round map button ------------------------------------------------------------------------------
const card = briefCard(layer, brief, { paint: mark.paint, width: 300 }); card.el.classList.add('ii-hung');

// ---- the pegboard: a yellow plate for each part on the rail, with its name under it, in two rows of four; "Fetch more parts" at its top ---------------
const PICS = Wd.partPictures(ST.rail.length ? ST.rail : record.READY.storm.rail);
const plates = {};
for (const id of ST.rail) { const b = el('button', 'ii-plate'); b.dataset.part = id; b.setAttribute('aria-label', nm(id)); b.innerHTML = `<i class="hook"></i><img alt="" draggable="false" src="${PICS[id]}">`;
  const lab = el('div', 'ii-told ii-plab'); lab.textContent = nm(id); layer.append(b, lab); plates[id] = { b, lab }; b.addEventListener('pointerdown', (e) => downOnPlate(e, id)); }
const fetchBtn = el('button', 'ii-fetch'); fetchBtn.textContent = W.fetch; fetchBtn.onclick = () => fetchMore(); layer.append(fetchBtn);

// ---- the stand: rings round the places, the labels "Way up", "Seat" and "Extra", the tags, the dial and its line --------------------------------
const rings = {}; for (const p of PLACES) { const r = el('button', `ii-ring${p === 'way' || p === 'seat' ? '' : ' small'}`); r.dataset.place = p; r.setAttribute('aria-label', p === 'way' ? W.wayUp : p === 'seat' ? W.seat : W.extra);
  r.onclick = () => clickPlace(p); layer.append(r); rings[p] = r; }
const labs = { way: el('div', 'ii-told ii-plbl'), seat: el('div', 'ii-told ii-plbl'), x0: el('div', 'ii-told ii-plbl'), x1: el('div', 'ii-told ii-plbl'), x2: el('div', 'ii-told ii-plbl') };
labs.way.textContent = W.wayUp; labs.seat.textContent = W.seat; for (const k of ['x0', 'x1', 'x2']) labs[k].textContent = W.extra; for (const l of Object.values(labs)) layer.append(l);
const tags = {}; const tagFor = (k) => { if (tags[k]) return tags[k]; const t = el('button', 'ii-tag', '<span>?</span>'); t.dataset.tag = k; t.setAttribute('aria-label', '?'); t.onclick = () => openTag(k); layer.append(t); tags[k] = t; return t; };
const dial = el('div', 'ii-dial'); dial.innerHTML = `<svg viewBox="0 0 120 120" aria-hidden="true"><defs><radialGradient id="dg" cx="50%" cy="40%" r="60%"><stop offset="0" stop-color="#fffaf0"/><stop offset="1" stop-color="#e9dcc2"/></radialGradient>
  <linearGradient id="br" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e8b27c"/><stop offset=".5" stop-color="#a8602e"/><stop offset="1" stop-color="#d89a62"/></linearGradient></defs>
  <circle cx="60" cy="60" r="57" fill="url(#br)"/><circle cx="60" cy="60" r="49" fill="url(#dg)"/><g class="ticks"></g><g class="peg"><circle r="6.5" fill="#c0703f" stroke="#6e3a1a" stroke-width="2"/></g>
  <rect x="42" y="74" width="36" height="20" rx="3" fill="#26355e"/><text class="fig" x="60" y="89" text-anchor="middle">9</text>
  <g class="needle"><path d="M60 60 L57 58 L60 18 L63 58 Z" fill="#c8343a"/><circle cx="60" cy="60" r="6" fill="#3a3f4a"/></g></svg>`;
layer.append(dial); life.label(dial);
const MAXW = 32, ang = (w) => -135 + 270 * Math.min(1, w / MAXW);
{ const g = dial.querySelector('.ticks'); for (let w = 0; w <= MAXW; w += 2) { const a = (ang(w) - 90) * Math.PI / 180, r0 = w % 8 === 0 ? 38 : 42; const l = document.createElementNS('http://www.w3.org/2000/svg', 'line');
  l.setAttribute('x1', 60 + Math.cos(a) * r0); l.setAttribute('y1', 60 + Math.sin(a) * r0); l.setAttribute('x2', 60 + Math.cos(a) * 47); l.setAttribute('y2', 60 + Math.sin(a) * 47); l.setAttribute('stroke', '#3a3f4a'); l.setAttribute('stroke-width', w % 8 === 0 ? 2.4 : 1.2); g.append(l); } }
const dialLine = el('div', 'ii-told ii-dline'); layer.append(dialLine); life.label(dialLine);
let needle = 9;

// ---- the chalkboard: the canvas laid over the slate, the cord's handle, and the rail of earlier tries under it --------------------------------
const board = el('canvas', 'ii-chalk'); layer.append(board); const CH = chalk(board); CH.idle();
const cordBtn = el('button', 'ii-cord'); cordBtn.setAttribute('aria-label', 'cord'); layer.append(cordBtn);
const tabsBox = el('div', 'ii-tabs'); layer.append(tabsBox);
const dragImg = el('img', 'ii-drag'); dragImg.hidden = true; layer.append(dragImg);
const dashSvg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); dashSvg.setAttribute('class', 'ii-dash'); dashSvg.innerHTML = '<line stroke="#fff" stroke-width="3" stroke-dasharray="8 7" stroke-linecap="round"/>'; layer.append(dashSvg);

// BUILD-PLAN II-6: the cord is pulled down by its handle. A plain click pulls it by itself; a press of the keyboard does the same. After each pull a fresh hand waits
let cordHand = null;
function armCord() { if (cordHand) cordHand.stop(); const end = (i) => () => pageXY(Wd.cordEnds()[i]);
  cordHand = handPull({ view: cordBtn, hit: () => !ST.busy && shown(cordBtn) && !document.body.dataset.instruct, from: end(0), to: end(1), enough: 0.5, autoSec: 0.25, next: () => nextThing() === cordBtn,
    onHint: (k) => Wd.setCord(k), onProgress: (k, i) => Wd.setCord(k, i.shake[0]), onDone: () => { armCord(); if (ST.busy || ST.step === 'end') { Wd.setCord(0); return; } pullCord({ pulled: true }); } }); }
cordBtn.onclick = (e) => { if (!e.detail) cordHand.auto(); };
// the part that is carried moves on with every picture
let carry = null; Wd.ticks.push((t, dt) => { if (carry) carry.tick(dt); });

// ---- placing everything over the picture, every frame -----------------------------------------------------------------------------------------------
const mid = (e) => { const r = e.getBoundingClientRect(); return r.width ? [Math.round(r.left + r.width / 2), Math.round(r.top + r.height / 2)] : null; };
const vis = (e, on) => { e.style.visibility = on ? '' : 'hidden'; };
const shown = (e) => e.style.visibility !== 'hidden' && !e.hidden && e.isConnected;
const pageXY = ([x, y]) => { const r = view.getBoundingClientRect(); return [x + r.left, y + r.top]; };
let placeXY = {};
function place() {
  const Wv = view.clientWidth, Hv = view.clientHeight, sc = Hv / 520, rolling = ST.step === 'end';
  // the pegboard's plates in two rows of four, inside the board's box; the fetch button at the top right of the board, beside the brief card
  // PROUD-PLAN round 2 item 3: plates of 70 at a picture height of 520 (never under 56); each name straight under its plate on at most two lines; the second
  // row begins 6 pixels under the first row's names, and the lowest name ends 6 pixels above the board's lower edge
  const pb = Wd.pegBox(), pitch = pb.w / 4, plate = Math.max(56, Math.round(70 * sc)), gap = 3 * sc;
  for (const id of ST.rail) plates[id].lab.style.width = `${pitch - 6}px`;
  const labH = Math.max(0, ...ST.rail.map((id) => plates[id].lab.offsetHeight)), rowH = plate + gap + labH + 6 * sc;
  const y0 = pb.y + pb.h - 6 * sc - (rowH + plate + gap + labH) - plate / 2;
  ST.rail.forEach((id, i) => { const { b, lab } = plates[id], r = Math.floor(i / 4), c = i % 4; const cx = pb.x + pitch * (c + 0.5), cy = y0 + r * rowH + plate;
    b.style.width = b.style.height = `${plate}px`; b.style.left = `${cx - plate / 2}px`; b.style.top = `${cy - plate / 2}px`; lab.style.left = `${cx}px`; lab.style.top = `${cy + plate / 2 + gap}px`; lab.style.width = `${pitch - 6}px`;
    const away = !!placeOf(id) || (ST.drag && ST.drag.id === id); b.classList.toggle('empty', away); vis(b, !rolling); vis(lab, !rolling); b.classList.toggle('held', ST.held === id); });
  fetchBtn.style.left = `${pb.x + pb.w - fetchBtn.offsetWidth - 8 * sc}px`; fetchBtn.style.top = `${pb.y + 6 * sc}px`;
  vis(fetchBtn, !rolling && ST.step !== 'open');
  // the places on the stand: a ring round each place a held part can go, and round each fitted part (a click sends it back)
  const kind = ST.held ? PARTS[ST.held].kind : ST.drag ? PARTS[ST.drag.id].kind : null;
  for (const p of PLACES) { const a = p === 'way' ? Wd.anchors.socket() : p === 'seat' ? Wd.anchors.cradle() : Wd.anchors.bracket(+p[1]); const [x, y] = toView(a); placeXY[p] = [x, y];
    const fits = kind && KIND_OF[p] === kind, on = !rolling && !ST.busy && !ST.compare && (fits || !nameBoard) && (fits || (!kind && !!ST.fit[p] && ST.step !== 'open'));
    vis(rings[p], on); rings[p].style.left = `${x}px`; rings[p].style.top = `${y}px`; rings[p].classList.toggle('filled', !!ST.fit[p]); rings[p].classList.toggle('target', !!fits);
    // a fitted extra shows its small picture inside its bracket's ring, because the part itself is drawn on the seat
    if (KIND_OF[p] === 'extra') { const want = ST.fit[p] || ''; if (rings[p].dataset.has !== want) { rings[p].dataset.has = want; rings[p].innerHTML = want ? `<img alt="" src="${partPic(want)}">` : ''; } }
    const l = labs[p]; vis(l, !rolling && !ST.compare && !nameBoard); if (p === 'way') { const [, ty] = toView(Wd.anchors.top()); l.style.left = `${x - l.offsetWidth / 2}px`; l.style.top = `${Math.min(ty - l.offsetHeight + 4 * sc, y - (rings[p].offsetWidth || 64) * 0.7 - l.offsetHeight - 4)}px`; }   // handover pass: never over the socket's ring, even while it swells on hover (its box then reaches about 0.64 of its width above its centre)
    else if (p === 'seat') { l.style.left = `${x - 44 * sc - l.offsetWidth}px`; l.style.top = `${y - l.offsetHeight / 2}px`; } else { l.style.left = `${x + 34 * sc}px`; l.style.top = `${y - l.offsetHeight / 2}px`; } }
  // the tags: one on the join of the way up and the seat, one on each fitted extra that has a seat to work with
  const I = inv(); const want = new Set(); if (I.wayUp && I.seat) want.add('join'); for (const e of I.extras) if (I.seat && tagWords(e, I)) want.add(e); else if (['bell', 'horn', 'glitter'].includes(e)) want.add(e);
  for (const [k, t] of Object.entries(tags)) if (!want.has(k)) vis(t, false);
  for (const k of want) { const t = tagFor(k); let xy; if (k === 'join') { const [jx, jy] = toView(Wd.anchors.join()); xy = [jx - 64 * sc, jy];
      // handover pass: the join's tag keeps clear of the seat's ring (they touched)
      const [qx, qy] = placeXY.seat, need = rings.seat.offsetWidth / 2 + t.offsetWidth / 2 + 6; if (Math.hypot(xy[0] - qx, xy[1] - qy) < need) xy[0] = qx - Math.sqrt(Math.max(0, need * need - (xy[1] - qy) ** 2));
      // second handover pass: their square boxes must not touch either, so while they share a height the tag stands fully left of the ring
      const sideBy = (rings.seat.offsetWidth + t.offsetWidth) / 2 + 8; if (Math.abs(xy[1] - qy) < sideBy) xy[0] = Math.min(xy[0], qx - sideBy); } else { const p = placeOf(k); const [bx, by] = placeXY[p]; xy = [bx + 64 * sc, by]; }
    const tOn = !rolling && !ST.busy && !ST.drag && !ST.held && !ST.compare && !nameBoard && ST.step !== 'open'; vis(t, tOn); t.style.left = `${xy[0]}px`; t.style.top = `${xy[1]}px`;
    if (k !== 'join' && tOn) vis(labs[placeOf(k)], false);
    if (k === 'join' && tOn) vis(labs.seat, false); }   // handover pass: as for the extras, the join's tag takes the place of the word "Seat" beside it
  // the dial on the left post, and its line under it
  const [dx, dy] = toView(Wd.anchors.dial()); const ds = Math.round(112 * sc); dial.style.width = dial.style.height = `${ds}px`; dial.style.left = `${dx - ds + 10 * sc}px`; dial.style.top = `${dy - ds / 2}px`; vis(dial, !rolling && !nameBoard);   // handover pass: the name board covers the dial, whose box lay over the reels' arrows
  // PROUD-PLAN round 2 item 3: the weight line is 150 wide and ends at the dial's right edge, left of the stand's post; hidden while the name board is down
  dialLine.style.width = `${150 * sc}px`; dialLine.style.left = `${dx + 10 * sc - 150 * sc}px`; dialLine.style.top = `${dy + ds / 2 + 2 * sc}px`; vis(dialLine, !rolling && !nameBoard);
  // the chalk on the board, the cord's handle at its right, the rail of tries under it
  const cb = Wd.chalkBox(); CH.size(cb.w, cb.h); board.style.left = `${cb.x}px`; board.style.top = `${cb.y}px`;
  const [hx, hy] = Wd.handleXY(); cordBtn.style.left = `${hx}px`; cordBtn.style.top = `${hy}px`; vis(cordBtn, !!ST.fit.way && !ST.busy && !rolling && !ST.compare && ST.step !== 'open'); Wd.setCordHandle(!!ST.fit.way && !rolling);
  // round 4: the tabs stand in two columns at the board's right end, so that three or four tries never reach Nan Dot's glasses and face at its lower left
  { const tw2 = 2 * 64 + 6; tabsBox.style.left = `${cb.x + cb.w - tw2}px`; tabsBox.style.top = `${cb.y + cb.h + 10 * sc}px`; tabsBox.style.width = `${tw2}px`; } vis(tabsBox, !rolling);
  // the carried part follows the pointer (BUILD-PLAN II-1); the dashed line runs from it to the nearest place it can go
  const line = dashSvg.firstChild; if (ST.drag && ST.drag.moved) { const q = dragImg.getBoundingClientRect(), vq = view.getBoundingClientRect(), near = nearest(ST.drag.x, ST.drag.y, PARTS[ST.drag.id].kind); if (near) { line.setAttribute('x1', q.left - vq.left + q.width / 2); line.setAttribute('y1', q.top - vq.top + q.height / 2); line.setAttribute('x2', placeXY[near][0]); line.setAttribute('y2', placeXY[near][1]); dashSvg.style.display = ''; } else dashSvg.style.display = 'none'; } else dashSvg.style.display = 'none';
  placeBubble(); placeCard(); placeSlate(); placeNameBoard();
  // the places of the targets, for the play scripts only
  const T = window.fair.targets;
  for (const id of ST.rail) T[`plate:${id}`] = shown(plates[id].b) && !plates[id].b.classList.contains('empty') ? mid(plates[id].b) : null;
  for (const p of PLACES) T[`place:${p}`] = pageXY(placeXY[p]); for (const p of PLACES) T[`ring:${p}`] = shown(rings[p]) ? mid(rings[p]) : null;
  for (const [k, t] of Object.entries(tags)) T[`tag:${k}`] = shown(t) ? mid(t) : null;
  T.cord = shown(cordBtn) ? mid(cordBtn) : null; T.fetch = shown(fetchBtn) ? mid(fetchBtn) : null; T.board = mid(board);
  [...tabsBox.children].forEach((t) => { T[`tab:${t.dataset.n}`] = mid(t); });
  if (nameBoard) { nameBoard.querySelectorAll('.ii-arrow').forEach((a) => { T[`reel${a.dataset.r}${a.dataset.d}`] = mid(a); }); }
  T.empty = pageXY([Wv * 0.47, Hv * 0.08]);
  requestAnimationFrame(place); }
requestAnimationFrame(place);
const nearest = (x, y, kind) => { let best = null, bd = 1e9; for (const p of PLACES) { if (KIND_OF[p] !== kind) continue; const [px, py] = placeXY[p] || [0, 0]; const d = Math.hypot(px - x, py - y); if (d < bd) { bd = d; best = p; } } return best; };

// ---- the dial and the weight ------------------------------------------------------------------------------------------------------------------------
function weighNow() { const f = facts(inv()); const w = f.weight; dial.querySelector('.fig').textContent = String(w);
  const peg = dial.querySelector('.peg'); if (ST.fit.way) { const a = (ang(f.carry) - 90) * Math.PI / 180; peg.setAttribute('transform', `translate(${60 + Math.cos(a) * 53} ${60 + Math.sin(a) * 53})`); peg.style.display = ''; } else peg.style.display = 'none';
  dialLine.textContent = ST.fit.way ? W.carry(w, nm(ST.fit.way), f.carry) : W.weight(w);
  // the "Show me" demonstration (ST.demo) may put a way up on the stand that cannot lift Pickle (when the kept parts begin with the balloon bunch): it makes no clank and no remark of Juno's, so nothing of it stays after it is undone
  const heavy = !!ST.fit.way && !f.lifts; if (heavy && !ST.heavy && !ST.demo) { sound('clank', { gain: 0.35 }); sound('whimper', { gain: 0.2 }); remark('heavy', W.juHeavy); } ST.heavy = heavy; if (heavy && !ST.demo) ST.wasHeavy = true; Wd.setHeavy(heavy);
  const from = needle; tw(0.5, (q) => { needle = from + (w - from) * (1 - Math.pow(1 - q, 3)) + Math.sin(q * 14) * (1 - q) * 0.4; dial.querySelector('.needle').setAttribute('transform', `rotate(${ang(needle)} 60 60)`); }).then(() => { needle = w; dial.querySelector('.needle').setAttribute('transform', `rotate(${ang(w)} 60 60)`); }); }

// ---- the standing sentence ------------------------------------------------------------------------------------------------------------------------
let lastResult = null;
function standing() { if (ST.step === 'name') return [W.nameSay]; if (ST.step === 'end') return floNow;
  if (!ST.fit.way) return [W.open3]; if (ST.changed || !lastResult) return [W.pullNow]; return [lastResult]; }
const restFlo = () => { if (!document.body.dataset.instruct) flo(standing()); };

// ---- picking a part up, dragging it, and putting it on the stand -------------------------------------------------------------------------------------
function downOnPlate(e, id) { if (e.button !== 0 || ST.busy || ST.step === 'end' || placeOf(id)) return; if (document.body.dataset.instruct === 'on') return; e.preventDefault();
  const d = { id, x0: e.clientX, y0: e.clientY, x: 0, y: 0, moved: false }; const vr = view.getBoundingClientRect(); d.x = e.clientX - vr.left; d.y = e.clientY - vr.top;
  const move = (ev) => { d.x = ev.clientX - vr.left; d.y = ev.clientY - vr.top; if (!d.moved && Math.hypot(ev.clientX - d.x0, ev.clientY - d.y0) > 6) { d.moved = true; ST.drag = d; ST.held = null; startDrag(d); }
    if (d.moved) carryTo(d); };
  const up = (ev) => { window.removeEventListener('pointermove', move); window.removeEventListener('pointerup', up);
    if (d.moved) { ST.drag = null; document.body.classList.remove('dragging'); const p = nearest(d.x, d.y, PARTS[id].kind); const ok = p && Math.hypot(placeXY[p][0] - d.x, placeXY[p][1] - d.y) < 62 * Math.max(1, view.clientHeight / 520);
      if (ok) { putDown(); fitPart(id, p); } else missDrop(id); }
    else { if (ST.held === id) { ST.held = null; restFlo(); } else { ST.held = id; sound('tick', { gain: 1 }); } } };
  window.addEventListener('pointermove', move); window.addEventListener('pointerup', up); }
// BUILD-PLAN II-1: the picture is carried: the balloon bunch is light and floats 8 pixels above the pointer, the tin tub is heavy, every other part is of normal weight; the places
// on the stand where the part can go draw it a little towards themselves. It goes back to its plate, or on to the stand, by the same rules as before
const carryTo = (d) => { const vr = view.getBoundingClientRect(); if (carry) carry.to([d.x + vr.left, d.y + vr.top - (d.id === 'balloons' ? 8 : 0)]); };
const putDown = () => { if (carry) carry.stop(); carry = null; dragImg.hidden = true; };
function startDrag(d) { const id = d.id; if (carry) carry.stop(); dragImg.style.left = `${d.x}px`; dragImg.style.top = `${d.y}px`; document.body.classList.add('dragging'); dragImg.src = PICS[id]; dragImg.hidden = false; const ds = Math.round(92 * Math.max(1, view.clientHeight / 520)); dragImg.style.width = dragImg.style.height = `${ds}px`; dragImg.style.margin = `${-ds / 2}px 0 0 ${-ds / 2}px`; sound('tick', { gain: 1 });
  carry = carryDom(dragImg, { weight: id === 'balloons' ? 'light' : id === 'tub' ? 'heavy' : 'normal', places: PLACES.filter((p) => KIND_OF[p] === PARTS[id].kind).map((p) => ({ get at() { return pageXY(placeXY[p]); } })) }); carryTo(d); }
// a part let go anywhere else glides back to the pegboard, and Florence says where that kind of part goes
async function missDrop(id) { const r = plates[id].b.getBoundingClientRect(); ST.busy = true; await carry.miss([r.left + r.width / 2, r.top + r.height / 2]); putDown(); ST.busy = false; missSay(id); }
const missSay = (id) => { flo([PARTS[id].kind === 'seat' ? W.seatGoes : W.open3]); };
// a click on a place: fits the held part there, or sends a fitted part back to the pegboard
function clickPlace(p) { if (ST.busy || ST.step === 'end') return; if (ST.held) { const id = ST.held; if (KIND_OF[p] !== PARTS[id].kind) { ST.held = null; missSay(id); return; } ST.held = null; fitPart(id, p); return; }
  if (ST.fit[p]) sendBack(p); }
function fitPart(id, p) { const was = ST.fit[p]; const from = placeOf(id); if (from) ST.fit[from] = null; ST.fit[p] = id; C.decisions++; ST.childFits++;
  ST.changed = true; rebuild(); sound(partSound(id), { gain: 0.6 }); Wd.snap(id); if (was) sound('pop', { gain: 0.4 });
  if (id === 'hoist') remark('hoist', W.juHoist); if (p === 'way' && !ST.wayOnce) { ST.wayOnce = true; } after();
  sfx('clunk'); Wd.shake(); requestAnimationFrame(() => requestAnimationFrame(() => burstDom(rings[p], 'sparks', { size: 's' }))); }   // BUILD-PLAN II-1: bolted on, the same whether the part was carried or clicked. The sparks wait for two pictures, because the seat's ring moves when the way up has changed
function sendBack(p) { const id = ST.fit[p]; if (!id) return; ST.fit[p] = null; C.decisions++; ST.changed = true; rebuild(); sound('pop', { gain: 0.5 }); after(); }
function rebuild() { Wd.setInvention(inv()); for (const id of Object.keys(Wd.inv.parts)) life.part(Wd.inv.parts[id]); weighNow(); closeTag(); }
function after() { if (ST.step === 'open' && !document.body.dataset.instruct) ST.step = 'fit'; band(); restFlo(); }
document.addEventListener('pointerdown', (e) => { if (!ST.held || e.button !== 0) return; if (e.target.closest('.ii-plate, .ii-ring, .band, .press-corner')) return; const id = ST.held; ST.held = null; sound('bonk', { gain: 0.2, toy: true }); missSay(id); }, true);

// ---- the tags and their cards ------------------------------------------------------------------------------------------------------------------------
let cardEl = null;
function openTag(k) { if (ST.busy) return; closeTag(); const I = inv(); const words = tagWords(k, I); if (!words) return; ST.tagOpen = k; sound('tick', { gain: 1.1 });
  cardEl = el('div', 'ii-card'); const a = k === 'join' ? I.wayUp : k, b = k === 'join' ? I.seat : I.seat; const lifts = k !== 'join' || I.wayUp === 'crawler' || I.wayUp === 'carpet' || 9 + PARTS[I.seat].weight <= PARTS[I.wayUp].carry;
  cardEl.innerHTML = `<div class="pic ${k === 'join' ? (lifts ? 'up' : 'strain') : 'wiggle'}"><img class="a" src="${partPic(a)}" alt=""><img class="b" src="${b ? partPic(b) : ''}" alt=""></div><p></p>`; cardEl.querySelector('p').textContent = words; if (!b) cardEl.querySelector('img.b').remove();
  layer.append(cardEl); speakable(cardEl); placeCard(); found(DISCOVERIES, 'build.inspect', { at: tags[k] }); }
function closeTag() { if (cardEl) cardEl.remove(); cardEl = null; ST.tagOpen = null; }
const partPic = (id) => PICS[id] || (PICS[id] = Wd.partPictures([id])[id]);
function placeCard() { if (!cardEl) return; const cb = Wd.chalkBox(), Wv = view.clientWidth; const w = cardEl.offsetWidth; cardEl.style.left = `${Math.max(card.el.offsetLeft + card.el.offsetWidth + 16, Math.min(cb.x - w - 20, Wv * 0.5 - w / 2 - 40))}px`; cardEl.style.top = `${10 * view.clientHeight / 520}px`;
  // handover pass: where that place would cover a ring or a tag (the socket's ring at the top of the stand), the card lies over the brief card instead, which cannot be pressed here
  const cr = cardEl.getBoundingClientRect(), hit = [...layer.querySelectorAll('.ii-ring, .ii-tag')].some((e) => { if (e.style.visibility === 'hidden' || e.hidden) return false; const q = e.getBoundingClientRect(); return q.width > 2 && q.left < cr.right && q.right > cr.left && q.top < cr.bottom && q.bottom > cr.top; });
  if (hit) { cardEl.style.left = `${card.el.offsetLeft + 8}px`; cardEl.style.top = `${card.el.offsetTop + 8}px`; cardEl.style.zIndex = '7'; } }

// ---- pulling the cord, and what the chalkboard shows ----------------------------------------------------------------------------------------------
function tryOf(I) { const f = facts(I), way = I.wayUp, seat = I.seat, r = brief.rules || []; const lines = [];
  lines.push({ key: 'lift', head: W.lifts, text: W.carry(f.weight, nm(way), f.carry), mark: f.lifts ? 'tick' : 'cross', why: 'it cannot lift him' });
  const fits = !!seat && seat !== 'bucket';
  lines.push({ key: 'fit', head: W.fits, text: seat === 'bucket' ? W.bucket : !seat ? W.noSeat : W.fitsIn(low(nm(seat))), mark: fits ? 'tick' : 'cross', why: seat === 'bucket' ? low(W.bucket.slice(0, -1)) : low(W.noSeat.slice(0, -1)) });
  const on = PARTS[way].onStairs; lines.push({ key: 'stairs', head: W.where, text: on ? W.onStairs : W.beside, mark: r.includes('stairs') ? (on ? 'cross' : 'tick') : null, why: low(W.onStairs.slice(0, -1)) });
  if (r.includes('sparkly')) lines.push({ key: 'sparkly', head: '', text: f.sparkly ? W.sparkles : W.noSparkle, mark: f.sparkly ? 'tick' : 'cross', why: low(W.noSparkle.slice(0, -1)) });
  if (r.includes('fast')) lines.push({ key: 'fast', head: '', text: f.fast ? W.fast : W.slow(nm(way)), mark: f.fast ? 'tick' : 'cross', why: low(W.slow(nm(way)).slice(0, -1)) });
  return { wayUp: way, seat, extras: [...I.extras], lifts: f.lifts, fits, onStairs: on, lines, box: W.box, weight: f.weight, carry: f.carry }; }
const crossesOf = (tr) => tr.lines.filter((l) => l.mark === 'cross');
const joinList = (xs) => (xs.length <= 1 ? xs.join('') : `${xs.slice(0, -1).join(', ')} and ${xs[xs.length - 1]}`);
function resultWords(tr) { const c = crossesOf(tr); return c.length ? W.inWay(c.length, joinList(c.map((l) => l.why))) : W.clean; }
async function pullCord({ pulled = false } = {}) { if (!ST.fit.way || ST.busy || ST.step === 'end' || ST.compare) return; ST.busy = true; ST.held = null; closeTag(); ST.warned = false;
  const I = inv(), tr = tryOf(I), n = ST.tries.length + 1, again = n > 1; if (again) flo([W.double]);
  const t0 = performance.now(); await Wd.pullCord({ pulled, onSpring: () => { sfx('twang'); burstDom(cordBtn, 'chalk', { size: 's' }); } }); heldBreath(); await CH.play(tr, { speed: again ? 2 : 1 }); C.longestWait = Math.max(C.longestWait, (performance.now() - t0) / 1000);
  tr.n = n; tr.crosses = crossesOf(tr).map((l) => l.key); ST.tries.push(tr); ST.changed = false; lastResult = resultWords(tr);
  if (!tr.crosses.length) { sound('bell', { gain: 0.6 }); bright(); } else sound('bonk', { gain: 0.3 });
  // the record: the result of the first pull is written once and never replaced
  if (!ST.first) { ST.first = { wayUp: tr.wayUp, seat: tr.seat, extras: tr.extras, crosses: tr.crosses }; writeFirst(ST.first); }
  addTab(tr); ST.step = ST.named ? 'name' : 'chalk'; ST.busy = false;
  // discoveries: testing on paper with a way up and a seat; and a conflict put right: a cross of an earlier try that has gone, or a stand that was too heavy
  // since the last pull (or since the level began) and is not too heavy now
  if (tr.seat) found(DISCOVERIES, 'build.test', { at: board });
  const gone = [...ST.crossed].some((k) => !tr.crosses.includes(k) && tr.lines.some((l) => l.key === k));
  const lightened = !!ST.wasHeavy && tr.lifts; ST.wasHeavy = !tr.lifts;
  if (tr.seat && ((gone && ST.tries.length > 1) || lightened)) found(DISCOVERIES, 'build.revise', { at: pageXY(toView(Wd.anchors.top())) });
  for (const k of tr.crosses) ST.crossed.add(k);
  if (!tr.crosses.length) remark('clean', W.juClean);
  band(); flo([lastResult]); }
function writeFirst(f) { try { const raw = JSON.parse(localStorage.getItem(record.KEY) || '{}'); const b = raw.build && typeof raw.build.wayUp === 'string' ? raw.build : { ...record.READY.build }; if (!b.first) { b.first = f; record.put('build', b); } } catch (e) { /* the level still plays */ } }

// ---- the rail of earlier tries: the last four, each a small picture on a yellow tab; a click shows that try again beside the newest --------------------
function addTab(tr) { const t = el('button', 'ii-trytab'); t.dataset.n = tr.n; t.innerHTML = `<img alt="" src="${CH.thumb(tr, 64, 44)}"><span>${W.tryN(tr.n)}</span>`; t.onclick = () => openCompare(tr); tabsBox.append(t);
  while (tabsBox.children.length > 4) tabsBox.firstElementChild.remove(); t.animate([{ transform: 'translateY(-16px)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 300, easing: 'ease-out' }); }
let slate = null;
function openCompare(tr) { if (ST.busy) return; closeCompare(); ST.compare = tr; sound('tick', { gain: 1 }); slate = el('div', 'ii-slate'); slate.innerHTML = `<b></b><canvas></canvas>`; slate.querySelector('b').textContent = W.tryN(tr.n); layer.append(slate);
  const c = slate.querySelector('canvas'), S = chalk(c); const cb = Wd.chalkBox(); S.size(cb.w, cb.h); S.show(tr); placeSlate(); }
function closeCompare() { if (slate) slate.remove(); slate = null; ST.compare = null; }
function placeSlate() { if (!slate) return; const cb = Wd.chalkBox(); slate.style.left = `${cb.x - slate.offsetWidth - 24}px`; slate.style.top = `${cb.y}px`; }

// ---- naming: a wooden board with two reels swings down from the top of the stand ---------------------------------------------------------------------
let nameBoard = null;
function showNameBoard() { if (nameBoard) return; nameBoard = el('div', 'ii-nameboard'); nameBoard.innerHTML = `<div class="reels">${[0, 1].map((r) => `<div class="reel"><button class="ii-arrow up" data-r="${r}" data-d="up" aria-label="up"></button><span class="word"></span><button class="ii-arrow down" data-r="${r}" data-d="down" aria-label="down"></button></div>`).join('')}</div><i class="stamp"></i>`;
  nameBoard.querySelector('.stamp').style.backgroundImage = `url(${stampPic()})`;
  for (const a of nameBoard.querySelectorAll('.ii-arrow')) a.onclick = () => turnReel(+a.dataset.r, a.dataset.d === 'up' ? -1 : 1);
  layer.append(nameBoard); drawName(); nameBoard.animate([{ transform: 'rotateX(80deg)', opacity: 0 }, { transform: 'rotateX(-12deg)', opacity: 1, offset: 0.7 }, { transform: 'none' }], { duration: 650, easing: 'ease-out' }); sound('clank', { gain: 0.5 }); }
const nameText = () => `The ${W.reels[0][ST.name[0]]} ${W.reels[1][ST.name[1]]}`;
function drawName() { const ws = nameBoard.querySelectorAll('.word'); ws[0].textContent = `The ${W.reels[0][ST.name[0]]}`; ws[1].textContent = W.reels[1][ST.name[1]]; }
function turnReel(r, d) { if (ST.busy || ST.step === 'end') return; ST.name[r] = (ST.name[r] + d + 5) % 5; C.decisions++; drawName(); sound('tick', { gain: 1.2 }); sound('pock', { gain: 0.3 }); Wd.pickleLook();
  const w = nameBoard.querySelectorAll('.word')[r]; w.animate([{ transform: `translateY(${d * 14}px)`, opacity: 0.2 }, { transform: 'none', opacity: 1 }], { duration: 200 }); }
function placeNameBoard() { if (!nameBoard) return; const [x, y] = toView(Wd.anchors.top()); nameBoard.style.left = `${x - nameBoard.offsetWidth / 2}px`; nameBoard.style.top = `${Math.max(6, y - nameBoard.offsetHeight + 8)}px`; }
function stampPic() { const c = document.createElement('canvas'); c.width = c.height = 96; const x = c.getContext('2d'); x.fillStyle = '#f7efe0'; x.beginPath(); x.arc(48, 48, 44, 0, 7); x.fill(); x.lineWidth = 6; x.strokeStyle = '#26355e'; x.stroke(); x.fillStyle = '#26355e'; x.font = '900 40px sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('✦', 48, 50); return c.toDataURL(); }

// ---- the band: "Name my invention", then "Wheel it to the Crash Dome", at the right end -------------------------------------------------------------
let nameBtn = null, wheelBtn = null;
function band() { if (ST.step === 'end' || document.body.dataset.instruct) return; const els = [el('span', 'ii-push')];
  if (ST.step === 'name') { wheelBtn = wheelBtn || btn(W.wheel, 'sun', () => wheelOut()); els.push(wheelBtn); }
  else if (ST.tries.length) { nameBtn = nameBtn || btn(W.nameBtn, 'sun ii-still', () => nameIt()); els.push(nameBtn); }
  setTray(els); }
const newestClean = () => { const t = ST.tries[ST.tries.length - 1]; return t && !t.crosses.length; };
function nameIt() { if (ST.busy || ST.step === 'end') return; const t = ST.tries[ST.tries.length - 1];
  if (t && t.crosses.length && !ST.warned) { ST.warned = true; flo([W.still(t.crosses.length)]); return; }
  C.moveOn++; ST.step = 'name'; ST.named = true; showNameBoard(); band(); restFlo(); }
async function wheelOut() { if (ST.busy || ST.step !== 'name') return; C.moveOn++; ST.busy = true; ST.step = 'end'; setTray([]); closeTag(); closeCompare();
  const I = inv(), last = ST.tries[ST.tries.length - 1];
  const b = { wayUp: I.wayUp, seat: I.seat, extras: I.extras, name: [W.reels[0][ST.name[0]], W.reels[1][ST.name[1]]], tries: ST.tries.length,
    first: storedFirst() || ST.first || { wayUp: I.wayUp, seat: I.seat, extras: I.extras, crosses: [] }, last: last ? { wayUp: last.wayUp, seat: last.seat, extras: last.extras, crosses: last.crosses } : null };
  record.put('build', b);
  if (nameBoard) nameBoard.classList.add('away');
  const named = nameText(); bubble('nan', W.nanEnd); flo([W.end(named, sourcesList(I))]);
  await Wd.rollOut(); endCard({ wayUp: I.wayUp, seat: I.seat, extras: [...I.extras] }, named); ST.busy = false;
  try { if (FRAMED) window.parent.postMessage({ impossibleInventions: 'end', part: PART }, '*'); } catch (e) { /* played by itself */ }
  setTray([el('span', 'ii-push'), btn(NEXT || W.map, 'sun', () => { C.moveOn++; try { if (FRAMED) window.parent.postMessage({ impossibleInventions: 'next', part: PART }, '*'); else location.href = '../../game/index.html'; } catch (e) { /* nothing */ } })]); }
// PROUD-PLAN round 2 item 3: when the invention has rolled out, a paper card with its picture and its name lies over the empty pegboard. It cannot be pressed
function endCard(parts, name) { const c = el('figure', 'ii-endcard'); let src = '';
  try { src = miniShot((g) => inventionWith(g, parts, 'tin'), { bg: '#f3ead6', w: 660, h: 420, yaw: -0.45 }).toDataURL('image/jpeg', 0.86); } catch (e) { src = ''; }
  const paint = COL.paints[mark.paint] || COL.paints.teal; const m = document.createElement('canvas'); m.width = m.height = 64; const mx = m.getContext('2d');
  mx.fillStyle = '#fbf3e4'; mx.beginPath(); mx.arc(32, 32, 30, 0, 7); mx.fill(); mx.lineWidth = 4; mx.strokeStyle = paint; mx.beginPath(); mx.arc(32, 32, 27, 0, 7); mx.stroke(); drawStamp(mx, mark.stamp || 'cog', 32, 32, 20, paint);
  c.innerHTML = `${src ? `<img class="pic" alt="" src="${src}">` : ''}<figcaption><img class="mk" alt="" src="${m.toDataURL()}"><span></span></figcaption>`; c.querySelector('span').textContent = name; c.style.setProperty('--ii-paint', paint);
  const sc = view.clientHeight / 520; c.style.left = `${60 * sc}px`; c.style.top = `${236 * sc}px`; c.style.setProperty('--k', sc); layer.append(c); }
function storedFirst() { try { const raw = JSON.parse(localStorage.getItem(record.KEY) || '{}'); return raw.build && raw.build.first ? raw.build.first : null; } catch (e) { return null; } }
// "the rope hoist from one idea, the kennel pod from another and the safety strap from a third" (the general forms are listed in game/NEW-WORDS.md)
function sourcesList(I) { const parts = [I.wayUp, I.seat, ...I.extras].filter(Boolean); const groups = []; for (const id of parts) { const src = (IDEAS.find((d) => [d.parts.wayUp, d.parts.seat, ...d.parts.extras].includes(id)) || {}).id || id;
    const g = groups.find((x) => x.src === src); if (g) g.ids.push(id); else groups.push({ src, ids: [id] }); }
  const ORD = ['from one idea', 'from another', 'from a third', 'from a fourth', 'from a fifth'];
  return joinList(groups.map((g, i) => `${joinList(g.ids.map((id) => low(nm(id))))} ${ORD[i] || ORD[4]}`)); }

// ---- fetching more parts from the tent: the stand is kept and comes back as it was ---------------------------------------------------------------------
function fetchMore() { if (ST.busy || ST.step === 'end') return; try { sessionStorage.setItem('inventions.build.stand', JSON.stringify({ fit: ST.fit, name: ST.name })); } catch (e) { /* nothing kept */ }
  try { if (FRAMED) { window.parent.postMessage({ impossibleInventions: 'fetch', part: PART }, '*'); return; } } catch (e) { /* nothing */ } location.href = '../2-idea-storm/index.html'; }
function restoreStand() { try { const k = sessionStorage.getItem('inventions.build.stand'); if (!k) return false; sessionStorage.removeItem('inventions.build.stand'); const s = JSON.parse(k);
  for (const p of PLACES) { const id = s.fit && s.fit[p]; if (id && ST.rail.includes(id) && PARTS[id] && PARTS[id].kind === KIND_OF[p]) ST.fit[p] = id; } if (Array.isArray(s.name)) ST.name = s.name; rebuild(); return true; } catch (e) { return false; } }

armCord();

// ---- the one next press: marked with .ii-next for ../../yard/click.js ----------------------------------------------------------------------------------
function nextThing() { const mode = document.body.dataset.instruct; if (mode || ST.busy || ST.step === 'end' || ST.step === 'name' || ST.held || ST.drag) return null;
  if (ST.fit.way && ST.changed) return cordBtn; return null; }
setInterval(() => { const n = nextThing(); for (const e of document.querySelectorAll('.ii-next')) if (e !== n) e.classList.remove('ii-next'); if (n) n.classList.add('ii-next');
  if (nameBtn) nameBtn.classList.toggle('ii-still', !(newestClean() && !ST.changed)); }, 120);
clickLevel({ press: '.ii-ring, .ii-plate:not(.empty), .ii-tag, .ii-cord, .ii-fetch, .ii-trytab, .ii-arrow', next: '.ii-next', notNext: '.ii-still',
  off: (e) => e.style.visibility === 'hidden' || e.hidden || e.classList.contains('empty') });

// ---- the instruction pages (step 1) --------------------------------------------------------------------------------------------------------------
const rectOf = (fn, pad = 0) => () => { const b = fn(), vr = view.getBoundingClientRect(); return { x: vr.left + b.x + b.w / 2, y: vr.top + b.y + b.h / 2, w: b.w + pad, h: b.h + pad }; };
const ringAt = (p, r = 40) => () => { const [x, y] = pageXY(placeXY[p] || [0, 0]); return { x, y, r: r * Math.max(1, view.clientHeight / 520) }; };
function markTry(on) { for (const e of [...Object.values(plates).map((p) => p.b), ...Object.values(rings)]) { if (on) e.setAttribute('data-instruct-try', ''); else e.removeAttribute('data-instruct-try'); } }
function openPages(from = 0) {
  const firstWay = ST.rail.find((id) => PARTS[id].kind === 'way');
  const list = [
    { say: [W.open1], show: () => { bubble('nan', W.nan1); point(rectOf(() => Wd.pegBox(), 14)); }, hide: () => { point(null); closeBubble(); } },
    { say: [W.open2], show: () => point([ringAt('way'), ringAt('seat'), ringAt('x0', 30), ringAt('x1', 30), ringAt('x2', 30)]), hide: () => point(null) },
    { say: [W.open3], show: () => { ST.trying = true; markTry(true); }, hide: () => { ST.trying = false; markTry(false); },
      tryIt: { ready: () => ST.childFits > 0, showMe: () => showMe(firstWay) } },
    { say: [W.open4], show: () => point(() => { const r = dial.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2, r: r.width / 2 + 12 }; }), hide: () => point(null) },
  ].slice(from);
  return pages(list, { say: (ps) => flo(ps), tray: setTray, button: btn, seen: 'inventions.build.told' }); }
// "Show me": the drawn pointer drags the first way up to the socket, it snaps on, and then it glides back to its hook
function showMe(id) { if (!id) return Promise.resolve(); const plateXY = () => { const m = mid(plates[id].b); return { x: m[0], y: m[1] }; }, sockXY = () => { const [x, y] = pageXY(placeXY.way); return { x, y }; };
  const vr = () => view.getBoundingClientRect();
  return ghost([{ at: plateXY, ms: 700, press: true, then: () => { dragImg.src = PICS[id]; dragImg.hidden = false; const ds = 92; dragImg.style.width = dragImg.style.height = `${ds}px`; dragImg.style.margin = `${-ds / 2}px 0 0 ${-ds / 2}px`;
      const a = plateXY(), b = sockXY(); tw(0.75, (q) => { const e = q * q * (3 - 2 * q); dragImg.style.left = `${a.x - vr().left + (b.x - a.x) * e}px`; dragImg.style.top = `${a.y - vr().top + (b.y - a.y) * e}px`; }); } },
    { at: sockXY, ms: 750, after: 900, then: () => { dragImg.hidden = true; ST.demo = true; const was = ST.fit.way; ST.fit.way = id; rebuild(); sound(partSound(id), { gain: 0.6 }); Wd.snap(id); ST.demoWas = was; } },
    { at: plateXY, ms: 700, after: 300, then: () => { ST.fit.way = ST.demoWas || null; ST.demo = false; rebuild(); sound('pop', { gain: 0.4 }); } }]); }

// ---- starting the level, or opening it at one step (?at=) -----------------------------------------------------------------------------------------------
function setParts(list) { const [w, s, ...ex] = list; ST.fit = { way: w || null, seat: s || null, x0: ex[0] || null, x1: ex[1] || null, x2: ex[2] || null }; ST.changed = true; rebuild(); }
async function quietTry() { const tr = tryOf(inv()); tr.n = ST.tries.length + 1; tr.crosses = crossesOf(tr).map((l) => l.key); ST.tries.push(tr); for (const k of tr.crosses) ST.crossed.add(k); ST.changed = false; lastResult = resultWords(tr); addTab(tr); CH.show(tr); if (!ST.first) ST.first = { wayUp: tr.wayUp, seat: tr.seat, extras: tr.extras, crosses: tr.crosses }; }
async function begin() {
  const at = AT || 'open'; weighNow();
  if (QS.get('parts')) { setParts(QS.get('parts').split(',').map((p) => p || null)); ST.step = 'fit'; band(); restFlo(); return; }
  if (at === 'open' || at.startsWith('open.')) { ST.step = 'open'; Wd.lowerBag(); const restored = restoreStand(); const from = at.startsWith('open.') ? Math.max(0, +at.split('.')[1] - 1) : 0;
    if (restored) { ST.step = 'fit'; band(); restFlo(); return; }
    await openPages(from); ST.step = 'fit'; band(); flo([W.open4]); ST.open4 = true; return; }
  ST.step = 'fit';
  if (at === 'fit') { setParts(['balloons', 'basket']); }
  if (at === 'heavy') { setParts(['balloons', 'tub', 'cushion']); }
  if (at === 'tag') { setParts(['balloons', 'basket']); band(); restFlo(); await wait(0.3); openTag('join'); return; }
  if (at === 'chalk') { setParts(['balloons', 'basket']); band(); restFlo(); await pullCord(); return; }
  if (at === 'again') { setParts(['balloons', 'basket']); await quietTry(); setParts(['hoist', 'tub', 'cushion', 'strap']); band(); restFlo(); await pullCord(); return; }
  if (at === 'clear' || at === 'name' || at === 'end') { setParts(['balloons', 'basket']); await quietTry(); setParts(['hoist', 'pod', 'strap']); await quietTry(); ST.step = 'chalk'; band(); flo([lastResult]);
    if (at === 'name' || at === 'end') { nameIt(); } if (at === 'end') { await wait(0.6); await wheelOut(); } return; }
  band(); restFlo(); }
// the open.4 sentence stays in the band until the child's next press
document.addEventListener('pointerdown', () => { if (ST.open4 && !document.body.dataset.instruct) { ST.open4 = false; setTimeout(restFlo, 0); } }, true);
// nothing starts behind the page: the level begins once the page has drawn
requestAnimationFrame(() => requestAnimationFrame(() => begin()));
