# Resident Revolt: notes for whoever works on this level next

- **What it is made of.** `scene.js` is the square in the early light, the residents and the two films of a week; `boards.js` is everything that lies over the picture (the map board, Abacus's strip, the rule with its two gaps, the notebook and the earlier tries); `level.js` holds the steps.
- **Every outcome** comes from the models in `../../city/`, every discovery from `../../city/earned.js`, and the record is kept by `../../city/record.js`. `words.js` is a word-for-word copy of the writer's sentences and is made by a script, so no sentence is changed there.
- **Checking.** `node shot.mjs --all --both` makes a picture of every state at 1280 by 720 and at 1366 by 768, compares the words of the two sets and prints any fault. `node play.mjs 1280x720` plays the level with the mouse alone, and `node mouse.mjs 1280x720` plays it carelessly. All three use port 9504 and write to a new folder in `pictures/`. A slow page is not a fault.
- **In the joined game** (`../../game/`) the page stands in a frame. It posts `end` when its record is kept, `map` when the round map button is pressed, and `next` when the last button is pressed.
- **The last runs.** whole play at 1280x720: `pictures/play-all-1280x720-20261223T100711/sheet.jpg`; whole play at 1366x768: `pictures/play-all-1366x768-20261224T032854/sheet.jpg`; careless mouse at 1280x720: `pictures/mouse-1280x720-20261223T103445/sheet.jpg`; careless mouse at 1366x768: `pictures/mouse-1366x768-20261223T235722/sheet.jpg`; every state at 1280x720: `pictures/judge-1280x720-20261223T041603/sheet.jpg`; every state at 1366x768: `pictures/judge-1366x768-20261223T041603/sheet.jpg`. The sample path was also played inside the joined game at both sizes (`../../game/pictures/`).

## Proud plan carried out (`../../game/PROUD-PLAN.md`)

- After a result the rings lie 26 pixels lower.
- The band of two holds two horns of three blocks (`#c89a4a`) to the mouth when the bunting goes up. **A changed place.** The two players stood behind Dr Mei and Leila, where no horn could be seen, so for that picture they step out to the right of Leila.
