# Harvest Supper (level 6 of Robot Farm): notes

This is the last level of Robot Farm. At the supper table the family and the four robots look through the book the child made, see the farm on the first day and at the end, help three robots with a new kind of trouble by choosing one photograph each, hear the teacher's question, and say good night as the truck takes the harvest to the city. Every word on the screen is a placeholder, and the corner label says so.

## How to run it

Serve the repository folder and open `docs/redesign/concepts/robot-farm/levels/6-harvest-supper/index.html`. The scripts start their own server on port 8847.

- `NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node play.mjs` plays the brief's sample path with three records (`--record ready|same|big|all`), saves pictures to `pictures/play/` and makes `pictures/play/sheet.jpg`. It also takes `--size 1024x768`, `--again` (plays again after the end) and `--at book|firstlast|question|night` (single pictures).
- `NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node mouse.mjs` plays carefully, then carelessly, hovers over the things that are only alive, and plays carefully again at 1024x768 and 1280x680. It saves `pictures/mouse/` and `pictures/mouse/sheet.jpg`. `--hovers` runs only the hovers.
- `pictures/sheet.jpg` is the contact sheet of the ready-made play and of playing it again.

The page honours `?speed=`, `?at=` and `?next=`. Inside a frame it sends `{robotFarm: 'end', part}` when the good night is over and `{robotFarm: 'next', part}` when the last button is pressed. It exposes `window.farm` with `step`, `record()`, `counts` and `targets`. It writes `supper: { picks, done }` into the shared record (`robotfarm.v1`), where `picks` is the first photograph the child chose in each puzzle, or `skipped`.

## What I built in my own folder

- `scene.js`: the supper scene on the shared farm, with my own cameras, the moved brazier and moon, a low stone wall, the people, robots and animals in their places, and the truck's lights.
- `book.js`: the pages of the book and the sentences for the first day and the last, built from the record of the five earlier levels, with ready-made values when a level has not been played.
- `paint.js`: the small pictures of the examples and of the results.
- `thought.js`: a second renderer that draws the robots' thought pictures, the nine photographs and the robot portraits from the farm's own models.
- `night-sound.js`: the level's own sounds, made from the shared sound set.
- `drive.mjs`, `play.mjs`, `mouse.mjs`, `check.mjs`, `sheet.mjs`, `shot.mjs`: the scripts. `thought-test.html` is a page I used only while building the thought pictures.

The low wall, the second renderer and the truck's glow could be moved into the shared place later.

## What was checked, and how

All checks used real mouse moves and clicks at pixel positions in Chromium on the Mac.

- **The story with three records.** `play.mjs --record all` played the sample path with the ready-made record, a record in which every first result equals the last, and the largest record. For every page of the book, the sentence's numbers agree with the examples drawn on it, and for every row of the first day and the last, the sentence agrees with the numbers the two small pictures were drawn from. No page errors.
- **Every target, at its dead middle.** `mouse.mjs` clicked every example on every page (each opened its own picture and the page stayed), both arrows, all eight small pictures (each opened its own large picture, and a click closed it), two wrong photographs (each shook alone and Florence gave its hint), the right photographs (each lit up alone), Skip, and every story button. 203 checks passed.
- **Careless play.** Fast random clicks all over the screen, double clicks on the story buttons and on the book, and clicks on photographs while they were being dealt. The level reached the end, wrote the record and had no page errors.
- **Hovers.** 22 things that are only alive moved under the pointer: the four people at the table and Rosa, the robots, Biscuit, a hen, the truck, the brazier, a tree, the flag, the scarecrow, a lantern and the bench, in the close view and at night. The script only offers a point where the thing is the first thing under the pointer. One did not answer: the pumpkin on the table sits inside the book's clickable area in the first step, and the book answers there instead, which is the farm's own rule.
- **Sizes.** The careful play passed at 1280x720, 1024x768 and 1280x680. The largest record's pages fit at all three sizes after the pictures were made to shrink to fit.
- **Playing again.** `play.mjs --again` pressed "Play again" at the end, and the level started again at the book with no page errors.
- **Faces.** At 1280x720 the faces in the close view are between 281 and 407 pixels tall (Joe 281, Drip 287, Fern 296, Nell 307, Digby 319, Mina 326, Pip 339, Rosa 397, Kit 407).
- **Drags.** This level has no drags, so there was nothing to do again as click-then-click.
- **Sound.** I cannot hear sound in this setting. The sounds play without errors, but whether they sound right has not been checked.

## The four counts

From `play.mjs` with the ready-made record (the other two records give the same numbers within a few tenths of a second):

- Presses that only move on: 4 (the limit is 6).
- Decisions: 12 (at least 5).
- Longest wait: 6.8 seconds (at most 12). It is the good night, while Rosa walks off and the truck drives away.
- First action: about 3 seconds (at most 30).

## How long it takes

The scripted careful play takes about 90 seconds, because the script does not stop to read. A child who reads each page, thinks about each photograph and talks about the teacher's question with the class will take about four to six minutes, which matches the brief's "About 5 minutes". Most of that time depends on how long the class talks about the question.

## What is still weak

- At the good night the camera is wide, so the faces are small again (about 100 pixels). The job cards hang in a row above the table and are linked to their people only by order and by a nod, not by a line or a picture.
- While the first-day-and-last book is open, it covers part of Joe's and Nell's faces.
- The thought pictures are small (232 pixels across) and are drawn from the same models as the farm, so the lantern-light apple and the daylight apple differ mostly in light, which is the point, but a child has to look closely.
- The pumpkin on the table cannot be hovered in the first step, because the book's clickable area covers it.
- I have not heard any sound.

## The proud test

I reworked the level in three rounds after the first build.

- **Round 1.** I replaced the shared camera with a low close camera at the end of the table, moved and softened the brazier, moved the moon, made the people kneel or stand so that their faces are large, and placed the book so that it does not cover Mina's face.
- **Round 2.** I rebuilt the first-day-and-last book so that nothing spills out, moved the teacher's question card below the corner label, made the truck visible and gave it moving lights, and changed the thought pictures so that each robot faces the child.
- **Round 3.** I made the pages of the largest book fit by shrinking the pictures step by step, moved the job cards so that they no longer cover each other or the faces and made each person nod as their card appears, made the photographs answer only once they have landed, and made a wrong photograph shake alone.

The four answers, after round 3:

1. **Is it long enough for its share of the hour?** Yes. It is about five minutes for a child who reads and thinks, which is what the brief asks.
2. **Does it need more activities or scenes?** No. It has four different things to do (looking through the book, comparing the first day and the last, the three photograph puzzles and the class question), which is all the brief asks for, and adding more would make the ending of the game too long.
3. **Am I proud of it?** Yes, with the reservations listed under "What is still weak". The supper at the table is warm and close, the faces are large, the book really shows what the child made, and every sentence has been checked against its picture.
4. **Am I impressed by the experience?** Yes, mostly. The puzzles, where Grandad Joe deals the photographs like cards and the robot's thought lights up, are the best part. The good night is the weakest, because the wide camera makes the people small again.
