# Level 1: Sensor Hunt

Read `../../DIRECTION.md` and `../../BUILDER-RULES.md` first. Every sentence a child reads comes from the writer's file; the numbers W13 to W42, W289 and W290 are in `../../WORDS-NEEDED.md`. About 8 minutes. Port 9441.

## What this level is for

Part 2: "Find which physical sensor is giving a misleading picture of the base." The child walks through four rooms, compares what each sensor shows with what can be seen and with their own tester, and tests suspicious sensors. The child finds that Keeper's wrong decision began before any brain, with the measuring. The kind of play is exploring and testing with the hands.

There are two hunts. In the first, a sensor is stuck. In the second, a sensor is perfectly right about the spot where it sits and misleading about the room, and the repair is to move it. A third hunt, a slow sensor, is offered and is not required.

## Place, camera, time and light

Sol 2, 07:10. Pale pink light comes through the round windows.

- **The whole base** is the base view of section 7 of the direction. Four rooms carry a yellow ring on their floor: the Bunk Room, the Common Room, the Water Room and the Air Room. Beside each room's sensor stands, in white figures with a dark edge and the system's shape, what Keeper is told by that sensor. Beside the Common Room's figure turns Keeper's alarm lamp with its triangle.
- **A room view.** The camera is inside the room at a child's eye height and looks at the back wall, and the room fills the picture. People in a room view are 280 to 320 pixels tall. The camera goes from the whole base into a room in 1.2 seconds through the open front, and never moves while the child holds anything.

## Who is there

Idris is in the Bunk Room in his blanket. Emeka is in the Water Room at 07:10 and comes to whichever room the child is in when a test thing or a repair is needed. Mei is in the Common Room with Gerald. Commander Noor stands in the Common Room's doorway. Scoot follows the child's view from room to room and waits by the door.

## The arrangement of a room view at 1280 by 720

- **The sensor** is on the back wall at about 860 across and 200 down, 70 pixels across, with a yellow ring on the wall round it. Its figure is at least 26 pixels.
- **The sensor's card** opens at the right, from 930 to 1250 across and 90 to 400 down. It is pale paper with no dark edge. It shows a picture of what the sensor measures, one sentence that says so, and the sensor's figure, large. Its one yellow button, "This sensor is misleading Keeper", is at its foot. The card never covers the sensor or a clip place.
- **The tester** rests on a low shelf at the bottom left, at about 110 across and 470 down, 90 pixels long, with a yellow ring. Its dial shows a needle and a figure of at least 24 pixels.
- **Three clip places** are yellow rings of 56 pixels: beside the sensor at 780 across and 200 down, in the middle of the room at 560 across and 330 down, and by the window at 330 across and 220 down. A drag of the tester, or a click on the tester and then a click on a place, clips it there. When the tester is clipped beside the sensor, the two figures stand side by side at the same size.
- **The test thing** is one object with a yellow ring, held out by Emeka at the left of the picture at about 210 across and 300 down: his mug of tea in the Bunk Room and the Common Room, a bucket of water in the Water Room, and a hand fan in the Air Room. The child drags it to the sensor, or clicks it and then the sensor.
- **People** stand between 380 and 700 pixels across, in front of the back wall, and never in front of the sensor, a clip place or the card.
- **Florence's band** has "See the whole base" as a still yellow button at the left of its tray, and the story's button at the right end.
- The top left 220 by 80 pixels is kept clear for the discovery slip.

## The numbers, and the results that must come out (`hab/sensor-model.js`)

Heat is in degrees. Air is a needle from 0 to 10, where 7 and above is fresh. Water is the tank's level from 0 to 10.

| Room | Sensor shows | Tester beside the sensor | Tester in the middle | What can be seen | The test thing |
|---|---|---|---|---|---|
| Bunk Room | 21 | 9 | 9 | Frost on a third of the window, breath, Idris in a blanket | The mug for four seconds: the sensor stays at 21. The tester beside it climbs to 12 and falls back. |
| Common Room, heat | 16 | 16 | 16 | A steaming kettle, Mei in her cardigan, the heater's bars lit | The mug: the sensor climbs to 19 in three seconds and falls back in three. |
| Water Room | 6 | (the glass tube shows 6) | | The glass tube on the tank | The bucket: the tube rises to 7 at once and the sensor shows 7 six seconds later. |
| Air Room | 9 | 9 | 8 | Ribbons fluttering on the vents | The fan: the sensor's needle dips to 8 and returns. |

The first hunt's answer is the Bunk Room's heat sensor, which is stuck. The Common Room's heat sensor carries Keeper's alarm, because 16 is under Keeper's line of 18 and the heater there is already on. It is the tempting one and it is healthy.

The second hunt is in the Common Room at 07:40. Its air sensor is on the wall beside the vent.

| Where the air sensor is | It shows | What Keeper does | What is seen after two minutes |
|---|---|---|---|
| Beside the vent (where it starts) | 9 | Nothing | Mei yawns, Gerald droops, the tester at the table shows 4 |
| By the door | 6 | Turns the air maker up a little | Gerald half lifts, Mei still rubs her eyes, the tester at the table shows 6 |
| On the pillar by the table | 4, then 8 | Turns the air maker up | Ribbons flutter, Gerald stands up, Mei stops yawning, the tester at the table shows 8 |
| On the wall above the sofa | 5, then 8 | Turns the air maker up | The same good result; the sensor is seen above the sofa in every later picture |

A new sensor fitted beside the vent shows 9, as the old one did.

Part 2: "The wrong diagnosis wastes time and may make the base less safe." The three glass gauges of section 13 of the direction stand at the top right of every picture of this level, from 1040 to 1250 across and 16 to 98 down. In the first hunt the heat gauge shows 7 and the others 10; in the second hunt the air gauge shows 7. Each repair moves the base's clock by 10 minutes. A repair that does not help also drops that hunt's gauge by 1, to no less than 4, and moves the room in trouble one step: in the Bunk Room the frost covers a third, then a half, then most of the window; in the Common Room Mei yawns, then Idris yawns too, then Emeka. At the third step Commander Noor walks the people of that room to the warm end of the Common Room or opens the hand-worked air bottle, and the hunt goes on. Her calm sentence is W42. Florence's sentence for the dropped gauge is W290, and the strip's line for the clock and the gauge is W289. This level has no running clock and cannot be lost; the gauge and the clock are the cost of a wrong diagnosis, and the result strip of step 6 shows the clock's time and the gauge's figure beside the child's tries. When the faulty sensor is replaced or the air sensor is well placed, the gauge climbs back to 10.

## Step by step

1. **Two pages of instructions** (W13, W14). The first says that each room has a sensor and that Keeper only knows what its sensors tell it. The second is a page to try: the child clips the tester to a place, with "Show me".
2. **The whole base.** Florence's sentence W15 says what Keeper is told for the Bunk Room and for the Common Room, names each sensor as the source, and says that Keeper's alarm is on the Common Room. She gives no verdict. The next press is the Bunk Room's ring.
3. **The child explores** in any order. A click on a sensor opens its card (W16 to W18, one for each kind of sensor). Florence reads out each figure the child produces and says which instrument showed it (forms W20 to W23). When two figures stand side by side, Florence says both and stops there.
4. **The child names a sensor** with the card's button. Emeka comes and changes it for a new one.
   - If it is the Bunk Room's sensor, the new one shows 9. Emeka turns the Bunk Room's heater on by hand, the frost runs off the window, the breath stops, and Idris drops his blanket on a bunk. The low note returns to the chord. Florence's sentence is W24 if the child had tested that sensor first and W25 if not; W25 says what the new sensor shows and that the mug would have shown the same thing, with no blame.
   - If it is any other sensor, the new one shows what the old one did. The clock moves, the heat gauge drops by 1, the frost grows a step, and Florence lays the old figure and the new figure side by side (W26). Emeka's bubble (W27) says cheerfully that this one was fine.
5. **The second hunt.** A held sentence (W28) moves the story to the Common Room at breakfast. Mei yawns, Gerald droops, and Keeper's bubble (W29) says the air is fresh. The child tests as before. The air sensor's card now has two buttons at its foot: "Change it for a new one" and "Move it".
   - "Change it" fits a new sensor that also shows 9, the clock moves, the air gauge drops by 1, and one more person yawns (W30).
   - "Move it" shows four yellow rings on the walls. The child clicks one or drags the sensor to it. The result of the table above plays for about eight seconds. Florence's sentence is W31 to W34, one for each place.
6. **The result strip** stands on the Common Room's table as paper: one small picture of the room for each place the child has tried, with the tester's figure at the table under each, then a sentence, then a tick, a dash or a cross. Earlier tries stay on the strip and a click on one shows that picture again. "Try another place" and "Keep this place" are in the band.
7. **The third hunt, offered.** "One more hunt" stands beside "Go on". In the Water Room the tank has run over a little, because the pump kept going. The bucket test shows that the sensor is slow. Naming it brings a quick new sensor (W35 to W37).
8. **The hand-over.** In the whole base, Keeper's figure for the Bunk Room is now a dash. Florence's sentence W38 says that the new sensor shows 9 on its own window and that nothing from it is reaching Keeper. Emeka lifts the hatch of the Crawl Way.

## The discoveries

- `sensor.measure` (5): when the child has opened the cards of two sensors of different systems. The slip's sentence is W39.
- `sensor.compare` (5): the first time the tester is clipped beside any sensor. W40.
- `sensor.source` (10): when the child names the Bunk Room's heat sensor, having first clipped the tester in that room or held the mug to that sensor. W41. It is not earned if the child names it untested, and it can then be earned by playing the level again.

Each slip is pictured at the moment it appears, at both sizes, with the map button and the card in the picture.

## Where the words wait, and which press is the next one

The two pages and W28 wait for "Next". The next press is: the Bunk Room's ring in step 2; in a room, the sensor until its card has been opened, then the tester until it has been clipped once, then nothing, because what to test and what to name is the child's own; "Keep this place" once a place has given the good result; "Go on" at the end. No "Pause" is needed.

## What each choice changes

The Bunk Room is warm and clear of frost in the base view from now on. The Common Room's air sensor is drawn where the child put it in every later picture. The record keeps which sensor was named first.

## How the child tries again

Any test can be repeated as often as the child likes. A repeated film plays at twice its speed. After a repair that did not help, the child simply goes on looking. The air sensor can be moved as often as the child likes and every place tried stays on the strip.

## The record

Field `hunt`: `{ named: [ ids in order ], testedFirst: true or false, steps, airPlaces: [ ids in order ], airKept, third: true or false }`. Ready-made value: `{ named: ['bunk-heat'], testedFirst: true, steps: 0, airPlaces: ['pillar'], airKept: 'pillar', third: false }`. A poor record for checking: `{ named: ['common-heat', 'bunk-heat'], testedFirst: false, steps: 1, airPlaces: ['vent', 'door'], airKept: 'door', third: false }`.

## Sounds

The chord without its low note until the heater is on. The tester's spring. The mug's small clink, the bucket's slosh, the fan's flutter. Emeka's ratchet for a repair. Running water for the frost. Mei's yawn is a soft sigh, never a groan.

## The counts expected

Presses that only move on: at most 5. "Next" presses: 3. Decisions: at least 5 (which rooms to visit, what to test, which sensor to name, change or move, which place). Longest wait: 8 seconds. First action within 30 seconds.

## The sample path for `play.mjs`

Turn the pages; go to the Bunk Room; open the card; clip the tester beside the sensor; hold the mug to the sensor; go to the Common Room; open the heat card; hold the mug to it; go back and name the Bunk Room's sensor; second hunt: clip the tester at the table; press "Move it"; choose the door, then the pillar; keep it; go on. A second path, `--careless`, names the Common Room's heat sensor first with no test and presses "Change it" in the second hunt. A third, `--third`, plays the water hunt.

## Names for `?at=`

`told-1`, `told-2`, `base`, `bunk`, `common`, `water`, `air`, `named-right`, `named-other`, `hunt-2`, `move`, `place-vent`, `place-door`, `place-pillar`, `place-sofa`, `strip`, `hunt-3`, `handover`.

## Finished when

- Every figure in the two tables comes out of `hab/sensor-model.js`, and every sentence Florence says about a figure names the instrument that showed it.
- In every room view the sensor, the three clip places, the tester, the test thing and every face can be seen at once at both sizes, with the card open and with it closed.
- With the tester beside the sensor, the two figures are the same size and neither is covered.
- The Bunk Room's recovery can be seen without reading a word: frost gone, no breath, blanket dropped.
- The four places for the air sensor give four pictures that differ at a glance.
- A drag and a click-then-click both work for the tester, the test thing and the sensor's move.
- Florence never says that a room is warm, cold, fresh or stale as her own statement before the evidence has shown it, and never names the faulty sensor first.
- No room passes its third step, and nobody looks unwell or afraid.

## The three things most likely to go wrong

1. The child cannot tell the sensor's figure from the tester's. Give the sensor a square window and the tester a round dial, and keep the white label of each ("sensor", "your tester") beside it whenever both show.
2. Walking between rooms becomes tedious. "See the whole base" must answer in one press, and the camera's move into a room must never take longer than 1.2 seconds.
3. The second hunt looks like the first. Open it with the tester beside the sensor showing the same figure as the sensor, held for the child to see, so that it is plain at once that this sensor is not broken.
