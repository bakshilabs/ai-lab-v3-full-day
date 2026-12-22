# The shared place of Mars Landing

Everything a level of Mars Landing shows is built from this folder. A level changes nothing here. If a level needs something that is missing, its builder writes it in `../QUESTIONS.md`.

- `layout.js` holds the squares of Copper Basin, the places, the cameras, the ports and `onWall()`, `onFloor()` and `camera()`, which put a thing at a share of the picture. It runs in plain Node.
- `beady-model.js`, `zones-model.js`, `bouncer-model.js`, `glide-model.js`, `descent-model.js` and `touchdown-model.js` hold every figure of the six parts. They run in plain Node.
- `model-check.mjs` checks the figures against the plan and the reference scripts. Run it with `node model-check.mjs`.
- `discoveries.js` holds the ledger and `discoveries-check.mjs` checks that it comes to 100. `record.js` keeps the child's choices.
- `basin.js` makes the sky, the light of each time, the dust and four kinds of ground: the whole basin, the landing place from the air, the landing place to stand on, and the expedition country.
- `ship.js` makes the chart room, the practice corner, the chart table, one place close up and Mars itself.
- `petrel.js` makes Petrel, the Bouncers, Dawdle and the flags. `folk.js` makes Zara, Tomas and Noor. `mats.js` holds the colours and the small building helpers.
- `machines.js` makes Beady and every instrument screen. The clock, the fuel, the seconds, the confidence and "Pause" come from `../../mars-chapter/shell/figures.js`.
- `tiles.js` draws the ground from above and from the side.
- `click.js` holds what can be pressed, `alive.js` holds the toys, and `basin-sound.js` holds the sounds.
- `demo.html?shot=<name>` shows one sample picture, and `demo.js` shows how a level puts the pieces together. Its sentences are read from `../WORDS-WRITTEN.md`.
- `shoot.mjs` saves the sample pictures at both screen sizes with a contact sheet for each, and `colour-check.py` checks that nothing on Mars is yellow. Run them with `NODE_PATH=$(npm root -g) node shoot.mjs`. The server uses port 9420.
