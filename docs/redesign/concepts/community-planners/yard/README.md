# Community Planners: the shared place

Everything that more than one level needs is in this folder. A level uses it and does not change it. All people, buildings, pieces, coins, prices, sounds and rules come from here.

To look at it, open `demo.html?shot=grey` (also `table`, `poles`, `spring`, `autumn`, `door`, `square`, `photo`, and for checking `ride`, `steps`, `gate`, `pieces`, `dusk`, `winter`, `painted`). Add `&rec=two` or `&rec=three` for another ready-made record, and `&walk=1` to press the toys. `shoot.mjs` saves the pictures; its first lines say how.

## The page
- `yard.css` is loaded after the kit's style sheets. It makes the band 150 pixels high, so that the picture is 1280 by 570. The class `told` is for white words on the picture.
- Call `setPlace({ ..., label: '' })` so that the kit's old label is empty.
- Wait for the fonts before drawing paper: `await document.fonts.load('800 20px Bricolage')` and the same for `'700 20px Inter'`.

## The functions
| File | What a level may call |
|---|---|
| `cam.js` | `CAMERAS` (map, table, tower, path, street, door, square). `street` is the path camera with its eye at 2.4, and `across` looks from the far pavement of the Port Road at the front of First Street (level 3's `ANSWERS.md`); both are for level 3 only. `pic(camera)` gives `use(scene)`, `ground(px, py, y)`, `deep(px, py, d)`, `tall(point, pixels)`, `turn(point)`, `px(point)` and `rig(parent)`, so that a thing stands where a brief gives its pixels. |
| `light.js` | `LOOKS`, `lightScene(name, { half, focus })`, `setLook(scene, name, share, from)` to move from one light to another, `clouds(scene, places)`. |
| `site.js` | `buildSite(scene, { stage, rec, season, year, top, near, folk })`: stage 0 is the yard as found, 1 the painted plan, 2 built, 3 with the upgrades, 4 with the three doors, 5 with the Square. It gives `at(plot)`, `top(plot)`, `buildings`, `blocks`, `things`, `tick`. Also `buildDeck(scene, view, { greta, night })`, `standAt(group, view, list)`, `asThings(people)`, `SPOTS`. `signPost(name, { site, V, parent })` draws one of the round yellow signs that open the levels and gives `mid`, the pixel of its middle; `SIGNS` holds their places. `signs(open, { site, V, parent })` draws the signs of the open levels and no others; a sign is 56 pixels across. `atHome(site, view, families)` puts families at their own doors, balconies and windows for the photograph. `COMPOST` and `SHED` are the places on the verge beside the bins, and `verge(group, order, season)` draws what is built there. `WASTE`, `GATE` and `BIN_HOME` are the one waste point, the gate it stands across, and the place beside the gate for the store or the rack; `carSpots(state)` says where the parked cars stand. `near: true` leaves out what `streetSet()` draws itself. |
| `hut.js` | `buildHut(scene, view, { round, plan, tray, states, photos })` gives `spot(plot)`, `put(id, plot)`, `setPlan(plan)`, `tin`, `tray`, `plots`, `people`. `planPicture()` draws a plan as a small photograph. |
| `sets.js` | `towerSet` (level 2), `streetSet` (level 3), `doorSet`, `stepsSet` and `gateSet` (level 4), `squareSet` (level 5), `slip`, `icon`, `stateIcon(x, need, state, X, Y, z)` (the small picture of a need for the box of 44 pixels), `chargeIcon` (for the "Also" row), `ring`, `wishCard`, `doorTable`. The sets of level 4 give `table.show(asked)`: one card until Florence has been asked again, and three afterwards. |
| `paper.js` | `paper(rig, x0, y0, x1, y1, d, draw, { edge, pin, curl })`. A yellow edge only on paper that can be pressed. |
| `pieces.js` | `building(parent, id, { form, s, wall, season, lit, sun, paint })` with the forms full, timber and outline; `TABLE` is the size on the table. `block(parent, floors, { form, i })` with the forms full and poles. `piece(parent, kind, o)`; `KINDS` lists every kind for levels 3 to 6. `tree`, `flowers`, `hedge`, `bus`, `string`, `lamp`, `car`, `lorry`, `crow`, `bird`, `bike`. |
| `folk.js` | `who(parent, name)`, `family(parent, 0 to 11)`, `twins`, `suitcase`. A person has `mood(2, 1, 0 or null)`, `pose(name)`, `at`, `face`, `look`, `wave`, `tick`. |
| `coins.js` | `coinHTML`, `coinDisc`, `drawCoin`, `priceTag`, and `tin()` with `set`, `out`, `back`, `missing`, `total`. |
| `ride.js` | `buildRide(scene, { sec })` with `pose(share)`, `play()`, `stop()` and `BRIDGE`, the share at which the sentence changes. |
| `alive.js` | `makeAlive(scene, things, { busy })`: every thing answers the mouse with a movement or a sound. |
| `click.js` | `pressables(root)` with `next(element)` and `none()`; `drag(canvas, { can, start, move, drop })`. |
| `sounds.js` | `sfx(name)`, `bed(name)`, `setSound(on)`, `NAMES`. |
| `record.js` | `field(name)`, `save(name, value)`, `finish(level)`, `replay()`, and the three ready-made records `RECORDS`. |
| `discoveries.js` | `DISCOVERIES`, the ledger for `../../discovery/`, with the writer's sentences. |

The models hold the rules and have no picture in them: `place-model.js`, `poles-model.js`, `year-model.js`, `doors-model.js`, `square-model.js`.

## The checks
`node model-check.mjs` takes about six seconds. It prints 58 passed and 0 failed. Every figure agrees with the briefs:
- Level 1 has 9,435,768 arrangements with nobody not happy. None has all five neighbours glad; 42,232 have everybody glad but Halima, and 198,562 everybody glad but Amir.
- Level 2 has 37,374 of 1,953,125 arrangements with nobody not happy. None has all five groups glad, and four are glad in two ways.
- Level 3 has 42 of 120 orders that the coins can pay for. In 18 all three needs are fine at the end, and 6 of those touch no neighbour and leave one coin.
- Level 4 has at least two fixes at every door that leave nobody not happy.
- Level 5 has at most four neighbours glad, and three when Wilf's bench waits.

`node discoveries-check.mjs` passes: the shared module accepts 5, 5 and 15 points for each mini-game, and every event has its sentences.

## The pictures
The sixteen samples after the director's second round of answers, with their two contact sheets, are in `pictures/samples-3/`. Those after the first round are in `pictures/samples-2/`. The first sixteen are in `pictures/samples/`. The proof for the world map is in `pictures/proof/`; `world-proof.html` makes it with the shared `buildWorld()` unchanged. The other folders hold earlier tries and checks.

## The forecast of level 3
`forecast(order, id)` in `year-model.js` gives one row with two boxes, `{ when: 'now' }` and `{ when: 'after' }`. No upgrade's boxes depend on another upgrade. `charge` is true on the sheet of the second card when the bike shelter and either the wind turbine or the solar panels are both built, for the "Also" row; `charges(order, season)` says the same for the street. `happened(order, id, upTo)` gives the same two boxes with `state` empty until a season has ended. No sheet is drawn here; level 3 draws it.

## The ramps at the grass steps (23 December 2026)
`stepsSet` in `sets.js` now places the straight ramp and the zigzag ramp as level 4 does, so that both can be seen in front of the grass bank. The pictures are in `pictures/ramps-1/`.
