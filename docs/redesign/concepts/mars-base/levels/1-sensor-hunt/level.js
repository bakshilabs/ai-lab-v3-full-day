// Sensor Hunt: the steps of the level (BRIEF.md, "Step by step"). scene.js draws, words.js holds the writer's sentences, ../../hab/sensor-model.js gives every figure.
// Every figure in a sentence of Florence's is read from the instrument that shows it, so that her words and the picture always agree.
// Address words: ?at= told-1 told-2 base bunk common water air named-right named-other hunt-2 move place-vent place-door place-pillar place-sofa strip hunt-3 handover;
//   ?corner=1 puts the round map button of the joined game in its corner, for the pictures of the slips;  ?record=none keeps nothing
import { says, setTray, btn } from '../../../level-kit/shell.js';
import { runKey } from '../../../mars-chapter/shell/attempt.js';
import { pages, hold, ghost, point } from '../../../instruct/instruct.js';
import { glass, found } from '../../../discovery/discovery.js';
import { showTitle, cornerButton } from '../../../pressable/pressable.js';
import { gameRecord } from '../../../mars-chapter/shell/attempt.js';
import { DISCOVERIES } from '../../hab/discoveries.js';
import { sysPic, check, mark } from '../../hab/chain.js';
import * as MODEL from '../../hab/sensor-model.js';
import { ROOMS as BOUNDS } from '../../hab/layout.js';
import { THREE, view, QS, SPEED, AT, tw, ease, REC, sfx, el, H, R, where, place3, go, pxPer, pt, scr, under, wpos, SENSOR, airPut, airWorld, CLIP, testers, shelf, clipAt, cord, heldSize,
  THINGS, thingHome, EMEKA_AT, P, gerald, cold, tired, people, bunkLook, noorCalls, walk, spill, openBottle, runOver, hatch, layer, track, untrack, ring, px, onTick, draggable, bubble, bubbleOff, headOf, G, clock, hum, timeText,
  snap, live, breathK, begin } from './scene.js';
import { W, B, ROOM, PLACE, NAME, LABEL, TITLE, fill } from './words.js';
import { landed } from '../kit/hand.js';
import * as tune from '../../hab/tune.js';

const k0 = () => view.clientHeight / 570, sleep = (s) => tw(s, () => {});
let step = ''; const C = { nexts: 0, moveOn: 0, decisions: 0, tests: 0 }, T0 = performance.now(); let firstAction = 0, longest = 0, seenSteps = [];
const setStep = (n) => { step = n; seenSteps.push(n); };
document.addEventListener('click', (e) => { const b = e.target.closest && e.target.closest('button'); if (!b) return; const q = b.dataset.instruct; if (q === 'next' || q === 'last' || q === 'hold') C.nexts++; if (b.dataset.sh === 'go') C.moveOn++; }, true);

// ---- the state -----------------------------------------------------------------------------------------------------------------------------------
const WARM = MODEL.warmed.bunk; let h = MODEL.newHunt(1), hunt = 1; const SENS = { bunk: 21, common: 16, water: 6, air: 9, vent: 9 };   // what each sensor shows now
const F = { cards: new Set(), ev: new Set(), table: false, helpedNot: false, wet: false, chimed: false, systems: new Set(), clipped: false, bunkTested: false, named: [], testedFirst: null, steps: 0, airPlaces: [], airKept: null, third: false, air: 'vent', done1: false, quick: false, strip: [], shown: -1, noor: {} };
const record = () => ({ named: [...F.named], testedFirst: !!F.testedFirst, steps: F.steps, airPlaces: [...F.airPlaces], airKept: F.airKept, third: F.third });
const roomKey = (r) => (hunt === 2 ? 'vent' : r), sysOf = (r) => (hunt === 2 ? 'air' : MODEL.ROOMS[r].system);
const setSens = (key, v) => { SENS[key] = v; SENSOR[key].set(v); };
const say = (...a) => says(a.filter(Boolean));
const busy = async (f) => { live.busy = true; layer.classList.add('busy'); const t = performance.now(); try { await f(); } finally { live.busy = false; layer.classList.remove('busy'); longest = Math.max(longest, (performance.now() - t) / 1000 * SPEED); refresh(); } };

// a still yellow button of the band, which never takes the turning outline
const still = (label, id, fn) => { const b = btn(label, 'sh-still', fn); b.type = 'button'; b.dataset.sh = id; b.dataset.pressOwn = ''; b.dataset.press = 'quiet'; b.dataset.pressShine = 'no'; return b; };
const story = (label, id, fn) => { const b = btn(label, 'sun', fn); b.type = 'button'; b.dataset.sh = id; return b; };
const once = (f) => { let gone = false; const t0 = performance.now(); return (...a) => { if (gone || live.busy || performance.now() - t0 < 500) return; gone = true; f(...a); }; };
// waits for one of the band's buttons: list of [label, id, 'next' | 'still']
const ask = (list) => new Promise((ok) => { let gone = false; const t0 = performance.now(); setTray(list.map(([label, id, kind]) => (kind === 'next' ? story : still)(label, id, () => { if (gone || live.busy || performance.now() - t0 < 500) return; gone = true; setTray([]); ok(id); }))); });
const wholeTray = (kind = still) => setTray([kind(B.whole, 'whole', () => { if (!live.busy) toBase(); })]);
const setNext = (id) => { for (const e of layer.querySelectorAll('.next')) e.classList.remove('next'); const e = id && layer.querySelector(`[data-sh="${id}"]`); if (e) e.classList.add('next'); };

// ---- the words that stand by the instruments -----------------------------------------------------------------------------------------------------
const tells = []; const tell = (cls, html, at) => { const e = el('div', `sh-tell ${cls}`); e.innerHTML = html; track(e, at); tells.push(e); return e; }; const tellsOff = () => { while (tells.length) untrack(tells.pop()); };

// ---- the whole base ------------------------------------------------------------------------------------------------------------------------------------
const rings = {}; const ringsOff = () => { for (const n in rings) { untrack(rings[n]); delete rings[n]; } };
const FOUR = ['bunk', 'common', 'water', 'air'];
function baseTells(dash) { for (const r of FOUR) { const v = r === 'bunk' && dash ? '–' : SENS[r]; tell('base', `<i>${sysPic(MODEL.ROOMS[r].system)}</i><b>${v}</b>${r === 'common' ? `<i class="alarm">${mark('fault')}</i>` : ''}`, () => { const q = scr(wpos(SENSOR[r].root)); return [q[0] + 24 * k0(), q[1] - 2]; }); } }
function clearRoom() { F.helpedNot = false; ringsOff(); tellsOff(); cardOff(); bubbleOff(); pickOff(); cord('', false); for (const n in THINGS) THINGS[n].visible = false; for (const r in testers) toShelf(r); }
function showBase(dash = false) { clearRoom(); people('base', hunt); bunkLook(); baseTells(dash); }
const clockTo = (m) => { clock.set(m, 2); try { R.control.parts.keeper.clock(`Sol 2 ${timeText(m)}`); } catch (e) { /* Keeper's own clock stays */ } };
const alarmOn = () => R.alarms.forEach((a, i) => a.set(i === 3 ? 1 : 0));
let leave = null;   // a story button (Go on) ends the exploring
async function toBase() { if (where === 'base') return; await busy(async () => { clearRoom(); await go('base'); showBase(); }); baseStep(); }
function baseStep() { setStep('base'); say(W.W15); setTray([]); showBaseRings(); noorSpeaks(); }
function showBaseRings() { for (const r of FOUR) rings[`room-${r}`] = ring(`room-${r}`, () => scr(new THREE.Vector3(R[r].x - 0.2, BOUNDS[r].y + 0.05, -0.75)), [116 * k0(), 40 * k0()], ROOM[r], () => { if (!live.busy) enter(r); }); setNext(F.cards.size ? '' : 'room-bunk'); if (hunt === 1 && !F.cards.size) setNext('room-bunk'); }
async function enter(r) { if (r !== 'bunk' || F.cards.size) C.decisions++; act(); await busy(async () => { clearRoom(); await go(r); inRoom(r); }); }
const act = () => { if (!firstAction) firstAction = (performance.now() - T0) / 1000; };

// ---- a room ----------------------------------------------------------------------------------------------------------------------------------------------
let TS = { place: 'shelf', T: null, room: '' }, THING = { name: '', state: 'home' }, picked = '';
const hasTester = (r) => r !== 'water';
const testerValue = (r, place, t = 0, test = false) => { if (hunt === 2) return place === 'beside' ? 9 : MODEL.airAt(F.air).table; const q = readRoom(r, t, test); return place === 'beside' ? q.beside : q.middle; };
const readRoom = (r, t = 0, test = false) => MODEL.read(r, t, test, hunt, { warm: r === 'bunk' && F.done1 });
function toShelf(r) { const T = testers[r], s = shelf[r]; T.root.position.copy(s.pos); T.root.scale.setScalar(s.k); T.root.rotation.copy(s.rot); if (TS.T === T) TS.place = 'shelf'; if (landing) landing.then(() => { if (TS.place === 'shelf' || TS.T !== T) toShelf(r); }); }
const useful = (r) => (r === 'water' ? 'bucket' : r === 'air' ? 'fan' : 'mug');
function inRoom(r, o = {}) {
  setStep(hunt === 2 ? 'hunt-2' : hunt === 3 ? 'hunt-3' : r); people(r, hunt); bunkLook(); tired.list = hunt === 2 ? tired.list : []; cord(r, hasTester(r) && r !== 'common');
  const key = roomKey(r), S = SENSOR[key]; rings.sensor = ring('sensor', () => scr(S.root.getWorldPosition(new THREE.Vector3()).add(new THREE.Vector3(0, 0.05, 0))), 92 * k0(), LABEL.sensor, () => onSensor(r), true); rings.sensor.classList.add('sens');
  TS = { place: 'shelf', T: testers[r === 'common' && hunt === 2 ? 'vent' : r] || null, room: r };
  if (hasTester(r)) { for (const t of ['common', 'vent']) testers[t].root.visible = t === (hunt === 2 ? 'vent' : 'common'); TS.T.set(testerValue(r, 'shelf')); testerRing(); clipRings(r); }
  THING = { name: hunt === 2 ? '' : useful(r), state: 'home' }; if (THING.name) { const g = THINGS[THING.name]; g.visible = true; g.position.copy(thingHome(r)); g.scale.setScalar(1); thingRing(r); }
  tell('lab', `<b>${LABEL.sensor}</b>`, () => { const q = scr(wpos(S.root)); return [q[0] + (TS.place === 'beside' ? 16 : 0) * k0(), q[1] - 62 * k0()]; }).dataset.for = 'sensor';
  if (hasTester(r)) tell('lab', `<b>${LABEL.tester}</b>`, () => { const q = scr(wpos(TS.T.root)); return TS.place === 'shelf' ? [Math.max(q[0], 62 * k0()), q[1] + 56 * k0()] : hunt === 2 && TS.place === 'beside' ? [q[0] + 40 * k0(), q[1] + 55 * k0()] : [q[0] - (TS.place === 'beside' ? 24 : 0) * k0(), q[1] - 52 * k0()]; });   // beside the vent the label is under the dial, clear of the clock
  if (!o.quiet) { say(hunt === 3 ? W.W35 : fill(W.W20[sysOf(r)], { room: ROOM[r], figure: SENS[key] })); if (hunt === 1) wholeTray(); else setTray([]); }
  if (r === 'common' && hunt === 1 && !F.chimed) { F.chimed = true; sfx('chime'); } if (F.steps >= 2 && r === 'bunk' && !F.done1) { cold.step = 2; } refresh(); }
const spotOf = (r, n) => clipAt(r, n, hunt === 2);
// the places where the tester can be clipped are drawn only while it is in the hand (level.css, .aim-tester and .tester-held)
function clipRings(r) { for (const n of Object.keys(CLIP[r])) { const c = spotOf(r, n); rings[`clip-${n}`] = ring(`clip-${n}`, () => scr(c.pos), 56 * k0(), PLACE[n === 'middle' && r === 'common' ? 'table' : n], () => { if (!live.busy && picked !== 'thing') { act(); clipTo(n); } else if (picked === 'thing') thingBack(); }); } }
function testerRing() { const b = ring('tester', () => scr(wpos(TS.T.root)), 88 * k0(), LABEL.tester, () => {}); rings.tester = b; let from = 'shelf', off = null;
  draggable(b, { start() { if (live.busy) return; act(); pickOff(); from = TS.place; TS.place = 'held'; layer.classList.add('tester-held'); sfx('click'); refresh(); }, move(x, y) { if (TS.place !== 'held') return; holdAt(TS.T.root, x, y); TS.T.root.rotation.set(0, 0, 0); }, hand: () => TS.place === 'held' && [TS.T.root, [...Object.keys(CLIP[TS.room]).map((n) => spotOf(TS.room, n).pos), wpos(SENSOR[roomKey(TS.room)].root)].map(inHand)],
    drop(x, y) { layer.classList.remove('tester-held'); if (TS.place !== 'held') return; const n = nearest(x, y); if (n) return clipTo(n); sfx('drop'); say(step === 'told-2' ? W.W14.page : W.W14.away); if (from === 'shelf') home(); else clipTo(from, true); },
    pick() { if (live.busy) return; act(); const was = picked === 'tester'; pickOff(); if (!was) { picked = 'tester'; b.classList.add('picked'); layer.classList.add('aim-tester'); sfx('click'); const y0 = TS.T.root.position.y; off = 0; tw(0.25, (k) => { if (picked === 'tester') TS.T.root.position.y = y0 + 0.06 * Math.sin(k * Math.PI); }); } } });
  async function home() { TS.place = 'moving'; const s = shelf[TS.room]; await glideTo(TS.T.root, s.pos, s.k, 0.4, s.rot); TS.place = 'shelf'; TS.T.set(testerValue(TS.room, 'shelf')); refresh(); } }
function pickOff() { picked = ''; layer.classList.remove('aim-tester', 'aim-thing'); for (const e of layer.querySelectorAll('.picked')) e.classList.remove('picked'); }
// the places where a thing could go, seen from the hand: each at the hand's own distance from the eye, under the same point of the picture
const HOLD = 2.3, inHand = (p) => under(...scr(p), HOLD); let landing = null; const holdAt = (g, x, y) => { g.position.copy(under(x, y, HOLD)); if (g !== THINGS[THING.name]) g.scale.setScalar(heldSize(HOLD)); };
async function glideTo(g, pos, k, sec, rot) { const a = g.position.clone(), ka = g.scale.x, ra = g.rotation.clone(); await tw(sec, (q) => { const e = ease(q); g.position.lerpVectors(a, pos, e); g.position.z += Math.sin(e * Math.PI) * 0.25; g.scale.setScalar(ka + (k - ka) * e); const r = rot || { x: 0, y: 0, z: 0 }; g.rotation.set(ra.x + (r.x - ra.x) * e, ra.y + (r.y - ra.y) * e, ra.z + (r.z - ra.z) * e); }); }
function nearest(x, y) { let best = null, d0 = 78 * k0(); for (const n of Object.keys(CLIP[TS.room])) { const q = scr(spotOf(TS.room, n).pos), d = Math.hypot(q[0] - x, q[1] - y); if (d < d0) { d0 = d; best = n; } } const s = scr(wpos(SENSOR[roomKey(TS.room)].root)); if (!best && Math.hypot(s[0] - x, s[1] - y) < 60 * k0()) best = 'beside'; return best; }
async function clipTo(n, quiet = false, sec = 0.45) { pickOff(); const c = spotOf(TS.room, n), T = TS.T, r = TS.room; TS.place = 'moving'; refresh(); await glideTo(T.root, c.pos, c.k, sec); if (TS.T !== T || where === 'base') return; TS.place = n; sfx('clip'); const l = landing = landed(T.root); l.then(() => { if (landing === l) landing = null; }); T.set(testerValue(r, n)); refresh(); if (quiet) return;
  C.tests++; C.decisions++; F.clipped = true; F.ev.add(evKey(r)); if (hunt === 2 && n !== 'beside') F.table = true; if (r === 'bunk' && hunt === 1) F.bunkTested = true; readOut(); cardButtons(); if (n === 'beside') award('sensor.compare', T.root); noorSpeaks(); refresh(); }
function readOut() { const r = TS.room, n = TS.place, sys = sysOf(r), v = TS.T.v, sv = SENS[roomKey(r)]; if (n === 'beside') say(fill(v === sv ? W.W22.same : W.W22.differ, { sensor: sv, tester: v })); else say(fill(W.W21[sys], { figure: v, place: PLACE[n === 'middle' && r === 'common' ? 'table' : n] })); }
const award = (id, obj) => { if (AT && !QS.get('slip')) return; const p = scr(wpos(obj)), b = view.getBoundingClientRect(); found(DISCOVERIES, id, { at: [b.left + p[0], b.top + p[1]], slip: 'top' }); };

// the test thing: a drag to the sensor, or a click on it and then on the sensor
function thingRing(r) { const g = THINGS[THING.name], b = ring('thing', () => scr(wpos(g)), 84 * k0(), '', () => {}); rings.thing = b; b.setAttribute('aria-label', W.W299[THING.name]);
  draggable(b, { start() { if (live.busy) return; act(); pickOff(); THING.state = 'held'; sfx('click'); }, move(x, y) { if (THING.state === 'held') holdAt(g, x, y); }, hand: () => THING.state === 'held' && [g, [inHand(wpos(SENSOR[roomKey(r)].root))]], drop(x, y) { if (THING.state !== 'held') return; const q = scr(wpos(SENSOR[roomKey(r)].root)), k = k0(); if (x > q[0] - 130 * k && x < q[0] + 90 * k && Math.abs(q[1] + 20 * k - y) < 110 * k) testWith(r); else { sfx('drop'); say(W.W297[THING.name]); thingBack(); } },
    pick() { if (live.busy) return; act(); const was = picked === 'thing'; pickOff(); if (!was) { picked = 'thing'; b.classList.add('picked'); layer.classList.add('aim-thing'); sfx('click'); } } }); }
async function thingBack() { pickOff(); const g = THINGS[THING.name]; if (!g) return; THING.state = 'moving'; await glideTo(g, thingHome(TS.room), 1, 0.35); THING.state = 'home'; }
const tested = {};
async function testWith(r) { tune.heldBreath(); pickOff(); cardOff(); C.tests++; C.decisions++; THING.state = 'test'; F.ev.add(evKey(r)); if (r === 'bunk' && hunt === 1) F.bunkTested = true; const tray0 = hunt === 1; if (tray0) setTray([]); const g = THINGS[THING.name], key = roomKey(r), S = SENSOR[key], wasStuck = r === 'bunk' && !F.done1, full = hunt === 3 && F.wet;
  await busy(async () => { const at = wpos(S.root), z = at.z + 0.55, q = scr(at), v = r === 'water' ? wpos(R.water.parts.tank.root).add(new THREE.Vector3(0.45, 2.42, 1.0)) : pt(r, [640 + (q[0] - view.clientWidth / 2) / k0() - 4, q[1] / k0() + 74], z);
    await glideTo(g, v, 1, 0.35); const f = tested[r] ? 2 : 1; tested[r] = true; sfx(r === 'water' ? 'gurgle' : r === 'air' ? 'fan' : 'glass');
    const len = r === 'bunk' ? (TS.place === 'beside' ? 8 : 4) : r === 'common' ? 6 : r === 'water' ? (F.quick ? 2 : 7) : 3, back = r === 'bunk' ? 4 : r === 'common' ? 3 : r === 'air' ? 1.5 : 1.2; let gone = false, over = false;
    await tw(len / f, (k) => { const t = k * len, m = readRoom(r, t, true); if (r === 'water') { const tube = full ? 10 : m.tube; if (R.water.parts.tank.v !== tube) R.water.parts.tank.set(tube); if (hunt === 3 && t > 0.6 && !over) { over = true; runOver(); } const w = F.quick || full ? tube : m.sensor; if (S.v !== w) S.set(w); } else if (S.v !== m.sensor) S.set(m.sensor);
      if (TS.T && TS.place === 'beside' && TS.T.v !== m.beside) TS.T.set(m.beside);
      if (r === 'water') g.rotation.z = -1.1 * Math.min(1, t / 0.7) * (t < 1.6 ? 1 : 0); if (r === 'air' && t < back) g.rotation.z = Math.sin(t * 14) * 0.35;
      if (t >= back && !gone) { gone = true; g.rotation.z = 0; THING.state = 'moving'; const h0 = thingHome(r), p0 = g.position.clone(); tw(0.5 / f, (e) => g.position.lerpVectors(p0, h0, ease(e))); } });
    g.rotation.z = 0; g.position.copy(thingHome(r)); THING.state = 'home'; if (r === 'water') { const v0 = hunt === 3 ? 10 : 6; R.water.parts.tank.set(v0); S.set(v0); if (hunt === 3) F.wet = true; } SENS[key] = S.v; if (TS.T && TS.place === 'beside') TS.T.set(testerValue(r, 'beside')); });
  if (tray0) wholeTray(); if (r === 'water') say(F.quick ? W.W37 : hunt === 3 ? (full ? W.W36.full : W.W36.rose) : W.W23.bucket); else if (r === 'air') say(W.W23.fan); else say(wasStuck ? fill(W.W23.stuck, { figure: S.v }) : W.W23.moved); noorSpeaks(); refresh(); }

// a press on the sensor: the thing or the tester that was clicked first goes to it; with nothing in the hand its card opens
function onSensor(r) { if (live.busy) return; act(); if (picked === 'thing') return testWith(r); if (picked === 'tester') return clipTo('beside'); if (cardEl) return cardOff(); openCard(r); }
let cardEl = null; const cardOff = () => { if (cardEl) cardEl.remove(); cardEl = null; };
// the buttons at the card's foot are drawn only when the child has something to judge by: the tester clipped in this room, the test thing held to this sensor, or the cards of two rooms opened; in the second hunt, the tester clipped at the table or by the window; in the third, the bucket
const evKey = (r) => (hunt === 1 ? r : `${hunt}-${r}`), ready = (r) => (hunt === 2 ? F.table : F.ev.has(evKey(r)) || (hunt === 1 && F.cards.size >= 2));
function cardButtons(rise = true) { const c = cardEl, r = TS.room; if (!c || c.querySelector('.card-foot') || !ready(r) || F.quick) return; const f = el('div', 'card-foot'), b = (label, id, fn) => { const q = still(label, id, once(fn)); q.classList.add('card-btn'); f.append(q); };
  if (hunt === 2) { b(B.change, 'change', refitAir); b(B.move, 'move', moveAir); } else if (!(hunt === 1 && r === 'bunk' && F.done1)) b(B.misleading, 'name', () => nameIt(r)); if (rise) f.classList.add('rise'); c.append(f); }
function openCard(r) { cardOff(); const sys = sysOf(r), v = SENS[roomKey(r)], c = el('div', 'sh-card'); c.dataset.sh = 'card'; c.innerHTML = `<div class="pic">${sysPic(sys)}<span class="fig">${v}</span></div><p>${W.measures[sys]}</p>`;
  layer.append(c); cardEl = c; sfx('card'); F.cards.add(r); cardButtons(false); if (hunt < 3) F.systems.add(sys); if (F.systems.size >= 2) award('sensor.measure', SENSOR[roomKey(r)].root); if (hunt === 1) say(fill(W.W20[sys], { room: ROOM[r], figure: v })); noorSpeaks(); refresh(); }

// what shows, and which press is the most likely next one
function refresh() { if (where === 'base') return; for (const n of ['beside', 'middle', 'window']) { const e = rings[`clip-${n}`]; if (e) e.classList.toggle('taken', TS.place === n); } if (rings.tester) rings.tester.classList.toggle('seated', TS.place !== 'shelf');
  if (live.busy || moving) return; if (F.helpedNot) return setNext(''); const seen = hunt === 2 ? F.table : F.clipped; setNext(!F.cards.has(hunt === 2 ? 'vent2' : TS.room) && !cardEl ? 'sensor' : !seen && rings.tester ? 'tester' : ''); if (hunt === 2 && cardEl) { F.cards.add('vent2'); setNext(seen ? '' : 'tester'); } }

// ---- a repair, 3 seconds: Emeka walks to the right side of the sensor, so that its window is seen the whole time, takes the old one off and puts a new one on. A clipped tester stays where it is --------
const reach = (up) => { P.emeka.face(-0.38).pose('stand'); P.emeka.LA.rotation.set(-0.15, 0, -up); };   // only his arm goes to the thing at his side
async function repair(r, key, shows) { setTray([]); say(fill(W.W294, { room: ROOM[r] })); setNext(''); const S = SENSOR[key], q = scr(wpos(S.root)), sx = 640 + (q[0] - view.clientWidth / 2) / k0(), home = [EMEKA_AT[r][0][0], EMEKA_AT[r][1]]; if (THING.name) THINGS[THING.name].visible = false;
  await walk(P.emeka, r, sx + 172, r === 'bunk' ? -2.65 : -4.35, 1.1);   /* in the Bunk Room he stands in front of the right-hand bunk */ reach(1.85); sfx('repair'); const k = S.root.scale.x; await tw(1.4, (e) => { S.root.scale.setScalar(k * (e < 0.35 ? Math.max(0.02, 1 - e / 0.35) : e < 0.55 ? 0.02 : 0.02 + ((e - 0.55) / 0.45) * 0.98)); if (e >= 0.45 && S.v !== shows) S.set(shows); }); S.root.scale.setScalar(k); setSens(key, shows); await sleep(0.5); return home; }
async function emekaBack(r, home) { await walk(P.emeka, r, home[0], home[1], 0.9); P.emeka.face(0.12).pose('tray'); if (THING.name) { const g = THINGS[THING.name]; g.visible = true; g.position.copy(thingHome(r)); } }
const cost = (n) => { const was = h.gauges[h.system]; h = n; G.set(h.gauges); clockTo(h.clock); return h.gauges[h.system] < was; };

async function nameIt(r) { C.decisions++; cardOff(); bubbleOff(); const right = r === 'bunk' && hunt === 1; if (hunt === 1) F.named.push(`${r}-${sysOf(r)}`);
  if (hunt === 3) { await busy(async () => { const back = await repair(r, r, SENS.water); F.quick = true; cost(MODEL.name(h, 'water')); await emekaBack(r, back); }); setStep('named-third'); F.third = true; say(W.W37); await testQuick(); return endThird(); }
  if (right) { if (F.testedFirst === null) F.testedFirst = F.bunkTested; const src = F.bunkTested; let back; const next = MODEL.name(h, 'bunk'); await busy(async () => { back = await repair(r, 'bunk', MODEL.afterChange('bunk')); clockTo(next.clock); await sleep(0.4); });
    // the new sensor shows 9, and nothing else in the room has changed yet: the sentence is held here
    setStep('new-sensor'); layer.classList.add('busy'); say(F.testedFirst ? W.W24 : W.W25); if (!QS.get('go')) await hold([F.testedFirst ? W.W24 : W.W25], { say: says, tray: setTray, button: btn });
    await busy(async () => { await warm(back); h = next; G.set(h.gauges); await sleep(0.6); }); setStep('named-right'); if (src) award('sensor.source', SENSOR.bunk.root); setNext(''); endOne(); return; }
  const old = SENS[r]; let less = false, noor = false; await busy(async () => { const back = await repair(r, r, MODEL.afterChange(r)); less = cost(MODEL.name(h, r)); F.steps++; cold.step = h.step; bunkLook(); await emekaBack(r, back); }); setStep('named-other'); F.helpedNot = true; wholeTray(story); refresh();
  say(fill(W.W26, { figure: old }), less ? W.W290.heat : ''); bubble(NAME.emeka, W.W27, headOf(P.emeka)); if (h.step === 2 && !F.noor[1]) { F.noor[1] = true; noorWaits = true; } }
// Commander Noor's calm sentence comes with the child's next press after Emeka's, so that no sentence is taken away by a timer
let noorWaits = false; function noorSpeaks() { if (!noorWaits || hunt !== 1 || F.done1) return; noorWaits = false; if (where !== 'base') noorCalls(TS.room); bubble(NAME.noor, W.W42.bunk, headOf(P.noor)); }

// the Bunk Room gets its heat back, 6.5 seconds: Emeka turns the heater on by hand, the frost runs off, the breath stops, Idris drops his blanket on a bunk, and the new sensor climbs from 9 to 19.
// Florence's sentence W295 carries the figure that the sensor shows at that moment, so that it is true for the whole time it stands
async function warm(back) { const H0 = R.bunk.parts.heater, S = SENSOR.bunk, q = scr(wpos(H0.root)), hx = 640 + (q[0] - view.clientWidth / 2) / k0(), f0 = MODEL.FROST[cold.step]; if (cold.step >= 2) { const p0 = P.emeka.root.position, stood = [p0.x, p0.y, p0.z]; people('bunk', 1); P.emeka.at(...stood); THINGS.mug.visible = false; P.idris.at(R.bunk.x + 0.17, BOUNDS.bunk.y, -3.5).pose('stand'); }
  await walk(P.emeka, 'bunk', hx + 86, -4.2, 0.8); reach(0.9); sfx('heat'); hum.set({ heat: true, water: true, air: true }); H0.set(1); let half = false, away = false; const b0 = R.bunk.k ?? 0.16; sfx('gurgle'); const words = (v) => say(fill(W.W295, { figure: v })); words(S.v); F.done1 = true;
  await tw(5, (k) => { R.frost('bunk', f0 * (1 - ease(Math.min(1, k * 1.15)))); breathK(1 - Math.min(1, k * 2)); R.bunk.set(b0 + (0.6 - b0) * k); const v = Math.min(WARM, 9 + Math.floor(k * (WARM - 9 + 0.6))); if (S.v !== v) { setSens('bunk', v); if (TS.T && TS.place !== 'moving') TS.T.set(v); words(v); } if (k > 0.25 && !away) { away = true; emekaBack('bunk', back); } if (k > 0.72 && !half) { half = true; cold.on = false; bunkLook(); sfx('blanket'); } }); cold.on = false; bunkLook(); breathK(0); setSens('bunk', WARM); if (TS.T) TS.T.set(WARM); words(WARM); P.idris.cheer(); tune.bright(); }
async function endOne() { layer.classList.add('busy'); cardOff(); pickOff(); const go1 = await ask([[B.go, 'go', 'next']]); if (go1) startTwo(); }

// ---- the second hunt ------------------------------------------------------------------------------------------------------------------------------------------
async function startTwo(o = {}) { await busy(async () => { clearRoom(); hunt = 2; h = MODEL.newHunt(2); F.clipped = false; tired.list = ['mei']; gerald.droop(1); R.common.parts.vent.set(1); G.set(h.gauges); clockTo(h.clock); setSens('vent', 9); F.table = false; F.helpedNot = false; if (o.now) place3('common'); else { if (where !== 'base') await go('base'); await go('common'); } people('common', 2); setSens('bunk', WARM); });
  setStep('hunt-2-told'); layer.classList.add('busy'); if (!o.skip) await hold([W.W28], { say: says, tray: setTray, button: btn }); layer.classList.remove('busy');
  inRoom('common', { quiet: true }); const c = spotOf('common', 'beside'); TS.T.root.position.copy(c.pos); TS.T.root.scale.setScalar(c.k); TS.T.root.rotation.set(0, 0, 0); TS.place = 'beside'; TS.T.set(9); F.cards.delete('vent2'); setTray([]); readOut(); sfx('keeper'); bubble(NAME.keeper, W.W29, px(380, 100), { plain: true, wide: 280 * k0() }); refresh(); }
async function refitAir() { C.decisions++; cardOff(); bubbleOff(); let less = false; await busy(async () => { const back = await repair('common', 'vent', 9); less = cost(MODEL.refit(h)); await emekaBack('common', back); tired.list = [...MODEL.YAWNERS[h.step]]; }); setStep('changed-air'); F.helpedNot = true; refresh(); say(W.W30, less ? W.W290.air : ''); await noorAir(); }
// at the third step Commander Noor walks to the air bottle and turns its hand wheel, and then tells the child that there is no rush
async function noorAir() { if (!h.moved || F.noor[2]) return; F.noor[2] = true; await busy(openBottle); noorCalls('common'); bubble(NAME.noor, W.W42.common, headOf(P.noor)); }
let moving = false;
// what hangs in a free place: a pale drawing of the air sensor, so that the square reads as "the sensor could hang here"
const GHOST = '<svg viewBox="0 0 60 60" aria-hidden="true"><rect x="9" y="6" width="42" height="48" rx="7" fill="#fff" fill-opacity=".45"/><rect x="16" y="12" width="28" height="22" rx="3" fill="#1b2233" fill-opacity=".3"/><circle cx="30" cy="44" r="6" fill="none" stroke="#2f9d5b" stroke-opacity=".8" stroke-width="4"/></svg>';
function moveAir() { C.decisions++; cardOff(); bubbleOff(); stripOff(); moving = true; setStep('move'); setTray([]); say(W.W296); if (rings.sensor) { untrack(rings.sensor); delete rings.sensor; } for (const n of ['beside', 'middle', 'window']) if (rings[`clip-${n}`]) { untrack(rings[`clip-${n}`]); delete rings[`clip-${n}`]; } if (rings.tester) { untrack(rings.tester); delete rings.tester; }
  const S = SENSOR.vent; let act1 = false; const goTo = (p) => { if (live.busy || act1) return; act1 = true; placeAir(p); };
  for (const p of MODEL.PLACES) if (p !== F.air) rings[`put-${p}`] = ring(`put-${p}`, () => scr(airWorld(p)), 92 * k0(), W.W299[p], () => goTo(p), true); for (const p in W.W299) if (rings[`put-${p}`]) { rings[`put-${p}`].classList.add('put'); rings[`put-${p}`].innerHTML = GHOST; }
  rings.lift = ring('lift', () => scr(wpos(S.root)), 92 * k0(), LABEL.sensor, () => {}, true); rings.lift.classList.add('sens'); let from = null, t1 = 0;
  draggable(rings.lift, { start() { setNext(''); from = S.root.position.clone(); S.root.rotation.set(0, 0, 0); sfx('click'); }, move(x, y) { S.root.position.copy(under(x, y, HOLD)); S.root.scale.setScalar(0.42); }, hand: () => [S.root, MODEL.PLACES.map((p) => inHand(airWorld(p)))], drop(x, y) { let b = null, d0 = 95 * k0(); for (const p of MODEL.PLACES) { const q = scr(airWorld(p)), d = Math.hypot(q[0] - x, q[1] - y); if (d < d0) { d0 = d; b = p; } } if (b && b !== F.air) return goTo(b); sfx('drop'); say(W.W298); glideTo(S.root, from, 1, 0.35).then(() => airPut(F.air)); },
    pick() { if (live.busy || performance.now() - t1 < 500) return; t1 = performance.now(); sfx('click'); if (rings.lift.classList.contains('picked')) return goTo(F.air);   /* the ring of the place it hangs at is its own ring: a second click leaves it there and tries that place */ setNext(''); rings.lift.classList.add('picked'); layer.classList.add('aim-put'); } }); setNext('lift'); }
// how the room looks with the sensor at a place: used by the film's end, by the strip and by ?at=
function lookAir(p) { const a = MODEL.airAt(p); F.air = p; airPut(p); SENSOR.vent.root.scale.setScalar(1); setSens('vent', a.then); testers.vent.set(a.table); tired.rub = a.mei === 'rubs her eyes'; tired.list = a.mark === 'tick' ? [] : MODEL.YAWNERS[h.helped ? 0 : h.step].filter((n) => n !== 'mei' || !tired.rub); if (!tired.rub) P.mei.pose('tray'); P.mei.mood(a.mark === 'tick' ? 'smile' : 'tired'); gerald.droop({ up: 0, half: 0.5, droops: 1 }[a.gerald]); R.common.parts.vent.set(a.ribbons ? 2 : a.keeper === 'nothing' ? 0.7 : 1.1); return a; }
async function placeAir(p, o = {}) { tune.heldBreath(); moving = false; layer.classList.remove('aim-put'); C.decisions++; ringsOff(); bubbleOff(); setTray([]); const again = F.airPlaces.includes(p), f = again ? 2 : 1, a = MODEL.airAt(p); let less = false, pict;
  await busy(async () => { say(W.W301); const S = SENSOR.vent, T = testers.vent; const c = clipAt('common', 'middle', true); const v = airWorld(p), turn = new THREE.Euler(0, { vent: 0, door: -0.95, pillar: 0, sofa: 0.9 }[p], 0); await Promise.all([glideTo(S.root, v, 1, 0.8 / f, turn), glideTo(T.root, c.pos, c.k, 0.8 / f)]); TS.place = 'middle'; airPut(p); landed(S.root); F.air = p; sfx('repair'); S.set(a.shows); T.set(4); say(fill(W.W21.air, { place: PLACE.table, figure: 4 }));   /* true for the whole film: it says what the tester showed when the sensor was put there */ tired.list = ['mei']; tired.rub = false; gerald.droop(1);
    await sleep(1.4 / f); if (a.keeper !== 'nothing') { sfx('fan'); R.common.parts.vent.set(a.ribbons ? 2 : 1.1); } const d0 = 1, d1 = { up: 0, half: 0.5, droops: 1 }[a.gerald];
    await tw(4.2 / f, (k) => { const e = ease(k), sv = Math.round(a.shows + (a.then - a.shows) * e), tv = Math.round(4 + (a.table - 4) * e); if (S.v !== sv) S.set(sv); if (T.v !== tv) T.set(tv); gerald.droop(d0 + (d1 - d0) * e); if (e > 0.6 && a.mark === 'tick') tired.list = []; }); less = cost(MODEL.move(h, p)); lookAir(p); pict = await snap(); if (a.mark === 'tick') { P.mei.cheer(); sfx('leaf'); tune.bright(); } await sleep(0.8 / f); if (a.mark === 'tick') P.mei.pose('tray'); });
  F.airPlaces.push(p); addStrip(p, a, pict); setStep(`place-${p}`); say(W.place[p][0], less && p === 'vent' ? W.W290.air : ''); F.shown = F.strip.findIndex((q) => q.p === p); const third = h.moved && !F.noor[2]; if (third) await noorAir(); drawStrip(); stripTray(); }

// ---- the result strip: paper on the Common Room's table -----------------------------------------------------------------------------------------------------------
let stripEl = null; const stripOff = () => { if (stripEl) stripEl.remove(); stripEl = null; layer.classList.remove('has-strip'); };
function addStrip(p, a, pict) { const old = F.strip.find((q) => q.p === p); if (old) { old.pict = pict; return; } F.strip.push({ p, a, pict }); }
function drawStrip() { stripOff(); const e = el('div', 'sh-strip'); e.dataset.sh = 'strip'; const row = el('div', 'row'); e.append(row); F.strip.forEach((q, i) => { const c = el('button', `try${i === F.shown ? ' on' : ''}`); c.type = 'button'; c.dataset.sh = `try-${q.p}`; c.dataset.pressOwn = ''; c.dataset.press = 'quiet'; c.dataset.pressShine = 'no'; const pic = el('span', 'pict'); if (q.pict) { const im = document.createElement('canvas'); im.width = q.pict.width; im.height = q.pict.height; im.getContext('2d').drawImage(q.pict, 0, 0); pic.append(im); } const t = el('span', 'txt'); t.append(el('span', '', W.place[q.p][1])); const m = el('i', 'mk'); m.innerHTML = check(q.a.mark); t.append(m); c.append(pic, t); c.onclick = () => { if (live.busy) return; sfx('card'); F.shown = i; lookAir(q.p); say(W.place[q.p][0]); drawStrip(); stripTray(); }; row.append(c); });
  e.append(el('p', 'cost', fill(W.W289, { time: timeText(h.clock), system: 'air', figure: h.gauges.air }))); layer.append(e); stripEl = e; layer.classList.add('has-strip'); }
function stripTray() { const q = F.strip[F.shown], good = q.a.mark === 'tick'; const keep = good ? story(B.keep, 'keep', once(keepIt)) : still(B.keep, 'keep', once(keepIt)); setTray([still(B.another, 'another', once(() => { bubbleOff(); moveAir(); })), keep]); }
async function keepIt() { F.airKept = F.strip[F.shown].p; bubbleOff(); C.decisions++; sfx('stamp'); lookAir(F.airKept); setStep('kept'); say(W.place[F.airKept][0]); save(); const a = await ask([[B.third, 'third', 'still'], [B.go, 'go', 'next']]); stripOff(); if (a === 'third') startThree(); else handover(); }

// ---- the third hunt, which is offered --------------------------------------------------------------------------------------------------------------------------------
async function startThree(o = {}) { C.decisions++; await busy(async () => { clearRoom(); stripOff(); hunt = 3; tired.list = []; tired.rub = false; const g = MODEL.newHunt(3); h = { ...g, clock: Math.max(h.clock, g.clock) }; G.set(h.gauges); clockTo(h.clock); F.quick = false; F.wet = false; F.cards.delete('water'); setSens('water', MODEL.read('water', 0, false, 3).sensor); R.water.parts.tank.set(MODEL.read('water', 0, false, 3).tube); tested.water = false; spill(true); if (o.now) place3('water'); else { await go('base'); await go('water'); } inRoom('water'); }); sfx('gurgle'); refresh(); }
async function testQuick() { await sleep(1.0); await testWith('water'); }
async function endThird() { layer.classList.add('busy'); const g = await ask([[B.go, 'go', 'next']]); if (g) handover(); }

// ---- the hand-over ------------------------------------------------------------------------------------------------------------------------------------------------------
async function handover(o = {}) { spill(false); await busy(async () => { clearRoom(); stripOff(); tired.list = []; tired.rub = false; cold.on = false; hunt = 1; F.done1 = true; if (o.now) place3('base'); else await go('base'); setSens('bunk', WARM); showBase(true); hum.set({ heat: true, water: true, air: true }); }); setStep('handover'); say(fill(W.W38, { figure: SENS.bunk })); setTray([]); save(); await hatch(); try { gameRecord('marsbase').finish(1); } catch (e) { /* the device keeps nothing */ }
  await ask([[B.go, 'go', 'next']]); setStep('end'); try { parent.postMessage({ marsBase: 'end', part: 'hunt' }, '*'); } catch (e) { /* alone */ } if (parent === window) location.href = location.pathname; }
let saved = false; function save() { if (AT || QS.get('record')) return; try { const v = record(); if (!saved && REC.read().hunt === undefined) { REC.putFirst('hunt', v); saved = true; } else if (saved) REC.put('hunt', v); else { REC.add('huntTries', v); saved = null; } } catch (e) { /* the device keeps nothing */ } }

// ---- the two instruction pages -------------------------------------------------------------------------------------------------------------------------------------------------
let tried = false;
const toPage = (o) => () => { const r = view.getBoundingClientRect(), q = scr(o()); return { x: r.left + q[0], y: r.top + q[1] }; };
const PAGES = [
  { say: [W.W13], show() { setStep('told-1'); if (!C.chimed) { C.chimed = true; sfx('chime'); } clearRoom(); if (where !== 'base') place3('base'); showBase(); setTray0(); point(FOUR.map((r) => () => { const q = toPage(() => wpos(SENSOR[r].root))(); return { ...q, r: 26 * k0() }; })); }, hide() { point(null); } },
  { say: [W.W14.page], show() { setStep('told-2'); layer.classList.add('page'); tellsOff(); clearRoom(); place3('air'); people('air', 1); P.idris.root.visible = false; cord('air', true); TS = { place: 'shelf', T: testers.air, room: 'air' }; testers.air.set(8); testerRing(); clipRings('air'); untrack(rings['clip-beside']); delete rings['clip-beside']; for (const n in rings) rings[n].dataset.instructTry = ''; tell('lab', `<b>${LABEL.tester}</b>`, () => { const q = scr(wpos(TS.T.root)); return TS.place === 'shelf' ? [Math.max(q[0], 62 * k0()), q[1] + 56 * k0()] : [q[0], q[1] - 54 * k0()]; }); setNext('tester'); },
    hide() { setNext(''); layer.classList.remove('page'); }, tryIt: { ready: () => { if (TS.place === 'middle') tried = true; return tried && TS.place !== 'moving'; }, showMe: async () => { await ghost([{ at: toPage(() => wpos(testers.air.root)), press: true }, { at: toPage(() => clipAt('air', 'middle').pos), press: true, ms: 900, then: () => clipTo('middle', true) }]); tried = true; } } },
];
const setTray0 = () => {};
async function told(from) { hum.set({ water: true, air: true }); const run = pages(PAGES, { say: says, tray: setTray, button: btn, seen: runKey('marsbase', 'marsbase.hunt.told') }); for (let i = 0; i < from; i++) { const b = document.querySelector('[data-instruct="next"]'); if (b) b.click(); } await run; point(null); F.clipped = false; C.tests = C.decisions = 0; await busy(async () => { clearRoom(); if (where !== 'base') await go('base'); showBase(); }); baseStep(); }

// ---- where a press goes, for the mouse script only: it finds things and presses with the mouse -------------------------------------------------------------------------------
const targets = () => { const out = {}; if (!live.busy) for (const e of document.querySelectorAll('[data-sh], [data-instruct]')) { if (e.tagName !== 'BUTTON') continue; const b = e.getBoundingClientRect(), cs = getComputedStyle(e); if (!b.width || cs.visibility === 'hidden' || cs.pointerEvents === 'none' || cs.display === 'none') continue; out[e.dataset.sh || `instruct-${e.dataset.instruct}`] = [Math.round(b.left + b.width / 2), Math.round(b.top + b.height / 2)]; } return out; };
const people2 = () => Object.fromEntries(Object.entries(P).filter(([, p]) => p.root.visible).map(([n, p]) => { const a = scr(wpos(p.root)), b = scr(wpos(p.head).add(new THREE.Vector3(0, 0.55, 0))); return [n, { x: Math.round(a[0]), top: Math.round(b[1]), tall: Math.round(a[1] - b[1]) }]; }));
let pokes = 0; for (const t of H.things) if (t.poke) { const f = t.poke; t.poke = (...a) => { pokes++; return f(...a); }; }   // counted for the mouse script only
const near = (t) => { const v = wpos(t.hit), B0 = BOUNDS[where]; return where === 'base' || (B0 && v.x > B0.x0 && v.x < B0.x1 && v.y > B0.y - 0.2 && v.y < B0.y + B0.h && v.z > -5.4 && v.z < 0.6); };
window.hab = { get pokes() { return pokes; }, get step() { return step; }, get targets() { return targets(); }, get busy() { return live.busy; }, get counts() { return { ...C, firstAction, longest, seconds: (performance.now() - T0) / 1000 }; }, record, get steps() { return seenSteps; }, state: () => ({ sensor: { ...SENS }, tester: TS.T ? TS.T.v : null, place: TS.place, hunt, clock: h.clock, gauges: { ...h.gauges }, step: h.step, thing: THING.state, picked }), people: people2, toys: () => H.things.filter((t) => { for (let q = t.hit; q; q = q.parent) if (q !== t.hit && q.visible === false) return false; return !!t.hit && near(t); }).map((t) => ({ kind: t.kind, at: scr(wpos(t.hit)) })), pose: (kind) => H.things.filter((t) => t.kind === kind).map((t) => t.root.position.y.toFixed(3)).join() };

// ---- the order of the level, and the names for ?at= ----------------------------------------------------------------------------------------------------------------------------
async function main() {
  glass(DISCOVERIES, { slip: 'top' }); setSens('bunk', 21); alarmOn(); G.set(h.gauges); clockTo(h.clock); bunkLook(); place3('base'); begin(); hum.set({ water: true, air: true });
  if (QS.get('corner')) cornerButton({ into: view, buttonClass: 'btn sun', map: () => {} });
  const drawn = async () => { for (let i = 0; i < 4; i++) await new Promise((ok) => requestAnimationFrame(ok)); };   // the camera stands in its place before anything is measured on the picture
  const sample = () => { F.done1 = true; cold.on = false; F.named = ['bunk-heat']; F.testedFirst = true; SENS.bunk = WARM; SENSOR.bunk.set(WARM); h = MODEL.move(MODEL.newHunt(2), 'pillar'); G.set(h.gauges); clockTo(h.clock); };
  if (!AT || AT.startsWith('told')) { if (!AT) showTitle(view, ...TITLE, 3000); return told(AT === 'told-2' ? 1 : 0); }
  if (AT === 'base') { showBase(); return baseStep(); }
  if (FOUR.includes(AT)) { place3(AT); inRoom(AT); if (QS.get('clip')) await clipTo(QS.get('clip'), false, 0.01); if (QS.get('card')) openCard(AT); if (QS.get('hand')) { const b = rings.tester, r = b.getBoundingClientRect(); for (const t of ['pointerdown', 'pointerup']) b.dispatchEvent(new PointerEvent(t, { button: 0, clientX: r.left + 40, clientY: r.top + 40, pointerId: 1 })); } return; }
  if (AT === 'named-right') { F.bunkTested = QS.get('untested') ? false : true; place3('bunk'); inRoom('bunk'); if (QS.get('worst')) cold.step = 2; await drawn(); return nameIt('bunk'); }
  if (AT === 'named-other') { place3('common'); if (QS.get('worst')) { h = MODEL.name(h, 'common'); } inRoom('common'); await drawn(); return nameIt('common'); }
  sample(); bunkLook();
  if (AT === 'hunt-2') return startTwo({ now: true, skip: !QS.get('told') });
  if (AT === 'move' || AT.startsWith('place-') || AT === 'strip') { await startTwo({ now: true, skip: true }); if (AT === 'move') return moveAir(); if (AT === 'strip') { for (const p of ['vent', 'door', 'sofa', 'pillar'].slice(-(+QS.get('n') || 4))) { moveAir(); await placeAir(p); } setStep('strip'); return; } moveAir(); return placeAir(AT.slice(6)); }
  if (AT === 'hunt-3') { await startThree({ now: true }); if (QS.get('bucket')) { F.ev.add('3-water'); await testWith('water'); if (QS.get('card')) openCard('water'); } return; }
  if (AT === 'handover') return handover({ now: true });
}
tune.low(); main();
