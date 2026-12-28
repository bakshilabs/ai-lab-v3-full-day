// The Prize-Giving, level 6 and the closing of Impossible Inventions (levels/6-prize-giving/BRIEF.md), built on the shared yard (../../yard/) and the level kit.
// At 20:30 on the fair stage: the bedtime ride on the real tower, the Mission Debrief (../../../debrief/ board()), Florence's questions (question()), the fair
// photograph and good night. Inside the joined game's ending the page is cut into three pieces, ?seg=ride, ?seg=debrief and ?seg=farewell (../../game/PART-2-PLAN.md, section 6.1).
// Everything shown is made from the record (debrief-record.js says which one).
// Every sentence is the brief's own or ../../WORDS-WRITTEN.md's; the forms made from their examples are listed in ../../game/NEW-WORDS.md (The Prize-Giving).
import { btn, says, setTray, setPlace } from '../../../level-kit/shell.js';
import { setScene, start, QS, tw, wait, view } from '../../../level-kit/stage.js';
import { hold } from '../../../instruct/instruct.js';
import { glass } from '../../../discovery/discovery.js';
import { cornerButton } from '../../../pressable/pressable.js';
import { use, board, question } from '../../../debrief/debrief.js';
import { DISCOVERIES } from '../../yard/discoveries.js';
import * as record from '../../yard/record.js';
import { POSTCARD_KEY } from '../../game/rewards-data.js';
import { alive } from '../../yard/alive.js';
import { clickLevel } from '../../yard/click.js';
import { sound, ambience } from '../../yard/yard-sound.js';
import { PARTS, facts, breaks } from '../../yard/judge.js';
import { IDEA, IDEAS } from '../../yard/popper.js';
import { briefCard, RULE_WORDS } from '../../yard/brief-card.js';
import { drawStamp } from '../../yard/parts.js';
import { COL } from '../../yard/mats.js';
import { makeWorld, toView, CAM, DUR } from './scene.js';
import { which, played, field } from './debrief-record.js';
import { plan, QW } from './quiz.js';
import { shot, url, img, inventionWith, ideaWith, folks, dog, rainy } from './mini.js';

const PART = '6-prize-giving', AT = QS.get('at'), NEXT = QS.get('next'), FRAMED = window.parent !== window, RQ = QS.get('record'), SEG = ['ride', 'debrief', 'farewell'].includes(QS.get('seg')) ? QS.get('seg') : null;
setPlace({ number: 8, town: 'Impossible Inventions', level: 'The Prize-Giving', label: '' });

// ---- the words: BRIEF.md and WORDS-WRITTEN.md; the forms made from their examples are in game/NEW-WORDS.md ------------------------------------------------
const W = {
  fizzOpen: 'Inventors, the fair is over. And somebody here is ready for bed.',
  open: 'One last ride. Click the lantern on your invention to send Pickle up to bed.',
  nanTonight: 'Just for tonight, mind.',
  bedRide: 'The invention is carrying Pickle up the tower to bed.',
  notReady: 'The invention is not ready for Pickle yet. It is still yours, and you can go back and change it whenever you like.',
  lookBack: 'Let us look back over the day.',
  // the three pieces of the ending: E-ride-bed, E-ride-done and E-after-questions of ../../game/PART-2-WORDS-WRITTEN.md
  rideBed: 'Pickle is in bed. There is time for one photograph of your invention before the fair closes.', rideDone: 'Go on', afterQuestions: 'Go on',
  debrief: 'Here is your mission debrief. It shows what happened, and what you did.',
  heads: { happened: 'What happened', trade: 'The important trade-off', did: 'What you did' },
  favourite: 'Popper’s favourite', sixIdeas: 'Popper made 6 ideas in 6 seconds.', rodeIt: 'Pickle rode it.', onlyTin: 'Only Tin Pickle could ride it.',
  junoFizz: 'Juno wanted it fast. Ms Fizz wanted it grand.', pickleNeeds: 'Pickle needed it quiet and gentle.', but: 'but',
  noAll: 'You could not have all three.', chose: { quietGentle: 'You chose quiet and gentle.', fast: 'You chose fast.', grand: 'You chose grand.' },
  rain: 'You found a problem that was on nobody’s brief: the rain.',
  threw: (name, rule) => `You threw out ${name} because it broke your rule: ${rule}.`,
  answered: (who) => `You answered ${who} with your brief.`,
  named: (a, b) => `You named your invention the ${a} ${b}.`,
  notPlayed: (lvl) => `You did not play ${lvl} this time.`,
  turn: 'Turn the page', back: 'Turn back', q3: 'Florence’s three questions', qN: 'Florence’s questions', next: 'Next',
  camera: 'Click the camera.', juno: 'For later. Do not open it near Florence.', night: 'Good night, inventor. Popper made the ideas. You made the invention.',
  worldMap: 'Go to the world map', yardMap: 'Go to the yard map', yardMapCorner: 'Yard map',
  soupiest: 'Soupiest', fastest: 'Fastest', rosette: { made: 'Made for Pickle', brief: 'Meets its brief', workshop: 'Still in the workshop' },
};
const RULE_NAME = { quiet: 'quiet', gentle: 'gentle', stairs: 'stairs free', sparkly: 'sparkly', fast: 'fast' };
const WHO_NAME = { juno: 'Juno', fizz: 'Ms Fizz', nan: 'Nan Dot' };
const LEVEL_NAME = { brief: 'Crazy Brief', storm: 'Idea Storm', build: 'Frankenstein Builder', crash: 'Crash Test', showdown: 'Inventor Showdown' };
const clone = (v) => JSON.parse(JSON.stringify(v));

// ---- the record this closing is made from ---------------------------------------------------------------------------------------------------------
const { raw, from } = which(RQ);
const MARK = played(raw, 'mark') ? raw.mark : record.READY.mark;
const BUILD = field(raw, 'build');
const INV = { wayUp: BUILD.wayUp || 'hoist', seat: BUILD.seat || null, extras: [...(BUILD.extras || [])].filter((e) => PARTS[e]) };
const NAMEW = BUILD.name || ['Sausage', 'Lift'], NAME = `The ${NAMEW[0]} ${NAMEW[1]}`;
const SHOW = played(raw, 'showdown') ? raw.showdown : null;
const FF = facts(INV);
const RIDER = SHOW && SHOW.final && SHOW.final.rider ? SHOW.final.rider : (FF.lifts && FF.holds && FF.gentle && FF.quiet ? 'pickle' : 'tin');
const ROSETTE = SHOW ? (SHOW.rosette || (SHOW.final && SHOW.final.rosette) || null) : null;
const PAINT = COL.paints[MARK.paint] || COL.paints.teal;
const ST = { step: 'open', view: 'stage', busy: false, holding: false, quiz: [], qs: [], page: 0, shutter: false, photo: null };
const C = { moveOn: 0, decisions: 0, pagePresses: 0, longestWait: 0, firstAction: null, t0: performance.now() };
window.fair = { get step() { return ST.step; }, record: () => record.read(), counts: C, targets: {}, state: ST, part: PART, from };

// ---- the world ------------------------------------------------------------------------------------------------------------------------------
const Wd = makeWorld({ paint: MARK.paint, stamp: MARK.stamp, name: NAME });
setScene(Wd.s); start();
const life = alive(Wd.yard, { busy: () => ST.busy });
window.fair.boxes = () => Wd.measure();
Wd.setInvention(INV); for (const id of Object.keys(Wd.inv.parts)) life.part(Wd.inv.parts[id]);
Wd.stageView(); Wd.setCam(CAM.stage);
const layer = document.createElement('div'); layer.id = 'ii'; view.append(layer);
const el = (tag, cls, html = '') => { const e = document.createElement(tag); if (cls) e.className = cls; if (html) e.innerHTML = html; return e; };
if (!FRAMED) cornerButton({ into: view, icon: 'map', says: W.yardMapCorner, label: W.yardMapCorner, buttonClass: 'btn sun', map: () => { location.href = '../../game/index.html'; } });
glass(DISCOVERIES, SEG === 'debrief' ? { show: false } : { slip: 'top' });   // the glass is out of sight from the debrief to the reveal (../../../explorer/closing.js)
document.documentElement.style.setProperty('--pg-paint', PAINT);
use({ into: view, say: (ps) => says(ps), tray: (els) => setTray(els), button: (l, k, f) => btn(l, k, f), note: () => sound('hm', { gain: 0.25 }), ding: () => sound('bell', { gain: 0.45 }) });

// ---- Florence's words and the people's speech bubbles (as in the Showdown) -----------------------------------------------------------------------------
let floNow = [];
const flo = (lines) => { floNow = [].concat(lines).filter(Boolean); says(floNow); };
const bubs = {};
const HEAD = { juno: () => Wd.anchors.juno(), fizz: () => Wd.anchors.fizz(), nan: () => Wd.anchors.nan(), gus: () => Wd.anchors.gus() };
function bubble(who, text, o = {}) { closeBubble(who); const b = el('div', 'ii-bub'); b.textContent = text; b.dataset.who = who; b._at = performance.now(); b._stay = !!o.stay; layer.append(b); bubs[who] = b; placeBubbles(); }
function closeBubble(who) { if (who) { if (bubs[who]) bubs[who].remove(); delete bubs[who]; return; } for (const k of Object.keys(bubs)) closeBubble(k); }
function placeBubbles() { const Wv = view.clientWidth; const taken = [];
  for (const [who, b] of Object.entries(bubs)) { const [x, y] = toView(HEAD[who]()), w = b.offsetWidth, h = b.offsetHeight; const left = Math.max(8, Math.min(Wv - w - 8, x - w / 2)); let top = Math.max(6, y - h - 12);
    for (const t of taken) if (left < t.r && left + w > t.l && top < t.b && top + h > t.t) top = t.b + 4;
    b.style.left = `${left}px`; b.style.top = `${top}px`; b.style.setProperty('--tail', `${Math.max(16, Math.min(w - 16, x - left))}px`); taken.push({ l: left - 4, r: left + w + 4, t: top - 4, b: top + h + 4 }); } }
document.addEventListener('pointerdown', (e) => { if (e.button !== 0) return; if (C.firstAction === null) { C.firstAction = (performance.now() - C.t0) / 1000; ambience('night'); }
  for (const [k, b] of Object.entries(bubs)) if (!b._stay && performance.now() - b._at > 150) closeBubble(k); }, true);
document.addEventListener('click', (e) => { const t = e.target.closest && e.target.closest('[data-instruct]'); if (t) C.pagePresses++; }, true);
async function heldFlo(text) { ST.holding = true; await hold([text], { say: (ps) => flo(ps), tray: setTray, button: btn }); ST.holding = false; }

// ---- the things over the picture: the lantern's ring, the rosettes, the camera's button, the photograph and the envelope ---------------------------------
const lantern = el('button', 'pg-lantern'); lantern.setAttribute('aria-label', 'lantern'); lantern.onclick = () => sendToBed(); layer.append(lantern);
const rosettes = [['soupA', W.soupiest, '#ef6a55'], ['juno', W.fastest, '#2c3f78'], ['board', ROSETTE ? W.rosette[ROSETTE] : '', PAINT]].filter((r) => r[1]).map(([at, words, hex]) => {
  const r = el('div', `pg-ros${at === 'juno' ? ' left' : ''}`, '<i class="tails"></i><i class="disc"></i><span></span>'); r.querySelector('span').textContent = words; r.style.setProperty('--ros', hex); r.dataset.at = at; layer.append(r); life.label(r); return r; });
const shutter = el('button', 'pg-shutter'); shutter.setAttribute('aria-label', 'camera'); shutter.onclick = () => takePhoto(); layer.append(shutter);
const print = el('figure', 'pg-print'); layer.append(print); life.label(print);
const envelope = el('div', 'pg-envelope', '<i class="flap"></i><i class="seal"></i>'); layer.append(envelope); life.label(envelope);
const flash = el('div', 'pg-flash'); layer.append(flash);
const vis = (e, on) => { e.style.visibility = on ? '' : 'hidden'; };
const shown = (e) => e && e.isConnected && e.style.visibility !== 'hidden' && getComputedStyle(e).display !== 'none' && getComputedStyle(e).visibility !== 'hidden';
const mid = (e) => { const r = e.getBoundingClientRect(); return r.width ? [Math.round(r.left + r.width / 2), Math.round(r.top + r.height / 2)] : null; };
function place() {
  const Wv = view.clientWidth, Hv = view.clientHeight, stage = ST.view === 'stage', photo = ST.view === 'photo';
  document.body.dataset.pgView = ST.view; document.body.dataset.pgStep = ST.step;
  // the lantern's yellow ring on the invention, at the foot of the tower behind the stage
  { const [x, y] = toView(Wd.anchors.lantern()); const s = 76; lantern.style.width = lantern.style.height = `${s}px`; lantern.style.left = `${Math.max(8, Math.min(Wv - s - 8, x - s / 2))}px`; lantern.style.top = `${Math.max(8, Math.min(Hv - s - 8, y - s / 2))}px`; vis(lantern, ST.view === 'court' && ST.step === 'open' && !ST.busy); }
  // the rosettes: on the Soup Twins and on Juno in the stage view, and the child's on the name board
  for (const r of rosettes) { const on = stage && ['open', 'debrief'].includes(ST.step) && !document.querySelector('.dq-board, .dq-q'); vis(r, on); if (!on) continue; const a = r.dataset.at;
    const [x, y] = toView(a === 'board' ? Wd.anchors.board() : a === 'juno' ? Wd.anchors.junoChest() : Wd.anchors.soupA()); r.style.left = `${x}px`; r.style.top = `${y}px`; }
  // the camera's yellow button on top of the tripod
  { const [x, y] = toView(Wd.anchors.shutter()); const s = 60; shutter.style.left = `${Math.round(x - s / 2)}px`; shutter.style.top = `${Math.round(y - s / 2)}px`; vis(shutter, photo && ST.step === 'photo' && !ST.shutter && !ST.busy); }
  if (shown(envelope) && !envelope.dataset.done) { const [x, y] = toView(Wd.anchors.junoHand()); envelope.style.left = `${x}px`; envelope.style.top = `${y}px`; }
  placeBubbles();
  const T = window.fair.targets; for (const k of Object.keys(T)) delete T[k];
  T.lantern = shown(lantern) ? mid(lantern) : null; T.shutter = shown(shutter) ? mid(shutter) : null;
  const cards = [...document.querySelectorAll('.dq-board .dq-card:not(.is-empty)')]; cards.forEach((c, i) => { T[`card:${i}`] = mid(c); });
  T.big = document.querySelector('.dq-big') ? mid(document.querySelector('.dq-big')) : null;
  [...document.querySelectorAll('.dq-q .dq-ans')].forEach((b, i) => { T[`ans:${i}`] = b.disabled ? null : mid(b); });
  requestAnimationFrame(place); }
requestAnimationFrame(place);

// ---- the camera between the views ---------------------------------------------------------------------------------------------------------------
async function camTo(to, sec) { const a = Wd.camNow(); await tw(sec, (q) => { const k = q * q * (3 - 2 * q); Wd.setCam(Wd.mixCam(a, to, k)); }); }

// ---- step 1: the stage ------------------------------------------------------------------------------------------------------------------------------
async function opening() { ST.step = 'open'; ST.view = 'stage'; Wd.stageView(); Wd.setCam(CAM.stage); bubble('fizz', W.fizzOpen, { stay: true }); flo([W.open]); setTray([]);
  // PROUD-PLAN round 2 item 2: while Ms Fizz speaks, Juno, Gus and Nan Dot cheer one after another and then wave; Mr Bao waves; the twins keep clapping
  { const F = Wd.F; F.bao.wave(2); ['juno', 'gus', 'nanDot'].forEach((k, i) => { setTimeout(() => { if (bubs.fizz) F[k].cheer(1.2); }, 400 * i); setTimeout(() => { if (bubs.fizz) F[k].wave(2); }, 400 * i + 1250); }); }
  // Pickle yawns
  await wait(1.2); const P = Wd.F.pickle; await tw(0.5, (q) => P.lookUp(q * 0.9)); sound('hm', { gain: 0.2, toy: true }); await wait(0.7); await tw(0.4, (q) => P.lookUp(0.9 * (1 - q)));
  // PROUD-PLAN item 2: then to Tower Court, where Nan Dot has put Pickle in the seat; the lantern on the invention is the thing to press there
  ST.busy = true; await wait(0.6); closeBubble('fizz'); Wd.towerCast(); Wd.pose(BED, Wd.T_IN); await camTo(CAM.court, 2.0); ST.view = 'court'; ST.busy = false; if (ST.bedWanted) sendToBed(); }
const BED = { rider: RIDER, lifts: FF.lifts };

// ---- step 2: the bedtime ride, 6 seconds ----------------------------------------------------------------------------------------------------------
async function sendToBed() { if (ST.step !== 'open') return;
  // round 4: a click that comes while the scene is still busy is remembered and answered as soon as Tower Court is ready, never lost
  if (ST.busy || ST.view !== 'court') { ST.bedWanted = true; return; } ST.bedWanted = false; ST.busy = true; ST.step = 'bed'; closeBubble(); setTray([]); flo(RIDER === 'pickle' ? [W.bedRide] : []);   // PROUD-PLAN round 2 item 1: no order during the ride; round 4: with Pickle in the seat the band says so (W.bedRide), with Tin Pickle it stays empty
  sound('tick', { gain: 0.9 });
  const out = BED; const t0 = performance.now(); ST.view = 'tower';
  Wd.towerCast();   // PROUD-PLAN item 2: the view follows the seat up and comes level with the loft balcony, where it stays until "Next"
  ST.pauseAt = ST.pauseAt ?? null;   // for the play scripts only: the film waits at that moment while the script takes its picture
  // the soft tick of the winch, and Pickle's one small bark at the top
  let barked = false, ticks = 0, said = false;
  let tt = 0, last = performance.now(); await new Promise((done) => { const step = () => { const now = performance.now(); tt = Math.min(DUR, tt + (now - last) / 1000); last = now; if (ST.pauseAt != null && tt >= ST.pauseAt) tt = ST.pauseAt; ST.filmT = tt; bedFrame(tt); if (tt >= DUR) { ST.filmT = 'end'; done(); } else requestAnimationFrame(step); }; requestAnimationFrame(step); });
  function bedFrame(t) { Wd.pose(out, t); Wd.followBed(out, t);
    if (t > 1.3 && t < 4.6 && Math.floor(t / 0.4) > ticks) { ticks = Math.floor(t / 0.4); sound('tick', { gain: 0.35 }); }
    if (RIDER === 'pickle' && !barked && t > 5.6) { barked = true; sound('bark', { gain: 0.5 }); }
    if (RIDER !== 'pickle' && !said && t > 0.9) { said = true; bubble('nan', W.nanTonight); } }
  C.longestWait = Math.max(C.longestWait, (performance.now() - t0) / 1000);
  if (RIDER !== 'pickle') { ST.busy = false; await heldFlo(W.notReady); ST.busy = true; closeBubble('nan'); }
  else if (SEG === 'ride') { ST.busy = false; await heldFlo(W.rideBed); ST.busy = true; }
  else { ST.busy = false; await heldFlo(W.lookBack); ST.busy = true; ST.lookedBack = true; }   // PROUD-PLAN item 2: the loft view is held until "Next"
  if (SEG === 'ride') { flo([]); await toPhoto(); return; }   // the first piece of the ending: from the loft straight to the photograph
  await camTo(CAM.stage, 0.9); Wd.restPose(); Wd.stageView(); ST.view = 'stage'; ST.busy = false;
  if (!ST.lookedBack) await heldFlo(W.lookBack); openDebrief(); }

// ---- step 3: the Mission Debrief ----------------------------------------------------------------------------------------------------------------------
const PICS = {};
function pictures() { if (PICS.done) return PICS; const night = { bg: '#f3ead6' };
  PICS.kennel = url(shot((g) => ideaWith(g, 'rocketKennel'), { ...night, w: 360, h: 250, yaw: -0.5 }));
  PICS.inv = url(shot((g) => inventionWith(g, INV, RIDER), { ...night, w: 360, h: 250, yaw: -0.45 }));
  PICS.junoFizz = url(shot((g) => folks(g, ['juno', 'fizz']), { ...night, w: 360, h: 250, yaw: 0, pitch: 0.05 }));
  PICS.pickle = url(shot((g) => dog(g), { ...night, w: 360, h: 250, yaw: -0.3, pitch: 0.2 }));
  PICS.juno = url(shot((g) => folks(g, ['juno']), { ...night, w: 360, h: 250, yaw: 0, pitch: 0.05 }));
  PICS.fizz = url(shot((g) => folks(g, ['fizz']), { ...night, w: 360, h: 250, yaw: 0, pitch: 0.05 }));
  const fr = played(raw, 'crash') && raw.crash.firstRain && raw.crash.firstRain.wayUp ? raw.crash.firstRain : INV;
  PICS.rain = url(rainy(shot((g) => inventionWith(g, fr, 'tin'), { bg: '#8ea3bd', w: 360, h: 250, yaw: -0.5 })));
  PICS.board = boardPicture(); PICS.done = true; return PICS; }
// the name board as a small picture: the board in the child's colour with the invention's name
function boardPicture() { const c = document.createElement('canvas'); c.width = 360; c.height = 250; const x = c.getContext('2d'); x.fillStyle = '#f3ead6'; x.fillRect(0, 0, 360, 250);
  x.fillStyle = '#6e4a2e'; x.fillRect(40, 70, 280, 110); x.fillStyle = PAINT; x.fillRect(48, 78, 264, 94); x.fillStyle = '#fbf3e4'; x.fillRect(58, 88, 244, 74); x.fillStyle = '#5a3a22'; x.fillRect(80, 180, 12, 60); x.fillRect(268, 180, 12, 60);
  x.fillStyle = '#26355e'; x.textAlign = 'center'; x.textBaseline = 'middle'; let px = 34; x.font = `800 ${px}px "Trebuchet MS", sans-serif`; while (x.measureText(NAME).width > 230 && px > 14) { px -= 2; x.font = `800 ${px}px "Trebuchet MS", sans-serif`; } x.fillText(NAME, 180, 126);
  return c.toDataURL('image/jpeg', 0.86); }
const notPlayed = (f) => ({ empty: true, text: W.notPlayed(LEVEL_NAME[f]) });
// "What you did": chosen from the record only, in the brief's order of preference (a) to (d); never from the discoveries
function didCards() { const out = [];
  const crash = played(raw, 'crash') ? raw.crash : null, storm = played(raw, 'storm') ? raw.storm : null;
  const umbrellaChange = crash && (crash.changes || []).some((c) => c && c.on === 'umbrella');
  if (crash && (umbrellaChange || INV.extras.includes('umbrella'))) out.push({ pic: img(PICS.rain), text: W.rain });
  if (storm) { const rules = field(raw, 'brief').rules || []; for (const id of storm.out || []) { const st = (storm.stamps || {})[id] || []; const r = st.find((rule) => rules.includes(rule) && IDEA[id] && breaks(IDEA[id].parts, [rule]).length);
    if (r) { out.push({ pic: img(id === 'rocketKennel' ? PICS.kennel : url(shot((g) => ideaWith(g, id), { bg: '#f3ead6', w: 360, h: 250, yaw: -0.5 }))), text: W.threw(IDEA[id].name, RULE_NAME[r]) }); break; } } }
  if (SHOW) { const t = (SHOW.ties || []).find((x) => x && x.held && /^rule:/.test(x.evidence || '') && WHO_NAME[x.who]); if (t) out.push({ pic: img(PICS[t.who] || PICS.juno), text: W.answered(WHO_NAME[t.who]) }); }
  if (played(raw, 'build') && raw.build.name) out.push({ pic: img(PICS.board), text: W.named(raw.build.name[0], raw.build.name[1]) });
  return out; }
function tradeNote() { if (FF.fast) return `${W.noAll} ${W.chose.fast}`; if (INV.extras.includes('horn') || INV.extras.includes('glitter')) return `${W.noAll} ${W.chose.grand}`; if (FF.quiet && FF.gentle) return `${W.noAll} ${W.chose.quietGentle}`; return W.noAll; }
// the longer notes of the second page, made from the record in the form of the brief's example
function longNotes() { const out = []; const s = [];
  if (played(raw, 'storm')) { const rail = raw.storm.rail || [], out2 = raw.storm.out || []; const ideas = new Set(rail.map((p) => (IDEAS.find((d) => [d.parts.wayUp, d.parts.seat, ...d.parts.extras].includes(p)) || {}).id).filter(Boolean));
    s.push(`${W.sixIdeas} You kept ${rail.length} ${rail.length === 1 ? 'part' : 'parts'} from ${ideas.size} of them and threw out ${out2.length} ${out2.length === 1 ? 'idea' : 'ideas'}.`); }
  if (played(raw, 'crash')) { const f = raw.crash.first || {}; const failed = ['weigh', 'wriggle', 'rain'].filter((k) => f[k] === false).length + (f.egg && (f.egg !== 'whole' || f.ears === 'up') ? 1 : 0); const ch = (raw.crash.changes || []).length;
    s.push(`In the Crash Dome, the ${NAMEW[0]} ${NAMEW[1]} failed ${failed} ${failed === 1 ? 'test' : 'tests'}, and you made ${ch} ${ch === 1 ? 'change' : 'changes'}.`); }
  if (SHOW) s.push(RIDER === 'pickle' ? 'At the tower, Pickle rode it up to the loft.' : 'At the tower, only Tin Pickle could ride it.');
  if (s.length) out.push([W.heads.happened, s.join(' ')]);
  const did = didCards(); if (did.length > 2) out.push([W.heads.did, did.slice(2).map((d) => d.text).join(' ')]);
  return out; }
let deb = null;
const bannerFrame = (sheet) => { const f = el('div', 'pg-banner'); f.append(el('i', 'pg-string l'), el('i', 'pg-string m'), el('i', 'pg-string r'), el('i', 'pg-roll t'), sheet, el('i', 'pg-roll b')); return f; };
function columns() { pictures();
  const happened = { heading: W.heads.happened, cards: [played(raw, 'storm') ? { pic: `<span class="pg-lab">${W.favourite}</span>${img(PICS.kennel)}`, text: W.sixIdeas } : notPlayed('storm'),
    SHOW ? { pic: `<span class="pg-lab">${esc2(NAME)}</span>${img(PICS.inv)}`, text: RIDER === 'pickle' ? W.rodeIt : W.onlyTin } : notPlayed('showdown')] };
  const trade = SHOW ? { heading: W.heads.trade, join: W.but, note: tradeNote(), cards: [{ pic: img(PICS.junoFizz), text: W.junoFizz }, { pic: img(PICS.pickle), text: W.pickleNeeds }] } : { heading: W.heads.trade, cards: [notPlayed('showdown')] };
  const d = didCards(); const did = { heading: W.heads.did, cards: d.length ? d.slice(0, 2) : [notPlayed('build')] };
  return [happened, trade, did]; }
const esc2 = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
let Q = null;
const qWord = () => (Q.length === 3 ? W.q3 : Q.length ? W.qN : W.next);
const B = {};
function openDebrief(page = 1) { ST.step = 'debrief'; ST.page = page; ST.view = 'stage'; if (deb) deb.close(); Q = Q || plan(raw, qctx);
  Wd.setCam(CAM.debrief); const notes = longNotes();
  if (page === 1) { deb = board({ title: 'Mission Debrief', cls: 'pg-board', frame: bannerFrame, columns: columns() }); sound('pock', { gain: 0.4 }); }
  else { deb = board({ title: 'Mission Debrief', cls: 'pg-board pg-page2', frame: bannerFrame, columns: [] });
    for (const [h, t] of notes) { const sec = el('section', 'pg-para'); const hh = el('h3', 'dq-head'); hh.textContent = h; hh.dataset.toy = ''; const pp = el('p'); pp.textContent = t; pp.dataset.toy = ''; sec.append(hh, pp); deb.sheet.append(sec); } }
  // paper unrolling
  sound('whirr', { gain: 0.25, toy: true });
  flo([W.debrief]);
  B.turn = page === 1 ? (notes.length ? btn(W.turn, 'sun', () => { C.pagePresses++; openDebrief(2); }) : null) : btn(W.back, 'sun', () => { C.pagePresses++; openDebrief(1); });
  B.toQ = btn(qWord(), 'sun', () => { C.moveOn++; closeDebrief(); if (SEG === 'debrief') tell('debriefed'); askQuestions(); });
  setTray([B.turn, el('span', 'ii-push'), B.toQ].filter(Boolean)); }
function closeDebrief() { if (deb) deb.close(); deb = null; }

// ---- step 4: Florence's questions ---------------------------------------------------------------------------------------------------------------------
// what the people on the stage do after the answer Florence was looking for: Popper rings its bell; Gus rings his small bell; Pickle wags and Nan Dot nods
const qctx = { paint: MARK.paint, stops: [], react(id) { const F = Wd.F; if (id === 'q1') { Wd.yard.popper.ring(); sound('bell', { gain: 0.5 }); }
  if (id === 'q2') { F.gus.poke(); sound('bell', { gain: 0.35 }); } if (id === 'q3') { F.pickle.wag(2); F.nanDot.nod(0.8); sound('bark', { gain: 0.25, toy: true }); } } };
// the small drawings of the rule tickets beside the words of question 1's answers
function ticketDrawings(sheet) { const tmp = el('div'); tmp.style.display = 'none'; document.body.append(tmp); const bc = briefCard(tmp, { rules: ['quiet', 'gentle', 'stairs'] }); const svgs = {};
  for (const t of bc.el.querySelectorAll('.ticket')) svgs[t.dataset.rule] = t.querySelector('svg').outerHTML; tmp.remove();
  const ans = [...sheet.querySelectorAll('.dq-ans')]; ['quiet', 'gentle', 'stairs'].forEach((r, i) => { const b = ans[i]; if (!b) return; const words = b.textContent; b.innerHTML = `${svgs[r]}<span>${esc2(words)}</span>`; b.classList.add('pg-ticketans'); }); }
async function askQuestions(from = 0) { ST.step = 'questions'; glass(DISCOVERIES, { show: false }); setTray([]); Wd.setCam(CAM.debrief); const of = Q.length; let skipped = false;
  for (let i = 0; i < Q.length; i++) { if (i < from) { ST.quiz[i] = ST.quiz[i] ?? 'skipped'; continue; }
    if (skipped) { ST.quiz[i] = 'skipped'; continue; } ST.step = Q[i].id;
    const opts = Q[i].make(i + 1, of, i === from ? QW.lead[of] : undefined); const p = question(opts); const sheet = [...document.querySelectorAll('.dq-q')].pop(); if (Q[i].id === 'q1' && sheet) ticketDrawings(sheet);
    const a = await p; ST.quiz[i] = a; for (const s of qctx.stops.splice(0)) s(); if (a === 'skipped') skipped = true; }
  writeClosing(); if (!SEG) glass(DISCOVERIES, { show: true });
  if (of && !skipped) flo([QW.closing[of]]);
  if (SEG === 'debrief') { ST.step = 'asked'; B.asked = btn(W.afterQuestions, 'sun', () => { C.moveOn++; setTray([]); tell('asked'); }); setTray([el('span', 'ii-push'), B.asked]); return; }
  await wait(of ? 1.4 : 0.2); await photoStep(); }

// ---- step 6: the fair photograph --------------------------------------------------------------------------------------------------------------------
// from the loft the camera goes across the yard to the photograph's view; the people take their places while it is on its way
async function toPhoto() { ST.busy = true; ST.view = 'photo'; const go = camTo(CAM.photo, 1.6); await wait(0.6); Wd.restPose(); Wd.photoView(); await go; await photoStep(); }
async function photoStep() { ST.step = 'photo'; ST.busy = true; setTray([]); flo([W.camera]); Wd.photoView(); ST.view = 'photo'; await camTo(CAM.photo, 1.0); Wd.setCam(CAM.photo); ST.busy = false; }
async function takePhoto() { if (ST.busy || ST.shutter || ST.step !== 'photo') return; ST.shutter = true; C.moveOn++; sound('tick', { gain: 1 });
  // the soft "pff" of the flash, and the picture becomes a photograph with a white border, the invention's name in the child's colour and the maker's mark
  // PROUD-PLAN round 2 item 2: at the press, before the flash, Juno and Gus cheer, Nan Dot and Mr Bao wave and Pickle wags; the photograph is taken half a second into it
  { const F = Wd.F; F.juno.cheer(1.0); F.gus.cheer(1.0); F.nanDot.wave(1.5); F.bao.wave(1.5); F.pickle.wag(1.5); } await wait(0.5);
  setTimeout(() => sound('pop', { gain: 0.35 }), 90); Wd.flashBulb.material = Wd.flashBulb.material.clone(); Wd.flashBulb.material.emissive && Wd.flashBulb.material.emissive.set('#ffffff');
  flash.classList.remove('go'); void flash.offsetWidth; flash.classList.add('go');
  const pic = Wd.snap(480, 300); ST.photo = pic; if (SEG === 'ride') keepPostcard(Wd.snapWhole(840, 540));
  hangPrint(pic); print.classList.add('on');
  writeClosing(); if (SEG === 'ride') { tell('complete'); flo([]); } await wait(1.6);
  if (SEG === 'ride') { ST.step = 'done'; B.done = btn(W.rideDone, 'sun', () => { C.moveOn++; setTray([]); tell('next'); }); setTray([el('span', 'ii-push'), B.done]); return; }
  await goodNight(); }
// the print: the photograph with a white border, the invention's name in the child's colour and the maker's mark
function hangPrint(pic) {
  const mark = document.createElement('canvas'); mark.width = mark.height = 64; const mx = mark.getContext('2d'); mx.fillStyle = '#fbf3e4'; mx.beginPath(); mx.arc(32, 32, 30, 0, 7); mx.fill(); mx.lineWidth = 4; mx.strokeStyle = PAINT; mx.beginPath(); mx.arc(32, 32, 27, 0, 7); mx.stroke(); drawStamp(mx, MARK.stamp || 'cog', 32, 32, 20, PAINT);
  print.innerHTML = `<img alt="" src="${pic}"><figcaption><img class="mk" alt="" src="${mark.toDataURL()}"><span></span></figcaption>`; print.querySelector('span').textContent = NAME; }
// the child's own photograph is the front of the postcard (../../game/PART-2-PLAN.md, section 6.2). A kept one gives way only to one that went as well or better, so a replay never takes a good one away
const RANK = { made: 2, brief: 1, workshop: 0 };
function keptPostcard() { try { const v = JSON.parse(localStorage.getItem(POSTCARD_KEY) || 'null'); return v && v.v === 1 && typeof v.jpeg === 'string' && v.jpeg.startsWith('data:image/') ? v : null; } catch (e) { return null; } }
function keepPostcard(jpeg) { if (RQ || !jpeg) return; try { const rank = RANK[ROSETTE] ?? 0, was = keptPostcard(); if (was && was.rank > rank) return; localStorage.setItem(POSTCARD_KEY, JSON.stringify({ v: 1, jpeg, rank })); } catch (e) { /* no room: the ready-made postcard is used */ } }
// the last piece of the ending: the photograph's view at night with the print hung, and good night
async function farewell() { ST.step = 'farewell'; ST.view = 'photo'; Wd.photoView(); Wd.setCam(CAM.photo); const old = record.get('closing') || {}, kept = keptPostcard(), pic = kept ? kept.jpeg : old.photograph; if (pic) { hangPrint(pic); print.classList.add('on'); } await wait(0.8); await goodNight(); }

// ---- step 7: good night ---------------------------------------------------------------------------------------------------------------------------
async function goodNight() { ST.step = 'end'; const J = Wd.F.juno; J.pose('hold'); J.torso.rotation.x = 0.18; bubble('juno', W.juno, { stay: true });
  envelope.classList.add('on'); sound('pock', { gain: 0.3 });
  flo([W.night]); B.last = btn(NEXT || (SEG === 'farewell' ? W.worldMap : W.yardMap), 'sun', () => leave()); setTray([el('span', 'ii-push'), B.last]);
  sound('bell', { gain: 0.3 }); setTimeout(() => sound('tick', { gain: 0.5 }), 220);
  if (!SEG) tell('end'); }
function tell(what) { try { if (FRAMED) window.parent.postMessage({ impossibleInventions: what, part: PART, ...(SEG ? { seg: SEG } : {}) }, '*'); } catch (e) { /* played by itself */ } }
function leave() { C.moveOn++; writeClosing(true); try { if (FRAMED) tell('next'); else location.href = '../../game/index.html'; } catch (e) { /* nothing */ } }

// ---- the record: closing { quiz, photograph }; written only for the child's own record, never for a ready-made one ----------------------------------------
function writeClosing(done = false) { if (RQ) return; try { const old = record.get('closing') || {}; const v = { quiz: ST.quiz.length ? [...ST.quiz] : old.quiz || [] };
  // the photograph is kept small, for the shed door on the yard map
  if (ST.photo) { const c = document.createElement('canvas'); c.width = 240; c.height = 150; const im = new Image(); im.src = ST.photo; try { c.getContext('2d').drawImage(im, 0, 0, 240, 150); v.photograph = c.toDataURL('image/jpeg', 0.7); } catch (e) { v.photograph = old.photograph; } }
  else if (old.photograph) v.photograph = old.photograph; if (done) v.done = true; record.put('closing', v); } catch (e) { /* the level still plays without a record */ } }

// ---- the one next press, marked .ii-next for ../../yard/click.js; band buttons that are not it are still (.ii-still) ---------------------------------------
function nextThing() { if (document.body.dataset.instruct || ST.busy || ST.holding) return null;
  if (ST.step === 'open') return lantern; if (ST.step === 'debrief') return document.querySelector('.dq-big') ? null : B.toQ || null;
  if (ST.step === 'photo') return ST.shutter ? null : shutter; if (ST.step === 'done') return B.done || null; if (ST.step === 'asked') return B.asked || null; if (ST.step === 'end') return B.last || null; return null; }
setInterval(() => { const n = nextThing(); for (const e of document.querySelectorAll('.ii-next')) if (e !== n) e.classList.remove('ii-next'); if (n) n.classList.add('ii-next');
  for (const b of Object.values(B)) if (b) b.classList.toggle('ii-still', b !== n && ['debrief', 'end'].includes(ST.step)); }, 120);
clickLevel({ press: '.pg-lantern, .pg-shutter', next: '.ii-next', notNext: '.ii-still', off: (e) => e.style.visibility === 'hidden' });

// ---- starting the level, or opening it at one step (?at=) -----------------------------------------------------------------------------------------
window.fair.quiz = () => (Q || []).map((q) => ({ id: q.id, answer: q.answer(), sample: q.sample || null, broken: q.broken || null, ok: q.ok || null, yes: q.yes }));
async function begin() { const at = AT || 'open'; Q = plan(raw, qctx);
  if (SEG === 'farewell') { await farewell(); return; }
  if (SEG === 'debrief' && !AT) { ST.step = 'look'; ST.view = 'stage'; Wd.stageView(); Wd.setCam(CAM.stage); await heldFlo(W.lookBack); openDebrief(); return; }
  if (at === 'open') { await opening(); return; }
  if (at === 'bed') { await opening(); await sendToBed(); return; }
  if (at === 'debrief' || at === 'debrief.2') { openDebrief(at === 'debrief.2' ? 2 : 1); return; }
  if (/^q[123]$/.test(at)) { const k = Q.findIndex((q) => q.id === at); await askQuestions(Math.max(0, k)); return; }
  if (at === 'photo') { await photoStep(); return; }
  if (at === 'end') { await photoStep(); await takePhoto(); return; } }
requestAnimationFrame(() => requestAnimationFrame(() => begin()));
