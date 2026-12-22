# Terrain Trainer: notes

This is part 1 of Mars Landing, built from `BRIEF.md` on the shared place in `../../basin/`. Nothing in `basin/` was changed.

## The files

- `index.html`, `level.css`, `level.js` (the play) and `scene.js` (the picture, the drawer, the shelf that comes forward, and where each card stands).
- `words.js` is made by `make-words.mjs` from `../../WORDS-WRITTEN.md`. `node make-words.mjs --check` says whether it still agrees with the written file.
- `play.mjs` plays the sample path, `--again`, `--careless` and `--ats`, and `--clicks` carries everything with two clicks. `mouse.mjs` runs the sample path with clicks at both sizes. `shot.mjs` takes single pictures. `tools.mjs` is shared by the three.

## What is kept

`trainer` in the game's record holds `sort`, `first`, `tries`, `kept`, `knowsSlopes`, `looked` and `paired`. The page sends `{ marsLanding: 'end', part: 'trainer' }`, `'next'` and, from the round map button, `'map'`.

## The proud test, as the builder answers it

- **Is it long enough?** Yes. There are five cards, a test row, two ways of looking inside Beady, and as many trainings as the child likes. A person has not timed it.
- **Does it need more activities or scenes?** No. The sort, the compare stand and the shelf are three different things to do.
- **Is the builder proud of it?** Yes. The change from two right to six right, with the earlier rows still in view, can be seen at a glance.
- **Is the builder impressed by the experience?** Partly. The pictures and the steps hold together, but this machine draws one or two pictures a second, so nobody has yet judged the movement or the sound. The plain back of the compare stand is a large empty surface until a picture stands on it.

These answers are a first filter only. A design agent who did not build the part judges it.
