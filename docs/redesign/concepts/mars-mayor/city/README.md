# The city: the shared place of Mars Mayor

This folder is the place that every level of Mars Mayor uses. The first builder made it from `../DIRECTION.md` and `../BUILDER-RULES.md`. No level is built here, and levels do not change these files.

## How a level uses it

```js
import '../../../level-kit/shell.js';
import { newScene, setScene, start } from '../../../level-kit/stage.js';
import { buildCity } from '../../city/city.js';
import { CAMERAS } from '../../city/layout.js';
import { alive } from '../../city/alive.js';
const s = newScene(), V = CAMERAS.office, C = buildCity(s, { colour: 'leaf', emblem: 'dome', look: V.look, parts: 'square' });
C.focus(V.focus, V.half, V.y); C.hall.room(V.room); C.settle();
Object.assign(s, { eye: V.eye, at: V.at, fov: V.fov, minAspect: V.minAspect, bloom: 0.35, ao: 0.7 });
s.tick = (t, dt) => C.tick(t, dt);
setScene(s); start();
```

The first lines of every file say how to call it, and `demo.js` shows every call that the sample pictures needed. Use `parts: 'square'` for a scene at street level and `parts: 'all'` when the whole city can be seen.

| File | What it gives |
|---|---|
| `layout.js` | The plot, the neighbourhoods, the rail, the twelve places of City Crisis, the signboards' places, every camera, and the helpers that turn a share of the picture into a place. |
| `city.js` | The whole city, with its light, lamps, homes, dust, tank, solar field, crowd, trams and every mark that the child's record leaves on it. |
| `rooms.js` | The Town Hall with its steps, Rule Room, office, glass gallery and roof terrace. |
| `sky.js` | The looks of every hour and the dust. |
| `domes.js`, `tram.js`, `machines.js` | The glass, the trams on their one rail, and Abacus, the runners, the pipes, the bell, the plates, the fountain and the other fittings. |
| `folk.js` | The seven named people, thirty other residents, the hens and the cat. |
| `measures.js` | The measure board, with ten lamps for each check. |
| `wall.js` | The control wall of level 5. Its nine controls work. A level gives it the look ahead. |
| `rack.js` | The rule rack, made from the record in one place. |
| `plot.js` | The starting settlement of My Mars City and a maker for each piece. |
| `emblems.js`, `mats.js` | The small pictures, and the materials and plain parts. |
| `click.js`, `alive.js` | What can be pressed, and what answers the mouse as a toy. |
| `city-sound.js` | The small sounds. |
| `record.js` | The record on the device, `marsmayor.v1`, and the ready-made parts for a level opened alone. |
| `discoveries.js`, `earned.js` | The fifteen discoveries, and the questions that say when each is made. |
| `city-words.js` | The words that the shared pieces carry, copied from `../WORDS-WRITTEN.md` by their W numbers. |
| `sort-model.js`, `storm-model.js`, `tram-model.js`, `rule-model.js`, `charter-model.js` | The numbers of levels 1 to 6, with no drawing in them. |

## The checks

`node model-check.mjs` reproduces every line of `../model-runs/RESULT.txt` and checks the outcomes in the briefs. It printed "44 of 44 lines are the same" and "All 377 passed."

`node discoveries-check.mjs` checks the points and the words of the ledger, and plays each level's shortest path to its three discoveries. It printed "All 74 passed."

`python3 yellow-check.py <a folder of pictures>` counts pixels near the button yellow in the picture above Florence's band. It leaves out the corner that holds the round map button. The control wall is yellow because everything on it can be pressed.

## The pictures

`demo.html?shot=opening` shows one sample. The names are opening, office, crisis, sol2, revolt, absurd, rule, wall, day, creative, terrace, map and band. `&boxes=0` takes the grey boxes away. The script serves the page on port 9500 and always writes to the folder you name:

```
export NODE_PATH=$(npm root -g)
node shoot.mjs --out=t9 --size=1280 office crisis
node shoot.mjs --out=samples-2 --size=both
```

With `--sheet` the script renders nothing and only makes the contact sheets of a folder again.

The finished samples are in `pictures/samples-1/`, with `sheet-1280.jpg` and `sheet-1366.jpg` beside them. The folders `t1` and onwards hold earlier tries.
