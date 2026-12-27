# Level 3, Choose City Upgrades: notes

## How to run it

Serve `docs/redesign` and open `concepts/community-planners/levels/3-choose-city-upgrades/index.html`. The names for `?at=` are written at the top of `index.html`.

- `node shot.mjs <names> --name <words> --size 1280x720` takes one picture for each name.
- `node play.mjs` plays the careful path with the mouse. `--careless`, `--save`, `--bike-first` and `--forms` play the other paths. `--size 1366x768`, `--short` and `--port` also work.
- `node mouse.mjs` proves the hand.

All of them need `NODE_PATH=$(npm root -g)`. Each run writes to a new folder in `pictures/`.

## The files

`level.js` holds the steps. `street.js` holds the street, its needs and the far Old Engine. `pics.js` draws the cards, the forecast sheet and the year sheet. `words.js` holds the words from `WORDS-WRITTEN.md` and chooses which form of W84 to W89 is read. `outside.js` is the end on the map. `hand.mjs` and `run.mjs` are shared by the scripts.

## The designer's answers, carried out on 23 December 2026

All the repairs of `ANSWERS.md` are built. The street is seen with the camera `across`, which this level added to `yard/cam.js`; the third page keeps its own camera. The exceptions and the new small points are 18 to 25 in `QUESTIONS.md`.

**The rule of the turning outline.** At most one button has it. It is on "Next", on the button that lets the next season come, on "Close", and on "Keep this year" when nobody is unhappy. "Put it back" and "Pin it" are a real choice, so both stay still and are the same size. At the start of a season nothing is outlined; the three rings rise in turn every 6 seconds until a thing or a card has been clicked.

**The rule of the band.** While anybody speaks in a bubble the band holds no sentence.

## What was checked after the repairs

- Every `?at=` picture was taken at 1280 by 720 and at 1366 by 768.
- The careful, careless, save, bike-first and forms paths and the whole mouse script were each played at 1280 by 720 and at 1366 by 768, with 0 faults and 0 page errors. One toy, the bus behind Greta, did not answer because she stands in front of it.
- In every season of every path the boxes of the forecast, the boxes of what happened, the coins in the tin, the twelve pictures and the three marks of the year sheet were compared with the model, and they were the same.
- The plays used `--short`, so the held words were watched for 3 seconds. They were watched for 30 seconds in the first build only.
- After the careless and save paths at 1280 by 720 had begun, the clouds were moved, more lights were hung on the town's line and Florence's last sentence was put back in the band at the end. The other plays have all of this.

The sheets are `pictures/contact-sheet-<size>-across-1.jpg` and `-across-2.jpg` (the careful path) and `-across-films.jpg` (a year sheet, a forecast sheet and the start and end of each film).

## The counts

The careful path has 33 decisions in two years and 7 presses that only move the story on. A single year has 8 to 12 decisions and 3 or 4 such presses, and one more when somebody is unhappy. A film lasts 10 seconds (winter 8), and half of that when the same season is seen again.

## What was not checked

- The movement, the sounds and the time a child takes, because this machine draws only one or two pictures a second.
- "Skip the instructions" was never on the screen: a child who comes back finds the year as it was left, after the pages.
- "Show me" does not exist here, because the brief gives this level no page to try.

## What is still weak

- The wind turbine is about 65 pixels across, and the flag of the river path flies in front of its upper blade.
- The parked bus covers a part of the cars' ring.
- The recycling lorry stands partly on the far pavement and hides most of the cars for a few seconds.
- The panels on the roofs are seen at a flat angle, so they are narrow blue strips.
- The small sheets of earlier years are forgotten when the page is left and opened again after the year is kept.

## The four questions of the proud test

These are the builder's answers and only a first filter.

1. Is it long enough? Yes, with a second year.
2. Does it need more activities or scenes? No.
3. Am I proud of it? Yes for the street, the sheets and the forecast that comes true; the wind turbine is still small.
4. Am I impressed by the experience? In pictures, yes. The movement and the sound have to be judged on a real computer.

## Round 2 (23 December 2026)

- **Greta's bubble about a card that the tin cannot pay for** closes after five seconds, or at once on any click, and Florence's sentence about the card then stands in the band for as long as the sheet is open. The picture is `pictures/shots-r2-1280/cannot-pay-secs-9.jpg`. `hand.mjs` now checks both ways of closing.
- **The wind turbine at 1.5 times its size was tried and put back.** The level can reach both the turbine and the pennant without changing `yard/`, but at that size on the same spot the hub stands above the top of the picture and two of the three blades are cut off (`pictures/shots-r2-1280/autumn-order-wind-sun.jpg`). Both things are therefore left as they were.
- **The button "Pause"** reads "Carry on" (W283) while a film is held.

## Round 3 (23 December 2026)

- **The wind turbine is at the shared size, which is exactly 1,** and the river-path flag is shown. No code of this level changes either of them. The older picture in `shots-r2-1280` was made while the larger turbine was being tried. The new picture is `pictures/shots-r3-1280/autumn-order-wind-sun.jpg`: the hub is at about 344 across and 55 down, every blade is inside the picture, and the flag hangs in front of the upper blade.
- **The careful path was played again at both sizes inside the joined game,** with no fault. The pictures are in `../../game/pictures/play-careful-1280-a1/level-3/` and `../../game/pictures/play-careful-1366-a1/level-3/`. The last part of the path, in which the level is opened again from the map, is left out there; the level's own code has not changed since it was last played.
