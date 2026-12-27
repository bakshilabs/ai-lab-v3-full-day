# Mars Base Studio: notes

## How to run it

Run `export NODE_PATH=$(npm root -g)` first. Each script starts its own small server on port 9447, so only one of them runs at a time.

- `node play.mjs` builds a small habitat, works the four levers, uses "Undo" and "Clear my habitat", comes back a second time and then opens the sample habitat. `--careless` drops pieces in wrong places and clicks everything twice. `--size 1366x768` changes the size. `--short` shortens the 30-second waits.
- `node mouse.mjs --careful` and `node mouse.mjs --careless` run the same two routes with short waits, because both of them use only the mouse.
- `node shot.mjs <name> ... --out pictures/<new folder>` takes one picture of each `?at=` name of the brief.
- `PLAIN=1` before a command draws the scene without the glow and the soft darkening, and `DRAFT=1` beside it draws it with fewer points. Both are only for proving a route.

Each run writes to a new folder in `pictures/`, with its `sheet.jpg` and its `log.txt`.

## What was checked

Every run in this list reached the end with "No faults." and no page error. The folders are in `pictures/`.

- `node play.mjs --careless --short`, drawn quickly, with fewer points: `careless-1280x720-20261223T193349`
- `node play.mjs --short`, the full look: `sample-1280x720-20261223T223745`

`play.mjs` compares the rooms that power, water and heat reach with `hab/studio-model.js` after every lever.

The sample path was also played at 1366 by 768 inside the joined game, drawn quickly. Its pictures are together in `pictures/in-the-joined-game-1366x768-20261224T054535/sheet.jpg`.

## The counts, from the sample path

"Next" is pressed 0 times. 0 other presses only move on. There are 0 decisions and 0 tests. The level has no required number of decisions.

The longest film and the time to the first action could not be measured fairly, because this machine draws only one or two pictures a second.

## "Finished when", point by point

1. **The flows** for the sample habitat and ten others are proved by `hab/model-check.mjs`.
2. **Joined and unjoined rooms** differ: a joined room is lit and has its line along the floor. The three shapes on the sensor lamp agree with it.
3. **A piece dropped in a wrong place** goes back to the catalogue. The careless route tries four such places.
4. **Thirty pieces.** This could not be measured here, because this machine draws one or two pictures a second even with three pieces.
5. **A second visit** shows the same habitat. `play.mjs` compares the two.
6. **No marks or counts** are shown. The turning outline is on "Next", and later on "I have finished" (`QUESTIONS.md`, point 4).
7. **No fault and no alarm lamp** exist here.
8. **The three panels** cover no pad.

## What is still weak

- The building ground is far away, so a single room is about 60 pixels wide.
- The people are drawn at three quarters of their size beside the rooms.
- The panels have many yellow edges, because everything on them can be pressed.

## The proud test

- **Is it long enough?** Yes. It has no end that is forced on the child.
- **Does it need more activities or scenes?** No.
- **Am I proud of it?** Mostly. Levers that send light and water along the floor are a good toy. I would like the child to be closer to the rooms.
- **Am I impressed by the experience a child will have?** Yes for a child who likes to build. The speed with many rooms has to be judged on a real computer.

## For the builder of the joined game

- The level posts `{ marsBase: 'end', part: 'studio' }` to its parent at the end.
- `?corner=1` shows the map button.

## What was not checked

Movement at full speed, sound and music have not been judged, because this machine has no graphics card and no loudspeaker. No child has played it. No other browser was tried.
