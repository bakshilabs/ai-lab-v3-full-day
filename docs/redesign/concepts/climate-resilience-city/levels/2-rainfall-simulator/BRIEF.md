# Level 2: Rainfall Simulator

Read `../../DIRECTION.md` and `../../BUILDER-RULES.md` first. Words are referred to by their numbers in `../../WORDS-NEEDED.md`. Names in square brackets are working names of buttons. About 7 minutes. Port 9643. **This level holds the game's signature interaction, and its step `drag` is the first thing built after the shared place.**

## What this level is for

The team replays the storm of two Septembers ago on the Twin. The child says where the water will be deepest, then takes hold of the storm and drags it through the night by hand, forwards and backwards, and raises a staff wherever they want to know the depth. The Twin answers with a range, not one figure. Then the child changes one assumption, the rain or the wetness of the ground, and drags the storm again over the ghost of the first. The child finds out that the same rain does different things on different ground, and that a model's answer is a lowest and a highest.

The record: "Choose a rain pattern and scrub through a storm. Watch water move across slopes, collect in low areas and enter drains. Replay the same storm after changing one assumption, such as ground saturation." "Forecast water levels are shown as ranges or confidence bands, not a single guaranteed answer."

## Place, camera, time and light

Day 1, 14:00. The Lantern Room, the standing camera. Clouds are building: their shadows cross the floor and the table every 20 seconds or so, and each time the room dims the Twin's water is the brightest thing in it. Marisol stands at the north side, at least 240 pixels tall from the table's edge. Mrs Adeyemi, in her apron with flour on it, has come up from the bakery and stands at the east end with her arms folded, looking at the Twin's Low Street.

## The arrangement in the picture of 1280 by 524

- **The Twin** takes 60 to 940 across and 130 to 430 down.
- **The storm rail** runs along the near rim of the table, 80 to 920 across and 446 to 512 down. Above its track stand the rain strip, a row of 72 thin bars whose heights are the rain in each ten minutes, and under it the hours from 18:00 to 06:00 as figures. The handle is a yellow raised disc 64 pixels across with a cloud on it. A digital clock stands above the handle and moves with it.
- **The three rain clouds** hang on threads above the east half of the table, 570 to 930 across and 95 to 150 down: three yellow cloud-shaped plates 110 pixels wide, each with a tiny picture of its rain strip: [long rain], [short burst], [two bursts].
- **The ground lever** is on the west rim, 70 to 130 across and 250 to 420 down: a brass lever on a yellow plate with three notches marked by pictures of soil, cracked, dark and with a puddle: dry, damp, soaked.
- **The prediction flag** stands in a pot on the west rim at 100 across and 180 down, on a yellow plate. The five places it can go are ringed on the Twin when it is held: the bakery corner (11, 8), the Quay (19, 8), Heron House lane (16, 11), the school gate (8, 11) and the dip in Mill Lane (6, 6).
- **Three things to inspect** carry yellow rings before the first storm: the rain strip above the rail, the ground probe (a spike with a small dial stuck in the Twin's Hilltop) and any drain lid on the Twin.
- **The side column**, 980 to 1270 across and 100 to 430 down, is empty except at step 8, where it holds the two storms' summary side by side.
- **The tray** holds [play] (a small still button that moves the handle by itself, 4 seconds to an hour) and the story button.

## The numbers

The September storm is [long rain] on damp ground with the high tide at 23:30. Depths are the middle run at the storm's high point, with the Twin's range in brackets, on the complete Twin.

| Storm | Bakery corner | The Quay | Heron House lane | School gate | Mill Lane dip | Deepest |
|---|---|---|---|---|---|---|
| Long rain, damp | 30 (20 to 40) | 25 (15 to 30) | 15 (5 to 20) | 10 (5 to 15) | 10 (5 to 20) | Bakery corner |
| Long rain, soaked | 45 (35 to 55) | 30 (20 to 40) | 20 (10 to 30) | 15 (10 to 20) | 20 (10 to 30) | Bakery corner |
| Long rain, dry | 15 (5 to 20) | 15 (10 to 20) | 5 (0 to 10) | 5 (0 to 10) | 0 (0 to 5) | Bakery corner and the Quay |
| Short burst, damp | 5 (0 to 10) | 5 (0 to 10) | 5 (0 to 10) | 20 (10 to 25) | 10 (5 to 15) | School gate |
| Two bursts, damp | 20 (10 to 25) | 25 (15 to 35) | 10 (5 to 20) | 15 (10 to 20) | 10 (5 to 15) | The Quay |

- **Long rain** is 8 millimetres every ten minutes from 19:00 to 01:00. **Short burst** is 30 millimetres every ten minutes from 20:00 to 20:40. **Two bursts** is 16 millimetres every ten minutes from 19:30 to 20:30 and again from 22:30 to 23:30, so the second falls on the high tide.
- The short burst is deepest at the school gate because the drives of New Meadow shed it faster than the drains take it, while the river hardly rises. The two bursts are deepest at the Quay because the tide locks the Quay's drains during the second.
- **The chalk line** on the bakery's real door frame is at 30 centimetres.
- All 72 steps of all three runs are worked out when a storm is started, in under half a second, so that dragging never waits.

**Results that must come out** (`model-check.mjs`): the deepest of the five places in each row is the one named; every range holds its middle figure; the bakery's range for the September storm holds 30; a storm worked out twice gives the same figures.

## Step by step

1. **The pages `told-1` to `told-3`.** `told-1`: Mrs Adeyemi and the storm of two Septembers ago, which the Twin will play again (W-R1), with her bubble (W-R2). `told-2` is the page to try: take the handle and drag the storm (W-R3), with "Show me", which drags a small sample shower forward and back once. `told-3`: the rain, the ground and the drains can each be looked at before the storm (W-R4). The last page's button is [get ready] (W-R5).
2. **`inspect`.** The cloud [long rain] is already pressed in. The child may click the rain strip (its bars lift and Florence states how much falls and for how long, W-R6), the ground probe (its dial swings to damp and Marisol says the word "assumption" in a bubble and what it means, W-R7; Florence states the reading, W-R8) and a drain lid (every drain's line to the river lights, and Florence states how many drains the Twin's 2009 sheet shows and that a drain cannot empty into a river that stands higher than it, W-R9). When all three have been opened before any storm is started, `rain.before` is made. None is required.
3. **`guess`.** Florence asks where the water will be deepest (W-R10). The flag pot has the outline. The child takes the flag, the five places lift with thick rings and no outline, and the child plants it. [start the storm] shows in the tray with the outline (W-R11).
4. **`drag`, the signature.** The handle has the outline. The child drags it. Every position of the handle is a moment of the night: the clock's figures follow, the Twin's rain falls as hard as the bar above the handle, water gathers on slopes, runs down streets, pools in the low places, turns into drains, and the river and harbour rise. Dragged back, all of it runs backwards. Let go, the handle coasts for a third of a second and stops, and the water holds still at that moment. [play] moves the handle by itself. The child may click any square of the Twin at any time: a depth staff rises there with the Twin's range at that moment as a band, its two figures, and the doorstep line where the square has a door. Up to three staffs stand at once; a fourth replaces the oldest. A staff's band moves as the handle moves. Florence's sentence in the band is one line that follows the handle: the time, and the depth range at the staff last raised (W-R12, a pattern with figures).
5. **`range`, held, once.** The first time a staff is raised, Marisol says in a bubble why the Twin gives two figures (W-R13), and Florence states that the Twin ran the storm three times and whose range this is (W-R14). "Next".
6. **`compare`.** When the handle first passes the storm's high point (23:30 for the long rain), it clicks softly into that moment and Florence asks the child to look at their flag (W-R15). The child clicks the flag's place, and its staff rises. The deepest of the five places gets a white ring. Florence states the range at the flag and the range at the deepest place (W-R16, two cases: the same place, another place). For the September storm, the chalk line is drawn on the bakery's staff as a chalk tick at 30, and Mrs Adeyemi points at it and says that is where it came to (W-R17, a bubble). Then the camera makes **the fly-out**: it pushes in on the Twin's bakery, passes through the glass and arrives at the real bakery door in today's daylight, with the chalk line on the frame at the same height as the tick. Florence states that the real water stood inside the Twin's range (W-R18), held. "Next" brings the camera back.
7. **`change`.** Florence says that one thing can now be changed, and one only (W-R19). The lever and the two other clouds are pressable with no outline. When the child moves one, the other control goes grey and flat until the next storm has been run. The first storm's water edge at its high point stays on the Twin as the ghost, a thin pale dashed line, and each standing staff keeps the first band as a grey band beside the place for the new one. Florence asks whether the flag should move (W-R20). The flag can be taken and planted again, or kept with [keep it here], which stands on the flag's own plate. Either press, after the staff at the flag was raised in step 6, makes `rain.revise`. [start the storm] returns.
8. **`drag-2`.** As step 4, over the ghost. When the handle has reached the high point, `rain.other` is made, and the side column shows the two storms side by side: for each, the pattern's picture, the ground's picture, the deepest place and its range. Florence states what changed and what the water did differently (W-R21, chosen by the change made: wetter ground, drier ground, the short burst, the two bursts).
9. **`done`.** The tray shows [another storm], still, which returns to step 7 with all controls free, and [go on] with the outline. Three result lines show under the side column's summary (W-R22 to W-R24): storms run; whether the flag stood at the deepest place, for each storm, as a figure out of the storms run; and whether the chalk line stood inside the Twin's range. Florence's last sentence is chosen by the record (W-R25, three cases).

## Which press is the next one

Named in each step. At steps 2, 3 (the five places) and 7 nothing has the outline until the child has chosen.

## Discoveries (each once only)

- `rain.before`: step 2, the third of the three opened before the first storm. `at` is the ground probe.
- `rain.other`: step 8, the high point of a different storm with the ghost on show. `at` is the ghost line.
- `rain.revise`: step 7, the flag set again after its staff was raised. `at` is the flag.

## Raising the level here

- **Visual.** Cloud shadows slide across the room and the real town. When the room dims, the Twin's water lights the faces above it from below in teal. Streaks of rain fall on the Twin from nothing. The water has flow lines, contour lines and a soft bright edge, and it reflects in the table's dark rim.
- **The feel of the main action.** This is the best thing in the game and must feel like holding the storm. The handle has a little weight. Each ten minutes is a fine tick under the hand and each hour a deeper one. The water answers within one frame. A fast drag makes the flow lines streak. Dragging back un-floods the town, which no real storm can do, and that is the point of a model.
- **Effects.** The Twin's rain, denser where the bar above the handle is taller. Flow lines. A whirl at every working drain; at high tide the Quay's drains bubble backwards. The staff rising out of a square with its band opening. The ghost line. The fly-out to the chalk line.
- **The moment.** Dragging the flood up Low Street and back down again with one hand.
- **Sound and music.** The working piece without its drums and bass, and it drops to one held chord while the handle is being dragged. The handle's ratchet. The glass-bead rain, as dense as the rain figure. A soft tone whose pitch follows the depth at the bakery corner, rising as the child drags forward and falling as they drag back. Drain gurgles, and the backwards gurgle at high tide. A staff's whistle and the two notes of its band. Real thunder, far off, once, at step 7, from the real clouds outside.

## What each choice changes

A painted depth staff stands in the real town at the place of the child's last flag, and the flag stays pinned on the Twin there. The storm log gains a card for the September storm with the chalk line and the Twin's range.

## How the child tries again

The storm can be dragged as often and as far as the child likes. [another storm] gives any number of further storms, each changing one thing from the one before.

## The record

`rain: { first, shown }`, each `{ storms: [{ pattern, ground, flag, deepest, range }], inspected: [...] }`. Ready-made: the September storm with the flag at the Quay, then soaked ground with the flag moved to the bakery corner.

## The counts expected

`moveOn` 5, `decisions` at least 5, `nexts` 6, `firstAction` within 30 seconds of the last page, `longestWait` at most 8 seconds.

## The sample path for `play.mjs`

The pages with "Show me"; the rain strip, the probe and a drain lid; the flag at the Quay; [start the storm]; a drag to 21:00, back to 19:00, forward to the high point; staffs at the bakery and at Heron House; the flag's staff; the fly-out and "Next"; the lever to soaked; the flag moved to the bakery corner; [start the storm]; a drag to the high point; [go on]. A second path, `--careless`, plants the flag at once, presses [play], and goes on after one storm.

## Names for `?at=`

`told-1` to `told-3`, `inspect`, `guess`, `drag-1900`, `drag-2100`, `drag-high`, `staff`, `range`, `compare`, `chalk`, `flyout`, `change`, `ghost`, `drag-2-high`, `short-burst-high`, `two-bursts-high`, `done`.

## Finished when (each with a picture at both sizes)

1. A real mouse drag of the handle from 18:00 to 23:30 and back to 18:00 moves the water within one frame at every position, shown by a film of twelve pictures.
2. Water can be seen running down a slope, pooling in a low place and turning into a drain.
3. A staff's band shows two figures with their word, and the doorstep line where there is a door.
4. Three staffs stand at once without covering one another's figures, the handle, the clouds or the lever.
5. The ghost line can be told from the new water's edge.
6. The fly-out's last picture shows the real chalk line at the height of the tick.
7. The high points of all five storms in the table show the deepest place named.
8. `mouse.mjs` drags the handle with the real mouse, and also moves it by click on the rail.

## The three things most likely to go wrong

1. The drag could stutter on a slow machine if the water is worked out while dragging. All of it is worked out before the handle is freed, and only drawn while dragging.
2. The staffs could turn the scene into a chart. They are thin, they rise from the Twin itself, and there are never more than three.
3. A child may never drag back. "Show me" drags back, and Florence's page asks for it.
