# Space Station Studio: the builder's notes

## The files

`index.html` is the page, `level.css` its look and `level.js` the station, the rooms, the things and the crew. `../../station/studio-model.js` holds the rules and the saving. `play.mjs` plays a child's building (`--life` for the pairings of people and rooms, `--size=1366`), `mouse.mjs` builds by the mouse alone, and `shot.mjs` takes the pictures of every `?at=` name. The port is 9408.

## The "Finished when" list

1. With eight rooms added, the whole station, the row of plates and the evidence column are on the screen and nothing covers anything (`filled`).
2. Rooms, things and people can be placed by drag and by a click on the plate and then on the place, with the real mouse.
3. The pairings of who and where show their own movement in the porthole (`--life`).
4. The station is seen in day and in night with its rooms lit. The people in lit rooms are lit too, which was repaired after the first pictures.
5. The card's three pictures colour in and plain out as rooms come and go, and nothing else on the screen marks the child's work.
6. The Studio is found as it was left after the page is loaded again, and "Start again" puts back the recorded station and clears nothing else. The log of the story prints the record before and after.
7. The Garden wears the child's colour and emblem, and no colour is yellow.

## The proud test, one round, as a child of 10 or 11 would see the contact sheets

- **Is it long enough?** Yes, because a child stops when the child likes.
- **Does it need more activities or scenes?** No. Building, furnishing and moving the crew are three kinds of play.
- **Am I proud of it?** Yes for the whole station with the child's own rooms, seen by night. The rooms are small, and the porthole has to show what the people do.
- **Am I impressed by the experience a child will have?** Mostly. The rooms that can be clicked have no yellow edge, so a child may not find at once that a room opens in the porthole.

## The pictures and the runs

All are in `pictures/`, and each folder has its own `sheet.jpg` and `log.txt`. Every run in this table ended at the last step with no page errors.

| Run | 1280 by 720 | 1366 by 768 |
|---|---|---|
| The steps by their names | `ats-1280x720-20261223-004336` |  |
| The story | `play-sample-1280x720-20261223-043136` | `play-sample-1366x768-20261223-095604` |
| The mouse alone | `mouse-careful-1280x720-20261223-035929` |  |

Counts in the last story: 0 presses that only move on, 0 decisions and 0 presses of "Next". The level's own clock read 110 seconds at the end, with the held pages left out. The longest time with nothing to do was measured at 0 seconds on this slow machine, which draws about one picture a second; the taking of pictures is part of that figure.

## Not checked

The feel of dragging at 60 pictures a second, the sounds, and whether saving after every change can be felt.

## Changed on 23 December 2026

The proud plan's changes to this level are listed in `../../game/NOTES.md`, "Proud plan carried out". Where the text above differs, that list holds. The play after the changes is `play-sample-1280x720-20261223-165204`, which reached the last step with no page errors.
