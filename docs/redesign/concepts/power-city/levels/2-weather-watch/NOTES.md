# Weather Watch: builder's notes

Power City, level 2. Built from `BRIEF.md` on the shared place in `../../city/`, which this level does not change. All words on the page are placeholders. The small choices the builder had to make, and the director's answers, are in `QUESTIONS.md`.

## The files

- `index.html`, `level.js` and `level.css` are the level.
- `play.mjs` plays the level in the browser with real mouse moves, presses and drags, and saves a picture of every step.
- `pictures/sheet.jpg` is the contact sheet of the sample path. Each folder under `pictures/` has its own `sheet.jpg`.

## How to run the checks

Run these from this folder on the Mac, one at a time. Each serves `docs/redesign` on port 8833 with its own small server and prints the page errors.

    NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node play.mjs --test
    NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node play.mjs
    NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node play.mjs --careless
    NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node play.mjs --sizes
    NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node play.mjs --drag
    NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node play.mjs --toys
    NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node play.mjs --sheet

`?at=cards` and `?at=result` open a later step for checking, and `?next=` sets the words of the last button for the joined game.

## What was checked (7 Dec 2026, final runs)

- **The sample path** plays to the end at 1280 by 720 with no page errors. It covers the three discoveries (ten jars, no jars at night with no wind, the storm by day), the four sky cards, tomorrow, the result, "Try another day", the second day, and "Keep this day".
  - Presses that only move the story on: 2 (at most 6 allowed).
  - Real decisions: 10 (at least 5 needed).
  - Longest wait: 11.3 seconds, while tomorrow comes (the brief's own figure is 11.2; at most 12 allowed).
  - First action: 1.7 seconds after the page opens (within 30 needed).
  - The record `powercity.v1`: `{"weather":{"days":[{"day":1,"said":[8,6,5,4],"real":[8,6,3,2]},{"day":2,"said":[7,5,8,1],"real":[7,8,8,2]}],"kept":1},"done":[2]}`.
- **The careless path** plays to the end with no errors. It presses the day and night plate twice at once, holds a ring without moving, drops the windsock far from its rail (it goes back and Florence says so), flings the cloud past every edge of the sky (it stays in the sky), does the discoveries in another order, clicks between two jars (it counts for the nearest jar), changes a rack three times, presses every button twice, tries to drag while tomorrow comes (the handles do not move), and plays three days. The third day runs at double speed, in 5.9 seconds.
- **Sizes.** Every fit check passes at 1280 by 720, 1280 by 680 and 1024 by 768. No words are cut, outside the window, smaller than 14 pixels, out of their card, or lying over each other, and the band never overflows.
- **Drags.** A slow drag across the terraces changes the cloud's state only twice, and wobbling at one place does not change it at all. The windsock reaches each of its four stops, slowly and quickly. The cloud stays inside the sky at all four corners.
- **Things that are not buttons.** All 21 tried answered with a movement and a sound: Kit, Volt, Amara, the Forecaster, a jar of the rack, the last jar, the cloud, a front panel, a far panel, the windsock pole, the grass, the deck, a turbine, Kit's hut, a bead on a light line, a house, the open sky, Florence, the jar counter, Florence's words and a windsock name.
- A careful play by the script takes about 3 minutes. A child who reads, tries the sky on the cards and plays a second day will take about 8 to 12 minutes.

## What was not checked

- Sound cannot be heard in these runs. The script only counts that a sound started.
- Smooth movement can only be judged by someone playing the level on a screen.
- Nothing was checked on a touch screen, because the game is played with the mouse.

## What is still weak

- On a 1024-pixel screen the sky pictures on the cards are only about one and a quarter times their old size.
- The cloud's shadow has a soft edge, so with the cloud right over the terraces a few panels in the front row stay bright.
- "Try another day" is a white button, in the kit's style for a second button, beside the yellow "Keep this day".
- While the cards are out the picture is 390 pixels tall at 1280 by 720, so the scene above the cards is shallow.

## The proud test, round 1

This round took in the director's three answers (a short band that grows for the cards, wider sky cards, a cloud that stands out) and the faults the checks found: the cloud's drag not landing where it was dropped, the cloud's shadow not showing on the dark panels, the jars wrong after the real day, the cards jumping under the pointer when a hint appeared, windsock names cut off on a 1024 screen or touching each other, the cloud half hidden under the title, a deck and sky that did not answer, "or it could be" sticking out of its card, and the Forecaster's guess too pale to count.

1. **Is the level long enough?** Yes. It has three discoveries, a forecast of four parts, a real day passing, a result read part by part, and a second day that is different from the first. That is about ten minutes for a child, which suits one of six levels in an hour.
2. **Does it need more activities or scenes?** No. The brief sets the activities, and each one leads into the next: the child learns what fills the jars, then uses that to read the Forecaster's cards, then sees what "not sure" means.
3. **Am I proud of it?** Yes. The child really does play with the weather. The cloud, the windsock and the day and night plate change the jars at once and in a way the child can see on the panels, the turbines and the grass. The result shows the evidence before any mark.
4. **Am I impressed by the experience?** Yes, with the weak points listed above. The moment the real afternoon cloud arrives early and the panels go dark is the moment that makes "not sure" clear.

Every answer was yes after round 1, so no further rounds were needed.
