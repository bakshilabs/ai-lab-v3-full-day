# Part 2: Landing Zone Scout

Read `../../DIRECTION.md` and `../../BUILDER-RULES.md` first. Every sentence a child reads is listed in `../../WORDS-NEEDED.md` under the numbers given here and comes from the writer. A name in square brackets is a working name for a button and is not its label. About 8 minutes. Port 9143.

## What this part is for

The child looks at four real places in Copper Basin with four checks, tries a practice landing at any of them, and plants a first choice and a second choice. The place Beady likes best is either a crater slope or a plain two days from the crates. The place Beady does not recognise at all is the best ground in the basin. The child finds that "looks like the practice pictures" and "is a good place to land" are two different things.

The mistaken machine is Beady. Florence reports each check exactly and never suggests a place.

## Place, camera, time and light

- **The chart table in the chart room at 08:30.** The table top is a live model of Copper Basin made of small blocks that rise out of the glass, lit from above with long morning shadows.
- **The camera** looks down at the table at about 55 degrees from its near edge and never moves. What changes is the model on the table.
- **The table top** fills the picture from 14 to 86 per cent of the width and from 30 to 92 per cent of the height.
- **Zara and Dr Amina** lean on the far edge of the table, facing the child: Zara's head from 40 to 50 per cent of the width, Dr Amina's from 66 to 76 per cent, both in the top 28 per cent of the picture, heads at least 10 per cent of its height. Dr Amina points with her magnifying glass at whatever the child is looking at; Zara follows the flags with her eyes.
- **Beady** stands on its stand at the left edge of the table, from 2 to 13 per cent of the width and 40 to 86 per cent of the height, below the corner kept for the map button.
- **The flag holder** stands on the right edge of the table, from 88 to 97 per cent of the width and 46 to 78 per cent of the height, with two flags in the child's colour marked with the figures 1 and 2.
- **The compare strip** is a shallow rail along the right part of the table's near edge, from 60 to 86 per cent of the width and 84 to 96 per cent of the height, with two clips.

## The four places and what each check shows

The data are in `basin/zones-model.js`. Petrel stands level on a slope of up to 10 degrees, and its feet clear rocks up to half a metre high.

| | A Pale Pan | B Crate Flats | C Striped Shelf | D Kettle Rim |
|---|---|---|---|---|
| From above | Wide, smooth, pale pink | Flat and pale with faint speckle, the crates in the middle | Dark cocoa with ragged pale stripes | Smooth and pale, inside the crater's curve |
| Beady's reading | Safe, three lamps | Safe, two lamps | No lamps: "I do not know this ground" | Safe, three lamps, if `trainer.knowsSlopes` is false; not safe, two lamps, if it is true |
| Slope | 2 degrees | 3 degrees | 3 degrees | 19 degrees |
| Rocks in the close strip | 2, none above half a metre | 17, of which 6 are above half a metre | 3, none above half a metre | 1, not above half a metre |
| Drive to the crates | Two days, through the gap in Longridge | Ten minutes on foot | One hour | Three hours |
| Practice landing | Stands level | One foot comes down on a rock; tilts 14 degrees; rises again | Stands level | Tilts 19 degrees and slides; rises again |

**Beady's pick** is a small marker with Beady's lens on it that stands on one place from the start: Kettle Rim if `trainer.knowsSlopes` is false, and Pale Pan if it is true. It is a toy and cannot be pressed.

## Step by step

1. **Three instruction pages** (`pages()`, `seen: 'marslanding.scout.told'`).
   - `told-1`. The basin rises out of the table. `point()` rings the three crates. Florence W2.1 (this is the real basin; we need safe ground that is near enough to the crates).
   - `told-2`. `point()` rings the four places one after another, then Beady's pick. Florence W2.2 (there are four places we could land; the small marker shows the place Beady is most sure about).
   - `told-3`, the page that asks the child to try. `point()` rings Striped Shelf's yellow ring. Florence W2.3 (click a place to look at it closely). The page is ready when any place has been opened. "Show me" plays a drawn pointer clicking Striped Shelf.
2. **The whole basin** (`?at=basin`). Each of the four places has a yellow ring on the model. None carries the turning outline until three have been opened; the rings rise and fall out of step. Florence W2.4.
3. **A place close up** (`?at=zone-A`, `zone-B`, `zone-C`, `zone-D`). On a click the basin sinks into the table and that place rises in its stead as a model eight times larger, over one second. Its name stands as white words above it (W2.5 to W2.8). Four yellow tabs stand along the table's near edge, from 16 to 56 per cent of the width: [Beady's reading], [Slope], [Rocks] and [Drive to the crates] (W2.9 to W2.12). One check shows at a time, and each stays open until another is pressed.
   - **[Beady's reading]**: Beady's lens turns to the model, it chirps, and its mark and lamps appear on a small card that stands on the table beside Beady. For Striped Shelf Beady tilts its head, plays its questioning note and shows no lamps. Florence reports the reading and, for Striped Shelf, that nothing on Beady's shelf looks like this (W2.13, four places, with the two cases for Kettle Rim).
   - **[Slope]**: a sheet of glass rises through the middle of the model and shows the ground cut through from the side. A small outline of Petrel stands on the cut at the measured tilt. A plumb line hangs from it, the angle is written in figures of degrees, and a fixed mark shows the 10 degrees up to which Petrel stands level. Florence reports the figure and which side of the mark it is (W2.14, four places).
   - **[Rocks]**: a strip of the model, 100 metres long, is lifted towards the camera and made larger still. Each rock stands on it, with one of Petrel's feet drawn beside the strip for size. Rocks higher than the foot clears carry the red-orange triangle. The count is written in figures. Florence reports the two counts (W2.15, four places).
   - **[Drive to the crates]**: the place shrinks back into the whole basin for this check only, and a dotted track is drawn from the place to the crates. A small Trundle rolls along it while a digital clock beside the track runs forward, and the sun's shadow sweeps the basin once for each day that passes. Florence reports the time (W2.16, four places).
   - Opening a second different check at one place earns `zs-two`.
4. **[Try a practice landing]** (W2.17) stands in the band while a place is close up. On the press an outline of Petrel, drawn in thin teal lines so that it reads as practice and not as the real lander, comes down on the model over three seconds: it stands, or it tilts and slides, or one foot finds a rock. Where it does not stand level it rises again and hangs above the model. Florence reports what happened (W2.18, four places). Zara reacts: a nod, or a sharp breath and then a grin.
5. **[Pin this place]** (W2.19) stands in the band while a place is close up. It clips that place's card to the compare strip. The card is a paper card with the place's picture from above and one small drawing for each check the child has opened there (Beady's lamps, the tilted outline with its figure, the rock count, the clock); checks not yet opened are blank spaces, not question marks. When both clips hold cards, the two cards rise to stand side by side in the middle of the table for as long as the pointer is on either. The first time two cards stand together earns `zs-pair`. A third pin replaces the older card.
6. **[The whole basin]** (W2.20) returns to step 2. Once three places have been opened, Florence W2.21 (when you are ready, plant flag 1 on your first choice and flag 2 on your second choice), and flag 1 takes the turning outline.
7. **The flags** (`?at=flags`). A flag is carried to a place's ring by a drag, or by a click on the flag and a click on the ring. A planted flag can be carried to another place or back to the holder. When both flags are planted, [Set the plan] (W2.22) appears at the right of the band with the turning outline.
8. **[Set the plan]**.
   - If a flag stands on a place where the child has not tried a practice landing, that practice landing is played now on the whole-basin model at that place, small, so that every flagged place has been tried.
   - If a flagged place did not stand level (Crate Flats or Kettle Rim), Zara straightens up and her bubble gives the crew's rule, W2.23 (Petrel only goes where the practice landing stood level). The flag hops back to the holder. Florence reports again what the practice landing at that place showed (W2.18). The child plants it elsewhere. Nothing is counted against the child.
   - If the two flags stand on Pale Pan and Striped Shelf, in either order, the plan is accepted.
9. **The result** (`?at=result`, with `?first=A` or `C`). The two flagged places rise side by side on the table. Under each, three rows appear one at a time, each with its small evidence first and its mark half a second later: the outline standing level, then a tick; the rock strip with its count, then a tick; the clock of the drive, then a tick for Striped Shelf and a dash for Pale Pan. The three rows have short names from the writer (W2.24 to W2.26). Florence, from one result object: the child's first choice and what the checks show about it; what Beady said about that place; and that Beady's pick was Kettle Rim or Pale Pan (W2.27, cases: first choice C with Beady unsure; first choice A, which is also Beady's pick; first choice A while Beady's pick was Kettle Rim). The first acceptance with a first choice whose [Slope] or [Rocks] the child had opened earns `zs-safe`.
10. **Trying again.** [Change the plan] (W2.28) returns to step 2 with everything the child has opened still on the cards. The earlier plan stays as a small card on the compare strip's left. The child may change the plan without limit. The plan that stands when the child leaves is the plan of the day.
11. **The end** (`?at=end`). The two flags stay on the basin. Tomas wheels a rack of Bouncers past the far side of the table; one of them wobbles. Zara's bubble W2.29 (before we go down ourselves, something small goes first). "Next" goes to Sensor Fusion.

## Where the words wait, and which press is the next one

| Step | The turning outline is on | Other things that can be pressed |
|---|---|---|
| 2 | Nothing until three places are opened, then flag 1 | The four rings, the flags |
| 3 to 5 | Nothing | The four tabs, [Try a practice landing], [Pin this place], [The whole basin] |
| 7 | Flag 1, then flag 2, then [Set the plan] | The rings |
| 9 | "Next" | [Change the plan] |

In the band, from the left: [Try a practice landing], [Pin this place], and at the right [The whole basin]. They are shown only while a place is close up. Discovery slips rise at the top. The names of the places stand above the model, clear of both faces.

## Discoveries

| Id | The exact action | The state required | What the child sees |
|---|---|---|---|
| `zs-two` | Opening a second different check at one place | The first check at that place was opened by the child | The second piece of evidence on the table, and both on the card |
| `zs-pair` | The first time both clips of the compare strip hold cards | Two different places | The two cards side by side |
| `zs-safe` | The first accepted plan whose first choice had [Slope] or [Rocks] opened by the child before [Set the plan] | The plan is accepted | The result rows |

## What each choice changes

The first choice is where the first Bouncer goes, where the glide aims and where Petrel lands unless the child changes it later. The second choice is where the second Bouncer goes and where the child may turn in Dust Storm. A first choice of Striped Shelf ends the day one hour from the crates; Pale Pan ends it two days away.

## The record

`scout.opened` (for each place, the checks opened, in order); `scout.tried` (the places where a practice landing was tried by the child); `scout.pinned`; `scout.refused` (flags that hopped back, with the place); `scout.first` and `scout.second` (`A` or `C`); `scout.beadyPick` (`A` or `D`); `scout.plans` (each accepted plan in order).

## Sounds

The model rising and sinking with a soft rush of small blocks; Beady's chirps; a glassy note for the slope sheet; a pebble rattle for the rock strip; Trundle's small motor; a soft thud or a creak for the practice landing; a flag's snap.

## The counts expected

`nexts` 3 on the pages and 1 after, `decisions` at least 6 (three places opened, two flags, the plan), `moveOn` 2, `longestWait` 8 seconds (the two-day drive, which plays in eight seconds).

## The sample path for `play.mjs`

The pages with "Show me"; Striped Shelf with all four checks and a practice landing, pinned; back; Kettle Rim with [Beady's reading] and a practice landing; back; Pale Pan with [Slope] and [Drive to the crates], pinned; back; flag 1 on Kettle Rim and flag 2 on Striped Shelf; [Set the plan] (flag 1 hops back); flag 1 on Striped Shelf, flag 2 on Pale Pan; [Set the plan]; "Next". With `--again`: [Change the plan], the flags swapped, [Set the plan].

## Names for `?at=`

`told-1`, `told-2`, `told-3`, `basin`, `zone-A` to `zone-D` (each with `&check=beady`, `slope`, `rocks`, `drive` or `&landing`), `pair`, `flags`, `refused`, `result`, `end`. `?knows=1` or `0` sets Beady's training.

## Finished when

- `model-check.mjs` reproduces the table of the four places and both cases of Beady's pick.
- Every one of the sixteen checks and the four practice landings is pictured at both screen sizes, and no evidence lies over a face, over a yellow tab or over the flag holder.
- Kettle Rim and Pale Pan look alike from above on the whole basin, and unlike each other through the slope sheet.
- The rocks of Crate Flats cannot be seen on the whole basin and can be seen in the rock strip.
- The teal outline of the practice landing cannot be mistaken for the real Petrel.
- A flag on Crate Flats or Kettle Rim hops back with the crew's rule and the evidence, and nothing scolds.
- Marks appear only after their evidence.
- The play script runs both paths to the end.

## The three things most likely to go wrong

1. The four tabs, the three band buttons and the two flags make a crowded screen. While a place is close up the flags are not yellow and cannot be pressed; while the whole basin shows, the tabs and the three band buttons are not shown. Never more than six things can be pressed at once.
2. The two-day drive is dull. It plays in eight seconds, with the sun's shadow sweeping the basin twice, and that sweep is the evidence.
3. Striped Shelf is so dark that it looks dangerous and no child chooses it. It must look strange but calm: flat, wide and open, with gentle stripes. The slope sheet and the rock strip must be the clearest and cleanest of the four.
