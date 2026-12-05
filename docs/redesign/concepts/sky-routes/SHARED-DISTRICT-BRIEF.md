# Sky Routes: brief for the builder of the shared town

You build the one town that every level of Sky Routes uses, the things that fly in it, its people and its sounds, and a look sample. You work first. The level builders start only after your look sample has been seen. You make no design decisions: everything is settled here and in `DIRECTION.md`, sections 4, 5 and 9, which you must read first.

Read as your model `docs/redesign/concepts/city-streets/district/` (`README.md`, `layout.js`, `district.js`, `demo.js`, `shoot.mjs`). Your module has the same shape and the same thin purpose: it builds the place and gives positions. It makes no camera, no activity and no interface. Read `docs/redesign/concepts/level-kit/README.md` for the blocks, materials and stage you build with. Do not change the kit.

Work only in `docs/redesign/concepts/sky-routes/district/`. Your port is 8820.

## The files you make

1. `layout.js`: the town as plain data.
2. `district.js`: builds the town from the data, and gives `districtLook`.
3. `craft.js`: drones, sky taxis, the emergency drone, the aeroplane, herons, landing pads, taxi stops, no-fly glass, and the five people of the story.
4. `routes.js`: the cells of the sky and the way-finding that levels 3, 4 and 5 share.
5. `sky-sound.js`: the sounds of the sky.
6. `demo.html`, `demo.js`, `shoot.mjs`, `pictures/`: the look sample.
7. `README.md`: what each file gives and how a level uses it, written as the City Streets district's README is written.

## 1. `layout.js`

The grid is 28 columns by 22 rows of squares of 6 units. The middle of square (c, r) is at x = (c − 14) × 6, z = (r − 11) × 6. Export `SQ = 6`, `COLS = 28`, `ROWS = 22`, `toWorld(c, r)`, `toSquare(x, z)`, `inPlot(c, r)` and `kindAt(c, r)`.

`inPlot(c, r)` is true when ((c + 0.5 − 14) ÷ 14)² + ((r + 0.5 − 11) ÷ 10.5)² < 1. Build nothing on a square outside the plot. Where a place below names a square outside the plot, leave that square out.

Every square inside the plot has one kind. Give the kinds in this order; a later line wins over an earlier one where they overlap.

1. Every square in the plot is `grass`.
2. `fields`: columns 8 to 16, rows 1 to 5. Striped crop fields in `#b9dc7a` and `#a6d06a`, with three wind turbines 22 units tall at the middles of squares (10, 2), (12, 2) and (14, 2), white, with blades that turn once in six seconds.
3. `hill`: columns 2 to 7, rows 4 to 6, at height 3. The second step is columns 3 to 6, rows 4 to 6, at height 6. The top step is columns 4 to 5, rows 5 to 6, at height 9, and is the Hill Top green: grass, one bench, one tree at its north-west corner, nothing in its middle. The step faces are rock, `#c9b79a`.
4. `wood`: columns 2 to 7, rows 7 to 8. Twelve trees.
5. `homes`, Hill Homes: eight homes, one each on squares (2, 5), (2, 6), (3, 4), (3, 6), (6, 4), (6, 6), (7, 4) and (7, 5), each standing on its own step. A home is 4.5 by 4.5 and 4 tall with a stepped roof.
6. `hospital`: columns 4 to 5, rows 9 to 10. One block 11 by 11 and 15 tall, white, with rows of windows, a red cross on its south and east walls, and on its roof a round pad 6 across, white with a red cross, with four small lights at its edge.
7. `glassTowers`: columns 12 to 13, rows 7 to 8. Three towers of glass with pale grey frames: at the middle of (12, 7), 5 by 5 and 22 tall; at the middle of (13, 7), 5 by 5 and 28 tall; and at (−9, −18), between (12, 8) and (13, 8), 8 by 5 and 25 tall.
8. `square`, Tower Square: columns 14 to 16, rows 7 to 9, paved, with four trees in planters, six benches and a noticeboard at (3, −12) whose face is empty.
9. `skyTower`: column 16, row 8, middle (12, −18). A white shaft 4 by 4 from the ground to 30, with an orange band from 24 to 28 that carries a digital clock face 4 wide and 2.4 high on each of its four sides, yellow figures on dark blue. A glass control room 9 by 9 stands on the shaft from 30 to 34, with a white roof and a mast to 36 with a red light. A glass lift 1.6 by 1.6 runs up the south face of the shaft; give `tower.lift.setHeight(y)`.
10. `depot`: columns 20 to 21, rows 9 to 10, middle (39, −9). A hangar 11 by 11 and 5 tall, pale grey, with three wide open doors on its south side showing charging racks inside. Its dark roof has six white launch circles, 2.4 across, in two rows of three; the middle circle of the north row is at (39, 5, −9). A yard of paving surrounds it on columns 19 and 22.
11. `market`, Market Row: columns 18 to 21, row 12. Shops 5 tall at columns 18 and 19 with striped awnings (the one at column 18 is the bakery, with loaves in its window), and the Market Hall on columns 20 to 21: 11 by 5 and 6 tall with a flat roof that is empty.
12. `water`, Heron Lake: columns 20 to 23, rows 5 to 6, 0.3 below the ground, with a rim of reeds. A reed island 5 across is at (51, −33), with six herons standing on it. A wooden jetty 5 by 5 stands over the water at (39, −33), joined to the west shore, and is empty.
13. `homes`, Lakeside Homes: columns 18, 19, 22 and 23, rows 3 to 4, eight homes 5 tall. Columns 20 to 21, rows 3 to 4 are their green: grass and two trees at its north edge, with its middle empty.
14. `meadow`: columns 18 to 23, rows 13 to 14. Lighter grass with flowers and no trees or buildings at all. A dotted red line runs along its middle (z = 15) from x = 24 to x = 57 on the ground, 0.4 wide, and gives way to the runway.
15. `airfield`: the runway is columns 24 to 27, row 13, slate with white stripes and a number. The hangar is columns 24 to 25, row 14: 10 by 5 and 6 tall with a windsock on a pole 7 tall at (63, 18). One aeroplane stands in front of the hangar.
16. `homes`, Old Town: columns 22, 23 and 24, rows 15 to 16, six homes 5 tall with a lane 3 wide between them along z = 27. Columns 20 to 21, rows 15 to 16 are their green.
17. `fireStation`: columns 18 to 19, rows 15 to 16. A block 10 by 10 and 6 tall with two red doors facing Tower Road.
18. `school`: columns 8 to 9, row 13 is the school, 11 by 5 and 7 tall with a flat roof that is empty and a bell tower to 11 at its west end. Columns 8 to 9, row 14 is the playground: paving with painted games, a low fence, and eight children playing.
19. `park`, Kite Park: columns 11 to 15, rows 13 to 15. Grass, ten trees round its edge, a path, and three children flying kites whose strings reach a height of 8.
20. `homes`, West Homes: columns 2, 6 and 7, rows 15 to 16, six homes 5 tall. Columns 4 to 5, rows 15 to 16 are their green.
21. `road`: Tower Road is column 17, rows 1 to 20. Long Street is row 11, columns 0 to 27. West Road is column 3, rows 11 to 16. Lake Street is row 7, columns 17 to 24. Shore Lane is column 24, rows 4 to 7. Hill Road is column 8, rows 4 to 10. School Lane is column 10, rows 12 to 14. Festival Road is row 17, columns 17 to 21. Every road has two lanes of 3 units with a dashed middle line, and traffic keeps to the left. Tower Road and Long Street have a pavement 1 wide on each side taken from the neighbouring squares, and street lamps every 12 units.

Squares that stay `grass` get a few trees, never more than one a square, and none within 6 units of any of the eight pad sites, the three taxi stops or the dotted red line.

Export the named places as `PLACES`, each with its squares, its middle, its size, its edges and, where it has one, its height, under exactly these names: `skyTower`, `towerSquare`, `busStop`, `noticeboard`, `glassTowers`, `depot`, `marketRow`, `marketHall`, `bakery`, `hospital`, `hill`, `hillTop`, `hillHomes`, `wood`, `school`, `playground`, `park`, `westHomes`, `westGreen`, `lake`, `reedIsland`, `jetty`, `lakesideHomes`, `lakesideGreen`, `meadow`, `airfield`, `runway`, `oldTown`, `oldTownGreen`, `fireStation`, `northFields`, `crossroads`, `towerRoad`, `longStreet`. The bus stop is at (16.5, −12): the bus stands in the west lane of Tower Road, facing north, beside the square.

Export the fixed points and tables of `DIRECTION.md` section 4 exactly as given there: `POINTS` (`launch`, `hospitalPad`, `stops.west`, `stops.lakeside`, `stops.oldTown`), `SITES` (the eight pad sites with `n`, `name`, `at` and `cell`), `AREAS` (`school`, `lake` and `planes`, each a list of cells), `CLOSED` (the four cells that are always closed) and `HEIGHTS = { low: 18, middle: 22, high: 26 }`.

The ground height at any place is `groundAt(x, z)`: 3, 6 or 9 on the steps of the hill and 0 elsewhere. Export it.

## 2. `district.js`

`districtLook({ time, view })` gives the sky, haze, sun and glow for a time of day and a view, in the shape that the kit's `newScene` takes, as the City Streets `districtLook` does. `view` is `'street'` or `'high'`. `time` is a number of hours from 8 to 20, and the look is found by blending evenly between these: the day look of `DIRECTION.md` section 5 from 8 to 16; the dusk look at 17.5; the night look at 20. The direction of the sun is from the south-east at 9, overhead and slightly south at 12, from the south-west at 15 and low in the west at 17.5. Also give `night`, from 0 to 1: 0 until 16, 0.6 at 17.5, 1 at 20.

`buildDistrict(parent, options)` builds the whole town into `parent` and gives back:

- `group`, `places`, `points`, `sites`, `toWorld`, `toSquare`, `inPlot`, `kindAt`, `groundAt`;
- `tower`, with `setClock(hour, minute)`, `clock()`, `lift.setHeight(y)` and the heights of its clock and control room;
- `setNight(n)`, which lights the windows, lamps and clock without building again;
- `clouds`, with `tick(seconds)` to drift them;
- `turbines`, with `tick(seconds)`;
- `children`, the eight in the playground and the three in the park, each with `coverEars(on)`;
- `herons`, with `flyUp()` (they rise in a loose flock to height 20 over the lake, circle once in eight seconds and settle again) and `settle()`;
- `plane`, with `land(seconds)` (it comes from the west at height 22 over Tower Road, comes down along the dotted line over the meadow, touches the runway at x = 62 and rolls to a stop) and `climbAway()` (it breaks off and climbs away to the north-east);
- `dispose()`.

The options are `hour` and `minute` (the clock), `night` (0 to 1), `people` (default true; false leaves out every person and child), `pads` (a list of site numbers; a landing pad from `craft.js` is built on each), `colour` (the fleet's colour, for the rims of those pads), and `stops` (default true; the three taxi stops).

Blocks, roofs and materials: every building is made of the kit's blocks with the kit's textured materials (painted boards, glass, tiles, paving, grass, leaves), has a stepped or flat roof in one of the four roof colours, and casts soft shadows. Every home has a door, two windows and a chimney or a planter. No two neighbouring homes share a roof colour. Windows glow at night. Nothing in the town is yellow.

## 3. `craft.js`

Each maker takes a parent group and options and gives back an object with `group`, `set(x, y, z, heading)`, `tick(seconds)` (rotors, bobbing, lights) and `dispose()`. The shapes, sizes and colours are in `DIRECTION.md` section 5, and are not to be varied.

- `drone(parent, { colour, size, parcel })`, `taxi(parent, { colour, size })`, `emergencyDrone(parent, { size })`, `aeroplane(parent)`, `heron(parent)`.
- Every one of them has its shadow disc, which the maker keeps on the ground straight below with `groundAt`.
- `wobble()` makes a craft rock twice from side to side in 0.6 seconds while a ring of white light opens round it and fades. This is how a close call looks. `bounce()` makes it hop twice on landing. `tag(text)` shows a small sign above it with the kit's `plate`.
- `flyTo(craft, points, speed)` moves a craft through a list of points `[x, y, z]` at a speed in units a second, turning smoothly, tilting 12 degrees, and gives back a promise that ends on arrival. It honours the kit's `tw` so that it stops quietly when the scene changes and honours `?speed=`.
- `pad(parent, { at, colour, lights })` is a landing pad: a white disc 5 across and 0.3 high with an "H" in dark blue, a rim 0.4 wide in the fleet's colour, and four small green lights. `taxiStop(parent, { at })` is a teal shelter 3 by 2 and 2.5 tall with a bench and a round sign with a taxi on it.
- `noFly(parent, cell)` is the red glass of a no-fly zone over one cell: a box 12 by 12 from the ground to a height of 30 in `#e5484d` at 0.28 with diagonal stripes, and a solid rim on the ground. `noFly(parent, cell, { faint: true })` is the same at 0.12, for later levels.
- `nurse(parent)`, `teacher(parent)`, `ranger(parent)`, `pilot(parent)`, `grandmother(parent)`, `crew(parent)` and `baker(parent)` make the people, with the clothes given in `DIRECTION.md`. Each has the kit figure's face, arms and legs and `wave()`, `point(x, z)` and `lookUp()`.
- `fleetColour(name)` gives the colour for `'orange'`, `'teal'`, `'pink'` or `'purple'`.

## 4. `routes.js`

- `cellOf(x, z)` and `cellMiddle(i, j)`: cell (i, j) holds columns 2i and 2i + 1 and rows 2j − 1 and 2j, and its middle is at x = 12i − 81, z = 12j − 69. A cell is in the sky when at least one of its four squares is in the plot.
- `lineCells(a, b)` gives, in order, every cell that the straight line from point `a` to point `b` passes through.
- `findWay(a, b, closed)` gives the way a craft flies from `a` to `b` when `closed` is a set of cells it must not enter. `CLOSED` from the layout is always added to it. If no cell that the straight line passes through is closed, the way is the straight line, and the result is `{ points: [a, b], length, straight: true }`. Otherwise the way is found on the cells, from the cell of `a` to the cell of `b`, moving to any of the eight neighbours whose cell is in the sky and not closed, at a cost of 1 for a side step and 1.414 for a corner step; a corner step is allowed whenever the cell it ends on is open. Among ways of equal cost, take the one found first when neighbours are tried in the order north, north-east, east, south-east, south, south-west, west, north-west. The points are `a`, then the middle of every cell on the way except the first and the last, then `b`. The result is `{ points, length, straight: false, ratio }`, where `ratio` is the length divided by the straight length. If there is no way, the result is `null`.
- The cells of `a` and of `b` are never treated as closed.
- `areasCrossed(points, painted)` gives which of the three areas (`school`, `lake`, `planes`) a way passes through: an area is crossed when the way passes through a cell of that area.

Check these with a small script and print the answers in your notes. With nothing closed: the straight line from the launch point to `stops.west` passes through cell (4, 7); the line to `stops.lakeside` passes through (10, 3); the line to `stops.oldTown` passes through (10, 7); none of the three passes through a cell of `CLOSED`. With the five cells of the three areas closed: the way to `stops.west` has a ratio under 1.2, and the ways to `stops.lakeside` and `stops.oldTown` have ratios under 1.35. If any of these is not so, do not move anything: stop and report it.

## 5. `sky-sound.js`

Make every sound in the browser with the Web Audio interface and no files. Nothing plays before the child's first press. Every sound is soft; the loudest is quieter than the kit's ding.

- `hum(craft)` starts a hum for one craft and gives back `{ near(n), stop() }`, where `n` from 0 to 1 sets its loudness: two triangle waves at 110 and 165 cycles a second for a drone, 82 and 123 for a taxi.
- `whoosh()`: filtered noise that rises and falls in 0.4 seconds.
- `alert()`: two notes, 660 then 880 cycles a second, 0.15 seconds each.
- `urgent()`: the gentle double note of the emergency drone, 523 then 659, 0.2 seconds each.
- `thud(soft)`: a low knock of 80 milliseconds; quieter when `soft` is true.
- `flap()`: six quick soft ticks. `bell()`: one bell note at 880 with a long tail. `wind(on)`: a low noise that fades in and out over one second.

## 6. The look sample

`demo.html` shows the town by itself with nothing on it but the town, eight drones and two taxis of the orange fleet flying slow circles, the herons, the people, and no words. `shoot.mjs` saves these pictures at 1280 by 720 into `pictures/`, one after another, and takes a name to save only one:

1. `street-9`: from the bus stop, eye (16.5, 3.4, 30), looking at (12, 16, −18), field of view 56, at 9:00. The Sky Tower stands whole in the picture with its clock readable.
2. `hilltop-9`: the start screen's view, eye (−66, 12.5, −36), looking at (12, 14, −18), field of view 50, at 9:00, with the family on the Hill Top green in the foreground.
3. `high-12`: eye (0, 150, 118), looking at (−3, 0, −3), field of view 40, at 12:00, with pads on sites 1, 3 and 6. The whole plot is in the picture.
4. `slant-15`: eye (−110, 62, 96), looking at (0, 8, −6), field of view 40, at 15:00, with `noFly` glass on the five cells of the three areas.
5. `down-1730`: eye (−3, 330, −2.9), looking at (−3, 0, −3), field of view 26, north at the top, at 17:30.
6. `night-20`: the same as `high-12` at 20:00.
7. `craft`: the three kinds of craft, the aeroplane and a heron side by side at size 1 against the sky, with the nurse beside them for scale.

## How you will know it is finished

- Every square of `layout.js` matches this brief, and a script prints the kind of every square as a grid of letters, which you put in the README.
- Every place name, point, site, area and height of `DIRECTION.md` section 4 can be read from the module with the same numbers.
- The seven pictures exist, are 1280 by 720, and show: the clock readable in `street-9`; the whole oval plot in `high-12`; the school, the lake and the meadow each easy to find in `high-12`; all eight pad sites empty and not hidden by a tree or a roof in `high-12`; lit windows and glowing drone lights in `down-1730` and `night-20`; nothing yellow except the clock figures.
- The way-finding checks of section 4 print the expected answers.
- No page error is printed. `node --check` passes on every file (copy a file to a name that ends in `.mjs` to check it).
- The README says what is still weak and what you did not check.

Do not commit, push or publish. Put no model names in any file.
