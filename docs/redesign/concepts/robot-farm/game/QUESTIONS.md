# Robot Farm, the whole game: choices made where the direction is silent

These are the choices I made while joining the seven levels, wherever DIRECTION.md and BUILDER-RULES.md did not say what to do. In each case I chose the smallest thing, or followed the joined Sky Routes game. The owner may change any of them.

1. **The map camera.** The farm module had no map camera, so I made one as section 7 of the direction describes: a high corner in the south-west, looking north-east across the yard. It stands at (-16, 40, 50) and looks at (10, -6, -6), with a field of view of 50 degrees, and it sways by three degrees over eighty seconds. From there Long Field fills the near left, the barn, yard and house sit in the middle, and the greenhouse, terraces and orchard lie to the right.

2. **The picture books on the notice board.** The notice board is on the barn's east wall, which cannot be seen from the south-west. The books are therefore shown as one yellow plate, "Picture books", standing at the board's place. It can be clicked, so it is yellow. It opens a card with one page for each robot the child has trained, made with the Harvest Supper level's own `pages()` and `example()` code, which I imported and did not change. The books stay in the game's record only; nothing new is stored.

3. **People, robots and animals are 2.2 times their size on the map,** so that they can be seen from the high camera. Sky Routes did the same (three times there). Even so they are small; see NOTES.md.

4. **The signs.** Each sign is a painted wooden board on a post, standing at its level's own place, with a small picture and the level's name. Open signs are yellow and nod gently. Played signs are white with a green tick and can be clicked to play again. Locked signs are grey wood with a small lock and no shadow; a click makes the sign rock, plays a knock, and Florence says in a full sentence what to play first. Where two signs would touch, a sign's post is made taller or shorter, or moved a little to one side, worked out from the window's shape each time the map shows.

5. **The time of day on the map** follows the number of levels played: dawn (6:30) after the opening, 7:30 after Training Table, then 10:00, 12:30 and 16:30 as the three summer levels are done, the autumn evening at 17:30 after New Season Harvest, and night (20:00) after the supper. I used 17:30 rather than 18:00 for the autumn evening, because at 18:00 the farm was too dark to read. Morning mist is kept thin on the map so that Long Field can be seen.

6. **The arrival of a level's mark.** When the child comes back to the map, the camera waits half a second, glides for one second to the level's place, the mark grows in over a second with a chime while the time of day moves on, and the camera glides back in one second: about 3.7 seconds in all, with nothing clickable meanwhile. The Training Table place is seen from the yard, because the barn doors face east. When the season changes to autumn, a warm wash covers the picture for about half a second while the farm changes. At night the camera only leans a little towards the place, because a close view was too dark to see anything.

7. **How each mark is drawn** (from each brief's "On the farm map"). Training Table: one, two or three crates of tomatoes stacked by the barn door, and Pip's book on the board. Weed Hunt: four rows of nine plants in the patch by the oak; the child's tags stand in the two nearest rows; for a cross, the crops Digby pulled lie wilted on their side beside their gaps; weeds that were left stay in the rows; a ring of sticks marks Mina's pumpkin if it was kept; Digby patrols. Crop Doctor: six potted plants A to F on a bench by the greenhouse, with none, one or two turned brown and drooping, and a blue ribbon on each plant the child chose to watch. Water Predictor: each terrace bed is shown dry, well or flooded from the beds Drip watered on Sunday and what each bed really needed; a small rainbow shows over the terraces for about seven seconds each minute in daylight. New Season Harvest: the market truck stands at the farm gate with the child's number of crates. Harvest Supper: the long table in the farmyard, the people round it, the robots resting in the shed, and the truck's lights going away along Farm Road about once a minute.

8. **Before a level is played** the farm shows how it started (direction section 5): two sickly plants by the greenhouse, dry beds on the terraces, and the robots waiting in the shed.

9. **The music.** The direction places three of the owner's four Eco Town pieces: Flowerbed Fields on the map, the opening and New Season Harvest; Summer Park in Training Table and Weed Hunt; Summer Sunday, quieter, in Crop Doctor, Water Predictor and Harvest Supper. The task asked for two pieces to be reused, but the direction names three, so I followed the direction. The table of pieces and volumes is at the top of `game.js`. The owner has not chosen music for Robot Farm.

10. **The bar above a level** holds only "Farm map" and "Music on" or "Music off", as in Sky Routes; the level shows its own corner chip, name and placeholder label. The opening of a new game fills the whole page with no bar, as Sky Routes does.

11. **"Start a new game"** asks first, in a full sentence, and offers "Yes, start a new game" and "No, keep my game". Yes clears the record and opens the opening. **"AI Lab start page"** goes four folders up, as City Streets and Sky Routes do.

12. **"Play again" inside a level** is hidden by the game while the level is played inside it, as Sky Routes does, so that the only way on is "Back to the farm map".

13. **The words on the map are mine and are placeholders,** made from the same record as the picture (BUILDER-RULES.md section 10). They are listed in `florence()` and `whyLocked()` in `game.js`.

14. **Port.** The task gave port 8818 for the joined game; DIRECTION.md section 13 gives 8848. I used 8818, as the task asked.

15. **Repair round, 7 December.** The signs on the map now keep every place of the child's work clear (the crates and books at the barn, Long Field, the greenhouse, the water tower and beds, the supper table, the market truck, and every place a robot or person can stand), whether or not it has been played yet, and they keep one placement for each size of window, so they no longer move between visits. Florence's band on the map keeps one height for the same reason. The dawn mist is not shown on the map, because from this height it read as a hard-edged white slab over Long Field.

## Questions from the proud test (8 December 2026)

16. **The first screen assumes that the earlier games were played.** The opening's first screen says, in Florence's band, "Your drones are flying safely over Sky Routes. Now a farm to the south-west needs your help. Press the button to fly there.", and the world map behind it marks Eco Town, City Streets and Sky Routes "Finished". A child who opens Robot Farm without having played those games is told something that is not true for them. I have not changed the sentence or the marks, because they are words and a story decision.

    What the direction says: section 6 says "The game opens on the world map of twelve games with Eco Town, City Streets and Sky Routes shown as finished", and that the air taxi is "in the child's own fleet colour (read from the Sky Routes record, orange if there is none)". The opening's brief (`levels/0-opening/BRIEF.md`, step 1) gives the sentence word for word and says the world map shows the three games finished. So the direction plans for a child who comes from Sky Routes, and it already allows for a missing Sky Routes record in one place only (the taxi's colour). The opening does not read any earlier game's record at present: it shows the three games as finished for everyone and the taxi is orange.

    The options, for the owner or the director to choose:
    - (a) Keep it as it is, because in the six-week plan every child reaches Robot Farm after the first three games. It stays untrue for a child who starts here, for example a club that runs the parts out of order.
    - (b) Read the records of the earlier games on the device (as the taxi colour was meant to), mark only the games that were really finished, and show the present sentence only when Sky Routes was finished. Another, plainer sentence would be needed for a child who has not played Sky Routes; a writer would have to write it.
    - (c) Use one sentence for every child that does not say what the child has done, and show no "Finished" marks at all. This also needs a writer for the new sentence.

    I recommend (b), since the direction already reads the Sky Routes record for the taxi; it needs one new sentence, which I have not written.

17. **Things a proud builder would change that are not mine to change.** Kept here so that they are not lost; I did not do the first two.
    - In New Season Harvest, at the result in the orchard view, the yellow plates of the ripe apples left on the tree stand over the heads of two people further down the row. Moving people or plates in that view changes the staging that the brief sets out ("let the people stand at the edges until they act"), so I have left it for the level's director.
    - In Weed Hunt the camera looks straight down on Kit and Mina, so at the start and the result they look as if they were lying on the soil. The brief puts the camera straight down through Digby's scanner, so changing it is not mine to do.
    - In Water Predictor, the name board "4 Strawberries" at the left of the lower beds runs off the left edge of the picture at 1280 by 720, so its first letters could not be seen. This one is a fault, not staging: I moved the camera half a unit to the west (it still stands and looks where the brief says) and checked the result in the next whole play, because the Mac refused the level's own picture script.

## From the proud plan, round 1 (8 December 2026)

These are the items of `PROUD-PLAN.md` round 1 that I could not build or tune so that they pass. Each one needs a decision from the director. The pictures are in `pictures/plan-r1-final/play/` unless another folder is named.

18. **M3: the Harvest Supper sign stands too far from its place.** On the farm map the foot of the Harvest Supper sign stands about 144 to 153 pixels from the place it names, more than the plan's 90. Moving it nearer puts it over the barn or over another sign's clear box. Should the sign move onto another building, or may the limit be larger for this one sign?

19. **M1 and U1: the moon is out of view.** On the night map, and in Harvest Supper's good night, the moon stands outside the camera's view, and the stars are hard to see on the night map. Bringing it in means moving the moon or the camera, and both are set by the direction. Where should the moon be?

20. **H1: the children in Weed Hunt.** With the plan's camera (pitch 40 degrees, field of view 40) Kit is about 150 pixels tall but Mina only about 125, below the 150 asked for. Making them larger cuts their feet at the bottom edge. Kit leans about 10 degrees and Mina about 17 degrees, against the limit of 15, and both stand over the near row of vine plants (pictures 021 and 022). May the children stand lower in the picture with their feet hidden by the vines, or may the camera come nearer?

21. **N1: Pip is small in the orchard result.** In New Season Harvest's result Pip is about 110 pixels tall, against 150 (pictures 051 and 054). The orchard camera is set by the brief, and moving Pip forward would put Pip in the clear middle the plan also asks for. Which should give way?

22. **N3: the send-off.** The plan asks for the farmhouse window in the send-off picture, but the truck drives away from the farmhouse, so a camera that follows it cannot show the window (picture 056). The truck's two tail lights are not clear at that distance, and Nell is cut by the right edge while the family wave. Should the truck drive another way, or should the window be dropped from the send-off?

23. **U1: the truck and the people at the good night.** From the plan's camera the farmhouse hides the truck for almost its whole drive (picture 072), and the people at the table are only about 60 pixels tall because they sit at the far east end. A camera that shows them at 150 pixels breaks the plan's other conditions for this view. Should the table move, or the truck's road, or the camera?

24. **D1: Joe in Crop Doctor.** At 0.95 units from Fern, as the plan asks, Joe stands outside the right edge of the picture (picture 034). Should Joe stand on Fern's other side, or nearer the middle?

25. **T1: the Training Table's board.** The eye label is now clear of the board, but the board's left end ("As…") is still hidden by the end of the Rotten crate (picture 009). Moving the board towards the middle hides more of it. May the crate move, or the board be raised?

26. **W2: the cloud bank in Water Predictor.** The Water Predictor view has very little sky, so the cloud bank shows as a thin dark strip at the top right rather than as clouds (`pictures/plan-r1-w2/play/003` and `006`). Should the camera show more sky, or should the coming rain be shown another way?

## Round 2 (the builder's questions on plan round 2)

27. **Round 2 item 1: the moon at the good night sits low.** With the plan's moon direction (6.5 degrees above the horizon) and the tuned camera, the bottom of the moon's disc is cut by the far hills (`pictures/r2-try-1/night-f-end.jpg`). The direction is not among the things item 1 lets the builder tune. May the moon stand higher, for example 8 to 10 degrees, or should the camera look a little higher?

28. **Round 2 item 2: the shade on Weed Hunt's carrots.** A carrot leaf in the oak's shade measures green 170 against 205 to 214 for a sunny leaf, about 80 per cent (`pictures/r2-try-1/weeds-h.jpg`). The plan asks for 60 per cent or less, but the shared farm's plants are barely darkened by the oak's shadow, so the two knobs the plan allows (the wash and the sky light) cannot reach it: at a sky light of 0.9 the ratio was still 94 per cent. The builder left the sky light at 1.9 and the wash at 0.2. Should the oak's shadow be made deeper (which changes `farm/`), or should the shade be shown some other way?

29. **Round 2 item 3: the truck's right tail light is behind Pip (no longer needed).** In the try picture `pictures/r2-try-1/nsh-h-send38.jpg` Pip hid the right red light. In the whole play, picture `pictures/plan-r2/056` shows both red lights, about 80 pixels apart, with Pip clear of them. Nothing needs answering unless the director wants both lights clear at every moment of the drive.

30. **Round 2 item 3: Kit at the send-off.** Kit's feet are cut by the bottom edge of the send-off picture (`pictures/r2-try-1/nsh-h-send38.jpg`), and the plan asks that nobody be cut by an edge. Only Nell's place may be tuned. May Kit stand about one unit further from the camera? Nell, now whole, also stands close to the lantern, so the lantern lights her brightly.

31. **Round 2 item 5: Crop Doctor's end faces are smaller than asked.** At the end (`pictures/plan-r2/034`) Joe's face is about 65 pixels inside the right edge and Fern's face is beside it, but each face measures about 155 pixels from chin to cap, not the 200 the plan asks. Getting 200 needs the end camera closer or narrower, which the plan does not give a value for. Which should change: the end view's distance, or its field of view?

32. **Round 2 item 7: the "Ask Grandad Joe" board's letters.** The board is now 1.4 times its size, whole, and clear of the rail (`pictures/plan-r2/011`), but its letters measure about 11 pixels high, not the 16 the plan asks. Reaching 16 would need about 2 times the size, which then overlaps "Pip's eye". May the letters be larger on the same board, or should the board grow further?

33. **Round 2 item 7, T2: the wider "Not ripe yet" board does not fit.** Making the board 1.5 times wider so that "Not ripe yet" sits on one line makes it overlap the boards beside it above the book and the crates. The plan's "step 0.05 apart" can be read as moving each board 0.05 apart or as moving them all 0.05 in all; neither clears the overlap. Which boards may move, and by how much? T2 is left as it was.

34. **Round 2 item 4: the Harvest Supper sign's order of giving way.** The plan gives an order for the sign to give way (the books plate first, then 110 pixels, then the roof). This was not built. The sign's foot was moved to the plan's point, and moving it 2 units towards the table did not bring the tile down off the farmhouse (`pictures/plan-r2/075`). The foot distances could not be measured because the measuring command was refused. This waits for the main session to run that command.

35. **Replaying a level overwrites the quiz's first answers.** In the play that goes back into levels (`pictures/plan-r2-back/`), the record after the careless replay of the supper shows `quiz: ["snowman","skipped","skipped"]`, while after the first play it was `["snow-cabbage","crop-pulled","ask"]`. The owner said the child's first answers may be kept. Nothing about the quiz was changed this round. Should a replay keep the first answers?

## Repairs after the release of 9 December (items 8, 9 and 10 of round 2)

36. **M4: which bench Fern rolls along.** The plan says "3 units along the plant bench by the greenhouse". Fern's work place on the map is inside the greenhouse, in the aisle between its two long benches (x 24, z 0.5), while the six potted plants of Crop Doctor's mark stand on a separate bench outside the door (x 16.2). Moving Fern out to that bench would change where Fern stands, so the builder kept Fern at its place and rolls it along the greenhouse's own bench, from x 23.2 to x 26.2, stopping 3 seconds at each of the three plants there (x 23.2, 24.7 and 26.2). Should Fern instead stand and roll beside the potted plants outside the door?

37. **M4: the ends of the paths that the plan does not give.** The builder chose these, and each can be changed in one line of `walkers` in `buildMarks` in `game.js`: Pip rolls from its place south along the barn doors (z -14.6 to -10.6), away from the crates by the door; Digby stays beside the nearest row, as his old patrol did, from x -35 to x -26; Drip stops 1 unit short of the edge of the bed nearest the water tower; Nell walks from the porch (19.2, -16.2) towards a point in the yard at (14.0, -9.0), about 9 units, because the plan gives no length for her walk (first (12.5, -13.0), which lay wholly under the Harvest Supper sign). Any of these is shortened by the game where it would pass under a sign's board, and a path that starts under a board begins at its first clear point.

39. **M4 and item 4 together: Fern and Nell stand under the Harvest Supper sign.** While Harvest Supper is locked or open, its sign stands high over the farmhouse (point 34, still open). Fern's work place in the greenhouse and Nell's porch both lie under it on the screen, so the rule "no figure walks under a sign's board" leaves both of them with no path at all. Moving Nell's yard end to (14.0, -9.0) did not change this (`pictures/repairs-r2-3`, log "nell on 0 (meets Harvest Supper)"), so both stand still on the map before the supper. Once point 34 is settled and the sign comes down nearer the supper table, both will walk their whole paths without any change to the code. Until then, should Fern and Nell stand still, or may their paths change (for example to the bench of potted plants outside the greenhouse door, point 36)?

38. **W4: "it must not grow while the child holds a flag or a probe".** In Water Predictor the child never holds a flag or a probe: a bed is clicked and its choices open. So nothing else stops the diary growing. If the director meant something else by "holds" (for example while a bed's two choices are open), it can be added as one more condition.

## Closing the open items (9 December)

40. **Item A: the Training Table tile is pushed off the barn at 1280 by 720.** With the plan's first values, the locked Harvest Supper board stands where it should (`pictures/closing-1/play/018-map-after-1-training-table.jpg`, board x 605 to 776, y 140 to 200, two lines, post in the yard). Earlier, though, the played Training Table tile stood just there, over the barn (`pictures/repairs-r2-3/play/018`), and its name opens to the right under the pointer. That opened box would now lie over the new board. So `unclutter` moves the tile to the barn's south-west corner, 166 pixels from its place (`signFeet` [166, 22, 88, 88, 57, 74]). Condition 6 of the proof is then not met on this one map, and `clash` is empty. At 1366 by 768 the tile stays within 90 pixels (87). The plan's fallback ladder is set off only by a clash or by condition 4, not by condition 6. The nearest thing it allows is rung 2 (dx 6 and -1.5 and height 16 for this sign, and a limit of 110 pixels), which may let the board move east and give the tile its place back. The builder tried rung 2 only by address (`?wraprung=2`, `pictures/closing-2/`). Every measure came out the same as with the first values, to the pixel. Either rung 2 changes nothing, or the address option did not reach the placement; the builder did not find out which. **Settled by the main session (9 December).** It looked at `pictures/closing-2/closing/map4-1280x720.jpg` and decided that the first values stay and rung 2 is not built. In that picture the Training Table tile stands clear and readable on its post by the barn's north-west corner, and nothing looks out of place. So condition 6 is not met at 1280 by 720, and the main session accepted that from the picture. The Training Table sign stands 166 pixels from its place on the map after Training Table, 183 on the maps after Water Predictor and before the supper, and 147 on the finished map. The Crop Doctor sign stands 91 pixels from its place on the maps after Water Predictor, before the supper and at the end, at both sizes, which is one pixel over and also accepted. The address option was removed again, so the game has only the first values.

## The engagement round (1 January 2027)

41. **RF-2: how often Pip's light is shown.** The light from a tomato to its example is shown for the first four tomatoes and for every wrong one, and it overlaps the last 0.4 seconds of the ride, because there is no free time between two tomatoes. Should it be shown for every tomato, although the test would then be longer?

42. **RF-5: the weed's own camera.** The giant weed stands in its own camera before the last scene, because in the last scene the people and the weed cover each other. This adds up to 8 seconds when the child does nothing. May it stay?

43. **Water Predictor: the held probe.** The probe is pushed in on every bed, so a child who looks at all the beds does it about ten times. Nell does it after 3 seconds of waiting. Should only the first beds ask for the child's hand?
