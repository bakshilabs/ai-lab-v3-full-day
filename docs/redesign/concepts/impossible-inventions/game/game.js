// Impossible Inventions, the whole game (DIRECTION.md sections 6 to 10, BUILDER-RULES.md section 10, docs/redesign/GAMES-7-12-UPDATE.md). Its home
// is the yard map: the shared Invention Yard from a high corner in the south-west, at the light of how far the child has got, with a tall fair banner
// on a pole at each level's own place and the marks of the child's work in the yard. The child clicks a banner to play a level, comes back to the map
// when it ends, and the camera glides to that level's place while its mark appears. Every level is opened from its own folder in a frame that fills
// the page, as it is. Where the direction is silent this page follows Power City's joined game, and every such choice is written in ../QUESTIONS.md.
// There is no score, no money, no stars, no timer and no way to fail.
//
// What is remembered: the levels write the record inventions.v1 (../yard/record.js); this page keeps its own list of finished steps under
// inventions.game.v1 as { done: [...] } (DIRECTION.md section 8, ../../world/state.js reads it). The discoveries are kept by ../../discovery/.
// A new game (no step finished) opens the opening at its title screen, which leads through the world map and the ride; a game part-way through opens
// on the yard map. When the Prize-Giving's photograph has been taken, the shared ending runs (../../explorer/closing.js): the creative play (the Invention
// Workshop, ../levels/7-invention-workshop/), the Mission Debrief and Florence's questions, the postcard with its badge and stamp over the night scene, and good night, whose last press goes to the world map screen (PART-2-PLAN.md,
// sections 6 and 8). What the child gets is in rewards-data.js; attempts, completion and a replay are kept by ../../explorer/record.js.
// Every sentence a child reads here is from ../WORDS-WRITTEN.md (items 41 to 45) or the levels' own names; the few borrowed from other games are
// listed in NEW-WORDS.md.
//   ?step=N   opens level N inside the game with the ready-made record of the levels before it (for checking)
//   ?open=create   from the Passport: the Invention Workshop, and then the three choices
//   ?open=replay   from the world map or the Passport: the question whether to play the whole mission again
//   ?map=N    shows the map as when levels 0 to N are done, with the ready-made record (add &keep to keep the device's record)
import { $, btn, ui, esc, setPlace } from '../../level-kit/shell.js';
import { THREE, setScene, start, QS, cam, view, canvas, tw, ease, plate, project, fit, resize, newScene } from '../../level-kit/stage.js';
import { chime } from '../../level-kit/sound.js';
import { playPiece, stop as stopMusic, isOn as musicOn, setOn as setMusic, hush, playing as musicNow, stage, loudness, state as musicState } from '../../game/music.js';
import { watchPressable, cornerButton } from '../../pressable/pressable.js';
import { discoveries } from '../../discovery/discovery.js';
import { playerReady } from '../../explorer/player.js';
import { mission } from '../../explorer/record.js';
import { offerStartHere } from '../../explorer/start-here.js';
import { closing, endingWaits } from '../../explorer/closing.js';
import { reveal, myDiscoveries, hasDiscoveries } from '../../explorer/reveal.js';
import { askReplay, finishedChoices } from '../../explorer/finished.js';
import { word } from '../../explorer/words.js';
import { REWARDS, lineFor, KEYS, NAMES, POSTCARD_KEY, DISCOVERIES } from './rewards-data.js';
import { buildYard, CAMERAS, TOWER, BRIEF_BOARD, TENT, SHEDS, DOME, STAGE, WALL_OF_FLOPS, GATE } from '../yard/yard.js';
import { HOURS } from '../yard/layout.js';
import * as record from '../yard/record.js';
import { alive } from '../yard/alive.js';
import { invention } from '../yard/parts.js';
import { briefCard } from '../yard/brief-card.js';
import { sound, ambience } from '../yard/yard-sound.js';
import { breath } from '../yard/tune.js';
import { M, COL, box, cyl, group } from '../yard/mats.js';

// ---- music (DIRECTION.md section 10) -------------------------------------------------------------------------------------------------------------
// The owner has not chosen music for Impossible Inventions. Until the owner does, the game plays the four pieces the owner chose for Eco Town, through
// the same player as the other games (../../game/music.js), where the direction places them:
//   the yard map and Frankenstein Builder   Flowerbed Fields       0.14
//   the opening and Crazy Brief            Summer Park            0.12
//   Idea Storm and Crash Test              8 bit music on medium  0.10
//   Inventor Showdown and the closing      Summer Sunday          0.10 (quieter)
//   the Invention Workshop                 Flowerbed Fields       0.14 (Frankenstein Builder's, because it is the same shed)
export const MUSIC = {
  map: { piece: 'flowerbed-fields', vol: 0.14 }, workshop: { piece: 'flowerbed-fields', vol: 0.14 },
  levels: [{ piece: 'summer-park', vol: 0.12 }, { piece: 'summer-park', vol: 0.12 }, { piece: 'eight-bit-medium', vol: 0.10 }, { piece: 'flowerbed-fields', vol: 0.14 },
    { piece: 'eight-bit-medium', vol: 0.10 }, { piece: 'summer-sunday', vol: 0.10 }, { piece: 'summer-sunday', vol: 0.10 }],
};

// ---- the levels ------------------------------------------------------------------------------------------------------------------------------
// at: the foot of the banner's pole [x, ground, z]; up: how tall the pole stands above it (DIRECTION.md section 7: Crazy Brief at the Brief Board,
// Idea Storm at Popper's tent, Frankenstein Builder at the child's shed, Crash Test at the Crash Dome, Inventor Showdown at the top of the tower and
// the closing at the fair stage; the opening, which the direction gives no banner, at the gate, played-only: QUESTIONS.md).
export const LEVELS = [
  { id: '0-opening', name: 'A hat for a fish', at: [GATE.x - 2.2, 0, GATE.z - 3.4], up: 6.6,   /* PROUD-PLAN item 7: taller (was 5.2), clear of Frankenstein Builder's banner on the nearer map */ replay: 'at=ride' },
  { id: '1-crazy-brief', name: 'Crazy Brief', at: [BRIEF_BOARD.x + 0.9, 0, BRIEF_BOARD.z + 0.9], up: 5.0 },
  { id: '2-idea-storm', name: 'Idea Storm', at: [TENT.x - TENT.r - 0.6, 0, TENT.z], up: 7.2 },
  { id: '3-frankenstein-builder', name: 'Frankenstein Builder', at: [SHEDS.child.x + SHEDS.child.w / 2 - 0.3, 0, SHEDS.child.z + SHEDS.child.d / 2 + 0.6], up: 4.2 },
  { id: '4-crash-test', name: 'Crash Test', at: [DOME.x + DOME.r * 0.7, 0, DOME.z + DOME.r * 0.7 + 1.0], up: 5.6 },
  { id: '5-inventor-showdown', name: 'Inventor Showdown', at: [TOWER.x2 + 0.5, TOWER.top - 4.6, TOWER.face + 0.4], up: 2.4 },   // PROUD-PLAN item 7: 3 units lower (was TOWER.top - 1.6), so that the banner never covers the clock
  { id: '6-prize-giving', name: 'The Prize-Giving', at: [STAGE.x + STAGE.w / 2 + 0.2, 0, STAGE.z + STAGE.d / 2], up: 10.0 },
];
const N = LEVELS.length, page = (i) => `../levels/${LEVELS[i].id}/index.html`, byPart = (part) => LEVELS.findIndex((L) => L.id === part);
// the Invention Workshop, the creative play (PART-2-PLAN.md, section 7.6): a number of its own that is never in LEVELS, has no banner and never enters the list of finished steps
const WORKSHOP = N, WORKSHOP_PART = '7-invention-workshop';
const HOUR_OF = [HOURS.opening + 0.5, HOURS.brief, HOURS.storm, HOURS.build, HOURS.crash, HOURS.showdown, HOURS.prize];

// the words: WORDS-WRITTEN.md items 41 to 45, and the small buttons' words that every game uses (NEW-WORDS.md)
const W = {
  title: 'Impossible Inventions', yardMap: 'Yard map', world: 'World map',
  reset: 'Start a new game',
  musicOn: 'Music on', musicOff: 'Music off',
  locked: (first) => `${first} comes first, so this banner is not open yet.`,
  next: (lv) => `Next is ${lv}. Click its banner.`,
  notReady: (inv) => `${inv} is not ready for Pickle yet. You can go back into any level to change it.`,
  all: 'The fair is over, and you can play any level again. The round button with the globe goes to the world map.',
  closeBack: 'Click anywhere to go back to the map.',   // WORDS-WRITTEN.md, "Proud test, round 2", item 1
};

// ---- what is remembered ------------------------------------------------------------------------------------------------------------------------
const GAME_KEY = record.GAME_KEY, m8 = mission('inv');
const isObj = (o) => o && typeof o === 'object' && !Array.isArray(o);
const readDone = () => { try { const v = JSON.parse(localStorage.getItem(GAME_KEY) || 'null'); const d = Array.isArray(v) ? v : isObj(v) && Array.isArray(v.done) ? v.done : [];
  return [...new Set(d.filter((i) => Number.isInteger(i) && i >= 0 && i < N))].sort((a, b) => a - b); } catch (e) { return []; } };
const writeDone = (d) => { try { if (d) localStorage.setItem(GAME_KEY, JSON.stringify({ done: d })); else localStorage.removeItem(GAME_KEY); } catch (e) { /* the levels still play */ } };
let played = readDone();
const has = (i, list = played) => list.includes(i);
const isOpen = (i, list = played) => { for (let k = 0; k < i; k++) if (!list.includes(k)) return false; return true; };
const firstOpen = (list = played) => { for (let k = 1; k < N; k++) if (!list.includes(k)) return k; return -1; };
const recNow = () => record.read();
const invName = (rec) => { const n = rec.build && Array.isArray(rec.build.name) ? rec.build.name.filter(Boolean).join(' ') : ''; return n ? `The ${n}` : 'The invention'; };
const notReady = (rec, list) => { if (!list.includes(5)) return false; const s = isObj(rec.showdown) ? rec.showdown : {}, f = isObj(s.final) ? s.final : null;
  const ros = f && f.rosette ? f.rosette : s.rosette; return ros === 'workshop' || (f && f.rider && f.rider !== 'pickle'); };

// ---- what Florence says on the map, made from the same record as the picture ------------------------------------------------------------------------
function florence(list, rec) { const nx = firstOpen(list), nr = notReady(rec, list);
  if (nx < 0) return nr ? W.notReady(invName(rec)) : W.all;
  if (nr) return `${W.notReady(invName(rec))} ${W.next(LEVELS[nx].name)}`;
  return W.next(LEVELS[nx].name); }
const whyLocked = (i, list) => { for (let k = 0; k < i; k++) if (!list.includes(k)) return W.locked(LEVELS[k].name); return ''; };

let map = null, busy = false, quiet = false, ending = false, guardUntil = 0, sayTimer = 0, life = null, look = null;
let playing = -1, frame = null, ended = -1, back = -1, watcher = 0;

// ---- the page ------------------------------------------------------------------------------------------------------------------------------
setPlace({ number: 8, town: W.title, level: '', label: '' });
document.body.insertAdjacentHTML('beforeend', '<div class="play ui" id="play" hidden><div id="hold"></div></div>');
const app = document.querySelector('.app');
const musicBtn = btn(musicOn() ? W.musicOn : W.musicOff, 'quiet', () => { setMusic(!musicOn()); musicBtn.textContent = musicOn() ? W.musicOn : W.musicOff; music(); });
const mapButtons = document.createElement('div'); mapButtons.className = 'corner'; mapButtons.id = 'corner';
const discBtn = btn(DISCOVERIES.words.myDiscoveries, 'quiet', () => showDiscoveries());
const createBtn = btn(word('create'), 'quiet', () => goOnCreating());
const resetBtn = btn(W.reset, 'quiet', () => startAgain());
mapButtons.append(discBtn, createBtn, resetBtn, musicBtn);
const seeButtons = () => { discBtn.style.display = hasDiscoveries({ id: 'inv', D: DISCOVERIES }) ? '' : 'none'; createBtn.style.display = m8.everComplete() ? '' : 'none'; resetBtn.style.display = played.length || m8.everComplete() ? '' : 'none'; };
$('view').append(mapButtons);
// the discovery book: what has been found, opened by "My discoveries" until the mission has been completed and from the postcard's sheet afterwards
const disc = discoveries(DISCOVERIES, { button: (label, kind, onClick) => btn(label, kind === 'sun' ? 'sun' : 'quiet', onClick), names: NAMES });
// the round globe button at the top left of the map goes to the world map screen; over a level the round map button goes back to the yard map
cornerButton({ into: $('view'), icon: 'world', says: W.world, label: W.world, buttonClass: 'btn sun', map: () => { if (busy || performance.now() < guardUntil) return; location.href = '../../world/index.html?from=inv'; } });
cornerButton({ into: $('play'), buttonClass: 'btn sun', label: W.yardMap, says: W.yardMap, map: () => leave() });
// what can be pressed on the map: the banners that can be played and the small buttons; the one next press is the banner of the first level not yet played
// (BUILDER-RULES.md section 10, item 3). Over the night scene only the yellow button in Florence's band can be the next press
const bannerOff = (el) => el.classList.contains('away') || busy || quiet;
watchPressable({ press: '.plate.iib.open, .plate.iib.played, #corner .btn, #tray .btn', next: '.plate.iib.ii-next, #tray .btn.sun', off: (el) => (el.matches('.plate') && bannerOff(el)) || (!!el.closest('#corner') && busy) });

// ---- the yard map scene ------------------------------------------------------------------------------------------------------------------------
// PROUD-PLAN item 7: the map's own camera, lower and nearer than the yard's CAMERAS.map ([-44, 44, 50] at [1.5, 0, -3], fov 34), aimed at the Round
const MAPCAM = { eye: [-34.2, 15, 36.4], at: [-3, 1.6, 0], fov: 40 };   // tried in pictures/pr7-t1 to pr7-t3
try { if (QS.has('mapcam')) Object.assign(MAPCAM, JSON.parse(QS.get('mapcam'))); } catch (e) { /* a test's camera only */ }
const MAP_HAZE = 0.5;   // PROUD-PLAN item 7: the fog at half its strength at every hour
const POLE = () => new THREE.MeshLambertMaterial({ color: '#7a5236' });
function makeMap(rec, list) {
  const s = newScene(40); const top = list.length ? Math.max(...list) : 0;
  const mark = list.includes(0) ? rec.mark : null;
  const yard = buildYard(s, { hour: HOUR_OF[top], paint: mark ? mark.paint : undefined, stamp: mark ? mark.stamp : undefined });
  Object.assign(s, { eye: [...MAPCAM.eye], at: [...MAPCAM.at], fov: MAPCAM.fov, minAspect: 1.6 });
  if (s.scene.fog && s.scene.fog.density) s.scene.fog.density *= MAP_HAZE;
  const Mp = { s, yard, banners: [], marks: null, top };
  for (let i = 0; i < N; i++) { const L = LEVELS[i];
    const pole = cyl(yard.root, L.at[0], L.at[1], L.at[2], 0.09, 0.11, L.up, POLE(), { seg: 8 }); pole.castShadow = true;
    const knob = new THREE.Mesh(new THREE.SphereGeometry(0.2, 10, 8), M(COL.copper || '#c0703f', { shine: 80 })); knob.position.set(L.at[0], L.at[1] + L.up + 0.1, L.at[2]); yard.root.add(knob);
    const p = plate(s, '', [L.at[0], L.at[1] + L.up, L.at[2]], 'iib');
    p.el.addEventListener('click', () => clickBanner(i)); p.el.addEventListener('pointerenter', () => { if (!p.el.classList.contains('away')) sound('tick', { toy: true, gain: 0.6 }); });
    Mp.banners.push({ i, p, pole, knob, key: '' }); }
  Mp.marks = buildMarks(Mp, rec, list);
  s.tick = (t, dt) => { yard.tick(t, dt); Mp.marks.tick(t, dt); };
  return Mp; }

// ---- the marks of the child's work (DIRECTION.md section 5), each its own group so that it can grow in when the child comes back --------------------
function buildMarks(Mp, rec, list) {
  const { yard } = Mp, root = group(yard.root), groups = {}, ticks = [], h = (i) => list.includes(i);
  const G = (i) => { const g = group(root); groups[i] = g; return g; };
  // 1. the child's brief card hangs on the Brief Board (a cream card with its three rule tickets; the card itself is read in Crazy Brief)
  const g1 = G(1); if (h(1)) { const face = yard.court.boardFace, card = group(face, 0, 0.45, 0.05);
    box(card, 0, 0, 0, 0.92, 1.18, 0.03, M('#fbf3e4')); box(card, 0, 0.62, 0.02, 0.36, 0.12, 0.04, M('#8a8f99', { shine: 60 }));
    const rules = Array.isArray(rec.brief && rec.brief.rules) ? rec.brief.rules : []; rules.slice(0, 3).forEach((r, k) => box(card, 0, 0.18 - k * 0.3, 0.025, 0.72, 0.2, 0.02, M(['#f0b48c', '#bfe0d6', '#d8c8ec'][k])));
    g1.userData.card = card; }
  // 2. the drawings of the ideas the child threw out, pinned along the foot of the Wall of Glorious Flops
  const g2 = G(2); if (h(2)) { const out = Array.isArray(rec.storm && rec.storm.out) ? rec.storm.out : []; const WF = WALL_OF_FLOPS;
    out.slice(0, 6).forEach((id, k) => { const x = WF.x1 + 2.6 + k * 1.6, sheet = group(g2, x, 0.55, WF.z + 0.3); box(sheet, 0, 0, 0, 0.9, 0.7, 0.03, M('#fbf8f0')); box(sheet, 0, 0.02, 0.02, 0.5, 0.06, 0.01, M('#d8473a')); box(sheet, 0.1, -0.14, 0.02, 0.3, 0.05, 0.01, M('#26355e')); sheet.rotation.z = (k % 2 ? 1 : -1) * 0.06; }); }
  // 3. the prototype on its trolley outside the shed, in the child's colour (moved to the tower once the Showdown fixes it there)
  const g3 = G(3); const build = rec.build || {};
  if (h(3) && !h(5)) { const S0 = SHEDS.child, at = [S0.x - 1.2, 0, S0.z - S0.d / 2 - 1.5];
    const trolley = group(g3, at[0], 0, at[2]); box(trolley, 0, 0.12, 0, 1.4, 0.12, 1.0, M('#6e4a2e')); for (const [dx, dz] of [[-0.55, -0.38], [0.55, -0.38], [-0.55, 0.38], [0.55, 0.38]]) cyl(trolley, dx, 0, dz, 0.07, 0.07, 0.1, M('#2a2a33'));
    try { const inv = invention(trolley, { wayUp: build.wayUp, seat: build.seat, extras: build.extras || [] }, { scale: 0.42 }); inv.root.position.set(0, 0.2, 0); if (inv.tick) ticks.push(inv.tick); g3.userData.inv = inv; } catch (e) { /* the trolley stands empty */ } }
  // 4. Crash Test: puddles outside the dome
  const g4 = G(4); if (h(4)) { const water = new THREE.MeshPhongMaterial({ color: '#8fb8d0', shininess: 120, specular: new THREE.Color('#ffffff'), transparent: true, opacity: 0.8 });
    for (const [dx, dz, r] of [[1.2, 1.4, 0.9], [-1.6, 2.0, 0.6], [2.6, 2.6, 0.5]]) { const pd = new THREE.Mesh(new THREE.CircleGeometry(r, 24), water); pd.rotation.x = -Math.PI / 2; pd.position.set(DOME.x + DOME.r + dx, 0.03, DOME.z + dz); pd.scale.set(1.4, 1, 1); g4.add(pd); } }
  // 5. Inventor Showdown: the invention fixed to the tower, hung from the beam
  const g5 = G(5); if (h(5)) { const bx = TOWER.beam.x, bz = TOWER.face + TOWER.beam.out - 0.25;
    try { const inv = invention(g5, { wayUp: build.wayUp, seat: build.seat, extras: build.extras || [] }, { mode: 'tower', ropeTop: TOWER.beam.y - 0.32, lift: 0.62 }); inv.root.position.set(bx, 0, bz); if (inv.tick) ticks.push(inv.tick); g5.userData.inv = inv; } catch (e) { /* nothing hangs */ } }
  // 6. the closing: a rosette pinned to the shed door (the lanterns and the loft window are lit by the night's light)
  const g6 = G(6); if (h(6)) { const S0 = SHEDS.child, ros = group(g6, S0.x - 0.9 + 0.4, 1.75, S0.z - S0.d / 2 - 0.12);
    const disc = new THREE.Mesh(new THREE.CircleGeometry(0.26, 20), M('#d8473a', { side: THREE.DoubleSide })); disc.rotation.y = Math.PI; ros.add(disc);
    const mid = new THREE.Mesh(new THREE.CircleGeometry(0.12, 16), M('#fbf3e4', { side: THREE.DoubleSide })); mid.rotation.y = Math.PI; mid.position.z = -0.01; ros.add(mid);
    for (const sx of [-1, 1]) { const tail = box(ros, sx * 0.09, -0.36, 0.0, 0.1, 0.34, 0.02, M('#26355e')); tail.rotation.z = sx * 0.25; } }
  const tick = (t, dt) => { for (const f of ticks) f(t, dt); };
  // the things that can be looked at closely on the map: the brief card, the Wall of Glorious Flops and the prototype (DIRECTION.md section 7)
  const close = [];
  // PROUD-PLAN item 8: the close look faces the Brief Board squarely from the south, about 4 units from its face, and the real brief card is laid over it
  if (h(1)) { const nx = Math.sin(BRIEF_BOARD.ry), nz = Math.cos(BRIEF_BOARD.ry), cy = 1.3;
    close.push({ obj: yard.court.board, eye: [BRIEF_BOARD.x + nx * 4.2, cy + 0.15, BRIEF_BOARD.z + nz * 4.2], at: [BRIEF_BOARD.x, cy, BRIEF_BOARD.z], card: g1.userData.card, brief: rec.brief, paint: rec.mark && rec.mark.paint }); }
  close.push({ obj: yard.wall.group, eye: [(WALL_OF_FLOPS.x1 + WALL_OF_FLOPS.x2) / 2 - 3, 3.4, WALL_OF_FLOPS.z + 9], at: [(WALL_OF_FLOPS.x1 + WALL_OF_FLOPS.x2) / 2, 1.6, WALL_OF_FLOPS.z] });
  // PROUD-PLAN round 2 item 7: the eye comes much nearer the prototype (was [S0.x - 4.6, 2.6, S0.z - S0.d / 2 - 5.6] to [S0.x - 1.2, 0.8, ...])
  if (g3.userData.inv) { const S0 = SHEDS.child; close.push({ obj: g3, eye: [S0.x - 3.1, 1.9, S0.z - S0.d / 2 - 3.8], at: [S0.x - 1.2, 0.75, S0.z - S0.d / 2 - 1.5] }); }   // round 2: the plan's start [-2.6, 1.7, -3.2] / at y 1.0 cut the trolley at the band
  if (g5.userData.inv) close.push({ obj: g5, eye: [TOWER.beam.x - 5, 12, TOWER.face + 12], at: [TOWER.beam.x, 10, TOWER.face] });
  return { groups, tick, close }; }

// ---- the banners: their state, and where they stand ----------------------------------------------------------------------------------------------
function styleBanners(Mp) { const nx = firstOpen();
  for (const b of Mp.banners) { const i = b.i, st = has(i) ? 'played' : isOpen(i) ? 'open' : 'locked', key = `${st}${i === nx ? '-next' : ''}`;
    const show = i > 0 || has(0); b.p.el.style.display = show ? '' : 'none'; b.pole.visible = show; b.knob.visible = show;
    if (b.key === key) continue; b.key = key;
    b.p.el.className = `plate iib ${st}${i === nx ? ' ii-next' : ''}${busy ? ' away' : ''}`;
    b.p.el.innerHTML = `<span class="nm">${esc(LEVELS[i].name)}</span>${st === 'played' ? '<i class="tick" aria-hidden="true"></i>' : ''}`;
    b.p.el.setAttribute('aria-label', LEVELS[i].name); b.p.el.setAttribute('role', st === 'locked' ? 'img' : 'button'); } }
function showBanners(on) { if (!map) return; for (const b of map.banners) b.p.el.classList.toggle('away', !on); }

// ---- showing the map, and coming back from a level -------------------------------------------------------------------------------------------------
function say(text, hold = 0) { clearTimeout(sayTimer); ui({ step: '', say: [text], tray: [], over: '' });
  if (hold) sayTimer = setTimeout(() => { if (playing < 0 && !busy) ui({ step: '', say: [florence(played, recNow())], tray: [], over: '' }); }, hold); }
function showMap(from = -1) {
  const rec = recNow(); played = readDone();
  app.classList.remove('asleep'); $('play').hidden = true; $('hold').replaceChildren();
  if (life) { try { life.stop(); } catch (e) { /* nothing to stop */ } life = null; }
  look = null; closeCard(); setQuiet(false); seeButtons(); map = makeMap(rec, played); setScene(map.s);
  life = alive(map.yard, { busy: () => busy || quiet || playing >= 0 });
  styleBanners(map); say(florence(played, rec));
  try { ambience(played.includes(6) ? 'night' : 'morning'); } catch (e) { /* no sound */ }
  if (from >= 0 && from < N) glideTo(from); else finishShow(); }
// the camera glides for about three seconds to the level's place while its mark appears, and then glides back; nothing can be clicked meanwhile
const lerpN = (a, b, k) => a + (b - a) * k, mixV = (a, b, k) => a.map((v, j) => lerpN(v, b[j], k));
function glide(to, sec) { const s = map.s, from = { eye: [...s.eye], at: [...s.at], fov: s.fov };
  return tw(sec, (k) => { const e = ease(k); s.eye = mixV(from.eye, to.eye, e); s.at = mixV(from.at, to.at, e); s.fov = lerpN(from.fov, to.fov, e); fit(); }); }
const wait = (sec) => tw(sec, () => {});
let glides = 0;
async function glideTo(i) { busy = true; document.body.classList.add('ii-gliding'); showBanners(false); const me = ++glides, T0 = performance.now(), L = LEVELS[i];
  const p = [L.at[0], L.at[1] + 1.5, L.at[2]], dir = [MAPCAM.eye[0] - MAPCAM.at[0], MAPCAM.eye[1] - MAPCAM.at[1], MAPCAM.eye[2] - MAPCAM.at[2]], len = Math.hypot(...dir), k = 22 / len;
  const g = map.marks.groups[i]; if (g) g.scale.set(1, 0.001, 1);
  await glide({ eye: [p[0] + dir[0] * k, p[1] + dir[1] * k, p[2] + dir[2] * k], at: p, fov: MAPCAM.fov }, 1.1); if (me !== glides) return;
  chime(); await tw(0.8, (q) => { if (g) g.scale.set(1, Math.max(0.001, ease(q)), 1); }); if (g) g.scale.set(1, 1, 1); if (me !== glides) return;
  window.game.halfway = true; await holdForPicture(); window.game.halfway = false;
  await wait(0.2); if (me !== glides) return;
  await glide({ eye: [...MAPCAM.eye], at: [...MAPCAM.at], fov: MAPCAM.fov }, 1.1); if (me !== glides) return;
  window.game.lastGlide = (performance.now() - T0) / 1000; finishShow(); }
const holdForPicture = () => new Promise((go) => { if (!window.game.hold) return go(); const w = () => { if (!window.game.hold) go(); else setTimeout(w, 100); }; w(); });
function finishShow() { busy = false; document.body.classList.remove('ii-gliding'); if (!map) return; for (const g of Object.values(map.marks.groups)) g.scale.set(1, 1, 1);
  for (const b of map.banners) b.key = ''; styleBanners(map); showBanners(true); say(florence(played, recNow()));
  guardUntil = performance.now() + 600; window.game.mapShown++; music(); disc.refresh(); seeButtons(); }

// ---- looking closely at the brief card, the Wall of Glorious Flops or the prototype: one click goes close, the next click anywhere comes back ----------
const ray = new THREE.Raycaster(), ptr = new THREE.Vector2();
view.addEventListener('click', async (e) => { if (!map || playing >= 0 || busy || quiet || performance.now() < guardUntil) return; if (e.target.closest && e.target.closest('button, .plate, [data-press], .ask')) return;
  if (look) { const back = look; look = null; closeCard(); busy = true; await glide({ eye: [...MAPCAM.eye], at: [...MAPCAM.at], fov: MAPCAM.fov }, 0.9); busy = false; poles(true); showBanners(true);
    for (const r of back.hid || []) r.visible = true; back.hid = []; say(florence(played, recNow())); return; }
  const r = canvas.getBoundingClientRect(); ptr.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1); ray.setFromCamera(ptr, cam);
  for (const c of map.marks.close) { const hit = ray.intersectObject(c.obj, true)[0]; if (!hit) continue; look = c; busy = true; showBanners(false); poles(false); say(W.closeBack);
    // PROUD-PLAN round 2 item 7: at the Wall of Glorious Flops, every person of the yard who stands within 3.5 units south of the wall is put away during the look
    c.hid = []; if (c.obj === map.yard.wall.group) for (const p of Object.values(map.yard.folk || {})) { if (!p || !p.root || !p.root.visible) continue; const v = p.root.getWorldPosition(new THREE.Vector3()), dz = v.z - WALL_OF_FLOPS.z;
      if (dz >= 0 && dz <= 3.5 && v.x > WALL_OF_FLOPS.x1 - 1 && v.x < WALL_OF_FLOPS.x2 + 1) { p.root.visible = false; c.hid.push(p.root); } } await glide({ eye: c.eye, at: c.at, fov: 40 }, 0.9); busy = false; if (c.card) openCard(c); window.game.looked++; return; } });
// PROUD-PLAN item 8: the real brief card (yard/brief-card.js), with the child's rules as they are in the record, laid over the board's card on the screen
let lookCard = null;
// PROUD-PLAN item 8: the banners' poles are put away during a close look, so that no post crosses the board (they come back with the banners)
const poles = (on) => { if (map) for (const b of map.banners) { b.pole.visible = on; b.knob.visible = on; } };
function openCard(c) { closeCard(); c.card.visible = false; lookCardOf = c; const r = canvas.getBoundingClientRect(), vr = view.getBoundingClientRect(), v = c.card.getWorldPosition(new THREE.Vector3()); v.y += 0.59;   // the card's box stands on its group's point, 1.18 tall
  const [x, y] = project(v.x, v.y, v.z, r), top = project(v.x, v.y + 0.59, v.z, r)[1], bot = project(v.x, v.y - 0.59, v.z, r)[1];
  const b = c.brief || {}; lookCard = briefCard(view, { who: b.who || 'pickle', need: b.need || 'loft', rules: Array.isArray(b.rules) ? b.rules : [] }, { paint: c.paint, width: 260 });
  Object.assign(lookCard.el.style, { position: 'absolute', zIndex: 3, pointerEvents: 'none', left: `${Math.round(x - vr.left - 130)}px`, top: `${Math.round(Math.max(12, (top + bot) / 2 - vr.top - lookCard.el.offsetHeight / 2))}px` }); }
let lookCardOf = null;
function closeCard() { if (lookCard) { lookCard.el.remove(); lookCard = null; } if (lookCardOf) { lookCardOf.card.visible = true; lookCardOf = null; } }

// ---- the night scene, "My discoveries" and "Start a new game" (PART-2-PLAN.md, sections 8.1 and 8.2) --------------------------------------------------
// quiet: the banners, their poles and knobs, the small buttons, both round buttons and the band's own sentence are out of sight, and nothing in the yard answers
function setQuiet(on) { quiet = on; if (on) document.body.dataset.iiQuiet = ''; else delete document.body.dataset.iiQuiet; poles(!on); if (on) { clearTimeout(sayTimer); ui({ step: '', say: [], tray: [], over: '' }); } }
// the yard as it is when every level is done, at 20:30, behind the reveal, "My discoveries" and the question about a new game
function nightScene() { playing = -1; clearInterval(watcher); frame = null; app.classList.remove('asleep'); $('play').hidden = true; $('hold').replaceChildren();
  if (life) { try { life.stop(); } catch (e) { /* nothing to stop */ } life = null; } look = null; closeCard(); busy = false; document.body.classList.remove('ii-gliding');
  if (!map || map.top !== 6) { map = makeMap(recNow(), LEVELS.map((L, i) => i)); setScene(map.s); } try { ambience('night'); } catch (e) { /* no sound */ } setQuiet(true); music(); }
// from the yard map: the map that is there, made quiet. When this attempt is complete that is the night scene itself
function showDiscoveries() { if (busy || quiet || look) return; if (m8.everComplete()) setQuiet(true);
  myDiscoveries({ id: 'inv', rewards: { ...REWARDS, line: lineFor(recNow()) }, D: DISCOVERIES, names: NAMES, openBook: () => disc.book(), onDone: wake }); }
const wake = () => { setQuiet(false); say(florence(played, recNow())); guardUntil = performance.now() + 600; };
// the Invention Workshop, opened from the yard map: leaving it comes back to the map
async function goOnCreating() { if (busy || quiet || look || playing >= 0) return; await workshop(); showMap(); }
// a finished game: the night scene with the three equal choices (PART-2-PLAN.md, section 8.3, point 4)
function choices() { nightScene(); finishedChoices({ id: 'inv', D: DISCOVERIES, keys: KEYS, rewards: { ...REWARDS, line: lineFor(recNow()) }, names: NAMES, onCreate: async () => { await workshop(); choices(); }, onReplay: again, onMap: () => showMap() }); }
async function startAgain() { if (busy || quiet || look) return; setQuiet(true); if (!await askReplay({ id: 'inv', D: DISCOVERIES, keys: KEYS, onReplay: again })) wake(); }
// a replay is confirmed: the shared record has cleared this attempt and kept the rewards; two marks of the game's own go too, and the new attempt begins in the yard
function again() { played = []; try { localStorage.removeItem('inventions.ride.seen'); sessionStorage.removeItem('inventions.build.stand'); } catch (e) { /* nothing more to forget */ } back = -1; setQuiet(false); beginGame(); }

// ---- the ending (PART-2-PLAN.md, section 6.4), in the shared order. It goes on from the part that was reached ------------------------------------------------
let waiting = null; const until = (what) => new Promise((res) => { waiting = { what, res }; });
async function runEnding() { ending = true; music();
  await closing({ id: 'inv', D: DISCOVERIES, steps: {
    creative: () => workshop(),
    debrief: () => { const p = until('debriefed'); open(6, 'seg=debrief', true); return p; },
    questions: () => { const p = until('asked'); if (playing !== 6) open(6, 'seg=debrief&at=q1', true); return p; },
    reveal: showReveal,
    farewell: () => { const p = until('next'); open(6, 'seg=farewell', true); return p; } } });
  location.href = '../../world/index.html?from=inv'; }
async function showReveal() { const picture = await postcardPicture(); nightScene(); await breath({ sec: 0.5 }); return reveal({ ...REWARDS, line: lineFor(recNow()), picture, stamped: m8.stamped() }); }
// the child's own photograph on a canvas of the postcard's size, or the ready-made postcard when none was kept or it cannot be read
async function postcardPicture() { try { const v = JSON.parse(localStorage.getItem(POSTCARD_KEY) || 'null'); if (!v || v.v !== 1 || typeof v.jpeg !== 'string') return REWARDS.picture;
    const i = new Image(); i.src = v.jpeg; await i.decode(); const c = document.createElement('canvas'); c.width = 1120; c.height = 720; const x = c.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(i, 0, 0, 1120, 720); return c; } catch (e) { return REWARDS.picture; } }

// ---- clicking a banner -------------------------------------------------------------------------------------------------------------------------
const counts = { decisions: 0, banners: 0 };
function clickBanner(i) { if (playing >= 0 || busy || performance.now() < guardUntil || !map) return; const b = map.banners[i]; counts.banners++;
  if (!isOpen(i) && !has(i)) { sound('tick', { gain: 0.7 }); b.p.el.classList.remove('flap'); void b.p.el.offsetWidth; b.p.el.classList.add('flap'); say(whyLocked(i, played), 3500); return; }
  counts.decisions++; sound('pock', { gain: 0.5 }); busy = true; showBanners(false);
  // the Prize-Giving is the end of this attempt until its photograph has been taken; after that its banner plays it again as it always was
  setTimeout(() => { busy = false; if (i === 6 && endingWaits('inv')) { runEnding(); return; } open(i, i === 0 ? LEVELS[0].replay : i === 6 && !m8.isComplete() ? 'seg=ride' : ''); }, 350); }

// ---- playing a level ------------------------------------------------------------------------------------------------------------------------
// The level's own page in a frame that fills the page. Its address carries speed and fx from this page's address. extra is a piece of the level's
// own address. whole: the opening of a new game, with its title screen, world map and ride, and no round map button until the yard appears.
function open(i, extra = '', whole = false) { showFrame(i, page(i), LEVELS[i].name, extra, whole); }
// the Invention Workshop in the same frame. It gives back a promise that is kept when the child leaves it, by its own button or by the round map button
let workshopLeft = null;
function workshop() { showFrame(WORKSHOP, `../levels/${WORKSHOP_PART}/index.html`, ''); return new Promise((res) => { workshopLeft = res; }); }
function leaveWorkshop() { const res = workshopLeft; workshopLeft = null; playing = -1; clearInterval(watcher); frame = null; if (res) res(); }
function showFrame(i, src, title, extra = '', whole = false) { playing = i; ended = -1; try { ambience(''); } catch (e) { /* no sound */ } if (life) { try { life.stop(); } catch (e) { /* nothing */ } life = null; } map = null;
  const q = new URLSearchParams(); for (const k of ['speed', 'fx', 'plain', 'fps', 'disc']) if (QS.has(k)) q.set(k, QS.get(k));
  frame = document.createElement('iframe'); frame.title = title; const f = frame; f.addEventListener('load', () => hearPress(f));
  const qs = [q.toString(), extra].filter(Boolean).join('&'); frame.src = `${src}${qs ? `?${qs}` : ''}`; $('hold').replaceChildren(frame);
  $('play').classList.toggle('whole', whole); $('play').hidden = false; app.classList.add('asleep'); setScene(empty); music();
  clearInterval(watcher); watcher = setInterval(watch, 250); }
// while the opening shows its title screen, the world map or the ride, the page has no controls; the round map button comes when the yard appears
function watch() { if (playing !== 0 || !frame) return; try { const ph = frame.contentWindow.fair && frame.contentWindow.fair.phase, t = frame.contentDocument.body.dataset.worldTitle === 'on' || frame.contentDocument.body.dataset.brief === 'on';
  $('play').classList.toggle('whole', t || ['boot', 'title', 'map', 'ride'].includes(ph)); } catch (e) { /* not yet loaded */ } }
function levelEnded(i) { if (i < 0) return; ended = i; const d = readDone(); if (!d.includes(i)) writeDone([...d, i].sort((a, b) => a - b)); played = readDone(); }
// back to the yard map: the frame is taken away, and the map shows what the level added
function leave() { if (playing === WORKSHOP) { leaveWorkshop(); return; } if (playing < 0) return; const was = playing; playing = -1; clearInterval(watcher); frame = null; showMap(ended === was ? was : -1); music(); }
addEventListener('message', (e) => { if (!frame || e.source !== frame.contentWindow || !isObj(e.data) || !e.data.impossibleInventions) return;
  if (e.data.part === WORKSHOP_PART) { if (playing === WORKSHOP && e.data.impossibleInventions === 'left') leaveWorkshop(); return; }
  const i = byPart(e.data.part); if (i !== playing) return; const what = e.data.impossibleInventions;
  if (waiting && waiting.what === what) { const w = waiting; waiting = null; w.res(); return; }
  if (what === 'end') levelEnded(i);
  // the final challenge is over: the invention has done its job and has been photographed. What was found up to now decides the stamp
  else if (what === 'complete') { levelEnded(i); m8.complete(DISCOVERIES); }
  else if (what === 'next') { levelEnded(i);
    if (i === 6 && e.data.seg === 'ride') { runEnding(); return; }
    if (i === 2 && back === 3) { back = -1; open(3); return; }
    leave(); }
  // "Fetch more parts from the tent" in Frankenstein Builder: Idea Storm opens, and when it ends Frankenstein Builder opens again with its stand kept
  else if (what === 'fetch' && i === 3) { back = 3; open(2); } });
// an empty scene that costs nothing to draw, behind a level while it is played
const empty = (() => { const s = newScene(10, {}); Object.assign(s, { eye: [0, 3, 10], at: [0, 3, 0], fov: 40, still: true }); return s; })();

// ---- music ------------------------------------------------------------------------------------------------------------------------------------------
let heard = false, begun = false;
// BUILD-PLAN section 2.19, MU-a and MU-d: how full the music is. 0 in the opening of a new game until the child's first press; then 1, 2 from two finished levels, 3 from four; the ending and the reward are always 3
function fullness() { const n = played.filter((i) => i > 0).length; stage(ending || n >= 4 || document.body.dataset.iiQuiet !== undefined && has(6) ? 3 : !begun && !played.length && playing <= 0 ? 0 : n >= 2 ? 2 : 1); }
const tune = () => (ending ? MUSIC.levels[6] : playing < 0 ? MUSIC.map : playing === WORKSHOP ? MUSIC.workshop : MUSIC.levels[playing]);
function music() { fullness(); if (!heard) return; const m = tune(); if (m) playPiece(m.piece, m.vol); else stopMusic(); }
const first = () => { if (playing === 0 && !begun) { begun = true; fullness(); } if (heard) return; heard = true; setTimeout(music, 50); };
addEventListener('pointerdown', first, true);
function hearPress(f) { try { f.contentWindow.addEventListener('pointerdown', first, true); } catch (e) { /* the music starts on the next press on the map */ } }
document.addEventListener('visibilitychange', () => hush(document.hidden));

// ---- what the play script reads ---------------------------------------------------------------------------------------------------------------------
const rectMid = (el) => { if (!el || !el.offsetParent) return null; const q = el.getBoundingClientRect(); if (!q.width) return null; return [Math.round(q.left + q.width / 2), Math.round(q.top + q.height / 2)]; };
window.game = { LEVELS, counts, mapShown: 0, hold: false, halfway: false, lastGlide: 0, looked: 0,
  record: () => { try { return localStorage.getItem(record.KEY); } catch (e) { return 'cannot be read'; } },
  get played() { return [...played]; }, get playing() { return playing; }, get ended() { return ended; }, get busy() { return busy; }, get calm() { return performance.now() >= guardUntil; }, get looking() { return !!look; }, get quiet() { return quiet; }, get ending() { return document.body.dataset.ending || null; }, stage: () => m8.stage(), stamped: () => m8.stamped(), share: () => disc.share(),
  say: () => ($('say') ? $('say').innerText.replace(/\s+/g, ' ').trim() : ''),
  bannerState: () => (map ? map.banners.map((b) => b.p.el.className.replace('plate iib ', '')) : []),
  targets: () => { const t = {}; if (map && playing < 0) for (const b of map.banners) t[`banner${b.i}`] = rectMid(b.p.el);
    for (const b of document.querySelectorAll('#play .press-corner-btn')) { const m = rectMid(b); if (m) t[W.yardMap] = m; }
    for (const b of document.querySelectorAll('.view .press-corner-btn')) { const m = rectMid(b); if (m) t[W.world] = m; }
    for (const b of document.querySelectorAll('#corner .btn, #tray .btn, .ms-cover .btn, .brief-go, .sh-offer button, .disc-book button')) { const k = b.textContent.trim(), m = rectMid(b); if (m || !t[k]) t[k] = m; }
    t.nextCount = document.querySelectorAll('[data-press="next"]').length;
    if (map && playing < 0) { const r = canvas.getBoundingClientRect(); for (const [k, c] of Object.entries({ board: map.marks.close[0], ...Object.fromEntries(map.marks.close.map((x, i) => [`close${i}`, x])) })) if (c) { const v = k === 'board' ? c.obj.getWorldPosition(new THREE.Vector3()).add(new THREE.Vector3(0, 1.2, 0)) : new THREE.Box3().setFromObject(c.obj).getCenter(new THREE.Vector3()); t[k] = project(v.x, v.y, v.z, r).map(Math.round); } }
    return t; },
  music: () => ({ heard, on: musicOn(), now: musicNow(), want: tune(), loudness: loudness(), state: musicState() }) };

// ---- the beginning -------------------------------------------------------------------------------------------------------------------------
// the ready-made record when levels 0 to n-1 are done (the briefs' sample paths), for ?map= and ?step=
const FIELDS = ['mark', 'brief', 'storm', 'build', 'crash', 'showdown'];
function readyBefore(n) { record.clear(); for (let k = 0; k < Math.min(n, FIELDS.length); k++) record.put(FIELDS[k], JSON.parse(JSON.stringify(record.READY[FIELDS[k]]))); writeDone(Array.from({ length: n }, (_, k) => k)); }
const jump = QS.has('step') ? Math.floor(+QS.get('step')) : NaN, mapAt = QS.has('map') ? Math.floor(+QS.get('map')) : NaN;
setScene(empty); start();
await playerReady;   // which child is playing in this browser (../../explorer/player.js), before any record is read
played = readDone(); seeButtons();
if (jump >= 0 && jump < N) { readyBefore(jump); played = readDone(); open(jump, QS.get('part') || (jump === 6 ? 'seg=ride' : ''), jump === 0); }
else if (mapAt >= 0 && mapAt < N) { if (!QS.has('keep')) readyBefore(mapAt + 1); showMap(); }
else if (QS.get('open') === 'replay' && m8.everComplete()) { nightScene(); await askReplay({ id: 'inv', D: DISCOVERIES, keys: KEYS, onReplay: again }) || (played.length ? showMap() : beginGame()); }
else if (QS.get('open') === 'create' && m8.everComplete()) { await workshop(); choices(); }
else if (endingWaits('inv')) runEnding();
// a child who finished the game before there were rewards gets the postcard and the badge once, and then the yard map
else if (has(6) && !m8.isComplete() && m8.attempt() === 1) { m8.complete(DISCOVERIES); await closing({ id: 'inv', D: DISCOVERIES, steps: { reveal: showReveal } }); showMap(); }
// a finished game opens on the three choices, unless something of a new attempt has been played
else if (m8.everComplete() && (m8.isComplete() || (!played.length && !m8.briefed()))) choices();
else if (played.length) showMap();
else beginGame();
// an attempt in which nothing has been played: the first begins with the title, the world map and the ride, a later one in the yard with its briefing
async function beginGame() { await offerStartHere({ name: W.title, then: location.href }); open(0, m8.attempt() > 1 ? 'at=arrive' : '', true); }
void fit; void resize;
