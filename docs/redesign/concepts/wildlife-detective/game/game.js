// Wildlife Detective, the whole game (game/BRIEF.md). Its home is the reserve map: Riverbend Reserve from the west, in the light of the newest level the
// child has finished, with a plate on a thin post over each level's own place. The child clicks the open plate to play a level, comes back to the map
// when it ends, and sees the reserve as it was; after one second a chime plays and the change arrives over two seconds (the mist of not knowing clears
// where the child has looked, and the level's mark grows in). Every level is opened from its own folder in a frame, as it is.
// The record of the child's work ("wildlife.v1") is written by the levels; this page only reads it, except that it puts a level's part back as it
// was when the child leaves a level half-way with the bar's button (QUESTIONS.md). The list of finished levels is this page's own ("wildlife.game.v1").
// Nothing is sent anywhere. No score, no money, no stars, no timer, no way to fail.
// When the final challenge has been won the page runs the shared ending (PART-2-PLAN.md section 7): the walk at dawn with its debrief, the three questions,
// the reveal of the postcard and the badge over this map, and the farewell. Before the debrief comes the child's own reserve (../my-reserve/, plan section 8), which is
// not a level: it has no plate and never changes the list. A finished game opens on the three choices of ../../explorer/finished.js, over the map.
// Addresses for checking: ?step=N opens level N with a ready-made record of levels 0 to N-1; ?map=N shows the map after level N; ?journey=off opens the
// opening at the landing; ?cam=ex,ey,ez,ax,ay,az,fov tries another map camera; ?keep keeps the record with ?map=.
import { playerReady } from '../../explorer/player.js';
import { mission } from '../../explorer/record.js';
import { closing, endingWaits } from '../../explorer/closing.js';
import { reveal, myDiscoveries, hasDiscoveries } from '../../explorer/reveal.js';
import { askReplay, finishedChoices } from '../../explorer/finished.js';
import { offerStartHere } from '../../explorer/start-here.js';
import { speakable } from '../../explorer/speak.js';
import { $, btn, ui, esc, setPlace } from '../../level-kit/shell.js';
import { THREE, setScene, start, QS, cam, view, canvas, tw, ease, plate, project, fit, resize, newScene } from '../../level-kit/stage.js';
import { chime, beep } from '../../level-kit/sound.js';
import { buildReserve, applyLook, reserveLook, mixLook } from '../reserve/reserve.js';
import { G } from '../reserve/common.js';
import { PLACES, CAMERAS, SAMPLES, WATERWAYS, groundAt as rawGround } from '../reserve/layout.js';
import { alive } from '../reserve/alive.js';
import { ambience, mute, voice } from '../reserve/reserve-sound.js';
import { duck as makeDuck } from '../reserve/animals.js';
import { MINE, GUESS, barrier as makeBarrier } from '../reserve/machines.js';
import { playPiece, stop as stopMusic, isOn as musicOn, setOn as setMusic, hush, stage, playing as musicNow } from '../../game/music.js';
import { setSpeed } from '../../engage/base.js';
import { breath } from '../../engage/breath.js';
// what can be pressed, and less clutter (docs/redesign/CLICKABLE-AND-CLUTTER.md, owner 7 Dec 2026; CLICK-AUDIT.md): the shared effects, the corner button and the title
import { watchPressable, cornerButton, makeLures } from '../../pressable/pressable.js';
import { discoveries } from '../../discovery/discovery.js';
import { REWARDS, KEYS, NAMES, DISCOVERIES } from './rewards-data.js';
import { findings, newestFound, LEVEL_NAMES } from '../reserve/findings.js';
import { savedPics, drawings, forgetPics } from '../reserve/finding-pics.js';

// ---- music (game/BRIEF.md "Music") ------------------------------------------------------------------------------------------------------------
// The owner has not chosen music for Wildlife Detective. Until the owner does, the game reuses the pieces the owner chose for Eco Town, through the same
// player as the other games: Flowerbed Fields quietly on the map and in the opening, Summer Sunday in the closing, and none in levels 1 to 6, whose
// own sounds of the river carry them. To change a piece, change its name here.
export const MUSIC = { map: { piece: 'flowerbed-fields', vol: 0.12 }, levels: [{ piece: 'flowerbed-fields', vol: 0.12 }, null, null, null, null, null, null, { piece: 'summer-sunday', vol: 0.12 }],
  home: { piece: 'summer-sunday', vol: 0.12 } };   // home: in The Rescue Plan, from the moment the animals come home (engagement plan, WD-6)

await playerReady;   // which child is playing in this browser is settled before any record is read
const m = mission('wild');

// ---- the levels and where their plates stand -------------------------------------------------------------------------------------------------
export const LEVELS = [
  { id: '0-the-quiet-river', name: 'The Quiet River', place: 'brookLanding', pic: 'boat' },
  { id: '1-night-cameras', name: 'Night Cameras', place: 'hide', pic: 'camera' },
  { id: '2-follow-ripple', name: 'Follow Ripple', place: 'otterHolt', pic: 'paw' },
  { id: '3-rain-on-the-river', name: 'Rain on the River', place: 'boathouseLab', pic: 'tube' },
  { id: '4-the-whole-picture', name: 'The Whole Picture', place: 'lookoutOak', pic: 'map' },
  { id: '5-the-case-board', name: 'The Case Board', place: 'rangerStation', pic: 'board' },
  { id: '6-the-rescue-plan', name: 'The Rescue Plan', place: 'anglersJetty', pic: 'barrier' },
  { id: '7-the-river-at-dawn', name: 'The River at Dawn', place: 'kingfisherBank', pic: 'sun' },
];
const N = LEVELS.length, RESERVE = N, page = (i) => `../levels/${LEVELS[i].id}/index.html`, byPart = (part) => LEVELS.findIndex((L) => L.id === part);
const PARTS = [['colour', 'quiet'], ['cameras'], ['ripple'], ['water'], ['picture'], ['board'], ['rescue'], ['dawn']];
const W = {
  title: 'Wildlife Detective', next: 'Go to the reserve map', goOn: 'Go on', back: 'Wildlife Detective map', hub: 'AI Lab start page', world: 'World map',
  reset: 'Start a new game',
  musicOn: 'Music on', musicOff: 'Music off', notTested: 'Not tested',
  // the case file (WORDS-BACKLOG.md K3 to K8)
  caseFile: 'Case file', caseTitle: 'Your case file', caseClose: 'Close',
  caseOpen: (level) => `Not checked. You can check it in ${level}.`, caseNew: (says) => `Your case file has a new finding: ${says}.`,
};

// ---- what is remembered -------------------------------------------------------------------------------------------------------------------------
const RECORD = 'wildlife.v1', LIST = 'wildlife.game.v1';
const isObj = (o) => o && typeof o === 'object' && !Array.isArray(o);
const readJSON = (k) => { try { const r = JSON.parse(localStorage.getItem(k) || '{}'); return isObj(r) ? r : {}; } catch (e) { return {}; } };
const writeJSON = (k, v) => { try { if (v) localStorage.setItem(k, JSON.stringify(v)); else localStorage.removeItem(k); } catch (e) { /* the levels still play */ } };
const readRecord = () => readJSON(RECORD), writeRecord = (r) => writeJSON(RECORD, r);
const doneOf = () => { const d = readJSON(LIST).done; return Array.isArray(d) ? [...new Set(d.filter((i) => Number.isInteger(i) && i >= 0 && i < N))].sort((a, b) => a - b) : []; };
const writeDone = (list) => writeJSON(LIST, { done: [...list].sort((a, b) => a - b) });
// The Rescue Plan counts as played only when the pool was cleared: level 6 sends "end" only when the child keeps the weed plan
const rescued = (rec) => !!(isObj(rec.rescue) && isObj(rec.rescue.kept) && rec.rescue.clear === true);
const triedRescue = (rec) => !!(isObj(rec.rescue) && Array.isArray(rec.rescue.tries) && rec.rescue.tries.length);
let played = doneOf();
const has = (i, list = played) => list.includes(i);
const isOpen = (i, list = played, rec = readRecord()) => i === 0 || (has(i - 1, list) && (i !== 7 || rescued(rec)));
// how far along the order the child is: the number of levels finished one after another from the opening
const stageOf = (list) => { let k = 0; while (k < N && list.includes(k)) k++; return k; };

// ---- what Florence says on the map (game/BRIEF.md, word for word; placeholders) -------------------------------------------------------------------
const NUM = ['No', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight'];
function florence(list, rec) { const base = florenceBase(list, rec), st = stageOf(list), nf = st >= 1 && st <= 5 ? newestFound(rec) : null;
  return nf ? `${base} ${W.caseNew(nf.says)}` : base; }
function florenceBase(list, rec) { const st = stageOf(list);
  if (st >= 8) return 'Riverbend Reserve is alive. Your notebook is on the shelf in the Hide.';
  if (st === 7) { const rs = rec.rescue || {}; return `Kingfisher Pool is open water again. The River at Dawn is open at Kingfisher Bank.${rs.patch ? ' A new patch of carpet weed has started at the Reedbeds.' : ''}`; }
  if (st === 6 && triedRescue(rec)) return 'Kingfisher Pool still has no fish. The Rescue Plan is still open.';
  if (st === 6) return 'Your theory flies on the Ranger Station. The Rescue Plan is open at the angler\'s jetty.';
  if (st === 5) return 'The mist has gone, and your ring lies round the trouble. The Case Board is open at the Ranger Station.';
  if (st === 4) return 'Your tubes stand where you took them. The Whole Picture is open at the Lookout Oak.';
  if (st === 3) return 'Ripple\'s real way is on the river in your colour. The Tracker\'s guess is in violet dots. Rain on the River is open at the Boathouse Lab.';
  if (st === 2) return 'Your photographs are pinned at the six cameras. Ripple did not come to the pool. Follow Ripple is open at the Otter Holt.';
  const q = Array.isArray(rec.quiet) ? rec.quiet.filter((k) => k !== 'dragonfly').length : 4, n = Math.max(1, Math.min(8, q || 4));
  return `${NUM[n]} ${n === 1 ? 'thing is' : 'things are'} missing from Kingfisher Pool. Night Cameras is open at the Hide.`; }
const whyLocked = (i) => `First play ${LEVELS[Math.max(0, Math.min(i - 1, stageOf(played)))].name}.`;

// ---- what the record makes the reserve look like ----------------------------------------------------------------------------------------------------
const colourOf = (rec) => MINE[rec.colour] || MINE.turquoise;
const BASE_CLEAR = ['rangerStation', 'northGate', 'brookLanding'];
function clearedOf(list, rec) { const st = stageOf(list); if (st >= 5) return 'all'; const c = [...BASE_CLEAR];
  if (st >= 1) c.push('anglersJetty'); if (st >= 2) c.push('C1', 'C2', 'C3', 'C4', 'C5', 'C6', 'hide'); if (st >= 3) c.push('otterHolt', 'fork', 'footbridge', 'upperRiffle');
  if (st >= 4) { const s = isObj(rec.water) && Array.isArray(rec.water.sampled) ? rec.water.sampled.filter((k) => SAMPLES[k]) : []; c.push(...s, 'boathouseLab'); }
  return c; }
function lookOf(list, rec) { const st = stageOf(list), i = st >= 8 ? 7 : st === 6 && triedRescue(rec) ? 6 : st - 1; return lookAt(i); }
// (plan round 1, item 6) the map is never darker or greyer than the level just finished deserved: after the opening the dawn mist is mixed 45 percent
// towards clear dawn (the mist of not knowing still lies over places not yet visited), and after Follow Ripple the dusk is amber (k 0.15), not blue
// (plan round 2, item 3) after The Case Board the map is late afternoon turning gold (after-rain mixed 0.6 towards sunset), not evening-indoors. Then one
// rule for every stage: the map's mean brightness above Florence's band is between 100 and 185 of 255. A stage under 100 is mixed 0.2 (then 0.4) towards
// clear dawn, a stage over 185 is mixed 0.2 towards after-rain. FIX holds the mixes the measurements needed (NOTES.md, "Round 2, map").
const FIX = {};
function lookAt(i) { const o = lookBase(i), f = FIX[Math.max(-1, Math.min(7, i))]; if (!f) return o; return { name: o.name, L: mixLook(o.L, reserveLook(f[0]), f[1]) }; }
function lookBase(i) { if (i < 0) return { name: 'dawn-mist', L: reserveLook('dawn-mist') }; if (i === 0) return { name: 'dawn-mist', L: mixLook(reserveLook('dawn-mist'), reserveLook('dawn-clear'), 0.45) };
  if (i === 1) return { name: 'dawn-clear', L: reserveLook('dawn-clear') }; if (i === 2) return { name: 'dusk', L: reserveLook('dusk', { k: 0.15 }) };
  if (i === 3) return { name: 'after-rain', L: mixLook(reserveLook('rain'), reserveLook('after-rain'), 0.45) }; if (i === 4) return { name: 'after-rain', L: reserveLook('after-rain') };
  if (i === 5) return { name: 'sunset', L: mixLook(reserveLook('after-rain'), reserveLook('sunset'), 0.6) }; if (i === 6) return { name: 'sunset', L: reserveLook('sunset') };
  return { name: 'dawn-bright', L: reserveLook('dawn-bright') }; }
function weedOf(list, rec) { if (rescued(rec)) return rec.rescue.patch ? 'patch' : 'none'; if (triedRescue(rec) && stageOf(list) >= 6) return 'grown'; return 'today'; }
const lifeOf = (list) => (has(7, list) ? 'full' : 'quiet');

// ---- the page --------------------------------------------------------------------------------------------------------------------------------
setPlace({ number: 5, town: W.title, level: '', label: '' });
document.body.insertAdjacentHTML('beforeend', '<div class="play ui" id="play" hidden><div id="hold"></div></div>');
$('view').insertAdjacentHTML('beforeend', `<div class="wdsay" id="wdsay" hidden></div>`);
const app = document.querySelector('.app');
// The top bar is gone, and there is no drop-down list (owner, 8 Dec 2026). Owner, 12 Dec 2026 (BACKLOG-4-6-SHARED-PLAN.md, section 3.3): on the map, "Start a
// new game" and the music are small ordinary buttons in a row at the top right (#mapbar, game.css), never the next press, and the round globe button at the top
// left goes up to the world map, where "AI Lab start page" now is; the plates keep clear of both (unclutter). Over a level, the corner
// holds one round button with a picture of a map, which goes back to the reserve map. The opening of a new game fills the whole page and has none, as before.
let foundBtn = null; const showFoundBtn = () => { foundBtn.hidden = !hasDiscoveries({ id: 'wild', D: DISCOVERIES }); };
{ const bar = document.createElement('div'); bar.id = 'mapbar'; $('view').append(bar);
  const add = (text, press) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'btn'; b.textContent = text(); b.onclick = () => { press(); b.textContent = text(); }; bar.append(b); };
  add(() => W.reset, () => startAgain());
  add(() => (musicOn() ? W.musicOn : W.musicOff), () => { setMusic(!musicOn()); music(); });
  // (BACKLOG-PLAN.md 1.7) "Case file" stands after "My discoveries": the row is My discoveries, Case file, Start a new game, music
  const cf = document.createElement('button'); cf.type = 'button'; cf.className = 'btn case-open'; cf.textContent = W.caseFile; cf.onclick = () => openCaseFile(); bar.prepend(cf);
  // (PART-2-PLAN.md 9.1) "My discoveries" is this page's own button: the postcard and the badge once the mission is complete, and the book of what was found
  foundBtn = document.createElement('button'); foundBtn.type = 'button'; foundBtn.className = 'btn'; foundBtn.textContent = DISCOVERIES.words.myDiscoveries; foundBtn.onclick = () => showFound(); bar.prepend(foundBtn); showFoundBtn(); }
// (BACKLOG-PLAN.md section 2) the discovery glass in the map's band; the module adds no button of its own
const disc = discoveries(DISCOVERIES, { names: NAMES });
const globe = cornerButton({ into: $('view'), icon: 'world', says: W.world, label: W.world, buttonClass: 'btn', map: () => { if (busy || performance.now() < guardUntil) return; location.href = '../../world/index.html?from=wild'; } });   // (14 Dec 2026) a double click on the map button over a level lands on the globe in the same corner: the globe waits as the plates do
globe.el.classList.add('map-globe');
const playCorner = cornerButton({ into: $('play'), buttonClass: 'btn', label: W.back, says: W.back, map: () => { if (playing === RESERVE) leaveReserve(); else leave(); } });
// the plates that can be pressed: the open plate is the one next press (the shared turning outline); a finished plate can be played again and is quiet
// (reserve/click.css); a locked plate has no box at all. While a sheet is over the map ("My discoveries", the question of "Start a new game" or the reveal), the plates
// are out of sight. The small buttons of the map are pressable but never the next press.
// (started once this module has run to its end, because the test below reads "playing" and "busy", which are declared further down)
setTimeout(() => watchPressable({ press: '.plate.wdp.open, #mapbar .btn, #tray .btn', next: '.plate.wdp.open, #tray .btn.sun', sparkles: false,
  off: (el) => playing >= 0 || (el.classList.contains('plate') && (busy || el.classList.contains('away'))) }), 0);
// A finished plate can be pressed to play its part again, but it is not the point now: it is "quiet" (still, with no glow and no shine,
// reserve/click.css). The shared code has no quiet kind, so these plates are marked here and the shared watcher leaves them alone (data-press-own).
function quietPlates() { for (const el of document.querySelectorAll('.plate.wdp.played')) { el.dataset.pressOwn = '';
  const v = playing >= 0 || busy || el.classList.contains('away') ? 'off' : 'quiet'; if (el.dataset.press !== v) el.dataset.press = v; } }
setInterval(quietPlates, 260);

// ---- the camera of the map: from the west, as the direction asks, and steep enough to hold the Ranger Station in the north (left) and the Reedbeds
// in the south (right). The reserve's sample view (eye -80, 44, 8) left the Ranger Station out of the picture; this one was chosen from test pictures
// (pictures/try/, QUESTIONS.md).
// (plan round 1, item 6, 8 Dec 2026) the camera now stands above the North Gate and looks south down the river to the sea. These are the plan's starting
// values; they have not yet been tuned by the plan's rule (only the eye's height, 38 to 58, and its distance back along the same line), because the
// pictures for tuning could not be taken (NOTES.md, "Plan round 1"). The earlier camera from the west was eye (-58, 66, -6), aim (-10, 0, -7).
// (plan round 2, item 3, 9 Dec 2026) the camera is fixed at the main session's test view "d" (pictures/try/r1-cam-d-h58back.jpg), in which the Ranger
// Station is whole at the bottom middle. There is no further tuning. The shadows cover the land in view (CENTRE, HALF), and the haze is 0.30.
const EYE = [-58.4, 58, -122.6], AT = [6, 0, 20]; let FOV = 44;
if (QS.has('cam')) { const v = QS.get('cam').split(',').map(Number); if (v.length === 7 && v.every(Number.isFinite)) { EYE.splice(0, 3, ...v.slice(0, 3)); AT.splice(0, 3, ...v.slice(3, 6)); FOV = v[6]; } }
const CENTRE = [0, 0], HALF = QS.has('half') ? +QS.get('half') : 110, HAZE = QS.has('haze') ? +QS.get('haze') : 0.30;
const LOOKOPT = { centre: CENTRE, half: HALF, haze: HAZE };
let map = null, busy = false, guardUntil = 0, sayTimer = 0;

// the small pictures on the plates, drawn once on a canvas
function plateArt(kind) {
  const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d');
  const g = x.createLinearGradient(0, 0, 0, 128); g.addColorStop(0, '#bfe0f0'); g.addColorStop(1, '#7fb99a'); x.fillStyle = g; x.beginPath(); x.roundRect(0, 0, 128, 128, 20); x.fill();
  const W2 = '#2f6a8f', INK = '#2a2118';
  x.lineJoin = 'round'; x.lineCap = 'round';
  if (kind === 'boat') { x.fillStyle = W2; x.fillRect(0, 84, 128, 44); x.fillStyle = '#c96a3a'; x.beginPath(); x.moveTo(16, 74); x.lineTo(112, 74); x.lineTo(96, 96); x.lineTo(30, 96); x.fill(); x.fillStyle = '#f4efe4'; x.fillRect(60, 30, 5, 44); x.beginPath(); x.moveTo(66, 32); x.lineTo(98, 66); x.lineTo(66, 66); x.fill(); }
  else if (kind === 'camera') { x.fillStyle = '#4a5a3a'; x.beginPath(); x.roundRect(28, 34, 72, 62, 10); x.fill(); x.fillStyle = '#1a1e22'; x.beginPath(); x.arc(64, 62, 18, 0, 7); x.fill(); x.fillStyle = '#7fd0ff'; x.beginPath(); x.arc(64, 62, 8, 0, 7); x.fill(); x.fillStyle = '#e04a3a'; x.beginPath(); x.arc(88, 44, 4, 0, 7); x.fill(); x.fillStyle = '#5a4630'; x.fillRect(58, 96, 12, 32); }
  else if (kind === 'paw') { x.fillStyle = '#5a3a24'; x.beginPath(); x.ellipse(64, 78, 24, 20, 0, 0, 7); x.fill(); for (const [a, b] of [[34, 48], [52, 36], [76, 36], [94, 48]]) { x.beginPath(); x.ellipse(a, b, 9, 11, 0, 0, 7); x.fill(); } }
  else if (kind === 'tube') { x.fillStyle = W2; x.fillRect(0, 96, 128, 32); x.fillStyle = 'rgba(255,255,255,0.75)'; x.beginPath(); x.roundRect(48, 16, 32, 96, 14); x.fill(); x.fillStyle = '#6fc6a8'; x.beginPath(); x.roundRect(52, 56, 24, 52, 10); x.fill(); x.fillStyle = INK; x.fillRect(44, 12, 40, 10); }
  else if (kind === 'map') { x.fillStyle = '#e9e0c8'; x.beginPath(); x.moveTo(14, 22); x.lineTo(50, 14); x.lineTo(80, 24); x.lineTo(114, 16); x.lineTo(114, 106); x.lineTo(80, 114); x.lineTo(50, 104); x.lineTo(14, 112); x.fill(); x.strokeStyle = W2; x.lineWidth = 8; x.beginPath(); x.moveTo(70, 20); x.bezierCurveTo(50, 50, 84, 70, 58, 108); x.stroke(); x.strokeStyle = '#e8558e'; x.lineWidth = 5; x.beginPath(); x.arc(66, 70, 20, 0, 7); x.stroke(); }
  else if (kind === 'board') { x.fillStyle = '#a8865f'; x.fillRect(14, 20, 100, 84); x.fillStyle = '#c9a77a'; x.fillRect(20, 26, 88, 72); x.fillStyle = '#fff8e8'; x.fillRect(28, 34, 28, 22); x.fillRect(70, 40, 28, 22); x.fillRect(42, 68, 30, 22); x.strokeStyle = '#e04a3a'; x.lineWidth = 3; x.beginPath(); x.moveTo(42, 45); x.lineTo(84, 51); x.lineTo(57, 79); x.stroke(); }
  else if (kind === 'barrier') { x.fillStyle = W2; x.fillRect(0, 60, 128, 68); for (let k = 0; k < 7; k++) { x.fillStyle = k % 2 ? '#f0ede6' : '#c9562e'; x.fillRect(8 + k * 16, 70, 16, 12); } x.fillStyle = '#6a9a3a'; for (let k = 0; k < 9; k++) { x.beginPath(); x.ellipse(14 + k * 13, 104, 8, 4, 0, 0, 7); x.fill(); } }
  else if (kind === 'sun') { const q = x.createRadialGradient(64, 70, 4, 64, 70, 50); q.addColorStop(0, 'rgba(255,240,190,1)'); q.addColorStop(1, 'rgba(255,240,190,0)'); x.fillStyle = q; x.fillRect(0, 0, 128, 128); x.fillStyle = '#ffcf6a'; x.beginPath(); x.arc(64, 78, 22, Math.PI, 0); x.fill(); x.fillStyle = W2; x.fillRect(0, 78, 128, 50); x.fillStyle = '#2a8ccf'; x.beginPath(); x.moveTo(30, 54); x.lineTo(52, 46); x.lineTo(46, 58); x.fill(); }
  return c.toDataURL('image/png'); }
const ARTS = {}; const artOf = (k) => (ARTS[k] = ARTS[k] || plateArt(k));

// ---- the map scene -------------------------------------------------------------------------------------------------------------------------------
const groundY = (x, z) => Math.max(0.15, Math.round(rawGround(x, z) / 0.3) * 0.3);
function makeMap(list, rec, life = lifeOf(list)) {
  const s = newScene(140); Object.assign(s, { eye: [...EYE], at: [...AT], fov: FOV, minAspect: 1.6 }); cam.near = 0.5;
  const look = lookOf(list, rec); applyLook(s, look.L, LOOKOPT);
  const st = PLACES.rangerStation, mw = PLACES.meadow;
  const R = buildReserve(s, { weed: weedOf(list, rec), cleared: clearedOf(list, rec), life, large: true,
    people: { ranger: [st.x - 2.4, 1.72, st.z + 4.6, 0], angler: 'jettyAngler', scientist: 'deckScientist', family: [mw.stand[0] + 3, groundY(mw.stand[0] + 3, mw.stand[1] + 2), mw.stand[1] + 2, 0.6] } });
  applyLook(s, look.L, LOOKOPT);
  const M = { s, R, life, look, plates: [], marks: null, alive: alive(s, R), lures: makeLures(THREE, cam, canvas) };
  const POST = new THREE.MeshLambertMaterial({ color: '#6a4a2e' });
  for (let i = 0; i < N; i++) { const P = PLACES[LEVELS[i].place], gy = R.groundAt(P.x, P.z), post = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.28, 1, 8), POST); post.castShadow = true; s.g.add(post);
    const p = plate(s, '', [P.x, gy + 5, P.z], 'wdp'); p.el.addEventListener('click', () => clickPlate(i));
    const pl = { i, post, p, key: '', at: [P.x, gy, P.z] };
    // the open plate's post stands in a pulsing yellow ring, so that it can be found among the trees (CLICK-AUDIT.md; no beam, owner 8 Dec 2026)
    pl.lure = M.lures.add(s.g, { x: P.x, y: gy, z: P.z, r: 2.2, beam: 0, can: () => map === M && playing < 0 && !busy && pl.key === 'open' });
    pl.place = (h, dx = 0, dz = 0) => { pl.last = [h, dx, dz]; const x = pl.at[0] + dx, z = pl.at[2] + dz, g = pl.at[1]; post.scale.y = Math.max(0.001, h); post.position.set(x, g + h / 2, z); p.pos.set(x, g + h, z); pl.lure.g.position.set(x, g + 0.1, z); };
    pl.place(6); M.plates.push(pl); }
  M.marks = buildMarks(M);
  const T0 = performance.now();
  brightCarpet(R);
  s.tick = (t, dt) => { R.tick(t, dt); M.marks.tick(t); M.lures.tick(t); if (M.pool) M.pool.tick(t);
    if (map === M && !busy && playing < 0) { const a = (2 * Math.PI / 180) * Math.sin(t * 2 * Math.PI / 100), ox = EYE[0] - AT[0], oz = EYE[2] - AT[2]; s.eye = [AT[0] + ox * Math.cos(a) + oz * Math.sin(a), EYE[1], AT[2] - ox * Math.sin(a) + oz * Math.cos(a)]; fit(); }
    if (speech.who) placeSpeech(); };
  void T0; return M; }

// ---- the marks of the child's work on the map (game/BRIEF.md "What each level leaves on the map"; QUESTIONS.md says how each is read) ----------------
const glowMat = (hex, k = 1.6) => new THREE.MeshBasicMaterial({ color: new THREE.Color(hex).multiplyScalar(k), toneMapped: false });
const tube = (pts, r, mat, y = 0.35) => { const v = pts.map(([x, z]) => new THREE.Vector3(x, y, z)); return new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(v), Math.max(24, v.length * 12), r, 8, false), mat); };
function along(pts, step) { const out = []; for (let i = 0; i < pts.length - 1; i++) { const [x0, z0] = pts[i], [x1, z1] = pts[i + 1], L = Math.hypot(x1 - x0, z1 - z0), n = Math.max(1, Math.round(L / step)); for (let k = 0; k < n; k++) out.push([x0 + (x1 - x0) * k / n, z0 + (z1 - z0) * k / n]); } out.push(pts[pts.length - 1]); return out; }
const GUESS_WAYS = { pool: [[-12, -8.6], [-8, -3], [-7.2, 1.5], [-3, 8], [2, 14], [5, 18]], holt: [[1.2, -27], [0.4, -21], [-2.2, -15], [-6.4, -11], [-12, -9]] };
const BARS = { above: [[-12.4, -4], [17, -4]], brook: [[-20, 0.3], [-20, 5.5]], below: [[-6.8, 37], [8.0, 37]] };
const THREADS = { cameras: () => [CAMERAS.C4.x, CAMERAS.C4.z], ripple: () => [PLACES.otterHolt.x, PLACES.otterHolt.z], water: () => [SAMPLES.S4.x, SAMPLES.S4.z], air: () => [PLACES.lookoutOak.x, PLACES.lookoutOak.z] };
function symbolTex(kind, col) { const c = document.createElement('canvas'); c.width = 96; c.height = 112; const x = c.getContext('2d');
  x.fillStyle = '#fbf8f0'; x.fillRect(0, 0, 96, 112); x.fillStyle = '#1c3a2c'; x.fillRect(8, 8, 80, 74); x.fillStyle = col; x.fillRect(0, 92, 96, 20);
  x.strokeStyle = '#ffffff'; x.lineWidth = 9; x.lineCap = 'round'; x.lineJoin = 'round'; x.fillStyle = '#ffffff'; x.beginPath();
  if (kind === 'agree') { x.moveTo(26, 46); x.lineTo(42, 62); x.lineTo(72, 28); x.stroke(); }
  else if (kind === 'else') { x.moveTo(24, 34); x.lineTo(68, 34); x.moveTo(58, 24); x.lineTo(70, 34); x.lineTo(58, 44); x.moveTo(72, 58); x.lineTo(28, 58); x.moveTo(38, 48); x.lineTo(26, 58); x.lineTo(38, 68); x.stroke(); }
  else { x.font = 'bold 60px sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('?', 48, 48); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; }
function theoryTex(which, col) { const c = document.createElement('canvas'); c.width = 128; c.height = 80; const x = c.getContext('2d'); x.fillStyle = col; x.fillRect(0, 0, 128, 80); x.fillStyle = '#fbf8f0'; x.beginPath(); x.roundRect(30, 10, 68, 60, 8); x.fill();
  if (which === 'weed') { x.fillStyle = '#5c8a2a'; for (let k = 0; k < 6; k++) { x.beginPath(); x.ellipse(42 + (k % 3) * 22, 30 + Math.floor(k / 3) * 20, 10, 6, 0, 0, 7); x.fill(); } }
  else if (which === 'pipe') { x.fillStyle = '#7a7f86'; x.fillRect(38, 26, 40, 12); x.fillStyle = '#d07a2a'; x.beginPath(); x.moveTo(76, 40); x.quadraticCurveTo(86, 56, 76, 62); x.quadraticCurveTo(66, 56, 76, 40); x.fill(); }
  else { x.fillStyle = '#5a3a24'; x.beginPath(); x.ellipse(64, 48, 12, 10, 0, 0, 7); x.fill(); for (const [a, b] of [[48, 32], [58, 24], [70, 24], [80, 32]]) { x.beginPath(); x.ellipse(a, b, 5, 6, 0, 0, 7); x.fill(); } }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; }
function buildMarks(M) {
  const { s, R } = M; let root = new THREE.Group(); s.g.add(root); let groups = {}, state = { list: [], rec: {} }, notTags = [];
  const pulse = [];
  function clearAll() { s.g.remove(root); root = new THREE.Group(); s.g.add(root); groups = {}; pulse.length = 0; for (const t of notTags) { t.el.remove(); const k = s.plates.indexOf(t); if (k >= 0) s.plates.splice(k, 1); } notTags = []; }
  const G0 = (i) => { const g = new THREE.Group(); root.add(g); groups[i] = g; return g; };
  function set(rec, list) { clearAll(); state = { list, rec }; const h = (i) => list.includes(i), col = colourOf(rec);
    // 0. the opening: a pennant in the child's colour flies from the Ranger Station's roof
    if (h(0)) { const g = G0(0), [px, py, pz] = R.buildings.station.pennant; const pole = new THREE.Mesh(new THREE.BoxGeometry(0.3, 5.2, 0.3), new THREE.MeshLambertMaterial({ color: '#4a3a2a' })); pole.position.set(px, py + 2.6, pz); g.add(pole);
      const sh = new THREE.Shape(); sh.moveTo(0, 0); sh.lineTo(5.6, -1.3); sh.lineTo(0, -2.6); const flag = new THREE.Mesh(new THREE.ShapeGeometry(sh), new THREE.MeshLambertMaterial({ color: col, side: THREE.DoubleSide, emissive: new THREE.Color(col).multiplyScalar(0.35) }));
      flag.position.set(px + 0.1, py + 5.1, pz); g.add(flag); pulse.push((t) => { flag.rotation.y = Math.sin(t * 1.6) * 0.25; }); g.userData.spots = [[px, py + 5.4, pz], [px + 3.6, py + 3.2, pz]]; }
    // 1. Night Cameras: a soft halo at each camera that took one of the photographs, and the last photograph from it pinned beside it in the child's
    //    colour, with a tick where the child agreed with Spotter, two arrows where the child chose something else, and a question mark for "Nobody can tell"
    if (h(1)) { const g = G0(1), photos = isObj(rec.cameras) && Array.isArray(rec.cameras.photos) ? rec.cameras.photos : [], last = {};
      for (const p of photos) { if (!p || !p.answer || typeof p.camera !== 'string') continue; const id = Object.keys(CAMERAS).find((k) => p.camera.startsWith(CAMERAS[k].name)); if (id) last[id] = p; }
      if (!Object.keys(last).length) for (const id of Object.keys(CAMERAS)) last[id] = { answer: 'agree' };
      g.userData.spots = [];
      for (const [id, p] of Object.entries(last)) { const C = CAMERAS[id], y = R.groundAt(C.x, C.z);
        const halo = new THREE.Mesh(new THREE.TorusGeometry(2.2, 0.22, 8, 32), glowMat(col, 1.4)); halo.rotation.x = Math.PI / 2; halo.position.set(C.x, y + 0.4, C.z); g.add(halo); pulse.push((t) => { halo.scale.setScalar(1 + Math.sin(t * 2 + C.x) * 0.08); });
        const card = new THREE.Sprite(new THREE.SpriteMaterial({ map: symbolTex(p.answer, col), toneMapped: false })); card.scale.set(3.4, 4.0, 1); card.position.set(C.x, y + 5.2, C.z); g.add(card);
        const stick = new THREE.Mesh(new THREE.BoxGeometry(0.12, 3.2, 0.12), new THREE.MeshLambertMaterial({ color: '#4a3a2a' })); stick.position.set(C.x, y + 1.6, C.z); g.add(stick); g.userData.spots.push([[C.x, y + 7.2, C.z], [C.x, y + 3.2, C.z]]); } }
    // 2. Follow Ripple: the Tracker's two guessed ways in violet dots, Ripple's real way in the child's colour, the canoe's own way as a thin white line,
    //    and the canoe drawn up at the Upper Riffle where the chase ended
    if (h(2)) { const g = G0(2), rp = isObj(rec.ripple) ? rec.ripple : {}, dot = new THREE.SphereGeometry(0.42, 10, 8), vm = glowMat(GUESS, 1.3);
      for (const way of Object.values(GUESS_WAYS)) for (const [x, z] of along(way, 2.2)) { const d = new THREE.Mesh(dot, vm); d.position.set(x, 0.5, z); g.add(d); }
      const real = [...WATERWAYS.holtToFootbridge, ...WATERWAYS.footbridgeToRiffle.slice(1)]; g.add(tube(real, 0.55, glowMat(col, 1.5), 0.45));
      const mine = [...(rp.fork === 'guess' ? [...WATERWAYS.holtToPool, ...[...WATERWAYS.holtToPool].reverse().slice(1)] : [...WATERWAYS.holtToFork, ...[...WATERWAYS.holtToFork].reverse().slice(1)]), ...WATERWAYS.holtToFootbridge.slice(1), ...WATERWAYS.footbridgeToRiffle.slice(1)];
      g.add(tube(mine.map(([x, z]) => [x + 1.1, z + 0.6]), 0.18, glowMat('#ffffff', 1.1), 0.5));
      const end = WATERWAYS.footbridgeToRiffle[WATERWAYS.footbridgeToRiffle.length - 1]; const cn = R.machines.canoe; if (cn) { cn.userData.home = cn.userData.home || cn.position.clone(); cn.position.set(end[0] - 3, cn.position.y, end[1] + 2); }
      g.userData.spots = [real.map(([x, z]) => [x, 0.5, z])]; }
    else if (R.machines.canoe && R.machines.canoe.userData.home) R.machines.canoe.position.copy(R.machines.canoe.userData.home);
    // 3. Rain on the River: a glowing tube in the child's colour stands at each place the child took a sample, a "Not tested" tag at each place left
    //    untested, and Buoy 3 lifted out of the water if the child lifted it to look
    if (h(3)) { const g = G0(3), wt = isObj(rec.water) ? rec.water : {}, sampled = Array.isArray(wt.sampled) ? wt.sampled.filter((k) => SAMPLES[k]) : ['S1', 'S2', 'S4'];
      const untested = Object.keys(SAMPLES).filter((k) => !sampled.includes(k)); g.userData.spots = [];
      for (const k of sampled) { const S = SAMPLES[k], gl = new THREE.Mesh(new THREE.CylinderGeometry(0.75, 0.75, 3.2, 14), new THREE.MeshLambertMaterial({ color: '#eaf6f8', transparent: true, opacity: 0.55 })); gl.position.set(S.x, 1.6, S.z); g.add(gl);
        const fill = new THREE.Mesh(new THREE.CylinderGeometry(0.58, 0.58, 2.0, 14), glowMat(col, 1.5)); fill.position.set(S.x, 1.05, S.z); g.add(fill); const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.85, 0.85, 0.4, 14), new THREE.MeshLambertMaterial({ color: '#2a2118' })); cap.position.set(S.x, 3.35, S.z); g.add(cap);
        g.userData.spots.push([[S.x, 3.8, S.z], [S.x, 0, S.z]]); }
      // (plan round 1) an untested place has a thin grey post, as in The Whole Picture, with its "Not tested" tag on top, so the tag never floats alone
      for (const k of untested) { const S = SAMPLES[k], post = new THREE.Mesh(new THREE.BoxGeometry(0.3, 5.6, 0.3), new THREE.MeshLambertMaterial({ color: '#8a90a0' })); post.position.set(S.x, 2.5, S.z); g.add(post);
        const tag = plate(s, W.notTested, [S.x, 5.4, S.z], 'wdnot'); tag.el.classList.toggle('hid', !tagsOn()); notTags.push(tag); if (s === mapSceneNow()) $('plates').append(tag.el); }
      const B3 = R.machines.buoys && R.machines.buoys.B3; if (B3 && B3.lift) { const want = !!(wt.buoy3 && wt.buoy3.lifted); if (B3.userData.up !== want) { B3.userData.up = want; B3.lift(want); } } }
    else { const B3 = R.machines.buoys && R.machines.buoys.B3; if (B3 && B3.userData.up) { B3.userData.up = false; B3.lift(false); } }
    // 4. The Whole Picture: the child's ring lies on the water round the trouble, with a lit thread to it from each kind of evidence the child joined
    if (h(4)) { const g = G0(4), pc = isObj(rec.picture) ? rec.picture : {}, rg = isObj(pc.ring) && Number.isFinite(+pc.ring.x) ? pc.ring : { x: 0, z: 15, r: 17.5 }, r = Math.max(4, Math.min(40, +rg.r || 17.5));
      const ring = new THREE.Mesh(new THREE.TorusGeometry(r, 0.45, 8, 96), glowMat(col, 1.6)); ring.rotation.x = Math.PI / 2; ring.position.set(+rg.x, 0.6, +rg.z); g.add(ring);
      const th = isObj(pc.threads) ? pc.threads : { cameras: true, ripple: true, water: true, air: true };
      for (const [k, at] of Object.entries(THREADS)) { if (!th[k]) continue; const [x, z] = at(), a = new THREE.Vector3(x, 3, z), b = new THREE.Vector3(+rg.x, 0.8, +rg.z), m = a.clone().lerp(b, 0.5); m.y += 6;
        g.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(a, m, b), 40, 0.16, 6, false), glowMat(col, 1.3))); }
      g.userData.spots = [Array.from({ length: 12 }, (_, k) => [+rg.x + Math.cos(k / 12 * Math.PI * 2) * r, 0.6, +rg.z + Math.sin(k / 12 * Math.PI * 2) * r])]; g.userData.ring = [+rg.x, +rg.z, r]; }
    // 5. The Case Board: a second flag under the first, with a picture of the theory the child pinned; the Station's windows are lit
    if (h(5)) { const g = G0(5), [px, py, pz] = R.buildings.station.pennant, which = isObj(rec.board) && ['weed', 'pipe', 'hunter'].includes(rec.board.pinned) ? rec.board.pinned : 'weed';
      const f = new THREE.Mesh(new THREE.PlaneGeometry(3.0, 1.9), new THREE.MeshBasicMaterial({ map: theoryTex(which, col), side: THREE.DoubleSide, toneMapped: false })); f.position.set(px + 1.7, py + 1.35, pz); g.add(f);
      pulse.push((t) => { f.rotation.y = Math.sin(t * 1.4 + 1) * 0.22; }); g.userData.spots = [[px, py + 3.4, pz], [px + 3.2, py + 1.4, pz]];
      for (const l of R.buildings.station.lights) l.intensity = Math.max(l.intensity, 6); }
    // 6. The Rescue Plan: the barrier the child kept stays across the river
    if (rescued(rec)) { const g = G0(6), pts = BARS[rec.rescue.kept.barrier] || BARS[rec.rescue.barrier]; if (pts) { const b = makeBarrier(g, pts); g.userData.spots = [pts.map(([x, z]) => [x, 0.5, z])]; void b; } }
    for (const [i, g] of Object.entries(groups)) g.userData.level = +i; }
  function tick(t) { for (const f of pulse) f(t); }
  const spots = () => { const out = []; for (const g of Object.values(groups)) { const sp = g.userData.spots; if (!sp || !sp.length) continue; if (Array.isArray(sp[0][0])) out.push(...sp); else out.push(sp); } return out; };
  return { set, tick, spots, get groups() { return groups; }, get tags() { return notTags; }, get state() { return state; } };
}
const mapSceneNow = () => (map && playing < 0 ? map.s : null);

// (plan round 2, item 3) "Not tested": the tag's words show for 4 seconds when the map arrives after Rain on the River, and afterwards only while the
// pointer is within 60 pixels of its post. The post itself always stays.
let notUntil = 0, lastPtr = null;
const tagsOn = () => performance.now() < notUntil;
function segDist([px, py], [ax, ay], [bx, by]) { const dx = bx - ax, dy = by - ay, L = dx * dx + dy * dy, k = L ? Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / L)) : 0; return Math.hypot(px - ax - dx * k, py - ay - dy * k); }
function tagsShow() { if (!map || playing >= 0) return; const r = canvas.getBoundingClientRect(), on = tagsOn();
  for (const t of map.marks.tags) { let near = on; if (!near && lastPtr) near = segDist(lastPtr, project(t.pos.x, t.pos.y, t.pos.z, r), project(t.pos.x, 0, t.pos.z, r)) <= 60; t.el.classList.toggle('hid', !near); } }
addEventListener('pointermove', (e) => { lastPtr = [e.clientX, e.clientY]; tagsShow(); });
setInterval(tagsShow, 200);
// ---- (plan round 2, item 6) the life that returns, seen from the map. Map only: the reserve's files are not changed, and the levels never see this ----------
// Before the pool is cleared the carpet on the map is the bright green of the rafts. After it is cleared three ducks cross the pool, each with a wake
// behind it; the kingfisher dives at the pool every 12 seconds with a white splash; and the heron stands at the river's edge in the lower third of the
// picture, large enough to be seen from the map. All three answer the pointer: the ducks quack and scatter 2 units, the heron lifts its head, the
// kingfisher gives its call. None has an outline or a yellow fill. ?heron=x,z,scale,turn tries another place for the heron (for checking only).
const LIFE = { ducks: [[4, 14.6, 13, 2.2], [3, 18.6, 12, 2.6], [5, 22.2, 11, 2.0]], speed: 1.6, wake: 7.5, perch: [16.25, 2.62, -10.8], dive: [8, 15], heron: [8, -76, 2.8, -1.4], first: 2, every: 12, wakePx: 34 };
if (QS.has('heron')) { const v = QS.get('heron').split(',').map(Number); if (v.length === 4 && v.every(Number.isFinite)) LIFE.heron = v; }
function brightCarpet(R) { const m = R.weed && R.weed.mesh; if (!m || m.userData.mapTint) return; const old = m.material;
  const nm = new THREE.MeshLambertMaterial({ color: '#8cc23e', emissive: '#2e4c0a' }); nm.onBeforeCompile = old.onBeforeCompile; m.material = nm; m.userData.mapTint = true; }
function wakeTex() { const c = document.createElement('canvas'); c.width = 64; c.height = 256; const x = c.getContext('2d');
  // the duck is at the bottom of the picture; two lines of foam spread from it and fade away behind
  for (const s of [-1, 1]) { const g = x.createLinearGradient(0, 256, 0, 0); g.addColorStop(0, 'rgba(255,255,255,0.95)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.strokeStyle = g; x.lineWidth = 7; x.lineCap = 'round';
    x.beginPath(); x.moveTo(32, 250); x.lineTo(32 + s * 28, 4); x.stroke(); }
  const g2 = x.createLinearGradient(0, 256, 0, 120); g2.addColorStop(0, 'rgba(255,255,255,0.55)'); g2.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g2; x.fillRect(26, 120, 12, 136);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; }
function poolLife(M, rec) { const want = rescued(rec); if (!!M.pool === want) return; if (!want) { M.pool.stop(); M.pool = null; return; } M.pool = makePoolLife(M); }
function makePoolLife(M) { const { s, R } = M, A = R.animals || {}, g = new THREE.Group(); s.g.add(g); const made = [], T0 = { t: null };
  const full = Array.isArray(A.ducks) && A.ducks.length >= 5;
  const ducks = full ? A.ducks.slice(2, 5) : LIFE.ducks.map(([x, z], k) => { const d = makeDuck(g, [x, 0, z], { large: true, drake: k === 0 }); made.push(d); M.alive.add(d); return d; });
  const wmat = new THREE.MeshBasicMaterial({ map: wakeTex(), transparent: true, depthWrite: false, toneMapped: false }), WL = LIFE.wake, wgeo = new THREE.PlaneGeometry(2.8, WL); wgeo.rotateX(-Math.PI / 2); wgeo.translate(0, 0, -WL / 2);
  const D = ducks.map((d, k) => { const [cx, cz, rx, rz] = LIFE.ducks[k], w = new THREE.Mesh(wgeo, wmat); w.position.y = 0.08; g.add(w); return { d, cx, cz, rx, rz, a0: k * 2.1, w, scat: null, home: { p: d.position.clone(), r: d.rotation.y } }; });
  const wOf = (q) => LIFE.speed / Math.sqrt((q.rx * q.rx + q.rz * q.rz) / 2);
  // the heron: Old Grey moves to the river's edge in the lower third of the picture and is drawn larger
  const hn = A.oldGrey, hHome = hn ? { p: hn.position.clone(), r: hn.rotation.y, s: hn.body.scale.x } : null;
  if (hn) { const [hx, hz, hs, ht] = LIFE.heron; hn.position.set(hx, groundY(hx, hz), hz); hn.rotation.y = ht; hn.body.scale.setScalar(2.5 * hs); }
  // the kingfisher: Flash sits on its post at Kingfisher Bank and dives at the pool
  const kf = A.flash, kHome = kf ? { p: kf.position.clone(), r: kf.rotation.y } : null, P = new THREE.Vector3(...LIFE.perch), Q = new THREE.Vector3(LIFE.dive[0], 0, LIFE.dive[1]);
  if (kf) { kf.position.copy(P); kf.rotation.y = -1.6; }
  // the splash: a crown of white drops and a short white column, about 3.4 units across
  const sg = new THREE.Group(), smat = new THREE.MeshBasicMaterial({ color: '#ffffff', toneMapped: false }), drops = []; sg.visible = false; sg.position.copy(Q); g.add(sg);
  for (let k = 0; k < 14; k++) { const m = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.42, 0.42), smat); m.userData.a = k / 14 * Math.PI * 2; sg.add(m); drops.push(m); }
  const col = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.75, 1, 10), smat); sg.add(col);
  let splashT = -1, dived = -1;
  const heronLift = () => { if (!hn || hn.userData.lifting) return; hn.userData.lifting = true; voice('heron'); const neck = hn.head && hn.head.parent; const t0 = performance.now();
    const step = () => { const k = Math.min(1, (performance.now() - t0) / 1400), e = Math.sin(k * Math.PI); if (neck) { neck.rotation.x = -e * 0.35; neck.scale.y = 1 + e * 0.3; } if (k < 1) requestAnimationFrame(step); else { if (neck) { neck.rotation.x = 0; neck.scale.y = 1; } hn.userData.lifting = false; } }; step(); };
  const kfCall = () => { if (!kf) return; const now = performance.now(); if (now - (kf.userData.called || 0) < 900) return; kf.userData.called = now; voice('kingfisher'); };
  const scatter = (q, from) => { const now = performance.now() / 1000; if (q.scat && now - q.scat.t0 < 1.2) return; voice('quack'); const dir = new THREE.Vector3(q.d.position.x - from.x, 0, q.d.position.z - from.z); if (dir.lengthSq() < 1e-4) dir.set(1, 0, 0); dir.normalize(); q.scat = { t0: now, dir }; };
  const acts = new Map(); for (const o of [hn, kf, ...D.map((q) => q.d)]) if (o) acts.set(o, o.act);
  if (hn) hn.act = async () => heronLift(); if (kf) kf.act = async () => kfCall(); for (const q of D) q.d.act = async () => scatter(q, cam.position);
  // the pointer: each of the three answers when the pointer comes near it, as well as to a click
  const near = (e) => { if (map !== M || playing >= 0 || busy) return; const r = canvas.getBoundingClientRect(), p = [e.clientX, e.clientY];
    for (const q of D) { const c = project(q.d.position.x, q.d.position.y + 0.4, q.d.position.z, r); if (Math.hypot(c[0] - p[0], c[1] - p[1]) < 22) { const ndcp = new THREE.Vector2(((p[0] - r.left) / r.width) * 2 - 1, -((p[1] - r.top) / r.height) * 2 + 1); ray.setFromCamera(ndcp, cam); const hit = new THREE.Vector3(); ray.ray.intersectPlane(new THREE.Plane(new THREE.Vector3(0, 1, 0), 0), hit); scatter(q, hit); } }
    if (hn) { const b = boxPx(hn, r); if (b && p[0] > b[0] - 6 && p[0] < b[2] + 6 && p[1] > b[1] - 6 && p[1] < b[3] + 6) heronLift(); }
    if (kf && kf.visible) { const c = project(kf.position.x, kf.position.y, kf.position.z, r); if (Math.hypot(c[0] - p[0], c[1] - p[1]) < 20) kfCall(); } };
  canvas.addEventListener('pointermove', near);
  function tick(t) { if (T0.t == null) T0.t = t; const el = t - T0.t, now = performance.now() / 1000;
    for (const q of D) { const a = q.a0 + el * wOf(q), x = q.cx + Math.cos(a) * q.rx, z = q.cz + Math.sin(a) * q.rz, vx = -Math.sin(a) * q.rx, vz = Math.cos(a) * q.rz, head = Math.atan2(vx, vz);
      let ox = 0, oz = 0; if (q.scat) { const k = now - q.scat.t0, m = k < 0.5 ? ease(k / 0.5) : Math.max(0, 1 - (k - 0.5) / 3); ox = q.scat.dir.x * 2 * m; oz = q.scat.dir.z * 2 * m; if (k > 3.5) q.scat = null; }
      q.d.position.set(x + ox, 0, z + oz); q.d.rotation.y = head; q.w.position.set(x + ox, 0.08, z + oz); q.w.rotation.y = head;
      // the wake is drawn at least 30 pixels long in the picture (34 is aimed at), however the duck turns: where its way runs away from the camera the
      // wake is drawn longer, up to three times
      const r = canvas.getBoundingClientRect(), a2 = project(x + ox, 0, z + oz, r), b2 = project(x + ox - Math.sin(head) * WL, 0, z + oz - Math.cos(head) * WL, r), px = Math.hypot(a2[0] - b2[0], a2[1] - b2[1]);
      q.w.scale.z = px > 1 ? Math.min(3, Math.max(1, LIFE.wakePx / px)) : 1; }
    if (kf) { const ph = el < LIFE.first ? -1 : (el - LIFE.first) % LIFE.every, n = el < LIFE.first ? -1 : Math.floor((el - LIFE.first) / LIFE.every), up = new THREE.Vector3(Q.x, 5, Q.z);
      kf.visible = true; kf.flying = ph >= 0 && ph < 4.5;
      if (ph >= 0 && ph < 1.6) { const k = ease(ph / 1.6); kf.position.lerpVectors(P, up, k); kf.position.y += Math.sin(k * Math.PI) * 2; kf.rotation.y = Math.atan2(Q.x - P.x, Q.z - P.z); }
      else if (ph >= 1.6 && ph < 1.85) { kf.position.set(Q.x, 5 - 5.5 * ((ph - 1.6) / 0.25), Q.z); }
      else if (ph >= 1.85 && ph < 2.5) { kf.visible = false; if (dived !== n) { dived = n; splashT = t; R.ring(Q.x, Q.z, 1.6); voice('plop'); } }
      else if (ph >= 2.5 && ph < 4.5) { const k = ease((ph - 2.5) / 2); kf.position.lerpVectors(Q, P, k); kf.position.y += Math.sin(k * Math.PI) * 3; kf.rotation.y = Math.atan2(P.x - Q.x, P.z - Q.z); }
      else { kf.position.copy(P); kf.rotation.y = -1.6; } }
    const sk = splashT < 0 ? 1 : (t - splashT) / 0.9; sg.visible = sk < 1;
    if (sg.visible) { const e = Math.sin(sk * Math.PI); for (const m of drops) { const rr = 0.6 + 1.1 * ease(Math.min(1, sk * 1.4)); m.position.set(Math.cos(m.userData.a) * rr, 0.2 + 2.0 * e * (0.7 + 0.3 * Math.sin(m.userData.a * 3)), Math.sin(m.userData.a) * rr); m.scale.setScalar(1 - sk * 0.5); }
      col.scale.set(1, Math.max(0.01, 2.4 * e), 1); col.position.y = 1.2 * e; } }
  function stop() { canvas.removeEventListener('pointermove', near); s.g.remove(g); for (const d of made) { M.alive.remove(d); d.parent && d.parent.remove(d); }
    for (const [o, a] of acts) o.act = a;
    for (const q of D) if (!made.includes(q.d)) { q.d.position.copy(q.home.p); q.d.rotation.y = q.home.r; }
    if (hn) { hn.position.copy(hHome.p); hn.rotation.y = hHome.r; hn.body.scale.setScalar(hHome.s); } if (kf) { kf.position.copy(kHome.p); kf.rotation.y = kHome.r; kf.visible = true; kf.flying = false; } }
  // for checking: where the three are in the picture, in pixels
  function info() { const r = canvas.getBoundingClientRect(), P2 = (v) => project(v.x, v.y, v.z, r).map(Math.round);
    const ducksPx = D.map((q) => { const a = q.d.position.clone(), f = new THREE.Vector3(Math.sin(q.d.rotation.y), 0, Math.cos(q.d.rotation.y)), b = a.clone().addScaledVector(f, -WL * q.w.scale.z), pa = P2(a), pb = P2(b); return { at: pa, wakeEnd: pb, wakePx: Math.round(Math.hypot(pa[0] - pb[0], pa[1] - pb[1])) }; });
    const hb = hn ? boxPx(hn, r) : null; let sp = null;
    if (sg.visible) { const xs = [], ys = []; for (const m of drops) { const v = m.getWorldPosition(new THREE.Vector3()), c = P2(v); xs.push(c[0]); ys.push(c[1]); } sp = { box: [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)], across: Math.max(...xs) - Math.min(...xs) + 6 }; }
    return { picture: [Math.round(r.top), Math.round(r.bottom)], ducks: ducksPx, heron: hb ? { box: hb.map(Math.round), tall: Math.round(hb[3] - hb[1]) } : null,
      kingfisher: kf ? { at: P2(kf.position), visible: kf.visible } : null, splash: sp }; }
  return { tick, stop, info, heronBox: () => (hn ? boxPx(hn, canvas.getBoundingClientRect()) : null) }; }
function boxPx(obj, r) { const b = new THREE.Box3().setFromObject(obj); if (b.isEmpty()) return null; let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
  for (const x of [b.min.x, b.max.x]) for (const y of [b.min.y, b.max.y]) for (const z of [b.min.z, b.max.z]) { const c = project(x, y, z, r); x0 = Math.min(x0, c[0]); y0 = Math.min(y0, c[1]); x1 = Math.max(x1, c[0]); y1 = Math.max(y1, c[1]); }
  return [x0, y0, x1, y1]; }
// (plan round 2, item 3) the last map, after The River at Dawn: it holds for 3 seconds with Florence's sentence and no small buttons, then the buttons of
// #mapbar fade in over 0.4 seconds (game.css)
let barTimer = 0;
// (backlog plan 3) the round globe button hides with the row during an arrival, and comes back with it
function holdBar(on, sec = 0) { clearTimeout(barTimer); const b = $('mapbar'), gl = globe.el; b.classList.toggle('held', on); gl.classList.toggle('held', on); if (on && sec) barTimer = setTimeout(() => { b.classList.remove('held'); gl.classList.remove('held'); }, sec * 1000); }

// ---- the people on the map, and what they say while the pointer rests on them (game/BRIEF.md "People on the map") ----------------------------------
const speech = { who: null };
const LINES = { ranger: () => 'Follow the evidence, detective.', angler: () => (rescued(readRecord()) ? 'They are biting again!' : 'Still nothing in the pool.'), scientist: () => 'A reading is only as good as its sensor.' };
const ray = new THREE.Raycaster(), ndc = new THREE.Vector2();
function personAt(e) { if (!map) return null; const r = canvas.getBoundingClientRect(); ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1); ray.setFromCamera(ndc, cam);
  let best = null, bd = Infinity; for (const who of Object.keys(LINES)) { const p = map.R.people[who]; if (!p) continue; const hit = ray.intersectObject(p, true)[0]; if (hit && hit.distance < bd) { bd = hit.distance; best = who; } } return best; }
function placeSpeech() { const el = $('wdsay'), p = map && map.R.people[speech.who]; if (!p || playing >= 0) { el.hidden = true; return; } const v = p.getWorldPosition(new THREE.Vector3()), r = view.getBoundingClientRect(), q = project(v.x, v.y + 6.5, v.z, canvas.getBoundingClientRect());
  el.style.left = `${q[0] - r.left}px`; el.style.top = `${q[1] - r.top}px`; }
// the bubble waits a moment before it goes, and stays while the pointer is on its speaker button, so that the button can be reached (PART-2-PLAN.md 9.4)
let sayGone = 0;
const hideSpeech = () => { sayGone = 0; if ($('wdsay').matches(':hover')) { sayGone = setTimeout(hideSpeech, 300); return; } speech.who = null; $('wdsay').hidden = true; };
const letSpeechGo = () => { if (speech.who && !sayGone) sayGone = setTimeout(hideSpeech, 900); };
canvas.addEventListener('pointermove', (e) => { if (playing >= 0 || busy) return; const who = personAt(e); if (!who) { letSpeechGo(); return; } clearTimeout(sayGone); sayGone = 0; if (who === speech.who) return; speech.who = who; const el = $('wdsay');
  el.textContent = LINES[who](); speakable(el); el.hidden = false; placeSpeech(); });
canvas.addEventListener('pointerleave', letSpeechGo);

// ---- the plates: their state, and where they stand so that none touches another, a face, a mark of the child's work or the buttons --------------------
function stylePlates(M) { const rec = readRecord(); for (const pl of M.plates) { const i = pl.i, st = has(i) ? 'played' : isOpen(i, played, rec) ? 'open' : 'locked';
  if (pl.key === st) continue; pl.key = st; pl.p.el.className = `plate wdp ${st}${busy ? ' away' : ''}`;
  // a locked plate is told only: no fill, edge or shadow, its name shows under the pointer; a finished plate keeps its tick but has no shine (game.css)
  if (st === 'locked') { pl.p.el.dataset.told = 'picture'; delete pl.p.el.dataset.press; } else delete pl.p.el.dataset.told;
  if (st === 'played') pl.p.el.dataset.pressShine = 'no'; else { delete pl.p.el.dataset.pressShine; delete pl.p.el.dataset.pressOwn; if (pl.p.el.dataset.press === 'quiet') delete pl.p.el.dataset.press; }
  pl.p.el.innerHTML = `<img alt="" src="${artOf(LEVELS[i].pic)}"><span class="nm">${esc(LEVELS[i].name)}</span>${st === 'played' ? '<i class="tick" aria-label="played"></i>' : st === 'locked' ? '<i class="lock" aria-hidden="true"></i>' : ''}`;
  // (plan round 1, item 6) a plate not yet reached is not drawn at all, nor its post: its place lies under the mist (game.css hides the plate)
  pl.post.visible = st !== 'locked' && !pl.p.el.classList.contains('away'); } }
function showPlates(on) { if (!map) return; for (const pl of map.plates) { pl.p.el.classList.toggle('away', !on); pl.post.visible = on && pl.key !== 'locked'; } }
// (plan round 1, item 6) a finished plate is a small round badge with no name; its name shows beside it as white words, and the badge grows a little,
// while the pointer is within 50 pixels of it (game.css .near)
addEventListener('pointermove', (e) => { for (const el of document.querySelectorAll('.plate.wdp.played')) { const q = el.getBoundingClientRect();
  const dx = Math.max(q.left - e.clientX, 0, e.clientX - q.right), dy = Math.max(q.top - e.clientY, 0, e.clientY - q.bottom); el.classList.toggle('near', q.width > 0 && Math.hypot(dx, dy) <= 50); } });
function unclutter() { if (!map || playing >= 0) return; resize(); const r = canvas.getBoundingClientRect(); if (r.width < 100 || r.height < 100) return; const M = map, s = M.s, save = [...s.eye]; s.eye = [...EYE]; fit(); cam.updateMatrixWorld();
  const P = (p) => project(p[0], p[1], p[2], r), GAP = 10;
  const keep = [...document.querySelectorAll('#mapbar .btn, .view .map-globe .press-corner-btn')].filter((el) => el.offsetParent && el.getBoundingClientRect().width).map((el) => { const q = el.getBoundingClientRect(); return [q.left - 8, q.top - 8, q.right + 8, q.bottom + 8]; });
  for (const who of ['ranger', 'angler', 'scientist', 'family']) { const o = M.R.people[who]; if (!o || !o.getWorldPosition) continue; const v = o.getWorldPosition(new THREE.Vector3()), c = P([v.x, v.y + 3.5, v.z]); keep.push([c[0] - 16, c[1] - 22, c[0] + 16, c[1] + 22]); }
  // (plan round 2, item 6) the heron at the river's edge stays clear of every badge
  if (M.pool) { const hb = M.pool.heronBox(); if (hb) keep.push([hb[0] - 10, hb[1] - 10, hb[2] + 10, hb[3] + 10]); }
  // a "Not tested" tag whose point sits so near the edge that the tag would go past the window is not shown (the sampled tubes stay)
  for (const t of M.marks.tags) { const c = P([t.pos.x, t.pos.y, t.pos.z]), w = (t.el.offsetWidth || 110) / 2 + 8; t.hide = c[0] - w < r.left || c[0] + w > r.right || c[1] - 40 < r.top || c[1] > r.bottom; t.el.style.display = t.hide ? 'none' : ''; }
  for (const t of M.marks.tags) { const q = t.el.getBoundingClientRect(); if (q.width) keep.push([q.left - 4, q.top - 4, q.right + 4, q.bottom + 4]); }
  // a long mark (a way on the river, the ring) keeps a small box round each of its points clear, so that the plates do not hide it
  for (const pts of M.marks.spots()) { const q = pts.map(P), xs = q.map((p) => p[0]), ys = q.map((p) => p[1]); if (pts.length > 3) { for (const [x, y] of q) keep.push([x - 9, y - 9, x + 9, y + 9]); continue; } keep.push([Math.min(...xs) - 6, Math.min(...ys) - 6, Math.max(...xs) + 6, Math.max(...ys) + 6]); }
  const meet = (a, b, g = 0) => (a[2] <= a[0] || b[2] <= b[0] ? 0 : 1) * Math.max(0, Math.min(a[2], b[2]) + g - Math.max(a[0], b[0])) * Math.max(0, Math.min(a[3], b[3]) + g - Math.max(a[1], b[1]));
  const boxAt = (pl, h, dx, dz) => { if (pl.key === 'locked') return [r.left + 100, r.top + 100, r.left + 100, r.top + 100];   // not drawn, so it takes no room
    const c = P([pl.at[0] + dx, pl.at[1] + h, pl.at[2] + dz]), w = pl.p.el.offsetWidth || 220, hh = pl.p.el.offsetHeight || 70; return [c[0] - w / 2, c[1] - hh, c[0] + w / 2, c[1]]; };
  // (round 2, map) finer steps near the post, so that with the camera of round 2 a plate can find room between marks that stand close together
  const STEPS = [0, -2, 2, -4, 4, -6, 6, -8, 8, -10, 10, -13, 13, -16, 16, -18, 18, -21, 21, -24, 24];
  const opts = M.plates.map((pl) => { const list = []; for (const h of [1.5, 2.5, 3, 4, 5, 6, 7, 8, 9, 10.5, 12, 13.5, 15, 17, 19, 21.5, 24]) for (const dx of STEPS) for (const dz of STEPS) { const b = boxAt(pl, h, dx, dz); list.push({ h, dx, dz, b, d: Math.abs(h - 6) * 4 + (Math.abs(dx) + Math.abs(dz)) * 4 }); } return list; });
  // the open plate hops up to ten pixels and glows while it waits (pressable.css), so it keeps more room from the top and the sides
  const out = (b) => (b[0] < r.left + 12 || b[2] > r.right - 12 || b[1] < r.top + 18 || b[3] > r.bottom - 6 ? 1e6 : 0);
  const pick = opts.map((list) => list[0]);
  const cost = (k, o) => out(o.b) + keep.reduce((n, q) => n + meet(o.b, q) * 50, 0) + pick.reduce((n, p, m) => n + (m !== k ? meet(o.b, p.b, GAP) * 50 : 0), 0) + o.d;
  for (let round = 0; round < 8; round++) for (let k = 0; k < pick.length; k++) { let best = pick[k], bc = cost(k, best); for (const o of opts[k]) { const c = cost(k, o); if (c < bc) { bc = c; best = o; } } pick[k] = best; }
  M.plates.forEach((pl, k) => pl.place(pick[k].h, pick[k].dx, pick[k].dz));
  const clash = []; pick.forEach((o, k) => { if (out(o.b)) clash.push(`${LEVELS[k].name}: the edge`); keep.forEach((q) => { if (meet(o.b, q) > 0.4 * (q[2] - q[0]) * (q[3] - q[1])) clash.push(`${LEVELS[k].name}: a button, a face or a mark (${q.map(Math.round)})`); }); pick.forEach((p, m) => { if (m > k && meet(o.b, p.b, 4)) clash.push(`${LEVELS[k].name} and ${LEVELS[m].name}`); }); });
  s.eye = save; fit(); cam.updateMatrixWorld(); window.game.clash = clash; }
new ResizeObserver(() => { if (map && playing < 0) requestAnimationFrame(unclutter); }).observe(view);

// ---- showing the map, and the arrival of the change ---------------------------------------------------------------------------------------------------
function setReserve(list, rec, now = true) { const M = map, R = M.R;
  const cl = clearedOf(list, rec); R.mist.set(cl); G.uStory.value = cl === 'all' ? 0 : 0.5;
  R.weed.setSize(weedOf(list, rec), now ? 0 : 2); const lk = lookOf(list, rec); M.look = lk; applyLook(M.s, lk.L, LOOKOPT);
  M.marks.set(rec, list); poolLife(M, rec); }
function showMap(before = null, listBefore = null) {
  const rec = readRecord(); played = doneOf(); const oldRec = before || rec, oldList = listBefore || played;
  app.classList.remove('asleep'); $('play').hidden = true; $('hold').replaceChildren(); mute(false);
  if (!map || map.life !== lifeOf(oldList)) { if (map) { map.alive.stop(); map.s.g.clear(); } map = makeMap(oldList, oldRec); }
  setScene(map.s); for (const t of map.marks.tags) if (!t.el.isConnected) $('plates').append(t.el);
  Object.assign(map.s, { eye: [...EYE], at: [...AT], fov: FOV }); setReserve(oldList, oldRec, true); for (const t of map.marks.tags) if (!t.el.isConnected) $('plates').append(t.el);
  for (const pl of map.plates) pl.key = ''; stylePlates(map); say(florence(oldList, oldRec)); ambience(map.look.name, 'map');
  // (plan round 2, item 3) the game's name is no longer shown over the map at all (the levels keep their own titles)
  requestAnimationFrame(unclutter);
  const changed = JSON.stringify(rec) !== JSON.stringify(oldRec) || oldList.join() !== played.join();
  if (!before || !changed) { finishArrival(rec); return; }
  arrive(rec, oldRec, oldList); }
// the reserve as it was for one second, then a chime, and the change arrives over two seconds (game/BRIEF.md "The arrival")
let arrivals = 0, backFrom = -1;   // backFrom: the level the child has just left, for the hold of the last map (repair 6, point 36)
const wait = (sec) => tw(sec, () => {});
async function arrive(rec, oldRec, oldList) {
  busy = true; window.game.arriving = true; showPlates(false); speech.who = null; $('wdsay').hidden = true; const me = ++arrivals, T0 = performance.now();
  await wait(1); if (me !== arrivals) return; chime();
  const list = played;
  // the closing brings the reserve's full life back: the map is built again with every animal in its place, in the light it had a moment ago
  if (map.life !== lifeOf(list)) { map.alive.stop(); map.s.g.clear(); map = makeMap(oldList, oldRec, lifeOf(list)); setScene(map.s); setReserve(oldList, oldRec, true); showPlates(false); }
  const M = map, R = M.R, before = M.look, after = lookOf(list, rec), shower = stageOf(list) === 4 && stageOf(oldList) < 4 ? reserveLook('rain') : null;
  // the mist of not knowing clears where the child has now looked
  const c0 = clearedOf(oldList, oldRec), c1 = clearedOf(list, rec);
  if (c1 === 'all' && c0 !== 'all') { const s0 = G.uStory.value; tw(2, (k) => { G.uStory.value = s0 * (1 - ease(k)); }).then(() => { if (me === arrivals) R.mist.set('all'); }); }
  else if (Array.isArray(c1)) for (const p of c1) if (!Array.isArray(c0) || !c0.includes(p)) R.mist.clear(p, 2);
  R.weed.setSize(weedOf(list, rec), 2);
  // the new marks, and each changed level's mark grows in
  const oldGroups = new Set(Object.keys(M.marks.groups).filter((i) => oldList.includes(+i)).map(Number));
  notUntil = stageOf(list) === 4 ? Infinity : 0; if (stageOf(list) >= 8 && backFrom === 7) holdBar(true);
  M.marks.set(rec, list); poolLife(M, rec); for (const t of M.marks.tags) if (!t.el.isConnected) $('plates').append(t.el);
  const fresh = Object.entries(M.marks.groups).filter(([i]) => !oldGroups.has(+i) || JSON.stringify(partsOf(rec, +i)) !== JSON.stringify(partsOf(oldRec, +i))).map(([, g]) => g);
  for (const t of M.marks.tags) t.el.style.opacity = '0';
  const grow = (k) => { const e = ease(k); for (const g of fresh) g.scale.set(Math.max(0.001, e), Math.max(0.001, e), Math.max(0.001, e)); for (const t of M.marks.tags) t.el.style.opacity = String(e); };
  // fresh groups grow from their own centre, so each is moved to grow round where it stands
  for (const g of fresh) { const b = new THREE.Box3().setFromObject(g), c = b.isEmpty() ? new THREE.Vector3() : b.getCenter(new THREE.Vector3()); c.y = 0; for (const ch of g.children) ch.position.sub(c); g.position.copy(c); }
  grow(0);
  await tw(2, (k) => { grow(k); const L = shower ? (k < 0.5 ? mixLook(before.L, shower, ease(k * 2)) : mixLook(shower, after.L, ease(k * 2 - 1))) : mixLook(before.L, after.L, ease(k)); applyLook(M.s, L, LOOKOPT); });
  if (me !== arrivals) return; grow(1); M.look = after; applyLook(M.s, after.L, LOOKOPT); ambience(after.name, 'map');
  window.game.halfway = true; await holdForPicture(); window.game.halfway = false;
  window.game.lastArrival = (performance.now() - T0) / 1000;
  // (plan round 1, item 6) the plate that has just opened rises out of the ground on its post over 0.6 seconds and lands with a soft thud
  const risen = M.plates.filter((pl) => !has(pl.i, list) && isOpen(pl.i, list, rec) && !isOpen(pl.i, oldList, oldRec));
  finishArrival(rec);
  if (risen.length) requestAnimationFrame(() => requestAnimationFrame(() => requestAnimationFrame(() => { if (me !== arrivals || map !== M) return;
    for (const pl of risen) { const [h, dx, dz] = pl.last || [6, 0, 0]; pl.place(0.001, dx, dz); tw(0.6, (k) => pl.place(h * ease(k), dx, dz)).then(() => { pl.place(h, dx, dz); beep(110, 0.14, 'sine', 0.09); }); } }))); }
const partsOf = (rec, i) => PARTS[i].map((k) => rec[k]);
const holdForPicture = () => new Promise((go) => { if (!window.game.hold) return go(); const w = () => { if (!window.game.hold) go(); else setTimeout(w, 100); }; w(); });
function finishArrival(rec) { busy = false; window.game.arriving = false; if (!map) return; for (const t of map.marks.tags) t.el.style.opacity = '';
  // (repairs after the release of 9 December, repair 6, point 36) the last map is held for 3 seconds only on the way back from The River at Dawn;
  // when it shows for any other reason its buttons are there at once
  const st = stageOf(played); notUntil = st === 4 ? performance.now() + 4000 : 0; tagsShow(); holdBar(st >= 8 && backFrom === 7, 3); backFrom = -1;
  for (const pl of map.plates) pl.key = ''; stylePlates(map); say(florence(played, rec)); requestAnimationFrame(() => requestAnimationFrame(unclutter)); showPlates(true); guardUntil = performance.now() + 600; window.game.mapShown++; music(); showFoundBtn(); try { disc.refresh(); } catch (e) { /* the map plays on */ }
  if (choicesAfter) { choicesAfter = false; setTimeout(() => { if (free()) showChoices(); }, 1200); } }
function say(text, hold = 0) { clearTimeout(sayTimer); ui({ step: W.title, say: [text], tray: [], over: '' });
  if (hold) sayTimer = setTimeout(() => { if (playing < 0 && !busy) ui({ step: W.title, say: [florence(played, readRecord())], tray: [], over: '' }); }, hold); }

// ---- a sheet over the map: "My discoveries" and "Start a new game" (PART-2-PLAN.md 9.1). While one is open nothing on the map can be pressed ----------
function quiet(on) { busy = on; document.body.classList.toggle('wd-sheet', on); if (!map) return; closeCaseFile(); showPlates(!on); speech.who = null; $('wdsay').hidden = true; if (!on) { showFoundBtn(); guardUntil = performance.now() + 400; } }
const free = () => map && playing < 0 && !busy;
function showFound() { if (!free()) return; if (!m.everComplete()) { closeCaseFile(); myDiscoveries({ id: 'wild', rewards: REWARDS, D: DISCOVERIES, names: NAMES }); return; }   // before the mission is finished it is the book alone, which has its own cover
  quiet(true); myDiscoveries({ id: 'wild', rewards: REWARDS, D: DISCOVERIES, names: NAMES, onDone: () => quiet(false) }); }
async function startAgain(no = () => quiet(false)) { if (!free()) return; quiet(true); if (!await askReplay({ id: 'wild', D: DISCOVERIES, keys: KEYS, onReplay: newGame })) no(); }
// the three choices of a finished mission, over the living map with nothing on it to press (PART-2-PLAN.md 9.2)
function showChoices() { quiet(true); window.game.choices = true; const gone = (f) => () => { window.game.choices = false; f(); };
  finishedChoices({ id: 'wild', D: DISCOVERIES, keys: KEYS, rewards: REWARDS, names: NAMES, onCreate: gone(create), onReplay: gone(newGame), onMap: gone(() => quiet(false)) }); }

// ---- My Nature Reserve (../my-reserve/, PART-2-PLAN.md section 8) in the frame. It is over when the page says that the child has left it, and the round corner button does the same -----
let reserveOver = null, reserveNight = false;
function openReserve() { closeCaseFile(); document.body.classList.remove('wd-sheet'); playing = RESERVE; ended = -1; snap = null; reserveNight = false; mute(true); speech.who = null; $('wdsay').hidden = true; if (tidier) tidier.disconnect(); tidier = null;
  const q = new URLSearchParams(); for (const k of ['fx', 'plain', 'fps']) if (QS.has(k)) q.set(k, QS.get(k));
  frame = document.createElement('iframe'); frame.title = ''; frame.allow = 'autoplay'; const f = frame; f.addEventListener('load', () => hearPress(f)); frame.src = `../my-reserve/index.html?${q}`; $('hold').replaceChildren(frame);
  $('play').classList.remove('whole'); playCorner.close(); $('play').hidden = false; app.classList.add('asleep'); setScene(empty); music(); return new Promise((res) => { reserveOver = res; }); }
function leaveReserve() { if (!reserveOver) return; const go = reserveOver; reserveOver = null; beep(660, 0.08); go(); }
async function create() { await openReserve(); playing = -1; frame = null; busy = false; showMap(); music(); showChoices(); }
// a new attempt: the postcard, the badge and the stamp stay (../../explorer/record.js). It begins at Brook Landing with the briefing, without the title and the ride
function newGame() { document.body.classList.remove('wd-sheet'); busy = false; forgetPics(); played = []; open(0, 'at=landing', true); }
// a first attempt begins with the offer of Game 0 (once on a device), and then the title, the world map and the ride of level 0
async function beginGame() { if (m.attempt() > 1) { open(0, 'at=landing', true); return; } document.body.classList.add('wd-sheet'); await offerStartHere({ name: W.title, then: location.href }); document.body.classList.remove('wd-sheet'); open(0, '', true); }

// ---- the ending, in the shared order (PART-2-PLAN.md section 7). It goes on from the part that was reached ------------------------------------------
let ending = false, waiting = null; const until = (what) => new Promise((res) => { waiting = { what, res }; });
async function runEnding() { if (ending) return; ending = true; window.game.ending = true; played = doneOf(); fullness();
  // a child who walked the river at dawn before there were rewards has only the reserve to make and the reveal to see
  const all = { creative: openReserve,
    debrief: () => { const p = until('debriefed'); open(7, 'seg=debrief', true); return p; },
    questions: () => { const p = until('asked'); if (playing !== 7) open(7, 'seg=debrief&at=q1', true); return p; },
    reveal: showReveal,
    farewell: () => { const p = until('next'); document.body.classList.remove('wd-sheet'); open(7, 'seg=farewell', true); return p; } };
  const old = has(7); await closing({ id: 'wild', D: DISCOVERIES, steps: old ? { creative: openReserve, reveal: showReveal } : all });
  ending = false; window.game.ending = false; document.body.classList.remove('wd-sheet'); busy = false;
  if (old) { showMap(); music(); showChoices(); } else { levelEnded(7); choicesAfter = true; leave(); } }
let choicesAfter = false;   // after the farewell the last change arrives on the map, and then the three choices show
// the postcard and the badge over the map as it stands after The Rescue Plan, with nothing on it to press and no words in the band
const showReveal = () => new Promise((go) => { playing = -1; ended = -1; if (tidier) tidier.disconnect(); tidier = null; frame = null; app.classList.remove('asleep'); $('play').hidden = true; $('hold').replaceChildren(); mute(false);
  busy = true; document.body.classList.add('wd-sheet'); const list = doneOf().filter((i) => i < 7), rec = readRecord(); if (map) { map.alive.stop(); map.s.g.clear(); }
  map = makeMap(list, rec); setScene(map.s); setReserve(list, rec, true); showPlates(false); ui({ step: W.title, say: [], tray: [], over: '' }); ambience(map.look.name, 'map'); music(); breath({ sec: 0.5 });
  reveal({ ...REWARDS, stamped: m.stamped(), onDone: () => { busy = false; go(); } }); });

// ---- the case file (BACKLOG-PLAN.md 1.7): a paper sheet over the map with the ten findings in two rows of five, in the order of the chain --------
// the pictures are the ones each level's finding step kept on the device, and the drawings that need no scene; a card whose picture was never kept
// shows a plain pale place (the map's own scene has the animals and people elsewhere, so it is not photographed here)
const caseFilePictures = () => ({ ...drawings(), ...savedPics() });
function closeCaseFile() { const c = $('casefile'); if (c) c.remove(); }
async function openCaseFile() { if (busy || playing >= 0) return; closeCaseFile(); const rec = readRecord(), cards = findings(rec), colour = colourOf(rec);
  const sh = document.createElement('div'); sh.id = 'casefile'; sh.className = 'casefile'; sh.style.setProperty('--mine', colour);
  sh.innerHTML = `<div class="cf-sheet" role="dialog" aria-label="${esc(W.caseTitle)}"><h2>${esc(W.caseTitle)}</h2><div class="cf-grid"></div><div class="cf-close"></div></div>`;
  const grid = sh.querySelector('.cf-grid');
  const draw = (pics) => { grid.replaceChildren(...cards.map((c) => { const e = document.createElement('div'); e.className = `cf-card ${c.state}`; e.dataset.card = c.n;
    if (c.state === 'later') e.innerHTML = `<span class="cf-level">${esc(c.levelName)}</span>`;
    else { const src = pics && (pics[c.pic] || pics[c.n]); e.innerHTML = `${src ? `<img alt="" src="${src}">` : '<span class="cf-nopic"></span>'}<p>${esc(c.text)}</p>${c.state === 'open' ? `<small>${esc(W.caseOpen(c.levelName))}</small>` : ''}`; }
    return e; })); };
  draw(caseFilePictures()); sh.querySelector('.cf-close').append(btn(W.caseClose, '', closeCaseFile));
  sh.addEventListener('pointerdown', (e) => { if (e.target === sh) closeCaseFile(); });
  $('view').append(sh); speakable(sh.querySelector('.cf-sheet')); }

// ---- clicking a plate -------------------------------------------------------------------------------------------------------------------------------
const counts = { decisions: 0 };
function clickPlate(i) { if (playing >= 0 || busy || performance.now() < guardUntil) return; const pl = map.plates[i];
  if (!isOpen(i) && !has(i)) { pl.p.el.classList.remove('rock'); void pl.p.el.offsetWidth; pl.p.el.classList.add('rock'); say(whyLocked(i), 3000); return; }
  counts.decisions++; chime(); busy = true; showPlates(false);
  setTimeout(() => { busy = false; 
    // The River at Dawn before this attempt's ending has been seen leads to the ending itself
    if (i === 7 && !has(7) && rescued(readRecord())) { if (!m.isComplete()) m.complete(DISCOVERIES); if (endingWaits('wild')) { runEnding(); return; } }
    open(i, i === 0 ? 'at=landing' : ''); }, 350); }

// ---- playing a level ----------------------------------------------------------------------------------------------------------------------------
// The level's own page in a frame under a narrow bar (the opening of a new game fills the whole page). Its address carries "?next=" with the words of
// its last button, and speed and fx from this page's address.
let playing = -1, frame = null, ended = -1, snap = null, snapList = null, tidier = null;
function open(i, extra = '', whole = false) { closeCaseFile(); playing = i; home = false; ended = -1; snap = readRecord(); snapList = doneOf(); mute(true); speech.who = null; $('wdsay').hidden = true;
  if (i === 0 && QS.get('journey') === 'off' && !extra) extra = 'at=landing';
  const q = new URLSearchParams(); q.set('next', i === 6 && !m.isComplete() ? W.goOn : W.next);   // (PART-2-PLAN.md section 6) the plan that wins the final challenge goes on to the ending and not to the map
  for (const k of ['speed', 'fx', 'plain', 'fps']) if (QS.has(k)) q.set(k, QS.get(k));
  if (QS.has('lspeed')) q.set('speed', QS.get('lspeed'));   // ?lspeed=2 plays the levels (not the map) faster, for checking only
  if (tidier) tidier.disconnect(); tidier = null;
  frame = document.createElement('iframe'); frame.title = LEVELS[i].name; frame.allow = 'autoplay'; const f = frame; f.addEventListener('load', () => { tidy(f); hearPress(f); });
  frame.src = `${page(i)}?${q}${extra ? `&${extra}` : ''}`; $('hold').replaceChildren(frame);
  $('play').classList.toggle('whole', whole); playCorner.close(); $('play').hidden = false; app.classList.add('asleep'); setScene(empty); fullness(); music(); }
// a level's last screen must not offer "Play again" inside the game (the levels are not changed)
function tidy(f) { if (f !== frame) return; try { const d = f.contentDocument, hide = () => { for (const b of d.querySelectorAll('button')) if (b.textContent.trim() === 'Play again' && b.style.display !== 'none') b.style.display = 'none'; };
  tidier = new f.contentWindow.MutationObserver(hide); tidier.observe(d.documentElement, { childList: true, subtree: true, characterData: true }); hide(); } catch (e) { /* the level is left as it is */ } }
function levelEnded(i) { if (i < 0) return; if (i === 6 && !rescued(readRecord())) return; ended = i; const d = doneOf(); if (!d.includes(i)) writeDone([...d, i]); played = doneOf();
  if (i === 6 && !m.isComplete()) m.complete(DISCOVERIES); }   // (PART-2-PLAN.md section 6) the final challenge is won: this attempt is complete, and the postcard, the badge and perhaps the stamp are the child's
// back to the reserve map. A level left half-way (no "end" arrived) has its part of the record put back as it was, so that the map and the closing show
// only finished work; The Rescue Plan keeps a wrong try when nothing had been kept before, so that the map can show the carpet grown (QUESTIONS.md)
function leave() { if (playing < 0 || ending) return; if (playing === 6 && ended === 6 && endingWaits('wild')) { runEnding(); return; } const i = playing; checkFrom = -1;
  if (ended !== i && snap) { const r = readRecord(); const keepTry = i === 6 && !rescued(snap) && triedRescue(r) && !rescued(r);
    if (!keepTry) { for (const k of PARTS[i]) { if (k in snap) r[k] = snap[k]; else delete r[k]; } writeRecord(r); } }
  playing = -1; backFrom = i; if (tidier) tidier.disconnect(); tidier = null; frame = null; showMap(snap, snapList); fullness(); music(); }
addEventListener('message', (e) => { if (!frame || e.source !== frame.contentWindow || !isObj(e.data) || !e.data.wildlife) return;
  if (playing === RESERVE) { if (e.data.part !== 'my-reserve') { if (e.data.wildlife === 'reserve-light') { reserveNight = !!e.data.night; music(); } return; } if (e.data.wildlife === 'left') leaveReserve(); return; }
  const i = byPart(e.data.part); if (i !== playing) return;
  if (ending) { if (waiting && waiting.what === e.data.wildlife) { const w = waiting; waiting = null; w.res(); } return; }   // the ending hears only the word it waits for
  // (backlog plan 8.1, item 4) "Go and check" on the Case Board: its board is already saved; the level of that card opens, and when it ends the board
  // opens again, rebuilt from the record with the card in its found form
  if (e.data.wildlife === 'check') { const to = Math.floor(+e.data.level); if (i === 5 && to >= 0 && to < 5) { checkFrom = i; ended = -1; open(to); } return; }
  if (i === 6 && (e.data.wildlife === 'home' || e.data.wildlife === 'away')) { home = e.data.wildlife === 'home'; music(); return; }   // the animals come home: the music of the level begins (WD-6)
  if (e.data.wildlife === 'end') levelEnded(i); else if (e.data.wildlife === 'next') { levelEnded(i); if (checkFrom >= 0) { const b = checkFrom; checkFrom = -1; open(b); return; } leave(); } });
let checkFrom = -1;
// an empty scene that costs nothing to draw, behind a level while it is played
const empty = (() => { const s = newScene(10, {}); Object.assign(s, { eye: [0, 3, 10], at: [0, 3, 0], fov: 40, still: true }); return s; })();

// ---- music ---------------------------------------------------------------------------------------------------------------------------------------
let heard = false, home = false, begun = false;
// Music through the hour (docs/redesign/engagement/BUILD-PLAN.md, 2.19, MU-a and MU-d): it begins as if from a little way off, opens out at the child's first press in the opening that starts the story,
// and is fuller from two and from four finished levels on; the ending is always at its fullest. Called when a level opens and when it closes, and never while one is played (it would clear the level's own mood)
setSpeed(QS.has('speed') ? +QS.get('speed') : 1);
function fullness() { const n = played.filter((i) => i > 0 && i < 7).length; stage(ending || playing === 7 || n >= 4 || (!n && playing !== 0 && m.everComplete()) ? 3 : !begun && !n && (playing === 0 || !played.length) ? 0 : n >= 2 ? 2 : 1); }
const begins = () => { if (playing !== 0 || begun) return; begun = true; fullness(); };
const tune = () => (playing < 0 ? MUSIC.map : playing === RESERVE ? (reserveNight ? null : MUSIC.map) : playing === 6 && home ? MUSIC.home : MUSIC.levels[playing]);   // in the child's own reserve the map's piece plays by day, and at night the owl and the river are heard alone
function music() { if (!heard) return; const m = tune(); if (m) playPiece(m.piece, m.vol); else stopMusic(); }
const first = () => { if (heard) return; heard = true; setTimeout(() => { music(); if (map && playing < 0) ambience(map.look.name, 'map'); }, 50); };
addEventListener('pointerdown', first, true);
// the first press inside a level also starts the music, as a press on the map does
function hearPress(f) { try { f.contentWindow.addEventListener('pointerdown', () => { begins(); first(); }, true); } catch (e) { /* the music starts on the next press on the map */ } }
document.addEventListener('visibilitychange', () => hush(document.hidden));

// ---- for the script that plays the game through: where things are, so that it can move and press the real mouse ------------------------------------
const rectMid = (el) => { if (!el || !el.offsetParent) return null; const q = el.getBoundingClientRect(); if (!q.width) return null; return [Math.round(q.left + q.width / 2), Math.round(q.top + q.height / 2)]; };
window.game = { LEVELS, counts, ending: false, mission: m, choices: false, folder: () => (frame ? (playing === RESERVE ? 'my-reserve' : LEVELS[playing].id) : ''), mapShown: 0, arriving: false, hold: false, halfway: false, clash: [], lastArrival: 0,
  record: () => { try { return localStorage.getItem(RECORD); } catch (e) { return 'cannot be read'; } }, list: () => doneOf(),
  get played() { return [...played]; }, get playing() { return playing; }, get ended() { return ended; }, get busy() { return busy; },
  say: () => $('say').innerText.replace(/\s+/g, ' ').trim(),
  plateState: () => (map ? map.plates.map((pl) => pl.p.el.className.replace('plate wdp ', '')) : []),
  targets: () => { const t = {}; if (map && playing < 0) for (const pl of map.plates) t[`plate${pl.i}`] = rectMid(pl.p.el);
    // the round map button over a level, and the small buttons of the map and the answers of its question, by their words
    for (const b of document.querySelectorAll('.press-corner-btn')) { const xy = rectMid(b); if (xy) t.corner = xy; }
    for (const b of document.querySelectorAll('#mapbar .btn')) { const k = b.textContent.trim(), xy = rectMid(b); if (xy || !t[k]) t[k] = xy; } // a hidden "Music on" must not hide the one on show
    if (map && playing < 0) { const r = canvas.getBoundingClientRect(); t.people = {}; for (const who of Object.keys(LINES)) { const o = map.R.people[who]; if (!o) continue; const v = o.getWorldPosition(new THREE.Vector3()); t.people[who] = project(v.x, v.y + 2.4, v.z, r).map(Math.round); } }
    return t; },
  marks: () => (map ? { groups: Object.keys(map.marks.groups).map(Number), tags: map.marks.tags.length, look: map.look.name, weed: map.R.weed.size, life: map.life, story: G.uStory.value } : null),
  speech: () => ($('wdsay').hidden ? '' : $('wdsay').textContent),
  life: () => (map && map.pool ? map.pool.info() : null), tagPosts: () => (map ? map.marks.tags.map((t) => project(t.pos.x, t.pos.y * 0.5, t.pos.z, canvas.getBoundingClientRect()).map(Math.round)) : []), tagsShown: () => (map ? map.marks.tags.map((t) => !t.el.classList.contains('hid')) : []), barHeld: () => $('mapbar').classList.contains('held'),
  music: () => ({ heard, on: musicOn(), now: musicNow(), want: tune() }) };

// ---- the ready-made record when levels 0 to n-1 are done (game/BRIEF.md, the briefs' sample paths), for ?map= and ?step= ----------------------------
const PH = [[1, 'Otter Holt camera', 'Otter', 5, 'agree', null, null, 'otter'], [2, 'Footbridge camera', 'Otter', 2, 'else', 'mink', 'footbridge', 'mink'], [3, 'Kingfisher Pool underwater camera', 'Pike', 5, 'else', 'branch', 'jetty', 'branch'],
  [4, 'Upper Riffle underwater camera', 'Brown trout', 5, 'agree', null, 'riffle', 'trout'], [5, "Upper Riffle underwater camera's bank view", 'Kingfisher', 2, 'agree', null, 'riffle', 'kingfisher'], [6, 'Kingfisher Pool underwater camera', 'No animals', 4, 'cannot', null, null, 'cannot'],
  [7, 'Reedbeds camera', 'Brown rat', 3, 'else', 'vole', 'reedbeds', 'vole'], [8, 'Kingfisher Bank camera', 'No animals', 5, 'agree', null, 'bank', 'none']];
function readyBefore(n) { const r = {}; const seen = ['jetty', 'footbridge', 'riffle'];
  if (n > 0) Object.assign(r, { colour: 'turquoise', quiet: ['kingfisher', 'fish', 'dragonfly', 'otter', 'heron'] });
  if (n > 1) r.cameras = { photos: PH.map(([k, camera, spotter, lamps, answer, choice, place, truth]) => ({ n: k, camera, spotter, lamps, answer, choice, checks: [], visited: place ? seen.includes(place) : false, truth: !place || seen.includes(place) ? truth : null })), visited: seen,
    facts: { manyFishAtUpperRiffle: true, fishSeenAtKingfisherPool: false, kingfisherAtUpperRiffle: true, kingfisherAtItsBank: false } };
  if (n > 2) r.ripple = { fork: 'guess', footbridge: 'signs', wentInPool: true, answer: 'food', journeys: 1 };
  if (n > 3) r.water = { sampled: ['S1', 'S2', 'S4', 'S5', 'S3'], untested: ['S6'], buoy3: { askedAgain: 2, secondSample: false, lifted: true }, trust: 'samples', rounds: 1 };
  if (n > 4) r.picture = { label: 'Carpet weed on water', ring: { x: 0, z: 15, r: 17.5 }, lit: 4, threads: { cameras: true, ripple: true, water: true, air: true }, arrow: 'downstream' };
  if (n > 5) r.board = { stamps: [{ slip: 'pike', reason: 3 }], pinned: 'weed' };
  if (n > 6) r.rescue = { tries: [{ plan: 'weed', barrier: 'below', clear: true, patch: false }], kept: { plan: 'weed', barrier: 'below' }, barrier: 'below', clear: true, patch: false };
  if (n > 7) r.dawn = { greeted: ['heron', 'kingfisher', 'otter', 'angler'] };
  return r; }

// ---- the beginning -------------------------------------------------------------------------------------------------------------------------------
const jump = QS.has('step') ? Math.floor(+QS.get('step')) : NaN, mapAt = QS.has('map') ? Math.floor(+QS.get('map')) : NaN;
if (jump >= 0 && jump < N) { if (!QS.has('keep')) writeRecord(readyBefore(jump)); writeDone(Array.from({ length: jump }, (_, k) => k)); played = doneOf(); setScene(empty); open(jump, QS.get('part') || '', jump === 0); }
else if (mapAt >= 0 && mapAt < N) { if (!QS.has('keep')) { writeRecord(readyBefore(mapAt + 1)); writeDone(Array.from({ length: mapAt + 1 }, (_, k) => k)); } showMap(); }
// from the Explorer Passport: ?open=create opens the child's own reserve and then the three choices; ?open=replay asks the shared question over the finished map
else if (QS.get('open') === 'create' && m.everComplete()) { played = doneOf(); create(); }
else if (QS.get('open') === 'replay' && m.everComplete()) { showMap(); startAgain(showChoices); }
else { played = doneOf(); if (has(6) && rescued(readRecord()) && !m.isComplete()) m.complete(DISCOVERIES);   // a child who won The Rescue Plan before there were rewards (section 6)
  if (endingWaits('wild') || (m.isComplete() && m.stage() === 'farewell')) { setScene(empty); runEnding(); }
  // a finished mission of which nothing new has been played opens on the three choices (section 9.2)
  else if (m.everComplete() && (m.isComplete() || (!played.length && !m.briefed()))) { showMap(); showChoices(); }
  else if (!played.includes(0)) { setScene(empty); beginGame(); } else showMap(); }
if (playing < 0 && !ending) fullness();
start();
