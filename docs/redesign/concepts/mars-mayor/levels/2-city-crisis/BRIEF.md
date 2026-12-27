# Level 2: City Crisis

Read `../../DIRECTION.md` and `../../BUILDER-RULES.md` first. Names in square brackets are working names, not words for the screen; the words come from the writer by their W numbers. About 9 minutes. Port 9503.

Revised on 22 December 2026 to follow Part 2's record as written: the city is a live simulation in which time runs forward and the child can step in while it runs, four measures move with figures and move differently, a crisis can end badly and be tried again, and there are three crises, a dust storm, a water shortage and a power failure, of which the dust storm is the one every child plays.

The kind of play is **placing a few things among many places, and running time forward**. No other level does either.

## What this level is for

A dust storm is about to cover the solar field for three days. The batteries can keep six things going. [Abacus]'s plan keeps the lights on in every home, and its count is perfect. The child runs the three days forward on Florence's look ahead and finds that a plan can look splendid on the first evening, leave a neighbourhood without water on the second day and leave the whole city short on the third. The child may step in on any day by moving a block, and the days go on from there with whatever has already happened. The lesson is that the efficient plan served the count, and that a person has to choose which results and which costs are acceptable.

Every run before the child commits is a look ahead: Florence shows what the three days would bring, and Florence's look ahead is always exactly what then happens. When the child commits to a plan, the real storm passes with it. A storm can end badly, and the child can then face it again.

## Place, camera, time and light

- **The lookout beside the old lander at [Far Ridge], at 18:30 on sol 1.** The mayor has come for tea with [Tomas]. The lookout is a small glass bay at the top of the ridge. From it the whole city lies below to the south-west.
- **The light** is pink-brown and dimming as the dust arrives. The dust is a number in `city.js`; it is 0.35 when the level opens and 0.7 in the runs, and every label, face and plate must still be readable at 0.7.
- **The camera** stands at the rail at a child's eye height and does not move.
- **[Tomas]** stands close at the left, with his stick and flask, at least 400 pixels tall, his face at least 80 pixels across. **[Noor]** stands close at the right, at least 400 pixels tall.
- **Just below the rail**, near, are the six homes of [Far Ridge], their small water tank and its pump, with residents at their doors.
- **Beyond**, in order of distance: the Great Dome with Clinic Street, [Greenhouse Row] and its glowing greenhouses, [Dome Gardens], [Night Works] with the main tank and the ice works, the tram's rail threading between them, and far off the solar field going grey under the dust, with the battery store beside it.
- **On the rail** stand three things that were carried up by two runners: the day wheel, the battery crate and [Abacus]'s paper strip.

## The arrangement

- [Tomas]: 2 to 18 per cent across, 28 to 96 per cent down. [Noor]: 84 to 99 per cent across, 26 to 96 per cent down. Neither is wider than this, so that the city has the middle two thirds of the picture (`city/ANSWERS.md`).
- The rail crosses the picture from 78 to 96 per cent down. On it: the **day wheel**, 22 to 38 per cent across, a wheel at least 150 pixels across with four stops marked [the first evening], [sol 2], [sol 3] and [sol 4, the storm ends] (W55, four labels), and a digital window showing the sol and the hour on one line, as "Sol 2 14:00"; the **battery crate**, 42 to 64 per cent across, holding six teal battery blocks, each on a yellow plate at least 56 pixels across; and **[Abacus]'s strip**, 66 to 82 per cent across and 70 to 96 per cent down, held up by a runner.
- [Far Ridge]'s homes, tank and pump: 54 to 80 per cent across, 50 to 74 per cent down.
- The rest of the city: 6 to 82 per cent across, 16 to 50 per cent down.
- **The measure board**, a paper board with the four measures, hung from the top edge on two short strings: 58 to 98 per cent across, 3 to 25.5 per cent down, 512 by 132 pixels at 1280 by 720. Each measure is one row 28 pixels high: its own small picture, 20 pixels; its name (W20 to W23) at 16 pixels; a row of ten round lamps at least 15 pixels across, of which as many are lit as its figure; the figure itself as "7 of 10" at 22 pixels; and at the right end its mark. A figure of 4 or less is red-orange with the small triangle of the agreement (`city/ANSWERS.md`). A lit lamp is warm white and an unlit lamp is a dark ring, so nothing depends on colour, and no lamp is the button yellow. The board has no outline and cannot be clicked.
- **Earlier tries** hang as small pictures on a string along the top, from 12 to 56 per cent across and 3 to 13 per cent down, newest on the right, at most five.
- Discovery slips rise at the top, beside the map button, with the module's `'top'` place.
- **The twelve places** each carry a round yellow plate 64 pixels across, drawn standing up so that it faces the camera, with the picture of its place on it in ink and no number. The plates stand at the centres given in the table of `city/ANSWERS.md`, section 4. No two plates' centres are nearer than 72 pixels at 1280 by 720, and none lies behind the rail, a person or the measure board. If the real geometry of the city puts two plates too near, the builder moves the plate, not the building, along a short teal stalk, and says so in `NOTES.md`.

## The twelve places and the six blocks

Each place takes one block. The picture of the place stands on its plate. Its name (W56, a family of twelve) stands beside the plate, in white words with a thin dark edge at 16 pixels, only while the pointer is over the plate, while a block is held over it and while Florence is speaking of that place (`city/ANSWERS.md`).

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

## The three ready responses

Part 2 has the child "choose or modify" the machine's response. Three responses are ready, and any block of any of them can be moved.

- **[Abacus]'s response**: places 1, 2, 5, 6, 7 and 8. Its strip shows its count: homes with their lights on, 50 of 50. The back of the strip shows, in pictures, the evidence behind it and what it did not count: taps, the tram, the greenhouses.
- **[Noor]'s response**: places 1, 2, 3, 4, 5 and 6.
- **[Dalia]'s response**: places 1, 2, 9, 10, 11 and 12.

Florence recommends none of them. She says whose each is and reports what each run shows. Every ready response has a cost, as Part 2 asks.

## The four measures and how they move (from `city/storm-model.js`)

The four measures are [Running well], [Sharing], [Staying safe] and [Trust], which are Part 2's efficiency, fairness, safety and public trust. Each is a figure from 0 to 10. The first three are worked out afresh for each day from what is powered on that day and what has already happened. [Trust] is carried from day to day, so it moves later and more slowly than the others and does not come back at once when a fault is put right. A figure of 8 to 10 gives a tick, 5 to 7 a dash and 0 to 4 a cross.

On each day, each of the first three starts at 10, and these things take from it.

- **The clinic without a block**: the clinic closes its doors and [Dr Mei] sees people in the Town Hall by lamplight. [Staying safe] loses 6.
- **The main pump without a block, on sol 2 or sol 3**: the taps of the three lower neighbourhoods are dry and people queue at the square's standpipe. [Running well] loses 5.
- **The Far Ridge pump without a block, on sol 2 or sol 3**: [Far Ridge]'s tank is empty, and [Tomas] and his neighbours carry water up the tube in cans, helped by [Dalia]. [Sharing] loses 6 and [Staying safe] loses 3. On the first evening nothing shows.
- **The night tram**: on sol 3, if it had no block on both the first evening and sol 2, the ice works has sent no ice for two nights, the main tank stands at a quarter and every tap gives a trickle, and [Running well] loses 6. If it had no block on only one of those two days, the tank stands at a half and [Running well] loses 1.
- **Homes**: a neighbourhood with its own block is lit; one on a turn post is lit for half of every evening; one with neither is dark. If any neighbourhood is dark while another is lit, [Sharing] loses 6. If none is dark but some have their own block while others take turns, [Sharing] loses 2.
- **The greenhouse lamps without a block on sol 3**: the seedlings droop, and [Leila] says they will pick up when the sun returns. [Running well] loses 1. This is the honest small cost of every good plan.

[Trust] starts the storm at 8. At the end of each day it gains 1 if [Sharing] and [Staying safe] are both 8 or more; it loses 2 if [Sharing] is 4 or less, or 1 if [Sharing] is 5 to 7; it loses 2 more if [Staying safe] is 4 or less; and it loses 1 more if the square's lights have a block while any neighbourhood is dark, when the people of the dark neighbourhood stand at the edge of the bright square. No figure goes below 0 or above 10.

**A storm ends badly** if any of the four figures is 4 or less at the end of sol 3.

`city/model-check.mjs` must prove these lines, which the director ran in `../../model-runs/models.mjs` on 22 December 2026. Each day is given as [Running well], [Sharing], [Staying safe], [Trust].

- [Abacus]'s response: 10, 10, 10, 9 on the first evening; 10, 4, 7, 7 on sol 2; 3, 4, 7, 5 on sol 3. It ends badly.
- [Noor]'s response: 10, 4, 10, 6; then 10, 4, 10, 4; then 9, 4, 10, 2. It ends badly, because two neighbourhoods are dark for three days and their people lose trust.
- [Dalia]'s response: 10, 10, 10, 9; then 10, 4, 7, 7; then 4, 4, 7, 5. It ends badly.
- Places 1, 2, 3, 4, 11 and 12, which none of the ready responses gives: 10, 10, 10, 9; then 10, 10, 10, 10; then 9, 10, 10, 10.
- [Abacus]'s response on the first evening, and then the child steps in on sol 2 and moves the four home blocks to places 3, 4, 11 and 12: 10, 10, 10, 9; then 10, 10, 10, 10; then 8, 10, 10, 10. The tank stands at a half on sol 3 because the tram missed one night.

## Step by step

1. **Instruction pages** (four, `nexts` 4). `told-1`, W57: the dust will cover the solar field for three days and the batteries can keep six things going. `told-2`, W58: [Abacus] has a response ready, and so have [Noor] and [Dalia]; any block can be moved. `told-3`, W59, the page to try: drag a block to another place, or click the block and then the place; "Show me" moves one block and puts it back. `told-4`, W60: the day wheel runs time forward as a look ahead, a block can be moved on any day and the days go on from there, and the real storm begins only when the mayor says so.
2. **[Abacus]'s response is laid out.** The six blocks fly from the crate to [Abacus]'s six places and the strip prints its count. Florence says W61. In the band, at the left, stand three small still buttons, W62 to W64, which lay out [Abacus]'s, [Noor]'s and [Dalia]'s response. The strip carries a yellow ring; a click turns it over, and `crisis.count` is made.
3. **The child may move blocks**, by dragging or by click and click. A block that is picked up lifts every free plate. A block dropped on nothing goes back where it was, with Florence's sentence W65.
4. **The child runs time forward** by dragging the day wheel or clicking its next stop. The day plays live for six seconds, with "Pause" at the left of the band: the wheel's digital window runs through the day's hours, the picture dims to the run's dust, windows light or stay dark, tanks' levels move as a band on their side, the tram runs or stands, people go where the model puts them, and the lamps of the measure board go out or come on one at a time, with [Trust] moving last. Florence's sentence for the day is the writer's whole sentence for the most serious thing the model reports, in the order [Staying safe], [Sharing], [Running well], [Trust] (W66, a family of one sentence for each line of the model on each day it can show, and one for a day with nothing against it). The four marks show after the lamps have settled.
5. **Looking closer at the second-order effects.** On each day up to three places carry a teal dashed ring, which the model chooses as the places where something changed that day. The ring says nothing about what changed. A click on any place's plate opens a round close look, 300 pixels across, at street level, with faces: [Tomas] with a water can, the dark windows of [Night Works], [Dr Mei] by lamplight, the standpipe queue, [Leila] with her seedlings. It has one sentence (W67, a family of one for each place in each state) and closes with its own small yellow button or with a click anywhere else.
6. **Stepping in.** On any day the child may move blocks. The wheel does not turn back: the days already run stay as they were, and the next day is worked out from the blocks as they now stand and from what has already happened. Florence says W205, which must say that the days go on from here. A small still button at the left of the band, W204, starts the look ahead again from the first evening with the blocks as they now stand.
7. **Sol 3 is the result of a run.** Three things stand side by side on the rail before the marks settle: [Abacus]'s count for the blocks as they stood on the first evening, the places the child chose on each day, and the picture of sol 3. A small picture of this run joins the string, with a small bent arrow on it if the child stepped in. The first run to reach sol 3 is recorded as the first result. Runs after the first play their days in three seconds each. A picture on the string can be clicked to see that run's three days again and to lay its blocks out again.
8. **Facing the storm.** When sol 3 of any run is on show the story button carries W69. On the press the real storm passes with that run's blocks, day by day as the child placed them: twelve seconds in which the dust covers the city, the measure board's lamps move as they did in the look ahead, and the sun comes back on to the solar field. "Pause" stands in the band. Florence says W70, the writer's whole sentence for that storm's result.
9. **If the storm ended badly**, Florence's sentence says so plainly and without blame, and says which measure fell lowest; the residents it touched are seen: a queue at the standpipe, [Tomas] with his cans, folded arms at dark doors. Two buttons stand in the band: at the right the story button, which carries W207 and puts the day back to 18:30 on sol 1 with the string of runs kept, so that the storm is faced again; and at the left a small still button, W71, which goes on with the storm as it was. A child is never held here: after a second storm that ends badly both buttons are the same size and neither turns.
10. **If the storm ended well, or the child goes on**, the blocks' places are painted as six bright squares on the battery store, the story button carries W71 and the level returns to the city map.

## The two other crises, for playing again

Part 2 says that different crises expose different weaknesses. When the dust storm has been faced, and whenever the level is opened again from the city map, two small still buttons at the left of the band (W208) offer the water shortage and the power failure. Each uses this place, this camera, the same rail and the same engine with its own table. Neither makes a discovery that the dust storm has not already made, neither changes a mark in the city, and the record keeps each one's last run. One instruction page opens each (W209 and W210).

### The water shortage

The ice drill has broken. For three days there are six water wagons a day, which stand in the crate as six teal barrels, for these twelve places (W211, a family of twelve names): 1 the clinic; 2 the school; 3, 4, 5 and 6 the taps of [Dome Gardens], [Greenhouse Row], [Night Works] and [Far Ridge]; 7 the greenhouse sprinklers; 8 the wash-houses; 9 the fountain; 10 the ice drill's cooling tank, which the menders need; 11 the west turn post, where [Dome Gardens] and [Night Works] take turns at the taps; and 12 the east turn post for [Greenhouse Row] and [Far Ridge].

- The clinic without water: [Staying safe] loses 6. The school without water: [Staying safe] loses 2 and [Trust] loses 1 that day, and the pupils carry bottles from the standpipe.
- Taps follow the rule for homes above, with full, half and dry in place of lit, half lit and dark. A dry neighbourhood also takes 3 from [Staying safe], and its people fetch water from the square's standpipe, which always runs.
- The wash-houses without water: [Running well] loses 1.
- The drill's cooling tank: if it has water on both the first evening and sol 2, the drill is mended, and on sol 3 every place has water whatever the barrels do. If not, on sol 3 the shortage goes on and [Running well] loses 4, and loses 2 more if the sprinklers had no water on either of the first two days.
- The fountain with water while any neighbourhood is dry: [Trust] loses 1 more.
- [Abacus]'s response is places 1, 2, 3, 4, 5 and 8, and its count is homes with full taps, 44 of 50. It gives 10, 4, 7, 6; then 10, 4, 7, 4; then 4, 4, 7, 2, and ends badly. [Noor]'s is places 1 to 6 and gives 9, 10, 10, 9; then 9, 10, 10, 10; then 3, 10, 10, 10, and ends badly, because nobody mended the drill. [Dalia]'s is places 1, 2, 8, 9, 11 and 12 and ends at 4, 10, 10, 10, which is badly, for the same reason. Places 1, 2, 7, 10, 11 and 12 give 9, 10, 10, 9; then 9, 10, 10, 10; then 10, 10, 10, 10.

### The power failure

The battery store's main switch has failed and will be mended by morning. For one night there are four spare blocks for the twelve places of the dust storm. The wheel's stops are dusk, midnight and dawn (W212).

- The clinic without a block: [Staying safe] loses 6 at every stop.
- The main pump without a block: the tank's pressure holds until dawn, when [Running well] loses 5.
- The Far Ridge pump and the greenhouse lamps make no difference in one night.
- The night tram without a block: at midnight the night shift walks, and [Trust] loses 1.
- Homes count at dusk and at dawn by the rule above, and not at midnight, when people are asleep. If every neighbourhood is dark, [Running well] loses 2 at dusk and at dawn, and supper is cooked by lamplight.
- [Abacus]'s response is places 5, 6, 7 and 8, and its count is homes with their lights on, 50 of 50. It gives 10, 10, 4, 6; then 10, 10, 4, 3; then 5, 10, 4, 1, and ends badly. [Noor]'s is places 1, 2, 3 and 4 and gives 8, 10, 10, 9; then 10, 10, 10, 10; then 8, 10, 10, 10. [Dalia]'s is places 1, 10, 11 and 12 and ends at 5, 10, 10, 10. Places 1, 2, 11 and 12 give 10, 10, 10, 9; then 10, 10, 10, 9; then 10, 10, 10, 10.

The plan that came through the dust storm cannot be used here, because there are only four blocks, and the two things that mattered most over three days, the Far Ridge pump and the night tram, hardly matter in one night. That is the weakness this crisis shows.

## Which press is the next one

On pages, "Next". In step 2 the strip's ring turns until it has been turned over or a block has been moved. After that the day wheel's next stop turns. Plates and blocks never turn, because where a block goes is a real decision. At sol 3 the story button turns only if no figure is 4 or less; otherwise nothing turns. After a storm that ended badly the story button that faces it again turns the first time.

## Discoveries

- `crisis.count`, 5: the strip has been turned over and its back, the evidence behind [Abacus]'s response, is on the screen. `at` is the strip.
- `crisis.other`, 5: a second run, different from the first in at least one place on at least one day, has reached sol 3. `at` is the day wheel.
- `crisis.stepin`, 10: a run has shown a cross or a dash on [Sharing] or [Staying safe] on any day; the child has then moved at least one block, either in the middle of that run or before a new one; and a run reaches sol 3 with a tick on both. `at` is the last block that was moved.

Each can be made only in the dust storm.

## What each choice changes

The six squares on the battery store, the shelter over whichever of the two pumps had a block, the storm's card on the rule rack, and one card of the Mission Debrief.

## The record

`storm: { faced: { days: [three lists of six places], figures: [three days of four figures], bad }, first: { the same }, shown: { the same }, tries, storms, water: { the same as faced } or null, night: { the same } or null }`. The ready-made value is the plan of places 1, 2, 3, 4, 11 and 12, faced once.

## Sounds

The hiss of dust on the glass, the click of the day wheel's stops, the soft clunk of a block on a plate, [Abacus]'s beads when its response is laid out, the small click of each lamp on the measure board, a tap's trickle, the tram's bell far off, the two-note chime with a cross. No music until the storm ends.

## The counts expected

`moveOn` 2, or 3 when a storm is faced twice; `decisions` at least 5; `nexts` 4; `longestWait` 12 seconds; `firstAction` within 30 seconds.

## The sample paths for `play.mjs`

- **Careful.** Turn the strip over. Run [Abacus]'s response to sol 2, open the close look at [Far Ridge], step in by moving the blocks from places 5, 6, 7 and 8 to places 3, 4, 11 and 12, and run sol 3: 8, 10, 10, 10. Lay out [Noor]'s response and run it. Look again at the first run from the string. Lay out the stepped-in run and face the storm. All three discoveries are made.
- **Badly.** Face the storm with [Abacus]'s response untouched: it ends badly. Face it again with places 1, 2, 3, 4, 11 and 12.
- **The other crises.** Open the water shortage, run [Noor]'s response and then places 1, 2, 7, 10, 11 and 12. Open the power failure and run [Abacus]'s response.

## Names for `?at=`

`told-1` to `told-4`; `tally`; `strip-back`; `held`; `day-1`, `day-2`, `day-3` with `&plan=tally`, `ama`, `bea`, `best` or `stepin`; `look-<place>-<day>`; `result`; `again`; `storm`; `storm-bad`; `storm-ends`; `water`, `water-day-3`; `night`, `night-dawn`.

## Toys in this picture

[Tomas]'s flask, which pours; his stick; the old lander's antenna; the residents of [Far Ridge] at their doors; a hen on the rail; the runners; the tram; the greenhouses' glow; the solar panels, which tilt; the flag far off on the Town Hall; the measure board, whose lamps ripple once; and the dust itself, which swirls round the pointer on the glass.

## What a builder must picture to prove it

At both sizes: the opening view with all twelve plates and their names readable and none covered; the measure board with its four names, forty lamps and four figures readable; a block held, with the free plates lifted; [Abacus]'s strip, front and back; each of days 1, 2 and 3 for [Abacus]'s response and for the plan with every tick, at the run's dust; sol 3 of the stepped-in run; the close looks at [Far Ridge] on sol 2 and at the square's standpipe; the result with its three things side by side and the string of tries; each discovery slip at the moment it appears, beside the map button and over nothing pressable; the storm that ended badly with its two buttons; the storm's good end; and the opening view and sol 3 of each of the two other crises.

## The four things most likely to go wrong

1. Twelve plates and twelve names crowd the far city. If a name cannot sit beside its plate without touching another, the name shows only under the pointer and for the place Florence is speaking of, as `CLICKABLE-AND-CLUTTER.md` allows, and the builder says which names were treated so.
2. The dust makes the far city too dim to read. Take the sol 2 picture first and judge it before building the rest.
3. The first evening of [Abacus]'s response must look truly good, with four honest ticks, or the run to sol 2 loses its surprise.
4. The measure board reads as a score. It has no total, no star and no colour of right or wrong, each row says what it counts, and the residents' doings in the picture always change before its lamps do.
