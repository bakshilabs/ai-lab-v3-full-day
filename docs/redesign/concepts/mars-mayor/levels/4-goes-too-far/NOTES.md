# Abacus Goes Too Far: notes for whoever works on this level next

- **What it is made of.** `scene.js` holds the two absurd mornings, the glide along the message tube and the Rule Room; `level.js` holds the steps, the order roll, the bench and the result.
- **The two halves of the result** are photographs of the square, taken at the end of each run. The easel with its count of 300 litres is put away after the first morning, because the count of the new morning stands under the pictures.
- **Every outcome** comes from the models in `../../city/`, every discovery from `../../city/earned.js`, and the record is kept by `../../city/record.js`. `words.js` is a word-for-word copy of the writer's sentences and is made by a script, so no sentence is changed there.
- **Checking.** `node shot.mjs --all --both` makes a picture of every state at 1280 by 720 and at 1366 by 768, compares the words of the two sets and prints any fault. `node play.mjs 1280x720` plays the level with the mouse alone, and `node mouse.mjs 1280x720` plays it carelessly. All three use port 9505 and write to a new folder in `pictures/`. A slow page is not a fault.
- **In the joined game** (`../../game/`) the page stands in a frame. It posts `end` when its record is kept, `map` when the round map button is pressed, and `next` when the last button is pressed.
