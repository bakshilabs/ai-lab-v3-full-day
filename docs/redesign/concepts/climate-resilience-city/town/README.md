# The shared place of Climate Resilience City

This folder holds Willow Quay, its Twin and the Lantern Room. Every level imports from here. So far it has what the two sample pages need.

## The two sample pages

- `sample.html` is the Lantern Room with no activity. `?light=day`, `?light=dusk` or `?light=storm`. In the storm any key brings one flash of lightning.
- `drag-sample.html` is the signature interaction. The yellow handle can be dragged, or clicked and then put down with a second click. A click on the rail also moves it, and the button moves it by itself. A click on a square of the Twin raises a depth staff, and a second click on it lowers it. `?pattern=long`, `short` or `two`; `?ground=dry`, `damp` or `soaked`; `?step=0` to `72`.
- Both pages need one press before the browser gives any sound.

## The files

| File | What it holds |
|---|---|
| `layout.js` | The town as data: heights, what covers each square, walls, drains, the five places and the five key buildings |
| `water-model.js` | How a storm is worked out, 72 steps of ten minutes, three runs. `model-check.mjs` compares it with the plan's table, and `tune.mjs` is the tool that found the heights |
| `names.js` | The people's names, in this one place only |
| `sky.js` | The three lights and the sky |
| `real.js` | The real town in full colour, live in the windows |
| `room.js` | The Lantern Room |
| `twin.js` | The table, the pins, the white town and the lamp |
| `water-look.js` | The Twin's water, its rain and its drains |
| `rail.js`, `staff.js` | The storm rail with its handle, and the depth staff |
| `folk.js` | Marisol, Kwesi and Cedric |
| `town-sound.js` | The sounds, on the shared shell's engine |
| `place.js` | All of it put together: `makePlace({ light, view, step, rail })` |
| `layout-screen.js` | The two standing views. `scene-check.mjs` works out where things stand in the picture |

## Sizes

- The Twin is 3.2 by 2.15 units and its near rim is 0.64 high. One pin is 0.1215 wide and stands for 25 metres.
- A step of half a metre of ground is 0.036 high. A metre of water is drawn 0.15 high, which is about twice as tall as the ground, so that ten centimetres can be seen.
- The room is 9 across and the panes are 3.5 tall. The people are between 1.9 and 2 units tall, a little larger than life, so that their faces can be read.
- The town in the windows has its own scene and its own sun. A square is 15 units there and a metre of height is 5. It is seen from the south-east, from over the harbour.

## How fast the water answers the hand

`shoot-drag.mjs` measures it with the real mouse and prints a line that begins with MEASURED. It has not been run yet, so there is no figure here.

## The pictures

`shoot-sample.mjs` and `shoot-drag.mjs` take them on port 7140 and write them into `pictures/`. Give each run a new folder with `to=pictures/<name>`.
