# Engine Fire: the builder's notes

The builder of Engine Fire wrote these notes on 15 December 2026, after the level's first build and three rounds of pictures. The level was played with the mouse by `play.mjs` along the brief's three paths (the sample path at 1280 by 720 with 30-second waits on every page and held place, the `--again` path, and the `--showme` path at 1366 by 768), and every `?at=` name was opened alone at both sizes. All runs finished with no page errors.

## How to see it

- The level alone: `index.html` in this folder. `?at=` opens any of the brief's sixteen places, `?speed=` plays faster, `?record=none` keeps nothing on the device, and `?next=` gives the words of the last button.
- The play script: `node play.mjs` (sample path), `node play.mjs --again`, `node play.mjs --showme`, `node play.mjs --ats`, each with `--size 1366x768` if wanted. Each run writes a new folder under `pictures/` with a contact sheet, `sheet.jpg`, and a `log.txt`.
- The last contact sheet of the whole sample path: `pictures/play-sample-1280x720-20261215-015426/sheet.jpg`.

## The four questions

**Is the level long enough?** On the sample path, at a child's pace, it takes about five to six minutes: four pages, two firings of 15 real seconds each, two looks closer, a clean burn and two held results. A child who keeps the lever at Full sees the cut-out, the copper pipe and a third burn, and "Fire both tests again" adds about three more minutes. That seems right for the first of six levels, but it is at the short end.

**Does it need more activities or scenes?** Two scenes the brief describes are weaker than they should be. Gus's walks to the stand cannot be seen, because the console hides the ground at the stand from the bunker's camera; he leaves by the door and comes back. And the clean burn, which the brief calls the spectacle of the level, is a bright but thin plume behind the stand's frame with a roll of steam to the right; it does not yet feel like the high point. No new activity is needed; these two scenes need a camera or a platform decision (QUESTIONS.md, Engine Fire question 11) and a stronger plume.

**Am I proud of it?** Partly. The thinking of the level works well: the six gauges can be read (figures about 20 pixels tall, the hatched usual band, the triangle beside a reading that is out), Low really is a safe place to think, the evidence comes from real clicks on real things, the wire of Heat 2 visibly jumps, and Florence's words, the gauges and the pinned strips agree on every path because every figure comes from the engine model. I am not proud of the two scenes above.

**Am I impressed by the experience?** Not yet fully. The decision at each warning is clear and fair, and the outline never gives advice at a warning. But the picture is busy while looking closer (eight yellow rings at once), and the moment of success lacks the size the brief asks for.

## What is still wrong

1. Gus cannot be seen at the stand when he walks out with his torch or his spanner (QUESTIONS.md, Engine Fire question 11).
2. The clean burn is not yet a spectacle: the plume is thin and partly behind the stand's frame, and the steam goes to the right (the base's QUESTIONS.md question 5).
3. While looking closer, eight yellow rings show at once (six gauges, the heat picture, the junction box and Gus); the ring round Gus is partly off the right edge of the picture.
4. "Pause" stands just after Florence's words, not at the far left of the band (QUESTIONS.md, Engine Fire question 12), and it has no word for carrying on yet (game/NEW-WORDS.md).
5. The sounds were not heard: the pictures cannot show them. The level asks the base for "ding" and "tune", which the base does not have; those two are silent.
6. The discovery slip opens at the top left, over the place where the pinned strips were; the strips were moved down to stay clear of it.
7. On the sample path the first action comes after the 30-second wait on the first page, so the count "first action" reads about 32 seconds; without the deliberate wait it is about 1 to 5 seconds.

## Changes made to the shared base

Each is small and marked in the file with the builder's name.

- `base/engine-model.js`: Heat 1 reads 66, not 64, to match the brief's sentences. `base/model-check.mjs` still passes (35 of 35).
- `base/machines.js`: the gauge has a new option, `fig: 'big'`, which makes the face taller so that the figure sits below the bezel at about 20 pixels and is not cut off. Gauges without the option are unchanged.
- `base/rooms.js`: the bunker's six gauges use `fig: 'big'`.
- `base/discoveries.js`: the three Engine Fire discoveries (`engine.inspect`, `engine.test`, `engine.safe`) are filled in with their reasons and the writer's sentences W103 to W105.
- `base/record.js`: the field `engine` has the brief's shape and ready-made value.
- `base/evidence.js`: the Engine Fire card reads `last.aLooked` and `last.bFixedBeforeCrack` from the record's new shape.
- `base/base-sound.js`: new sounds for the brief (chime, ratchet, bzzt, thunk, Tick's notes, the bell buoy) and `loop()` for continuing sounds (the engine, the sea, the hum of the glass).
