# Faults in the levels found while joining them

I did not change any level or the farm. These are the faults I found when the levels play inside the whole game, and how the game works round them.

1. **The opening's world map: a sign runs off the window.** On the first screen of the opening, the sign "8 Impossible Inventions" on the world map goes past the edge of the window at 1280 by 720, so part of its words cannot be seen. It belongs to the opening level (`levels/0-opening/`). The game does not work round it.

2. **The placeholder label is 11 pixels on a short window.** Inside the game, a level is 40 pixels shorter than the window, because of the bar above it. At 1280 by 680, the level kit then makes the label "This is a trial level. Its words are placeholders." 11 pixels high in Training Table, Weed Hunt, Crop Doctor and New Season Harvest. Water Predictor and Harvest Supper set their own size and are not affected. The game works round it by adding one style rule inside the level's frame that keeps the label at 14 pixels; the level's files are not changed. The level kit or the four levels should set this themselves.

3. **Training Table: the headings on Pip's table are small.** The words "Not ripe yet" on the 3D heading boards above Pip's book are drawn much smaller than "Ripe" and "Rotten" (picture `pictures/play/009-table-opens.jpg`). They are part of the 3D scene, so the word check cannot measure them, but they look smaller than 14 pixels at 1280 by 720.

4. **Water Predictor (just reworked): no fault found inside the game.** Its sample path played through from start to finish inside the game, with the results the brief expects, no page errors and no word smaller than 14 pixels at the three sizes.

5. **Weed Hunt on a second visit** starts with no tags, and Digby asks Kit about every plant that has no tag. A careless child who tags only three plants therefore gets a clean field on the map, because Digby asked instead of guessing. This follows the brief and is not a fault, but it means a careless replay does not show weeds on the map.

6. **The levels' longest wait.** The opening and Training Table each report a longest wait of 11 to 11.2 seconds (the opening's flight, and Training Table's belt). The direction's limit for most levels is about 9 seconds; the opening's brief allows 12.
