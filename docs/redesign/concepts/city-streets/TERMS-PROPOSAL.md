# City Streets: proposed easier words

This is a proposal only. No game file was changed. It follows the owner's request of 1 December 2026: "The word cable does not make sense. For any words that do not make sense, propose easier to understand, more commonly used terms." I read all seven steps again: the six part folders, `game/game.js` and `journey/eco-to-streets.js` (read only). This time there is no length limit, and I included the button words, signs, plates, stamps, check names and word buttons that I left alone in the first pass (`TEXT-REVISION.md`).

Each entry says what the thing really is, from the code that draws it, then gives a proposed term and one alternative, every sentence that holds the word as Before and After with file and line, the change in length, and what else matches on the words. The entries run from the most confusing to the least. The counts of characters are for the quoted text only. A positive number means the After is longer.

The rules that bind every After: plain British English in full sentences, "check" never "lens", "plan" never "solution", Florence is never wrong, the shuttle can fail tests, and the meaning, facts and numbers stay the same. Where a term first appears, the After sentence says what it is.

There are 24 entries.

## Contents

1. cable (and "tick", "ticks", "ticked") (Traffic Detective)
2. plate ("Fix the plate", "The plate") (Shuttle Test)
3. stripes ("2 stripes before the line", "1 stripe past the line") (Shuttle Test)
4. rail ("The morning on the rail") (Build the Bus Network)
5. lamps, as a unit of waiting ("waited for 3 lamps") (Redesign the Street)
6. pins, for bus stops ("plant a pin") (Build the Bus Network)
7. board (four different things) (Traffic Detective, the opening, the Shuttle Test, Morning Rush)
8. flags ("every flag is still standing") (Shuttle Test)
9. safety bar (Shuttle Test)
10. dummy ("the dummy") (Shuttle Test)
11. cut-outs ("the small cut-outs at the crossing") (Shuttle Test)
12. trolley (Shuttle Test)
13. practice bay (Shuttle Test)
14. green figure (Traffic Detective)
15. island ("the island in the middle") (Traffic Detective)
16. neighbourhood ("Every neighbourhood", "reach every neighbourhood") (Morning Rush)
17. depot (and "depot mechanic") (Build the Bus Network (and Traffic Detective))
18. posts ("the posts are up", "Posts: up") (Morning Rush)
19. district (all parts and the joined game)
20. network ("Build the Bus Network") (Build the Bus Network)
21. figure (a small person drawn as a symbol) (Redesign the Street and Morning Rush)
22. pupil (Build the Bus Network)
23. "Tap" and "Click" (Shuttle Test (against all other parts))
24. Run ("Run the morning", "Run the street", "Run the test") (Build the Bus Network, Redesign the Street, Shuttle Test)


## 1. cable (and "tick", "ticks", "ticked")

**Decided differently by the owner (1 December 2026):** the cable is dropped from the story. Florence simply counted the cars as they drove past. The sentences were rewritten that way and are listed in `TEXT-REVISION.md` under "Cable and rail". The proposal below is kept as a record only.

**Part:** Traffic Detective

**What it really is:** A thin black strip lying across the two lanes that lead to the crossroads, with a small grey box and a lamp on the pavement beside it (`traffic-detective/part.js:47`). Each time a car, bus or van drives over it, the lamp flashes, a beep sounds and the number on a sign above the box goes up by one (`part.js:100`). It is a road traffic counter. It is not a cable in the sense a child knows (a wire or a rope), and nothing on the screen says what it is for. "Tick" is used for the count it makes, which a child may only know as the sound of a clock or a mark of "correct".

**Proposed term:** counting strip ("counts"; "the strip counted 5"). **Alternative:** road counter.

**Every place it appears:**

- `traffic-detective/part.js:145`
  - Before: This is the driver, on the way to work. The queue I counted is all around.
  - After: This is the driver, on the way to work. The queue I counted is all around. The black counting strip across the road counts every car that drives over it.
  - Length: 79 characters longer. First place the strip is explained. The sign over the strip already shows on this screen, so the explanation has to be here.
- `traffic-detective/part.js:49`
  - Before: `The cable has ticked ${ticks} ${ticks === 1 ? 'time' : 'times'}`
  - After: `The strip has counted ${ticks}`
  - Length: 33 characters shorter. The sign over the strip box: a small plate.
- `traffic-detective/part.js:147`
  - Before: Nearly there. The cable is just ahead.
  - After: Nearly there. The counting strip is just ahead.
  - Length: 9 characters longer.
- `traffic-detective/part.js:148`
  - Before: The cable ticks once for every car that crosses it.
  - After: The counting strip counts one for every car that drives over it.
  - Length: 13 characters longer.
- `traffic-detective/part.js:150`
  - Before: `The cable ticked ${ticks} times, once for each car. That is what I was asked to count.`
  - After: `The counting strip counted ${ticks}, one for each car. That is what I was asked to count.`
  - Length: 3 characters longer.
- `traffic-detective/part.js:165`
  - Before: My cable counts cars, so it counted nothing for the two of them.
  - After: My counting strip counts cars, so it counted nothing for the two of them.
  - Length: 9 characters longer.
- `traffic-detective/part.js:176`
  - Before: My cable is on the road at the crossroads. It never saw her.
  - After: My counting strip is on the road at the crossroads. It never counted her.
  - Length: 13 characters longer.
- `traffic-detective/part.js:120`
  - Before: One tick of the cable
  - After: Counted once
  - Length: 9 characters shorter. Caption of a photograph card (336 px wide, one line at 21 px).
- `traffic-detective/part.js:189`
  - Before: tickWords = 'One tick for the whole bus'
  - After: tickWords = 'Counted as one: the whole bus'
  - Length: 3 characters longer. The sign over the strip box.
- `traffic-detective/part.js:190`
  - Before: The cable ticked once for the whole bus, just as it does for a car with one person in it.
  - After: The counting strip counted the whole bus as one, just as it counts a car with one person in it.
  - Length: 6 characters longer.
- `traffic-detective/part.js:205`
  - Before: The van never reached my cable, so my count has nothing here.
  - After: The van never drove over my counting strip, so my count has nothing here.
  - Length: 12 characters longer.

**Space:** Only the two signs (the strip sign and the photograph caption) sit in a small space. "Counted once" is shorter than the caption it replaces.

**What matches on these words:** No code compares these words. `traffic-detective/play.mjs` finds its moments by the names given to `note()` (lines 25 to 36 of that file), not by words on the screen, and it presses no button with "cable" or "tick" in it. The joined game (`game/game.js`) does not read them. In `things.js` the words "Florence counted the cars" and the plan labels are unaffected. Variable names (`CAB`, `cableLamp`, `ticks`) stay as they are.


## 2. plate ("Fix the plate", "The plate")

**Part:** Shuttle Test

**What it really is:** A yellow-edged panel on the side of the shuttle (`shuttle-test/hall.js:93`). When the child "fixes" it on, it shows three rows of small picture tiles: "Passed", "Did not pass" and "Not tested" (`game.js:146`). It is a report of what the shuttle has been tested on. A child may think of a dinner plate or a number plate.

**Proposed term:** label ("the label on the shuttle"). **Alternative:** report sign.

**Every place it appears:**

- `shuttle-test/game.js:45`
  - Before: or fix the plate to the shuttle.
  - After: or put the label on the shuttle. The label lists what the shuttle passed.
  - Length: 41 characters longer. This is the first place the plate is named. It is in the line of text beside the buttons.
- `shuttle-test/game.js:46`
  - Before: toPlate: 'Fix the plate'
  - After: toPlate: 'Put on the label'
  - Length: 3 characters longer. A button in a row of up to three buttons. It is three characters longer.
- `shuttle-test/game.js:53`
  - Before: plateT: 'The plate'
  - After: plateT: 'The label'
  - Length: the same length. The step title, same length.
- `shuttle-test/game.js:148`
  - Before: The plate says what you found out. The EcoShuttle has passed
  - After: The label on the shuttle says what you found out. The EcoShuttle has passed
  - Length: 15 characters longer. The rest of the sentence ("... N tests that you chose.") is unchanged.

**Space:** The button row at the bottom is the tight place. "Put on the label" is 16 characters against 13.

**What matches on these words:** `shuttle-test/play.mjs` presses the button by its words (line 68, "Fix the plate"), and so does the joined game (`game/play.mjs:115`). They must change with the button. The page address option `?at=plate` and the internal name `plate` (`shuttle-test/game.js:164` to `166`) are not words on the screen and can stay. `game/game.js:113` mentions `at=plate` only in a comment. Morning Rush and the closing read only the saved ids, not these words.


## 3. stripes ("2 stripes before the line", "1 stripe past the line")

**Part:** Shuttle Test

**What it really is:** The lane in the test hall has painted stripes one metre apart before and after the stop line, and a number card stands beside each stripe (`shuttle-test/hall.js:5` to `6`). So "2 stripes before the line" means the shuttle stopped 2 metres before the stop line. A child sees stripes as a pattern (zebra stripes), not as a measure.

**Proposed term:** metres ("2 metres before the line"). **Alternative:** steps (not recommended: steps differ in size).

**Every place it appears:**

- `shuttle-test/game.js:55`
  - Before: const stripes = (n) => `${Math.abs(n)} ${Math.abs(n) === 1 ? 'stripe' : 'stripes'} ${n < 0 ? 'before' : 'past'} the line`
  - After: const stripes = (n) => `${Math.abs(n)} ${Math.abs(n) === 1 ? 'metre' : 'metres'} ${n < 0 ? 'before' : 'past'} the line`
  - Length: 2 characters shorter. This one function makes the words in every sentence below, so only this line has to change. One metre is 1 character shorter than "stripe" in the plural and in the singular.
- `shuttle-test/game.js:74`
  - Before: It stopped ${stripes(stop)}, and every flag is still standing.
  - After: It stopped ${stripes(stop)}, and every flag is still standing.
  - Length: the same length. Reads "It stopped 2 metres before the line, ..." after the change. See also the flags entry.
- `shuttle-test/game.js:77`
  - Before: The safety bar stopped it ${stripes(stop)}.
  - After: The safety bar stopped it ${stripes(stop)}.
  - Length: the same length. Reads "... stopped it 1 metre past the line." after the change.
- `shuttle-test/game.js:120`
  - Before: Stopped ${stripes(stop)}
  - After: Stopped ${stripes(stop)}
  - Length: the same length. The label above the shuttle after a drive; it has a dashed edge for a drive past the line. A little shorter than before.

**Space:** The label above the shuttle is small. The change makes it shorter.

**What matches on these words:** Nothing matches on the word "stripe" except the function. The number cards painted in the hall (`shuttle-test/hall.js:123`) show bare numbers. The owner may want "m" added there; that is a picture, not text, so I did not propose a change.


## 4. rail ("The morning on the rail")

**Decided differently by the owner (1 December 2026):** the shelf has no name. The step is now "Who was on time?" and Florence says "Everyone is lining up in three groups: On time, Late and Left at home." Listed in `TEXT-REVISION.md` under "Cable and rail". The proposal below is kept as a record only.

**Part:** Build the Bus Network

**What it really is:** A long strip along the front edge of the wooden model. It has three sections called "On time", "Late" and "Left at home". After the morning, the twelve people walk to it and stand in their section (`room.js:138` to `142`). It is not a rail for anything to run on.

**Proposed term:** line-up ("The morning line-up"). **Alternative:** results row.

**Every place it appears:**

- `build-the-network/part.js:112`
  - Before: step: 'The morning on the rail', say: ['Everyone is walking to the rail.']
  - After: step: 'The morning line-up', say: ['Everyone is walking to the front. They stand under On time, Late or Left at home.']
  - Length: 45 characters longer. The step title and Florence's line. The button before it is already "Line everyone up", so the new word matches.

**Space:** Florence's text area has room.

**What matches on these words:** The part's `play.mjs` does not look for these words (it uses `Line everyone up` and a shot name `morning-1-on-the-rail`, which is a file name only, `play.mjs:36`). The functions `onRail`, `rail()` and the plate class `rail` are code and stay.


## 5. lamps, as a unit of waiting ("waited for 3 lamps")

**Part:** Redesign the Street

**What it really is:** A tall black post beside the crossing has five lights in a column. Each light switches on after about two seconds of the family waiting (`street.js:85` and `part.js:146`), so the number of lit lights is a measure of the wait. "Waited for 3 lamps" does not make sense, and "lamp" is also the word for street lights.

**Proposed term:** waiting lights ("3 of the 5 waiting lights came on"). **Alternative:** waiting bars.

**Every place it appears:**

- `redesign-the-street/part.js:20`
  - Before: Your family is waiting to cross. Another waiting lamp lights each time they have to wait longer.
  - After: Your family is waiting to cross. The five lights on the post show how long they wait: another light comes on each time they have to wait longer.
  - Length: 48 characters longer. First place the lights are explained.
- `redesign-the-street/part.js:36`
  - Before: `Your family waited for ${r.lamps} ${r.lamps === 1 ? 'lamp' : 'lamps'}.`
  - After: `Your family waited. ${r.lamps} of the 5 waiting lights came on.`
  - Length: 7 characters shorter. The result under the "Crossing the street" check, a small tile; this is 24 characters longer. A shorter form is `Waiting lights: ${r.lamps} of 5.`, which is 6 characters shorter, but it is a label and not a sentence.
- `redesign-the-street/part.js:77`
  - Before: `${v.lamps} of 5 waiting lamps`
  - After: `${v.lamps} of 5 waiting lights`
  - Length: 1 characters longer. The text read aloud for the row of dots (not shown).

**Space:** The check tile under the street is small and already crowded. Prefer the shorter label if the sentence does not fit.

**What matches on these words:** Nothing matches on the words. `redesign-the-street/play.mjs` presses buttons only (it does not press "lamp"). The names `lamps`, `lampWords` and `lampsLit` are code and stay.


## 6. pins, for bus stops ("plant a pin")

**Part:** Build the Bus Network

**What it really is:** In this part each pin is a bus stop, a flag on a pole that the child puts on a yellow place on the model (`room.js:106`). In Traffic Detective a "pin" is a different thing (a marker on the plan for the place where a journey went wrong). The same word names two things.

**Proposed term:** bus stop ("put a bus stop", "take the bus stop away"). **Alternative:** stop marker.

**Every place it appears:**

- `build-the-network/part.js:116`
  - Before: The route is yours now. You can move the pins and run the morning again.
  - After: The route is yours now. You can move the bus stops and start the morning again.
  - Length: 7 characters longer. Also uses "start" for "run", see the Run entry.
- `build-the-network/part.js:127`
  - Before: Click a yellow place to plant a pin. Click a pin to pull it out. Every stop makes the ride longer for everyone on the bus.
  - After: Click a yellow place to put a bus stop there. Click a bus stop to take it away. Every stop makes the ride longer for everyone on the bus.
  - Length: 15 characters longer. First place the stops are explained. This line is 8 characters longer; it sits in Florence's text area.
- `build-the-network/part.js:126`
  - Before: Put Florence's pins back
  - After: Put Florence's stops back
  - Length: 1 characters longer. A button in a row of two. Shorter by 3 characters.

**Space:** The button is shorter.

**What matches on these words:** `build-the-network/play.mjs` does not press a button with "pin" in it (I searched `build-the-network/play.mjs` and `game/play.mjs` for "pins back" and found nothing). The names `pins`, `setPins` and `pinsNow` are code and stay. The word "pin" in Traffic Detective is kept.


## 7. board (four different things)

**Part:** Traffic Detective, the opening, the Shuttle Test, Morning Rush

**What it really is:** "Board" names four different things. (1) In Traffic Detective, "my board" is the noticeboard in the square with a plan of the town and Florence's counts on it. (2) In the opening, "the board" is a map of the town on a post, with six yellow markers and a "You are here" mark (`opening.js:99`). (3) In the Shuttle Test, "the test board" is a wall of tiles for the tests, with a tick, a cross or a question mark on each (`game.js:54`). (4) In Morning Rush, "the bus stop board" is the sign at the park gate that shows how often the buses run (`level.js:198`).

**Proposed term:** (1) my map, (2) the map, (3) the test chart, (4) the timetable sign. **Alternative:** (3) the test wall; (4) the bus sign.

**Every place it appears:**

- `traffic-detective/part.js:136`
  - Before: My board shows 14 cars in a queue.
  - After: My map shows 14 cars in a queue.
  - Length: 2 characters shorter. First sentence of the part.
- `traffic-detective/part.js:157`
  - Before: My board has nothing at this place.
  - After: My map has nothing at this place.
  - Length: 2 characters shorter.
- `traffic-detective/part.js:172`
  - Before: My board has nothing here either.
  - After: My map has nothing here either.
  - Length: 2 characters shorter.
- `traffic-detective/part.js:233`
  - Before: My board still shows what I was first asked to count, which is cars.
  - After: My map still shows what I was first asked to count, which is cars.
  - Length: 2 characters shorter.
- `traffic-detective/part.js:233`
  - Before: The strip under the board shows what I count at your pins.
  - After: The sign under the map shows what I count at your pins.
  - Length: 3 characters shorter. This "strip" is a long white sign under the plan, not the counting strip. The word "strip" is changed here so that it names only one thing.
- `opening-and-recap/opening.js:205`
  - Before: Click a yellow marker on the board.
  - After: Click a yellow marker on the map.
  - Length: 2 characters shorter.
- `opening-and-recap/opening.js:205`
  - Before: Click a yellow marker on the board to look at that place.
  - After: Click a yellow marker on the map to look at that place.
  - Length: 2 characters shorter.
- `shuttle-test/game.js:37`
  - Before: back: 'Back to the test board'
  - After: back: 'Back to the test chart'
  - Length: the same length. A button; it is the same length.
- `shuttle-test/game.js:101`
  - Before: step: 'The test board'
  - After: step: 'The test chart'
  - Length: the same length.
- `shuttle-test/game.js:54`
  - Before: board: ['Test\nboard', 'Your\ntests']
  - After: board: ['Test\nchart', 'Your\ntests']
  - Length: the same length. Painted on the wall of tiles.
- `morning-rush/level.js:198`
  - Before: Bus stop board: ${
  - After: Timetable sign: ${
  - Length: the same length. The sign over the bus stop board; 2 characters longer.

**Space:** The sign in Morning Rush is a small plate.

**What matches on these words:** `opening-and-recap/play.mjs` taps "marker" by name and presses no button with "board". But `shuttle-test/play.mjs` waits for the button "Back to the test board" at lines 56, 58, 59, 60, 61 and 65, and `game/play.mjs:101` does too, so the Shuttle Test button words must change in those files together with the game. The step names are used as `S.step` ids only in code. The variable `board` and the shot names stay.


## 8. flags ("every flag is still standing")

**Part:** Shuttle Test

**What it really is:** Five soft flags stand on the stop line. If the shuttle drives through the line they fall over (`hall.js:129` to `135`). Nothing on the screen says what they are for, so "every flag is still standing" does not make sense on its own.

**Proposed term:** soft flags on the stop line (keep the word "flag", say where they are). **Alternative:** markers.

**Every place it appears:**

- `shuttle-test/game.js:74`
  - Before: It stopped ${stripes(stop)}, and every flag is still standing.
  - After: It stopped ${stripes(stop)}, so none of the soft flags on the stop line fell over.
  - Length: 20 characters longer. First place the flags are mentioned in words.
- `shuttle-test/game.js:78`
  - Before: The flags are soft, and nothing was hit.
  - After: The flags on the stop line are soft, and nothing was hit.
  - Length: 17 characters longer.

**Space:** Both sentences are in Florence's text area, which has room.

**What matches on these words:** No code or `play.mjs` matches on these sentences.


## 9. safety bar

**Part:** Shuttle Test

**What it really is:** A soft, padded bar that rises up across the lane at the far end (`hall.js:7`, `137`), just before whatever the shuttle meets. If the shuttle did not stop in time, the bar stops it. A child may think of the bar in a fairground ride, or of a metal bar.

**Proposed term:** padded barrier. **Alternative:** soft stopper.

**Every place it appears:**

- `shuttle-test/game.js:77`
  - Before: The safety bar stopped it ${stripes(stop)}.
  - After: The padded barrier at the end of the lane stopped it ${stripes(stop)}.
  - Length: 27 characters longer.

**Space:** Florence's text area has room.

**What matches on these words:** No code or `play.mjs` matches on this sentence.


## 10. dummy ("the dummy")

**Part:** Shuttle Test

**What it really is:** A padded model of a walking person, with a face painted on both sides, standing on a small base at the far end of the lane (`hall.js:59`). It is a crash-test dummy. A child may only know a baby's dummy (a pacifier).

**Proposed term:** model person. **Alternative:** padded person.

**Every place it appears:**

- `shuttle-test/game.js:25`
  - Before: walker: 'the dummy'
  - After: walker: 'the model person'
  - Length: 7 characters longer. This phrase fills the sentence "The shuttle noticed ${th} early ..." and "It did not notice ${th} at all."
- `shuttle-test/game.js:25`
  - Before: cones: 'the cones and the dummy'
  - After: cones: 'the cones and the model person'
  - Length: 7 characters longer.

**Space:** Florence's text area has room.

**What matches on these words:** The ids `walker` and `cones` are code (`game.js:25`, `hall.js`). Only the words change. No `play.mjs` matches.


## 11. cut-outs ("the small cut-outs at the crossing")

**Part:** Shuttle Test

**What it really is:** Flat figures of children, painted on wood, with a face on both sides (`hall.js:36` to `37`). The word "cut-out" is the name in craft, but a child may not know it.

**Proposed term:** wooden figures. **Alternative:** painted wooden children.

**Every place it appears:**

- `shuttle-test/game.js:25`
  - Before: crossing: 'the small cut-outs at the crossing'
  - After: crossing: 'the small wooden children at the crossing'
  - Length: 7 characters longer.
- `shuttle-test/game.js:41`
  - Before: Tap the yellow places to put up the crossing sign and the small cut-outs.
  - After: Click the yellow places to put up the crossing sign and the small wooden children.
  - Length: 9 characters longer. This also changes "Tap" to "Click", see the Tap entry.
- `shuttle-test/game.js:43`
  - Before: Tap the yellow place to put up the crossing sign and the small cut-outs.
  - After: Click the yellow place to put up the crossing sign and the small wooden children.
  - Length: 9 characters longer.

**Space:** Florence's text area has room.

**What matches on these words:** No code or `play.mjs` matches. The id `crossing` stays.


## 12. trolley

**Part:** Shuttle Test

**What it really is:** A low flat base on small wheels. The wooden cyclist and the wooden dog stand on one and are rolled across the lane (`hall.js:42`). In British English "trolley" is mostly a shopping trolley.

**Proposed term:** little cart. **Alternative:** wheeled stand.

**Every place it appears:**

- `shuttle-test/game.js:40`
  - Before: The wooden cyclist rolls across the lane on a trolley.
  - After: The wooden cyclist rolls across the lane on a little cart.
  - Length: 4 characters longer.
- `shuttle-test/game.js:41`
  - Before: The wooden dog waits on its trolley.
  - After: The wooden dog waits on its little cart.
  - Length: 4 characters longer.

**Space:** Florence's text area has room.

**What matches on these words:** No code or `play.mjs` matches.


## 13. practice bay

**Part:** Shuttle Test

**What it really is:** The far end of the same hall, where a shelf of crates (the practice sets) stands and the shuttle sits overnight (`hall.js:287`). "Bay" is a garage word, or a word for a place in a car park.

**Proposed term:** practice room. **Alternative:** practice area.

**Every place it appears:**

- `shuttle-test/game.js:44`
  - Before: The shuttle can practise in the practice bay.
  - After: The shuttle can practise in the practice room.
  - Length: 1 characters longer.
- `shuttle-test/game.js:46`
  - Before: toBay: 'Go to the practice bay'
  - After: toBay: 'Go to the practice room'
  - Length: 1 characters longer. A button in a row of up to three buttons; one character longer.
- `shuttle-test/game.js:127`
  - Before: 'The practice bay'
  - After: 'The practice room'
  - Length: 1 characters longer. The step title; it occurs twice in `game.js` (lines `127` and `132`) and both change.
- `shuttle-test/game.js:136`
  - Before: Morning in the practice bay
  - After: Morning in the practice room
  - Length: 1 characters longer.

**Space:** The button row is the tight place.

**What matches on these words:** `shuttle-test/play.mjs` presses "Go to the practice bay" at lines 55, 58, 59, 60, 61 and 65, and the joined game does at `game/play.mjs:101`. They must change with the button. The names `bay`, `inBay` and the address option `?at=bay` are code and stay.


## 14. green figure

**Part:** Traffic Detective

**What it really is:** The little green walking person on the signal post that lights up when people may cross (`part.js:52` to `55`). In Britain it is called the green man.

**Proposed term:** green man. **Alternative:** walking light.

**Every place it appears:**

- `traffic-detective/part.js:159`
  - Before: They have pressed the button. Now they wait for the green figure while the traffic goes by.
  - After: They have pressed the button. Now they wait for the green man while the traffic goes by.
  - Length: 3 characters shorter.
- `traffic-detective/part.js:160`
  - Before: The green figure! They start to cross.
  - After: The green man! They start to cross.
  - Length: 3 characters shorter.
- `traffic-detective/part.js:158`
  - Before: The figure is red.
  - After: The red man is showing.
  - Length: 5 characters longer. First sentence of the walk, where the signal post is shown.
- `traffic-detective/part.js:162`
  - Before: The green figure ended too soon. They only reached the middle island.
  - After: The green man went out too soon. They only reached the middle of the road.
  - Length: 5 characters longer. Also see the island entry.

**Space:** Florence's text area has room.

**What matches on these words:** The names `figure` and `figureSet` are code and stay. No `play.mjs` matches.


## 15. island ("the island in the middle")

**Part:** Traffic Detective

**What it really is:** A small raised patch of pavement in the middle of the crossing, where people can stand and wait before they cross the second half (`part.js:51`). "Island" is a traffic word (a traffic island) and does not mean an island of the sea.

**Proposed term:** the middle of the road (the safe spot in the middle). **Alternative:** the waiting spot in the middle.

**Every place it appears:**

- `traffic-detective/part.js:162`
  - Before: Click the yellow button on the island to ask again.
  - After: Click the yellow button in the middle of the road to ask again.
  - Length: 12 characters longer. This is the first place the island is meant to be understood; it already stands in the picture.
- `traffic-detective/part.js:118`
  - Before: Waiting again on the island
  - After: Waiting again in the middle
  - Length: the same length. Photograph caption; 3 characters shorter.

**Space:** The photograph caption is one line at 21 px; the new caption is shorter.

**What matches on these words:** No code or `play.mjs` matches.


## 16. neighbourhood ("Every neighbourhood", "reach every neighbourhood")

**Part:** Morning Rush

**What it really is:** The check that counts how many of every ten people have a bus or a shuttle near their home (`model.js:29`, `level.js:245`). The word is long, and a child may not know it.

**Proposed term:** check name "Bus near home"; the word button "everyone reach a bus". **Alternative:** check name "Every home"; word "every home get a bus".

**Every place it appears:**

- `morning-rush/model.js:29`
  - Before: { id: 'access', name: 'Every neighbourhood', goal: 'reach every neighbourhood' }
  - After: { id: 'access', name: 'Bus near home', goal: 'everyone reach a bus' }
  - Length: 11 characters shorter. The name is the name of a row on the stamp board and of a stamp row; the goal is the word button in the sentence "Florence, please suggest one change that helps ..." and fills "You asked me to help ...". "helps everyone reach a bus" and "help everyone reach a bus" both read well.
- `morning-rush/model.js:79`
  - Before: { id: 'access', name: 'Every neighbourhood' }
  - After: { id: 'access', name: 'Bus near home' }
  - Length: 6 characters shorter. The same check on Friday and Saturday night.

**Space:** The word button is 5 characters shorter. The row name is 8 characters shorter.

**What matches on these words:** `morning-rush/play.mjs` does not click the word button by its words at the lines I checked, but the joined game does: `game/play.mjs:122` clicks `.word:text-is("reach every neighbourhood")`. That line must change with the goal. `level.js:245` ("... in the district had a bus or a shuttle near their home") does not use the word and stays.


## 17. depot (and "depot mechanic")

**Part:** Build the Bus Network (and Traffic Detective)

**What it really is:** The place where the buses are kept and repaired. On the map it is a building near the crossroads, and one of the twelve people works there (`model.js:38`, `room.js:144`). A child may not know the word.

**Proposed term:** bus garage. **Alternative:** bus yard.

**Every place it appears:**

- `build-the-network/part.js:145`
  - Before: The first bus of the morning has left the depot.
  - After: The first bus of the morning has left the bus garage.
  - Length: 5 characters longer.
- `build-the-network/model.js:38`
  - Before: who: 'the depot mechanic'
  - After: who: 'the bus mechanic'
  - Length: 2 characters shorter. This fills "This is the depot mechanic, from ..." and "The depot mechanic must be at the depot before the bell."
- `build-the-network/model.js:46`
  - Before: depot: 'the depot'
  - After: depot: 'the bus garage'
  - Length: 5 characters longer.
- `build-the-network/room.js:144`
  - Before: 'Depot'
  - After: 'Garage'
  - Length: 1 characters longer. A name painted on the model near the building. One character longer.
- `traffic-detective/things.js:109`
  - Before: lab('Depot', 18, 16.5, 36)
  - After: lab('Garage', 18, 16.5, 36)
  - Length: 1 characters longer. A name painted on the plan of Traffic Detective. One character longer.

**Space:** The two painted names have one character more.

**What matches on these words:** `depot` is an id in `model.js` (lines 22, 23 and 46) and stays. No `play.mjs` matches the word.


## 18. posts ("the posts are up", "Posts: up")

**Part:** Morning Rush

**What it really is:** Five short white posts across the mouth of the park road. When they are up, cars cannot enter and only buses can pass (the posts sink for a bus) (`level.js:179` and `180`). The usual name is bollards, or barriers.

**Proposed term:** barriers. **Alternative:** road posts.

**Every place it appears:**

- `morning-rush/level.js:198`
  - Before: Posts: ${up ? 'up, closed to cars' : 'down, open to cars'}
  - After: Barriers: ${up ? 'up, closed to cars' : 'down, open to cars'}
  - Length: 3 characters longer. The sign over the posts: a small plate. Two characters shorter.
- `morning-rush/level.js:288`
  - Before: With the posts down, cars can drive up to the gate to collect people.
  - After: With the barriers down, cars can drive up to the gate to collect people.
  - Length: 3 characters longer.
- `morning-rush/level.js:288`
  - Before: With the posts up, only buses may pass.
  - After: With the barriers up, only buses may pass.
  - Length: 3 characters longer.
- `morning-rush/level.js:295`
  - Before: Click the bus stop board, the posts or the shuttle sign to turn it to its next setting.
  - After: Click the timetable sign, the barriers or the shuttle sign to change it to its next choice.
  - Length: 4 characters longer. Also changes "bus stop board" and "setting"; see the board entry.
- `morning-rush/model.js:97`
  - Before: 'With the posts up, people walked along the road.
  - After: 'With the barriers up, people walked along the road.
  - Length: 3 characters longer.

**Space:** The sign is a small plate; the change makes it 2 characters shorter.

**What matches on these words:** The record names `posts`, `N.posts` and `set.posts` are code and stay. No `play.mjs` presses a button with "posts" in it (it taps the posts in the picture).


## 19. district

**Part:** all parts and the joined game

**What it really is:** The shared town in which the whole game is set. A child says "town" or "area". The game also uses "Eco Town" for the town before, so "the town" can be read as Eco Town; the sentences below make clear it is City Streets, and the joined game already says "City Streets" beside them.

**Proposed term:** town. **Alternative:** area.

**Every place it appears:**

- `opening-and-recap/opening.js:13`
  - Before: setPlace({ number: 2, town: 'City Streets', level: 'The district opens' })
  - After: setPlace({ number: 2, town: 'City Streets', level: 'The town opens' })
  - Length: 4 characters shorter. The step names appear in the corner of every picture. The same names are in `game/game.js:16` and `22`.
- `opening-and-recap/opening.js:88`
  - Before: Work district
  - After: Offices
  - Length: 6 characters shorter. The marker on the board; see the "Work district" line below. "Offices" is already the word used in Build the Bus Network and Morning Rush, so it is one name for one place.
- `opening-and-recap/opening.js:151`
  - Before: This is the work district, with the tallest buildings.
  - After: These are the offices, with the tallest buildings.
  - Length: 4 characters shorter.
- `opening-and-recap/opening.js:197`
  - Before: Welcome to City Streets. This is the first bus into the new district.
  - After: Welcome to City Streets. This is the first bus into the new town.
  - Length: 4 characters shorter.
- `opening-and-recap/opening.js:197`
  - Before: Drive into the district
  - After: Drive into the town
  - Length: 4 characters shorter. A button. Three characters shorter.
- `opening-and-recap/opening.js:205`
  - Before: Look around the district
  - After: Look around the town
  - Length: 4 characters shorter.
- `opening-and-recap/opening.js:242`
  - Before: Which goal is right for the whole district?
  - After: Which goal is right for the whole town?
  - Length: 4 characters shorter.
- `opening-and-recap/opening.js:244`
  - Before: Now let us find out what the people of the district need.
  - After: Now let us find out what the people of the town need.
  - Length: 4 characters shorter.
- `opening-and-recap/closing.js:14`
  - Before: The district’s own goals
  - After: The town’s own goals
  - Length: 4 characters shorter. The step name of the closing part.
- `opening-and-recap/closing.js:75`
  - Before: 'The district’s goals'
  - After: 'The town’s goals'
  - Length: 4 characters shorter.
- `opening-and-recap/closing.js:110`
  - Before: Choose the district’s own goals
  - After: Choose the town’s own goals
  - Length: 4 characters shorter.
- `opening-and-recap/closing.js:110`
  - Before: Now you know the district.
  - After: Now you know the town.
  - Length: 4 characters shorter.
- `opening-and-recap/closing.js:120`
  - Before: but the district still turned out badly
  - After: but the town still turned out badly
  - Length: 4 characters shorter. Text for the group leader.
- `opening-and-recap/closing.js:121`
  - Before: 'The district is open'
  - After: 'The town is open'
  - Length: 4 characters shorter.
- `build-the-network/part.js:148`
  - Before: When things change in the district, the route will need testing again.
  - After: When things change in the town, the route will need testing again.
  - Length: 4 characters shorter.
- `morning-rush/level.js:227`
  - Before: This district was made earlier.
  - After: This town was made earlier.
  - Length: 4 characters shorter.
- `morning-rush/level.js:245`
  - Before: people in the district had a bus or a shuttle near their home.
  - After: people in the town had a bus or a shuttle near their home.
  - Length: 4 characters shorter.
- `morning-rush/level.js:306`
  - Before: When something changes in the district, please ask me to check the plan again.
  - After: When something changes in the town, please ask me to check the plan again.
  - Length: 4 characters shorter.
- `morning-rush/level.js:310`
  - Before: You ran the whole district on a Monday morning
  - After: You ran the whole town on a Monday morning
  - Length: 4 characters shorter.
- `game/game.js:32`
  - Before: This district is full of cars
  - After: This town is full of cars
  - Length: 4 characters shorter.
- `game/game.js:33`
  - Before: The first one is called The district opens.
  - After: The first one is called The town opens.
  - Length: 4 characters shorter.
- `game/game.js:37`
  - Before: The work you have done in the district will be cleared.
  - After: The work you have done in the town will be cleared.
  - Length: 4 characters shorter.

**Space:** "Town" is shorter than "district" everywhere, so nothing becomes longer.

**What matches on these words:** In `game/game.js` the step names are data (lines 16 and 22) and the joined game shows them. The `district` in file names (`district/district.js`) and in `districtGoals` (`game/game.js:22`) is code and stays. The button "Drive into the district" is pressed by `opening-and-recap/play.mjs:33`, by `game/play.mjs:50` and checked by `journey/play.mjs:47`; all three must change with the button. `traffic-detective`, `build-the-network` and `morning-rush` press no button with the word. The saved record (`citystreets.v1`) does not hold these words.


## 20. network ("Build the Bus Network")

**Part:** Build the Bus Network

**What it really is:** The part is about planning one bus route (the child chooses stops on a map, and the bus drives one line through them). There is no network of routes. A child may not know the word "network".

**Proposed term:** Plan the Bus Route. **Alternative:** Build a Bus Route.

**Every place it appears:**

- `build-the-network/part.js:12`
  - Before: level: 'Build the Bus Network'
  - After: level: 'Plan the Bus Route'
  - Length: 3 characters shorter. The step name in the corner of every picture.
- `game/game.js:18`
  - Before: Build the Bus Network
  - After: Plan the Bus Route
  - Length: 3 characters shorter. The step name in the joined game (a list of steps, `game/game.js:18`). It also appears in "The next part is number 3, Build the Bus Network."

**Space:** The step name is 2 characters shorter.

**What matches on these words:** The page title in `build-the-network/index.html` ("Build the Bus Network") is the tab title only. The folder name `build-the-network` is code and stays. The end of Traffic Detective already says "Next, you will plan a bus route for the people you followed", so "Plan the Bus Route" matches it.


## 21. figure (a small person drawn as a symbol)

**Part:** Redesign the Street and Morning Rush

**What it really is:** A small drawn person standing for one person, or for 200 people in Morning Rush. A child may read "figure" as a number.

**Proposed term:** little person. **Alternative:** person symbol.

**Every place it appears:**

- `redesign-the-street/part.js:19`
  - Before: Each small figure is one person who got through.
  - After: Each little person is one person who got through.
  - Length: 1 characters longer.
- `morning-rush/level.js:281`
  - Before: Each figure stands for 200 people.
  - After: Each little person stands for 200 people.
  - Length: 7 characters longer.

**Space:** A small caption under each row in Morning Rush: it is 6 characters longer ("little person" against "figure"). Prefer "Each person icon stands for 200 people." if there is no room.

**What matches on these words:** No code or `play.mjs` matches.


## 22. pupil

**Part:** Build the Bus Network

**What it really is:** A school child among the twelve people (`model.js:33` to `35`). The word is common in schools.

**Proposed term:** school child. **Alternative:** child.

**Every place it appears:**

- `build-the-network/model.js:33`
  - Before: { id: 'pupil1', who: 'a pupil'
  - After: { id: 'pupil1', who: 'a school child'
  - Length: 7 characters longer. The same change in `pupil2` and `pupil3`. These fill "This is a school child, from the river homes. A school child must be at the school before the bell."

**Space:** The sentence area has room.

**What matches on these words:** The ids `pupil1`, `pupil2` and `pupil3` are code (`room.js:19`) and stay.


## 23. "Tap" and "Click"

**Part:** Shuttle Test (against all other parts)

**What it really is:** Every other part says "Click". The Shuttle Test says "Tap" in 14 places. The owner decided on mouse only, so a child will click.

**Proposed term:** Click. **Alternative:** Press.

**Every place it appears:**

- `shuttle-test/game.js:39`
  - Before: It does not rain indoors, so the hall has sprinklers. Tap the yellow lever to start them.
  - After: It does not rain indoors, so the hall has sprinklers. Click the yellow lever to start them.
  - Length: 2 characters longer.
- `shuttle-test/game.js:39`
  - Before: Tap the yellow windows to close their shutters, and make the hall dark.
  - After: Click the yellow windows to close their shutters, and make the hall dark.
  - Length: 2 characters longer.
- `shuttle-test/game.js:40`
  - Before: Tap the yellow places to put cones on the lane.
  - After: Click the yellow places to put cones on the lane.
  - Length: 2 characters longer.
- `shuttle-test/game.js:40`
  - Before: Tap a yellow place to choose the side it comes from.
  - After: Click a yellow place to choose the side it comes from.
  - Length: 2 characters longer.
- `shuttle-test/game.js:41`
  - Before: Tap the yellow places to stack crates
  - After: Click the yellow places to stack crates
  - Length: 2 characters longer.
- `shuttle-test/game.js:42`
  - Before: Tap the yellow lever to start the sprinklers.
  - After: Click the yellow lever to start the sprinklers.
  - Length: 2 characters longer.
- `shuttle-test/game.js:42`
  - Before: Tap a yellow window to close the shutters.
  - After: Click a yellow window to close the shutters.
  - Length: 2 characters longer.
- `shuttle-test/game.js:42`
  - Before: Tap a yellow place to put the cones where you put them before.
  - After: Click a yellow place to put the cones where you put them before.
  - Length: 2 characters longer.
- `shuttle-test/game.js:42`
  - Before: Tap a yellow place to choose the side the cyclist comes from.
  - After: Click a yellow place to choose the side the cyclist comes from.
  - Length: 2 characters longer.
- `shuttle-test/game.js:43`
  - Before: Tap a yellow place to stack the crates in front of the dog.
  - After: Click a yellow place to stack the crates in front of the dog.
  - Length: 2 characters longer.
- `shuttle-test/game.js:48`
  - Before: Tap a practice set that matches one of them.
  - After: Click a practice set that matches one of them.
  - Length: 2 characters longer.
- `shuttle-test/game.js:48`
  - Before: You can still tap a practice set.
  - After: You can still click a practice set.
  - Length: 2 characters longer.

**Space:** Each sentence is 2 characters longer for each "Tap" that becomes "Click"; all are in Florence's text area.

**What matches on these words:** No `play.mjs` matches these sentences. The variable `tap` and the class `plate tap` are code.


## 24. Run ("Run the morning", "Run the street", "Run the test")

**Part:** Build the Bus Network, Redesign the Street, Shuttle Test

**What it really is:** The button that starts a trial: the bus drives, the street fills up, or the shuttle drives. "Run" is a computer word, and a child may think of running on foot. The opening part already says "Try it".

**Proposed term:** Start ("Start the morning", "Start the street", "Start the test"). **Alternative:** Try ("Try the morning", "Try the street", "Try the test").

**Every place it appears:**

- `build-the-network/part.js:22`
  - Before: Run the morning to see who it helps.
  - After: Start the morning to see who it helps.
  - Length: 2 characters longer. The first of two lines that say this.
- `build-the-network/part.js:23`
  - Before: Run the morning to see who gets there before the bell.
  - After: Start the morning to see who gets there before the bell.
  - Length: 2 characters longer.
- `build-the-network/part.js:74`
  - Before: btn('Run the morning', 'sun big', () => runMorning(
  - After: btn('Start the morning', 'sun big', () => runMorning(
  - Length: 2 characters longer. A button; 1 character shorter. It occurs twice (lines `74` and `126`).
- `redesign-the-street/part.js:19`
  - Before: run: 'Run the street'
  - After: run: 'Start the street'
  - Length: 2 characters longer. A button; 1 character shorter.
- `redesign-the-street/part.js:24`
  - Before: All six spaces are full. Run the street to see what happens.
  - After: All six spaces are full. Start the street to see what happens.
  - Length: 2 characters longer.
- `redesign-the-street/part.js:27`
  - Before: 'Run it to see what happens.'
  - After: 'Start it to see what happens.'
  - Length: 2 characters longer.
- `shuttle-test/game.js:36`
  - Before: Run the test it passed, and see it for yourself.
  - After: Start the test it passed, and see it for yourself.
  - Length: 2 characters longer.
- `shuttle-test/game.js:37`
  - Before: run: 'Run the test'
  - After: run: 'Start the test'
  - Length: 2 characters longer. A button; 1 character shorter.
- `shuttle-test/game.js:38`
  - Before: Run the test when you are ready.
  - After: Start the test when you are ready.
  - Length: 2 characters longer.

**Space:** All three buttons become 1 character shorter.

**What matches on these words:** These buttons are pressed by their words: "Run the morning" in `build-the-network/play.mjs` (lines 34, 38, 42) and `game/play.mjs` (lines 71, 74, 77), "Run the street" in `redesign-the-street/play.mjs:26` and `game/play.mjs:86`, and "Run the test" in `shuttle-test/play.mjs:39` and `game/play.mjs:98`. They must change with the buttons.


## Meanings I am not sure of

- Build the Bus Network, line 22 of `build-the-network/part.js`: "Every stop on it is used". I read "used" as "has people who get on or off there". If that is wrong, the sentence needs the owner's meaning before it is reworded.
- Morning Rush, "Every neighbourhood": the check counts people who have "a bus or a shuttle near their home", so my proposed word button "everyone reach a bus" leaves the shuttle out. "everyone reach a ride" would keep it but "ride" is less plain.
- Shuttle Test, the cards beside the stripes in the picture show bare numbers. If "stripes" becomes "metres" in the words, the cards should show "m" too. That is a drawing change and not proposed here.
- "Work district" on the opening board is the same place as the "Offices" of Build the Bus Network. I assumed so because both stand at the tall buildings.

## Words I judged clear enough to keep

- Words for places and roads: crossroads, Cross Street, School Street, pavement, bus stop, bus lane, cycle lane, queue, far homes, river homes, shops, hospital, park, offices (after the district change). All are everyday words and each is used for one thing.
- "The bell" in "before the bell rings at 09:00". It is explained the first time it appears (`build-the-network/part.js:69`), and the idea is the start of school. If the owner wants more help, "before the 9 o'clock bell" could be said once at the start.
- "Pin" in Traffic Detective, for a marker the child puts on the plan. Children know a map pin. (The Build the Bus Network "pin" is the one proposed to change, above.)
- "Photographs", "journey", "driver", "nurse", "van": all plain.
- "Goal frame", "goal card": a frame that holds a card is clear in the picture.
- "Stamp" and "stamps" in Morning Rush ("I am happy with this" and "I would change this" stamps): a child knows stamping.
- "Shuttle" and "EcoShuttle": the Shuttle Test says "It drives by itself" at once. Morning Rush uses "shuttle" earlier in its first sentences ("its bus route, its street and its shuttle") and the child has by then played the Shuttle Test, so it is clear in the joined game.
- "Check" names: "Pollution", "Safe journeys", "Arriving on time", "Crossing the street", "Coming by car", "People who got through", "Home by eleven". All are plain.
- "Situations" and "a mixed test" in the Shuttle Test: abstract but each is explained by the picture on its tile (rain, dog, cyclist) and by the rows "Weather and light" and "On the lane".
- "Crate" and "practice set": a crate is a box; the set is explained in the line "Each crate is a practice set of 400 recorded drives of one kind".
- "Lanterns", "roadworks", "cones", "cyclist", "ambulance": everyday words.
- "Engines running" and "their engines made more pollution" in Morning Rush: a child knows an engine makes pollution. (The other uses of "engines" for cars were already changed in the first pass.)
- "Setting" in the Morning Rush hint line is changed to "choice" in the posts entry only because that sentence is already being changed; elsewhere the word is rare.
- The game.js lines "Carry on", "Start", "Play again from the start", "Back to the start screen", "Start a new game": plain.
- `journey/eco-to-streets.js`: every sentence is plain. I found no word that needs a change. The word "district" is not in its child-facing text.
