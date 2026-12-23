# The opening: the builder's notes

## How to run it

- Serve `docs/redesign/` and open `concepts/mars-farm/levels/0-opening/`. `?at=NAME` opens one of the places in the brief, `?speed=N` runs the clock faster, `?record=none` keeps nothing on the device, and `?next=` gives the page after the level.
- `NODE_PATH=$(npm root -g) node play.mjs` plays the sample path. `--again` skips the ride and lets "Show me" plant. Add `--size 1366x768` for the other laptop. `node mouse.mjs` plays with the mouse only, first carefully and then carelessly; `--careful` leaves the second part out.
- `cd ../shared && node shot.mjs 0-opening NAME …` takes single pictures, and `node words.mjs 0-opening --check` compares the words with the writer's file.
- The scripts draw the page smaller between two pictures, so that a play ends in ten minutes on this machine. Every picture itself is taken at full size.

## What was checked (23 December 2026)

The sample path and the `--again` path at 1280 by 720, the sample path at 1366 by 768, and the mouse, at 1280 by 720 only. The last run of each found no faults in this level. The scripts check at each picture that nothing is cut off, that at most one thing has the turning outline, and that no bubble, note or slip lies over something that can be pressed. The words are the same as the writer's file. The play found that two things had the turning outline after "Show me", and that was repaired.

Movement, sound and glow have not been judged by a person, and the speed on a real laptop has not been measured.

## The counts, on the sample path

| | counted | expected |
|---|---|---|
| Presses that only move on | 2 | 1 |
| Decisions | 1 | 1 |
| Presses of "Next" | 6 | 5 |

The sixth "Next" follows the choice of the colour, so that the child can change it as often as wished. The scripts also print a longest wait and the time before the first action; those are the times of this slow machine, which has to open the page first, and not the times of a laptop.

## Where words wait for "Next"

The words wait at the briefing, Yusuf's and Leila's words, the colour, the planted rack and Pilar's words. The ride goes on by itself.

## What is still weak

- The people stand close together at the left while the right half of the picture holds the rack.
- Yusuf does not walk to the rack with his care card; the card glides there.
- The ride is one short view down the tube, and it is the plainest picture of the game.

## The proud test, round 1

- **Is the level long enough?** Yes. It is short on purpose.
- **Does it need more activities or scenes?** No.
- **Are you proud of your work?** Yes, after Pilar was moved in front of Dibber and Leila's bubble was moved off the machine.
- **Are you impressed by the experience a child will have?** Yes at the first planting and at the colours. The ride is only pleasant.

## The round after the review (`../../game/PROUD-PLAN.md`)

- While the child plants, Yusuf looks at the rack at the height of his own head. His head does not tilt.

The runs after these changes were the sample path at 1280 by 720 and at 1366 by 768. The last run of each found no fault in this level. The scripts check at each picture that nothing is cut off, that at most one thing has the turning outline, that no note, bubble or button lies over a ring, and that every ring grows under the pointer.

## Pictures above 0.10 per cent in the colour check

The run is `pictures/play-sample-1280x720-20261223-152309/`. The cut-outs are in `pictures/colour-cut-outs/`. The review said to repair none of them in this round.

| Picture | Per cent | Place | Cut-out |
|---|---|---|---|
| 04-sign.jpg | 1.15 | near 780 across and 420 down | `04-sign.jpg` |
| 05-ride-a.jpg | 0.15 | near 660 across and 220 down | `05-ride-a.jpg` |
| 06-ride-b.jpg | 0.21 | near 620 across and 260 down | `06-ride-b.jpg` |
| 11-colour-coral.jpg | 0.10 | near 900 across and 420 down | `11-colour-coral.jpg` |
