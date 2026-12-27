# City Crisis: notes for whoever works on this level next

- **What it is made of.** `level.js` holds the steps, and the other scripts the battery store, the plates, the wheel and the films. The other two crises (water and a second dusty night) are offered after the storm.
- **Every outcome** comes from the models in `../../city/`, every discovery from `../../city/earned.js`, and the record is kept by `../../city/record.js`. `words.js` is a word-for-word copy of the writer's sentences and is made by a script, so no sentence is changed there.
- **Checking.** `node shot.mjs --all --both` makes a picture of every state at 1280 by 720 and at 1366 by 768, compares the words of the two sets and prints any fault. `node play.mjs 1280x720` plays the level with the mouse alone, and `node mouse.mjs 1280x720` plays it carelessly. All three use port 9503 and write to a new folder in `pictures/`. A slow page is not a fault.
- **In the joined game** (`../../game/`) the page stands in a frame. It posts `end` when its record is kept, `map` when the round map button is pressed, and `next` when the last button is pressed.
- **The last runs.** whole play at 1280x720: `pictures/play-all-1280x720-20261223T080744/sheet.jpg`; whole play at 1366x768: `pictures/play-all-1366x768-20261224T031353/sheet.jpg`; careless mouse at 1280x720: `pictures/mouse-1280x720-20261224T003420/sheet.jpg`; careless mouse at 1366x768: `pictures/mouse-1366x768-20261224T000110/sheet.jpg`; every state at 1280x720: `pictures/judge-1280x720-20261223T192009/sheet.jpg`; every state at 1366x768: `pictures/judge-1366x768-20261223T192009/sheet.jpg`. The sample path was also played inside the joined game at both sizes (`../../game/pictures/`).

## Proud plan carried out (`../../game/PROUD-PLAN.md`)

- The count strip counts every home that has light that evening for any part of it, so the plan in which all take turns reads 50 of 50. A second line of 15 pixels (W-C1) says how many take turns. In the water shortage the figure is still the homes with a wagon of their own, and the second line counts the homes with half water. `../../city/storm-model.js` is unchanged; the count is worked out in `level.js`.
- The first evening of Noor's and of Dalia's plan has its own sentence in each of the three crises (W-C2, W-C3).
- **A changed figure.** The string of earlier plans starts at 46 per cent when there are one or two of them, and each is 5.5 per cent wide (it was 8.75). With three to five each is 3.75 per cent wide and the string starts at 45.4 to 37.4 per cent, because the measure board begins at 58 per cent. The discovery slip ends at 36 per cent, so it covers none of them.
- The lamps of the measure board: lit is a filled teal disc with a pale ring, unlit an empty ring.
