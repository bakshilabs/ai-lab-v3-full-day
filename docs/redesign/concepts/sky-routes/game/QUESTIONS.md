# Sky Routes, the joined game: questions for the director

These are the places where the brief could not be followed exactly, or where I had to choose something small to make the game work. I made no design decision on purpose; each one is written here so that the director can confirm it or change it. Nothing in `levels/`, `district/` or `level-kit/` was changed.

## 1. The signs are not at the exact heights of the brief

From the brief's camera, with the posts at the heights in the brief's table, the signs covered pad sites, faces, each other and the pills at the top of the picture, and the sign of Thirty in the Sky stood above the top edge of the picture. The brief says "if two would, raise one post". Raising alone was not enough: the sign of Thirty in the Sky could only go up, and it then left the picture.

So the game places the signs itself each time the map shows. Each post may stand anywhere from 9 units above the roof or ground it stands on to 36 units above the brief's height, and may move up to 16 units east or west. The game chooses the heights and shifts together so that no sign covers a built pad, a face, another sign, the step pill, the placeholder label or the two buttons at the top right, and so that no sign leaves the picture. Among equal choices the one nearest the brief's place wins. Some posts therefore stand lower than the brief says, which the brief did not allow for. At 1280 by 720 with every mark on the town, the signs were moved like this: Pilot Licence 4 lower and 16 east, Landing Pads 13 higher, Sky Rules 8 west, Make Way! 8 lower and 8 west, Thirty in the Sky 7 higher and 8 east, Your Rule Book 4 lower. Should the director prefer fixed places, these are the ones to write into the brief.

## 2. The nurse stands at the south-east corner of the hospital roof

At the middle of the roof her face sat under the sign of Make Way!. She now stands at the roof's south-east corner, still on the hospital roof.

## 3. The step pill stands at the left

The kit puts the yellow "Sky Routes" pill in the middle of the top of the picture, where it covered the signs of Sky Rules and Thirty in the Sky. On the map it stands at the left. This is only a change in `game/game.css`.

## 4. The music cannot be made quieter

The brief asks for the calmest piece "at a lower loudness" in steps 4 and 5. The shared `music.js` has one fixed loudness and no way to set it from outside, and the brief says not to change it. Steps 4 and 5 therefore play Summer Sunday, which I took to be the calmest piece without listening to it, at the same loudness as the others. The map and steps 0 to 3 and 6 play Flowerbed Fields. Either `music.js` needs a loudness setting, or the director should say that the same loudness is acceptable.

## 5. The ready-made record has no licence line

`DIRECTION.md` section 7 gives the ready-made record without the path of the first flight, so a game opened with `?map=N` or `--from N` shows no line for "Your first flight". The line shows when Pilot Licence has really been played. Should the ready-made record include a short sample path?

## 6. The red glass when the record has no painted squares

Where a record has zones but no list of painted squares, the game shows the squares of each zone that is switched on (the school, the lake and the aeroplanes). Sky Rules always writes the painted list, so this only matters for older records.

## 7. The opening is given "Back to the town map" as its last button

The opening's last button takes the words of `?next=`, as every other level does. Its first time is part of a new game, so the child goes from the race straight to the town map. Is that the wording the director wants for the opening?

## 8. The "AI Lab start page" button

It goes four folders up from the game, as City Streets does. On the live site that should be the start page, but it has not been tried there.

## 9. The port

The brief gives port 8828. The instruction I was given later said to use ports from 8860 upward, so `play.mjs` uses 8860 (`--port` changes it).

## 10. The bottom of the map is empty land at night

From the brief's camera the town fills the upper part of the picture and the lower third is open land, which at night is a dark area. I kept the camera as written. A camera a little further north, or a little lower, would make the town larger in the picture; that is a decision for the director.

## 11. Which flight is "Your first flight"?

On the sample path, Pilot Licence writes into `licence.path` the points of the flight back to the Depot (from the Hill Top green to the Depot), not the first flight out, and the end of the list is many points of hovering above the Depot pad. The map draws whatever `licence.path` holds and labels it "Your first flight". If the line should be the first flight, Pilot Licence would have to write that flight's points; this is for the director and the Pilot Licence builder, not something the game can change.

## 12. The line of the first flight is hard to see on the map

The line runs high over the middle of the town, where the signs of Sky Rules, Thirty in the Sky and Your Rule Book also stand, so much of it is behind the signs. Its label now slides along the line to the first place that no sign covers. A thicker line, or one drawn lower, would be a decision for the director.

## 13. The Sky Tower's beam on the night map

At night the shared town turns a pale beam from the Sky Tower (`district/district.js`, the beam). From the map's high camera it reads as a large pale tube lying across the town beside the Your Rule Book sign (`pictures/play/18-map-after-thirty-in-the-sky.jpg`). It belongs to the shared town, so I have not changed it. Should the map hide the beam, or should the shared town make it fainter when seen from high above?

## 14. People who stand beside a sign

The nurse and the grandmother stand right beside the Make Way! and Landing Pads signs, so wherever their speech sign is placed while the pointer rests on them, it covers part of a sign until the pointer moves on. The game now puts it where it covers least. Moving the people or the signs further apart would be a change to the brief's places.

## Answers from the director to questions 10 to 14 (carried out)

The director answered questions 10 to 14 after looking at the contact sheet, and the answers have been built (`NOTES.md`, "The director's rework"). For question 10, the camera is lower and closer, so the town fills the picture at every time of day, and it drifts very slowly. For question 11, the Pilot Licence builder is asked to store the first flight out, without the hovering, in `licence.path`; the map draws whatever it holds and trims runs of points that do not move. For question 12, the line is now a thick glowing ribbon in the fleet's colour. For question 13, the Sky Tower's beam is hidden on the map only. For question 14, the people were moved and the signs' places were kept.

## 15. Landing Pads played again after Thirty in the Sky

The brief says that where `fleet` holds copies of the pads, the map uses those. So when the child plays Landing Pads again after Thirty in the Sky and moves a pad, Landing Pads writes the new pads into `pads`, but the map keeps showing `fleet.pads`, and no pad moves (in run 8 the record went from pads 1, 6 and 3 to 1, 3 and 7, and the map did not change). The brief's play script asks for a picture of the map "with the pad moved". Should the map use the newer of the two, or should the child be told that the fleet keeps the pads it flew with?

**Answered (director):** the map always shows the child's newest choice. This is built (`NOTES.md`, "Repairs after the independent reviewer's play").
