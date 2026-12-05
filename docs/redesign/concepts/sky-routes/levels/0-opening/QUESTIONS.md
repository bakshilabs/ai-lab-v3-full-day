# Questions about the opening of Sky Routes

These are the places where the brief was silent or could not be built exactly as written. In each case I built the smallest thing that fits and wrote it here, so that the director can confirm it or say otherwise.

## 1. The bus now starts inside City Streets, and its path is longer

The owner asked that the bus leave the City Streets plot and arrive inside the Sky Routes plot, as the world map shows. The brief's path, straight north from (−115.5, −10.5) to (−115.5, −96), starts on the open road between the towns, not in City Streets. I checked the `sky` entry in `world.js` and the City Streets plot: the Sky Routes origin (−132, −84) is right, and the brief's end point is inside the Sky plot, but the start point is outside City Streets.

I changed only the path, not any timing. The path in `journey/streets-to-sky.js` is now (−52.5, 1.5) in City Streets, west to (−79.5, 1.49), north to (−79.5, −10.5), west to (−115.5, −10.51), and then the brief's own leg north to (−115.5, −96). It is about 160 units long instead of 85.5, so the bus drives faster on the same 8 seconds of ride (a peak of about 25 units a second). The two westward legs lean by one hundredth of a unit, because a leg that is exactly westward gives the engine a heading of −180 degrees, and the camera's average of two headings then swung through the bus. Is a faster bus acceptable, or should the ride be longer than 8 seconds?

## 2. Some Eco Town homes and trees are kept off the road

Because the bus now drives through the edge of Eco Town, three rectangles (`clear` in `journey/streets-to-sky.js`) keep the journey's Eco Town homes and trees off the road, so that the camera does not pass through them.

## 3. The world map

To make Sky Routes on the journey's map show the Sky Tower, the hill and the lake, I redrew it in my own files. The Festival Frenzy big top was moved a little so that it does not cover the town, the older Sky landmark is hidden, and the Sky Routes sign stands to the left of the town so that it covers nothing. The other signs were moved so that they do not overlap.

## 4. The journey engine is a copy

The engine's times cannot be set from a route file, so, as the brief allows, `journey/engine.js` is a copy of the City Streets `journey.js` with only the four times changed (3, 0.6, 8 and 0.4 seconds).

## 5. The longest wait is 14.5 seconds, and the brief asks for 12 or less

The brief says the journey takes 12 seconds and the camera then glides for 2.5 seconds to the Depot roof, and that the drones can be clicked when the camera has arrived. No control can be used in the whole of that time, so the longest wait is 14.5 seconds. I did not change either timing. Should the drones become clickable as the glide begins, or should the glide be counted apart from the journey?

## 6. Where people and signs stand

- The family on the Depot roof stand at z = −4.3, not −3.5, because −3.5 is off the edge of the roof (the roof ends at −3.85).
- The name signs of the two back drones ("Orange" and "Teal") stand beside their rings instead of under them, because under them they sat on the front drones.
- The van's counter hangs under the van instead of above it, because above it covered the drone's ring from the high view.
- The grandmother's speech sign stands to her left, because above her the drone's counter covered it at the end of the flight.
- The grandmother stands at (−61, 9, −31), beside site 1, so that the drone lands beside her and not on her.

## 7. Small things the brief did not say

- The counters say "1 minute" when they pass one, not "1 minutes".
- The circling drones fly at height 22 round the Sky Tower, which is above the top of the picture from the Depot roof as the brief sets it, so the child does not see them, or the ribbon of light, from the roof. Should the roof camera look a little higher, or should the circle be lower?
- After the journey, the kit's placeholder label ("This is a trial level. Its words are placeholders.") replaces the journey's label.
- "Play again" opens the level again from the world map, with the journey, at double speed, and is a plain button, not a yellow one, because it is not the way on.
- The family on the roof are plain figures without the yellow pack, because yellow is only for things that can be clicked.
- The bus's rails and the family's piece on the map are yellow, as they are in City Streets. They cannot be clicked.

## 8. Part B of the look and feel

- `sky-sound.js` has no `ambience` yet, so the level calls it only if it exists. It will start by itself once the district has it.
- The landing in the race is on the Hill Top green, which has no pad, so there are no pad lights to run round the rim. The landing has the rotors slowing, the shadow closing up, the ring of dust and the soft knock.
- The district has no `traffic` option yet, so I could not see it in this level.
