# Station Expansion Day: the builder's notes

## The files

`index.html` is the page, `level.css` its look and `level.js` the day and its steps, with the numbers of `../../station/day-model.js`. The whole station is `../../station/wide.js` and the spilled things are `../../station/drift.js`. `play.mjs` plays the story (`--careless`, `--again`, `--size=1366`), `mouse.mjs` plays by the mouse alone (`--careless`), and `shot.mjs` takes the pictures of every `?at=` name. The port is 9407.

## The "Finished when" list

1. Every ring that shows is whole and has its name beside it. The rings are at least 110 pixels from each other.
2. The porthole shows the right teammate as soon as a job is given.
3. The clock and the Sun move on while a job waits, and the story checks that the clock stands still on "Pause" (`paused`, and the line in `log.txt`). It also stands still at the held places. The five sunrises of the sleep are counted by five small Suns.
4. Each kind of stop shows its sign, its bubble and Florence's sentence (the careless run and the steps by their names).
5. The Garden wears the colour and emblem from the record.
6. The carrying is seen at its start, middle and end.
7. Both endings of the hose reach the last picture, and that line of the result has neither a tick nor a cross.
8. The last picture has all three of the crew at their size (`lit`).
9. The mission is recorded as complete before the result shows. The log of each run prints the stored value.
10. `mouse.mjs` plays the day with the real mouse, including the catches and the grip.

## Repairs made after the pictures were looked at

A ring that was clicked while Florence's page about the spilled bag was held took "Next" away, and the day could not go on. The rings now rest while a page is held.

## The proud test, one round, as a child of 10 or 11 would see the contact sheets

- **Is it long enough?** Yes. The day holds eight jobs, six catches, one grip, a choice with no right answer and a night.
- **Does it need more activities or scenes?** No. It is the fullest part of the game.
- **Am I proud of it?** Yes for the whole station in one picture, the Garden's journey along its path and the last picture.
- **Am I impressed by the experience a child will have?** Mostly. Many rings and names show at once in the middle of the day, and a child may need "Pause" to read them. The story shows that nothing is lost by waiting except time.

## The pictures and the runs

All are in `pictures/`, and each folder has its own `sheet.jpg` and `log.txt`. Every run in this table ended at the last step with no page errors.

| Run | 1280 by 720 | 1366 by 768 |
|---|---|---|
| The steps by their names | `ats-1280x720-20261222-235213` |  |
| The story | `play-sample-1280x720-20261223-033702` | `play-sample-1366x768-20261223-092942` |
| Careless | `play-careless-1280x720-20261223-132812` |  |
| Played again after the end | `play-again-1280x720-20261223-150510` |  |
| The mouse alone, careless | `mouse-careless-1280x720-20261223-034638` |  |

Counts in the last story: 2 presses that only move on, 18 decisions and 5 presses of "Next". The level's own clock read 403 seconds at the end, with the held pages left out. The longest time with nothing to do was measured at 27.6 seconds on this slow machine, which draws about one picture a second; the taking of pictures is part of that figure.

## Not checked

The pace of the day at 60 pictures a second, the sounds, and the length with a real child.

## Changed on 23 December 2026

The proud plan's changes to this level are listed in `../../game/NOTES.md`, "Proud plan carried out". Where the text above differs, that list holds. The play after the changes is `play-sample-1280x720-20261223-163130`, which reached the last step with no page errors.
