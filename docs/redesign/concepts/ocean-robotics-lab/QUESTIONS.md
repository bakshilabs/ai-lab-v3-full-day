# Questions and changes from the builders of Ocean Robotics Lab

Each entry says what was changed from the briefs and why, or what a design agent has to decide. Nothing here has been seen in a picture unless it says so.

## Numbers changed or filled in, in `reef/pilot-model.js` (checked by `reef/model-check.mjs`)

1. The brief says that a change of height takes two seconds. The model comes within a few centimetres of the new height in about two seconds (the time constant is 0.55 seconds, and the fastest climb is 2.6 metres a second).
2. Silt thickens over about three seconds of hard flying, so that the veil is seen rolling in and is not there at once. The gully at full speed ends with the camera at about 9 out of 100 and takes 15 seconds. The ridge at steady speed ends at 100 and takes 45 seconds.
3. Below a camera reading of 60 the full lamps take away up to 7 points and not 20. With 20 the reading stood near zero for half of the gully. The lamp lever itself is not built yet, so the design agent should set this again when it is.
4. The brief says that the gully can only be flown low. Three bridges of rock across the gully make that true: they leave two metres free over the bed and rise too high to be flown over. Three rocks on the ridge make flying low there cost bumps.
5. A bump takes 0.16 of the way to a blind camera, and Grebe cannot be bumped again for 0.9 seconds.
6. The stakes turn Grebe back softly over the last 0.7 metres. Beyond hoop 3 at the greatest height Grebe is held until it comes lower, and the small arrowhead points down.
7. The battery falls by about 1 to 4 out of 100 in this part.
8. The help after three bumps ("Show me", and a corridor of 8 metres) is not built, because this task did not include it.

## Places changed on the screen

1. The height lever stands at 276 across and the thruster lever at 454, not at 330 and 420, and the desk begins at 247. The words of the notches ("Low", "Middle", "High", "Gentle", "Steady", "Full") stand whole beside each notch, and "Height above the seabed" stands on one line. There was no room for them at the brief's places.
2. The stick stands at 622 across and 441 down, so that its name fits under the pad.
3. The three gauges and the view from the side are drawn on one second screen in the room, at 954 to 1276 across and 15 to 393 down. The names of the gauges need three lines at 16 pixels, so the gauges reach 145 down and the side view begins at 167.
4. The two strips stand one above the other and not beside each other, because each is then wide enough to be read.
5. The handles under the grey covers have no names yet, because their names would tell a child about things that cannot be used.
6. The sample scene has 1.7 metres between Grebe and the garden's ground, and not 2, so that the coral and the robot fit into one picture from four metres away.

## To decide

1. The strips show the levers with the words "Full" and "Low" alone. Is that clear enough without the names "Thrusters" and "Height above the seabed"?
2. A child might press the word beside a notch in place of dragging the handle. The words are not pressable now. Should they be?
3. Mele's hand rests on the edge of the desk and her fingers tap. The brief does not ask for it.
