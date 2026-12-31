# Level 6: the final challenge (working name: the Big Storm)

Read `../../DIRECTION.md` and `../../BUILDER-RULES.md` first. Words are referred to by their numbers in `../../WORDS-NEEDED.md`. Names in square brackets are working names of buttons. The level's name on the map is the writer's (W-N6). About 7 minutes. Port 9647.

## What this level is for

The storm comes. Everything the child built is in use at once: the Twin with its layers and mends, the plan pressed into the town, the night planned on the rail. Before dark the child says which of the Twin's forecasts are still not sure and where the spare crew should stand. Then the forecast changes, the storm arrives two hours early with a higher tide, and the child moves the night's plan while the clock runs. Three things happen in the night that the plan did not have in it. At dawn the real water is laid beside the Twin's ranges. The child finds out that a model helps a person decide and cannot promise.

The record: "Prepare the town for a changing storm scenario. Protect key places, avoid simply moving water onto another neighbourhood and show which predictions remain uncertain. The child must use the model as decision support, not as a guarantee."

It has no discoveries. The core result is recorded at its dawn.

## Place, camera, time and light

Day 4, 16:00, to day 5, 06:00. The Lantern Room, the camera of level 5. Everybody is here: Marisol and Kofi at the north side, Bram at the north-west with his radio, Tam at the north-east, and Mrs Adeyemi at the east end until she goes home at 18:00. Each is at least 200 pixels tall from the table's edge.

This is the only level in which the Twin and the real town both run. In front, the Twin shows its forecast as bands. Behind, through the glass, the real town goes through the real storm: its lamps, rain driving on the panes and running down them, the river rising between its lamp-lit banks, lightning. Real readings arrive on the Twin as bright pins.

The light moves through the whole night: a low grey afternoon; a dark that comes early; the first lightning at 19:00, far, and near at 22:00; the town's lamps doubled in wet streets; the Twin's teal on every face; then at 05:30 the rain thinning, a pale band in the east, and at 06:00 a clear cold sunrise that fills the room.

## The arrangement in the picture of 1280 by 524

As level 5: the Twin 150 to 940 across and 120 to 372 down, the night rail under it from 378 to 516 with the clock, the handle (which here moves by itself and cannot be dragged forward past the present), the crew's lane and the wardens' lane. In addition:

- **The spare crew**, Kofi's two helpers with a barrow of sandbags, is a piece in a pot on the west rim at 30 to 140 across, 130 to 190 down, on a yellow plate.
- **The wavy flags**, three of them, stand in a pot below it at 220 to 280 down, on a yellow plate.
- **The printer** on Kofi's bench is in the picture at 20 to 140 across and 300 to 370 down, and has a yellow ring when a slip is in it.
- **The side column**, 980 to 1270 across and 100 to 500 down, shows each event as it comes, as a close look through the glass at the real place with its one or two yellow buttons under it, and the dawn's results. It is empty between events.
- **The tray** holds "Pause" at its left end from the moment the clock runs, and the story button.

## The numbers

The Twin forecasts long rain times 1.3 on soaked ground with the high tide at 23:30. With the ready-made record, its ranges at the high point are: the bakery 5 to 20 (doorstep 15), the Health Centre 0 to 10 (15), the school 0 to 10 (15), Heron House 0 to 15 (10) and the Pump House 0 behind its ring. Some of these are **close calls**: a range that has the doorstep line inside it. With the ready-made record they are the bakery and Heron House; the builder's model check lists the close calls for each starting board of level 3.

**The new forecast** at 17:30: the rain starts at 17:00, not 19:00, and the tide is 20 centimetres higher. The Twin's ranges move up by about 5 centimetres, and everything on the rail is now two hours late against the water.

**The real storm** is one fixed run on the true town: rain times 1.15 and the higher tide. With the ready-made record and a night run well, the real water at the high point is 18 at the bakery, 5 at the Health Centre, 12 at the school, 8 at Heron House with its pump manned and 15 without, and the Pump House is dry. So the bakery is inside the Twin's range and over its doorstep: it stays dry only if the spare crew stood there, or the door-only sandbags of the third event were chosen.

**Results that must come out** (`model-check.mjs`): the figures above within 5 centimetres; for the ready-made record every real figure lies inside the Twin's range; with the Fairground Field mend missing, the school's real figure lies outside the Twin's range and under its doorstep; with the kept plan of Bram's board, Heron House is over its doorstep whatever is done; a night with every event answered well and the spare crew at the bakery leaves five of five dry.

## Step by step

1. **The pages `told-1` and `told-2`.** `told-1`: the storm comes tonight, and the Twin, the plan and the night's order are all the child's own (W-F1), with Marisol's bubble (W-F2). `told-2`: a forecast is a range, a doorstep is one line, and the child is asked to look for the places where the line is inside the range (W-F3), with "Show me", which raises the school's staff (line above the band) and then the bakery's (line inside the band). The last page's button is [get ready] (W-F4).
2. **`ready`, 16:00, the clock still.** The Twin stands at the forecast's high point. A click on a key place raises its staff with the band and the doorstep line. The child may plant up to three wavy flags, each on a key place, to say that the Twin's forecast there is not sure enough to rest on (W-F5). The child sets the spare crew on one key place, where it will board that one door whatever happens. Nothing has the outline. Florence states, for each flag as it is planted, the range and the doorstep there, and nothing more (W-F6, a pattern with figures). When the spare crew is set, [we are ready] shows in the tray with the outline (W-F7).
3. **`slip`, 17:30.** The printer chatters and a slip hangs from it with a ring and the outline. The child clicks it. It is read large in the side column for as long as the child wants: the weather service's new forecast, with the two changes as figures (W-F8). "Next". The Twin runs again: every band slides up a little, and the rain strip on the rail slides two hours to the left under the markers, so that the heavy bars now stand over 19:00. Marisol says in a bubble that the plan is now late (W-F9). Florence states what moved (W-F10), held.
4. **`early`, the clock runs.** The clock starts at 17:30 and runs at 20 seconds to the storm's hour. "Pause" is in the tray. Rain begins on the glass. The child slides markers earlier on their lanes, as in level 5; a marker whose time has passed is fixed and grey, and its action has happened. The Twin's bands answer each slide. There is time for about four moves before 19:00 without pausing, and any number with "Pause". Florence's line follows the clock and names the next action due (W-F11, a pattern).
5. **The night.** From 19:00 the clock runs at 12 seconds to the hour. Every action plays in the real town behind the glass as well as on the Twin: the van's lamps crossing Town Bridge, the flood gate's red light on the Quay, upstairs windows lighting in a warned street. Each real reading from a gauge or sensor drops on the Twin as a pin on that place's staff. Three events come, each shown in the side column as a close look at the real place, with its buttons. The clock does not stop for them; "Pause" does. Each waits at most 40 seconds of real time, and if the child does nothing Bram does the first thing listed and says so.
   - **Event 1, 21:10. A second drain blocks.** A branch is down across the grate in Mill Lane. [send the crew now] leaves the job the crew is on unfinished until the next slot; [finish this job first] leaves Mill Lane's water rising for up to two hours. A small still button, [ask the Twin], runs both in two seconds and raises Mill Lane's staff with two bands side by side, one for each answer, and the staff of the place the crew would leave. Florence states both ranges (W-F12 to W-F14). Which is better depends on which job the crew is on, and the model decides.
   - **Event 2, 22:40. A reading that does not fit.** The pin from the Ferry Steps sensor drops at 60, far above the Twin's band of 20 to 35, and trembles. Bram's radio asks whether to move the crew from Heron House's pump to the Quay. [move the crew to the Quay] and [check another measure first] stand under the close look. The second shows Tam on his steps in the rain with a lamp, the water at step 3: 25, inside the band. Then [leave the crew where it is] and [move the crew to the Quay] stand. If the sensor was marked uncertain in level 4, its pin arrives already wearing the child's wavy flag, and Florence states that this is the sensor the child marked (W-F15 to W-F18). Moving the crew leaves Heron House's pump unmanned.
   - **Event 3, 23:20. Low Street asks for a wall.** Mrs Adeyemi is at her door with water at the kerb, and neighbours have sandbags. [build a sandbag wall along the bank], [sandbags at the bakery door only] and [build nothing] stand under the close look, with [ask the Twin], which shows Low Street's band and Marsh Side's band for each. Florence states the ranges (W-F19 to W-F22).
6. **`high`, 23:30 to 01:00.** The clock slows to 20 seconds to the hour. Lightning, near, shows the whole real town for a tenth of a second, three times, and each time the real river can be seen against the Twin's bands in front. Nothing is asked. The real pins settle on every staff.
7. **`dawn`, 05:30 to 06:00.** The rain thins and stops. The music stops for three seconds. The sun comes up. The camera makes **the fly-out** to each key place in turn, two seconds each, in the real town at sunrise: a dry doorstep with a teal mark and a person at the door, or a wet floor with boards being lifted out and a mop, and nobody upset. Then it returns to the room.
8. **`result`.** On the Twin each key place's staff stands with the Twin's last range, the doorstep line, the real pin and, where the child planted one, the wavy flag. Four result lines stand in the side column, each a short name of a check with its count and mark (W-F23 to W-F26): key places dry, out of 5; neighbourhoods made deeper by our own work, out of 5; places where the real water was inside the Twin's range, out of 5; close calls that the child had marked as not sure, out of the close calls there were. Florence's sentence is chosen by the record (W-F27, four cases). She states, where it is so, that the water at the bakery was inside the Twin's range and still over the doorstep. Marisol's bubble (W-F28, two cases). The core result is written and the mission is complete. If any key place was wet, `lost()` is not used: the night is not a failed try, and the lines say what happened.
9. **`done`.** The tray shows [run the night again], still, and [go on] with the outline. [run the night again] returns to step 2 with the same real storm; the first night's four lines stay pinned as a small row at the top of the side column.

## Which press is the next one

The staffs and pots at `ready` have no outline. The slip has it. In `early` and through the night nothing has it, except "Pause" never does and the story button only at the end. An event's buttons have no outline.

## Raising the level here

- **Visual.** This is the high point and must look like it: the only night, the only thunder, the only scene in which both worlds move. Rain is driven against the panes on the wind's side and streams down them; the real town's lamps smear in it. The Twin glows in a dark room and lights six faces from below. Lightning gives hard white light and black shadows for one frame and shows the river. Dawn is the first clear sunrise in the game: pink on the wet roofs, steam, the tide going out, long shadows across the Twin.
- **The feel of the main action.** The same hands as level 5, with the clock pushing. A marker that is slid earlier feels the same heavy click; a marker whose time has gone will not move and gives a dull knock. The spare crew and the wavy flags are set down on the Twin and can be moved until the clock starts.
- **Effects.** The rain strip sliding two hours under the markers. Real pins dropping on staffs through the night: settling inside a band, trembling outside one. Each action seen twice at once, small on the Twin and far off through the glass. The lightning. The fly-out at dawn to each door. The teal ring closing round a dry door.
- **The moment.** A flash of lightning shows the real river against Low Street's wall, and on the Twin in front of it the pin sits inside the band, above its middle and above the doorstep line.
- **Sound and music.** The final piece: the planner's pulse faster, full strings and timpani, with the arrival's tune in a strong minor form. It drops for each near crack of thunder. Rain on glass follows the real rain from a patter to a roar and back. Thunder comes 4 seconds after far lightning and 1 second after near. Bram's radio crackles before each event. A real pin's bell, inside or outside its band. At dawn the rain stops in three seconds, drips fall, one blackbird sings and then several, and after three seconds of no music the arrival's tune returns on the clarinet alone, then in full for the result.

## What each choice changes

The town at dawn is the town on the map from now on, with each key place as the night left it. The storm log gains the night's card. The wavy flags stay on the Twin.

## How the child tries again

[run the night again], as often as they like, from the map as well. A second night never takes away the completion or a stamp.

## The record

`storm: { first, shown }`, each `{ flags: [...], spare, moved: n, events: { drain, reading: { checked, moved }, wall }, dry: [...], deeper: [...], inside: n, closeCalls: [...], called: n }`. Ready-made: flags on the bakery and Heron House, the spare crew at the bakery, the reading checked and the crew left, door-only sandbags, five of five dry.

## The counts expected

`moveOn` 5, `decisions` at least 7, `nexts` 4, `firstAction` within 30 seconds of the last page, `longestWait` at most 30 seconds (the high point, which is watched).

## The sample path for `play.mjs`

The pages; staffs at all five; flags at the bakery and Heron House; the spare crew at the bakery; [we are ready]; the slip; "Next"; four markers slid earlier, with "Pause" used once; event 1 with [ask the Twin] and [send the crew now]; event 2 with [check another measure first] and [leave the crew where it is]; event 3 with [ask the Twin] and [sandbags at the bakery door only]; the high point; dawn; [go on]. A second path, `--careless`, plants no flag, sets the spare crew on the school, moves nothing and answers each event with its first button. Both are run with `?clock=4`, which makes the storm's hour 4 seconds.

## Names for `?at=`

`told-1`, `told-2`, `ready`, `staff-close-call`, `flags`, `spare`, `slip`, `new-forecast`, `early`, `paused`, `event-1`, `event-1-ask`, `event-2`, `event-2-steps`, `event-3`, `event-3-ask`, `lightning`, `high`, `dawn-rain-stops`, `dawn-bakery-dry`, `dawn-bakery-wet`, `result`, `result-careless`, `done`.

## Finished when (each with a picture at both sizes)

1. One picture at 22:00 shows the Twin's bands in front and the real town's lamps, rain and river behind, with every face lit and readable. It is judged against the Mars games' final challenges before the level goes on.
2. The lightning picture shows the real river and the Twin's band for Low Street in one frame.
3. The dawn picture is plainly brighter than every night picture, and the sun is in it.
4. A close call can be told from a safe forecast on a staff without colour.
5. Each event's close look and buttons stand clear of the rail, the Twin's key places and "Pause".
6. A real pin inside a band can be told from one outside it.
7. Both dawns of the bakery are seen, and in neither is anybody upset.
8. `mouse.mjs` slides markers with the real mouse while the clock runs, and "Pause" stops the clock, the rain, the Twin and the sound.

## The three things most likely to go wrong

1. Too much at once. The child's own plan is already on the rail, at most one event is open at a time, "Pause" is always there, and Bram acts if the child does not.
2. A night scene that is merely dark. The Twin's glow, the lamps and the lightning must light every face; the review of Mars Mayor names this fault.
3. A storm that frightens. There are no sirens, no people in water and no cries. The stakes are doorsteps.
