# The shared kit for places made with Blender (games 19 to 24)

Read `../BLENDER-BUILD.md` first, beginning with its section "Owner's change, 1 Jan 2027: all light baked". This folder is what that brief calls the kit. It holds no place of any game. A game builder uses it and changes nothing in it.

**In one paragraph.** A place is built in Blender by a script. Cycles works out all its light once for each light state, the sun and the lamps included, and the light is stored beside the colours. The browser multiplies the two, adds what shines, and draws the live things over it. Nothing makes a shadow while the game runs. A live thing takes its light from values that were measured in the same bake, and a soft dark patch lies under it.

In the commands below, `KIT` stands for `/Users/arpan.bakshi/Documents/AI-Lab/games-19-24/docs/redesign/concepts/careers-chapter/place`. Write it out in full: the Mac refuses commands that it cannot read. A command that is refused is not reworded or tried again; it goes into the report.

## To build a place

```
python3 -I KIT/blender/fetch.py <place>/blender/manifest.json
python3 -I KIT/blender/run.py KIT/blender/prepare.py place=<place>/blender/build.py draws=no
python3 -I KIT/blender/run.py KIT/blender/bake.py place=<place>/blender/build.py state=morning game=<game>
python3 -I KIT/blender/run.py KIT/blender/export.py place=<place>/blender/build.py game=<game>
```

`bake.py` is run once for each light state. `prepare.py` is run again after every change of the shapes, and then every state is baked again. `bake.py … only=floor,grid` bakes some parts again and keeps the rest. A bake can take longer than ten minutes, so start it in the background.

Start every Blender job through `run.py`: a bake or a picture on the graphics card waits by itself until a slot is free, the job that has waited longest goes first, and `prepare.py`, `export.py`, `check.py` and `sheet.py` need no slot. There are two slots (`COUNT` in `run.py`). On 1 January 2027 two bakes of the proof room at once gave the same light as a single bake in every part, and three at once failed: the graphics card gave up and none of the three wrote anything. Do not raise it.

To look at a place and to check it:

```
python3 -I KIT/blender/run.py KIT/blender/shot.py place=<place>/blender/build.py state=morning camera=main wide=2560 out=<picture.png>
python3 -I KIT/blender/run.py KIT/blender/shot.py place=<place>/blender/build.py state=morning out=still
python3 -I KIT/blender/run.py KIT/blender/check.py place=<place>/blender/build.py draws=no stills=<picture.png>
python3 -I KIT/blender/run.py KIT/blender/sheet.py out=<sheet.jpg> pictures=<picture>,<picture> draws=no
NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node KIT/shoot.mjs place=<place> out=<picture.png> sharp=2 port=<own port>
NODE_PATH=… node KIT/compare.mjs still=<still at 2560> page=<browser picture at 2560> out=<sheet.jpg>
NODE_PATH=… node KIT/speed.mjs place=<place> port=<own port>
NODE_PATH=… node KIT/strip.mjs place=<place> scene=<script> show=walk who=<person> way=0,1/2,1 out=<sheet.jpg>
NODE_PATH=… node KIT/folk-export.mjs place=<place> scene=<script> out=<people.json>
node KIT/layout-export.mjs from=<layout.js> out=<place>/blender/layout.json
```

`compare.mjs` is meant for a still and a page without live things (`shot.py … live=no`, and a scene script that hides them), because Cycles gives a live thing a true shadow and the game gives it a soft patch.

## What a place's build.py holds

`build(state)` makes the whole scene with `kit.py` and gives it back. `PLACE` says what is done with it:

| In `PLACE` | What it says |
|---|---|
| `id`, `states`, `first` | The place's name, its light states (at most four, the first one first), and the camera of `still.jpg` |
| `light` | The pictures of light. Each has a name, the `groups` of things that share it, and its `size`: 4096 for the floor and the main table tops, 2048 or less for the rest. `flat: True` is for one sheet seen from above. `small` is the size in dots below which a thing keeps its light at its corners. `later` is the size in every state after the first, which is half if it is left out. `most` is the brightest light that the set keeps (see `light_most`) |
| `light_most` | The brightest baked light that is kept, in every set without a `most` of its own and at the corners. Left out, it is 12, or more where over 5 parts in 100 of a picture are brighter than 12 |
| `glass`, `outside`, `pictures` | The groups that are glass; that stand outside the windows and become one picture; that give their own light |
| `back` | Where the view outside is drawn from, and how far it reaches to the sides, up and down |
| `grid`, `grid_step` | The box in which live things can be, and the step at which the light in it is measured (half a metre) |
| `env_at` | The point from which the reflections are drawn: the middle of the room at eye height |
| `room` | The walls of the place, from the lowest to the highest corner, so that a shiny floor shows the window that stands beside it. Left out, the box of `grid` is used |
| `room_round` | `True` for a round room. Half the width of `room` is then its radius, and reflections are worked out on a round wall |
| `env_lamps` | `True` leaves the lamps that hang in the room in the picture of reflections. Left out, `bake.py` takes them out (see below) |
| `env_hides` | The groups left out of the picture of reflections, such as a model table that stands where the picture is drawn from |
| `back`, `far` | How far away the picture outside is drawn, in metres. Left out, it is 90. It must be less than the reach of the cameras (300) |
| `live` | The live things that must be there, for `check.py` |

- Every shape is given a group with `g=`. A thing whose group is in no picture of light keeps its light at its corners.
- `kit.live(thing, 'lid')` makes a thing live. It is hidden in every bake, and the game finds it as `place.things.lid`, standing on the middle of its foot. `thing['pivot'] = (x, y, z)` gives another point to turn about, such as a hinge.
- `kit.light('SUN', 'sun', at, to, colour, power, key=True)` is the key light of a state. Give `live_lamp=True` to at most four lamps near which live things stand. All lamps are in the bake.
- A lamp that a child switches, and everything that glows and changes, is live and is made by the game.
- `kit.camera('bench', eye, at, fov)` makes a camera. Every camera of every level must be there before `prepare.py` runs, because faces that no camera sees are left out.
- Plain colours cost nothing. Every photographed material costs up to a third of a megabyte.
- Only a material made by `kit.pane()` is see-through. Its name begins with `glass-`.

## In the game

```js
import * as stage from '../../level-kit/stage.js';
import { lookOn } from '../../careers-chapter/shell/look.js';
import { loadPlace, nextPlace, showStill } from '../../careers-chapter/place/place.js';
import { person } from '../../careers-chapter/place/folk.js';

lookOn(stage);
const still = showStill('./town/lantern/web/');
const place = await loadPlace(stage, './town/lantern/web/', { state: 'morning', camera: 'main' });
stage.setScene(place.s);
await still.leave();

const noor = person(place, LOOKS.noor, { at: [0, 0, 1] });
await noor.walk([[1, 2], [2, 0]]);
place.light.live(jar, { on: 0.64 });              // a thing that the game made: the light of the place, and a soft patch at this height
place.light.patch(door, { size: [0.9, 0.06] });   // a soft patch alone, for a large thing that moves
await place.light.to('night', 6);
nextPlace('./town/quay/web/');                    // the next level's place is fetched while this one is played
```

- `place.camera('bench')` stands at a camera; `place.view('main', 'bench', k)` stands between two. `place.s.camera = null` gives the camera back to the stage and its `glide()`.
- `place.every((seconds, since) => …)` is called before every picture.
- A game's own lights do not shine on live things of the kit, and no light here throws a shadow. Do not add lights.
- The finished colours come from the same table that Blender uses, so a colour in the browser is the colour in the still. `toneMapped` has no effect in such a scene. A thing that must keep an exact colour, such as a yellow button, belongs on the page or is checked in a picture.
- Pages that open on the live site may not run WebAssembly, so the reader of packed shapes (`meshopt/decoder.js`, MIT licence) is the one written in plain JavaScript.

## What is proved, and what is not (1 January 2027)

The proof scene has been built, baked in two light states, loaded, measured and pictured. Speed, loading, file sizes, triangles, dots, the change from morning to night and a person walking through light and shade work. The mean difference from Cycles is between 2.5 and 3.5 parts in 100 (limit 6).

Two limits were set by the main session on 1 January 2027. `compare.mjs` passes a picture with up to 12 squares that differ by more than 15 parts in 100, if the mean difference is under 4; above that mean no such square passes. `check.py` counts a black baked shape as a fault only if a camera sees more than 15 parts in 100 of it. `proof/lantern/NOTES.md` gives every measure and the cause of each fault.

- Reflections come from one all-round picture, drawn from `env_at`. A thing that stands close to a shiny surface is therefore reflected in slightly the wrong place, or not at all.
- Coloured glass made by `kit.pane()` is drawn twice, so each coloured sheet costs one more piece.
- Glass that came with a downloaded model is see-through only where its own picture or its transmission says so. Look at each such model in a picture.
- The share of the key light is baked as a picture of its own for each set marked `flat`. Where the gloss of the sun or the moon falls is known there and is estimated everywhere else.
- `prepare.py` turns a triangle that is seen only from behind and doubles one that is seen from both sides, so a thin sheet in a model needs no thickness.

**Repaired on 2 January 2027.** The mean differences of the proof scene are now 2.73, 2.33 and 3.46 parts in 100 (they were 2.73, 2.32 and 3.46), with no more squares over 15 than before.

- **Gloss on fixed surfaces** (`light.js`; nothing to do). A fixed surface now shows the gloss of the lamps in `place.json` that have a size, by its roughness. No shadow is worked out: a lamp gives no gloss where the surface is baked darker than that lamp alone would make it. A sheet of light (`AREA`) gives no gloss, because its size is not in `place.json`. A bulb is taken to hang in a shade, so its gloss is a quarter of its strength and ends towards the side. The bright middle of a highlight is therefore near to Cycles and not the same. The gloss of a low sun or moon, where the lamps are as strong as it, is found from the light measured through the air, and only inside `grid`.
- **Sheen of cloth** (`export.py`, `light.js`; export again). `kit.new(…, sheen=…)` is now drawn. Before, it was lost, and a carpet seen from the side was too dark.
- **Lamps in the reflections** (`bake.py`; bake again, `only=env` is enough). The shapes round a bulb or a spot lamp more than 70 centimetres from the walls are left out of the picture of reflections, because they shone in the wrong place on every pane. They still stop light. The bulbs are drawn in the glass by `place.js`.
- **Bulbs that stopped their own light** (`bake.py`; bake again). A bulb built with `visible_shadow = False` lost that when the shapes were joined, and stopped the lamp inside it. In Orbit Rescue's room this took about a third of the light from one wall. It holds only if nothing else has the bulb's material; if something has, `bake.py` says so.
- **Bulb points on dull sheets** (`place.js`; nothing to do). A self-lit sheet with a roughness of 0.2 or more shows no hard points.
- **Live glass** (`light.js`, `place.js`; nothing to do). It is see-through. Coloured live glass darkens what stands behind it and does not colour it.
- **Glass seen from behind** (`kit.pane()`; draw the stills again, and bake again at the next chance). In Cycles the far side of a dome was a mirror. Stills made before this repair show that mirror, and the browser is the one that is right.
- **Unseen faces** (`prepare.py`; prepare and bake again, only if something is wrong). Very small shapes are judged correctly, and a self-lit sheet of `pictures` that faces away is turned. The proof scene came to 49,515 baked triangles in place of 68,365, and looks the same from both cameras.
- **Shade in blocks** (`export.py`; export again). A picture of light has 255 steps up to its brightest dot, and a few dots beside a bulb used nearly all of them. Light above 12 is now held down to 12, with its colour kept (`light_most` above). In Orbit Rescue's room the corners at night went from a range of 845 to 12, and the small things from 27 to 12. A dark surface right beside a bulb can come out a little less bright than in Cycles. The proof scene's three comparisons, exported again into a scratch folder, stayed at 2.73, 2.33 and 3.46 with the same squares. A place that is not exported again does not change.
- **Values that are not numbers** (`export.py`; nothing to do). The export stops, and names the file or the value, if anything that it writes is not a number or is without end. Spoiled light is found before anything in `web/` is removed. Spoiled surfaces or shapes are found later, when the old files are already gone, so export again after the repair.

The gloss of the lamps costs time. With other work on the graphics card, one picture of the proof scene at night took 5.1 ms in place of 4.4, and of Orbit Rescue's room 10.0 in place of 9.5. It has not been measured on a quiet machine.

## The files

| File | What it does |
|---|---|
| `blender/run.py` | Starts every Blender job and keeps the turn for the graphics card |
| `blender/kit.py` | Shapes, surfaces, glass, models, lamps, cameras |
| `blender/names.py` | Names and positions from `layout.json` |
| `blender/fetch.py` | Downloads, checksums, `LICENCES.md`, `CREDITS.md` |
| `blender/common.py` | What the next four share |
| `blender/prepare.py`, `bake.py`, `export.py` | Thin shapes; baked light; the files for the browser |
| `blender/shot.py`, `folk.py`, `sheet.py`, `check.py` | Stills, the same people in stills, contact sheets, checks |
| `pack.mjs`, `meshopt/` | Packing of shapes. `export.py` starts it |
| `place.js`, `read.js`, `light.js`, `folk.js` | The loader, its reader, the light of live things, block people |
| `tone/` | The table of finished colours, made once for each look |
| `view.html`, `view.js`, `open.mjs`, `shoot.mjs`, `compare.mjs`, `speed.mjs`, `strip.mjs`, `folk-export.mjs`, `layout-export.mjs` | For builders |
| `proof/lantern/` | The proof scene: the Lantern Room of the look study, built with this kit. It is not the place of Climate Resilience City |
