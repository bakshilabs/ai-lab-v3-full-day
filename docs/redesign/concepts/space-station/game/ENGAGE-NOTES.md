# The engagement round of Space Station

This is what was built from `docs/redesign/engagement/BUILD-PLAN.md`, sections 2.13 and 2.19, on 1 January 2027. The shared pieces come from `docs/redesign/concepts/engage/` and were not changed. The one new sentence is W-SS-1, copied exactly from `engage/WORDS-WRITTEN.md`. No other sentence was written or changed. The points where the plan did not fit are in `QUESTIONS.md` beside this file.

## What was built

- **SS-1. The child turns the bolt.** In Spacewalk Fix the stub gets a ring once a tool is in Zara's hand. The child drags the mouse round it for three quarter-turns, with a ratchet at each, and the bolt comes out. A wrong tool slips at the first quarter with a squeak. A plain click, or five seconds without a press, lets Zara turn the tool.
- **SS-2. A perfect catch is a different event.** In Cargo Catch a catch by hand within 12.5 centimetres of the middle closes with a deep clunk, the level's clock runs at a third of its speed for a fifth of a second, and one bead of light goes round the claw. A looser catch by hand lets the crate swing for under a second. A bump and a catch by Reach are as before.
- **SS-3. The mended panels turn to the Sun.** At the end of Spacewalk Fix the row of panels turns 20 degrees in 1.5 seconds, and twelve windows light along the station. Nothing is pressed.
- **SS-4. The latches close one after another.** In Docking Duel the music goes silent at contact and the camera gives one small jolt. After 1.4 seconds twelve latches close round the port, one note each, and then comes the chord. The trainer keeps its short sound.
- **SS-5. The magnet pulls.** In Mystery Sample the magnet can be carried into the box. Grains that it can pull lean towards it as it comes near, and a sample that it cannot pull does not move at all. Close to the sample the test finishes by itself. A plain click works as before. The card is filled only at the end of the test.
- **SS-6. The Garden lights from its far end.** On Expansion Day the three windows light one after another with the music rising, and the crew's picture comes with a large chord.
- **SS-7. What is loose in the air drifts.** A click on a crew member, on Bobbin or on the knitted kestrel sends it off in the direction of the click, turning right over, and it floats back to its place. What is bolted, tethered or pressable keeps the answer that it had.
- **Music.** The map and the levels play low and far until the Garden is lit, and full from then on. The opening sounds far away until the first press. Every test that the child starts begins with a short dip, the best result of a level lifts the music for six seconds, and the reward begins with a dip. The calls lie in `station/tune.js`.
- **Sounds taken away.** The level's own latch sound at the real docking, its own sound at the lit Garden and its own tune at the reward are gone, so that nothing plays twice.
- **Repaired on the way.** In Spacewalk Fix the yellow ring that stayed in empty space after the repair is now taken away.

## How it was checked

`engage.mjs` beside this file shows each item with a real mouse. It stops the page's clock and moves it on by hand. `--calm` asks for less movement, `--only SS-4` runs one item, and `--old <folder>` uses an unchanged copy of the game. The contact sheet is `pictures/engage/sheet.jpg`.

- **`engage.mjs`, normal movement:** every check passed for SS-1 to SS-7 and for the music, with no page error. Two early runs reported a fault in SS-4. The page had passed the silence before the script stopped its clock, so the script now begins further away.
- **`engage.mjs --calm`, less movement:** every check passed for SS-1 to SS-7, with no page error.
- **Hand, click and nothing:** the bolt gives the same record by hand, by a click and with nobody pressing. The magnet gives the same card by hand and by a click, for a sample that sticks and for one that does not, and a magnet let go outside the box tests nothing.
- **The unchanged copy:** Spacewalk Fix and Mystery Sample were played whole by the same script in both versions, and the saved records are the same. In Expansion Day the two records are the same except for the orbit in which the Garden was bolted on, and whether it was then night. That depends on how fast the slow machine let the script click. Cargo Catch counts the same catches in both versions.
- **The levels' own play scripts at 1280 by 720:** Cargo Catch, Spacewalk Fix (also its careless route), Docking Duel, Mystery Sample, Crew Combo and Expansion Day were each played to the end with no page error. The first play of Spacewalk Fix stopped because the script clicked the stub after Zara had already turned it. The script now allows for that.
- **The whole joined game at 1280 by 720:** played from the title to the world map with no fault and no page error, the Studio, the three questions and the postcard included (`pictures/engage-whole/sheet.jpg`).
- **The model checks:** `station/model-check.mjs` gives 42 passed and 0 failed, and `station/discoveries-check.mjs` gives 29 passed and 0 failed.

Two small changes came after the whole play had passed the places they touch. One keeps the ring from coming back in Spacewalk Fix, and that level was played whole again afterwards. The other sets the music's level when a returning child lands straight on the station map, and it was checked by the music part of `engage.mjs`.

The play scripts have two new options. `--port=7543` sets the port, and `--old=<folder>` plays an unchanged copy.

## What is not proved

- Nobody has listened to the game. That the right messages are sent to the music is proved, but not how the dips, the notes and the chords sound.
- This machine draws about one picture a second. Nobody has seen the movement at full speed, in particular the slowed catch, the swing of a loose crate and the lean of the grains.
- Cargo Catch and Docking Duel depend on the moment of each click, so their records were compared only for the same kind of catch and for their form, and not figure by figure.
- The checks were made at 1280 by 720 only. The careless route was played in Spacewalk Fix only.

## Review repairs

These repairs follow `docs/redesign/engagement/review/REVIEW-C.md`. Each was looked at in a new picture with the glow on.

- **The bead of light at a perfect catch is about twice as large,** so that it can be told from a loose catch (`levels/1-cargo-catch/scene.js`).
- **A discovery made at the last corner waits until the row of windows has lit,** because its note lay over the windows (`levels/2-spacewalk-fix/level.js`).
- **The corner of loose blanket at the port no longer glares.** It is a mid grey, and the latches beside it can be seen (`station/machines.js`).

The review asked for no other exact change here.

`engage.mjs` was run whole again after the repairs, in normal movement and with less movement, with 0 faults and 0 page errors.
