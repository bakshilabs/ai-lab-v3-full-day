# The shared shell of games 19 to 24

This folder makes the higher level once for all six games (`../AGREEMENT.md`, section 7). It holds no scene, no person, no machine and no activity of any game. A game gives it its own colours, light, things and sounds, and changes nothing in it. The note at the top of each file lists what it gives.

From `<game>/<place>/` the shell is `../../careers-chapter/shell/`; from `<game>/levels/<n>/` it is `../../../careers-chapter/shell/`. The page is a level kit page (`<html data-press-kit>`), as every new game's page is.

**The words in the address.** `?plain=1` turns the costly passes off, for the cloud machine's plays. `?speed=0.25` plays every timed move four times slower, and `?speed=4` four times faster. `?sound=off` is silence.

## look.js

```js
import * as stage from '../../level-kit/stage.js';
import { lookOn, setLook, softShadow, shafts, motes, mirror, onGlass, environment, glass, hot } from '../../careers-chapter/shell/look.js';
const look = lookOn(stage, { vignette: 0.3 });             // once, before the first scene; what is given here holds for every scene

const s = stage.newScene(18, { haze: 0.004 });             // or a scene of your own: { scene, eye, at, fov, picks: [], plates: [] }
softShadow(s.sun, { size: 7 });                            // 3 is a hard bright sun, 14 a wide window
s.scene.environment = environment(stage.renderer, { top: '#eef3f8', side: '#c9c2b4', floor: '#6b5a48', lamps: [{ at: [-6, 4, 2], size: [4, 5], colour: '#ffe9d2', power: 7 }] });
setLook(s, { focus: [0, 1, 0], range: 1.6, blur: 14, haze: 0.012, hazeColour: '#cfdcea', bloom: 0.6 });
const beam = shafts(s, { from: [-6, 6, 0], to: [-1, 0, 1], w: 2, d: 1.4, colour: '#ffe2c4', strength: 0.35, sun: s.sun });
motes(s, { at: [0, 2.5, 0], box: [12, 5, 9], n: 700, beams: [beam] });
```

- `lookOn()` also hides the level kit's note about a trial level and placeholder words. The note is the kit's default: its `shell.js` writes it when the page opens and again at every `setPlace()` that has no `label`. A page that does not call `lookOn()` gives `setPlace({ …, label: '' })`.
- **The picture is crisp by default** (`../BLENDER-BUILD.md`, section 4.4; changed on 1 January 2027): no softening by distance, no haze, a glow of 0.1 that begins at 1.6, and a dark frame of 0.1. The settings in the example above only show how a setting is given. No level uses `blur` while the child can act, and haze never lies over a thing the child works with.
- A place made with Blender is loaded with `../place/place.js`, which also gives the scene the finished colours of Blender (`tone`) and turns `ao` off, because its corners are dark in the baked light already.
- `SETTINGS` in the file names every setting with its meaning. They live on the scene, so each scene brings its own. `look.to(s, { dim: 0.35, blur: 18 }, 2)` changes them over two seconds.
- `focus` takes a point, a thing of the scene (it is followed) or a distance. A change of focus is pulled over a third of a second.
- A beam takes at most eight in one scene. With `sun` its light is cut by that light's shadows, so a person who walks through it breaks it. All beams with `sun` in one scene use the same light. A lamp's cone is `kind: 'cone'` with `r` and `spread`.
- `softShadow` works for a sun and a `SpotLight`, not for a `PointLight`. Every other light keeps the kit's shadows.
- Metal and glass need `MeshStandardMaterial` or `MeshPhysicalMaterial` and an `environment`. The kit's plain blocks (`MeshLambertMaterial`) take no reflections.
- `mirror(mesh, o)` needs a flat `PlaneGeometry` with a standard material. It draws the place once more, so two or three in one view are enough. `blur` 0 is a mirror, 1.5 polish, 3.5 wax. `ripple` and `patches` make water and pools. Do not set `onBeforeCompile` on the same material.
- `onGlass({ kind: 'rain' | 'snow', w, h })` gives `mesh` for the window and `shadow({ w, d })` for the floor or a wall. `slide(seconds)` lets the sheet of snow slip off.
- A picture drawn into a target of your own is drawn plainly. For the full look there too, make one more with `makeLook(stage.renderer)` and call `draw(scene, camera, target)`.
- A material brighter than white glows: `new THREE.MeshBasicMaterial({ color: hot('#bfe8ff', 3), toneMapped: false })`.
- The six games never glow in the yellow of a button. Give sunlight as pale peach or pale cream.

## feel.js

Every drag works by dragging and by a click and then a click. `holding()` is true while something is held, and no camera of `travel.js` moves then.

```js
import { carry, pull, turn, tilt } from '../../careers-chapter/shell/feel.js';
carry(stage, { thing: jar, name: 'jar', material: 'glass', on: 1.02, lift: 0.4, places: () => shelf.map((q) => ({ at: q.at, open: !q.full, q })), onMove(share, speed) {}, onSnap(place) {}, onHome() {} });
pull(stage, { thing: knob, name: 'knob', from: [-2, 1, 1], to: [2, 1, 1], notches: 12, coast: 0.33, voice: 'hum', onMove(v, speed) {} });
pull(stage, { thing: handle, place: false, from: [0, 2, 0], to: [0, 1, 0.6], friction: 0.5, heavy: true, returns: true, stiff: (v) => (v > 0.6 ? 0.7 : 0), voice: 'motor', onMove(v) { lever.rotation.x = v; } });
turn(stage, { thing: dial, name: 'dial', sweep: 270, notches: 3, onNotch(i) {}, onMove(v, speed, degrees) { dial.rotation.y = -degrees * Math.PI / 180; } });
tilt(stage, { thing: stick, name: 'stick', radius: 90, voice: (o) => voice('motor', { kind: 'thruster' }), onMove(x, y, amount) {} });
```

| The feel | How |
|---|---|
| Friction | `friction: 0` to `0.9` |
| The snap within 40 pixels | `carry`, with `places`; `px` changes the distance |
| A ratchet | `pull` or `turn` with `notches: 6, ratchet: true`; `f.release()` lets it go |
| A heavy lever | `heavy: true`, `friction: 0.5`, `stiff(v)`, `returns: true` |
| A spring back | `returns: true` with `bounce: 0.8` |
| Something springy that settles into one of its poses | `notches: [0, 0.4, 1], bounce: 0.9, friction: 0.05` |
| Running on after a throw | `coast: 0.33` |
| A stick | `tilt` |
| A thing that swings on its cord | `carry` with `swing` and `heavy`; `lag: 0.1` for a cushion of air |

- `onMove` comes at every picture while the thing moves, also after the child lets go, until it rests. Its first value is always from 0 to 1.
- The feels go by the machine's own clock in equal steps, so a slow page gives the same end as a fast one.
- The things are ordinary blocks of the scene. Mark them with the lure of the pressable module as the plan asks; `can: () => …` says when they may be taken.
- `window.careersFeel.things()` gives every thing that can be taken now with its place on the page and the places it can go, for `mouse.mjs`.
- Where things overlap, the one really under the pointer is taken. The first time a thing is taken the kit's slight camera sway stops where it is, because nothing may move under the hand; a game's own `grip()` sets `stage.cur.still = true` itself.
- A sound given as `voice` follows how fast the thing moves; `string`, `hum` and `water` follow where it is instead. A game's own sound says so with `voice('name', { by: 'place' })`.
- `grip({ over, take, move, drop })` is the hand alone, for a game's own signature drag. Use `slide()`, `weight()`, `spring()` and `elastic()` with it.

## sound.js

```js
import { play, voice, room, space, muffle, register } from '../../careers-chapter/shell/sound.js';
space('hall'); const air = room('hall', { level: 0.8 });
play('snap', { material: 'metal' }); play('toy', { material: 'glass' }); play('failed');
const m = voice('motor', { kind: 'servo' }); m.set(0.6); m.stop();
register({ single: { ping: (e, o) => e.tone({ f: 1400, d: 0.9, v: 0.1, out: { wet: 3 } }) } }); play('ping');
```

- `SHARED_SOUNDS` names them all. `register()` adds a game's own; the shared names are not used again for something else.
- The parts for a game's own sounds are on the engine `e`: `tone`, `noise`, `fm` (bells and glass), `struck`, `pluck`, and for sounds that go on `osc`, `hiss`, `filter`, `going`. `strike(e, material, { hard, size })` is a tap on a material.
- `space('sea')` is the echo under water, and `muffle(true, 1)` takes the high notes away over one second.
- **Which are stand-ins.** Every line of `RECORDINGS` with `file: null` is made in the browser until a recording is approved. When one arrives, put it in `../sounds/` with its line in `LICENCES.md` and write its address in that one line.
- A sound asked for before the child's first press is not heard; a `room()` begins with that press.
- In `v.set(value, speed, at)` the third is a time of the engine (`e.now` and later), and is for a sound planned ahead. A time that is wrong is taken as now.
- `window.careersSound.sample(name, seconds)` gives a sound as samples, and `demo.html?view=sounds` draws every one.

## travel.js

```js
import { glide, through } from '../../careers-chapter/shell/travel.js';
await glide(stage, { eye: [0, 2, 5], at: [0, 1, 0], fov: 36 }, 1.8, { by: [{ eye: [3, 3, 6], at: [0, 1, 0] }] });
await through(stage, { kind: 'water', look, sec: 4, to: justAbove, swap: () => stage.setScene(underWater), after: [justBelow, deep], colour: '#6fb4d6' });
```

- A view is `{ eye, at, fov }`. `by` is a list of views on the way; the path is one smooth line through them.
- Use these for every camera move, and not the kit's own `glide()`, which knows nothing of the child's hand. Nothing can be pressed while one runs, and it waits while the child holds something.
- The second time a level plays the same move it takes half the time. Give the move an `id` if its views are worked out afresh each time. `forgetMoves()` starts again.
- `water` leaves the sound muffled and `water-up` clears it. `glass` and `door` muffle it only as they pass. `muffle` changes this.
- A door is drawn by the game: open it in `during(k)`, where k runs from 0 to 1.

## evidence.js

A guess is always see-through or dashed, and a measurement is always solid.

| Call | What it gives |
|---|---|
| `ghost(thing, { colour, opacity, at })` | A see-through copy: `appear()`, `vanish()`, and `object` to move or pose |
| `thread(parent, { from, to, colour, slack, distance })` | A line of light: `set(from, to, pull)`, `pluck()`, `cut()`. `guess: true` makes it dashed |
| `band(parent, { lows, highs, colour })` | A range: `set()`, and `pinch(lows, highs, 0.9)`, which leaves the old one pale for three seconds |
| `dashed(parent, { box, at, size, ring, points })` | A guess: `prove()` closes it to a solid line, `fall()` drops the dashes, `shake()` |
| `solid(parent, …)` | The same line for a measurement |
| `staff(parent, { at, height, most, step, say })` | `rise()`, `range(a, b)`, `line(v)`, and `pin(v)`, which gives back whether the reading lies inside the range |
| `figure(text, { px, at, parent })` | A figure that faces the camera, white with a thin dark edge |

Lines keep their width in pixels at 720 high at any distance, and `over: true` draws one over everything.

## music.js

```js
import { setPieces, mood, rise, thin, stop, back, isOn, setOn } from '../../careers-chapter/shell/music.js';
setPieces({ home: 'flowerbed-fields', high: 'summer-sunday' }); mood('home'); rise(2); mood('thinking');
```

- **Every piece is a stand-in**: the four pieces of Eco Town. Their beats a minute are not known, so the pulse of `rise()` keeps a pace of its own and the piece is thinned under it. A new piece is one line in `PIECES` with its `bpm`, and the pulse then keeps time with it.
- `mood('pad')` is the under-water and weightless mood, made in the browser. `setPad([three frequencies])` gives it the first notes of the game's home piece.
- `stop()` stops dead, and `back(2)` opens the music again from where it was.
- Do not use `../../game/music.js` on the same page as well.

## moment.js

```js
import { discovery, result, highPoint } from '../../careers-chapter/shell/moment.js';
discovery(D, 'the-echo', { at: stone, stage, flourish: ({ x, y, point }) => bubbles(point), colour: (e) => e.tone({ f: 900, to: 1400, d: 0.2, v: 0.04 }) });
await result({ evidence: [() => runTheTest()], hold: 1.2, marks: [...document.querySelectorAll('.mark')], failed: false });
await highPoint({ look, scene: s, lamps: [lampA, lampB], effect: async () => { await theWholeReefLights(); } });
```

- `D` is the game's ledger for the shared discovery module; nothing else changes there.
- `highPoint()` turns the music off for the silence and opens the `high` mood by itself.

## alive.js

`alive(stage, [{ thing, material, move, idle, click }])`, as its first lines show. Add everything in the picture that cannot be pressed. A thing that can be pressed or taken always answers first. `where()` on what it gives back is for the play scripts.

## where.js

`finishTo()` at the end of a closing and `homeTo()` on the round button of the game's own map. `?nogo=1` keeps the page where it is and writes the address in `window.wentTo`.

## strip.mjs and the demonstration page

A strip of a movement, on one line, with your own port and your own page:

`NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node /Users/arpan.bakshi/Documents/AI-Lab/games-19-24/docs/redesign/concepts/careers-chapter/shell/strip.mjs "page=concepts/careers-chapter/shell/demo.html?view=moments&fx=on" "run=window.demo.discover()" step=120 out=/Users/arpan.bakshi/Documents/AI-Lab/games-19-24/docs/redesign/concepts/careers-chapter/shell/pictures/strip-discovery.jpg`

`shots.mjs` takes the pictures of the demonstration page on port 7220. `demo.html` has the views `room`, `glass`, `feel`, `evidence`, `moments`, `travel` and `sounds`; `demo.js` is also the plainest example of every call.
