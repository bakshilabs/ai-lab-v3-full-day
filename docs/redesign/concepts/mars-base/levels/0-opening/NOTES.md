# The opening: notes

## How to run it

Run `export NODE_PATH=$(npm root -g)` first. Each script starts its own small server on port 9440, so only one of them runs at a time.

- `node play.mjs` plays the whole opening, from the title to the cold Bunk Room. `--early` skips the ride and clicks everything twice. `--size 1366x768` changes the size. `--short` shortens the 30-second waits.
- `node mouse.mjs --careful` tries ten toys and the skipped ride. `node mouse.mjs --careless` runs `play.mjs --early`.
- `node shot.mjs <name> ... --out pictures/<new folder>` takes one picture of each `?at=` name of the brief.
- `PLAIN=1` before a command draws the scene without the glow and the soft darkening, and `DRAFT=1` beside it draws it with fewer points. Both are only for proving a route.

Each run writes to a new folder in `pictures/`, with its `sheet.jpg` and its `log.txt`.

## What was checked

Every run in this list reached the end with "No faults." and no page error. The folders are in `pictures/`.

- `node mouse.mjs --careful --size 1366x768`, drawn quickly, with fewer points: `mouse-careful-1366x768-20261223T203021`
- `node play.mjs --short`, the full look: `sample-1280x720-20261223T225103`

The sample path was also played at 1366 by 768 inside the joined game, drawn quickly. Its pictures are together in `pictures/in-the-joined-game-1366x768-20261224T054535/sheet.jpg`.

## The counts, from the sample path

"Next" is pressed 6 times. 2 other presses only move on. There are 4 decisions and 0 tests. The brief expects 6 presses of "Next", 5 that only move on, and 2 decisions.

The longest film and the time to the first action could not be measured fairly, because this machine draws only one or two pictures a second.

## "Finished when", point by point

1. **The title** shows the name and "Start", over the map builder's own haze.
2. **The ride** goes one way only and passes over into the base view without a cut.
3. **The briefing** is whole and is A1 letter for letter.
4. **The stripe and the flag** change on the base at once, above the tins and the cards.
5. **The five places of the heat line** are inside the picture, and each picture stands at its own place. Three of them stand a little beside it, so that no name lies over another picture.
6. **The cold Bunk Room.** The face, the breath, the frost and the 21 are in one picture.
7. **Nothing else is yellow.**
8. **One turning outline** stands in every picture.

## What is still weak

- The haze of the title has straight edges with bare stripes between them. It belongs to the map of Mars (`world/mars/arrive3.js`), which this level may not change.
- For about two seconds of the ride the plain west wall of the base fills the picture.
- The band is empty but for its button while the child chooses the stripe and the flag.

## The proud test

- **Is it long enough?** Yes.
- **Does it need more activities or scenes?** No.
- **Am I proud of it?** Mostly. The ride and the open base are good. The title is plain.
- **Am I impressed by the experience a child will have?** Yes from the ride on.

## For the builder of the joined game

- The level posts `{ marsBase: 'end', part: 'opening' }` to its parent at the end.
- `?corner=1` shows the map button.

## What was not checked

Movement at full speed, sound and music have not been judged, because this machine has no graphics card and no loudspeaker. No child has played it. No other browser was tried.
