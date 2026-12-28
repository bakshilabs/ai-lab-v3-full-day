# The joined game of Mars Mayor: notes for whoever works on it next

- **What it is made of.** `game.js` is the page, the signboards and the frame in which a part plays. `map.js` builds the city for the map again from the child's record every time the map is shown. `rewards-data.js` holds the badge, the postcard and the fact. `words.js` is made by `words.mjs` from the writer's files, so no sentence is changed there.
- **The city map.** The nine signboards stand at the centres that Round 2 of `../city/ANSWERS.md` gives, and each is joined by a line to the ring at its own place. A signboard that can be opened is yellow, and only the first one that has not been played has the turning outline. A shut signboard is plain white; it rocks when it is clicked, and Florence says what opens it. The Town Hall's clock and the light follow what the child has done.
- **The rule rack** opens when the child clicks the window of the Rule Room, which is the ring of Build Abacus 2.0.
- **A part** opens in a frame that fills the page. It tells the game when its record is kept (`end`), when the child leaves by the round map button (`map`) and when the last button is pressed (`next`). My Mars City and the closing open when a day of the final challenge has been kept.
- **A finished game** that is opened again shows the shared three choices before the map. A new game keeps the badge, the postcard and My Mars City.
- **Music** reuses the four pieces that the owner chose for Eco Town. There is none in City Crisis, and none in the odd morning of Abacus Goes Too Far.
- **Checking.** `node shot.mjs --all --both` makes a picture of the map after each part. `node play.mjs 1280x720` plays the whole game with the mouse alone, and `--back` opens and closes every part of a finished game. `--from=N --state=<run>/state-<N - 1>.json` goes on from part N after a run that stopped. The port is 9510.
- **The separate fact card is never dealt.** The fact stands on the back of the postcard, so `game.js` marks the discovery book's own card as given, as Mars Signal Crisis does. `play.mjs --back --state=<file>` opens a finished game from a real play's record.
- **The last runs.** Whole plays with no faults: `pictures/play-straight-1280x720-20261224T014045/sheet.jpg` and `pictures/play-straight-1366x768-20261224T022533/sheet.jpg`.

## Proud plan carried out (`PROUD-PLAN.md`, 24 December 2026)

Every fault of the plan has been worked through. What was done in each part, with each figure that had to change, stands under the same heading in the `NOTES.md` of that part's folder. The signboards of the city map stand in the order of their rings, and no two lines cross. The words W-E1, W-E2, W-S1, W-L1, W-C1, W-C2, W-C3, W-D1, W-Q1, W-N1 and W-N3 are in place exactly as written.

**Not done, and why.**

- "Do it again" (W-M1) has no button, because My Mars City has no redo. The two round buttons with bent arrows turn the view to the left and to the right, so neither was removed. The design agent may want another drawing for them.
- Four round buttons of My Mars City (turn left, turn right, nearer and further) have no spoken label, because no words have been written for them.
- No small enamel sign of Mayor for a Day stands on the real thing in a close scene, because the city has none there and it would be new work. The plan allows this.

**Repaired after the plan.**

- The label "Evening" in My Mars City was cut by the right edge of the picture. It now ends at the edge of its button.
- The count of toys in the final challenge missed the people and the bell, because they are staged after the page loads, so `mouse.mjs` reported a fault although they answered. Only the count was changed. `node toycheck.mjs` in that folder clicks each of them in the last picture.

**Seen in pictures and left for the design agent.**

- At 1280 by 720 the back of Noor's hair is cut by the left edge of the picture beside the clipboard and the questions. Her face is whole.
- In the play at 1366 by 768 two pictures of level 5 (`135` and `148`) were taken while the short veil between two places was up. On this slow machine a drawn picture can hold the veil longer than its 0.35 seconds. Nobody has seen it on a fast computer.

- In My Mars City, when the child's rule says that the lamps are off at night, a click on "Evening" still brings Florence's sentence that the wind and the batteries are keeping the lamps on (picture `189`). The writer's sentence for lamps off exists, and it could be used there instead.

**The plays after the plan.**

- Straight at 1280 by 720, after the last change of code, no faults: `pictures/play-straight-1280x720-20261224T124006/sheet.jpg`.
- Straight at 1366 by 768, no faults: `pictures/play-straight-1366x768-20261224T104316/sheet.jpg`.
- Back into every part from the map at 1366 by 768, no faults: `pictures/play-back-1366x768-20261224T115230/sheet.jpg`.
- The careless mouse in each of the nine parts at 1280 by 720, no faults after the count was repaired: `../levels/<part>/pictures/mouse-1280x720-20261224T1*/sheet.jpg`. The joined game has no careless route of its own.

## Round 2 carried out (`PROUD-PLAN.md`, "Round 2", 24 December 2026)

- **Repair A, the lamps in My Mars City.** Florence's sentence now follows the picture, in `levels/7-my-mars-city/level.js`. With too little power in the evening she says the sentence for that case. With the lamps off she says the sentence for lamps off, both when "Evening" is chosen and when the rule is changed in the evening. A sentence that a change has made untrue goes at once. She may say these sentences more than once now. No sentence was missing. "There is plenty of power, and everything is glowing" is not said in the evening while the lamps are off.
- **Repair B, the round buttons.** The two turning buttons show a small flat square with an arrow three quarters of the way round it. The arrow ends at the near side of the square, which moves that way when the button is pressed. All four buttons have their labels (W-R1 to W-R4). "Do it again" (W-M1) is not used.
- **Repair C, the flag in the last picture.** From the moment the sky darkens the pole stands at the rail on the left of the picture. In the last picture the flag is about 185 pixels wide at 1280 by 720 and about 197 at 1366 by 768, and it is whole, with nothing in front of it. The lamp that lit the old flag was taken away, because it shone on Noor from the new place, and the cloth has a soft light of its own instead. The change is in `levels/8-closing/scene.js`.
- **Checking.** `node evening-check.mjs` in `levels/7-my-mars-city/` proves the sentences and the labels. Its pictures are in `levels/7-my-mars-city/pictures/evening-1280x720-20261224T135520/sheet.jpg`. The last picture is in `levels/8-closing/pictures/judge-round2-1280x720-20261224T135649/` and `judge-round2-1366x768-20261224T135649/`.
- **For the writer or the design agent.** The sentence for "Evening" speaks of the wind and the batteries. A settlement that has neither a wind mast nor a battery store still has some power, so she says it there too.
- **The plays after round 2.** Straight at 1280 by 720, no faults: `pictures/play-straight-1280x720-20261224T135751/sheet.jpg`. Straight at 1366 by 768, in two halves, no faults in the game: the first run was stopped during part 5 by the time limit on the builder's own command (`pictures/play-straight-1366x768-20261224T150811`), and the play then went on from the start of part 5 with that run's saved record. The pictures of both halves are in `pictures/play-straight-1366x768-20261224T160443/sheet-whole-game.jpg`.
- **The evening sentence with the lamps on is now the writer's W-R5.** It names no source of power, so it is true of every settlement, and the point "For the writer or the design agent" above is closed. My Mars City's own play passed afterwards at 1280 by 720 with no faults: `levels/7-my-mars-city/pictures/play-1280x720-20261224T163710/sheet.jpg`. The picture is `levels/7-my-mars-city/pictures/evening-1280x720-20261224T163553/01-evening-lamps-on.jpg`.


## The chapter repair plan: the marks of instructions already seen (24 December 2026)

"Replay Mission" now clears this game's marks only (`../../mars-chapter/chapter-play/REPAIR-PLAN.md`, point 2). `runKey` of `mars-chapter/shell/attempt.js` puts the game's prefix before each mark. These calls were changed.

- `levels/shared/step.js`: `seen: AT || !key ? null : key` became `seen: AT || !key ? null : runKey('marsmayor', key)`.
- `levels/3-resident-revolt/level.js`: `seen: AT ? null : 'marsmayor.tram.told'` became `seen: AT ? null : runKey('marsmayor', 'marsmayor.tram.told')`.
- `levels/1-mayor-for-a-day/level.js`: `seen: AT ? null : 'marsmayor.sort.told'` became `seen: AT ? null : runKey('marsmayor', 'marsmayor.sort.told')`.


## Noor's skin: measured, and left as it was (24 December 2026)

The chapter repair plan (`../../mars-chapter/chapter-play/REPAIR-PLAN.md`, point 6) asks for one figure, `SKIN_LIGHT` in `city/folk.js`, that brings Noor's cheek to a lightness between 36 and 50 per cent by day and in the evening. The same square of 6 by 6 pixels under her eye was read at 1366 by 768. In the yard of Mars Signal Crisis it is `#ae6d4b`, which is 49 per cent with a hue of 20 degrees.

| `SKIN_LIGHT` | On the Town Hall steps by day | In the evening scene of the closing |
|---|---|---|
| 1 | `#cb6e39`, 51 per cent | `#864526`, 34 per cent |
| 0.95 | `#c7794d`, 54 per cent | `#7e4125`, 32 per cent |
| 0.9 | `#bf774e`, 53 per cent | `#763d23`, 30 per cent |
| 0.85 | `#ac5d32`, 44 per cent | `#6f3a21`, 28 per cent |

The hue is between 19 and 22 degrees everywhere, which passes. No figure passes the lightness in both pictures, because a figure that is dark enough by day is too dark in the evening. The plan says to stop there, so the figure stands at 1 and the look of the game has not changed. The design agent has to decide what comes next.

## Part 2 shared parts

The shared parts of Part 2 (`docs/redesign/PART-2-SHARED-PLAN.md`) were joined into Mars Mayor on 27 December 2026. Every sentence comes from the writers' files unchanged, and `mars-chapter/shell/part2-check.mjs` compares them word for word.

- **Rewards.** `game/rewards-data.js` holds the postcard, badge, stamp fact, career sentence, briefing and invitation in one object, `REWARDS`, with `DISCOVERIES` and `NAMES`. It loads nothing in 3D, because the Passport reads it. The pictures are in `game/rewards/`.
- **Opening.** The shared briefing card replaced the briefing on the instruction page. The sash still comes into the picture and the residents clap first.
- **Creative play.** My Mars City opens with the shared invitation in each visit. Its optional ideas are the residents' three postcards inside the play, so the invitation has no challenge of its own.
- **Ending.** The debrief, the questions, the reveal and the farewell go through `ending()`. The postcard's title is the name the child gave the city. The drawings of the emblems moved to `city/emblem-pics.js`, so that the badge can be drawn without 3D.
- **How the game opens.** The page waits for `playerReady`, then `howToOpen()` chooses between the title, the map, the rest of the ending, the three choices, the creative play (`?open=create`) and the question about a replay (`?open=replay`). A new player is offered "Start here" once.
- **A finished mission.** The three choices, "My Discoveries" and "Replay Mission" are the shared ones. The Future Earth Explorer badge comes by itself in the reveal of the last of the eighteen missions.
- **Whole play at 1280 by 720.** The sheet is `game/pictures/part2-straight-1280x720-20261227T163829/sheet.jpg`. It had no faults. The Future Earth Explorer badge was proved here as well, with the other seventeen missions finished on the device (`part2-play.mjs mars-mayor --only explorer`).
- **At 1366 by 768.** Only the ending, the three choices, "My Discoveries" and the start of the creative play were played, without a fault. The whole game was not played at that size.
