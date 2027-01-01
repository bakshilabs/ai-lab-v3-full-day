# The Old Timber Wharf: the place of the free play

It is built with the shared kit in `careers-chapter/place/`. The page of the free play is `free-play.html`.

## The state of the work

- The place's build script is written. Its prepare step passed once (54,680 triangles, of which the limit is 250,000; the live things are bench, lamp, river, tree-a, tree-b and tree-c).
- After that run two figures in `layout.js` changed: the river stands 0.5 m high in a shower (it was 0.16), and the boards of the old wharf lie at 0.6 m (they were at 0.44), so that they stay above it. `blender/layout.json` has been written again. **The prepare step must therefore be run again before the first bake.** The Mac's safety check refused that run.
- Nothing has been baked or exported, so there is no `web/` folder, no `still.jpg` and no picture of the finished place.
- The page has never been opened in a browser. Its scripts pass a check of their grammar only, and its shaders have never been compiled. The first play should be expected to show faults.
- The model of the rain (`water.js`) has been run on its own with `water-check.mjs`, and passed.

## The commands, in order

`KIT` is `/Users/arpan.bakshi/Documents/AI-Lab/games-19-24/docs/redesign/concepts/careers-chapter/place` and `WHARF` is this folder. Both are written out in full when a command is given.

```
python3 -I KIT/blender/fetch.py WHARF/blender/manifest.json
node KIT/layout-export.mjs from=WHARF/layout.js out=WHARF/blender/layout.json
python3 -I KIT/blender/run.py KIT/blender/prepare.py place=WHARF/blender/build.py draws=no
python3 -I KIT/blender/run.py KIT/blender/bake.py place=WHARF/blender/build.py state=sun game=climate
python3 -I KIT/blender/run.py KIT/blender/bake.py place=WHARF/blender/build.py state=overcast game=climate
python3 -I KIT/blender/run.py KIT/blender/export.py place=WHARF/blender/build.py game=climate
python3 -I KIT/blender/run.py KIT/blender/shot.py place=WHARF/blender/build.py state=sun out=still
NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node WHARF/check/play-check.mjs out=WHARF/pictures/check port=7148 place=real
```

Without `place=real` the last command uses `check/stand-in.js`, a bare bank of grey blocks, so that the page's own code can be tried before the bake.

## What is in the folder

| File | What it does |
|---|---|
| `layout.js` | The bank in figures, for Blender and for the game |
| `blender/build.py` | The place. The bank is bare; what the child makes is live |
| `../shapes/trees.py`, `houses.py`, `sky.py` | Shapes that this place and the Lantern Room share |
| `free-play.html`, `.css`, `.js` | The page: the palette, the weather, the walk, the hand, the people and the record |
| `bank.js` | The painted ground, the reeds, grass and flowers, the puddles, the river, the rain and the placed things |
| `water.js`, `water-check.mjs` | The rain worked out in cells of half a metre, and its check |
| `check/` | The play with the real mouse, and the stand-in for the place. It is never part of the game |

## How some things are made

- **Trees.** A downloaded tree has far too many leaves. `trees.py` draws four bunches of its leaves as see-through pictures on the processor, and puts them on thin cards round the tree's own trunk. The pictures are kept in `blender/out/sprays/`.
- **Shapes that keep their large faces.** The kit cuts every long edge of a thing that keeps its light at its corners. A tree card or a far house must not be cut, so its shape is mirrored and its matrix mirrors it back (`trees.OVER`), which the kit then leaves alone. A setting in `PLACE` would be a plainer way to say the same; that is a suggestion to the kit's builder.
- **Leaves from behind.** A live leaf is lit in the same way from both sides. `bank.js` changes the material for this after the kit has made it.
- **Reflections.** The river and the puddles each draw the place once more, at 0.75 and 0.6 of the picture's size. This has not been timed. If the picture is too slow, the puddles are the first to be drawn smaller.

## What the free play has now

The child can paint wetland and flower meadow, plant trees of three kinds, set down a bench with its lamp, lift a placed thing and put it away, turn the weather to a shower and back to sun, walk along the bank in five stops, undo, start again and leave. Marisol and Cedric walk on the bank, and one of them sits down on a bench that stands on the upper part. The ground, the things and the weather are kept under `climatecity.creative.v1`.

It does not have yet: grass, path, soak-through square, rain garden, pond, playground, café, boat house, storm, high tide, "Let the water flow" with Florence's fact, the heron, umbrellas, and music. The palette shows only what works.

## For the design agent to decide

1. The brief of level 7 puts the camera on the river, two metres above the water. `BLENDER-BUILD.md` asks for walking height on the bank. Both cameras are in the place (`main` and `walk1` to `walk5`, and `river`). The page uses the bank.
2. The brief of level 7 lets the river rise only in a storm or at high tide. `BLENDER-BUILD.md` says that the rain brings the water up the bank in this first piece. The page follows the second: in a shower the river covers the first row.
3. The pictures on the yellow plates are simple drawings by the builder.
4. People walk in straight lines and would pass through a tree that is planted in their way.
5. The plates are 88 by 66 dots, not 76 by 60, because only four stand on the pontoon.
