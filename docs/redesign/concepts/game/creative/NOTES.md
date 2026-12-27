# Eco Town's creative play: how it was built

The plan is `../PART-2-PLAN.md`, sections 2.2, 7 and 8.1. This folder adds files only; what has to change elsewhere is in `PENDING-EDITS.md`. The plan names `game/create.js`, `game/photo.js` and `game/words-part2.js`; they stand together here so that nothing in the game's folder is touched while a release is checked.

| File | What it is |
|---|---|
| `create.js` | `openCreative({ look, fresh, picture, onLeave })` and `worlds({ look })` |
| `world.js` | The town as a scene, the things, the visitors and the clicks |
| `spots.js` | The 50 places and the sample world |
| `look.js` | The child's plans and colours, put on the town from outside `town.js`; the three sets of `?looks=` |
| `photo.js` | `townPicture()` and `postcard(look)` |
| `icons.js`, `create.css` | The nine pictures on the buttons and a few styles |
| `words-part2.js` | The writer's words, made by `make-words.mjs`; `node make-words.mjs --check` fails when one is missing |
| `index.html`, `check-page.js` | A page for checking; its settings are at the top of `check-page.js` |
| `play.mjs`, `shots.mjs`, `sheet.py`, `lib.mjs` | `NODE_PATH=$(npm root -g) node play.mjs [1280 720]`, then `python3 sheet.py 1280` |

## Figures that were changed after the test pictures

| Plan | Now | Why |
|---|---|---|
| From above, `at [0, 2.3, -3]`, which the map lowers by 0.6 only when the picture is less than 560 high | `at [0, 1.7, -3]` always | At 1366 by 768 the picture is higher than that, and the river's edge cut the frog. |
| Row G at z 15.5 | z 13.85 | The bottom of the picture cut the marks on the river. |
| `F1` to `F3`, `F5`, `F6` at z -13.9 behind the school and the power hill | Two columns left of the school: x -17.5 at z -8.9, -11.4 and -13.9, and x -20.2 at z -8.9 (`F5`) and -11.4 (`F6`) | The buildings hid them. |
| `F7`, `F8`, `F10` to `F12`, hidden in the same way | The same two columns right of the market: x 20.2 at z -11.4 (`F7`) and -8.9 (`F8`), x 17.5 at z -13.9, -11.4 and -8.9 | The same. |
| `A1`, `A2` behind the homes of Land | x -17.5 at z -1.5 and z 8.2; `A2` is 1.4 wide | The same. |
| `A11`, `A12` behind the family's home | x 16 at z 3 and z 5.4, 1.4 wide | The same. |
| `C4` at z 11.9 | z 12 | It touched the child's shoes. |
| Sample world: trees on `C2` to `C4`, lights on `A5` and `A8` | Trees on `C1` to `C3`, lights on `A6` and `A7` | The tree on `C4` hid the family, and two trees of the street hid the lights. |
| Postcard camera `eye [3.5, 5.2, 26]`, `at [0.5, 3.6, -2]`, `fov 40` | `eye [2.5, 6, 29]`, `at [-0.8, 3.4, -2]`, `fov 41` | The homes of Land were cut by the left edge and Food was almost hidden. |
| Flower bed 1.6 wide | 0.85 of that in row C and the other narrow places | The place is 1.4 wide. |

`A3`, `A5` and `A8` stood partly behind trees and have been taken away (change 3 of `PROUD-PLAN.md`).

## Choices where the plan was silent

- The free places have no pulsing ring, because up to 44 rings would move at once. The yellow mark rises a little under the pointer.
- "The first five trees" and the like are counted in the order in which the child placed them. For the rabbit, neighbours in a row count only when they stand side by side, not across a building.
- Florence's sentence about an animal gives way to the first sentence when that animal has gone, so that she never says that it is evening by day.
- The animals are drawn larger than life, because one unit is about 30 pixels from above.
- The owl has a low note, because Land has no owl. Trees, clouds and the river of the valley also answer the pointer and a click.

## Round 1 carried out

All eight changes of `PROUD-PLAN.md` are in, in its order. The whole play passed at 1280 by 720 and at 1366 by 768 with no page errors, and `sheet.jpg` and `sheet-1366.jpg` are new.

| Change | What was done |
|---|---|
| 1 Outline | It leads to the light button after the sixth thing, then to the view button, then to nothing. `play.mjs` checks each step. |
| 2 Down view | `at [0, 1.7, -1]`, the plan's own figure. The frog, both ducks, the lilies and the flag are whole at both sizes, by day and in the evening. |
| 3 Hidden places | `A3`, `A5` and `A8` are gone: 50 places, 44 on the ground. |
| 4 Chosen thing | A thick dark edge inside the button, and the button stays down. |
| 5 Visitors | Up to 12 birds, 8 butterflies' beds and 8 neighbours. |
| 6 "Take back" | Marks under every placed thing and under no free place, and `R-take-how` in the band. |
| 7 Fireflies | Over the first three lilies in the evening, with `R-visit-firefly`. |
| 8 Pictures | The three postcards were made again and show the same town. They were compared as screenshots, so edges and glow differ slightly from the stored files. The stored files were kept. |

Choices where the plan was silent:

- When the owl and the fireflies arrive together, the owl's sentence comes first and the fireflies' sentence six seconds later.
- "Start again" also puts down the chosen thing, and the band goes back to the first sentence (the coordinator's decision after this round). It was checked with a short play of that step at both sizes, and picture 20 was taken again.

Not judged: smooth movement and sound.
