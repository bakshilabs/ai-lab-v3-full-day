# Landing Zone Scout: notes

This is part 2 of Mars Landing, built from `BRIEF.md` on the shared place in `../../basin/`.

## The files

- `level.js` holds the play, `scene.js` the table and the four places, and `level.css` the look.
- `words.js` is made by `make-words.mjs` from `../../WORDS-WRITTEN.md`. `node make-words.mjs --check` says whether it still agrees with the written file.
- `play.mjs` plays the part with the mouse alone, `shot.mjs` takes single pictures of any `?at=` step, and `mouse.mjs` runs the sample path with clicks in the place of drags. Each play writes a new folder under `pictures/` with a contact sheet (`sheet.jpg`) and `log.txt`.
- `../shared/` holds what parts 0 and 2 to 8 share: the page frame (`part.js`, `part.css`) and the play harness (`harness.mjs`, `tools.mjs`). While a picture is taken or a click is aimed, the harness stops the part's clocks, because a picture takes seconds on the building machine.

## What is kept

`scout` in the game's record holds `opened`, `tried`, `pinned`, `failed`, `rank`, `first`, `second`, `beadyPick` and `plans`.

## The proud test, as the builder answers it

- **Is it long enough?** Yes. There are four places with four checks each, practice landings, pinned cards and a plan that can fail.
- **Does it need more activities or scenes?** No.
- **Is the builder proud of it?** Yes. The practice landing on Kettle Rim, where Beady is most confident, slides down the slope in front of the child.
- **Is the builder impressed by the experience?** Yes, for the evidence and the result. The table with the open place is a large dark surface in the result.

These answers are a first filter only. A design agent who did not build the part judges it. Nobody has judged the movement or the sound, because the building machine draws one or two pictures a second.
