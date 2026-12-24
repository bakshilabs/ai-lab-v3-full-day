# Wrong Brain: notes

## How to run it

Run `export NODE_PATH=$(npm root -g)` first. Each script starts its own small server on port 9443, so only one of them runs at a time.

- `node play.mjs` plays the sample path. `--careless` keeps the heat job with the line at 8, and `--all` runs every card on every day. `--size 1366x768` changes the size. `--short` shortens the 30-second waits.
- `node mouse.mjs --careful` and `node mouse.mjs --careless` use only the mouse.
- `node shot.mjs <name> ... --out pictures/<new folder>` takes one picture of each `?at=` name of the brief.
- `PLAIN=1` before a command draws the scene without the glow and the soft darkening, and `DRAFT=1` beside it draws it with fewer points. Both are only for proving a route.

Each run writes to a new folder in `pictures/`, with its `sheet.jpg` and its `log.txt`.

## What was checked

Every run in this list reached the end with "No faults." and no page error. The folders are in `pictures/`.

- `node mouse.mjs --careless`, drawn quickly, with fewer points: `mouse-careless-1280x720-20261223T101817`
- `node play.mjs --careless --short`, drawn quickly, with fewer points: `careless-1280x720-20261223T134908`
- `node play.mjs --short`, the full look: `sample-1280x720-20261223T211114`

`node mouse.mjs --careful --size 1366x768`, drawn quickly, also ended with no faults: `mouse-careful-1366x768-20261224T070424`.

The sample path was also played at 1366 by 768 inside the joined game, drawn quickly. Its pictures are together in `pictures/in-the-joined-game-1366x768-20261224T054535/sheet.jpg`.

## The counts, from the sample path

"Next" is pressed 5 times. 1 other presses only move on. There are 8 decisions and 14 tests. The brief expects 5 presses of "Next", at most 5 that only move on, and at least 6 decisions.

The longest film and the time to the first action could not be measured fairly, because this machine draws only one or two pictures a second.

## "Finished when", point by point

1. **The three tables** come from `hab/brain-model.js`, and `play.mjs` compares the mark of every run with it.
2. **The three cards** have three different pictures (a wave, a dial with a line, and a dotted arrow) on the same card.
3. **The flags** stand on the strip at the hour of the decision, and the window shows the same moment.
4. **Sentence, marker and window** are made from one result.
5. **Three strips together.** Picture `three-strips`: each can be read, and the rack is not covered.
6. **Nothing else is yellow.** The haze is red-brown.
7. **Commander Noor and Idris** are not covered by a strip. Idris wakes, shivers or sleeps in the window with each result.

## What is still weak

- Each card has one place, so keeping the Line brain in the power job opens the heat job again. On the careless path this may surprise a child.
- The window on the base stands at the lower right and covers the lamp and part of the table.
- The band shows the rule of the card while a day runs, because no sentence for the run is written (W304).

## The proud test

- **Is it long enough?** Yes. Three jobs with three cards give many runs.
- **Does it need more activities or scenes?** No.
- **Am I proud of it?** Mostly. The strips are clear and the window carries the meaning. The three jobs look alike, because the same table is used for all of them.
- **Am I impressed by the experience a child will have?** Yes for the night on which Idris wakes four times. Less for the pump, which is the driest of the three jobs.

## For the builder of the joined game

- The level posts `{ marsBase: 'end', part: 'brains' }` to its parent at the end.
- `?corner=1` shows the map button.

## What was not checked

Movement at full speed, sound and music have not been judged, because this machine has no graphics card and no loudspeaker. No child has played it. No other browser was tried.
