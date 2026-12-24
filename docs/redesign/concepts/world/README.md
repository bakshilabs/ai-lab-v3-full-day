# The world: shared files for the world map, the title beat and the arrival

This folder carries out sections 2.3 to 2.6 and 3.4 of `docs/redesign/BACKLOG-4-6-SHARED-PLAN.md`. Section 2.2 (City Streets on the map) is in `../city-streets/journey/world.js`. Nothing here is joined into any game yet: the builders of the round button (step 3 of the plan) and of the three games (step 4) do that, and this page tells them how without their needing to read the code.

Every word a child reads from these files is in `words.js` and is a working word from the plan, to be replaced by the Sonnet writer. `NEW-WORDS.md` lists each one, where it appears and what it must say.

## The files

| File | What it is |
|---|---|
| `state.js` | Which towns are finished, part-way through and next (section 2.3). |
| `arrive.js` | The arrival on the world map: clouds, towns uncovered in turn, the ribbon of light, the moving things, and the look of the map (section 2.5). |
| `title.js` | The title beat: the game's name and one "Start" button over the cloud-covered world (section 2.4). |
| `path.js` | `near()` and `checkPath()`, for headings that never jump by a whole turn (section 2.6, rule T5). `path-check.mjs` checks it under Node. |
| `words.js` | Every word these files show. |
| `world.css` | The pop of a sign and the title beat's look. `arrive.js` and `title.js` add it to the page by themselves. |
| `index.html`, `world-map.js`, `world-map.css` | The world map screen that a child can come back to (section 3.4). |
| `demo.html`, `demo.js` | A stand-in for a game's opening, for checking only: `demo.html?here=robot`, `wild` or `power`. |
| `shots.mjs` | Takes the pictures in `pictures/` (one browser at a time). `NODE_PATH=$(npm root -g) node shots.mjs [part of a name]`. The pictures of chapter 2 are in `pictures/chapter-2/` (`node shots.mjs chapter-2/`). |
| `towns2.js` | The six towns of chapter 2 as block models of their own (14 December 2026; see "Chapter 2" below). |
| `signs2.js` | The signs of the world map for a game of chapter 2: round ticks, the destination's sign and the later towns' numbers. |
| `routes.js` | The shortest way along the roads between two towns, and the towns the ribbon runs through. `arrive.js` uses it, and `path-check.mjs` runs the same file under Node. |

The ids of the towns are those of `world.js`: `eco`, `roads`, `sky`, `robot`, `wild`, `power` for chapter 1, and `fest`, `inv`, `surp`, `port`, `resc`, `rock` for chapter 2.

## City Streets on the map: `buildWorld(parent, { ..., streets: true })`

`buildWorld()` in `../city-streets/journey/world.js` has one new option, `streets: true`. With it, City Streets has its own plot (pale lilac `#d9cde0` while not finished, soft green-grey `#bcd9a6` once finished) and a landmark: the clock tower with a teal band and a stepped roof, a main street with a green strip, six shops with awnings, a red bus and eight trees. Without the option nothing changes, so the City Streets bus ride and the Sky Routes journey look as they did. The landmark's group is `world.marks.roads`, and its bus is `world.marks.roads.userData.bus`, which `arrive()` drives.

The plan gives every size of the landmark except how far the shops stand from the street. The north row stands with its front half a unit back from the street, and the south row just behind the green strip.

What each opening must change: pass `streets: true` to its `buildWorld()` call (Robot Farm `robot-farm/levels/0-opening/journey/flight.js` line 49; Wildlife Detective `wildlife-detective/levels/0-the-quiet-river/worldmap.js` line 25; Power City `power-city/levels/0-opening/level.js` line 88). Wildlife Detective passes a `modelled()` that draws City Streets' squares as plain ground (`streetsInPlot`), and puts its own blocks of town on them; a square that `modelled()` claims is still drawn by it, so Wildlife Detective must drop that part of `modelled()` and those blocks for the new plot and landmark to show. Power City's `modelled()` is about its own city and does not touch City Streets. Then each opening moves its City Streets sign to stand over the clock tower, which is at world `[wx(25), y, wz(-6)]`, that is about `[-3, 32, -3]`, and checks it in a picture (section 2.2, item 3).

## Chapter 2: games 7 to 12 (14 December 2026)

Games 1 to 6 are unchanged: their openings call `worldState('robot')` and the like, get the same answer as before, and see the same map. A game of chapter 2 asks for the wider world simply by passing its own id: `worldState('fest')`. Everything else follows from the state it gets back, so an opening of chapter 2 is written exactly as the README says for chapter 1, with two differences (the signs and the scene's height, below).

**The ids.** The six directors proposed `fest` (Festival Frenzy), `inv` (Impossible Inventions), `surprise` (Operation Surprise), `port` (Smart Port), `resc` (Rescue Crew) and `rock` (Rocket Base). Every id but one matches `world.js`, which names Operation Surprise `surp`; the directors of Impossible Inventions, Smart Port and Rocket Base also wrote `surp`. The module therefore uses `surp`, and the Operation Surprise opening must call `worldState('surp')` and open the world map with `?from=surp` (its direction says `surprise` in sections 6 and 8).

| Id | Game | Its record of finished steps (finished when 6, the last level, is in the list) | Its page, from this folder |
|---|---|---|---|
| `fest` | 7 Festival Frenzy | `festival.game.v1` | `../festival-frenzy/game/index.html` |
| `inv` | 8 Impossible Inventions | `inventions.game.v1` | `../impossible-inventions/game/index.html` |
| `surp` | 9 Operation Surprise | `opsurprise.game.v1` | `../operation-surprise/game/index.html` |
| `port` | 10 Smart Port | `smartport.game.v1` | `../smart-port/game/index.html` |
| `resc` | 11 Rescue Crew | `rescuecrew.game.v1` | `../rescue-crew/game/index.html` |
| `rock` | 12 Rocket Base | `rocketbase.game.v1` | `../rocket-base/game/index.html` |

The keys are the ones the directions give ("The joined game keeps its own list of finished steps under …"). The directions do not say the shape of that list, so the test accepts a plain list of level numbers (as Sky Routes and Robot Farm keep it) or `{ done: [...] }`; a game of chapter 2 is started when the list holds at least one step. When the joined games are built, check that these tests match them.

**`state.js`.** `ORDER` is unchanged (the six towns of chapter 1). New: `ORDER2` (the six of chapter 2), `ALL` (all twelve in order), `chapterOf(id)` and `chapter2Reached()`. `worldState(here)` with an id of chapter 2, or `worldState(null, { chapter: 2 })` on the world map screen, gives:

- `done`: every town of chapter 1 (at once), the towns of chapter 2 before `here`, and the towns of chapter 2 finished on this device. `here` is never in it.
- `started`, `here` and `next` as before, over the towns of chapter 2.
- `chapter: 2`, `towns: ORDER2` and `order: ALL`. A chapter 1 state now also carries `chapter: 1`, `towns: ORDER` and `order: ORDER`, which nothing in games 1 to 6 reads.
- `?worlddone=` and `?worldstarted=` accept the ids of chapter 2 too.

**The towns (`towns2.js`).** `buildWorld()` in `../city-streets/journey/world.js` already gives each town of chapter 2 a pale placeholder landmark. That file belongs to City Streets and was not changed. Instead, `arrive()` calls `chapter2Towns(world, state)` when the state is of chapter 2: it hides those six placeholders and builds in their places one landmark for each game, taken from its direction's section 4, in plain blocks with stepped roofs and hard shadows, a few dozen boxes each:

| Town | Landmark |
|---|---|
| Festival Frenzy | The Big Wheel on the west edge with coral, teal, violet and green gondolas (it turns slowly once the town is finished), the Main Stage with its striped stepped roof, and a small striped tent. |
| Impossible Inventions | The old brick water tower with its iron tank, the glass Crash Dome on its teal ring, and three painted sheds with flags. |
| Operation Surprise | Florence's house: two floors, a stepped tiled roof with solar panels, and the slim tower in the middle with its lit glass lantern. |
| Smart Port | The three cranes on the quay, white with coral-red legs and glass cabs, the container stacks behind them, and the white control tower. |
| Rescue Crew | Beacon Station: the long coral-red building with a slate roof, its watch tower with a ring of windows and a warm beacon lamp, and the landing pad. |
| Rocket Base | The white rocket with red bands on its pad, the red-orange launch tower, and the tall pale grey Rocket Hall with its great door. |

A finished town is in full colour and a town not yet finished is pale, as in `world.js`. Nothing is yellow. The new landmark is put in `world.marks[id]`, so a page that hides a landmark hides the new one.

**The signs (`signs2.js`).** An opening of chapter 2 does not make its own signs; it calls

```js
import { chapterSigns } from '<path>/world/signs2.js';
const { signs, dest } = chapterSigns({ s, plate, state });   // plate from the kit's stage.js; state = worldState('fest')
const a = arrive({ THREE, scene: s, world, signs: (id) => signs[id], state, note: (f) => beep(f, 0.12), wait: true,
  done: () => { dest.el.classList.add('tap'); /* Florence's sentence */ } });
dest.el.onclick = () => { if (!a.over) a.finish(); /* the dive and the ride */ };
```

- The six towns of chapter 1 have a small round green tick, standing low over each town. The town's name shows only under the pointer, as white words with a thin dark edge, and the tick grows a little.
- A finished town of chapter 2 has the same tick, which pops in its turn; its name also shows only under the pointer, so that the map stays uncluttered.
- This game's town has the openings' sign (its number, its name and the word for next). It is hidden until it pops last; `done()` adds the class `tap`, and the kit then makes it yellow with the turning outline. It is the one pressable thing on the map.
- A later town of chapter 2 has a small grey round with its number, which is neither yellow nor raised, and its name only under the pointer. Its landmark is pale.

**The arrival (`arrive.js`).** With a state of chapter 2: the clouds part as before (they now cover the middle of all twelve towns); as they part, the six towns of chapter 1 appear together with their ticks and one chord (`CHORD`: 392, 494 and 587 hertz, each given to `note(f, -1)`); the finished towns of chapter 2 are uncovered one after another, 0.7 seconds each, with the rising notes; the ribbon of light runs from Power City through them and on to this game's town, so that its last stretch always runs from the previous game's town; and this game's sign pops last. Rocket Base, with five finished towns of chapter 2, takes 5.4 seconds, the same as Power City today. The movers of the finished towns of chapter 1 move, and the Big Wheel turns once Festival Frenzy is finished. With a chapter 1 state nothing changed. The road search moved, unchanged, into `routes.js`.

**The scene.** Build the scene and the world as for chapter 1, but take the height of the map from `MAP2` in `signs2.js` (`{ eye: [-160, 520, 228], at: [-158, 0, -8], fov: 40 }`), which looks from a little higher and further north than the map of chapter 1 so that the towns on the north edge and their signs stay in the picture: `newScene(330, mapLook(null))`, `mapLook(s, { drawSky, renderer, THREE })`, the sun's shadow camera as in the demo, and `buildWorld(s.g, { done: state.done, streets: true })`. The demo and the world map screen use `MAP2` in chapter 2.

**The world map screen** shows the wider world when the child comes from a game of chapter 2 (`index.html?from=fest`), when the address has `?chapter=2`, or when a game of chapter 2 is finished or started on this device; otherwise it is exactly as before. In chapter 2 every town can be pressed: the towns of chapter 1 are small round yellow ticks with the name under the pointer, the towns of chapter 2 have the yellow signs of the screen with their words for finished, carry on or next, and the first town of chapter 2 that is not finished is the next press. A press opens the game's page from the table above. `window.world.chapter` says which map is shown. When all twelve are finished, Florence says the usual world sentence until `worldAll2` is written (`NEW-WORDS.md`).

**The demo** takes the ids of chapter 2: `demo.html?here=fest` and so on.

**Checking.** `node path-check.mjs` now also reads the map from the text of `world.js` and checks, with the same `routes.js`, every stretch of ribbon of the Power City opening and of each opening of chapter 2: that a way along the roads exists, that every step goes to a neighbouring road square, that no square comes twice, that it never turns straight back (with `checkPath()`), and that it runs between the road squares nearest the two towns.

**Not done, and left to the owner or the directors.** Festival Frenzy's direction asks for the words "Chapter 2: Bring the City to Life" at the top of the map; they are not shown, because they are words a child reads that are not a town's name (`NEW-WORDS.md`). The directions differ on whether later towns are shown at all: Festival Frenzy wants towns 8 to 12 as pale landmarks without names, Rocket Base wants signs only on the towns of chapter 2; this module follows its brief (later towns shown as not yet open, with a grey number). On the world map screen in chapter 2 the six large signs of chapter 2 are crowded and cover each other and some ticks of chapter 1 (seen in a test picture at 1280 by 720 on 14 December 2026); in the openings the one yellow sign also covers a neighbouring tick in places (Festival Frenzy and City Streets, Operation Surprise and Wildlife Detective, Rescue Crew and Wildlife Detective). How to lay them out is a design question. The chapter 2 games' pages do not exist yet, so a press on a town of chapter 2 on the world map screen opens a page that is not there.

## Chapter 3: games 13 to 18 (22 December 2026)

`state.js` knows the six ids of chapter 3: `station`, `mland`, `mbase`, `mfarm`, `signal` and `mayor`. `ORDER3` lists them, `EVERY` lists all eighteen games, `worldState(id)` or `worldState(null, { chapter: 3 })` gives the state, and `chapter3Reached()` says whether a game of chapter 3 has been started or finished on this device. `ALL` is still the twelve towns of Earth. The map of Mars has its own folder, `mars/`, and its notes are in `mars/NOTES.md`.

`mars/demo.js` is the pattern for the openings of games 14 to 18. In short:

1. `worldState3(id)` from `mars/state3.js` gives the state.
2. `marsLook(s, renderer)` and `VIEW` give the scene its sky, sun and camera. `buildMars(s, { stands: [], marks: readMarks(), albatross: true })` builds the land.
3. `marsSigns({ s, plate, mars, state, map: false, into })` makes the signs. Its `place(w, h)` and `mars.sky(w, h)` are called whenever the picture or the sign changes size.
4. `arrive3({ s, mars, signs, state, wait: true, note, done })` plays the arrival. `titleBeat` calls `begin()`. `done` is called as the arrival begins, so that Florence's first sentence is in her band from the first second.
5. When the sign is pressed, the game takes over the camera and makes its own ride down.

Space Station opens on the map of Earth with `mars/sky3.js`; `mars/demo-earth.js` is its pattern. `mars/index.html` is the map to come back to.

## `state.js`

```js
import { worldState, ORDER, NAMES } from '<path>/world/state.js';
const st = worldState('robot');   // { done: ['eco', 'roads', 'sky', ...], started: [...], here: 'robot', next: 'robot' }
```

- `ORDER` is `['eco', 'roads', 'sky', 'robot', 'wild', 'power']`.
- `worldState(here)`: `here` is the id of the game being opened, or `null` on the world map screen. It gives back:
  - `done`: the towns finished on this device, by the same tests as the start page (copied from `games/ecotown/game/js/series.js` and, for Eco Town, the list `eco-town-game-1`), together with every town that comes before `here` in `ORDER`. `here` itself is never in it.
  - `started`: the towns part-way through on this device that are not done.
  - `here`: as given.
  - `next`: `here` when it is given; with `null`, the first town in `ORDER` that is not done, or `null` when all six are.
- `NAMES[id]` is `[the start page's id, the game's page as seen from this folder]`, for reference.
- It reads `localStorage` inside `try`, and writes nothing.
- For checking only: `?worlddone=eco,roads` and `?worldstarted=sky` on a page's address replace what the device says.

What each opening must change: replace its hand-written list (`done: ['eco', 'roads', 'sky']` and the like) with `worldState('robot').done` (or `'wild'`, `'power'`), and use the same list for its signs' ticks.

## `title.js`: the title beat

```js
import { titleBeat } from '<path>/world/title.js';
const t = titleBeat({ name: 'Robot Farm', onStart: () => { /* start the music and the air, then a.begin() */ } });
```

- `titleBeat({ name, onStart, into, start })`
  - `name`: the game's name, as already written.
  - `onStart()`: called once, on the press, after the title has gone.
  - `into`: the element the title stands in. Default: the kit's picture, `#view`.
  - `start`: the button's words. Default: `WORDS.start`.
- It gives back `{ el, press(), gone }`. `press()` does what the press does, for play scripts.
- While the title shows, `<body>` carries `data-world-title="on"`, and `world.css` hides `.band`, `.press-corner`, `.plates`, `.press-title`, `#label` and `.world-tools`. The picture therefore fills the page until the press, and then the band comes back. The discovery glass, which stands in the band, is hidden with it.
- The button has the classes `btn sun big next`, so it is the yellow next press with the turning outline.

What each opening must add:

1. On a **new game only**, build the world map with the clouds over it (`arrive({ ..., wait: true })`, below) and call `titleBeat()` with the game's name. A child who comes back to a game part-way through lands on the game's own map as now and never sees the title beat.
2. In `onStart`, call `a.begin()`. The music needs no new code in the game page: the game page already listens for the first press inside the level's frame (`hearPress()` in each `game.js`), and this press is that first press. Start the opening's own ambience here too (Robot Farm today starts it only at the landing, in `handOver()`).
3. Remove any title that the opening shows for three seconds today (`showTitle()` or the opening's own), because the title beat takes its place.
4. The play script checks, after `t.press()`, that `window.game.music()` reports `heard: true` and a piece wanted.

## `arrive.js`: the arrival on the world map

```js
import { arrive, mapLook, MAP_LOOK, NOTES } from '<path>/world/arrive.js';
const a = arrive({ THREE, scene: s, world, signs: (id) => signPlates[id], state: worldState('robot'),
  note: (f) => beep(f, 0.12), done: () => { /* the destination's sign becomes the next press; Florence speaks */ }, wait: true });
s.tick = (t, dt) => { world.tick(t); a.tick(t, dt); /* the opening's own */ };
```

`arrive(options)`:

| Option | What it is |
|---|---|
| `THREE` | The page's THREE (from the kit's `stage.js`). |
| `scene` | The kit scene object made by `newScene()` (its group `s.g` is used), or any THREE group. It must be the group the world was built in: Power City builds its world in a shifted group (`wg`, moved by `OFF`), so it passes `scene: wg`. |
| `world` | What `buildWorld()` gave back. Its `marks` are used for the moving things. |
| `signs(id)` | Gives the opening's sign for a town id: a kit plate made by `plate()` (its `hide` is used) or a plain element (its `visibility` is used). Return `null` for a town with no sign. |
| `state` | `worldState(here)`. `state.here` is the destination. |
| `note(f, i)` | Called as each finished town appears, with the frequency of its note (523, 587, 659, 698 and 784 hertz for the first to the fifth, `NOTES`) and its place `i`. The opening plays it, for example `beep(f, 0.12)`. |
| `done()` | Called once, when the destination's sign has popped (or at `finish()`). The opening makes the destination's sign the next press here and puts Florence's sentence in the band. In chapter 2 (21 December 2026) it is called at the start of the arrival instead (at `begin()`, or at the first frame when there is no title), so that Florence's sentence is in her band from the start; the destination's sign still stays hidden until it pops last, so the one press still appears only when the ticks have finished. |
| `wait` | `true`: the clouds cover the map until `begin()`. Use it with the title beat. Default `false` (the sequence starts at once). |
| `instant` | `true`: the end state at once, with no sequence (the world map screen uses this). |
| `ribbonWidth` | The ribbon's width in units. Default 0.5, as the plan says. |

It gives back:

- `a.begin()`: the clouds part and the sequence starts. Needed only with `wait: true`.
- `a.tick(t, dt)`: call every frame with the seconds and the seconds since the last frame. It moves the clouds and the moving things and advances the sequence.
- `a.finish()`: jumps to the end state at once and calls `done()` if it has not been called. Call it when the child presses the destination early.
- `a.hold(T)` and `a.release()`: for pictures only. They show the sequence as it is `T` seconds after `begin()` and stay there.
- `a.T`, `a.over`, `a.END` (the length of the sequence), `a.chain` (the towns the ribbon runs through), `a.route(fromId, toId)` (the road squares between two towns), for checking.

What it does, in order (`TIMES` in the file):

1. 0 to 1.2 seconds: eight flat white block clouds slide outward, four to the north and four to the south, and go on drifting east, coming round again from the west. Seen from the height of the map they are then out of the picture: a northern row left at the far edge of the map showed only as dark cloud shadows on the water, so the plan's "go on drifting slowly across the map" is not seen. Keeping some clouds in sight without covering a town is a design question for the plan's author.
2. Each finished town starts under its own low bank of cloud. One after another, 0.7 seconds each, the bank lifts and thins away, the town's sign pops in, and `note()` is called. The towns of the chapter that are neither finished nor the destination show their signs when the clouds have parted.
3. A ribbon of light (pale teal-white, glowing) grows along the roads from each finished town to the next as it appears, and then on to the destination. Each stretch is the shortest way over the road squares (`isRoad()`) between the road squares nearest the two towns' middles.
4. The destination's sign pops last, 0.7 seconds after the last town, and `done()` is called. With five finished towns (Power City) the whole sequence takes 5.4 seconds. Since 21 December 2026 the whole sequence takes at most `MOST` (4) seconds however many towns are finished: when the towns do not fit at 0.7 seconds each, each town's turn (and its stretch of ribbon and its bank of cloud) is shortened to share the time left, so Power City's and Rocket Base's five finished towns take 0.42 seconds each.
5. In each finished town one thing moves: the red bus on the City Streets street (only when the world was built with `streets: true`), two drones circling the Sky Routes tower, a tractor along a Robot Farm row, and a heron crossing Wildlife Detective. They are built inside `world.marks[id]`, so a landmark that an opening hides (Robot Farm hides `world.marks.robot`) hides its mover too.

The opening keeps its own signs and words: `arrive()` only hides them, pops them and shows them. A sign that pops gets the class `world-pop` for 0.45 seconds. Only the six towns of the chapter should have signs (section 2.5, item 6): an opening that makes signs for all twelve towns (Robot Farm today) makes only six.

**The look of the map** (section 2.5, item 7): `MAP_LOOK` holds the sky (`#7fbff0` at the top to `#dff1f7` at the horizon), the thin haze, and the warm sun `#fff1d6` from the south-east. `mapLook(null)` gives the options for the kit's `newScene()`; `mapLook(s, { drawSky, renderer, THREE })` puts the look on a scene that already exists (pass `drawSky` from `stage.js`). Passing `renderer` and `THREE` makes the shadows hard-edged, which changes the renderer of the whole page, so an opening passes them only if its ride may keep hard shadows. The sun's shadow camera must cover the map: the demo and the world map screen set it to a half-width of 360 round `[-170, 30]`.

What each opening must add: build its scene with `newScene(330, mapLook(null))` (or call `mapLook(s, { drawSky })` on its own scene), create `arrive()` after `buildWorld()` and its signs, call `a.tick()` in its tick, call `a.begin()` from the title beat's `onStart` (new game) or create it without `wait` (if the opening is ever shown without the title), make the destination's sign pressable in `done()`, and call `a.finish()` if the destination is pressed before `done()`. The dive after that is the opening's own (rules T1 to T9).

## `path.js`

```js
import { near, turnTo, checkPath, compareCamera } from '<path>/world/path.js';
```

- `near(h, ref)`: the heading `h` (radians) moved by whole turns until it is within half a turn of `ref`. Use it for every straight piece's heading after a bend (`near(head(d0), last)`), before averaging two headings, and before easing one heading towards another.
- `turnTo(from, to, k)`: eases `from` towards `to` by the share `k`, the short way round. It replaces `rotation.y += (target - rotation.y) * k` (Robot Farm's hens).
- `checkPath(path, step = 0.5, maxDeg = 30)`: walks a path in steps and gives back every place where the heading changes by more than `maxDeg` degrees in one step, as `[{ d, from, to, jump }]` in degrees. An empty list is a pass. `path` is anything with `length` (or `total`) and `at(d)` giving `{ h }`, which the journeys' `makePath()` gives, or a function `d => heading` with `length` set on it.
- `compareCamera(path, camAt, step = 0.5, maxDeg = 30)`: the same walk, comparing the camera's heading `camAt(d)` with the vehicle's, and reporting where they differ by more than `maxDeg`. This is the test of section 2.7, item 3.

It imports nothing and runs under Node. `node path-check.mjs` shows it finding a whole-turn jump in a path built the faulty way and none in the mended one.

## The world map screen: `index.html`

A game opens it with `../world/index.html?from=eco` (Eco Town, from `concepts/game/`) or `../../world/index.html?from=robot` (the others, from `concepts/<game>/game/`). `from` is the id of the game the child came from.

- The camera starts low over the town the child came from and rises to the whole world in 1.5 seconds.
- All six towns of the chapter have a sign, and all six are yellow plates that can be pressed. A finished town is in full colour, with a tick and the word for finished; a town part-way through shows the word for carrying on; the first town that is not finished shows the word for next and is the next press, with the turning outline. Towns 7 to 12 are pale landmarks without signs.
- The ribbon runs through the finished towns at once, with no cloud sequence. The moving things move.
- One press on a sign hides the signs, dives towards that town for 0.8 seconds and opens that game's page (`../game/index.html` for Eco Town, `../<game>/game/index.html` for the others). The game opens on its own map, or on its opening if it has never been started, as it does from the start page.
- Florence says the world sentence, or the second form when all six towns are finished.
- The round house button, on the site only (the address contains `/eco-town/concepts/world/`), goes to the AI Lab start page, three folders up. It is made by `cornerButton({ icon: 'home', says: WORDS.home })` (section 3.5; changed over by the round button's builder on 12 December 2026).
- The music button stands at the top right. The music is Flowerbed Fields at 0.14 through `concepts/game/music.js`: it is asked for at once, which plays when the browser allows it after the press that brought the child here, and again on the first press.
- `window.world` gives `state`, `signs`, `arrive`, `go(id)`, `went` (where a press went), `rising` and `music()` (`{ wanted, on, now }`) for play scripts.
- For checking only: `?worlddone=`, `?worldstarted=`, `?corner=on` (shows the house button off the site), `?nogo` (stays on the page after a press) and `?hold=<seconds>` (holds the rise).

What the main session adds at release: `concepts/world/` to the copied folders in `games/ecotown/build.mjs` (`index.html`, the `.js` and `.css` files; not `pictures/`, `demo.*`, `shots.mjs` or `path-check.mjs`).

What the round button's builder (step 3) added to each game (done on 12 December 2026): on its map screen, `cornerButton({ into: <the map's view>, icon: 'world', says: …, map: () => { location.href = '<path>/world/index.html?from=<id>'; } })`, with `<path>` `../world/` for Eco Town and `../../world/` for the others.

## What I did not do

- I did not join anything into a game, change any `game.js`, level file or opening, or touch `pressable/`, `debrief/`, `instruct/` or `discovery/`.
- The ribbon is 0.5 units wide, as the plan says. From the height of the map that is about one pixel: it reads as a thin bright line along the roads, and it is easy to miss beside the grey roads. Whether to make it wider is a design question for the plan's author.
- The ribbon's corners are closed by letting each run reach half a width past its end; at 0.5 units this cannot be seen.
- The trees of the City Streets landmark are `ecoTree()` as the plan says; they keep their full green even while City Streets is pale, because `ecoTree()` takes no colour.

## The signs on the world map screen, repaired (16 December 2026)

Reviewers of games 7, 8, 11 and 12 reported three things about the world map screen (`index.html`) that a child sees at the end of a game.

**Signs that overlapped.** This was a real fault. In chapter 2 the six large signs of games 7 to 12 covered one another and several ticks of chapter 1 (Rocket Base's sign covered Impossible Inventions' sign and its word, Rescue Crew's covered Smart Port's, Operation Surprise's covered the ticks of Robot Farm and Wildlife Detective). The map of chapter 1 had a small form of the same fault: the corner of City Streets' sign tucked under Eco Town's, and Power City's touched Eco Town's at 1280 by 720. What changed, in `world-map.js` and `world-map.css` only: on this screen the six signs of chapter 2 are a little smaller (the name 16 pixels instead of 18, the number and the word 14 pixels) and stand at new places, `SIGN_AT_CH2`, each over or beside its own town: Rocket Base's above Impossible Inventions', Rescue Crew's just south of its town, the others above their towns. In chapter 1 Eco Town's sign stands a little lower (height 24 instead of 30) and City Streets' a little higher (40 instead of 32); nothing else on the chapter 1 map moved. The openings keep `SIGN_AT2` in `signs2.js` unchanged, because there only one large sign shows.

**"7Festival FrenzyNext".** On screen the number, the name and the word were always apart (the sign is a row with a 9-pixel gap). The words ran together only when a script read the sign's text, because there was no space between the parts in the page. There is now a space between them, which changes nothing on screen.

**"Next" on Festival Frenzy after Impossible Inventions.** This is the rule working as intended. The world map screen marks as next the first town of chapter 2 that is not finished on this device. The play script of Impossible Inventions starts from an empty device and plays only game 8, so game 7 was not finished there, and Festival Frenzy was rightly the next town. (The openings, unlike this screen, count every earlier game as finished; whether this screen should do the same when the child comes from a later game is a question for the owner, and nothing was changed.)

**Checking.** `signs-check.mjs` opens this screen with eight records (chapter 1: all six, three, and a gap; chapter 2: seven, eight, only game 8, all twelve, and a gap) at 1280 by 720 and 1366 by 768, saves a picture of each and lists any sign that touches another, the music button, the band or the edge: `NODE_PATH=$(npm root -g) node signs-check.mjs signs-repair/after`. Before the repair every record had touching signs; after it none has. The pictures are in `pictures/signs-repair/before/` and `pictures/signs-repair/after/`, with a contact sheet of each.

## The town without a number: Community Planners (24 December 2026)

Community Planners (`plan`) stands in chapter 1 straight after Eco Town, on a small plot east of the river. It has no number, and the other towns keep 1 to 12.

- **`state.js`** has a new list, `CHAPTER1`: `eco`, `plan`, `roads`, `sky`, `robot`, `wild`, `power`. Everything that follows the order of chapter 1 reads it: what counts as finished before a game, what is next, the ribbon, the signs. `ALL` and `EVERY` hold the new town too. `ORDER` is still the six numbered games, because Power City's opening gives each town of `ORDER` a sign from its own table of six places and would stop with an error at a seventh. A new page should use `CHAPTER1`.
- **`world.js`** gives the town as `n` a value that is written as nothing and is never less or more than a number. A page that writes `${t.n}` writes nothing, and a page that asks for the towns with `t.n <= 6` finds the same six as before.
- **The world map screen** shows its sign with the name only. In chapters 2 and 3 it has a round tick like the other towns of chapter 1.
- The pictures are in `pictures/community-planners/town-1/`, and the check of the signs in `pictures/community-planners/signs-1/`.
