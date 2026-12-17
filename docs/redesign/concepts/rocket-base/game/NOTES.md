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
