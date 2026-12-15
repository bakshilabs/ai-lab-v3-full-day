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
