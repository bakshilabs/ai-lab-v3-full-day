# Life-support Crisis: notes

## How to run it

Run `export NODE_PATH=$(npm root -g)` first. Each script starts its own small server on port 9445, so only one of them runs at a time.

- `node play.mjs` plays the sample path. `--careless` loses the storm and tries again, `--hand` switches Keeper off, and `--storm-b` plays the second storm. `--size 1366x768` changes the size. `--short` shortens the 30-second waits.
- `node mouse.mjs --careful` and `node mouse.mjs --careless` use only the mouse.
- The scripts move the level's clock themselves with `?clock=script`, because this machine draws too slowly to play a storm in real time.
- `node shot.mjs <name> ... --out pictures/<new folder>` takes one picture of each `?at=` name of the brief.
- `PLAIN=1` before a command draws the scene without the glow and the soft darkening, and `DRAFT=1` beside it draws it with fewer points. Both are only for proving a route.

Each run writes to a new folder in `pictures/`, with its `sheet.jpg` and its `log.txt`.

## What was checked

Every run in this list reached the end with "No faults." and no page error. The folders are in `pictures/`.

- `node play.mjs --short`, without the glow: `sample-1280x720-20261223T074244`
- `node play.mjs --careless --short`, drawn quickly, with fewer points: `careless-1280x720-20261223T153812`
- `node mouse.mjs --careless`, drawn quickly, with fewer points: `mouse-careless-1280x720-20261223T161829`
- `node play.mjs --hand --short`, drawn quickly, with fewer points: `hand-1280x720-20261223T165355`
- `node mouse.mjs --careful --size 1366x768`, drawn quickly, with fewer points: `mouse-careful-1366x768-20261223T174209`
- `node play.mjs --short`, the full look: `sample-1280x720-20261223T220850`

The sample path was also played at 1366 by 768 inside the joined game, drawn quickly. Its pictures are together in `pictures/in-the-joined-game-1366x768-20261224T054535/sheet.jpg`.

## The counts, from the sample path

"Next" is pressed 3 times. 1 other presses only move on. There are 5 decisions and 15 tests. The brief expects 3 presses of "Next", at most 5 that only move on, and at least 7 decisions.

The longest film and the time to the first action could not be measured fairly, because this machine draws only one or two pictures a second.

## "Finished when", point by point

1. **The three storms and the runs of the brief** are proved by `hab/model-check.mjs`. `play.mjs` compares the gauges with the model at each step.
2. **The clock** follows the time of day of the machine, and `?clock=` sets it.
3. **The gauges** stand at the top right in every view and nothing covers them.
4. **A lost storm** can always be tried again with the marks kept, and the level is finished only by a storm that was survived.
5. **The lost storm.** Picture `lost-rover` shows all four people and Scoot in the lit rover. Nobody looks afraid.
6. **"Pause"** stops the clock, the gauges and the films.
7. **The line views.** In the Bunk Room and the Water Room all five stages, the clock and the face are seen with the look inside open. In the Control Room Commander Noor stands beside the heater, and nothing is covered.
8. **Each recovery** can be seen: the panes, the spanner and the gauge change. Whether the notes of the chord come back was not heard.
9. **The figures** of the clock, the gauges and the result come from one result.
10. **The storm** is red-brown and never black.
11. **The amber light** is darker and redder than the yellow of the buttons. The alarm lamps are red.
12. **Keeper switched off.** The panes are dark, and Florence's sentence says it (W165).

## What is still weak

- Five rings stand in each line view, which is one more than the list "For every later level" allows. The brief asks for all five.
- The cards of the three responses cover the lower half of the little base's table, but not the base itself.
- Some repairs have no sentence of their own yet (W305 to W310).

## The proud test

- **Is it long enough?** Yes. A storm lasts about four minutes, and it can be played again with other faults.
- **Does it need more activities or scenes?** No.
- **Am I proud of it?** Mostly. The base in the storm, with three rooms in trouble, is the strongest picture. The line views are full.
- **Am I impressed by the experience a child will have?** Yes, as far as pictures can show it. The feeling of the clock could not be judged here, because the scripts moved the clock.

## For the builder of the joined game

- The level posts `{ marsBase: 'end', part: 'crisis' }` to its parent at the end.
- `?corner=1` shows the map button.

## What was not checked

Movement at full speed, sound and music have not been judged, because this machine has no graphics card and no loudspeaker. No child has played it. No other browser was tried.
