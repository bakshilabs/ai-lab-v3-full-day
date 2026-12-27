# Part 2: Landing Zone Scout

Read `../../DIRECTION.md` and `../../BUILDER-RULES.md` first. Every sentence a child reads is listed in `../../WORDS-NEEDED.md` under the numbers given here and comes from the writer. A name in square brackets is a working name for a button and is not its label. About 8 minutes. Port 9423. Revised on 22 December 2026 to `docs/redesign/MARS-REVISION-BRIEF.md`: the child ranks all four places, the evidence is in figures, Beady's confidence is shown, and a plan can fail.

## What this part is for

The child looks at four real places in Copper Basin with four checks, tries a practice landing at any of them, and ranks the four from first to fourth. A plan whose first or second place does not stand level in the full practice landing fails and is ranked again. The place Beady likes best is either a crater slope or a plain two days from the crates. The place Beady does not recognise at all is the best ground in the basin. The child finds that "looks like the practice pictures" and "is a good place to land" are two different things.

The mistaken machine is Beady. The record's "Florence's confidence" is Beady's confidence, and its "highest-confidence suggestion" is Beady's pick. Florence reports each check exactly and passes on Beady's pick as Beady's.

## Place, camera, time and light

- **The chart table in the chart room at 08:30.** The table top is a live model of Copper Basin made of small blocks that rise out of the glass, lit from above with long morning shadows.
- **The camera** looks down at the table at about 55 degrees from its near edge and never moves. What changes is the model on the table.
- **The table top** fills the picture from 14 to 86 per cent of the width and from 30 to 92 per cent of the height. The basin keeps square squares and lies in the middle of the table top, with an equal pale edge to its left and right (`basin/ANSWERS.md`, 22 December 2026).
- **Zara and Noor** lean on the far edge of the table, facing the child: Zara's head from 40 to 50 per cent of the width, Noor's from 66 to 76 per cent, both in the top 28 per cent of the picture, heads at least 10 per cent of its height. Noor points with her magnifying glass at whatever the child is looking at; Zara follows the flags with her eyes.
- **Beady** stands on its stand at the left edge of the table, from 2 to 13 per cent of the width and 40 to 86 per cent of the height, below the corner kept for the map button.
- **The flag holder** stands on the right edge of the table, from 88 to 97 per cent of the width and 46 to 78 per cent of the height, with four flags in the child's colour marked with the figures 1, 2, 3 and 4.
- **The compare strip** is a shallow rail along the right part of the table's near edge, from 60 to 86 per cent of the width and 84 to 96 per cent of the height, with two clips.

## The four places and what each check shows

The data are in `basin/zones-model.js`. Petrel stands level on a slope of up to 10 degrees, and its feet clear rocks up to half a metre high.

| | A Pale Pan | B Crate Flats | C Striped Shelf | D Kettle Rim |
|---|---|---|---|---|
| From above | Wide, smooth, pale pink | Flat and pale with faint speckle, the crates in the middle | Dark cocoa with ragged pale stripes | Smooth and pale, inside the crater's curve |
| Beady's reading and confidence | Safe 97 (three lamps) | Safe 84 (two lamps) | Not safe 55 (no lamps): nothing on Beady's shelf looks like this | Safe 99 (three lamps) if `trainer.knowsSlopes` is false; not safe 88 (two lamps) if it is true |
| Slope | 2 degrees | 3 degrees | 3 degrees | 19 degrees |
| Rocks in the close strip | 2, none above half a metre | 17, of which 6 are above half a metre | 3, none above half a metre | 1, not above half a metre |
| Distance from the crates, where the base is planned | 22 km by the track through the gap in Longridge; two days | 0.3 km; ten minutes on foot | 4 km; one hour | 12 km; three hours |
| Practice landing | Stands level | One foot comes down on a rock; tilts 14 degrees; rises again | Stands level | Tilts 19 degrees and slides; rises again |

**Beady's pick** is the place for which Beady's confidence in "safe" is highest: Kettle Rim (99) if `trainer.knowsSlopes` is false, and Pale Pan (97) if it is true. It is shown from the start by a small marker with Beady's lens on it and the confidence figure beside it. It is a toy and cannot be pressed.

## Step by step

1. **Three instruction pages** (`pages()`, `seen: 'marslanding.scout.told'`).
   - `told-1`. The basin rises out of the table. `point()` rings the three crates. Florence W2.1 (this is the real basin; we need safe ground that is near enough to the crates).
   - `told-2`. `point()` rings the four places one after another, then Beady's pick. Florence W2.2 (there are four places we could land; the small marker shows the place Beady is most sure about).
   - `told-3`, the page that asks the child to try. `point()` rings Striped Shelf's yellow ring. Florence W2.3 (click a place to look at it closely). The page is ready when any place has been opened. "Show me" plays a drawn pointer clicking Striped Shelf.
2. **The whole basin** (`?at=basin`). Each of the four places has a yellow ring on the model. None carries the turning outline until three have been opened; the rings rise and fall out of step. Florence W2.4.
3. **A place close up** (`?at=zone-A`, `zone-B`, `zone-C`, `zone-D`). On a click the basin sinks into the table and that place rises in its stead as a model eight times larger, over one second. Its name stands as white words above it (W2.5 to W2.8). Four yellow tabs stand along the table's near edge, from 16 to 56 per cent of the width: [Beady's confidence], [Slope], [Rocks] and [Distance] (W2.9 to W2.12). One check shows at a time, and each stays open until another is pressed.
   - **[Beady's confidence]**: Beady's lens turns to the model, it chirps, and its mark, its confidence figure and its lamps appear on a small card that stands on the table beside Beady. For Striped Shelf Beady tilts its head, plays its questioning note and shows 55 with no lamps. Florence reports the reading and the figure and, for Striped Shelf, that nothing on Beady's shelf looks like this (W2.13, four places, with the two cases for Kettle Rim).
   - **[Slope]**: a sheet of glass rises through the middle of the model and shows the ground cut through from the side. A small outline of Petrel stands on the cut at the measured tilt. A plumb line hangs from it, the angle is written in figures of degrees, and a fixed mark shows the 10 degrees up to which Petrel stands level. Florence reports the figure and which side of the mark it is (W2.14, four places).
   - **[Rocks]**: a strip of the model, 100 metres long, is lifted towards the camera and made larger still. Each rock stands on it, with one of Petrel's feet drawn beside the strip for size. Rocks higher than the foot clears carry the red-orange triangle. The count is written in figures. Florence reports the two counts (W2.15, four places).
   - **[Distance]**: the place shrinks back into the whole basin for this check only, and a dotted track is drawn from the place to the crates with its length in figures of kilometres. A small Dawdle rolls along it while a digital clock beside the track runs forward, and the sun's shadow sweeps the basin once for each day that passes. Florence reports the distance and the time (W2.16, four places).
   - Opening a second different check at one place earns `zs-two`.
4. **[Try a practice landing]** (W2.17) stands in the band while a place is close up. On the press an outline of Petrel, drawn in thin teal lines so that it reads as practice and not as the real lander, comes down on the model over three seconds: it stands, or it tilts and slides, or one foot finds a rock. Where it does not stand level it rises again and hangs above the model. Florence reports what happened (W2.18, four places). Zara reacts: a nod, or a sharp breath and then a grin.
5. **[Pin this place]** (W2.19) stands in the band while a place is close up. It clips that place's card to the compare strip. The card is a paper card with the place's picture from above and one small drawing with its figure for each check the child has opened there (Beady's confidence, the tilted outline with its degrees, the rock count, the kilometres); checks not yet opened are blank spaces, not question marks. When both clips hold cards, the two cards rise to stand side by side in the middle of the table for as long as the pointer is on either. The first time two cards stand together earns `zs-pair`. A third pin replaces the older card.
6. **[The whole basin]** (W2.20) returns to step 2. Once three places have been opened, Florence W2.21 (when you are ready, rank the four places: flag 1 on your first choice, down to flag 4), and flag 1 takes the turning outline. The child may rank sooner; nothing stops a child who has opened nothing.
7. **The flags** (`?at=flags`). A flag is carried to a place's ring by a drag, or by a click on the flag and a click on the ring. A planted flag can be carried to another place or back to the holder; a flag dropped on a place that has one swaps the two. When all four flags are planted, [Set the plan] (W2.22) appears at the right of the band with the turning outline.
8. **[Set the plan]** runs the full practice landing of the plan, which is its test. The places with flags 1 and 2 rise side by side on the table, and the teal outline of Petrel comes down on each in turn over three seconds, whether or not the child tried a practice landing there before.
   - **If both stand level** (the flags 1 and 2 are on Pale Pan and Striped Shelf, in either order), the plan is accepted and the result follows.
   - **If either does not stand level** (Crate Flats or Kettle Rim), the plan has failed (`?at=failed`). The outline tilts or slides and rises again; a cross appears beside that place half a second after the tilt has been seen; Zara straightens up and her bubble gives the crew's rule, W2.23 (Petrel only goes where the practice landing stood level). Florence reports what the practice landing at that place showed, and the slope or the rocks in figures (W2.18). If that place was Beady's pick, she adds what Beady's confidence in it was (W2.30). The failed plan stays as a small card with its cross at the left of the compare strip. [Rank again] (W2.31) stands at the right of the band with the turning outline and returns to step 2 with the four flags where they were and everything the child opened still on the cards.
   - After two failed plans, the next return to step 2 opens the [Slope] sheet of the place under flag 1 by itself, as a picture and without a new sentence.
9. **The result** (`?at=result`, with `?first=A` or `C`). The two flagged places rise side by side on the table. Under each, three rows appear one at a time, each with its small evidence first and its mark half a second later: the outline standing level, then a tick; the rock strip with its count, then a tick; the clock of the drive, then a tick for Striped Shelf and a dash for Pale Pan. The three rows have short names from the writer (W2.24 to W2.26). A fourth row shows Beady's confidence figure for each of the two places as evidence, with no mark: it is there to be compared with the other three. Florence, from one result object: the child's first choice and what the checks show about it; what Beady's confidence in that place was; that Beady's pick was Kettle Rim or Pale Pan; and how many plans failed before this one (W2.27, cases: first choice C, which Beady gave 55; first choice A, which is also Beady's pick; first choice A while Beady's pick was Kettle Rim). The first acceptance with a first choice whose [Slope] or [Rocks] the child had opened before [Set the plan] earns `zs-safe`.
10. **Trying again.** [Change the plan] (W2.28) returns to step 2 with everything the child has opened still on the cards. The earlier plan stays as a small card on the compare strip's left. The child may change the plan without limit, and a changed plan is tested by [Set the plan] like the first. The accepted plan that stands when the child leaves is the plan of the day.
11. **The end** (`?at=end`). The four flags stay on the basin. Tomas wheels a rack of Bouncers past the far side of the table; one of them wobbles. Zara's bubble W2.29 (before we go down ourselves, something small goes first). "Next" goes to Sensor Fusion.

## Where the words wait, and which press is the next one

| Step | The turning outline is on | Other things that can be pressed |
|---|---|---|
| 2 | Nothing until three places are opened, then flag 1 | The four rings, the flags |
| 3 to 5 | Nothing | The four tabs, [Try a practice landing], [Pin this place], [The whole basin] |
| 7 | Flag 1, then 2, 3 and 4 in turn, then [Set the plan] | The rings, the planted flags |
| 8, failed | [Rank again] | |
| 9 | "Next" | [Change the plan] |

In the band, from the left: [Try a practice landing], [Pin this place], and at the right [The whole basin]. They are shown only while a place is close up. Discovery slips rise at the top. The names of the places stand above the model, clear of both faces.

## Discoveries

| Id | The exact action | The state required | What the child sees |
|---|---|---|---|
| `zs-two` (5) | Opening a second different check at one place | The first check at that place was opened by the child | The second piece of evidence on the table, and both on the card |
| `zs-pair` (5) | The first time both clips of the compare strip hold cards | Two different places | The two cards side by side |
| `zs-safe` (10) | The first accepted plan whose first choice had [Slope] or [Rocks] opened by the child before [Set the plan] | The plan is accepted | The result rows |

## What each choice changes

The first choice is where the first Bouncer goes, where the glide aims and where Petrel lands unless the child changes it later. The second choice is where the second Bouncer goes and where the child may turn in Dust Storm. A first choice of Striped Shelf ends the day one hour from the crates; Pale Pan ends it two days away.

## The record

`scout.opened` (for each place, the checks opened, in order); `scout.tried` (the places where a practice landing was tried by the child); `scout.pinned`; `scout.failed` (each failed plan: its ranking and the place that did not stand level); `scout.rank` (the four places in order); `scout.first` and `scout.second` (`A` or `C`); `scout.beadyPick` (`A` or `D`); `scout.plans` (each accepted plan in order).

## Sounds

The model rising and sinking with a soft rush of small blocks; Beady's chirps; a glassy note for the slope sheet; a pebble rattle for the rock strip; Dawdle's small motor; a soft thud or a creak for the practice landing; a flag's snap.

## The counts expected

`nexts` 3 on the pages and 1 after, `decisions` at least 8 (three places opened, four flags, the plan), `moveOn` 2, `longestWait` 8 seconds (the two-day drive, which plays in eight seconds).

## The sample path for `play.mjs`

The pages with "Show me"; Striped Shelf with all four checks and a practice landing, pinned; back; Kettle Rim with [Beady's reading] and a practice landing; back; Pale Pan with [Slope] and [Drive to the crates], pinned; back; flags 1 to 4 on Kettle Rim, Striped Shelf, Pale Pan and Crate Flats; [Set the plan] (the plan fails on Kettle Rim); [Rank again]; flag 1 on Striped Shelf, flag 2 on Pale Pan, flag 3 on Kettle Rim; [Set the plan]; "Next". With `--again`: [Change the plan], flags 1 and 2 swapped, [Set the plan]. With `--careless`: the four flags planted at once on B, D, A and C without opening anything; two failed plans; the slope sheet opens by itself; then C and A first.

## Names for `?at=`

`told-1`, `told-2`, `told-3`, `basin`, `zone-A` to `zone-D` (each with `&check=beady`, `slope`, `rocks`, `drive` or `&landing`), `pair`, `flags`, `failed` (with `&on=B` or `D`), `result`, `end`. `?knows=1` or `0` sets Beady's training.

## Finished when

- `model-check.mjs` reproduces the table of the four places and both cases of Beady's pick.
- Every one of the sixteen checks and the four practice landings is pictured at both screen sizes, and no evidence lies over a face, over a yellow tab or over the flag holder.
- Kettle Rim and Pale Pan look alike from above on the whole basin, and unlike each other through the slope sheet.
- The rocks of Crate Flats cannot be seen on the whole basin and can be seen in the rock strip.
- The teal outline of the practice landing cannot be mistaken for the real Petrel.
- A plan with Crate Flats or Kettle Rim first or second fails in the full practice landing, with its cross after the tilt, the crew's rule and the figures; the sentence reports and does not scold, and the failed plan's card stays on the strip.
- The four flags can be planted, swapped and carried back by drag and by two clicks.
- Every figure (degrees, counts, kilometres, confidence) on the table and on a card can be read at both screen sizes.
- Marks appear only after their evidence.
- The play script runs all three paths to the end.

## The three things most likely to go wrong

1. The four tabs, the three band buttons and the four flags make a crowded screen. While a place is close up the flags are not yellow and cannot be pressed; while the whole basin shows, the tabs and the three band buttons are not shown. Never more than eight things can be pressed at once (the four rings and the four flags).
2. The two-day drive is dull. It plays in eight seconds, with the sun's shadow sweeping the basin twice, and that sweep is the evidence.
3. Striped Shelf is so dark that it looks dangerous and no child chooses it. It must look strange but calm: flat, wide and open, with gentle stripes. The slope sheet and the rock strip must be the clearest and cleanest of the four.
