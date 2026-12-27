# Rover Rescue: the builder's notes

## How to run
`NODE_PATH=$(npm root -g) node play.mjs --name=<a new name>` plays the sample path at 1280 by 720 on port 9483. Add `--size=1366x768` for the other size, `--wait=<ms>` for how long each instruction page stays, `--grey` for pictures without colour, and one of the words at the head of `play.mjs` for the other routes. `?at=<name>` opens one step alone.

## What was checked
- Plays at 1280 by 720 with no faults: the sample path (Pebble takes the ridge road, Tumble is called back), the later play (three failed runs until the button appears, a rover turned at the fork, a stop, and the soft sand on the north road), the careless route (a stamp dropped on nothing, double clicks, a second message refused) and the pointer check: both cards, the sheet, the stamp line and three plans, and 22 living things.
- The stamp works by drag and by click and then click. The pointer check was done at both sizes, and one set of pictures was made without colour.
- `node ../../game/words-check.mjs .`: every sentence is the writer's, or is a listed gap in `../../game/NEW-WORDS.md`.
- The level was played again, whole, inside the joined game at both sizes; the pictures of those plays are in `pictures/final-1280x720/` and `pictures/final-1366x768/`, each with a `sheet.jpg`.

## What was not checked
Movement, sound, glow and speed on a real computer have not been judged by a person, and no child has played it. How many minutes a child takes was not measured. The faults of the scripts' waits on this very busy machine were repaired in the scripts.

## Counts (sample path)
2 presses only to move on, 6 presses of "Next", 11 decisions with the previews. The longest wait is 12 seconds, the message to Pebble.

## Finished when
1. Yes. The cards of C and D differ only in their times; the road and the order numbers are on the route strip.
2. Yes. Both rings come from the same function of the model.
3. Yes, played: the button came after the third failed run. The timing comes from the clock and not from the pictures.
4. Yes. The scripts found no card or slip over anything that can be pressed.
5. Yes. The rover stands level in the sand with its lamp on, and Florence says that it stopped itself.
6. Yes. `ridge/model-check.mjs` passes, and ridge, turned, sand, stranded and back were each reached in a play.

## Weak points and places where words wait
- [W2.28] and [W2.29] wait for the writer.
- The plan for coming back has the longest words, so its card is wider than the others.
- During the moment of dust between two scenes the picture is one plain colour for about half a second.

## The proud test, round 1
- Is the level long enough? Yes. Two roads and a second try fill the time the brief gives.
- Does it need more activities or scenes? No. Reading routes, stamping, sending ahead of a moving rover and choosing a plan are different.
- Are you proud of it? Yes. The ring on the road shows a delay without explaining it.
- Are you impressed by the experience? Yes for the second road, where the message is lost. The first road is quieter.
