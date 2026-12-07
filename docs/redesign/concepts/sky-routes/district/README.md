# The shared town of Sky Routes

This folder holds the one town that every level of Sky Routes uses, the things that fly in it, its people and its sounds. No level builds a town, a drone or a landing pad of its own. Everything follows `../DIRECTION.md` (sections 4, 5 and 9) and `../SHARED-DISTRICT-BRIEF.md`. Where those were silent or a number did not work out, the small choice that was made is listed in `QUESTIONS.md`.

The module is thin on purpose, like the City Streets district. It builds the place and gives positions. It makes no camera, no activity and no interface. Each level adds those itself, so that the levels can still look and play differently. It is built with the level kit (`../../level-kit/`), and the kit is not changed.

## What each file gives

`layout.js` is the town as plain data, and it does not import three.js, so a plain Node script can read it. It holds the grid of 28 squares across by 22 squares deep, each square 6 units, with `toWorld(c, r)` and `toSquare(x, z)` to turn squares into world units and back. It also holds `inPlot` (the oval edge of the plot), `kindAt(c, r)` (the kind of every square), `groundAt(x, z)` (3, 6 or 9 on the steps of Lookout Hill and 0 elsewhere), the roads, the eight Hill Homes and the three steps of the hill. Finally it holds every name, point, site, area, closed cell and height of `DIRECTION.md` section 4: `PLACES` (34 named places, each with its squares, middle, size, edges and height), `POINTS` (the launch point, the hospital's roof pad and the three taxi stops), `SITES` (the eight pad sites with their cells), `AREAS`, `CLOSED` and `HEIGHTS`.

`routes.js` holds the cells of the sky and the way-finding that levels 3, 4 and 5 share. A cell is two squares by two (12 units). `cellOf(x, z)` and `cellMiddle(i, j)` turn places into cells and back, `inSky(i, j)` says whether a cell is over the plot, and `SKY_CELLS` lists them all. `lineCells(a, b)` lists, in order, every cell that the straight line from `a` to `b` passes through. `findWay(a, b, closed)` gives the straight line when no closed cell is in the way, and otherwise the shortest way round on the cells, with its length and its ratio to the straight line; the cells in `CLOSED` are always added. `areasCrossed(points, painted)` says which of the three areas (school, lake, planes) a way passes through. It does not import three.js either.

`district.js` builds the town from the data, and gives the look for any time of day. It exports `districtLook`, `applyLook`, `buildDistrict` and `COLOURS`, exactly as before.

`craft.js` holds everything that flies, the landing pads, the taxi stops, the red glass of a no-fly zone and the people of the story. It exports `drone`, `emergencyDrone`, `taxi`, `aeroplane`, `heron`, `pad`, `taxiStop`, `noFly`, `flyTo`, the people `nurse`, `teacher`, `ranger`, `pilot`, `grandmother`, `crew` and `baker`, a maker for children called `child`, and the fleet colours `FLEET` and `fleetColour`.

For a camera high above the town, `drone`, `emergencyDrone` and `taxi` take `high: true`, for example `drone(s.g, { colour: 'orange', high: true })`. The craft is then drawn 1.6 times its true size, carries a bright light of its fleet's colour on top, and leaves a short glowing trail of 10 units (`trail()` still changes it). Only the drawing grows: a gap of "one drone long" is still shown by the level's gap marker, not by the craft's drawn size (`../DIRECTOR-AFTER-REVIEW.md`, point 3). Leaving `high` out gives the craft exactly as before. The light of a high craft follows the time of day. By day, up to about 16:00, the light is a small crisp spot of the fleet's own colour, kept under the bloom's threshold, with no halo, and the trail is a thin ribbon of that colour drawn without glow. At dusk and at night the halo and the glowing trail come up as before. A craft less than 2.2 units above the ground, for example parked on a pad, shows no trail and a dim spot. A level may ask for a longer trail with `trail(true, length)` up to 30 units.

`noFly(parent, cell, { faint })` keeps its call and what it returns. Since the independent review its glass is 20 units high in place of 30, half as opaque as it was, with a bright red rim on the ground and at the top and a faintly tinted floor square, so that the town inside can plainly be seen (point 4).

`sky-sound.js` makes the sounds of the sky in the browser with the Web Audio interface and no files. Nothing plays before the child's first press, and every sound is quieter than the kit's ding. It exports `hum(craft)` (which gives `{ near(n), stop() }`), `whoosh()`, `alert()`, `urgent()`, `thud(soft)`, `flap()`, `bell()`, `wind(on)` and, new in the upgrade, `ambience(time, on)`.

Six files are new in the upgrade. A level does not need to import any of them, because `district.js` uses them itself.

- `land.js` builds the country round the town: a great disc of ground, a quilt of fields with hedges, twelve small woods and eight farms, the roads running on, the river with two bridges, the ridge that Lookout Hill ends, four rings of hills, Eco Town, City Streets with its clock tower, and the far rocket. It exports `buildLand`, `ROADS_OUT` and `RIVER`.
- `skyworks.js` builds the sky: a dome with a smooth gradient, the sun's glow, stars and a moon at night, clouds in three layers, six soft cloud shadows on the ground, and a flock of birds. It exports `buildSky`.
- `water.js` makes Heron Lake into moving water with reeds, boats, ducks and an upside-down picture of the homes beside it, and gives the river its water. It exports `waterMat`, `buildLake` and `mirror`.
- `flora.js` holds the five kinds of tree (oak, poplar, fir, blossom tree and bush). It exports `treeParts`, `plotTree`, `anyTree`, `LEAVES` and `pickKind`.
- `life.js` holds the life that never stops: about forty walkers, two electric buses, eight small cars, six cyclists and two dogs. It exports `buildWalkers`, `buildTraffic` and `buildDogs`.
- `bake.js` holds the shared shader helpers and merges the town's many blocks into a few meshes, so that it still draws in few calls. It exports `U`, `patch`, `vcMat`, `ownMat`, `bake` and `vbox`.

`demo.html` and `demo.js` are the look sample: the town by itself with eight drones and two taxis of the orange fleet flying slow circles, the herons, the people and no words. `shoot.mjs` saves the thirteen sample pictures into `pictures/` (see "The sample pictures" below), and `check.mjs` prints the grid and runs the checks.

## How a level uses it

A level asks for the look, makes a scene with the kit, puts the look on it, builds the town into it, and then adds its own camera, craft and activity. Paths are written as from a level's folder beside `district/`.

```js
import { newScene, setScene, start } from '../../level-kit/stage.js';
import { buildDistrict, districtLook, applyLook } from '../district/district.js';
import { drone, pad, noFly, flyTo, nurse } from '../district/craft.js';
import { findWay, lineCells, areasCrossed } from '../district/routes.js';
import { hum, alert, thud, ambience } from '../district/sky-sound.js';

const look = districtLook({ time: 9, view: 'street' });              // the sky, haze, sun and glow at 9:00, for a camera down in the streets
const s = newScene(70, look);                                        // the kit's scene, with that look
applyLook(s, look, { centre: [12, -18] });                           // the sun from the right direction, measured from where the camera looks
const town = buildDistrict(s.g, { hour: 9, minute: 0, night: look.night, pads: [1, 3], colour: 'orange' });

const tower = town.places.skyTower;                                  // a named place, in world units
Object.assign(s, { eye: [16.5, 3.4, 30], at: [tower.x, 16, tower.z], fov: 56 });   // the level's own camera
const d = drone(s.g, { colour: 'orange' }); d.set(...town.points.launch, 0);
s.tick = (t, dt) => { town.tick(t); d.tick(t); };
setScene(s); start();

const way = findWay(town.points.launch, town.points.stops.west, [[4, 7]]);   // a way round the school's cell
await flyTo(d, way.points, 6);                                       // flies there at 6 units a second, turning and tilting
```

`districtLook({ time, view })` takes a time from 8 to 20 (for example 17.5 for half past five) and a view of `'street'` or `'high'`. Its light, sky and haze now follow the table in section A5 of `../LOOK-AND-FEEL-UPGRADE.md` at 9:00, 10:00, 12:00, 15:00, 17:30 and 20:00, blended in between. It gives the colours of the sky, the haze, the sun's direction, colour and power, the light from the sky and the ground, the glow, and `night` (0 by day, 0.6 at 17:30 and 1 at 20:00), as before. It also gives two new fields, which a level may ignore: `glowColour` (the warm glow near the sun) and `clouds` (the top, side and belly colours of the clouds at that time). A level calls `applyLook` once after `newScene`, and again whenever it moves the time of day, together with `town.setNight(look.night)` and `town.setClock(hour, minute)`.

`applyLook(s, look, { centre, half })` works as before. Two things are new. The shadow map is now 4096 square and reaches 110 units each way by default (`half`). The haze is thinner when the camera looks steeply down, so that the straight-above views keep their colour; it is a quarter as thick when the camera looks straight down. A level that sets its own haze without `applyLook` keeps it unchanged.

`buildDistrict(parent, options)` takes the same options as before: `hour` and `minute` (the clock), `night` (0 to 1), `people` (default true; false leaves out every person and child, and now also the walkers and the dogs), `pads` (a list of site numbers; a pad is built on each), `colour` (the fleet's colour, for the rims of those pads) and `stops` (default true; the three taxi stops). There is one new option:

- `traffic` (default true). The two electric buses, the eight small cars and the six cyclists drive on the north half of Tower Road and on Long Street, keep to the left and wait at the crossroads. A level whose own story needs empty roads passes `traffic: false`.

It gives back everything it gave before, with the same names:

- `group`, `places`, `points`, `sites`, `areas`, `closed` and `heights`, and the helpers `toWorld`, `toSquare`, `inPlot`, `kindAt` and `groundAt`;
- `tower`, with `tower.lift.setHeight(y)` for the glass lift, and `setClock(hour, minute)`, which writes the time in 24-hour figures on all four sides;
- `setNight(n)` and `night`, which light the windows, the lamps, the pools of lamplight, the control room and the tower's beam without building again;
- `plane`, with `land(seconds)`, `climbAway(seconds)` and `park()`, each giving a promise;
- `herons`, with `flyUp()` (a twelve-second rise, circle and return) and `settle()`;
- `people` (the nurse, teacher, ranger, pilot, grandmother, two crew and baker), `children`, `stops`, `pads`, `homes`, `lamps`, `clouds` and `turbines`;
- `tick(t)`, which now also moves the walkers, the traffic, the water, the fountain, the bunting, the flags, the windsock and the birds, and `dispose()`.

It also gives back three new things, which a level may ignore: `lake` (Heron Lake, with its `reeds`), `traffic` (null when `traffic` is false; otherwise `list`, the buses, cars and cyclists) and `hillTree` (the tree on the Hill Top green, which is a group of its own as before).

What a level must know about the upgrade:

- Every name, place, point, site, area, closed cell and height is unchanged, and `node check.mjs` prints the same answers, word for word, as before the upgrade.
- The homes and the street lamps are still found in `homes` and `lamps`, one group for each, at the same places. Their blocks are merged into the town's few meshes, so a level that needs to hide one home should hide the group and say so; the merged blocks stay. No home is taller than before.
- The trees inside the plot are still single groups (`plotTree`) in the town's group, so a level that finds, sways or hides a tree does so as before.
- The land and the sky hang under one group that sits 1000 units to the east and is moved back by an inner group. A level that leaves out the outside world (as levels 0 and 2 do) can still hide it.
- The aeroplane flies a slow 90-second round of the airfield by itself until a level calls `plane.park()`, `plane.land()` or `plane.climbAway()`; from then on the level is in charge of it, as before.
- From 16:00 to 19:00 the windows and lamps come on one by one. The kite children are taken away at night.

`ambience(time, on)` in `sky-sound.js` is a very quiet bed of open air made in the browser: soft wind and a few bird notes by day, fewer birds and a low evening hum at dusk, and crickets at night. Call it after the child's first press with the time of the scene, for example `ambience(17.5)`, and call `ambience(time, false)` to fade it out. It is quieter than any other sound.

## The grid

`node check.mjs` prints the kind of every square. East is to the right and north is at the top. A blank is outside the plot.

```
    0123456789012345678901234567
  0
  1         fffffffff#..
  2       ..fffffffff#....
  3     ....fffffffff#hhhhhh
  4    hHHhh#ffffffff#hhhhhh#
  5   hHHHHh#ffffffff#..~~~~#.
  6  .hhHHhH#........#..~~~~#..
  7  .wwwwww#...ggsss########..
  8 ..wwwwww#...ggssT#..........
  9 ....++..#.....sss#.DDDD.....
 10 ....++..#........#.DDDD.....
 11 ############################
 12 ...#......#......#mmmm......
 13 ...#....SS#ppppp.#::::::AAAA
 14  ..#....SS#ppppp.#::::::AA.
 15  .h#hhhh...ppppp.#FFhhhhh..
 16   h#hhhh.........#FFhhhhh.
 17    ..............#####...
 18     .............#......
 19       ...........#....
 20         .........#..
 21
```

The key is: `.` grass, `f` fields, `H` hill, `w` wood, `h` homes, `+` hospital, `g` Glass Towers, `s` Tower Square, `T` Sky Tower, `D` Drone Depot, `m` Market Row, `~` water, `:` the meadow, `A` airfield, `F` fire station, `S` school, `p` Kite Park and `#` road. The greens of the three home areas are shown as `h` because the brief lists them inside the home areas; they are drawn as grass.

## The result of the checks

`node check.mjs` printed "yes" for every check on 5 December 2026, and after the upgrade its whole output is the same, character for character, as before it. All eight sites lie in the cells the direction gives. With nothing closed, the straight line from the launch point to the West stop passes through the school's cell, the line to the Lakeside stop passes through the lake, and the line to the Old Town stop passes through the aeroplanes' way in, and none of the three passes through a cell of `CLOSED`. With the five cells of the three areas closed, the way to the West stop has a ratio of 1.074 (the limit is 1.2), and the ways to the Lakeside and Old Town stops each have a ratio of 1.217 (the limit is 1.35); none of the three crosses an area. The heights, the ground on each step of the hill and all 34 places read back with the direction's numbers.

`node --check` passes on every file.

## The sample pictures

`node shoot.mjs` saves sixteen pictures at 1280 by 720 into `pictures/`, one after another, with the pre-installed Playwright Chromium drawing in software. Seven are the pictures of the first brief (`street-9`, `hilltop-9`, `high-12`, `slant-15`, `down-1730`, `night-20` and `craft`), four were added by the upgrade (`lake-9`, `south-road-9`, `tower-dusk` and `hilltop-19`, the last with thirty craft and their trails), and two look straight down from 420 units high, wide enough to show the land on all four sides (`above-1730` at dusk and `above-20` at night). Three more are review views for the proud test: `above-9` and `above-12` (the same straight-down view by day) and `chase-12` (low over the roofs, like the Pilot Licence camera). For the views from 420 units the demo stretches the shadows to 320 units each way, which a level never needs. `node shoot.mjs --late 2 street-9` also saves `street-9-late.jpg` two seconds later. `pictures/contact-sheet-upgrade.jpg` shows the pictures from before the upgrade beside the pictures after it; `pictures/contact-sheet.jpg` is the sheet of the first build, kept as a record.

## How fast it draws

`node shoot.mjs --stats street-9 high-12` counts the draw calls and triangles of one whole frame and the time between pictures over 30 frames. Before the upgrade, `street-9` took 2050 draw calls and 35,108 triangles, and `high-12` took 3109 draw calls and 55,672 triangles. After it, `street-9` takes 1731 draw calls and 152,821 triangles, and `high-12` takes 2716 draw calls and 183,303 triangles. The time between pictures, measured in the same software renderer in this container (it has no graphics card), went from a median of 366 to 994 milliseconds for `street-9` and from 418 to 1036 milliseconds for `high-12`. The software renderer does every pixel on the processor, so these times say only that the upgrade costs about two and a half times as much to draw; they do not say how fast it runs on a classroom computer. The frame rate on a real computer with a graphics card has not been measured.

## When each round landed

- **Part A of the upgrade landed on 5 December 2026.** Everything above describes the town after it. The town before it is kept outside this repository, in the scratch folder of the session that did the work.
- **The proud test** (`../PROUD-TEST.md`, questions 3 and 4 about the town itself) runs in rounds after Part A. Each round keeps every export and name, so no level breaks, and `node check.mjs` still prints the same answers after each.
- **Proud test, round 1, landed on 5 December 2026.** I looked at the town at 9:00, 12:00, 17:30 and 20:00 and from every kind of camera the levels use: among the people (`street-9`, `lake-9`), on the hill top (`hilltop-9`, `hilltop-19`), low over the roofs like Pilot Licence (`chase-12`, new), the tilted table of Landing Pads (`high-12`), the slant of Sky Rules (`slant-15`), straight down like Make Way! (`down-1730`), round the tower (`tower-dusk`), and straight above from 420 units at all four times (`above-9` and `above-12`, new, and `above-1730` and `above-20`). Question 3, "Are you proud of your work?": not yet. The night land still read as black-green rather than deep blue; from straight above at dusk the edge of the shadows showed as a faint square; and the birds over the street looked like loose dark sticks. Question 4, "Are you impressed by the experience a child will have?": not yet, for the same reasons. The repairs are choices 40, 57 and 58 in `QUESTIONS.md`.
- **Proud test, round 2, landed on 5 December 2026.** Every picture was taken again and the contact sheet renewed. Question 3: yes. I am proud of the quilt of fields, hedges, woods, farms and roads that the town now sits in, with no edge (`high-12`, `above-9`, `above-12`); of the night, where the land is deep blue and the town is a glowing net of lamps, windows, pads, the beam and the craft (`night-20`, `above-20`); of the dusk, where the land is blue-green and the streets glow like a radar screen (`down-1730`, `tower-dusk`); of the last picture of Thirty in the Sky (`hilltop-19`); of the lake with its reeds, boats and reflections (`lake-9`); and of the street, where the Sky Tower stands clear with walkers, a bus, kites and birds (`street-9`). Question 4: yes. A child who opens any level finds a living town: in two pictures taken two seconds apart in `street-9` about 140 small patches of the picture had changed (walkers, traffic, the kite, the birds, the clouds, the craft and the glass), and each time of day has its own look. What still stands in the way of the upgrade's exact words is in "What is still weak" below and in questions 54 and 55 of `QUESTIONS.md`; each needs a decision by the director, not a repair.
- **The round after the independent review landed on 6 December 2026** (`../REVIEW-independent.md` and `../DIRECTOR-AFTER-REVIEW.md`, points 3, 4 and 5). The suns at 9:00, 10:00 and 12:00 now stand 28 to 32 degrees high, so that shadows are about as long as the buildings are tall; the sunlight is warmer, the fill light from the sky is weaker so that colours and shading are stronger, and the daytime haze is about a third thinner up to 15:00 and comes back to its old strength by 17:30. The no-fly glass and the `high` option for craft are described in the section on the files. Every export, name and coordinate is unchanged and `node check.mjs` prints the same answers as before. The new contact sheet, `pictures/contact-sheet-upgrade.jpg`, shows the day views beside an Eco Town picture; the sheet from round 2 is kept as `pictures/contact-sheet-round-2.jpg`.
- **A repair to the high craft landed on 6 December 2026.** By day the glowing spot and trail of many large craft bloomed into yellow-white patches (seen in level 5's play pictures). The light now depends on the time of day as described in the section on the files, and trails may be up to 30 units long. `pictures/thirty-craft-12.jpg` shows thirty-three craft over the town at midday and `pictures/thirty-craft-1730.jpg` the same at dusk. `node check.mjs` prints the same answers as before.

## What is still weak

- In the straight-above view from 420 units at dusk the land is a deep blue-green, as the upgrade asks, but it is dark, and the roofs' small lights are only a few pixels. The streets, the pads, the tower's beam and the craft give most of the light. From the Make Way! camera at 330 units the roofs' lights can be seen.
- The land has about 136 field patches, not the upgrade's "about 220": with each patch at least 18 units on a side and kept clear of the roads, the river, the woods, the farms, Eco Town and City Streets, no more fit inside 260 units. Hedges between the patches make it read as a quilt, but some plain green remains between them.
- In `south-road-9`, City Streets lies outside the camera's view to the east, so that picture shows Eco Town but not the clock tower. City Streets and its clock tower can be found in `hilltop-9` and in the straight-above pictures.
- The drawing is much heavier than before (see "How fast it draws").

## What I did not check

- I did not hear any sound. `sky-sound.js` passes `node --check`, but no picture can test it, and I did not play it in a browser.
- I did not run `flyTo`, `wobble`, `bounce`, `tag`, `plane.land`, `plane.climbAway` or `herons.flyUp` from start to end. The pictures are still frames, and the demo only flies circles.
- I did not test `setNight`, `setClock` or `applyLook` being called a second time on a running scene.
- I did not measure the frame rate on a computer with a graphics card.
