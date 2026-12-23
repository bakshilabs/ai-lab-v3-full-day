# Mars Greenhouse Studio: the builder's notes

## How to run it

- Serve `docs/redesign/` and open `concepts/mars-farm/levels/7-greenhouse-studio/`. `?at=NAME` opens one of the places in the brief with a sample garden, which is kept apart from the child's own. `?speed=N` runs the clock faster, `?record=none` keeps nothing on the device, and `?next=` gives the page after the level.
- `NODE_PATH=$(npm root -g) node play.mjs` plays the sample path. `--fresh` plants, asks for the fresh start, keeps the garden, clears it and takes that back. `--challenge` plays Yusuf's note. `--ats` opens every named place. Add `--size 1366x768` for the other laptop. `node mouse.mjs` plays with the mouse only, first carefully and then carelessly; `--careful` leaves the second part out.
- `../../levels/shared/words.mjs 7-greenhouse-studio --check` compares the words with the writer's file.

## What was checked (23 December 2026)

The sample path at 1280 by 720 and at 1366 by 768, `--fresh`, `--challenge` and `--ats` at 1280 by 720, and the mouse, carefully and carelessly at 1280 by 720 and carefully at 1366 by 768. The last run of each found no faults. The words are the same as the writer's file. The heights of the seven crops, as seedlings and as grown plants, meet the figures of `ANSWERS.md`; the grown lettuce measures 129 pixels in the near row where 130 are asked for.

## The files

- `level.js` is the picture and the play, `things.js` holds the crops, the decorations and the drawings on the shelf, and `growing.js` says how a garden grows. `growing.js` has no picture in it, so a Node script can read it.
- The camera and the floor are those of `ANSWERS.md`: 8 tiles by 3 rows, the horizon in row 110 and the near edge in row 510. `camera-test.*` took the test pictures before anything was built, and the far row met its two measures at both sizes.

## How the crops grow

- The mission's model knows three crops. Each crop of the Studio grows as the one it is most like: the bean and the sunflower as the tomato, the pumpkin as the potato, and the strawberry as the lettuce.
- One pot counts as one of the four plants of a rack, for its water and for its food.
- "Biggest tomato" makes tomatoes and pumpkins swell. "Tallest plant" makes beans and sunflowers climb. Both are found by the same search that Dibber uses in the mission.
- The seven crops were measured after a growing under a balanced rule. The strawberry and the lettuce were too small at first and were given a larger scale; no plant's shape was changed.

## What is kept

The garden is kept by the shared frame for creative activities under `marsfarm.studio.v1`. Each item has its kind and its place, and a grown item also has its care, its health and its count, so that it stands again as it grew. The last growing is kept as well. These fields are more than the brief names. The mission's record is never written; the play script compares it byte for byte.

## What is still weak

- The dome is one light place, and the red ground outside is behind its ribs, so the picture is paler than those of the levels.
- Leila is behind the far edge of the grid for part of her walk and is then less than 150 pixels tall.
- Movement, sound and glow have not been judged by a person, and the speed on a real laptop has not been measured.

## Pictures above 0.10 per cent in the colour check

None in `pictures/play-sample-1280x720-20261223-144618/`.
