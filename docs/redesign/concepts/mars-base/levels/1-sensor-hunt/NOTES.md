# Sensor Hunt: notes

## How to run it

Run `export NODE_PATH=$(npm root -g)` first. Each script starts its own small server on port 9441, so only one of them runs at a time.

- `node play.mjs` plays the sample path, and then a second visit with "Skip the instructions". `--careless` plays the path with two repairs that do not help, and then a second place. `--third` plays the water hunt. `--size 1366x768` changes the size. `--short` shortens the 30-second waits.
- `node mouse.mjs --careful` and `node mouse.mjs --careless` use only the mouse.
- `node shot.mjs --all --out pictures/<new folder>` takes one picture of each `?at=` name. The names are those in the brief.

Each run writes to a new folder in `pictures/`, with its `sheet.jpg` and its `log.txt`.

## What was checked

Every run below reached the end with "No faults." and no page error. The folders are in `pictures/`.

- The sample path: `play-sample-1280x720-20261222T232939` and `play-sample-1366x768-20261223T000613`. On the two pages of instructions and on the held sentence the script waited 30 seconds, and the words did not change.
- The careless path, with repairs that do not help and then a second place: `play-careless-1280x720-20261223T022632` and `play-careless-1366x768-20261222T221055`.
- The third hunt: `play-third-1280x720-20261222T223350` and `play-third-1366x768-20261223T030220` (`play-third-1366x768-20261223T025914` is the same run cut off by a restart of the machine).
- The careful mouse: `mouse-careful-1280x720-20261223T003936` and `mouse-careful-1366x768-20261222T225118`. In the first of these the pointer also went over the toys of four rooms and clicked them, and 15 answered.
- The careless mouse: `mouse-careless-1280x720-20261223T024731`.
- One picture of every `?at=` name: `final2-1280` and `final2-1366`.
- All 42 sentences in `words.js` are in `WORDS-WRITTEN.md` letter for letter.
- `hab/model-check.mjs` printed "All 143 passed." and `hab/discoveries-check.mjs` printed "All passed."

After the careless path at 1366 by 768, the third hunt at 1280 by 720 and the careful mouse at 1366 by 768, small repairs were made: a sentence bubble waits while a slip is on the screen, a double click no longer marks words, and the third hunt no longer adds its sensor to the record's list `named`. The other runs are later than those repairs.

## The counts, from the sample path

"Next" is pressed 3 times, which is what the brief expects. There are 2 other presses that only move on, and the brief allows 5. There are 13 decisions, and the brief asks for at least 5. The longest film that is written lasts 8.4 seconds: it is the warm mug at the Bunk Room's sensor while the tester is clipped beside it. The brief asks for 8 seconds. The film of a new place for the air sensor lasts 7.2 seconds. The scripts measured longer times (up to 27 seconds) because this machine draws only one or two pictures a second. For the same reason, "first action within 30 seconds" could not be measured here. The child can act as soon as the page has loaded and "Next" has been pressed once.

## "Finished when", point by point

1. **The figures come from the model.** Every figure comes from `hab/sensor-model.js`, and `play.mjs` compares the figures in Florence's sentences with the instruments at each result.
2. **Everything in the room is seen at once.** Pictures `bunk`, `bunk-card`, `common`, `common-card`, `water` and `air` show it. There are two exceptions: the Water Room has no tester and no clip places, and the Air Room has no clip place at a window (see `QUESTIONS.md`).
3. **The tester beside the sensor.** Picture `bunk-beside`. The two figures stand next to each other and neither is covered.
4. **The recovery of the Bunk Room.** Pictures `bunk` and `named-right`: the frost, the breath and the blanket go, and the light becomes warm.
5. **The four places.** Pictures `place-vent`, `place-door`, `place-pillar` and `place-sofa`. The sensor hangs in four different places. The door differs from the vent less than the other two do, because in both of them Mei and Gerald are still not well.
6. **A drag, and a click and then a click.** `play.mjs` drags and `mouse.mjs --careful` clicks, for the tester, the test thing and the sensor's move.
7. **Florence gives no verdict before the evidence.** She says only what each instrument shows until the child has named a sensor.
8. **The third step.** Nothing goes past it. People yawn or hold a blanket, and nobody looks ill or afraid.

## What is still weak

- Emeka stands in front of the sensor for about a second while he changes it, so the child sees the new figure only when he steps away.
- In the Bunk Room, the Water Room and the Air Room Emeka is about 350 to 390 pixels tall, which is more than the brief's 280 to 320.
- After "Move it" Florence's sentence is still the last one, because there is no sentence that asks for a place (see `../../game/NEW-WORDS.md`).
- With one place tried, the result strip has an empty half.
- While the strip is out it covers the kitchen corner and part of Scoot.
- The Common Room's alarm lamp stays lit through the whole level.
- The yawn has no sound.
- The bucket is pale and is the plainest thing in the level.

## The proud test

- **Is it long enough?** Yes. The sample path has two whole hunts, and a third is offered.
- **Does it need more activities or scenes?** No. Four rooms, three kinds of test and four places for the sensor are enough for one level.
- **Am I proud of it?** Mostly. I am proud of the Bunk Room: 21 beside 9 can be understood without the words, and so can the thaw. I am less proud of the Water Room, which looks plain beside the other rooms, and of the "Move it" moment without its own sentence.
- **Am I impressed by the experience a child will have?** Yes for the first hunt and for moving the air sensor. The careless route is kind, and it still teaches the point. I have not seen the movement at full speed or heard the sound.

## For the builder of the joined game

- The level posts `{ marsBase: 'end', part: 'hunt' }` to its parent at the end, and writes the field `hunt` of the record.
- The place for a read-aloud button is kept empty: 44 pixels at the left of Florence's sentence in the band.
- `?corner=1` shows the map button.

## What was not checked

The careless mouse was not run at 1366 by 768. Movement at full speed, sound and music have not been judged, because this machine has no graphics card and no loudspeaker. No child has played it. No other browser was tried.
