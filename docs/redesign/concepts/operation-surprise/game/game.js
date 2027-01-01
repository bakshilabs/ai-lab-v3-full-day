// Operation Surprise, the whole game (DIRECTION.md sections 6 to 9, BUILDER-RULES.md section 10, docs/redesign/GAMES-7-12-UPDATE.md). Its home is the
// house map: Florence's house seen from the front garden, high and three-quarter from the north-east, opened like a doll's house, with a gift tag
// on a ribbon for each level at its own place. The child clicks a tag to play a level, comes back to the map when it ends, and the camera glides
// to that level's place while its mark appears. Every level is opened from its own folder in a frame, as it is, the way Power City's joined game
// does it. Where the direction is silent this page takes the smallest choice and writes it in ../QUESTIONS.md ("The joined game").
// Every sentence comes from ../WORDS-WRITTEN.md (W3 to W8) or from the direction; the few words that no document gives are listed in NEW-WORDS.md.
// The record of the child's work (opsurprise.v1) is written by the levels; this page reads it every time the map shows. Its own list of finished
// levels is opsurprise.game.v1 (an array of level numbers), which the world map reads. Nothing is sent anywhere.
import { playerReady } from '../../explorer/player.js';
import { $, btn, ui, setPlace } from '../../level-kit/shell.js';
import { THREE, setScene, start, QS, cam, view, canvas, tw, ease, plate, fit, resize, newScene, SPEED } from '../../level-kit/stage.js';
import { chime } from '../../level-kit/sound.js';
import { playPiece, stop as stopMusic, isOn as musicOn, setOn as setMusic, hush, playing as musicNow, stage, dip, rise, state as musicState } from '../../game/music.js';
import { watchPressable, showTitle, cornerButton } from '../../pressable/pressable.js';
import { mission } from '../../explorer/record.js';
import { closing, endingWaits } from '../../explorer/closing.js';
import { reveal, myDiscoveries, hasDiscoveries } from '../../explorer/reveal.js';
import { askReplay, finishedChoices } from '../../explorer/finished.js';
import { offerStartHere } from '../../explorer/start-here.js';
import { speakable } from '../../explorer/speak.js';
import { DISCOVERIES, REWARDS, KEYS, NAMES } from './rewards-data.js';
import { buildHouse } from '../house/house.js';
import { buildFolk } from '../house/folk.js';
import { CAMERAS, HOURS, PARTY, toWorld } from '../house/layout.js';
import { makeHat } from '../house/hat.js';
import { makeAlive } from '../house/alive.js';
import { sound, ambience } from '../house/house-sound.js';
import { CARDS, shelf, cardsOf, biggest, tellsDad } from '../house/nook.js';
import { READY } from '../house/record.js';

await playerReady;   // whose records are out is settled before any of them is read
const m = mission('surp');

// ---- music (DIRECTION.md section 9): the owner has not chosen music for Operation Surprise, so the four pieces chosen for Eco Town are used ------
//   the house map and the opening: Summer Sunday; Cake Smuggler and Guest Pass Dash: Summer Park; Nook's Clue Chain: Summer Sunday;
//   Secret Spill!: the eight-bit piece; Surprise Countdown: none (the level starts the party's own music); the party: Flowerbed Fields.
export const MUSIC = {
  map: { piece: 'summer-sunday', vol: 0.12 },
  levels: [{ piece: 'summer-sunday', vol: 0.12 }, { piece: 'summer-park', vol: 0.10 }, { piece: 'summer-park', vol: 0.10 }, { piece: 'summer-sunday', vol: 0.12 },
    { piece: 'eight-bit-medium', vol: 0.10 }, null, { piece: 'flowerbed-fields', vol: 0.10 }, null],   // the last is the studio, which plays the party's own tune
};

// ---- the levels (DIRECTION.md sections 7 and 12) --------------------------------------------------------------------------------------------
// tag: where the tag's ribbon is tied, as (east, south, height) on the plot; needs: the levels that open it; field: the level's field in the record
export const LEVELS = [
  { id: '0-opening', name: 'We just won’t tell Nook', field: 'opening', needs: [] },
  { id: '1-cake-smuggler', name: 'Cake Smuggler', field: 'cake', needs: [0], tag: [34.6, 9.2, 3.2] },             // the delivery bay
  { id: '2-guest-pass-dash', name: 'Guest Pass Dash', field: 'passes', needs: [1], tag: [27, 8.8, 3.4] },         // the front door
  { id: '3-nooks-clue-chain', name: 'Nook’s Clue Chain', field: 'chain', needs: [1], tag: [27.9, 14.2, 7.2] },     // Nook's hub in the stairwell
  { id: '4-secret-spill', name: 'Secret Spill!', field: 'spill', needs: [1], tag: [22.4, 12.6, 3.0] },            // the hall speaker, living-room side
  { id: '5-surprise-countdown', name: 'Surprise Countdown', field: 'countdown', needs: [2, 3, 4], tag: [26, 31, 5.6] },   // over the Sun Room
  { id: '6-surprise', name: 'Surprise!', field: 'party', needs: [5], tag: [34, 31, 3.0] },                         // the Sun Room's garden door
];
// the Surprise Party Studio (PART-2-PLAN.md section 8): the creative play. It opens in the same frame but is no level: no tag, no place in the list, nothing that must be done
const STUDIO = LEVELS.length, PLACES = [...LEVELS, { id: '7-party-studio', name: 'Operation Surprise' }];
const N = LEVELS.length, page = (i) => `../levels/${PLACES[i].id}/index.html`, byPart = (part) => PLACES.findIndex((L) => L.id === part);
const WORLD = '../../world/index.html?from=surp';

const W = {
  title: 'Operation Surprise',
  countOn: 'Go on',                                                                                                       // E-count-on (PART-2-WORDS-WRITTEN.md)
  back: 'Back to the map of the house',                                                                                   // W3
  waiting: 'Click a gift tag with a yellow face to do that job. You can do any job you have already done again.',          // W4
  done: 'Every job is done now. You can click any gift tag to do that job again in a different way.',                       // W4b
  tells: (job, n) => `Nook now holds enough clues to tell Dad if he asks. ${job} gave Nook the most, with ${n} clues. You can do that job another way, or you can go on.`,   // W5
  cakeFirst: 'The cake has to come in first. Please start with Cake Smuggler.',                                            // W6
  threeFirst: 'First the guests, the clue machine and the welcome voice all have to be seen to. Then we can get the house ready.',   // W7
  countFirst: 'The last half hour has to be run first. Then the party can start.',                                         // W8
  reset: 'Start a new game', musicOn: 'Music on', musicOff: 'Music off', world: 'World map',                               // NEW-WORDS.md (the other games' words)
};
const FIELD_LEVEL = { cake: 1, passes: 2, chain: 3, spill: 4, countdown: 5 };
const CLOCK = ['10:00', '10:30', '13:30', '15:00', '16:30', '17:30', '18:10'];
const CLOCK_HOURS = [HOURS.opening, HOURS.cake, HOURS.passes, HOURS.chain, HOURS.spill, HOURS.countdown, HOURS.party];   // the same hours as the clock, for the map's light     // the hall's digital clock follows how many levels are done

// ---- what is remembered ------------------------------------------------------------------------------------------------------------------------
const RECORD = 'opsurprise.v1', GAME = 'opsurprise.game.v1';
const isObj = (o) => o && typeof o === 'object' && !Array.isArray(o);
const readRecord = () => { try { const r = JSON.parse(localStorage.getItem(RECORD) || '{}'); return isObj(r) ? r : {}; } catch (e) { return {}; } };
const writeRecord = (r) => { try { if (r) localStorage.setItem(RECORD, JSON.stringify(r)); else localStorage.removeItem(RECORD); } catch (e) { /* the levels still play */ } };
const readDone = () => { try { const v = JSON.parse(localStorage.getItem(GAME) || '[]'), a = Array.isArray(v) ? v : Array.isArray(v?.done) ? v.done : [];
  return [...new Set(a.filter((i) => Number.isInteger(i) && i >= 0 && i < N))].sort((x, y) => x - y); } catch (e) { return []; } };
let memDone = null;
const writeDone = (list) => { memDone = list; try { if (list) localStorage.setItem(GAME, JSON.stringify(list)); else localStorage.removeItem(GAME); } catch (e) { /* kept in memory */ } };
let played = readDone();
const has = (i, list = played) => list.includes(i);
let allOpen = false;   // after "the map" on the three choices every tag can be opened (PART-2-PLAN.md section 9.3)
const isOpen = (i, list = played) => allOpen || LEVELS[i].needs.every((n) => list.includes(n));
// Nook's shelf on the map: after "Forget today's clues" at the party the shelf is empty (the party's brief)
const shelfOf = (rec) => (isObj(rec.party) && rec.party.forgot && has(6) ? [] : shelf(rec));

// ---- what Florence says on the map, made from the same record as the picture ------------------------------------------------------------------
function florence(list, rec) {
  const cards = shelfOf(rec);
  if (tellsDad(cards.length)) { const lv = biggest(rec); if (lv) return W.tells(LEVELS[FIELD_LEVEL[lv]].name, cardsOf(rec, lv).length); }
  return [1, 2, 3, 4, 5, 6].every((i) => list.includes(i)) ? W.done : W.waiting;
}
// what a tag that is not open yet makes Florence say: W6 while the cake is not in, W7 while the three middle jobs wait, W8 while the half hour waits
function lockedWords(i, list) { if (!list.includes(1)) return W.cakeFirst; if (![2, 3, 4].every((k) => list.includes(k))) return W.threeFirst; return W.countFirst; }

// ---- the page --------------------------------------------------------------------------------------------------------------------------------
setPlace({ number: 9, town: W.title, level: '', label: '' });
document.body.insertAdjacentHTML('beforeend', '<div class="play ui" id="play" hidden><div id="hold"></div></div>');
const app = document.querySelector('.app');
// the state of the page (declared first: the pressable watcher below reads it at once)
let map = null, busy = false, guardUntil = 0, hatEl = null, cardAt = -1;
let playing = -1, frame = null, ended = -1, watcher = 0;
let heard = false;
let night = false, over = null;   // the night map is up; the part of the ending that is waiting for a message from its frame: { word, go }
const row = document.createElement('div'); row.className = 'corner'; row.id = 'corner';
const foundBtn = btn(DISCOVERIES.words.myDiscoveries, 'quiet', () => showFound());
const resetBtn = btn(W.reset, 'quiet', () => askNew());
const musicBtn = btn(musicOn() ? W.musicOn : W.musicOff, 'quiet', () => { setMusic(!musicOn()); musicBtn.textContent = musicOn() ? W.musicOn : W.musicOff; music(); });
row.append(foundBtn, resetBtn, musicBtn); view.append(row);
const refreshRow = () => { foundBtn.style.display = hasDiscoveries({ id: 'surp', D: DISCOVERIES }) ? '' : 'none'; resetBtn.style.display = played.length ? '' : 'none'; };
// the round globe button on the house map goes up to the world map; over a level the round map button comes back to the house map
cornerButton({ into: view, icon: 'world', says: W.world, label: W.world, buttonClass: 'btn sun', map: () => { if (busy || performance.now() < guardUntil) return; location.href = WORLD; } });
cornerButton({ into: $('play'), icon: 'map', buttonClass: 'btn sun', label: W.back, says: W.back, map: () => leave() });
const tagOff = (el) => el.classList.contains('away') || busy;
watchPressable({ press: '.plate.ostag.open, .plate.ostag.played, #corner .btn', next: '.plate.ostag.os-next', off: (el) => (el.matches('.plate') && tagOff(el)) || (el.closest('#corner') && busy) });
let titled = false;

// ---- Juno's party list (direction section 3): five lines, the cake, the guests, the decorations, a polite welcome and the last half hour ----------
const ICON = {
  cake: '<svg viewBox="0 0 34 34"><rect x="7" y="17" width="20" height="10" rx="2" fill="#f6c9d4"/><rect x="10" y="10" width="14" height="8" rx="2" fill="#fbf0dc"/><rect x="16" y="4" width="2" height="6" fill="#7ac8f0"/><circle cx="17" cy="3.5" r="1.8" fill="#ffb04a"/></svg>',
  band: '<svg viewBox="0 0 34 34"><ellipse cx="17" cy="17" rx="12" ry="7" fill="none" stroke="#19b3a6" stroke-width="4"/><rect x="13" y="8" width="8" height="5" rx="1" fill="#19b3a6"/></svg>',
  chain: '<svg viewBox="0 0 34 34"><circle cx="9" cy="12" r="5" fill="#ff7ab0"/><circle cx="25" cy="12" r="5" fill="#ff7ab0"/><circle cx="17" cy="25" r="5" fill="#c43a5a"/><path d="M11 15 L16 22 M23 15 L18 22" stroke="#8a2f60" stroke-width="2"/></svg>',
  drop: '<svg viewBox="0 0 34 34"><path d="M17 4 C 10 14, 8 18, 8 22 a9 9 0 0 0 18 0 c0-4-2-8-9-18z" fill="#6cb4e8"/></svg>',
  clock: '<svg viewBox="0 0 34 34"><rect x="3" y="9" width="28" height="16" rx="3" fill="#1f2a44"/><rect x="8" y="16" width="18" height="2.5" rx="1" fill="#9ff0c8"/></svg>',
};
const list = document.createElement('div'); list.className = 'oslist'; list.setAttribute('role', 'img');
// PROUD-PLAN item 4e: each line has its label, and once done the writer's sentence for how it went (WORDS-WRITTEN.md, "Proud test, round 1", P1)
const LIST_WORDS = [
  ['The cake', 'The cake is in the cabinet, and its flowers are safe.', 'The cake is in, but it lost some sugar flowers. Try another way.'],
  ['The guests', 'Every guest has the right band.', 'The guests are in, but some bands still need a closer look.'],
  ['The decorations', 'The balloons and plates are ready, and every job still works.', 'The decorations are ready, but some jobs stopped. Look at the five jobs again.'],
  ['A polite welcome', 'Nook says hello, and each helper keeps its own job.', 'Nook said hello, but one helper is switched off. Look at your tags.'],
  ['The last half hour', 'The party began, and the surprise worked.', 'The party began, but something was missing. Look at the timetable.'],
];
// whether each kept result earned a tick (true) or a dash (false), from the levels' own fields in the record (each level's BRIEF.md, "Field")
function listGood(rec, line) { const k = (f) => (isObj(rec[f]) && isObj(rec[f].kept) ? rec[f].kept : null);
  if (line === 1) { const c = k('cake'); return !c || +c.flowers >= 10; }
  if (line === 2) { const c = k('passes'); return !c || (!+c.wandered && !+c.always); }
  if (line === 3) { const c = k('chain'); return !c || +c.jobs >= 5; }
  if (line === 4) { const c = k('spill'); return !c || +c.jobs >= 2; }
  if (line === 5) { const c = k('countdown'); return !c || (c.ending === 'surprise' && +c.boxes >= 4); }
  return true; }
list.innerHTML = ['cake', 'band', 'chain', 'drop', 'clock'].map((k, j) => `<div class="ln" data-line="${j + 1}">${ICON[k]}<span class="tx"><b>${LIST_WORDS[j][0]}</b><em></em></span><span class="box"></span></div>`).join('');
list.addEventListener('click', () => { list.classList.remove('wob'); void list.offsetWidth; list.classList.add('wob'); snd('page'); });
view.append(list);
const snd = (name) => { try { if (heard && sound[name]) sound[name](); } catch (e) { /* sound is a nicety */ } };

// ---- the map scene: the shared house, opened, and the marks of the levels in it -----------------------------------------------------------------
// PROUD-PLAN item 4a (17 Dec 2026): the map camera stands nearer along its own line of sight (0.86 of the way), with its aim set, so that the house is larger
// while the whole hedge ring, the greenhouse, the pond, the gate and the tower's lantern stay in the picture (the plan's 700 pixels for the house cannot be
// reached without the lantern or the hedge leaving the picture; see QUESTIONS.md)
const CAM = (() => { const M = CAMERAS.map, k = 0.86; return { ...M, eye: M.eye.map((v, i) => M.at[i] + (v - M.at[i]) * k), at: [M.at[0], M.at[1] + 0.5, M.at[2]] }; })();
function makeMap(rec) {
  const colour = PARTY[rec.colour] ? rec.colour : 'teal';
  const s = newScene(60);
  const house = buildHouse(s, { hour: HOURS.map, open: CAM.open, colour });
  Object.assign(s, { eye: [...CAM.eye], at: [...CAM.at], fov: CAM.fov, minAspect: 1.7 });
  if (s.scene.fog && s.scene.fog.density) s.scene.fog.density *= 0.4;
  const folk = buildFolk(house.root, { colour });
  const alive = makeAlive(house, folk, { sound });
  const M = { s, house, folk, alive, colour, tags: [] };
  const RIB = new THREE.MeshLambertMaterial({ color: PARTY[colour] });
  for (let i = 1; i < N; i++) { const L = LEVELS[i], [x, y, z] = toWorld(L.tag[0], L.tag[1], L.tag[2]);
    const rib = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 1, 6), RIB); s.g.add(rib);
    const p = plate(s, '', [x, y, z], 'ostag'); p.el.addEventListener('click', () => clickTag(i));
    p.el.addEventListener('pointerenter', () => { if (!p.el.classList.contains('away')) snd('tick'); });
    const t = { i, p, rib, key: '', h: 2.6, dx: 0 };
    t.place = (h, dx = 0) => { t.h = h; t.dx = dx; rib.scale.y = h; rib.position.set(x + dx, y + h / 2, z); p.pos.set(x + dx, y + h, z); };
    t.place(2.6); M.tags.push(t); }
  s.tick = (t, dt) => { house.tick(t, dt); folk.tick(t, dt); placeHat(); };
  return M;
}

// the marks of each level, set from the record every time the map shows (direction section 5)
function setMarks(M, rec, list) {
  const { house, folk } = M, h = (i) => list.includes(i);
  const cake = isObj(rec.cake) && isObj(rec.cake.kept) && Number.isFinite(+rec.cake.kept.flowers) ? Math.max(0, Math.min(10, +rec.cake.kept.flowers)) : 10;
  house.dress({ bunting: h(0), balloons: h(3), plates: h(3), lanterns: h(5) || h(6), cake: h(1) ? cake : null, candles: h(6) });
  const cards = shelfOf(rec); house.setShelf(cards.length); if (hatEl) { hatEl.home(h(6)); hatEl.set(cards.length); }   // round 4 item 5: once the party is done the hub's label says only how many clues Nook has
  if (house.clock) house.clock(CLOCK[Math.min(6, list.length - 1 < 0 ? 0 : list.length - 1)]);
  // the map's light follows the hall clock (PROUD-PLAN item 4c; the owner said yes on 16 Dec 2026): morning, golden hour after Secret Spill!, blue dusk after Surprise Countdown, night after the party
  house.look(CLOCK_HOURS[Math.min(6, list.length - 1 < 0 ? 0 : list.length - 1)]);
  if (house.van) house.van.visible = false;
  // the family going about their day, small figures; the guests stand in the Sun Room once their bands are given
  for (const p of folk.all) p.root.visible = false;
  const put = (id, e, s, pose, expr, face = Math.PI * 0.75) => { const p = folk[id]; if (!p) return; p.show().atPlan(e, s, 0).face(face).pose(pose).expr(expr); if (h(6)) p.hat(true); };
  put('juno', 28.6, 7.2, 'clip', 'smile'); put('teddy', 45.5, 13.5, 'stand', 'grin'); put('granny', 37.5, 14.5, 'hold', 'smile');
  if (h(2)) { put('mabel', 23.5, 30.5, 'stand', 'smile', Math.PI); put('pia', 27.5, 32.5, 'up', 'giggle', Math.PI); put('leo', 29.5, 30.8, 'stand', 'grin', Math.PI); put('okoro', 31.2, 32.2, 'stand', 'smile', Math.PI); }
  if (h(6)) { put('dad', 25.8, 32.6, 'stand', 'laugh', Math.PI); put('mum', 26.9, 32.8, 'stand', 'smile', Math.PI); }
  folk.turbo.show().atPlan(47.5, 19.5, 0, -0.28).face(Math.PI / 2);
  house.lookAt = folk.juno.root.position.clone().add(new THREE.Vector3(0, 1.4, 0));
}

// ---- the hat on Nook's hub (direction section 7: on the house map the hat stands on the hub, so that the top right is free for the row) -------------
function placeHat() { if (!map || !hatEl) return; const v = new THREE.Vector3(); map.house.hub.root.getWorldPosition(v); v.y += 1.0; v.project(cam);
  const w = view.clientWidth, hh = view.clientHeight, x = (v.x + 1) / 2 * w, y = (1 - v.y) / 2 * hh, r = hatEl.svg.getBoundingClientRect();
  hatEl.el.style.left = `${Math.round(x - (r.width || 78) / 2)}px`; hatEl.el.style.top = `${Math.round(y - (r.height || 96))}px`; }
// a click on Nook's hub (the clue shelf) looks through the cards one by one, each with the device that recorded it
function hubAt() { if (!map) return null; const v = new THREE.Vector3(); map.house.hub.root.getWorldPosition(v); v.project(cam); return [(v.x + 1) / 2 * view.clientWidth, (1 - v.y) / 2 * view.clientHeight]; }
function nextCard() { const cards = shelfOf(readRecord()); if (!cards.length) { hatEl.close(); snd('nook'); return; } cardAt = (cardAt + 1) % cards.length; const c = CARDS[cards[cardAt]] || {};
  const el = hatEl.open({ device: c.device || '', text: c.text || '' }); el.classList.add('os-mapcard'); const [x, y] = hubAt(), heardCard = !!el.querySelector('.spk-btn');   // its speaker button hangs on the corner, clear of the hat's words
  el.style.left = `${Math.round(Math.min(view.clientWidth - (heardCard ? 312 : 280), x + 60))}px`; el.style.top = `${Math.round(Math.max(70, y - 40) + (heardCard ? 14 : 0))}px`; snd('tock'); }

// ---- the tags: their state, and where they stand so that none touches another, the hat, the list or the buttons ------------------------------------
function styleTags(M) { const next = nextTag(); for (const t of M.tags) { const i = t.i, st = has(i) ? 'played' : isOpen(i) ? 'open' : 'locked';
  const key = `${st}${i === next ? ' os-next' : ''}`; if (t.key === key) continue; t.key = key;
  t.p.el.className = `plate ostag ${key}${busy ? ' away' : ''}`; t.p.el.innerHTML = `<i class="hole" aria-hidden="true"></i><span class="nm">${LEVELS[i].name}</span>${st === 'played' ? '<i class="tick" aria-label="done"></i>' : ''}`;
  t.p.el.setAttribute('role', 'button'); t.p.el.setAttribute('aria-label', LEVELS[i].name); } }
// the tag the child is most likely to play next: the first open tag not yet played (direction section 7; QUESTIONS.md)
const nextTag = () => { for (let i = 1; i < N; i++) if (isOpen(i) && !has(i)) return i; return -1; };
function showTags(on) { if (!map) return; for (const t of map.tags) { t.p.el.classList.toggle('away', !on); t.rib.visible = on; } }
function unclutter() { if (!map || playing >= 0 || night) return; resize(); const r = view.getBoundingClientRect(); if (r.width < 100) return; fit();
  const P = (x, y, z) => { const v = new THREE.Vector3(x, y, z).project(cam); return [(v.x + 1) / 2 * r.width, (1 - v.y) / 2 * r.height]; };
  const keep = [...document.querySelectorAll('#corner .btn, .view .press-corner-btn, .oslist, .os-hat svg, .os-hat .os-tell')].filter((el) => el.offsetParent || el.closest('svg')).map((el) => { const q = el.getBoundingClientRect(); return [q.left - r.left - 8, q.top - r.top - 8, q.right - r.left + 8, q.bottom - r.top + 8]; }).filter((q) => q[2] > q[0]);
  // Nook's hub can be clicked to look through the clue cards, so no tag may stand over it (whole play, 16 Dec 2026: Cake Smuggler's tag covered it)
  { const hb = hubAt(); if (hb) keep.push([hb[0] - 44, hb[1] - 44, hb[0] + 44, hb[1] + 44]); }
  const meet = (a, b, g = 0) => Math.max(0, Math.min(a[2], b[2]) + g - Math.max(a[0], b[0])) * Math.max(0, Math.min(a[3], b[3]) + g - Math.max(a[1], b[1]));
  const boxAt = (t, h, dx) => { const L = LEVELS[t.i], [x, y, z] = toWorld(L.tag[0], L.tag[1], L.tag[2]), c = P(x + dx, y + h, z), w = t.p.el.offsetWidth || 200, hh = t.p.el.offsetHeight || 56; return [c[0] - w / 2, c[1] - hh, c[0] + w / 2, c[1]]; };
  const out = (b) => (b[0] < 6 || b[2] > r.width - 6 || b[1] < 6 || b[3] > r.height - 6 ? 1e6 : 0);
  // PROUD-PLAN item 4b: a tag prefers a place beside the house to a place over it (the house's outline is the box round its walls and roof on the screen)
  const hb = (() => { const xs = [], ys = []; for (const e of [12, 42]) for (const s2 of [9, 35]) for (const y of [0.3, 7.5]) { const [x, yy, z] = toWorld(e, s2, y), q = P(x, yy, z); xs.push(q[0]); ys.push(q[1]); } return [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)]; })();
  const onHouse = (b) => meet(b, hb) * 0.2;
  // the tower's lantern is kept clear of every tag (PROUD-PLAN item 4a)
  { const [x, y, z] = toWorld(28, 14, 17.4), q = P(x, y, z); keep.push([q[0] - 34, q[1] - 46, q[0] + 34, q[1] + 40]); }
  // the places tried for each tag: up and down its ribbon and to either side, in small steps so that a crowded map still finds room
  const HS = [], DXS = [0]; for (let h = 0.2; h <= 8.01; h += 0.4) HS.push(+h.toFixed(1)); for (let dx = 0.75; dx <= 14.01; dx += 0.75) DXS.push(dx, -dx);
  const opts = map.tags.map((t) => { const L = []; for (const h of HS) for (const dx of DXS) L.push({ h, dx, b: boxAt(t, h, dx), d: Math.abs(h - 2.6) * 4 + Math.abs(dx) * 6 }); return L; });
  const pick = opts.map((L) => L[0]);
  const fixed = (o) => out(o.b) + onHouse(o.b) + keep.reduce((n, q) => n + (meet(o.b, q) > 0 ? 400000 + meet(o.b, q) * 500 : 0), 0);
  const pair = (a, b) => { const m = meet(a.b, b.b, 8); return m > 0 ? 400000 + m * 500 : 0; };
  const cost = (k, o) => fixed(o) + pick.reduce((n, p, m) => n + (m !== k ? pair(o, p) : 0), 0) + o.d;
  for (let round = 0; round < 10; round++) for (let k = 0; k < pick.length; k++) { let best = pick[k], bc = cost(k, best); for (const o of opts[k]) { const c = cost(k, o); if (c < bc) { bc = c; best = o; } } pick[k] = best; }
  // where two tags still touch, the two are moved together: every pair of their free places is tried, and the cheapest pair that touches nothing is kept
  for (let k = 0; k < pick.length; k++) for (let m = k + 1; m < pick.length; m++) { if (!pair(pick[k], pick[m])) continue;
    const others = (o, skip) => pick.reduce((n, p, j) => n + (j !== k && j !== m ? pair(o, p) : 0), 0) + fixed(o) + o.d;
    const A = opts[k].map((o) => [o, others(o)]).filter((x) => x[1] < 400000), B = opts[m].map((o) => [o, others(o)]).filter((x) => x[1] < 400000);
    let best = null, bc = Infinity; for (const [a, ca] of A) for (const [b2, cb] of B) { if (ca + cb >= bc || pair(a, b2)) continue; bc = ca + cb; best = [a, b2]; }
    if (best) { pick[k] = best[0]; pick[m] = best[1]; } }
  map.tags.forEach((t, k) => t.place(pick[k].h, pick[k].dx));
  const clash = []; pick.forEach((o, k) => { if (out(o.b)) clash.push(`${LEVELS[k + 1].name}: the edge`); keep.forEach((q) => { if (meet(o.b, [q[0] + 8, q[1] + 8, q[2] - 8, q[3] - 8])) clash.push(`${LEVELS[k + 1].name}: a button, the list or the hat`); }); pick.forEach((p, m) => { if (m > k && meet(o.b, p.b, 4)) clash.push(`${LEVELS[k + 1].name} and ${LEVELS[m + 1].name}`); }); });
  window.game.clash = clash; window.game.tagBoxes = pick.map((o) => o.b.map(Math.round)); window.game.keepBoxes = keep.map((q) => q.map(Math.round)); window.game.houseBox = hb.map(Math.round); }
new ResizeObserver(() => { if (map && playing < 0) requestAnimationFrame(unclutter); }).observe(view);

// ---- toys and empty clicks on the map (direction section 10) ------------------------------------------------------------------------------------
const ray = new THREE.Raycaster(), v2 = new THREE.Vector2(); let lastMove = 0;
function under(e) { const r = canvas.getBoundingClientRect(); v2.set((e.clientX - r.left) / r.width * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1); ray.setFromCamera(v2, cam);
  const hit = ray.intersectObjects([map.house.root], true).find((x) => x.object.visible); return hit ? hit.object : null; }
canvas.addEventListener('pointermove', (e) => { if (!map || playing >= 0 || busy || night) return; const now = performance.now(); if (now - lastMove < 120) return; lastMove = now; map.alive.hover(under(e)); });
canvas.addEventListener('click', (e) => { if (!map || playing >= 0 || busy || night) return; heard = true; back();
  const hub = hubAt(), r = view.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
  if (hub && Math.hypot(x - hub[0], y - hub[1]) < 56) { nextCard(); return; }
  if (map.alive.poke(under(e))) return;
  const ring = document.createElement('i'); ring.className = 'osring'; ring.style.left = `${x}px`; ring.style.top = `${y}px`; view.append(ring); setTimeout(() => ring.remove(), 600); snd('pat'); });

// ---- showing the map, and the glide to the place of the level just played -------------------------------------------------------------------------
function wakeMap(rec) { app.classList.remove('asleep'); $('play').hidden = true; $('hold').replaceChildren();
  const colour = PARTY[rec.colour] ? rec.colour : 'teal';
  if (!map || map.colour !== colour) { if (hatEl) hatEl.el.remove(); map = makeMap(rec); hatEl = makeHat(view, { colour }); hatEl.el.classList.add('os-onhub'); }
  setScene(map.s); Object.assign(map.s, { eye: [...CAM.eye], at: [...CAM.at], fov: CAM.fov }); fit(); }
// the night map (PART-2-PLAN.md section 9.1): the same scene and camera as when every level is done, with nothing on it that tells or can be pressed.
// It stands behind the reveal, the three choices, "My discoveries" and the replay question
const quietBand = () => ui({ step: '', say: [], tray: [], over: '' });
function nightMap() { if (night) { quietBand(); return; } glides++; busy = false; window.game.arriving = false; playing = -1; ended = -1; clearInterval(watcher); frame = null; night = true; titled = true; app.classList.add('night');
  const rec = readRecord(); played = readDone(); wakeMap(rec); hatEl.close(); setMarks(map, rec, [0, 1, 2, 3, 4, 5, 6]); showTags(false); quietBand(); window.game.nights++; music(); }
function day() { night = false; app.classList.remove('night'); }
function showMap(fromLevel = -1) {
  const rec = readRecord(); played = readDone(); day(); wakeMap(rec);
  setMarks(map, rec, played); for (const t of map.tags) t.key = ''; styleTags(map); drawList(); hatEl.close(); cardAt = -1;
  refreshRow();
  say(florence(played, rec));
  if (!titled) { titled = true; showTitle(view, '', W.title); }
  requestAnimationFrame(() => requestAnimationFrame(unclutter));
  if (fromLevel >= 1 && LEVELS[fromLevel].tag) glideTo(fromLevel, rec); else finish(rec);
}
function drawList() { const rec = readRecord(); for (const ln of list.querySelectorAll('.ln')) { const j = +ln.dataset.line, done = has(j), good = done && listGood(rec, j); ln.classList.toggle('done', done); ln.classList.toggle('poor', done && !good); ln.querySelector('em').textContent = done ? LIST_WORDS[j - 1][good ? 1 : 2] : ''; }
  if (list.querySelector('.ln.done')) speakable(list); else { const s = list.querySelector(':scope > .spk-corner'); if (s) s.remove(); } }
const lerpN = (a, b, k) => a + (b - a) * k, mixV = (a, b, k) => a.map((v, j) => lerpN(v, b[j], k));
function glide(to, sec) { const s = map.s, from = { eye: [...s.eye], at: [...s.at], fov: s.fov }; return tw(sec, (k) => { const e = ease(k); s.eye = mixV(from.eye, to.eye, e); s.at = mixV(from.at, to.at, e); s.fov = lerpN(from.fov, to.fov, e); fit(); }); }
let glides = 0;
async function glideTo(i, rec) { busy = true; window.game.arriving = true; showTags(false); const me = ++glides, T0 = performance.now();
  const L = LEVELS[i], [x, y, z] = toWorld(L.tag[0], L.tag[1], 1.5), d = [CAM.eye[0] - CAM.at[0], CAM.eye[1] - CAM.at[1], CAM.eye[2] - CAM.at[2]], k = 0.55;
  await glide({ eye: [x + d[0] * k, y + d[1] * k, z + d[2] * k], at: [x, y, z], fov: CAM.fov }, 1.2); if (me !== glides) return;
  chime(); window.game.halfway = true; await holdForPicture(); await tw(0.8, () => {}); window.game.halfway = false; if (me !== glides) return;
  await glide({ eye: [...CAM.eye], at: [...CAM.at], fov: CAM.fov }, 1.2); if (me !== glides) return;
  window.game.lastGlide = (performance.now() - T0) / 1000; finish(rec); }
const holdForPicture = () => new Promise((go) => { if (!window.game.hold) return go(); const w = () => { if (!window.game.hold) go(); else setTimeout(w, 100); }; w(); });
function finish(rec) { busy = false; window.game.arriving = false; if (!map) return; for (const t of map.tags) t.key = ''; styleTags(map); showTags(true); say(florence(played, rec));
  requestAnimationFrame(() => requestAnimationFrame(unclutter)); setTimeout(unclutter, 500); setTimeout(unclutter, 1300); guardUntil = performance.now() + 600; window.game.mapShown++; music(); refreshRow();
  // when Nook's hat stands at 12 or more, the tag of the level that added the most gives one small swing (direction section 7)
  if (tellsDad(shelfOf(rec).length)) { const lv = biggest(rec), t = lv && map.tags.find((q) => q.i === FIELD_LEVEL[lv]); if (t) { t.p.el.classList.remove('nudge'); void t.p.el.offsetWidth; t.p.el.classList.add('nudge'); } } }
// Florence's words stay until the child presses something (direction section 11); a sentence about a locked tag gives way at the next press
let held = false;
function say(text) { held = false; ui({ step: W.title, say: [text], tray: [], over: '' }); }
function back() { if (held && playing < 0 && !busy) say(florence(played, readRecord())); }

// ---- clicking a tag ---------------------------------------------------------------------------------------------------------------------------
const counts = { decisions: 0 };
function clickTag(i) { if (playing >= 0 || busy || performance.now() < guardUntil) return; heard = true; const t = map.tags.find((q) => q.i === i);
  if (!isOpen(i) && !has(i)) { snd('pat'); t.p.el.classList.remove('swing'); void t.p.el.offsetWidth; t.p.el.classList.add('swing'); say(lockedWords(i, played)); held = true; return; }
  back(); counts.decisions++; snd('bell'); busy = true; showTags(false); setTimeout(() => { busy = false; open(i); }, 350); }

// ---- playing a level --------------------------------------------------------------------------------------------------------------------------
// The level's own page in a frame that fills the page. Levels 1 to 5 get "?next=" with W3 for their last button; the opening keeps its own last
// button ("Start Operation Surprise") and the party keeps "Finish", which goes on to the world map.
// (Surprise Countdown, in an attempt that is not complete yet, gets "Go on": the ending of the game follows it)
function open(i, extra = '') { day(); playing = i; ended = -1; if (i === 0) begun = false; hatEl && hatEl.close();
  const q = new URLSearchParams(); if (i >= 1 && i <= 5) q.set('next', i === 5 && !m.isComplete() ? W.countOn : W.back); for (const k of ['speed', 'fx', 'disc']) if (QS.has(k)) q.set(k, QS.get(k));
  frame = document.createElement('iframe'); frame.title = PLACES[i].name; const f = frame; f.addEventListener('load', () => hearPress(f));
  frame.src = `${page(i)}?${q}${extra ? `&${extra}` : ''}`; $('hold').replaceChildren(frame);
  $('play').classList.toggle('nocorner', i === 0 || (!!over && i !== STUDIO)); $('play').hidden = false; app.classList.add('asleep'); setScene(empty); ambience(null); music();
  clearInterval(watcher); watcher = setInterval(corner, 250); }
// the round map button is not shown over the opening's title, world map and ride (direction section 6), nor while the opening of a new game runs
// and it is not shown in the debrief, the questions and the farewell of the game's ending. Over the studio it is shown, and does the same as the studio's own way out
function corner() { if (over && playing !== STUDIO) { $('play').classList.add('nocorner'); return; } if (playing !== 0) { $('play').classList.remove('nocorner'); return; } let st = null; try { st = frame && frame.contentWindow.surprise && frame.contentWindow.surprise.step; } catch (e) { /* not loaded */ }
  $('play').classList.toggle('nocorner', !has(0) || !st || ['title', 'map', 'ride'].includes(st)); }
function levelEnded(i) { if (i < 0) return; ended = i; const d = readDone(); if (!d.includes(i)) writeDone([...d, i].sort((x, y) => x - y)); played = readDone();
  if (i === 5 && !m.isComplete()) m.complete(DISCOVERIES); }   // the final challenge is over, whatever its ending was: the mission is complete
// (the studio is never in the list of finished levels: it sends only "left")
function leave() { if (playing < 0) return; if (playing === STUDIO) { if (over) { const o = over; over = null; o.go(); } return; } if (playing === 5 && ended === 5 && endingWaits('surp')) { ending(); return; } const from = playing; playing = -1; clearInterval(watcher); frame = null; showMap(ended === from ? from : -1); music(); if (heard) ambience('morning'); }
addEventListener('message', (e) => { if (!frame || e.source !== frame.contentWindow || !isObj(e.data) || !e.data.operationSurprise) return;
  const i = byPart(e.data.part); if (i !== playing) return;
  const word = e.data.operationSurprise; if (word === 'end') levelEnded(i);
  if (over) { if (word === over.word) { const o = over; over = null; o.go(); } return; }   // a part of the ending is over
  if (word === 'next') { levelEnded(i); if (i === 6) { window.game.toWorld = true; if (!QS.has('stay')) location.href = WORLD; } else leave(); } });

// ---- the ending, in the brief's order (PART-2-PLAN.md section 6.3): the creative play, the debrief and the questions, the reveal, the farewell ----
const part = (word, extra = null) => new Promise((go) => { over = { word, go }; if (extra !== null) open(6, extra); corner(); });
// the studio saves at every change, so it can be left at any time by its own button or by the round map button
const studio = () => new Promise((go) => { over = { word: 'left', go }; open(STUDIO); corner(); });
const showReveal = () => new Promise((go) => { nightMap(); dip(0.35, 0.2); setTimeout(() => rise(0.8), 500); reveal({ ...REWARDS, stamped: m.stamped(), onDone: go }); });
async function ending() {
  await closing({ id: 'surp', D: DISCOVERIES, steps: {
    creative: studio,
    debrief: () => part('debriefed', 'seg=debrief'),
    // the frame of the debrief goes on into the questions; a game opened again here begins at the first question, or at Nook's shelf when the answers are kept
    questions: () => { const p = readRecord().party, kept = isObj(p) && Array.isArray(p.quiz) && p.quiz.length > 0; return part('asked', playing === 6 ? null : `seg=debrief&from=${kept ? 'clues' : 'questions'}`); },
    reveal: showReveal,
    farewell: () => part('next', 'seg=farewell') } });
  window.game.toWorld = true; if (!QS.has('stay')) location.href = WORLD; }

// ---- a finished game: the three choices, the replay and "My discoveries" ------------------------------------------------------------------------
const onReplay = () => { heard = true; allOpen = false; played = readDone(); open(0, 'journey=off'); };
const replay = () => askReplay({ id: 'surp', D: DISCOVERIES, keys: KEYS, onReplay });
function choices() { nightMap(); const c = finishedChoices({ id: 'surp', D: DISCOVERIES, keys: KEYS, rewards: REWARDS, names: NAMES, onReplay, onMap: () => { allOpen = true; showMap(); }, onCreate: () => { heard = true; studio().then(choices); } }); }
async function askNew() { if (busy || night) return; if (m.everComplete()) nightMap(); if (!await replay() && night) showMap(); }
function showFound() { if (busy || night) return; hatEl.close(); if (m.everComplete()) nightMap(); myDiscoveries({ id: 'surp', rewards: REWARDS, D: DISCOVERIES, names: NAMES, onDone: () => showMap() }); }
const empty = (() => { const s = newScene(10, {}); Object.assign(s, { eye: [0, 3, 10], at: [0, 3, 0], fov: 40, still: true }); return s; })();

// ---- music and the house's own sounds --------------------------------------------------------------------------------------------------------
const tune = () => (playing < 0 ? MUSIC.map : MUSIC.levels[playing]);
// the music through the hour (docs/redesign/engagement/BUILD-PLAN.md, section 2.19): the opening is played from far away until the child's first press in it, and then the music
// grows with the levels that are finished; the closing, the reward and a finished game have it whole. stage() also takes away whatever a level had asked for
let begun = false;
function fullness() { const n = played.filter((i) => i > 0).length; rise(0.8); stage(document.body.dataset.ending || night || n >= 4 || (!n && playing !== 0 && m.everComplete()) ? 3 : !begun && !n && (playing === 0 || !played.length) ? 0 : n >= 2 ? 2 : 1); }
const begins = () => { if (playing !== 0 || begun) return; begun = true; fullness(); };
function music() { fullness(); if (!heard) return; const m = tune(); if (m) playPiece(m.piece, m.vol); else stopMusic(); }
const first = () => { if (heard) return; heard = true; setTimeout(() => { music(); if (playing < 0) ambience('morning'); }, 50); };
addEventListener('pointerdown', first, true);
function hearPress(f) { try { f.contentWindow.addEventListener('pointerdown', first, true); f.contentWindow.addEventListener('pointerdown', begins, true); } catch (e) { /* the music starts on the next press on the map */ } }
document.addEventListener('visibilitychange', () => hush(document.hidden));

// ---- what the play script reads; it then moves and presses the real mouse -------------------------------------------------------------------------
const rectMid = (el) => { if (!el || !el.offsetParent) return null; const q = el.getBoundingClientRect(); if (!q.width) return null; return [Math.round(q.left + q.width / 2), Math.round(q.top + q.height / 2)]; };
window.game = { LEVELS, counts, mapShown: 0, arriving: false, hold: false, halfway: false, clash: [], lastGlide: 0, toWorld: false,
  record: () => readRecord(), done: () => readDone(),
  get played() { return [...played]; }, get playing() { return playing; }, get ended() { return ended; }, get busy() { return busy; }, get night() { return night; }, nights: 0,
  stage: () => m.stage(), ending: () => document.body.dataset.ending || null,
  say: () => $('say').innerText.replace(/\s+/g, ' ').trim(),
  tagState: () => (map ? map.tags.map((t) => t.p.el.className.replace('plate ostag ', '')) : []),
  hat: () => (hatEl ? hatEl.n : null), shelf: () => (map ? shelfOf(readRecord()).length : null),
  list: () => [...list.querySelectorAll('.ln')].map((l) => l.classList.contains('done')),
  frameStep: () => { try { return frame && frame.contentWindow.surprise ? frame.contentWindow.surprise.step : null; } catch (e) { return null; } },
  targets: () => { const t = {}; if (map && playing < 0) for (const q of map.tags) t[`tag${q.i}`] = rectMid(q.p.el);
    for (const b of document.querySelectorAll('#play .press-corner-btn')) { const m = rectMid(b); if (m) t.mapButton = m; }
    for (const b of document.querySelectorAll('.view .press-corner-btn')) { const m = rectMid(b); if (m) t.globe = m; }
    for (const b of document.querySelectorAll('#corner .btn')) { const k = b.textContent.trim(), m = rectMid(b); if (m || !t[k]) t[k] = m; }
    const hub = hubAt(); if (hub && playing < 0) { const r = view.getBoundingClientRect(); t.hub = [Math.round(hub[0] + r.left), Math.round(hub[1] + r.top)]; }
    t.list = rectMid(list); t.nextCount = document.querySelectorAll('[data-press="next"]').length; return t; },
  music: () => ({ heard, on: musicOn(), now: musicNow(), want: tune(), state: musicState() }) };

// ---- the beginning ------------------------------------------------------------------------------------------------------------------------------
// the ready-made record when levels 0 to n-1 are done (the briefs' ready-made values, house/record.js), for ?map= and ?step=
function readyBefore(n) { const r = {}; const copy = (o) => JSON.parse(JSON.stringify(o));
  for (let i = 0; i < n; i++) { const f = LEVELS[i].field; if (i === 0) { r.colour = READY.colour; r.opening = copy(READY.opening); } else r[f] = copy(READY[f]); }
  return r; }
const jump = QS.has('step') ? Math.floor(+QS.get('step')) : NaN, mapAt = QS.has('map') ? Math.floor(+QS.get('map')) : NaN;
if (jump === STUDIO) { if (!QS.has('keep')) { writeRecord(readyBefore(N)); writeDone(Array.from({ length: N }, (_, k) => k)); } played = readDone(); setScene(empty); studio().then(() => (m.everComplete() ? choices() : showMap())); }
else if (jump >= 0 && jump < N) { if (!QS.has('keep')) { writeRecord(readyBefore(jump)); writeDone(Array.from({ length: jump }, (_, k) => k)); } played = readDone(); setScene(empty); open(jump, QS.get('part') || ''); }
else if (mapAt >= 0 && mapAt < N) { if (!QS.has('keep')) { writeRecord(readyBefore(mapAt + 1)); writeDone(Array.from({ length: mapAt + 1 }, (_, k) => k)); } showMap(); }
else begin();
async function begin() { played = readDone();
  if (QS.get('open') === 'replay' && m.everComplete()) { nightMap(); if (!await replay()) choices(); return; }
  if (QS.get('open') === 'create' && m.everComplete()) { setScene(empty); await studio(); choices(); return; }   // "Continue Creating" in the Explorer Passport
  // a device that finished the game before the rewards were built (section 6.3): the reveal by itself, or the ending from its beginning
  if (has(6) && (!m.rewards() || (endingWaits('surp') && !m.stage()))) { m.complete(DISCOVERIES); await showReveal(); choices(); return; }
  if (has(5) && !has(6) && !m.isComplete()) m.complete(DISCOVERIES);
  if (endingWaits('surp')) { setScene(empty); ending(); return; }
  if (m.everComplete() && (m.isComplete() || (!played.length && !m.briefed()))) { choices(); return; }
  if (has(0)) { showMap(); return; }
  setScene(empty); if (!played.length && !m.briefed()) { app.classList.add('night'); await offerStartHere({ name: W.title, then: location.href }); }   // the house map's buttons and list stay out of sight behind the offer
  open(0, m.everComplete() ? 'journey=off' : ''); }
start();
