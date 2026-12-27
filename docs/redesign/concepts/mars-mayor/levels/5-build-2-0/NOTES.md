# Build Abacus 2.0: notes for whoever works on this level next

- **What it is made of.** `../../city/wall.js` is the rule book on the wall, with its five bays, and is also used by the final challenge; `scene.js` is the Rule Room and the small window in which each look ahead plays; `level.js` holds the steps.
- **Every outcome** comes from the models in `../../city/`, every discovery from `../../city/earned.js`, and the record is kept by `../../city/record.js`. `words.js` is a word-for-word copy of the writer's sentences and is made by a script, so no sentence is changed there.
- **Checking.** `node shot.mjs --all --both` makes a picture of every state at 1280 by 720 and at 1366 by 768, compares the words of the two sets and prints any fault. `node play.mjs 1280x720` plays the level with the mouse alone, and `node mouse.mjs 1280x720` plays it carelessly. All three use port 9506 and write to a new folder in `pictures/`. A slow page is not a fault.
- **In the joined game** (`../../game/`) the page stands in a frame. It posts `end` when its record is kept, `map` when the round map button is pressed, and `next` when the last button is pressed.
- **The last runs.** whole play at 1280x720: `pictures/play-all-1280x720-20261223T222419/sheet.jpg`; whole play at 1366x768: `pictures/play-all-1366x768-20261224T034407/sheet.jpg`; careless mouse at 1280x720: `pictures/mouse-1280x720-20261223T170609/sheet.jpg`; careless mouse at 1366x768: `pictures/mouse-1366x768-20261224T001518/sheet.jpg`; every state at 1280x720: `pictures/judge-1280x720-20261223T200047/sheet.jpg`; every state at 1366x768: `pictures/judge-1366x768-20261223T200047/sheet.jpg`. The sample path was also played inside the joined game at both sizes (`../../game/pictures/`).

## Proud plan carried out (`../../game/PROUD-PLAN.md`)

- The four films of the limits bay use `LOOKS.nightNear` and one warm lamp 2 metres to the camera's side of the person and 2.4 metres up. The faces of Tomas and Dr Mei measure 110 and 118 of 255. The same lamp also stands in the four evening films (goals, data with nothing open, asking first, and the bell), because their faces were as dark.
- **A changed figure.** The camera of the greenhouse film stands 4.3 metres from Leila and not 8, past the beam that crossed the picture. It is 1.7 metres up.
- Switching Abacus on stays in the gallery: the camera goes close in 1.2 seconds, the cap is repainted as a band that sweeps round it in 1.5 seconds, the eye brightens, the beads run once, and then the discovery slip rises. Until then the cap is teal, or pale grey when the child's flag is teal, so that the repainting is always seen.
- In the picture on the steps the camera is 4 metres nearer. The five runners, Arlo and Dalia stand further back and to the sides so that they do not cover Abacus. One bell hangs at the door.
- Florence says W-L1 while a look ahead runs, until its own result sentence is ready.
- **Left out.** No small enamel sign is placed on the real thing that a scene is about, because the city has none there and it would be new work.
