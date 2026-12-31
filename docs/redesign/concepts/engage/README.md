# Shared effects for every game

This folder holds the pieces that every game uses in the engagement round. What each piece is for, its numbers and its rules are in `docs/redesign/engagement/BUILD-PLAN.md`, section 1. Read that section first. This page says how to use the files.

Nobody who builds a game changes a file here. If something is missing, write it in the game's `game/QUESTIONS.md` and go on with the next item.

## The files

| File | What it gives |
|---|---|
| `base.js` | `reduced()`, `setSpeed(k)`, `clampColour(c)`, `unitFor(camera, at, view)`, `pixelsAt(camera, at, view)`, and the two clocks `wait(sec)` and `run(sec, fn)` |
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

The exact interface stands at the top of each file. Choices the plan left open are in `NOTES.md` (sound, bursts, waves, breath) and `NOTES-B.md` (carry, hand, toy, lamp). What was changed after the judgment in `GATE.md` is in `NOTES-GATE.md`, and wins over both.

## How a level uses them

```js
import { setSpeed, unitFor } from '../../../engage/base.js';
import { sfx } from '../../../engage/sound.js';
import { makeBursts } from '../../../engage/burst.js';
import { wave } from '../../../engage/wave.js';
import { breath, after } from '../../../engage/breath.js';

setSpeed(SPEED);                                   // the level's own fast play, once
const bursts = makeBursts(THREE, scene);           // once for each scene
// in the level's frame function:  bursts.tick(dt);   dt in seconds of real time

await breath({ sec: 0.6, dim: (k) => { sun.intensity = 3.2 * (1 - 0.12 * k); } });
sfx('knock'); bursts.burst('dust', door, { size: 's', unit: unitFor(camera, door, view) });
await wave({ from: door, things: homes.map((h) => ({ at: h.position, on: () => h.light() })), size: 'l' });
after(3, showRings);                               // the rings wait three seconds after a great moment
```

Things to know:

- **Give the pieces the game's own `THREE`.** They never load a copy of their own.
- **Do not divide by the level's `SPEED` as well.** After `setSpeed()` every piece does it by itself, `tick(dt)` included.
- **A burst needs `tick(dt)` on every frame.** The wave, the pulse, the breath and the camera moves run by themselves, and need only that the level goes on drawing.
- **The size of a burst and of a pulse is worked out for the screen by `unitFor()`.** For a burst, pass `unit: unitFor(camera, at, view)` to `burst()` or `ring()`. For a pulse, pass `unit: unitFor(camera, at, view, { pulse: true })`, with `at` near the middle of the path. `view` is the element that holds the picture. Without `pulse: true` the bead comes out half as large again as it should.
- **Tell `unitFor()` how tall a person is if your people are not about 1.5 units tall:** `unitFor(camera, at, view, { person: 6 })`. A block is never larger than a fifth of that height. Where the camera is so far away that this limit is reached (3.3 for a person of 1.5), use the next size of burst up.
- **The `radius` of a ring is always in the scene's own units.** `unit` changes only the size of its blocks.
- **Give `respond()` the camera every time,** as `respond(THREE, object, material, { bursts, at, camera, view })`. Without it the piece cannot make a small answer large enough to be seen.
- **`on(k)` of a thing in a wave is called once,** when the wave reaches it. The thing plays its own small movement.
- **Bursts, waves and pulses choose no moment and play no sound for you,** apart from the notes and the chord of a wave. The level calls `sfx()`.
- **`jolt` and `lean` do not touch `camera.position`,** so they work in a level that sets its camera on every frame.
- **Nothing here is yellow.** A colour close to the yellow of pressable things comes out as cream.
- **Reduced motion is already dealt with inside each piece.** Do not write a test of your own round them.
- **Sound starts with the child's first press in that page.** A bed also obeys "Music off". If the game has a sound setting, pass it on with `setSound(on)`.

## When the lamp may be used

The lamp is for scenes that are dark, and its strength follows the ground. Take one picture of the level as dimmed, without the lamp, and read the brightness of the ground where the child will sweep, as a share of white.

- Where the ground is darker than 25 per cent, use the lamp at its usual strength of 6.
- Where the ground is between 25 and 45 per cent, use `strength: 3` and `colour: '#fff0dc'`, so that green ground does not turn lime.
- Where the ground is brighter than 45 per cent, do not use the lamp.

In every case take one picture with the lamp on. The middle of the pool must be no brighter than 80 per cent of white, with no colour channel at its limit. If it is brighter, halve the strength until it passes.

## For every game builder

These rules are copied from `GATE.md`, the judgment of the pieces, and stand beside the rules in section 0 of the plan and the rest of this page. A "point" with a number is one of the open points decided in `GATE.md`.

1. **Size every burst and every pulse for the screen.** Pass `unit: unitFor(camera, at, view)` each time. Never rely on the default of 1 unless your camera is as close as the demonstration's.
2. **Look at one picture of every burst at 1280 by 720 without enlarging it.** If you cannot see the blocks at once, the burst is too small, and you use the next size up. A burst nobody sees is worse than none.
3. **Keep the largest burst for the largest moments.** Size large, streamers and confetti appear only where part 2 of the plan names them.
4. **Keep bursts and washes off faces, off figures the child must read, off pressable things and off anything written.** The wash of a wave never lies on ground that carries a sign, a marking, a number or a ring that the child needs at that moment.
5. **No effect is yellow, and no effect looks like a ring on the ground.** If a light on the ground comes out yellow or lime in your picture, lower it or change its colour to cream.
6. **Use the lamp only in a dark scene, at the strength that point 4 gives for your ground,** and take the one picture that proves the pool is not glaring. Everything that can be pressed must be findable with the lamp off.
7. **Always give the camera to a toy answer,** and picture each toy three times during its answer. The answer must be plain in one of the three.
8. **A toy is never needed, never outlined and never changes the pointer.** Nothing that can be pressed is given a toy answer.
9. **The recorded tune is played by the reward and by nothing else.** Use `chord({ size: 'l' })` for your own great moment. If your game's closing already plays a chime or a tune within ten seconds of the reveal's own, remove the game's own.
10. **After a wave, a large burst or the reward, the rings and the turning outline wait three seconds** (`after(3, showRings)`), and then only the most likely next press shows.
11. **Never start a breath, slowed time, a jolt or a lean while the child is in the middle of an action,** and never let one hide a button the child needs.
12. **The hand never passes strength, length or speed to the level's result.** The level reads only "done", or the chosen notch or stop. Every handle has its plain click and its do-nothing path, and you prove all three ways.
13. **Draw the tremble and the hint yourself, on the handle, from the values the piece gives you.** The handle carries the turning outline as the next press. Add no arrow and no word.
14. **In a dragging scene, give every place to `places`, right and wrong alike,** so that the lean towards a place never tells the answer.
15. **Call `stage(n)` when a level opens and again when it closes,** send a long quiet passage as a mood and not as a dip, and do not expect `drone` or `bells` with any piece but `summer-park`; point 9 says what to use in their place.
16. **Do not write a test for reduced motion round a piece,** and do not divide by your level's speed as well. Both are done inside the pieces.
17. **Say in your notes what a person must still judge.** You cannot hear or feel anything in the cloud machine, and neither could I. List each sound, each movement and each piece of music that your items add, so that the person who plays knows where to listen.

## Seeing and checking

Open `demo.html` through any small web server that serves `docs/redesign`, and press everything with the sound on. `demo.html?speed=0.3` plays all of it slowly.

`node docs/redesign/concepts/engage/shots.mjs` does every piece with real mouse events, prints a line for each check, and makes `pictures/sheet.jpg` and `pictures/sheet-reduced-motion.jpg`. A word after it, such as `wave` or `hand`, does only that part and leaves the sheets alone. It holds the page's clock and moves it by hand, so a slow machine still pictures the right moment.
