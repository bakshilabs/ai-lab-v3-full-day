# Grid Balancer (Power City, step 4): notes

This level is built from `BRIEF.md` in this folder, `../../DIRECTION.md` and `../../BUILDER-RULES.md`, on the shared city in `../../city/` (unchanged) and the level kit. Every word on the page is a labelled placeholder taken from the brief. Where the brief was silent, the choice is listed in `QUESTIONS.md`.

## What the child does

The child stands on the Grid Hall's balcony at five in the evening, looking south-east over the canal, the Big Wheel, the glasshouses and Neon Row. A great brass balance hangs in front of the city. Its left pan holds the power being made right now and its right pan the power being used right now, one glowing ball for each jar of power. Amara stands at the right with her lantern and the Forecaster stands at the left.

1. Before the evening begins, more power is made than used. The child switches things on with the three yellow rings in the city (the glasshouse lamps, the Big Wheel's lights and the shop signs) and moves the tap with its three yellow plates (Pour from the jars, Rest, Fill the jars). When the balance is level the clock starts.
2. The first evening plays from 17:00 to 23:00 with no forecast, 12 seconds to the hour. The sun sets, people cook, the wind picks up and people go to bed, and the balance tips each time. When too much is used, the homes flicker. When too much is made, sparks fly and the jars fill up and spill (shown as "Jars wasted"). A pen draws the balance as a line on a paper roll along the rail.
3. At 23:00 the line lifts off the roll and hangs across the sky at the top right. The result gives two sentences, with a tick or a dash and no colour alone: how many of the 6 hours the balance was level, and how many hours the glasshouse lamps were on (the plants need 3).
4. The child plays the same evening again with the Forecaster's ribbon: six cards move from the Forecaster towards "Now", each showing which way the balance will tip in that hour. The 20:00 card is not sure, and the gust does not come.
5. The child can play this evening again, try the parade evening, or keep the steadiest evening. The kept line glows at the top, the controls fade away, the city lights up and the family cheers. The last button goes back to the city map (or names the next part with `?next=`).

## The record and messages

- The record is `powercity.v1` in local storage. This level writes `balance: { runs, kept }`, where each run has the evening, whether the ribbon was shown, the line (72 points, one a second), the level hours, the lamp hours and the jars wasted. It adds 4 to `done`.
- Inside the joined game it posts `{ powerCity: 'end', part: '4-grid-balancer', level: 4 }` when the child keeps an evening, and `{ powerCity: 'next', ... }` from the last button. Played by itself, the last button reloads the level.
- `window.pc` is for the play script only: `ready`, `log`, `counts`, `step`, `state()`, `runs()`, `record()`, `say()`, `where(name)` and `world(point)`. The play script reads it and never calls the level's functions.

## Files

- `index.html` and `level.js`: the level. `sums.js`: the numbers of the brief as a plain model with no drawing, checked by `check-sums.mjs`.
- `play.mjs`: plays the level with a real mouse. Run it from this folder with `NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node play.mjs <part>`, where the part is `sample`, `players`, `careless`, `sizes`, `toys` or `sheet`. Each part starts and stops its own small server on port 8835.
- `pictures/play/`: the pictures, and `sheet.jpg`, the contact sheet (copied to `pictures/sheet.jpg`).
- The working files from choosing the camera and fixing the layout were deleted on 7 Dec 2026.

## Directed changes (director, 7 Dec 2026)

The family now stands across Eco Road from Canal Square and can be seen all through the evening: they cheer when the balance comes level and look up at their windows, which flicker, whenever it is not. The parade evening is part of the path: after the evening with the forecast the yellow button is "Try the parade evening", "Keep my steadiest evening" appears only after the parade evening, and "Play this evening again" is always there as a white second button. The pans' name plates, and the rings' names, are kept clear of every ring, name, tag, plate, the paper roll and the place chip in every frame; a watcher in `play.mjs` counted no overlap in about 7,500 frames of the sample path and about 2,800 frames at each of three sizes, and no frame in which a family member's head was covered. A careful play of the three evenings now takes about four and a half minutes at normal speed. The numbers and the length of the hour are unchanged.

Later the same day (director): the family moved again, from across Eco Road (where they were only about 25 pixels tall) to their own balcony in the foreground, beside the rail, between the glasshouse ring and the Made pan, with their lit window behind them. At 1280 by 720 the grown-ups are about 145 pixels tall and the children about 90. They face the child and cheer when the balance comes level, and turn a little towards their window, which dims and flickers with the city's homes, when it is not. To make room, the glasshouse leaves sit above the glasshouse's name, and below 1280 wide the balance is drawn smaller in proportion. A pan's name plate now tries several places under, above and beside its dish and takes the first one that touches nothing. The watcher found no overlap and no covered head at any size, and the careless and toys runs passed on this build.

## What was checked, with a real mouse (7 Dec 2026, on the Mac)

- The numbers: doing nothing after the start gives 2 of 6 level hours; the brief's way, each change 3 seconds late, gives 5 of 6; the brief's way on time gives 6 of 6 with the lamps on for 3 hours. These match `check-sums.mjs`.
- The sample path: the first evening played 3 seconds late gives 5 of 6, and the evening with the ribbon played on time gives 6 of 6, so Florence says "With the ribbon you were ready before each change came." The record is written with `done: [4]`. The counts were 15 decisions, 2 presses to move on, a longest wait of 1.3 seconds, and the first action after 5 seconds.
- Yellow means clickable: while the evening runs the rings and plates are yellow; in the result, the choice and the end they turn pale and dashed, are not yellow, and only nudge when clicked. Checked from the computed colours.
- A careless player (24 fast clicks in the wrong places, clicks during the line's lift, a triple click on the next button) broke nothing, and the triple click started only one evening.
- Twenty things that are not buttons (Florence, her words, the clock, the gauge, the pan names, the paper, the Now mark, the leaves, a Waiting tag, a ring name, Amara, the Forecaster, both pans, two of the family, Nell, the sky, a street and the roofs) each answered a click with a sound, checked by counting sounds started; none of them started the evening.
- Three sizes (1024 by 700, 1366 by 768 and 1920 by 1080) and 1280 by 720: no words are cut, and nothing overlaps the rings except as noted below.
- No page errors in any run.

## Not checked

- Sound and smooth movement as a child hears and sees them; the pictures and counts cannot judge these.
- The messages inside the joined game, because the joined game does not exist yet. The level was only played by itself.
- A touch screen. The level is made for the mouse.

## How long it takes

A careful child takes about three and a half minutes for the two evenings at normal speed (each evening is 72 seconds, plus the start, the two results and the choice). Playing the parade evening as well adds about a minute and a half. The brief says the level takes about 8 minutes, so a child who keeps the steadiest evening after two evenings finishes well short of that. A child reaches about 8 minutes only by playing four evenings. Whether to lengthen the hour, or to ask the child to play the parade evening before keeping one, is for the director (`QUESTIONS.md`, 12).

## The proud test (four questions, after one round of repairs)

1. **Is it long enough?** No, not against the brief's 8 minutes, as above. It is not short for what it teaches: two evenings are enough to feel the difference the forecast makes.
2. **Does it need more activities or scenes?** Not more activities; everything in the brief is built. It needs the director's answer on length.
3. **Am I proud of it?** Mostly yes. The live balance, with the city flickering when too much is used and sparks flying when too much is made, and the pen drawing the evening on the roll, works well, and the numbers match the brief exactly with a real mouse. I am not proud of the hidden family during the evening or of how busy the picture is.
4. **Am I impressed by the experience?** Yes by the moment the ribbon's cards slide towards "Now" and the child gets ready before the sun sets; less by the first look at the opening picture, which takes a moment to read.

Repairs made in the round: the hung lines had no position and were hidden under the place chip; Amara and the Forecaster were pushed towards the middle and covered by the pan and a ring; two ring names ran into other tags; the line's lift jumped instead of floating; the yellow flickered off for 0.6 seconds as the evening began; Florence's words faded out and in again when the result's buttons arrived; and the controls stayed on screen at the end.

## Still weak

- The family stands on Canal Square, which from this camera is behind the "Pour from the jars" plate during the evening. They are seen only at the end, when the plates fade away (`QUESTIONS.md`, 10).
- The picture is busy: the balance crosses the Big Wheel and the city, with three rings and their names. It reads clearly in the pictures, but a child's first look may take a moment.
- When much more is used than made, the "Made" name plate rises close to the Big Wheel's "Waiting" tag for a moment (`QUESTIONS.md`, 11).
