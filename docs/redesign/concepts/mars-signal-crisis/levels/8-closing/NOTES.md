# The closing: the builder's notes

## How to run
`NODE_PATH=$(npm root -g) node play.mjs --name=<a new name>` plays the sample path at 1280 by 720 on port 9489. Add `--size=1366x768` for the other size, `--wait=<ms>` for how long each instruction page stays, `--grey` for pictures without colour, and one of the words at the head of `play.mjs` for the other routes. `?at=<name>` opens one step alone.

## What was checked
- Plays at 1280 by 720 with no faults: the path with the Discovery Stamp, the path with every question passed and no stamp, the later play with 40 points and the pointer check: 15 living things.
- The pointer check was done at both sizes.
- A real fault was found in the pictures and repaired: the back of the postcard with its fact did not show, because the kit hides everything that carries the class the shared postcard uses when it is turned.
- `node ../../game/words-check.mjs .`: every sentence is the writer's, or is a listed gap in `../../game/NEW-WORDS.md`.
- The level was played again, whole, inside the joined game at both sizes; the pictures of those plays are in `pictures/final-1280x720/` and `pictures/final-1366x768/`, each with a `sheet.jpg`.

## What was not checked
Movement, sound, glow and speed on a real computer have not been judged by a person, and no child has played it. How many minutes a child takes was not measured. The faults of the scripts' waits on this very busy machine were repaired in the scripts.

## Counts (sample path)
2 presses only to move on on the path with answers, and 3 decisions.

## Finished when
1. Yes. They come from the record of the child's own play.
2. Yes, compared letter for letter by the script.
3. Yes, played with and without it.
4. Yes.
5. Yes for the five presses. The two minutes were not measured.

## Weak points and places where words wait
- The board, the questions and the reveal use the shared modules as they are.
- The Big Dish in the yard waits for a design agent.

## The proud test, round 1
- Is the level long enough? Yes.
- Does it need more activities or scenes? No.
- Are you proud of it? Yes for the board, which shows what this child did.
- Are you impressed by the experience? Yes for the postcard and the hand-over.
