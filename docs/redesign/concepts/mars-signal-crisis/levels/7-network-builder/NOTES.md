# Network Builder: the builder's notes

## How to run
`NODE_PATH=$(npm root -g) node play.mjs --name=<a new name>` plays the sample path at 1280 by 720 on port 9488. Add `--size=1366x768` for the other size, `--wait=<ms>` for how long each instruction page stays, `--grey` for pictures without colour, and one of the words at the head of `play.mjs` for the other routes. `?at=<name>` opens one step alone.

## What was checked
- Plays at 1280 by 720 with no faults: the sample path (masts, a dish, a relay, paint, dust, a flare, the wide view, satellites, a signal to Earth, undo, start again), the careless route (more than twelve pieces, a mast dropped on the crater) and the pointer check: every tool shows its name, and 7 living things answer.
- Pieces work by drag and by click. The pointer check was done at both sizes, and one set of pictures was made without colour.
- `node ../../game/words-check.mjs .`: every sentence is the writer's, or is a listed gap in `../../game/NEW-WORDS.md`.
- The level was played again, whole, inside the joined game at both sizes; the pictures of those plays are in `pictures/final-1280x720/` and `pictures/final-1366x768/`, each with a `sheet.jpg`. Only a short part of this activity is played there, so the full sample path was played alone at 1280 by 720 (`pictures/b-sample-1280x720-20261223-054756/sheet.jpg`) and at 1366 by 768 (`pictures/w-sample-1366x768-20261223-153406/sheet.jpg`).

## What was not checked
Movement, sound, glow and speed on a real computer have not been judged by a person, and no child has played it. How many minutes a child takes was not measured. The faults of the scripts' waits on this very busy machine were repaired in the scripts.

## Counts (sample path)
No press only to move on is needed, and nothing is counted, because the brief asks for no count and no result.

## Finished when
1. Yes by the script: the first mast stands and its beam joins after two clicks. A child was not timed.
2. Yes, played.
3. Yes.
4. Yes, played, and the network came back inside the joined game after the closing.
5. Yes.
6. Not proved. This machine has no graphics card, so smooth movement cannot be judged here.

## Weak points and places where words wait
- With twelve pieces the places to press can overlap; the nearer one answers.
- Only 7 living things stand here instead of ten or more, because the plain is left empty for the child.

## The proud test, round 1
- Is the level long enough? Yes. The child decides when to stop.
- Does it need more activities or scenes? No.
- Are you proud of it? Yes. Beams that find their own way make building feel alive.
- Are you impressed by the experience? Yes for the wide view with satellites and Earth.
