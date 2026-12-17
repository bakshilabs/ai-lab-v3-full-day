// Rocket Base, the whole game (DIRECTION.md sections 5 to 10, BUILDER-RULES.md section 11, docs/redesign/GAMES-7-12-UPDATE.md). Its home is the
// base map: the shared base (../base/) seen from a high corner in the south-west, looking north-east across the launch lawn and the hall to the pad and
// the sea, at the light of how far the child has got, with a signboard at each level's own place and the marks of the child's work on the base. The
// child clicks a signboard to play a level, comes back to the map when it ends, and the camera glides to that level's place while its mark appears.
// Every level is opened from its own folder in a frame that fills the page, as it is. Where the direction is silent this page follows the joined game
// of Smart Port, and every such choice is written in ../QUESTIONS.md ("The joined game"). There is no score, no stars, no timer and no way to fail.
//
// What is remembered: the levels write the record rocketbase.v1 (../base/record.js); this page keeps its own list of finished steps under
// rocketbase.game.v1 as { done: [...] } (DIRECTION.md section 8; ../../world/state.js reads it). The discoveries are kept by ../../discovery/.
// A new game (no step finished) opens the opening at its title screen, which leads through the world map and the ride; a game part-way through opens
// on the base map. The closing's last press goes to the world map screen.
// Every sentence a child reads here comes from ../WORDS-WRITTEN.md (W158 to W170) or the levels' own words; the few that no document gives are
// borrowed from the other games and listed in NEW-WORDS.md.
//   ?step=N   opens level N inside the game with the ready-made record of the levels before it (for checking)
//   ?map=N    shows the map as when levels 0 to N are done, with the ready-made record (add &keep to keep the device's record)
import { $, btn, ui, esc, setPlace } from '../../level-kit/shell.js';
import { THREE, setScene, start, QS, cam, view, canvas, tw, ease, fit, newScene, plate } from '../../level-kit/stage.js';
import { chime } from '../../level-kit/sound.js';
import { playPiece, stop as stopMusic, isOn as musicOn, setOn as setMusic, hush, playing as musicNow } from '../../game/music.js';
import { watchPressable, cornerButton } from '../../pressable/pressable.js';
import { discoveries } from '../../discovery/discovery.js';
import { forget } from '../../instruct/instruct.js';
import { DISCOVERIES } from '../base/discoveries.js';
import { buildBase, CAMERAS } from '../base/base.js';
import { SIGNS, LEVEL_NAMES, PLACES, FLAGS, ROCKET_AT, cx, cz } from '../base/layout.js';
import * as REC from '../base/record.js';
import { lines as cardLines } from '../base/evidence.js';
import { alive } from '../base/alive.js';
import { sfx, loop } from '../base/base-sound.js';

// ---- music (DIRECTION.md section 10) -------------------------------------------------------------------------------------------------------------
// The owner has not chosen music for Rocket Base. Until the owner does, the game plays the pieces the owner chose for Eco Town, through the same
// player as the other games (../../game/music.js), where the direction places them:
//   the base map and the opening                            Flowerbed Fields       0.14
//   Shake Test, Abort Drill and the closing                 Summer Sunday, quietly 0.10
//   Navigation Malfunction                                  8 bit music on medium  0.08
//   Engine Fire and T-Minus 60                              no music, only the levels' own ambience and sound
export const MUSIC = {
  map: { piece: 'flowerbed-fields', vol: 0.14 },
  levels: [{ piece: 'flowerbed-fields', vol: 0.14 }, null, { piece: 'summer-sunday', vol: 0.1 }, { piece: 'eight-bit-medium', vol: 0.08 },
    { piece: 'summer-sunday', vol: 0.1 }, null, { piece: 'summer-sunday', vol: 0.1 }],
};

// ---- the levels (DIRECTION.md section 7) ---------------------------------------------------------------------------------------------------------
// sign: the signboard's name in layout.js SIGNS; part: the name a level sends with its messages; needs: the levels that open it.
export const LEVELS = [
  { id: '0-opening', part: 'opening', sign: 'opening', needs: [], replay: 'at=paint' },
  { id: '1-engine-fire', part: 'engine', sign: 'engine', needs: [0] },
  { id: '2-shake-test', part: 'shake', sign: 'shake', needs: [1] },
  { id: '3-navigation-malfunction', part: 'nav', sign: 'nav', needs: [1] },
  { id: '4-abort-drill', part: 'abort', sign: 'abort', needs: [2, 3] },
  { id: '5-t-minus-60', part: 'count', sign: 'count', needs: [4] },
  { id: '6-closing', part: 'closing', sign: 'closing', needs: [5] },
];
const N = LEVELS.length, page = (i) => `../levels/${LEVELS[i].id}/index.html`, byPart = (part) => LEVELS.findIndex((L) => L.part === part);
const WORLD = '../../world/index.html?from=rock';
const GAME_KEY = 'rocketbase.game.v1', RIDE_KEY = 'rocketbase.ride.seen';
// the light of the map follows how many levels are done, from the afternoon of day one to the sunrise of day three (section 7): each count of finished
// levels takes the hour of the level that comes next (QUESTIONS.md, "The joined game")
const HOURS = [16, 16, 19.67, 9, 12.5, 17, 6.58, 6.58];   // (proud test, round 1, item M3) after T-Minus 60 the map is at sunrise, not night

// the words: W158 to W170 of ../WORDS-WRITTEN.md and the levels' own; the rest is borrowed from the other games and listed in NEW-WORDS.md
const W = {
  title: 'Rocket Base', toMap: 'The base map', world: 'World map',                                                                   // W170; NEW-WORDS.md
  reset: 'Start a new game', resetAsk: 'Start again from the beginning?', resetYes: 'Yes, start a new game', resetNo: 'No, keep my game',   // NEW-WORDS.md
  musicOn: 'Music on', musicOff: 'Music off',                                                                                         // NEW-WORDS.md
  states: ['Welcome to the base. The first test is at the bunker on the cliff, where Gus is waiting.',                               // W158
    'The engine is tested. Two tests are open now, and you can choose which to do first.',                                              // W159
    'One of the two tests is done. The other is still waiting for you.',                                                                // W160
    'Both tests are done, and Kestrel is rolling out to the pad. The emergency drill is next.',                                         // W161
    'The four tests are done. Launch morning is next.',                                                                                  // W162
    'Kestrel has flown, and the team is up on the roof.',                                                                                // W163
    'Every part is finished. You can play any of them again.'],                                                                          // W164
  locked: { 2: 'The engine test comes first.', 3: 'The engine test comes first.', 4: 'The shake test and the navigation test both come first.',   // W165, W166
    5: 'The emergency drill comes first.', 6: 'Launch morning comes first.', 1: 'The engine test comes first.' },                        // W167, W168; 1: NEW-WORDS.md
  paint: 'Change Kestrel’s colour and patch',                                                                                        // W169
  clock: 'Launch in 2 days', liftOff: 'Lift-off',                                                                                     // the opening's lawn clock; T-Minus 60's brief
};
const NAME = (i) => (i === 0 ? W.paint : LEVEL_NAMES[i]);

// ---- what is remembered ------------------------------------------------------------------------------------------------------------------------
const isObj = (o) => o && typeof o === 'object' && !Array.isArray(o);
const readDone = () => { try { const v = JSON.parse(localStorage.getItem(GAME_KEY) || 'null'); const d = Array.isArray(v) ? v : isObj(v) && Array.isArray(v.done) ? v.done : [];
  return [...new Set(d.filter((i) => Number.isInteger(i) && i >= 0 && i < N))].sort((a, b) => a - b); } catch (e) { return []; } };
const writeDone = (d) => { try { if (d) localStorage.setItem(GAME_KEY, JSON.stringify({ done: d })); else localStorage.removeItem(GAME_KEY); } catch (e) { /* the levels still play */ } };
let played = readDone();
const has = (i, list = played) => list.includes(i);
const isOpen = (i, list = played) => LEVELS[i].needs.every((k) => list.includes(k));
const openNotPlayed = (list = played) => LEVELS.map((L, i) => i).filter((i) => i > 0 && isOpen(i, list) && !list.includes(i));
// the one next press: the signboard of the first level that is open and not yet played (section 7)
const nextOne = (list = played) => { const o = openNotPlayed(list); return o.length ? o[0] : -1; };

// ---- what Florence says on the map, made from the same list as the picture -------------------------------------------------------------------------
function florence(list) { const h = (i) => list.includes(i);
  if (h(6)) return W.states[6]; if (h(5)) return W.states[5]; if (h(4)) return W.states[4];
  if (h(2) && h(3)) return W.states[3]; if (h(2) || h(3)) return W.states[2]; if (h(1)) return W.states[1]; return W.states[0]; }
const whyLocked = (i) => W.locked[i] || W.locked[2];

let ambH = null, map = null, busy = false, guardUntil = 0, sayTimer = 0, wallOpen = false, mapToken = 0;
let playing = -1, frame = null, ended = -1, watcher = 0;

// ---- the page ------------------------------------------------------------------------------------------------------------------------------
setPlace({ number: 12, town: W.title, level: '', label: '' });
document.body.insertAdjacentHTML('beforeend', '<div class="play ui" id="play" hidden><div id="hold"></div></div>');
$('view').insertAdjacentHTML('beforeend', `<div class="ask" id="ask" hidden><p>${esc(W.resetAsk)}</p><div class="row"></div></div><div class="wall" id="wall" hidden></div>`);
const app = document.querySelector('.app');
const musicBtn = btn(musicOn() ? W.musicOn : W.musicOff, 'quiet', () => { setMusic(!musicOn()); musicBtn.textContent = musicOn() ? W.musicOn : W.musicOff; music(); });
const mapButtons = document.createElement('div'); mapButtons.className = 'corner'; mapButtons.id = 'corner';
const resetBtn = btn(W.reset, 'quiet', () => askReset());
mapButtons.append(resetBtn, musicBtn);
$('view').append(mapButtons);
// the discovery book: "My discoveries" stands first in the row at the top right (BUILDER-RULES.md section 11, duty 4)
const disc = discoveries(DISCOVERIES, { map: mapButtons, button: (label, kind, onClick) => btn(label, kind === 'sun' ? 'sun' : 'quiet', onClick), names: LEVEL_NAMES, finished: () => played.includes(6) });
{ const mine = [...mapButtons.children].find((b) => b !== resetBtn && b !== musicBtn); if (mine) mapButtons.prepend(mine); }
// "Start a new game" shows only when there is something to start again (DIRECTION.md section 7)
const showReset = () => { resetBtn.hidden = !played.length; };
// the round globe button at the top left of the map goes to the world map screen; over a level the round map button goes back to the base map
cornerButton({ into: $('view'), icon: 'world', says: W.world, label: W.world, buttonClass: 'btn sun', map: () => { if (busy || performance.now() < guardUntil) return; location.href = WORLD; } });
cornerButton({ into: $('play'), buttonClass: 'btn sun', label: W.toMap, says: W.toMap, map: () => leave() });
// what can be pressed on the map: the signboards that can be played, the small buttons and the answers of "Start again?"; the one next press is the
// signboard of the first level open and not yet played
const boardOff = (el) => el.classList.contains('away') || busy || !$('ask').hidden || wallOpen;
watchPressable({ press: '.plate.rbs.open, .plate.rbs.played, #ask .btn, #corner .btn', next: '.plate.rbs.rb-next', sparkles: false,
  off: (el) => (el.matches('.plate') && boardOff(el)) || (!!el.closest('#corner') && (busy || wallOpen)) });

// ---- the base map scene ----------------------------------------------------------------------------------------------------------------------------
// The base's postcard camera of the map (CAMERAS.map, 150 units away) drew every signboard in one heap over the hall (run m1), so the joined game comes
// nearer and looks down more steeply from the same south-west corner, where the signboards stand apart (run m3; QUESTIONS.md, "The joined game").
// (proud test, round 1, item M1) a lower view from the south-west with the sea horizon was tried (pictures r1-map-1 and r1-map-2), but from there
// the signboards stand in one heap over the hall (item M2); which of the two to give up is a decision of direction (QUESTIONS.md), so this stays
// (proud test, round 2, item 5) the base map is seen from the south, at the angle of the roll-out picture
const MAPCAM = { eye: [-4, 36, 84], at: [-4, 10, 0], fov: 36 }; void CAMERAS;
// each signboard's plate stands at a fixed small distance from the top of its board in the picture, in pixels to the plate's middle (right, up);
// where it is more than 30 pixels away a thin dark line joins the two
const PLATE_OFF = { engine: [0, 23], shake: [22, 23], abort: [30, 24], closing: [-15, -22], opening: [-79, -15], nav: [38, 13], count: [0, 15] };
{ const v = (QS.get('plates') || '').split(';'); for (const q of v) { const [k, x, y] = q.split(','); if (PLATE_OFF[k] && Number.isFinite(+x) && Number.isFinite(+y)) PLATE_OFF[k] = [+x, +y]; } }
// ?cam=ex,ey,ez,ax,ay,az,fov tries another map camera (for checking only)
{ const v = (QS.get('cam') || '').split(',').map(Number); if (v.length >= 6 && v.every(Number.isFinite)) Object.assign(MAPCAM, { eye: v.slice(0, 3), at: v.slice(3, 6), fov: v[6] || MAPCAM.fov }); }
function makeMap(rec, list) {
  const hour = HOURS[Math.max(0, Math.min(HOURS.length - 1, list.length))];
  const s = newScene(80); const h = (i) => list.includes(i);
  const patch = h(0) && rec.patch ? rec.patch : null;
  const dark = hour < 6.4 || hour > 19;
  const B = buildBase(s, { hour, rocket: 'hall', colour: patch ? patch.colour : null, patch: patch ? patch.patch : null, haze: 0.55, centre: [0, 0], shadowHalf: 75, people: [], floods: dark ? 0.12 : 0 });
  B.setTime(hour);
  // (proud test, round 1, item M3) at dusk and before dawn the map stays blue and readable: more light from the sky, so that the grass reads grey-green
  // and the buildings pale, and the pad's lamps dimmed so that none makes a white patch. Only the map's own scene is changed; the levels are not.
  if (dark) { s.hemi.intensity = Math.max(s.hemi.intensity, 1.9); if (B.moon) B.moon.intensity = Math.max(B.moon.intensity, 0.9);
    for (const q of B.lampMeshes || []) q.m.material.color.multiplyScalar(0.35); }
  Object.assign(s, { eye: [...MAPCAM.eye], at: [...MAPCAM.at], fov: MAPCAM.fov, still: false, bloom: dark ? 0.25 : 0.5 });
  s.camera = (camera) => { camera.position.set(...s.eye); camera.up.set(0, 1, 0); camera.lookAt(...s.at); camera.fov = s.fov; camera.clearViewOffset(); };
  B.addSigns();
  const Mp = { s, B, hour, boards: [], wallHit: null };
  applyMarks(Mp, rec, list);
  // a signboard's face as a plate over its posts
  for (let i = 0; i < N; i++) { const L = LEVELS[i], sg = B.signs[L.sign]; if (!sg) continue;
    const p = plate(s, '', [sg.top[0], sg.top[1], sg.top[2]], 'rbs'); const [dx, dy] = PLATE_OFF[L.sign] || [0, 23];
    p.el.style.setProperty('--dx', `${dx}px`); p.el.style.setProperty('--dy', `${dy}px`);
    let line = null; const dist = Math.hypot(dx, dy); if (dist > 30) { line = plate(s, '', [sg.top[0], sg.top[1], sg.top[2]], 'rbl'); line.el.setAttribute('aria-hidden', 'true'); line.el.style.width = `${dist}px`; line.el.style.transform = `translateY(-50%) rotate(${Math.atan2(-dy, dx)}rad)`; }
    p.el.addEventListener('click', () => clickBoard(i)); p.el.addEventListener('pointerenter', () => { if (!p.el.classList.contains('away')) sfx('beep'); });
    Mp.boards.push({ i, p, sg, key: '', line }); }
  // the window of Launch Control opens the Evidence Wall (section 7): an unseen box over the building, which the pointer can reach
  const c = PLACES.control, hb = new THREE.Mesh(new THREE.BoxGeometry(c.w * 0.9, 7.5, c.d * 0.9), new THREE.MeshBasicMaterial({ visible: false }));
  hb.position.set(c.x, 3.75, c.z); s.g.add(hb); Mp.wallHit = hb;
  const me = ++mapToken;
  Mp.life = alive(B, { camera: cam, canvas, busy: () => me !== mapToken || busy || playing >= 0 || wallOpen });
  s.tick = (t, dt) => { B.tick(t, dt); Mp.life.tick(dt || 0.016); };
  return Mp; }

// ---- the marks of the child's work (DIRECTION.md section 5 and each brief's "On the base map"). Every mark is made from the record every time the
// map is shown, and always shows each level's newest result. ------------------------------------------------------------------------------------------
function applyMarks(Mp, rec, list, o = {}) { const { B } = Mp, h = (i) => list.includes(i) && !(o.without === i);
  const patch = h(0) && rec.patch ? rec.patch : null;
  if (patch) { B.setColour(patch.colour); B.setPatch(patch.patch); }
  // the five flags: the opening raises the first, then Engine Fire, Shake Test, Navigation Malfunction and Abort Drill one each
  B.setFlags([0, 1, 2, 3, 4].filter((k) => h(k)).length, patch ? patch.colour : null);
  // the badges painted on Kestrel by the four tests, and the braces of Shake Test
  try { B.rocket.setBadges([1, 2, 3, 4].filter((k) => h(k)).length); } catch (e) { /* no badges */ }
  const braces = h(2) && rec.shake && Array.isArray(rec.shake.braces) ? rec.shake.braces : [];
  try { for (const b of ['antennaDish', 'hatch', 'cameraPod', 'cableBundle', 'solarHinge', 'pipeBracket', 'boltRing', 'fin']) B.rocket.setBrace(b, braces.includes(b)); } catch (e) { /* no braces */ }
  try { B.rocket.setTower(h(4)); } catch (e) { /* no tower */ }
  B.setMarks({ engine: h(1), parachute: h(4), deckchairs: h(4), domeScreen: h(3) });
  // where Kestrel stands: in the hall; on the pad once Shake Test and Navigation Malfunction are both done; flown after T-Minus 60
  B.setRocket(h(5) ? 'flown' : h(2) && h(3) ? 'pad' : 'hall'); B.setTrail(h(5));
  // the lawn clock: the time until launch after the opening, and "Lift-off" with its time after T-Minus 60
  try { const on = h(0); B.lawnClockGroup.visible = on; B.lawnClock.root.visible = on;
    if (on) B.lawnClock.set(h(5) ? [W.liftOff + (rec.count && rec.count.launched && rec.count.launched.time ? ` ${rec.count.launched.time}` : '')] : [W.clock]); } catch (e) { /* no clock */ }
  // the people of the base going about their work, small, and the cat by the flags
  if (!Mp.folk) { Mp.folk = true;
    const spots = { imani: [FLAGS[2][0] + 1.5, FLAGS[2][1] + 3.5, 0.4], gus: [cx(3) + 1, cz(2) + 4, 2.2], priya: [cx(4) + 4, cz(6) + 3, -1.2], zara: [cx(7) - 1, cz(9) - 3, 1], tomas: [cx(7) + 1, cz(9) - 3.4, -2.2], wen: [cx(12) - 1, cz(8) + 2, 0.8] };
    for (const [n, [x, z, f]] of Object.entries(spots)) { try { const p = B.person(n); p.at(x, 0, z).face(f); } catch (e) { /* that person is not drawn */ } }
    if (B.cat) { B.cat.root.visible = true; B.cat.root.position.set(FLAGS[0][0] + 0.8, 0, FLAGS[0][1] + 0.6); } } }

// ---- the signboards: their state ------------------------------------------------------------------------------------------------------------
function styleBoards(Mp) { const nx = nextOne();
  for (const b of Mp.boards) { const i = b.i, st = has(i) ? 'played' : isOpen(i) ? 'open' : 'locked', key = `${st}${i === nx ? '-next' : ''}${busy ? '-away' : ''}`;
    // the launch lawn's signboard shows only once the opening has been played (section 7)
    const show = i > 0 || has(0); b.p.hide = !show; b.sg.root.visible = show; if (b.line) { b.line.hide = !show; b.line.el.classList.toggle('away', !!busy); }
    if (b.key === key) continue; b.key = key;
    b.p.el.className = `plate rbs ${st}${i === nx ? ' rb-next' : ''}${busy ? ' away' : ''}${i === 0 ? ' op' : ''}`;
    b.p.el.innerHTML = `<span class="nm">${esc(NAME(i))}</span>${st === 'played' && i > 0 ? '<i class="tick" aria-hidden="true"></i>' : ''}`;
    try { b.sg.set(st === 'locked' ? 'closed' : 'open'); } catch (e) { /* the face stays */ }
    b.p.el.setAttribute('aria-label', NAME(i)); b.p.el.setAttribute('role', st === 'locked' ? 'img' : 'button'); } }
function showBoards(on) { if (!map) return; for (const b of map.boards) { b.p.el.classList.toggle('away', !on); if (b.line) b.line.el.classList.toggle('away', !on); } }

// ---- showing the map, and coming back from a level -------------------------------------------------------------------------------------------------
function say(text, hold = 0) { clearTimeout(sayTimer); ui({ step: '', say: [text], tray: [], over: '' });
  if (hold) sayTimer = setTimeout(() => { if (playing < 0 && !busy) ui({ step: '', say: [florence(played)], tray: [], over: '' }); }, hold); }
function showMap(from = -1) {
  const rec = REC.record(); played = readDone();
  app.classList.remove('asleep'); $('play').hidden = true; $('hold').replaceChildren();
  if (map && map.life) map.life.stop();
  map = makeMap(rec, played); setScene(map.s);
  styleBoards(map); say(florence(played)); showReset();
  try { if (ambH) ambH.stop(); ambH = loop('sea'); ambH.level(0.08, 1.5); } catch (e) { /* no sound */ }
  if (from >= 0 && from < N) glideTo(from, rec); else finishShow(); }
// the camera glides for about three seconds to the level's place while its mark appears, and then glides back; nothing can be clicked meanwhile
const lerpN = (a, b, k) => a + (b - a) * k, mixV = (a, b, k) => a.map((v, j) => lerpN(v, b[j], k));
function glide(to, sec) { const s = map.s, from = { eye: [...s.eye], at: [...s.at], fov: s.fov };
  return tw(sec, (k) => { const e = ease(k); s.eye = mixV(from.eye, to.eye, e); s.at = mixV(from.at, to.at, e); s.fov = lerpN(from.fov, to.fov, e); fit(); }); }
const wait = (sec) => tw(sec, () => {});
let glides = 0;
async function glideTo(i, rec) { busy = true; document.body.classList.add('rb-gliding'); showBoards(false); const me = ++glides, T0 = performance.now(), sg = map.boards.find((b) => b.i === i);
  // Kestrel rolls out to the pad when the second of Shake Test and Navigation Malfunction comes back; otherwise the glide goes to the level's signboard
  const rolls = (i === 2 || i === 3) && has(2) && has(3);
  const tgt = rolls ? [cx(7), 4, cz(5)] : sg ? [sg.sg.top[0], sg.sg.top[1], sg.sg.top[2]] : [...MAPCAM.at];
  const dir = [MAPCAM.eye[0] - MAPCAM.at[0], MAPCAM.eye[1] - MAPCAM.at[1], MAPCAM.eye[2] - MAPCAM.at[2]], len = Math.hypot(...dir), k = (rolls ? 70 : 48) / len;
  applyMarks(map, rec, played, { without: i });
  // (proud test, round 1, item M6) after Engine Fire the camera comes from the north-east, over the cliff, so that it never ends inside the hall's walls
  // (the flame badge faces the hall's south wall and cannot be seen from outside; QUESTIONS.md); after T-Minus 60 it looks at the empty, scorched pad
  // and the trail in the dawn sky; the roll-out is watched from the south, where the crawler way is not behind the hall
  const to = rolls ? { ...GLIDE_TO.roll, fov: MAPCAM.fov } : GLIDE_TO[i] ? { ...GLIDE_TO[i], fov: MAPCAM.fov } : { eye: [tgt[0] + dir[0] * k, tgt[1] + dir[1] * k, tgt[2] + dir[2] * k], at: tgt, fov: MAPCAM.fov };
  await glide(to, 1.1); if (me !== glides) return;
  // (item M6) the roll-out: the crawler carries Kestrel out of the hall's door and along the crawler way to the pad, for about four and a half seconds
  if (rolls) { await rollOut(); if (me !== glides) return; }
  chime(); applyMarks(map, rec, played); await wait(0.8); if (me !== glides) return;
  window.game.halfway = true; await holdForPicture(); window.game.halfway = false;
  await wait(0.2); if (me !== glides) return;
  await glide({ eye: [...MAPCAM.eye], at: [...MAPCAM.at], fov: MAPCAM.fov }, 1.1); if (me !== glides) return;
  window.game.lastGlide = (performance.now() - T0) / 1000; finishShow(); }
const GLIDE_TO = { 1: { eye: [-30, 7, 31], at: [-30, 6, 13.4] },   // (round 2, item 5) after Engine Fire: north across the lawn to the five flagpoles
  roll: { eye: [-3, 30, 55], at: [-3, 8, -3] }, 5: { eye: [10, 30, 50], at: [ROCKET_AT.pad[0], 14, ROCKET_AT.pad[1]] } };
// ?rollat=0.5 stops the roll-out at that part of the way, for checking its pictures only
const ROLL_AT = QS.has('rollat') ? Math.max(0, Math.min(1, +QS.get('rollat'))) : -1;
function rollOut() { const B = map.B, R = B.rocket.root, C = B.crawler.root, a = ROCKET_AT.hall, b = ROCKET_AT.pad; R.visible = true; C.rotation.y = 0;
  const put = (k) => { const e = ease(k), x = a[0] + (b[0] - a[0]) * e, z = a[1] + (b[1] - a[1]) * e; C.position.set(x, 0, z); R.position.set(x, 3.0 + 0.8 * Math.max(0, (e - 0.9) / 0.1), z); window.game.roll = k; };
  put(0); if (ROLL_AT >= 0) return tw(4.5 * Math.max(0.01, ROLL_AT), (k) => put(k * ROLL_AT)).then(() => new Promise(() => {}));
  // then the crawler backs away from under the rocket to its place on the crawler way
  return tw(4.5, put).then(() => { R.position.set(b[0], 3.8, b[1]); return tw(1.2, (k) => { const e = ease(k); C.position.set(b[0] + (cx(7) + 1 - b[0]) * e, 0, b[1] + (cz(5) + 0.5 - b[1]) * e); }); }); }
const holdForPicture = () => new Promise((go) => { if (!window.game.hold) return go(); const w = () => { if (!window.game.hold) go(); else setTimeout(w, 100); }; w(); });
function finishShow() { busy = false; document.body.classList.remove('rb-gliding'); if (!map) return;
  for (const b of map.boards) b.key = ''; styleBoards(map); showBoards(true); say(florence(played)); showReset();
  guardUntil = performance.now() + 600; window.game.mapShown++; music(); disc.refresh(); }

// ---- the Evidence Wall: one click on Launch Control opens the child's own cards; the next click anywhere closes them (section 7) -----------------------
const ray = new THREE.Raycaster(), ptr = new THREE.Vector2();
function openWall() { const rec = REC.record(), L = (() => { try { return cardLines(rec, (rec.count && rec.count.fixes) || []); } catch (e) { return {}; } })();
  const done = [[1, 'engine'], [2, 'shake'], [3, 'nav'], [4, 'abort']].filter(([i]) => has(i));
  if (!done.length) return false;
  $('wall').innerHTML = done.map(([i, k], j) => `<div class="card" style="--tilt:${[-1.2, 0.8, -0.6, 1.1][j]}deg"><h3>${esc(LEVEL_NAMES[i])}</h3>${[].concat(L[k] || []).map((t) => `<p>${esc(t)}</p>`).join('')}</div>`).join('');
  $('wall').hidden = false; wallOpen = true; showBoards(false); sfx('slide'); window.game.looked++; return true; }
function closeWall() { $('wall').hidden = true; wallOpen = false; showBoards(true); }
view.addEventListener('click', (e) => { if (!map || playing >= 0 || busy || performance.now() < guardUntil) return;
  if (wallOpen) { closeWall(); return; }
  if (e.target.closest && e.target.closest('button, .plate, [data-press], .ask, .disc-book, .disc-shade, .disc-shade-card')) return;
  const r = canvas.getBoundingClientRect(); ptr.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1); ray.setFromCamera(ptr, cam);
  if (map.wallHit && ray.intersectObject(map.wallHit, false)[0]) openWall(); });

// ---- "Start a new game" (DIRECTION.md section 7) ---------------------------------------------------------------------------------------------------
function askReset() { if (busy) return; const a = $('ask'); a.hidden = false; a.querySelector('.row').replaceChildren(btn(W.resetYes, 'sun', newGame), btn(W.resetNo, 'sun', () => { a.hidden = true; })); }
function newGame() { $('ask').hidden = true; played = []; writeDone(null); REC.clear(); disc.reset();
  try { for (let k = localStorage.length - 1; k >= 0; k--) { const n = localStorage.key(k); if (n && n.startsWith('instruct:seen:rocketbase.')) forget(n.slice('instruct:seen:'.length)); } localStorage.removeItem(RIDE_KEY); } catch (e) { /* nothing more to forget */ }
  open(0, '', true); }

// ---- clicking a signboard ----------------------------------------------------------------------------------------------------------------------
const counts = { decisions: 0, boards: 0 };
function clickBoard(i) { if (playing >= 0 || busy || wallOpen || performance.now() < guardUntil || !map) return; const b = map.boards.find((x) => x.i === i); counts.boards++;
  if (!isOpen(i) && !has(i)) { sfx('sign'); b.p.el.classList.remove('rock'); void b.p.el.offsetWidth; b.p.el.classList.add('rock'); say(whyLocked(i), 3500); return; }
  counts.decisions++; sfx('note'); busy = true; showBoards(false);
  setTimeout(() => { busy = false; open(i, i === 0 ? LEVELS[0].replay : ''); }, 350); }

// ---- playing a level ------------------------------------------------------------------------------------------------------------------------
// The level's own page in a frame that fills the page. Levels 0 to 5 get "?next=" with the words of the round map button (W170) for their last
// button; the closing keeps its own, "Finish", which goes to the world map. extra is a piece of the level's own address. whole: the opening of a new
// game, with its title screen, world map and ride, and no round map button until the base appears.
function open(i, extra = '', whole = false) { playing = i; ended = -1; try { if (ambH) ambH.stop(); ambH = null; } catch (e) { /* no sound */ }
  if (map && map.life) map.life.stop(); map = null; mapToken++; closeWall();
  const q = new URLSearchParams(); if (i >= 0 && i <= 5) q.set('next', W.toMap); for (const k of ['speed', 'fx', 'disc']) if (QS.has(k)) q.set(k, QS.get(k));
  frame = document.createElement('iframe'); frame.title = NAME(i); const f = frame; f.addEventListener('load', () => hearPress(f));
  const qs = [q.toString(), extra].filter(Boolean).join('&'); frame.src = `${page(i)}${qs ? `?${qs}` : ''}`; $('hold').replaceChildren(frame);
  $('play').classList.toggle('whole', whole); $('play').hidden = false; app.classList.add('asleep'); setScene(empty); music();
  clearInterval(watcher); watcher = setInterval(watch, 250); }
// while the opening shows its title screen, the world map or the ride, the page has no controls; the round map button comes when the base appears
function watch() { if (playing !== 0 || !frame) return; try { const w = frame.contentWindow.base, ph = w && w.phase, st = w && w.step;
  $('play').classList.toggle('whole', !ph || ['boot', 'map', 'ride', 'land'].includes(ph) || ['title', 'map', 'ride'].includes(st)); } catch (e) { /* not yet loaded */ } }
function levelEnded(i) { if (i < 0) return; ended = i; const d = readDone(); if (!d.includes(i)) writeDone([...d, i].sort((a, b) => a - b)); played = readDone(); }
// back to the base map: the frame is taken away, and the map shows what the level added
function leave() { if (playing < 0) return; const was = playing; playing = -1; clearInterval(watcher); frame = null; showMap(ended === was ? was : -1); music(); }
addEventListener('message', (e) => { if (!frame || e.source !== frame.contentWindow || !isObj(e.data) || !e.data.rocketBase) return;
  const i = byPart(e.data.part); if (i !== playing) return; const what = e.data.rocketBase;
  if (what === 'end') levelEnded(i);
  else if (what === 'next') { levelEnded(i); if (i === 6) { window.game.toWorld = true; if (!QS.has('stay')) location.href = WORLD; return; } leave(); } });
// an empty scene that costs nothing to draw, behind a level while it is played
const empty = (() => { const s = newScene(10, {}); Object.assign(s, { eye: [0, 3, 10], at: [0, 3, 0], fov: 40, still: true }); return s; })();

// ---- music ------------------------------------------------------------------------------------------------------------------------------------------
let heard = false;
const tune = () => (playing < 0 ? MUSIC.map : MUSIC.levels[playing]);
function music() { if (!heard) return; const m = tune(); if (m) playPiece(m.piece, m.vol); else stopMusic(); }
const first = () => { if (heard) return; heard = true; setTimeout(music, 50); };
addEventListener('pointerdown', first, true);
function hearPress(f) { try { f.contentWindow.addEventListener('pointerdown', first, true); } catch (e) { /* the music starts on the next press on the map */ } }
document.addEventListener('visibilitychange', () => hush(document.hidden));

// ---- what the play script reads ---------------------------------------------------------------------------------------------------------------------
const rectMid = (el) => { if (!el || !el.offsetParent) return null; const q = el.getBoundingClientRect(); if (!q.width) return null; return [Math.round(q.left + q.width / 2), Math.round(q.top + q.height / 2)]; };
// a point on Launch Control where a click really reaches it: inside the picture, and not under a signboard, a button or Florence's band
function wallAt() { if (!map || !map.wallHit) return null; const bb = new THREE.Box3().setFromObject(map.wallHit), r = canvas.getBoundingClientRect(), L = (a, b2, k) => a + (b2 - a) * k;
  for (const fy of [0.6, 0.8, 0.4]) for (const fx of [0.5, 0.3, 0.7]) for (const fz of [0.5, 0.2, 0.8]) {
    const v = new THREE.Vector3(L(bb.min.x, bb.max.x, fx), L(bb.min.y, bb.max.y, fy), L(bb.min.z, bb.max.z, fz)).project(cam), px = r.left + (v.x + 1) / 2 * r.width, py = r.top + (1 - v.y) / 2 * r.height;
    if (!(px > r.left + 8 && px < r.right - 8 && py > r.top + 8 && py < r.bottom - 8)) continue;
    const el = document.elementFromPoint(px, py); if (!el || !view.contains(el) || (el.closest && el.closest('button, .plate, [data-press], .ask, #corner, .band'))) continue;
    ptr.set(((px - r.left) / r.width) * 2 - 1, -((py - r.top) / r.height) * 2 + 1); ray.setFromCamera(ptr, cam); if (!ray.intersectObject(map.wallHit, false)[0]) continue;
    return [Math.round(px), Math.round(py)]; }
  return null; }
window.game = { LEVELS, counts, mapShown: 0, hold: false, halfway: false, lastGlide: 0, looked: 0, toWorld: false,
  record: () => { try { return localStorage.getItem(REC.KEY); } catch (e) { return 'cannot be read'; } },
  get played() { return [...played]; }, get playing() { return playing; }, get ended() { return ended; }, get busy() { return busy; }, get looking() { return wallOpen; },
  get hour() { return map ? map.hour : null; },
  say: () => ($('say') ? $('say').innerText.replace(/\s+/g, ' ').trim() : ''),
  boardState: () => (map ? LEVELS.map((L, i) => { const b = map.boards.find((x) => x.i === i); return b ? b.p.el.className.replace('plate rbs ', '') : 'none'; }) : []),
  marks: () => { if (!map) return null; const B = map.B; return { rocket: B.rocketAt, flags: B.flags.filter((f) => f.up).length, trail: B.trail.visible, colour: (REC.record().patch || {}).colour || null }; },
  targets: () => { const t = {}; if (map && playing < 0) for (const b of map.boards) t[`board${b.i}`] = rectMid(b.p.el);
    for (const b of document.querySelectorAll('#play .press-corner-btn')) { const m = rectMid(b); if (m) t.toMap = m; }
    for (const b of document.querySelectorAll('.view .press-corner-btn')) { const m = rectMid(b); if (m) t.world = m; }
    for (const b of document.querySelectorAll('#corner .btn, #ask .btn')) { const k = b.textContent.trim(), m = rectMid(b); if (m || !t[k]) t[k] = m; }
    t.nextCount = document.querySelectorAll('[data-press="next"]').length;
    if (map && playing < 0 && !wallOpen) t.wall = wallAt();
    return t; },
  music: () => ({ heard, on: musicOn(), now: musicNow(), want: tune() }) };
if (QS.has('holdglide')) window.game.hold = true;   // ?holdglide keeps a return glide at its mark, for checking its picture only

// ---- the beginning -------------------------------------------------------------------------------------------------------------------------
// the ready-made record when levels 0 to n-1 are done (the briefs' sample paths), for ?map= and ?step=
const FIELDS = ['patch', 'engine', 'shake', 'nav', 'abort', 'count'];
function readyBefore(n) { REC.clear(); for (let k = 0; k < Math.min(n, FIELDS.length); k++) REC.save(FIELDS[k], REC.ready(FIELDS[k])); writeDone(Array.from({ length: n }, (_, k) => k)); }
const jump = QS.has('step') ? Math.floor(+QS.get('step')) : NaN, mapAt = QS.has('map') ? Math.floor(+QS.get('map')) : NaN;
if (jump >= 0 && jump < N) { readyBefore(jump); played = readDone(); setScene(empty); open(jump, QS.get('part') || '', jump === 0); }
else if (mapAt >= 0 && mapAt < N) { if (!QS.has('keep')) readyBefore(mapAt + 1); showMap(QS.has('glide') ? Math.floor(+QS.get('glide')) : -1); }   // ?glide=i plays the glide back from level i (for checking)
else { played = readDone(); if (!played.includes(0)) { setScene(empty); open(0, '', true); } else showMap(); }
start();
