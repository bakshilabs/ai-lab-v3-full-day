// Blackout Challenge, step 5 of Power City and its final challenge (levels/5-blackout-challenge/BRIEF.md), built on the shared city (../../city/)
// and the level kit. In the glass Watch Room at the top of the Grid Hall, through a storm night, the child asks which places could wait, finds
// what is different between the Forecaster's pale guessed city and the real one, asks for a new guess, decides what waits in each part of the
// night, catches a stuck gauge by going to look at the jars, and brings the city back at first light. Every number comes from night.js; every
// word on the screen is a placeholder from the brief, and the few words the brief does not give are listed in QUESTIONS.md.
import { $, ui, btn, says, setPlace, esc } from '../../../level-kit/shell.js';
import { THREE, setScene, start, QS, cam, view, canvas } from '../../../level-kit/stage.js';
import { pages, hold, point, ghost, WORDS as INS } from '../../../instruct/instruct.js';
import { glass, found as award } from '../../../discovery/discovery.js';   // "found" is this level's set of differences found
import { DISCOVERIES } from '../../city/discoveries.js';
import { speakable } from '../../../explorer/speak.js';   // reading aloud, started by the child (Part 2)
import { beep, chime, jingle } from '../../../level-kit/sound.js';
import { COLOURS, PLACES, DISTRICTS } from '../../city/city.js';
import { U } from '../../city/mats.js';
import * as N from './night.js';
import { makeScene } from './scene.js';
// the engagement round (docs/redesign/engagement/BUILD-PLAN.md, 2.6, PC-1 and PC-2): the city goes dark as a wave, a held breath with only the rain, and the lights come back on a rising scale
import { pixelsAt, reduced } from '../../../engage/base.js';
import { scale } from '../../../engage/sound.js';
import { breath, after } from '../../../engage/breath.js';
import { wave } from '../../../engage/wave.js';
import { tellMusic, mood, layer, heldBreath, bright as brightMusic } from '../../city/tune.js';

const PART = '5-blackout-challenge', LEVEL = 5, NEXT = QS.get('next'), FRAMED = window.parent !== window, SPEED = +QS.get('speed') || 1;
setPlace({ number: 6, town: 'Power City,', level: 'Blackout Challenge', label: '' });

// ---- the record powercity.v1 -------------------------------------------------------------------------------------------------------------
const REC = 'powercity.v1';
const readRec = () => { try { const r = JSON.parse(localStorage.getItem(REC) || '{}'); return r && typeof r === 'object' && !Array.isArray(r) ? r : {}; } catch (e) { return {}; } };
const writeRec = (fn) => { try { const r = readRec(); fn(r); localStorage.setItem(REC, JSON.stringify(r)); } catch (e) { /* the level still plays */ } };
const R0 = readRec(), CNAME = typeof R0.colour === 'string' ? R0.colour : 'mint';
const COL = COLOURS[CNAME] || (/^#[0-9a-f]{6}$/i.test(CNAME) ? CNAME : COLOURS.mint);
const FIT = R0.demand && R0.demand.fit === 'loose' ? 'loose' : 'close';
document.documentElement.style.setProperty('--child', COL);

// ---- the words of the brief (and, marked "added", the few it does not give; QUESTIONS.md) ---------------------------------------------------
const W = {
  s1a: 'This is the Watch Room. The Forecaster\'s best guess for tonight is a windy night and an easy one: the wind fills 5 jars in every part of the night, and the city uses 5.',
  s1b: 'A keeper gets ready all the same. Which places could wait, if they had to? Click a place to ask the people there.',
  ask: { hospital: 'Nurse Bao says the hospital can never wait. People there need its machines all night.', homes: 'The family say it is a cold, stormy night. Homes need their heating and their lights.',
    water: 'The pump keeper says the pumps keep water in every tap and in the fire hoses. They cannot wait.', trams: 'Tilly says the trams can wait for part of the night. They need 3 parts of the night to charge, or the first tram will be late.',
    glasshouses: 'Nell says the plants can wait. They will grow a little less.', wheel: 'The wheel is closed in the storm. Only its lights are on, and they can wait.' },
  canWait: (n) => `Places that can wait: ${n} of 3`,
  // backlog plan section 8 (words W42 to W54 in game/WORDS-BACKLOG.md); p2, the flicker and the gauge are the brief's own sentences split at full stops
  p1: 'This is the Watch Room. The five cards at the top are the five parts of the night, two hours each, with the Forecaster’s guess for each.',
  p2: 'The best guess for tonight is a windy night and an easy one. The wind fills 5 jars in every part of the night, and the city uses 5.',
  asked: (n) => `Places asked: ${n} of 6`,
  aimA: 'A good night keeps the homes and the hospital lit all night, and keeps the Old Engine off if you can.',
  aimB: 'The first tram leaves at 6:00 only if the trams charge in at least one part of the storm.',
  beginB: 'Begin the night', hideB: 'Hide the guess', practice: 'Practice',
  pr1: 'This is a practice, and it does not count. Pretend that for one part of the night no wind blows. The jars hold 3 and the city wants 5.',
  pr2: 'Each place that waits saves 1 jar. The Old Engine makes 1 jar, and pollution with it. Change things until the warning goes, then press the button.',
  prB: 'Try this part',
  prPlaces: (pl) => `The jars lasted, and the homes stayed lit. The cost was that ${pl} had to wait. This is the choice a keeper makes.`,
  prEngine: 'The jars lasted, and the homes stayed lit. The cost was pollution from the Old Engine. This is the choice a keeper makes.',
  prBoth: (pl) => `The jars lasted, and the homes stayed lit. The cost was that ${pl} had to wait, and pollution from the Old Engine. This is the choice a keeper makes.`,
  prOut: 'The jars ran out, so the homes went dark. In the practice nothing is lost. Try again: ask a place to wait, or start the Old Engine.',
  prAgain: 'Try the practice again',
  darkLast: 'The homes went dark in this part last time.',
  flick1: 'The lights flickered. The real night is not the guessed night.', flick2: 'Press \'Show the guess\' and look for what is different. Look out of both windows.',
  gauge1: 'The gauge on the wall says 10 jars.', gauge2: 'A moment ago the jars were lower, and nothing has filled them since. That does not fit.', gauge3: 'A gauge is a machine, and lightning can make a machine stick. Let us look at the jars ourselves.',
  begin: 'Three places can wait and three can never wait. The night begins.',
  part0: 'The wind fills 5 jars and the city uses 5, as the Forecaster guessed. The jars stay at 7.',   // added
  flicker: 'The lights flickered. The real night is not the guessed night. Press \'Show the guess\' and look for what is different. Look out of both windows.',
  showB: 'Show the guess',
  turbines: 'Yes. The guess has the turbines turning. The real wind has grown into a storm, and the turbines have stopped to keep themselves safe. The weather changed.',
  stadium: 'Yes. The guess has the stadium dark. The match has gone on late, and the floodlights are still on. People did something new.',
  dara: 'Coach Dara says the match can be finished tomorrow afternoon if the lights must go off. The way out has its own lamps.',
  same: { hospital: 'The hospital is the same', homes: 'The homes are the same', glasshouses: 'The glasshouses are the same', jarHall: 'The Jar Hall is the same' },
  sameEnd: ' in the guess and in the real night. Look for a place where the pale picture and the real picture do not match.',
  diffs: (n) => `Differences found: ${n} of 2`,
  askAgain: 'Nothing is filling the jars. The old guess is no use now. Ask the Forecaster to guess again, now that it knows about the storm.',
  fcB: 'Ask the Forecaster again',
  newGuess: 'The new best guess is that the storm eases at about 3:00. The Forecaster is not sure. It could be any time from 3:00 to 5:00.',
  decide: 'Click a place to ask it to wait, or to bring it back.',   // added
  sum: (j, n) => `The jars hold ${j}. This part will use ${n}.`,
  runOut: 'The jars will run out during this part, unless something else waits or the Old Engine helps.',
  engStart: 'Start the Old Engine', engStop: 'Stop the Old Engine',
  goB: 'Let the night go on', waiting: 'Waiting',
  storm: (n) => `The storm goes on. Nothing is filling the jars, and the city is using ${n}.`,   // added
  dark: 'The jars have run out. The homes are dark, and the hospital is running on its own battery.',   // added
  engineRun: 'The Old Engine is making 1 jar, and pollution with it.',   // added
  gauge: 'The gauge on the wall says 10 jars. A moment ago the jars were lower, and nothing has filled them since. That does not fit. A gauge is a machine, and lightning can make a machine stick. Let us look at the jars ourselves.',
  gaugeB: 'Look at the jars', jarsAsk: 'Count the glowing jars from the left, then click the last one that is glowing.', noneB: 'None are glowing',
  mended: (j) => `The jars hold ${j}, not 10. You checked the machine with your own eyes.`,
  wrongJar: 'Not that one. Start at the left and count the glowing jars. The last one you count is the jar to click.',
  // the words after the figure of jars left under each small picture of the night (WORDS-WRITTEN.md 1, 9 Dec 2026); for none there is no figure
  jarsLeft: (n) => (n === 0 ? 'No jars left' : n === 1 ? ' jar left' : ' jars left'),
  notYet: (j) => `The new guess said the storm might ease at about 3:00. It has not eased yet. That is still inside the 'not sure' band. The jars hold ${j}.`,
  dawn: 'The wind is back, at the late end of the Forecaster\'s band. Bring the city back. Click each place that is waiting.',
  strip: 'Here is your night, from 21:00 to first light.',   // added
  nell: 'Nell says the plants had a dark night and will be a day late.', daraAfter: 'Coach Dara says the match will be finished tomorrow.',
  // (WORDS-BACKLOG, Added 14 December, E) form 1 when the child changed the plan in this night, form 2 when nothing was changed
  last: 'The Forecaster guessed an easy night. The real night was a storm. You saw the difference, and you changed the plan.',
  lastKept: 'The Forecaster guessed an easy night. The real night was a storm. You saw the difference, and you kept your plan as it was.',
  tryB: 'Try the night again', keepB: 'Keep this night', mapB: 'Back to the city map',
  toEast: 'Look out of the east window', toWest: 'Look out of the west window', notSure: 'not sure', jarsWord: 'jars',
  // the names that stand beside the rings (added: the brief asks for a name beside each ring and does not give them)
  // (WORDS-BACKLOG, Added 14 December, B) the places as they stand inside a sentence; the plates keep W.names
  inNames: { hospital: 'the hospital', homes: 'the homes', water: 'the water tower', trams: 'the tram depot', glasshouses: 'the glasshouses', wheel: 'the Big Wheel', stadium: 'the stadium', turbines: 'the turbines', jarHall: 'the Jar Hall' },
  names: { hospital: 'Hospital', homes: 'Homes', water: 'Water tower', trams: 'Tram depot', glasshouses: 'Glasshouses', wheel: 'Big Wheel', turbines: 'Turbines', stadium: 'Stadium', jarHall: 'Jar Hall' },
};

// ---- the counts (BUILDER-RULES.md, "Proof by a real mouse") ---------------------------------------------------------------------------------
const T0 = performance.now(), C = { moveOn: 0, decisions: 0, longestWait: 0, firstAction: null }; let busyAt = 0;
const acted = () => { if (C.firstAction == null) C.firstAction = +((performance.now() - T0) / 1000).toFixed(1); };
const busy = (on) => { if (on) busyAt = performance.now(); else if (busyAt) { C.longestWait = Math.max(C.longestWait, +((performance.now() - busyAt) / 1000).toFixed(1)); busyAt = 0; } };
const decide = (what) => { C.decisions++; pc.log.push(what); acted(); };
const moveOn = (what) => { C.moveOn++; pc.log.push(`(on) ${what}`); acted(); };
const sleep = (sec) => new Promise((r) => setTimeout(r, sec * 1000 / SPEED));
const until = (fn) => new Promise((r) => { const f = () => (fn() ? r() : setTimeout(f, 40)); f(); });
// the arrival of a piece of the screen: its own finite animations (endless waiting effects are not waited for); 8 seconds is only a safety limit
const animsDone = (el, cap = 8) => (!el ? Promise.resolve() : Promise.race([Promise.all(el.getAnimations({ subtree: true }).filter((a) => !a.effect || a.effect.getTiming().iterations !== Infinity).map((a) => a.finished.catch(() => {}))), new Promise((r) => setTimeout(r, cap * 1000))]));
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

// ---- the scene ---------------------------------------------------------------------------------------------------------------------------------
const SC = makeScene(COL), { s, city, cams } = SC, snd = city.snd;
city.lightAll(1, true); city.light('school', 0.25, true); city.light('terraces', 0.1, true); city.light('workshops', 0.4, true); city.light('shops', 0.8, true);
city.setWind(1); city.setRain(0.35); city.setWet(0.6); city.flow('ridge', 5);
SC.setGuess(false);
// (proud plan item 8) the jars' light at two thirds of its built brightness in this level, so that each glowing jar shows as its own shape in the
// child's colour through the glass roof, with the copper hoops between the jars
city.setJarBright(2 / 3);

// one number of jars, held here; everything reads it. The stuck gauge is the only thing allowed to differ (BRIEF.md, "three things", 1)
let J = N.START, gaugeStuck = false;
const setJ = (v, now = false) => { J = clamp(Math.round(v), 0, 10); city.setJars(J, now); drawGauge(); };

// ---- the overlay over the picture ---------------------------------------------------------------------------------------------------------------
const OV = document.createElement('div'); OV.id = 'ov'; view.append(OV);
const el = (cls, html = '', tag = 'div', parent = OV) => { const e = document.createElement(tag); e.className = cls; if (html) e.innerHTML = html; parent.append(e); return e; };
const nudge = (e, cls, ms = 450) => { e.classList.remove(cls); void e.offsetWidth; e.classList.add(cls); setTimeout(() => e.classList.remove(cls), ms); };

// the night ribbon across the top of both windows: five parts, each with a pale mark for the wind guessed and a bright mark for the real wind
const RIB = el('ribbon'); const ribParts = N.HOURS.map((h, i) => { const p = el('rpart', `<b>${esc(N.hourText(h))}</b><span class="marks"><i class="pm"></i><i class="bm"></i></span>`, 'div', RIB); p.dataset.i = i; return p; });
const NSB = el('nsband', `<span>${esc(W.notSure)}</span>`, 'div', RIB);
const pale = ['wind', 'wind', 'wind', 'wind', 'wind'], bright = [null, null, null, null, null]; let nowPart = 0, bandWide = FIT === 'loose';
const WIND_SVG = (cls) => `<svg viewBox="0 0 40 26" class="${cls}"><path d="M3 8h20a4 4 0 1 0-4-4M3 14h28a4 4 0 1 1-4 4M3 20h14" fill="none" stroke-width="3" stroke-linecap="round"/></svg>`;
const STILL_SVG = (cls) => `<svg viewBox="0 0 40 26" class="${cls}"><path d="M20 24V9" stroke-width="3" stroke-linecap="round"/><path d="M20 9V1M20 9l-7 4M20 9l7 4" stroke-width="2.4" stroke-linecap="round"/><path d="M6 4l4 4M34 4l-4 4" stroke-width="2" stroke-linecap="round" opacity=".7"/></svg>`;
function drawRibbon() {
  ribParts.forEach((p, i) => { const pm = p.querySelector('.pm'), bm = p.querySelector('.bm'); const pv = pale[i];
    const ph = pv === 'none' ? STILL_SVG('pale') : WIND_SVG(`pale${pv === 'unsure' ? ' sway' : ''}`); if (pm.dataset.v !== pv) { pm.innerHTML = ph; pm.dataset.v = pv; nudge(pm, 'pop', 400); }
    const bv = bright[i] || ''; if (bm.dataset.v !== bv) { bm.innerHTML = !bv ? '' : bv === 'none' ? STILL_SVG('real') : WIND_SVG('real'); bm.dataset.v = bv; if (bv) nudge(bm, 'pop', 400); }
    p.classList.toggle('now', i === nowPart); });
  const unsure = pale[3] === 'unsure'; NSB.hidden = !unsure;
  if (unsure) { const a = ribParts[3].getBoundingClientRect(), b = ribParts[4].getBoundingClientRect(), r = RIB.getBoundingClientRect(), pad = bandWide ? 16 : 4; NSB.style.left = `${a.left - r.left - pad}px`; NSB.style.width = `${b.right - a.left + pad * 2}px`; }
}
RIB.addEventListener('click', (e) => { const p = e.target.closest('.rpart'); if (p) { nudge(p, 'wig', 420); snd.rustle(); } });
RIB.addEventListener('pointerover', (e) => { const p = e.target.closest('.rpart'); if (p && !p.classList.contains('lift')) nudge(p, 'lift', 300); });

// the strip of wall between the windows, with the jar gauge and the switch plate of the Old Engine (seen at the edge of both views)
const WALL = el('wall', `<div class="gauge"><svg viewBox="0 0 100 60" class="dial"><path d="M10 54a40 40 0 0 1 80 0" fill="none" stroke="#5a3a1c" stroke-width="5"/><g class="ticks"></g><line class="needle" x1="50" y1="54" x2="50" y2="18" stroke="#2a1d14" stroke-width="3.5" stroke-linecap="round"/><circle cx="50" cy="54" r="5" fill="#2a1d14"/></svg><b class="gnum">7</b><small>${esc(W.jarsWord)}</small></div><button class="engplate" type="button"></button>`);
{ const tk = WALL.querySelector('.ticks'); for (let k = 0; k <= 10; k++) { const a = Math.PI * (1 - k / 10), x1 = 50 + Math.cos(a) * 40, y1 = 54 - Math.sin(a) * 40, x2 = 50 + Math.cos(a) * 33, y2 = 54 - Math.sin(a) * 33; tk.innerHTML += `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="#5a3a1c" stroke-width="${k % 5 ? 1.6 : 3}"/>`; } }
const GAUGE = WALL.querySelector('.gauge'), GNUM = WALL.querySelector('.gnum'), NEEDLE = WALL.querySelector('.needle'), ENG = WALL.querySelector('.engplate');
let gaugeShown = J;
function drawGauge() { const v = gaugeStuck ? 10 : J; if (GNUM.textContent !== String(v)) { GNUM.textContent = String(v); nudge(GAUGE, 'jump', 500); } NEEDLE.style.transform = `rotate(${v * 18 - 90}deg)`; gaugeShown = v; }
GAUGE.addEventListener('pointerenter', () => nudge(GAUGE, 'quiver', 500));
// (backlog plan section 8.4) three small plain marks beside the tram depot: the parts of the night in which the trams have charged, of the three they need
const TRAMMK = el('trammk', '<i></i><i></i><i></i>');
const GRING = el('ring gring', '', 'button'); GRING.type = 'button'; const GNAME = el('rname gname'); GNAME.textContent = W.gaugeB;

// rings on places in the picture: a yellow ring at least 64 pixels across with its name beside it; each is anchored to a point in the city
const RING = {};
const ANCHOR = {
  hospital: { at: [-21, 15.8, -10.5], view: 'west' }, homes: { at: [-31, 12.5, 22], view: 'west' }, turbines: { at: [-70.5, 34, 0], view: 'west' },
  water: { at: [48, 19.5, 24], view: 'east' }, trams: { at: [37, 7.5, 31], view: 'east' }, glasshouses: { at: [46, 6.5, 9], view: 'east' }, wheel: { at: [24, 14.5, 6], view: 'east' },
  stadium: { at: [42, 15, -27], view: 'east' }, /* between the floodlight masts, since the Jar Hall's roof hides the pitch itself */ jarHall: { at: [30, 15.5, -8], view: 'east' },
};
for (const id of Object.keys(ANCHOR)) { const r = el('ring', '', 'button'); r.type = 'button'; r.dataset.place = id; r.setAttribute('aria-label', W.names[id]); const n = el('rname'); n.textContent = W.names[id]; n.dataset.place = id;
  const bow = el('bow', `<svg viewBox="0 0 40 30"><path d="M20 15 4 5v20zM20 15l16-10v20z" fill="var(--child)" stroke="#1f2a44" stroke-width="2" stroke-linejoin="round"/><path d="M20 15l-5 14M20 15l5 14" stroke="var(--child)" stroke-width="4" stroke-linecap="round"/><circle cx="20" cy="15" r="4" fill="var(--child)" stroke="#1f2a44" stroke-width="2"/></svg>`);
  const tag = el('wtag'); tag.textContent = W.waiting; const done = el('found');
  RING[id] = { r, n, bow, tag, done, on: false, ...ANCHOR[id] }; r.addEventListener('click', () => onRing(id)); bow.addEventListener('click', () => { nudge(bow, 'wig'); snd.rustle(); }); tag.addEventListener('click', () => { nudge(tag, 'wig'); snd.rustle(); }); }
const setRings = (ids) => { for (const [id, R] of Object.entries(RING)) R.on = ids.includes(id); };

// the round picture of a place's person, beside the place
const PIC = el('pic', '<canvas width="192" height="192"></canvas>'); const PICCV = PIC.querySelector('canvas'); let picWho = null, picAt = null, picUntil = 0, picAction = '';
const showPic = (who, at, sec = 7, action = '') => { picWho = who; picAt = at; picUntil = performance.now() + sec * 1000; picAction = action; nudge(PIC, 'pop', 400); };
PIC.addEventListener('click', () => { nudge(PIC, 'wig'); snd.hello(); picAction = 'cheer'; setTimeout(() => { picAction = ''; }, 2500); });

// the Forecaster's tray carries the yellow button "Ask the Forecaster again"
const FCB = el('fcb', esc(W.fcB), 'button'); FCB.type = 'button'; FCB.hidden = true;
// the jars, close: a thin yellow ring on each, and a yellow plate on the floor
const JR = Array.from({ length: 10 }, (_, k) => { const r = el('ring jring', '', 'button'); r.type = 'button'; r.dataset.jar = k; r.setAttribute('aria-label', `Jar ${k + 1}`); r.addEventListener('click', () => onJar(k)); return r; });
const NONE = el('noneplate', esc(W.noneB), 'button'); NONE.type = 'button'; NONE.addEventListener('click', () => onJar(-1));
// the flash of lightning in the room, raindrops on the glass that run from the pointer, the strip of small pictures, and the earlier strips
const BOLT = el('boltcv', '', 'canvas'); const FLASH = el('flash'); const DROPS = el('drops', '', 'canvas'); const STRIP = el('strip'); STRIP.hidden = true; const OLD = el('old'); OLD.hidden = true;

// ---- the band --------------------------------------------------------------------------------------------------------------------------------
const CLOCK = document.createElement('div'); CLOCK.className = 'clockbox'; CLOCK.innerHTML = '<b>21:00</b><small></small>'; const dClock = CLOCK.querySelector('b'), dCount = CLOCK.querySelector('small');
CLOCK.addEventListener('click', () => { nudge(CLOCK, 'shake'); snd.tick(); }); CLOCK.addEventListener('pointerenter', () => nudge(CLOCK, 'lift', 300));
let sayParas = [W.s1a], sumLine = '', counter = '', buttons = [], resultEl = null;
function band() { const sumP = sumLine ? `<p class="sum">${esc(sumLine)}</p>` : ''; $('say').innerHTML = sayParas.filter(Boolean).map((p) => `<p>${esc(p)}</p>`).join('') + sumP;
  dCount.textContent = counter; dCount.hidden = !counter; const col = document.createElement('div'); col.className = buttons.length > 2 ? 'col three' : 'col'; col.append(...buttons);
  // the shared instruction pages' buttons ("Back", the dots, "Next", "Show me") stand in a row after the level's own buttons
  // (under them, in the same column, so that Florence's words keep their width)
  if (insEls.length) { const ins = document.createElement('div'); ins.className = 'insrow'; ins.append(...insEls); col.append(ins); }
  const tray = $('tray'); tray.className = 'tray'; tray.replaceChildren(...(resultEl ? [resultEl] : []), CLOCK, ...(buttons.length || insEls.length ? [col] : [])); }
let insEls = [];
const IO = { say: (ps) => say(...ps), tray: (els) => { insEls = els; band(); }, button: btn };
const say = (...ps) => { sayParas = ps; band(); };
const setButtons = (bs) => { buttons = bs; band(); };
// a yellow button; the newest one waits half a second before it can be pressed, so that nothing appears under a pointer that is pressing
const B = (label, fn, cls = 'sun') => { const b = btn(label, cls, () => { if (b.dataset.armed !== '1') return; fn(b); }); b.dataset.armed = '0'; setTimeout(() => { b.dataset.armed = '1'; }, 500 / SPEED); return b; };
$('flo').addEventListener('click', () => { nudge($('flo'), 'hop', 520); snd.hello(); }); $('flo').addEventListener('pointerenter', () => nudge($('flo'), 'lean', 420));
$('say').addEventListener('click', () => { nudge($('say'), 'lift', 300); snd.click(); });

// ---- the cameras: the two windows, the turn between them, the jars and the cuts -------------------------------------------------------------
let viewNow = 'east', camMode = 'window', canTurn = false, turnT = 1; const seen = new Set(['east']);
cams.set(cams.E0);
async function turn(to) { if (camMode !== 'window' || viewNow === to) return; camMode = 'turning'; const EAST = step === 'newguess' ? cams.E1 : cams.E0, a = to === 'east' ? cams.W0 : EAST, b = to === 'east' ? EAST : cams.W0; const d = 1.5;
  snd.whoosh(); const t0 = performance.now(); await until(() => { const k = Math.min(1, (performance.now() - t0) / (d * 1000 / SPEED)); cams.between(a, b, k); turnT = to === 'east' ? k : 1 - k; return k >= 1; });
  viewNow = to; seen.add(to); camMode = 'window'; turnT = to === 'east' ? 1 : 0; onTurned(); }
function turnButton() { return B(viewNow === 'east' ? W.toWest : W.toEast, () => { if (!canTurn || camMode !== 'window') return; snd.click(); turn(viewNow === 'east' ? 'west' : 'east').then(refreshButtons); }, 'sun turnb'); }
let onTurned = () => {};
async function glideTo(target, d = 1.5) { const from = { ...cams.now, eye: [...cams.now.eye] }; camMode = 'moving'; const t0 = performance.now();
  await until(() => { const k = Math.min(1, (performance.now() - t0) / (d * 1000 / SPEED)); cams.between(from, target, k); return k >= 1; }); }
// a short cut of 2 seconds to a low, close view of people, and back
async function cut(name, sec = 2, during) { const back = { ...cams.now, eye: [...cams.now.eye] }, mode = camMode; camMode = 'cut'; city.setAlive(false); cams.set(cams.CUTS[name]); if (during) during();
  await sleep(sec); cams.set(back); camMode = mode; city.setAlive(true); }

// ---- the state of the night ---------------------------------------------------------------------------------------------------------------------
let step = 'ask', part = 0, tryNo = 0; const asked = new Set(), tied = new Set(), found = new Set();
let waits = { trams: false, glasshouses: false, wheel: false, stadium: false }, engineOn = false, guessOn = false, newGuess = false;
let tryWaits = [], tryEngine = [], tryParts = [], darkNow = false, hospitalBattery = false, strips = [], curStrip = [];
const tries = [];
let tramRan = [];   // (backlog plan section 8.4) the parts of the night in which the trams charged: 21:00, any storm part they ran in, and 5:00
const hourNow = { h: 21, m: 0 };
const setClock = (h) => { const hh = ((Math.floor(h) % 24) + 24) % 24, mm = Math.min(59, Math.floor((h - Math.floor(h)) * 60 + 1e-6)); hourNow.h = hh; hourNow.m = mm; const txt = `${hh}:${String(mm).padStart(2, '0')}`; if (dClock.textContent !== txt) dClock.textContent = txt; };
let skyHour = 21, stormK = 0.35;
const setSky = (h, storm = stormK) => { skyHour = h; stormK = storm; city.setHour(((h % 24) + 24) % 24, { storm }); };
setSky(21, 0.35); setClock(21);

// the lights of the places, from what waits and whether the jars have run out
// whether a place is on: at first light a place is on once the child has brought it back; before that, a place that can wait is on unless it waits
// or the jars have run out, the homes are on unless the jars have run out, and the hospital is on the city's power unless it uses its own battery
const isOn = (id) => { if (step === 'dawn' || step === 'dawnrun') return !backOn.has(id); if (id === 'homes') return !darkNow; if (id === 'hospital') return !hospitalBattery; if (id === 'stadium') return part <= 1 && !waits.stadium && !darkNow; return !waits[id] && !darkNow; };
// (PC-1) a place that has just been asked to wait first sinks to a low light, still tagged "Waiting". It goes dark when the night goes on, in the wave of runPart. A place that is dark from an earlier part stays dark
const low = new Set(), LOW = 0.4, dimTo = (id, dark) => (isOn(id) ? 1 : low.has(id) && !darkNow ? LOW : dark);
function lights(now = false) {
  city.light('trams', dimTo('trams', 0.06), now); city.light('glasshouses', dimTo('glasshouses', 0.04), now); city.light('wheel', dimTo('wheel', 0.05), now); city.light('stadium', dimTo('stadium', 0), now);
  SC.setFloods(isOn('stadium') || low.has('stadium'));   // (proud plan round 2, item 1, part 5) the floodlight heads are dark while the stadium waits or is dark
  const homes = isOn('homes'); city.light('homes', homes ? 1 : 0.03, now); city.light('bakery', homes ? 0.7 : 0.05, now); city.light('school', homes ? 0.25 : 0.02, now); SC.setBay(homes ? 1 : 0);
  // in a dark part the whole city goes dark, the blocks of homes and workshops, the shops and the square's lamps too, all but the hospital (QUESTIONS.md)
  city.light('workshops', homes ? 1 : 0.04, now); city.light('shops', homes ? 1 : 0.05, now); city.light('square', homes ? 1 : 0.05, now);
  const hosp = isOn('hospital'); city.light('hospital', hosp ? 1 : 0.22, now); SC.setBattery(hosp ? 0 : 1);
  for (const [id, R] of Object.entries(RING)) R.waiting = (id in waits) && waits[id] && (id !== 'stadium' || part === 1);
}
// the beads of light: from the ridge while the wind blows, from the jars while they empty, and out to every place that is on
let windNow = 1;
function flows(run = false, use = 0) {
  city.flow('ridge', windNow > 0.5 ? 5 : 0); city.flow('jars', run && use > 0 && J > 0 ? clamp(use * 1.6, 2, 10) : run ? 0 : 1.2); city.flow('engine', engineOn && run ? 4 : 0, 'engine');
  const amt = run ? 3 : 1.6;
  city.flow('homes', isOn('homes') ? amt + 1 : 0); city.flow('hospital', isOn('hospital') ? amt : 0); city.flow('water', amt); city.flow('school', 0); city.flow('shops', darkNow ? 0 : 1);
  city.flow('trams', isOn('trams') ? amt : 0); city.flow('glasshouses', isOn('glasshouses') ? amt : 0); city.flow('wheel', isOn('wheel') ? amt : 0); city.flow('stadium', isOn('stadium') ? amt + 2 : 0); city.flow('square', darkNow ? 0 : 1);
  snd.tinkle(run ? 3 : 1);
}

// ---- lightning: far off from 23:00, lighting the whole room white for an instant, with thunder two seconds after -------------------------------
let nextBolt = Infinity;
// (proud plan item 6) every strike draws a forked bolt in the sky in screen pixels, a core 3 pixels wide in #eef2ff with a soft blue-white glow 14
// pixels wide, on the canvas BOLT behind the wall; while it shows, the wall of the Watch Room turns to a dark silhouette (the class "strike")
city.sky.screenBolt = true;
const bctx = BOLT.getContext('2d');
function drawBolt() { const w = view.clientWidth, h = view.clientHeight; if (BOLT.width !== w || BOLT.height !== h) { BOLT.width = w; BOLT.height = h; } bctx.clearRect(0, 0, w, h);
  const on = city.sky.striking && (camMode === 'window' || camMode === 'turning'); WALL.classList.toggle('strike', on); if (!on) return;
  const all = city.sky.boltPaths.map((p) => p.map((v) => proj([v.x, v.y, v.z]))), ok = (q) => q.every((pt) => pt[2] < 1);
  const line = (q) => { bctx.beginPath(); q.forEach((pt, i) => (i ? bctx.lineTo(pt[0], pt[1]) : bctx.moveTo(pt[0], pt[1]))); bctx.stroke(); };
  bctx.lineJoin = 'round'; bctx.lineCap = 'round';
  // (proud plan round 2, item 1, part 4) a bolt the child cannot miss: the main bolt has a core 5 pixels wide in white and a glow 22 pixels wide in
  // rgba(170, 195, 255, 0.8); its side forks have a core 3 pixels wide and a glow 12 pixels wide
  const main = all.slice(0, 1).filter(ok), forks = all.slice(1).filter(ok);
  const glow = (q, wd) => { bctx.save(); bctx.strokeStyle = 'rgba(170, 195, 255, 0.8)'; bctx.lineWidth = wd; bctx.shadowColor = 'rgba(190, 210, 255, 0.9)'; bctx.shadowBlur = 10; q.forEach(line); bctx.restore(); };
  glow(forks, 12); glow(main, 22);
  bctx.strokeStyle = '#ffffff'; bctx.lineWidth = 3; forks.forEach(line); bctx.lineWidth = 5; main.forEach(line); }
// (proud plan round 2, item 1, part 4) a strike seen from the east window comes down at [170, z] with z from -70 to 30, and from the west window at
// [-170, z] with z from -60 to 40, so that the bolt stands in the open sky beside the night ribbon's card and the gauge: its top must lie between 130
// and 370 pixels across, or between 910 and 1140, at 1280 wide (the same parts of the width at other sizes). z is chosen again up to ten times.
function boltPlace() { const east = viewNow !== 'west', w = view.clientWidth || 1280, f = w / 1280; let a = null;
  for (let n = 0; n < 11; n++) { a = east ? [170, -70 + Math.random() * 100] : [-170, -60 + Math.random() * 100]; const x = proj([a[0], 90, a[1]])[0];
    if ((x >= 130 * f && x <= 370 * f) || (x >= 910 * f && x <= 1140 * f)) break; }
  return a; }
function bolt(near = false) { city.flash(boltPlace()); FLASH.classList.remove('go'); void FLASH.offsetWidth; FLASH.classList.add('go'); if (near) FLASH.classList.add('near'); else FLASH.classList.remove('near'); snd.thunder(2); }
function stormLevel(k) { windNow = 0; city.setWind(0); city.setRain(k); city.setWet(1); snd.wind(0.6 + 0.4 * k); snd.rain(0.5 + 0.5 * k); }

// ---- step 1 and 2: asking the places which could wait ---------------------------------------------------------------------------------------------
const PERSON = { hospital: 'bao', homes: 'family', water: 'pump', trams: 'tilly', glasshouses: 'nell', wheel: 'wheel', stadium: 'dara' };
function onRing(id) {
  const R = RING[id]; if (!R.on || camMode !== 'window') { nudge(R.r, 'wig'); return; }
  if (step === 'ask' || step === 'part0') return askPlace(id);
  if (step === 'differences') return lookDiff(id);
  if (step === 'decide' || step === 'practice') return toggleWait(id);
  if (step === 'dawn') return bringBack(id);
}
function askPlace(id) {
  const R = RING[id]; decide(`asked ${id}`); showPic(PERSON[id], id); snd.hello();
  if (!asked.has(id)) { asked.add(id); if (N.WAITABLE.includes(id)) { tied.add(id); beep(660, 0.12, 'triangle', 0.07); nudge(R.bow, 'pop', 500); } }
  // (backlog plan section 8.2, page 3) the instruction stays under each reply; the night no longer begins by itself
  if (step === 'ask') { counter = W.asked(asked.size); say(W.ask[id], W.s1b); }
  else say(W.ask[id], W.part0);
}

async function beginNight() {
  step = 'part0'; busy(true); say(W.begin, W.part0); counter = ''; band(); canTurn = false; refreshButtons();
  nowPart = 0; drawRibbon(); flows(true, 0);
  await runClock(21, 23, 8); bright[0] = 'wind'; tramRan[0] = true; drawRibbon(); beep(520, 0.1);
  curStrip = [snapPic()]; tryParts = [{ end: 7, dark: false }]; curRows = [rowOf(0, {}, false, 7)];
  // 23:00: three seconds in, lightning strikes far off, every light flickers, a cut to the family at their window, and the night stops
  part = 1; nowPart = 1; drawRibbon(); setRings([]); counter = '';
  setSky(23, 0.75); stormLevel(0.8); city.setTurbineGlow(0); SC.feather(0);
  await runClock(23, 23, 3);   // (the review's repair) the clock stands at 23:00 while the storm begins, and goes on from there when the part runs, so that it never goes back
  bolt(true); flicker();
  await cut('family', 2, () => { SC.setBay(0.15); setTimeout(() => SC.setBay(1), 260); setTimeout(() => SC.setBay(0.3), 520); setTimeout(() => SC.setBay(1), 700); });
  // the real night: the wind has grown into a storm, and the turbines have stopped with their blades edge-on
  turbinesStop(); busy(false);
  // (backlog plan section 8.2, point 7) the flicker's words are two pages, shown after the cut: page 5 (Next), then page 6, which stays as a line
  // under Florence's replies for the whole hunt
  step = 'flicker'; refreshButtons(); await pages([{ say: [W.flick1] }], { ...IO, last: INS.next }); say(W.flick2);
  step = 'differences'; counter = W.diffs(0); setRings(['turbines', 'hospital', 'homes', 'stadium', 'glasshouses', 'jarHall']); canTurn = true; nextBolt = performance.now() + 6000; refreshButtons(); band();
}
function flicker() { const was = U.uLit.value.slice(); for (let i = 0; i < was.length; i++) U.uLit.value[i] = 0.12; setTimeout(() => { for (let i = 0; i < was.length; i++) U.uLit.value[i] = was[i] * 0.6; }, 160); setTimeout(() => { for (let i = 0; i < was.length; i++) U.uLit.value[i] = 0.15; }, 300); setTimeout(() => { for (let i = 0; i < was.length; i++) U.uLit.value[i] = was[i]; }, 460); snd.lightsOut(); }
let featherK = 0, featherWant = 0;
function turbinesStop() { featherWant = 1; city.setWind(0); for (const t of city.turbines) t.speed(0); snd.whoosh(); }
async function runClock(from, to, sec) { const t0 = performance.now(), d = sec * 1000 / SPEED; await until(() => { const k = Math.min(1, (performance.now() - t0) / d); const h = from + (to - from) * k; setClock(h); setSky(h, stormK); return k >= 1; }); }

// ---- step 3: finding what is different -------------------------------------------------------------------------------------------------------
function toggleGuess() { guessOn = !guessOn; decide(guessOn ? 'showed the guess' : 'hid the guess'); snd.rustle(); applyGuess(); refreshButtons(); }
function applyGuess() { const p = part; const mark = pale[p] || 'wind'; SC.setGuess(guessOn, { spin: mark === 'none' ? 0 : mark === 'unsure' ? 0.5 : 1, unsure: mark === 'unsure' ? 1 : 0 }); F_look(); }
function lookDiff(id) {
  if (found.has(id)) return;
  const hunt = (...ps) => say(...ps, ...(found.size < 2 ? [W.flick2] : []));
  if (id === 'turbines') { found.add(id); decide('found the turbines'); bright[1] = 'none'; drawRibbon(); beep(660, 0.12, 'triangle', 0.07); hunt(W.turbines); }
  else if (id === 'stadium') { found.add(id); decide('found the stadium'); beep(660, 0.12, 'triangle', 0.07); showPic('dara', 'stadium', 9); hunt(W.stadium, W.dara); }
  else { decide(`looked at ${id}, the same`); beep(330, 0.08); hunt(W.same[id] + W.sameEnd); return; }
  RING[id].found = true; counter = W.diffs(found.size); band();
  // (section 8.2, point 8) after the second difference the reply stays and a "Next" appears; then page 7, "Ask the Forecaster again"
  if (found.size === 2) { { const q = proj(RING[id].at), r = view.getBoundingClientRect(); award(DISCOVERIES, 'blackout.differences', { at: [r.left + q[0], r.top + q[1]] }); }
    step = 'found'; setRings([]); canTurn = false; refreshButtons();
    hold(sayParas.slice(), IO).then(() => { step = 'newguess'; canTurn = true; say(W.askAgain); FCB.hidden = false; refreshButtons();
      // in the east window the eye steps back from the glass, so that the Forecaster's cart comes into the picture
      if (viewNow === 'east' && camMode === 'window') glideTo(cams.E1, 1.2).then(() => { camMode = 'window'; refreshButtons(); }); }); }
}
function F_look() { if (guessOn) SC.F.eyeOn(1.2); else SC.F.eyeOn(0.8); }

// ---- step 4: a new guess -----------------------------------------------------------------------------------------------------------------
FCB.addEventListener('click', async () => { if (step !== 'newguess' || camMode !== 'window' || FCB.dataset.busy) return; FCB.dataset.busy = '1'; moveOn('asked the Forecaster again'); busy(true);
  snd.tick(); SC.F.print(1.2, 1.6); SC.F.poke(); FCB.classList.add('off'); await sleep(0.8);
  for (const [i, v] of [[1, 'none'], [2, 'none'], [3, 'unsure'], [4, 'wind']]) { pale[i] = v; drawRibbon(); snd.tick(); await sleep(0.35); }
  newGuess = true; FCB.hidden = true; applyGuess(); await sleep(0.6); await glideTo(cams.E0, 1.2); camMode = 'window'; busy(false);
  // (section 8.2, point 9) the new guess is its own page first; then the deciding step as before
  step = 'guesspage'; refreshButtons(); await hold([W.newGuess], IO); decideStep(W.newGuess); });

// ---- step 5: what waits -----------------------------------------------------------------------------------------------------------------------
// Florence's words while the child decides: the step's own sentence first, then how to decide, or the warning when the jars would run out
let lead = '';
function decideStep(first) { step = 'decide'; lead = first; const ids = ['trams', 'glasshouses', 'wheel'].concat(part === 1 ? ['stadium'] : []); setRings(ids); canTurn = true; counter = ''; updateSum(); refreshButtons(); }
function toggleWait(id) { if (!(id in waits)) return; waits[id] = !waits[id]; decide(`${id} ${waits[id] ? 'waits' : 'comes back'} at ${N.hourText(N.HOURS[part])}`); if (step === 'decide') { if (waits[id]) low.add(id); else low.delete(id); }
  if (waits[id]) { snd.lightsOut(); nudge(RING[id].tag, 'pop', 400); } else { snd.lightOn(); } beep(waits[id] ? 440 : 620, 0.1); lights(); flows(); updateSum(); }
function updateSum() { if (step === 'practice') { const use = pracUse(); sumLine = W.sum(J, use); say(W.pr2, use > J ? W.runOut : null); return; }
  const use = N.netUse(part, waits, engineOn); sumLine = W.sum(J, use); say(lead, use > J ? W.runOut : W.decide); }
ENG.addEventListener('click', () => { if ((step !== 'decide' && step !== 'practice') || camMode !== 'window') { nudge(ENG, 'wig'); snd.click(); return; } engineOn = !engineOn; decide(engineOn ? 'started the Old Engine' : 'stopped the Old Engine');
  if (engineOn) { snd.cough(); city.engine.cough(); city.setEngine(0.5); } else { snd.engine(false); city.setEngine(0); snd.lightsOut(); } drawEngine(); updateSum(true); });
function drawEngine() { ENG.textContent = engineOn ? W.engStop : W.engStart; ENG.classList.toggle('off', (step !== 'decide' && step !== 'practice') || camMode !== 'window'); }

// ---- step 6: a part runs --------------------------------------------------------------------------------------------------------------------
let cutting = null;
// (PC-1) the places that are to wait go dark one after another, outwards from the harbour end of the city to the hills, half a second apart, each with a low thud. The wave asks how far along each place is,
// so the places are given evenly spaced points in their order from the harbour. Then one second in which only the rain is heard. The hospital and every place that stays on are never touched
const SEAWARD = ['glasshouses', 'stadium', 'trams', 'wheel'];
let onlyRain = false; const hum = () => snd.hum(0.25 + 0.75 * U.uLit.value.reduce((a, b) => a + b, 0) / U.uLit.value.length * Math.max(0.3, U.uLampK.value));   // the city's own sum (city.js)
async function goDark() { const going = SEAWARD.filter((id) => low.has(id)), sec = going.length * 0.5;
  if (going.length) { tellMusic({ dip: 0, sec }); await wave({ from: [0, 0, 0], things: going.map((id, k) => ({ at: [k + 1, 0, 0], on: () => { low.delete(id); lights(); flows(); nudge(RING[id].tag, 'pop', 400); } })), sec, notes: false, out: true }); }
  const long = going.length ? 1 : 0.4; onlyRain = true; snd.hum(0); snd.wind(0); snd.tinkle(0); await breath({ sec: long, music: !going.length }); onlyRain = false; hum(); snd.wind(0.6 + 0.4 * stormK); if (going.length) tellMusic({ rise: 1 }); }
async function runPart() {
  if (step !== 'decide') return; moveOn(`let the night go on at ${N.hourText(N.HOURS[part])}`); step = 'run'; busy(true); setRings([]); canTurn = false; guessOn = false; applyGuess(); refreshButtons();
  const i = part, w = { ...waits }, e = engineOn, R = N.runPart(i, J, w, e), dur = (tryNo ? 4 : 8), start = J;
  tryWaits[i] = w; tryEngine[i] = e; sumLine = '';
  say(W.storm(R.use) + (e ? ' ' + W.engineRun : '')); await goDark(); flows(true, R.use); snd.jarTone(J / 10);
  if (e) { city.setEngine(1); snd.engine(true); city.flow('engine', 5, 'engine'); }
  const h0 = N.HOURS[i], t0 = performance.now(), d = dur * 1000 / SPEED; let wentDark = false, cutDone = false;
  await until(() => { const k = Math.min(1, (performance.now() - t0) / d); const h = h0 + 2 * k; setClock(h); setSky(h, stormK);
    // the jars fall steadily; in a dark part they reach the bottom half-way and the homes go dark with a falling sigh
    const v = R.dark ? Math.max(0, start - start * Math.min(1, k * 2)) : start - R.use * k; city.setJars(clamp(v, 0, 10)); snd.jarTone(clamp(v, 0, 10) / 10);
    // (the cut to Nurse Bao at the hospital's door comes half a second after the homes go dark, while the part goes on)
    if (R.dark && k >= 0.5 && !wentDark) { wentDark = true; darkNow = true; hospitalBattery = true; lights(); flows(true, 0); snd.lightsOut(); say(W.dark + (e ? ' ' + W.engineRun : ''));
      setTimeout(() => { if (cutDone) return; cutDone = true; cutting = cut('bao', tryNo ? 1.2 : 2, () => { SC.BAO.pose('hold').smile(3); }).then(() => SC.BAO.pose('stand')); }, 500 / SPEED); }
    return k >= 1; });
  await cutting; cutting = null;
  setJ(R.end, false); snd.jarTone(null); snd.tinkle(0); if (e) { city.setEngine(0.15); snd.engine(false); }
  tryParts[i] = { end: R.end, dark: R.dark }; tramRan[i] = !!R.ran.trams; bright[i] = 'none'; nowPart = i + 1; drawRibbon(); curStrip[i] = snapPic(); curRows[i] = rowOf(i, w, R.dark, R.end); beep(392 * Math.pow(2, J / 10), 0.12, 'triangle', 0.05);
  busy(false); const placeWaited = N.WAITABLE.some((k) => w[k]) || (i === 1 && !!w.stadium), then = i === 1 ? gaugeStep() : i === 2 ? notYetStep() : dawnStep();
  responded(placeWaited, e, R.dark); return then;
}
// blackout.response (game/PART-2-PLAN.md section 3): the first time a part of the night, or the practice part, ends with the homes lit after the child
// asked a place to wait or started the Old Engine for that part; it is shown at the line that says how many jars are left, or at Florence's sentence
function responded(waited, engine, dark) { if (dark || !(waited || engine)) return; award(DISCOVERIES, 'blackout.response', { at: $('say').querySelector('.sum') || $('say').querySelector('p') || $('say') }); }
// at the start of the next part the jars are as they are, and a place that was dark comes back unless the jars run out again
function nextPart() { part++; darkNow = false; hospitalBattery = false; lights(); flows(); }

// ---- step 7: the stuck gauge ------------------------------------------------------------------------------------------------------------------
let gaugeArmed = false;
// (section 8.2, point 11) the gauge's five sentences are three pages: two with "Next", and the third stays until the gauge's ring is pressed
async function gaugeStep() { nextPart(); step = 'gaugepages'; canTurn = false; refreshButtons(); bolt(true); gaugeStuck = true; drawGauge();
  await pages([{ say: [W.gauge1] }, { say: [W.gauge2] }], { ...IO, last: INS.next });
  step = 'gauge'; say(W.gauge3); gaugeArmed = true; canTurn = true; refreshButtons(); }
GRING.addEventListener('click', async () => { if (step !== 'gauge' || !gaugeArmed || camMode !== 'window') return; gaugeArmed = false; moveOn('look at the jars'); busy(true);
  canTurn = false; refreshButtons(); say(W.gauge3); if (viewNow === 'west') await turn('east'); city.showLines(false); /* (proud plan item 8) nothing lies across the jars in the close view */ await glideTo(cams.JARS, 1.5); camMode = 'jars'; step = 'jars'; busy(false); say(W.jarsAsk); });
async function onJar(k) { if (step !== 'jars') return; const right = J === 0 ? k === -1 : k === J - 1; decide(`clicked jar ${k + 1}${right ? ' (right)' : ''}`);
  if (k >= 0) { city.jars[k].poke(); snd.chime(city.jars[k].fill); }
  if (!right) { beep(300, 0.1); say(W.wrongJar, W.jarsAsk); return; }
  step = 'mend'; busy(true); beep(660, 0.12, 'triangle', 0.07); city.showLines(true); await glideTo(cams.E0, 1.5); camMode = 'window'; viewNow = 'east';
  glassTap(); gaugeStuck = false; drawGauge(); busy(false); decideStep(W.mended(J)); }
function glassTap() { nudge(GAUGE, 'tap', 600); snd.plink(); setTimeout(() => snd.click(), 120); }

// ---- step 8: not yet ----------------------------------------------------------------------------------------------------------------------
function notYetStep() { nextPart(); guessOn = true; applyGuess(); decideStep(W.notYet(J)); }

// ---- step 9: first light ----------------------------------------------------------------------------------------------------------------------
let backOn = new Set();
// (PC-2) each place the child brings back plays the next note of one scale and throws a few sparks from its roof; the last is followed by a wave through every lit window of the city and a large chord
// (2.19) the music of the dawn begins low, and each place that comes back adds one part to it: the pulse, the shaker, the full piece, the bright piece. With fewer than four places the last one still reaches the bright piece
// (the review's repair) the sparks of a place that is brought back: each is between 11 and 14 pixels on the screen, at a near roof and a far one alike, they face the child, because a deep block shows its sides at the edge of the picture and looks twice as large, and they start beside the bow, never on it
const SPN = 72, spM = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 0.02), new THREE.MeshBasicMaterial({ color: '#ffffff', toneMapped: false }), SPN), spLive = new Array(SPN).fill(null), spO = new THREE.Object3D(), spC = new THREE.Color(), spR = new THREE.Vector3(), spU = new THREE.Vector3(); let spNext = 0;
spM.frustumCulled = false; spM.visible = false; spM.raycast = () => {}; spM.name = 'roof-sparks'; spO.scale.setScalar(0); spO.updateMatrix(); for (let i = 0; i < SPN; i++) { spM.setMatrixAt(i, spO.matrix); spM.setColorAt(i, spC.set('#ffffff')); } s.scene.add(spM);
function roofSparks(at) { const n = reduced() ? 4 : 24; for (let i = 0; i < n; i++) { const a = (i + Math.random() * 0.6) / n * Math.PI * 2; spLive[spNext] = { at, a, px: 11 + Math.random() * 3, near: 28 + Math.random() * 10, far: reduced() ? 34 : 60 + Math.random() * 55, age: -(i % 3) * 0.16, life: 0.55 + Math.random() * 0.3, spin: Math.random() * 6 }; spM.setColorAt(spNext, spC.set([COL, '#fff3d6', '#ffffff'][i % 3])); spNext = (spNext + 1) % SPN; } spM.instanceColor.needsUpdate = true; spM.visible = true; }
function tickSparks(dt) { if (!spM.visible) return; let any = false; spR.setFromMatrixColumn(cam.matrixWorld, 0); spU.setFromMatrixColumn(cam.matrixWorld, 1);
  for (let i = 0; i < SPN; i++) { const p = spLive[i]; if (!p) continue; any = true; p.age += dt * SPEED; const k = p.age / p.life; if (k >= 1) spLive[i] = null; const P = pixelsAt(cam, p.at, view), r = (p.near + (p.far - p.near) * (1 - (1 - Math.max(0, k)) ** 2)) / P, on = k > 0 && k < 1; spO.position.set(...p.at).addScaledVector(spR, Math.cos(p.a) * r).addScaledVector(spU, Math.sin(p.a) * r - 30 * k * k / P); spO.quaternion.copy(cam.quaternion); spO.rotateZ(p.spin + k * 3); spO.scale.setScalar(on ? p.px / P : 0); spO.updateMatrix(); spM.setMatrixAt(i, spO.matrix); }
  spM.instanceMatrix.needsUpdate = true; if (!any) spM.visible = false; }
const LIT = [...new Set(DISTRICTS)]; let backSteps = 0, backScale = null, dawnAt = 0;
const DAWN = [() => layer('pulse', true), () => layer('shaker', true), () => mood('full'), () => brightMusic()];
function dawnMusic(k) { const to = Math.ceil(k * DAWN.length - 1e-6); while (dawnAt < to) DAWN[dawnAt++](); }
const placeOf = { homes: 'lanternStreet', square: 'canalSquare', shops: 'neonRowEast', trams: 'tramDepot', water: 'waterTower', wheel: 'bigWheel', workshops: 'lanternQuarter', ridge: 'windyRidge', terraces: 'sunTerraces' };
const spotOf = (d) => { if (ANCHOR[d]) return ANCHOR[d].at; const p = PLACES[placeOf[d] || d]; return p ? [p.x, 6, p.z] : [0, 6, 0]; };
async function allAlight(id) { await wave({ from: ANCHOR[id].at, sec: 1.6, size: 'l', things: LIT.map((d, i) => ({ at: spotOf(d), on: () => { U.uLit.value[i] = Math.max(U.uLit.value[i], 1.6); } })) }); }
async function dawnStep() {
  // what is waiting or dark when the storm ends: the places that waited in the 3:00 part, or everything if the jars ran out in it
  const last = tryParts[3] || { dark: false }; backOn = new Set();
  for (const k of ['trams', 'glasshouses', 'wheel']) if (waits[k] || last.dark) backOn.add(k);
  if (last.dark) { backOn.add('homes'); backOn.add('hospital'); }
  low.clear(); backSteps = backOn.size; backScale = scale({ steps: Math.max(1, backSteps) }); dawnAt = 0; mood('low'); layer('pulse', false); layer('shaker', false);
  part = 4; darkNow = false; hospitalBattery = false; step = 'dawnrun'; lights(); flows(); busy(true); canTurn = false; refreshButtons(); nowPart = 4; drawRibbon();
  // the rain thins, the sky turns grey and then rose behind the ridge, and the turbines turn their blades to the wind and start, one at a time
  const t0 = performance.now(), d = (tryNo ? 3 : 6) * 1000 / SPEED; let started = 0; featherWant = 0;
  say(W.dawn); snd.rain(0.3); snd.wind(0.5);
  await until(() => { const k = Math.min(1, (performance.now() - t0) / d); const h = 5 + 0.75 * k; setClock(h); setSky(h, 0.75 - 0.6 * k); city.setRain(0.8 - 0.65 * k);
    const n = Math.floor(k * 6.99); while (started < n) { const tb = city.turbines[started]; tb.speed(0.85); tb.poke(); snd.whoosh(); started++; } city.setTurbineGlow(k); return k >= 1; });
  windNow = 1; city.setWind(0.85); city.flow('ridge', 7); bright[4] = 'wind'; drawRibbon(); snd.wind(0.35); busy(false);
  // every place that is waiting or dark carries a yellow ring; the child clicks them in any order. The engine is stopped at first light (QUESTIONS.md)
  if (engineOn) { engineOn = false; city.setEngine(0); snd.engine(false); drawEngine(); }
  waits.stadium = false; lights(); flows(); step = 'dawn'; setRings([...backOn]); canTurn = true; refreshButtons();
  if (!backOn.size) return firstTram();
  clearSky();
}
// (PROUD-PLAN round 2, item 9 = round 1, item 13) while the child brings the places back, the storm's strength falls smoothly from 0.15 to 0 over 4
// seconds and the rain stops; the roofs stay wet and shine. When the last place is lit (firstTram) the sky is the city's ordinary clear look for 6:00
let clearN = 0;
async function clearSky() { const me = ++clearN, s0 = stormK, h0 = skyHour, t0 = performance.now(), d = 4 * 1000 / SPEED; city.setWet(1);
  await until(() => { if (me !== clearN) return true; const k = Math.min(1, (performance.now() - t0) / d), e = k * k * (3 - 2 * k);
    setSky(h0 + (6 - h0) * e, s0 * (1 - e)); city.setRain(0.15 * (1 - e)); snd.rain(0.3 * (1 - e)); return k >= 1; }); }
function bringBack(id) { if (!backOn.has(id)) return; backOn.delete(id); decide(`brought back ${id}`); snd.lightOn(); backScale.next(); const at = ANCHOR[id].at; roofSparks(at); dawnMusic((backSteps - backOn.size) / backSteps);
  if (id in waits) waits[id] = false; lights(); flows(); RING[id].on = false; showPic(PERSON[id], id, 4, 'cheer'); setRings([...backOn]);
  if (!backOn.size) { step = 'tram'; after(0.5, () => allAlight(id).then(() => after(0.6, firstTram))); } }
// the trams charged in 21:00, in each storm part in which they ran, and at 5:00
async function firstTram() {
  step = 'tram'; busy(true); canTurn = false; refreshButtons(); backOn = new Set(); lights(); flows(); if (!backSteps) dawnMusic(1);
  const Nn = N.night(tryWaits, tryEngine), onTime = Nn.tramHour === 6;
  clearN++; setClock(onTime ? 6 : 7); SC.setTram(onTime); city.stopClock.set(onTime ? 6 : 7, 0); setSky(6, 0); city.setRain(0); city.setWet(1); snd.rain(0);   // PROUD-PLAN round 2, item 9: clear at 6:00, roofs still wet (it was storm 0.15, rain 0.1)
  await cut('tilly', tryNo ? 1.2 : 2, () => { SC.tilly.pose(onTime ? 'stand' : 'arms').smile(onTime ? 3 : 0); if (onTime) { SC.tilly.wave(2); city.runners[0].t.ring(); snd.bell(); } });
  tramRan[4] = true; curStrip[4] = snapPic(); curRows[4] = rowOf(4, {}, false, J); busy(false); resultStep(Nn);
}

// ---- step 10 and 11: the strip of small pictures, the result, and keep or try again ------------------------------------------------------------
const MARK = { g: '✓', f: '–', p: '✕' }, MNAME = { g: 'good', f: 'some', p: 'not good' };
function snapPic() { const cv = document.createElement('canvas'); cv.width = 384; cv.height = 216; SC.snapshot(cv); try { return cv.toDataURL('image/jpeg', 0.78); } catch (e) { return ''; } }
// each small picture is the city at the end of its part, with that hour in figures beneath (the last one at first light, when the first tram leaves)
const ENDS = [23, 1, 3, 5, 6];
// (proud plan item 11) under each small picture, below its hour, one row: the tram, the glasshouse, the Big Wheel and the stadium, drawn as the
// debrief board draws them (levels/6-closing/debrief-pc.js), in the child's colour when on in that part, grey with the small ribbon bow when it
// waited, dark blue when it went dark because the jars ran out; then the number of jars at the end of that part. The stadium shows only in the part
// that starts at 23:00, the only part in which it can wait. A second try's small strip at the edge shows the same row, smaller.
const ICON = { trams: '<rect x="-26" y="-16" width="52" height="30" rx="8"/><rect x="-18" y="-10" width="14" height="10" rx="2" fill="#1f2a44" fill-opacity=".35"/><rect x="4" y="-10" width="14" height="10" rx="2" fill="#1f2a44" fill-opacity=".35"/><circle cx="-14" cy="18" r="5" fill="#1f2a44"/><circle cx="14" cy="18" r="5" fill="#1f2a44"/>',
  glasshouses: '<path d="M-28 20V-2L0-22L28-2V20z"/><path d="M-14 20V-8M0 20V-20M14 20V-8" stroke="#1f2a44" stroke-opacity=".35" stroke-width="3"/>',
  wheel: '<circle r="22" fill="none" stroke-width="7"/><path d="M0-22V22M-22 0H22M-15-15L15 15M15-15L-15 15" stroke-width="3"/>',
  stadium: '<path d="M-30 20L-26-2H26L30 20z"/><rect x="-24" y="-30" width="5" height="30" fill="#1f2a44"/><rect x="19" y="-30" width="5" height="30" fill="#1f2a44"/><rect x="-28" y="-34" width="13" height="7" rx="2"/><rect x="15" y="-34" width="13" height="7" rx="2"/>' };
const ROW_COL = { on: 'var(--child)', wait: '#8f97a8', dark: '#1f2a44' };
const ROW_BOW = '<svg class="rbow" viewBox="0 0 40 30" aria-hidden="true"><path d="M20 15 4 5v20zM20 15l16-10v20z" fill="var(--child)" stroke="#1f2a44" stroke-width="3" stroke-linejoin="round"/><circle cx="20" cy="15" r="4" fill="var(--child)" stroke="#1f2a44" stroke-width="3"/></svg>';
// the row of one part: i is the part (0 is 21:00 to 23:00 ... 4 is first light), w what waited in it, dark whether the jars ran out in it
const rowOf = (i, w = {}, dark = false, jars = 0) => { const places = {}; for (const k of ['trams', 'glasshouses', 'wheel', 'stadium']) { if (k === 'stadium' && i !== 1) continue; places[k] = w[k] ? 'wait' : dark ? 'dark' : 'on'; } return { places, jars }; };
const rowHtml = (row) => (!row ? '' : `<div class="nrow">${Object.entries(row.places).map(([k, st]) => `<span class="ri ${st}">${st === 'wait' ? ROW_BOW : ''}<svg viewBox="-36 -40 72 72" aria-label="${esc(W.names[k])}: ${st}"><g fill="${ROW_COL[st]}" stroke="${ROW_COL[st]}">${ICON[k]}</g></svg></span>`).join('')}<span class="njl">${row.jars > 0 ? `<b class="nj">${row.jars}</b>` : ''}${esc(W.jarsLeft(row.jars))}</span></div>`);
function stripHtml(pics, small = false, tram = 6, rows = []) { return pics.map((src, i) => `<figure class="${small ? 'sm' : ''}"><img alt="The city at ${esc(N.hourText(i === 4 ? tram : ENDS[i]))}" src="${src}"><figcaption>${esc(N.hourText(i === 4 ? tram : ENDS[i]))}</figcaption>${rowHtml(rows[i])}</figure>`).join(''); }
let curRows = [], stripRows = [];
let lastN = null;
async function resultStep(Nn) {
  step = 'result'; lastN = Nn; setRings([]); canTurn = false; sumLine = ''; counter = '';
  // (section 8.2, point 13) W.strip is a plain caption above the strip; Florence's words arrive once, after the rows, and stay
  STRIP.innerHTML = `<p class="scap">${esc(W.strip)}</p>` + stripHtml(curStrip, false, Nn.tramHour, curRows); STRIP.hidden = false; nudge(STRIP, 'drop', 900); chime(); say(); refreshButtons();
  STRIP.querySelectorAll('figure').forEach((f) => f.addEventListener('click', () => { nudge(f, 'lift', 300); snd.click(); }));
  const rows = N.rows(Nn); const paper = document.createElement('div'); paper.className = 'paper';
  paper.innerHTML = rows.map((r, i) => `<div class="res" style="--i:${i}"><span>${esc(r.text)}</span><i class="mark ${r.mark}" aria-label="${MNAME[r.mark]}">${MARK[r.mark]}</i></div>`).join('');
  // proud test round 1 (timing on a slow machine): the evidence comes first. The result rows wait for the five small pictures to be decoded and
  // for the strip's drop to end, as well as for the usual 1.6 seconds; Florence's last words wait for the rows to have arrived.
  const pics = [...STRIP.querySelectorAll('img')].map((im) => (im.decode ? im.decode().catch(() => {}) : Promise.resolve()));
  await Promise.all([sleep(1.6), animsDone(STRIP), ...pics]); resultEl = paper; band(); speakable(paper);
  const people = []; if (Nn.lampsWaitedAll) people.push(W.nell); if (Nn.stadiumWaited) people.push(W.daraAfter);
  // (14 Dec 2026, E) the plan counts as changed when any place was asked to wait or the Old Engine was started in any part of this night; this is read
  // from what the night already records (tryWaits, tryEngine), and nothing new is stored
  const changed = tryWaits.some((w) => w && Object.values(w).some(Boolean)) || tryEngine.some(Boolean);
  await animsDone(paper); say(...people, changed ? W.last : W.lastKept);
  const t = { waits: tryWaits.slice(1, 4).map((w) => ({ ...w })), engine: tryEngine.slice(1, 4).map(Boolean), jars: Nn.jars, dark: Nn.dark.map((i) => N.HOURS[i]), tram: Nn.tramHour, engineParts: Nn.engineParts, pics: curStrip.slice() };
  tries.push(t); writeRec((r) => { r.night = { ...(r.night || {}), tries: tries.map(slim) }; });
  if (Nn.dark.length === 0 && Nn.engineParts === 0) brightMusic();   // (MU-c) the best night: no part dark, and the Old Engine never needed
  if (Nn.dark.length === 0 && Nn.engineParts === 0) award(DISCOVERIES, 'blackout.night', { at: STRIP });
  await sleep(0.6); step = 'choose'; paper.classList.add('done'); setButtons([B(W.tryB, tryAgain), B(W.keepB, keepNight)]);
}
const slim = (t) => ({ waits: t.waits, engine: t.engine, jars: t.jars, dark: t.dark, tram: t.tram, engineParts: t.engineParts, pics: t.pics });
async function tryAgain() {
  if (step !== 'choose') return; step = 'again'; decide('try the night again'); busy(true); resultEl = null; setButtons([]);
  // the strip goes small to the edge and stays on show; the night starts again at 23:00 with the ribbons tied and the differences found
  strips.push(curStrip.slice()); stripRows.push(curRows.slice()); STRIP.hidden = true; const oldRows = stripRows.slice(-2);
  OLD.innerHTML = strips.slice(-2).map((p, k) => `<div class="oldrow">${stripHtml(p, true, 6, oldRows[k])}</div>`).join(''); OLD.hidden = false;
  OLD.querySelectorAll('.oldrow').forEach((r) => r.addEventListener('click', () => { nudge(r, 'lift', 300); snd.click(); }));
  // (section 8.5) a part that went dark last time carries a small plain mark on its card
  const lastDark = (tries[tries.length - 1] || { dark: [] }).dark; ribParts.forEach((p, i) => { let m = p.querySelector('.dl'); const on = lastDark.includes(N.HOURS[i]);
    if (on && !m) { m = document.createElement('i'); m.className = 'dl'; m.title = W.darkLast; m.setAttribute('aria-label', W.darkLast); p.append(m); } else if (!on && m) m.remove(); });
  tramRan = [tramRan[0]];
  tryNo++; part = 1; nowPart = 1; for (let i = 2; i < 5; i++) bright[i] = null; drawRibbon();
  waits = { trams: false, glasshouses: false, wheel: false, stadium: false }; engineOn = false; city.setEngine(0); darkNow = false; hospitalBattery = false; tryWaits = []; tryEngine = []; tryParts = [tryParts[0]]; curStrip = [curStrip[0]]; curRows = [curRows[0]];
  setJ(N.START, true); featherWant = 1; city.setWind(0); for (const t of city.turbines) t.speed(0); city.setTurbineGlow(0); city.flow('ridge', 0); windNow = 0;
  setSky(23, 0.75); stormLevel(0.8); setClock(23); lights(true); flows(); drawEngine(); busy(false);
  decideStep(W.newGuess);
}
function keepNight() {
  if (step !== 'choose') return; step = 'end'; decide('keep this night'); jingle(); const t = tries[tries.length - 1], kept = tries.length - 1;
  const waited = []; for (const k of ['trams', 'glasshouses', 'wheel', 'stadium']) if (t.waits.some((w) => w && w[k])) waited.push(k);
  writeRec((r) => { r.night = { tries: tries.map(slim), kept, waits: t.waits, engine: t.engine, ranOut: t.dark.length > 0, dark: t.dark, tramOnTime: t.tram === 6, tram: t.tram, engineUsed: t.engineParts > 0, waited, strip: t.pics };
    const d = Array.isArray(r.done) ? r.done : []; if (!d.includes(LEVEL)) d.push(LEVEL); r.done = d; });
  try { if (FRAMED) window.parent.postMessage({ powerCity: 'end', part: PART, level: LEVEL }, '*'); } catch (e) { /* played by itself */ }
  setButtons([]); setTimeout(() => setButtons([B(NEXT || W.mapB, () => { moveOn('back to the city map'); try { if (FRAMED) window.parent.postMessage({ powerCity: 'next', part: PART, level: LEVEL }, '*'); else location.reload(); } catch (e) { location.reload(); } })]), 700);
}

// ---- the opening pages, the practice and the aim (backlog plan sections 8.2 and 8.3; shared instruction pages, concepts/instruct/) -------------
// Words change only when the child presses "Next" or does what the words asked; the night never begins by itself.
const tryMark = (els, on) => { for (const e of els) { if (on) e.dataset.instructTry = ''; else delete e.dataset.instructTry; } };
async function intro() {
  const ringEls = () => Object.values(RING).map((R) => R.r);
  await pages([
    { say: [W.p1], show: () => point(RIB), hide: () => point(null) },
    { say: [W.p2] },
    // page 3 (do): ask the places; "Next" appears once the three places that can wait have been asked, and the child may go on asking
    { say: [W.s1b], show: () => { counter = W.asked(asked.size); band(); tryMark(ringEls(), true); }, hide: () => tryMark(ringEls(), false),
      tryIt: { ready: () => tied.size === 3, showMe: async () => { const id = N.WAITABLE.find((k) => !asked.has(k)); if (!id) return; if (RING[id].view !== viewNow) await turn(RING[id].view); refreshButtons();
        await ghost([{ at: () => { const b = RING[id].r.getBoundingClientRect(); return { x: b.left + b.width / 2, y: b.top + b.height / 2 }; }, press: true, then: () => askPlace(id) }]); } } },
  ], { ...IO, last: INS.next });
  await practice(); await aim(); beginNight(); }
// the practice: one part of a pretend night with no wind, the jars at 3 and the city wanting 5; nothing from it is kept
const pracUse = () => N.NEVER + N.WAITABLE.filter((k) => !waits[k]).length - (engineOn ? N.ENGINE : 0);
const pracEls = () => [...N.WAITABLE.map((k) => RING[k].r), ENG];
// the names of the places that waited, as the level already names them (NEW-WORDS.md: the writer may give them as they sit inside a sentence)
const placeList = (ks) => { const n = ks.map((k) => W.inNames[k]); return n.length < 2 ? n.join('') : `${n.slice(0, -1).join(', ')} and ${n[n.length - 1]}`; };
function prSetup() { RIB.classList.add('away'); setClock(20); counter = W.practice; setJ(3, true); waits = { trams: false, glasshouses: false, wheel: false, stadium: false }; engineOn = false; city.setEngine(0);
  darkNow = false; hospitalBattery = false; lights(true); flows(); drawEngine(); band(); }
function prReset() { RIB.classList.remove('away'); setJ(N.START, true); waits = { trams: false, glasshouses: false, wheel: false, stadium: false }; engineOn = false; city.setEngine(0); snd.engine(false);
  darkNow = false; hospitalBattery = false; setClock(21); counter = ''; setRings([]); lights(true); flows(); drawEngine(); sumLine = ''; setButtons([]); }
async function practice() {
  step = 'practice0'; setRings([]); refreshButtons(); if (viewNow === 'west') await turn('east'); prSetup();
  const r = await pages([
    { say: [W.pr1] },
    { say: [W.pr2], show: () => { step = 'practice'; canTurn = false; refreshButtons(); setRings([...N.WAITABLE]); tryMark(pracEls(), true); drawEngine(); updateSum(); }, hide: () => tryMark(pracEls(), false), tryIt: { ready: () => true } },
  ], { ...IO, seen: 'powercity.blackout.practice', last: W.prB });
  if (r === 'cancelled') return;
  if (r === 'skipped') { prReset(); return; }
  await new Promise((done) => prRun(done)); }
// the practice part runs for four seconds, as a storm part does; then "Try the practice again" and "Next"
async function prRun(done) {
  if (step !== 'practice') return; moveOn('try the practice part'); step = 'prrun'; drawEngine(); setRings([]); setButtons([]); sumLine = '';
  const use = pracUse(), dark = use > J, start = J, e = engineOn; say(W.storm(use) + (e ? ' ' + W.engineRun : '')); await heldBreath(); flows(true, use);
  if (e) { city.setEngine(1); snd.engine(true); city.flow('engine', 5, 'engine'); }
  const t0 = performance.now(), d = 4000 / SPEED; let wentDark = false;
  await until(() => { const k = Math.min(1, (performance.now() - t0) / d); const v = dark ? Math.max(0, start - start * Math.min(1, k * 2)) : start - use * k; city.setJars(clamp(v, 0, 10)); setClock(20 + 2 * k);
    if (dark && k >= 0.5 && !wentDark) { wentDark = true; darkNow = true; hospitalBattery = true; lights(); flows(true, 0); snd.lightsOut(); say(W.dark); }
    return k >= 1; });
  setJ(dark ? 0 : start - use, false); if (e) { city.setEngine(0.15); snd.engine(false); }
  const waited = N.WAITABLE.filter((k) => waits[k]);
  say(dark ? W.prOut : waited.length && e ? W.prBoth(placeList(waited)) : e ? W.prEngine : W.prPlaces(placeList(waited)));
  step = 'prdone'; responded(waited.length > 0, e, dark);
  const again = B(W.prAgain, () => { if (step !== 'prdone') return; moveOn('try the practice again'); prSetup(); step = 'practice'; setRings([...N.WAITABLE]); drawEngine(); updateSum(); setButtons([B(W.prB, () => prRun(done))]); });
  const next = B(INS.next, () => { if (step !== 'prdone') return; moveOn('practice done'); prReset(); done(); });
  setButtons(dark ? [again, next] : [next, again]); }
// the aim: what a good night is, in two pages, and "Begin the night"
async function aim() { step = 'aim'; setRings([]); canTurn = false; refreshButtons(); if (viewNow === 'west') await turn('east');
  await pages([{ say: [W.aimA] }, { say: [W.aimB], show: () => point(TRAMMK), hide: () => point(null) }], { ...IO, last: W.beginB }); }

// ---- the buttons in the band, from the step -----------------------------------------------------------------------------------------------
function refreshButtons() {
  const bs = []; const still = camMode === 'window';
  if (canTurn && ['ask', 'differences', 'newguess', 'decide', 'gauge', 'dawn'].includes(step)) { const tb = turnButton(); if (!still) tb.disabled = true;
    // the turn button nods until the child has looked out of both windows, and when what is needed is out of the other window
    const need = (step === 'ask' && !(seen.has('west') && seen.has('east'))) || (step === 'newguess' && viewNow === 'west') || (step === 'gauge' && false); if (need) tb.classList.add('nod'); bs.push(tb); }
  if (['differences', 'newguess', 'decide'].includes(step)) { const g = B(guessOn ? W.hideB : W.showB, toggleGuess, `sun gsw${guessOn ? ' pressed' : ''}`); g.setAttribute('aria-pressed', String(guessOn)); bs.push(g); }
  if (step === 'decide') bs.push(B(W.goB, runPart, 'sun big'));
  drawEngine(); buttons = bs; band();
}

// ---- everything else answers the pointer (DIRECTION.md section 10; BRIEF.md "Aliveness") ------------------------------------------------------
// raindrops on the glass that run away from the pointer
const dctx = DROPS.getContext('2d'); const drops = Array.from({ length: 70 }, (_, i) => ({ x: Math.random(), y: Math.random(), r: 1.5 + Math.random() * 3.2, v: 0.02 + Math.random() * 0.06, ox: 0, oy: 0 })); let ptr = null;
view.addEventListener('pointermove', (e) => { const r = view.getBoundingClientRect(); ptr = [e.clientX - r.left, e.clientY - r.top]; });
view.addEventListener('pointerleave', () => { ptr = null; });
function drawDrops(dt) { const w = view.clientWidth, h = view.clientHeight; if (DROPS.width !== w || DROPS.height !== h) { DROPS.width = w; DROPS.height = h; } dctx.clearRect(0, 0, w, h);
  const k = camMode === 'window' || camMode === 'turning' ? Math.min(1, stormK * 1.2) : 0; if (k < 0.05) return;
  for (const d of drops) { d.y += d.v * dt * (0.5 + k); if (d.y > 1.05) { d.y = -0.05; d.x = Math.random(); }
    let px = d.x * w + d.ox, py = d.y * h + d.oy; if (ptr) { const dx = px - ptr[0], dy = py - ptr[1], dd = Math.hypot(dx, dy); if (dd < 70) { d.ox += dx / (dd + 1) * (70 - dd) * dt * 6; d.oy += dy / (dd + 1) * (70 - dd) * dt * 3; } }
    d.ox *= Math.pow(0.6, dt); d.oy *= Math.pow(0.6, dt); px = d.x * w + d.ox; py = d.y * h + d.oy;
    const g = dctx.createRadialGradient(px - d.r * 0.3, py - d.r * 0.3, 0.3, px, py, d.r); g.addColorStop(0, `rgba(235,248,255,${0.55 * k})`); g.addColorStop(1, `rgba(150,190,215,${0.12 * k})`);
    dctx.fillStyle = g; dctx.beginPath(); dctx.ellipse(px, py, d.r * 0.8, d.r, 0, 0, Math.PI * 2); dctx.fill(); dctx.fillStyle = `rgba(200,225,240,${0.18 * k})`; dctx.fillRect(px - 0.6, py - d.r * 5, 1.2, d.r * 4); } }
// far lightning answers a click on the sky
const sray = new THREE.Raycaster(), sv = new THREE.Vector2();
canvas.addEventListener('click', (e) => { if (camMode !== 'window' || stormK < 0.3) return; const r = canvas.getBoundingClientRect(); sv.set((e.clientX - r.left) / r.width * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1); sray.setFromCamera(sv, cam);
  if (sray.ray.direction.y > -0.02 || e.clientY - r.top < r.height * 0.3) { const d = sray.ray.direction; city.flash([cam.position.x + d.x * 220, cam.position.z + d.z * 220]); snd.thunder(2); } });
// before the storm the sky answers with a gust that shakes the raindrops on the glass
canvas.addEventListener('click', (e) => { if (camMode !== 'window' || stormK >= 0.3) return; const r = canvas.getBoundingClientRect(); sv.set((e.clientX - r.left) / r.width * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1); sray.setFromCamera(sv, cam);
  if (sray.ray.direction.y > -0.02 || e.clientY - r.top < r.height * 0.3) { snd.whoosh(); for (const d of drops) { d.ox += (Math.random() - 0.5) * 30; d.oy += Math.random() * 14; } } });
// (joined game, 7 Dec 2026) the stadium answers a click with a click and two soft tones even before its ring appears, as every other thing does
canvas.addEventListener('click', (e) => { if (camMode !== 'window') return; const R0 = RING.stadium; if (R0 && R0.on) return; const grp = city.groups && city.groups.stadium; if (!grp) return;
  const r = canvas.getBoundingClientRect(); sv.set((e.clientX - r.left) / r.width * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1); sray.setFromCamera(sv, cam);
  if (sray.intersectObject(grp, true).length) { snd.click(); beep(523, 0.12, 'triangle', 0.06); setTimeout(() => beep(659, 0.12, 'triangle', 0.05), 110); } });
// Amara's lantern swings when she is pointed at or clicked (the city makes her wave and smile)
// the gauge's needle quivers, the switch plate and the wall answer
WALL.addEventListener('click', (e) => { if (e.target.closest('.engplate')) return; nudge(GAUGE, 'quiver', 500); snd.tick(); });

// ---- every picture: rings, tags, the wall, the Forecaster's button, the jars' rings, the round picture -----------------------------------------
const v3 = new THREE.Vector3(); const proj = (p) => { v3.set(p[0], p[1], p[2]).project(cam); return [(v3.x + 1) / 2 * view.clientWidth, (1 - v3.y) / 2 * view.clientHeight, v3.z]; };
function placeOver(t, dt) {
  const w = view.clientWidth, h = view.clientHeight, steady = camMode === 'window', inView = (q) => q[2] < 1 && q[0] > 30 && q[0] < w - 30 && q[1] > 80 && q[1] < h - 20;
  for (const [id, R] of Object.entries(RING)) { const vis = steady && R.view === viewNow; const q = proj(R.at); const ok = vis && inView(q) && step !== 'newguess'; /* from the middle of the room the places sit behind the sill, so no marks float over the floor */
    const showRing = ok && R.on && !(step === 'differences' && R.found); R.r.hidden = !showRing; R.n.hidden = !showRing; R.r.classList.toggle('off', !showRing);
    R.q = showRing ? q : null; if (showRing) R.r.style.transform = `translate(${q[0] - 34}px, ${q[1] - 34}px)`;
    const bowOn = ok && tied.has(id) && step !== 'result' && step !== 'choose'; R.bow.hidden = !bowOn; if (bowOn) R.bow.style.transform = `translate(${q[0] - 20}px, ${q[1] - (showRing ? 66 : 38)}px)`;
    const tagOn = ok && R.waiting && ['decide', 'run', 'gauge', 'dawn', 'dawnrun', 'practice', 'prrun', 'prdone'].includes(step); R.tag.hidden = !tagOn; if (tagOn) R.tag.style.transform = `translate(calc(${q[0]}px - 50%), ${q[1] + (showRing ? 38 : 8)}px)`;
    const foundOn = ok && R.found && step === 'differences'; R.done.hidden = !foundOn; if (foundOn) R.done.style.transform = `translate(${q[0] - 30}px, ${q[1] - 30}px)`; }
  // each ring's name goes on the right of its ring, or on the left when the right would leave the picture or touch another ring or name
  const shownR = Object.values(RING).filter((R) => R.q), taken = [];
  const clash = (a) => a[0] < 8 || a[1] > w - 8 || shownR.some((o) => a[0] < o.q[0] + 36 && o.q[0] - 36 < a[1] && a[2] < o.q[1] + 36 && o.q[1] - 36 < a[3]) || taken.some((b) => a[0] < b[1] && b[0] < a[1] && a[2] < b[3] && b[2] < a[3]);
  for (const R of shownR.sort((a, b) => b.q[0] - a.q[0])) { const nw = R.n.offsetWidth || 110, q = R.q, rt = [q[0] + 40, q[0] + 40 + nw, q[1] - 14, q[1] + 14], lf = [q[0] - 40 - nw, q[0] - 40, q[1] - 14, q[1] + 14];
    const nb = !clash(rt) ? rt : !clash(lf) ? lf : (rt[1] > w - 8 ? lf : rt); taken.push(nb); R.n.style.transform = `translate(${nb[0]}px, ${q[1] - 14}px)`; }
  // the tram's three marks, at the left of the tram depot, while the night is on
  { const T = RING.trams, q = proj(T.at), on = steady && T.view === viewNow && inView(q) && ['aim', 'part0', 'flicker', 'differences', 'found', 'guesspage', 'decide', 'run', 'gaugepages', 'gauge', 'mend', 'dawnrun', 'dawn', 'tram'].includes(step);
    TRAMMK.hidden = !on; if (on) { TRAMMK.style.transform = `translate(${q[0] - 44 - TRAMMK.offsetWidth}px, ${q[1] - 9}px)`; const n = Math.min(3, tramRan.filter(Boolean).length); TRAMMK.querySelectorAll('i').forEach((m, k) => m.classList.toggle('on', k < n)); } }
  // the wall strip slides with the turn: at the right edge of the west view and the left edge of the east view
  const wallOn = camMode === 'window' || camMode === 'turning'; WALL.hidden = !wallOn; if (wallOn) { const x = (1 - turnT) * (w - WALL.offsetWidth) ; WALL.style.transform = `translateX(${x}px)`; }
  // (proud plan round 2, item 1) the east window's sill and glazing bars show only while the eye stands at the east window
  { const e = cams.now.eye, e0 = cams.E0.eye; SC.setEastFrame(wallOn && !!e && Math.hypot(e[0] - e0[0], e[1] - e0[1], e[2] - e0[2]) < 0.6); }
  const gOn = steady && step === 'gauge' && gaugeArmed; GRING.hidden = !gOn; GNAME.hidden = !gOn;
  if (gOn) { const r = GAUGE.getBoundingClientRect(), vr = view.getBoundingClientRect(), cx = r.left - vr.left + r.width / 2, cy = r.top - vr.top + r.height / 2;
    // the ring goes round the whole gauge, as a rounded frame, so that the number it shows stays in plain sight
    const gw = r.width + 20, gh = r.height + 20; GRING.style.width = `${gw}px`; GRING.style.height = `${gh}px`; GRING.style.transform = `translate(${cx - gw / 2}px, ${cy - gh / 2}px)`; const right = cx < w / 2; GNAME.style.transform = right ? `translate(${cx + gw / 2 + 10}px, ${cy - 14}px)` : `translate(calc(${cx - gw / 2 - 10}px - 100%), ${cy - 14}px)`; }
  // the Forecaster's button stands on its tray, kept inside the picture
  const fcOn = step === 'newguess' && steady && viewNow === 'east'; FCB.hidden = !fcOn;
  if (fcOn) { const tp = SC.F.root.localToWorld(new THREE.Vector3(0, 1.5, 0.7)); const q = proj([tp.x, tp.y, tp.z]); const bw = FCB.offsetWidth, bh = FCB.offsetHeight; FCB.style.transform = `translate(${clamp(q[0] - bw / 2, 8, w - bw - 8)}px, ${clamp(q[1] - bh / 2, 90, h - bh - 8)}px)`; }
  // the jars close up
  const jOn = camMode === 'jars' && step === 'jars'; JR.forEach((r, k) => { r.hidden = !jOn; if (jOn) { const wp = new THREE.Vector3(); city.jars[k].root.getWorldPosition(wp); const q = proj([wp.x, wp.y + 3.0, wp.z]); r.style.transform = `translate(${q[0] - 32}px, ${q[1] - 32}px)`; } });
  /* on a second night the strip of the earlier night lies over this button, so the button stands to the right of it */
  NONE.hidden = !jOn; if (jOn) { const wp = new THREE.Vector3(); city.jars[0].root.getWorldPosition(wp); const q = proj([wp.x - 0.2, 0.2, wp.z + 1.6]); NONE.style.transform = `translate(${clamp(Math.max(q[0], OLD.hidden ? 0 : OLD.offsetLeft + OLD.offsetWidth + 16), 8, w - 220)}px, ${clamp(q[1] + 6, 90, h - 56)}px)`; }
  // the round picture of the person, beside the place (or over the stadium at the left), while it lasts
  const picOn = picWho && performance.now() < picUntil && steady && RING[picAt] && RING[picAt].view === viewNow; PIC.hidden = !picOn;
  if (picOn) { SC.portrait(picWho, PICCV, t, dt, picAction); const q = proj(RING[picAt].at); const left = q[0] > w / 2; PIC.style.transform = `translate(${clamp(left ? q[0] - 200 : q[0] + 90, 8, w - 104)}px, ${clamp(q[1] - 120, 84, h - 108)}px)`; }
  drawDrops(dt);
}

// ---- every picture ------------------------------------------------------------------------------------------------------------------------
let frames = 0;
s.tick = (t, dt) => {
  featherK += (featherWant - featherK) * Math.min(1, dt * 1.5); SC.feather(featherK);
  if (step !== 'ask' && step !== 'part0' && stormK > 0.5 && performance.now() > nextBolt && camMode === 'window') { bolt(false); nextBolt = performance.now() + (7000 + Math.random() * 7000) / SPEED; }
  city.tick(t, dt); SC.tick(t, dt); tickSparks(dt); if (onlyRain) snd.hum(0); placeOver(t, dt); drawBolt();
  if (++frames === 8) { $('fade').classList.add('gone'); pc.ready = true; }
};

// ---- for the play script: where things are, and what has happened (it never calls the level's functions) ----------------------------------------
const pc = window.pc = { ready: false, log: [], counts: C, get step() { return step; }, get view() { return viewNow; }, get cam() { return camMode; }, get jars() { return J; }, get gauge() { return gaugeShown; },
  get part() { return part; }, get tryNo() { return tryNo; }, waits: () => ({ ...waits, engine: engineOn }), lights: () => Object.fromEntries(DISTRICTS.map((d, i) => [d, +U.uLit.value[i].toFixed(2)])),   // (the proof of the engagement round reads it)
  record: () => { try { return localStorage.getItem(REC) || ''; } catch (e) { return ''; } },
  where: (name) => { const r = canvas.getBoundingClientRect(); let p = null; if (name === 'amara') { const v = new THREE.Vector3(); SC.AM.head.getWorldPosition(v); p = [v.x, v.y, v.z]; } if (name === 'forecaster') { const v = SC.F.eye.getWorldPosition(new THREE.Vector3()); p = [v.x, v.y, v.z]; }
    if (!p && ANCHOR[name]) p = ANCHOR[name].at; if (!p) return null; const q = proj(p); return [r.left + q[0], r.top + q[1]]; } };

// ---- start ----------------------------------------------------------------------------------------------------------------------------------------
setScene(s); start(); drawRibbon(); drawGauge(); lights(true); flows();
setRings(['hospital', 'homes', 'water', 'trams', 'glasshouses', 'wheel']); canTurn = true; counter = ''; refreshButtons();
// index.html?look=bao (or family, tilly) holds the picture on one of the short cuts, for checking how it is framed only
{ const LOOK = QS.get('look'); if (LOOK && cams.CUTS[LOOK]) { camMode = 'cut'; cams.set(cams.CUTS[LOOK]); if (LOOK === 'bao') { darkNow = true; hospitalBattery = true; lights(true); SC.BAO.pose('hold'); }
  // what stands at a point of the picture (index.html?look=bao&probe=x,y), for checking the framing only
  const PR = (QS.get('probe') || '').split(',').map(Number); if (PR.length === 2) setTimeout(() => { const rc = new THREE.Raycaster(); rc.setFromCamera(new THREE.Vector2(PR[0] / view.clientWidth * 2 - 1, 1 - PR[1] / view.clientHeight * 2), cam);
    const hit = rc.intersectObject(s.scene, true).find((h) => h.object.visible); if (!hit) { window.__probe = 'nothing'; return; } const names = []; let o = hit.object; while (o) { names.push(o.name || o.type); o = o.parent; } window.__probe = `${names.join(' < ')} at ${hit.point.toArray().map((v) => v.toFixed(1)).join(',')}`; }, 1200); } }
if (!QS.get('look')) intro();
glass(DISCOVERIES);   // Florence's discovery glass, once at the start (BACKLOG-PLAN section 2.1)
// the wind and the rain on the glass start with the child's first press (nothing sounds before it)
window.addEventListener('pointerdown', () => { setTimeout(() => { snd.wind(stormK > 0.5 ? 0.9 : 0.45); snd.rain(stormK > 0.5 ? 0.9 : 0.35); snd.hum(0.5); }, 30); }, { once: true });
new ResizeObserver(() => drawRibbon()).observe(view);
