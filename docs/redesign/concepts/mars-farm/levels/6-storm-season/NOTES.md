# The Storm Season: the builder's notes

## How to run it

- Serve `docs/redesign/` and open `concepts/mars-farm/levels/6-storm-season/`. `?at=NAME` opens one of the places in the brief, `?speed=N` runs the clock faster, `?record=none` keeps nothing on the device, and `?next=` gives the page after the level.
- `NODE_PATH=$(npm root -g) node play.mjs` plays the sample path. `--again` hangs one card and asks nobody, `--tank` uses the card for the greenhouse tank, and `--showme` uses "Show me" and "Pause". Add `--size 1366x768` for the other laptop. `node mouse.mjs` plays with the mouse only, first carefully and then carelessly; `--careful` leaves the second part out.
- `cd ../shared && node shot.mjs 6-storm-season NAME …` takes single pictures, and `node words.mjs 6-storm-season --check` compares the words with the writer's file.
- The scripts draw the page smaller between two pictures, so that a play ends in ten minutes on this machine. Every picture itself is taken at full size.

## What was checked (23 December 2026)

The sample path and the `--again` and `--tank` paths at 1280 by 720, the sample path at 1366 by 768, and the mouse, carefully and carelessly at 1280 by 720 and carefully at 1366 by 768. The last run of each found no faults in this level. The scripts check at each picture that nothing is cut off, that at most one thing has the turning outline, and that no bubble, note or slip lies over something that can be pressed. The words are the same as the writer's file. The `--again` path found that a try with fewer than four cards stopped the level when its small paper was drawn, and that was repaired in `dome/frame.js`.

Movement, sound and glow have not been judged by a person, and the speed on a real laptop has not been measured.

## The counts, on the sample path

| | counted | expected |
|---|---|---|
| Presses that only move on | 1 | 2 |
| Decisions | 17 | at least 5 |
| Presses of "Next" | 2 | 3 |

Every card that is hung or moved is counted as a decision. The scripts also print a longest wait and the time before the first action; those are the times of this slow machine, which has to open the page first, and not the times of a laptop.

## Where words wait for "Next"

The words wait at the two pages of instructions and the last screen.

## What is still weak

- The plants in the window are far away and simple. The evidence is read from the plates, the tanks and the crates.
- The four people stand in a row while the storm runs.

## The proud test, round 1

- **Is the level long enough?** Yes. The storm lasts half a minute the first time and a quarter of a minute after that.
- **Does it need more activities or scenes?** No.
- **Are you proud of your work?** Yes, after the wall of dust was rebuilt.
- **Are you impressed by the experience a child will have?** Yes when the dust covers the window and when the supper is on the table.

## The round after the review (`../../game/PROUD-PLAN.md`)

- The people cheer after four ticks. After a storm that fell short they are sad for one second and then look at the slate, and the turning outline stands on "Try a different set of cards".
- The four hung cards are the same size. The stand was made taller for them.
- While the storm runs, the slate counts up, the dome in the window is larger with its three racks growing in it, and four crates arrive on the shelves.
- At the supper the arms are raised on the side away from Leila and Pilar.
- The papers of the earlier tries are 96 by 60 and show their cards' names under the pointer.

The runs after these changes were the sample path at 1280 by 720 and at 1366 by 768, and the `--again` path and the careful play with the mouse at 1280 by 720. The last run of each found no fault in this level. The scripts check at each picture that nothing is cut off, that at most one thing has the turning outline, that no note, bubble or button lies over a ring, and that every ring grows under the pointer.

## Pictures above 0.10 per cent in the colour check

The run is `pictures/play-sample-1280x720-20261223-163337/`. The cut-outs are in `pictures/colour-cut-outs/`. The review said to repair none of them in this round.

| Picture | Per cent | Place | Cut-out |
|---|---|---|---|
| 14-order-storm-25.jpg | 0.13 | near 580 across and 180 down | `14-order-storm-25.jpg` |
| 15-order-marks.jpg | 0.15 | near 500 across and 500 down | `15-order-marks.jpg` |
| 16-full.jpg | 0.14 | near 780 across and 220 down | `16-full.jpg` |
| 18-needs-storm-10.jpg | 0.12 | near 620 across and 180 down | `18-needs-storm-10.jpg` |
| 20-needs-marks.jpg | 0.11 | near 500 across and 500 down | `20-needs-marks.jpg` |
