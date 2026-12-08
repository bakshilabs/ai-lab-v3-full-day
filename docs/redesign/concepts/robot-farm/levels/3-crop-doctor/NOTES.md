# Crop Doctor, level 3 of Robot Farm: builder's notes

This level was built from `BRIEF.md` in this folder, the game's direction and the builders' rules. It uses the shared `farm/` without changing it. Every word a child reads is a placeholder, and the corner label says so.

## How to run it

All commands run on the MacBook from this folder, with the browser tool's modules:

    NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node play.mjs
    NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node mouse.mjs --part careful
    NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node mouse.mjs --part careless
    NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node mouse.mjs --part middle
    NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node mouse.mjs --part hover
    NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node mouse.mjs --part sizes
    NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node tools/allsheet.mjs

Each script starts and stops its own small server on port 8814. `mouse.mjs` is run one part at a time, because all five parts together take longer than nine minutes. `tools/allsheet.mjs` then joins the pictures into `pictures/sheet.jpg` and `pictures/mouse/sheet.jpg`. To open the level by hand, serve `docs/redesign` on any port and open `concepts/robot-farm/levels/3-crop-doctor/index.html`.

The page takes `?speed=` (a number that speeds up every animation), `?at=` (`leafC`, `days`, `result`, `teach`, `row2` or `end`, which jump to a moment for pictures) and `?next=` (the words of the last button when the level runs inside the joined game). Inside the joined game it sends `{robotFarm: 'end', part}` when the level ends and `{robotFarm: 'next', part}` when the child presses the last button. `window.farm` gives `step`, `record()`, `counts` and `targets()` for the scripts.

## The contact sheets

- `pictures/sheet.jpg` shows the level in sixteen pictures.
- `pictures/play/sheet.jpg` shows the sample child's whole path in 31 pictures, from `play.mjs`.
- `pictures/mouse/sheet.jpg` shows every picture from the five parts of `mouse.mjs`, at 1280 by 720, 1024 by 768 and 1280 by 680.

## What was checked, and how

- `play.mjs` plays the sample path with real mouse moves and clicks at the measured pixel positions of each target. It checks that Florence's sentence agrees with the tags hanging on the bench after each test, that showing the first try again brings back its own result, that Fern's answers on the second row follow from the two pages the child chose, and that the record written at the end is right. It passed with no page errors.
- `mouse.mjs --part careful` plays the level by mouse alone at three sizes and checks at each step that nothing the child must read or press is cut by an edge of the picture or lies under the band. It passed at 1280 by 720, 1024 by 768 and 1280 by 680.
- `mouse.mjs --part careless` clicks the empty picture ten times, clicks every label, double-clicks every button, tries a fourth dose, clicks while the days pass, and double-clicks through the teaching and the second row. Florence always has words, the bottle never gives more than three doses, the tags always agree with the result, the pages never go above two, and double-clicks select no words. It passed.
- `mouse.mjs --part middle` clicks the dead middle of every target (six shelf pots, three choices, six bench plants, two pages, the asked plants on the second row) and checks that each does its own thing and nothing else. It passed.
- `mouse.mjs --part hover` moves the mouse onto twelve things that are only alive (Fern, Grandad Joe, the bottle, the cat, two pots and the labels) and compares two pictures. Eleven of the twelve moved; the second symptom card on the cork board did not change between the two pictures.
- The level has nothing to drag, so the rule that every drag also works as two clicks does not apply.
- I looked at every picture on the play sheet and the sizes sheet, and at the leaf view, the teaching view and the second row at full size.

What I did not check: sound (there is no sound in this container's pictures), how smooth the movement is, and a real child playing it.

## The four counts

From the sample path in `play.mjs` (and the same in each careful run by mouse):

- Moves on: 1 before the last button, and 2 with it.
- Decisions: 13 on the sample path (six plants, a second plan of three changes, two pages and two plants on the second row). The careful play by mouse makes 10.
- Longest wait: 8.5 seconds, while the three days pass the first time. The second time they pass at twice the speed (4.7 seconds), and the roll along the second row takes 8.3 seconds.
- First action: 0.7 seconds after the page opens.

A careful child who reads every line will take about eight to ten minutes. The scripts take about 50 seconds by mouse because they do not stop to read.

## What is still weak

- On the teaching page the leaf for plant E is shown from above, so the page labelled "Sick" shows a leaf that looks healthy. It would be clearer if its underside with the rings showed on the page.
- The leaves on the bench and on the second row are small in the wide views. A child can see which plant is spotted, but the evidence is clearest only in the leaf view and in the small leaf panel.
- Grandad Joe is cut by the right edge in the bench views, and the top of his cap is just cut in the leaf view. His face, the leaf and Fern are all clear in the leaf view, which was the known weak point of the shared camera.
- Fern's magnifying lens floats as a ring beside her face in the leaf view.
- The little pictures of each try beside "Change what you did" are small.
- The second symptom card on the cork board did not visibly move in the hover test.

## Proud-test rounds

Round 1 (first build): the row 2 roll put the camera so close behind Fern that her head filled the picture and her answers were hidden. Joe was behind Fern at the end. The waits were up to 11.2 seconds.

Round 2 (repairs, each proved again by mouse): the roll now looks over Fern's shoulder from higher and further back, so the plant she is judging and her answer bubble can both be seen. Joe walks to stand beside Fern at the end. The day and pull-back times were shortened so that the longest wait is 8.5 seconds. Words on the page can no longer be selected by a double-click. The teaching book was made larger and the leaves on its pages bigger.

My answers to the four questions after round 2:

1. Is it long enough? Yes. It has a real investigation of six plants, a test, a second try, the teaching step and a second row where Fern asks for help.
2. Does it need more activities or scenes? No. Each step does a different thing with the mouse (the glass, turning, wiping, choosing, teaching, answering Fern).
3. Am I proud of it? Mostly. The leaf view is the strongest scene; the teaching page and the small leaves in the wide views are not yet as good as it.
4. Am I impressed by the experience? Yes for the leaf view and the second row, less so for the teaching step.

## Repair after the independent review (7 Dec 2026)

The reviewer found the leaf about 150 pixels wide and covered by the glass, the spread of blight hidden in the result, and the six plants in "Teach Fern" impossible to tell apart. The leaf is now about 470 pixels across and lies across the picture, so the glass covers only part of it. In the result, a picture of a spotted leaf stands over each plant that spread blight, and a red-ringed one over each plant that caught it. In "Teach Fern" a yellow card with each leaf's picture stands in front of its plant and can be clicked like the plant. The record and the end message are unchanged. The sample play, and careful, careless, middle and hover mouse plays at 1280 by 720, 1024 by 768, 1280 by 680, 1366 by 768 and 1920 by 1080, all pass with no page errors. Before and after pictures are in `pictures/repairs-review/before-and-after.jpg`. The page also accepts `?acts=` with `?at=result` for test pictures. Still weak: the arrows between the spread pictures are hidden because the pictures sit close together, and the pages of Fern's book still show plain leaves rather than the two chosen leaves.
