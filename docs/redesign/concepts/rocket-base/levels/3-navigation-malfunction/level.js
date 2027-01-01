// Navigation Malfunction: the steps of the level (BRIEF.md, "Step by step"). scene.js builds the picture and draw.js the small drawings; this file
// draws the instrument panel, the trouble switches and the cards over the picture, runs the two opening pages, the ordinary flight, one trouble at a
// time with looking, the tape and flying again, Tomas's test of two troubles together, the hand-over to Zara, the strip, and the end, and keeps the
// record, the counts and the discoveries. Every sentence a child reads is from BRIEF.md or ../../WORDS-WRITTEN.md (W31 to W36, W118). What Compass
// does in every flight is decided by base/compass-model.js.
import { says, setTray, btn, MARK, setPlace } from '../../../level-kit/shell.js';
import { wait } from '../../../level-kit/stage.js';
import { pages, hold, point, ghost } from '../../../instruct/instruct.js';
import { glass, found } from '../../../discovery/discovery.js';
import { showTitle } from '../../../pressable/pressable.js';
import { speakable } from '../../../explorer/speak.js';
import { DISCOVERIES } from '../../base/discoveries.js';
import * as REC from '../../base/record.js';
import { fly, FREEZE, CULPRIT, FUEL_USUAL, SOURCES } from '../../base/compass-model.js';
import { view, QS, SPEED, tw, ease, sfx as sfx0, AT, B, F, zara, tomas, compass, layer, el, scr, track, tickers, go, at3, DS, dsk, PAUSE, hum, probe, plainStations, sideStations, s as scene0 } from './scene.js';
import { instrumentSVG, screenSVG, fuelSVG, troublePic, toggleSVG, windCard, routeCard, TAPE_CROSS, TAPE_STRIP, TAPE_ROLL, BADGE_SVG, mark, DOT_COL } from './draw.js';
import { setSpeed, unitFor } from '../../../engage/base.js';
import { scale } from '../../../engage/sound.js';
import { makeBursts } from '../../../engage/burst.js';
import { breath, music, after } from '../../../engage/breath.js';
import { THREE, cam } from '../../../level-kit/stage.js';
setSpeed(SPEED);

// ---- the words (BRIEF.md and WORDS-WRITTEN.md) ------------------------------------------------------------------------------------------------
const WD = {
  told1Zara: 'Welcome to the simulator. Nothing in here is real, so nothing in here can hurt us. Compass does the steering.',
  told1: 'This is Compass, the navigation computer.',
  told2: 'Compass works out where we are from the star camera, the gyro and the ground radar.',
  tickOrdinary: 'Ordinary flight. Clear route. Fresh wind map. All parts working.',
  pressFly: 'Press Fly to watch an ordinary flight.',
  onCourse: 'On course.', tickPassed: 'Twelve rings of twelve. Navigation passed.',
  tomasTidy: 'Space is never that tidy. Choose some trouble for Compass. I will not tell it.',
  choose: 'Flip one of the three switches above the window, then press Fly. Compass does not know which one you chose.',
  // proud test, round 1 (WORDS-WRITTEN.md, P4-2): while a flight with trouble runs
  watchFlight: 'Watch the rings and Compass’s screen, and see where the flight starts to go wrong.',
  paused: 'I have paused the simulation. Compass says it is on course, but something is wrong. Click things on the panel to find out what.',
  // what each source says (BRIEF.md step 5 gives these two; the other places are listed in ../../game/NEW-WORDS.md)
  src: { star: 'The star camera', gyro: 'The gyro', radar: 'The ground radar' },
  srcCentre: (k) => `${WD.src[k]} says we are on the centre line.`, srcFarRight: (k) => `${WD.src[k]} says we are far to the right of the centre.`,
  apart: 'Two dots agree and one stands by itself.', agree: 'All three dots agree. The sensors are telling the same story, so the trouble is somewhere else.',
  windOld: 'This wind map is from yesterday at 12:30.', windNew: 'This wind map is from today at 12:15.',
  routeNotice: 'A notice says rings 8 and 9 are closed. Compass’s plan still goes through them.', routeClear: 'There are no notices. The plan matches the route.',
  fuelLow: 'The fuel is below its usual band. Compass is working harder than it should.', fuelOk: 'The fuel is in its usual band.',
  tape: 'What do you think went wrong? Drag the tape onto the thing you want Compass to stop trusting, or click the tape and then click it. Then we fly again and see.',
  miss: 'Put the tape on a sensor, the wind map or the route plan.',
  solved: { gyro: 'Twelve rings of twelve. The gyro was drifting. That was a part going wrong.', wind: 'Twelve rings of twelve. The wind map was a day old. That was out-of-date information.',
    route: 'Twelve rings of twelve. Compass had assumed its route was still open. Its plan needed to change.' },
  notIt: 'The same thing happened, so that was not the cause. Take the tape off and look again.',
  nextTrouble: 'That is one trouble Compass can now cope with. Flip a different switch.',
  tomasTest: 'Now my favourite. Two troubles at once: the drifting gyro, and the Sun shining straight into the star camera.',
  twoWrong: 'Two things are wrong at the same time. Press Fly.',
  noTwo: 'No two dots agree. I cannot tell from these which sensor is right.',
  stillOff: 'Compass is still off its path. One of the two sensors it is using must be wrong as well.',
  cannotSign: 'I cannot tell. I have only one source.', cannot: 'I cannot tell.',
  didNotHelp: 'That did not help. Try covering a different one.',
  oneSource: 'Compass has one source left and nothing to check it against. So Compass says it cannot tell. That is the right thing for it to say.',
  zaraHave: 'I have it.', zaraEnd: 'Not as smooth as Compass. But I knew which way was up.',
  lastLine: 'Two troubles together: Compass said it could not tell, and Zara flew.',
  found: { gyro: ['The drifting gyro was a part going wrong. You found it at the first try.', 'The drifting gyro was a part going wrong. You found it after {n} tries.'],
    wind: ['Yesterday’s wind map was out-of-date information. You found it at the first try.', 'Yesterday’s wind map was out-of-date information. You found it after {n} tries.'],
    route: ['The closed route was a plan that needed to change. You found it at the first try.', 'The closed route was a plan that needed to change. You found it after {n} tries.'] },
  end: 'Compass has met trouble on the ground, where it is safe to meet it. But what should Kestrel do by itself when something goes wrong on launch day?',
  notice: 'Rings 8 and 9 are closed. Storm.',
  // the buttons and the names printed on the cockpit (BRIEF.md)
  fly: 'Fly', flyAgain: 'Fly again', handOver: 'Hand over to Zara', onToTomas: 'On to Tomas’s test', more: 'Throw more trouble', finish: 'Finish', playAgain: 'Play again', next: 'Next', pause: 'Pause', play: 'Play',
  switches: { gyro: 'A drifting gyro', wind: 'Yesterday’s wind map', route: 'A closed route' },
  names: { star: 'Star camera', gyro: 'Gyro', radar: 'Ground radar' }, where: 'Where are we?', windMap: 'Wind map', routePlan: 'Route plan', usual: 'usual',
  who: { zara: 'Zara', tomas: 'Tomas', tick: 'Tick' },
};
const foundLine = (trouble, tries) => (tries <= 1 ? WD.found[trouble][0] : WD.found[trouble][1].replace('{n}', String(tries)));
const NEXT_WORDS = QS.get('next') || '';
setPlace({ number: 3, town: 'Rocket Base', level: 'Navigation Malfunction', label: '' });

// ---- small helpers ----------------------------------------------------------------------------------------------------------------------------
// the level's own names for its sounds, played with the base's existing sounds (base/base-sound.js is not changed; QUESTIONS.md)
const SOUND = { pass: 'chime', passLow: 'thud', freeze: 'clunk', rip: 'rattle', look: 'beep', switch: 'clack', compass: 'spin', fall: 'rumble', radio: 'bzzt', print: 'ratchet', tap: 'thunk' };
const sfx = (n) => { try { return sfx0(SOUND[n] || n); } catch (e) { return false; } };
const sleep = (sec) => wait(sec);
const call = (o, f, ...a) => { try { if (o && typeof o[f] === 'function') return o[f](...a); } catch (e) { /* the base may not have this movement */ } return undefined; };
const H = (words, next = WD.next) => hold([].concat(words), { say: says, tray: setTray, button: btn, next });
const centreOf = (e) => { const b = e.getBoundingClientRect(); return { x: b.left + b.width / 2, y: b.top + b.height / 2 }; };
const base = window.base = { step: '', counts: null, probe, record: () => recordValue(), targets: () => targets(), paused: () => PAUSE.on, prog: () => F.prog,
  state: () => ({ phase: S.phase, trouble: S.trouble, taped: [...S.taped], looked: [...S.looked], solved: S.solved.map((x) => x.trouble), sign: signEl.textContent, say: document.getElementById('say').textContent }) };
const setStep = (n) => { base.step = n; document.body.dataset.nmStep = n; };

// ---- the counts (BRIEF.md, "The counts expected") ---------------------------------------------------------------------------------------------
const C = base.counts = { moveOn: 0, decisions: 0, nexts: 0, longestWait: 0, firstAction: null };
const T0 = performance.now(); let lastPress = T0, firstClick = true;
document.addEventListener('pointerdown', (e) => { const now = performance.now(); if (!(e.target.closest && e.target.closest('button'))) return; if (!PAUSE.on) C.longestWait = Math.max(C.longestWait, Math.round((now - lastPress) / 100) / 10); lastPress = now;
  if (C.firstAction === null) C.firstAction = Math.round((now - T0) / 100) / 10; if (firstClick) { firstClick = false; hum('hum', 0.05, 2); } }, true);
document.addEventListener('click', (e) => { const b = e.target.closest && e.target.closest('button'); if (!b) return; const k = b.dataset.instruct;
  if (k === 'next' || k === 'last' || k === 'hold') C.nexts++; if (['tomas', 'finish', 'end'].includes(b.dataset.nm)) C.moveOn++; }, true);

// ---- the state of the level ---------------------------------------------------------------------------------------------------------------------
const S = { phase: 'pages', trouble: null, switchOn: null, solved: [], round: 0, roundSolved: 0, closedRound: new Set(), stickers: [], looked: new Set(), taped: [], held: false, tapeTaught: false,
  tapeTouched: false, tries: {}, frozen: null, res: null, fuel: 100, windToday: true, notice: false, noticeGiven: false, seenApart: false, seenAgree: false, twice: false, busy: false,
  first: null, double: { taped: [], handedOver: false }, strips: [], plays: 0, once: '', line: [], ever: new Set() };
function recordValue() { return { solved: S.solved.map((x) => ({ trouble: x.trouble, tries: x.tries })), double: { taped: [...S.double.taped], handedOver: !!S.double.handedOver }, first: S.first,
  last: { solvedCount: S.solved.length, handedOver: !!S.double.handedOver }, tries: S.plays }; }
const writeRecord = () => { if (AT || QS.get('record') === 'none') return; try { REC.save('nav', recordValue()); } catch (e) { /* the device keeps nothing */ } };

// Florence's words in play: her standing words, and a sentence said once, which takes their place until the child's next click (the band never grows)
function florence(lines) { if (lines) S.line = [].concat(lines); says(S.once ? [S.once] : S.line); }
function once(line) { S.once = line; florence(); }
document.addEventListener('pointerdown', (e) => { if (S.phase === 'pages' || S.phase === 'held' || (e.target.closest && e.target.closest('.spk'))) return; if (S.once) { S.once = ''; florence(); } }, true);

// ---- the instrument panel over the foot of the picture -----------------------------------------------------------------------------------------
// From left to right: the three instruments, the roll of tape on its plate, the screen "Where are we?", the fuel gauge, and the two cards with the
// Fly button under them. Laid out in the design frame (scene.js) and scaled with the picture.
const panel = el('div', 'nm-panel'); panel.dataset.nm = 'panel'; layer.append(panel);
const INS = {}; const insBox = el('div', 'nm-ins-row'); panel.append(insBox);
for (const k of SOURCES) { const b = el('button', 'nm-ring nm-ins'); b.type = 'button'; b.dataset.nm = `ins-${k}`; b.dataset.thing = k; b.setAttribute('aria-label', WD.names[k]);
  b.innerHTML = `<span class="face">${instrumentSVG(k, 92)}</span><span class="tape"></span>`; const wrap = el('div', 'nm-ins-wrap'); const lab = el('div', 'nm-label nm-tell'); lab.textContent = WD.names[k]; wrap.append(b, lab); insBox.append(wrap); INS[k] = b; }
const plate = el('button', 'nm-plate'); plate.type = 'button'; plate.dataset.nm = 'tape'; plate.innerHTML = TAPE_ROLL; plate.setAttribute('aria-label', 'tape'); panel.append(plate);
const scrWrap = el('div', 'nm-screen'); scrWrap.dataset.nm = 'screen'; const scrTitle = el('div', 'nm-label nm-tell'); scrTitle.textContent = WD.where; const scrPic = el('div', 'nm-scr-pic'); scrWrap.append(scrTitle, scrPic); panel.append(scrWrap);
const fuelB = el('button', 'nm-ring nm-fuel'); fuelB.type = 'button'; fuelB.dataset.nm = 'fuel'; fuelB.dataset.thing = 'fuel'; panel.append(fuelB);
const cardsBox = el('div', 'nm-cards'); panel.append(cardsBox);
const CARD = {};
for (const k of ['windMap', 'routePlan']) { const b = el('button', 'nm-ring nm-card'); b.type = 'button'; b.dataset.nm = `card-${k}`; b.dataset.thing = k; b.innerHTML = `<b class="ct">${WD[k]}</b><span class="cbody"></span><span class="clip"></span><span class="tape"></span>`; cardsBox.append(b); CARD[k] = b; }
const flyB = el('button', 'btn nm-y nm-fly'); flyB.type = 'button'; flyB.dataset.nm = 'fly'; flyB.textContent = WD.fly; cardsBox.append(flyB);
const THINGS = { star: INS.star, gyro: INS.gyro, radar: INS.radar, fuel: fuelB, windMap: CARD.windMap, routePlan: CARD.routePlan };
const TAPEABLE = ['star', 'gyro', 'radar', 'windMap', 'routePlan'];
function drawScreen() { const r = S.res && S.frozen ? S.res.rings[Math.max(0, Math.min(S.res.rings.length, S.frozen) - 1)] : null; const dots = {};
  if (r) for (const k of SOURCES) if (S.looked.has(k)) dots[k] = r.dots[k]; scrPic.innerHTML = screenSVG(dots, S.taped.filter((k) => SOURCES.includes(k))); }
function drawFuel() { fuelB.innerHTML = `<span class="face">${fuelSVG(S.fuel, FUEL_USUAL, WD.usual, 92)}</span>`; }
function drawCards() {
  CARD.windMap.querySelector('.cbody').innerHTML = windCard(S.windToday ? '2' : '1', S.windToday ? '12:15' : '12:30');
  CARD.routePlan.querySelector('.cbody').innerHTML = routeCard(S.noticeGiven, S.notice);
  CARD.routePlan.querySelector('.clip').innerHTML = S.notice && !S.noticeGiven ? `<i class="slip">${WD.notice}</i>` : '';
  for (const [k, b] of Object.entries(THINGS)) { const t = b.querySelector('.tape'); if (t) t.innerHTML = S.taped.includes(k) ? (SOURCES.includes(k) ? TAPE_CROSS : TAPE_STRIP) : ''; b.classList.toggle('taped', S.taped.includes(k)); } }
drawScreen(); drawFuel(); drawCards();

// ---- the trouble switches on the panel above the window, at the top right --------------------------------------------------------------------------
const swBox = el('div', 'nm-switches'); swBox.dataset.nm = 'switches'; layer.append(swBox);
const SW = {};
for (const k of ['gyro', 'wind', 'route']) { const b = el('button', 'nm-switch'); b.type = 'button'; b.dataset.nm = `switch-${k}`; b.setAttribute('aria-label', WD.switches[k]);
  b.innerHTML = `<span class="tg">${toggleSVG(false)}</span><span class="nm-swl nm-tell">${troublePic(k, 26)}<span>${WD.switches[k]}</span></span>`; swBox.append(b); SW[k] = b;
  b.addEventListener('click', (e) => { e.stopPropagation(); flip(k); }); }
function drawSwitches() { for (const [k, b] of Object.entries(SW)) { const on = S.switchOn === k; b.querySelector('.tg').innerHTML = toggleSVG(on); b.classList.toggle('on', on);
  const can = S.phase === 'choose' && !S.closedRound.has(k) && !S.busy; b.disabled = !can; b.classList.toggle('closed', S.closedRound.has(k)); } }
function flip(k) { if (S.phase !== 'choose' || S.busy || S.closedRound.has(k)) return; S.switchOn = S.switchOn === k ? null : k; sfx('switch'); if (S.switchOn) C.decisions++; drawSwitches(); updateNext(); }

// ---- Compass's sign, the stickers on its side, and the bubbles ------------------------------------------------------------------------------------
const signEl = el('div', 'nm-sign'); signEl.dataset.nm = 'sign'; track(signEl, () => DS(722, 286));
function sign(text, who = '') { signEl.innerHTML = who ? `<small>${who}</small>${text}` : text; signEl.classList.remove('flash'); void signEl.offsetWidth; signEl.classList.add('flash'); }
const stickBox = el('div', 'nm-stickers'); track(stickBox, () => DS(520, 300));
function drawStickers() { stickBox.innerHTML = S.stickers.map((k) => `<i class="stk">${troublePic(k, 24)}</i>`).join(''); }
let bubbleEl = null;
function bubble(who, text) { bubbleOff(); const e = el('div', `nm-bubble ${who}`); e.dataset.nm = `bubble-${who}`; const n = el('span', 'who'); n.textContent = WD.who[who]; e.append(n, document.createTextNode(text)); layer.append(e); speakable(e); bubbleEl = e; placeBubble(); return e; }
function bubbleOff() { if (bubbleEl) bubbleEl.remove(); bubbleEl = null; }
function placeBubble() { const e = bubbleEl; if (!e) return; const k = dsk();
  if (e.classList.contains('zara')) { const [x, y] = DS(262, 28); e.style.left = `${x}px`; e.style.top = `${y}px`; }
  else { const [x, y] = DS(1052, 120); e.style.left = `${x - e.offsetWidth}px`; e.style.top = `${y}px`; } e.style.setProperty('--k', k); }
tickers.push(() => placeBubble());

// the panel, the switches, the strips and the strip as it prints are laid out in design pixels and scaled with the picture
function placeDesign(e, x, y) { const [px, py] = DS(x, y), k = dsk(); e.style.left = `${px}px`; e.style.top = `${py}px`; e.style.transform = `scale(${k})`; }
tickers.push(() => { placeDesign(panel, 296, 372); placeDesign(swBox, 640, 0); });

// ---- the strips pinned by the hatch, and the big strip as it prints ----------------------------------------------------------------------------
const pinBox = el('div', 'nm-pins'); pinBox.dataset.nm = 'pins'; layer.append(pinBox);
const bigStrip = el('div', 'nm-strip'); bigStrip.dataset.nm = 'strip'; bigStrip.hidden = true; layer.append(bigStrip);
bigStrip.addEventListener('click', () => { if (S.phase !== 'printing') bigStrip.hidden = true; });
document.addEventListener('pointerdown', (e) => { if (!bigStrip.hidden && S.phase !== 'printing' && S.phase !== 'result-print' && !e.target.closest('.nm-pin, .nm-strip')) bigStrip.hidden = true; }, true);
function stripHTML(st, withMark = true) { const rows = st.solved.map((x) => `<li>${troublePic(x.trouble, 26)}<span>${foundLine(x.trouble, x.tries)}</span></li>`).join('');
  return `<ol>${rows}<li class="last">${mark('star', 22, '#1f2a44').replace('<svg', '<svg class="cmp"')}<span>${WD.lastLine}</span>${withMark ? `<i class="mark ${st.mark}">${MARK[st.mark]}</i>` : '<i class="mark"></i>'}</li></ol>`; }
function addPin(i) { const st = S.strips[i]; const b = el('button', 'nm-pin'); b.type = 'button'; b.dataset.nm = `strip-${i + 1}`; b.innerHTML = `<span class="pics">${st.solved.map((x) => troublePic(x.trouble, 18)).join('')}</span><i class="mark ${st.mark}">${MARK[st.mark]}</i>`;
  b.addEventListener('click', (e) => { e.stopPropagation(); if (S.busy) return; bigStrip.innerHTML = stripHTML(st); bigStrip.hidden = false; speakable(bigStrip); bigStrip.classList.remove('printing'); sfx('note'); }); pinBox.append(b); }

// ---- the badge Tomas paints at the end -----------------------------------------------------------------------------------------------------------
const badge = el('div', 'nm-badge'); badge.innerHTML = BADGE_SVG; badge.hidden = true; layer.append(badge);

// ---- "Pause": a small still yellow button at the left end of the band while any flight runs -----------------------------------------------------
const PAUSE_SVG = '<svg viewBox="0 0 16 16" aria-hidden="true"><rect x="3" y="2" width="3.6" height="12" rx="1" fill="currentColor"/><rect x="9.4" y="2" width="3.6" height="12" rx="1" fill="currentColor"/></svg>';
const PLAY_SVG = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 2 L14 8 L4 14 Z" fill="currentColor"/></svg>';
const pauseB = btn('', 'nm-pause', () => setPaused(!PAUSE.on)); pauseB.dataset.pressOwn = ''; pauseB.dataset.nm = 'pause'; pauseB.type = 'button';
function drawPause() { pauseB.innerHTML = `${PAUSE.on ? PLAY_SVG : PAUSE_SVG}<span>${PAUSE.on ? WD.play : WD.pause}</span>`; pauseB.classList.toggle('paused', PAUSE.on); }
function setPaused(v) { PAUSE.on = !!v; drawPause(); hum('hum', PAUSE.on ? 0.0001 : 0.05, 0.15); }
drawPause();
tickers.push(() => { const tray = document.getElementById('tray'), want = S.flying || PAUSE.on; if (want && !pauseB.isConnected) tray.prepend(pauseB); else if (!want && pauseB.isConnected) pauseB.remove(); });

// ---- the simulated flight --------------------------------------------------------------------------------------------------------------------
// One flight plays the model's rings from ring `from` to ring `to` over the brief's time (10 seconds for twelve rings, 5 on a repeat), with the
// rocket's sideways place, the fuel and Compass's arrow taken from the model. It can be paused, and nothing moves while it is.
function lerpRing(res, p) { const rs = res.rings, i = Math.floor(p), f = p - i; const a = i <= 0 ? { pos: 0, fuel: 100 } : rs[Math.min(rs.length, i) - 1], b = rs[Math.min(rs.length, i + 1) - 1] || a;
  const pa = a.pos ?? 0, pb = b.pos ?? pa; return { pos: pa + (pb - pa) * f, fuel: a.fuel + (b.fuel - a.fuel) * f }; }
// (engagement round, item RB-6) each ring that the rocket passes through plays the next note of one scale and sends a small burst of sparks up past the left and
// the right edge of the window, far from the compass and clear of the two faces. They are less than half the size
// that unitFor() gives, because the two heads stand so near the camera that full-sized sparks looked like scraps of paper. A whole flight through every ring ends with a medium chord; a flight that misses a ring, or that stops
// before the last one, simply does not finish the row
const bursts = makeBursts(THREE, scene0.scene), EDGES = [430, 838]; tickers.push((_, dt) => { if (!PAUSE.on) bursts.tick(dt); });
const beyond = (x, y) => { const v = view, [px, py] = DS(x, y), p = new THREE.Vector3(px / v.clientWidth * 2 - 1, 1 - py / v.clientHeight * 2, 0.5).unproject(cam); return cam.position.clone().addScaledVector(p.sub(cam.position).normalize(), 3.2); };
function gateSparks() { const c = beyond(640, 180); for (const x of EDGES) { const p = beyond(x, 200), d = p.clone().sub(c); bursts.burst('sparks', p, { size: 's', dir: [d.x * 0.35, 0.8 * Math.abs(d.x), d.z * 0.35], unit: unitFor(cam, p, view, { person: 2 }) * 0.45 }); } }
async function flight(res, { from = 0, to = 12, secs = null, crab = false, storm = false, side = false, zaraFlies = false } = {}) {
  S.flying = true; layer.dataset.nmBusy = ''; updateNext();
  const st = side ? sideStations() : plainStations(); F.stations = st; F.side = side; const total = st.length, dur = (secs ?? (10 / (S.twice ? 2 : 1))) * (to - from) / 12;
  let p = from, lastRing = Math.floor(from), t = 0, through = 0; F.prog = from; const row = scale({ steps: total }); await breath({ sec: 0.4 });
  await new Promise((resolve) => {
    const fn = (tt, dt) => { if (PAUSE.on) return; t += dt * SPEED; p = Math.min(to, from + (to - from) * t / Math.max(0.01, dur)); F.prog = p; F.earth = p / 12;
      // the rocket's place: from the model, or Zara's own hand, a little uneven, back to the middle
      const m = lerpRing(res, Math.min(p, res.rings.length)); if (zaraFlies) { const q = (p - from) / Math.max(0.01, to - from); F.x = S.zaraFrom * Math.pow(1 - q, 1.6) + Math.sin(p * 2.7) * 0.22 * (1 - q * 0.6); }
      else F.x = m.pos; F.wobble = crab && p >= 3 ? Math.sin(p * 3.4) * 0.14 : 0; S.fuel = m.fuel; if (Math.round(S.fuel) !== S.lastFuel) { S.lastFuel = Math.round(S.fuel); drawFuel(); }
      compass.point(crab && p >= 3 ? 0.42 + Math.sin(p * 3.4) * 0.12 : 0);
      if (storm) { F.storm = Math.max(0, Math.min(1, (p - 2.7) / 0.6)); if (p >= 3 && !S.notice) { S.notice = true; drawCards(); sfx('note'); } }
      const ring = Math.floor(p + 1e-6); if (ring > lastRing) { lastRing = ring; if (Math.abs(F.x) < 0.15) { through++; row.next(); gateSparks(); } else sfx('passLow'); }
      if (p >= to) { tickers.splice(tickers.indexOf(fn), 1); resolve(); } };
    tickers.push(fn); });
  S.flying = false; delete layer.dataset.nmBusy; updateNext(); const whole = through === total; row.finish(whole); return whole; }

// ---- looking at the panel during a freeze --------------------------------------------------------------------------------------------------------
const LOOK_ORDER = ['star', 'gyro', 'radar', 'fuel', 'windMap', 'routePlan'];
function canLook() { return S.phase === 'frozen' && !S.busy && !S.held && !PAUSE.on; }
function where(v) { return Math.abs(v) < 0.15 ? 'centre' : v > 1 ? 'farRight' : null; }
let lifted = null;
function unlift() { if (lifted) { lifted.classList.remove('lifted'); const s = lifted.querySelector(':scope > .spk-corner'); if (s) s.remove(); } lifted = null; }
document.addEventListener('pointerdown', (e) => { if (lifted && !e.target.closest('.nm-card')) unlift(); }, true);
function lookAt(k) {
  if (!canLook()) return; const r = S.res.rings[Math.min(S.res.rings.length, S.frozen) - 1]; sfx('look'); unlift();
  const first = !S.looked.has(k); S.looked.add(k); S.ever.add(k);
  let line = '';
  if (SOURCES.includes(k)) { const w = where(r.dots[k]); line = w === 'centre' ? WD.srcCentre(k) : w === 'farRight' ? WD.srcFarRight(k) : ''; drawScreen();
    const up = SOURCES.filter((s) => S.looked.has(s) && !S.taped.includes(s));
    if (up.length === 3) { const ds = SOURCES.map((s) => r.dots[s]); const spread = Math.max(...ds) - Math.min(...ds);
      const pairs = [[0, 1], [0, 2], [1, 2]].filter(([a, b]) => Math.abs(ds[a] - ds[b]) < 0.15).length;
      const kind = spread < 0.15 ? 'agree' : pairs >= 1 ? 'apart' : 'none';
      line = kind === 'agree' ? WD.agree : kind === 'apart' ? WD.apart : WD.noTwo;
      const at = centreOf(scrWrap); found(DISCOVERIES, 'nav.sources', { at });
      if (first) { if (kind === 'apart') S.seenApart = true; if (kind === 'agree') S.seenAgree = true; if (S.seenApart && S.seenAgree) found(DISCOVERIES, 'nav.compare', { at }); } } }
  else if (k === 'windMap') { line = S.windToday ? WD.windNew : WD.windOld; lifted = CARD.windMap; lifted.classList.add('lifted'); }
  else if (k === 'routePlan') { line = S.notice && !S.noticeGiven ? WD.routeNotice : WD.routeClear; lifted = CARD.routePlan; lifted.classList.add('lifted'); }
  else if (k === 'fuel') { line = S.fuel < FUEL_USUAL[0] ? WD.fuelLow : WD.fuelOk; fuelB.classList.remove('nudge'); void fuelB.offsetWidth; fuelB.classList.add('nudge'); }
  if (line) { S.once = ''; florence([line]); }
  updateNext(); }
for (const [k, b] of Object.entries(THINGS)) b.addEventListener('click', (e) => { if (S.holding) return; e.stopPropagation(); if (S.taped.includes(k)) { untape(k); return; } lookAt(k); });

// ---- the tape: drag it onto a thing, or click it and then click the thing; a click on a taped thing takes the tape off --------------------------
const ghostT = el('div', 'nm-tghost'); ghostT.innerHTML = TAPE_ROLL; ghostT.hidden = true; layer.append(ghostT);
let pend = null, lastXY = [0, 0];
const tapesLeft = () => (S.trouble === 'double' ? 2 : 1) - S.taped.length;
function plateReady() { return S.phase === 'frozen' && !S.busy && S.looked.size >= 2 && tapesLeft() > 0 && !S.blockTape; }
function drawPlate() { const ok = plateReady() || S.held; plate.disabled = !ok && document.body.dataset.instruct !== 'try'; plate.classList.toggle('empty', tapesLeft() <= 0 && !S.held); plate.classList.toggle('lifted', !!S.held); }
tickers.push(() => drawPlate());
document.addEventListener('pointermove', (e) => { const v = view.getBoundingClientRect(); lastXY = [e.clientX - v.left, e.clientY - v.top]; if (S.held) moveGhost(); if (pend && !pend.drag && Math.hypot(e.clientX - pend.x, e.clientY - pend.y) > 6) pend.drag = true; }, true);
function moveGhost() { ghostT.style.left = `${lastXY[0]}px`; ghostT.style.top = `${lastXY[1]}px`; }
plate.addEventListener('pointerdown', async (e) => {
  e.preventDefault(); e.stopPropagation(); if (S.held) { putBack(true); return; } if (!plateReady()) return;
  const v = view.getBoundingClientRect(); lastXY = [e.clientX - v.left, e.clientY - v.top];
  if (!S.tapeTaught) { S.tapeTaught = true; await tapePage(); return; }
  pend = { x: e.clientX, y: e.clientY, drag: false }; pickUp(false);
  const up = (ev) => { document.removeEventListener('pointerup', up, true); const p = pend; pend = null; if (p && p.drag) { ev.stopPropagation(); dropAt(ev.clientX, ev.clientY); } else if (S.held) { S.held.click = true; S.held.fresh = true; } };
  document.addEventListener('pointerup', up, true); });
function pickUp(click) { S.held = { click }; S.holding = true; S.tapeTouched = true; ghostT.hidden = false; moveGhost(); sfx('rip'); layer.classList.add('holding'); unlift(); updateNext(); }
function putBack(quiet = false) { S.held = null; ghostT.hidden = true; layer.classList.remove('holding'); setTimeout(() => { S.holding = false; }, 0); if (!quiet) sfx('thunk'); updateNext(); }
document.addEventListener('click', (e) => { if (!S.held || !S.held.click) return; if (S.held.fresh) { S.held.fresh = false; return; } if (!e.target.closest('#view')) return; if (e.target.closest('.press-corner')) return; e.stopPropagation(); e.preventDefault(); dropAt(e.clientX, e.clientY); }, true);
function dropAt(x, y) {
  const hits = document.elementsFromPoint(x, y), onPlate = hits.some((h) => h.closest && h.closest('.nm-plate'));
  const tgt = hits.map((h) => h.closest && h.closest('[data-thing]')).find(Boolean); const k = tgt ? tgt.dataset.thing : null;
  const ok = k && TAPEABLE.includes(k) && !S.taped.includes(k) && (S.trouble !== 'double' || SOURCES.includes(k));
  putBack(true);
  if (ok) { tapeOn(k); C.decisions++; return; }
  sfx('thunk'); if (!onPlate) once(WD.miss); }
async function tapeOn(k) {
  S.taped.push(k); S.tapeTouched = true; sfx('rip'); drawCards(); drawScreen(); S.busy = true; updateNext();
  if (k === 'windMap') { await handIn(CARD.windMap); S.windToday = true; drawCards(); }
  if (k === 'routePlan' && S.notice) { await handIn(CARD.routePlan, true); S.noticeGiven = true; drawCards(); sfx('compass'); call(compass, 'poke'); }
  S.busy = false;
  if (S.trouble === 'double' && S.taped.length === 2) {
    if (S.taped.includes('star') && S.taped.includes('gyro')) { cannotTell(); return; } }
  showFlyAgain(true); updateNext(); }
function untape(k) { if (S.busy || S.phase !== 'frozen' || S.held) return; S.taped = S.taped.filter((x) => x !== k); sfx('rip'); drawCards(); drawScreen();
  if (S.trouble === 'double') { S.blockTape = false; compass.unsure(false); } showFlyAgain(S.taped.length > 0 && !S.notItShown()); S.blockTape = false; updateNext(); }
S.notItShown = () => false;
// Tomas hands something in through the hatch: a paper flies from his hand to the card
async function handIn(card, toCompass = false) { const p = el('div', 'nm-paper'); layer.append(p); const a = scr(at3.tomasHead()) || DS(1150, 160), b0 = card.getBoundingClientRect(), v = view.getBoundingClientRect();
  const b = toCompass ? (scr(at3.compass()) || DS(640, 318)) : [b0.left - v.left + b0.width / 2, b0.top - v.top + b0.height / 2]; const from = toCompass ? [b0.left - v.left + b0.width / 2, b0.top - v.top] : [a[0] - 30, a[1] + 90];
  tomas.pose('point'); sfx('swish');
  await tw(0.7, (q) => { const e = ease(q); p.style.left = `${from[0] + (b[0] - from[0]) * e}px`; p.style.top = `${from[1] + (b[1] - from[1]) * e - Math.sin(q * Math.PI) * 40}px`; });
  p.remove(); tomas.pose('hold'); }

// ---- the tape's page (the first time the child goes for the tape) ---------------------------------------------------------------------------------
async function tapePage() {
  const prev = S.phase; S.phase = 'pages'; for (const k of TAPEABLE) THINGS[k].dataset.instructTry = ''; plate.dataset.instructTry = ''; updateNext();
  const P = [{ say: [WD.tape], show() { setStep('tape'); point(plate, { pad: 8 }); },
    tryIt: { ready: () => S.tapeTouched, showMe: async () => { await ghost([{ at: () => centreOf(plate), press: true, then: () => { pickUp(true); S.tapeTouched = false; } }, { at: () => centreOf(plate), press: true, then: () => { putBack(true); S.tapeTouched = false; } }]); } } }];
  // while the page shows, the child may pick the tape up and put it on something: that is the page's practice
  S.phase = 'frozen';
  await pages(P, { say: says, tray: setTray, button: btn, seen: 'rocketbase.nav.tape' }); point(null);
  for (const k of TAPEABLE) delete THINGS[k].dataset.instructTry; delete plate.dataset.instructTry;
  S.phase = prev === 'pages' ? 'frozen' : S.phase; if (S.held) { /* the child holds the tape: carry on */ } florence(); setStep(S.trouble === 'double' ? 'double-frozen' : 'frozen'); updateNext(); }

// ---- the next press: exactly one thing has the turning outline (BRIEF.md, "Where the words wait, and which press is the next one") ---------------------
const NEXTABLE = () => [flyB, plate, ...Object.values(THINGS)];
function updateNext() { let pick = null;
  if (S.held || S.busy || S.flying || S.phase === 'pages' || S.phase === 'held') pick = null;
  else if (S.phase === 'ordinary') pick = flyB;
  else if (S.phase === 'choose') pick = S.switchOn ? flyB : null;
  else if (S.phase === 'double-ready') pick = flyB;
  else if (S.phase === 'cannot') pick = flyB;
  else if (S.phase === 'frozen') {
    if (!flyB.hidden && S.taped.length) pick = flyB;
    else if (plateReady()) pick = plate;
    else { const k = LOOK_ORDER.find((x) => !S.looked.has(x) && !S.taped.includes(x)); pick = k ? THINGS[k] : null; } }
  for (const e of NEXTABLE()) e.classList.toggle('next', e === pick && !e.hidden && !e.disabled); }
function showFlyAgain(on) { flyB.textContent = WD.flyAgain; flyB.dataset.nm = 'fly'; flyB.hidden = !on; flyB.disabled = false; updateNext(); }
tickers.push(() => { flyB.disabled = S.busy || S.flying || !!S.held || S.phase === 'pages' /* handover pass: grey while the opening pages are open, where a press did nothing */ || (S.phase === 'choose' && !S.switchOn); for (const b of Object.values(THINGS)) b.disabled = !(S.phase === 'frozen' && !S.flying) && document.body.dataset.instruct !== 'try'; });

// ---- the steps -----------------------------------------------------------------------------------------------------------------------------------
let flyWait = null; flyB.addEventListener('click', (e) => { e.stopPropagation(); if (flyB.disabled || S.flying || S.busy) return; const f = flyWait; flyWait = null; if (f) f(); });
const pressFly = (label) => new Promise((res) => { flyB.textContent = label; flyB.hidden = false; flyWait = res; updateNext(); });

async function ordinary() {
  S.phase = 'ordinary'; setStep('ordinary'); drawSwitches(); sfx('radio'); sign(WD.tickOrdinary, WD.who.tick); florence([WD.pressFly]); updateNext();
  await pressFly(WD.fly);
  setStep('ordinary-flight'); sign(WD.onCourse); S.fuel = 100; const res = fly({}); if (!await flight(res, { to: 12, secs: 10 })) sfx('ding');
  sfx('radio'); sign(WD.tickPassed, WD.who.tick); bubble('tomas', WD.tomasTidy); tomas.lean(0.4); setTimeout(() => tomas.lean(0), 1600); setStep('passed'); }

// one trouble: the child flips a switch and presses Fly
async function chooseTrouble() {
  S.phase = 'choose'; S.switchOn = null; S.taped = []; S.looked = new Set(); S.res = null; S.frozen = null; S.windToday = true; S.notice = false; S.noticeGiven = false; F.storm = 0; F.x = 0; F.prog = 0; F.side = false; F.stations = plainStations();
  compass.unsure(false); compass.point(0); S.fuel = 100; drawFuel(); drawCards(); drawScreen(); drawSwitches(); setStep('choose'); flyB.textContent = WD.fly; flyB.hidden = false;
  florence([S.solved.length && S.roundSolved ? WD.nextTrouble : WD.choose]); updateNext();
  await pressFly(WD.fly); bubbleOff();
  S.trouble = S.switchOn; S.phase = 'flying'; drawSwitches(); S.windToday = S.trouble !== 'wind'; drawCards();
  if (!S.tries[S.trouble]) S.tries[S.trouble] = 0;
  await troubleFlight(); }
async function troubleFlight() {
  const tr = S.trouble; setStep('flying'); sign(WD.onCourse); florence([WD.watchFlight]); S.res = fly({ trouble: tr }); await flight(S.res, { to: FREEZE[tr], crab: tr === 'wind', storm: tr === 'route' }); freeze(); }
function freeze() { S.frozen = Math.floor(F.prog + 1e-6); S.phase = 'frozen'; sfx('freeze'); call(zara, 'wince'); zara.look(at3.compass().toArray()); sign(WD.onCourse);
  S.once = ''; florence([WD.paused]); drawScreen(); showFlyAgain(false); setStep(S.trouble === 'double' ? 'double-frozen' : 'freeze'); updateNext(); }

// "Fly again": the flight runs again from ring 1 at twice the speed, with the same trouble and the tape where the child put it
async function flyAgain() {
  const tr = S.trouble; S.phase = 'flying'; flyB.hidden = true; unlift(); bubbleOff(); setStep('fly-again'); florence([WD.watchFlight]);
  if (tr !== 'double') S.tries[tr] = (S.tries[tr] || 0) + 1;
  const res = fly({ trouble: tr, taped: tr === 'double' ? S.taped.filter((k) => !(S.taped.length === 2 && k === 'radar')) : S.taped, fromRing: 1 });
  S.fuel = 100; S.notice = false; S.windToday = tr !== 'wind' || S.taped.includes('windMap'); drawCards();
  if (res.finished) {
    const side = tr === 'route' && S.taped.includes('routePlan'); if (side) S.notice = true;
    setStep('fixed'); const whole = await flight(res, { to: side ? 14 : 12, secs: 5 * (side ? 14 : 12) / 12, crab: false, storm: tr === 'route', side });
    S.res = res; if (!whole) sfx('ding'); call(zara, 'nod'); setTimeout(() => call(zara, 'nod'), 420); sfx('tap');
    const thing = S.taped[0]; found(DISCOVERIES, 'nav.diagnose', { at: centreOf(THINGS[thing]) });
    return 'solved'; }
  // not the cause: the same thing goes wrong again and the simulation freezes at the same place (Tomas's test: where the rocket leaves its path)
  const to = tr === 'double' ? Math.min(12, res.stoppedAt || FREEZE.double) : FREEZE[tr];
  await flight(res, { to, secs: 5 * to / 12, crab: tr === 'wind' && !S.taped.includes('windMap'), storm: tr === 'route' });
  S.res = res; S.frozen = to; S.phase = 'frozen'; sfx(tr === 'double' ? 'fall' : 'freeze'); call(zara, 'wince'); drawScreen(); setStep(tr === 'double' ? 'still-off' : 'not-it');
  return 'not'; }

async function partTwo() {
  for (;;) {
    await chooseTrouble();
    for (;;) {
      await new Promise((res) => { flyWait = res; updateNext(); });
      const r = await flyAgain();
      if (r === 'solved') break;
      S.once = ''; florence([WD.notIt]); showFlyAgain(false); updateNext();
    }
    // the result, held until the child presses "Next"
    const tr = S.trouble, n = Math.max(1, S.tries[tr] || 1); S.solved = S.solved.filter((x) => x.trouble !== tr); S.solved.push({ trouble: tr, tries: n }); S.roundSolved++; S.closedRound.add(tr);
    if (!S.stickers.includes(tr)) S.stickers.push(tr); drawStickers();
    S.phase = 'held'; setStep('solved'); updateNext(); await H(WD.solved[tr]);
    // Tomas takes the tape off everything
    S.taped = []; drawCards(); drawScreen(); sfx('rip'); S.switchOn = null; S.res = null; S.frozen = null;
    const twoNow = S.round === 0 ? S.solved.length >= 2 : S.roundSolved >= 1;
    if (twoNow) { const go2 = await chooseOrTomas(); if (go2 === 'tomas') return; }
    // with a switch already on, the next trouble's Fly was pressed inside chooseOrTomas
    if (S.preFlown) { S.preFlown = false; for (;;) { await new Promise((res) => { flyWait = res; updateNext(); }); const r2 = await flyAgain(); if (r2 === 'solved') break; S.once = ''; florence([WD.notIt]); showFlyAgain(false); updateNext(); }
      const t2 = S.trouble, n2 = Math.max(1, S.tries[t2] || 1); S.solved = S.solved.filter((x) => x.trouble !== t2); S.solved.push({ trouble: t2, tries: n2 }); S.roundSolved++; S.closedRound.add(t2); if (!S.stickers.includes(t2)) S.stickers.push(t2); drawStickers();
      S.phase = 'held'; setStep('solved'); updateNext(); await H(WD.solved[t2]); S.taped = []; drawCards(); drawScreen(); sfx('rip'); S.switchOn = null;
      if (S.closedRound.size >= 3) { await tomasOnly(); return; } const g3 = await chooseOrTomas(); if (g3 === 'tomas') return; }
  } }
// After two troubles: "On to Tomas's test" at the right end of the band, and the switches still open for another trouble
async function chooseOrTomas() {
  if (S.closedRound.size >= 3) { await tomasOnly(); return 'tomas'; }
  return new Promise((resolve) => {
    const tb = btn(WD.onToTomas, 'sun', () => { setTray([]); flyWait = null; resolve('tomas'); }); tb.type = 'button'; tb.dataset.nm = 'tomas'; setTray([tb]);
    S.phase = 'choose'; S.switchOn = null; S.taped = []; S.looked = new Set(); S.windToday = true; S.notice = false; S.noticeGiven = false; F.storm = 0; F.x = 0; F.prog = 0; F.side = false; F.stations = plainStations();
    S.fuel = 100; drawFuel(); drawCards(); drawScreen(); drawSwitches(); setStep('choose-or-tomas'); flyB.textContent = WD.fly; flyB.hidden = false; florence([WD.nextTrouble]); updateNext();
    flyWait = async () => { setTray([]); S.trouble = S.switchOn; S.phase = 'flying'; drawSwitches(); S.windToday = S.trouble !== 'wind'; drawCards(); if (!S.tries[S.trouble]) S.tries[S.trouble] = 0; bubbleOff(); await troubleFlight(); S.preFlown = true; resolve('trouble'); }; }); }
async function tomasOnly() { return new Promise((resolve) => { const tb = btn(WD.onToTomas, 'sun', () => { setTray([]); resolve(); }); tb.type = 'button'; tb.dataset.nm = 'tomas'; setTray([tb]); S.phase = 'wait'; drawSwitches(); flyB.hidden = true; setStep('choose-or-tomas'); florence([WD.nextTrouble]); updateNext(); }); }

// ---- part three: two troubles together --------------------------------------------------------------------------------------------------------
async function partThree() {
  S.trouble = 'double'; S.taped = []; S.looked = new Set(); S.windToday = true; S.notice = false; S.noticeGiven = false; S.res = null; S.frozen = null; F.storm = 0; F.x = 0; F.prog = 0; F.side = false; F.stations = plainStations();
  S.fuel = 100; drawFuel(); drawCards(); drawScreen(); S.closedRound = new Set(['gyro', 'wind', 'route']); drawSwitches(); compass.unsure(false); compass.point(0);
  S.phase = 'double-ready'; setStep('double'); tomas.pose('point'); bubble('tomas', WD.tomasTest); florence([WD.twoWrong]); flyB.textContent = WD.fly; flyB.hidden = false; updateNext();
  await pressFly(WD.fly); bubbleOff(); tomas.pose('hold'); S.phase = 'flying';
  setStep('flying'); sign(WD.onCourse); florence([WD.watchFlight]); S.res = fly({ trouble: 'double' }); await flight(S.res, { to: FREEZE.double }); freeze();
  // the child looks, tapes and flies again until Compass says it cannot tell
  await new Promise((resolve) => { S.onCannot = resolve; (async () => { for (;;) { await new Promise((res) => { flyWait = res; updateNext(); }); if (S.phase === 'cannot') return;
    const two = S.taped.length === 2; const r = await flyAgain(); void r; S.once = ''; florence([two ? WD.didNotHelp : WD.stillOff]); showFlyAgain(false); updateNext(); } })(); });
  // the hand-over to Zara: a decision
  await new Promise((res) => { flyWait = res; updateNext(); }); C.decisions++; S.double.handedOver = true; S.double.taped = [...S.taped];
  S.phase = 'zara'; flyB.hidden = true; setStep('zara'); zara.pose('stick'); bubble('zara', WD.zaraHave); sfx('hello');
  S.zaraFrom = S.res && S.frozen ? (S.res.rings[Math.min(S.res.rings.length, S.frozen) - 1].pos ?? -1) : -1; if (S.zaraFrom === null) S.zaraFrom = -1;
  const from = S.frozen || FREEZE.double; await flight(S.res, { from, to: 12, secs: 6, zaraFlies: true });
  sfx('ding'); zara.pose('sit'); call(zara, 'wave', 1.2); bubble('zara', WD.zaraEnd); setStep('zara-done'); await sleep(2.2); }
function cannotTell() { S.phase = 'cannot'; compass.unsure(true); sfx('compass'); sign(WD.cannotSign); S.once = ''; florence([WD.oneSource]); flyB.textContent = WD.handOver; flyB.hidden = false; flyB.dataset.nm = 'hand'; setStep('cannot-tell'); updateNext(); if (S.onCannot) { const f = S.onCannot; S.onCannot = null; f(); } }

// ---- the result: the strip prints, evidence first, then the mark -------------------------------------------------------------------------------------
async function result() {
  S.phase = 'result-print'; setStep('result'); bubbleOff(); S.plays++; S.busy = true; updateNext();
  const st = { solved: S.solved.map((x) => ({ ...x })), handedOver: !!S.double.handedOver, mark: S.double.handedOver ? 'g' : 'f' };
  bigStrip.innerHTML = stripHTML(st, false); bigStrip.hidden = false; bigStrip.classList.add('printing'); sfx('print'); await sleep(1.4);
  S.once = ''; florence([WD.lastLine]); await sleep(1.0);
  bigStrip.innerHTML = stripHTML(st, true); sfx(st.mark === 'g' ? 'ding' : 'note'); if (st.mark === 'g') { music({ mood: 'bright' }); after(6, () => music({ mood: null })); }
  S.strips.push(st); if (!S.first) S.first = S.solved.length ? { trouble: S.solved[0].trouble, tries: S.solved[0].tries } : null; writeRecord();
  await sleep(1.4); bigStrip.hidden = true; bigStrip.classList.remove('printing'); addPin(S.strips.length - 1); tomas.pose('hold'); setTimeout(() => tomas.pose('hold'), 900); sfx('tap');
  S.busy = false; S.phase = 'result'; setStep('result');
  return new Promise((resolve) => {
    const fin = btn(WD.finish, 'sun', () => { setTray([]); flyWait = null; resolve('finish'); }); fin.type = 'button'; fin.dataset.nm = 'finish'; setTray([fin]);
    flyB.textContent = WD.more; flyB.dataset.nm = 'more'; flyB.hidden = false; flyWait = () => { setTray([]); C.decisions++; resolve('more'); }; updateNext(); }); }

// ---- the end ------------------------------------------------------------------------------------------------------------------------------------
async function end() {
  S.phase = 'end'; setStep('end'); setTray([]); flyB.hidden = true; bubbleOff(); updateNext(); says([' ']);
  tomas.pose('hold'); badge.hidden = false; const W0 = view.clientWidth, from = scr(at3.tomasHead()) || DS(1150, 120), to = DS(780, 170);
  const at = (q) => { badge.style.left = `${from[0] + (to[0] - from[0]) * q}px`; badge.style.top = `${from[1] + 80 + (to[1] - from[1] - 80) * q - Math.sin(q * Math.PI) * 60}px`; };
  at(0); await sleep(0.6); await tw(1.2, (q) => at(ease(q))); sfx('ding'); tomas.pose('hold'); void W0;
  B.setFlags(4, B.colour); writeRecord(); try { parent.postMessage({ rocketBase: 'end', part: 'nav' }, '*'); } catch (e) { /* alone */ }
  sfx('tune'); says([WD.end]);
  const b = btn(NEXT_WORDS || WD.playAgain, 'sun', () => { if (NEXT_WORDS) { try { parent.postMessage({ rocketBase: 'next', part: 'nav' }, '*'); } catch (e) { /* alone */ } } else location.href = location.pathname + (QS.get('speed') ? `?speed=${QS.get('speed')}` : ''); });
  b.type = 'button'; b.dataset.nm = 'end'; setTray([b]); }

// ---- the two opening pages -------------------------------------------------------------------------------------------------------------------------
const compassPt = () => { const q = scr(at3.compass()); if (!q) return null; const r = view.getBoundingClientRect(); return { x: r.left + q[0], y: r.top + q[1], r: 74 * dsk() }; };
let zaraT = 0;
const PAGES = [
  { say: [WD.told1], show() { setStep('told-1'); const me = ++zaraT; // handover pass: Zara's bubble waits until the level's title has faded, so the two never overlap
      const say = () => { if (me !== zaraT) return; if (document.querySelector('.press-title:not(.gone)')) { setTimeout(say, 200); return; } bubble('zara', WD.told1Zara); call(zara, 'nod'); };
      say(); point(compassPt); }, hide() { ++zaraT; bubbleOff(); } },
  { say: [WD.told2], show() { setStep('told-2'); point([INS.star, INS.gyro, INS.radar], { pad: 6 }); }, hide() {} },
];
async function told(from = 0) {
  S.phase = 'pages'; const run = pages(PAGES, { say: says, tray: setTray, button: btn, seen: 'rocketbase.nav.told' });
  for (let i = 0; i < from; i++) { const b = document.querySelector('[data-instruct="next"]'); if (b) b.click(); }
  await run; point(null); C.nexts = Math.max(0, C.nexts - from); }

// ---- where a press goes, for the play script (it presses with the mouse; here it only finds things) ---------------------------------------------
function targets() { const r = (e) => { if (!e || !e.isConnected || e.hidden) return null; const b = e.getBoundingClientRect(); return b.width ? [Math.round(b.left + b.width / 2), Math.round(b.top + b.height / 2)] : null; };
  const out = {}; for (const e of document.querySelectorAll('[data-nm], [data-instruct]')) { const k = e.dataset.nm || `instruct-${e.dataset.instruct}`; const p = r(e); if (p) out[k] = p; } return out; }

// ---- ready-made states for ?at= (the brief's names); nothing is written to the device --------------------------------------------------------------
function readyFrozen(tr, upTo = FREEZE[tr]) { S.trouble = tr; S.switchOn = tr === 'double' ? null : tr; S.res = fly({ trouble: tr }); const r = S.res.rings[upTo - 1];
  F.prog = upTo; F.x = r.pos ?? 0; F.earth = upTo / 12; S.fuel = r.fuel; S.windToday = tr !== 'wind'; S.notice = tr === 'route'; F.storm = tr === 'route' ? 1 : 0; S.frozen = upTo; S.phase = 'frozen';
  if (tr === 'wind') { F.wobble = 0.1; compass.point(0.45); } drawFuel(); drawCards(); drawSwitches(); drawScreen(); showFlyAgain(false); sign(WD.onCourse); S.once = ''; florence([WD.paused]); setStep(tr === 'double' ? 'double-frozen' : 'freeze'); updateNext(); }
function readySolved(list) { for (const [t, n] of list) { S.solved.push({ trouble: t, tries: n }); S.closedRound.add(t); S.stickers.push(t); S.tries[t] = n; } S.roundSolved = list.length; drawStickers(); }

// ---- the order of the level ----------------------------------------------------------------------------------------------------------------------
const ORDER = ['told-1', 'told-2', 'ordinary', 'choose', 'freeze', 'dots', 'tape', 'not-it', 'fixed', 'solved', 'double', 'cannot-tell', 'zara', 'result', 'end'];
async function main() {
  go(); glass(DISCOVERIES, { slip: 'top' }); drawSwitches(); drawStickers(); flyB.hidden = false; sign(WD.onCourse);
  const at = ORDER.includes(AT) ? AT : '', i = at ? ORDER.indexOf(at) : 0;
  if (!at || i <= 1) { showTitle(view, 'Rocket Base', 'Navigation Malfunction', 3000); await sleep(0.4); await told(i); }
  if (!at || i <= 2) { await ordinary(); await partTwo(); await partThree(); }
  else if (at === 'choose') { setStep('choose'); await partTwo(); await partThree(); }
  else if (['freeze', 'dots', 'tape'].includes(at)) {
    readyFrozen('gyro'); if (at !== 'freeze') { for (const k of SOURCES) { S.looked.add(k); } drawScreen(); S.once = ''; florence([WD.apart]); }
    if (at === 'tape') { S.looked = new Set(['star', 'gyro']); drawScreen(); S.tapeTaught = true; await tapePage(); }
    await partTwoFrom(); }
  else if (at === 'not-it') { readySolved([['gyro', 1]]); readyFrozen('route'); for (const k of ['star', 'gyro', 'radar', 'windMap']) S.looked.add(k); S.tapeTaught = true; drawScreen(); S.taped = ['windMap']; drawCards(); S.tries.route = 0;
    const r = await flyAgain(); void r; S.once = ''; florence([WD.notIt]); showFlyAgain(false); updateNext(); await partTwoFrom(); }
  else if (at === 'fixed' || at === 'solved') { readyFrozen('gyro'); for (const k of SOURCES) S.looked.add(k); S.tapeTaught = true; drawScreen(); S.taped = ['gyro']; drawCards(); S.tries.gyro = 0;
    if (at === 'solved') { SPEEDUP.k = 20; } await partTwoFrom(true); }
  else if (['double', 'cannot-tell', 'zara', 'result', 'end'].includes(at)) {
    readySolved([['gyro', 1], ['route', 2]]); S.tapeTaught = true;
    if (at === 'double') { await partThree(); }
    else if (at === 'cannot-tell' || at === 'zara') { readyFrozen('double'); for (const k of SOURCES) S.looked.add(k); drawScreen(); S.taped = ['gyro', 'star']; drawCards(); drawScreen(); cannotTell();
      if (at === 'zara') setTimeout(() => flyB.click(), 600); await partThreeFrom(); }
    else { S.double = { taped: ['gyro', 'star'], handedOver: true }; }
    if (at === 'end') { S.strips.push({ solved: S.solved.map((x) => ({ ...x })), handedOver: true, mark: 'g' }); addPin(0); await end(); return; } }
  for (;;) { const c = await result(); if (c === 'finish') break; S.round++; S.roundSolved = 0; S.closedRound = new Set(); S.twice = true; S.taped = []; compass.unsure(false); drawCards(); drawScreen(); drawSwitches(); await partTwo(); await partThree(); }
  await end(); }
// the rest of part two from a ready-made freeze (?at=), and then part three
const SPEEDUP = { k: 1 };
async function partTwoFrom(flyNow = false) {
  for (;;) { if (flyNow) { flyNow = false; showFlyAgain(true); } else await new Promise((res) => { flyWait = res; updateNext(); });
    if (S.taped.length === 0) continue; const r = await flyAgain(); if (r === 'solved') break; S.once = ''; florence([WD.notIt]); showFlyAgain(false); updateNext(); }
  const tr = S.trouble, n = Math.max(1, S.tries[tr] || 1); S.solved.push({ trouble: tr, tries: n }); S.roundSolved++; S.closedRound.add(tr); S.stickers.push(tr); drawStickers();
  S.phase = 'held'; setStep('solved'); updateNext(); await H(WD.solved[tr]); S.taped = []; drawCards(); drawScreen();
  if (S.solved.length >= 2) { const g = await chooseOrTomas(); if (g !== 'tomas') await partTwo(); } else await partTwo();
  await partThree(); }
async function partThreeFrom() {
  await new Promise((res) => { flyWait = res; updateNext(); }); C.decisions++; S.double.handedOver = true; S.double.taped = [...S.taped];
  S.phase = 'zara'; flyB.hidden = true; setStep('zara'); zara.pose('stick'); bubble('zara', WD.zaraHave);
  S.zaraFrom = (S.res.rings[Math.min(S.res.rings.length, S.frozen) - 1].pos ?? -1); await flight(S.res, { from: S.frozen, to: 12, secs: 6, zaraFlies: true });
  sfx('ding'); zara.pose('sit'); call(zara, 'wave', 1.2); bubble('zara', WD.zaraEnd); setStep('zara-done'); await sleep(2.2); }
// part two's loop, then part three, when the level starts at the beginning
const partTwo0 = partTwo;
main();
void partTwo0; void SPEEDUP;
