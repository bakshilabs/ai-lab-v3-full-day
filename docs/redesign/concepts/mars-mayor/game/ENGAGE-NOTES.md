# The engagement round of Mars Mayor

This is what was built from `docs/redesign/engagement/BUILD-PLAN.md`, sections 2.18 and 2.19, on 1 January 2027. The shared pieces come from `docs/redesign/concepts/engage/` and were not changed. No sentence was written or changed. The points where the plan did not fit are in `QUESTIONS.md` beside this file.

## What was built

- **MM-1. Power that can be seen.** In City Crisis the windows of a neighbourhood light one after another in 0.8 seconds, with notes, when a block is set on its place. They go out in 0.4 seconds when the block is taken away. The day's result is decided when time runs, as before.
- **MM-2. Buildings arrive with joy.** In My Mars City a piece grows from 60 per cent to its full height in 0.3 seconds with a small overshoot, lands with a ring of dust and has a sound of its own kind. A piece that cannot stand where it is let go stays in the hand. The next piece can be placed while the last is still growing.
- **MM-3. Every choice runs through the city.** One light runs from the child's place towards the city before the result. It takes 1 second, and 0.5 seconds from the fourth decision of a level on.
- **MM-4. A card can be flicked into its tray.** In Mayor for a Day a card let go near a tray is drawn into it, and a card let go while it moves fast goes to the tray that its line meets. If the line meets no tray, or if the card is let go slowly between two trays, it comes back and nothing is filed. The papers in the tray hop.
- **MM-5. The lever winds the morning back.** In Abacus Goes Too Far the lever is pulled by hand. The beads of Abacus run and the lamp falls by a tenth during the pull. A short pull springs back. A plain click works as before. The wait afterwards is 0.25 seconds from the third pull on.
- **MM-6. Water comes back as water.** When a tap, the sprinklers or the fountain come back, drops and a splash come with them, and the fountain rises higher once.
- **MM-7. Abacus wakes.** In Build Abacus 2.0 the music goes silent, the rows of beads light one after another with rising notes, the eye opens, Abacus looks at the child and nods, and the music comes back full. The five runners each wave an arm.
- **MM-8. The slip stands clear.** In City Crisis the discovery slip ends before the first plate at both screen sizes.
- **MM-9. Reduced motion.** All the new work goes through the shared pieces, which have their own quiet form. The light does not run, pieces do not grow, and the runners hold one arm up without waving.
- **The closing.** The game's own chime just before the postcard is gone, so the chime of the shared reward is the only one. The chime that belongs to the questions stays.
- **Music.** The map plays low until two levels are finished, then fuller, and full from the fourth on and in the closing. Every test begins with a dip. The best result of a level lifts the music for 6 seconds. The storm in City Crisis plays thin with a pulse. The calls lie in `city/tune.js`.
- **Sounds taken away.** The lever's two old sounds, the old sound of a piece set down in My Mars City, the runners' old sound when Abacus is switched on, and the chime before the postcard.

## How it was checked

`engage.mjs` beside this file shows each item with a real mouse. `--calm` asks for less movement, `--only mm5` runs one part, `--records <file>` plays short paths of six levels and keeps what each level records, and `--old <folder>` uses an unchanged copy. The contact sheet is `pictures/engage/sheet.jpg`.

- **`engage.mjs`, normal movement:** every check of MM-1 to MM-8 and of the music passed, with no page error. In the first run one check failed, because the script put a mast on a square that was already full. It passed with a free square.
- **`engage.mjs --calm`, less movement:** every check passed. In the first run the slip at 1366 by 768 was not seen. The script now waits longer, and the check passed.
- **The unchanged copy:** the same short path was played in both copies of City Crisis, Resident Revolt, Abacus Goes Too Far (once by clicks and once by dragging the plates), Build Abacus 2.0, the Final Challenge and My Mars City. What each level keeps is the same, in normal movement and with less movement.
- **The levels' own play scripts at 1280 by 720:** Mayor for a Day, City Crisis, Resident Revolt, Abacus Goes Too Far, Build Abacus 2.0, the Final Challenge and the closing were each played to the end with no fault, and so were `mouse.mjs` and `evening-check.mjs` of My Mars City. In the first play of Mayor for a Day the script waited nine seconds for one discovery slip and missed it on the slow machine, although the discovery was kept. The script now waits 40 seconds, and the second play had no fault. One route of each level was played, not every route.
- **The whole joined game at 1280 by 720:** played from the offer of Start Here to the map of Mars in two runs with no fault. The second run carried the record of the first on (`pictures/part2-straight-1280x720-20270101T204938/sheet.jpg` up to Resident Revolt, and `pictures/part2-straight-1280x720-20270101T222855/sheet.jpg` from Abacus Goes Too Far to the end).
- **The model checks:** `city/model-check.mjs` gives 436 passed, and `city/discoveries-check.mjs` gives 74 passed.

`levels/shared/serve.mjs` and `levels/1-mayor-for-a-day/serve.mjs` take `--port=N`, so a play can use another port.

## What is not proved

- Nobody has listened to the game. That the right messages reach the music is proved, but not how the dips, the rising notes and the storm sound.
- This machine draws about one picture a second. Nobody has seen the movement at full speed, in particular the wave of windows, the flicked card, the growing buildings and the waving runners.
- The flick was made by a script at about 1,600 pixels a second. Whether it feels right in a child's hand must be tried by a person, and so must the pull of the lever.
- Mayor for a Day was not in the comparison with the unchanged copy. Its own play script checks the eight trays, the first choices and the counts against the figures from before this round.
- The shortened wait from the third pull of the lever on was not timed. The shortened light from the fourth decision on was checked in the Final Challenge.
- Only the slip was checked at 1366 by 768. Everything else was checked at 1280 by 720.

## Review repairs

These repairs were made on 2 January 2027 from `docs/redesign/engagement/review/REVIEW-D.md`. Each has a new picture in `pictures/engage/`.

- **The light in Abacus Goes Too Far (MM-3)** passes behind the plates and the bell. It shows only on the open desk between them, and it still runs from the lever to the beads of Abacus (`runTubeDom(…, { behind })` in `city/run-tube.js`).
- **The tap by the school (MM-6).** The drops start at the mouth of the tap, go out over its open side, away from the people beside and behind it, and are smaller, so that they stay below every chin. The new part `tap` of `engage.mjs` pictures it four times (`mm6-tap-a.jpg` to `mm6-tap-d.jpg`).
- **The refused piece (MM-2).** Florence says W-R6, the writer's new sentence, while the piece is still in the hand. It goes as soon as a piece is placed or put down.
- **The light in the tube (MM-3)** is twice as large in the levels where it runs through the city.
- **The figures in City Crisis (MM-1).** When a block is moved after a result, the card and the four rows of figures turn grey, and they have their colours again when time runs. `mm1-power-5-settled.jpg` shows it.
- **Windows that light up (MM-1)** are now pictured at Far Ridge, the nearest neighbourhood (`mm1-power-6-near-dark.jpg` to `mm1-power-10-near-lit.jpg`).
- **Left as they were:** the ring of dust round a building and the thin arms of the runners. The review gives no exact change for them.
- **Checks.** All parts of `engage.mjs` passed afterwards at 1280 by 720, in the normal mode and with less movement, with no faults and no page errors. Sound and smooth movement cannot be judged from pictures.
