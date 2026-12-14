# Smart Port: the direction

> **Read `docs/redesign/GAMES-7-12-UPDATE.md` first (14 December 2026).** It lists what the owner changed in games 1 to 6 after this document was written. Where the two disagree, the update wins: nothing says "trial" or "placeholder", the child never sees "points", there is no menu, a game begins with a title screen and the world map, instructions are pages with "Next" and "Back", and words are written by the Sonnet 5.5 writer.

This is the written direction for game 10 of the AI Lab, for children aged 8 to 12, designed mainly for ages 10 and 11. It is the fourth game of chapter 2, "Bring the City to Life". One director made every decision here: the story, the place, the cameras, the light, the activities, the pace, the sound and the words. Builders build what is written and make no design decisions of their own. Every word that a child would read is a placeholder and is labelled as one. Nothing here is built yet, and nothing is built until the owner has seen this plan.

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
- **Wrong is shown with a thin red ring** and a small cross of a different shape from a tick. Nothing that is wrong is ever yellow.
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
- **The control tower** is at (2, 7), on the corner where the river mouth meets the harbour. It is a tall white tower with a glass room and a balcony at the top, a mast for the house flag and the pennants, and a digital clock that always shows the time of the level. The **Port Board** covers the tower's landward wall at ground level: a great board of clattering flaps that shows figures and words, which every agent can see. The **tide board** stands beside it and shows the next low water as a time in figures. **Roll-call Square** is the paved space in front of the board at (3 to 4, 6).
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

## 6. The journey in from Operation Surprise

The game opens on the world map of twelve games with games 1 to 9 shown as finished. The child presses one yellow button, and the whole journey after that press takes 12 seconds. No road joins Florence's house to the port, so the child does not come by bus. A small electric water bus leaves the jetty on the river below Florence's house, with one party balloon still tied to its rail, runs down Eco Town's river through the nature reserve, where a heron lifts off, comes out on to the sea, turns east along the coast past the river mouth and the roofs of Rescue Crew, and slides into the harbour under the cranes as the sun comes up. The journey reuses the journey engine in `docs/redesign/concepts/city-streets/journey/` with a route file of its own. Florence's box is never empty during the ride.

## 7. The port map as home

The joined game's home is the port itself, seen from a high corner over the sea to the south-east, looking north-west across the breakwater, the ships, the cranes and the yard to the tower, with the people still visible as small figures going about their work. It is drawn from the real port, not as a flat diagram.

Each level has a large enamel berth board standing at its own place, with the level's number in big figures and its name: Agent Jobs on Roll-call Square, Container Sort at the turntable, Crane Scheduler on the quay under crane B, Hand-off Debugger at Tally's hut, Port Rush at the top of the tower, and the closing on the tower balcony. A board that can be played has a yellow face and can be clicked. A board that is not open yet is plain blue-grey enamel, and when clicked it rattles and Florence says in a full sentence what has to be done first.

- After Agent Jobs, the next two levels (Container Sort and Crane Scheduler) open together and the child chooses their order. Hand-off Debugger opens when both are done, Port Rush after that, and the closing last. Any level that has been played can be played again at any time.
- The map is built from the record every time it is shown, and each level's mark always shows that level's newest result. No level keeps its own copy of another level's work. If the child goes back into a level and changes something, the map shows the change when they return, and Florence's words on the map are made from the same record, so what she promises is always true.
- When the child returns from a level, the camera glides for about three seconds to that level's place while its mark appears, and then glides back. Nothing can be clicked during the glide and no button appears under the pointer when it ends.
- The time, the tide and the weather on the map follow how many levels are done: dawn, early morning, bright morning, cloud shadows, fog, sunset and night.
- The Port Board, the child's own box and the pennants on the mast can be clicked on the map to look at them closely.

## 8. Discovery Points, the Mission Debrief, the quiz and the fact card

These are planned as the owner's document of 7 December 2026 describes them.

- **Discovery Points.** There are 100 in the game, 20 in each of the five mini-games: 5 for looking closely, 5 for testing or comparing, and 10 for putting something right and seeing the proof. Each brief names its three events exactly. Each event is earned once, by something the child found out and could see, never by speed, by repeating, by clicking about, or by choosing an expected answer. There are no points in the opening or the closing.
- **The meter is a line of pennants.** The child never sees a number. A halyard on the tower's mast carries small pennants, one for every 5 points, so 20 when it is full. The pennants are coral, teal, violet and white, never yellow. The same line is shown small and flat at the top right of every level, beside the corner label, as a row of 20 pale pennant shapes that fill with colour. When a pennant is earned it runs up the line with one soft flap, and Florence says in one sentence what the child found out. Nothing else happens: no fanfare, no total.
- **The fact card.** When the child has finished the game and has 15 pennants or more, a canister brings one illustrated card in the closing. If the child has fewer, Florence says kindly that there is something more to find, and the port map marks with a small pale pennant the levels that still have one to earn. Nothing is locked and no other game depends on it.
- **The Mission Debrief** is the first part of the closing and has three pages made from the record: what happened, the important trade-off, and what the child did. In this game Florence made no suggestions of her own that the child could set against a choice, so the debrief has no comparison with Florence.
- **The recap quiz** is three questions in the closing. Each question is built from the child's own results, each has three answers with a small picture, another answer gets a hint and another try, and each can be skipped. It never blocks the end.

## 9. The record

Levels read and write one record in `localStorage` named `smartport.v1`, inside small `try` blocks, through `port/record.js`. A level writes only its own field and replaces it when played again. If the record or a field is missing or broken, the level uses the ready-made value given in its brief and still plays by itself. Each level's field holds what the child chose, the result of the first test the child ever ran in that level (written once, at the end of the first run, and never replaced), and the result on show when the child went on. The fields are `flag`, `jobs`, `sort`, `cranes`, `handoff`, `rush` and `close`; each brief gives its shape. One more field, `points`, is a list of the names of the Discovery Point events already earned, and it is written only through `port/points.js`. The joined game keeps its own list of finished steps under `smartport.game.v1`.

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
- **Labels, counters and Florence's portrait** that cannot be clicked give a very small nod and a soft tick on hover, and keep their plain, flat, not-yellow look.

The limits: a toy never moves, hides or delays a target; nothing answers while the child is holding or dragging something; anything clickable wins over a toy at the same place; toy sounds are quieter than task sounds; the pointer becomes a hand only over yellow things; and a toy never changes anything that is evidence, such as a plug lamp, a signal flag, a slip, the clock or the tide.

## 12. Buttons and the furniture of the screen

Every level uses the level kit in `docs/redesign/concepts/level-kit/` without changing it, and runs its own steps, as the City Streets and Sky Routes levels do.

- The pill at the top left says "10 Smart Port" and the level's name. It is not yellow. The corner label and the small row of pennants sit at the top right.
- Florence, one instruction and the controls sit in the paper band under the picture. The band always has the height of three lines of Florence's words, so the picture never changes size when her words grow.
- Florence's box is never empty. Every step has words, including repeats and waits.
- The button that moves the story on always sits in the same place, at the right end of the band. Buttons that cause something in the port sit in their own fixed place given by the brief. No button ever appears, within half a second, in the place where the child has just pressed another.
- Things to click are yellow and at least 56 pixels across. Things in the picture that can be clicked or picked up stand on a yellow plate, wear a yellow cap or carry a yellow ring. Dragging always has a click-then-click way as well, and Florence says so the first time.
- The camera never moves while the child is holding something. A held thing stays exactly under the pointer.
- Labels in the picture do not catch the mouse, they sit in a margin kept for them by the brief, and no label ever lies over a target, another label or the edge of a bar.
- A result is evidence first: the child sees what happened in the port, then a sentence about it with a count of things ("5 of 6 boxes"), and only then a tick, a dash or a cross. There are no percentages. A mark never relies on colour alone: each has its own shape and its own word.
- Florence's sentences that contain a count are made from the same result as the counters beside her, so they always agree. The play script checks this.
- There is no score, money, star, timer that can be failed, or way to lose. The child can always go on, and can always try again; earlier tries stay on show and repeats play at twice the speed.
- The smallest text is 14 pixels. No word is shortened to fit. Everything fits at 1280 by 720, 1366 by 768, 1920 by 1080 and 1024 by 768. Nothing is planned or checked for phones.
- Every corner label says "This is a trial level. Its words are placeholders."

## 13. Every level, and why it differs from the others

- **0, the opening, "One machine, every job"** (4 minutes with the journey). The quayside at dawn, at a child's height beside Marla and Finn. The child helps Atlas by pointing its one lamp at one place after another, and finds that the port cannot be run that way. Then the child chooses a house flag and what is in their own box. The result is the line of lorries still waiting at the gate.
- **1, Agent Jobs** (8 minutes). Roll-call Square in early gold light, facing the four new agents and Atlas, who stand in a row like a team photograph. The hand is hanging: the child moves nine wooden job tags from Atlas's arms on to the hooks of the agent, or the person, that each job fits. The test is a trial hour seen from a crane cab. The result is how many of six boxes reached their lorries, and what became of the box whose slip could not be read.
- **2, Container Sort** (8 minutes). Low on the quay apron in bright morning light, with one box as big as a wardrobe on a turntable in front of the child. The hand is turning and stamping: the child spins each box to look at all four sides, checks it against its slip, stamps the slip where it is wrong, and pulls one of five levers. The result is seen at the gate as the lorries are loaded: what a wrong slip did further down the line.
- **3, Crane Scheduler** (9 minutes). From the roof of the quay shed, looking past the three cranes to the ships and the sea, under moving cloud shadows. The hand is sliding: the child slides the cranes themselves along their one rail, one hour at a time, with the tide falling. There is no clock running. The result is which ships left on time, shown as a strip of six small pictures of the child's own morning.
- **4, Hand-off Debugger** (9 minutes). At eye level in sea fog, walking with Finn and his lantern back along the message tube from the gate to the quay. The hand is opening and mending: the child opens canisters to read what each agent was told, finds the box in the fog, sends a test box across one hand-off, and adds two lines to a message. The result is three new boxes going through the fog to the right lorries.
- **5, Port Rush, the final challenge** (11 minutes). In the glass room at the top of the tower, looking out over the whole port from sunset into dusk. The hand is deciding who decides: the child sets six switches to "Agents decide" or "Ask me first", lets the port run, and answers the questions that arrive by canister. It is the only live level. The result is the time the medicine reached the hospital, what went wrong, and how often the port had to wait for the child.
- **6, the closing, "Lights on the water"** (5 minutes). The tower balcony at night, close to Marla, Finn and Florence, with the lit port below. The child reads the Mission Debrief, answers the three questions, opens the fact card, opens the photograph of their own box in the city, and flashes Beacon's lamp to the ship that is leaving.

The five mini-games differ in what the hand does: hanging tags on hooks (1), turning a thing round and stamping its paper (2), sliding heavy machines along a rail in turns (3), opening messages and mending one (4), and setting who decides and then answering live (5).

With about 3 minutes on the port map between levels and 3 minutes for the teacher's question, that makes an hour. The core path, with no trying again, is about 44 minutes.

## 14. The technical frame

- Everything is under `docs/redesign/concepts/smart-port/`. The shared port is in `port/`, each level is built in the folder that holds its brief, and the joined game is in `game/`.
- `port/` gives: `layout.js` (the plot as plain data that a Node script can read), `port.js` (builds the port and applies the look for a time, a tide and a weather), `agents.js` (the five machines with faces, flags, voices and moves), `folk.js` (the people and animals), `boxes.js` (boxes with their numbers, markings and slips, and the ships that carry them), `sim.js` and `sim-check.mjs` (section 3), `tube.js` (the message tube, the canisters, the hand-off card and the spyglass), `alive.js` (section 11), `port-sound.js` (section 10), `record.js` (section 9) and `points.js` (the pennants of section 8). It makes no camera, no activity and no interface.
- **The port is checked before any level starts.** Its builder delivers seven postcards: one picture from each level's main camera at that level's time, tide and weather, with the people and agents standing where the brief puts them. The postcards are judged against the owner's standard by someone other than the builder, and the port is reworked until each one is a picture to be proud of. The fog postcard and the night postcard are the two most likely to fail and are judged first. Only then are the level builders started.
- A level has `index.html`, its scripts, `play.mjs`, `mouse.mjs`, `pictures/` and `NOTES.md`. It puts `window.port` on its page with `step`, `record()`, `counts` and what its brief lists. It honours `?speed=N`, `?at=<name>` and `?next=<words>`, and sends `{ smartPort: 'end', part }` and `{ smartPort: 'next', part }` to the page that holds it, exactly as the Sky Routes levels do with their own names.
- The four counts are kept on `window.port.counts`: `moveOn` at most 6, `decisions` at least 5 (the opening and the closing say their own), `longestWait` at most 12 seconds, and `firstAction` within 30 seconds.
- The ports for local serving are: the port 9100, the opening 9101, Agent Jobs 9102, Container Sort 9103, Crane Scheduler 9104, Hand-off Debugger 9105, Port Rush 9106, the closing 9107 and the joined game 9108. The main session should change these if another game has taken them.
- The order of work is: the port; the postcards and their judgement; the seven levels at the same time; each level's proof by real mouse and proud test; the joined game and port map; an independent review from contact sheets; an independent reviewer who plays the whole game with the mouse; repairs. `BUILDER-RULES.md` gives the rules.
