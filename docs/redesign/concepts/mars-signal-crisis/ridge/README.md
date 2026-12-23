# Signal Ridge: the shared place of Mars Signal Crisis

This folder holds the place, the people, the machines, the light that travels, the models and the record of game 17. Every level uses it and no level changes it. It has no activity and no interface.

## What to run

- `node model-check.mjs` proves every "result that must come out" in the briefs. `--all` prints each one.
- `node discoveries-check.mjs` proves that the ledger adds up and that its words are the writer's.
- `NODE_PATH=$(npm root -g) node shoot.mjs --out=samples-2` makes the fifteen sample pictures (14 is the map table with Florence's band filled, 15 the order room with a card's large form open; `pictures/samples/` is the first set and is kept) at both laptop sizes and one contact sheet for each size, on port 9480. A number at the end makes only that picture, and `--size=1280` only one size.
- `demo.html?n=4` shows one sample on a page. `demo.js` is the best example of how to use the place.

## The files

| File | What it gives |
|---|---|
| `layout.js` | the plot, the places, the beams and `VIEWS`, which is the camera of each level and the pixels its brief gives for each place |
| `net-model.js` | Signal Chase: `spread`, `test`, `trail` |
| `rover-model.js` | Rover Rescue: `run(round, sends, until)`, `ring`, `left` |
| `route-model.js` | Relay Repair: `test`, `evening`, `repair` |
| `orders-model.js` | False Orders: `ORDERS`, `result` |
| `night-model.js` | Colony Blackout: `NIGHTS`, `live`, `move`; a service is `running`, `fault`, `failed` or `false`, and `sentence(result, service)` chooses the morning sentence in the fixed order |
| `rule-model.js` | The Rule at Dawn: `DAWN`, `run` |
| `sets.js` | the nine places a level stands in: `yard`, `tableRoom`, `buggyRide`, `ridgeEdge`, `orderRoom`, `nightDeck`, `dishFoot`, `newPlain`, `plot` |
| `ridge.js` | what the sets are built from: `lens`, `outside`, `places`, `threads`, `panel` |
| `things.js` | masts, dishes, buildings, cards, tapes, gauges, clips, the warning lamp and yellow plates |
| `machines.js` | Pebble, Tumble, Kite, Old Echo, Mop, the minders, the hopper and the gate |
| `folk.js` | Noor, Rafi, Idris and Dr Ilse |
| `beads.js` | beams and beads, with the checked and the stopped looks |
| `pics.js` | the small flat pictures on cards, tapes and levers |
| `mats.js`, `sky.js` | the materials, and the light of every hour (`LOOKS`) |
| `click.js` | what can be pressed; `rings(view)`, whose `step([...])` shows only the rings that answer in this step and `held(true)` lifts the rings of places that take a thing; and the yellow `ring` itself; `flat: true` lays the ring on the ground |
| `alive.js` | everything answers the mouse |
| `ridge-sound.js` | the sounds of the place, `ping`, `ambience` and `hush` |
| `record.js` | the record `marssignal.v1` and the ready-made values |
| `discoveries.js` | the ledger of direction section 9 |

## How a level uses it

```js
import { newScene, setScene, start } from '../../../level-kit/stage.js';
import * as sets from '../../ridge/sets.js';
const s = newScene(40), S = sets.ridgeEdge(s, { colour, dishes: [['far', 'cliff']] });
const rafi = S.person('rafi', { helmet: true });
s.tick = (t, dt) => S.tick(t, dt); setScene(s); start();
```

- **Pixels.** `S.V` is the lens of the view. `S.V.on(x, y, height)` gives the point of the ground, or of the table, under a pixel of the brief, and `S.V.pixel(point)` goes the other way. Pixels are those of a picture 1280 wide and 530 tall. The picture is as wide at both laptop sizes and only gains height at the larger one, so a place on the page is `x * k` and `(y - 265) * k + height / 2`, where `k` is the width of the picture divided by 1280. `demo.js` has this as `at()`.
- **Things a level works with** are in `S.parts`, and the places that stand in the picture are in `S.O.places`. `S.O.top(id)` is the point where a place's beams end.
- **A false bead or card is made by the same call as a true one.** No function here takes a sign of which is which, and a level must not add one.
- **An order card has three forms:** `T.orderCard({ ...order, form })` with `small`, `hung` or `large`. In the order room `S.parts.large(order)` opens the large form in its one place and `S.parts.large(null)` closes it.
- **The name of a notch:** `S.parts.name(service, words)` shows it while the pointer rests there, `S.parts.name(service, words, 2)` for two seconds, and `S.parts.name(service, null)` takes it away.
- **A person with `helmet: true`** who holds a mug has the lidded mug with its tube.
- The page needs `data-press-kit` on its `<html>`, as `demo.html` has it.
- **The map table** (23 December 2026, levels/1-signal-chase/ANSWERS.md, part 4): its top is plain slate `#56616e` with a rim of `#7b8794`; `tableRoom(s, { table: [top, rim] })` takes another pair for a test picture.
- **The beams on the map table** (the same day and answers) are 1.4 wide at strength 1; the weak beam stays dashed.
