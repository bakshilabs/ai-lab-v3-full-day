# Level 3: Quality Vision

Read `../../DIRECTION.md` and `../../BUILDER-RULES.md` first. Words are referred to by their numbers in `../../WORDS-NEEDED.md` (W-V1 and so on) and come from the writer. Names in square brackets are working names of buttons. About 7 minutes. The fifth port of the game's block.

## What this level is for

Twelve finished lamps ride past Iris, the inspection camera. She flags some and passes the rest, very fast. The child looks closely at what she flagged, with a magnifying glass and by tilting the lamp to the light, compares it with the master lamp, and stamps it. Then every lamp is tried out, and the truth shows: Iris flagged lamps that were fine, and she passed lamps that were not. The child then sets how Iris works, and how she shares the work with Hana, and a second batch shows what changed. The child finds out that a camera that checks must itself be checked, that it makes two different kinds of mistake which pull against each other, and that the lamps it is unsure of belong to a person.

The record: "Run products past an AI inspection camera. The model highlights scratches, missing clips, uneven edges and acceptable variations. The child zooms into highlighted regions and labels a small set of review examples." "The vision system can miss a defect or flag a harmless mark."

**Who is mistaken.** Iris, and only Iris. Her model's sureness is shown as hers, as a percentage, with `sure({ name })` of the shared shell. Florence counts what has been checked and states it. Before the try-out she does not say which lamps are faulty, because nobody has tried them yet; she says how many have been looked at and what the looking found.

## Place, camera, time and light

- **Iris's belt at 13:00.** The belt runs from left to right across the middle of the picture under Iris's ring of white lamps, which is the brightest thing in the hall. Everything on the belt is crisp, and the hall behind is soft.
- The camera is at the height of the belt, 2.4 units from it, level. Iris hangs over the belt at the middle left. The paddle and the side lane lead towards the camera to **the look table**, which fills the lower right of the picture, with the master lamp under its glass dome at its back edge.
- **Hana** stands behind the look table at the right, from the waist up, at least 280 pixels tall, with her magnifier on its cord. **Teo** is at the try-out bench at the far right end of the belt, 150 pixels tall, soft, until the try-out.
- **For the close look** the camera glides in 1 and a half seconds to the look table, so that a lamp on the table is at least 420 pixels long, and glides back when the lamp is stamped. It does not move while the child holds the glass, the lamp or a stamp.

## The lamps, in `works/vision-model.js`

A lamp has a truth (good, or one fault) and may have one harmless mark. Marks have a length in millimetres as Iris measures them.

**Batch 1**, in the order they pass:

| Lamp | Truth | What is on it |
|---|---|---|
| 1 | Good | Nothing |
| 2 | Fault | A scratch on the lens, 5 mm |
| 3 | Good | A swirl in the recycled plastic, 4 mm |
| 4 | Good | A speck of dust, 1.5 mm |
| 5 | Fault | A missing clip, on a pale shell |
| 6 | Good | A glint of light on the lens, 3.5 mm |
| 7 | Fault | An uneven edge, a hairline of 2 mm |
| 8 | Good | A seam line, 2 mm |
| 9 | Fault | A missing clip, on a deep blue shell, where a dark gap cannot be seen against a dark shell |
| 10 | Good | A swirl, 7 mm |
| 11 | Fault | A scratch, 8 mm |
| 12 | Good | A speck, 1 mm |

**Iris's rule card** has two controls.

- **The dial** has three notches: flag any mark of 1 millimetre or longer, of 3 millimetres or longer, or of 6 millimetres or longer. It starts at 3.
- **The switch** is off or on: when it is on, every lamp of which Iris is between 40 and 70 per cent sure, whether she flagged it or passed it, goes to Hana.

**What Iris does.** She flags every mark at or over the dial's length, whether it is a fault or not. She always flags a missing clip on a pale shell, and she never sees one on a deep blue shell. Her sureness: 90 per cent or more on a scratch of 5 mm or longer, on a missing clip on a pale shell and on an unmarked pale lamp; 55 per cent on a glint; 60 per cent on a hairline; 80 per cent on a swirl, until swirls have been stamped as fine twice, after which she passes swirls at 90 per cent; 52 per cent on any deep blue shell, marked or not; 65 per cent when she flags a speck or a seam line, and 85 per cent when she passes one.

**Hana** is always right about a lamp she holds. She can review 4 lamps in a batch; any more wait at the end of the side lane and are counted as still waiting.

**Batch 2** is twelve new lamps with the same kinds of fault and mark in a different order, with one new harmless mark, a fleck of another colour, 3 mm, which Iris flags at 75 per cent, so that it comes to the child's look table, and with two deep blue shells of which one has a missing clip.

**The measures for a batch:** faults caught, faults missed, false alarms, and lamps still waiting for Hana.

**Results that must come out** (`model-check.mjs`), for batch 1 with no stamps by the child:

1. Dial at 3, switch off: Iris flags lamps 2, 3, 5, 6, 10 and 11. False alarms 3, faults missed 2 (lamps 7 and 9).
2. Dial at 1, switch off: false alarms 6, faults missed 1 (lamp 9).
3. Dial at 6, switch off: false alarms 1, faults missed 3.

And for batch 2:

4. Dial at 3, switch on, with both swirls of batch 1 stamped as fine: Hana reviews 4 lamps (the glint, the hairline and the two deep blue shells) with none waiting, no fault is missed, and the only lamp flagged for nothing is the fleck, which comes to the child.
5. Dial at 1, switch on: no fault is missed, and at least 3 lamps are still waiting for Hana.
6. Dial at 6, switch off: at least 3 faults are missed.
7. No setting of the dial alone, with the switch off, catches the missing clip on the deep blue shell.

## Raising the level

- **Visual.** The belt under the ring light is the sharpest, brightest thing the game has shown, with each lamp's plastic, seam and lens reading clearly and the hall falling away soft behind. The look table is a pool of warm lamp light with the master lamp shining under its dome. Before the child does anything, the belt creeps, Iris turns her lens from lamp to lamp, Hana polishes her magnifier, and reflections of the ring light slide over every lens on the belt.
- **Interactive: the glass, the tilt and the stamp.** On the look table the pointer carries a round magnifying glass 170 pixels across, with a rim and a handle, that bends and enlarges what is under it four times and throws a small bright spot of gathered light beside it. A drag on the lamp itself tilts it towards and away from the lamp light, up to 30 degrees each way, and it settles back slowly when let go. The three stamps stand in a rack at the front of the table; a stamp is picked up by a click, carried, and brought down on the lamp's card with weight.
- **Continuous response.** As the lamp tilts, a glint slides across the lens and off it, a scratch stays where it is and flashes along its length, a swirl stays and does not flash, and a missing clip shows as a gap whose shadow moves. The child can see the difference in the hand, which is exactly what Hana does and what Iris cannot do.
- **Effects.** `scan()` and `box()` for Iris's fan of light and her boxes, drawn corner by corner with her sureness counting up beside each; a teal dot on a passed lamp; the paddle's puff; `glass()` and `glint()` on the look table; at the try-out, each lamp lit or not lit, one after another, with a faulty one coming apart in Teo's hands (a lens dropping out, a shell opening where a clip is missing) and a wrongly binned good lamp shown glowing sadly in Gobble's chute before Teo rescues it.
- **The moment to remember:** the child tilts a lamp that Iris boxed as scratched at 55 per cent, and the "scratch" slides off the edge of the lens and is gone, because it was the reflection of the roof.
- **Sound.** The belt; Iris's sweep and shutter, with a double note for a flag and a low note for a pass; the paddle; the faint ring of the glass; the creak of the tilt and the ting of a glint; the stamp; the dial's clicks; at the try-out, the rising tone for each lamp that lights and the dead click for each that does not. The working music thins to its drum loop while the belt runs and during the try-out.

## The arrangement in the picture of 1280 by 524

- The belt runs from 0 to 1000 across at 150 to 230 down. Iris hangs at 360 to 520 across from the top to 150 down, with her own small screen at 530 to 640 across and 60 to 140 down, on which the sureness figures stand.
- The side lane comes forward from 640 across to the look table, which takes 560 to 1000 across and 300 to 524 down in the wide view. Hana is at 1010 to 1240 across and 120 to 524 down.
- The passed lamps collect on a rack beside Teo at 1010 to 1250 across and 150 to 220 down, behind Hana's shoulder; each can be clicked there.
- In the close look the lamp lies at 330 to 800 across and 150 to 380 down; the master lamp, when it is brought, lies beside it at 830 to 1240 across at the same height and size; the stamp rack is at 330 to 620 across and 420 to 500 down with three stamps on yellow bases 70 pixels across; [bring the master lamp] is a small still yellow button at 660 to 800 across and 430 down. The swing screen is away in the close look.
- Iris's rule card, when it is open, is on the swing screen: the dial as a real knob 120 pixels across with three notches and three small pictures of marks of three lengths, and the switch as a lever with a small picture of Hana.
- The tray in Florence's band holds, from the left: "Pause" (while the belt runs), [try them out] (W-V15), and the story button at the right end.

## Step by step

1. **The pages `told-1` to `told-3`.** `told-1`: Hana's bubble introduces Iris: she looks at every lamp and draws a box round anything she takes for a fault (W-V1). `told-2`: Florence says that the figure beside each box is how sure Iris's model is, that it is Iris's figure, and what three faults Iris looks for (W-V2), with the teal ring on Iris's screen. `told-3`: Hana says that the master lamp is the one known to be good, in a bubble (W-V3). The last page's button is [start the belt] (W-V4).
2. **`belt-1`.** The twelve lamps of batch 1 pass in 24 seconds. Flagged lamps are pushed to the side lane and queue towards the look table. Passed lamps go to the rack. Florence's sentence counts as it happens (W-V5, a pattern with two counts).
3. **`table`, the page `told-4`.** The first flagged lamp slides onto the look table and the camera glides in. The page to try: move the glass over the box, and drag the lamp to tilt it (W-V6), with "Show me". When the glass has rested a second inside a box, `vision.look` is made.
4. **`compare`.** [bring the master lamp] slides the master lamp out from under its dome to lie beside the lamp, turned the same way. The glass now shows the same place on both when it is over either. When it has passed over that place on both, `vision.compare` is made. Florence states only what is measured, the length of the mark in millimetres (W-V7, a pattern).
5. **`stamp`.** The child picks up a stamp and brings it down on the lamp's card: [a fault] (W-V8), [fine] (W-V9) or [for Hana] (W-V10). None has the turning outline. A lamp stamped as a fault goes to Gobble's chute and waits there, in sight. A lamp stamped as fine goes to the rack. A lamp stamped for Hana goes to her; she tilts it, and puts it in the chute or on the rack; she takes 6 seconds and will take 4 lamps. The next flagged lamp slides in. The child stamps all six.
6. **`spot`, held.** With the six stamped, the camera glides back. Florence says that Iris passed six lamps, that nobody has looked at those, and that any of them can be brought to the table (W-V11). "Next". A click on a lamp in the rack brings it to the look table for the same close look and a stamp. The child may bring up to three, or none. Nothing has the turning outline but [try them out].
7. **`try-1`.** [try them out] sends every lamp, from the rack and from the chute, along Teo's bench, in the order 1 to 12. He clips each on and switches it on. A good lamp lights with its tone. A faulty lamp does not, and shows its fault. A good lamp that was in the chute lights too, and Teo holds it up with raised eyebrows.
8. **`result-1`, held.** The swing screen swings in with the batch laid out as twelve small lamps in a row, each with three small marks under it: what Iris did, what the child or Hana did, and what the try-out found. Beside the row stand the four measures as figures with their words (W-V12), twice: for Iris alone, and for Iris with the people. Three result lines follow, each a short name of a check with its count and then its mark (W-V13): faults that got past everybody, good lamps sent to Gobble, and lamps Hana could not get to. Florence states the two counts that matter: how many good lamps Iris flagged and how many faulty lamps Iris passed (W-V14, a pattern with two counts). "Next".
9. **`rule`, the page `told-5`.** Iris's rule card opens on the swing screen. The page to try: turn the dial by dragging it or by clicking a notch, and throw the switch (W-V16), with "Show me". As the dial turns, the twelve small lamps of batch 1 on the screen re-mark themselves at once to show what Iris would have flagged at that notch. Hana says, in a bubble, how many lamps she can look at in a batch (W-V17).
10. **`belt-2`.** [start the belt] runs batch 2 with the card as the child set it. Lamps for Hana go to her; flagged lamps go to the look table, where the child stamps them as before, more quickly, with at most four to do; a fifth and later flagged lamp is stamped by Iris's own flag and goes to the chute.
11. **`try-2` and `result-2`.** As steps 7 and 8, with batch 2's row under batch 1's. Florence states what changed, with counts (W-V18, five cases). When the ledger's conditions are met, `vision.correct` is made.
12. **`again`.** The tray shows [another batch] (W-V19), which opens the rule card again and runs batch 2's lamps in a new fixed order, and the story button [keep these settings] (W-V20).

## Which press is the next one

While pages show, "Next". On the look table, nothing: the stamps are the child's decision. At `spot` and after, [try them out]. At `rule`, nothing until the child has moved a control or 10 seconds have passed; then [start the belt]. At `again`, [keep these settings] if batch 2 was better than batch 1, and otherwise nothing.

## Discoveries (each once only)

- `vision.look`: step 3. `at` is the box.
- `vision.compare`: step 4. `at` is the master lamp.
- `vision.correct`: step 11, by the ledger's conditions. `at` is Iris's rule card.

## What each choice changes

Iris's rule card stays as the child set it and is used in Factory Rush and the Dusk Order. The Learning Shelf gains one lamp that Iris flagged for nothing and one that she missed, each with a tag (W-SH5 and W-SH6).

## The record

`vision: { first, shown, dial, toHana, taught, stamps }`, where `first` and `shown` are `{ iris: { caught, missed, falseAlarms }, all: { caught, missed, falseAlarms, waiting } }` for batch 1 and for the newest batch. Ready-made: batch 1 at the dial's 3 with the switch off, the child right on four stamps of six and no spot check; then the dial at 3, the switch on, swirls taught; batch 2 clean.

## The counts expected

`moveOn` 5, `decisions` at least 8 (six stamps, the dial and the switch), `nexts` 7, `firstAction` within 30 seconds of `table`, `longestWait` 12 seconds apart from the belt and the try-out.

## The sample path for `play.mjs`

The pages; batch 1; "Show me"; the glass on lamp 2's box; the master lamp; stamps: lamp 2 a fault, lamp 3 fine, lamp 5 a fault, lamp 6 tilted and fine, lamp 10 fine, lamp 11 a fault; one spot check of lamp 9, tilted, stamped a fault; the try-out; the result; the switch on; batch 2; the try-out; [keep these settings]. `--careless` stamps every flagged lamp as a fault without looking, makes no spot check, sets the dial to 1 with the switch on, and keeps the result with lamps waiting.

## Names for `?at=`

`told-1` to `told-5`, `belt-1`, `flag`, `table`, `glass`, `tilt-glint`, `tilt-scratch`, `compare`, `stamp`, `hana`, `spot`, `spot-9`, `try-1`, `result-1`, `rule`, `dial-1`, `dial-6`, `belt-2`, `try-2`, `result-2`, `again`.

## Finished when (each with a picture at both sizes)

1. On the belt a lamp is at least 90 pixels long, Iris's box and her sureness can be read, and the figure carries Iris's name.
2. In the close look the lamp is at least 420 pixels long and the glass enlarges what is under it.
3. Three pictures of one tilt show the glint sliding off lamp 6's lens, and three show lamp 2's scratch staying.
4. The master lamp lies beside the lamp at the same size and angle, in the child's own colour and emblem.
5. The stamps never have the turning outline, and each reads by its picture and word, not only by colour.
6. At the result, what Iris did, what the people did and what the try-out found stand together for each lamp before any mark.
7. Turning the dial re-marks batch 1's row at once, shown at each notch.
8. `mouse.mjs` moves the glass, tilts a lamp by dragging, and stamps three lamps.
9. The model's results come out.

## The three things most likely to go wrong

1. Six close looks may feel long. Each takes about 20 seconds, the child may stamp without looking, and from the third lamp on the camera's glide is halved.
2. The deep blue shell's missing clip must be truly hard to see on the belt and plain under the glass with a tilt. If it cannot be both, the builder says so and does not make it easy on the belt.
3. A child may think that Florence knows which lamps are faulty and is holding it back. Her sentences at steps 2 and 6 must say that nobody has tried these lamps yet.
