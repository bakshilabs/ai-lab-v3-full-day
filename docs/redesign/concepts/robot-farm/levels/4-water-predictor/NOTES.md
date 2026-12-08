# Water Predictor (Robot Farm, level 4): builder's notes

This is a trial level. Its words are placeholders. Questions for the director are in `QUESTIONS.md`.

## How to run it

Every script starts and stops its own small server on port 8815. Run each one from this folder as `NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node <script>`.

- `play.mjs` plays the sample path and saves numbered pictures in `pictures/play/` (with `--size` in `pictures/play/<size>/`, with `--again` in `pictures/play/again/`). It also prints every wait with the step it belongs to.
- `mouse.mjs` does the careful play, the careless play (including a click that skips a close view), the clicks in the dead middle of every target, the hover check and the two other window sizes. Its pictures are in `pictures/mouse/`.
- `brain-check.mjs` proves Drip's guesses and match-card sentences for all seven combinations of things hung on Drip, before and after the rain.
- `sheet.mjs pictures/play pictures/mouse` makes the two contact sheets.
- `shot.mjs` makes single test pictures of a step (in `pictures/test/`).

The camera study files of round 1 and my temporary scripts of round 2 have been removed.

The page honours `?speed`, `?at` and `?next`, exposes `window.farm` (`step`, `record()`, `counts`, `targets`, `state()` and `test`) and posts `{robotFarm:'end'|'next', part}` to its parent page.

## Round 2: what the director asked for, and what was built

1. **A lower, oblique camera with a horizon, and larger people.** At 1280 by 720 Drip is 187 pixels and Nell 195 pixels tall, and the beds are 257 to 391 pixels wide. The barn, the tower, the greenhouse, the turbines and the sky are in the picture. At 1024 by 768 Drip is 151 and Nell 157 pixels tall (QUESTIONS.md section 1).
2. **Close views on probing and on the match card.** A 1.1-second glide in, the person at about 290 pixels, and a 1.1-second glide back; a click skips it. A probe takes 4.7 seconds in all; a card takes 1.7 seconds to open and 1.5 to close.
3. **A night worth watching.** There is moonlight, warm lamps at the tower and the barn, and bright stars. Drip's beam moves from bed to bed, with water falling on each bed it waters. On the rainy night, soft clouds and rain stay over beds 5 and 6 only, with no lightning.
4. **The end and the hot afternoon.** Nell hangs the probe on Drip at the end, and the heat shimmer is built.
5. **Monday's signs and the upper flags at 1024 by 768.** The signs wrap into two rows with no overlap, and the upper flags are clear of the title chip.
6. **The match card with all three things.** It is two sentences.
7. **The study files.** They are removed.

## Repairs found by the proofs in round 2

- **A stall at the start of the first night.** Drip's spotlight was added to the scene and taken out again, so the browser rebuilt its shaders. The light now stays in the scene at no power, and the night's parts are drawn once, unseen, at the start. The night was also shortened a little, and the result's signs come in a little faster.
- **The rain picture beside the flags of beds 5 and 6 lay over the middle of bed 3**, so a click on bed 3 did nothing. It now stands to the left of the flag's tag.
- **Showing an earlier try again** (the small try buttons on a result) did not bring back that try's flags or what Drip learned from, so the end could describe a different plan from the one on show. Both now come back with the try.
- **The empty grass point used by the scripts** fell under the band with the new camera. It is now on the grass at the right of the picture.
- **The forecast sign** now answers the mouse as a whole, not only its time.
- **At 1024 by 768, during the learning step,** the three cards stood above the diary and the band grew until the picture was only 380 pixels tall. They now stand beside the diary, and the picture keeps its 557 pixels.
- **Kit's bubble** covered part of the button "Let tomorrow come" and the tank label. It now stands higher, on the grass below the lower beds, and moves right if it would touch the forecast sign.
- **The brain check and the mouse proof** were brought up to date for the close views.

## The four counts (last full run of play.mjs at 1280 by 720)

- Presses that only move on: 2.
- Decisions the child makes: 10.
- Longest wait with nothing to do: 8.6 seconds (Sunday's night together with its result; Saturday's is 8.4). This is under the director's limit of 9.
- Time to the first thing to do: 3.1 seconds.

## What was checked

- `play.mjs` at 1280 by 720, at 1024 by 768 and at 1280 by 680, and with `--again`: no page errors and no faults. The longest wait was 8.5 to 8.6 seconds each time. The sample record is the same at every size. With `--again`, after showing try 1 again, the record and the end follow try 1 (the weather and the probe).
- `mouse.mjs`: 58 of 59 checks pass. The careful play passes at all three sizes. The careless play passes, including the skip of a close view by a click. Every bed, flag, choice, card and band button answers a click in its middle, and nothing else does. 13 of 14 living things visibly answer a hover. The one failure is the small reading label of bed 3, whose 2-pixel nod is not always caught by the picture comparison; it passed in two of the last four runs. Biscuit the dog passed this time but failed in earlier runs, because he is tiny at the back of the wide view.
- `brain-check.mjs`: all seven combinations, before and after the rain, give the flags and the sentences of `farm/brain.js`. The sentence with all three things is in two sentences.
- I looked at both contact sheets, and at full size at the night, the rainy night, the probe close view, the card close view, Monday, the end, the learning step at 1024 by 768, and the end after a repeat.

## What was not checked

- Sound was not heard, and smooth movement was not judged: the pictures come from a browser with no screen.
- Whether the heat shimmer can be seen in motion was not judged. In a still picture it is almost invisible.
- No child or adult has played it.

## What is still weak

- The heat shimmer may be too faint to be worth having.
- At 1024 by 768 the people are below the director's 180 pixels (Drip 151, Nell 157).
- In the end picture, Drip and Nell are about 170 pixels tall and the probe on Drip's side is small.
- The flag tags of the lower beds stand in front of the name boards of beds 2 and 3, so those boards read "…bages" and "3 Le…" in the wide view.
- Biscuit the dog is tiny in the wide view.
- In the learning step at 1024 by 768, Kit's bubble touches the top of Drip's head.

## The proud test, round 2

1. Is it long enough? Yes. Two nights, a learning step, a second try and the close views fill its part of the hour.
2. Does it need more activities or scenes? No. The close views and the night give it the scenes it lacked in round 1.
3. Am I proud of it? Yes, mostly. The close views put the child next to Nell and Drip, and the night is now something to watch. The faint shimmer and the hidden name boards are small things I would still mend.
4. Am I impressed by the experience? Yes, from the pictures and the proofs. It still needs a person to play it with sound and real movement.

## Repair after the independent review (7 Dec 2026)

The reviewer found the main view too far away, the chosen beds hard to see, the thirsty bed marked only by a small red cross, and the night nearly black. The camera now sits lower and closer with a wider lens, so the beds fill the picture. Chosen beds have a blue band, a larger flag and a blue-ringed tag. A bed that is not well has a badge with a picture and the word "Thirsty" or "Flooded". The night is lit by a brighter, bluer moon. The point the scripts use for an empty click moved to the stone path. The record and the end message are unchanged. The sample play, and careful, careless and middle mouse plays at 1280 by 720, 1024 by 768, 1280 by 680, 1366 by 768 and 1920 by 1080, all pass with no page errors. Before and after pictures are in `pictures/repairs-review/before-and-after.jpg`. Still weak: Drip and Nell are larger but below the brief's sizes, the upper beds are still thin, and at 1024 by 768 Nell's bubble can cover the tank label. The file `pictures/repairs-review/level.before-flagtop.js.txt` is a spare copy from the repair and can be deleted.
