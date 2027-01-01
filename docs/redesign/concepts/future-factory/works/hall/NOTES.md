# The two halls of Glowbug Works, stage one (1 January 2027)

**Nothing here has been through Blender.** The safety check of the Mac refused every Blender command, so no shape has been built, no light baked, no still drawn and no place exported. The build scripts are written and have been read for syntax errors only. Expect faults the first time they run.

## What is written

- `works/hall/` is the main hall: `layout.js` (it takes the stations and people from `../layout.js`), `looks.js` and `scene.js` (the three block people), and in `blender/` the files `shell.py` (the timber building), `machines.py` (the machines), `build.py` (the hall in the states day, morning, rose and dusk, with 15 cameras), `manifest.json` and `layout.json`.
- `works/hall2/` is the empty hall of the Factory Studio: `layout.js`, `blender/build.py` (morning, afternoon and night), `manifest.json` and `layout.json`. It uses `shell.py` and `machines.py` of the main hall.
- `levels/7-factory-studio/` is the first piece of the free play: `line.js` (what the factory does, without pictures), `line.test.mjs`, `machines.js`, `bug.js` (the Glowbug, and its coloured light on the hall), `studio.js`, `studio.css`, `index.html`, `play.mjs`, and `stand.js`, which lets a builder play it with plain boxes before the hall is baked.

## What has been run

| What | Result |
|---|---|
| `line.test.mjs` | 8 of 8 tests pass |
| Reading the four Python files for syntax errors | none found. One line of `works/hall/blender/build.py` was changed after that |
| `play.mjs` with `stand=1`, once | The mouse set down a printer, belts and an arm by dragging and by clicking twice. A Glowbug was printed, rode the belt, was lifted, and its lamp was switched on. The time of day changed, the ride ran, and a belt was put back. All sixty squares lay free in the picture. The run ended with one error, which the script itself caused when it filled the floor behind the page's back |

The pictures of that play are in `works/hall2/pictures/stand-1/`. They show the plain boxes and the light of the kit's proof room, not Hall 2.

## Changed after that play, and not run since

The second play was refused, so these repairs are written but not seen:

1. A finished Glowbug was still cut by the printer's next layer. It is now freed when it leaves the printer.
2. A lit Glowbug hardly glowed. Its whole shell now shines with the lamp inside.
3. The stage's camera cut away what was nearer than one unit, so belts disappeared under the ride.
4. The stand-in showed ghosts and reflections of the proof room.
5. `play.mjs` now also fills the floor with 32 pieces, counts the pictures a second, and takes close pictures of a printer and an arm.

## Not proved

- Everything about the look of both halls, every limit of the kit (file sizes, triangles, dots, the difference from Cycles, unlit squares) and how fast the page is with the real hall.
- The number of triangles of each machine. The kit allows 3,000 for a thing that a child sets down.
- The four surfaces that share the plywood photograph may cost more than they should. If the place is too big, join them first.
- Sounds were not listened to. There is no music in the Studio yet.

## Not built yet

The workbench and maker, the inspection station, the storage rack, Gobble's cousin and the decorations; the two arrows that turn the view by a quarter; the pointer over a toy; the record of what the child made; the ending.

## To go on, when Blender may be run

`KIT` and the way of writing full paths are as in `careers-chapter/place/README.md`. First the preparing, then a small picture on the processor, and only then a bake.

```
python3 -I KIT/blender/run.py KIT/blender/prepare.py place=<works/hall2>/blender/build.py draws=no
python3 -I KIT/blender/run.py KIT/blender/shot.py place=<works/hall2>/blender/build.py state=morning camera=main wide=960 out=<picture>
python3 -I KIT/blender/run.py KIT/blender/bake.py place=<works/hall2>/blender/build.py state=morning game=future-factory
python3 -I KIT/blender/run.py KIT/blender/export.py place=<works/hall2>/blender/build.py game=future-factory
NODE_PATH=<tools/shim/node_modules> node <levels/7-factory-studio>/play.mjs port=7168 out=<folder>
```

After a change of a `layout.js`, make its `layout.json` again with `layout-export.mjs`. The surfaces and models are read from the look study's `assets/` folder (`ASSETS` in `shell.py`); `manifest.json` lists them for the day when `fetch.py` may be run.
