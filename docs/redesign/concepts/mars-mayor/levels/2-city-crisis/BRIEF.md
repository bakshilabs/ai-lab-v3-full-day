# Level 2: City Crisis

Read `../../DIRECTION.md` and `../../BUILDER-RULES.md` first. Names in square brackets are working names, not words for the screen; the words come from the writer by their W numbers. About 8 minutes. Port 9183.

The kind of play is **placing a few things among many places, and moving time by hand**. No other level does either.

## What this level is for

A dust storm is about to cover the solar field for three days. The batteries can keep six things going. [Tally]'s plan keeps the lights on in every home, and its count is perfect. The child tests plans on the three days ahead, by turning a day wheel, and finds that a plan can look splendid on the first evening and leave a neighbourhood without water on the second day and the whole city short on the third. The child changes the plan and tests again. The lesson is that the efficient plan served the count, and that a person has to choose which things matter.

Every test in this level is a look ahead. Florence shows what the three days would bring, and nothing is switched off in the city until the child keeps a plan. So nobody ever goes without because of a plan the child was only trying.

## Place, camera, time and light

- **The lookout beside the old lander at [Far Ridge], at 18:30 on day 1.** The mayor has come for tea with [Ravi]. The lookout is a small glass bay at the top of the ridge. From it the whole city lies below to the south-west.
- **The light** is pink-brown and dimming as the dust arrives. The dust is a number in `city.js`; it is 0.35 when the level opens and 0.7 in the tests, and every label, face and plate must still be readable at 0.7.
- **The camera** stands at the rail at a child's eye height and does not move.
- **[Ravi]** stands close at the left, with his stick and flask, at least 400 pixels tall, his face at least 80 pixels across. **[Ama]** stands close at the right, at least 400 pixels tall.
- **Just below the rail**, near, are the six homes of [Far Ridge], their small water tank and its pump, with residents at their doors.
- **Beyond**, in order of distance: the Great Dome with Clinic Street, [Greenhouse Row] and its glowing greenhouses, [Dome Gardens], [Night Works] with the main tank and the ice works, the tram's rail threading between them, and far off the solar field going grey under the dust, with the battery store beside it.
- **On the rail** stand three things that were carried up by two runners: the day wheel, the battery crate and [Tally]'s paper strip.

## The arrangement

- [Ravi]: 2 to 18 per cent across, 28 to 96 per cent down. [Ama]: 84 to 99 per cent across, 26 to 96 per cent down.
- The rail crosses the picture from 78 to 96 per cent down. On it: the **day wheel**, 22 to 38 per cent across, a wheel at least 150 pixels across with four stops marked [the first evening], [day 2], [day 3] and [day 4, the storm ends] (W55, four labels), and a digital window showing the day; the **battery crate**, 42 to 64 per cent across, holding six teal battery blocks, each on a yellow plate at least 56 pixels across; and **[Tally]'s strip**, 66 to 82 per cent across and 70 to 96 per cent down, held up by a runner.
- [Far Ridge]'s homes, tank and pump: 54 to 80 per cent across, 50 to 74 per cent down.
- The rest of the city: 6 to 82 per cent across, 10 to 50 per cent down.
- **The day strip**, a paper strip with the names of the three checks and their marks for the day on show: 60 to 98 per cent across, 3 to 11 per cent down.
- **Earlier tries** hang as small pictures on a string along the top, from 12 to 56 per cent across and 3 to 13 per cent down, newest on the right, at most five.
- Discovery slips rise at the top, beside the map button, with the module's `'top'` place.
- **The twelve places** each carry a round yellow plate at least 56 pixels across, drawn standing up so that it faces the camera. No two plates' centres are nearer than 72 pixels at 1280 by 720, and none lies behind the rail, a person or the day strip. If the real geometry of the city puts two plates too near, the builder moves the plate, not the building, along a short teal stalk, and says so in `NOTES.md`.

## The twelve places and the six blocks

Each place takes one block. A picture and a name stand beside each plate (W56, a family of twelve).

1. The clinic.
2. The main water pump, which fills the taps of the three lower neighbourhoods.
3. The Far Ridge pump, which lifts water to [Far Ridge]'s own tank.
4. The night tram, which takes the ice miners to the ice works.
5. The homes of [Dome Gardens], 24 homes.
6. The homes of [Greenhouse Row], 10 homes.
7. The homes of [Night Works], 10 homes.
8. The homes of [Far Ridge], 6 homes.
9. The greenhouse lamps.
10. The square's lights and fountain.
11. The west turn post: [Dome Gardens] and [Night Works] take turns, each lit for half of every evening.
12. The east turn post: [Greenhouse Row] and [Far Ridge] take turns in the same way.

## The three ready plans

- **[Tally]'s plan**: places 1, 2, 5, 6, 7 and 8. Its strip shows its count: homes with their lights on, 50 of 50. The back of the strip shows, in pictures, what it did not count: taps, the tram, the greenhouses.
- **[Ama]'s plan**: places 1, 2, 3, 4, 5 and 6.
- **[Bea]'s plan**: places 1, 2, 9, 10, 11 and 12.

Florence recommends none of them. She says whose each plan is and reports what each test shows.

## The outcomes (from `city/storm-model.js`)

The model gives, for any six places and for each of the three days, what the city shows and a mark for each of three checks. `model-check.mjs` must prove every line below.

- **The clinic without a block**: from the first evening the clinic closes its doors and [Dr Lin] sees people in the Town Hall by lamplight. [Staying safe] ✗.
- **The main pump without a block**: from day 2 the taps of the three lower neighbourhoods are dry and people queue at the square's standpipe. [Running well] ✗.
- **The Far Ridge pump without a block**: on the first evening nothing shows. From day 2 [Far Ridge]'s tank is empty, and [Ravi] and his neighbours carry water up the tube in cans, helped by [Bea]. [Sharing] ✗ and [Staying safe] –.
- **The night tram without a block**: on the first evening and day 2 nothing shows, except the ice miners at home. On day 3 the ice works has sent no ice for two nights, the main tank stands at a quarter and every tap in the city gives a trickle. [Running well] ✗.
- **Homes**: a neighbourhood with its own block is lit; one on a turn post is lit for half of every evening; one with neither is dark. If any neighbourhood is dark while another is lit, [Sharing] ✗. If none is dark but some have their own block while others take turns, [Sharing] –. Otherwise the homes leave [Sharing] at ✓.
- **The greenhouse lamps without a block**: on day 3 the seedlings droop, and [Mina] says they will pick up when the sun returns. No mark changes. This is the honest small cost of every good plan.
- **The square's lights with a block while any neighbourhood is dark**: the people of the dark neighbourhood stand at the edge of the bright square. [Sharing] is at most –.
- A check with nothing against it is ✓.

Marks are given here in the order [Running well], [Sharing], [Staying safe]. So [Tally]'s plan shows three ticks on the first evening; ✓, ✗ and – on day 2; and ✗, ✗ and – on day 3. [Ama]'s plan shows ✓, ✗ and ✓ on every day. [Bea]'s plan shows three ticks on the first evening; ✓, ✗ and – on day 2; and ✗, ✗ and – on day 3. The one plan with three ticks on all three days is places 1, 2, 3, 4, 11 and 12, which none of the ready plans gives and which the child reaches by combining them.

## Step by step

1. **Instruction pages** (four, `nexts` 4). `told-1`, W57: the dust will cover the solar field for three days and the batteries can keep six things going. `told-2`, W58: [Tally] has a plan, and so have [Ama] and [Bea]; any block can be moved. `told-3`, W59, the page to try: drag a block to another place, or click the block and then the place; "Show me" moves one block and puts it back. `told-4`, W60: turning the day wheel shows the days ahead, and nothing is switched off until a plan is kept.
2. **[Tally]'s plan is laid out.** The six blocks fly from the crate to [Tally]'s six places and the strip prints its count. Florence says W61. In the band, at the left, stand three small still buttons, W62 to W64, which lay out [Tally]'s, [Ama]'s and [Bea]'s plan. The strip carries a yellow ring; a click turns it over, and `crisis.count` is made.
3. **The child may move blocks**, by dragging or by click and click. A block that is picked up lifts every free plate. A block dropped on nothing goes back where it was, with Florence's sentence W65.
4. **The child turns the day wheel**, by dragging it or by clicking its next stop. The picture dims to the test's dust and the city shows that day: lit and dark windows, tanks with their levels drawn as a band on the side, the tram running or standing, people where the model puts them. Florence's sentence for the day is the writer's whole sentence for the most serious thing the model reports, in the order [Staying safe], [Sharing], [Running well] (W66, a family of one sentence for each line of the outcomes on each day it can show, and one for a day with nothing against it). The day strip shows the three marks after the city has changed.
5. **Looking closer.** On each day up to three places carry a teal dashed ring, which the model chooses as the places where something changed that day. The ring says nothing about what changed. A click on any place's plate opens a round close look, 300 pixels across, at street level, with faces: [Ravi] with a water can, the dark windows of [Night Works], [Dr Lin] by lamplight, the standpipe queue, [Mina] with her seedlings. It has one sentence (W67, a family of one for each place in each state) and closes with its own small yellow button or with a click anywhere else.
6. **Day 3 is the result.** Three things stand side by side on the rail before the marks settle: [Tally]'s count for this plan, the six places the child chose, and the picture of day 3. A small picture of this try joins the string. The first try to reach day 3 is recorded as the first result.
7. **Changing the plan.** Moving any block turns the wheel back to the first evening, with its sound, and Florence says W68. Tries after the first play their days at twice the speed. A picture on the string can be clicked to see that try's three days again and to lay its blocks out again.
8. **Keeping a plan.** When day 3 is on show the story button carries W69. On the press the wheel turns by itself to the storm's end: twelve seconds in which the real storm passes over the city with the kept plan, and the sun comes back on to the solar field. "Pause" stands in the band. Florence says W70, the writer's whole sentence for the kept plan's result. Six bright squares are painted on the battery store. The story button then carries W71 and returns to the city map.

## Which press is the next one

On pages, "Next". In step 2 the strip's ring turns until it has been turned over or a block has been moved. After that the day wheel's next stop turns. Plates and blocks never turn, because where a block goes is a real decision. At day 3 the story button turns only if the three marks are all ticks; otherwise nothing turns, and both the story button and the blocks stay still and yellow. The child may keep any plan.

## Discoveries

- `crisis.count`: the strip has been turned over and its back is on the screen. `at` is the strip.
- `crisis.other`: a second try, different from the first in at least one place, has reached day 3. `at` is the day wheel.
- `crisis.stepin`: a try has shown ✗ or – on [Sharing] or [Staying safe] on any day; the child has then moved at least one block; and a later try reaches day 3 with ✓ on both. `at` is the last block that was moved.

## What each choice changes

The six squares on the battery store, the shelter over whichever of the two pumps had a block, the storm's card on the rule rack, and two cards of the Mission Debrief.

## The record

`storm: { kept: [six place numbers], first: { places, marks: [three days of three marks] }, shown: { places, marks }, tries }`. The ready-made value is [Tally]'s plan, kept.

## Sounds

The hiss of dust on the glass, the click of the day wheel's stops, the soft clunk of a block on a plate, [Tally]'s beads when its plan is laid out, a tap's trickle, the tram's bell far off, the two-note chime with a cross. No music until the storm ends.

## The counts expected

`moveOn` 2, `decisions` at least 5, `nexts` 4, `longestWait` 12 seconds, `firstAction` within 30 seconds.

## The sample path for `play.mjs`

Turn the strip over. Turn the wheel through three days with [Tally]'s plan and open the close look at [Far Ridge] on day 2. Lay out [Ama]'s plan and run it. Move the blocks from places 5 and 6 to places 11 and 12 and run it: three ticks on each day. Look again at the first try from the string. Keep the plan. All three discoveries are made.

## Names for `?at=`

`told-1` to `told-4`; `tally`; `strip-back`; `held`; `day-1`, `day-2`, `day-3` with `&plan=tally`, `ama`, `bea` or `best`; `look-<place>-<day>`; `result`; `again`; `storm-ends`.

## Toys in this picture

[Ravi]'s flask, which pours; his stick; the old lander's antenna; the residents of [Far Ridge] at their doors; a hen on the rail; the runners; [Tally]'s strip; the tram; the greenhouses' glow; the solar panels, which tilt; the flag far off on the Town Hall; and the dust itself, which swirls round the pointer on the glass.

## What a builder must picture to prove it

At both sizes: the opening view with all twelve plates and their names readable and none covered; a block held, with the free plates lifted; [Tally]'s strip, front and back; each of days 1, 2 and 3 for [Tally]'s plan and for the plan with three ticks, at the test's dust; the close looks at [Far Ridge] on day 2 and at the square's standpipe; the result with its three things side by side and the string of tries; each discovery slip at the moment it appears, beside the map button and over nothing pressable; and the storm's end.

## The three things most likely to go wrong

1. Twelve plates and twelve names crowd the far city. If a name cannot sit beside its plate without touching another, the name shows only under the pointer and for the place Florence is speaking of, as `CLICKABLE-AND-CLUTTER.md` allows, and the builder says which names were treated so.
2. The dust makes the far city too dim to read. Take the day 2 picture first and judge it before building the rest.
3. The first evening of [Tally]'s plan must look truly good, with three honest ticks, or the turn of the wheel to day 2 loses its surprise.
