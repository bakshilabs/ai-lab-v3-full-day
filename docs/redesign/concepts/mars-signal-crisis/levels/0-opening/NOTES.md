# The opening: the builder's notes

## How to run
`NODE_PATH=$(npm root -g) node play.mjs --name=<a new name>` plays the sample path at 1280 by 720 on port 9481. Add `--size=1366x768` for the other size, `--wait=<ms>` for how long each instruction page stays, `--grey` for pictures without colour, and one of the words at the head of `play.mjs` for the other routes. `?at=<name>` opens one step alone.

## What was checked
- Plays at 1280 by 720 with no faults: the sample path, the later play, the careless route (double clicks and early clicks) and the pointer check: the middle of all four pots and all six tiles, and 17 living things that answer.
- `route-check.mjs`: the ride keeps one speed for its 12 seconds.
- The pointer check at 1366 by 768.
- `node ../../game/words-check.mjs .`: every sentence is the writer's, or is a listed gap in `../../game/NEW-WORDS.md`.
- The level was played again, whole, inside the joined game at both sizes; the pictures of those plays are in `pictures/final-1280x720/` and `pictures/final-1366x768/`, each with a `sheet.jpg`.

## What was not checked
Movement, sound, glow and speed on a real computer have not been judged by a person, and no child has played it. How many minutes a child takes was not measured. The faults of the scripts' waits on this very busy machine were repaired in the scripts.

## Counts (sample path)
2 presses only to move on, 3 presses of "Next" and 10 decisions, because the script changes its mind twice; the shortest way needs 5 decisions. The slowest wait of the script was 25 seconds, of which most was this machine; at normal speed Mop's climb takes about 5 seconds.

## Finished when
1. Yes. The approved briefing is shown word for word.
2. The colour and the shapes show on the flag, the dishes, the bead and the door in the pictures. A fifth of a second was not measured, because this machine draws one or two pictures a second.
3. Yes. Both cards are made by the same drawing and both beads by the same model.
4. The pages stay unchanged while the script waits. A wait of 30 seconds without the mouse was not timed for every page.
5. Yes. The pots, then the tiles, then the card appear one group at a time, and the scripts found one turning outline in every picture.
6. Yes. All routes run to the end.

## Weak points and places where words wait
- [W0.1a] and [W0.1b] wait for the writer.
- The Big Dish in the yard waits for a design agent.
- At the end the false card lies on the ground beside the crate, and it is small.

## The proud test, round 1
- Is the level long enough? Yes for an opening.
- Does it need more activities or scenes? No. The map, the ride, the colour, the call sign and the first false order follow each other quickly.
- Are you proud of it? Yes, mostly for the moment when Mop obeys an order that nobody sent.
- Are you impressed by the experience? Yes for the ride and the yard. The map waits for its two sentences.
