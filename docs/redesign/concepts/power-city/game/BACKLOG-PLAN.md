# Power City: the plan for the playtest backlog of 12 December 2026

This plan answers every "Game 6" row of `docs/feedback/2026-12-12-games-4-6-improvement-backlog.txt` and applies the general rows to Power City. It was written by a design agent that did not build the game, from the game's code and its pictures. It is a plan only: no game code was changed in writing it. An Opus builder carries it out without design decisions of its own. Where the plan does not settle something, the builder does the plainest thing that fits, writes it in `game/QUESTIONS.md`, and carries on.

It builds on the shared plan, `docs/redesign/BACKLOG-4-6-SHARED-PLAN.md`, and does not design the shared parts again. This plan cites the shared plan by section number: section 1 (discovery points), section 2 (the world map and travel), section 3 (the round button and the world map screen), section 4 (the instruction module, with `pages()`, `hold()`, `point()` and `tryIt`), section 5 (the one question sheet), section 6 (the short rules I1 to I9, D1 to D8, F1 to F5 and V1 to V7) and section 7 (the release check). Where this plan says "the shared instruction pattern" it means section 4, and "the shared quiz panel" means section 5. Where the two plans differ on a shared part, the shared plan wins.

Every sentence a child reads is written by the Sonnet writer. This plan only says what each sentence must say. Each piece of writing has a number (W1, W2 and so on), and they are listed again in section 14. Words in quotation marks that are already in the game are quoted as they stand today. Any new wording in this plan is a draft that shows the meaning and must not be used as it stands.

The owner's rules hold throughout: Florence is never wrong; no budget, coins, stars or score; mouse only; laptop screens of 1280 by 720 and 1366 by 768; yellow fill only on things that can be pressed; things that only tell have no outline, pill or box; clocks are digital; "pollution", never "smoke"; "plan", never "solution"; "check", never "lens".

## 1. What is really wrong, found in the code

These are the causes of the four faults the backlog names. Two proof pictures are in `game/pictures/backlog/`.

1. **City Streets is missing from the world view because the world's builder never draws it.** `buildWorld()` in `city-streets/journey/world.js` leaves the town `roads` out of the plots and out of the landmarks, because in the City Streets journey the real district was laid on the map. Power City's opening (`levels/0-opening/level.js`, line 88) and its closing (`levels/6-closing/level.js`, line 320) both call it without a district. So the sign "City Streets, Finished" hangs over open water (`game/pictures/play/001-opening-world-map.jpg`), and in the closing a light line runs to a name with nothing under it (`097-closing-the-world-map.jpg`). The shared plan found the same cause and gives the repair in its section 2.2.
2. **The tram seems to move back and forth because the camera flips to the other side of it at every bend.** In `levels/0-opening/level.js`, `makePath()` gives a straight piece its heading from `Math.atan2`, and the bend before it counts its heading onward, so the two can be a whole turn apart while meaning the same direction. `rideCam()` averages two headings a few units apart, and where they are a whole turn apart the average points backwards. I walked the path under Node: the camera's heading is wrong by about 180 degrees at all five bends, for about half a second each. `game/pictures/backlog/fault-tram-camera-8.0s-and-8.3s.jpg` shows the ride held at 8.0 and at 8.3 seconds: in a third of a second the camera has jumped from behind the tram to in front of it, with a tree in the way. The shared plan's section 2.7 gives the repair.
3. **Amara's face glitches because her hair and her forehead are drawn in exactly the same place.** In `city/people.js`, `person()`, the head is a box 0.46 deep, so its front is at 0.23. The top block of hair is 0.5 deep and set back by 0.02, so its front is also at exactly 0.23, from the hairline down across the top of the forehead. Two faces in the same place flicker between the two colours as the head moves. `game/pictures/backlog/fault-amara-forehead-six-frames.jpg` shows six pictures of Amara taken 0.7 seconds apart on Canal Square: the hairline is different in each one, with wedges and dotted lines of hair across the forehead. Every person in Power City has this fault. It shows most on Amara because the opening draws her large and close. Three smaller faults in the same file add to it: the white glints in the eyes do not close with the eyes when she blinks, so two white dots hang over the closed eyes; the smile changes the mouth's size in one frame; and the way a person stands changes in one frame when a walk starts or stops (`ease = st8.walking ? 0 : 1`), which makes the head and body jerk.
4. **The forecast in Grid Balancer jumps about for three reasons.** The forecast is a strip of six cards that slides all the time towards a "Now" mark (`placeCards()` in `levels/4-grid-balancer/level.js`), so its words are never still. Florence's sentence is replaced at the start of every hour of the evening (`hourChanged()`), every 12 seconds, whether or not it has been read. And the names "Made" and "Used" are placed afresh in every frame from a list of fall-back places (the loop over `PNAME` in `tick()`), so they hop from place to place as the balance swings.

## 2. Discovery points (backlog: "Game 6: Whole game", and the general row "Rewards")

The shared module is described in the shared plan, section 1. Power City supplies the ledger and the calls.

### 2.1 Files

- New file `city/discoveries.js`, in the form given in the shared plan's section 1.1, with `game: 'power-city'` and `key: 'powercity.discovery.v1'`.
- Each of the five mini-game levels imports `found` and `glass` from `../../../discovery/discovery.js` and the ledger from `../../city/discoveries.js`. Each calls `glass(DISCOVERIES)` once at its start. The opening and the closing have no events. The opening does not show the glass during the world map and the ride; the closing does not show it on the question screens.
- `game/game.js` sets the module up once with `discoveries(DISCOVERIES, …)` as in the shared plan's section 1.1, with `names: LEVELS.map((L) => L.name)` and `finished: () => played.includes(6)`. Its "Start a new game" calls `disc.reset()` beside the clearing of `powercity.v1`.
- `levels/6-closing/level.js` calls the fact card after the third question, as the shared plan's section 1.6 says.

### 2.2 The ledger: fifteen discoveries that add up to 100

Each mini-game has one discovery for noticing (5), one for testing (5) and one for improving (10), as the Game Design Documentation gives for Power City (forecasting, demand, storage and blackout decisions). The level number is the number in `LEVELS` in `game/game.js`. For each discovery the list gives its id, when exactly it is awarded and where in the code, the place on the screen that the award points at, what the reason sentence (`why`) must say, and what the clue sentence (`clue`) must say. All thirty sentences are item W1 for the writer. A `why` sentence begins "You" and is in the past tense. A `clue` sentence says where to look again and never gives the answer.

**Demand Detective (level 1), file `levels/1-demand-detective/level.js`.**

- `demand.busy`, 5, noticing. Awarded in `placeClicked()` at the moment the third busy time has both its flag and its right place, which is when `answered.every(Boolean)` first becomes true. It points at the last place clicked. The reason must say that the child found the three busy times of a school day and who uses the power at each. The clue must say that Lantern Street has busy times, and that the lanterns and the people show when they are.
- `demand.test`, 5, testing. Awarded in `resultStep()` when the three result rows have arrived (inside the `Promise.all` that now brings the two buttons). It points at the result paper. The reason must say that the child tested the Forecaster's guess against a real Friday and saw where the pale string and the bright string parted. The clue must say that a guess can be tested against a day that really happened.
- `demand.fit`, 10, improving. Awarded at the same moment as `demand.test`, or in a later result, whenever all three rows of `resultsOf(pair)` have the mark `g`. It points at the two strings of lanterns. The reason must say that the child gave the Forecaster days that are like tomorrow, and its guess fitted the real Friday. The clue must say that the Forecaster learns from the days it is given, and ask which days are most like a school day.

**Weather Watch (level 2), file `levels/2-weather-watch/level.js`.**

- `weather.storm`, 5, noticing. Awarded when `tdone[2]` first becomes true (the two places in `checkTasks()` and `nextTask()` that say `W.t3done`). It points at the turbines. The reason must say that the child found that the turbines stop in a storm, so more wind is not always more power. The clue must say that there is something to find at the far end of the windsock's rail, in daylight.
- `weather.day`, 5, testing. Awarded in `result()` when the last of the four sentences under the cards has arrived (inside `Promise.all(lines)`). It points at the row of cards. The reason must say that the child let the real day come and compared three things for each part: their own count, the Forecaster's best guess and the real day. The clue must say that the child can say how many jars tomorrow will fill and then let tomorrow come.
- `weather.count`, 10, improving. Awarded at the same moment, on any day, when at least three of the four marks in `marks` are `g` (the child's count was within one jar of the real day). It points at the row of cards. The reason must say that the child's counts were close to the real day in most parts, and that they allowed for the parts the Forecaster was not sure about. The clue must say that the sky above can be set to match a card before counting, and that "not sure" parts need extra care.

**Battery Boss (level 3), file `levels/3-battery-boss/level.js`.**

- `battery.look`, 5, noticing. Awarded the first time the child clicks a spill mark, a puff mark or the evening's "not sure" card while hanging the jobs (section 6.4 makes these readings open on a click as well as under the pointer). It points at the mark. The reason must say that the child looked at where the jars would spill over or run out before choosing. The clue must say that the small marks under the windows of the day can be clicked, and that they show where the plan is in trouble.
- `battery.run`, 5, testing. Awarded in `resultStep()` when the two result rows have arrived. It points at the result paper. The reason must say that the child ran the real day and saw what their plan did to the jars. The clue must say that a plan can be tested by running the day.
- `battery.clean`, 10, improving. Awarded at the same moment when the real day needed no jars from the Old Engine (`R.totalEngine === 0`), or needed fewer than an earlier try in `tries`. It points at the ten great jars. The reason has two forms: the Old Engine was not needed at all, or the Old Engine was needed less than before; both must say that the child moved the big jobs so that the jars were fuller before the evening. The clue must say that the Forecaster is not sure about the evening, and ask how the jars could be fuller before it comes.

**Grid Balancer (level 4), file `levels/4-grid-balancer/level.js`.**

- `balance.sides`, 5, noticing. Awarded during a real evening (not the practice of section 7.2) when the child has put the balance right from both sides at least once: one press made while `R.diff` was 2 or more that brought it nearer to level, and one press made while it was minus 2 or less that brought it nearer to level. The builder keeps two flags in `thingClick()` and `tapClick()`. It points at the hub of the balance. The reason must say that the child read which side was heavier and chose the right kind of change each time. The clue must say that the balance can tip either way, and that each way needs a different kind of change.
- `balance.compare`, 5, testing. Awarded in `resultStep()` when the result of the first evening played with the forecast has arrived, with the line of the evening without the forecast hanging above it. It points at the two hung lines. The reason must say that the child played the same evening without the forecast and with it, and compared the two lines. The clue must say that the same evening can be played with the Forecaster's cards.
- `balance.both`, 10, improving. Awarded in `resultStep()` for any evening in which the balance was level for at least 5 of the 6 hours and the glasshouse lamps were on for at least 3 hours. It points at the result paper. The reason must say that the child kept the city steady and still gave the plants their three hours of light, and did not look after only one of the two. The clue must say that a steady evening is not enough if the plants go without their lamps, and that the forecast shows when there is light to spare.

**Blackout Challenge (level 5), file `levels/5-blackout-challenge/level.js`.**

- `blackout.differences`, 5, noticing. Awarded in `lookDiff()` when `found.size` becomes 2. It points at the second place found. The reason must say that the child laid the guessed night over the real night and found the two things that were different. The clue must say that the pale picture of the guess can be laid over the real night, and that two things do not match.
- `blackout.gauge`, 5, testing. Awarded in `onJar()` when the child clicks the right jar (or "None are glowing" when that is right), however many tries it took. It points at the gauge. The reason must say that the child did not trust a number that did not fit, went to look, and counted the jars. The clue must say that one machine in the Watch Room shows a number that does not fit, and that a keeper can go and look.
- `blackout.night`, 10, improving. Awarded in `resultStep()` when the rows have arrived, for a night in which the homes were never dark (`Nn.dark.length === 0`) and the Old Engine never ran (`Nn.engineParts === 0`), on the first try or a later one. It points at the strip of the night. The reason must say that the child got the whole city through the storm with no dark homes and no pollution, by choosing what could wait. The clue must say that some places can wait and some never can, and that the jars last longer when the right ones wait early.

Every one of these can be earned on a second play of its level from the map. None depends on speed, on a quiz answer or on clicking round the picture. None is needed for anything: no level, ending or word of praise reads them.

### 2.3 The fact card

The Game Design Documentation gives the fact: electricity grids must keep their frequency extremely stable, and small imbalances can trigger protective shutdowns. The card's title (W2) is three to six words about the grid staying in balance. The card's text (W3) is 40 to 60 words and must say, in a child's words: in a real grid the power being made and the power being used must match at every moment; if they drift apart even a little, safety switches turn parts of the grid off to protect them, and that is one way a blackout starts; people and machines watch the balance all day and all night. It must not use the word "frequency" without explaining it, and it must not repeat a quiz question. The picture is the great brass balance of Grid Balancer, level, with beads of light on both pans, in the game's block style.

### 2.4 Proof

The shared module's own pictures prove the look. For Power City the builder gives: the play script's record that each of the fifteen ids can be awarded (`window.discovery.got()` after a play that earns all of them, and after a careless play that earns few); one picture of an award in each of the five levels showing the slip of paper covering no button; and the discovery book on the city map with some found and some not.

## 3. Arrival: the world map and the tram ride (backlog: "Game 6: Arrival", and the general row "World entry")

The shared plan's section 2 gives the title beat, the arrival on the map, City Streets on the map, the list of finished towns and the repair of the camera. Power City does the following.

1. `levels/0-opening/level.js`: pass `streets: true` to `buildWorld()` (shared 2.2). Replace the two hand-written lists (`done: [...]` on line 88 and `DONE` on line 92) with `worldState('power').done` (shared 2.3). Move the City Streets sign in `SIGNS` so that it stands over the new clock tower. Show signs only for the six towns of chapter 1 (shared 2.5, point 6).
2. `levels/6-closing/level.js`: pass `streets: true` to `buildWorld()` in the last view too, so that City Streets' light line ends at its clock tower. The closing's own `DONE` list stays, because by then all six are finished.
3. The title beat and the arrival (shared 2.4 and 2.5) replace the still map. Florence's sentence on the map (`W.map`) appears when the destination's sign pops. The yellow ring round the tram stays the thing to press, and Power City's sign stays a second way to press the same thing.
4. The camera repair of shared 2.7, steps 1 to 4, in `makePath()`.
5. **The rest of the ride, by the travel rules T1 to T9 of shared 2.6.**
   - T4 (the camera stays on one side). Today the camera's angle round the tram goes 150, 105, 150, 168, 178, 180 degrees (`RIG`), so it swings out to the side and back again in the first third of the ride, and its distance goes 17, 15, 22, 18, 9, 3.2. Replace the first five lines of `RIG` so that both only ever move one way: angles 150, 156, 164, 172, 178 and distances 20, 20, 18, 14, 9, with heights 11, 11, 10, 8, 4.4, at the same `u` values. The last three lines (the move into the tram) stay as they are. The builder checks T4 with the Node sample: the angle changes by no more than 40 degrees in any second.
   - T3 (one direction) and the dive (T2) already hold. The builder confirms it with pictures at 0.5, 1.5 and 2.5 seconds of the dive.
   - T6 (one arrival). Two things snap today. First, `settle()` sets `s.minAspect = 2.3` in one frame at the start of the camera's move, which can change the picture's crop at once; it must be eased over the same two seconds as the move. Second, the family are put at their final places after a fixed 2.2 seconds (`tw(2.2, …)` in `squareReady()`), so on a slow frame rate they jump the last part of their walk. Each must instead stop when their own walk ends (a walk that does not loop ends by itself) and only then turn and look up; the fixed timer goes.
   - T7 (sound). The tram's roll and bell already start at the press. The music now starts at the title press and carries through. The city's evening hum fades in over the last third of the ride (`snd.hum`, from 0 to its square level between `u` of 0.66 and 1).
   - T8 holds (the ride is 23 seconds, and "Skip the ride" shows on a second visit).
   - T9 (words wait). The three sentences during the ride (`W.ride1` to `W.ride3`) carry nothing the child needs later, so they stay. They change by time, which is allowed only because they are not instructions.
6. **Proof.** The pictures of shared 2.7 step 4 and shared 2.8; a strip of twelve pictures of the arrival taken every 0.2 seconds from 0.2 seconds before the tram stops, in which nothing jumps between neighbours; and the closing's last view with City Streets drawn.

## 4. Amara's face and the other moving faults (backlog: "Game 6: Characters", and the general row "Visual quality")

All in `city/people.js`, `person()`, so that every person in every level is repaired at once.

1. **Hair and forehead.** The top block of hair (`box(head, 0, 0.47, -0.02, 0.54, 0.12, 0.5, hair)`) must not share a face with the head. Make it 0.52 deep, so that its front stands 0.01 in front of the forehead and reads as a fringe. Check the hats in the same way: no block of a hat, cap or baker's hat may have a face in the same place as a face of the head or of the hair.
2. **Blink.** The two white glints become children of their eyes (or are hidden for the 0.12 seconds of the blink), so that nothing white is left when the eyes close.
3. **Smile.** The mouth's size moves towards its smiling size and back over about 0.15 seconds, not in one frame.
4. **Standing and walking.** The value `ease` moves between 0 and 1 over about 0.3 seconds when a walk starts or stops, so the lean of the body and the tilt of the head never change in one frame.
5. **The same fault elsewhere.** The builder looks through `city/things.js`, `city/places.js`, the Forecaster and Volt for any two blocks with faces in the same place that can be seen from a level's camera, and lists what it finds and repairs in `game/NOTES.md`. This is the cross-game pass the backlog asks for, done once for Power City's shared city.
6. **Proof.** Six close pictures of Amara's head on Canal Square, 0.7 seconds apart, enlarged four times (as in the fault picture), in which the hairline is the same in all six. The same for one person in each other level who stands in the front of the picture (Kit in Weather Watch, Amara in Battery Boss, the family in Grid Balancer, Amara in the Watch Room). One pair of pictures of a blink. A strip of Amara's walk to the Forecaster's cart at the end of the opening.

## 5. Weather Watch: the jar task (backlog: "Game 6: Weather Watch")

### 5.1 What the child really does

The rack of ten jars on Kit's deck is a meter. It shows how many jars the sky, as it is set now, would fill. The child changes the sky (drags the cloud, pulls the windsock, clicks the sun and moon) and the rack and the count "Jars filled" follow at once. The first thing to find is a sky that fills all ten, so when the second thing is asked the rack is full. The present sentence, "Now can you make the jars stay empty?", is therefore wrong twice: nothing "stays" empty, and the jars are full in front of the child. The backlog's suggested wording, "empty each jar", is not what happens either, because the child never touches a jar.

### 5.2 What changes

File `levels/2-weather-watch/level.js`.

1. **The three things to find are shown together and stay.** Today each one replaces the last by a timer (`later(1.6, nextTask)`, `later(3.4, nextTask)`, `later(3.6, nextTask)`), and after the third the level moves to the sky cards by itself after 3.4 seconds. In their place, when the child has read the opening pages (section 9.2), the band shows a short list of the three things, all at once, each as a plain line of words with a small empty circle before it (no box, no pill, no yellow). They can be done in any order. When one is done, its circle is ticked, the line stays, and Florence's finding sentence (`W.t1done`, `W.t2calm` or `W.t2storm`, `W.t3done`) appears under the list and stays until the next one is done. Nothing is timed.
2. **When all three are ticked,** a yellow "Next" button of the shared instruction pattern appears, and the level goes to the sky cards only when the child presses it. The child can go on playing with the sky for as long as they like first.
3. **The second line of the list (W4)** replaces `W.t[1]`. It must say that the task is to find a sky that fills no jars at all, by changing the sky. It must not say "stay", and must not say that the child empties a jar. It should give one clue: both the sun and the wind have to stop giving. The first line (W5, in place of `W.t[0]`) and the third (W6, in place of `W.t[2]`) are reworded to the same form as the second, as statements of a thing to find and not as questions, so that the three read as one list. Their meaning does not change: fill all ten jars; make a storm in daylight and look at the turbines.
4. **The rack is named.** The count beside the rack already says "Jars filled: 8". The first opening page (section 9.2) must say that the rack shows how many jars this sky would fill, so that the child reads the rack as a meter before any task is asked.
5. **A way back.** On the sky cards step, a small yellow button (W7), meaning "put the sky back as it was", sets the cloud, the windsock and the sun and moon to the level's starting sky. This is the backlog's reset for an adjustable tool.
6. **The hints on the sky cards.** Today, holding the pointer on a card replaces Florence's instruction with the card's hint for 1.6 seconds (`onCardHover()`). The hint must instead appear as a plain line under that card and leave Florence's instruction where it is.

### 5.3 Proof

One picture of the list with nothing ticked and ten jars lit; one with the second line ticked, no jars lit and Florence's finding sentence under the list; one with all three ticked and the "Next" button; and the play script's record that the level does not leave the list until the button is pressed, after a wait of 20 seconds.

## 6. Battery Boss: an orientation, and the Old Engine before any decision (backlog: "Game 6: Battery Boss")

### 6.1 What is wrong today

The level opens with everything on the screen at once: eight windows of the day, sixteen numbers, eight pale tubes, marks for spills and puffs, three job plates, a "not sure" card and a "Run the day" button that can be pressed straight away. Florence's two paragraphs arrive by a timer. Nothing shows what can be moved or what a good day is. The Old Engine is first named in a reading that only appears under the pointer ("the Old Engine would have to make 2 jars"), and its pollution first appears in a result row. During "Run the day" Florence's sentence is replaced eight times in about eleven seconds (`says(baseSay)` inside the loop of `runDay()`), which nobody can read.

### 6.2 The orientation: "Try the jars first"

A short practice that the child does with the mouse, before the plan. It takes about a minute. During it the eight windows show only their hours and their little sky pictures; the numbers, tubes, marks, job plates and "Run the day" are not shown yet. The great jars hold 6 for the practice. Each step is one page of the shared instruction pattern. A page marked "do" has no "Next": it turns when the child does the thing, and "Back" still works.

1. **Page 1 (Next).** Florence says that this is the Jar Hall, that the ten jars are the city's battery, and that the child will try them first and the practice does not count (W8).
2. **Page 2 (do).** A yellow ring stands on the window "12:00 to 15:00". Florence says that in the middle of the day the sun and wind give more than the city uses, and asks the child to click that window (W9). On the click the hall's light turns to midday, beads of light stream in, and the jars rise from 6 to 10 over two seconds. Then sparks spill off the tops of the jars and fall. Florence says that the jars filled and saved the light, that they are full now, and that the rest spilled away and was wasted (W10). A spill mark appears under that window.
3. **Page 3 (do).** The ring moves to "18:00 to 21:00". Florence says that in the evening the city uses more than the sun and wind give, and asks the child to click the evening (W11). On the click the hall turns to dusk, beads stream out towards the city, and the jars fall from 10 to 4. Florence says that the jars gave the saved light back (W12).
4. **Page 4 (do).** The ring stays on the evening. Florence asks what happens if the evening goes on and the jars run out, and asks the child to click the evening once more (W13). On the click the jars fall from 4 to 0. At that moment a round picture opens at the lower right of the scene, in the style of the round pictures of people in Blackout Challenge: the Old Engine at the edge of the city, its chimney coughing out the flat grey-brown cloud, with dull grey-brown beads leaving it. The engine's cough and chug play. A puff mark appears under the evening window. Florence says that when the jars are empty and the city still needs light, the Old Engine starts; that it burns fuel to make light, and burning fuel puts pollution into the air; and that a good plan keeps the Old Engine off (W14). This page has "Next", because it is the page that explains pollution and must be read at the child's own pace. The round picture stays until "Next".
5. **Page 5 (do).** The practice clears: the jars go back to 2, the marks go, and the board appears in full, with the three job plates on their starting hooks and the pale tubes. Florence says that three big jobs can be done at any time of day, that the child decides when, and asks the child to move one: drag a plate to another hook, or click the plate and then the hook (W15, which replaces `W.s1b`). On the first move the pale tubes ripple as they do now. Florence says that the pale tubes are the Forecaster's guess of how full the jars will be at the end of each part of the day, and that they changed because the job moved (W16).
6. **Page 6 (Next).** Florence points at the evening window, whose "not sure" card sways. She says what `W.eveningRead` says today: the Forecaster is not sure about the evening; it may be colder, and the city may empty up to 10 jars (the present words can stay).
7. **Page 7 (the aim).** Florence says what a good day is: no light wasted, and the Old Engine not needed; and that the child should hang the three jobs and then press "Run the day" (W17). The "Run the day" button appears only now.

A child who has played Battery Boss before sees the shared "Skip the instructions" button on page 1 (shared 4.3, `seen`), which goes straight to page 7 with the board in full. This plan adds no button of its own for that.

### 6.3 Which fuel the Old Engine burns

The backlog asks for the power source to be explained, "including fossil-fuel generation". The direction never says what the Old Engine burns. W14 needs it. This is a question for the owner (section 15); the recommendation is that the Old Engine burns oil, that Florence says once that oil is a fossil fuel, and that the same sentence is used wherever the Old Engine is first met.

The Old Engine is also met in the opening, before Battery Boss ("The Old Engine has started, and it makes pollution."). In `levels/0-opening/level.js` the sentence `W.engine` gains the same short explanation (W19): it burns fuel to make light when the jars are empty, and burning fuel makes pollution. Nothing else in the opening changes.

### 6.4 Other changes in Battery Boss

File `levels/3-battery-boss/level.js`.

1. **Readings open on a click.** The readings of a tube, a spill mark, a puff mark and the "not sure" card (`tubeRead`, `sparkRead`, `puffRead`, `eveningRead`) open on a click as well as under the pointer, and a reading opened by a click stays until another is opened or a plate is moved. This is where `battery.look` is awarded.
2. **One sentence while the day runs.** The eight sentences of `W.runPart` are no longer said during the run. Florence says one sentence for the whole run (W20): the real day is running, and the child should watch the jars. What happens in each part is already shown where it happens, by the bright level in each tube, the spill of sparks and the puff with its number. After the run, a click on a window reads that part's sentence from `W.runPart` (the words stay as they are), so nothing is lost and nothing has to be read against the clock.
3. **The Old Engine is seen when it runs.** Whenever the Old Engine makes light during a real day, the same round picture as in the practice opens for as long as it runs.
4. **What needs another look.** Today "Change the plan" wipes the marks of the real day (`clearReal()`). The spill and puff marks of the last real day must stay, drawn pale, beside the Forecaster's marks until the next run, so that the child can see which parts of the day went wrong without being told what to move.
5. **A way back.** While hanging, a small yellow button (W21) puts the three jobs back on their starting hooks.
6. **The legend.** The two names over the board ("Sun and wind fill", "The city empties") stay, as plain words with no pill.

### 6.5 Proof

One picture of each of the seven pages; the round picture of the Old Engine; the board during a run with Florence's one sentence; a result followed by "Change the plan" with last time's marks still showing; and the returning child's first screen with the button that plays the practice again.

## 7. Grid Balancer: plain names, a worked example and a forecast that stays still (backlog: "Game 6: Grid Balancer")

### 7.1 Names and information

File `levels/4-grid-balancer/level.js` and its `index.html`.

1. **"Jars wasted" is removed.** The counter in the band (`WASTE`) is on the screen through every evening, but the result never uses it: the two result rows are about the hours the balance was level and the hours the lamps were on. By the backlog's own rule (remove information that has no task purpose) it goes. Waste is still shown where it happens, as sparks falling from the "Made" pan, and the worked example names it. The record keeps `wasted` as now.
2. **"Rest" is renamed (W22).** It is the middle place of the tap, where light neither goes into the jars nor comes out of them. The new name must say that the jars are left as they are. The sentences `W.tapSay.rest`, `W.full` and `W.empty` are rewritten to use the new name (W23).
3. **"Made" and "Used" stand still and carry figures.** Each name stands at one fixed place, above its own end of the beam's level position, and never moves. Each shows the number of jars on its pan as a figure, as "Made 8" and "Used 6" (the rounded values already used to draw the balls). The code that finds a new place for the names in every frame is removed.
4. **One line says the state, in one place.** Under the hub of the balance, in a fixed place, one plain line of white words with the thin dark edge says which of three states the balance is in and what follows from it (W24): level; more is being used than made, so the lights dim; more is being made than used, so light spills away. It changes only when the state changes. This is the backlog's "explain each status and its consequence".
5. **The jar gauge and the leaves are named.** The gauge beside the tap reads as "Jars: 2 of 10" (W25). The three leaves beside the glasshouse ring are explained on a page of the worked example and need no label.
6. **A pause.** During an evening the band holds a yellow "Pause" button (W26). While the evening is paused the clock stops, the things and the tap cannot be changed, and the forecast can be read; the same button, now meaning "carry on", starts it again. A live level is the one place where a child cannot otherwise stop to read.

### 7.2 The worked example

Today the level begins with the balance tipped and two paragraphs that arrive by a timer; the evening then starts by itself 0.6 seconds after the balance first comes level (`checkHold()`). In its place the child works one example with the clock stopped, as pages of the shared instruction pattern. The pans start as now: Made 8, Used 4.

1. **Page 1 (Next).** Florence says that the balance shows the whole city: on the left the power being made right now, on the right the power being used right now, and that the job is to keep it level (the meaning of `W.s1a`; W27).
2. **Page 2 (do).** Florence says that Made is heavier, so light is spilling away, and asks the child to switch on the glasshouse lamps to use some of it (W28). Only the glasshouse ring can be pressed. On the click, Used becomes 6 and the sparks thin.
3. **Page 3 (do).** Florence says that it is nearer, and asks the child to save the rest by turning the tap to "Fill the jars" (W29). Only that plate can be pressed. On the click, Used becomes 8, the balance comes level, the hub glows, the jar gauge starts to rise and the family cheer. Florence says that it is level, and that the jars are saving the spare light for later (W30).
4. **Page 4 (do).** Florence says that the sun now goes down (W31). The light of the scene sinks a little and Made falls from 8 to 4 over two seconds; the balance tips the other way and the homes dim and flicker. Florence says that more is being used than made, so the lights dim, and that the child can ask something to wait or pour light back from the jars, with any yellow thing (W32). Every ring and plate can be pressed. When the balance is level again Florence says so.
5. **Page 5 (Next).** Florence points at the three leaves and says that the glasshouse plants need their lamps for 3 hours this evening, and that each leaf is one hour (W33).
6. **Page 6 (the aim).** Florence says that the real evening runs from 17:00 to 23:00, that this first time there is no forecast, and that a good evening keeps the balance level in every hour and gives the plants their three hours (W34, which takes the place of `W.levelGo`). A yellow button (W35), meaning "start the evening", starts the clock. The things, the tap and the jars are put back to their starting state first. The evening never starts by itself.

Before the first evening with the forecast, three more pages:

7. **Page 7 (Next).** Florence says that the row of cards is the Forecaster's forecast for this evening, one card for each hour, and that the dark mark shows the hour it is now (W36).
8. **Page 8 (Next).** Florence points at the 20:00 card and says that a card that says "not sure" may turn out differently (W37).
9. **Page 9 (the aim).** Florence says to look one card ahead and get ready before the change comes, for example by filling the jars before the sun sets (W38). The "start the evening" button follows.

A child who has played Grid Balancer before sees the shared "Skip the instructions" button on page 1, which goes straight to page 6.

### 7.3 The forecast that stays in one place

1. The six cards stand in one fixed row in the strip under the rail, from the Forecaster's slot to the right edge of the picture, one card for each hour from 17:00 to 22:00. They never slide. `placeCards()` no longer moves them; it only sets which card is "now" and which are past.
2. Each card holds its hour in figures, the small pale picture of how the balance would tip, and its few words, as now (`W.cards`).
3. The hour that is running is marked by one dark marker with the word "Now" that steps from card to card at the start of each hour, and that card is drawn at full strength. Cards whose hour has passed are drawn paler. Cards to come are at full strength, so the child can always read ahead.
4. The "not sure" card keeps its gentle sway and its soft band, in its own place.
5. When the 20:00 hour has passed on the first evening, a second, bright line appears on that card and stays (W39): what really happened at 20:00, that no gust came. This is the game's own rule that the guess is pale and the real thing is bright, and it replaces Florence's passing sentence about the gust.
6. **Florence's sentence no longer changes with the hour.** `hourChanged()` no longer speaks. During an evening without the forecast Florence's band holds one sentence for the whole evening (W40): keep the balance level, and give the plants their lamps when there is light to spare. During an evening with the forecast it holds one other sentence (W41): the same, and look one card ahead. The present lists `W.hourNo` and `W.hourRib` are no longer used. Only the sentences caused by the child's own presses (`W.full`, `W.empty`) may take their place, and the evening's sentence comes back when the tap is next moved.

### 7.4 Proof

Each page of the worked example; an evening without the forecast with the fixed names and figures, the state line and no waste counter; three pictures of one evening with the forecast at 17:30, 19:30 and 21:30, laid side by side, in which every card is in the same place and only the marker and the paleness differ; the 20:00 card with its bright second line; the evening paused; and the play script's record that Florence's sentence is the same at 17:05 and at 22:55 when nothing has clunked.

## 8. Blackout Challenge: paced instructions and one safe practice (backlog: "Game 6: Blackout Challenge")

### 8.1 What is wrong today

The child is never told what a good night is. One rule that decides a result row is hidden altogether: the first tram leaves on time only if the trams charged in at least one part of the storm (`TRAM_PARTS` in `night.js`). The night begins by itself one second after the third place that can wait has been asked (`beginT`). The first decision the child ever makes with the jars' sum is the real one, at 23:00 in the storm.

### 8.2 The order of the level after the change

File `levels/5-blackout-challenge/level.js`. Pages are pages of the shared instruction pattern.

1. **Page 1 (Next).** The first sentence of `W.s1a`: this is the Watch Room. Florence then points at the row of five cards at the top and says that they are the five parts of the night, two hours each, with the Forecaster's guess for each (W42).
2. **Page 2 (Next).** The rest of `W.s1a`: the best guess is a windy, easy night; the wind fills 5 jars in every part and the city uses 5.
3. **Page 3 (do).** `W.s1b`: a keeper gets ready all the same; which places could wait; click a place to ask the people there. The counter says how many places have been asked, of six (W43, in place of `W.canWait`). When the three places that can wait have all been asked, a yellow "Next" appears. The child may go on asking the other places first. The night no longer begins by itself.
4. **The practice (section 8.3).**
5. **Page 4 (the aim).** Florence says what a good night is (W44): the homes and the hospital stay lit all night; the first tram leaves on time at 6:00, and for that the trams must charge in at least one part of the storm; and the Old Engine stays off if the child can manage it. A yellow button (W45), meaning "begin the night", begins it.
6. **21:00 to 23:00 runs** as now, with the two sentences `W.begin` and `W.part0`, which stay for the whole eight seconds.
7. **The flicker.** `W.flicker` is split into two pages. Page 5 (Next): the lights flickered; the real night is not the guessed night. Page 6 (do): press "Show the guess"; the pale picture is the Forecaster's guess; look for what is different; look out of both windows. The instruction of page 6 stays as a line under Florence's replies for the whole hunt, so that a reply to a click never removes it. The button that shows the guess says, while the guess is showing, that it hides it (W46).
8. **After the second difference** the level waits. Today it moves on after 2.6 seconds; in its place Florence's reply stays and a "Next" appears. Page 7 (do) is `W.askAgain` with the "Ask the Forecaster again" button.
9. **The new guess.** Page 8 (Next) is `W.newGuess`. Then the deciding step as now, with the sum line.
10. **A part runs** as now. Its sentences (`W.storm`, `W.dark`, `W.engineRun`) are caused by the child's press and are said again in the result, so they stay as they are.
11. **The gauge.** `W.gauge` is five sentences in one panel. It becomes three pages: page 9 (Next), the gauge on the wall says 10 jars; page 10 (Next), a moment ago the jars were lower and nothing has filled them since, so that does not fit; page 11 (do), a gauge is a machine and lightning can make a machine stick, so let us look at the jars ourselves, with the gauge's ring to press.
12. **3:00, first light and the first tram** as now.
13. **The result.** Today Florence says `W.strip`, and 2.4 seconds later that sentence is replaced by the people's words and `W.last`. In its place `W.strip` becomes a plain caption that stays above the strip of five pictures, and Florence's words (the people's sentences and `W.last`) arrive once, after the rows, and stay.

### 8.3 The practice: one safe decision with feedback

It comes after page 3 and before the aim, and takes about a minute. It is plainly not the night: the row of five cards at the top is not shown, the clock shows 20:00, and the plain word for "practice" (W47) stands beside the clock.

1. **Page P1 (Next).** Florence says that before the night there is one practice, that it does not count, and what it pretends: for one part of the night no wind blows, the jars hold 3, and the city wants 5 (W48). The gauge on the wall shows 3 and the great jars show 3.
2. **Page P2 (do).** The three places that can wait carry their yellow rings, and the Old Engine's plate can be pressed. The sum line under Florence's words says, as in the real night, how many jars there are and how many this part will use, and the warning that the jars will run out shows while the part would use more than the jars hold (`W.sum` and `W.runOut`, as they stand). Florence says that each place that waits saves 1 jar, that the Old Engine makes 1 jar and pollution with it, and that the child should change things until the warning goes, and then press the button (W49). The button (W50) means "try this part".
3. **The part runs** for four seconds, as a storm part does.
   - If the jars lasted: Florence says that the homes stayed lit, and names what it cost: the places that waited, by name, or the Old Engine's pollution, or both (W51, in its forms). She says that this is the choice a keeper makes.
   - If the jars ran out: the homes go dark half-way and the hospital's own battery light comes on, as in the real night. Florence says that the jars ran out and the homes went dark, that in the practice nothing is lost, and that the child can try again and ask a place to wait or start the Old Engine (W52).
4. **After either result** two yellow buttons show: one that tries the practice again (W53) and "Next", which goes to the aim. After a practice in which the jars lasted, "Next" is the next press; after one in which they ran out, the button that tries again is the next press. The practice never blocks the night.
5. **Afterwards** everything is put back: the jars hold 7, every place is on, the Old Engine is off, the clock shows 21:00 and the five cards return. Nothing from the practice is written to the record.

A child who has played Blackout Challenge before sees the shared "Skip the instructions" button on page P1, which goes past the practice to the aim.

### 8.4 What the trams have had

Beside the tram depot's name, three small marks show how many parts of the night the trams have charged, of the three they need (the 21:00 part, any storm part in which they ran, and the 5:00 part). They are plain marks with no box and they fill as the night goes. The aim page names them. This shows the hidden rule at the moment it matters.

### 8.5 Recovery

On "Try the night again", a part of the night that went dark last time carries a small plain mark on its card in the top row (W54 is its words for a screen reader and for the pointer: the homes went dark in this part last time). It shows where to look again without saying what to change.

### 8.6 Proof

Each page; the practice with the warning showing; both practice results; the aim page; the hunt with a reply and the instruction both on the screen; the three gauge pages; the tram's three marks at 1:00; the result with the caption above the strip; a second try with last time's mark; and the play script's record that the level waits 20 seconds at page 3 and after the second difference without moving on.

## 9. The instruction pattern: every panel that moves on by itself (backlog: "Game 6: Instruction system", and the general row "Instructions")

The shared plan's section 4 gives the module. The pages in this plan map onto it as follows, and the builder uses these four forms and no others.

- A page marked **(Next)** is a page of `pages()`. It is one or two sentences and at most about 30 words; where this plan puts more on a page than that, the builder splits it at a full stop into two pages. A page that "points at" a thing uses `point()`, the teal dashed ring.
- A page marked **(do)** inside a practice or a worked example (sections 6.2, 7.2) is a `tryIt` page: only the thing named can be pressed, "Show me" stands in place of "Next" and plays the level doing the action itself with a drawn pointer, and "Next" appears when the child has done it or has watched "Show me". Each such page therefore needs a small demonstration, which is the same change to the picture that the child's own click causes. Where this plan says a ring is yellow on such a page, it is the pressable thing's own yellow look, which the module turns on for that page.
- A page marked **(do)** that is a real step of play (dragging the bead along all 24 lanterns, hanging the jobs, asking the places) is not a page of the module. The run of pages ends before it, and its instruction then stands in Florence's band as the step's one standing sentence, which stays until the step is finished. Replies to the child's clicks appear under it and never take its place.
- A sentence in the middle of play that the level today shows for a fixed time before moving on becomes `hold()`, with "Next".

A run has at most five pages (shared 4.3). The runs in this plan are: Battery Boss, the practice (pages 1 to 4) and the plan (pages 5 to 7); Grid Balancer, the example (pages 1 to 4), the aim (pages 5 and 6) and the forecast (pages 7 to 9); Blackout Challenge, the Watch Room (pages 1 and 2), the practice (P1), the aim (page 4), the flicker (page 5), the new guess (page 8) and the gauge (pages 9 and 10). Each run is given a `seen` key (`powercity.<level word>.<run>`), so that on a later play its first page carries the shared "Skip the instructions" button. Nothing turns by time.

One rule decides which words need the pattern. An **instruction** is anything the child must read to know what to do or what a thing on the screen means; it never changes by time. A **remark** is a sentence about something the child has just caused (a reply to a click, a sentence while a test runs); it may arrive by itself, but it must stay until the child's next action, and anything in it that matters must also be in a result that stays.

The lists below name every place in the code where words appear, are replaced or the level moves on by a timer, and what happens in its place. The backlog names four levels; Weather Watch has the same fault and is listed too.

### 9.1 Demand Detective (`levels/1-demand-detective/level.js`)

1. **The opening (`dragStep()`, `W.s1`).** Four sentences at once. It becomes two pages: page 1 (Next), this is Lantern Street and yesterday is saved in these lanterns; page 2 (do), drag the yellow bead along the rail, and a lantern rises higher when the street uses more power.
2. **The hint at ten lanterns (`lightLantern()`, `says(W.s1b)`).** It replaces the instruction while the child is dragging. Its first sentence (look at what the people are doing when the lanterns are high) must be added under the instruction, not put in its place.
3. **All 24 lanterns lit (`setTimeout(…, 1100)` in `lightLantern()`).** The level moves to the flags by itself. In its place a "Next" appears; the child can go on dragging first. Then `W.s2` as page 3 (do).
4. **The third right place (`setTimeout(…, 2800)` in `placeClicked()`).** Florence's reply is shown for 2.8 seconds and the level then moves to the day cards. In its place the reply stays and a "Next" appears.
5. **The day cards (`cardsStep()`, `W.s4`).** Four sentences at once. Two pages: page 4 (Next), tomorrow is Friday, a school day, and the Forecaster guesses tomorrow from days it has already seen; page 5 (do), give it two days to learn from, by dragging two cards onto its tray or clicking a card and then the tray.
6. **The guess and the test (`guessStep()`, `testStep()`).** The sentence `W.s6` (last Friday was kept secret from the Forecaster) is shown only while the eight-second test runs and is then replaced. It moves to the page before the test: Florence says `W.s5` and `W.s6` together, with the "Test the guess on a real Friday" button. During the test her words do not change. The result then brings `W.s7`, which stays.
7. **The end (`keep()`).** The last button arrives after 0.7 seconds with the same words on the screen. This is a button arriving, not words leaving, and it stays as it is.

### 9.2 Weather Watch (`levels/2-weather-watch/level.js`)

1. **The opening (`W.play` and `W.twoClicks`).** Page 1 (Next): Kit looks after the sun terraces and the turbines, and the rack on her deck shows how many jars the sky would fill (W55, which adds the second half). Page 2 (do): for a moment you are the weather; drag the cloud, pull the windsock, or click the sun and moon; a yellow ring can also be clicked and then the place where it should go. It turns at the child's first change of the sky.
2. **The three things to find (`nextTask()`, `done()`, `checkTasks()`, `restoreLater()`).** Six timers. All are replaced by the list of section 5.2.
3. **The move to the sky cards (`later(3.4, …)` in `nextTask()`).** Replaced by "Next" (section 5.2).
4. **The sky cards (`cardsStep()`, `W.cards`).** Four sentences at once. Two pages: page 3 (Next), the Forecaster has guessed tomorrow's sky in four parts, and a part it is not sure about sways and says "not sure"; page 4 (do), for each part say how many jars it will fill, by clicking a jar to fill the rack up to there, and the sky above can be set to try things out.
5. **The hints under the pointer (`onCardHover()`).** See section 5.2, point 6.
6. **The real day and the result (`tomorrow()`, `result()`).** These follow the child's press and end in a result that stays. They stay as they are.

### 9.3 Battery Boss (`levels/3-battery-boss/level.js`)

1. **The second opening paragraph (`setTimeout(…, 3000)` at the end of the file).** Replaced by the pages of section 6.2.
2. **The sentences while the day runs (`says(baseSay)` in the loop of `runDay()`).** Eight replacements in about eleven seconds. Replaced by one sentence (section 6.4, point 2).
3. **The readings under the pointer (`read()`, `unread()`).** They replace Florence's words and put them back 1.4 seconds after the pointer leaves. Under the pointer this is a toy and may stay; opened by a click, a reading stays (section 6.4, point 1).
4. **"Change the plan" (`changePlan()`).** The hint `W.hint` follows the child's press and stays. No change.

### 9.4 Grid Balancer (`levels/4-grid-balancer/level.js`)

1. **The second opening paragraph (`setTimeout(…, 3000 / SPEED)` at the end of the file).** Replaced by the worked example (section 7.2).
2. **The evening starts by itself (`setTimeout(…, 600)` in `checkHold()`).** Replaced by the "start the evening" button.
3. **The sentence of each hour (`hourChanged()`, with `W.hourNo` and `W.hourRib`).** Five replacements in each evening. Removed (section 7.3, point 6).
4. **The sliding cards (`placeCards()`).** Replaced by the fixed row (section 7.3).
5. **The result (`resultStep()`).** The two buttons arrive 1.7 seconds after the rows, with the same words on the screen. No change.
6. **Before the forecast evening and the parade evening (`startRun()`).** Today the evening starts at once on the press of "Play the evening with the forecast". The three forecast pages of section 7.2 come first. Before the parade evening, one page (Next) says that this is a different evening, that there is a parade at 20:00 and 21:00, and that the cards show it (W56); then the "start the evening" button.

### 9.5 Blackout Challenge (`levels/5-blackout-challenge/level.js`)

1. **The second opening paragraph (`setTimeout(…, 3000 / SPEED)` at the end of the file).** Replaced by pages 1 to 3 of section 8.2.
2. **The night begins by itself (`beginT = setTimeout(beginNight, 1000 / SPEED)` in `askPlace()`).** Replaced by "Next", the practice, the aim and the "begin the night" button.
3. **The flicker (`say(W.flicker)` in `beginNight()`).** Three instructions at once, arriving with lightning and a cut to the family. Split into two pages, shown after the cut has ended (section 8.2, point 7).
4. **After the second difference (`setTimeout(…, 2600 / SPEED)` in `lookDiff()`).** Replaced by "Next".
5. **The new guess (`decideStep(W.newGuess)`).** The guess is shown as the first sentence of the deciding step, above the sum line. It becomes its own page (Next) first.
6. **The gauge (`gaugeStep()`, `W.gauge`).** Five sentences at once. Three pages (section 8.2, point 11).
7. **The result (`resultStep()`, `say(W.strip)` and then `say(...people, W.last)` after 2.4 seconds).** The first sentence becomes a caption (section 8.2, point 13).
8. **The round pictures of people (`showPic()`).** A picture closes after a few seconds. The person's sentence is in Florence's band and stays until the child's next press, so the picture may close by itself.

### 9.6 The opening and the closing

- The opening's instructions follow the child's own presses and stay until the next press. One sentence is long: `W.job`, five sentences at once when everything is lit. It becomes two pages: page 1 (Next), what Amara says about switching things on and hoping; page 2, the Forecaster and the child's job as grid keeper, with the "Go to the city map" button.
- In the closing, `afterReasons()` shows `W.three` and moves to the Mission Debrief 1.2 seconds later, and `light()` and `sixAlight()` move on after 3 and 3.4 seconds. `W.three` gets a "Next" before the debrief. The two others are replies to the child's own clicks on the towns and end on a screen that stays; they stay as they are.

### 9.7 Proof

For each of the five levels the play script waits 20 seconds on every instruction page and records that Florence's words and the step did not change. The builder gives one contact sheet for each level with every page in order.

## 10. The closing questions (backlog: "Game 6: Quiz layout" and "Game 6: Quiz purpose")

### 10.1 Layout

The question, its three answers and Florence's reply are placed together on one sheet by the shared plan's section 5. Power City uses it with no layout of its own: `levels/6-closing/debrief-pc.css` loses its rules that place the sheet, the evidence and the answers and keeps only its dressing (shared 5.3). The builder may not change `debrief/debrief.js` or `debrief/debrief.css` except as the shared plan says.

The sheet sets three limits that the questions below must keep. The evidence is 400 pixels wide and at most 250 high, so the evidence of questions 2 and 3 is drawn small and plain: if the three lines and three pictures of question 2, or the ribbon, two people and bows of question 3, do not fit at a readable size, the builder keeps the lines of words and the child's own pictures and makes the rest smaller, and says so in `game/QUESTIONS.md`. A reply is at most 60 words and a hint at most 30, so the writer chooses, from what each reply "must say" below, the facts from the child's own night first and leaves out the rest. And "Try again" and "Show the question again" no longer exist.

### 10.2 Judgment of the three questions as they stand

The three questions were redesigned on 10 December (`QUIZ-RETHINK.md`) and meet the standard of `docs/redesign/QUIZ-RETHINK-BRIEF.md`: each can be answered from the evidence on its own screen. The backlog now asks for something more particular: forecasting, trade-offs, what the automatic system cannot decide and what a person decides.

- **Question 1 (what was the same about the two parts that fell short) stays as it is.** It is the forecasting question: the Forecaster's "not sure" is the thing the two parts share. Its evidence is the child's own first day.
- **Question 2 (where most of the evening's light came from) is replaced.** It asks how a battery works, which is a fact about a machine, and it rests on Battery Boss, the level the owner found hardest to follow. Its idea is not lost: the orientation of section 6.2 now teaches it by hand.
- **Question 3 (what had really happened to the gauge) is replaced in the questions and kept in the game.** It is a good question about a machine that broke. But the stuck gauge is already told on the Mission Debrief board and in the closing's ribbon, and the backlog's fourth theme, what a machine cannot decide, has no question at all. Section 15 asks the owner whether to keep the gauge question instead.

### 10.3 The new question 2: the trade-off in the child's own night (three word buttons)

**What it is about.** In the storm nothing filled the jars for six hours. With everything on, the city would have used 17 jars (7 in the 23:00 part, with the stadium, and 5 in each of the other two), and the Jar Hall held 7. Something had to give. The question asks the child to reason about the price of keeping the homes lit, from numbers on the screen and their own night.

**Evidence.** At the top, three plain lines of words with no box (W57): for six hours the storm filled no jars; with everything on, the city would have used 17 jars, and the Jar Hall held 7; the places that can never wait use 2 jars in each part, which is 6 jars in the whole storm. Under them, the child's own three storm parts, 23:00, 1:00 and 3:00, as three small pictures side by side. The pictures are the child's own snapshots of the night from the record (`night.strip`, entries 1 to 3; when a snapshot is missing, the board's drawn picture of that part). Under each picture are small plain drawings of what happened in that part: a bow for each place that waited (from `night.waits`), the Old Engine cold or with its cloud (from `night.engine`), and the homes lit or dark (from `night.dark`). The ticks, dashes and crosses of the level's result are not shown.

**Two forms, chosen from the record.**

- **Form A, when the homes stayed lit all night (`night.ranOut` is false).** Florence asks what would have happened in the child's night with everything left on and the Old Engine off (W58). The answers (W59): (1) the jars would have run out, and the homes would have gone dark; (2) the wind would have come back in time to fill the jars; (3) the jars held enough light for the whole storm. Florence is looking for answer 1, because 17 is more than 7. Answer 2 is tempting, because the Forecaster's new guess said the storm might ease at about 3:00; the first line of the evidence rules it out. Answer 3 is tempting for a child whose night went well; the second line rules it out.
- **Form B, when the homes went dark in any part.** Florence asks what would have kept the child's homes lit (W60). The answers (W61): (1) asking more places to wait, earlier in the night; (2) waiting for the wind to come back; (3) nothing could have kept them lit. Florence is looking for answer 1. Answer 3 is tempting for a child whose night went badly, and the third line of the evidence rules it out: the places that can never wait needed only 6 jars, and there were 7. Answer 2 is ruled out by the first line.

The order of the answers is turned for form B so that the answer Florence is looking for is second there and first in form A.

**Florence's reply (W62)** uses the record. In form A it must say that 17 is more than 7, so something had to give; then what the child gave up, in their own night: the places that waited, by name, and what that cost (the plants are a day late when the glasshouse lamps waited through the storm; the match will be finished tomorrow when the stadium waited; the first tram left at 7:00 when it did), and the Old Engine's pollution if it ran, with the number of parts; and then the point: keeping the homes lit had a price, and the child chose which price to pay. In form B it must say that the homes went dark in the parts that the record names, that the places that can never wait needed only 6 of the 7 jars, so the night could have been got through, and that the child can try the night again from the map. Nothing tells the child off. Neither form says that one price is the right one.

**Hints (W63).** The hint before answering sends the child to the two numbers in the second line and asks which is bigger (form A), or to the third line and its two numbers (form B). After "the wind would have come back", the hint says that the first line says the storm filled no jars for six hours. After "the jars held enough", it says that 17 is more than 7. After "nothing could have kept them lit", it says that the places that can never wait needed 6 jars and the hall held 7.

**Movement after the right answer.** The three pictures hop in turn, and under each the bows, the cloud or the dark homes hop once.

**When Blackout Challenge was not played.** Form A, drawn from the good night in `shift.js` (`GOOD_NIGHT`), under the plain words that the child did not play Blackout Challenge this time. Florence's reply leaves out the part about the child.

### 10.4 The new question 3: what the Forecaster could not tell you (three word buttons)

**What it is about.** The Forecaster guessed the weather, and said honestly where it was not sure. It could not say which places should wait, because that depends on what matters to people: a hospital, a match, plants, trams. The child asked the people and chose. This is the question about what an automatic system cannot decide and what a person decides.

**Evidence.** On the left, the Forecaster's second ribbon exactly as it printed it at 23:00: four pale cards for 23:00, 1:00, 3:00 and 5:00, showing no wind, no wind, "not sure" with its soft band from 3:00 to 5:00, and wind. This is the same for every child and is drawn as `drawRibbon()` draws it in the level. On the right, two of the level's round pictures of people with the sentence each one said, as plain words: Nurse Bao, that the hospital can never wait, and Coach Dara, that the match can be finished tomorrow (the level's own sentences, `W.ask.hospital` and `W.dara`). Under them, the child's own choice: the places the child asked to wait during the storm, drawn with their bows (from `night.waited`), or the plain words that nothing waited.

**Florence asks** which of the three things the Forecaster could not tell the child (W64).

**Answers (W65).** (1) How much wind the storm would bring. (2) Which places should wait. (3) When the storm might ease. Florence is looking for answer 2. Answer 1 is ruled out by the first two cards, which show no wind. Answer 3 is the tempting one, because the card says "not sure"; but the card does give a time, from 3:00 to 5:00, so the Forecaster did tell the child, and it was honest about how sure it was.

**Florence's reply (W66)** must say that the Forecaster guesses the weather from patterns; that it told the child there would be no wind, and when the storm might ease, and that it was not sure; that nothing on its ribbon says which places matter most, because a machine that guesses the weather does not know what a hospital or a match needs; that the child asked the people and then chose; and what the child chose, from the record: the places that waited, by name, or that nothing waited. It ends with Florence's own part: she told the child what the Forecaster said and what really happened, and the choice was the child's.

**Hints (W67).** The hint before answering tells the child to read the four cards and say what each one is about. After "how much wind", the hint says that the first two cards show no wind at all, so the Forecaster did say. After "when the storm might ease", it says that the third card gives a time, from 3:00 to 5:00, and says "not sure", which is telling the child honestly.

**Movement after the right answer.** The two round pictures nod, and then each bow on the child's places hops in turn.

**When Blackout Challenge was not played.** The same screen with the places of the good night, under the plain words that the child did not play it this time. Florence's reply leaves out what the child chose.

### 10.5 How the three sit together, and what else changes

Question 1 is about a forecast and its "not sure" (Weather Watch). Question 2 is about a trade-off (the child's night). Question 3 is about what the machine could not decide and what the child decided. The answer Florence is looking for is last in question 1, first or second in question 2 and second in question 3. Florence's opening sentence before question 1 stays as it is. The Mission Debrief board is not changed.

Files: `levels/6-closing/debrief-pc.js` (the evidence and the two questions), `levels/6-closing/debrief-pc.css`, and `levels/6-closing/shift.js` (`readShift()` gives the three storm parts: what waited, whether the Old Engine ran and whether the homes were dark in each; whether the night ran out; and the list of places that waited). The record written by Blackout Challenge already holds all of it (`night.waits`, `night.engine`, `night.dark`, `night.ranOut`, `night.waited`, `night.strip`, `night.tram`). Nothing new is stored except the child's first answers, as now.

Proof: each question with a full record, with a night that went dark, with a night in which the Old Engine ran, and with Blackout Challenge not played; each hint; and each reply after the right answer.

## 11. The other general rows, applied to Power City

1. **Navigation.** The owner decided on 12 December that there is no menu: the one round map button stays and is the same in all six games, and the map it opens leads to the world map and to every completed game. The shared plan's sections 3.3 to 3.5 give it. In `game/game.js` the round map button in a level gets its words under the pointer; the city map gets the round globe button at the top left, which opens the world map screen with `?from=power`; the "AI Lab start page" button leaves the city map; and the small buttons, which today stand one under another at the top right, become one row there in the shared order: "My discoveries", "Start a new game", music. The builder who does the round button in all six games (shared order of work, step 3) does this, not Power City's builder.
2. **Input clarity (shared rules I1 to I9).** No action in Power City needs holding. Every drag can also be done as two clicks, and each "do" page that asks for a drag says so in its own sentence (sections 6.2, 9.1 and 9.2). The three adjustable tools get a way back: the sky (section 5.2, point 5), the three jobs (section 6.4, point 5) and the evening (the pause, section 7.1, point 6). In Blackout Challenge every choice is already a toggle that undoes itself, and the "Show the guess" button names its second meaning (W46). After every press that changes something, something changes at once at the place of the press, as now.
3. **Information design.** What is removed: "Jars wasted" (section 7.1). What is renamed: "Rest" (W22), the counter of places asked (W43), the jar gauge (W25). What stays, with its purpose now explained on a page before it matters: the numbers over the Battery Boss windows, the pale tubes, the spill and puff marks, the leaves, the row of five cards in the Watch Room, and the sum line. Every clock in the game is a working clock of its level and is digital. The builder checks each level's pictures for any other number or label that no page explains, and lists it in `game/QUESTIONS.md` without removing it.
4. **Feedback and recovery.** Each level already keeps earlier tries on show and has its own "try again" route. Added by this plan: last time's marks in Battery Boss (section 6.4, point 4) and last time's dark parts in Blackout Challenge (section 8.5), each drawn with the shared teal dashed ring of rule F3, the bright line of what really happened on the 20:00 card (section 7.3, point 5), and the discovery book's clues (shared plan, section 1.5).
5. **Visual quality.** Section 4, the arrival in section 3, and the shared pass of rules V1 to V7 (shared 6.4): one contact sheet for each level with the start, middle and end of each animated scene, each rule marked as seen right, seen wrong or not shown.

## 12. Pacing (backlog: "Game 6: Pacing")

The adult play took about 40 minutes, partly because activities had to be played again to be understood. This plan removes no decision. It adds about four minutes of guided doing (the Battery Boss practice, the Grid Balancer example, the Blackout practice) and the time a child takes to press "Next". It removes the replays that came from not understanding. After the build, the main session times one whole play by a person who reads every page, and one by the play script, and writes both in `docs/RELEASES.md`. If the whole play is longer than 50 minutes, the first things to shorten are the pages a returning child sees, not the decisions.

## 13. The full check before the next playtest (backlog: "Game 6: Release QA", and the general row "Release standard")

The check is the shared plan's section 7, routes A to J, by mouse at 1280 by 720, with routes A and H also at 1366 by 768. Touch is not checked, as the shared plan says. The list below says what those routes mean in Power City.

1. A whole play from the title beat to the last view, straight through, with every page read.
2. A careless play: clicks on things that cannot be pressed, double clicks, "Next" pressed as fast as possible, "Back" pressed on every page, a level left half-way by the map button and entered again.
3. The branches: Demand Detective with two school days and with a Sunday and the parade day; Weather Watch with one day and with two; Battery Boss with a plan that needs the Old Engine and one that does not; Grid Balancer with all three evenings, and paused; Blackout Challenge with a good night, a night that goes dark, a night with the Old Engine, both practice results and a second try; the closing with each form of each question and with levels not played.
4. The discovery ledger: all fifteen can be earned, none twice, and the fact card shows at 75 and not below.
5. Words: every new sentence fits its place at both sizes, with nothing cut and nothing smaller than 14 pixels.
6. Totals: the figures on the screen agree with one another in every level (the sum line and the gauge in Blackout Challenge, "Made" and "Used" and the balls on the pans in Grid Balancer, the count and the rack in Weather Watch).
7. The main session looks at one contact sheet for each level and the fault pictures of sections 3 and 4 before anything is released.

## 14. The words for the writer

Each item says what the sentence must say; the sections named give the detail and every variant. The writer follows `tools/text/prompt.md` and the owner's word rules.

- W1. The fifteen reason sentences and fifteen clue sentences of the ledger (section 2.2).
- W2, W3. The fact card's title and text (section 2.3).
- W4, W5, W6. The three things to find in Weather Watch, as one list (section 5.2).
- W7. The button that puts the sky back (section 5.2).
- W8 to W17. The pages of the Battery Boss practice (section 6.2).
- W18. Not used: the shared "Skip the instructions" button takes its place.
- W19. The opening's sentence when the Old Engine starts (section 6.3).
- W20. Florence's one sentence while the day runs (section 6.4).
- W21. The button that puts the three jobs back (section 6.4).
- W22, W23. The new name for "Rest" and the three sentences that use it (section 7.1).
- W24. The three forms of the state line (section 7.1).
- W25. The jar gauge's words (section 7.1).
- W26. "Pause" and its second meaning (section 7.1).
- W27 to W38. The pages of the Grid Balancer example and the forecast pages, and the "start the evening" button (section 7.2).
- W39. The bright line on the 20:00 card (section 7.3).
- W40, W41. Florence's one sentence for an evening without the forecast and with it (section 7.3).
- W42 to W46. Blackout Challenge: the five cards, the counter of places asked, the aim, "begin the night", and the second meaning of "Show the guess" (section 8.2).
- W47 to W53. The practice (section 8.3).
- W54. The mark for a part that went dark last time (section 8.5).
- W55. The first opening page of Weather Watch (section 9.2).
- W56. The page before the parade evening (section 9.4).
- W57 to W63. Question 2: the three lines of evidence, the two forms of the question and their answers, the reply in each variant, and the hints (section 10.3).
- W64 to W67. Question 3: the question, the answers, the reply in each variant, and the hints (section 10.4).

Sentences that are split across pages without a change of meaning (sections 8.2 and 9) are split at their full stops by the builder and need no writer.

## 15. Questions for the owner

1. **What does the Old Engine burn?** The backlog asks for fossil-fuel generation to be explained before pollution matters. Recommendation: it burns oil, and Florence says once, when the Old Engine first starts, that oil is a fossil fuel and that burning it puts pollution into the air.
2. **May questions 2 and 3 be replaced?** The backlog asks for questions about forecasting, trade-offs, what a machine cannot decide and what a person decides. Recommendation: keep question 1, replace question 2 (where the evening's light came from) with the trade-off in the child's own night, and replace question 3 (the stuck gauge) with what the Forecaster could not tell the child. The other choice is to keep the gauge as question 3 and have no question on what a machine cannot decide.
3. **May the "Jars wasted" counter be removed from Grid Balancer?** The backlog asks for it to be explained; it also asks for information with no task purpose to be removed, and no result uses this counter. Recommendation: remove it, and let the falling sparks and the state line show waste.
4. **May Grid Balancer have a "Pause" button?** It is the only live level, and a pause is the only way a child can stop to read the forecast. Recommendation: yes, with the controls locked while it is paused.
5. **May the Weather Watch task give a clue?** The corrected task is to find a sky that fills no jars. Recommendation: yes, its sentence also says that both the sun and the wind have to stop giving, because without that the task is a guessing game.

The shared plan asks the owner about touch, the title beat and the names of the discoveries; this plan does not ask them again.

## 16. The order of work

This is step 4 of the shared plan's order of work, for Power City.

1. The shared parts are built first by their own builders (shared order, steps 1 to 3): the discovery module, the instruction module, the question sheet, the world with City Streets and the arrival, and the round button.
2. `city/people.js` (section 4) and the tram's camera (section 3), with their proof pictures. These are small, they are certain, and every later picture is better for them.
3. The instruction pattern through the five levels, the opening and the closing (section 9), with the split sentences only. No new words are needed for this step, so it can start before the writer has finished.
4. The writer writes W1 to W67 while steps 2 and 3 are built.
5. Battery Boss (section 6), then Grid Balancer (section 7), then Blackout Challenge (section 8), then Weather Watch (section 5). One level at a time, each with its pictures looked at before the next begins.
6. The ledger and its fifteen calls (section 2), once the levels are in their new form.
7. The two new questions (section 10), after the owner has answered question 2 of section 15.
8. The full check (section 13), the timing of a whole play (section 12), and the release notes.
