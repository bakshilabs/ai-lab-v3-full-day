# Level 7: Factory Studio (the creative exploration)

Read `../../DIRECTION.md` and `../../BUILDER-RULES.md` first. Words are referred to by their numbers in `../../WORDS-NEEDED.md` (W-S1 and so on) and come from the writer. Names in square brackets are working names of buttons. About 9 minutes for a child who wants it, and free. The ninth port of the game's block.

## What this level is for

Hall 2 is empty, swept and lit, and it is the child's. The child arranges robots, workbenches, inspection stations, printers and storage, joins them with belts, chooses a product from safe ready-made parts, and watches the factory make it. Nothing is scored, nothing is counted towards anything, and nothing here changes the recorded mission.

The record: "Factory Studio. Arrange robots, workbenches, inspection stations, printers and storage areas. Choose a product from safe prebuilt parts and watch a non-scored production animation. Optional: redesign the product to use fewer pieces or less material."

## Place, camera, time and light

- **Hall 2**, through the archway: the same brick and roof glass as the main hall, a pale floor of 10 squares by 6, each 1.5 units, and nothing on it.
- The camera stands on a low gallery at the near edge, 3.4 units up, looking down at about 38 degrees, so that all sixty squares can be clicked. Two small round yellow arrows at the lower left and lower right of the picture turn the view by a quarter of a turn about the middle of the floor, in one second, so that the child can look from all four sides.
- **Teo** sits on the gallery rail in the left foreground with a mug, from the waist up, at least 260 pixels tall, and watches. He claps when something is made.
- **The time of day** is the child's: a small still yellow button steps through morning, afternoon and night. At night every machine's own lights show and the product's lamps, if it has any, light the hall.

## What the child can do

**The pieces**, in a rack of real small models along the far wall, each on a yellow plate, taken as many times as the child likes up to the number given:

| Piece | Size in squares | Up to | What it does in the animation |
|---|---|---|---|
| A printer | 1 by 1 | 4 | Prints the product's printed parts in visible layers |
| A robot arm | 1 by 1 | 4 | Picks from whatever is beside it and passes on, or puts parts together |
| A workbench with a maker | 2 by 1 | 3 | Puts parts together by hand; the maker is Teo's colleague, drawn in one of three looks |
| An inspection station | 1 by 1 | 2 | Scans each product with a fan of light and shows a teal dot |
| A storage rack | 2 by 1 | 4 | Holds parts at the start of a line, or boxed products at the end |
| A belt | 1 by 1, joined end to end | 24 | Carries things in the way of its arrow |
| Gobble's cousin | 1 by 1 | 1 | Takes any offcuts |
| A plant, a lamp post, a rug for Bolt | 1 by 1 | 6 | Nothing but looking good; Bolt comes to the rug |

- A piece is lifted, slid on air and set down exactly as in Workcell Designer. A click on a piece on the floor and then on the round turn arrow that appears beside it turns it a quarter. A piece dragged back to the rack is put away.
- Belts join by themselves when set end to end, with a click, and their arrows line up; a click on a belt turns its arrow.
- **Around every robot arm its striped mat is drawn by itself**, and a workbench cannot be set down with its maker's square inside a mat: the square will not lift, and the piece slides back. Nothing in the Studio can be arranged unsafely, and nothing says so in words.

**The product**, chosen on a small design desk on the gallery, at any time:

- **The Glowbug**: shell, lens, light, clip, strap. Five pieces.
- **A bird feeder**: roof, tray, two sides, a hook. Five pieces.
- **A desk tidy**: a base and three pots. Four pieces.

Each has six colours, none of them yellow, and one of the six emblems.

**The optional challenge, the record's own:** "redesign the product to use fewer pieces or less material". On the design desk each product has two real things to do, by hand: two neighbouring pieces can be dragged together to become one printed piece (the feeder's two sides and tray become one; the tidy's three pots become one; the Glowbug's shell and clip become one), and a small lever sets the printed pieces solid or with a honeycomb inside, shown in a cut. The desk shows the product's pieces as that many small shapes in a row and its plastic as a figure in grams with its word. These are plain facts of the product and not a score: nothing marks one as better, and nothing is kept.

**[make it]** runs the factory as it stands, for as long as the child leaves it running: parts leave the storage rack, printers print, belts carry, arms pass and join, makers join, the inspection station scans, and finished products collect on the end rack, lit if they have lights. Where the line has a gap, parts simply collect there in a neat pile and wait; nothing breaks, and nothing is called wrong. A click on [make it] again stops it.

## Raising the level

- **Visual.** The empty hall with its shafts of light and its reflecting floor is beautiful before anything is placed. Every placed machine idles at once and has its own lights. At night the hall is lit by what the child has built.
- **Interactive.** Everything is done on the things themselves: lifting, sliding, turning, joining, dragging two pieces of a product together until they fuse with a soft flash, throwing the honeycomb lever and seeing the cut fill or empty.
- **Effects.** Belts start to run as they join, in a ripple from the first to the last; printers `bead()` in layers in the product's colour; arms hand to one another; the inspection station's `scan()`; products `wave()` alight on the end rack at night; Bolt walks the belts' edges if a rug is down.
- **The moment to remember:** pressing [make it] and seeing a line the child laid out alone start up from end to end.
- **Sound.** The air skate and the thud; a belt's click on joining; each machine's own working sound, so that a bigger factory sounds fuller; the fuse of two pieces; the lever. The quiet creative music plays throughout and never changes.

## The arrangement in the picture of 1280 by 524

- The floor lies from 200 to 1080 across and 130 to 490 down. Teo is at 0 to 190 across.
- The rack of pieces is along the far wall, 220 to 1060 across and 60 to 125 down, each model on a yellow plate 64 pixels across with a small figure for how many are left.
- The design desk is at the right, 1090 to 1270 across and 130 to 400 down; a click on it brings it forward to fill 700 to 1270 across while the product is being changed, and it slides back with its own [done] button.
- The top strip is clear, although no discovery is made here.
- The tray in Florence's band, from the left: undo, [start again] and [leave] from `creativeFrame()` of the shared Explorer code; the time-of-day button; [make it] (W-S5). There is no story button, because nothing here leads on; [leave] returns to the map of the Works.

## Step by step

1. **The invitation.** `invite()` of the shared Explorer code, with the invitation's picture (Hall 2 at night with a small bright factory in it), Florence's line (W-S1) and the optional challenge (W-S2, in the record's sense: can the same product be made with fewer pieces or less plastic).
2. **`empty`, the page `told-1`.** One page only: take a piece from the rack and set it on the floor (W-S3), with "Show me". When the child has come before, there is no page.
3. **`build`.** Free. Florence's sentence in the band is one quiet standing sentence (W-S4) and never changes by itself. She says nothing about what the child builds.
4. **`make`.** [make it] runs the factory.
5. **`product`.** The design desk, at any time.
6. **`leave`.** [leave] saves and returns. The world is saved by `creativeFrame({ key: 'futurefactory.studio.v1', … })` after every change.

## What must be true

- No discovery, no mark, no tick, no count towards anything, no record but `futurefactory.studio.v1`.
- Undo takes back one step at a time, as many as thirty. [start again] asks once, with the shared code's own question, and clears the Studio only.
- The Studio opens the first time with one printer, one belt and one storage rack already placed at the left, so that the floor is not a blank and [make it] already does something.
- On "Replay Mission" the Studio's world is kept, as the shared code does.
- The closing never waits for the Studio, and the debrief can always be reached without it.

## The record

`futurefactory.studio.v1: { pieces: [ { kind, at, turn, look } ], belts, product: { kind, colour, emblem, fused, honeycomb }, time }`.

## The counts expected

`moveOn` 0, `decisions` free, `nexts` 1, `firstAction` within 30 seconds, `longestWait` none.

## The sample path for `play.mjs`

The invitation; "Show me"; a printer, three belts, an arm, a workbench, an inspection station and a rack set in a line; [make it]; night; the design desk; the bird feeder in leaf green; two sides and the tray fused; honeycomb; [done]; [make it]; undo twice; a view turned; [leave]; the level opened again to show that it was saved. `--careless` tries to set a workbench inside a mat, drags five pieces off the floor, presses [make it] with nothing joined, and presses [start again] and then its "no".

## Names for `?at=`

`invite`, `told-1`, `empty`, `held`, `line`, `mat-refused`, `make`, `make-night`, `desk`, `fused`, `honeycomb`, `turned`, `full` (a ready-made large factory, for the sample picture), `left`.

## Finished when (each with a picture at both sizes)

1. The empty hall is a picture to be proud of, with shafts of light and a reflecting floor.
2. All sixty squares can be clicked from each of the four views.
3. A workbench cannot be set with its maker inside a mat, shown in two pictures.
4. A line of at least eight pieces runs from end to end, by day and by night.
5. Two pieces fused on the design desk show as one, and the row of small shapes is one shorter.
6. Nothing in any picture is a mark, a tick or a score.
7. The saved world comes back after the page is opened again.
8. `mouse.mjs` builds a line of six pieces with the real mouse, by dragging and by click and click.

## The three things most likely to go wrong

1. A free animation that must cope with any layout is the hardest code in the game. The rule that keeps it small: each piece acts only on the squares beside it, in the way of the belts' arrows, and a part with nowhere to go waits.
2. Sixty squares and eight kinds of piece may crowd a laptop screen. The far squares must still be 60 pixels wide; the test picture decides the camera.
3. The grams and the count of pieces may be read as a score. They have no colour, no arrow and no mark, and they stand only on the design desk.
