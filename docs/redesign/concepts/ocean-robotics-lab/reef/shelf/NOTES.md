# The sandy shelf: notes

This is the place of My Underwater Research Station (level 7), with the first piece of its free play. State on 1 January 2027: the files are written, nothing is baked, and nobody has seen the Blender shelf in a picture.

## What is here

- `layout.js` holds every position once, for the browser and for Blender. `blender/layout.json` is made from it.
- `blender/manifest.json`, `fetched.json` and `LICENCES.md` list the downloaded models. Two are CC BY 4.0 (the sea fans and the fish) and the others are CC0.
- `blender/paint.py` draws the colours of the corals and rocks into pictures, and writes `out/library.blend`. It reads the look test's shapes in `careers-chapter/look-study/blender-reef/out/`, so that folder must stay on the Mac.
- `blender/build.py` builds the place for the kit. `blender/look.py` draws a small test picture with the processor. `blender/count.py` says where the triangles are.
- `water.js` adds the moving net of sunlight, the tint of the water, the lamps and the open water. `grebe-live.js` is the robot. `life.js` is the fish, the bubbles and the tether. `scene.js` puts them in the place. `play.js` is the play.
- `stand-in.js` gives plain shapes in place of the baked shelf, for trying the mouse. It is not for children.
- `net.png` is the look test's own picture of the net of sunlight.
- The page is in `levels/7-my-research-station/`. `mouse.mjs` plays it with a real mouse and `sheet.mjs` makes the contact sheet.

## What has been run

- `fetch.py` ran and wrote the licences (85 MB).
- `paint.py` ran once and made 37 shapes. It was changed afterwards, because one rock (`boulder_01`) was not thinned, and the changed script has not run.
- `prepare.py` ran twice. The first run gave 1,200,824 triangles, against a limit of 250,000. The far sand now has its own picture of light, and the second run gave 699,799.
- `count.py` ran after that: corals and stones 519,524, rocks 154,311 (101,931 of them in `boulder_01`), near sand 19,969, far sand 5,995. The live things have 30,043, against a limit of 60,000.
- `build.py` was then changed again. It joins the split points of each scan before it thins it, and it asks for fewer triangles. That the split points are the cause is a guess, and this change has not been run. `out/pieces.pkl` is from before it, so do not bake from that file.
- `mouse.mjs --stand-in` passed all of its checks on plain shapes, drawn by the processor.

## What waits

Run these in order. The kit's README now describes the queue for baking, so the bake may run. The Mac's safety check refused the second run of `paint.py`, the second run of `prepare.py` and the run of `look.py` on 1 January 2027, and without them there is nothing worth baking.

1. `paint.py`, then `prepare.py`, then `count.py`. The count must be under 250,000. If it is not, lower the numbers in `reef()` in `build.py` (6500, 3800 and 2400 for the large corals, 420 for the small ones, 2400 for the rocks and 4200 for the cliff).
2. `look.py`, to see the place before the light is baked.
3. `bake.py` with `state=day`, `export.py`, and then the pictures.
4. `mouse.mjs --card`, on the baked shelf.

## Not settled

- `web/still.jpg` is shown while the place loads. A still from Cycles has no tint of water, so a browser picture should take its place.
- The strength of the sun, the net, the lamps and the tint (`SUN` in `layout.js`, `makeWater()` in `water.js`, `lamps()` in `play.js`) was set without the baked light.
- No sentence has been written for a lamp mast, for its switch, or for looking through Grebe's camera. The round window has no name for a screen reader.
- The first sentence W-C1 is not shown, because with W-C3 it makes four lines and the speaker button covers the last one.
- Not built: drawing one's own loop, windows, docks, displays, the other views (their cameras are in the layout), sea grass and larger animals.
