# Mars Farm, the joined game: the builder's notes

## How to run it

- Serve `docs/redesign/` and open `concepts/mars-farm/game/`. A new game opens the opening; a game part-way through opens the dome map. `?map=N` shows the map as when the first N parts are done and keeps nothing on the device. `?speed=N` plays faster.
- `NODE_PATH=$(npm root -g) node shot.mjs map=1 map=9` takes pictures of the map. `node join.mjs` goes from the map into each part and back with the part's own map button. `node play.mjs` plays the whole game, and `--from N --state <run>/state-<N-1>.json` goes on from part N. Add `--size 1366x768` for the other laptop.

## What was checked (23 December 2026)

- **The whole joined game, from its title to the map of Mars, with the mouse** (`play.mjs`, which plays every part by its own sample path inside the game's frame). At 1280 by 720 it was played once without a fault: `pictures/play-1280x720-20261223-190506/`. At 1366 by 768 (`pictures/play-1366x768-20261223-202408/`) it also reached the map of Mars, but the script stopped once in Reward Remix: a bead that had been dragged was seen in its new place only after the script had stopped waiting for it, and the next click was lost. That part was played again from the same saved state without a fault (`pictures/play-1366x768-20261223-215219/`). The cause was not found; the machine was very full, and slowness is the likely one.
- `join.mjs` at both sizes: each of the nine parts opens from its sign and its map button leads back.
- The map with 1, 5 and 9 parts done, at both sizes.
- `pictures/side-by-side-20261223-1280.jpg` shows the pictures that the review asked to see side by side.
- The map of Mars at the end reports two missing files and shows [MM1] and [MM3]. It belongs to another builder. The script notes this and does not count it.

## The dome map

- The two domes' ribs are drawn at 60 per cent of their thickness and the planted racks at 1.5 times their size, on the map only (`../levels/shared/outside.js`).
- The far plain is painted `#995f53` on the map only, because the map's light turned the shared ground's `#b5553a` into `#d54c28`. With that paint the plain is seen as `#b5553a`.
- The small yellow button with the picture of the Frame shows its name under the pointer.
- The Studio opens straight after The Storm Season, and its own sign opens it again from the map.

## What was not checked

- Movement, sound and glow have not been judged by a person, and the speed on a real laptop has not been measured.
