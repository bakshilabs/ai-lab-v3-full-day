# The proof scene: the Lantern Room, built with the kit

This scene only proves the kit. It loads the unchanged scripts of `look-study/blender/` and is not the place of Climate Resilience City. The town outside is one picture.

`blender/layout.json` is a test of `layout-export.mjs` with the town layout of game 21. Nothing reads it here. `blender/manifest.json` is a test of `fetch.py` with two small CC0 downloads, which are not used in the scene either.

## The state of this scene on 1 January 2027

The morning and the night are both baked and exported, and both have been measured after the repairs. Against the first limits, which are the ones in the table, **two measures fail**: the squares over 15 parts in 100, and the black baked shapes.

| Measure | Result | Limit | Passed |
|---|---|---|---|
| Browser against the still, morning, camera `main`: mean difference | 2.82 | 6 | yes |
| The same: squares over 15 parts in 100 | 11 of 3600, the largest 19.9 | 0 | **no** |
| Browser against the still, night, camera `main`: mean difference | 2.53 | 6 | yes |
| The same: squares over 15 parts in 100 | 3 of 3600, the largest 17.1 | 0 | **no** |
| Browser against the still, morning, camera `floor`: mean difference | 3.52 | 6 | yes |
| The same: squares over 15 parts in 100 | 6 of 3600, the largest 18.7 | 0 | **no** |
| Morning with the same three people in both, camera `main` | mean 3.19; 28 squares over, the largest 29.4 | no limit set | |
| Dots of all pictures on the card | 47.02 million | 48 million | yes |
| Baked shapes that are black (`check.py`) | 21 of 19,020 in the morning, 30 at night | 0 | **no** |
| One picture at 1366 by 768, with three people | 1.10 ms | 4 ms | yes |
| Ready from the disk, and at 20 megabits a second | 0.41 s and 3.09 s | 2 s and 8 s | yes |
| Triangles and pieces in the view, with three people | 196,325 and 64 | 350,000 and 150 | yes |
| Triangles of the place | 121,661 | 250,000 | yes |
| Files: the place with the morning, the night, `still.jpg` | 6.54, 0.99 and 0.24 MB | 15, 1.5 and 0.4 MB | yes |
| Unlit squares in the stills (`main` morning, `main` night, `floor`, `still.jpg`) | 2.2, 5.3, 3.3 and 0.9 | 8 | yes |

The main session has since changed two limits (see the kit's `README.md`): up to 12 squares pass where the mean is under 4, and a black shape counts only if a camera sees more than 15 parts in 100 of it. By the figures above the three pictures without people pass the first. For the second, `check.py` finds no fault.

**Repairs made after the table above was measured.** They have been seen in one picture, the night with people: the ellipses stand where Cycles has them, the glow is smaller, and the eyes are grey-blue and no longer white. The morning and the walking person have not been pictured since. The gloss of the sun and the lamps on live things is held down (`GLOSS` in `light.js`), for the white eyes, the bright line on a leg and the white head and shoulders; the glow is 0.04 in place of 0.1 (`place.js`), for the strip of light; and the room of reflections reaches up to 4.7 metres (`build.py` and `web/place.json`), for the three white ellipses, which are the light under the roof.

**Measured again on 2 January 2027, after the repairs listed in the kit's `README.md`.** The scene itself was not prepared, baked or exported again in this folder.

| Without people | Before the repairs | After |
|---|---|---|
| Morning, `main` | 2.73, 11 squares over | 2.73, 11 squares over |
| Night, `main` | 2.32, 2 squares over | 2.33, 2 squares over |
| Morning, `floor` | 3.46, 5 squares over | 3.46, 5 squares over |

All three pass. The morning and the night with people were set beside the earlier pictures and look the same. In a scratch folder the changed `prepare.py` gave 49,515 baked triangles in place of 68,365; drawn with only the fronts of the triangles, both cameras show the same scene, with 141 and 210 of 1.44 million dots that differ, at edges. The full bake of those shapes has not been made, only a short one of the corners. The new picture of reflections at night, without the two shapes of the pipe lamp, gave the same 2.33.

### What is still wrong, and why

- **Two hard white dots in the windows at night.** They are the reflections of two bulbs, and Cycles draws them in the same places. They have nothing to do with the bulb points on dull sheets. Cycles draws them warmer, and the lamp's shade hides half of one. They were not changed.

- **Window posts reflected in the next pane (morning).** Nine of the eleven squares stand in one column at the right edge. One picture of reflections, drawn from one point, cannot show a post that stands beside the pane.
- **The board and the bulbs in the panes at night.** They are in the right place now, but the board is soft, and the bulb in the middle pane is whole where the lamp's shade hides half of it in Cycles.
- **The gloss of the sun on the floor** is less white in its middle than in the still, by up to 18.7 parts in 100, and a faint glow goes a little over its edge.
- **The floor under the table** is lighter in one square in the morning (16.5), the pipe lamp is darker (15.2), and at night the note books are darker (16.9) and the wall lamp is lighter (15.1).
- **Black baked shapes.** Most are the undersides of sills, skirting boards and small houses, and the faces in gaps of 1 centimetre between blocks. They are really dark, and the cameras see 0 to 10 parts in 100 of them. One is seen more: a face of 27 square centimetres on the inside of a leg of the desk at night, of which the main camera sees 19 parts in 100.
- **The edges of the rails are slightly stepped.** That comes from the smoothing in `shell/look.js`, which was not changed for this.
- **People.** They stand as in Cycles, and their colours are near. They throw no shadow, by the owner's decision, so the squares over 15 are where Cycles draws a shadow of a person, on legs that stand half in the sun, and in reflections, because the people are not reflected in the window panes. The pattern of sun and shade on one person is soft. At night the eyes of the person in the vest shine white.

Commands, in this order, and then the stills, `shoot.mjs` and `compare.mjs`:

```
python3 -I /Users/arpan.bakshi/Documents/AI-Lab/games-19-24/docs/redesign/concepts/careers-chapter/place/blender/run.py /Users/arpan.bakshi/Documents/AI-Lab/games-19-24/docs/redesign/concepts/careers-chapter/place/blender/prepare.py place=/Users/arpan.bakshi/Documents/AI-Lab/games-19-24/docs/redesign/concepts/careers-chapter/place/proof/lantern/blender/build.py draws=no
python3 -I /Users/arpan.bakshi/Documents/AI-Lab/games-19-24/docs/redesign/concepts/careers-chapter/place/blender/run.py /Users/arpan.bakshi/Documents/AI-Lab/games-19-24/docs/redesign/concepts/careers-chapter/place/blender/bake.py place=/Users/arpan.bakshi/Documents/AI-Lab/games-19-24/docs/redesign/concepts/careers-chapter/place/proof/lantern/blender/build.py state=morning
python3 -I /Users/arpan.bakshi/Documents/AI-Lab/games-19-24/docs/redesign/concepts/careers-chapter/place/blender/run.py /Users/arpan.bakshi/Documents/AI-Lab/games-19-24/docs/redesign/concepts/careers-chapter/place/blender/bake.py place=/Users/arpan.bakshi/Documents/AI-Lab/games-19-24/docs/redesign/concepts/careers-chapter/place/proof/lantern/blender/build.py state=night
python3 -I /Users/arpan.bakshi/Documents/AI-Lab/games-19-24/docs/redesign/concepts/careers-chapter/place/blender/run.py /Users/arpan.bakshi/Documents/AI-Lab/games-19-24/docs/redesign/concepts/careers-chapter/place/blender/export.py place=/Users/arpan.bakshi/Documents/AI-Lab/games-19-24/docs/redesign/concepts/careers-chapter/place/proof/lantern/blender/build.py
```

The stills are drawn from the built scene and not from the bake, so they have to be drawn again only when `build.py` or the look study's shapes change.
