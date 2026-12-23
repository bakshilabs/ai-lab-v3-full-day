# Docking Duel: the builder's notes

## The files

`index.html` is the page, `level.css` its look and `level.js` the place, the docking screen and the steps, with the numbers of `../../station/dock-model.js`. `pilot.mjs` is the hand that flies for the scripts. `play.mjs` plays the story (`--careless`, `--again`, `--size=1366`), `mouse.mjs` plays by the mouse alone (`--careless`), and `shot.mjs` takes the pictures of every `?at=` name. The port is 9404.

## The "Finished when" list

1. Zara is at her size and her face is lit by the screen.
2. The trainer is drawn in thin blue-green lines with its word on the frame, and the real approach is a picture of the port, so the two cannot be mistaken for one another.
3. A puff moves the target as the numbers say. The proof is `station/model-check.mjs`; three pictures half a second apart were not taken, because this machine draws about one picture a second.
4. A diamond stands where a click brings the cross home, proved by the model and by the runs that dock by following the diamonds.
5. Autodock's bracket is on the blanket and not on the cross (`aim`, `twenty-metres`).
6. The close look and the contact prints stay in the evidence column.
7. "Take over" never has the turning outline.
8. `mouse.mjs` docks by hand with the real mouse and docks by following the diamonds.
9. The three figures on the frame can be read during an approach at both sizes, the tank's bar and figure agree, and a run that ends not docked shows its print with a cross and offers "Fly it again" (the careless run).

## The proud test, one round, as a child of 10 or 11 would see the contact sheets

- **Is it long enough?** Yes. The level's clock read more than five minutes with the held pages left out, though the hand that flew was a script's.
- **Does it need more activities or scenes?** No, but every step is in one room and in front of one screen. "Practise again" offers three other approaches.
- **Am I proud of it?** Yes for the two screens and the comparison of the paths. The prints are small, and a click makes one larger.
- **Am I impressed by the experience a child will have?** It cannot be told from pictures. The feel of the puffs decides this level, and nobody has flown it at normal speed.

## The pictures and the runs

All are in `pictures/`, and each folder has its own `sheet.jpg` and `log.txt`. Every run in this table ended at the last step with no page errors. The story is played at half speed, so that the script's clicks land between two pictures.

| Run | 1280 by 720 | 1366 by 768 |
|---|---|---|
| The steps by their names | `ats-1280x720-20261222-224554` |  |
| The story | `play-sample-1280x720-20261223-010151` | `play-sample-1366x768-20261223-084739` |
| Careless | `play-careless-1280x720-20261223-102030` |  |
| Played again after the end | `play-again-1280x720-20261223-115209` |  |
| The mouse alone, careless | `mouse-careless-1280x720-20261223-011501` |  |

Counts in the last story: 5 presses that only move on, 5 decisions and 5 presses of "Next". The level's own clock read 272 seconds at the end, with the held pages left out. The longest time with nothing to do was measured at 11 seconds on this slow machine, which draws about one picture a second; the taking of pictures is part of that figure.

## Not checked

The feel of the puffs at 60 pictures a second, which the brief names as the thing most likely to go wrong. The two centimetres a second for each puff are therefore as the brief gives them and have not been tuned by hand. The sounds and the length with a real child were not checked either.
