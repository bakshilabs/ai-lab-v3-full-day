# The closing: the builder's notes

## How to run it

- Serve `docs/redesign/` and open `concepts/mars-farm/levels/8-closing/`. `?at=NAME` opens one of the places in the brief, `?speed=N` runs the clock faster, `?record=none` keeps nothing on the device, and `?next=` gives the page after the level.
- `NODE_PATH=$(npm root -g) node play.mjs` plays the sample path. `--stamp` has enough discoveries for the fact, `--none` has none, `--short` leaves levels 2 and 5 out, and `--skip` skips the questions. Add `--size 1366x768` for the other laptop. `node mouse.mjs` plays with the mouse only, first carefully and then carelessly; `--careful` leaves the second part out.
- `cd ../shared && node shot.mjs 8-closing NAME …` takes single pictures, and `node words.mjs 8-closing --check` compares the words with the writer's file.
- The scripts draw the page smaller between two pictures, so that a play ends in ten minutes on this machine. Every picture itself is taken at full size.

## What was checked (23 December 2026)

The sample path and the `--stamp`, `--none`, `--short` and `--skip` paths at 1280 by 720, the sample path at 1366 by 768, and the mouse, at 1280 by 720 only. The last run of each found no faults in this level. The scripts check at each picture that nothing is cut off, that at most one thing has the turning outline, and that no bubble, note or slip lies over something that can be pressed. The words are the same as the writer's file. The scripts report two missing files on the shared map of Mars, where this level ends.

Movement, sound and glow have not been judged by a person, and the speed on a real laptop has not been measured.

## The counts, on the sample path

| | counted | expected |
|---|---|---|
| Presses that only move on | 1 | at most 6 |
| Decisions | 3 | 3 |
| Presses of "Next" | 4 | 2 |

The two buttons of the shared question module are not counted as "Next". The scripts also print a longest wait and the time before the first action; those are the times of this slow machine, which has to open the page first, and not the times of a laptop.

## Where words wait for "Next"

The words wait at the board, every answered question, Florence's thanks, the postcard and Leila's and Emeka's words.

## What is still weak

- The shared map of Mars reports two missing files and shows [MM1] and [MM3] where its own words are still missing. It belongs to another builder.

## The proud test, round 1

- **Is the level long enough?** Yes.
- **Does it need more activities or scenes?** No.
- **Are you proud of your work?** Yes.
- **Are you impressed by the experience a child will have?** Yes at the postcard and at the photograph that comes back with a part missing.

## The round after the review (`../../game/PROUD-PLAN.md`)

- The postcard is taken by day. For this one picture the tomato rack stands at the back at 4.65 times its size and the two others in front at 2.15 times, all facing the camera, the ribs are thinner and the pennant is larger. A quarter of the area inside the dome's outline is leaf green.
- The plan asks for the camera of the step `after` behind the board and the questions. That camera was already the one in use, and it is what showed the legs. So the same camera is let down until the table stands under the board; at `after` it goes up again.
- Florence says W216a on the board.
- The grey sentence on the board was a shine that was passing when the picture was taken. The picture is now taken 1.5 seconds after the last card.

@@CHECKED@@
