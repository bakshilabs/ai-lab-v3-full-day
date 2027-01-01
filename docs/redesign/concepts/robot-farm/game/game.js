// Robot Farm, the whole game. Its home is the farm map (DIRECTION.md section 7): the shared farm seen from a high corner, looking north-east across
// the yard, with a painted signboard for each level standing at its own place and the child's work showing on the farm. The child clicks a sign to
// play a level, comes back to the map when it ends, and watches that level's mark arrive while the camera glides to its place and back.
// Every level is opened from its own folder in a frame, exactly as it is. Where the direction is silent this page follows Sky Routes' joined game
// (../../sky-routes/game/), and every such choice is written in QUESTIONS.md. There is no score, no money, no stars, no timer and no way to fail.
// The record of the child's work (localStorage "robotfarm.v1") is written by the levels; this page only reads it, every time the map shows, and
// keeps its own list of finished steps in "robotfarm.game.v1". What a finished mission leaves (the postcard, the badge, the stamp) and how far its ending
// has got are kept by ../../explorer/record.js (PART-2-PLAN.md, sections 6 and 8). Nothing is sent anywhere. EVERY WORD BELOW IS A PLACEHOLDER.
import { $, btn, ui, esc, setPlace, PLACEHOLDER } from '../../level-kit/shell.js';
import { THREE, setScene, start, QS, SPEED, cam, view, canvas, glide, tw, ease, plate, project, fit, resize, newScene } from '../../level-kit/stage.js';
import { beep, chime } from '../../level-kit/sound.js';
import { farmScene, farmCamera, buildFarm, truck, crate } from '../farm/farm.js';
import { farmLook, lightScene } from '../farm/sky.js';
import { mat, box, cyl, group } from '../farm/mats.js';
import { robot, TRIM } from '../farm/robots.js';
import { person, dog, hen, goat, cat } from '../farm/folk.js';
import { plant, pumpkin } from '../farm/produce.js';
import { alive } from '../farm/alive.js';
import { sound, ambience } from '../farm/farm-sound.js';
import { KEY as RECORD, GAME_KEY as GAME, READY } from '../farm/record.js';
import { DATA } from '../farm/brain.js';
import { WEED_PATCH } from '../farm/layout.js';
import { pages } from '../levels/6-harvest-supper/book.js';
import { example } from '../levels/6-harvest-supper/paint.js';
import { playPiece, isOn as musicOn, setOn as setMusic, hush, playing as musicNow, stage as musicStage, loudness, state as musicState } from '../../game/music.js';
import { bed } from '../../engage/sound.js';
// what can be pressed has the waiting effects, what only tells is plain words, and the small controls fold into one round corner button
// (docs/redesign/CLICKABLE-AND-CLUTTER.md, owner 7 Dec 2026; the shared effects are ../../pressable/, Robot Farm's use of them ../farm/click.js)
import { cornerButton, showTitle } from '../../pressable/pressable.js';
import { clickSetup } from '../farm/click.js';
import { discoveries } from '../../discovery/discovery.js';
import { DISCOVERIES } from '../farm/discoveries.js';
import { REWARDS, KEYS, NAMES as LEVEL_NAMES } from './rewards-data.js';
import { mission } from '../../explorer/record.js';
import { closing, endingWaits } from '../../explorer/closing.js';
import { get } from '../../explorer/keep.js';
import { HEAD, PAINTS } from '../my-farm/icons.js';
import { myDiscoveries, hasDiscoveries } from '../../explorer/reveal.js';
import { askReplay, finishedChoices } from '../../explorer/finished.js';
import { playerReady } from '../../explorer/player.js';
import { speakable } from '../../explorer/speak.js';

await playerReady;   // which child is playing in this browser is settled before any record is read
const m = mission('robot');

// ---- music (DIRECTION.md section 9) ----------------------------------------------------------------------------------------------------------
// The owner has not chosen music for Robot Farm. Until the owner does, the game reuses three of the four pieces the owner chose for Eco Town, through
// the same player as Eco Town, City Streets and Sky Routes (../../game/music.js), exactly as the direction places them. The eight-bit piece is not used.
// Volumes are quiet, because on this farm the ambience matters more than the music; Summer Sunday is quieter still, as the direction asks.
//
//   where                          piece               volume
//   the farm map (day)             Flowerbed Fields    0.14
//   the farm map (night)           Flowerbed Fields    0.10
//   0 the opening                  Flowerbed Fields    0.14
//   1 Training Table               Summer Park         0.14
//   2 Weed Hunt                    Summer Park         0.14
//   3 Crop Doctor                  Summer Sunday       0.10
//   4 Water Predictor              Summer Sunday       0.10
//   5 New Season Harvest           Flowerbed Fields    0.14
//   6 Harvest Supper               Summer Sunday       0.10
//
// To change a piece, change its name here. One piece plays at a time; a change of piece fades the old one out as the new one fades in.
export const MUSIC = {
  map: { piece: 'flowerbed-fields', vol: 0.14 }, mapNight: { piece: 'flowerbed-fields', vol: 0.10 },
  levels: [{ piece: 'flowerbed-fields', vol: 0.14 }, { piece: 'summer-park', vol: 0.14 }, { piece: 'summer-park', vol: 0.14 }, { piece: 'summer-sunday', vol: 0.10 },
    { piece: 'summer-sunday', vol: 0.10 }, { piece: 'flowerbed-fields', vol: 0.14 }, { piece: 'summer-sunday', vol: 0.10 }],
  mine: { piece: 'summer-park', vol: 0.14 },   // My Robot Farm, the creative play (PART-2-PLAN.md section 7.5)
};

// ---- the levels ------------------------------------------------------------------------------------------------------------------------------
// at: where the sign stands, by its level's own place (DIRECTION.md section 7: Training Table at the barn doors, Weed Hunt in Long Field, Crop Doctor at
// the greenhouse, Water Predictor at the water tower, New Season Harvest in the orchard, Harvest Supper in the farmyard). needs: the levels that open it
// (section 7: after Training Table the three summer levels open together; New Season Harvest when all three are done; Harvest Supper after that).
export const LEVELS = [
  { id: '0-opening', name: 'A robot that has never seen a tomato', field: 'emblem' },
  { id: '1-training-table', name: 'Training Table', field: 'table', at: [-3.4, -12.2], pic: 'table', needs: [0], where: 'at the barn doors' },
  { id: '2-weed-hunt', name: 'Weed Hunt', field: 'weeds', at: [-34, 11], pic: 'weeds', needs: [1], where: 'in Long Field' },
  { id: '3-crop-doctor', name: 'Crop Doctor', field: 'doctor', at: [27, 9], pic: 'doctor', needs: [1], where: 'at the greenhouse' },
  { id: '4-water-predictor', name: 'Water Predictor', field: 'water', at: [11.5, 12.5], pic: 'water', needs: [1], where: 'at the water tower' },
  { id: '5-new-season-harvest', name: 'New Season Harvest', field: 'harvest', at: [46, -8], pic: 'harvest', needs: [2, 3, 4], where: 'in the orchard' },
  // (proud plan, round 2, item 4) sign: where this level's sign stands, when it is not at its place (at): the east end of the supper table, on the yard
  // (closing the open items, 9 December, A) wrap: while locked or open its name is set on two lines, and its sign has its own short list of places
  { id: '6-harvest-supper', name: 'Harvest Supper', field: 'supper', at: [13, -3], sign: [12.2, -17.5], wrap: true, pic: 'supper', needs: [5], where: 'in the farmyard' },
];
if (QS.get('signpt')) LEVELS[6].sign = QS.get('signpt').split(',').map(Number);   // for the tuning only
const MINE = 7, MINE_AT = [-24, 26], REWARDS_MINE = 'My Robot Farm';   // the creative play: a number of its own that is never in LEVELS or in the list of finished steps
const footOf = (L) => L.sign || L.at;   // where a level's sign stands: its own sign point if it has one, else its place
const N = LEVELS.length, page = (i) => `../levels/${LEVELS[i].id}/index.html`;

// ---- the words (placeholders; DIRECTION.md gives none for the map, so these are written plainly and listed in QUESTIONS.md) ----------------------
const W = {
  title: 'Robot Farm', next: 'Back to the farm map', nextOpening: 'Go to the farm map', back: 'Farm map', hub: 'AI Lab start page', world: 'World map',
  reset: 'Start a new game', 
  loaded: (k) => (k === 1 ? 'The market truck is loaded with your 1 crate of apples.' : `The market truck is loaded with your ${k} crates of apples.`),   // M-after-harvest, PART-2-WORDS-WRITTEN.md
  books: 'Picture books', bookPrev: 'Turn back a page', bookNext: 'Turn the page', bookClose: 'Close the book', page: (a, b) => `Page ${a} of ${b}`,
  bookOf: { pip: "Pip's book", digby: "Digby's book", fern: "Fern's book", drip: "Drip's book" },
};
const listOf = (xs) => (xs.length <= 1 ? xs.join('') : `${xs.slice(0, -1).join(', ')} and ${xs[xs.length - 1]}`);
const nOf = (k, one, many) => `${k} ${k === 1 ? one : many}`;

// ---- what is remembered ------------------------------------------------------------------------------------------------------------------------
// RECORD is the record that the levels share. GAME is this page's own list of the levels that have been played. Every use of the device's memory may
// fail quietly: the game still plays, and each level falls back on its ready-made values
const readRecord = () => { try { const r = JSON.parse(localStorage.getItem(RECORD) || '{}'); return r && typeof r === 'object' && !Array.isArray(r) ? r : {}; } catch (e) { return {}; } };
const writeRecord = (r) => { try { if (r) localStorage.setItem(RECORD, JSON.stringify(r)); else localStorage.removeItem(RECORD); } catch (e) { /* the levels still play */ } };
const readGame = () => { try { const v = JSON.parse(localStorage.getItem(GAME)); return Array.isArray(v) ? v.filter((i) => Number.isInteger(i) && i >= 0 && i < N) : null; } catch (e) { return null; } };
let played = readGame() || [], begun = false;   // begun: the child has pressed something in the opening, so the music is no longer far off
const saveGame = () => { try { localStorage.setItem(GAME, JSON.stringify(played)); } catch (e) { /* the game goes on without it */ } };
const has = (i, list = played) => list.includes(i);
let allOpen = false;   // (PART-2-PLAN.md section 8.3) on a finished farm whose new attempt has not begun, every sign is open
const isOpen = (i, list = played) => i > 0 && (allOpen || LEVELS[i].needs.every((n) => list.includes(n)));
// a level's field as the map must show it: the child's newest value when it has the right shape, otherwise the ready-made value of its brief
const OK = { emblem: (v) => ['apple', 'bee', 'raindrop', 'leaf'].includes(v), table: (v) => v && Array.isArray(v.book) && v.last, weeds: (v) => v && Array.isArray(v.tags) && v.last,
  doctor: (v) => v && v.acts && Array.isArray(v.added) && v.last, water: (v) => v && Array.isArray(v.sunday) && v.uses && v.last, harvest: (v) => v && Array.isArray(v.photos) && v.last, supper: (v) => v && Array.isArray(v.picks) };
const field = (rec, f) => { try { if (OK[f](rec[f])) return JSON.parse(JSON.stringify(rec[f])); } catch (e) { /* broken: ready-made */ } return JSON.parse(JSON.stringify(READY[f])); };
// the record as it stands when levels 0 to n-1 are done with the ready-made values of their briefs, for ?map= and ?step=
const readyBefore = (n) => { const r = {}; LEVELS.slice(0, n).forEach((l) => { r[l.field] = JSON.parse(JSON.stringify(READY[l.field])); }); return r; };

// ---- the marks, read from the record (each brief's "On the farm map") -----------------------------------------------------------------------------
// a mark from a count of things that went wrong: a tick for none, a dash for a few, a cross for more (the levels' own rules)
const tableMark = (t) => (t.last.wrong === 0 ? 'tick' : t.last.wrong <= 3 ? 'dash' : 'cross');                                   // Training Table step 5
const markOf = (k, few = 2) => (k <= 0 ? 'tick' : k <= few ? 'dash' : 'cross');
const worst = (...m) => (m.includes('cross') ? 'cross' : m.includes('dash') ? 'dash' : 'tick');
const weedsMark = (w) => worst(markOf(w.last.cropsPulled), markOf(w.last.weedsLeft));                                               // Weed Hunt step 7
const doctorMark = (d) => worst(markOf(d.last.spread, 1), markOf(d.last.wasted, 1));                                                 // Crop Doctor step 8
const harvestMark = (h) => (h.last.right >= 12 ? 'tick' : h.last.right >= 9 ? 'dash' : 'cross');                                     // New Season Harvest step 13
// Water Predictor: what each bed looked like on Sunday, from the beds Drip watered and what each bed really needed (farm/brain.js)
function bedsOf(w) { const s = DATA.water.sunday, rain = DATA.water.rainOn;
  return [1, 2, 3, 4, 5, 6].map((b) => { const wet = rain.includes(b), needed = s.readings[b - 1] <= 2 && !wet, watered = w.sunday.includes(b);
    return needed && !watered ? 'thirsty' : !needed && watered && (wet || s.readings[b - 1] >= 4) ? 'flooded' : 'well'; }); }

// ---- the time of day on the map follows how many levels are done (DIRECTION.md section 7) --------------------------------------------------------
// dawn after the opening, morning after Training Table, late morning, midday and afternoon as the three summer levels are done, the autumn
// evening after New Season Harvest and the night after the supper
const TIMES = [6.5, 6.5, 7.5, 10, 12.5, 16.5, 17.5, 20];
const timeOf = (list) => TIMES[Math.min(7, list.length)];
const seasonOf = (list) => (list.includes(5) ? 'autumn' : 'summer');

// ---- what Florence says on the map, made from the same record as the picture ------------------------------------------------------------------
const NAMES = { 2: 'Weed Hunt in Long Field', 3: 'Crop Doctor in the greenhouse', 4: 'Water Predictor at the water tower' };
function florence(list, rec) {
  const h = (i) => list.includes(i), table = field(rec, 'table'), crates = { tick: 3, dash: 2, cross: 1 }[tableMark(table)], harvest = field(rec, 'harvest');
  if (h(6)) { const w = field(rec, 'weeds'), d = field(rec, 'doctor'), beds = bedsOf(field(rec, 'water')).filter((b) => b === 'well').length, notes = [];
    if (weedsMark(w) !== 'tick') notes.push(`Long Field still has ${nOf(w.last.weedsLeft, 'weed', 'weeds')}${w.last.cropsPulled ? ` and ${nOf(w.last.cropsPulled, 'gap', 'gaps')} where crops were pulled` : ''}.`);
    if (doctorMark(d) !== 'tick') notes.push(`${doctorMark(d) === 'dash' ? 'One plant' : 'Two plants'} by the greenhouse turned brown.`);
    if (beds < 6) notes.push(`${beds} of 6 beds on the terraces are well.`);
    return `Robot Farm is finished. ${nOf(harvest.crates, 'crate', 'crates')} of food went to the city, and the robots are resting in their shed. ${notes.join(' ')}${notes.length ? ' ' : ''}You can play any part again, and the farm will show what you change.`; }
  if (h(5)) return W.loaded(harvest.crates);
  if (h(2) && h(3) && h(4)) return 'All four robots know their summer jobs. Now it is three months later, and the apples are ripe. Click the yellow sign in the orchard.';
  if (h(1)) { const done = [2, 3, 4].filter(h), left = [2, 3, 4].filter((i) => !h(i));
    if (!done.length) return `Pip's book hangs on the barn wall, and ${nOf(crates, 'crate', 'crates')} of tomatoes stand by the door. Three more robots are waiting for you: Digby in Long Field, Fern in the greenhouse and Drip at the water tower. Click a yellow sign. You can choose the order.`;
    const said = done.map((i) => { if (i === 2) { const w = field(rec, 'weeds'); return weedsMark(w) === 'tick' ? 'Long Field is clean' : `Long Field still has ${nOf(w.last.weedsLeft, 'weed', 'weeds')}`; }
      if (i === 3) { const d = field(rec, 'doctor'), m = doctorMark(d); return m === 'tick' ? 'the greenhouse is green' : `the greenhouse has ${nOf(m === 'dash' ? 1 : 2, 'brown plant', 'brown plants')}`; }
      const well = bedsOf(field(rec, 'water')).filter((b) => b === 'well').length; return `${well} of 6 beds on the terraces are well`; });
    const first = said.join(', and ');
    return `${first[0].toUpperCase()}${first.slice(1)}. Still waiting: ${listOf(left.map((i) => NAMES[i]))}. Click a yellow sign.`; }
  return 'This is your farm map. Grandad Joe is waiting at the barn with a crate of tomatoes for Pip. Click the yellow sign at the barn doors.';
}
// what a sign that is not open yet makes Florence say: a full sentence that says what to do first (BUILDER-RULES.md section 10.3)
function whyLocked(i, list) { const L = LEVELS[i];
  if (i <= 4) return `${L.name} opens when Pip is trained. First play Training Table at the barn doors.`;
  if (i === 5) { const left = [2, 3, 4].filter((k) => !list.includes(k)).map((k) => LEVELS[k].name); return `New Season Harvest opens when all three summer robots are trained. You still need to play ${listOf(left)}.`; }
  return 'Harvest Supper opens after the harvest. First play New Season Harvest in the orchard.'; }

// ---- the page ------------------------------------------------------------------------------------------------------------------------------
setPlace({ number: 4, town: W.title, level: '', label: PLACEHOLDER });
document.body.insertAdjacentHTML('beforeend', '<div class="play ui" id="play" hidden><div class="bar" id="bar"></div><div id="hold"></div></div>');
$('view').insertAdjacentHTML('beforeend', `<div class="bookcard" id="bookcard" hidden></div><div class="season" id="season"></div>`);
const app = document.querySelector('.app');
// The signs that can be opened, the played signs (they open the level again) and the plate of the picture books can be pressed; the open sign is the next press.
// The title of the map shows for three seconds when the map is first shown (showMap), so clickSetup shows none of its own
clickSetup({ level: 'map', title: '', press: '.plate.sign.open, .plate.sign.played, .plate.books', next: '.plate.sign.open', off: (el) => el.classList.contains('away') || (el.classList.contains('books') && !!map && !!map.books.hide) });
// Owner, 8 Dec 2026: no drop-down list. While a level is played, its corner holds one round map button that goes back to the farm map.
// The map itself has no corner button: "Start a new game", "AI Lab start page" and the music button are small ordinary buttons at its top
// right (.rf-mapbtns), with their existing words; they are never the "next" press, and the signs keep clear of them (unclutter). The opening of
// a new game fills the whole page and has no map button, as before
const playCorner = cornerButton({ into: $('play'), buttonClass: 'btn sun', label: W.back, says: W.back, map: () => leave() });
// owner, 12 Dec 2026 (BACKLOG-4-6-SHARED-PLAN.md, section 3.3): the map's round globe button at the top left goes up to the world map, and "AI Lab start page"
// is on the world map now. The globe is hidden while a level plays (.app.asleep .view .press-corner, game.css)
const globe = cornerButton({ into: view, icon: 'world', says: W.world, label: W.world, buttonClass: 'btn sun', map: () => { if (busy || performance.now() < guardUntil) return; location.href = '../../world/index.html?from=robot'; } });   // (14 Dec 2026) a double click on the map button over a level lands on the globe in the same corner: the globe waits as the plates do
const mapBtns = document.createElement('div'); mapBtns.className = 'rf-mapbtns'; view.append(mapBtns);
const musicWords = () => (musicOn() ? 'Music on' : 'Music off');
const musicBtn = btn(musicWords(), 'small', () => { setMusic(!musicOn()); musicBtn.textContent = musicWords(); });
// (PART-2-PLAN.md section 8.1) "My discoveries" stands first in the row, once there is something in it; "Start a new game" shows once anything has been
// played. The discovery module draws only the glass in the map's band
const foundBtn = btn('My discoveries', 'small', () => showFound()), againBtn = btn(W.reset, 'small', () => startAgain());
mapBtns.append(foundBtn, againBtn, musicBtn);
const disc = discoveries(DISCOVERIES, { names: LEVEL_NAMES });
let titled = false;

// ---- the camera of the map: a high corner in the south-west, looking north-east across the yard (DIRECTION.md section 7) -----------------------
const EYE = [-16, 24, 64], AT = [4, 4, -14], FOV = 46, FIG = 3.0;   // (proud plan M1) lower, so that the sky and the horizon show; was [-10, 37, 50], [-1, -5, -3], 50   // FIG: people, robots and animals stand larger on the map, as in Sky Routes (QUESTIONS.md)
let map = null, busy = false, guardUntil = 0, lookNow = 6.5, swayOn = true;
const maps = {};   // one map scene for each season, built when first needed

// the pictures on the signs, drawn once on a canvas
function signPic(kind) {
  const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d'), INK = '#1f2a44';
  x.fillStyle = '#f4ecdc'; x.beginPath(); x.roundRect(0, 0, 128, 128, 18); x.fill();
  const tom = (cx, cy, r, col) => { const g = x.createRadialGradient(cx - r * 0.35, cy - r * 0.35, r * 0.1, cx, cy, r); g.addColorStop(0, '#ff7a5a'); g.addColorStop(1, col); x.fillStyle = g; x.beginPath(); x.ellipse(cx, cy, r, r * 0.88, 0, 0, 7); x.fill(); x.fillStyle = '#3f8a2e'; x.fillRect(cx - 3, cy - r - 4, 6, 9); };
  const leafAt = (cx, cy, s, col, rot = 0) => { x.save(); x.translate(cx, cy); x.rotate(rot); x.fillStyle = col; x.beginPath(); x.ellipse(0, 0, 14 * s, 30 * s, 0, 0, 7); x.fill(); x.strokeStyle = 'rgba(0,0,0,0.25)'; x.lineWidth = 2; x.beginPath(); x.moveTo(0, -26 * s); x.lineTo(0, 26 * s); x.stroke(); x.restore(); };
  if (kind === 'table') { x.fillStyle = '#b08452'; x.fillRect(18, 70, 92, 38); x.strokeStyle = '#6b4a2e'; x.lineWidth = 4; x.strokeRect(18, 70, 92, 38); for (const [a, b, c] of [[36, 64, '#d42f27'], [64, 60, '#d42f27'], [92, 64, '#6cab37']]) tom(a, b, 16, c); }
  else if (kind === 'weeds') { x.fillStyle = '#6a4a30'; x.fillRect(10, 92, 108, 22); leafAt(44, 66, 0.9, '#5fae3c', -0.4); leafAt(58, 62, 0.9, '#4f9a36', 0.3); x.fillStyle = '#8a6a44'; x.fillRect(84, 44, 6, 54); x.fillStyle = '#fbfaf6'; x.fillRect(78, 34, 30, 20); x.strokeStyle = INK; x.lineWidth = 3; x.strokeRect(78, 34, 30, 20); }
  else if (kind === 'doctor') { leafAt(56, 66, 1.4, '#5fae3c', 0.5); x.fillStyle = '#7a5a2a'; for (const [a, b] of [[48, 56], [62, 74], [54, 82]]) { x.beginPath(); x.arc(a, b, 5, 0, 7); x.fill(); } x.strokeStyle = INK; x.lineWidth = 7; x.beginPath(); x.arc(78, 50, 20, 0, 7); x.stroke(); x.beginPath(); x.moveTo(92, 64); x.lineTo(112, 86); x.stroke(); }
  else if (kind === 'water') { x.fillStyle = '#3f9fe6'; x.beginPath(); x.moveTo(64, 18); x.bezierCurveTo(90, 54, 98, 70, 96, 82); x.arc(64, 82, 32, 0, Math.PI); x.bezierCurveTo(30, 70, 38, 54, 64, 18); x.fill(); x.fillStyle = 'rgba(255,255,255,0.5)'; x.beginPath(); x.ellipse(52, 78, 7, 13, 0.4, 0, 7); x.fill(); }
  else if (kind === 'harvest') { x.fillStyle = '#6a5038'; x.fillRect(60, 18, 7, 24); leafAt(80, 26, 0.55, '#c8612a', 1.2); tom(50, 74, 26, '#c0302a'); x.fillStyle = '#8a5a2a'; x.beginPath(); x.arc(92, 88, 20, 0, 7); x.fill(); }
  else if (kind === 'supper') { x.fillStyle = '#1b2452'; x.beginPath(); x.roundRect(0, 0, 128, 128, 18); x.fill(); x.fillStyle = '#8a6440'; x.fillRect(14, 82, 100, 12); x.fillRect(22, 94, 8, 22); x.fillRect(98, 94, 8, 22); x.strokeStyle = '#d9c9a6'; x.lineWidth = 2; x.beginPath(); x.moveTo(6, 22); x.quadraticCurveTo(64, 52, 122, 22); x.stroke();
    for (const [a, b] of [[24, 30], [50, 38], [78, 38], [104, 30]]) { const g = x.createRadialGradient(a, b, 1, a, b, 12); g.addColorStop(0, 'rgba(255,190,120,1)'); g.addColorStop(1, 'rgba(255,150,80,0)'); x.fillStyle = g; x.beginPath(); x.arc(a, b, 12, 0, 7); x.fill(); x.fillStyle = '#ffb066'; x.beginPath(); x.arc(a, b, 5, 0, 7); x.fill(); }
    x.fillStyle = '#c88a4a'; x.beginPath(); x.ellipse(50, 80, 14, 5, 0, 0, 7); x.fill(); x.fillStyle = '#d97a2a'; x.beginPath(); x.ellipse(82, 76, 11, 9, 0, 0, 7); x.fill(); }
  else if (kind === 'mine') { x.fillStyle = '#a9d48a'; x.fillRect(8, 92, 112, 28); x.strokeStyle = INK; x.lineWidth = 4; x.fillStyle = '#f6f3ec'; x.beginPath(); x.roundRect(30, 48, 68, 60, 14); x.fill(); x.stroke(); x.fillStyle = '#16304a'; x.beginPath(); x.roundRect(39, 62, 50, 36, 8); x.fill(); x.fillStyle = '#dff7ff'; for (const a of [53, 75]) { x.beginPath(); x.ellipse(a, 76, 5, 7, 0, 0, 7); x.fill(); } x.strokeStyle = '#dff7ff'; x.lineWidth = 3; x.beginPath(); x.arc(64, 84, 8, 0.4, 2.74); x.stroke();
    x.strokeStyle = INK; x.lineWidth = 4; x.fillStyle = '#d9b96a'; x.beginPath(); x.roundRect(42, 20, 44, 28, 10); x.fill(); x.stroke(); x.fillStyle = '#f2604f'; x.fillRect(44, 38, 40, 8); x.fillStyle = '#d9b96a'; x.beginPath(); x.ellipse(64, 50, 48, 9, 0, 0, 7); x.fill(); x.stroke(); }
  return c.toDataURL('image/png'); }
const PICS = {}; const picOf = (k) => (PICS[k] = PICS[k] || signPic(k));
// the sign of My Robot Farm shows the head of the child's own robot in its colour, once a world of the child's is kept (Part 2 stage 2 review, item 10)
function dressMine(el) { const r = (get(REWARDS.creative.key) || {}).robot, head = r && HEAD[r.who], paint = r && PAINTS[r.paint];
  el.innerHTML = `${head && paint ? head.replaceAll(TRIM[r.who], paint) : `<img alt="" src="${picOf('mine')}">`}<span class="nm">${esc(REWARDS_MINE)}</span>`; }

// a little hop of a figure on the map, from wherever it stands now
function hopOn(o) { if (o.userData.hopping) return; o.userData.hopping = true; const y0 = o.position.y;
  tw(0.42, (k) => { o.position.y = y0 + Math.sin(Math.PI * k) * 0.9; o.rotation.z = Math.sin(Math.PI * 2 * k) * 0.08; }).then(() => { o.position.y = y0; o.rotation.z = 0; o.userData.hopping = false; }); }

// ---- building one map scene for a season -----------------------------------------------------------------------------------------------------
function makeMap(season, time, emblem) {
  const s = farmScene(time, { half: 70, centre: [4, 0, -4], minAspect: 1.6 }); farmCamera(s, { eye: [...EYE], at: [...AT], fov: FOV, near: 0.5, far: 3000 });
  const F = buildFarm(s, { season, time, emblem: emblem || null, near: [-2, -10] });
  const M = { s, F, season, signs: [], marks: null, things: [], people: {}, robots: {} };
  // the people of the farm, small, going about their work (DIRECTION.md section 7)
  const Y = F.ground, at = (x, z, dy = 0) => [x, Y(x, z) + dy, z];
  const big = (o) => { o.scale.setScalar(FIG); M.things.push(o); return o; };
  M.people.nell = big(person(s.g, 'nell', { at: at(19.2, -16.2), pose: 'basket', mood: 'smile' })); M.people.nell.rotation.y = -1.9;
  M.people.joe = big(person(s.g, 'joe', { at: at(3.5, -19.8), pose: 'hips', mood: 'smile' })); M.people.joe.rotation.y = -0.6;
  M.people.kit = big(person(s.g, 'kit', { at: at(9.5, -27.5), pose: 'point', mood: 'grin' })); M.people.kit.rotation.y = 0.5;
  M.people.mina = big(person(s.g, 'mina', { at: at(12.5, -27.0), pose: 'cheer', mood: 'smile' })); M.people.mina.rotation.y = -0.4;
  M.people.biscuit = big(dog(s.g, { at: at(7.5, -14.5) })); M.people.biscuit.rotation.y = -0.8;
  M.hens = [];   // (proud plan M4) the hens wander near where they stand, so the map keeps them
  for (let i = 0; i < 3; i++) { const h2 = big(hen(s.g, { at: at(9 + i * 2.2, -33.5 + (i % 2) * 1.5), phase: i, colour: ['#9a5a2e', '#f0ede4', '#5a4a3a'][i], name: i === 2 ? 'Pepper' : 'hen' })); h2.rotation.y = i * 2.1; M.hens.push(h2); }
  big(goat(s.g, { at: at(-29.5, -27) })).rotation.y = 1.2;
  big(cat(s.g, { at: at(-3.4, -19.2, 0.62) })).rotation.y = 0.8;
  // the four robots, each standing where the record puts it (placed again by putRobots each time the map shows)
  for (const name of ['pip', 'digby', 'fern', 'drip']) M.robots[name] = big(robot(s.g, name, { at: [0, 0, 0], lamp: 'sure', mood: 'happy', emblem: emblem || null }));
  // the map's own moonlight: a blue light from the south-west and a blue sky light that are off by day and come up at night, so that the
  // night map is blue and every place on the farm can still be recognised
  M.moon = new THREE.DirectionalLight('#b4c6ff', 0); M.moon.position.set(-50, 70, 50); M.moon.target.position.set(6, 0, -6); s.scene.add(M.moon, M.moon.target);
  M.nightSky = new THREE.HemisphereLight('#8aa2e6', '#3b4a78', 0); s.scene.add(M.nightSky);
  // (proud plan, round 2, item 4) the map's own stars for the night: the shared sky has no setting for the size of its stars, which are too small to
  // count from this height, so the map adds small pale points, each 2.5 pixels across, far out in the sky in front of the camera (farm/sky.js unchanged)
  { const pos = [], n = 320; let seed = 7; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
    for (let k = 0; k < n; k++) { const b = (-75 + 150 * rnd()) * Math.PI / 180, e = (0.6 + 15 * rnd() * rnd()) * Math.PI / 180, R = 680;
      pos.push(EYE[0] + Math.sin(b) * Math.cos(e) * R, EYE[1] + Math.sin(e) * R, EYE[2] - Math.cos(b) * Math.cos(e) * R); }
    const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    M.stars = new THREE.Points(geo, new THREE.PointsMaterial({ color: '#eef0ff', size: 2.5, sizeAttenuation: false, transparent: true, opacity: 0, depthWrite: false, fog: false }));
    M.stars.visible = false; M.stars.renderOrder = -1; s.scene.add(M.stars); }
  M.truck = truck(s.g, { at: at(40.5, -44.2), turn: Math.PI / 2, crates: 0 }); M.truck.scale.setScalar(2.3); M.things.push(M.truck);
  // the signs: a wooden post in the farm and a board above it that is an HTML plate, so that it can be clicked and its words are always sharp
  const POST = mat('#6b4a2e', { tex: 'planks', rough: 0.9 });
  for (let i = 1; i < N; i++) { const L = LEVELS[i], post = new THREE.Mesh(new THREE.BoxGeometry(0.45, 1, 0.45), POST); post.castShadow = true; s.g.add(post);
    const p = plate(s, '', [0, 0, 0], 'sign'); if (L.wrap) p.el.dataset.two = '1'; p.el.addEventListener('click', () => clickSign(i)); p.el.addEventListener('pointerenter', () => { if (!p.el.classList.contains('away')) sound('tick', { gain: 0.35 }); });
    const ft = footOf(L), sg = { i, post, p, ground: Y(ft[0], ft[1]), key: '' };
    sg.place = (h, dx = 0, dz = 0) => { sg.h = h; sg.dx = dx; sg.dz = dz; const x = ft[0] + dx, z = ft[1] + dz, g = Y(x, z); post.scale.y = h; post.position.set(x, g + h / 2, z); p.pos.set(x, g + h, z); };
    sg.place(5); M.signs.push(sg); }
  // (PART-2-PLAN.md section 8.2) the sign of My Robot Farm, in Long Field: it looks like a played sign and is there once the mission has ever been finished.
  // It is not one of LEVELS, so it is placed by itself, after the other six (placeMine)
  { const post = new THREE.Mesh(new THREE.BoxGeometry(0.45, 1, 0.45), POST), p = plate(s, '', [0, 0, 0], 'sign'); post.castShadow = true; post.visible = false; s.g.add(post);
    p.el.className = 'plate sign played mine away'; dressMine(p.el); p.el.addEventListener('click', clickMine); p.el.addEventListener('pointerenter', () => { if (!p.el.classList.contains('away')) sound('tick', { gain: 0.35 }); });
    M.mine = { post, p, place: (h, dx = 0, dz = 0) => { const x = MINE_AT[0] + dx, z = MINE_AT[1] + dz, g = Y(x, z); post.scale.y = h; post.position.set(x, g + h / 2, z); p.pos.set(x, g + h, z); } }; M.mine.place(3); }
  // the picture books on the barn's notice board (DIRECTION.md section 7): one yellow plate at the board, to open them page by page
  M.books = plate(s, '', [F.places.board.x + 0.6, F.places.board.y + 1.6, F.places.board.z], 'books'); M.books.el.addEventListener('click', openBooks); M.books.el.addEventListener('pointerenter', () => sound('tick', { gain: 0.35 }));
  // on the map the figures are small, so besides the farm's own answers (they look at the pointer, wave, wag, cluck) each one gives a little
  // hop and its own sound when the pointer first comes over it. They are toys: the pointer stays an arrow and nothing turns yellow
  const figs = [...Object.values(M.people), ...Object.values(M.robots), ...M.things.filter((o) => ['hen', 'goat', 'cat', 'dog'].includes(o.userData.kind))];
  const ray = new THREE.Raycaster(), ndc = new THREE.Vector2(); let over = null, overAt = 0;
  const SOUND = { pip: 'pip', digby: 'digby', fern: 'fern', drip: 'drip', hen: 'cluck', goat: 'bleat', cat: 'purr', dog: 'bark' };
  canvas.addEventListener('pointermove', (e) => { if (map !== M || busy || playing >= 0) return; const r = canvas.getBoundingClientRect(); ndc.set((e.clientX - r.left) / r.width * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1); ray.setFromCamera(ndc, cam);
    const hit = ray.intersectObjects(figs.filter((f) => f.visible), true)[0]; let o = hit && hit.object; while (o && !figs.includes(o)) o = o.parent;
    if (o) o.userData.stopUntil = performance.now() + 2000;   // (proud plan M4) a figure that is walking stops for 2 seconds when the pointer is on it
    if (o && (o !== over || performance.now() - overAt > 1500)) { over = o; overAt = performance.now(); hopOn(o); const k = o.userData.robot || o.userData.kind; sound(SOUND[k] || 'hm', { gain: 0.35 }); window.game.hops++; } else if (!o) over = null; });
  M.marks = buildMarks(M); M.toys = alive(s, { farm: F, things: [...M.things, ...M.marks.things], holding: () => map !== M || busy || playing >= 0 });
  s.tick = (t, dt) => { F.tick(t, dt); for (const o of M.things) o.tick && o.tick(t, dt); M.marks.tick(t, dt); M.toys.tick(t); if (s.sky) s.sky.tick(t, cam.position);
    if (swayOn && map === M && !busy) { const a = (3 * Math.PI / 180) * Math.sin(t * 2 * Math.PI / 80), ox = EYE[0] - AT[0], oz = EYE[2] - AT[2]; s.eye = [AT[0] + ox * Math.cos(a) + oz * Math.sin(a), EYE[1], AT[2] - ox * Math.sin(a) + oz * Math.cos(a)]; fit(); } };
  return M; }

// ---- the marks: every brief's "On the farm map", built in the map scene and made from the record each time the map shows ---------------------------
// Each level's mark is its own group, so that it can grow in while the camera visits its place. For a level that is not played yet the farm shows
// how it started (DIRECTION.md section 5): weeds in Long Field, two sickly plants by the greenhouse, dry beds, and the robots waiting in their shed.
function buildMarks(M) {
  const { s, F } = M, Y = F.ground, root = group(s.g), groups = {}, things = [], movers = [];
  const at = (x, z, dy = 0) => [x, Y(x, z) + dy, z];
  const G = (i) => { const g = group(root); groups[i] = g; return g; };
  const WEEDHEAD = new THREE.MeshStandardMaterial({ color: '#a24ad8', roughness: 0.6, emissive: '#3a1050', emissiveIntensity: 0.4 });
  const RED = '#d42f27', W2 = mat('#e9e2d2', { rough: 0.8 }), STICK = mat('#8a6a44', { rough: 0.9 });
  // 1. Training Table: the stack of crates by the barn door (three, two or one) and the book on the notice board
  const g1 = G(1); g1.userData.place = [-4.6, -17.6]; const crates = []; for (let k = 0; k < 3; k++) { const c = crate(g1, { at: [-4.4, 0.42 * k, -17.6 + (k % 2) * 0.1], fill: RED, turn: 0.15 * k }); c.scale.setScalar(2.3); c.position.y = 0.97 * k; crates.push(c); things.push(c); }
  const book1 = group(F.board.group, -0.45, 0.1, 0.09); box(book1, 0, -0.3, 0, 0.46, 0.6, 0.05, mat('#f2604f', { rough: 0.6 })); box(book1, 0, -0.3, 0.03, 0.4, 0.54, 0.02, mat('#f4efe4', { rough: 0.9 }));
  // 2. Weed Hunt: the patch of four rows of nine in Long Field, the child's tags in the two nearest rows, Mina's pumpkin and Digby patrolling
  const g2 = G(2); g2.userData.place = [-31, 20]; const P = WEED_PATCH, ROWZ = { 1: P.rows[3], 2: P.rows[2], 3: P.rows[1], 4: P.rows[0] }, COLX = (c) => P.x0 + (c + 0.5) * P.dx;
  const kindAt = (r, c) => { const zi = Math.floor(c / 3), j = c % 3; return r <= 2 ? DATA.weeds.tagRows[zi][r === 1 ? j : 3 + j] : DATA.weeds.testRows[zi][r === 3 ? j : 3 + j]; };
  const cells = []; for (let r = 1; r <= 4; r++) for (let c = 0; c < 9; c++) { const kind = kindAt(r, c), crop = DATA.weeds.kinds[kind].crop, o = plant(g2, kind, { at: at(COLX(c), ROWZ[r]), mud: P.zones[c] === 'mud', scale: 2.4, seed: r * 9 + c }); things.push(o); cells.push({ r, c, kind, crop, o });
    // a weed carries a purple flower head, so that weeds still in the rows can be counted from the map (the level's own plants are not changed)
    if (!crop) { const fl = new THREE.Mesh(new THREE.IcosahedronGeometry(0.3, 1), WEEDHEAD); fl.position.y = 0.95; fl.castShadow = true; o.add(fl); } }
  // the heap of weeds Digby pulled, at the east end of the patch: it grows with the number of weeds he took out
  const heap = group(g2, ...at(-21.2, 21.6)); { const hm = new THREE.Mesh(new THREE.SphereGeometry(1, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2), mat('#6f8a3a', { tex: 'leaves', rough: 1 })); hm.castShadow = true; heap.add(hm);
    for (let k = 0; k < 7; k++) { const f = new THREE.Mesh(new THREE.IcosahedronGeometry(0.22, 0), WEEDHEAD); const a = k * 0.9; f.position.set(Math.cos(a) * 0.6, 0.55 + (k % 3) * 0.12, Math.sin(a) * 0.5); heap.add(f); } }
  const pk = pumpkin(g2, { at: at(-23.9, ROWZ[3], 0.1), size: 0.34 }); things.push(pk); const ring = group(g2, ...at(-23.9, ROWZ[3])); for (let k = 0; k < 10; k++) { const a = k / 10 * Math.PI * 2; box(ring, Math.cos(a) * 0.6, 0, Math.sin(a) * 0.6, 0.05, 0.4, 0.05, STICK); }
  const tagsG = group(g2);
  // 3. Crop Doctor: six potted plants A to F on a bench by the greenhouse door, browned or green, with ribbons on the ones the child chose to watch
  const g3 = G(3); g3.userData.place = [16.6, 0]; const bench = group(g3, ...at(16.2, 0)); box(bench, 0, 0, 0, 1.0, 0.7, 5.2, mat('#7a5a3a', { tex: 'planks', rough: 0.9 }));
  const pots = 'ABCDEF'.split('').map((L, k) => { const pg = group(bench, 0, 0.7, -2.1 + k * 0.84); cyl(pg, 0, 0, 0, 0.26, 0.36, mat('#b5653a', { rough: 0.8 }), { r2: 0.2 }); const pl = plant(pg, 'kale', { at: [0, 0.32, 0], scale: 2.0, seed: 40 + k }); things.push(pl);
    const rib = group(pg, 0.1, 0.9, 0); const cloth = new THREE.Mesh(new THREE.PlaneGeometry(0.16, 0.5), new THREE.MeshStandardMaterial({ color: '#3f6fd8', side: THREE.DoubleSide, roughness: 0.6 })); cloth.position.y = -0.25; rib.add(cloth); cyl(pg, 0.1, 0.32, 0, 0.02, 0.7, STICK);
    return { L, pg, pl, rib }; });
  bench.scale.setScalar(2.1);
  const BROWN = new THREE.MeshStandardMaterial({ color: '#a06a2c', roughness: 1 });
  // a sick plant turns brown and droops over the side of its pot
  const brown = (o, on) => { o.traverse((m) => { if (m.isMesh) { if (!m.userData.green) m.userData.green = m.material; m.material = on ? BROWN : m.userData.green; } }); o.rotation.z = on ? 0.75 : 0; o.scale.y = on ? 0.6 : 1; };
  // 4. Water Predictor: over each bed a layer that shows it lush, drooping (dry, cracked soil) or flooded (a puddle); Drip at the tower; the rainbow
  const g4 = G(4); g4.userData.place = [18, 22]; const DRY = new THREE.MeshStandardMaterial({ color: '#b89a6a', roughness: 1, transparent: true, opacity: 0.9 }), WET = new THREE.MeshPhysicalMaterial({ color: '#5f86a0', roughness: 0.03, clearcoat: 1, transparent: true, opacity: 0.85 });
  const beds = F.beds.map((B) => { const dry = new THREE.Mesh(new THREE.BoxGeometry(B.w - 0.3, 0.05, B.d - 0.3), DRY); dry.position.set(B.x, B.y + 0.62, B.z); g4.add(dry);
    const wet = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 0.04, 24), WET); wet.scale.set(B.w * 0.42, 1, B.d * 0.42); wet.position.set(B.x, B.y + 0.66, B.z); g4.add(wet); return { B, dry, wet }; });
  const rainbow = (() => { const c = document.createElement('canvas'); c.width = c.height = 256; const x = c.getContext('2d'), cols = ['#c94bd8', '#3f6fd8', '#3fb07a', '#d9b54a', '#e9873a', '#e0473a'];
    for (let k = 0; k < 6; k++) { x.strokeStyle = cols[k]; x.lineWidth = 9; x.beginPath(); x.arc(128, 128, 76 + k * 9, Math.PI, 2 * Math.PI); x.stroke(); }
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: t, transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide, fog: false }));
    m.scale.set(28, 28, 1); m.position.set(20, -1, 22); m.rotation.y = -0.7; g4.add(m); return m; })();
  // 5. New Season Harvest: the market truck's load, the trees picked clean or not, and the compost heap small or large
  const g5 = G(5); g5.userData.place = [42, -42];
  // 6. Harvest Supper: the long table in the farmyard under the lanterns
  const g6 = G(6); g6.userData.place = [6, -12]; { const T = group(g6, ...at(5.6, -12.8)); box(T, 0, 0.72, 0, 6.4, 0.08, 1.3, mat('#8a6440', { tex: 'planks', rough: 0.8 })); for (const sx of [-1, 1]) for (const sz of [-1, 1]) box(T, sx * 3.0, 0, sz * 0.5, 0.12, 0.72, 0.12, mat('#6a4a30', { rough: 0.9 }));
    box(T, 0, 0.8, 0, 6.6, 0.01, 0.9, mat('#efe6d6', { rough: 0.95 })); for (let k = 0; k < 4; k++) cyl(T, -2.2 + k * 1.5, 0.8, 0.1, 0.2, 0.08, mat('#c88a4a', { rough: 0.7 })); pumpkin(T, { at: [0.6, 0.82, -0.1], size: 0.22 }); T.scale.setScalar(2.2);
    // the supper's lanterns: warm lights over the table that stay lit on the night map
    for (let k = 0; k < 4; k++) { const l = new THREE.PointLight('#ffb468', 6, 14, 1.6); l.position.set(-2.4 + k * 1.6, 2.6, 0); T.add(l); const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.13, 10, 8), new THREE.MeshBasicMaterial({ color: '#ffd9a0' })); bulb.position.copy(l.position); T.add(bulb); } }
  // the robots' places: their charging bays in the shed, and where each works once it is trained
  const BAY = { pip: [-4.5, -27.2], digby: [-1.5, -27.2], fern: [1.5, -27.2], drip: [4.5, -27.2] };
  const WORK = { pip: [-4.4, -14.6, -1.2], digby: [-30.5, 22.2, Math.PI / 2], fern: [24, 0.5, -1.4], drip: [14.2, 11.6, 0.4], pipYard: [2.2, -16.4, -0.6], pipOrchard: [37.5, -9, -0.9] };
  let state = {}, patrol = 0, rainbowAt = 0, truckAt = -1, pipBeat = -1;
  // ---- (proud plan M4) the farm goes about its work: each robot whose level has been played moves to and fro along a short path at its own place,
  // Nell walks between the farmhouse porch and the yard, and the hens wander near where they stand. Each walker has its own clock (u), which runs only
  // while the map is shown and no arrival is playing, and stops for 2 seconds when the pointer is on the figure. a and b are the ends of the path, leg
  // the seconds of moving each way, ends the pause at each end, stops (fractions of the path) the places with an inner pause of inner seconds.
  // clip is how much of the path may be used: fitPaths() shortens a path so that the figure never walks under a sign's board.
  const bedNear = (() => { const t = [15, 9]; let best = null, bd = Infinity; for (const B of F.beds) { const d = Math.hypot(B.x - t[0], B.z - t[1]); if (d < bd) { bd = d; best = B; } } return best; })();
  const dripEnd = (() => { const a = WORK.drip, B = bedNear; if (!B) return [a[0], a[1] + 2]; const cx = Math.max(B.x - B.w / 2, Math.min(B.x + B.w / 2, a[0])), cz = Math.max(B.z - B.d / 2, Math.min(B.z + B.d / 2, a[1])), L = Math.hypot(cx - a[0], cz - a[1]) || 1; return [cx - (cx - a[0]) / L * 1.0, cz - (cz - a[1]) / L * 1.0]; })();
  const walkers = [
    { name: 'pip', o: () => M.robots.pip, a: [-4.4, -14.6], b: [-4.4, -10.6], leg: 8, ends: 2, on: (h) => h(1) && !h(5) && !h(6) },              // 4 units in front of the barn doors
    { name: 'digby', o: () => M.robots.digby, a: [-35, 22.2], b: [-26, 22.2], leg: 14, ends: 0, on: (h) => h(2) && !h(6) },                    // 9 units along the nearest row
    { name: 'fern', o: () => M.robots.fern, a: [23.2, 0.5], b: [26.2, 0.5], leg: 7, ends: 3, stops: [0.5], inner: 3, on: (h) => h(3) && !h(6) },  // 3 units along the bench, a pause at each plant
    { name: 'drip', o: () => M.robots.drip, a: [WORK.drip[0], WORK.drip[1]], b: dripEnd, leg: 10, ends: 0, on: (h) => h(4) && !h(6), tank: true },  // from the tower to the nearest bed
    { name: 'nell', o: () => M.people.nell, a: [19.2, -16.2], b: [14.0, -9.0], leg: 12, ends: 0, on: (h) => !h(6), person: 'basket' },          // the porch and the yard
  ];
  for (const w of walkers) { w.u = 0; w.lo = 0; w.clip = 1; }
  // the path used runs from lo to clip (fractions of a to b): lo moves on past a start that stands under a board, clip stops before the next board
  function planOf(w) { const c = w.clip, lo = w.lo || 0, fs = [...new Set([lo, ...(w.stops || []).filter((f) => f > lo + 1e-6 && f < c - 1e-6), c])].sort((x, y) => x - y), seq = [];
    if (c - lo > 1e-3) for (const [list, back] of [[fs, false], [[...fs].reverse(), true]]) list.forEach((f, k) => { if (k === 0) { if (w.ends) seq.push({ d: w.ends, f0: f, f1: f, back }); return; }
      seq.push({ d: Math.abs(f - list[k - 1]) * w.leg, f0: list[k - 1], f1: f, back }); if (k < list.length - 1 && w.inner) seq.push({ d: w.inner, f0: f, f1: f, back }); });
    w.seq = seq; w.total = seq.reduce((n, e) => n + e.d, 0); }
  walkers.forEach(planOf);
  function where(w) { if (!w.total) return { f: w.lo || 0, dir: 0, back: false }; let t = ((w.u % w.total) + w.total) % w.total;
    for (const e of w.seq) { if (t <= e.d) { const k = e.d > 0 ? t / e.d : 1; return { f: e.f0 + (e.f1 - e.f0) * k, dir: Math.sign(e.f1 - e.f0), back: e.back }; } t -= e.d; }
    const l = w.seq[w.seq.length - 1]; return { f: l.f1, dir: 0, back: l.back }; }
  const hens = M.hens.map((o, k) => { const p = o.position; let seed = 11 + k * 97; return { o, home: [p.x, p.z], r: 2, from: [p.x, p.z], to: [p.x, p.z], s: 0, d: 0, rest: 1 + k, rnd: () => ((seed = (seed * 16807) % 2147483647) / 2147483647) }; });
  // the figure's box on the screen at a point of the ground (from its feet to the top of its head), seen from the map's middle view
  const figBox = (o, x, z, P) => { const y = Y(x, z), hgt = (o.height || 0.5) * FIG, pts = []; for (const dx of [-0.9, 0.9]) for (const dz of [-0.9, 0.9]) for (const dy of [0, hgt]) pts.push(P([x + dx, y + dy, z + dz]));
    return [Math.min(...pts.map((q) => q[0])), Math.min(...pts.map((q) => q[1])), Math.max(...pts.map((q) => q[0])), Math.max(...pts.map((q) => q[1]))]; };
  // boards: the boxes of the signs' boards on the screen (from unclutter), each widened by 6 pixels (the boards stand on points of the farm, so the slow
  // sway of the camera moves them with the figures; 16 pixels at first left Fern and Nell, who start just below the Harvest Supper sign, no path at all)
  // A path whose start stands under a board begins at its first clear point instead, and every path ends before the next board it would reach.
  function fitPaths(boards, P) { const pad = 6, hit = (b) => boards.some((q) => b[0] < q[2] + pad && b[2] > q[0] - pad && b[1] < q[3] + pad && b[3] > q[1] - pad);
    const whose = (b) => boards.map((q, j) => (b[0] < q[2] + pad && b[2] > q[0] - pad && b[1] < q[3] + pad && b[3] > q[1] - pad ? LEVELS[j + 1].name : null)).filter(Boolean);
    for (const w of walkers) { const o = w.o(), clear = [], why = new Set(); for (let k = 0; k <= 40; k++) { const f = k / 40, x = w.a[0] + (w.b[0] - w.a[0]) * f, z = w.a[1] + (w.b[1] - w.a[1]) * f, fb = figBox(o, x, z, P); clear.push(!hit(fb)); whose(fb).forEach((n) => why.add(n)); }
      w.why = [...why].join('+');   // the signs whose boards the path meets, for the play script's log
      let k0 = clear.indexOf(true), k1 = k0; if (k0 < 0) { k0 = 0; k1 = 0; } else while (k1 < 40 && clear[k1 + 1]) k1++;
      const lo = k0 / 40, clip = k1 / 40; if (lo !== w.lo || clip !== w.clip) { w.lo = lo; w.clip = clip; planOf(w); } }
    for (const hn of hens) { hn.r = 2; for (const r of [2, 1, 0]) { hn.r = r; let bad = false; for (let k = 0; k < 8 && r > 0; k++) { const a = k / 8 * Math.PI * 2; if (hit(figBox(hn.o, hn.home[0] + Math.cos(a) * r, hn.home[1] + Math.sin(a) * r, P))) bad = true; } if (!bad) break; } } }
  // moves every walker; go is false while an arrival plays or the map is not shown, and then nothing moves (but a figure stays where its clock left it)
  function walk(dt, go, h) { const now = performance.now();
    for (const w of walkers) { if (!w.on(h)) continue; const o = w.o(); const stop = !go || now < (o.userData.stopUntil || 0); if (!stop) w.u += dt;
      if (o.userData.hopping) continue; const p = where(w), x = w.a[0] + (w.b[0] - w.a[0]) * p.f, z = w.a[1] + (w.b[1] - w.a[1]) * p.f; o.position.set(x, Y(x, z), z);
      const moving = !stop && p.dir !== 0; if (p.dir !== 0) o.rotation.y = Math.atan2(p.dir * (w.b[0] - w.a[0]), p.dir * (w.b[1] - w.a[1]));
      if (w.tank && o.parts && o.parts.water) o.parts.water(p.back ? 2 : 4);   // full when it leaves the tower, half when it comes back
      if (w.person && o.pose) { if (moving) o.pose('walk', Math.sin(w.u * 5.5)); else if (o.userData.pose !== w.person) o.pose(w.person); } }
    for (const hn of hens) { const o = hn.o, stop = !go || now < (o.userData.stopUntil || 0); if (stop || o.userData.hopping) continue;
      if (hn.rest > 0) { hn.rest -= dt; if (hn.rest <= 0) { const a = hn.rnd() * Math.PI * 2, r = hn.r * Math.sqrt(hn.rnd()); hn.from = [o.position.x, o.position.z]; hn.to = [hn.home[0] + Math.cos(a) * r, hn.home[1] + Math.sin(a) * r]; hn.s = 0; hn.d = Math.max(0.3, Math.hypot(hn.to[0] - hn.from[0], hn.to[1] - hn.from[1]) / 0.5); } continue; }
      hn.s += dt; const k = Math.min(1, hn.s / hn.d), x = hn.from[0] + (hn.to[0] - hn.from[0]) * k, z = hn.from[1] + (hn.to[1] - hn.from[1]) * k; o.position.set(x, Y(x, z), z);
      if (hn.d > 0.31) o.rotation.y = Math.atan2(hn.to[0] - hn.from[0], hn.to[1] - hn.from[1]); if (k >= 1) { hn.rest = 1 + 2 * hn.rnd(); try { o.peck(); } catch (e) { /* it stands */ } } } }
  // set(rec, list): every mark from the record and the list of played levels
  function set(rec, list) { const h = (i) => list.includes(i); state = { rec, list };
    const emblem = field(rec, 'emblem');
    // robots
    const R = M.robots, put = (name, [x, z, turn = 0], lamp = 'sure') => { const o = R[name]; o.position.set(x, Y(x, z), z); o.rotation.y = turn; o.lamp && o.lamp(lamp); o.emblem && o.emblem(h(0) ? emblem : null); o.visible = true; };
    put('pip', h(6) ? BAY.pip : h(5) ? WORK.pipOrchard : h(1) ? WORK.pip : WORK.pipYard); put('digby', h(2) && !h(6) ? WORK.digby : BAY.digby); put('fern', h(3) && !h(6) ? WORK.fern : BAY.fern); put('drip', h(4) && !h(6) ? WORK.drip : BAY.drip);
    if (h(0)) F.flag.setEmblem(emblem);
    // 1
    g1.visible = h(1); book1.visible = h(1); if (h(1)) { const n = { tick: 3, dash: 2, cross: 1 }[tableMark(field(rec, 'table'))]; crates.forEach((c, k) => { c.visible = k < n; }); }
    // 2
    tagsG.clear(); { const w = field(rec, 'weeds'), done = h(2), m = done ? weedsMark(w) : null; let weedsLeft = done ? w.last.weedsLeft : 99, gaps = done && m === 'cross' ? w.last.cropsPulled : 0;
      // a crop pulled by mistake lies wilted on its side beside its gap, so that the gap can be seen from the map
      for (const cl of cells) { let show = true, pulled = false; if (done) { if (!cl.crop) { show = cl.r >= 3 && weedsLeft > 0; if (show) weedsLeft--; } else if (cl.r >= 3 && gaps > 0) { pulled = true; gaps--; } } cl.o.visible = show;
        brown(cl.o, pulled); cl.o.rotation.x = pulled ? Math.PI / 2.2 : 0; cl.o.rotation.z = 0; cl.o.scale.y = 1; cl.o.position.z = ROWZ[cl.r] + (pulled ? 0.45 : 0); }
      { const total = cells.filter((cl) => !cl.crop && cl.r >= 3).length, out = done ? Math.max(0, total - w.last.weedsLeft) : 0; heap.visible = out > 0; const k = 0.7 + 1.1 * out / Math.max(1, total); heap.scale.set(1.6 * k, 1.1 * k, 1.3 * k); }
      pk.visible = true; ring.visible = done && w.pumpkin === 'kept';
      if (done) for (const t of w.tags) { if (!Number.isInteger(t.row) || !Number.isInteger(t.col)) continue; const x = t.col >= 9 ? -23.4 : COLX(t.col) + 0.45, z = ROWZ[t.row] || ROWZ[1]; const st = group(tagsG, ...at(x, z));
        box(st, 0, 0, 0, 0.06, 0.9, 0.06, STICK); box(st, 0, 0.72, 0.06, 0.34, 0.22, 0.03, t.label === 'Keep' ? mat('#2f9e5b', { rough: 0.7 }) : mat('#e9e2d2', { rough: 0.7 })); } }
    // 3
    { const d = field(rec, 'doctor'), done = h(3), browned = done ? { tick: 0, dash: 1, cross: 2 }[doctorMark(d)] : 2, sick = done ? ['A', 'E'].slice(0, browned) : ['A', 'C'];
      for (const p of pots) { brown(p.pl, sick.includes(p.L) && browned > 0); p.rib.visible = done && d.acts[p.L] === 'watch'; } }
    // 4
    { const done = h(4), state4 = done ? bedsOf(field(rec, 'water')) : Array(6).fill('thirsty'); beds.forEach((b, k) => { b.dry.visible = state4[k] === 'thirsty'; b.wet.visible = state4[k] === 'flooded'; }); rainbow.visible = done; rainbowAt = 0; }
    // 5
    { const hv = field(rec, 'harvest'), done = h(5), m = done ? harvestMark(hv) : null;
      if (M.season === 'autumn') F.trees.forEach((t, k) => t.apples.forEach((a, j) => { a.visible = !done || (m !== 'tick' && j % 7 === k % 3); }));
      if (F.compost.heap) F.compost.heap.scale.set(done && hv.last.thrown > 0 ? 1.5 : 1, done && hv.last.thrown > 0 ? 0.85 : 0.6, 0.85);
      M.truck.visible = done; if (done) { M.truck.setCrates(Math.max(0, Math.min(10, hv.crates | 0)), '#c0302a'); M.truck.tailgate.rotation.x = 0; M.truck.lights(h(6) ? 1 : 0.3); M.truck.position.set(40.5, Y(40.5, -44.2), -44.2); }
      truckAt = h(6) ? 0 : -1; }
    // 6
    g6.visible = h(6);
    // the people: at the supper they gather round the table
    const P2 = M.people; if (h(6)) { P2.nell.position.set(4.2, 0, -10.2); P2.joe.position.set(7.2, 0, -10.2); P2.kit.position.set(3.0, 0, -15.6); P2.mina.position.set(8.2, 0, -15.6); P2.nell.rotation.y = Math.PI; P2.joe.rotation.y = Math.PI; P2.kit.rotation.y = 0; P2.mina.rotation.y = 0; }
  }
  // the things that move on the map: Pip sorts at the barn door, Digby patrols Long Field, Drip waters and a rainbow shows about once a minute, the truck's lights go away along Farm Road
  function tick(t, dt) { const { list = [] } = state, h = (i) => list.includes(i);
    // (proud plan M4) Digby's patrol, and every other walker, now moves by walk(); nothing moves during an arrival
    walk(Math.min(dt, 0.1), map === M && !busy && playing < 0, h);
    if (h(1) && !h(5) && !h(6) && Math.floor(t / 4) !== pipBeat) { pipBeat = Math.floor(t / 4); try { M.robots.pip.nod(); } catch (e) { /* Pip stands still */ } }
    if (h(4)) { const k = ((t + 30) % 60) / 60, day = lookNow >= 7.5 && lookNow < 18.5, on = day && k < 0.12 ? Math.sin(Math.PI * k / 0.12) : 0; rainbow.material.opacity = 0.42 * on; if (on > 0.05 && rainbowAt < Math.floor(t / 60) + 1 && map === M && !busy && playing < 0) { rainbowAt = Math.floor(t / 60) + 1; sound('splash', { gain: 0.25 }); } }
    if (truckAt >= 0) { const k = (t % 60) / 60, d = k < 0.2 ? ease(k / 0.2) : k < 0.95 ? 1.4 : 0; const x = 40.5 + d * 90; M.truck.position.set(x, Y(Math.min(x, 80), -44.2), -44.2); M.truck.lights(1); M.truck.visible = d < 1.3; } }
  // for the play script: where each walker is on the screen now, whether it is active and how much of its path it may use
  const walkersNow = () => { const r = canvas.getBoundingClientRect(), { list = [] } = state, h = (i) => list.includes(i);
    return [...walkers.map((w) => { const o = w.o(), v = o.position; return { name: w.name, on: w.on(h), clip: +(w.clip - w.lo).toFixed(2), from: +w.lo.toFixed(2), why: w.why || '', at: project(v.x, v.y, v.z, r).map(Math.round) }; }),
      ...hens.map((hn, k) => { const v = hn.o.position; return { name: `hen${k}`, on: true, clip: hn.r, at: project(v.x, v.y, v.z, r).map(Math.round) }; })]; };
  return { set, tick, fitPaths, walkers: walkersNow, groups, things, movers, rainbow, pots: () => pots.map((p) => `${p.L}${p.pl.rotation.z > 0.1 ? ' sick' : ''}${p.rib.visible ? ' ribbon' : ''}`), bench };
}

// ---- the signs: their state, and where they stand so that no two touch -------------------------------------------------------------------------
function styleSigns(M) { for (const sg of M.signs) { const i = sg.i, state = has(i) ? 'played' : isOpen(i) ? 'open' : 'locked', key = state;
  if (sg.key === key) continue; sg.key = key; sg.p.el.className = `plate sign ${state}${busy ? ' away' : ''}`;
  sg.p.el.innerHTML = `<img alt="" src="${picOf(LEVELS[i].pic)}"><span class="nm">${esc(LEVELS[i].name)}</span>${state === 'played' ? '<i class="tick" aria-label="played"></i>' : state === 'locked' ? '<i class="lock" aria-hidden="true"></i>' : ''}`; }
  M.books.el.innerHTML = `<span class="cov">${['#f2604f', '#13a294', '#8a5ad6', '#3f9fe6'].filter((_, k) => bookRobots().includes(['pip', 'digby', 'fern', 'drip'][k])).map((c) => `<i style="background:${c}"></i>`).join('')}</span><span>${esc(W.books)}</span>`;
  M.books.hide = !bookRobots().length; }
function showSigns(on) { if (!map) return; for (const sg of map.signs) { sg.p.el.classList.toggle('away', !on); sg.post.visible = on; } map.books.el.classList.toggle('away', !on); const mine = on && m.everComplete(); map.mine.p.el.classList.toggle('away', !mine); map.mine.p.el.style.display = m.everComplete() ? '' : 'none'; map.mine.post.visible = mine; }
// Signs stand over their own places; where two would touch, a sign's post is made taller or shorter, or moved a little to the side. Worked out on the
// screen at the camera's middle position, because the picture's shape depends on the window.
// (Repair round, 7 December.) The places of the child's work are kept clear of the signs whether or not they have been played yet: the crates by
// the barn door, the picture books, Long Field's patch, the greenhouse and its bench, the water tower, the terrace beds, the supper table and the
// market truck, and every place a robot or a person can stand. Because none of that depends on how far the child has got, the signs stand in the
// same places on every visit; the placement is kept for each size of window, so a sign never moves between visits.
const SIGN_SPOTS = {}, SIGN_BOXES = {}, SIGN_META = {};   // SIGN_BOXES: the boards' boxes on the screen for each placement, so that the walkers' paths keep clear of them (M4)
// (proud plan M4) the walkers' paths, fitted to the boards from the map's middle view
function fitWalks(M, boards, r) { if (!boards) return; const s = M.s, save = [...s.eye]; s.eye = [...EYE]; fit(); M.marks.fitPaths(boards, (p) => project(p[0], p[1], p[2], r)); s.eye = save; fit(); }
const KEEP_CLEAR = [   // [west, east, north, south, height, weight]: the boxes of the farm that the signs must not hide
  [-7.5, -1.5, -19.5, -15.5, 4.5, 1], [-37.5, -20, 16.8, 23.2, 2.5, 1], [14.5, 36.5, -6.5, 6.5, 4.5, 2], [12, 18, 6, 13, 11, 1.5],
  [1.5, 34.5, 14, 31, 1.2, 0.6], [-1.5, 12.8, -14.6, -11, 3, 1], [36.5, 44.5, -47.5, -40.5, 4.5, 1],
  // (repair round, 7 December, second pass) the farmhouse and the whole farmyard, so that no sign stands over the house or the supper
  [18, 30, -24, -12, 7, 1.5], [-6, 18, -24, -6, 1.5, 1],
  // (proud plan M3) the barn doors, the farmhouse and the supper table weigh more, so that the small signs keep off them within their 90 pixels
  [-8, -5, -18.5, -11.5, 5, 4], [18, 30, -24, -12, 7, 4], [-1.5, 12.8, -14.6, -11, 3, 3]];
const NEAR_HOME = 3000;   // (proud plan M3: every sign's foot within 90 pixels of its place, so this is now all but a rule; it was 7) the cost of each pixel a sign's foot stands further than 90 pixels from its own place, so that a sign stays at its own place
const ROBOT_SPOTS = [[-4.5, -27.2], [-1.5, -27.2], [1.5, -27.2], [4.5, -27.2], [-4.4, -14.6], [-30.5, 22.2], [24, 0.5], [14.2, 11.6], [2.2, -16.4], [37.5, -9]];
function unclutter() { if (!map || playing >= 0) return; resize(); const r = canvas.getBoundingClientRect(); if (r.width < 100 || r.height < 100) return; const M = map;
  const key = `${M.season}:${Math.round(r.width)}x${Math.round(r.height)}:${M.signs.map((sg) => (has(sg.i) ? 'p' : isOpen(sg.i) ? 'o' : 'l')).join('')}`;   // (proud plan M3) each sign is measured in its own state
  if (SIGN_SPOTS[key]) { M.signs.forEach((sg, k) => sg.place(...SIGN_SPOTS[key][k])); placeMine(M, r, SIGN_BOXES[key]); fitWalks(M, SIGN_BOXES[key], r); if (SIGN_META[key]) Object.assign(window.game, SIGN_META[key]); return; }
  if (document.fonts && document.fonts.status !== 'loaded') { document.fonts.ready.then(() => requestAnimationFrame(unclutter)); return; }   // the signs are measured in their own font
  const s = M.s, save = [...s.eye]; s.eye = [...EYE]; fit();
  const P = (p) => project(p[0], p[1], p[2], r), GAP = 16;
  // the buttons and labels in the corners: a sign must never touch them
  const hard = [...document.querySelectorAll('.top .step, .top .trial, .view .rf-mapbtns .btn, .view .press-corner-btn')].filter((el) => el.offsetParent && el.getBoundingClientRect().width).map((el) => { const q = el.getBoundingClientRect(); return [q.left - 12, q.top - 12, q.right + 12, q.bottom + 12]; });
  { const c = P([M.books.pos.x, M.books.pos.y, M.books.pos.z]), w = 230, h = 44; /* the plate at its widest (four books), whatever it shows now */ hard.push([c[0] - w / 2 - 10, c[1] - h - 10, c[0] + w / 2 + 10, c[1] + 10]); }
  // the places of the child's work, and where the people and robots stand
  const soft = []; const boxOf = (x0, x1, z0, z1, h) => { let a = Infinity, b = Infinity, c = -Infinity, d = -Infinity; for (const x of [x0, x1]) for (const z of [z0, z1]) for (const y of [0, h]) { const q = P([x, M.F.ground(x, z) + y, z]); a = Math.min(a, q[0]); c = Math.max(c, q[0]); b = Math.min(b, q[1]); d = Math.max(d, q[1]); } return [a, b, c, d]; };
  for (const [x0, x1, z0, z1, h, wt] of KEEP_CLEAR) soft.push({ b: boxOf(x0, x1, z0, z1, h), wt });
  for (const [x, z] of ROBOT_SPOTS) soft.push({ b: boxOf(x - 1.2, x + 1.2, z - 1.2, z + 1.2, 4.5), wt: 1.5 });
  for (const o of Object.values(M.people)) { const v = o.getWorldPosition(new THREE.Vector3()); soft.push({ b: boxOf(v.x - 1, v.x + 1, v.z - 1, v.z + 1, 5.5), wt: 1.5 }); }
  const meet = (a, b, g = 0) => Math.max(0, Math.min(a[2], b[2]) + g - Math.max(a[0], b[0])) * Math.max(0, Math.min(a[3], b[3]) + g - Math.max(a[1], b[1]));
  // (proud plan M3) the signs are smaller, and each is measured as it is now: an open board is 52 high with a 40-pixel picture and its name at 17
  // pixels; a locked sign is its 36-pixel picture and its name at 19 pixels; a played tile is measured at its closed size, 56 square, standing on its
  // post by its left part. Under the pointer a played tile opens to the right to show its name: that opened box may lie over the picture, but never
  // over another sign or the buttons at the top right; and a strip 250 pixels wide to its right is kept free only if that costs nothing
  const ff = getComputedStyle(M.signs[0].p.el).fontFamily, mc = document.createElement('canvas').getContext('2d'), tw = (t, px) => { mc.font = `800 ${px}px ${ff}`; return Math.ceil(mc.measureText(t).width); };
  const stateOf = (sg) => (has(sg.i) ? 'played' : isOpen(sg.i) ? 'open' : 'locked');
  const boxAt = (sg, h, dx, dz) => { const L = LEVELS[sg.i], ft = footOf(L), x = ft[0] + dx, z = ft[1] + dz, c = P([x, M.F.ground(x, z) + h, z]), st = stateOf(sg), n = L.name, m = 8;
    if (st === 'played') { const tile = 56 + 8 + tw(n, 17) + 9; return { c, b: [c[0] - 28 - m, c[1] - 56 - 5 - m, c[0] + 28 + m, c[1]], ob: [c[0] - 28, c[1] - 56 - 8, c[0] - 28 + tile + 8, c[1]] }; }
    // (closing the open items, A) a sign set on two lines is as wide as its widest single word
    const nw = (px) => (L.wrap ? Math.max(...n.split(' ').map((wd) => tw(wd, px))) : tw(n, px));
    const w = st === 'open' ? nw(17) + 40 + 8 + 12 + 1 + 10 : nw(19) + 36 + 9 + 9 + 14, hh = st === 'open' ? 52 + 5 : 50; return { c, b: [c[0] - w / 2 - m, c[1] - hh - m, c[0] + w / 2 + m, c[1]], ob: null }; };
  const stripAt = (o) => (o.ob ? [o.b[2], o.b[1], o.b[2] + 250, o.b[3]] : null);
  const home = (sg) => { const ft = footOf(LEVELS[sg.i]); return P([ft[0], M.F.ground(ft[0], ft[1]), ft[1]]); };   // (round 2, item 4) a level's own sign point, if it has one
  // (closing the open items, A) the sign whose level has wrap gets its own short list in place of the full grid, costed in the same way
  const WRAP_H = [12, 13, 11], WRAP_DX = { locked: [3, 1.5, 4.5, 0], open: [3, 1.5, 4.5, 0], played: [0, 1.5, -1.5] };
  const opts = M.signs.map((sg) => { const list = [], hm = home(sg), wrap = LEVELS[sg.i].wrap, st = stateOf(sg);
    for (const h of (wrap ? WRAP_H : [1.2, 2, 3, 4.5, 6, 8, 10, 13, 16])) for (const dx of (wrap ? WRAP_DX[st] : [0, -1.5, 1.5, -3, 3, -4.5, 4.5, -6, 6, -8, 8, -10, 10, -14, 14, -19, 19])) for (const dz of (wrap ? [0] : [0, -1.5, 1.5, -3, 3, -4.5, 4.5, -6, 6, -8, 8, -10, 10, -15, 15])) { const bx = boxAt(sg, h, dx, dz), far = Math.hypot(bx.c[0] - hm[0], bx.c[1] - hm[1]); list.push({ h, dx, dz, b: bx.b, ob: bx.ob, foot: far, d: Math.abs(h - 2.5) * 6 + (Math.abs(dx) + Math.abs(dz)) * 5 + Math.max(0, far - 90) * NEAR_HOME }); } return list; });
  // a sign keeps 24 pixels from the sides (it was 8): the waiting hop of a pressable sign tilts it past its box; at the top and bottom 8 pixels
  // stay enough, and more there pushed the farmyard's sign onto the picture books
  const out = (b) => (b && (b[0] < r.left + 24 || b[2] > r.right - 24 || b[1] < r.top + 8 || b[3] > r.bottom - 8) ? 1e7 : 0);
  const mt = (a, b, g) => (a && b ? meet(a, b, g) : 0);
  const pick = opts.map((list) => list[0]);
  const cost = (k, o) => out(o.b) + out(o.ob) + hard.reduce((n, q) => n + meet(o.b, q) * 4000 + mt(o.ob, q) * 4000, 0) + soft.reduce((n, q) => n + meet(o.b, q.b) * 12 * q.wt, 0)
    + pick.reduce((n, p, m) => n + (m !== k ? meet(o.b, p.b, GAP) * 400 + mt(o.ob, p.b, 4) * 400 + mt(o.b, p.ob, 4) * 400 + mt(stripAt(o), p.b) * 0.001 : 0), 0) + o.d;
  for (let round = 0; round < 10; round++) for (let k = 0; k < pick.length; k++) { let best = pick[k], bc = cost(k, best); for (const o of opts[k]) { const c = cost(k, o); if (c < bc) { bc = c; best = o; } } pick[k] = best; }
  SIGN_SPOTS[key] = pick.map((o) => [o.h, o.dx, o.dz]); M.signs.forEach((sg, k) => sg.place(pick[k].h, pick[k].dx, pick[k].dz));
  SIGN_BOXES[key] = pick.map((o) => o.b); M.marks.fitPaths(SIGN_BOXES[key], P);   // (proud plan M4) no walker's path passes under a board
  const clash = []; pick.forEach((o, k) => { const nm = LEVELS[M.signs[k].i].name; if (out(o.b) || out(o.ob)) clash.push(`${nm}: the edge`); hard.forEach((q) => { if (meet(o.b, q) || mt(o.ob, q)) clash.push(`${nm}: a button or label`); }); pick.forEach((p, m) => { if (m > k && meet(o.b, p.b, 4)) clash.push(`${nm} and ${LEVELS[M.signs[m].i].name}`); if (m !== k && mt(o.ob, p.b, 0)) clash.push(`${nm}'s opened name and ${LEVELS[M.signs[m].i].name}`); }); });
  window.game.cover = pick.map((o, k) => `${LEVELS[M.signs[k].i].name}: ${Math.round(soft.reduce((n, q) => n + meet(o.b, q.b), 0))}`);
  window.game.signFeet = pick.map((o) => Math.round(o.foot));
  const softName = (j) => (j < KEEP_CLEAR.length ? `place ${j}` : j < KEEP_CLEAR.length + ROBOT_SPOTS.length ? `robot spot ${j - KEEP_CLEAR.length}` : Object.keys(M.people)[j - KEEP_CLEAR.length - ROBOT_SPOTS.length]);
  window.game.coverWhat = pick.map((o, k) => `${LEVELS[M.signs[k].i].name} (${Math.round(o.foot)} px from its place): ${soft.map((q, j) => [softName(j), Math.round(meet(o.b, q.b))]).filter((p) => p[1] > 0).map((p) => p.join(' ')).join(', ')}`);
  s.eye = save; fit(); window.game.clash = clash; placeMine(M, r, SIGN_BOXES[key]);
  SIGN_META[key] = { clash, signFeet: window.game.signFeet };   // (closing the open items) the measures of a kept placement, for the play script
}
// the sign of My Robot Farm stands at its place, or at the nearest place where its tile, and its name when it opens, touch no other sign and no button
function placeMine(M, r, boards = []) { const s = M.s, save = [...s.eye]; s.eye = [...EYE]; fit(); const meet = (a, b) => a[0] < b[2] && a[2] > b[0] && a[1] < b[3] && a[3] > b[1];
  const hard = [...document.querySelectorAll('.view .rf-mapbtns .btn, .view .press-corner-btn, .plate.books')].map((el) => el.getBoundingClientRect()).filter((q) => q.width).map((q) => [q.left - 10, q.top - 10, q.right + 10, q.bottom + 10]); let best = null;
  for (const h of [3, 2, 4.5, 6]) for (const dx of [0, 2, -2, 4, -4, 7, -7, 10]) for (const dz of [0, 2, -2, 4, -4]) { const x = MINE_AT[0] + dx, z = MINE_AT[1] + dz, c = project(x, M.F.ground(x, z) + h, z, r), b = [c[0] - 36, c[1] - 70, c[0] + 180, c[1] + 6], bad = [...boards, ...hard].filter((q) => meet(b, q)).length + (b[0] < r.left + 24 || b[2] > r.right - 24 || b[1] < r.top + 8 || b[3] > r.bottom - 8 ? 3 : 0), cost = bad * 1000 + Math.abs(h - 3) * 6 + Math.abs(dx) * 5 + Math.abs(dz) * 5; if (!best || cost < best.cost) best = { cost, bad, h, dx, dz }; }
  M.mine.place(best.h, best.dx, best.dz); window.game.mineClash = best.bad; s.eye = save; fit(); }
new ResizeObserver(() => { if (map && playing < 0) requestAnimationFrame(unclutter); }).observe(view);

// ---- showing the map, and the arrival of what a level added ----------------------------------------------------------------------------------
function useMap(season, time, rec) { const key = season; if (!maps[key]) maps[key] = makeMap(season, time, field(rec, 'emblem')); map = maps[key]; return map; }
const MAP_FOG = 0.65;
// (proud plan, round 2, item 4) the night moon: the direction Harvest Supper uses, and its disc's size in pixels (40 to 50)
const MAP_MOON = (() => { const q = QS.get('mapmoon'); if (q) { const [b, e] = q.split(',').map((v) => +v * Math.PI / 180); return new THREE.Vector3(Math.sin(b) * Math.cos(e), Math.sin(e), -Math.cos(b) * Math.cos(e)); }
  // tuned within the plan's limits (16 to 24 degrees east of north, 5 to 8 above the horizon) from Harvest Supper's 21 and 6.5, which put the moon
  // at about x 722, y 57: 19.5 and 8 bring it nearer the plan's x 710, y 32
  const b = 19.5 * Math.PI / 180, e = 8 * Math.PI / 180; return new THREE.Vector3(Math.sin(b) * Math.cos(e), Math.sin(e), -Math.cos(b) * Math.cos(e)); })();
const MAP_MOON_PX = +QS.get('mapmoonpx') || 45;
function setTime(t) { lookNow = t; const look = farmLook(t); lightScene(map.s, look, { centre: [4, 0, -4], half: 70 });
  /* (proud plan M2) the map's sun throws sharp shadows with a soft edge: a 4096 shadow map and a small bias, so that the barn, the farmhouse, the oak,
     the tower, the hedges and the sign posts all keep their shadows without lines of light under them */
  { const sh = map.s.sun.shadow; if (sh.mapSize.x !== 4096) { sh.mapSize.set(4096, 4096); if (sh.map) { sh.map.dispose(); sh.map = null; } } sh.bias = -0.00025; sh.normalBias = 0.02; sh.radius = 2; } map.F.setNight(look.night); map.F.setMist(0); /* the dawn mist read from this height as a hard-edged white slab over Long Field (repair round), so the map has none */ const n = look.night || 0; if (map.s.scene.fog) map.s.scene.fog.density *= MAP_FOG * (1 - 0.8 * n);   /* (proud plan M1) the fog factor by day, tuned between 0.5 and 0.9 */   /* proud test, round 1: a little more haze by day (was 0.35), so that the far fields and the orchard turn paler and bluer than the yard, as the direction asks */
  map.moon.intensity = 2.6 * n; map.nightSky.intensity = 2.2 * n;
  // (proud plan, round 2, item 4) at night the moon stands where Harvest Supper's does (the same call), its disc 40 to 50 pixels across, and the
  // map's own stars show
  if (map.stars) { map.stars.visible = n > 0; map.stars.material.opacity = n; }
  if (t >= 20 && map.s.sky) { map.s.sky.setLook({ ...look, moonDir: MAP_MOON.clone() }); const m = map.s.sky.moon, h0 = view.clientHeight || 524, f = FOV * Math.PI / 180, d = m.position.distanceTo(new THREE.Vector3(...EYE)) || 700;
    m.scale.setScalar(MAP_MOON_PX * d * 2 * Math.tan(f / 2) / (32 * h0)); }
  const h = Math.floor(t); map.F.setClock(h, Math.round((t - h) * 60)); }
function showMap(before = null, playedBefore = null) {
  const rec = readRecord(), oldRec = before || rec, oldList = playedBefore || played;
  app.classList.remove('asleep'); $('play').hidden = true; $('hold').replaceChildren(); swayOn = true;
  const t0 = timeOf(oldList), t1 = timeOf(played), s0 = seasonOf(oldList), s1 = seasonOf(played);
  useMap(s0, t0, oldRec); dressMine(map.mine.p.el); setScene(map.s); Object.assign(map.s, { eye: [...EYE], at: [...AT], fov: FOV }); setTime(t0);
  map.marks.set(oldRec, oldList); for (const sg of map.signs) sg.key = ''; styleSigns(map); corner(); ui({ step: W.title, say: florence(oldList, oldRec), tray: [], over: '' });
  // the map shows no title: at the top centre it lay over the Training Table sign, a pressable thing (seen in the after sheets, 7 Dec 2026);
  // the map's own signs say where the child is, and the corner button carries the game's name
  titled = true;
  requestAnimationFrame(unclutter);
  // which level changed: the one just played, if its field or its place in the list changed
  const changed = LEVELS.map((L, i) => i).filter((i) => i > 0 && (has(i) !== has(i, oldList) || JSON.stringify(rec[LEVELS[i].field]) !== JSON.stringify(oldRec[LEVELS[i].field])) && has(i));
  if (!before || (!changed.length && t0 === t1 && s0 === s1)) { finishArrival(rec); return; }
  const i = changed.includes(playingLast) ? playingLast : changed[changed.length - 1] || playingLast;
  arrive(i, rec, oldRec, oldList, t0, t1, s0, s1); }
// the camera glides for about three seconds to the level's place while its mark appears, and then glides back; nothing can be clicked meanwhile
async function arrive(i, rec, oldRec, oldList, t0, t1, s0, s1) {
  busy = true; window.game.arriving = true; showSigns(false); const me = ++arrivals, T0 = performance.now(); ui({ step: W.title, say: florence(played, rec), tray: [], over: '' });
  const L = LEVELS[i] || LEVELS[1], g0 = map.marks.groups[i], place = (g0 && g0.userData.place) || L.at || [0, 0];
  // at night a close view would be too dark to see, so the camera only leans a little way towards the place (QUESTIONS.md)
  const near = closeLook(i, place), dark = false, lean = (a, b) => a.map((v, n) => v + (b[n] - v) * 0.3);
  const close = dark ? { eye: lean(EYE, near.eye), at: lean(AT, near.at), fov: FOV } : near;
  await wait(0.5); if (me !== arrivals) return;
  await glide(close, 1.0); if (me !== arrivals) return; chime();
  if (s0 !== s1) { // the whole farm turns to autumn: a warm wash hides the change of farm, and the camera stays where it is
    $('season').classList.add('on'); await wait(0.65); if (me !== arrivals) return; const eye = map.s.eye, at = map.s.at; useMap(s1, t0, rec); setScene(map.s); Object.assign(map.s, { eye, at, fov: FOV }); fit(); for (const sg of map.signs) sg.key = ''; styleSigns(map); showSigns(false); setTime(t0); $('season').classList.remove('on'); }
  map.marks.set(rec, played); const g = map.marks.groups[i];
  const grow = (k) => { if (g) { const e = Math.max(0.001, ease(k)); g.scale.set(1, e, 1); } if (t0 !== t1) setTime(t0 + (t1 - t0) * ease(k)); };
  if (g) { const p = g.userData.place || [0, 0]; g.position.set(0, 0, 0); }
  await tw(1.1, grow); if (me !== arrivals) return; grow(1); window.game.halfway = true; await holdForPicture(); window.game.halfway = false;
  await glide({ eye: [...EYE], at: [...AT], fov: FOV }, 1.0); if (me !== arrivals) return;
  window.game.lastArrival = (performance.now() - T0) / 1000; finishArrival(rec); }
// the close view of a level's place: from the south-west, except at the barn doors, which face east and are seen from the yard
const NEAR = { 1: [11, 8, 7], 2: [12, 10, 12], 3: [-9, 7, 9], 5: [-12, 11, 13] };
function closeLook(i, place) { const y = map.F.ground(place[0], place[1]), o = NEAR[i] || [-17, 16, 20]; return { eye: [place[0] + o[0], y + o[1], place[1] + o[2]], at: [place[0], y + 1, place[1]], fov: FOV }; }
const holdForPicture =() => new Promise((go) => { if (!window.game.hold) return go(); const w = () => { if (!window.game.hold) go(); else setTimeout(w, 100); }; w(); });
let arrivals = 0;
const wait = (sec) => tw(sec, () => {});
function finishArrival(rec) { busy = false; window.game.arriving = false; if (!map) return; map.marks.set(rec, played); for (const g of Object.values(map.marks.groups)) g.scale.set(1, 1, 1); setTime(timeOf(played));
  for (const sg of map.signs) sg.key = ''; styleSigns(map); ui({ step: W.title, say: florence(played, rec), tray: [], over: '' }); disc.refresh(); requestAnimationFrame(() => requestAnimationFrame(unclutter)); showSigns(!toEnd); guardUntil = performance.now() + 600; window.game.mapShown++; air(); music(); corner();
  if (toEnd) { busy = true; wait(1).then(() => { busy = false; runEnding(); }); } }

// the two quiet buttons at the top right of the map
// "AI Lab start page" goes four folders up, as City Streets and Sky Routes do; on the AI Lab site that is where the start page is expected
// (they are now the small buttons at the top right of the map, made once at the top of this file; corner() keeps the music words up to date)
function corner() { musicBtn.textContent = musicWords(); foundBtn.style.display = hasDiscoveries({ id: 'robot', D: DISCOVERIES }) ? '' : 'none'; againBtn.style.display = played.length ? '' : 'none'; }
// a sheet over the map: "My discoveries" and "Start a new game". While one is open nothing on the map can be pressed
const free = () => map && playing < 0 && !busy && !leaving && !ending && performance.now() >= guardUntil;
function quiet(on) { busy = on; document.body.classList.toggle('rf-sheet', on); $('bookcard').hidden = true; showSigns(!on); if (!on) { ui({ step: W.title, say: florence(played, readRecord()), tray: [], over: '' }); corner(); guardUntil = performance.now() + 400; } }
function showFound() { if (!free()) return; const o = { id: 'robot', rewards: REWARDS, D: DISCOVERIES, names: LEVEL_NAMES };
  if (!m.everComplete()) { myDiscoveries(o); return; }   // before the mission has ever been finished it is the book alone, which has its own cover
  quiet(true); myDiscoveries({ ...o, onDone: () => quiet(false) }); }
async function startAgain() { if (!free()) return; quiet(true); if (!await askReplay({ id: 'robot', D: DISCOVERIES, keys: KEYS, onReplay: newGame })) quiet(false); }
// a new attempt, from the opening; the postcard, the badge and the stamp stay (../../explorer/record.js)
function newGame() { allOpen = false; document.body.classList.remove('rf-sheet'); busy = false; played = []; saveGame(); writeRecord(null); disc.refresh(); open(0, '', true); }

// ---- the ending, in the shared order (PART-2-PLAN.md section 6.3). It goes on from the part that was reached. The creative play comes
// first, whole in the frame and with the round map button over it. The supper then plays every part in one frame, with no round map button over it -----------------------------
const SUPPER = LEVELS.length - 1; let ending = false, waiting = null, toEnd = false;
const until = (what) => new Promise((res) => { waiting = { what, res }; });
async function runEnding() { if (ending) return; ending = true; toEnd = false; window.game.ending = true; fullness();
  const part = (what, at) => () => { const p = until(what); if (playing !== SUPPER) open(SUPPER, `seg=ending${at ? `&at=${at}` : ''}`, true); return p; };
  await closing({ id: 'robot', D: DISCOVERIES, steps: { creative: () => openMine(), debrief: part('debriefed'), questions: part('asked', 'q1'), reveal: part('revealed', 'reveal'), farewell: part('next', 'question') } });
  ending = false; window.game.ending = false; playing = -1; if (tidier) tidier.disconnect(); tidier = null; frame = null; fullness(); choices(); }

// ---- My Robot Farm, and the three choices on a finished farm (sections 8.2 and 8.3) -------------------------------------------------------------
// openMine() gives back a promise that is kept when the child leaves, by the page's own button or by the round map button. Nothing of it touches the list
let mineLeft = null;
function openMine() { showFrame(MINE, '../my-farm/index.html', REWARDS_MINE); return new Promise((res) => { mineLeft = res; }); }
function leaveMine() { const f = mineLeft; mineLeft = null; if (!f) return; if (!ending) { playing = -1; frame = null; fullness(); } f(); }
async function clickMine() { if (playing >= 0 || leaving || busy || performance.now() < guardUntil) return; counts.decisions++; beep(660, 0.08); await openMine(); showMap(); music(); }
function choices() { showMap(); music(); quiet(true); finishedChoices({ id: 'robot', D: DISCOVERIES, keys: KEYS, rewards: REWARDS, names: LEVEL_NAMES, onCreate: async () => { await openMine(); choices(); }, onReplay: newGame,
  onMap: () => { allOpen = !played.length; for (const sg of map.signs) sg.key = ''; quiet(false); styleSigns(map); showSigns(true); unclutter(); } }); }

// ---- the picture books (DIRECTION.md section 7: they can be clicked on the map to see the child's own examples, page by page) -----------------------
function bookRobots(list = played) { return ['pip', 'digby', 'fern', 'drip'].filter((r, k) => list.includes([1, 2, 3, 4][k])); }
let bookAt = 0;
function openBooks() { if (busy || performance.now() < guardUntil || playing >= 0) return; counts.decisions++; sound('rustle', { gain: 0.5 }); bookAt = 0; drawBook();
  ui({ step: W.title, say: 'These are the picture books you made for the robots. Each picture is an example you gave them. Turn the pages to see them all.', tray: [], over: '' }); }
function drawBook() { const rec = readRecord(), full = {}; for (const L of LEVELS) full[L.field] = field(rec, L.field); if (!has(5)) full.harvest = { ...full.harvest, photos: [] };
  const list = bookRobots(), all = pages(full).filter((p) => list.includes(p.robot)), el = $('bookcard'); if (!all.length) { el.hidden = true; return; }
  bookAt = Math.max(0, Math.min(all.length - 1, bookAt)); const pg = all[bookAt];
  el.innerHTML = `<h2>${esc(W.bookOf[pg.robot])}</h2><p class="line">${esc(pg.line)}</p><div class="groups"></div><div class="nav"><span class="pn">${esc(W.page(bookAt + 1, all.length))}</span><span class="bt"></span></div>`;
  const gs = el.querySelector('.groups'), add = (label, items) => { if (!items.length) return; const d = document.createElement('div'); d.className = 'grp'; d.innerHTML = label ? `<b>${esc(label)}</b>` : ''; const ex = document.createElement('div'); ex.className = 'ex'; for (const it of items) ex.append(example(it, 64)); d.append(ex); gs.append(d); };
  for (const side of [pg.left, pg.right]) { if (!side) continue; if (side.groups) for (const g of side.groups) add(g.label, g.items);
    if (side.clues) for (const c of side.clues) { const d = document.createElement('div'); d.className = `clue${c.hung ? '' : ' off'}`; d.append(example({ clue: c.clue }, 56)); d.append(document.createTextNode(c.label)); gs.append(d); } }
  const bt = el.querySelector('.bt'); bt.style.display = 'flex'; bt.style.gap = '10px';
  if (bookAt > 0) bt.append(btn(W.bookPrev, 'sun', () => { bookAt--; sound('rustle', { gain: 0.4 }); drawBook(); }));
  if (bookAt < all.length - 1) bt.append(btn(W.bookNext, 'sun', () => { bookAt++; sound('rustle', { gain: 0.4 }); drawBook(); }));
  bt.append(btn(W.bookClose, '', () => { el.hidden = true; sound('tick', { gain: 0.4 }); }));
  speakable(el); el.hidden = false; }

// ---- clicking a sign ------------------------------------------------------------------------------------------------------------------------------
const counts = { decisions: 0, longestWait: 0, waits: [] };
function clickSign(i) { if (playing >= 0 || leaving || busy || performance.now() < guardUntil) return; const sg = map.signs[i - 1];
  if (!isOpen(i) && !has(i)) { sound('knock', { gain: 0.6 }); sg.p.el.classList.remove('rock'); void sg.p.el.offsetWidth; sg.p.el.classList.add('rock'); ui({ step: W.title, say: whyLocked(i, played), tray: [], over: '' }); return; }
  // the supper's sign before this attempt's ending has been seen (a child who played the harvest before there was a postcard) leads to the ending itself
  if (i === SUPPER && has(5) && !has(SUPPER) && !m.isComplete()) m.complete(DISCOVERIES);
  counts.decisions++; beep(660, 0.08); leaving = true; swayOn = false; $('bookcard').hidden = true; showSigns(false); const p = sg.p.pos, mix = (a, b, k) => a.map((v, n) => v + (b[n] - v) * k);
  glide({ eye: mix(map.s.eye, [p.x, p.y, p.z], 0.45), at: [p.x, p.y - 3, p.z], fov: FOV }, 0.9).then(() => { leaving = false; if (i === SUPPER && endingWaits('robot')) runEnding(); else open(i); }); }
let leaving = false;

// ---- playing a level ------------------------------------------------------------------------------------------------------------------------
// The level's own page in a frame under a narrow bar (the opening of a new game fills the whole page). Its address carries "?next=" with the words of
// its last button, and speed and fx from this page's address. extra is a piece of the level's own address, for checking only
let playing = -1, playingLast = -1, frame = null, ended = -1, tidier = null, snap = null, snapList = null;
function open(i, extra = '', whole = false) { playing = i; playingLast = i; ended = -1; snap = readRecord(); snapList = [...played]; if (amb) { try { amb.stop(); } catch (e) { /* none */ } amb = null; }
  const q = new URLSearchParams(); q.set('next', i === 0 ? W.nextOpening : W.next); for (const k of ['speed', 'fx', 'plain', 'fps']) if (QS.has(k)) q.set(k, QS.get(k));
  if (tidier) tidier.disconnect(); tidier = null;
  showFrame(i, `${page(i)}?${q}${extra ? `&${extra}` : ''}`, LEVELS[i].name, whole); }
function showFrame(i, src, title, whole = true) { playing = i; if (amb) { try { amb.stop(); } catch (e) { /* none */ } amb = null; }
  frame = document.createElement('iframe'); frame.title = title; const f = frame; f.addEventListener('load', () => { tidy(f); hearPress(f); });
  frame.src = i === MINE && QS.has('speed') ? `${src}?speed=${QS.get('speed')}` : src; $('hold').replaceChildren(frame);
  $('play').classList.toggle('whole', whole); $('play').classList.toggle('mine', i === MINE); bar(); $('play').hidden = false; app.classList.add('asleep'); $('bookcard').hidden = true; setScene(empty); if (i === 0) begun = false; fullness(); music(); }
// a level's last screen must not offer "Play again" inside the game: any button with exactly those words is put out of sight (the levels are not changed)
function tidy(f) { if (f !== frame) return; try { const d = f.contentDocument, hide = () => { for (const b of d.querySelectorAll('button')) if (b.textContent.trim() === 'Play again' && b.style.display !== 'none') b.style.display = 'none'; };
  tidier = new f.contentWindow.MutationObserver(hide); tidier.observe(d.documentElement, { childList: true, subtree: true, characterData: true }); hide();
  // under the game's bar a level is 40 pixels shorter, and on a short window the kit makes the placeholder label smaller than 14 pixels (LEVEL-FAULTS.md)
  const st = d.createElement('style'); st.textContent = '.top .trial { font-size: 14px !important; }'; d.head.append(st); } catch (e) { /* the level is left as it is */ } }
// the level shows its own chip, name and placeholder label, so the bar above it holds only the "Farm map" button and the music button
// (the narrow bar is gone: "Farm map" and the music are in the corner button over the level, made once at the top of this file)
function bar() { /* the map button over a level has nothing to close */ }
function levelEnded() { if (playing < 0) return; if (ended !== playing) { ended = playing; if (!has(playing)) { played.push(playing); played.sort(); saveGame(); } } }
// back to the farm map: the frame is taken away, and the map shows what the level added
// (PART-2-PLAN.md section 6.1) the mission is complete when the child leaves New Season Harvest for the first time in this attempt, after its end; what was
// found up to now counts for the stamp. The map then shows the truck being loaded, and the ending begins one second after it
function leave() { if (playing === MINE) { leaveMine(); return; } if (playing < 0 || ending) return; if (playing === 5 && has(5) && !m.isComplete()) { m.complete(DISCOVERIES); toEnd = true; } playing = -1; if (tidier) tidier.disconnect(); tidier = null; frame = null; fullness(); showMap(snap, snapList); music(); }
addEventListener('message', (e) => { if (!frame || e.source !== frame.contentWindow || !e.data || typeof e.data !== 'object') return;
  const what = e.data.robotFarm; if (what === 'end' || what === 'next') levelEnded();
  if (what === 'left') { if (playing === MINE) leaveMine(); return; }
  if (ending) { if (waiting && waiting.what === what) { const w = waiting; waiting = null; w.res(); } return; }   // 'debriefed', 'asked', 'revealed' and 'next' end the ending's four parts
  if (what === 'next') leave(); });
// an empty scene that costs nothing to draw, behind a level while it is played
const empty = (() => { const s = newScene(10, {}); Object.assign(s, { eye: [0, 3, 10], at: [0, 3, 0], fov: 40, still: true }); return s; })();

// ---- music and the farm's own air -------------------------------------------------------------------------------------------------------------
let heard = false, amb = null, yard = null;
// Music through the hour (docs/redesign/engagement/BUILD-PLAN.md, 2.19, MU-a and MU-d): it begins as if from a little way off, opens out at the child's first press in the opening, and is fuller
// from two and from four finished levels on; the ending is always at its fullest. This is called when a level opens and when it closes, and never while one is played (it would clear the level's own mood)
function fullness() { const n = played.filter((i) => i > 0 && i < SUPPER).length; musicStage(ending || n >= 4 || (n === 0 && playing !== 0 && m.everComplete()) ? 3 : !begun && !n && (playing === 0 || !played.length) ? 0 : n >= 2 ? 2 : 1); }
const begins = () => { if (playing !== 0 || begun) return; begun = true; fullness(); };
const tune = () => (playing === MINE ? MUSIC.mine : playing >= 0 ? MUSIC.levels[playing] : timeOf(played) >= 19 ? MUSIC.mapNight : MUSIC.map);
function music() { if (!heard) return; const m = tune(); playPiece(m.piece, m.vol); air(); }
// the ambience of the map's time of day, a little louder than the music (DIRECTION.md section 9); a level has its own, so the map's stops while a level plays
function air() { if (!heard) return; try { if (playing >= 0 || !map) { if (amb) { amb.stop(); amb = null; } } else amb = ambience(lookNow) || amb;
  // birds in the yard by day, under the map's own air (2.19, Robot Farm); they stop when a level opens and in the evening
  const day = playing < 0 && !!map && lookNow < 17; if (day && !yard) yard = bed('birds'); else if (!day && yard) { yard.stop(); yard = null; } } catch (e) { /* no sound */ } }
const first = () => { if (heard) return; heard = true; setTimeout(music, 50); };
addEventListener('pointerdown', first, true); addEventListener('keydown', first, true);
function hearPress(f) { try { f.contentWindow.addEventListener('pointerdown', begins, true); f.contentWindow.addEventListener('keydown', begins, true); f.contentWindow.addEventListener('pointerdown', first, true); f.contentWindow.addEventListener('keydown', first, true); } catch (e) { /* the music starts on the next press on the map */ } }
document.addEventListener('visibilitychange', () => hush(document.hidden));

// ---- the beginning -------------------------------------------------------------------------------------------------------------------------
// where things are on the page, for the script that plays the game through; it reads these and then moves and presses the real mouse
const rectMid = (el) => { if (!el || !el.offsetParent) return null; const q = el.getBoundingClientRect(); if (!q.width) return null; return [Math.round(q.left + q.width / 2), Math.round(q.top + q.height / 2)]; };
window.game = { LEVELS, READY, counts, mapScene: () => (map ? map.s : null), mapShown: 0, hops: 0, arriving: false, hold: false, halfway: false, clash: [], lastArrival: 0,
  record: () => { try { return localStorage.getItem(RECORD); } catch (e) { return 'cannot be read'; } },
  get played() { return [...played]; }, get playing() { return playing; }, get ended() { return ended; }, get busy() { return busy || leaving; }, get time() { return lookNow; }, get season() { return map ? map.season : null; },
  say: () => $('say').innerText.replace(/\s+/g, ' ').trim(),
  signState: () => (map ? map.signs.map((sg) => sg.p.el.className.replace('plate sign ', '')) : []),
  signSpots: () => (map ? map.signs.map((sg) => [sg.h, sg.dx, sg.dz]) : []),   // where each sign stands (post height and offsets), to check they stay put
  targets: () => { const t = {}; if (map && playing < 0) { for (const sg of map.signs) t[`sign${sg.i}`] = rectMid(sg.p.el); t.mine = map.mine.p.el.classList.contains('away') ? null : rectMid(map.mine.p.el); t.books = map.books.hide ? null : rectMid(map.books.el); }
    // the round map button over a level, the buttons on the map and in its book, and those of the shared sheets over the map
    t.mapButton = playing >= 0 ? rectMid(playCorner.el.querySelector('.press-corner-btn')) : null;
    for (const b of document.querySelectorAll('.rf-mapbtns .btn, #bookcard .btn, .ms-slip .btn, .ms-reveal .btn, .ms-finished .btn, .disc-book button')) t[b.textContent.trim()] = rectMid(b);
    if (map && playing < 0) { const r = canvas.getBoundingClientRect(), P = (o) => { const v = o.getWorldPosition(new THREE.Vector3()); return project(v.x, v.y + 1.2, v.z, r).map(Math.round); };
      t.alive = { nell: P(map.people.nell), joe: P(map.people.joe), kit: P(map.people.kit), mina: P(map.people.mina), biscuit: P(map.people.biscuit), pip: P(map.robots.pip), digby: P(map.robots.digby), drip: P(map.robots.drip) }; }
    return t; },
  look: () => (map ? { pots: map.marks.pots(), bench: map.marks.bench.getWorldPosition(new THREE.Vector3()).toArray().map((v) => +v.toFixed(1)), rainbow: [map.marks.rainbow.visible, +map.marks.rainbow.material.opacity.toFixed(2)], t: +(performance.now() / 1000).toFixed(1) } : null),
  music: () => ({ heard, on: musicOn(), now: musicNow(), want: tune(), loudness: loudness(), state: musicState(), birds: !!yard }),
  walkers: () => (map && playing < 0 ? map.marks.walkers() : []) };   // (proud plan M4) where the farm's walkers are on the screen, for the play script
fullness();
const jump = QS.has('step') ? Math.floor(+QS.get('step')) : NaN, mapAt = QS.has('map') ? Math.floor(+QS.get('map')) : NaN;
if (jump >= 0 && jump < N) { played = Array.from({ length: jump }, (_, k) => k); saveGame(); writeRecord(readyBefore(jump)); setScene(empty); open(jump, QS.get('part') || '', jump === 0); }
else if (mapAt >= 0 && mapAt < N) { played = Array.from({ length: mapAt + 1 }, (_, k) => k); saveGame(); if (!QS.has('keep')) writeRecord(readyBefore(mapAt + 1)); fullness(); showMap();
  // ?look=i: for checking the marks only, the camera stands close to level i's place and stays still
  const li = QS.has('look') ? Math.floor(+QS.get('look')) : NaN; if (li >= 1 && li < N) { const g = map.marks.groups[li], pl = (g && g.userData.place) || LEVELS[li].at;
    swayOn = false; Object.assign(map.s, closeLook(li, pl)); showSigns(false); fit(); } }
// (PART-2-PLAN.md section 8.3) ?open=replay, from the Explorer Passport, asks the shared question over the map; ?open=create opens My Robot Farm, and leaving it
// shows the three choices. A child who left before the end of the ending goes on from the part that was reached, and a child who finished before there were rewards gets the ending once
// (everComplete() also goes by the list of finished steps, so such a child is known by having no rewards)
else if (QS.get('open') === 'replay' && m.everComplete()) { showMap(); guardUntil = 0; startAgain(); }
else if (QS.get('open') === 'create' && m.everComplete()) { setScene(empty); openMine().then(choices); }
else if ((endingWaits('robot') || (has(SUPPER) && !(m.rewards() || {}).once) || (m.isComplete() && m.stage() === 'farewell'))) { if (!m.isComplete()) m.complete(DISCOVERIES); setScene(empty); runEnding(); }
// a finished farm on which nothing of a new attempt has been played opens on the three choices
else if (m.everComplete() && (m.isComplete() || (!played.length && !m.briefed()))) choices();
else { const list = readGame(); if (!list || !list.includes(0)) { if (!list) writeRecord(null); played = []; saveGame(); setScene(empty); open(0, '', true); } else showMap(); }
start();
