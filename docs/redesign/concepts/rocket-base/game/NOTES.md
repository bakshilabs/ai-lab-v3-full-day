# Rocket Base, the joined game: notes

## Round 1 carried out

The builder of round 1 of the proud test carried out `PROUD-PLAN.md` in the cloud copy on 16 December 2026, in the plan's order (the shared base first, then the "must" items, then the "should" items). The plan's own pictures were made on the MacBook and are not in the cloud copy, so the builder took its own "before" pictures where it could. Every picture named below is under `docs/redesign/concepts/rocket-base/`. The questions that need a decision of direction are written at the end of `../QUESTIONS.md` under "Proud test, round 1". The writer's sentences for Part 4 were in `../WORDS-WRITTEN.md` under "Proud test, round 1" and were copied in exactly; no new words are needed.

### 12. The shared base (done first)

- **B1, done.** In `base/folk.js` a person's head turn is now measured from the way the whole body faces in the world, not from the body's own turn alone, and it stops at 0.95 of a right angle. Zara's face is whole in Navigation Malfunction (`levels/3-navigation-malfunction/pictures/r1-check/at=choose.jpg` and `levels/3-navigation-malfunction/pictures/r1-item5-6/`).
- **B2, done.** The brighter dusk of the map is made in `game/game.js` for the map's own scene only. The bunker in Engine Fire (`levels/1-engine-fire/pictures/r1-check/at=warning-a.jpg`) and Launch Control in T-Minus 60 (`levels/5-t-minus-60/pictures/r1-check/at=poll.jpg`) have their light as before.
- **B3, not done.** The bunker's floor already uses the base's concrete with board marks; the smear seems to come from the texture seen at a low angle. The builder could not tell the cause from the pictures and left it.

### 1. T-Minus 60: the lift-off

- **L1a, done.** For the four seconds of the room view the crew screen, the wind panel and the station names are hidden, the window's lens is wider and Imani looks up at Kestrel. Kestrel is about 255 pixels tall and whole in the window two seconds in, and almost nothing is pure white (`levels/5-t-minus-60/pictures/r1-liftoff-try4/at=liftoff-room_speed=4.jpg`; before: `levels/5-t-minus-60/pictures/look-20261216-190602/before-liftoff-room.jpg`). The decision desk below still shows "Go" in yellow, though it cannot be pressed then.
- **L1b, partly done.** The lawn camera stands at the east end of the launch lawn, at a child's eye height, with five of the crowd in front, seen from behind and to the side with their heads turned up, each well over 150 pixels tall (`levels/5-t-minus-60/pictures/r1-liftoff-try3/at=liftoff-lawn_speed=4.jpg`). From the lawn the launch tower stands in front of Kestrel and the rocket's top runs out of the picture, and the pad's own poles cross it. Two other places on the lawn were tried (`r1-liftoff-try2`, `r1-liftoff-try3` second picture, `r1-liftoff-try4`) and were worse.
- **L1c, partly done.** The beach view shows the sea horizon, the pad and its tower, the tracking dish and the small red point, and nothing is washed out (`levels/5-t-minus-60/pictures/r1-liftoff-try4/at=liftoff-beach_speed=4.jpg`). The trail rises steeply from the pad and leaves the top of the picture instead of crossing two thirds of the sky, because from inside the base the trail climbs at about 60 degrees; the camera is tipped up to keep as much of it as possible, so tall things lean a little. A wider trail would need the base's trail curve or a camera far out to sea.
- **L1d, done.** `?at=liftoff-room`, `?at=liftoff-lawn` and `?at=liftoff-beach` play the lift-off to two seconds into that view and stop there. The clock and the round map button are unchanged.

### 2. The base map

- **M1, not done; M2 kept.** A lower camera from the south-west with the sea horizon was tried in two runs (`game/pictures/r1-map-1/02-map=3.jpg`, `game/pictures/r1-map-2/01-map=3.jpg`, `02-...`). From that side the signboards stand behind one another and overlap. The earlier steep camera was put back so that no two signboards touch (`game/pictures/r1-map-3/01-map=1.jpg`, no overlaps reported). This is question 4 in `../QUESTIONS.md`.
- **M3, done.** At dusk and before dawn the map has more light from the sky, softer flood lamps and less glow, so the grass reads grey-green and the buildings can be seen (`game/pictures/r1-map-3/01-map=1.jpg`, the map after Engine Fire). After T-Minus 60 the map is at sunrise, 06:35, and no longer night.
- **M4, not checked.** The six people and the cat that the map already had were left as they were; at the map's distance they are too small to count in the pictures.
- **M5, done.** Florence's words on the map stand in the band without the outlined box (`game/pictures/r1-map-3/sheet.jpg`). A signboard that is not open yet was already flat and light with no shadow.
- **M6, partly done.** After Engine Fire the glide now comes from the north-east over the cliff to the bunker and the test stand, and no longer ends inside the hall's walls (`game/pictures/r1-map-3/02-map=1_glide=1_holdglide.jpg`); the flame badge faces the hall's south wall and cannot be shown from outside (question 5). The roll-out is now played: the crawler carries Kestrel out of the hall's door and along the crawler way to the pad for four and a half seconds, then backs away, watched from the south (half-way: `game/pictures/r1-map-2/04-map=3_glide=3_rollat=0_5.jpg`; the first camera's start, half-way and end: `game/pictures/r1-map-1/06` to `08`). After T-Minus 60 the glide shows the empty pad and the trail in the dawn sky (`game/pictures/r1-map-3/03-map=5_glide=5_holdglide.jpg`). The other four glides were not pictured. For checking only, `?map=N&glide=i` plays the glide back from level i, `&holdglide` keeps it at its mark and `&rollat=0.5` stops the roll-out part of the way.

### 3. Shake Test

- **S1 and S2, not done.** The brief's heights cannot all be met in one picture with the base's sizes (question 2).
- **S3, done.** The histories in the margin are stacked so that no two rows touch, and the whole stack moves up together if it would reach the desk; their symbols are 26 pixels and their figures 15 pixels. Before: `levels/2-shake-test/pictures/r1-check2/at=result.jpg`; after: `levels/2-shake-test/pictures/r1-check3/at=result.jpg`.
- **S4, partly done.** "Run the long launch shake" and "Change the braces and test again" wrap onto more lines and show every word. The weighing dial and its two labels were not moved: "Weight" is still cut by the band and "Too heavy to reach space" still stands near the people.
- **S5, done.** The dust from the gantries fades out within two seconds of the shake ending and is then gone (`levels/2-shake-test/scene.js`).
- **S6, not done,** because it follows S1.

### 4. The opening

- **O1, done.** Captain Imani, Zara and Tomas stand apart, each whole, about 230 to 245 pixels tall, with arms and legs that can be counted (`levels/0-opening/pictures/r1-check/`; before: `levels/0-opening/pictures/r1-before-at/`).
- **O2, already met.** The plunger stands on a yellow plate with the turning outline while it can be pressed.
- **O3, done.** The launcher is nearer: the model is about 124 pixels tall on it, and after the gust it lands in view on its side (`levels/0-opening/pictures/r1-o1-try3/`).
- **O4, left.** Kestrel stands in the hall's great door, not on the pad.
- **O5, written** in `../QUESTIONS.md` for the world module's builder (question 1).

### 5. Things to click that are not yellow

- **Navigation Malfunction, done.** The three switches stand on yellow plates while they can be flipped (`levels/3-navigation-malfunction/pictures/r1-check/at=choose.jpg`); the instruments, the tape and the two cards have a yellow rim or edge while they can be pressed, and "Fly" has the plain yellow fill (`levels/3-navigation-malfunction/pictures/r1-item5-6/`).
- **Abort Drill, done.** The three trouble lamps have a yellow rim while they can be pressed (`game/pictures/r1-whole-5/L4/12-wiring-start.jpg`) and none while they cannot.
- **The opening:** see O2.

### 6. Navigation Malfunction: Zara's face

- **Done** through B1. The wind map and route plan cards keep one place in every state (`levels/3-navigation-malfunction/pictures/r1-item5-6/`).

### 7. T-Minus 60: the room

- **C1 and C7, not done** (question 3).
- **C2, done.** Tick's words stand in a speech bubble at Tick's paper and go when the child begins to look at the evidence (`levels/5-t-minus-60/pictures/r1-check2/at=held.jpg`; before: `levels/5-t-minus-60/pictures/r1-before-room/`).
- **C3, not done.** The rings were left as they are.
- **C4, done.** Every card on the Evidence Wall shows all its lines (`levels/5-t-minus-60/pictures/r1-check/at=poll.jpg`), and Captain Imani's bubble keeps 16 pixels clear of the edge.
- **C5, done in code, not seen.** The words on the balloon reading's paper are plain dark words.
- **C6, done.** "Structure" and "Weather" stand clear (`levels/5-t-minus-60/pictures/r1-check2/at=held.jpg`).
- **C8, done** with the writer's three sentences (P4-7).

### 8. Abort Drill

- **A1, not done.** The capsule, the dummies and the person beside it were not restaged; this is the largest piece of work left.
- **A2, done.** Tick's bubble stands above the band with all its words (`levels/4-abort-drill/pictures/r1-check/at=board.jpg`).
- **A3, done.** At the last result the two counts are shown only in the strip, the band keeps Florence's last sentence and the picture keeps its size (`levels/4-abort-drill/pictures/r1-check/at=result.jpg`). That sentence still runs to four lines.
- **A4, done** with the writer's sentences for a drill on the pad, after lift-off and the escape (P4-3).
- **A5, done** with the writer's words: each chip says "N of 6 drills ended safely" and "N of 6 flights went on" (P4-4). The level's `play.mjs` now checks those words.
- **A6, not checked.**

### 9. Engine Fire

- **E1, not done.** The flame is as before.
- **E2, done.** "Full", "Low" and "Stop" are always whole (`levels/1-engine-fire/pictures/r1-check/at=warning-a.jpg`).
- **E3, partly done.** Florence now says what is happening while Gus is out at the stand (P4-1), but Gus at the stand was not made larger.
- **E4, done in code, not seen.** A click on the heat picture opens it large, 300 by 225 pixels, with its sentence under it.
- **E5, done in code, not seen.** The plugs' panel closes when the child clicks anything else, and a ring already looked at in this warning becomes a thin ring.
- **E6, done in code, not seen.** "Fire both tests again" is a small button at the left of the band's buttons.
- **E7, not done.**

### 10. Florence's band

- **Done** with the writer's sentences P4-1 to P4-8 in Engine Fire, Navigation Malfunction, Abort Drill, T-Minus 60 and the closing.

### 11. The closing

- **K1 to K4, not done.** Only the words of item 10 were added.

### The whole play after the work

The joined game was played whole at 1280 by 720 with `game/play.mjs`, in the cloud copy, in three parts because the cloud machine is shared and slow: the opening in `game/pictures/r1-whole/` (no problems in the opening), Engine Fire to Abort Drill in `game/pictures/r1-whole-5/` (`--from 1`) and T-Minus 60 and the closing in `game/pictures/r1-whole-6/` (`--from 5`, which ended with "no problems" and no page errors). Each part carried the device's memory from the part before it. Every level went back to the base map with its mark.

Three waits in the levels' own play scripts were too short for a slow machine and stopped the earlier tries (`r1-whole-2` to `r1-whole-4`, and the T-Minus 60 part of `r1-whole-5`). They were repaired without weakening any check:

- `levels/1-engine-fire/play.mjs`, the second warning: the engine cuts out about three and a half burn seconds after the warning, and on this machine taking the picture took longer than that. The script now presses the level's own Pause button at once, takes the picture, and then moves the lever, which lets the burn go on (the level's own rule).
- `levels/1-engine-fire/play.mjs`, the end of the clean burn: it now waits while the burn clock is still moving and fails only if the clock stands still for a whole minute, instead of a fixed minute in all.
- `levels/5-t-minus-60/play.mjs`, the held count, the balloon, the last count, the lift-off views, Zara's call and the result: they now wait while the level is still moving (its step, clock, view, time of day or phase) and fail only if nothing changes for 90 seconds.

Seen in the whole play and left for the director: in the closing, the picture `game/pictures/r1-whole-6/L6/16-mars.jpg` still has the trail sentence in the band when Mars comes into view (the Mars sentence follows a moment later); the beach view of the lift-off (`game/pictures/r1-whole-6/L5/42-liftoff-beach.jpg`) has a white glow of steam beside the pad; and the decision desk shows "Go" in yellow during the lift-off.

One contact sheet of the main pictures of this round is `game/pictures/r1-contact-sheet.jpg`. The whole play's own sheets are `game/pictures/r1-whole/sheet.jpg`, `game/pictures/r1-whole-5/sheet.jpg` and `game/pictures/r1-whole-6/sheet.jpg`.

Not tried in this round: the routes for going back, careless play, the questions and the closings (`--back`, `--careless`, `--questions`, `--closings`), pictures at 1366 by 768, and a play on the MacBook.

## Round 2 carried out

The builder of round 2 carried out "Round 2" of `PROUD-PLAN.md` in the cloud copy on 17 December 2026, in the plan's order. Every path below starts at `docs/redesign/concepts/rocket-base/`. Several tuning tries were made with check-only scripts kept outside the repository; the pictures they made are in the folders named here. The points that need a decision of direction are at the end of `../QUESTIONS.md` under "Proud test, round 2". No words for children were written or changed, except the writer's one sentence (item 8). Every camera value in the plan had been worked out without a picture, so each was pictured first and changed only within its tuning range.

### 1. T-Minus 60: the lift-off

- **1a, done.** The trail's curve leans out over the sea (`Math.pow(t, 2.2) * 460`) in `base/base.js` and in `trailPoint` in `levels/5-t-minus-60/scene.js`, and the closing's checking points `trailTop` and `trailMid` are moved to match. The new curve shows in the beach view, the closing's look upward and the map after T-Minus 60 (below).
- **1b, done as written; the flame is not met.** The climb is `rise(48 * q * q)`, the flame has a third, outer orange cone, and the steam in this view is `padSteam(2, 0.8)`. Two seconds into the view Kestrel has risen about 40 pixels from where it stood (`levels/5-t-minus-60/pictures/look-20261217-003554/room-h0.jpg` standing, `look-20261217-003332/room.jpg` risen), its tip is inside the window and below the clock and its coloured band shows. No flame can be seen: what lies under Kestrel above the consoles is a pale grey column that does not read as fire, also with the least steam and the largest pad the range allows (`look-.../room-s1.jpg`, `steam 1, 0.6`, `liftpadk 0.27`, which also put the tip over the window's frame). This machine draws no glow, which may be part of the cause. Imani is seen from behind, so her lit face is not seen. The plan's values (steam 2, 0.8; `liftpadk` 0.255) are kept.
- **1c, done.** From Imani's "Go" through the last count, the lift-off, "in space" and the result, the kept decision has a white face, a teal edge and a teal tick, and the other two stay grey (`levels/5-t-minus-60/pictures/look-20261217-003332/room.jpg`). The step "go" just before the last count, in which nothing can be pressed either, is included.
- **1d, not done (question 1).** With the plan's camera (`look-20261217-004014/lawn.jpg`) and the furthest, narrowest camera in the range (`look-20261217-004222/lawn2.jpg`), Kestrel fills the picture from top to bottom, its tip is behind the clock and most of the picture is white steam. The crowd's view, the five people's places and its climb are therefore as round 1 left them (`look-20261217-005000/lawn-r1view.jpg`).
- **1e, done within the range; two conditions are close.** `BEACHV` is `[30, 36, 2.2, 22, 90, 0.46, 0]` (z, bearing and shift at the ends of their ranges), Kestrel flies along the trail from 0.2 to 1 of its length, and its flame is drawn 2.2 times as large in this view (`look-20261217-004616/beach2.jpg`; the plan's own values: `look-20261217-004426/beach.jpg`). The horizon is level in the lower quarter, the pad and tower stand upright in the left third, the tracking dish shows, Kestrel with its flame is about 150 pixels long at the head of the trail, and the trail passes just under the clock. The trail crosses about 46 per cent of the picture's width, not quite half, and the hall's white wall at the far left edge is bright. A narrower lens (86) made the trail touch the clock (`look-20261217-004802/beach3.jpg`).
- **1f.** The three `?at=` pictures are named above; pictures 40, 41 and 42 of the level are in the whole play below.

### 2. Engine Fire

- **2a, done; the length is short of the plan's figure.** The engine's own flame is half as wide again, and a tongue of three cones (orange, pale blue, white, additive) comes out of the chute's mouth along the flame's way over the sea, its length `0.25 + 0.75 * full` of 9, 7 and 4.5 units, flickering with the engine, only blue and white at Low, gone at Stop. The puffs at full power start beyond its tip. Tuned to 4.5 units above the chute and starting at the mouth (`TONGUE`), the tongue is seen above the gauges, about 100 pixels long and 60 thick, white at its heart with yellow edges, and partly behind the window's bar at its root (`levels/1-engine-fire/pictures/r2-flame-2/1-full.jpg`; the other heights: `r2-flame-1`, `r2-flame-3`; Low and Stop: `r2-flame-2/2-low.jpg`, `3-stop.jpg`). The plan asked for 120 pixels; the tongue points partly away from the camera, so the tuning allowed cannot lengthen it. The steam behind it is as white as its heart on this machine. `base/model-check.mjs` passes (35 of 35).
- **2b, partly done (question 4).** Gus is 1.6 times as large at the stand and his lamp is lit for the spanner too. At the place kept, x -4.5, his head and face are clear in one pane but the gauges hide him below the shoulders and hide his lamp (`levels/1-engine-fire/pictures/r2-gus-3/1-gus-at-stand.jpg`).
- **2c, done for the faces; the bubble is not (question 3).** Gus stands at x 2.45 and his whole head is inside the picture; Captain Imani stands at x -2.95, turned (1.3 radians) so that both eyes are seen as she looks towards the gauges; her head touches the left edge (`r2-flame-2/1-full.jpg`). Gus's bubble still lies over his face (`r2-gus-1/1-gus-at-stand.jpg`).

### 3. Abort Drill

- **Done for Flump; Tomas's eyes are not seen (question 2).** Flump sits inside the hatch at scale 0.8 and height -0.6 (tuned from the plan's -1.0, at which his head was about 95 pixels below the top of the opening), his head, shoulders and both mittens inside the dark opening and his face about 90 pixels wide. Tomas stands whole beside the open hatch door at the plan's place, about 270 pixels tall, facing the child, turned 0.5 of a radian towards the hatch and looking at it, so his head is turned away and his eyes are not seen (`levels/4-abort-drill/pictures/look-20261217-012313/board-f3.jpg`; Flump too high: `look-20261217-012220/board-f2.jpg`; the plan's height: `look-20261217-012058/board.jpg`).

### 4. The closing

- **4a, done.** Wen looks at the sky above the child, faces the camera and stands 50 pixels further left; both eyes and the mouth are seen under "Weather forecaster" and the whole head is inside the picture (`levels/6-closing/pictures/r2-check/1-jobs.jpg`).
- **4b, done.** Zara's two radio bubbles have a tail on their right side pointing at the capsule's round picture (`r2-check/2-radio.jpg`, `3-red-light.jpg`).
- **4c, pictured; not met.** At the start of the look upward the trail rises from behind the tower and arches to the right for about 300 pixels, under half the width (`r2-check/4-mars.jpg`). Nothing else is to be changed for it.
- **4d, already true in the code.** The trail sentence is put in the band when the camera begins to look up the trail, and the Mars sentence in the same line of code as the red point appears. The picture named "16-mars" by the play is taken 1.2 seconds into the step, before Mars is shown, and the band rightly holds the trail sentence then. Nothing was changed.
- **4e, done.** Taken again at twice the wait, the picture half-way up the lift was still an empty pale sky (`r2-check/5-up-3_6s.jpg`; at twice the wait, `6-rising-twice-wait.jpg`, the sky has already turned to the dark starry sky with nothing in it). The lift's camera moves by the clock and not by the frame, so this is the same on any machine, and the next view now starts half a second earlier, as the plan says. In the whole play afterwards, `game/pictures/r2-whole/L6/17-rising.jpg`, taken at the play's own moment (3.6 seconds into the step), is still the empty pale sky, because that moment is half-way up the lift and not in its last half second. Removing it would need a change to the lift itself, which the plan does not give.

### 5. The base map

- **Done; the new view is kept.** `MAPCAM` is `{ eye: [-4, 36, 84], at: [-4, 10, 0], fov: 36 }`. Each plate stands at the plan's distance from the top of its board, and a thin dark line joins those more than 30 pixels away (`game/game.css`, `.plate.rbl`); the opening's old shift of 80 pixels to the left is replaced by its new distance. After Engine Fire the glide goes to the flagpoles and the second flag appears when the camera arrives (`game/pictures/r2-map-2/01-map=1_glide=1_holdglide.jpg`). The map after the opening, after Engine Fire, after both middle tests and at the end is in `game/pictures/r2-map-1/` (sheet `sheet.jpg`): the sea's horizon and sky show at the top, the hall stands almost upright at the left, the pad and tower, Launch Control, the Sim Dome and the lawn with its flags can each be pointed to, no two plates touch and none is under the buttons. The lines are short, because most plates lie close over their boards, and the opening's wide plate covers its own board. The six people are still too small to be counted. The glide after T-Minus 60 shows the empty pad and the new trail at the top (`r2-map-2/02-map=5_glide=5_holdglide.jpg`). The files as they were are kept outside the repository and were not needed.

### 6. Shake Test

- **Done.** Two flat blue-grey walls stand just inside the hall's west and north walls, so no sky or grass shows at the sides; they are lit dimly and look dark grey (`levels/2-shake-test/pictures/r2-check/explore.jpg`). The parts' own shapes are enlarged by the plan's figures (bolt ring unchanged; the rings keep their size and places); with the rings hidden for checking, the dish, camera pod, hatch and solar panel are plainly larger than before (`r2-check/explore-hidden.jpg` against `explore-noscale-hidden.jpg`; `?noscale` is for checking only). The fin, the bracket and the bundle stand behind the control desk in this picture. The drooping dish after a strength 2 side-to-side shake was not pictured separately. "Weight" is whole above the band. `base/model-check.mjs` passes.

### 7. T-Minus 60: the ring round the window

- **Done.** The window's ring is a frame with rounded corners, 486 by 132 pixels at (352, 110), below the clock and clear of the Evidence Wall and the wind panel (`levels/5-t-minus-60/pictures/r2-check/look.jpg`).

### 8. The writer's sentence and the scripts

- **Done.** R2-1 from `../WORDS-WRITTEN.md` is the string `best` in `levels/4-abort-drill/level.js`, word for word. No step, button or count changed, so no play script needed a change.

### The whole play after the work

The joined game was played whole at 1280 by 720 with `game/play.mjs --run=r2-whole`, in the cloud copy, in one run this time (63 minutes), and ended with "no problems" and no page errors; every level went back to the base map with its mark and the closing ended on the world map with Rocket Base done. The pictures are in `game/pictures/r2-whole/` and its contact sheet is `game/pictures/r2-whole/sheet.jpg` (279 pictures). One picture from each level shows that the new trail changed nothing else. A smaller contact sheet of this round's proof pictures is `game/pictures/r2-contact-sheet.jpg`.

Seen in the whole play: from the last count to the result only "Run launch morning again", "Next" and "Finish" are yellow on T-Minus 60's desk and band (`L5/39-last-ten.jpg` to `44-result.jpg`); the window's new frame stays below the clock and above "Crew and navigation" (`L5/15-look.jpg`, `23-pin-balloon.jpg`); on the map after T-Minus 60 the closing's plate lies over part of the lawn clock's words "Lift-off 06:24" (`018-game-map-before-6.jpg`); the picture "29-fix-b-gus-at-the-stand" of Engine Fire is taken after Gus is back on this slow machine.

Not tried in this round: the routes for going back, careless play, the questions and the closings (`--back`, `--careless`, `--questions`, `--closings`), pictures at 1366 by 768, and a play by a person for movement, sound and the toys. The work was not committed or pushed by the builder; that is left to the main session.

## Round 3 carried out

Round 3 covered one part only: the lift-off in T-Minus 60, the closing's look upward and the closing's plate on the last map ("Round 3", parts 2 to 4, of `PROUD-PLAN.md`). The design agent had proved every value in pictures behind address switches; the builder made those values the default and left the switches in for checking. No design decision was made and no words were written or changed. `base/` was not changed.

### 2a. The flame

- **Done.** The three plain-coloured cones are now the only flame (`levels/5-t-minus-60/scene.js`); `?flame3=0` gives the old flame back for checking.

### 2b. The room view

- **Done.** Kestrel rises 60 units and its flame is 1.7 times as large (`levels/5-t-minus-60/level.js`). In `levels/5-t-minus-60/pictures/look-20261217-090121/r3b-room.jpg` the orange and yellow flame under Kestrel is about 50 pixels long above the consoles, and Kestrel's tip is below the clock, as in the design agent's proof.

### 2c. The crowd's view

- **Done.** All the plan's values are the default: the camera, the five people's places, turns, poses and the point they look at, the warm light of strength 14, the climb from 4 to 34 units, the flame 1.3 times as large, the steam, the white column, and no leaning trail. In `look-20261217-090218/r3b-lawn.jpg` and `look-20261217-090314/r3b-lawn-09.jpg` Kestrel is whole, left of the clock, with the tower on its left; the flame is orange and yellow; four people stand in the lower right and none in front of Kestrel; two faces are seen from the side; the sea and the pink dawn show. The white column under the flame is fainter in the cloud pictures than in the design agent's proof. At 1366 by 768: `look-20261217-090620/r3b-lawn-1366.jpg`.

### 2d. The third view

- **Done.** It is now from the crowd's place, looking up (`BEACHV`), with the five people in the picture and Kestrel climbing straight from 34 to 78 units with a lean of 3 units to the east, its flame 1.3 times as large and the white column under it. The warm light on the crowd is now lit in this view too (in the design agent's proof it was lit only in the crowd's view). `?beachfolk=0` hides the people and the light, and `?beacht` brings back the old flight along the trail. In `look-20261217-090410/r3b-up-03.jpg` and `look-20261217-090515/r3b-up-085.jpg` Kestrel is higher in the second picture and is leaving the top of the picture left of the clock, with the flame and the white column in both.

### 2e. The closing's look upward

- **Done.** The closing's own steep trail (220, 900, 40, 1.6) is the default and the base's leaning trail is hidden in the closing (`?uptrail=0` gives the old arch); the look upward ends at -26, 50 and 3.5 (`levels/6-closing/scene.js`). In `levels/6-closing/pictures/look-20261217-090925/r3b-upq-05.jpg` the white trail runs up the picture beside the tower, and in `look-20261217-090957/r3b-upq-1.jpg` it ends high in the sky; neither sky is empty. The trail's top bends over a little like a hook, as in the proof. In these cloud pictures the sky is a deeper blue and has no glow round the tower, whereas the design agent's proof pictures, taken from the same address an hour earlier, have a lighter sky with a glow; the values are the same, so this looks like a difference in how the cloud machine drew the glow on that run.
- **Done.** In `levels/6-closing/play.mjs` the picture "rising" is taken 1.5 seconds after "mars". The joined game's `game/play.mjs`, which has the same line for the closing, was given the same change so that its contact sheet shows the same moment. In both plays the "rising" picture shows the end of the look upward with the trail, with the fade just beginning to pale it.

### 2f. The last map

- **Done.** The closing's plate offset is `[6, -46]` (`game/game.js`). In `game/pictures/r3b-map/01-map=6.jpg` the words "Lift-off 06:24" on the lawn clock are clear of every plate, and `shot.mjs` found no plates touching.

### Part 4. The other checks

- T-Minus 60's own sample path (`play.mjs --short`, `levels/5-t-minus-60/pictures/play-sample-1280x720-20261217-091234/`) ran to the end with no page error; pictures 43, 44 and 45 show the three views (the numbers moved from 40 to 42 because of earlier pictures in the path). The lift-off is still three views of 4 seconds each in the code. The level's own count of the longest time with nothing to press read 52.9 seconds; it is measured by the wall clock, and on the cloud machine the 12 seconds of lift-off take much longer to draw.
- "Run launch morning again" after a lift-off: the page was opened at `?at=liftoff`, played through the lift-off, and the button pressed. Kestrel stands upright on the pad in the window with no white column and no flame (`levels/5-t-minus-60/pictures/again-check-r3/2-after-again.jpg`). T-Minus 60's own `play.mjs --again` did not reach this point: it stopped long before the launch, at the step "know", because after looking at the balloon and the window the page asked for a look at Tick's checklist, which that path does not do (`pictures/play-again-1280x720-20261217-092847/`). That is a matter of the play script's path and was not changed in this round.
- The closing's own `play.mjs --short` ran to the end with no errors (`levels/6-closing/pictures/play-sample-1280x720-20261217-095707/sheet.jpg`); the terrace pictures show the white trail beside the tower and no arch.
- The whole joined game was played once at 1280 by 720 (`game/play.mjs --run=r3-whole`, 66.5 minutes) and ended with "no problems" and no page errors. Pictures L5/40 to 42 show the three lift-off views, L6/15 to 17 show the red light, the start of the look upward and the trail high in the sky, and the last map shows the closing's plate clear of the lawn clock's words. The contact sheet is `game/pictures/r3-whole/sheet.jpg`.

## Round 4: small faults

Round 4 closed the small faults listed for Rocket Base in `docs/redesign/FUTURE-UPDATES.md` (21 December 2026), from decisions the main session made. No words were written or changed, and `base/` was not changed. The proof pictures, at 1280 by 720 and at 1366 by 768, are in `game/pictures/r4-proof/` with a contact sheet, `sheet.jpg`.

1. **T-Minus 60, the opened balloon reading.** It now opens below the window's ring, between the Evidence Wall and Tick's ring (`levels/5-t-minus-60/level.js`, `placeAll`), so it covers no ring. That is the only place free of rings, and it is 28 pixels shorter than the reading, so the reading's lower edge lies over the top 20 pixels of the Go, Wait and No-Go buttons. Those buttons cannot be pressed while the child is still looking, but they can be pressed after "Here is what we know", and a press on that strip closes the reading first. Tick's checklist, which opens in the old place, still covers the window's ring; it is too tall for the free place and was left as it was.
2. **The opening, the ring round Kestrel.** The ring now waits until the level's title has faded, as the bubbles of Navigation Malfunction and Abort Drill already do, and Imani's bubble moves sideways to her side of the ring when the two would meet (`levels/0-opening/level.js`). While the title shows, the bubble stands above Imani as before, and it moves to the right when the ring appears.
3. **The closing, Florence's sentence about the white trail.** The level has no sentence for the world of twelve games, so the band is cleared when the look upward ends (`levels/6-closing/level.js`). The sentence about Mars comes with the night sky, as before. A sentence for the world view is listed under "Words needed" in the builder's report.
4. **The closing's trail and the "rising" picture.** Above a quarter of its height the trail's lean grows no more, so its top no longer bends over like a hook (`levels/6-closing/scene.js`; `?upt0=1` gives the round 3 trail back). Both play scripts now take "rising" 4 seconds after the look upward's step began, by the page's own clock, before the fade at about 5.1 seconds. On this cloud machine one picture takes several seconds, so the "mars" picture already shows the look upward and "rising" still falls in the fade; on a faster machine "rising" lands before the fade.
5. **The look upward at 1366 by 768.** Pictures of the same moment at both sizes (`?at=liftoff-beach&freezeq=0.85`) are the same: Kestrel leans to the left in both and leaves the top of the picture left of the clock, well clear of the map button. The size of the picture is not the cause; the final check's picture was taken later in the climb on the slow machine. Nothing was changed. The design agent's own proof picture (`look-20261217-084805/r3-sky-f.jpg`) is not in this copy, so it could not be compared.
6. **Gus and Tomas.** Gus's bubble now stands beside his head, on its left, when there is no room for it above his hair (`levels/1-engine-fire/level.js`, `placePin`), so it no longer lies over his face; at 1366 by 768 there is room above and it stays there. Tomas still stands turned towards the hatch in Abort Drill but now looks at the child, so his eyes are seen (`levels/4-abort-drill/scene.js`; `?tomasLook=hatch` gives the old look). Gus at the stand is still hidden below the shoulders by the gauges: two other places at the stand were tried and put him behind the engine, so showing him needs a new camera or moving the gauges, and it was left.
7. **The two play scripts.** The careless route of `game/play.mjs` reads Florence's sentence at once after the click on a signboard that is not open, before the picture, and accepts "comes first" and "come first". The `--again` path of `levels/5-t-minus-60/play.mjs` now reaches "know" by the window's ring, and its waits after the count (the fail-safe, the No-Go and the next morning) wait while the level is still moving, as its other waits after the count already did.

Plays: T-Minus 60 `--again --short` passed with no errors on its fourth run (the first three stopped on waits of a slow machine: after the fix, a page that did not load in 30 seconds, and the fail-safe; the last led to item 7's change of waits). T-Minus 60's sample path, the closing's sample path (twice), Engine Fire's sample path and Abort Drill's sample path passed with no errors. Engine Fire `--again --short` stopped twice on waits of the slow machine, at the second cut-out and at step 8, after showing Gus's bubble beside his head. The opening's own play passed the whole sample path, but its second visit (`--early`, the sign pressed at once) stopped twice with "no Skip the ride", because the shared world module's arrival (21 December 2026) now keeps the sign hidden until the ticks have finished; that is not a change of this round. The whole game was played once (`--run=r4-whole`, 79.2 minutes, 277 pictures) and ended with "no problems" and no page errors; its contact sheet is `game/pictures/r4-whole/sheet.jpg`. The careless route needs the record the whole play leaves after level 2 (`pictures/state-after-2.json`, which was not in this copy), so it was run after the whole play (`--run=r4-careless --from 7 --careless`): it passed with no problems and read "The shake test and the navigation test both come first." Its picture of that moment shows the map's sentence again, because the picture is taken after the sentence's 3.5 seconds.


---

## Part 2 stage 1 carried out (27 December 2026, cloud copy)

An Opus builder carried out stage 1 of `PART-2-PLAN.md` ("rewards and ending"), all three builders' parts in the plan's order, with no design decisions and no words of its own. The playground, the three choices on a finished game, the live drill, the hatch warning and the new third question are not built.

**What the game has now.** An offer of Game 0 before a first title; the mission briefing card on the launch lawn; "Go on" at the end of T-Minus 60, where the mission is complete; the ending in the brief's order (the radio call and the Mission Debrief, the three questions, the reveal over the sunrise base map, the farewell, the world map); the postcard in the colour of the child's own rocket, the badge "Mission Safety Lead" with its career sentence, and at 75 or more of the 100 the Discovery Stamp and the fact on the back of the postcard; "My discoveries" and "Start a new game" on the base map through the shared code; a later attempt that begins on the launch lawn without the title and the ride and keeps everything that was earned; and a read-aloud button on Florence's band, the briefing card, the questions and the fact, where the device has a voice. The old fact card, the three job cards and the line "Chapter 3 is coming." are gone.

**Where things are.** `rewards-data.js` holds the words and the picture addresses; `rewards/` holds the pictures and `rewards/make.mjs`, which takes them again. In `game.js`, `runEnding()` runs the shared `closing()`, `begin()` decides what opens, `bareMap()` is the picture behind the reveal and the offer, and `quiet()` puts the signboards and small buttons away behind "My discoveries" and the replay question. The closing plays one piece with `?seg=debrief`, `?seg=debrief&at=q1` or `?seg=farewell` and tells the page `debriefed` and `asked`. The opening begins on the lawn with `?begin=lawn`. The colour of the last launch is kept as `rocketbase.postcard.v1`.

**The ledger.** Two changed triggers, both in Shake Test: `shake.compare` is given when Priya has measured a second, different part, and `shake.improve` no longer has its last route. The whole play earned all fifteen, 100 in all.

**Small choices the plan does not name.**
- T-Minus 60's last button says "Go on" (the writer's E-after-questions) in an attempt whose ending has not been seen, because "The base map" would not be true; afterwards it says "The base map" again.
- If the child leaves T-Minus 60 by the round map button after its end and before "Go on", the ending begins at once. A child who launched Kestrel before this work gets the ending when the game is opened.
- An attempt after the first in which nothing has been played yet comes back on the lawn.
- While the briefing card shows, Captain Imani stands further to the right and Tomas behind the card, so that no face is cut by it.
- In the postcard the camera is turned 17 degrees and not 33, because the card is narrower than the level's picture; the crowd stands closer together and the floodlights are at 0.12, because at the plan's strength they made the hall white. The cover looks higher than the map's camera so that the whole of Kestrel fits. In the fact picture the landing pad stands on a concrete drum at the shore, so that the grass does not hide it.

**The scripts.** `play.mjs` plays the new order (`--from 6` plays the ending alone; `--careless`, `--questions` and `--closings` each end with a whole ending), and writes the ids the levels earned to `pictures/earned.json`. `part2-check.mjs` proves checks 1, 2, 4, 5, 7, 9 and 10 of the plan. The closing's `play.mjs` has `--seg=debrief` and `--seg=farewell`, the opening's has `--replay`, and Shake Test's fails when `shake.compare` is not earned. The other levels' scripts already print the stored ledger with its ids at their end and were not changed.

**What was played**, in the cloud copy. The whole game at 1280 by 720 (`pictures/p2s1-whole`, 83.9 minutes) had no problems and 0 page errors, and earned all fifteen discoveries. The ending alone at 1366 by 768 (`p2s1-ending-1366b`), the careless route (`p2s1-careless`) and the ending without discoveries followed by "My discoveries" and a new game (`p2s1-closings`) had no problems. `part2-check.mjs` passed all 82 checks at the two sizes. The closing's own plays (sample, `--again`, both pieces), the opening's `--replay`, Shake Test's sample path, `base/discoveries-check.mjs`, `base/model-check.mjs` and `explorer/done-agree.mjs` passed. The contact sheet of the changed parts is `pictures/part2-stage1/sheet.jpg`. After the whole play one line was changed: the buttons in Florence's band during the reveal now have the turning outline, which the later runs show.

**Not proved or still open.**
- The careless route did not play the five levels again: its ledger was set by hand to the first finding of each level, 25 in all, and its ending was then played whole.
- `--questions` and the whole play at 1366 by 768 were not run. The picture T4 at 1366 by 768 was not looked at by itself, only in the check's replay.
- A child who had finished the whole game before this work sees the base map, as the plan says, with the postcard and badge under "My discoveries", but no stamp even with 75 or more, until the mission is played again. Operation Surprise gives such a child the reveal by itself.
- The speaker buttons on the people's bubbles, on the level sheets and on the Evidence Wall are stage 3 in the plan and are not there yet.
- The shared question of "Start a new game" speaks of "the things you have created", which exist only from stage 2.
- Sound, the voice, smooth movement and glow need a person on a classroom laptop.

## Part 2 stage 2 carried out (28 December 2026, cloud copy)

Stage 2 of `PART-2-PLAN.md`: the creative play "Flight Playground" and its joining to the ending, the base map, the three choices and the Explorer Passport. Stage 3 (the live drill of Abort Drill) is not done.

### What was built

- **The playground** is the new folder `../levels/7-rocket-playground/`. `flight.js` is the flight without any drawing (`flight-check.mjs` proves its numbers), `craft.js` is the foam rocket and its trails, `scene.js` is the beach, the workshop and the people, `level.js` joins them to the shared frame, and `words.js` holds the writer's sentences. `play.mjs` plays it with the real mouse and also proves that each sentence is the writer's.
- **The workshop** has three noses, three kinds of fins, the body's six colours, five colours for the nose and fins, the four patches and three trails. The first rocket wears the colour and the patch of the child's own Kestrel.
- **The playground view** has the stand, the landing pad with its four places (three discs show the free ones), "Launch", the stick, and "Back to the stand". The rocket can stand, stand on the pad, flop on the sand or splash in the sea.
- **The game** (`game.js`): after T-Minus 60 the ending begins with the playground and then goes on to the debrief as before. A finished game opens with the three choices over the base map, with a small button to the map. The map's corner has a "Flight Playground" button once the mission has been finished. `?open=create` and `?open=replay` are the Passport's two ways in. The replay question now speaks of the things the child has created.
- `rewards/invite.jpg` is the invitation's picture. It is made from the playground itself (`rewards/make.mjs invite.jpg`).
- `rock` was taken out of `CREATIVE_WAITS` in `../../explorer/catalogue.js`. No other shared file was changed.

### What was chosen where the plan left it open

- The playground's camera is moved a little upward, so that the whole flight is in the picture. The greatest height of 13 is measured at the rocket's nose; measured at its tail, the rocket left the top of the picture.
- With the plan's numbers alone the rocket could drift past the ends of the beach. The stick's push therefore fades near each end, and the air grows thicker there and at the top.
- Booster's deck chair stands on a small plank deck, because the ground at the right falls below the picture, and it stands nearer to the eye than planned so that it does not hide the far place of the landing pad.
- The discs that show where the pad can go stand upright, because the eye is almost level with the sand.
- "Move the landing pad" is hidden while the rocket is in the air. If the pad is moved from under a standing rocket, the rocket settles where it is.
- The stand counts as a landing place, so "Launch" shows again there. A rocket that lands on the raft outside the ring simply stands.
- "To the playground" has the turning outline in the workshop throughout the first visit to it. The leave button never has it.
- What Florence says about a landing goes when the rocket leaves that place, so that "Your rocket is floating" never stands beside a flying rocket.
- When a child chose to begin again but has played nothing yet, a finished game still offers the three choices, and "Go to the map" begins on the launch lawn.

### What could not be done or judged

- The launch tower is not small in the playground's view, as the plan asks. It stands where the base has it, and its top leaves the picture.
- Sound, the feel of the stick and the smoothness of the flight cannot be judged in this container, where the pages draw only a few pictures a second.

### The checks and pictures

- `../levels/7-rocket-playground/play.mjs` was run at 1280 by 720 and at 1366 by 768, `part2-check.mjs` has the new checks 3, 6 and 8 at both sizes, and `play.mjs --from 6` plays the ending with the playground first. In `play.mjs` a finished game's three choices are now answered with "Go to the map", and `--port` sets the first port.
- `pictures/part2-stage2/sheet.jpg` is the contact sheet of 28 pictures. The pictures come from `pictures/p2s2-ending/`, `pictures/part2-stage2/play-1280-a/` and `pictures/part2-stage2/play-1366-a/`.

## Part 2 stage 2 review carried out (29 December 2026, cloud copy)

The ten items of "Part 2 stage 2: Flight Playground" at the end of `PROUD-PLAN.md`. The files are in `../levels/7-rocket-playground/`.

1. **A dark edge round the rocket: done.** The body has the scales the plan gives. For the bands, noses and fins the edge is made to stand exactly 0.05 units outside the part, because a scale of 1.1 leaves a thin fin or the small ball almost without an edge. The workshop has no edge.
2. **Where the rocket will come down: done differently.** The mark is flat, as planned, but it is drawn without the depth test, because the slope of the sand and the flowers in front hid it. It can be seen over the lower sand and the sea. Over the grass and the top of the sand it cannot be seen, because the eye is level with the ground there. Even over the lower sand it is only a thin, faint band, at the most about 30 pixels wide and 4 high at 1366 by 768 in the picture taken, so the next reviewer should look at it first. The pad's ring glows before a landing.
3. **The stick shows its move, and the old instruction goes: done.**
4. **The trail stays in the sky: done.** The marks are left only in the playground's flights, so that the trail shown in the workshop leaves none. Moving the landing pad from under a rocket also keeps the marks now. While the child does not push the stick, no mark is left, so a drawing has gaps.
5. **A bumped balloon takes the rocket's colour: done.** "Start again" makes the balloons pale again.
6. **The pad's flag wears the trim colour: done.**
7. **The yellow discs carry the landing pad and move: done.** The area that can be clicked stays still.
8. **Gus and Priya answer a flop and a splash: done.** After a flop they begin 0.64 seconds after the landing, just after the "flumpf".
9. **Florence tells about the sky once: done,** with the writer's sentence. If the very first landing of a visit is on the stand, she says her sentence about a gentle landing first, and this one comes the next time.
10. **Pictures and checks: done.** The pictures are in `pictures/part2-stage2-r1/` (the name the task gave, in place of `part2-stage2-round1`), and `sheet.jpg` there shows each item. `play.mjs` has a new part, `review`, and passed whole at 1366 by 768 (`play-1366-a`) and at 1280 by 720 (`play-1280-a`) with no page errors. The mark of item 2 was changed while `play-1366-a` ran, so `play-1366-b` plays the `review` part again with the final files. The numbers of `flight-check.mjs` are unchanged, because `flight.js` was not changed.

Movement, sound and the feel of the stick were not judged, because the pages draw only a few pictures a second in this container. `part2-check.mjs` and the ending in `play.mjs` of the game were not run again.

## Part 2 stage 3 carried out (29 December 2026, cloud copy)

Stage 3 of `PART-2-PLAN.md`: items F, G and H. Every sentence is the writer's, from "Stage 3 additions" in `PART-2-WORDS-WRITTEN.md`.

### What was built

- **F. The live drill of Abort Drill** (`../levels/4-abort-drill/`). After the board has been kept, three alarms come by themselves, each with less time than the one before. The child clicks a lit lamp to read the trouble and a post to answer; when the count runs out, the board answers with the plug the child wired. The results stand under the sockets, the new one beside the earlier one, and any alarm can be run again. "Pause" is there throughout. The discovery `abort.timing` is now earned here, and the record keeps `abort.live`.
- **G. The hatch warning of T-Minus 60** (`../levels/5-t-minus-60/`, `../base/hatch-model.js`). The first launch morning always has the wind. The next one has a hatch sensor that blinks, and the two take turns. A child who comes back to a finished level meets the hatch first. The hatch panel, the pad camera, Tick's checklist and Zara can be looked at and pinned. After Wait, Tomas presses the hatch and the wall clock moves on five minutes. `count.compare` can be earned on either kind of morning.
- **H. The third question** (`../levels/6-closing/`). It is the plan's "Why can No-Go be correct?", with three mornings drawn from `morning()` in `../base/wind-model.js`. The question about what the team knew at 95 moved up to second place, and the question about the bracket, its picture and its words were removed. When Engine Fire was not played, two questions are asked.
- **H. The speaker buttons.** Every speech bubble of every level and of the closing has one, and so do the sheets that section 7 of the plan names, with the Evidence Wall. They show only where the computer has an English voice of its own.

### What was chosen where the plan left it open

- The words of a bubble begin 34 pixels from its left edge when the button is there, in place of moving only the name by 44 pixels. A bubble at the top of the picture has its button lower, and there the first words were covered as well.
- On a hatch morning the wind panel shows the calm reading of the next morning (30 high up), so that nothing but the hatch is unusual. The opened sheets lie over the Evidence Wall.
- A hatch morning never writes the launch in the record, and a finished launch morning is not written over when the level is opened again.
- The three rows of the third question show the winds as bars with the black line of the testing. "Tested to here" stands once, under the third bar. A small calendar page marks the new day of row 3.
- The large heat picture of Engine Fire covered its own sentence, because the kit lays every canvas over the whole picture. It now stands above the sentence.

### Left empty

- There is no sentence for Florence when the evidence covers the decision on a hatch morning (called `N-hatch-covered` here). Her band is empty at that moment.

### For a reviewer to look at

- The speaker buttons of the wind map card and the route plan card read only the card's title, because the rest of each card is a drawing.
- The opened route plan card passes the right edge of the picture. It did so before this stage.
- Sound, the voice, the pace of the live drill and smooth movement need a person on a classroom laptop.

### The checks and pictures

All in the cloud copy, on 29 December 2026.

- Every level's own play script passed at 1280 by 720 with no fault: the opening, Engine Fire, Shake Test, Navigation Malfunction, Abort Drill (the sample, `--hasty` and `--again`), T-Minus 60 (the sample, `--hatch-wait` and `--again`) and the closing (the sample, `--two` and `--poor`, and the sample at 1366 by 768). Several runs were first stopped by time limits that were too short for the busy machine; the limits in the scripts are longer now, and those runs were played again.
- The whole game was played at 1280 by 720 in two runs on one device record, because a run may last two hours at most here: the opening to Navigation Malfunction in `pictures/p2s3-whole/`, and Abort Drill to the end in `pictures/p2s3-whole-4-6b/`. There were no problems and no page errors. All fifteen discoveries were earned, 100 in all; a careless child earns 25.
- The ending was played at 1366 by 768 with no problems (`pictures/p2s3-ending-1366/`).
- `part2-check.mjs` passed all 130 checks at both sizes. The checks of the wind model, the discoveries, the flight and `explorer/done-agree.mjs` passed too.
- The game's `--careless`, `--back` and `--questions` routes were not played again in this stage, and nothing was played on the built site.
- In Abort Drill the cards of two earlier drills cover the end of the words "After lift-off" on the board. They did so before this stage.
- The contact sheet is `pictures/part2-stage3/sheet.jpg`.

## Part 2 stage 3 review carried out (29 December 2026, cloud copy)

The thirteen items of "Part 2 stage 3" at the end of `PROUD-PLAN.md`, with the writer's three sentences from "Stage 3 review additions".

1. **The alarm's own square is marked: done.** The style rule names the board as well, because the live board takes the shadow from a disc that cannot be pressed.
2. **The time bar: done.** It is thick and turns coral for the last three tenths of the time.
3. **The earlier drills' cards are hidden during the live drill: done.** They come back after "Change the board and drill again".
4. **An alarm run again: the fallback.** With pictures of 18 pixels the earlier mark covered the words "Engine pressure". The pictures of 12 pixels stay, and only the arrowhead is added. It stands in the free room at the end of "Answered by you" (a margin of minus 12 pixels). The last word of "Answered by your board" still touches the crimson wire, as it did before this review.
5. **Nothing else changed in Abort Drill.**
6. **Florence speaks when the evidence covers the decision: done,** for Go and for Wait.
7. **Florence speaks while Tomas presses the hatch: done.** The wait lasts 4.5 seconds.
8. **The ring round Tick's checklist: done.** Its top edge covers the lower three pixels or so of the words "Tested to here" on the wind panel, but not the panel's last row of figures. Its right edge covers the lamp beside "Weather".
9. **The pad camera: not done; the first values are back.** With the plan's values, and with its fallback, the round shape is cut by the lower edge of the picture. That round shape is the child's own mission patch. The hatch in the model is the square plate with the dark handle above it, so the plan's test cannot be met as it is written. With the fallback values the square hatch is whole and about half the height of the picture; with the values in the game it is about a third.
10. **The small decision cards stand on one plain strip: done.**
11. **"Tested to here" stands under the first bar: done.**
12. **The speaker buttons: done.** (a) The wind map and route plan cards have none. (b) The opened route plan ends 12 pixels inside the picture. The rule holds only while the pointer is not on the card, because a card under the pointer is not enlarged at all; see below. (c) On the base map Florence's button stands where it stands in a level.
13. **Pictures and checks:** `pictures/part2-stage3-r1/` (the name the task gave, in place of `part2-stage3-round1`), with `sheet.jpg`. Every item is there at 1280 by 720 and at 1366 by 768, with the speaker buttons showing.

### For a design agent to look at

- The pad camera (item 9).
- In Navigation Malfunction a card that is clicked grows only when the pointer leaves it. The rule for a ring under the pointer (`.nm-ring:hover`) is stronger than the rule for an opened card. It was so before this review.
- In T-Minus 60 the small card "No-Go" breaks into two lines and covers its time. It was so before this review.

### The checks

All passed on 29 December 2026 at 1280 by 720, with no page errors.

- The level scripts: Abort Drill (the sample and `--again`), T-Minus 60 (`--hatch-wait`), the closing (the sample) and Navigation Malfunction (the sample).
- The whole game, in two runs on one device record: the opening to Navigation Malfunction in `pictures/p2s3r1-whole-0-3/`, and Abort Drill to the end in `pictures/p2s3r1-whole-4-6/`.
- `part2-check.mjs` passed all 130 checks at both sizes. `../base/discoveries-check.mjs` and `../base/model-check.mjs` passed too.
- At 1366 by 768 only the changed places were opened, for the pictures. Sound, the voice, the pace of the alarms and smooth movement were not judged, and nothing was played on the built site.

## Small faults carried out (30 December 2026)

The last section of `PROUD-PLAN.md`, "Small faults: repair plan (30 December 2026)", in the cloud copy. No sentence was written and no shared file was changed. The pictures are in `pictures/small-faults-r1/` (the name the task gave, in place of `pictures/small-faults/`), with `sheet.jpg`.

1. **The pad camera: done with the fallback.** With the first values both round windows were cut by the top edge, so the camera stands at `[-0.2, 0.9, 4.8, 36]`, with the ink frame round the hatch. The hatch is whole and a little over half the height of the picture, and the teal crew arm is at the left. The top edge still cuts a small piece off both windows. The plan's last fallback (the earlier view with only the frame) was tried as well and was not kept: it cuts the windows more, and the hatch is only about a third of the height. The point the camera looks at is now part of `PADCAM`.
2. **The ring round Tick's checklist: done** with the first values.
3. **"All six games finished" only when it is true: done.** The world far below shows the same finished games as the world map that follows.
4. **An opened card grows at once under the pointer: done** with the first values. One line of the proof is not met: a second click on the large card does not close it. The code has never done that: it opens the same card again, and a click anywhere else closes it. This was left alone.
5. **The small "No-Go" card on one line: done with the fallback** (a gap of 3 pixels). "No-Go" is 76 pixels wide, and not 72. A row of five cards, the longest that a morning can give, still ends 9 pixels past the right edge of the Evidence Wall. All its words can be read, and it covers nothing there. The words were not made smaller.
6. **The mark under the rocket stands up: done** with the first values. Over the landing pad the teal ring can still be seen round it.

### For a design agent to look at

- The row of five decision cards (item 5).
- Whether a second click should close an opened card in Navigation Malfunction (item 4). The opened wind map also stands a little behind the lower corner of the panel with the three switches, as it did before.

### The checks

- Passed at 1280 by 720 with no page errors: the samples of Navigation Malfunction, T-Minus 60 and the closing, T-Minus 60 with `--hatch-wait`, and the whole of the playground's `play.mjs`. `flight-check.mjs` passes and `flight.js` is unchanged.
- The whole game at 1280 by 720, in three runs on one device record, with no page errors: the opening to Shake Test (`whole-0-3b/`), Navigation Malfunction (`whole-3/`), and Abort Drill to the world map (`whole-4-6/`). The first of these runs was stopped by hand near the end of Navigation Malfunction, because the slow machine had passed a step before the script looked for it; that level was then played again whole. The folder `whole-0-3/` holds an earlier run in which the browser crashed for want of memory during the opening.
- `part2-check.mjs`: every check passed. Checks 3 and 6 first stopped because the browser crashed, and passed at both sizes when they were run again alone.
- To let the plays finish on a very busy machine, the scripts' waits were made longer, and in most runs the 3D picture was drawn only while a screenshot was taken. This was done from outside; no play script was changed. Movement, glow, pace and sound were not judged, and nothing was played on the built site.

## The engagement round (1 January 2027, cloud copy)

What was built, the checks and the points still open are in `ENGAGE-NOTES.md` and `QUESTIONS.md` beside this file.
