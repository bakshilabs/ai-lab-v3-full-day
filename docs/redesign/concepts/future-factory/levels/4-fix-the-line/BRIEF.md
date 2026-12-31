# Level 4: Fix the Line

Read `../../DIRECTION.md` and `../../BUILDER-RULES.md` first. Words are referred to by their numbers in `../../WORDS-NEEDED.md` (W-F1 and so on) and come from the writer. Names in square brackets are working names of buttons. About 7 minutes. The sixth port of the game's block.

## What this level is for

In the afternoon, lenses start to pop out of lamps: four of the last eight. The child takes a faulty lamp and carries it backwards along the line, from the camera to the robot to the printer to the Design Desk, and at each station holds it against that station's own gauge. The child chooses the stage most likely to be the cause, changes one thing there, and runs a batch of eight new lamps to prove it. The child finds out that a pattern across several lamps says more than one lamp, that changing the wrong stage makes good lamps worse, that catching a fault is not the same as mending its cause, and that a repair is only a repair when a new batch says so.

The record: "Trace a defective product backwards through design, print settings, robot placement and inspection calibration. Choose the most likely stage, change one parameter and run a short verification batch." "Changing the wrong stage can make good products worse."

**Who is mistaken.** Nobody's judgement: the cause is a jig that was knocked. Twist presses exactly where its jig holds the lamp, and the jig is 2 millimetres out. Florence measures and states what each gauge shows. She does not name the cause, because finding it is the child's work; she never says that she does not know it.

## Place, camera, time and light

- **The whole line at 14:15, in rain.** The roof glass runs with water, the light is cool grey-blue, shadows of running drops move over the floor and the machines, and a warm work lamp hangs over each of the four stations.
- **The line view.** The camera stands back from the line at the height of a child's eyes and sees the four stations in a row from left to right, the Design Desk, Stacker, Twist on the pad and Iris, each in its pool of lamp light, with the tray of eight lamps on a red-orange tool trolley in the middle foreground. **Marit** stands by the trolley at the left, whole figure, at least 260 pixels tall.
- **A station view** for each station: the camera glides along the line in 2 seconds and comes to rest close to that station, at the height of its work, with the station's gauge in the middle of the picture and the person who works there beside it, from the waist up, at least 260 pixels tall: Marit at the Design Desk and at Stacker, Teo at Twist, Hana at Iris.
- The camera glides only when the child clicks a station's plate or [back to the line]. The lamp the child is carrying rides in a shallow carrying tray at the lower left of the picture, 150 pixels long, and is not being held with the mouse while the camera moves.

## The case, in `works/fix-model.js`

**The faulty batch.** Eight lamps, numbered 1 to 8, of all three clips and of four colours. On lamps 2, 3, 5 and 8 the lens has lifted on one side. On all eight, the good ones too, Twist's press has left its faint ring 2 millimetres to the left of the middle of the lens seat. The ring cannot be seen without the ring gauge.

**The four stations, each with one gauge and one control.**

| Station | Its gauge, and what the child does with it | What it shows on any of the eight lamps | Its one control | As it stands |
|---|---|---|---|---|
| Iris | Her film of the batch: the child drags a slider to run it back and forth | Iris flagged 3 of the 4 lifted lenses and passed lamp 5 | The dial of her rule card, 3 notches | As the child left it in Quality Vision |
| Twist | The ring gauge: a clear disc with a cross and rings, which the child slides over the lens seat until it rests | The press ring sits 2 mm left of the middle, on every lamp | The jig's slide, 5 notches from 2 mm left to 2 mm right | 2 mm left |
| Stacker | The gauge block: a steel block with a slot the shape of a shell, into which the child slides the shell | The shell drops in and sits flush, on every lamp | The nozzle's heat, 3 notches: cooler, as set, hotter | As set |
| The Design Desk | The overlay: the child drags the digital shell over the real one | They match all round, on every lamp | The width of the lens seat, 3 notches: narrower, as drawn, wider | As drawn |

**One thing at a time.** Only one control may be away from where it stood. When the child goes to move a second, the first clicks back by itself, with its sound, and Florence states that it has been put back (W-F12).

**A verification batch** is eight new lamps, made and tried out in 16 seconds, and in 8 on a repeat.

| The change | Lifted lenses in the batch of 8 | What else is seen |
|---|---|---|
| None | 4 | Nothing |
| Twist's jig to the middle | 0 | The press ring is in the middle |
| Twist's jig one notch from the middle, either side | 2 | The press ring is 1 mm out |
| Twist's jig to 2 mm right | 4 | The press ring is 2 mm right |
| Stacker hotter | 4 | Six of the eight shells have whiskers |
| Stacker cooler | 4 | Three of the eight shells crack at a layer in the clip test |
| The Design Desk, narrower seat | 8 | No lens will go in at all |
| The Design Desk, wider seat | 8 | Every lens falls out |
| Iris's dial at 1 | 4 made, all 4 caught | Four lamps go to Gobble, and its gauge rises |
| Iris's dial at 6 | 4 made, 1 caught | Three faulty lamps reach the try-out bench |

**The first lamp after any change** is always lamp 1 of the new batch, which is good in every case but the two changes at the Design Desk. So one lamp proves nothing.

**The second case**, for a child who plays again: the clips of some lamps crack in the clip test. Only the lamps with a Peg crack, all of them, in every colour; their prongs were printed standing upright and not thickened. The gauges at Twist and Iris show nothing wrong. The source is the print, and it is mended at Stacker's station by the pose of the Peg, or at the Design Desk by thickening. The table for this case is in the model file, and its results are listed below.

**Results that must come out** (`model-check.mjs`): the table above, row for row; in the second case, laying the Peg flat with light support or thickening it gives 0 cracked in 8, and any change at Twist or Iris gives the same number cracked as before.

## Raising the level

- **Visual.** This is the game's change of weather. Rain streams down the roof glass, its moving shadows cross everything, the pale floor shines darker and reflects the four warm work lamps as long streaks, and the far end of the hall is lost in grey. Before the child does anything, drops run, the lamps sway very slightly, Teo and Hana stand looking at the tray of lamps, and Bolt watches the rain from Gobble.
- **Interactive: the child carries the evidence and uses real gauges.** At each station the child takes a lamp from the carrying tray with a click, and it follows the pointer. Each gauge has its own feel. The ring gauge slides over the lens seat with a fine metal sound, is drawn towards the press ring when it is within 10 pixels and snaps to it with a ting, and then shows on its own engraved scale how far the ring is from the middle. The shell slides into the gauge block's slot, slows as it enters, and drops home with a knock. The overlay is dragged across and its edge shows as a bright line that vanishes where the two shapes agree. Iris's film runs forward and back under the child's hand. Each control is a real thing: the jig's slide moves in notches against a spring, the heat is a knob, the seat's width is a slider of light on the desk, and Iris's dial is her dial.
- **Continuous response.** Any lamp from the tray can be held to any gauge, and the gauge answers that lamp. Holding two different lamps to the ring gauge shows the same 2 millimetres on both, which is the level's discovery.
- **Effects.** `rain()` and its shadows; the lens that pops, with its click and the light on its edge; the press ring appearing under the ring gauge; whiskers with `strings()` on lamps made too hot, growing lamp after lamp along the belt; shells that `snap()` when made too cool; lenses bouncing off a seat that is too narrow, and dropping out of one that is too wide; a tag that Teo hangs on the mended station; when a batch is clean, the eight lamps light in a row.
- **The moment to remember:** the child slides the ring gauge onto a good lamp, one that passed everything, and it shows the same ring, 2 millimetres off the middle.
- **Sound.** Rain on the glass throughout, with single near drops; the ring gauge's slide and ting; the shell in the slot; each control's notches; the lens's pop; the printer's sizzle when it is too hot; the try-out tones of the verification batch, a rising run that breaks off at each lifted lens, so a clean batch is heard as one unbroken scale of eight. The mystery music plays quietly, gains its rising line when a batch starts, and resolves when a batch is clean.

## The arrangement in the picture of 1280 by 524

- **The line view.** The four stations stand at 190 to 380, 400 to 590, 610 to 800 and 820 to 1010 across, each with a round yellow plate 72 pixels across at its foot at 430 down and its name beside the plate. The trolley with the tray of eight is at 420 to 860 across and 300 to 400 down; each of the eight lamps stands on a small yellow ring and can be clicked to make it the one carried. Marit is at 20 to 180 across. The swing screen swings in at the right for batches.
- **A station view.** The gauge is in the middle at 400 to 880 across and 100 to 400 down. The station's control is at the right of it, 900 to 1240 across and 150 to 400 down, on a yellow plate or with a yellow handle. The person is at the left, 150 to 390 across. The carrying tray is at 20 to 300 across and 400 to 510 down, and holds the carried lamp and, behind it, the other seven small, each on a yellow ring. [back to the line] is in the band.
- The tray in Florence's band holds, from the left: "Pause" (during a batch), [back to the line] (W-F9), [run a batch of eight] (W-F10), [call it mended] (W-F11) and the story button at the right end.

## Step by step

1. **The pages `told-1` to `told-3`.** `told-1`: Hana's bubble: lenses are coming loose, four of the last eight (W-F1). `told-2`: Florence says that a lamp passes four stations before it reaches the door, names them in the order backwards, and says that each has a gauge of its own (W-F2), with the teal ring running along the line from Iris to the Design Desk. `told-3`: Marit's bubble gives the rule of the trade: change one thing, then prove it with a new batch (W-F3). The last page's button is [take a lamp] (W-F4).
2. **`take`.** The child clicks one of the four lifted lamps on the trolley; it goes into the carrying tray. Florence's sentence says that any station can be visited in any order (W-F5).
3. **`station`, the page `told-4` at the first station visited.** The page to try, in words that fit every gauge: take the lamp from the tray and hold it to the gauge (W-F6), with "Show me". At each station the person says one sentence about what the gauge is for, in a bubble (W-F7, four of them).
4. **`gauged`.** When a lamp rests in a gauge, Florence states what the gauge shows, as a measurement (W-F8, four patterns, one for each gauge). The carried lamp can be swapped for any of the other seven from the carrying tray. When any gauge has been used on two different lamps, `fix.pattern` is made.
5. **`change`.** At any station the child may move its control. It answers under the hand, and the station shows the new setting in its own way. If another control is away from where it stood, that one clicks back and Florence states it (W-F12).
6. **`one-lamp`.** With a control moved, the station makes one lamp, lamp 1 of the new batch, and it comes to the try-out bench in a small picture on the swing screen, lit. The tray shows [run a batch of eight] and [call it mended], neither with the turning outline. Florence states only that one lamp has been made and that it is good, or, after a change at the Design Desk, that its lens did not hold (W-F13, two cases).
7. **`batch`.** [run a batch of eight] returns to the line view, and eight lamps are made and tried out, one after another, along the line. The swing screen shows the batch as a row of eight under the faulty batch's row, with the count of lifted lenses out of 8 as a figure and its words (W-F14), and whatever else went wrong drawn on the lamps. Two result lines follow, each a short name of a check with its count and then its mark (W-F15): lifted lenses in this batch, and new faults in this batch. Florence states what changed and what did not, with counts (W-F16, eight cases, one for each row of the table that is not "none"). When batches after two different changes are on the screen, `fix.test` is made.
8. **`called`** (only if the child presses [call it mended] without a batch). The line runs on. If the change was the jig to the middle, the next step is `mended`, but `fix.verify` is not made, and Marit asks for the batch anyway, in a bubble (W-F17), and it is run. Otherwise, 6 seconds later, Hana walks in with three more lamps with lifted lenses and puts them on the trolley, in a bubble (W-F18); nobody is cross; the child is back at `take`.
9. **`mended`.** A batch with no lifted lens and no new fault: the eight light in a row, Teo hangs a tag on Twist's jig, and `fix.verify` is made as the eighth lamp passes the try-out. Florence states the two batches side by side (W-F19). The tray shows [a harder case] (W-F20), still, and the story button [back to work] (W-F21).
10. **`again`.** [a harder case] plays the second case from step 2. The first case's two rows stay pinned on the swing screen.

## Which press is the next one

While pages show, "Next". At `take`, the four lifted lamps carry rings and none has the outline. In the line view after `take`, no station's plate has the outline, because which station to visit and which to change is the child's decision. At `one-lamp`, neither button has the outline. At `mended`, [back to work].

## Discoveries (each once only)

- `fix.pattern`: step 4. `at` is the gauge.
- `fix.test`: step 7. `at` is the swing screen.
- `fix.verify`: step 9. `at` is Twist's jig, or in the second case the station mended.

## What each choice changes

The mended station carries its tag for the rest of the game, with the two batches on it. The Learning Shelf gains the traced lamp with the ring gauge beside it, and a tag (W-SH7). If the child went on without a clean batch, the shelf's tag says so plainly (W-SH8), Factory Rush begins with the jig still out, and its model gives two more lifted lenses in the shift.

## The record

`fix: { first, shown, visited, changes, mended }`, where `first` and `shown` are `{ station, setting, lifted, others }` for the first and the newest verification batch, `visited` lists the stations whose gauges were used and on how many lamps, and `changes` lists every batch run. Ready-made: gauges used at Iris, Twist and Stacker, the ring gauge on two lamps; a first change of hotter at Stacker with 4 lifted and 6 whiskered; then the jig to the middle with 0 lifted; `mended` true.

## The counts expected

`moveOn` 5, `decisions` at least 5, `nexts` 4, `firstAction` within 30 seconds of `take`, `longestWait` 12 seconds apart from a batch.

## The sample path for `play.mjs`

The pages; lamp 3; Iris, the film run back; Stacker, the shell in the block, then hotter, one lamp, a batch, whiskers; Twist, "the ring gauge" on lamp 3 and then on lamp 1; the jig one notch, a batch, 2 lifted; the jig to the middle, a batch, 0 lifted; [back to work]. `--careless` goes straight to Iris, sets the dial to 1, presses [call it mended], meets Hana with three more lamps, and then widens the seat at the Design Desk and runs a batch.

## Names for `?at=`

`told-1` to `told-4`, `line`, `take`, `at-iris`, `at-twist`, `at-stacker`, `at-desk`, `gauge-ring`, `gauge-ring-good`, `gauge-block`, `gauge-overlay`, `gauge-film`, `change-jig`, `change-heat`, `put-back`, `one-lamp`, `batch-run`, `batch-whiskers`, `batch-two`, `batch-clean`, `called`, `mended`, `again`.

## Finished when (each with a picture at both sizes)

1. The line view shows all four stations, each in its pool of light, with rain shadows on the floor, and every plate named.
2. In each station view the gauge is in the middle, the person is at their size, and the carried lamp is in its tray.
3. The ring gauge on lamp 3 and on lamp 1 shows the same 2 millimetres, and the figure can be read on the gauge itself.
4. The shell sits flush in the gauge block.
5. Moving a second control puts the first back, in two pictures.
6. A batch made too hot shows whiskers on six lamps on the belt, not on a card.
7. The two rows of eight stand together before any mark.
8. No station's plate and no control has the turning outline.
9. `mouse.mjs` carries a lamp to two stations, slides the ring gauge by dragging, and moves the jig.
10. The model's results come out.

## The three things most likely to go wrong

1. Four stations each with a gauge and a control is a lot to learn in 7 minutes. Each gauge is used in the same way, lamp to gauge, and "Show me" is offered at the first station only. If a child changes nothing for 90 seconds, Marit asks, in a bubble, which gauge showed something that was not as it should be (W-F22); that is a question and not an answer.
2. The press ring must be invisible to the eye and plain under the gauge. The builder shows both in one picture.
3. The glides along the line must not make a child lose their place. Each station keeps its warm lamp and its own person, and the plate of the station being visited stays lit in the line view.
