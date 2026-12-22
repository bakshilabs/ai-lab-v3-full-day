# Level 3: Choose City Upgrades

Read `../../DIRECTION.md` and `../../BUILDER-RULES.md` first. The words are W79 to W112 in `../../WORDS-NEEDED.md`. About 9 minutes. Port 9403.

## What this level is for

Part 2: "Decide which energy, waste and transport upgrades the neighbourhood should receive first." People live in Willowbank now, and its first year shows three things that need help. The crew can build one upgrade in each of three seasons. The child chooses what comes first, reads Florence's forecast for it, lets the season come, and sees the forecast and what happened side by side. The kind of play is choosing and ordering cards on a calendar and comparing two strips of pictures. The AI moment is Part 2's: Florence's advice is useful evidence, and the child judges it against what the neighbourhood needs.

## How the forecast was kept simple

The owner removed a prediction step from Eco Town as too complex. In this level the child never predicts anything. Florence's forecast is a strip of small pictures, not words or figures, and it always comes true, because Florence is never wrong. After a season the same strip is shown again with a second line of pictures under it for what happened, and the two lines match box for box. What the child judges is not whether Florence was right, but whether what she forecast is what the neighbourhood needs first.

## There is no budget

The limit is the crew's time: one upgrade in spring, one in summer and one in autumn. It is shown as a wall calendar with three empty squares, and nothing counts down.

## Place, camera and light

The Gate Corner, where First Street's main path meets the Port Road beside the hut. The camera stands low on the river path, at the height of a child's eyes, and looks east along the front of the neighbourhood; it does not move. The child's First Street and Top Yard are the background. The light changes with each season: pale green spring with blossom, deep summer with full trees, amber autumn with falling leaves, and a clear cold winter afternoon with a dusting of snow. No season is dark.

## The three needs, each a thing in the street

| Need | The thing | As found | Better | Fine | Who speaks for it |
|---|---|---|---|---|---|
| Bins | The waste point at the gate | Overflowing, bags on the ground, two crows | Lids shut, one bag beside them | Tidy, no crows | Wilf |
| Cars | The kerb of the Port Road | Six cars, two of them on the pavement | Three cars | One car, a clear pavement | Marta |
| Power | The overhead line from the town, which brings power made by burning oil at the Old Engine | Lights run along the line all the time | Lights run now and then | The line is quiet | Halima |

## The six upgrades: `yard/year-model.js`

| Upgrade | Helps | In the season it is built | From the next season | Also |
|---|---|---|---|---|
| Sorting shed | Bins | Fine | Fine | A lorry calls every week and rattles Wilf's window: Wilf is all right at best |
| Compost corner | Bins | Better | Fine | From the next season the flower beds bloom |
| Bus stop | Cars | Fine | Fine | The bus passes Halima's window in the daytime: Halima is all right at best |
| Bike dock | Cars | Better | Fine, if the neighbourhood makes some of its own power; otherwise still better | Tovi's hand-bike has a place in it |
| Wind mast | Power | Fine | Fine | It hums at night and Marta hears it: Marta is all right at best |
| Sun roofs | Power | Better | Fine | They go on the roofs the child built |

Two upgrades for the same need add up to no more than fine. At winter each speaker is glad if their need is fine, all right if it is better and not happy if it is as found, and no better than all right if an upgrade touches them.

**Results that must come out.** The director ran all 120 orders of three different upgrades. In 48 of them bins, cars and power are all fine by winter. Six of those have no side effect: the six orders of the compost corner, the bike dock and the sun roofs. In every one of the six somebody waits: for example with compost, sun roofs and then the bike dock, the cars are as found all spring and summer. With the sorting shed, the bus stop and the wind mast, each need is fine from the day its upgrade is built, and three neighbours are all right and not glad. `model-check.mjs` proves these again.

## The arrangement of the screen at 1280 by 720

- **The calendar** stands on an easel at the left, from 30 to 320 across and 95 to 555 down: four squares one under another, headed spring, summer, autumn and winter, each 240 by 100. The three upper squares take a card; the winter square shows a small picture of the finished year.
- **The street** fills the picture from 340 to 1270 across. The waste point is at 470 across and 400 down, the kerb with its cars runs from 640 to 1100 across at 470 down, and the pole of the town's line stands at 1180 across with the line running off the top right corner. Each of the three is at least 90 pixels across.
- **The rack of six cards** is on a trestle at the bottom of the picture, from 360 to 1000 across and 480 to 565 down. Each card is 100 by 80 with a picture and its name, and has a yellow edge.
- **The forecast sheet** opens at 800 to 1250 across and 95 to 395 down when a card is lifted. It covers the right half of the street only while it is open, and no film runs while it is open.
- The story button is "Let spring come", and later the same for summer, autumn and winter.

## Step by step

1. **Three pages** (W79, W80, W109). The first says that the crew can build one thing each season and shows the calendar. The second shows the three needs in the street. The third shows where the town's line comes from: the camera looks along the line to the far Old Engine of Power City, which burns oil.
2. **"What needs help most?"** At the start of each season the three things in the street stand on yellow rings. A click on one brings its speaker to it with one sentence in a bubble (W81 to W83) and lifts the two cards for that need a little in the rack. The child may also go straight to any card.
3. **A card is lifted.** A click on a card turns it over into the forecast sheet, headed with the working words "Florence's forecast". The sheet shows the upgrade's picture, then a row for each need it changes with one small picture of that need for this season and each season after it up to winter, then a row headed "Also" with the face of any neighbour it touches and a small picture of what touches them. Where an upgrade is not fully working at once, the first box shows the "better" picture. Florence reads the sheet in one sentence (W84 to W89, one for each upgrade, with a second form for the bike dock when the neighbourhood makes no power of its own). The tray offers "Pin it to spring" and "Put it back".
4. **The season comes.** A film of ten seconds, with "Pause". The crew builds the upgrade in the first three seconds. The light and the trees change. The three things in the street move to their new states, and any side effect plays once: the lorry at the shed, the bus at Halima's window, the mast turning.
5. **The two strips.** The forecast sheet opens again with a second line under each row, headed "What happened", filled as far as the season just ended. Florence says one sentence about the need that changed and one about a need that is still waiting (W90 to W93).
6. **Summer and autumn** follow in the same way. The forecast for a card takes account of what is already built: the bike dock's sheet shows "fine" from the next season once sun roofs or the wind mast are pinned.
7. **"Let winter come."** A film of eight seconds across the whole neighbourhood in snow.
8. **The year sheet** replaces the forecast sheet: three rows of four pictures, one row for each need and one picture for each season, so that a need that waited shows as a run of "as found" pictures; then three rows for Wilf, Marta and Halima, each a small figure, one whole sentence (W94 to W96, three forms each, with a fourth where an upgrade touches them) and a tick, a dash or a cross. Florence says how long each need waited, in whole sentences, without calling any order wrong (W97).
9. **"Go back a season"** is a small still button at the left of the tray from summer onwards; it unpins the last card and shows the street as it was. **"Try a different year"** clears the calendar and keeps the year just seen as a small strip under the easel, up to three; a click shows one again, and a repeated season plays at twice the speed. **"Keep this year"** is the story button on the year sheet.
10. **The hand-over.** Florence says W98. On the map the three upgrades stand in the order they were built. Greta says W99, held until "Next": a year has gone by, and three neighbours have come to the hut, each with a problem and an idea of their own.

## The discoveries

- `year.look` (5): the first forecast sheet opened in this visit before any card has been pinned. W100.
- `year.other` (5): the first moment at which the forecast sheets of both cards for one need have been opened in this visit. W101.
- `year.need` (15): the first season's film that plays to its end in which the upgrade built helps the need the child clicked in the street at the start of that season. W102.

## Where the words wait, and which press is the next one

The pages and W99 wait for "Next". The next press is: nothing at the start of a season, because which need comes first is the child's own; "Pin it" while a forecast sheet is open; "Let the season come" once a card is pinned; "Keep this year" on the year sheet when nobody is not happy.

## What each choice changes

The three upgrades on the map and in every later picture; the flower beds, the bus, the bikes or the mast; and which third fix Florence can offer at the waste point in level 4.

## The record

Field `year`: `{ years, order: [3 ids], stated: [3 needs or null], waited: { bins, cars, power }, winter: { bins, cars, power }, touched: [...] }`. Ready-made value: order `['compost', 'sun', 'bike']`, stated `['bins', 'power', 'cars']`, waited `{ bins: 1, cars: 3, power: 2 }`, winter all fine, `touched: []`, `years: 2`.

## Sounds

A different birdsong and wind for each season; hammering and a saw; the bin lids; a bicycle bell; the bus's soft electric hum; a faint crackle along the town's line that thins as the neighbourhood makes its own power; snow underfoot.

## The counts expected

Presses that only move on: at most 4. Decisions: at least 6. Longest wait: 10 seconds. First action within 30 seconds.

## The sample paths for `play.mjs`

Careful: click the bins; open both bin cards; pin the compost corner; spring; click the line; pin the sun roofs; summer; click the cars; pin the bike dock; autumn; winter; try a different year with the sorting shed, the bus stop and the wind mast; show the first year again; keep the second. `--careless`: pin two cards for cars and one for bins, go back a season twice, click the rack during a film, keep with power as found. `--bike-first`: pin the bike dock in spring and open its sheet again in autumn after the sun roofs.

## Names for `?at=`

`told-1`, `told-2`, `spring-ask`, `bins-speak`, `forecast-compost`, `forecast-shed`, `forecast-bike-no-power`, `spring-film`, `strips-spring`, `summer`, `autumn`, `winter`, `year-sheet`, `second-year`, `earlier-year`, `keep-unhappy`, `handover`.

## Finished when

- `model-check.mjs` gives the counts above, and for every order the forecast's pictures equal the pictures of what happened, box for box.
- The three states of each need differ at a glance in the street and in a box of 44 pixels, with the colours taken away as well.
- The four seasons are four clearly different pictures, and none is dark or grey.
- The forecast sheet, the year sheet and the rack cover no ring, card or calendar square at either size.
- Nothing harmful looks attractive: the cars on the pavement and the town's line are the plainest things in the picture, and every upgrade is brighter than what it replaces.
- Nothing is yellow except the rings, the cards' edges and the buttons; the sun roofs are dark blue and the autumn leaves are amber and red.

## The three things most likely to go wrong

1. The forecast reads as a table of data. Each box is a small picture of the real thing in the street, drawn by the same code that draws the street.
2. The power need is not understood. The lights that run along the line must be plainly visible as found, and one page must show where the line comes from.
3. A child pins three cards without looking at the street. The film must make a waiting need impossible to miss: the crows grow to four by autumn, and a third car climbs the pavement.
