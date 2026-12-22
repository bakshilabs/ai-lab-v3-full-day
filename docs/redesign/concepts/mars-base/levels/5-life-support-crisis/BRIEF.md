# Level 5: Life-support Crisis

Read `../../DIRECTION.md` and `../../BUILDER-RULES.md` first. Every sentence a child reads comes from the writer's file; the numbers W133 to W165 are in `../../WORDS-NEEDED.md`. About 8 minutes. Port 9335.

## What this level is for

Part 2: "Restore air, heat and water when several AI-enabled systems begin failing at once." A dust storm arrives, and three rooms go wrong together. Each trouble has its own cause, at a different stage of its own line: one at a sensor, one in a pipe and one in a brain. The child chooses how the crew should meet the emergency, moves between the rooms and the three lines, checks sensors against honest witnesses, and sends a repair to one stage at a time. The child finds that three troubles at once need not have one cause, and that guessing costs time and knocks other things over. The kind of play is triage across the whole base.

Looking is free and a repair takes ten minutes of the base's clock, as section 13 of the direction says. There is no countdown and the level cannot be lost.

## Place, camera, time and light

Day 3, 15:00. The storm fills the sky. The light is amber and dim, dust streams past every window from left to right, and teal emergency strips glow along the floors, so that every room is readable.

- **The whole base** is the base view of section 7 of the direction, in the storm.
- **A line view** is a room view arranged so that the five stages of that room's line can be seen at once, from left to right. The camera is inside the room at a child's eye height and does not move while the child holds anything.
- **The model base** is a tabletop model of the base on the workbench in the Airlock, about 600 pixels wide, with three peg figures.

## Who is there

Commander Noor is at the Airlock's bench at the start, 300 pixels tall, and afterwards in the Control Room in a woolly hat. Idris is in the Bunk Room, Mei in the Common Room with Gerald, and Kofi in the Water Room. Pip is at the Water Room's drain valve.

## The three troubles of the first storm (`hab/crisis-model.js`, set A)

| System and room | What is seen | What Keeper is told | The faulty stage | The honest witness | The repair |
|---|---|---|---|---|---|
| Air, Bunk Room | Idris yawns, the ribbons hang limp | The air sensor shows 9 | The sensor. Dust has blocked its intake and it is stuck. | The tester beside it shows 4. Gerald droops if Mei brings him in. | Mei brushes the intake clear. The sensor shows 4, the air maker speeds up, the ribbons lift. |
| Heat, Control Room | Frost creeps up the dome, Noor is in a hat | A dash: no heat data arrives | The data. The storm's shaking has turned a junction, and the triangles run out of an open pipe end. | The sensor's own window shows 11, and so does the tester. | Kofi turns the junction back. Keeper is told 11 and the heater comes on. |
| Water, Water Room | The pump shudders and bangs, a joint drips, Pip opens and shuts the drain | The water sensor shows 6 | The brain. Keeper has gone over to its storm settings, and in them the Line brain's line for filling the tank stands at 9. | The glass tube shows 6, and so does the sensor. | The line's handle appears, and the child drags it. At 3, 4 or 5 the pump goes quiet. |

Each line's other four stages are healthy, and the look inside each shows what went in and what came out, as in Fault Chase.

**A repair sent to a healthy stage** takes its ten minutes, finds nothing, and knocks something else: the crew member's work disturbs the nearest other line, and that line's room moves one extra step once. For example, lifting the floor for the healthy water pipe jogs the air pipe, and the ribbons in the next room drop for a moment.

**The steps.** Every room in trouble starts at step 0, where the trouble shows and the people are comfortable. With each ten minutes an unrepaired room moves one step: at 1 there is a hat, a yawn or a puddle; at 2 a blanket, a second yawn or a bigger puddle; at 3 Commander Noor walks that room's people to the Common Room. A room never passes step 3. With three repairs and no wasted one, no room reaches step 3.

## The three emergency responses

Florence lays three responses on the model base. Their names are working names for the writer.

| Response | What the model shows | What it changes in the play |
|---|---|---|
| "Start tracing at once" | Three peg figures stay at their posts and one goes to each fault in turn. The model's clock shows 30 minutes if no repair is wasted. | The rooms move a step with each repair, as above. |
| "Everybody to the Common Room first" | The three pegs walk to the Common Room, which takes ten minutes, and then one goes out to each fault in turn. | The play begins ten minutes later with every room one step on. Nobody is uncomfortable after that, whatever happens, so the steps show only in the rooms: frost, puddles and limp ribbons. |
| "Switch Keeper off and work by hand" | Each peg stands at a machine and works it by hand. The rooms hold steady. Keeper's eyes are dark. | The rooms do not move. Every repair takes twenty minutes, because hands are full. With Keeper off, the look inside the brain and the decision shows two dark panes, and the water fault cannot be seen until the child switches Keeper on again, after which the rooms move as in the first response. |

The first and second responses can both end with every check good. The third always ends with a dash on the clock's sentence, because it is slow.

## The arrangement of the screen at 1280 by 720

**The responses screen.** The model base stands from 340 to 940 across and 90 to 330 down, with Noor at its left between 60 and 320 across. Three paper cards stand below, from 350 to 540 down, at 90 to 430, 470 to 810 and 850 to 1190 across. Each card has a picture, the response's name, and one yellow button, "Try it on the model". When a response has been tried, a second yellow button, "Choose this", stands beside the first. The model plays each response in six seconds.

**A line view.**

- The room fills the picture from 40 to 760 across. The line's five stages stand in it from left to right, each with a yellow ring: the sensor on the wall at 140 across and 200 down; an open floor grille with the glass pipe beneath it at 300 across and 500 down; a brass porthole of 130 pixels at 430 across and 180 down, through which Keeper's card for this job is seen; a second porthole at 580 across and 180 down, through which Keeper's decision window is seen; and the machine at 700 across and 340 down. A line of light in the system's colour and shape joins them along the wall and the floor.
- **The look inside** opens on a paper card at the right, from 790 to 1250 across and 100 to 400 down: two panes side by side, each 215 wide and 190 high, with an arrow between them and one sentence under each.
- **The tester** rests at the bottom left, at 90 across and 470 down. One clip place stands beside the sensor at 215 across and 200 down.
- **The repair flag** is a small flag on a stand, with a yellow ring, at 500 across and 505 down. The child drags it to a stage, or clicks it and then a stage. The room's crew member walks to the flag and works there for five seconds.
- **The base's clock** is in white figures with a dark edge at the top right of the room, at 690 across and 105 down.
- **The people** stand between 170 and 400 across with their heads below 240 down, so that they cover neither porthole.
- **Florence's band** has "See the whole base" as a still yellow button at the left of its tray. In the third response, Keeper's own switch in the Control Room carries a yellow ring.

## Step by step

1. **The alarm.** The base view in the storm. Three alarm lamps turn, one on each of three rooms, and the chord of the base is broken. A held sentence with Noor's bubble (W133, W134) says that air, heat and water have all gone wrong at once.
2. **The responses.** One page (W135) says that each response can be tried on the model before anything is done for real. The child tries responses on the model and chooses one. After each try, Florence says what the model showed (W136 to W138) and recommends nothing.
3. **The whole base again.** If the second response was chosen, the walk to the Common Room is seen first. The three rooms' rings are yellow. A page to try (W139) asks the child to open a room and click one stage of its line.
4. **Triage.** The child goes from room to room in any order. In a line view, a click on a stage opens the look inside, and Florence reads the two panes (forms W140 to W144, one for each stage, which take the system's name). When the tester stands beside a sensor, or the child clicks the glass tube, Florence says both figures and where each came from (W145, W146).
5. **A repair.** The child sets the flag on a stage. The film of that repair plays, the clock moves, and the rooms move. Florence says what was found there (W147 for a faulty stage, W148 for a healthy one, W149 for the knock that followed). In the water line the child then drags the line (W150 to W152).
6. **Each recovery** is seen in its room at once, and the note of that system returns to the chord. When a room reaches step 3, Noor's bubble (W153) says where its people have gone, in a calm sentence.
7. **All three are back.** The base view in the storm, with every window steady and the full chord. The result strip stands on the Airlock's bench as paper: a small picture of the base, the clock's time in figures, and three sentences, each followed by a tick, a dash or a cross: air, heat and water all came back; everybody stayed comfortable; no healthy part was changed. Under them, without a mark, the three faulty stages are named with their pictures, so that the child sees three troubles and three different causes (W154 to W160).
8. **Another storm, offered.** "Play another storm" uses set B, and then set C. "Go on" leads to the hand-over.
9. **The hand-over.** Night falls in the storm. The crew go to their bunks. Florence's sentence W161 says that the storm will blow all night.

## The other storms

Set B: the air's fault is in the data (the air data arrives at the heat inlet, so the heater also runs hot); the heat's fault is in the brain (the storm setting's line stands at 8); the water's fault is in the sensor (it is stuck at 6 while the glass tube falls). Set C: the air's fault is in the brain (the line stands at 2); the heat's fault is in the sensor (it is stuck at 21); the water's fault is in the data (it runs round a coil and arrives late, so the pump overruns). `hab/crisis-model.js` holds all three sets in the form of the table above, and `model-check.mjs` proves for each set that three right repairs restore the base and that no room then reaches step 3.

## The discoveries

- `crisis.responses` (5): when the child has tried two different responses on the model. W162.
- `crisis.sources` (5): the first time the child clips the tester beside a sensor, or clicks the glass tube, in a room whose line has not yet had a repair sent to it. W163.
- `crisis.evidence` (10): when all three systems are back, every repair the child sent was to a stage the child had opened first, and no healthy part was changed. W164.

Each slip is pictured at the moment it appears, in a line view with the look inside open.

## Where the words wait, and which press is the next one

W133, the page and the page to try wait for "Next". The next press is: the first card's "Try it on the model"; then nothing among the cards, because the choice is the child's own; the nearest room in trouble in the base view; in a line view, the machine first, then the next unopened stage to its left, so that the outline walks backwards as it did in Fault Chase; it never points at the repair flag. "Go on" after the result. No "Pause" is needed, because the clock moves only when the child acts.

## What each choice changes

The base view shows a small painted spanner at each stage the child mended, in the storm and afterwards. The record keeps the response, the order of the repairs and the steps, and the Mission Debrief and Florence's third question use them.

## How the child tries again

A response can be tried on the model as often as the child likes. Every stage can be opened again. A repair that found nothing is simply followed by another look. "Try another plan" beside the result strip plays the same storm again from the alarm, with a different response if the child wishes; both strips are kept, and a click on one shows it again. A repeated film plays at twice its speed.

## The record

Field `crisis`: `{ set, response, tried: [ responses ], repairs: [ { system, stage, right } ... ], minutes, worst, moved: true or false, blind: number of repairs sent to an unopened stage }`. Ready-made value: `{ set: 'A', response: 'trace', tried: ['trace', 'common'], repairs: [ { system: 'air', stage: 'sensor', right: true }, { system: 'heat', stage: 'data', right: true }, { system: 'water', stage: 'brain', right: true } ], minutes: 30, worst: 2, moved: false, blind: 0 }`.

## Sounds

The storm's steady hiss and sand on the windows. The broken chord, with each note returning as its system is mended. The alarm's two gentle notes, once for each room and then silent. The pump's bang and shudder. Boots on the floor for a repair. Peg figures click on the model.

## The counts expected

Presses that only move on: at most 5. "Next" presses: 3. Decisions: at least 7. Longest wait: 6 seconds. First action within 30 seconds.

## The sample path for `play.mjs`

Read the alarm; try the first and the second response on the model; choose the first; open the Bunk Room; open the machine, the decision, the brain, the data and the sensor; clip the tester beside the sensor; set the flag on the sensor; open the Control Room; open stages back to the data; set the flag on the data; open the Water Room; click the glass tube; open stages back to the brain; set the flag on the brain; drag the line to 4; read the result; go on. A second path, `--careless`, sets the flag on two healthy stages without opening them. A third, `--hand`, chooses the third response and switches Keeper on again for the water line. A fourth, `--storm-b`, plays set B.

## Names for `?at=`

`alarm`, `responses`, `model-trace`, `model-common`, `model-hand`, `base-storm`, `air-line`, `air-inside-sensor`, `air-tester`, `air-repaired`, `heat-line`, `heat-repaired`, `water-line`, `water-inside-brain`, `water-line-drag`, `healthy-repair`, `step-3`, `keeper-off`, `result`, `result-poor`, `handover`.

## Finished when

- `model-check.mjs` proves the three sets, the steps for every order of repairs with none, one and two wasted, and the three responses' clocks.
- In every line view all five stages, the tester, the flag, the clock and every face can be seen at once at both sizes, with the look inside open and closed.
- Each recovery can be seen without reading a word, and each returns its own note to the chord.
- The clock's figures, the steps seen in the rooms and the result strip always agree, because all three are made from one result.
- A room at step 3 looks calm and empty, and the people from it are seen comfortable in the Common Room.
- Nobody looks frightened, ill or in danger in any picture, and the storm is never black.
- The amber light, the lamps and the dust are not the button yellow. The alarm lamps are red-orange with stripes.
- The third response's dark panes say plainly, in the writer's sentence (W165), that Keeper is switched off.

## The three things most likely to go wrong

1. The level becomes Fault Chase three times. Keep the look inside quick: one click opens a stage, and the panes are already drawn. The feeling should be of moving briskly through a house, not of sitting at a table.
2. The child cannot hold three rooms in mind. In the whole base, each room in trouble shows its system's shape, its step and, after a repair, its spanner, with no words.
3. The storm makes the pictures muddy. Keep indoors lit by the teal strips and by each room's own colour, and keep the dust outside the glass.
