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
| `shots.mjs` | Takes the pictures in `pictures/` (one browser at a time). `NODE_PATH=$(npm root -g) node shots.mjs [part of a name]`. |

The ids of the towns are those of `world.js`: `eco`, `roads`, `sky`, `robot`, `wild`, `power`.

## City Streets on the map: `buildWorld(parent, { ..., streets: true })`

`buildWorld()` in `../city-streets/journey/world.js` has one new option, `streets: true`. With it, City Streets has its own plot (pale lilac `#d9cde0` while not finished, soft green-grey `#bcd9a6` once finished) and a landmark: the clock tower with a teal band and a stepped roof, a main street with a green strip, six shops with awnings, a red bus and eight trees. Without the option nothing changes, so the City Streets bus ride and the Sky Routes journey look as they did. The landmark's group is `world.marks.roads`, and its bus is `world.marks.roads.userData.bus`, which `arrive()` drives.

The plan gives every size of the landmark except how far the shops stand from the street. The north row stands with its front half a unit back from the street, and the south row just behind the green strip.

What each opening must change: pass `streets: true` to its `buildWorld()` call (Robot Farm `robot-farm/levels/0-opening/journey/flight.js` line 49; Wildlife Detective `wildlife-detective/levels/0-the-quiet-river/worldmap.js` line 25; Power City `power-city/levels/0-opening/level.js` line 88). Wildlife Detective passes a `modelled()` that draws City Streets' squares as plain ground (`streetsInPlot`), and puts its own blocks of town on them; a square that `modelled()` claims is still drawn by it, so Wildlife Detective must drop that part of `modelled()` and those blocks for the new plot and landmark to show. Power City's `modelled()` is about its own city and does not touch City Streets. Then each opening moves its City Streets sign to stand over the clock tower, which is at world `[wx(25), y, wz(-6)]`, that is about `[-3, 32, -3]`, and checks it in a picture (section 2.2, item 3).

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
| `done()` | Called once, when the destination's sign has popped (or at `finish()`). The opening makes the destination's sign the next press here and puts Florence's sentence in the band. |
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
4. The destination's sign pops last, 0.7 seconds after the last town, and `done()` is called. With five finished towns (Power City) the whole sequence takes 5.4 seconds.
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
- The round house button, on the site only (the address contains `/eco-town/concepts/world/`), goes to the AI Lab start page, three folders up. Until the round button's builder adds `icon: 'home'` and `says` to `cornerButton()` (section 3.5), this page puts the house picture into the button itself and shows its own words to the button's right under the pointer, white with a dark edge. That builder should change the page to use the new options.
- The music button stands at the top right. The music is Flowerbed Fields at 0.14 through `concepts/game/music.js`: it is asked for at once, which plays when the browser allows it after the press that brought the child here, and again on the first press.
- `window.world` gives `state`, `signs`, `arrive`, `go(id)`, `went` (where a press went), `rising` and `music()` (`{ wanted, on, now }`) for play scripts.
- For checking only: `?worlddone=`, `?worldstarted=`, `?corner=on` (shows the house button off the site), `?nogo` (stays on the page after a press) and `?hold=<seconds>` (holds the rise).

What the main session adds at release: `concepts/world/` to the copied folders in `games/ecotown/build.mjs` (`index.html`, the `.js` and `.css` files; not `pictures/`, `demo.*`, `shots.mjs` or `path-check.mjs`).

What the round button's builder (step 3) adds to each game: on its map screen, `cornerButton({ into: <the map's view>, icon: 'world', says: …, map: () => { location.href = '<path>/world/index.html?from=<id>'; } })`, with `<path>` `../world/` for Eco Town and `../../world/` for the others.

## What I did not do

- I did not join anything into a game, change any `game.js`, level file or opening, or touch `pressable/`, `debrief/`, `instruct/` or `discovery/`.
- The ribbon is 0.5 units wide, as the plan says. From the height of the map that is about one pixel: it reads as a thin bright line along the roads, and it is easy to miss beside the grey roads. Whether to make it wider is a design question for the plan's author.
- The ribbon's corners are closed by letting each run reach half a width past its end; at 0.5 units this cannot be seen.
- The trees of the City Streets landmark are `ecoTree()` as the plan says; they keep their full green even while City Streets is pale, because `ecoTree()` takes no colour.
