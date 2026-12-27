# The closing: the builder's notes

## The files

`index.html` is the page, `level.css` its look and `level.js` the dome at sunrise, the reply from Earth, the Mission Debrief, the three questions, the reveal and the last picture. The questions use the shared `../../../debrief/`, and the reveal uses `../../../mars-chapter/shell/`. `play.mjs` plays the story (`--plain` with an empty record, `--size=1366`), `mouse.mjs` plays by the mouse alone (`--careless`), `quiz-check.mjs` runs the shared check of the three questions, and `shot.mjs` takes the pictures of every `?at=` name. The port is 9409.

## The "Finished when" list

1. The three faces are at their size in sunrise light, and the Garden's glow is in the child's colour (`reply-a` to `reply-c`, `debrief`).
2. Each of the three replies from Earth shows with Noor's bubble clear of the top strip.
3. The debrief's cards are made from the record. Two different records are the careful play and the careless play of the joined game. The board stops above Florence's band.
4. Each question's evidence is whole and readable at its natural size, and the answers are beside it. `quiz-check.mjs` measured this at 1280 by 720 and at 1366 by 768.
5. Each question's "shown" state moves the evidence as written.
6. With an empty record the questions use the sample week's evidence. The play with an empty record answers the first question and then skips the other two (`--plain`), so the second and third were not seen in that play.
7. The reveal is seen with the stamp and without it, with no empty place in the second.
8. The last picture holds the red point in the middle, with the Earth's rim below.

The crystal's screen in the second question is drawn 174 pixels wide, so that its figures can be read at 14 pixels.

The Mission Debrief's board was moved to the right, clear of the round map button, after the 1280 story in the table. The later whole play of the joined game shows it.

## The proud test, one round, as a child of 10 or 11 would see the contact sheets

- **Is it long enough?** Yes. It is planned at two to three minutes, and the class then has its two minutes of discussion.
- **Does it need more activities or scenes?** No.
- **Am I proud of it?** Yes for the sunrise, the reply and the red point of Mars. The Mission Debrief is the fullest page of words in the game.
- **Am I impressed by the experience a child will have?** Mostly. The record of the child's own week makes the pages theirs.

## The pictures and the runs

All are in `pictures/`, and each folder has its own `sheet.jpg` and `log.txt` (the questions have `sheet-one-sheet.jpg`). Every run in this table ended at the last step with no page errors.

| Run | 1280 by 720 | 1366 by 768 |
|---|---|---|
| The steps by their names | `ats-1280x720-20261223-002459` |  |
| The story | `play-sample-1280x720-20261223-042015` | `play-sample-1366x768-20261223-095211` |
| The story with an empty record | `play-plain-1280x720-20261223-134618` |  |
| The mouse alone, careless | `mouse-careless-1280x720-20261223-035652` |  |
| The three questions | `quiz-1280x720-20261223-004410` |  |

Counts in the last story: 4 presses that only move on, 3 decisions and 2 presses of "Next". The level's own clock read 227 seconds at the end, with the held pages left out. The longest time with nothing to do was measured at 10.5 seconds on this slow machine, which draws about one picture a second; the taking of pictures is part of that figure.

## Not checked

The second and third questions with an empty record, the movement of the sunrise, the sounds, and the length with a real child.

## Changed on 23 December 2026

The proud plan's changes to this level are listed in `../../game/NOTES.md`, "Proud plan carried out". Where the text above differs, that list holds. The play after the changes is `play-sample-1280x720-20261223-170143`, which reached the last step with no page errors.
