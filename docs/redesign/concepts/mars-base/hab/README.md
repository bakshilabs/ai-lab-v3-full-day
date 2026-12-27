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

Two things need care. The Crawl Space has its own small scene, because its camera looks straight at the pipe wall, so a level that shows it makes a second scene with `newScene`. The porthole in it shows a still picture of the Bunk Room (`porthole-bunk.jpg`) until the level calls `C.watch(H, 'common')`, which draws that room of the base `H` live. `watch()` calls `H.view(room)`, so the level calls `H.view()` again before it shows the base itself.

## The checks

`node model-check.mjs` checks the six models against the figures in the briefs. It printed "All 148 passed."

`node discoveries-check.mjs` checks the discoveries' points and compares their sentences with `WORDS-WRITTEN.md`. It printed "All passed."

## The pictures

`demo.html?n=1` to `demo.html?n=9` show the nine sample pictures, and `&stripe=coral` or `&flag=moons` changes the child's choices. The script serves the page on port 9450:

```
export NODE_PATH=$(npm root -g)
node shoot.mjs --size=1280            all nine into pictures/
node shoot.mjs --size=1366 --out=t9 2 5    two of them into pictures/t9/
```

The finished pictures are in `pictures/round-2/`, with `sheet-1280.jpg` and `sheet-1366.jpg` beside them. The first set is kept in `pictures/`, and every other folder there holds earlier tries. `python3 yellow-check.py pictures/round-2` counts the pixels near the button yellow and printed "All passed." `demo.html?n=0` shows the tabletop model, `&tester=common` puts the tester in another room and `?n=3&watch=common` shows the porthole's live view.

## What the second round added

- `H.tester(room, value)` gives the hand tester on its low shelf at the same place of the picture in every room, and `H.modelBase()` gives the tabletop model of level 5 on a longer workbench in the Airlock.
- `MOONS` in `sky.js` says where the two moons stand in a view, in pixels at 1280 by 570.
- `pose('prop')` is Emeka half sitting on his wheeled board.
- The gauges are drawn 82 pixels high.

These light and colour figures came out of the tests and differ from the starting values in `ANSWERS.md`:

| Thing | Starting value | Value now |
|---|---|---|
| Streaks in the storm | opacity 0.3, 70 pieces | opacity 0.34, 110 pieces, so that the storm is still plain |
| The supper lamp's light | `#ffb07a` | `#ffa87a`, at 5.6 and not 9 |
| The supper lamp's shade | `#ff8f4a` | lit `#a8401c` that gives off `#ff8f4a` |
| The heaters' bars | `#ff9350` | lit `#a8431c` that gives off `#ff9350` at 0.55 |
| The box beside the battery | `#f08a3c` | `#d4703c`, because the cave's lamps turned it yellow |
| The cave's lamps | not named | `#ffb490` |
| The ground's three colours | `#6a443b`, `#cf9f8c`, `#7a4a3c` | the same three, made 2 to 4 times stronger, because this place's light darkens them |
| The cliff's bands | not named | a third of the way to `#b07f7a`, to sit with the ground |

## What Sensor Hunt changed (23 December 2026)

These changes come from section 3 of `../levels/1-sensor-hunt/ANSWERS.md`.

- In the Common Room the heat sensor hangs on the back wall under the air sensor, the vent is at its right, and the pillar stands beside the table.
- `H.bucket(parent)` and `H.handFan(parent)` give the test things. `R.common.parts.bottle` is the bottle of spare air, and its `turn(k)` turns the hand wheel.
- A plain grey hook stands at each place where the tester can be clipped and no cord hangs.
- The tank's glass tube has the figures 2, 4, 6, 8 and 10 beside its marks.
- `sensor-model.js`: the warm Bunk Room shows 19 (`warmed.bunk`, and `read()` with `warm`); a move to the door costs ten minutes and leaves the gauge as it was; `read('water', t, test, 3)` begins at 9 and goes to 10.
- `hab-sound.js` has the sound `yawn`.

The later levels asked for these shared things, and they were drawn here too.

- `H.backup(kind)` draws the child's own backup of the power reading, where `kind` is `'tube'`, `'roof'`, `'pip'` or `null`. The Night Fault and the base view use it.
- `P.asleep = true` keeps a person's eyes closed. Wrong Brain uses it for the night in the Bunk Room.
- In `pipes.js` the long way of the door alarm is a coil of five turns in the second round of Data Pipes.
- `buildCrawl` returns `watch(H, room, cam0)`, which shows a room upstairs in the round window, and `above`.
- In the picture of Gerald's pot (`pot-soaking`) the soil sensor now lies on the saucer's rim. It stood upright beside the pot before.
- The pump stands on the Water Room's floor. Its shaking used to set its height to 0, which sank it under the floor.
- Sample 5 of `demo.js` has the crew seated on the chairs and not on the floor.

## What is still weak

- The answers put the small moon at 215 across and 150 down in the `sensor` view, but the base stands there, so it is at 92 across and 222 down.
- Movement, sound and the toys have not been watched by anybody. This machine draws one or two pictures a second, and only still pictures were looked at.
