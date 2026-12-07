# Weed Hunt: notes from the builder

**State on 7 December 2026: unfinished and not proved.** The level's page and script are written, but the work stopped when the Mac began to ask for approval for every command and nobody was there to give it. Only two test pictures were taken. There is no play script, no mouse script, no contact sheet and no proud test yet.

## What is in this folder

- `index.html` and `level.js`: the whole level as the brief describes it, on the shared farm and the level kit. The child tags plants with Keep and Pull (by clicking only), sends Digby down the third and fourth rows, sees the result with rings, flags, three stakes, Florence's count and two marks, opens the match card on any red-ringed plant, can change the tags and run again at twice the speed with earlier tries listed, and finishes in a row view at the east end. It writes the record field `weeds`, sends `{ robotFarm: 'end' | 'next', part }` to a page that holds it, and honours `?speed=`, `?at=tag|row3|row4|result|end` and `?next=`. `window.farm` gives `step`, `counts`, `record()`, `targets()` (screen positions for a mouse script) and `measure()` (Digby's width and the children's heights in pixels).
- `shot.mjs`: single test pictures, `NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node shot.mjs tag row3 result end`, on port 8813, saved in `pictures/check/`.
- `QUESTIONS.md`: twelve choices made where the brief was silent or could not be built as written.

## What the two test pictures showed

The first scanner-view picture showed that every plant can be told from the others from above (the thistle's purple flower, the bindweed's white flowers, the feathery carrot, the round pale lettuce, the dark kale and the long dock), that the shade, the mud and the sun read as three zones, and that the yellow plates stand out. It also showed three faults, which have been mended in the code but not yet seen in a picture: the nearest row's plates were buried under the farm's own soil strips (the patch now has its own ground 0.2 above the farm's), the oak's crown covered the left margin and Digby (the oak is now hidden while the camera is high), and, after the first mending, a fault of my own made the raised ground call itself, which stopped the page loading (mended).

## Still to do

1. Run `shot.mjs` for `tag`, `row3`, `row4`, `result` and `end` and look at each picture, in particular the row view, whose camera has never been seen at rest: Digby should be at least 300 pixels wide and Kit and Mina at least 260 pixels tall with their faces in view.
2. Write `play.mjs` (the brief's sample path) and `mouse.mjs` (the six mouse checks of BUILDER-RULES.md section 6), run both at 1280 by 720, 1280 by 680 and 1024 by 768, and make the two contact sheets.
3. Go through the "Finished when" list with a picture for each item, measure the four counts, and answer the proud test.

The picture is still dark and plain in the scanner view; the sunny third needs warmer, brighter light and the children's heads at the bottom edge are very small from that height. These are the first things to improve once pictures can be taken again.
