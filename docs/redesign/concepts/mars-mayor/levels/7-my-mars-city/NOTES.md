# My Mars City: notes for whoever works on this level next

- **What it is made of.** `settlement.js` is the plot, the squares, the trams and the residents; `pieces.js` is every piece that can be put down; `level.js` holds the tray, the ring round a chosen piece, the signpost and the saved settlement.
- **Its own memory** is `marsmayor.creative.v1`. Nothing here changes the mission's record, and a new game never clears it.
- **Every outcome** comes from the models in `../../city/`, every discovery from `../../city/earned.js`, and the record is kept by `../../city/record.js`. `words.js` is a word-for-word copy of the writer's sentences and is made by a script, so no sentence is changed there.
- **Checking.** `node shot.mjs --all --both` makes a picture of every state at 1280 by 720 and at 1366 by 768, compares the words of the two sets and prints any fault. `node play.mjs 1280x720` plays the level with the mouse alone, and `node mouse.mjs 1280x720` plays it carelessly. All three use port 9508 and write to a new folder in `pictures/`. A slow page is not a fault.
- **In the joined game** (`../../game/`) the page stands in a frame. It posts `end` when its record is kept, `map` when the round map button is pressed, and `next` when the last button is pressed.
- **The last runs.** whole play at 1280x720: `pictures/play-1280x720-20261224T043538/sheet.jpg`; whole play at 1366x768: `pictures/play-1366x768-20261224T043813/sheet.jpg`; careless mouse at 1280x720: `pictures/mouse-1280x720-20261223T181551/sheet.jpg`; careless mouse at 1366x768: `pictures/mouse-1366x768-20261224T002950/sheet.jpg`; every state at 1280x720: `pictures/judge-1280x720-20261223T211617/sheet.jpg`; every state at 1366x768: `pictures/judge-1366x768-20261223T211617/sheet.jpg`. The sample path was also played inside the joined game at both sizes (`../../game/pictures/`).

## Proud plan carried out (`../../game/PROUD-PLAN.md`)

- The evening: the look `evening` with more light from the sky, the ground no darker than `#5a4650` in the picture (it measures `#5e5157` to `#675a60`), pools of 4 metres under every lamp, and windows of `#ffe9cf`. With the rule "bright" the pools are wider, so that the three settings still look different. A building without enough power still has dim windows, because that is what the picture teaches.
- The name plate read "768", which was the width of its own canvas. It now shows the city's name.
- The three buttons for the time of day show their spoken labels above them while the pointer is on them.
- **Not carried out: the round undo and redo.** The picture has none. The two round buttons with bent arrows turn the view to the left and to the right. See `QUESTIONS.md`.
