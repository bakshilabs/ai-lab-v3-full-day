# The Night Fault: notes

## How to run it

Run `export NODE_PATH=$(npm root -g)` first. Each script starts its own small server on port 9446, so only one of them runs at a time.

- `node play.mjs` plays the sample path. `--careless` changes a healthy brain and loses the night, and `--again` plays a second visit. `--size 1366x768` changes the size. `--short` shortens the 30-second waits.
- `node mouse.mjs --careful` and `node mouse.mjs --careless` use only the mouse.
- The scripts move the level's clock themselves with `?clock=script`.
- `node shot.mjs <name> ... --out pictures/<new folder>` takes one picture of each `?at=` name of the brief.
- `PLAIN=1` before a command draws the scene without the glow and the soft darkening, and `DRAFT=1` beside it draws it with fewer points. Both are only for proving a route.

Each run writes to a new folder in `pictures/`, with its `sheet.jpg` and its `log.txt`.

## What was checked

Every run in this list reached the end with "No faults." and no page error. The folders are in `pictures/`.

- `node play.mjs --short`, without the glow: `sample-1280x720-20261223T080358`
- `node play.mjs --careless --short`, drawn quickly, with fewer points: `careless-1280x720-20261223T183315`
- `node play.mjs --again --short`, drawn quickly, with fewer points: `again-1280x720-20261223T184639`
- `node mouse.mjs --careless`, drawn quickly, with fewer points: `mouse-careless-1280x720-20261223T191623`
- `node mouse.mjs --careful --size 1366x768`, drawn quickly, with fewer points: `mouse-careful-1366x768-20261223T192422`
- `node play.mjs --short`, the full look: `sample-1280x720-20261223T222453`

The sample path was also played at 1366 by 768 inside the joined game, drawn quickly. Its pictures are together in `pictures/in-the-joined-game-1366x768-20261224T054535/sheet.jpg`.

## The counts, from the sample path

"Next" is pressed 2 times. 1 other presses only move on. There are 6 decisions and 4 tests. The brief expects 3 presses of "Next", at most 5 that only move on, and at least 3 decisions.

The longest film and the time to the first action could not be measured fairly, because this machine draws only one or two pictures a second.

## "Finished when", point by point

1. **The fifteen tiles** are drawn from `hab/crisis-model.js`. The left pane of each brain shows the reading of the room and the star with its 0.
2. **The violet line** runs from the three brains to the outlet at the foot of the board and is followed to the mast outside.
3. **0 and 7** stand in their own pictures (`mast` and `tube`), and W180 gives both with their sources.
4. **The brush** clears the dust under it. The drag and the six clicks both work.
5. **The recovery.** Pictures `recover-1` to `recover-3` and `dawn`: the rooms light from west to east.
6. **The darkest picture** can be read.
7. **Nothing else is yellow.** The torches and the windows are white and orange.
8. **The mission** is recorded as complete at the backup and not before.
9. **The runs of the night** are proved by `hab/model-check.mjs`.
10. **The gauges** can be read in every view, and the clock can be set.
11. **A lost night** can be tried again with the marks kept, and nobody looks afraid.

## What is still weak

- The Storeroom shows its number, [W300], until the glass tube has been clicked. The sentence is not written yet.
- All fifteen tiles have a yellow edge, as the brief asks. That is many yellow things in one picture.
- The person of whom the most is seen in the Storeroom, Emeka, is about 390 pixels tall.

## The proud test

- **Is it long enough?** Yes.
- **Does it need more activities or scenes?** No. The board, the mast, the Storeroom, the brushing and the dawn are five different pictures.
- **Am I proud of it?** Yes. The two brains with the same star are the turn of the game, and the dawn is its best picture.
- **Am I impressed by the experience a child will have?** Yes. I have not seen the recovery at full speed or heard its notes.

## For the builder of the joined game

- The level posts `{ marsBase: 'end', part: 'night' }` to its parent at the end.
- `?corner=1` shows the map button.

## What was not checked

Movement at full speed, sound and music have not been judged, because this machine has no graphics card and no loudspeaker. No child has played it. No other browser was tried.
