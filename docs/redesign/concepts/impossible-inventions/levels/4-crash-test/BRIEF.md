# Level 4: Crash Test

Read `../../DIRECTION.md` and `../../BUILDER-RULES.md` first. Words in quotation marks below are the words for the child's screen and are used exactly as written, unless `../../WORDS-WRITTEN.md` gives newer ones. A place marked "words needed" has no sentence yet: it is listed in `../../WORDS-NEEDED.md`, and you leave it empty until the writer's sentence is in `WORDS-WRITTEN.md`. Nothing on the screen says "trial" or "placeholder". About 9 and a half minutes. Port 8885.

This brief was revised on 14 December 2026 to agree with `docs/redesign/GAMES-7-12-UPDATE.md`: the instructions are pages, the Discovery Points are discoveries, only the next press has the turning outline, every control is worked by a click, and the level has review and recovery.

## What this level is for

An idea that looks right on paper still has to be tested in the real world, and a test shows things that nobody knew. The child runs four tests on their invention with a tin dog, watches it fail in ways that are funny and plain to see, finds the part that failed by looking at a slow replay, changes one part and tests again. One failure, the rain, is on nobody's brief and in nobody's mind until the test shows it. This is the game's picture of the owner's fact card.

The activity is working a test rig with four different controls and then being a detective with a film. Each control is worked by one click. The only dragging is the handle of the film, which can also be moved by clicks. Nothing is worked by holding the mouse button down.

## Place, time and light

Inside the Crash Dome at 15:30. The dome is a shell of glass triangles, and the pale afternoon sky and the top of the real tower show through it. White spotlights light the rig, and the shadows are cool teal. A ring of pipes hangs overhead for the rain. Thick teal crash mats lie on the floor and a net is slung under the roof. There is no clock in the dome.

The rig is the practice tower: a copy of one storey of the real tower's south face, 4 units high, made of painted boards, with one flight of iron stairs on its right half, a clear strip of wall on its left half, a beam with a pulley at the top left, and a small landing with a gate at the top. The child's invention is fitted to it as it would be fitted to the real tower, in the child's colour and with its name board.

## The three views

- **The rig view, for running tests.** The camera is low, at the height of the control desk, looking a little upwards at the whole practice tower, which fills the middle of the picture from the mats to the beam. The control desk runs across the bottom of the picture with four controls, each at least 90 pixels across. Gus stands at the left end of the desk, at least 320 pixels tall. At the right, behind a glass screen, are Nan Dot, at least 260 pixels tall, Juno beside her, and Pickle on a stool, wearing a small pair of ear muffs. A gantry across the top of the picture carries the results board: four plates in a row, each about 150 pixels wide, named "Weigh-in", "Ride", "Wriggle" and "Rain". The brief card hangs at the top left, beginning 92 pixels from the top, below the round map button. The four plates begin at least 530 pixels from the left edge, so that the strip beside the round map button stays clear for the discovery slip.
- **The corner, the band and the labels.** The round map button is at the top left. The level's title, "Crash Test", shows for three seconds with `showTitle()`. Florence's discovery glass stands in her band (`glass(DISCOVERIES, { slip: 'top' })`): the slip rises at the top left beside the round map button, because the control desk fills the bottom of the picture. Under each control its test's name ("Weigh-in", "Ride", "Wriggle", "Rain", the same names as the plates) stands in plain white words with a dark edge. The plates are paper.
- **The replay view.** The same camera. The picture gains the border of a strip of film, the desk goes dim, and a scrub bar with a yellow handle lies along the bottom of the picture. The parts of the invention carry yellow rings.
- **The change view.** The camera moves in two seconds to stand close to the invention, parked at the foot of the rig and about 400 pixels tall, with the spares wall behind it. The spares wall is a pegboard with every one of Popper's sixteen parts in three rows named "Ways up", "Seats" and "Extras", each on a yellow plate at least 70 pixels across with its name under it. Gus stands at the left. The camera does not move while anything is selected.

## Tin Pickle

Gus's test dog is a wind-up tin sausage dog, exactly as long as Pickle and weighing 9. He has a key on his back, hinged ears that spring up and stay up when something is loud, and a round glass window in his tummy with an egg behind it. The egg stands for Pickle's back. Everything in this level happens to Tin Pickle. He bounces, and he says a tinny "woof".

## The four tests and their controls

The tests can be run in any order, with one exception: if the weigh-in has not been run, or the invention cannot lift him, the other three controls are covered by a plain flap that says "First it has to lift him", and a click on the flap makes Florence say so. Each control is different to use.

1. **Weigh-in. A lever with a yellow handle.** One click. A small crane lowers Tin Pickle into the seat and the invention tries to take him to the top, while a big spring balance on the rig shows the weight against what the way up can carry. It takes 5 seconds.
   - If it lifts him, it rises to the landing and Tin Pickle trots out through the gate.
   - If it does not, it fails in its own way. The balloon bunch strains, one balloon squeaks loose and whizzes round the dome. The rope hoist's winch whirrs, lifts him a hand's width and sinks back with a long creak. The giant spring squashes flat and stays flat.
   - The plate shows a picture of the end of the test, then, for example, "Weight 12. The rope hoist can carry 16.", and then its mark.
2. **Ride. Tin Pickle's big clockwork key, on the desk, on a yellow plate.** One click. The key winds itself for one second with a ratchet sound while a ring round it fills, and then Tin Pickle rides the whole way up, with his egg, and Gus walks down the practice stairs with a laundry basket at the same time. It takes 7 seconds. The ride gives three readings, each shown on the plate as a small picture with words and then a mark.
   - **The egg.** The bumps are the bump of the way up, plus the hardness of the seat, less 2 for the cushion. With 1 or less the egg is whole: "The egg is whole." With 2 or 3 it is cracked: "The egg is cracked." With 4 or more it is smashed, and it is a show. The rocket boosters fire Tin Pickle up into the roof net and the egg lands as a fried egg on the glass of the dome. The giant spring flings him clean over the practice tower into the net beyond. "The egg is smashed."
   - **The ears.** With any loud part, Tin Pickle's ears spring up and stay up: "His ears sprang up. It is loud." Otherwise: "His ears stayed down. It is quiet."
   - **The stairs.** With the stair crawler, Gus has to climb over it with the basket on his head. With the moving carpet, Gus is carried backwards up the stairs, still walking. "Gus could not get down the stairs." Otherwise he walks down freely: "Gus walked down the stairs."
3. **Wriggle. A round knob with a yellow rim.** One click turns it, Tin Pickle's clockwork wriggle starts, and he rides up wriggling. It takes 6 seconds. If the invention holds him, he arrives still wriggling: "He stayed in." If not, he comes out half-way and lands on the mats with a "woof". He hops out of the basket, the hammock flips over, the bucket see-saws and tips him out, and with no seat he rolls back down the carpet. "He fell out."
4. **Rain. A valve wheel with a yellow rim.** One click spins the wheel open, and it rains for the whole ride while Tin Pickle rides up. A second click while it is raining spins the wheel shut: the rain stops, the ride stops, Tin Pickle is lowered back, and Florence says one standing sentence (words needed, item 10 of `WORDS-NEEDED.md`: it replaces the first plan's sentence about holding the wheel, and must say that the rain has to fall for the whole ride and that a click on the wheel opens it again). It takes 6 seconds. With the umbrella fitted, the rain runs off and he arrives dry: "He stayed dry." Without it, every seat fails in its own way. The basket drips through and he sits in a puddle. The hammock fills like a balloon of water and drops. The bucket fills. The kennel pod's shiny cardboard roof goes soft and folds in on him. The tin tub fills to the brim, Tin Pickle floats, and a rubber duck bobs up beside him. "He got soaked."

A test passes when all its readings pass. The mark comes last on every plate: a tick for a pass and a cross of a different shape for a failure. Beside each of the three readings of the ride, a small picture of a brief ticket shows when that rule is on the child's brief. When a reading of the ride fails and its rule is not on the brief, the plate says "This is not on your brief." and shows a small yellow button, "Add this rule".

A repeat of any test plays at twice the speed, and Florence says so the first time.

## The replay, and finding the part

After any test with a failure, a yellow button shows in the band, in the action place: "Watch it again slowly". It opens the replay view of the failed reading. The child drags the yellow handle along the scrub bar to move the film to and fro, or clicks anywhere on the bar to jump there, or uses two yellow arrow buttons at the ends of the bar to step. The first time the replay opens, a `tryIt` page teaches this (step 5 below). Then the standing sentence is: "Find the moment it went wrong, and click the part that failed." A click on a part is a decision. The handle is the next press until the film has been moved; after that nothing has the turning outline, because the child is choosing among the parts.

- For the weigh-in, the part that failed is the way up, or the seat when the seat weighs 3 or more.
- For the egg, it is any fitted part with a bump or a hardness of 2 or more.
- For the ears, it is any loud part. For the stairs, it is the way up.
- For the wriggle and for the rain, it is the seat. With no seat, it is the way up.
- When the child is right, a paper label is tied to the part, for example "Failed in the rain", and a card says in one sentence what went wrong, for example: "The cardboard roof went soft in the rain." or "The tin tub and Pickle together weigh more than the balloons can lift."
- When the child clicks another part, it gives a small shake and Florence says what is true of it, for example: "The rope held in the rain. Watch what happens to the roof."

The button "Change one part" then shows in the action place.

## Changing one part

In the change view the child clicks a part on the spares wall and then clicks where it goes on the invention, or clicks a part on the invention to take it off. One change is allowed: one part put on, taken off, or changed for another. Florence: "One change at a time, so that we know what made the difference." A yellow button "Test it again" in the action place returns to the rig view, and it is the next press once a change has been made. The child may also press "Leave it as it is" there, which is always still.

After a change, every plate whose test was run before the change shows a plain strip, "Not tested since your change", over its old picture, because a change can break something that used to pass. A yellow button "Run all four again" shows in the action place, and runs the four tests one after another at twice the speed in no more than 11 seconds. The child may run them one at a time, too.

## Step by step

Each step says what kind each sentence is (section 12 of the direction) and names the one next press. The name in brackets is the step's `?at=` address. Every sentence of Florence's that reports a test is made from the same result as the plate and is a standing sentence: it stays until the child's next press.

1. **The level opens in the rig view (`open`).** The invention hangs on the practice tower. Gus winds Tin Pickle's key and holds him up. The title shows for three seconds. Then one instruction page, `pages()` with `seen: 'inventions.crash.told'`, with "Next" as the next press. The first press is possible within 5 seconds.
   - `open.1`: Gus, in a speech bubble: "This is Tin Pickle. Same length, same weight. And this egg is his back." Florence: "Nan Dot will not put Pickle in until it has passed its tests. There are four." with `point()` round the four plates.
2. **The weigh-in (`weigh`).** Standing sentence: "Start with the weigh-in: click the lever." The lever's handle is the next press.
3. **The child runs the other tests (`ride`, `wriggle`, `rain`).** After each test Florence says what was seen, as a held sentence with "Next", for example: "Weight 12, and the rope hoist can carry 16. It lifted him." While a test has still not been run, the standing sentence that follows is the one for the first such test, in the order ride, wriggle, rain (words needed, items 7, 8 and 9 of `WORDS-NEEDED.md`: one sentence for each, saying what the test tries and which control to click), and that test's control is the next press. The child may still run the tests in any order. When a test is run again, its result sentence is a standing sentence and needs no "Next". Juno cheers every failure, as a remark: "Do it again!" Gus writes on his clipboard and says once, as a remark: "A good failure. Now we know something."
4. **The first rain test always fails (`rainfail`)**, because the umbrella does not yet exist. After it, three sentences follow one another, and none is replaced by a timer. Nan Dot stands up behind the glass, as a held sentence with "Next": "Rain! Well, I never once thought of rain. And my stairs are outdoors." Gus, as a held sentence with "Next": "Nobody did. Not you, not Popper, not the brief. That is what a test is for." Then Florence's standing sentence: "Nothing on your brief and nothing Popper made is about rain. The test found it." The button "Watch it again slowly" is then the next press.
5. **The replay (`replay`).** After any test with a failure, "Watch it again slowly" shows in the action place and is the next press; the plates of failed tests that have not been replayed carry a teal dashed ring. The first time the replay opens, one `tryIt` page shows (`replay.1`, with `seen: 'inventions.crash.replay.told'`): one sentence (words needed, item 11: it must say to drag the handle to and fro, or to click anywhere on the bar, to move the film). The practice thing is the scrub bar. `ready()` is true once the child has moved the film. "Show me" plays `ghost()`: the drawn pointer drags the handle to the right and back. Then the child finds the part, as described above.
6. **The umbrella (`umbrella`).** When the child has found the part that failed in the rain, Nan Dot comes round the screen with a long black umbrella from her trolley and hangs it on the spares wall, as a held sentence with "Next": "Try this. It has kept me dry for thirty years." From then on the umbrella is among the extras. "Change one part" is then the next press.
7. **The child changes one part and tests again (`change`, `again`)**, as often as they like. In the change view the standing sentence is: "One change at a time, so that we know what made the difference." Back in the rig view, "Run all four again" is the next press while any plate says "Not tested since your change". If the child presses "Add this rule" on a plate, the rule is added to the brief card with a paper snap. If the card already has three rules, its three tickets gain yellow plates and Florence says: "Your brief holds three rules. Click the one that should make room, or keep your brief as it is." with the yellow button "Keep my brief as it is" in the action place; the child is choosing, so nothing has the turning outline.
8. **The tag (`tested`).** When all four tests have been run since the last change and all four pass, Gus ties a tag that says "Tested" to the invention and rings a small bell, Nan Dot claps, and Pickle wags. Florence's standing sentence, made from the record: "The Sausage Lift passes all 4 tests. It took 2 changes to get here."
9. **The button "Take it to the tower"** appears at the right end of the band when all four tests have been run at least once, or when the weigh-in has been run and has failed. It is the next press only when the invention carries the "Tested" tag; while a test still fails it is still, and the way back ("Watch it again slowly" or "Change one part") has the turning outline. It may be pressed with failures still on the board. Florence then says first, from the board: "The Sausage Lift passes 3 of the 4 tests. It still fails in the rain. You can change it here, or take it to the tower as it is." and the button stays.
10. **The end (`end`).** The invention is wheeled out through the dome's tall doors into the afternoon. Florence's last sentence about the tests stays in the band. Button at the right end, the next press: "Go to the yard map", or the words given by `?next`.

## Review and recovery

- **Three things are visible after every test:** the invention on the rig as it was tested, the plate's picture of what happened, and the plate's sentence, and only then the mark.
- **Earlier tries stay on show.** When a test is run again, its plate keeps a small picture of its first result in one corner, and a click on a plate shows that test's earlier results again, each as a picture with its sentence. Any failed test can be watched again slowly as often as the child likes.
- **What deserves another look is marked, not explained.** The plate of a failed test that has not been replayed carries a teal dashed ring. It does not say which part failed.
- **Every choice can be changed.** A change of part can be undone by changing it back, and "Leave it as it is" leaves the invention untouched. A rule that was added stays on the card here; the child can rewrite the brief by playing Crazy Brief again from the yard map. A change never hides an old truth: plates say "Not tested since your change" until their tests are run again.
- **A click that does nothing useful** (a covered control, a part that did not fail) gets the soft note and Florence's sentence saying what is true or what to click.
- **Afterwards** the child can play Crash Test again from the yard map, where the first page offers "Skip the instructions", and can change a part at the tower. Going back never removes the "Tested" tag from the record of what was earned, a photograph from the Wall of Glorious Flops or a discovery.

## Results that must come out

- The rope hoist with the kennel pod and the strap: the weigh-in passes at weight 12; the egg is whole; the ears stay down; Gus walks down; the wriggle passes; the rain fails. With the strap changed for the umbrella, all four pass.
- The rocket boosters with the kennel pod and the glitter trail: the weigh-in passes at weight 13; the egg is smashed; the ears spring up; Gus walks down; the wriggle passes; the rain fails.
- The balloon bunch with the wicker basket and the bell: the weigh-in fails at weight 10 against 8, and the other three controls stay covered.
- The rope hoist with the wicker basket: the weigh-in passes at weight 10; the egg is whole; the wriggle fails; the rain fails. With the strap and the umbrella added, all four pass.
- The stair crawler with the tin tub and the horn: the weigh-in passes at weight 16; the egg is smashed; the ears spring up; Gus cannot get down; the wriggle passes; the rain fails.
- The rope hoist with the tin tub, the cushion and the umbrella: the weigh-in fails at weight 17 against 16.

## What each choice changes

- Each change of a part changes the invention for the rest of the game, through `record.setBuild()`. Each added rule changes the brief for the rest of the game, through `record.setRule()`.
- On the yard map: puddles lie outside the dome, a photograph of the child's most spectacular failure hangs on the Wall of Glorious Flops (the first of these that happened: a smashed egg, a soaked seat, a fall, a failure to lift), and the invention outside the shed carries the "Tested" tag when it has earned it.

## Discoveries

The level calls `found(DISCOVERIES, id, { at })` from the shared discovery module at these three moments. The child sees a slip of paper with the reason; the child never sees points or a number. The numbers in brackets are the weights in the ledger and stay in code.

- **`crash.inspect` (noticing, 5).** Awarded once, the first time the child clicks the part that truly failed in a replay. `at` is that part. The `why` sentence must say that the child watched a failure again slowly and found the part that failed. The `clue` sentence must send the child to watch a failed test again slowly and to look for the moment it goes wrong.
- **`crash.test` (testing, 5).** Awarded once, when all four tests have each been run at least once and the fourth result is on its plate. `at` is the results board. The `why` sentence must say that the child tested the invention in four different ways. The `clue` sentence must say that there are four controls on the desk and that each one tries something different.
- **`crash.improve` (improving, 10).** Awarded once, when a test failed, the child then changed one part, and the same test passed when it was run again. Every child's first rain test fails, so every child can earn it. `at` is the plate of that test. The `why` sentence must say that the child changed one part after a failure and that the same test then passed. The `clue` sentence must send the child to change one part after a failed test and to run that test again.

In the "My discoveries" book this level's heading is "Crash Test", with these three lines in this order.

## The record

Field `crash`: `{ runs, changes: [ { off, on } ], labels: [ { test, part } ], rulesAdded: [ ], first: { weigh, egg, ears, stairs, wriggle, rain }, last: { the same }, tested }`. `first` is written once, when the board first holds a result for every test that can be run. The field also holds `firstRain: { seat, wayUp, extras }`, the invention as it was at the first rain test, written once; Florence's second question in the closing shows the photograph of that test. If the rain test was never run, `firstRain` is missing and that question is left out. Ready-made value: `first` with the weigh-in passed, the egg whole, the ears down, the stairs free, the wriggle passed and the rain failed; `last` with everything passed; `tested: true`; and the invention afterwards is the rope hoist, the kennel pod, the strap and the umbrella.

## Sounds

The echo of the dome and the hum of its fans; the clank of the lever; the ratchet of the key being wound; Tin Pickle's whirr and "woof"; each part's sound, made bigger; the slide whistle, the "bonk", the splat of the egg and the splash, none of them harsh; rain drumming on boards and glass while the valve is open; a low slowed-down "wub" that follows the handle in the replay; Gus's bell for the tag. The sounds of a discovery are the shared module's own.

## The four counts expected

Presses that only move on: 2. Presses on instruction pages and held sentences: 9 in a straight play (one at the opening, one after each of the four first results, two after the first rain test, one on the replay page and one for the umbrella). Decisions: at least 6 (parts clicked in replays, parts changed, rules added), usually 8 to 10. Longest wait: 7 seconds for one test, and 11 seconds for "Run all four again". First press: within 5 seconds.

## The sample path for `play.mjs`

With the ready-made invention: the weigh-in; the ride; the wriggle; the rain, clicking the wheel shut once during the ride and then opening it again; press "Next" after Nan Dot and after Gus; watch the rain again slowly, press "Show me", drag the handle to and fro, click along the bar, click the rope (not right) and then the kennel pod; change the strap for the umbrella; run all four again; take it to the tower. With `--again`, starting from the rocket boosters, the kennel pod and the glitter trail with only "sparkle" on the brief: the weigh-in and the ride; add the rule "quiet" from the plate; find the rocket boosters in the replay of the egg; change them for the rope hoist; run all four again. With `--return`: play the level a second time, use "Skip the instructions", and check that no discovery is awarded twice.

The play script is written with the level and kept up with it, as section 6 of the rules says.

## Names for `?at=`

`open`, `open.1`, `weigh`, `ride`, `wriggle`, `rain`, `rainfail`, `replay`, `replay.1`, `label`, `umbrella`, `change`, `again`, `rule`, `tested`, `end`. Every step and every instruction page can be opened alone.

## Finished when

- Every failure in the lists above has its own moving picture, each one can be told from the others, and each ends with Tin Pickle safe on a mat, in the net or on the landing.
- The six sets of results come out of `yard/judge.js`, and every plate, every sentence of Florence's and the record agree.
- The handle of the replay follows the mouse exactly, the film can be moved both ways, and each part can be clicked in any frame of the film without choosing its neighbour.
- One click opens the valve wheel and a second click during the ride shuts it and stops the ride; no control needs the mouse button held down.
- The three discoveries are awarded once each on the sample path, and each slip, pictured at the moment it appears beside the round map button, covers neither the brief card, a plate nor anything that can be pressed.
- No instruction page or held sentence changes by itself in 30 seconds, and the `point()` rings ring their targets and stay on the screen at both sizes.
- At every step exactly one thing has the turning outline, as the steps say, or none while the child is choosing a part or a rule. "Take it to the tower" never has it while a test still fails. Nothing glows, and nothing that only tells has a pill, a box or an outline.
- No test takes longer than 7 seconds, "Run all four again" takes no longer than 11, and Florence's box is never empty.
- The plates, the brief card, the round map button, the desk and the people never lie over one another or over the rig at 1280 by 720 and 1366 by 768.

## The three things most likely to go wrong

1. The failures are not funny or not clear. Each needs a strong, simple shape that reads from the low camera: the fried egg on the glass, the tub with the duck, the folded roof, the balloon whizzing round. Look at each one as a still picture at its best moment.
2. The replay is hard to use or shows nothing. The film must hold at least 40 moments of each test, the moment of failure must be plain when the handle rests on it, and the part that failed must be in view and not hidden behind rain, mats or Tin Pickle.
3. The board tells an old truth after a change. Every plate must be made from the invention as it is now, and must say "Not tested since your change" until its test has been run again.
