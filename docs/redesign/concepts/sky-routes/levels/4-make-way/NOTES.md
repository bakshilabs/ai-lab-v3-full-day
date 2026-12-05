# Make Way!: notes from the builder

This is level 4 of Sky Routes, built from `BRIEF.md` in this folder, on the shared town in `../../district/` and the level kit in `../../../level-kit/`. Every word on screen comes from the brief and is a placeholder; the page says so in its corner. Where the brief was silent, the builder did the smallest thing and wrote it in `QUESTIONS.md`.

## How to run it

Serve `docs/redesign/concepts/` on port 8825 (for example `python3 -m http.server 8825` from that folder) and open `http://localhost:8825/sky-routes/levels/4-make-way/index.html`. The address can carry `?at=path` or `?at=result&path=wide&hand=1` to open a later step, `?tried=none,whole` to add earlier runs, and `?speed=0.1` to slow everything down.

From this folder:

- `node check.mjs` prints the model's minutes and waits for every width, with and without Taxi 7 clicked.
- `node play.mjs` plays the sample path with real mouse actions and saves 13 pictures into `pictures/play/`.
- `node play.mjs --again` plays the sample path and then a narrow path without clicking Taxi 7, saves 17 pictures into `pictures/play-again/`, and prints whether the two results differ.
- `node play.mjs --feel` saves the 19 pictures of the look and feel upgrade into `pictures/feel/`.
- `node play.mjs --size 1024x768 --at "name::query::ms"` saves single pictures into `pictures/check/` and checks the fit.

## What the sample path does

The child clicks the emergency drone on the hospital roof, and the camera rises to the sky screen. The first run uses "No path"; the child clicks crosser 4 to send it down by hand, and the medicine takes 13 minutes (a cross). The child drags the north handle out to "The whole sky", clicks Taxi 7 when its ring shows, and the medicine takes 6 minutes but all 24 craft had to stop (a cross). The child drags the handle back to "Wide path", clicks Taxi 7 again, and the medicine takes 6 minutes with 7 craft made to wait (two ticks). The child keeps that path, and the last picture shows the rule for emergencies.

## The four counts

After the director's decisions, `node play.mjs` printed `moveOn` 1, `decisions` 5, `longestWait` 4.9 seconds and `firstAction` 1.5 seconds. The brief's limits are at most 6, at least 5, at most 12 and under 30, so all four are within them. The longest wait grew from 2.9 to 4.9 seconds because of the dive to the green and the rise back.

`node play.mjs --again` printed 1, 6, 6.2 and 1.8, and its second check printed: "the sample path's kept run took 6 minutes with 7 made to wait; the narrow run without Taxi 7 took 10 minutes with 4 made to wait: DIFFERENT".

## What was checked

- Both scripted runs went to the end with real mouse drags and clicks, and the page showed no errors. The play script checks that each drag left the path at the width it wanted and that each click reached the craft.
- The fit was checked by script at 1280x720, 1280x680 and 1024x768, on the path screen and on the result with three earlier runs listed: nothing is cut and no text is under 14 pixels.
- Every picture in `pictures/play/` and `pictures/feel/` was looked at on its contact sheet, and the result at 1024x768, picture 01 and picture 16 of the feel pictures were looked at at full size.

## What was not checked

- No sound was heard by a person. The sounds are made in the browser by the district's `sky-sound.js` and the kit, and the scripted browser cannot listen. The hum of the emergency drone, the whoosh of a craft sent down, the thud of a dropped handle, the beeps of the marks and the chime at the end have all only been checked to start without errors.
- The level was not played by a person with a real mouse, and it was not timed on an ordinary computer with a graphics card. The test browser draws about one picture a second, so the smoothness of the camera and the effects has only been seen in still pictures taken with the level slowed down.
- The level was not tried inside the joined game.

## Decisions the brief did not cover

All of them are listed, with their reasons, in `QUESTIONS.md`. The largest are these. The model's timings were tuned on the director's decision, so that every row of the brief's table is now inside its range (`node check.mjs` proves it) and not clicking Taxi 7 costs time under every path. The handles and the width sign show only while the child chooses a path. The emergency drone has a red and white ring under it on the sky screen. Only craft that wait in the air carry a "Waiting" sign. The run shown again in the list of tries is marked in pale blue rather than yellow. The sky screen is 172 units wide at every window size, the craft are drawn larger from above, the craft that make way curl off the path and back on screen only, and the landing is seen by a dive of the main camera instead of in a small picture.

## The director's decisions (5 December 2026)

1. The sky screen fills the window: the camera from straight above always shows 172 units across, so the town spans the width of the picture and the far land is cropped. On the result the rows sit in a compact panel of three columns (Florence's words, the two rows with the list of tries under them, and the two buttons), about a third of the window high, so the sky keeps its size. Pictures: `pictures/play/02-sky-screen.jpg` and `pictures/play/12-wide-path-result-three-runs.jpg`.
2. From above every craft is drawn 2.5 times its size with its lights and a trail in its fleet's colour, and the emergency drone 4.6 times, white with its red crosses, its ring kept and a blue light that sweeps round over the roofs beneath it. Pictures: `pictures/feel/11-blue-light-on-the-roofs.jpg` and `pictures/play/04-no-path-15-seconds.jpg`.
3. A craft that makes way curls off the path along a brighter trail and curls back after the emergency drone has passed. Pictures: `pictures/feel/09b-zip-craft-curl-off-the-path.jpg` and `pictures/feel/11b-zip-path-closing-behind.jpg`.
4. At Old Town the camera dives in 1 second to the green, stays there for the landing, its dust ring and the man waiting at his gate, and rises back in 1 second for the result. The small picture is gone. Pictures: `pictures/feel/11c-dive-to-the-green.jpg` and `pictures/feel/12-landing-dust-ring.jpg`.
5. The result rows arrive 0.7 seconds apart, each with a soft note. Picture: `pictures/feel/16-first-row-whole-next-arriving.jpg`.
6. The model's timings were tuned, and `node check.mjs` prints "5 of the 5 rows of the table are inside their ranges, with the right number made to wait."
7. The district's notes do not yet describe `traffic`, so the town from above has not changed and the level still passes `traffic: false`.

## The look and feel upgrade (Part B)

Part B of `../../LOOK-AND-FEEL-UPGRADE.md` was carried out in this folder only. The district was not changed. The district's notes do not yet describe a `traffic` option, so the level passes `traffic: false` and nothing changes until that option arrives.

What was added: the first picture fades in from sky blue; every press makes the thing swell and throws a ring of small sparks; buttons sink when pressed and pulse once when they first appear; the camera glides between the roof and the sky screen and leans a little on a close call; the yellow handles tilt and cast a shadow while dragged, the four places they can go glow, and a drop raises a ring of dust and unrolls the path from the hospital; a close call shows a white ring and slows the run for 0.8 seconds; the landing in the small picture raises a ring of dust; a result with two ticks sends a wave of orange light across the town; the result rows arrive one after another, their numbers roll up and their marks draw themselves; and the change from the sky screen to the result is now the camera's rise back from the green (a cross-fade is still used for "Try a different path" and when an earlier try is shown again).

### The checklist, with one picture for each line

All pictures named here are in `pictures/feel/` unless another folder is given.

- [x] A camera move caught half-way shows a smooth path, and no step change is a cut. Picture `04-camera-half-way-up.jpg` shows the camera half-way between the roof and the sky screen, and `13-result-rows-arriving-and-cross-fade.jpg` shows the cross-fade into the result.
- [x] A press on a thing in the town shows the swell and the ring of sparks. Picture `03-press-swell-and-sparks.jpg` shows the emergency drone just after it was clicked, and `10-taxi-7-pressed.jpg` shows Taxi 7 just after it was clicked.
- [x] A drag shows the tilt, the shadow and the glowing places, and a drop shows the dust ring. Picture `06-drag-held-places-glowing.jpg` shows the handle held, and `07-drop-dust-ring-and-carpet-unrolling.jpg` shows the drop. There is no wrong drop in this level, because the handle snaps to the nearest width, so nothing springs back.
- [x] A close call is caught with the white ring and the camera's lean. Picture `08-close-call-ring-and-lean.jpg`.
- [x] A good result is caught with the wave of light crossing the town. Picture `13-result-rows-arriving-and-cross-fade.jpg` shows the orange ring of the wave, and `14-wave-of-light.jpg` shows it further out. The flags do not lift, because the district gives this level no flags to lift.
- [x] Result rows are caught with the first row whole and the next arriving. Picture `16-first-row-whole-next-arriving.jpg` shows the first row whole and the second row's tick still drawing itself.
- [x] A landing is caught with its dust ring. Picture `12-landing-dust-ring.jpg` shows the landing close up on the Old Town green after the camera's dive. There is no pad at Old Town, so no pad lights run.
- [x] The level's first picture fades in from sky blue, and no picture of the play-through is white or blank. Picture `01-first-picture-fading-in.jpg` shows the first picture through the blue cover, and none of the pictures in `pictures/play/` is white or blank.
- [x] Each of the level's moments of wonder is caught in one picture. The sweep round the sky screen is in `05-sweep-from-the-sky-tower.jpg`. The path unrolling as a carpet of light is in `07-drop-dust-ring-and-carpet-unrolling.jpg` and `09-carpet-unrolling-after-a-mark.jpg`. The blue light of the emergency drone on the roofs below is in `11-blue-light-on-the-roofs.jpg`. The dusk sky of small lights behind the nurse is in `02-roof-dusk-lights.jpg`.
- [x] The play script prints the same four counts as before the upgrade, within the brief's limits. See "The four counts" above.
- [x] The notes say which sounds were heard by a person and which were not. None was heard by a person; see "What was not checked".

## The proud test, round 1

1. Is the level long enough? Yes. A child flies at least two runs and usually three, each about 25 to 40 seconds, between the roof, the sky screen and the result; with the dive to the green each run now ends in a scene of its own (`pictures/play/sheet.jpg`).
2. Does it need more activities or scenes? No. The roof, the sky screen, the flight with its clicks, the dive to Old Town and the result are five scenes, and more would make the level longer than its place in the hour.
3. Am I proud of my work? Not yet. I am proud of the roof (`pictures/play/01-roof.jpg`), of the sky screen that now fills the window (`pictures/play/02-sky-screen.jpg`) and of the landing seen close up (`pictures/feel/12-landing-dust-ring.jpg`). In round 1 the dive showed the painted no-fly boxes as a red wash over the green, and the man hid the landing; both were repaired in this round. Still standing in the way: the craft that curl off the path read only faintly (`pictures/feel/09b-zip-craft-curl-off-the-path.jpg`), and the wave of light after a good result is hard to see (`pictures/feel/14-wave-of-light.jpg`).
4. Am I impressed by the experience a child will have? Not yet, for the same two reasons: the zip and the wave are the moments that should make a child feel the path opening and the town cheering.

What was repaired for round 2: the curl of a craft that makes way is wider (7 units instead of 5) and its trail twice as wide while it curls; the wave of light is brighter.

## The proud test, round 2

During this round the shared town's upgrade landed: its notes now describe `traffic`, and its evening light at half past five is much darker than before. The level is set at half past five by its brief, so the sky screen is now a dusk town of dark roofs, lit streets and glowing craft (`pictures/feel/09b-zip-craft-curl-off-the-path.jpg`).

1. Is the level long enough? Yes, as in round 1.
2. Does it need more activities or scenes? No, as in round 1.
3. Am I proud of my work? Not yet. The curl of the craft that make way now reads clearly: bright cream arcs open ahead of the emergency drone (`pictures/feel/09b-zip-craft-curl-off-the-path.jpg`). But with the town's new look the first result after a flight took 13.5 to 14.2 seconds to appear on this busy test machine, above the limit of 12, and the town's buses, cars and cyclists were still left off.
4. Am I impressed by the experience a child will have? Not yet, while a wait can pass 12 seconds.

What was repaired for round 3: the level now uses the town's traffic (the district's own default; the brief does not need empty roads); everything the town draws is made ready once at the end of the rise to the sky screen, so that the first landing does not pause; and after a flight the result appears without a cross-fade of its own, because the camera's rise back from the green already joins the two steps smoothly and the cross-fade cost one more full picture. The play script now prints every wait.

## The proud test, round 3

1. Is the level long enough? Yes, as before.
2. Does it need more activities or scenes? No, as before.
3. Am I proud of my work? Not yet. The waits are repaired: the longest wait is now 3.3 seconds in the sample play and 3.7 seconds in the second play, and every result appears about 1.5 to 2 seconds after the landing. The sunset on the hospital roof (`pictures/feel/01-first-picture-fading-in.jpg`) and the lit dusk town from above, with its pools of lamplight and glowing craft (`pictures/feel/09b-zip-craft-curl-off-the-path.jpg`), are the most beautiful pictures the level has had. But the landing on the green is now too dark: the man waiting is a dark shape, and the blue light under the emergency drone floods the grass in a large blue disc (`pictures/feel/12-landing-dust-ring.jpg`).
4. Am I impressed by the experience a child will have? Not yet, because the landing is the reward of every flight and it is hard to see.

What was repaired for round 4: the blue light under the emergency drone is hidden while the camera is down on the green, and a warm porch lamp lights the green only while the camera is there.

## What is still weak

- The town seen from straight above is small in the middle of the picture, and on the result screen it shrinks further, so the craft are tiny and the path's edges are the clearest thing. A child will see the idea, but not the detail of which craft moved aside.
- Since the shared town's upgrade (Part A, built at the same time by another builder) the land round the town looks olive green from above, the town sits in it as a paler square, and large bright green slabs show at the left and right edges of the result pictures. These come from the district, not from this level, but they make the sky screen look flat and the result screens look unfinished. The district should be checked again from straight above once Part A is finished.
- The emergency drone is easy to find only because of its red and white ring; the drone itself is no bigger than a taxi from above.
- The craft leave the path with their trails, but the trails do not visibly curl, so the "zip opening ahead of the emergency drone" of Part B reads only weakly.
- The landing is too small in the small picture for its dust ring to be seen.
- The second row's mark in picture 16 is arriving, but its words were already whole; the rows arrive quickly at full speed and the difference may be hard to notice.
- "No path" and "Wide path" without Taxi 7 are outside the brief's ranges, as written in `QUESTIONS.md`.
- The sounds have not been heard by anyone.
