# The Rule at Dawn: the builder's notes

## How to run
`NODE_PATH=$(npm root -g) node play.mjs --name=<a new name>` plays the sample path at 1280 by 720 on port 9487. Add `--size=1366x768` for the other size, `--wait=<ms>` for how long each instruction page stays, `--grey` for pictures without colour, and one of the words at the head of `play.mjs` for the other routes. `?at=<name>` opens one step alone.

## What was checked
- Plays at 1280 by 720 with no faults: the sample path (Kite, then Old Echo, a rule that fails, a rule that works, the plate on the door), the later play (a cross and a dash), the careless route (a check dropped on nothing, one check alone, failing until the button appears) and the pointer check: the tokens and a ring, and 13 living things.
- Tokens work by drag and by click. The pointer check was done at both sizes, and one set of pictures was made without colour.
- `node ../../game/words-check.mjs .`: every sentence is the writer's, or is a listed gap in `../../game/NEW-WORDS.md`.
- The level was played again, whole, inside the joined game at both sizes; the pictures of those plays are in `pictures/final-1280x720/` and `pictures/final-1366x768/`, each with a `sheet.jpg`.

## What was not checked
Movement, sound, glow and speed on a real computer have not been judged by a person, and no child has played it. How many minutes a child takes was not measured. The faults of the scripts' waits on this very busy machine were repaired in the scripts.

## Counts (sample path)
2 presses only to move on with the fixing of the plate, 5 presses of "Next", 10 decisions. The dawn takes about 12 seconds at normal speed.

## Finished when
1. Yes. The sky's rings go before the plate comes.
2. Yes. Kite, Earth and the two empty places each give their own evidence.
3. Yes, played, with W6.18.
4. Yes. All are made from one result, and `ridge/model-check.mjs` passes.
5. Yes.
6. Yes, played: no plate on a failed dawn, and the button after the fourth.

## Weak points and places where words wait
- The Big Dish is about 417 pixels wide here and waits for a design agent.
- During the dawn the orders pass the gate one by one, and the plain behind changes only a little.

## The proud test, round 1
- Is the level long enough? Yes for a final challenge.
- Does it need more activities or scenes? No.
- Are you proud of it? Yes. The child writes one rule and sees eight orders obey it.
- Are you impressed by the experience? Yes for the finding of Old Echo; the dawn itself waits for the Big Dish.
