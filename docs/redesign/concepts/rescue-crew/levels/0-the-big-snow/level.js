// The Big Snow, the opening of Rescue Crew (BRIEF.md), built on the shared world module (../../../world/), the shared valley (../../valley/),
// the level kit and the shared modules (instruct, discovery, pressable). The title screen and the world map come first; one press on Rescue
// Crew's sign dives to the valley, where Bo's snowplough drives from the port to Beacon Station at dusk (ride.js), and the night passes. In the
// watch tower at 6:30 the child chooses the crew's colour and badge, Tally prints three slips, and the child turns the brass telescope to look at
// the three places and photograph them. Every sentence comes from BRIEF.md or ../../WORDS-WRITTEN.md (W numbers); none is written here.
import { $, btn, says, setTray, setPlace, ui } from '../../../level-kit/shell.js';
import { THREE, newScene, setScene, start, QS, tw, view, canvas, cam, drawSky, renderer, plate, glide, SPEED } from '../../../level-kit/stage.js';
import { beep, chime } from '../../../level-kit/sound.js';
import { pages, hold, point, ghost } from '../../../instruct/instruct.js';
import { glass } from '../../../discovery/discovery.js';
import { cornerButton, showTitle } from '../../../pressable/pressable.js';
import { buildWorld, town, wx, wz } from '../../../city-streets/journey/world.js';
import { playPiece, playing } from '../../../game/music.js';
import { worldState } from '../../../world/state.js';
import { chapterSigns, MAP2 } from '../../../world/signs2.js';
import { arrive, mapLook } from '../../../world/arrive.js';
import { titleBeat } from '../../../world/title.js';
import { checkPath } from '../../../world/path.js';
import { DISCOVERIES } from '../../valley/discoveries.js';
import * as record from '../../valley/record.js';
import { COLOURS } from '../../valley/layout.js';
import { slip, sourceCard, photo as photoCard, openable, portrait } from '../../valley/cards.js';
import { clickLevel } from '../../valley/click.js';
import { SOUND } from '../../valley/valley-sound.js';
import { briefing } from '../../../explorer/briefing.js';
import { mission } from '../../../explorer/record.js';
import { REWARDS } from '../../game/rewards-data.js';
import { alive } from '../../valley/alive.js';
import { heldBreath, bright, mood } from '../../valley/tune.js';
import { sfx } from '../../../engage/sound.js';
import { unitFor } from '../../../engage/base.js';
import { makeValley, SPOTS, drawEmblem } from './scene.js';
import { path as ridePath, TIMES, drive } from './ride.js';

const PART = '0-the-big-snow', NEXT = QS.get('next'), FRAMED = window.parent !== window;
const STEPS = ['title', 'map', 'ride', 'night', 'colour', 'emblem', 'tally-1', 'tally-2', 'tally-3', 'slips', 'source', 'telescope-1', 'telescope-2', 'look', 'result-1', 'result-2', 'end'];
const RAW_AT = QS.get('at');
// a game part-way through on this device starts on the world map, without the title (QUESTIONS.md: the valley map is not joined yet)
const AT = STEPS.includes(RAW_AT) ? RAW_AT : record.has('crew') ? 'map' : 'title';
const JOURNEY = ['title', 'map', 'ride', 'night'].includes(AT);
setPlace({ number: 11, town: 'Rescue Crew', level: 'The Big Snow', label: '' });
const ms = (sec) => sec * 1000 / SPEED, later = (sec, fn) => setTimeout(fn, ms(sec));
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), lerp = (a, b, k) => a + (b - a) * k, mix3 = (p, q, k) => p.map((v, i) => v + (q[i] - v) * k);
const smooth = (t) => { t = clamp(t); return t * t * t * (t * (t * 6 - 15) + 10); };

// ---- the words: the brief's own, and the writer's (W numbers in ../../WORDS-WRITTEN.md) ------------------------------------------------------
const W = {
  game: 'Rescue Crew',
  map: 'Snow is on its way to the valley by the river. Beacon Station has asked for you.',
  ride: 'Bo is taking us over the bridge in the snowplough. Look, the first flakes are falling.',
  night: 'It snowed all night. The clock on the tower says half past six.',
  skipRide: 'Skip the ride',
  ife1: 'Good morning, Commander. Today you are in charge. Every crew flies its own colour. Which is ours?',
  crew: 'That is your crew. You can change the colour or the badge now, and it will be on everything today.',
  meet: 'Meet Tally',
  t1: 'This is Tally. Tally reads every report and prints what it thinks is so.', t2: 'The little lamps show how sure Tally is.', t3: 'You can click a slip to see where it came from.',
  slip: { bridge: 'Bridge Road is clear.', pond: 'Mill Pond is frozen over.', bakery: 'The bakery is open.' },
  sure: { bridge: 'Very sure.', pond: 'Fairly sure.', bakery: 'Not sure.' },
  where: 'Where this came from',                                                                       // DIRECTION.md section 3, the source card
  source: { bridge: 'From the evening patrol. Yesterday, 18:00.', pond: 'From Snow Post 2. Today, 6:00.', bakery: 'No report today. On most days the bakery opens at 6:00.' },
  old: 'old news',
  scope1: 'Tally cannot look out of the window. You can. Turn the telescope and see for yourself.',
  scope2: 'You can drag the telescope, or click a little flag in the valley.',
  photo: 'Take a photograph',
  w6: 'Nothing happens there, but the telescope turns towards a little flag when you click the flag.',   // W6
  saw: { bridge: 'Bridge Road is under deep snow. Tally was very sure, and it is not so. Tally’s report was from last night, before the snow.',
    pond: 'The pond is frozen. Tally was fairly sure, and it is so.', bakery: 'The bakery is open. Tally was not sure, because nobody had told it. It is so all the same.' },
  card: { bridge: 'You saw: not so', pond: 'You saw: it is so', bakery: 'You saw: it is so' },
  result1: 'Tally was most sure about the one thing that was wrong. Being very sure is not the same as being right. It depends where the news came from.',
  result2: 'That is why the station has a commander. Tally is quick. You can look.',
  end: 'The telephones. Here we go, Commander.',
  down: 'Go down to the Call Room',
  mapWords: 'Valley map',                                                                                 // W1
  // heard and never shown (aria-label): the names of the five colours and the three badges, as the brief names them
  colours: { teal: 'teal', purple: 'purple', blue: 'blue', green: 'green', pink: 'pink' }, emblems: { snowflake: 'snowflake', lantern: 'lantern', paw: 'paw print' },
};
const ORDER_SLIPS = ['bridge', 'pond', 'bakery'];     // the slips on the rail, in the brief's order
const LAMPS = { bridge: 3, pond: 2, bakery: 1 };
const CREAM = '#efe6d4';                               // scarves and stripe before a colour is chosen (QUESTIONS.md)

// ---- the counts (BUILDER-RULES.md section 8) ---------------------------------------------------------------------------------------------------
const T0 = performance.now();
const C = { moveOn: 0, decisions: 0, pages: 0, longestWait: 0, firstAction: null, startShown: null, ride: 0, night: 0 };
const acted = () => { if (C.firstAction == null) C.firstAction = +((performance.now() - T0) / 1000).toFixed(1); };
const waited = (sec) => { C.longestWait = Math.max(C.longestWait, +sec.toFixed(1)); };
const decide = () => { C.decisions++; acted(); };
document.addEventListener('click', (e) => { if (e.target.closest && e.target.closest('[data-instruct]')) C.pages++; }, true);
const tell = (what) => { try { if (FRAMED) window.parent.postMessage({ rescueCrew: what, part: PART }, '*'); } catch (e) { /* played by itself */ } };
const seenRide = () => { try { return localStorage.getItem('rescuecrew.opening.ride') === '1'; } catch (e) { return false; } };
const markRide = () => { try { localStorage.setItem('rescuecrew.opening.ride', '1'); } catch (e) { /* the level still plays */ } };
const snd = (name, ...a) => { try { SOUND[name](...a); } catch (e) { /* sound is a nicety */ } };

const ST = { step: AT, phase: 'boot', colour: null, emblem: null, looked: [], photos: {}, opened: new Set(), firstSourceClosed: false, aimedByChild: false, rideSeen: false, built: false, roomT: 0, said: null };
let wanted = null;
window.game = { music: () => ({ wanted, now: playing() }) };

// ---- the world map scene (title, map and the dive) ---------------------------------------------------------------------------------------------
let M = null, world = null, WS = null, signs = {}, dest = null, arr = null, title = null;
const t0 = town('resc'), LOW = { eye: [wx(t0.c[0]) - 4, 34, wz(t0.c[1]) + 60], at: [wx(t0.c[0]), 0, wz(t0.c[1])], fov: 46 };
if (JOURNEY) {
  M = newScene(330, mapLook(null)); mapLook(M, { drawSky, renderer, THREE }); Object.assign(M, { still: true, minAspect: 1.7, bloom: 0.4, ao: 0.6 }); cam.far = 2400;
  { const c = M.sun.shadow.camera, half = 360, k = half / 62, [x, z] = [-170, 30], d = mapLook(null).sun; M.sun.target.position.set(x, 0, z); M.sun.position.set(x + d[0] * k, d[1] * k, z + d[2] * k); Object.assign(c, { left: -half, right: half, top: half * 0.75, bottom: -half * 0.75, far: 200 * k }); c.updateProjectionMatrix(); }
  WS = worldState('resc'); world = buildWorld(M.g, { done: WS.done, streets: true });
  ({ signs, dest } = chapterSigns({ s: M, plate, state: WS }));
  if (dest) dest.el.onclick = () => setOff();
  Object.assign(M, MAP2);
}

// ---- the valley (the ride, the night and the tower): built at the press on the sign, or at once for a step in the tower ---------------------------
let X = null, V = null, P = null, S = null, life = null;
function buildValley() { if (X) return X; ST.built = true;
  X = makeValley({ hour: 16.3, colour: CREAM }); ({ V, P, S } = X); X.setColour(CREAM); X.flagY(0);
  life = alive(X.s, V);
  X.onTick = (t, dt) => valleyTick(t, dt);
  cam.far = 2400; return X; }

// ---- the layer over the picture ------------------------------------------------------------------------------------------------------------------
const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text !== undefined && text !== null) e.textContent = text; return e; };
const layer = el('div', 'rc-layer bs-layer'); layer.id = 'rc'; view.append(layer);
const fadeEl = el('div', 'bs-fade'); view.append(fadeEl);
const left = el('div', 'rc-left'); $('say').before(left);
const setLeft = (els) => left.replaceChildren(...els);
let floNow = []; const say = (ps) => { floNow = [].concat(ps).filter(Boolean); says(floNow); };
const HOLD = { say: (ps) => say(ps), tray: (els) => setTray(els), button: (l, c, f) => btn(l, c, f) };
const PAGEOPTS = (seen, extra = {}) => ({ say: (ps) => say(ps), tray: (els) => setTray(els), button: (l, c, f) => btn(l, c, f), seen, ...extra });
const rel = () => view.getBoundingClientRect();

// Captain Ife's bubble, by her head, with its tail towards her
const ifeB = el('div', 'rc-bubble bs-ife'); ifeB.hidden = true; layer.append(ifeB);
function ifeSay(words) { if (!words) { ifeB.hidden = true; return; } ifeB.replaceChildren(portrait('ife', 40), el('span', '', words)); ifeB.hidden = false; placeIfe(); }
function placeIfe() { if (!X || ifeB.hidden) return; const [hx, hy] = X.headOf(P.ife); ifeB.style.left = `${Math.round(hx + 74)}px`; ifeB.style.top = `${Math.round(Math.max(SLIPS_BOTTOM() + 10, hy - 6))}px`; }
// Ife's held sentence: the band is empty and her bubble carries the words; the band keeps its "Next" button
const IFE_HOLD = { say: (ps) => { say([]); ifeSay([].concat(ps)[0]); }, tray: (els) => setTray(els), button: (l, c, f) => btn(l, c, f) };

// the five flags on the coat hooks, each on a yellow plate
const flagCol = el('div', 'bs-flags'); flagCol.hidden = true; layer.append(flagCol);
const flagBtns = {};
for (const k of Object.keys(COLOURS)) { const b = el('button', 'bs-flag'); b.type = 'button'; b.dataset.colour = k; b.setAttribute('aria-label', W.colours[k]);
  b.innerHTML = `<svg viewBox="0 0 70 50" aria-hidden="true"><rect x="6" y="3" width="4" height="46" rx="1" fill="#4a4036"/><path d="M10 5 H62 Q58 17 62 29 H10 Z" fill="${COLOURS[k]}"/><path d="M10 5 H62 Q61 8 61.6 10 H10 Z" fill="rgba(255,255,255,.22)"/></svg>`;
  b.onclick = () => chooseColour(k); flagCol.append(b); flagBtns[k] = b; }
// the three wooden badges on the sill, each on a yellow plate
const badgeRow = el('div', 'bs-badges'); badgeRow.hidden = true; layer.append(badgeRow);
const badgeBtns = {};
for (const k of ['snowflake', 'lantern', 'paw']) { const b = el('button', 'bs-badge'); b.type = 'button'; b.dataset.emblem = k; b.setAttribute('aria-label', W.emblems[k]);
  const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d');
  const g = x.createRadialGradient(54, 48, 8, 64, 64, 62); g.addColorStop(0, '#d8a46c'); g.addColorStop(1, '#9a6434'); x.fillStyle = g; x.beginPath(); x.arc(64, 64, 60, 0, Math.PI * 2); x.fill();
  x.strokeStyle = '#6a4020'; x.lineWidth = 5; x.beginPath(); x.arc(64, 64, 52, 0, Math.PI * 2); x.stroke(); drawEmblem(x, k, 64, 66, 30, '#4a2a12'); b.append(c);
  b.onclick = () => chooseEmblem(k); badgeRow.append(b); badgeBtns[k] = b; }

// the rail of slips along the top, each with the place for its photograph beside it
const rail = el('div', 'bs-rail'); rail.hidden = true; layer.append(rail);
const pairs = {};
for (const k of ORDER_SLIPS) { const pr = el('div', 'bs-pair'); pr.dataset.k = k; const sw = el('div', 'bs-slipw'); const sl = slip({ words: W.slip[k], lamps: LAMPS[k], sure: W.sure[k] }); sw.append(sl);
  const join = el('i', 'bs-join'); const slot = el('div', 'bs-slot'); const under = el('div', 'bs-under'); pr.append(sw, join, slot, under); rail.append(pr);
  sw.addEventListener('click', () => slipClick(k)); slot.addEventListener('click', () => pairClick(k)); pairs[k] = { pr, sw, sl, join, slot, under }; }
const SLIPS_BOTTOM = () => (rail.hidden ? 0 : rail.getBoundingClientRect().bottom - rel().top);

// the telescope: a grab area over it with a yellow plate at its foot; the three little flags' thin yellow rings; the round view
const scope = el('button', 'bs-scope'); scope.type = 'button'; scope.setAttribute('aria-label', 'telescope'); scope.append(el('i', 'rc-plate')); scope.hidden = true; layer.append(scope);
const rings = {};
for (const k of SPOTS) { const r = el('button', 'bs-ring'); r.type = 'button'; r.dataset.k = k; r.setAttribute('aria-label', k); r.hidden = true; r.onclick = () => flagClick(k); layer.append(r); rings[k] = r; }
const roundV = el('div', 'bs-view'); roundV.hidden = true; const roundC = document.createElement('canvas'); roundC.width = roundC.height = 600; roundV.append(roundC, el('i', 'bs-rim')); layer.append(roundV);
const roundX = roundC.getContext('2d');
const photoBtn = btn(W.photo, 'sun bs-photo rc-next', () => takePhoto()); photoBtn.hidden = true; layer.append(photoBtn);
const flash = el('div', 'bs-flash'); layer.append(flash);
const overlay = el('div', 'rc-overlay bs-overlay'); overlay.hidden = true; layer.append(overlay);

// ---- where everything stands on the screen: worked out from the picture whenever its size changes ------------------------------------------------
let FX = {};   // the screen places of the three little flags
function layout() { if (!X || !ST.room) return;
  const vw = view.clientWidth, vh = view.clientHeight;
  for (const k of SPOTS) { const [x, y] = X.toView(X.littleMid(k)); FX[k] = [x, y]; rings[k].style.left = `${Math.round(x - 28)}px`; rings[k].style.top = `${Math.round(y - 30)}px`; }
  const r = X.rectOf(S.telescope.root), foot = X.toView(X.scopeFoot()); const x0 = Math.max(0, r.x0 - 30), x1 = Math.min(vw, r.x1 + 30), y0 = Math.max(0, r.y0 - 20), y1 = Math.min(vh - 8, Math.max(foot[1], r.y1) + 10);
  Object.assign(scope.style, { left: `${Math.round(x0)}px`, top: `${Math.round(y0)}px`, width: `${Math.round(x1 - x0)}px`, height: `${Math.round(y1 - y0)}px` });
  const side = 300, vx = Math.round(vw * 0.545), vy = Math.round(Math.max(SLIPS_BOTTOM(), 96) + 8);
  Object.assign(roundV.style, { left: `${vx}px`, top: `${vy}px`, width: `${side}px`, height: `${side}px` });
  photoBtn.style.left = `${Math.round(vx + side / 2)}px`; photoBtn.style.top = `${vy + side + 12}px`;
  placeIfe(); }
let lastSize = ''; (function loop() { const sz = `${view.clientWidth}x${view.clientHeight}`; if (sz !== lastSize) { lastSize = sz; layout(); } requestAnimationFrame(loop); })();
new ResizeObserver(() => later(0.05, layout)).observe(view);

// ---- what Captain Ife looks at: whatever the child is doing --------------------------------------------------------------------------------------
const lookAt = (v3) => { if (P && v3) P.ife.look(v3.toArray ? v3.toArray() : v3); };
const lookChild = () => { if (X) P.ife.look(X.ROOM.eye); };

// ---- every picture of the valley ---------------------------------------------------------------------------------------------------------------------
let rT = -1, nT = -1, lastHour = -1;
function setHour(h) { if (Math.abs(h - lastHour) < 0.008) return; lastHour = h; V.setHour(h); }
function valleyTick(t, dt) {
  if (ST.phase === 'ride' && rT >= 0) rideStep(dt);
  else if (ST.phase === 'night' && nT >= 0) nightStep(dt);
  else if (ST.room) { ST.roomT += dt * SPEED; setHour(6.5 + Math.min(0.85, ST.roomT / 240)); scopeStep(dt); }
}

// ---- the journey: the dive from the map, the ride and the night ------------------------------------------------------------------------------------------
let diveT = -1, mapLast = 0;
if (M) M.tick = (t) => { const dt = mapLast ? Math.min(0.1, t - mapLast) : 0; mapLast = t; world.tick(t); if (arr) arr.tick(t, dt); publish();
  if (diveT >= 0) { diveT += dt * SPEED; const k = clamp(diveT / TIMES.dive), e = smooth(k); Object.assign(M, { eye: mix3(MAP2.eye, LOW.eye, e), at: mix3(MAP2.at, LOW.at, smooth(clamp(k * 1.3))), fov: lerp(MAP2.fov, LOW.fov, e) });
    if (k >= 1 && !ST.fading) intoValley(); } };
function setOff() { if (diveT >= 0 || (title && !title.gone) || ST.phase !== 'map') return; if (arr && !arr.over) arr.finish(); acted(); C.moveOn++; ST.step = 'ride'; ST.phase = 'dive';
  if (dest) dest.el.classList.remove('tap'); for (const p of Object.values(signs)) p.hide = true; beep(660, 0.1); ST.rideT0 = performance.now();
  ST.rideSeen = seenRide(); say([]); setLeft(ST.rideSeen ? [skipBtn()] : []);
  buildValley(); diveT = 0; }
function skipBtn() { const b = btn(W.skipRide, 'sun small bs-skip', skipRide); b.dataset.pressShine = 'no'; return b; }
function intoValley() { ST.fading = true; fadeEl.classList.add('on');
  setTimeout(() => { if (ST.phase !== 'dive') return; setScene(X.s); cam.far = 2400; S.beacon(true); ST.phase = 'ride'; rT = 0; say([W.ride]); snd('ambience', 'tower'); setTimeout(() => fadeEl.classList.remove('on'), 60); }, 280 / SPEED); }
function rideStep(dt) { if (rT === 0) ST.rideOnly = performance.now(); rT += dt * SPEED; const u = clamp(rT / TIMES.ride), d = drive(u) * ridePath.length, c = X.rideAt(d);
  Object.assign(X.s, c); plough(dt, u); setHour(lerp(16.3, 17.0, u)); V.setSnowfall(0.06 + smooth(u) * 0.4); S.setTime(17, Math.floor(lerp(36, 59, u)));
  if (u >= 1) { rT = -1; C.rideOnly = +((performance.now() - ST.rideOnly) / 1000).toFixed(1); waited(C.rideOnly); startNight(); } }
// the plough throws the snow to the side of the road as it goes; while the child holds the mouse button the blade goes down and throws more.
// Whatever the child does, the ride is the same ride and ends by itself
let pressed = false, bladeK = 0, throwIn = 0.3, throws = 0, bigThrows = 0; const BLADE_Y = 0.6;
canvas.addEventListener('pointerdown', (e) => { if (e.button || ST.phase !== 'ride' || rT < 0) return; pressed = true; sfx('clunk'); });
for (const ev of ['pointerup', 'pointercancel', 'blur']) addEventListener(ev, () => { pressed = false; });
function plough(dt, u) { const b = V.plough.blade, d = dt * SPEED; bladeK = clamp(bladeK + (pressed ? 1 : -1) * d / 0.15); b.position.y = BLADE_Y - 0.1 * bladeK;
  throwIn -= d; if (throwIn > 0 || u >= 0.985) return; throwIn = Math.max(0.05, throwIn + 0.3); throws++; if (pressed) bigThrows++; const h = V.plough.root.rotation.y, at = b.localToWorld(new THREE.Vector3(1.35, -0.1, 0.25));
  life.bursts.burst('snow', at, { size: pressed ? 'm' : 's', dir: [Math.cos(h) + Math.sin(h) * 0.25, 0.7, -Math.sin(h) + Math.cos(h) * 0.25], unit: unitFor(cam, at, view) }); }
function startNight() { pressed = false; V.plough.blade.position.y = BLADE_Y; mood('far'); ST.phase = 'night'; ST.step = 'night'; nT = 0; X.park(); Object.assign(X.s, { eye: [...X.NIGHT.eye], at: [...X.NIGHT.at], fov: X.NIGHT.fov }); say([W.night]); }
function nightStep(dt) { nT += dt * SPEED; const k = clamp(nT / TIMES.night), h = 18 + k * 12.5;
  setHour(h); V.setSnowfall(k < 0.7 ? 1 : (1 - k) / 0.3); X.yardSnow(smooth(clamp(k * 1.15))); const m = Math.round(18 * 60 + k * 12.5 * 60); S.setTime(Math.floor(m / 60) % 24, m % 60);
  if (k >= 1) { nT = -1; C.ride = +((performance.now() - ST.rideT0) / 1000).toFixed(1); C.night = TIMES.night; markRide(); settle(); } }
function skipRide() { if (!['dive', 'ride', 'night'].includes(ST.phase)) return; C.moveOn++; acted(); diveT = -1; rT = -1; nT = -1; markRide(); buildValley(); setScene(X.s); fadeEl.classList.remove('on'); say([W.night]); settle(true); }
// the camera settles in one move at a child's height in the tower room, and the room starts
async function settle(quick = false) { ST.phase = 'settle'; mood(null); setLeft([]); V.setSnowfall(0); S.setTime(6, 30); V.setHour(6.5); lastHour = 6.5;
  X.room(true); ST.room = true; snd('ambience', 'tower'); X.setColour(CREAM); X.flagY(0);
  if (!quick) { Object.assign(X.s, { eye: [...X.NIGHT.eye], at: [...X.NIGHT.at], fov: X.NIGHT.fov }); await glide({ eye: [...X.ROOM.eye], at: [...X.ROOM.at], fov: X.ROOM.fov }, 1.8); }
  roomReady(); toColour(quick); }
function roomReady() { layout(); later(0.25, layout); corner(); X.aim(X.yaw); tYaw = X.yaw; lookChild(); }
let cornerMade = false;
function corner() { if (cornerMade) return; cornerMade = true;
  if (!FRAMED) cornerButton({ into: view, icon: 'map', says: W.mapWords, label: W.mapWords, buttonClass: 'btn sun', map: () => { location.href = '../../game/index.html'; } });
  glass(DISCOVERIES, { slip: 'top' }); showTitle(view, W.game, 'The Big Snow'); }

// ---- step 3 and 4: the colour and the badge ------------------------------------------------------------------------------------------------------------------
// the mission briefing card comes before the first question, once in each attempt, inside the joined game and with ?brief=1 (../../game/PART-2-PLAN.md section 4)
// while the card shows, the room's camera turns to the right about its eye, so that Captain Ife's face stands left of the card (PROUD-PLAN.md, "Small faults", item 6, the fallback)
const BRIEF_TURN = 13.5;   // degrees
async function toColour(quick = false) { if (FRAMED || QS.get('brief') === '1') { ST.phase = 'brief'; ST.step = 'brief'; say([]); setTray([]);
    const { eye, at, fov } = X.ROOM, r = BRIEF_TURN * Math.PI / 180, fx = at[0] - eye[0], fz = at[2] - eye[2], aside = { eye: [...eye], at: [eye[0] + fx * Math.cos(r) - fz * Math.sin(r), at[1], eye[2] + fz * Math.cos(r) + fx * Math.sin(r)], fov };
    const card = !mission('resc').briefed();   // an attempt that has had its card has nothing to turn for
    if (card) { if (quick) Object.assign(X.s, aside); else await glide(aside, 0.6); }
    await briefing({ id: 'resc', text: REWARDS.briefing });
    if (card) { await glide({ eye: [...X.ROOM.eye], at: [...X.ROOM.at], fov: X.ROOM.fov }, 0.6); layout(); }
    acted(); }
  colourStep(); }
function colourStep() { ST.phase = 'colour'; ST.step = 'colour'; flagCol.hidden = false; say([]); ifeSay(W.ife1); setTray([]); }
async function chooseColour(k) { if (!ST.room || ST.phase === 'end') return; decide(); const first = !ST.colour; ST.colour = k; const hex = COLOURS[k];
  for (const [c, b] of Object.entries(flagBtns)) b.classList.toggle('on', c === k);
  beep(523 + Object.keys(COLOURS).indexOf(k) * 66, 0.08); X.setColour(hex); lookAt(X.flagTop());
  snd('flap'); const from = first ? 0 : 0.35; tw(0.9, (q) => X.flagY(lerp(from, 1, 1 - Math.pow(1 - q, 3)))); if (!first) X.flagY(from);
  if (first) { ifeSay(null); ST.phase = 'emblem'; ST.step = 'emblem'; badgeRow.hidden = false; later(0.25, () => snd('clink')); }
  emblemTray(); later(1.6, () => { if (ST.phase === 'emblem' || ST.phase === 'colour') lookChild(); }); }
function chooseEmblem(k) { if (!ST.room || ST.phase === 'end' || !ST.colour) return; decide(); ST.emblem = k;
  for (const [c, b] of Object.entries(badgeBtns)) b.classList.toggle('on', c === k);
  beep(659 + ['snowflake', 'lantern', 'paw'].indexOf(k) * 70, 0.08); X.setEmblem(k); lookAt(X.flagTop()); later(1.4, () => { if (ST.phase === 'emblem') lookChild(); });
  if (ST.phase === 'emblem') { say([W.crew]); emblemTray(); } }
const meetBtn = btn(W.meet, 'sun', () => meetTally());
function emblemTray() { if (ST.phase !== 'emblem') return; setTray(ST.colour && ST.emblem ? [meetBtn] : []); }

// ---- step 5: Tally's three slips ---------------------------------------------------------------------------------------------------------------------
async function meetTally() { if (ST.phase !== 'emblem' || !ST.colour || !ST.emblem) return; C.moveOn++; acted(); setTray([]); writeRecord();
  ST.phase = 'tally'; ST.step = 'tally-1'; await tallyPrints(); tallyPages(); }
async function tallyPrints(quick = false) { lookAt(V.tally.root.position.clone().add(new THREE.Vector3(0, 1.2, 0)));
  if (!quick) { const p0 = V.tally.root.position.clone(), to = p0.clone().lerp(new THREE.Vector3(...X.ROOM.eye), 0.04); to.y = p0.y; snd('purr');
    await tw(0.8, (q) => V.tally.root.position.lerpVectors(p0, to, q * q * (3 - 2 * q))); layout(); }
  rail.hidden = false; for (const k of ORDER_SLIPS) pairs[k].pr.classList.add('waiting');
  for (const k of ORDER_SLIPS) { V.tally.lamps(LAMPS[k]); snd('tick'); later(0.1, () => snd('whirr')); V.tally.print(0.8); pairs[k].pr.classList.remove('waiting'); pairs[k].pr.classList.add('bs-print'); if (!quick) await tw(0.75, () => {}); }
  V.tally.lamps(0); layout(); }
async function tallyPages() {
  const steps = ['tally-1', 'tally-2', 'tally-3'];
  const r = await pages([
    { say: [W.t1], show: () => { ST.step = steps[0]; point(() => { const q = X.rectOf(V.tally.root), v = rel(); return { x: v.left + (q.x0 + q.x1) / 2, y: v.top + (q.y0 + Math.min(q.y1, view.clientHeight - 6)) / 2, w: Math.min(q.x1, view.clientWidth - 8) - q.x0, h: Math.min(q.y1, view.clientHeight - 8) - q.y0 }; }); }, hide: () => point(null) },
    { say: [W.t2], show: () => { ST.step = steps[1]; point(ORDER_SLIPS.map((k) => pairs[k].sl.querySelector('.rc-lamps-row'))); }, hide: () => point(null) },
    { say: [W.t3], show: () => { ST.step = steps[2]; point(ORDER_SLIPS.map((k) => pairs[k].sl)); }, hide: () => point(null) },
  ], PAGEOPTS('rescuecrew.tower.tally'));
  if (r === 'cancelled') return; slipsOpen(); }
function slipsOpen() { ST.phase = 'slips'; ST.step = 'slips'; say([W.t3]); lookChild();
  for (const k of ORDER_SLIPS) { pairs[k].sw.classList.add('on'); openable(pairs[k].sl, { label: W.where }); }
  pairs.bridge.sl.classList.add('rc-next'); }
function slipClick(k) { if (!pairs[k].sw.classList.contains('on')) return; openSource(k); }
function sourceOf(k) { const line = { bridge: { kind: 'person', time: '18:00', words: W.source.bridge, old: true, oldWords: W.old }, pond: { kind: 'sensor', time: '6:00', words: W.source.pond }, bakery: { kind: 'person', time: '', words: W.source.bakery } }[k];
  const card = sourceCard({ title: W.where, lines: [line] }); if (k === 'bakery') { const w = card.querySelector('.rc-source-who'); if (w) w.replaceChildren(); const t = card.querySelector('.rc-source-time'); if (t) t.replaceChildren(); } return card; }
function openSource(k) { acted(); if (!ST.opened.has(k)) { ST.opened.add(k); decide(); } pairs.bridge.sl.classList.remove('rc-next');
  const prevStep = ST.step; if (ST.phase === 'slips') ST.step = 'source';
  overlay.replaceChildren(sourceOf(k)); overlay.className = 'rc-overlay bs-overlay bs-src'; overlay.hidden = false; snd('rustle'); lookAt(V.tally.root.position.clone().add(new THREE.Vector3(0, 1.2, 0)));
  const close = () => { overlay.hidden = true; overlay.removeEventListener('click', close); ST.step = prevStep === 'source' ? 'slips' : prevStep; snd('rustle', 'toy');
    if (ST.phase === 'slips' && !ST.firstSourceClosed) { ST.firstSourceClosed = true; telescopePages(); } };
  later(0.15, () => overlay.addEventListener('click', close)); }

// ---- step 6 and 7: the telescope ---------------------------------------------------------------------------------------------------------------------
let tYaw = 0, dragging = false, swing = null, lastCreak = 0, ghostOn = false;
const turning = () => dragging || !!swing || Math.abs(tYaw - X.yaw) > 0.0025;
const restOn = () => { if (turning()) return null; for (const k of SPOTS) if (Math.abs(X.yaw - X.YAW[k]) < 0.004) return k; return null; };
function scopeStep(dt) { if (!X) return;
  if (swing) { swing.t += dt * SPEED; const q = clamp(swing.t / swing.d), e = q * q * (3 - 2 * q); tYaw = lerp(swing.a, swing.b, e); X.aim(tYaw); if (q >= 1) { swing = null; } }
  else { const y = X.yaw, ny = y + (tYaw - y) * (1 - Math.exp(-dt * SPEED * 11)); X.aim(Math.abs(tYaw - ny) < 0.0008 ? tYaw : ny); }
  const moved = Math.abs(X.yaw - (scopeStep.last ?? X.yaw)); scopeStep.last = X.yaw; lastCreak += moved; if (lastCreak > 0.12) { lastCreak = 0; snd('creak'); }
  const on = restOn(), show = ST.scopeOn && (turning() || !!on);
  roundV.hidden = !show; if (show) { X.renderTo(roundX, 600, X.uOf(X.yaw)); }
  const canPhoto = ST.phase === 'look' && !!on && !ghostOn; photoBtn.hidden = !canPhoto; if (canPhoto) photoBtn.dataset.k = on; photoBtn.classList.toggle('rc-next', canPhoto && !ST.photos[on]); photoBtn.classList.toggle('rc-still', canPhoto && !!ST.photos[on]);
  scope.classList.toggle('rc-next', ST.phase === 'look' && !canPhoto || ST.step === 'telescope-2'); }
// the pointer's place across the picture and the telescope's turn are tied through the three little flags' places, so that the round view's place
// moves under the pointer: drag the telescope over a little flag and it points at it
const xsKeys = () => SPOTS.map((k) => [FX[k][0], X.YAW[k]]);
function yawOfX(x) { const p = xsKeys(); let a = p[0], b = p[1]; if (x > p[1][0]) { a = p[1]; b = p[2]; } const y = a[1] + (b[1] - a[1]) * (x - a[0]) / (b[0] - a[0]); return clamp(y, X.YAW_MIN, X.YAW_MAX); }
function xOfYaw(y) { const p = xsKeys(); let a = p[0], b = p[1]; if (y < p[1][1]) { a = p[1]; b = p[2]; } return a[0] + (b[0] - a[0]) * (y - a[1]) / (b[1] - a[1]); }
function turned() { if (ST.phase === 'look' && ST.said) { ST.said = null; say([W.scope2]); } }
scope.addEventListener('pointerdown', (e) => { if (!ST.scopeOn || ghostOn) return; if (document.body.dataset.instruct === 'on') return; e.preventDefault(); acted(); dragging = true; swing = null; life.pause(true); turned();
  const x0 = e.clientX, sx = xOfYaw(X.yaw); lookAt(X.scopeTip()); scope.setPointerCapture(e.pointerId);
  const mv = (ev) => { let y = yawOfX(sx + ev.clientX - x0); for (const k of SPOTS) if (Math.abs(y - X.YAW[k]) < 0.025) y = X.YAW[k]; tYaw = y; };
  const up = () => { scope.removeEventListener('pointermove', mv); scope.removeEventListener('pointerup', up); scope.removeEventListener('pointercancel', up); dragging = false; life.pause(false);
    let best = null, bd = 0.09; for (const k of SPOTS) { const d = Math.abs(tYaw - X.YAW[k]); if (d < bd) { bd = d; best = k; } } if (best) { tYaw = X.YAW[best]; ST.aimedByChild = true; snd('click', 'toy'); } };
  scope.addEventListener('pointermove', mv); scope.addEventListener('pointerup', up); scope.addEventListener('pointercancel', up); });
function swingTo(y, sec = 1) { swing = { a: X.yaw, b: y, t: 0, d: sec }; }
function flagClick(k, byChild = true) { if (!ST.scopeOn) return; if (byChild) { if (ghostOn) return; acted(); ST.aimedByChild = true; turned(); } swingTo(X.YAW[k], 1); lookAt(X.scopeTip()); beep(700, 0.04); }
async function telescopePages() { ST.phase = 'telescope'; ST.step = 'telescope-1'; scope.hidden = false; layout();
  const r = await pages([
    { say: [], show: () => { ST.step = 'telescope-1'; say([]); ifeSay(W.scope1); lookAt(X.scopeTip()); point(() => { const q = scope.getBoundingClientRect(); return { x: q.left + q.width / 2, y: q.top + q.height / 2, w: q.width - 20, h: q.height - 10 }; }); }, hide: () => { point(null); ifeSay(null); } },
    { say: [W.scope2], tryIt: { ready: () => ST.aimedByChild, showMe }, show: () => { ST.step = 'telescope-2'; scopeOn(true); tryMarks(true); }, hide: () => tryMarks(false) },
  ], PAGEOPTS('rescuecrew.tower.telescope'));
  if (r === 'cancelled') return; scopeOn(true); lookStep(); }
function scopeOn(on) { ST.scopeOn = on; for (const k of SPOTS) rings[k].hidden = !on; layout(); }
function tryMarks(on) { for (const e of [scope, ...Object.values(rings)]) { if (on) e.dataset.instructTry = ''; else delete e.dataset.instructTry; } }
// "Show me": a drawn pointer takes the telescope by its eyepiece, drags it to the pond's little flag and back to the middle; it takes no photograph
async function showMe() { ghostOn = true; const mid = X.yaw, p0 = targets.scope; if (!p0) { ghostOn = false; return; }
  const s0 = { x: p0[0], y: p0[1] }, pond = { x: s0.x + xOfYaw(X.YAW.pond) - xOfYaw(mid), y: s0.y };
  await ghost([{ at: s0, ms: 700, press: true, then: () => swingTo(X.YAW.pond, 1.3) }, { at: pond, ms: 1300, after: 900, then: () => swingTo(mid, 1.1) }, { at: s0, ms: 1100, after: 80 }]);
  await new Promise((r) => setTimeout(r, ms(0.2))); ghostOn = false; }
function lookStep() { ST.phase = 'look'; ST.step = 'look'; say([W.scope2]); }
view.addEventListener('click', (e) => { if (document.body.dataset.instruct) return; if (ST.phase !== 'look') return;
  if (e.target.closest('button, .bs-pair, .rc-overlay, .press-corner, .disc-glass, .disc-slip, .rc-openable, .bs-view')) return; beep(330, 0.05); ST.said = null; say([W.w6]); });

// ---- the photographs --------------------------------------------------------------------------------------------------------------------------------
function takePhoto() { const k = photoBtn.dataset.k; if (ST.phase !== 'look' || !k || restOn() !== k) return; decide();
  snd('camera'); flash.classList.remove('go'); void flash.offsetWidth; flash.classList.add('go');
  const url = X.photo(k); ST.photos[k] = url; if (!ST.looked.includes(k)) ST.looked.push(k);
  const pc = photoCard({ picture: url }); pc.classList.add('bs-photo-card'); const slot = pairs[k].slot; slot.replaceChildren(pc);
  const a = roundV.getBoundingClientRect(), b = slot.getBoundingClientRect(); const dx = a.left + a.width / 2 - (b.left + b.width / 2), dy = a.top + a.height / 2 - (b.top + b.height / 2), sc = a.width / Math.max(40, b.width);
  pc.animate([{ transform: `translate(${dx}px, ${dy}px) scale(${sc})`, opacity: 0.2 }, { transform: `translate(${dx * 0.4}px, ${dy * 0.4 - 30}px) scale(${1 + (sc - 1) * 0.4}) rotate(4deg)`, opacity: 1, offset: 0.5 }, { transform: 'rotate(-1.2deg)', opacity: 1 }], { duration: 700, easing: 'cubic-bezier(.3,.7,.3,1)' });
  later(0.7, () => snd('rustle'));
  ST.said = k; say([W.saw[k]]); lookAt(X.scopeTip());
  if (SPOTS.every((q) => ST.photos[q]) && ST.phase === 'look') { ST.phase = 'result-wait'; later(1.4, () => result()); } }

// ---- step 8: the result, evidence first --------------------------------------------------------------------------------------------------------------------
async function result(quick = false) { if (!quick) heldBreath(0.5); ST.phase = 'result'; ST.step = 'result-1'; scopeOn(false); scope.hidden = true; photoBtn.hidden = true; roundV.hidden = true; writeRecord(); lookAt(V.tally.root.position.clone().add(new THREE.Vector3(0, 1.2, 0)));
  for (const k of ORDER_SLIPS) { const p = pairs[k]; p.pr.classList.add('done'); p.join.classList.add('on'); p.under.replaceChildren(el('span', 'bs-saw', W.card[k])); }
  if (!quick) await tw(0.9, () => {});
  for (const k of ORDER_SLIPS) { const ok = k !== 'bridge'; pairs[k].under.append(el('i', `mark ${ok ? 'g' : 'p'}`, ok ? '✓' : '✕')); }
  snd('chime', 'toy'); chime(); bright();
  await hold([W.result1], HOLD);
  ST.step = 'result-2'; lookChild(); await hold([W.result2], IFE_HOLD); ifeSay(null);
  endStep(); }
function pairClick(k) { if (!['result', 'end'].includes(ST.phase) && !ST.photos[k]) return; if (!ST.photos[k]) return; acted();
  const big = el('div', 'bs-big'); const ph = photoCard({ picture: ST.photos[k] }); ph.classList.add('bs-bigphoto'); const sl = slip({ words: W.slip[k], lamps: LAMPS[k], sure: W.sure[k] }); const side = el('div', 'bs-bigside'); side.append(sl, sourceOf(k)); big.append(ph, side);
  overlay.replaceChildren(big); overlay.className = 'rc-overlay bs-overlay bs-bigw'; overlay.hidden = false; snd('camera', 'toy'); layer.classList.add('bs-pinned');   // round 2 item 2: Ife's bubble and "You saw" hidden while the pair is open
  const close = () => { overlay.hidden = true; layer.classList.remove('bs-pinned'); overlay.removeEventListener('click', close); }; later(0.15, () => overlay.addEventListener('click', close)); }

// ---- step 9: the telephones ---------------------------------------------------------------------------------------------------------------------------
function endStep() { ST.phase = 'end'; ST.step = 'end'; say([]); S.setTime(7, 30); setHour(7.4);
  snd('chime', 'toy'); later(1.1, () => snd('chime', 'toy')); later(0.8, () => { V.maple.poke(); snd('woof'); }); lookChild(); ifeSay(W.end); tell('end');
  setTray([btn(NEXT || W.down, 'sun', () => { C.moveOn++; acted(); try { if (FRAMED) window.parent.postMessage({ rescueCrew: 'next', part: PART }, '*'); else location.href = '../1-triage-desk/index.html'; } catch (e) { location.href = '../1-triage-desk/index.html'; } })]); }

function writeRecord() { record.put('crew', { colour: ST.colour || 'teal', emblem: ST.emblem || 'lantern', looked: [...ST.looked] }); }

// ---- what can be pressed ------------------------------------------------------------------------------------------------------------------------------------
clickLevel({ press: '.bs-flag, .bs-badge, .bs-scope, .bs-ring, .bs-pair.done .bs-slot', pick: '.bs-flag, .bs-badge', next: '.rc-next', notNext: '.bs-skip', title: false });

// ---- what a play script may read ---------------------------------------------------------------------------------------------------------------------------
const centre = (e) => { if (!e || e.hidden) return null; const r = e.getBoundingClientRect(); if (r.width < 2) return null; return [Math.round(r.left + r.width / 2), Math.round(r.top + r.height / 2)]; };
const T = {};
function publish() { if (dest) T.sign = dest.hide ? null : centre(dest.el); }
const targets = new Proxy(T, { get(o, key) { const [a, b] = String(key).split(':');
  if (a === 'sign') { publish(); return o.sign; } if (a === 'flag') return centre(flagBtns[b]); if (a === 'badge') return centre(badgeBtns[b]); if (a === 'slip') return centre(pairs[b] && pairs[b].sl);
  if (a === 'pair') return centre(pairs[b] && pairs[b].slot.firstChild); if (a === 'ring') return centre(rings[b]); if (a === 'photo') return centre(photoBtn); if (a === 'overlay') return centre(overlay);
  if (a === 'scope') { if (scope.hidden || !X) return null; const v = rel(), tip = X.toView(X.scopeTip()), q = scope.getBoundingClientRect(); return [Math.round(v.left + tip[0]), Math.round(Math.min(v.top + tip[1] + 10, q.bottom - 30))]; }
  if (a === 'scopeTo') { if (!X || !FX[b]) return null; const v = rel(), tip = X.toView(X.scopeTip()), q = scope.getBoundingClientRect(); return [Math.round(v.left + tip[0] + xOfYaw(X.YAW[b]) - xOfYaw(X.yaw)), Math.round(Math.min(v.top + tip[1] + 10, q.bottom - 30))]; }
  if (a === 'sky') { const v = rel(); return [Math.round(v.left + view.clientWidth * 0.3), Math.round(v.top + view.clientHeight * 0.33)]; }
  return null; } });
window.rescue = { get step() { return ST.step; }, get phase() { return ST.phase; }, counts: C, targets, state: ST, part: PART, record: () => record.get('crew'), hasRecord: () => record.has('crew'),
  florence: () => $('say').innerText, ife: () => (ifeB.hidden ? '' : ifeB.innerText), towerBuilt: () => !!X, worldDone: () => (WS ? [...WS.done] : null), pathCheck: () => checkPath(ridePath),
  sizes: () => { if (!X || !ST.room) return null; const h = (o) => { const r = X.rectOf(o); return Math.round(r.y1 - r.y0); }, w = (o) => { const r = X.rectOf(o); return Math.round(r.x1 - r.x0); };
    return { ife: h(P.ife.root), tally: h(V.tally.root), telescope: w(S.telescope.root), slips: ORDER_SLIPS.map((k) => Math.round(pairs[k].sl.getBoundingClientRect().width)), flags: Object.values(flagBtns).map((b) => Math.round(b.getBoundingClientRect().width)) }; },
  scope: () => (X ? { yaw: X.yaw, onFlag: restOn(), view: !roundV.hidden } : null), snow: () => ({ throws, bigThrows, blade: V.plough.blade ? V.plough.blade.position.y : null }) };

// ---- starting the level, or opening it at one step (?at=) -------------------------------------------------------------------------------------------------
if (M) setScene(M); else { buildValley(); setScene(X.s); }
start();
const sleep = (sec) => new Promise((r) => setTimeout(r, sec * 1000));
const until = async (f, sec = 12) => { const t = performance.now(); while (!f() && performance.now() - t < sec * 1000) await sleep(0.1); };
async function begin() {
  if (JOURNEY) { ST.phase = 'map'; ui({ say: [], tray: [] });
    arr = arrive({ THREE, scene: M, world, signs: (id) => signs[id], state: WS, wait: AT === 'title', note: (f) => beep(f, 0.12),
      done: () => { if (dest) dest.el.classList.add('tap'); if (ST.phase === 'map') say([W.map]); } });
    const music = () => { wanted = { name: 'flowerbed-fields', vol: 0.14 }; if (!FRAMED) { try { playPiece(wanted.name, wanted.vol); } catch (e) { /* music is a nicety */ } } snd('ambience', 'map'); };
    if (AT === 'title') { ST.step = 'title'; ST.phase = 'title'; title = titleBeat({ name: W.game, onStart: () => { acted(); C.moveOn++; ST.step = 'map'; ST.phase = 'map'; music(); tell('start'); arr.begin(); } });
      C.startShown = +((performance.now() - T0) / 1000).toFixed(1); return; }
    ST.step = 'map'; music(); if (AT === 'map') { arr.begin(); return; }
    arr.finish(); setOff(); C.moveOn--;
    if (AT === 'night') { await sleep(0.3); diveT = -1; ST.fading = true; setScene(X.s); cam.far = 2400; S.beacon(true); say([W.ride]); X.park(); startNight(); }
    return; }
  // a step in the tower: the room at once, with the ready-made choices where the step comes after them
  V.setHour(6.5); lastHour = 6.5; X.room(true); ST.room = true; snd('ambience', 'tower'); S.setTime(6, 30); X.yardSnow(1); await sleep(0.2); roomReady();
  await sleep(0.4); layout();
  if (AT === 'colour') { toColour(true); return; }
  ST.phase = 'colour'; flagCol.hidden = false; await chooseColour('teal'); C.decisions--;
  chooseEmblem('lantern'); C.decisions--;
  if (AT === 'emblem') return;
  setTray([]);
  if (AT.startsWith('tally-')) { ST.phase = 'tally'; await tallyPrints(true); tallyPages(); for (let i = 1; i < +AT.slice(6); i++) { await sleep(0.15); document.querySelector('[data-instruct="next"]').click(); } C.pages = 0; return; }
  ST.phase = 'tally'; await tallyPrints(true); slipsOpen();
  if (AT === 'slips') return;
  if (AT === 'source') { openSource('bridge'); return; }
  ST.firstSourceClosed = true; ST.opened.add('bridge'); pairs.bridge.sl.classList.remove('rc-next');
  if (AT.startsWith('telescope-')) { telescopePages(); if (AT === 'telescope-2') { await sleep(0.2); document.querySelector('[data-instruct="next"]').click(); } C.pages = 0; return; }
  scope.hidden = false; scopeOn(true); lookStep();
  if (AT === 'look') { tYaw = X.YAW.bridge; X.aim(tYaw); return; }
  for (const k of ['bridge', 'pond', 'bakery']) { tYaw = X.YAW[k]; X.aim(tYaw); await sleep(0.25); photoBtn.dataset.k = k; takePhoto(); C.decisions--; await sleep(0.2); }
  await until(() => document.querySelector('[data-instruct="hold"]'));
  if (AT === 'result-1') return;
  document.querySelector('[data-instruct="hold"]').click(); C.pages = 0; await sleep(0.2); await until(() => document.querySelector('[data-instruct="hold"]'));
  if (AT === 'result-2') return;
  document.querySelector('[data-instruct="hold"]').click(); C.pages = 0;
}
requestAnimationFrame(() => requestAnimationFrame(() => begin()));
