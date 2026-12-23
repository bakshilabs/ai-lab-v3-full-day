# The final challenge: notes for whoever works on this level next

- **What it is made of.** `scene.js` holds the places of the day, `level.js` the five events and the result, and the rule book on the wall is the one of level 5.
- **The kept day** also leaves five small pictures on the device (`marsmayor.daypics.v1`) for the first card of the debrief. Keeping a day completes the mission.
- **Every outcome** comes from the models in `../../city/`, every discovery from `../../city/earned.js`, and the record is kept by `../../city/record.js`. `words.js` is a word-for-word copy of the writer's sentences and is made by a script, so no sentence is changed there.
- **Checking.** `node shot.mjs --all --both` makes a picture of every state at 1280 by 720 and at 1366 by 768, compares the words of the two sets and prints any fault. `node play.mjs 1280x720` plays the level with the mouse alone, and `node mouse.mjs 1280x720` plays it carelessly. All three use port 9507 and write to a new folder in `pictures/`. A slow page is not a fault.
- **In the joined game** (`../../game/`) the page stands in a frame. It posts `end` when its record is kept, `map` when the round map button is pressed, and `next` when the last button is pressed.
