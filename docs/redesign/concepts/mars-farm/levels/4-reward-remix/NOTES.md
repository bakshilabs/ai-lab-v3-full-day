# Reward Remix: the builder's notes

## How to run it

- Serve `docs/redesign/` and open `concepts/mars-farm/levels/4-reward-remix/`. `?at=NAME` opens one of the places in the brief, `?speed=N` runs the clock faster, `?record=none` keeps nothing on the device, and `?next=` gives the page after the level.
- `NODE_PATH=$(npm root -g) node play.mjs` plays the sample path. `--again` puts all eight beads on food and keeps that at once, `--month` plays the second set of priorities, and `--showme` uses "Show me" and "Pause". Add `--size 1366x768` for the other laptop. `node mouse.mjs` plays with the mouse only, first carefully and then carelessly; `--careful` leaves the second part out.
- `cd ../shared && node shot.mjs 4-reward-remix NAME …` takes single pictures, and `node words.mjs 4-reward-remix --check` compares the words with the writer's file.
- The scripts draw the page smaller between two pictures, so that a play ends in ten minutes on this machine. Every picture itself is taken at full size.

## What was checked (23 December 2026)

The sample path and the `--again` and `--month` paths at 1280 by 720, the sample path at 1366 by 768, and the mouse, carefully and carelessly at 1280 by 720 and carefully at 1366 by 768. The last run of each found no faults in this level. The scripts check at each picture that nothing is cut off, that at most one thing has the turning outline, and that no bubble, note or slip lies over something that can be pressed. The words are the same as the writer's file. These runs found two faults that were repaired: "Keep this rule" was missing after the beads were shared again, and the button for a different month did nothing.

Movement, sound and glow have not been judged by a person, and the speed on a real laptop has not been measured.

## The counts, on the sample path

| | counted | expected |
|---|---|---|
| Presses that only move on | 1 | 2 |
| Decisions | 4 | at least 5 |
| Presses of "Next" | 3 | 4 |

The last "Next" is counted as the press that moves on. Moving a bead is not counted as a press. The scripts also print a longest wait and the time before the first action; those are the times of this slow machine, which has to open the page first, and not the times of a laptop.

## Where words wait for "Next"

The words wait at the three pages of instructions and the last screen.

## What is still weak

- The two racks of healthy plants look alike from a distance, so the difference between two rules is read in the rows of evidence and hardly in the plants.

## The proud test, round 1

- **Is the level long enough?** Yes.
- **Does it need more activities or scenes?** No.
- **Are you proud of your work?** Yes.
- **Are you impressed by the experience a child will have?** Yes. One bead moved from one rod to another changes the tank, and the two rows can be compared.

## The round after the review (`../../game/PROUD-PLAN.md`)

- The Score Frame stands from 166 to 622 across. Each card is 112 by 104 with its name in 14 pixels. "Water left in the greenhouse tank" needs four lines at that size, and not three.
- "litres" stands under each water figure.
- The old card with its tag stands lower than before, so that it does not lie over the fourth rod.

The runs after these changes were the sample path at 1280 by 720 and at 1366 by 768, and the careful play with the mouse at 1280 by 720. The last run of each found no fault in this level. The scripts check at each picture that nothing is cut off, that at most one thing has the turning outline, that no note, bubble or button lies over a ring, and that every ring grows under the pointer.

## Pictures above 0.10 per cent in the colour check

None in `pictures/play-sample-1280x720-20261223-154607/`.
