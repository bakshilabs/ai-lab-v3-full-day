# Level 2: Balance Green Space and Density

## How to run it

- Open `index.html` from a small server for `docs/redesign`. `?at=<name>` opens one step alone; the names are at the end of `level.js`.
- `NODE_PATH=$(npm root -g) node shot.mjs [names] --size 1280x720 --name <words>` takes single pictures.
- `node play.mjs`, `node play.mjs --few`, `--careless` and `--own` play the four paths; `--size 1366x768`, `--short` and `--name` may be added. `node mouse.mjs` proves the hand. Port 9402.

## The files

- `level.js` the steps, the rings, the slip, the cards and the tray. `yard-top.js` the frames, the greens, the shadows, the people and the Saturday. `outside.js` the building film. `pics.js` the small drawings on paper. `words.js` the writer's words.
- The unfinished yard is kept in the record's field `polesYard`, so that a child who goes to the map finds it again. The field `poles` is written after every Saturday and when the yard is kept.

## What was checked, all in software drawing on a shared machine

- The careful, few, careless and own paths were played with the mouse at 1280 by 720 and at 1366 by 768. The careful path has three Saturdays and then opens the level again as from the map, changes one frame and keeps the yard a second time. At every Saturday each row's mark and the price board were compared with the model. The contact sheets of each size are joined in `pictures/contact-sheet-1280.jpg` and `pictures/contact-sheet-1366.jpg`.
- `mouse.mjs` played one rough route at 1280 by 720 with double clicks, clicks during both films and clicks on toys and labels.
- The words that wait for "Next" were watched for 30 seconds in the careful run called `t2` and for 3 seconds in the other runs.

## The counts

- Presses that only move on: the three pages, W69 and, when somebody is not happy, W67, so four or five. The brief allows four.
- Decisions on the careful path: 30. The brief asks for at least 8.
- The longest wait is the first Saturday, 12 seconds; the building film is 15 seconds and has "Pause".
- The first action can come on page 2. The scripts wait on the pages on purpose, so their figure for the first action is not a child's.

## "Finished when", item by item

- The model and Florence's plans: these belong to `yard/model-check.mjs`, which was not changed or run here.
- The floors can be counted in the near and far columns in every arrangement that leaves the far frames in sight. With nine frames of four floors the near frames hide the middle floors of the far ones; every ring is still in sight.
- The coins on the price board (24 pixels) can be counted at both sizes. The coins in the purses of the nearest families can be counted; those at the back are partly hidden.
- Shadow on grass, shadow on a frame and sunny grass differ in lightness as well as in colour. This was judged by eye from the pictures and not measured.
- The rings of the far columns are drawn over the near frames. The slip, the rack, the list and the two boards cover no ring.
- The five groups can each be told apart at the midday moment; see `saturday-1` in the careful and own paths.

## What is still weak

- With nine tall frames the yard is dark, and the nine top rings stand close together in one line under the slip.
- Florence's band shows the sentence about the rings while Saturday plays, because no other sentence is written.
- Marta's cardigan, the washing basket, the pram and the walking frame are not in the shared place (QUESTIONS.md, 19).
- In the building film most of the Top Yard stands behind the houses of First Street, so low blocks can hardly be seen from the deck.
- Movement, sound and the lighting effects have not been judged by a person. On this machine only one or two pictures are drawn in a second.

## The four questions of the proud test, as a first filter only

1. Is it long enough? Yes: the careful path has three Saturdays and about thirty decisions.
2. Does it need more activities or scenes? No. Stretching, swapping, changing the goal and watching are four different things to do.
3. Am I proud of it? Yes for the yard, the Saturday and the price that people pay at the gate; not yet for the darkness of nine tall frames.
4. Am I impressed by the experience a child will have? Yes, chiefly because the notice plan looks like a success until Saturday shows who it left out.

## Two small things to know

- "Next", "Pause" and the other buttons of the pages take no press in their first half second, because the mouse script showed that a double click skipped a page and stopped the Saturday film.
- The mouse script met only seven toys in the open part of the picture, and it did not measure that each one moved. `mouse.mjs` was not run at 1366 by 768.
