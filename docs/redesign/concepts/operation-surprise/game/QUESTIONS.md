# Operation Surprise: questions from round 1 of the proud test

Written on 17 December 2026 by the Opus builder who carried out `PROUD-PLAN.md`. Each entry is an item of the plan that could not be built as
written, or that needs a decision the builder may not make. Nothing in this list was changed in the game unless the entry says so.

## Items that cannot be built as written

**Item 1a (the last picture of the hour).** The plan asks for a camera on "Nook's lamp in the Sun Room with the party hat on it". The Sun Room has
no lamp of Nook's: the house layout gives the Sun Room no Nook lamp (`nook: false` for that room), and the nearest lamp of Nook's is the one in the
library, which is far from the family and about 34 pixels tall from any place that also holds the family's faces. The camera was left as it was.
Someone has to decide what the last picture should centre on instead (for example the hat on the cake, or the family round the table).

**Item 1d (twelve clue cards in two rows).** The cards are now 150 pixels wide and start to the right of the said slip and end left of the hat, in
rows at the top of the picture. Between the slip and the hat there is room for four cards in a row, so two rows hold at most eight cards, and a
long card is taller than a short one. With four cards (the whole play's sample path) the lowest card ends 125 pixels from the top. With twelve cards
the shelf needs a third row, which falls below 200 pixels and covers faces. In the new whole play the party had seven cards: four in the first row and three in
the second, whose bottom is 213 pixels from the top, and the middle card of the second row covers Dad's face (`run-20261216-211049-straight-0-6/078-6-clues.jpg`). Smaller cards, fewer words on each card, or a shelf that scrolls are
design choices.

**Item 2i (the time Dad comes home).** The plan asks for one time throughout. The level's brief itself changes the timetable from 18:00 to 17:54 at
17:43, when Dad sets off early; that change is the story of the half hour. The timetable was left as it is.

**Item 2j (the third result picture).** The plan asks for a picture of Dad at his bicycle with his watch "from the scene". There is no bicycle and
no picture of Dad with his watch in the scene, so there is nothing to photograph. The picture was left as it is.

**Item 3a (Cake Smuggler's result and end), done only in part.** Sensor Vision is now off for the result and the end, and the Sun Room camera
was moved so that Juno's face (about 100 pixels tall) and Teddy's face (about 120 pixels, seen from the side, because he looks at the cabinet)
stand left of the clue cards (`pictures/r1-after/1-result-2.jpg`, `1-end-2.jpg`). The cabinet cannot also be shown whole with the cake's window:
on the result the level's own things (five clue cards across the top right, the small map and the choices along the bottom left, the cake card
and the counts along the bottom right) leave only the top-left quarter of the picture free, and six cameras were tried
(`pictures/r1-work/cam1/sheet.jpg`, `pictures/r1-work/cam2/`). Making room means moving those things, which is a design choice. At the end the
cabinet stands open in the middle of the picture, behind Juno's list.

**Item 3c (Guest Pass Dash's end).** The close-up window now shows the Sun Room at the end step, with the guests who got there. Granny Wren is not
one of this level's visitors and is not in the Sun Room in this level, so she cannot be "among them" without adding her to the scene.

**Item 4a (the house on the map 700 to 820 pixels wide).** The map camera now stands 0.86 of the way along its line of sight with its aim raised
half a unit. The house with the Sun Room is about 580 pixels wide. A camera that makes it 700 pixels wide cuts off the tower's lantern (the map
lifts the roof by 3.4 units, so the lantern stands high) or the near edge of the hedge. Which of the plan's pass conditions gives way is a design
choice.

**Item 4d (the Sun Room's marks on the map).** From the map camera the Sun Room lies behind the main house, so its marks (bunting, cake, guests,
balloons, lanterns) are hidden by the house's own walls, not only by its roof. Fading the Sun Room's roof does not show them. Seeing them needs the
map camera to turn, which is the owner's question 3 and item 4c, so this was left.

**Item 8 (Florence's band keeps its height).** In `028` the band holds three band choices (each about 170 pixels wide) and "Open the front door"
(about 240 pixels) beside Florence's words (about 690 pixels). Moving "Start again" onto the picture, as the plan says, still leaves about 800
pixels of buttons beside 690 pixels of words in a band 1,280 pixels wide, so the band keeps two rows. Fitting one row needs narrower band choices,
fewer words on them, or Florence's words in a narrower column, which are design choices. Nothing was changed for item 8 in any level.

**Item 10 (Guest Pass Dash's porch).** Measured at 1280 by 720, one unit on the porch is about 27 pixels, so visitors 1.2 units apart stand about
33 pixels apart. Their rings are 58 to 90 pixels wide (the cousins' 90, Trolley's 72, the others 58), so in a row 1.2 units apart every ring
overlaps its neighbour and the pass condition (12 pixels clear) cannot be met. Rings 12 pixels clear need about 3 units between visitors, 15 units
for six, which is wider than the porch and the drive. "Facing the door" would also turn the visitors' backs to the main camera and to the close-up
window, which looks from the main camera's side. The porch was left as it is.

## Items left for the owner (Part 5) or for a machine with a graphics card

On 16 December 2026 the owner said yes to the plan's first three questions in Part 5 (the close picture of "SURPRISE!", the final challenge's
camera turning to hold the Sun Room, and the map's light through the day). What came of each:

**Item 4c (the map's light through the day) is done.** The map's light now follows the hall clock, with the house's own looks for each hour:
morning at `?map=0`, early afternoon at `?map=3`, golden hour at `?map=4` (after Secret Spill!), blue dusk at `?map=5` (after Surprise Countdown)
and night at `?map=6` (after the party). Pictures: `pictures/r1-after/map-light/map-0.jpg` to `map-6.jpg` and `sheet.jpg`. None is black and the
tags and list stay readable. The plan also says "night with the Sun Room lit in the child's colour". The house has no light in the child's
colour; at night the Sun Room shows its orange lanterns, and its bunting and balloons in the child's colour. A light in the child's colour
was not added, because its colour and strength would be a design decision.

**Item 2a (the final challenge's camera) could not be built as written.** The plan's starting value is the map camera's direction turned to
look from the north-west. The Sun Room is a one-storey room at the back (south) of the house, and from the north-west, at any height tried, the
house's upper floor stands between the camera and the Sun Room's floor: the floor's corners fall inside the picture, but the floor itself is
hidden (probe pictures `pictures/r1-work/cam5/a-nw32.jpg`, `b-nw32-west.jpg`, `c-nw38-west.jpg`, `d-nw28low-west.jpg`, `e1.jpg` to `e3.jpg`).
From the west (`e2.jpg`) the Sun Room's glass shows at the left but its floor is still behind the house, and the tower's lantern is above the
picture. From the south-west and south (`f1-sw.jpg`, `f2-s.jpg`) the Sun Room is in front, but the house's back walls, the lifted roof and the
upper floor then cover the hall, the front door and the clock, and the "whole" opening only takes away the front walls. Meeting the pass
conditions would need a new choice of side and a new opening of the house (which walls and floors are taken away), and then a new place for
the close-up window, Juno's list and the rings. Those are design decisions, so the level's camera was left as it was. The coordinates of each
probe (pixels of the Sun Room's floor, the front door, the hub, the clock and the lantern) were printed by the probe and are given in the
builder's report.

**Item 2d (the close picture of "SURPRISE!") could not be built as written.** The pass condition asks for Dad's face and four other faces, each
at least 90 pixels tall, from a child's eye height inside the Sun Room. In all three endings Dad walks only from the front door into the hall
(plan point 27, 11.6), about sixteen units from the Sun Room, so from inside the Sun Room his face would be a few pixels tall. Bringing him to
the bookcase or into the Sun Room for the ending is a change to what happens in the scene, which is a design decision, so nothing was changed.
Item 2c (the Sun Room filling in the main picture) also waits for item 2a; only Florence's sentence for each job was added (the writer's words).

**The ride.** The owner's answer covers questions 1 to 3 of Part 5. Shortening the ride is question 6, which also depends on check 2 (the van
on a machine with a graphics card), so the ride was left as it is.

The checks that need a graphics card could not be made here, because this machine draws with SwiftShader: check 1 and check 2 of the plan, items
1b and 1c (which apply only if check 1 fails), 2b, 3b, 5a and 5b, and the pass condition of item 9f (Sensor Vision is now off at the end; the
colour of the hall floor must be sampled on a machine with a graphics card).

## Smaller notes

**Item 9e (three heads cut in the living room).** A check of every person's head position in the living room view (`?at=fork1`) found nobody
near the bottom edge: Juno, Teddy and Granny are all outside that view. The three round shapes at the bottom of `045` are cushions or balls on the
floor near the camera, not heads (`pictures/r1-work/4-fork1-bottom-crop.jpg`). Nothing was changed.

**Item 11d (the map button on the last screen).** The button on the last screen is the shared corner button, unchanged. Its dark edge is there,
but at the end the sky behind it is dark blue, so the dark edge does not show against it (compare `079`, on a light wall). Nothing was changed.

**Item 2h (Juno's small list at the end of Surprise Countdown).** The list, the timetable and Florence's sentence now all come from the one result,
and Florence's sentence names what was missing (the writer's P4). In the new whole play "Everyone hidden" earned its tick (the hide button now
stands in the right-hand column, where the play pressed it), and the last guest earned a dash, because the sample path gives Mr Okoro the band
"The Sun Room, until the party". The list, the timetable and Florence ("The party has begun, but the last guest was not in the Sun Room.") agree.
Whether that band is meant to earn a tick is for the level's brief to say; the brief read gives no answer, so the rule and the play were left.

**Juno's list at the end of each level (the writer's P1).** The writer's labels and forms are on the house map's list. The lists at the end of
Guest Pass Dash, Nook's Clue Chain and Secret Spill! are drawn pictures (SVG) with ticks and no room for words; putting the words in them needs a new
layout of those lists, so they were left as pictures.

**The hung tag in Secret Spill!** The tag hanging on a device is drawn at 128 pixels, where "Ask the person first" is cut to "Ask the pers". The
result notes now draw it at its full 158 pixels (item 9b). Whether the hung tag should also grow is left, because it hangs in the picture over the
device and a larger tag covers more of the room.

## Round 2 (17 December 2026)

**Item 1, Surprise Countdown from the east, could not pass, so the level was put back as it was.** The close camera in the Sun Room fails
condition 6 at every setting inside the plan's limits. The cake stands between the camera and Teddy; the bunting and lanterns hang across the heads;
at 46 degrees or less heads are cut by the top edge, and at 48 to 50 degrees the faces are 79 to 88 pixels, below the 90 needed; Mabel and Mr Okoro
overlap, and so do Ravi and Leo. At best two family faces pass, where five are needed. The camera, the seating or the decorations would have to be
designed again, which is a decision for the design agent. Condition 7 could not be measured here. The probe pictures are in `pictures/r2-work/`
(`5-ready-*`, `crop-*`, `c0` to `c4`).

**Item 2a, the lamp's fall-off.** The plan gave the brightness of the warm lamp but not how quickly its light falls off. Only a fall-off of 1 makes
the cake's middle tier bright enough (red 175 against 170 needed); the usual value of 2 fails even at the brightest allowed. The builder chose 1. The
setting can be checked with `?decay=` and `?lamp=` on level 6.

**Item 3, Cake Smuggler's end at the cabinet, could not be built.** The old cold cabinet in `house/rooms.js` is one solid block with a door on its
front, so nothing inside it can be seen, and with the plan's camera the open door hides the front anyway. Juno's face is half covered by a Sun Room
chair. The level's end was left as it was. Showing the box needs a cabinet with an inside (a change to the house) or another picture.

**Item 4, the plates' width.** The plates span about 636 pixels, not the plan's 534, so that "The whole house and garden" stays on one line at a
height of about 60 pixels.

**Item 5, Surprise Countdown's list.** Surprise Countdown ends with the half hour's own list of jobs, not Juno's five-line party list, so the five
labels were not added there. The plain dash in Nook's Clue Chain is hard to see against Granny's sleeve.

## The engagement round (1 January 2027)

These came up while section 2.9 of `docs/redesign/engagement/BUILD-PLAN.md` was built. Each says what was done. Nothing waits for the answers.

1. **The hat in the hush.** The plan says that one hat wobbles, but nobody who can be seen wears a hat in the dark. A small paper hat in the party's colour rises over the edge of the table only while the child holds the button. Is that the hat that was meant?
2. **The lamp.** The plan gives no moment for it. It comes on after 3 of the 4 seconds.
3. **The round picture of Dad.** The confetti is not drawn there, because it fell across his face. The large picture shows it.
4. **The lanterns.** They come on in a wave only in the ending in which the family was hidden in the dark. In the other endings they are on already. The confetti and the poppers belong to every shout.
5. **The joined marble.** The plan asks for 120 per cent of a marble. It was 136 per cent before (60 pixels against 44), so that both pictures can be read, and it was left so.
6. **The near miss in the kitchen.** The kitchen is dry, so a small blue-grey puff is used there and not drops. A white puff could not be seen on the pale floor. In the tubes there is no near miss, because nobody walks there.
7. **The lost flower in the tubes.** It falls inside the pod. The level rests the pod at the top of a loop, half behind the grass, while it asks about the scan, so only part of the flower can be seen, and Juno's hand cannot be seen at all. Should the pod stop lower?
8. **The lost flower in the kitchen.** Juno walks out of the picture at that moment, so the flower is seen to fall behind her but she is not seen to reach all the way to it.
9. **The colour of the flowers.** A yellow sugar flower is shown cream, because yellow is kept for what can be pressed.
10. **The bead of light in Secret Spill!** It starts at the last knot and not at the clicked one, because the thread leaves the picture soon after the clicked knot.
11. **"First use" of Sensor Vision** is counted for one visit in the browser, so a child who comes back another day sees the slower wave once more.
12. **Surprise Countdown has no background piece.** The silence in the dark and the full music at the shout can therefore be heard only through the party's own tune. Should this level have a piece?
13. **The longest wait.** A child who chooses to hold the hush makes the ending up to 2.5 seconds longer.
