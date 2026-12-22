# Level 3: Choose City Upgrades

Read `../../DIRECTION.md` and `../../BUILDER-RULES.md` first. The words are W79 to W112 and W263 to W266 in `../../WORDS-NEEDED.md`. About 9 minutes. Port 9403.

## What this level is for

Part 2: "Decide which energy, waste and transport upgrades the neighbourhood should receive first." People live in Willowbank now, and its first year shows three things that need help. The crew can build one upgrade in each of three seasons, and the tin has a few coins for each season, fewer each time. The child chooses what comes first and what the tin can pay for, reads Florence's forecast for it, lets the season come, and sees the forecast and what happened side by side. The kind of play is choosing and ordering cards on a calendar and comparing two strips of pictures. The AI moment is Part 2's: Florence's advice is useful evidence, and the child judges it against what the neighbourhood needs.

## How the forecast works

The record: "Choose upgrades, ask Florence to predict benefits, run the town and compare the prediction with what actually happens." The child does not predict anything; Florence does. Her forecast is a strip of small pictures, not words or figures, and it always comes true, because Florence is never wrong. After a season the same strip is shown again with a second line of pictures under it for what happened, and the two lines match box for box. What the child judges is not whether Florence was right, but whether what she forecast is what the neighbourhood needs first, and whether it is worth its coins.

## The budget

This is the record's "limited budget" that "becomes tighter".

- The tin is empty at the start. Greta drops in three coins at the start of spring, two at the start of summer and one at the start of autumn. Coins that are not spent stay in the tin.
- The crew can build one upgrade in each season. This limit stays beside the budget, and it is shown by the calendar's three empty squares.

| Upgrade | Price | How it works |
|---|---|---|
| Sorting shed | Three coins | At once, and it touches a neighbour |
| Bus stop | Three coins | At once, and it touches a neighbour |
| Wind mast | Three coins | At once, and it touches a neighbour |
| Compost corner | One coin | Better at once, fine from the next season |
| Bike dock | Two coins | Better at once, fine from the next season |
| Sun roofs | Two coins | Better at once, fine from the next season |

- A card that costs more than the tin holds can still be lifted and read. Its forecast sheet shows its price with the missing coins as pale dents, "Pin it" is not drawn, and Greta says W263. The child puts it back and may choose a card the tin can pay for, or go back a season.
- The year therefore has six coins in all, and the tin never holds enough for a second three-coin upgrade: at most one of the three fast upgrades can be built in a year. Which need gets it, if any, is the child's decision.

Nothing counts down, and no season is lost: in every season the tin can pay for at least one card that has not been built.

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
| Bike dock | Cars | Better | Fine | Tovi's hand-bike has a place in it. Once the wind mast or the sun roofs are also built, its lamps light and two bikes stand charging at it; this changes no need |
| Wind mast | Power | Fine | Fine | It hums at night and Marta hears it: Marta is all right at best |
| Sun roofs | Power | Better | Fine | They go on the roofs the child built |

Two upgrades for the same need add up to no more than fine. At winter each speaker is glad if their need is fine, all right if it is better and not happy if it is as found, and no better than all right if an upgrade touches them.

**Results that must come out.** The director ran all 120 orders of three different upgrades with the tin (`../../model-runs/year-budget.mjs`). The tin can pay for 42 of them. In 18 of those, bins, cars and power are all fine by winter: the six orders of each of three sets. The compost corner, the bike dock and the sun roofs touch nobody and leave one coin, and in every order of them somebody waits: for example with compost, sun roofs and then the bike dock, the cars are as found all spring and summer. The bus stop, the compost corner and the sun roofs clear the cars on the day the stop is built, and Halima is all right and not glad. The wind mast, the compost corner and the bike dock quieten the line on the day the mast is built, and Marta is all right and not glad. The tin can never pay for a second three-coin upgrade, so no two of the sorting shed, the bus stop and the wind mast can be built in one year. A year with the sorting shed, the sun roofs and the compost corner leaves the cars as found, and Marta is not happy. After any two upgrades the tin can still pay for a third. `model-check.mjs` proves these again.

## The arrangement of the screen at 1280 by 720

- **The calendar** stands on an easel at the left, from 30 to 320 across and 95 to 465 down: four squares one under another, headed spring, summer, autumn and winter, each 240 by 84. The three upper squares take a card; the winter square shows a small picture of the finished year. Beside the heading of each of the three upper squares the coins that season brings are drawn small, three, two and one, until Greta has dropped them in.
- **The tin** stands on the easel's ledge under the calendar, from 50 to 300 across and 475 to 562 down, with coins at least 26 pixels across and its label. It never holds more than four coins.
- **The street** fills the picture from 340 to 1270 across. The waste point is on the pavement in front of plots A4 and B4, at about 670 across, with the bins' feet at 470 down or higher, and the compost corner and the sorting shed stand on the verge beside it when they are built, the kerb with its cars runs from 640 to 1100 across at 470 down, and the pole of the town's line stands at 1180 across with the line running off the top right corner. Each of the three is at least 90 pixels across.
- **The rack of six cards** is on a trestle at the bottom of the picture, from 360 to 1000 across and 480 to 565 down. Each card is 100 by 80 with a picture, its name and its price tag of one, two or three coins, and has a yellow edge. A card the tin cannot pay for at this moment keeps its yellow edge, because it can still be read, and its tag's coins are drawn as pale dents.
- **The forecast sheet** opens at 800 to 1250 across and 95 to 395 down when a card is lifted. It covers the right half of the street only while it is open, and no film runs while it is open.
- The story button is "Let spring come", and later the same for summer, autumn and winter.

## Step by step

1. **Three pages** (W79, W80, W109). The first says that the crew can build one thing each season and that the tin gets three coins, then two, then one, and shows the calendar and the tin. The second shows the three needs in the street. The third shows where the town's line comes from: the camera looks along the line to the far Old Engine of Power City, which burns oil.
2. **"What needs help most?"** At the start of each season Greta drops that season's coins into the tin, one clink each, and the three things in the street stand on yellow rings. A click on one brings its speaker to it with one sentence in a bubble (W81 to W83) and lifts the two cards for that need a little in the rack. The child may also go straight to any card.
3. **A card is lifted.** A click on a card turns it over into the forecast sheet, headed with the working words "Florence's forecast". The sheet shows the upgrade's picture and its price tag, with a small picture of the tin as it will be after paying, then one row for the need it helps, with two boxes and no more: the first headed with this season and the second headed with the working words "After that"; then a row headed "Also" with the face of any neighbour it touches and a small picture of what touches them. A sheet is only ever about the upgrade just chosen and never says what a later season will be like for a whole need, so that nothing built later can make it look wrong. The fast upgrades show "fine" in both boxes. The compost corner and the sun roofs show "better" and then "fine". The bike dock shows "better" and then "fine" as well. No box is ever split, and no upgrade's boxes depend on another upgrade. Where two upgrades help each other, it is shown only in the "Also" row of the card chosen second: the bike dock's lamps light and bikes charge there once the wind mast or the sun roofs are also built (`../../yard/ANSWERS.md`, point 12). Florence reads the sheet in one sentence (W84 to W89, one for each upgrade, with a second form for the bike dock when the neighbourhood makes no power of its own). The tray offers "Pin it to spring" and "Put it back". On "Pin it" the card's coins hop from the tin to the calendar square and stay there.
4. **The season comes.** A film of ten seconds, with "Pause". The crew builds the upgrade in the first three seconds. The light and the trees change. The three things in the street move to their new states, and any side effect plays once: the lorry at the shed, the bus at Halima's window, the mast turning.
5. **The two strips.** The forecast sheet opens again with a second line under the row, headed "What happened". Its first box is filled when the season the upgrade was built in ends, and its second box when the next season ends. Then the sheet is put away for good: no sheet is ever laid beside a later season. Florence says one sentence about the need that changed and one about a need that is still waiting (W90 to W93).
6. **Summer and autumn** follow in the same way. The forecast for a card takes account of what is already built only in its "Also" row.
7. **"Let winter come."** A film of eight seconds across the whole neighbourhood in snow.
8. **The year sheet** replaces the forecast sheet: three rows of four pictures, one row for each need and one picture for each season, so that a need that waited shows as a run of "as found" pictures; then three rows for Wilf, Marta and Halima, each a small figure, one whole sentence (W94 to W96, three forms each, with a fourth where an upgrade touches them) and a tick, a dash or a cross; then one row for the tin, with the coins each upgrade took drawn under its season and any coin left, and one whole sentence with no mark (W264). Florence says how long each need waited, in whole sentences, without calling any order wrong (W97).
9. **"Go back a season"** is a small still button at the left of the tray from summer onwards; it unpins the last card, puts its coins back in the tin and shows the street as it was. **"Try a different year"** clears the calendar and keeps the year just seen as a small strip under the easel, up to three; a click shows one again, and a repeated season plays at twice the speed. **"Keep this year"** is the story button on the year sheet.
10. **The hand-over.** Florence says W98. On the map the three upgrades stand in the order they were built. Greta says W99, held until "Next": a year has gone by, and three neighbours have come to the hut, each with a problem and an idea of their own.

## The discoveries

- `year.look` (5): the first forecast sheet, which shows what the upgrade changes and its price, opened in this visit before any card has been pinned. W100.
- `year.other` (5): the first moment at which the forecast sheets of both cards for one need have been opened in this visit. W101.
- `year.need` (15): the first season's film that plays to its end in which the upgrade built helps the need the child clicked in the street at the start of that season. W102.

## Where the words wait, and which press is the next one

The pages and W99 wait for "Next". The next press is: nothing at the start of a season, because which need comes first is the child's own; "Pin it" while a forecast sheet is open; "Let the season come" once a card is pinned; "Keep this year" on the year sheet when nobody is not happy.

## What each choice changes

The three upgrades on the map and in every later picture; the flower beds, the bus, the bikes or the mast; and which third fix Florence can offer at the waste point in level 4.

## The record

Field `year`: `{ years, order: [3 ids], stated: [3 needs or null], waited: { bins, cars, power }, winter: { bins, cars, power }, touched: [...], left }`, where `left` is the number of coins left in the tin. Ready-made value: order `['compost', 'sun', 'bike']`, stated `['bins', 'power', 'cars']`, waited `{ bins: 1, cars: 3, power: 2 }`, winter all fine, `touched: []`, `left: 1`, `years: 2`.

## Sounds

A different birdsong and wind for each season; hammering and a saw; the bin lids; a bicycle bell; the bus's soft electric hum; a faint crackle along the town's line that thins as the neighbourhood makes its own power; snow underfoot.

## The counts expected

Presses that only move on: at most 4. Decisions: at least 6. Longest wait: 10 seconds. First action within 30 seconds.

## The sample paths for `play.mjs`

Careful: click the bins; open both bin cards; pin the compost corner; spring; click the line; pin the sun roofs; summer; click the cars; pin the bike dock; autumn; winter; try a different year with the bus stop in spring, the sun roofs and the compost corner; show the first year again; keep the second. `--careless`: pin the sorting shed in spring, lift the bus stop in summer and press where "Pin it" would be, put it back, pin the sun roofs and then the compost corner, go back a season twice, click the rack during a film, keep with the cars as found. `--save`: pin the compost corner in spring so that the tin holds four coins in summer, then the wind mast, then the bike dock. `--bike-first`: pin the bike dock in spring and the sun roofs in summer, to show the lamps and the charging bikes in the sun roofs' "Also" row and in the street.

## Names for `?at=`

`told-1`, `told-2`, `spring-coins`, `spring-ask`, `cannot-pay`, `summer-four-coins`, `bins-speak`, `forecast-compost`, `forecast-shed`, `forecast-sun-after-bike`, `spring-film`, `strips-spring`, `summer`, `autumn`, `winter`, `year-sheet`, `second-year`, `earlier-year`, `keep-unhappy`, `handover`.

## Finished when

- `model-check.mjs` gives the counts above, and for every order the tin can pay for, both boxes of every forecast sheet agree with what happened in the two seasons they speak of, the tin's picture included, whatever is built later.
- The tin, the coins beside the seasons and every card's price tag can be read at both sizes, and it is plain before spring begins that the tin gets fewer coins each season.
- A card the tin cannot pay for can never be pinned, by a click, a drag or a double click.
- The three states of each need differ at a glance in the street and in a box of 44 pixels, with the colours taken away as well. The cars can be counted in the street; in the box each state has its own small picture and need not be counted.
- The nearest parked car is no wider than 260 pixels and is never the most striking thing in the picture.
- The four seasons are four clearly different pictures, and none is dark or grey.
- The forecast sheet, the year sheet and the rack cover no ring, card or calendar square at either size.
- Nothing harmful looks attractive: the cars on the pavement and the town's line are the plainest things in the picture, and every upgrade is brighter than what it replaces.
- Nothing is yellow except the rings, the cards' edges and the buttons; the coins are copper-brown; the sun roofs are dark blue and the autumn leaves are amber and red.

## The three things most likely to go wrong

1. The forecast reads as a table of data. Each box is a small picture of the real thing in the street, drawn by the same code that draws the street.
2. The power need is not understood. The lights that run along the line must be plainly visible as found, and one page must show where the line comes from.
3. A child pins three cards without looking at the street. The film must make a waiting need impossible to miss: the crows grow to four by autumn, and a third car climbs the pavement.
