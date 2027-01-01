# The Lantern Room of Climate Resilience City

It is built with the shared kit in `careers-chapter/place/`. It is not the kit's own proof, which has the same name.

## The state of the work

- The build script is written, and its prepare step passed: 169,624 triangles, of which the limit is 250,000. It has no live things of its own, because the Twin and the people are made by the game.
- Nothing has been baked or exported. The first bake was refused by the Mac's safety check. There is no `web/` folder, no `still.jpg` and no picture of the room.
- `scene.js` (the Twin on its table, Kwesi, Marisol and Cedric) has never been opened in a browser. Only its grammar has been checked.

## The commands, in order

`KIT` is `/Users/arpan.bakshi/Documents/AI-Lab/games-19-24/docs/redesign/concepts/careers-chapter/place` and `ROOM` is this folder. Both are written out in full when a command is given.

```
python3 -I KIT/blender/fetch.py ROOM/blender/manifest.json
node KIT/layout-export.mjs from=ROOM/../layout.js out=ROOM/blender/layout.json
python3 -I KIT/blender/run.py KIT/blender/prepare.py place=ROOM/blender/build.py draws=no
python3 -I KIT/blender/run.py KIT/blender/bake.py place=ROOM/blender/build.py state=morning game=climate
python3 -I KIT/blender/run.py KIT/blender/bake.py place=ROOM/blender/build.py state=overcast game=climate
python3 -I KIT/blender/run.py KIT/blender/bake.py place=ROOM/blender/build.py state=golden game=climate
python3 -I KIT/blender/run.py KIT/blender/bake.py place=ROOM/blender/build.py state=night game=climate
python3 -I KIT/blender/run.py KIT/blender/export.py place=ROOM/blender/build.py game=climate
python3 -I KIT/blender/run.py KIT/blender/shot.py place=ROOM/blender/build.py state=morning out=still
python3 -I KIT/blender/run.py KIT/blender/shot.py place=ROOM/blender/build.py state=morning camera=main wide=2560 live=no out=ROOM/pictures/still-morning.png
NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node KIT/shoot.mjs place=ROOM scene=ROOM/scene.js people=none state=morning camera=main sharp=2 port=7140 out=ROOM/pictures/page-morning.png
NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node KIT/compare.mjs still=ROOM/pictures/still-morning.png page=ROOM/pictures/page-morning.png out=ROOM/pictures/compare-morning.jpg
NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node KIT/shoot.mjs place=ROOM scene=ROOM/scene.js state=morning camera=main port=7140 out=ROOM/pictures/morning.jpg
NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node KIT/speed.mjs place=ROOM port=7140
```

The first three have been run and need not be run again unless a shape changes.

## How some things are made

- **The town outside the window** (`blender/town_far.py`) is built at 0.3 of its size, and it is moved towards the eye of the main camera by the same measure. From that camera it looks exactly the same, and it lies within the 300 metres that the cameras reach. From another camera it moves a little more than a real town would.
- **Shapes that keep their large faces**, and the trees, are explained in `../wharf/NOTES.md`.
- **The table** has no model on it in Blender. The Twin is live, because its pins rise and carry water.

## Files

`blender/build.py` puts the place together from `room.py` and `town_far.py`. `blender/manifest.json` names every download, and `blender/LICENCES.md` gives the author, page and licence of each: all are CC0, from Poly Haven. `scene.js` holds the live things, and `../looks.js` how the people look.
