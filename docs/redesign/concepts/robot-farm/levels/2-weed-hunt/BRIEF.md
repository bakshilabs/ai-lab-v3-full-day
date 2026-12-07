# Level 2: Weed Hunt

Read `../../DIRECTION.md` and `../../BUILDER-RULES.md` first. Every word in quotation marks below is a placeholder for the child's screen and is used exactly as written. About 8 minutes. Port 8843.

## What this level is for

The child teaches Digby to tell crops from weeds, and finds out that examples have to come from the places where the robot will work. Examples taken only from the clean, sunny end of the field leave Digby pulling up muddy crops and leaving weeds in the shade.

This level has no dragging at all. Everything is a click.

## Place, time and light

Long Field at 10:00 on the summer morning, just after a shower. The sky is washed blue with big white clouds whose shadows drift over the field. The soil is dark and shining. The patch the level uses is four rows of nine plants. The three plants at the west end of each row stand in the deep shade of the great oak. The three in the middle stand in the muddy dip and are splashed brown. The three at the east end stand clean in the sun. Kit and Mina are in the field with a wheelbarrow, and Biscuit is with them. The scarecrow stands behind.

## The two cameras

- **The scanner view, for tagging and for the result.** The camera looks straight down from just above Digby's height, with west at the left. The four rows run across the picture, the two nearest rows at the bottom. Each plant sits in a space about 128 pixels wide and 110 pixels high. The oak's shadow lies dark and dappled over the left third, the mud is brown and wet in the middle third, and the right third is bright. A column 128 pixels wide at the right edge is kept empty of plants for Mina's pumpkin and for labels. Digby's teal body and its claw are seen at the left end of the rows, and the tops of Kit's and Mina's heads and their long shadows are seen at the bottom edge, looking up and waving when the pointer comes near.
- **The row view, for the test.** The camera drops in two seconds to a child's knee height at the side of the row and travels backwards in front of Digby as Digby comes along the row towards the east, so that Digby is at least 300 pixels wide, the next two plants are in view, and Kit and Mina walk beside it at least 260 pixels tall with their faces in view. The child holds nothing while the camera moves.
- **The robot's eye** window sits at the top right of the picture in both views, over the empty column.

## The plants and how Digby sees them

Traits: leaf (feathery, round, spiky, heart, long), tone (green, dark, brown) and flower (none, white, purple). Weights: tone 4, leaf 3, flower 1. Digby is not sure when the nearest example differs by 7 or more, or when two examples with different labels are equally near.

- Crops, to keep: carrot (feathery, green, none), lettuce (round, green, none), kale (round, dark, none).
- Weeds, to pull: thistle (spiky, green, purple), dock (long, brown, none), bindweed (heart, green, white).
- Mina's pumpkin seedling (heart, green, none) is a crop. There is only one.
- Mud turns the tone to brown. Deep shade turns the tone to dark and hides the flower, so the flower becomes none. Kale is dark everywhere. Dock grows only in the sun.
- Every plant must be plainly different from above by the shape of its leaves, and mud and shade must be plainly seen on it.

**The two tagging rows (the two nearest), 18 plants.** In the shade: carrot, lettuce, kale, thistle, bindweed, thistle. In the mud: carrot, lettuce, kale, thistle, bindweed, carrot. In the sun: carrot, lettuce, kale, thistle, dock, bindweed.

**The two test rows (the two farthest), 18 plants.** In the shade: carrot, lettuce, kale, thistle, thistle, bindweed. In the mud: carrot, carrot, lettuce, kale, thistle, bindweed. In the sun: carrot, lettuce, kale, thistle, dock, bindweed. Mina's pumpkin stands in the empty column at the east end of the third row, beside a small stick with a hand-painted sign, "Mina's pumpkin".

**Results that must come out:**
- With tags only on the six sunny plants, rightly labelled: every sunny test plant is right; the two muddy carrots, the muddy lettuce and the muddy kale are pulled; the two shaded thistles and the shaded bindweed are left standing; and Mina's pumpkin is pulled. That is 11 of 18 right.
- With twelve tags (the six sunny plants, Mina's pumpkin, a muddy carrot, a muddy lettuce, a muddy thistle, a shaded thistle and a shaded carrot, all rightly labelled) no plant is treated wrongly, and Digby asks about no more than three.
- With no brown example at all (the dock not tagged and no muddy plant tagged), Digby is not sure about the dock, and stops to ask.

## Step by step

1. **The level opens live in the scanner view.** Florence: "Digby must pull up the weeds and keep the crops. Digby learns from plants you tag. You have 12 tags. Click a plant in the two nearest rows, then choose Keep or Pull." The 18 plants of the two nearest rows each stand on a yellow plate. The first action is possible within 4 seconds.
2. **Tagging.** When the pointer is over a plant, Kit says what it is in a bubble at the bottom edge, by his head: "That is a carrot. Keep it!", "Under that mud is a lettuce.", "That is a thistle, a weed.", "That is bindweed. It strangles the crops." A click on a plant opens two yellow buttons beside it, on the side away from its neighbours: "Keep" (with a small picture of a round green tag) and "Pull" (with a small picture of a square purple tag). The chosen tag is planted beside the plant with the kit's note, Digby rolls over and looks, and the robot's eye shows the plant as a mosaic, brown for a muddy plant and dark for a shaded one. Each tag is a decision. A click on a tagged plant gives "Change the tag" and "Take the tag away". A plain counter in the band says "Tags left: 9 of 12". If the child's label differs from what Kit said, Kit says "Are you sure? It is your choice.", and the tag stays.
3. **Mina's pumpkin.** The first time the pointer goes near the empty column, Mina says in a bubble by her head: "That is my pumpkin for the autumn fair. There is only one. Please tell Digby to keep it!" The pumpkin stands on a yellow plate and can be tagged like the others.
4. **When three tags are planted**, the yellow button "Send Digby down the third row" appears in its own fixed place at the left end of the third row, beside Digby. Florence: "You can send Digby now, or tag more plants first. Digby will work in the mud and in the shade too."
5. **The test, first row.** The child presses the button. The camera drops to the row view and Digby works along the third row in 9 seconds. At each plant Digby's scanner lights it, the robot's eye shows the mosaic, the lamp shows green or blinks blue, and Digby either rolls on, or pulls the plant and lays it beside its hole, or stops, says "hm?", and plants a small pale blue flag for Kit. When Digby pulls a crop, Kit throws up his hands and Mina covers her eyes; when Digby pulls a weed, they cheer. If Digby pulls the pumpkin, it lifts it gently, Mina runs in with a gasp and holds it in both hands, and Florence says: "Do not worry. Mina can plant it again. Digby thought it was bindweed." Florence, during the run: "Watch Digby's eye. In the mud, everything looks brown to Digby."
6. **The test, second row.** The camera stays low. The yellow button "Send Digby down the fourth row" is at the bottom right of the picture, away from where the first was. Digby works the fourth row in 9 seconds.
7. **The result, evidence first.** The camera rises to the scanner view. The two test rows show what happened: pulled plants lie beside their holes, crops pulled by mistake have a thin red ring, weeds left standing have a thin red ring, and the plants Digby asked about have their pale blue flags. Three wooden stakes at the bottom then give the counts, for example "Crops pulled by mistake: 4", "Weeds left behind: 3", "Digby asked Kit about: 0". Florence's sentence is made from the same counts: "Digby got 11 of 18 plants right. It pulled 4 crops by mistake and left 3 weeds behind." If the pumpkin was pulled she adds: "It also pulled Mina's pumpkin." The marks come last, one for "Crops kept safe" and one for "Weeds cleared": a tick for none wrong, a dash for one or two, a cross for three or more.
8. **Inspecting.** Florence: "Click a plant with a red ring to see why." The match card shows "What Digby saw" beside "Its closest example", for example: "This is a lettuce covered in mud. To Digby it looked brown, and the closest tagged plant was the brown dock, a weed. None of your tagged plants was muddy." or "This thistle is in deep shade, where Digby cannot see its purple flower. The closest tagged plant was the dark kale, a crop."
9. **Trying again.** In the action place in the band: "Change the tags". At the right end: "Finish" (moving on). "Change the tags" returns to step 2 with the tags as they were; Mina and Kit put the pulled crops back into their holes in a two-second scene while Florence says: "Kit and Mina have put the plants back. This time Digby will go twice as fast." Earlier tries are listed as buttons with a small picture of the two test rows and can be shown again. The first result is written to the record at step 7 of the first run and never replaced.
10. **The end.** In the row view at the east end, Digby rolls out of the field with a wheelbarrow of weeds behind it, Kit pats its lid, and Mina kneels by her pumpkin (with a ring of small sticks round it if it was kept, or patting the soil round it if it was pulled and planted again). Florence, made from the last result, for example: "Long Field is clear. Digby can work in mud and shade because your tags came from mud and shade." or "Digby has finished. Some plants still fooled it. You can come back and change the tags at any time." Button at the right end: "Play again", or the words given by `?next`.

## What each choice changes

- Every tag and its label decide what Digby does to every test plant, through `farm/brain.js`.
- On the farm map: Long Field shows clean rows when the last result had two ticks, a few weeds for a dash, and both a few weeds and gaps for a cross; the child's tags stand in the two nearest rows; Mina's pumpkin has its ring of sticks if it was kept; Digby patrols the field.
- In New Season Harvest and the closing, Mina's pumpkin is a big orange pumpkin, with a rosette from the fair on it if it was kept and never pulled in the last run, and a slightly smaller one without a rosette if it was pulled and planted again.

## The record

Field `weeds`: `{ tags: [ { row, col, label } ... ], pumpkin: 'kept' | 'pulled', first: { right, cropsPulled, weedsLeft, asked }, last: { the same }, tries }`. Ready-made value: the twelve tags of the second result above, `pumpkin: 'kept'`, `first` as `{ right: 11, cropsPulled: 4, weedsLeft: 3, asked: 0 }` and `last` as the outcome that `brain.js` gives for those twelve tags.

## Sounds

Dripping leaves, skylarks, a breeze; the kit's note for each tag, rising; Digby's low notes; a soft squelch and pop for a pulled plant; the "bonk" for a crop pulled; "hm?" for a flag; Kit's and Mina's cheer as three rising notes and their groan as two falling notes; the ding and the tune.

## The four counts expected

Presses that only move on: 2 ("Finish" and the last button). Decisions: at least 8 on the sample path. Longest wait: 9 seconds. First action: within 4 seconds.

## The sample path for `play.mjs`

Tag the six sunny plants rightly; send Digby down both rows; open the match card of a muddy lettuce; change the tags to the twelve of the second result; run again; finish.

## Names for `?at=`

`tag`, `row3`, `row4`, `result`, `end`.

## Finished when

- Every plant can be told from every other at a glance from above, in sun, mud and shade, and the three zones are plain to see.
- The "Keep" and "Pull" buttons never cover a neighbouring plant, its tag, or Mina's pumpkin, and a click on the middle of a plant always chooses that plant.
- No label, bubble, stake or flag lies over a plant on a yellow plate.
- In the row view Digby, Kit and Mina are at the sizes given and their faces react.
- Florence's counts equal the stakes on every try, and the pumpkin sentence appears only when it is true.
- No button appears where the child has just pressed another.

## The three things most likely to go wrong

1. Mud and shade make the plants impossible for the child to recognise, as well as Digby. The child must still be able to see the leaf shape under the mud and in the shade; only Digby is fooled. Keep the shade as a dark dappled layer with the plants still readable, and the mud as splashes, not a coat.
2. The camera change between the two views is confusing or leaves the pointer over a new button. Glide in two seconds, keep east on the right in both views, and put the second button far from the first.
3. Pulling the pumpkin feels cruel. It must be gentle and plainly mendable: Digby lifts it with its roots whole, and Mina is shown planting it again.
