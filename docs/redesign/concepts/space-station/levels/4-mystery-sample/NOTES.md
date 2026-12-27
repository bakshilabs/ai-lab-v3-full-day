# Mystery Sample: the builder's notes

## The files

`index.html` is the page, `level.css` its look and `level.js` the Lab, the tests, the drawers and the steps, with the numbers of `../../station/sample-model.js`. `play.mjs` plays the story (`--careless`, `--again`, `--size=1366`), `mouse.mjs` plays by the mouse alone (`--careless`), and `shot.mjs` takes the pictures of every `?at=` name. The port is 9405.

## The "Finished when" list

1. Noor is at her size. While a sample is handled she drifts to the box and puts a hand into its port, both gloves reach the bulb inside, and then she drifts back so that the Sorter's figures can be read (`crystal-folds`, `crystal-next-step`).
2. The Sorter's five counts and percentages for the seventh jar can be read (`seventh`).
3. The cells of the test card fill with the pictures of the table (`full` among the steps by their names).
4. The bubbles cling to the sample in the water (`crystal-next-step`).
5. The test card and the question cards cover no jar, tool or box. The card does cover the Lab's round window from the first test onwards.
6. The three drawer buttons never have the turning outline.
7. Both wrong drawers give the sample back with its evidence (the story and the careless run).
8. `mouse.mjs` makes every test by click in the careful run and by drag in the careless one.
9. The figures of the Sorter's screen can be read at both sizes, and the smaller samples can still be seen in the bulb. The folding of the row was seen in one picture of each run and not in three.

## Repairs made after the pictures were looked at

Noor's arms ended in front of the Sorter's figures and never reached the gloves; this is repaired as item 1 describes. On the page that asks the child to click a jar and a tool, the jars and tools did not answer, because the pages took every press. That was a fault in `station/level.js` and is repaired for every level. Noor's bubble at the new drawer now stands beside the discovery's slip and not under it.

## The proud test, one round, as a child of 10 or 11 would see the contact sheets

- **Is it long enough?** Yes for a child who tests, and short for a child who chooses the new drawer at once, which the brief allows.
- **Does it need more activities or scenes?** No. The four tests, the two drawers that give the sample back and the question to the scientists are different from each other.
- **Am I proud of it?** Yes for the box, the bubbles and the test card. The words in the card's first column are small and close together, though none is under 14 pixels.
- **Am I impressed by the experience a child will have?** Yes for what pictures can show. The level asks for more reading than the others.

## The pictures and the runs

All are in `pictures/`, and each folder has its own `sheet.jpg` and `log.txt`. Every run in this table ended at the last step with no page errors.

| Run | 1280 by 720 | 1366 by 768 |
|---|---|---|
| The steps by their names | `ats-1280x720-20261223-015647` |  |
| The story | `play-sample-1280x720-20261223-080555` | `play-sample-1366x768-20261223-085829` |
| Careless | `play-careless-1280x720-20261223-122357` |  |
| Played again after the end | `play-again-1280x720-20261223-123718` |  |
| The mouse alone, careless | `mouse-careless-1280x720-20261223-015923` |  |

Counts in the last story: 3 presses that only move on, 10 decisions and 7 presses of "Next". The level's own clock read 350 seconds at the end, with the held pages left out. The longest time with nothing to do was measured at 21.3 seconds on this slow machine, which draws about one picture a second; the taking of pictures is part of that figure.

## Not checked

The smoothness of the movement, the sounds, and the length with a real child.
