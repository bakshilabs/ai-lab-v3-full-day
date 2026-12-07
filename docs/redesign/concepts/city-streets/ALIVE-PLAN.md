# City Streets: everything a child sees responds

This is the plan for one repair to City Streets. The owner played the game and said on 7 December 2026: "In every scene, everything you see, should have some micro animation or interactivity, and sound, on mouse over or click, even if it is not a button. Otherwise it feels broken."

The plan was written by the design director from the code and from the existing contact sheets. A builder builds exactly what is written here and makes no design decisions. Where the plan does not settle something, the builder asks and does not guess. No word that a child reads is changed or added by this work.

Throughout this plan a "toy" is a thing that is only alive, and a "task target" is a thing the child must click to play the game.

## 1. The idea in one paragraph

Every thing in the picture is a toy unless it is a task target. When the pointer rests on a toy, the toy gives a very small movement and a very quiet sound. When the child clicks it, it gives a slightly larger movement and its own sound. The movement is over in about half a second, the toy is back exactly where it was, and nothing in the game has changed. A place with no thing in it (road, floor, sky, the paper band) still answers a click with a small ring and a soft tap, so no click anywhere is met with silence. Task targets are untouched by this work: they keep their yellow, their hand cursor and their own behaviour, and they always win when a toy and a task target are under the pointer together.

## 2. The rule that keeps toys from looking like buttons

The owner's other rule of the same day is that a yellow fill means "you can click this to play" and nothing else is yellow. Toys therefore differ from task targets in six ways, and the builder must keep all six.

1. **Cursor.** The hand cursor appears only over task targets and real buttons, as it does now. Over a toy the cursor stays the ordinary arrow.
2. **No highlight.** A toy never gets an outline, a glow, a frame, a change of colour or a shadow that looks pressed. It answers only by moving itself. No effect that this work adds is yellow: the small extra pieces (a glint in a window, a ring on the ground, a puff in the sky) are white, cream-white or pale blue.
3. **Direction of movement.** A button goes down when it is pressed. A toy never goes down like a button: it hops up, wobbles sideways, sways, shakes or swings.
4. **Strength.** A toy's movement is small and short (the figures are in section 4) and it always ends where it began. It never opens a panel, shows a label, moves the camera, changes a count, changes a light that the game uses as evidence, or writes to the record.
5. **Florence stays silent.** Florence's words in the band never change because of a toy. She gives no comment, no hint and no praise for playing with toys. She has her own small reaction when she herself is clicked (section 4), and it has no words.
6. **The task stays clear.** A toy never hides, covers or delays the task. The step title, Florence's words, the tray and the yellow targets stay exactly as they were while a toy reacts.

**When a task is waiting and the child clicks toys instead.** The toy reacts as usual. If the child clicks toys three times within eight seconds without clicking a task target or a button, the things that can move the game on give one wordless nod: every enabled yellow button in the band (`.btn.sun` that is not disabled) and every tappable sign in the picture (`.plate.tap`) bounces once for 0.6 seconds (a CSS class `alive-look` that the module adds and removes). The yellow places in the 3D picture already pulse by themselves, so they need nothing more. The nod happens at most once every twelve seconds. Nothing is said and nothing is counted.

**Where toys stay still on purpose.** In the Shuttle Test, while the shuttle is driving a test or working through a practice set, the shuttle, the flags, the safety bar, the cones, the dummy, the cut-outs and the sprinklers give no reaction at all. The child is watching what a machine does, and any extra movement there would be false evidence. Everything else in the hall still responds during a drive. This is the only exception, and it is listed for the owner in section 9.

**Evidence lights never change.** A toy reaction never changes the colour of a traffic light, a crossing beacon, the walking-figure sign, the lamp on the signal box, the row of waiting lamps, the screen on the front of the shuttle, the time on any clock, or a face that shows whether someone is glad or sad. Those things show the state of the game. They may shake or sway, but they keep showing what they showed.

**Touch.** A tablet has no hover. A tap on a toy gives the click reaction. Nothing depends on hover: every toy has a click reaction, and the ground and the sky answer only to a click or a tap in any case.

## 3. The inventory, scene by scene

For each scene this section says what a child can see and which kind of toy each thing is. The kinds are defined in section 4. A thing that is a task target at one moment and not at another is a toy only while it is not a task target; the module settles this by itself (section 6), so the lists below do not repeat it.

Three groups of things are in every scene, and they are handled once for all scenes.

- **The shared district**, wherever a scene is outdoors: the tall blocks, the offices, the hospital, the school, the shuttle depot, the river homes, the far homes and the small homes of Eco Town across the river (all `building`); the fourteen shops with their awnings (`shop`); the clock tower (`clock`); street trees, park trees, river-bank trees, the hedge, the planters and green roofs (`tree`; a green roof belongs to its building); the street lamps (`lamp`); the four traffic lights (`signal`); the noticeboard and the posts of the bus stop markers (`sign`); the bell on the school roof (`bell`); the bridge, the bandstand, the park gate and the far hills (`structure`); the two charging posts of the depot (`furniture`); the river and the pond (`water`); roads, pavements, the square, lawns, the hospital's rise and the white bars of the crossings (`ground`); and the sky (`sky`).
- **The page around the picture**: the place chip, the step title and the placeholder label at the top, every sign that floats over the picture (`.plate`), and name tags (all `label`); cards, result boards, counters, meters, small pictures of earlier tries, Florence's speech box and corner clocks (all `panel`); Florence herself (`florence`); and the plain paper of the band, which answers with the tap ring.
- **The family**, wherever they appear (`family`).

### The start screen of the joined game (`game/game.js`)

Cross Street as car town at 8:00, seen from the pavement. The child sees the shared district, four lanes of waiting cars and vans (`car`), the family on the pavement (`family`), the title panel and the seven squares of the parts (`panel`), Florence, and the Start button, which is a real button. The dark bar that sits above every part belongs to this page too: its title, its "Part 3 of 7" words and its seven squares are `label` and `panel`; its "Back to the start screen" button is a real button.

### The journey (`journey/`)

1. **The world map.** The twelve towns as blocks from high above. Each town's landmark is a toy: the control tower, landing pad and two drones of Sky Routes, the barn, silo and crop rows of Robot Farm, the trees and hide of Wildlife Detective, the turbines and solar field of Power City, the big top, the domed workshop, Florence's house with its present, the cranes and containers, the red station, the rocket and its tower (all `structure`, except turbines, which are `turbine`, and tree clumps, which are `tree`). Eco Town has homes (`building`), trees (`tree`) and wind turbines (`turbine`). The land and the roads are `ground`, and the rivers and the sea are `water`. The town signs are `label`. The family stands on the map as a large game piece (`family`).
2. **The bus stop on Eco Town's green.** The shelter, its seat and its sign post, benches, flower boxes, the rail of the river walk and the two market stalls with their boxes of fruit (`furniture`); the bandstand (`structure`) with its small band (`person`); Eco Town's lamps with solar tiles (`lamp`); neighbours who wave, the two children with a kite and the people outside the café (`person`); the kite (`sign`, because it swings); the person on a bicycle (`bicycle`); homes, balconies and the café (`building`; the café's awning makes it a `shop`); large trees and front gardens (`tree`); the green bus (`bus`); the family (`family`); the river (`water`).
3. **The ride and the bridge.** The same things pass by, and then the shared district at car town with the queue of cars on Cross Street (`car`).
4. **Arrival.** The first picture of the opening, described next.

### Part 1, the opening (`opening-and-recap/opening.js`, `common.js`)

1. **The view from the bridge and the drive in.** The shared district; the queues in four lanes (`car`); the parked cars and vans at the kerbs (`car`); the family's open-top bus with other riders on its top deck (`bus`, with the riders as `person` and the family as `family`); people on the pavements (`person`); the "Red light for everyone" sign over the crossroads (`label`).
2. **The bus is stuck and the child looks around.** The direction board over the street (`sign`; its six yellow markers are task targets while the child may choose a place).
3. **The six places.** At the shops, a stopped van (`car`), the shopkeeper and the boxes (`person`, `furniture`). At the school, the bell tower (`bell`), children at the gate (`person`) and passing cars (`car`). At the hospital, the ambulance in the queue (`car`, with its own two-note sound). At the offices, hurrying people (`person`) and the queue (`car`). At the park, the gate, the pond and the busy road. At the far homes, a family getting into its car (`person`, `car`).
4. **The Goal frame and the three tests.** The signal box with its Goal frame and its rack of three cards (`sign`; the frame and the cards are task targets while they can be used, and the lamp on top is an evidence light); the people who wait at the zebra crossing (`person`); the walking-figure sign on the corner (`signal`); the counters in the band and the three result cards (`panel`; a result card with a button on it keeps its button).

### Part 2, Traffic Detective (`traffic-detective/part.js`, `things.js`)

1. **The noticeboard and the five people.** The large noticeboard with the plan on it (`sign`); the five people in front of it (`person`; each is a task target while it stands on a yellow place); the name signs over them (`label`); the pins on the board once they are in (they move with the board); the clock chip at the top right (`panel`, with the clock's small blink).
2. **The driver's journey.** The driver's open car (`car`, with the driver as `person`), the queue of dull cars and vans (`car`), the bus in the queue (`bus`).
3. **The walk to school.** The island in the crossing and the two posts with a button and a red or green figure (`signal`), the family's child and a grown-up (`family`).
4. **The nurse's journey.** The nurse (`person`), the far homes, the narrow pavement, and the two signposts that say how far the stop is (`sign`).
5. **The bus.** The bright bus whose side lifts away (`bus`), its twenty passengers in two rows (`person`), the bus stop outside the shops with its sign (`sign`) and the four people left behind (`person`).
6. **The van.** The white delivery van (`car`, with its driver as `person`), the loading place and the three parked cars in it (`car`), the parcels (`furniture`).
7. **The photographs and the pin.** The three photograph cards are real buttons. The large pin beside the button is a `panel`.
8. **The count.** The strip under the plan, the total sign and the three totals in the band (`label` and `panel`).

### Part 3, Build the Bus Network (`build-the-network/room.js`, `part.js`, `street.js`)

1. **The planning room.** This is indoors, and nearly everything on the table is a wooden model. The table and its painted board are `ground`. The model homes, shops, tall blocks, clock tower, school, hospital, offices, depot, bandstand and park gate are `model`, and so are the model trees. The model river and pond are `water`. The twelve peg people are `model` (they are task targets while the child is asked to click them). The eight stop squares, their pins and flags, the stepping-stone footpaths and the ribbon of the route are `model` while they are not task targets. The toy bus is `bus`. The rail along the front of the table is `furniture`. Behind the table stand the family (`family`, the child on a box) and the bus driver (`person`). On the wall are the large digital clock (`clock`), the brass bell beside it (`bell`), and the depot window with the dawn and the waiting bus (`building`, so that a click gives a glint). The floor and walls are `ground`. Time signs, lateness signs and speech bubbles over the table are `label`.
2. **The two mornings side by side.** The cards in the band with rows of people (`panel`).
3. **The real street.** The shared district, the real bus in the child's colour with its driver and three riders (`bus`), the flags at the child's stops (`sign`), the family on the pavement (`family`), and the cars waiting beyond the crossroads (`car`).

### Part 4, Redesign the Street (`redesign-the-street/part.js`, `street.js`)

1. **Cross Street as Florence first built it, and every run.** The shared district without the wide stretch of Cross Street; the cars, vans and the number 7 bus that drive in the lanes (`car`, `bus`); the delivery van that stops (`car`); cyclists in a cycle lane (`bicycle`); people who stroll on the pavements and wait at the bus stop (`person`); the family and the friend (`family`, `person`); the post with five waiting lamps (`signal`); the crossing's beacons (`signal`); the lamps of this part (`lamp`); the small signs over the held-up bus and the van (`label`).
2. **Building.** The six spaces are the task: while the child is building, the whole of the six spaces belongs to the task, and nothing on them reacts as a toy. Outside the six spaces everything is a toy as usual. The strips in the tray are real buttons.
3. **What a strip brings.** Once the child is no longer building, the things that the strips brought are toys: parked cars (`car`), the bus shelter and benches (`furniture`), trees and planters (`tree`), bicycle stands (`furniture`), and the words painted on the ground (`ground`).
4. **Results, keeping a street, the crossing and its colour.** The count of people, the three other checks and the cards of the streets (`panel`; cards with buttons keep their buttons). The three places for the crossing are task targets, and the colour swatches are real buttons.

### Part 5, the Shuttle Test (`shuttle-test/hall.js`, `game.js`)

1. **The test hall.** This is indoors. The floor, the lane, the painted crossing and the numbered stripes are `ground`; the upright number cards beside the stripes are `sign`. The EcoShuttle is `shuttle`. The five soft flags and the padded safety bar are `furniture`. The foam walker dummy and the wooden cut-outs of people are `person`; the wooden dog is `animal`; the wooden cyclist is `bicycle`; the cones are `furniture`. The walls, the windows and their shutters are `building` (a click gives a glint in the window and a rattle; a shutter never opens or closes as a toy). The hanging lamps are `lamp`. The sprinkler pipe and its lever are `furniture` (the lever is a task target when rain is being set up; as a toy it only shakes and never moves towards "on"). The test board on the wall is `sign`. The wall clock, where shown, is `clock`. The platform and its rail are `furniture`; the family and the engineer on it are `family` and `person`. The bench, the tyres, the charging post, the plants and the tool trolley are `furniture` and `tree`.
2. **The practice bay.** The shelf of crates (`furniture`; a crate is a task target while it can be chosen), the loading stand, the rail across the lane and the booth (`furniture`), the cut-outs that roll out (still during practice), and the counter (`panel`).
3. **The plate and the first ride.** The plate on the shuttle's side (`sign`), the family inside (`family`), and the hall as before.

### Part 6, Morning Rush with the concert (`morning-rush/level.js`)

1. **Monday morning from high above.** The shared district; the family at the foot of the clock tower with their flags (`family`); the large travellers, seven to each place, on their bases (`person`); cars, buses and the shuttle in the queues (`car`, `bus`, `shuttle`); the people of the far homes on their doorsteps (`person`); the rows of ten painted squares with people in them (`person` for the people, `ground` for the squares); the four places that glow at nine (task targets); the corner clock (`panel` with the clock's blink).
2. **The board, the stamps and the changes.** The count board over the picture and the list of tries (`panel`; its buttons stay buttons); the tall sign that shows a change in the town (`sign`).
3. **The concert night on Park Road.** The queue of people and the steward (`person`); the family at the gate (`family`); cars that come to collect people (`car`); buses (`bus`); two shuttles in their bay (`shuttle`); the bus stop board with tonight's route, the posts at the mouth of the road and the shuttle sign (these three are task targets while the child sets them; otherwise `sign`, `furniture`, `sign`); the lanterns across the road (`lamp`); lit windows (they belong to their buildings); the stage and park trees.

### Part 7, the closing (`opening-and-recap/closing.js`, `common.js`)

1. **The ride home.** The shared district in the evening, as improved as the record says; Cross Street as the child laid it out, with cars, buses, cyclists and the shuttle that come round again (`car`, `bus`, `bicycle`, `shuttle`); the family on their bus (`family`, `bus`); people who wave (`person`).
2. **The Goal board.** The wide board on the square (`sign`; its six pictures and three places are task targets while the child chooses), the family beside it.
3. **The district opens.** The three hoops of the gateway on the bridge and its barrier (`structure`; the barrier lifts only when the game lifts it), the sign of goals on the hoop (`sign`), the people at the bridge (`person`), the Eco Town bus (`bus`).

## 4. The vocabulary of reactions

There are 25 kinds: 21 general kinds and 4 special ones. Every kind has a hover reaction and a click reaction, except `ground` and `sky`, which answer only to a click so that moving the pointer across open space is calm.

### The movements

All movements turn or scale the thing about the middle of its base, and all end exactly at rest. Times are real time and do not follow `?speed`.

- **Nudge** (the hover movement of most kinds): the thing becomes 3 per cent wider and 4 per cent shorter within 80 milliseconds and springs back, finished at 260 milliseconds.
- **Squash**: 6 per cent wider and 10 per cent shorter at 90 milliseconds, then 2 per cent narrower and 4 per cent taller at 220 milliseconds, at rest by 420 milliseconds.
- **Hop**: the thing rises by 18 per cent of its own height (never less than 0.12 or more than 0.9 world units) and lands within 380 milliseconds, with a 4 per cent landing squash that is over by 460 milliseconds.
- **Sway**: the thing leans about its base 5 degrees one way, 3 degrees the other, 1.5 degrees back, and is upright at 560 milliseconds. On hover it leans 2 degrees and is upright at 300 milliseconds.
- **Shake**: the thing turns about its upright axis 6 degrees one way, 4 degrees the other, and is straight at 400 milliseconds.
- **Swing**: a hanging thing turns about its top edge, and a standing board about its foot, 4 degrees each way, dying out by 520 milliseconds.
- **Wiggle**: the thing rolls 8 degrees to one side and 8 to the other about its feet, like a little dance, finished at 450 milliseconds.
- **Spin**: the turning part makes one extra full turn that slows to a stop within 600 milliseconds.

Large things move less. A thing taller than 12 world units uses half of these amounts, and the clock tower and the tall blocks use a third. A thing on the wooden model uses the full amounts, because it is small on the screen.

The small extra pieces live for at most one second and then remove themselves: a **glint** (a cream-white rectangle the size of a window, on the face that was clicked, which fades in 0.4 seconds), **leaves** (three small green bits that fall half a unit and fade), a **bird** (a small dark-blue bird of two blocks that flies up and away in 0.9 seconds), a **ripple** (a pale ring on water that grows to 2.5 units and fades in 0.6 seconds), a **ring** (a thin pale ring on the ground, 1.2 units, 0.3 seconds), and a **puff** (a small white cloud at the pointer, drawn in the page, 0.5 seconds).

### The 21 general kinds

1. **`building`**: on hover a nudge; on click a squash and a glint in a window where it was clicked. Sound: `knock`, two soft wooden knocks.
2. **`shop`**: on hover a nudge; on click a hop and its awning seems to flap because of the landing squash. Sound: `doorbell`, a two-note shop bell.
3. **`tree`**: on hover a small sway; on click a full sway and falling leaves. Every fourth click on any tree, a bird flies out. Sounds: `rustle`, and `chirp` with the bird.
4. **`car`**: on hover a nudge, like a car settling on its springs; on click a squash. It never moves along the road. Sound: `toot`, a short friendly horn; a van's is lower; the ambulance's is two soft notes.
5. **`bus`**: on hover a nudge; on click a squash. Sound: `busbell`, one bright bell.
6. **`bicycle`**: on hover a small shake; on click a shake. Sound: `tring`, a bicycle bell that rings twice.
7. **`person`**: on hover a small hop (half height); on click a hop and then a wiggle. Faces and arms do not change, because they show the story. Sound: `hello`, two rising notes, higher for a child than for a grown-up.
8. **`animal`**: on hover a small shake; on click a hop and a shake, like a wag. Sound: `woof` for the dog and `chirp` for a bird.
9. **`lamp`**: on hover a small shake; on click a shake and a short white flash at the lamp head. Sound: `tink`.
10. **`signal`**: on hover a small shake; on click a shake. Its lights never change. Sound: `tok`.
11. **`sign`**: on hover a small swing; on click a swing. What is written or drawn on it does not change. Sound: `flap`.
12. **`furniture`**: on hover a nudge; on click a hop. A cone sways and does not hop. Sound: `tok`, lower for larger things.
13. **`structure`**: on hover a nudge; on click a squash. Sound: `dom`, one low soft note.
14. **`turbine`**: on hover the tower gives a nudge; on click the blades spin. Sound: `whoosh`.
15. **`bell`**: on hover a small swing; on click a swing. Sound: `bell`, one clear ring. The school bell tower and the brass bell in the planning room are the bells.
16. **`water`**: on hover a small ripple under the pointer, at most once every half second; on click a full ripple. Sound: `plip`.
17. **`ground`**: on click a ring where it was clicked. No hover. Sound: `tup`, very quiet.
18. **`sky`**: on click a white puff at the pointer. No hover. Sound: `whoosh`, at half loudness.
19. **`model`**: on hover a small hop; on click a hop. Sound: `clack`, a wooden piece set down on a table.
20. **`label`**: on hover a tilt of 1.5 degrees and back in 250 milliseconds; on click a tilt each way in 350 milliseconds. It never presses down. Sound: `flick`.
21. **`panel`**: on hover nothing moves except its edge lifts by 2 pixels and settles in 250 milliseconds; on click a tilt of 1 degree each way. A panel with buttons on it reacts only when the click is not on a button. Sound: `flick`, lower.

### The 4 special kinds

22. **`clock`** (the clock tower, and every digital clock on a wall or in a corner of the page). On hover the tower gives a third-size nudge. On click the tower gives a small squash, the figures of the clock blink brighter twice within 0.4 seconds and keep showing the same time, and one bird flies off the roof. Sound: `bong`, one warm bell note, followed by a single `tick`. A clock in the page blinks its figures once and gives only the `tick`.
23. **`shuttle`**. On hover a small shake, as if it had noticed the pointer. On click it wiggles and its two headlamps flash white once. The screen on its front does not change. Sound: `beeboop`, two rising electric notes. It stays still during a test drive or a practice, as section 2 says.
24. **`florence`**. On hover she hops 6 pixels. On click she hops and tilts left and right. On every fifth click she turns once all the way round. Her words do not change. Sound: `florence`, two quick bright notes, and three on the fifth click.
25. **`family`**. On hover the member under the pointer gives a small hop. On click all three hop one after another, 80 milliseconds apart, the child first. Their faces and arms do not change. Sound: `family`, three rising notes.

## 5. Sound

**What the project has.** There are only three recordings for games in the repository, all from Kenney's free packs and uploaded by the owner: `docs/redesign/concepts/level-kit/sounds/note.mp3`, `ding.mp3` and `jingle.mp3`. The only other sound files are the four pieces of music in `docs/redesign/concepts/game/music/`. City Streets has one sound file of its own, `shuttle-test/sound.js`, and it holds no recordings: it makes the hall's sounds in the browser from noise and plain tones. No recording of a horn, a bird, a bell or water exists in the repository.

**What the toys use.** `ding.mp3` means "a step has ended" and `jingle.mp3` means "a part has ended", so the toys never play either. The toys use `note.mp3` at different pitches, and sounds made in the browser from noise and plain tones in the same way as `shuttle-test/sound.js`. Nothing is taken from outside the repository. The sounds are these, each given as what the builder makes.

- `knock`: two bursts of noise through a band filter at 180 hertz, each 50 milliseconds, 90 milliseconds apart.
- `doorbell`: `note.mp3` at one and a half times its pitch, and 110 milliseconds later at 1.19 times.
- `rustle`: noise through a high filter at 3000 hertz for 220 milliseconds, rising and falling.
- `chirp`: a sine tone that slides from 2400 to 3200 to 2600 hertz in 120 milliseconds.
- `toot`: two triangle tones together, 392 and 494 hertz, for 130 milliseconds. A van uses 330 and 415. The ambulance plays 523 and then 392, each for 120 milliseconds.
- `busbell`: `note.mp3` at 1.33 times its pitch.
- `tring`: `note.mp3` at 2.4 times its pitch, twice, 70 milliseconds apart.
- `hello`: `note.mp3` twice, 90 milliseconds apart, the second a third higher. A grown-up starts at the recording's own pitch and a child at 1.6 times.
- `family`: `note.mp3` at 1, 1.26 and 1.5 times its pitch, 80 milliseconds apart.
- `woof`: a sawtooth tone that slides from 220 to 150 hertz in 100 milliseconds through a low filter at 900 hertz.
- `tink`: a sine tone at 1800 hertz for 50 milliseconds.
- `tok`: noise through a band filter at 700 hertz for 40 milliseconds. For larger furniture the filter goes down to 350 hertz.
- `flap`: two bursts of noise through a band filter at 1200 hertz, 60 and 30 milliseconds long.
- `dom`: a sine tone at 110 hertz that dies away in 200 milliseconds.
- `whoosh`: noise through a band filter that slides from 400 to 1500 hertz in 300 milliseconds.
- `bell`: sine tones at 880, 1320 and 1760 hertz together, dying away in 500 milliseconds.
- `bong`: sine tones at 440 and 660 hertz together, dying away in 550 milliseconds.
- `tick`: noise through a band filter at 2200 hertz for 20 milliseconds.
- `plip`: a sine tone that slides from 900 to 420 hertz in 110 milliseconds.
- `tup`: a sine tone at 140 hertz for 50 milliseconds.
- `clack`: noise through a band filter at 1600 hertz for 30 milliseconds with a sine tone at 520 hertz for 40 milliseconds.
- `flick`: noise through a high filter at 2500 hertz for 30 milliseconds; for a panel, at 1500 hertz.
- `beeboop`: sine tones at 660 and then 990 hertz, 90 milliseconds each.
- `florence`: `note.mp3` at 1.5 and then 2 times its pitch, 70 milliseconds apart; on the fifth click, 1.5, 2 and 2.5.

**How loud.** The toys must sit clearly under the game's own sounds and at about the level of the music, never above either. The kit plays its note at a gain of about 0.45, its ding at 0.5 and its jingle at 0.55, and the music in City Streets plays at 0.12 to 0.16. A toy's click sound plays `note.mp3` at a gain of 0.20, and a made tone or burst at a peak gain of 0.035 (the kit's own tones use 0.08). A hover sound plays at 0.09 and 0.016. All toy sounds go through one gain of their own, so that the owner can ask for one number to be changed.

**Stopping sounds from piling up.**

- A hover reaction starts only after the pointer has rested on the thing for 80 milliseconds, and never while the pointer is moving faster than 1200 pixels a second. A sweep across the town therefore sets off almost nothing.
- The same thing does not give its hover reaction again until 1.5 seconds after the last one.
- No more than five toy sounds may start in any one second, and no more than two of those may come from hover. A sound over the limit is dropped; its movement still plays.
- The same sound does not start again within 180 milliseconds.
- No more than four toy sounds may be sounding at once.
- While the page is hidden, nothing plays.

**No sound before the first click.** A browser does not allow sound until the person has clicked. Until this page (or, inside the joined game, any page of the game) has had its first click or key press, a toy gives its movement and no sound. The module tests this with its own flag, set at the first `pointerdown` or `keydown`, and with `navigator.userActivation.hasBeenActive` where the browser has it. It makes its sound context only then.

## 6. How it is built once

### The files

One small shared module for City Streets lives in a new folder, `docs/redesign/concepts/city-streets/alive/`.

- `alive.js` is the heart: tagging, finding what is under the pointer, deciding who owns the pointer, the limits, and starting and ending reactions.
- `moves.js` holds the movements and the small extra pieces of section 4.
- `sounds.js` holds the sounds of section 5 and their limits.
- `kinds.js` is one table: for each of the 25 kinds, its hover movement, its click movement and its sound. Nothing about a kind is written anywhere else.
- `district-things.js` tags the shared district in one call.
- `dom.js` and `alive.css` handle the things of the page.
- `scan.mjs` is the proof of section 7, and `README.md` says how a later game uses the module.

Nothing in the level kit changes. The module imports `cur`, `cam`, `canvas`, `view` and `THREE` from `../../level-kit/stage.js`; these are the kit's live values, so the module always sees the scene that is on show. `alive.js` knows nothing about City Streets, so that Sky Routes and later games can use it.

### Tagging

A part does not register things scene by scene. It tags a thing once, in the function that builds it, and every scene that uses that function gets it.

- `tag(object, kind, options)` writes `object.userData.alive = { kind, ...options }` and gives the object back. The object is a group or a single block.
- The options are `when` (a function that says whether the thing may react now; used for the Shuttle Test's lane), `size` (`'child'` or `'grown'` for a person's pitch), `turns` (the part of a turbine that spins), and `voice` (`'van'` or `'ambulance'` for a car).
- A thing that is not visible, or whose parent is not visible, is never a toy. Several parts hide lamps, trees and the noticeboard by setting `visible` to false, and that keeps working.

The module finds the tagged things by walking the scene on show, `cur.g`, once when the scene changes and again at most every two seconds while the pointer is over the picture, because the parts add and remove vehicles and people as they play. For each tagged thing it works out one box in the thing's own space. To find what is under the pointer it turns the pointer's ray into each thing's own space and tests it against that box. It never tests the thousands of blocks themselves.

When several boxes are hit, the nearest one is found first; then, among the boxes that the ray enters before it leaves that nearest box, the smallest box wins. A person who stands under a shop's awning is therefore chosen, and not the shop.

### The shared district

Most of the district is built as loose blocks, not as one group for each building, so those things cannot be tagged directly. The builder makes two additions to `district/district.js`, and neither changes a single block or colour.

1. Where the district already builds a thing in its own group, the group is tagged: each shop (`shop`), the clock tower (`clock`), each lamp (`lamp`), each traffic light (`signal`), the noticeboard (`sign`) and each bus stop marker (`sign`).
2. Where it builds a thing as loose blocks, it adds one line that records the thing in a new list `things`, as `{ kind, x, z, w, d, y0, y1 }` in world units: each tall block from `tall()`, each terrace of homes, the school, each office tower, the hospital, the depot and the Eco Town homes across the river (`building`); each tree from `newTree()`, each river-bank tree, each park tree, the hedge and the planters (`tree`); the bridge, the bandstand, the park gate and each far hill (`structure`); the charging posts (`furniture`); the school's roof bell (`bell`); the river and the pond (`water`). The district gives back `things`, and also the one material of the clock's figures as `clockFigures`, which the clock's blink brightens and puts back.

`district-things.js` then gives each entry of `things` an empty tagged group at its place, with the entry's size as its box. The first time such a thing reacts, the module collects the blocks that belong to it: every visible block in the scene whose middle is inside the box and which is no larger than the box plus 0.6 units. Ground slabs are larger than any building, so they are never collected. The collection is kept until the town is built again.

A part that builds the district calls `aliveDistrict(town)` straight after `buildDistrict(...)`. A part that builds the town again (Redesign the Street, Morning Rush and the closing do) calls `settle()` before `town.dispose()` and `aliveDistrict(town)` after the new town is built. The district's four test pictures from `district/shoot.mjs` must look the same before and after these additions.

### How a reaction moves a thing without disturbing the part

The parts move their own things every frame: a part's `tick` sets a car's position, turns a walker, or builds a person again. A reaction must never fight with that, and it must never leave a thing changed.

- For the length of the reaction only, the module puts one empty group between the thing and its contents (for a group: a new inner group that takes the group's children; for a single block or a collection of loose blocks: a new group in the same parent that takes the blocks). The empty group starts with no movement of its own, so nothing jumps. The reaction turns and scales only this empty group, about the middle of the thing's base. The part goes on setting the thing's own position and turn, and the two do not meet.
- When the reaction ends, the module puts every child back where it was, in its old order, and removes the empty group. It does the same at once for every running reaction when the scene changes, when `settle()` is called, and when the thing has been taken out of the scene.
- A second reaction on a thing that is already reacting is ignored, except that a click may replace a hover.
- The module never changes a shared material. The kit shares one material among all blocks of a colour, so changing one would change the whole town. A flash, a glint or a ring is always a new small piece with its own material. The clock's figures are the one exception, because that material belongs to the clock alone.
- The module never writes to `localStorage`, never calls a part's functions, and never sends a message to the page that holds it.

### Sitting beside the existing click handling

The module listens on the document for `pointermove`, `pointerdown`, `pointerup` and `pointerleave`, in the capture phase and as passive listeners. It never stops an event and never prevents its default, so every existing handler receives every event exactly as before. A click, for the module, is a `pointerup` within 8 pixels and 400 milliseconds of its `pointerdown`.

At each pointer event the module decides who owns the pointer, in this order, and stops at the first that applies.

1. **A real control in the page.** If the event's target is, or is inside, a `button`, an `a`, an `input`, or an element with the class `btn`, `word`, `gap`, `tok`, `sw`, `pinb`, `plate tap`, or `card photo`, or carries `data-plan`, the control owns the pointer and the module does nothing.
2. **A part's own claim.** `claim(fn)` lets a part say that its own handling owns the pointer. Only Redesign the Street needs it, because it is the only part with its own handlers on the canvas (`part.js`, the `pointerdown`, `pointermove` and `pointerup` handlers near `spaceAt` and `ground`). Its claim is true while `S.phase` is `'build'` and the pointer is over one of the six spaces or a drag is under way, and while `S.phase` is `'crossing'` and the pointer is over one of the three places for the crossing. While any mouse button is held down and the pointer has moved more than 8 pixels, the module also does nothing, so a drag never sets off toys.
3. **A task target in the picture.** The module makes the same test that the kit makes in `stage.js`: for each entry of `cur.picks` whose `can()` is true, does the pointer's ray hit its unseen box? If so, the task owns the pointer. The module also treats the pointer as the task's whenever the picture carries the class `can`, which the kit and Redesign the Street both set exactly when the pointer is over a task target.
4. **A toy in the page.** The signs that float over the picture ignore the mouse on purpose, so that clicks reach the picture beneath them. The module therefore tests the pointer against the rectangles of the page's toys itself. `dom.js` finds them by a fixed list: `.plate` without `tap` (`label`), `.chip`, `.step` and `.trial` (`label`), `.first`, `.over .card`, `.say`, `.mbar` and `.meterbox` (`panel`), and `.flo` (`florence`). A part adds its own page elements with an attribute, for example `data-alive="panel"` on Traffic Detective's `.tdclock` and `.pintag`, on Morning Rush's count board and corner clock, and on the bar and the title of `game/game.js`. Page toys move by a CSS class from `alive.css`, which uses only `rotate` and `translate` and is removed when its animation ends.
5. **A toy in the picture**, found as described under "Tagging".
6. **Open space.** If the ray meets the ground (the height `cur.aliveGround`, which is 0.1 unless a scene sets it, as the planning room does for its table top), the kind is `ground`. If it meets nothing, the kind is `sky`. Anywhere in the page that is none of the above, such as the plain paper of the band, a click gives the tap ring and `tup`.

Hover reactions come only from a mouse. A touch gives only click reactions.

### Switches

`?alive=off` turns the whole module off, for comparison. `?alive=scan` turns on the record that section 7 uses. `game/game.js` already passes `speed`, `fx`, `plain` and `fps` from its own address to every part; the builder adds `alive` to that list in the two places where the list is written.

A child who has asked their computer for less movement (`prefers-reduced-motion`) gets every movement at half size.

### Cost

The classrooms have fast computers, but finding what is under the pointer must still cost almost nothing. The module looks for what is under the pointer at most once for each frame that is drawn, and only when the pointer has moved. It tests one box for each toy, and a scene has at most a few hundred toys. It runs its own frame callback only while a reaction is running. The builder measures the time of one look in the busiest scene (Morning Rush from high above) and reports it; it must average under one millisecond, and the frame rate shown by `?fps` must be the same with `?alive=off` and without it.

## 7. The order of work, and the proof

### Order

1. Build `alive.js`, `moves.js`, `sounds.js`, `kinds.js`, `dom.js`, `alive.css` and `district-things.js`, and make the two additions to `district/district.js`.
2. Tag one sample: the opening, from "The view from the bridge" to the six places. It has the district, the queues, the bus, the family, people, the clock tower, lamps, traffic lights, shops, signs over the picture and Florence, so it tries nearly every kind. Tag in `opening-and-recap/common.js` (the functions `person`, `kid`, `walkers`, `car`, `bus`, `family` and the gateway) and in `opening.js`.
3. Stop and hand over the sample: twelve pictures taken in the middle of a reaction, one for each of twelve different kinds, on one contact sheet, with the scan's counts for that scene. The design director looks at the sheet before anything else is tagged.
4. Tag the rest in this order, one after another: the rest of the opening and the closing (`closing.js`); the start screen and the bar (`game/game.js`); the journey (`journey/world.js` for `ecoHome`, `ecoTree`, `turbine` and the landmarks, `journey/eco-to-streets.js` for the green, and `journey/journey.js` for the map signs and the family piece); Traffic Detective (`things.js` for its vehicles, people and signs, `part.js` for its street furniture and noticeboard); Build the Bus Network (`room.js` for the room and the model, `street.js` for the real bus); Redesign the Street (`street.js` for strips, vehicles, people, crossing and lamps, and the `claim` in `part.js`); the Shuttle Test (`hall.js`, with one new true-or-false value that says a drive or a practice is under way, used by `when`); Morning Rush (`level.js`, in `person`, `vehicle`, `makeTown`, `buildMorning` and the concert).
5. Run the proof below for every scene, repair what it finds, and report.

### Proof

`alive/scan.mjs` uses the pre-installed Playwright Chromium, with the same launch settings as the parts' own `play.mjs`, and opens each scene with `?alive=scan`. The scenes are reached with the switches the parts already have: the joined game's `?step=` and `&part=`, the opening's `?jump=`, Traffic Detective's `?go=`, the Shuttle Test's `?at=`, Morning Rush's `?at=`, Build the Bus Network's `?street`, the closing's `?jump=` and the journey's `?at=`. The list of scenes to scan is every numbered scene of section 3, which is 33 scenes.

With `?alive=scan` the module keeps a record at `window.aliveScan`: every toy in the scene on show with its kind and the pixel where it can be reached, and every reaction with the thing, the kind, whether it was hover or click, whether the thing was measurably away from rest at the middle of the reaction, and which sound was asked for. A sound that the browser would not play is still recorded as asked for.

For each scene the scan does five things.

1. **Every toy.** It moves the real mouse to each toy that can be reached, waits, and confirms a hover reaction with a visible change and a sound asked for. It then clicks the toy and confirms the same for the click. It prints, for the scene, how many toys there are, how many responded, and a list by name of any that did not. The target is that none is left.
2. **No dead place.** It tests a grid of 16 by 9 points over the picture and 16 by 3 points over the band. At each point the module says who owns it: a control, a task target, a toy and its kind, the ground, the sky or the paper. Every point must have an owner, and a click at every point that is not a control or a task target must give a reaction. The scan prints the count of each owner and the count of points with none, which must be zero.
3. **Nothing changed.** Before and after the scan of a scene it compares the record `citystreets.v1`, the step title, Florence's words and the tray. They must be the same. It also confirms that after all reactions have ended every toy is back at rest.
4. **A picture in the middle of a reaction.** It saves one picture for each scene, 150 milliseconds after a click on the most special toy in it (the clock tower, the shuttle, Florence or the family where the scene has one), into `alive/pictures/`, and the builder's helper makes contact sheets of them.
5. **Page errors.** Any page error is printed and counts as a failure.

Beyond the scan, the builder shows three more things. The existing play-throughs still pass with no page errors: `game/play.mjs` for the whole game, and each part's own `play.mjs`. No word has changed: for each scene, the text of the page is the same with `?alive=off` and without it, and the changes to the parts' files contain no changed string that a child reads. And the measurements of cost from section 6 are reported.

## 8. Limits on the builder

The builder adds the folder `city-streets/alive/` and makes additions to the City Streets files named above. The builder does not change the level kit, the map, the wireframes, anything under `games/`, or any other game. The builder changes no words, no camera, no colour, no step and no result. The builder does not commit, publish or deploy unless the main session says so, and puts no model names in files. If a thing cannot be made to respond without breaking a rule in section 2, the builder leaves it still, lists it, and says why.

## 9. What the owner must decide, and what cannot be judged here

**For the owner.**

1. This plan gives a toy a very quiet sound on hover as well as its sound on click, because the owner asked for sound "on mouse over or click". In a room of thirty children without headphones, hover sounds may be too much. One number turns them off and leaves the movement. The owner should say after playing whether hover stays audible.
2. The repository has only three recordings, so the horns, bells, birds and water in this plan are made in the browser from one recorded note and plain tones. They will sound simple. If the owner wants richer sounds, the owner can upload more of Kenney's packs, and the names in section 5 can then point to recordings without any other change.
3. In the Shuttle Test, the shuttle and everything on its lane stay still during a test drive, so that nothing looks like the machine's behaviour when it is not. This is the one place where something a child sees does not respond. The owner should say if that is not wanted.

**What cannot be judged in this container.** Sound cannot be heard here, so loudness, the balance against the music and whether any sound is irritating can only be judged by the owner playing the game. Smooth movement cannot be judged here either: the pictures prove that a thing moves and returns, and not that it feels good. The design director rendered no new pictures for this plan; the inventory comes from the code and from the existing contact sheets, so the scan's list of toys that did not respond is the real check that nothing was missed.
