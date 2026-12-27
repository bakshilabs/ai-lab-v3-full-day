# Mars Landing, the joined game: notes

This folder joins the opening, the seven parts and the closing round the Landing Chart. The game's id is `mland` and its finished list is kept in `marslanding.game.v1`.

## The files

- `index.html`, `game.css` and `game.js` are the frame: the ride from the map of Mars, the parts, the chart between them, the round map button and the small buttons.
- `chart.js` draws the Landing Chart from the record, with a mark for every try, failed ones too.
- `sample.js` holds ready-made records for pictures.
- `words.js` is made by `make-words.mjs` from `../WORDS-WRITTEN.md`. `node make-words.mjs --check` says whether it still agrees with the written file.
- `shot.mjs` takes pictures of the chart after any part, for either landing place (`node shot.mjs 0 1 "9&aim=A&failed" --out=<name> --size=1366x768`).
- `play.mjs` plays the whole joined game with the mouse, using each part's own play script. With no flag it is the straight route. `--careless` fails and tries again, `--back` goes back into finished parts from the chart. `--from=N --state=<run>/state-<N-1>.json` starts at a later part, and `--to=N` stops at an earlier one.

## What is kept

- The core of the game is finished at the end of Touchdown. The closing can then be reached without the Mars Expedition Studio.
- "Replay Mission" and "Start a new game" leave `marslanding.creative.v1` and `marslanding.rewards.v1` as they are.
- The first result of each part is written once and is never replaced.

## What is not settled

`QUESTIONS.md` holds what the builder had to choose, and `NEW-WORDS.md` the sentences that are missing or borrowed from another game.

**The whole plays before the proud plan (23 December 2026).** Straight through at 1280 by 720 in `pictures/play-straight-1280x720-20261223-170025/`, and at 1366 by 768 in `pictures/play-straight-1366x768-20261223-142511/`. The careless route at 1366 by 768 is in two folders, because the script of the Studio did not leave the part in the first one: `pictures/play-careless-1366x768-20261223-194444/` and `pictures/play-careless-1366x768-20261223-215835/`. Every part opened from the chart and closed again is in `pictures/play-back-1280x720-20261223-215148/`.

## Round 1 carried out

1. **Is it long enough?** Yes. Nothing was added or taken away for length.
2. **Does it need more activities or scenes?** No. The two scenes that no picture had proved are now proved: Zara on the ladder, and Mars filling the picture at the end of the ride.
3. **Is the builder proud of it?** Yes, with the open points below. The crew now stand on the ground with their feet and boot prints in view, the child's flag is clear, every face is clear in its helmet, and the nine things of the Studio can be photographed. This is the builder's own answer and not the judgment.
4. **Is the builder impressed by the experience?** Yes for the landing, the flag and the last minute, as far as pictures show it. Movement, pace and sound have not been judged by anybody.

## Proud plan carried out

"Done" means that the change is built and its picture was looked at. Picture folders are under `../levels/<part>/pictures/` unless the line says otherwise. The whole plays are in `pictures/play-straight-1280x720-20261224-004522/`, `pictures/play-straight-1366x768-20261224-013647/` and, for the careless route, in the folder named in the last line of this section.

- **F1, the map of Mars:** nothing was changed here. Another builder has repaired it: the last picture of the whole play shows written words and no square brackets.
- **F2, the crew's feet:** done. The second camera aims at 1.15. The 24 pictures are in `6-touchdown/pictures/plan-six-sample-1280x720-20261223-225109/` and `plan-six-sample-1366x768-20261223-230102/`. Different from the plan's figures: the two result cards stand 2 per cent higher, because at 4 per cent their rows touched Tomas's helmet. The row under the left card comes close to the flag's cloth when the flag stands at the foot of the ladder. It was left, because the plan says that there is no further change.
- **F3, the flag:** done. The pole is 1.35 times and the cloth 1.2 times as large, and Tomas stands behind the pole.
- **F4, the helmets:** done in `../basin/folk.js`. The six close pictures are in `6-touchdown/pictures/plan-helmets-fx-sample-1280x720-20261223-230850/`. One change that the plan does not name: the clear glass went from 10 to 3 per cent white, because with the lighting effects on, 10 per cent made the faces grey. Dust Storm, Final Descent, Touchdown, the Studio and the closing were looked at in the whole play.
- **F5, the Studio:** done. The nine things are in `7-expedition-studio/pictures/plan-things-sample-1280x720-20261223-231351/`. The sentence about the skyline is said only while its thing can be seen. At a speed of 9, the drive from the start to the mast takes 15.1 seconds. The nearest neighbour is 38.2 seconds from Glitter Bank and from Table Rock, 40.5 from High Step, 39.2 from the crater, 26.7 from Old Dusty and from the Bouncer, 31.0 from the mast and from the dust devil, and 40.0 from the marble field. All are inside the plan's limits, so the speed was not raised. The way finder no longer lets a wheel cut the corner of the mast; 500 random drives then passed. The dust devil wanders, so it had left the camera frame in its own picture.
- **F6, the locker:** done, `0-opening/pictures/plan-colour-sample-1280x720-20261223-225833/` and `plan-colour-sample-1366x768-20261223-231020/`. Petrel can be seen whole while the colour is chosen. Noor stands behind the locker and is covered below the waist, and Tomas is partly covered on one side.
- **F7.1, the ladder:** done, `6-touchdown/pictures/plan-ladder-1280x720-20261223-223425/`. On the last rung Zara is partly behind Petrel's front leg.
- **F7.2, the ride:** no change was needed. `0-opening/pictures/plan-ride-sample-1280x720-20261223-224322/` shows Mars at about 85 per cent of the picture's height at 10 seconds and more than the full height at 11.
- **F8, F9 and F10, the closing:** done, `8-closing/pictures/plan-1280x720/` and `plan-1366x768/`. Different from the plan: the strip under a question sheet shows only sky, with no far ground.
- **F11, Final Descent's result:** done, `5-final-descent/pictures/plan2/`. The number of the third gate was moved below the track, because it lay on the number of the second.
- **F12, Sensor Fusion:** done, `3-sensor-fusion/pictures/plan1/` and `plan2/`. The crew point at the warning triangle and not at the fooled instrument, because pointing at the instrument would give the answer away.
- **F13, Dust Storm:** done, `4-dust-storm/pictures/plan2/`. On the bar at the top, the white marker is Petrel's height, from 6,000 metres on the left to 1,000 on the right, and the plum marker is the height at which the dust reaches the first place. The bar was moved down a little, so that the wing does not touch the height figure. Flag 2 stands close to Beady's figure because it was cut at the edge of the screen when it stood farther out.
- **F14, the mark of a failed try:** done. The shell's white cross is used, and a dark one on light cards.
- **F15, the small things:** done. The shine that crosses a waiting button for a moment belongs to the shared buttons and was not changed.
- **D1, the hatch lamp:** not done, because the plan's condition cannot be met. With the lamp at 11.7 the ground fell from 61 to 48 in lightness, but the faces fell by 8 to 11 points, and a light for the faces lit Tomas alone. The lamp was put back. The lit ground measures 61 where the plan asked for 58. Pictures: `8-closing/pictures/plan-face-sample-1280x720-20261223-224726/`.
- **D3, the music:** done and never heard. "Summer Sunday" plays in Sensor Fusion and quietly in Dust Storm, where it fades over three seconds when the dust reaches the first place.
- **D4, a closed name on the chart:** done. A click makes Florence say W-chart.11 (`pictures/plan-shut/`).
- **D6, D7 and D13, the sentences:** done. W1.28, W1.29, W1.30, the four forms of W2.32 and W8.19 are used as written. A debrief card does open large when it is clicked, so W8.19 is true.
- **D8 and D9:** checked in the code. W3.6 speaks of what holds while the instruments agree, and W4.10 follows the lever as it stands after the climb.
- **The colour check:** passed on every picture of the changed screens. In the whole plays it stops only at the chart, the map of Mars, a shutter button while it is pressed and the reveal of the badge, where yellow belongs to things that can be clicked or to the stamp.

**Seen and left as it was**

- In Terrain Trainer's play the checker once reported a slip over the large shelf as the shelf came forward. The picture taken at that moment shows no slip, and the careless play passed.
- In Touchdown "Rise and wait" says 4 per cent on its button and the result says that 8 were used, because the rise and the set-down after it are counted together.
- In the Studio "Your photograph is in the album." stays in the band until the next thing is reached or a sentence about the skyline is said. It is true, but it can stay for a long drive.
- In the whole plays Dawdle did not reach High Step in the 90 seconds that the script allows on this slow machine. The Studio's own play reaches it.

**What only a person can judge:** the weight and pace of the ride, the ladder and the landing; whether driving in the Studio is pleasant; the music, its fade and every sound; and whether the glass of the helmets catches the light well on a fast computer.

**The careless route after the plan:** `pictures/play-careless-1366x768-20261224-023136/`, 199 pictures and no fault.

## Round 2 carried out

The last round (24 December 2026). No sentence was added and no whole play was made. The pictures are under `../levels/`.

- **Fault 1, the fuel under the three Touchdown buttons:** the whole amounts (8, 16 and 17) were built and then taken out again. "Round 2, after the build" below replaces them.
- **Fault 2, "Your photograph is in the album.":** done. It gives way to W7.1 at the next click on the ground or six seconds after the photograph (`7-expedition-studio/pictures/round2b-frame-1280x720-20261224-034312/`, first picture). If a sentence about the skyline has taken its place, W7.1 comes back after that one.
- **Fault 3, the last rung and the first boot:** tried in two pictures and left as built. With the camera's eye 2.0 to the left, the farthest that the plan allows, Zara's helmet is clear but her legs and feet are still behind Petrel's leg (`6-touchdown/pictures/round2-test-sample-1280x720-20261224-033951/`). A measurement showed more of her hidden at 1.0 and 1.5. The five ladder pictures were not made again, because the scene is unchanged.
- **Fault 4, the dust devil:** done. It turns on the spot while the camera frame is open and wanders again when the frame closes. `node play.mjs --frame` in the Studio's folder asks for its picture 0.4 seconds after the frame opens, and checks eight seconds later that it has not moved (second and third pictures of the same folder).
- **The play script's allowance for Dawdle in the joined game:** raised from 90 to 150 seconds. It has not been tried in the joined game.
- The Studio's own play passed afterwards with no fault (`7-expedition-studio/pictures/round2-sample-1280x720-20261224-034445/`), and the colour check passed on all the new game pictures.

## Round 2, after the build, carried out

- The buttons in Touchdown show what the first move burns: 4 for "Rise and wait", 4 for "Set down now" and 6 for "Move aside now". The figures do not depend on the hidden ground, and they are the same on the practice touchdown.
- The result card shows the parts in the order they happened: 4 + 4, 4 + 8 + 4, 4, or 6 + 3 + 4 + 4. The longest line does not fit beside the fuel left, so the fuel left stands on a second line in every case. Nothing was made smaller.
- The new W6.17, W6.6 and the last four forms of W6.14 are copied unchanged from `../WORDS-WRITTEN.md`. `../levels/shared/words-tool.mjs` now understands a heading that says "(changed)"; the words of every other part came out the same as before.
- The sheet with the choice and the result of all four cases is `../levels/6-touchdown/pictures/round2-parts-sample-1280x720-20261224-035532/sheet.jpg`. The case over clear ground was played as a real practice touchdown. All four pass conditions hold: the buttons say 4, 4 and 6, the first part equals the button's figure, the parts add up to Florence's sentence, and nothing is cut off. "Rise and wait" and "Move aside now" over clear ground were checked by script without a picture.


## The chapter repair plan: the marks of instructions already seen (24 December 2026)

"Replay Mission" now clears this game's marks only (`../../mars-chapter/chapter-play/REPAIR-PLAN.md`, point 2). `runKey` of `mars-chapter/shell/attempt.js` puts the game's prefix before each mark. These calls were changed.

- `levels/4-dust-storm/level.js`: `seen: 'marslanding.storm.told'` became `seen: runKey('marslanding', 'marslanding.storm.told')`.
- `levels/3-sensor-fusion/level.js`: `seen: 'marslanding.fusion.told'` became `seen: runKey('marslanding', 'marslanding.fusion.told')`.
- `levels/2-landing-zone-scout/level.js`: `seen: 'marslanding.scout.told'` became `seen: runKey('marslanding', 'marslanding.scout.told')`.
- `levels/5-final-descent/level.js`: `seen: 'marslanding.descent.told'` became `seen: runKey('marslanding', 'marslanding.descent.told')`.
- `levels/1-terrain-trainer/level.js`: `seen: 'marslanding.trainer.told'` became `seen: runKey('marslanding', 'marslanding.trainer.told')`.

## Part 2 shared parts

The shared parts of Part 2 (`docs/redesign/PART-2-SHARED-PLAN.md`) were joined into Mars Landing on 27 December 2026. Every sentence comes from the writers' files unchanged, and `mars-chapter/shell/part2-check.mjs` compares them word for word.

- **Rewards.** `game/rewards-data.js` holds the postcard, badge, stamp fact, career sentence, briefing and invitation in one object, `REWARDS`, with `DISCOVERIES` and `NAMES`. It loads nothing in 3D, because the Passport reads it. The pictures are in `game/rewards/`.
- **Opening.** The shared briefing card replaced the two spoken pages of the briefing. Its text is W0.3, whose two parts stand together.
- **Creative play.** Expedition Studio opens with the shared invitation and its optional challenge.
- **Ending.** The debrief, the questions, the reveal and the farewell go through `ending()`. `levels/8-closing/rewards-data.js` now only passes on `game/rewards-data.js`.
- **How the game opens.** The page waits for `playerReady`, then `howToOpen()` chooses between the title, the map, the rest of the ending, the three choices, the creative play (`?open=create`) and the question about a replay (`?open=replay`). A new player is offered "Start here" once.
- **A finished mission.** The three choices, "My Discoveries" and "Replay Mission" are the shared ones. The Future Earth Explorer badge comes by itself in the reveal of the last of the eighteen missions.
- **Whole play at 1280 by 720.** The sheet is `game/pictures/part2-straight-1280x720-20261227-132751/sheet.jpg`. It had one report, in Dust Storm: a discovery slip was passing over the large weather picture as it left. The picture taken at that moment shows the slip clear of it, and this work did not change that level.
- **At 1366 by 768.** Only the ending, the three choices, "My Discoveries" and the start of the creative play were played, without a fault. The whole game was not played at that size.
