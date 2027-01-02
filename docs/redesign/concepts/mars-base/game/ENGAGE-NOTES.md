# The engagement round of Mars Base

This is what was built from `docs/redesign/engagement/BUILD-PLAN.md`, sections 2.15 and 2.19, on 1 January 2027. The shared pieces come from `docs/redesign/concepts/engage/` and were not changed. No sentence was written or changed. The points where the plan did not fit are 8 to 14 in `QUESTIONS.md` beside this file.

## What was built

- **MB-1. What is in the hand has weight and lands.** In Sensor Hunt the tester, the things and the lifted sensor, in Wrong Brain the cards, and in the studio the rooms follow the pointer a little behind it and lean towards every place that could take them. They land with a small squash and the level's own sound. The place is still found from the pointer, as before (`levels/kit/hand.js`).
- **MB-2. The mended signal travels.** When a stage is mended in Fault Chase or in the storm, a bead in the system's colour runs along the line to the machine at the end in a second and a half, with one note at each stage that it passes. Nothing waits for it.
- **MB-3. The stamp falls with weight.** A new stamp in Fault Chase rises 20 pixels and comes down in a tenth of a second. The stamp's sound is heard at the landing, and the other tiles hop by 2 pixels.
- **MB-4. The brush answers the hand.** Each stroke on the sensor's glass throws a little dust ahead of it and rustles, higher when the stroke is quicker. A small chord plays when the glass is clean.
- **MB-5. Quiet after the storm.** When the third system is mended the storm's hiss falls to nothing in a second and a half, the base holds its breath for one second, and the rooms light one after another from the room that was mended last. The results come after four seconds, or at the child's first press.
- **MB-6. The storm gets louder, and each repair quietens it.** The loudness is 0.35, 0.5 and 0.65 in the three thirds of the clock, less 0.15 for every mended system. A room whose system is not mended trembles by one or two pixels and stands still once it is mended.
- **MB-7. A room lands on its pad.** In the studio a room falls the last half metre, a ring of dust goes round its foot, and its windows light 0.3 seconds later. The next room can be picked up at once.
- **MB-8. Less movement.** All of this follows the shared pieces: no bead, no hop, no tremble and no lean, and the same sounds and results.
- **Music.** The game sets how full the piece is: far away until the first press of the opening, low with up to one finished level, full from two and with the bells from four. The levels ask for the mood `low`, the storm for `thin` with the pulse, each test begins with a short dip, the best result of a level lifts the music for six seconds, and the reward begins with a dip (`hab/tune.js`). The game still plays no piece inside the six levels, so the moods cannot be heard there yet (point 8 in `QUESTIONS.md`).
- **Sounds taken away, so that nothing plays twice.** They are the level's stamp sound at the press in Fault Chase, the chime at the clean glass and the random brush sound during strokes in The Night Fault, and the second chime and the counting sounds in the recovery of Life-support Crisis.

## How it was checked

`engage.mjs` beside this file shows each item with a real mouse. It stops the page's clock and moves it on by hand. `--calm` asks for less movement, `--only MB-4` runs one item, and `--old <folder>` uses an unchanged copy of the game. The contact sheet is `pictures/engage/sheet.jpg`.

- **`engage.mjs`, normal movement:** every check passed for MB-1 to MB-7 and for the music, with no page error at the end. Earlier runs found three real faults, which were repaired: the wave after the storm stopped the page, the reward in the closing stopped the page, and the stamp rose behind the open panel.
- **`engage.mjs --calm`, less movement:** every check passed for MB-1 to MB-7, with no page error.
- **Hand, click and nothing:** the tester, the card, the stamp, the brush and the three rooms give the same place, the same sentence and the same record by hand and by a click. Nothing changes when nobody presses. After the storm, waiting and pressing give the same record.
- **The unchanged copy:** the same script gave the same records there for MB-1 and for MB-3 to MB-7. One whole storm was played with the same second for each press, and it ended in the same second with the same repairs and the same lowest figures. From the last repair to the results it took 3 seconds there and takes 4 now, as the plan asks. In MB-2 the storm runs on the machine's own time, so its second differs a little from run to run. "Pause" holds the clock.
- **The music:** the script read stage 0 before anything was pressed, 1 with no level or one level finished, 2 with two and 3 with four, and the piece was playing in the base view. Inside a level the mood was `low` and no piece was playing.
- **The levels' own play scripts at 1280 by 720:** all nine were played to the end with no fault and no page error.
- **The whole joined game at 1280 by 720:** played in two runs with no fault of the game. The first went from the title to the end of Fault Chase and was stopped by its own limit of two hours. The second began at Life-support Crisis with the ready-made record and went to the map of Mars, the finished mission's choices and "Replay Mission" (`pictures/part2-whole-1280x720-20270101T224841/sheet.jpg`).
- **The model checks:** `hab/model-check.mjs` gives 148 passed, and `hab/discoveries-check.mjs` passed.

The plays were drawn in the quick way, without the glow (`PLAIN=1 DRAFT=1`), because the machine was busy. The pictures of `engage.mjs` have the full look. The play scripts have two new settings: `MB_PORT=7561` sets the port, and `MB_OLD=<folder>` plays an unchanged copy.

## What is not proved

- Nobody has listened to the game. That the right messages and figures are sent is proved, but not how the storm's loudness, the notes, the rustle, the chords and the silence sound.
- Nobody has seen the movement at full speed, in particular the lean of a card or a tester in the hand, the tremble of the rooms, the hop of the tiles and the fall of a room.
- The dust on the glass was set to the moment of each picture by the script, because its grains move by the browser's own time.
- The bead was pictured for the first case of Fault Chase and for the air's line in the storm. The other lines, the second case and the heat's and the water's rooms, were only passed in the plays.
- The record of the whole game was not compared with a whole game of the unchanged copy. Each item's record was.
- The play scripts were run on their usual route. The careless routes were not run again.

## Review repairs

These repairs were made on 2 January 2027 from `docs/redesign/engagement/review/REVIEW-D.md`. Each has a new picture in `pictures/engage/`.

- **Nobody walks into a room (MB-7).** In the studio a person now looks for a free way round the rooms, by the strip in front of the habitat, and waits where they are when there is none. The new part `WALK` of `engage.mjs` follows every person while a room lands in their way.
- **Emeka's bubble (MB-2).** In Fault Chase it stands in the dark panel above the five tiles, so the tiles and the line between them are clear while the light runs.
- **The light in the storm (MB-2).** The bead is half as large again and has a near-white middle.
- **Left as they were:** the ring of dust round a placed room and its windows, because the review gives no exact change, and the trembling, which cannot be judged from pictures. The music in the levels was not changed.
- **Checks.** All parts of `engage.mjs` passed afterwards at 1280 by 720, in the normal mode and with less movement, with no faults and no page errors. Sound and smooth movement cannot be judged from pictures.
