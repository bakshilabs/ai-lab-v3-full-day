# Questions for the director: level 0, the opening

Each entry says where the brief or the direction was silent, or where a rule could not be met with the shared farm as it is, what I did, and what you may want to decide. I made no change to the story, the steps, the words or the rules.

## Places where the brief was silent

1. **Two scenes for the journey.** The farm's ground is very large and would cover the world map, so the flight happens on the world map (the shared map of `city-streets/journey/world.js`) and a dawn mist fills the picture just before the taxi lands. Under the mist the farm scene takes over and the taxi comes down into the farmyard. The flight from the press to the first possible click in the yard takes 11 seconds.

2. **The farm on the world map.** The world map's own small pale picture of the farm is hidden and a picture of the farm in full colour is drawn in its plot, from the farm's layout: the barn, the farmhouse, the yard, the shed, the greenhouse, Long Field, the beds, the pond and the orchard, on a grass base.

3. **The town signs on the map** say "Finished" on Eco Town, City Streets and Sky Routes, and "Next" on Robot Farm. These two short words come from the shared world map, not from the brief. The Robot Farm sign has a thick edge and a red-brown word "Next", but it is not yellow and cannot be pressed, because the only yellow thing on the map is the band's button.

4. **The air taxi is built in this level's folder** (`taxi.js`), in the farm's materials, because the farm has no taxi. It has a pod with a glass nose, a band in the Sky Routes fleet colour (orange unless the child chose another colour in Sky Routes), a door that opens towards the camera, four rotors, skids, a warm lamp and small navigation lights. Its soft hum is made in the level, because the farm's sounds have no hum. Both could move into `farm/` if another level needs them.

5. **The trough is moved into view** so the red apple can sit on its end. In the farm's own layout it stands behind the camera.

6. **A second crate holds the green tomato.** Pip stands on its crate marked "This way up", so the green tomato sits on a smaller crate beside it.

7. **The flag and the three robots.** The barn's flagpole and the shed are both outside the play picture, which does not move during play. When the child chooses a badge, the camera turns to the flagpole for about four seconds: the flag runs up with the badge, and the three robots (Digby, Fern and Drip) roll round the barn and stand in a row under it, each with the badge. Then the camera turns back. The brief says the robots "lean out of the shed behind"; they come round the barn instead, because the shed cannot be shown from either view. A change of badge turns to the flag again, more quickly. Please say if you would rather keep the camera still and show the flag and the team another way.

8. **The barn's digital clock** reads 06:30 and is not in the play picture, so the camera looks up at the barn during the landing, where the clock can be read, and settles down to the play view as the door opens.

9. **A click on nothing.** When the child clicks the empty yard, Florence's box gives a small shake so the child looks at her words again. The brief gives no words for a missed click, so none are added.

10. **"Play again"** is the level kit's word. It shows only when the level is played alone, after "Go to the farm map". It opens the level again at the map, at twice the speed.

11. **The example tomato goes back into Nell's basket without a plate**, because it has been taught already and cannot be shown again.

12. **The things are drawn larger than life** (the tomatoes 1.9 times, the apple 1.7 times, the ball 1.5 times) so that they read from the child's eye height and their yellow targets are large. Seen from this low camera a flat yellow plate is only a thin line, so each thing also has a round yellow disc standing up behind it, facing the camera.

13. **Pip turns a little after the badge snaps on**, so that the badge on its side can be seen; the robots' badges are on their sides in `farm/robots.js`.

14. **Pip's eye stays hidden until Pip first looks at something**, so an empty black square never sits in the corner. After that it keeps showing the last thing Pip looked at.

15. **The first action count.** The brief asks for the first action within 30 seconds of the map. The "Fly to Robot Farm" button is there at once, so the first action is possible after 0 seconds; the first click in the yard is possible 0.8 seconds after the taxi touches down, and 11.2 seconds after the press.

## Places where the brief may disagree with itself

16. **"This is not a tomato".** Step 4 says that after "This is not a tomato" the step repeats ("You can teach Pip again. Click the tomato."). "What each choice changes" says that with "not a tomato" Pip calls the red things "Not a tomato" in step 6, which would need the child to reach step 6 with that label. I followed step 4: after "not a tomato" Pip looks at the tomato again and answers from the brain ("Not a tomato!"), Nell laughs, Florence says the brief's line, and the child must teach Pip again. So in this build the child always reaches step 6 with the label "Tomato". Please decide whether the child should be able to go on with "not a tomato".

## Places where the shared farm does not meet a rule

17. **Biscuit's answer to a hover has no sound.** In `farm/alive.js` the dog wags on a hover and barks only on a click. The rule says everything answers the mouse with a small movement and a sound. The mouse script shows the wag cannot be told apart in a picture from his own breathing, so it reports Biscuit as not proved.

18. **The hens walk all the time**, so a hen's peck on a hover cannot be told apart in a picture either; a hen answers with a cluck when the pointer reaches it, which the mouse script hears only when the pointer lands on the hen and not on someone in front of her.

19. **Nell** is drawn by `farm/folk.js` with a short haircut and a broad face under the straw hat. In the pictures she may read as a man to a child. If Nell is meant to read clearly as a woman, that is a change to the shared farm.
