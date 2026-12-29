// The Invention Workshop, the creative play of Impossible Inventions (../../game/PART-2-PLAN.md, section 7). The child's own shed with every part of the fair on the pegboard:
// build any machine, paint it, mark it, name it, keep up to six on the board, and wheel any of them to the Crash Dome (dome.js). Nothing is counted, marked, timed or judged.
// It began as a copy of ../3-frankenstein-builder/level.js, whose picture (scene.js) it uses unchanged. The saving, "Undo", "Start again" and the leave button are the shared
// creativeFrame(). It reads the record once, for the machine the child finds on the stand, and never writes to the record, the discoveries or the rewards.
import { btn, says, setTray, setPlace } from '../../../level-kit/shell.js';
import { setScene, start, QS, tw, view, THREE } from '../../../level-kit/stage.js';
import { cornerButton } from '../../../pressable/pressable.js';
import { creativeFrame, invite } from '../../../explorer/creative.js';
import { REWARDS } from '../../game/rewards-data.js';
import * as record from '../../yard/record.js';
import { alive } from '../../yard/alive.js';
import { clickLevel } from '../../yard/click.js';
import { sound, ambience, partSound } from '../../yard/yard-sound.js';
import { PARTS, facts, WAYS, SEATS, EXTRAS } from '../../yard/judge.js';
import { STAMPS, drawStamp, setMark } from '../../yard/parts.js';
import { COL, M, cyl, group, setChild } from '../../yard/mats.js';
import { makeWorld, toView } from '../3-frankenstein-builder/scene.js';
import { shot as miniShot, inventionWith } from '../6-prize-giving/mini.js';
import { makeDome } from './dome.js';

const PART = '7-invention-workshop', FRAMED = window.parent !== window, PICTURE = QS.has('picture'), SAMPLE = PICTURE ? 'picture' : QS.get('world');
setPlace({ number: 8, town: 'Impossible Inventions', level: '', label: '' });

// ---- the words: ../../game/PART-2-WORDS-WRITTEN.md, "The Invention Workshop" (C-...), and words the game already has ----------------------------------------
const W = {
  tabs: { ways: 'Ways up', seats: 'Seats', extras: 'Extras', paint: 'Paint', mark: 'Mark' },
  name: 'Name it', keep: 'Keep it on the board', dome: 'Wheel it to the Crash Dome', back: 'Back to my shed', stand: 'Put it on the stand', down: 'Take it down', empty: 'Inventions you keep will hang here.',
  full: 'The board holds six inventions. To make room, click one of them and then click “Take it down”.',
  open: 'Every part is on the pegboard. Build, paint and name whatever you like, and keep your favourites on the board.', held: 'Click a glowing place to fit it there.',
  inDome: 'Tin Pickle will try your machine. Click any of the four controls as often as you like.',
  heavy: 'This machine cannot lift Tin Pickle, so it stays on the ground.',
  yardMap: 'Yard map', wayUp: 'Way up', seat: 'Seat', extra: 'Extra', weight: (w) => `Weight ${w}.`, carry: (way, c) => `${way} can carry ${c}.`,
  reels: [['Sausage', 'Pickle', 'Wonder', 'Sky', 'Loft'], ['Lift', 'Hoist', 'Express', 'Wagon', 'Whizzer']],
};
const PAINTS = ['teal', 'coral', 'navy', 'plum', 'green'], MOST = 6;
const nm = (id) => PARTS[id].name, copy = (v) => JSON.parse(JSON.stringify(v ?? null));

// ---- the creative world as plain data: { v: 1, stand, kept }, where stand and each kept invention are { wayUp, seat, extras, paint, stamp, name } ----------------------
const one = (v) => { const o = v && typeof v === 'object' ? v : {}, kind = (id, k) => (PARTS[id] && PARTS[id].kind === k ? id : null), ex = [...new Set(Array.isArray(o.extras) ? o.extras : [])].filter((e) => kind(e, 'extra'));
  return { wayUp: kind(o.wayUp, 'way'), seat: kind(o.seat, 'seat'), extras: [...ex.filter((e) => e !== 'step').slice(0, 3), ...(ex.includes('step') ? ['step'] : [])], paint: PAINTS.includes(o.paint) ? o.paint : 'teal', stamp: STAMPS.includes(o.stamp) ? o.stamp : 'cog',
    name: [0, 1].map((i) => (Array.isArray(o.name) && o.name[i] >= 0 && o.name[i] < 5 ? o.name[i] | 0 : 0)) }; };
const nameOf = (v) => `The ${W.reels[0][v.name[0]]} ${W.reels[1][v.name[1]]}`;
// the first world: the machine of the child's mission, in its paint and mark, and nothing on the board
const mission = () => { const b = record.get('build'), m = record.get('mark'), n = Array.isArray(b.name) ? b.name : record.READY.build.name; return one({ ...b, ...m, name: [0, 1].map((i) => Math.max(0, W.reels[i].indexOf(n[i]))) }); };
const sample = (kind) => { const K = (wayUp, seat, extras, paint, stamp, name) => ({ wayUp, seat, extras, paint, stamp, name }), six = [K('hoist', 'pod', ['strap', 'umbrella'], 'teal', 'cog', [0, 0]), K('balloons', 'basket', ['cushion', 'bell'], 'plum', 'paw', [3, 3]), K('spring', 'bucket', ['horn'], 'green', 'bolt', [2, 4]),
    K('crawler', 'hammock', ['glitter', 'strap', 'bell'], 'navy', 'bulb', [1, 2]), K('carpet', 'pod', ['step'], 'coral', 'spanner', [4, 1]), K('rockets', 'tub', ['umbrella', 'cushion'], 'coral', 'kite', [0, 4])];
  return { v: 1, stand: K('rockets', 'tub', ['horn', 'glitter', 'umbrella'], 'coral', 'kite', [3, 4]), kept: kind === 'picture' ? six.slice(0, 3) : six }; };

// ---- the state ------------------------------------------------------------------------------------------------------------------------------------------------
const PLACES = ['way', 'seat', 'x0', 'x1', 'x2', 'step'], KIND = { way: 'way', seat: 'seat', x0: 'extra', x1: 'extra', x2: 'extra', step: 'step' }, kindOf = (id) => (id === 'step' ? 'step' : PARTS[id].kind);   // the low step stands on the ground: it has a place of its own and uses none of the three
const ST = { fit: { way: null, seat: null, x0: null, x1: null, x2: null, step: null }, paint: 'teal', stamp: 'cog', name: [0, 0], kept: [], tab: PICTURE ? 'extras' : 'ways', held: null, drag: null, busy: false, inDome: false, domed: false, open: false, slip: -1 };
const inv = () => ({ wayUp: ST.fit.way, seat: ST.fit.seat, extras: ['x0', 'x1', 'x2', 'step'].map((k) => ST.fit[k]).filter(Boolean) });
const now = () => ({ ...inv(), paint: ST.paint, stamp: ST.stamp, name: [...ST.name] });
const placeOf = (id) => PLACES.find((p) => ST.fit[p] === id) || null;
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b), sorted = (v) => ({ ...v, extras: [...v.extras].sort() });
const anything = () => { const n = inv(); return !!(n.wayUp || n.seat || n.extras.length); }, onBoard = () => ST.kept.some((k) => same(sorted(k), sorted(now())));
const canKeep = () => anything() && ST.kept.length < MOST && !onBoard();
const full = () => ST.kept.length >= MOST && anything() && !onBoard();   // the machine on the stand could hang only if one came down

// ---- the shed ---------------------------------------------------------------------------------------------------------------------------------------------------
const first = mission();
const Wd = makeWorld({ paint: first.paint, stamp: first.stamp }); Wd.setCordHandle(false);
setScene(Wd.s); start();
const life = alive(Wd.yard, { busy: () => ST.inDome || !!ST.drag || ST.busy });
// a click on the machine does the trick of the part under the pointer. The holder is added once, because its parts change all the time
{ const holder = Wd.inv.root.parent, probe = new THREE.Mesh(); let at = null; holder.add(probe); life.add(holder, { hover: (p) => { at = p; }, click: () => { if (!at || !Wd.inv) return; const pt = new THREE.Vector3(...at), hit = Object.entries(Wd.inv.parts).map(([id, o]) => { const b = new THREE.Box3().setFromObject(o).expandByScalar(0.04), s = b.getSize(new THREE.Vector3()); return { id, o, on: b.containsPoint(pt), v: s.x * s.y * s.z }; }).filter((q) => q.on).sort((a, b) => a.v - b.v)[0];
    if (hit) { Wd.inv.trick(hit.id); sound(partSound(hit.id), { toy: true }); } } }); holder.userData.aliveOf = probe.userData.aliveOf; holder.remove(probe); }
const el = (tag, cls, html = '') => { const e = document.createElement(tag); if (cls) e.className = cls; if (html) e.innerHTML = html; return e; };
const layer = el('div'); layer.id = 'ii'; const domeLayer = el('div'); domeLayer.id = 'dome'; domeLayer.hidden = true; view.append(layer, domeLayer);
if (PICTURE) document.body.classList.add('iw-picture');
if (!FRAMED) cornerButton({ into: view, icon: 'map', says: W.yardMap, label: W.yardMap, buttonClass: 'btn sun', map: () => { location.href = '../../game/index.html'; } });
let floNow = ''; const flo = (t) => { if (t !== floNow) { floNow = t; says([t]); } };
const restFlo = () => { if (ST.open && !ST.inDome) flo(ST.held || ST.drag ? W.held : full() ? W.full : W.open); };
// the rings and the names of the places fade while the pointer is away from the picture and nothing is held
let away = false; addEventListener('resize', () => { dialWide = dogX = 0; }); document.fonts?.ready?.then(() => { dialWide = 0; }); document.addEventListener('pointermove', (e) => { away = !view.contains(e.target); }); document.documentElement.addEventListener('pointerleave', () => { away = true; });

// the child's paint and mark, on everything that carries them
const wear = (paint, stamp) => { setChild(COL.paints[paint]); setMark(stamp, COL.paints[paint]); };
function dress() { for (const y of [dome && dome.world.yard, Wd.yard]) if (y) { y.setPaint(ST.paint); y.setStamp(ST.stamp); } drawBoardStamp(); drawTold(); }

// ---- the row of tabs, and the pegboard under it -------------------------------------------------------------------------------------------------------------
const tabRow = el('div', 'iw-tabs'); layer.append(tabRow); const tabBtn = {};
for (const [k, word] of Object.entries(W.tabs)) { const b = el('button', 'iw-tab'); b.textContent = word; b.dataset.tab = k; b.onclick = () => openTab(k); tabRow.append(b); tabBtn[k] = b; }
function openTab(k) { if (ST.busy || ST.tab === k) return; ST.tab = k; ST.held = null; sound('tick', { gain: 1 }); restFlo(); }
const PICS = Wd.partPictures([...WAYS, ...SEATS, ...EXTRAS]);
const tinPic = (p) => miniShot((g) => { const tin = group(g); cyl(tin, 0, 0, 0, 0.17, 0.17, 0.3, M('#c9ced6', { shine: 90 })); cyl(tin, 0, 0.06, 0, 0.175, 0.175, 0.17, M(COL.paints[p], { shine: 20 })); cyl(tin, 0, 0.3, 0, 0.18, 0.18, 0.03, M('#9aa4b0', { shine: 90 })); cyl(tin, 0, 0.31, 0, 0.13, 0.13, 0.03, M(COL.paints[p], { shine: 80 }));
  const h = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.012, 6, 16, Math.PI), M('#9aa4b0')); h.position.y = 0.32; tin.add(h); }, { w: 192, h: 192, pitch: 0.45, pad: 1.2 }).toDataURL('image/png');
const markPic = (n, ink = '#26355e', size = 128) => { const c = document.createElement('canvas'); c.width = c.height = size; const x = c.getContext('2d'), q = document.createElement('canvas'); q.width = q.height = size; drawStamp(q.getContext('2d'), n, size / 2, size / 2, size * 0.32, ink);   // the mark on a sheet of its own first, because its drawing cuts holes
  x.fillStyle = '#fbf3e4'; x.beginPath(); x.arc(size / 2, size / 2, size * 0.47, 0, 7); x.fill(); x.lineWidth = size * 0.06; x.strokeStyle = ink; x.beginPath(); x.arc(size / 2, size / 2, size * 0.43, 0, 7); x.stroke(); x.drawImage(q, 0, 0); return c.toDataURL(); };
const TABS = { ways: WAYS, seats: SEATS, extras: EXTRAS, paint: PAINTS, mark: STAMPS }, plates = {};
const TICK = '<svg class="tick" viewBox="0 0 28 28" aria-hidden="true"><path d="M7 15l5 5L21 9" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
for (const [tab, ids] of Object.entries(TABS)) for (const id of ids) { const look = tab === 'paint' || tab === 'mark', b = el('button', `ii-plate${look ? ' pick' : ''}`); Object.assign(b.dataset, look ? { [tab]: id } : { part: id }); b.setAttribute('aria-label', look ? id : nm(id));
  b.innerHTML = `<i class="hook"></i><img alt="" draggable="false" src="${tab === 'paint' ? tinPic(id) : tab === 'mark' ? markPic(id) : PICS[id]}">${look ? TICK : ''}`; layer.append(b); let lab = null;
  if (tab !== 'mark') { lab = el('div', `ii-told ii-plab${look ? ' paint' : ''}`); lab.textContent = look ? id : nm(id); layer.append(lab); }
  if (look) b.onclick = () => (tab === 'paint' ? choosePaint(id) : chooseStamp(id)); else b.addEventListener('pointerdown', (e) => downOnPlate(e, id)); plates[`${tab}:${id}`] = { b, lab, tab, id }; }
const plateOf = (id) => plates[`${PARTS[id].kind === 'way' ? 'ways' : PARTS[id].kind === 'seat' ? 'seats' : 'extras'}:${id}`];
function choosePaint(p) { if (ST.busy || ST.paint === p) return; ST.paint = p; dress(); sound('pock', { gain: 0.5 }); sound('splat', { gain: 0.25 }); changed(); }
function chooseStamp(n) { if (ST.busy || ST.stamp === n) return; ST.stamp = n; dress(); sound('clank', { gain: 0.35 }); changed(); }

// ---- the stand: rings, labels, the dial and its line ----------------------------------------------------------------------------------------------------------
const rings = {}, labs = {}; for (const p of PLACES) { const word = p === 'way' ? W.wayUp : p === 'seat' ? W.seat : W.extra, r = el('button', `ii-ring${p === 'way' || p === 'seat' ? '' : ' small'}`); r.dataset.place = p; r.setAttribute('aria-label', word); r.onclick = () => clickPlace(p); layer.append(r); rings[p] = r;
  const l = el('div', 'ii-told ii-plbl'); l.textContent = word; layer.append(l); labs[p] = l; }
const dial = el('div', 'ii-dial'); dial.innerHTML = `<svg viewBox="0 0 120 120" aria-hidden="true"><defs><radialGradient id="dg" cx="50%" cy="40%" r="60%"><stop offset="0" stop-color="#fffaf0"/><stop offset="1" stop-color="#e9dcc2"/></radialGradient>
  <linearGradient id="br" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e8b27c"/><stop offset=".5" stop-color="#a8602e"/><stop offset="1" stop-color="#d89a62"/></linearGradient></defs>
  <circle cx="60" cy="60" r="57" fill="url(#br)"/><circle cx="60" cy="60" r="49" fill="url(#dg)"/><g class="ticks"></g><g class="peg"><circle r="6.5" fill="#c0703f" stroke="#6e3a1a" stroke-width="2"/></g>
  <rect x="42" y="74" width="36" height="20" rx="3" fill="#26355e"/><text class="fig" x="60" y="89" text-anchor="middle">9</text>
  <g class="needle"><path d="M60 60 L57 58 L60 18 L63 58 Z" fill="#c8343a"/><circle cx="60" cy="60" r="6" fill="#3a3f4a"/></g></svg>`;
layer.append(dial); life.label(dial);
const MAXW = 32, ang = (w) => -135 + 270 * Math.min(1, w / MAXW);
{ const g = dial.querySelector('.ticks'); for (let w = 0; w <= MAXW; w += 2) { const a = (ang(w) - 90) * Math.PI / 180, r0 = w % 8 === 0 ? 38 : 42; const l = document.createElementNS('http://www.w3.org/2000/svg', 'line');
  l.setAttribute('x1', 60 + Math.cos(a) * r0); l.setAttribute('y1', 60 + Math.sin(a) * r0); l.setAttribute('x2', 60 + Math.cos(a) * 47); l.setAttribute('y2', 60 + Math.sin(a) * 47); l.setAttribute('stroke', '#3a3f4a'); l.setAttribute('stroke-width', w % 8 === 0 ? 2.4 : 1.2); g.append(l); } }
const dialLine = el('div', 'ii-told ii-dline', '<span></span><span></span>'); layer.append(dialLine); life.label(dialLine); let needle = 9, wasHeavy = false, dialWide = 0;
function weighNow(quiet) { const I = inv(), f = facts(I), w = f.weight; dial.querySelector('.fig').textContent = String(w); const peg = dial.querySelector('.peg');
  if (I.wayUp) { const a = (ang(f.carry) - 90) * Math.PI / 180; peg.setAttribute('transform', `translate(${60 + Math.cos(a) * 53} ${60 + Math.sin(a) * 53})`); peg.style.display = ''; } else peg.style.display = 'none';
  const [l1, l2] = dialLine.children; l1.textContent = W.weight(w); l2.textContent = I.wayUp ? W.carry(nm(I.wayUp), f.carry) : ''; dialWide = 0;
  const heavy = !!I.wayUp && !f.lifts; if (heavy && !wasHeavy && !quiet) sound('clank', { gain: 0.35 }); wasHeavy = heavy; Wd.setHeavy(heavy);
  const from = needle, turn = (v) => dial.querySelector('.needle').setAttribute('transform', `rotate(${ang(v)} 60 60)`); if (quiet) { needle = w; turn(w); return; }
  tw(0.5, (q) => { needle = from + (w - from) * (1 - Math.pow(1 - q, 3)) + Math.sin(q * 14) * (1 - q) * 0.4; turn(needle); }).then(() => { needle = w; turn(w); }); }
const stepAt = new THREE.Vector3();
function rebuild(quiet) { Wd.setInvention(inv()); const I = Wd.inv; if (I.parts.step && !I.inv.wayUp) I.parts.step.position.y -= I.root.position.y / I.root.scale.y;   /* with no way up the picture lifts the whole machine into the cradle; the low step stays on the ground */ weighNow(quiet); }

// ---- the drag, the name board, the board of kept inventions ----------------------------------------------------------------------------------------------------
const dragImg = el('img', 'ii-drag'); dragImg.hidden = true; layer.append(dragImg);
const dashSvg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); dashSvg.setAttribute('class', 'ii-dash'); dashSvg.innerHTML = '<line stroke="#fff" stroke-width="3" stroke-dasharray="8 7" stroke-linecap="round"/>'; layer.append(dashSvg);
const emptyWords = el('div', 'iw-empty'); emptyWords.textContent = W.empty; layer.append(emptyWords); life.label(emptyWords);
let nameBoard = null, tabs = [], slip = null; const pics = new Map();
// the picture of an invention in its own paint and mark: the yard's paint is changed for that one drawing and put back
const TW = 148, TH = 82, PH = 56; function picOf(v) { const key = JSON.stringify([v.wayUp, v.seat, v.extras, v.paint, v.stamp]); if (pics.has(key)) return pics.get(key); let src = ''; wear(v.paint, v.stamp);
  try { src = miniShot((g) => inventionWith(g, v, 'tin'), { bg: '#f3ead6', w: 396, h: 168, yaw: -0.45, pad: 1.04 }).toDataURL('image/jpeg', 0.88); } catch (e) { src = ''; } wear(ST.paint, ST.stamp); pics.set(key, src); return src; }
function drawKept() { closeSlip(); for (const t of tabs) t.remove(); tabs = ST.kept.map((v, i) => { const t = el('button', 'iw-kept', `<img alt="" draggable="false" src="${picOf(v)}"><span></span>`); t.dataset.kept = i; t.querySelector('span').textContent = nameOf(v); t.onclick = () => openSlip(i); layer.append(t); return t; }); }
function openSlip(i) { if (ST.busy) return; const was = ST.slip; closeSlip(); if (was === i) return; ST.slip = i; ST.held = null; restFlo(); sound('tick', { gain: 1 }); tabs[i].classList.add('open'); slip = el('div', 'iw-slip');
  for (const [k, word, fn] of [['stand', W.stand, () => { const v = ST.kept[i]; putOn(v); sound('clank', { gain: 0.4 }); sound('pop', { gain: 0.4 }); if (Wd.inv.inv.wayUp) Wd.snap(Wd.inv.inv.wayUp); changed(); }], ['down', W.down, () => { ST.kept.splice(i, 1); drawKept(); sound('pop', { gain: 0.5 }); changed(); }]]) {
    const b = el('button'); b.textContent = word; b.dataset.do = k; b.onclick = () => { closeSlip(); fn(); }; slip.append(b); }
  layer.append(slip); placeSlip(); }
function closeSlip() { if (slip) slip.remove(); slip = null; ST.slip = -1; for (const t of tabs) t.classList.remove('open'); }
function placeSlip() { if (!slip) return; const t = tabs[ST.slip]; if (!t) return; const w = slip.offsetWidth, h = slip.offsetHeight; slip.style.left = `${Math.max(8, t.offsetLeft - w - 8)}px`; slip.style.top = `${Math.max(6, Math.min(view.clientHeight - h - 8, t.offsetTop + t.offsetHeight / 2 - h / 2))}px`; }
document.addEventListener('pointerdown', (e) => { if (slip && !e.target.closest('.iw-slip, .iw-kept')) closeSlip(); }, true);
function putOn(v) { ST.fit = { way: v.wayUp, seat: v.seat, x0: null, x1: null, x2: null, step: v.extras.includes('step') ? 'step' : null }; v.extras.filter((e) => e !== 'step').forEach((e, i) => { ST.fit[`x${i}`] = e; }); ST.paint = v.paint; ST.stamp = v.stamp; ST.name = [...v.name]; dress(); rebuild(true); drawTold(); if (nameBoard) drawName(); }
function keepIt() { if (ST.busy || !canKeep()) return; ST.kept.push(now()); drawKept(); const t = tabs[tabs.length - 1]; place1(); t.animate([{ transform: 'translateY(-16px)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 300, easing: 'ease-out' }); t.style.zIndex = 1; t.animate([{ scale: 1 }, { scale: 1.12 }, { scale: 1 }], { duration: 400, easing: 'ease-in-out' }).finished.then(() => { t.style.zIndex = ''; }, () => {}); sound('pock', { gain: 0.5 }); changed(); }

function swingName() { if (ST.busy) return; ST.held = null; sound('clank', { gain: 0.5 }); if (nameBoard) { const n = nameBoard; nameBoard = null; n.style.pointerEvents = 'none'; n.querySelectorAll('button').forEach((b) => { b.disabled = true; }); n.animate([{ transform: 'none', opacity: 1 }, { transform: 'rotateX(80deg)', opacity: 0 }], { duration: 300, fill: 'forwards' }).finished.then(() => n.remove(), () => n.remove()); band(); restFlo(); return; }
  nameBoard = el('div', 'ii-nameboard'); nameBoard.innerHTML = `<div class="reels">${[0, 1].map((r) => `<div class="reel"><button class="ii-arrow up" data-r="${r}" data-d="up" aria-label="up"></button><span class="word"></span><button class="ii-arrow down" data-r="${r}" data-d="down" aria-label="down"></button></div>`).join('')}</div><i class="stamp"></i>`;
  for (const a of nameBoard.querySelectorAll('.ii-arrow')) { a.dataset.pressShine = 'no'; a.onclick = () => turnReel(+a.dataset.r, a.dataset.d === 'up' ? -1 : 1); }   // the arrow's head is drawn where the shine would be
  layer.append(nameBoard); drawName(); drawBoardStamp(); placeNameBoard(); nameBoard.animate([{ transform: 'rotateX(80deg)', opacity: 0 }, { transform: 'rotateX(-12deg)', opacity: 1, offset: 0.7 }, { transform: 'none' }], { duration: 650, easing: 'ease-out' }); band(); restFlo(); }
function drawName() { const ws = nameBoard.querySelectorAll('.word'); ws[0].textContent = `The ${W.reels[0][ST.name[0]]}`; ws[1].textContent = W.reels[1][ST.name[1]]; }
function drawBoardStamp() { if (nameBoard) nameBoard.querySelector('.stamp').style.backgroundImage = `url(${markPic(ST.stamp, COL.paints[ST.paint], 96)})`; }
function turnReel(r, d) { if (ST.busy || !nameBoard) return; ST.name[r] = (ST.name[r] + d + 5) % 5; drawName(); drawTold(); sound('tick', { gain: 1.2 }); sound('pock', { gain: 0.3 }); Wd.pickleLook(); nameBoard.querySelectorAll('.word')[r].animate([{ transform: `translateY(${d * 14}px)`, opacity: 0.2 }, { transform: 'none', opacity: 1 }], { duration: 200 }); changed(); }
// the name and the mark of the machine, as plain words: under the stand in the shed, and at the top of the picture in the dome
const toldShed = el('div', 'ii-told iw-name', '<img alt="" draggable="false"><span></span>'), toldDome = toldShed.cloneNode(true); layer.append(toldShed); domeLayer.append(toldDome);
function drawTold() { for (const t of [toldShed, toldDome]) { t.firstChild.src = markPic(ST.stamp); t.lastChild.textContent = nameOf(ST); } }
// the first pixel of a figure from the left, from its own corners (a box round it would be much too wide)
function leftOf(o) { const v = new THREE.Vector3(); let x = 1e9; o.updateMatrixWorld(true); o.traverse((m) => { const a = m.isMesh && m.visible && m.geometry && m.geometry.attributes.position; if (a) for (let i = 0; i < a.count; i++) x = Math.min(x, toView(v.fromBufferAttribute(a, i).applyMatrix4(m.matrixWorld))[0]); }); return x; }
let dogX = 0; function placeTold() { const on = !nameBoard && !slip && !ST.busy && anything(); vis(toldShed, on); if (!on) return; if (!dogX) dogX = leftOf(Wd.F.pickle.root); toldShed.style.left = `${Math.min(toView(Wd.anchors.cradle())[0], dogX - 6 - toldShed.offsetWidth / 2)}px`;   /* a long name moves to the left, clear of Pickle */ toldShed.style.top = `${view.clientHeight - 10 - toldShed.offsetHeight}px`; }
function placeNameBoard() { if (!nameBoard) return; const [x, y] = toView(Wd.anchors.top()); nameBoard.style.left = `${x - nameBoard.offsetWidth / 2}px`; nameBoard.style.top = `${Math.max(6, y - nameBoard.offsetHeight + 8)}px`; }

// ---- placing everything over the picture, every frame ------------------------------------------------------------------------------------------------------------
const mid = (e) => { const r = e.getBoundingClientRect(); return r.width ? [Math.round(r.left + r.width / 2), Math.round(r.top + r.height / 2)] : null; };
const vis = (e, on) => { e.style.visibility = on ? '' : 'hidden'; };
const shown = (e) => e.style.visibility !== 'hidden' && !e.hidden && e.isConnected && !layer.hidden;
const pageXY = ([x, y]) => { const r = view.getBoundingClientRect(); return [x + r.left, y + r.top]; };
let placeXY = {};
const nearest = (x, y, kind) => { let best = null, bd = 1e9; for (const p of PLACES) { if (KIND[p] !== kind) continue; const [px, py] = placeXY[p] || [0, 0], d = Math.hypot(px - x, py - y); if (d < bd) { bd = d; best = p; } } return best; };
const targets = {};
function place1() {
  const Hv = view.clientHeight, sc = Hv / 520;
  // the tabs: one row, as wide as the pegboard, 40 high, ending 4 pixels above it
  const pb = Wd.pegBox(); tabRow.style.left = `${pb.x}px`; tabRow.style.width = `${pb.w}px`; tabRow.style.top = `${pb.y - 6 * sc - 4 - 40}px`; for (const [k, b] of Object.entries(tabBtn)) b.classList.toggle('open', k === ST.tab);
  // the plates of the open tab, in two rows of four
  const pitch = pb.w / 4, plate = Math.max(56, Math.round(70 * sc)), gap = 3 * sc, open = Object.values(plates).filter((q) => q.tab === ST.tab); for (const q of open) if (q.lab) q.lab.style.width = `${pitch - 6}px`;
  const labH = Math.max(0, ...open.map((q) => (q.lab ? q.lab.offsetHeight : 0))), rowH = plate + gap + labH + 24 * sc, y0 = pb.y + (pb.h - (rowH + plate + gap + labH)) / 2 + 6 * sc;
  for (const q of Object.values(plates)) { const on = q.tab === ST.tab; vis(q.b, on); if (q.lab) vis(q.lab, on); if (!on) continue; const i = open.indexOf(q), cx = pb.x + pitch * (i % 4 + 0.5), cy = y0 + Math.floor(i / 4) * rowH + plate / 2;
    q.b.style.width = q.b.style.height = `${plate}px`; q.b.style.left = `${cx - plate / 2}px`; q.b.style.top = `${cy - plate / 2}px`; if (q.lab) { q.lab.style.left = `${cx}px`; q.lab.style.top = `${cy + plate / 2 + gap}px`; }
    if (q.tab === 'paint' || q.tab === 'mark') q.b.classList.toggle('chosen', ST[q.tab === 'paint' ? 'paint' : 'stamp'] === q.id); else { q.b.classList.toggle('empty', !!placeOf(q.id) || !!(ST.drag && ST.drag.id === q.id)); q.b.classList.toggle('held', ST.held === q.id); } }
  // the places on the stand: a ring round each place a held part can go, and round each fitted part (a click sends it back)
  const has = ST.held || (ST.drag && ST.drag.id), kind = has ? kindOf(has) : null; layer.classList.toggle('calm', away && !has);
  for (const p of PLACES) { const a = p === 'way' ? Wd.anchors.socket() : p === 'seat' ? Wd.anchors.cradle() : p === 'step' ? Wd.SG.localToWorld(stepAt.set(1.05, 0.34, 0.35)) : Wd.anchors.bracket(+p[1]), [x, y] = toView(a); placeXY[p] = [x, y];
    const fits = !!kind && KIND[p] === kind, on = !ST.busy && !slip && (fits || (!kind && !nameBoard && !!ST.fit[p])); vis(rings[p], on); rings[p].style.left = `${x}px`; rings[p].style.top = `${y}px`; rings[p].classList.toggle('filled', !!ST.fit[p]); rings[p].classList.toggle('target', fits);
    if (KIND[p] === 'extra') { const want = ST.fit[p] || ''; if (rings[p].dataset.has !== want) { rings[p].dataset.has = want; rings[p].innerHTML = want ? `<img alt="" src="${PICS[want]}">` : ''; } }
    const l = labs[p]; vis(l, !nameBoard && !slip && (p === 'step' ? fits : fits || !ST.fit[p]));   /* a name only for an empty place, or while a part of its kind is held */
     if (p === 'way') { const [, ty] = toView(Wd.anchors.top()); l.style.left = `${x - l.offsetWidth / 2}px`; l.style.top = `${Math.min(ty - l.offsetHeight + 4 * sc, y - (rings[p].offsetWidth || 64) * 0.7 - l.offsetHeight - 4)}px`; }
    else if (p === 'seat') { l.style.left = `${x - 44 * sc - l.offsetWidth}px`; l.style.top = `${y - l.offsetHeight / 2}px`; } else { l.style.left = `${x + 34 * sc}px`; l.style.top = `${y - l.offsetHeight / 2}px`; } }
  // the dial on the left post, and its line under it
  const [dx, dy] = toView(Wd.anchors.dial()), ds = Math.round(112 * sc); dial.style.width = dial.style.height = `${ds}px`; dial.style.left = `${dx - ds + 10 * sc}px`; dial.style.top = `${dy - ds / 2}px`; vis(dial, !nameBoard);
  if (!dialWide) { const most = 230 * view.clientWidth / 1280, need = () => { dialLine.style.width = 'max-content'; return Math.ceil(dialLine.getBoundingClientRect().width) + 1; }; dialLine.classList.remove('less'); let w = need(); if (w > most) { dialLine.classList.add('less'); w = need(); } dialWide = Math.min(most, w); }   // the weight on one line, and what the way up can carry under it
  const dl = Math.max(dx - ds / 2 + 10 * sc - dialWide / 2, pb.x + pb.w + 6);   /* clear of the last tab */ dialLine.style.width = `${dialWide}px`; dialLine.style.left = `${dl}px`; dialLine.style.top = `${dy + ds / 2 + 2 * sc}px`; vis(dialLine, !nameBoard);
  // the board: six tabs in two columns and three rows, or the words of the empty slate
  const cb = Wd.chalkBox(), tw2 = TW * sc, th = TH * sc, gx = (cb.w - 2 * tw2) / 3, gy = (cb.h - 3 * th) / 4; Object.assign(emptyWords.style, { left: `${cb.x}px`, top: `${cb.y}px`, width: `${cb.w}px`, height: `${cb.h}px` }); vis(emptyWords, !ST.kept.length);
  tabs.forEach((t, i) => { t.style.width = `${tw2}px`; t.style.height = `${th}px`; t.style.left = `${cb.x + gx + (i % 2) * (tw2 + gx)}px`; t.style.top = `${cb.y + gy + Math.floor(i / 2) * (th + gy)}px`; });
  const line = dashSvg.firstChild, near = ST.drag && ST.drag.moved ? nearest(ST.drag.x, ST.drag.y, kindOf(ST.drag.id)) : null; dashSvg.style.display = near ? '' : 'none'; if (near) { line.setAttribute('x1', ST.drag.x); line.setAttribute('y1', ST.drag.y); line.setAttribute('x2', placeXY[near][0]); line.setAttribute('y2', placeXY[near][1]); }
  placeNameBoard(); placeSlip(); placeTold(); }
function loop() { if (!ST.inDome) { place1(); aim(); } else if (dome) dome.place(); requestAnimationFrame(loop); }
// the places of the targets in page pixels, for the play scripts only
function aim() { for (const k of Object.keys(targets)) delete targets[k]; for (const p of PLACES) targets[`place:${p}`] = pageXY(placeXY[p]); for (const p of PLACES) targets[`ring:${p}`] = shown(rings[p]) ? mid(rings[p]) : null; for (const q of Object.values(plates)) targets[`plate:${q.id}`] = shown(q.b) && !q.b.classList.contains('empty') ? mid(q.b) : null; }

// ---- picking a part up, dragging it, and putting it on the stand ---------------------------------------------------------------------------------------------------
function downOnPlate(e, id) { if (e.button !== 0 || ST.busy || placeOf(id)) return; e.preventDefault(); const vr = view.getBoundingClientRect(), d = { id, x0: e.clientX, y0: e.clientY, x: e.clientX - vr.left, y: e.clientY - vr.top, moved: false };
  const move = (ev) => { d.x = ev.clientX - vr.left; d.y = ev.clientY - vr.top; if (!d.moved && Math.hypot(ev.clientX - d.x0, ev.clientY - d.y0) > 6) { d.moved = true; ST.drag = d; ST.held = null; startDrag(id); restFlo(); } if (d.moved) { dragImg.style.left = `${d.x}px`; dragImg.style.top = `${d.y}px`; } };
  const up = () => { for (const t of ['pointerup', 'pointercancel']) window.removeEventListener(t, up); window.removeEventListener('pointermove', move);
    if (d.moved) { ST.drag = null; document.body.classList.remove('dragging'); const p = nearest(d.x, d.y, kindOf(id)), ok = p && Math.hypot(placeXY[p][0] - d.x, placeXY[p][1] - d.y) < 62 * Math.max(1, view.clientHeight / 520); if (ok) { dragImg.hidden = true; fitPart(id, p); } else missDrop(id, d.x, d.y); }
    else { ST.held = ST.held === id ? null : id; if (ST.held) sound('tick', { gain: 1 }); restFlo(); } };
  window.addEventListener('pointermove', move); window.addEventListener('pointerup', up); window.addEventListener('pointercancel', up); }
function startDrag(id) { document.body.classList.add('dragging'); dragImg.src = PICS[id]; dragImg.hidden = false; const ds = Math.round(92 * Math.max(1, view.clientHeight / 520)); dragImg.style.width = dragImg.style.height = `${ds}px`; dragImg.style.margin = `${-ds / 2}px 0 0 ${-ds / 2}px`; sound('tick', { gain: 1 }); }
// a part let go anywhere else glides back to its peg
async function missDrop(id, x, y) { const r = plateOf(id).b.getBoundingClientRect(), vr = view.getBoundingClientRect(), tx = r.left - vr.left + r.width / 2, ty = r.top - vr.top + r.height / 2; ST.busy = true; sound('bonk', { gain: 0.25, toy: true });
  await tw(0.35, (q) => { const e = q * q * (3 - 2 * q); dragImg.style.left = `${x + (tx - x) * e}px`; dragImg.style.top = `${y + (ty - y) * e}px`; }); dragImg.hidden = true; ST.busy = false; restFlo(); }
function clickPlace(p) { if (ST.busy) return; const id = ST.held; if (id) { ST.held = null; if (KIND[p] === kindOf(id)) fitPart(id, p); else restFlo(); return; } if (ST.fit[p]) sendBack(p); }
function fitPart(id, p) { const was = ST.fit[p]; ST.fit[p] = id; rebuild(); sound(partSound(id), { gain: 0.6 }); sound('clank', { gain: 0.35 }); Wd.snap(id); if (was) sound('pop', { gain: 0.4 }); changed(); }
function sendBack(p) { ST.fit[p] = null; rebuild(); sound('pop', { gain: 0.5 }); changed(); }
document.addEventListener('pointerdown', (e) => { if (!ST.held || e.button !== 0 || e.target.closest('.ii-plate, .ii-ring, .band, .press-corner, .iw-tabs')) return; ST.held = null; sound('bonk', { gain: 0.2, toy: true }); restFlo(); }, true);

// ---- Florence's band: name, keep, the dome, and leaving -------------------------------------------------------------------------------------------------------------
const nameB = btn(W.name, 'sun ii-still', () => swingName()), keepB = btn(W.keep, 'sun ii-still', () => keepIt()), domeB = btn(W.dome, 'sun', () => toDome()), backB = btn(W.back, 'sun ii-still', () => toShed()), push = () => el('span', 'ii-push');
function band() { if (!ST.open) return; const I = inv(); nameB.classList.toggle('down', !!nameBoard); keepB.disabled = !canKeep(); keepB.classList.toggle('sun', !keepB.disabled); domeB.disabled = !I.wayUp; domeB.classList.toggle('sun', !!I.wayUp);
  domeB.classList.toggle('ii-still', ST.domed || !I.wayUp || !I.seat);   // the one travelling outline of the workshop: from the moment a way up and a seat are fitted until the dome has been visited once
  const want = ST.busy ? [] : ST.inDome ? [push(), backB, f.leaveButton] : [nameB, keepB, push(), domeB, f.leaveButton], have = [...document.getElementById('tray').children].filter((e) => e.tagName === 'BUTTON'); if (!same(have.map((e) => e.textContent), want.filter((e) => e.tagName === 'BUTTON').map((e) => e.textContent)) || !have.length) setTray(want);
  backRow.hidden = ST.inDome || ST.busy; }
function changed() { f.changed(); band(); restFlo(); }

// ---- the dome ----------------------------------------------------------------------------------------------------------------------------------------------------------
let dome = null;
const J0 = { p: Wd.F.juno.root.position.clone(), r: Wd.F.juno.root.rotation.y }, S0 = Wd.ST.position.clone(), trolley = Wd.ST.children.find((c) => c !== Wd.SG && !c.visible);
async function toDome() { if (ST.busy || !ST.fit.way) return; ST.held = null; closeSlip(); if (nameBoard) swingName(); ST.busy = true; ST.domed = true; band(); layer.style.visibility = 'hidden'; const parts = inv();
  await Wd.rollOut(); if (!ST.busy) return;
  if (!dome) dome = makeDome({ paint: ST.paint, stamp: ST.stamp, layer: domeLayer, onFilm }); dress(); ST.inDome = true; ST.busy = false; layer.hidden = true; domeLayer.hidden = false; dome.show(parts); setScene(dome.world.s); ambience('dome'); band(); flo(W.inDome); }
// Test picture T4: the ride, the wriggle and the rain carry a machine up even when it cannot lift him, which its weigh-in denies, so such a machine shows the weigh-in in their place and
// Florence says why. With no seat every film is sensible as it is (Tin Pickle rides on the bare cradle and falls off when he wriggles), so nothing takes its place
const onFilm = (k, I) => { const heavy = !facts(I).lifts; if (heavy) flo(W.heavy); return heavy ? 'weigh' : k; };   // the sentence stays: after it only the weigh-in is left (dome.js)
function toShed() { if (!ST.inDome) return; dome.stop(); ST.inDome = false; domeLayer.hidden = true; layer.hidden = false; layer.style.visibility = ''; Wd.ST.position.copy(S0); Wd.ST.scale.setScalar(1); if (trolley) trolley.visible = false;
  Wd.F.juno.root.position.copy(J0.p); Wd.F.juno.face(J0.r); Wd.F.juno.pose('lean'); setScene(Wd.s); ambience('shed'); sound('clank', { gain: 0.3 }); rebuild(true); band(); restFlo(); }

// ---- the shared frame ---------------------------------------------------------------------------------------------------------------------------------------------------
const backRow = el('div', 'iw-back'); view.append(backRow);
const read = () => ({ v: 1, stand: one(now()), kept: ST.kept.map(one) });
function write(d) { const v = d || {}; ST.held = null; closeSlip(); ST.kept = (Array.isArray(v.kept) ? v.kept : []).slice(0, MOST).map(one); putOn(one(v.stand)); drawKept(); if (ST.open) { band(); restFlo(); } }
write({ stand: first, kept: [] });
if (SAMPLE) write(sample(SAMPLE));
const f = creativeFrame({ key: SAMPLE ? 'inventions.creative.check' : REWARDS.creative.key, fresh: !!SAMPLE, read, write,
  onLeave: () => { if (dome && ST.inDome) dome.stop(); if (FRAMED) window.parent.postMessage({ impossibleInventions: 'left', part: PART }, '*'); else location.href = '../../game/index.html'; } });
f.leaveButton.classList.remove('next'); f.leaveButton.classList.add('ii-still'); backRow.append(f.undoButton, f.resetButton); backRow.hidden = true;
document.addEventListener('pointerdown', () => ambience(ST.inDome ? 'dome' : 'shed'), { once: true, capture: true });
clickLevel({ press: '.ii-ring, .ii-plate:not(.empty), .ii-arrow, .iw-tab:not(.open), .iw-kept, .iw-slip button, .ct-ctl', notNext: '.ii-still', title: false, off: (e) => e.style.visibility === 'hidden' || e.hidden || !!e.closest('[hidden]') || layer.style.visibility === 'hidden' && layer.contains(e) });

function begin() { ST.open = true; layer.style.visibility = ''; backRow.hidden = false; band(); restFlo(); }
window.fair = { part: PART, state: ST, targets, inv, read, frame: f, world: Wd, get dome() { return dome; }, toDome, toShed, get step() { return !ST.open ? 'invite' : ST.inDome ? 'dome' : ST.busy ? 'busy' : 'shed'; } };
requestAnimationFrame(loop);
if (PICTURE) { ST.open = false; const F = Wd.F; F.pickle.lookUp(0.8); F.juno.cheer(600); setTimeout(() => { window.pictured = true; }, 4000); }
else if (QS.get('invite') === 'no' || SAMPLE) begin();
else { layer.style.visibility = 'hidden';   // no names and no dial round the invitation
  invite({ id: 'inv', picture: `../../game/${REWARDS.creative.invite}`, line: REWARDS.creative.line, challenge: REWARDS.creative.challenge, onStart: begin }); }
