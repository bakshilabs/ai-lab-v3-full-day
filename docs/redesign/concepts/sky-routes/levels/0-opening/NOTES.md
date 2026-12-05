# The opening of Sky Routes: notes

This level is the opening of Sky Routes. It starts on the world map, where the family's piece stands on City Streets. The child presses "Set off for Sky Routes", and the family rides the City Streets bus out of City Streets and north into Sky Routes. The camera then glides to the Depot roof, where the child chooses the colour of the fleet from four drones. Last, the child sends a van and a drone with parcels to the grandmother on the Hill Top green and sees that the drone takes 2 minutes and the van 14. Every word on screen is the brief's own placeholder.

## How to run it

- Open `index.html` in this folder through any local server that serves `docs/redesign` (the page loads `../../../../ui/tokens.css`).
- `?journey=off` leaves the journey out. `?at=colour` and `?at=race` open those steps directly. `?speed=2` plays at twice the speed. `?next=<words>` gives the yellow button of the joined game in a frame.
- `node play.mjs` plays the brief's sample path and saves twelve pictures and the contact sheet in `pictures/play/`. It runs at four tenths of normal speed by default, so that the pictures named "3 seconds" and "6 seconds" are not taken late on a machine that draws in software. The counts are kept at normal speed.
- `node play.mjs --again` plays the sample path, presses "Play again" and plays once more choosing pink (`pictures/play-again/`).
- `node play.mjs --size 1024x768` and `--size 1280x680` play at those sizes (`pictures/play-1024x768/`, `pictures/play-1280x680/`).
- `node play.mjs --feel` takes the pictures of Part B at a tenth of normal speed (`pictures/feel/`, with its own `sheet.jpg`).
- The script serves on port 8821 and uses the pre-installed Playwright Chromium with software WebGL.

## The four counts

The last run of `node play.mjs` printed `moveOn 2`, `decisions 4`, `longestWait 14.5` and `firstAction 1`. The record was `skyroutes.v1 {"colour":"orange"}`, there were no page errors, and every word was whole and 14 pixels or more.

- `moveOn` is 2 in the run, because the run stops before the last button. With "Play again" it is 3, which is the brief's limit.
- `decisions` is 4: teal, orange, the drone and the van.
- `longestWait` is 14.5 seconds, which is over the brief's limit of 12. It is the 12 seconds of the journey followed by the brief's own 2.5 second glide to the Depot roof, before the drones can be clicked. I did not change either timing. This is question 5 in `QUESTIONS.md`.
- `firstAction` is about 1 second (between 0.9 and 1.7 seconds over the five runs), under the limit of 5.

## The brief's "finished" list

- The journey takes 12 seconds after the press, and its last picture is the first picture of `arrive` (`pictures/play/05-journey-11s.jpg` and the hand-over in the code). Passed.
- The Sky Tower's clock reads 09:00 in figures and the tower is whole in the arrival picture. Passed, although the title pill at the top of the screen sits close to the top of the tower.
- A coloured drone can be clicked about 15.5 seconds after the press (12 for the journey, 2.5 for the glide, and the 1 second the map takes to come down is inside the 12). Passed, under 20.
- The chosen colour is the colour of the circling drones and of the race drone, and is in the record. Passed in the code and the record (orange, and pink in the second run of `--again`). The circling drones are not in the roof picture; see below.
- The van and the drone can be sent in either order, and the counters end at 14 and 2. Passed in the sample path (drone first). The other order was not run by the script.
- `moveOn` 3 or fewer and `firstAction` under 5 seconds passed. `longestWait` did not pass (14.5 against 12), because of the brief's own timings.
- Every sentence is word for word as in the brief, nothing is cut, and no text is under 14 pixels, at 1280 by 720, 1280 by 680 and 1024 by 768. Passed by the script's check of every word on the page.
- The messages to the joined game are sent, and "Play again" does not show in a frame. Built as in the direction; the frame was not tested by the script.
- `play.mjs` runs with no page error. Passed in all five runs.

## What was checked and what was not

I looked at the contact sheets of the sample path and of the Part B pictures, and at five pictures at full size. I did not open every picture of the `--again` and size runs at full size; the script's text check passed in all of them. No sound was heard by a person: everything about sound is from the code only. I did not test the level inside the joined game or inside a frame. The district has no `traffic` option yet, so I could not re-check the level with traffic, as Part B asks for the last run.

## What is still weak

- From the Depot roof, as the brief sets the camera, the four drones circling the Sky Tower at height 22 are above the picture, so the child does not see the fleet take their colour, and does not see the ribbon of light either.
- From the race's high camera (90 units up), the drone, its shadow on the hill, the dust ring of the landing, the pennant and the birds are all very small. The race is readable through the two counters, but its moments of wonder are close to invisible.
- The journey's bus drives faster than in City Streets, because its path is now longer on the same 8 seconds.
- The longest wait is 14.5 seconds, over the brief's limit.
- The corner chip still reads "Welcome to Sky Routes" during the race, because the kit's place label is set once.

## Decisions the brief did not cover

Each of these is written out, with the reason, in `QUESTIONS.md`.

- The bus starts in City Streets and the path is longer, with the same timings; the westward legs lean by one hundredth of a unit.
- Three rectangles keep Eco Town homes and trees off the road.
- On the world map, Sky Routes is redrawn with the Sky Tower, the hill and the lake; the Festival big top moved, the old landmark is hidden and the signs were moved apart.
- The engine is a copy with only its four times changed.
- The family stand at z = −4.3 on the roof; the back drones' names stand beside their rings; the van's counter hangs under the van; the grandmother's speech sign is to her left; she stands at (−61, 9, −31).
- The counters say "1 minute"; "Play again" is plain, reloads from the map at double speed; the kit's placeholder label follows the journey's label; the family wear no yellow.

## Part B of the look and feel

Part B was applied in this folder only, in `feel.js`, `level.js`, `level.css` and `index.html`. It changes no word, step, rule or count. The pictures are in `pictures/feel/` (see `sheet.jpg`).

- A camera move caught half-way shows a smooth path and no step change is a cut. Passed for both glides: `01-glide-to-roof-half-way-through-the-cloud.jpg` and `06-glide-to-high-view-half-way.jpg`. Both moves ease in and out. The roof glide arcs upwards by 16 units. When it has nothing to do, the camera drifts a quarter of a degree to each side, so that it swings through half a degree in 9 seconds and back in the next 9. I read Part B's half degree as the whole swing.
- A press on a thing in the town shows the swell and the ring of sparks. Built (the drone swells to 1.15 in 0.18 seconds and eight sparks of the fleet's colour open and fade in 0.4 seconds), but not caught: in `04-press-swell-and-sparks.jpg` the teal drone has risen, but the sparks are behind it and cannot be seen, and `07-send-drone-swell-and-sparks.jpg` is too far away to show them. The pointer lifts a drone by 0.3 and brightens its ring (`03-pointer-on-teal-lifts.jpg`, where the lift is hard to see at this size). The buttons sink 2 pixels and a new button pulses twice; that was not pictured.
- A drag, a close call, a good result and result rows do not happen in this level.
- A landing is caught with its dust ring. Built (the rotors slow, the shadow closes up, a ring of dust opens and `thud` plays), but `09-landing-dust-pennant-birds.jpg` is too far away to show the dust. The Hill Top green has no pad, so there are no pad lights.
- The level's first picture fades in from sky blue, and no picture is white or blank. The page behind everything is sky blue and a veil fades away after the first two pictures are drawn. No picture of any run was white or blank. The fade itself was not pictured.
- Each moment of wonder in one picture. (1) The wisp of cloud on the glide to the roof is caught as a pale haze at the top left of `01-glide-to-roof-half-way-through-the-cloud.jpg`, weakly. (2) The ribbon of light round the Sky Tower is built but is out of the roof picture (`05-ribbon-round-the-tower.jpg` does not show it). (3) The drone's shadow racing up the hill comes from the district's craft shadow and is too small to see in `08-drone-shadow-racing-up-the-hill.jpg`. (4) The pennant streaming and the birds going up are built but too small to see in `09-landing-dust-pennant-birds.jpg` and `10-birds-going-up.jpg`.
- The play script prints the same four counts as before the upgrade. Passed: 2, 4, 14.5 and about 1, as before.
- Which sounds were heard by a person. None. The level plays the kit's note on each press, the drone's hum (louder as it nears the camera), `thud(true)` on each landing, `flap()` for the birds and the kit's chime and jingle. It calls `ambience` only if `sky-sound.js` has it, and today it does not.
