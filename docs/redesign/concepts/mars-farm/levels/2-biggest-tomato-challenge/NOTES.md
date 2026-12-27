# Biggest Tomato Challenge: the builder's notes

## How to run it

- Serve `docs/redesign/` and open `concepts/mars-farm/levels/2-biggest-tomato-challenge/`. `?at=NAME` opens one of the places in the brief, `?speed=N` runs the clock faster, `?record=none` keeps nothing on the device, and `?next=` gives the page after the level.
- `NODE_PATH=$(npm root -g) node play.mjs` plays the sample path. `--again` is a second visit in which every try is measured by hand, and `--showme` uses "Show me" and "Pause". Add `--size 1366x768` for the other laptop. `node mouse.mjs` plays with the mouse only, first carefully and then carelessly; `--careful` leaves the second part out.
- `cd ../shared && node shot.mjs 2-biggest-tomato-challenge NAME …` takes single pictures, and `node words.mjs 2-biggest-tomato-challenge --check` compares the words with the writer's file.
- The scripts draw the page smaller between two pictures, so that a play ends in ten minutes on this machine. Every picture itself is taken at full size.

## What was checked (23 December 2026)

The sample path and the `--again` path at 1280 by 720, the sample path at 1366 by 768, and the mouse, carefully and carelessly at 1280 by 720 and carefully at 1366 by 768. The last run of each found no faults in this level. The scripts check at each picture that nothing is cut off, that at most one thing has the turning outline, and that no bubble, note or slip lies over something that can be pressed. The words are the same as the writer's file. The `--showme` path was not run by itself; the mouse run uses "Show me" and "Pause".

Movement, sound and glow have not been judged by a person, and the speed on a real laptop has not been measured.

## The counts, on the sample path

| | counted | expected |
|---|---|---|
| Presses that only move on | 1 | 1 |
| Decisions | 4 | at least 3 |
| Presses of "Next" | 5 | 4 |

The fifth "Next" is on the page after Dibber stops, because Florence's sentence there has to be read before the camera moves. The scripts also print a longest wait and the time before the first action; those are the times of this slow machine, which has to open the page first, and not the times of a laptop.

## Where words wait for "Next"

The words wait at the pages of instructions, the page after Dibber stops, the cutting of the tomato, the way on after the crates, and the last screen.

## What is still weak

- In the wide view at the end the faces are small.
- The figure of the sols stays at 20 while the season runs, because the brief gives no other counter.

## The proud test, round 1

- **Is the level long enough?** Yes.
- **Does it need more activities or scenes?** No.
- **Are you proud of your work?** Yes. The tomato that grows until it hides the bench is the picture I would show first.
- **Are you impressed by the experience a child will have?** Yes. The score goes up while the plates empty, and the child has done it.

## The round after the review (`../../game/PROUD-PLAN.md`)

- The rings are 30 pixels across. The tank's ring stands on the tank's rim, away from its figures.
- The twelve plates lean on a white rack on the trolley and are seen from the front.
- After the other crate is sent, Florence says W56b with the crate's own numbers. She says W56 only when the crate holds 20 tomatoes and fills 12 plates.

The runs after these changes were the sample path at 1280 by 720 and at 1366 by 768, and the careful play with the mouse at 1280 by 720. The last run of each found no fault in this level. The scripts check at each picture that nothing is cut off, that at most one thing has the turning outline, that no note, bubble or button lies over a ring, and that every ring grows under the pointer.

## Pictures above 0.10 per cent in the colour check

The run is `pictures/play-sample-1280x720-20261223-155213/`. The cut-outs are in `pictures/colour-cut-outs/`. The review said to repair none of them in this round.

| Picture | Per cent | Place | Cut-out |
|---|---|---|---|
| 22-sent-own.jpg | 0.10 | near 500 across and 380 down | `22-sent-own.jpg` |
