# False Orders: the builder's notes

## How to run
`NODE_PATH=$(npm root -g) node play.mjs --name=<a new name>` plays the sample path at 1280 by 720 on port 9485. Add `--size=1366x768` for the other size, `--wait=<ms>` for how long each instruction page stays, `--grey` for pictures without colour, and one of the words at the head of `play.mjs` for the other routes. `?at=<name>` opens one step alone.

## What was checked
- Plays at 1280 by 720 with no faults: the sample path (one card wrong, then sorted again), the careless route and the pointer check: the log, six gauges and the cards, and 21 living things.
- The later play (three cards on one rail, a late answer, a dash) ran to its end. Its script reports one overlap of two cards while they were still gliding to their places; the picture taken at that moment shows them apart.
- Cards work by drag and by click and then click. The pointer check was done at both sizes, and one set of pictures was made without colour.
- A real fault was found in the joined play and repaired: the last button of the level was taken away at once.
- `node ../../game/words-check.mjs .`: every sentence is the writer's, or is a listed gap in `../../game/NEW-WORDS.md`.
- The level was played again, whole, inside the joined game at both sizes; the pictures of those plays are in `pictures/final-1280x720/` and `pictures/final-1366x768/`, each with a `sheet.jpg`.

## What was not checked
Movement, sound, glow and speed on a real computer have not been judged by a person, and no child has played it. How many minutes a child takes was not measured. The faults of the scripts' waits on this very busy machine were repaired in the scripts.

## Counts (sample path)
4 presses only to move on with the last button, 3 presses of "Next", 14 decisions with one batch sorted twice. The results of batch two take 9 seconds.

## Finished when
1. Yes for the full card and the results. The small cards show a sender, a time and a picture and no sentence.
2. Yes, played, with W4.15.
3. Yes. All cards come from one drawing.
4. Yes. She speaks of routes and gauges only.
5. Yes. Enlarged gauges and results stand over the gauge wall.
6. Yes.

## Weak points and places where words wait
- [W4.18] waits for the writer.
- A card on a rail does not show its time.
- On a hung card with the urgent band the sender's second word touches the picture. It is readable, and there is no more room at the size the rails have.

## The proud test, round 1
- Is the level long enough? Yes. Six orders in three batches fill the time the brief gives.
- Does it need more activities or scenes? No.
- Are you proud of it? Yes. Each check gives the child a real piece of evidence.
- Are you impressed by the experience? Partly. The results are small pictures beside a sentence, and the room itself changes little.
