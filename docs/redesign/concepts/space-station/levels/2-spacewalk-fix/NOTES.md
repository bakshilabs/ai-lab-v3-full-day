# Spacewalk Fix: the builder's notes

## The files

`index.html` is the page, `level.css` its look and `level.js` the place and the steps, with the numbers of `../../station/walk-model.js`. `play.mjs` plays the story (`--careless`, `--again`, `--size=1366`), `mouse.mjs` plays by the mouse alone (`--careless`), and `shot.mjs` takes the pictures of every `?at=` name. The port is 9403.

## The "Finished when" list

1. Zara is at her size at the left handhold and a little smaller at the right and top ones, her face shows through the visor, and both tethers are in the picture (`look-stub`, `look-bracket`, `look-edge` in the story).
2. Bobbin's screen shows the diagram beside what it sees at the stop (`bobbin-stops`).
3. Each close look opens in the evidence column and covers no handhold, tool or slot.
4. The lines of the numbers that the story and the careless run reach play as written: the spanner, the pliers twice, Zara given both jobs, the matched pair, the tape, the strap and the clamp. `station/model-check.mjs` checks every line of the table.
5. Zara's glove is marked, she says so calmly, and nothing turns red all over (`tried-zara-both`).
6. The tool row never shows more than three plates.
7. The low sunlight is pink-white.
8. `mouse.mjs` does the whole repair with the real mouse. The careful run clicks a thing and then its place, and the careless run drags.

## Repairs made after the pictures were looked at

Bobbin now stands to the right of Zara when it measures the corner, because her body hid the figure on its screen. The small pictures of the things already tried have more room between them. A double click on "Ask Bobbin to start" no longer presses "Pause", which comes into the same place.

## The proud test, one round, as a child of 10 or 11 would see the contact sheets

- **Is it long enough?** Probably yes. It has the most steps of the five mini-games, with three separate repairs. No child has played it.
- **Does it need more activities or scenes?** No. Looking, choosing a tool, sharing a job between two teammates and fixing a corner are four different things to do.
- **Am I proud of it?** Mostly. The light, the tethers and the stop at the third bolt read well. Zara's face is seen from the side or in shadow in several steps at the right handhold.
- **Am I impressed by the experience a child will have?** Partly. The sentence in the band stays the same through the whole corner repair, because no other sentence is written for it, so the picture has to carry that part alone.

## The pictures and the runs

All are in `pictures/`, and each folder has its own `sheet.jpg` and `log.txt`. Every run in this table ended at the last step with no page errors.

| Run | 1280 by 720 | 1366 by 768 |
|---|---|---|
| The steps by their names | `ats-1280x720-20261222-230006` |  |
| The story | `play-sample-1280x720-20261223-081044` | `play-sample-1366x768-20261223-083538` |
| Careless | `play-careless-1280x720-20261223-100631` |  |
| Played again after the end | `play-again-1280x720-20261223-101037` |  |
| The mouse alone, careless | `mouse-careless-1280x720-20261223-013405` |  |

Counts in the last story: 5 presses that only move on, 25 decisions and 5 presses of "Next". The level's own clock read 341 seconds at the end, with the held pages left out. The longest time with nothing to do was measured at 19.4 seconds on this slow machine, which draws about one picture a second; the taking of pictures is part of that figure.

## Not checked

The smoothness of the movement, the sounds, and the length with a real child.

## Changed on 23 December 2026

The proud plan's changes to this level are listed in `../../game/NOTES.md`, "Proud plan carried out". Where the text above differs, that list holds. The play after the changes is `play-sample-1280x720-20261223-162505`, which reached the last step with no page errors.
