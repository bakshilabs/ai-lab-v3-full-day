# Sky Routes: the look and feel upgrade

The owner said: "The visuals and game experience need to be immersive, stunning, the best of all games so far." This document says exactly what that means for Sky Routes. It has two parts. Part A is applied once, by one builder, to the shared town in `district/`. Part B is applied by each level's builder in its own folder. Builders make no design decisions: do what is written, and where something is not written, do the plainest thing and note it.

## What is wrong now, and what the best earlier pictures do

I compared the town's seven sample pictures with a night picture of City Streets (Morning Rush, Saturday night) and a sunset picture of Eco Town (Power, the winter night). The town is clean and correct, and it is not yet stunning. The earlier pictures win for five reasons, and each becomes a rule below.

1. **They have no empty ground.** Every part of those pictures holds something made. In the town's pictures from above, more than half the picture is one flat green sheet, and the plot shows as a square laid on it.
2. **They have layers of depth.** A near thing, a middle and a far thing, each a different tone. The town from above is one layer.
3. **Their colour is bold.** Deep violet sky against orange land, warm windows against blue walls. The town's dusk is olive, its night is black-green, and its day is one green.
4. **They glow.** Windows, lamps and signs spill light on to what is near them. The town's lights are dots.
5. **They are alive.** People with faces do things close to the camera. In the town nothing suggests movement.

Nothing in this document changes a rule, a number, a word, a step, a camera position or a count of any level brief.

---

# Part A. The shared town

**What must not change.** Every export, name, option, coordinate, height, site, point, area, cell and way-finding answer of `district/` stays exactly as it is, and `check.mjs` must print the same answers after the upgrade as before. `groundAt` gives the same numbers. The eight pad sites, the three taxi stops, the launch circles, the hospital pad, the dotted red line and the middles of the greens stay clear, as now. Nothing new stands within 6 units of a pad site or a taxi stop, and nothing new is taller than 16 units inside the plot except where this document says so. Nothing is yellow except the clock figures. Everything new is added so that a level that calls `buildDistrict` and `tick` as it does today gets the upgrade with no change of its own. New options are allowed only with defaults that give the upgraded town.

Draw many alike things (trees, far homes, field patches, window lights, walkers) as instanced or merged meshes, so that the town still draws smoothly.

## A1. The land beyond the town: no view ever shows an edge

Remove the flat green sheet and the square. In its place build the country round the town, out to a distance of 900 units from the middle, so that every camera of every level brief sees made land to the edge of the picture.

1. **The ground** is one great disc of radius 900, its colour changing from grass green `#8fcf6a` at the plot to `#a8d48a` at 300 and to the horizon colour of the sky at 900.
2. **The edge of the plot disappears.** The chequered grass of the town runs on, fading out over 12 units, into the fields. No straight line, square or change of level marks the plot.
3. **A ring of fields** fills the land from the plot's edge out to 260 units: about 220 patches, each a rectangle between 18 and 40 units on a side, laid at a few slightly different angles so they do not form a grid, in six colours: `#b9dc7a`, `#a6d06a`, `#d6e08a`, `#8fcf6a`, `#c9b86a` (stubble) and `#7fb86a`. One patch in five has crop stripes. Dark hedges (`#3f8a45`, 1 wide and 1.2 high) run along about half of the patch edges, with a tree every 20 units or so. Twelve small woods of 15 to 30 trees stand among the fields. Eight farmhouses with barns (white walls, red or slate roofs) stand at least 40 units from the plot.
4. **The roads go on.** Tower Road runs south from the plot to 420 units, bending gently east after 150, and north to 300. Long Street runs east and west to 420. West Road and Shore Lane run on for 60 units and end at farm gates. Each has its lines, a hedge on one side and roadside trees every 15 units.
5. **The neighbours on the owner's world map** are seen as far, simple shapes, so that the child knows where they came from. Eco Town lies south: about 60 small homes with roofs of four warm colours among round trees and three small wind turbines, in an oval 150 wide and 90 deep centred at (−21, 125), every home a single box with a stepped roof. City Streets lies south-east: fourteen cream and grey blocks between 18 and 30 tall round a clock tower 31 tall at (132, 84), whose clock face is a lit rectangle with figures. A bridge joins them. These are scenery only and are never entered.
6. **A far rocket.** Far to the north-east, at (300, −150), stands one small white rocket 50 tall on a pad with a red gantry, for Rocket Base on the owner's map. It is small and pale in every view.
7. **Hills.** Four rings of rolling hills stand at about 300, 400, 520 and 680 units, each a chain of 20 to 30 stepped mounds with three to five terraces, never a single box. Their heights are 10 to 20, 18 to 32, 28 to 48 and 40 to 70. Their colours are the grass green mixed 30, 50, 68 and 84 per cent towards the horizon colour of the sky at that time of day, so that they fade with distance by themselves. The nearest ring has woods on it. West of the town the first ring comes in to 200 units, so that Lookout Hill reads as the last step of a ridge.
8. **A river** runs out of Heron Lake's north shore, north and then east between the fields and out of sight between the hills, 5 wide, with two small stone bridges.

## A2. A hill that reads as a hill, a lake that reads as water

**Lookout Hill** keeps its three steps at 3, 6 and 9. Make it read:

1. Each step's top is a different grass, lighter as it goes up (`#8fcf6a`, `#9ad674`, `#a6dd80`), and each step's face is layered rock in two tones (`#c9b79a` and `#b39f80`) with tufts of grass and ten small bushes along its foot.
2. A stone stair with a white handrail climbs from Hill Road to the top in three flights, and a path of pale paving leads from it to each home.
3. Outside the plot, to the north-west, the hill goes on as a ridge: four further steps rising to 14, 20, 26 and 32 over 150 units, wooded, joining the first ring of hills. This is only looks; `groundAt` does not know of it.
4. On the Hill Top green, at its north-east corner beside the tree, stands a white flagpole 8 tall with a long sky-blue pennant that streams in the wind, and a small telescope on a post. The middle of the green stays empty.
5. Each Hill Home gets a small terraced garden with a fence, a washing line or a vegetable bed.

**Heron Lake** keeps its squares. Make it water:

1. The bed is dark (`#2f7fb8`). Over it lies the water surface, see-through at 0.75, turquoise (`#7fd3e8`) for 1.5 units at the shore and deepening to `#3a98d4` at the middle.
2. Two layers of soft light bands slide slowly across the surface in different directions (0.3 and 0.5 units a second), and about 40 small white glints fade in and out. At dusk a broad streak of the sunset's orange lies across the water towards the sun; at night a streak of moonlight.
3. The surface shows a faint upside-down picture of the reeds, the jetty and the Lakeside Homes: draw each as a darker, flipped, see-through copy just under the surface.
4. The shore is a strip of sand (`#ecd9a6`) 1 wide, with fourteen clumps of reeds in two greens, six lily pads, and stones.
5. On the water: two small rowing boats tied to the jetty's north side, bobbing; one small sailing boat with a white sail that drifts slowly round the east half; three ducks that paddle; rings that open now and then where a fish rises. The six herons stand on the reed island, and one of them stalks slowly along the shore.

## A3. Variety

**Trees.** Use five kinds in place of one: a round oak (as now), a tall narrow poplar (1.4 wide, 7 to 9 tall), a fir in three stepped tiers, a blossom tree (white-pink `#f6c1d0`, one tree in twelve) and a low bush. Each tree's size varies between 0.8 and 1.4 of its kind, each is turned a little, and each leans a hair. Leaves come in four greens: `#4fae4a`, `#63bf55`, `#3f9a4a` and `#86cf62`. Trees stand in loose clumps of two to five, moved up to 1.8 units off the middle of their squares, never in rows, except the avenue of poplars that lines Tower Road south of the crossroads. Kite Park gets six flower beds (white, pink, orange and blue flowers), a small round pond, and a bandstand at its north edge.

**Homes.** Use four shapes in place of one: a one-floor home, a two-floor home, an L-shaped home and a home with a dormer window. Every home has a coloured front door (one of sky blue, orange, teal, red `#e5484d`, white), framed windows with sills, and two or three of these: a chimney, a porch, a planter, a bicycle, a hedge, a garden fence, a bench. One home in three has dark blue solar tiles (`#2f4a7a`, with a fine grid) on the sunny side of its roof. No two neighbours share a shape and a roof colour.

**The town's buildings.**

1. **The Sky Tower** gets a ring balcony with a rail under the control room, a white radar dish on its roof that turns once in 4 seconds, two flags, and a ring of small lights round the orange band. Inside the glass, two people can be seen at desks with lit screens.
2. **The Glass Towers** get floor bands, roof terraces with small trees, a red light on a mast each, and glass that shows a soft upright gradient of the sky's colours with one bright band that slides slowly across each face.
3. **The Depot** shows work through its open doors: racks of drones with small green charging lights that pulse, a belt that carries parcels, and parcel trolleys in the yard.
4. **Market Row** gets striped awnings (white with orange, teal or sky blue), four hanging picture signs (a loaf, a cup, a flower, a book), bunting of small coloured flags across the pavement, crates of fruit, and four café tables with parasols (orange, teal, white). The Market Hall's roof gets planters round its edge, leaving a clear circle 7 across in its middle for site 7.
5. **Tower Square** gets a round fountain with moving water at (0, −21), more benches, and paving in two tones laid in rings round the tower.
6. **The hospital** gets a glass entrance canopy, a small garden with benches and an electric ambulance at its door. **The school** gets a flag, a bicycle shed and bright painted games in the playground. **The fire station** gets a red engine half out of one door. **The airfield** gets white and blue runway edge lights, a second small aeroplane, and a windsock that moves with the wind.
7. **Roof gardens** (planters, a small tree, a bench) stand on six flat roofs: two Market Row shops, the fire station, the hospital's lower wing and two homes in Old Town. The school roof stays empty for site 2.
8. **The landing pads** (`pad`) get eight rim lights in place of four, which light one after another round the rim once a second, a painted ring and "H" that glow softly at dusk and at night, and, at night, a soft cone of pale light rising 6 units above the pad.

## A4. The sky

1. **The sky dome** is a smooth gradient of the three colours of its time, with a broad soft glow round the sun and a sun disc. At night it has about 300 stars that twinkle and a moon with a halo.
2. **Clouds in three layers.** Far: a band of 14 long flat clouds near the horizon, 500 to 700 units out, hardly moving. Middle: 10 heaped clouds, each made of 5 to 9 blocks of different sizes with flat bottoms, at heights 70 to 110, drifting east at 0.4 units a second. High: 6 thin wisps at 160, drifting at 0.8. Clouds take the light of their time: white by day, lit pink and orange from below at dusk, deep blue-grey with pale edges at night.
3. **Cloud shadows.** Six soft dark patches, 40 to 70 across, at 0.12, drift over the ground with the middle clouds. From above, these are what make the land look alive.
4. **Birds.** A flock of seven small birds crosses the sky high up about once every 20 seconds, on a different line each time.

## A5. Light, shadow, haze and colour for each time

Use these in place of the present values. Sun directions are given as height above the horizon and compass bearing.

| Time | Sky: top, middle, horizon | Sun or moon | Light from the sky and the ground | Haze |
|---|---|---|---|---|
| 9:00 | `#2a7fd6`, `#86c4f2`, `#f3f8ff`, warm `#fff1d2` near the sun | `#fff0cf`, power 3.4, 32° high, from the south-east | sky `#cfe6ff`, ground `#b8d98a`, power 1.3 | `#e4f1ff` |
| 10:00 | the same | the same, 42° high | the same | the same |
| 12:00 | `#2f86d8`, `#8fc8f0`, `#eaf6ff` | `#fffaf0`, power 3.6, 58° high, from just west of south | the same, power 1.2 | `#e4f1ff` |
| 15:00 | `#3a88d2`, `#9ccaf0`, `#fff0d8` | `#ffe2b0`, power 3.3, 38° high, from the south-west | sky `#d6e6ff`, ground `#c8d490`, power 1.2 | `#f3ecd8` |
| 17:30 | `#27306f`, `#8a5aa6`, `#ff9a5c`, with a band of `#ffd08a` at the sun | `#ff9b57`, power 2.2, 9° high, from the west | sky `#6f78c8`, ground `#3a3f6a`, power 1.0 | `#c98aa0` |
| 20:00 | `#0b1030`, `#1d2a66`, `#4a4a8f` | moon `#a9c4ff`, power 0.9, 50° high, from the south-east | sky `#3b4aa0`, ground `#141a3c`, power 0.9 | `#2b3470` |

1. **Shadows** are soft and cover the whole plot at full sharpness (a shadow map of 4096 that reaches 110 units each way from the middle). At 12:00 the sun is kept at 58°, not overhead, so that every building and tree throws a shadow about two thirds of its height. Where blocks meet, the kit's soft darkening is on.
2. **Haze** is strong enough in every view that the fourth ring of hills is nearly the colour of the horizon, and never so strong that the far side of the plot loses its colour. From a camera among the people use 0.0020; from a high camera 0.0008.
3. **The dusk is repaired.** The olive colour came from orange light on green ground. At 17:30 the light from the sky is a cool violet-blue, and all grass and leaf colours are mixed 35 per cent towards `#2f6f78`, so the land turns a deep blue-green while the west faces of buildings burn orange and the windows glow. Seven windows in ten are lit (`#ffbf80`).
4. **The night glows.** At 20:00 grass and leaves are mixed 55 per cent towards `#1f4f6a`, so the land is deep blue and never black. Seventeen windows in twenty are lit. The glow is 0.9.
5. **Light spills.** At dusk and at night every street lamp lays a soft warm pool on the ground (`#ffc890`, 5 units in radius, added to what is under it), so that from above the streets are a glowing net. Every building has two to four small roof lights or lit skylights, so that the town glows from straight above too. Shop fronts and the Depot's doors throw warm light on to the pavement. The Sky Tower's control room shines, and a pale beam turns slowly from its mast, once in 8 seconds.
6. **Craft lights.** At dusk and at night each craft's nose and tail lights are twice as large and carry a soft halo three times as wide, and each craft lays a faint pool of its fleet's colour on the ground below it.
7. **Windows come on one by one.** When the time moves from day towards night, windows and lamps do not switch together: each has its own moment, spread evenly between 16:00 and 19:00.

## A6. Life that never stops

All of this runs from the town's own `tick`, with nothing for a level to do. People and children follow the existing `people` option. Traffic follows a new option, `traffic`, which is on unless a level turns it off.

1. **Rotors** are drawn as blurred discs with two faint moving streaks, never as still blades.
2. **Craft lights blink**: the green and red lights are steady, and a white light under each craft flashes once a second. **Trails**: `craft.js` gives each craft `trail(on, length)`, a ribbon of the fleet's colour that fades to nothing along its length.
3. **Walkers.** About 40 people walk the pavements, the paths of Kite Park and Tower Square, at walking pace, stopping at shop windows and benches. They are away by 20:00 except for six.
4. **Traffic.** Two electric buses, eight small cars and six cyclists move slowly along Tower Road and Long Street and wait at the crossroads. At night they have headlights.
5. **The three kites** dip and pull, and their tails stream. At 20:00 the kite children are gone. **Flags, pennants, bunting and the windsock** move with one shared wind. **Trees** sway a very little, more in a level's strong wind.
6. **Turbine blades** turn. **The fountain** plays. **The radar dish** turns. **The parcel belt** runs.
7. **Herons, ducks, the sailing boat and the flock** move as given above. Two dogs run in the park.
8. **The aeroplane** taxis out and takes off to the east about once every 90 seconds when no level has called `plane.land`.

`sky-sound.js` gains one new call, `ambience(time, on)`: a very quiet bed of open air made in the browser. By day it is soft wind and a few bird notes; at dusk the birds thin and a low evening hum comes in; at night there are crickets. It is quieter than any other sound.

## A7. What stunning must look like in each sample view

Take the seven sample pictures again with the same cameras, and add four. Judge each against its own lines. A picture that fails a line is not finished.

1. **`street-9`.** The Sky Tower stands against a deep blue sky with heaped clouds. Along the street there are walkers with faces, a bus, awnings, bunting and long soft shadows. Far down the road the land rises to hazy hills. No flat wall or bare ground fills more than a tenth of the picture.
2. **`hilltop-9`.** The family is near, the telescope and the pennant beside them, the town in the middle with craft in the air, and beyond it fields, far hills in four fading tones, and the far rocket. Three layers are clear at a glance.
3. **`high-12`.** No edge, square or empty sheet can be seen. The town sits in a quilt of fields with hedges, woods, farms and roads running out of the picture. Every building throws a shadow. The hill reads as steps by its rock faces and shadow. The lake glints. Two cloud shadows lie on the land. The eight sites are still clear.
4. **`slant-15`.** Long warm shadows point north-east. The red glass stands out against a land of many greens, and behind the town the ridge, the hills and the cloud layers go back to the horizon.
5. **`down-1730`.** The land is deep blue-green, not olive. The streets are a net of warm light, roofs carry small lights, pads glow, the lake holds a streak of orange, and every craft is a bright point with a halo and a pool of colour beneath it.
6. **`night-20`.** The land is deep blue. Windows, lamps, pads, the tower's beam and the craft make the town the brightest thing in the picture; the lake holds the moon; the fields beyond show a few farm lights; stars show if the sky is in view.
7. **`craft`.** Rotors are blurred, lights glow, and the background has hills and clouds.
8. **New: `lake-9`**, eye (33, 2.4, −27), looking at (48, 1.5, −33), field of view 45. The water shimmers and shows the reeds upside down; boats, ducks and herons are there; the Lakeside Homes stand behind.
9. **New: `south-road-9`**, eye (18, 20, 70), looking at (40, 6, 160), field of view 50. The road to Eco Town and City Streets, with both towns far off and the clock tower among its blocks.
10. **New: `tower-dusk`**, eye (40, 8, 20), looking at (12, 24, −18), field of view 50, at 17:30. The Sky Tower against the violet and orange sky, its beam turning, windows lit, pink-bellied clouds.
11. **New: `hilltop-19`**, the `hilltop-9` camera at 19:00 with thirty craft. This is the last picture of Thirty in the Sky and must be the most beautiful picture in the game: the first stars, the lit town, thirty moving lights with trails.

## The checklist for Part A (one picture for each line)

- [ ] `check.mjs` prints the same answers as before, and the printed grid of squares is unchanged.
- [ ] No sample view shows an edge of the land, a square, or flat ground of one colour over more than a tenth of the picture.
- [ ] Four rings of hills fade by tone in `hilltop-9` and `slant-15`.
- [ ] Eco Town, City Streets with its clock tower, and the far rocket can each be found in one picture.
- [ ] The hill reads as a hill from the street and from above; the ridge goes on beyond the plot.
- [ ] The lake glints, shows the reeds upside down, and carries boats and birds.
- [ ] Five kinds of tree and four shapes of home can be counted in `high-12`; no row of alike trees shows.
- [ ] Clouds are heaped, in three layers, and their shadows lie on the land.
- [ ] The dusk is blue-green and orange with no olive; the night is deep blue with no black-green.
- [ ] From straight above at dusk, the streets, roofs, pads and craft all give light.
- [ ] Two pictures taken 2 seconds apart from the same camera differ in at least eight places (walkers, traffic, flags, clouds, water, craft, turbines, birds).
- [ ] All eleven pictures pass their own lines in A7.
- [ ] The eight sites, three stops, launch circles and dotted line are clear in `high-12`, and nothing is yellow but the clock.
- [ ] The demo page still draws at 30 pictures a second or more on an ordinary computer; say what you measured and where.

---

# Part B. Feel, in every level

Each level's builder applies this list in its own folder, after Part A is in. It adds no step, no word and no press, and changes no rule, number or count. If anything here would make a wait longer than a brief allows, the brief wins.

## B1. The camera

1. Every camera move starts and ends gently (ease in and out), never at a steady speed and never as a cut. Moves take between 1.2 and 2.5 seconds, as the briefs give.
2. A camera that has nothing to do is never dead still: it drifts by half a degree over 9 seconds and back. The drift stops while the child is dragging, painting or steering, so that aiming stays exact.
3. When something important happens at a place, the camera leans towards it: it moves 6 per cent of the way to that place in 0.4 seconds and eases back in 0.8. It never leans while the child is dragging.
4. In Pilot Licence the field of view opens from 60 to 66 at full speed and closes to 56 while braking, and the camera tilts a little into each turn.

## B2. Every click, drag and drop answers at once

1. Within a tenth of a second of any press on a thing in the town, three things happen together: the kit's note plays, the thing swells to 1.15 of its size and settles in 0.18 seconds, and a ring of eight small sparks of the fleet's colour opens from it and fades in 0.4 seconds.
2. A thing that can be clicked brightens and lifts 0.3 units when the pointer rests on it, and the pointer becomes a hand.
3. A thing being dragged tilts into its movement, throws a shadow, and is pulled the last 9 units on to a place it fits, where it lands with a soft knock, a small ring of dust and the note. A thing let go where it does not fit springs back along a curve with a lower, softer note. Nothing ever snaps back in one jump.
4. Buttons in the band sink 2 pixels when pressed. A button that has just appeared pulses twice, and then is quiet.
5. Painted glass in Sky Rules rises with a rising chime, and a line of light runs up its edges. Rubbing out sinks it with a falling one.
6. Numbers that change (walking minutes, counts, the flight's minutes) roll to their new value in 0.3 seconds and swell once.

## B3. The moment of truth

Each test has one moment at which the child learns what their work did. Stage it.

1. **A close call**: time slows to four tenths for 0.8 seconds, the camera leans in, `whoosh()` plays, a white ring opens, and both craft wobble. Then time returns. The slowing is left out wherever it would make a wave or a part longer than the brief allows.
2. **A place disturbed** (the school, the herons, the aeroplane): the camera leans to it, its sound plays, the people or birds react, and a soft red tint pulses once round the edge of the picture.
3. **A good result**: when the last tick is earned, a wave of warm light in the fleet's colour runs outward across the town from the Sky Tower in 1.2 seconds, the people it passes cheer, flags lift, and the ding plays. There is no confetti and no fanfare.
4. **Result rows** arrive one at a time, 0.35 seconds apart. Each picture comes first, then the sentence, then the mark, which draws itself stroke by stroke in 0.3 seconds with its own small sound: a bright note for a tick, a level one for a dash, a low soft one for a cross.
5. **A landing** is always felt: the rotors slow, the shadow closes up under the craft, a ring of dust opens, the pad's lights run once round the rim, and `thud` plays.

## B4. No hard cuts and no blank pages

1. Inside a level, every change of step is a camera move or a cross-fade of 0.4 seconds. The band's words fade, and never flick.
2. The page behind everything is sky blue (`#8fc8f0`), not white, so that a late picture never flashes white.
3. A level shows nothing until its first picture is drawn, and then fades in over 0.4 seconds from the sky blue. In the joined game the town map stays on show, held as a picture, until the level's first picture is ready, and the level's last picture is held until the map is ready, as the City Streets journey does at its hand-over.
4. From the map into a level the map's camera flies towards the level's sign for 1 second as the fade begins, so the child feels they travel there.

## B5. Sound in layers

1. **The air**: `ambience` runs all the time under everything.
2. **The world**: each craft's hum, louder as it nears the camera; the fountain, the school bell on the hour and the windsock in wind, each only near the camera.
3. **The hand**: the notes, knocks and chimes of B2.
4. **The moment**: the sounds of B3.
5. **Music** (in the joined game) drops to six tenths of its loudness for 2 seconds whenever Florence warns of something, and comes back.
6. No two loud sounds start at the same instant; when two would, the second waits a tenth of a second. Nothing is harsh.

## B6. Moments of wonder, level by level

Each is a thing the child sees, not a thing the child must do. None changes a rule, a word, a step or a count.

**The opening.** (1) At the end of the ride the camera rises through a wisp of cloud as it glides to the Depot roof, and the whole town opens beneath it. (2) When a colour is chosen, it runs through the circling drones as a ribbon of light round the Sky Tower. (3) In the race, the drone's shadow can be seen racing up the steps of the hill ahead of the van. (4) When the drone lands, the grandmother's wave sends the hill's pennant streaming and a flock of birds up from the ridge.

**Pilot Licence.** (1) Pale speed lines streak past at full speed, and the town tilts as the drone banks. (2) Above height 28 the drone passes through a cloud wisp: a soft white moment, then the town again. (3) People on Tower Square and the hill wave up when the drone passes high and quietly, and shield their ears when it is low. (4) In the thirty, each drone draws a trail, and the trails knot into a tangle over the town that stays for a moment after they stop.

**Landing Pads.** (1) The model is lit like a model: a warm pool of light on the table, darker towards the rim. (2) A pad set down starts its rim lights, and the walk of its neighbourhood draws itself as a dotted line that the walker then follows. (3) Neighbours who get a short walk jump and wave; the herons, if disturbed, wheel right round the lake. (4) At "Your pads are built" the camera dives into the model, the table's rim falls away, the sky opens, and the model becomes the real town.

**Sky Rules.** (1) The glass sheets of the heights shimmer once when they change, like a breeze over water. (2) Each flight draws its way behind it as a ribbon of light that stays until the wave ends, so the child sees the ways bend round the red glass. (3) A head-on pair passing round each other makes a neat half-turn, like a dance step. (4) When all three rows are ticks, the eight ribbons stay hanging over the town for the last picture, woven round the zones.

**Make Way!** (1) A pale line sweeps round the sky screen from the Sky Tower once in 4 seconds, and each craft brightens as it passes. (2) The path unrolls from the hospital to Old Town as a carpet of light, and craft leave it with their trails curling, like a zip opening ahead of the emergency drone and closing behind it. (3) The emergency drone's blue light pulses on the roofs below it. (4) On the hospital roof at the start, the whole dusk sky of small lights moves behind the nurse.

**Thirty in the Sky.** (1) As the clock runs, the shadows of the whole town swing round, and cloud shadows cross it. (2) In the evening the windows come on one by one and the street lamps light in a wave outward from the tower. (3) The strong wind bends every tree, flag and kite at once and streams the clouds. (4) The last picture, from the Hill Top green at 19:00, is `hilltop-19` of A7: the first stars, the lit town and thirty moving lights with trails.

**Your Rule Book.** (1) The night town turns slowly under stars with the moon on the lake. (2) The rule book opens like a real book, with a soft paper sound, and its lines write themselves in one after another. (3) The seed drone's light grows small against the dark and becomes one more star, and far lights come on at Robot Farm as if in answer.

**The town map.** (1) Each mark the child earned arrives while they look: the pads drop and light, the glass rises, the path unrolls, the fleet multiplies. (2) Cloud shadows drift over the map, and the signs bob gently on their posts. (3) The time of day on the map moves on as the child plays, so the game travels from morning to night.

## The checklist for Part B (one picture, or a pair, for each line)

- [ ] A camera move caught half-way shows a smooth path, and no step change is a cut (a picture taken 0.2 seconds into each change).
- [ ] A press on a thing in the town shows the swell and the ring of sparks (a picture taken 0.1 seconds after a press).
- [ ] A drag shows the tilt, the shadow and the glowing places; a drop shows the dust ring; a wrong drop is caught springing back.
- [ ] A close call is caught with the white ring and the camera's lean.
- [ ] A good result is caught with the wave of light crossing the town.
- [ ] Result rows are caught with the first row whole and the next arriving.
- [ ] A landing is caught with its dust ring and the pad's lights running.
- [ ] The level's first picture fades in from sky blue, and no picture of the play-through is white or blank.
- [ ] Each of the level's moments of wonder is caught in one picture, named in the notes.
- [ ] The play script prints the same four counts as before the upgrade, within the brief's limits.
- [ ] The notes say which sounds were heard by a person and which were not.
