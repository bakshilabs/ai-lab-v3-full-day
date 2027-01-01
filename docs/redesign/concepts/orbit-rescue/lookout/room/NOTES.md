# The control room of Lookout Ridge, stage one (1 January 2027)

The room is written and has been pictured in Blender. **It has not been baked or exported, so it cannot be seen in the browser yet.** The Mac's safety check refused the next `prepare.py`, and everything after it depends on that step.

## What is here

| File | What it does |
|---|---|
| `blender/manifest.json` | The 21 downloads, all CC0, CC BY or public domain. `blender/LICENCES.md` lists the author, page and licence of each |
| `blender/build.py` | The whole room in three light states (night, dusk, sunrise), and nine cameras |
| `blender/shapes.py` | Turned shapes, models set down by foot and size, and the drawn pictures (rug, chart, board, stars) |
| `blender/look.py` | A small test-picture script. It was refused and has never run |
| `looks.js`, `scene.js` | Farah, Rafael and Ingrid as block people of the kit, and the door that opens. Neither has run |
| `pictures/sheet.jpg` | Six Blender stills: table (night), door (dusk), board (night), far side (night), wide (sunrise), hand-over board (sunrise) |

## To build it again

```
python3 -I /Users/arpan.bakshi/Documents/AI-Lab/games-19-24/docs/redesign/concepts/careers-chapter/place/blender/fetch.py /Users/arpan.bakshi/Documents/AI-Lab/games-19-24/docs/redesign/concepts/orbit-rescue/lookout/room/blender/manifest.json
python3 -I /Users/arpan.bakshi/Documents/AI-Lab/games-19-24/docs/redesign/concepts/careers-chapter/place/blender/run.py /Users/arpan.bakshi/Documents/AI-Lab/games-19-24/docs/redesign/concepts/careers-chapter/place/blender/prepare.py place=/Users/arpan.bakshi/Documents/AI-Lab/games-19-24/docs/redesign/concepts/orbit-rescue/lookout/room/blender/build.py draws=no
python3 -I /Users/arpan.bakshi/Documents/AI-Lab/games-19-24/docs/redesign/concepts/careers-chapter/place/blender/run.py /Users/arpan.bakshi/Documents/AI-Lab/games-19-24/docs/redesign/concepts/careers-chapter/place/blender/bake.py place=/Users/arpan.bakshi/Documents/AI-Lab/games-19-24/docs/redesign/concepts/orbit-rescue/lookout/room/blender/build.py state=night game=orbit-rescue
python3 -I /Users/arpan.bakshi/Documents/AI-Lab/games-19-24/docs/redesign/concepts/careers-chapter/place/blender/run.py /Users/arpan.bakshi/Documents/AI-Lab/games-19-24/docs/redesign/concepts/careers-chapter/place/blender/export.py place=/Users/arpan.bakshi/Documents/AI-Lab/games-19-24/docs/redesign/concepts/orbit-rescue/lookout/room/blender/build.py game=orbit-rescue
```

The bake is run again with `state=dusk` and `state=sunrise`. **`blender/out/pieces.pkl` is from before the last change and is over the limit: run `prepare.py` before any bake.**

## Measures

| Measure | Limit | Result |
|---|---|---|
| Downloads | 400 MB | 110.3 MB |
| Triangles in the place | 250,000 | **275,794: over.** `stand()` in `shapes.py` now cuts any model to 8,000 triangles, and that has not been run |
| Unlit squares, night table | 8 parts in 100 | 3.7 |
| Unlit squares, dusk door | 8 parts in 100 | 2.8 |
| Live things | | 1 (the door) |
| Twelfths of the still that hold faces or work, at least 12 parts in 100 bright | 12 | Night table 11 to 24, with one twelfth at 11 that holds the floor. Dusk door 6 to 8 along the roof; the uplights were added afterwards. Night board 6 to 17, before the board was made brighter |
| File sizes, pieces in a view, texture dots, loading, speed, difference from Cycles | as in `BLENDER-BUILD.md` | Not measured. They need the bake and the export |

## What is not proved

- The triangle ceiling, and whether any cut model looks worse for it.
- The sunrise fill was halved and the lamps' fill was made paler after the last still. The roof at dusk and the board at night were made brighter after theirs.
- The cameras `window`, `boardfull` and `bench` have never been pictured. Two cameras that the levels need are missing: the board with the door open, and the farewell from just outside the door.
- The block people have not been seen in this room, in Blender or in the browser.
- The globe, paths, craft, time rail's knob, Sweep's screen and the tracks on the board belong to the levels, so the Orbit Table looks empty in the stills.
- `layout.json` does not exist, because its export was refused. `build.py` repeats the numbers of `layout.js` by hand, and they must be kept the same.

## Made by script because no library had it

The Orbit Table and its time rail, the door, the great window, the panelling, the Sky Board, Sweep's case, the clock case, the cork board, the dish, the dome, the ridge, the island and the sea.
