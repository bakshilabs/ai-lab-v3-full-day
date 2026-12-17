# T-Minus 60 (level 5): builder's notes, 16 December 2026

## How to run it

Open `index.html` through a local server (the play script serves the repository on port 8912). The address can carry:

- `?at=<name>` to open one place alone: told-1, told-2, poll, not-ready, count, warning, held, look, know, decide, pin-try, pin, keep, balloon, failsafe, no-go, next-morning, liftoff, in-space, result, end. Nothing is written to the device from these.
- `?rec=bolt` (the bolt ring came loose in the last launch shake), `?rec=engine`, `?rec=nav`, `?rec=abort` (that test was left unfinished) and `?rec=s3` (strength 3 was tried and the camera pod came loose); several may be joined with commas. They change only what this page reads, not the device's record.
- `?record=none` to write nothing, `?next=<words>` for the last button inside the joined game, `?speed=` to run faster, and `?padk=`, `?cam=`, `?mars=` and `?bloom=` for framing.

`play.mjs` plays the level with the mouse: the sample path (no option), `--again`, `--nogo`, `--ats`, `--probe` (one framing picture with where things stand), `--size 1366x768` and `--short` (3-second waits instead of 30). Each run writes a new folder under `pictures/` with `sheet.jpg` and `log.txt`.

## What was checked

- Every script passed `node --input-type=module --check`.
- The sample path was played twice with `--short` at 1280 by 720. The first run reached the opened Engine card and showed that the play script must close a card by clicking the card that has come forward (repaired in `play.mjs`). The second run reached the page for the pin: the two pages, the poll of five stations, the Engine card, the first count, the warning, the held warning (unchanged after the wait), looking at the balloon panel, Tick's checklist and the Shake Test card, the held sum, the three decision buttons turning yellow, Wait, and the balloon reading pinned by dragging. Two discoveries' slips appeared at the top beside the map button. It stopped because Florence's answer replaced the page's own "Next" (repaired: the answer now waits until the page is closed).
- Four framing pictures (`--probe`) set the camera, the size of the pad in the window and the floodlights' strength, so that Kestrel and its tower stand clear in the window with their vapour.
- After the last repairs the Mac's safety check refused the next play. The plays still to run are listed in `../../HANDOVER.md` under "T-Minus 60 (level 5)". So the decision after the first pin, the waits, the No-Go, the fail-safe, the launch, the three lift-off views, the result, trying again, the end, all of `--again`, `--nogo` and `--ats`, and the size 1366 by 768 have not been seen in a picture.

The last contact sheet is `pictures/play-sample-1280x720-20261216-005616/sheet.jpg`.

## The four questions

**Is it long enough?** Probably, but it has not been measured. The brief plans about ten and a half minutes, and every step of the brief is built, with its waits and its 12 seconds of lift-off; no whole play has been timed yet.

**Does it need more activities or scenes?** Not more than the brief asks. The replay warning (the hatch sensor on a second run) is not built, as the brief allows, so a second run of launch morning repeats the same warning at twice the speed; that is the one place where it would gain from more.

**Am I proud of it?** Not yet. The first half looks like a real launch room: the window with Kestrel lit on the pad, the cork wall with the child's own four cards, the crew screen, the wind panel with its windsocks, and one thing coming forward at a time. But the second half, which holds the decision and the reward of the whole game (the lift-off in three views), has never been seen in a picture, and the brief itself names the lift-off as the thing most likely to go wrong. I cannot be proud of a launch I have not watched.

**Am I impressed by the experience?** By the part I saw, partly: the warning moment works (the clock stops with the octagon, Tick's sign says everything passes while the balloon panel shows 95 above the black line). The room is crowded on the right, where Wen and Captain Imani stand close to the camera and look large and leaning, and the crew's faces are small.

## What is still wrong or unseen

1. Everything after the first pin is unseen in pictures (see above). Faults there are likely, in particular in the three lift-off views (the outside cameras were placed by reckoning only) and in the timing of the fade to the next morning.
2. Wen and Captain Imani, close to the camera at the right, are cut by the edge of the picture and look as if they lean, because of the wide view so near the camera.
3. The crew screen covers the lower part of Kestrel and the pad, and Zara's and Tomas's faces are about 30 pixels across, not 80.
4. Gus and Priya, with their backs to the camera before they are asked, read as dark blocks.
5. Mars is a small red point to the right of the rocket; it has not been checked that a child can find it.
6. The size 1366 by 768 has not been checked.
7. The sentences listed in `../../game/NEW-WORDS.md` under "T-Minus 60 (level 5)" are still the nearest written ones.

## Round 3 of the proud test (17 December 2026): the lift-off

The design agent's arrangement for the lift-off (round 3 in `../../game/PROUD-PLAN.md`, part 2) is now the default, with no switch in the address. The switches stay in for checking, and each new default can be turned back: `flame3=0` gives the old flame, `beachfolk=0` hides the five people in the third view, `beacht` brings back the old flight along the leaning trail, and `lawntrail=1` draws the base's trail in the crowd's view again.

- The flame is the three plain-coloured cones (`#fff3c0`, `#ffc21f`, `#ff5a14`), drawn over the steam.
- In the room view Kestrel rises 60 units and its flame is 1.7 times as large.
- The second view, from where the crowd stands, is on the open grass just south of the base (`LAWNV` = 5, 95, 1.1, 3.0, 0, 62, 0.40, 33). The five people stand at 0.1, 0.9, 1.7, 2.4 and 3.0 across, turned by 1.5, 0.3, 1.6, 0.5 and 1.5 radians; two point, one cheers and two stand, and they look at a point 18 units above the pad. A warm light of strength 14 lights their faces. Kestrel climbs from 4 to 34 units with a flame 1.3 times as large, the pad's steam is 3 and 1.4, the white column (1.4, 3.4, 0.9) is drawn under it, and the base's leaning trail is not drawn.
- The third view is no longer from the beach. It is from the same place on the grass, looking up (`BEACHV` = 5, 95, 1.1, 50, 60, 0, 24). The five people stay in the picture and the warm light stays lit on them (the builder lit it in this view too, as the plan asks). Kestrel climbs straight on from 34 to 78 units and leans 3 units to the east, with its flame 1.3 times as large and the white column under it; the pad's steam is 1 and 1.2. When the view ends, Kestrel's place and lean are put back and the column is hidden.

Pictures of the checks, taken with `look.mjs` and no switches: `pictures/look-20261217-090121/r3b-room.jpg` (the room), `look-20261217-090218/r3b-lawn.jpg` and `look-20261217-090314/r3b-lawn-09.jpg` (the crowd's view, early and late), `look-20261217-090410/r3b-up-03.jpg` and `look-20261217-090515/r3b-up-085.jpg` (looking up, early and late), `look-20261217-090620/r3b-lawn-1366.jpg` (the crowd's view at 1366 by 768) and `look-20261217-090724/r3b-room-noswitch.jpg` (the room before the count, with no switches at all). The sample path was played with `--short` in `pictures/play-sample-1280x720-20261217-091234/`; it ran to the end with no page error, and pictures 43, 44 and 45 show the three views.

"Run launch morning again" after a lift-off was checked from `?at=liftoff`: Kestrel stands upright on the pad again with no column and no flame (`pictures/again-check-r3/2-after-again.jpg`). The path `play.mjs --again` stopped before the launch at the step "know" (`pictures/play-again-1280x720-20261217-092847/`), because the page asked for a look at Tick's checklist, which that path does not do; this is a matter of the script's path and was left as it is.
