# Shared effects for every game

This folder holds the pieces that every game uses in the engagement round. What each piece is for, its numbers and its rules are in `docs/redesign/engagement/BUILD-PLAN.md`, section 1. Read that section first. This page says how to use the files.

Nobody who builds a game changes a file here. If something is missing, write it in the game's `game/QUESTIONS.md` and go on with the next item.

## The files

| File | What it gives |
|---|---|
| `base.js` | `reduced()`, `setSpeed(k)`, `clampColour(c)`, and the two clocks `wait(sec)` and `run(sec, fn)` |
| `sound.js` | `sfx`, `note`, `scale`, `chord`, `hum`, `bed`, `quiet`, `setSound` |
| `carry.js` | `carry3d`, `carryDom`, `land` |
| `hand.js` | `hold`, `pull`, `turn`, `rub` |
| `burst.js` | `makeBursts` and `burstDom` |
| `wave.js` | `wave`, `pulse`, `pulseDom` |
| `breath.js` | `breath`, `slow`, `jolt`, `lean`, `after`, `music` |
| `toy.js` | `respond`, `second` |
| `lamp.js` | `lamp` |
| `../game/music.js` | the music that listens; a level reaches it only through `music()` of `breath.js` |
| `pieces.js` | the measured tempo and key of the four pieces of music. Only `game/music.js` reads it |
| `demo.html`, `shots.mjs` | every piece alone, and the script that pictures and checks it |

The exact interface stands at the top of each file. Choices the plan left open are in `NOTES.md` (sound, bursts, waves, breath) and `NOTES-B.md` (carry, hand, toy, lamp).

## How a level uses them

```js
import { setSpeed } from '../../../engage/base.js';
import { sfx } from '../../../engage/sound.js';
import { makeBursts } from '../../../engage/burst.js';
import { wave } from '../../../engage/wave.js';
import { breath, after } from '../../../engage/breath.js';

setSpeed(SPEED);                                   // the level's own fast play, once
const bursts = makeBursts(THREE, scene);           // once for each scene
// in the level's frame function:  bursts.tick(dt);   dt in seconds of real time

await breath({ sec: 0.6, dim: (k) => { sun.intensity = 3.2 * (1 - 0.12 * k); } });
sfx('knock'); bursts.burst('dust', door, { size: 's' });
await wave({ from: door, things: homes.map((h) => ({ at: h.position, on: () => h.light() })), size: 'l' });
after(3, showRings);                               // the rings wait three seconds after a great moment
```

Things to know:

- **Give the pieces the game's own `THREE`.** They never load a copy of their own.
- **Do not divide by the level's `SPEED` as well.** After `setSpeed()` every piece does it by itself, `tick(dt)` included.
- **A burst needs `tick(dt)` on every frame.** The wave, the pulse, the breath and the camera moves run by themselves, and need only that the level goes on drawing.
- **The numbers of a burst and of a pulse fit a scene in which a person is about one to two units tall.** For a scene of another size, give `unit`: `makeBursts(THREE, scene, { unit: 4 })`, `pulse({ ..., unit: 4 })`.
- **`on(k)` of a thing in a wave is called once,** when the wave reaches it. The thing plays its own small movement.
- **Bursts, waves and pulses choose no moment and play no sound for you,** apart from the notes and the chord of a wave. The level calls `sfx()`.
- **`jolt` and `lean` do not touch `camera.position`,** so they work in a level that sets its camera on every frame.
- **Nothing here is yellow.** A colour close to the yellow of pressable things comes out as cream.
- **Reduced motion is already dealt with inside each piece.** Do not write a test of your own round them.
- **Sound starts with the child's first press in that page.** A bed also obeys "Music off". If the game has a sound setting, pass it on with `setSound(on)`.

## Seeing and checking

Open `demo.html` through any small web server that serves `docs/redesign`, and press everything with the sound on. `demo.html?speed=0.3` plays all of it slowly.

`node docs/redesign/concepts/engage/shots.mjs` does every piece with real mouse events, prints a line for each check, and makes `pictures/sheet.jpg` and `pictures/sheet-reduced-motion.jpg`. A word after it, such as `wave` or `hand`, does only that part and leaves the sheets alone. It holds the page's clock and moves it by hand, so a slow machine still pictures the right moment.
