# Level 4: Repair, Reuse or Retire

Read `../../BUILDER-RULES.md` and `../../DIRECTION.md` first. Words are referred to by their numbers in `../../WORDS-NEEDED.md`. Names in square brackets are working names. About 7 minutes. Port 9645.

## What this level is for

The child decides what becomes of two old things in the same lane, Moth and Tin Drum, and finds that the same plan is right for one and useless for the other. The child carries a plan to each object with their own hand, leads a tow rope to where the object should go, and then runs ten years forward on the table in twenty seconds to see who else it touches: Compass and Postie today, and the Garland, a mission that somebody else hopes to fly in year 3. The first plan almost always shows a risk that nobody saw, and the child changes it.

The record: "Review the inspection report and choose a fictional plan: keep monitoring, send a repair package, move the object to a reuse pathway or send it to a safe end-of-mission route. Compare the effect on other orbital users." "There is no one-size-fits-all answer."

## Place, camera, time and light

- **The Orbit Table at 01:00**, seen from its far side, so the room is new behind it: the door, the hand-over board and the shift desk with the telephone's small lit picture of Nan. The lamp over the table has been pulled down low, and its cone of light with drifting dust falls on the rim where the plan pieces lie.
- **Ingrid** stands at the left of the rim with the report in her hands, and **Priya** at the right with a mug, each seen from the waist up, each at least 260 pixels tall, with one face at least 90 pixels across. Ingrid cares about Moth, which she would like to mend. Priya cares about the lane. Neither says what to choose.
- **The table** shows the middle lane large: Moth and Tin Drum on it, Compass further round it, the Garland as a ring of twelve pale ghosts with a calendar tag for year 3, Postie on the low lane beneath, and the Yard with its two berths on the high lane at the back.
- **The camera does not move** while the child holds anything. It makes the dive once, at the end, for the year the Garland flies.

## The arrangement in the picture of 1280 by 530

- The table's glass: an ellipse from 150 to 1130 across and 120 to 440 down. Moth is at about 470 across, 300 down and Tin Drum at about 800 across, 290 down, each drawn at least 70 pixels across with a yellow ring round it that thickens when a piece is held.
- The three destinations of a tow, each with a yellow ring: the Yard at 640 across, 150 down; the low gate, a small ring of light just above the globe's sea, at 560 across, 380 down; the high lane's parking place at 900 across, 160 down.
- The plan pieces lie on the near rim on yellow plates of 72 pixels: the Eye at 420 across, the Toolbox at 560, the Tug with its coiled rope at 700, all at 485 down.
- The start rail is a short rail on the rim from 800 to 980 across at 485 down, with four notches and one yellow pin. It is shown only while a Tug is on an object.
- The report lies on the rim at the left as a paper sheet, 40 to 330 across and 400 to 525 down when closed; a click opens it to 40 to 400 across and 110 to 440 down, over Ingrid's side of the table and never over Moth, Tin Drum or a destination.
- The rim glass, at the right from 1000 to 1250 across and 420 to 525 down, shows the year in figures during a run. The year strips of the runs stand in a dark-glass band along the far rim, from 330 to 950 across and 60 to 115 down, two at a time.
- The top strip is clear. The tray holds "Pause" (during a run), [run ten years], and the story button.

## The numbers, in `lookout/plan-model.js`

**What the report says.** Moth's condition page has five lines, one for each photograph of level 3: the wing's hinge is snapped, so it makes half its power; the cracked panel sheds flecks of paint each time it turns into the Sun; the tank is empty; the camera window is clean and the camera very likely works; the grip ring is whole, so a tug can hold it. A line whose photograph was not clear is blank and carries a yellow plate [send Pip for this picture], which fills the line 6 seconds later. Moth's purpose page says that it watched storms for eleven years, that Beacon took over its work four years ago, and that it has not answered since. Tin Drum's condition page, from photographs Ingrid took last week: it is the empty upper part of a rocket, with no wings, no power and nothing that works; it tumbles once every 8 seconds; its paint is flaking; its nozzle is whole, so a tug can hold it. Its purpose page says that its work ended nineteen years ago, on the day it delivered its satellite.

**The plans.** A piece is carried to an object. The Eye is [keep watching]. The Toolbox is the repair package, and there is one. The Tug's rope is led to the Yard (reuse), to the low gate (down into the air, to burn up over the empty sea) or to the high lane (parked far above). A Tug needs a start, one of four notches on the start rail. When a Toolbox is on an object, a second place opens beside the object for what happens when its work is done, and a Tug can be put there.

**A run is ten years in 20 seconds.** These are the results.

| Object and plan | Passes inside a safety ring in ten years | Years of useful work | The lane |
|---|---|---|---|
| Moth, Eye | 4 (years 2, 4, 7 and 9) | 0 | Stays tumbling in the lane and sheds flecks |
| Moth, Toolbox alone | 1 (year 8) | 6 (years 1 to 6, as Beacon's spare) | Under control until year 6, then silent and tumbling again |
| Moth, Toolbox and then a Tug | 0 | 6 | Under control, then cleared in year 7 |
| Moth, Tug to the Yard | 0 | 5 (its wing and camera work on a new small satellite from year 2) | Cleared in year 1 |
| Moth, Tug to the low gate | 0 | 0 | Cleared in year 1 |
| Moth, Tug to the high lane | 0 | 0 | Cleared in year 1; the high lane holds 7 parked things where it held 6 |
| Tin Drum, Eye | 6 | 0 | Stays tumbling and sheds flecks |
| Tin Drum, Toolbox | as the Eye | 0 | Pip finds nothing to mend and brings the Toolbox back in year 1 |
| Tin Drum, Tug to the Yard | 0 | 0 | Cleared in year 1; it fills one of the Yard's two berths for good |
| Tin Drum, Tug to the low gate | 0 | 0 | Cleared in year 1 |
| Tin Drum, Tug to the high lane | 0 | 0 | Cleared in year 1; one more parked thing |

- **The start of a tow.** A tow to the Yard or the high lane climbs past Compass: at notches 1 and 3 it passes 3 kilometres from Compass, inside its ring, and at notches 2 and 4 it passes more than 20 kilometres away. A tow to the low gate goes down past Postie: at notches 1 and 2 it passes inside Postie's ring, and at 3 and 4 it is clear. The pin starts at notch 1. Each pass inside a ring adds one to the count. Before the first run of a route, the table does not show where the tow meets the other lane; after it, small bright beads show where Compass or Postie will be at each notch while the pin is dragged.
- **Two tows** cannot start at the same notch.
- **The Garland** flies in year 3 if, by then, neither Moth nor Tin Drum is tumbling in the middle lane. A mended Moth is under control and does not hold it back. Otherwise it flies in the first later year in which the lane is clear, and if that never comes, the run ends with the twelve ghosts still waiting. If Moth goes silent again in year 7 with the Garland flying, the Garland steps aside once, which is the pass of year 8.
- **The three checks**, which the game gives: other satellites (the count of passes inside a ring: tick at 0, dash at 1, cross at 2 or more); useful work (years: tick at 5 or more, dash below, and for Tin Drum always a dash with its own words, because nothing on it works); future missions (tick if the Garland flies in year 3 and nothing was added to the high lane or left in a berth, dash if it flies later or something was added, cross if it is still waiting in year 10).

**Results that must come out** (`model-check.mjs`): every row of the table; with the pin left at notch 1, every tow passes inside a ring; two plans for Moth give three ticks (Toolbox and then a Tug at a clear notch, and Tug to the Yard at a clear notch), and they differ in years of useful work; exactly one plan for Tin Drum gives two ticks and its dash (Tug to the low gate at notch 3 or 4); no plan with an Eye lets the Garland fly.

## Step by step

1. **The pages `told-1` to `told-4`.** `told-1`: Ingrid lays the report on the rim and says that Pip's photographs are in it (W-R1). `told-2`: Priya points at the twelve ghosts and says that another team hopes to fly the Garland in this lane in year 3 (W-R2). `told-3`: the page to try, with "Show me": carry a piece from the rim to Moth; for the Tug, lead its rope to where Moth should go (W-R3). `told-4`: Florence says that the table can run ten years forward and that every plan can be tried (W-R4). The last page's button is [open the report] (W-R5).
2. **`report`.** The report opens at Moth's condition page, with the child's own photographs beside its lines and a tab for the purpose page. Opening both pages of one object makes `plan.report`. The report closes with its own small yellow plate, or by a click on the table.
3. **`carry`.** The child carries a piece to Moth. It swings a little as it is carried and snaps on. A Tug's rope then pays out behind the pointer and the three destinations lift; a click on one, or letting go on it, fixes the rope, which draws the tow's whole path on the table as a dashed line. The start rail appears with its pin at notch 1. A piece is lifted off again by dragging it back to the rim.
4. **`run`.** [run ten years] (W-R6). The lamp dims a little, the year counts in figures on the rim glass, every object becomes a soft ring of light on its lane, and what the plan does happens in its year: Pip arrives with the Toolbox and Moth's wing unfolds and its cells light; or the tow climbs or sinks along its dashed path; flecks stream or stop; a pass inside a ring opens a red-orange ring there and the run slows for two seconds at that year; the Garland's ghosts fill with colour and go up a scale of twelve notes in the year it flies, or stay pale. The run's year strip is written along the far rim as it goes.
5. **`after-run`.** The strip stays. Florence states what happened in at most two sentences chosen by the result (W-R7, a pattern for each row of the table and each kind of pass). The child can change anything and run again. A second strip stands under the first; with three, the oldest of the object folds away to a small mark that can be clicked to bring it back.
6. **`repaired`, held, the first time a run with the Toolbox alone on Moth reaches year 7.** Moth's lamp goes out. Ingrid says that its gas is gone and it has stopped answering again (W-R8). Florence states that it is tumbling in the lane once more (W-R9). "Next". The second place beside Moth now shows with a yellow ring.
7. **`drum`, held, when the child presses [now Tin Drum] (W-R10), which shows once Moth has had at least one run.** Priya says that Tin Drum is in the same lane (W-R11). "Next". The report turns to Tin Drum's pages. The child plans and runs for Tin Drum as for Moth; Moth's plan stays on Moth and both run together from now on.
8. **`both`.** [these are my plans] (W-R12) shows, still, once each object has had at least one run; it has no outline, because it is the child's decision. It starts the last run, of both plans together, at the usual speed. In the year the Garland flies, the camera makes the dive to the middle lane: twelve small satellites rise into a clear lane past the place where Moth was, in sunlight, for four seconds, and the camera returns. If the Garland does not fly, there is no dive, and the ghosts stay pale to year 10.
9. **`result`.** The year strip of the last run stands on the far rim, and under it the three checks for each object, each a short name with its count and then its mark (W-R13 to W-R15, with W-R16 for Tin Drum's useful work). Florence's sentence is chosen from the record (W-R17, five cases). The tray shows [plan again] (W-R18), still, and the story button with the outline.
10. **`again`.** [plan again] puts both objects back with the child's first result pinned small.

## Which press is the next one

"Next" on pages and at held places. With no piece on any object, nothing. With a plan on an object and no run of it yet, [run ten years]. After a run, nothing. [these are my plans] never has the outline.

## Discoveries (each once only)

- `plan.report`: step 2, when the second of the two pages of one object's report is opened. `at` is the report. What stays: the report open at that page.
- `plan.compare`: when the second of two runs for the same object ends, the two having different plans, neither of them the Eye, that differ in the piece or in where the rope goes. `at` is the second strip. What stays: the two strips, one under the other.
- `plan.revise`: when a run has shown a pass inside a ring, or the Garland flying later than year 3 or not at all, the child has then changed the piece, the rope's end, the second place or the start, and the next run ends with no pass inside a ring and the Garland flying in year 3 for the objects planned so far. `at` is the changed thing. What stays: the pale mark of the first run's red-orange ring in the new strip's year.

## What each choice changes

The table shows the child's plans for the rest of the game, as their first steps: a Toolbox waiting in Pip's cradle, a tow's dashed path drawn on the table, or an Eye beside the object. In level 5 Pip's job at 03:00 is the first step of the child's plan for Tin Drum. The closing's third question uses two of the child's own strips. The hand-over board gains two cards (W-H6 and W-H7).

## The record

`plan: { first, shown, moth, drum, runs }`, where `moth` and `drum` are `{ piece, to, slot, after: { to, slot } }`, `first` and `shown` are `{ inside, work, garland, highLane, berth }` and `runs` is the list of every run with its plan and result. Ready-made: Moth to the Yard at notch 2; Tin Drum to the low gate at notch 3; first result with one pass inside a ring; shown result with none and the Garland in year 3.

## Raising the level here

- **Visual.** A new side of the room, with the lowered lamp making a pool of warm light on the rim and its pieces, mugs steaming on the timber, and the two faces close across the glowing table. The plan pieces are small made things with weight: a toolbox with a strap, a tug with a coil of real rope, an eye on a little stand. In a run the table becomes a different thing: every lane a soft ring of light, the globe's days blurring into a steady glow with the seasons' shadow tilting slowly, and flecks spreading along the lane like breath on glass.
- **Interactive.** Carrying is the main action, on the things themselves. A piece swings as it is carried and snaps to its object. The rope is the level's own feel: it pays out, sags, draws its curve across the glass behind the pointer, and pulls straight when it is fixed. After a first run the start pin shows, while it is dragged, where Compass or Postie will be at that notch.
- **Effects.** The magnetic snap; the rope; the ten-year rings of light; the mended wing unfolding with its cells lighting one by one and Moth's lamp coming on; the Yard's arm taking Moth in and lifting off its wing; the soft rose trail of a thing going down over the dark sea; a red-orange ring opening at a pass inside a safety ring, with the run slowing there; the stream of flecks; the Garland filling with colour.
- **Experience.** The moment to tell a friend about is ten years in twenty seconds, ending with the dive: twelve new satellites going up into a lane that the child cleared, with the Sun on them. The stakes have risen from one night to ten years and from the station's own satellites to somebody else's.
- **Sound and music.** Small-hours music with a ticking hi-hat. The lift, carried hum and snap of a piece; the rope's soft run and its twang when fixed; the run's turning whirr with one low chime for each year; the dry glitter of flecks; the unfolding wing's rising clicks and the warm note of its lamp; the far hiss of a burn-up; the two-note call and slowed whirr at a pass inside a ring; the Garland's scale of twelve notes. Every one of these has its mark in the year strip.

## The counts expected

`moveOn` 6, `decisions` at least 6, `nexts` 7, `firstAction` within 30 seconds of the last page, `longestWait` 12 seconds (a repeated run; a first run is 20 seconds and has "Pause" and things happening in every year, and is not counted as a wait).

## The sample path for `play.mjs`

The pages with "Show me"; the report, both pages; the Eye on Moth and a run; the Toolbox on Moth and a run to the held year 7; the Tug in the second place to the low gate at notch 1 and a run; the pin to notch 3 and a run; [now Tin Drum]; its report; the Tug to the Yard at notch 2 and a run; the rope to the low gate at notch 4 and a run; [these are my plans]; the dive; the result; the story button. A second path, `--careless`, puts the Eye on both and presses [these are my plans].

## Names for `?at=`

`told-1` to `told-4`, `report`, `report-purpose`, `report-blank`, `carry`, `rope`, `start-rail`, `run`, `run-year-2`, `run-inside`, `after-run`, `two-strips`, `repaired`, `second-place`, `drum`, `drum-toolbox`, `both`, `garland`, `garland-waits`, `result`, `again`.

## Finished when (each with a picture at both sizes)

1. Moth and Tin Drum on the table are at least 70 pixels across and can be told apart without their names.
2. The three destinations can each be clicked with the real mouse while the rope is held, and none lies under the open report or a strip.
3. A carried piece stays exactly under the pointer and the camera does not move.
4. A run is shown in four pictures: year 1, a pass inside a ring, year 3 with the Garland, year 10.
5. Two strips, one under the other, can be compared year by year, and each mark in a strip is a shape, not only a colour.
6. The mended Moth, the berthed Moth and the empty lane can be told apart on the table at a glance.
7. The two faces are at their sizes and are not covered by the report, the strips or a piece in the hand.
8. Neither [these are my plans] nor any destination ever has the turning outline.
9. `mouse.mjs` carries each piece, leads the rope to each destination and moves the pin, by drag and by click and click.
10. The model's results come out.

## The three things most likely to go wrong

1. A run of twenty seconds may feel like waiting. Something happens in every year, the strip writes itself, "Pause" is there, and every repeat is at twice the speed. If a first play still shows long gaps, the builder shortens years in which nothing happens to one second and says so.
2. The second place beside Moth may be missed. It appears only after the held moment in year 7, with a ring, and Ingrid looks at it.
3. Two objects, three pieces, three destinations and four notches are many states. The model decides every result from the table in this brief, and the picture is drawn from the model's list of events for each year, never from the pieces directly.

## Words this level needs

W-R1 to W-R18, and the hand-over cards W-H6 and W-H7, as listed in `../../WORDS-NEEDED.md`.
