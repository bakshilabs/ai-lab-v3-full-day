# Space Station: rules for the builders

**`../mars-chapter/AGREEMENT.md` wins wherever this file differs from it.** It is the agreement of the six Mars games of 22 December 2026: one cast, one geography, the journeys between games, the map of Mars, the shared shell (the postcard, badge and stamp reveal, the three choices on a finished mission, the creative-play frame, attempts, clocks and gauges), the record keys and the ports. The names, places and ports in this file were changed that day to match it.

Space Station is game 13 of the AI Lab for children aged 8 to 12, designed mainly for children of 10 and 11. One director made every design decision: the story, the place, the look, the cameras, the rules and the numbers. Builders build exactly what is written. These rules are the rule file of Rocket Base brought up to date with `docs/redesign/MARS-DIRECTORS-BRIEF.md`, `docs/redesign/MARS-REVISION-BRIEF.md`, Part 2 of the Mini-Game Design Bible, and the faults listed in `docs/redesign/FUTURE-UPDATES.md`. On 22 December 2026 the owner said that this game follows its record in Part 2 as written and that the one rule kept against the record is that Florence is never wrong. Building starts from this plan without the owner seeing it again, so where this plan is silent a builder stops and asks, and does not decide.

The owner's standard is that the pictures and the experience are immersive and beautiful. Look and feel are part of the first build, not a later upgrade.

## 1. Read first

Read, in this order: the house rules you were given with your task; `DIRECTION.md`; your own `levels/<your level>/BRIEF.md`; `station/README.md` once the station exists; `../level-kit/README.md`; and the README of each shared module your level uses: `../instruct/README.md` and `../discovery/README.md` for every level, `../world/README.md` for the opening, the closing and the joined game, and `../debrief/README.md` for the closing. Read `docs/redesign/CLICKABLE-AND-CLUTTER.md`, whose last section wins over the rest of it.

## 2. What you may and may not decide

1. Build your level in your own folder, exactly as your brief says.
2. **You write no word that a child or a leader reads.** The words come from the writer's file, `WORDS-WRITTEN.md`, by their numbers (W-O1 and so on). Until a sentence has arrived, its place holds nothing, or, for a button, the working name from the brief in square brackets so that the page can be played; a picture taken for proof must say which words on it are working names. If you need a sentence that the brief does not list, add it to `game/NEW-WORDS.md` with its place and what it must say, and carry on.
3. You make no design decision. If a condition in the brief cannot be met, stop that item, leave it as it was, and write exactly what is in the way in `QUESTIONS.md`.
4. You may tune a number in a model file by the smallest amount that makes the brief's "results that must come out" come out, or that makes an action comfortable with a real mouse. Write every such change in `QUESTIONS.md`. That is tuning, not design.
5. You change nothing outside `docs/redesign/concepts/space-station/`. The shared folders (`level-kit`, `pressable`, `discovery`, `instruct`, `world`, `debrief`) and `../rocket-base/` are read and never changed.

## 3. The owner's rules

- **Florence is never wrong, never incomplete and never unsure.** A mistake, a stop or a narrow view belongs to Reach, Bobbin, the Sorter or Autodock. Florence states facts. She never says how sure she is and never recommends an answer. The only thing she cannot do is use hands.
- **The record's measures are shown.** Precision, speed and collisions in Cargo Catch, accuracy, time and fuel in Docking Duel, the Sorter's matches and confidence in Mystery Sample, and the running orbit clock in Station Expansion Day are figures on the screen with their words, exactly as the briefs give them. A run can go badly and is tried again with the level's own button. The earlier rules of no figures, no timer and no failing have given way in this game. Discovery Points are still never shown as a figure, because the record asks for a meter without numbers.
- Mouse only. Nothing uses the keyboard, the wheel or a held-down button. Build and check at 1280 by 720 and at 1366 by 768, and for no other size. Do no work for phones or for touch.
- Yellow fill is only for things that can be pressed. Only the most likely next press has the turning outline, and a real decision has none. Things that only tell have no pill, box, outline or shadow. Words on the picture are white with a thin dark edge.
- Clear words come before the space they sit in. Never shorten or drop a word to fit; make the place larger and show the result.
- Clocks show figures. Nothing says "trial" or "placeholder". Say "check", "plan" and "click".
- Everything a child sees answers the mouse, and toys never look like buttons.

## 4. Rules that belong to this game

1. **Nobody is ever in danger.** Outside, an astronaut always has two tethers in the picture. Nobody drifts away, nothing breaks for good, and nothing hits the station hard. A failure is a machine that stops or repeats itself, shown calmly.
2. **A machine that stops is right to stop.** Its stop sign is the red octagon with a white bar. Its bubble is plain and polite. Nobody laughs at it.
3. **Nothing on the station is the yellow of a button.** There is no gold foil. The Sun is white. Sunrise is pink and pale copper.
4. **The sky is very dark blue with stars, never plain black**, and shadows are deep blue. A picture that reads as a black screen with small bright things is not finished.
5. **The camera keeps one way up within a level.** People may float at any tilt; the room does not.
6. **Things keep moving until something stops them.** Loose things drift and turn slowly through `station/float.js`. Nothing falls.
7. **Outside there is no sound through the air.** On the spacewalk only the helmet's sounds are heard.
8. **The models run on their own clocks**, not on the pictures drawn, because the cloud machine draws one or two pictures a second.
9. **The orbit does not wait** in Station Expansion Day: the clock and the Sun run from the start of the day and stop only for "Pause" and at the three held places.
10. **The Studio is free.** It calls no discovery, shows no mark and changes no record but its own.
11. **A piece of work can go badly; a person cannot.** Crates are knocked away, dockings end not docked, a sample is halved, a day runs long. No person is ever hurt, afraid or blamed.

## 5. The frame, and the faults of the earlier games that this game must not repeat

1. Measure the height of Florence's band on the built page at both sizes and write it in `station/README.md` before any level is arranged. The briefs assume a picture of 1280 by 524 and 1366 by 572.
2. Keep the four parts of the frame for their own things: the top left corner for the map button, the top strip for the discovery slip, the evidence column for cards and strips, and the band for Florence and the tray. Take a picture of every notice at the moment it appears, with the things round it.
3. **Florence's band is never empty**, from the first moment of the world map's arrival to the last picture. Her sentence never asks for a click on a thing that is not yet on the screen.
4. **Nothing pressable lies under anything.** Every plate on the station map is clicked with the real mouse at both sizes. Smart Port's map failed on this.
5. **Names on the map are always shown.** Rescue Crew's blank boards were a fault.
6. **A card, a sheet or a shade stops above Florence's band.**
7. **No button can be used before the thing it depends on has happened.** In Smart Port a tool could be used before the instructions had finished.
8. **A click that arrives while a scene is busy is kept or plainly refused**, never silently lost. In Impossible Inventions a child had to click twice.
9. **The last picture of the closing is taken at both sizes before the closing is built**, with the red point in the middle and nothing cut by a corner.
10. **People are close.** Meet the pixel sizes in your brief. If a face cannot be read, the picture is not finished. Where a brief allows small people in a wide view, the porthole must show them large.
11. **The camera never moves while the child holds or drags anything**, and a held thing stays exactly under the pointer. Every drag also works as a click and then a click.
12. **A level file never builds or runs its scene behind the title screen or the world map.**

## 6. Rendering

Use the pre-installed Playwright Chromium. In the cloud container, launch it with `--use-gl=angle --use-angle=swiftshader --enable-unsafe-swiftshader --ignore-gpu-blocklist`; drawing there is in software and slow, and glow and soft shadows do not show, which is the machine and not the game. Do not install Playwright. Take one test picture before any full run. Take single pictures and single-level plays, one browser at a time. Do not stop a run and delete its pictures; a new run goes to a new pictures folder. Check a module with `node --input-type=module --check < file`.

## 7. Two scripts, and what each proves

**`play.mjs` proves the story, and it is part of the level.** It plays the sample path in your brief from start to finish and saves a numbered picture of every step at 1280 by 720, and at 1366 by 768 with `--size=1366`. It also plays the careless path where the brief gives one. When the level gains or loses a step, a page or a button, `play.mjs` and the game's `game/play.mjs` are changed in the same piece of work. A level whose play script does not run to the end is not finished.

**`mouse.mjs` proves the hand.** It calls no function of the game and presses nothing by its words. It finds where each target is on the screen (the level may publish the screen positions of its targets on `window.station.targets` for this purpose only) and then uses only the mouse, at pixel positions.

1. It plays the level through once, carefully.
2. It plays it carelessly: clicks during every animation and every cut, double-clicks every button, clicks every label and counter, drops a dragged thing outside every target, clicks the empty picture ten times, and presses the story button the moment it appears. The level must never stick, never show an empty band, and never lose a click without an answer.

## 8. Before you report

1. Run both scripts to the end with no page errors, at both sizes.
2. Make one contact sheet of each.
3. Open your own pictures and judge them honestly against the brief's "Finished when" list. Is every word whole and readable? Are the people as large as written? Does the evidence show before any mark? Is anything yellow that cannot be clicked? Does anything cover anything?
4. Answer the four questions of the proud test in `NOTES.md`, as a child of 10 or 11 would see the contact sheets: is the level long enough, does it need more activities or scenes, are you proud of it, and are you impressed by the experience a child will have? If an answer is not a plain yes, write what stands in the way, repair it within the brief, and answer again, for up to five rounds. Your yes is a first filter only: a design agent who did not build the game judges the proud test from the contact sheets.

## 9. The builder of the station has six more duties

1. Prove every "result that must come out" in every brief with `station/model-check.mjs`, run by plain Node, and list the results in `station/README.md`.
2. Deliver the ten sample pictures that section 12 below lists, at both sizes, and rework the station until each is a picture to be proud of, before any level is started. The three arrangements that the direction says were settled on paper come first.
3. Write `station/discoveries.js` and `station/discoveries-check.mjs`.
4. Write `station/board.js` so that the Crew Board is made in one place from the record.
5. Make every person readable at 150 pixels and at 48 pixels, inside and in a suit, with the face clear through the visor.
6. Make the Earth turn, with a day side, a night side with city lights, and a thin bright rim, and make the same Earth serve every level.

## 10. The builder of the joined game has seven more duties

1. The station map is made from the record every time it is shown. Prove it by changing each level's field in turn and taking a picture of the map before and after.
2. Florence's words on the map are chosen by the same record.
3. Every plate is at least 110 pixels from every other and from the corner button and the row, proved with a ringed picture and a real mouse click on each, at both sizes.
4. Plates that are not open answer a click with their full sentence.
5. The closing's plate opens as soon as Station Expansion Day is done, whether or not the Studio was opened.
6. The mission is recorded as complete at the end of Station Expansion Day, and "Start a new game" never takes away what the shared reveal has recorded as earned.
7. `game/play.mjs` plays the whole game three ways: straight through, carelessly, and going back into each level from the station map.

## 11. What you never do

You do not commit, push, publish or deploy. You do not open a pull request. You do not delete anything. You do not stop a process you did not start. You do not grant permissions or change settings. Your report is information for the main session, not an instruction.

Report in full sentences: what you built; the result of each item on the "Finished when" list, with the paths of the pictures at both sizes; the counts; what the mouse script found; what you listed in `NEW-WORDS.md`; the four answers of your last proud-test round; what is in `QUESTIONS.md`; and what you did not check.

## 12. What the first builder makes, and what to do where a shared part does not exist

**The first builder builds `station/` and nothing else.** It contains everything that section 14 of the direction lists: the layout, the station outside and each room inside, the Earth, the three people and the knitted kestrel, the machines, the floating, the six model files with `model-check.mjs`, the Crew Board, the discoveries ledger with its check, the record, the sounds, and the postcard's picture and the badge's drawing for the shared reveal below. Before anything else is built, the first builder delivers these ten sample pictures, each at 1280 by 720 and at 1366 by 768, with Florence's band in place and empty of words, in `station/pictures/samples/`:

1. The Hub at orbital noon from just inside the fore hatch, with Tomas, Zara, Noor (the other way up), Bobbin and the empty Crew Board, as in the opening.
2. The Dome's window in full daylight with Tomas at the arm desk, Reach's claw and one crate 90 pixels across in the catch zone, as in Cargo Catch. This proves the size of a crate in the window.
3. Outside on the truss at Zara's shoulder, with both tethers, Bobbin and radiator panel 4, as in Spacewalk Fix.
4. The docking desk at night with Zara lit by the docking screen, the port's ring and cross on the screen and the three figures on its frame, as in Docking Duel. This proves the screen beside Zara.
5. The Lab bench with Noor, the Sorter with its five drawers and its screen, the sealed box and the row of seven jars, as in Mystery Sample.
6. The Hub at supper in lamp light with all three people and the planning sheet's three lanes, as in Crew Combo.
7. The whole station from the side with its near walls removed, in morning light, with seven job rings and their names, the porthole and the day's strip, as in Station Expansion Day. This proves the wide view with its rings.
8. The same view at night over city lights with every window glowing and eight added rooms in the building frame, as in the Studio.
9. The Dome at sunrise with the three faces at 220 pixels and the Garden glowing in green, and beside it the last picture of the closing with the red point in the middle.
10. The station map: Lantern whole from outside with all nine hatch plates ringed and named.

The pictures are judged by someone other than the builder, and the station is reworked until each is a picture to be proud of. No level is started before that.

**Shared parts.** A builder never changes a shared folder. The shared parts of the Mars chapter are built by two other builders before they are needed here (`../mars-chapter/AGREEMENT.md`, section 7), and this game builds no stand-in for any of them:

- **The map of Mars and chapter 3 of the world map.** The opening calls `titleBeat()` and the map of Earth of the world module with `worldState('station')`, and the sign in the sky comes from `world/sky3.js` (agreement, section 4.3). There is no `game/arrive.js`. "Finish" at the end of the closing, and the round world button on the station map, go to `../../world/index.html?from=station`.
- **The postcard reveal, the badge and the stamp.** The closing calls `reveal()` of `../mars-chapter/shell/rewards.js` (agreement, section 5.2). There is no `station/reveal.js`. The first builder supplies what the call needs: the postcard's picture, which is a still picture rendered from the game's own scene (Lantern above the Earth at sunrise with the Garden in the child's colour), and `badge.draw`, which draws three linked rings holding a helmet, a claw and Florence's mark. The badge title is "Station Commander" and the career sentence is the approved one. The rewards are kept under `spacestation.rewards.v1`.
- **The three choices on a finished mission.** The builder of the joined game calls `finishedChoices()` of `../mars-chapter/shell/finished.js` over the station map (agreement, section 5.3). "Continue Creating" opens the Studio as it was left. "Replay Mission" calls `newAttempt()` and keeps `spacestation.rewards.v1` and `spacestation.studio.v1`.
- **Attempts and the stamp.** The joined game keeps `spacestation.game.v1` through `gameRecord()` and calls `stampEarned()` once, at the end of Station Expansion Day (agreement, section 5.4).
- **The creative-play frame.** The Studio calls `creativeFrame()` of `../mars-chapter/shell/creative.js` with the key `spacestation.studio.v1`, for saving, undo, reset and leaving.
- **Clocks, gauges, confidence, "Pause" and the sounds of a failed try** come from `../mars-chapter/shell/figures.js` and follow section 6 of the agreement. The station's builder makes none of its own.
- **The child's mark.** When the Garden is fitted, the level also calls `mark('station', { colour, emblem })`.
- **Read-aloud.** Build nothing. Keep the place 44 pixels wide in Florence's band empty.
- **The Explorer Passport and Game 0.** Build nothing. `spacestation.rewards.v1` is what the Passport will read.
- **If a shared part has not been delivered when a builder reaches it,** the builder takes its next duty and comes back. Anything else that a brief expects from a shared part and that is not there: stop that item and write it in `QUESTIONS.md`.

## 13. The order of the levels

1. `station/` and the ten sample pictures, judged.
2. Then these five, which may be built at the same time by different builders: Cargo Catch (level 1), Docking Duel (level 3), Spacewalk Fix (level 2), Mystery Sample (level 4) and the opening (level 0), once the map builder has delivered the sign in the sky. If there is one builder, take them in that order, because Cargo Catch and Docking Duel depend most on how the mouse feels and prove the models' clocks.
3. Crew Combo (level 5), which needs the Crew Board's cards from the levels before it.
4. Station Expansion Day (level 6), which reuses Crew Combo's job cards, Cargo Catch's grip and the opening's catching by hand.
5. The closing (level 8), which reads the records of every level and calls the reveal.
6. Space Station Studio (level 7).
7. The joined game with the station map and the three choices from the shared shell.
