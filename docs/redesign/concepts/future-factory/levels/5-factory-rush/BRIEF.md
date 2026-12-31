# Level 5: Factory Rush

Read `../../DIRECTION.md` and `../../BUILDER-RULES.md` first. Words are referred to by their numbers in `../../WORDS-NEEDED.md` (W-R1 and so on) and come from the writer. Names in square brackets are working names of buttons. About 7 minutes. The seventh port of the game's block.

## What this level is for

From 15:00 to 17:00 on the shift clock the Works has to send out three orders, ten lamps, of different clips and colours. A fourth order arrives part-way, and then the plastic runs short. The child does not make the lamps: the line the child built does that. The child runs the line: the order in which things are made, how each part is printed, how the lamps are checked, and how hard the cell is pushed. The child finds out that the fastest line throws plastic away or lets a faulty lamp through, that the most careful line is late, and that a good shift is judged on four things together and not on one.

The record: "Run a mixed order for several customised products. Balance production time, material use, quality checks and worker/robot hand-offs. New orders or a material shortage arrive during the simulation." "The final dashboard shows quality, waste, safe operation and delivery together rather than one headline score."

## Place, camera, time and light

- **The mezzanine rail, 15:00 to 17:00.** The camera stands at the rail at the middle of the hall, looking down and along the whole line at about 30 degrees, so that Stacker, the pad, the belt, the try-out bench and the door are all in the picture from left to right. This is one of the game's three high views, and it keeps people large: **Marit** stands at the rail in the left foreground, from the waist up, at least 300 pixels tall, with the order board beside her.
- **The ticket rail** is a real steel rail that runs across the upper part of the picture in front of the order board, with order tickets hanging from it on clips. The ticket furthest left is being made; the others wait in order.
- **The light changes while the child plays.** At 15:00 the last rain runs off the glass and the light is grey. By 15:40 a low copper sun comes through the west gable and long shadows stretch across the floor from left to right. By 16:40 the sun has gone and the hall lamps come on one by one.
- The camera does not move during a shift. Between shifts it does not move either.
- A porthole, a round window 200 pixels across at the lower left above Marit's hands, shows close up whatever is happening that matters: the lamp on Stacker's bed, the lamp under Iris, a stop at the pad. The people in it are large.

## The shift, in `works/rush-model.js`

**The clock.** The shift is 120 minutes of the model, shown in 150 seconds of real time, and in 75 on a repeat. The shift clock on the order board shows figures and does not wait for the child. "Pause" stops everything.

**The orders.**

| Ticket | Customer | Lamps | Clip and colour | Arrives | Wanted by |
|---|---|---|---|---|---|
| A | The dog walkers | 3 | Hook, pink | 15:00 | 17:00 |
| B | The night bakers | 3 | Ring, white | 15:00 | 17:00 |
| C | The allotment club | 2 | Peg, leaf green | 15:00 | 17:00 |
| D | The school crossing patrol | 2 | Hook, pink | 15:40 | 16:20, for the walk home |

**Making a lamp.** Stacker prints the clip: 6 minutes, plus 2 for light support or 4 for full. The cell assembles it: 3 minutes with a cell that never stops, and with the child's own cell, the time its own measures give. The check takes the time the check setting gives. A lamp is boxed when its whole order is done.

**A change-over.** When Stacker changes from one clip to another it takes 3 minutes to set up. When it changes colour it takes 2 minutes and throws away 5 grams of plastic to clear the old colour. A ticket moved to the front waits for the lamp on the bed to finish.

**The four things the child can set, each a real control in the picture.**

1. **The order of the tickets**, by sliding them along the rail.
2. **Each clip's recipe**, on a small card clipped to its ticket: the child's own recipe from Print It Layer by Layer for the clip the child made, and for the other two clips the recipe "as the desk left it made safe", which is full support in the flat pose. A click on the card turns it over to the lean recipe for that clip, which is the first passing case of that level's results with nothing thrown away, and back.
3. **The check**, a lever with three places at Iris: no check; Iris alone; Iris, with Hana for the lamps Iris is unsure of. It starts on Iris alone. If the child's own rule card from Quality Vision has the switch on, the lever starts in the third place.
4. **The cell's pace**, a lever with two places at the pad: steady, and fast. At fast, Twist works a minute quicker on each lamp, lamps pile up at the bench, Teo steps over the stripe to clear them, and Twist stops: one stop for every third lamp, each costing 2 minutes.

**The faults in the shift.** The fourth and the ninth lamp made, whichever they are, have a fault: the fourth a lifted lens and the ninth a hairline edge. With no check, both go out, and each comes back to the door 10 minutes later with its customer. With Iris alone, the lifted lens is caught, the hairline goes out and comes back, and Iris flags one good lamp, the sixth, which is thrown to Gobble and made again. With Iris and Hana, both are caught, the sixth lamp is passed by Hana, and each of 4 lamps takes 1 and a half minutes more.

**The plastic.** The recycled spool holds 150 grams at 15:00. At 16:00 the door's bell rings: the second spool is not coming today. When the spool is empty, Stacker stops and waits. The child has three answers, each a real thing to click: **Gobble**, which makes new recycled plastic from the scrap in its hopper, 8 grams for every 10 of scrap, in 6 minutes; **the spare spool of tough plastic**, 60 grams, at once, whose scrap cannot be used again; and the recipe cards, because lean recipes need less. The scrap in the hopper at 15:00 is the child's own from Print It Layer by Layer, and scrap made during the shift joins it.

**The four gauges** on the order board, always together, each a gauge of the shared shell with its words: lamps that came back, out of the lamps sent; grams thrown away; times Twist stopped; and orders out on time, out of 4.

**Results that must come out** (`model-check.mjs`), with the ready-made cell and 28 grams of scrap:

1. The fastest line (no check, fast pace, the made-safe recipes, tickets in the order A, B, C with D last, the tough spool at the shortage): every lamp is made by 17:00; 2 lamps come back; Twist stops at least 3 times; at least 60 grams are thrown away; D is late.
2. The most careful line the child can set without thinking about order (Iris and Hana, steady, the made-safe recipes, tickets A, B, C with D last, Gobble at the shortage): no lamp comes back and Twist never stops; D is late, and C is not finished by 17:00.
3. At least one line gives all four orders on time, no lamp back, no stop and at most 12 grams thrown away: lean recipes, D slid in behind A while the pink is still loaded, Iris and Hana, steady, and Gobble at the shortage.
4. With no answer to the shortage, the spool is empty before the last two lamps are printed, whatever else is set.
5. Sliding D to the front the moment it arrives, while a white Ring is on the bed, costs two more change-overs and 10 grams more than sliding it in behind A.

No number in this table has been run. The builder tunes minutes and grams by the smallest amounts that make all five come out, and writes each change down.

## Raising the level

- **Visual.** The whole Works is seen at work at once for the first time, and the light moves across it as the clock runs: grey, then copper with long shadows, then the hall lamps. The floor reflects every lamp. Before the shift starts, the line is already idling, tickets sway on the rail, and Marit drums her fingers on the rail.
- **Interactive: the child runs a live line by its real controls.** A ticket is picked up from the rail by a click or a drag; it hangs from the pointer and swings; the other tickets slide apart to make a gap where it would go, and close up when it is let go. The levers at Iris and at the pad are thrown by a click on the place wanted, and move with a clunk. A recipe card turns over on its clip. Gobble and the spare spool are clicked where they stand.
- **Continuous response.** Within a second of any change, the line below changes what it is doing: Stacker's next print is the new ticket's clip, the belt's lamps take the new path, Hana steps to or from her table. While a ticket is in the air, small ghost marks on the shift clock's edge show when each order would be finished with the ticket in that gap.
- **Effects.** Each order's lamps `wave()` alight on the try-out bench when the order is done, and the boxed order slides to the dispatch shelf with its label; the purge at a change of colour is a small tangle of two colours dropping into Gobble; `stopPulse()` at the pad, small from here and large in the porthole; a lamp that comes back is carried in at the door by its customer, in the porthole, unlit; the spool running out, the free spin, Stacker's white strip; Gobble's `flakes()` swirling and a new small spool rising from its side.
- **The moment to remember:** the spool runs out in the middle of a print, everything waits, the child clicks Gobble, and the morning's own drooped hook, ground to flakes, comes out as the plastic that finishes the order.
- **Sound.** The full hall: Stacker, the cell, the belt, each fuller or quieter as the child sets it; the ticket's slide and click; the levers; the door's bell and the ticket printing for the new order; the spool's free whirr and the two seconds of silence; Gobble eating; the box, tape and label of an order going out; the last five minutes' ticks. The rising-stakes music plays, with a brass stab for each order out and a lift in tempo at 16:00 and 16:45.

## The arrangement in the picture of 1280 by 524

- Marit is at 0 to 200 across and 180 to 524 down, with the porthole at 30 to 230 across and 300 to 500 down in front of her hands. If the two cannot both be clear, the porthole wins and Marit moves up the rail; the first builder proves this with the sample picture.
- The order board is at 240 to 620 across and 100 to 200 down: the shift clock in figures 40 pixels high, and the four gauges in a row.
- The ticket rail runs from 240 to 940 across at 215 down. A ticket is 110 pixels wide and 120 high and hangs from 225 to 345 down; it shows the customer's small picture, a lamp in the order's colour with its clip, the number of lamps as that many small lamps, and the time wanted as figures. Its recipe card is clipped to its lower edge. Tickets are yellow-edged, because they can be picked up; done tickets turn pale and flat and move to the right end.
- The line lies below from 240 to 1250 across and 350 to 510 down: Stacker with the spool and the spare spool, Gobble, the pad with its pace lever, Iris with her lever, the try-out bench, the dispatch shelves and the door.
- The swing screen is away during a shift. It swings in at the end with the result. The top strip is clear.
- The tray in Florence's band holds, from the left: "Pause", [start the shift] (W-R6) and the story button at the right end.

## Step by step

1. **The pages `told-1` to `told-3`.** `told-1`: Marit's bubble: three orders, ten lamps, two hours (W-R1). `told-2`: Florence says that the line makes the lamps now, and that the child runs the line, and names the four gauges that the shift will be judged on together (W-R2), with the teal ring on the gauges. `told-3`: the page to try: slide a ticket along the rail (W-R3), with "Show me". When the child has slid a ticket, the last page's button is [start the shift].
2. **`look`.** Before the shift or during it, a click on a ticket's face opens it large on the swing screen for as long as the pointer rests on it (W-R4, the labels of a ticket), and a click on the spool or on Gobble's gauge writes its grams beside it (W-R5). Both, before the first lamp is finished, make `rush.look`.
3. **`shift`.** The clock runs from 15:00. Florence's sentence is live and states what is being made and what is next (W-R7, a pattern).
4. **`new-order`, at 15:40.** The door's bell. The crossing patrol's ticket prints and drops onto the right end of the rail. Florence states what it is and when it is wanted (W-R8). Nothing pauses. The ticket has the teal dashed ring for 5 seconds.
5. **`short`, at 16:00.** The bell again. Marit's bubble: the second spool is not coming (W-R9). Florence states how many grams are on the spool and how many grams the lamps still to print need, with the recipes as they stand (W-R10, a pattern with two numbers). Gobble and the spare spool gain yellow rings.
6. **`empty`** (if the spool empties). Stacker waits, its strip white. Florence states that Stacker is waiting for plastic (W-R11). The clock runs on.
7. **`back`** (if a lamp comes back). The customer is in the porthole with the unlit lamp. Florence states which fault it had and where it was passed (W-R12, two cases).
8. **`end`, at 17:00, or when every order is out.** The line stops. Unfinished lamps stay where they are. The camera does not move. The swing screen swings in with the shift's strip: the tickets in the order they were made, with their change-overs marked, each order's finishing time against the time wanted, and the four gauges. Four result lines follow, each a short name of a check with its count and then its mark (W-R13): lamps that came back, grams thrown away, times Twist stopped, and orders out on time. No line is larger than another, and there is no total. Florence states the two results that stand furthest apart, with counts (W-R14, six cases). Marit says one thing she noticed, as a question (W-R15, four cases).
9. **`again`.** The tray shows [run the shift again] (W-R16) and the story button [end the shift] (W-R17). On a new shift every control stands where the child left it, the first shift's strip stays pinned small on the swing screen, and the new one stands under it. When a second shift with a different order or setting has ended, `rush.test` is made. When the ledger's conditions are met, `rush.revise` is made.

## Which press is the next one

While pages show, "Next". Before the shift, [start the shift]. During the shift, nothing: every control is the child's decision. At `end`, nothing for 3 seconds; then [end the shift] if every order was on time with no lamp back and no stop, and otherwise [run the shift again].

## Discoveries (each once only)

- `rush.look`: step 2. `at` is the ticket.
- `rush.test`: step 9. `at` is the swing screen.
- `rush.revise`: step 8 of the later shift, by the ledger's conditions. `at` is the order board.

## What each choice changes

The dispatch shelves hold the boxed orders with their labels, and an order that was late carries a small "late" label. The order board keeps the four gauges. The Learning Shelf gains the two shift strips, the first and the kept, with a tag (W-SH9).

## The record

`rush: { first, shown, sequence, recipes, check, pace, shortage }`, where `first` and `shown` are `{ back, thrown, stops, onTime, finishedAt }`. Ready-made: a first shift as result 2; a kept shift as result 3.

## The counts expected

`moveOn` 4, `decisions` at least 5, `nexts` 3, `firstAction` within 30 seconds of the last page, `longestWait` 12 seconds apart from the shift itself, in which the child always has something to set.

## The sample path for `play.mjs`

The pages; a ticket slid; ticket B opened; the spool clicked; [start the shift] with everything as it stands; D left last; Gobble at the shortage; the end, as result 2; [run the shift again]; the recipe cards turned to lean; D slid in behind A at 15:40; Iris and Hana; Gobble; the end, as result 3; [end the shift]. `--careless` sets no check and fast, never touches a ticket, answers nothing at the shortage, and ends the shift with lamps unmade.

## Names for `?at=`

`told-1` to `told-3`, `rail`, `ticket-held`, `ticket-open`, `look-spool`, `shift-1500`, `shift-1540`, `new-order`, `copper`, `short`, `gobble`, `tough`, `empty`, `stop`, `back`, `lamps-on`, `end`, `end-two`, `again`.

## Finished when (each with a picture at both sizes)

1. The whole line, the ticket rail, the order board and Marit are in one picture, and nothing covers a ticket, a lever, Gobble or a spool.
2. Three pictures of one shift at 15:00, 15:50 and 16:50 show the light change.
3. A ticket in the air shows the gap opening and the ghost marks on the clock.
4. Every figure on the order board says what it counts, and the four gauges are the same size.
5. The porthole shows a stop, a lamp coming back and the empty spool, each with people at least 150 pixels tall.
6. The result's strip stands before any mark, and a second shift's stands under the first.
7. The clock runs on its own clock: 120 minutes in 150 seconds within 2 seconds, measured.
8. `mouse.mjs` slides two tickets by dragging and one by click and click, throws both levers and clicks Gobble during a running shift.
9. The model's results come out.

## The three things most likely to go wrong

1. The level could turn into watching. The two events are placed so that the child has a decision at the start, at 15:40 and at 16:00, and the ghost marks reward moving a ticket at any time.
2. Too much is small in the wide view. The porthole is the answer, and every control is at least 56 pixels across.
3. A child of 8 may not connect a change of colour with thrown plastic. The purge is shown each time in the porthole, and the grams gauge steps up as it drops.
