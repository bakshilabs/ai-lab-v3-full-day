# Mars Farm, the joined game: the builder's notes

## How to run it

- Serve `docs/redesign/` and open `concepts/mars-farm/game/`. A new game opens the opening; a game part-way through opens the dome map. `?map=N` shows the map as when the first N parts are done and keeps nothing on the device. `?speed=N` plays faster.
- `NODE_PATH=$(npm root -g) node shot.mjs map=1 map=9` takes pictures of the map. `node join.mjs` goes from the map into each part and back with the part's own map button. Add `--size 1366x768` for the other laptop.

## What was checked (23 December 2026)

@@CHECKED@@

## The dome map

- The two domes' ribs are drawn at 60 per cent of their thickness and the planted racks at 1.5 times their size, on the map only (`../levels/shared/outside.js`).
- The far plain is painted `#995f53` on the map only, because the map's light turned the shared ground's `#b5553a` into `#d54c28`. With that paint the plain is seen as `#b5553a`.
- The small yellow button with the picture of the Frame shows its name under the pointer.
- The Studio opens straight after The Storm Season, and its own sign opens it again from the map.

## What was not checked

- Movement, sound and glow have not been judged by a person, and the speed on a real laptop has not been measured.
