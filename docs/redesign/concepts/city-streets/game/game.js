// City Streets, the whole game: the start page that joins the six playable parts into one game of seven steps.
// It shows the district as car town, opens each part from its own folder in a frame, learns from the part that it has ended, opens the next part when the
// child presses the part's own button to go on, and shows which of the seven steps the child is on. It changes nothing in how a part plays or looks.
// Since Part 2 of the design bible (PART-2-PLAN.md, 28 Dec 2026) it also runs the ending: the goals on the bridge, the Street Studio, the Mission Debrief and the three
// questions, the postcard, the badge and the stamp, the farewell, and then the three choices. The shared code for that is in ../../explorer/.
// There is no score, no money, no stars, no timer and no way to fail. The record of the child's work (localStorage "citystreets.v1") is written and read by the
// parts themselves; this page only empties it when a new game starts, and fills it with a ready-made record when a step is opened directly for checking.
// Nothing is sent anywhere, and no outside file is loaded. EVERY WORD BELOW IS A PLACEHOLDER.
import { playerReady } from '../../explorer/player.js';
import { $, btn, ui, esc, setPlace } from '../../level-kit/shell.js';
import { newScene, setScene, start, QS } from '../../level-kit/stage.js';
import { B, group, fig, FAMILY } from '../../level-kit/blocks.js';
import { beep, jingle } from '../../level-kit/sound.js';
import { buildDistrict, districtLook } from '../district/district.js';
import { tag } from '../alive/alive.js'; import { aliveDistrict } from '../alive/district-things.js';   // everything a child sees responds (../ALIVE-PLAN.md)
import { playPiece, stop as stopMusic, isOn as musicOn, setOn as setMusic, hush, playing as musicNow, stage as musicStage, mood as musicMood, state as musicState, loudness } from '../../game/music.js';
import { breath } from '../../engage/breath.js'; import { setSpeed } from '../../engage/base.js';   // the music that listens (ENGAGE-NOTES.md)
import { mission } from '../../explorer/record.js'; import { closing, endingWaits } from '../../explorer/closing.js'; import { reveal, myDiscoveries, hasDiscoveries } from '../../explorer/reveal.js';
import { finishedChoices, askReplay } from '../../explorer/finished.js'; import { hasWorld, askReplaceWorld } from '../../explorer/creative.js'; import { briefing } from '../../explorer/briefing.js'; import { offerStartHere } from '../../explorer/start-here.js';
import { DISCOVERIES, REWARDS, KEYS, NAMES } from './rewards-data.js'; import { worldPicture } from '../street-studio/picture.js'; import { bus, somebody } from '../redesign-the-street/street.js';
import { cornerButton } from '../../pressable/pressable.js'; import { oneNext } from './click.js';   // what can be pressed pops out, and less clutter (../CLICK-AUDIT.md, 7 Dec 2026)

// ---- the seven steps, in the order of play -----------------------------------------------------------------------------------------------
// page is the part's own page, which is loaded from the part's own folder as it is. writes is what the part adds to the record
export const STEPS = [
  { id: 'opening', name: 'The town opens', page: '../opening-and-recap/index.html', writes: ['goal', 'goals'] },
  { id: 'traffic-detective', name: 'Traffic Detective', page: '../traffic-detective/index.html', writes: ['detective'] },
  { id: 'build-the-network', name: 'Plan the Bus Route', page: '../build-the-network/index.html', writes: ['route'] },
  { id: 'redesign-the-street', name: 'Redesign the Street', page: '../redesign-the-street/index.html', writes: ['street', 'streetMore'] },
  { id: 'shuttle-test', name: 'The Shuttle Test', page: '../shuttle-test/index.html', writes: ['shuttle'] },
  { id: 'morning-rush', name: 'Morning Rush', page: '../morning-rush/index.html', writes: ['rush'] },
  { id: 'closing', name: 'The town’s own goals', page: '../opening-and-recap/closing.html', writes: ['districtGoals'] },
];
const N = STEPS.length;
// The journey is shown once, after "Start" and before part 1: the world map and the bus ride from Eco Town. It is not one of the seven parts, it is not counted,
// and "Carry on" and "?step=" never show it. "?journey=off" leaves it out, for checking only
const PRELUDE = { name: 'The journey from Eco Town', page: '../journey/index.html' };

// ---- the music (7 Dec 2026): the owner has not chosen pieces for City Streets, so these are the four pieces the owner chose for Eco Town ------------
// The shared player is ../../game/music.js, the same one Eco Town uses. One piece plays at a time and loops; when the part changes, the old piece fades out
// as the new one fades in. The music begins with the child's first press, stops on the start screen as it does in Eco Town's town, pauses while the page is
// hidden, and the "Music on / Music off" button in the bar turns it off (the choice is shared with Eco Town and the start page). Neighbouring parts never play
// the same piece. The mood goes from the busy 8-bit piece in car town to the warmer pieces as the streets turn green. It is quieter than in Eco Town
// (0.16 against 0.22), and quieter still in the Shuttle Test, whose motor, brakes and rain are soft. To change a piece, change its name here. MUSIC.md says why
export const MUSIC = {
  journey: { piece: 'flowerbed-fields', vol: 0.16 },                // the bus leaves Eco Town with the tune of Eco Town's start page and of Land
  opening: { piece: 'eight-bit-medium', vol: 0.16 },                // car town at eight in the morning, busy and stuck
  'traffic-detective': { piece: 'summer-park', vol: 0.16 },         // looking carefully at the traffic, a steadier piece
  'build-the-network': { piece: 'eight-bit-medium', vol: 0.16 },    // a puzzle of stops and routes
  'redesign-the-street': { piece: 'summer-sunday', vol: 0.16 },     // the street turns green: trees, bikes and wide pavements
  'shuttle-test': { piece: 'eight-bit-medium', vol: 0.12 },         // the machine in the test hall, kept low under its soft sounds
  'street-studio': { piece: 'summer-sunday', vol: 0.16 },           // the same street as Redesign the Street
  'morning-rush': { piece: 'summer-park', vol: 0.16 },              // the busy Monday and the concert in the park
  closing: { piece: 'flowerbed-fields', vol: 0.16 },                // the brighter, greener town, ending on Eco Town's tune
};

// ---- the words (placeholders, written for this trial only) ---------------------------------------------------------------------------------
const W = {
  title: 'City Streets', sub: 'Make the streets work for everyone',
  open: 'This is City Streets, a town full of cars, and you can click “Start” to begin.', start: 'Start',
  soFar: (n) => `You have played ${n} of the 7 parts of City Streets.`, nextIs: (n, name) => `The next part is number ${n}, ${name}.`, carry: 'Carry on',
  all: 'You have played all seven parts of City Streets.', again: 'You can play the game again from the start.', playAgain: 'Play again from the start',
  squares: 'The seven parts', studio: 'Street Studio', goOn: 'Go on to the next part', back: 'Back to the start screen', partOf: (n) => `Part ${n} of 7`, world: 'World map',
  musicOn: 'Music on', musicOff: 'Music off', // the same words as the music button in Eco Town's game
  reset: 'Start a new game', found: 'My discoveries',
};

// ---- what is remembered ------------------------------------------------------------------------------------------------------------------
// RECORD is the record that the parts pass on. GAME is this page's own note of how many steps have ended. Both are kept on this device only, and every use of
// the device's memory may fail quietly: the game then still plays, each part falls back on its ready-made values, and nothing is carried from part to part
const RECORD = 'citystreets.v1', GAME = 'citystreets.game.v1';
let at = 0; function readAt() { at = 0; try { const v = JSON.parse(localStorage.getItem(GAME) || '0'); if (Number.isInteger(v) && v >= 0 && v <= N) at = v; } catch (e) { /* the game starts from the beginning */ } }
const save = () => { try { localStorage.setItem(GAME, JSON.stringify(at)); } catch (e) { /* the game goes on without it */ } };
const readRecord = () => { try { const r = JSON.parse(localStorage.getItem(RECORD) || '{}'); return r && typeof r === 'object' && !Array.isArray(r) ? r : {}; } catch (e) { return {}; } };
const writeRecord = (r) => { try { if (r) localStorage.setItem(RECORD, JSON.stringify(r)); else localStorage.removeItem(RECORD); } catch (e) { /* the parts still play without the record */ } };
// The ready-made record, used only when a step is opened directly with "?step=". Each field has the shape that its part writes, with the values of the sample
// path that the parts' own play scripts take: the goal "people cross safely", the bus line with the far homes and without the hospital, the sample street,
// the shuttle that passed everything it was tested on, and the far-homes bus stop with the three settings at the park gate
export const READY = {
  goal: 'crossing',
  // 11 Dec 2026: every goal tried in the opening and what it did to the street, as the opening writes it since 10 Dec 2026 (opening.js, finish). The numbers are the
  // opening's own results with all three goals tried, the same on three plays (../opening-and-recap/shelter-poster.js, OPENED)
  goals: { tried: ['cars', 'bus', 'crossing'], results: { cars: { cars: 52, busMin: null, crossed: 0, waiting: 11 }, bus: { cars: 33, busMin: 1, crossed: 0, waiting: 11 }, crossing: { cars: 20, busMin: 3, crossed: 11, waiting: 0 } } },
  detective: { asked: ['cars', 'vehicles', 'people'] },   // 7 Dec 2026: what the child asked Florence to count, for the Mission Debrief's second question
  route: { stops: ['Shops', 'School', 'Crossroads', 'Far homes', 'Offices'], servesFarHomes: true },
  street: ['walking', 'trees', 'cars', 'cars', 'bus', 'walking'], streetMore: { crossing: 0, shelter: 1, colour: 0 },
  shuttle: { passed: ['clear', 'rain', 'cones', 'cyclist', 'dog', 'crossing', 'dark', 'dog+dark', 'cyclist+rain'], notPassed: [], untested: ['fog', 'snow', 'ice'] },
  rush: { change: 'A second bus stop at the far homes', concert: ['Straight to the far homes and back, a bus every three minutes', 'The park road is closed to cars for the evening', 'The shuttles take people who cannot walk far'] },
  districtGoals: [],
};
// the record as it would stand when step i (counted from 0) begins: the ready-made work of the steps before it, and nothing from step i or later
const readyBefore = (i) => { const r = {}; STEPS.slice(0, i).forEach((s) => s.writes.forEach((k) => { r[k] = READY[k]; })); return r; };

let playing = -1, frame = null, ended = -1, tidier = null, pre = null, alone = false, studio = false, ending = false, choices = null, waiting = null;
const m = mission('roads');   // the attempt, what is finished, and the postcard, the badge and the stamp, which a replay never takes away

// ---- the page ------------------------------------------------------------------------------------------------------------------------------
setPlace({ number: 2, town: W.title, level: '' });
// 7 Dec 2026 (../CLICK-AUDIT.md): the bar that stood above every part is gone. One round button in the top left corner goes back to the start screen, and the
// seven squares show only on the start screen
document.body.insertAdjacentHTML('beforeend', '<div class="play ui" id="play" hidden><div id="hold" style="flex:1;min-height:0;display:flex"></div></div>');
// the title of the game on the start screen, as plain words over the picture (the kit no longer shows the pill that held it)
document.getElementById('view').insertAdjacentHTML('beforeend', '<div class="cs-home-title" id="homeTitle" data-told="picture" hidden></div>');
const app = document.querySelector('.app');
// the seven squares (PART-2-PLAN.md, section 9.2). A part that has been played is a small round yellow button with its tick: it plays that part by itself and comes
// back here, and the list of finished steps stays as it is. A part that has not been played is its number in plain ink
function squares(now) { const ol = document.createElement('ol'); ol.className = 'ui-progress'; ol.setAttribute('aria-label', W.squares);
  STEPS.forEach((s, i) => { const li = document.createElement('li'); li.title = s.name; if (i < at) { li.className = 'is-done'; const b = document.createElement('button'); b.type = 'button'; b.className = 'cs-again'; b.setAttribute('aria-label', s.name); b.dataset.step = i + 1; b.innerHTML = `${i + 1}<i>\u2713</i>`; b.onclick = () => open(i, '', true); li.append(b); } else { li.textContent = i + 1; if (i === now) li.className = 'is-now'; } ol.append(li); });
  return ol; }
const titleHtml = `<b class="n">2</b><span>${esc(W.title)}<small>${esc(W.sub)}</small></span>`;

// ---- the start screen: the district as the child first finds it, car town at eight in the morning --------------------------------------------
// The camera stands on the south side of Cross Street near the foot of the bridge and looks east to the clock tower. All four lanes are full of waiting cars,
// and the family stands on the pavement in front of them. The town itself is the shared district, unchanged
const car = (parent, x, z, c, dir) => { const g = group(parent, x, 0.12, z); g.rotation.y = dir > 0 ? 0 : Math.PI; B(g, 0, 0, 4.2, 1.9, 0.3, 0.9, c); B(g, -0.2, 0, 2.4, 1.7, 1.2, 0.8, '#cfd8e0'); for (const wx of [-1.3, 1.3]) for (const wz of [-0.85, 0.85]) B(g, wx, wz, 0.8, 0.3, 0, 0.8, '#1f2a44'); return tag(g, 'car'); };
// better is 0 for car town and 1 for the green scene (PART-2-PLAN.md, section 9.1): the same camera on the town as the child leaves it, with no queue, one green bus
// coming along Cross Street, four people on the pavements, and the family in the same place
function makeHome(better = 0) { const look = districtLook({ better, night: 0, view: 'street' }), s = newScene(50, look), town = buildDistrict(s.g, { better, hour: 8, minute: 0, stops: false }); aliveDistrict(town);
  const foot = town.places.bridgeFoot, tower = town.places.clockTower, cs = town.crossStreet.wide;
  Object.assign(s, { eye: [foot.x + 0.5, 3.2, 5.4], at: [tower.x + 5, 8.6, -2.2], fov: 56, still: true, minAspect: 1.7, bloom: look.bloom });
  s.sun.position.set(-26 + look.sun[0], look.sun[1], -2 + look.sun[2]); s.sun.target.position.set(-26, 0, -2);
  for (const sg of town.signals) sg.set(better ? 'green' : 'red');
  // the queue: the two northern lanes drive east and the two southern lanes drive west, and nobody is moving
  const COL = ['#b9483a', '#4a6f9c', '#8a8f98', '#c79a3a', '#e9e2d0', '#5d6b7a', '#a04a3a', '#3f5a78'];
  if (!better) cs.lanes.forEach((z, l) => { let x = cs.x1 + [12, 14.5, 11, 17][l], n = l * 3; while (x < cs.x2 - 4) { car(s.g, x, z, COL[n % COL.length], l < 2 ? 1 : -1); x += 6 + (n % 3) * 0.6; n++; } });
  if (better) { const b = bus(); s.g.add(b); let x = cs.x2 - 8; b.rotation.y = Math.PI / 2; b.position.set(x, 0.1, cs.lanes[2]);
    const folk = [[cs.x1 + 20, 0, 3, 1], [cs.x1 + 30, 0, 8, -1], [cs.x1 + 25, 1, 5, -1], [cs.x1 + 36, 1, 12, 1]].map(([px, side, k, dir]) => { const f = somebody(s.g, px, 0.25, cs.pavements[side] + (side ? 0.5 : -0.5), k); f.rotation.y = dir * Math.PI / 2; return { f, dir, px }; });
    let last = 0; s.tick = (t) => { const dt = Math.min(0.2, last ? t - last : 0); last = t; x -= 3 * dt; if (x < cs.x1 + 4) x = cs.x2 - 4; b.position.x = x; for (const p of folk) { p.f.position.x += p.dir * dt; if (Math.abs(p.f.position.x - p.px) > 5) { p.dir = -Math.sign(p.f.position.x - p.px); p.f.rotation.y = p.dir * Math.PI / 2; } } }; }
  // the family on the south pavement, side by side, turned towards the camera
  const fx = foot.x + 9.6, pz = cs.pavements[1];
  const fam = [fig(s.g, fx, 0.25, pz - 1.5, { ...FAMILY[0], pack: '#ffd257', turn: -1.9, arms: ['up', 'down'] }), fig(s.g, fx + 0.7, 0.25, pz - 0.3, { ...FAMILY[1], turn: -1.8, arms: better ? ['up', 'down'] : ['down', 'down'] }), fig(s.g, fx + 1.4, 0.25, pz + 0.9, { ...FAMILY[2], turn: -1.7, arms: ['down', 'up'] })];
  fam.forEach((f, i) => tag(f, 'family', { order: i, size: i ? 'grown' : 'child', members: () => fam }));
  s.town = town; return s; }
// an empty scene that costs nothing to draw, shown behind a part while it is played
function makeEmpty() { const s = newScene(10, districtLook({ better: 0, night: 0, view: 'street' })); Object.assign(s, { eye: [0, 3, 10], at: [0, 3, 0], fov: 40, still: true }); return s; }
const empty = makeEmpty();

// Florence's band on the start screen: what she says, the seven squares, and one big yellow button to start or to carry on
// 8 Dec 2026 (owner, ../../pressable/REVISION-BRIEF.md): the start screen is the game's map, so it has no corner button. The controls that were in its list ("AI Lab start
// page" on the site, "Start a new game" in the middle of a game) and the music control that was in the list inside a part sit on the start screen as small ordinary
// buttons with their existing words, in the top right corner of the picture, where they cover nothing. None of them is the next press
let homeTools = null; const dropHomeTools = () => { if (homeTools) homeTools.remove(); homeTools = null; };
function band() { const prog = document.createElement('div'); prog.className = 'prog'; prog.dataset.alive = 'panel'; prog.append(squares(at < N ? at : -1)); let say, go;
  if (!at) { say = [W.open]; go = btn(W.start, 'sun big', newGame); }
  else if (at >= N && endingWaits('roads')) { say = [W.all]; go = btn(W.carry, 'sun big', runEnding); }   // the child left the Street Studio by the round button: the rest of the ending still waits
  else if (at >= N) { say = [W.all, W.again]; go = btn(W.playAgain, 'sun big', replay); }
  else { say = [W.soFar(at), W.nextIs(at + 1, STEPS[at].name)]; go = btn(W.carry, 'sun big', () => open(at)); }
  // owner, 12 Dec 2026 (BACKLOG-4-6-SHARED-PLAN.md, section 3.3): "AI Lab start page" is on the world map now; the row at the top right is "Start a new game" and the music
  dropHomeTools(); homeTools = document.createElement('div'); homeTools.className = 'cs-home-tools'; homeTools.id = 'homeTools';
  const music = btn(musicOn() ? W.musicOn : W.musicOff, 'small', () => { setMusic(!musicOn()); music.textContent = musicOn() ? W.musicOn : W.musicOff; });
  homeTools.append(...(hasDiscoveries({ id: 'roads', D: DISCOVERIES }) ? [btn(W.found, 'small', () => myDiscoveries({ id: 'roads', rewards: REWARDS, D: DISCOVERIES, names: NAMES }))] : []), ...(at > 0 ? [btn(W.reset, 'small', replay)] : []), music);
  $('view').append(homeTools); globe.el.hidden = false;
  homeTitleShow(true); document.body.classList.add('home'); ui({ stepHtml: titleHtml, say, tray: [prog, go], over: '' }); }
// the round globe button on the start screen, which is the game's map: one step up, to the world map (section 3.3). It is hidden while a part plays
const globe = cornerButton({ into: $('view'), icon: 'world', says: W.world, label: W.world, buttonClass: 'btn', map: () => { location.href = '../../world/index.html?from=roads'; } });
globe.el.hidden = true;
// "Start a new game" and "Play again from the start" both ask the shared question. What the child keeps for ever (the postcard, the badge, the stamp and the creative street) stays
const replay = () => askReplay({ id: 'roads', D: DISCOVERIES, keys: KEYS, onReplay: afterReplay });
async function afterReplay() { at = 0; save(); alone = false; bare('car'); await toPartOne(); }
function homeTitleShow(on) { const t = $('homeTitle'); if (on) t.innerHTML = titleHtml; t.hidden = !on; }
// "Start": the record is emptied, and in the first attempt the journey from Eco Town is played. Then the briefing card, over car town, and part 1
function newGame() { at = 0; save(); writeRecord(null); if (QS.get('journey') === 'off' || m.attempt() > 1) { bare('car'); toPartOne(); } else journey(); }
async function toPartOne() { await briefing({ id: 'roads', text: REWARDS.briefing }); open(0); }
// the journey fills the page under the bar, as a part does. When it says that it is over, part 1 is opened (see the listener below)
function journey() { playing = -1; ended = -1; frame = null; beep(660, 0.08); const q = new URLSearchParams(); for (const k of ['speed', 'fx', 'plain', 'fps', 'alive']) if (QS.has(k)) q.set(k, QS.get(k));
  pre = document.createElement('iframe'); pre.title = PRELUDE.name; pre.style.cssText = 'flex:1;border:0;width:100%'; pre.src = `${PRELUDE.page}?${q}`;
  pre.addEventListener('load', () => hearPress(pre)); $('hold').replaceChildren(pre); dropHomeTools(); globe.el.hidden = true; homeTitleShow(false); bar(); $('play').hidden = false; app.classList.add('asleep'); setScene(empty); music(); }
// the two scenes of this page, and one of them with nothing over it: no title, no squares, no small buttons and no words in the band
const scenes = {}, sceneOf = (k) => (scenes[k] ||= makeHome(k === 'green' ? 1 : 0));
const bare = (k) => { dropFrame(); dropHomeTools(); globe.el.hidden = true; homeTitleShow(false); document.body.classList.remove('home'); setScene(sceneOf(k)); ui({ stepHtml: titleHtml, say: [], tray: [], over: '' }); };
function showHome() { choices = null; setScene(sceneOf(m.isComplete() ? 'green' : 'car')); band(); }
// the three choices after a finished game. "Go to the map" goes to the start screen, which is this game's map
function showChoices() { bare(m.isComplete() ? 'green' : 'car'); music(); choices = finishedChoices({ id: 'roads', D: DISCOVERIES, keys: KEYS, rewards: REWARDS, names: NAMES, onCreate: () => { choices = null; openStudio(); }, onReplay: () => { choices = null; afterReplay(); }, onMap: showHome }); }

// ---- playing a part ------------------------------------------------------------------------------------------------------------------------
// The part's own page is opened in a frame that fills the page under a narrow bar. "?next=" asks the part for its button to go on (each part has this hook; the
// opening always has its own button, and the closing has none because nothing follows it). speed, fx, plain and fps are passed on from this page's address, so
// that the whole game can be checked quickly. extra is a piece of the part's own address, for checking only (for example "at=plate")
// byItself is true when the child opened it from its square: its last button then says "Back to the start screen"
function open(i, extra = '', byItself = false) { if (i < 0 || i >= N) return; playing = i; ended = -1; alone = byItself; beep(660, 0.08);
  const q = new URLSearchParams(); if (i < N - 1) q.set('next', byItself ? W.back : W.goOn); else if (!/seg=/.test(extra)) q.set('seg', 'goals'); if (byItself) q.set('alone', '1'); for (const k of ['speed', 'fx', 'plain', 'fps', 'alive']) if (QS.has(k)) q.set(k, QS.get(k));
  show(`${STEPS[i].page}?${q}${extra ? `&${extra}` : ''}`, `${W.partOf(i + 1)}: ${STEPS[i].name}`); }
// the Street Studio is no step: it is not in STEPS and never changes the list of finished steps
function openStudio(fresh = false) { playing = -1; ended = -1; alone = false; studio = true; beep(660, 0.08); const q = new URLSearchParams(); if (fresh) q.set('fresh', '1'); for (const k of ['speed', 'fx', 'plain', 'fps', 'alive']) if (QS.has(k)) q.set(k, QS.get(k)); show(`../street-studio/index.html?${q}`, W.studio); studio = true; bar(); }   // the round corner button stays over the studio
function show(src, name) { studio = false; choices = null;
  if (tidier) tidier.disconnect(); tidier = null;
  frame = document.createElement('iframe'); frame.title = name; frame.style.cssText = 'flex:1;border:0;width:100%'; const f = frame; f.addEventListener('load', () => { tidy(f); hearPress(f); });
  frame.src = src;
  // after the journey, its last picture stays on top until part 1 has loaded and drawn its first picture, which is the same view, so that the page never goes blank
  const old = pre; pre = null; if (old) { old.classList.add('pre-out'); $('hold').append(frame); const drop = () => old.remove(); f.addEventListener('load', () => setTimeout(drop, 1200)); setTimeout(drop, 20000); } else $('hold').replaceChildren(frame);
  dropHomeTools(); globe.el.hidden = true; homeTitleShow(false); bar(); $('play').hidden = false; app.classList.add('asleep'); setScene(empty); music(); }
// Inside the game a part's last screen should not offer "Play again", because the next part follows (and after the closing the bar leads back). The parts are
// not changed for this: the game looks into the frame, which is a page of the same site, and puts away any button with exactly those words. If the browser
// will not let the game look into the frame, the button stays, and it only plays that part again inside the frame
function tidy(f) { if (f !== frame) return; try { const d = f.contentDocument, hide = () => { for (const b of d.querySelectorAll('button')) if (b.textContent.trim() === 'Play again' && b.style.display !== 'none') b.style.display = 'none'; };
  tidier = new f.contentWindow.MutationObserver(hide); tidier.observe(d.documentElement, { childList: true, subtree: true, characterData: true }); hide(); } catch (e) { /* the part is left as it is */ } }
// The round corner button over the part (it replaced the bar on 7 Dec 2026). Since 8 Dec 2026 (owner) it is one round button with a picture of a map and no list:
// one press goes back to the start screen, which is the game's map, as "Back to the start screen" in the list did. The music control is on the start screen.
// The part's name is no longer in a list; the opening title of each part already says it
const corner = cornerButton({ into: $('play'), buttonClass: 'btn', label: W.back, says: W.back, map: () => leave() });
corner.el.classList.add('cs-corner');
// it is hidden while the debrief, the questions, the reveal and the farewell run, as the discovery glass is; the Street Studio keeps it
function bar() { corner.close(); corner.el.hidden = ending && !studio; }
// The part says that it has ended: its last screen is showing. From then on the step counts as played
function partEnded() { if (playing < 0) return; if (ended !== playing) jingle(); ended = playing; if (!alone && at < playing + 1) { at = playing + 1; save(); } bar(); }
// the goals are on the bridge and the gate is up: the final challenge is over. Everything found up to now counts for the stamp (PART-2-PLAN.md, section 7.2)
function finished() { if (alone || playing !== N - 1) return; ended = playing; at = N; save(); m.complete(DISCOVERIES); }
// the child pressed the part's button to go on: the next part takes the place of this one
function goOn() { if (playing < 0) return; if (alone) { leave(); return; } if (playing === N - 1) { if (at >= N) runEnding(); return; } partEnded(); open(playing + 1); }
function dropFrame() { playing = -1; studio = false; pre = null; if (tidier) tidier.disconnect(); tidier = null; frame = null; $('hold').replaceChildren(); $('play').hidden = true; app.classList.remove('asleep'); }
// back to the start screen: the frame is taken away. A part that was left in the middle starts from its beginning the next time
function leave() { if (playing < 0 && !pre && !studio) return; corner.close(); if (ending) stopEnding(); dropFrame(); stopMusic(); showHome(); }

// ---- the ending, in the shared order (PART-2-PLAN.md, section 7.3). It goes on from the part that was reached --------------------------------------------
const until = (what) => new Promise((res) => { waiting = { what, res }; });
const closingAt = (extra) => { playing = N - 1; ended = -1; alone = false; const q = new URLSearchParams(); for (const k of ['speed', 'fx', 'plain', 'fps', 'alive']) if (QS.has(k)) q.set(k, QS.get(k)); show(`${STEPS[N - 1].page}?${q}&${extra}`, STEPS[N - 1].name); };
// the child left the Street Studio by the round button. What was reached is kept, so the debrief comes next time; the promise that waited is let go
let endingRun = 0; function stopEnding() { endingRun++; ending = false; waiting = null; delete document.body.dataset.ending; }
async function runEnding() { if (ending) return; ending = true; const me = ++endingRun; const KEY = REWARDS.creative.key;
  await closing({ id: 'roads', D: DISCOVERIES, steps: {
    creative: async () => { let fresh = false;
      if (m.attempt() > 1 && hasWorld(KEY)) { bare('green'); let old = null; try { old = JSON.parse(localStorage.getItem(KEY)); } catch (e) { /* the picture is then the new street */ } fresh = await askReplaceWorld({ oldPicture: worldPicture(old), newPicture: worldPicture() }); }
      const p = until('left'); openStudio(fresh); return p; },
    debrief: () => { const p = until('debriefed'); closingAt('seg=debrief'); return p; },
    questions: () => { const p = until('asked'); if (playing !== N - 1) closingAt('seg=debrief&at=q1'); return p; },
    reveal: () => new Promise(async (onDone) => { bare('green'); music(); await breath({ sec: 0.5 }); reveal({ ...REWARDS, stamped: m.stamped(), onDone }); }),
    farewell: () => { const p = until('next'); closingAt('seg=farewell'); return p; } } });
  if (me !== endingRun) return; ending = false; showChoices(); }

// Three parts say { cityStreets: 'end' | 'next' } and three say { cityStreetsPart: 'end' | 'next' }; the game hears both. The closing also says 'complete', 'debriefed'
// and 'asked', and the Street Studio says 'left' (PART-2-PLAN.md, section 9.4)
addEventListener('message', (e) => { if (pre && e.data && typeof e.data === 'object' && e.source === pre.contentWindow) { if (e.data.cityStreets === 'next') { bare('car'); toPartOne(); } return; }
  if (!frame || e.source !== frame.contentWindow || !e.data || typeof e.data !== 'object') return; const what = e.data.cityStreetsPart || e.data.cityStreets;
  if (ending) { if (waiting && waiting.what === what) { const w = waiting; waiting = null; w.res(); } return; }
  if (studio) { if (what === 'left') showChoices(); return; }
  if (what === 'complete') finished(); else if (what === 'end') partEnded(); else if (what === 'next') goOn(); });

// ---- the music: which piece belongs to what is on screen now, from the child's first press onwards -------------------------------------------------
// A browser allows no sound before a press. The press may be on this page ("Start", "Carry on") or inside a part's frame (when a step is opened directly),
// so the game listens in both. On the start screen nothing plays
let heard = false;
function music() { if (!heard) return; const t = pre ? MUSIC.journey : studio ? MUSIC['street-studio'] : playing >= 0 ? MUSIC[STEPS[playing].id] : ending ? MUSIC.closing : null; if (t) { setTheScene(); playPiece(t.piece, t.vol); } else stopMusic(); }
// The music tells how far the town is (engagement round, 31 Dec 2026). How full it is comes from the parts that have been finished: stage 0 on the map before the child sets off, 1 for the first two
// parts, 2 for the next two, and 3 from the fifth on and through the ending. How clear it is comes from the child's own work: far away while the street is full of cars, low after the first change
// the child keeps (the bus route), full after the child's street is tested and kept, and bright once the town is open. A part may ask for another mood for a moment; { mood: null } gives this one back
const moodOfTown = () => { const r = readRecord(); if (ending || 'districtGoals' in r) return 'bright'; if (Array.isArray(r.street)) return 'full'; return r.route ? 'low' : 'far'; };
function setTheScene() { musicStage(pre ? 0 : ending || studio ? 3 : at <= 1 ? 1 : at <= 3 ? 2 : 3); musicMood(moodOfTown()); }
addEventListener('engage:music', (e) => { if (heard && e.detail && e.detail.mood === null) musicMood(moodOfTown()); });
const first = () => { if (heard) return; heard = true; music(); };
addEventListener('pointerdown', first, true); addEventListener('keydown', first, true);
// a press inside a frame that has not finished loading is not heard there, but it takes the focus away from this page, which this page does hear
addEventListener('blur', () => setTimeout(() => { if (document.activeElement && document.activeElement.tagName === 'IFRAME') first(); }, 0));
function hearPress(f) { try { f.contentWindow.addEventListener('pointerdown', first, true); f.contentWindow.addEventListener('keydown', first, true); } catch (e) { /* the music starts with the next press on this page */ } }
document.addEventListener('visibilitychange', () => hush(document.hidden));

// ---- the beginning ---------------------------------------------------------------------------------------------------------------------------
// "?step=4" opens step 4 directly with the ready-made record of steps 1 to 3, for checking only. "&part=" adds a piece of the part's own address,
// for example "?step=5&part=at%3Dplate" opens the Shuttle Test at its plate
// ?step= starts from a known state: the attempt and the ledger are cleared too, and what the child keeps (the rewards) is never touched
setSpeed(QS.get('speed')); await playerReady; readAt();
const fromNothing = () => { try { localStorage.removeItem('citystreets.attempt.v1'); localStorage.removeItem(DISCOVERIES.key); } catch (e) { /* no memory */ } };
const jump = Math.floor(+QS.get('step') || 0);
if (jump >= 1 && jump <= N) { fromNothing(); at = jump - 1; save(); writeRecord(readyBefore(jump - 1)); open(jump - 1, QS.get('part') || ''); } else begin();
// what the page does when it opens (PART-2-PLAN.md, section 9.3)
async function begin() { const want = QS.get('open');
  if (at >= N && !m.isComplete() && (!m.everComplete() || !m.rewards())) m.complete(DISCOVERIES);   // a game finished before there were postcards and badges is brought forward, and its ending then waits as any other child's
  const ever = m.everComplete(), fresh = m.isComplete() || (!at && !m.briefed());
  if (ever && want === 'create') { openStudio(); return; }
  if (ever && want === 'replay') { bare('green'); if (!await replay()) showChoices(); return; }
  if (endingWaits('roads')) { runEnding(); return; }
  if (ever && fresh) { showChoices(); return; }
  if (!at && !m.briefed()) { bare('car'); await offerStartHere({ name: W.title, then: location.href }); }
  showHome(); }
oneNext();   // one turning outline on the start screen too (8 Dec 2026)
start();
// for the script that plays the game through and takes its pictures
window.game = { STEPS, W, READY, open, leave, record: () => { try { return localStorage.getItem(RECORD); } catch (e) { return 'cannot be read'; } }, get at() { return at; }, get step() { return playing; }, get ended() { return ended; }, get frame() { return frame; }, music: () => ({ heard, on: musicOn(), now: musicNow(), state: musicState(), loudness: loudness() }), get home() { return scenes.car || scenes.green || null; }, get journey() { return pre; }, get studio() { return studio; }, get ending() { return ending; }, get choices() { return choices; }, get alone() { return alone; }, mission: m, bare, showChoices };
