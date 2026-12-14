# Games 7 to 12: the builders' reports on each game's shared place (14 Dec 2026)

These are the six Opus builders' own reports, as they gave them. The main session looked at each contact sheet and accepted the places as a base for the levels.


---

The shared yard of Impossible Inventions (game 8) is built on the MacBook, together with its sample pictures. No level was built.

Everything is in /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/impossible-inventions/. I made no commit and no push. I changed no file outside this game folder, and I changed no shared folder.

**Checks**
- The judge's proof prints "yes" on every line and ends "Every result came out." It needed no change to any number. To run it: `node /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/impossible-inventions/yard/judge-check.mjs`
- The ledger's proof also passes. It confirms 15 discoveries, three in each of levels 1 to 5 (5 for noticing, 5 for testing, 10 for improving), adding up to 100. To run it: `node /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/impossible-inventions/yard/discoveries-check.mjs`
- Every script passes the syntax check.
- The last round of pictures loaded with no page errors.
- No file in the yard folder contains "placeholder" or "trial". The kit's own trial note is hidden on the demonstration page.

**Files in yard/**
- **The place and its look:** `layout.js` (the plot as data, the cameras and the hours), `look.js` (the light of each hour and the clock's figures), `mats.js` (colours, materials and drawn textures) and `yard.js` (builds the whole yard at a given hour).
  - The yard includes:
    - the brick tower with its stairs, balconies, loft, tank, digital clock, beam and pulley;
    - Tower Court with Nan Dot's bench, geraniums and trolley, and the Brief Board;
    - the fountain that blows bubbles, the stage, and Popper's striped tent;
    - three container sheds, with real door openings and the child's shed in the child's colour;
    - the glass Crash Dome with its practice tower;
    - the Wall of Glorious Flops, the parts yard, and the spanner gate with its turning cogs;
    - bunting, lanterns, whirligigs and hedges;
    - the rocket, the Sky Tower and the festival on the horizon;
    - rain and a rainbow.
- **People and parts:**
  - `folk.js`: the people, Pickle, Tin Pickle, Mango and Popper.
  - `parts.js`: all 18 parts at full and toy size, each with its trick, and any invention put together from a list of parts.
  - `judge.js` and `judge-check.mjs`: the judge and its proof.
  - `popper-data.js` and `popper.js`: Popper's ideas, the sample table and the small models.
- **Game parts:**
  - `brief-card.js`: the brief card.
  - `discoveries.js` and `discoveries-check.mjs`: the ledger and its proof.
  - `click.js`: marks what can be pressed and chooses the next press, with the instruction-page rule.
  - `alive.js`: the toys that answer the mouse.
  - `yard-sound.js`: sounds made in the browser and the background sound of each place; nothing plays before the first press.
  - `record.js`: the record `inventions.v1`, with the ready-made values, `setRule()` and `setBuild()`.
- **Pictures:** `demo.html`, `demo.js` and `shoot.mjs`. The picture script uses port 8908 and writes each run into a new folder.
- `README.md` says what each file gives and how a level uses the yard.

I also wrote two files in the game folder, `QUESTIONS.md` and `game/NEW-WORDS.md`. There is no `HANDOVER.md`, because the Mac's safety check refused no command.

**The sample pictures**
I made one test picture and then three rounds of improvement. The final pictures are in /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/impossible-inventions/yard/pictures/r4/. All 12 are 1280 by 720 and between 46 and 142 KB. The bottom of each picture is the kit's empty paper band. The contact sheet of all 12, in order, is /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/impossible-inventions/yard/pictures/r4/sheet.jpg. Earlier rounds are kept in `test1`, `r1`, `r2` and `r3` beside it.

- **opening.jpg:** Fair Lane at 9:00. Popper is in front with its glowing globe, with Ms Fizz, Juno and the tower with its stairs.
- **shed.jpg:** looking across the lane at the child's grey shed door, between Juno's navy shed and the Soup Twins' copper shed. Juno stands at the left.
- **brief.jpg:** Tower Court at 9:30. Popper and the Brief Board are on the left, Nan Dot is in the middle, and the stairs, Mr Bao's door and Juno are on the right.
- **storm.jpg:** inside the tent at 11:00, looking down on the round table with the six idea models. Popper is behind the table, Juno is at the left, and the brief card is at the top left.
- **build.jpg:** the child's coral shed opened like a doll's house at 13:30. It shows the shaft of sun from the skylight, the pegboard, the chalkboard, the invention, Nan Dot, Pickle and Juno in the doorway.
- **crash.jpg:** inside the dome at 15:30, with the practice tower, the desk, Nan Dot and Pickle behind the glass, and the brief card.
- **showdown.jpg:** the tower at sunset with its clock at 18:30. The invention hangs from the beam, Mr Bao is on his landing, and the crowd is in the front.
- **prize.jpg:** the stage at night with lanterns, Ms Fizz and Nan Dot on the stage, and the crowd.
- **map.jpg:** the yard from above, with one yellow "Crazy Brief" sign marked as the next press. A still picture cannot show the moving outline round it.
- **parts.jpg:** all 18 parts at full size, each with its toy beside it.
- **ideas.jpg:** Popper's six ideas put together on small copies of the stairs.
- **pairs.jpg:** every way up joined to every seat and to no seat.

**Things the design agent should look at**
- The people are placed roughly where each brief says, but I did not measure their sizes in pixels.
- In the crash picture Gus is mostly hidden.
- In the Showdown picture the Brief Board stands in the left foreground.
- On the yard map the haze makes the edge trees pale.
- Popper's globe still glows strongly by day.

**Missing words (in `game/NEW-WORDS.md`)**
- The ticket claims for ten of Popper's ideas, which no plan gives.
- Items 46 to 76 of `WORDS-NEEDED.md`: the fact card's title and the "why" and "clue" sentences of all 15 discoveries. These are empty strings in `discoveries.js`.

**Choices I made where the plan was silent (in `QUESTIONS.md`)**
1. I moved the cameras away from the briefs' squares so the pictures come out as described.
2. I moved the Brief Board so Crazy Brief's camera can see it.
3. The brief says the soup machine can be seen from Tower Court, but that cannot happen with the lane where it is. I left the machine on the lane.
4. The tent has no pole down to the floor, so the table can stand in the middle.
5. The child's shed opens on its south side.
6. I chose how the stairs zigzag up the tower.
7. The yard builds the furniture of each place, but not the props of a level's activity.
8. Popper's lever handle is yellow only when a level asks for it.
9. The note on the fact card is pale coral, not yellow.
10. The clock shows 24-hour figures.
11. Popper's data is split into `popper-data.js` and `popper.js`.
12. `setBuild()` writes the invention into the record's `build` field.

**Commands that were refused**
The Mac's own safety check refused nothing. This session's permission check refused two of my commands, and I did not retry either one:
- An inline Python edit of `folk.js`. I made the same small edit with the normal edit tool instead.
- A shell `for` loop to read the briefs. I read them with plain `grep` instead.


---

## Report from the builder of the Festival Frenzy ground

The shared ground of Festival Frenzy is built and three rounds of sample pictures were taken on the Mac. The latest full set of eight postcards is in `/Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/festival-frenzy/ground/pictures/postcards-3/`, and its contact sheet is `sheet.jpg` in that folder.

The Mac's safety check refused my last command, which was the code changes for a third round followed by a new picture run. As the rules say, I did not reword or retry it. I made the same code changes with the file editor and checked each changed file with `node --check`. The new picture run that would show those changes has not been taken; it is written in `HANDOVER.md` for the main session. No level was built, nothing was committed or pushed, and I wrote no sentence that a child reads.

### What exists

Everything is in `/Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/festival-frenzy/ground/`:

- **`layout.js`**: the plot as plain data a Node script can read. It holds the 20 by 16 cells, the five kinds, the emblems, the twenty attractions in Tip's order, the landmarks, paths, benches, Tip posts, rooms, the places beyond the hedge and the eight postcard cameras.
- **`tip.js` and `tip-check.mjs`**: every rule and number from the briefs, and the proof of them. On 14 December 2026 the proof printed "56 passed, 0 failed". No number in any brief had to change. It now also proves that 300 walkers stay on the paths and never come closer than 0.5 units, including with 150 people standing in rows on the plaza.
- **`ground.js`**: builds the whole ground and its light for any hour from 14:30 to 21:30. The flags carry the child's emblem once it is set, and the seven home-view banners have states, with the turning outline on the next one.
- **`sky.js`**: the sky dome, sun glow, block clouds and stars.
- **`acts.js`**: the twenty attractions, each with its people, sign, kind flag and short act, plus the Main Stage.
- **`folk.js`**: the named people, visitors with glowing wristbands, and Crumbs.
- **`tipbot.js`**: Tip and the Tip posts.
- **`crowd.js`**: the crowd. Walkers keep right on loops that never share ground, wait for whoever is in front, and watchers stand in rows.
- **`model.js`**: the small model of the ground for Marlo's table, made from `layout.js`.
- **`why.js`**: the why card, with "What Tip counted" beside "What Tip picked".
- **`alive.js`**: a toy answer to the mouse for every kind of thing on the ground. It has the plan's limits for tests, instruction pages and dragging, and `aliveLabel` for labels that only nod.
- **`fest-sound.js`**: every festival sound and the ambience, made in the browser and starting only after the first press.
- **`record.js`**: reads and writes `festival.v1` and `festival.game.v1`.
- **`discoveries.js`**: the fifteen discoveries (5, 5 and 10 per level) and the fact card with its picture and the brief's text.
- **Supporting files**: `mats.js` and `signs.js` (materials and shapes used by the others), `demo.html` and `demo.js` (`?shot=` shows each postcard), and `shoot.mjs` (port 8907; each run writes to a new folder under `pictures/`).
- **`README.md`**: explains all of the above, with the proof results.

### The sample pictures (round 3, each 1280 by 720, 90 to 210 KB)

Every file below is in `/Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/festival-frenzy/ground/pictures/postcards-3/`.

- **`opening.jpg`** (14:30, bright afternoon): the camera stands in the gateway. A pillar is at the left edge, the Long Walk with bunting and paper lanterns runs to the Main Stage, and the Big Wheel and turntable are at the left. Marlo is at the left with the clipboard (about 500 pixels tall), Tip is in the middle with five empty jars (about 300 pixels), and Crumbs sits at Marlo's feet. Every flag is plain cream.
- **`lineup.jpg`** (15:00): looking west at the Taster Turntable. A drummer stands on the turntable between striped wings. Marlo is at the left front and Tip at the right front with marbles in its jars; both are well over 300 pixels tall.
- **`routes.jpg`** (16:30): Marlo's table in the crew tent. The model fills the lower part of the picture, about 960 pixels wide, with plates and flags and the three route ribbons in violet, green and blue. Ines, Tariq and Wren stand behind the table with faces about 70 to 90 pixels high. Tip's jars are at the left and Marlo's clipboard at the right.
- **`bubble.jpg`** (18:00): low sun, with Bo at the left front (about 440 pixels tall). Tip is at the right front with 9 marbles in the games jar and 1 in the food jar. A pastel soap film pales the far ground.
- **`viral.jpg`** (19:30, sunset): taken before the third-round changes. It is a poor picture: the platform floor fills the lower part, Marlo is cut off, and the crowd is hard to see. The new camera and the wider platform for it are in the code but have not been pictured.
- **`fake.jpg`** (21:00, night with stars): the Buzz Wall's large screen is a little over 440 pixels wide. Pia is at the right front, Tip at the left front with the megaphone out, and visitors with glowing wristbands are in between.
- **`finale.jpg`** (21:30): the Main Stage is open, with lights, coloured bunting, the Brass Badgers and Luna Loop on stage, and drones above. In front stand Marlo, Pia, Tariq, Wren with Bo on her shoulders, Ines, Tip and Crumbs, all over 280 pixels tall.
- **`home.jpg`** (14:30): from the balloon's basket. The basket's rim is across the bottom, with a rope in the foreground. The whole ground is visible, along with the Lookout's clock showing 14:30. The opening's banner is yellow with the turning outline, and the other six banners are plain cream.

The folders `postcards-1` and `postcards-2` hold the earlier rounds. `postcards-4` holds the same pictures as `postcards-3`, because the changes in that run did not apply. `test-1` holds the first test picture.

### What `HANDOVER.md` contains

The file is `/Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/festival-frenzy/HANDOVER.md`. It lists two refused commands:

1. A shell loop that only printed the camera sections of the briefs. Nothing waits on it; I read the briefs with the file reader instead.
2. The third round of corrections followed by the picture run. The code changes are now made. The only thing waiting is this one run, which changes no file:

   `NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/festival-frenzy/ground/shoot.mjs postcards-5`

   It writes `ground/pictures/postcards-5/sheet.jpg`. The Go Viral! postcard most needs that look.

### The questions in `QUESTIONS.md`

The file is `/Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/festival-frenzy/QUESTIONS.md`. It records these points:

- **The opening's camera.** From "just inside the gate looking north-west", the arch cannot be on the left edge, so the camera stands in the gateway instead.
- **The For You Festival table view.** The brief asks for a 55 degree look-down from a child's eye height, a 960 by 430 model and faces of 80 pixels. These cannot all hold at true scale. The postcard uses a raised camera looking down at about 30 degrees.
- **The Bubble's four outside places.** They span about 100 degrees, so the Pottery Wheel and the Climbing Wall fall at or beyond the picture's edges.
- **The Lookout's platform.** The plan gives no size; I made it 4.8 units square.
- **Fake Out!'s far right.** The brief says the path to Mirror Pond shows past the Lookout's foot, but both are behind a camera that looks west.
- **The opening's banner.** It is moved to just north of the gate, because the basket's rim hides the gate on the home view. The Lookout's clock was lowered so that the home view shows it.
- **The gate arch.** It stands on the Long Walk's centre line.
- **The plot's shape.** It is a rounded rectangle rather than a true oval, so the corner cells fit.
- **The port.** The task gave 8907; the direction gives the ground 8900.
- **The crowd's loops.** Walkers do not turn from one path onto another.
- **Attraction signs.** They show each name without "the".
- **The discovery ledger.** Its game name is `festival-frenzy`, and it has not been tried with the shared module.
- **The postcards.** They hide the kit's band, so nothing reads "trial" or "placeholder".
- **People's heights.** People are about 2.2 units tall at scale 1 and Tip about 1.7 units.
- **Fake Out!'s example.** The brief says 34 of 36 smiles, but the ready-made record gives 35.

The words still to come are W40 and W55 to W84; they are also listed in `/Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/festival-frenzy/game/NEW-WORDS.md`.

### Things the design side should look at

- **Not checked in a browser:** `alive.js`, `fest-sound.js`, `why.js` and `record.js` have passed the syntax check only, because no picture or browser run could be made after the refusal.
- **Close to the camera:** in `bubble.jpg` and `fake.jpg`, small crowd figures and visitors near the camera have round heads with no faces. The third-round code hides small figures within 9 units of a camera at eye height, but this has not been pictured.
- **Missing from the pictures:** in the bubble postcard, Wren outside the film cannot be seen. In the lineup postcard, the acts waiting in the left wing cannot be seen.


---

I have built Smart Port's shared place and made all seven postcards. No level is built. I did not commit, push, publish or delete anything. The Mac's safety check refused nothing, so there is no HANDOVER.md.

**Where the finished pictures are**
- The final set at 1280 by 720 is in `/Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/smart-port/port/pictures/final/`. It holds the seven pictures (120 to 188 KB each), the contact sheet `sheet.jpg` and `measures.json`.
- The same seven at 1366 by 768 are in `/Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/smart-port/port/pictures/size1366/`. Their names end in `-1366.jpg`. That folder's `sheet.jpg` is empty (8 KB), because the contact-sheet step looks for the names without that ending. Use the sheet in `final/` instead.
- Every render drew 60 pictures a second with no errors in the page.
- The earlier rounds are kept as a record. The fog and night postcards went through `round1`, `round2` and `round3`. The other five went through `all1`, `all2` and `all3`.

**What each postcard shows** (full notes in `port/NOTES.md`)

- **Fog, Hand-off Debugger, 16:00** (`final/handoff.jpg`)
  - Marla is on the left with Lofty behind her, and Finn walks ahead on the right with his lit lantern.
  - Crane B's coral legs rise into soft fog. The lamps glow, the lighthouse is faint, and the glass tube runs across the right side.
  - Every size the brief asks is met: Finn 242 pixels, Marla 368 and Lofty 282.
  - Round 1 was almost white. I turned down the lamps, floodlights and glow, moved the camera back, and cleared Long Stay's middle lane so that Lofty can be seen.
- **Night, the closing, 21:00** (`final/closing.jpg`)
  - The camera is on the tower's terrace, looking over the lit port, the moon on the sea and the stars.
  - Marla is turned three-quarters to the camera with a mug, and Finn sits on the rail smiling. Anchor is on a rope coil, and the pennants hang on the right.
  - Marla is 380 pixels and Finn 256, so both sizes are met.
  - Still wrong:
    - A bright white glare sits at the foot of the mast.
    - The terrace floor takes up more of the picture than the port below.
    - Finn seems to sit on nothing.
- **Opening, 06:00** (`final/opening.jpg`)
  - Dawn sky, with Atlas large on the left, Marla and Finn on the right, crane B, the choked yard and the gate.
  - Finn is 216 pixels against the 220 asked.
- **Agent Jobs, 07:30** (`final/jobs.jpg`)
  - The five agents stand in a row in front of the Port Board, with Marla and Finn.
  - The agents are 203 to 239 pixels against the 240 asked.
- **Container Sort, 09:40** (`final/sort.jpg`)
  - Fridge box 16 is on the turntable, with Tally on the left and Finn at his desk.
  - All sizes are met.
  - The glass tube runs across the lower part of the picture.
- **Crane Scheduler, 10:00** (`final/cranes.jpg`)
  - The three cranes, three ships and the sea are seen from a stand-in shed roof, with Marla and Finn on it.
  - Lofty in the cab is 4 pixels high and Jonah on the ladder is 29, so neither can be seen.
  - The roof still fills the lower part of the picture.
- **Port Rush, 17:30** (`final/rush.jpg`)
  - This one is weak. Because of the new terrace, most of the lower picture is terrace floor.
  - Marla and Finn are seen from behind.
  - A third try with the camera on the terrace was worse, so I kept the round-two picture.

**Files in `/Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/smart-port/`** (I made all of them)
- Made in earlier sessions, in `port/`: `layout.js`, `sky.js`, `port.js`, `boxes.js`, `agents.js`, `tube.js`, `folk.js` and `mats.js` (both adapted from copies of Robot Farm's files, whose originals I did not change), `sim.js`, `sim-check.mjs`, `record.js`, `discoveries.js`, `demo.html`, `demo.js` and `shoot.mjs`.
- New in `port/` this session:
  - `alive.js`, which gives an answer for every kind of thing the port draws.
  - `port-sound.js`, with the agents' voices, the tube, the box notes, the horns and the ambience for each time of the hour.
  - `click.js`, which is Robot Farm's file with the names changed and carries the `instructOff` rule.
  - `click.css`, which hides `.trial`.
  - `README.md` and `NOTES.md`.
  - `pictures/sim-check-output.txt`.
- New outside `port/`: `QUESTIONS.md` in the game folder and `game/NEW-WORDS.md`.
- `port.js` changed this session:
  - The balcony now has an east terrace.
  - Lamps have a `glow` and the lighthouse has a `wink`, for the toys.
  - Long Stay's column 8 is empty.
- Two scratch files of mine are still there: `port/.edit-r1.mjs` and `port/.demo-before-r2b.js`.

**Checks**
- `sim-check.mjs` gives "46 results came out and 0 did not."
- Every script passes the syntax check.
- `alive.js`, `port-sound.js` and `click.js` have not been run in a page yet, because no page loads them.
- The ledger's empty words are listed in `port/README.md`. They are 14 `clue`s, 3 `why`s and the card title.

**Questions in QUESTIONS.md**
- Choices I made that need a yes or a no:
  - I widened the balcony into a terrace, which is a design choice I needed for the closing.
  - That terrace spoils the Port Rush picture.
  - Long Stay's middle lane is now empty.
  - The quay shed is not a landmark, so the shed roof is only a stand-in.
  - How lamps and the lighthouse answer a click.
  - Things that are evidence answer with a sound only.
- Sizes from the briefs that cannot be met from the cameras the briefs give: Crane Scheduler, the agents' "face" sizes, Tally on the carrier, Agent Jobs, and Finn in the opening.
- Conflicts in the briefs: the light in Agent Jobs comes from behind the camera, the opening puts Atlas "at the foot of the tower at left" while the tower is behind the camera, Tally's hut sits in Long Stay, the hospital is behind Port Rush's camera, and the closing's flag is above the picture.
- Three points carried over from proving the results.

**Words**
- I wrote no sentence that a child reads.
- The words painted in the port all come from the plan.
- Florence's lines on the postcards are her working sentences from the briefs.


---

The shared house of Operation Surprise is built, and so are its eleven postcards. All of it is in /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/operation-surprise/house/ on the MacBook. Every page loads with no errors and the rules check passes. Four things fall short: five of the twelve people-size requirements across the cake, kitchen, guest-pass and countdown views cannot be met from the cameras the briefs give, the Mac's safety check refused three commands, some card names and sentences are still missing, and the Sensor Vision rings look gold rather than button yellow. I did not commit or push anything.

**What exists.** The house has two floors, a stepped solar roof, a tower with a lit lantern, an opening front door, a porch and a sliding bookcase. There is a glass Sun Room, and a full garden with the pond, greenhouse, apple tree, washing line, hedges, the farm fields, the lane and the bakery van. The rooms are furnished and the Sun Room can be dressed for the party. Glass parcel tubes run under the floors.
- **Light:** each level's hour has its own light, and every room has its own lamp.
- **Opening the house:** the doll's house opens in the direction's five ways, plus a sixth for the parcel-tube route.
- **People:** all eleven people and Turbo the tortoise have faces, poses and expressions, and they blink and turn to look.
- **Machines:** Nook's lamps and hub (with a clue shelf), and every device, each with its sensing shape, a yellow ring or grey outline, and a pink thread to the hub.
- **Things on the picture:** the Sensor Vision button and its effect, Nook's party hat on its china dish with 20 stripes and the ribbon, the clue-card flight, the said slip and the bubbles.
- **Logic and data:** the record with every level's ready-made value, the rules for Nook's guess, the discoveries ledger, the toy responses and the house sounds.

`nook-check.mjs` passes every check ("all proved"). It covers:
- every required Cake Smuggler result, across every combination of choices;
- the Guest Pass Dash rules about clue cards;
- the smallest and largest number of cards each level can add;
- the ready-made shelf: 4 cards when Surprise Countdown begins and 8 after it.

**Files, all in the house folder:** layout.js, mats.js, parts.js, house.js, sky.js, rooms.js, garden.js, tubes.js, folk.js, devices.js, vision.js, hat.js, said.js, nook.js, nook-check.mjs, record.js, discoveries.js, discovery-words.js, alive.js, house-sound.js, house.css, demo.html, demo.js, shoot.mjs and README.md. In the game folder I also wrote QUESTIONS.md, HANDOVER.md and game/NEW-WORDS.md.

**Postcards.** The final round is at 1280 by 720 in /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/operation-surprise/house/pictures/postcards-r3c/. Each file below is in that folder, and the measured heights are in pixels.

| File | What it shows | People's heights | Brief asks |
|---|---|---|---|
| opening.jpg | The porch at 10:00: Granny Wren on the bench, Juno with her clipboard, Teddy, Peep over the open teal door, the hat saying "Nook has 0 clues. Nook tells Dad at 12." | Granny 328, Juno 305, Teddy 224 | met |
| cake.jpg | The cutaway house from above the drive at 10:30, with the van, Juno and Teddy | Juno 39, Teddy 30 | 260 and 190 |
| kitchen.jpg | Route A from the hall doorway | Granny 372, Juno at the far door 138 | Juno 240 |
| vision.jpg | The same kitchen with Sensor Vision on: cooled light, yellow rings, pale cyan shapes, pink threads | as kitchen | as kitchen |
| passes.jpg | The ground floor from above at 13:30, porch at the bottom, Sun Room at the top, heads enlarged | about 36 to 48 | 170 on the porch, 90 inside |
| chain.jpg | The hall at 15:00, looking up the stairwell at the hub, with the light shaft | Juno 272, Teddy 142, Granny 313 | met |
| spill.jpg | About one and a half rooms of the front half, front wall away, at 16:30 | Juno 208 | met |
| countdown.jpg | The whole house as a doll's house at blue dusk, heads enlarged | 70 to 123 | 80 |
| party.jpg | The Sun Room at 18:10 with the cake, paper hats, lanterns and bunting | Dad 336, Juno 404 | met |
| slips.jpg | Proof for duty 6, below | — | — |
| map.jpg | The house map view | — | — |

`slips.jpg` proves duty 6 in the opening's view. It shows a discovery slip at the top, the said slip with Dad's and Nook's lines under it, a clue card beside the hat, and Sensor Vision switched on. None of them covers another. The text in that discovery slip is the description of D1 from `WORDS-NEEDED.md`, used only to show where the slip stands. A discovery slip of three lines pokes slightly above the top of the picture; that is the shared module's own placement.

The five openings are shown by kitchen (inside a room), passes (from above), chain (looking up), spill (front away) and countdown (the whole house). The contact sheet is /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/operation-surprise/house/pictures/postcards-r3c/sheet.jpg.

The earlier rounds are in the same `pictures` folder: postcards-t1, t2 and t3 are tests, and postcards-r1 and r2 are the first two rounds. postcards-r3 and r3b are empty, left by two runs that timed out because of a syntax error I had made, which I then fixed. I did not take the 1366 by 768 pictures, because that run was the one that timed out.

**Refused commands, written exactly in /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/operation-surprise/HANDOVER.md.** I did not retry or reword any of them.
1. A read-only look at the level kit's texture code and at my own materials file. Nothing waits on it.
2. A read-only look at the Guest Pass Dash brief. Because of this, the card names and sentences of Nook's Clue Chain, Secret Spill and Surprise Countdown in `nook.js` are partly mine or empty, and the Guest Pass Dash rule function in `nook.js` is a simple model. The level builders should check these against their briefs.
3. The syntax check of devices.js after its last small edit. The picture run that followed loaded the file in the browser with no page errors.

**Points for the director, all in QUESTIONS.md:**
- **East is on the right.** I mirrored the world so that, seen from the front, east is on the right, to match how the briefs describe their pictures. The Clue Chain brief still has the stairs and the kitchen doorway on opposite sides to this house.
- **Port.** The house was served on 8909, as this task said, not 8930 as the direction says.
- **Sun and opening.** The morning sun stands at 98 degrees, and I added the `tubes` opening for the parcel-tube route.
- **People sizes.** Five of the twelve people-size requirements across the cake, kitchen, guest-pass and countdown views cannot be met from the cameras the briefs give. The director needs to say whether those views move closer, use the close-up window, or draw the near people larger.
- **Ready-made records.** The ready-made results of Nook's Clue Chain, Secret Spill and Surprise Countdown in `record.js` are mine.
- **Sensor Vision label.** When the button is off, the words beside it say "Sensor Vision"; the direction gives no words for that case.
- **Discovery words.** All discovery sentences and the fact-card title W9 are missing, so the discovery module prints a warning in the console for each one.
- **Ring colour.** The rings look gold rather than button yellow, probably because of the darker ring drawn behind each one.
- **Van and hat.** The van is hidden after 11:00 and stands just outside the opening picture's right edge, where the opening brief wants it at the right edge. The hat is drawn on the page rather than as a model in the house.
- **Kitchen floor.** The tile grid on the kitchen floor still looks dense; my change to its tile size had no visible effect.


---

I built the shared place (the valley) of Rescue Crew on the MacBook, in /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/rescue-crew/. I built no level and changed no shared folder. I did not commit or push.

The last round of sample pictures was not rendered because the Mac's safety check refused the command. The script had run four times before without trouble (runs test1 to test4), so the newest pictures are older than my last changes, and the cards sample has never been rendered. This is waiting for the main session.

**What exists and works**

All the modules pass the syntax check. day-check.mjs proves all 25 results the briefs say must come out: 25 passed, 0 failed. Each result is listed in plain words in valley/README.md.

The postcard script renders all ten pictures at 1280 by 720 with no page errors, in about three seconds each. The test4 files are 48 to 128 KB each, and the contact sheet is 1960 by 1198.

**Files I created**

All of these are in /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/rescue-crew/:
- **The place:**
  - valley/layout.js holds the squares, places, roads, the brook, the snow posts, one camera and the people's places for each level, and the ground height.
  - valley/names.js holds what each person looks like.
  - valley/folk.js draws the people and Maple.
  - valley/machines.js draws Tally, Scout, Trundle, the snow posts, the plough, truck, van and bus, and the flags.
  - valley/station.js draws the coral station: its bays, the Call Room, the Map Room, the Override Room, the tower with its telescope and stove, and the beacon. Its clocks are digital.
  - valley/valley.js builds the whole valley, with the light for every hour, haze, falling snow, steam, stars and the moon.
- **The day and the record:**
  - valley/day.js holds the day's sums for levels 1 to 5, and valley/day-check.mjs proves them.
  - valley/record.js keeps the record on the device. It keeps the child's first answer, falls back to the briefs' ready-made values, and can make sample records.
  - valley/discoveries.js is the discovery ledger: 15 events and the picture for the fact card.
- **The cards:**
  - valley/cards.js and valley/cards.css draw the slip, Tally's lamps, a face, a note, a photo, the need card, the source card and openable paper. Openable paper has a yellow rim and a yellow tab, never a yellow ground. The smallest words are 14px and wrap rather than being cut.
  - valley/cards-demo.html shows every card at its smallest size, using only words quoted from the briefs.
- **Sound, toys and pressing:**
  - valley/valley-sound.js makes all the sounds in the browser and stays silent until the first press.
  - valley/alive.js makes every kind of thing the valley draws respond as a toy. A pressable thing always wins over a toy, and toys rest while an instruction page shows.
  - valley/click.js and valley/click.css mark what can be pressed with the shared effects and choose the one next press. An answer button is never the next press, and the instruct rule is carried.
- **Pictures and notes:**
  - valley/demo.html and valley/demo.js show the sample pictures.
  - valley/shoot.mjs takes the pictures on port 8911 and makes a contact sheet.
  - valley/README.md describes what each file gives and lists the 25 results.
  - HANDOVER.md, QUESTIONS.md and game/NEW-WORDS.md are new. NEW-WORDS.md says no new sentences are needed. The ledger waits for W50 to W81, which the director already lists in WORDS-NEEDED.md.

**Sample pictures**

The newest pictures are in /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/rescue-crew/pictures/test4/, with the contact sheet at pictures/test4/sheet.jpg. These were made before my last changes:
- **tower.jpg (level 0, 6:30):** the lantern room, looking out over the valley, with Ife, Tally, Maple and the telescope. After this picture I lowered the windows and moved the camera and the people.
- **call.jpg (level 1, 7:30):** the Call Room, with Sam and Tally, the rails on the right, and the yard, plough and truck seen through the glass. I judged it good.
- **carpark.jpg (level 2, 10:00):** low at the car park, with Kofi about 170px tall. I judged it good.
- **map.jpg (level 3, 12:00):** the crew around the snow table. The crew were about 100px in the contact sheet, and Tally was too big at the right; I have moved Tally since.
- **override.jpg (level 4, 14:30):** Ife sitting with Tally. Maple's head blocked the middle; I have moved Maple since.
- **command.jpg (level 5, 15:36):** the whole station front, with the rooms open and snow falling.
- **yard.jpg (level 6, 18:00):** the crew in a ring in the lit yard. I judged it good.
- **valley.jpg:** the valley map at 9:00. It was pale; the haze is now 0.45.

The full ten-picture set before that, including flying.jpg (Scout's flying view over the wood) and evening.jpg (the blue evening valley), is in pictures/test3/.

**In HANDOVER.md**

Item 3 is waiting. This is the exact command the Mac refused:

`NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/rescue-crew/valley/shoot.mjs --out=test5`

After it runs, copy pictures/test5/carpark.jpg to pictures/samples/carpark.jpg, then render `cards` again so the photo appears in the cards sample. You could instead render with `--out=samples`, which does the same.

Items 1 and 2 were also refused (a heredoc edit and an awk read). The same work was done with the ordinary tools, so nothing waits on them.

Because of the refusal, I could not finish the three rounds of improving my own pictures. Only one look-and-adjust round, on test4, was done.

**QUESTIONS.md (smallest choices, 17 items)**
1. The station is 17.6 units long, a little more than its three squares, and the tower stands over the middle.
2. The tower's view shows the bakery and the bridge, but Mill Pond is behind the tower.
3. The Call Room's glass looks south, not east as the brief says, because the station faces down the hill.
4. The rails' names and numbers are painted into the picture.
5. The bus is teal-green and cream.
6. The discovery sentences are empty until W50 to W81 are written, so the discovery module will warn. The module was not changed.
7. The builder's port is 8911.
8. Mill Lane runs from square (14, 9) along row 11 to the mill at (7, 12).
9. If nobody helps 3 Pine Row, Mrs Kaur fits the battery at 12:55, and the place still counts as waiting.
10. The "poor" sample record is my own reading of the closing level's brief.
11. In the Crisis Command picture the rooms are about 370 to 570px wide, not 600 by 250, so that the whole station fits.
12. Some people are smaller than the target sizes, because the picture area is about 530px high.
13. The tower's stove was moved into view, and its windows were made almost floor-length.
14. The day book keeps ids, not words.
15. The need card's time windows wrap onto a second line at 14px.
16. Tally's gauge looks a little like a clock face.
17. The final round of pictures was not rendered.

**For the design agent to look at:** once test5 exists, check whether the tower, override, map and valley pictures came out as intended, and check that the need card's wrapped words are readable in the cards sample.


---

I built Rocket Base's shared place (game 12) and its nine sample pictures on the MacBook. Everything is in `/Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/rocket-base/`. I built no level. I changed nothing outside that folder, including the shared folders, and I did not commit or push anything.

**What I made, in `base/`:**
- **The base itself:** `layout.js`, `mats.js`, `sky.js`, `folk.js`, `rocket.js`, `machines.js`, `base.js` (`buildBase()`, which lays out the whole base) and `rooms.js`. `rooms.js` builds the six inside places: the bunker, the hall, the cockpit, the top of the tower, Launch Control and the roof terrace.
- **Five test models with no three.js in them:** `engine-model.js`, `shake-model.js`, `compass-model.js`, `abort-model.js` and `wind-model.js`. `model-check.mjs` checks every result the briefs say must come out. All 35 checks pass.
- **The other shared files:**
  - `record.js` keeps the game's record on the device under `rocketbase.v1`. Every read and write is guarded, so the game still works if the device keeps nothing.
  - `evidence.js` chooses which version of each of the four Evidence Wall cards to show. It holds no sentences.
  - `discoveries.js` is the ledger for the discovery glass: 15 events, 100 points. `discoveries-check.mjs` checks it. The structure passes, but the check reports the ledger as not finished because what each discovery is for and its sentences are still empty.
  - `click.js` gives one next press, and nothing can be pressed while the instructions are open. `alive.js` makes every person, dummy, animal and machine answer the mouse like a toy, with no yellow and no outline. `base-sound.js` makes small sounds in the browser and stays silent until the first press.
- **Checks and pages:** `load-check.mjs` loads all eleven shared files in the browser, with no errors. Tick and the Compass answer a poke, and there is only ever one next press. `README.md` explains how a level uses the base. `demo.html`/`demo.js` show the sample views, and `shoot.mjs` renders them.
- **Also written:** `QUESTIONS.md`, `HANDOVER.md` and `game/NEW-WORDS.md` in the game folder, and one small change in `rooms.js`: the cockpit fuel gauge's usual band is now 50 to 100, to match the Compass model.

**The sample pictures:** All nine are 1280 by 720, and the last render reported every one saved with no page errors. They are in `/Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/rocket-base/base/pictures/samples/`, and the contact sheet is `sheet.jpg` in the same folder. I used all three rounds of improvement; the earlier rounds are in `pictures/test1`, `round1`, `round2` and `round3`.
- `opening.jpg`: looks in through the hall's east door from Base Road. It shows the Kestrel's lower half and the painters' corner. Zara, Tomas and the painters' lift are not in view.
- `engine.jpg`: inside the bunker in the evening. The sloped console shows the six labelled gauges, the junction box, the heat picture and the burn clock, with Gus, Imani and Tick.
- `shake.jpg`: the hall at 09:00, taken with a wide lens. It shows the shake table holding the Kestrel's top half, Priya on the lift, Zara and Tick.
- `nav.jpg`: the cockpit. It shows the numbered rings, Earth, the instruments, the Compass and Zara in her seat. Zara's suit glows too hot, and Tomas is not in view.
- `abort.jpg`: the top of the tower at 17:00, on an added deck beside the capsule. It shows Flump in the open hatch, Imani, Zara and Tomas. Tick is not visible.
- `count.jpg`: Launch Control before dawn. It shows the consoles, the Evidence Wall, the countdown reading 60:00 and the crew. Through the window only the Kestrel's fins can be seen.
- `closing.jpg`: the roof terrace at dawn after the launch. It shows the crew and the dummies with paper flags. The rocket's trail glares.
- `map.jpg`: the base map from high up. The hall is the largest thing and draws the eye.
- `signs.jpg`: the level signboards up close, with sign buttons laid over them. The turning outline round the next sign could not be clearly seen in the still picture.

**`HANDOVER.md` (two refused commands):** The Mac's safety check refused two commands. I did not reword, retry or work round either one; both are written there exactly as run.
- **The first** was a grep that would have read "The record" section of each level brief, and the lines of `BUILDER-RULES.md` and `DIRECTION.md` that name the shared files. Without it:
  - Only the record field `nav` is known to be exact. The other fields are marked "to be checked against the brief".
  - What each discovery is awarded for, and the order of the discoveries, are empty.
- **The second** was `ls` plus `sips` to re-check the sample pictures' files and sizes. Because of it I could not re-open the picture files at the end myself. The render log is the only check of their size, and no contact sheet was made at the end.

**The questions in `QUESTIONS.md`:**
1. **The opening's camera.** From the lawn nobody can see into the hall's east-facing door. I put the camera on Base Road and moved the Kestrel 4.5 units nearer the door, and the rocket and the people still cannot both be the sizes the brief asks for. Should the camera stand somewhere else, or should the door face the lawn?
2. **The Shake Test's camera.** The top half cannot be 470 pixels tall from six steps. I used the hall's far corner, a wide lens (field of view 78) and an upward lens shift. Is that acceptable?
3. **T-Minus 60's window.** From the back of Launch Control only the fins show through the window, and the faces on the crew screen cannot be 80 pixels tall. Should the camera move, the window grow, or the brief's sizes change?
4. **The Abort Drill's platform.** The top of the tower is too small for the brief's arrangement, so I added a deck beside the capsule. Is the deck acceptable?
5. **Engine Fire's distance and direction.** The bunker is about 17 units from the stand, not forty paces. From the bunker the sea is on the right, so the chute's flame goes right, not left as the brief says. Should the plot or the brief change?
6. **The Compass's fuel figures.** I chose these so that every result in the brief comes out: 3 per ring, 9.5 per ring flown sideways into the wind, and a usual band of 50 to 100.
7. **The Evidence Wall's card versions.** The names I gave the versions of each card are mine and must be matched to the writer's W119 to W139.
8. **The record and the discoveries.** Each level's builder must check its own record field and its three discoveries against its brief.
9. **Faults left in the pictures.** These are the faults listed under each picture above, left for the level builders.
10. **The sounds.** The sounds are small ones made in the browser, because the direction names only where sounds go. Music is the director's choice.

**Words:** I wrote no sentence a child reads. `game/NEW-WORDS.md` lists what is missing:
- the 15 discovery sentences and clues (W103 to W117);
- the fact card's title (W70) and text;
- the Evidence Wall's sentences (W119 to W139);
- the lines Tick prints on its paper;
- a label for the cockpit's fuel gauge.
