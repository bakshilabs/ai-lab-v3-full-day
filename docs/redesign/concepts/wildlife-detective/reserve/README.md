# Riverbend Reserve: the shared place

This folder builds Riverbend Reserve once, for every level of Wildlife Detective and for the reserve map. It builds the place, its people, its animals, its machines, its light and weather, its sounds, and the way everything answers the mouse. It makes no camera, no activity and no interface: each level adds those itself. The design is in `../DIRECTION.md` (sections 2, 3, 7 and 8) and the job is in `BRIEF.md`. How a level builder uses it, and what is still weak, is in `NOTES.md`. Questions for the director are in `QUESTIONS.md`.

## What each file gives

- `layout.js` is plain data with no three.js, so that a Node script can read it. It holds the grid of 32 by 24 squares of 6 units (`toWorld`, `toSquare`, `U`, `V`), the river and Alder Brook at every row, the kind of every square (`kindAt`), the height of the land (`groundAt`) and the depth of the water (`waterAt`), every named place with a point to stand at and a point to look at (`PLACES`), the six cameras (`CAMERAS`), the four buoys (`BUOYS`), the six sampling points (`SAMPLES`), the carpet of weed at every size (`weedCells`, `weedOutline`), and the waterways as lists of points (`WATERWAYS`).
- `reserve.js` gives `reserveLook(name)`, `applyLook(stage, look, options)` and `buildReserve(stage, options)`. Its first lines list every option and everything it gives back.
- `looks.js` holds the nine looks of the direction: `dawn-mist`, `night`, `dawn-clear`, `dusk` (which runs from sunset to the first stars with `k` from 0 to 1), `rain`, `after-rain`, `evening-indoors`, `sunset` and `dawn-bright`.
- `water.js` gives the moving, mirroring water with its own character in each place, rings (`ring(x, z, size)`), the carpet of weed as a separate surface that can be shrunk and pulled out raft by raft, and the two underwater views (`buildUnderwater(stage, 'C1' | 'C4', { weed })`).
- `weather.js` gives the sky dome, the mist (weather mist, and the story's mist of not knowing, which can be cleared round a place and parts under the pointer), rain with drips from roofs, shafts of light, stars, the moon, glow-worms and dew.
- `flora.js` gives alder, willow, oak, hazel, reeds, long grass with flowers, ferns, marram, sedge, water lilies and the great Lookout Oak with its platform. Reeds and grass bend away from a point (`bendFrom`), and any plant can shiver (`shiver`).
- `places.js` builds the North Gate, the Ranger Station (with its room inside), the Boathouse Lab, the Footbridge, the Old Pipe, the Otter Holt, Kingfisher Bank, Brook Landing, the angler's jetty, the Hide (with its room and shutter), the Old Boat Dock, the boardwalk of the Reedbeds, the sandbank and the country beyond.
- `animals.js` gives every animal of the direction as a maker, and puts them in their places for the quiet life and the full life.
- `people.js` gives the ranger, the angler, the river scientist, the two volunteers and the family, and stands them at named spots.
- `machines.js` gives the trail cameras, the underwater cameras, the buoys, the survey drone, the canoe, the boat of the journey, the floating barrier, the rake, the dipper, bottles and lanterns; the five lamps of "how sure" (`sure(n)`, `sureHTML(n)`); and the colours `GUESS` and `MINE`.
- `reserve-sound.js` gives the ambiences and small voices, made with Web Audio and no sound files. Nothing plays before the child's first press.
- `alive.js` gives `alive(stage, reserve)`, which makes everything in the reserve answer the mouse.
- `common.js` holds the shared uniforms, the patch that puts the reserve's air and mist on every material, and the `Boxes` class that merges many blocks into one shape.
- `demo.html` and `demo.js` are the look sample (no words). `shoot.mjs` saves the sample pictures and the contact sheet, `alive-test.mjs` checks the aliveness at three window sizes, and `check.mjs` checks the layout.

## How a level uses it, in short

```js
import { newScene, setScene, start, cam } from '../../level-kit/stage.js';
import { buildReserve, reserveLook, applyLook } from '../../reserve/reserve.js';
import { alive } from '../../reserve/alive.js';
import { ambience } from '../../reserve/reserve-sound.js';
const s = newScene(60); cam.near = 0.15;
const L = reserveLook('dusk', { k: 0.2 });
const R = buildReserve(s, { weed: 'today', cleared: ['brookLanding', 'C3'], life: 'quiet', people: { ranger: 'landing' } });
applyLook(s, L, { centre: [x, z], half: 60 });
s.tick = (t, dt) => R.tick(t, dt);
alive(s, R); ambience('dusk', 'otterHolt', { weed: true });
setScene(s); start();
```

## Commands

Run each from this folder.

- `node check.mjs` prints the grid and checks the places (`--weed` also prints the carpet at each size).
- `NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node shoot.mjs` saves every sample picture into `pictures/samples/`, measures the pictures each second at each view (`rates.json`) and makes `pictures/samples/sheet.jpg`. Name shots to save only those, and add `--sheet` to make only the contact sheet.
- `NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node alive-test.mjs` sweeps and clicks the mouse at 1280 by 720, 1280 by 680 and 1024 by 768 and reports page errors.

Both scripts serve the folder on port 8820 with their own small server and stop it at the end.
