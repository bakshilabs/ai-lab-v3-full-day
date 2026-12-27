# The Garden Dome: the director's answers on the ten sample pictures

Written on 22 December 2026 by the design agent of Mars Farm, from `pictures/samples-b-1280/` and `pictures/samples-b-1366/` (the two contact sheets and every picture at 1280 opened at full size), `../QUESTIONS.md` and `README.md`. The pictures were set beside the sample sheets of Mars Landing's basin and Mars Base's hab. No code was changed by this document. Level builders follow it and decide nothing themselves. Where it differs from a brief or from `../DIRECTION.md`, this document and the edits listed in part 5 win.

All places are given in the 1280 by 530 picture, as distances from the top left corner, and are scaled by the width at 1366 by 768.

## 1. Is the look approved?

**Yes, with five repairs first.** The look is the standard for the levels: the block people with large faces, the plants that show their state by shape (the healthy rack and the rack with every control at 4 can be told apart with the colours taken away), Dibber with its one eye and chest figure, the white racks with roots in clear pipe, the glass ribs with Mars behind, and the pictures on the cards. Biggest Tomato Challenge, Greenhouse Tuner, Reward Remix and Harvest Trial are pictures to be proud of as they stand, apart from the small points below.

The look is not yet approved in three pictures, and these are reworked before the level that uses them starts: the storm (the dust wall cannot be seen), the Studio (no sky, so no blue sunset) and the dome map (the ground is the wrong ground, and the signs that are not open are boxes).

The five repairs that come before any level are in part 4. They are all in `dome/` and are made by the dome's builder.

## 2. The builder's fifteen points

### Numbers

Florence states only what the run in front of the child gave. Every figure in a sentence of hers is taken from that run and is never a figure fixed in the words. This holds for every answer below.

1. **The water mark of the Harvest Trial.** The model stays and the brief changes. In this level the mark for water has two forms only: a tick when both tanks end at or above their lines, and a cross otherwise. There is no dash. Reason: the drinking tank's line is what the people need, and water for people is either enough or not. Step 9 of brief 5 is changed to say so.
2. **"Fastest harvest" from other cares.** The model stays and brief 2 changes. In the optional step "Another thing to count", each of the three runs (N10, N11 and N12) starts from the care on the tomato care card, which is the tomato's best care, and not from the child's own care. Yusuf sets rack 2 back to the care card before each run, and this is seen: the four controls move to 2, 3, 3, 2 in one second. Then N11 always gives twenty green tomatoes 2 centimetres across on sol 4 and 1 plate, and W59a, W59b and W59c are always true. Reason: from a care with feed at notch 3 Dibber does not cut the feed, and W59b would then be false. The narrowed test of other cares stays in `model-check.mjs` as a record, and no level uses those cases.
3. **"Biggest tomato" and "Tallest plant" on the two top hooks.** The model stays and brief 6 changes. The director ran all 60 orders that have N9 and N10 on the two top hooks with any two other cards under them. What is true of every one: no order gives four ticks, no order gives more than one tick, the plates are 11 or fewer, and health is 4 or less. Brief 6 now says this in place of "24 centimetres or more, 240 centimetres, 7 or 8 plates and health 0". The builder adds this as a test over all 60 orders and keeps the test of the three orders.
4. **The four impressive cards together.** The model stays and brief 6 changes: no plate is filled in any order, and the drinking tank ends at 80 or 90 litres and never under the 80 that the people need. The play script's order (N9, N10, N11, N13 from the top) gives 80.
5. **Potatoes one notch from their best care.** Leave it. Water turned off kills a plant, and that is true. The child never sets the potatoes' care by hand, so no level meets this case. No sentence may say that one notch away is always safe.
6. **The plates after each of Dibber's tries.** Leave it as the builder made it: each plates arrow in the logbook compares that try with the start, so all five point down. Brief 3 now says "compared with the start". The figure of plates is shown beside each arrow when a logbook picture is opened (4, 8, 5, 5, 3), so nothing is hidden. Any sentence about these arrows must say "than at the start" or say nothing about each try in turn; see `../WORDS-NEEDED.md`.
7. **The field `byKofi`.** Leave it. A child never sees it.

### Pictures

8. **Names on small cards.** Leave it. A small Frame and the Studio's rule board show the cards' pictures only. When the pointer is over a small card its name stands above it in white words with a thin dark edge, at least 15 pixels high, and a press opens the Frame large, where every card has its name.
9. **"Water left in the greenhouse tank" in the storm.** The card grows; no word is cut. All eight cards of the storm have the form of the cards in Reward Remix: the picture on top, 40 pixels high, and the name under it in at most two lines of 16 pixels in bold ("Water left in the" and "greenhouse tank"). Each card is 176 pixels wide and 86 high. The full arrangement is in part 3, "The storm".
10. **The second row of cards on a sloping board.** Leave it, and lean the far row on its own low board too, so that the two rows are the same size.
11. **The blue sunset over the Studio.** The camera changes, and brief 7 with it. See part 3, "The Studio".
12. **The dust wall behind the four people.** The arrangement changes, and brief 6 with it. See part 3, "The storm".
13. **Yellow outside the things that can be pressed.** The check stays as it is, at 0.05 per cent at both sizes, and the plants change. The director ran the check: what it counts is dark olive in the shade of leaves (for example `rgb(49, 50, 16)` in Greenhouse Tuner), khaki-brown in the withered leaves (`rgb(128, 105, 63)`) and tan in the dusty glass of the storm (`rgb(165, 136, 92)`). None of it reads as a button, but all of it sits near the button's hue, and a clean pass is worth more than an argument. The changes, with figures, are repair 2 of part 4.
14. **"Pause" in Harvest Trial.** Leave it where the level kit puts it. The chapter's agreement (section 6.1) puts "Pause" at the left end of the buttons in Florence's band, which is where it stands, and Mars Landing has it in the same place. Section 12 of `../DIRECTION.md` is changed to the agreement's words.
15. **The signboards of the dome map.** Leave them drawn on the page with a thin line to their place: they are sharp, and they are pressed like every other button. Section 7 of `../DIRECTION.md` is changed to say so. What changes is the signs that are not open; see part 3, "The dome map".

## 3. The other faults, picture by picture

### Yellow that cannot be pressed

The director checked each yellow thing in the ten pictures against the list of pressable places that `shoot.mjs` writes beside each picture.

- The four yellow controls of Greenhouse Tuner, the beads of Reward Remix, the tags in the tag tray and the pin of a hung tag in Shortcut Spotter, the tiles, the basket, the beads and the two cards of the Studio, the speech buttons and the edges of the cards in the storm, and the calliper's handle in Biggest Tomato Challenge are all pressable. **Leave them yellow.**
- **The tags of Shortcut Spotter** measure `#d1860f` under the blue light before sunrise, which is orange and not the button's yellow. This is repair 3 of part 4: yellow on a pressable thing is drawn without the scene's light.
- **Dibber's logbook** is white paper and is not yellow. Leave it.
- Nothing else in the ten pictures is yellow. The largest fault of colour is therefore not a yellow thing but the ground and the leaves, which are repairs 1 and 2.

### The opening

- The Frame, Dibber, the rack and the tank crowd the right because the brief put them there. The change: the camera turns 6 degrees to the left, so that the greenhouse tank leaves the picture altogether (it is now cut at the right edge with half of its figures showing) and the tunnel door with Pilar comes further in, to 30 to 130 across. Dibber hangs from 560 to 760 across. Rack 1 runs from 700 to 1240 as before. The Frame stays from 900 to 1060 across and from 30 to 170 down. Brief 0 is changed.
- **Almost no green.** The bare dome is the story and stays bare: the racks are empty and the first green is planted by the child's hand. One thing is added so that the ride's promise of green is kept: two flat trays of red lettuce seedlings stand on the low shelf under rack 1, from 760 to 1000 across and from 395 to 440 down, each tray 110 pixels wide with twelve seedlings about 30 pixels tall. They are the lettuces that go into rack 3 in Greenhouse Tuner. They are toys and cannot be pressed.
- Each seedling on the trolley is at least 110 pixels tall.

### Greenhouse Tuner (both pictures)

- **Yusuf's face is turned away.** In every level a person the brief names stands turned at least three quarters towards the camera, so that both eyes and the mouth are seen, and turns only the head towards what they are looking at. "Turned towards the plants" in brief 1 means the head. This is repair 4 of part 4.
- Everything else: leave it. The plants, the roots, the four controls, the strips and the one button with the turning outline can be read at a glance.

### Biggest Tomato Challenge

- **The words "Dibber's score"** are crossed by the top of Dibber's body. They move to just under the chest figure, centred on it, from 196 to 220 down.
- **The white highlight on the giant tomato** is a patch about 100 pixels wide that burns out to white. It is at most 40 pixels wide and no brighter than `#ffd9cf`. The same holds in Shortcut Spotter, where the patch is larger still.
- Everything else: leave it.

### Shortcut Spotter

The level is a search of the whole dome, so the picture is full on purpose. It is crowded because things lie over each other, and those are mended:

- **Yusuf** stands from 320 to 420 across, turned three quarters to the camera, with the torch in the hand nearer the rack. In the sample his face cannot be seen at all.
- **The food tester on its stool** moves away from Yusuf's legs to the front of the trolley, from 200 to 270 across and from 345 to 430 down, and the giant tomato sits from 30 to 230 across.
- **The words "Dibber's logbook"** stand over the left end of the strip, from 300 to 480 across, at least 24 pixels clear of the action button.
- **The two arrows on each logbook picture** are each at least 22 pixels high, with the small chest figure and the small plate beside them at the same height.
- **Outside**, the solar field and the mesas are one step darker than the sky's low band, so that the rack, Yusuf and Dibber stand in front of them.
- **The tags**: see repair 3.
- Everything else, the hung tag included: leave it.

### Reward Remix

- **Emeka** is cut by the left edge through his face. His whole head is inside the picture, at least 16 pixels from the edge: he stands from 20 to 200 across.
- **The words on the two result cards** ("kilograms", "8/10", "3/10") are about 11 pixels high. Each result card is 285 pixels wide and 112 high, its figures are 26 pixels high and its words at least 14. The cards are paper clipped to the racks, which they already are; leave their form.
- Everything else: leave it. This is the clearest picture of the ten.

### Harvest Trial

- **Pilar** is at her tap as the brief says, but the canteen's hanging lamp lies across her head. No lamp, post or pipe is within 60 pixels of her head, and she is at least 150 pixels tall.
- **The twelve plates** are drawn as brief 5 says: twelve plate outlines in white with a dark edge along the sill, from 30 to 320 across and from 335 to 365 down, each 22 pixels wide, and not as small plates standing on the counter inside.
- **The sol counter** on its dark board: leave it. Dibber's chest, the sol board and the slate of the storm are the game's three screens, and all three are dark navy with white figures. No screen is ever yellow.
- **"Pause"**: leave it (point 14).

### The storm

It reads as a desk of cards because the cards are the only thing that can be seen clearly and the storm cannot be seen at all. The arrangement changes so that the storm is the largest thing in the picture.

- **The four people sit** on the bench behind the long table, as people at their own supper table. The top of each adult's head is at 170 down and Leila's at 195, the faces are as large as in the sample (each head at least 85 pixels wide), and the table's edge cuts them at 345. Pilar sits from 280 to 400 across, Yusuf from 420 to 540, Leila from 690 to 790 and Emeka from 810 to 930. The gap from 540 to 690 is kept clear on purpose.
- **The window** runs from 250 to 940 across and from 40 to 300 down, as before. Above the heads, from 40 to 170 down, it is clear for its whole width.
- **The dust wall** fills the window from its left edge to 700 across. Its top edge is hard and stepped in blocks, at 40 down at the left and falling to 150 down at 700, and from 700 to 940 the clear evening sky is still seen, so that the wall reads as a wall that is coming. It is dark rust `#8a4a32` with rolled blocks of `#b5694a` on its face, and no part of it has a hue above 30 degrees. It moves slowly to the right.
- **The Garden Dome** is seen in the gap between Yusuf and Leila, from 545 to 685 across and from 120 to 215 down. From outside it is not a pale lattice: its panes are filled with a green glow (`#3fae5a` at the middle, with magenta lamp bars), its ribs are white, and it is the brightest thing in the window.
- **The speech buttons** stand above the heads, from 125 to 160 down.
- **The eight cards** are 176 by 86 each (point 9), in two rows of four, each row leaning on a low board. The far row runs from 250 to 972 across and from 348 to 434 down, and the near row from 250 to 972 across and from 440 to 526 down, with gaps of 6 pixels.
- **The pantry shelf** runs from 985 to 1250 across and from 60 to 300 down, and **the twelve plates** from 985 to 1250 across and from 320 to 420 down.
- **The action place** is from 990 to 1130 across and from 440 to 512 down, and **the slate** from 1140 to 1255 across.
- **An empty hook of the Frame** is a white hook and nothing more. It has no grey panel, which reads as a drawer. While a card is held, each empty hook shows a yellow dashed outline of 150 by 75 as the place where the card can go.
- The Frame, the words "Counts most" and "Counts least" and the earlier tries: leave them.

Brief 6 is changed to these figures.

### The Studio

- **The camera** looks down across the floor much less steeply, so that the horizon lies in row 110 of the picture (`hor: 110`), and it stands higher if need be so that the farthest row of floor tiles is still at least 36 pixels deep. If both cannot be had, the floor has one row of tiles fewer; the horizon stays.
- **The sun** is a white disc 14 pixels across at 620 across and 64 down, inside a halo of blue about 170 pixels wide (`#79b4e6` fading into the tan of the sky). Dibber hangs at 800 across or further right, and the string of lights and the bunting hang below 120 down, so that nothing crosses the sun.
- The shelf of tiles, the basket, the Frame, the two cards, the tank and the three buttons: leave them where they are.

Brief 7 is changed.

### The dome map

- **The ground is the wrong ground.** See repair 1.
- **A sign that is not open** is no longer a flat white board, because a white board is a box round something that cannot be pressed, and a child cannot tell why some signs are yellow and some white. It is the level's name in white words with a thin dark edge, 16 pixels high in bold, with the same thin line to its place and a white dot 8 pixels across at the line's end. It still rocks under a click, and Florence still says what has to be done first. So the map has one rule that a child can see: a yellow board can be played, and plain words cannot yet.
- **The dome does not read as a green jewel.** Seen from the map's height, each rack that the record says is planted shows as a block of leaf green at least 40 pixels wide with its magenta lamp bar above it, and the panes of glass carry a pale blue-white sheen (`#dfeef0` at 25 per cent), so that the dome is glass and not a wire cage.
- The yellow boards, their ticks, the corner button and the row of three buttons: leave them.

### The cast

Noor, Mei with Gerald the fern, Idris and the five guests appear in no picture, so they cannot be approved. Before the canteen part of level 5 is built, the dome's builder delivers one picture at each size of all twelve people at the canteen table, each at least 150 pixels tall. Noor has two dark plaits, reading glasses on a cord and the white jumper with the base's stripe. Mei has the green cardigan, with Gerald in a pot beside her plate. Idris has the orange hoodie. They are the same three persons as in sample 5 of Mars Base's hab (`../../mars-base/hab/pictures/sample-5-1280.png`), and the picture is judged beside it. Emeka already agrees with that picture: grey hair, a grey beard and blue overalls over a cream shirt.

### Agreement with the other Mars games

- The sky agrees with Mars Landing and Mars Base: salmon and butterscotch by day and blue at the sun in the evening.
- The ground does not agree. See repair 1.
- The people are of the same build and the same faces as the other two games'. Leave them.

## 4. What must be repaired before any level starts

These five are made in `dome/` by the dome's builder. Then four pictures are taken again at both sizes (Greenhouse Tuner with the best care, Greenhouse Tuner with every control at 4, Biggest Tomato Challenge and Shortcut Spotter) with the colour check, and the main session looks at their contact sheet before the builder of level 1 starts.

1. **The ground is Striped Shelf.** The Garden Dome stands on Striped Shelf (the agreement, sections 2.1 and 4.4), which is dark cocoa-brown crossed by pale wind stripes, and not bright rust. Inside the plot of 30 squares by 22, the ground is `#6b4636` with ragged pale stripes of `#d9b79a`, each one or two squares wide, running from south-west to north-east, four to six of them across the plot. Beyond the plot the far plain and the mesas stay rust (`#b5553a`) and pale with distance, and the low banded cliff of Longridge behind the base is `#7a3f2e` and `#5e3226` in layers. This is used in `outside()` and in `plot()` for the map. It also sets the green and the white of the dome against a darker ground, which is the game's look.
2. **The plants pass the colour check as it is.** (a) The three leaf greens are moved towards blue-green until no lit or shaded leaf in the two Tuner pictures measures a hue under 75 degrees; they are moved no further than a hue of 150, so that they stay leaf green and are never the teal of the tanks' lines. (b) A withered or burnt leaf is rust-brown with a hue from 15 to 30 degrees, for example `#8a5a3a`. (c) A "yellowed" leaf is pale straw-green with a saturation of 35 per cent or less, for example `#c9c98a`, and is also smaller and drooping, so that its state is a shape as well. (d) Dusty glass and the dust in the air have a hue of 30 degrees or less. The check must pass at 0.05 per cent in all ten pictures at both sizes. If a picture still fails after these four changes, the builder changes nothing more and reports the picture with a cut-out of the place.
3. **Yellow on a pressable thing ignores the scene's light.** A yellow ring, handle, tag, tile, bead or card edge in the picture measures a hue from 40 to 50 degrees and a brightness of 85 per cent or more in every light of `LOOKS`, the blue of sol 26 and the storm included. A dragged tag or card has the button's dark edge, 3 pixels wide.
4. **People face the child.** `crew()` stands each person turned three quarters to the camera unless a pose says otherwise, and turns the head alone, by up to 50 degrees, towards what the person looks at.
5. **The giant tomato's highlight** is at most 40 pixels wide and no brighter than `#ffd9cf`.

## 5. What can wait for the level that uses it

Each is made by the builder of that level from the figures in part 3, except where the dome's builder is named.

- **Level 0:** the camera's turn, the tank out of the picture, the two trays of lettuce seedlings.
- **Level 2:** the place of "Dibber's score"; each of the three other runs starts from the care card.
- **Level 3:** Yusuf's place, the food tester's place, the logbook's label and arrows, the darker far ground.
- **Level 4:** Emeka's place and the size of the result cards.
- **Level 5:** Pilar clear of the lamp, the plate outlines on the sill, the mark for water without a dash. Before its canteen part, the dome's builder delivers the picture of the cast.
- **Level 6:** the whole new arrangement of the storm. Before this level starts, the dome's builder remakes `stormWall()` and the dome as seen from outside to the figures above and delivers one picture at each size, which is judged first.
- **Level 7:** the camera and the sun. Its builder takes one test picture at each size before anything else and stops if the farthest tiles are under 36 pixels deep.
- **The joined game:** the signs that are not open and the dome's glass and green on the map. The ground of the map is repair 1 and does not wait.

## 6. Documents changed with these answers

- `../levels/0-opening/BRIEF.md`: the picture.
- `../levels/2-biggest-tomato-challenge/BRIEF.md`: where the three other runs start.
- `../levels/3-shortcut-spotter/BRIEF.md`: the plates arrow, Yusuf and the food tester.
- `../levels/5-harvest-trial/BRIEF.md`: the mark for water in step 9.
- `../levels/6-storm-season/BRIEF.md`: the picture, and the two results of the impressive cards.
- `../levels/7-greenhouse-studio/BRIEF.md`: the camera.
- `../DIRECTION.md`: the ground in section 4, the signs in section 7 and "Pause" in section 12.
- `../WORDS-NEEDED.md`: a new last section, "After the dome's sample pictures".
