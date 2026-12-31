# Level 5: Expedition Command

Read `../../DIRECTION.md` and `../../BUILDER-RULES.md` first. Sentences are named by their numbers in `../../WORDS-NEEDED.md`. Names in square brackets are working names. About 6 minutes.

## What this level is for

The child plans tomorrow's dive to the Far Side on the chart table: which way to go, where to stop, how much battery to keep back, and one job for the reef. The battery will not stretch to everything. In the rehearsal a current appears that nobody planned for, and the child changes the plan. The record: "The shortest route may miss an important area; collecting every sample can use the power needed to return."

There is no plan here that is good on everything, and the level does not pretend there is: the whole Far Side with a thin reserve, or half of it with a safe one. That is the trade-off the Mission Debrief shows.

**The mistaken machine is Plotter.** It offers the shortest route. Its route treats water that was never measured as empty and misses the far end.

## Place, camera, time and light

- **The chart room at 22:30.** One warm lamp hangs over the chart table and swings a little with the ship; everything beyond it is dim. The camera looks down at the table from standing height at its south edge, steeply enough that the chart reads as a map and gently enough that the three faces round its far side are in the picture.
- **Mele, Callum and Ama** lean on the far edge of the table, faces at least 150 pixels high, lit from below by the lamp on the chart. Each speaks once, for their own concern: Mele for the battery, Callum for the survey, Ama for the reef.
- **The chart** is the model of Saddle Rise as the child has made it: the North Slope with its measured columns, Plotter's dashed guesses and blank squares from the record of level 2, the Broken Garden with the child's homes, and to the west the Far Side, flat and hatched.
- The camera opens on the three faces and tilts down to the table in two seconds.

## The arrangement in the picture of 1280 by 530

- The three faces: along the top from 300 to 900 across, 10 to 170 down, clear of the top strip's left part up to 540 across (the leftmost face begins at 560; the three stand from 560 to 920).
- The chart: 270 to 930 across, 150 to 510 down.
- Eight pins on the chart, each a yellow-headed pin at least 56 pixels across with its place's name in white beside it. Their middles, for a picture of 1280 by 530: the far end of the Far Side (330, 190); the near end of the Far Side (410, 390); the Blue Well (610, 215); the Gateposts (730, 270); the Hidden Ledge (830, 350); the Broken Garden (570, 350); the Listening Post (690, 395); the cage (760, 490). No two are closer than 110 pixels; the builder proves it with a ringed picture at both sizes.
- The string's reel, where the string starts: on the cage's pin.
- The evidence column, 950 to 1280: the battery bar from 24 to 110 down, a row of 20 cells of 5 parts each, with the reserve drawn as a hatched part at its low end and the figure of what the plan would leave; the reserve handle under it, yellow, sliding between three stops, 10, 20 and 30; the three job cards from 130 to 300 down; the rehearsal strips from 310 to 520 down.
- The tray: [Plotter's route], [run the rehearsal], "Pause" while a rehearsal runs, and the story button.

## The model, in `reef/battery-model.js` (run; see `model-drafts/battery-draft.mjs`)

Places on the chart's own grid, east and south: cage (11.5, 11), near end (3, 8), far end (1, 1), Blue Well (8, 2), Gateposts (11, 4), Hidden Ledge (13.5, 7), Broken Garden (7, 7), Listening Post (10, 8).

- Travel costs 1.2 parts of the battery for each square of straight distance. A leg that crosses a square of the North Slope that is not measured in the child's map costs double for that square.
- A survey stop (near end or far end) costs 7. A sample (the Well, the Gateposts or the Ledge) costs 9. Fetching the microphone's recordings at the Listening Post costs 5. The conservation job costs 12 and is done at its own place: a fifth reef home at the Broken Garden, a keep-clear buoy over the Hidden Ledge, or a second lost net at the Gateposts.
- **The current.** In every rehearsal, when Puffin leaves its second stop, a current begins across the saddle between the Far Side and the North Slope. From then on each leg that crosses the saddle costs 10 more.
- **A patch of poor sight**, in rehearsals after the first: a silt cloud lies over the Gateposts. A sample there is taken blind and counts one disturbance.
- The battery starts at 100. The route always ends at the cage. A plan must hold the near end, one sample and the job to be run.
- **The reserve** is 10, 20 or 30. Arriving at or above it is safe. Arriving under it but above nothing is home inside the reserve. Arriving at nothing or under is the winch home.
- **Plotter's route** is near end, Broken Garden with the home as the job, Gateposts for the sample, cage, with the reserve at 10.
- A leg that passes within one square of the fan garden's keep-clear ring, which lies on the straight line from the Listening Post to the Gateposts, crosses it and counts one disturbance. The string shows the crossing in red-orange stripes.

The draft that was run holds the travel, the stops, the job and the current. It does not hold the doubled cost of unmeasured squares, the poor sight or the keep-clear ring; the builder adds those and checks that the results below still hold for the ready-made map of level 2.

**Results that came out when the draft was run** (figures are what is left at the cage, with the current): the near end, one sample and the job leave 42 at best and 17 at worst by order. Both ends of the Far Side, one sample and the job leave 13 or 14 at best and less than nothing at worst by order. Adding a second sample to that leaves 4 at best. Everything leaves less than nothing in every order. So the whole Far Side can be had only with the reserve at 10, and only in a good order.

## Step by step

1. **Pages `told-1` to `told-3`.** Tomorrow's dive and what it must bring back (W-E1). The string, with "Show me" (W-E2): the drawn pointer pulls the string from the cage to a pin, where it catches, and on to a second. The battery bar and the reserve (W-E3). [start planning] (W-E4).
2. **`string`.** The child picks up the string's free end and pulls it to a pin; it stretches like elastic, and the battery bar shrinks and grows as it stretches, live, with the figure of what would be left. Dropped on a pin, it catches with a pluck, and a small number flag shows the stop's place in the order. A click on a pin already on the string takes it off. The string always runs on from the last pin back to the cage as a thinner line, so the way home is always counted. No pin has the outline.
3. **`inspect`.** A click on the string's cost tag, which rides on the string's middle, opens a card with the cost of each leg and each stop (W-E5). A click on the hatched reserve opens a card that says what the reserve is for (W-E6). A click on the keep-clear ring opens its card (W-E7). The third of these makes `plan.inspect`.
4. **`job`.** The three job cards stand in the evidence column; each shows a small picture, its place and its cost (W-E8 to W-E10). A click chooses one, and a small flag goes onto that place's pin. Ama's bubble says what each job would do for the reef, with no preference (W-E11).
5. **`plotter`.** [Plotter's route] (W-E12) makes Plotter's pen arm draw its route on the chart in dashed ink. Florence states its length, which end of the Far Side it leaves out, and how many of its squares were never measured (W-E13, with figures from the child's map). The child may keep it, change it or clear it.
6. **`rehearse`.** [run the rehearsal] (W-E14) has the outline once the plan can be run. A small model of Puffin runs along the string at four squares a second with its tether paying out behind it. At each stop a small picture of the work flashes over the pin. The battery cells drain. A small window in the evidence column shows Puffin's camera along the way.
7. **`current`, held.** As Puffin leaves its second stop, blue arrows begin to stream across the saddle on the chart and the model slows. The rehearsal stops by itself. Florence states the current and its cost for each crossing still to come (W-E15). Mele's bubble (W-E16). "Next". The tray then shows [carry on] and [change the plan] (W-E17, W-E18), with no outline. [change the plan] lets the child take pins off, add them or move the reserve, and then runs on from where Puffin is.
8. **`home`.** Puffin reaches the cage, or its battery ends on the way and the winch draws it in along its tether. A rehearsal strip is added to the evidence column: the order as small pictures, the figure left, the reserve line, and what was done. The mark of a winch home is the shell's `lost()` with its sentence (W-E19). Florence's sentence is chosen from the result (W-E20, four cases: safe; home inside the reserve; winch; safe but a keep-clear ring crossed).
9. **`again`.** [rehearse again] (W-E21) and [keep this plan] (W-E22) stand in the tray. Earlier strips stay, up to three, and a click on one puts its plan back on the chart. Later rehearsals run at twice the speed and the current is there from the start as arrows, with the poor sight as a brown patch over the Gateposts. Two strips that differ in order or in reserve make `plan.order`. `plan.revise` is made when, after a current has appeared, the child has changed the plan and a rehearsal ends with the job and at least one research stop done, the return at or above the reserve line, and no ring crossed.
10. **`kept`.** [keep this plan] can be pressed after any rehearsal, whatever its result; Florence then states that plan's result once more as a fact (W-E23). The string stays on the chart for the rest of the game.

## Raising the level here

- **Visual:** a night scene under one swinging lamp, with the child's own model of the seabed lit on the table and three faces round it. The chart shows everything the child has done so far.
- **Interactive:** the plan is a string in the hand. It stretches, the battery answers while it stretches, and it catches on pins.
- **Effects:** the battery bar's cells and its hatched reserve turning red-orange when entered; the current's arrows; the winch home on the table; Plotter's pen.
- **Experience:** the moment to tell a friend about is the string that will not reach: pulling it to one more pin and watching the way home eat the reserve.
- **Sound and music:** the string's creak and pluck; a falling tick for each cell; the slow rush as the current begins; the rising-stakes music, which stops for the last leg home so that only the battery ticks are heard.

## The record

`plan: { first, shown, kept }`, each `{ stops: [..], job, reserve, left, crossed, how }`, where `how` is `safe`, `inside`, or `winch`. Ready-made `kept`: near end, far end, Gateposts with the second net as the job there, reserve 10, 14 left.

## Pictures to prove it

At both sizes: the ringed picture of the eight pins; the string half pulled with the bar shrinking; the three cards of `inspect`; Plotter's dashed route; the current's arrows at the held place; a winch home; three strips side by side; each discovery's slip as it appears.

## Finished when

`model-check.mjs` prints the results above; every pin can be clicked with the real mouse at both sizes and none is under a face, a bubble or a card; the battery figure changes while the string is still in the hand; "Pause" stops the model, the cells and the sound; a plan that keeps only half the Far Side is never called worse than one that keeps it all; the three faces are never under the discovery slip.
