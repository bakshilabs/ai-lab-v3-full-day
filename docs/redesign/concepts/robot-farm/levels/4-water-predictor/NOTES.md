# Water Predictor (Robot Farm, level 4): builder's notes

This is a trial level. Its words are placeholders. Questions for the director are in `QUESTIONS.md`.

## How to run it

Every script starts and stops its own small server on port 8815. Run each one from this folder as `NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node <script>`.

- `play.mjs` plays the sample path and saves numbered pictures in `pictures/play/`. It accepts `--again` (a repeat, at double speed), `--size 1024x768` and `--at <step>`.
- `mouse.mjs` does the careful play, the careless play, the clicks in the dead middle of every target, the hover check and the two other window sizes. Its pictures are in `pictures/mouse/`.
- `brain-check.mjs` proves Drip's guesses for all seven combinations of things hung on Drip, before and after the rain.
- `sheet.mjs pictures/play pictures/mouse` makes the two contact sheets.
- `shot.mjs` makes single test pictures of a step (in `pictures/test/`).
- `camtest.html`, `camshot.mjs` and `cams.json` are the camera study I used to choose the camera; the pictures are in `pictures/cams/`. They are not part of the level and can be removed.

The page honours `?speed`, `?at` and `?next`, exposes `window.farm` (`step`, `record()`, `counts`, `targets`) and posts `{robotFarm:'end'|'next', part}` to its parent page.

## The camera

The shared camera looked along the beds from the east, so bed 6's name board, standing next to the camera, filled a large part of the picture, and beds 1 and 4 were narrow. The level now sets its own camera: it stands on the slope south of the beds and looks north up the terraces through a long lens, so the six beds lie across the picture in two lines of three and every name board is about the same size. At 1280 by 720 the upper beds are 301 to 320 pixels wide and the lower beds 381 to 411 pixels wide. The price is that the people are small (Drip about 102 pixels tall, Nell about 112, Kit about 59), much less than the brief asks; this is question 1 in `QUESTIONS.md`.

## The four counts (last full run of play.mjs)

- Presses that only move on: 2.
- Decisions the child makes: 10.
- Longest wait with nothing to do: 9.7 seconds (the night).
- Time to the first thing to do: 2.8 seconds.

A careful play of the sample path takes about four minutes for a child (the night twice, about ten seconds each, and about twenty clicks of planning and probing).

## What was checked

- `play.mjs` (last full run, before the six-sign fix): no page errors and no faults. Record: Saturday flags on beds 1, 3, 4 and 6; Drip learns from the weather and the probe, not the colour; Sunday flags on beds 2, 3 and 4; first result 4 well, 1 thirsty, 1 flooded; Monday 6 well with water saved for 1 bed; 3 tries. Florence's numbers matched the signs and the counts every time.
- `mouse.mjs`: careful play 0 failures; careless play 0 failures in 10 checks (double clicks never skip a step, there is never an empty box, the end is reached); dead-middle clicks 0 failures in 20 (every bed, flag, choice, card and band button answers, and nothing else does); hover 13 of 14 living things visibly answer; the sizes 1024 by 768 and 1280 by 680 play through with 0 failures.
- `brain-check.mjs`: all seven combinations, before and after the rain, give the expected guesses.
- After the last change (signs at 15px when there are six), a single test picture at 1280 by 720 shows the six Monday signs in one row, clear of Drip and Nell.

## What was not checked

- `play.mjs`, `mouse.mjs` and the sheets were not run again after the last change to the signs, because running scripts on the Mac was refused at the end of the session. The two contact sheets on disk come from the run before that change, so picture 22 of the play sheet still shows the signs on two rows.
- `play.mjs --again` was not run to the end as a separate check; the repeat speed was seen only inside the careful mouse play.
- Sound was not heard, and smooth movement was not judged; the pictures come from a headless browser.
- No child or adult has played it.

## What is still weak

- The people are small. Drip, Nell and Kit read as figures in a landscape, not as characters the child is with. The brief's sizes cannot be met with six clickable beds in one picture.
- At 1024 by 768 the upper row of flags sits on top of the title chip and the step title (mouse pictures 504 to 506). They still click, but it looks untidy. At 1024 by 768 the six Monday signs may also wrap again.
- Biscuit the dog lies at the back of the picture, about 20 pixels long, and his answer to the mouse cannot be seen (the one failure of the hover check).
- The night is dark and short, the stars are faint, and the rain at dusk is a grey curtain rather than a lovely moment.
- The end picture turns to the water tower and Drip refilling; it is warm, but Drip is small in it and Nell does not come over to hang the probe as the brief asks.
- There is no heat shimmer on the hot afternoon.
- The match card's sentence becomes long when Drip learns from all three things.

## Finished when (from the brief)

- Six beds that can be clicked comfortably, with no board dominating: yes (play picture 01; mouse 301 and 302).
- The child probes beds and finds Drip's guesses that the weather alone cannot explain: yes (play 02, 03, 09, 10).
- The match card shows what Drip saw and its closest example: yes (play 04, 15).
- The night plays and the first result shows thirsty and flooded beds with evidence before marks: yes (play 06, 07).
- The diary writes a new page and the child chooses what Drip learns from: yes (play 12 to 16).
- The forecast changes, rain comes to beds 5 and 6, and Drip is not sure because its diary has no rainy day: yes (play 18 to 21).
- Monday shows every bed well and water saved: yes (play 22), with the signs now in one row (test picture `pictures/test/result2-1280x720.jpg`).
- The end names what Drip learns from in a sentence that follows the child's choice: yes (play 23; careless end in mouse 209).
- The colour of the frame is a trap that a careful child can find and that does no harm when kept: yes (play 14, 15; brain check).

## The proud test, round 1

1. Is it long enough? Yes. With two nights, a learning step and a second try it fills its part of the hour.
2. Does it need more activities or scenes? No more activities. The night could be a richer scene.
3. Am I proud of it? Partly. I am proud of the camera, the probing and the way the rain catches Drip out; I am not proud of how small the people are or of the night.
4. Am I impressed by the experience? Not yet fully, for the same two reasons.

Round 1 work: the camera was set inside the level; the forecast sign was made low and horizontal and hidden during results; the rain is shown by a shadow and small rain pictures, with clouds only at night; labels were made to answer the mouse; Drip was given its own answer to a hover and a click; the Monday signs were kept to one row.

The size of the people needs the director's answer to question 1, and making the night richer would be a design decision, so I stopped there. Rounds 2 and 3 were not started.
