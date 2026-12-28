# Mars Base, the joined game: notes

## How to run it

Run `export NODE_PATH=$(npm root -g)` first. Every script starts its own small server on port 9449, so only one of them runs at a time.

- `node play.mjs` plays the whole game with the mouse, from the title to "Replay Mission". `--size 1366x768` changes the size. `--from 7` begins at the seventh part with a ready-made record.
- `node field-check.mjs` changes each field of the record in turn and takes a picture of the base view before and after.
- `node toys-check.mjs` clicks every toy and every plate of the base view on its middle.
- `node quiz-check.mjs --one-sheet` runs the shared check on every form of the three questions.
- `node shot.mjs <name> ... --out pictures/<new folder>` takes single pictures.
- `PLAIN=1` before a command draws the scene without the glow, and `DRAFT=1` beside it draws it with fewer points. Both are only for proving a route. The full look of each part is in the pictures of its own folder in `../levels/`.

## What was checked

- The whole game at 1280 by 720, from the title to the three choices and "Replay Mission": no faults, `pictures/whole-1280x720-20261224T124835`, after Round 2 of the proud plan.
- The whole game at 1366 by 768, the same way: no faults, `pictures/whole-1366x768-20261224T135908`, after Round 2 of the proud plan.
- The studio, the closing, the map of Mars, the three choices and "Replay Mission" (`--from 7`): no faults, `pictures/whole-1280x720-20261224T042913`.
- Every field of the record changed in turn (`field-check.mjs`): no faults, `pictures/fields-1280x720-20261224T090752`.
- Every toy and every plate of the base view clicked on its middle (`toys-check.mjs`): no faults.

The part played inside the joined game is the same page as in its own folder, in a frame that fills the picture.

## The duties of section 11, one by one

1. **The base view is made from the record.** `base.js` builds it again each time it is shown. `field-check.mjs` changes each field, and the pictures show each mark: the stripe and the flag, the moved air sensor, the heat on the Bunk Room's wall, the line at the heater, the figure for Gerald's soil, the cards in the rack, the backup and the little habitat on the studio's table.
2. **Florence's words** on the base view come from the same record, through the closing's own `story.js`.
3. **Plates.** Only the plates of open parts are drawn, and one plate has the turning outline. `field-check.mjs` and `toys-check.mjs` prove it.
4. **The discovery glass** is the same in the base view and in every part, has no figure, and is hidden in the studio and on the question sheets. A discovery is made once only.
5. **A new game** begins with the title, and no part starts behind it. A child who comes back part-way lands on the base view. "Start a new game" keeps the studio's habitat.
6. **The whole play** is `play.mjs`, and `quiz-check.mjs` checks the questions. All of its 33 lines passed at both sizes.
7. **The three choices** come from the chapter's shared `mars-chapter/shell/finished.js`, so there is no `game/finished.js` of its own. The end of `play.mjs` proves that "Replay Mission" keeps the badge, the postcard and the habitat. `field-check.mjs` proves that nothing past a storm that has not been survived can be opened.

## What was repaired while the game was joined

- Nothing inside a part could be clicked, because the frame let the mouse through. It is clickable now.
- The plates moved away from under the mouse when they were pressed. They stay in their places now.
- The studio's plate stood outside the picture. The table, the plate and the little habitat were moved together.
- The second click of a double click can no longer press a button that has just replaced the first one.
- The slate with Gerald's figure was hidden behind the curtain. It hangs beside the shelf now.
- The things in the base view answer the mouse now.
- The shared discovery module opened its older separate fact card over the three choices when enough discoveries had been made. It does not open any more, because the fact stands on the back of the postcard (`../DIRECTION.md`, section 9).

## What is still weak

- The title's picture is mostly haze with pale stripes. It belongs to the shared `world/mars/arrive3.js`.
- Points for the design agent are in `QUESTIONS.md`.

## What was not checked

Movement at full speed, sound and music have not been judged, because this machine has no graphics card and no loudspeaker. The whole plays were drawn quickly, with fewer points and without the glow. No child has played it. No other browser was tried.

## Proud plan carried out (24 December 2026)

An independent design agent judged the joined game and wrote `PROUD-PLAN.md`. Its changes were made without any new design decision, and the sentences are the writer's (`../WORDS-WRITTEN.md`, "Proud plan, joined game"), copied letter for letter.

- **F1.** W300 stands in the Storeroom. `[S1]` stays as the recorded shared fault.
- **F2.** The base view says what is true now and names the room of the next plate (W314 to W318, W320 and, after the closing, W253). The name of the outlined plate always stands beside it, over the plate, or under it when it would lie on a face, on Scoot, on a sensor's figure or outside the picture. The flagpole and the backup show their names under the pointer. Finished plates are drawn at 80 per cent.
- **F3.** The studio has a near view and a whole view with the same angles. The near view is the resting view; the whole view is used while a piece from the book, or a placed piece that is being moved, is in the hand. The yellow rings are drawn when the camera has arrived. A fault of the first build was found and repaired on the way: under the pointer, the unseen button over a placed piece turned yellow and jumped down.
- **F4.** After the last right repair a film of three seconds (one and a half on a later storm) shows the gauges climbing back to 9 or more, the rooms' lights steadying one after another and the missing note coming back. "Pause" works in it. The sheet still gives the storm's lowest figures.
- **F5.** The debrief's lower row reads the storm and then the night, the cards are paper, only the round magnifying glass is yellow, and the band shows W312 and, with the notebook, W313.
- **F6.** The fifteen tiles have a thin edge and no light round them, one has the band, and the figures in the brain's panes are large.
- **F7.** The clock of Fault Chase stands to the right, 140 pixels clear of the slip.
- **F8.** W321 stands during the stripe and W322 during the flag, also on a visit from the flagpole.
- **F9.** Data Pipes has 17 toys in the open on its first wall: the funnels bob, the long pipes ripple and the trolley rolls. None of the new ones answers while data runs.
- **F10.** Question 1 shows the open base with the heat line and a triangle at the sensor, which travels along the line after the answer. The line's way back runs under the pipe, and not over the floor as in the opening, so that it does not cross itself.
- **F12.1.** W280 is shown while Keeper restarts.
- **Words.** W301, W305, W307 to W311 are in Sensor Hunt, Life-support Crisis and The Night Fault. W301 is seen only for the second in which the sensor glides; W21 follows it, as before, for the rest of the film.

- **A repair of the same day.** In the night's small picture on the debrief and in the notebook, the figure 7 under the glass tube was cut by the picture's edge. The tube was drawn 10 higher and a little shorter, so the whole figure is seen.

**Checked after the plan.** The whole game was played at both sizes and Life-support Crisis was played with its second storm (`../levels/5-life-support-crisis/pictures/storm-b-1280x720-20261224T121723`), and all three ended with no faults. The plays were drawn without the glow and with fewer points. The scenes that the plan changed were also taken with the full look, 26 pictures at 1280 by 720, joined in `pictures/proud-full/sheet-all.jpg`. The only words in square brackets are the shared `[S1]`.

**Not done, and why**

- **W319 is not used.** It says that something is wrong at the power sensor, and it would stand on the base view before the child has found that cause in The Night Fault. The closing's sentence about the child's own storm stands there, as before.
- **The closing's plate has no name.** It is the outlined plate after the studio, and no name for it is written (`NEW-WORDS.md`).
- **`[S1]` and the haze of the title** are in shared files that this game may not change (F1 and F11). The points 2 to 6 of F12 are only recorded in the plan.

## Round 2 carried out (24 December 2026)

This was the last round. Its four points are in `PROUD-PLAN.md`, R2.3.

- **1, the slip after "Replay Mission".** The main session put the written sentence into the shared shell. The picture and both whole plays show no square bracket.
- **2, the base view before The Night Fault.** W319b stands there. W319 is used nowhere.
- **3, the closing's plate.** It is called "Supper and looking back" (N3), by the same rule as the other plates. The name stands under the plate, clear of Mei's face. In the play at 1366 by 768 it stood over the plate and across her body, so afterwards the rule that places a name was made to look at whole people and not only at heads. All eight base views were then pictured again at both sizes (`pictures/round-2-names-1366` and `pictures/round-2-names-1280`), but the game was not played whole again after that one change of a label's place.
- **4, the studio's table.** The rover with its load and Scoot's resting place moved 1.3 to the west. **The table moved 0.62 and not 1.3**, because at 1.3 the catalogue hid it almost wholly. At 0.62 no ring touches it and about half of it is seen beside the catalogue. The gap between the catalogue and the first ring is about 55 pixels and the table is about 80 wide, so no move to the west alone can show all of it. This part of the pass condition does not hold.

The four places with the full look are in `pictures/round-2/sheet-all.jpg`. The whole game was played again at both sizes with no faults: `pictures/whole-1280x720-20261224T124835` and `pictures/whole-1366x768-20261224T135908`. These plays were drawn without the glow and with fewer points.


## The chapter repair plan: the marks of instructions already seen (24 December 2026)

"Replay Mission" now clears this game's marks only (`../../mars-chapter/chapter-play/REPAIR-PLAN.md`, point 2). `runKey` of `mars-chapter/shell/attempt.js` puts the game's prefix before each mark. These calls were changed.

- `levels/kit/kit.js`: `seen: `marsbase.${o.part}.${key}`` became `seen: runKey('marsbase', `marsbase.${o.part}.${key}`)`.
- `levels/1-sensor-hunt/level.js`: `seen: 'marsbase.hunt.told'` became `seen: runKey('marsbase', 'marsbase.hunt.told')`.


## The ringed rooms of Life-support Crisis always answer (24 December 2026)

The chapter repair plan (`../../mars-chapter/chapter-play/REPAIR-PLAN.md`, point 7) reports one click on the Water room that did nothing. **The cause was not found.** The new route `--route=room-clicks` of `levels/5-life-support-crisis/play.mjs` clicks the Heat room and the Water room 0, 100, 300, 600 and 1,200 milliseconds after the view of the base has come back, and once more at 0. Before the repair every one of the 24 clicks at the two sizes opened its room, with the level free, the step `base` and the ring under the pointer. The runs begin from the level's own `?at=air-repaired` and `?at=heat-repaired`, in which the storm's clock stands still.

The repairs that the plan asks for in that case are in `level.js`. The rings of the rooms show only when the picture of the base has been drawn and the level is free. A press on a ringed room that opened nothing is remembered and acted on once, as soon as the level is free, within two seconds. After the repair all 24 clicks opened their rooms, and the level's straight play passed at 1366 by 768. The logs are `../../mars-chapter/chapter-play/pictures/repairs/room-clicks-before-*.log` and `room-clicks-after-*.log`.

## Part 2 shared parts

The shared parts of Part 2 (`docs/redesign/PART-2-SHARED-PLAN.md`) were joined into Mars Base on 27 December 2026. Every sentence comes from the writers' files unchanged, and `mars-chapter/shell/part2-check.mjs` compares them word for word.

- **Rewards.** `game/rewards-data.js` holds the postcard, badge, stamp fact, career sentence, briefing and invitation in one object, `REWARDS`, with `DISCOVERIES` and `NAMES`. It loads nothing in 3D, because the Passport reads it. The pictures are in `game/rewards/`.
- **Opening.** The shared briefing card replaced the game's own page, and the sentence about the keeper follows it.
- **Creative play.** Mars Base Studio opens with the shared invitation and its optional challenge, and one spoken page follows.
- **Ending.** The debrief, the questions, the reveal and the farewell go through `ending()`. The list of the ground's stripes moved to `hab/stripes.js`, so that the badge can be drawn without 3D.
- **How the game opens.** The page waits for `playerReady`, then `howToOpen()` chooses between the title, the map, the rest of the ending, the three choices, the creative play (`?open=create`) and the question about a replay (`?open=replay`). A new player is offered "Start here" once.
- **A finished mission.** The three choices, "My Discoveries" and "Replay Mission" are the shared ones. The Future Earth Explorer badge comes by itself in the reveal of the last of the eighteen missions.
- **Whole play at 1280 by 720.** The sheet is `game/pictures/part2-whole-1280x720-20261227T141934/sheet.jpg`. It had no faults.
- **At 1366 by 768.** Only the ending, the three choices, "My Discoveries" and the start of the creative play were played, without a fault. The whole game was not played at that size.
