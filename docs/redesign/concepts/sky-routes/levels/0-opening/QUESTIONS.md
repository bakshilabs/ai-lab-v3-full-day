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

## 5. The longest wait (answered by the director's decision 1)

The director decided that the four drones can be clicked from the moment the glide to the roof begins, so the longest wait is the 12 seconds of the journey. The level now does this, and the counts show 12.

## 6. Where people and signs stand

- The family on the Depot roof first stood at z = −4.3, because −3.5 is off the edge of the roof. In the director's new roof view (decision 2) they stood in front of the drones, so they now stand in the back right-hand corner of the roof, at x = 43.9 and z from −11 to −13.4, facing west towards the drones.
- The four name signs stand in a diamond round the drones (Orange above its drone, Teal and Purple to the right, Pink to the left), because in the new view the drones overlap on screen and a sign under each drone sat on the next one.
- The van's counter now stands above the van again, because the high view is gone.
- The grandmother's speech sign stands to her left, because above her the drone's counter covered it at the end of the flight.
- The grandmother stands at (−61, 9, −31), beside site 1, so that the drone lands beside her and not on her.

## 7. Small things the brief did not say

- The counters say "1 minute" when they pass one, not "1 minutes".
- After the journey, the kit's placeholder label ("This is a trial level. Its words are placeholders.") replaces the journey's label.
- "Play again" opens the level again from the world map, with the journey, at double speed, and is a plain button, not a yellow one, because it is not the way on.
- The family on the roof are plain figures without the yellow pack, because yellow is only for things that can be clicked.
- The bus's rails and the family's piece on the map are yellow, as they are in City Streets. They cannot be clicked.

## 8. Part B of the look and feel

- `sky-sound.js` has no `ambience` yet, so the level calls it only if it exists. It will start by itself once the district has it.
- The landing in the race is on the Hill Top green, which has no pad, so there are no pad lights to run round the rim. The landing has the rotors slowing, the shadow closing up, the ring of dust and the soft knock.
- The district's `traffic` option has now landed, and this level keeps its default (on), so buses, cars and cyclists move on Tower Road and Long Street in every picture of the last runs.

## 9. Carrying out the director's decisions (5 December 2026)

- **The roof view.** No view from the Depot roof shows both the four drones at a good size and the whole Sky Tower with the circle round it: every view I measured needed a field of view of between 63 and 76 degrees. I chose an eye at (48.7, 9.4, 0.9), east of the drones, looking at (35.85, 10.8, −14.36) with a field of view of 74 degrees. The drones are in the lower half and the tower, the circle and the ribbon in the upper half, clear of the title pill, but the drones are smaller than in the brief's view. The circle was lowered from height 22 to 16 and its radius cut from 14 to 10, as decision 2 allows. The circling drones are drawn at 1.7 times the usual size and the ribbon is thicker and stays lit for 1.5 seconds before it fades, so that the change of colour can be seen in a picture.
- **The race.** The wide view is at (14, 38, 46) looking at (−10, 2, −19) with a field of view of 60 degrees, reached in a 2 second glide. I widened it from 48 degrees, first to 56 and then to 60, because at 1024 by 768 the hill and the Depot touched the edges of the picture, a click on the drone missed, and the drone's counter was cut by the right edge. The drone's camera is 10 behind and 5 above, the van's 11 behind and 5.5 above, both eased. After an arrival the camera stays for 1 second and glides back to the wide view in 1.4 seconds if the other is still to be sent. When both have arrived it glides to a view of the hill from the north-west, at (−78, 22, −50) looking at (−53, 7, −37), which shows the grandmother, the drone and the van together.
- **The van's ride** was 8.5 seconds instead of the brief's 11, so that the longest wait in the race (the ride, the stay on the arrival and the glide back) is under 12 seconds even on a slow machine. After the independent review it is 5.5 seconds (section 10). Its counter still runs evenly to 14.
- **The van's last stretch.** On the last fifth of its ride the camera eases out to the hill view instead of staying behind the van, because behind the van the roofs of the Hill Homes filled the picture.
- **A fault in the brief's road for the van.** The van's last leg, west along z = −42 from x = −36 to (−50, −42), is not a road: it runs through two of the Hill Homes squares (columns 7 and 6 of row 4), and the van ends inside a home, nose first through its wall. This is visible in the last picture. I have not changed the route, because it is the brief's. Should the van stop at the top of Hill Road at (−36, −42), or should its last leg go round the homes?
- **The edge tags.** While one is followed, the other's counter is a tag on the edge of a frame that keeps clear of the pills at the top, on the line from the middle of the picture towards it, with a small pointer just outside the tag pointing that way. The grandmother's speech sign is hidden while the camera rides behind one of the two, and shows again in the wide and hill views.
- **The sparks** open 2.2 units in front of the thing pressed, towards the camera, and their size grows with the distance from the camera, so that they read the same on the roof and in the wide view. There are twelve of them, they are drawn over everything else, and they last 0.7 seconds.
- **The cloud** is a heap of white blocks about 22 wide round the middle of the glide's arc, and a white veil over the picture thickens as the camera passes through it and clears behind it.
- **The circling drones** have a short trail behind them, from the district's new `trail` option, and the race drone has a longer one, so that the path of the flight can be followed.
- **The longest wait at double speed.** In the repeat run at double speed (`--again`), the script measured 14.2 seconds once. The level's own times at double speed are half those at normal speed; the extra time comes from the software drawing on this machine, where each frame takes longer than the level asks for. On a classroom computer that draws with its graphics card this should not happen, but I could not check that.
- **The proud test, round 1 repairs.** The cloud is now puffs of white blocks at the sides of and above the camera's path, none below it, because the camera looks down at the town as it passes; the veil is clear in the middle. In the last view of the hill her sign moves to her right so that it no longer covers the drone that has landed beside her, and that view's camera moved 4 units to its right, to (−79.8, 22, −46.4) looking at (−54.8, 7, −33.4), so that the sign fits at 1024 by 768. The van has back doors, windows, tail lights and a bumper, because from behind it read as a box.

## 10. The repairs asked for by the independent review (6 December 2026)

These are the repairs listed for the opening in `../../REVIEW-independent.md`, as carried out. Where a repair left me a choice of a number or a place, I write the choice and the reason here, so that the director can change it.

- **The first picture of the journey.** The map's camera is closer (450 units in place of 540, looking at a point a little further north), so that the island fills about two thirds of the picture. Four signs of the southern towns were moved north so that all twelve signs still fit.
- **The sky at the end of the journey.** Seven orange drones and one orange sky taxi cross the sky between the Glass Towers and the Sky Tower at heights from 16 to 28, half going east and half going west. Each is placed by where it is at 11.5 seconds, so that the picture at 11 seconds shows them all. They are drawn at their true size, because the camera is low and looks up at them; decision 3 asks for larger craft only from a high camera.
- **The family on the Depot roof.** They now stand 1.2 units nearer the camera along the right-hand edge of the roof, just behind the sign "Teal", and are drawn 1.4 times their size, so that they stand about 80 pixels tall. I chose to draw them larger, in the spirit of decision 3, because no place on the roof that is near enough to make them 80 pixels tall at their true size leaves the drones and their names clear.
- **The family on the Hill Top green.** At the end they stand on the green in front of the landing place and to the left of it, facing the grandmother and the drone, drawn 1.9 times their size, which is a little smaller than the grandmother (she is drawn 3 times). They appear only when both have arrived, because during the race they would stand in the way of the van's camera.
- **One time board.** When both have arrived, the two counters above the van and the drone are taken away and a small white board at the top left, under the corner chip, shows the same two lines, "Drone: 2 minutes" and "Van: 14 minutes". The grandmother's sign is raised by 0.7 units so that it stays clear of her head.
- **The van at double speed.** The van's ride is 5.5 seconds, half the brief's 11, while its sign counts up to 14 minutes. The drone's flight stays at 5 seconds, so the van still arrives later than the drone would if both were sent together, and the difference is felt in the numbers.
- **Florence's bubble.** In this level the bubble is 60 per cent of the width of the window, and the buttons share the rest of the band. This is a rule in `level.css` only; the kit is not changed.
- **The corner label.** The journey's label now says "This is a trial level. Its words are placeholders.", as the director's decision 8 asks. The brief still has the older words.
- **Two repairs found by my own runs after the review.** The craft that cross the sky at the end of the journey are taken away when the race begins, because their lines carry them over the hill, where one passed in front of the grandmother. Once the drone has landed, its time in the wide view stands to its right, so that it no longer lies over the grandmother's sign, which is to her left.

## 11. The director's decision on the van's end (6 December 2026)

The director decided that the van must not end against a Hill Home. Its ride now ends at the kerb on the last road square before the homes, on Hill Road (column 8, row 6), on the side nearest the Hill Top green. When it stops, its parcel makes a short hop in an arc up to the grandmother's feet, inside the same time. The van's 14 minutes and every word stay the same. The camera behind the van rides 8 units above the road instead of 5.5, so that lamps and building corners no longer pass in front of it. The last view of the hill now looks from the south, from (−40, 32, −8) towards (−47, 5, −32), so that the van at the kerb, the green, the family, the drone and the grandmother are all in one picture. The grandmother's sign now stands above her head, clear of the time board. This answers the question about the brief's road in section 9.

## 12. Repairs from the review by the reviewer who played the game (6 December 2026)

These repair faults 7, 8, 9 and 18 of `../../REVIEW-played.md`. They are repairs only. The proof pictures come from real mouse clicks at 1280 by 720, with a red dot where each click landed, and are in `pictures/played-repairs/` with a contact sheet `sheet.jpg`.

- **The van can be seen when Florence asks for it.** The van used to wait in the Depot yard, where the shop roofs hid it. It now waits on the open road just west of the crossing below the Sky Tower, at (15, 1.5), facing west, inside its yellow ring. From there it drives west along the same road and up Hill Road to the kerb as before, still in 5.5 seconds and still counting up to 14 minutes.
- **Each colour answers a click on its own drone and on its name.** The four drones' click boxes overlapped from the roof view, so a click on the middle of the teal drone could reach the purple drone's box first. A click now chooses the drone whose middle, or the middle of its ring, is nearest the pointer on the screen. Each name sign can also be clicked and chooses its own drone.
- **Florence's box is never shown empty.** In this level's own runs the box was never empty during the bus ride. A rule in `level.css` now hides the box whenever it holds no words, for example while the page loads.
- **The world map's names.** The map is drawn by the journey in this folder. "Operation Surprise" now stands further west and "Rescue Crew" a little further east, so that neither touches "Wildlife Detective" and its figure 5 is whole.

## 13. Repairs from the reviewer's second play (6 December 2026)

These are repairs only. The proof is a fresh start of the joined game with the bus ride and real mouse clicks at 1280 by 720, in `pictures/played-repairs-2/` with a contact sheet `sheet.jpg`.

- **Florence's words from the first moving frame.** The box was not empty in the page: her words faded in from nothing over 0.4 seconds, and on a slow frame at the start of the ride the box showed blank. Her words now appear at once, without the fade.
- **The picture keeps one size.** At the start and whenever the window changes size, the band is given the height that the level's longest words need, so the picture no longer shrinks when a third line appears. At 1280 by 720 the picture is now 478 pixels high throughout, which is about 50 pixels less than before on the steps with short words.
- **A click while the other one is on its way.** If the child clicks while the van or the drone is still on its way, Florence adds the placeholder sentence "Wait until the van has arrived. Then click the drone." (or the other way round), and her words go back when the other can be clicked. A click after the first has arrived, while the camera glides back, sends the other at once.

## 14. Repairs from the reviewer's third play (7 December 2026)

These are repairs only. The proof is a fresh start of the joined game, with real mouse moves and clicks at 1280 by 720, at speed 0.3 so that a click can land during the van's run on this slow machine. The pictures are in `pictures/played-repairs-3/`, with a contact sheet `sheet.jpg`.

- **The grandmother's bubble.** The last view of the hill is aimed 4 units higher, at (−47, 9, −32), so that the bubble "The road up our hill is long." stands clear of the chip at the top. The van at the kerb, the family, the drone and the grandmother are still in the picture.
- **A click during the van's run.** Florence still adds her placeholder sentence to wait. The one that waits now answers as well: the drone gives a little hop and a soft note, and the drone's tag at the edge of the picture can be clicked and gives a small wobble and the same words. The tag stays white, because it is a sign and not a button.
- **The "Sky Routes Next" sign on the world map.** It is now white with a soft shadow, it cannot be clicked, and the pointer does not change over it. It is still larger than the other signs and keeps its dark "Next" tag. The change is made in this level's own copy of the journey (`journey/engine.js` and `journey/journey.css`), so City Streets is not changed. The yellow button in the band is the only way to set off.
