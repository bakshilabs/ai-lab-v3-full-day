# How a level builder uses the farm

Every level of Robot Farm is built on this one farm and does not change any file in this folder. If something here is missing or wrong for a level, the level builder writes it in its own `QUESTIONS.md` and the farm's builder changes the farm for every level at once. `demo.js` is a short, working example of everything below: read it first.

## Making the scene

A level imports the level kit's shell and stage as every other level does, and then makes its scene with the farm:

```js
import { farmScene, farmCamera, buildFarm, truck, crate } from '../farm/farm.js';
const s = farmScene(10, { half: 20, centre: [-31, 0, 19] });     // the light of 10:00; the soft shadows cover 20 metres each way round the centre
farmCamera(s, { eye: [-26.6, 1.05, 18.85], at: [-32.5, -0.55, 20.6], fov: 48 });
const farm = buildFarm(s, { season: 'summer', time: 10, near: [-31, 19] });
s.tick = (t, dt) => { farm.tick(t, dt); /* the level's own people and robots */ if (s.sky) s.sky.tick(t, cam.position); };
setScene(s); start();
```

- `farmScene(time, { half, centre })` gives a kit scene with the farm's sun, sky light, haze, sky dome, clouds, moon and stars for that time. The times the direction uses have their own light: 6.5, 7.5, 10, 12.5, 16.5, 17.5, 18.3 and 20. Any time between two of them is mixed from the two, so New Season Harvest can move from 17.5 to 18.3 by making a new scene for each run, or by calling `lightScene(s, farmLook(t))` from `sky.js`.
- `half` is how far the soft shadows reach from `centre`. Keep it as small as the view allows (12 for the greenhouse, 16 for the barn, 20 to 30 outside), because a smaller square gives sharper shadows.
- `farmCamera(s, { eye, at, fov, near, far })` gives the scene a still camera with near and far limits that close views need (the kit's own camera stops at 1 metre). The kit's `glide()` still works for the named glides. The picture keeps its width from 1.6 to 1 upwards, as the kit does.
- `buildFarm(s, { season, time, emblem, near })` builds the whole farm. `season` is `'summer'` or `'autumn'`; autumn turns the leaves, puts apples on the trees, leaves on the grass, pumpkins in the patch and stubble in Long Field. `emblem` is the team's badge on the barn's flag (`'apple'`, `'bee'`, `'raindrop'`, `'leaf'` or nothing). `near` is where the level looks, so that the grass is thickest there.

## What buildFarm gives back

- `places`: every landmark of `layout.js` in world units, each with `x`, `z` and `y`, plus `barnDoors`, `oak` and `board`. `ground(x, z)` is the height of the ground anywhere.
- `setClock(h, m)` shows the time on the barn's digital clock. `setNight(k)` lights the windows, lanterns and lamps from 0 to 1, and `setMist(k)` lays the dawn mist in the fields; both are already set from the time.
- `shafts(k)` shows the low sun coming through the barn's doors with dust drifting in it (Training Table). `brazier(on)` lights the fire in the yard (Harvest Supper).
- `doors.left` and `doors.right` (each with `set(k)`, 0 shut and 1 open), `board.group` (the notice board by the barn doors, where the picture books can hang), `flag` (with `setEmblem(name)`), `vane`, `pump` (its `speed` can be raised), `trees` (each orchard tree, with its `apples` and `shake()`), `oak`, `scarecrow`, `compost`, `trough`, `puddles`, `lanterns` and `beds`.
- `beds` holds the six raised beds of Water Predictor in order, each with its number `n`, its crop, its frame colour, its place (`x`, `y`, `z`, `w`, `d`) and its `probe`. The beds' wooden parts are joined into larger meshes for speed, so a level that needs to light a bed puts its own marker over it at those numbers.
- `toys`: every part of the farm that answers the mouse. Pass `farm` to `alive()` and they all answer.
- `tick(t, dt)` turns the wind pump, waves the flag, sways the trees and lanterns, drifts the mist and the dust and makes the fire flicker.

`truck(parent, { at, turn, crates, fill })` is Rosa's electric market truck; it has `tailgate` (turn it down with `rotation.x`), `setCrates(n, colour)` and `lights(k)`. `crate(parent, { at, turn, fill, text })` is a wooden crate with a painted word on it.

## People, robots, animals and produce

- `person(parent, 'nell' | 'joe' | 'kit' | 'mina' | 'rosa', { at, turn, pose, mood })` gives a person with joints, a face that blinks, and the poses `stand`, `wave`, `point`, `cheer`, `hips`, `lean`, `basket`, `hold`, `reach`, `cover`, `walk` and `sit`. A person faces +z when `turn` is 0. Grandad Joe has his glasses.
- `robot(parent, 'pip' | 'digby' | 'fern' | 'drip', { at, turn, lamp, mood, emblem })` gives a robot with `lamp('sure' | 'unsure' | 'off')`, `face(mood)`, `lookAt3(x, y, z)`, `wave()`, `nod()`, `hop()` and the parts of each robot (Pip's arm, Digby's scanner and claw, Fern's telescope, Drip's tank and hose).
- `dog`, `hen`, `goat`, `cat`, `duck`, `bees`, `swallow` and `geese` from `folk.js` each have a few moves of their own; `basket` and `mug` are props.
- `tomato`, `apple`, `plant`, `leaf`, `pumpkin` and `ball` from `produce.js` draw each thing from its traits, so that what the robot is told and what the child sees always agree. `mosaic(thing, cond)` is the 8 by 8 picture the robot sees.

## The robot's eye, the match card, aliveness, sound and the record

- `robotEye(view, { robot, corner })` puts the eye window in a corner of the picture; `show(thing, cond)` draws the mosaic row by row and `unsure(true)` gives it the pale blue edge and question mark. `matchCard(view, { robot })` shows "What Pip saw" beside "Its closest example" with Florence's sentence.
- `alive(s, { farm, things, holding })` makes everything answer the mouse, as `DIRECTION.md` section 10 says. Pass every person, robot, animal and prop the level adds in `things`, and a `holding()` function that is true while the child holds or drags something. Call its `tick(t)` from the scene's tick. Anything the kit can click wins over a toy at the same place.
- `sound(name)` and `ambience(time)` from `farm-sound.js` play every sound the direction names; nothing plays until the child's first press.
- `get`, `put`, `first` and `has` from `record.js` read and write the level's own field of the record, with the ready-made values of the briefs when a field is missing.
- `decide(thing, book, SPECS.<level>)` from `brain.js` gives every robot answer. A level never decides an answer any other way.

## The cameras of the postcards

These are the settled cameras of the eight postcards (the director's answers of 7 December 2026), with where everyone stands in `demo.js`. A level may move them a little to fit its own interface, and should measure its people with its own picture.

| Level | Time and season | Camera eye | Looks at | Field of view |
| --- | --- | --- | --- | --- |
| Opening | 6:30, summer | 7.55, 1.15, -15.3 | -7, 1.75, -15.6 | 40 |
| Training Table | 7:30, summer | -12.5, 1.15, -18.75 | -12.5, 1.0, -10 | 42 |
| Weed Hunt (row view) | 10:00, summer | -26.6, 1.05, 18.85 | -32.5, -0.55, 20.6 | 48 |
| Crop Doctor (leaf view) | 12:30, summer | 26.0, 1.24, -1.45 | 26.0, 1.14, 1.5 | 46 |
| Water Predictor | 16:30, summer | 27.0, -0.8, 34.5 | 13.0, -1.6, 17.5 | 52 |
| New Season Harvest (orchard view) | 17:30, autumn | 43.4, 1.95, 19.4 | 44.6, 1.0, 4 | 50 |
| New Season Harvest (closer view, for clicking apples) | 17:30, autumn | the orchard tree nearest (53, 7), plus (-1.2, 1.45, 3.8) | the same tree, plus (-0.15, 1.95, 1.2) | 46 |
| Harvest Supper | 20:00, autumn | 12.6, 3.5, -15.0 | 3.6, 1.2, -15.0 | 48 |

The settled details behind these cameras are these. In Water Predictor the camera stands at the south-east foot of the terraces and looks north-west across them, so the six beds run away from it with depth, and the water tower and wind pump stand against the afternoon sky. Drip stands beside bed 6, near the camera, about 185 pixels tall, and Nell stands on the path to the left. In Crop Doctor Grandad Joe leans in lower (his body turned 0.92), so that Fern's eye window in the top right corner is clear of his head. In New Season Harvest the closer view is a second named camera; `demo.js` works it out from the tree once the farm is built, and the apples on that tree are 25 to 75 pixels across. At the Harvest Supper the camera looks down the table from its east end, higher than before, all nine stay at the table, and the people turn towards the camera; two warm lamps hang over the table and the barn's doors stand open with its light on. The two red apples in shadow count as "not sure", the moon is low in the west, the oak stands beside the weed patch with dappled shade, and the compost heap and the tags stay where they are.

Every camera drew 60 pictures each second on the Mac's own graphics with all the lighting effects on (`?fx=on`), with about 2,500 to 4,000 meshes and 1.3 to 1.5 million triangles in the scene.

## What is weak

- Some sizes in the briefs cannot all be met in one picture; the measured sizes are in `pictures/samples/measures.json`.
- In Water Predictor the board of bed 6 is very large because it is next to the camera, and the boards of beds 1 and 4 are small at the far end; bed 1 and bed 4 are about 210 and 270 pixels wide, under the 300 the brief asks. The bed boards were made larger (2.5 metres wide) for every level.
- At the supper the higher camera shows the whole table, but the people are now 110 to 230 pixels tall and the robots 125 to 165, and the brazier in the near corner is bright.
- In New Season Harvest's closer view most apples are 25 to 40 pixels across, under the 48 asked, and only one is larger; the level may need its own apples placed lower and further out on the tree it uses. Seen this close, the crown's leaf blocks are large.
- In Weed Hunt's row view Mina walks behind Kit and is partly hidden; Digby is about 270 pixels wide, a little under the 300 asked.
- The trees were rebuilt: the oak now has a tapered trunk with buttress roots, forked limbs and a crown of about 300 smaller blocks, and each apple tree has a tapered trunk and a crown of 85 blocks, lighter on top. The far woods and hedgerow trees are now soft rounded clumps instead of boxes, and the greenhouse vines have leaf clusters and trusses of tomatoes. The block clouds are still simple slabs.
- The table, the picture book, the belt, the ladder and the crates in the postcards are stand-ins; each level builds its own.
- Nothing has been checked by playing with a mouse, and no sound has been heard: the sounds were written but not listened to.
