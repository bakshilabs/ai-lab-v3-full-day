# Wildlife Detective: the direction

Wildlife Detective is game 5 of the AI Lab, for children aged 8 to 12. This document is the whole direction of the game. One director made every decision of story, place, camera, light, activity, pace and sound, and builders build each level from the written direction without making design decisions of their own.

If you are a builder, read this document, then `BUILDER-RULES.md`, then `reserve/BRIEF.md`, then the brief of your own level in `levels/<n>-<name>/BRIEF.md`. Where a brief does not settle something, do the plainest thing that fits the rest, write it in `QUESTIONS.md` in your folder, and carry on. Do not improve, extend or reword anything.

Every word that a child reads in this direction and in the briefs is a placeholder written by the director. Every level shows the corner label "This is a trial level. Its words are placeholders."

## 1. The idea of the hour

The idea the child should leave with is this: **a machine's answer is a guess, even when the machine says it is very sure, so I check it against other evidence before I decide.**

At the end of the hour the child should be able to say three things in their own words. The first is that a machine can be very sure and wrong, and unsure and right. The second is that asking the same machine again is not a check, and that a check is a different kind of evidence, such as going to look, taking my own sample or asking a person who was there. The third is that the best explanation is the one that fits several kinds of evidence, not the one that a machine says most confidently.

The child never hears the words "uncertainty", "confidence" or "verification". The child plays them. The game must also be fair to the machines. They are right most of the time, they do in seconds what would take the ranger a week, and at the very end the child trusts one of them again because the evidence agrees with it. The lesson is to check, not to distrust.

## 2. The child's fantasy and the story

The child is a wildlife detective, called in by the ranger of Riverbend Reserve because the river has gone quiet. The angler who fishes at Kingfisher Pool has caught nothing for two weeks. The kingfisher has left its bank. Ripple the otter, who wears a small tracking tag, has stopped coming to the pool. Nobody knows why.

**What is really happening.** A floating water plant, which the game calls carpet weed, drifted into the corner of Kingfisher Pool by the Old Boat Dock about five weeks ago and has grown into a thick green carpet over most of the pool. Under the carpet the water is dark and has too little oxygen, so the fish have moved upstream to the Upper Riffle, and the animals that eat fish have followed them. The carpet is spreading downstream towards the Reedbeds. Nobody is to blame for it; a small piece can float in and grow fast. The cure is to put a floating barrier below the pool and pull the carpet out, and then the pool comes back to life within three weeks.

**The two explanations that are tempting and wrong.** The first is that a hunter is eating all the fish. There is a mink on the cameras, there is a heron, and one machine is very sure that it has seen a pike. The second is that the Old Pipe by the footbridge is making the water dirty, because it leaves a bright orange stain on the bank. The stain is only iron from a spring, and the water below it is clean.

**The machines.** Florence is the child's partner. She sets up every check, fetches the field guide and the older pictures, measures what the child collects, and reports exactly what a check showed. She is never wrong, never unsure, and never guesses. Three other machines work in the reserve, and they are the ones that guess.

- **Spotter** is the reserve's recogniser. It looks at every photograph from the trail cameras, the underwater cameras and the survey drone, and it writes a name on each one and says how sure it is. Spotter looked through four hundred photographs from last night and picked out the eight with something in them, which is real help. Spotter is also the machine that writes the reserve's weekly report.
- **The Tracker** receives the signal from Ripple's tag and draws where she is. It also draws the way it expects her to go, which it works out from where she went on earlier nights.
- **The buoys** are four floating posts in the river that measure the water and report it to the Boathouse Lab.

**How the machines go wrong.** Each kind of mistake appears once, in a different level, so that the child meets the idea from a new side each time.

1. Spotter is very sure and wrong: it calls a sunken branch a pike (level 1), and from the air it calls the carpet of weed a meadow (level 4).
2. Spotter is not sure and right: a blue blur really is the kingfisher (level 1).
3. Spotter is not sure and wrong: a blurred mink is labelled as an otter (level 1).
4. Spotter answers although the picture cannot show the answer: it says "No animals" about a picture that is simply too dark (level 1).
5. The Tracker's guess comes from the past and fails because the place has changed (level 2).
6. The Tracker fills a gap in the signal with a guess (level 2).
7. A buoy with a fouled sensor gives the same wrong reading however often it is asked (level 3).
8. Spotter's report names the cause that it stated most confidently, not the cause that the evidence fits best (level 5).

**How Florence helps the child check.** Florence never says "Spotter is wrong". She says what Spotter said, offers the checks that exist, and reports what each check showed. The checks are always of a different kind from the machine's answer: the field guide, the next photograph from the same camera, a walk at dawn to the place itself, the child's own sample of water, lifting the buoy out to look at it, the drone flying low, and the word of the angler who was there. Wherever Florence says a number, that number is read from the same value as any counter on the screen, so the two can never disagree.

**How sure a machine is** is always shown in the same way: five small round lamps in a row, of which one to five are lit, with words beside them. One or two lamps mean "Not sure", three mean "Quite sure", and four or five mean "Very sure". There are no percentages.

**One visual grammar runs through the whole game.** Everything a machine guessed is drawn in violet and with dots: Spotter's labels, the Tracker's expected route, the buoys' readings. Everything the child saw, collected or decided is drawn solid in the child's own colour, which the child chooses in the opening from coral, turquoise, sky blue and rose. A child can therefore see at a glance, on every screen and on the reserve map, what is a guess and what is their own evidence.

## 3. The place: one reserve, built once

Riverbend Reserve lies along Eco Town's river, from the town's southern edge to the coast, exactly where the owner's world map puts game 5. The roofs and wind turbines of Eco Town stand on the northern horizon, Robot Farm's fields lie beyond the western fence, and the sea closes the south. The reserve is built once, in `reserve/`, and every level and the reserve map use it. No level builds land, water, an animal or a person of its own. The full brief for its builder is `reserve/BRIEF.md`; this section is the design.

### The grid

The reserve is 32 squares from west to east (columns 0 to 31) and 24 squares from north to south (rows 0 to 23). A square is 6 units, as in the earlier games. The river enters in the north at column 16 and winds south to the sea. It is two squares wide in most places, seven squares wide at Kingfisher Pool, and opens to ten squares at the estuary.

### The named places, from north to south

- **The North Gate and the Ranger Station** (column 12, row 2, on the west bank). A long timber cabin with a green stepped roof, a porch, a stove pipe and warm windows. It is the home of the case board.
- **The Wildflower Meadow** (columns 4 to 9, rows 4 to 9). Long grass with white, pink, purple and blue flowers. Two roe deer and some hares live here.
- **The Wet Wood** (columns 22 to 28, rows 3 to 9, on the east bank). Alder and willow standing in shallow water, with ferns. Hoot the owl and a badger live here.
- **The Upper Riffle** (columns 16 and 17, rows 3 to 5). Shallow, fast, clear water over pale stones under alder trees. This is where the fish have gone.
- **The Boathouse Lab** (column 13, row 8, at the west end of the footbridge). A small floating timber lab with an awning, a test bench, a rack of bottles and the screen of the buoys.
- **The Footbridge** (columns 15 to 17, row 7). An old stone arch with a wooden rail.
- **The Old Pipe** (column 18, row 8, on the east bank just below the bridge). A rusty pipe with a bright orange stain running down the bank into the water.
- **The Otter Holt** (column 13, row 10, on the west bank). The roots of a great old willow, with a dark doorway at the water.
- **Kingfisher Bank** (column 19, row 10, on the east bank). A small sandy cliff with a round nest hole and a bare perching branch over the water.
- **Alder Brook and Brook Landing** (the brook comes in from the west edge at row 12 and joins the river at column 13; the landing is a small wooden stage at column 9, row 12). The brook is cool and clear. The child arrives along it.
- **The Fork** (column 13, row 12). The place where the brook joins the river, just above the pool.
- **Kingfisher Pool** (columns 13 to 19, rows 13 to 16). The wide, slow heart of the reserve. The **angler's jetty** is on its north-west shore (column 12, row 13), the **Hide**, a timber bird hide on stilts with a long shuttered window, is on its west shore (column 11, row 15), and the **Old Boat Dock**, a rotten jetty with a sunken rowing boat, is in its north-east corner (column 20, row 13). The carpet of weed spreads from the Old Boat Dock over the eastern and southern two thirds of the pool, with a tongue reaching out of the pool's southern end.
- **The Lookout Oak** (column 7, row 16). A very old oak on a knoll west of the pool, with a timber platform in its branches and the perch of the survey drone.
- **The Reedbeds** (columns 14 to 18, rows 17 to 19). Tall reeds with a boardwalk. Nib the water vole lives here.
- **The Salt Marsh, the Estuary and the Sea** (rows 20 to 23). Winding creeks, a sandbank with a seal on it, pale dunes and the open sea.

### The fixed points of the machines

There are six cameras: C1 under water at the Upper Riffle, C2 on the Footbridge, C3 at the Otter Holt, C4 under water beneath the angler's jetty in Kingfisher Pool, C5 at Kingfisher Bank, and C6 on the boardwalk of the Reedbeds. Each camera on land is a small box with one glass eye on a short post with a measuring stick painted in bands beside it. There are four buoys: B1 at the Upper Riffle, B2 at the Fork, B3 in Kingfisher Pool and B4 at the Reedbeds. There are six sampling points: S1 Upper Riffle, S2 below the Old Pipe, S3 the mouth of Alder Brook, S4 Kingfisher Pool, S5 the Reedbeds and S6 the Estuary.

### The people

Nobody has a name; each is called by what they do, as in Sky Routes.

- **The ranger** is a woman in a green jacket and a wide-brimmed hat. She is the child's guide and is in every level.
- **The angler** is an old man with a red woollen hat and a folding stool. He noticed the quiet first, and his word is a piece of evidence.
- **The river scientist** is a man in a blue waterproof coat who runs the Boathouse Lab.
- **Two volunteers** are young people in waders who help in the final challenge.
- **The family** from Eco Town (the kit's three people) arrive with the child and are there at the opening, the case board, the rescue and the closing.

### The animals

- **Ripple** is the otter with the tag. In the closing she has two cubs.
- **Flash** is the kingfisher, bright blue above and orange below.
- **Old Grey** is the heron.
- **Dart** is the mink, half the size of an otter, dark, with a pointed face.
- **Nib** is the water vole, with a round face and small ears.
- **Hoot** is the tawny owl.
- There are also a shoal of spotted brown trout, sticklebacks, a coot that walks on the carpet of weed, frogs, blue dragonflies, two roe deer, hares, a fox, a badger, ducks, swans in the estuary and a seal on the sandbank.

Animals are drawn in the block style with real character: eyes, ears, tails and a recognisable outline. Any animal that the child must recognise is at least 100 pixels across at the moment it matters, and any animal seen from a high camera or on the reserve map is drawn at two and a half times its true size.

### The look

The look is the block style of the earlier games (big plain blocks, few colours, hard-edged forms, stepped roofs) carried into wild country, with every effect the kit offers turned on: soft shadows, haze, glow, moving water with reflections, and mist that drifts. It must be the most beautiful game so far, and it must not look like any town.

- **Colours of the land.** Deep and fresh greens, the brown and silver of timber, pale stone, dark peat banks, reeds the colour of straw-brown, and water that takes the colour of the sky. The carpet weed is a flat, slightly sickly bright green that no other plant in the reserve has, so that it looks wrong as soon as it is seen clearly.
- **No yellow in the picture.** Yellow fill means "this can be clicked" and nothing else. The sun and its light are peach, rose and amber, never yellow. No flower, bird, fish, coat, boat or leaf is yellow. Lamps and windows glow amber-orange.
- **Violet is kept for machine guesses**, and the child's four colours (coral, turquoise, sky blue and rose) are kept for the child's evidence. Nothing else in the reserve uses those five colours strongly, except that Flash is blue and orange as a kingfisher must be.
- **The season** is early summer: full leaves, flowers in the meadow, long light evenings.
- **Water** is the star. It moves, it reflects sky, trees and people, it rings where a fish rises or rain falls, and it is visibly different in each place: fast and glittering at the riffle, clear and brown at the brook, flat and dead under the carpet, wide and silver at the estuary.

### The light and weather through the story

The story covers four days and one morning three weeks later. Each level has its own hour and weather, and the reserve gives a ready look for each one.

- `dawn-mist`: 05:40, low rose sun, thick white mist lying on the river (the opening).
- `night`: 03:30, a blue moonlit night with stars, glow-worm lights in the grass, and warm lamp light inside the Hide (level 1).
- `dawn-clear`: 05:50, the first clear pink light, used for the dawn walk at the end of level 1.
- `dusk`: 20:40 to 21:20, an amber evening sinking to deep blue with the first stars (level 2).
- `rain`: 12:30, soft steady rain, silver-grey light, rings all over the water, wet shining timber (level 3).
- `after-rain`: 17:00, broken cloud with shafts of peach light, wet land glinting, long shadows (level 4).
- `evening-indoors`: 19:30, a blue dusk in the windows and amber lamp light inside the Ranger Station (level 5).
- `sunset`: 20:00, a rose and peach sunset reflected in whatever water is open (level 6).
- `dawn-bright`: 05:30 three weeks later, a clear, fresh, brilliant morning with dew (the closing).

Any clock or date that the child reads is shown in figures.

## 4. The arc of the hour and how the reserve changes

The reserve map is the child's home between levels (section 6). It begins almost hidden: the first time the child sees it, white mist covers the river below the footbridge, and only the Ranger Station and Brook Landing are clear. The mist is the picture of not knowing yet. Every level clears mist from the part of the reserve that the child investigated in it, adds the child's evidence to the land in the child's colour, and moves the light on to that level's hour. By the end of level 4 the whole reserve is clear and the carpet of weed can be seen for what it is. Level 6 removes the carpet, and the closing brings the animals back.

The second visible change is life. At the start the map shows fish rings, the heron, the kingfisher and the otter only on the upper river, and nothing moves on Kingfisher Pool. A child who looks carefully at the map can see the answer early. At the end life is everywhere.

The through-line that Florence speaks at the start of each level is the growing pile of evidence: "We have one kind of evidence", then two, then three, then four, then "We have a case".

## 5. The levels

Each level is a different place, camera, hour, kind of mouse activity and kind of result display. The times add up to 49 minutes. About 4 minutes go on the reserve map and the arrivals between levels, and about 7 minutes are left for the teacher's question from the brief: "What evidence made you trust, question or reject an AI answer?"

- **Step 0, The Quiet River (3 minutes), folder `levels/0-the-quiet-river`.** The child rides in by boat from Robot Farm at a misty dawn, chooses a colour, and compares the pool this morning with the ranger's photograph from last spring by clicking what is missing. It differs from the others because it is the only level seen from a boat at water level in mist, and its result is a pair of pictures with empty outlines.
- **Step 1, Night Cameras (7 minutes), folder `levels/1-night-cameras`.** In the lamp-lit Hide at night the child goes through Spotter's eight photographs, checks the ones that deserve it, and at dawn opens the shutter and goes to look at the real places. It is the only indoor night level with a close camera on a screen and faces, the activity is looking closely and comparing, and the result is a wall of pinned photographs in two rows.
- **Step 2, Follow Ripple (7 minutes), folder `levels/2-follow-ripple`.** At dusk the child rides in the bow of the ranger's canoe behind the otter and chooses at each stop whether to follow the Tracker's guess or the signs on the water. It is the only level that travels through the reserve at water level, the activity is choosing a way and looking for signs, and the result is two glowing routes drawn on the river with three picture postcards.
- **Step 3, Rain on the River (7 minutes), folder `levels/3-rain-on-the-river`.** In soft rain at midday the child dips a bottle into the river at chosen points and tests the water at the bench of the Boathouse Lab, then settles a disagreement with Buoy 3. It is the only level in rain and the only one with hands-on tools, the activity is dragging a dipper and bottles, and the result is a rack of real tubes standing in the order of the river.
- **Step 4, The Whole Picture (7 minutes), folder `levels/4-the-whole-picture`.** After the rain the child sends the survey drone up from the Lookout Oak, switches the four kinds of evidence on over the real land, finds Spotter's "meadow" on the water, and pulls a ring of light round the trouble. It is the only level seen from high above, the activity is switching layers and dragging a ring, and the result is a ring with four threads that light for each kind of evidence it explains.
- **Step 5, The Case Board (7 minutes), folder `levels/5-the-case-board`.** In the evening, inside the Ranger Station with everyone gathered, the child pins evidence cards under three theories with string, stamps one machine answer as not trusted, and presents the case. It is the only level among a room full of people, the activity is dragging cards and a stamp, and the result is three theory cards that hang higher or lower by the weight of evidence.
- **Step 6, The Rescue Plan (7 minutes), folder `levels/6-the-rescue-plan`.** This is the final challenge. At sunset on the pool the child chooses what the crew will do, places one floating barrier, rakes the carpet out, and then watches three weeks pass. It is the only level with physical work on the water and with time passing, and the result is the pool itself after three weeks with three small proofs.
- **Step 7, The River at Dawn (4 minutes), folder `levels/7-the-river-at-dawn`.** Three weeks later the child walks the bank at a brilliant dawn, greets each animal that has come back, and fills the last page of the detective's notebook with what they trusted, questioned and did not trust. It is the only level that is a slow walk on land, and the result is the child's own notebook page.

The order is fixed the first time through: each level opens the next. Any finished level can be played again from the map.

## 6. The journey in and the reserve map

**The journey in.** The game opens on the world map of twelve games, reusing the journey module from `../city-streets/journey/` as Sky Routes did, with Wildlife Detective's plot glowing. The child then travels from Robot Farm to the reserve by water: a small flat-bottomed electric boat leaves the bank of Alder Brook at the edge of Robot Farm's fields and glides east down the brook, low between the banks, into the mist of the reserve. The ride lasts about 12 seconds and ends at Brook Landing, where the opening begins without a cut. Robot Farm ends at its harvest supper at night, so the ride begins the next morning before sunrise: the world map shows Robot Farm as finished, the boat waits where Alder Brook leaves the farm's fields, and the sky lightens during the ride. Robot Farm also opens in dawn mist, in a farmyard; this opening must not resemble it, which is why it is seen from a boat on the water and the mist lies on a river. Power City's direction starts its own journey from this reserve's North Gate at the bright dawn of the closing.

**The reserve map** is the reserve itself, not a drawing of it, seen from a camera above the North Gate that looks south down the whole winding river to the bright sea. The river fills the middle of the picture, the Ranger Station is large in the near left, and only a thin band of sky shows at the top. The camera drifts very slowly and stops completely while the pointer is over anything that can be clicked.

- **Signs.** Each level has a plate at least 64 pixels high on a thin post at its own place: the opening at Brook Landing, Night Cameras at the Hide, Follow Ripple at the Otter Holt, Rain on the River at the Boathouse Lab, The Whole Picture at the Lookout Oak, The Case Board at the Ranger Station, The Rescue Plan at the angler's jetty and The River at Dawn at Kingfisher Bank. A plate is filled yellow and nods when its level is open, white with a tick when it is done, and grey with a small lock when it is not yet open. A locked plate says which level to play first. No plate may touch another plate, a face or an animal that matters.
- **What each level adds.** The opening adds a pennant in the child's colour on the Ranger Station and clears the mist at Kingfisher Pool's near shore. Night Cameras lights the six cameras and stands a small pinned photograph beside each, showing what the child decided, and clears the mist round them. Follow Ripple draws the Tracker's guess in violet dots and Ripple's true way solid in the child's colour, and moors the canoe where the child stopped. Rain on the River stands a small tube at each point that the child sampled, leaves an untested point marked "Not tested", shows Buoy 3 as the child left it, and brings a passing shower. The Whole Picture clears all the remaining mist, lays the child's ring on the land with its lit threads, and from then on the carpet of weed is plainly seen. The Case Board lights the Station's windows and flies a second pennant with the picture of the theory the child pinned. The Rescue Plan shows what the child's kept plan did: the barrier where the child put it and open water in the pool, or the carpet still there and larger if another plan was kept. The River at Dawn brings back the animals to the pool and sets the map in bright morning for good.
- **The newest change arrives.** When the child comes back from a level, the map first shows the reserve as it was, then after a moment a chime plays and what the level changed arrives over two seconds, and the light moves on. Florence's sentence under the map names the newest change.
- **The map always tells the truth.** The map is drawn from the record alone, every time it shows, and each level writes only its own part of the record. When a child plays a level again and keeps something different, the map changes to match. Florence's sentence on the map is built from the same record.
- **The people and animals on the map** stand at three times their size, and resting the pointer on one opens a short speech sign or makes the animal do its own small action.
- **The final challenge stays open** until the pool has been cleared. If the child leaves The Rescue Plan having kept another plan, its plate stays yellow, the carpet stays on the map, and Florence says so plainly.

The joined game and its map have their own brief in `game/BRIEF.md`.

## 7. Sound and music

The reserve should be the best-sounding game so far, because a wild place is mostly heard.

- **The kit's three recordings** are used as everywhere: the note for a press or a placement (a little higher for each further piece placed), the ding for a good result, and the short tune at the end of a level.
- **The reserve's own sounds** are made in the browser with no sound files, in `reserve/reserve-sound.js`, in the way that Sky Routes' `sky-sound.js` was made. It gives a bed of ambience for each look and a small voice for each thing. The ambiences are: running water that is louder at the riffle and almost silent at the pool, a dawn chorus of several bird phrases, night with crickets, frogs and a far owl, rain on water and on a timber roof, wind in reeds, and the sea at the estuary. The small voices are: the kingfisher's thin whistle, the otter's chirp, the heron's croak, the owl's hoot, a frog's plop, a fish's rise, a paddle's dip, a bottle's glug, the drone's soft hum, rope and timber creaks, pins and stamps on a board, and wet footsteps. No sound is harsh or frightening.
- **The quiet is evidence.** Kingfisher Pool under the carpet has almost no sound: no rises, no birds, only a faint wind. Every level that goes there lets the child hear that. When the pool is cleared the sound comes back before the animals are seen.
- **Music** belongs to the joined game, not to the levels, and uses the existing music module and the owner's four pieces without adding files. Flowerbed Fields plays quietly on the reserve map (volume 0.12) and in the opening. Summer Sunday plays quietly in the closing. Levels 1 to 6 have no music at all while they are being played, only the reserve's own sounds, because the night, the dusk and the rain are their music. The owner has not chosen music for this game, and the notes of the joined game must say so.
- Sounds start only after the child's first press.

## 8. Aliveness and buttons

**Everything the child can see answers the mouse**, whether or not it is a button (owner, 7 December 2026).

- An animal turns its head towards the pointer when the pointer rests on it, and makes a small movement. When it is clicked it does its own action with its own sound: the heron takes a slow step and croaks, a frog jumps and plops, the otter rolls and chirps, a deer lifts its head and flicks an ear, the owl turns its head right round and hoots, a duck dabbles, the seal lifts a flipper.
- A person turns to the pointer and smiles, and waves when clicked.
- Water rings where it is clicked, with a soft plink. Reeds and long grass bend away from the pointer and rustle. A tree shivers and drops a leaf. A lamp flickers brighter. A boat rocks. Mist curls aside.
- Furniture of the screen answers too: a card lifts and tilts under the pointer, a photograph straightens, a bottle chinks.
- These answers never change the game, never count as a decision, never move the camera and are never yellow.

**Buttons and clickable places.**

- Anything that the child can click to make the game go on, choose or place is filled yellow, and it is the only yellow in the picture. A button lifts by two pixels and brightens under the pointer and sinks with a tick when pressed.
- A target in the scene is a filled yellow ring or plate at least 56 pixels across, lying on the ground or the water, and its name stands beside it, never on top of it or of the thing being dragged.
- Each screen has one clear thing to do, and Florence's sentence says it.
- Nothing ever appears under a pointer that is being pressed, and no new button appears where the last button was until half a second has passed.
- The camera never moves while the child is dragging anything, and a thing that must be clicked never moves faster than a slow walk.
- A dragged thing snaps to the nearest target within 60 pixels, and a drop anywhere else returns it gently to where it came from with a soft sound. Every drag can also be done as two clicks: click the thing, then click the target.

## 9. The furniture of the screen

The picture is on top and the paper band is underneath, as the kit gives them. Florence, one sentence of instruction and the tools of the level sit in the band, so that nothing covers the scene. The top-left pill names the game and the level ("5 Wildlife Detective, Night Cameras"). The pile of evidence is shown in the top-right pill as four small pictures (a photograph, a paw print, a tube and a map) that fill in as levels 1 to 4 are done; it is not a score and has no numbers. The smallest text is 14 pixels. Everything fits at 1280 by 720, 1280 by 680 and 1024 by 768. Words are never cut, covered or shortened; a sign, button or bubble is made larger or wraps.

## 10. The record

Every level reads and writes one record in the browser's local storage, called `wildlife.v1`. Each level writes only its own part, and never copies another level's part into its own. The parts are: `colour` (the opening), `quiet` (what the child found missing), `cameras` (the child's answer, the checks used and the truth for each of the eight photographs), `ripple` (the choice at each stop, the places looked at, the postcards and the answer), `water` (the points sampled in order, their readings, and what the child did about Buoy 3), `picture` (the new label, the ring's place and size, the threads lit and the direction), `board` (where each evidence card is pinned, the machine answers stamped and the reason linked to each, and the theory pinned), `rescue` (the plan kept, the barrier's place, the rafts pulled and whether the pool is clear) and `dawn` (the animals greeted and the notebook page). Each level can be opened by itself with a ready-made record of the levels before it, which the brief gives as the sample path of those levels.

## 11. The technical frame

- Everything is under `docs/redesign/concepts/wildlife-detective/`. The shared reserve is in `reserve/`, each level is built in the folder that holds its brief, and the joined game is in `game/`.
- A level has `index.html`, its own scripts, `play.mjs`, `mouse.mjs`, `pictures/` and `NOTES.md`. It uses the level kit (`../../../level-kit/`) for the page, the band, the stage, the blocks, the effects and the three recorded sounds, and it does not use the kit's `flow.js`, because these levels do not follow Eco Town's order of steps. three.js is loaded as the kit loads it, with no other library and no build step.
- Every level honours `?speed=N`, `?at=<name>` (to open a later step for checking, with the names its brief lists), `?ready` (to start with the ready-made record of earlier levels), `?fx=on` and `?plain`.
- Every level tells the page that holds it when it ends, exactly as in Sky Routes, with the message name `wildlife` in place of `skyRoutes`, and honours `?next=<words>`.
- Every level puts `window.wild` on its page with `step`, `record()`, `counts` and what its brief lists.
- **Trying again is part of every level.** After a result there is one clear button to change something and run it again, as often as the child likes. Earlier tries stay on show in the level's own result display and can be shown again. A repeat of anything that only plays, such as a glide or the passing of three weeks, runs at twice the speed, and Florence says so. What is on show when the child goes on is what is kept.
- **The four counts.** Each level's play script prints: presses that only move the story on (at most 6), real decisions (at least 5), the longest wait in seconds with nothing to do (at most 12), and the seconds until the child's first action is possible (at most 30).
- The ports are: the reserve 8870, levels 0 to 7 on 8871 to 8878, and the joined game 8879.
- The recording machine draws in software at about one picture a second. Every timing is worked out from the clock, never from the number of pictures drawn. One recording runs at a time.

## 12. What must never happen

- Florence is never wrong, never unsure, and never the one who guessed.
- No budget, score, stars, points, timer or failing. A count on the screen is evidence about the river, never a mark for the child.
- Nothing is yellow except what can be clicked.
- No animal is hurt, trapped or frightened on screen. The mink is not a villain; it is simply another animal that lives here.
- No one is blamed for the carpet weed, and neither Eco Town nor Robot Farm is the cause of anything.
- The child is never told an answer that the child could find, and is never left believing something false: when the child keeps a belief that the evidence does not fit, the reserve shows what follows, and the child may try again.
- The machines are never mocked. They are useful, they are usually right, and they need checking.
