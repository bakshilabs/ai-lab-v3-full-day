# Sky Routes: the direction

Sky Routes is game 3 of the AI Lab, for children aged 8 to 12. This document is the whole direction of the game. The owner decided on 5 December 2026 that one director makes every decision (story, camera, rules, numbers, words) and that builders then build each level from the written direction without making design decisions of their own.

If you are a builder, read this document, then `SHARED-DISTRICT-BRIEF.md`, then the brief of your own level in `levels/<n>-<name>/BRIEF.md`. Read nothing else of the direction. Where a brief does not settle something, do the plainest thing that fits the rest, and write it down in your `NOTES.md` under the heading "Decisions the brief did not cover". Do not improve, extend or reword anything.

## 1. The idea of the hour

The idea the child should leave with is this: a computer can fly thirty drones at once, but people decide the rules it flies by, and people keep watching.

The child never hears the words "autonomy", "constraint" or "oversight". The child plays them. First the child flies one drone by hand and finds that it is hard to watch everything. Then the child decides where drones may land, then draws the rules of the sky, then makes the fleet give way to one urgent flight, and at the end watches thirty vehicles fly by the child's own rules through a whole day. When a rule is missing, something goes wrong in the sky, and the child adds the rule.

## 2. The story and its through-line

The family from Eco Town and City Streets arrives by bus in Sky Routes, a bright town with a hill on one side and a lake on the other. The streets are good now, but some journeys are still slow: the road up Lookout Hill is long, the Lakeside Homes are behind the lake, and the hospital sometimes needs medicine in minutes. The town has bought a fleet of drones and sky taxis, and it needs someone to plan the sky. That someone is the child.

The child is the town's new sky planner and works from the top of the Sky Tower. Florence is the child's partner. She sets up every test, she reports exactly what happened, and she is never wrong. A different machine flies the fleet: **the autopilot**. The autopilot follows the rules it is given exactly, and it does nothing that no rule asks for. It flies the shortest way unless a rule says otherwise. When something goes wrong in the sky, it is because a rule was missing or too loose or too strict, or because a part of a drone broke. Florence never makes the mistake. She notices it and helps the child look at it.

The through-line is a number that grows: one drone flown by hand, then eight drones flown by rules, then twenty-four that must make way, then thirty for a whole day. Florence says this number at the start of each level.

The human story is carried by five people who stand at their places on the town map and whom the child meets in the levels where they matter: the nurse at the hospital, the teacher at the school, the ranger at Heron Lake, the pilot at the airfield and the grandmother at the Hill Homes. Each wants something from the sky. The child's rules are how the child looks after them. None of them has a name; each is called by their job.

## 3. The order of the levels and their length

| Step | Folder | Name on the screen | Minutes | What the child does |
|---|---|---|---|---|
| 0 | `levels/0-opening` | Welcome to Sky Routes | 2 | Rides in, chooses the fleet's colour, sends a drone and a van to the hill |
| 1 | `levels/1-pilot-licence` | Pilot Licence | 6 | Steers one drone by hand with the mouse |
| 2 | `levels/2-landing-pads` | Landing Pads | 7 | Drags three landing pads on to a model of the town |
| 3 | `levels/3-sky-rules` | Sky Rules | 9 | Paints no-fly zones, sets the gap and the heights, sends out eight drones |
| 4 | `levels/4-make-way` | Make Way! | 7 | Sets the width of a clear path for an urgent flight and helps one stray taxi by hand |
| 5 | `levels/5-thirty-in-the-sky` | Thirty in the Sky | 10 | Sets off the morning, the afternoon and the evening of one day for thirty vehicles, and gives the autopilot the rules that turn out to be missing |
| 6 | `levels/6-closing` | Your Rule Book | 3 | Sees the town at night flying by the child's rules, sorts five cards, waves a drone off to Robot Farm |

That is 44 minutes of play. The rest of the hour is the teacher's discussion.

**The game is not one fixed line.** Between the levels the child is on the town map (section 8a), chooses which open level to play, can go back to any level already played, and sees their own choices standing on the town. After the opening, Pilot Licence and Landing Pads are both open, in either order. Sky Rules opens when Landing Pads has been played. Make Way! opens when Sky Rules has been played. Thirty in the Sky opens when the four before it have been played, and Your Rule Book opens after it.

The five mini-games differ on purpose. Do not make them more alike.

| Level | The hand does | The camera | The pace |
|---|---|---|---|
| 1 Pilot Licence | Steers continuously with the pointer | Behind the drone, low, moving fast | Quick, on the edge of the seat |
| 2 Landing Pads | Drags three pieces on to a board | A tilted model of the town on a table, midday | Calm, think and try |
| 3 Sky Rules | Paints squares, moves a slider | Low and slanted from the south-west, with the sky in glass layers | Careful, build then release |
| 4 Make Way! | Stretches a band, then clicks moving craft in time | Straight down, at dusk, like a radar screen | Tense, live |
| 5 Thirty in the Sky | Sets off three parts of a day, chooses rule cards between them | A slow circle round the tower through a whole day | Grand, in three short acts |

## 4. The place: one town for every level

Every level uses the one shared town in `district/`. No level builds a town of its own. `SHARED-DISTRICT-BRIEF.md` gives every square. This section is the summary that every builder needs.

### The scale and the grid

One square is 6 units. East is +x and south is +z. The grid is 28 columns (0 to 27, west to east) by 22 rows (0 to 21, north to south). The middle of the square in column `c` and row `r` is at x = (c − 14) × 6 and z = (r − 11) × 6. A person is 2 units tall, a floor is 3 units, a road lane is 3 units wide.

The plot is the oval from the world map. A square is in the plot when ((c + 0.5 − 14) ÷ 14)² + ((r + 0.5 − 11) ÷ 10.5)² is less than 1. Rows 0 and 21 are empty.

The sky is also divided into **cells** of two squares by two squares (12 units), which levels 3, 4 and 5 use for no-fly zones and for finding ways round them. Cell (i, j) holds columns 2i and 2i + 1 and rows 2j − 1 and 2j, with i from 0 to 13 and j from 1 to 10. Its middle is at x = 12i − 81 and z = 12j − 69.

### The named places

Every position is the middle of the place in units. Heights are the tops.

| Name in the code | What it is | Squares (columns, rows) | Middle (x, z) | Height |
|---|---|---|---|---|
| `skyTower` | The Sky Tower, with the control room and a digital clock | column 16, row 8 | (12, −18) | 36; clock at 26; control room floor at 30 |
| `towerSquare` | The paved square round the tower | columns 14 to 16, rows 7 to 9 | (6, −18) | 0 |
| `busStop` | The stop on Tower Road beside the square | column 17, row 9 | (16.5, −12) | 0 |
| `glassTowers` | Three tall glass office towers | columns 12 to 13, rows 7 to 8 | (−9, −21) | 22, 28 and 25 |
| `depot` | The Drone Depot, a low hangar with launch circles on its roof | columns 20 to 21, rows 9 to 10 | (39, −9) | roof 5 |
| `marketRow` | Shops along Long Street, with the Market Hall | columns 18 to 21, row 12 | (33, 6) | 5; hall 6 |
| `hospital` | The hospital, with a landing pad on its roof | columns 4 to 5, rows 9 to 10 | (−57, −9) | 15 |
| `hill` | Lookout Hill, in three steps | columns 2 to 7, rows 4 to 6 | (−57, −36) | 3, 6 and 9 |
| `hillTop` | The green on top of the hill | columns 4 to 5, rows 5 to 6 | (−57, −33) | 9 |
| `hillHomes` | Eight homes on the two lower steps | columns 2, 3, 6 and 7, rows 4 to 6 | (−57, −36) | roofs 4 above their step |
| `school` | The school (row 13) and its playground (row 14) | columns 8 to 9, rows 13 to 14 | (−33, 15) | 7; bell tower 11 |
| `park` | Kite Park | columns 11 to 15, rows 13 to 15 | (−6, 18) | 0 |
| `westHomes` | Homes round a green | columns 2 to 7, rows 15 to 16 | (−57, 27) | 5 |
| `lake` | Heron Lake, with a reed island | columns 20 to 23, rows 5 to 6 | (45, −33) | 0 |
| `lakesideHomes` | Homes behind the lake, round a green | columns 18 to 23, rows 3 to 4 | (39, −45) | 5 |
| `meadow` | The open meadow under the aeroplanes' way in | columns 18 to 23, rows 13 to 14 | (39, 15) | 0 |
| `airfield` | A short runway (row 13) and a hangar (row 14) | columns 24 to 27, rows 13 to 14 | (69, 15) | hangar 6 |
| `oldTown` | Homes round a green | columns 20 to 24, rows 15 to 16 | (48, 27) | 5 |
| `fireStation` | The fire station | columns 18 to 19, rows 15 to 16 | (27, 27) | 6 |
| `northFields` | Fields with three wind turbines | columns 8 to 16, rows 1 to 5 | (−12, −48) | turbines 22 |

The streets are Tower Road (column 17, rows 1 to 20), Long Street (row 11, columns 0 to 27), West Road (column 3, rows 11 to 16), Lake Street (row 7, columns 17 to 24), Shore Lane (column 24, rows 4 to 7), Hill Road (column 8, rows 4 to 10), School Lane (column 10, rows 12 to 14) and Festival Road (row 17, columns 17 to 21). The crossroads of Tower Road and Long Street is at (18, 0).

The town is laid out so that the three things the sky must look after lie between the Depot and the places drones go: the school lies under the straight line from the Depot to the West Homes, Heron Lake lies under the line to the Lakeside Homes, and the aeroplanes' way in over the meadow lies under the line to Old Town. That is why a drone with no rules flies over all three. Do not move anything.

### The fixed points of the sky

| Name in the code | Where | Position (x, y, z) |
|---|---|---|
| `launch` | The middle launch circle on the Depot roof | (39, 5, −9) |
| `hospitalPad` | The pad on the hospital roof | (−57, 15, −9) |
| `stops.west` | The sky taxi stop on the West Homes green | (−60, 0, 27) |
| `stops.lakeside` | The sky taxi stop on the Lakeside green | (36, 0, −45) |
| `stops.oldTown` | The sky taxi stop on the Old Town green | (36, 0, 27) |

The eight places where a landing pad can go (level 2) are these. Later levels need them too.

| Number | Name on the screen | Position (x, y, z) | Cell |
|---|---|---|---|
| 1 | Hill Top green | (−57, 9, −33) | (2, 3) |
| 2 | School roof | (−33, 7, 12) | (4, 7) |
| 3 | West Homes green | (−54, 0, 27) | (2, 8) |
| 4 | The meadow | (39, 0, 15) | (10, 7) |
| 5 | Lake jetty | (39, 0.5, −33) | (10, 3) |
| 6 | Lakeside green | (42, 0, −45) | (10, 2) |
| 7 | Market Hall roof | (39, 6, 6) | (10, 6) |
| 8 | Old Town lane | (54, 0, 27) | (11, 8) |

The three areas the sky must look after are these cells: the school is cell (4, 7); Heron Lake is cells (10, 3) and (11, 3); the aeroplanes' way in is cells (10, 7) and (11, 7). The cells that are always closed to drones are the Sky Tower (8, 4), the Glass Towers (6, 4) and the runway (12, 7) and (13, 7).

Drones fly at three heights and no others: **low** is 18 units, **middle** is 22 units and **high** is 26 units. All three clear every building except the Sky Tower and the Glass Towers.

## 5. The look

The look continues the block style of the start page island and of City Streets: big plain blocks, few colours, stepped roofs, soft shadows, haze, glow. The classrooms have fast computers, so do not hold the look back. Sky Routes must look different from Eco Town (green) and City Streets (sand turning green): it is a white and sky-blue town with orange accents under a big clear sky, and most of every picture is air.

### The colours

| Thing | Colour |
|---|---|
| Sky, top, middle, horizon (day) | `#2f86d8`, `#8fc8f0`, `#eaf6ff` |
| Block clouds | `#ffffff`, at heights 70 to 90, eight of them, drifting east at 0.4 units a second |
| Haze (day) | `#dcefff`; strength 0.0022 for a camera among the people and 0.0006 for a camera high up |
| Sun (day) | `#fff3d6`, power 3.2; fill light power 1.4; glow 0.45 |
| Grass | `#8fcf6a` and `#7cc05a` in alternate squares; meadow `#a9d977` |
| Paving | `#e6dccb`; road `#5b5d68` with lines `#f4f1e6` |
| Water | `#4fb0e6`, deeper `#3a98d4`; reeds `#6fa84f` |
| Walls | white `#f6f3ea`, pale grey `#dfe3e8`, warm `#f3e2c4` |
| Roofs | sky blue `#5aa9e6`, orange `#ff8a2a`, teal `#2bb3a3`, slate `#6d7684` |
| Glass | `#9fd8ee` |
| Sky Tower | shaft `#f6f3ea`, band `#ff8a2a`, control room glass `#7fd0e8`, clock figures `#ffd23f` on `#1f2a44` |
| Depot | walls `#dfe3e8`, roof `#3b4a66`, launch circles white `#f4f1e6` |
| Hospital | white `#f6f3ea`, cross `#e5484d` |
| School | walls `#e9a66b`, roof `#c9573f` |
| Hill | steps `#8fcf6a`, `#9ad674`, `#a6dd80`; rock faces `#c9b79a` |
| No-fly zone | `#e5484d` glass at 0.28, with diagonal stripes, and a solid `#e5484d` rim 0.3 units wide on the ground |
| Things to click | the kit's yellow, and only the kit's yellow. Nothing else in the game is yellow except the clock figures |

### The time of day

| Level | Clock | Light |
|---|---|---|
| Opening | 9:00 | The day look above, sun from the south-east, long soft shadows |
| Pilot Licence | 10:00 | The day look, sun higher |
| Landing Pads | 12:00 | Sun nearly overhead, short shadows, the high haze |
| Sky Rules | 15:00 | Sun from the south-west, colour `#ffe9c0`, slightly warmer |
| Make Way! | 17:30 | Dusk: sky `#3a3f8f`, `#c7709a`, `#ffb36b`; sun `#ffb36b` at power 1.6; `night` 0.6, so windows, lamps and every drone light glow |
| Thirty in the Sky | 8:00 to 19:00 | The light moves through the day: the day look until 16:00, then it turns evenly towards the dusk look by 19:00 |
| Closing | 20:00 | Night: sky `#141a3c`, `#2b3470`, `#5a4f8a`; `night` 1; glow 0.8 |

The clock on the Sky Tower is digital, shows the time as figures on all four sides, and is set by each level.

### The drones and other things that fly

`district/craft.js` makes all of them. No level draws its own.

- **The delivery drone** has a white body (`#fbfbf6`) 1.4 wide, 0.5 high and 1.4 long, four dark arms (`#3b4a66`) to four rotors of radius 0.6, a stripe of the fleet's colour along its top, and a parcel box of 0.8 (`#c9a36b`) under it. Its nose light is green (`#3ddc84`) and its tail light is red (`#ff4d4d`); both glow. Rotors are white discs at 0.35 that spin.
- **The sky taxi** is a white pod 2.4 long, 1.6 wide and 1.4 high with a glass front, four rotors on booms 4 units across, a stripe of the fleet's colour, and one passenger with a face inside.
- **The emergency drone** is a delivery drone 1.3 times as big, white with a red cross box (`#e5484d`) and a blue light (`#3d7bff`) that flashes twice a second. It never takes the fleet's colour.
- **The aeroplane** is a small white propeller aeroplane 8 long and 9 across with a blue stripe.
- **The herons** are white-grey birds of four blocks, 1.2 across, whose wings flap.
- Everything that flies has a soft dark disc on the ground straight below it, so that its height can be read.
- `craft.js` takes a size. In a view from among the people the size is 1. In a view from high up (levels 2 to 5 and the closing) drones and taxis are drawn at 2.5 times their size so that they can be read.
- A drone tilts 12 degrees into the way it is going and bobs 0.15 units. It turns smoothly, never in a jump. It lands by coming straight down the last 6 units at 2 units a second.
- The fleet's colour is the child's choice in the opening: orange `#ff8a2a`, teal `#19b5a5`, pink `#f0509b` or purple `#8a63e6`. It is on every drone and taxi, on the rim of every pad the child places, and on the child's rule book.

### People

People come from the kit (`fig`, `FAMILY`, `familyGroup`). The family is the same three people as in every game. The five people of the story are: the nurse (white coat, teal trousers), the teacher (orange cardigan), the ranger (green jacket and hat), the pilot (dark blue jacket and cap) and the grandmother (lilac cardigan, grey hair). The Depot crew wear orange vests. `craft.js` gives each by name so that they look the same in every level. People have faces and are doing something in every picture in which they can be seen.

## 6. The furniture of the screen

Every level uses the level kit in `docs/redesign/concepts/level-kit/` and never changes it: the page, the pills along the top, Florence's band under the picture, buttons, meters, result rows with the evidence before the mark, signs that follow a place in the picture, the yellow marks, the lighting effects and the three recorded sounds. The levels do not use the kit's fixed order of steps (`flow.js`); each level runs its own steps, as the City Streets parts do. `docs/redesign/concepts/city-streets/morning-rush/` is the example to read for how a level with its own steps uses the kit, how it sends its messages to the joined game and how it offers trying again.

- The pill at the top left says `3 Sky Routes` and the level's name.
- A level never opens with a screen that only has words and a button to start. Its first screen already has the thing the child acts on, live, and Florence's first words sit beside it.
- Florence, one short instruction and the level's controls sit in the paper band under the picture. Nothing covers the action.
- The label that says the words are placeholders is part of the page and always stays.
- The smallest text anywhere is 14 pixels. A word is never shortened to fit: make the button, sign or card larger, or let the words wrap.
- Everything fits, with no scrolling and nothing cut, at 1280 by 720, at 1280 by 680 (which is what a level gets inside the joined game, under its bar) and at 1024 by 768.
- Mouse only. Things to click are big (at least 56 pixels) and yellow. Dragging always has a click-then-click way as well.
- A result is a sentence about what happened, with a small picture or count before it, and only then a mark. The marks are a tick, a dash and a cross, so they differ in shape as well as colour. Results count things ("3 of 8 drones"), never percentages.
- There is no score, money, star, timer that can be failed, or way to lose. The child can always go on.

## 7. The record

A level reads the child's earlier work from `localStorage` under the name `skyroutes.v1` and writes its own field. If the record or a field is missing or malformed, the level uses the ready-made value below and still plays by itself. Read and write inside small `try` blocks. A level writes only its own field and leaves the others as they are. A level that is played again replaces its own field. Where Thirty in the Sky has been played, the town map and the closing use its copies (`fleet.rules`, `fleet.way`, `fleet.pads`) in place of `rules`, `way.path` and `pads`.

| Field | Written by | Shape | Ready-made value |
|---|---|---|---|
| `colour` | Opening | one of `'orange'`, `'teal'`, `'pink'`, `'purple'` | `'orange'` |
| `licence` | Pilot Licence | `{ flights, closeCalls, lowOverPeople, landing, path }`: the number of flights flown, then the counts and the landing (`'gentle'` or `'bumpy'`) of the flight on show when the child went on, and `path`, up to 60 points `[x, y, z]` of that flight, whole numbers | `{ flights: 1, closeCalls: 1, lowOverPeople: 0, landing: 'gentle', path: [] }` |
| `pads` | Landing Pads | three different site numbers from 1 to 8, in the order placed | `[1, 3, 6]` |
| `rules` | Sky Rules | `{ painted, zones, extra, gap, heights }`: `painted` is the list of painted cells `[i, j]`; `zones` is `{ school, lake, planes }`, each true when every cell of that area is painted; `extra` is the number of painted cells outside the three areas; `gap` is 1, 5 or 20; `heights` is 1 or 2 | `{ painted: [[4,7],[10,3],[11,3],[10,7],[11,7]], zones: { school: true, lake: true, planes: true }, extra: 0, gap: 5, heights: 2 }` |
| `way` | Make Way! | `{ path, minutes, delayed, byHand }`: `path` is `'none'`, `'narrow'`, `'wide'` or `'whole'`; the minutes the urgent flight took; how many others waited; whether the child helped the stray taxi | `{ path: 'wide', minutes: 6, delayed: 7, byHand: true }` |
| `fleet` | Thirty in the Sky | `{ rush, wind, pad, sensor, runs, first, last, rules, way, pads }`: `rush` is `'none'`, `'all'`, `'one'` or `'groups'`; `wind` is `'none'`, `'fly'`, `'land'` or `'slow'`; `pad` is `'none'`, `'wait'`, `'next'` or `'depot'`; `sensor` is `'none'`, `'fly'`, `'land'` or `'hover'`; `runs` is how many parts of the day were run in all; `first` and `last` are `{ close, finished, late, noisy }` for the first whole day and for the day on show at the end; `rules`, `way` and `pads` are this level's own copies of the earlier rules as the child left them here (`rules` as `{ zones, extra, gap, heights }`, `way` as one of the four path names, `pads` as three site numbers) | `{ rush: 'groups', wind: 'slow', pad: 'next', sensor: 'land', runs: 6, first: { close: 8, finished: 30, late: 3, noisy: 3 }, last: { close: 0, finished: 30, late: 0, noisy: 0 }, rules: { zones: { school: true, lake: true, planes: true }, extra: 0, gap: 5, heights: 2 }, way: 'wide', pads: [1, 3, 6] }` |
| `whoDecides` | Closing | five entries, each `'people'` or `'autopilot'` | not read by anything |
| `done` | Closing | `true` | not read by anything in this game |

How each choice leaves a mark that later levels show:

- **`colour`** is on every drone and taxi from Pilot Licence onwards, on the rims of the child's pads, on the trails in Make Way! and on the rule book in the closing.
- **`licence.path`** is drawn again in the closing as a thin line over the town, labelled as the child's first flight.
- **`pads`** stand in the town in every later level as built landing pads with a rim of the fleet's colour and small landing lights, and every delivery in levels 3, 4 and 5 flies to them. A pad on the school roof, on the meadow or on the lake jetty has a lasting cost: its cell cannot be made a no-fly zone in level 3, so that area cannot be fully looked after, and level 5 shows the trouble that follows.
- **`rules`** stand in the sky in levels 4 and 5 and in the closing as faint red glass over the painted cells, and decide how the fleet flies: the gap, and one height or two.
- **`way.path`** is the path that the fleet clears for the urgent flight in the evening of level 5.
- **`fleet`** fills the rule book of the closing.
- **All of them stand on the town map** between the levels (section 8a), so the child sees the town fill with their own work.

## 8. The opening and the closing

The game opens with continuity, as City Streets does, but it starts with play. The opening reuses the journey engine in `docs/redesign/concepts/city-streets/journey/` with a new route file of its own. The child sees the world map with Eco Town and City Streets finished and presses one button; the whole journey after that press takes 12 seconds, not 20, and shows only the last stretch of road into Sky Routes, with drones passing overhead. The bus stops at the foot of the Sky Tower at 9:00, and within the first minute the child is choosing the fleet's colour with their own hand and sending a drone and a van to race up the hill. The opening then ends on the town map. It has no tour of places and no list to click through; the five people are met in the levels and on the map.

The game closes at night. The final challenge of the briefs is level 5 itself: keep about thirty vehicles flying safely when the child can no longer steer them one by one. The closing shows its result as the town at night flying by the child's rules, puts the child's rules on one page as a rule book, and shows the first day and the last day of level 5 side by side. It then asks the teacher's question in large words for the class discussion: "Which rules did you give the autopilot, and what happened when a rule was missing?" The Sky Routes brief has no quiz, so there is none. In its place the child sorts five cards into "People decide" and "The autopilot decides", which is what the brief says the teacher should be able to see, and Florence answers each kindly whatever the child chose. Three jobs are named. The last picture hands on to game 4: a drone of the child's colour carries a box of seeds west towards Robot Farm, where the farm robots need to learn what a ripe tomato looks like. Nothing in the record is needed by game 4 yet; `colour` and `done` are there for it to read later.

## 8a. The town map between the levels

The joined game's home is not a start screen with a line of squares. It is the town itself, seen from above as a map, and `game/BRIEF.md` gives it in full. Each level has a large sign standing at its own place in the town: Pilot Licence on the Depot roof, Landing Pads on the Hill Top green, Sky Rules at the Sky Tower, Make Way! on the hospital roof, Thirty in the Sky above the Sky Tower, and Your Rule Book on Tower Square. The child clicks a sign that is open to play that level, and comes back to the map when it ends. A level that has been played can be opened again at any time.

The map is built from the record, so it shows the child's own choices and nobody else's: drones of the child's colour, the line of the child's first flight, the child's three pads, the child's no-fly zones, the child's clear path, and after Thirty in the Sky the full fleet flying by the child's rules. Each time the child comes back from a level, what that level added appears on the map while the child looks on.

## 8b. Ten lessons from Eco Town and City Streets that every level must meet

The owner asked on 5 December 2026 for the lessons in `docs/redesign/LESSONS-dynamic-and-linear.md` to be applied to Sky Routes. Every brief is written to meet them, and every builder's play script must count the ones that can be counted.

1. A level has six or fewer presses that only move the story on. A press that causes something to happen in the town is not one of these.
2. On the first run there is no stretch longer than 12 seconds in which the child has nothing to do. Tests are split into short pieces that the child sets off, or the child has something real to do while a test runs.
3. No tap only moves the story on while pretending to be play. Every tap on the town is a decision or causes something that can be seen.
4. Each of the five mini-games has a hands-on activity with at least five real decisions made on the place itself.
5. What the child made is then tested in the town.
6. What the child chose changes what happens.
7. The child can try again without limit, earlier tries stay on show, and repeats play at twice the speed.
8. The child chooses the order where the story allows, and can come back to any level, from the town map.
9. The child's choices are kept in the record and stand on the town map and in later levels.
10. Each level differs from the others in place, camera and activity, and the game starts with play: the child's first action in any level comes within 30 seconds of its opening.

To let the play script count, every level keeps four numbers on `window.sky.counts`: `moveOn` (presses that only moved the story on), `decisions` (real decisions made on the place), `longestWait` (the longest stretch, in seconds at normal speed, in which no control on the page could be used), and `firstAction` (seconds from the level opening to the first moment a control could be used). Each brief says which presses count as moving on and which acts count as decisions. `play.mjs` prints the four numbers at the end, and a level is not finished until they are within the limits in its brief.

## 9. Sound and music

- The kit's three recorded sounds are used as everywhere: the note for a press or a placement (higher for each further piece placed), the ding for a good result, and the short tune at the end of a level.
- `district/sky-sound.js` gives the sounds of the sky, made in the browser with no sound files: `hum(craft)`, a soft two-note hum that follows a drone and grows with nearness; `whoosh()`, when something passes close; `alert()`, two rising notes when Florence warns of something; `thud(soft)`, a landing; `flap()`, birds going up; `bell()`, the school bell; and `wind(on)`. Sounds start only after the child's first press, as browsers require. No sound is ever harsh or frightening, and the emergency drone has no siren, only its light and a gentle double note.
- Music belongs to the joined game, not to the levels. The joined game reuses the music module and the pieces already in `docs/redesign/concepts/game/` (`music.js` and `music/`), which the owner chose for Eco Town: one of the lighter pieces for steps 0 to 3 and 6, and the calmest piece, quieter, for steps 4 and 5. It adds no new music files. The owner has not chosen music for Sky Routes, and the notes of the joined game must say so.

## 10. The technical frame

- Everything is under `docs/redesign/concepts/sky-routes/`. The shared town is in `district/`. Each level is built in the folder that holds its brief. The joined game is in `game/`.
- A level has `index.html`, its own script files, `play.mjs`, `pictures/` and `NOTES.md`. Its page loads `../../../../ui/tokens.css`, `../../../level-kit/kit.css` and its script as a module. Its scripts import the kit from `../../../level-kit/` and the town from `../../district/`.
- three.js is loaded the way the kit loads it. Add no other library and no build step.
- Every level honours these parts of its address: `?speed=N` plays everything that takes time N times as fast; `?at=<name>` opens a later step directly, for checking only, with the names the brief lists; `?fx=on` and `?plain` are the kit's own.
- Every level tells the page that holds it when it ends. When the level is held in a frame and its address has `?next=<words>`, its last screen gets one yellow button with those words, and "Play again" is not shown. The level sends `{ skyRoutes: 'end', part: '<folder name>' }` with `postMessage` when its last screen shows, and `{ skyRoutes: 'next', part: '<folder name>' }` when that button is pressed. Opened by itself, the last screen has "Play again".
- Every level puts `window.sky` on its page for the play script, with at least `step` (the name of the step on show), `record()` (the record as text), `counts` (section 8b) and whatever the brief lists.
- **Trying again is part of every level that runs a test.** After a result the child has one clear button to change something and run it again, as often as the child likes. Earlier tries stay listed under the result as buttons ("First try", "Second try" and so on) and can be shown again without running. A repeat plays at twice the speed, and Florence says so. What is on show when the child goes on is what is kept in the record. The list never shows a button that is cut: when there are more tries than fit in one row, two buttons "Earlier" and "More" turn to the other whole rows.
- Each level's `play.mjs` plays the level from start to finish with the pre-installed Playwright Chromium (software WebGL, the launch flags of `docs/redesign/concepts/city-streets/district/shoot.mjs`), takes the sample path its brief gives, saves a numbered 1280 by 720 picture of every step into `pictures/play/`, prints one line for each picture and every page error, and starts and stops its own server on its own port. `node play.mjs --again` also takes the try-again path and saves into `pictures/play-again/`. `node play.mjs --size 1024x768` and `--size 1280x680` change the size. `node play.mjs --at "<name>::<address part>::<wait in ms>"` saves single pictures into `pictures/check/`. Do not install Playwright. The server serves `docs/redesign`.
- The ports are: the district 8820, the opening 8821, Pilot Licence 8822, Landing Pads 8823, Sky Rules 8824, Make Way! 8825, Thirty in the Sky 8826, the closing 8827 and the joined game 8828.
- The recording machine draws in software, at about one picture a second. Work out every timing from the clock and never from the number of pictures drawn. Run one recording at a time.
- **The joined game** in `game/` has its own brief, `game/BRIEF.md`. It holds each level in a frame exactly as it is, opens every level with `?next=Back to the town map`, listens for the `skyRoutes` messages, keeps its own list of finished steps under `skyroutes.game.v1`, and has `?step=N` to open step N directly with the ready-made record of the steps before it. It is built last, after every level has been played through.
- A builder works in this order: read; build; check with short runs and no more than five pictures at full size; write `play.mjs`; write `NOTES.md` (what the level is, how to run it, what is still weak, what was not checked, decisions the brief did not cover); then stop and hand over, saying the exact command and what should be checked. A helper runs the full play-through and makes a contact sheet. The main session decides what happens next.

## 11. What a builder must not do

1. Do not make a design decision. Do not change a camera, a rule, a number, an order of steps, a colour or a place. If something cannot be built as written, build the nearest thing and say so in `NOTES.md`.
2. Do not invent, reword, shorten or correct any word a child reads. Every word is given in the briefs, and every word is a placeholder. If a sentence does not fit, make its space larger.
3. Do not make Florence wrong, unsure or incomplete, and do not let her say how sure she is. She never says which choice is best before the child has tried. The autopilot, a drone or a part of a drone is what goes wrong.
4. Do not add money, a budget, coins, stars, points, a score, a grade, a countdown that can be failed, a "game over" or a quiz. Do not add a step that asks the child to predict, to check Florence or to reflect.
5. Do not add keyboard controls, typing or touch gestures. The mouse is the only control.
6. Do not show a clock with hands. Every clock shows figures.
7. Do not use percentages, the words "solution", "lens" or "smoke", or the words "autonomous", "constraint", "oversight", "priority", "corridor", "altitude", "separation" or "infrastructure" on the screen.
8. Do not show anything frightening or unsafe to copy: no crash, no fall, nothing broken, nobody hurt, no fire. A drone that comes too close wobbles and flashes; a bumpy landing bounces. The person who needs medicine is unwell, not in danger.
9. Do not build a town, a drone or a person of your own. Use `district/` and the kit. Do not change the kit, the district (unless you are its builder), another level's folder, the City Streets files, anything under `games/`, `docs/redesign/ui/` or `docs/redesign/animation/`.
10. Do not make the level easier to finish by removing the way to try again, and do not hide earlier tries.
11. Do not use yellow for anything that cannot be clicked, except the figures of the clock.
12. Do not let anything cover the thing the child acts on. Do not put a sign over a drone, a pad, a zone or a face.
13. Do not call any outside service, add a library, install anything, commit, push, publish or deploy. Put no model names in any file.
14. Do not hold back the look for slow computers.
