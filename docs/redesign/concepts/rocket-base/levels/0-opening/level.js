// The opening of Rocket Base, "It passed the ordinary test" (levels/0-opening/BRIEF.md), on the shared world files (../../../world/), the world map of
// ../../../city-streets/journey/world.js, the game's shared base (../../base/) and the level kit.
// Two scenes: the world map with the capsule's ride (made only for the title screen, the map and the ride), and the launch lawn (lawn.js), which is
// built once, when the convoy arrives, and never behind the title screen or the map. Every sentence comes from BRIEF.md or ../../WORDS-WRITTEN.md
// (W1 to W3); the few places where no sentence is written use the nearest written one and are listed in ../../game/NEW-WORDS.md.
// ?at=<name> opens one step alone (title, map, ride, told-1, paint, patch, ordinary, passed, asked, unusual, idea, end); ?speed=N plays the animations
// faster, for checking only; ?begin=lawn is a real play that starts on the launch lawn, with no title, no map and no ride (a later attempt, after
// "Replay Mission"); ?next=<words> names the last button inside the joined game; ?record=none never writes to the device.
import { says, setTray, btn, setPlace } from '../../../level-kit/shell.js';
import { THREE, newScene, setScene, start, QS, cam, view, plate, drawSky, tw, wait, SPEED } from '../../../level-kit/stage.js';
import { beep } from '../../../level-kit/sound.js';
import { setSpeed, reduced, unitFor } from '../../../engage/base.js';
import { hold as holdDown } from '../../../engage/hand.js';
import { chord } from '../../../engage/sound.js';
import { makeBursts } from '../../../engage/burst.js';
import { breath } from '../../../engage/breath.js';
import { pages, hold, point } from '../../../instruct/instruct.js';
import { glass } from '../../../discovery/discovery.js';
import { showTitle } from '../../../pressable/pressable.js';
import { buildWorld } from '../../../city-streets/journey/world.js';
import { worldState } from '../../../world/state.js';
import { chapterSigns, MAP2 } from '../../../world/signs2.js';
import { arrive as arriveMap, mapLook } from '../../../world/arrive.js';
import { titleBeat } from '../../../world/title.js';
import { DISCOVERIES } from '../../base/discoveries.js';
import { briefing } from '../../../explorer/briefing.js';
import { mission } from '../../../explorer/record.js';
import { speakable } from '../../../explorer/speak.js';
import { REWARDS } from '../../game/rewards-data.js';
import * as REC from '../../base/record.js';
import { BANDS } from '../../base/mats.js';
import { PATCHES, patchTexture } from '../../base/rocket.js';
import { sfx as sfx0, loop } from '../../base/base-sound.js';
import { TIMES, rideCam } from './route.js';
import { buildConvoy } from './convoy.js';
import { buildLawn, ROCKET } from './lawn.js';

// ---- the words (BRIEF.md and ../../WORDS-WRITTEN.md) ---------------------------------------------------------------------------------------------
const W = {
  map: 'The whole city has built one last thing: a rocket. Its capsule is setting off by road now. Shall we ride with it?',
  W1: 'Click the sign “Rocket Base” and we will ride with the capsule.',
  ride: 'This is the capsule of the rocket Kestrel. Two astronauts will sit inside it.',
  skip: 'Skip the ride',
  imani1: 'Welcome, Test Director. Kestrel launches in two days. First, it needs your colour.',
  told1: 'Rocket Base is at the far end of the land, beside the sea.',
  paint: 'Choose a colour for Kestrel. Click a tin of paint.',
  patch: 'Now choose a patch for the mission. The astronauts will wear it too.',
  mine: 'That is my rocket',
  tick1: 'Ordinary test. Calm air. Light load. Steady stand. Ready.',
  tickLines: ['Ordinary test.', 'Calm air.', 'Light load.', 'Steady stand.', 'Ready.'],
  plunger: 'This is Tick, the countdown computer. Tick runs the ordinary test. Press the plunger to launch the model.',
  tick2: 'Test passed. Kestrel is ready.',
  W2: 'The model landed on the mat, so Tick’s ordinary test is passed.',
  imani2: 'Zara, Tomas. Would you sit on top of it now?',
  W3: 'Zara and Tomas are the two astronauts who will sit on top of the real Kestrel.',
  zara: 'I would like a few more tests first, please.',
  unusual: 'Tick tested an ordinary day. Launch day might not be ordinary. Choose one unusual thing and launch again.',
  named: { gust: 'A gust of wind.', load: 'A heavy load.', shake: 'A shaking start.' },
  tick3: 'That was not on my list.',
  // the idea, made from the choice: the brief writes the gust in full and says "or a heavy load or a shaking start"; the two other forms are the nearest
  // written sentence with the thing put in its place, and are listed in ../../game/NEW-WORDS.md for the writer
  idea: { gust: 'The model passed the ordinary test. Then it met a gust of wind, and it had never been tested in a gust.',
    load: 'The model passed the ordinary test. Then it met a heavy load, and it had never been tested with a heavy load.',
    shake: 'The model passed the ordinary test. Then it met a shaking start, and it had never been tested with a shaking start.' },
  more: 'You can try the other two as well, or go on.',
  goOn: 'Go on',
  imani3: 'That is why Kestrel has four tests before launch day, and you are in charge of them. We try to make it go wrong here, so that it cannot go wrong up there.',
  end: 'The first test is the engine. Gus is waiting on the cliff.',
  clock: 'Launch in 2 days',
  playAgain: 'Play again', next: 'Next',
  who: { imani: 'Imani', zara: 'Zara', tick: 'Tick' },
  colours: { coral: 'coral', teal: 'teal', violet: 'violet', sky: 'sky blue', leaf: 'leaf green' },
  patches: { kestrel: 'a kestrel hovering', comet: 'a comet', star: 'a compass star', lighthouse: 'a lighthouse' },
  level: 'The opening', game: 'Rocket Base',
};
const COLOURS = ['coral', 'teal', 'violet', 'sky', 'leaf'];
const KINDS = ['gust', 'load', 'shake'];

const PART = 'opening', AT_ = QS.get('at'), NEXT = QS.get('next'), FRAMED = (() => { try { return window.parent !== window; } catch (e) { return true; } })();
const STEPS = ['title', 'map', 'ride', 'told-1', 'paint', 'patch', 'ordinary', 'passed', 'asked', 'unusual', 'idea', 'end'];
const RIDE_KEY = 'rocketbase.ride.seen';
const store = { get(k) { try { return localStorage.getItem(k) === '1'; } catch (e) { return false; } }, set(k) { try { localStorage.setItem(k, '1'); } catch (e) { /* the level still plays */ } } };
// the title shows on a new game only: once the ride has been seen, the level opens on the world map and offers "Skip the ride"
const LAWN = QS.get('begin') === 'lawn' && !AT_, at = STEPS.includes(AT_) ? AT_ : LAWN ? 'land' : (store.get(RIDE_KEY) ? 'map' : 'title'), JOURNEY = ['title', 'map', 'ride'].includes(at);
const NOWRITE = !!AT_ && AT_ !== 'paint' || QS.get('record') === 'none';
setPlace({ number: 12, town: W.game, level: W.level, label: '' });
{ const lb = document.getElementById('label'); if (lb) lb.hidden = true; }
const sfx = (n) => { try { return sfx0(n); } catch (e) { return false; } };

// ---- the state, the counts and what the play script reads ----------------------------------------------------------------------------------------
const ST = { step: at, phase: 'boot', busy: false, colour: null, patch: null, tried: [], current: null, ran: {}, lawnBuilt: false, skipped: false };
const C = { moveOn: 0, decisions: 0, nexts: 0, longestWait: 0, firstAction: null, firstTin: null, ride: 0 };
const T0 = performance.now(); let waitFrom = null, paintFrom = null;
const busyFrom = () => { if (waitFrom === null) waitFrom = performance.now(); ST.busy = true; };
const readyAgain = () => { ST.busy = false; if (waitFrom !== null) { C.longestWait = Math.max(C.longestWait, Math.round((performance.now() - waitFrom) / 100) / 10); waitFrom = null; } };
const firstActed = () => { if (C.firstAction === null) C.firstAction = Math.round((performance.now() - T0) / 100) / 10; };
const setStep = (n) => { ST.step = n; document.body.dataset.step = n; };
document.addEventListener('click', (e) => { const b = e.target.closest && e.target.closest('[data-instruct]'); if (!b) return; const k = b.dataset.instruct; if (k === 'next' || k === 'last' || k === 'hold') C.nexts++; }, true);
const tell = (what) => { try { if (FRAMED) window.parent.postMessage({ rocketBase: what, part: PART }, '*'); } catch (e) { /* played by itself */ } };
const sayNow = (p) => says([].concat(p).filter(Boolean));
const H = (words, next = W.next) => hold([].concat(words), { say: sayNow, tray: setTray, button: btn, next });
const saveRecord = () => { if (NOWRITE) return; try { REC.save('patch', { colour: ST.colour, patch: ST.patch, tried: ST.tried.slice() }); } catch (e) { /* the device keeps nothing */ } };

// ---- the layer over the picture --------------------------------------------------------------------------------------------------------------------
const ov = document.createElement('div'); ov.id = 'ov'; view.append(ov);
const el = (tag, cls, html = '', parent = ov) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html) e.innerHTML = html; if (parent) parent.append(e); return e; };
// a yellow thing that is pressable but still: no turning outline and no shine. Only the most likely next press has the outline (setNext)
const still = (b) => { b.dataset.pressOwn = ''; b.dataset.press = 'quiet'; b.dataset.pressShine = 'no'; b.dataset.pressRing = 'no'; b.classList.remove('next'); return b; };
let nextEl = null;
function setNext(b) { if (nextEl === b) return; if (nextEl) still(nextEl); nextEl = b || null; if (b) { delete b.dataset.pressOwn; delete b.dataset.press; delete b.dataset.pressShine; delete b.dataset.pressRing; b.classList.add('next'); } }
const sp = () => { const e = document.createElement('span'); e.className = 'act-sp'; return e; };
const fadeEl = el('div', 'rb-fade'); if (LAWN) { fadeEl.style.transition = 'none'; fadeEl.style.opacity = '1'; }
const zone = (label, fn) => { const b = el('button', 'zone'); b.type = 'button'; b.setAttribute('aria-label', label); b.hidden = true; still(b); b.onclick = (e) => { e.stopPropagation(); fn(e); }; return b; };
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), lerp = (a, b, k) => a + (b - a) * k, mix3 = (p, q, k) => p.map((v, i) => v + (q[i] - v) * k);
const smooth = (t) => { t = clamp(t); return t * t * t * (t * (t * 6 - 15) + 10); };
const V = new THREE.Vector3(), BX = new THREE.Box3();
const scr = (p) => { V.copy(p).project(cam); return [(V.x + 1) / 2 * view.clientWidth, (1 - V.y) / 2 * view.clientHeight, V.z]; };
const boxPx = (obj) => { BX.setFromObject(obj); let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
  for (const x of [BX.min.x, BX.max.x]) for (const y of [BX.min.y, BX.max.y]) for (const z of [BX.min.z, BX.max.z]) { const [a, b] = scr(new THREE.Vector3(x, y, z)); x0 = Math.min(x0, a); y0 = Math.min(y0, b); x1 = Math.max(x1, a); y1 = Math.max(y1, b); }
  return { x: x0, y: y0, w: x1 - x0, h: y1 - y0, cx: (x0 + x1) / 2, cy: (y0 + y1) / 2 }; };
const mid = (e) => { if (!e || e.hidden || e.closest('[hidden]')) return null; const r = e.getBoundingClientRect(); return r.width ? { x: Math.round(r.left + r.width / 2), y: Math.round(r.top + r.height / 2) } : null; };

// =====================================================================================================================================================
// THE JOURNEY: the title screen, the world map, the dive and the ride
// =====================================================================================================================================================
let sm = null, wg = null, world = null, WS = null, signs = {}, dest = null, arr = null, title = null, arrived = false, convoy = null, hum = null, sea = null;
const MAPV = { eye: MAP2.eye.slice(), at: MAP2.at.slice(), fov: MAP2.fov };
function sunAround(cx, cz, half) { const d = new THREE.Vector3(...mapLook(null).sun).normalize(), sc = sm.sun.shadow.camera;
  sm.sun.target.position.set(cx, 0, cz); sm.sun.target.updateMatrixWorld(); sm.sun.position.set(cx + d.x * 160, d.y * 160, cz + d.z * 160);
  if (Math.abs(sc.right - half) > 0.5) { Object.assign(sc, { left: -half, right: half, top: half, bottom: -half, near: 1, far: 400 }); sc.updateProjectionMatrix(); } }
if (JOURNEY) {
  sm = newScene(330, mapLook(null)); Object.assign(sm, { still: true, minAspect: 1.7 }); mapLook(sm, { drawSky }); cam.far = 2400;
  wg = new THREE.Group(); sm.g.add(wg);
  WS = worldState('rock');
  world = buildWorld(wg, { done: WS.done, streets: true });
  ({ signs, dest } = chapterSigns({ s: sm, plate, state: WS }));
  if (dest) dest.el.onclick = () => setOff();
  Object.assign(sm, MAPV);
  { const c = sm.sun.shadow.camera, half = 360, k = half / 62, x = MAPV.at[0], z = MAPV.at[2] + 30, d = mapLook(null).sun; sm.sun.target.position.set(x, 0, z); sm.sun.position.set(x + d[0] * k, d[1] * k, z + d[2] * k); Object.assign(c, { left: -half, right: half, top: half * 0.75, bottom: -half * 0.75, near: 1, far: 200 * k }); c.updateProjectionMatrix(); }
  convoy = buildConvoy(wg); convoy.place(0, 0);
}

let jT = -1, going = false, lastT = 0;
function setOff() { if (going || (title && !title.gone) || ST.phase !== 'map') return; if (arr && !arr.over) arr.finish(); going = true; C.moveOn++; firstActed(); busyFrom();
  setStep('ride'); ST.phase = 'ride'; ST.rideT0 = performance.now(); if (dest) dest.el.classList.remove('tap'); for (const p of Object.values(signs)) p.hide = true;
  jT = 0; sayNow([W.ride]); setTray(store.get(RIDE_KEY) ? [skipBtn(), sp()] : [sp()]);
  hum = loop('hum'); hum.level(0.18, 1.2); sfx('whirr'); }
function skipBtn() { const b = still(btn(W.skip, 'sun small skip', () => skipRide())); return b; }
function rideStep(dt) { jT += dt * SPEED; const t = jT, C0 = rideCam(0);
  if (t < TIMES.dive) { const k = t / TIMES.dive, e = smooth(k); sm.eye = mix3(MAPV.eye, C0.eye, e); sm.at = mix3(MAPV.at, C0.at, smooth(clamp(k * 1.25))); sm.fov = lerp(MAPV.fov, C0.fov, e); cam.near = lerp(4, 0.5, e);
    sunAround(lerp(MAPV.at[0], C0.p.x, e), lerp(MAPV.at[2], C0.p.z, e), lerp(330, 80, e)); convoy.place(0, t); }
  else if (t < TIMES.dive + TIMES.ride) { const u = clamp((t - TIMES.dive) / TIMES.ride), F = rideCam(u); convoy.place(F.d, t); sm.eye = F.eye; sm.at = F.at; sm.fov = F.fov; cam.near = 0.5; sunAround(F.p.x, F.p.z, 80);
    // the base's wind and sea come in over the last third of the ride (rule T7)
    if (u > 0.66 && !sea) { sea = loop('sea'); sea.level(0.1, 2.5); } }
  else { going = false; jT = -1; C.ride = Math.round((performance.now() - ST.rideT0) / 100) / 10; store.set(RIDE_KEY); land(); } }
function skipRide() { if (ST.phase !== 'ride') return; C.moveOn++; ST.skipped = true; going = false; jT = -1; store.set(RIDE_KEY); land(); }

// =====================================================================================================================================================
// THE LAUNCH LAWN
// =====================================================================================================================================================
let L = null, CAM0 = null;
const bub = el('div', 'rb-bubble'); bub.hidden = true; let bubWho = null;
// (engagement round, item RB-1) the plunger is pushed down and held: it sinks as the hold fills over one second, and the foam rocket trembles on its stand. A plain
// click does the same in 0.6 seconds. At the bottom the launch is the one that it always was. The held half second of silence falls at the end of the push
setSpeed(SPEED);
const plungerZone = zone('the plunger', () => PL.h.auto());
const canPress = () => !!L && !ST.busy && !L.flying && !plungerZone.hidden && ['ordinary', 'armed', 'more'].includes(ST.phase);
const PL = { h: null, hushed: false, k: 0 };
function sink(k) { if (!L) return; PL.k = k; L.foam.plunger.scale.y = 1 - 0.45 * k; if (L.flying) return; if (k > 0 && ST.phase === 'more' && L.lie) L.resetModel();
  L.foam.model.rotation.z = k > 0 && !reduced() ? Math.sin(performance.now() * 0.06) * 0.05 * k : 0; }
function armPlunger() { PL.hushed = false; PL.h = holdDown({ view, sec: 1, hit: (e) => canPress() && plungerZone.contains(e.target), next: () => canPress() && plungerZone.classList.contains('next'), onHint: (k) => { if (L) L.foam.plunger.scale.y = 1 - 0.45 * k; },
  onProgress: (k) => { sink(k); if (k > 0.6 && !PL.hushed) { PL.hushed = true; breath({ sec: 0.4 }); } }, onRelease: (k) => { PL.hushed = false; L.foam.model.rotation.z = 0; PL.k = k; },
  onFull: () => { if (L) L.foam.model.rotation.z = 0; armPlunger(); if (canPress()) pressPlunger(); else sink(0); } }); }
armPlunger();
let bursts = null;
function dustRing() { bursts = bursts || makeBursts(THREE, L.s.scene); const f = L.foam.root.position, at2 = new THREE.Vector3(f.x, f.y + 0.06, f.z), u = unitFor(cam, at2, view, { person: 2 }); bursts.ring('dust', at2, { radius: 2.6, sec: 0.7, unit: u }); }
// the three things stand close together, so their click boxes overlap: a click goes to the open thing whose middle is nearest to the pointer
const thingPx = (k) => { if (!L) return null; const v = L.things[k].g.getWorldPosition(new THREE.Vector3()); v.y += 0.4; const [x, y] = scr(v); return { x, y }; };
const nearestThing = (e, k) => { if (!e || (!e.clientX && !e.clientY)) return k; const vr = view.getBoundingClientRect(), px = e.clientX - vr.left, py = e.clientY - vr.top; let best = k, bd = 1e9;
  for (const kk of KINDS) { if (thingZones[kk].hidden) continue; const c = thingPx(kk); if (!c) continue; const d = Math.hypot(c.x - px, c.y - py); if (d < bd) { bd = d; best = kk; } } return best; };
const thingZones = Object.fromEntries(KINDS.map((k) => [k, zone(W.named[k].replace('.', ''), (e) => choose(nearestThing(e, k)))]));
const tins = el('div', 'rb-tins'); tins.hidden = true;
const tinBtns = COLOURS.map((c) => { const b = el('button', 'rb-pick rb-tin', `<span class="rb-plate"></span><span class="can" style="--c:${BANDS[c]}"><i class="drip"></i></span>`, tins); b.type = 'button'; b.dataset.colour = c; b.setAttribute('aria-label', W.colours[c]); still(b);
  b.onclick = (e) => { e.stopPropagation(); chooseColour(c); }; b.onpointerenter = () => beep(500 + COLOURS.indexOf(c) * 70, 0.04); return b; });
const patchRow = el('div', 'rb-patches'); patchRow.hidden = true;
const patchBtns = PATCHES.map((p) => { const b = el('button', 'rb-pick rb-patch', `<span class="rb-plate"></span><span class="badge"><img alt=""></span>`, patchRow); b.type = 'button'; b.dataset.patch = p; b.setAttribute('aria-label', W.patches[p]); still(b);
  try { b.querySelector('img').src = patchTexture(p).image.toDataURL(); } catch (e) { /* the badge stays plain */ }
  b.onclick = (e) => { e.stopPropagation(); choosePatch(p); }; b.onpointerenter = () => beep(700 + PATCHES.indexOf(p) * 70, 0.04); return b; });

// a speech bubble above one speaker's head; one at a time
const HEAD = { imani: () => L.imani.head, zara: () => L.zara.head, tick: () => L.tick.head, tomas: () => L.tomas.head };
function bubble(who, text) { if (!text) { bub.hidden = true; bubWho = null; return; } bubWho = who; bub.innerHTML = `<span class="who">${W.who[who] || ''}</span>`; bub.append(document.createTextNode(text)); bub.hidden = false; speakable(bub); bub.style.animation = 'none'; void bub.offsetWidth; bub.style.animation = ''; placeBubble(); sfx(who === 'tick' ? 'note' : 'hello'); }
function placeBubble() { if (!bubWho || !L) return; const h = HEAD[bubWho](); h.getWorldPosition(V); V.y += bubWho === 'tick' ? 1.6 : 0.7; const [x, y] = scr(V.clone()); const w = bub.offsetWidth, vw = view.clientWidth;
  let left = clamp(x, w / 2 + 10, vw - w / 2 - 10);
  // (round 4: small faults) the bubble stands clear of a dashed ring in the picture: it moves sideways, to the speaker's side of the ring where it fits, until it no longer meets the ring
  const ring = document.querySelector('.ins-ring'); if (ring) { const rr = ring.getBoundingClientRect(), vr = view.getBoundingClientRect(), rx0 = rr.left - vr.left - 10, rx1 = rr.right - vr.left + 10, top = Math.max(bub.offsetHeight + 8, y);
    if (rr.width > 0 && top - bub.offsetHeight < rr.bottom - vr.top && top > rr.top - vr.top && left + w / 2 > rx0 && left - w / 2 < rx1) { const right = x > (rx0 + rx1) / 2 ? vw - rx1 >= w + 10 : rx0 < w + 10; left = clamp(right ? rx1 + w / 2 : rx0 - w / 2, w / 2 + 10, vw - w / 2 - 10); } }
  bub.style.left = `${left}px`; bub.style.top = `${Math.max(bub.offsetHeight + 8, y)}px`; bub.style.setProperty('--tail', `${clamp(50 + (x - left) / w * 100, 12, 88)}%`); }
function cover(b, obj, pad = 8, minW = 60, minH = 60) { if (b.hidden || !obj) return; const x = boxPx(obj), w = Math.max(minW, x.w + pad * 2), h = Math.max(minH, x.h + pad * 2); Object.assign(b.style, { left: `${x.cx - w / 2}px`, top: `${x.cy - h / 2}px`, width: `${w}px`, height: `${h}px` }); }
function layout() { if (!L) return; placeBubble(); cover(plungerZone, L.foam.plunger, 10, 70, 56); for (const k of KINDS) cover(thingZones[k], L.things[k].g, 8, 70, 70);
  // the paint tins stand at the foot of the picture on its right, clear of Tick, the model and the plunger; the patches above them
  // (proud test, round 1, item O1: the tins stand in two rows and the patches in two rows in the lower right corner, so that Imani, Zara and Tomas,
  // side by side between the plunger and the corner, are never behind them)
  Object.assign(tins.style, { right: '14px', left: 'auto', bottom: '6px', gap: '6px', width: '264px', flexWrap: 'wrap', justifyContent: 'flex-end' });
  Object.assign(patchRow.style, { right: '14px', left: 'auto', bottom: '228px', gap: '8px', width: '210px', flexWrap: 'wrap', justifyContent: 'flex-end' }); }

function ensureLawn() { if (ST.lawnBuilt) return; ST.lawnBuilt = true;
  L = buildLawn(); CAM0 = { eye: L.CAM.eye.slice(), at: L.CAM.at.slice() }; L.tickers.push((_, dt) => { layout(); if (bursts) bursts.tick(dt); });
  // the toys: the model, the three things and the people answer the mouse (alive.js); the band's yellow things are the only presses
}
function toLawn() { ensureLawn(); setScene(L.s); cam.near = 0.1; cam.far = 900; start(); }

// ---- the arrival: the fade, the camera settling at a child's eye height in one move, Imani stepping forward ----------------------------------------
async function land() { ST.phase = 'land'; setStep('told-1'); setTray([]); sayNow(LAWN ? [] : [W.ride]);
  if (hum) hum.level(0.0001, 1.2);
  fadeEl.style.transition = 'opacity .5s'; fadeEl.style.opacity = '1'; await new Promise((r) => setTimeout(r, 520 / SPEED));
  toLawn(); if (!sea) { sea = loop('sea'); sea.level(0.1, 1.5); }
  const from = { eye: [CAM0.eye[0] + 2.0, CAM0.eye[1] + 3.2, CAM0.eye[2] + 1.0], at: [CAM0.at[0], CAM0.at[1] + 10, CAM0.at[2]] };
  L.CAM.eye = from.eye.slice(); L.CAM.at = from.at.slice();
  const ip = L.imani.root.position.clone(), back = new THREE.Vector3(CAM0.at[0] - CAM0.eye[0], 0, CAM0.at[2] - CAM0.eye[2]).normalize().multiplyScalar(1.1); L.imani.root.position.add(back);
  await new Promise((r) => requestAnimationFrame(() => r())); fadeEl.style.transition = 'opacity .6s'; fadeEl.style.opacity = '0';
  await tw(TIMES.settle, (q) => { const e = smooth(q); L.CAM.eye = mix3(from.eye, CAM0.eye, e); L.CAM.at = mix3(from.at, CAM0.at, e); const s2 = smooth(clamp((q - 0.3) / 0.7)); L.imani.root.position.set(ip.x + back.x * (1 - s2), ip.y, ip.z + back.z * (1 - s2)); });
  L.CAM.eye = CAM0.eye.slice(); L.CAM.at = CAM0.at.slice(); L.imani.root.position.copy(ip); L.imani.wave(1.2);
  glass(DISCOVERIES, { slip: 'top' }); try { showTitle(view, W.game, W.level, 3000); } catch (e) { /* the title is a nicety */ }
  readyAgain(); await toldPages(); }

// a rectangle round a thing in the picture, for point(), kept wholly inside the picture
function ringRect(obj, pad = 12) { const b = boxPx(obj), vr = view.getBoundingClientRect(), x0 = Math.max(30, b.x - pad), y0 = Math.max(30, b.y - pad), x1 = Math.min(view.clientWidth - 30, b.x + b.w + pad), y1 = Math.min(view.clientHeight - 30, b.y + b.h + pad);
  return { x: vr.left + (x0 + x1) / 2, y: vr.top + (y0 + y1) / 2, w: x1 - x0, h: y1 - y0 }; }
let ringT = 0;
// while the briefing card shows, Imani stands at its right and Tomas, whose half face would show there, stands behind it; both come back when the card has gone
let cardHome = null;
async function besideCard(on) { const I = L.imani.root, M = L.tomas.root, turn = (o) => Math.atan2(CAM0.eye[0] - o.x, CAM0.eye[2] - o.z);
  if (on) cardHome = [I.position.clone(), M.position.clone(), I.rotation.y, M.rotation.y];
  const [ideg, mdeg] = (QS.get('beside') || '47,16').split(',').map(Number), at2 = (d, g, y) => { const [x, z] = L.spot(d, g); return new THREE.Vector3(x, y, z); }, a = [I.position.clone(), M.position.clone(), I.rotation.y, M.rotation.y];
  const b = on ? [at2(3.9, ideg, a[0].y), at2(5.4, mdeg, a[1].y)] : cardHome; if (on) b.push(turn(b[0]) + 0.1, a[3]);
  await tw(0.8, (q) => { const e = smooth(q); I.position.lerpVectors(a[0], b[0], e); M.position.lerpVectors(a[1], b[1], e); I.rotation.y = lerp(a[2], b[2], e); M.rotation.y = lerp(a[3], b[3], e); }); }
async function toldPages() { setNext(null);
  // the mission briefing, once in each attempt, over the lawn where the ride ends (game/PART-2-PLAN.md section 4); it resolves at once when it has been read
  if (!mission('rock').briefed()) { ST.phase = 'brief'; sayNow([]); bubble(null); await besideCard(true); await briefing({ id: 'rock', text: REWARDS.briefing }); await besideCard(false); }
  ST.phase = 'pages';
  const list = [{ say: [W.told1], show: () => { setStep('told-1'); bubble('imani', W.imani1);
    // (round 4: small faults) the ring round Kestrel waits until the level's title has faded, so that the ring never runs through the title
    const me = ++ringT; const ring = () => { if (me !== ringT) return; if (document.querySelector('.press-title:not(.gone)')) { setTimeout(ring, 200); return; } point(() => ringRect(L.B.rocket.root, 10)); placeBubble(); }; ring(); },
    hide: () => { ++ringT; point(null); } }];
  await pages(list, { say: sayNow, tray: setTray, button: btn, seen: 'rocketbase.opening.told' });
  bubble(null); toPaint(); }

// ---- step 5 and 6: the colour and the patch ----------------------------------------------------------------------------------------------------------
function toPaint() { ST.phase = 'paint'; setStep('paint'); paintFrom = performance.now(); sayNow([W.paint]); setTray([]); tins.hidden = false; layout();
  if (ST.colour) { tinBtns.forEach((b) => b.classList.toggle('chosen', b.dataset.colour === ST.colour)); patchRow.hidden = false; sayNow([W.patch]); if (ST.patch) { patchBtns.forEach((b) => b.classList.toggle('chosen', b.dataset.patch === ST.patch)); mineTray(); } else setNext(patchBtns[0]); }
  else setNext(tinBtns[0]); }
function chooseColour(c) { if (!['paint'].includes(ST.phase)) return; if (C.firstTin === null) { C.firstTin = Math.round((performance.now() - paintFrom) / 100) / 10; C.decisions++; } firstActed();
  ST.colour = c; tinBtns.forEach((b) => b.classList.toggle('chosen', b.dataset.colour === c)); beep(520 + COLOURS.indexOf(c) * 90, 0.08); sfx('roll'); L.paint(c, 2 / SPEED);
  L.B.people.painterA.nod(0.8); L.imani.nod(0.8); L.zara.look(L.B.rocket.root.position.toArray().map((v, i) => (i === 1 ? 20 : v)));
  if (patchRow.hidden) { patchRow.hidden = false; patchRow.classList.add('up'); sayNow([W.patch]); }
  if (!ST.patch) setNext(patchBtns[0]); }
function choosePatch(p) { if (ST.phase !== 'paint' || !ST.colour) return; if (!ST.patch) C.decisions++; ST.patch = p; patchBtns.forEach((b) => b.classList.toggle('chosen', b.dataset.patch === p)); beep(760 + PATCHES.indexOf(p) * 90, 0.08); sfx('clack');
  L.setPatch(p); L.zara.salute(1.0); L.tomas.wave(1.0); L.imani.nod(0.8); setStep('patch'); mineTray(); }
let mineBtn = null;
function mineTray() { mineBtn = btn(W.mine, 'sun', () => mine()); setTray([sp(), mineBtn]); setNext(mineBtn); }
function mine() { if (ST.phase !== 'paint' || !ST.colour || !ST.patch) return; C.moveOn++; tins.hidden = true; patchRow.hidden = true; setTray([]); setNext(null); saveRecord(); sfx('ding'); toOrdinary(); }

// ---- step 7: the ordinary test -------------------------------------------------------------------------------------------------------------------------
async function toOrdinary(o = {}) { ST.phase = 'ordinary-set'; setStep('ordinary'); busyFrom();
  // Tick rolls a little closer and prints a line of checklist
  const tp = L.tick.root.position.clone(), goal = tp.clone().lerp(new THREE.Vector3(L.foam.root.position.x, tp.y, L.foam.root.position.z), 0.14);
  if (!o.fast) { sfx('whirr'); await tw(0.9, (q) => { L.tick.root.position.lerpVectors(tp, goal, smooth(q)); }); } else L.tick.root.position.copy(goal);
  L.tick.print(W.tickLines); L.tick.eyes('teal'); bubble('tick', W.tick1);
  sayNow([W.plunger]); setTray([]); L.plungerOn(true); plungerZone.hidden = false; setNext(plungerZone); ST.phase = 'ordinary'; readyAgain(); layout(); }

// the plunger: the calm launch in step 7; after an unusual thing has been set up, that thing's launch; a repeat plays at twice the speed
async function pressPlunger() {
  if (ST.busy || L.flying) return;
  if (ST.phase === 'ordinary') return calmLaunch();
  if (ST.phase === 'armed' || ST.phase === 'more') return unusualLaunch();
}
async function calmLaunch(o = {}) { ST.phase = 'flying'; busyFrom(); firstActed(); plungerZone.hidden = true; setNext(null); bubble(null); L.plungerOn(false);
  L.B.setWind(0.15); pressDown();
  if (!o.fast) { await L.launch('calm', 1 * SPEED); } else { L.foam.model.position.set(...L.LAND.calm); L.foam.model.rotation.set(-1.4, 0, 0); }
  L.B.setWind(1); L.tick.eyes('teal'); L.imani.nod(0.8); L.zara.nod(0.6); if (!o.fast) await wait(1.0);
  readyAgain(); ST.phase = 'passed'; setStep('passed'); bubble('tick', W.tick2); if (!o.fast || at !== 'asked') await H([W.W2]);
  ST.phase = 'asked'; setStep('asked'); L.imani.face(L.imani.root.rotation.y - 0.9); L.imani.look(L.zara.head.getWorldPosition(new THREE.Vector3()).toArray()); bubble('imani', W.imani2); await H([W.W3]);
  L.imani.face(L.imani.root.rotation.y + 0.9); L.imani.look(L.CAM.eye); toUnusual(); }
function pressDown() { const p = L.foam.plunger; p.scale.y = 0.55; dustRing(); setTimeout(() => { p.scale.y = 1; }, 220 / SPEED); }

// ---- step 9: the answer to Imani's question; the cloth comes off the three things --------------------------------------------------------------------------
async function toUnusual(o = {}) { ST.phase = 'unusual-set'; setStep('unusual'); busyFrom(); bubble('zara', W.zara); L.zara.nod(0.8);
  // Tomas pulls the cloth off
  const c = L.cloth, p0 = c.position.clone(); L.tomas.pose('hold');
  if (!o.fast) { sfx('swish'); await tw(1.0, (q) => { c.position.y = p0.y + Math.sin(q * Math.PI) * 0.5; c.position.x = p0.x + q * 0.6; c.scale.setScalar(1 - 0.85 * q); c.rotation.z = q * 0.4; }); }
  c.visible = false; L.tomas.pose('stand'); L.showThings(true); for (const k of KINDS) L.plateOn(k, true);
  sayNow([W.unusual]); setTray([]); for (const k of KINDS) { thingZones[k].hidden = false; still(thingZones[k]); } setNext(null); ST.phase = 'choose'; readyAgain(); layout(); }

// ---- step 10: one unusual thing, set up by Tomas in one second, and the launch -------------------------------------------------------------------------
const NEAR_LEFT = () => { const v = new THREE.Vector3(-1.7, 0, -0.2); L.foam.root.localToWorld(v); return v; };
async function choose(kind, o = {}) { if (!['choose', 'more'].includes(ST.phase) || ST.busy || ST.ran[kind]) return; if (!ST.current && !o.fast) C.decisions++; if (!o.fast) firstActed();
  ST.phase = 'setting'; busyFrom(); for (const k of KINDS) thingZones[k].hidden = true; setNext(null); setTray([]); beep(600 + KINDS.indexOf(kind) * 110, 0.08);
  // the thing that was set up before goes back to its plate, which is now grey; the model goes back onto its launcher
  if (ST.current) { const prev = ST.current; L.setUp(prev, false); putBack(prev); L.plateOn(prev, false); }
  L.resetModel(); ST.current = kind; L.tomas.pose('hold'); L.tomas.look(L.foam.root.position.toArray());
  const T = L.things[kind];
  if (kind === 'gust') { const g = T.g, a = g.position.clone(), b = NEAR_LEFT(), r0 = g.rotation.y, r1 = Math.atan2(L.foam.root.position.x - b.x, L.foam.root.position.z - b.z);
    if (!o.fast) await tw(1.0, (q) => { const e = smooth(q); g.position.lerpVectors(a, b, e); g.position.y = a.y + Math.sin(q * Math.PI) * 0.3; g.rotation.y = lerp(r0, r1, e); }); g.position.copy(b); g.rotation.y = r1; T.plate.visible = false; L.setUp('gust', true); sfx('gust'); }
  if (kind === 'load') { const g = T.g; if (!o.fast) await tw(1.0, (q) => { g.children.slice(1).forEach((m) => { m.visible = q < 0.6; }); }); g.children.slice(1).forEach((m) => { m.visible = false; }); L.setUp('load', true); sfx('clack'); }
  if (kind === 'shake') { const g = T.g; if (!o.fast) await tw(1.0, (q) => { L.foam.launcher.position.y = Math.sin(q * Math.PI) * 0.4 + q * 0.34; g.children.slice(1).forEach((m) => { m.visible = q < 0.5; }); }); g.children.slice(1).forEach((m) => { m.visible = false; }); L.setUp('shake', true); sfx('thunk'); }
  L.tomas.pose('stand'); L.tomas.look(L.CAM.eye); L.plateOn(kind, false);   // its plate cannot be clicked now, so it is no longer yellow
  sayNow([W.named[kind]]); L.plungerOn(true); plungerZone.hidden = false; setNext(plungerZone); ST.phase = 'armed'; setStep('unusual'); readyAgain(); layout(); }
function putBack(kind) { const T = L.things[kind], g = T.g; g.position.set(T.at[0], T.y0, T.at[1]); g.children.forEach((m) => { m.visible = true; }); g.rotation.y = Math.atan2(L.CAM.eye[0] - T.at[0], L.CAM.eye[2] - T.at[1]); if (kind === 'gust') L.things.gust.blades.rotation.z = 0; }

async function unusualLaunch(o = {}) { const kind = ST.current; if (!kind) return; const again = !!ST.ran[kind]; ST.phase = 'flying'; busyFrom(); plungerZone.hidden = true; setNext(null); bubble(null); for (const k of KINDS) thingZones[k].hidden = true;
  setTray([]); L.resetModel(); pressDown(); L.plungerOn(false);
  if (!o.fast) await L.launch(kind, (again ? 2 : 1) * SPEED); else { L.foam.model.position.set(...L.LAND[kind]); L.foam.model.rotation.set(0, 0, kind === 'shake' ? Math.PI * 0.55 : 1.55); }
  // the reactions: Imani winces and laughs, Zara catches Tomas's eye, Booster lifts his head; a gull hops out of the way of the gust; Tick blinks at the shaking start
  L.imani.wince(1.0); setTimeout(() => L.imani.cheer(0.8), 1000 / SPEED); L.zara.look(L.tomas.head.getWorldPosition(new THREE.Vector3()).toArray()); L.tomas.look(L.zara.head.getWorldPosition(new THREE.Vector3()).toArray()); L.cat.awake = 1.8;
  if (kind === 'gust') { L.gull.hop = 0.6; L.gull.g.position.x += 0.5; sfx('gull'); }
  L.tick.eyes('puzzled');
  if (!o.fast) await wait(1.0);
  if (!again) { ST.tried.push(kind); ST.ran[kind] = true; saveRecord(); }
  bubble('tick', W.tick3); readyAgain();
  if (!again) { ST.phase = 'idea'; setStep('idea'); if (!(o.fast && o.skipIdea)) await H([W.idea[kind]]); }
  L.tick.eyes('teal'); L.zara.look(L.CAM.eye); L.tomas.look(L.CAM.eye);
  toMore(kind); }

// ---- step 11: the idea, and the choice to try the others or go on --------------------------------------------------------------------------------------
let goBtn = null;
function toMore(kind) { ST.phase = 'more'; setStep('idea');
  const left = KINDS.filter((k) => !ST.ran[k] && k !== ST.current);
  // with two things left, the brief's sentence; with one or none, the idea sentence stays (no sentence is written for those cases: NEW-WORDS.md)
  sayNow([left.length === 2 ? W.more : W.idea[kind]]);
  for (const k of KINDS) { thingZones[k].hidden = !left.includes(k); still(thingZones[k]); }
  L.plungerOn(true); plungerZone.hidden = false; still(plungerZone);
  goBtn = btn(W.goOn, 'sun', () => goOn()); setTray([sp(), goBtn]); setNext(goBtn); layout(); }
function goOn() { if (ST.phase !== 'more' || ST.busy) return; C.moveOn++; theEnd(); }

// ---- step 12: the plan ------------------------------------------------------------------------------------------------------------------------------------
async function theEnd(o = {}) { ST.phase = 'end'; setStep('end'); busyFrom(); for (const k of KINDS) thingZones[k].hidden = true; plungerZone.hidden = true; L.plungerOn(false); setTray([]); setNext(null);
  // Imani points over her shoulder at the real rocket
  const ip = L.imani.root.position, toRocket = Math.atan2(ROCKET[0] - ip.x, ROCKET[1] - ip.z); L.imani.face(toRocket + 0.5); L.imani.pose('point'); L.imani.look([ROCKET[0], 30, ROCKET[1]]);
  bubble('imani', W.imani3); L.zara.look([ROCKET[0], 25, ROCKET[1]]); L.tomas.look([ROCKET[0], 25, ROCKET[1]]);
  if (!o.fast) await wait(0.8);
  L.B.lawnClockGroup.visible = true; L.B.lawnClock.root.visible = true; L.B.lawnClock.set([W.clock]); sfx('ding');
  if (!o.fast) await wait(0.6);
  L.imani.face(toRocket + 2.4); L.imani.look(L.CAM.eye);
  saveRecord(); sayNow([W.end]); tell('end'); readyAgain();
  const last = btn(NEXT || W.playAgain, 'sun', () => { C.moveOn++; ST.phase = 'left'; tell('next'); try { if (!(FRAMED && NEXT)) location.href = location.pathname; } catch (e) { location.href = location.pathname; } });
  last.dataset.rb = 'last'; setTray([sp(), last]); setNext(last); if (!o.fast) { sfx('tune'); chord({ size: 'm' }); } /* (engagement round) the recorded tune is kept for the reward at the end of the game */ }

// =====================================================================================================================================================
// STARTING THE LEVEL, OR OPENING IT AT ONE STEP (?at=)
// =====================================================================================================================================================
if (JOURNEY) {
  sm.tick = (t) => { const dt = lastT ? Math.min(0.1, t - lastT) : 0; lastT = t; if (world) world.tick(t); if (arr) arr.tick(t, dt); if (going && jT >= 0) rideStep(dt); if (convoy) convoy.tick(t, dt); };
  setScene(sm); start();
} else { toLawn(); }
if (JOURNEY) glass(DISCOVERIES, { show: false });

async function begin() {
  if (at === 'land') { await land(); return; }
  if (JOURNEY) {
    ST.phase = 'map'; setTray([]);
    arr = arriveMap({ THREE, scene: wg, world, signs: (id) => signs[id], state: WS, wait: at === 'title', note: (f) => beep(f, 0.12),
      done: () => { arrived = true; if (dest) dest.el.classList.add('tap'); if (ST.phase === 'map') sayNow([W.map, W.W1]); } });
    if (at === 'title') { setStep('title'); title = titleBeat({ name: W.game, onStart: () => { C.moveOn++; firstActed(); setStep('map'); tell('start'); arr.begin(); } }); return; }
    setStep('map'); if (at === 'map') return;
    // ?at=ride: the ride from its first second
    arr.finish(); setOff(); C.moveOn--; return; }
  // a step on the lawn at once, with no journey; the colour and the patch from the record, or the ready-made value
  const fast = { fast: true }; glass(DISCOVERIES, { slip: 'top' }); if (!sea) { sea = loop('sea'); sea.level(0.1, 1.5); }
  if (at === 'told-1') { await toldPages(); return; }
  const rec = REC.ready('patch') || { colour: 'coral', patch: 'kestrel', tried: ['gust'] };
  if (at === 'paint') { // the base map's signboard: the child's own colour and patch are on the rocket, and both can be changed again
    if (REC.record().patch) { ST.colour = rec.colour; ST.patch = rec.patch; L.setColourNow(rec.colour); L.setPatch(rec.patch); } toPaint(); return; }
  ST.colour = rec.colour || 'coral'; ST.patch = rec.patch || 'kestrel'; L.setColourNow(ST.colour); L.setPatch(ST.patch);
  if (at === 'patch') { ST.patch = null; L.setPatch(null); ST.phase = 'paint'; toPaint(); return; }
  await toOrdinary(fast); if (at === 'ordinary') return;
  if (at === 'passed' || at === 'asked') { await calmLaunch(fast); return; }
  // unusual, idea, end: the calm test already passed and the model lying on the mat
  L.foam.model.position.set(...L.LAND.calm); L.foam.model.rotation.set(-1.4, 0, 0); L.tick.eyes('teal'); bubble(null); plungerZone.hidden = true; L.plungerOn(false);
  await toUnusual(fast); if (at === 'unusual') return;
  const first = (rec.tried && rec.tried[0]) || 'gust'; await choose(first, fast); await unusualLaunchAt(first, at === 'end'); if (at === 'idea') return;
  await theEnd(fast); }
async function unusualLaunchAt(kind, skipIdea) { const p = unusualLaunch({ fast: true, skipIdea }); return p; }
requestAnimationFrame(() => requestAnimationFrame(() => begin()));

// ---- what the play script reads ------------------------------------------------------------------------------------------------------------------------------
window.base = {
  get step() { return ST.step; }, get phase() { return ST.phase; }, get busy() { return ST.busy; }, get lawnBuilt() { return ST.lawnBuilt; }, counts: C, state: ST, part: PART,
  record: () => { try { return REC.record().patch || null; } catch (e) { return null; } }, words: () => (document.getElementById('say') || document.body).innerText.replace(/\s+/g, ' ').trim(),
  bubble: () => (bub.hidden ? null : bub.innerText.replace(/\s+/g, ' ').trim()),
  targets: () => { const T = {}; T.sign = dest && !dest.hide && arrived ? mid(dest.el) : null; T.signEarly = dest ? mid(dest.el) : null; T.start = title && !title.gone ? mid(title.el.querySelector('button')) : null;
    T.tins = Object.fromEntries(tinBtns.map((b) => [b.dataset.colour, tins.hidden ? null : mid(b)])); T.patches = Object.fromEntries(patchBtns.map((b) => [b.dataset.patch, patchRow.hidden ? null : mid(b)]));
    T.plunger = mid(plungerZone); T.things = Object.fromEntries(KINDS.map((k) => { const vr = view.getBoundingClientRect(), c = thingPx(k); return [k, mid(thingZones[k]) && c ? { x: Math.round(vr.left + c.x), y: Math.round(vr.top + c.y) } : null]; })); return T; },
  boxes: () => { if (!L) return {}; const out = {}, things = { tick: L.tick.root, imani: L.imani.root, zara: L.zara.root, tomas: L.tomas.root, model: L.foam.model, plunger: L.foam.plunger, rocket: L.B.rocket.root };
    for (const [k, o] of Object.entries(things)) { if (!o.visible) continue; const b = boxPx(o); out[k] = { box: [Math.round(b.x), Math.round(b.y), Math.round(b.x + b.w), Math.round(b.y + b.h)], h: Math.round(b.h) }; }
    out.view = [view.clientWidth, view.clientHeight]; return out; },
  modelPx: () => (L ? Math.round(boxPx(L.foam.model).h) : 0), lie: () => (L ? L.lie : null),
  modelAt: () => { if (!L) return null; const v = new THREE.Vector3(); L.foam.model.getWorldPosition(v); L.foam.root.worldToLocal(v); return v.toArray().map((n) => Math.round(n * 100) / 100); },
  flag: () => (L ? '#' + L.B.flags[0].cm.color.getHexString() : null),
  picture: () => { const c = document.getElementById('c'); return [c.width, c.height]; },
};
