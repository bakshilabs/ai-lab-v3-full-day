// Smart Port, the whole game (DIRECTION.md sections 5 to 10, BUILDER-RULES.md section 11, docs/redesign/GAMES-7-12-UPDATE.md). Its home is the
// port map: the shared port (../port/) from a high corner over the sea to the south-east, looking north-west across the breakwater, the ships, the
// cranes and the yard to the tower, at the light of how far the child has got, with an enamel berth board at each level's own place and the marks of
// the child's work in the port. The child clicks a board to play a level, comes back to the map when it ends, and the camera glides to that level's
// place while its mark appears. Every level is opened from its own folder in a frame that fills the page, as it is. Where the direction is silent this
// page follows the joined games of Power City and Impossible Inventions, and every such choice is written in ../QUESTIONS.md ("The joined game").
// There is no score, no money, no stars, no timer and no way to fail.
//
// What is remembered: the levels write the record smartport.v1 (../port/record.js); this page keeps its own list of finished steps under
// smartport.game.v1 as { done: [...] } (DIRECTION.md section 9; ../../world/state.js reads it). The discoveries are kept by ../../discovery/.
// A new game (no step finished) opens the opening at its title screen, which leads through the world map and the ride; a game part-way through opens
// on the port map. Port Rush is the final challenge: when it ends the attempt is complete, and the ending follows in the order that every mission shares
// (../../explorer/closing.js; PART-2-PLAN.md section 7): Port Builder, the creative play (levels/7-port-builder/; it is no level and has no board), the Mission Debrief, the three questions, the postcard and the badge over the sunset port map, and
// the farewell, whose last press goes to the world map screen. An ending that was left goes on from the part that was reached.
// Every sentence a child reads here comes from ../WORDS-WRITTEN.md or the levels' own words; the few that no document gives are borrowed from the
// other games and listed in NEW-WORDS.md.
//   ?step=N   opens level N inside the game with the ready-made record of the levels before it (for checking)
//   ?map=N    shows the map as when levels 0 to N are done, with the ready-made record (add &keep to keep the device's record)
import { playerReady } from '../../explorer/player.js';
import { mission } from '../../explorer/record.js';
import { closing, endingWaits } from '../../explorer/closing.js';
import { reveal, myDiscoveries, hasDiscoveries } from '../../explorer/reveal.js';
import { askReplay, finishedChoices } from '../../explorer/finished.js';
import { offerStartHere } from '../../explorer/start-here.js';
import { DISCOVERIES, REWARDS, KEYS, NAMES } from './rewards-data.js';
import { $, btn, ui, esc, setPlace } from '../../level-kit/shell.js';
import { THREE, setScene, start, QS, cam, view, canvas, tw, ease, project, fit, resize, newScene } from '../../level-kit/stage.js';
import { plate } from '../../level-kit/stage.js';
import { chime } from '../../level-kit/sound.js';
import { playPiece, stop as stopMusic, isOn as musicOn, setOn as setMusic, hush, playing as musicNow, stage, loudness, state as musicState } from '../../game/music.js';
import { bed } from '../../engage/sound.js';
import { breath } from '../../engage/breath.js';
import { watchPressable, cornerButton } from '../../pressable/pressable.js';
import { portScene, portCamera, buildPort } from '../port/port.js';
import { PLACES, CRANE_PLACES, BERTHS, PADS, TURNTABLE, QUAY_EDGE, SHIPS, TUBE, sq } from '../port/layout.js';
import { mat, box, cyl, group, hash } from '../port/mats.js';
import { agent } from '../port/agents.js';
import { person, cat, seal, gull } from '../port/folk.js';
import { container, ship, carrier } from '../port/boxes.js';
import * as record from '../port/record.js';
import { alive } from '../port/alive.js';
import { sound, ambience } from '../port/port-sound.js';

await playerReady;   // which child is playing in this browser is settled before any record is read
const m = mission('port');

// ---- music (DIRECTION.md section 10) -------------------------------------------------------------------------------------------------------------
// The owner has not chosen music for Smart Port. Until the owner does, the game plays the four pieces the owner chose for Eco Town, through the same
// player as the other games (../../game/music.js), where the direction places them:
//   the port map and the opening                      Flowerbed Fields       0.14
//   Agent Jobs                                        Summer Park            0.12
//   Container Sort, Crane Scheduler and the closing   Summer Sunday          0.12
//   Hand-off Debugger                                 no music, only the fog
//   Port Rush                                         8 bit music on medium  0.08 (a little quieter than the others)
export const MUSIC = {
  map: { piece: 'flowerbed-fields', vol: 0.14 },
  levels: [{ piece: 'flowerbed-fields', vol: 0.14 }, { piece: 'summer-park', vol: 0.12 }, { piece: 'summer-sunday', vol: 0.12 }, { piece: 'summer-sunday', vol: 0.12 },
    null, { piece: 'eight-bit-medium', vol: 0.08 }, { piece: 'summer-sunday', vol: 0.12 }],
};

// ---- the levels (DIRECTION.md section 7) ---------------------------------------------------------------------------------------------------------
// at: the foot of the board's posts [x, ground, z]; up: how high the board's face stands above it; needs: the levels that open it.
// Agent Jobs on Roll-call Square, Container Sort at the turntable, Crane Scheduler on the quay under crane B, Hand-off Debugger at Tally's hut, Port Rush
// at the top of the tower and the closing on the tower balcony; the opening, which the direction gives no board, at the water bus's stop on the quay,
// shown only once it has been played (QUESTIONS.md).
const TX = PLACES.tower.x, TZ = 12;
export const LEVELS = [
  { id: '0-opening', name: 'One machine, every job', no: '0', needs: [], at: [-21, 0, 15.6], up: 1.2, replay: 'at=ride' },   /* up 2.6 to 1.2 and Agent Jobs' 4.0 to 6.5: apart in the new view (PROUD-PLAN item 6) */
  { id: '1-agent-jobs', name: 'Agent Jobs', no: '1', needs: [0], at: [PLACES.rollCall.x + 1, 0, PLACES.rollCall.z - 1], up: 6.5 },
  { id: '2-container-sort', name: 'Container Sort', no: '2', needs: [1], at: [TURNTABLE.x + 9.2, 0, TURNTABLE.z - 1.5], up: 10 },   /* x + 4.2 to + 9.2 and up 7.2 to 10: clear of the other boards in the new view (PROUD-PLAN item 6) */
  { id: '3-crane-scheduler', name: 'Crane Scheduler', no: '3', needs: [1], at: [15.5, 0, 13], up: 3.0 },   /* stands on the quay in front of the quay shed (Crane Scheduler's camera is on its roof), so that it no longer lies over box 07 on pad 2 (PROUD-PLAN round 4 item 2; it was at -2.5, 0, 13.2); up 4.2 to 3.0 (PROUD-PLAN item 6) */
  { id: '4-hand-off-debugger', name: 'Hand-off Debugger', no: '4', needs: [2, 3], at: [PLACES.tallyHut.x + 14.0, 0, PLACES.tallyHut.z + 1.5], up: 10 },   /* x + 8 to + 14 and up 4.2 to 10: clear of the other boards in the new view (PROUD-PLAN item 6) */
  { id: '5-port-rush', name: 'Port Rush', no: '5', needs: [4], at: [TX + 3.4, 22, TZ - 3.0], up: 7.0 },   /* up 4.6 to 7.0, and Lights on the water's x - 1.0 to x - 3.0: apart in the new view (PROUD-PLAN item 6) */
  { id: '6-closing', name: 'Lights on the water', no: '6', needs: [5], at: [TX - 3.0, 22, TZ + 4.2], up: -1.4 },   /* up 0.6 to -1.4: on the balcony, below Port Rush's board (PROUD-PLAN item 6) */
];
// ?bd=i,x,y,z,up;i,x,y,z,up moves boards for a test picture (for checking only; PROUD-PLAN round 4)
for (const t of (QS.get('bd') || '').split(';')) { const v = t.split(',').map(Number); if (v.length === 5 && v.every(Number.isFinite) && LEVELS[v[0]]) Object.assign(LEVELS[v[0]], { at: v.slice(1, 4), up: v[4] }); }
const N = LEVELS.length, page = (i) => `../levels/${LEVELS[i].id}/index.html`, byPart = (part) => LEVELS.findIndex((L) => L.id === part);
const WORLD = '../../world/index.html?from=port';
// Port Builder, the creative play (PART-2-PLAN.md section 8.7): number 7 in name only. It is not in LEVELS, has no board, and is never written into the list
const BUILDER = 7, BUILDER_PART = '7-port-builder', BUILDER_PAGE = `../levels/${BUILDER_PART}/index.html`;
// the light of the map follows how many levels are done: dawn, early morning, bright morning, cloud shadows, fog, sunset and night (section 7)
const HOURS = [6.0, 7.5, 9.67, 10.5, 16.0, 17.5, 21.0];

// the words: WORDS-WRITTEN.md item 81 and the opening's own last sentence; the rest is borrowed from the other games and listed in NEW-WORDS.md
const W = {
  title: 'Smart Port', builder: 'Port Builder', toMap: 'Go to the map of the port', world: 'World map',                                                          // item 81; NEW-WORDS.md
  reset: 'Start a new game',                                                                                                         // NEW-WORDS.md
  musicOn: 'Music on', musicOff: 'Music off',                                                                                         // NEW-WORDS.md
  afterOpening: 'First the team needs its jobs. Atlas is holding all of them.',                                                        // the opening's own end
  locked: (first) => `${first} comes first, so this board is not open yet.`,                                                          // NEW-WORDS.md
  next: (lv) => `Next is ${lv}. Click its board.`,                                                                                      // NEW-WORDS.md
  nextTwo: (a, b) => `Next is ${a} or ${b}. Click a board. You can choose the order.`,                                                    // NEW-WORDS.md
  all: 'You can play any level again. The round button with the globe goes to the world map.',                                          // NEW-WORDS.md
};

// ---- what is remembered ------------------------------------------------------------------------------------------------------------------------
const GAME_KEY = record.GAME_KEY;
const isObj = (o) => o && typeof o === 'object' && !Array.isArray(o);
const readDone = () => { try { const v = JSON.parse(localStorage.getItem(GAME_KEY) || 'null'); const d = Array.isArray(v) ? v : isObj(v) && Array.isArray(v.done) ? v.done : [];
  return [...new Set(d.filter((i) => Number.isInteger(i) && i >= 0 && i < N))].sort((a, b) => a - b); } catch (e) { return []; } };
const writeDone = (d) => { try { if (d) localStorage.setItem(GAME_KEY, JSON.stringify({ done: d })); else localStorage.removeItem(GAME_KEY); } catch (e) { /* the levels still play */ } };
let played = readDone();
const has = (i, list = played) => list.includes(i);
// the ending has been seen in some attempt, or this attempt has come past its reveal: only then does board 6 open the whole closing by itself
const endingSeen = () => { const g = m.rewards() || {}; return played.includes(6) || !!g.shown || ['farewell', 'over'].includes(m.stage()); };
let allOpen = false;   // a finished mission whose new attempt has not begun: every board can be played again
const isOpen = (i, list = played) => allOpen || LEVELS[i].needs.every((k) => list.includes(k)) || (i === 6 && endingSeen());
const openNotPlayed = (list = played) => LEVELS.map((L, i) => i).filter((i) => i > 0 && LEVELS[i].needs.every((k) => list.includes(k)) && !list.includes(i));   // the closing is named next only after Port Rush
// the one next press: the board of the first level that is open and not yet played; while two stand open together (Container Sort and Crane Scheduler,
// the child chooses the order) the first of them carries it, as the direction says (section 7)
const nextOne = (list = played) => { const o = openNotPlayed(list); return o.length ? o[0] : -1; };

// ---- what Florence says on the map, made from the same list as the picture -------------------------------------------------------------------------
function florence(list) { const o = openNotPlayed(list);
  if (!o.length) return W.all;
  if (o.length === 1 && o[0] === 1) return W.afterOpening;
  if (o.length >= 2) return W.nextTwo(LEVELS[o[0]].name, LEVELS[o[1]].name);
  return W.next(LEVELS[o[0]].name); }
const whyLocked = (i, list) => { const k = LEVELS[i].needs.find((n) => !list.includes(n)); return W.locked(LEVELS[k].name); };

let ambH = null, map = null, busy = false, guardUntil = 0, sayTimer = 0, look = null, mapToken = 0;
let playing = -1, frame = null, ended = -1, watcher = 0;

// ---- the page ------------------------------------------------------------------------------------------------------------------------------
setPlace({ number: 10, town: W.title, level: '', label: '' });
document.body.insertAdjacentHTML('beforeend', '<div class="play ui" id="play" hidden><div id="hold"></div></div>');
const app = document.querySelector('.app');
const musicBtn = btn(musicOn() ? W.musicOn : W.musicOff, 'quiet', () => { setMusic(!musicOn()); musicBtn.textContent = musicOn() ? W.musicOn : W.musicOff; music(); });
const mapButtons = document.createElement('div'); mapButtons.className = 'corner'; mapButtons.id = 'corner';
const foundBtn = btn(DISCOVERIES.words.myDiscoveries, 'quiet', () => showFound());
const builderBtn = btn(W.builder, 'quiet', () => clickBuilder());
const resetBtn = btn(W.reset, 'quiet', () => startAgain());
mapButtons.append(foundBtn, builderBtn, resetBtn, musicBtn);
$('view').append(mapButtons);
// "My discoveries" stands first in the row, once there is something in it; "Port Builder" shows once the mission has ever been finished; "Start a new game" shows only when there is something to start again
const showReset = () => { foundBtn.hidden = !hasDiscoveries({ id: 'port', D: DISCOVERIES }); builderBtn.hidden = !m.everComplete(); resetBtn.hidden = !played.length; };
// the round globe button at the top left of the map goes to the world map screen; over a level the round map button goes back to the port map
cornerButton({ into: $('view'), icon: 'world', says: W.world, label: W.world, buttonClass: 'btn sun', map: () => { if (busy || performance.now() < guardUntil) return; location.href = WORLD; } });
cornerButton({ into: $('play'), buttonClass: 'btn sun', label: W.toMap, says: W.toMap, map: () => leave() });
// what can be pressed on the map: the boards that can be played, and the small buttons; the one next press is the board
// of the first level open and not yet played
const boardOff = (el) => el.classList.contains('away') || busy;
watchPressable({ press: '.plate.spb.open, .plate.spb.played, #corner .btn, #tray .btn', next: '.plate.spb.sp-next, #tray .btn.sun', off: (el) => (el.matches('.plate') && boardOff(el)) || (!!el.closest('#corner') && busy) });

// ---- the port map scene ----------------------------------------------------------------------------------------------------------------------------
// PROUD-PLAN item 6: lower, from a high corner over the sea, with the sky let in (was eye 10, 46, 62, at -16, 4, -4, fov 42)
const MAPCAM = { eye: [34, 30, 70], at: [-10, 9.5, 2], fov: 44 }, MAP_FOG = 0.011;
// ?cam=ex,ey,ez,ax,ay,az,fov tries another map camera (for checking only)
{ const v = (QS.get('cam') || '').split(',').map(Number); if (v.length >= 6 && v.every(Number.isFinite)) Object.assign(MAPCAM, { eye: v.slice(0, 3), at: v.slice(3, 6), fov: v[6] || MAPCAM.fov }); }
const crX = (p) => (CRANE_PLACES[p] ? CRANE_PLACES[p].x : undefined);
function makeMap(rec, list) {
  const k = Math.max(0, Math.min(HOURS.length - 1, list.length - 1)), hour = HOURS[k];
  const s = portScene(hour, { half: 70, centre: [0, 0, 2] }); portCamera(s, { eye: [...MAPCAM.eye], at: [...MAPCAM.at], fov: MAPCAM.fov, near: 0.5, far: 3000 }); s.still = false;
  // the port's sea fog is made for views from inside the port; from the map's height, some 75 units away, it hid the whole port (run w1), so the map
  // keeps the fog's colour and lamps but thins it to a mist through which the port can still be seen (QUESTIONS.md item 121)
  if (s.scene.fog && s.scene.fog.density > MAP_FOG) s.scene.fog.density = MAP_FOG;
  // the first map (dawn, 06:00) keeps its sky but its haze is thinned so that the land and the far bank are not washed lilac (PROUD-PLAN round 4 item 3)
  if (k === 0 && s.scene.fog) s.scene.fog.density = Math.min(s.scene.fog.density, 0.003);
  // ?haze=0.003 tries another thickness of the map's haze (for checking only; PROUD-PLAN round 4)
  if (s.scene.fog && +QS.get('haze') > 0) s.scene.fog.density = +QS.get('haze');
  const h = (i) => list.includes(i), F = h(0) && rec.flag ? rec.flag.flag : null;
  // the marks that are options of the port itself: the lorries (Agent Jobs), how full the yard is (Container Sort), where the cranes stand (Crane Scheduler)
  const reached = h(1) && rec.jobs && rec.jobs.last ? rec.jobs.last.reached : null;
  const lorries = reached === null ? 7 : reached >= 6 ? 0 : reached >= 4 ? 2 : 5;
  const plan = h(3) && rec.cranes && Array.isArray(rec.cranes.plan) ? rec.cranes.plan[5] : null;
  const cranes = plan ? { A: crX(plan.A), B: crX(plan.B), C: crX(plan.C) } : { A: CRANE_PLACES.W2.x, B: CRANE_PLACES.M1.x, C: CRANE_PLACES.E2.x };
  const port = buildPort(s, { hour, flag: F, near: [0, 4], lorries, yard: h(2) ? 'full' : 'choked', cloudShadows: k === 3, cranes });
  if (plan) port.board.set(rec.cranes.plan.map((p, i) => `${String(10 + i).padStart(2, '0')}:00  A ${p.A}  B ${p.B}  C ${p.C}`)); else port.board.set([]);
  const Mp = { s, port, boards: [], marks: null, cast: [], hour };
  for (let i = 0; i < N; i++) { const L = LEVELS[i];
    const posts = group(s.g, L.at[0], L.at[1], L.at[2]); if (L.up > 1) for (const dx of [-0.55, 0.55]) { const p = cyl(posts, dx, 0, 0, 0.07, L.up, mat('#3a3f48', { rough: 0.45, metal: 0.5 })); p.castShadow = true; }
    const p = plate(s, '', [L.at[0], L.at[1] + L.up, L.at[2]], 'spb');
    p.el.addEventListener('click', () => clickBoard(i)); p.el.addEventListener('pointerenter', () => { if (!p.el.classList.contains('away')) { try { sound('tick', { gain: 0.3 }); } catch (e) { /* no sound */ } } });
    Mp.boards.push({ i, p, posts, key: '' }); }
  Mp.marks = buildMarks(Mp, rec, list);
  const me = ++mapToken;
  Mp.life = alive(s, { port, things: Mp.cast, holding: () => me !== mapToken || busy || playing >= 0 });
  s.tick = (t, dt) => { port.tick(t, dt); for (const o of Mp.cast) if (o.tick) o.tick(t, dt); Mp.life.tick(t, dt); if (s.sky) s.sky.tick(t, cam.position); };
  return Mp; }

// ---- the marks of the child's work (DIRECTION.md section 5 and each brief's "On the port map"), each its own group so that it can grow in when the
// child comes back. Every mark is made from the record every time the map is shown, and always shows each level's newest result. ----------------------
function buildMarks(Mp, rec, list) {
  const { s, port } = Mp, h = (i) => list.includes(i), groups = {}, F = h(0) && rec.flag ? rec.flag.flag : undefined;
  const G = (i) => { const g = group(s.g); groups[i] = g; return g; };
  const add = (o) => { Mp.cast.push(o); return o; };
  const tide = port.tide();
  const shipAt = (parent, n, berth, o = {}) => { const S = SHIPS[n], x = typeof berth === 'number' ? berth : BERTHS[berth].x;
    return add(ship(parent, n, { at: [x, o.z ?? QUAY_EDGE + S.w / 2 + 0.7], turn: o.turn ?? 0, water: tide, lights: o.lights || 0, boxes: o.boxes, steam: o.steam })); };
  const PAL = ['coral', 'teal', 'blue', 'green', 'white', 'rust', 'violet'], load = (n, seed) => Array.from({ length: n }, (_, i) => PAL[Math.floor(hash(i, seed) * 7)]);
  const night = list.length >= 6;
  // people and animals that are always there: Marla and Finn on Roll-call Square, Anchor the cat, the gulls and Salty the seal
  const base = group(s.g);
  add(person(base, 'marla', { at: [PLACES.rollCall.x + 3.6, 0, PLACES.rollCall.z + 1.6], pose: 'stand', mood: 'smile', turn: 0.9 }));
  add(person(base, 'finn', { at: [PLACES.rollCall.x + 4.6, 0, PLACES.rollCall.z + 2.0], pose: 'stand', mood: 'grin', turn: 0.6 }));
  add(cat(base, { at: [TX + 4.4, 0, TZ + 4.2], turn: 0.6 })); add(seal(base, { at: [6, tide, 27] }));
  for (const [x, y, z, fly] of [[-12, 12, 6, true], [14, 16, 10, true], [-26, 0.1, 13.4, false]]) add(gull(base, { at: [x, y, z], turn: hash(x, z) * 6, fly }));
  // the opening: the house flag on the tower, the cranes and the agents (an option of the port), and box 07 on pad 2 until Hand-off Debugger sends it
  const g0 = G(0); if (h(0) && !h(4)) add(container(g0, { colour: 'coral', number: '07', flag: F, at: [PADS[2].x, 0.08, PADS[2].z], turn: 0.1 }));
  // Agent Jobs: each agent at its post, Atlas at the Port Board; before it the four new agents stand in a row on Roll-call Square with Atlas
  const g1 = G(1);
  if (h(1)) { add(agent(g1, 'beacon', { at: [port.beaconTop.x, port.beaconTop.y, port.beaconTop.z], flag: F }));
    add(agent(g1, 'rumble', { at: [PLACES.gate.x + 2.2, 0, PLACES.gate.z + 3], flag: F, turn: Math.PI }));
    const car = add(carrier(g1, { at: [PLACES.tallyHut.x + 4, 0, PLACES.tallyHut.z + 5] })); add(agent(car, 'tally', { at: [car.seat.x, car.seat.y + 0.6, car.seat.z], flag: F }));
    const lofty = agent(port.cranes.B.cab, 'lofty', { at: [0, -1.55, 0.2], flag: F }); lofty.scale.setScalar(0.55); lofty.rotation.y = Math.PI; add(lofty);
    add(agent(g1, 'atlas', { at: [TX + 4.4, 0, TZ - 2.8], flag: F, turn: Math.PI / 2 })); }
  else { [['atlas', -2.6], ['beacon', -1.3], ['lofty', 0], ['tally', 1.3], ['rumble', 2.6]].forEach(([n, dx]) => add(agent(g1, n, { at: [PLACES.rollCall.x + dx, 0, PLACES.rollCall.z - 0.6], flag: F, turn: 0.7 }))); }
  // Container Sort: the rows full and tidy (an option of the port); a box that ended badly in the last result stands alone on the apron
  const g2 = G(2); const sortBad = h(2) && rec.sort && rec.sort.last && rec.sort.last.good < 11;
  if (sortBad) add(container(g2, { colour: 'white', number: '16', at: [TURNTABLE.x - 4, 0.02, TURNTABLE.z + 1.5], turn: 0.4 }));
  // Crane Scheduler: the cranes where the plan left them and the Port Board's rows (options of the port); a late ship still lies at its berth
  const g3 = G(3); const done = h(3) && rec.cranes && rec.cranes.last && rec.cranes.last.done ? rec.cranes.last.done : null;
  if (!h(3)) { shipAt(g3, 'seaOtter', 'West', { boxes: load(10, 6) }); shipAt(g3, 'puffin', 'Middle', { boxes: load(4, 7) }); shipAt(g3, 'northernStar', 'East', { boxes: load(12, 8) }); }
  else if (done) { if (!done.star) shipAt(g3, 'northernStar', 'East', { boxes: load(8, 8) }); if (!done.otter) shipAt(g3, 'seaOtter', 'West', { boxes: load(6, 6) }); if (!done.puffin) shipAt(g3, 'puffin', 'Middle', { boxes: load(3, 7) }); }
  // Hand-off Debugger: a brass collar with the child's flag on the tube between the cranes and Tally's hut when the kept change gave three of three, a
  // plain cloth when it did not; box 07 has gone from the port
  const g4 = G(4); if (h(4) && rec.handoff && rec.handoff.last) { const pt = [TUBE.main[3][0], (TUBE.main[3][1] + TUBE.main[4][1]) / 2], ok = rec.handoff.last.right === 3;
    const c = group(g4, pt[0], 0.95, pt[1]); cyl(c, 0, -0.17, 0, 0.27, 0.34, ok ? mat('#c99a48', { rough: 0.26, metal: 0.92 }) : mat('#e8e0cc', { tex: 'straw', rough: 0.95 }));
    if (ok) { const pole = cyl(c, 0, 0.17, 0, 0.03, 0.9, mat('#3a3f48', { rough: 0.4, metal: 0.6 })); void pole; box(c, 0.34, 0.86, 0, 0.6, 0.4, 0.03, mat(['#ec6a52', '#1f9a96', '#7f5ac2', '#2c5aa8'][['stripes', 'cross', 'diamond', 'squares'].indexOf(F)] || '#ec6a52', { rough: 0.6 })); } }
  // Port Rush: the port lit for the night (the light of the map); a box standing crooked on pad 2 with Jonah beside it if a box swung in the wind
  const g5 = G(5); if (h(5) && rec.rush && rec.rush.last && Array.isArray(rec.rush.last.wrong) && rec.rush.last.wrong.includes('wind')) {
    add(container(g5, { colour: 'teal', at: [PADS[2].x, 0.08, PADS[2].z], turn: 0.32 })); add(person(g5, 'jonah', { at: [PADS[2].x + 3.4, 0, PADS[2].z + 1.2], pose: 'stand', mood: 'smile', turn: -0.6 })); }
  // Kittiwake at the Middle berth with her lights on until the closing sends her out to sea; the closing leaves the map in its night
  const g6 = G(6); if (h(5) && !h(6)) shipAt(g6, 'kittiwake', 'Middle', { boxes: load(8, 11), lights: 1, steam: true });
  if (night) { try { port.room.light.intensity = 3; } catch (e) { /* the glass room has no lamp */ } }
  // the things that can be looked at closely on the map: the Port Board, and the child's box while it is in the port (DIRECTION.md section 7)
  // a click anywhere on the tower brings the Port Board's close look (the board alone is small and lies behind a ship), seen from eye height 12 so that
  // Atlas's head does not cover the last row (PROUD-PLAN round 4 item 1)
  const close = [{ obj: port.tower, eye: [-23, 12, 16], at: [-36, 3.2, 12], name: 'board' }];
  // ?hit=tower is now the ordinary behaviour and does nothing more; ?lookcam=board,ex,ey,ez,ax,ay,az or box,... tries another close view (for checking only; PROUD-PLAN round 4)
  if (QS.get('hit') === 'tower') close[0].obj = port.tower;
  const b07 = g0.children[0]; if (b07) close.push({ obj: b07, eye: [PADS[2].x + 8.2, 3.0, PADS[2].z + 1.8], at: [PADS[2].x, 1.3, PADS[2].z], name: 'box' });   /* from the door end, where 07 and the flag are (PROUD-PLAN round 4 item 2) */
  for (const t of QS.getAll('lookcam')) { const [n, ...v] = t.split(','), q = v.map(Number), c = close.find((k) => k.name === n); if (c && q.length >= 6 && q.every(Number.isFinite)) { c.eye = q.slice(0, 3); c.at = q.slice(3, 6); } }
  return { groups, close }; }

// ---- the boards: their state, and where they stand ------------------------------------------------------------------------------------------------
function styleBoards(Mp) { const nx = nextOne();
  for (const b of Mp.boards) { const i = b.i, st = has(i) ? 'played' : isOpen(i) ? 'open' : 'locked', again = allOpen && st === 'open', key = `${st}${again ? '-again' : ''}${i === nx ? '-next' : ''}${busy ? '-away' : ''}`;
    const show = i > 0 || has(0) || allOpen; b.p.el.style.display = show ? '' : 'none'; b.posts.visible = show;
    if (b.key === key) continue; b.key = key;
    b.p.el.className = `plate spb ${st}${again ? ' again' : ''}${i === nx ? ' sp-next' : ''}${busy ? ' away' : ''}`;
    b.p.el.innerHTML = `<span class="no">${esc(LEVELS[i].no)}</span><span class="nm">${esc(LEVELS[i].name)}</span>${st === 'played' ? '<i class="tick" aria-hidden="true"></i>' : ''}`;
    b.p.el.setAttribute('aria-label', LEVELS[i].name); b.p.el.setAttribute('role', st === 'locked' ? 'img' : 'button'); } }
function showBoards(on) { if (!map) return; for (const b of map.boards) b.p.el.classList.toggle('away', !on); }

// ---- showing the map, and coming back from a level -------------------------------------------------------------------------------------------------
function say(text, hold = 0) { clearTimeout(sayTimer); ui({ step: '', say: [text], tray: [], over: '' });
  if (hold) sayTimer = setTimeout(() => { if (playing < 0 && !busy) ui({ step: '', say: [florence(played)], tray: [], over: '' }); }, hold); }
function showMap(from = -1) {
  const rec = record.all(); played = readDone();
  app.classList.remove('asleep'); $('play').hidden = true; $('hold').replaceChildren();
  look = null; map = makeMap(rec, played); setScene(map.s);
  styleBoards(map); say(florence(played)); showReset();
  try { ambH = ambience(map.hour) || null; } catch (e) { /* no sound */ }
  if (from >= 0 && from < N) glideTo(from); else finishShow(); }
// the camera glides for about three seconds to the level's place while its mark appears, and then glides back; nothing can be clicked meanwhile
const lerpN = (a, b, k) => a + (b - a) * k, mixV = (a, b, k) => a.map((v, j) => lerpN(v, b[j], k));
function glide(to, sec, mid = null) { const s = map.s, from = { eye: [...s.eye], at: [...s.at], fov: s.fov }; let did = false;
  return tw(sec, (k) => { const e = ease(k); s.eye = mixV(from.eye, to.eye, e); s.at = mixV(from.at, to.at, e); s.fov = lerpN(from.fov, to.fov, e); fit(); if (mid && !did && k >= 0.5) { did = true; mid(); } }); }
// while the Port Board is looked at closely, a crane that stands in front of it (west of x = -22) is not drawn; it goes and comes back half-way through the glides (PROUD-PLAN round 4 item 1)
let cleared = [];
const clearFor = (c) => { if (c.name !== 'board') return; cleared = Object.values(map.port.cranes).filter((cr) => cr.group.position.x < -22); for (const cr of cleared) cr.group.visible = false; };
const unclear = () => { for (const cr of cleared) cr.group.visible = true; cleared = []; };
const wait = (sec) => tw(sec, () => {});
let glides = 0;
async function glideTo(i) { busy = true; document.body.classList.add('sp-gliding'); showBoards(false); const me = ++glides, T0 = performance.now(), L = LEVELS[i];
  const p = [L.at[0], L.at[1] + 1.5, L.at[2]], dir = [MAPCAM.eye[0] - MAPCAM.at[0], MAPCAM.eye[1] - MAPCAM.at[1], MAPCAM.eye[2] - MAPCAM.at[2]], len = Math.hypot(...dir), k = 30 / len;
  const g = map.marks.groups[i]; if (g) g.scale.set(1, 0.001, 1);
  await glide({ eye: [p[0] + dir[0] * k, p[1] + dir[1] * k, p[2] + dir[2] * k], at: p, fov: MAPCAM.fov }, 1.1); if (me !== glides) return;
  chime(); await tw(0.8, (q) => { if (g) g.scale.set(1, Math.max(0.001, ease(q)), 1); }); if (g) g.scale.set(1, 1, 1); if (me !== glides) return;
  window.game.halfway = true; await holdForPicture(); window.game.halfway = false;
  await wait(0.2); if (me !== glides) return;
  await glide({ eye: [...MAPCAM.eye], at: [...MAPCAM.at], fov: MAPCAM.fov }, 1.1); if (me !== glides) return;
  window.game.lastGlide = (performance.now() - T0) / 1000; finishShow(); }
const holdForPicture = () => new Promise((go) => { if (!window.game.hold) return go(); const w = () => { if (!window.game.hold) go(); else setTimeout(w, 100); }; w(); });
function finishShow() { busy = false; document.body.classList.remove('sp-gliding'); if (!map) return; for (const g of Object.values(map.marks.groups)) g.scale.set(1, 1, 1);
  for (const b of map.boards) b.key = ''; styleBoards(map); showBoards(true); say(florence(played)); showReset();
  guardUntil = performance.now() + 600; window.game.mapShown++; music(); }

// ---- looking closely at the Port Board or the child's box: one click goes close, the next click anywhere comes back -------------------------------------
const ray = new THREE.Raycaster(), ptr = new THREE.Vector2();
view.addEventListener('click', async (e) => { if (!map || playing >= 0 || busy || performance.now() < guardUntil) return; if (e.target.closest && e.target.closest('button, .plate, [data-press], .ms-cover')) return;
  if (look) { look = null; busy = true; await glide({ eye: [...MAPCAM.eye], at: [...MAPCAM.at], fov: MAPCAM.fov }, 0.9, unclear); unclear(); busy = false; showBoards(true); return; }
  const r = canvas.getBoundingClientRect(); ptr.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1); ray.setFromCamera(ptr, cam);
  for (const c of map.marks.close) { const hit = ray.intersectObject(c.obj, true)[0]; if (!hit) continue; look = c; busy = true; showBoards(false); await glide({ eye: c.eye, at: c.at, fov: 40 }, 0.9, () => clearFor(c)); busy = false; window.game.looked++; return; } });

// ---- a sheet over the map: "My discoveries" and "Start a new game" (PART-2-PLAN.md section 9.1). While one is open nothing on the map can be pressed ------
function quiet(on) { busy = on; document.body.classList.toggle('sp-sheet', on); if (!map) return; for (const b of map.boards) b.key = ''; styleBoards(map); showBoards(!on); if (!on) { say(florence(played)); showReset(); guardUntil = performance.now() + 400; } }
const free = () => map && playing < 0 && !busy && !look;
function showFound() { if (!free()) return; if (!m.everComplete()) { myDiscoveries({ id: 'port', rewards: REWARDS, D: DISCOVERIES, names: NAMES }); return; }   // before the mission is finished it is the book alone, which has its own cover
  quiet(true); myDiscoveries({ id: 'port', rewards: REWARDS, D: DISCOVERIES, names: NAMES, onDone: () => quiet(false) }); }
async function startAgain() { if (!free()) return; quiet(true); if (!await askReplay({ id: 'port', D: DISCOVERIES, keys: KEYS, onReplay: newGame })) quiet(false); }
// a new attempt: the postcard, the badge and the stamp stay (../../explorer/record.js). It begins on the quay, without the title, the world map and the ride
function newGame() { allOpen = false; document.body.classList.remove('sp-sheet'); busy = false; played = readDone(); open(0, 'at=told1', true); }

// ---- the ending, in the shared order (PART-2-PLAN.md section 7). It goes on from the part that was reached ---------------------------------------------------
let ending = false, waiting = null; const until = (what) => new Promise((res) => { waiting = { what, res }; });
async function runEnding() { if (ending) return; ending = true; window.game.ending = true;
  await closing({ id: 'port', D: DISCOVERIES, steps: {
    creative: () => openBuilder('ending=1'),
    debrief: () => { const p = until('debriefed'); open(6, 'seg=debrief', true); return p; },
    questions: () => { const p = until('asked'); if (playing !== 6) open(6, 'seg=debrief&at=q1', true); return p; },
    reveal: showReveal,
    farewell: () => { const p = until('next'); document.body.classList.remove('sp-sheet'); open(6, 'seg=farewell', true); return p; } } });
  ending = false; window.game.toWorld = true; if (!QS.has('stay')) location.href = WORLD; }
// ---- Port Builder, and the three choices on a finished port (sections 8.7 and 9.2) ----------------------------------------------------------------------------
// openBuilder() gives back a promise that is kept when the child leaves, by the page's own button or by the round map button. Nothing of it touches the list
let builderLeft = null;
function openBuilder(extra = '') { document.body.classList.remove('sp-sheet'); busy = false; open(BUILDER, extra); return new Promise((res) => { builderLeft = res; }); }
function leaveBuilder() { const f = builderLeft; builderLeft = null; if (!f) return; if (!ending) { playing = -1; clearInterval(watcher); frame = null; } f(); }
async function clickBuilder() { if (!free() || performance.now() < guardUntil) return; counts.decisions++; await openBuilder(); showMap(); music(); }
function choices() { showMap(); music(); quiet(true); finishedChoices({ id: 'port', D: DISCOVERIES, keys: KEYS, rewards: REWARDS, names: NAMES, onCreate: async () => { await openBuilder(); choices(); }, onReplay: newGame,
  onMap: () => { allOpen = !played.length; quiet(false); } }); }
// the postcard and the badge over the sunset port map, with Kittiwake at her berth, no board and nothing to press but the sheet's own buttons
const SUNSET = [0, 1, 2, 3, 4, 5];
const showReveal = () => new Promise((go) => { playing = -1; ended = -1; clearInterval(watcher); frame = null; app.classList.remove('asleep'); $('play').hidden = true; $('hold').replaceChildren(); look = null;
  busy = true; document.body.classList.add('sp-sheet'); map = makeMap(record.all(), SUNSET); setScene(map.s); styleBoards(map); showBoards(false); try { ambH = ambience(map.hour) || null; } catch (e) { /* no sound */ } music();
  breath({ sec: 0.5 });   // the music dips for half a second as the postcard comes
  reveal({ ...REWARDS, stamped: m.stamped(), onDone: () => { busy = false; go(); } }); });

// ---- clicking a board --------------------------------------------------------------------------------------------------------------------------
const counts = { decisions: 0, boards: 0 };
function clickBoard(i) { if (playing >= 0 || busy || performance.now() < guardUntil || !map) return; const b = map.boards[i]; counts.boards++;
  if (!isOpen(i) && !has(i)) { try { sound('bonk', { gain: 0.6 }); } catch (e) { /* no sound */ } b.p.el.classList.remove('rattle'); void b.p.el.offsetWidth; b.p.el.classList.add('rattle'); say(whyLocked(i, played), 3500); return; }
  counts.decisions++; try { sound('tubeIn', { gain: 0.5 }); } catch (e) { /* no sound */ } busy = true; showBoards(false);
  // board 6 before this attempt's ending has been seen (a child who played Port Rush before there was a postcard) leads to the ending itself
  setTimeout(() => { busy = false; if (i === 6 && has(5) && !has(6) && !m.isComplete()) m.complete(DISCOVERIES); if (i === 6 && endingWaits('port')) { runEnding(); return; } open(i, i === 0 ? LEVELS[0].replay : ''); }, 350); }

// ---- playing a level ------------------------------------------------------------------------------------------------------------------------
// The level's own page in a frame that fills the page. Levels 1 to 5 get "?next=" with the words of the round map button (item 81) for their last
// button; the opening keeps its own last button, "Give out the jobs", and the closing its own, which goes to the world map. extra is a piece of the
// level's own address. whole: the opening of a new game, with its title screen, world map and ride, and no round map button until the port appears.
function open(i, extra = '', whole = false) { playing = i; ended = -1; if (i === 0) begun = false; try { if (ambH) ambH.stop(); ambH = null; } catch (e) { /* no sound */ } map = null; mapToken++;
  const q = new URLSearchParams(); if (i >= 1 && i <= 5) q.set('next', W.toMap); for (const k of ['speed', 'fx', 'plain', 'fps', 'disc']) if (QS.has(k)) q.set(k, QS.get(k));
  frame = document.createElement('iframe'); frame.title = i === BUILDER ? W.builder : LEVELS[i].name; const f = frame; f.addEventListener('load', () => hearPress(f));
  const qs = [q.toString(), extra].filter(Boolean).join('&'); frame.src = `${i === BUILDER ? BUILDER_PAGE : page(i)}${qs ? `?${qs}` : ''}`; $('hold').replaceChildren(frame);
  $('play').classList.toggle('whole', whole); $('play').hidden = false; app.classList.add('asleep'); setScene(empty); music();
  clearInterval(watcher); watcher = setInterval(watch, 250); }
// while the opening shows its title screen, the world map or the ride, the page has no controls; the round map button comes when the port appears
function watch() { if (playing !== 0 || !frame) return; try { const ph = frame.contentWindow.port && frame.contentWindow.port.phase;
  $('play').classList.toggle('whole', !ph || ['boot', 'title', 'map', 'ride', 'brief'].includes(ph)); } catch (e) { /* not yet loaded */ } }
function levelEnded(i) { if (i < 0) return; ended = i; const d = readDone(); if (!d.includes(i)) writeDone([...d, i].sort((a, b) => a - b)); played = readDone();
  if (i === 5 && !m.isComplete()) m.complete(DISCOVERIES); }   // the final challenge is over: this attempt is complete, and the postcard, the badge and perhaps the stamp are the child's
// back to the port map: the frame is taken away, and the map shows what the level added
function leave() { if (playing === BUILDER) { leaveBuilder(); return; } if (playing < 0 || ending) return; if (playing === 5 && ended === 5 && endingWaits('port')) { runEnding(); return; } const was = playing; playing = -1; clearInterval(watcher); frame = null; showMap(ended === was ? was : -1); music(); }
addEventListener('message', (e) => { if (!frame || e.source !== frame.contentWindow || !isObj(e.data) || !e.data.smartPort) return;
  const i = e.data.part === BUILDER_PART ? BUILDER : byPart(e.data.part); if (i !== playing) return; const what = e.data.smartPort;
  if (i === BUILDER) { if (what === 'left' || what === 'next') leaveBuilder(); return; }
  if (what === 'end' || what === 'next') levelEnded(i);
  if (ending) { if (waiting && waiting.what === what) { const w = waiting; waiting = null; w.res(); } return; }
  if (what === 'next') { if (i === 6) { window.game.toWorld = true; if (!QS.has('stay')) location.href = WORLD; return; } leave(); } });
// an empty scene that costs nothing to draw, behind a level while it is played
const empty = (() => { const s = newScene(10, {}); Object.assign(s, { eye: [0, 3, 10], at: [0, 3, 0], fov: 40, still: true }); return s; })();

// ---- music ------------------------------------------------------------------------------------------------------------------------------------------
let heard = false;
const tune = () => (playing < 0 || playing === BUILDER ? MUSIC.map : MUSIC.levels[playing]);
// How full the music is (docs/redesign/engagement/BUILD-PLAN.md, section 2.19): 1 with no level or one behind the child, 2 with two or three, 3 from four on and in the ending; the opening is not counted.
// In the opening of a new game it stays far away (0) until the child's first press in it. music() is called whenever the page changes, and a stage also clears what the level before it asked for
let begun = false;
function fullness() { const n = played.filter((i) => i > 0).length; stage(ending || n >= 4 || (n === 0 && playing !== 0 && m.everComplete()) ? 3 : !begun && !n && (playing === 0 || !played.length) ? 0 : n >= 2 ? 2 : 1); }
const begins = () => { if (playing !== 0 || begun) return; begun = true; fullness(); };
// the harbour is heard under the music while the port map is on the page
let harbour = null;
function harbourBed() { const on = heard && playing < 0 && !!map; if (on && !harbour) harbour = bed('harbour'); if (!on && harbour) { harbour.stop(); harbour = null; } }
function music() { fullness(); harbourBed(); if (!heard) return; const m = tune(); if (m) playPiece(m.piece, m.vol); else stopMusic(); }
const first = () => { if (heard) return; heard = true; setTimeout(music, 50); };
addEventListener('pointerdown', first, true);
function hearPress(f) { try { f.contentWindow.addEventListener('pointerdown', first, true); f.contentWindow.addEventListener('pointerdown', begins, true); } catch (e) { /* the music starts on the next press on the map */ } }
document.addEventListener('visibilitychange', () => hush(document.hidden));

// ---- what the play script reads ---------------------------------------------------------------------------------------------------------------------
// a point of a thing that can be looked at closely where a click really reaches it: on the thing itself, inside the picture, and not under a board, a
// button or Florence's band (run w4: the middle of the Port Board lay under the opening's board, so the click opened the opening)
// A played board grows to show its name while the pointer is on it (run w6: the pointer passed over board 0 on its way, the board grew over the
// Port Board and took the click), so every board is measured as it is with its name showing, and the point must lie outside that too.
function wideBoards() { const out = []; for (const e of document.querySelectorAll('.plate.spb')) { if (e.classList.contains('away') || getComputedStyle(e).display === 'none') continue;
    const nm = e.querySelector('.nm'); const was = nm ? nm.style.display : ''; if (nm) nm.style.display = 'inline'; const q = e.getBoundingClientRect(); if (nm) nm.style.display = was;
    if (q.width > 2) out.push([q.left - 14, q.top - 14, q.right + 14, q.bottom + 14]); }
  return out; }
function closeAt(c) { const bb = new THREE.Box3().setFromObject(c.obj); if (bb.isEmpty()) return null; const r = canvas.getBoundingClientRect(), L = (a, b2, k) => a + (b2 - a) * k, wide = wideBoards();
  for (const fy of [0.55, 0.7, 0.4, 0.85, 0.25]) for (const fx of [0.5, 0.3, 0.7, 0.15, 0.85]) for (const fz of [0.5, 0.2, 0.8]) {
    const [px, py] = project(L(bb.min.x, bb.max.x, fx), L(bb.min.y, bb.max.y, fy), L(bb.min.z, bb.max.z, fz), r);
    if (!(px > r.left + 8 && px < r.right - 8 && py > r.top + 8 && py < r.bottom - 8)) continue;
    if (wide.some((w) => px > w[0] && px < w[2] && py > w[1] && py < w[3])) continue;
    const el = document.elementFromPoint(px, py); if (!el || !view.contains(el) || (el.closest && el.closest('button, .plate, [data-press], .ms-cover, #corner, .band'))) continue;
    ptr.set(((px - r.left) / r.width) * 2 - 1, -((py - r.top) / r.height) * 2 + 1); ray.setFromCamera(ptr, cam); if (!ray.intersectObject(c.obj, true)[0]) continue;
    return [Math.round(px), Math.round(py)]; }
  return null; }
const rectMid = (el) => { if (!el || !el.offsetParent) return null; const q = el.getBoundingClientRect(); if (!q.width) return null; return [Math.round(q.left + q.width / 2), Math.round(q.top + q.height / 2)]; };
window.game = { LEVELS, counts, mapShown: 0, hold: false, halfway: false, lastGlide: 0, looked: 0, toWorld: false, ending: false, mission: m,
  record: () => { try { return localStorage.getItem(record.KEY); } catch (e) { return 'cannot be read'; } },
  get played() { return [...played]; }, get playing() { return playing; }, get ended() { return ended; }, get busy() { return busy; }, get looking() { return !!look; },
  // true once the map accepts presses (it ignores them for 600 ms after it settles); for the play script only
  get ready() { return !!map && playing < 0 && !busy && performance.now() >= guardUntil; },
  get hour() { return map ? map.hour : null; },
  say: () => ($('say') ? $('say').innerText.replace(/\s+/g, ' ').trim() : ''),
  boardState: () => (map ? map.boards.map((b) => b.p.el.className.replace('plate spb ', '')) : []),
  marks: () => { if (!map) return null; const o = {}; for (const [k, g] of Object.entries(map.marks.groups)) { let n = 0; g.traverse((x) => { if (x.isMesh) n++; }); o[k] = n; } return o; },
  targets: () => { const t = {}; if (map && playing < 0) for (const b of map.boards) t[`board${b.i}`] = rectMid(b.p.el);
    for (const b of document.querySelectorAll('#play .press-corner-btn')) { const m = rectMid(b); if (m) t.toMap = m; }
    for (const b of document.querySelectorAll('.view .press-corner-btn')) { const m = rectMid(b); if (m) t.world = m; }
    for (const b of document.querySelectorAll('#corner .btn')) { const k = b.textContent.trim(), m = rectMid(b); if (m || !t[k]) t[k] = m; }
    t.nextCount = document.querySelectorAll('[data-press="next"]').length;
    if (map && playing < 0) for (const c of map.marks.close) { const m = closeAt(c); if (m) t[c.name] = m; }
    return t; },
  // where each thing that can be looked at closely lies on the screen, as [left, top, right, bottom] (for checking only; PROUD-PLAN round 4)
  closeRects: () => { const o = {}; if (!map) return o; const r = canvas.getBoundingClientRect(); for (const c of map.marks.close) { const bb = new THREE.Box3().setFromObject(c.obj); let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
      for (const x of [bb.min.x, bb.max.x]) for (const y of [bb.min.y, bb.max.y]) for (const z of [bb.min.z, bb.max.z]) { const [px, py] = project(x, y, z, r); x0 = Math.min(x0, px); y0 = Math.min(y0, py); x1 = Math.max(x1, px); y1 = Math.max(y1, py); }
      o[c.name] = [x0, y0, x1, y1].map(Math.round); } return o; },
  music: () => ({ heard, on: musicOn(), now: musicNow(), want: tune() }), tune: () => ({ loudness: loudness(), playing: musicNow(), state: musicState(), voices: !!harbour }) };

// ---- the beginning -------------------------------------------------------------------------------------------------------------------------
// the ready-made record when levels 0 to n-1 are done (the briefs' sample paths), for ?map= and ?step=
const FIELDS = ['flag', 'jobs', 'sort', 'cranes', 'handoff', 'rush'];
function readyBefore(n) { record.clear(); for (let k = 0; k < Math.min(n, FIELDS.length); k++) record.put(FIELDS[k], JSON.parse(JSON.stringify(record.READY[FIELDS[k]]))); writeDone(Array.from({ length: n }, (_, k) => k)); }
const jump = QS.has('step') ? Math.floor(+QS.get('step')) : NaN, mapAt = QS.has('map') ? Math.floor(+QS.get('map')) : NaN;
if (jump >= 0 && jump < N) { readyBefore(jump); played = readDone(); setScene(empty); open(jump, QS.get('part') || '', jump === 0); }
else if (mapAt >= 0 && mapAt < N) { if (!QS.has('keep')) readyBefore(mapAt + 1); showMap(); }
// ?open=create, from the Explorer Passport, opens Port Builder; when the child leaves it the three choices show
else if (QS.get('open') === 'create' && m.everComplete()) { setScene(empty); openBuilder().then(choices); }
// ?open=replay, from the Explorer Passport, asks the shared question over the finished map, as "Start a new game" does
else if (QS.get('open') === 'replay' && m.everComplete()) { showMap(); startAgain(); }
else if (endingWaits('port') || (m.isComplete() && m.stage() === 'farewell')) { setScene(empty); runEnding(); }
// a finished port of which nothing new has been played shows the three choices over its map
else if (m.everComplete() && (m.isComplete() || (!readDone().length && !m.briefed()))) choices();
else { played = readDone(); if (played.includes(0)) showMap(); else { setScene(empty); beginGame(); } }
// a game of which nothing has been played: the offer of the introduction to a new player, then the opening; a later attempt begins on the quay
async function beginGame() { if (m.attempt() > 1) { open(0, 'at=told1', true); return; } document.body.classList.add('sp-sheet'); await offerStartHere({ name: W.title, then: location.href }); document.body.classList.remove('sp-sheet'); open(0, '', true); }   // the map's buttons are out of sight behind the offer
start();
void fit; void resize; void sq;
