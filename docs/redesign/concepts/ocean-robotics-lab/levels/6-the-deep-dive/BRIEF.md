# Level 6: The Deep Dive (the final challenge)

Read `../../DIRECTION.md` and `../../BUILDER-RULES.md` first. Sentences are named by their numbers in `../../WORDS-NEEDED.md`. Names in square brackets are working names. About 7 minutes. It has no discoveries. It is the high point of the game and must look and sound like it.

## What this level is for

The child flies the plan of level 5 for real: surveys the Far Side with sonar, takes one sample, does one job for the reef, and brings Puffin home, with the battery running the whole time. One thing happens that no plan held. At the end the child signs the chart, and says for each place that was not measured whether it is drawn as known or left blank. The record: "The final judgement is based on the quality and limits of the evidence, the robot's safe return and the habitat impact, not on speed alone." No time is shown or kept anywhere in this level.

## Place, camera, time and light

- **The control room at 05:40**, before dawn, the same seat as in Pilot School. All three of the crew are here: Mele in the left foreground as before, and Callum and Ama standing behind the screen's right edge, faces at least 150 pixels high, lit by the feed.
- **The Far Side** is deeper and darker than anything so far: 110 to 140 metres down, deep blue, with the surface a small pale disc far overhead. Colour exists only in the lamps.
- The feed, the console, the gauges and the side view are those of level 1. The side view becomes the sonar map of the Far Side while the survey runs, and Callum's sound ribbon when the microphone hears something.
- The camera opens on the three faces lit by a dark screen, and moves to the seat in two seconds.

## The arrangement in the picture of 1280 by 530

As level 1, with these changes. Callum and Ama stand from 700 to 920 across and 16 to 200 down, in front of the wall and to the right of the feed, which is narrowed to 270 to 690 across for the first view and widens to 270 to 930 when the dive begins and the two step back into shadow at the picture's edge. The battery gauge is the full bar of level 5 with its hatched reserve, from 24 to 110 down in the evidence column, and the clarity and tether gauges stand under it from 120 to 200 down. The side view is from 210 to 420 down. The plan's strip, which shows the stops still to come as small pictures, is from 430 to 520 down. The tray holds [turn for home now], still, from the first stop onward.

## The Far Side, in `reef/sonar-model.js`

Five squares wide and ten long, row 0 at the north, column 0 at the west. The rail runs down its east edge only, so every sweep is from the east, and the rule of level 2 holds.

```
2 2 2 1 1
3 3 2 5 1
3 3 2 5 1
2 2 2 1 1
1 1 1 1 1
1 1 1 1 1
1 4 1 1 1
1 1 1 1 1
2 2 1 1 1
2 2 1 1 1
```

The near end is rows 5 to 9 and the far end rows 0 to 4. From the east, one square of the near end is hidden (behind the 4), and six squares of the far end are hidden behind the wall of 5s. Those six are the Lost Garden: the largest living reef on Saddle Rise. The shelf of 2s in rows 8 and 9 is a smaller living reef. A hover scan costs 6 parts of the battery and measures three squares by three. Not run; the builder's `model-check.mjs` must print these counts.

## The battery

It runs by the model of level 5, with the same costs, drawn live: travel as Puffin moves, each stop's cost over the seconds the stop takes. The current begins when Puffin leaves its second stop, as rehearsed. The large animal costs 6. Florence can state at any moment what the way home costs from where Puffin is, and does so at each stop.

## Step by step

The stops come in the order of the kept plan. A plan with no record uses the ready-made one of level 5. Travel between stops is flown by Puffin along the string at twice true speed, shown in the feed and the side view, and takes no more than eight seconds a leg.

1. **Pages `told-1` and `told-2`.** The crew and today's plan, shown as the string on a small chart in the side view (W-F1). What is the same as in school and what is new: the battery bar and [turn for home now] (W-F2). [start the dive] (W-F3). The dive music begins.
2. **`down`.** The child flies the first 20 metres from the cage to the saddle with the stick, over a silt bed, with every lever uncovered. Silt and bumps count as reef disturbed.
3. **`survey`.** At the near end, a [sonar] button on the console loses its cover and has the outline. Pressed, the fan opens from Puffin's side. The child pushes the stick forward and Puffin runs down the rail's line at the stick's speed; the Far Side's map grows in the side view, line by line, with the pace ribbon of level 2: too fast and a line comes thin. Plotter's dashed guesses appear at the end. If the far end is in the plan, the run goes on for its five rows as that stop. If six parts are to spare above the reserve, [hover scan] is offered once at each end, with its frame placed on the side view's map.
4. **`reveal`, held.** Callum's bubble: the sonar has drawn a shelf, and nobody has ever seen what is on it (W-F4). Florence states that the lamps are on low and reach 4 metres (W-F5). "Next". The lamp lever has the outline. The music stops for two seconds. The child pulls it to full, and the near shelf comes up in colour across the whole feed: tables, fans and domes in pink, orange, lilac and cream, with fish lifting off it. The high clear note of the dive music comes in. All three faces light up. If the Lost Garden was measured, the same happens there, wider, as its own held moment (W-F6).
5. **`animal`, on the leg after the second stop.** The side view becomes Callum's sound ribbon: a very low, long call draws itself across it, first small through the speaker. On the sonar a single very large return moves slowly. Florence states three facts: the microphone hears a long low call, the sonar shows something 14 metres long moving at walking pace, and the camera sees nothing yet (W-F7). Ama's bubble: thrusters quiet until it has gone by (W-F8). The tray shows one button, [hold still] (W-F9), with the outline. Pressed, Puffin's thrusters stop and its lamps dim to low. The music stops. A vast soft shadow crosses the pale disc of the surface overhead and passes, taking six seconds, and the call fills the room and fades. No kind of animal is named. Six parts leave the battery, cell by cell. If the child does not press within ten seconds, Mele reaches over and presses it, and the same happens.
6. **`sample`.** At the plan's first sample stop the child flies the last 10 metres and takes the tube with the arm as in level 1; if the water is clouded, they wait or come again. Any further sample stops in the plan are done by Puffin in three seconds each, at their cost.
7. **`job`.** At the job's place the camera view becomes the outside view of level 3, with the claw, the bubble and the lift lever, for one piece of work: the fifth home on a plot at the Broken Garden; or the keep-clear buoy's anchor block on a ring of pebbles on the Hidden Ledge; or the second net's three snag points at the Gateposts. A hard set-down or a dragged net counts as reef disturbed, and the child may lift and set it again at a cost of 2 parts of the battery.
8. **`decide`, at every stop.** Florence states what is left, what the way home costs from here, and what the rest of the plan costs (W-F10, with figures). [turn for home now] (W-F11) can be pressed at any time from the first stop on; Florence asks once whether to leave the remaining stops (W-F12), and Puffin then flies home.
9. **`home`.** The way home is flown by Puffin. The music has stopped; only the battery's ticks and the thrusters are heard. If the battery reaches nothing, the thrusters stop, the lamps go to low, the tether tightens with its hum and the winch draws Puffin up and in, slowly, with the shell's two falling notes. Otherwise Puffin rises to the cage, the cage rises to the light, and as it breaks the surface the sounds clear and the arrival music opens. The clock shows the time of return, in figures, as part of the scene and not as a result.
10. **`sign`, held.** The chart table, from above, with the Far Side as the child has measured it. Each group of dashed squares has two yellow buttons beside it with no outline: [leave it blank] and [keep Plotter's guess] (W-F13, W-F14). A blank group goes back to hatched paper with a small open question hook. Florence states how many squares were measured, and nothing else (W-F15). When every group is answered, [sign the chart] (W-F16); the child's colour is stamped in its corner.
11. **`report`.** The expedition's report stands on the chart table as three sheets, each with its evidence above its line and mark:
    - **The evidence and its limits:** the Far Side's map, small, with the counts of squares measured, left blank, and drawn from a guess (W-F17). A tick when no guess was kept; a dash when one was.
    - **The return:** the battery bar as it stood at the cage, with the reserve line (W-F18, three cases). A tick at or above the reserve; a dash inside it; the shell's mark for a winch home.
    - **The reef:** the count of reef disturbed, with a small picture of each cause, and the sample tube and the job done in the child's colour (W-F19). A tick at none; a dash at one or two; a cross at three or more.
    Florence's sentence is chosen from the three results and never mentions time (W-F20, five cases). Each of the crew has one bubble for their own sheet (W-F21 to W-F23, two cases each).
12. **`end`.** The tray shows [dive again] (W-F24), which starts this level again with the same plan, [back to the chart table] (W-F25), which opens level 5 so that the plan can be changed, and the story button [finish the mission] (W-F26). Pressing the story button records the core result: the joined game calls `mission('ocean').complete(D)` here, whatever the report says. The first report ever made stays pinned small beside a later one.

## Which press is the next one

While pages show, "Next". While Puffin is in the child's hands, nothing. [sonar], the lamp lever at the reveal, [hold still], the arm's button when the tube is in the ring, and [sign the chart] each have the outline in their moment. The two answers for each dashed group, and [turn for home now], never have it.

## Raising the level here

- **Visual:** the deepest and darkest water of the game, and then the most colour of the game, in one pull of a lever. Three faces lit by it. The vast shadow across the small pale surface. The break through the surface into dawn at the end.
- **Interactive:** every hand skill of the game returns in a new place: the stick, the sonar by pace, the lamp lever, the arm, the claw and its lever, and a real decision about when to go home.
- **Effects:** every shared effect of `fx.js` appears here, and two are at their largest: the lamp reveal and the winch home. The large animal uses three senses in turn: the sound ribbon, the sonar return, and then the shadow.
- **Experience:** this is the moment of the whole hour to tell a friend about: "something huge swam over us and we had to turn everything off and wait." The stakes are real because the battery is real.
- **Sound and music:** the dive music, wide and deep, with silence for two seconds before the reveal and for the whole passing of the animal; the animal's call growing from speaker-small to full; only ticks and thrusters on the way home; the sounds clearing at the surface into the arrival music.

## The record

`dive: { first, shown }`, each `{ plan, far: [50 values], measured, blank, guessKept, left, reserve, how, disturbed, sample, job, turnedHome }`. Ready-made: the ready-made plan of level 5; near end 24 measured and its one guess left blank; far end 19 measured from the rail and all 25 after a hover scan on the Lost Garden; 2 left with the reserve at 10, so home inside the reserve; one disturbance; the sample and the job done.

## Pictures to prove it

At both sizes: the first view with three faces; the survey half run with the map growing; the feed just before and just after the lamps go to full; the Lost Garden's reveal; the three moments of the animal (ribbon, sonar return, shadow overhead); the arm on the tube; the job's set-down; a winch home; the break through the surface; the chart being signed with one group blank and one kept; the report in each of its marks. One whole play with the sound off.

## Finished when

No clock, stopwatch or time is anywhere in the level's results; the picture at 140 metres is deep blue and not black, and the reveal is plainly the most coloured picture of the game; no kind of animal is named, and nothing can touch or approach it; a winch home is calm; [turn for home now] always works and is never under anything; Florence's band is never empty; a play with a plan that keeps only the near end still has its reveal and its animal; the core result is recorded whatever the report says.
