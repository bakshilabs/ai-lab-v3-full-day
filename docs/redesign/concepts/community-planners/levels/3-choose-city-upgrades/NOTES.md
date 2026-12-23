# Level 3, Choose City Upgrades: notes

## How to run it

Serve `docs/redesign` and open `concepts/community-planners/levels/3-choose-city-upgrades/index.html`. The names for `?at=` are written at the top of `index.html`.

- `node shot.mjs <names> --name <words> --size 1280x720` takes one picture for each name.
- `node play.mjs` plays the careful path with the mouse. `--careless`, `--save`, `--bike-first` and `--forms` play the other paths. `--size 1366x768`, `--short` and `--port` also work.
- `node mouse.mjs` proves the hand.

All of them need `NODE_PATH=$(npm root -g)`. Each run writes to a new folder in `pictures/`.

## The files

`level.js` holds the steps. `street.js` holds the street, its needs and the far Old Engine. `pics.js` draws the cards, the forecast sheet and the year sheet. `words.js` holds the words from `WORDS-WRITTEN.md` and chooses which form of W84 to W89 is read. `outside.js` is the end on the map. `hand.mjs` and `run.mjs` are shared by the scripts.

## What was checked

- The place's own model check printed "58 passed, 0 failed".
- The careful, careless, save, bike-first and forms paths were each played whole at 1280 by 720 and at 1366 by 768. At 1280 by 720 the save, bike-first and forms paths were played before the last four small repairs, which are listed below; the careful and careless paths were played again after them.
- In every season of every path the boxes of Florence's forecast were compared with the model and with what happened, and they were the same. The coins drawn in the tin were compared with the model. The year sheet's twelve pictures, its three rows with their marks and the row of the tin were compared with the model.
- Every form of W84 to W89 was read on the screen in the forms path, and W92 as well.
- At 1280 by 720 the words did not change in 30 seconds on any page or held sentence of the careful path.
- `mouse.mjs` was played whole, with clicks in a film, double clicks on the buttons, a card dragged to nowhere and a return at 1366 by 768. Its first count of the toys was wrong, so the count was mended and run again alone with `--toys`: ten toys answered.

The last repair of all was the sky: when a card was pinned, the sky of the next season showed too early. After it only the careless path was played again, at both sizes, and it had no faults. The other paths' "pinned" pictures on the contact sheets still show the old sky. The two sheets to look at are `pictures/contact-sheet-1280-final.jpg` and `pictures/contact-sheet-1366-final.jpg`.

Repairs made after the first plays: "Close" on an earlier year did nothing; the calendar and the tin did not belong to the earlier year on show; the second half of a double click could press the next button; and a double click marked the words in blue.

## The counts

The careful path has 33 decisions in two years and 7 presses that only move the story on. A single year has 8 to 12 decisions and 3 or 4 such presses. A film lasts 10 seconds (winter 8), and half of that when the same season is seen again.

## What was not checked

- The movement, the sounds and the time a child takes, because this machine draws only one or two pictures a second.
- "Skip the instructions" was never on the screen: a child who comes back finds the year as it was left, after the pages.
- "Show me" does not exist here, because the brief gives this level no page to try.

## What is still weak

- The wind turbine is nearly hidden behind the easel in the street (see `QUESTIONS.md`).
- The cars stand close behind one another, so the third and fourth can be seen but are hard to count in the street.
- The ring of the cars is partly behind the nearest car.
- Most of the picture is the same street from the same place for the whole level, as the brief asks. The seasons and the upgrades are the change.
- The small sheets of earlier years are forgotten when the page is left and opened again after the year is kept.

## The four questions of the proud test

These are the builder's answers and only a first filter.

1. Is it long enough? Yes, with a second year.
2. Does it need more activities or scenes? No. More scenes would not help as much as seeing the wind turbine rise.
3. Am I proud of it? Not fully, because of the hidden wind turbine.
4. Am I impressed by the experience? The seasons, the crows and the forecast that comes true work well in pictures. The movement has to be judged on a real computer.

