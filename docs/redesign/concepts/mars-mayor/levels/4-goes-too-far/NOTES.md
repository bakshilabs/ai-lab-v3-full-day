# Abacus Goes Too Far: notes for whoever works on this level next

- **What it is made of.** `scene.js` holds the two absurd mornings, the glide along the message tube and the Rule Room; `level.js` holds the steps, the order roll, the bench and the result.
- **The two halves of the result** are photographs of the square, taken at the end of each run. The easel with its count of 300 litres is put away after the first morning, because the count of the new morning stands under the pictures.
- **Every outcome** comes from the models in `../../city/`, every discovery from `../../city/earned.js`, and the record is kept by `../../city/record.js`. `words.js` is a word-for-word copy of the writer's sentences and is made by a script, so no sentence is changed there.
- **Checking.** `node shot.mjs --all --both` makes a picture of every state at 1280 by 720 and at 1366 by 768, compares the words of the two sets and prints any fault. `node play.mjs 1280x720` plays the level with the mouse alone, and `node mouse.mjs 1280x720` plays it carelessly. All three use port 9505 and write to a new folder in `pictures/`. A slow page is not a fault.
- **In the joined game** (`../../game/`) the page stands in a frame. It posts `end` when its record is kept, `map` when the round map button is pressed, and `next` when the last button is pressed.
- **The last runs.** whole play at 1280x720: `pictures/play-all-1280x720-20261223T220629/sheet.jpg`; whole play at 1366x768: `pictures/play-all-1366x768-20261224T035112/sheet.jpg`; careless mouse at 1280x720: `pictures/mouse-1280x720-20261223T121900/sheet.jpg`; careless mouse at 1366x768: `pictures/mouse-1366x768-20261224T000729/sheet.jpg`; every state at 1280x720: `pictures/judge-1280x720-20261223T182837/sheet.jpg`; every state at 1366x768: `pictures/judge-1366x768-20261223T182837/sheet.jpg`. The sample path was also played inside the joined game at both sizes (`../../game/pictures/`).

## Proud plan carried out (`../../game/PROUD-PLAN.md`)

- No sign plate of Mayor for a Day is shown in the square, and the board with the litres is back at the brief's place.
- **Changed figures.** Slip 6 and its runner stand about 1.1 metres further left and 1.1 metres further back (the plan's 1.5 metres to the left would have covered slip 1), and runner 1 stands 0.65 metres further left.
- The icons and crosses in the left picture of the result were Abacus's turned-over board. It is hidden while that picture is taken.
- The hens have their own picture (`hen` in `../../city/emblems.js`) in place of the home.
- The cuts use the shared `cutter` (see Mayor for a Day).
