# The shared town of Sky Routes

This folder holds the one town that every level of Sky Routes uses, the things that fly in it, its people and its sounds. No level builds a town, a drone or a landing pad of its own. Everything follows `../DIRECTION.md` (sections 4, 5 and 9) and `../SHARED-DISTRICT-BRIEF.md`. Where those were silent or a number did not work out, the small choice that was made is listed in `QUESTIONS.md`.

The module is thin on purpose, like the City Streets district. It builds the place and gives positions. It makes no camera, no activity and no interface. Each level adds those itself, so that the levels can still look and play differently. It is built with the level kit (`../../level-kit/`), and the kit is not changed.

## What each file gives

`layout.js` is the town as plain data, and it does not import three.js, so a plain Node script can read it. It holds the grid of 28 squares across by 22 squares deep, each square 6 units, with `toWorld(c, r)` and `toSquare(x, z)` to turn squares into world units and back. It also holds `inPlot` (the oval edge of the plot), `kindAt(c, r)` (the kind of every square), `groundAt(x, z)` (3, 6 or 9 on the steps of Lookout Hill and 0 elsewhere), the roads, the eight Hill Homes and the three steps of the hill. Finally it holds every name, point, site, area, closed cell and height of `DIRECTION.md` section 4: `PLACES` (34 named places, each with its squares, middle, size, edges and height), `POINTS` (the launch point, the hospital's roof pad and the three taxi stops), `SITES` (the eight pad sites with their cells), `AREAS`, `CLOSED` and `HEIGHTS`.

`routes.js` holds the cells of the sky and the way-finding that levels 3, 4 and 5 share. A cell is two squares by two (12 units). `cellOf(x, z)` and `cellMiddle(i, j)` turn places into cells and back, `inSky(i, j)` says whether a cell is over the plot, and `SKY_CELLS` lists them all. `lineCells(a, b)` lists, in order, every cell that the straight line from `a` to `b` passes through. `findWay(a, b, closed)` gives the straight line when no closed cell is in the way, and otherwise the shortest way round on the cells, with its length and its ratio to the straight line; the cells in `CLOSED` are always added. `areasCrossed(points, painted)` says which of the three areas (school, lake, planes) a way passes through. It does not import three.js either.

`district.js` builds the town from the data, and gives the look for any time of day. It exports `districtLook`, `applyLook`, `buildDistrict` and `COLOURS`.

`craft.js` holds everything that flies, the landing pads, the taxi stops, the red glass of a no-fly zone and the people of the story. It exports `drone`, `emergencyDrone`, `taxi`, `aeroplane`, `heron`, `pad`, `taxiStop`, `noFly`, `flyTo`, the people `nurse`, `teacher`, `ranger`, `pilot`, `grandmother`, `crew` and `baker`, a maker for children called `child`, and the fleet colours `FLEET` and `fleetColour`.

`sky-sound.js` makes the sounds of the sky in the browser with the Web Audio interface and no files. Nothing plays before the child's first press, and every sound is quieter than the kit's ding. It exports `hum(craft)` (which gives `{ near(n), stop() }`), `whoosh()`, `alert()`, `urgent()`, `thud(soft)`, `flap()`, `bell()` and `wind(on)`.

`demo.html` and `demo.js` are the look sample: the town by itself with eight drones and two taxis of the orange fleet flying slow circles, the herons, the people and no words. `shoot.mjs` saves the seven pictures of the brief into `pictures/`, and `check.mjs` prints the grid and runs the checks.

## How a level uses it

A level asks for the look, makes a scene with the kit, puts the look on it, builds the town into it, and then adds its own camera, craft and activity. Paths are written as from a level's folder beside `district/`.

```js
import { newScene, setScene, start } from '../../level-kit/stage.js';
import { buildDistrict, districtLook, applyLook } from '../district/district.js';
import { drone, pad, noFly, flyTo, nurse } from '../district/craft.js';
import { findWay, lineCells, areasCrossed } from '../district/routes.js';
import { hum, alert, thud } from '../district/sky-sound.js';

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

`districtLook({ time, view })` takes a time from 8 to 20 (for example 17.5 for half past five) and a view of `'street'` or `'high'`; the high view has much less haze. It gives the colours of the sky, the haze, the sun's direction, colour and power, the light from the sky and the ground, the glow, and `night` (0 by day, 0.6 at 17:30 and 1 at 20:00). A level calls `applyLook` once after `newScene`, and again whenever it moves the time of day, together with `town.setNight(look.night)` and `town.setClock(hour, minute)`.

`buildDistrict(parent, options)` takes `hour` and `minute` (the clock), `night` (0 to 1), `people` (default true; false leaves out every person and child), `pads` (a list of site numbers; a pad is built on each), `colour` (the fleet's colour, for the rims of those pads) and `stops` (default true; the three taxi stops). It gives back:

- `group`, `places`, `points`, `sites`, `areas`, `closed` and `heights`, and the helpers `toWorld`, `toSquare`, `inPlot`, `kindAt` and `groundAt`;
- `tower`, with `tower.lift.setHeight(y)` for the glass lift, and `setClock(hour, minute)`, which writes the time in 24-hour figures on all four sides;
- `setNight(n)` and `night`, which light the windows, the lamps and the control room without building again;
- `plane`, with `land(seconds)`, `climbAway(seconds)` and `park()`, each giving a promise;
- `herons`, with `flyUp()` (a twelve-second rise, circle and return) and `settle()`;
- `people` (the nurse, teacher, ranger, pilot, grandmother, two crew and baker), `children`, `stops`, `pads`, `homes`, `lamps`, `clouds` and `turbines`;
- `tick(t)`, which turns the turbines, moves the clouds, kites, children and herons, and spins every craft the town owns, and `dispose()`.

Every craft maker takes a parent group and options and gives back `group`, `set(x, y, z, heading)`, `setTilt(pitch, roll)`, `tick(t)`, `wobble()` (a close call), `bounce()` (a bumpy landing), `tag(text)` (a small sign above it, made with the kit's `plate`) and `dispose()`, with the getters `x`, `y`, `z` and `heading`. A heading of 0 faces south (+z), and `Math.PI / 2` faces east. Every craft keeps a soft dark disc on the ground below it. `flyTo(craft, points, speed)` moves a craft through a list of points and gives a promise that ends on arrival; it honours the kit's `tw` and `?speed=`. Every person gives `set`, `wave(seconds)`, `point(x, z)`, `lookUp(on)`, `coverEars(on)`, `setArms(arms)`, `tick` and `dispose`, and takes `{ at: [x, y, z], heading }`.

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

`node check.mjs` printed "yes" for every check on 5 December 2026. All eight sites lie in the cells the direction gives. With nothing closed, the straight line from the launch point to the West stop passes through the school's cell, the line to the Lakeside stop passes through the lake, and the line to the Old Town stop passes through the aeroplanes' way in, and none of the three passes through a cell of `CLOSED`. With the five cells of the three areas closed, the way to the West stop has a ratio of 1.074 (the limit is 1.2), and the ways to the Lakeside and Old Town stops each have a ratio of 1.217 (the limit is 1.35); none of the three crosses an area. The heights, the ground on each step of the hill and all 34 places read back with the direction's numbers.

`node --check` passes on every file (each `.js` file was copied to a `.mjs` name in a scratch folder to check it). `node shoot.mjs` saved all seven pictures at 1280 by 720 with no page error and no console error.

The seven pictures are in `pictures/`, and `pictures/contact-sheet.jpg` shows them together. In `street-9` the Sky Tower stands whole and its clock reads 09:00. In `hilltop-9` the family stands on the Hill Top green and the clock shows between the Glass Towers. In `high-12` the whole plot is in view; the school, the lake and the meadow are each easy to find; the pads stand on sites 1, 3 and 6; and the other five sites are empty and not hidden by a tree or a roof. In `slant-15` the red glass stands on the five cells of the three areas. In `down-1730` north is at the top and the light is a warm dusk. In `night-20` the windows of the hospital, the Glass Towers, the school and the shops are lit, and the drones' green and red lights glow. In `craft` the delivery drone, the emergency drone, the sky taxi, a heron and the aeroplane stand side by side against the sky, with the nurse beside them for scale. Nothing is yellow except the clock figures; the family's yellow rucksack, which comes from the kit, appears only in `hilltop-9`.

## What is still weak

- In `down-1730` the camera looks straight down and sees only roofs, so lit windows cannot be seen there, although the brief asks for them. The lamps and the drones' lights show instead. This is question 37 in `QUESTIONS.md`.
- The clock in the start view on the hill top shows through a narrow gap between the Glass Towers. A level that moves that camera a little may hide it again (question 38).
- The drones' lights are small. They glow clearly at night, but from straight above at dusk they are only a few pixels.
- The heron is small at its true size and reads as a bird only because of the head and beak I added (choice 27).
- The ground outside the oval plot is a flat green, and the far hills are plain stepped slabs. Through the haze in the street views they still look a little like low grey walls.
- From high up the many trees on the grass and in Kite Park are all the same shape, so the south of the town looks a little like a plantation.
- The kite children play at every time of day, also at 20:00, because the demo does not take them away at night.

## What I did not check

- I did not hear any sound. `sky-sound.js` passes `node --check`, but no picture can test it, and I did not play it in a browser.
- I did not run `flyTo`, `wobble`, `bounce`, `tag`, `plane.land`, `plane.climbAway` or `herons.flyUp` from start to end. The pictures are still frames, and the demo only flies circles.
- I did not test `setNight`, `setClock` or `applyLook` being called a second time on a running scene.
- I did not look at the town from the far edges or from below, or with any camera other than the seven of the brief.
- I did not test the town on a slow computer, or measure its frame rate. The owner removed the quality limits.
