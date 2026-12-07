# The Whole Picture: builder's notes

This is level 4 of Wildlife Detective, built from `BRIEF.md` on the shared reserve (`../../reserve/`) and the level kit, without changing either. Every word is a placeholder; the ones the builder wrote are marked "(builder)" in `level.js` and listed in `QUESTIONS.md`.

## How to open and check it

- Open `index.html` through a local server from `docs/redesign/` (the scripts here serve it on port 8825). `?at=platform|high|patches|pool|ring|dates|arrow|result` opens a step directly, and `?at=low-wood`, `low-meadow`, `low-reeds`, `low-water` and `low-pipe` open a low look. `?ready` writes a sample record of the earlier levels when there is none, and `?next=<words>` sets the words of the last yellow button inside the game.
- `play.mjs` plays the sample path of the brief with real mouse moves and drags, takes a picture after every step in `pictures/play/`, checks the level inside a frame (the messages `{wildlife:'end'}` and `{wildlife:'next'}` with the part `4-the-whole-picture`, and the `?next=` words), and prints page errors, the record and the four counts. `--again` adds the try-again path on the result screen, and `--size 1024x768` plays at another size. The contact sheet of the sample path is `pictures/sheet.jpg`.
- `mouse.mjs` plays only with pointer moves, presses and releases: carefully at 1280 by 720, carefully at 1024 by 768, and carelessly at 1280 by 720 (clicks on the sky and the band, a click during the rise, a layer switched off and on, the wood and the meadow first, both wrong names at the pool, the ring dropped on the band, then placed, moved and resized with two clicks each, the dates out of order, the arrow pointing west first). It saves a picture at every press and release in `pictures/mouse/` with a contact sheet for each pass.
- Building tools, kept: `shot.mjs` (single pictures of named steps in `pictures/check/`, with the sizes of people and animals in pixels), `sheet.mjs` (a contact sheet of a folder of pictures), `probe.mjs` (the extent of the carpet and the heights of the land) and `drive.mjs` (the server, the browser and the mouse moves that `play.mjs` and `mouse.mjs` share).

## What the last runs showed

- All three mouse passes and both play paths end at the map with no page errors and no failed presses.
- The four counts on the sample path: presses that only move on, 2 (the drone and the last button); decisions, 11 (17 on the careless pass); longest wait, 6 seconds (the rise of the drone); first action possible after about 0.5 seconds of the page being ready.
- The record `picture` holds the patches visited, the child's label and the wrong labels tried, the ring's place, size and place name, the threads lit, every ring tried with its number of threads, the arrow, the dates seen and the layers on.
- Sizes on screen at 1280 by 720: the ranger on the platform is about 280 pixels tall; Hoot about 100 by 150; the deer about 100 by 150; Nib about 70 by 100 at the boardwalk and up to 160 across; the fish below the Old Pipe about 110 across; the jumping trout about 145 across; the coot at the pool 90 to 105 across.
- A careful child should take about 5 to 7 minutes: the brief asks for about 7. The scripts run faster because they do not read.

## The proud test

### Round 1 (after the first build)

1. Is it long enough? Yes, in content: every step of the brief is there. 
2. Does it need more activities or scenes? No.
3. Am I proud of it? No. The ranger on the platform was cut off by the frame and hidden by the oak's leaves, the drone's plate was a huge yellow slab, falling drops showed as white streaks, the four layers stayed drawn over the low looks, the low looks at the wood, the reeds and the meadow showed plants and no animals, the high view was so far away that the ring and its threads were tiny and covered by labels, and the four arrows never appeared because the launch cleared them away.
4. Am I impressed by the experience? Not yet; the idea of the ring and its threads was there, but it could not be read.

### Round 2 (after the repairs)

What changed: the ranger sits on the front of the platform under the leaves, facing the child, with the drone on a smaller yellow plate in her lap; the drops are gone; the layers belong to the high view only; each low look has its animal placed in front of the camera with a narrow clearing; the pool is seen from the angler's jetty with the ranger, her pole, the dark water and the coot on the carpet; the high view is closer; Spotter's other labels step back to their names once the pool is named; the knot stands to the right of the ring over the Estuary and below the legend; the ranger's last words sit at the bottom right, under the ring's handles; the arrows appear; a very large ring on the result screen brings Florence's question about a smaller ring.

1. Is it long enough? Yes.
2. Does it need more activities or scenes? No. The six low looks, the four layers, the ring, the dates and the arrows fill the brief's seven minutes without padding.
3. Am I proud of it? Mostly, but not fully. The ring step is clear and satisfying, the reveal at the pool reads well, and the pictures at both sizes are tidy. What keeps it from a full yes is in the next section.
4. Am I impressed by the experience? Yes for the middle of the level: switching the layers on one by one over the real land, catching Spotter's "meadow" from the jetty, and pulling the ring until the four threads light with their chord.

A third round was not started, because what remains needs the director's decisions (the standing ranger, the coot's size and the view at the pool) more than more building.

## What is still weak

- The ranger sits instead of standing, because of the oak's low leaves (question 1).
- The coot at the pool is under 120 pixels across, and it is already a very large coot (question 2).
- The low look in the Wet Wood is dark: the sun is low behind the trees, and Hoot is in shade.
- When the ring is pulled very large on the result screen, its handles and arrows are pushed to the edges of the picture, and the arrow pointing downstream can lie on the thread pictures.
- An old ring's "1 of 4" tag can sit on the "Pollution" label.
- At 1024 by 768 the high view is crowded, though nothing that can be clicked is covered.
- Sound has not been heard; only the code that calls it has been checked.
