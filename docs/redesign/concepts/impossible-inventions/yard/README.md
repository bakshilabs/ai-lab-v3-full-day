# The Invention Yard: the shared place of Impossible Inventions

This folder holds everything that every level of Impossible Inventions shares: the yard itself, its people, Popper, every part, the judge, the record, the discoveries, the brief card, the marking of what can be pressed, the toys and the sounds. It is built as `../DIRECTION.md` and `../BUILDER-RULES.md` describe it. No level is built here. Levels use these files and never change them.

## How a level uses the yard

```js
import '../../level-kit/shell.js';
import { newScene, setScene, start } from '../../level-kit/stage.js';
import { buildYard, CAMERAS } from '../yard/yard.js';
import { HOURS } from '../yard/layout.js';
import * as record from '../yard/record.js';
import { alive } from '../yard/alive.js';
import { clickLevel } from '../yard/click.js';

const mark = record.get('mark');
const s = newScene(40);
const yard = buildYard(s, { hour: HOURS.brief, paint: mark.paint, stamp: mark.stamp });
Object.assign(s, CAMERAS.brief);           // the level's own camera
s.tick = (t, dt) => yard.tick(t, dt);      // the yard must be ticked every picture
setScene(s); start();
alive(yard);                               // everything responds to the mouse
clickLevel({ press: '.ticket', pick: '.ticket' });
```

`demo.html?shot=<name>` shows the yard by itself from each level's camera with the people placed roughly where each brief puts them. `demo.js` is the example to copy.

## The files

- **`layout.js`** is the plot as plain data that Node can read: the grid of squares (9 by 8 squares of 6 units, x to the east and z to the south, a grown-up 2 units tall), every landmark (`TOWER`, `COURT`, `BRIEF_BOARD`, `ROUND`, `FOUNTAIN`, `STAGE`, `LANE`, `GATE`, `TENT`, `SHEDS`, `DOME`, `WALL_OF_FLOPS`, `PARTS_YARD`, `HORIZON`), the cameras of the seven postcards and the yard map (`CAMERAS`), and the hour of each level (`HOURS`).
- **`yard.js`** builds the whole yard into a kit scene with the light of an hour: `buildYard(s, { hour, paint, stamp, open, lever, doorOpen, people, rain, rainbow, clock })`. It gives back the places (`tower`, `court`, `tent`, `sheds`, `dome`, `stage`, `wall`, `gate`, `fountain`), the people (`folk`), Popper (`popper`), the toys, and `setPaint()`, `setStamp()`, `setClock()`, `setRain()`, `setRainbow()` and `tick()`. `open: ['shed']` takes away the south wall of the child's shed for the doll's-house view and lights the shaft of sun from the skylight. The tower's clock is digital.
- **`look.js`** holds the light of the fair day, from 9:00 to 20:30: the sun, the sky, the haze, the lamps and the night. `lookAt(hour)` mixes the two nearest hours; `clockText(hour)` gives the clock's figures.
- **`mats.js`** holds the palette (with no yellow except `PRESS_YELLOW`, for things that can be pressed), the materials, the drawn textures (brick, ribbed steel, stripes, planks, paving, gravel, grass, chalk, wicker, leaves, copper, iron) and the block helpers. The child's colour is one set of materials that `setChild()` recolours everywhere at once.
- **`folk.js`** makes the people (Nan Dot, Juno, Mr Bao, Ms Fizz, Gus, the Soup Twins and four inventors), Pickle, Tin Pickle, Mango and Popper. Each has `at()`, `face()`, `look()`, poses and small movements; Popper has `pull()`, `rattle()`, `ring()` and `setHandle()`.
- **`parts.js`** builds every one of the eighteen parts at full size and as a toy (scale it to 0.35), each with its one trick, and `invention(parent, { wayUp, seat, extras }, o)`, which puts any invention together in the child's colour with the maker's mark, at the size of a model (`o.scale`) or hung from the tower's beam (`o.mode: 'tower'`). `toyStairs()` is the small copy of the stairs for models.
- **`judge.js`** works out the facts of any invention from its parts (lifts, holds, gentle, quiet, leaves the stairs free, dry, fast, sparkly, weight, bumps) and the egg of the egg test. **`judge-check.mjs`** proves every result the direction and the briefs say must come out. Run `node judge-check.mjs` by its full path: every line says "yes", and it ends "Every result came out."
- **`popper-data.js`** and **`popper.js`**: the six ideas of Idea Storm with their tickets and small print, the ideas for nobody, the samples of Crazy Brief and its table (`sample()`), and the models Popper sets down (`ideaModel()`, `oddModel()`, `model()`). The data is in its own file so that Node can read it.
- **`brief-card.js`**: `briefCard(into, brief, { paint })`, the cream card on a clipboard with "For:", "Needs to:" and the rules as paper tickets with small drawings. It can never be pressed.
- **`discoveries.js`**: the ledger of fifteen discoveries and the fact card, data only, for `../../discovery/`. **`discoveries-check.mjs`** proves its form (fifteen events, three in each of levels 1 to 5, adding up to 100).
- **`click.js`**: `clickLevel()`, the one place that marks what can be pressed and chooses the one next press, with the rule of `../../instruct/README.md` for instruction pages.
- **`alive.js`**: `alive(yard)`, the toys: people look at the pointer and wave, Pickle wags and rolls over, Tin Pickle flaps an ear, Mango arches, Popper rattles and rings, parts do their trick, whirligigs, cogs, frames, lanterns, the fountain and the soup machine answer a click. `add()`, `part()` and `label()` take a level's own things.
- **`yard-sound.js`**: every sound of section 10 of the direction, made in the browser, and the bed of sound of each place (`ambience()`). Nothing plays before the child's first press.
- **`record.js`**: the record `inventions.v1` (fields `mark`, `brief`, `storm`, `build`, `crash`, `showdown`, `closing`), with the ready-made values of the briefs, `setRule()`, `setBuild()` and `first()` for the result of the first test.
- **`demo.html`**, **`demo.js`** and **`shoot.mjs`**: the sample pictures. Run `NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node <full path>/shoot.mjs --run=<name>`; it serves `docs/redesign` on port 8908 and writes every picture and a contact sheet into a new folder `pictures/<name>/`.

## The sample pictures

The newest are in `pictures/r4/`, each 1280 by 720 with the kit's empty paper band at the bottom: `opening`, `shed`, `brief`, `storm`, `build`, `crash`, `showdown`, `prize` (the seven postcards, each from its level's camera at its hour), `map` (the yard map with a pressable sign), `parts` (all eighteen parts at full size, each with its toy beside it), `ideas` (Popper's six ideas assembled) and `pairs` (every way up joined to every seat and to no seat), and `sheet.jpg`. The earlier rounds are kept in `pictures/test1/`, `r1/`, `r2/` and `r3/`.

## What is still missing

The words listed in `../game/NEW-WORDS.md`, and the points in `../QUESTIONS.md`.
