# Changes needed in shared files for chapter 3

**Where this stands (22 December 2026).** Changes 1, 3 and 5 are made, and `NEW-WORDS.md` of `world/` has its one line. Changes 2 and 6 are not made in the repository: they were made together in a scratch copy, where every check of `ANSWERS.md`, section 7, passed, and they are ready as one file, `changes-2-and-6.patch`. From the top of the repository, `git apply docs/redesign/concepts/world/mars/changes-2-and-6.patch` makes both at once. They must never be made one without the other. The words stay in `mars/words3.js`.

## 1. `world/state.js`: the six games of chapter 3 (AGREEMENT.md, section 4.2)

`ALL` stays the twelve towns of Earth. A state of chapter 1 or 2 comes out as before.

```diff
--- a/docs/redesign/concepts/world/state.js
+++ b/docs/redesign/concepts/world/state.js
@@ -24,16 +24,27 @@
 //                          next     `here`, or on the world map screen the first chapter 2 town that is not done (null when all are)
 //                          chapter  2;  towns  ORDER2 (the towns of the chapter being played);  order  ALL
 //                        A chapter 1 call is unchanged; it only gains chapter: 1, towns: ORDER and order: ORDER.
+//
+// Chapter 3 ("Build on Mars", games 13 to 18; ../mars-chapter/AGREEMENT.md, section 4.2). ALL stays the twelve towns of Earth, because the built games read it:
+//   ORDER3               ['station', 'mland', 'mbase', 'mfarm', 'signal', 'mayor'];   EVERY   all eighteen games in order
+//   worldState(here, { chapter: 3 })   here in ORDER3, or chapter: 3 with here null, gives the chapter 3 state: done holds every town of Earth, the games of chapter 3
+//                        before `here` and those finished on this device (never `here`); chapter 3; towns ORDER3; order EVERY
+//   chapter3Reached()    true when a chapter 3 game is finished or started on this device (or named in ?worlddone= / ?worldstarted=)
 //   chapter2Reached()    true when a chapter 2 game is finished or started on this device (or named in ?worlddone= / ?worldstarted=)
 export const ORDER = ['eco', 'roads', 'sky', 'robot', 'wild', 'power'];
 export const ORDER2 = ['fest', 'inv', 'surp', 'port', 'resc', 'rock'];
 export const ALL = [...ORDER, ...ORDER2];
-export const chapterOf = (id) => (ORDER.includes(id) ? 1 : ORDER2.includes(id) ? 2 : null);
+export const ORDER3 = ['station', 'mland', 'mbase', 'mfarm', 'signal', 'mayor'];
+export const EVERY = [...ALL, ...ORDER3];
+export const chapterOf = (id) => (ORDER.includes(id) ? 1 : ORDER2.includes(id) ? 2 : ORDER3.includes(id) ? 3 : null);
 
 // The tests below are copied from the start page, because a file under docs/redesign/concepts/ cannot import from games/:
 //   GAME_DONE and GAME_STARTED in games/ecotown/game/js/series.js (City Streets, Sky Routes, Robot Farm, Wildlife Detective, Power City), and for Eco Town
 //   the list 'eco-town-game-1' (games/ecotown/game/js/hub.js and progress() in series.js: six levels from 0 to 5 is done, one or more is started).
 // If the start page's tests change, change these to match.
+// chapter 3: every game keeps { done: [finished levels], complete: true or false }, written through ../mars-chapter/shell/attempt.js
+const KEY3 = { station: 'spacestation.game.v1', mland: 'marslanding.game.v1', mbase: 'marsbase.game.v1', mfarm: 'marsfarm.game.v1', signal: 'marssignal.game.v1', mayor: 'marsmayor.game.v1' };
+const table3 = (test) => Object.fromEntries(ORDER3.map((id) => [id, [KEY3[id], test]]));
 const steps = (v) => (Array.isArray(v) ? v : Array.isArray(v?.done) ? v.done : []);
 const ecoLevels = (v) => (Array.isArray(v) ? new Set(v.filter((i) => Number.isInteger(i) && i >= 0 && i < 6)).size : 0);
 const DONE = {
@@ -51,6 +62,7 @@
   port: ['smartport.game.v1', (v) => steps(v).includes(6)],
   resc: ['rescuecrew.game.v1', (v) => steps(v).includes(6)],
   rock: ['rocketbase.game.v1', (v) => steps(v).includes(6)],
+  ...table3((v) => v?.complete === true),
 };
 const STARTED = {
   eco: ['eco-town-game-1', (v) => ecoLevels(v) >= 1],
@@ -65,6 +77,7 @@
   port: ['smartport.game.v1', (v) => steps(v).length >= 1],
   resc: ['rescuecrew.game.v1', (v) => steps(v).length >= 1],
   rock: ['rocketbase.game.v1', (v) => steps(v).length >= 1],
+  ...table3((v) => Array.isArray(v?.done) && v.done.length >= 1),
 };
 // world.js id -> [start page id (series.js), the game's page from this folder (concepts/world/)]
 export const NAMES = {
@@ -81,13 +94,20 @@
   port: [null, '../smart-port/game/index.html'],
   resc: [null, '../rescue-crew/game/index.html'],
   rock: [null, '../rocket-base/game/index.html'],
+  station: [null, '../space-station/game/index.html'],
+  mland: [null, '../mars-landing/game/index.html'],
+  mbase: [null, '../mars-base/game/index.html'],
+  mfarm: [null, '../mars-farm/game/index.html'],
+  signal: [null, '../mars-signal-crisis/game/index.html'],
+  mayor: [null, '../mars-mayor/game/index.html'],
 };
 
 const get = (key) => { try { return localStorage.getItem(key); } catch (e) { return null; } };   // the device's memory may be off: nothing is finished
 const read = (table, ids = ORDER) => ids.filter((id) => { const [key, test] = table[id]; try { return !!test(JSON.parse(get(key) || 'null')); } catch (e) { return false; } });
-const fromQuery = (name) => { try { const q = new URLSearchParams(location.search); if (!q.has(name)) return null; return q.get(name).split(',').filter((id) => ALL.includes(id)); } catch (e) { return null; } };
+const fromQuery = (name) => { try { const q = new URLSearchParams(location.search); if (!q.has(name)) return null; return q.get(name).split(',').filter((id) => EVERY.includes(id)); } catch (e) { return null; } };
 
 export function worldState(here = null, { chapter } = {}) {
+  if (chapter === 3 || ORDER3.includes(here)) return worldState3(ORDER3.includes(here) ? here : null);
   if (chapter === 2 || ORDER2.includes(here)) return worldState2(ORDER2.includes(here) ? here : null);
   const before = here && ORDER.includes(here) ? ORDER.slice(0, ORDER.indexOf(here)) : [];
   const device = fromQuery('worlddone') ?? read(DONE), deviceStarted = fromQuery('worldstarted') ?? read(STARTED);
@@ -106,6 +126,19 @@
   const next = here || ORDER2.find((id) => !done.includes(id)) || null;
   return { done, started, here, next, chapter: 2, towns: ORDER2, order: ALL };
 }
+// chapter 3: every town of Earth counts as finished at once
+function worldState3(here) {
+  const before = here ? ORDER3.slice(0, ORDER3.indexOf(here)) : [];
+  const device = fromQuery('worlddone') ?? read(DONE, ORDER3), deviceStarted = fromQuery('worldstarted') ?? read(STARTED, ORDER3);
+  const done = EVERY.filter((id) => id !== here && (ALL.includes(id) || before.includes(id) || device.includes(id)));
+  const started = ORDER3.filter((id) => !done.includes(id) && id !== here && deviceStarted.includes(id));
+  const next = here || ORDER3.find((id) => !done.includes(id)) || null;
+  return { done, started, here, next, chapter: 3, towns: ORDER3, order: EVERY };
+}
+export function chapter3Reached() {
+  const q = [...(fromQuery('worlddone') ?? []), ...(fromQuery('worldstarted') ?? [])];
+  return q.some((id) => ORDER3.includes(id)) || read(DONE, ORDER3).length > 0 || read(STARTED, ORDER3).length > 0;
+}
 export function chapter2Reached() {
   const q = [...(fromQuery('worlddone') ?? []), ...(fromQuery('worldstarted') ?? [])];
   return q.some((id) => ORDER2.includes(id)) || read(DONE, ORDER2).length > 0 || read(STARTED, ORDER2).length > 0;
```

## 2. `world/world-map.js`: the map of Earth in chapter 3 (sections 4.3 and 4.7)

A child who comes from a game on Mars is sent on to `mars/index.html` with the same address. From Space Station, with `?chapter=3`, or once a game of chapter 3 has been reached, the map of Earth shows all twelve towns as small round ticks, and `sky3.js` adds the sign of Space Station and the red disc of Mars.

```diff
--- a/docs/redesign/concepts/world/world-map.js
+++ b/docs/redesign/concepts/world/world-map.js
@@ -10,7 +10,8 @@
 import { cornerButton } from '../pressable/pressable.js';
 import { buildWorld, TOWNS, town, wx, wz } from '../city-streets/journey/world.js';
 import { playPiece, isOn as musicOn, setOn as setMusic, playing } from '../game/music.js';
-import { worldState, ORDER, ORDER2, ALL, NAMES, chapter2Reached } from './state.js';
+import { worldState, ORDER, ORDER2, ORDER3, ALL, NAMES, chapter2Reached, chapter3Reached } from './state.js';
+import { sky3, TICKS3 } from './mars/sky3.js';
 import { SIGN_AT2 as SIGN_AT_ALL, roundSign, MAP2 } from './signs2.js';
 import { arrive, mapLook } from './arrive.js';
 import { WORDS as W } from './words.js';
@@ -20,8 +21,12 @@
 const ONSITE = /\/eco-town\/concepts\/world\//.test(location.pathname);
 // Chapter 2 (games 7 to 12): the map shows all twelve towns when the child comes from a game of chapter 2 (?from=fest), when ?chapter=2 is given, or when
 // a game of chapter 2 is finished or started on this device. Otherwise it is the chapter 1 map, exactly as before.
-const CH2 = ORDER2.includes(QS.get('from')) || QS.get('chapter') === '2' || chapter2Reached();
-const state = CH2 ? worldState(null, { chapter: 2 }) : worldState(null), from = (CH2 ? ALL : ORDER).includes(QS.get('from')) ? QS.get('from') : null;
+// Chapter 3 (games 13 to 18): a child who comes from a game on Mars is sent on to the map of Mars; from Space Station, or once a game of chapter 3 is reached,
+// this map shows all twelve towns finished, with Space Station's sign and the red disc of Mars in the sky (mars/sky3.js)
+if (ORDER3.includes(QS.get('from')) && QS.get('from') !== 'station') location.replace(`mars/index.html${location.search}`);
+const CH3 = QS.get('from') === 'station' || QS.get('chapter') === '3' || chapter3Reached();
+const CH2 = CH3 || ORDER2.includes(QS.get('from')) || QS.get('chapter') === '2' || chapter2Reached();
+const state = CH3 ? worldState(null, { chapter: 3 }) : CH2 ? worldState(null, { chapter: 2 }) : worldState(null), from = (CH2 ? ALL : ORDER).includes(QS.get('from')) ? QS.get('from') : null;
 
 // ---- the scene, in the look of every world map (arrive.js MAP_LOOK) ----------------------------------------------------------------------------------
 const s = newScene(330, mapLook(null)); mapLook(s, { drawSky, renderer, THREE });
@@ -46,14 +51,16 @@
 // openings keep SIGN_AT2 of signs2.js, where only one large sign shows
 const SIGN_AT_CH2 = { ...SIGN_AT_ALL, fest: [wx(7), 30, wz(-14.3)], inv: [wx(9.7), 30, wz(-29.5)], surp: [wx(-11.1), 30, wz(8.8)], port: [wx(28.6), 30, wz(12.3)],
   resc: [wx(10.3), 8, wz(19.9)], rock: [wx(36.3), 30, wz(-37.3)] };
-if (CH2) for (const id of ALL) { const t = town(id), ch1 = ORDER.includes(id), isDone = state.done.includes(id), isStarted = state.started.includes(id), isNext = id === state.next; let p;
-  if (ch1) { p = roundSign(s, plate, id, 'tick', false, SIGN_AT_ALL); p.el.classList.add('tap'); delete p.el.dataset.told; p.el.dataset.pressShine = 'no'; }
+const AT3 = { ...SIGN_AT_ALL }; for (const id in TICKS3) { const [x, y, z] = TICKS3[id]; AT3[id] = [wx(x), y, wz(z)]; }   // in chapter 3 all twelve are small round ticks
+if (CH2) for (const id of ALL) { const t = town(id), ch1 = CH3 || ORDER.includes(id), isDone = state.done.includes(id), isStarted = state.started.includes(id), isNext = id === state.next; let p;
+  if (ch1) { p = roundSign(s, plate, id, 'tick', false, CH3 ? AT3 : SIGN_AT_ALL); p.el.classList.add('tap'); delete p.el.dataset.told; p.el.dataset.pressShine = 'no'; }
   else { p = plate(s, '', SIGN_AT_CH2[id], `town wsign ch2 tap${isDone ? ' done' : ''}${isNext ? ' next' : ''}`);
     p.el.innerHTML = `<b>${t.n}</b> <span>${t.name}</span> ${isDone ? `<em class="fin">${W.done}</em>` : isStarted ? `<em>${W.started}</em>` : isNext ? `<em>${W.next}</em>` : ''}`; }
   p.el.setAttribute('role', 'button'); p.el.onclick = () => go(id); signs[id] = p; }
 
 // ---- the ribbon, the movers and the clouds, drawn at once (no cloud sequence here) -----------------------------------------------------------------
-const a = arrive({ THREE, scene: s, world, signs: (id) => signs[id], state, instant: true });
+const a = arrive({ THREE, scene: s, world, signs: (id) => signs[id], state: CH3 ? { done: ALL, here: null, chapter: 2 } : state, instant: true });
+const k3 = CH3 ? sky3({ s, plate, view: $('view'), state, map: true, words: W, onStation: () => { if (going) return; going = true; leave('station'); }, onMars: () => { if (going) return; going = true; location.href = new URL('mars/index.html', location.href).href; } }) : null;
 
 // ---- the camera: it starts low over the town the child came from and rises to the whole world --------------------------------------------------------
 const MAP = CH2 ? MAP2 : { eye: [-176, 392, 314], at: [-166, 0, 18], fov: 40 };
@@ -61,15 +68,17 @@
 const START = from ? low(from) : MAP; Object.assign(s, { eye: [...START.eye], at: [...START.at], fov: START.fov });
 let riseT = from ? 0 : 1.5; const RISE = 1.5, HOLD = QS.has('hold') ? +QS.get('hold') : null;
 let dive = null;   // { id, t, from: view, to: view }
+const seen = (v) => (k3 ? k3.view(v) : v);
 const view = (k, A, B) => { const e = smooth(k), f = smooth(clamp(k * 1.25)); return { eye: mix3(A.eye, B.eye, e), at: mix3(A.at, B.at, f), fov: lerp(A.fov, B.fov, e) }; };
 let lastT = 0;
 s.tick = (t) => { const dt = lastT ? Math.min(0.25, t - lastT) : 0; lastT = t; world.tick(t); a.tick(t, dt);
   if (HOLD !== null) riseT = HOLD; else if (riseT < RISE) riseT += dt;
-  if (!dive) { const v = view(riseT / RISE, START, MAP); Object.assign(s, v); }
-  else { dive.t += dt; const v = view(dive.t / 0.8, dive.from, dive.to); Object.assign(s, v); if (dive.t >= 0.8 && !dive.went) { dive.went = true; leave(dive.id); } } };
+  if (!dive) { const v = view(riseT / RISE, START, MAP); Object.assign(s, seen(v)); }
+  else { dive.t += dt; const v = view(dive.t / 0.8, dive.from, dive.to); Object.assign(s, v); if (dive.t >= 0.8 && !dive.went) { dive.went = true; leave(dive.id); } }
+  if (k3) k3.tick(t, dt, $('view').clientWidth, $('view').clientHeight); };
 
 // ---- a press on a sign: the camera dives towards that town for 0.8 seconds and the game opens ------------------------------------------------------
-function go(id) { if (going) return; going = true; for (const p of Object.values(signs)) p.hide = true; const t = town(id), x = wx(t.c[0]), z = wz(t.c[1]);
+function go(id) { if (going) return; going = true; for (const p of [...Object.values(signs), ...(k3 ? [k3.sign, k3.mars].filter(Boolean) : [])]) p.hide = true; const t = town(id), x = wx(t.c[0]), z = wz(t.c[1]);
   dive = { id, t: 0, from: { eye: [...s.eye], at: [...s.at], fov: s.fov }, to: { eye: [x, 60, z + 70], at: [x, 0, z], fov: 44 } }; }
 function leave(id) { const url = new URL(NAMES[id][1], location.href).href; window.world.went = url; if (!QS.has('nogo')) location.href = url; }
 
@@ -89,5 +98,5 @@
 let wanted = null; const music = () => { wanted = { name: 'flowerbed-fields', vol: 0.14 }; playPiece(wanted.name, wanted.vol); };
 music(); addEventListener('pointerdown', music, { once: true, capture: true });
 
-window.world = { chapter: CH2 ? 2 : 1, state, went: null, arrive: a, signs, music: () => ({ wanted, on: musicOn(), now: playing() }), go, get rising() { return riseT < RISE; } };
+window.world = { chapter: CH3 ? 3 : CH2 ? 2 : 1, sky: k3, state, went: null, arrive: a, signs, music: () => ({ wanted, on: musicOn(), now: playing() }), go, get rising() { return riseT < RISE; } };
 setScene(s); start();
```

## 3. `world/mars/state3.js`: one home for the state

This file holds chapter 3's state only until change 1 is made. After that it should pass on what `state.js` gives, so that the rules are not written twice.

```diff
--- a/docs/redesign/concepts/world/mars/state3.js
+++ b/docs/redesign/concepts/world/mars/state3.js
@@ -1,25 +1,8 @@
-// Which games of chapter 3 ("Build on Mars", games 13 to 18) the maps show as finished, part-way through, and next (../../mars-chapter/AGREEMENT.md, section 4.2).
-// The agreement puts this in ../state.js. That file is shared by the built games and is not changed here: CHANGES-NEEDED.md gives the exact lines, and until they
-// are in, everything of chapter 3 imports from this file. It reads the device and writes nothing. It uses no page, so state3-check.mjs runs it under Node.
-//   ORDER3, EVERY, chapterOf3(id), NAMES3, worldState3(here), chapter3Reached()
-//   ?worlddone= and ?worldstarted= on a page's address take the place of what the device says, for checking, as in ../state.js.
-import { ALL, chapterOf } from '../state.js';
-export const ORDER3 = ['station', 'mland', 'mbase', 'mfarm', 'signal', 'mayor'];
-export const EVERY = [...ALL, ...ORDER3];
-export const chapterOf3 = (id) => (ORDER3.includes(id) ? 3 : chapterOf(id));
-// the shape is the same in all six games: { done: [the numbers of the finished levels, 0 to 8], complete: true or false }
-const KEY = { station: 'spacestation.game.v1', mland: 'marslanding.game.v1', mbase: 'marsbase.game.v1', mfarm: 'marsfarm.game.v1', signal: 'marssignal.game.v1', mayor: 'marsmayor.game.v1' };
+// Chapter 3's state now lives in ../state.js (the change in CHANGES-NEEDED.md has been made). This file only keeps the names that the map of Mars uses.
+export { ORDER3, EVERY, chapterOf as chapterOf3, chapter3Reached } from '../state.js';
+import { worldState } from '../state.js';
+export const worldState3 = (here = null) => worldState(here, { chapter: 3 });
 // the game's number, its name and its page, as written from ../ (concepts/world/)
 export const NAMES3 = {
   station: [13, 'Space Station', '../space-station/game/index.html'], mland: [14, 'Mars Landing', '../mars-landing/game/index.html'], mbase: [15, 'Mars Base', '../mars-base/game/index.html'],
   mfarm: [16, 'Mars Farm', '../mars-farm/game/index.html'], signal: [17, 'Mars Signal Crisis', '../mars-signal-crisis/game/index.html'], mayor: [18, 'Mars Mayor', '../mars-mayor/game/index.html'] };
-const rec = (id) => { try { return JSON.parse(localStorage.getItem(KEY[id]) || 'null') || {}; } catch (e) { return {}; } };
-const fromQuery = (name) => { try { const q = new URLSearchParams(location.search); return q.has(name) ? q.get(name).split(',').filter((id) => EVERY.includes(id)) : null; } catch (e) { return null; } };
-const finished = () => fromQuery('worlddone') ?? ORDER3.filter((id) => rec(id).complete === true);
-const begun = () => fromQuery('worldstarted') ?? ORDER3.filter((id) => Array.isArray(rec(id).done) && rec(id).done.length >= 1);
-export function worldState3(here = null) {
-  here = ORDER3.includes(here) ? here : null; const before = here ? ORDER3.slice(0, ORDER3.indexOf(here)) : [], device = finished(), dev2 = begun();
-  const done = EVERY.filter((id) => id !== here && (ALL.includes(id) || before.includes(id) || device.includes(id)));
-  const started = ORDER3.filter((id) => id !== here && !done.includes(id) && dev2.includes(id));
-  return { done, started, here, next: here || ORDER3.find((id) => !done.includes(id)) || null, chapter: 3, towns: ORDER3, order: EVERY }; }
-export const chapter3Reached = () => [...finished(), ...begun()].some((id) => ORDER3.includes(id));
```

## 4. `world/words.js` and `world/NEW-WORDS.md`

The three new words are in `mars/words3.js` as numbers in square brackets, and `mars/NEW-WORDS.md` lists them. When the writer has written them they can stay in `mars/words3.js`, or move to `words.js` as the agreement asks. Nothing else in `words.js` changes. The word `world` ("This is the whole world...") is still shown on the map of Earth in chapter 3; whether it should change there is for the design agent to say.

## 5. `world/README.md`: a section "Chapter 3"

The text to add is in `mars/NOTES.md` under "How a game opens the map".

## 6. `games/ecotown/build.mjs`: publishing the map, in the same commit as change 2

The build copies the files directly in `concepts/world` and does not look inside `mars/`. After change 2 the map of Earth would not load on the site without this. After the line that begins `want.push(...dirFiles('concepts/world',` add:

```js
  want.push(...dirFiles('concepts/world/mars', (f) => (/\.(js|css)$/.test(f) || f === 'index.html') && !/^(demo|far-sheet)/.test(f)));   // the map of Mars (chapter 3)
  want.push(...dirFiles('concepts/mars-chapter/shell', (f) => /\.(js|css)$/.test(f) && !/^demo/.test(f)));   // the Mars chapter's shared shell; the map uses far.js
```

## Nothing is needed in

`arrive.js`, `signs2.js`, `towns2.js`, `routes.js`, `path.js`, `title.js` and the style sheets of `world/`, and any built game.
