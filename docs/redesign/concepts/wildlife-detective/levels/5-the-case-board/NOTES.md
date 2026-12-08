# The Case Board: builder's notes (7 Dec 2026)

This is level 5 of Wildlife Detective, built from `BRIEF.md` on the shared reserve (`../../reserve/`, which was not changed) and the level kit. Every word a child reads is a placeholder, and the corner label says so. Florence is never wrong: the confident guesses on the violet slips belong to Spotter, the Tracker and Buoy 3. The first builder left the level without notes when the Mac dropped; these notes were written afterwards by the builder sent to finish and repair it. The open decisions are in `QUESTIONS.md`.

## What is in the folder

- `index.html`, `level.js`, `level.css` and `pics.js` make up the level. `pics.js` makes the small pictures on the evidence cards and the theory cards when the level loads, by pointing a second camera at the reserve (the mink, the branch on the jetty, Ripple, Buoy 3 lifted, the air picture, the heron, the Old Pipe, the weed, the angler's face) or by drawing them in the block style (the riffle's fish, the dark pool camera, the tube, the strip).
- `play.mjs` plays the brief's sample path inside a frame, as the joined game will hold it, with real mouse moves, presses and releases at pixel positions. It saves `pictures/play/NN-*.jpg`, makes `pictures/play/sheet.jpg` and copies it to `pictures/sheet.jpg`, and prints page errors, the record, the four counts and the frame messages. Options: `--again` (the try-again path with Florence's one question), `--size 1024x768`, `--record empty|alt`.
- `mouse.mjs` plays with nothing but pointer events: carefully at 1280 by 720 and at 1024 by 768, and once carelessly. It saves a picture at every press and release in `pictures/mouse/`.
- `shot.mjs` takes single pictures of steps opened by address (`?at=pin|pinned|ask|weighed|reason|choose|present|result|pictures|allten`) into `pictures/shots/`, for example `node shot.mjs pin weighed result --size 1920x1080 --wait 9000`.

Run every script from this folder as `NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node <script>`. They serve `docs/redesign` on port 8826 and stop the server at the end.

## The four counts

The brief expects 3 presses that only move on ("Weigh the theories", "Present the case" and the last button), at least 10 decisions, a longest wait of 3 seconds (the camera's turn to the people) and a first action within 5 seconds. The level counts these itself in `window.wild.counts`, and `play.mjs` prints them. They were not measured again after the repairs of 7 Dec 2026, because the Mac's safety check refused to run the scripts in that session (see below).

## Repairs of 7 Dec 2026

- **Done:** when the pinned theory is the highest, the result now shows one button only, as the brief says ("Go to the reserve map", or the joined game's own words when it holds the level). The first build also showed "Back to the board". `mouse.mjs` was changed to check that only one button is shown there, instead of pressing "Back to the board".
- **Done:** the station's middle hanging lamp, which hangs between the camera and the top of the board, no longer gives light. Its light made the bright glare at the top centre of every board picture.
- **Already in the code before the repairs:** Florence's box is hidden while she is quiet (while the theories are weighed and while the camera turns), so it is never shown empty (`level.css`, `.say:empty`). The old contact sheet (pictures 06 and 12) was made before this rule was added.

## What was not checked, and what is still weak

The scripts could not be run in the session of 7 Dec 2026: the Mac's safety check refused three attempts in a row to run `shot.mjs`, so no new picture was taken. The two repairs above are therefore not yet seen in a picture, and `pictures/sheet.jpg` is still the one from the first build (made before both repairs). The following faults, found by the main session in that sheet, were not repaired, because each needs pictures to judge:

- At the board, the people's faces are cut by the picture's edges, and at 1024 by 768 the angler is out of the picture until the case is presented. The people's places beside the board need to be set from the camera, so that they stand inside the 15 per cent of the picture on each side of the board at every window shape.
- The card pictures are small: about 93 by 62 pixels in the tray and about 50 pixels wide when pinned at 1280 by 720.
- On the theory cards, the heron and the Old Pipe are hard to recognise, and on card 8 Buoy 3 does not look lifted out of the water.
- The sizes 1366 by 768 and 1920 by 1080 have not been looked at.
- Sound and smooth movement cannot be judged in this setting.

## The proud test

Not answered for this round. The builder who finished the level could not take pictures, and a yes must be backed by a picture.

## Second repair session, 7 Dec 2026 (with pictures)

This session could run the scripts. Pictures were taken with `shot.mjs pin weighed result` at 1024 by 768, 1280 by 720, 1366 by 768 and 1920 by 1080 (in `pictures/shots/`), and `play.mjs` and `mouse.mjs` were run again. The before-and-after sheet is `pictures/repairs/sheet.jpg`, made by `repair-sheet.mjs` from `pictures/repairs/before/` and `pictures/repairs/after/`. No picture from before the repairs was kept at 1024 by 768, so the rows at that size show only the picture after.

- **Seen in pictures:** the result shows one button only, and there is no glare at the top centre of the board at any of the four sizes.
- **Seen in pictures:** Florence's box is not shown while the theories are weighed or while the camera turns (`pictures/play/06-weighing.jpg` and `12-the-camera-turns.jpg`).
- **Repaired:** the people beside the board are now placed from the camera, so that each stands inside the strip of picture to the side of the board at every window shape. They are drawn at 0.54 of their size (0.47 on the narrower board of squarer windows), because at 0.74 they could not fit beside the board. At 1280 by 720 and 1920 by 1080 every face is whole and none is cut by the picture's edge. At 1024 by 768 the angler is now in the picture.
- **Repaired:** when the case is presented, the people stand nearer the camera and the camera's view is narrower, so they are larger than before and all six faces are in the picture at every size.
- **Repaired:** the card pictures are larger. Tray cards grew from about 93 by 62 pixels to about 115 by 77 at 1280 by 720, and the pictures on the theory cards grow with the column. A strip with one or two pinned cards shows them in one column up to 108 pixels wide; a strip with more cards shows two overlapping columns. On a narrow board the theory card's picture stands above its sentence, so that a long word such as "Kingfisher" is not cut.
- **Repaired:** the heron on the hunter theory is photographed side on, so its neck and beak read as a heron. The Old Pipe is photographed from further back and lower, so the bank and the water below it show. On card 8, Buoy 3 is photographed after it has risen, from 4.4 metres, with its weed shown slightly larger, so it looks lifted out of the water.
- **Checks run:** `play.mjs` reached the end with no page errors and no problems; the counts were 3 presses that only move on, 12 decisions, a longest wait of 3 seconds and a first action at 2.7 seconds. `mouse.mjs` made 30 actions at 1280 by 720 and at 1024 by 768 and 19 careless actions, with none failing. `pictures/sheet.jpg` and `pictures/play/sheet.jpg` were made again.

### Still weak after this session

- At 1024 by 768, `mouse.mjs` measures the mother at the board as 160 pixels tall, and the scientist (210) and the father (217) when the case is presented, a little under its line of 170 and 220 pixels. Four people do not fit with large faces in the narrow strip beside the board, and at 1024 by 768 the mother is mostly hidden behind the scientist and the father. Making them larger would cut the mother at the right edge.
- At 1280 by 720, when the case is presented, the scientist's face is partly behind the father and the mother.
- When a strip holds five cards, the overlapping cards are still crowded, most of all at 1024 by 768.
- The Old Pipe on its theory card is still a small rusty block on a green bank. It reads as a pipe only with the sentence beside it.
- While the camera turns to the people, the ranger and the angler walk behind the fading board, and for a moment they show through it.
- Sound and smooth movement cannot be judged in this setting.
