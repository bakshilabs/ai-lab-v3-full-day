// Power City, the whole game. Its home is the city map (DIRECTION.md section 7): the shared city in blue evening light, seen from a low corner in the
// south-east and drifting very slowly, with a plate for each level on a thin post at its own place. The child clicks a plate to play a level, comes
// back to the map when it ends, and sees the city as it was; after half a second a chime plays and the new light arrives, district by district.
// Every level is opened from its own folder in a frame, as it is. Where the direction is silent this page follows Robot Farm's and Sky Routes' joined
// games, and every such choice is written in QUESTIONS.md. There is no score, no money, no stars, no timer and no way to fail.
// The record of the child's work (localStorage "powercity.v1", DIRECTION.md section 8) is written by the levels; this page reads it every time the map
// shows, and only adds a finished level to its list "done" if a level did not. Nothing is sent anywhere.
// (27 Dec 2026, PART-2-PLAN.md stage 1) when Blackout Challenge ends the mission is complete. The light arrives on the city map, and then the ending runs in the
// shared order of ../../explorer/closing.js: the Mission Debrief and Florence's three questions (the closing's first half), the postcard, the badge and
// perhaps the stamp over the lit city, and the keeper's lantern and the five towns (the closing's second half). A child who left comes back to the part reached.
import { playerReady } from '../../explorer/player.js';
import { mission } from '../../explorer/record.js';
import { closing, endingWaits } from '../../explorer/closing.js';
import { reveal, myDiscoveries, hasDiscoveries } from '../../explorer/reveal.js';
import { askReplay, finishedChoices } from '../../explorer/finished.js';
import { offerStartHere } from '../../explorer/start-here.js';
import { DISCOVERIES, REWARDS, KEYS, NAMES } from './rewards-data.js';
import { $, btn, ui, esc, setPlace } from '../../level-kit/shell.js';
import { THREE, setScene, start, QS, SPEED, cam, view, canvas, tw, ease, plate, project, fit, resize, newScene } from '../../level-kit/stage.js';
import { chime } from '../../level-kit/sound.js';
import { buildCity, COLOURS, PLACES } from '../city/city.js';
import { NEIGHBOURS } from '../city/layout.js';
import { childGlow, paleMat } from '../city/mats.js';
import { stage, playPiece, stop as stopMusic, isOn as musicOn, setOn as setMusic, hush, playing as musicNow } from '../../game/music.js';
// what can be pressed, and less clutter (docs/redesign/CLICKABLE-AND-CLUTTER.md, owner 7 Dec 2026): the shared effects, used unchanged; CLICK-AUDIT.md
import { watchPressable, showTitle, cornerButton, makeLures } from '../../pressable/pressable.js';
import { setSpeed } from '../../engage/base.js';
import { breath } from '../../engage/breath.js';

await playerReady;   // which child is playing in this browser is settled before any record is read
const m = mission('power');

// ---- music (DIRECTION.md section 9) ----------------------------------------------------------------------------------------------------------
// The owner has not chosen music for Power City. Until the owner does, the game plays the four pieces the owner chose for Eco Town, through the same
// player as the other games (../../game/music.js), exactly where the direction places them:
//
//   where                          piece                     volume
//   the city map                   8 bit music on medium     0.10 (quietly)
//   0 the opening                  8 bit music on medium     0.10
//   1 Demand Detective             Summer Sunday             0.14
//   2 Weather Watch                Flowerbed Fields          0.14
//   3 Battery Boss                 Summer Park               0.06 (very quietly)
//   4 Grid Balancer                8 bit music on medium     0.10
//   5 Blackout Challenge           none during the storm; Flowerbed Fields comes in softly (0.08) when the wind returns at first light
//   6 Lights On                    Summer Sunday             0.14
//
// To change a piece, change its name here. One piece plays at a time; a change of piece fades the old one out as the new one fades in.
export const MUSIC = {
  map: { piece: 'eight-bit-medium', vol: 0.10 },
  levels: [{ piece: 'eight-bit-medium', vol: 0.10 }, { piece: 'summer-sunday', vol: 0.14 }, { piece: 'flowerbed-fields', vol: 0.14 }, { piece: 'summer-park', vol: 0.06 },
    { piece: 'eight-bit-medium', vol: 0.10 }, null, { piece: 'summer-sunday', vol: 0.14 }],
  dawn: { piece: 'flowerbed-fields', vol: 0.08 },
};
// the steps of Blackout Challenge after the wind returns, read from the level's own window.pc.step (levels/5-blackout-challenge/level.js)
// (the engagement round, 31 Dec 2026) 'tram' is in the list, so that the music the child has brought back does not stop while the first tram leaves
const DAWN_STEPS = ['dawnrun', 'dawn', 'tram', 'result', 'choose', 'kept', 'end'];

// ---- the levels ------------------------------------------------------------------------------------------------------------------------------
// at: where the plate's post stands, [x, ground, z] (DIRECTION.md section 7: the opening on Canal Square, Demand Detective on Lantern Street, Weather
// Watch at the sun terraces, Battery Boss at the Jar Hall, Grid Balancer on the Copper Bridge in front of the Grid Hall, Blackout Challenge at the north
// end of Windy Ridge beside the turbines, and the closing on the Grid Hall's roof beside the beacon). needs: the levels that open it (section 7).
export const LEVELS = [
  { id: '0-opening', name: 'Welcome to Power City', at: [16, 0, 8], pic: 'square', needs: [], where: 'on Canal Square' },
  { id: '1-demand-detective', name: 'Demand Detective', at: [-22, 0, 19], pic: 'lanterns', needs: [0], where: 'on Lantern Street' },
  { id: '2-weather-watch', name: 'Weather Watch', at: [-40, 4, 27], pic: 'weather', needs: [0], where: 'at the sun terraces' },
  { id: '3-battery-boss', name: 'Battery Boss', at: [30, 14, -7], pic: 'jar', needs: [1, 2], where: 'in the Jar Hall' },
  { id: '4-grid-balancer', name: 'Grid Balancer', at: [0, 1.2, 1], pic: 'balance', needs: [3], where: 'on the Copper Bridge' },
  { id: '5-blackout-challenge', name: 'Blackout Challenge', at: [-58, 12, -38], pic: 'storm', needs: [4], where: 'at the north end of Windy Ridge' },
  { id: '6-closing', name: 'Lights On', at: [6, 30.6, -13], pic: 'beacon', needs: [5], where: 'on the roof of the Grid Hall' },
];
const N = LEVELS.length, page = (i) => `../levels/${LEVELS[i].id}/index.html`, byPart = (part) => LEVELS.findIndex((L) => L.id === part);

const W = {
  title: 'Power City', next: 'Back to the city map', nextOpening: 'Go to the city map', back: 'City map', hub: 'AI Lab start page', world: 'World map',
  reset: 'Start a new game',
  musicOn: 'Music on', musicOff: 'Music off',
};
const listOf = (xs) => (xs.length <= 1 ? xs.join('') : `${xs.slice(0, -1).join(', ')} and ${xs[xs.length - 1]}`);
const nOf = (k, one, many) => `${k} ${k === 1 ? one : many}`;

// ---- what is remembered ------------------------------------------------------------------------------------------------------------------------
// RECORD is the record that the levels share (DIRECTION.md section 8); its "done" is the list of finished levels. Every use of the device's memory may
// fail quietly: the game still plays, and each level falls back on the values of its brief.
const RECORD = 'powercity.v1';
const isObj = (o) => o && typeof o === 'object' && !Array.isArray(o);
const readRecord = () => { try { const r = JSON.parse(localStorage.getItem(RECORD) || '{}'); return isObj(r) ? r : {}; } catch (e) { return {}; } };
const writeRecord = (r) => { try { if (r) localStorage.setItem(RECORD, JSON.stringify(r)); else localStorage.removeItem(RECORD); } catch (e) { /* the levels still play */ } };
const doneOf = (rec) => (Array.isArray(rec.done) ? [...new Set(rec.done.filter((i) => Number.isInteger(i) && i >= 0 && i < N))].sort() : []);
let played = doneOf(readRecord());
const has = (i, list = played) => list.includes(i);
const isOpen = (i, list = played) => allOpen || LEVELS[i].needs.every((n) => list.includes(n));
// the parts of the record the map shows, each with the values of the briefs where a part is missing or broken
function shown(rec) { const r = isObj(rec) ? rec : {};
  const colour = COLOURS[r.colour] ? r.colour : 'mint';
  const d = isObj(r.demand) ? r.demand : {}, flags = Array.isArray(d.flags) ? d.flags.filter((h) => Number.isInteger(h) && h >= 0 && h < 24) : [7, 16, 19];
  const w = isObj(r.weather) ? r.weather : {}, days = Array.isArray(w.days) ? w.days.filter(isObj) : [], day = days[Number.isInteger(w.kept) ? w.kept : days.length - 1] || days[days.length - 1] || { said: [8, 6, 5, 4], real: [8, 6, 3, 2] };
  const num4 = (a, dflt) => (Array.isArray(a) && a.length === 4 ? a.map((v) => Math.max(0, Math.min(10, Math.round(+v) || 0))) : dflt);
  const b = isObj(r.battery) ? r.battery : {}, jobs = isObj(b.jobs) ? b.jobs : { trams: 3, glasshouses: 4, water: 7 };
  const okHook = (v, dflt) => (Number.isInteger(v) && v >= 0 && v < 8 ? v : dflt);
  const bal = isObj(r.balance) ? r.balance : {}, runs = Array.isArray(bal.runs) ? bal.runs.filter(isObj) : [], kept = runs[Number.isInteger(bal.kept) ? bal.kept : runs.length - 1] || null;
  const n = isObj(r.night) ? r.night : {}, waits = Array.isArray(n.waits) ? n.waits.filter(isObj) : [];
  const waited = [...new Set(waits.flatMap((x) => Object.keys(x).filter((k) => x[k])))];
  return { colour, flags: flags.length ? flags : [7, 16, 19], fit: d.fit === 'loose' ? 'loose' : 'close',
    sky: { said: num4(day.said, [8, 6, 5, 4]), real: num4(day.real, [8, 6, 3, 2]) },
    jars: Number.isFinite(+b.end) && b.end !== null ? Math.max(0, Math.min(10, Math.round(+b.end))) : 3, engine3: +b.engine > 0 || b.engine === true, wasted: Math.max(0, Math.round(+b.wasted) || 0),
    jobs: { trams: okHook(jobs.trams, 3), glasshouses: okHook(jobs.glasshouses, 4), water: okHook(jobs.water, 7) },
    steady: kept && Number.isFinite(+kept.level) ? Math.max(0, Math.min(6, +kept.level)) : 5, waited: waited.length || n.waits ? waited : ['trams', 'glasshouses', 'wheel', 'stadium'],
    engine5: typeof n.engineUsed === 'boolean' ? n.engineUsed : false };
}

// ---- what Florence says on the map, made from the same record as the picture (placeholders; QUESTIONS.md) ---------------------------------------
function florence(list, rec) { const h = (i) => list.includes(i), S = shown(rec);
  if (h(6)) return 'Power City shines from end to end, and your light runs out over the land to the other five towns. You can play any part again, and the city will show what you change.';
  if (h(5)) { const rb = S.waited.length ? ` A small ribbon hangs at each place that waited in the storm: ${listOf(S.waited.map((k) => PLACE_NAMES[k] || k))}.` : '';
    return `The storm is over and the whole city is lit.${rb} ${S.engine5 ? 'The Old Engine had to help in the night, so it still stands warm.' : 'Your night never needed the Old Engine, so it is out for good.'}`; }
  if (h(4)) return 'Canal Square, the Big Wheel and Neon Row are lit, and your steadiest evening glows as a ribbon round the Grid Hall\'s balcony. A storm is coming. Blackout Challenge is open at the north end of Windy Ridge. Click its yellow plate.';
  if (h(3)) return `${S.jars === 0 ? 'Your plan used every jar in the Jar Hall by the end of the day' : `The Jar Hall holds ${nOf(S.jars, 'jar', 'jars')} from your plan`}, and small signs show when the trams, the glasshouses and the water pump do their big jobs. ${S.engine3 ? 'The Old Engine still had to help, so its pollution still rises.' : 'The Old Engine was not needed, so its pollution has stopped.'} Grid Balancer is open on the Copper Bridge. Click its yellow plate.`;
  if (h(1) && h(2)) return 'Now you know how the city uses power and how the weather makes it. Battery Boss is open in the Jar Hall. Click its yellow plate.';
  if (h(1)) return 'Lantern Street is lit, and your string of lanterns hangs beside the Forecaster\'s pale one. Weather Watch at the sun terraces is still waiting. Click its yellow plate.';
  if (h(2)) return 'The turbines and the sun terraces shine with your light, and your sky cards hang on the weather mast. Demand Detective on Lantern Street is still waiting. Click its yellow plate.';
  return 'This is your city map. The city is only half lit, the jars are nearly empty, and the Old Engine is making pollution. Demand Detective on Lantern Street and Weather Watch at the sun terraces are open. Click a yellow plate. You can choose the order.';
}
const PLACE_NAMES = { trams: 'the tram depot', glasshouses: 'the glasshouses', wheel: 'the Big Wheel', stadium: 'the stadium', water: 'the water tower', homes: 'the homes', hospital: 'the hospital', shops: 'Neon Row', washers: 'the washers', signs: 'the signs' };
// what a plate that is not open yet makes Florence say: a full sentence that says what to play first
function whyLocked(i, list) { const left = LEVELS[i].needs.filter((k) => !list.includes(k)).map((k) => `${LEVELS[k].name} ${LEVELS[k].where}`);
  return `${LEVELS[i].name} opens when you have played ${listOf(left)}.`; }

// ---- the page ------------------------------------------------------------------------------------------------------------------------------
setPlace({ number: 6, town: W.title, level: '', label: '' });
// A level plays in a frame that fills the page. Owner, 8 Dec 2026: no drop-down list. Over a level's frame the corner holds one round map button,
// which goes back to the city map. Owner, 12 Dec 2026 (BACKLOG-4-6-SHARED-PLAN.md, section 3.3): on the map the round globe button at the top left goes up
// to the world map, where "AI Lab start page" now is, and "Start a new game" and the music are ordinary small buttons in a row at its top right, with
// their existing words; the plates keep clear of both (unclutter).
document.body.insertAdjacentHTML('beforeend', '<div class="play ui" id="play" hidden><div id="hold"></div></div>');
const app = document.querySelector('.app');
const musicBtn = btn(musicOn() ? W.musicOn : W.musicOff, 'quiet', () => { setMusic(!musicOn()); musicBtn.textContent = musicOn() ? W.musicOn : W.musicOff; music(); });
const mapButtons = document.createElement('div'); mapButtons.className = 'corner'; mapButtons.id = 'corner';
// "My discoveries" stands first in the row, once there is something in it; "Start a new game" shows only when there is something to start again
const foundBtn = btn(DISCOVERIES.words.myDiscoveries, 'quiet', () => showFound()), resetBtn = btn(W.reset, 'quiet', () => startAgain());
mapButtons.append(foundBtn, resetBtn, musicBtn);
$('view').append(mapButtons);
const showRow = () => { foundBtn.hidden = !hasDiscoveries({ id: 'power', D: DISCOVERIES }); resetBtn.hidden = !played.length; };
const globe = cornerButton({ into: $('view'), icon: 'world', says: W.world, label: W.world, buttonClass: 'btn sun', map: () => { if (busy || performance.now() < guardUntil) return; location.href = '../../world/index.html?from=power'; } });   // (14 Dec 2026) a double click on the map button over a level lands on the globe in the same corner: the globe waits as the plates do
cornerButton({ into: $('play'), buttonClass: 'btn sun', label: W.back, says: W.back, map: () => leave() });
// the plates that can be played and the map's small buttons are marked by the shared helper; a plate is off while it is
// put away for the arrival of the new light. Only one thing is "next" (owner, 8 Dec 2026): the open plate when exactly one is open; when two are open
// (Demand Detective and Weather Watch after the opening) the child chooses the order, so neither is marked.
const plateOff = (el) => el.classList.contains('away') || !!(window.game && window.game.busy);
setInterval(() => { const open = [...document.querySelectorAll('.plate.pcp.open')].filter((el) => !plateOff(el));
  document.querySelectorAll('.plate.pcp.pc-next').forEach((el) => { if (open.length !== 1 || el !== open[0]) el.classList.remove('pc-next'); });
  if (open.length === 1) open[0].classList.add('pc-next'); }, 250);
// (Part 2) the band's own buttons under the postcard and the badge are marked too, and the yellow one is the next press
watchPressable({ press: '.plate.pcp.open, .plate.pcp.played, #corner .btn, #tray .btn', next: '.plate.pcp.pc-next, #tray .btn.sun', off: (el) => (el.matches('.plate') && plateOff(el)) || (el.closest('#corner') && !!(window.game && window.game.busy)) });
let titled = false;

// ---- the camera of the map: low and close from the south-east, in blue evening light, drifting very slowly (DIRECTION.md section 7) --------------
// It keeps the Grid Hall's roof and the beacon in the picture, and reaches from Windy Ridge in the west to the Jar Hall in the east (QUESTIONS.md).
// Lowered and slanted on 7 Dec 2026 (it was eye 6, 80, 72 at -14, 0, -6 with 52 degrees, which looked straight down on the roofs).
const HOUR = 19.6, EYE = [40, 55, 100], AT = [-12, 10, -6];
let FOV = 44;
// ?cam=ex,ey,ez,ax,ay,az,fov tries another camera, for checking only
if (QS.has('cam')) { const v = QS.get('cam').split(',').map(Number); if (v.length === 7 && v.every(Number.isFinite)) { EYE.splice(0, 3, ...v.slice(0, 3)); AT.splice(0, 3, ...v.slice(3, 6)); FOV = v[6]; } }
let map = null, busy = false, guardUntil = 0, swayOn = true, sayTimer = 0;

// the pictures on the plates, drawn once on a canvas
function plateArt(kind) {
  const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d'), INK = '#1f2a44';
  const g = x.createLinearGradient(0, 0, 0, 128); g.addColorStop(0, '#2a3a78'); g.addColorStop(1, '#5a4f8a'); x.fillStyle = g; x.beginPath(); x.roundRect(0, 0, 128, 128, 20); x.fill();
  const glow = (cx, cy, r, col) => { const q = x.createRadialGradient(cx, cy, 1, cx, cy, r); q.addColorStop(0, col); q.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = q; x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fill(); };
  const mint = '#5fe3b0';
  if (kind === 'square') { x.fillStyle = '#dcb886'; x.fillRect(38, 34, 52, 74); x.fillStyle = '#b8683a'; x.fillRect(32, 26, 64, 10); x.fillStyle = '#ffb469'; for (let r = 0; r < 3; r++) for (let k = 0; k < 3; k++) x.fillRect(45 + k * 14, 46 + r * 18, 8, 10); x.fillStyle = '#0d2a36'; x.fillRect(0, 108, 128, 20); glow(64, 20, 18, mint); }
  else if (kind === 'lanterns') { x.strokeStyle = '#d9c9a6'; x.lineWidth = 3; x.beginPath(); x.moveTo(6, 34); x.quadraticCurveTo(64, 74, 122, 34); x.stroke(); for (let k = 0; k < 6; k++) { const t = (k + 0.5) / 6, px = 6 + 116 * t, py = 34 + 40 * 4 * t * (1 - t) * 0.5 + 6; glow(px, py, 14, 'rgba(95,227,176,0.9)'); x.fillStyle = mint; x.fillRect(px - 5, py - 3, 10, 14); }
    x.fillStyle = '#e04a3a'; x.beginPath(); x.moveTo(64, 60); x.lineTo(64, 88); x.lineTo(84, 74); x.fill(); x.fillStyle = '#dcb886'; x.fillRect(10, 96, 108, 32); }
  else if (kind === 'weather') { glow(40, 40, 30, 'rgba(255,236,200,0.95)'); x.fillStyle = '#fff4d8'; x.beginPath(); x.arc(40, 40, 14, 0, 7); x.fill(); x.fillStyle = '#e8eef8'; x.beginPath(); x.arc(70, 52, 14, 0, 7); x.arc(86, 46, 18, 0, 7); x.arc(102, 54, 12, 0, 7); x.fill();
    x.fillStyle = '#e8e2d6'; x.fillRect(84, 66, 5, 58); x.save(); x.translate(86, 66); x.fillStyle = mint; for (let k = 0; k < 3; k++) { x.rotate(Math.PI * 2 / 3); x.fillRect(-2, 0, 4, 30); } x.restore(); x.fillStyle = '#2b6f78'; x.fillRect(8, 98, 60, 10); x.fillRect(16, 110, 60, 10); }
  else if (kind === 'jar') { for (let k = 0; k < 3; k++) { const px = 26 + k * 38; x.fillStyle = 'rgba(200,230,240,0.35)'; x.fillRect(px - 12, 26, 24, 84); x.strokeStyle = '#cfeff2'; x.lineWidth = 3; x.strokeRect(px - 12, 26, 24, 84); const h = [70, 48, 26][k]; glow(px, 110 - h / 2, 26, 'rgba(95,227,176,0.6)'); x.fillStyle = mint; x.fillRect(px - 9, 108 - h, 18, h); } }
  else if (kind === 'balance') { x.fillStyle = '#c99a4a'; x.fillRect(60, 30, 8, 76); x.fillRect(40, 104, 48, 10); x.save(); x.translate(64, 34); x.rotate(-0.06); x.fillRect(-48, -3, 96, 6); x.restore(); x.strokeStyle = '#c99a4a'; x.lineWidth = 2;
    for (const s of [-1, 1]) { const px = 64 + s * 44; x.beginPath(); x.moveTo(px, 34); x.lineTo(px - 12, 66); x.moveTo(px, 34); x.lineTo(px + 12, 66); x.stroke(); x.fillStyle = s < 0 ? mint : '#ffb469'; x.beginPath(); x.ellipse(px, 68, 16, 5, 0, 0, 7); x.fill(); } }
  else if (kind === 'storm') { x.fillStyle = '#3a4466'; x.beginPath(); x.arc(44, 40, 20, 0, 7); x.arc(70, 34, 24, 0, 7); x.arc(94, 44, 18, 0, 7); x.fill(); x.fillStyle = '#ffe9a8'; x.beginPath(); x.moveTo(70, 50); x.lineTo(58, 80); x.lineTo(70, 80); x.lineTo(60, 110); x.lineTo(86, 72); x.lineTo(73, 72); x.lineTo(82, 50); x.fill();
    x.strokeStyle = '#9fb8e6'; x.lineWidth = 2; for (let k = 0; k < 6; k++) { x.beginPath(); x.moveTo(20 + k * 18, 70); x.lineTo(14 + k * 18, 86); x.stroke(); } }
  else if (kind === 'beacon') { glow(64, 46, 42, 'rgba(95,227,176,0.9)'); x.fillStyle = mint; x.beginPath(); x.arc(64, 46, 14, 0, 7); x.fill(); x.fillStyle = '#b8683a'; x.beginPath(); x.moveTo(26, 128); x.lineTo(40, 76); x.lineTo(88, 76); x.lineTo(102, 128); x.fill(); x.fillStyle = '#7fc7c0'; x.fillRect(46, 84, 36, 12);
    x.fillStyle = '#fff8e0'; for (const [a, b] of [[16, 16], [110, 22], [100, 96], [14, 92]]) { x.beginPath(); x.arc(a, b, 2.2, 0, 7); x.fill(); } }
  x.strokeStyle = INK; x.lineWidth = 0; return c.toDataURL('image/png'); }
const ARTS = {}; const artOf = (k) => (ARTS[k] = ARTS[k] || plateArt(k));

// ---- the map scene: the shared city, and the marks of the levels on it -------------------------------------------------------------------------
function makeMap(rec) {
  const s = newScene(100); const S = shown(rec);
  const city = buildCity(s, { hour: HOUR, colour: S.colour, lit: 0.4, jars: 1, trams: 'run', centre: [-6, 4], shadowHalf: 110 });
  Object.assign(s, { eye: [...EYE], at: [...AT], fov: FOV, minAspect: 1.6 });
  const M = { s, city, plates: [], marks: null };
  // a lure at the foot of the post of every plate that can be played (a pulsing yellow ring on the ground, a soft beam up the post, sparkles): full
  // for an open plate, quieter for a played one, none for a locked one; it shows only while the plates are out (CLICK-AUDIT.md)
  M.lures = makeLures(THREE, cam, canvas);
  // the plates: a thin copper post in the city and a plate above it that is an HTML plate, so that it can be clicked and its words are always sharp
  const POST = new THREE.MeshLambertMaterial({ color: '#b8683a' });
  for (let i = 0; i < N; i++) { const L = LEVELS[i], post = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.2, 1, 8), POST); post.castShadow = true; s.g.add(post);
    const p = plate(s, '', [0, 0, 0], 'pcp'); p.el.addEventListener('click', () => clickPlate(i)); p.el.addEventListener('pointerenter', () => { if (!p.el.classList.contains('away')) { try { city.snd.tick(); } catch (e) { /* no sound */ } } });
    const pl = { i, post, p, key: '' };
    const can = (want) => () => map === M && playing < 0 && !busy && pl.key === want;
    // (owner, 8 Dec 2026: no glow, so the lure keeps its pulsing ground ring and has no beam of light)
    pl.lure = M.lures.add(s.g, { x: L.at[0], y: L.at[1], z: L.at[2], r: 1.9, beam: 0, can: can('open') });
    pl.lure2 = M.lures.add(s.g, { x: L.at[0], y: L.at[1], z: L.at[2], r: 1.3, beam: 0, small: true, can: can('played') });
    pl.place = (h, dx = 0, dz = 0) => { pl.h = h; pl.dx = dx; pl.dz = dz; const x = L.at[0] + dx, z = L.at[2] + dz, g = L.at[1]; post.scale.y = h; post.position.set(x, g + h / 2, z); p.pos.set(x, g + h, z);
      for (const q of [pl.lure, pl.lure2]) q.g.position.set(x, g + 0.08, z); };
    pl.place(5); M.plates.push(pl); }
  M.marks = buildMarks(M);
  s.tick = (t, dt) => { city.tick(t, dt); M.marks.tick(t, dt); M.lures.tick(t, M.plates.find((pl) => pl.p.el.matches(':hover'))?.lure || null);
    if (swayOn && map === M && !busy) { const a = (2.5 * Math.PI / 180) * Math.sin(t * 2 * Math.PI / 90), ox = EYE[0] - AT[0], oz = EYE[2] - AT[2]; s.eye = [AT[0] + ox * Math.cos(a) + oz * Math.sin(a), EYE[1], AT[2] - ox * Math.sin(a) + oz * Math.cos(a)]; fit(); } };
  return M; }

// ---- the marks: DIRECTION.md section 5, built in the map scene and set from the record each time the map shows ------------------------------------
// Each level's mark is its own group, so that it can grow in when the light arrives.
const BASE = { homes: 0.45, school: 0.2, bakery: 0.6, shops: 0.35, square: 0.5, wheel: 0.15, glasshouses: 0.55, trams: 0.4, water: 0.3, stadium: 0.1, hospital: 0.9, gridHall: 0.85, jarHall: 0.35, workshops: 0.3, ridge: 0.1, terraces: 0.1 };
const LIT_BY = { 1: ['homes', 'school', 'bakery'], 2: ['ridge', 'terraces'], 3: ['jarHall', 'trams', 'water', 'glasshouses'], 4: ['square', 'wheel', 'shops', 'gridHall'], 5: Object.keys(BASE) };
function buildMarks(M) {
  const { s, city } = M, root = new THREE.Group(); s.g.add(root); const groups = {};
  const G = (i) => { const g = new THREE.Group(); root.add(g); groups[i] = g; return g; };
  const glowM = (k = 2.2) => childGlow(k); const PALE = paleMat();
  // 1. Demand Detective: two strings of lanterns across Lantern Street, the child's bright one with its three flags, and the Forecaster's pale one beside it
  const g1 = G(1), str = [], pale = [], flagG = new THREE.Group(); g1.add(flagG);
  const LX0 = -40, LX1 = -8, LZ = 18, LY = 8.6;
  for (let k = 0; k < 24; k++) { const t = (k + 0.5) / 24, x = LX0 + (LX1 - LX0) * t, sag = 4 * t * (1 - t);
    const a = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.7, 0.5), glowM(2.0)); a.position.set(x, LY - sag * 1.6, LZ - 0.7); g1.add(a); str.push(a);
    const b = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.6, 0.45), PALE); b.position.set(x, LY - 0.6 - sag * 1.4, LZ + 0.9); g1.add(b); pale.push(b); }
  for (const [zz, yy] of [[LZ - 0.7, LY], [LZ + 0.9, LY - 0.6]]) { const pts = []; for (let k = 0; k <= 30; k++) { const t = k / 30, sag = 4 * t * (1 - t); pts.push(new THREE.Vector3(LX0 + (LX1 - LX0) * t, yy + 0.35 - sag * (zz < LZ ? 1.6 : 1.4), zz)); }
    const line = new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), new THREE.LineBasicMaterial({ color: zz < LZ ? '#d9c9a6' : '#f4f1e8', transparent: true, opacity: zz < LZ ? 1 : 0.5 })); g1.add(line); }
  const FLAG = new THREE.MeshLambertMaterial({ color: '#e04a3a', side: THREE.DoubleSide, emissive: '#6a1a10' });
  const flags = [0, 1, 2].map(() => { const f = new THREE.Group(); const pole = new THREE.Mesh(new THREE.BoxGeometry(0.08, 1.6, 0.08), new THREE.MeshLambertMaterial({ color: '#3a2a20' })); pole.position.y = 0.8; f.add(pole);
    const shape = new THREE.Shape(); shape.moveTo(0, 0); shape.lineTo(1.2, -0.4); shape.lineTo(0, -0.8); const cloth = new THREE.Mesh(new THREE.ShapeGeometry(shape), FLAG); cloth.position.set(0.05, 1.6, 0); f.add(cloth); flagG.add(f); return f; });
  // 2. Weather Watch: the four sky cards on the weather mast's line, each with three small racks (the child's, the Forecaster's pale one and the real day's)
  const g2 = G(2), ML = city.mastLine, cardTex = document.createElement('canvas'); cardTex.width = 512; cardTex.height = 160; const cardMap = new THREE.CanvasTexture(cardTex); cardMap.colorSpace = THREE.SRGBColorSpace;
  const cards = [0, 1, 2, 3].map((k) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1.9, 2.4), new THREE.MeshBasicMaterial({ map: cardMap, side: THREE.DoubleSide, toneMapped: false }));
    m.geometry = m.geometry.clone(); const uv = m.geometry.attributes.uv; for (let j = 0; j < uv.count; j++) uv.setX(j, (k + uv.getX(j)) / 4); uv.needsUpdate = true;
    const t = 0.22 + k * 0.18, a = new THREE.Vector3(...ML.from), b = new THREE.Vector3(...ML.to), p = a.clone().lerp(b, t); m.position.set(p.x, p.y - 1.5, p.z); m.rotation.y = -0.5; g2.add(m); return m; });
  function drawCards(sky, col) { const x = cardTex.getContext('2d'); x.clearRect(0, 0, 512, 160);
    for (let k = 0; k < 4; k++) { const ox = k * 128; x.fillStyle = '#fbf6ea'; x.fillRect(ox + 4, 4, 120, 152); x.strokeStyle = '#6b3f22'; x.lineWidth = 4; x.strokeRect(ox + 4, 4, 120, 152);
      const racks = [[sky.said[k], col], [Math.max(0, sky.said[k] + [0, 1, -1, 1][k]), '#d8d4ca'], [sky.real[k], col]];
      racks.forEach(([v, c], j) => { for (let n = 0; n < 10; n++) { x.fillStyle = n < v ? c : '#e4dccb'; x.globalAlpha = j === 1 && n < v ? 0.75 : 1; x.fillRect(ox + 18 + j * 34, 140 - n * 12.5, 26, 10); } x.globalAlpha = 1; }); }
    cardMap.needsUpdate = true; }
  // 3. Battery Boss: a small digital time sign on the tram depot, the water tower and the glasshouses, showing when the child's plan runs each big job
  const g3 = G(3); const signAt = { trams: [PLACES.tramDepot.x, 7.4, PLACES.tramDepot.z2 + 0.2], water: [PLACES.waterTower.x, 10.5, PLACES.waterTower.z2 + 0.4], glasshouses: [PLACES.glasshouses.x - 6, 6.2, PLACES.glasshouses.z2 + 0.2] };
  const timeSigns = Object.fromEntries(Object.entries(signAt).map(([k, pos]) => { const cv = document.createElement('canvas'); cv.width = 256; cv.height = 96; const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace;
    const m = new THREE.Mesh(new THREE.PlaneGeometry(4.2, 1.6), new THREE.MeshBasicMaterial({ map: tx, toneMapped: false })); m.position.set(...pos); const back = new THREE.Mesh(new THREE.BoxGeometry(4.5, 1.9, 0.2), new THREE.MeshLambertMaterial({ color: '#2a1e18' })); back.position.set(pos[0], pos[1], pos[2] - 0.15);
    g3.add(m, back); return [k, { cv, tx, m }]; }));
  function drawTime(k, hook, col) { const { cv, tx } = timeSigns[k], x = cv.getContext('2d'); x.fillStyle = '#0d1424'; x.fillRect(0, 0, 256, 96); x.fillStyle = col; x.font = 'bold 64px ui-monospace, Menlo, monospace'; x.textAlign = 'center'; x.textBaseline = 'middle';
    x.shadowColor = col; x.shadowBlur = 14; x.fillText(`${String(hook * 3).padStart(2, '0')}:00`, 128, 50); tx.needsUpdate = true; }
  // 4. Grid Balancer: the great balance glowing on the balcony, and the child's steadiest trace as a ribbon of light round the balcony
  const g4 = G(4), GH = PLACES.gridHall, BY = 12.9, BZ = GH.z2 + 2.75;
  const bal = new THREE.Group(); bal.position.set(GH.x + 3.2, 12.2, GH.z2 + 1.6); g4.add(bal); const BRASS = new THREE.MeshStandardMaterial({ color: '#d9a64a', metalness: 0.8, roughness: 0.3, emissive: '#6a4a10', emissiveIntensity: 0.6 });
  { const post = new THREE.Mesh(new THREE.BoxGeometry(0.25, 2.4, 0.25), BRASS); post.position.y = 1.2; bal.add(post); const beam = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.16, 0.16), BRASS); beam.position.y = 2.4; bal.add(beam);
    for (const sx of [-1, 1]) { const pan = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.35, 0.1, 16), glowM(1.6)); pan.position.set(sx * 1.2, 1.6, 0); bal.add(pan); } }
  let ribbon = null;
  function drawRibbon(steady) { if (ribbon) { g4.remove(ribbon); ribbon.geometry.dispose(); } const pts = [], amp = 0.08 + 0.5 * (1 - steady / 6);
    for (let k = 0; k <= 120; k++) { const t = k / 120, x = GH.x - 5.6 + 11.2 * t; pts.push(new THREE.Vector3(x, BY + 0.2 + amp * Math.sin(t * 31) * Math.sin(t * 7 + 1), BZ + 0.15)); }
    ribbon = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 160, 0.09, 6, false), glowM(2.6)); g4.add(ribbon); }
  // 5. Blackout Challenge: a small ribbon tied at each place that waited in the storm
  const g5 = G(5), RIB = { trams: [PLACES.tramDepot.x - 3, 6.4, PLACES.tramDepot.z2], glasshouses: [PLACES.glasshouses.x + 2, 5.4, PLACES.glasshouses.z2], wheel: [PLACES.bigWheel.x, 2.2, PLACES.bigWheel.z + 1.6], stadium: [PLACES.stadium.x - 4, 8.4, PLACES.stadium.z2], water: [PLACES.waterTower.x, 6, PLACES.waterTower.z2 + 0.4], homes: [-30, 12.4, 22], shops: [2.5, 6.4, 24], signs: [-3.5, 6.4, 26], washers: [-20, 9.4, 26] };
  const ribbons = Object.fromEntries(Object.entries(RIB).map(([k, pos]) => { const r = new THREE.Group(); r.position.set(...pos); const knot = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.4, 0.3), glowM(2)); r.add(knot);
    for (const sx of [-1, 1]) { const tail = new THREE.Mesh(new THREE.BoxGeometry(0.22, 1.4, 0.08), glowM(1.6)); tail.position.set(sx * 0.25, -0.75, 0); tail.rotation.z = sx * 0.25; r.add(tail); } g5.add(r); return [k, r]; }));
  // 6. Lights On: light lines run out over the land from the Grid Hall to the five other towns of the chapter
  const g6 = G(6), outLines = [];
  for (const [name, n] of Object.entries(NEIGHBOURS)) { const a = n.bearing * Math.PI / 180, far = Math.min(n.dist, 230), from = new THREE.Vector3(GH.x, 31, GH.z), to = new THREE.Vector3(GH.x + Math.cos(a) * far, 6, GH.z + Math.sin(a) * far);
    const mid = from.clone().lerp(to, 0.5); mid.y += 18; const curve = new THREE.QuadraticBezierCurve3(from, mid, to); const tube = new THREE.Mesh(new THREE.TubeGeometry(curve, 60, 0.12, 6, false), glowM(1.2)); g6.add(tube);
    const beads = []; for (let k = 0; k < 6; k++) { const b = new THREE.Mesh(new THREE.SphereGeometry(0.45, 10, 8), glowM(1.8)); g6.add(b); beads.push(b); } outLines.push({ name, curve, beads }); }
  let state = { list: [], S: null };
  // set(rec, list, now): every mark from the record and the list of finished levels; now: the city's light changes at once
  function set(rec, list, now = true) { const h = (i) => list.includes(i), S = shown(rec); state = { list, S };
    city.setColour(COLOURS[S.colour]);
    // the city's light: half lit and patchy after the opening, and each level adds its districts (DIRECTION.md section 5)
    const want = { ...BASE }; for (const i of [1, 2, 3, 4, 5]) if (h(i)) for (const d of LIT_BY[i]) want[d] = 1;
    if (h(6)) for (const d of Object.keys(want)) want[d] = 1;
    for (const [d, k] of Object.entries(want)) city.light(d, k, now);
    city.setTurbineGlow(h(2) ? 1 : 0); city.setPanelGlow(h(2) ? 1 : 0); city.setWind(h(2) ? 0.55 : 0.25);
    city.setJars(h(3) ? S.jars : h(5) ? 6 : 1, now);
    const engine = h(5) ? (S.engine5 ? 0.25 : 0) : h(3) ? (S.engine3 ? 0.6 : 0) : 0.85; city.setEngine(engine);
    // the beads on the lines: what is lit draws power, and the Old Engine sends grey-brown beads while it runs
    for (const n of ['homes', 'school', 'shops', 'square', 'wheel', 'glasshouses', 'trams', 'water', 'stadium', 'hospital']) city.flow(n, Math.round(1 + 6 * (want[n === 'school' ? 'school' : n] ?? 0.5)));
    city.flow('ridge', h(2) ? 7 : 2); city.flow('terraces', h(2) ? 3 : 0); city.flow('jars', h(3) ? 3 + Math.round(S.jars / 3) : 1); city.flow('engine', engine > 0 ? Math.round(2 + engine * 5) : 0, 'engine');
    // 1
    g1.visible = h(1); if (h(1)) { const set3 = S.flags.slice(0, 3); flags.forEach((f, k) => { const hr = set3[k]; f.visible = hr != null; if (hr != null) { const a = str[hr].position; f.position.set(a.x, a.y - 2.4, a.z - 0.4); } });
      pale.forEach((b, k) => { b.position.y = LY - 0.6 - 4 * ((k + 0.5) / 24) * (1 - (k + 0.5) / 24) * 1.4 + (S.fit === 'loose' ? Math.sin(k * 1.7) * 0.5 : 0); }); }
    // 2
    g2.visible = h(2); if (h(2)) drawCards(S.sky, COLOURS[S.colour]);
    // 3
    g3.visible = h(3); if (h(3)) for (const k of ['trams', 'water', 'glasshouses']) drawTime(k, S.jobs[k], COLOURS[S.colour]);
    // 4
    g4.visible = h(4); if (h(4)) drawRibbon(S.steady);
    // 5
    g5.visible = h(5); for (const [k, r] of Object.entries(ribbons)) r.visible = h(5) && S.waited.includes(k);
    // 6
    g6.visible = h(6); }
  function tick(t) { const { list } = state; if (list.includes(6)) for (const L of outLines) L.beads.forEach((b, k) => { const u = ((t * 0.08 + k / L.beads.length) % 1); b.position.copy(L.curve.getPoint(u)); });
    if (list.includes(1)) str.forEach((a, k) => { a.rotation.z = Math.sin(t * 1.3 + k) * 0.08; });
    if (list.includes(5)) for (const r of Object.values(ribbons)) if (r.visible) r.rotation.z = Math.sin(t * 2.2 + r.position.x) * 0.15; }
  // where the marks of the child's work stand, as groups of points in the city; the plates must keep clear of them (DIRECTION.md section 7)
  function spots() { const out = [];
    if (g1.visible) out.push([[LX0, LY + 1.2, LZ - 0.7], [LX1, LY + 1.2, LZ + 0.9], [(LX0 + LX1) / 2, LY - 4.4, LZ]]);
    if (g2.visible) for (const c of cards) { const p = c.position; out.push([[p.x - 1.2, p.y - 1.4, p.z], [p.x + 1.2, p.y + 1.4, p.z]]); }
    if (g3.visible) for (const p of Object.values(signAt)) out.push([[p[0] - 2.4, p[1] - 1.1, p[2]], [p[0] + 2.4, p[1] + 1.1, p[2]]]);
    if (g4.visible) out.push([[GH.x - 5.6, 15.2, BZ], [GH.x + 5.6, 12, BZ]]);
    if (g5.visible) for (const r of Object.values(ribbons)) if (r.visible) { const p = r.position; out.push([[p.x - 0.6, p.y + 0.4, p.z], [p.x + 0.6, p.y - 1.6, p.z]]); }
    return out; }
  return { set, tick, groups, spots };
}

// ---- the plates: their state, and where they stand so that none touches another, a face, the jars or the buttons at the top ------------------------
// (PART-2-PLAN.md section 7) the plate "Lights On" is not on the map before this attempt's farewell has been seen, because the ending leads to it by itself
const shownPlate = (i) => i !== 6 || has(6) || allOpen;
function stylePlates(M) { for (const pl of M.plates) { const i = pl.i; pl.p.el.hidden = !shownPlate(i); if (!shownPlate(i)) pl.post.visible = false; const st = has(i) ? 'played' : isOpen(i) ? 'open' : 'locked';
  if (pl.key === st) continue; pl.key = st; pl.p.el.className = `plate pcp ${st}${busy ? ' away' : ''}`;
  pl.p.el.innerHTML = `<img alt="" src="${artOf(LEVELS[i].pic)}"><span class="nm">${esc(LEVELS[i].name)}</span>${st === 'played' ? '<i class="tick" aria-label="played"></i>' : st === 'locked' ? '<i class="lock" aria-hidden="true"></i>' : ''}`;
  // a played or locked plate shows its name only under the pointer (click-game.css), so a screen reader is given it here
  pl.p.el.setAttribute('aria-label', LEVELS[i].name); pl.p.el.setAttribute('role', 'button'); } }
function showPlates(on) { if (!map) return; for (const pl of map.plates) { pl.p.el.classList.toggle('away', !on); pl.post.visible = on && shownPlate(pl.i); } }
// Plates stand over their own places; where two would touch, a post is made taller or shorter, or moved a little to one side. Worked out on the screen
// at the camera's middle position each time the map shows, because the picture's shape depends on the window.
function unclutter() { if (!map || playing >= 0) return; resize(); const r = canvas.getBoundingClientRect(); if (r.width < 100 || r.height < 100) return; const M = map, s = M.s, save = [...s.eye]; s.eye = [...EYE]; fit();
  const P = (p) => project(p[0], p[1], p[2], r), GAP = 12;
  const keep = [...document.querySelectorAll('#corner .btn, .view .press-corner-btn')].filter((el) => el.offsetParent && el.getBoundingClientRect().width).map((el) => { const q = el.getBoundingClientRect(); return [q.left - 8, q.top - 8, q.right + 8, q.bottom + 8]; });
  // the great jars behind the Jar Hall's glass, and the faces of the people on the square, must stay in sight
  { const JH = PLACES.jarHall, a = P([JH.x1, 1, JH.z2]), b = P([JH.x2, 7, JH.z2]); keep.push([Math.min(a[0], b[0]), Math.min(a[1], b[1]), Math.max(a[0], b[0]), Math.max(a[1], b[1])]); }
  for (const o of [M.city.people.amara, ...M.city.family].filter(Boolean)) { const v = o.root ? o.root.getWorldPosition(new THREE.Vector3()) : null; if (!v) continue; const c = P([v.x, v.y + 1.8, v.z]); keep.push([c[0] - 14, c[1] - 14, c[0] + 14, c[1] + 14]); }
  // the marks of the child's work (lantern strings, sky cards, time signs, the balance and its ribbon, the ribbons of the storm) must stay in sight too
  for (const pts of M.marks.spots()) { const q = pts.map(P), xs = q.map((p) => p[0]), ys = q.map((p) => p[1]); keep.push([Math.min(...xs) - 6, Math.min(...ys) - 6, Math.max(...xs) + 6, Math.max(...ys) + 6]); }
  const meet = (a, b, g = 0) => Math.max(0, Math.min(a[2], b[2]) + g - Math.max(a[0], b[0])) * Math.max(0, Math.min(a[3], b[3]) + g - Math.max(a[1], b[1]));
  const boxAt = (pl, h, dx, dz) => { const L = LEVELS[pl.i], c = P([L.at[0] + dx, L.at[1] + h, L.at[2] + dz]), w = pl.p.el.offsetWidth || 220, hh = pl.p.el.offsetHeight || 70; return [c[0] - w / 2, c[1] - hh, c[0] + w / 2, c[1]]; };
  const opts = M.plates.map((pl) => { const list = []; for (const h of [2, 3.5, 5, 7, 9, 12, 15, 19, 24]) for (const dx of [0, -1.5, 1.5, -3, 3, -4.5, 4.5, -6, 6, -10, 10, -14, 14, -18, 18, -22, 22]) for (const dz of [0, -3, 3, -6, 6, -10, -14, 10, 14, 18, 24]) { const b = boxAt(pl, h, dx, dz); list.push({ h, dx, dz, b, d: Math.abs(h - 4) * 5 + (Math.abs(dx) + Math.abs(dz)) * 5 }); } return list; });
  const out = (b) => (b[0] < r.left + 6 || b[2] > r.right - 6 || b[1] < r.top + 6 || b[3] > r.bottom - 6 ? 1e6 : 0);
  const pick = opts.map((list) => list[0]);
  // touching a button, a face, the jars or a mark at all costs far more than standing higher or further off: a sliver of overlap used to be cheaper
  const cost = (k, o) => out(o.b) + keep.reduce((n, q) => { const m = meet(o.b, q); return n + (m > 0 ? 400000 + m * 500 : 0); }, 0) + pick.reduce((n, p, m) => { const a = m !== k ? meet(o.b, p.b, GAP) : 0; return n + (a > 0 ? 400000 + a * 500 : 0); }, 0) + o.d;
  // start each plate where it touches no button, face, jar or mark, then let the plates step out of one another's way
  { const alone = (o) => out(o.b) + keep.reduce((n, q) => n + (meet(o.b, q) > 0 ? 400000 : 0), 0) + o.d; opts.forEach((list, k) => { pick[k] = list.reduce((a, o) => (alone(o) < alone(a) ? o : a), list[0]); }); }
  for (let round = 0; round < 12; round++) for (let k = 0; k < pick.length; k++) { let best = pick[k], bc = cost(k, best); for (const o of opts[k]) { const c = cost(k, o); if (c < bc) { bc = c; best = o; } } pick[k] = best; }
  // (a plate that is not on the map was still given a place, so that the others stand where they stood before it appears)
  M.plates.forEach((pl, k) => pl.place(pick[k].h, pick[k].dx, pick[k].dz));
  const clash = []; pick.forEach((o, k) => { if (out(o.b)) clash.push(`${LEVELS[k].name}: the edge`); keep.forEach((q) => { if (meet(o.b, q)) clash.push(`${LEVELS[k].name}: a button, a face, the jars or a mark of the child's work (${q.map(Math.round)})`); }); pick.forEach((p, m) => { if (m > k && meet(o.b, p.b, 4)) clash.push(`${LEVELS[k].name} and ${LEVELS[m].name}`); }); });
  s.eye = save; fit(); window.game.clash = clash; }
new ResizeObserver(() => { if (map && playing < 0) requestAnimationFrame(unclutter); }).observe(view);

// ---- showing the map, and the arrival of the new light ------------------------------------------------------------------------------------------
function showMap(before = null, playedBefore = null, plates = true) { const mine = ++maps;
  const rec = readRecord(); played = doneOf(rec); const oldRec = before || rec, oldList = playedBefore || played;
  app.classList.remove('asleep'); $('play').hidden = true; $('hold').replaceChildren(); swayOn = true;
  if (!map) map = makeMap(oldRec); setScene(map.s); Object.assign(map.s, { eye: [...EYE], at: [...AT], fov: FOV }); map.city.setAlive(true);
  map.marks.set(oldRec, oldList, true); for (const pl of map.plates) pl.key = ''; stylePlates(map); showRow(); say(ending ? '' : florence(oldList, oldRec));
  // the title of the map shows as plain words for three seconds the first time the map shows (it was a pill at the top all the time)
  if (!titled && !ending && plates) { titled = true; showTitle($('view'), '', W.title); }
  requestAnimationFrame(unclutter);
  const changed = JSON.stringify(rec) !== JSON.stringify(oldRec) || oldList.join() !== played.join();
  if (!before || !changed) { finishArrival(rec, plates); return Promise.resolve(mine); }
  return arrive(rec, oldRec, oldList, plates).then(() => mine); }
let maps = 0;
// the city as it was for half a second, then a chime, and the new light arrives district by district over two seconds (DIRECTION.md section 7)
// (PROUD-PLAN item 4) after parts 0 to 4 the camera first glides to a near view of the part's place, so that the child sees the mark the work left;
// after Blackout Challenge and the closing it stays wide, because the whole city changes
const GHL = PLACES.gridHall;
const NEAR = { 0: [PLACES.canalSquare.x, 0, PLACES.canalSquare.z], 1: [-24, 0, 18], 2: [PLACES.weatherMast.x, 8, PLACES.weatherMast.z],
  3: [PLACES.jarHall.x, 0, PLACES.jarHall.z2], 4: [GHL.x, GHL.balcony, GHL.z2 + 2.75] };
const lerpN = (a, b, k) => a + (b - a) * k, mixV = (a, b, k) => a.map((v, j) => lerpN(v, b[j], k));
function glide(to, sec) { const s = map.s, from = { eye: [...s.eye], at: [...s.at], fov: s.fov };
  return tw(sec, (k) => { const e = ease(k); s.eye = mixV(from.eye, to.eye, e); s.at = mixV(from.at, to.at, e); s.fov = lerpN(from.fov, to.fov, e); fit(); }); }
async function arrive(rec, oldRec, oldList, plates = true) {
  busy = true; window.game.arriving = true; showPlates(false); const me = ++arrivals, T0 = performance.now();
  const part = ended >= 0 ? ended : -1, near = NEAR[part];
  if (near) { say(florence(played, rec)); await glide({ eye: [near[0] + 18, near[1] + 22, near[2] + 34], at: [near[0], near[1] + 4, near[2]], fov: FOV }, 1.2); }
  else await wait(0.5);
  if (me !== arrivals) return; chime();
  const newList = played, groups = map.marks.groups, fresh = [1, 2, 3, 4, 5, 6].filter((i) => newList.includes(i) && (!oldList.includes(i) || JSON.stringify(rec) !== JSON.stringify(oldRec)));
  // the districts light one after another, then every mark of the record is set and the new level's mark grows in
  const S0 = shown(oldRec), want = { ...BASE }; for (const i of [1, 2, 3, 4, 5]) if (newList.includes(i)) for (const d of LIT_BY[i]) want[d] = 1; if (newList.includes(6)) for (const d of Object.keys(want)) want[d] = 1;
  const order = Object.keys(want).filter((d) => Math.abs(want[d] - (map.city.lit(d) || 0)) > 0.05); order.forEach((d, k) => setTimeout(() => { if (me === arrivals) map.city.light(d, want[d]); }, (k / Math.max(1, order.length)) * 1600));
  map.marks.set(rec, newList, false); void S0;
  const grow = (k) => { for (const i of fresh) { const g = groups[i]; if (g) g.scale.set(1, Math.max(0.001, ease(k)), 1); } };
  await tw(2, grow); if (me !== arrivals) return; grow(1); window.game.halfway = true; await holdForPicture(); window.game.halfway = false;
  if (near) { await wait(1.5); if (me !== arrivals) return; await glide({ eye: [...EYE], at: [...AT], fov: FOV }, 1.2); if (me !== arrivals) return; }
  window.game.lastArrival = (performance.now() - T0) / 1000; finishArrival(rec, plates); }
const holdForPicture = () => new Promise((go) => { if (!window.game.hold) return go(); const w = () => { if (!window.game.hold) go(); else setTimeout(w, 100); }; w(); });
let arrivals = 0;
const wait = (sec) => tw(sec, () => {});
function finishArrival(rec, plates = true) { busy = !plates; window.game.arriving = false; if (!map) return; for (const g of Object.values(map.marks.groups)) g.scale.set(1, 1, 1);
  for (const pl of map.plates) pl.key = ''; stylePlates(map); say(ending ? '' : florence(played, rec)); requestAnimationFrame(() => requestAnimationFrame(unclutter)); showPlates(plates); guardUntil = performance.now() + 600; window.game.mapShown++; fullness(); music(); showRow(); }
function say(text, hold = 0) { clearTimeout(sayTimer); ui({ step: W.title, say: [text], tray: [], over: '' });
  if (hold) sayTimer = setTimeout(() => { if (playing < 0 && !busy) ui({ step: W.title, say: [florence(played, readRecord())], tray: [], over: '' }); }, hold); }

// ---- the map's small buttons (PART-2-PLAN.md section 9.1) ------------------------------------------------------------------------------------------
// while a sheet of the shared parts lies over the map, the plates and the map's own buttons are out of sight
function quiet(on) { busy = on; document.body.classList.toggle('pc-sheet', on); if (!map) return; showPlates(!on); if (!on) { say(florence(played, readRecord())); showRow(); guardUntil = performance.now() + 400; } }
const free = () => map && playing < 0 && !busy && !ending;
function showFound() { if (!free()) return; const o = { id: 'power', rewards: { ...REWARDS }, D: DISCOVERIES, names: NAMES };
  if (!m.everComplete()) { myDiscoveries(o); return; }   // before the mission is finished it is the book alone, which has its own cover
  quiet(true); myDiscoveries({ ...o, onDone: () => quiet(false) }); }
async function startAgain() { if (!free()) return; quiet(true); if (!await askReplay({ id: 'power', D: DISCOVERIES, keys: KEYS, onReplay: newGame })) quiet(false); }
// a new attempt: the postcard, the badge and the stamp stay (../../explorer/record.js)
function newGame() { allOpen = false; document.body.classList.remove('pc-sheet'); busy = false; played = []; if (map) map.marks.set({}, [], true); open(0, '', true); }

// ---- the ending, in the shared order (PART-2-PLAN.md section 7). It goes on from the part that was reached ------------------------------------------
let waiting = null; const until = (what) => new Promise((res) => { waiting = { what, res }; });
// the two halves of the closing are its own pages, ?seg=debrief and ?seg=farewell; while the ending runs, nothing on this page can be pressed but the rewards
async function runEnding(before = null, list = null) { if (ending) return; ending = true; window.game.ending = true; document.body.classList.add('pc-sheet'); music();
  await showMap(before, list, false); if (before) await wait(1.2);   // the light of the last level arrives over the city, with no plates and nothing said
  await closing({ id: 'power', D: DISCOVERIES, steps: {
    creative: () => openIsland(),
    debrief: () => { const p = until('debriefed'); open(6, 'seg=debrief', true); return p; },
    questions: () => { const p = until('asked'); if (playing !== 6) open(6, 'seg=debrief&at=q1', true); return p; },
    reveal: showReveal,
    farewell: () => { const p = until('next'); say(''); /* the reveal's button is taken off the band under the farewell */ open(6, 'seg=farewell', true); return p; } } });
  ending = false; window.game.ending = false; document.body.classList.remove('pc-sheet'); levelEnded(6); const was = snap, had = snapList; dropFrame(); choices(was, had); }

// ---- Light Up My Island, and the three choices on a finished city (PART-2-PLAN.md sections 8.9, 9.3 and 9.4) ----------------------------------------
// The island is the child's own page in ../island/. It is not a level: it has no plate, it never changes the list of finished levels, and nothing of it is read here.
// openIsland() gives back a promise that is kept when the child leaves, by the page's own button or by the round map button
const ISLAND = LEVELS.length, ISLAND_NAME = 'Light Up My Island'; let islandLeft = null;
function openIsland() { playing = ISLAND; ended = -1; if (map) map.city.setAlive(false); clearInterval(watcher); if (tidier) tidier.disconnect(); tidier = null; const q = new URLSearchParams(); for (const k of ['speed', 'fx', 'plain', 'fps']) if (QS.has(k)) q.set(k, QS.get(k));
  frame = document.createElement('iframe'); frame.title = ISLAND_NAME; const f = frame; f.addEventListener('load', () => hearPress(f)); frame.src = `../island/index.html?${q}`; $('hold').replaceChildren(frame); $('play').classList.remove('whole'); $('play').hidden = false; app.classList.add('asleep'); setScene(empty); fullness(); music(); return new Promise((res) => { islandLeft = res; }); }
function leaveIsland() { const go = islandLeft; islandLeft = null; if (!go) return; dropFrame(); go(); }
// the three choices stand over the lit city with no plate on it. "Go to the map" shows the map with every plate
async function choices(before = null, list = null) { document.body.classList.add('pc-sheet'); await showMap(before, list, false); quiet(true); say(''); map.city.lightAll(1, !before); music();
  finishedChoices({ id: 'power', D: DISCOVERIES, keys: KEYS, rewards: { ...REWARDS }, names: NAMES, onCreate: () => { openIsland().then(() => choices()); }, onReplay: newGame,
    onMap: () => { allOpen = !played.length; for (const pl of map.plates) pl.key = ''; stylePlates(map); quiet(false); requestAnimationFrame(unclutter); } }); }
// the postcard and the badge over the fully lit city, with no plate and nothing to press but the sheet's own buttons
const showReveal = () => new Promise((go) => { dropFrame(); document.body.classList.add('pc-sheet'); showMap(null, null, false); map.city.lightAll(1, true);
  breath({ sec: 0.5 }); reveal({ ...REWARDS, stamped: m.stamped(), onDone: go }); });   // (MU-d) the music dips as the postcard begins

// ---- clicking a plate -----------------------------------------------------------------------------------------------------------------------------
const counts = { decisions: 0 };
function clickPlate(i) { if (ending || playing >= 0 || busy || performance.now() < guardUntil) return; const pl = map.plates[i];
  if (!isOpen(i) && !has(i)) { try { map.city.snd.click(); } catch (e) { /* no sound */ } pl.p.el.classList.remove('rock'); void pl.p.el.offsetWidth; pl.p.el.classList.add('rock'); say(whyLocked(i, played), 3000); return; }
  counts.decisions++; try { map.city.snd.lightOn(); } catch (e) { /* no sound */ } busy = true; swayOn = false; showPlates(false);
  setTimeout(() => { busy = false; open(i, i === 6 ? 'seg=farewell' : ''); }, 350); }   // after the ending, "Lights On" plays only the lantern and the five towns

// ---- playing a level ------------------------------------------------------------------------------------------------------------------------
// The level's own page in a frame under a narrow bar (the opening of a new game fills the whole page). Its address carries "?next=" with the words of
// its last button, and speed and fx from this page's address. extra is a piece of the level's own address, for checking only.
let begun = false, ending = false, allOpen = false, playing = -1, frame = null, ended = -1, snap = null, snapList = null, tidier = null, watcher = 0;
function open(i, extra = '', whole = false) { playing = i; ended = -1; snap = readRecord(); snapList = doneOf(snap); if (map) map.city.setAlive(false);
  const q = new URLSearchParams(); q.set('next', i === 0 ? W.nextOpening : W.next); for (const k of ['speed', 'fx', 'plain', 'fps']) if (QS.has(k)) q.set(k, QS.get(k));
  if (tidier) tidier.disconnect(); tidier = null;
  frame = document.createElement('iframe'); frame.title = LEVELS[i].name; const f = frame; f.addEventListener('load', () => { tidy(f); hearPress(f); });
  frame.src = `${page(i)}?${q}${extra ? `&${extra}` : ''}`; $('hold').replaceChildren(frame);
  $('play').classList.toggle('whole', whole); $('play').hidden = false; app.classList.add('asleep'); setScene(empty); if (i === 0) begun = false; fullness(); music();
  clearInterval(watcher); if (i === 5) watcher = setInterval(music, 600); }
// a level's last screen must not offer "Play again" inside the game: any button with exactly those words is put out of sight (the levels are not changed)
function tidy(f) { if (f !== frame) return; try { const d = f.contentDocument, hide = () => { for (const b of d.querySelectorAll('button')) if (b.textContent.trim() === 'Play again' && b.style.display !== 'none') b.style.display = 'none'; };
  tidier = new f.contentWindow.MutationObserver(hide); tidier.observe(d.documentElement, { childList: true, subtree: true, characterData: true }); hide();
  // under the game's bar a level is 40 pixels shorter, and on a short window the kit makes the placeholder label smaller than 14 pixels
  const st = d.createElement('style'); st.textContent = '.top .trial { font-size: 14px !important; }'; d.head.append(st); } catch (e) { /* the level is left as it is */ } }
function levelEnded(i) { if (i < 0) return; ended = i; const r = readRecord(), d = doneOf(r); if (!d.includes(i)) { r.done = [...d, i].sort(); writeRecord(r); } played = doneOf(readRecord());
  if (i === 5 && !m.isComplete()) m.complete(DISCOVERIES); }   // "Keep this night": this attempt is complete, and the postcard, the badge and perhaps the stamp are the child's
const dropFrame = () => { playing = -1; clearInterval(watcher); if (tidier) tidier.disconnect(); tidier = null; frame = null; };
// back to the city map: the frame is taken away, and the map shows what the level added
function leave() { if (playing === ISLAND) { leaveIsland(); return; } if (playing < 0 || ending) return; const last = playing === 5 && ended === 5; dropFrame(); if (last && endingWaits('power')) { runEnding(snap, snapList); return; } showMap(snap, snapList); music(); }
addEventListener('message', (e) => { if (!frame || e.source !== frame.contentWindow || !isObj(e.data) || !e.data.powerCity) return;
  if (playing === ISLAND) { if (e.data.powerCity === 'left' && e.data.part === 'island') leaveIsland(); return; }
  const i = Number.isInteger(e.data.level) ? e.data.level : byPart(e.data.part); if (i !== playing) return;
  if (ending) { if (waiting && waiting.what === e.data.powerCity) { const w = waiting; waiting = null; w.res(); } return; }
  if (e.data.powerCity === 'end') levelEnded(i); else if (e.data.powerCity === 'next') { levelEnded(i); leave(); } });
// an empty scene that costs nothing to draw, behind a level while it is played
const empty = (() => { const s = newScene(10, {}); Object.assign(s, { eye: [0, 3, 10], at: [0, 3, 0], fov: 40, still: true }); return s; })();

// ---- music ------------------------------------------------------------------------------------------------------------------------------------------
let heard = false;
setSpeed(SPEED);
function tune() { if (playing === ISLAND) return MUSIC.map; if (ending) return MUSIC.levels[6]; if (playing < 0) return MUSIC.map; if (playing !== 5) return MUSIC.levels[playing];
  // Blackout Challenge: no music during the storm, and Flowerbed Fields softly when the wind returns at first light
  try { const st = frame && frame.contentWindow.pc && frame.contentWindow.pc.step; if (DAWN_STEPS.includes(st)) return MUSIC.dawn; } catch (e) { /* not yet loaded */ } return null; }
// Music through the hour (docs/redesign/engagement/BUILD-PLAN.md, 2.19, MU-a and MU-d): it begins as if from a little way off, opens out at the child's first press in the opening, and is fuller from two and from
// four finished levels on; the ending is always at its fullest. This is called when a level opens and when the map shows, and never while a level is played (it would clear the level's own mood)
function fullness() { const n = played.filter((i) => i > 0).length; stage(ending || playing === ISLAND || n >= 4 || (!n && playing !== 0 && m.everComplete()) ? 3 : playing === 0 && !begun && !n ? 0 : n >= 2 ? 2 : 1); }
const begins = () => { if (playing !== 0 || begun) return; begun = true; fullness(); };
function music() { if (!heard) return; const m = tune(); if (m) playPiece(m.piece, m.vol); else stopMusic(); }
const first = () => { if (heard) return; heard = true; setTimeout(music, 50); };
addEventListener('pointerdown', first, true);
function hearPress(f) { try { f.contentWindow.addEventListener('pointerdown', begins, true); f.contentWindow.addEventListener('pointerdown', first, true); } catch (e) { /* the music starts on the next press on the map */ } }
document.addEventListener('visibilitychange', () => hush(document.hidden));

// ---- the beginning -------------------------------------------------------------------------------------------------------------------------
// where things are on the page, for the script that plays the game through; it reads these and then moves and presses the real mouse
const rectMid = (el) => { if (!el || !el.offsetParent) return null; const q = el.getBoundingClientRect(); if (!q.width) return null; return [Math.round(q.left + q.width / 2), Math.round(q.top + q.height / 2)]; };
window.game = { LEVELS, counts, mapShown: 0, arriving: false, hold: false, halfway: false, clash: [], lastArrival: 0,
  record: () => { try { return localStorage.getItem(RECORD); } catch (e) { return 'cannot be read'; } },
  get played() { return [...played]; }, get playing() { return playing; }, get ended() { return ended; }, get busy() { return busy; },
  say: () => $('say').innerText.replace(/\s+/g, ' ').trim(),
  plateState: () => (map ? map.plates.map((pl) => pl.p.el.className.replace('plate pcp ', '')) : []),
  targets: () => { const t = {}; if (map && playing < 0) for (const pl of map.plates) t[`plate${pl.i}`] = rectMid(pl.p.el);
    // the round map button over a level's frame (as "City map", what it does), the map's small buttons and the buttons of the shared sheets, by their
    // words; a button out of sight never replaces one in sight
    for (const b of document.querySelectorAll('#play .press-corner-btn')) { const m = rectMid(b); if (m) t[W.back] = m; }
    for (const b of document.querySelectorAll('#corner .btn, .ms-slip .btn, .ms-sheet .btn, #tray .btn')) { const k = b.textContent.trim(), m = rectMid(b); if (m || !t[k]) t[k] = m; }
    // what is marked "next" now, for the checks (owner, 8 Dec 2026: at most one thing)
    t.nextCount = document.querySelectorAll('[data-press="next"]').length;
    if (map && playing < 0) { const r = canvas.getBoundingClientRect(), P = (o) => { const v = o.getWorldPosition(new THREE.Vector3()); return project(v.x, v.y + 1.4, v.z, r).map(Math.round); };
      const pp = map.city.people; t.alive = { amara: pp.amara && P(pp.amara.root), jonas: pp.jonas && P(pp.jonas.root), tram: map.city.runners[0] && P(map.city.runners[0].t.root), wheel: P(map.city.wheel.root), engine: P(map.city.engine.root || map.city.groups.engineHouse) }; }
    return t; },
  music: () => ({ heard, on: musicOn(), now: musicNow(), want: tune() }) };
// the ready-made record when levels 0 to n-1 are done (the briefs' sample paths), for ?map= and ?step=
function readyBefore(n) { const r = { colour: 'sky', done: Array.from({ length: n }, (_, k) => k) };
  if (n > 1) r.demand = { flags: [7, 16, 19], days: ['Thursday', 'Monday'], fit: 'close' };
  if (n > 2) r.weather = { days: [{ day: 1, said: [8, 6, 5, 4], real: [8, 6, 3, 2] }], kept: 0 };
  if (n > 3) r.battery = { jobs: { trams: 3, glasshouses: 4, water: 7 }, wasted: 0, engine: 0, end: 3 };
  if (n > 4) r.balance = { runs: [{ level: 3 }, { level: 5 }], kept: 1 };
  if (n > 5) r.night = { waits: [{ trams: true, glasshouses: true, wheel: true, stadium: true }, { trams: true, glasshouses: true, wheel: true }, { glasshouses: true, wheel: true }], engineUsed: false };
  return r; }
const jump = QS.has('step') ? Math.floor(+QS.get('step')) : NaN, mapAt = QS.has('map') ? Math.floor(+QS.get('map')) : NaN;
if (jump >= 0 && jump < N) { writeRecord(readyBefore(jump)); played = doneOf(readRecord()); setScene(empty); open(jump, QS.get('part') || '', jump === 0); }
else if (mapAt >= 0 && mapAt < N) { if (!QS.has('keep')) writeRecord(readyBefore(mapAt + 1)); showMap(); }
// ?open=replay, from the Explorer Passport, asks the shared question over the finished map, as "Start a new game" does
else if (QS.get('open') === 'replay' && m.everComplete()) { showMap(); startAgain(); }
// ?open=create, from the Explorer Passport, opens the island, and leaving it shows the three choices
else if (QS.get('open') === 'create' && m.everComplete()) { setScene(empty); openIsland().then(() => choices()); }
else { played = doneOf(readRecord());
  // a child who finished Blackout Challenge before there was a postcard, and had not seen the closing, goes on to the ending
  if (played.includes(5) && !played.includes(6) && !m.isComplete()) m.complete(DISCOVERIES);
  if (endingWaits('power') || (m.isComplete() && m.stage() === 'farewell')) runEnding();
  // a finished city on which nothing of a new attempt has been played opens on the three choices
  else if (m.everComplete() && (m.isComplete() || (!played.length && !m.briefed()))) choices();
  else if (played.includes(0)) showMap(); else { setScene(empty); beginGame(); } }
// a game of which nothing has been played: a new player is first offered the introduction to Florence
async function beginGame() { if (m.attempt() === 1) { document.body.classList.add('pc-sheet'); await offerStartHere({ name: W.title, then: location.href }); document.body.classList.remove('pc-sheet'); } open(0, '', true); }
start();
