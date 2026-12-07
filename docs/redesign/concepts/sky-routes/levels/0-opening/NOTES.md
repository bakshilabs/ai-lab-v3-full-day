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

1. **The longest wait.** The drones can be clicked as soon as the glide to the roof begins, so the longest wait is the 12 seconds of the journey. In the race, the van's ride is 5.5 seconds (it plays at double speed since the independent review) and the camera stays 1 second on an arrival before it glides back in 1.4 seconds, so no wait in the race passes 12 seconds.
2. **The roof view.** The four drones are in the lower half of the picture and the Sky Tower, the circling fleet and the ribbon in the upper half (`pictures/feel/03-roof-arrived.jpg`). The circle was lowered to height 16 and drawn smaller, the circling drones are drawn larger and leave a short trail, and the ribbon is thick and stays lit long enough to be pictured (`pictures/feel/06-ribbon-round-the-tower.jpg`). The four drones on the roof are smaller than in the brief's view, because no view from the roof shows both at a good size (see `QUESTIONS.md`, section 9).
3. **The race cameras.** The race opens on a wide view reached in a 2 second glide (`pictures/feel/08-race-wide-view-both-ways.jpg`). The camera rides 10 behind and 5 above the drone (`pictures/feel/10-following-the-drone-over-the-town.jpg`) and behind the van at street height (`pictures/feel/16-following-the-van-the-drone-tag-at-the-edge.jpg`). Whichever is sent second is followed second, and the other's counter is then a tag at the edge of the picture with a pointer towards it (`pictures/play-van-first/`). Both orders are played by the script. The counters end at 14 and 2.
4. **The sparks** open in front of the thing pressed and are drawn over everything else, large enough to see at 1280 by 720 (`pictures/feel/05-press-swell-and-sparks.jpg`, `pictures/feel/09-send-drone-swell-and-sparks.jpg`).
5. **The cloud** is a ring of white puffs round the path of the camera, above and beside it, with a white veil that is clear in the middle; the camera passes through it on the way to the roof and the town shows through the middle (`pictures/feel/01-glide-to-roof-through-the-cloud.jpg`).
6. **The corner chip and the faster bus** stay as they are.

The shared town's `traffic` option has landed, and this level keeps it on, so buses, cars and cyclists move on Tower Road and Long Street in every picture of the last runs.

## The four counts

These are the four counts of the last runs, on 6 December 2026. The script prints them at the end of each run, in seconds at normal speed.

- **Presses to move on:** 2 in every run (the press that sets off from the map and the press of "This is our colour").
- **Real decisions:** 4 in every run (the two colours tried on the roof, then sending the drone and sending the van, in the order the child chooses).
- **Longest wait:** 12 seconds in every run at 1280 by 720, 1024 by 768 and 1280 by 680, with the drone first and with the van first. It is the journey, which the brief sets at 12 seconds; no wait in the race is longer.
- **Seconds to the first action after arriving:** between 2.0 and 2.9 seconds in the last runs, because the drones can be clicked as soon as the glide to the roof begins. The number changes from run to run with the speed of the software drawing.

## What was checked and what was not

I checked these things in pictures and in the script's output.

- Every run (the sample path, the van first, the repeat, 1024 by 768, 1280 by 680 and the look and feel) ended with no page errors, and the script found every word whole and at least 14 pixels high, including the new time board.
- I looked at every contact sheet, and at full size at the depot roof, the 11-second picture of the journey and the last picture of the hill.
- The repeat run opens again at double speed and keeps the second colour (pink) in the record.

I did not check these things.

- I heard no sound; everything about sound comes from reading the code.
- I did not play the level with a real mouse; the script moves the pointer and clicks on the places the level reports.
- The pictures are still frames, so smoothness of movement on a classroom computer has not been seen; the software drawing here is slow.
- I did not check sizes other than the three in the rules.

## What is still weak

- **The roof view is a compromise.** The four drones are smaller than in the brief's view, because no camera on the roof shows both the drones and the tower with its fleet at a good size.
- **The family on the roof and on the hill are drawn larger than their true size** (1.4 and 1.9 times), so that they reach the size the review asks for. A careful eye could notice that they are larger than the crew member beside them on the roof.
- **In the repeat at double speed, the picture called "following the van" is taken after the van has already arrived** (`pictures/play-again/27-...`), because the software drawing here is slower than the ride. A child playing on a real computer sees the ride; the picture does not show it.
- **In the camera behind the van, buildings still pass close at the left-hand edge of the picture** (`pictures/play/13-...`). Since the camera was lifted they no longer cross in front of the van.
- **The craft at the end of the journey are small** against the tall towers, about 25 pixels across. They read as a busy sky, but no single drone is striking.

## Decisions the brief did not cover

Each of these is written out, with the reason, in `QUESTIONS.md`.

- The bus starts in City Streets and the path is longer, with the same timings; the westward legs lean by one hundredth of a unit.
- Three rectangles keep Eco Town homes and trees off the road.
- On the world map, Sky Routes is redrawn with the Sky Tower, the hill and the lake; the Festival big top moved, the old landmark is hidden and the signs were moved apart.
- The engine is a copy with only its four times changed.
- Where the family, the drones' names, the counters and the grandmother's sign stand. In the view of the hill at the end, her sign moves to her other side so that it does not cover the landed drone.
- The counters say "1 minute"; "Play again" is plain, reloads from the map at double speed; the kit's placeholder label follows the journey's label; the family wear no yellow.
- The repairs asked for by the independent review: the closer map, the craft at the end of the journey, the family on the roof and on the hill, the time board, the van at double speed, the wider bubble and the corner label (section 10).
- The roof view, the race cameras, the van's ride (now 5.5 seconds), the edge tags, the sparks and the cloud (section 9).

## Sound

No sound was heard by a person. Everything about sound is from the code only: the kit's note on each press, the drone's hum, a soft knock on each landing, the birds' wings and the kit's chime and jingle. The level calls `ambience` only if `sky-sound.js` has it.

## The proud test, round 1

I judged this round from the contact sheets of the runs after the director's decisions (the sample path, the van first, the repeat, the two other sizes and the look and feel), looking at them as a child of 8 to 12 would.

1. **Is the level long enough?** Yes, for what it is. It is the opening of Sky Routes, and the brief gives it three short parts: the journey, the colour of the fleet and the race. All three play in full, with no wait over 12 seconds at normal speed (`pictures/play/sheet.jpg`).
2. **Does it need more activities or scenes?** No. Within its brief it does not need more: the journey, the roof and the race each have their own place and camera. Anything more would change the steps, which is not mine to decide.
3. **Am I proud of my work?** Not yet. Three things stood in the way. The cloud on the way to the roof was a white frame, not a cloud; the grandmother's sign covered the landed drone in the last view of the hill; and from behind, the van read as a plain white box. A fourth, the van ending inside one of the Hill Homes, was settled by the director on 6 December 2026: the van now stops at the kerb of Hill Road nearest the Hill Top green, and its parcel hops to the grandmother (`QUESTIONS.md`, section 11).
4. **Am I impressed by the experience a child will have?** Mostly. The ride behind the drone over the town and its landing beside the grandmother are the best moments (`pictures/feel/09-following-the-drone-over-the-town.jpg`, `pictures/feel/11-landing-dust-pennant-wave.jpg`), and the ribbon shows the fleet's colour (`pictures/play/07-chose-teal.jpg`, `pictures/play/08-chose-orange.jpg`). But the three faults above spoil three moments.

What I repaired for round 2: the cloud is now puffs round the camera's path with the town showing through the middle; in the last view the grandmother's sign moves to her other side and the camera is moved a little so that the sign fits at 1024 by 768 too; the van has two back doors with windows, tail lights and a bumper.

## The proud test, round 2

I ran every script again after the repairs of round 1 and looked at all six contact sheets.

1. **Is the level long enough?** Yes, for the same reason as in round 1 (`pictures/play/sheet.jpg`).
2. **Does it need more activities or scenes?** No, for the same reason as in round 1.
3. **Am I proud of my work?** Not yet. The repairs worked: the camera now passes through puffs of cloud with the town showing between them (`pictures/feel/01-glide-to-roof-through-the-cloud.jpg`), the grandmother, the landed drone and the van all show clearly in the last view (`pictures/feel/16-van-arrived-on-the-hill.jpg`), and the van reads as a van from behind. But the runs showed two new faults. At 1024 by 768 the drone's counter in the wide view of the race was cut by the right edge of the picture, and in the run with the van sent first, the picture of the van's arrival was taken while the camera was already gliding away, so it showed neither the van nor the grandmother. The van still ends half inside a Hill Home, which I cannot repair.
4. **Am I impressed by the experience a child will have?** Mostly, for the same reasons; the two new faults are small but a child at 1024 by 768 would see the cut counter.

What I repaired for round 3: the race's wide view has a field of view of 60 degrees instead of 56, so that the drone's counter fits at 1024 by 768; and the script takes the picture of each arrival as soon as it happens, instead of half a second later.

## The proud test, round 3

This round carried out the repairs that the independent review asked for (`../../REVIEW-independent.md`, the opening's section), after the shared town's warmer day light had landed (`../../district/README.md`, "The round after the independent review"). I ran every script again and looked at all six contact sheets, and at full size at the depot roof, the end of the journey and the last picture of the hill.

1. **Is the level long enough?** Yes. It still has its three parts, and the van's ride is now shorter, so the race moves faster without losing a step (`pictures/play/sheet.jpg`).
2. **Does it need more activities or scenes?** No. The review asked for none, and any more would change the steps.
3. **Am I proud of my work?** Not yet. The review's repairs worked: the island fills most of the first picture of the journey; seven drones and a sky taxi cross the sky at the end of it (`pictures/play/05-journey-11s.jpg`); the family stand on the depot roof (`pictures/play/06-depot-roof.jpg`) and on the Hill Top green at the end; the two times are on one board at the top left; and Florence's bubble is wider. But the runs showed two faults that I had caused or uncovered. The craft that cross the sky at the end of the journey flew on through the race, and one of them passed in front of the grandmother on the hill in the run with the van first. And in the wide view after the drone has landed, the drone's counter lay over the grandmother's sign.
4. **Am I impressed by the experience a child will have?** Mostly. The family are now part of the story from the bus to the hill, and the van's ride no longer drags, but the two faults above are seen by a child.

What I repaired for round 4: the crossing craft are taken away when the race begins; and once the drone has landed, its counter in the wide view stands to its right, clear of the grandmother's sign, which is to her left.

## The proud test, round 4

I ran every script again after the two repairs of round 3 (the sample path, the van first, the repeat, 1024 by 768, 1280 by 680 and the look and feel), one after another, and looked at all six contact sheets. Every run ended with no page errors and every word whole and at least 14 pixels high.

1. **Is the level long enough?** Yes. The journey, the colour of the fleet and the race all play in full, and the longest wait is the 12 seconds of the journey (`pictures/play/sheet.jpg`).
2. **Does it need more activities or scenes?** No. Each of its three parts has its own place and camera, and the review asked for no more.
3. **Am I proud of my work?** Yes. The first picture of the journey shows the island large (`pictures/play/02-journey-0s.jpg`); the end of the journey has a busy sky between the towers (`pictures/play/05-journey-11s.jpg`); the family stand on the depot roof beside the four drones (`pictures/play/06-depot-roof.jpg`); in the wide view the grandmother's sign and the drone's time stand side by side (`pictures/play/12-race-wide-again-the-van-to-send.jpg`); and the last picture has the family, the grandmother and the landed drone together on the green, with the two times on one board (`pictures/play/14-both-arrived.jpg`, `pictures/play-van-first/14-both-arrived.jpg`). After the director's decision on the van's end, the van stops at the kerb below the green and its parcel hops to the grandmother, so nothing I could not repair remains (`QUESTIONS.md`, section 11).
4. **Am I impressed by the experience a child will have?** Yes. Within half a minute of arriving the child has chosen a colour that the whole fleet takes on, sent a drone and flown with it over the town to the grandmother, and the van's slow road is felt in the minutes racing up on its sign (`pictures/feel/09-following-the-drone-over-the-town.jpg`, `pictures/feel/11-landing-dust-pennant-wave.jpg`, `pictures/feel/15-following-the-van-the-drone-tag-at-the-edge.jpg`).

## Repairs after the review by the reviewer who played the game (6 December 2026)

The van now waits on the open road in plain sight, each colour answers a click on its own drone and on its name, Florence's box is hidden whenever it would be empty, and two names on the world map no longer overlap. The details are in `QUESTIONS.md`, section 12, and the proof pictures are in `pictures/played-repairs/`.
