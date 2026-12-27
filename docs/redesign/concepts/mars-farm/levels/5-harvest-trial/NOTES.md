# Harvest Trial: the builder's notes

## How to run it

- Serve `docs/redesign/` and open `concepts/mars-farm/levels/5-harvest-trial/`. `?at=NAME` opens one of the places in the brief, `?speed=N` runs the clock faster, `?record=none` keeps nothing on the device, and `?next=` gives the page after the level.
- `NODE_PATH=$(npm root -g) node play.mjs` plays the sample path. `--again` never steps in and then uses the valve by hand, `--plenty` starts from eight beads on food, `--feed` plays the other shortage, and `--showme` uses "Show me". Add `--size 1366x768` for the other laptop. `node mouse.mjs` plays with the mouse only, first carefully and then carelessly; `--careful` leaves the second part out.
- `cd ../shared && node shot.mjs 5-harvest-trial NAME …` takes single pictures, and `node words.mjs 5-harvest-trial --check` compares the words with the writer's file.
- The scripts draw the page smaller between two pictures, so that a play ends in ten minutes on this machine. Every picture itself is taken at full size.

## What was checked (23 December 2026)

The sample path and the `--again`, `--plenty` and `--feed` paths at 1280 by 720, the sample path at 1366 by 768, and the mouse, carefully and carelessly at 1280 by 720 and carefully at 1366 by 768. The last run of each found no faults in this level. The scripts check at each picture that nothing is cut off, that at most one thing has the turning outline, and that no bubble, note or slip lies over something that can be pressed. The words are the same as the writer's file. These runs found that "Back" and "Show me" were missing from the third page, and that was repaired. On this slow machine one drawn frame can be half a sol, so the script allows the drinking tank to be 3.5 litres away from the model.

Movement, sound and glow have not been judged by a person, and the speed on a real laptop has not been measured.

## The counts, on the sample path

| | counted | expected |
|---|---|---|
| Presses that only move on | 1 | 2 |
| Decisions | 6 | at least 5 |
| Presses of "Next" | 3 | 3 |

The last screen has no "Next" of its own in the brief's sense; it is counted as the press that moves on. The scripts also print a longest wait and the time before the first action; those are the times of this slow machine, which has to open the page first, and not the times of a laptop.

## Where words wait for "Next"

The words wait at the three pages of instructions and the last screen. The sols never wait for "Next", and "Pause" or a click on anything stops them.

## What is still weak

- There are eleven yellow rings while the sols run, because everything can be looked at. It is busy.
- The water that leaves the drinking tank is easy to miss for a child who watches the plants. That is the lesson, and Pilar says it aloud.
- When the child presses late, the drinking tank is under its line and the water has a cross, as the model says.

## The proud test, round 1

- **Is the level long enough?** Yes.
- **Does it need more activities or scenes?** No.
- **Are you proud of your work?** Yes.
- **Are you impressed by the experience a child will have?** Yes. The tank goes down while the score goes up, and the child is the one who sees it.

## The round after the review (`../../game/PROUD-PLAN.md`)

- Pilar speaks at sol 12 and Florence gives the two readings at sol 14. Sols 11 to 20 take 2.5 seconds each on a first trial and 1.25 on a repeat, and the others 1.5 and 0.75. The model is unchanged.
- The sol of the child's click is the one that is recorded, and no more water leaves the drinking tank while the sols are stopped.
- "Drinking tank" stands under the tank's figure, Emeka's bubble has a tail, and the opened Frame has names on its cards.
- A tap stands above the drinking tank and a leaf above the greenhouse tank on every board and card.
- The four marks stand beside their evidence, the twelve plates lean on a rack, and the people's faces fit the marks.
- While the comparing board is open, nothing has the turning outline until a card with a tick has been clicked. The two halves have the titles W184a and W184b.

The runs after these changes were the sample path at 1280 by 720 and at 1366 by 768, and the `--again` and `--feed` paths and the careful play with the mouse at 1280 by 720. The last run of each found no fault in this level. The scripts check at each picture that nothing is cut off, that at most one thing has the turning outline, that no note, bubble or button lies over a ring, and that every ring grows under the pointer.

## Pictures above 0.10 per cent in the colour check

The run is `pictures/play-sample-1280x720-20261223-165638/`. The cut-outs are in `pictures/colour-cut-outs/`. The review said to repair none of them in this round.

| Picture | Per cent | Place | Cut-out |
|---|---|---|---|
| 01-told-1.jpg | 0.22 | near 220 across and 180 down | `01-told-1.jpg` |
| 02-told-2.jpg | 0.24 | near 220 across and 180 down | `02-told-2.jpg` |
| 03-told-3.jpg | 0.23 | near 220 across and 180 down | `03-told-3.jpg` |
| 05-start.jpg | 0.23 | near 220 across and 180 down | `05-start.jpg` |
| 06-sol-9.jpg | 0.12 | near 220 across and 140 down | `06-sol-9.jpg` |
| 07-sol-12.jpg | 0.13 | near 220 across and 140 down | `07-sol-12.jpg` |
| 08-ring-under-the-pointer.jpg | 0.15 | near 220 across and 140 down | `08-ring-under-the-pointer.jpg` |
| 10-look-pipe.jpg | 0.14 | near 220 across and 140 down | `10-look-pipe.jpg` |
| 11-frame.jpg | 0.37 | near 220 across and 180 down | `11-frame.jpg` |
| 12-card.jpg | 0.37 | near 220 across and 180 down | `12-card.jpg` |
| 13-sol-16.jpg | 0.14 | near 220 across and 140 down | `13-sol-16.jpg` |
| 14-sol-20.jpg | 0.14 | near 220 across and 140 down | `14-sol-20.jpg` |
| 15-evidence.jpg | 0.19 | near 900 across and 60 down | `15-evidence.jpg` |
| 16-note-water.jpg | 0.16 | near 900 across and 60 down | `16-note-water.jpg` |
| 17-note-plants.jpg | 0.14 | near 940 across and 60 down | `17-note-plants.jpg` |
| 18-marks.jpg | 0.10 | near 620 across and 180 down | `18-marks.jpg` |
| 19-compare.jpg | 0.14 | near 900 across and 60 down | `19-compare.jpg` |
| 20-next-season.jpg | 0.14 | near 900 across and 60 down | `20-next-season.jpg` |
| 21-pointed-food.jpg | 0.14 | near 900 across and 60 down | `21-pointed-food.jpg` |
| 22-pointed.jpg | 0.14 | near 900 across and 60 down | `22-pointed.jpg` |
| 23-end.jpg | 0.15 | near 900 across and 60 down | `23-end.jpg` |
