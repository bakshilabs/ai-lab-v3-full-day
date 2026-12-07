# Water Predictor (Robot Farm, level 4): builder's notes

This is a trial level. Its words are placeholders. Questions for the director are in `QUESTIONS.md`.

## How to run it

Every script starts and stops its own small server on port 8815. Run each one from this folder as `NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node <script>`.

- `play.mjs` plays the sample path and saves numbered pictures in `pictures/play/`. It accepts `--again` (a repeat, at double speed), `--size 1024x768` and `--at <step>`. It also prints every wait with the step it belongs to.
- `mouse.mjs` does the careful play, the careless play (now including a click that skips a close view), the clicks in the dead middle of every target, the hover check and the two other window sizes. Its pictures are in `pictures/mouse/`.
- `brain-check.mjs` proves Drip's guesses for all seven combinations of things hung on Drip, before and after the rain.
- `sheet.mjs pictures/play pictures/mouse` makes the two contact sheets.
- `shot.mjs` makes single test pictures of a step (in `pictures/test/`).

The camera study files of round 1 and my temporary trial script of round 2 have been removed.

The page honours `?speed`, `?at` and `?next`, exposes `window.farm` (`step`, `record()`, `counts`, `targets`, `state()` and `test`) and posts `{robotFarm:'end'|'next', part}` to its parent page.

## Round 2: what the director asked for, and what was built

1. **A lower, oblique camera with a horizon, and larger people.** Built. At 1280 by 720 Drip is 187 pixels and Nell 195 pixels tall; the beds are 257 to 391 pixels wide; the barn, tower, greenhouse, turbines and sky are in the picture. At 1024 by 768 Drip is 141 and Nell 157 pixels (QUESTIONS.md section 1).
2. **Close views on probing and on the match card.** Built: a 1.1-second glide in, the person at about 290 pixels, a 1.1-second glide back; a click skips. A probe takes about 4.7 seconds in all, a card about 1.7 seconds to open and 1.5 to close.
3. **A night worth watching.** Built: moonlight, warm lamps at the tower and the barn, bright stars, Drip's beam moving from bed to bed with water falling on each watered bed, and on the rainy night soft clouds and rain over beds 5 and 6 only, with no lightning. The night and its result are counted as one wait.
4. **Nell hangs the probe on Drip at the end, and the heat shimmer.** Both built. The shimmer is very faint in a still picture.
5. **Monday's signs and the upper flags at 1024 by 768.** The signs sit at the top and wrap into two rows with no overlap; the upper flags are clear of the title chip (test pictures, not yet the full mouse run).
6. **The match card in two sentences when all three things are used.** Built.
7. **The camera study files.** Removed.

## The four counts (last full run of play.mjs at 1280 by 720)

- Presses that only move on: 2.
- Decisions the child makes: 10.
- Longest wait with nothing to do: 9.1 seconds (Saturday's night together with its result). The limit is 9. After that run I shortened the result's opening pause by 0.4 seconds in all, which should bring it to about 8.7 seconds, but this has not been measured.
- Time to the first thing to do: 4.2 seconds.

## What was checked

- `play.mjs` at 1280 by 720 (the last full run, before the final 0.4-second change): no page errors. The record is as in round 1 (Saturday flags on beds 1, 3, 4 and 6; Drip learns from the weather and the probe; Sunday flags on beds 2, 3 and 4; first result 4 well, 1 thirsty, 1 flooded; Monday 6 well with water saved for 1 bed; 3 tries). Florence's numbers matched the signs. The only fault was the longest wait of 9.1 seconds.
- I looked at the night picture (07) and the end picture (25) of the run before that, and at test pictures of the wide view, both close views, the Saturday night, the rainy night, the end, and Monday at 1024 by 768.
- I found and repaired a stall at the start of the first night: Drip's spotlight was switched in and out of the scene, which changes the number of lights and makes the browser rebuild its shaders. The light now stays in the scene at no power, and the night's clouds, rain and beam are drawn once unseen at the start. This brought the first night's wait from 11.7 to 9.2 seconds.

## What was not checked

- `play.mjs` at 1024 by 768 and 1280 by 680, `play.mjs --again`, `mouse.mjs`, `brain-check.mjs` and the two contact sheets were not run in round 2, because the Mac's safety check refused to run `play.mjs` three times in a row (see the report).
- The updated `mouse.mjs` (longer waits for the close views, the card opened and closed by a click away, and the skip test) has never been run.
- Whether a click really skips a close view has not been tested by a script.
- The shimmer has not been judged in motion. Sound was not heard and smooth movement was not judged.
- No child or adult has played it.

## What is still weak

- The heat shimmer cannot be seen in a still picture; it may be too faint to be worth having.
- At 1024 by 768 the people are below the director's 180 pixels.
- In the end picture Drip and Nell are about 170 pixels tall and the probe on Drip's side is small.
- The longest wait sits right at the limit of 9 seconds.
- Biscuit the dog is still tiny in the wide view.

## The proud test, round 2

1. Is it long enough? Yes.
2. Does it need more activities or scenes? No. The close views and the night give it the scenes it lacked.
3. Am I proud of it? Closer, but not yet: I cannot be proud of a round whose full proofs I could not run.
4. Am I impressed by the experience? The pictures I have seen are much better than round 1, but I have not seen the whole play through after the last changes, so not yet.
