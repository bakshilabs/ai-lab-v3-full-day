# Mars Farm, the joined game: the builder's notes

## How to run it

- Serve `docs/redesign/` and open `concepts/mars-farm/game/`. A new game opens the opening; a game part-way through opens the dome map. `?map=N` shows the map as when the first N parts are done and keeps nothing on the device. `?speed=N` plays faster.
- `NODE_PATH=$(npm root -g) node shot.mjs map=1 map=9` takes pictures of the map. `node join.mjs` goes from the map into each part and back with the part's own map button. Add `--size 1366x768` for the other laptop.

## What was checked (23 December 2026)

- The map with 1, 3, 5, 7 and 9 parts done, at 1280 by 720: no sign, line or button lies over another.
- `join.mjs` at 1280 by 720 and at 1366 by 768: with a finished record the three choices stand on the map, each of the eight built parts opens from its sign and shows in the frame, and its map button leads back. The first run of this check found that the frame did not take the pointer at all, so no part could be played inside the game. It was repaired.

## What was not checked

- **The whole joined game has not been played from the title to the map of Mars.** The rules ask for that play when every part exists, and Mars Greenhouse Studio does not.
- Movement, sound and glow have not been judged by a person.

## Mars Greenhouse Studio, the stop case

`dome/ANSWERS.md` says that the builder of the Studio takes one test picture at each size first, and stops if the farthest tiles are under 36 pixels deep. The test pictures are in `../levels/7-greenhouse-studio/pictures/camera/`. With the horizon at row 110 and the near edge at row 500, the farthest tile is at most 21.7 pixels deep with five rows of tiles, 28 pixels with four rows and 39 pixels with three rows. With the near edge at row 530 the first two become 23.4 and 30. The farthest tiles also cannot be 70 pixels wide between 200 and 1080 across.
