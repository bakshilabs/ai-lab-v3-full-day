# Sensor Fusion: notes

This is part 3 of Mars Landing, built from `BRIEF.md` on the shared place in `../../basin/`.

## The files

- `level.js` holds the play, `screens.js` the three instruments and the result cards, `scene.js` the room, and `level.css` the look.
- `words.js` is made by `make-words.mjs` from `../../WORDS-WRITTEN.md`. `node make-words.mjs --check` says whether it still agrees with the written file.
- `play.mjs` plays the part with the mouse alone, `shot.mjs` takes single pictures of any `?at=` step, and `mouse.mjs` runs the sample path with clicks in the place of drags. Each play writes a new folder under `pictures/` with a contact sheet (`sheet.jpg`) and `log.txt`.
- `../shared/` holds what parts 0 and 2 to 8 share: the page frame (`part.js`, `part.css`) and the play harness (`harness.mjs`, `tools.mjs`). While a picture is taken or a click is aimed, the harness stops the part's clocks, because a picture takes seconds on the building machine.

## What is kept

`fusion` in the game's record holds `m1` to `m3`, `first` (never replaced) and `bouncers`, with the place, the metres and the direction of every Bouncer.

## The proud test, as the builder answers it

- **Is it long enough?** Yes. There are three disagreements, three checks for each, and a second set of Bouncers.
- **Does it need more activities or scenes?** No.
- **Is the builder proud of it?** Yes. A different instrument is fooled each time, and the child can see it happen.
- **Is the builder impressed by the experience?** Yes for the three screens. The room round them is plain.

These answers are a first filter only. A design agent who did not build the part judges it. Nobody has judged the movement or the sound, because the building machine draws one or two pictures a second.
