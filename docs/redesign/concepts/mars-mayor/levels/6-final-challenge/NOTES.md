# The final challenge: notes for whoever works on this level next

- **What it is made of.** `scene.js` holds the places of the day, `level.js` the five events and the result, and the rule book on the wall is the one of level 5.
- **The kept day** also leaves five small pictures on the device (`marsmayor.daypics.v1`) for the first card of the debrief. Keeping a day completes the mission.
- **Every outcome** comes from the models in `../../city/`, every discovery from `../../city/earned.js`, and the record is kept by `../../city/record.js`. `words.js` is a word-for-word copy of the writer's sentences and is made by a script, so no sentence is changed there.
- **Checking.** `node shot.mjs --all --both` makes a picture of every state at 1280 by 720 and at 1366 by 768, compares the words of the two sets and prints any fault. `node play.mjs 1280x720` plays the level with the mouse alone, and `node mouse.mjs 1280x720` plays it carelessly. All three use port 9507 and write to a new folder in `pictures/`. A slow page is not a fault.
- **In the joined game** (`../../game/`) the page stands in a frame. It posts `end` when its record is kept, `map` when the round map button is pressed, and `next` when the last button is pressed.
- **The last runs.** whole play at 1280x720: `pictures/play-all-1280x720-20261223T213658/sheet.jpg`; whole play at 1366x768: `pictures/play-all-1366x768-20261224T040247/sheet.jpg`; careless mouse at 1280x720: `pictures/mouse-1280x720-20261223T180656/sheet.jpg`; careless mouse at 1366x768: `pictures/mouse-1366x768-20261224T002021/sheet.jpg`; every state at 1280x720: `pictures/judge-1280x720-20261223T202731/sheet.jpg`; every state at 1366x768: `pictures/judge-1366x768-20261223T202731/sheet.jpg`. The sample path was also played inside the joined game at both sizes (`../../game/pictures/`).

## Proud plan carried out (`../../game/PROUD-PLAN.md`)

- The last picture uses the look `sunset` with `lamps: 2`. The camera is 3 metres nearer and 0.4 metres lower. **Added, because nothing of the kind was in the nearer picture:** two lamp posts with a glow and a pool, the child's flag on a pole beside the steps, a small lamp over the rule book's plaque, and one warm lamp on the faces. The plaque is 1.0 metre wide (it was 0.7), which is about 90 pixels. Abacus is drawn 8 per cent larger in this picture and is about 160 pixels tall.
- The night scene of the second day uses `LOOKS.nightNear` with one warm lamp.
- While an earlier day is on show the right-hand button is "Back to the newest day" (W-D1), and "Keep this day" is not there.
- Each of the three sheets has its own sentence (W-N3).
- **Left out.** No small enamel sign stands on the outer door in the fourth scene, because the city has none there and it would be new work.
