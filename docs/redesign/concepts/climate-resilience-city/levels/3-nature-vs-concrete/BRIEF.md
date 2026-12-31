# Level 3: Nature vs Concrete

Read `../../DIRECTION.md` and `../../BUILDER-RULES.md` first. Words are referred to by their numbers in `../../WORDS-NEEDED.md`. Names in square brackets are working names of buttons. About 8 minutes. Port 9644.

## What this level is for

Bram wants to keep the river out of Low Street with a wall. Marisol wants to give the water somewhere to go. Each has drawn a plan, and Bram's crew can build four things before the storm season. The child runs each plan through the September storm on the Twin, sees that the wall keeps Low Street dry by sending the river into Marsh Side, sees that rain gardens on Low Street's clay hold very little, and then presses features into the Twin with their own hands to make a plan that protects one place without flooding another.

The record: "Place rain gardens, wetlands, permeable paths, tree areas, storage ponds and carefully chosen barriers. Run the model after each set of changes and compare where water is slowed, stored or redirected." "A quick barrier may protect one block while moving water towards another. Nature-based features can help in some locations but need suitable space and ground conditions."

## Place, camera, time and light

Day 2, 17:00, golden. The Lantern Room, the standing camera. Low warm light comes from the west panes, the people are rim-lit, and the real river in the windows is copper. Bram stands at the north-west of the table in his orange jacket with his hard hat under his arm, and Marisol at the north-east; each is at least 240 pixels tall from the table's edge. Between them on the far rim stand two small easels with a board each: Bram's has an orange frame and Marisol's a green one. Four small figures of Bram's crew, 6 centimetres tall, stand in a row on the near rim.

## The arrangement in the picture of 1280 by 524

- **The Twin** takes 160 to 940 across and 130 to 430 down.
- **The six features** stand in a column of pots down the west rim, 30 to 140 across and 110 to 446 down, each a yellow plate 100 by 56 with a small model of the feature: rain garden, wetland, permeable path, tree area, storage pond, barrier.
- **The two boards** stand at 330 to 450 and 650 to 770 across, 95 to 185 down, each with a yellow ring. The board on show stands upright and the other leans back.
- **The storm rail** of level 2 runs along the near rim, 180 to 920 across and 446 to 512 down, with the September storm's rain strip. The crew's four figures stand at 180 to 300 across on the rim above the rail's west end and do not cover it.
- **The side column**, 980 to 1270 across and 100 to 430 down, is used only for a site's ground card (step 3) and the heron's card.
- **The tray** holds [run the storm] and the story button.

## The sites

When a feature is held, only its own sites lift and ring. A site is at least 56 pixels across on the Twin. Each site has a ground card: its soil, its space and what stands beside it.

| Feature | Sites | What it does there |
|---|---|---|
| Wetland | Marsh Field (17 to 21, 11 to 14): wide, peat, open, beside the harbour | Takes in the river through a cut in the bank and stores 40 centimetres over twenty squares. The best site in the town |
| Wetland | Mill Pond meadow (7, 7): two squares, clay | Stores very little; it fills in the first hour |
| Rain garden | Two on Low Street, (10, 7) and (13, 7): narrow, clay | Each holds 5 centimetres from the squares beside it |
| Rain garden | Two in New Meadow, (5, 11) and (9, 12): sandy | Each holds 15 centimetres from the squares beside it |
| Permeable path | New Meadow's drives (3 to 10, 10 to 13) | Paved runoff falls from 0.9 to 0.5 there |
| Permeable path | Quay Road (17 to 20, 8) | Paved runoff falls, but the tide stands higher than the road, so almost nothing changes |
| Tree area | Brook bank (5, 2 to 6) | Slows Mill Brook a little |
| Tree area | Hilltop green (14, 3) | Slows runoff from Hilltop a little |
| Storage pond | Brook Meadow (3 to 5, 3): a shallow bowl uphill of the town | Holds back Mill Brook's high point, so the river below is lower |
| Storage pond | Marsh Side green (14, 12): low | Fills from the river at once and holds nothing back |
| Barrier | The river wall, along Low Street's bank from (8, 8) to (16, 8) | Keeps the river off Low Street and sends it downstream. Takes two of the four crews. The riverside walk and the heron's bank are behind it |
| Barrier | The Pump House ring, round (19, 8) | Keeps the Pump House dry and moves a very little water |
| Barrier | Heron House garden wall, round (16, 11) | Keeps Heron House dry and moves water onto its three neighbouring squares |

If Brook Meadow or Marsh Field was left unmeasured in level 1, its site is hatched. A feature set on a hatched site does not settle; Kofi's bubble says it must be measured first (W-P1), and one click on the hatching sends him, as in level 1.

## The numbers

Middle depth at the storm's high point at the lowest door of each neighbourhood, September storm, damp ground, complete Twin. Ranges are about 10 centimetres either side.

| Plan | Mill Lane | Low Street | The Quay | New Meadow | Marsh Side | Made deeper than with no plan |
|---|---|---|---|---|---|---|
| No plan | 10 | 30 | 25 | 10 | 15 | |
| Bram's board: the river wall (two crews) and the Pump House ring | 10 | 5 | 30 | 15 | 35 | The Quay, New Meadow, Marsh Side |
| Marisol's board: two rain gardens on Low Street, the brook-bank trees, the Mill Pond wetland | 5 | 25 | 25 | 10 | 15 | None |
| A plan that works: Marsh Field wetland, Brook Meadow pond, New Meadow paths, the Pump House ring | 5 | 10 | 15 | 5 | 5 | None |

**Results that must come out** (`model-check.mjs`): the four rows above within 5 centimetres; with Bram's board Heron House (10) is over its doorstep and with the plan that works all five key places are dry; the Heron House garden wall alone makes its three neighbours at least 5 centimetres deeper; every single feature on its poor site changes no neighbourhood by more than 5 centimetres; at least three different sets of four features leave all five key places dry and no neighbourhood deeper.

## Step by step

1. **The pages `told-1` to `told-3`.** `told-1`: Bram and Marisol disagree, and the crew can build four things (W-P2), with a bubble each (W-P3, W-P4). `told-2` is the page to try: take a feature and press it into the Twin (W-P5), with "Show me", which drags a tree area to Hilltop green and lifts it off again. `told-3`: each board is a plan, and the Twin can run the September storm on it (W-P6). The last page's button is [look at the town first] (W-P7).
2. **`look`.** Both boards lean back and the Twin is bare of features. The rail's handle is at the storm's high point and the water stands at its no-plan depths. The five neighbourhood signs on the Twin carry yellow rings. A click on a sign raises that neighbourhood's staff and names what is exposed there, as small white marks on the Twin: doors under water, and the natural things beside the water, the heron's bank on Low Street and the reed edge of Marsh Field (W-P8, one sentence for each neighbourhood). The second sign clicked makes `plan.exposed`. [go on to the plans] is in the tray, still, from the start.
3. **`boards`.** Bram's board stands up with the outline. Clicked, its features drop onto the Twin, each with its crew figure walking to stand beside it; the river wall takes two. A click on any site with nothing held opens its ground card in the side column (W-P9, one for each site: soil, space and neighbours, as three short lines with pictures). [run the storm] has the outline.
4. **`run`.** The handle slides by itself from 18:00 to the high point in 8 seconds, and the child may take it and drag it at any time. The water does what the plan makes it do. At the high point five staffs rise, one in each neighbourhood, each with a grey tick at the no-plan depth and this plan's band, striped for Bram's board and dotted for Marisol's. A neighbourhood made deeper has its staff's figure underlined and its sign tilts. For Bram's board the flow lines run along the wall to its end and pour into Marsh Side, Heron House's garden fills, and Bram puts his hat on and leans in. Florence states what the plan kept dry and what it made deeper (W-P10, chosen by the result). The first time the river wall is on the Twin in a run, the heron on the Twin's bank flies off and a small card opens in the side column with the bank before and after (W-P11); the riverside walkers are gone from the Twin's bank.
5. **`other`.** Marisol's board gets the outline. The child stands it up and runs it. Now each staff carries both bands side by side, and `plan.compare` is made. Florence states, for the two plans, how many neighbourhoods each kept under its doorsteps and how many each made deeper (W-P12). Marisol looks at her rain gardens on Low Street, and her bubble says the ground there is clay (W-P13).
6. **`build`.** Florence says that either board can now be changed (W-P14). Nothing has the outline. On the board on show the child may lift any feature off the Twin with a click (its crew figure walks back to the rim) and press in any other while a crew figure is free. Each feature is pressed in by its own gesture, described under "Raising the level here"; every gesture also works as click, then click. [run the storm] runs the board on show. Each run replaces that board's band on the staffs; the first band of each board stays as a thin outline.
7. **`revise`.** `plan.revise` is made at the end of a run in which no neighbourhood is deeper than with no plan, if an earlier run of either board had made one deeper or had opened the heron's card, and the child changed at least one feature between the two.
8. **`keep`.** After at least two runs the tray shows [keep this plan] beside [run the storm], both still. Pressed, it asks nothing more: the board on show is the kept plan, its frame is tied with the child's flag, and both Bram and Marisol look at it. Three result lines rise beside the staffs as white words (W-P15 to W-P17): key places dry, out of 5; neighbourhoods made deeper, out of 5; crews used, out of 4. Florence's sentence is chosen by the record (W-P18, four cases: all dry and none deeper; all dry but one deeper; some doors wet and none deeper; some wet and some deeper). Bram and Marisol each say one line (W-P19 and W-P20, each in two cases, pleased or rueful), and they shake hands. The tray shows [change it again], still, and [go on] with the outline.

## Which press is the next one

Named in each step. In `look`, `build` and at [keep this plan] nothing has the outline.

## Discoveries (each once only)

- `plan.exposed`: step 2, the second sign. `at` is that neighbourhood.
- `plan.compare`: step 5, both bands on the staffs. `at` is the Marsh Side staff.
- `plan.revise`: step 7. `at` is the neighbourhood that is no longer deeper.

## Raising the level here

- **Visual.** Golden light, long shadows of the people across the Twin, and the copper river outside. The features are small and beautiful on the Twin: reeds that sway in the wetland, flowers in the rain gardens, a pond that holds a disc of sky-teal, a wall of tiny grey blocks.
- **The feel of the main action.** Each feature goes in by its own gesture and answers while the mouse moves. The wetland is dragged out from one corner like a blanket, and the pins under it sink one step as it spreads. The storage pond is pressed down, and the pins dip into a bowl under the pointer. The river wall is drawn along the bank, one block for each square, each with a click. The tree area is brushed on, cones popping up under the pointer. The rain garden is set down and pats itself in. The permeable path is rolled along the drives, and their flat tiles turn to dotted ones behind it.
- **Effects.** Flow lines turning along the wall and pouring off its end. The wetland filling slowly, its reeds standing in water, while the river beside it stays low. The pond in Brook Meadow brimming while the brook below it runs thin. Rain gardens on clay overflowing in the first hour. A neighbour's staff rising by itself with its band pushed up. The heron leaving.
- **The moment.** Bram's wall sending the river into Heron House's garden, and Bram putting his hat on.
- **Sound and music.** The working piece. Each feature's own sound as it goes in: a squelch and reeds, a hollow scoop, stone clicks, leaves, patted earth, raked gravel. In a run, the flow's glitter slides across the speakers towards the neighbourhood that is getting the water, and that neighbourhood's rising tone starts. The heron's croak and wingbeats. Bram's low whistle. A handshake at the end has the kit's ding.

## What each choice changes

The kept plan stays on the Twin in every later level and decides the Twin's forecasts. In the real town the same features are under construction in the windows at once, with Bram's crew and a digger beside them, and are finished from level 4 on. If the river wall was kept, the heron stands on Marsh Field for the rest of the game.

## How the child tries again

Any feature can be lifted and replaced, either board can be changed, and the storm can be run as often as the child likes; repeats take 4 seconds. [change it again] returns to step 6.

## The record

`plan: { first, shown }`, each `{ board: 'bram' | 'marisol', features: [...site ids], dry: n, deeper: [...], crews: n }`. Ready-made: the plan that works, on Marisol's board.

## The counts expected

`moveOn` 5, `decisions` at least 6, `nexts` 4, `firstAction` within 30 seconds of the last page, `longestWait` at most 10 seconds.

## The sample path for `play.mjs`

The pages with "Show me"; two signs in `look`; Bram's board and its run; the ground card of a Low Street rain garden site; Marisol's board and its run; on Marisol's board, lift the two Low Street rain gardens and the Mill Pond wetland, drag out the Marsh Field wetland, press the Brook Meadow pond, roll the New Meadow paths, lift the trees and draw the Pump House ring; run; [keep this plan]; [go on]. A second path, `--careless`, keeps Bram's board after two runs.

## Names for `?at=`

`told-1` to `told-3`, `look`, `sign`, `bram`, `bram-high`, `heron`, `marisol-high`, `both`, `ground-card`, `build`, `wetland-drag`, `wall-draw`, `works-high`, `keep`, `done`.

## Finished when (each with a picture at both sizes)

1. With a feature held, only its own sites are lifted and ringed, and every site is at least 56 pixels across.
2. Each of the six gestures is seen half way, in a picture, with the Twin answering under the pointer.
3. In Bram's run the flow lines can be seen running along the wall and into Marsh Side.
4. Each staff shows the grey tick and both boards' bands, told apart by stripe and dot.
5. The heron's card and a ground card never lie over a board, a pot, the rail or a staff's figure.
6. The three result lines stand clear of the staffs and the people's faces.
7. `model-check.mjs` prints the four rows.
8. `mouse.mjs` places every feature on every site by gesture and by click, then click.

## The three things most likely to go wrong

1. Thirteen sites and five staffs could crowd the Twin. Sites show only while their feature is held, and staffs only at the high point.
2. The two bands on one staff could be misread. They stand side by side, never one over the other, each under a small picture of its board's frame.
3. The level could read as "nature good, concrete bad". It must not: the Pump House ring is a wall and is part of every plan that works, and rain gardens fail on clay. The model check proves both.
