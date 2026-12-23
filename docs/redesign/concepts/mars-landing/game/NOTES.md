# Mars Landing, the joined game: notes

This folder joins the opening, the seven parts and the closing round the Landing Chart. The game's id is `mland` and its finished list is kept in `marslanding.game.v1`.

## The files

- `index.html`, `game.css` and `game.js` are the frame: the ride from the map of Mars, the parts, the chart between them, the round map button and the small buttons.
- `chart.js` draws the Landing Chart from the record, with a mark for every try, failed ones too.
- `sample.js` holds ready-made records for pictures.
- `words.js` is made by `make-words.mjs` from `../WORDS-WRITTEN.md`. `node make-words.mjs --check` says whether it still agrees with the written file.
- `shot.mjs` takes pictures of the chart after any part, for either landing place (`node shot.mjs 0 1 "9&aim=A&failed" --out=<name> --size=1366x768`).
- `play.mjs` plays the whole joined game with the mouse, using each part's own play script. With no flag it is the straight route. `--careless` fails and tries again, `--back` goes back into finished parts from the chart. `--from=N --state=<run>/state-<N-1>.json` starts at a later part, and `--to=N` stops at an earlier one.

## What is kept

- The core of the game is finished at the end of Touchdown. The closing can then be reached without the Mars Expedition Studio.
- "Replay Mission" and "Start a new game" leave `marslanding.creative.v1` and `marslanding.rewards.v1` as they are.
- The first result of each part is written once and is never replaced.

## What is not settled

`QUESTIONS.md` holds what the builder had to choose, and `NEW-WORDS.md` the sentences that are missing or borrowed from another game.

**The whole plays without a fault (23 December 2026).** Straight through at 1280 by 720 in `pictures/play-straight-1280x720-20261223-170025/`, and at 1366 by 768 in `pictures/play-straight-1366x768-20261223-142511/`. The careless route at 1366 by 768 is in two folders, because the script of the Studio did not leave the part in the first one: `pictures/play-careless-1366x768-20261223-194444/` and `pictures/play-careless-1366x768-20261223-215835/`. Every part opened from the chart and closed again is in `pictures/play-back-1280x720-20261223-215148/`.
