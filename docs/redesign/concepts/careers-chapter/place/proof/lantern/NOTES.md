# The proof scene: the Lantern Room, built with the kit

This scene only proves the kit. It loads the unchanged scripts of `look-study/blender/` and is not the place of Climate Resilience City. The town outside is one picture.

`blender/layout.json` is a test of `layout-export.mjs` with the town layout of game 21. Nothing reads it here. `blender/manifest.json` is a test of `fetch.py` with two small CC0 downloads, which are not used in the scene either.

## The state of this scene on 1 January 2027

The files in `web/` come from the second bake of the morning. Since then `prepare.py` has been changed (long thin things get a corner every quarter of a metre, and a downloaded lamp keeps the wire in front of its glass), and `bake.py` too (the coloured glass stays in place while the light is baked, and the dark ends that stand inside other things are repaired). Those changes have not been seen in the browser, and the night has never been baked. Run these commands in this order:

```
python3 -I /Users/arpan.bakshi/Documents/AI-Lab/games-19-24/docs/redesign/concepts/careers-chapter/place/blender/run.py /Users/arpan.bakshi/Documents/AI-Lab/games-19-24/docs/redesign/concepts/careers-chapter/place/blender/prepare.py place=/Users/arpan.bakshi/Documents/AI-Lab/games-19-24/docs/redesign/concepts/careers-chapter/place/proof/lantern/blender/build.py draws=no
python3 -I /Users/arpan.bakshi/Documents/AI-Lab/games-19-24/docs/redesign/concepts/careers-chapter/place/blender/run.py /Users/arpan.bakshi/Documents/AI-Lab/games-19-24/docs/redesign/concepts/careers-chapter/place/blender/bake.py place=/Users/arpan.bakshi/Documents/AI-Lab/games-19-24/docs/redesign/concepts/careers-chapter/place/proof/lantern/blender/build.py state=morning
python3 -I /Users/arpan.bakshi/Documents/AI-Lab/games-19-24/docs/redesign/concepts/careers-chapter/place/blender/run.py /Users/arpan.bakshi/Documents/AI-Lab/games-19-24/docs/redesign/concepts/careers-chapter/place/blender/bake.py place=/Users/arpan.bakshi/Documents/AI-Lab/games-19-24/docs/redesign/concepts/careers-chapter/place/proof/lantern/blender/build.py state=night
python3 -I /Users/arpan.bakshi/Documents/AI-Lab/games-19-24/docs/redesign/concepts/careers-chapter/place/blender/run.py /Users/arpan.bakshi/Documents/AI-Lab/games-19-24/docs/redesign/concepts/careers-chapter/place/blender/export.py place=/Users/arpan.bakshi/Documents/AI-Lab/games-19-24/docs/redesign/concepts/careers-chapter/place/proof/lantern/blender/build.py
```

After them, the still has to be drawn again before the browser is measured against it, because the glass of the wall lamp has changed.
