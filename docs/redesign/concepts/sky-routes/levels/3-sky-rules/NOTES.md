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

## The proud test, round 1

I looked at `pictures/play/sheet.jpg` and `pictures/feel/sheet.jpg` as a child of 8 to 12 would, and compared them with the owner's standard that the pictures and the experience should be immersive, stunning and the best of all the games so far.

1. **Is the level long enough?** Yes. A child sends one sky taxi with no rules, paints no-fly squares, sets the gap and the heights, sends three tests of eight flights, reads each result, opens pins, shows earlier tests again and keeps the rules. The play sheet shows twenty steps, from `01-opening.jpg` to `20-end-later.jpg`.
2. **Does it need more activities or scenes?** No. The three rule cards and the three tests give the child enough to try and compare, and adding a step would be a design decision that is not mine.
3. **Are you proud of your work?** Not yet. Three moments of truth cannot be seen in their own pictures. The white ring of the close call is invisible in `feel/07-moment-close.jpg`, because the picture was taken when the ring was only about 2 units across. The dust ring of a landing cannot be seen in `feel/09-moment-landing.jpg` or `feel/16-moment-landing.jpg`, for the same reason. In `feel/10-moment-area.jpg`, Florence's box is empty, because the picture froze her new sentence at the very start of its fade-in.
4. **Are you impressed by the experience a child will have?** Not yet. The town is now rich and full of life since the shared town's upgrade arrived (`play/01-opening.jpg`), and the ribbons hanging at the end are good (`feel/18-end-ribbons-hanging.jpg`). But the close call, which is the moment the child learns most from, is not yet clear enough.

What stands in the way, and the repairs for round 2: the close-call ring is made larger (it opens to 14 units instead of 9) and faces the camera so that the red glass never hides it, and the Part B pictures are taken later in each moment (1.1 seconds into a close call, 0.8 seconds into a landing and 0.7 seconds into a flight over an area), so that each effect is caught at a size a child would see and Florence's sentence has faded in.

PROUD
