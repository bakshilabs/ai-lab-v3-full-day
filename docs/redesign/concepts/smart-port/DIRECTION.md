# Smart Port: the direction

> **Revised on 14 December 2026** to agree with `docs/redesign/GAMES-7-12-UPDATE.md`, which lists what the owner changed in games 1 to 6 after this document was first written. A builder who reads this direction, `BUILDER-RULES.md` and the level's own brief builds to the new standard. If a builder still finds a place where these documents and the update disagree, the update wins, and the builder notes the place in the level's `QUESTIONS.md`.

This is the written direction for game 10 of the AI Lab, for children aged 8 to 12, designed mainly for ages 10 and 11. It is the fourth game of chapter 2, "Bring the City to Life". One director made every decision here: the story, the place, the cameras, the light, the activities, the pace and the sound. Builders build what is written and make no design decisions of their own.

The words for the child in these documents are working words. A Sonnet 5.5 writer writes the final words, and nobody else writes or rewords a sentence that a child reads. The sentences that the plan still needs are listed in `WORDS-NEEDED.md` in this folder, each with its place and what it must say. Nothing on any screen says "trial" or "placeholder": no corner label, no start screen and no closing screen carries such a note. Nothing here is built yet. The owner said on 14 December 2026 that Opus builders start once this revision is finished.

The earlier games were about one machine at a time: a town plan, a shuttle, an autopilot, a farm robot, a camera, a forecaster. Smart Port is the first game about a team of machines. Its pictures are therefore full of things being passed from one to another: a box from a crane to a carrier, a paper slip from one agent to the next, a message whistling through a glass tube. The child's eye should always be able to follow one thing as it changes hands.

## 1. The idea of the hour

A big job is done better by a team of specialist machines than by one machine that tries to do everything. But a team works only when three things are clear: who owns each job, what each one must tell the next when it hands the work on, and which few decisions the machines must bring to a person.

At the end of the hour the child should be able to say, in their own words: "One computer could not run the whole port, so I gave each job to the agent that fitted it. When a box went wrong, no agent had been lazy. The message between two agents had left something out, or a job had no owner. I mended the message. Some decisions the agents must not take alone, and I chose which ones they had to bring to me."

The child never hears the words "multi-agent", "delegation" or "interface". The child plays them.

The teacher's question for the class discussion is the one in the owner's brief, in plain words: "Which jobs were good to give to the agents, and where did the team go wrong?"

## 2. The child's fantasy and the story

The child is the new shift leader of Smart Port, the harbour where everything the city needs comes ashore: books, bicycles, ice lollies, paint, parts for the rocket, medicine for the hospital. The harbour master, Marla, is handing over the day shift. Until today one old port computer, Atlas, has done every job by itself, and the port is choked with waiting lorries. This morning four new specialist agents have arrived. They can each do one kind of work very well, but they have never worked together.

The child works one day shift, from a blue dawn to a lit-up night. In the morning the child builds the team, sorts the first boxes and makes one shared plan for the cranes. In the afternoon a sea fog comes down, a box goes missing, and the child walks back along the message tube to find where the message went thin. At sunset the fog lifts, a ship arrives two hours late with medicine on board that the hospital needs tonight, the wind rises, and the child must decide which decisions the agents may take alone and which they must bring to a person. The hour ends at night on the tower balcony with the port working by itself below.

The through-line the child can feel is one box. In the opening the child chooses a house flag and chooses what is inside one box of their own, which carries that flag on its doors. The box arrives on the first ship. It is the box that goes missing in the fog. When the child has mended the message it leaves on a lorry for the city, and in the closing a photograph comes back down the tube showing it being opened under the clock tower in City Streets.

## 3. Which machines make the mistakes, and what Florence does

Florence is never wrong. The owner settled this again on 7 December 2026. In this game every mistake, gap and muddle belongs to the port's own machines, or to a message between them, or to a job that nobody was given. Florence is the child's partner. She opens the messages with the child, shows what each agent was told and what it did, sets up every test, and counts honestly what happened. Florence never proposes where a box should go, never books a crane, never guesses what is in a box, and never says how sure she is. Wherever the owner's documents have "an agent proposes" or "Florence suggests", the proposing is done by one of the agents below.

### The five machines

All five have a screen for a face with two big eyes and a mouth, one signal flag on a short staff, and the child's house flag painted on the side once the opening is done. Their eyes follow the pointer whenever they are not working. None is frightening and none is clever-looking. They are keen, literal and proud of their own job.

- **Atlas** is the old port computer. Atlas is a wide cabinet of grey-green enamel on small wheels, with two tape reels for cheeks, brass corners and nine little arms that each hold a job tag. Atlas is not bad at any job. Atlas can only look one way at a time, so when it does every job, every job waits. After Agent Jobs, Atlas is given the one thing it is best at, keeping the Port Board that everyone reads, and it is visibly happier.
- **Beacon** talks to the ships. Beacon is a slim white robot with a round lamp for a head and sea-green trim, and it stands on the signal mast at the corner of the quay. Beacon can see the sea, the tide and the berths, and it has no arms.
- **Lofty** runs the three cranes. Lofty is tall and thin with long arms and coral-red trim, and it rides in a crane cab. Lofty can see the ship and the quay under the cranes, and nothing behind them.
- **Tally** runs the yard. Tally is square and sturdy with violet trim and rides a straddle carrier, which is a tall machine on four legs that picks a box up from above and carries it. Tally can see the yard and the three set-down pads, and it knows where every box stands.
- **Rumble** runs the gate. Rumble is a low, wide robot on six wheels with orange trim and a barrier pole for one arm. Rumble can see the gate and the road, calls the lorries and loads them.

### How the port really runs (the same in every level)

This is real, not acted. One small shared piece of code, `port/sim.js`, decides what happens to every box from what the child set up, so what the child chooses truly changes what happens.

- **The slip.** Every box has a number painted on its doors, such as "07", and a paper slip that travels with the work. A slip has the box number at the top and four lines, each with a small picture: "Inside" (what the box holds), "Goes on by" (lorry, ship or hospital boat), "Leaves at" (a time in figures) and "Take care" (none, keep cold or keep apart). Beacon writes each slip from the ship's own list.
- **Each agent reads only what it needs and does exactly what the slip says.** Lofty reads the number. Tally reads "Take care", "Goes on by" and "Leaves at" and chooses a row by a fixed rule: keep cold goes to the Cold Row, keep apart goes to the Safe Bay, a box that goes on by ship goes to the Ship Row, a box that leaves within the hour goes to the Fast Lane, and every other box goes to Long Stay. A line that is blank is read as "none" or "no hurry". Rumble reads all four lines, calls the right kind of lorry at the right time, and stops if the number on the box is not the number on the slip.
- **A job is done only by its owner.** Every job in the port is a wooden job tag. A tag hangs on one hook, so a job has one owner. An agent given a job that does not fit what it can see and reach does not do it and raises its flag. A job on nobody's hook is not done at all.
- **Hand-offs are messages.** When an agent finishes its part it sends a message to the next agent. The next agent knows only what the message says.
- Each brief gives the numbers and the results that must come out. The builder of the port writes `port/sim-check.mjs`, which a plain Node run uses to prove every one of them. If a result does not come out with the numbers in the brief, the builder changes a number by the smallest amount that makes all of them come out, and writes the change in `QUESTIONS.md`. That is tuning a number, not a design decision.

### How the child sees the team think (the same in every level)

- **The message tube.** A clear glass tube with brass joints runs through the whole port: from Beacon's mast along the quay to Lofty's station at the foot of the cranes, north through the yard to Tally's hut, north again to Rumble's gate, with a branch to the control tower. Every message is a small canister that whistles along the tube with a light inside it, so that a child can see a hand-off happen. A canister that is a question for a person carries a small blue-and-white flag. The tube is the picture of the idea of this game.
- **The hand-off card.** When the child clicks an agent's tube station, a card opens with three panels side by side: "What Tally was told", which is the slip or message that arrived; "What Tally did", which is a replay of about three seconds drawn in pale see-through blue over the real scene; and "What Tally told Rumble", which is the message that left. Florence's sentence beside it says in words what the three panels show. This card is how the child inspects every mistake, and it is the most important screen furniture in the game.
- **The signal flag.** Every agent has one flag on a short staff. With the flag down, the agent has what it needs and is working. With a blue-and-white flag up and a question mark on its face, the agent has stopped and is asking a person. An agent that stops and asks is doing the right thing and it is never counted as a mistake. There are no percentages and no other states.
- **A thing that deserves another look wears a teal dashed ring**, which is the same ring that the instruction pages use to point at something. The ring says "look here again" and never says what is wrong. Red is not used. The mark for a poor result is a small cross of a different shape from a tick, with its own word, and it comes only after the evidence. Nothing that went wrong is ever yellow.
- **The spyglass.** In the levels where the camera is high, a round window 220 pixels across with a brass rim shows the event the child is being told about, close up, with the faces of the people and agents in it. Each brief fixes where it sits so that it never covers a target.

## 4. The place: one port, built once

The port is built once, in `port/`, by one builder before any level is started, and every level uses it. No level builds its own ship, crane, box, agent, person or sound. The sign over the gate says "Smart Port".

### The scale and the grid

The port fills the Smart Port plot of the world map of twelve games, on the south-east coast. The plot is 18 squares from west to east and 10 squares from north to south, and each square is 6 units, as in Sky Routes and Robot Farm, so the same kind of layout file can be used. Squares are written (column, row), counting columns from the west edge and rows from the north edge, both from 0. The sea lies to the south and the east. The mouth of the City Streets river lies along the west edge, with Rescue Crew on its far bank.

A box is 5.4 units long, 2.2 wide and 2.4 high, so a grown-up standing beside one is a little more than half its height. Every box is the short, stubby kind, which looks friendly and stacks like a toy brick.

### The landmarks

- **Port Road** comes down from the clock tower of City Streets and enters the plot from the north at (8, 0). **West Road** leaves it at (8, 2) and runs west along row 2 to the river bridge and Rescue Crew.
- **The gate** is at (8, 1): Rumble's gatehouse, two barriers, a lorry park of six bays beside it and the gate sign. The gate's tube station is on the gatehouse wall.
- **The Fast Lane** is at (8 to 9, 2), a short row beside the gate for boxes that leave within the hour.
- **Long Stay** is at columns 7 to 10, rows 3 to 5: the main stacks, two boxes high at most, in neat rows with lanes between.
- **Tally's hut** is at (8, 4), in the middle of the yard, a small cabin on stilts with its tube station underneath.
- **The Cold Row** is at (4 to 6, 5): three places, each with a white plug post whose small lamp glows green when a box is plugged in.
- **The Ship Row** is at (11 to 13, 5), for boxes that go on by sea.
- **The Safe Bay** is at (14 to 15, 3), in the far north-east corner behind a low white wall, away from everything else.
- **The quay apron** is row 6, columns 3 to 14. On it are the three **set-down pads**, numbered 1, 2 and 3 in big white figures, at (7, 6), (8, 6) and (9, 6). Pad 2 has a plug post. The turntable used in Container Sort is at (6, 6), where five yard tracks fan out to the five rows.
- **The quay** is row 7, columns 3 to 14, facing south to the harbour. It has three berths: West (columns 3 to 6), Middle (columns 7 to 10) and East (columns 11 to 14). One crane rail runs its whole length, and the three cranes stand on it. Lofty's tube station is at the foot of the rail at (8, 7).
- **The cranes** are called A, B and C from west to east. They are white with coral-red legs and a glass cab, and each carries its letter in large figures. They stand on one rail, so they can never pass each other.
- **The control tower** is at (2, 7), on the corner where the river mouth meets the harbour. It is a tall white tower with a glass room and a balcony at the top, a mast for the house flag and a short string of signal pennants, which are scenery and count nothing, and a digital clock that always shows the time of the level. The **Port Board** covers the tower's landward wall at ground level: a great board of clattering flaps that shows figures and words, which every agent can see. The **tide board** stands beside it and shows the next low water as a time in figures. **Roll-call Square** is the paved space in front of the board at (3 to 4, 6).
- **Beacon's signal mast** is at (2, 8), on a short pier at the harbour mouth.
- **The breakwater** runs from (16, 7) south to row 9 and then west along row 9 to (10, 9). A small striped lighthouse stands at its tip. Old Tam fishes from it at (13, 9).
- **The River Steps** are at (1, 5), on the river mouth, where the hospital boat ties up. The hospital of Rescue Crew is across the water, small and white, with one lit window.
- **The harbour** is the sheltered water in rows 8 and 9. Its level rises and falls with the tide, and at low water a strip of wet stone and weed shows along the quay wall.
- **Far things.** To the north the clock tower of City Streets stands small on the skyline. To the north-west the woods of the nature reserve run down to the shore. Far to the north the rocket of Rocket Base is a pale needle. The sea runs to the horizon in the south and east, with one or two far ships on it.

### The ships

- **Sea Otter** is a mid-sized ship with a teal hull. It brings the child's own box in the opening, is the ship of the first three levels, and comes back on the afternoon tide with a second load.
- **Northern Star** is long and deep with a dark blue hull. It can leave only while the tide is high.
- **Puffin** is a small coastal ship with a white hull and an orange funnel, which carries boxes on up the coast to Rocket Base.
- **Kittiwake** is a coral-red ship that arrives two hours late in Port Rush with the medicine on board.
- **The hospital boat** is a small white launch with a blue cross.
- **The water bus** is the small electric ferry that brings the child in.

### The people, by name and role

- **Marla** is the harbour master. She wears a navy coat and a white cap and carries a mug of tea. She has run the port for twenty years, she hands the shift to the child, and she is the person the agents ask when they must ask a person. She is calm and dry, and never cross with a machine.
- **Finn**, aged 9, is Marla's nephew, spending the day at the port. He wears a red waterproof and carries a lantern in the fog. He is the one who runs to look at things, and he says what a child might be thinking.
- **Jonah** is the crane engineer. He wears an orange jacket and carries an oil can.
- **Priya** drives the electric lorry that takes boxes to the city.
- **Asha** is the hospital's courier. She waits at the River Steps for the medicine and looks at the time.
- **Captain Bo** is the captain of Kittiwake, seen on the bridge wing with a spyglass.
- **Old Tam** fishes from the breakwater all day and waves at everything.
- Every person has a face, arms and legs, looks at what is happening, and reacts to what the child does: leaning in, pointing, laughing, wincing, cheering.

### The animals

- **Anchor** is the port cat, grey with a white bib, usually asleep on something warm in the picture.
- **Salty** is a harbour seal who pops up beside whatever ship is being worked.
- **Chip** is a bold gull who leads the others and steals from lunch boxes.
- Crabs on the steps, small fish that jump, and a cormorant that dries its wings on a buoy.

### The look

The block style of the other games, with full lighting effects: soft shadows, glow, haze and depth. A real port is grey. This one is a toy box by the sea.

- **Colour.** The boxes are coral, teal, deep blue, leaf green, white, rust orange and violet, each with ribbed sides and a darker door end. In any picture of the yard at least five colours of box can be seen. The cranes are white and coral. The quay is pale stone with darker joints, iron rails and rope. The sea is never one flat blue: it has a deep colour far out, a green colour near the wall, a moving sparkle towards the sun and a pale wake behind anything that moves.
- **Yellow.** The bright yellow of the buttons is used only for things the child can click. A real port is full of yellow: jackets, cranes, lines on the ground, warning stripes, lamps. In Smart Port all of these are orange, white, coral or peach. No label, sign, chip, counter or flag that cannot be clicked has a yellow fill or the shape of a button.
- **The sun is over the sea.** The port faces south and east, so the morning sun rises out of the sea and the evening sun goes down over the land behind the tower. In every outdoor picture the light is low or broken by cloud, with shadows about as long as the things that cast them. The one level near midday has big clouds whose shadows cross the yard.
- **People and agents are large.** Each brief gives the smallest height in pixels of the people and agents in its picture. Outside the port map, the journey and the high views of Port Rush, nobody the story is about is ever less than 150 pixels tall at 1280 by 720, and in the high views the spyglass shows them large.

### Time, tide and weather through the hour

The whole game is one shift. The tower's digital clock shows the time in every picture.

- 06:00, blue dawn: the port's lamps are still lit, the sky is deep blue going to peach over the sea, the water is like glass, and the sun comes up during the opening. The tide is high.
- 07:30, early morning: clear gold light from the sea, long shadows across Roll-call Square, gulls. Agent Jobs.
- 09:40, bright morning: fresh and sparkling, a light breeze, wet patches on the apron from the night. Container Sort.
- 10:00 to 16:00, the breezy middle of the day: big white clouds whose shadows slide across the cranes and the ships, and the tide falling so that the harbour wall shows more stone each hour, with low water at 14:00. Crane Scheduler plays these six hours one at a time.
- 16:00, sea fog: pearl-grey and soft, every lamp with a halo, shapes looming and fading, a far foghorn. A child can see about four squares. It is quiet, not frightening. Hand-off Debugger.
- 17:30 to 20:30, the fog lifts into a blazing orange sunset, then a blue dusk with the floodlights coming on and a rising wind that snaps the flags. Port Rush.
- 21:00, night: deep blue sky with stars, the port lit in warm white and peach, the lighthouse beam turning, the water full of reflections. Blue and readable, never black. The closing.

## 5. The arc of the hour and how the port changes

The port starts choked: one tired machine, a line of waiting lorries, boxes set down anywhere. Each level leaves a mark that stays.

1. The opening hoists the child's house flag on the tower, paints it on every crane cab and agent, and brings the child's own box into port on Sea Otter's deck.
2. Agent Jobs sends each agent to its post with its job tags hanging on it, and gives Atlas the Port Board. The line of lorries at the gate shortens.
3. Container Sort leaves the yard in ordered rows, with green lamps on the Cold Row, and the slips the child stamped still showing their stamps.
4. Crane Scheduler puts the child's own morning on the Port Board as a strip of six small pictures, and leaves the berths as the plan left them.
5. Hand-off Debugger leaves a brass collar with the child's flag on the mended section of the tube, a job tag on the hook of whoever now owns the plug on pad 2, and an empty place where the child's box stood, because it has gone to the city.
6. Port Rush lights the whole port for the night and leaves the "Ask me first" board on the tower as the child set it. The hospital boat has gone, and its wake still shows.
7. The closing turns the lighthouse beam and sends Kittiwake out to sea with all her lights on.

Where a child's choices went badly and were left that way, the port shows that honestly but kindly: a short line of lorries, one box in the wrong row, a ship sitting on the mud waiting for the evening tide. Nothing is ever ruined, and going back into a level puts it right.

## 6. How the game begins: the title, the world map and the journey

The game begins as every game now begins, with the shared world files in `docs/redesign/concepts/world/` (`title.js`, `arrive.js`, `state.js`, `path.js`). The port builds no title, world map or list of finished towns of its own.

1. **The title.** A new game opens on the world seen from the height of the map, under slow block clouds. Over it stand the game's name, "Smart Port", in large white words with a dark edge, and one large yellow button, "Start", which is the next press. Nothing else is on the screen: no band, no map button and no discovery glass. This is `titleBeat({ name: 'Smart Port', onStart })`. The press starts the music and the harbour's morning air. The opening level must not build its quay scene's toy, start its clock or play any of its sounds behind the title; this fault made Robot Farm's opening run twice.
2. **The world map.** The clouds part and the towns of the nine earlier games are uncovered one after another, each with its tick, its word for finished and one rising note, while a ribbon of light runs along the roads from each to the next. The list of finished towns comes from `worldState('port')` and is never written by hand: every game before Smart Port counts as finished, because the child may be on a different laptop from last week. The sign of Smart Port pops last, on the south-east coast, with the word for next, and becomes the next press with the turning outline. Florence's sentence appears in the band at the same moment. The child may press the sign at any moment; an early press calls `finish()` and the journey begins.
3. **The journey.** One press on the sign starts it. The camera dives from the height of the map to the water bus in one eased move of about three seconds, with north at the top until the last second. No road joins Florence's house to the port, so the child does not come by bus. A small electric water bus leaves the jetty on the river below Florence's house, with one party balloon still tied to its rail, runs down Eco Town's river through the nature reserve, where a heron lifts off, comes out on to the sea, turns east along the coast past the river mouth and the roofs of Rescue Crew, and slides into the harbour under the cranes as the sun comes up. The ride after the dive takes 12 seconds.
4. **The rules of the ride** are the shared rules of travel. The water bus moves forward along one path from start to stop and never reverses, pauses, jumps or changes scale. The camera stays on one side of it, turns by no more than 40 degrees in any second, and never passes through the boat, a bridge or a building. Every heading along the path is made continuous with `near()` from `world/path.js`, and the builder proves the route with `checkPath()` and `compareCamera()` under Node before taking any picture. The boat's hum starts at the press, the music carries through from the map without a break, and the harbour's air fades in over the last third of the ride. The boat stops, the camera settles at a child's eye height in one move, and only then does Florence speak. A child who has seen the ride before gets a small still yellow button, "Skip the ride". No sentence shown during the ride is one the child needs later.
5. **A child who comes back** to a game that is part-way through lands on the port map and never sees the title again.
6. **When the game ends**, the child returns to the world map screen (`../../world/index.html?from=port`), where Smart Port now shows as finished.

**What the shared world files must learn first.** On 14 December 2026 `world/state.js` knows only the six towns of chapter 1 (`ORDER` ends at `power`), `arrive.js` has five notes and one moving thing for each of those towns, and the world map screen gives signs to six towns. Before the opening of Smart Port is built, the main session arranges, once for games 7 to 12, that `ORDER` runs on through `fest`, `inv`, `surp`, `port`, `resc` and `rock`, that the arrival has a note for each earlier town, and that the world map screen opens Smart Port's page. The builder of the opening does not change the shared files. Until they are extended, the builder passes `?worlddone=` in the address for pictures and writes what is missing in `QUESTIONS.md`. The id of this town in `world.js` is `port`.

## 7. The port map as home

The joined game's home is the port itself, seen from a high corner over the sea to the south-east, looking north-west across the breakwater, the ships, the cranes and the yard to the tower, with the people still visible as small figures going about their work. It is drawn from the real port, not as a flat diagram.

Each level has a large enamel berth board standing at its own place, with the level's number in big figures and its name: Agent Jobs on Roll-call Square, Container Sort at the turntable, Crane Scheduler on the quay under crane B, Hand-off Debugger at Tally's hut, Port Rush at the top of the tower, and the closing on the tower balcony. A board that can be played has a yellow face and can be clicked. A board that is not open yet is plain blue-grey enamel, and when clicked it rattles and Florence says in a full sentence what has to be done first.

- After Agent Jobs, the next two levels (Container Sort and Crane Scheduler) open together and the child chooses their order. Hand-off Debugger opens when both are done, Port Rush after that, and the closing last. Any level that has been played can be played again at any time.
- The map is built from the record every time it is shown, and each level's mark always shows that level's newest result. No level keeps its own copy of another level's work. If the child goes back into a level and changes something, the map shows the change when they return, and Florence's words on the map are made from the same record, so what she promises is always true.
- When the child returns from a level, the camera glides for about three seconds to that level's place while its mark appears, and then glides back. Nothing can be clicked during the glide and no button appears under the pointer when it ends.
- The time, the tide and the weather on the map follow how many levels are done: dawn, early morning, bright morning, cloud shadows, fog, sunset and night.
- The Port Board and the child's own box can be clicked on the map to look at them closely, and each stands on a yellow plate. The house flag and the string of pennants on the mast are toys: they snap under the pointer and open nothing.
- **The corner and the small buttons.** At the top left of the port map is the one round button with the picture of a globe, made with `cornerButton({ icon: 'world', says, map })` from `docs/redesign/concepts/pressable/pressable.js`. One press goes to the world map screen. In a row at the top right stand, in this order, "My discoveries" (added by the shared discovery module), "Start a new game" (shown only when there is something to start again) and the music button, as small still yellow buttons. There is no menu, no drop-down list and no "AI Lab start page" button, because the house button on the world map does that job. The berth boards and the two yellow plates keep clear of the round button and of the row.
- **"Start a new game"** clears the record, calls the discovery module's `reset()` and the instruction module's `forget()`, and shows the title again.
- **The turning outline on the map** is on the berth board of the first level that is open and not yet played, and on nothing else. When every level is played, nothing on the map has it.

## 8. Discoveries, the Mission Debrief, Florence's questions and the fact card

### Discoveries

The child never sees the word "points", a number, a fraction, a bar or a total. What the child sees is **discoveries**, kept in **Florence's discovery glass** and listed in the **"My discoveries"** book. All of it is the shared module `docs/redesign/concepts/discovery/` (`glass()`, `found()`, `factCard()`, `discoveries()`). The port has no module of its own for this: the earlier plan's `port/points.js`, its line of pennants as a meter and its small row of pennants in the corner of every level are all withdrawn.

- **The ledger** is one data file, `port/discoveries.js`, written by the builder of the port from the briefs. Its `game` is `'smart-port'` and its `key` is `'smartport.discovery.v1'`. It holds exactly fifteen events, three for each of the five mini-games, in the order of the levels. The counting stays in the code and is never shown: in each mini-game the noticing event and the testing event carry 5 and the improving event carries 10, so the fifteen add up to 100. The opening and the closing have none.
- **What a discovery is.** Each one is something the child found out by an action that is already part of the level, with the evidence on the screen: looking closely at a thing that matters (`kind: 'notice'`), running a test and seeing what it showed (`kind: 'test'`), or making a result good and seeing the proof (`kind: 'improve'`). A testing discovery is given when the result is on the screen, not when the button is pressed. An improving discovery is also given to a child whose first result is already the good one, at the moment that result shows, so careful play is never worth less than a mistake followed by a repair. A discovery is never given for speed, for doing the same thing again, for clicking round the picture, for choosing an expected answer or for an answer to one of Florence's questions. It is never taken away, and every one can still be made on a later play of its level from the port map.
- **The fifteen discoveries**, with the id that the device remembers. Each brief says exactly when its three are made.
  - Agent Jobs: finding out what each of the four new agents can see (`jobs.inspect`); trying two different teams and seeing the two results side by side (`jobs.compare`); giving the one decision that no machine can take to a person, and seeing her open the box (`jobs.boundary`).
  - Container Sort: looking at a box itself and not only at its paper (`sort.inspect`); checking a slip against the ship's own list (`sort.test`); putting a slip right and seeing the agents further on do the right thing with it (`sort.correct`).
  - Crane Scheduler: finding the three things that are true for every agent (`cranes.inspect`); planning the six hours two ways and seeing both plans (`cranes.compare`); making one plan with which every ship sails on time (`cranes.bottleneck`).
  - Hand-off Debugger: following the message all the way back to the ship (`handoff.trace`); testing one hand-off by itself and seeing what the message left out (`handoff.test`); changing the message so that three boxes go through the fog to the right place (`handoff.repair`).
  - Port Rush: looking at what an agent was told before judging what it did (`rush.inspect`); running the evening two ways and seeing what each way cost (`rush.compare`); a shift in which the medicine is in time and nothing goes wrong (`rush.coordinate`).
- **What the child sees when a discovery is made.** A teal ring opens at the thing the discovery is about, a teal dot flies to the glass in Florence's band, the glass's rim grows, and a slip of paper rises with one sentence that says what the child found out (the event's `why`). Florence does not also say the sentence in her band, and nothing waits for the award. Each brief says where the slip rises in its level (`slip`), so that it never covers anything that can be pressed, and the builder takes a picture of each award at the moment it appears.
- **The "My discoveries" book** is opened from the port map. It lists the five mini-games by name, and under each name its three discoveries in the order above. A discovery that has been made shows its `why` sentence. One that has not been made shows its `clue` sentence, which says where to look again and never gives the answer. Each brief says what its three clues must say.
- **Where the glass shows.** `glass(DISCOVERIES)` is called once in each mini-game, when the level's page is built, and on the port map through `discoveries()`. It is not shown on the title, on the world map or during the ride, and the shared question code hides the band's words while a question is open.

### The fact card

The fact card lies face down in the "My discoveries" book until two things are both true: the glass's rim has reached three quarters, and the closing has been played. The closing calls `factCard(DISCOVERIES, { finished: true, … })` after Florence's questions and before the three jobs. If the card has just become face up, it lifts from the glass to the middle of the picture, turns over, and the child presses "Keep the card". If the rim has not reached three quarters, nothing is shown then, and Florence says once, in the module's own sentence, that a card is still face down in "My discoveries" and that playing parts again from the port map can turn it over. She never says that the child missed or lost anything. When the child later returns to the port map with enough discoveries, the card arrives there. Nothing is locked, nothing else depends on it, and no level, ending, word of praise or question reads how much has been discovered.

### The Mission Debrief and Florence's questions

Both use the shared code in `docs/redesign/concepts/debrief/` (`board()` and `question()`), which the closing dresses and never changes.

- **The Mission Debrief** is one board with three headings, always in this order: "What happened", "The important trade-off" and "What you did". Under each are one or two evidence cards made from the child's own record. The longer notes, which are one picture and one sentence for each of the five mini-games, are on a page of their own, reached with "Turn the page", and that page also offers the way on. In this game Florence made no suggestions of her own that the child could set against a choice, so the debrief has no comparison with Florence.
- **Florence's questions** were judged on 14 December 2026 against `docs/redesign/QUIZ-RETHINK-BRIEF.md`, and all three were redesigned. The judgment and the new questions are in the closing's brief. Each question can be answered by reasoning from the evidence on its own screen, its three answers are a real decision, it is about what the child learned and not what the child remembers, and Florence's reply is built from the child's record. A question whose evidence cannot be shown is left out, so a play may ask fewer than three. There is no score, no "Try again" and nothing that blocks: the other answers stay pressable, "Give me a hint" and "Skip the questions" stand at the left of the band, and the yellow way on stands at the right. After two other answers Florence shows the answer she meant. The layout is the shared one sheet: the question at the top, the evidence on the left at its natural size, the answers on the right, and Florence's reply beside them. The child's first answers are kept on the device in the record's `close.quiz`; no name is ever asked.

## 9. The record

Levels read and write one record in `localStorage` named `smartport.v1`, inside small `try` blocks, through `port/record.js`. A level writes only its own field and replaces it when played again. If the record or a field is missing or broken, the level uses the ready-made value given in its brief and still plays by itself. Each level's field holds what the child chose, the result of the first test the child ever ran in that level (written once, at the end of the first run, and never replaced), and the result on show when the child went on. The fields are `flag`, `jobs`, `sort`, `cranes`, `handoff`, `rush` and `close`; each brief gives its shape. The discoveries are not part of this record: the shared discovery module keeps them under its own key, `smartport.discovery.v1`, and the instruction module keeps which instruction runs have been read under `instruct:seen:smartport.<level>.told`. The joined game keeps its own list of finished steps under `smartport.game.v1`.

## 10. Sound and music

- **Recordings.** The kit's three recorded sounds are used as everywhere: the note for a press or a placement, the ding for a good result, and the short tune at the end of a level.
- **Port sounds**, made in the browser with no sound files, in `port/port-sound.js`. Each agent has a voice of two or three soft notes: Atlas a slow pair of low notes with a reel's whirr, Beacon a clear high bell, Lofty a rising slide like a whistle, Tally two quick wooden knocks, Rumble a friendly low purr. The message tube has a whistle that rises as a canister leaves and a soft "pock" as it arrives. A box set down gives a deep hollow "bong", and each colour of box has its own pitch, so a row of boxes is a toy xylophone. There is a ship's horn, soft and far; the foghorn, softer still; the clatter of the Port Board's flaps; a crane's hum and click; a stamp's thump; a lever's clunk; and a low wooden "bonk" for something that went wrong, never a buzzer. No sound is harsh or frightening. Sounds start only after the child's first press.
- **Ambience** for each time: lapping water and one early gull at dawn; gulls, halyards tapping on masts and a far engine in the morning; wind and the creak of ropes under the clouds; in the fog, dripping, a bell buoy and the far foghorn, with everything else hushed; wind, snapping flags and the hum of floodlights at dusk; at night, water against the wall and a far ship's engine.
- **Music** belongs to the joined game, not to the levels, and reuses the pieces the owner chose for Eco Town, in `docs/redesign/concepts/game/music/`, until the owner chooses others. Flowerbed Fields plays on the port map and in the opening. Summer Park plays in Agent Jobs. Summer Sunday plays in Container Sort, Crane Scheduler and the closing. Hand-off Debugger has no music at all, only the fog. The eight-bit piece plays, a little quieter than the others, in Port Rush. No new music file is added, and the joined game's notes must say that the owner has not chosen music for Smart Port.

## 11. Aliveness: everything responds

The owner's rule is that everything a child sees answers the mouse with a small movement and a sound, even when it is not a button, and that such things feel like toys and never look like buttons. The port provides this once, in `port/alive.js`, so that every level has it without building it.

- **Agents** follow the pointer with their eyes at all times when idle. On a click an agent waves and speaks its notes.
- **People** look at the pointer when it is over them and, on a click, wave or touch a cap, with a soft "hm" of two notes.
- **Animals**: Anchor opens one eye and purrs, Salty dives and comes up somewhere else, Chip flaps and squawks once, a crab scuttles sideways, a fish jumps.
- **Boxes** give their hollow note and rock a little. **Ships** give one soft toot from the funnel and a puff of white steam. **Cranes** nod their booms. **Buoys** ring. **Ropes** creak. **Bollards** give a dull iron ring. **Flags and pennants** snap. **Puddles and the sea** ripple under a click. **Lamps** glow brighter for a moment. **The lighthouse** winks.
- **Words that only tell, counts and Florence's portrait** give a very small nod and a soft tick under the pointer. They have no pill, box, outline or shadow, and they are never yellow. The discovery glass is a toy of the same kind: it wobbles, shows its words under the pointer, and opens nothing.

The limits: a toy never moves, hides or delays a target; nothing answers while the child is holding or dragging something; anything clickable wins over a toy at the same place; toy sounds are quieter than task sounds; the pointer becomes a hand only over yellow things; and a toy never changes anything that is evidence, such as a plug lamp, a signal flag, a slip, the clock or the tide.

## 12. Buttons, words and the furniture of the screen

Every level uses the level kit in `docs/redesign/concepts/level-kit/` without changing it, runs its own steps as the City Streets and Sky Routes levels do, and uses five shared folders without changing them: `pressable/` (the round corner button and the turning outline), `instruct/` (instruction pages), `discovery/` (discoveries and the fact card), `world/` (the title, the world map and the arrival) and `debrief/` (the Mission Debrief and Florence's questions). The port adds one small file of its own, `port/click.js`, which marks what can be pressed and chooses the one next press, as `farm/click.js` does in Robot Farm.

**What can be pressed**

- Things to press are yellow, raised and at least 56 pixels across. Things in the picture that can be clicked or picked up stand on a yellow plate, wear a yellow cap or carry a yellow ring. They stay still while they wait.
- **Only the most likely next press has the turning outline**, which is a thin band of colour that travels round its edge. Every brief names it for every step. While the child is making a free choice among equal things, such as which tag to hang or which switch to set, nothing has the outline, because an outline there would give an answer away; the moment the choice allows the child to go on, the button that goes on has it. After a result that can be made better, the outline is on the way back ("Change the jobs" and its like) and not on the button that keeps the result.
- There is no glow, no sparkle, no halo and no breathing light round anything that waits, and no level adds an effect of its own to a button, card, sign or plate.
- The button that moves the story on always sits at the right end of the band. Buttons that cause something in the port sit in their own fixed place given by the brief. No button ever appears, within half a second, in the place where the child has just pressed another.
- Everything is done with a single click unless dragging is the point of the activity. Dragging always has a click-then-click way as well, and the instruction says so. Nothing has to be held down. The camera never moves while the child holds something, and a held thing stays exactly under the pointer. While a thing is held or chosen, the places where it can go turn into yellow plates and a dashed line shows where it will land.
- A choice that ends a step is made with its own yellow button after the child has seen what the choice did, never by the click that chose it. The one exception is an answer to an agent's question in Port Rush, and its brief says why.
- A click that does nothing useful gets the soft note and one plain sentence from Florence that says what to click instead.

**What only tells**

- A label, name, count or result that only tells has no pill, box, plate, outline or shadow, and is never yellow. Laid over the picture it is plain white words with a thin dark edge (`color: #fff; text-shadow: 0 2px 0 rgba(20,28,48,.85), 0 0 3px rgba(20,28,48,.7)`). Words on paper, such as a slip, a card or Florence's band, stay dark.
- Wherever an earlier version of a brief had a result on "a plain wooden tag" or a name on "a plain plate", those words are now white words with a dark edge at the same place. A wooden tag in this game always means a job tag that can be picked up.
- Things of the port that carry painted words, such as the gate sign, the berth signs, the lane signs, the Port Board, the tide board and the figures on the pads, are part of the place. They are drawn in the place's own colours, and they are yellow only at a moment when they can be pressed.
- **Every number says what it counts**, with its plain name and what it is out of, in a full phrase such as "5 of 6 boxes reached the right lorry". No bare number stands anywhere, and no label stands with a colon and a figure after it.
- A colour that carries meaning is always paired with a shape, a picture or a word. A thing keeps one name in Florence's words, on its label and in the questions.
- A notice never covers something that can be pressed. This holds for the discovery slip, for every card and bubble, and for the spyglass.

**The corner and the band**

- A level's top left corner holds one round button with the picture of a folded map, made with `cornerButton({ says, map })`. One press goes back to the port map. There is no pill with the game's number and name, no corner label, no row of pennants and no menu. The level's name shows once, as plain white words with a dark edge at the top middle of the picture, for the first four seconds of the level.
- Florence, one instruction and the controls sit in the paper band under the picture. The band always has the height of three lines of Florence's words, so the picture never changes size when her words grow. The discovery glass stands in the band at Florence's feet.
- Florence's box is never empty in any step, wait or repeat. The one exception is a question screen, where the shared code moves all the reading on to the question sheet and the band holds only its buttons.

**Instructions**

- A level's instructions are short pages in Florence's band, made with `pages()` from the shared instruction module. The child moves through them with "Next" and "Back", and a row of small dots shows which page this is. A page is one or two sentences about one thing, and a run has at most five pages. Nothing in the picture can be pressed while pages show, except on a page that asks the child to try something.
- A page that asks the child to try something offers "Show me", which plays the action with a drawn pointer. The page is complete once the child has done the thing or watched it, so nobody is stuck on it.
- A sentence in the middle of play that the child must read is held with `hold()` until the child presses "Next". No sentence that a child needs is ever replaced by a timer. Words that only accompany something the child is watching may change with what happens, and the last of them is still on the screen, with the result, when the watching ends.
- When the child comes back to a level, the first page also offers "Skip the instructions".
- The teal dashed ring of `point()` rings the thing a page is about. It must ring its target and stay wholly on the screen at 1280 by 720 and at 1366 by 768.
- Each brief lists its pages one by one and gives every step and every page a name for `?at=`, so that any one of them can be pictured alone.

**Results, review and recovery**

- A result is evidence first. Three things stand side by side before any mark: what the agents were told or given, what the child chose, and what happened in the port. Then comes a sentence with a count of things, and only then a tick, a dash or a cross, each with its own shape and its own word. There are no percentages.
- Florence's sentences that contain a count are made from the same result as the counts beside her, so they always agree. The play script checks this.
- A weaker result always has a way back by the level's own button, and the child's first try stays on the screen in small beside the new one, without the child having to keep the pointer anywhere. Earlier tries stay listed as buttons and a click shows one again. Repeats play at twice the speed.
- Where something went wrong, the level marks which things deserve another look with the teal dashed ring, without saying what is wrong with them.
- Any step where the child sets several things before a test has one small still yellow button that puts them all back as they were, and the last single change can be undone by clicking the thing again.
- Going back never loses a mark, a discovery or a finished level.
- **A level with a moving clock offers "Pause".** These are the lamp toy in the opening and the three hours of Port Rush. "Pause" is a small still yellow button in the band; while it is on, the clock and everything in the port stand still, and one press goes on.
- There is no score, money, star, timer that can be failed, or way to lose.

**Sizes**

- The smallest text is 14 pixels. No word is shortened to fit: the sign, button or bubble is made larger, or the words wrap.
- The game is for the mouse on laptop and computer screens. Everything is built and checked at 1280 by 720 and at 1366 by 768. Nothing is built or checked for phones or for touch.

## 13. Every level, and why it differs from the others

- **0, the opening, "One machine, every job"** (4 minutes with the journey). It begins with the title and the world map, and then the journey. Then the quayside at dawn, at a child's height beside Marla and Finn. The child helps Atlas by pointing its one lamp at one place after another, and finds that the port cannot be run that way. Then the child chooses a house flag and what is in their own box. The result is the line of lorries still waiting at the gate.
- **1, Agent Jobs** (8 minutes). Roll-call Square in early gold light, facing the four new agents and Atlas, who stand in a row like a team photograph. The hand is hanging: the child moves nine wooden job tags from Atlas's arms on to the hooks of the agent, or the person, that each job fits. The test is a trial hour seen from a crane cab. The result is how many of six boxes reached their lorries, and what became of the box whose slip could not be read.
- **2, Container Sort** (8 minutes). Low on the quay apron in bright morning light, with one box as big as a wardrobe on a turntable in front of the child. The hand is turning and stamping: the child spins each box to look at all four sides, checks it against its slip, stamps the slip where it is wrong, and pulls one of five levers. The result is seen at the gate as the lorries are loaded: what a wrong slip did further down the line.
- **3, Crane Scheduler** (9 minutes). From the roof of the quay shed, looking past the three cranes to the ships and the sea, under moving cloud shadows. The hand is sliding: the child slides the cranes themselves along their one rail, one hour at a time, with the tide falling. There is no clock running. The result is which ships left on time, shown as a strip of six small pictures of the child's own morning.
- **4, Hand-off Debugger** (9 minutes). At eye level in sea fog, walking with Finn and his lantern back along the message tube from the gate to the quay. The hand is opening and mending: the child opens canisters to read what each agent was told, finds the box in the fog, sends a test box across one hand-off, and adds two lines to a message. The result is three new boxes going through the fog to the right lorries.
- **5, Port Rush, the final challenge** (11 minutes). In the glass room at the top of the tower, looking out over the whole port from sunset into dusk. The hand is deciding who decides: the child sets six switches to "Agents decide" or "Ask me first", lets the port run, and answers the questions that arrive by canister. It is the only live level. The result is the time the medicine reached the hospital, what went wrong, and how often the port had to wait for the child.
- **6, the closing, "Lights on the water"** (5 minutes). The tower balcony at night, close to Marla, Finn and Florence, with the lit port below. The child reads the Mission Debrief, answers Florence's questions, keeps the fact card if it has turned face up, opens the photograph of their own box in the city, and flashes Beacon's lamp to the ship that is leaving. Then the child returns to the world map.

The five mini-games differ in what the hand does: hanging tags on hooks (1), turning a thing round and stamping its paper (2), sliding heavy machines along a rail in turns (3), opening messages and mending one (4), and setting who decides and then answering live (5).

With about 3 minutes on the port map between levels and 3 minutes for the teacher's question, that makes an hour. The core path, with no trying again, is about 44 minutes on a later play. On a first play the instruction pages add about four minutes in all, which the owner is asked about in `QUESTIONS-FOR-OWNER.md`.

## 14. The technical frame

- Everything is under `docs/redesign/concepts/smart-port/`. The shared port is in `port/`, each level is built in the folder that holds its brief, and the joined game is in `game/`.
- `port/` gives: `layout.js` (the plot as plain data that a Node script can read), `port.js` (builds the port and applies the look for a time, a tide and a weather), `agents.js` (the five machines with faces, flags, voices and moves), `folk.js` (the people and animals), `boxes.js` (boxes with their numbers, markings and slips, and the ships that carry them), `sim.js` and `sim-check.mjs` (section 3), `tube.js` (the message tube, the canisters, the hand-off card and the spyglass), `alive.js` (section 11), `port-sound.js` (section 10), `record.js` (section 9), `discoveries.js` (the ledger of section 8, which is data only) and `click.js` (the one next press of section 12). It makes no camera, no activity and no interface, and it has no code of its own for discoveries, instructions, the title, the world map or the questions.
- **The port is checked before any level starts.** Its builder delivers seven postcards: one picture from each level's main camera at that level's time, tide and weather, with the people and agents standing where the brief puts them. The postcards are judged against the owner's standard by someone other than the builder, and the port is reworked until each one is a picture to be proud of. The fog postcard and the night postcard are the two most likely to fail and are judged first. Only then are the level builders started.
- A level has `index.html`, its scripts, `play.mjs`, `mouse.mjs`, `pictures/` and `NOTES.md`. **The play script is part of the level:** whenever a level gains or changes a step or a page, its own `play.mjs` and the joined game's `game/play.mjs` are changed in the same piece of work, so that a whole play never stops on a script that has fallen behind. The level puts `window.port` on its page with `step`, `record()`, `counts` and what its brief lists. It honours `?speed=N`, `?at=<name>` for every step and every instruction page that its brief names, and `?next=<words>`, and sends `{ smartPort: 'end', part }` and `{ smartPort: 'next', part }` to the page that holds it, exactly as the Sky Routes levels do with their own names.
- The four counts are kept on `window.port.counts`: `moveOn` at most 6, `decisions` at least 5 (the opening and the closing say their own), `longestWait` at most 12 seconds, and `firstAction` within 30 seconds of the last instruction page being left. Presses of "Next", "Back", "Show me" and "Skip the instructions" on instruction pages are counted apart, as `pages`, and are not presses that only move the story on.
- The ports for local serving are: the port 9100, the opening 9101, Agent Jobs 9102, Container Sort 9103, Crane Scheduler 9104, Hand-off Debugger 9105, Port Rush 9106, the closing 9107 and the joined game 9108. The main session should change these if another game has taken them.
- The order of work is: the port; the postcards and their judgement; the seven levels at the same time; each level's proof by real mouse and proud test; the joined game and port map, with its `game/play.mjs`; the writer's words from `WORDS-NEEDED.md` and each `NEW-WORDS.md` put in and seen in pictures; an independent review from contact sheets; an independent reviewer who plays the whole game with the mouse; repairs; and the release check, which is routes A to J of section 7 of `docs/redesign/BACKLOG-4-6-SHARED-PLAN.md`. `BUILDER-RULES.md` gives the rules.
