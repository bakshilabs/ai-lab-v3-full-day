# The closing: notes for whoever works on this level next

- **What it is made of.** `scene.js` is the roof terrace in the blue sunset, the postcard's camera and the coming of the stars; `pics.js` draws the cards of the debrief and the evidence of the three questions; `level.js` holds the steps. The debrief, the questions, the badge and the postcard are the shared parts.
- **`seeds.mjs`** holds the record of the careful path of every level, for the plays.
- **Every outcome** comes from the models in `../../city/`, every discovery from `../../city/earned.js`, and the record is kept by `../../city/record.js`. `words.js` is a word-for-word copy of the writer's sentences and is made by a script, so no sentence is changed there.
- **Checking.** `node shot.mjs --all --both` makes a picture of every state at 1280 by 720 and at 1366 by 768, compares the words of the two sets and prints any fault. `node play.mjs 1280x720` plays the level with the mouse alone, and `node mouse.mjs 1280x720` plays it carelessly. All three use port 9509 and write to a new folder in `pictures/`. A slow page is not a fault.
- **In the joined game** (`../../game/`) the page stands in a frame. It posts `end` when its record is kept, `map` when the round map button is pressed, and `next` when the last button is pressed.
