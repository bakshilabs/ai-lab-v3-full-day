# Fault Chase: notes

## How to run it

Run `export NODE_PATH=$(npm root -g)` first. Each script starts its own small server on port 9444, so only one of them runs at a time.

- `node play.mjs` plays the sample path. `--careless` changes healthy parts first, and `--brain-first` begins with the brain in the second case. `--size 1366x768` changes the size. `--short` shortens the 30-second waits.
- `node mouse.mjs --careful` and `node mouse.mjs --careless` use only the mouse.
- `node shot.mjs <name> ... --out pictures/<new folder>` takes one picture of each `?at=` name of the brief.
- `PLAIN=1` before a command draws the scene without the glow and the soft darkening, and `DRAFT=1` beside it draws it with fewer points. Both are only for proving a route.

Each run writes to a new folder in `pictures/`, with its `sheet.jpg` and its `log.txt`.

## What was checked

Every run in this list reached the end with "No faults." and no page error. The folders are in `pictures/`.

- `node play.mjs --short`, without the glow: `sample-1280x720-20261223T070840`
- `node play.mjs --brain-first --short`, drawn quickly, with fewer points: `brain-first-1280x720-20261223T145000`
- `node mouse.mjs --careful --size 1366x768`, drawn quickly, with fewer points: `mouse-careful-1366x768-20261223T163045`
- `node mouse.mjs --careless`, drawn quickly, with fewer points: `mouse-careless-1280x720-20261223T172545`
- `node play.mjs --careless --short`, drawn quickly, with fewer points: `careless-1280x720-20261223T175644`
- `node play.mjs --short`, the full look: `sample-1280x720-20261223T213743`

The sample path was also played at 1366 by 768 inside the joined game, drawn quickly. Its pictures are together in `pictures/in-the-joined-game-1366x768-20261224T054535/sheet.jpg`.

## The counts, from the sample path

"Next" is pressed 5 times. 0 other presses only move on. There are 10 decisions and 16 tests. The brief expects 3 presses of "Next", at most 5 that only move on, and at least 7 decisions. The two extra presses of "Next" are the bubble that opens the second case and the page that explains the trail.

The longest film and the time to the first action could not be measured fairly, because this machine draws only one or two pictures a second.

## "Finished when", point by point

1. **Both tables** come from `hab/chain-model.js`, and the sentence of a stage is made from the same two things as its panes.
2. **The panes** stand side by side with an arrow from "What went in" to "What came out".
3. **The fault in the data** can be seen without reading: a number leaves one end of the pipe and nothing arrives at the other.
4. **The probe on the saucer's rim** is drawn lying beside the pot in the sensor's left pane.
5. **The three marks** differ in shape: a circle with a dot, a triangle and a spanner. The tiles have a yellow edge and never a yellow fill (`QUESTIONS.md`, point 3).
6. **The dim room** can be read. The faces, the names of the tiles and the edge of the table are clear in the darkest picture.
7. **A drag and two clicks** both work, for the stamps and for the handle of the line.
8. **Nobody is blamed** in any sentence.

## What is still weak

- Commander Noor sits in front of Idris at the left, because the board leaves only 200 pixels there. Both faces are clear.
- In the paper trail the marks lie a little over the pictures of the tiles.
- At 9 the handle of the line stands slightly over the edge of its pane.
- The picture stays the same table for the whole level, and only the window changes.

## The proud test

- **Is it long enough?** Yes. There are two whole cases, and "Chase it again" offers a third.
- **Does it need more activities or scenes?** No.
- **Am I proud of it?** Yes. Gerald's flood is funny, and the walk backwards along the five tiles is the idea of the whole game in one picture.
- **Am I impressed by the experience a child will have?** Yes for the second case. The first case is slower, because the child meets the two panes there for the first time.

## For the builder of the joined game

- The level posts `{ marsBase: 'end', part: 'chase' }` to its parent at the end.
- `?corner=1` shows the map button.

## What was not checked

Movement at full speed, sound and music have not been judged, because this machine has no graphics card and no loudspeaker. No child has played it. No other browser was tried.
