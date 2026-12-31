# Level 5: Orbital Control Room

Read `../../BUILDER-RULES.md` and `../../DIRECTION.md` first. Words are referred to by their numbers in `../../WORDS-NEEDED.md`. Names in square brackets are working names. About 6 minutes. Port 9646.

## What this level is for

Everything happens at once, and the clock does not wait. Sweep raises six alerts in the first minute. The telescope has three looks before cloud covers the ridge. Three working satellites are busy with people's storm pictures, messages and ships. And two machines are following plans of their own that nobody has looked at tonight. The child runs the room: decides what deserves a look and in which order, stamps what can be left to routine, moves a satellite's own job out of the way of somebody who needs it, and, when a new dot appears where nobody expected one, stops a machine's plan with one press. Moving everything would cost the people who use the satellites; ignoring everything would cost a near pass.

The record: "Prioritise observations, approve routine monitoring and decide when a person must pause or change the plan." "Overreacting to every uncertain alert can disrupt useful services; ignoring a credible risk can be harmful."

## Place, camera, time and light

- **The whole room at work, 02:00 to 04:00.** The camera stands by the shift desk at the height of a face and looks across the table to the great window. Every screen is lit. Rain begins on the window at 02:20, is steady by 03:00, and the room is reflected in it.
- **All three people** stand round the far half of the table: Priya at the left, Mateo in the middle and Ingrid at the right, each seen from the waist up and at least 220 pixels tall, with Mateo's face at least 90 pixels across. They work: Priya watches Sweep, Mateo watches his three satellites, Ingrid watches Pip. Each looks up at the child when their thing needs a decision.
- **The table** shows everything: the three working satellites with their lamps, every tracked object, the Yard, and Pip as a small bright model on its own.
- **The camera does not move** during the shift.

## The arrangement in the picture of 1280 by 530

- The table's glass: an ellipse from 160 to 1120 across and 130 to 450 down. The people stand between 240 and 1040 across and above 210 down.
- **Pennants.** Each alert is a small red-orange pennant on a thin stalk, standing at the place on the table where two things will pass, on a yellow ring of 56 pixels, which is what is clicked. The seven places are at least 90 pixels apart and none is in the top strip.
- **The eyes.** Three telescope eyes lie on yellow plates on the near rim at 80, 160 and 240 across, 485 down, each with its time in figures beside it on the rim's glass: 02:10, 02:30 and 02:50.
- **The stamper** stands on a yellow plate at 340 across, 485 down.
- **The clock** stands in figures on the rim glass at the right, from 1010 to 1250 across and 440 to 520 down, made with `clock()` of the shared shell. Beside it is the rain's cloud mark, which closes at 03:00.
- **Service strips.** A click on a working satellite unrolls its strip in the dark-glass band along the far rim, from 330 to 950 across and 60 to 115 down: the two hours as a bar, with who needs the satellite when. Beacon's strip also carries its check as a yellow block of 15 minutes that can be slid along it.
- **Pip's job** is drawn on the table as a dashed way from Pip to Tin Drum with a small tag "03:00" in figures, and a yellow round plate with a raised hand on it, 56 pixels, beside the tag.
- **The looking glass** is folded at the right edge and unfolds only for the pass at 03:40.
- The tray holds "Pause", [start the shift] and the story button.

## The numbers, in `lookout/shift-model.js`

- **The clock.** One minute of the shift is 2 seconds, so the two hours take 4 minutes. The clock stands at 02:00 until [start the shift] is pressed, runs without waiting after that, and stops only for "Pause" and at the two held places.
- **Six pennants at 02:00**, each with Sweep's band for the pass it warns of:

| Pennant | Who passes whom, and when | Sweep's band | The truth |
|---|---|---|---|
| A1 | A parked thing and the Yard, 02:40 | between 40 and 60 km | 50 km |
| A2 | Moth and Compass, 03:10 | between 55 and 70 km | 62 km |
| A3 | C4 and Beacon, 03:20 | between 35 and 80 km | 44 km |
| A4 | A parked thing and another, 03:30 | between 60 and 90 km | 75 km |
| A5 | C7 and Postie, 03:40 | between 0 and 30 km; newest observation of C7 at 21:40 | 2 km |
| A6 | A parked thing and the Yard, 03:50 | between 8 and 25 km | 16 km |

- **Looks.** An eye is dragged onto an object and takes its look at its own time. It can be moved to another object until that time. C7 is above the ridge only from 02:05 to 02:15, and again at 03:05, when the cloud has closed. So only the first eye can look at C7. A look at C7 draws A5's band in to between 1 and 3 kilometres. A look at A6's parked thing draws its band in to between 15 and 18. A look at any other pennant's object narrows a band that was already far outside every ring.
- **Routine.** A stamped pennant folds down to a small teal loop: Sweep keeps watching it by radar and nothing else is done. An unstamped pennant keeps waving, and Sweep calls again every 20 minutes of the shift.
- **Sweep's own radar** catches C7 at 03:25 and draws A5's band in then, if no look did.
- **The new dot.** At 02:45 the radar paints one new dot 4 kilometres from Tin Drum, on Pip's way in, and Sweep raises a seventh pennant, A7. It is one dot, seen once. A look at it with the third eye, at 02:50, paints a second dot and a short track: a piece that has come away from Tin Drum and is drifting ahead of it.
- **Pip's job.** At 03:00 Pip sets off for Tin Drum, as the first step of the child's plan of level 4, unless it has been stopped. At 03:06 the piece passes 8 metres from Pip, Pip backs away by its own rule, and the job is lost for tonight. If Pip was stopped it waits at 80 metres and the job is kept for a clear night.
- **Beacon's check.** Sweep's plan has it from 02:55 to 03:10. Beacon sends a storm picture on each hour: 02:00, 03:00 and 04:00. While its check runs, or while it is lifted, it sends none. The check can stand anywhere in the two hours that does not cover an hour.
- **Postie's messages.** Postie carries 6 messages a minute from 02:00 to 02:30 and after 03:20, and 1 a minute between. Compass serves ships all night.
- **Lifting a lane**, as in level 2. An early lift, at least 30 minutes before the pass, stops the satellite's work for 10 minutes. A late one stops it for 30. A lift with no drawn-in band stops it for 20. If A5's pass comes inside Postie's ring, Postie stops by its own rule for 40 minutes. Messages lost are the minutes stopped times the rate at that time. Any satellite can be lifted at any time.
- **Help for a child who is stuck.** If nothing at all has been ordered by 02:20, the clock holds once and Priya points at the pennants (W-S9).

**Results that must come out** (`model-check.mjs`): the best shift (first eye on C7, Beacon's check moved off the hour, Postie lifted between 02:30 and 03:10, Pip stopped before 03:00, nothing else lifted) ends with three storm pictures, 10 messages lost, Compass never off, a nearest pass of 12 kilometres and Pip's job kept. A shift in which every pennant's satellite is lifted at 02:05 loses the 03:00 picture or more than 200 messages. A shift with no orders ends with two storm pictures, 240 messages lost, a nearest pass of 2 kilometres and Pip backed away. Nothing ever comes nearer than 2 kilometres to a satellite or 8 metres to Pip.

## Step by step

1. **The pages `told-1` to `told-4`.** `told-1`: the six pennants rise together with Sweep's call; Priya says that Sweep has raised six alerts and that the telescope has three looks before the cloud (W-S1). `told-2`: the page to try, with "Show me": click a pennant to see its band; drag an eye to an object (W-S2). `told-3`: Mateo clicks Beacon and its strip unrolls; he says who needs it on the hour, and that the yellow block is Beacon's own check, which Sweep has set (W-S3). `told-4`: the page to try, with "Show me": press the stamper on a pennant to leave it to routine (W-S4). Ingrid adds in a bubble that Pip starts its job at Tin Drum at 03:00 (W-S5). The last page's button is [look round first] (W-S6).
2. **`plan`.** The clock stands at 02:00. The child may click any pennant (its band and its two figures show on the rim glass), any working satellite (its strip unrolls), place eyes, stamp pennants and slide Beacon's check. Opening one pennant's band and one satellite's strip, before any order, makes `shift.picture`. [start the shift] (W-S7) stands in the tray, still.
3. **`live`.** The clock runs. Looks land at their times with the dome's beam, seen through the rain, and the pinch. Stamped pennants stay folded. The child can do anything at any time: move an eye that has not yet looked, stamp, unstamp, slide the check, lift a lane, stop Pip or let it go. Florence's band holds one sentence that states the newest thing that happened and its time (W-S8, a pattern for each kind of event).
4. **`pinched`.** If the first eye looked at C7, A5's band pinches at 02:10 and its pennant gains the warning triangle. Mateo looks up at the child. Nothing holds; Postie's strip unrolls by itself so that its quiet time can be seen.
5. **`new-dot`, held, at 02:45.** The radar's line crosses the table, paints the dot, and the seventh pennant rises. The clock stops. Florence states the facts: one dot, seen once, at 02:45, 4 kilometres from Tin Drum, on the way Pip will take at 03:00 (W-S10). "Next". Nothing is offered that was not already there.
6. **`pip`.** At 03:00 Pip sets off, or waits. If it sets off, at 03:06 the looking glass unfolds over Pip for four seconds: the piece passes, the rings open, Pip backs away, the octagon shows, and Ingrid winces (W-S11).
7. **`late`, held, at 03:25, only if A5's band was not drawn in before.** Sweep's radar draws it in. The clock stops. Mateo says that there are 15 minutes (W-S12). "Next".
8. **`pass`.** At 03:40 the looking glass unfolds over Postie: C7 passes with the gap ruler and its figure, and the ring glows teal or red-orange.
9. **`end`.** At 04:00 the clock stops with the 04:00 picture going to Tern Island, or not.
10. **`result`.** The shift's strip stands along the far rim: the two hours as a bar with every order and event at its time. Under it stand four lines, each a short name of a check with its count and then its mark (W-S13 to W-S16): storm pictures sent, out of three; messages lost, with the minutes Compass was off; the nearest pass of the night in kilometres; and Pip's job. Florence's sentence is chosen from the record (W-S17, five cases: the best shift; everything moved; nothing done; the look right and the lift late; a mixture). The tray shows [run the shift again] (W-S18), still, and the story button with the outline.
11. **`again`.** [run the shift again] starts at `plan` with the first strip pinned small above. The repeat runs at twice the speed. A second shift with different orders makes `shift.alt` when its strip is complete. From the third shift the risky pennant is A3 and the first eye's stretch belongs to C4.

## Which press is the next one

"Next" on pages and at held places. At `plan`, [start the shift] gains the outline once at least one order has been given. During `live`, nothing: every order is a decision.

## Discoveries (each once only)

- `shift.picture`: step 2, when both a pennant's band and a working satellite's strip have been opened before the first order. `at` is the second of them. What stays: the strip and the band's figures.
- `shift.alt`: step 11, when the second shift's strip is complete and its orders differ from the first's in at least one eye, stamp, lift, stop or the place of the check. `at` is the new strip. What stays: the two strips, one above the other.
- `shift.revise`: at 03:40, if the child lifted Postie's lane after a look had drawn A5's band in, and the pass is outside the ring; or at 03:06, if the child stopped Pip after 02:45 and before 03:00. `at` is Postie or Pip. What stays: the mark of that order on the strip, with a small mark of the evidence just before it.

## What each choice changes

The shift's strip is pinned beside the wall clock. Rain stays on the window. The gas that Postie and Beacon have left, and whether Pip kept its job, are as left here in level 6. The hand-over board gains two cards (W-H8 and W-H9).

## The record

`shift: { first, shown, orders }`, where `first` and `shown` are `{ pictures, messagesLost, compassOff, nearest, pip, looks, stamped, lifts }`. Ready-made: looks at C7, A6's object and the new dot; four pennants stamped; Beacon's check at 02:10; Postie lifted at 02:40; Pip stopped at 02:52; three pictures, 10 messages lost, nearest pass 12 kilometres, Pip's job kept.

## Raising the level here

- **Visual.** The room at its fullest: every screen lit, three people at work round the table, rain beginning on the great window and thickening, with the room and the table reflected in the wet glass and a flicker of far lightning out at sea no faster than once in three seconds. Pennants are small cloth flags that stir in the table's own air and cast shadows on the glass. A satellite that has stopped its work dims its lamp, and the thing that needs it dims too: the telephone's small picture of the harbour loses its storm picture for that hour, a ship's light on the globe's sea goes pale.
- **Interactive.** Every order is given on the thing itself: an eye on an object, the stamper on a pennant, a block slid along a strip, a lane lifted, a hand laid on Pip's plan. The clock never takes the pointer away from the child: nothing moves under a held thing, and "Pause" is always one press away.
- **Effects.** The pennants rising together; the stamp's thud and the pennant folding to a teal loop; the beam seen through rain; the pinch; the radar's line painting the new dot; Pip's way in drawn as a dashed line that turns to a held teal circle when it is stopped; the looking glass unfolding by itself over a pass; a lost storm picture shown as an empty frame on the telephone's screen.
- **Experience.** The moment to tell a friend about is the stop: a dot nobody had seen, fifteen minutes on the clock, one press on Pip's plan, and at 03:06 the piece crossing the empty place where Pip would have been. The level is the game's busiest and it is meant to feel like work done well under pressure, not like panic: the music is quick, and nothing shouts.
- **Sound and music.** Small-hours music at its faster pace, rising a step at 03:00 and dropping to ticking alone during "Pause". The quiet tick of the clock for each minute; Sweep's two-note call for a pennant, never a siren; the stamp; the telescope's motor through rain; the pinch; each working satellite's own steady pulse in the background, which stops when its work stops, so that the room goes audibly thinner; rain on the glass growing; the telephone's two soft rings when a picture is missed. Each has its picture on the table or the strip.

## The counts expected

`moveOn` 4, `decisions` at least 8, `nexts` 6, `firstAction` within 30 seconds of the last page, `longestWait` 12 seconds.

## The sample path for `play.mjs`

The pages with "Show me"; a click on A5 and on Beacon; the first eye on C7, the second on A6's object; four stamps; the check slid to 02:10; [start the shift]; Postie lifted at 02:40; at the held 02:45, "Next"; the third eye on the new dot; Pip stopped at 02:52; the pass; the result; [run the shift again] with every satellite lifted at 02:05 and nothing else; the two strips; the story button. A second path, `--careless`, presses [start the shift] at once and does nothing.

## Names for `?at=`

`told-1` to `told-4`, `plan`, `pennant-open`, `strip-open`, `eyes-set`, `stamped`, `live`, `pinched`, `lifted`, `new-dot`, `pip-stopped`, `pip-backs`, `late`, `pass`, `pass-inside`, `end`, `result`, `two-strips`, `again`.

## Finished when (each with a picture at both sizes)

1. All seven pennants can be clicked with the real mouse, and none is hidden by a person, a model or another pennant.
2. The clock's figures can be read from the first moment to the last and are never covered.
3. A stamped pennant, a waving one and one with the warning triangle can be told apart by shape.
4. Beacon's check block can be slid with the real mouse, by drag and by click and click, and snaps clear of each hour or shows plainly that it covers one.
5. The stop plate on Pip's plan is yellow before it is pressed, and Pip's held state afterwards is teal and not yellow.
6. A satellite that has stopped its work looks different from one that is working, without its colour: its lamp is out and its pulse ring is gone.
7. The three faces are at their sizes, and each looks at the child at the moment its own thing needs a decision.
8. The two strips of two shifts can be compared order by order.
9. `mouse.mjs` plays the careless path with clicks during every held place and every look, and the level never sticks and Florence's band is never empty.
10. The model's results come out.

## The three things most likely to go wrong

1. Too much at once for a child of 8. The planning minute has no clock, only seven things can be clicked on the table, and the two held places come at the two moments that matter. If a first play shows the level cannot be followed, the builder slows the clock to 2.5 seconds a minute and says so.
2. The model must run on its own clock. On the cloud machine a look that lands between two drawn pictures must still land at its time.
3. The pass at 03:40 is small on the table. The looking glass carries it, and unfolds by itself.

## Words this level needs

W-S1 to W-S18, and the hand-over cards W-H8 and W-H9, as listed in `../../WORDS-NEEDED.md`.
