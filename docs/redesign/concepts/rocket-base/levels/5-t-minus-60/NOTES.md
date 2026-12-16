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
