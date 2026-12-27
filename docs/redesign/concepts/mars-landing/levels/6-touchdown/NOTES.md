# Touchdown: notes

This is part 6 of Mars Landing, the final challenge, built from `BRIEF.md` on the shared place in `../../basin/`.

## The files

- `level.js` holds the play, `scene.js` the ground, Petrel, the crew and the flag, and `level.css` the look.
- `words.js` is made by `make-words.mjs` from `../../WORDS-WRITTEN.md`. `node make-words.mjs --check` says whether it still agrees with the written file.
- `play.mjs` plays the part with the mouse alone, `shot.mjs` takes single pictures of any `?at=` step, and `mouse.mjs` runs the sample path with clicks in the place of drags. Each play writes a new folder under `pictures/` with a contact sheet (`sheet.jpg`) and `log.txt`.
- `../shared/` holds what parts 0 and 2 to 8 share: the page frame (`part.js`, `part.css`) and the play harness (`harness.mjs`, `tools.mjs`). While a picture is taken or a click is aimed, the harness stops the part's clocks, because a picture takes seconds on the building machine.

## What is kept

`touchdown` in the game's record holds `truth`, `order`, `choice`, `failed`, `used`, `left`, `flag` and `first` (never replaced), and `mission.complete` is written at the end.

## The proud test, as the builder answers it

- **Is it long enough?** Yes. It is one decision, the landing, the first steps and the flag.
- **Does it need more activities or scenes?** No.
- **Is the builder proud of it?** Yes. Neither instrument is shown to be right until the dust settles.
- **Is the builder impressed by the experience?** Yes for the landing and the crew on the ground. The ring on the ground is a low band, because the camera is so low.

These answers are a first filter only. A design agent who did not build the part judges it. Nobody has judged the movement or the sound, because the building machine draws one or two pictures a second.
