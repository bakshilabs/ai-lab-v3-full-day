# Robot Farm, level 0: "A robot that has never seen a tomato"

Every word on the screen is a placeholder copied from `BRIEF.md`, and the corner label says so.

## How to run it

The level is `index.html` in this folder. It needs a local web server rooted at `docs/redesign`, because it loads `../../../level-kit/`, `../../farm/` and `../../../city-streets/journey/world.js`. The scripts start and stop their own server on port 8811 and use the Mac's own graphics:

- `NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node play.mjs` plays the sample path with the mouse and saves `pictures/play/` with its contact sheet `pictures/play/sheet.jpg`. `--again` takes the other path ("This is not a tomato" first, a second match card, a change of badge, then "Play again"); `--size 1024x768` and `--size 1280x680` change the window; `--at map landing show emblem end` saves single pictures.
- `NODE_PATH=... node mouse.mjs` proves the hand and saves `pictures/mouse/` with `pictures/mouse/sheet.jpg`.
- `NODE_PATH=... node shot.mjs map landing show emblem end flag fly:4` saves single pictures for checking into `pictures/check/` (`fly:4` is the flight four seconds after the press; `flag` is the turn to the flagpole).

The page takes `?speed=2` (twice as fast), `?at=map|landing|show|emblem|end` and `?next=<words>` (the words of the last button inside the joined game).

## What the joined game can use

- `window.farm`: `step`, `record()` (the text of `robotfarm.v1`), `counts`, `targets` (screen positions of everything that can be pressed now, for the mouse script only), `level` (0), `part` ('0-opening'), `framed`, `busy`, `shown`, `said`, `bubble`, `ready`.
- Messages to the parent page: `{ robotFarm: 'end', part: '0-opening' }` when Grandad Joe calls, and `{ robotFarm: 'next', part: '0-opening' }` when "Go to the farm map" (or the `?next` words) is pressed.
- The record: `put('emblem', name)` from `farm/record.js`, with `apple`, `bee`, `raindrop` or `leaf`. If the child never chooses, the farm's ready-made value `apple` stands.

## What is built

1. **The world map**, from the shared twelve-town map, at dawn. Eco Town, City Streets and Sky Routes carry "Finished", Robot Farm carries "Next" and is drawn in full colour from the farm's layout. Florence's house has a warm light in its windows. The orange air taxi waits on its pad by the Sky Tower. One yellow button: "Fly to Robot Farm".
2. **The flight**, 8.6 seconds over the map and 2.4 seconds of landing. The camera drops from the map to just behind and above the taxi, south over Eco Town ("There is Eco Town below us."), west along Farm Road past Florence's lit house, and down to the farm as the dawn turns pink ("The farm is just ahead. Look, the sun is coming up."). A dawn mist fills the picture for about a second while the farm scene takes over.
3. **The landing**: the taxi comes down beside the barn, the camera looks up at the barn's digital clock (06:30) and the flag, the cockerel crows, the door opens towards the camera, Nell waves, and the camera settles to the child's eye height three steps from Pip. The first click is possible 0.8 seconds after touchdown. The taxi closes its door and flies away over the barn.
4. **The tomato**: the tomato in Nell's basket has a yellow disc. Pip's arm lifts it beside its lens (not over its face), the lens turns, the mosaic builds row by row in Pip's eye at the top left, the lamp turns pale blue and a question mark shows. Two yellow buttons. "This is a tomato" turns the lamp green, a page with the tomato's picture flutters down onto Pip's side, and the tomato goes back. "This is not a tomato" makes Pip answer "Not a tomato!" from the brain, Nell laughs, and the step repeats (see `QUESTIONS.md` 16).
5. **Showing things**: the second tomato in the basket, the red apple on the trough, Biscuit's ball between his paws and the green tomato on a crate, each with a yellow disc. While Pip answers, the other discs go grey and a click on one adds "Wait for Pip to answer." to Florence's words. Pip's bubble sits above its head. The ball joke plays in about 4.4 seconds: Pip puts the ball proudly in Nell's basket, Biscuit barks and jumps, Nell laughs, the hens scatter, and the ball goes back to Biscuit. A second click on a shown thing opens the match card. After three things, "Pip needs more examples" appears at the right end of the band.
6. **The badge**: Nell puts the basket down and holds a board of four enamel badges on yellow discs, below her face. The chosen badge flies onto Pip, Pip turns a little to show it, the camera turns to the flagpole, the flag runs up with the badge, and Digby, Fern and Drip roll round the barn and stand under it with the badge; then the camera comes back. The child can change the badge.
7. **The end**: Grandad Joe calls from the barn door in a bubble, Florence says the brief's line, and "Go to the farm map" appears. Alone, "Play again" follows; inside the game the button carries the `?next` words.

## The four counts (sample path, 1280 by 720)

- Presses that only move the story on: **3** ("Fly to Robot Farm", "Pip needs more examples", "Go to the farm map").
- Real decisions: **6** (the label, four things shown, the badge).
- Longest wait: **11 seconds** (the flight from the press to the first possible click in the yard, 11.2 to 11.3 seconds measured).
- First action: the button is there **0 seconds** after the map opens; the first click in the yard is possible **0.8 seconds** after touchdown.

A careful play by a child who reads every line and opens one match card takes about three to four minutes; the scripted careful play, which reads nothing, takes about one and a half minutes.

## What was checked

- `play.mjs` (sample path): no page errors; every one of Pip's four answers and Florence's four lines agrees with `farm/brain.js` (Tomato, Tomato, Tomato, not sure); no word is cut, smaller than 14 pixels, or past the window; record `{"emblem":"bee"}`. There are no numbers in Florence's lines in this level, so the number check has nothing to compare.
- `mouse.mjs`: the careful play at 1280x720, 1024x768 and 1280x680 ends with 3 move-on presses, 6 decisions and the chosen badge in the record, with no word past the window. The careless play (double clicks on every button, a double click and an extra click on the tomato, ten clicks on the empty picture, clicks on Florence's words and on the title during the flight, a click on a second thing while Pip answers, a click on another badge while the flag runs up) moves on and decides only once each time. The dead middle of each of the four things and each of the four badges chooses that one and no other. Hover: 11 of 12 checked things answer (Florence's portrait, the title and the placeholder label nod; Pip, Grandad Joe, a hen, the two crates, the trough and Nell's basket answer with their sounds; Nell answers by turning to the pointer). Biscuit wags his tail but makes no sound on a hover, which the shared farm decides (`QUESTIONS.md` 17).
- There is nothing to drag in this level, so click-then-click does not apply.

## What was not checked

- I cannot hear sound in this setting. The sounds are called (the mouse script records the toy sounds by name), but whether they are pleasant, balanced and well timed has not been heard.
- Smooth movement was seen only in still pictures, not watched.
- `play.mjs --again` and `play.mjs --size` were written but the final pictures come from the default run and `mouse.mjs`, which covers both other sizes.

## What is still weak

- The farm on the world map is a plain block model; it reads as a farm but is less rich than the farm the child lands in.
- The turn to the flagpole shows a wide, misty field, and the edge of Pip's head can be seen at the lower right.
- Pip's badge is small on its side (the badge size is set in `farm/robots.js`), so the snap is seen more than the badge.
- In the end picture the three robots stand back at the left edge, partly behind Pip's eye window.
- At 1024 by 768 Biscuit's ball disc sits close to the right edge, inside the picture.
- Nell may read as a man to a child (`QUESTIONS.md` 19).

## The proud test, round 1

Looking at `pictures/play/sheet.jpg` and `pictures/mouse/sheet.jpg` as a child of 8 to 12 would:

1. **Is it long enough?** Yes. The opening has a journey, a meeting, a teaching moment, four things to show with a joke in the middle, a badge and a call to go on. It takes three to four minutes when the words are read, which is what the brief asks of an opening.
2. **Does it need more activities or scenes?** No. Adding more would change the brief's story, which I may not do; the level already has two scenes (the map flight and the farmyard) and a turn to the flagpole.
3. **Am I proud of it?** Not yet fully. I am proud of the farmyard pictures (`07-nell-and-pip.jpg`, `12-second-tomato-held-up.jpg`, `18-ball-in-the-basket-biscuit-jumps.jpg`) and the landing (`06-landing-in-the-yard.jpg`). I am not proud of the first map picture: it was dim and grey, the Sky Routes sign was hidden behind the corner label, and the taxi was too small to find.
4. **Am I impressed by the experience?** Yes in the yard: one clear thing to click at each moment, big yellow discs, Pip's answers above its head, and nothing breaks under careless clicks. The first picture of the map did not impress.

What stood in the way was the map. In round 2 I brightened the dawn look of the map, drew the taxi larger on its pad, moved the Sky Routes sign out from under the corner label, and moved the map's view a little nearer to the farm.

## The proud test, round 2

Both scripts were run again after the repairs. `play.mjs`: no page errors, every check agrees with the brain, the same four counts (3, 6, 11 seconds, 0 and 0.8 seconds). `mouse.mjs`: every check passes except Biscuit's silent hover, which the shared farm decides; 11 of 12 checked things answer the pointer.

1. **Is it long enough?** Yes, for the same reasons as round 1.
2. **Does it need more activities or scenes?** No.
3. **Am I proud of it?** Yes. The map now reads at a glance (`01-world-map.jpg`): bright dawn, Sky Routes, Eco Town and City Streets with their ticks, the farm in colour with "Next", and the orange taxi on its pad. The yard pictures (`07`, `12`, `18`, `24`, `28`) are the ones I would show first. The weak points listed above remain, and they are small next to the yard.
4. **Am I impressed by the experience?** Yes. Each moment has one clear thing to do, the flight is short and never leaves Florence's box empty, Pip's answers come from the brain and are funny where the brief wants them to be, and careless clicks never break it.

Two rounds were done. The remaining weak points need either the shared farm (Biscuit's sound, Pip's badge size, Nell's look) or a decision by the director (the turn to the flagpole, the "not a tomato" path), so I stopped here.

Repair, 7 Dec 2026: on the world map every town sign is now kept wholly inside the picture, and checked at 1280 by 720, 1280 by 680, 1280 by 640, 1024 by 768 and 1024 by 728, with no word under 14 px. A sign that would run off the edge is moved in; a sign that would then lie on a more important one steps just below or above it, and only if neither fits does it give way. The four towns that matter here (Robot Farm, Eco Town, City Streets and Sky Routes) always show. In the five pictures one minor sign gives way at each size: Impossible Inventions at four sizes and Festival Frenzy at 1280 by 640.
