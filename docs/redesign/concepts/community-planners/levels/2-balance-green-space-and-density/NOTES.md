# Level 2: Balance Green Space and Density

## How to run it

- Open `index.html` from a small server for `docs/redesign`. `?at=<name>` opens one step alone; the names are at the end of `level.js`.
- `NODE_PATH=$(npm root -g) node shot.mjs [names] --size 1280x720 --name <words>` takes single pictures.
- `node play.mjs`, `node play.mjs --few`, `--careless` and `--own` play the four paths; `--size 1366x768`, `--short` and `--name` may be added. `node mouse.mjs` proves the hand. The scripts use port 9402 unless `--port` is given.

## The files

- `level.js` the steps, the rings, the slip, the cards and the tray. `yard-top.js` the frames, the greens, the shadows, the people and the Saturday. `extras.js` the small objects that the sentences name and the building of the Top Yard. `outside.js` the building film in its two parts, the crew's tower and then the deck. `pics.js` the small drawings on paper. `words.js` the writer's words.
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

## The designer's 22 answers, carried out on 23 December 2026

- `extras.js` is new. It holds the faces that can always be seen, the cardigan, the basket, the pram, the walking frame, a short flight of steps and the building of the Top Yard. Nothing in `yard/` was changed.
- Fault 3 failed its test and was left as it was. By the rule, with nine frames of four floors, the ring of plot c2 and the ring of plot a3 would have their centres 9 pixels apart, b1 and a2 would be 34 pixels apart, and c1 and b2 would be 49 pixels apart, where 52 are needed. `pictures/top-rings-test-1280.jpg` shows the nine places drawn over the built rings.
- The turning outline: "Ask Florence" while the slip has changed and a wish has been heard, or before the first Saturday when she has never been asked; then "Let Saturday happen" when a frame has changed; then the families' tab until one wish has been heard; then "Keep this yard" when nobody is not happy; otherwise nothing. The function is `next()` in `level.js`.
- The pair with the pram and the walking frame are the last of the six who asked for a front door. With six front doors one is theirs. With fewer, their home is up the stairs, and they wait at the foot of a short flight of steps, which was added so that there are stairs to wait at.
- The film that hands the level over counts at most one second for each picture that is drawn, so that a slow start does not swallow it.
- Marta stands on the paving now and not half a unit inside it, so that her basket can be seen.

## What is still weak

- With nine tall frames the yard is dark, and the nine top rings stand close together in one line under the slip.
- The steps at the foot of which the pair waits are partly hidden when the only near frame also has the washing line.
- The walking frame at the gate stands close to the right edge of the picture, and its feet are below it.
- Movement, sound and the lighting effects have not been judged by a person. On this machine only one or two pictures are drawn in a second.

## The four questions of the proud test, as a first filter only

1. Is it long enough? Yes: the careful path has three Saturdays and about thirty decisions.
2. Does it need more activities or scenes? No. Stretching, swapping, changing the goal and watching are four different things to do.
3. Am I proud of it? Yes for the yard, the Saturday and the price that people pay at the gate; not yet for the darkness of nine tall frames.
4. Am I impressed by the experience a child will have? Yes, chiefly because the notice plan looks like a success until Saturday shows who it left out.

## Two small things to know

- "Next", "Pause" and the other buttons of the pages take no press in their first half second, because the mouse script showed that a double click skipped a page and stopped the Saturday film.
- The mouse script met only seven toys in the open part of the picture, and it did not measure that each one moved. `mouse.mjs` was not run at 1366 by 768.
- A held foot ring counts its own place as its plot, so that it can be let go where it is drawn. The bird paper's top was moved from 84 to 112 pixels so that it does not touch the "Lay every frame flat" button. The box that answers the pointer on each child is no taller than the child, so that the washing basket behind them can be clicked.

## The plays after the 22 answers, 23 December 2026

- The careful, careless, own and few paths and the mouse route each ended with no fault and no page error at 1280 by 720 and at 1366 by 768. The joined sheets are `pictures/contact-sheet-round-2-1280.jpg` and `pictures/contact-sheet-round-2-1366.jpg`.
- The 30-second wait for the held words was watched to the end in `pictures/play-careful-1280-r2-z`. The other runs waited 3 seconds.
- The careful play at 1280 was repeated on the final code (`play-careful-1280-r2-final2`). The careless, own and few plays at 1280 and the careful play at 1366 were made before the last two small changes (when "Ask Florence" has the outline after a first Saturday, and the children's pointer box).

## Round 2, 23 December 2026

- The person with the walking frame stands nearer the middle of the gate. The frame is between 1168 and 1215 pixels across and its feet are at about 557. The family that stood behind now stands at the right. The tab for front doors moved with its speaker, from 1212,470 to 1156,478, so that it covers no face. The picture is `pictures/round-2-gate-1280.png`.
- While the Saturday film or the film at the end is held, its button says "Carry on" (W283).

## The proud plan of the joined game (24 December 2026)

While Florence's proposal is shown, all of the child's frames are at 30 per cent and every block of her plan has a dashed outline and a pale teal fill on the faces that the camera sees, also a block that she would leave as it is. The lines that stand behind a nearer block of her plan are left out, because with the pale fill alone nine blocks could still not be counted. The yellow rings stay, because they can be dragged in this state. Pictures: `pictures/shots-proud2-1280/`.
