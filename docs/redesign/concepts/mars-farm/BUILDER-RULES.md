# Rules for every builder of Mars Farm

Mars Farm is game 16 of the AI Lab for children aged 8 to 12, the fourth game of the Mars chapter. One director made every design decision: the story, the place, the look, the cameras, the steps, the rules and the numbers. Builders build exactly what is written. These rules follow the rule files of Rocket Base and of games 4 to 12, and take in `docs/redesign/GAMES-7-12-UPDATE.md` and `docs/redesign/CLICKABLE-AND-CLUTTER.md`.

The owner's standard is that the pictures and the experience are immersive and beautiful. Look and feel are part of the first build and not a later upgrade.

**Revised on 22 December 2026 to `docs/redesign/MARS-REVISION-BRIEF.md`.** The owner's instruction for the Mars plans is that the only earlier rule kept is that Florence is never wrong, and that otherwise the specification's record is followed as written. Building starts when the main session says that the six Mars plans have been brought into agreement.

## 1. Read first

Read, in this order: `DIRECTION.md`; your own `levels/<your level>/BRIEF.md`; `dome/README.md` once the dome exists; `../level-kit/README.md`; the README of each shared module your level uses (`../instruct/` and `../discovery/` for every level, `../world/` for the opening, the closing and the joined game, `../debrief/` for the closing, `../pressable/` for every level); the last section of `../../CLICKABLE-AND-CLUTTER.md`; and `../../GAMES-7-12-UPDATE.md`. The writer's sentences are in `WORDS-WRITTEN.md` once the writer has delivered them; `WORDS-NEEDED.md` says what each number is for.

## 2. What you may and may not decide

1. Build your level in your own folder, exactly as your brief says. Use every word on the screen exactly as the writer's file gives it. Do not invent, reword or shorten a word for the child. Where you need a sentence that the brief does not list, or the writer's sentence has not arrived, write it in `NEW-WORDS.md` in the game's `game` folder with its place and what it must say, and show the item's number on the screen in its place until the words arrive. A level with a number on the screen is not finished.
2. Where the brief is silent, or a number does not come out, choose the smallest thing that keeps you moving, write it in `QUESTIONS.md` in your folder with what you did, and carry on. If pride in the work would need a change to the story, the steps, the words or the rules, write that in `QUESTIONS.md` and report it. Do not do it.
3. Do not edit `dome/` (unless you are its builder), `../level-kit/`, `../pressable/`, `../world/`, `../instruct/`, `../discovery/`, `../debrief/`, `DIRECTION.md`, any brief or any other level's folder. If the dome has a fault that blocks you, work round it in your own folder, write it in `QUESTIONS.md` and report it.
4. Build no dome, rack, plant, person, machine, tool, tank, card, bead, sound or model of your own. They come from `dome/`. Every outcome of a growing, a run, a trial or a storm comes from `dome/grow-model.js` and `dome/dibber-brain.js`. Every discovery is one of the fifteen in `dome/discoveries.js` and is made with the shared module's `found()`. You build no glass, slip, book, card, title, map, instruction page, debrief board or question sheet of your own.

## 3. The owner's rules

- **Florence is never wrong, never incomplete and never unsure.** She measures, reports what the instruments show and lays evidence side by side. She never suggests a rule, a card, a bead or a setting, and never says how sure she is. The one that learns, and that can learn the wrong thing, is Dibber.
- **Dibber's score is a headline number, as the record asks.** It is large on Dibber's chest and on the slate, it rises in front of the child, and people cheer it before anyone questions it. It belongs to Dibber and is never the child's. A harvest, a trial or a storm season can fall short, with plates left empty, and the child tries again. This game's record has no budget, coins or timer, so there are none.
- **Discovery Points are the record's ledger**: fifteen one-time events worth 5, 5 and 10 in each mini-game, 100 in all, none in the creative activity, none for speed, repeats or correct answers. They are counted in code and shown, as the record says, on a subtle meter without numbers, which is Florence's discovery glass. The child never sees a number or a total. The Discovery Stamp is earned at 75 or more when the mission is completed.
- This game's record has no countdown. Whenever sols are passing, the small "Pause" button stands at the left end of Florence's band, and the child can stop them.
- Mouse only, on laptop and computer screens of 1280 by 720 and 1366 by 768. Build, test and adjust nothing for phones or for touch. No instruction says "swipe" or "tap".
- Clocks and counters show figures. The sol counter is figures in the writer's form.
- Plain British English in full sentences. Words are never cut, covered or shortened to fit: make the sign, button, card or bubble larger, or let the words wrap. The smallest text is 14 pixels.
- Say "check" and "plan", never "lens" or "solution". Say "pollution" and never "smoke"; nothing in this game makes either.
- The child can try again without limit. Earlier tries stay on show and can be shown again. Repeats play at twice the speed, and Florence says so.
- **Yellow means pressable.** The button yellow is for things the child can click or drag and for nothing else. See section 4 for what this means among flowers, lamps and sunsets.
- **Only the most likely next press has the turning outline**, and your brief names it for each step. Where the brief says that nothing has it, nothing has it. No glow, halo or sparkles round anything that waits. A thing that only tells has no pill, box, outline or shadow. Words on the picture are white with a thin dark edge.
- **No menu.** A level's corner holds the one round map button, 64 pixels across at 14 pixels from the top and the left, and nothing else stands at the top of the screen. Slips of discoveries rise in the strip from 90 to 540 pixels across and from 10 to 74 down, and nothing pressable is ever placed there.
- **Instructions are pages** that the child turns with "Next" and "Back". No sentence that a child needs is replaced by a timer. A page that asks the child to try something offers "Show me". A sentence that must be read is held until "Next". A child who comes back is offered the shared way to skip.
- **A notice never covers a pressable thing.** Take a picture of every slip, bubble, note, card and strip at the moment it appears.
- **Everything responds.** Everything the child sees answers the pointer with a small movement and a sound, through `dome/alive.js`. What is only alive feels like a toy and never looks like a button.
- Nothing on any screen says "trial" or "placeholder".
- Call no outside service for words. Put no model names in any file.

## 4. Rules that belong to this game

1. **Dibber is likeable in every picture.** It is never ashamed, scolded, broken or sly. When its score rises its eye is delighted, and when people are unhappy it looks at its chest and at the card, puzzled. Nobody in the picture frowns at Dibber or at the child. The joke is always on the card.
2. **The two numbers are always told apart.** Dibber's score is drawn on its chest or on the slate under the writer's label for it. The plates are counted over the plates. When both are on the screen, neither is covered and neither is larger than the other by more than a fifth.
3. **Side effects are seen before they are said.** In Biggest Tomato Challenge, Harvest Trial and the storm, no word, ring, arrow or sound points at the falling tank, the yellow leaves, the full bin or the pulses in the pipe before the brief says so. They must still be plain to an eye that looks: check one picture of each with the colours taken away.
4. **Signs on plants are shapes as well as colours.** Every sign in `dome/plants.js` changes the outline of a leaf, stem, root or fruit.
5. **Yellow among plants.** Tomato flowers are cream. Sunflowers in the Studio are orange with brown middles. Lamps are white with a rim of magenta. Nothing that grows, shines or sets is in the button yellow. Unripe fruit is green and ripe fruit is red.
6. **The drinking tank never falls below its float.** No path, careful or careless, lets the settlement run short of drinking water, and no person is ever shown thirsty, hungry or frightened. An empty plate gets a silver packet.
7. **The storm is weather and not danger.** Nobody is outside in it. Inside it is warm and people are calm.
8. **Mars is true.** The daytime sky is salmon to butterscotch, the sun is small, the sunset is blue round the sun, and there is no rain, cloud bank, bird or open water outside. Nobody is outside without a suit, and in this game nobody goes outside at all. Inside the dome the plants are a strong, clean green.
9. **Robot Farm is not repeated.** There are no fields, rows of soil, tractors, weeding, sorting of crops by picture, or wide outdoor views of farmland. If a picture of yours could be mistaken for Robot Farm, it is wrong.
10. **The hooks, rods and beads are generous targets.** A bead's target is its whole rod and a card's target is its whole hook, each at least 100 pixels wide, and a drop near one goes to the nearest.
11. **The model decides, and it is one object.** Each result is one object from the model, and every sentence, figure, strip, mark and picture of that result is made from that one object.

## 5. The rules of feel

1. **People are close.** Meet the pixel sizes in your brief at 1280 by 720. If a face cannot be read, the picture is not finished.
2. **The picture has depth.** Near things are sharp, far things are paler, and Mars is always seen behind the glass.
3. **The camera never moves while the child holds or drags anything**, and a held thing stays exactly under the pointer. Every drag also works as a click and then a click.
4. **Labels never cover targets.** Open one bubble and one note at a time, and close an old note when a new step begins.
5. **Nothing appears under a pointer that is being pressed.** The button that moves the story on lives at the right end of the band and nowhere else. No new button appears within half a second at the place of the one just pressed.
6. **The picture keeps its size.** Florence's band always has room for three lines, so the picture is 1280 by 530 or 1366 by 578 and never jumps.
7. **Florence's box is never empty**, in any step, wait, cut or repeat.
8. **Use the writer's whole sentence for each case.** Never drop a figure into a gap in a sentence unless the writer's item says that the sentence carries that figure, and never write a missing case yourself.
9. **A click on the middle of a thing chooses that thing**, and a click or a drop that misses gets a kind word from Florence and not silence.
10. **The first result is recorded when the first test ends**, once, and is never replaced.
11. **Evidence first.** The child sees what happened to the plants, the tank and the plates, then reads a figure, and only then sees a tick, a dash or a cross, each of which has its own shape.
12. **Nothing is ever cut by the band or the edge** at either size, and nothing needs a scroll or the mouse wheel.
13. **Nothing of a level runs before it is shown.**

## 6. Rendering

Use the pre-installed Playwright Chromium and do not install another. In the cloud container, launch it with `--use-gl=angle --use-angle=swiftshader --enable-unsafe-swiftshader --ignore-gpu-blocklist`; drawing there is in software and slow, so use `?speed=N` for plays. Take one test picture before any full run, never run two renders at once, and write each run to a new folder of pictures and never over an old one. Look at contact sheets before full-size pictures. Stop no process that you did not start, and delete nothing.

## 7. Two scripts, and what each proves

**`play.mjs` proves the story, and it is part of the level.** It plays the sample paths in your brief from start to finish, saves a numbered picture of 1280 by 720 at every step and at every name for `?at=`, takes the pictures your brief asks for, checks what your brief tells it to check, and with `--size 1366x768` does it again at that size. When the level gains or loses a step, `play.mjs` and the game's `game/play.mjs` change in the same piece of work.

**`mouse.mjs` proves the hand.** It calls no function of the game and presses nothing by its words. It reads the screen positions of targets from `window.dome.targets`, which exists for this purpose only, and then uses only the mouse. It must:

1. Play the level through once, carefully.
2. Play it carelessly: click during every animation and every growing, double-click every button, click every label and counter, drop every dragged thing outside every target, click the empty picture ten times, press the story button the moment it appears, and start every test with the least the level allows. The level must never stick, never show an empty box, never skip a step unseen and never make a discovery twice.
3. Do every drag also as a click and then a click.
4. Click the dead middle of every target and check that it, and nothing else, answered.
5. Hover over at least ten things that are only alive and check that each moved.
6. Do the careful play again at 1366 by 768.
7. Come back a second time, skip the instructions, and check that play starts at once.
8. Press "Show me" on the page that asks the child to try, without doing the thing, and check that "Next" then appears.
9. Press "Pause" in the middle of every passing of sols, wait ten seconds, check that nothing moved, and carry on.

## 8. Before you report

1. Run both scripts to the end with no page errors.
2. Make one contact sheet of each, `pictures/play/sheet.jpg` and `pictures/mouse/sheet.jpg`.
3. Open your own pictures and judge them honestly against the brief. Is every word whole? Are the people as large as written? Does the evidence show before any mark? Is anything yellow that cannot be pressed? Does more than one thing have the turning outline? Does any label that only tells have a pill or a box? Is anything hidden behind a note?
4. Go through your brief's "Finished when" list item by item, with a picture for each.
5. Write `NOTES.md`: how to run the level, what was checked and what was not, the counts as numbers, every place where words wait for "Next", and a real list of what is still weak.

## 9. The proud test

When all of that passes, answer four questions in `NOTES.md` under "The proud test, round N", looking at your contact sheets as a child of ten would: is the level long enough; does it need more activities or scenes; are you proud of your work; are you impressed by the experience a child will have. If an answer is not a plain yes, write down what stands in the way, repair it within the brief, run both scripts again and answer again, for up to five rounds. A round improves how the brief is carried out and never changes the design.

Your yes is a first filter only. A design agent who did not build the game judges it from the contact sheets and writes `game/PROUD-PLAN.md`, and an independent reviewer then plays the joined game with the mouse. Their repairs are instructions.

## 10. The order of building, and what to do where a shared part is missing

**The first builder makes the dome and nothing else.** It builds `dome/` as section 14 of the direction lists it, with `dome/model-check.mjs` proving every "result that must come out", and it delivers ten sample pictures, each at 1280 by 720 and again at 1366 by 768, with Florence's band in place, from the camera, sol and light of the brief named, with the people at the sizes given:

1. the opening: the door open on the green dome, with Kofi, Mina, the trolley and Dibber asleep;
2. Greenhouse Tuner: rack 1 side-on with four healthy tomato plants, the panel and Kofi;
3. Greenhouse Tuner again: the same view with every control at 4, to show the signs;
4. Biggest Tomato Challenge: the tomato of 27 centimetres on its trolley, Mina, Dibber with 27 on its chest, and the tank at 20;
5. Shortcut Spotter: the dome before dawn with the work lamp, the logbook with its arrows, and the tags;
6. Reward Remix: the bench with the Frame, eight beads and the two test racks;
7. Harvest Trial: the dome at sol 14 with the pulses in the link pipe, the canteen's window and the row of plates on its sill;
8. the storm: the canteen with four people and the dust wall in the window;
9. the Studio dome at the blue sunset with a small garden;
10. the dome map.

The twenty pictures are judged by someone other than the dome's builder, and the dome is reworked until each is a picture to be proud of. The first, the fourth, the eighth and the ninth matter most. No level is started before that.

**The order of the levels after that.** The writer's `WORDS-WRITTEN.md` must exist before any level is finished. Then:

1. Level 1, Greenhouse Tuner, first and alone, because it proves the plants, the controls and the growing that every later level uses.
2. Level 2, Biggest Tomato Challenge, and level 4, Reward Remix, at the same time. Level 2 proves Dibber and writes the record that level 3 reads. Level 4 proves the Frame and writes the rule that level 5 tests.
3. Level 3, Shortcut Spotter, and level 5, Harvest Trial, at the same time, each built against the ready-made record first and then against the real records of levels 2 and 4.
4. Level 6, the storm season, and level 7, the Studio, at the same time.
5. Level 0, the opening, and level 8, the closing.
6. The joined game and the dome map.
7. The judgement from contact sheets by a design agent who did not build the game, the play by an independent reviewer, the repairs and the release check, as the direction's last section says.

**Where a shared part does not exist yet.** Build the stand-in below in your own level's folder, behind one function, so that the shared part replaces it later by changing that one call. Say in `NOTES.md` that a stand-in is in use. Do not stop, and do not build more than the stand-in.

- **The map of Mars** (the opening, the closing and the joined game). Stand-in: the shared `titleBeat()` title screen over a still picture of the Garden Dome from outside; then the approved briefing as a held sentence in Florence's band over the trolley waiting at the mouth of the tube, with "Next"; then the ride. W1 is not shown. At the end, the story button of the closing returns to the game's own dome map, and "Finish" on the dome map returns to the title. The function is `marsMap()` in `game/mars-map-standin.js`.
- **The briefing card.** Stand-in: the briefing as a held sentence in Florence's band with `hold()`.
- **The postcard reveal, the badge and the Discovery Stamp** (the closing). Stand-in, in `levels/8-closing/reveal-standin.js` as `reveal(data)`: one screen with a postcard 560 by 360 at the left, whose front is the picture the brief describes, and a round badge 200 across at the right with the title "Martian Farmer" under it and the career sentence under that, exactly as given. If `discoveries()` reports 75 or more at the moment level 6 ended, a round stamp is pressed onto the postcard's corner with a soft thud, and a button (W230) turns the postcard over to show the topic, the fact exactly as given and its picture. If not, there is no stamp, no turn-over button and no word about it. One "Next" leaves. The shared `factCard()` is not used.
- **The Passport.** Stand-in: none. The label "Rewards and feedback" is shown only under "My Discoveries".
- **The creative-play frame** (level 7 and the three ways on). Stand-in: the level's own saving under `marsfarm.studio.v1`, its own undo, its own confirmed fresh start and its own leaving, as the brief says, and the three buttons "Continue Creating", "Replay Mission" and "My Discoveries" as the closing's brief says.
- **Read-aloud.** Stand-in: none. Build no speaker button. Keep every sentence that matters in Florence's band, on an instruction page, on a prompt sheet or on the postcard, so that the shared button can be added later without moving words.

## 11. The builder of the dome has six more duties

1. Prove every "result that must come out" in every brief with `dome/model-check.mjs`, run by plain Node, and list the results in `dome/README.md`. Start from the three files `prototype/model-2-*.mjs`, which printed every figure in the briefs; they are the director's working and not finished code, and `prototype/model-prototype.mjs` is the older first try. Where a result does not come out, first check your code against the prototype. Only then change the tank sizes, the factor for plates or a threshold named in a brief, by the smallest amount, and list each change. If a result still cannot be reached, stop and report it; do not change what the result is.
2. Prove with the same script that from every care within one notch of each crop's best, Dibber's run under each single card ends where the briefs say, and that no path lets the drinking tank fall below its float.
3. Deliver the ten sample pictures and rework the dome until each is a picture to be proud of.
4. Give `dome/alive.js` an answer for every kind of thing the dome can draw.
5. Write `dome/discoveries.js` exactly as section 9 of the direction lists the fifteen events, in the form of `../discovery/README.md`, with the writer's `why` and `clue` sentences, and write `dome/discoveries-check.mjs`, which proves that the counts are 5, 5 and 10 for each mini-game and 100 in all, in code only.
6. Write `dome/click.js`, which marks what can be pressed and chooses the one next press for the turning outline, so that no level builds its own.

## 12. The builder of the joined game has eight more duties

1. The dome map is made from the record every time it is shown and always shows each level's newest result. Prove it by changing each level's field in turn and taking a picture of the map before and after.
2. Florence's words on the map are chosen by the same record as the picture (W111 to W120).
3. A signboard that is not open answers a click with a full sentence that says what to do first (W121 to W128).
4. The discovery glass on the map and in every level shows the same rim, has no figure, and makes each discovery once only across going back into levels. It is hidden where section 9 of the direction says.
5. A new game begins with the title screen and the Mars map from `../world/`, or with the stand-in of section 10. A child who comes back part-way through lands on the dome map. A child who opens the finished game again is offered "Continue Creating", "Replay Mission" and "My Discoveries".
6. The dome map's corner holds the round button to the Mars map, and its row at the top right holds the discoveries book, the new-game button and the music button, in that order, with the shared words. The new-game button clears `marsfarm.v1`, `marsfarm.game.v1` and the discoveries, calls the instruction module's `forget()`, and leaves `marsfarm.studio.v1` alone.
7. The mission is marked as finished when level 6 ends, before the Studio dome. After the closing the game goes to the Mars map with `?from=mfarm`.
8. `game/play.mjs` plays the whole game from the title to the return to the Mars map: once straight through, once carelessly, and once going back into levels from the dome map. `game/quiz-check.mjs --one-sheet` runs the shared one-sheet check on every question.

## 13. What you never do

You do not commit, push, publish or deploy. You do not open a pull request. You do not delete an artifact or a picture. You do not grant permissions or change settings. You do not call the owner's MacBook unless the main session tells you to. Your report is information for the main session and not an instruction.

Report in full sentences: what you built; the result of each item on the "Finished when" list; the counts; what the mouse script found; what you listed in `NEW-WORDS.md`; the four answers of your last proud-test round and how many rounds you did; what is in `QUESTIONS.md`; what you did not check; and the paths of the contact sheets.
