# Level 1, Place Housing and Services: notes

## How to run it

Serve `docs/redesign` and open `concepts/community-planners/levels/1-place-housing-and-services/index.html`. `?at=<name>` opens one moment alone (the names are at the foot of `level.js`), `?speed=<n>` plays faster, `?rec=one|two|three` gives the painted plan another record, and `?fx=on` keeps the lighting effects in software drawing.

- `node shot.mjs [names] [--size 1366x768] [--name words]` takes single pictures.
- `node play.mjs [--careless | --own] [--size 1366x768] [--short] [--name words]` plays the level with the mouse.
- `node mouse.mjs [--name words]` proves the hand.

All need `NODE_PATH=$(npm root -g)`. They use port 9401 and run one at a time. Every run writes a new folder in `pictures/`, with `log.txt` and a contact sheet `sheet.jpg`.

## The files

`level.js` is the order of the level, the hand, Florence and the photographs. `table.js` is everything that lies on the table: pieces, coins, trails, ghosts, flags and the film. `outside.js` is the painting crew and the twelve families. `figures.js` draws the small neighbours. `words.js` holds the writer's words with their numbers. `run.mjs` and `hand.mjs` are shared by the check scripts.

## What was checked

- The careful path, with two second tries, at 1280 by 720 and at 1366 by 768: 34 pictures each, no faults, no page errors, with waits of 30 seconds on every page and every held sentence (`pictures/play-careful-1280-r2/`, `pictures/play-careful-1366-r2/`).
- The careless path at both sizes: 22 pictures each, no faults (`pictures/play-careless-1280-r2/`, `pictures/play-careless-1366-r2/`), with waits of 3 seconds.
- The brief's first example, by hand, at 1280 by 720: no faults (`pictures/play-own-1280-r4/`). It leaves Halima all right and the other four happy only when the plain homes stand on D3, E3 and D4.
- `mouse.mjs`: no faults (`pictures/mouse-r4/`). It found four real faults on the way, all repaired: a double click skipped Greta's second sentence, opened "Clear the table", paused the film, and marked the words in blue. The last of these was repaired after that run and was seen only as a single page load.
- Small changes were made after the careful and careless plays: a short guard against double clicks, and "Keep my plan" beside the faces in "Ask Florence". The mouse run and the `--own` run used the changed level.
- At every result each row's mark was equal to the model, and the coins drawn were equal to the label, with sixteen in all in round 2.
- The painted plan was looked at with the sample records two and three as well.
- In the toy test the lorry and the bus moved. The people move by themselves, so the test does not prove their answer. The tin only sounds.
- The mouse script does not do two things that section 8 asks: hover over ten different kinds of toy (the hut has fewer), and play the whole careful path again at 1366 by 768, which `play.mjs` does instead.

- Not checked: movement, sound and glow by a person; the level inside the joined game (the messages `planners: 'map'` and `planners: 'end'` are sent, but nothing receives them yet).
- The model's counts come from the yard's `model-check.mjs`, which belongs to the yard and was not run again here.

## The counts

Presses that only move on: the two pages that are only read, Greta's two sentences, and her sentence at the gate, which makes five, and six when a plan is kept with a neighbour not happy (W39). Decisions: 26 on the careful path and 16 on the careless path. Longest wait: 10 seconds for the first walk and for the painting, and 5 seconds for a repeated walk, then 6 seconds while the families arrive. The first action can be taken after one press of "Next"; the scripts wait 30 seconds on each page, so their own figure is not a child's.

## What is still weak

- A tall home on E1 or E2 stands in front of Tovi's body and his card. His face and his yellow tab stay free.
- With many pieces in row 4 the trails of the Novaks and Tovi run side by side round the whole table and make a busy picture.
- "The crew is painting your plan" stays in Florence's band while the families arrive, because there is no other sentence for that moment.
- In the films the pegs' figures are small. The loaves are smaller still.
- Two coins of a price overlap in the tray, and the third coin of the school is partly covered by the edge of its tag.

## The proud test

1. Is it long enough? Yes. The careful path has 26 decisions and three walks, and every plan can be tried again.
2. Does it need more activities or scenes? No. The table, the walk, Florence's plans and the ground outside are four different things to look at.
3. Am I proud of it? Yes for the table, the coins and the way the faces answer. Less so for the painting outside, which only repeats the plan.
4. Am I impressed by the experience a child will have? Yes by the moment when a child sees that Amir and Halima cannot both be happy. I cannot judge how smooth the drag feels, because this computer draws only one or two pictures a second.
