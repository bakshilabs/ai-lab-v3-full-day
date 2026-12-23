# A Red Light Grows (the opening): notes

This is part 0 of Mars Landing, built from `BRIEF.md` on the shared place in `../../basin/`: the title over the map of Mars, the ride from Lantern, the crew in orbit, the briefing, Beady, and the choice of the colour.

## The files

- `level.js` holds the steps, `ride.js` the title, the map of Mars and the ride, and `level.css` the look.
- `words.js` is made by `make-words.mjs` from `../../WORDS-WRITTEN.md`. `node make-words.mjs --check` says whether it still agrees with the written file.
- `play.mjs` plays the part with the mouse alone, `shot.mjs` takes single pictures of any `?at=` step, and `mouse.mjs` runs the sample path with clicks in the place of drags. Each play writes a new folder under `pictures/` with a contact sheet (`sheet.jpg`) and `log.txt`.
- `../shared/` holds what parts 0 and 2 to 8 share: the page frame (`part.js`, `part.css`) and the play harness (`harness.mjs`, `tools.mjs`). While a picture is taken or a click is aimed, the harness stops the part's clocks, because a picture takes seconds on the building machine.

## What is kept

`colour` in the game's record. The page sends `start`, `end`, `next` and `map` messages to the joined game.

## The proud test, as the builder answers it

- **Is it long enough?** Yes. It is an arrival and not a game, and the ride can be skipped once it has been seen.
- **Does it need more activities or scenes?** No. The child chooses the colour that every later part carries.
- **Is the builder proud of it?** Yes. Mars fills the window behind the crew, and the chosen colour appears on the lander at once.
- **Is the builder impressed by the experience?** Mostly. The crew stand rather still while Florence speaks.

These answers are a first filter only. A design agent who did not build the part judges it. Nobody has judged the movement or the sound, because the building machine draws one or two pictures a second.
