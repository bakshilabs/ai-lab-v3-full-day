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

The runs after these changes were the sample path at 1280 by 720 and at 1366 by 768, and the careful play with the mouse at 1280 by 720. The last run of each found no fault in this level. The scripts check at each picture that nothing is cut off, that at most one thing has the turning outline, that no note, bubble or button lies over a ring, and that every ring grows under the pointer. The shared map of Mars, which opens at the end, reports two missing files; it belongs to another builder.

## Pictures above 0.10 per cent in the colour check

The run is `pictures/play-sample-1280x720-20261223-164115/`. The cut-outs are in `pictures/colour-cut-outs/`. The review said to repair none of them in this round.

| Picture | Per cent | Place | Cut-out |
|---|---|---|---|
| 03-q1.jpg | 1.58 | near 500 across and 140 down | `03-q1.jpg` |
| 04-q1-yes.jpg | 1.41 | near 500 across and 140 down | `04-q1-yes.jpg` |
| 05-q2.jpg | 0.40 | near 260 across and 340 down | `05-q2.jpg` |
| 06-q2-hint.jpg | 0.40 | near 260 across and 340 down | `06-q2-hint.jpg` |
| 07-q2-other.jpg | 0.41 | near 260 across and 340 down | `07-q2-other.jpg` |
| 08-q2-yes.jpg | 0.35 | near 260 across and 340 down | `08-q2-yes.jpg` |
| 09-q3.jpg | 0.28 | near 460 across and 460 down | `09-q3.jpg` |
| 10-q3-other.jpg | 0.22 | near 460 across and 460 down | `10-q3-other.jpg` |
| 11-q3-shown.jpg | 0.25 | near 460 across and 460 down | `11-q3-shown.jpg` |
| 12-after.jpg | 1.58 | near 700 across and 260 down | `12-after.jpg` |
| 14-send.jpg | 1.79 | near 220 across and 300 down | `14-send.jpg` |
| 15-stutter.jpg | 1.92 | near 220 across and 300 down | `15-stutter.jpg` |
| 16-stutter-2.jpg | 1.81 | near 220 across and 300 down | `16-stutter-2.jpg` |
| 17-choices.jpg | 2.10 | near 220 across and 300 down | `17-choices.jpg` |
| 18-my-discoveries.jpg | 0.18 | near 20 across and 300 down | `18-my-discoveries.jpg` |
| 19-choices-again.jpg | 2.27 | near 220 across and 300 down | `19-choices-again.jpg` |
| 20-mars-map.jpg | 4.08 | near 180 across and 60 down | `20-mars-map.jpg` |
