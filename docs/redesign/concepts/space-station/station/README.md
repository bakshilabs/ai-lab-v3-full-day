# The shared station

This folder is the place that every level of Space Station uses: Lantern inside and outside, its people and machines, the Earth, the numbers behind each game, the record, the board, the discoveries, the sounds and the pictures for the rewards. A level imports from here and changes nothing here. `demo.html` shows every place, and `demo.js` is the best example of how to put one together.

## How a level uses it

```js
import { setScene, start } from '../../../level-kit/stage.js';
import * as S from '../../station/station.js';                 // rooms, outside, wide view, Crew Board
import { CAMERAS, spot, sizeAt } from '../../station/layout.js';  // one camera for each view; pixels of the picture to places
import { person, knitted } from '../../station/folk.js';
import { bobbin, reach, crate, sorter, swift, dockingScreen, closeView } from '../../station/machines.js';
import { earth } from '../../station/earth.js';
import { alive } from '../../station/alive.js';
import { pressables, ring } from '../../station/click.js';
import { sfx, hum, hush } from '../../station/station-sound.js';
```

Every thing that moves has `tick(t, dt)`; the level calls it from its scene's tick. Every thing that answers the mouse has `poke()`, which moves it and gives back the name of its sound; `alive()` does this for a whole scene.

| File | What it gives |
|---|---|
| `mats.js` | materials, colours, textures and the small building helpers |
| `layout.js` | the sizes of the station, the cameras, the plates of the map, `spot()` and `sizeAt()` |
| `earth.js` | the Earth, its air, the stars, the Sun and the red point; `under()`, `frame()`, `turn()`, `sun()`, `sunOn()`, `swirl()`, `twinkle()` |
| `station.js` | the Hub, the Dome, the Lab, the truss, the outside, the wide view, the Garden, the Crew Board; `fromRecord()` gives the state of the station from the record |
| `folk.js` | Zara, Tomas and Noor, in clothes or in a suit, and the knitted kestrel |
| `machines.js` | Reach, Bobbin, the Sorter, Swift, the crates, the docking screen, the porthole, and the small pictures of jobs, kinds and plates |
| `cargo-model.js`, `walk-model.js`, `dock-model.js`, `sample-model.js`, `crew-model.js`, `day-model.js`, `float.js` | the numbers of each level, with no pictures |
| `record.js` | the record on the device: `result()` for a level's result, `ready()` for what an earlier level left or its ready-made value |
| `plan.js` | Crew Combo's planning sheet, its three lane heads and its six job cards (100 by 112), with `CARDS`, the names and backs from the writer |
| `board.js` | the cards of the Crew Board with their sentences; `openBoard()` shows one column with its sentences; `strip()` draws the bars of a day; `SAYS`, `JOBS` and `HEADINGS` hold the writer's words |
| `discoveries.js` | the ledger for the shared discovery module, and `MADE`, the exact condition of each discovery |
| `rewards-art.js` | the badge, the fact with its picture, and `postcardPicture(garden)` for the shared shell's `reveal()` |
| `click.js`, `alive.js`, `station-sound.js` | what can be pressed (`plates()` for the map, `ring()` and `name()`: a click on a name acts as its plate), what only answers, and the sounds |

The clocks, gauges, "Pause", the mark of a failed try, the reveal and the three choices come from `../../mars-chapter/shell/`. Nothing here copies them.

## Rules that the code keeps

- Yellow is only on things that can be pressed. The Sun is white, and sunrise is pink and pale copper.
- Outside, call `outside(true)` in `station-sound.js`: only the sounds inside Zara's helmet are then heard.
- `P.set` in `folk.js` puts a person in place at once and holds the eyes open, for still pictures.
- The names over the picture are white words of 18 pixels with a dark edge and no plate behind them (`NAME` in `click.js`).
- Zara and Tomas have the face, skin and hair of Rocket Base, and its white suit with teal trim and the patch. Zara has short curly hair and no ponytail.
- A card on the board on the wall is a picture only. It is at least 40 pixels high on a board at least 330 pixels high with five cards in a column.
- Every sentence of the board is written, the three of W-B6 for a child who asked Zara to fly among them. If a sentence were only its item number in square brackets, `cards(rec)` would leave its card out, and `cards(rec, { unwritten: true })` would show it.
- The Sorter's front is `SORTER.w` wide and stands `SORTER.front` before its middle. Its sixth drawer hangs at the right side of the casing, so a level leaves 40 pixels free there while the drawer is shown.
- `person(..., { glow: 0.24 })` and `screenLight()` keep a face readable at the docking screen.

## Measured on the built page

| Window | Band, with no words in it | Picture |
|---|---|---|
| 1280 by 720 | 190 pixels | 1280 by 530 |
| 1366 by 768 | 190 pixels | 1366 by 578 |

`spot()` takes pixels of 1280 by 524, as the briefs do, and shares them out over the real picture.

## The models

`node station/model-check.mjs` prints 42 passed and 0 failed.

- **Cargo Catch.** Reach's repeat catches every steady crate with no error and misses the strap crate by 46, 44, 43, 46, 44 and 43 degrees in six tries. By hand each lined-up moment lasts 0.8 to 1.0 seconds.
- **Spacewalk Fix.** Bobbin turns the bolts that match its diagram and stops at the one that does not; only Bobbin holding with Zara on the bar frees the old panel.
- **Docking Duel.** With Florence the trainer takes 50 seconds, 6 puffs and ends at the middle. Autodock bumps twice, 40 centimetres out each time, and holds at 12 metres. All 432 take-overs that were tried latch at the first approach, with at most 5 puffs and within 2 centimetres.
- **Mystery Sample.** The six known jars are 4 of 4 and 99 per cent; the mystery sample is 3 of 4 for crystal and 61 per cent.
- **Crew Combo.** Of 11,743 plans, only one finishes all six jobs inside one orbit.
- **Station Expansion Day.** The matched plan bolts the Garden on at 80 minutes. Giving everything to the astronauts bolts it on at 250 minutes, in the third orbit. 400 random days all came to an end.

`node station/discoveries-check.mjs` prints 29 passed and 0 failed: the ledger adds up to 100, and each of the fifteen discoveries is made once, at the last step of its shortest path, and never again.

## Making the pictures

Run these one at a time, from any folder, with `NODE_PATH=$(npm root -g)` before `node`.

- `shoot.mjs --out=<name>` saves the sample pictures into `pictures/<name>/` with a contact sheet; add `--size=1366` for the other window, and names such as `cargo map` for only those.
- `postcards.mjs` renders the twenty postcard pictures into `postcards/`, one for each colour and emblem of the Garden. Run it again if the outside of the station changes.

`demo.html?shot=reveal` shows the shared reveal with this game's postcard, badge and fact, and `demo.html?shot=board` shows the Crew Board with a full record.
