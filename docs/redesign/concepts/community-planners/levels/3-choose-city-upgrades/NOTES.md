# Level 3, Choose City Upgrades: notes

## How to run it

Serve `docs/redesign` and open `concepts/community-planners/levels/3-choose-city-upgrades/index.html`. The names for `?at=` are written at the top of `index.html`.

- `node shot.mjs <names> --name <words> --size 1280x720` takes one picture for each name.
- `node play.mjs` plays the careful path with the mouse. `--careless`, `--save`, `--bike-first` and `--forms` play the other paths. `--size 1366x768`, `--short` and `--port` also work.
- `node mouse.mjs` proves the hand.

All of them need `NODE_PATH=$(npm root -g)`. Each run writes to a new folder in `pictures/`.

## The files

`level.js` holds the steps. `street.js` holds the street, its needs and the far Old Engine. `pics.js` draws the cards, the forecast sheet and the year sheet. `words.js` holds the words from `WORDS-WRITTEN.md` and chooses which form of W84 to W89 is read. `outside.js` is the end on the map. `hand.mjs` and `run.mjs` are shared by the scripts.

RESULTS
