# The festival ground of Festival Frenzy

This folder is the shared place of Festival Frenzy, built from `../DIRECTION.md` and `../BUILDER-RULES.md` by an Opus builder without design decisions of its own. Where the plan was silent, the builder chose the smallest thing that kept the work moving and wrote it in `../QUESTIONS.md`. No level is built here.

## How a level uses the ground

A level makes a scene with the level kit, builds the ground into it at the level's hour, places its own people and Tip, sets its camera and ticks the ground every picture. `demo.js` shows this for each of the eight postcards.

```js
import '../../level-kit/shell.js';
import { newScene, setScene, start } from '../../level-kit/stage.js';
import { buildGround } from '../../ground/ground.js';
import { named, visitor, dog } from '../../ground/folk.js';
import { tipBot } from '../../ground/tipbot.js';

const s = newScene(40, { haze: 0 });                 // the ground makes its own sky and haze
const ground = buildGround(s, { hour: 18, emblem: 'kite' });
const tip = tipBot(ground.root, { emblem: 'kite', jars: { games: 9, food: 1 } });
s.tick = (t, dt) => { ground.tick(t, dt); tip.tick(t, dt); };
setScene(s); start();
```

## The files

- `layout.js` is the plot as plain data that a Node script can read: the 20 by 16 cells, the oval plot, the five kinds with their colours, pictures and flag shapes, the four emblems, the twenty attractions in Tip's fixed order with their cells, fronts and facing, the landmarks, the paths, the benches, the eight Tip posts, the rooms of Go Viral!, the places beyond the hedge and the eight postcard cameras.
- `tip.js` holds every rule and number of the briefs: the jars and the signals, the deal of Tip's picks, the walks of For You Festival, Bo's hour, the crowd of Go Viral! and the notices of Fake Out!. `tip-check.mjs` proves every result that must come out.
- `ground.js` builds the ground and its light for any hour from 14:30 to 21:30 (`setHour`): the sky dome with its sun glow, block clouds and stars (`sky.js`), the painted ground with trodden grass, wood-chip paths and the paved plaza, the hedge, trees, bunting, paper lanterns that light up at dusk, warm light pools at night, the gate arch, the balloon with its basket and ropes, the Taster Turntable with its wings and rail, the crew tent with Marlo's table, Tip's home post with its jar rack, the Tip posts, the benches, the Main Stage with its curtain, lights and night beams, the Big Board with five flipping slats, the Buzz Wall with one large screen and six small ones, the Lookout with its platform and digital clock, the Big Wheel, Mirror Pond, the closed Boathouse Stage, the twelve show drones on their rack, the places beyond the hedge (the City Streets clock tower with its digital clock, the Sky Tower with its drones, the Eco Town roofs, the Power City turbines and the odd light to the north), the festival flags that carry the child's emblem (`setEmblem`), and the seven level banners of the home view (`banners[id].state('cream' | 'open' | 'played' | 'next')`, the next one with the turning outline).
- `acts.js` builds the twenty attractions, each with its people, its sign, its kind's flag and the short act it performs when it is looked at, the performers that come to the turntable, and the Main Stage.
- `folk.js` makes the named people (Marlo, Pia, Ines, Tariq, Wren, Bo, Luna Loop, the four Brass Badgers), any number of visitors with glowing wristbands, and Crumbs. Faces show the feelings grin, smile, flat and yawn, and can talk.
- `tipbot.js` makes Tip (jars, emblem, eyes that follow, three signpost arms, megaphone) and the Tip posts.
- `crowd.js` is the crowd: a plan that works under Node, a walk in which walkers keep to the right on loops that never share ground and wait for whoever is just in front, ordered rows for those who stand and watch, and the drawing of up to 300 small figures with glowing wristbands.
- `model.js` is the small model of the ground for Marlo's table, made from `layout.js`, with a plate under each attraction and ribbons for routes.
- `why.js` is the why card, "What Tip counted" beside "What Tip picked".
- `alive.js` gives every kind of thing on the ground a toy answer to the mouse, with the limits of section 10 (`testing`, `pages`, `holding`), and `aliveLabel` for labels that only nod.
- `fest-sound.js` makes the festival's sounds in the browser and the murmur of the festival.
- `record.js` reads and writes the record `festival.v1` and the joined game's list `festival.game.v1`.
- `discoveries.js` is the ledger of the fifteen discoveries for the shared discovery module. Its sentences and clues are empty until the writer's words arrive.
- `mats.js` (materials, canvas pictures and shapes) and `signs.js` (the kinds' pictures, the emblems and the flag shapes) are used by the others.
- `demo.html` and `demo.js` show the ground from each postcard camera (`demo.html?shot=opening`), and `shoot.mjs` takes the eight postcards and their contact sheet.

## The proof of the rules (`tip-check.mjs`)

Run `node /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/festival-frenzy/ground/tip-check.mjs`. On 14 December 2026 it printed "56 passed, 0 failed". It checks that every attraction stands inside the plot with its front on a path; the opening's first pick; Pick the Line-up's results 1 to 4 (both forms of result 3); For You Festival's results 1 to 8; The Bubble's results 1 to 7 and Ines's 18 and 9; Go Viral!'s start, its eight results and the surge of 150; Fake Out!'s five results; and the crowd: 300 walkers stay on the paths for 40 seconds and no two figures ever come closer than 0.5 units, also with 150 people standing in ordered rows on the plaza. No number of any brief had to be changed.

## The postcards

`shoot.mjs` takes the eight postcards at 1280 by 720 into a new folder under `pictures/` each time (for example `pictures/postcards-5/`) and makes `sheet.jpg` there:

```
NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/festival-frenzy/ground/shoot.mjs postcards-5
```

It serves `docs/redesign` on port 8907 with its own small server and stops it at the end. The latest postcards taken are in `pictures/postcards-3/`. The third round of corrections after them (the Go Viral! camera and platform, and no small crowd figures close to a camera at eye height) is in the code but has not been pictured, because the Mac's safety check refused the run; see `../HANDOVER.md`.
