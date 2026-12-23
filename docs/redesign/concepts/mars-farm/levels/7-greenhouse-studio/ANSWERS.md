# Level 7, Mars Greenhouse Studio: the floor and the camera

Written on 23 December 2026 by an independent design reviewer, from the three test pictures at each size in `pictures/camera-1280x720-20261223-024715/` and `pictures/camera-1366x768-20261223-024921/`, and from the arithmetic of `../../dome/layout.js` (run as plain numbers, with no picture rendered). No code was changed by this document. Where it differs from `BRIEF.md` or from `../../dome/ANSWERS.md`, this document wins. All places are in the 1280 by 530 picture and are scaled by the width at 1366 by 768.

## 1. Why the brief's floor cannot be built

The builder is right. With the horizon in row 110 the picture of a flat floor is fixed by two things only: how many rows there are, and how deep a tile is compared with its distance from the camera. Raising the camera or changing its angle of view changes neither; it only makes the same picture of a larger or smaller floor. A grid of 8 by 5 that is 880 pixels wide at its near edge can have a far row 70 pixels wide or a far row deep enough to click, never both, and with five rows it can never be 36 pixels deep at all. So the floor has fewer rows, as `dome/ANSWERS.md` already allows.

## 2. The decision

**The floor is 8 tiles across and 3 rows deep, 24 tiles in all.** Twenty-four places are enough: there are seven crops and eight things that stand on the floor, and lights and bunting hang from the ribs and take no tile.

| | Figure |
| --- | --- |
| Horizon | row 110 (`hor: 110`), as before |
| Camera | `L.shot({ eye: [0, 3.3, 5.2], yaw: 0, hor: 110, fov: 38 })`, exactly as in the test; it does not move |
| Near edge of the grid | row 510 (the test had 500), from 200 to 1080 across |
| Rows | 3 |
| The constant `k` in `camera-test.js` | 0.23, fixed, in place of `1 / Math.sqrt(n * (n - 1))` |
| Row edges, from near to far | rows 510, 435.2, 384.0 and 346.7 |
| Depth of a tile on the picture | 74.8 in the near row, 51.2 in the middle row, 37.3 in the far row |
| Width of a tile on the picture | 110 at the near edge, 89.4 and 75.3 at the two inner edges, 65.1 at the far edge; the far row is 70 wide at its middle |
| The far edge of the grid | from 380 to 900 across |
| A tile on the ground | 0.93 units wide and 1.52 units deep, with a gap of 5 per cent between tiles as in the test |
| The Studio's size inside | the test's enlargement stays (`big = 1.75`), inside this level only, so that the camera stands inside the glass; the dome on the dome map keeps its real size |

At 1366 by 768 every figure is 1.067 times larger, so the far tile is 39.8 deep and 74.9 wide at its middle.

The tiles are deeper than they are wide on the ground. That is right for this level: they read as planting beds, and it is what gives the far row its depth. Do not make them square.

**The check before anything else is built.** Take one test picture at each size with these figures. Go on without asking if the far row measures at least 36 deep and at least 65 wide at its far edge at 1280 by 720. If it does not, the arithmetic above has been carried out wrongly; mend that, and change no figure.

## 3. How a tile is clicked

1. **The tile is found from the floor, not from what stands on it.** While the child holds a thing, the tile under the pointer is the tile whose ground the pointer's ray meets at height 0. Plants, pots, Leila, Dibber and decorations do not stop the ray, so a tall plant in the near row never hides a far tile from the pointer.
2. **Tiles are yellow only while a thing is held.** With nothing held, every tile is the pale checker of the test picture (`#e3eae6` and `#b9c8c4`) and no tile is yellow, because a click on an empty tile then does nothing. While a thing is held, every tile that can take it has a yellow outline 3 pixels wide along its four edges, and the one tile under the pointer is filled with the button's yellow at 60 per cent with the button's dark edge. This replaces "leave the tiles yellow" in `dome/ANSWERS.md`.
3. **The held thing rides above the pointer.** Its foot is 26 pixels above the pointer's tip, so the tile it will land on can still be seen under it. On a click it drops straight to the middle of the filled tile. (The brief's "exactly under the pointer" would hide a far tile completely.)
4. **A click beside the grid** while a thing is held, but within 12 pixels of a tile's edge, counts as that tile. Any other click off the grid keeps the thing in the hand and the shelf's basket rocks once.
5. **A planted thing is lifted by a click on the plant or its pot** when nothing is held. Its hit area is its own shape and never smaller than 44 by 44 pixels.

## 4. What stands on the floor

- **Pots and plants are larger than in the test.** In the test the pumpkin in the near row is about 60 pixels tall and the far plants about 50, which is too small to tell crops apart. A pot is 0.62 units across (57 pixels wide in the near row at its middle, 43 in the far row). A seedling with its pot is at least 70 pixels tall in the near row and 46 in the far row. A crop grown under a balanced rule is, with its pot, at least 130 pixels tall in the near row and 85 in the far row. Raise the scale given to `studioPlant` until these hold, and change nothing in the plants' shapes.
- **Leila never stands on a tile.** She has two home places beside the grid, with her feet at 222 across and 450 down, and at 1058 across and 450 down (the grid there runs from 266 to 1014 across), where she is at least 150 pixels tall. She walks from one to the other along the floor behind the far edge of the grid (feet between rows 300 and 335) about once every forty seconds, and at once when the child holds a thing near her. This replaces "steps off any tile the child is about to use".
- **Dibber** hangs from 800 to 900 across and from 20 to 170 down, as in the test. Leave it.
- **The baskets after a growing** stand in one line on the floor behind the grid, from 400 to 880 across with their feet at row 330, each at least 50 pixels wide, and not on any tile.
- **The shadows of the ribs** cross the tiles in the test and darken some by a third. They stay, at no more than 15 per cent darker than the lit tile, so that the checker and the yellow outlines are always seen.

## 5. Everything else

The sun, its halo, the shelf, the rule board, the tank, the three buttons and Yusuf's note are as `BRIEF.md` and `dome/ANSWERS.md` give them. The test picture shows no sun yet; it must be there, at 620 across and 64 down, before the level's first sample picture is judged.

## 6. Changes to the brief

- "a grid of 8 tiles by 5 ... from 220 to 500 down" becomes "a grid of 8 tiles by 3, from 347 to 510 down".
- "The nearest tiles are at least 110 pixels wide and 60 deep, and the farthest at least 70 wide and 36 deep" becomes the table in part 2.
- In "The three things most likely to go wrong", "Keep the 25 degrees" no longer applies; the camera is the one in part 2.
