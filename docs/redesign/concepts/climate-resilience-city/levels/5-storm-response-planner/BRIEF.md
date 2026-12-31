# Level 5: Storm Response Planner

Read `../../DIRECTION.md` and `../../BUILDER-RULES.md` first. Words are referred to by their numbers in `../../WORDS-NEEDED.md`. Names in square brackets are working names of buttons. About 6 minutes. Port 9646.

## What this level is for

It is the evening before the storm. The weather service says a long heavy rain with a high tide in the middle of the night, and Bram's crew has found one drain on Low Street blocked with leaves. The child plans the night on the Twin: where the one crew goes in each two hours, when each neighbourhood is warned, when each road is closed, and which roads the ambulance and the minibus will use. Then the Twin plays one possible night, and the child sees what the order of things did: a road closed before the ambulance needed it, a warning that came after the water, the nurse at a shut gate. The child changes one thing and plays the night again.

The record: "Run a final storm with a changing tide and one blocked drain. Choose a sequence of warnings, temporary closures, protection measures and safe access routes for important community locations; then run the scenario." "The child can compare a forecast with what happens and make a second run after changing one decision."

This level plans; the final challenge is the night itself. Here time moves only under the child's hand, everything can be undone, and that is what a twin is for.

## Place, camera, time and light

Day 4, 17:30, dusk. The Lantern Room. The sky in the windows is bruised purple with a strip of orange under it, the room's lamps come on in the first seconds, and the first lamps light in the real town. Bram stands at the north-west with a mug and a clipboard, and Tam at the north-east with his cap in his hand; each is at least 220 pixels tall from the table's edge. The camera stands at the south edge, 20 centimetres higher than the standing camera, so that the Twin's roads can all be seen.

## The arrangement in the picture of 1280 by 524

This arrangement could not be settled on paper. The builder makes one test picture of it at both sizes before building anything else of the level, and it is judged before the level goes on.

- **The Twin** takes 150 to 940 across and 120 to 372 down.
- **The night rail** takes 150 to 940 across and 378 to 516 down, in three rows. The top row, 378 to 402, is the rain strip with the tide drawn under it as a wave line, and the hours 18:00, 20:00, 22:00, 00:00, 02:00 as figures. The handle, a yellow disc 56 pixels across with a moon on it, rides on this row. The middle row, 404 to 458, is **the crew's lane**: four slots, at 18:00, 20:00, 22:00 and 00:00, each 190 wide. The bottom row, 460 to 514, is **the wardens' lane**, with the same four slots. A marker in a lane is a yellow raised tile at least 60 wide and 50 tall with the picture of its action and of its place.
- **The pieces** stand in pots down the west rim, 30 to 140 across and 110 to 372 down: the crew's van, the warning horn and the road gate, each on a yellow plate 100 by 60.
- **The ambulance** stands on the Twin at Hilltop depot (15, 3) and **the minibus** at Heron House (16, 11), each on a yellow ring 56 pixels across.
- **The side column**, 980 to 1270 across and 100 to 500 down, holds a close look at a consequence when one is clicked, and at the end the result lines.
- **The tray** holds [one possible night] and the story button.

## The night, in `town/response-model.js`

The storm is long rain times 1.3 from 19:00 to 01:00 on soaked ground, with the high tide at 23:30. The Twin carries the child's layers, plan and mends. Two possible nights exist, and [one possible night] plays them in turn: the wetter one (rain times 1.15) first, then the drier one (rain times 0.9).

**The crew does one job in each slot.** There are five jobs and four slots.

| Job | Where | What it does | When it must be done |
|---|---|---|---|
| Clear the blocked drain | Low Street (10, 8) | Until it is cleared, the bakery and the Health Centre are 15 centimetres deeper | At 18:00 or 20:00. At 22:00 the water is already in |
| Door boards | The Health Centre | Its door stays dry up to 40 centimetres | At 18:00, 20:00 or, in the drier night only, 22:00 |
| The pump | Heron House | Heron House is 10 centimetres shallower from then on | At any slot |
| Shut the flood gate | The Quay | The tide stays off the Quay and the Pump House | At 20:00 or 22:00. At 18:00 it is shut before the 19:40 ferry, and Priya, the night nurse, waits at the gate in Tam's shelter until it opens at 06:00. At 00:00 the tide is already in |
| The sandbag wall | Low Street's bank | Low Street is 10 centimetres shallower and Marsh Side 15 deeper | At any slot |

**The wardens do one thing in each slot.** There are four things and four slots.

| Action | What it does | When |
|---|---|---|
| Warn Low Street | People carry things upstairs and move cars to Hilltop. It takes two hours | Water reaches Low Street at about 22:00, so at 18:00 or 20:00 |
| Warn Marsh Side | The same, and the minibus leaves Heron House for the school hall 30 minutes after the warning | Water reaches Marsh Side at about 01:00, so at 18:00, 20:00 or 22:00; at 00:00 only half is moved |
| Close the Underpass | Nothing drives into it | It floods at about 21:00, so at 18:00 or 20:00 |
| Close Quay Road | Nothing drives along the water | It floods at about 23:30 if the flood gate is open and at about 01:00 if it is shut, so at 22:00, or at 00:00 with the gate shut |

**The routes.** The ambulance goes from Hilltop depot to the Health Centre when Priya calls at 21:30: by the Underpass (short) or by Hilltop Road and Mill Lane (long, and never under water). The minibus goes from Heron House to the school hall: by Quay Road and Town Bridge (short) or by Marsh Lane and the south bank road (long, and dry until 00:00). A vehicle that meets a closed road or water turns back and takes the other way, 15 minutes later. Nobody is ever stuck in water.

**Bram's first plan**, which is on the rail when the level starts: crew: sandbag wall at 18:00, door boards at 20:00, flood gate at 22:00, clear the drain at 00:00, and no pump. Wardens: close the Underpass at 18:00, warn Low Street at 20:00, close Quay Road at 22:00, warn Marsh Side at 00:00. Ambulance by the Underpass; minibus by Quay Road.

**Results that must come out** (`model-check.mjs`): Bram's first plan, in the wetter night with the ready-made Twin, gives four consequences (the drain cleared too late and the bakery over its doorstep; water sent to Marsh Side by the wall; Marsh Side warned too late, so that only half is moved; the minibus turned back at closed Quay Road) and one small one (the ambulance turned back at the closed Underpass); the plan with the crew at drain 18:00, boards 20:00, gate 22:00 and pump 00:00, the wardens at warn Low Street 18:00, close the Underpass 20:00, warn Marsh Side 22:00 and close Quay Road 00:00, the ambulance by Hilltop Road and the minibus by either way, gives no consequence in both nights and leaves all five key places dry; shutting the gate at 18:00 gives the nurse at the gate; with Bram's board kept from level 3, no night keeps Heron House dry.

## Step by step

1. **The pages `told-1` to `told-3`.** `told-1`: the storm comes tomorrow night, and the forecast slip from the printer, with its rain and tide (W-S1), and Bram's bubble about the blocked drain (W-S2). `told-2` is the page to try: slide a marker along its lane (W-S3), with "Show me", which slides the door boards from 20:00 to 22:00 and back while the water under the Health Centre's staff changes. `told-3`: Bram's first plan is on the rail, the night can be dragged like any storm, and nothing is real until tomorrow (W-S4). The last page's button is [look at the night] (W-S5).
2. **`look`.** The handle has the outline. The child drags the night. The Twin shows the forecast with Bram's plan in force: water, the tide rising in the harbour, the crew's tiny van moving from job to job at each slot, horns sounding as small rings, gates dropping. A click on any key place raises its staff with the Twin's range at that moment and its doorstep line. When the handle has been at the high point and three key places' staffs have been raised, before anything is changed, `night.exposed` is made. Florence's line follows the handle (W-S6, a pattern: the time, and the range at the staff last raised).
3. **`plan`.** Everything can now be moved, and nothing has the outline.
   - **A marker slides along its lane** and clicks into a slot. If the slot is taken, the two markers change places. While a marker is held, the handle jumps to the marker's time and the Twin shows that moment, so the water moves under the child's hand as the action moves through the night.
   - **A marker is lifted out** by dragging it up onto the Twin's rim, where it returns to its pot; **a piece from a pot** is set on the Twin at one of its ringed places and its marker appears in its lane at the handle's time, or in the nearest free slot. The crew's van can go to the five job places; the horn to Low Street and Marsh Side; the gate to the Underpass and Quay Road.
   - **A vehicle is driven** by dragging it along the roads. Junctions are small posts; the vehicle follows the pointer from post to post and its route is drawn behind it as a dotted line in its own colour. Let go at its destination, the route is set. Each has two ways.
   - Florence says, once, what can be moved (W-S7).
4. **`night`.** [one possible night] plays the whole night in 20 seconds, with the clock's figures running, and the child may take the handle at any time. This is one night out of the Twin's range, and it is drawn differently from the forecast: the water is one sheet with no band, each key place's staff shows the forecast band with a bright dot for this night's water, and a small cloud beside the clock is large for the wetter night and small for the drier. Each action plays where it happens. Each consequence plays where it happens and leaves a small white mark there, which can be clicked for a close look in the side column with one sentence (W-S8 to W-S14, one for each consequence): the drain cleared after the water came; the wall's water in Marsh Side; a warning after the water; the minibus turned back; the ambulance turned back; the nurse at the gate; the gate shut after the tide.
5. **`morning`.** At 06:00 the water drains, and the result lines stand in the side column (W-S15 to W-S18): key places dry, out of 5; neighbourhoods warned in time, out of 2; journeys made without turning back, out of 2; neighbourhoods made deeper by our own work. Florence states what this night showed and that it was one night out of the Twin's range (W-S19, chosen by the count of consequences: none, one or two, more). Bram's bubble (W-S20, two cases).
6. **`again`.** The tray shows [change the plan], with the outline if there was any consequence, and [go on], with the outline if there was none. [change the plan] returns to step 3 with the marks of the last night still on the Twin. The second possible night played with a different set or times of actions makes `night.alt`. `night.revise` is made at the end of a night that no longer shows a consequence whose cause the child changed since the night that showed it.
7. **`done`.** On [go on] the plan on the rail is the kept plan. Tam pins a copy on the cork wall. If the kept plan still has consequences, Florence states how many, with no blame (W-S21).

## Which press is the next one

The handle in `look`; [one possible night] once anything has been changed, or at once if the child presses it. In `plan` nothing has the outline.

## Discoveries (each once only)

- `night.exposed`: step 2. `at` is the third staff.
- `night.alt`: the end of a second night with a different plan. `at` is the rail.
- `night.revise`: step 6. `at` is the place where the consequence no longer shows.

## Raising the level here

- **Visual.** Dusk falls while the child works: the orange strip narrows, the windows darken to deep blue, the real town's lamps come on street by street, and by the end the Twin and the room's lamps are the light. On the Twin the night is told by the Twin's own tiny lamps along its streets, which go out where water covers them.
- **The feel of the main action.** A marker on its lane is time made into a thing. As it slides, the water on the Twin slides with it, so the child feels the difference between 20:00 and 22:00 in their hand. The slots click like a heavy switch. The vehicles hug the roads and tug towards the next post.
- **Effects.** A warning is a ring of sound drawn as three rings spreading over a neighbourhood, after which its tiny windows light upstairs one by one. A cleared drain takes its water in a whirl. The flood gate drops across the Quay and the harbour's water stands against it. The sandbag wall's flow lines turn towards Marsh Side. A vehicle that meets a gate stops, its lamps blink twice, and it turns.
- **The moment.** Sliding the flood gate from 18:00 to 20:00 and seeing the last ferry come in and Priya walk up the steps.
- **Sound and music.** The rising-stakes piece, which gains a layer for every two hours the handle passes and loses it going back. Each action has its sound where it plays: boots and a van door; a hand siren's one rising call; a metal bar dropping into its catch; the ferry's horn at 19:40. The Twin's rain and rising tone, as in level 2. The marker's heavy click. The real wind is beginning to press on the glass.

## What each choice changes

The kept plan is the plan the town starts the real night with. Its markers stay on the Twin's rail and its routes on the Twin's roads, on the map and in the final challenge.

## How the child tries again

As often as they like. Every earlier night's result stays as one small row in the side column, newest on top, at most three.

## The record

`night: { first, shown }`, each `{ crew: [job or null for each slot], wardens: [...], ambulance, minibus, nights: [{ kind, dry, warned, journeys, deeper, consequences: [...] }] }`. Ready-made: the plan in "Results that must come out" that gives none.

## The counts expected

`moveOn` 4, `decisions` at least 6, `nexts` 3, `firstAction` within 30 seconds of the last page, `longestWait` at most 20 seconds (a possible night, which the child can drag).

## The sample path for `play.mjs`

The pages with "Show me"; the handle to the high point; staffs at the bakery, the Health Centre and Heron House; [one possible night]; the marks of the drain and the minibus; [change the plan]; the drain to 18:00 (the wall moves to 00:00); the wall lifted out; the pump set at Heron House; Marsh Side's warning to 22:00 (Quay Road's closing moves to 00:00); the ambulance by Hilltop Road; the minibus by Marsh Lane; [one possible night]; [go on]. A second path, `--careless`, plays Bram's plan once and goes on. A third, `--gate`, slides the gate to 18:00 and plays a night.

## Names for `?at=`

`told-1` to `told-3`, `layout-test`, `look`, `look-high`, `plan`, `marker-held`, `swap`, `piece-held`, `drive`, `night-2000`, `night-high`, `mark-drain`, `mark-wall`, `mark-nurse`, `mark-ambulance`, `morning`, `again`, `clean-morning`, `done`.

## Finished when (each with a picture at both sizes)

1. The test picture of the arrangement shows every road of the Twin, both lanes, all eight markers and both vehicles, with nothing over anything, and has been judged.
2. A held marker shows the Twin at that marker's time, in three pictures at three slots with three different waters.
3. A possible night can be told from the forecast at a glance: a dot on a band, not a band alone.
4. Each of the seven consequences is seen where it happens and in its close look.
5. The nurse is seen in Tam's shelter, dry and with a cup of tea, and then walking up the steps when the gate is at 20:00.
6. The result lines never lie over a marker, a pot or the tray.
7. `model-check.mjs` prints the results listed.
8. `mouse.mjs` slides, swaps, lifts and sets markers and drives both vehicles with the real mouse, by drag and by click, then click.

## The three things most likely to go wrong

1. Eight markers, five job places and two routes are a lot. Bram's first plan is already on the rail, so the child changes a plan and never fills an empty one.
2. The level could turn into moving tiles on a strip. The Twin must answer every slide, and every consequence must happen on the Twin, in the town, not in words.
3. Anything that looks like a person in danger. Nobody is: the nurse has tea, the minibus turns back on a dry road, and people warned late are upstairs.
