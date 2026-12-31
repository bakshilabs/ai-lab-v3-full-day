# The works: the shared place of Future Factory

This folder holds the place that every part of the game shares, the sample scene, and the tools for taking its pictures. It is the first step of `BUILDER-RULES.md` and nothing more.

- `mats.js` gives the colours, the materials and the simple shapes.
- `fx.js` gives the finished look of a picture (soft shadows, glow, focus and tone) and the effects: shafts of light, dust, haze, mirror floor, lamps' glow, snow, the hot bead, the strings, the snap, flakes, puffs and the joining of still shapes.
- `lamp.js` gives the Glowbug, and the Hook in its three poses with its forty layers, and the Peg's prong.
- `print-model.js` says what a print will do. `model-check.mjs` checks it with Node and needs no browser.
- `folk.js` gives Marit, Teo, Hana and Bolt. `machines.js` gives Twist, Iris, Stacker, Gobble, the desk, the spools, the belt and the crate.
- `layout.js` says where everything stands, gives the cameras, and has `spot()`, which turns a place in the briefs' picture into a place in the real one.
- `works.js` puts the place together. `stage.js` draws it, moves the camera and reads the mouse.
- `works-sound.js` makes every sound with Web Audio. No recording is used.
- `sample.html` is the sample scene. Click it to see the arrival. `?shot=` with `outside`, `half`, `team`, `team-4s`, `tryout`, `snow` or `dusk` opens one picture. `?plain=1` turns the costly steps of the look off.
- `shoot-tools.mjs` and `shoot-sample.mjs` take the pictures, on port 7160.

## The same work as the shared shell

`careers-chapter/shell/` was being built at the same time. `fx.js` therefore holds its own versions of `look`, `shafts`, `motes`, `snow` on glass, `mirrorFloor` and `glow`, and `stage.js` its own gliding camera. The feel of the drag in level 2 is also its own. These are to be compared with the shell's versions, and one of each pair kept, before a second level is built.

## Not known yet

No browser has run these files. The shaders have not been compiled, the height of Florence's band has not been measured (the picture scripts print it on a line that begins `BAND`), and the sound has not been heard.
