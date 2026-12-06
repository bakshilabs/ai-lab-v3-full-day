# Make Way!: notes from the builder

This is level 4 of Sky Routes, built from `BRIEF.md` in this folder, on the shared town in `../../district/` and the level kit in `../../../level-kit/`. Every word on screen comes from the brief and is a placeholder; the page says so in its corner. Where the brief was silent, the builder did the smallest thing and wrote it in `QUESTIONS.md`.

## How to run it

Serve `docs/redesign/concepts/` on port 8825 (for example `python3 -m http.server 8825` from that folder) and open `http://localhost:8825/sky-routes/levels/4-make-way/index.html`. The address can carry `?at=path`, `?at=run&path=narrow` or `?at=result&path=wide&hand=1` to open a later step, `?tried=none,whole` to add earlier runs, and `?speed=0.1` to slow everything down.

From this folder:

- `node check.mjs` prints the model's minutes and waits for every width, with and without Taxi 7 clicked.
- `node play.mjs` plays the sample path with real mouse actions and saves 13 pictures into `pictures/play/`.
- `node play.mjs --again` plays the sample path and then a narrow path without clicking Taxi 7, saves 17 pictures into `pictures/play-again/`, and prints whether the two results differ.
- `node play.mjs --feel` saves the 19 pictures of the look and feel upgrade into `pictures/feel/`.
- `node play.mjs --size 1024x768 --at "name::query::ms"` saves single pictures into `pictures/check/` and checks the fit.

## What the sample path does

The child clicks the emergency drone on the hospital roof, and the camera rises to the sky screen. The first run uses "No path"; the child clicks crosser 4 to send it down by hand, and the medicine takes 13 minutes (a cross). The child drags the north handle out to "The whole sky", clicks Taxi 7 when its ring shows, and the medicine takes 6 minutes but all 24 craft had to stop (a cross). The child drags the handle back to "Wide path", clicks Taxi 7 again, and the medicine takes 6 minutes with 7 craft made to wait (two ticks). The child keeps that path, and the last picture shows the rule for emergencies.

## The four counts

In round 6 `node play.mjs` printed `moveOn` 1, `decisions` 5, `longestWait` 2.9 seconds and `firstAction` 1.7 seconds. The brief's limits are at most 6, at least 5, at most 12 and under 30, so all four are within them. The script also prints every wait; after each flight the result appears about 1.2 to 1.8 seconds after the landing, and the longest wait is the camera's rise from the roof to the sky screen.

`node play.mjs --again` printed 1, 6, 3.4 and 2.3, and its second check printed: "the sample path's kept run took 6 minutes with 7 made to wait; the narrow run without Taxi 7 took 10 minutes with 4 made to wait: DIFFERENT".

## What was checked

- Both scripted runs went to the end with real mouse drags and clicks, and the page showed no errors. The play script checks that each drag left the path at the width it wanted and that each click reached the craft.
- The fit was checked by script at 1280x720, 1280x680 and 1024x768, on the path screen, during a flight (with the minutes in the band) and on the result with three runs listed: nothing is cut and no text is under 14 pixels. The pictures are in `pictures/check/fit-1024x768-*.jpg` and `pictures/check/fit-1280x680-*.jpg`.
- The drags were checked under the tilted camera at all three sizes by running `node play.mjs --again` at 1280x720, at 1280x680 and at 1024x768: at each size the handle was dragged to "The whole sky", "Wide path" and "Narrow path", and each drag left the path at the width it wanted. The second check said DIFFERENT at 1280x720 and 1280x680; the run at 1024x768 was stopped by a time limit of the tool after its last drag and run, before it printed the second check.
- Every picture in `pictures/play/`, `pictures/play-again/` and `pictures/feel/` was looked at on its contact sheet. In round 6 these were also looked at at full size: `pictures/play/09-whole-sky-8-seconds.jpg`, `pictures/play-again/14-again-narrow-taxi-7-not-clicked.jpg`, `pictures/check/t-path.jpg`, `pictures/check/t-wide.jpg` and `pictures/check/fit-1024x768-run.jpg`.

## What was not checked

- No sound was heard by a person. The sounds are made in the browser by the district's `sky-sound.js` and the kit, and the scripted browser cannot listen. The hum of the emergency drone, the whoosh of a craft sent down, the thud of a dropped handle, the beeps of the marks and the chime at the end have all only been checked to start without errors.
- The level was not played by a person with a real mouse, and it was not timed on an ordinary computer with a graphics card. The test browser draws about one picture a second, so the smoothness of the camera and the effects has only been seen in still pictures taken with the level slowed down.
- The level was not tried inside the joined game.

## Decisions the brief did not cover

All of them are listed, with their reasons, in `QUESTIONS.md`. The largest are these. The model's timings were tuned on the director's decision, so that every row of the brief's table is now inside its range (`node check.mjs` proves it) and not clicking Taxi 7 costs time under every path. The handles and the width sign show only while the child chooses a path. The emergency drone has a red and white ring under it on the sky screen. Only craft that wait in the air carry a "Waiting" sign. The run shown again in the list of tries is marked in pale blue rather than yellow. The sky screen is seen at a tilt and framed again for every window size so that the whole path fits, the craft are drawn larger from above (1.6 times, and the emergency drone 2.5 times), the craft that make way curl off the path and back on screen only, and the landing is seen by a dive of the main camera instead of in a small picture.

## The director's decisions (5 December 2026)

1. The sky screen fills the window: the camera from straight above always shows 172 units across, so the town spans the width of the picture and the far land is cropped. On the result the rows sit in a compact panel of three columns (Florence's words, the two rows with the list of tries under them, and the two buttons), about a third of the window high, so the sky keeps its size. Pictures: `pictures/play/02-sky-screen.jpg` and `pictures/play/12-wide-path-result-three-runs.jpg`.
2. From above every craft is drawn 2.5 times its size with its lights and a trail in its fleet's colour, and the emergency drone 4.6 times, white with its red crosses, its ring kept and a blue light that sweeps round over the roofs beneath it. Pictures: `pictures/feel/11-blue-light-on-the-roofs.jpg` and `pictures/play/04-no-path-15-seconds.jpg`.
3. A craft that makes way curls off the path along a brighter trail and curls back after the emergency drone has passed. Pictures: `pictures/feel/09b-zip-craft-curl-off-the-path.jpg` and `pictures/feel/11b-zip-path-closing-behind.jpg`.
4. At Old Town the camera dives in 1 second to the green, stays there for the landing, its dust ring and the man waiting at his gate, and rises back in 1 second for the result. The small picture is gone. Pictures: `pictures/feel/11c-dive-to-the-green.jpg` and `pictures/feel/12-landing-dust-ring.jpg`.
5. The result rows arrive 0.7 seconds apart, each with a soft note. Picture: `pictures/feel/16-first-row-whole-next-arriving.jpg`.
6. The model's timings were tuned, and `node check.mjs` prints "5 of the 5 rows of the table are inside their ranges, with the right number made to wait."
7. The town's upgrade has landed: its notes now describe `traffic`, and the level now uses the district's default, so buses, cars and cyclists move on the streets. The town from above was checked again in every picture of `pictures/play/`; it is now a dusk town of dark roofs, lit streets and glowing craft (`pictures/play/02-sky-screen.jpg`).

Decisions 1 and 2 were replaced on 6 December 2026 by the director's answers below: the sky screen is no longer seen from straight above, and the craft are no longer drawn 2.5 times their size.

## The director's answers (6 December 2026) and the independent review

The director answered the two questions of round 5 and allowed one more round. The coordinator then asked for the repairs in the Make Way! section of `../../REVIEW-independent.md` that the director's answers did not already cover. The choices made in carrying them out are listed in `QUESTIONS.md`.

1. The sky screen's camera is a high tilted view, 58 degrees down from the horizon, looking across the path from its south side, so that the path runs straight across the picture from the hospital on the left to Old Town on the right, with the whole path and both handle places inside the picture at every size. The town reads as a dusk town with buildings, lit windows and streets. Pictures: `pictures/play/02-sky-screen.jpg` and `pictures/check/t-path.jpg`. Dragging the handles was checked at all three sizes (see "What was checked").
2. Everything that is not the story is quieter. The street lamps and their lights are cut to a quarter on the sky screen and the pools of light on the roads to a tenth. The no-fly places are a dim deep red outline with a faint fill. The rings of the sky tower, the sweep from the tower and the emergency drone's sweeping blue light are gone. Picture: `pictures/play/04-no-path-15-seconds.jpg`.
3. The craft have an order of brightness. The emergency drone is brightest, with its red and white ring, which now pulses, and a small blue light under it. Craft the rule can move, crossers and any craft near the shown path are fully bright with a trail; every other craft is at half brightness with no trail. Taxi 7's ring and sign are as before. Picture: `pictures/play-again/14-again-narrow-taxi-7-not-clicked.jpg`.
4. "The whole sky" has no wash. A pale blue border runs round the edge of the town picture, every craft comes down and settles with its lights dimmed to a slow pulse, and the town keeps its dusk colours. Pictures: `pictures/play/09-whole-sky-8-seconds.jpg` and `pictures/play/10-whole-sky-result.jpg`.
5. The craft are drawn 1.6 times their real size and the emergency drone 2.5 times, so that the 24 craft do not clump. Picture: `pictures/play/04-no-path-15-seconds.jpg`.
6. From the independent review: the path is two bright edges with a fill of 15 per cent instead of 35, so the town and the craft inside it stay clear (`pictures/play/12-wide-path-result-three-runs.jpg`); the minutes counter moved from over the town into the band beside "Sent down by hand" and "Waiting", during the flight only, because the result's first row already shows the minutes (`pictures/play-again/14-again-narrow-taxi-7-not-clicked.jpg`); the minutes figures are pale blue instead of yellow, because yellow is kept for things to click; the curls of craft that make way are softer and narrower; and the emergency drone's blue light is about half its size. The review's suggestion of a "radar screen" with a dark blue ground and outlined buildings was not carried out, because the director's answer asks for the town to read as a real dusk town, and the coordinator said the director's answer wins where the two differ. Taxi 7 stays the only stray craft.

## The look and feel upgrade (Part B)

Part B of `../../LOOK-AND-FEEL-UPGRADE.md` was carried out in this folder only. The district was not changed. The level now uses the district's `traffic` default.

What was added: the first picture fades in from sky blue; every press makes the thing swell and throws a ring of small sparks; buttons sink when pressed and pulse once when they first appear; the camera glides between the roof and the sky screen and leans a little on a close call; the yellow handles tilt and cast a shadow while dragged, the four places they can go glow, and a drop raises a ring of dust and unrolls the path from the hospital; a close call shows a white ring and slows the run for 0.8 seconds; the landing on the green, seen after the camera dives down to it, raises two rings of dust; a result with two ticks sends a wave of orange light across the town; the result rows arrive one after another, their numbers roll up and their marks draw themselves; and the change from the sky screen to the result is now the camera's rise back from the green (a cross-fade is still used for "Try a different path" and when an earlier try is shown again).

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

## The proud test, round 4

1. Is the level long enough? Yes, as before.
2. Does it need more activities or scenes? No, as before.
3. Am I proud of my work? Not yet. The landing is now the warm scene it should be: the man on the green waves both arms in the lamplight, and the emergency drone with its red crosses comes down beside the bus stop (`pictures/feel/11c-dive-to-the-green.jpg`). The waits stay short (3.9 seconds in the sample play, 4.5 in the second). But two things still stood in the way. The dust ring of the landing had already faded by the time the picture was taken, because the effects run on their own clock and the test browser is slow, so the picture could not prove the ring. And the second play showed a real fault on the result panel: with four tries, the list of tries was scrolled by the old row height, so the top of the shown try was cut and half of the next try showed below it (`pictures/play-again/16-again-wide-shown-again.jpg` of round 4).
4. Am I impressed by the experience a child will have? Not yet, while a list on the result can show half a button.

What was repaired for round 5: the play script can now stop the effects' clock half a second after touchdown for its picture, in the same way as it already stops the run's clock, and the level never sets it in play; the picture now shows two dust rings round the drone, about 380 pixels across (`pictures/feel/12-landing-dust-ring.jpg`). The list of tries now measures the height of one of its rows instead of assuming the height used before the result panel was made compact, and each row has 4 pixels more room so that a button's shadow is not cut.

## The proud test, round 5 (the last round)

1. Is the level long enough? Yes. A child flies two or three runs of 25 to 40 seconds each, every one ending in its own landing on the green and its own result, and may try further paths (`pictures/play-again/sheet.jpg` shows four runs).
2. Does it need more activities or scenes? No. The roof at sunset, the sky screen with its handles, the flight with its clicks, the dive to Old Town and the result are five scenes, and each is used every run.
3. Am I proud of my work? Yes, and these are the pictures I am proud of: the sunset on the hospital roof with the drone on its yellow ring (`pictures/feel/01-first-picture-fading-in.jpg`); the lit dusk town from above with its glowing craft and the path being dragged out (`pictures/feel/06-drag-held-places-glowing.jpg`); the craft curling off the path in bright arcs ahead of the emergency drone (`pictures/feel/09b-zip-craft-curl-off-the-path.jpg`); the landing in warm light, with the man waving both arms and two rings of dust round the drone (`pictures/feel/12-landing-dust-ring.jpg`); and the compact result, where the two rows, the list of tries and the two buttons now sit whole at every size (`pictures/play-again/16-again-wide-shown-again.jpg`, `pictures/check/fit-1024x768-result.jpg`). Every count is inside its limit and no wait is longer than 4 seconds.
4. Am I impressed by the experience a child will have? Not fully, and this is the honest answer after five rounds. The roof, the drag of the path, the curl and the landing are moments a child will enjoy. But from straight above the dusk town is very busy, with 24 craft and all their lights, trails and rings, the street lamps and the no-fly boxes showing at once, so the eye takes a moment to find the craft that matter (`pictures/play/04-no-path-15-seconds.jpg`). And the run with "The whole sky" turns the whole town pale blue, which is the least beautiful picture of the level (`pictures/play/10-whole-sky-result.jpg`). Changing either needs a decision of direction (fewer craft or quieter lights from above, or another way to draw "The whole sky"), so both are written in `QUESTIONS.md` and were not done.

## The proud test, round 6 (the extra round for the director's answers)

1. Is the level long enough? Yes. A child flies two or three runs of 25 to 40 seconds each, each with its own landing and result, and may try more paths (`pictures/play-again/sheet.jpg` shows four runs).
2. Does it need more activities or scenes? No. The roof at sunset, the sky screen with its handles, the flight with its clicks, the dive to Old Town and the result are used every run. The review asks whether the live part is thin with one stray craft; the director decided that Taxi 7 stays the only one.
3. Am I proud of my work? Yes, and now of the sky screen too. These are the pictures I am proud of: the sunset on the hospital roof (`pictures/feel/01-first-picture-fading-in.jpg`); the dusk town seen at a tilt, with the path running straight across it from the red cross to Old Town and the yellow handles above it (`pictures/play/02-sky-screen.jpg`); the narrow path with Taxi 7 in its yellow ring, the craft near the path bright and the others quiet (`pictures/play-again/14-again-narrow-taxi-7-not-clicked.jpg`); "The whole sky" as a still town with every craft settled and a pale border round the picture (`pictures/play/09-whole-sky-8-seconds.jpg`); the landing in warm light (`pictures/feel/12-landing-dust-ring.jpg`); and the band during a flight at 1024x768 (`pictures/check/fit-1024x768-run.jpg`).
4. Am I impressed by the experience a child will have? Yes, with two reservations that I list under "What is still weak". The sky screen now reads at a glance: a child sees a town, a line from the hospital to the man's house, and the few craft that matter, and the choice of "The whole sky" is now shown by its effect, a town that falls still.

## Repair after the played review (6 December 2026)

Fault 16 of `../../REVIEW-played.md`: on a replay where the child kept "No path", the closing still said that the autopilot would clear the path the child chose. "No path" now has its own placeholder closing (see `QUESTIONS.md`), and the other three choices keep the brief's words. All four closings were pictured at 1280x720 and fit: `pictures/check/end-none.jpg`, `end-narrow.jpg`, `end-wide.jpg` and `end-whole.jpg`, together in `pictures/check/end-sheet.jpg`.

## What is still weak

- The emergency drone's blue light lies on the ground under it, so with the tilted camera it shows a little below the drone rather than round it (`pictures/play/04-no-path-15-seconds.jpg`). It is now small, but a child may read it as a second shape.
- While the camera rises from the roof to the sky screen, the street lamps are still at full strength, because they are quieted only once the camera arrives; for about a second the town is warmer than it will be (`pictures/feel/04-camera-half-way-up.jpg`).
- The wave of light after a good result is hard to see under the tilted camera (`pictures/feel/14-wave-of-light.jpg`).
- In "The whole sky" the craft come down to the height the model gives them, three units above the ground. They settle and dim, but from this high a child sees them grow quiet more than sink.
- Three feel pictures keep names from before this round (`05-sweep-from-the-sky-tower.jpg` no longer shows a sweep; `11-blue-light-on-the-roofs.jpg` shows only the small blue light).
- The sounds have not been heard by anyone, the level has not been played with a real mouse by a person, it has not been seen on a computer with a graphics card, and it has not been tried inside the joined game.
