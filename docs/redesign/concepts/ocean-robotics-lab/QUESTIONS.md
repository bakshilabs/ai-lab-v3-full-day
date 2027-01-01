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

9. After the first judgment, a bump now happens earlier: one metre from the edge of a rock on the ridge and 1.05 metres from a bridge. Before that the camera stood inside the rock, and the feed went dark. `model-check.mjs` still brings out every result of the brief. Grebe flown low along the ridge now bumps more often.

## Answered by the judgment (`reef/JUDGMENT.md`) and carried out

1. The strips name both levers. They use the names that are already written, "Thrusters" and "Height above the seabed", with the setting under each.
2. A click on a notch's word, or on the track beside it, moves the handle there. The word does not look like a button.
3. Mele's fingers lie still and she looks at the feed while the child holds the stick.

## Choices made while the judgment was carried out, for the design agent to look at

1. The judgment asks for bright milky cones in the cloud and for a robot that keeps its heading. With the lamps pointing down, the cones ended in the mud below the picture. So the lamps are raised by about 32 degrees while Grebe drops, and the robot itself does not turn.
2. The cloud on the bed is less deep towards the eye and lower on the near side, so that Grebe can still be seen in it.
3. The stripe on the fish is orange-red in the sample scene and on the small school, and teal on the large school of the course. The judgment asks for one coloured stripe and names no colour.
4. The three bands of light now run from the surface window, which stands a little lower so that the whole disc is in the picture.
5. The battery case inside Grebe's frame is coral red as well, because it is the largest part of the body below the float.
6. The picture of a bump is now taken on the ridge, where a rock stands to one side. A bridge is struck from the front, and there the grit comes from below.

## To decide

1. Mele's hair (fault 14 of the judgment) is not changed. It is a change to how a person is modelled, and one manner for people across the six games is being decided above the builders.
2. The writer has not yet written the two short labels for the strips. When they exist they replace the lever names in `reef/panel.js`.
3. Full lamps take 7 points from the camera's reading, and the glare is no longer drawn at all. Both have to be set again when the lamp lever is built.
4. Not built yet: the help after three bumps, the three gauge cards, the tether's hum and flash, and the lamp reveal on the hoops' stripes.
