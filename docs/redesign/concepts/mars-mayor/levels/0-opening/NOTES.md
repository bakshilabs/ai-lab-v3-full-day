# The opening: notes for whoever works on this level next

- **What it is made of.** `steps.js` is the journey and the Town Hall steps, `ride.js` the tram and its camera, `route.js` the line it follows with its own travel tests, `briefing.js` the approved words, and `level.js` the order of the steps.
- **Opened again from its signboard** (`?again=1`) it goes straight to the flag, with the present flag on the pole.
- **Every outcome** comes from the models in `../../city/`, every discovery from `../../city/earned.js`, and the record is kept by `../../city/record.js`. `words.js` is a word-for-word copy of the writer's sentences and is made by a script, so no sentence is changed there.
- **Checking.** `node shot.mjs --all --both` makes a picture of every state at 1280 by 720 and at 1366 by 768, compares the words of the two sets and prints any fault. `node play.mjs 1280x720` plays the level with the mouse alone, and `node mouse.mjs 1280x720` plays it carelessly. All three use port 9501 and write to a new folder in `pictures/`. A slow page is not a fault.
- **In the joined game** (`../../game/`) the page stands in a frame. It posts `end` when its record is kept, `map` when the round map button is pressed, and `next` when the last button is pressed.
- **The last runs.** whole play at 1280x720: `pictures/play-1280x720-20261224T042752/sheet.jpg`; whole play at 1366x768: `pictures/play-1366x768-20261224T043140/sheet.jpg`; careless mouse at 1280x720: `pictures/mouse-1280x720-20261223T173817/sheet.jpg`; careless mouse at 1366x768: `pictures/mouse-1366x768-20261224T002559/sheet.jpg`; every state at 1280x720: `pictures/judge-1280x720-20261223T205911/sheet.jpg`; every state at 1366x768: `pictures/judge-1366x768-20261223T205911/sheet.jpg`. The sample path was also played inside the joined game at both sizes (`../../game/pictures/`).

## Proud plan carried out (`../../game/PROUD-PLAN.md`)

- The small button that leaves the tram ride has its written words (W-N1).
