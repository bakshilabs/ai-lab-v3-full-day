# Rules for every builder of Mars Mayor

**`../mars-chapter/AGREEMENT.md` wins wherever this file differs from it.** It is the agreement of the six Mars games of 22 December 2026: one cast, one geography, the journeys between games, the map of Mars, the shared shell (the postcard, badge and stamp reveal, the three choices on a finished mission, the creative-play frame, attempts, clocks and gauges), the record keys and the ports. The names, places and ports in this file were changed that day to match it.

Mars Mayor is game 18 of the AI Lab for children aged 8 to 12, designed mainly for children of 10 and 11. One director made every design decision: the story, the place, the look, the cameras, the rules and the numbers. Builders build exactly what is written and make no design decisions of their own. These rules began as the rule files of Rocket Base and the games before it, and take in `docs/redesign/GAMES-7-12-UPDATE.md` and the faults listed in `docs/redesign/FUTURE-UPDATES.md`.

The plan was revised on 22 December 2026 to follow Part 2's record of game 18 as written, keeping one rule against it: Florence is never wrong. Building starts when the main session says that the six Mars plans have been brought into agreement. If that agreement changes a name or a place in this plan, the changed plan wins over anything you remember from an earlier reading.

## 1. Read first

Read, in this order: `DIRECTION.md`; your own `levels/<your level>/BRIEF.md`; `city/README.md` once the city exists; `../level-kit/README.md`; and the README of each shared module your level uses: `../instruct/README.md` and `../discovery/README.md` for every level, `../world/README.md` for the opening, the closing and the joined game, and `../debrief/README.md` for the closing. Read the last section of `../../CLICKABLE-AND-CLUTTER.md`, `../../GAMES-7-12-UPDATE.md`, and section 6 of `../../BACKLOG-4-6-SHARED-PLAN.md`. For how a level with its own steps is put together, look at one Rocket Base level, for example `../rocket-base/levels/4-abort-drill/`. Read the Rocket Base and Smart Port sections of `../../FUTURE-UPDATES.md`, so that you know the faults those games ended with.

## 2. What you may and may not decide

1. Build your level in your own folder, exactly as your brief says.
2. **You write no word that a child reads.** The plan gives working names in square brackets. They are not words for the screen. Every sentence, name, label and button comes from the writer's file, `WORDS-WRITTEN.md`, by its W number. If the writer's file has not arrived, or you need a sentence that it does not give, list it in `game/NEW-WORDS.md` with its place and what it must say, leave the place empty, and carry on. Words that already exist in the shared modules are used as they are.
3. Where the brief is silent, or a number does not come out, choose the smallest thing that keeps you moving, write it in `QUESTIONS.md` in your folder with what you did, and carry on. If pride in the work would need a change to the story, the steps or the rules, write that in `QUESTIONS.md` and report it; do not do it.
4. Do not edit `city/`, any shared folder, `DIRECTION.md`, any brief or any other level's folder. If the shared city has a fault that blocks you, work round it in your own folder, write it in `QUESTIONS.md` and report it.
5. Build no dome, building, person, animal, machine, tram, board, bell, plate or sound of your own. They come from `city/`. Every outcome comes from the model files in `city/`. Every discovery is one of the fifteen in `city/discoveries.js` and is made with the shared module's `found()`.

## 3. The owner's rules

- **Florence is never wrong, never incomplete and never unsure.** A mistake, a narrow view or an absurd result belongs to [Abacus]. Florence reports what happened, lays evidence side by side and passes on what residents say. She never recommends a tray, a plan, a rule, a limit or a setting, and nothing says how sure she is. No screen puts Florence's name on the machine that goes too far or that is rebuilt: the names of levels 4 and 5 and the first recap prompt carry the machine's name, as the writer's file gives them.
- **The record is followed as written.** Mayor for a Day has a clock on every card that can run out. City Crisis and the final challenge show four measures as figures on the measure board, a storm can end badly and the final day can be lost, and both are tried again. Resident Revolt shows public approval as a figure. Build these exactly as the briefs give them, and add no clock, figure, score or way to lose that a brief does not give. There is no total of the measures, no star and no coin, because the record has none.
- The child never sees "points" or a number, fraction or total for discoveries: the record keeps the discovery meter non-numeric.
- Except for the card clock of level 1, whenever time moves by itself "Pause" stands at the left of Florence's band.
- Mouse only, on laptop and computer screens of 1280 by 720 and 1366 by 768. Nothing is built, tested or adjusted for phones or for touch. Nothing says "swipe" or "tap". Every clock shows the time in figures.
- Plain British English in full sentences. Words are never cut, covered or shortened: make the sign, button, card or bubble larger, or let it wrap. The smallest text is 14 pixels.
- The words are "check", "plan", "pollution" and "click", never "lens", "solution", "smoke" or "tap".
- The child can look, change and test again without limit, except where a brief sets a clock. Earlier tries stay on show. Repeats play at twice the speed.
- **Yellow means clickable.** The button yellow is used for things the child can click and for nothing else. No lamp, flag, sign, suit, dust, sunrise, warning or bead is that yellow. A button that cannot be used yet is grey and flat.
- **Only the most likely next press has the turning outline**, and your brief names it for each step. A real decision has no outline. No glow, halo or sparkles anywhere. A thing that only tells has no pill, box, outline or shadow, and words on the picture are white with a thin dark edge.
- **No menu.** A level's corner holds the one round map button and nothing else stands at the top of the screen.
- **Instructions are pages** turned with "Next" and "Back". A sentence that must be read is held until "Next".
- **A notice never covers a pressable thing.** Take a picture of every slip, bubble, card and strip at the moment it appears.
- **Everything responds**, through `city/alive.js`, and what is only alive never looks like a button.
- Nothing on any screen says "trial" or "placeholder". Put no model names in any file. Call no outside service.

## 4. The order of building, and what to do where a shared part is missing

### First: the city and its sample pictures, by one builder

The first builder makes `city/` and nothing else: `layout.js`, `city.js`, `domes.js`, `tram.js`, `folk.js`, `machines.js`, `measures.js` (the measure board), `wall.js` (the control wall of level 5, with its nine controls working and no look ahead), the five model files, `rack.js`, `discoveries.js`, `click.js`, `alive.js`, `city-sound.js`, `record.js` and `README.md`. `model-check.mjs` must reproduce every line of `model-runs/RESULT.txt` and every outcome in the briefs, and `discoveries-check.mjs` must pass, both under plain Node.

Then the first builder takes these eleven sample pictures, each at 1280 by 720 and again at 1366 by 768, into `city/pictures/samples-<run>/`. Each is taken from that level's camera at that level's time and light, with the people standing where the brief puts them, and with plain grey boxes drawn where the brief's arrangement puts each pressable thing, each label, the measure board and the discovery slip.

1. The opening: the Town Hall steps at 08:10, with [Noor], the crowd, the flag table and the short flagpole.
2. Mayor for a Day: the desk, with a grey box for the held card and its clock, the three trays, the pinboard and [Noor].
3. City Crisis, the first evening at dust 0.35: [Tomas] and [Noor] at the rail, the whole city, twelve plates, the day wheel, the crate, the strip and the measure board.
4. City Crisis, sol 2 at dust 0.7, which is the dimmest picture in the game.
5. Resident Revolt: the six residents with their signs, the tram map board, the lectern and the strip.
6. Level 4, the absurd square at 07:30, with the four absurd things, the mended pipe and the runners.
7. Level 4, the Rule Room, with [Abacus], the rule card, the plate tray, the bell and the lever.
8. Level 5: the control wall, with [Noor], [Abacus] and the city through the glass.
9. The final challenge: Clinic Street at 12:00 in the dust, with the rule book card, the day strip and the measure board.
10. My Mars City: the starting settlement from the south at noon, with grey boxes for the tray, the signpost and the view buttons.
11. The closing: the roof terrace at the blue sunset with five faces, and the city map from its high corner.

The sample pictures are judged against the owner's standard by somebody other than the builder, and the city is reworked until each is a picture to be proud of and each arrangement holds at both sizes. Only then are the level builders started. A level whose boxes do not hold is reported with the picture, and the director's brief is changed before that level is built.

### Then: the levels, in this order

1. Level 1, Mayor for a Day, because it proves the cards, the trays, the clock and the consequence films that later levels reuse as marks.
2. Level 3, Resident Revolt.
3. Level 4, [Abacus] Goes Too Far.
4. Level 2, City Crisis, which has the largest model and the hardest picture.
5. Level 5, Build [Abacus] 2.0.
6. Level 6, the final challenge, which needs level 5's wall and record.
7. Level 0, the opening, with the ride.
8. Level 8, the closing.
9. Level 7, My Mars City.
10. The joined game and the city map, in `game/`, with `game/play.mjs`.

Levels 1, 3, 4, 2 and 5 do not depend on one another and may be built at the same time by different builders. Level 6 waits for level 5. Levels 0, 8 and 7 and the joined game wait for the main session to say which shared parts exist.

### Then: the proud test

It is judged from contact sheets by a design agent who did not build the game, who writes `game/PROUD-PLAN.md`; then a reviewer plays the whole game with the mouse; then repairs; then the release check of section 7 of `../../BACKLOG-4-6-SHARED-PLAN.md`.

### The shared parts of the Mars chapter

A builder never builds a shared part, and never changes a shared folder. The shared parts of the Mars chapter are built by two other builders before they are needed here (`../mars-chapter/AGREEMENT.md`, sections 4, 5 and 7), and this game builds no stand-in for any of them. If one has not been delivered when you reach it, take your next duty and come back.

- **The map of Mars.** Use `titleBeat()`, `worldState('mayor')` and the arrival of `../world/mars/arrive3.js`. There is no `game/mars-map-standin.js`. Florence's band carries W39. The round world button on the city map, and the closing's last button, go to `../../world/mars/index.html?from=mayor`.
- **The postcard reveal, the badge and the stamp.** Call `reveal()` of `../mars-chapter/shell/rewards.js`; there is no `game/rewards-standin.js`. Hand it the postcard's picture, the celebratory line, `badge.draw` with the badge's title and the career sentence, the fact with its picture, and `stamped`. The shell gives the layout, the stamp, the turning of the card and "Skip", and writes `marsmayor.rewards.v1`.
- **The Passport and the Future Earth Explorer badge.** Nothing. Nothing in this game shows or mentions either.
- **The creative-play frame.** `levels/7-my-mars-city/` calls `creativeFrame()` of `../mars-chapter/shell/creative.js` with the key `marsmayor.creative.v1`: saving after every change, undo one change at a time, the reset that asks once (W172 and W173) and clears only that key, and leaving at any moment.
- **The three choices on a finished game.** The joined game calls `finishedChoices()` of `../mars-chapter/shell/finished.js` over the city map when `marsmayor.game.v1` says the mission is complete. "Replay Mission" calls `newAttempt()`, which clears `marsmayor.v1` and the present attempt's discoveries, and never the creative world or the rewards.
- **Read-aloud.** Nothing. Leave the clear square of 44 pixels at the left of every band, card and board, as the direction says, and build nothing in it.
- **Points that belong to one attempt.** At the press that keeps the final day, the joined game calls `stampEarned()` of `../mars-chapter/shell/attempt.js` once.
- **Clocks, the card clock, the figures, "Pause" and the sounds of a failed try.** Draw them with `../mars-chapter/shell/figures.js` and follow section 6 of the agreement.
- **The familiar pieces and the child's mark.** Petrel, the buggy, the base, the Garden Dome, the mast and the Signal House come from `../mars-chapter/shell/far.js`. Call `mark('mayor', { colour, name })` when the flag is raised.
- **Anything else that is missing.** Stop, and say what is missing in `QUESTIONS.md` and in your report.

## 5. Rules that belong to this game

1. **Nobody is hurt, cold, thirsty, frightened or in danger, and nobody is angry with the child.** A bad result is a queue, a trickle, a long warm walk, a pile of slips, a hall of dust. Residents are cross with the rule, and say so with painted signs and folded arms, never with shouting faces.
2. **[Abacus] is never wicked and never mocked.** It is proud of its count and puzzled by the fuss. It never disobeys a rule.
3. **What people do changes before any figure does.** On the measure board the lamps move only after the people in the picture have shown what happened. No floating hearts, faces or thumbs.
4. **A neighbourhood is told by its emblem as well as its colour**, on doors, sleeves, stop boards and every card.
5. **Every count is of real things** and says what it counts and what it is out of.
6. **The inside of a dome is always brighter and greener than the outside**, and the garden, the fountain, the tram and the greenhouses are the most attractive things in every picture.
7. **Dust is pink-brown and readable.** Take a picture of the dimmest moment of your level and check that every label, every face and the ground can be made out.
8. **Size is shown by people.** In every wide picture keep at least one person near the camera.
9. **Machines move believably.** A tram stays on its rail, moves one way along it and stops at stops. A runner rolls on the ground and never through a person. A capsule stays inside its tube.

## 6. The rules of feel

1. **People are close.** Meet the pixel sizes in your brief at 1280 by 720. If a face cannot be read, the picture is not finished.
2. **The camera never moves while the child holds anything**, and a held thing stays exactly under the pointer.
3. **Labels never cover targets**, never catch the mouse, and sit where the brief puts them. One bubble and one card are open at a time.
4. **Nothing appears under a pointer that is being pressed.**
5. **Florence's band is never empty**, in any step, wait, glide or repeat, except on a question screen.
6. **Florence's words and the counts beside her always agree.** Make each result one object and make every sentence, strip and mark from it. Use the writer's whole sentence for each case and never drop a number into a gap in a sentence.
7. **A click on the middle of a thing chooses that thing**, and a click or a drop that misses gets the soft note and one of the writer's sentences, not silence.
8. **The first result is recorded when the first test ends**, once, and is never replaced.
9. **Evidence first**: what happened, then the count, then the tick, dash or cross.
10. **No camera ever ends inside a wall, a person, a dome rib or a machine**, for any choice the child can make.
11. **Nothing of a level runs before it is shown.**
12. **The ring that points at a thing rings it and stays wholly on the screen** at both sizes.

## 7. Rendering and checking

Use the pre-installed Playwright Chromium, as the house rules say, and do not install it. In the cloud, drawing is one or two pictures a second with no glow or soft shadows, so take single pictures of single page loads with `?at=`, one browser at a time, and run a whole game's play only where your message says so. Work out every timing from the clock and never from the number of pictures drawn. Never stop a process you did not start. Delete nothing: a new run goes to a new pictures folder. Check every module file with `node --input-type=module --check < file`.

**`play.mjs` proves the story and is part of the level.** It plays the sample path in your brief from start to finish, saves a numbered picture of every step, and prints every page error, the record, the discoveries made and the counts. On every instruction page and held sentence it waits 30 seconds without touching the mouse and confirms that the words have not changed. When a level gains or loses a step, its `play.mjs` and `game/play.mjs` are changed in the same piece of work.

**`mouse.mjs` proves the hand.** It calls no function of the game and uses only the mouse at pixel positions. It plays the level once carefully; once carelessly, clicking during every film and glide, double-clicking every button, clicking every label, dropping a held thing outside every target and starting every test with the least the level allows; does every drag as a click and then a click; clicks the dead middle of every target; hovers over ten toys and proves that each moved; plays carefully again at 1366 by 768; comes back and uses "Skip the instructions"; uses "Show me"; and presses "Pause" in the middle of every film, waits ten seconds and proves that nothing moved. The level must never stick, never show an empty band, never skip a step unseen, never make a discovery twice and never show words that are untrue.

## 8. Before you report

1. Both scripts run to the end with no page errors, at both sizes.
2. Every picture your brief lists under "What a builder must picture" exists at both sizes, and you have looked at each one at full size for covered things, cut words and faint targets.
3. `NOTES.md` says what you built, what is still weak, what you checked and what you did not.
4. `QUESTIONS.md` holds everything you could not decide, and `game/NEW-WORDS.md` every sentence you still need.
5. Report in plain British English in full sentences.
