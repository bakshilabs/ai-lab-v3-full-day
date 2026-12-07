# Step 2: Landing Pads

Read `DIRECTION.md` and `SHARED-DISTRICT-BRIEF.md` first. Build in this folder. Your port is 8823. You make no design decisions.

## The goal

The child places three landing pads on a model of the town so that every neighbourhood has a short walk to its parcels, without putting a pad where it is noisy or unsafe, and finds that the closest place is not always a good place.

It takes about 7 minutes. It reads `colour` and writes `pads`. The town is built with `hour: 12`, no pads, `people: false` (this level adds its own large figures), taxi stops on.

## The camera and the table

There is one camera for the placing and the test: eye (0, 150, 118), looking at (−3, 0, −3), field of view 40, with the high haze and the midday light. It does not move while the child is placing.

The town is shown as a planning model on a table. Under the town lay a board of pale wood (`#d9b98a`), an oval 6 units larger than the plot all round, with its top 0.6 below the ground and a darker rim (`#b98a55`) 2 units wide. Beyond the board the floor is dark blue (`#2b3a5c`). The sky is not seen in this view. Drones are drawn at size 2.5.

**The neighbours.** Each of the four neighbourhoods has three large figures (kit figures at 3 times their size, with faces) standing on its green and facing the camera, like pieces on a board: at the Hill Homes on the first step of the hill at (−69, 3, −30), at the West Homes at (−63, 0, 30), at the Lakeside Homes at (30, 0, −45) and at Old Town at (48, 0, 30). They react: they cheer with both arms up, they shrug, or they cover their ears. Above each group a sign gives the neighbourhood's name and its walk, with a small walking figure before the number: "Hill Homes: 12 minutes' walk".

**The tray.** Three landing pads (`pad`, at 2.5 times their size, with the fleet's colour on their rims) lie on the rim of the board at the front, at (−14, 0, 70), (0, 0, 70) and (14, 0, 70).

**The sites.** The eight sites of `DIRECTION.md` section 4 each carry a yellow ring on the ground or roof, 7 units across. The rings are pale until a pad is picked up, and then they glow and each shows a name sign: "Hill Top green", "School roof", "West Homes green", "The meadow", "Lake jetty", "Lakeside green", "Market Hall roof" and "Old Town lane". The Depot carries a fixed sign: "The Depot. People can collect parcels here too."

## The rules

**Walking.** Every neighbourhood walks to whichever is nearest of the Depot and the pads that serve it. These are the minutes, and no others apply:

| From | Hill Homes | West Homes | Lakeside Homes | Old Town |
|---|---|---|---|---|
| The Depot | 12 | 12 | 8 | 3 |
| 1 Hill Top green | 1 | | | |
| 2 School roof | | 1 | | |
| 3 West Homes green | | 2 | | |
| 4 The meadow | | | | 2 |
| 5 Lake jetty | | | 1 | |
| 6 Lakeside green | | | 2 | |
| 7 Market Hall roof | | | 6 | 2 |
| 8 Old Town lane | | | | 1 |

A walk of 3 minutes or less is short. The signs above the neighbours change at once whenever a pad is placed or moved, and a group whose walk becomes short cheers once.

**Noise.** A pad on site 2 is too loud for the school. A pad on site 8 is too loud for Old Town.

**A safe sky.** A pad on site 4 is under the aeroplanes' way in. A pad on site 5 is among the herons' nests.

Sites 1, 3, 6 and 7 are quiet and safe. The choice that is good on everything is sites 1, 3 and 6: the walks are 1, 2, 2 and 3 minutes, because Old Town is 3 minutes from the Depot and needs no pad.

## The steps

### `place` (the first screen; as long as the child likes)

The level opens here, with the pads ready to drag. There is no screen before it.

**The child** picks up a pad from the tray by pressing on it and drags it; the pad follows the pointer, lifted 4 units, with its shadow below; every free site glows. Letting go over a site (within 9 units of its middle) places the pad there with the kit's note, a little higher for each pad placed. Letting go anywhere else sends the pad back to where it came from. A placed pad can be picked up again and moved to another site or back to the tray. Clicking a pad and then clicking a site does the same as dragging. Only one pad fits on a site.

**Florence.** Step title: "Place 3 landing pads". Words when the level opens: "A drone needs a safe place to land. The town can build 3 landing pads. There are 4 neighbourhoods, and 8 places a pad could go." and "People walk to a pad to collect their parcels, and everybody would like a short walk. Drag each pad on to a yellow ring." When a pad is placed she says the fact of its walk, from the table, for example: "The Hill Homes now have a walk of 1 minute." or, for site 7, "Old Town now has a walk of 2 minutes, and the Lakeside Homes a walk of 6 minutes." If the walk of that neighbourhood was already as short or shorter, she says: "That does not make anybody's walk shorter." When three are placed: "All 3 pads are placed. Now send the parcels: click each pad to send its drones. You can still move a pad first."

### `send` (the child sets off three short tests, about 5 seconds each)

As soon as three pads are placed, each placed pad shows a second, larger yellow ring that pulses, and a sign: "Send parcels here". The child clicks a pad to send its parcels. The pads can be sent in any order, and a pad can still be moved before it has been sent (moving a pad after it was sent clears what was sent).

**When a pad is clicked,** four delivery drones leave the launch point at height 22, 0.6 seconds apart, fly straight to that pad, land, leave a small parcel beside it and fly back. From each neighbourhood that the pad serves, one walker (a kit figure at 3 times its size) walks to the pad and back with a parcel along a dotted line. The whole thing takes 5 seconds. The Sky Tower's clock moves on 20 minutes each time, from 12:00. What else happens depends on the site:

- **Site 2.** As the first drone lands on the school roof, the children in the playground (add eight figures at 3 times their size and the teacher) cover their ears, `bell()` plays, and the teacher's speech sign says: "We cannot hear the lesson."
- **Site 8.** As the first drone lands in the lane, the Old Town group covers its ears, and its speech sign says: "It is too loud by our windows."
- **Site 4.** The aeroplane comes in to land (`plane.land`), and as the first drone crosses the dotted line it climbs away (`plane.climbAway`), `alert()` plays, and the pilot's speech sign at the airfield says: "I had to climb away. A drone was in my way."
- **Site 5.** As the first drone lands on the jetty the herons fly up (`herons.flyUp`), `flap()` plays, and the ranger's speech sign at the lake says: "The herons have left their nests."
- **Sites 1, 3, 6 and 7.** The neighbours that the pad serves cheer.

A speech sign stays on show once it has appeared. While drones are flying to one pad the child can already click the next.

When all three pads have been sent, any neighbourhood that still walks more than 3 minutes sends a walker to the Depot and back along a dotted line (4 seconds), and its group shrugs.

**Florence.** Step title: "Send the parcels". After each pad she says what happened there in one sentence: for sites 1, 3, 6 and 7, "The parcels arrived, and nobody was disturbed."; for site 2, "The parcels arrived, but the school could not hear its lesson."; for site 8, "The parcels arrived, but it was very loud by the windows of Old Town."; for site 4, "The parcels arrived, but an aeroplane had to climb away."; for site 5, "The parcels arrived, but the herons were frightened away."

### `result`

When all three pads have been sent, the band shows three result rows, the picture first, then the sentence, then the mark. The speech signs stay on show.

| Check | Picture | Sentence and mark |
|---|---|---|
| Short walk | Four small walking figures, each with its neighbourhood's name and minutes | All four are 3 minutes or less: "Every neighbourhood has a walk of 3 minutes or less." Tick. One is longer: "The people of {name} must walk {n} minutes for a parcel." Two or more are longer: "The people of {names} must walk more than 3 minutes for a parcel." Dash if the longest walk is 7 minutes or less, cross if it is 8 or more. |
| Quiet | One small ear for each place that was too loud | None: "Nobody was disturbed by the noise." Tick. Site 2: "The school could not hear its lesson." Site 8: "Old Town had drones landing by its windows." Both: both sentences. Cross. |
| Safe sky | A small aeroplane or heron for each | None: "The drones got in nobody's way, and nothing got in theirs." Tick. Site 4: "An aeroplane had to climb away from a drone over the meadow." Site 5: "The herons were frightened off their nests." Both: both sentences. Cross. |

**Florence.** Step title: "What happened". If all three are ticks: "Every neighbourhood has a short walk, and the pads are quiet and safe. You decided where drones may land. That is a decision for people." Otherwise: "That is what happened with these pads. You can keep them, or move them and send the parcels again." If a pad is on site 2, 4 or 5 she adds: "A pad here means drones must always fly here."

**Buttons.** "Keep these pads" (yellow) and "Move the pads and try again".

### `built` (8 seconds, then the last button)

The pads are built. The camera glides in 2.5 seconds down to the first of the child's pads in the order 1, 3, 6, 7, 2, 4, 5, 8: eye 10 east, 4 above and 12 south of the pad, looking at a point 1.5 above it, field of view 48, with the street haze. The table and the large figures are gone and the town's own people are back. A drone of the fleet's colour lands on the pad, and a person walks up, takes the parcel and waves.

**Florence.** Step title: "Your pads are built". Words: "Your 3 pads are built. Every parcel in Sky Routes will land where you decided."

**Buttons.** "Play again", or the button of `?next=` (yellow). The button is on show from the start of the glide.

## Trying again

"Move the pads and try again" goes back to `place` with the pads where they are and nothing sent. The child may do this as often as they like. From the second try on, each sending takes 2.5 seconds, and Florence says once: "The drones fly faster this time."

Under the result rows, the list "Pads you have tried" holds one button for each try: "First try", "Second try" and so on. Pressing one puts the pads back as they were in that try and shows its result and its speech signs, without sending again. Under the buttons one line names the three sites of the try on show, for example: "Hill Top green, Lake jetty and Old Town lane". "Keep these pads" keeps the try on show. The list follows the rule for lists in `DIRECTION.md` section 10.

## The record

Reads `colour`. Writes `pads`, the three site numbers of the try on show when "Keep these pads" is pressed, in the order placed.

## Counting for the lessons

Presses that only move the story on: "Keep these pads" and the last button. That is 2. "Move the pads and try again" is the child's own choice to try again and is not counted. Real decisions: every placing or moving of a pad on to a site. The sample path makes 5 (three, then two moves). Clicking a pad to send its parcels is not a decision, but it causes the test, so it is not a press that moves the story on either. The longest wait is 5 seconds. The first action is possible at once.

## The address and `window.sky`

`?at=send&pads=158`, `?at=result&pads=158` and `?at=built&pads=136` open those steps; `pads` gives three site numbers. `?tried=158,137` adds earlier tries. `window.sky` also has `spot(name)`, which gives the place on the screen of `'tray0'`, `'tray1'`, `'tray2'` and `'site1'` to `'site8'`.

## The sample path for `play.mjs`

Drag pads to sites 1, 5 and 8, with a picture while the second pad is held and a picture when all three are placed. Click the pad on site 1, picture at 3 seconds; click the pad on site 5, picture at 3 seconds; click the pad on site 8, picture at 3 seconds. Picture of the result (a cross for the walk, because the West Homes walk 12 minutes; a cross for quiet; a cross for the safe sky). Press "Move the pads and try again". Move the pad on site 5 to site 6 and the pad on site 8 to site 3; picture. Click the three pads; picture after the last. Picture of the result (three ticks) with the list of two tries. Press "Keep these pads". Picture of `built`. The record holds `pads: [1, 6, 3]`. With `--again`: before keeping, try once more with site 7 in place of site 6, take a picture of its result, press "Second try", take a picture, then keep.

## How you will know it is finished

- The level opens with the pads ready to drag; there is no screen with only words and a button.
- A pad can be dragged, dropped, moved and taken back, and the click-then-click way works.
- All eight rings can be seen and reached; no tree, roof, sign or figure hides one; no site's name sign covers another site or a group's face.
- The walks on the signs match the table for every arrangement you try, and change at once.
- Each of sites 2, 4, 5 and 8 shows its own event when its parcels are sent and its own sentence in the result; sites 1, 3 and 6 give three ticks. The result differs when the pads differ.
- Marks are shapes as well as colours, and each comes after its picture and sentence.
- Trying again works any number of times, each earlier try can be shown again, repeats are twice as fast, and no button in the list is cut.
- The pads in `built` and in the record are the ones on show.
- `play.mjs` prints `moveOn` 6 or fewer, `decisions` 5 or more, `longestWait` 12 seconds or less and `firstAction` under 30 seconds.
- Every sentence is word for word as written here; nothing is cut at 1280 by 720, 1280 by 680 and 1024 by 768; no text is under 14 pixels.
- `play.mjs` and `play.mjs --again` run through with no page error.
