# Level 2: Print It Layer by Layer

Read `../../DIRECTION.md` and `../../BUILDER-RULES.md` first. Words are referred to by their numbers in `../../WORDS-NEEDED.md` (W-P1 and so on) and come from the writer. Names in square brackets are working names of buttons. About 8 minutes. The fourth port of the game's block.

**This level holds the game's signature interaction, the slice and the print. It is built first, after the Works, and judged before any other level is started (`BUILDER-RULES.md`, section 1).**

## What this level is for

The child prepares the first customer's clip on the Design Desk, turns it to choose how it will lie on the printer's bed, cuts it into layers to see what the printer will be asked to do, chooses a plastic and a support, and prints it. A part that looks perfect on the desk can droop into string or snap in the hand, depending only on how it lay and what held it up. The child finds out that a digital design is not automatically a successful real object, that the printer prints exactly what it is given, and that a failed print is something to learn from and to feed to Gobble, not to hide.

The record: "Choose a digital part shape, rotate it and slice it into visible layers. Select from a small set of preapproved materials and support settings, then watch a cartoon printer build the part." "Thin features, poor support and unnecessary material create visible defects or waste."

## Place, camera, time and light

- **Stacker's bay at 11:30.** The picture has three things in a row, which is also the postcard's picture: the Design Desk on the left with the digital part floating over it, Stacker's glass cabinet in the middle, and on the right the out shelf where finished parts stand, with Gobble beyond it and Bolt asleep on top.
- The camera is at the height of the desk's top, 3 units from Stacker's glass, level, with the corner of the spool wall soft in the right foreground and the hall soft and dim behind.
- **Marit** stands behind the desk at the far left, head and chest, at least 240 pixels from the desk top to the top of her head, with her pencil out. **Teo** comes in from the right for each clip test, from the waist up.
- **The camera moves twice in a print:** when the print starts it glides in 2 seconds to Stacker's bed, so that the bed fills the middle of the picture from 380 to 900 across and the part being built is at least 260 pixels wide; when the part is done it glides back. It does not move while the child holds anything.

## The parts

The child chooses the kind of clip for the first customer, a dog walker who wants a Glowbug for a lead bag. All three kinds are right for her; the choice is the child's and decides which part the child learns on.

- **The Hook**: a curved arm that hooks over a strap. The curve overhangs.
- **The Ring**: a hoop for a handlebar or a lead. The top of the hoop bridges a gap.
- **The Peg**: two thin prongs, each 2 millimetres thick, that grip the edge of a pocket.

Each part can lie on the bed in three poses, called here flat, side and end. `works/lamp.js` gives each part in each pose as a solid of 40 layers.

## The numbers, in `works/print-model.js`

| Part | Grams | Flat | Side | End |
|---|---|---|---|---|
| Hook | 18 | needs full support | needs none | needs light support, and its tip stands upright |
| Ring | 20 | needs full support | needs light support | needs none |
| Peg | 16 | needs light support | needs full support | needs none, and its prongs stand upright |

- **Support** is none, light or full. Light adds 4 grams and 3 minutes, and full adds 10 grams and 6 minutes. Support is broken off after the print and thrown to Gobble.
- **Too little support** makes the part droop. One step too little gives sagging strings under the overhang; two steps too little gives a tangle and a collapse. A drooped part fails, and the whole part goes to Gobble.
- **More support than needed** prints well and throws the extra away.
- **A thin part that stands upright** is built across its layers and is weak. In the clip test it snaps on Teo's second clip, unless it was thickened or the plastic is bendy or tough.
- **Thicken** is the one change to the design that the desk offers: the thin part made 3 millimetres thick. It adds 2 grams.
- **Three plastics** hang on the spool wall. Recycled plastic is the usual one, and its scrap can be ground and used again. Bendy plastic never snaps, and sags more, so it needs one step more support than the table says, up to full. Tough plastic never snaps, and its scrap cannot be ground: Gobble will not take it, and it goes into a grey bin with its own count.
- **Time.** A print takes 12 minutes on Stacker's own clock, plus the support's minutes, shown in 12 seconds of real time and in 6 on a repeat. The clock on Stacker's frame shows figures.
- **A print passes** when it did not droop and did not snap.
- **The measures:** grams in the part, grams thrown away, and minutes of printing.
- **As the desk was left:** flat, no support, recycled plastic, not thickened. With those settings every one of the three parts droops.

**Results that must come out** (`model-check.mjs`, which lists all 162 cases):

1. Hook on its side, no support, recycled: passes, 18 grams, nothing thrown away. Ring on its end, no support, recycled: passes, 20 grams, nothing thrown away. Peg on its end, no support, recycled, thickened: passes, 18 grams, nothing thrown away.
2. Peg on its end, no support, recycled, not thickened: prints well and snaps in the clip test.
3. Every part, flat, with no support: droops.
4. Every part, in any pose, with full support and recycled plastic, passes or snaps but never droops, and throws away 10 grams.
5. For every part there is at least one passing case that throws away nothing and at least two passing cases that throw away 4 grams or more.

## Raising the level

- **Visual.** The bay is a little dim, and the picture is lit from inside Stacker's cabinet: the nozzle's orange-pink glow with its bloom, reflected in the cabinet's glass, in the pale floor and in Marit's face. The digital part is a pale teal solid of light that throws a soft teal light on the desk. Depth of field is shallow in the close view of the bed. Before the child does anything, Stacker's fan turns and its light strip breathes, the spools turn a little, the digital part turns slowly by itself, and dust drifts through the one shaft that reaches the bay.
- **Interactive: the part has weight and the cut is live.** To turn the part, the child drags it: it resists, rocks up over its edge, and at the tipping point falls onto its next face with a wobble that dies away. Two small round yellow arrows beside the desk do the same by one click each. To cut it, the child drags a yellow handle up a rail at the side of the desk: a flat sheet of teal light rises through the part with it, everything under the sheet shows as stacked layers, everything above stays as pale light, and the outline of the layer at the sheet is drawn on the desk top beside the part, changing as the handle moves. A layer, or a piece of a layer, that has nothing under it is drawn as a dashed outline that seems to hang in the air, with a short dotted line dropping from it to the bed.
- **Continuous response.** Each layer passed gives its tick, rising in pitch with height. The count of the layer, out of 40, stands beside the handle as figures. Turning the part while it is cut redraws the layers at once.
- **Effects.** `bead()` for the bright bead that dulls and for the shimmer of heat; `glow()` for the nozzle; `strings()` for the sag and the tangle, which begin at the exact layer where the dashed outline was; `snap()` for the break along a layer line; the pop and the line of light over a good part; `flakes()` in Gobble as scrap drops in; the spool's plastic unwinding as the grams count up.
- **The moment to remember:** the Hook, laid flat, prints well for twenty layers, and then Stacker carefully lays its hook out into thin air and it droops into a tangle of shining string, exactly where the cut showed a dashed outline.
- **Sound.** The part tipping; the layer ticks; the printer's two notes climbing through the print, with no music; the sour squeak of string over nothing; the crumple; the pop of a good part; the clip test's three clicks or the crack; Gobble eating. The working music fades out as the first layer is laid and returns when the part is free.

## The arrangement in the picture of 1280 by 524

- The Design Desk takes 150 to 520 across; the part floats at 220 to 460 across and 110 to 330 down, at least 220 pixels wide. The cutting rail stands at 480 to 510 across from 110 to 340 down, and its handle is a yellow disc 56 pixels across. The two turning arrows stand at 170 and 230 across, 380 down.
- Marit is behind the desk from 20 to 200 across and 60 to 330 down.
- Stacker's cabinet takes 540 to 880 across and 40 to 480 down. On its plinth, from 560 to 860 across at 400 to 470 down, are three yellow support plates (pictures of no support, a few thin posts and a full scaffold).
- The spool wall's three spools hang at 890 to 940 across at 120, 220 and 320 down, each on a yellow ring.
- The out shelf is at 950 to 1250 across at 300 down, and Gobble below it. The swing screen swings in above the shelf, from 950 to 1280 across and 20 to 290 down, only for results.
- The tray in Florence's band holds, from the left: [thicken the thin part] (W-P12, a small still button that shows which way it is set in words), [print] (W-P13), and the story button at the right end.

## Step by step

1. **The pages `told-1` to `told-3`.** `told-1`: Marit's bubble gives the first order, a Glowbug for a lead bag, and says that the clip is printed here (W-P1). `told-2`: Florence says how Stacker works: it lays melted plastic in thin layers, one on top of another, and it prints exactly what it is given (W-P2), with the teal ring on Stacker. `told-3`: Florence asks the child to choose the clip (W-P3).
2. **`shape`.** Three small digital parts float over the desk on three yellow plates with their names beside them. A click chooses one; it grows to full size and the others fold away into a drawer of light, from which the child can take another at any time before a print by a small still button [another clip] (W-P4).
3. **`turn`, the page `told-4`.** The page to try: drag the part to tip it over, or click an arrow (W-P5), with "Show me".
4. **`cut`, the page `told-5`.** The page to try: drag the handle up to cut the part into layers (W-P6), with "Show me". After the child's first cut the part stays shown in layers below wherever the handle rests.
5. **`looked`.** A click on the clip's thin part makes Florence measure it: a small pair of calliper marks closes on it and its thickness in millimetres is written beside it (W-P7, a pattern with one number). A click on a dashed outline, or on a part of the model that overhangs in this pose, makes her drop the dotted line to the bed and write the height of the gap (W-P8, a pattern with one number). Either makes `print.look`, if no print has yet started in this try. These are measurements. Florence does not say whether the part will print.
6. **`set`.** The child may click a spool (it swings out, and its plastic's facts show in three small pictures with one word each on a tag that hangs from it, W-P9) and a support plate (ghost posts of light rise under the part on the desk, so the child sees what would be built, W-P10), and may press [thicken the thin part]. Florence's sentence says that the part is ready whenever the child is (W-P11). Nothing has the turning outline but [print].
7. **`print`.** The camera glides to the bed. Stacker builds the part in 12 seconds. The newest layer is bright. The grams and the minutes count up on Stacker's frame. If the model says droop, strings begin at the first unsupported layer, and Stacker prints on to the end, because Stacker prints exactly what it is given. "Pause" is in the tray. A small still button [faster] (W-P14) doubles the speed.
8. **`off`.** A passed or snapping part pops free and Stacker's plate carries it to the out shelf; its support, if any, is broken off by the plate with a crunch and drops into Gobble. A drooped part is carried whole to Gobble, but first it rests on the shelf for the result. The camera glides back.
9. **`clip-test`** (only if the part did not droop). Teo clips the part to a bag's strap three times. It holds, or it snaps on the second. He holds up what he has, in a bubble of two notes with no words.
10. **`result`.** The swing screen swings in with three things side by side: the digital part as it lay, the printed part, and what went to Gobble, with the three measures as figures and their words (W-P15). Under them stand three result lines, each a short name of a check with its count or its fact, and then its mark (W-P16 to W-P18): the clip test, grams thrown away, and whether the scrap can be used again. Florence's sentence states what happened, from the model (W-P19, seven cases). Marit asks what the child would change, in a bubble (W-P20), only after a print that drooped, snapped or threw away 4 grams or more.
11. **`again`.** The tray shows [print another] (W-P21) and the story button [keep this clip] (W-P22), which shows only when the newest print passed. [print another] returns to `set` with everything as it was, and the earlier parts stay in a row on the out shelf, each with a small tag of its pose and support as pictures, the first print pinned at the left end. When a second print with a different pose or support has finished, `print.test` is made. When the ledger's conditions are met, `print.revise` is made.
12. **`kept`.** The kept clip is fitted under the child's master lamp's twin by Teo, who clips it to the bag and switches it on. The level ends.

## Which press is the next one

While pages show, "Next". At `shape`, nothing. At `turn` and `cut`, the thing the page asks for carries the teal dashed ring of `point()`, not the turning outline. At `set`, [print]. At `result`, nothing until the child has seen it for 2 seconds; then [keep this clip] if the print passed, and otherwise [print another]. The spools, the support plates, the thickening and the pose never have the outline.

## Discoveries (each once only)

- `print.look`: step 5. `at` is the place measured.
- `print.test`: step 11, when the second, different print stands on the shelf. `at` is the out shelf.
- `print.revise`: step 10, at the result of the passing print, by the ledger's conditions. `at` is the good part.

## What each choice changes

The Learning Shelf gains the kept clip and the worst print the child made, each with a tag (W-SH3 and W-SH4; if no print failed, only the kept clip). Gobble's hopper holds the child's real scrap in grams, which is used in Factory Rush. The recipe for the child's part is stored and is the one Factory Rush uses for that part.

## The record

`print: { first, shown, part, recipe, tries, scrap, grey }`, where `recipe` is `{ pose, support, plastic, thick }`, `first` and `shown` are `{ result, grams, thrown, minutes }` with `result` one of passed, drooped or snapped, `tries` is the list of every print, `scrap` is the grams in Gobble and `grey` the grams in the grey bin. Ready-made: the Hook; a first print flat with no support, drooped; a second on its side with full support, passed, 10 grams thrown; a third on its side with none, passed; `scrap` 28.

## The counts expected

`moveOn` 5, `decisions` at least 5, `nexts` 5, `firstAction` within 30 seconds of `shape`, `longestWait` 12 seconds apart from a print.

## The sample path for `play.mjs`

The pages; the Hook; "Show me" twice; a cut to layer 24; a click on the hook's overhang; [print] as the desk was left; the droop; the result; [print another]; tip to the side; full support; [print]; passed with 10 grams thrown; [print another]; no support; [print]; passed with none thrown; [keep this clip]. `--careless` presses [print] at once three times, then chooses the Peg on its end, snaps it, thickens it and keeps it.

## Names for `?at=`

`told-1` to `told-5`, `shape`, `turn`, `tipping`, `cut`, `cut-24`, `looked-thin`, `looked-gap`, `set`, `spool`, `support`, `print-5`, `print-20`, `print-string`, `print-40`, `off`, `clip-test`, `snap`, `result`, `again`, `shelf-3`, `kept`.

## Finished when (each with a picture at both sizes)

1. The part on the desk is at least 220 pixels wide, and its layers can be counted near the cut.
2. Three pictures of one tip show the part rocking, at its tipping point and settled.
3. Three pictures of one cut, at layers 10, 24 and 40 of the flat Hook, show the layers below, the pale light above, the outline on the desk, and the dashed outline at the overhang.
4. In the close view of the bed the part is at least 260 pixels wide, the newest layer is the brightest, and the nozzle's glow is not yellow.
5. The strings begin at the same layer at which the cut showed the dashed outline.
6. A snapped part shows a flat clean break along a layer.
7. The result shows the three things side by side before any mark.
8. No spool, support plate or arrow has the turning outline, and the chosen one of each looks set by more than colour.
9. `mouse.mjs` tips the part by dragging, cuts it by dragging, and prints twice.
10. The model's results come out.

## The three things most likely to go wrong

1. Three poses must be told apart at a glance. Each pose's small picture on the shelf tags and the part's own seam line show which way it lies.
2. The drag that tips the part must not fight the drag that cuts it. The part answers a drag that starts on the part; the handle answers a drag that starts on the handle; nothing else does.
3. On the cloud machine the print will look like a few still pictures. The model runs on its own clock, and a person must judge the print's movement and sound on a real computer.
