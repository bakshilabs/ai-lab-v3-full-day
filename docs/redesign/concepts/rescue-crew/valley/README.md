# Rescue Crew: the valley (the shared place)

This folder holds the one place that every level of Rescue Crew uses: the snowed-in valley, the rescue station on Beacon Hill, the people, the machines, the day's sums, the paper cards, the record, the discoveries, the sounds, the toys and the rule for what can be pressed. A level imports what it needs from here and changes none of it. The plan behind it is `../DIRECTION.md` and `../BUILDER-RULES.md`; where those were silent the smallest thing was chosen and written in `../QUESTIONS.md`.

Every file here uses the level kit (`../../level-kit/stage.js`) and the shared folders (`pressable`, `discovery`, `instruct`) as they are, without changing them.

## Coordinates

One square of the six-town map is 6 units. `sq(c, r)` in `layout.js` gives the middle of square (c, r) as `[x, z]`, with x running east and z running south. The valley's plot is columns 6 to 15 and rows 5 to 12 (`PLOT`). Ground height comes from `heightAt(x, z)`; Beacon Hill's top, where the station and the yard stand, is at `HILL_TOP`.

The station stands at world `STATION.at` on the hill top. Inside the station's own frame the front (glass) wall is at z = +3.5, the upper floor is at y = 3.4 and the tower's lantern room floor is at y = 10.2. `V.st(x, y, z)` in `valley.js` turns a point in the station's frame into the world.

## The files

- `layout.js`: data only, no drawing. Squares and `sq`, `span`, `PLOT`, the crew colours `COLOURS` and the station's `CORAL`, `STATION`, `HILL_TOP`, every named place in `PLACES` (Pine Row, Brook House, the school hall, the Health Hut, the bakery, the pond, the river and its stone bridge, the pavilion, Heron Hut, the farm, the allotments, Mill Lane, the port and Eco Town's edge), `ROADS`, the brook `BROOK`, the five snow posts `POSTS`, `WATER`, and `heightAt`. `CAMERAS` holds one camera for each level (`tower`, `call`, `carpark`, `flying`, `map`, `override`, `command`, `yard`, and `valley` for the whole place), each with eye, target, field of view and hour; cameras marked `room` are given in the station's frame. `STANDS` holds where the briefs put people and machines in each level's view.
- `names.js`: the looks of every named person (`NAMED`) and the skin and hair colours (`SKINS`, `HAIRS`), as plain data, so that the paper cards can draw the same faces without three.js.
- `folk.js`: `person(parent, look)` draws one person in the block style, with poses (standing, `sit`, `point`, `arms`, `hold`, `mug`, `write`), a scarf in the crew's colour, breath in the cold and small moves; `folk(parent, names, colour)` draws the named crew and valley people; `dog(parent, colour)` draws Maple. It re-exports `SKINS`, `HAIRS` and `NAMED`.
- `machines.js`: Tally (`tally`, the station's helper with its gauge), Scout the drone (`scout`), Trundle the sled robot (`trundle`), the snow posts (`post`, which show the snow depth in centimetres), the vehicles (`plough`, `truck`, `van`, `bus`), the little flags (`flag`) and `setStripes(hex)`, which changes every crew stripe to the child's colour at once.
- `station.js`: `buildStation(parent, o)` draws the coral rescue station: the ground floor with the vehicle bays and the Call Room (its rails, phones and the snow table), the upper floor with the Map Room and the Override Room, the tower with the lantern room, its telescope and stove, and the beacon on top. Every room has a digital clock (`digitalClock`). Its api returns the rooms, `clocks`, `telescope`, `phones`, `rails`, `snowTable`, `flagpole`, `brazier`, `porchLamp`, `tower`, `bayDoors`, `door`, `setTime`, `lights`, `setColour`, `open`, `beacon`, `brazierOn`, `night` and `tick`. `buildSnowTable` draws the table map of the valley used in the Map Room and the Call Room.
- `valley.js`: `buildValley(s, o)` draws the whole place into a kit scene `s`: the snowy ground, the far hills and the sea, the frozen pond and the floes on the river, the roads with their snow banks, the stone bridge, the trees, hedges and fences, every building in the briefs, the road lamps, the snow posts, the snowman, the station, the people (hidden until a level shows them), Maple, the machines in their bays, chimney steam, falling snow, sparkle on the snow, the sky, stars and the moon. Options: `hour`, `colour`, `people`, `snowfall`, `centre`, `shadowHalf`, `lit`, `open`, `haze`. The light for any hour of the day comes from `valleyLook(hour)` and `sunDir(hour)`. The returned api (`V`) gives every part by name (`V.station`, `V.people`, `V.maple`, `V.tally`, `V.scout`, `V.trundle`, `V.plough`, `V.truck`, `V.van`, `V.bus`, `V.posts`, `V.lamps`, `V.places`, `V.chimneys` and others), `V.cameras` (every room camera already turned into world coordinates), `V.toys` (what `alive.js` makes respond), and `setHour`, `setSnowfall`, `setHaze`, `setCentre`, `setColour`, `light`, `lightAll`, `groundAt`, `roadY`, `st`, `stY`, `inBay`, `onTick`, `steamOn` and `tick`.
- `day.js`: the day's sums, with no drawing and no words. `TRIAGE` and `triage(order)` for Triage Desk, `SEARCH` and `search(steps)` for Search Drone, `BOARD`, `board(hour1, hour2)`, `everyPlacement()` and `canHelp(piece, place)` for Resource Board, `OVERRIDE` and `override(answers, treeCleared)` for Override Room, `COMMAND`, `COMMAND.fitting` and `command(answers)` for Crisis Command. Times are minutes after midnight (`hm(h, m)`); `clock(t)` writes one as figures.
- `day-check.mjs`: proves every result the briefs say must come out (see below). Run it with plain Node by its full path.
- `record.js`: the game's record on the device, in local storage under `rescuecrew.v1` (the joined game uses `rescuecrew.game.v1`, the discoveries `rescuecrew.discovery.v1`). `FIELDS` are crew, triage, search, board, override, command and closing. `put` keeps the child's first answer; `get` falls back to the ready-made values from the briefs (`READY`) when a level is opened on its own; `colour()` gives the crew colour; `daybook()` and `daybookSet(level, lines)` keep the day book; `reset`; `sampleRecord('sample' | 'poor' | 'none')` and `useSample(kind)` make a test record. No name is ever kept.
- `discoveries.js`: the discovery ledger for the shared `discovery` module (`DISCOVERIES`), with fifteen events across the levels and the fact card's picture (Juno's heat tablet and Scout's lamp). The sentences of each event and of the card are empty until the writer supplies them; each event carries the number of its missing sentence under `words` (W50 to W81 in `../game/NEW-WORDS.md`). Until then the discovery module warns about the empty sentences; see `../QUESTIONS.md`.
- `cards.js` and `cards.css`: the paper of the game, as page elements (no three.js, so a level can use them on top of the picture). `slip` (a call slip with Tally's three lamps), `lamps`, `portrait` (a small face drawn from `NAMED`), `note` (a person's note with the time), `photo` (Scout's photograph), `needCard` (a place's need, with its time windows; `large: true` for the bigger version), `sourceCard` (where a fact came from) and `openable(paper)`, which marks paper that can be opened with a yellow rim and a yellow tab and never a yellow ground. The smallest words are 14px, and words wrap rather than being cut.
- `cards-demo.html`: every kind of card at its smallest size on a desk, using only words quoted from the briefs.
- `valley-sound.js`: `SOUND`, the valley's sounds made in the browser, with no sound files: short sounds (`hm`, `woof`, `crunch`, `flump`, `tick`, `whirr`, `hum`, `chirp`, `purr`, `scrape`, `chime`, `radio`, `click`, `knock`, `creak`, `clunk`, `clink`, `rustle`, `flap`, `camera`, `laugh`, `puff`), `ambience(name)` for the beds of the tower, the Call Room, the wood, the Map Room, the Override Room, Crisis Command, the yard and the valley, and `volume` and `muted`. It stays silent until the first press of the mouse.
- `alive.js`: `alive(s, V, o)` makes everything the valley draws respond to the mouse with a small move and a sound, as a toy and never as a button: people, Maple, Tally, Scout, Trundle, the vehicles, the snow posts, the houses, the scarecrows, the snowman, the snow itself, the mill wheel, the flags, the fires, Bea's car, chimney steam, the trees and the station's things. A pressable thing always wins over a toy, and toys rest while the mouse is held, while `pause()` is on and while an instruction page shows. `nod(el)` gives a page element the same small toy move.
- `click.js` and `click.css`: `clickLevel({press, pick, next, off, notNext, title})` marks every pressable thing with the shared pressable effects, picks the one next press for the turning outline, keeps an answer button (`[data-answer]`) from ever being the next press, and carries the instruct rule (`instructOff`, `canNow`), so that nothing behind an instruction page can be pressed. Paper made with `openable` and anything marked `data-rc-press` count as pressable.
- `demo.html`, `demo.js`: the sample pictures. `demo.html?shot=<name>` shows one level's camera at that level's time, with the people where the brief puts them. Names: `tower`, `call`, `carpark`, `map`, `override`, `command`, `yard`, `flying`, `valley`, `evening`.
- `shoot.mjs`: takes the sample pictures. `NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node <full path>/shoot.mjs --out=<folder> [names]` serves `docs/` on port 8911 and writes 1280 by 720 pictures and a contact sheet to `../pictures/<folder>/`. The name `cards` takes `cards-demo.html`.

## Results that must come out (proved by day-check.mjs: 25 passed, 0 failed, 14 Dec 2026)

Triage Desk
1. Tally's order gives Brook House at 9:40 and 12 degrees, Mr Ade's neighbour fitting his battery at 9:05, and a cross.
2. Putting D and B on the Now rail (in the order D, B, C, F, E, A) gives a tick, Mr Ade's battery by 8:40 and Brook House at 15 degrees or warmer.
3. The same holds for the order B, D, A, C, E, F.
4. Every order with D third gives "just in time, with ten minutes left" at 9:00.
5. The ready-made order D, B, C, F, E, A clears the tree on Mill Lane at 9:40.

Search Drone
6. Go ahead, fly to Sledging Hill, fly to Heron Hut and send: the family is reached at 11:00, with one wasted trip and a dash.
7. Footprints, fly to Heron Hut, look low and send: the family at 10:35, no wasted trip, a tick.
8. Go ahead, fly to the Fir Stand and send, then fly to Heron Hut and send: the family at 11:40, two wasted trips, a cross.
9. The ready-made flights to 4 and then 3 and a send reach the family at 10:40.
10. A fifth flight swaps the battery (20 minutes): the family at 11:15.

Resource Board
11. Tally's plan helps 3 Pine Row at 12:40, the bridge hill at 1:00 and Brook House at 1:00, and leaves the pavilion and the farm waiting: a dash.
12. Scout to Pine Row, the plough to the bridge, the truck to Brook House and Trundle to the pavilion leave only the farm waiting: a tick, with or without the van at Brook House.
13. None of the 1152 ways of placing the five pieces helps all five places in the first hour.
14. The truck to the farm, Trundle to Brook House, Scout to Pine Row and the plough to the bridge leave the pavilion waiting: a dash.
15. After the tick plan, the truck to the farm and the van to the school hall give a tick for the second hour, with the school hall helped at 1:20.
16. If nobody helps 3 Pine Row, Mrs Kaur fits the battery at 12:55.

Override Room
17. Change, Go, Change with no questions gives 14:50, 14:55 and 15:40, and three ticks.
18. Go ahead three times gives 15:30, 14:55 and 17:10, and one tick.
19. Change it three times gives 14:50, 15:25 and 15:40, and two ticks.
20. Asking a question first makes each time ten minutes later (15:00, 15:05 and 15:50).
21. Mill Lane's source time is the tree's time from Triage Desk, or 9:40 when Triage Desk has not been played.

Crisis Command
22. The fitting answer to every slip gives 12 on time and none sent wrongly: two ticks.
23. Go ahead to every slip gives 7 on time (a, b, d, f, h, j, l), 4 sent wrongly (c, g, i, k) and Pop out at 16:45: a dash and a cross.
24. Look first to every slip, then the fitting answer, gives 3 on time (c, i, k), 9 late and none wrong: a cross and a tick.
25. Go ahead to c and the fitting answer to the others gives 10 on time, with e late at 16:30: a tick and a dash.

## Using it in a level

```js
import { newScene, start, cam } from '../../../level-kit/stage.js';
import { buildValley } from '../../valley/valley.js';
import { alive } from '../../valley/alive.js';
import { clickLevel } from '../../valley/click.js';
import * as record from '../../valley/record.js';

const s = newScene(60);
const V = buildValley(s, { hour: 9, colour: record.colour(), people: true });
const C = V.cameras.call;           // world eye, target, field of view
V.setCentre([(C.eye[0] + C.at[0]) / 2, (C.eye[2] + C.at[2]) / 2], 26);   // where the shadows are sharpest
Object.assign(s, { eye: C.eye, at: C.at, fov: C.fov, minAspect: 1.7 });
alive(s, V);
clickLevel({ press: '.my-buttons button', next: '.my-next' });
start(s);
```
