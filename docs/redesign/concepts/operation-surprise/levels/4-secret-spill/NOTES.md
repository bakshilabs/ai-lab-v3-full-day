# Secret Spill!: builder's notes

## How to run it

Open `index.html` through a local server (the play script serves the repository on port 8909). `?at=` names from the brief jump to any step; `?record=none` and `?record=ready` never write the record. The play script:

- `play.mjs` plays the brief's sample path at 1280 by 720, then a second run that checks "Skip the instructions".
- `play.mjs --clicks` hangs a tag by click-then-click, drops one on the wall, and plays the result of each dial position.
- `play.mjs --at all` takes a picture of every `?at=` step at 1366 by 768.
- `play.mjs --test` takes one test picture.

Each run writes its pictures to a new folder under `pictures/` with a contact sheet, `sheet.jpg`.

## What has been checked, and what has not

The scripts pass `node --input-type=module --check`, and `house/nook-check.mjs` proves the level's rules for all 27 combinations of tags and dial ("all proved"). The first browser command, the test picture, was refused by the Mac's safety check, so the level has never been opened in a browser and no picture of it exists. The commands waiting are in `HANDOVER.md` under "Secret Spill!". None of the three rounds of looking and improving took place.

## The four counts

The level counts them in `window.surprise.counts`, and the sample path prints them against the brief: presses that only move on (brief: 5), "Next" presses in pages and holds (brief: 7), decisions (brief: at least 5), the longest wait (brief: 8 seconds) and the first action (brief: within 10 seconds). They have not yet been measured.

## The four questions

1. **Is it long enough?** I cannot say from play, because I have not seen it run. On paper it has three spills, two chases, two choices of device, two tags with their checks, the welcome box and the dial, the call and the result with its mends, which should fill the level's time.
2. **Does it need more activities or scenes?** Not more; it first needs to be seen working. The steps in the brief are all built in code.
3. **Am I proud of it?** No. I cannot be proud of a level I have not seen in a single picture.
4. **Am I impressed by the experience?** No, for the same reason: nothing of the experience has been seen.

## What is still wrong or unknown

- Nothing has been seen. The first run will very likely show faults: the places of the knots, rings, tags, notes and the dial over the picture; whether the camera's views show what the brief asks; the people's places and walks (Ravi from the living room, Teddy down the banister, Granny to the old telephone); the sizes of people; and whether any slip, card or scroll covers a knot, tag, stud or button.
- The thread routes and the camera views were chosen from the house plan only.
- The "Show me" on the third tag page moves a drawn tag to the ear and back, but the tag does not follow the pointer smoothly on the way.
- Several of Florence's sentences are missing (listed in `game/NEW-WORDS.md`), and the nearest written sentence stands in their place.
- `READY.spill` in the house and the brief's ready value disagree (`QUESTIONS.md`, item 9).

## Handover pass, 15 December 2026

A helper opened the level in a browser for the first time and ran the handed-over commands.

- **The test picture (`--test`)** loaded with no page errors (`pictures/run-20261215-212318-test/`).
- **The sample path plays from start to end with no page errors, but its count check prints false.** It was played three times. The first run showed the three notes on the result piled over the people's heads and running off the top of the picture; they now stand in one row near the top (`level.js`, in `result`). The second run stopped on a missing import, which was added. In the last run (`pictures/run-20261215-213107-sample/sheet.jpg`) Florence's counts agreed on both tries, the discoveries `spill.both`, `spill.tags` and `spill.job` were found, and "Skip the instructions" worked. The check fails because the longest wait was 13.8 seconds (the script allows 9) and the first action came at 15.0 seconds (it allows 14); presses that only move on were 4. The opening spill and title take that long; this is a question of pace for the director, and the check was not changed.
- **The careless run (`--clicks`) stops.** After the lamp is chosen and refused, the ear's card is opened for the first time and its choice button pressed 0.4 seconds later; the tag pages never appear within 20 seconds (`pictures/run-20261215-213442-clicks/`). In the sample path the ear's card had been opened earlier and the same press works. The cause has not been found: the helper's one probe was refused by the Mac's safety check, and the three rounds of repair were used. A likely place to look is the discovery that appears when the second card is opened (`spill.both` in `openCard`).
- **The key screens at 1366 by 768 (`--at all`)** gave no page errors: `pictures/run-20261215-213621-at/sheet.jpg`.

Still wrong:

- Florence's box is empty during the opening spill (about 15 seconds) and at `?at=ravi`, `check-ravi-ask`, `check-ravi-off`, `fork2` and `check-teddy-ask`.
- On the tag pages the tray grows to two rows, so the picture shrinks.
- The hung "Ask the person first" tag lies over the hat's counter in the hall views, and in the result's Teddy note its words are cut off ("Ask the perso").
- On the result, the slip at the top left touches the first note.
- The dial view is crowded with threads, and the stud labels are hard to read over them.

## Repair pass, 15 December 2026 (later)

- **The careless run (`--clicks`) now passes** with no page errors, and Florence's counts agree with the notes for all three dial positions (`pictures/run-20261215-221653-clicks/sheet.jpg`). The cause was not the `spill.both` discovery. The careless run starts at `?at=fork1`, and the jump to that step set `S.tagToldDone` to true, so choosing the ear went straight to the tag step and the tag pages never came, although in a real play the pages have not yet been shown at that point. The jump now leaves `S.tagToldDone` false at `fork1`, as it already did for the `tag-` steps (`level.js`, in `jump`). In the sample path the pages came because the level was played from the start. Two pictures and two lines of output were added to `--clicks` (the ear's card, the step after choosing the ear, and what lies under the choice button); no check was changed.
- **The sample path still plays from start to end with the same result as before:** Florence's counts agree on both tries, the discoveries `spill.both`, `spill.tags` and `spill.job` are found, "Skip the instructions" shows and works on both runs of pages, and the count check still prints false because the longest wait is 13.9 seconds (the script allows 9) and the first action comes at 15.1 seconds (it allows 14). That is the pace question for the director, and the check was not changed. Sheet: `pictures/run-20261215-221823-sample/sheet.jpg`.
- The other points under "Still wrong" above still stand; in the careless run's result the hung "Ask the person first" tag's words are still cut off in the Teddy note.
