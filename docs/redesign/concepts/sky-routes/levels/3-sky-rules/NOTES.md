# Notes: Sky Rules (level 3 of Sky Routes)

This level is built from `BRIEF.md` in this folder, on the shared town in `../../district/` and the kit in `../../../level-kit/`. All the words on screen are the brief's words, and they are placeholders, as the corner label says. Choices that the brief did not make are in `QUESTIONS.md`.

## What is in this folder

- `index.html` is the page, with the band's styles.
- `level.js` is the level: the town, the painting of no-fly squares, the gap slider, the two heights, the three waves of flights, the pins, the result card, the list of earlier tests and the end.
- `model.js` works out every test without drawing anything: the ways round the painted squares, the meetings, the waits, the close calls, the late flights and the result rows. `check-model.mjs` checks the numbers under "What to expect" in the brief.
- `play.mjs` plays the level in the pre-installed Chromium, with real mouse presses, moves and drags, and saves a picture of each step.
- `sheet.mjs` makes a contact sheet of one folder of pictures.

## How to run the checks

Each command is run from this folder, one at a time, because they all use port 8824.

- `node check-model.mjs` prints the numbers of each test and says yes or no to every line of "What to expect".
- `node play.mjs` plays the sample path and saves `pictures/play/`.
- `node play.mjs --again` plays the sample path, shows earlier tests again and presses a square that cannot be painted (`pictures/play-again/`).
- `node play.mjs --vary` is the second check: from the kept rules, it changes one rule at a time with the mouse and says whether each result differs from the sample rules (`pictures/vary/`).
- `node play.mjs --feel` takes the pictures of Part B at a slowed speed (`pictures/feel/`).
- `node play.mjs --size 1024x768 --at "name::at=result&paint=4.7&gap=1&heights=1::4000"` takes single pictures with a check of the fit (`pictures/check/`).
- `node sheet.mjs pictures/play 4` makes `pictures/play/sheet.jpg`, and the same for the other folders.

COUNTS-AND-RESULTS

## The brief's checklist

CHECKLIST

## Part B's checklist

PARTB

## Sounds

No sound in this level was heard by a person. The sounds are the kit's and the district's (`whoosh`, `thud`, the chimes and the hums), and the play script only checks that the page runs without error while they are called. Ambient sound, the school bell on the hour and the music do not exist yet in the district.

## What is still weak

WEAK

## What I did not check

NOTCHECKED

PROUD
