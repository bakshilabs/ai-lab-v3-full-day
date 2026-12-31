# Level 6: the Dusk Order (the final challenge)

Read `../../DIRECTION.md` and `../../BUILDER-RULES.md` first. Words are referred to by their numbers in `../../WORDS-NEEDED.md` (W-K1 and so on) and come from the writer. Names in square brackets are working names of buttons. About 7 minutes. The eighth port of the game's block. "The Dusk Order" is the director's working name for the record's final challenge (W-N6).

## What this level is for

The Oak Lane Wheelers, a cycling club of six children and their coach, want six Glowbugs to ride home with tonight, with a clip that nobody has printed before: the Double Ring, which fits a handlebar and a helmet. The child takes this one order through the whole line. Each thing the child learnt is needed once, in a condition the child has not met: a new station to fit safely into the cell, a new shape to print, a batch that the camera passes, a fault to trace and a repair to prove. At the end six children ride out of the door with their lamps lit.

The record: "Complete a mixed production order with a safe workcell, a printed component that passes inspection and a verified repair when a defect appears. The child must demonstrate that machine vision is an aid to quality control, not proof that every product is perfect." The order is mixed: the six lamps are in six colours with six emblems, each rider's own.

Factory Rush and this level are kept as two levels, as the directors' brief for the Mars games allowed and for the same reason: the record lists a fifth mini-game and a final challenge. Factory Rush is run from above against a clock, by the line's controls. This level is walked through at the height of the people, one order, in four acts, with no ledger.

## Place, camera, time and light

- **17:15 to 18:00, blue dusk.** The roof glass is deep blue, the hall is lit by its own warm lamps, and through the round window of the door the yard is dark blue with the eaves lamps on. The shift clock on the order board shows figures and runs through the level: 45 minutes of the model in the level's own time, pausing only at the held places and for "Pause". The riders are wanted on the road by 18:00, and the clock can pass it; if it does, the order is late and that is recorded.
- **The riders** wait on the bench by the door from the first moment, six children with helmets and their coach, seen through the hall in every act, swinging their legs. In the first picture they are large: the camera starts at the door with the riders from the knees up, at least 240 pixels tall, and Marit beside them.
- **Each act has its own camera**, and the camera glides between them along the line without a cut: act 1 as in Workcell Designer, act 2 as in Print It Layer by Layer, act 3 as in Quality Vision, act 4 as the station views of Fix the Line. The ending is at the door.

## The acts, in `works/order-model.js`

### Act 1: a safe cell

The order needs a packing table at the pad, where Teo boxes each lamp with its rider's name tag. The table is one more piece, 1 square, and Teo now also walks to it. It arrives on the square nearest the camera's left, A4.

- The child's kept cell is on the pad. If the kept cell had a stop, it has it still.
- The child moves the packing table, and any other piece, as in Workcell Designer, with the floor drawn live. [run three lamps] plays a short run of 15 seconds.
- **The way on shows only after a run with no stop.** A safe cell is not something to trade, and Florence states the count of stops each time. After three runs with a stop, the drawn pointer shows one move that removes a crossing.
- Results that must come out: with the ready-made cell, the table on A4 gives at least 1 stop; there are at least three squares for the table that give none.

### Act 2: a clip nobody has printed

The Double Ring is two hoops joined by a thin bar, 2 millimetres thick. It weighs 22 grams.

| Pose | Support it needs | The thin bar |
|---|---|---|
| Flat | Full | Lies down |
| Side | Light | Lies down |
| End | None | Stands upright |

- Everything else is as in Print It Layer by Layer: the cut, the spools, the supports, the thickening, the clip test. As the desk stands: flat, no support, recycled.
- One clip must pass the clip test before the act can end. Every failed print goes to Gobble and takes 4 minutes of the clock on this evening's faster setting; a passed print takes 4 minutes too.
- Results that must come out: on its end with no support, recycled, thickened, it passes with nothing thrown away; on its end, not thickened, it snaps; on its side with light support it passes and throws away 4 grams; flat with none it collapses.

### Act 3: the camera passes all six

Six lamps are assembled, a short film of the cell at work, and ride under Iris.

- Iris has never been shown a Double Ring. She passes all six. Her sureness is 90 per cent or more on five, and 58 per cent on lamp 4, where the new clip's shadow lies across the lens seat.
- Lamp 4's lens is lifted on one side. Under the glass with a tilt it is plain. It cannot be seen on the belt.
- **If the child's rule card has the switch on**, lamp 4 goes to Hana by itself, because Iris was unsure; Hana tilts it, finds it, and hands it to the child's look table. The child's own earlier decision has done its work, and Florence states exactly that.
- **If the switch is off**, the six lamps stand on the rack, each with Iris's teal dot and her sureness beside it, and the tray shows two buttons, neither with the turning outline: [check some by hand] and [send them out].
  - [check some by hand]: the child brings any lamps to the look table, as many as they like, with the glass and the tilt and the stamps. Each close look takes 1 minute of the clock.
  - [send them out]: Teo boxes them and carries the box to the door, where every order has its try-out before it leaves. Lamp 4 does not light. Nobody is given a faulty lamp. It costs 6 minutes of the clock, and the record keeps that the fault was found at the door and not at the table.
- A child who checks by hand and stamps lamp 4 as fine sends it to the same try-out at the door, with the same result.
- Results that must come out: Iris passes six of six at every setting of her dial; lamp 4 is caught by the switch, by a hand check with a tilt, or at the door, and never reaches a rider.

### Act 4: find it, change one thing, prove it

Lamp 4 goes into the carrying tray. Two stations can be the source, and their plates are the only ones offered: Stacker and Twist.

- At Stacker, the gauge block has a new slot for the Double Ring's shell. Every shell drops in flush.
- At Twist, the ring gauge shows the press ring in the middle. But the jig has a second gauge tonight, a depth pin: slid down beside the lamp, it shows that the Double Ring lifts the lamp 1 millimetre in the jig, so Twist's press stops 1 millimetre short. It shows the same on every one of the six.
- Twist's one control tonight is the press's depth, 3 notches: as set, 1 millimetre deeper, 2 millimetres deeper. Stacker's is the heat, as before.
- A verification batch is four lamps, in 8 seconds, 2 minutes of the clock.

| The change | Lifted lenses in the batch of 4 | What else is seen |
|---|---|---|
| None | 2 | Nothing |
| The press 1 mm deeper | 0 | Nothing |
| The press 2 mm deeper | 0 | Every lens is cracked across |
| Stacker hotter or cooler | 2 | Whiskers, or cracked shells, as in Fix the Line |

- [call it mended] is offered beside [run a batch of four], as before, with no outline on either. Called without a batch after the right change, Marit asks for the batch and it is run. Called after any other change, the next lamp's lens lifts in Teo's hands at the packing table, and the child is back at the stations.
- The act ends with a batch of four with no lifted lens and no new fault. Those four, with the two best of the first six, are the order.

### The four gauges

The order board's four gauges run through the level and stand together at the end, as in Factory Rush: lamps that came back (always 0 in this level, and it says so), grams thrown away, times Twist stopped, and whether the order left by 18:00.

## Raising the level

- **Visual.** This is the game's best light. The hall glows warm inside a blue evening; every machine's own lights show; the floor holds long warm reflections; the riders' helmets catch the lamps. Six unlit Glowbugs wait in a row on the try-out bench through acts 2 to 4, and the row fills.
- **Interactive.** Each act uses the hand's action of the level it came from, at full strength and once: the heavy piece on air, the tip and the cut, the glass and the tilt, the lamp to the gauge and the control turned. No act is a choice from cards.
- **Effects, and the largest of the game.** When the order is passed, the hall lamps dim over 2 seconds; the six Glowbugs on the bench `wave()` alight one after another, each in its rider's colour, and their six colours play over the brick, the floor and the faces; the riders stand up; Teo clips a lamp to each helmet; the roller door rises on the blue yard; and the riders go out one by one, each a moving point of coloured light that draws a soft line across the wet cobbles and away down the street. The round sign over the door lights in the child's own colour. The camera follows the last rider to the door and stops there, looking out.
- **The moment to remember:** the lamps lighting in a wave and the six lights riding away.
- **Sound.** The hall at evening, quieter, with the street beyond the door; every act's own sounds from its own level; the six try-out tones as a rising scale held as a chord; the roller door; freewheels, tyres on cobbles, a bell and children's wordless happy voices. The day's theme is played by the full band, held back through the four acts, silent for the door, and at full for the riders.

## The arrangement in the picture of 1280 by 524

Each act uses the arrangement of the level it came from, with two additions that are in every act: the shift clock in figures at the top right, 1100 to 1250 across and 20 to 70 down, on the picture, and the riders in sight. In act 1 the riders are seen beyond the pad at the top right; in act 2 through the hall at the right; in act 3 behind Hana; in act 4 from each station, small, with one of them always looking the child's way. Where the swing screen is in, the clock moves onto its top edge.

## Step by step

1. **`riders`, the pages `told-1` and `told-2`.** At the door. `told-1`: the coach's bubble: six lamps, to ride home with tonight, and can they fit a handlebar and a helmet (W-K1). `told-2`: Marit's bubble: nobody has printed that clip, and the order goes through the whole line (W-K2). Florence states the time now and the time wanted (W-K3). The last page's button is [take the order] (W-K4).
2. **`act-1`.** The camera glides to the pad. Florence says that the order needs a packing table at the pad (W-K5). The child places it, runs three lamps, and repeats until a run has no stop. Florence states the count of stops after each run (W-K6, two cases). [to the printer] (W-K7).
3. **`act-2`.** The camera glides to Stacker's bay. Florence says that this is the Double Ring and that the desk stands as it was left (W-K8). The child turns, cuts, sets and prints until one passes. Florence states each result (the sentences of W-P19 are used again). [to the camera] (W-K9).
4. **`act-3`.** The camera glides to the belt. The six ride under Iris. Florence states that Iris passed six of six and gives her sureness on lamp 4 as Iris's figure (W-K10). Then, by the switch: Hana brings lamp 4 (W-K11, Florence's statement that the child's own setting sent it to her), or the two buttons show, with Florence's sentence that says only what has and has not been checked (W-K12). The outcomes are stated as they happen: found at the table (W-K13), or found at the door (W-K14).
5. **`act-4`.** Lamp 4 is in the carrying tray. Florence says that two stations touch the lens and its seat tonight (W-K15). The child visits, gauges, changes one thing and runs a batch of four. Hana's bubble at the depth pin says what it is for (W-K16). Florence states what each gauge shows (W-K17, a pattern for the depth pin; the block's and the ring gauge's are those of W-F8) and each batch's result (W-K18, four cases). [light them up] (W-K19) shows when a batch is clean.
6. **`lit`.** The largest effect. No words in the band but Florence's one sentence, which is there from the first moment of the effect (W-K20).
7. **`out`.** The door rises. The riders go. The coach's lamp is the child's own colour and emblem. As the last rider passes the door, the core result is recorded: the level sends `{ futureFactory: 'end', part: 6 }` and the joined game calls `mission('factory').complete(D)`.
8. **`board`, held.** The camera stays at the door. The swing screen swings in with the four gauges, the same size, and four result lines, each a short name of a check with its count and then its mark (W-K21): a safe cell, the clip, the lamp the camera passed, and the repair. Florence states what the child did at act 3, in one of three cases (W-K22): the child's setting sent the lamp to Hana; the child checked by hand and found it; the try-out at the door found it. None of the three is told off. "Next".
9. **`after`.** The tray shows [take the order again] (W-K23), still, and the story button [go on] (W-K24).

## Which press is the next one

While pages show, "Next". In each act, the outline is where it was in the level the act came from, and never on a decision. In act 3 neither of the two buttons has it. At `lit` and `out`, nothing. At `after`, [go on].

## Discoveries

None. The ledger belongs to the five mini-games.

## What each choice changes

The Learning Shelf gains a photograph of the riders at the door, and its tag says how lamp 4 was found (W-SH10, three cases). The map of the Works shows the door open on the evening. The record keeps whether the order left by 18:00.

## The record

`order: { first, shown, table, clip, act3, repair, leftAt }`, where `act3` is one of switch, hand or door, `clip` is the recipe that passed with its grams thrown, `repair` lists the batches, and `leftAt` is the clock's time as the last rider left. Ready-made: the table on B1; the clip on its end, thickened, second try; `act3` hand; the press 1 millimetre deeper at the first batch; left at 17:52.

## The counts expected

`moveOn` 6, `decisions` at least 6, `nexts` 3, `firstAction` within 30 seconds of `act-1`, `longestWait` 12 seconds apart from a print, a run, a batch and the ending, which is 25 seconds.

## The sample path for `play.mjs`

The pages; the table to B1; a run with no stop; the Double Ring flat with none, collapsed; on its end, thickened, passed; the belt; [check some by hand]; lamp 2, fine; lamp 4, tilted, a fault; Stacker's block; Twist's ring gauge; the depth pin on lamp 4 and on lamp 1; the press 1 millimetre deeper; a batch of four, clean; [light them up]; the riders; the board; [go on]. Three more paths: `--switch` begins with the switch on; `--door` presses [send them out]; `--careless` keeps a table that causes a stop until the pointer shows a move, prints three failures, sends them out, changes Stacker's heat and calls it mended.

## Names for `?at=`

`riders`, `told-1`, `told-2`, `act-1`, `act-1-run`, `act-2`, `act-2-cut`, `act-2-print`, `act-3`, `act-3-rack`, `act-3-hana`, `act-3-table`, `act-3-door`, `act-4`, `act-4-pin`, `act-4-batch`, `act-4-cracked`, `lit`, `lit-wave-3`, `out`, `out-last`, `board`, `after`.

## Finished when (each with a picture at both sizes)

1. The riders are at their size at `riders`, with seven faces that can be read, and are in sight in every act.
2. The shift clock shows figures, runs, and never lies over a pressable thing.
3. The Double Ring can be told from the Ring at a glance on the desk, in layers and when printed.
4. At `act-3-rack` Iris's 58 per cent on lamp 4 can be read and carries her name, and neither button has the turning outline.
5. All three ways of finding lamp 4 are pictured, and in none does a rider hold a faulty lamp.
6. The depth pin shows 1 millimetre on two different lamps.
7. Five pictures of the ending: the hall dimmed, the wave at its third lamp, all six lit with their colours on the brick, the door half up, and the last light going down the street.
8. The last picture of `out` is taken at both sizes before the level is built, with the door in the middle and nothing cut by a corner.
9. The board's four gauges are the same size and stand before any mark.
10. `mouse.mjs` plays every act with the real mouse.
11. The model's results come out.

## The three things most likely to go wrong

1. Seven minutes for four acts is tight. Each act opens with everything already in place, no act has more than one instruction page, and the prints and batches are short this evening.
2. The ending is long for a child who wants to click. A click during it does nothing but make the nearest rider wave, and "Next" comes only at the board.
3. The six coloured lights on the brick may turn muddy. Each lamp lights its own patch, and no patch is yellow.
