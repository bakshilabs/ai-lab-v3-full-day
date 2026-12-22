# Level 5: Life-support Crisis

Read `../../DIRECTION.md` and `../../BUILDER-RULES.md` first. Every sentence a child reads comes from the writer's file; the numbers W133 to W165 and W263 to W274 are in `../../WORDS-NEEDED.md`. About 8 minutes. Port 9445.

This brief was revised on 22 December 2026 to `docs/redesign/MARS-REVISION-BRIEF.md`. The level is now played in real time against the three glass gauges, and a storm can be lost and tried again, as Part 2's record asks ("Time matters, but guessing creates cascading failures").

## What this level is for

Part 2: "Restore air, heat and water when several AI-enabled systems begin failing at once." A dust storm arrives, and three rooms go wrong together. Each trouble has its own cause, at a different stage of its own line: one at a sensor, one in a pipe and one in a brain. The child chooses how the crew should meet the emergency, moves between the rooms and the three lines, checks sensors against honest witnesses, and sends a repair to one stage at a time. The child finds that three troubles at once need not have one cause, and that guessing costs time and starts new failures. The kind of play is triage across the whole base.

The level is played against a running clock, as section 13 of the direction says. While a system is not mended, its glass gauge falls by 1 every 30 seconds, and looking takes real time too. If any gauge reaches 0, the storm is lost: the crew leave for the rover, and the child tries the storm again.

## Place, camera, time and light

Sol 3, 15:00. The storm fills the sky. The light is amber and dim, dust streams past every window from left to right, and teal emergency strips glow along the floors, so that every room is readable.

- **The whole base** is the base view of section 7 of the direction, in the storm.
- **A line view** is a room view arranged so that the five stages of that room's line can be seen at once, from left to right. The camera is inside the room at a child's eye height and does not move while the child holds anything.
- **The model base** is a tabletop model of the base on the workbench in the Airlock, about 600 pixels wide, with three peg figures.

## Who is there

Commander Noor is at the Airlock's bench at the start, 300 pixels tall, and afterwards in the Control Room in a woolly hat. Idris is in the Bunk Room, Mei in the Common Room with Gerald, and Emeka in the Water Room. Scoot is at the Water Room's drain valve.

## The three troubles of the first storm (`hab/crisis-model.js`, set A)

| System and room | What is seen | What Keeper is told | The faulty stage | The honest witness | The repair |
|---|---|---|---|---|---|
| Air, Bunk Room | Idris yawns, the ribbons hang limp | The air sensor shows 9 | The sensor. Dust has blocked its intake and it is stuck. | The tester beside it shows 4. Gerald droops if Mei brings him in. | Mei brushes the intake clear. The sensor shows 4, the air maker speeds up, the ribbons lift. |
| Heat, Control Room | Frost creeps up the dome, Noor is in a hat | A dash: no heat data arrives | The data. The storm's shaking has turned a junction, and the triangles run out of an open pipe end. | The sensor's own window shows 11, and so does the tester. | Emeka turns the junction back. Keeper is told 11 and the heater comes on. |
| Water, Water Room | The pump shudders and bangs, a joint drips, Scoot opens and shuts the drain | The water sensor shows 6 | The brain. Keeper has gone over to its storm settings, and in them the Line brain's line for filling the tank stands at 9. | The glass tube shows 6, and so does the sensor. | The line's handle appears, and the child drags it. At 3, 4 or 5 the pump goes quiet. |

Each line's other four stages are healthy, and the look inside each shows what went in and what came out, as in Fault Chase.

**The three glass gauges** (section 13 of the direction) stand at the top right of every picture of this level. Air, heat and water each begin the storm at 10.

**The clock** begins to run when the child closes the page to try of step 3, in the whole base after the response is chosen. It runs in every view of the level from then on, also while a look inside is open and while Florence's sentence is in the band. It stops while "Pause" is on, when all three systems are back, and when a gauge reaches 0. The base's digital clock shows 15:00 at the start and moves one minute for every 6 seconds of play.

**The fall.** While a system has any fault, its gauge falls by 1 at every full 30 seconds of the running clock. When a system has no fault left, its gauge rises by 1 every 10 seconds until it shows 10.

**A repair** takes 15 seconds. The room's crew member walks to the flag and works there, and a ring on the flag's stand fills as the work is done. The clock runs meanwhile, and the child may leave the room and look elsewhere. Each room has its own crew member, so repairs in different rooms can run at the same time, but one room has one repair at a time.

**A repair sent to a healthy stage** takes its 15 seconds, finds nothing, and starts a new failure in the next line. The crew member's work jogs that line's machine valve shut. That line's gauge drops by 2 at once, and that line gains a fault at its action stage, which needs a repair of its own: the look inside its action then shows the order to run going in and nothing coming out. If that line had already been mended, it is in trouble again and its gauge falls again. The next line is fixed: a wrong repair in the air line jogs the heat line, one in the heat line jogs the water line, and one in the water line jogs the air line. A line gains at most one jogged valve in one storm; a second knock on the same line only drops its gauge by 2.

**A repair sent to the faulty stage without opening it first** mends it. It is kept in the record as a blind repair and the discovery `crisis.evidence` is then not made.

**How the rooms look as a gauge falls.** At 7 and below the room shows a hat, a yawn or a puddle. At 4 and below it shows a blanket, a second yawn or a bigger puddle, and the gauge's figure turns red-orange with a triangle beside it. At 2 and below Commander Noor's bubble (W263) warns that the base will have to be left if that gauge reaches 0.

**The storm is lost** when any gauge reaches 0. The clock stops. Commander Noor gives the order (W264). A film of 8 seconds follows: the four people put on their suits in the Airlock, walk out to the rover with Scoot, and sit in it with its lamps on, safe and warm, while the base's windows go dark one by one. The result strip is then shown with a cross beside its first sentence. The story button is "Try this storm again" (W265). It plays the same set from the whole base, without the page to try, with the same response, the gauges at their starting figures and no fault mended. Every stage the child had opened keeps its small mark of a teal circle or a red-orange triangle, so that the child's work is kept. "Choose another response" is a still yellow button beside it and goes back to step 2.

**After two lost storms** in one visit, the third and later tries are easier without the child being told a rule: every gauge falls by 1 every 45 seconds, and Commander Noor's bubble (W266) says that the storm is easing a little.

**The level is finished** only when a storm has been survived.

## The three emergency responses

Florence lays three responses on the model base. Their names are working names for the writer.

| Response | What the model shows | What it changes in the play |
|---|---|---|
| "Start tracing at once" | Three peg figures stay at their posts and one goes to each fault in turn. The model's three gauges end at 8, 5 and 3 and its clock shows 3 minutes 45 seconds. | The play is as written above: gauges from 10, a fall of 1 every 30 seconds, repairs of 15 seconds. With nothing mended the storm is lost at 5 minutes. |
| "Everybody to the Common Room first" | The three pegs walk to the Common Room, which takes 30 seconds, and then one goes out to each fault in turn. The model's gauges end at 7, 6 and 4 and its clock shows 4 minutes 25 seconds. | The walk is seen as a film of 6 seconds, and the play begins with every gauge at 9. With everybody in one room the base uses less, so every gauge falls by 1 every 45 seconds. Every repair takes 25 seconds, because the crew member walks from the Common Room. With nothing mended the storm is lost at 6 minutes 45 seconds. |
| "Switch Keeper off and work by hand" | Each peg stands at a machine and works it by hand. The model's gauges hold at 10. Keeper's eyes are dark, and no peg is free to mend anything. | The play begins with Keeper off and the gauges holding. No repair can be sent while Keeper is off, because every hand is full, and the flag is not drawn. The look inside the brain and the decision shows two dark panes; the sensor, the data and the action can be opened. Keeper's own switch in the Control Room carries a yellow ring. When the child switches Keeper on, the play is as in the first response. The child may switch Keeper off again when no repair is running: the gauges go on falling for 10 seconds while the crew reach the machines, and then hold. |

The model's film of the first two responses supposes one flag set every 70 seconds and none wasted. Florence says what the model showed and recommends nothing. All three responses can end with every check good.

## The arrangement of the screen at 1280 by 720

**The responses screen.** The model base stands from 340 to 940 across and 90 to 330 down, with Noor at its left between 60 and 320 across. Three paper cards stand below, from 350 to 540 down, at 90 to 430, 470 to 810 and 850 to 1190 across. Each card has a picture, the response's name, and one yellow button, "Try it on the model". When a response has been tried, a second yellow button, "Choose this", stands beside the first. The model plays each response in six seconds.

**A line view.**

- The room fills the picture from 40 to 760 across. The line's five stages stand in it from left to right, each with a yellow ring: the sensor on the wall at 140 across and 200 down; an open floor grille with the glass pipe beneath it at 300 across and 500 down; a brass porthole of 130 pixels at 430 across and 180 down, through which Keeper's card for this job is seen; a second porthole at 580 across and 180 down, through which Keeper's decision window is seen; and the machine at 700 across and 340 down. A line of light in the system's colour and shape joins them along the wall and the floor.
- **The look inside** opens on a paper card at the right, from 790 to 1250 across and 110 to 410 down: two panes side by side, each 215 wide and 190 high, with an arrow between them. The panes hold pictures and the figures on their instruments only, and no sentence; Florence's sentence in the band says what went in and what came out.
- **The tester** rests at the bottom left, at 90 across and 470 down. One clip place stands beside the sensor at 215 across and 200 down.
- **The repair flag** is a small flag on a stand, with a yellow ring, at 500 across and 505 down. The child drags it to a stage, or clicks it and then a stage. The room's crew member walks to the flag and works there for 15 seconds.
- **The base's clock** is in white figures with a dark edge at the top right of the room, at 690 across and 105 down.
- **The three glass gauges** are at the top right of the picture, from 1040 to 1250 across and 16 to 98 down, in the base view and in every line view: three small glass tubes side by side, each with its system's shape above it and its figure below it, at the size the shared shell draws it (at least 22 pixels). They have no box, pill or outline. When the look inside is open, its card begins at 110 down and does not cover them.
- **"Pause"** is a small still yellow button at the left end of Florence's band. While it is on, the clock and every film stop, the picture is dimmed under a pale sheet, nothing in the picture can be opened, and the button reads "Carry on".
- **The people** stand between 170 and 400 across with their heads below 240 down, so that they cover neither porthole.
- **Florence's band** has "See the whole base" as a still yellow button at the left of its tray. In the third response, Keeper's own switch in the Control Room carries a yellow ring.

## Step by step

1. **The alarm.** The base view in the storm. Three alarm lamps turn, one on each of three rooms, and the chord of the base is broken. A held sentence with Noor's bubble (W133, W134) says that air, heat and water have all gone wrong at once.
2. **The responses.** One page (W135) says that each response can be tried on the model before anything is done for real. The child tries responses on the model and chooses one. After each try, Florence says what the model showed (W136 to W138) and recommends nothing.
3. **The whole base again.** If the second response was chosen, the walk to the Common Room is seen first. The three rooms' rings are yellow. A page to try (W139) asks the child to open a room and click one stage of its line.
4. **Triage.** The child goes from room to room in any order. In a line view, a click on a stage opens the look inside, and Florence reads the two panes (forms W140 to W144, one for each stage, which take the system's name). When the tester stands beside a sensor, or the child clicks the glass tube, Florence says both figures and where each came from (W145, W146).
5. **A repair.** The child sets the flag on a stage. The crew member walks there and works for 15 seconds while the clock runs and the gauges fall. Florence says what was found there (W147 for a faulty stage, W148 for a healthy one, W149 for the knock that followed). In the water line the child then drags the line (W150 to W152).
6. **Each recovery** is seen in its room at once, the note of that system returns to the chord, and its gauge climbs back to 10. When a gauge shows 2 or less, Noor's bubble (W263) gives her warning. If a gauge reaches 0, the storm is lost as written above (W264, W265), and the child tries again.
7. **All three are back.** The base view in the storm, with every window steady and the full chord. The result strip stands on the Airlock's bench as paper: a small picture of the base, the time the storm took in minutes and seconds, the lowest figure each of the three gauges reached, the number of repairs sent to healthy parts, and three sentences, each followed by a tick, a dash or a cross. The first is that air, heat and water all came back before any gauge reached 0: a tick if they did, a cross if the storm was lost. The second is that no healthy part was changed: a tick for none, a dash for one, a cross for two or more. The third is that every repair went to a stage that had been opened first: a tick for all, a dash otherwise (W154 to W157 for the time and the three sentences, W267 for the gauges' lowest figures and W268 for the repairs sent to healthy parts). Under them, without a mark, the three faulty stages are named with their pictures, so that the child sees three troubles and three different causes (W154 to W160).
8. **Another storm, offered.** After a storm that was survived, "Play another storm" uses set B, and then set C. "Go on" leads to the hand-over. After a storm that was lost, the buttons are "Try this storm again" and "Choose another response", and "Go on" is not drawn.
9. **The hand-over.** Night falls in the storm. The crew go to their bunks. Florence's sentence W161 says that the storm will blow all night.

## The other storms

Set B: the air's fault is in the data (the air data arrives at the heat inlet, so the heater also runs hot); the heat's fault is in the brain (the storm setting's line stands at 8); the water's fault is in the sensor (it is stuck at 6 while the glass tube falls). Set C: the air's fault is in the brain (the line stands at 2); the heat's fault is in the sensor (it is stuck at 21); the water's fault is in the data (it runs round a coil and arrives late, so the pump overruns). `hab/crisis-model.js` holds all three sets in the form of the table above, and `model-check.mjs` proves for each set that three right repairs restore the base, and it proves the runs listed under "Finished when".

## Further words of the revision

Florence's sentence with the result of a lost storm is W269. The model's card for the third response carries W270. The look inside a jogged valve is W271. Switching Keeper off and on in the play brings W272 and W273. The pale sheet of "Pause" carries W274.

## The discoveries

- `crisis.responses` (5): when the child has tried two different responses on the model. W162.
- `crisis.sources` (5): the first time the child clips the tester beside a sensor, or clicks the glass tube, in a room whose line has not yet had a repair sent to it. W163.
- `crisis.evidence` (10): when all three systems are back before any gauge reached 0, every repair the child sent in that storm was to a stage the child had opened first, and no healthy part was changed in that storm. W164. A storm that was lost does not prevent it: it can be made on the next try.

Each slip is pictured at the moment it appears, in a line view with the look inside open.

## Where the words wait, and which press is the next one

W133, the page and the page to try wait for "Next". The next press is: the first card's "Try it on the model"; then nothing among the cards, because the choice is the child's own; the nearest room in trouble in the base view; in a line view, the machine first, then the next unopened stage to its left, so that the outline walks backwards as it did in Fault Chase; it never points at the repair flag. "Go on" after a storm that was survived, and "Try this storm again" after one that was lost. The words of step 1 and the pages of steps 2 and 3 are read with the clock stopped. During triage no sentence is held, because the clock is running; Florence's sentence stays in the band until the next thing happens.

## What each choice changes

The base view shows a small painted spanner at each stage the child mended, in the storm and afterwards. The record keeps the response, the order and the times of the repairs, the lowest figure of each gauge and every storm that was lost, and the Mission Debrief and Florence's third question use them.

## How the child tries again

A response can be tried on the model as often as the child likes. Every stage can be opened again. A lost storm is tried again with "Try this storm again", with the child's marks kept. After a storm that was survived, "Try another plan" beside the result strip plays the same storm again from the alarm, with a different response if the child wishes. Every result strip is kept, lost or survived, and a click on one shows it again. A repeated film plays at twice its speed.

## The record

Field `crisis`: `{ set, response, tried: [ responses ], repairs: [ { system, stage, right, opened, at } ... ], seconds, lowest: { air, heat, water }, wrong, blind, lost: number of storms lost before this one, survived: true or false }`, where `at` is the second of the running clock at which the flag was set. The first survived storm is the level's recorded result; lost storms are kept in a list `crisisTries` beside it. Ready-made value: `{ set: 'A', response: 'trace', tried: ['trace', 'common'], repairs: [ { system: 'air', stage: 'sensor', right: true, opened: true, at: 60 }, { system: 'heat', stage: 'data', right: true, opened: true, at: 130 }, { system: 'water', stage: 'brain', right: true, opened: true, at: 200 } ], seconds: 220, lowest: { air: 8, heat: 6, water: 3 }, wrong: 0, blind: 0, lost: 0, survived: true }`. In it the child drags the water line to 4 at second 220, five seconds after the repair to the brain ends. The poor value for `?record=poor` has `lost: 1`, `wrong: 1` and `lowest: { air: 5, heat: 2, water: 3 }`.

## Sounds

The storm's steady hiss and sand on the windows. The broken chord, with each note returning as its system is mended. The alarm's two gentle notes, once for each room and then silent. The pump's bang and shudder. Boots on the floor for a repair. Peg figures click on the model. Each gauge gives a soft glass tick as it falls by 1, pitched by its system, and a rising run as it refills. When the storm is lost, the chord fades to silence, suit clasps click, the rover's door shuts and its heater hums; there is no alarm, buzzer or sad tune.

## The counts expected

Presses that only move on: at most 5. "Next" presses: 3. Decisions: at least 7. Longest wait: 15 seconds (a repair, during which the child can look elsewhere), and 8 seconds for the film of a lost storm. First action within 30 seconds.

## The sample path for `play.mjs`

Read the alarm; try the first and the second response on the model; choose the first; open the Bunk Room; open the machine, the decision, the brain, the data and the sensor; clip the tester beside the sensor; set the flag on the sensor; open the Control Room; open stages back to the data; set the flag on the data; open the Water Room; click the glass tube; open stages back to the brain; set the flag on the brain; drag the line to 4; read the result; go on. The script sets the three flags at seconds 60, 130 and 200 of the level's clock, which it drives through `?clock=` so that the run does not depend on the speed of drawing. A second path, `--careless`, sets the flag on the air line's healthy data stage at second 20 and on the heat line's healthy brain at second 40 without opening them, does nothing more, loses the storm at second 240, presses "Try this storm again" and then plays the careful path. A third, `--hand`, chooses the third response and switches Keeper on again for the water line. A fourth, `--storm-b`, plays set B.

## Names for `?at=`

`alarm`, `responses`, `model-trace`, `model-common`, `model-hand`, `base-storm`, `air-line`, `air-inside-sensor`, `air-tester`, `air-repaired`, `heat-line`, `heat-repaired`, `water-line`, `water-inside-brain`, `water-line-drag`, `healthy-repair`, `jogged-valve`, `gauge-low`, `warning`, `lost-order`, `lost-rover`, `result-lost`, `try-again-marks`, `paused`, `keeper-off`, `result`, `result-poor`, `handover`.

## Finished when

- `model-check.mjs` proves the three sets and these runs of set A. With the first response and flags on the three faulty stages at seconds 60, 130 and 200 (the water line dragged at 220), the storm is survived in 220 seconds with lowest figures of 8, 6 and 3. With the first response and nothing done, the storm is lost at second 300. With the second response and nothing done, it is lost at second 405 after the walk. With the first response, a flag on a healthy air stage at second 20 and on a healthy heat stage at second 40 and nothing more, the heat and water gauges both reach 0 at second 240. The model's films end at 8, 5 and 3 in 225 seconds and at 7, 6 and 4 in 265 seconds.
- The clock is worked out from the time of day of the machine and never from the number of pictures drawn, and `?clock=<seconds>` sets it for a picture.
- The three gauges can be read in every view at both sizes and are covered by nothing, and each figure equals the model's at that second.
- A lost storm can always be tried again, the child's marks are kept on the next try, and the level cannot be left as finished without a survived storm.
- In the film of the lost storm all four people and Scoot are seen whole, in suits, walking and then sitting in the lit rover. Nobody gasps, falls, cries or looks afraid.
- "Pause" stops the clock, the gauges and every film, and nothing can be opened while it is on.
- In every line view all five stages, the tester, the flag, the clock and every face can be seen at once at both sizes, with the look inside open and closed.
- Each recovery can be seen without reading a word, and each returns its own note to the chord.
- The clock's figures, the gauges, what is seen in the rooms and the result strip always agree, because all are made from one result.
- The storm is never black, and the picture of a gauge at 2 is tense without being frightening.
- The amber light, the lamps and the dust are not the button yellow. The alarm lamps are red-orange with stripes.
- The third response's dark panes say plainly, in the writer's sentence (W165), that Keeper is switched off.

## The three things most likely to go wrong

1. The level becomes Fault Chase three times. Keep the look inside quick: one click opens a stage, and the panes are already drawn. The feeling should be of moving briskly through a house, not of sitting at a table.
2. The child cannot hold three rooms in mind. In the whole base, each room in trouble shows its system's shape and, after a repair, its spanner, with no words, and the three gauges say at a glance which room needs the child most.
3. The storm makes the pictures muddy. Keep indoors lit by the teal strips and by each room's own colour, and keep the dust outside the glass.
4. Reading takes the time away from a slow reader. Keep every sentence of the triage in the band without a hold, keep the panes drawn in pictures and figures so that they can be read without the sentence, and keep "Pause" in the band.
