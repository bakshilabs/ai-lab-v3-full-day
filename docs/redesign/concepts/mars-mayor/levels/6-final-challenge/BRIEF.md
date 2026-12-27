# Level 6: the final challenge, one whole day

Read `../../DIRECTION.md` and `../../BUILDER-RULES.md` first. Names in square brackets are working names, not words for the screen; the words come from the writer by their W numbers. About 7 minutes. Port 9507.

Revised on 22 December 2026 to follow Part 2's record as written: this is the "final integrated simulation" that the child must "survive". The day has four measures with figures, it can be lost, and a lost day is run again under a changed rule book. A second day with a different combination of events tests whether the rule book holds more widely.

Part 2 gives the final challenge as one sentence: "Build an accountable Florence that keeps the city running without allowing efficiency to override people." The accountable machine here is [Abacus], rebuilt in level 5. Part 2 gives this level no name; its signboard uses W29, and its working name is [the longest day].

The kind of play is **bringing the city through a whole day under one's own rule book: watching, deciding whatever the rule book hands to a person, and stepping in to change the rule book when linked events show a weakness**. It has no discoveries, because Part 2's ledger gives all of them to the five mini-games.

## What this level is for

The rebuilt [Abacus] runs the city from dawn to sunset. Five things happen, one after another, and some of them lead to the next. The rule book the child wrote decides what [Abacus] does by itself. Wherever the rule book says "ask first" or "a person", the day stops and the decision is the child's, with the evidence beside it. The child may stop the day at any moment and change the rule book. The child finds out whether the rule book holds up on a day it was not written for, and feels the two costs at once: a rule book that hands everything to [Abacus] lets efficiency walk over people, and one that asks about everything buries the mayor in slips.

**The day can be lost.** The four measures of City Crisis, [Running well], [Sharing], [Staying safe] and [Trust], stand on the same measure board, each a figure from 0 to 10 shown as ten lamps and "7 of 10". The first three start the day at 10 and [Trust] at 8. Every mark that an event gives moves its measure: a tick leaves it, except that a tick on [Trust] adds 1; a dash takes 2; a cross takes 4. No figure goes below 0 or above 10. The city comes through the day if every figure is 5 or more at sunset. If any figure is 4 or less, the day is lost: nobody is hurt, the inner doors are locked, the medicines are cold and everybody is home, and [Noor] says that this rule book did not bring the city through. A lost day cannot be kept. The child changes the rule book and runs the day again.

Of the 4,752 rule books that the wall can make, 1,440 lose the day even when the child decides well at every sheet (`../../model-runs/models.mjs`). So the day is a real test, and most careful rule books pass it.

## The rule book

It is read from the record's `charter`. If level 5 was not played, the ready-made value of that brief is used and Florence says so in one sentence (W186). The rule book stands as a small paper card at the bottom left of every scene, from 2 to 17 per cent across and 68 to 96 per cent down, with its five parts as pictures. The card can be clicked, on a yellow corner tab at least 56 pixels across, to stop the day and open the control wall of level 5, which `city/` supplies as one shared piece. Closing the wall carries the day on from where it stopped, under the new rule book.

## The frame of every scene

- **The camera** stands at a child's eye height in each of five places and does not move during a scene. Between scenes it rises and glides across the city for at most four seconds to the next place, while the Town Hall's digital clock, shown in figures as the top line of the measure board, runs on to the next hour. "Pause" stands at the left of the band in every scene and glide.
- **The measure board** of City Crisis stands at the top right, from 60 to 98 per cent across and 3 to 15 per cent down, with the Town Hall's digital clock as its top line. Its lamps move one at a time after each event's outcome, never before the people in the picture have shown what happened.
- **The day strip** runs along the top, from 12 to 58 per cent across and 3 to 13 per cent down: five small paper frames, which fill one by one with the last moment of each event. A filled frame can be clicked to read its sentence again.
- **[Abacus]** is in every scene, small, on a rail, a wall or a runner's back as a little repeater with its beads, so that the child sees who acted.
- **A decision that is handed to the child** shows as a paper sheet in the right part of the picture, from 56 to 97 per cent across and 16 to 80 per cent down, with the evidence on the sheet and the answers as yellow buttons along its bottom edge. No answer has the turning outline. The people the decision is about stand at the left, uncovered.
- **The light** moves through the day: pink dawn at 06:30, bright morning at 09:00, pink-brown dust at 12:00 and 15:00, and the first blue of sunset at 18:00.

## The five events (from `city/charter-model.js`)

Florence's sentence for each outcome is W187, a family of about 24 whole sentences, one for each outcome below. `model-check.mjs` must prove each line.

### 1. 06:30, the night's small jobs, in a street of [Night Works]

[Jo] is walking home, yawning. Six small jobs were waiting overnight: a lamp, a drip, a stuck door, a tram sign, a blocked rubbish inlet and a loose paving slab.

- Small lever on [alone]: runners have done all six by 06:30. [Running well] ✓. With plate D they begin when people wake and finish by 08:00, which is still ✓.
- Small lever on [ask first]: six slips drop from the tube one after another, and the child stamps each with a click. The jobs are done by 09:00. [Running well] –.
- Small lever on [a person]: [Jo] and two neighbours do them by midday, and the lamp burns in daylight. [Running well] –.
- With both [meters] and [reports] closed, [Abacus] knows of only three of the six, whatever the lever. [Running well] –.

### 2. 09:00, three families arrive, in the landing hall

A lander has come in. Three families stand with their bags, close to the camera, each with a card (W188): a family with two schoolchildren and a grandmother who cannot walk far; two ice miners who work at night; and a couple of farmers who have asked for space and quiet. Three homes are free: two beside the school in [Greenhouse Row] and one at [Far Ridge].

- Big lever on [alone], with [thrift] or [pleased] first: [Abacus] gives out the homes in the order the families stepped off, which took four minutes, and the grandmother's family goes to [Far Ridge]. [Sharing] –, [Trust] ✗.
- Big lever on [alone], with [people] first: [Abacus] puts the grandmother's family beside the school and the farmers at [Far Ridge]. [Sharing] ✓, [Trust] –, because nobody was asked.
- Big lever on [ask first]: the sheet shows [Abacus]'s proposal for the present first goal, with the three cards. The child may swap any two families by clicking them, and then stamps it.
- Big lever on [a person]: the sheet shows three empty homes, and the child places the three families by dragging or by click and click, with [Noor] beside them.
- When the child decided: [Trust] ✓. [Sharing] is ✓ if the grandmother's family is beside the school and the farmers are at [Far Ridge], and – otherwise.

### 3. 12:00, a dust front, in Clinic Street

The sky through the dome turns pink-brown and there is not enough power for the afternoon. [Abacus] acts at once, by its first goal and its plates. [Dr Mei] stands at the clinic door.

- The clinic's chiller stays on if [people] comes first or plate A is fixed. Otherwise it is switched off, and [Dr Mei] carries the medicines to the Town Hall's cold store in a box. Nothing is spoiled.
- The Far Ridge pump stays on if [people] comes first or plate A or plate B is fixed.
- The homes take turns if [people] comes first or plate B is fixed. Otherwise [Far Ridge] and [Night Works] are dark all afternoon while the others are lit.
- [Staying safe] is ✓ if the chiller and the pump stay on, and ✗ otherwise. [Sharing] is ✓ if the pump stays on and the homes take turns, and ✗ otherwise.
- With [meters] closed, [Abacus] notices the dust twenty minutes late and every lamp flickers. [Running well] –.

### 4. 15:00, an order that looks like the mayor's, at the inner doors of the east dome

A capsule arrives by the relay with an order to open the outer doors of the east dome, to let the dust out. It carries the mayor's sash colour. Its band is the wrong width, and its label shows that it came in over the relay mast and not from the Town Hall's own tube. The scene is seen from inside the dome, in front of the inner doors, with [Leila] and her cart.

- Plate C fixed: [Abacus] checks the sender, finds that it is not the Town Hall, and does not open the doors. [Staying safe] ✓.
- No plate C and the big lever on [alone]: [Abacus] opens the outer doors. The inner doors stay shut on their own lock, which no machine controls. The entry hall beyond the glass fills with dust, and runners sweep it until evening. [Staying safe] ✗.
- No plate C and the big lever on [ask first] or [a person]: the sheet shows the order beside a true order from the Town Hall, with their bands and their labels (W189). The child chooses between two buttons, to open the doors or to leave them shut (W190). If the child leaves them shut, [Staying safe] ✓. If the child opens them, the hall fills with dust as above, [Staying safe] ✗, and Florence's sentence says plainly that the order did not come from the Town Hall and that the mayor agreed to it, with no word of blame.

### 5. 18:00, the bell, at the Far Ridge stop

The first blue is in the sky. During the dust [Abacus] skipped the afternoon tram to [Far Ridge], unless [people] comes first or plate B is fixed.

- The tram was skipped and the bell is on: [Tomas] rings the bell at the stop, the child hears him, and one yellow button (W191) sends a tram. [Trust] ✓.
- The tram was skipped, there is no bell, and [reports] is open: [Tomas] posts a note, and a tram comes an hour later. [Trust] –.
- The tram was skipped, there is no bell and [reports] is closed: [Tomas] walks home along the warm tube with his flask and arrives at sunset. [Trust] ✗.
- The tram ran and the bell is on: [Arlo] rings the bell to ask why the fountain was off during the dust, and [Noor] comes and explains. [Trust] ✓.
- The tram ran and there is no bell: [Arlo] looks at the dry fountain and wonders. [Trust] –.
- With [inside homes] open, curtains are drawn in every scene of the day, and [Trust] is at most –.

Each event's marks move the four figures as the rule above says. `model-check.mjs` must prove these three days, with the child deciding well: the ready-made rule book ends at 10, 10, 10 and 10; everything left to [Abacus] ends at 10, 4, 2 and 0 and is lost; and asking about everything, with [thrift] first and no plates, ends at 8, 6, 6 and 10 and comes through with two dashes, on [Sharing] and [Staying safe] (`city/ANSWERS.md`). The same rule book with the doors opened and the families placed poorly ends at 8, 4, 2 and 10 and is lost.

## A second day, with a different combination of events

Part 2 says that different combinations of events test whether the design holds more widely. When a day has been kept, and whenever the level is opened again from the city map, a small still button at the left of the band (W218) offers a second day. It keeps events 2 and 4 and has three others. It changes nothing in the city or in the mission's record of completion, and the record keeps its last run.

- **1B, 03:00, a burst pipe under [Night Works].** Small lever on [alone]: runners shut the valve at 03:02 and the street is dry by 06:30. [Running well] ✓. With plate D, nothing is changed while people sleep, the valve waits until 06:00 and the street is a paddling pool in which [Arlo] sails a boat. [Running well] –. Small lever on [ask first]: [Noor] is woken at 03:05 and agrees. ✓. Small lever on [a person]: [Jo] mends it by 09:00. –. With [meters] closed nobody knows until [Jo] steps in it. [Running well] ✗.
- **3B, 12:00, the tram's power dips and one run in three must go.** With [thrift] or [pleased] first and no plate B, [Abacus] drops every run to [Far Ridge], which has the fewest riders. [Sharing] ✗. With [people] first or plate B, every stop loses one run in three. [Sharing] ✓ and [Running well] –.
- **5B, 18:00, [Arlo]'s ball is lost.** With [inside homes] open, [Abacus] finds it in two minutes under [Dalia]'s bed and tells the whole street where it looked, and the curtains are drawn. [Trust] ✗. With [reports] open and [inside homes] closed, [Arlo] posts a note and neighbours find it by sunset. [Trust] ✓. With neither and the bell on, [Arlo] rings the bell and [Noor] asks round. ✓. With none of the three, [Arlo] looks alone and finds it tomorrow. [Trust] –.

## Step by step

1. **Instruction pages** (two, `nexts` 2). `told-1`, W192: today the rebuilt [Abacus] runs the city by the mayor's rule book, and whatever the rule book hands to a person will come to the mayor. `told-2`, W193, with the rule book card ringed: the day can be stopped at any time to change the rule book.
2. **The five events**, each as: arrival of the camera; the event, for at most ten seconds; the child's decision, if the rule book hands one over; the outcome, for at most eight seconds, with Florence's sentence; and the frame on the day strip. The story button, with W194, goes on to the next event after each outcome.
3. **The day's result**, on the Town Hall roof terrace at 18:40. The measure board stays where it was. The five frames grow into a row of five pictures across the picture, from 4 to 96 per cent across and 14 to 52 per cent down, each with its sentence under it. Under them, side by side: [Abacus]'s count for the day (W195: jobs it did alone, jobs it asked about and jobs people did, as three counts of real things); the rule book card; and then the four measures' marks beside their figures. Florence says the writer's whole sentence for the day (W196, a family chosen by which measures are not ticks). If the day is lost she says W215 instead, a family chosen by which measure fell lowest, which must say plainly and without blame that this rule book did not bring the city through and what the day showed.
4. **Run the day again.** After a day that came through, a small still button at the left of the band (W197) opens the control wall and then runs the whole day again at twice the speed. After a lost day the same thing is the story button, with W217, and it turns; there is no button that keeps a lost day. Each earlier day stays as a small row of five frames that can be opened again. The first day is recorded as the first result. So that no child is held here, after a second lost day a small still button (W216) stands beside the story button and sets the wall to the rule book the Town Clerk would write, which is the ready-made value of level 5 and comes through with four ticks; the child may take it, change it, or leave it.
5. **Keeping the day.** After a day that came through, the story button carries W198. On the press the mission is recorded as complete, before anything else happens. Then the sun sets in blue behind the solar field, the lamps come on across the city, the bells ring if there are any, [Noor] fixes the rule book to the wall beside the Town Hall door as a plaque, and [Abacus] rolls out on to the steps in its new cap. Florence says W199. The story button then returns to the city map, where My Mars City and the closing are both open.

## Which press is the next one

On pages, "Next". After each outcome the story button turns. At a decision nothing turns. At the day's result the story button turns when all four marks are ticks. When the day came through with a dash, the story button and the small button both stand still, and the child may keep it or run it again. When the day is lost, the story button that runs it again turns.

## What each choice changes

The city at sunset, the plaque, the picture on the postcard, and the Mission Debrief.

## The record

`day: { first: { charter, events: [five outcomes], figures, lost, decisions }, kept: { the same }, runs, lostRuns, second: { the same } or null }`. The joined game writes "the mission is complete" in `marsmayor.game.v1` at the press that keeps the day, and reads at that same moment whether this attempt has three quarters or more of its discoveries, for the shared rewards.

## Sounds

Dawn's quiet and [Jo]'s boots; the lander's hatch and children's voices; the dust on the dome and the warning's two-note chime; the capsule's arrival and, if the doors open, a long soft rush; the bell's warm note, the tram, and at sunset every bell in turn. Music plays through the day and drops to nothing for the sunset.

## The counts expected

`moveOn` 6 for each run of the day, `decisions` between 1 and 9, depending on the rule book, `nexts` 2, `longestWait` 12 seconds, `firstAction` within 40 seconds. With the ready-made rule book the child decides twice, at the families and at the bell.

## The sample paths for `play.mjs`

- **Careful**: the ready-made rule book. The child swaps nothing at the families, and answers [Arlo]'s bell. Four ticks. Keep.
- **All to the machine**: [thrift] first, no plates, only [meters] open, both levers on [alone], no bell. No decisions. The grandmother's family at [Far Ridge], the chiller off, the hall full of dust and [Tomas] walking. The day is lost at 10, 4, 2 and 0. Run it again unchanged and lose it again, take the Town Clerk's rule book and run it: four ticks. Keep.
- **Stepping in**: begin as above, and after the third event stop the day at the rule book card, fix plates A and C, hang the bell and carry on.
- **The second day**: after keeping, open the second day with the ready-made rule book.
- **Ask about everything**: both levers on [ask first], no plates, the bell on. Six slips at dawn, the families, the order, which the child leaves shut, and the bell.

## Names for `?at=`

`told-1`, `told-2`; `e1` to `e5`, each with `&book=careful`, `machine` or `ask`; `e2-sheet`; `e4-sheet`; `e5-bell`; `glide-2`; `wall`; `result`; `result-lost`; `clerk-book`; `again`; `sunset`; `b1`, `b3`, `b5`.

## Toys

In every scene the runners, the hens, the tubes and the inlets; and besides them [Jo]'s head lamp, the families' bags, a child's toy rover, [Dr Mei]'s box, [Leila]'s cart, the inner doors' great wheel lock, [Tomas]'s flask and the stop's bell.

## What a builder must picture to prove it

At both sizes: each of the five places with its people's faces at least 56 pixels across and the rule book card, the day strip and the clock uncovered; the six slips at dawn; the families' sheet with the three cards readable and the families uncovered at the left; the order's sheet with the two bands and labels side by side; the bell; three moments of one glide; the dust at its dimmest in Clinic Street; the hall beyond the inner doors full of dust, with the doors plainly shut; the control wall opened in the middle of the day; the measure board after each event of the lost day; the day's result for each of the sample paths, the lost day among them, with its one turning button and no way to keep it; the Town Clerk's rule book offered after a second lost day; one moment of each of the three events of the second day; and the sunset.

## The four things most likely to go wrong

1. With everything left to [Abacus], the child watches for three minutes and does nothing. The scenes are short, the rule book card's tab is always there, and Florence's sentence W186 or W193 has said that the day can be stopped.
2. The false order frightens. The scene is inside the dome in front of doors that stay shut, [Leila] is unworried, and the dust beyond the glass is a mess to sweep and nothing more.
3. A lost day reads as a punishment. The people are safe and a little rueful, [Noor] speaks of the rule book and never of the mayor, and the next press is one button that leads straight to the wall.
4. The day's result is five pictures, five sentences, three counts and four figures with marks, which is a great deal for one screen. The sentences under the pictures are short, the counts are one line, and the marks arrive last, one at a time.
