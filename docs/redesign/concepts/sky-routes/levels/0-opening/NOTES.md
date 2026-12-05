# The opening of Sky Routes: notes

This level is the opening of Sky Routes. It starts on the world map, where the family's piece stands on City Streets. The child presses "Set off for Sky Routes", and the family rides the City Streets bus out of City Streets and north into Sky Routes. The camera then rises through a cloud and comes down on the Depot roof, where the child chooses the colour of the fleet from four drones; the drones circling the Sky Tower take the colour and a ribbon of light runs round them. Last, the child sends a van and a drone with parcels to the grandmother on the Hill Top green. The camera rides behind each of them, and the child sees that the drone takes 2 minutes and the van 14. Every word on screen is the brief's own placeholder.

## How to run it

- Open `index.html` in this folder through any local server that serves `docs/redesign` (the page loads `../../../../ui/tokens.css`).
- `?journey=off` leaves the journey out. `?at=colour` and `?at=race` open those steps directly. `?speed=2` plays at twice the speed. `?next=<words>` gives the yellow button of the joined game in a frame.
- `node play.mjs` plays the brief's sample path (the drone sent first) and saves the pictures and the contact sheet in `pictures/play/`. It runs at four tenths of normal speed by default, so that pictures are not taken late on a machine that draws in software. The counts are kept at normal speed.
- `node play.mjs --order van` plays the same path with the van sent first (`pictures/play-van-first/`).
- `node play.mjs --again` plays the sample path, presses "Play again" and plays once more at double speed choosing pink (`pictures/play-again/`).
- `node play.mjs --size 1024x768` and `--size 1280x680` play at those sizes (`pictures/play-1024x768/`, `pictures/play-1280x680/`).
- `node play.mjs --feel` takes the pictures of the moments of the look and feel at a tenth of normal speed (`pictures/feel/`, with `sheet.jpg`).
- The script serves on port 8821 and uses the pre-installed Playwright Chromium with software WebGL.

## The director's decisions of 5 December 2026, as carried out

1. **The longest wait.** The drones can be clicked as soon as the glide to the roof begins, so the longest wait is the 12 seconds of the journey. In the race, the van's ride is 8.5 seconds and the camera stays 1 second on an arrival before it glides back in 1.4 seconds, so no wait in the race passes 12 seconds.
2. **The roof view.** The four drones are in the lower half of the picture and the Sky Tower, the circling fleet and the ribbon in the upper half (`pictures/feel/03-roof-arrived.jpg`). The circle was lowered to height 16 and drawn smaller, the circling drones are drawn larger and leave a short trail, and the ribbon is thick and stays lit long enough to be pictured (`pictures/feel/06-ribbon-round-the-tower.jpg`). The four drones on the roof are smaller than in the brief's view, because no view from the roof shows both at a good size (see `QUESTIONS.md`, section 9).
3. **The race cameras.** The race opens on a wide view reached in a 2 second glide (`pictures/feel/08-race-wide-view-both-ways.jpg`). The camera rides 10 behind and 5 above the drone (`pictures/feel/10-following-the-drone-over-the-town.jpg`) and behind the van at street height (`pictures/feel/16-following-the-van-the-drone-tag-at-the-edge.jpg`). Whichever is sent second is followed second, and the other's counter is then a tag at the edge of the picture with a pointer towards it (`pictures/play-van-first/`). Both orders are played by the script. The counters end at 14 and 2.
4. **The sparks** open in front of the thing pressed and are drawn over everything else, large enough to see at 1280 by 720 (`pictures/feel/05-press-swell-and-sparks.jpg`, `pictures/feel/09-send-drone-swell-and-sparks.jpg`).
5. **The cloud** is a ring of white puffs round the path of the camera, above and beside it, with a white veil that is clear in the middle; the camera passes through it on the way to the roof and the town shows through the middle (`pictures/feel/01-glide-to-roof-through-the-cloud.jpg`).
6. **The corner chip and the faster bus** stay as they are.

The shared town's `traffic` option has landed, and this level keeps it on, so buses, cars and cyclists move on Tower Road and Long Street in every picture of the last runs.

## The four counts

COUNTS

## What was checked and what was not

CHECKED

## What is still weak

WEAK

## Decisions the brief did not cover

Each of these is written out, with the reason, in `QUESTIONS.md`.

- The bus starts in City Streets and the path is longer, with the same timings; the westward legs lean by one hundredth of a unit.
- Three rectangles keep Eco Town homes and trees off the road.
- On the world map, Sky Routes is redrawn with the Sky Tower, the hill and the lake; the Festival big top moved, the old landmark is hidden and the signs were moved apart.
- The engine is a copy with only its four times changed.
- Where the family, the drones' names, the counters and the grandmother's sign stand. In the view of the hill at the end, her sign moves to her other side so that it does not cover the landed drone.
- The counters say "1 minute"; "Play again" is plain, reloads from the map at double speed; the kit's placeholder label follows the journey's label; the family wear no yellow.
- The roof view, the race cameras, the van's ride of 8.5 seconds, the edge tags, the sparks and the cloud (section 9).

## Sound

No sound was heard by a person. Everything about sound is from the code only: the kit's note on each press, the drone's hum, a soft knock on each landing, the birds' wings and the kit's chime and jingle. The level calls `ambience` only if `sky-sound.js` has it.
