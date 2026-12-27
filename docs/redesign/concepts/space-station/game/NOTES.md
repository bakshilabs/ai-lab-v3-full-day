# Space Station, the joined game: the builder's notes

## The files

`index.html` is the page, `game.css` its look and `game.js` the station map, the plates and the frame that a level plays in. The levels stay whole pages of their own and speak to the game by messages. `play.mjs` plays the whole game with the mouse alone, and `shot.mjs` takes pictures of the station map at every stage. The port is 9410 for the play and 9411 for the pictures.

## How it works

The game opens straight into the opening. After each level the station map is shown from outside, and the next plate has the turning outline. A plate that is not open yet is white, and Florence says what comes first. Any finished level can be played again. When all nine parts are finished, a return to the game shows the three choices.

## The proof that the station map changes from the record

`shot.mjs` draws the map from ready-made records after no level, after one level, and so on to all nine (the folders `pictures/map*`). The Garden is on the station only after Station Expansion Day, and it wears the child's colour. The whole play shows the same from a real record: Kestrel at the front, the crates on the rack, the new white panel, Swift with its wings open, the jar in the Lab window, the Garden and the Studio's rooms. Florence's first sentence on the map names the newest of these.

## Faults found by playing the joined game, and repaired

1. No level could be clicked inside the game, because the frame inherited "no pointer" from the shared kit's layer. The frame now takes the pointer.
2. The Mission Debrief's board lay under the round map button. It now begins to the right of it.
3. The level's title lay on the speech bubble at the start of Docking Duel. Bubbles now wait until the title has gone, in every level.
4. A finished game opened with the discovery book's separate fact card on top of the three choices. The fact stands on the back of the postcard in this game, so the separate card is no longer dealt.
5. In Spacewalk Fix, Bobbin's yellow ring and a part of its body hid the figure that it had measured. The figure can now be read inside the ring.
6. In Crew Combo, the words "minutes" and "Night" lay on each other when the strip ran over several orbits. They have a row of their own then.
7. In Station Expansion Day, the first day's strip was cut off at the top after a second day. It now stands to the left of the other papers.

## What the play script does that a child does not

This machine draws about one picture a second. Docking Duel and Crew Combo run on a clock, so the script loads the joined game again at half speed or slower for these two, and at full speed for all the others. The record on the device carries over each time.

## The plays

| Run | Folder in `pictures/` |
|---|---|
| The whole game, unbroken, 1280 by 720 | `play-straight-1280x720-20261223-134819` |
| The whole game, unbroken, 1366 by 768 | `play-straight-1366x768-20261223-064142` |
| Careless, from the title to the postcard | `play-careless-1280x720-20261223-103611` (its script then looked for a button that is only there with the stamp) |
| Careless, the closing again to the world map | the later `play-careless-1280x720` folder |
| A finished game: the three choices, "My Discoveries", every level opened from the map and closed by its round button, and Mystery Sample played again | the last `play-back-1280x720` folder |

Two earlier folders named `play-straight-1280x720` hold plays that stopped at a fault of the script, and they went on from the saved record in the next folder. Each folder has its own `sheet.jpg` and `log.txt`.

## Not checked

Smooth movement, sound and music have not been judged by a person. The length with a real child has not been measured.

## Proud plan carried out

This is the round of 23 December 2026. It follows `PROUD-PLAN.md`, item by item. The words are the writer's, unchanged.

| Item | What was done |
|---|---|
| 1, Spacewalk Fix, the corner repair | Done, with two differences. The close look of the corner stands at the foot of the evidence column, because at the top it hid half of Zara's helmet. When Bobbin measures the corner it stands at the plan's place for "Hold", because the new close look hid its figure at the old place. Half of Zara's face is still in shadow, and her eyes and mouth can be seen. |
| 2, Station Expansion Day, names, clock, bubbles and orbit number | Done. While Reach carries the Garden along its path, the Garden passes close under the clock's label for a moment. |
| 3, Station Expansion Day, sentences during the hose and the sleep | Done, with one difference. PP-D3 and W-E14 say that the hose takes 15 minutes, but the brief and the model allow 20 at night. Florence is never wrong, so the level always takes 15 minutes. `station/day-model.js` was not changed. |
| 4.1, Crew Combo, the band during a run | Done. |
| 4.2, the closing, the band during the debrief | Done. A click on a card does make it larger, as PP-CL1 says. |
| 4.3, the opening | Left as it was, as the plan says. |
| 5, Crew Combo, cards, Tomas and the larger run | Done with the first figure, 13.5, because nothing is cut. One difference: the orbit clock moved up to 4.2 per cent from the top, because the larger station lay behind its words. |
| 6, the Studio, the tray in two rows and the plates on the rooms | Done. With twelve rooms no plate covers a face. |
| 7, Cargo Catch, the figures on paper | Done, with one difference. The two rows of marks are in `.cc-strip` and not in `.cc-card`, which is the look panel of a clicked crate. The new paper `.cc-paper` has the plan's place and size and lies under both the figures and the marks. |
| 8, the closing, the shade | Done. It goes away before the question for the class. |
| 9.1, Spacewalk Fix, larger pictures of the tries | Done. |
| 9.2, Station Expansion Day, larger figures | Done. |
| 9.3, Station Expansion Day, the pink light in the last picture | Done and kept. The three faces measured as bright as before. The picture before is `plan-day/08-lit.jpg` and the one after is `plan-day-3/06-lit.jpg`. |
| L6-1 to L6-3, CL8-1, CL8-2 | In use. |
| L2-1 | In use as Florence's first sentence after "Mend it again". The broken bolt now goes to and fro between two corners, so that the sentence is true each time. |
| G-1 | In use. A yes removes everything that the child made in the Studio, so the sentence is true. A no keeps the station and does not ask again for the same Garden. Both were tried with the mouse. |

### Repaired on the way

1. In Station Expansion Day Florence went on saying that nobody had a job after the child had given it, when the Garden was being carried or bolted on. She now returns to the sentence about the rings.
2. In Spacewalk Fix the old bolts did not come back into the frame at "Mend it again".

### The pictures that the plan asked for

They are in the levels' `pictures/` folders. Spacewalk Fix: `plan-walk-3` (Bobbin's place for measuring was moved after it) and `play-sample-1280x720-20261223-162505`. Station Expansion Day: `plan-day` and `plan-day-3`. Crew Combo: `plan-crew`, `plan-crew-2` and `plan-crew-3`. The Studio: `plan-studio`, and the question in `garden-changed-1280x720-20261223-161136`. Cargo Catch: `plan-cargo` and `plan-cargo-2`. The closing: `plan-closing`.

### The plays

| Run at 1280 by 720 | Folder |
|---|---|
| Cargo Catch | `play-sample-1280x720-20261223-170441` |
| Spacewalk Fix | `play-sample-1280x720-20261223-162505` |
| Crew Combo | `play-sample-1280x720-20261223-164123` |
| Station Expansion Day | `play-sample-1280x720-20261223-163130` |
| The Studio | `play-sample-1280x720-20261223-165204` |
| The closing | `play-sample-1280x720-20261223-170143` |
| Spacewalk Fix, played again after the end | `play-again-1280x720-20261223-170857` |
| Station Expansion Day, played again after the end | `play-again-1280x720-20261223-171901` |
| Spacewalk Fix, played again after the end, at 1366 by 768 | `play-again-1366x768-20261223-211712` |

The other levels were not played alone at 1366 by 768. The joined game runs the same `play.mjs` of every level, and it was played at both sizes:

| The joined game | Folder in `game/pictures/` |
|---|---|
| Straight through, 1280 by 720 | `play-straight-1280x720-20261223-173009` |
| Straight through, 1366 by 768 | `play-straight-1366x768-20261223-184152` |
| Careless, 1280 by 720 | `play-careless-1280x720-20261223-200520` |

Each reached the world map with no page errors and no faults. `model-check.mjs` printed "42 passed, 0 failed" and `discoveries-check.mjs` "29 passed, 0 failed".

### Changed after the three whole plays

These came from looking at the plays' pictures, and the whole game has not been played again since.

1. The yellow ring cut the first figure on Bobbin's screen when it measured the corner. The ring there is larger and in the middle (`levels/2-spacewalk-fix/pictures/plan-walk-4`).
2. When the Garden was bolted on in the fourth orbit or later, the Mission Debrief said "the third orbit". It now uses the writer's form "in orbit {n}", taken from W-E21 (`levels/8-closing/pictures/late-orbit-1280x720-20261223-213010`). The writer has no form of W-CL6 for this case and should confirm it.
3. The Crew Board's sentence for the same case (W-B9) would have said "in orbit orbit 4". It was repaired in `station/board.js` and has not been seen in a picture.

## Round 2 carried out

This follows the section "Round 2" at the end of `PROUD-PLAN.md`.

| Item | What was done |
|---|---|
| 1, the air hose | Done. The hose at night takes the same figure as by day in `station/day-model.js`, 15 minutes, and Florence's two sentences now take their number from the same place. The words on the screen are the same as before. `model-check.mjs` printed "42 passed, 0 failed". |
| 2, the tray at the corner job | Done, in the corner job only. The first row holds "Hold", "Lamp" and "Measure", and the second holds "Pause" and the story button. At `?at=corner-clamp` the sentence has two lines at both sizes. A button that rests keeps its place, so nothing moves between the fitting and the shake. Pictures: `levels/2-spacewalk-fix/pictures/plan-walk-5` and `plan-walk-5-1366`. |
| 3, the whole play | Done at 1280 by 720, straight through to the world map with no page errors, after items 1 and 2 were in. Folder: `game/pictures/play-straight-1280x720-20261223-214327`. |
| 3, the Crew Board's sentence for the fourth orbit | The card reads "The crew bolted the Garden on in orbit 4." It is pictured in `game/pictures/crew-board-fourth-orbit-1280x720-20261223-224701`, from the record of the careless play, with the real board on the map beside it. No screen of the game opens this card: the board on the map and the one in Crew Combo open only the three columns of the teammates, and the card for the day belongs to none of them. The picture was therefore made by opening the card with the game's own board over the map. |
| R2-1, W-CL6 | The writer's form is in use, word for word. |
| R2-2, W-B9 | The written form is in use. The writer has been asked to confirm it. |

### After the play

This follows "Round 2, after the play" at the end of `PROUD-PLAN.md`.

1. **The card for the day (W-B9)** is not shown on the Crew Board. Nothing was added and nothing was deleted, and the item in `QUESTIONS.md` is marked as answered.
2. **The corner job's opening sentence** is shown in two parts, split between its own sentences. "Next" holds the first part, and the fastenings and Bobbin's three buttons come after it. Each part has two lines at both sizes. The new sample state is `?at=corner-next`.
3. **The two rows of the corner tray** are 14 pixels apart, and the buttons in a row are 8 apart. With the pointer on "Finished", its box is 5.3 pixels below the box of "Measure", and 3.3 pixels below its dark lower edge. With the pointer on "Measure", which then grows, the boxes are 8.7 pixels apart but the dark lower edge is only 0.7 pixels from "Finished".
4. **The Studio's plate, its name and its line** fade out in 0.2 seconds when the Crew Board opens on the map and come back when it closes. A click on the empty picture still closes the board, except where the plate stood, where it does nothing.

Pictures: `levels/2-spacewalk-fix/pictures/play-sample-1280x720-20261223-225611` and `play-sample-1366x768-20261223-230112`, `game/pictures/map-board-open-1280x720-20261223-225351` and `map-board-open-1366x768-20261223-225456`.

Two last changes followed on the same day. The rows of the corner tray are now 18 pixels apart: with the pointer on "Measure", its dark lower edge is 4.7 pixels clear of "Finished" at both sizes (`levels/2-spacewalk-fix/pictures/gap18-measure` and `gap18-measure-1366`). The name of Station Expansion Day fades out and does not answer while the Crew Board is open, as the Studio's plate does; its own plate stays and still answers (`game/pictures/map-board-open-1280x720-20261223-231310` and `map-board-open-1366x768-20261223-231421`).


## The chapter repair plan: the marks of instructions already seen (24 December 2026)

"Replay Mission" now clears this game's marks only (`../../mars-chapter/chapter-play/REPAIR-PLAN.md`, point 2). `runKey` of `mars-chapter/shell/attempt.js` puts the game's prefix before each mark. These calls were changed.

- `station/level.js`: `seen: `spacestation.${id}.told`` became `seen: runKey('spacestation', `spacestation.${id}.told`)`.
- `levels/1-cargo-catch/level.js`: `seen: 'spacestation.cargo.told'` became `seen: runKey('spacestation', 'spacestation.cargo.told')`.

## Part 2 shared parts

The shared parts of Part 2 (`docs/redesign/PART-2-SHARED-PLAN.md`) were joined into Space Station on 27 December 2026. Every sentence comes from the writers' files unchanged, and `mars-chapter/shell/part2-check.mjs` compares them word for word.

- **Rewards.** `game/rewards-data.js` holds the postcard, badge, stamp fact, career sentence, briefing and invitation in one object, `REWARDS`, with `DISCOVERIES` and `NAMES`. It loads nothing in 3D, because the Passport reads it. The pictures are in `game/rewards/`.
- **Opening.** The shared briefing card comes after the hatch, and the spoken page that held the briefing before has gone.
- **Creative play.** Station Studio opens with the shared invitation and its optional challenge. The studio's own idea card still holds the same sentence, because the child may open it again there.
- **Ending.** The debrief, the questions, the reveal and the farewell go through `ending()`.
- **How the game opens.** The page waits for `playerReady`, then `howToOpen()` chooses between the title, the map, the rest of the ending, the three choices, the creative play (`?open=create`) and the question about a replay (`?open=replay`). A new player is offered "Start here" once.
- **A finished mission.** The three choices, "My Discoveries" and "Replay Mission" are the shared ones. The Future Earth Explorer badge comes by itself in the reveal of the last of the eighteen missions.
- **Whole play at 1280 by 720.** The sheet is `game/pictures/part2-straight-1280x720-20261227-124757/sheet.jpg`. It had no faults.
- **At 1366 by 768.** Only the ending, the three choices, "My Discoveries" and the start of the creative play were played, without a fault. The whole game was not played at that size.
