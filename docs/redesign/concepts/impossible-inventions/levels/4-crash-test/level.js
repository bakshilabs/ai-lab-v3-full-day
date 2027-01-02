// Crash Test, level 4 of Impossible Inventions (levels/4-crash-test/BRIEF.md), built on the shared yard (../../yard/) and the level kit.
// Inside the Crash Dome at 15:30 the child runs four tests on the invention with Gus's tin test dog: the weigh-in (a lever), the ride (the big key),
// the wriggle (a knob) and the rain (a valve wheel). Each result goes on a paper plate on the gantry. A failed test can be watched again slowly with a
// scrub bar, the child finds the part that failed, changes one part on the spares wall, and tests again. Every sentence comes from the brief or
// ../../WORDS-WRITTEN.md; sentences still missing are in ../../game/NEW-WORDS.md and their places use the nearest written sentence.
import { btn, says, setTray, setPlace } from '../../../level-kit/shell.js';
import { setScene, start, QS, tw, wait, view, glide, THREE } from '../../../level-kit/stage.js';
// the engagement pieces (docs/redesign/engagement/BUILD-PLAN.md, section 2.8: II-2, II-3 and the music)
import { pull as handPull, turn as handTurn } from '../../../engage/hand.js';
import { breath } from '../../../engage/breath.js';
import { reduced as less } from '../../../engage/base.js';
import { heldBreath, bright } from '../../yard/tune.js';
import { pages, point, ghost, hold } from '../../../instruct/instruct.js';
import { glass, found } from '../../../discovery/discovery.js';
import { cornerButton } from '../../../pressable/pressable.js';
import { DISCOVERIES } from '../../yard/discoveries.js';
import { speakable } from '../../../explorer/speak.js';
import * as record from '../../yard/record.js';
import { alive } from '../../yard/alive.js';
import { clickLevel } from '../../yard/click.js';
import { sound, ambience, partSound } from '../../yard/yard-sound.js';
import { PARTS, facts, egg, loudParts, WAYS, SEATS, POPPER_PARTS, MAX_EXTRAS } from '../../yard/judge.js';
import { briefCard } from '../../yard/brief-card.js';
import { makeWorld, toView, DUR, AUTH, eggLeaves, eggFlight } from './scene.js';

const PART = '4-crash-test', AT = QS.get('at'), NEXT = QS.get('next'), FRAMED = window.parent !== window;
setPlace({ number: 8, town: 'Impossible Inventions', level: 'Crash Test', label: '' });

// ---- the words: the brief's own, and WORDS-WRITTEN.md items 7 to 11 and 41 ---------------------------------------------------------------------
const W = {
  gus1: 'This is Tin Pickle. Same length, same weight. And this egg is his back.',
  open1: 'Nan Dot will not put Pickle in until it has passed its tests. There are four.',
  weighNow: 'Start with the weigh-in: click the lever.',
  rideNow: 'In the ride, Tin Pickle goes all the way up with his egg. Click the key to start it.',
  wriggleNow: 'In this test, Tin Pickle wriggles all the way up. Click the knob to start it.',
  rainNow: 'In this test, it rains for the whole ride. Click the valve wheel to start it.',
  rainShut: 'The rain has to fall for the whole ride. Click the wheel to open it again.',
  replay1: 'Drag the handle to and fro, or click anywhere on the bar, to move the film.',
  find: 'Find the moment it went wrong, and click the part that failed.',
  flap: 'First it has to lift him',
  names: { weigh: 'Weigh-in', ride: 'Ride', wriggle: 'Wriggle', rain: 'Rain' },
  lows: { weigh: 'weigh-in', ride: 'ride', wriggle: 'wriggle', rain: 'rain' },
  weigh: (w, way, c) => `Weight ${w}. ${way} can carry ${c}.`,
  weighHeld: (w, way, c) => `Weight ${w}, and ${way} can carry ${c}. It lifted him.`,
  egg: { whole: 'The egg is whole.', cracked: 'The egg is cracked.', smashed: 'The egg is smashed.' },
  loud: 'His ears sprang up. It is loud.', quiet: 'His ears stayed down. It is quiet.',
  stuck: 'Gus could not get down the stairs.', free: 'Gus walked down the stairs.',
  stayed: 'He stayed in.', fell: 'He fell out.', dry: 'He stayed dry.', soaked: 'He got soaked.',
  notOn: 'This is not on your brief.', addRule: 'Add this rule',
  watch: 'Watch it again slowly', change: 'Change one part', oneAtATime: 'One change at a time, so that we know what made the difference.',
  testAgain: 'Test it again', leave: 'Leave it as it is', stale: 'Not tested since your change', runAll: 'Run all four again',
  juno: 'Do it again!', gusOnce: 'A good failure. Now we know something.',
  nan: 'Rain! Well, I never once thought of rain. And my stairs are outdoors.', gus2: 'Nobody did. Not you, not Popper, not the brief. That is what a test is for.',
  rainFound: 'Nothing on your brief and nothing Popper made is about rain. The test found it.',
  umbrella: 'Try this. It has kept me dry for thirty years.',
  room: 'Your brief holds three rules. Click the one that should make room, or keep your brief as it is.', keep: 'Keep my brief as it is',
  tested: 'Tested', take: 'Take it to the tower', map: 'Go to the yard map', yardMap: 'Yard map',
  rows: { ways: 'Ways up', seats: 'Seats', extras: 'Extras' },
  // the brief's examples; the forms it does not give are listed in game/NEW-WORDS.md (Crash Test)
  label: (k) => `Failed in the ${W.lows[k]}`,
  roof: 'The cardboard roof went soft in the rain.', tubBalloons: 'The tin tub and Pickle together weigh more than the balloons can lift.',
  ropeHeld: 'The rope held in the rain. Watch what happens to the roof.',
  passAll: (name, n) => `${name} passes all 4 tests. It took ${n} ${n === 1 ? 'change' : 'changes'} to get here.`,
  passSome: (name, n, fails) => `${name} passes ${n} of the 4 tests. It still fails in the ${fails}. You can change it here, or take it to the tower as it is.`,
  double: 'This time it plays at double speed.',
};
const TESTS = ['weigh', 'ride', 'wriggle', 'rain'];
const nm = (id) => PARTS[id].name, low = (s) => s.charAt(0).toLowerCase() + s.slice(1);
const joinList = (xs) => (xs.length <= 1 ? xs.join('') : `${xs.slice(0, -1).join(', ')} and ${xs[xs.length - 1]}`);

// ---- the state of the level ---------------------------------------------------------------------------------------------------------------
const mark = record.get('mark'); let brief = record.get('brief');
const build0 = record.get('build'), prev = (() => { try { const r = JSON.parse(localStorage.getItem(record.KEY) || '{}'); return r.crash && typeof r.crash === 'object' ? r.crash : null; } catch (e) { return null; } })();
const nameOf = () => { const n = build0.name || ['Sausage', 'Lift']; return `The ${n[0]} ${n[1]}`; };
const ST = { step: 'open', view: 'rig', inv: { wayUp: build0.wayUp || 'hoist', seat: build0.seat || null, extras: [...(build0.extras || [])].filter((e) => PARTS[e]) }, busy: false,
  plates: Object.fromEntries(TESTS.map((k) => [k, { runs: [], stale: false, replayed: false, failAt: null }])), changes: 0, changeLog: [], labels: [], rulesAdded: [],
  umbrella: !!(prev && prev.umbrella), foundRain: false, found: false, repeatSaid: false, gusSaid: false, rainFailSeen: false, tested: false, warned: false,
  replay: null, change: null, room: null, abort: false, running: null, firstWritten: false, flop: prev && prev.flop || null, standing: null };
const C = { moveOn: 0, decisions: 0, pagePresses: 0, longestWait: 0, firstAction: null, t0: performance.now() };
window.fair = { get step() { return ST.step; }, record: () => record.read(), counts: C, targets: {}, state: ST, part: PART };

// ---- the world ------------------------------------------------------------------------------------------------------------------------------
const Wd = makeWorld({ paint: mark.paint, stamp: mark.stamp });
setScene(Wd.s); start();
const life = alive(Wd.yard, { busy: () => ST.busy || ST.view !== 'rig' });
window.fair.boxes = () => Wd.measure();
const layer = document.createElement('div'); layer.id = 'ii'; view.append(layer);
const el = (tag, cls, html = '') => { const e = document.createElement(tag); if (cls) e.className = cls; if (html) e.innerHTML = html; return e; };
if (!FRAMED) cornerButton({ into: view, icon: 'map', says: W.yardMap, label: W.yardMap, buttonClass: 'btn sun', map: () => { location.href = '../../game/index.html'; } });
// Florence's discovery glass in her band; the slip rises at the top left beside the round map button, because the desk fills the bottom of the picture
glass(DISCOVERIES, { slip: 'top' });

// ---- Florence's words, and the speech bubbles of Gus, Nan Dot and Juno ------------------------------------------------------------------------
let floNow = [];
const flo = (lines) => { floNow = [].concat(lines).filter(Boolean); says(floNow); };
const bubs = {};
function bubble(who, text) { closeBubble(who); const b = el('div', 'ii-bub'); b.textContent = text; b.dataset.who = who; b._at = performance.now(); layer.append(b); bubs[who] = b; placeBubbles(); }
function closeBubble(who) { if (who) { if (bubs[who]) bubs[who].remove(); delete bubs[who]; return; } for (const k of Object.keys(bubs)) closeBubble(k); }
const HEAD = { gus: () => Wd.anchors.gusHead(), nan: () => Wd.anchors.nanHead(), juno: () => Wd.anchors.junoHead() };
// a bubble stands above its speaker's head; it keeps clear of the brief card at the left and of the plates at the top, and when it has to stand
// below a plate its tail points up to the speaker
function placeBubbles() { const Wv = view.clientWidth, vr = view.getBoundingClientRect(); const keep = [card.el, ...Object.values(plates)].filter((e) => e.offsetParent !== null && e.getBoundingClientRect().width > 0).map((e) => { const r = e.getBoundingClientRect(); return { l: r.left - vr.left - 6, r: r.right - vr.left + 6, t: r.top - vr.top - 6, b: r.bottom - vr.top + 8 }; });
  for (const [who, b] of Object.entries(bubs)) { const [x, y] = toView(HEAD[who]()), w = b.offsetWidth, h = b.offsetHeight; let left = Math.max(8, Math.min(Wv - w - 8, x - w / 2)), top = Math.max(6, y - h - 12);
    const cardR = card.el.offsetLeft + card.el.offsetWidth + 10; if (left < cardR && top < card.el.offsetTop + card.el.offsetHeight) left = Math.min(Wv - w - 8, cardR);
    const ctls = [...document.querySelectorAll('.ct-ctl, .ct-clab, .ct-flap, .tray button')].filter((e) => e.offsetParent !== null).map((e) => { const r = e.getBoundingClientRect(); return { l: r.left - vr.left - 6, r: r.right - vr.left + 6, t: r.top - vr.top - 6, b: r.bottom - vr.top + 6 }; });
    const clash = (L, Tp, list) => list.find((k) => L < k.r && L + w > k.l && Tp < k.b && Tp + h > k.t);
    let up = false; const top0 = top; for (let i = 0; i < 4; i++) { const hit = clash(left, top, keep); if (!hit) break; top = hit.b; up = top > y - h / 2; }
    // pushed down onto the controls: stand to the left of the plates at the first height instead
    if (clash(left, top, ctls)) { const plL = Math.min(...keep.filter((k) => k.t < top0 + h && k.b > top0 && k.l > cardR - 20).map((k) => k.l)); if (isFinite(plL)) { left = Math.max(cardR, plL - w); top = top0; up = false; } }
    b.style.left = `${left}px`; b.style.top = `${top}px`; b.classList.toggle('up', up); b.style.setProperty('--tail', `${Math.max(16, Math.min(w - 16, x - left))}px`); } }
// a remark stays until the child's next press on anything; the first press starts the dome's sounds
document.addEventListener('pointerdown', (e) => { if (e.button !== 0) return; if (C.firstAction === null) { C.firstAction = (performance.now() - C.t0) / 1000; ambience('dome'); }
  for (const [k, b] of Object.entries(bubs)) if (!b._held && performance.now() - b._at > 150) closeBubble(k);
  if (histPop && !e.target.closest('.ct-histpop, .ct-hist')) closeHist(); if (foundCard && !e.target.closest('.ct-pring')) { /* the card stays until the change view */ } }, true);
C.pageLog = []; document.addEventListener('click', (e) => { const t = e.target.closest && e.target.closest('[data-instruct]'); if (t) { C.pagePresses++; C.pageLog.push(t.dataset.instruct); } }, true);
// a held sentence of a person: the bubble stays, Florence's own words stay in the band, and "Next" waits for the press
async function heldBy(who, text) { bubble(who, text); bubs[who]._held = true; await hold(floNow, { say: (ps) => says(ps), tray: setTray, button: btn }); closeBubble(who); }
const heldFlo = (text) => hold([text], { say: (ps) => flo(ps), tray: setTray, button: btn });

// ---- the brief card at the top left, below the round map button ------------------------------------------------------------------------------
const card = briefCard(layer, brief, { paint: mark.paint, width: 228 }); card.el.classList.add('ct-hung');

// ---- the results board: four paper plates hung from the gantry -------------------------------------------------------------------------------------
const gantry = el('div', 'ct-gantry'); layer.append(gantry);
const plates = {};
for (const k of TESTS) { const p = el('div', 'ct-plate'); p.dataset.test = k; p.innerHTML = `<i class="hook l"></i><i class="hook r"></i><b class="t"></b><div class="pic"><img alt=""></div><div class="rows"></div><div class="stale"></div><i class="mark"></i>`;
  p.querySelector('.t').textContent = W.names[k]; p.querySelector('.stale').textContent = W.stale; gantry.append(p);
  const tab = el('button', 'ct-hist'); tab.dataset.test = k; tab.setAttribute('aria-label', W.names[k]); tab.innerHTML = '<img alt="">'; tab.onclick = () => openHist(k); p.append(tab);
  plates[k] = p; life.label(p); }

// ---- the control desk: a lever, the big key on a yellow plate, a knob and a valve wheel, each with its name under it -----------------------------
const SVG = {
  weigh: `<svg viewBox="0 0 100 100"><rect x="22" y="70" width="56" height="18" rx="5" fill="#3a3f4a"/><rect x="30" y="64" width="40" height="10" rx="3" fill="#5a616e"/><g class="arm"><rect x="46" y="20" width="8" height="50" rx="3" fill="#9aa4b0"/><circle cx="50" cy="20" r="14" fill="#ffd23f" stroke="#26355e" stroke-width="4"/></g></svg>`,
  ride: `<svg viewBox="0 0 100 100"><circle class="fill" cx="50" cy="50" r="44" fill="none" stroke="#1f8f8a" stroke-width="6" stroke-dasharray="276" stroke-dashoffset="276" transform="rotate(-90 50 50)"/><g class="key"><rect x="46" y="52" width="8" height="34" rx="3" fill="#9aa2ad"/><circle cx="34" cy="36" r="16" fill="none" stroke="#c0703f" stroke-width="8"/><circle cx="66" cy="36" r="16" fill="none" stroke="#c0703f" stroke-width="8"/></g></svg>`,
  wriggle: `<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="40" fill="#3a3f4a"/><g class="knob"><circle cx="50" cy="50" r="30" fill="#5a616e"/><rect x="46" y="22" width="8" height="22" rx="3" fill="#f2e6cc"/></g></svg>`,
  rain: `<svg viewBox="0 0 100 100"><g class="wheel"><circle cx="50" cy="50" r="38" fill="none" stroke="#c8343a" stroke-width="9"/>${[0, 60, 120].map((a) => `<rect x="46" y="14" width="8" height="72" rx="3" fill="#a3282e" transform="rotate(${a} 50 50)"/>`).join('')}<circle cx="50" cy="50" r="9" fill="#3a3f4a"/></g></svg>`,
};
const ctl = {}, clab = {};
for (const k of TESTS) { const b = el('button', `ct-ctl ct-${k}`, SVG[k]); b.dataset.test = k; b.setAttribute('aria-label', W.names[k]); b.onclick = (e) => { if (!canWork(k)) pressControl(k); else if (!e.detail) hands[k].auto(); }; layer.append(b); ctl[k] = b;
  const l = el('div', 'ii-told ct-clab'); l.textContent = W.names[k]; layer.append(l); clab[k] = l; life.label(l); }
// BUILD-PLAN II-2: the lever is pulled down, the key is wound two whole turns, the knob is turned to its one stop and the tap is turned a quarter turn. Each then starts its test exactly as its
// click does: how strongly or how fast the child's hand moves is never passed on. A plain click, or a press of the keyboard, makes the whole movement by itself. After each use a fresh hand waits
const hands = {}, LEVER = 75, KNOB = 140; const canWork = (k) => !(ST.busy || ST.step === 'end' || ST.view !== 'rig' || ST.room || ST.holding || document.body.dataset.instruct === 'on') && (k === 'weigh' || weighPassed());
const inCtl = (k, x, y) => { const r = ctl[k].querySelector('svg').getBoundingClientRect(); return [r.left + x / 100 * r.width, r.top + y / 100 * r.height]; };
function drawCtl(k, v, x = 0) { const q = (s) => ctl[k].querySelector(s), sh = x ? `translateX(${x.toFixed(1)}px) ` : '';   // v is the handle's own angle in degrees
  if (k === 'weigh') q('.arm').style.transform = `${sh}rotate(${v}deg)`; if (k === 'wriggle') for (const a of q('.knob').getAnimations()) a.cancel(); if (k === 'wriggle') q('.knob').style.transform = `${sh}rotate(${Math.max(0, Math.min(KNOB, v))}deg)`; if (k === 'rain') q('.wheel').style.transform = `${sh}rotate(${v}deg)`;
  if (k === 'ride') { for (const a of q('.fill').getAnimations()) a.cancel(); q('.key').style.transform = `${sh}rotate(${v}deg)`; q('.fill').style.strokeDashoffset = `${276 * (1 - Math.min(1, Math.abs(v) / 720))}`; } }
function arm(k) { if (hands[k]) hands[k].stop(); const a = LEVER * Math.PI / 180, base = { view: ctl[k], hit: () => canWork(k), next: () => nextThing() === ctl[k] }, go = () => { arm(k); pressControl(k, true); };
  hands[k] = k === 'weigh' ? handPull({ ...base, from: () => inCtl(k, 50, 20), to: () => inCtl(k, 50 + 50 * Math.sin(a), 70 - 50 * Math.cos(a)), enough: 0.5, autoSec: 0.35, onHint: (q) => drawCtl(k, q * LEVER), onProgress: (q, i) => drawCtl(k, q * LEVER, i.shake[0]), onDone: go })
    : k === 'wriggle' ? handTurn({ ...base, centre: () => inCtl(k, 50, 50), stops: [KNOB], at: 0, autoSec: 0.35, onHint: (q) => drawCtl(k, q * KNOB), onAngle: (v, i) => drawCtl(k, v, i.shake[0]), onStop: () => { hands[k].stop(); go(); } })
    : handTurn({ ...base, centre: () => inCtl(k, 50, 50), turns: k === 'ride' ? 2 : 0.25, autoSec: k === 'ride' ? 0.8 : 0.35, onHint: (q) => drawCtl(k, q * (k === 'ride' ? 360 : 90)), onAngle: (v, i) => drawCtl(k, v, i.shake[0]), onStop: go }); }
for (const k of TESTS) arm(k);
const flap = el('div', 'ct-flap'); flap.textContent = W.flap; flap.onclick = () => { sound('bonk', { gain: 0.25, toy: true }); flo([W.flap]); flap.animate([{ transform: 'rotate(-1.5deg)' }, { transform: 'rotate(1.5deg)' }, { transform: 'none' }], { duration: 260 }); }; layer.append(flap);

// ---- the replay: the border of a strip of film, the scrub bar with its handle and two arrows, yellow rings on the parts --------------------------------
const film = el('div', 'ct-film'); layer.append(film);
const scrub = el('div', 'ct-scrub', `<button class="ct-step l" aria-label="back"></button><div class="bar"><i class="done"></i><button class="ct-handle" aria-label="handle"></button></div><button class="ct-step r" aria-label="forward"></button>`); layer.append(scrub);
const bar = scrub.querySelector('.bar'), handle = scrub.querySelector('.ct-handle');
const prings = {};

// ---- the change view: the spares wall with every one of Popper's parts, and a ring on each place of the invention ---------------------------------------
const wall = el('div', 'ct-wall'); layer.append(wall);
const spares = {}; let PICS = {};
const places = {}; for (const p of ['way', 'seat', 'x0', 'x1', 'x2']) { const r = el('button', `ct-place${p === 'way' || p === 'seat' ? '' : ' small'}`); r.dataset.place = p; r.setAttribute('aria-label', p); r.onclick = () => clickPlace(p); layer.append(r); places[p] = r; }

// the label tied to a part, the "Tested" tag, the card of what went wrong, and the popover of earlier results
const tags = el('div', 'ct-tags'); layer.append(tags);
const testedTag = el('div', 'ct-tested'); testedTag.textContent = W.tested; layer.append(testedTag);
let foundCard = null, histPop = null;
const roomPlates = {};

// ---- placing everything over the picture, every frame -----------------------------------------------------------------------------------------------
const mid = (e) => { const r = e.getBoundingClientRect(); return r.width ? [Math.round(r.left + r.width / 2), Math.round(r.top + r.height / 2)] : null; };
const vis = (e, on) => { e.style.visibility = on ? '' : 'hidden'; };
const shown = (e) => e && e.style.visibility !== 'hidden' && !e.hidden && e.isConnected && getComputedStyle(e).visibility !== 'hidden' && getComputedStyle(e).display !== 'none';
const pageXY = ([x, y]) => { const r = view.getBoundingClientRect(); return [x + r.left, y + r.top]; };
let partXY = {};
// where the ring of a part sits: the winch of the rope hoist, the middle of any other way up or seat, and for an extra its own place round the seat
const SPOTS = [[-1.3, 0.7, 0.4], [1.3, 0.7, 0.4], [0, 1.5, 0.4]];
const spotXY = (i) => { const I = Wd.inv; if (!I) return null; const p = SPOTS[i]; const v = new THREE.Vector3(p[0], I.seatAt.y + p[1] - 0.5, p[2]); I.carrier.localToWorld(v); return toView(v); };
const placeable = () => (Wd.inv ? Wd.inv.inv.extras.filter((e) => PARTS[e] && !PARTS[e].noPlace) : []);
function ringXY(id) { const I = Wd.inv; if (!I || !I.parts[id]) return null; if (id === 'hoist') { const v = new THREE.Vector3(); I.parts.hoist.userData.crank.getWorldPosition(v); return toView(v); }
  if (PARTS[id].kind === 'extra' && !PARTS[id].noPlace) { const i = placeable().indexOf(id); if (i >= 0) return spotXY(i); } return Wd.partXY(id); }
function placesXY() { const I = Wd.inv; if (!I) return {}; const base = Wd.placeXY(); return { way: I.inv.wayUp ? ringXY(I.inv.wayUp) : base.way, seat: base.seat, x0: spotXY(0), x1: spotXY(1), x2: spotXY(2) }; }
function place() {
  const Wv = view.clientWidth, Hv = view.clientHeight, sc = Hv / 520, rig = ST.view === 'rig', rep = ST.view === 'replay', chg = ST.view === 'change', end = ST.step === 'end';
  document.body.dataset.ctView = ST.view;
  // the plates: four in a row, anchored to the right edge, beginning at least 530 pixels from the left
  const pw = Math.round(150 * sc), gap = Math.round(12 * sc), x0 = Math.max(530 * sc, Wv - 16 * sc - 4 * pw - 3 * gap);
  gantry.style.left = `${x0 - 10 * sc}px`; gantry.style.top = '0px'; gantry.style.width = `${4 * pw + 3 * gap + 20 * sc}px`; gantry.style.setProperty('--pw', `${pw}px`); gantry.style.setProperty('--gap', `${gap}px`); gantry.style.setProperty('--sc', sc);
  vis(gantry, !chg && !end);
  // the controls along the bottom of the picture, over the desk
  const cs = Math.round(96 * sc), cy = Hv - cs / 2 - 30 * sc, cx0 = Wv * 0.37, cx1 = Wv * 0.74;
  TESTS.forEach((k, i) => { const x = cx0 + (cx1 - cx0) * i / 3; const b = ctl[k]; b.style.width = b.style.height = `${cs}px`; b.style.left = `${x - cs / 2}px`; b.style.top = `${cy - cs / 2}px`; vis(b, rig && !end);
    const l = clab[k]; l.style.left = `${x}px`; l.style.top = `${cy + cs / 2 + 2 * sc}px`; vis(l, rig && !end); });
  const covered = !weighPassed(); const fx = cx0 + (cx1 - cx0) / 3 - cs / 2 - 12 * sc; flap.style.left = `${fx}px`; flap.style.top = `${cy - cs / 2 - 6 * sc}px`; flap.style.width = `${cx1 - cx0 - (cx1 - cx0) / 3 + cs + 24 * sc}px`; flap.style.height = `${cs + 6 * sc}px`;
  vis(flap, rig && !end && covered && !ST.busy);
  // the replay's border and bar
  vis(film, rep); vis(scrub, rep); if (rep) { scrub.style.left = `${Wv * 0.2}px`; scrub.style.width = `${Wv * 0.6}px`; scrub.style.top = `${Hv - 62 * sc}px`; placeHandle(); }
  partXY = placesXY();
  // rings that would sit on each other are pushed apart sideways, so that each part can be clicked on its own
  const ps = Object.entries(prings).map(([id, r]) => [r, ringXY(id)]).filter(([, xy]) => xy).map(([r, xy]) => [r, [...xy]]); const ringGap = 76;   // handover pass: renamed from gap, which was already declared above
  for (let it = 0; it < 6; it++) for (let i = 0; i < ps.length; i++) for (let j = i + 1; j < ps.length; j++) { const a = ps[i][1], b = ps[j][1], dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy); if (d >= ringGap) continue; const push = (ringGap - d) / 2, sx = dx >= 0 ? 1 : -1; a[0] -= sx * push; b[0] += sx * push; }
  for (const [r, xy] of ps) { r.style.left = `${xy[0]}px`; r.style.top = `${xy[1]}px`; vis(r, rep && !ST.busy); }
  // the spares wall at the right of the change view, and a ring on each place of the invention
  vis(wall, chg && !ST.busy); if (chg) { wall.style.right = `${16 * sc}px`; wall.style.top = `${10 * sc}px`; }
  const held = ST.change && ST.change.held, hk = held ? PARTS[held].kind : null;
  for (const [p, r] of Object.entries(places)) { const xy = partXY[p]; if (!xy) { vis(r, false); continue; } r.style.left = `${xy[0]}px`; r.style.top = `${xy[1]}px`;
    const kind = p === 'way' ? 'way' : p === 'seat' ? 'seat' : 'extra'; const filled = !!placeHas(p); const on = chg && !ST.busy && ((hk && hk === kind) || (!hk && filled));
    vis(r, on); r.classList.toggle('filled', filled); r.classList.toggle('target', !!hk && hk === kind);
    // a fitted extra shows its small picture inside its ring, because the part itself is drawn on the seat
    if (kind === 'extra') { const want = placeHas(p) || ''; if (r.dataset.has !== want) { r.dataset.has = want; r.innerHTML = want && PICS[want] ? `<img alt="" src="${PICS[want]}">` : ''; } } }
  // the labels tied to parts, the "Tested" tag, the card of what went wrong
  // handover pass: a label follows its ring where the rings were pushed apart, and stands under its ring when beside it would cover another ring or a plate
  { const vr = view.getBoundingClientRect(), keep = [...Object.values(prings).filter((r) => !r.hidden).map((r) => { const q = r.getBoundingClientRect(); return [q.left - vr.left, q.top - vr.top, q.right - vr.left, q.bottom - vr.top, r.dataset.part]; }), ...[...gantry.children].map((p) => { const q = p.getBoundingClientRect(); return [q.left - vr.left, q.top - vr.top, q.right - vr.left, q.bottom - vr.top, '']; })];
  for (const t of tags.children) { let xy = ringXY(t.dataset.part); if (!xy) { vis(t, false); continue; } const pr = prings[t.dataset.part]; if (pr && pr.style.left) xy = [parseFloat(pr.style.left), parseFloat(pr.style.top)];
    const w = t.offsetWidth, h = t.offsetHeight, rr = pr ? pr.offsetWidth / 2 : 33; let lx = xy[0] + 40 * sc, ly = xy[1] - 10 * sc;
    const hits = (x, y) => keep.some(([a, b, c, d, id]) => id !== t.dataset.part && x < c + 4 && x + w > a - 4 && y < d + 4 && y + h > b - 4);
    if (hits(lx, ly)) { lx = xy[0] - w / 2; ly = xy[1] + rr + 6; }
    t.style.left = `${lx}px`; t.style.top = `${ly}px`; vis(t, !end && !chg); } }
  { const ib = Wd.anchors.invention(); if (ib) { const [x, y] = toView(ib); testedTag.style.left = `${x + 40 * sc}px`; testedTag.style.top = `${y - 20 * sc}px`; } vis(testedTag, ST.tested && !chg); }
  // the card of what went wrong stands in the middle, just above the scrub bar
  // the card of what went wrong stands just above the scrub bar, to the right of the parts' rings
  if (foundCard) { const vl = view.getBoundingClientRect().left; const ringR = Math.max(Wv * 0.5 - foundCard.offsetWidth / 2, ...[...document.querySelectorAll('.ct-pring, .ct-label')].map((r) => r.getBoundingClientRect().right - vl + 18));
    foundCard.style.left = `${Math.min(Wv - foundCard.offsetWidth - 16, ringR)}px`; let fTop = Hv - 62 * sc - foundCard.offsetHeight - 14;
    // round 4: a card that would touch a speech bubble above it drops by the overlap and a small gap, never lower than 4 pixels above the film's bar
    { const fl = parseFloat(foundCard.style.left), fr = fl + foundCard.offsetWidth; const lowB = [...document.querySelectorAll('.ii-bub')].filter((b) => b.offsetParent !== null && b.offsetTop < fTop && b.offsetLeft < fr && b.offsetLeft + b.offsetWidth > fl).map((b) => b.offsetTop + b.offsetHeight);
      const need = Math.max(fTop, ...lowB.map((bb) => bb + 8)); fTop = Math.min(need, Hv - 62 * sc - foundCard.offsetHeight - 4); }
    foundCard.style.top = `${fTop}px`; }
  // the yellow plates over the tickets of the brief card, when a rule must make room
  for (const [r, b] of Object.entries(roomPlates)) { const t = card.el.querySelector(`.ticket[data-rule="${r}"]`); if (!t) continue; const tr = t.getBoundingClientRect(), vr = view.getBoundingClientRect(); b.style.left = `${tr.left - vr.left - 4}px`; b.style.top = `${tr.top - vr.top - 4}px`; b.style.width = `${tr.width + 8}px`; b.style.height = `${tr.height + 8}px`; }
  vis(card.el, !chg || true); placeBubbles(); placeHist();
  // the places of the targets, for the play scripts only
  const T = window.fair.targets;
  for (const k of TESTS) { T[`ctl:${k}`] = shown(ctl[k]) && !(k !== 'weigh' && shown(flap)) ? mid(ctl[k]) : null; T[`plate:${k}`] = mid(plates[k]); const h = plates[k].querySelector('.ct-hist'); T[`hist:${k}`] = shown(h) ? mid(h) : null;
    const a = plates[k].querySelector('.ct-add'); T[`add:${k}`] = a && shown(a) ? mid(a) : null;
    for (const b of plates[k].querySelectorAll('.ct-add')) if (shown(b)) T[`add:${k}:${b.dataset.rule}`] = mid(b); }
  T.flap = shown(flap) ? mid(flap) : null; T.handle = shown(scrub) ? mid(handle) : null; T.bar = shown(scrub) ? mid(bar) : null; const br = bar.getBoundingClientRect(); T.barL = [Math.round(br.left + 6), Math.round(br.top + br.height / 2)]; T.barR = [Math.round(br.right - 6), Math.round(br.top + br.height / 2)];
  T.stepL = shown(scrub) ? mid(scrub.querySelector('.ct-step.l')) : null; T.stepR = shown(scrub) ? mid(scrub.querySelector('.ct-step.r')) : null;
  for (const [id, r] of Object.entries(prings)) T[`part:${id}`] = shown(r) ? mid(r) : null;
  for (const [id, b] of Object.entries(spares)) T[`spare:${id}`] = shown(wall) && !b.classList.contains('gone') ? mid(b) : null;
  for (const [p, r] of Object.entries(places)) T[`place:${p}`] = shown(r) ? mid(r) : null;
  for (const [r, b] of Object.entries(roomPlates)) T[`room:${r}`] = mid(b);
  T.board = mid(gantry); T.empty = pageXY([Wv * 0.47, Hv * 0.5]);
  requestAnimationFrame(place); }
requestAnimationFrame(place);

// ---- results ----------------------------------------------------------------------------------------------------------------------------------------
const lastRun = (k) => { const r = ST.plates[k].runs; return r.length ? r[r.length - 1] : null; };
const current = (k) => { const r = lastRun(k); return r && !ST.plates[k].stale ? r : null; };
const weighPassed = () => { const r = current('weigh'); return !!(r && r.pass); };
function result(kind, inv) { const f = facts(inv), way = inv.wayUp; const out = { kind, inv: JSON.parse(JSON.stringify(inv)), weight: f.weight, carry: f.carry, lifts: f.lifts, holds: f.holds, dry: f.dry };
  if (kind === 'weigh') { out.readings = [{ key: 'weigh', text: W.weigh(f.weight, nm(way), f.carry), pass: f.lifts }]; }
  if (kind === 'ride') { const e = egg(inv), loud = loudParts(inv).length > 0, free = !PARTS[way].onStairs; Object.assign(out, { egg: e, loud, stairs: free });
    out.readings = [{ key: 'egg', text: W.egg[e], pass: e === 'whole', rule: 'gentle' }, { key: 'ears', text: loud ? W.loud : W.quiet, pass: !loud, rule: 'quiet' }, { key: 'stairs', text: free ? W.free : W.stuck, pass: free, rule: 'stairs' }]; }
  if (kind === 'wriggle') out.readings = [{ key: 'wriggle', text: f.holds ? W.stayed : W.fell, pass: f.holds }];
  if (kind === 'rain') out.readings = [{ key: 'rain', text: f.dry ? W.dry : W.soaked, pass: f.dry }];
  out.pass = out.readings.every((r) => r.pass); return out; }
// the parts that failed a reading (BRIEF.md, "The replay, and finding the part")
function failedParts(kind, key, inv) { const all = [inv.wayUp, inv.seat, ...inv.extras].filter(Boolean);
  if (kind === 'weigh') return [inv.wayUp, ...(inv.seat && PARTS[inv.seat].weight >= 3 ? [inv.seat] : [])];
  if (key === 'egg') return all.filter((p) => (PARTS[p].bump ?? 0) >= 2 || (PARTS[p].hard ?? 0) >= 2);
  if (key === 'ears') return all.filter((p) => PARTS[p].loud);
  if (key === 'stairs') return [inv.wayUp];
  return [inv.seat || inv.wayUp]; }
const cardWords = (kind, key, part, run) => { if (kind === 'rain' && part === 'pod') return W.roof; if (kind === 'weigh' && part === 'tub' && run.inv.wayUp === 'balloons' || (kind === 'weigh' && part === 'balloons' && run.inv.seat === 'tub')) return W.tubBalloons; return run.readings.find((r) => r.key === key).text; };
const wrongWords = (kind, part, run) => (kind === 'rain' && part === 'hoist' && run.inv.seat === 'pod' ? W.ropeHeld : W.find);

// ---- the standing sentence and the band ---------------------------------------------------------------------------------------------------------------
const firstUnrun = () => ['ride', 'wriggle', 'rain'].find((k) => !current(k));
function standing() {
  if (ST.step === 'end') return floNow;
  if (ST.view === 'replay') return [ST.replay && ST.replay.say || W.find];
  if (ST.view === 'change') return [W.oneAtATime];
  if (ST.room) return [W.room];
  if (ST.standing) return [ST.standing];
  // after a change the brief gives no sentence: the plates' own words stand in its place (game/NEW-WORDS.md, Crash Test)
  if (anyStale() && !current('weigh')) return [W.stale];
  if (!current('weigh')) return [W.weighNow];
  if (!weighPassed()) return [lastRun('weigh').readings[0].text];
  const u = firstUnrun(); if (u) return [W[`${u}Now`]];
  return floNow.length ? floNow : [W.find]; }
const restFlo = () => { if (!document.body.dataset.instruct) flo(standing()); };
const anyFailShown = () => TESTS.some((k) => { const r = current(k); return r && !r.pass; });
const allRun = () => TESTS.every((k) => ST.plates[k].runs.length);
const anyStale = () => TESTS.some((k) => ST.plates[k].stale && ST.plates[k].runs.length);
const failedNotReplayed = () => TESTS.filter((k) => { const r = current(k); return r && !r.pass && !ST.plates[k].replayed; });
let B = {};
function band() { if (ST.step === 'end' || document.body.dataset.instruct || ST.holding) return; const els = [];
  const n = nextThing(); const mk = (key, label, fn) => { const b = B[key] && B[key].textContent === label ? B[key] : (B[key] = btn(label, 'sun', fn)); b.classList.toggle('ii-still', n !== b); return b; };
  if (ST.room) { els.push(mk('keep', W.keep, () => endRoom())); setTray(els); return; }
  if (ST.view === 'replay') { if (ST.replay && ST.replay.got) els.push(mk('change', W.change, () => openChange())); setTray(els); return; }
  if (ST.view === 'change') { els.push(mk('test', W.testAgain, () => closeChange(true))); els.push(mk('leave', W.leave, () => closeChange(false))); setTray(els); return; }
  if (anyFailShown() || (current('weigh') && !weighPassed())) els.push(mk('watch', W.watch, () => openReplay()));
  if (ST.found) els.push(mk('change', W.change, () => openChange()));
  if (anyStale()) els.push(mk('runall', W.runAll, () => runAll()));
  els.push(el('span', 'ii-push'));
  if (allRun() || (current('weigh') && !weighPassed())) els.push(mk('take', W.take, () => takeIt()));
  setTray(els); }
// the one next press (BRIEF.md, steps 2 to 9): marked with .ii-next for ../../yard/click.js; band buttons that are not it are still (.ii-still)
function nextThing() { if (document.body.dataset.instruct === 'try' && ST.replay) return ST.replay.moved ? null : handle;
  if (document.body.dataset.instruct || ST.busy || ST.step === 'end' || ST.holding) return null;
  if (ST.room) return null;
  if (ST.view === 'replay') return ST.replay && !ST.replay.moved ? handle : (ST.replay && ST.replay.got ? B.change || null : null);
  if (ST.view === 'change') return ST.change && ST.change.changed ? B.test || null : null;
  if (!current('weigh') && !anyStale()) return ctl.weigh;
  if (anyStale()) return B.runall || null;
  if (!weighPassed()) return failedNotReplayed().length ? B.watch || null : (ST.found ? B.change || null : B.watch || null);
  const u = firstUnrun(); if (u) return ctl[u];
  if (failedNotReplayed().length) return B.watch || null;
  if (anyFailShown()) return ST.found && ST.plates[lastFailed()].replayed ? B.change || null : B.watch || null;
  if (ST.tested) return B.take || null;
  return null; }
const lastFailed = () => { let best = null, at = -1; for (const k of TESTS) { const r = current(k); if (r && !r.pass && r.at > at) { at = r.at; best = k; } } return best; };
setInterval(() => { const n = nextThing(); for (const e of document.querySelectorAll('.ii-next')) if (e !== n) e.classList.remove('ii-next'); if (n) n.classList.add('ii-next');
  for (const b of Object.values(B)) if (b) b.classList.toggle('ii-still', b !== n);
  for (const k of TESTS) plates[k].classList.toggle('ring', failedNotReplayed().includes(k)); }, 120);
clickLevel({ press: '.ct-ctl, .ct-hist, .ct-add, .ct-handle, .ct-step, .ct-pring, .ct-spare:not(.gone), .ct-place, .ct-room', next: '.ii-next', notNext: '.ii-still',
  off: (e) => e.style.visibility === 'hidden' || e.hidden || e.classList.contains('gone') || (e.closest && e.closest('[style*="visibility: hidden"]') !== null) });

// ---- running a test -------------------------------------------------------------------------------------------------------------------------------
let rid = 0;
function pressControl(k, byHand = false) { if (ST.busy && !(k === 'rain' && ST.running === 'rain')) return; if (ST.step === 'end' || ST.view !== 'rig' || ST.room || ST.holding) return;   // while Florence's sentence waits for "Next", a new test would take its "Next" away for good
  if (k === 'rain' && ST.running === 'rain') { ST.abort = true; return; }
  if (k !== 'weigh' && !weighPassed()) { flap.onclick(); return; }
  C.decisions++; runTest(k, { byHand }); }   // which test to run is the child's choice (QUESTIONS.md, Crash Test)
// the film of a test plays live: every moving thing is set for the moment t; sounds fire at their moments
// PROUD-PLAN item 14: each test's card shows its own photograph, taken at that test's telling moment (in the film's authored seconds): the dial at
// the weigh-in, the seat at the top of the ride, Tin Pickle at the wriggle (as he falls, if the seat does not hold him), and the rain on the seat
const tellAt = (kind, out) => (kind === 'weigh' ? 1.75 : kind === 'ride' ? 5.5 : kind === 'wriggle' ? (out.holds ? 4.2 : 3.0) : 3.8) * DUR[kind] / AUTH[kind];
function playFilm(kind, out, spd, slowly = true) { return new Promise((resolve) => { const d = DUR[kind], fired = new Set(); let last = performance.now(), t = 0, rate = 1; ST.abort = false; if (slowly) heldBreath();
  // BUILD-PLAN II-3: as the egg leaves its cup, time slows to a third until it lands on the glass, with a breath of sound as it leaves, and then goes on as before
  const leaves = kind === 'ride' && slowly ? eggLeaves(out) : null; let flew = false; const tell = tellAt(kind, out);
  const step = () => { const now = performance.now(), was = t, was_ = last; t += (now - last) / 1000 * spd * rate; last = now; if (leaves !== null && !flew && t >= leaves) { flew = true; t = Math.max(was, leaves); if (!less()) rate = 1 / 3; breath({ sec: 0.8 }); } if (rate < 1 && t >= leaves + eggFlight) rate = Math.min(1, rate + (now - was_) / 220); t = Math.min(d, t); ST.filmT = t; Wd.pose(kind, out, t); cues(kind, out, t, fired, spd);
    if (!out.pic && t >= tell) { Wd.pose(kind, out, tell); out.pic = Wd.snap(); Wd.pose(kind, out, t); }
    if (ST.abort) { resolve('stopped'); return; } if (t >= d) { resolve('done'); return; } requestAnimationFrame(step); }; requestAnimationFrame(step); }); }
function cues(kind, out, t0, fired, spd) { const t = t0 * AUTH[kind] / DUR[kind]; const at = (name, s, fn) => { if (t >= s && !fired.has(name)) { fired.add(name); fn(); } }; const g = spd > 1 ? 0.7 : 1, way = out.inv.wayUp, seat = out.inv.seat;
  at('start', 0, () => sound('whirr', { gain: 0.5 * g }));
  if (kind === 'weigh') { at('crane', 0.1, () => sound('hoist', { gain: 0.3 * g })); at('dial', 1.3, () => sound('tick', { gain: 1 * g }));
    if (out.lifts) { at('lift', 1.7, () => sound(partSound(way), { gain: 0.7 * g })); at('trot', 3.6, () => sound('woof', { gain: 0.6 * g })); at('gate', 4.3, () => sound('clank', { gain: 0.3 * g })); }
    else { at('strain', 1.7, () => sound(partSound(way), { gain: 0.6 * g })); if (way === 'balloons') at('loose', 2.5, () => sound('whistle', { gain: 0.6 * g })); at('sink', 2.8, () => sound('whimper', { gain: 0.35 * g })); } }
  if (kind === 'ride') { if (!ST.byHand) { at('key', 0, () => sound('tick', { gain: 1.2 * g })); at('key2', 0.4, () => sound('tick', { gain: 1.2 * g })); at('key3', 0.8, () => sound('tick', { gain: 1.2 * g })); }   // wound by the child's hand: it has ticked already
    at('go', 1.0, () => sound(partSound(way), { gain: 0.8 * g })); for (const p of loudParts(out.inv)) at(`loud${p}`, 1.1, () => sound(partSound(p), { gain: 0.7 * g }));
    if (out.egg === 'smashed') { at('smash', way === 'rockets' ? 2.4 : 1.8, () => sound('whistle', { gain: 0.7 * g })); at('splat', way === 'rockets' ? 3.4 : 2.8, () => sound('splat', { gain: 0.6 * g })); }
    if (out.egg === 'cracked') at('crack', 2.6, () => sound('pock', { gain: 0.6 * g }));
    if (!out.stairs) at('gus', 2.5, () => sound('bonk', { gain: 0.3 * g, toy: true }));
    at('woof', 5.8, () => sound('woof', { gain: 0.6 * g })); }
  if (kind === 'wriggle') { at('wr', 0.5, () => sound('rattle', { gain: 0.5 * g })); at('go', 0.6, () => sound(partSound(way), { gain: 0.7 * g })); if (!out.holds) { at('out', 2.4, () => sound('whistle', { gain: 0.6 * g })); at('land', 3.5, () => sound('woof', { gain: 0.7 * g })); } else at('woof', 4.5, () => sound('woof', { gain: 0.6 * g })); }
  if (kind === 'rain') { at('valve', 0.1, () => sound('rattle', { gain: 0.4 * g })); at('rain', 0.3, () => sound('splash', { gain: 0.4 * g })); at('go', 0.8, () => sound(partSound(way), { gain: 0.6 * g }));
    if (!out.dry) { at('wet', 2.4, () => sound('splash', { gain: 0.6 * g })); if (seat === 'hammock') at('drop', 3.1, () => sound('splat', { gain: 0.6 * g })); at('whim', 3.6, () => sound('whimper', { gain: 0.3 * g })); } else at('woof', 4.8, () => sound('woof', { gain: 0.6 * g })); } }
// the controls move as they are used. After the child's hand (or the plain click) has worked one, only the lever still moves: it goes back up
function animateControl(k, spd, byHand) { const b = ctl[k]; if (byHand) { if (k === 'weigh') { b.querySelector('.arm').style.transform = ''; b.querySelector('.arm').animate([{ transform: `rotate(${LEVER}deg)` }, { transform: `rotate(${LEVER}deg)`, offset: 0.8 }, { transform: 'rotate(0)' }], { duration: 1600 / spd }); } return; }
  drawCtl(k, 0);
  if (k === 'weigh') b.querySelector('.arm').animate([{ transform: 'rotate(0)' }, { transform: 'rotate(50deg)' }, { transform: 'rotate(50deg)', offset: 0.8 }, { transform: 'rotate(0)' }], { duration: 1600 / spd, transformOrigin: '50px 70px' });
  if (k === 'ride') { b.querySelector('.key').animate([{ transform: 'rotate(0)' }, { transform: 'rotate(720deg)' }], { duration: 1000 / spd, easing: 'ease-in-out' }); b.querySelector('.fill').animate([{ strokeDashoffset: 276 }, { strokeDashoffset: 0 }], { duration: 1000 / spd, fill: 'forwards' }); }
  if (k === 'wriggle') b.querySelector('.knob').animate([{ transform: 'rotate(0)' }, { transform: 'rotate(140deg)' }], { duration: 500 / spd, fill: 'forwards' });
  if (k === 'rain') b.querySelector('.wheel').animate([{ transform: 'rotate(0)' }, { transform: 'rotate(360deg)' }], { duration: 900 / spd }); }
async function runTest(k, o = {}) { if (ST.busy && !o.chain) return; ST.busy = true; ST.running = k; closeFound(); closeHist(); ST.standing = null; const inv = JSON.parse(JSON.stringify(ST.inv));
  const repeat = ST.plates[k].runs.length > 0, spd = o.speed || (repeat ? 2 : 1); const out = result(k, inv); out.at = ++rid;
  if (repeat && !o.chain && !ST.repeatSaid) { ST.repeatSaid = true; flo([W.double]); }
  ST.byHand = !!o.byHand; Wd.holdUp(false); animateControl(k, spd, ST.byHand); setTray([]); const t0 = performance.now();
  if (k === 'rain') { setTimeout(() => { ctl.rain.classList.add('open'); }, 0); }
  gantry.classList.toggle('away', k === 'ride'); const how = await playFilm(k, out, spd, !o.chain); gantry.classList.remove('away'); ctl.rain.classList.remove('open'); ST.running = null;
  if (how === 'stopped') { // the wheel shut: the rain and the ride stop and Tin Pickle is lowered back
    sound('rattle', { gain: 0.4 }); ctl.rain.querySelector('.wheel').animate([{ transform: 'rotate(0)' }, { transform: 'rotate(-360deg)' }], { duration: 700 }); await wait(0.3); Wd.restPose();
    ST.busy = false; ST.standing = W.rainShut; band(); restFlo(); return 'stopped'; }
  C.longestWait = Math.max(C.longestWait, (performance.now() - t0) / 1000);
  if (!out.pic) out.pic = Wd.snap(); const P = ST.plates[k]; const failedBefore = P.failAt; P.runs.push(out); P.stale = false; if (!out.pass) { P.failAt = ST.changes; P.replayed = false; }
  await showPlate(k, out, spd);
  recordRun(k, out);
  // discoveries: all four tests run, with the fourth result on its plate; and the same test passing after one change
  if (TESTS.filter((q) => ST.plates[q].runs.length).length >= 2 && !ST.testFound) { ST.testFound = true; found(DISCOVERIES, 'crash.test', { at: gantry }); }
  if (out.pass && failedBefore !== null && ST.changes > failedBefore) { found(DISCOVERIES, 'crash.improve', { at: plates[k] }); P.failAt = null; }
  if (!out.pass) { if (!(k === 'rain' && !ST.rainFailSeen)) bubble('juno', W.juno); if (!ST.gusSaid && !(k === 'rain' && !ST.rainFailSeen)) { ST.gusSaid = true; bubble('gus', W.gusOnce); } sound('bonk', { gain: 0.25, toy: true }); }
  if (!ST.flop && !out.pass) { const kind = out.egg === 'smashed' ? 'smashed' : k === 'rain' ? 'soaked' : k === 'wriggle' ? 'fell' : k === 'weigh' ? 'nolift' : null; if (kind) { ST.flop = kind; writeCrash(); } }
  ST.busy = false;
  if (o.chain) return out;
  // after the first result of each test Florence says what was seen, as a held sentence; a repeat's result is a standing sentence
  const words = k === 'weigh' && out.pass ? W.weighHeld(out.weight, low(nm(inv.wayUp)), out.carry) : out.readings.map((r) => r.text).join(' ');
  if (!repeat) { ST.holding = true; await heldFlo(words); if (k === 'rain' && !out.pass && !ST.rainFailSeen) { ST.rainFailSeen = true; await rainFail(); } ST.holding = false; }
  else ST.standing = words;
  checkTested(); band(); restFlo(); return out; }
// step 4: the first rain test always fails, and three sentences follow one another
async function rainFail() { ST.step = 'rainfail'; Wd.F.nanDot.pose('wide'); await heldBy('nan', W.nan); Wd.F.nanDot.pose('stand'); await heldBy('gus', W.gus2); ST.standing = W.rainFound; }
// "Run all four again": one after another at twice the speed, in no more than 11 seconds
async function runAll() { if (ST.busy || ST.view !== 'rig') return; C.moveOn += 0; ST.busy = true; setTray([]); heldBreath(); const t0 = performance.now(); const outs = [];
  for (const k of TESTS) { if (k !== 'weigh' && !weighPassed()) break; outs.push(await runTest(k, { chain: true, speed: 2.2 })); ST.busy = true; }
  C.longestWait = Math.max(C.longestWait, (performance.now() - t0) / 1000); ST.busy = false;
  const fails = outs.filter((o) => o && !o.pass); ST.standing = fails.length ? fails.map((o) => o.readings.filter((r) => !r.pass).map((r) => r.text).join(' ')).join(' ') : outs[outs.length - 1].readings.map((r) => r.text).join(' ');
  checkTested(); band(); restFlo(); }

// ---- the plates: the picture first, then the sentence, then the mark ----------------------------------------------------------------------------------
const TICK = '<svg viewBox="0 0 40 40"><path d="M8 21l8 8L33 10" fill="none" stroke="#1f7a3a" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const CROSS = '<svg viewBox="0 0 40 40"><path d="M10 10l20 20M30 10L10 30" fill="none" stroke="#b8323a" stroke-width="6" stroke-linecap="round"/><circle cx="20" cy="20" r="17" fill="none" stroke="#b8323a" stroke-width="3"/></svg>';
const ICON = { egg: '<svg viewBox="0 0 30 30"><ellipse cx="15" cy="16" rx="8" ry="11" fill="#fbf3e0" stroke="#26355e" stroke-width="2"/></svg>',
  ears: '<svg viewBox="0 0 30 30"><path d="M8 26V10c0-4 5-6 6-1l1 17M22 26V10c0-4-5-6-6-1" fill="#9aa2ad" stroke="#26355e" stroke-width="2"/></svg>',
  stairs: '<svg viewBox="0 0 30 30"><path d="M3 27h7v-6h7v-6h7V9h4" fill="none" stroke="#26355e" stroke-width="2.6"/></svg>' };
async function showPlate(k, out, spd) { const p = plates[k]; p.classList.remove('fresh'); void p.offsetWidth; p.classList.add('fresh'); p.classList.remove('pass', 'fail', 'stale');
  const img = p.querySelector('.pic img'); img.src = out.pic || ''; const rows = p.querySelector('.rows'); rows.innerHTML = ''; const mk = p.querySelector('.mark'); mk.innerHTML = ''; mk.className = 'mark';
  // the plate fills in order (picture, words, mark): 0.8 seconds for a first run, a fifth of that when the four run again together
  const pause = (s) => wait(spd >= 2 ? s * 0.2 : s);
  sound('pock', { gain: 0.5 }); await pause(0.25);
  for (const r of out.readings) { const row = el('div', `row ${r.pass ? 'ok' : 'no'}`); const ticket = r.rule && (brief.rules || []).includes(r.rule) ? card.el.querySelector(`.ticket[data-rule="${r.rule}"] svg`) : null;
    row.innerHTML = `${k === 'ride' ? `<span class="ic">${ICON[r.key]}</span>` : ''}<span class="tx"></span>${ticket ? `<span class="tk">${ticket.outerHTML}</span>` : ''}${k === 'ride' ? `<i class="rm"></i>` : ''}`; row.querySelector('.tx').textContent = r.text; rows.append(row);
    if (k === 'ride') { await pause(0.15); row.querySelector('.rm').innerHTML = r.pass ? TICK : CROSS; }
    if (k === 'ride' && !r.pass && r.rule && !(brief.rules || []).includes(r.rule)) { const n = el('div', 'notOn'); n.innerHTML = `<span></span>`; n.querySelector('span').textContent = W.notOn; const a = el('button', 'ct-add'); a.textContent = W.addRule; a.dataset.rule = r.rule; a.onclick = () => addRule(r.rule, a); n.append(a); rows.append(n); } }
  await pause(0.2); mk.innerHTML = out.pass ? TICK : CROSS; mk.classList.add(out.pass ? 'tick' : 'cross'); p.classList.add(out.pass ? 'pass' : 'fail'); sound(out.pass ? 'bell' : 'pock', { gain: out.pass ? 0.35 : 0.4 });
  // the first result's small picture stays in a corner once the test has been run again; a click on it shows the earlier results
  const P = ST.plates[k], tab = p.querySelector('.ct-hist'); if (P.runs.length > 1) { tab.querySelector('img').src = P.runs[0].pic || ''; tab.classList.add('on'); } }
function markStale() { for (const k of TESTS) { const P = ST.plates[k]; if (P.runs.length) { P.stale = true; plates[k].classList.add('stale'); plates[k].classList.remove('pass', 'fail'); } } ST.tested = false; }
function openHist(k) { closeHist(); const P = ST.plates[k]; if (P.runs.length < 2) return; sound('tick', { gain: 1 }); histPop = el('div', 'ct-histpop'); histPop.dataset.test = k;
  histPop.innerHTML = P.runs.slice(0, -1).slice(-3).map(() => '<div class="h"><img alt=""><p></p></div>').join(''); const hs = histPop.querySelectorAll('.h');
  P.runs.slice(0, -1).slice(-3).forEach((r, i) => { hs[i].querySelector('img').src = r.pic || ''; hs[i].querySelector('p').textContent = r.readings.map((x) => x.text).join(' '); }); layer.append(histPop); placeHist(); }
function closeHist() { if (histPop) histPop.remove(); histPop = null; }
function placeHist() { if (!histPop) return; const pr = plates[histPop.dataset.test].getBoundingClientRect(), vr = view.getBoundingClientRect(); histPop.style.left = `${Math.max(8, pr.left - vr.left - histPop.offsetWidth - 12)}px`; histPop.style.top = `${pr.top - vr.top + 20}px`; }

// ---- adding a rule from a plate ---------------------------------------------------------------------------------------------------------------------
function addRule(rule, from) { if (ST.busy || ST.room) return; C.decisions++; brief = record.get('brief');
  if ((brief.rules || []).length >= 3) { ST.room = { rule }; for (const r of brief.rules) { const b = el('button', 'ct-room'); b.dataset.rule = r; b.setAttribute('aria-label', r); b.onclick = () => makeRoom(r); layer.append(b); roomPlates[r] = b; } sound('tick', { gain: 1 }); band(); restFlo(); return; }
  putRule(rule); }
function putRule(rule) { brief = record.setRule(rule, true); card.update(brief); sound('pop', { gain: 0.6 }); sound('tick', { gain: 1 }); card.el.animate([{ transform: 'rotate(-2deg) scale(1.03)' }, { transform: 'none' }], { duration: 300 });
  ST.rulesAdded.push(rule); writeCrash(); refreshRows(); band(); restFlo(); }
function makeRoom(off) { const want = ST.room.rule; record.setRule(off, false); endRoom(); putRule(want); }
function endRoom() { ST.room = null; for (const k of Object.keys(roomPlates)) { roomPlates[k].remove(); delete roomPlates[k]; } band(); restFlo(); }
// the rows of the ride plate after the brief changes: the ticket shows beside a reading whose rule is now on the brief, and "Add this rule" goes
function refreshRows() { const r = current('ride') || lastRun('ride'); if (!r) return; const p = plates.ride; p.querySelectorAll('.notOn').forEach((n) => { if ((brief.rules || []).includes(n.querySelector('.ct-add').dataset.rule)) n.remove(); });
  [...p.querySelectorAll('.row')].forEach((row, i) => { const rd = r.readings[i]; if (!rd || !rd.rule || row.querySelector('.tk') || !(brief.rules || []).includes(rd.rule)) return; const t = card.el.querySelector(`.ticket[data-rule="${rd.rule}"] svg`); if (!t) return; const s = el('span', 'tk', t.outerHTML); row.insertBefore(s, row.querySelector('.rm')); }); }

// ---- the replay ---------------------------------------------------------------------------------------------------------------------------------------
function replayTarget() { const nr = failedNotReplayed(); const k = nr.length ? nr[nr.length - 1] : lastFailed(); return k; }
async function openReplay(kIn) { if (ST.busy || ST.view !== 'rig') return; const k = kIn || replayTarget(); if (!k) return; const run = current(k); if (!run) return; C.moveOn++;
  const key = run.readings.find((r) => !r.pass).key; ST.view = 'replay'; ST.step = 'replay'; ST.replay = { k, run, key, t: 0, moved: false, got: false, auto: true, failed: failedParts(k, key, run.inv) };
  closeFound(); document.body.classList.add('ct-dim'); sound('hum', { gain: 0.4 });
  // a yellow ring on every part of the invention as it was tested
  Wd.setInvention(run.inv); for (const id of [run.inv.wayUp, run.inv.seat, ...run.inv.extras].filter(Boolean)) { const r = el('button', 'ct-pring'); r.dataset.part = id; r.setAttribute('aria-label', nm(id)); r.onclick = () => clickPart(id); layer.append(r); prings[id] = r; }
  setT(0); ST.plates[k].replayed = true; band(); restFlo(); autoPlay();
  if (!ST.replayTold) { ST.replayTold = true; await replayPage(); } }
function replayPage() { return pages([{ say: [W.replay1], show: () => { scrub.setAttribute('data-instruct-try', ''); handle.setAttribute('data-instruct-try', ''); for (const b of scrub.querySelectorAll('button')) b.setAttribute('data-instruct-try', ''); },
  hide: () => { scrub.removeAttribute('data-instruct-try'); handle.removeAttribute('data-instruct-try'); }, tryIt: { ready: () => !!(ST.replay && ST.replay.moved), showMe: () => showMeHandle() } }],
  { say: (ps) => flo(ps), tray: setTray, button: btn, seen: 'inventions.crash.replay.told' }).then(() => { band(); restFlo(); }); }
function setT(t) { const R = ST.replay; if (!R) return; const d = DUR[R.k]; R.t = Math.max(0, Math.min(d, t)); Wd.pose(R.k, R.run, R.t); placeHandle(); }
function placeHandle() { const R = ST.replay; if (!R) return; const k = R.t / DUR[R.k]; handle.style.left = `${k * 100}%`; bar.querySelector('.done').style.width = `${k * 100}%`; }
async function autoPlay() { const R = ST.replay; let last = performance.now(); const step = () => { if (ST.replay !== R || !R.auto) return; const now = performance.now(); setT(R.t + (now - last) / 1000 * 0.45); last = now; if (R.t >= DUR[R.k]) { R.auto = false; return; } requestAnimationFrame(step); }; requestAnimationFrame(step); }
let wubAt = 0; const wub = () => { const n = performance.now(); if (n - wubAt > 160) { wubAt = n; sound('hum', { gain: 0.18 }); } };
const moved = () => { const R = ST.replay; if (!R) return; R.auto = false; if (!R.moved) { R.moved = true; band(); } wub(); };
const tAt = (clientX) => { const r = bar.getBoundingClientRect(); return (clientX - r.left) / r.width * DUR[ST.replay.k]; };
bar.addEventListener('pointerdown', (e) => { if (e.button !== 0 || !ST.replay || ST.busy) return; e.preventDefault(); setT(tAt(e.clientX)); moved(); C.decisions += 0;
  const mv = (ev) => { setT(tAt(ev.clientX)); moved(); }; const up = () => { window.removeEventListener('pointermove', mv); window.removeEventListener('pointerup', up); }; window.addEventListener('pointermove', mv); window.addEventListener('pointerup', up); });
scrub.querySelector('.ct-step.l').onclick = () => { if (!ST.replay) return; setT(ST.replay.t - DUR[ST.replay.k] / 40); moved(); sound('tick', { gain: 0.8 }); };
scrub.querySelector('.ct-step.r').onclick = () => { if (!ST.replay) return; setT(ST.replay.t + DUR[ST.replay.k] / 40); moved(); sound('tick', { gain: 0.8 }); };
// "Show me": the drawn pointer drags the handle to the right and back
function showMeHandle() { const R = ST.replay; const hp = () => { const m = mid(handle); return { x: m[0], y: m[1] }; }; const bx = (k) => () => { const r = bar.getBoundingClientRect(); return { x: r.left + r.width * k, y: r.top + r.height / 2 }; };
  R.auto = false; const from = R.t;
  return ghost([{ at: hp, ms: 600, press: true }, { at: bx(0.85), ms: 1100, then: () => tw(1.0, (q) => setT(from + (DUR[R.k] * 0.85 - from) * q)) }, { at: bx(0.3), ms: 900, after: 300, then: () => tw(0.8, (q) => setT(DUR[R.k] * (0.85 - 0.55 * q))) }]); }
// a click on a part of the invention in the replay
function clickPart(id) { const R = ST.replay; if (!R || ST.busy || document.body.dataset.instruct === 'on') return; C.decisions++;
  if (R.failed.includes(id)) { if (R.got) return; R.got = true; sound('pop', { gain: 0.6 }); sound('tick', { gain: 1 });
    const lab = el('div', 'ct-label'); lab.dataset.part = id; lab.textContent = W.label(R.k); tags.append(lab); ST.labels.push({ test: R.k, part: id }); writeCrash();
    foundCard = el('div', 'ii-card'); foundCard.innerHTML = '<p></p>'; foundCard.querySelector('p').textContent = cardWords(R.k, R.key, id, R.run); layer.append(foundCard); speakable(foundCard);
    found(DISCOVERIES, 'crash.inspect', { at: prings[id] }); ST.found = true; R.say = cardWords(R.k, R.key, id, R.run);
    if (R.k === 'rain' && !ST.umbrella) { ST.umbrella = true; ST.holding = true; band(); restFlo(); return heldBy('nan', W.umbrella).then(() => { ST.holding = false; band(); restFlo(); }); }
    band(); restFlo(); return; }
  sound('bonk', { gain: 0.25, toy: true }); prings[id].animate([{ transform: 'translateX(-6px)' }, { transform: 'translateX(6px)' }, { transform: 'translateX(-3px)' }, { transform: 'none' }], { duration: 300 });
  flo([wrongWords(R.k, id, R.run)]); }
function closeReplay() { ST.replay = null; for (const k of Object.keys(prings)) { prings[k].remove(); delete prings[k]; } document.body.classList.remove('ct-dim'); Wd.setInvention(ST.inv); Wd.restPose(); }
function closeFound() { if (foundCard) foundCard.remove(); foundCard = null; }

// ---- the change view --------------------------------------------------------------------------------------------------------------------------------
function buildWall() { wall.innerHTML = ''; const ids = [...POPPER_PARTS, 'umbrella']; PICS = { ...PICS, ...Wd.partPictures(ids.filter((i) => !PICS[i])) };
  const rows = [['ways', ids.filter((i) => PARTS[i].kind === 'way')], ['seats', ids.filter((i) => PARTS[i].kind === 'seat')], ['extras', ids.filter((i) => PARTS[i].kind === 'extra')]];
  for (const [r, list] of rows) { const row = el('div', 'wrow'); const h = el('div', 'ii-told wlab'); h.textContent = W.rows[r]; row.append(h); const line = el('div', 'wline');
    for (const id of list) { const cell = el('div', 'wcell'); const b = el('button', 'ct-spare'); b.dataset.part = id; b.setAttribute('aria-label', nm(id)); b.innerHTML = `<i class="peg"></i><img alt="" src="${PICS[id]}">`; b.onclick = () => clickSpare(id);
      const n = el('div', 'ii-told wname'); n.textContent = nm(id);   /* PROUD-PLAN item 15: the one name of yard/judge.js, as the writer chose it (WORDS-WRITTEN.md, Part 3 item C) */ cell.append(b, n); line.append(cell); spares[id] = b; if (id === 'umbrella') cell.classList.add('umb'); }
    row.append(line); wall.append(row); } }
const placeHas = (p) => { const I = ST.inv; if (p === 'way') return I.wayUp; if (p === 'seat') return I.seat; const ex = I.extras.filter((e) => !PARTS[e].noPlace); return ex[+p[1]] || null; };
const diff = (a, b) => { const add = b.extras.filter((e) => !a.extras.includes(e)), rem = a.extras.filter((e) => !b.extras.includes(e)); return (a.wayUp !== b.wayUp ? 1 : 0) + (a.seat !== b.seat ? 1 : 0) + Math.max(add.length, rem.length); };
async function openChange() { if (ST.busy || ST.view === 'change') return; C.moveOn++; if (ST.view === 'replay') closeReplay(); closeFound(); closeHist(); Wd.restPose();
  ST.view = 'change'; ST.step = 'change'; ST.change = { base: JSON.parse(JSON.stringify(ST.inv)), held: null, changed: false }; buildWall(); refreshWall(); setTray([]); restFlo(); ST.busy = true;
  Wd.gusTo('change', 0); const g = tw(2.0, (q) => Wd.gusTo('change', q)); await glide(Wd.changeCam(), 2.0); await g; ST.busy = false; band(); restFlo(); }
function refreshWall() { const used = new Set([ST.inv.wayUp, ST.inv.seat, ...ST.inv.extras]); for (const [id, b] of Object.entries(spares)) { b.classList.toggle('gone', used.has(id)); b.classList.toggle('held', ST.change && ST.change.held === id);
  const cell = b.parentElement; if (cell.classList.contains('umb')) cell.style.display = ST.umbrella ? '' : 'none'; } }
function tryInv(next) { if (diff(ST.change.base, next) > 1) { sound('bonk', { gain: 0.25, toy: true }); flo([W.oneAtATime]); return false; }
  ST.inv = next; ST.change.changed = diff(ST.change.base, next) > 0; C.decisions++; Wd.setInvention(ST.inv); for (const id of Object.keys(Wd.inv.parts)) life.part(Wd.inv.parts[id]); refreshWall(); band(); restFlo(); return true; }
function clickSpare(id) { if (ST.busy || !ST.change) return; if (ST.change.held !== id) C.decisions++; ST.change.held = ST.change.held === id ? null : id; sound('tick', { gain: 1 }); refreshWall(); }
function clickPlace(p) { if (ST.busy || !ST.change) return; const held = ST.change.held, I = ST.inv, has = placeHas(p);
  if (held) { const kind = PARTS[held].kind; ST.change.held = null; refreshWall();
    let next = JSON.parse(JSON.stringify(I));
    if (kind === 'way' && p === 'way') next.wayUp = held; else if (kind === 'seat' && p === 'seat') next.seat = held;
    else if (kind === 'extra' && p !== 'way' && p !== 'seat') { if (has) next.extras = next.extras.map((e) => (e === has ? held : e)); else if (next.extras.filter((e) => !PARTS[e].noPlace).length < MAX_EXTRAS) next.extras.push(held); }
    else { sound('bonk', { gain: 0.2, toy: true }); restFlo(); return; }
    if (tryInv(next)) { sound(partSound(held), { gain: 0.6 }); sound('clank', { gain: 0.35 }); } return; }
  if (!has) return;
  // a fitted part is taken off with a click; the way up stays, because without it nothing can be tested (QUESTIONS.md, Crash Test)
  if (p === 'way') { sound('bonk', { gain: 0.2, toy: true }); places.way.animate([{ transform: 'translateX(-5px)' }, { transform: 'translateX(5px)' }, { transform: 'none' }], { duration: 260 }); flo([W.oneAtATime]); return; }
  const next = JSON.parse(JSON.stringify(I)); if (p === 'seat') next.seat = null; else next.extras = next.extras.filter((e) => e !== has); if (tryInv(next)) sound('pop', { gain: 0.5 }); }
async function closeChange(test) { if (ST.busy || !ST.change) return; C.moveOn++; const base = ST.change.base;
  if (!test || !ST.change.changed) { ST.inv = base; Wd.setInvention(ST.inv); }
  else { const add = ST.inv.extras.filter((e) => !base.extras.includes(e)), rem = base.extras.filter((e) => !ST.inv.extras.includes(e));
    const off = base.wayUp !== ST.inv.wayUp ? base.wayUp : base.seat !== ST.inv.seat ? base.seat : rem[0] || null, on = base.wayUp !== ST.inv.wayUp ? ST.inv.wayUp : base.seat !== ST.inv.seat ? ST.inv.seat : add[0] || null;
    ST.changes++; ST.changeLog.push({ off, on }); record.setBuild(ST.inv); markStale(); tags.innerHTML = ''; writeCrash(); }
  ST.change = null; ST.busy = true; setTray([]); const g = tw(2.0, (q) => Wd.gusTo('rig', q)); await glide(Wd.rigCam(), 2.0); await g; Wd.gusHome(); ST.view = 'rig'; ST.step = 'again'; ST.busy = false; ST.standing = null; band(); restFlo(); }

// ---- the "Tested" tag, and taking it to the tower -------------------------------------------------------------------------------------------------------
function checkTested() { const all = TESTS.every((k) => { const r = current(k); return r && r.pass; }); if (all && !ST.tested) { ST.tested = true; ST.step = 'tested'; sound('bell', { gain: 0.7 }); bright(); Wd.F.nanDot.pose('clap'); Wd.F.pickle.wag(2); Wd.F.gus.cheer(1.2);
    setTimeout(() => Wd.F.nanDot.pose('stand'), 1600); ST.standing = W.passAll(nameOf(), ST.changes); writeCrash(); } }
async function takeIt() { if (ST.busy || ST.view !== 'rig') return;
  const fails = TESTS.filter((k) => { const r = current(k); return !r || !r.pass; });
  if (fails.length && !ST.warned) { ST.warned = true; ST.standing = W.passSome(nameOf(), 4 - fails.length, joinList(fails.map((k) => W.lows[k]))); restFlo(); return; }
  C.moveOn++; ST.busy = true; ST.step = 'end'; setTray([]); closeFound(); closeHist(); writeCrash(true);
  sound('crawler', { gain: 0.3 }); await tw(3.0, (q) => Wd.wheelOut(q)); ST.busy = false;
  try { if (FRAMED) window.parent.postMessage({ impossibleInventions: 'end', part: PART }, '*'); } catch (e) { /* played by itself */ }
  setTray([el('span', 'ii-push'), btn(NEXT || W.map, 'sun', () => { C.moveOn++; try { if (FRAMED) window.parent.postMessage({ impossibleInventions: 'next', part: PART }, '*'); else location.href = '../../game/index.html'; } catch (e) { /* nothing */ } })]); }

// ---- the record (BRIEF.md, "The record") ---------------------------------------------------------------------------------------------------------------
const summary = () => { const o = {}; for (const k of TESTS) { const r = current(k) || lastRun(k); if (!r) { o[k === 'ride' ? 'egg' : k] = null; continue; }
  if (k === 'ride') { o.egg = r.egg; o.ears = r.loud ? 'up' : 'down'; o.stairs = r.stairs; } else o[k] = r.pass; } return o; };
function recordRun(k, out) { ST.runsN = (ST.runsN || 0) + 1; if (k === 'rain' && !ST.firstRainSet) { ST.firstRainSet = true; ST.firstRain = JSON.parse(JSON.stringify(out.inv)); }
  if (!ST.firstWritten && (allRun() || (k === 'weigh' && !out.pass))) { ST.firstWritten = true; ST.firstSum = summary(); } writeCrash(); }
function writeCrash(done = false) { try { const raw = JSON.parse(localStorage.getItem(record.KEY) || '{}'); const old = raw.crash && typeof raw.crash === 'object' ? raw.crash : {};
  const c = { ...old, runs: (old.runsBase || 0) + (ST.runsN || 0), changes: [...(old.changesBase || []), ...ST.changeLog], labels: [...(old.labelsBase || []), ...ST.labels], rulesAdded: [...new Set([...(old.rulesBase || []), ...ST.rulesAdded])],
    last: summary(), tested: !!(old.tested || ST.tested), build: JSON.parse(JSON.stringify(ST.inv)), umbrella: !!(old.umbrella || ST.umbrella) };
  if (ST.firstSum && !old.first) c.first = ST.firstSum; if (ST.firstRain && !old.firstRain) c.firstRain = ST.firstRain; if (ST.flop && !old.flop) c.flop = ST.flop; if (done) c.done = true;
  raw.crash = c; localStorage.setItem(record.KEY, JSON.stringify(raw)); } catch (e) { /* the level still plays without a record */ } }
// what an earlier play had written stays: the counts of this play are added to it
(() => { try { const raw = JSON.parse(localStorage.getItem(record.KEY) || '{}'); const c = raw.crash; if (!c || typeof c !== 'object') return; c.runsBase = c.runs || 0; c.changesBase = c.changes || []; c.labelsBase = c.labels || []; c.rulesBase = c.rulesAdded || []; localStorage.setItem(record.KEY, JSON.stringify(raw)); } catch (e) { /* nothing kept */ } })();

// ---- the instruction page (step 1) ---------------------------------------------------------------------------------------------------------------------
const plateRing = (k) => () => { const r = plates[k].getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2, w: r.width + 8, h: r.height + 8 }; };
function openPages() { return pages([{ say: [W.open1], show: () => { bubble('gus', W.gus1); bubs.gus._held = true; point(TESTS.map(plateRing)); }, hide: () => { point(null); closeBubble('gus'); } }],
  { say: (ps) => flo(ps), tray: setTray, button: btn, seen: 'inventions.crash.told' }); }

// ---- starting the level, or opening it at one step (?at=) -----------------------------------------------------------------------------------------------
const quiet = async (k) => { const out = result(k, ST.inv); out.at = ++rid; Wd.pose(k, out, tellAt(k, out)); out.pic = Wd.snap(); Wd.pose(k, out, DUR[k]); Wd.restPose(); const P = ST.plates[k]; P.runs.push(out); P.stale = false; if (!out.pass) { P.failAt = ST.changes; P.replayed = false; } await showPlate(k, out, 8); recordRun(k, out); return out; };
function setInv(inv) { ST.inv = { wayUp: inv.wayUp, seat: inv.seat || null, extras: [...(inv.extras || [])] }; Wd.setInvention(ST.inv); for (const id of Object.keys(Wd.inv.parts)) life.part(Wd.inv.parts[id]); }
async function begin() {
  const at = AT || 'open'; Wd.setInvention(ST.inv); for (const id of Object.keys(Wd.inv.parts)) life.part(Wd.inv.parts[id]); Wd.holdUp(true);
  if (QS.get('parts')) { const [w, s, ...ex] = QS.get('parts').split(','); setInv({ wayUp: w, seat: s || null, extras: ex.filter(Boolean) }); ST.step = 'weigh'; band(); restFlo(); return; }
  if (at === 'open' || at === 'open.1') { ST.step = 'open'; await openPages(); ST.step = 'weigh'; band(); restFlo(); return; }
  ST.step = at; ST.replayTold = at !== 'replay.1' && at !== 'replay';
  if (at === 'weigh') { band(); restFlo(); return; }
  await quiet('weigh'); Wd.holdUp(false);
  if (at === 'ride' || at === 'wriggle' || at === 'rain') { if (at !== 'ride') await quiet('ride'); if (at === 'rain') await quiet('wriggle'); band(); restFlo(); await wait(0.3); await runTest(at); return; }
  await quiet('ride'); await quiet('wriggle');
  if (at === 'rainfail') { band(); await runTest('rain'); return; }
  await quiet('rain'); ST.rainFailSeen = true; ST.standing = W.rainFound;
  if (at === 'replay' || at === 'replay.1') { band(); restFlo(); await openReplay('rain'); return; }
  if (at === 'label' || at === 'umbrella') { band(); await openReplay('rain'); ST.replay.moved = true; ST.replay.auto = false; setT(DUR.rain * 0.7); if (at === 'label') ST.umbrella = true; clickPart('pod'); return; }
  ST.umbrella = true; ST.found = true; ST.plates.rain.replayed = true;
  if (at === 'change') { band(); await openChange(); return; }
  if (at === 'rule') { setInv({ wayUp: 'rockets', seat: 'pod', extras: ['glitter'] }); markStale(); await quiet('weigh'); await quiet('ride'); band(); restFlo(); await wait(0.2); const a = plates.ride.querySelector('.ct-add'); if (a) a.click(); return; }
  setInv({ wayUp: 'hoist', seat: 'pod', extras: ['umbrella'] }); ST.changes = 1; ST.changeLog = [{ off: 'strap', on: 'umbrella' }]; record.setBuild(ST.inv); markStale();
  if (at === 'again') { band(); restFlo(); return; }
  for (const k of TESTS) await quiet(k); checkTested(); band(); restFlo();
  if (at === 'end') { await wait(0.3); await takeIt(); } }
requestAnimationFrame(() => requestAnimationFrame(() => begin()));
