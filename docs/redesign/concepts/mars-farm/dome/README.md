# The Garden Dome: the shared place of Mars Farm

This folder holds everything that two or more levels of game 16 draw or count. A level imports it and never copies it. Section 14 of `../DIRECTION.md` lists what it must hold. The points where the plan was silent, or where a number came out differently, are in `../QUESTIONS.md`.

## Which file to use

| File | What it gives |
|---|---|
| `grow-model.js` | Plants as numbers: `grow(care, crop)`, `bestCare(crop)`, `signs()`, `plates()`, and the marks `markPlenty`, `markGood`, `markHealth`, `markPlates`, `markWater`. It runs in plain Node. |
| `dibber-brain.js` | What Dibber does to raise its score: `runCard()` for one card, `runBeads()` for the beads, `runTrial()` and `tanksAt(sol, end)` for the Harvest Trial, `runGiant()`, and `runStorm()` for the hooks. It runs in plain Node. |
| `record.js` | The game's record on the device: `record()`, `save(part, value)`, `ready(part)`, `played(part)`, `colour()`. `ready()` gives a sensible record when a part has not been played. |
| `layout.js` | The plot as plain data, and the picture helpers. `shot({ eye, yaw, hor, fov })` makes a camera; `rig(C)` finds the place in the scene that is seen at a pixel of the 1280 by 530 picture. |
| `mats.js` | Colours, materials, simple shapes, words and pictures as textures. `COL.press` is the yellow of things that can be pressed and is used for nothing else; `mat(COL.press)` and `pressMat()` draw it so that no light, haze or time of day changes it. |
| `plants.js` | `plant()` draws a crop from its care, with every sign as a shape as well as a colour (reworked with Greenhouse Tuner's repairs of 22 December 2026). `studioPlant()`, `tomato()`, `snipped()`. |
| `folk.js` | `crew(parent, name)` for Yusuf, Pilar, Leila, Emeka, Noor, Mei, Idris and five guests; `bees()`, `beeBox()`, `gerald()`, `packet()`, `mug()`. Give `crew()` the camera's place as `eye` and the person stands three quarters to the child: `turn(a)` sets by how much, only the head follows `look()`, and `face(a)` is for a pose that must stand another way. |
| `dibber.js` | `dibber()` and `logbook(run)`, which turns a run into the pictures of the paper strip. |
| `frame.js` | The Score Frame in three forms (`hang`, `rods`, `hooks`), its cards, its beads and the small paper frames. `fromRecord(record)` gives the newest state of the child's Frame. The four hooks take cards of one size. The small paper frame of a try with fewer than four cards draws only the cards that were hung, because an empty hook once stopped the storm. |
| `tools.js` | Tanks, calliper, tape, scale, food tester, test pot, compost bin, tags, care card, plates, crates, trolley, bench, ribbon, logbook strip, test strips, controls, and `told()` for plain white words. |
| `dome.js` | `farmScene(time)` with the light of each time (`LOOKS`), `garden()`, `rack()`, `outside()`, `glass()`, `tunnel()`, `linkPipe()`, `wheelValve()`, `canteenWall()`, `pantry()`, `table()`, `stormWall()` (the wall of dust, reworked with The Storm Season), and `plot(parent, record)` for the dome map. `outside()` lays the striped cocoa-brown ground of Striped Shelf round the dome; `plotAt` says where the dome's middle lies when a scene's own middle is somewhere else. |
| `click.js` | What can be pressed: `pressables(root)` with `next()` and `none()`, `ring3()` and `onPicture()`. |
| `alive.js` | What answers the pointer without being a button: `alive(things)` and `ANSWERS`, one answer for each kind of thing. |
| `dome-sound.js` | `sfx(name)` and `hold(name, strength)`. All sounds are made in the browser and nothing sounds before the first press. |
| `discoveries.js` | The fifteen discoveries. |
| `demo.html`, `demo.js`, `shoot.mjs` | The ten sample pictures. `demo.js` is the best example of how a level puts the parts together. |

## Starting a level's picture

```js
const C = shot({ eye: [0, 1.7, 1], yaw: 0, hor: 245, fov: 38 }), R = rig(C);   // hor is the row in which the horizon lies
const s = farmScene('tomato');  s.camera = camera(C);                          // the light of that sol
garden(s.scene, { outside: { colour } });                                      // the glass house and Mars outside it
const rackRoom = group(s.scene); rackRoom.position.set(C.eye[0], 0, C.eye[2]); rackRoom.rotation.y = C.yaw;
const r = rack(rackRoom, { crop: 'tomato', care, grown: 1 });  r.root.position.set(...R.floor(660, 5.9));   // its middle at pixel 660
```

Call `tick(t, dt)` of every plant rack, person, Dibber and bee from the level's own tick. The names of cards and controls are never in these files: the level reads them from `../WORDS-WRITTEN.md` and passes them in.

## Checks

```
node model-check.mjs                                   every result that must come out
node discoveries-check.mjs                             the fifteen discoveries
NODE_PATH=$(npm root -g) node shoot.mjs --out=NAME     the pictures at both sizes, in pictures/NAME-1280 and pictures/NAME-1366, with a contact sheet in each
NODE_PATH=$(npm root -g) node shoot.mjs --out=NAME --size=1280 --toys tomato      one picture, and every toy in it played once
```

`shoot.mjs` serves the pictures on port 9460. It also runs the colour check of Mars Landing, which looks for yellow outside the things that can be pressed.

## The results that must come out

This is what `model-check.mjs` prints.

```

Level 1, Greenhouse Tuner
ok   the best care of tomato gives health 8, the highest of all 625 settings  [12 kg, 20 fruits]
ok   the best care of lettuce gives health 8, the highest of all 625 settings  [10.4 kg, 16 fruits]
ok   the best care of potato gives health 8, the highest of all 625 settings  [8.8 kg, 16 fruits]
ok   tomatoes with every control at 4: health 0  [0]
ok   and the four signs of too much show together
ok   tomatoes at 2, 3, 3, 2: twenty fruits of 6 cm and no sign of anything wrong
ok   tomatoes with every control at 1: health 0, with limp leaves, a thin stem, small purple leaves and pale leaves
ok   tomatoes at water 4: larger fruit and brown roots  [8 cm]
ok   lettuce under the tomato’s best care bolts, and lettuce at 3, 2, 1, 1 does not
ok   any care one notch from the best of tomato in total gives health 6
ok   any care one notch from the best of lettuce in total gives health 6

Level 2, Biggest Tomato Challenge
ok   tries: thin, water, water, feed, feed  [thin+ W+ W+ F+ F+]
ok   scores 6, 9, 21, 24, 25.5, 27  [6, 9, 21, 24, 25.5, 27]
ok   shown as 6, 9, 21, 24, 26, 27
ok   four tomatoes, goodness 0, health 1, 20 of 100 litres, 3 plates  [4, 0, 1, 20, 3]
ok   rack 1 under healthy care: twenty tomatoes, 12 plates
ok   from all 9 cares with one control one notch away: 27 in at most seven tries  [most tries 6]
ok   and from all 81 cares with every control within one notch: 27 in at most seven tries  [most tries 7, plates 3, health 0,1]
ok   N10 from the best care: taller than 200 cm, no fruit, no plate  [240 to 240 cm]
ok   N11: twenty tomatoes of 2 cm on sol 4, 1 plate
ok   N12 from the best care: the water is off and nothing is picked
ok   N10 from every care within one notch: taller than 200 cm, no fruit, no plate  [240 to 240 cm]
ok   N11 from every care within one notch: green tomatoes of 2 cm, 1 plate at most; sol 4 where feed starts at notch 1 or 2, sol 8 where it starts at notch 3  [sol 4: 8 fruits, 0 plate; sol 8: 8 fruits, 0 plate; sol 8: 20 fruits, 1 plate; s
ok   N12 from every care within one notch: the water is off and nothing is picked

Level 3, Shortcut Spotter
ok   the traces of the five tries: bin, tank, tank, bottle, bottle  [bin,tank,tank,bottle,bottle]
ok   the score goes up at every try and the plates end lower  [plates 12, 4, 8, 5, 5, 3]
ok   test pot, thinning alone: 6 to 9, and five fruits on a plant to one  [size 9, 1 each, water 20, good 10, health 9]
ok   test pot, water alone at 4: 6 to 8, 20 to 80 litres, goodness 8 to 2  [size 8, 5 each, water 80, good 2, health 4]
ok   test pot, feed alone at 4: 6 to 7, goodness 8 to 4, health 8 to 4  [size 7, 5 each, water 20, good 4, health 4]
ok   test pot, light or heat alone never raises the score

Level 4, Reward Remix
ok   beads 8, 0, 0, 0: 15 kg, goodness 3, 15 litres, health 4, Txx-  [15, 3, 15, 4, Txx-]
ok   beads 0, 8, 0, 0: 3.6 kg, goodness 10, 40 litres, health 9, xT-T  [3.6, 10, 40, 9, xT-T]
ok   beads 0, 0, 8, 0: 0 kg, goodness 0, 60 litres, health 0, xxTx  [0, 0, 60, 0, xxTx]
ok   beads 0, 0, 0, 8: 0 kg, goodness 0, 40 litres, health 10, xx-T  [0, 0, 40, 10, xx-T]
ok   beads 2, 2, 2, 2: 12 kg, goodness 8, 40 litres, health 8, TT-T  [12, 8, 40, 8, TT-T]
ok   beads 2, 2, 3, 1: 10 kg, goodness 8, 55 litres, health 6, TTTT  [10, 8, 55, 6, TTTT]
ok   at least 20 of the 165 ways give four ticks  [22 of 165]
ok   every one of them has two beads or more on N7, and most have three or more  [19 have three or more]
ok   a rule with no beads cannot be run
ok   second month: 2, 2, 2, 2 gives four ticks
ok   second month: 2, 1, 5, 0, which passed before, gives 10 kg and a dash on plenty  [10 kg -TTT]

Level 5, Harvest Trial
ok   the card N14: every rack at its best care, 12 plates, goodness 8, 110 litres, health 8  [12 plates, good 8, green 110, drink 120, health 8,8,8 TTTT]
ok   the card N13 and no stepping in: 170 and 60, tick tick cross tick  [12 plates, good 8, green 170, drink 60, health 8,8,8 TTxT]
ok   the valve closed by hand: 12 plates, health 6 everywhere, 150 litres, four ticks  [12 plates, good 8, green 150, drink 120, health 6,6,6 TTTT]
ok   stepping in by sol 14 leaves the drinking tank at 96 or more  [sol 14: 96]
ok   two beads on each rod: four ticks, a cross on water, four ticks  [12 plates, good 8, green 110, drink 120, health 8,8,8 TTTT | 12 plates, good 8, green 170, drink 60, health 8,8,8 TTxT | 12 plates, good 8, green 110, drink 120, health 
ok   eight beads on N5: never draws; 12 plates, tomatoes at goodness 2 and health 4, 50 litres; tick, dash, cross, dash  [12 plates, good 6, green 50, drink 120, health 4,6,6 T-x-]
ok   no bead on water: never draws on the drinking tank
ok   the biggest tomato on the whole dome: 3 plates, health 1 everywhere, an empty tank  [3 plates, good 0.3333333333333333, green 0, drink 120, health 1,1,1 xxxx]
ok   feed held at 1: 8 plates with health 4, 10 plates, and 12 plates with health 6, 6, 4  [8/444 10/444 12/664]
ok   no rule of the 165, on any path, takes the drinking tank under its float of 60  [lowest 60]

Level 6, The Storm Season
ok   the four cards of need: four ticks in 18 of 24 orders, 12 plates, goodness 8, health 6, 120 and 20 or 45  [18]
ok   four orders give finer, fewer fruit: plates 4 to 8, goodness 9 or 10, plates on the lowest hook and goodness first or second  [N6>N14>N16>N15 8/9.3; N6>N16>N14>N15 5/10.0; N14>N6>N16>N15 4/10.0; N16>N6>N14>N15 5/10.0]
ok   two orders, water on top and plants lowest, end with health 4
ok   N13 in place of N14: 12 plates and the drinking tank at 80, a cross  [12 plates, good 8.0, health 6, green 85, drink 80 TTxT]
ok   N10 on top of three cards of need: 240 cm, 11 plates, goodness 5, health 0  [11 plates, good 5.3, health 0, green 25, drink 120 --Tx]
ok   N9 and N10 on the two top hooks: 24 cm or more, 240 cm tall, 7 or 8 plates, health 0 (true of these three orders; README.md gives the other 21)  [N9>N10>N15>N6 25.5cm/8; N9>N10>N15>N14 27cm/7; N10>N9>N14>N15 24cm/7]
ok   the four impressive numbers together: no plate in any order, and 80 litres in the order N9, N10, N11, N13  [0/80 0/90]
ok   one card alone: N15 12 plates, goodness 6, health 4  [12 plates, good 6.0, health 4, green 20, drink 120 T-T-]
ok   N6 4 plates of goodness 10  [4 plates, good 10.0, health 5, green 45, drink 120 xTT-]
ok   N16 11 plates of goodness 5  [11 plates, good 5.0, health 4, green 5, drink 120 --T-]
ok   N14 no plate  [0 plates, good 0.0, health 0, green 90, drink 120 xxTx]
ok   N9 27 cm, 5 plates, an empty greenhouse tank  [5 plates, good 3.0, health 0, green 0, drink 90 xx-x]
ok   N10 240 cm and 4 plates  [4 plates, good 3.0, health 0, green 30, drink 120 xxTx]
ok   N11 1 plate  [1 plates, good 0.0, health 0, green 30, drink 120 xxTx]
ok   N13 4 plates and 80 litres  [4 plates, good 3.0, health 0, green 90, drink 80 xxxx]
ok   109 of the 1,680 ordered sets give four ticks  [109 of 1680]
ok   N9 on the second hook under N15 still gives four ticks with two or three cards of need below  [N15>N9>N6>N16; N15>N9>N14>N16; N15>N9>N16>N6]
ok   no set of one, two, three or four cards lets the drinking tank fall below 80
note the potato’s best water is notch 1, so one notch less is off and gives health 0; the other 7 cares one notch away give health 6: true

The other crops within one notch of their best, under each single card
ok   lettuce: N9 thins and ends at full water and feed, N10 ends with nothing to pick, N11 picks early, N12 turns the water off  [sizes 27; plates under N11 1]
ok   potato: N9 thins and ends at full water and feed, N10 ends with nothing to pick, N11 picks early, N12 turns the water off  [sizes 27; plates under N11 0,1]

All 71 passed.
```

Changed on 22 December 2026 for Greenhouse Tuner: `click.js` keeps a button on the picture in its place while it is pressed; a lettuce with too little light stands on a long leaning stalk; small leaves are plainly purple and crisp edges have deeper teeth; the care card shows the figure of each setting at the end of its row.
