# Follow Ripple: notes

Level 2 of Wildlife Detective, built from `BRIEF.md` in this folder on the shared reserve (`../../reserve/`). Every word on screen is a labelled placeholder. Where the brief was silent, the builder's choices are listed in `QUESTIONS.md`.

## How to run it

Open `index.html` through any web server that serves `docs/redesign/`. The level plays alone. Addresses for checking: `?at=holt`, `fork`, `pool`, `bridge`, `riffle`, `compare` or `result` opens a stop directly; `?speed=N` plays faster; `?next=<words>` puts those words on the last yellow button; `?ready` gives the level the child's colour and level 1's "Quiet" record, so that it can be played alone.

Each script below starts its own small server on port 8823 and stops it at the end. On the Mac, run them from this folder with `NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node <script>`.

- `play.mjs` plays the brief's sample path and saves a picture after every press in `pictures/play/`. With `--again` it then paddles again, follows the ripples at the Fork and waits at the Footbridge. With `--size 1024x768` it plays in that window. It also plays the result inside a frame, to check the messages and `?next=`, prints the record and the four counts, and makes the contact sheet `pictures/play/sheet.jpg` (copied to `pictures/sheet.jpg`).
- `mouse.mjs` plays with real pointer events only: carefully at 1280 by 720 and at 1024 by 768, and carelessly once at 1280 by 720. It saves a picture at every press and every release in `pictures/mouse/`, rests the pointer on Ripple at the riffle to show that she answers it, and prints how many mouse actions were tried and how many did not do what they should.
- `shot.mjs` takes single pictures of named stops, for example `node shot.mjs fork riffle --size 1024x768`, into `pictures/check/`. It is a building tool.

## The record and the messages

The level writes `ripple` into the `wildlife.v1` record in local storage: the choice at the Fork and at the Footbridge, what was looked at, whether the child went into the pool, every postcard, the four comparisons, the answer, and every try. When the result shows, it sends `{wildlife: 'end', part: '2-follow-ripple'}` to the page that holds it, and when the yellow button is pressed it sends `{wildlife: 'next', part: '2-follow-ripple'}`. This is the same pattern as level 0.

## What the child does

The child rides in the bow of the ranger's canoe at dusk, from 20:40 to 21:20 on the Tracker's clock. At the Otter Holt, Ripple comes out of her door and waits on the water. At the Fork the child can look at the ripples, the Tracker and the water ahead, and then chooses to follow the Tracker's guess into the pool or the ripples upstream. In the pool the paddle comes up with green weed. At the Footbridge the Tracker loses the signal and guesses, and the child chooses to wait and listen, to look for signs (the canoe drifts close to a stone ledge and the child clicks four wet paw prints), or to trust the guess and go back to the empty holt. At the Upper Riffle Ripple catches a fish and eats it on a stone, close to the canoe. The camera cuts to a short view from the water beside the canoe while the ranger whispers, then back to the bow. The child then finds who else has come to the riffle: Flash on her branch, Old Grey in the shallows and a trout that keeps rising by the stone. After that the child compares four things an otter needs, answers Florence's question with a postcard, and sees the result: the reserve from high over the east bank, with the Tracker's guess in violet dots, Ripple's true way in the child's colour, the canoe's own way in white, and the postcards at their places.

## The checks

These are the results of the latest runs on the Mac. The final round of numbers is in the report to the director.

- Page errors: none in any run.
- The four counts on the sample path: presses that only move on 4, decisions 9, longest wait 8 seconds, first action after about 4.5 seconds. The brief expects 4, at least 8, 8 and under 10. The finding at the riffle is looking, not choosing, so it does not count as a decision.
- The frame test: the level sends `end` and then `next`, and the yellow button shows the `?next=` words.
- The brief's three likely faults, each checked in pictures: Ripple is at least 90 pixels across wherever she is seen and is lit by her own light; every plate appears only after the canoe stops and stays still on the screen; the bridge, the ledge, the prints and the riffle are blue, not black.
- The postcards with two pictures (Food and Good water) show them side by side, not on top of each other, at 1280 by 720 and at 1024 by 768.

## How long it takes

The script's own time for the sample path is just under a minute at double speed, which is about two minutes of glides and animation at normal speed. With a child reading about eighteen sentences, looking, finding and choosing, a careful play should take about five minutes. The brief asks for about seven. The riffle holds as long as the child likes.

## What is still weak

- The level is still shorter than the brief's seven minutes.
- There is no echo under the bridge.
- The Boathouse Lab's lamp glares at the top left of the Footbridge view.
- The ranger is seen only in the short side view at the riffle; at the other stops she is behind the camera, as the brief allows.
- Sound and smooth movement have not been judged: the builder cannot hear, and sees only still pictures.

## The proud test

The four questions were asked after each round of rework. Round 1 composed every stop from test pictures. Round 2 brought Ripple close at the holt, drew the result's lines over the trees and moved the result's signs and postcards apart. Round 3, on the director's directions, added the side view of the ranger, the finding at the riffle with the animals answering the pointer, and more room for Florence's words in a narrow window. The answers after round 3 are in the builder's report.
