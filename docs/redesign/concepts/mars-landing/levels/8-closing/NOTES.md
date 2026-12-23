# Blue at Sunset (the closing): notes

This is part 8 of Mars Landing, built from `BRIEF.md` on the shared place in `../../basin/`: the Mission Debrief, Florence's three questions, the badge and the postcard, the class question, and the look west.

## The files

- `level.js` holds the steps, `scene.js` the ramp at sunset, `pics.js` the pictures and the choice of sentences from the record, `samples.js` ready-made records, `rewards-data.js` the badge, the fact and the postcard (the joined game uses them too), and `level.css` the look. `quiz-check.mjs --one-sheet` runs the shared check of the question sheets.
- `words.js` is made by `make-words.mjs` from `../../WORDS-WRITTEN.md`. `node make-words.mjs --check` says whether it still agrees with the written file.
- `play.mjs` plays the part with the mouse alone, `shot.mjs` takes single pictures of any `?at=` step, and `mouse.mjs` runs the sample path with clicks in the place of drags. Each play writes a new folder under `pictures/` with a contact sheet (`sheet.jpg`) and `log.txt`.
- `../shared/` holds what parts 0 and 2 to 8 share: the page frame (`part.js`, `part.css`) and the play harness (`harness.mjs`, `tools.mjs`). While a picture is taken or a click is aimed, the harness stops the part's clocks, because a picture takes seconds on the building machine.

## What is kept

The first answers are kept in `marslanding.quiz.v1`, the rewards in `marslanding.rewards.v1`, and the child's own postcard in `marslanding.postcard.v1`.

## The proud test, as the builder answers it

- **Is it long enough?** Yes.
- **Does it need more activities or scenes?** No.
- **Is the builder proud of it?** Yes. The debrief tells what this child did, failed tries too, and the postcard is a picture of this child's landing.
- **Is the builder impressed by the experience?** Yes for the sunset. The seven cards of the debrief are a full page.

These answers are a first filter only. A design agent who did not build the part judges it. Nobody has judged the movement or the sound, because the building machine draws one or two pictures a second.
