# "Tap" changed to "click" in the Eco Town levels

These are the sentences in the Eco Town levels that a child reads and that still say "tap". The games are played with a mouse, so each one now says "click". Nothing else in any sentence is changed. A builder can copy each new sentence into the level file as it stands. The level files have not been edited.

The line numbers are those of the files on 31 December 2026. A sentence that holds something in curly brackets, such as ${c.name.toLowerCase()}, is filled in by the game, and that part stays exactly as it is.

Several levels list a sentence in `CUT`, so that it is taken off the screen. Where such a sentence changes, the copy in `CUT` must change in the same way, or the sentence will come back on the screen. The rows below include those copies.

No sentence a child reads says "swipe". The files in `docs/redesign/concepts/game/` have no sentence with "tap" or "swipe" in it.

## docs/redesign/concepts/levels/food/level.js

Line 8.
- Now: Tap a word for each gap.
- New: Click a word for each gap.

Line 18.
- Now: Tap a word for each gap.
- New: Click a word for each gap.

Line 31.
- Now: Tap a crate to see when it was picked.
- New: Click a crate to see when it was picked.

Line 32.
- Now: Tap a box.
- New: Click a box.

Line 34.
- Now: Tap a yellow bed to plant ${c.name.toLowerCase()}.
- New: Click a yellow bed to plant ${c.name.toLowerCase()}.

Line 35.
- Now: Tap a yellow field to sow ${c.name.toLowerCase()}.
- New: Click a yellow field to sow ${c.name.toLowerCase()}.

Line 36.
- Now: Tap a yellow shelf for a tray of ${c.name.toLowerCase()}.
- New: Click a yellow shelf for a tray of ${c.name.toLowerCase()}.

Line 39.
- Now: Tap the rain barrel to water the beds.
- New: Click the rain barrel to water the beds.

Line 39.
- Now: Tap the harvester to bring the crops in.
- New: Click the harvester to bring the crops in.

Line 39.
- Now: Tap the tank and the switch.
- New: Click the tank and the switch.

Line 40.
- Now: Tap the shed to pack it in cold boxes.
- New: Click the shed to pack it in cold boxes.

Line 43.
- Now: Tap ${['', 'one more box', 'two more boxes', 'three boxes'][n]} for the cold store.
- New: Click ${['', 'one more box', 'two more boxes', 'three boxes'][n]} for the cold store.

Line 45.
- Now: Tap a yellow bed to sow ${c.name.toLowerCase()} under the cover.
- New: Click a yellow bed to sow ${c.name.toLowerCase()} under the cover.

Line 46.
- Now: Tap a yellow shelf for a tray of ${c.name.toLowerCase()}.
- New: Click a yellow shelf for a tray of ${c.name.toLowerCase()}.

Line 47.
- Now: Tap the winter cover to pick the food.
- New: Click the winter cover to pick the food.

Line 47.
- Now: Tap the cold store to send the boxes that you kept.
- New: Click the cold store to send the boxes that you kept.

Line 47.
- Now: Tap the lift to pick the food and send it.
- New: Click the lift to pick the food and send it.

Line 50.
- Now: Tap each bed to pick the food.
- New: Click each bed to pick the food.

Line 50.
- Now: Tap each shelf to pick the food.
- New: Click each shelf to pick the food.

## docs/redesign/concepts/levels/getting-around/level.js

Line 9.
- Now: Tap a word for each gap.
- New: Click a word for each gap.

Line 17.
- Now: Tap a word for each gap.
- New: Click a word for each gap.

Line 30.
- Now: Tap one of the yellow places on the stream.
- New: Click one of the yellow places on the stream.

Line 30.
- Now: Tap the other yellow place to move the bridge there.
- New: Click the other yellow place to move the bridge there.

Line 31.
- Now: Tap a yellow square to plant one.
- New: Click a yellow square to plant one.

Line 31.
- Now: Tap one to take it back.
- New: Click one to take it back.

Line 31.
- Now: Tap a square of path, the bridge or a young tree to take it back.
- New: Click a square of path, the bridge or a young tree to take it back.

## docs/redesign/concepts/levels/land/level.js

Line 21.
- Now: Tap a word button to finish the sentence.
- New: Click a word button to finish the sentence.

Line 25.
- Now: Tap each place to look at it closely.
- New: Click each place to look at it closely.

Line 37.
- Now: Tap a home if you want to take it back.
- New: Click a home if you want to take it back.

Line 38.
- Now: You can still tap a home to move it, or change the colour of the flag.
- New: You can still click a home to move it, or change the colour of the flag.

Line 50.
- Now: Tap a word button to finish the sentence.
- New: Click a word button to finish the sentence.

## docs/redesign/concepts/levels/power/level.js

Line 11.
- Now: Tap a word for each gap.
- New: Click a word for each gap.

Line 19.
- Now: Tap a word for each gap.
- New: Click a word for each gap.

Line 22.
- Now: Tap each part of the town to bring its families home.
- New: Click each part of the town to bring its families home.

Line 39.
- Now: Tap a yellow place.
- New: Click a yellow place.

Line 39.
- Now: Tap a yellow place.
- New: Click a yellow place.

Line 39.
- Now: You can still tap a part to move it.
- New: You can still click a part to move it.

Line 40.
- Now: Tap the panel to move it.
- New: Click the panel to move it.

Line 41.
- Now: Tap the turbine if you want to move it.
- New: Click the turbine if you want to move it.

Line 45.
- Now: Tap the battery to save them.
- New: Click the battery to save them.

Line 47.
- Now: Tap a dark home to send it a bead from the battery.
- New: Click a dark home to send it a bead from the battery.

## docs/redesign/concepts/trial/trial.js

Line 21.
- Now: Tap a word for each gap.
- New: Click a word for each gap.

Line 28.
- Now: Tap a word for each gap.
- New: Click a word for each gap.

Line 34.
- Now: Tap the yellow place to lay the floor between.
- New: Click the yellow place to lay the floor between.

Line 34.
- Now: Tap a yellow place to put up the frame.
- New: Click a yellow place to put up the frame.

Line 34.
- Now: Tap a framed wall to fill it with insulation.
- New: Click a framed wall to fill it with insulation.

Line 34.
- Now: Tap a wall to close it in.
- New: Click a wall to close it in.

Line 34.
- Now: Tap a yellow place to put in a window.
- New: Click a yellow place to put in a window.

Line 34.
- Now: Tap the yellow place to put up the frame of the attic.
- New: Click the yellow place to put up the frame of the attic.

Line 34.
- Now: Tap the yellow place to lay insulation on the roof.
- New: Click the yellow place to lay insulation on the roof.

Line 34.
- Now: Tap the yellow place to lower the roof.
- New: Click the yellow place to lower the roof.

Line 34.
- Now: Then tap the yellow place.
- New: Then click the yellow place.

Line 38.
- Now: Tap the yellow place to put up the frame of the ground floor.
- New: Click the yellow place to put up the frame of the ground floor.

Line 38.
- Now: Tap the yellow place to close the walls in with boards.
- New: Click the yellow place to close the walls in with boards.

Line 38.
- Now: Tap the yellow place to lay the bricks of the ground floor.
- New: Click the yellow place to lay the bricks of the ground floor.

Line 38.
- Now: Tap the yellow place to put the inside face on the walls.
- New: Click the yellow place to put the inside face on the walls.

Line 39.
- Now: Tap a wall to put in its insulation.
- New: Click a wall to put in its insulation.

Line 39.
- Now: Tap the next wall to put in its insulation.
- New: Click the next wall to put in its insulation.

Line 40.
- Now: Tap the yellow place to lay its floor.
- New: Click the yellow place to lay its floor.

Line 40.
- Now: Tap the yellow place to lay their floor.
- New: Click the yellow place to lay their floor.

Line 41.
- Now: Tap the yellow place to lay its floor.
- New: Click the yellow place to lay its floor.

Line 41.
- Now: Tap the yellow place to lay their floor.
- New: Click the yellow place to lay their floor.

Line 41.
- Now: One tap builds the walls of this whole floor.
- New: One click builds the walls of this whole floor.

Line 41.
- Now: Tap the yellow place to lay the attic floor.
- New: Click the yellow place to lay the attic floor.

Line 42.
- Now: Then tap the yellow place to lower it.
- New: Then click the yellow place to lower it.

Line 42.
- Now: Tap the yellow place.
- New: Click the yellow place.

Line 52.
- Now: Tap the yellow plot to build the homes.
- New: Click the yellow plot to build the homes.

Line 53.
- Now: Now tap the front wall to open it, like the front of a dollhouse.
- New: Now click the front wall to open it, like the front of a dollhouse.

Line 55.
- Now: Tap that side.
- New: Click that side.
