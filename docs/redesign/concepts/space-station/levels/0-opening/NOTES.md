# The opening: the builder's notes

## The files

`index.html` is the page and `level.css` its look. `arrive.js` holds the title, the world map with its sign in the sky, and the ride, which come from the shared world module. `level.js` holds the Hub, the three small jobs, the board and the Garden's colour. `play.mjs` plays the story (`--ride` from the title, `--careless`, `--size=1366`), `mouse.mjs` plays by the mouse alone (`--careless`), and `shot.mjs` takes the pictures of every `?at=` name. The port is 9401.

## The "Finished when" list

1. The sign in the sky is on the screen when Florence asks for a click, and not before (`map`, `sign`).
2. The ride runs from the pad to the hatch with W-O3 in the band throughout. The first part is the shared world's own picture of Kestrel climbing, in which the smoke is large and the capsule soon leaves the picture (`ride-1`).
3. All three people are at their sizes, and Noor is the other way up.
4. Each of the nine results shows what the brief's numbers say, with the strip under it. The nine are among the steps by their names.
5. Bobbin's stop at the bag shows its stop sign and both pictures on its screen (`bag-robot-stops`).
6. The model of the Garden changes with every colour and emblem, and no colour is yellow.
7. The teammate buttons never have the turning outline.
8. No pressable thing is in the top strip or the bottom strip of the Hub, and the map button's corner is clear.

## The proud test, one round, as a child of 10 or 11 would see the contact sheets

- **Is it long enough?** Yes. It is planned at four and a half minutes, and it holds a ride, three jobs and a choice of colour.
- **Does it need more activities or scenes?** No.
- **Am I proud of it?** Yes for the Hub, where the bolts, the bag and the gauges are each their own small game. The start of the ride is the weakest picture.
- **Am I impressed by the experience a child will have?** Yes for what pictures can show: catching the floating things and seeing Bobbin stop at the same job.

## The pictures and the runs

All are in `pictures/`, and each folder has its own `sheet.jpg` and `log.txt`. Every run in this table ended at the last step with no page errors.

| Run | 1280 by 720 | 1366 by 768 |
|---|---|---|
| The steps by their names | `ats-1280x720-20261222-232641` |  |
| The story | `play-sample-1280x720-20261223-084139` |  |
| The story with the ride | `play-ride-1280x720-20261223-020702` | `play-ride-1366x768-20261223-094056` |
| Careless | `play-careless-1280x720-20261223-124726` |  |
| The mouse alone, careless | `mouse-careless-1280x720-20261223-131025` |  |

Counts in the last story: 3 presses that only move on, 6 decisions and 4 presses of "Next". The level's own clock read 354 seconds at the end, with the held pages left out. The longest time with nothing to do was measured at 8.6 seconds on this slow machine, which draws about one picture a second; the taking of pictures is part of that figure.

## Not checked

The smoothness of the ride, the sounds, and the length with a real child.
