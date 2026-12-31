# The shared reef of Ocean Robotics Lab

Every level of the game uses these files. One unit in the sea is one metre. One unit in the control room is 100 design pixels. The picture above Florence's band is 1280 by 530 design pixels, and `layout.js` keeps it so at both window sizes.

- `names.js`: every name, and the five stripe colours.
- `geo.js`: blocks with a cut edge, terraces, turned shapes, and `Bag`, which joins many pieces into one mesh. No page is needed.
- `mats.js`: `wet()` for everything under water (rock, soft ground, coral, plain, fish), `dry()` for everything on board. Under water a thing shows its colour only where a lamp shines on it. Water and silt lie between the eye and a thing by themselves.
- `sea.js`: `makeSea()` gives a scene with the shafts, the net of light, the specks, the thickening water and the surface window. `sea.silt(0 to 1)` clouds it.
- `rise.js`: corals, rubble, hoops, a school of fish, and `brokenGarden()`.
- `course.js`: the gully and the ridge, built from the numbers in `pilot-model.js`; `specks()` for a camera that moves.
- `grebe.js`: Grebe. Call `update(dt)` once before every picture, because it tells the water where the lamps are. Only one Grebe can light a page at a time.
- `fx.js`: `reveal()`, `silt()` and `tether()`.
- `pilot-model.js`: how Grebe flies and what that does to the water.
- `room.js`, `folk.js`, `panel.js`: the control room, Mele, and the second screen.
- `reef-sound.js`: the game's own sounds, on the shared shell's engine.
- `sample.html`: the sample scene. A press turns the lamps off and on.

The scripts, each run by its full path: `model-check.mjs`, `shapes-check.mjs` and `build-check.mjs` need no browser. `shoot.mjs` takes the pictures. `serve.mjs` serves the pages for a person to open.
