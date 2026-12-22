# The base: the shared place of Mars Base

This folder is the place that every level of Mars Base uses. The first builder made it from `../DIRECTION.md` and `../BUILDER-RULES.md`. No level is built here, and levels do not change these files.

## How a level uses it

```js
import '../../level-kit/shell.js';
import { newScene, setScene, start } from '../../level-kit/stage.js';
import { buildHab } from '../../hab/hab.js';
import { alive } from '../../hab/alive.js';
const s = newScene(40), H = buildHab(s, { stripe: 'teal', flag: 'fern', look: 'late' });
Object.assign(s, H.view('base'));
s.tick = (t, dt) => H.tick(t, dt);
setScene(s); start();
```

Paths depend on where the level's page stands. The first lines of every file say how to call it, and `demo.js` shows every call that the nine sample pictures needed.

| File | What it gives |
|---|---|
| `hab.js` | The whole base inside and out, `view(name)`, `set(look)`, `lit()`, `stripe()`, `flag()`, `strips()`, `alarms()`, `person()`, `gerald()`, `rover()`, `scoot` and `sensor`. |
| `rooms.js` | The seven rooms, frost on the windows, and `buildCrawl()` for the Crawl Space of level 2. |
| `layout.js` | Every measurement and every camera. One unit is a metre. The rooms are open at z = 0. |
| `sky.js` | The ten looks: late, morning, noon, dusk, evening, night, storm, stormNight, dawn and clear. |
| `folk.js` | The four people, indoors and in suits, with their poses and moods, and Gerald. |
| `machines.js` | Keeper, Scoot, the sensors, the tester, the brain cards, the heater, the tank, the pump, the air maker, the battery, the power sensor, the alarm, the mast and the rover. |
| `pipes.js` | Glass pipes, the shapes that travel in them, and the pipe wall of level 2. |
| `chain.js` | The five stage pictures, the marks, and the picture for everything seen in a look inside a stage. |
| `gauges.js`, `clock.js` | The three gauges and the running clock, both on the shared shell. |
| `alive.js`, `click.js` | What answers the mouse as a toy, and what can be pressed. |
| `hab-sound.js` | The small sounds, the chord of the base and the storm. |
| `record.js` | The record on the device, `marsbase.v1`, with the values `READY` and `POOR` for `?record=`. |
| `discoveries.js` | The fifteen discoveries, copied word for word from `../WORDS-WRITTEN.md`. |
| `sensor-model.js`, `pipes-model.js`, `brain-model.js`, `chain-model.js`, `crisis-model.js`, `studio-model.js` | The numbers of levels 1 to 7, with no drawing in them. |

Two things need care. The Crawl Space has its own small scene, because its camera looks straight at the pipe wall, so a level that shows it makes a second scene with `newScene`. The porthole in it is an empty dark glass until the level gives it a picture with `see(texture)`.

## The checks

`node model-check.mjs` checks the six models against the figures in the briefs. It printed "All 127 passed."

`node discoveries-check.mjs` checks the discoveries' points and compares their sentences with `WORDS-WRITTEN.md`. It printed "All passed."

## The pictures

`demo.html?n=1` to `demo.html?n=9` show the nine sample pictures, and `&stripe=coral` or `&flag=moons` changes the child's choices. The script serves the page on port 9450:

```
export NODE_PATH=$(npm root -g)
node shoot.mjs --size=1280            all nine into pictures/
node shoot.mjs --size=1366 --out=t9 2 5    two of them into pictures/t9/
```

The finished pictures are `pictures/sample-<n>-<width>.png`, with `pictures/sheet-1280.jpg` and `pictures/sheet-1366.jpg`. The folders `pictures/t1` to `pictures/t5` hold earlier tries.

## What is still weak

- The storm lays an even amber haze over the base in picture 6, so the people are harder to see than in clear weather.
- In the postcard view the Common Room's window shows the dark rock of the cliff, because the cliff stands behind that room from that side.
- In the night picture the second moon is cut by the left edge of the picture at 1280 and is out of it at 1366.
- Movement, sound and the toys have not been watched by anybody. This machine draws one or two pictures a second, and only still pictures were looked at.
