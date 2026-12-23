# My Mars City: notes for whoever works on this level next

- **What it is made of.** `settlement.js` is the plot, the squares, the trams and the residents; `pieces.js` is every piece that can be put down; `level.js` holds the tray, the ring round a chosen piece, the signpost and the saved settlement.
- **Its own memory** is `marsmayor.creative.v1`. Nothing here changes the mission's record, and a new game never clears it.
- **Every outcome** comes from the models in `../../city/`, every discovery from `../../city/earned.js`, and the record is kept by `../../city/record.js`. `words.js` is a word-for-word copy of the writer's sentences and is made by a script, so no sentence is changed there.
- **Checking.** `node shot.mjs --all --both` makes a picture of every state at 1280 by 720 and at 1366 by 768, compares the words of the two sets and prints any fault. `node play.mjs 1280x720` plays the level with the mouse alone, and `node mouse.mjs 1280x720` plays it carelessly. All three use port 9508 and write to a new folder in `pictures/`. A slow page is not a fault.
- **In the joined game** (`../../game/`) the page stands in a frame. It posts `end` when its record is kept, `map` when the round map button is pressed, and `next` when the last button is pressed.
