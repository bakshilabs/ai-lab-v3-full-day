# Rocket Base: the direction

> **Read `docs/redesign/GAMES-7-12-UPDATE.md` first (14 December 2026).** It lists what the owner changed in games 1 to 6 after this document was written. Where the two disagree, the update wins: nothing says "trial" or "placeholder", the child never sees "points", there is no menu, a game begins with a title screen and the world map, instructions are pages with "Next" and "Back", and words are written by the Sonnet 5.5 writer.

Rocket Base is game 12 of the AI Lab, for children aged 8 to 12, and it is designed mainly for children of 10 and 11. It is the last game of chapter 2, "Bring the City to Life". This document is the whole direction of the game. One director made every decision here: the story, the place, the cameras, the light, the activities, the numbers, the pace, the sound and the words. Builders build what is written and make no design decisions of their own. Every word that a child would read is a placeholder written by the director, and the game labels its words as placeholders. Nothing here is built, and nothing is built until the owner has seen this plan.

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
- **The launch lawn** is at columns 2 to 4, row 8, just inside the gate. On it stand **five flagpoles** in a row and **the lawn clock**, a digital sign as wide as a bus that shows the time of day in figures and, under it, how long remains until launch.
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
- **Yellow.** The bright yellow of the buttons is used only for things the child can click. Nothing else at the base uses that yellow. Hazard stripes are red-orange and white, or black and white. Flame is white at its heart, then pale blue, then orange. Dawn light is pink and pale gold of a duller kind that cannot be mistaken for a button. No label, sign, chip or counter that cannot be clicked has a yellow fill or the shape of a button.
- **People are large.** Each brief gives the smallest height in pixels of the people in its picture. Outside the base map and the journey, nobody the story is about is ever less than 150 pixels tall at 1280 by 720.

### Days, weather and light through the hour

The game runs over two days and the dawn of a third. The lawn clock always shows the time of the level in figures.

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

## 6. The journey in from Rescue Crew

The game opens on the world map of twelve games with the eleven earlier games shown as finished. The child presses one yellow button, "Ride to Rocket Base", and the whole journey after that press takes 12 seconds.

The child does not come by bus or by air. The last piece of the rocket, the capsule, travels by road on a long, low electric transporter, under a white cover with the outline of the capsule showing, and the child rides in its cab with Florence. A red and white escort vehicle from Rescue Crew leads it out of the Rescue Crew station with its lamps turning slowly, which carries on from the game before. The convoy goes north round Eco Town, north through Sky Routes with drones holding back above the road, east along the top road, and north past Impossible Inventions to the gate, where the barrier lifts. People stand at the roadside in each town and wave, because the whole city has built this rocket. The journey reuses the journey engine in `docs/redesign/concepts/city-streets/journey/` with a route file of its own, as Sky Routes did. Florence's box is never empty during the ride. If the Rescue Crew game has by then built an escort vehicle of its own, that drawing is used; if not, a plain red and white truck is drawn.

## 7. The base map as home

The joined game's home is the base itself, seen from a high corner in the south-west, looking north-east across the launch lawn and the hall to the pad and the sea, with people visible as small figures going about their work. It is drawn from the real base, not as a flat diagram.

Each level has a large signboard on two posts standing at its own place: Engine Fire at the bunker, Shake Test at the hall door, Navigation Malfunction at the Sim Dome, Abort Drill at the foot of the launch tower, T-Minus 60 at Launch Control, and the closing on the roof terrace. A signboard that can be played has a yellow face and can be clicked. A signboard that is not open yet is plain white board with a red-orange and white edge, and when clicked it rocks and Florence says in a full sentence what has to be done first.

- After the opening, Engine Fire opens. After Engine Fire, Shake Test and Navigation Malfunction open together and the child chooses their order. Abort Drill opens when both are done and the rocket has rolled out. T-Minus 60 opens after Abort Drill, and the closing after that. Any level that has been played can be played again at any time.
- The map is built from the record every time it is shown, and each level's mark always shows that level's newest result. No level keeps its own copy of another level's work. Florence's words on the map are made from the same record, so what she says is always true.
- When the child returns from a level, the camera glides for about three seconds to that level's place while its mark appears (the badge being painted, the flag going up, the crawler setting off), and then glides back. Nothing can be clicked during the glide, and no button appears under the pointer when it ends.
- The time on the map follows how many levels are done, from the afternoon of day one to the sunrise of day three, and the lawn clock shows it together with the time left until launch.
- The Evidence Wall can be opened from the map by clicking the window of Launch Control, to read the child's own cards.
- **The Discovery trail** (section 9) is shown on the map and in every level in the same place.

## 8. The record

Levels read and write one record in `localStorage` named `rocketbase.v1`, inside small `try` blocks, through `base/record.js`. A level writes only its own field and replaces it when played again. If the record or a field is missing or broken, the level uses the ready-made value given in its brief and still plays by itself. Each level's field holds what the child chose, the result of the first test the child ever ran in that level (written once, at the end of the first run, and never replaced, so that "first" is truly the first), and the result on show when the child went on. The fields are `patch`, `engine`, `shake`, `nav`, `abort`, `count` and `debrief`; each brief gives its shape. The field `points` holds the names of the Discovery Point events that have happened. The joined game keeps its own list of finished steps under `rocketbase.game.v1`.

`base/evidence.js` makes the four cards of the Evidence Wall from the record, in one place, so that the wall on the map, the wall in T-Minus 60 and the debrief in the closing always say the same thing.

## 9. Discovery Points, the Mission Debrief, the quiz and the fact card

These follow the owner's document of 7 December 2026.

- **Discovery Points.** There are 100 in the game, 20 in each of the five tests: 5 for inspecting or noticing, 5 for testing or comparing, and 10 for improving, revising or justifying. Each brief names its three events exactly. An event happens once only, is earned by what the child found out and never by speed, repetition or picking an expected answer, and is written to `points` in the record. All of it goes through `base/points.js`. The opening and the closing give no points.
- **The Discovery trail** is how the points are shown. It is a thin pale line that curves up the right-hand edge of the top bar, with a very small rocket that climbs it. It has no figures, no steps that can be counted and no yellow. One small envelope is drawn on the line at the place that stands for 75 points, so that a child can see there is something to reach. When an event happens, the little rocket moves up with a soft rising note and Florence's next sentence says in plain words what the child found out; the game never says "points" to the child.
- **The Mission Debrief** is in the closing. It has three pages, as the owner's document asks: what happened, the important trade-off, and what you did. All three are made from the record.
- **The recap quiz** is in the closing. It has three questions, it never blocks progress, each question can be skipped, a different choice brings a hint and another try, and nothing is scored. Each question begins from something the child actually did, taken from the record.
- **The fact card** is unlocked in the closing if the trail has reached the envelope. It is one illustrated card of 40 to 60 words about high winds far above a launch pad. If the trail has not reached the envelope, Florence says kindly that a card is waiting and that the tests can be played again from the map.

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
- **Labels, counters, the Discovery trail and Florence's portrait** give a very small nod and a soft tick on hover, and keep their plain, flat, not-yellow look.

The limits: a toy never moves, hides or delays a target; nothing answers while the child is holding or dragging something; anything clickable wins over a toy at the same place; toy sounds are quieter than task sounds; and the pointer becomes a hand only over yellow things.

## 12. Buttons and the furniture of the screen

Every level uses the level kit in `docs/redesign/concepts/level-kit/` without changing it, and runs its own steps, as the City Streets and Sky Routes levels do.

- The pill at the top left says "12 Rocket Base" and the level's name. It is not yellow. The Discovery trail is at the top right.
- Florence, one instruction and the controls sit in the paper band under the picture. The band always has the height of three lines of Florence's words, so the picture never changes size when her words grow.
- Florence's box is never empty. Every step has words, including repeats and waits.
- The button that moves the story on always sits in the same place, at the right end of the band. Buttons that cause something at the base sit in their own fixed place given by the brief. No button ever appears, within half a second, in the place where the child has just pressed another.
- Things to click are yellow and at least 56 pixels across. Things in the picture that can be clicked or picked up stand on a yellow plate or carry a yellow ring. Dragging always has a click-then-click way as well, and Florence says so the first time.
- The camera never moves while the child is holding something. A held thing stays exactly under the pointer.
- Labels in the picture cannot be clicked through by mistake: they do not catch the mouse, they sit in a margin kept for them by the brief, and no label ever lies over a target, another label or the edge of a bar.
- **No clock in this game can run out.** Every countdown that the child sees is stopped by the story before the child has to decide anything, and the child decides in their own time.
- There is no score, money, star, timer that can be failed, or way to lose. The child can always go on, and can always try again; earlier tries stay on show and repeats play at twice the speed.
- Florence's sentences that contain a count are made from the same result as the counters beside her, so they always agree.
- The smallest text is 14 pixels. No word is shortened to fit. The game is played with a mouse on laptop and computer screens, and nothing is planned or checked for phones. Everything fits at 1280 by 720, 1366 by 768, 1920 by 1080 and 1024 by 768.
- Every corner label says "This is a trial level. Its words are placeholders."

## 13. Every level, and why it differs from the others

- **0, the opening, "It passed the ordinary test".** The launch lawn on a breezy afternoon, at a child's height beside a foam model rocket on an air launcher, with the real Kestrel huge in the hall door behind. The child chooses Kestrel's colour and patch, launches the model on a calm moment, and then launches it again in a gust, with a heavy load or from a shaking stand, and it flops. About 4 minutes with the journey.
- **1, Engine Fire.** Inside the bunker at blue dusk, shoulder to shoulder with Gus, looking through the window slot at one engine firing over the sea. The activity is one physical lever held in the hand while the engine burns: Full, Low and Stop. When a reading goes strange, the child eases back, compares pairs of sensors, taps wires, and decides what to do. About 8 minutes.
- **2, Shake Test.** On the floor of the Rocket Hall in morning light, looking up at the top half of Kestrel on the shake table, with Priya beside it on a lift. The activity is setting two dials (how hard, and which way), shaking, reading Priya's paint lines to see what moved, and fitting four braces where eight parts could take one. About 8 minutes.
- **3, Navigation Malfunction.** Inside the simulator cockpit in the dim blue Sim Dome, in the second seat beside Zara, looking out of the window along a path of glowing rings. The activity is throwing trouble at Compass with three switches and then pointing at the culprit: the child puts three position dots on one map, sees which stands apart, and covers the thing that is wrong. About 8 minutes.
- **4, Abort Drill.** On top of the launch tower in low evening light, beside the capsule with Flop and Flump at its windows. The activity is wiring: six wires on a board, each joining one kind of trouble at one moment to what the rocket should do by itself. The child then runs the drills, and the escape tower pulls the capsule away over the sea under parachutes. About 8 minutes.
- **5, T-Minus 60, the final challenge.** In Launch Control before dawn, behind the rows of consoles, looking through the great window at Kestrel under floodlights. The child asks each station for Go or No-Go, starts the clock, meets a warning that Tick's list does not cover, takes evidence from the wall and pins it under a decision. Then Kestrel flies. About 10 minutes.
- **6, the closing, "Towards the red light".** The roof of Launch Control at sunrise, close to the faces of the people of the base, looking up the white trail. The Mission Debrief, the three-question quiz, the fact card, three jobs, and a last look upward. About 5 minutes.

That is 51 minutes of levels. With about 3 minutes on the base map between levels and 6 minutes for the teacher's question, that makes an hour. This matches the owner's flow, which gives 0 to 5 minutes to the announcement, 5 to 13 to Engine Fire, 13 to 21 to Shake Test, 21 to 31 to Navigation Malfunction, 31 to 41 to Abort Drill, 41 to 53 to T-Minus 60 and the launch, and 53 to 60 to the review and debrief, except that this plan takes one minute each from Navigation Malfunction, Abort Drill and T-Minus 60 to pay for the time on the map.

## 14. The technical frame

- Everything is under `docs/redesign/concepts/rocket-base/`. The shared base is in `base/`, each level is built in the folder that holds its brief, and the joined game is in `game/`.
- `base/` gives: `layout.js` (the plot as plain data that a Node script can read), `base.js` (builds the base and applies the look for a day and time), `rocket.js` (Kestrel, the engine, the capsule, the escape tower, the crawler, the foam model), `folk.js` (the people, the dummies and the animals), `machines.js` (Tick, Compass, the sensors, the gauges with their "usual" bands, the warning beacon), the five model files and `model-check.mjs` (section 3), `evidence.js` (section 8), `points.js` (section 9), `alive.js` (section 11), `base-sound.js` (section 10) and `record.js` (section 8). It makes no camera, no activity and no interface.
- **The base is checked before any level starts.** Its builder delivers eight postcards: one picture from each level's camera at that level's time, with the people standing where the brief puts them, and one of the base map. The postcards are judged against the owner's standard by someone other than the builder, and the base is reworked until each one is a picture to be proud of. Only then are the level builders started.
- A level has `index.html`, its scripts, `play.mjs`, `mouse.mjs`, `pictures/` and `NOTES.md`. It puts `window.base` on its page with `step`, `record()`, `counts` and what its brief lists. It honours `?speed=N`, `?at=<name>` and `?next=<words>`, and sends `{ rocketBase: 'end', part }` and `{ rocketBase: 'next', part }` to the page that holds it, exactly as the Sky Routes levels do with their own names.
- The four counts are kept on `window.base.counts`: `moveOn` at most 6, `decisions` at least 5 (the opening and the closing say their own), `longestWait` at most 12 seconds, and `firstAction` within 30 seconds.
- The ports are: the base 8960, the opening 8961, Engine Fire 8962, Shake Test 8963, Navigation Malfunction 8964, Abort Drill 8965, T-Minus 60 8966, the closing 8967 and the joined game 8968.
- The order of work is: the base; the postcards and their judgement; the seven levels at the same time; each level's proof by real mouse and proud test; the joined game and base map; an independent review from contact sheets; an independent reviewer who plays the whole game with the mouse; repairs. `BUILDER-RULES.md` gives the rules.
