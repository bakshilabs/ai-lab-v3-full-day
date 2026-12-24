# Sensor Hunt: notes

## How to run it

Run `export NODE_PATH=$(npm root -g)` first. Each script starts its own small server on port 9441, so only one of them runs at a time.

- `node play.mjs` plays the sample path, and then a second visit with "Skip the instructions". `--careless` plays the path with two repairs that do not help, and then a second place. `--third` plays the water hunt. `--size 1366x768` changes the size. `--short` shortens the 30-second waits.
- `node mouse.mjs --careful` and `node mouse.mjs --careless` use only the mouse.
- `node shot.mjs --all --out pictures/<new folder>` takes one picture of each `?at=` name. The names are those in the brief.

Each run writes to a new folder in `pictures/`, with its `sheet.jpg` and its `log.txt`.
- `PLAIN=1` before a command draws the scene without the glow, and `DRAFT=1` beside it draws it with fewer points. Both are only for proving a route.

## What was checked

These are the runs after the changes of `ANSWERS.md`. Each of them reached the end with "No faults." and no page error. The folders are in `pictures/`.

- `node play.mjs --short`, the full look: `play-sample-1280x720-20261223T040852`
- `node play.mjs --careless --short`, drawn quickly, with fewer points: `play-careless-1280x720-20261223T230854`
- `node play.mjs --third --short`, drawn quickly, with fewer points: `play-third-1280x720-20261223T232420`
- `node mouse.mjs --careful`, drawn quickly, with fewer points: `mouse-careful-1280x720-20261223T233559`
- `node mouse.mjs --careless`, drawn quickly, with fewer points: `mouse-careless-1280x720-20261223T235347`
- `node play.mjs --careless --size 1366x768 --short`, drawn quickly, with fewer points: `play-careless-1366x768-20261224T000407`
- `node play.mjs --third --size 1366x768 --short`, drawn quickly, with fewer points: `play-third-1366x768-20261224T001926`
- `node mouse.mjs --careful --size 1366x768`, drawn quickly, with fewer points: `mouse-careful-1366x768-20261224T003100`
- `node mouse.mjs --careless --size 1366x768`, drawn quickly, with fewer points: `mouse-careless-1366x768-20261224T004543`

- All 58 sentences in `words.js` are in `WORDS-WRITTEN.md` letter for letter.
- `hab/model-check.mjs` printed "All 148 passed." and `hab/discoveries-check.mjs` printed "All passed."
- The older runs in `pictures/` belong to the first build.

The sample path was also played at 1366 by 768 inside the joined game, drawn quickly. Its pictures are together in `pictures/in-the-joined-game-1366x768-20261224T054535/sheet.jpg`.

## The counts, from the sample path

"Next" is pressed 4 times. 2 other presses only move on. There are 13 decisions and 4 tests. The times could not be measured fairly, because this machine draws only one or two pictures a second.

## "Finished when", point by point

1. **The figures come from the model.** Every figure comes from `hab/sensor-model.js`, and `play.mjs` compares the figures in Florence's sentences with the instruments at each result.
2. **Everything in the room is seen at once.** Pictures of the four rooms show it. There are two exceptions, which the answers accept: the Water Room has no tester and no clip places, and the Air Room has no clip place at a window.
3. **The tester beside the sensor.** Picture `bunk-beside`. The two figures stand next to each other and neither is covered.
4. **The recovery of the Bunk Room.** Pictures `bunk` and `named-right`: the frost, the breath and the blanket go, and the light becomes warm.
5. **The four places.** Pictures `place-vent`, `place-door`, `place-pillar` and `place-sofa`. The sensor hangs in four different places. The door differs from the vent less than the other two do, because in both of them Mei and Gerald are still not well.
6. **A drag, and a click and then a click.** `play.mjs` drags and `mouse.mjs --careful` clicks, for the tester, the test thing and the sensor's move.
7. **Florence gives no verdict before the evidence.** She says only what each instrument shows until the child has named a sensor.
8. **The third step.** Nothing goes past it. People yawn or hold a blanket, and nobody looks ill or afraid.

## What is still weak

- In the Bunk Room Emeka stands in front of the right bunk while he fits the sensor.
- In the Bunk Room, the Water Room and the Air Room people are 350 to 390 pixels tall. The answers accept this.
- The gauge does not grow when it drops (`QUESTIONS.md`, point 1).
- The Water Room is still the plainest of the four rooms.

## The proud test

- **Is it long enough?** Yes. There are two whole hunts, and a third is offered.
- **Does it need more activities or scenes?** No.
- **Am I proud of it?** Yes, more than of the first build. The right sensor can no longer be named by luck, because the button comes only after evidence, and Florence's sentences are true of the picture while they show.
- **Am I impressed by the experience a child will have?** Yes for the first hunt: 21 beside 9, and then the thaw. I have not seen the movement at full speed or heard the sound.

## For the builder of the joined game

- The level posts `{ marsBase: 'end', part: 'hunt' }` to its parent at the end, and writes the field `hunt` of the record.
- The place for a read-aloud button is kept empty: 44 pixels at the left of Florence's sentence in the band.
- `?corner=1` shows the map button.

## What was not checked

Movement at full speed, sound and music have not been judged, because this machine has no graphics card and no loudspeaker. No child has played it. No other browser was tried.
