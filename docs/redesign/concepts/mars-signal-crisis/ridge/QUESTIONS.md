# Questions and small decisions of the builder of the shared place

Each point says what was done, so that no level waits for an answer. The design agent has answered all sixteen in `ANSWERS.md`; points 3, 7, 9, 10 and 12 describe the first set of pictures and were changed as it says.

## The models

1. **Signal Chase, two copies in the same minute.** In the later play the Signal House receives a copy from North Mast and one from Crater Mast at 09:16. The stronger copy is written first, and where both are as strong, the one that left first. The trail is taken as the chain of earliest copies.
2. **Relay Repair, when a field dish is used.** The brief says that a message goes by a built beam where there is one. A dish from the Signal House to the Base would then never be used while Crater Mast stands, because the Base still has its built beam. The model therefore uses a built beam only if the mast at its other end leads on to the Signal House without coming back.
3. **Colony Blackout, how long the heating is off.** With every lever at "acts by itself", the model has the heating off from 01:40 to 03:55. The brief speaks of "after an hour off". Every result of the brief comes out, so no number was changed. The writer's sentence should not name an hour.
4. **Colony Blackout, the second and third nights.** The brief gives only what they must hold, so their times were set here to agree with the writer's reports (W5.20). The second night has two winning boards that never move a lever, and the third has two.
5. **Rover Rescue, "come back to the fork".** A message that lands exactly as Tumble reaches the edge of the sand counts as in time. This gives the 35 seconds that the brief asks for, and no more.

## The pictures

6. **The map table.** The brief's own places for the Rover Garage and the Signal House are 76 pixels apart, and it asks for 84. The Rover Garage was moved 4 pixels to the right and 7 up.
7. **The dawn.** The brief asks for a dish that fills the top half of the picture, and also for five rings and three marks in the open sky in that same half. Both cannot be true. The dish stands to the right of the middle, below the line of marks, so that every ring lies on sky.
8. **The night deck.** Noor, the two clipboards, the Landing Field and the Cliff Station all fall at the right edge of the window. The Landing Field was moved left to x 985, Crater Mast and the masts keep their order, and the Cliff Station is left out of this window. A slim bar crosses the window at y 95 for the clock, and glass goes on above it, so that the sky is large.
9. **An order card on a rail** is 120 pixels wide or less, and its sentence cannot be 14 pixels tall there. A card on a rail or on the lamp shows its sender, its time, its picture and its band, and leaves out the label "From", so that the sender's name can be 14 pixels tall. The sentence is on the large form of the card (`big: true`). The level's builder needs to know where the large form opens.
10. **Mugs and visors.** Outdoors people wear helmets, and the direction also gives them mugs. They hold the mugs and never drink. The closing's breakfast in the yard needs an answer from the director.
11. **Rafi's and Dr Ilse's faces** are not described anywhere. Rafi has swept dark brown hair and a short beard. Dr Ilse has a pale grey bob and a blue cardigan.
12. **Three people at dawn.** Between x 20 and 300 three helmets hide one another. Rafi therefore kneels in front of Noor and Idris, a step lower, so that all three faces are seen. Mop's place on Rafi's boot then falls below the edge of the picture.
13. **Kite over the map table and over the dawn** is small, 90 pixels and 12 pixels wide. At dawn the yellow ring round it is what a child sees and presses.
14. **The ridge map.** The Big Dish stands at half its size there, so that it does not hide the fork of the road. The sign for Rover Rescue stands beside the ridge road where it can be seen, and not at the fork itself, which lies behind Crater Mast from this corner. Only the five names of N4 are shown; the signs for the opening, the final challenge, the creative activity and the closing are for the map's builder.
15. **The levels' cameras are in this folder.** Direction section 14 says that the shared place makes no camera. The briefs give their places in pixels, and a pixel means nothing without its camera, so `VIEWS` holds one still view for each level. A level may move its own camera from there.
16. **Files beyond the list of section 10:** `mats.js`, `sky.js`, `pics.js`, `machines.js`, `things.js` and `sets.js`. They keep each file short enough to read.

## After the repairs of ANSWERS.md

17. **The Big Dish at dawn.** The steps of 5 per cent ended at a rim about 417 pixels wide. The next step brought the dish within 12 pixels of a ring, a mark or a time. In a search on paper a dish up to about 540 pixels wide passed only with its mount sunk below the horizon, where the mount would not be seen.
18. **The clock on the map table's shelf** also moved 86 pixels to the left, because the wire that carries Kite crossed its figures.
19. **The control lever.** At the middle notch the clip on the handle covers the left edge of the notch's picture.
