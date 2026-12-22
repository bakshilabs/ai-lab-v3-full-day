# Level 6: One Cause (the final challenge)

Read `../../DIRECTION.md` and `../../BUILDER-RULES.md` first. Every sentence a child reads comes from the writer's file; the numbers W171 to W189 and W275 to W280 are in `../../WORDS-NEEDED.md`. About 4 minutes. Port 9446. "One Cause" is a working name.

This brief was revised on 22 December 2026 to `docs/redesign/MARS-REVISION-BRIEF.md`. The night is now played in real time against the three glass gauges, and it can be lost and tried again.

## What this level is for

Part 2: "Repair the actual cause of a multi-system failure and watch the base recover." In the afternoon three troubles had three causes. In the night three troubles come again, and this time they have one. Every stage of every line is doing its job, and all three brains are obeying the same wrong message from a sensor outside. The child finds what the three lines share, follows it out of the base, checks it against an honest witness, repairs it with their own hand, and watches the whole base come back to life. It is the shortest level and the grandest. Its kind of play is one deduction and one physical repair, made against a running clock.

No discovery is made here, as Part 2 says. When this level ends, the game records that the core mission is complete, before the studio and the closing.

## Place, camera, time and light

Sol 3 into Sol 4, from 02:10 to 06:30. The storm is still blowing. Every scene is deep blue and readable, with torchlight and the teal floor strips.

- **The Control Room** is seen as in Fault Chase, with the camera at the near side of the light table. It does not move.
- **The mast camera** is a view from the base's own mast, looking down at the power sensor on its post at the edge of the solar field, 240 pixels tall, with the dark panels behind it and dust streaming across. A thin dark frame with rounded corners shows that it is a camera's view.
- **The Storeroom** is seen from its doorway: rough rock walls, two warm lamps, crates, and the battery, a block as tall as Emeka with a glass tube up its side.
- **The close view** of the repair is at the power sensor itself: its glass face fills a circle 300 pixels across in the middle of the picture, with Scoot's arm and brush coming in from the right and Scoot's lamp lighting it.
- **The recovery** is seen from the base view of section 7 of the direction, at night and then at dawn.

## Who is there

All four people are in the Control Room in pyjamas, jumpers and blankets, with torches: Noor and Idris at the left, 300 pixels tall from the knees up, and Emeka and Mei, who holds Gerald, at the right. Keeper's eyes are dimmed. Scoot is by the door, and later outside.

## What is true (`hab/chain-model.js`, the night case)

At 02:10 the lights in every room fall to a dull glow, the heater's bars fade, the air maker slows and the pump slows. Keeper's decision window shows three cards with the same picture: saving power.

Each of the three lines is healthy at all five stages. Each brain has a second, small inlet, which is new to the child: the violet line with the star, which tells it how much power the base has. The look inside each brain shows the room's own reading and "power: 0" going in, and "save power" coming out, which is the right answer to that message.

The violet line begins at the power sensor outside. Its glass face is caked with the storm's dust, and its window shows 0. The glass tube on the battery in the Storeroom shows 7 of 10. The violet pipe is healthy: 0 goes in at the sensor's end and 0 comes out at Keeper's end.

| Where the child puts the triangle | What happens when it is repaired |
|---|---|
| The power sensor | The repair. See step 6. |
| A brain | Emeka changes that card in 20 seconds. Keeper still saves power in all three systems, that system's gauge drops by 2, and the crew pull their blankets closer. |
| Keeper's decision | Keeper is restarted, the chord stops for five seconds, all three gauges drop by 1, and the same three cards drop into its window again. |
| A machine, a room's sensor or a room's pipe | That part is opened and found in order. It takes 20 seconds. |
| The violet pipe | Emeka looks under the floor and finds it sound. It takes 20 seconds. |
| The battery | Emeka reads its glass tube aloud: 7. Nothing is changed. |

**The clock and the gauges.** The three glass gauges of section 13 of the direction stand at the top right of every picture of this level, and each begins the night at 8. The clock begins to run when the child closes the page of step 2. While Keeper is saving power, every gauge falls by 1 at every full 30 seconds, so with nothing done all three reach 0 at 4 minutes. The clock runs in every view, also in the mast camera, the Storeroom and the close view. It stops while "Pause" is on, and for good when the power sensor's figure reaches 7. The base's digital clock shows 02:10 at the start and moves one minute for every 6 seconds of play.

**What a repair that did not help costs.** The table's "ten minutes" are replaced by these. A repair to a machine, a room's sensor, a room's pipe or the violet pipe takes 20 seconds of the running clock and changes nothing. Changing a brain card takes 20 seconds and drops that system's gauge by 2 at once, because the new card must learn the room again; "Put it back" appears and costs nothing. Restarting Keeper stops every machine for 5 seconds and drops all three gauges by 1. Reading the battery's tube costs nothing but the seconds it takes.

**The night is lost** when any gauge reaches 0. The clock stops, Commander Noor gives the order (W275), and the film of the lost storm of level 5 plays in the night's blue: the crew in suits walk to the rover with Scoot and sit in it with its lamps on, safe and warm. The story button is "Try the night again" (W276). It plays the level from the board of step 3 with the gauges at 8. Every tile the child had opened keeps its teal circle, and the violet line stays lit as far as the child had followed it. After two lost nights in one visit, the gauges fall by 1 every 45 seconds, and Noor's bubble (W277) says that the wind is dropping a little. The level is finished only when the sensor has been cleaned.

## The arrangement of the screen at 1280 by 720

**The Control Room.**

- **The board** behind the table shows the three lines as three rows of five tiles, each tile 130 wide and 70 high. The columns' middles are at 330, 480, 630, 780 and 930 across (sensor, data, brain, decision, action) and the rows' middles are at 135, 220 and 305 down (heat, water, air), each row in its system's colour and shape. Every tile has a yellow ring.
- **The violet line** comes onto the board at 250 across and 350 down, runs right along 350 to 630, and rises behind the three brain tiles, with a small star where it enters each. Its end at 250, 350 is a round outlet with a yellow ring.
- **The look inside** lies on the light table as two lit panes, from 300 to 980 across and 380 to 540 down, each 310 wide and 150 high, with the arrow between them. The panes hold pictures and the figures on their instruments only, and no sentence; Florence's sentence in the band says what went in and what came out.
- **The people** stand between 20 and 230 across and between 1030 and 1260 across, clear of the board.
- **Florence's band** has, at the left of its tray, the triangle stamp with a yellow ring, and the still yellow buttons "See the battery" and, once the outlet has been followed, "See the power sensor". At the right end is the story button "Repair what I marked", drawn only when the triangle has been placed.
- **The three glass gauges** are at the top right of the picture, from 1040 to 1250 across and 16 to 98 down, in every view of this level, drawn as in level 5. The people at the right stand with their heads below 110 down.
- **"Pause"** is at the left end of the band and works as in level 5.
- The top left 220 by 80 pixels is kept clear.

**The mast camera** has the power sensor in the middle with a yellow ring; a click opens its card at the right, from 930 to 1250 across and 100 to 400 down, with its figure and one sentence. **The Storeroom** has the battery at the right of the middle with a yellow ring on its glass tube; a click reads the tube. In both, the stamp is in the band and can be placed on the ringed thing, and "Back to the Control Room" is a still yellow button.

## Further words of the revision

When the board opens, Florence's sentence W278 gives the gauges' figures. W279 follows a changed brain card and W280 a restart of Keeper, each in place of the matching case of W181. The pale sheet of "Pause" carries W274 of level 5.

## Step by step

1. **The dark.** A held sentence with Keeper's bubble (W171, W172): Keeper says that it has been told there is no power left, and that it is saving power in the heat, the water and the air. Florence's sentence says what is seen in the rooms and that all three systems changed in the same minute.
2. **One page** (W173) says that the board shows all three lines and that any tile can be opened. There is no page to try, because the child knows this action.
3. **The child opens tiles.** Florence reads the two panes of each (W174 for a healthy stage of any line, in a form that takes the stage and the system; W175 for a brain, which names both things that went in). When the child has opened two brains, Florence lays their panes side by side on the table for four seconds and says what both were told (W176). She does not say what it means.
4. **Following the violet line.** A click on the outlet sends a slow violet star back along the pipe, out through the wall, and the picture cuts to the mast camera as the star reaches the sensor (W177). The sensor's card shows 0 (W178).
5. **The witness.** In the Storeroom, a click on the glass tube reads 7 (W179). When the child has seen both, Florence says the two figures and where each came from (W180).
6. **The mark and the repair.** The child places the triangle and presses "Repair what I marked". For any place but the power sensor, the film of the table plays and Florence says what was found there (W181, in a form that takes the place). For the power sensor, Scoot rolls out through the Airlock into the storm, and the close view opens.
7. **The child brushes the glass.** One sentence in the band (W182), not held, with "Show me" as a still yellow button; the clock is still running. The child holds the mouse button and moves across the glass, and the dust comes away under the brush. Six clicks on the glass do the same, a patch for each. The sensor's figure climbs in whole steps as the glass clears, from 0 to 7, and at 7 the glass gleams once, the clock stops and the gauges stop falling.
8. **The recovery,** which the child watches and which takes about 25 seconds. Violet stars run in along the pipe. In Keeper's window the three cards turn over one by one. From the base view at night the lights come up room by room from west to east, each with its note; the heater's bars glow; the ribbons lift; the pump thumps; Gerald stands up; the crew cheer under the dome; the three glass gauges climb back to 10 one figure at a time; and the chord is whole. Then the night runs on to 06:30 in eight seconds: the dust thins, the sky clears, and the sun rises over the plain with a cool blue glow round it while every window shines gold. Florence's sentence W183 is in the band throughout, and W184 follows at dawn: it says in order what the child did, from the three brains to the brush.
9. **A backup, which is the child's own mark.** Commander Noor's bubble (W185) asks how the base can make sure that one dusty sensor never does this again. Three paper cards with pictures stand in front of the base at dawn, each with a yellow ring: a second sensor clipped to the battery's glass tube; a small roof over the power sensor; and Scoot brushing the sensor on an evening round. All three are good and each is seen in the base from now on. Florence says what the chosen one adds (W186 to W188).
10. **The end of the core mission.** A held sentence (W189) says that the base is safe. The game writes that the mission is complete. "Go on" leads to the base view, where the builder's table beside the rover is the next press.

## Where the words wait, and which press is the next one

W171, the page of step 2 and W189 wait for "Next", with the clock stopped. Nothing is held while the clock runs. The next press is: any brain tile until one has been opened, then the second brain tile, then the violet outlet; in the mast camera, the sensor; then "See the battery"; in the Storeroom, the glass tube; then nothing until the triangle is placed, because where to place it is the child's own; then "Repair what I marked"; the glass in the close view; none of the three backup cards; "Go on" at the end. "Skip" is offered at the left of the band during the recovery, for a child who is playing again.

## What each choice changes

The power sensor's glass gleams in every later picture. The backup is drawn where the child chose. The storm is over, and the base view is at its brightest from now on.

## How the child tries again

Every tile can be opened again, and the triangle can be moved until the repair is pressed. After a repair that did not help, the child goes on looking while the clock runs. A lost night is tried again with "Try the night again", with the child's marks kept. The backup can be changed by clicking another card before "Go on", and again at any time from the base view by a click on the power sensor's post. "Play the night again" in the base view plays this level from its beginning.

## The record

Field `night`: `{ opened: [ 'heat.brain' ... ], brains, followed, sawSensor, sawBattery, marks: [ places in order ], wasted, seconds, lowest: { air, heat, water }, lost: number of nights lost before this one, backup, complete: true }`. Lost nights are kept in a list `nightTries` beside it. Ready-made value: `{ opened: ['heat.action', 'heat.decision', 'heat.brain', 'water.brain'], brains: 2, followed: true, sawSensor: true, sawBattery: true, marks: ['power.sensor'], wasted: 0, seconds: 95, lowest: { air: 5, heat: 5, water: 5 }, lost: 0, backup: 'tube', complete: true }`.

## Sounds

The chord reduced to three faint, slow notes. The storm. Torches clicking. The violet star's tick is the highest in the game. Outside, Scoot's wheels in the dust and the wind loud for the first time. The brush on glass, pitched higher as the glass clears. Then the recovery: one note for each room, building the chord; the heater, the pump and the air maker each joining in; the cheer; and, as the dawn comes, the first music since the base view, quietly.

## The counts expected

Presses that only move on: at most 5. "Next" presses: 3. Decisions: at least 3 (which tiles to open, where the triangle goes, the backup). Longest wait: 33 seconds (the recovery and the dawn, which can be skipped on a second play; the direction allows this one long wait because it is the reward of the hour). First action within 30 seconds.

## The sample path for `play.mjs`

Read the dark; open the heat brain and the water brain; follow the violet line; open the sensor's card; see the battery and click the tube; place the triangle on the power sensor; repair; brush the glass by dragging; watch the recovery to dawn; choose the second sensor on the tube; go on. The script drives the clock through `?clock=` and finishes the brushing at second 95, with every gauge then at 5. A second path, `--careless`, changes the heat brain at second 30 and restarts Keeper at second 70, does nothing more, loses the night at second 150 when the heat gauge reaches 0, presses "Try the night again", sees its marks kept, and then plays the careful path and brushes by six clicks. A third, `--again`, plays a second time and uses "Skip" in the recovery.

## Names for `?at=`

`dark`, `told`, `board`, `open-heat-brain`, `two-brains`, `follow`, `mast`, `sensor-card`, `storeroom`, `tube`, `marked`, `wrong-brain`, `wrong-keeper`, `gauge-low`, `lost-order`, `lost-rover`, `try-again-marks`, `paused`, `brush-0`, `brush-half`, `brush-done`, `recover-1` to `recover-4`, `dawn`, `backup`, `backup-tube`, `backup-roof`, `backup-pip`, `end`.

## Finished when

- The look inside every one of the fifteen tiles is drawn from the model, and each brain's left pane shows both things that went in, with the star beside the power figure.
- The violet line can be followed by eye from the three brains to the outlet, and by the star from the outlet to the sensor, with no jump.
- The power sensor's 0 and the battery tube's 7 can each be read in its own picture, and Florence's sentence W180 gives both with their sources.
- The dust leaves the glass exactly under the brush, the figure climbs as it clears, and both the drag and the six clicks work.
- Four pictures of the recovery show the base lighting from west to east, and the dawn picture is the brightest and most inviting picture in the whole game.
- The darkest picture is readable: every face, every tile's name and the edge of the table can be made out.
- Nothing is yellow that cannot be pressed: not the torches, not the gold windows, not the rising sun.
- The mission is recorded as complete at step 10 and not before.
- `model-check.mjs` proves these runs of the night: with nothing done, every gauge reaches 0 at second 240; with the sensor cleaned at second 95 and nothing wasted, every gauge stands at 5; with the heat brain changed at second 30 and Keeper restarted at second 70, the heat gauge reaches 0 at second 150.
- The three gauges can be read in every view at both sizes, and each figure equals the model's at that second. The clock is worked out from the time of day of the machine and can be set with `?clock=`.
- A lost night can always be tried again with the child's marks kept, and the film of the lost night shows nobody afraid or hurt.

## The three things most likely to go wrong

1. The child treats the night as the afternoon again and opens every tile. The two brains laid side by side in step 3 are the turn of the level; hold them for the full four seconds with the two stars lit and everything else dimmed.
2. The recovery is over too quickly to be felt, or is one flat fade. Light one room at a time with its own note, and do not start the dawn until the cheer has finished.
3. The brushing feels like a chore. The dust must leave in soft sweeps wider than the pointer, about 70 pixels, so that eight to ten strokes clear the glass.
4. The clock spoils the grandest moment. The clock stops for good the instant the figure reaches 7, and nothing of the recovery is played against it.
