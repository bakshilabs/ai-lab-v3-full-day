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
