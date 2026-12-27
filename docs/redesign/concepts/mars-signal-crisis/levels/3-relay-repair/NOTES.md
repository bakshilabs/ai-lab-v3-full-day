# Relay Repair: the builder's notes

## How to run
`NODE_PATH=$(npm root -g) node play.mjs --name=<a new name>` plays the sample path at 1280 by 720 on port 9484. Add `--size=1366x768` for the other size, `--wait=<ms>` for how long each instruction page stays, `--grey` for pictures without colour, and one of the words at the head of `play.mjs` for the other routes. `?at=<name>` opens one step alone.

## What was checked
- Plays at 1280 by 720 with no faults: the sample path, the later play (skip, a dash, Crater Mast put out, all dishes brought home, a tick), the careless route (dishes dropped on nothing and in the band, a cross and a dash) and the pointer check: all 11 rings, all three dishes and the lever, and 15 living things.
- Dishes work by drag and by click and then click. The pointer check was done at both sizes, and one set of pictures was made without colour.
- `node ../../game/words-check.mjs .`: every sentence is the writer's, or is a listed gap in `../../game/NEW-WORDS.md`.
- The level was played again, whole, inside the joined game at both sizes; the pictures of those plays are in `pictures/final-1280x720/` and `pictures/final-1366x768/`, each with a `sheet.jpg`.

## What was not checked
Movement, sound, glow and speed on a real computer have not been judged by a person, and no child has played it. How many minutes a child takes was not measured. The faults of the scripts' waits on this very busy machine were repaired in the scripts.

## Counts (sample path)
1 press only to move on, 7 presses of "Next", 16 decisions. The longest wait of the slowed sample play was 20 seconds; the brief expects 8 at normal speed.

## Finished when
1. Yes, played both ways, with W3.23.
2. Yes. A changed pattern has other shapes and a broken ring; see the pictures without colour.
3. Yes. The scripts found nothing covered, and no board has a box.
4. Yes. Her words are the writer's.
5. Yes. All three are made from one result, and `ridge/model-check.mjs` passes.
6. Yes for the sunset. The dishes' crates, the buttons and the rings are yellow, and all of them can be pressed.

## Weak points and places where words wait
- [W3.25] waits for the writer.
- The plain is full while three dishes stand on it, and the names of places show only when they are needed.

## The proud test, round 1
- Is the level long enough? Yes. It is the longest of the levels.
- Does it need more activities or scenes? No. Testing, placing dishes, switching a mast off, the evening's queue and the mended mast are five actions.
- Are you proud of it? Yes. The whole network answers each change.
- Are you impressed by the experience? Yes for the evening's messages running through the child's own beams.
