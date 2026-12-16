# Rocket Base: the shared place

This folder is the shared place of Rocket Base, game 12. It was built by an Opus builder on 14 December 2026 from `../DIRECTION.md` and `../BUILDER-RULES.md`, without design decisions of its own. Where the plan was silent, the builder chose the smallest thing and wrote the question in `../QUESTIONS.md`. No level is built here. The shared folders (`level-kit`, `pressable`, `discovery`, `instruct`, `world`, `debrief`) are used and were not changed.

## The files

The base itself, drawn with three.js through the level kit's `stage.js`:

- `layout.js` holds the plot of sixteen by twelve squares, the places, the coast, where the Kestrel stands, the flags, the signboards, the levels and their names, the time of day of each level (`TIMES`) and each level's camera (`CAMERAS`).
- `mats.js` holds the materials and the textures in the block style. `sky.js` holds the sky, the sun, the moon and the haze for any hour.
- `folk.js` holds the people (the named crew, the painters, the crowd), the test dummies Flop and Flump, the cat, the gulls, the seal and the oystercatchers.
- `rocket.js` holds the Kestrel, the mission patches and badges, the crawler, the foam, the steam and the test engine.
- `machines.js` holds Tick, the Compass, the displays, the sensors, the gauges, the beacons and the signs.
- `base.js` gives `buildBase(scene, options)`, which lays the whole base and gives back `B`. `rooms.js` builds the six inside places (the bunker, the hall, the cockpit, the top of the tower, Launch Control and the roof terrace).

How a level uses it, in short:

```js
import { newScene, setScene, start } from '../../../level-kit/stage.js';
import { buildBase, CAMERAS } from '../../base/base.js';
const s = newScene(60); const B = buildBase(s, { room: 'bunker' });   // or no room for the outdoor base
B.setTime(19.67); B.setRocket('pad'); B.setColour('teal'); B.setPatch('kestrel');
const C = B.room ? B.room.cam : CAMERAS.engine;                       // a room brings its own camera
Object.assign(s, { eye: C.eye, at: C.at, fov: C.fov, camera: B.camera(C) });
s.tick = (t, dt) => B.tick(t, dt);
setScene(s); start();
```

`demo.js` is the full worked example.

`B` also gives `setFlags`, `setWind`, `setTrail`, `setMarks`, `person(name)`, `addPainters`, `addCrowd`, `addFoam`, `addSigns`, `focus` and, in a room, `B.room` with that room's own parts (for example the bunker's plugs, gauges and burn clock, the cockpit's twelve rings and fuel gauge, Launch Control's Evidence Wall and countdown). `B.things` lists everything the child can poke.

**A level must clear the kit's label.** The level kit puts its own small label into the picture; a level sets it to nothing with `setPlace({ number, town: 'Rocket Base', level, label: '' })` (with the level's own number and name) from the kit's `shell.js` (the demo page hides it), because nothing in the game may say "trial" or "placeholder".

The parts that make no picture:

- `engine-model.js`, `shake-model.js`, `compass-model.js`, `abort-model.js` and `wind-model.js` are the five tests, without three.js, so that a level and a check can both use them. `model-check.mjs` proves every result that each brief says must come out (35 checks, all passing).
- `record.js` keeps the game's record on the device under `rocketbase.v1`. Only the field `nav` is known to be exact; the other fields are marked "to be checked against the brief" (see `../HANDOVER.md`).
- `evidence.js` chooses the case of each of the four Evidence Wall cards from the record. The sentences are the writer's and have not arrived.
- `discoveries.js` is the ledger for the shared discovery glass: fifteen events, 5, 5 and 10 for each of levels 1 to 5, 100 in all. What each is awarded for and its sentences are still empty, so `discoveries-check.mjs` reports it as not finished.
- `click.js` marks what can be pressed through the shared pressable code, with one next press only and nothing pressable while the instructions are open. `alive.js` makes every person, dummy, animal and machine answer the mouse like a toy, with no yellow and no outline. `base-sound.js` makes the base's small sounds in the browser and stays silent until the child's first press.

## The pictures and the checks

- `demo.html` with `demo.js` shows any sample picture: `demo.html?shot=opening` (also `engine`, `shake`, `nav`, `abort`, `count`, `closing`, `map`, `signs`).
- `shoot.mjs` renders the sample pictures at 1280 by 720 into `pictures/samples/` (or `--out=<folder>`) and makes `sheet.jpg`. Earlier rounds are kept in `pictures/test1`, `round1`, `round2` and `round3`.
- `load-check.mjs` loads every shared file in the browser and checks the pokes and the single next press.

Run every script by its full path with `NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules` in front (the model and ledger checks need only `node`).
