# Rocket Base: the direction

> **Revised on 14 December 2026** so that it agrees with `docs/redesign/GAMES-7-12-UPDATE.md`, which lists what the owner changed in games 1 to 6 after this plan was first written on 7 December. A builder who reads this document, `BUILDER-RULES.md` and a level's brief builds to the new standard without reading anything else first. If a sentence here still disagrees with the update, the update wins, and the builder notes the place in `QUESTIONS.md`.

Rocket Base is game 12 of the AI Lab, for children aged 8 to 12, and it is designed mainly for children of 10 and 11. It is the last game of chapter 2, "Bring the City to Life". This document is the whole direction of the game. One director made every decision here: the story, the place, the cameras, the light, the activities, the numbers, the pace, the sound and the words. Builders build what is written and make no design decisions of their own. The words in quotation marks in this plan were drafted by the director and stay as they are until the writer revises them. Every new or changed sentence for a child is written by the project's writer and by nobody else; `WORDS-NEEDED.md` lists each one that this plan still needs, with its place and what it must say. Nothing on any screen says "trial" or "placeholder". Nothing here is built, and nothing is built until the owner has seen this plan.

If you are a builder, read this document, then `BUILDER-RULES.md`, then the brief of your own level in `levels/<n>-<name>/BRIEF.md`.

The eleven games before this one were about making a city work. Rocket Base is about the one moment when a machine has to be trusted completely, because people will sit on top of it. It is a game of very big things seen from very close: one engine, one bolt, one needle on one gauge, one decision. Its pictures should be the grandest of the twelve games, and its pace should be the calmest, because the lesson is that careful people stop and look.

## 1. The idea of the hour

A machine that passed an ordinary test has only been shown to work on an ordinary day. Before people depend on it, it has to be tested in unusual conditions as well, and somebody has to decide what it should do when something goes wrong. A warning is not a reason to panic and it is not a thing to ignore. It is a reason to look closer. When the people in charge have looked and still cannot be sure, stopping is a good answer.

At the end of the hour the child should be able to say, in their own words: "A warning means look closer. One good test does not prove a rocket is ready, so we tested it in strange conditions too. When we were not sure, we stopped, and stopping was the right thing to do."

The child never hears the words "anomaly", "reliability", "edge case" or "redundancy". The child plays them. The words the game does teach are the real ones that launch teams use and that children enjoy saying: "Go", "No-Go", "Hold", "T-minus" and "fail-safe". Each is explained once, in one sentence, at the moment it is first needed.

The teacher's question for the class discussion is the one in the owner's brief: "Which test found a problem that an ordinary test would have missed?"

## 2. The child's fantasy and the story

The child is the Test Director of Rocket Base. The city that the child has helped to build and to run through eleven games has built one more thing: a rocket called Kestrel, which will carry the city's first two astronauts into space on the first step of the journey towards Mars. Kestrel has passed its ordinary checks. Nobody has yet tried to make it go wrong.

The child arrives on the afternoon of the first day, with launch two days away. Over two days the child fires an engine on the cliff until an unusual reading appears, shakes the rocket until something comes loose, throws trouble at the navigation computer in the simulator, and decides in advance what the rocket should do by itself in an emergency. Before dawn on the third day the child sits in Launch Control and starts the countdown, and with the clock running a warning arrives that none of the ordinary checks covers. The child looks at the evidence from their own four tests and decides: Go, Wait or No-Go. Whatever the child decides, nobody is ever hurt, and in the end Kestrel flies, because the child made it safe to fly.

The through-line that the child can feel is **the Evidence Wall**. It is a real cork wall in Launch Control with four large empty cards on it when the child arrives. Each test fills one card with what the child actually found: a picture, two or three sentences, and a small painted badge. The same four badges are painted on the side of Kestrel, one after each test. In the last level the child takes evidence from that wall with their own hand and pins it under their decision.

The second thing that repeats is a way of answering a warning. In every level, when something unusual happens, the child meets the same three answers in the same order: carry on, look closer, or stop. By the last level the child knows from experience that "look closer" comes first.

## 3. Which machines make the mistakes, and what Florence does

**Florence is never wrong.** In this game Florence reads the instruments, reports exactly what they show, lays evidence side by side so that it can be compared, and says plainly when something is not yet known. A sentence such as "I cannot tell from here which of the two sensors is right, so let us look" is not Florence being wrong. It is Florence being honest about what the evidence shows so far, and it is the behaviour the game wants the child to copy. Florence never guesses, never recommends Go, and never says how sure she is as a number or a level.

The owner's documents give several jobs to Florence that could make her wrong: her alerts in Engine Fire, her navigation in Navigation Malfunction, her loss of confidence in Abort Drill, and the countdown system in T-Minus 60. In this direction each of those belongs to a different machine with its own name and look.

- **The sensors.** Every important thing on the rocket is measured by two sensors, and each sensor is a small grey box with a numbered cap and a wire. A sensor can drift, which means it reads wrongly while the thing it measures is fine. In Engine Fire, heat sensor 2 drifts. In the replay of T-Minus 60, hatch sensor 2 does.
- **Tick, the countdown computer.** Tick is a square console on a trolley, the size of a tea chest, with a large digital clock for a face, two round lamps for eyes and a paper checklist that scrolls out of its front. Tick is cheerful, exact and narrow. Tick checks everything on its list perfectly and knows nothing that is not on its list. In every level Tick runs the ordinary test first, and the ordinary test passes. Tick is never mocked; the people at the base like Tick and rely on it for what it is good at.
- **Compass, the navigation computer.** Compass is a round unit the size of a dinner plate with a ring of light round its edge and a single arrow that it points where it wants to steer. Compass works out where the rocket is from three sources and steers by the answer. It can be led astray by a drifting part, by out-of-date information, or by assuming that its planned route is still open. Compass has one honest behaviour that matters a great deal: when it has fewer than two sources that it can use, its ring of light blinks pale blue, a question mark shows, and it says "I cannot tell." That is shown as the right thing for a machine to do, and it is never counted as a failure.

The human experts are Captain Imani, Gus, Priya, Wen and the two astronauts (section 5). They give the true answer where one is needed, so the child is never asked to know rocket engineering. The child's work is to look, to compare, to test and to decide.

### How a warning looks (the same in every level)

- **A warning** is a red-orange beacon with black stripes that turns slowly, together with a triangle that holds an exclamation mark. It is never yellow, because yellow means clickable, and it never flashes faster than twice a second.
- **A normal reading** sits inside a band on its gauge that is hatched with fine lines and labelled "usual". A reading outside the band is shown by where the needle is and by the figure beside it, not by colour alone.
- **Stopped** is a red octagon with a white bar. **Safe** is a teal circle with a dot.
- Results are evidence first: the child sees what happened to the rocket, then reads a sentence with a count of real things, and only then sees a tick, a dash or a cross. Nothing wrong is ever yellow.

### What is real behind the pictures (the same in every level)

What the child chooses truly changes what happens, because each test is decided by a small piece of plain code in `base/`, not acted out: `engine-model.js`, `shake-model.js`, `compass-model.js`, `abort-model.js` and `wind-model.js`. Each brief gives the numbers and the results that must come out. The builder of the base writes `base/model-check.mjs`, which a plain Node run uses to prove every one of them. If a result does not come out with the numbers in the brief, the builder changes the numbers by the smallest amount that makes all of them come out and writes the change in `QUESTIONS.md`. That is tuning a number, not a design decision.

### What can never happen

Nothing explodes. Nobody is hurt, frightened or in danger on screen. Every failure in this game happens to a machine in a test, a simulator or a drill, where failing is the purpose, and the people watching say so. On the real launch day the child's worst possible choice is caught by the fail-safe, which stops the clock. Kestrel's engines burn hydrogen and oxygen, so what comes out of them is flame and white steam. The game never shows or says "smoke".

## 4. The place: one base, built once

The base is built once, in `base/`, by one builder before any level is started, and every level uses it. No level builds its own rocket, building, person, machine, gauge or sound. The gate sign says "Rocket Base".

### The scale and the grid

The base fills the Rocket Base plot of the world map of twelve games. The plot is an oval in the far north-east of the world, 16 squares from west to east and 12 squares from north to south, and each square is 6 units, as in Sky Routes and Robot Farm, so the same kind of layout file can be used. Squares are written (column, row), counting columns from the west edge and rows from the north edge, both from 0.

The base is a flat, windy headland. The sea lies to the north and to the east, and the land falls to it over a low cliff in the north-west and a beach in the south-east. (The owner's world map draws no sea beside this plot. Question 8 for the owner asks for it, because a rocket base needs open water to launch over and the sea gives every picture a horizon.) The ground between the buildings is short coastal grass with patches of pink and purple thrift and heather, which is why the plot is lilac on the world map.

### The landmarks

- **Base Road** comes in from the west along row 8, from Impossible Inventions and Sky Routes. The gate is at (1, 8), with a striped barrier and the sign "Rocket Base".
- **The launch lawn** is at columns 2 to 4, row 8, just inside the gate. On it stand **five flagpoles** in a row and **the lawn clock**, a digital sign as wide as a bus that shows, in figures and plain words, how long remains until launch ("Launch in 2 days"). It is shown on the base map and in the opening, where the time left matters to the story, and it is not drawn as scenery in the test levels.
- **The Rocket Hall** is at columns 2 to 4, rows 4 to 6. It is by far the largest building of the twelve games: a pale grey box ten squares high with one enormous door in its east wall, tall enough for the whole rocket to pass through standing up. Inside is the shake table.
- **The crawler way** is a broad track of pale gravel that runs east from the hall door along row 5 to the pad. The crawler is a low, flat, slow machine as wide as the track, which carries the rocket standing up.
- **The launch pad** is at columns 9 to 10, rows 4 to 5. It is a concrete mound with a flame trench that opens north towards the sea, a red-orange launch tower on its west side with a crew arm near the top, four thin lightning masts, and a white water tower at (11, 3).
- **Launch Control** is at columns 4 to 6, rows 9 to 10. It is a low building with one very wide window that slopes outward and faces north-east towards the pad. Inside are three rows of consoles and the Evidence Wall. Its flat roof is a viewing terrace with a rail.
- **The Sim Dome** is at (8, 9): a white dome with a round door, which holds the flight simulator.
- **The engine test stand** is at columns 1 to 2, row 1, on the edge of the north-west cliff. It is a heavy steel frame that holds one engine pointing down into a curved chute, which turns the flame out over the sea. **The bunker** is at (3, 2): a low concrete room dug into a bank, with a long window slot facing the stand.
- **The fuel tanks** are two white spheres at (12, 2) and (13, 2), far from everything else.
- **The weather station** is at (12, 8): a small shed, a striped windsock on a pole, a turning radar and a rack of weather balloons.
- **The tracking dish** is at (14, 5), on the eastern point, and turns slowly to follow whatever flies.
- **The crew house** is at (1, 10): a small white house with a blue door and a garden, where the astronauts live before launch.
- **The beach and the jetty** are at columns 11 to 13, rows 10 to 11, with the orange recovery boat tied up at (13, 9).
- **Far away** to the south-west stand the Sky Tower of Sky Routes with tiny drones round it and the workshop roofs of Impossible Inventions; the clock tower of City Streets shows small to the south.

### Kestrel

Kestrel is 54 units tall, which is nine squares, and one square wide. It is white. It has a first stage with four engines and four small fins, a second stage, and a blunt cone-shaped capsule on top with two round windows and a hatch. A thin escape tower sits on the tip of the capsule from Abort Drill onward. Kestrel carries three marks that belong to the child: a band of the child's chosen colour round each stage, the child's chosen mission patch on the capsule, and, from Shake Test onward, a red-orange brace at each place where the child fitted one. One painted badge is added to its side after each test: a flame, a wave, a compass star and a parachute.

`base/rocket.js` draws Kestrel whole or in parts and in three states: standing in the hall, standing on the pad, and flown.

### The people, by name and role

- **Captain Imani** is the launch director. She wears a navy jacket with the mission patch and a headset pushed back on her hair. She is calm, quick to smile and never in a hurry. She sets each test and she is the person who says that stopping is allowed.
- **Gus** is the engine engineer. He wears red-orange overalls, ear defenders round his neck and a grey moustache, and he carries a very large spanner. He loves his engines and talks to them.
- **Priya** is the structures engineer. She wears a white hard hat and teal overalls and carries a paint pen and a measuring gauge. She is precise and dry, and she is the expert who measures what the child cannot judge by eye.
- **Wen** is the weather officer. Wen wears a long green coat and a woolly hat whatever the weather, and is always looking at the sky.
- **Zara and Tomas** are the two astronauts. They wear pale blue flight suits with the child's patch, and white suits with teal trim on launch day. Zara is the pilot, steady and funny. Tomas is the flight engineer and runs the simulator; he enjoys causing trouble for Compass. They watch every test, because they are the people who will sit on top of the rocket, and the child should feel that.
- **Flop and Flump** are the two test dummies: sack-cloth figures the size of a person, with painted faces, mittens and flight suits. They take the astronauts' seats in every drill and they are the game's clowns.
- **The launch-day crowd** on the lawn in the last level includes families from the earlier towns, drawn with the block family of the level kit.
- Every person has a face, arms and legs, looks at what is happening, and reacts to what the child does: leaning in, pointing, wincing, covering their ears, cheering.

### The animals

- **Booster** is the base cat, a large ginger tom who sleeps on whatever is warm: a console, a lamp housing, the bonnet of the crawler. Booster is somewhere in every level.
- **The gulls** stand on rails and roofs and lift off all together whenever anything loud happens.
- A seal sometimes looks out of the water by the jetty, and oystercatchers run on the beach.

### The look

The block style of the other games, with full lighting effects: soft shadows, glow, haze and depth. Rocket Base's own character is size, sky and clean light.

- **Size.** In every outdoor picture something is very much bigger than the people: the hall door, the rocket, the tower, the plume. People stand near the camera so that they are large, and the big thing stands behind them, so the child reads the size from the difference.
- **Sky and sea.** Every outdoor picture has a wide sky and a sea horizon. Clouds are few and high. Far things are paler and bluer than near things.
- **Materials.** Pale concrete with the marks of its boards, white painted steel, a red-orange tower and red-orange braces, black-and-white checks on the rocket's lower fins, teal doors and rails, glass with a blue tint, pale gravel, short grey-green grass and pink thrift. Metal must show panels and rivets, and concrete must show joints and stains, not flat colour.
- **Words on the picture.** Words laid over the picture are white with a thin dark edge (`color: #fff; text-shadow: 0 2px 0 rgba(20,28,48,.85), 0 0 3px rgba(20,28,48,.7)`). A label that only tells has no pill, box, outline or shadow. Words printed on a thing of the base (a gauge's name, a sign on a console, the board in Abort Drill) are part of that thing and are drawn on it. Words on pale paper or in Florence's band stay dark.
- **Yellow.** The bright yellow of the buttons is used only for things the child can click. Nothing else at the base uses that yellow. Hazard stripes are red-orange and white, or black and white. Flame is white at its heart, then pale blue, then orange. Dawn light is pink and pale gold of a duller kind that cannot be mistaken for a button. No label, sign, chip or counter that cannot be clicked has a yellow fill or the shape of a button.
- **People are large.** Each brief gives the smallest height in pixels of the people in its picture. Outside the base map and the journey, nobody the story is about is ever less than 150 pixels tall at 1280 by 720.

### Days, weather and light through the hour

The game runs over two days and the dawn of a third. The times below are for the builder's light. A clock is drawn only where time matters to what the child decides: the lawn clock's time until launch on the base map and in the opening, the burn clock in Engine Fire, the drill clock in Abort Drill, and the countdown clock with the time of day in T-Minus 60. Every one of them shows figures.

- Day one, 16:00, a bright breezy afternoon with a blue sky, small fast clouds and flags flying straight out. The opening.
- Day one, 19:40, blue dusk. The sky is deep blue with a band of rose along the sea, the first lamps are lit, and the engine's flame is the brightest thing in the picture. Engine Fire. This is a night scene of the blue and readable kind, never black.
- Day two, 09:00, inside the Rocket Hall. Cool white light falls in a great slab through the open door, and the far end of the hall is in soft blue shadow with work lamps glowing. Shake Test.
- Day two, 12:30, inside the Sim Dome. The room is dim and blue, and the light comes from the instruments and from the simulated Earth in the window, so faces are lit from in front. Navigation Malfunction.
- Day two, 17:00, on top of the launch tower. Low gold-pink light from the west, a calm sea, long shadows of the masts across the pad. Abort Drill.
- Day three, 05:40 to 06:20, in Launch Control and then outside. Blue before dawn, the rocket white under floodlights, a small steady red point of light low in the east, which is Mars; then the sky turns pink and the first sun reaches the top of the rocket. The ground wind is calm and the flags hang limp, while a few thin clouds very high up are moving fast. T-Minus 60.
- Day three, 06:35, sunrise on the roof of Launch Control, with the white trail of the launch curling up into a clear sky. The closing.

## 5. The arc of the hour and how the base changes

The base starts tidy and unproven: a plain white rocket in the hall, five bare flagpoles, four empty cards on the Evidence Wall, a clean test stand, an empty pad. Each level leaves a mark that stays.

1. The opening paints the child's colour and patch on Kestrel and on the first flag, and starts the lawn clock counting down to launch.
2. Engine Fire scorches the flame chute on the cliff, leaves white steam drifting over the sea, paints the flame badge on Kestrel and raises the second flag. If a pipe cracked, the engine carries a new copper pipe that can be seen from then on.
3. Shake Test leaves the child's own braces on Kestrel, where they stay until the rocket flies, paints the wave badge and raises the third flag.
4. Navigation Malfunction puts Compass into the capsule with one sticker for each trouble it has met, shows the child's flown path on the screen over the Sim Dome's door, paints the compass-star badge and raises the fourth flag.
5. When both Shake Test and Navigation Malfunction are done, the hall door opens and the crawler carries Kestrel out to the pad. This is the biggest change of the hour.
6. Abort Drill fits the escape tower on the capsule, leaves an orange and white parachute drying on the beach, sits Flop and Flump in deckchairs outside the crew house, paints the parachute badge and raises the fifth flag.
7. T-Minus 60 empties the pad, blackens it, and draws the white trail in the sky.
8. The closing lights the whole world map of twelve games and points up from it.

Where a child's choices went badly and were left that way, the base shows it honestly but kindly: a patched engine, a card on the wall that says a test was finished by the night team. Nothing is ever ruined, and going back into a level puts it right.

## 6. How the game begins: the title, the world map and the journey in from Rescue Crew

The beginning is built with the shared world module in `docs/redesign/concepts/world/` (`title.js`, `arrive.js`, `state.js`, `path.js`) and follows section 2 of `docs/redesign/BACKLOG-4-6-SHARED-PLAN.md`. Rocket Base builds no title, world map or arrival of its own.

1. **The title screen.** A new game opens on the world seen from the height of the map, under slow block clouds. Over it stand the name "Rocket Base" in large white words with a dark edge and one large yellow button, "Start", made by `titleBeat({ name: 'Rocket Base', onStart })`. Nothing else is on the screen: no band, no map button and no discovery glass. The press starts the music and the outdoor air and parts the clouds. A child who comes back to a game that is part-way through lands on the base map and never sees the title again.
2. **The world map, with every earlier game finished.** `arrive()` uncovers the finished towns and draws the ribbon of light along the roads to Rocket Base. The list of finished towns comes from `worldState('rock')` and is never written by hand. The six towns of chapter 1 are already uncovered and in full colour when the clouds part, with one chord; the five earlier towns of chapter 2 (Festival Frenzy, Impossible Inventions, Operation Surprise, Smart Port and Rescue Crew) are then uncovered one after another, 0.7 seconds each, each with its sign, its tick and one rising note; and the sign "Rocket Base" pops last and becomes the next press, with the turning outline. The whole arrival takes about six seconds and the sign can be pressed at any moment, which calls `a.finish()`. Only the six towns of chapter 2 carry signs. Florence's sentence appears in the band when the sign pops.
3. **What the shared world module must give first.** On 14 December 2026 the module knows only the six towns of chapter 1 (`ORDER` in `state.js`, the signs, and the tests for a finished game). Before this opening is built, the module's own builder must add chapter 2: the ids `fest`, `inv`, `surp`, `port`, `resc` and `rock` in the order of the games, the test that says each is finished on this device, signs for the chapter being played, and the way of uncovering an earlier chapter all at once. The builder of this opening does not change the shared module. If it has not been extended, the builder stops and says so in `QUESTIONS.md`.
4. **One press starts the journey.** The child presses the sign "Rocket Base". There is no separate "Ride" button. The journey takes 12 seconds from that press, of which the dive from the height of the map down to the cab is about 3 seconds in one eased move.
5. **The journey.** The child does not come by bus or by air. The last piece of the rocket, the capsule, travels by road on a long, low electric transporter, under a white cover with the outline of the capsule showing, and the child rides in its cab with Florence. A red and white escort vehicle from Rescue Crew leads it out of the Rescue Crew station with its lamps turning slowly, which carries on from the game before. The convoy goes north round Eco Town, north through Sky Routes with drones holding back above the road, east along the top road, and north past Impossible Inventions to the gate, where the barrier lifts. People stand at the roadside in each town and wave, because the whole city has built this rocket. The journey reuses the journey engine in `docs/redesign/concepts/city-streets/journey/` with a route file of its own, as Sky Routes did. If the Rescue Crew game has by then built an escort vehicle of its own, that drawing is used; if not, a plain red and white truck is drawn.
6. **The travel rules T1 to T9 of the shared plan hold.** The convoy moves forward along one path at one speed, pulling away and stopping gently, and never reverses, jumps or changes scale. The camera stays on one side of the transporter and never turns by more than 40 degrees in a second. Every heading goes through `near()` from `world/path.js`, and the builder runs `checkPath()` and `compareCamera()` on the route under Node and reports the result. The transporter's hum starts at the press, the music carries through from the map, and the base's wind and gulls fade in over the last third. One sentence of Florence's stays in her band for the whole ride and is never replaced by the ride's clock; everything the child needs to know is said after the arrival, on the opening's instruction pages. A child who has seen the ride before gets a small still yellow button, "Skip the ride".
7. **Nothing of the level runs behind the title.** The opening's own scene on the launch lawn is not started until the convoy arrives. The level file must not build or run its lawn scene behind the title screen or the world map, because that fault made Robot Farm's opening play twice.
8. **How the game ends.** After the closing's last picture, "Finish" takes the child back to the world map screen (`../../world/index.html?from=rock`), where Rocket Base now shows as finished.

## 7. The base map as home

The joined game's home is the base itself, seen from a high corner in the south-west, looking north-east across the launch lawn and the hall to the pad and the sea, with people visible as small figures going about their work. It is drawn from the real base, not as a flat diagram.

Each level has a large signboard on two posts standing at its own place: Engine Fire at the bunker, Shake Test at the hall door, Navigation Malfunction at the Sim Dome, Abort Drill at the foot of the launch tower, T-Minus 60 at Launch Control, and the closing on the roof terrace. A signboard that can be played has a yellow, raised face and can be clicked. Only one signboard has the turning outline at any time: the first open level that has not been played yet. Every other open signboard is yellow and still. A signboard that is not open yet is a plain white board, flat, with no raised look; when clicked it rocks as a toy does, and Florence says in a full sentence what has to be done first. The launch lawn has a seventh signboard for the opening, which opens it again at the paint tins without the journey, so that the child can change Kestrel's colour and patch at any time.

- After the opening, Engine Fire opens. After Engine Fire, Shake Test and Navigation Malfunction open together and the child chooses their order. Abort Drill opens when both are done and the rocket has rolled out. T-Minus 60 opens after Abort Drill, and the closing after that. Any level that has been played can be played again at any time.
- The map is built from the record every time it is shown, and each level's mark always shows that level's newest result. No level keeps its own copy of another level's work. Florence's words on the map are chosen by the same record, so what she says is always true; her sentence for each state of the map, and the sentence each signboard gives when it is not open yet, are needed from the writer (`WORDS-NEEDED.md`, W158 to W170).
- When the child returns from a level, the camera glides for about three seconds to that level's place while its mark appears (the badge being painted, the flag going up, the crawler setting off), and then glides back. Nothing can be clicked during the glide, and no button appears under the pointer when it ends.
- The time on the map follows how many levels are done, from the afternoon of day one to the sunrise of day three, and the lawn clock shows it together with the time left until launch.
- The Evidence Wall can be opened from the map by clicking the window of Launch Control, to read the child's own cards.
- **Florence's discovery glass** (section 9) stands in Florence's band on the map and in every level, in the same place.
- **The corner and the row.** The map has no menu and no drop-down list. At the top left stands one round yellow button with a small globe, made by `cornerButton({ icon: 'world', says, map })` from `docs/redesign/concepts/pressable/pressable.js`; one press goes to the world map screen. At the top right stands a row of three small still yellow buttons, always in this order: "My discoveries", "Start a new game" (shown only when there is something to start again) and the music button. There is no "AI Lab start page" button on the base map, because the house button on the world map does that job. No signboard may stand under the corner button or the row.
- **In a level** the corner holds one round yellow button with a folded map, made by `cornerButton({ icon: 'map', says, map })`; one press goes back to the base map. It is still, with no turning outline, and it is the same size and in the same place as in every other game. There is no other furniture at the top of the screen: no title pill, no bar and no counter. The level's name is on its signboard on the base map and in the words that show beside the map button under the pointer.

## 8. The record

Levels read and write one record in `localStorage` named `rocketbase.v1`, inside small `try` blocks, through `base/record.js`. A level writes only its own field and replaces it when played again. If the record or a field is missing or broken, the level uses the ready-made value given in its brief and still plays by itself. Each level's field holds what the child chose, the result of the first test the child ever ran in that level (written once, at the end of the first run, and never replaced, so that "first" is truly the first), and the result on show when the child went on. The fields are `patch`, `engine`, `shake`, `nav`, `abort`, `count` and `debrief`; each brief gives its shape. The record holds nothing about discoveries: the shared discovery module keeps them in its own place on the device, `rocketbase.discovery.v1` (section 9). The joined game keeps its own list of finished steps under `rocketbase.game.v1`.

`base/evidence.js` makes the four cards of the Evidence Wall from the record, in one place, so that the wall on the map, the wall in T-Minus 60 and the debrief in the closing always say the same thing. It chooses among whole sentences that the writer has written for each case of the record (`WORDS-NEEDED.md`, part B); its builder writes none of them and never joins pieces of a sentence round a number.

## 9. Discoveries, the Mission Debrief, Florence's questions and the fact card

These follow the owner's document of 7 December 2026 as the owner changed it on 12 December: the child never sees "points" or a number. All of it is built with shared modules, and Rocket Base builds none of it for itself: `docs/redesign/concepts/discovery/` for the discoveries and the fact card, and `docs/redesign/concepts/debrief/` for the Mission Debrief and the questions.

### What the child sees

- **Discoveries.** When the child finds something out by looking, testing or improving, that is a discovery. Discoveries are kept in **Florence's discovery glass**, the small magnifying glass that the shared module puts in Florence's band (`glass(DISCOVERIES)`), and in the **"My discoveries" book**, which opens from the first button of the row at the top right of the base map. The glass's rim fills as discoveries are made. There is no figure, no fraction, no bar with a scale and no total anywhere, and no word of Florence's praises or regrets how full the glass is.
- **The moment of a discovery.** A level calls `found(DISCOVERIES, id, { at })`. The shared module shows a teal ring at the thing the discovery is about, a dot that flies to the glass, and a slip of paper with the discovery's sentence. Florence does not also say the sentence in her band; the slip is the acknowledgement, and the book keeps it. A discovery never stops the child from clicking, nothing waits for it, and it is never taken away.
- **A notice never covers something pressable.** Each brief says where its slips rise (`glass(DISCOVERIES, { slip })`: `'left'`, `'right'` or `'top'`, where `'top'` puts the slip beside the map button), and its builder takes a picture of each of the level's three slips at the moment it appears.
- **The glass is hidden** on the title screen, on the world map, during the ride, during the three views of lift-off and on every question screen (`glass(DISCOVERIES, { show: false })`).
- **Nothing depends on a discovery.** No level, door, ending, sentence of the Mission Debrief or question reads the glass.

### The ledger: `base/discoveries.js`

The builder of the base writes one data file in the form that `docs/redesign/concepts/discovery/README.md` gives: `game: 'rocket-base'`, `key: 'rocketbase.discovery.v1'`, the fifteen events below in this order, and the fact card. Each of the five tests has three discoveries: one of noticing, one of testing and one of improving. The counting that the shared module needs (5, 5 and 10 for each test, 100 in all) lives in this file and in code only. The opening and the closing have none. For each event the writer supplies `why` (one sentence in the past tense that begins "You") and `clue` (one sentence for the book while the discovery is not yet made, which says where to look again and never gives the answer). Where the plan already had a sentence it is kept as `why`; `WORDS-NEEDED.md` lists the rest.

**Engine Fire (level 1).**
1. `engine.inspect`, noticing. Made when, at a warning, the child has clicked a gauge and its pair stands side by side. `at` is the pair of gauges. `why`: "You compared two sensors that measure the same thing." The clue must point to the two gauges of a pair at a warning.
2. `engine.test`, testing. Made when, at a warning and before choosing an action, the child has tapped a wire in the junction box or asked Gus, and the evidence it gave is on the screen. `at` is the plug or Gus. `why`: "You tested where the reading came from." The clue must say that there are things in the bunker besides the gauges that can be tried before deciding.
3. `engine.safe`, improving. Made when the child eased back to Low at a warning, looked at two or more things and then chose the action the evidence supported (swapping heat sensor 2 in the first firing, or shutting down and fixing the pipe in the second), at the moment the result of that action shows. It can be made in either firing, on the first try or on a later one. `at` is the lever. `why`: "You eased back, looked, and then decided." The clue must say that Low gives time to look before deciding.

**Shake Test (level 2).**
4. `shake.inspect`, noticing. Made when, after a shake of the child's own, the child has read the paint line of a third part. `at` is that part. `why`: "You looked at the evidence on the rocket itself." The clue must point to the paint lines of several parts after a shake.
5. `shake.compare`, testing. Made when the child opens a part whose history shows two different results from two different shakes. `at` is the part's history. `why`: "You found that the kind of shake changes the answer." The clue must point to looking at the same part after two different shakes.
6. `shake.improve`, improving. Made when a part that came loose in one of the child's own shakes was braced and then held in a later shake; or when the child asked Priya to measure a part that had moved a little and then did what her answer supported, at the moment the long launch shake's result shows; or when the child's first long launch shake ends with 8 of 8 parts held. `at` is the brace or the part. `why`: "You used what the test showed to decide where a brace should go." The clue must say that what a shake or Priya's gauge showed can decide where a brace goes.

**Navigation Malfunction (level 3).**
7. `nav.sources`, noticing. Made when, in one freeze, the third dot goes up on "Where are we?". `at` is that screen. `why`: "You asked all three sources, not just one." The clue must point to the three instruments at a freeze.
8. `nav.compare`, testing. Made when the child has seen one freeze in which one dot stood apart and one in which all three agreed, at the moment the second of the two is on the screen. `at` is "Where are we?". `why`: "You found that sensors can agree and Compass can still be wrong." The clue must point to trying a different kind of trouble and putting up the dots again.
9. `nav.diagnose`, improving. Made the first time the child pointed at a culprit and the flight after it reached ring 12, also after earlier tries that did not, because the proof is the flight. `at` is the thing that was taped. `why`: "You changed one thing, flew again, and the flight proved it." The clue must say that a flight after one change shows whether the change was the cause.

**Abort Drill (level 4).**
10. `abort.triggers`, noticing. Made when the child has clicked the third of the three trouble lamps and its card is open. `at` is that lamp. `why`: "You found out what each trouble means." The clue must point to the three lamps on the left of the board.
11. `abort.timing`, testing. Made when the child has run the same trouble at both of its moments and the second result is on the board. `at` is the pair of sockets. `why` is needed from the writer: it must say that the child ran one trouble before the engines started and after lift-off, and saw that it needed a different plan. The clue must point to running one trouble at both moments.
12. `abort.safest`, improving. Made when a full drill ends with 6 of 6 safe, after the child moved at least one plug because of what a drill showed. Every child's board starts with every plug in "Carry on" and a first drill that has no safe plan, so a child whose first full drill is 6 of 6 has made it too. `at` is the board. `why`: "You changed the plan after the drill showed you something, and now every drill ends safely." The clue must say that a drill that stopped shows which plug to move.

**T-Minus 60 (level 5).**
13. `count.review`, noticing. Made when the child has asked all five stations and has opened at least one card on the Evidence Wall. `at` is the card. `why`: "You went back to what the tests found." The clue must point to the Evidence Wall on the left wall.
14. `count.compare`, testing. Made when, at the warning, the child has looked at both Tick's checklist and the balloon panel, at the moment the second of the two is forward. `at` is the one that is forward. `why`: "You compared what Tick checks with what the balloon measured." The clue must point to looking at more than one thing at the warning.
15. `count.justify`, improving. Made when the child keeps a decision with evidence pinned under it that covers it. It can be made at any decision of the first or a later run, also after an earlier decision whose evidence did not cover it. `at` is the pinning tray. `why` is needed from the writer: it must say that the child pinned evidence that measures the very thing the decision was about. The clue must say that some evidence on the wall and on the panel measures the wind high up, and some does not.

**Rules the builders keep.** No discovery is made by a question in the closing, by speed, by doing the same thing again or by clicking round the picture. Every one can be made on a second play of its level from the base map. A "testing" discovery is made when the result is on the screen, not when the button is pressed. The builder of the base writes `base/discoveries-check.mjs`, which plays each level's shortest path to each of its three discoveries through `window.base` and confirms that `found()` gave true once and false ever after.

### The "My discoveries" book

The shared module draws it. It lists the five tests by name (Engine Fire, Shake Test, Navigation Malfunction, Abort Drill, T-Minus 60) and under each its three lines in the order above: a filled teal dot and the `why` sentence for a discovery that has been made, and an empty dashed ring and the `clue` sentence for one that has not. The place of the fact card is at the bottom right.

### The fact card

- The card is about high winds far above a launch pad. Its text of 52 words is in the closing's brief and is kept; its title, of three to six words, is needed from the writer. Its picture, 4 to 3 in the block style, has two halves: below, a rocket on a pad beside a flag hanging limp in sunshine; above, far up, long streaks of cloud racing sideways with arrows drawn through them.
- **When it turns face up.** The card lies face down in the book until two things are true: the glass's rim has reached the small card drawn at three quarters of the way round, and the closing has been reached. The closing calls `factCard(DISCOVERIES, { finished: true, button })` after the last question, or after "Skip the questions", and before the farewell. If the card is ready it lifts from the glass, turns face up in the middle of the picture, and one yellow button sends it back to the glass. If it is not ready, nothing is shown then, and on the farewell Florence says once, in the shared module's own sentence, that a card is still face down in "My discoveries" and that playing a test again from the map and looking closely can turn it over. Nothing says that the child missed, lost or failed anything. If the child later makes enough discoveries from the map, the card arrives over the base map (`disc.refresh()`).
- The game page sets the module up once with `discoveries(DISCOVERIES, { map, button, names, finished })`, calls `disc.refresh()` each time the map is shown, and calls `disc.reset()` from "Start a new game" beside the clearing of the record.

### The Mission Debrief

It is in the closing and is built with `board()` from the shared debrief module, in the shared form of `docs/redesign/DEBRIEF-AND-QUIZ.md`: one board, the title "Mission Debrief", and three headings in this order, "What happened", "The important trade-off" and "What you did", with one or two evidence cards under each. Rocket Base's board is Captain Imani's clipboard, laid over the roof terrace, which is never dimmed. Every card is a picture made from the child's record with one sentence under it, and can be clicked to be seen large. The longer notes, which are one line for each of the five tests, are on a page of their own that is reached with "Turn the page", and that page also offers the way on. The closing's brief gives every card.

### Florence's questions

They are in the closing, after the Mission Debrief, and are built with `question()` from the shared debrief module on its one-sheet layout: the question at the top, the evidence on the left at its natural size, the answers on the right, and Florence's reply beside them. On 14 December 2026 the director judged the three questions of the first plan against `docs/redesign/QUIZ-RETHINK-BRIEF.md`. All three failed, for the same reasons as Eco Town's first questions: each asked about the process in the abstract, none could be answered from evidence on its own screen, and each had one sensible answer beside two that no child would choose. They are replaced by three new questions, whose full design is in the closing's brief.

1. **From Engine Fire, with word answers.** The evidence is the gauges of the child's two firings side by side. The question asks why a new sensor cured the first warning and could not have cured the second.
2. **From Shake Test, with picture answers.** The evidence is a page of Priya's notebook with three parts that all moved a little, each with how far it moved and its limit. The question asks which one had to have a brace.
3. **From T-Minus 60, with word answers.** The evidence is the balloon panel at the child's own first decision beside Tick's checklist. The question asks what the team knew at that moment.

The rules for all three: each is built from the child's own record; a question whose level was not played is left out, so a child may be asked two questions or one, and "Question 1 of 2" then counts the questions really asked; the answers are a real decision, with the same form and length, and the one Florence is looking for is not always first; there is no "Try again", because the question never leaves the sheet; "Give me a hint" and "Skip the questions" stand at the left of Florence's band and the yellow way on ("Next question", or "Go on" after the last) at the right; after two other answers Florence shows the one she meant and the evidence moves to show why; nothing is counted or marked; the questions never block the way. The child's first answers are kept in the record on the device, nothing reads them and nothing is sent anywhere, and no name is asked. Every state is checked with the game's `quiz-check.mjs --one-sheet`.

## 10. Sound and music

- **Recordings.** The kit's three recorded sounds are used as everywhere: the note for a press or a placement, the ding for a good result, and the short tune at the end of a level.
- **Base sounds**, made in the browser with no sound files, in `base/base-sound.js`. The engine is a deep, round rumble with a bright crackle on top, which swells over one second and never starts at full loudness; inside the bunker it is muffled, as if through ear defenders. There is a slow tick for the countdown, a two-note chime for a warning (never a siren and never a buzzer), a soft low "thunk" for a thing that came loose, a ratchet for Gus's spanner, a squeak for Priya's paint pen, a radio crackle with two or three soft notes for a voice on the radio (no speech), a hiss of steam, the whoosh and pop of the escape tower, the flap of a parachute opening, a splash, and voices of two or three notes for Tick (bright and square) and Compass (soft and round). No sound is harsh or frightening. Sounds start only after the child's first press.
- **Ambience** for each time: wind in the grass, flags snapping and gulls in the afternoon; the sea on the cliff and a far bell buoy at dusk; a huge echoing quiet in the hall, with footsteps and a work lamp humming; a low electric hum in the Sim Dome; wind through the tower's steelwork and the sea far below at the drill; and before dawn in Launch Control, quiet keyboards, a murmur of voices and the tick.
- **Silence is used on purpose.** In the last ten seconds of a countdown and in the moment before the engine lights, the music and the ambience fall away and only the tick is heard.
- **Music** belongs to the joined game, not to the levels, and reuses the pieces the owner chose for Eco Town, in `docs/redesign/concepts/game/music/`, until the owner chooses others. Flowerbed Fields plays on the base map and in the opening. Summer Sunday, quietly, plays in Shake Test, Abort Drill and the closing. The eight-bit piece plays in Navigation Malfunction, because it suits a simulator. Engine Fire and T-Minus 60 have no music at all, only ambience and sound, because none of the four pieces suits them. The joined game's notes must say that the owner has not chosen music for Rocket Base.

## 11. Aliveness: everything responds

The owner's rule is that everything a child sees answers the mouse with a small movement and a sound, even when it is not a button, and that such things feel like toys and never look like buttons. The base provides this once, in `base/alive.js`, so that every level has it without building it.

- **People** look at the pointer when it is over them and, on a click, wave, salute with two fingers or lift a spanner, with a soft "hm" of two notes. Wen always looks up at the sky first.
- **Tick and Compass** follow the pointer with their lamps or arrow when idle. On a click Tick prints one more line of checklist with a small whirr, and Compass spins its arrow once and settles.
- **Flop and Flump** flop over a little further and are propped up again by whoever is nearest.
- **Booster** opens one eye and purrs, and on a second click stretches and turns round. **Gulls** hop and cry, and one lifts off and comes back. The seal ducks under.
- **Kestrel** breathes a small puff of white vapour from a vent. A clicked brace gives a metal "tink". A clicked badge gleams.
- **Things**: a gauge needle quivers and settles, a flag snaps, the windsock swings, the tracking dish nods, a floodlight brightens for a moment, a wave breaks, a tuft of thrift bobs, the crawler gives a small polite hoot, a console lamp blinks, a weather balloon bobs on its string, the lawn clock's colon blinks.
- **Labels, counters and Florence's portrait** give a very small nod and a soft tick on hover, and keep their plain, flat, not-yellow look. Florence's discovery glass is a toy of the shared discovery module and answers the pointer by itself.

The limits: a toy never moves, hides or delays a target; nothing answers while the child is holding or dragging something; anything clickable wins over a toy at the same place; toy sounds are quieter than task sounds; and the pointer becomes a hand only over yellow things.

## 12. Buttons and the furniture of the screen

Every level uses the level kit in `docs/redesign/concepts/level-kit/` without changing it, and runs its own steps, as the City Streets and Sky Routes levels do. The rules for what can be pressed are the last section of `docs/redesign/CLICKABLE-AND-CLUTTER.md`, carried out with the shared files in `docs/redesign/concepts/pressable/`.

### What can be pressed and what only tells

- **Only the most likely next press has the turning outline**: a thin band of colour that travels round its edge. Every other pressable thing is yellow, raised and still. Only one thing on a screen moves all the time. No button, card, sign, plate or ring has a glow, a halo or sparkles, and a level adds none of its own (no yellow `drop-shadow`, no glowing `box-shadow`).
- **A real decision has no outline.** Where the child is choosing between answers that the evidence should decide (the lever at a warning, the action after looking, where a brace or a plug goes, what to tape, "Go", "Wait" or "No-Go", what to pin, an answer to a question), none of the answers has the turning outline, because the outline would be advice, and Florence never advises. On such a screen nothing turns until the child has chosen.
- **Which press is the next one.** Each brief names it for each step. Where several things may be looked at in any order, the outline stands on the first of them, in the brief's order, that the child has not yet looked at; once the child has looked at as many as the step asks for, the outline moves to the button that acts or goes on. While instruction pages show, "Next" has it.
- Things to click are yellow and at least 56 pixels across. Things in the picture that can be clicked or picked up stand on a yellow plate or carry a yellow ring. While the child holds a thing, the places it can go lift and their rings thicken; they do not glow.
- **A thing that only tells has no pill, box, outline or shadow.** That holds for names, counts, the words that say what a picture shows, and the closing's chapter line. On the picture such words are white with a thin dark edge. A button that cannot be used yet is grey and flat.
- **There is no menu, no drop-down list and no top bar.** A level's corner holds the one round map button (section 7). The pointer becomes a hand only over yellow things.
- **A notice never covers a pressable thing.** That holds for a discovery's slip, a speech bubble, an evidence card and a result strip. The builder takes a picture of each notice at the moment it appears.

### Florence's band

- Florence, one instruction and the controls sit in the paper band under the picture. The band always has the height of three lines of Florence's words, so the picture never changes size when her words grow. The discovery glass stands in the band at Florence's feet.
- Florence's box is never empty. Every step has words, including repeats and waits. The one exception is a question screen, where the shared sheet holds all the words and the band holds only its buttons.
- The button that moves the story on always sits in the same place, at the right end of the band. Buttons that cause something at the base sit in their own fixed place given by the brief. No button ever appears, within half a second, in the place where the child has just pressed another.

### Instructions the child moves through

Built with the shared module `docs/redesign/concepts/instruct/` (`pages()`, `hold()`, `point()`, `ghost()`), as section 4 of `docs/redesign/BACKLOG-4-6-SHARED-PLAN.md` says.

- **No sentence that a child needs is ever replaced by a timer.** Words change only when the child presses "Next" or "Back", or does the thing the words asked for. Pictures may move and loop while the words wait.
- **A level's instructions are a run of pages** in Florence's band, with "Back", a row of plain dots and "Next". A page is one or two sentences of at most about 30 words about one thing, and a run has at most five pages. The last page's button carries the level's own starting words. Each brief lists its runs page by page. A person's speech bubble that belongs to a page opens with the page and stays until the page is left.
- **A page that asks the child to try something** (`tryIt`) offers "Show me", which plays the action with a drawn pointer (`ghost()`). The page is complete once the child has done the thing or watched it. Rocket Base has one such page in each test, for the one action in it that is new: the lever, the dials, the tape, the plug and the pin.
- **A sentence in the middle of play that must be read is held** with `hold()` until the child presses "Next". This replaces every place in the first plan where one person's words were followed by another's after a wait. Words that only accompany something the child is watching (a burn, a shake, a flight, a drill) may stay without a button, and they are still on the screen with the result when the watching ends.
- **When the child comes back to a level**, the first page also offers "Skip the instructions" (`seen: 'rocketbase.<level>.told'`). "Start a new game" calls the module's `forget()`.
- **While pages show, nothing in the picture can be pressed** except the round map button; the toys still wobble. The base's click code (`base/click.js`) carries the module's `instructOff` rule.
- **`point()`** draws the teal dashed ring round the thing a page is about. The ring must ring its target and stay wholly on the screen at 1280 by 720 and at 1366 by 768.
- **Every step has an address.** Each page of a run, each held sentence and each step of play can be opened alone with `?at=<name>`, so that one step can be pictured without playing to it. Each brief lists its names, and the pages of a run are `told-1`, `told-2` and so on.

### Clear actions, review and recovery

These are the short rules of section 6 of the shared plan, as they apply here.

- Everything is done with a single click unless dragging is the point of the activity. Dragging always has a click-then-click way as well, and the instruction says both. Nothing in this game must be held down.
- Every action is confirmed within a fifth of a second: the thing itself changes, a sound plays, and what it controls moves. A click or a drop that misses gets the soft note and one plain sentence from Florence that says what to click instead.
- A control and what it controls are joined: the engine answers while the lever moves, the arrows beside the shake table turn while a dial turns, and the wire stretches from its socket while a plug is held.
- **Nothing is final without the child saying so.** A choice that ends a step is made with its own yellow button after the child has seen the result, never by the click that selected it.
- **Review.** In every level the child can look again at earlier tries: the pinned strips, the listed tries and the rows of decision cards stay on show and can be clicked to be read again.
- **Recovery.** In every level the child can go back and change a choice, by the level's own "try again" button, and going back never removes a badge, a discovery or a finished level. Any step where the child sets several things before a test has one small still yellow button that puts them all back as they were. Where a result has places that deserve another look, the level rings them with the teal dashed ring and does not say what is wrong with them.
- After every test three things stand side by side before any tick, dash or cross: what the machine saw, what the child chose, and what happened.
- Every number says what it counts and what it is out of, in a full phrase. Colour never carries a meaning alone. One thing keeps one name in Florence's words, on its label and in the questions.
- The camera never moves while the child is holding something. A held thing stays exactly under the pointer.
- Labels in the picture cannot be clicked through by mistake: they do not catch the mouse, they sit in a margin kept for them by the brief, and no label ever lies over a target, another label or the edge of a bar.

### Clocks, and "Pause"

- **No clock in this game can run out.** Every countdown that the child sees is stopped by the story before the child has to decide anything, and the child decides in their own time.
- **"Pause".** Whenever a clock is moving (a burn in Engine Fire, a flight in Navigation Malfunction, a drill in Abort Drill, a count in T-Minus 60), a small still yellow button, "Pause", stands at the left end of Florence's band. One press stops the model, the picture and the sound where they are, and the button becomes the way to carry on. Nothing is lost by pausing. Shake Test, the opening and the closing have no moving clock and no "Pause".
- There is no score, money, star, timer that can be failed, or way to lose. The child can always go on, and can always try again; earlier tries stay on show and repeats play at twice the speed.

### Words and screens

- Florence's sentences that contain a count are made from the same result as the counters beside her, so they always agree.
- The smallest text is 14 pixels. No word is shortened to fit: the sign, button or bubble is made larger, or the words wrap.
- The game is played with a mouse on laptop and computer screens. Everything is built and checked at 1280 by 720 and at 1366 by 768. Nothing is built or checked for phones or for touch.
- Nothing on any screen says "trial" or "placeholder".
- A builder who needs a sentence that the brief does not give does not write it. The builder lists it in `NEW-WORDS.md` in the game's `game` folder, with its place and what it must say, leaves the place empty or keeps the old words, and carries on.

## 13. Every level, and why it differs from the others

- **0, the opening, "It passed the ordinary test".** The title screen, the world map and the journey come first (section 6). Then the launch lawn on a breezy afternoon, at a child's height beside a foam model rocket on an air launcher, with the real Kestrel huge in the hall door behind. The child chooses Kestrel's colour and patch, launches the model on a calm moment, and then launches it again in a gust, with a heavy load or from a shaking stand, and it flops. About 4 minutes with the journey.
- **1, Engine Fire.** Inside the bunker at blue dusk, shoulder to shoulder with Gus, looking through the window slot at one engine firing over the sea. The activity is one physical lever held in the hand while the engine burns: Full, Low and Stop. When a reading goes strange, the child eases back, compares pairs of sensors, taps wires, and decides what to do. About 8 minutes.
- **2, Shake Test.** On the floor of the Rocket Hall in morning light, looking up at the top half of Kestrel on the shake table, with Priya beside it on a lift. The activity is setting two dials (how hard, and which way), shaking, reading Priya's paint lines to see what moved, and fitting four braces where eight parts could take one. About 8 minutes.
- **3, Navigation Malfunction.** Inside the simulator cockpit in the dim blue Sim Dome, in the second seat beside Zara, looking out of the window along a path of glowing rings. The activity is throwing trouble at Compass with three switches and then pointing at the culprit: the child puts three position dots on one map, sees which stands apart, and covers the thing that is wrong. About 8 minutes.
- **4, Abort Drill.** On top of the launch tower in low evening light, beside the capsule with Flop and Flump at its windows. The activity is wiring: six wires on a board, each joining one kind of trouble at one moment to what the rocket should do by itself. The child then runs the drills, and the escape tower pulls the capsule away over the sea under parachutes. About 8 minutes.
- **5, T-Minus 60, the final challenge.** In Launch Control before dawn, behind the rows of consoles, looking through the great window at Kestrel under floodlights. The child asks each station for Go or No-Go, starts the clock, meets a warning that Tick's list does not cover, takes evidence from the wall and pins it under a decision. Then Kestrel flies. About 10 minutes.
- **6, the closing, "Towards the red light".** The roof of Launch Control at sunrise, close to the faces of the people of the base, looking up the white trail. The Mission Debrief on Captain Imani's clipboard, Florence's questions on the shared one-sheet layout, the fact card if it has turned face up, three jobs, and a last look upward before the return to the world map. About 6 minutes.

That is 52 minutes of levels as first planned. The instruction pages that the child now turns by hand, and the held sentences, add about half a minute to each test, so the levels come to about 55 minutes. With about 3 minutes on the base map between levels and 6 minutes for the teacher's question, the hour runs to about 64 minutes; the questions for the owner say so. This matches the owner's flow, which gives 0 to 5 minutes to the announcement, 5 to 13 to Engine Fire, 13 to 21 to Shake Test, 21 to 31 to Navigation Malfunction, 31 to 41 to Abort Drill, 41 to 53 to T-Minus 60 and the launch, and 53 to 60 to the review and debrief, except that this plan takes one minute each from Navigation Malfunction, Abort Drill and T-Minus 60 to pay for the time on the map, and now runs about four minutes over.

## 14. The technical frame

- Everything is under `docs/redesign/concepts/rocket-base/`. The shared base is in `base/`, each level is built in the folder that holds its brief, and the joined game is in `game/`.
- **The shared modules that every game uses are used here and are not changed here**: `../level-kit/`, `../pressable/` (the turning outline and `cornerButton`), `../world/` (the title, the arrival, the state of the world, the world map screen and `path.js`), `../instruct/` (pages, held sentences, the pointing ring and the drawn pointer), `../discovery/` (the glass, the slips, the book and the fact card) and `../debrief/` (the Mission Debrief board and the question sheet).
- `base/` gives: `layout.js` (the plot as plain data that a Node script can read), `base.js` (builds the base and applies the look for a day and time), `rocket.js` (Kestrel, the engine, the capsule, the escape tower, the crawler, the foam model), `folk.js` (the people, the dummies and the animals), `machines.js` (Tick, Compass, the sensors, the gauges with their "usual" bands, the warning beacon), the five model files and `model-check.mjs` (section 3), `evidence.js` (section 8), `discoveries.js` and `discoveries-check.mjs` (section 9), `click.js` (what can be pressed, the next press and the `instructOff` rule, section 12), `alive.js` (section 11), `base-sound.js` (section 10) and `record.js` (section 8). It makes no camera, no activity and no interface.
- **The base is checked before any level starts.** Its builder delivers eight postcards: one picture from each level's camera at that level's time, with the people standing where the brief puts them, and one of the base map. The postcards are judged against the owner's standard by someone other than the builder, and the base is reworked until each one is a picture to be proud of. Only then are the level builders started.
- A level has `index.html`, its scripts, `play.mjs`, `mouse.mjs`, `pictures/` and `NOTES.md`. It puts `window.base` on its page with `step`, `record()`, `counts` and what its brief lists. It honours `?speed=N`, `?at=<name>` and `?next=<words>`, and sends `{ rocketBase: 'end', part }` and `{ rocketBase: 'next', part }` to the page that holds it, exactly as the Sky Routes levels do with their own names. `?at=` has a name for every step, every instruction page and every held sentence, and `?disc=none`, `?disc=75` and `?disc=all` are the discovery module's own, for checking.
- **A play script is part of the level.** `play.mjs` is written with the level and kept up with it: when a level gains or loses a step, a page or a button, its own `play.mjs` and the game's `game/play.mjs` are changed in the same piece of work, and a level whose play script does not run to the end is not finished.
- The counts are kept on `window.base.counts`: `moveOn` at most 6, `decisions` at least 5 (the opening and the closing say their own), `longestWait` at most 12 seconds, `firstAction` within 30 seconds of the level's own scene starting, and `nexts`, the number of "Next" presses on instruction pages and held sentences, which each brief gives. `moveOn` does not count those "Next" presses. No more than two held sentences follow one another without the child doing something else between them.
- The ports are: the base 8960, the opening 8961, Engine Fire 8962, Shake Test 8963, Navigation Malfunction 8964, Abort Drill 8965, T-Minus 60 8966, the closing 8967 and the joined game 8968.
- The order of work is: the shared world module's chapter 2 (section 6, item 3), by its own builder; the base; the postcards and their judgement; the seven levels at the same time; each level's proof by real mouse and proud test; the joined game and base map; a design agent who did not build the game judging the proud test from contact sheets and writing `PROUD-PLAN.md`; an independent reviewer who plays the whole game with the mouse; repairs; and the release check of section 7 of `docs/redesign/BACKLOG-4-6-SHARED-PLAN.md` (routes A to J), which the game must pass before it is released. `BUILDER-RULES.md` gives the rules.
