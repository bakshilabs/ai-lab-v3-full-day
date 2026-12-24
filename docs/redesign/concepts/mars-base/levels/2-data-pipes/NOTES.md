# Data Pipes: notes

## How to run it

Run `export NODE_PATH=$(npm root -g)` first. Each script starts its own small server on port 9442, so only one of them runs at a time.

- `node play.mjs` plays the sample path. `--careless` tries wrong settings, and `--board` tries every setting. `--size 1366x768` changes the size. `--short` shortens the 30-second waits.
- `node mouse.mjs --careful` and `node mouse.mjs --careless` use only the mouse.
- `node shot.mjs <name> ... --out pictures/<new folder>` takes one picture of each `?at=` name of the brief.
- `PLAIN=1` before a command draws the scene without the glow and the soft darkening, and `DRAFT=1` beside it draws it with fewer points. Both are only for proving a route.

Each run writes to a new folder in `pictures/`, with its `sheet.jpg` and its `log.txt`.

## What was checked

Every run in this list reached the end with "No faults." and no page error. The folders are in `pictures/`.

- `node play.mjs --short`, without the glow: `sample-1280x720-20261223T061320`
- `node play.mjs --careless --short`, without the glow: `careless-1280x720-20261223T090622`
- `node mouse.mjs --careless`, drawn quickly, with fewer points: `mouse-careless-1280x720-20261223T105601`
- `node mouse.mjs --careful --size 1366x768`, drawn quickly, with fewer points: `mouse-careful-1366x768-20261223T133135`
- `node play.mjs --short`, the full look: `sample-1280x720-20261223T205838`

`hab/model-check.mjs` proves the arrivals and the seconds of every setting, that round 1 has one right setting and that round 2 has two.

The sample path was also played at 1366 by 768 inside the joined game, drawn quickly. Its pictures are together in `pictures/in-the-joined-game-1366x768-20261224T054535/sheet.jpg`.

## The counts, from the sample path

"Next" is pressed 5 times. 0 other presses only move on. There are 7 decisions and 9 tests. The brief expects 5 presses of "Next", at most 4 that only move on, and at least 6 decisions.

The longest film and the time to the first action could not be measured fairly, because this machine draws only one or two pictures a second.

## "Finished when", point by point

1. **The model.** `hab/model-check.mjs` proves it, and `play.mjs` compares each send with `hab/pipes-model.js`.
2. **The arrows.** Every junction's arrow is drawn from its setting. Pictures of the sends show it.
3. **The shapes stay in their pipes.** They were seen inside their pipes and at the bridge in every picture taken during a send. Movement at full speed was not seen.
4. **Shapes without colour.** Heat is a triangle, water a drop, air a ring and the alarm a bell.
5. **The porthole.** The heater, the frost, the taps, the fan and the door alarm look different from one another.
6. **Nothing else is yellow.** Only the rings of the junctions, the chosen source and the buttons are.
7. **The strip and Emeka.** No junction is covered. In round 2 Emeka's bubble covers the alarm pipe until "Next" is pressed (`QUESTIONS.md`, point 7).

## What is still weak

- The seven toys in this picture all answer the mouse, but there are only seven, because the wall of pipes fills the picture.
- Emeka's arm lies in front of the wide pipe in round 2.
- The sentences while the shapes run stand in for missing ones (W302 and W303).

## The proud test

- **Is it long enough?** Yes. Two rounds, with four junctions in the first and three in the second, take several sends each.
- **Does it need more activities or scenes?** No.
- **Am I proud of it?** Yes. The wall of pipes is the clearest and most different picture of the game.
- **Am I impressed by the experience a child will have?** Yes for the first send, when the air data arrives at the wrong funnel. I have not seen the shapes move at full speed.

## For the builder of the joined game

- The level posts `{ marsBase: 'end', part: 'pipes' }` to its parent at the end.
- `?corner=1` shows the map button.

## What was not checked

Movement at full speed, sound and music have not been judged, because this machine has no graphics card and no loudspeaker. No child has played it. No other browser was tried.
