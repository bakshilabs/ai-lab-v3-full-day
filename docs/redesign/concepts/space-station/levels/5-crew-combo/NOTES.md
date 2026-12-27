# Crew Combo: the builder's notes

## The files

`index.html` is the page, `level.css` its look and `level.js` the board, the practice run and the steps, with the numbers of `../../station/crew-model.js`. The practice run is shown in `../../station/wide.js`. `play.mjs` plays the story (`--careless`, `--again`, `--size=1366`), `mouse.mjs` plays by the mouse alone (`--careless`), and `shot.mjs` takes the pictures of every `?at=` name. The port is 9406.

## The "Finished when" list

1. All six cards and all three lanes are whole on the screen, and the evidence column is clear of them.
2. Every card's back can be read (`card-back`, and the backs in the story).
3. Each teammate can be found in the wide view through the run, in day and in night, and the Sun is rising again at 90:00 (`run-0`, `run-45`, `run-75`, `run-90`).
4. A stopped job, a waiting job and an idle teammate can be seen in one picture (`run-stop`).
5. The strip's bars are to scale and carry their minutes, and two strips fit one above the other (`two-strips`).
6. The orbit clock shows figures.
7. Florence's sentence after a run gives counts and never says which card to move.
8. `mouse.mjs` lays the plan by clicks in the careful run and by drags in the careless one.

The first run lasts 18 seconds and every later one 9 seconds. The pages before the board are five and not four, because the two rules about working at the same time would not fit on one page.

## The proud test, one round, as a child of 10 or 11 would see the contact sheets

- **Is it long enough?** Yes. A child makes at least two plans and watches at least one whole orbit.
- **Does it need more activities or scenes?** No. The board and the practice run take turns, so the child sees both the plan and what it does.
- **Am I proud of it?** Yes for the practice run and the two strips. The board itself is still a board, although the three people beside it are large and look at each card.
- **Am I impressed by the experience a child will have?** Partly. The brief warns that this level could feel like a worksheet, and only a child can say whether the practice run is enough to prevent that.

## The pictures and the runs

All are in `pictures/`, and each folder has its own `sheet.jpg` and `log.txt`. Every run in this table ended at the last step with no page errors. When the level is opened by itself, the Crew Board has headings and no cards, because the cards come from the levels played before it; the joined game's pictures show them.

| Run | 1280 by 720 | 1366 by 768 |
|---|---|---|
| The steps by their names | `ats-1280x720-20261223-004112` |  |
| The story | `play-sample-1280x720-20261223-082128` | `play-sample-1366x768-20261223-091654` |
| Careless | `play-careless-1280x720-20261223-130257` |  |
| Played again after the end | `play-again-1280x720-20261223-131430` |  |
| The mouse alone, careless | `mouse-careless-1280x720-20261223-022930` |  |

Counts in the last story: 4 presses that only move on, 12 decisions and 5 presses of "Next". The level's own clock read 304 seconds at the end, with the held pages left out. The longest time with nothing to do was measured at 48.1 seconds on this slow machine, which draws about one picture a second; the taking of pictures is part of that figure.

## Not checked

The smoothness of the movement, the sounds, and the length with a real child.

## Changed on 23 December 2026

The proud plan's changes to this level are listed in `../../game/NOTES.md`, "Proud plan carried out". Where the text above differs, that list holds. The play after the changes is `play-sample-1280x720-20261223-164123`, which reached the last step with no page errors.
