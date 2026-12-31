# Sky Routes: proud plans

## Part 2 stage 2: Drone Playground

This section was written on 28 December 2026 by an independent design reviewer who did not design or build the Drone Playground. It was judged from the pictures in `pictures/part2-stage2/` (the contact sheet first, then about fifteen pictures at full size at 1366 by 768 and at 1280 by 720), from section 8 of `PART-2-PLAN.md`, from "Part 2 stage 2 carried out" in `NOTES.md`, and from the code in `../drone-playground/`. Nothing was run or rendered. Smooth movement, sound and the feel of the steering could not be judged from still pictures; the owner still has to play it.

### The four questions

**Is it long enough for about nine minutes?** Yes. Dressing the drone takes a minute or two, and each gift is a flight of twenty to forty seconds with a landing. Eight pads, six kinds of gift, three skies and five hoops fill nine minutes without repeating, and a child can load the next parcel at whichever pad the drone stands on, so there is no dull trip back to the Depot.

**Does it need more activities or scenes?** No new activity and no new scene. It needs the activities it has to pay off better. The moment a gift is handed over is shown from far away, the hoops leave nothing behind, and the high view of the pads does not show the people or the gifts, so the child's mark on the town is hard to see from the one place where the whole town is in view.

**Am I proud of it?** Not yet, but it is close. The Depot at morning with the dressed drone (pictures 07 and 13) is a lovely picture, the flight at sunset is the best view in the game, and it is quite unlike the creative play of the other games. The faults below are all repairs to camera, light and size, not to the idea.

**Am I impressed by the experience?** By the flying and the three skies, yes. By the delivery, no: the drone, the waiting person and the gift together are about a hundred pixels wide in pictures 19 and 20, the person is a black shape at sunset, and the pad's own beam of light lies like a veil over the drone the child has just dressed (pictures 21 and 23). The reward for a flight should be the warmest picture of the play, and at present it is the weakest.

### What holds, and was checked

- Florence says nothing false in the pictures, with one exception (item 5).
- Every yellow thing can be pressed: the tabs, the round buttons, the tools, "Take off", "Come down", "Undo", "Start again", the way out, the glowing rings and the map's sign. "Landing pad" with "0 left" loses its button look, which is right. The yellow ring round a pad during a flight is honest, because pressing the mouse button on it makes the drone fly slowly and so starts the landing.
- The clock shows figures. Words fit their buttons at both sizes, and "No parcel" wraps at 1280 instead of being shortened.
- The builder's departures are accepted: the three moved places, the moved view of the pads, and the hoops being out of sight in that view. The clock filling a third of the picture is not accepted (item 2).

### What was left alone on purpose

- The round buttons of "My drone" show their names only under the pointer. With a mouse, and with every press showing at once on the drone, this is acceptable; naming all seventeen would need a taller band.
- The small speed sign beside the drone while it comes down has a box and an edge. It is the mission's own sign and stays the same as there.
- Florence's steering sentence stays for the whole flight, so the band is never empty.

### The plan for the builder

All changes are in `docs/redesign/concepts/sky-routes/drone-playground/`. Line numbers are those of the files as they stood on 28 December 2026. No file outside that folder changes, except `game/NOTES.md` (a new part "Part 2 stage 2, proud plan carried out") and the pictures. Make no design decision: where a number has to be tried, the plan gives the values to try, in order, and the test that chooses. After the work, play `play.mjs` at 1280 by 720 and at 1366 by 768 into new picture folders and make one contact sheet.

**1. Show the handing over of the gift from close by.** `playground.js`, function `touch` (line 183).
- Directly after the statement `sTw(1.5, (k) => { ROT.rate = 1 - ease(k); });` add `camGo(groundView(), 0.9);`, so that the camera glides to the ground view as soon as the drone touches, on every landing.
- In the branch `if (q && gift)` change `await sWait(0.5)` to `await sWait(1.0)`, so that the camera has arrived before the person takes the box.
- Leave the `camGo(groundView(), 1)` at the end of `touch` as it is.
- Test pictures, each taken 0.4 seconds after the gift appears: a kite at place 5 at sunset, a lantern at place 9 at night, a cake at place 1 in the morning. In each, the drone, the whole waiting person and the gift must all be inside the picture and the drone must be at least 150 pixels wide at 1366 by 768. If a gift or a person is outside the picture at one place, change only that place's number in `EYE_TURN` (line 34) in steps of 15 degrees until all three are inside, and report the number.

**2. Move the pink hoop away from the clock tower.** `things.js`, `HOOPS` (line 72). The hoop at (3, 26, −21) is four units from the tower's head, so every straight flight through it grazes the clock, and the clock then fills a third of the picture (picture 22).
- Change the second entry's `at` to `[3, 26, -6]`, still `ew: true`. This puts it over the main road, on the straight way west from the Depot.
- Prove, as the plan asked in test picture T10, that it is clear of every building, tree, lamp and turbine blade by 3 units. If it is not, use `[3, 26, -32]` and prove that. If neither is clear, stop and report.
- In `play.mjs` (line 48) change the first two way points of the night flight to `[26, 26, -6]` and `[3, 26, -6]` (or the same with −32).
- Test: fly through the new hoop at night from east to west and from west to east, with a picture every half second from 3 seconds before to 3 seconds after. In no picture may the clock tower's head be wider than a sixth of the picture.

**3. Take the pad's beam of light off the drone on the ground.** `playground.js`.
- In `addPad` (line 76), after the pad `p` is made, find its beam: `const cone = p.group.children.find((m) => m.material && m.material.blending === THREE.AdditiveBlending);` and keep it in the pad's record as `cone`.
- In `s.tick`, in the loop over `W.pads.values()` (line 209), add: when `q.cone` exists, ease `q.cone.scale.y` by 0.2 each picture towards `0.02` while `standing === q.n` and `F.phase` is `'ground'` or `'landed'` and `MODE !== 'pads'`, and towards `1` otherwise.
- Do not change `../district/craft.js`.
- Test: pictures 21 and 23 again. The drone, its tail and its top must show in their full colours with no pale column over them; the beams of the other pads still stand.

**4. Light the waiting person at sunset and at night.** `playground.js`. In pictures 20 and 21 the person is a black shape.
- Make one `THREE.PointLight('#ffe2b8', 0, 9, 1.4)` and add it to `s.g`.
- In `s.tick`: while `standing > 0`, `F.phase` is `'ground'` or `'landed'` and `MODE !== 'pads'`, put it halfway between `PLACE[standing]` and the waiting person's place, 3.2 units above the pad, with intensity `K * NIGHT.v`; otherwise intensity 0.
- Try `K` as 6, then 12, then 24, and keep the lowest at which, in the sunset picture at place 5 and the night picture at place 9, the colour of the person's top and the person's face can be told apart from the background. The morning pictures must not change. If the people do not take the light at all (their material ignores lights), stop and report; do not change the district.

**5. Florence's sentence in the pads view when no ring glows.** `playground.js`, `words.js`. With "0 left" (pictures 11 and 26) the band still says to click a glowing ring, and no ring glows. Nothing ever says that a pad can be lifted out or carried.
- Add the id `P-say-pads-move` to `words.js` once the writer has supplied it (see "Words needed").
- In `openTab` (line 141) and at the end of `putPad`, `liftPad`'s callers in the pads view, and the pad tool's own press (line 137), set the base sentence with one small function: `P-say-pads` while rings glow (`padTool && W.pads.size < MAX`), otherwise `P-say-pads-move`.
- After the first pad is put down in a visit, also show `P-say-pads-move` once for 7 seconds with the existing `once()`.
- Until the sentence exists, show `P-say-open` in its place, never `P-say-pads` without a glowing ring.

**6. Make the free places easier to see and to hit.** `things.js`, `makeRing` (line 68), and `playground.js`, `drawRings` (line 150). In picture 09 the yellow rings are thin lines on bright grass.
- Give `makeRing` a fourth argument `bold = false`. When it is true the torus is `TorusGeometry(3.3, 0.5, 10, 56)` and the disc's opacity is 0.4 at rest and 0.7 when hot.
- `drawRings` calls `makeRing(s.g, PLACE[n], 0.4, true)`. The ring round a pad during a flight (`nearChanged`) stays as it is.

**7. Show the people and the gifts in the view of the pads.** `playground.js`, `s.tick`. From above, nobody can see who came to wait or what was delivered, so the child's mark is missing from the one view of the whole town.
- Keep one number `big`, eased by 0.15 each picture towards 2.2 while `MODE === 'pads'` and towards 1 otherwise.
- While `big > 1.005`, set the scale of every waiting person's group (`q.w.p.group`) and of every gift's group to `big`. When it falls to 1.005 or below, set them to exactly 1 once and then leave them alone, so that the gift's own pop at a delivery is not disturbed.
- Test: picture 09 and picture 26 again with at least three gifts. Each waiting person and each gift must be told apart at 1366 by 768 in the morning, and none may cover the middle of its own pad. If one covers a pad, use 1.8 for all and report.

**8. Make the bubbles smaller.** `things.js`, `makeTrail` (line 37). In picture 18 one bubble is 220 pixels wide, and after the first repair bubbles are still wider than the drone.
- For kind 2 change the size from `0.17 + 0.16 * Math.abs(u)` to `0.09 + 0.09 * Math.abs(u)`.
- In `tick`, a bubble (kind 2) is out of sight nearer than 5.5 units to the eye; the other kinds keep 3.6.
- Test: picture 18 again at both sizes. No bubble may be wider than the drone's body.

**9. Show where the ring is when the drone is near a pad.** `playground.js`, `nearChanged` (line 151). In picture 18 Florence speaks of "the ring" and no ring is in the picture, because it lies below and behind the eye.
- When the near ring is made during a flight, add to its group an open cylinder (`CylinderGeometry(3.3, 3.3, 14, 40, 1, true)`, lifted by 7 so that it stands on the ring), with `MeshBasicMaterial({ color: '#ffdf3d', transparent: true, opacity: 0.16, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false })`.
- It goes when the ring goes. It is not added in the pads view or at the Depot before the first take-off.
- Test: fly past a pad at 12 units above it; the column must be in the picture whenever the sentence `P-say-near` shows.

**10. A hoop that was flown through stays marked for the visit.** `things.js`, `makeHoop` (line 73), and `playground.js`, `flown` (line 178). Nothing is counted and nothing is said.
- `makeHoop` gives back a new function `light()`. It adds, once, a thin white inner ring to the hoop's group, `TorusGeometry(4.15, 0.09, 8, 64)` with `MeshBasicMaterial({ color: '#ffffff', fog: false })`, and from then on the hoop's `emissiveIntensity` in `tick` is never lower than 0.6.
- `flown` calls `h.light()` when a hoop is crossed.
- It is not saved: `write()` builds the hoops plain again only when the page loads, so "Undo" and "Start again" leave the marks until the child leaves.

### Words needed

For the Sonnet 5.5 writer; the builder writes no sentence.

| Id | Where it stands | What it is for | Length |
|---|---|---|---|
| `P-say-pads-move` | Florence's band in the pads view, when no ring glows (all eight pads are out, or the pad tool is put away), and once for 7 seconds after the first pad of a visit is put down | That a pad which is already in the town can be clicked to take it away, or dragged to another place. It must not mention glowing rings and must not say that anything is wrong or used up. | At most 18 words |

### What the builder reports

For each item: done or not, the number chosen where one was tried, and the test picture's name. Then the two whole plays, with page errors and missing files, and the new contact sheet. Say plainly what was not seen in a picture.

## Part 2 stage 3

This section was written on 29 December 2026 by an independent design reviewer who did not design or build the stage 3 work. It was judged from `pictures/part2-stage3/sheet.jpg`, from eight pictures beside it at full size at 1280 by 720, from sections 5.1, 5.2, 5.3 and 7.5 of `PART-2-PLAN.md`, from "Part 2 stage 3 carried out" in `NOTES.md`, from the record of game 3 in the brief, and from the changed code. Nothing was run or rendered. Movement, sound and the turning outline could not be judged from still pictures.

### The four questions

**Does each change do what the brief's record asks?** Mostly yes. The record's flight score is there as five wings, and close calls, noise over people, the restricted area and a rough landing each cost a wing. The record's change of demand on a replay is there as market day, and the third question now asks the record's own prompt about when a person steps in. The weak point is the restricted area: the record puts "airport zones" on the screen, but in the flight the area cannot be seen at all, so a child loses a wing to something invisible.

**Is it clear what to click and what happened?** In three of the four parts, yes. "Plan again for market day", "Pause" and "Carry on" are plain buttons in the right place, and the question's cards read well. Three things are not clear. The report does not show which rows cost the wings. While the sky is paused, a craft's sign floats loose and lies on top of two yellow pins, and nothing marks the craft that was clicked. On market day the Depot's two signs run into a neighbourhood's sign and into a "Send parcels here" label.

**Am I proud of it?** Of the wings and of the third question, yes. Of market day and of the pause, not yet: both work, but market day hardly looks different from an ordinary day, and the pause shows no sign that the sky is paused except Florence's sentence.

**Would a child notice and enjoy it?** A child would notice the wings at once and would want all five on a second flight, which is what a replay needs. A child would enjoy stopping thirty craft and looking at one. A child would probably not notice the pile of boxes on the Depot, which is a small lump in the roof's own colour, and would be puzzled by the unnamed row of six craft on one card and seven on the other.

### Open points the builder reported, decided here

- The marker boards are too small to see from the air. Item 1 makes the way in visible; the boards stay.
- Market day opens with "Send parcels here" on the three pads. This stays.
- Pausing during the view from the street goes to the view of the town. This stays.
- Only one sign is open at a time while paused. This stays.
- Cars, walkers and birds go on moving while the sky is paused. This stays, because Florence's sentence speaks of the sky only.
- The row of waiting craft differs between the two cards. Item 8 decides it.
- `../levels/6-closing/taxi-check.mjs` stays in the folder and is not run or changed.
- The wait of 96.1 seconds in Thirty in the Sky's script with `--again`. Item 10 decides it.

### The repairs, in order of importance

**1. Show the aeroplanes' way in, in the air.** `../levels/1-pilot-licence/level.js`, straight after the marker boards (line 106). In `l1-planes-1280/03-in-the-way-in.jpg` Florence says the drone is in the way in and nothing in the picture shows where it is.
- Add one group `wayG` to `s.g`, with its middle at `((WAYIN.x1 + WAYIN.x2) / 2, groundAt(that x, WAYIN.z), WAYIN.z)`. Let `w = WAYIN.x2 - WAYIN.x1` and `d = CELL`.
- A floor: `PlaneGeometry(w, d)` laid flat 0.3 above the ground, `MeshBasicMaterial({ color: '#ff8a2a', transparent: true, opacity: 0.22, depthWrite: false })`.
- Four walls: planes of height 30 on the four sides, the same material with `opacity: 0.10` and `side: THREE.DoubleSide`.
- A top frame: four bars 0.5 thick along the top edges at height 30, `MeshBasicMaterial({ color: '#ff8a2a' })`, and four corner posts 0.5 thick from the ground to 30 in alternating orange `#ff8a2a` and white `#fbfbf6` pieces of height 5.
- It is in the picture during "Look at the route", every flight and the report. `inWayIn` does not change.
- Test pictures: `01-route-four-rings.jpg`, `03-in-the-way-in.jpg` and `05-planes-report.jpg` again at both sizes. The frame must be seen in all three, the fourth ring and its sign must stay whole, and the yellow beam must not be hidden.
- Fallback: if the walls hide the drone or the town behind them, set the walls' opacity to 0.05. If that is still too heavy, take the walls out and keep the floor, the posts and the frame, and report.

**2. Show on the report which rows cost a wing.** `../levels/1-pilot-licence/level.js`, `reportCard` (line 515), and `index.html`. In `05-planes-report.jpg` three wings are kept and no row says where the other two went.
- At the right end of each of the four rows add a `<span class="cost" aria-hidden="true">`. It holds one `wingSvg(false)` for each wing that row cost: the close-calls row holds one when there was one or two close calls and two when there were three or more; the people row, the way-in row and the landing row hold one each when they cost a wing. A row that cost nothing holds an empty span.
- `.paper .row` becomes three columns: the two it has, then `auto`. `.paper .cost svg { width: 24px; height: 16px; }` and `.paper .cost { display: flex; gap: 2px; }`.
- The same card is used for an earlier flight opened from the licence, so it gains the marks too.
- Test pictures: `05-planes-report.jpg` and `l1-check/report2.jpg` again at both sizes, with two wings given up. The number of pale wings at the ends of the rows must equal the number of pale wings in the first row, and the card must be whole and above the band.
- Fallback: if a sentence wraps to three lines at 1280 by 720, make the marks 20 by 13 pixels. If it still does, put the span under the row's picture in the first column and report.

**3. Make market day look like market day.** `../levels/2-landing-pads/level.js`, lines 279 to 285. In `l2-market-1280/03-market-day-opens.jpg` the pile is a small lump in the roof's colour.
- Scale `pileG` by 1.7 about the middle of the pile on the roof (set `pileG.position` to that middle, give the boxes positions relative to it, and set `pileG.scale.setScalar(1.7)`).
- Colour the boxes in turn `#c9a36b`, `#e8c486` and `#b98a52`, and give each box a band of `#1f2a44`, 0.12 of the box's width, across its top.
- In `s.tick`, while `S.mk` is true, the two top boxes rise and fall by 0.25 units, `Math.abs(Math.sin(t * 2.2 + n))`, so the pile is never quite still.
- Test pictures: `03-market-day-opens.jpg` and `07-market-result.jpg` again at both sizes. The pile must be seen as boxes at a glance, and must not hide the Depot's pad ring or a "Send parcels here" label.
- Fallback: if the pile hides a ring or a label, use 1.4 and report.

**4. One sign for the Depot on market day, clear of the other signs.** `../levels/2-landing-pads/level.js`, lines 284, 285, 781 to 795, and `index.html`. In `07-market-result.jpg` "Market day. The Depot is very busy." runs into "Lakeside Homes: 6 minutes' walk", and in `03-market-day-opens.jpg` the Depot's own sign is cut by a "Send parcels here" label and a speech button.
- `marketSign` is no longer shown over the pile. On market day `depotSign` holds both sentences, as `<b>` with the words of `L-market-sign` and, under it, a `<span>` with the words of `L-depot-market`, both unchanged. The plate keeps its place and is at most 250 pixels wide with the words set to the left.
- `depotLine` ends on the top of the pile while `S.mk` is true and on its present point otherwise.
- In `keepIn()` (line 764 onwards), while `S.mk` is true: if the plate's rectangle meets the rectangle of any "Send parcels here" label, any speech button or any neighbourhood's sign, move the plate up by the overlap and 8 pixels with `marginTop`, and at most to 10 pixels under the top of the picture.
- Test pictures: `03`, `05`, `07` and `09` of `l2-market-1280` and `l2-market-1366` again. In each, every word of every sign must be whole and no two signs may touch.
- Fallback: if no place is clear in a picture, show only the `<b>` line while a "Send parcels here" label is in the picture, and both lines otherwise, and report.

**5. Mark the craft that was clicked while paused, and keep its sign clear of the pins.** `../levels/5-thirty-in-the-sky/level.js`, `lookAt` (line 501) and `dropPauseTag` (line 494), and `index.html`. In `l5-pause-1280c/03-morning-paused-craft-sign.jpg` "Drone 12, Flying" lies on two yellow pins and nothing shows which craft it names.
- `lookAt(c)` adds to `c.cr.group` a flat white ring, `TorusGeometry(3.4, 0.2, 8, 48)` turned to lie level, `MeshBasicMaterial({ color: '#ffffff', fog: false, depthTest: false })`, and sets the craft's own scale to 1.25 times what it was. `dropPauseTag()` takes the ring away and puts the scale back. `carryOn()` already calls `dropPauseTag()`.
- While a sign with the class `craftsign` is open, every pin whose rectangle meets the sign's rectangle gets `opacity: 0.25` and `pointer-events: none`; both are put back when the sign closes.
- Test pictures: `03-morning-paused-craft-sign.jpg` and `05-afternoon-paused-craft-sign.jpg` again at both sizes. The ring must be round the craft under the sign, and the sign's words must be read without a pin behind them.
- Fallback: if the ring is larger than 140 pixels or smaller than 40 pixels across in the picture, use a radius of 2.4 or 4.6 and report the one used.

**6. Show that the sky is paused.** `../levels/5-thirty-in-the-sky/level.js`, `pauseDay` and `carryOn`, and `index.html`.
- Add to `$('view')` one element `.pausemark`, hidden unless `S.paused`: two upright white bars, each 12 by 40 pixels with a 3 pixel edge of `#1f2a44` and corners of 4 pixels, 12 pixels apart, in the middle of the picture's width and 18 pixels under its top. It has no box, no fill behind it and no shadow, and it takes no clicks.
- It beats slowly, opacity 1 to 0.55 over 1.2 seconds, and stands still under `prefers-reduced-motion`.
- Test picture: `05-afternoon-paused-craft-sign.jpg` again at both sizes; the mark must be clear of "Strong wind", of the discovery's note and of the tower's clock.
- Fallback: if it meets one of them, move it to 18 pixels from the picture's right edge at the same height and report.

**7. Draw the row of waiting craft the same on both cards, and name it.** `../levels/6-closing/mission-debrief.js`, the picture of the third question (lines 173 to 179), `mission-debrief.css` and `quiz-check.mjs`. In `q3-all/sample-1280x720-q3-1-asked.jpg` six craft stand over the left card and seven over the right, with no word to say what they are.
- Both cards draw the row with the left card's number of craft (`WAY_LEFT`'s count). The minutes under each card do not change.
- Over the row, at the left, stands the new line `Q3-aside` in the card's small grey lettering, 12 pixels, with no box. The picture's `viewBox` grows by 14 in height and everything under the line moves down by 14.
- Test pictures: all of `quiz-check.mjs --from 2` again at both sizes. Both cards must be whole, the answers must not move below the card, and the row must be the same on both cards.
- Fallback: if the card no longer fits at 1280 by 720, make the row of craft 0.85 of its size and report.

**8. The second answer must answer the question.** `../levels/6-closing/mission-debrief.js`, line 163. The question asks "When did a person need to step in?" and the second answer does not begin as an answer to "when". Put in the writer's new `Q3-b` when it arrives. `Q3-hint-b` stays as it is. Test picture: `sample-1280x720-q3-1-asked.jpg` again; the three answers must each be at most two lines.

**9. Thirty in the Sky's script must not call whole buttons cut.** `../levels/5-thirty-in-the-sky/play.mjs`. Where a button is measured against the tray or the picture, measure the button element's own `getBoundingClientRect()` and leave out the turning outline's element. Test: the `--pause` run prints no "cut" for "Back to the sky", "Keep this day" or "Carry on". Fallback: if the outline is not a separate element, allow 8 pixels on every side and report.

**10. The long wait.** Change nothing. Run `play.mjs --again` of Thirty in the Sky once more while no other play is running, and report the longest wait and the step in which it happened. If it is again more than 20 seconds, report it as a fault for the main session and do not try to repair it.

### After the repairs

One run of each level's new route (`--planes`, `--market`, `--pause`) at 1280 by 720 and at 1366 by 768, `quiz-check.mjs --from 2` at both sizes, and a new `sheet.jpg` in a new folder `pictures/part2-stage3-review/`. The builder reports, for each item, done or not, the number used where one was tried, and the test picture's name, and says plainly what was not seen in a picture.

### Words needed

For the Sonnet 5.5 writer; the builder writes no sentence.

| Id | Where it stands | What it must say | Greatest length |
|---|---|---|---|
| `Q3-aside` | A small line over the row of craft at the top of both cards of the third question | That these craft heard the rule and moved aside. It must not give a number. | 6 words |
| `Q3-b` | The second answer to the third question (it replaces the present one) | It must answer "When did a person need to step in?" and begin as an answer to "when": every time, for every craft, because people should send each one down by hand. It must stay a sensible choice and must agree with `Q3-hint-b`. | 10 words |

## Small faults: repair plan (30 December 2026)

This section was written on 30 December 2026 by a design agent who did not build Sky Routes. It takes every fault of Sky Routes that is listed in the first three sections of `docs/redesign/FUTURE-UPDATES.md` and that lives in the game's own files. It was decided from the code and from the pictures in `pictures/part2-stage3-site/` and `pictures/part2-stage3-r1/`. Nothing was run or rendered; the positions in item 5 were worked out from the level's own camera numbers. Pace, sound, the voice and movement are left out, because only a person can judge them. No item needs a new sentence.

The builder changes only the files named here, writes no sentence, uses plain node commands, and reports for each item: done or not, the number used where a fallback was tried, and the name of the test picture. New pictures go in a new folder `pictures/small-faults/`, with one `sheet.jpg`.

**1. "Your first flight" must be readable on the night map, also with lit drones behind it.** `game.css`, line 40, and `game.js`, `labelAt` inside `unclutter()` (line 325) and `guardLabel()` (line 349). In `pictures/part2-stage3-site/game-1280/49-map-after-landing-pads-again.jpg` the label stands straight over the Depot, where the fleet rises and lands, and its thin edge is lost against the drones' lamps. The decision is to give this one label a stronger dark edge, and to keep it out of the air over the Depot and the pads where a clear place exists. It gets no box and no pill.
- In `game.css` replace the second `.plate.flightname` rule's `font-size: 15px` by `font-size: 16px`, and add: `.plate.flightname:not([data-press="wait"]):not([data-press="next"]) { text-shadow: -1px -1px 0 #141c30, 1px -1px 0 #141c30, -1px 1px 0 #141c30, 1px 1px 0 #141c30, 0 2px 0 #141c30, 0 0 6px rgba(20, 28, 48, .95), 0 0 12px rgba(20, 28, 48, .8) !important; }`. The words stay white.
- In `game.js` make one list `columns`: for `POINTS.launch` and for the place of each pad in `padsOf(readRecord())`, the rectangle from 70 pixels left to 70 pixels right of the point on the screen, and from 150 pixels above it to 12 pixels below it.
- `labelAt` first looks for a place that also meets no rectangle of `columns`. Only if it finds none does it search again exactly as it does now.
- `guardLabel` does the same: its test `free` first counts `columns` with `keep`. If the label's present place fails only because of a column, and no other place passes the stricter test, the label stays where it is. A column never hides the label.
- Proof: with the record in `pictures/part2-stage3-r1/game-1280/state-after-5.json` taken on to the finished night map, and again after Landing Pads is played again from the map, at 1280 by 720 and at 1366 by 768: six pictures two seconds apart of each, and a crop of the label at three times its size. Every letter must be read in every crop, the label must touch no sign and no button, and it must not stand in a column while `window.game.why` gives no reason for it.
- Fallback: if a letter is still lost against a lamp, set the label's `font-size` to 17px and the last two shadows to `0 0 8px rgba(20, 28, 48, 1), 0 0 16px rgba(20, 28, 48, .9)`, and report.

**2. Pilot Licence: the report card must not hide the aeroplanes' way in when the report speaks of it.** `../levels/1-pilot-licence/level.js`, `report()` (line 544), and `index.html`, line 93. In `pictures/part2-stage3-site/planes-1280/05-planes-report.jpg` the card says "You flew through the aeroplanes' way in" and lies exactly over the orange frame. The decision is that the card stands on the left of the picture for a flight that went through the way in, and stays on the right for every other flight.
- In `report()`, after `rc.replaceChildren(card)`: `rc.classList.toggle('left', !!fl.planes);`.
- In `index.html` add `.repCard.left { right: auto; left: 16px; }`.
- Nothing else moves. The card for an earlier flight opened from the licence follows the same rule.
- Proof: `play.mjs --planes` at both sizes, picture `05-planes-report.jpg`. The whole frame, with its four posts and the part of the orange flight line inside it, must be seen. The card must be whole, above the band, and clear of the round map button. One report of a flight that did not go through the way in must show the card on the right as before.
- Fallback: if the card on the left hides the place where that flight landed, keep it on the left, and report which place is hidden and in which picture.

**3. Thirty in the Sky: the ring round the clicked craft is larger than 140 pixels. Leave it.** The notes list this under Pilot Licence, but it is the white ring of "Part 2 stage 3", item 5. The limit of 140 pixels in that plan was a mistake: in this view the nearest craft are themselves more than 200 pixels wide, so a ring that goes round a craft cannot be smaller than the craft. The ring has one size in the town (radius 2.4), which keeps it in proportion to every craft, near or far, and `pause-1280/05-afternoon-paused-craft-sign.jpg` shows it doing its job. The limit is withdrawn and nothing is changed.

**4. The third question: the second answer must take two lines.** `../levels/6-closing/mission-debrief.css`, beside line 143, and `mission-debrief.js`, `taxiPic` (line 177). In `pictures/part2-stage3-site/q3/poor-1280x720-q3-1-asked.jpg` the answers have 320 pixels and "Every time, because each craft needs sending down by hand" takes three lines. The sentence is not shortened. The picture of the two cards gives up some width to the answers.
- In `mission-debrief.css` add `.sr-q3n { max-width: 575px; }`. The shared page gives the evidence its own width, so the answers gain about 45 pixels.
- In `taxiPic` change the `font-size` of the line `sr-q3aside` from `12` to `12.8`, so that its words stay at 14 pixels or more on the narrower card.
- Proof: `quiz-check.mjs --from 2` at both sizes with all seven records. In every `q3-1-asked` picture each of the three answers takes at most two lines, both cards are whole, the line over the row of craft is whole and inside its card, and the measured smallest word in the evidence is 14 pixels or more.
- Fallback: if the second answer still takes three lines, use `max-width: 560px` and a `font-size` of `13.2`, and report. If the line over the craft then leaves its card, go back to 575 and 12.8 and report that the answer still takes three lines.

**5. Landing Pads: the Depot's market day sign must lie clear of the white aeroplane.** `../levels/2-landing-pads/level.js`, `setMarket()` (lines 287 to 289), and `index.html`, line 26. In `pictures/part2-stage3-site/market-1280/07-market-result.jpg` the word "minutes" lies over the small aeroplane at the east end of the model, and the first line lies over the child at the table. The decision is that on market day the sign hangs lower, over the plain wood at the right of the model, under the aeroplane and above the "Safe sky" flag. On an ordinary day the sign stays where it is.
- Add `const MKT_AT = [68, -0.6, 27];`. In `setMarket(on)`: when `on`, move the sign with `depotSign.pos.set(...MKT_AT)` and end the line with `moveLeader(depotLine, [PILE[0], PILE_TOP, PILE[2]], MKT_AT)`; when not `on`, put the sign's place and the line back to `[95, -0.6, -12]` as now.
- In `index.html` add to the market rule: `.plate.depot.mkt { transform: translate(0, 4px); }`, so the sign hangs from its point by its top left corner. Its width stays 250 pixels and its words do not change.
- With the level's camera this point is at about 1035 across and 339 down at 1280 by 720, which puts the sign from about 343 to 438 down; the aeroplane ends at about 335 and the flag begins at about 445.
- `clearDepot()` stays as it is.
- Proof: `play.mjs --market` at both sizes, pictures 03, 05, 07 and 09. In each, every word of the sign is whole and inside the picture, no word lies over the aeroplane, a person, a speech button, a "Send parcels here" label, a neighbourhood's sign or a flag, and the line runs from the pile to the sign's corner.
- Fallback: if the sign touches the aeroplane or the flag at one size, move only the third number of `MKT_AT` by up to 4 either way. If no value clears both, use `[62, -0.6, 27]` with a width of 280 pixels, which makes the sign one line shorter, and report.

**6. Drone Playground: "Take off" straight after choosing a sky must not stop the sky halfway.** `../drone-playground/playground.js`, `setSky` (line 140) and `write` (line 86). The change of light is tied to `flow`, and "Take off" changes `flow`, so the light and the clock stop in between, for example at 16:50.
- Add `let skyRun = 0;`. In `setSky` use `const id = ++skyRun` and test `id !== skyRun` in place of `id !== flow`. In `write` add `skyRun++`, so that a record loaded during a change still wins.
- Proof: a short script picture at 1280 by 720: from the morning, click "Night", click "Take off" 300 milliseconds later, wait four seconds, and take the picture. The clock must show 20:00 and the town must be the night town. The same once from night to morning must show 10:00.
- Fallback: none is needed. If the clock is still in between, report the number it shows.

**7. Drone Playground: the column of light over the near ring must reach the drone's height.** `../drone-playground/playground.js`, `nearChanged` (line 153). The column is 14 units high, so when the pad lies beside the drone and the drone flies higher, Florence speaks of a ring and nothing of it is in the picture. The decision is to make the column as tall as the sky the drone can fly in. A pad that lies far to the side or behind the eye can still be out of the picture; that is accepted, because the sentence is still true and the drone only has to turn.
- Let `hCol = Math.max(14, 36 - t.at[1])`. The cylinder becomes `CylinderGeometry(3.3, 3.3, hCol, 40, 1, true)` with `col.position.y = hCol / 2`. Colour and opacity do not change.
- Proof: with `drive.mjs` or `play.mjs`, fly past a pad at 12 units above it with the pad 5 units to one side, at both sizes, and take the picture while `P-say-near` shows. A part of the column must be in the picture. One more picture with the pad straight ahead must show the drone in its full colours.
- Fallback: if the taller column lays a pale veil over the drone, use an opacity of 0.10 and report.

**8. Mission Debrief: "Florence's three questions" must keep its turning outline under the pointer.** `../levels/6-closing/mission-debrief.css`, lines 7 and 8. In `pictures/part2-stage3-site/game-1280/36-rule-book-debrief.jpg` the button ends 8 pixels from the right edge of the page. The outline needs 10 pixels, so `clips()` in `press/press.js` gives the button the plain outline. The button gets more room; `press.js` is not changed.
- Add `body.debrief .band { padding-right: 24px; }` and `body.debrief .band .tray { margin-right: 6px; }`.
- Proof: the Mission Debrief at both sizes with the pointer resting on the button. The button's right edge is at least 14 pixels from the page's right edge, `window.skyNext()` gives no reason "clipped by a parent", and the button does not carry `data-press-ring="no"`. Florence's sentence and the question beside it are whole.
- Fallback: if the button is still nearer than 14 pixels, find with `clips()` which parent cuts it and on which side, give that side the room it lacks in the same two rules, and report the numbers. If Florence's words then need one more line, let the band grow, provided the debrief's sheet stays whole above it.

**9. Landing Pads: the "Send parcels here" sign may slip under the pointer.** This one is listed further down the notes, under "Games 1 to 6", and is taken here because it is one line. `../levels/2-landing-pads/index.html`, beside line 29. Take two pictures of one sign at three times its size, one with the pointer away and one with the pointer on it. Only if its top left corner moves by more than 2 pixels, add `.plate.send { transform-origin: 0 0; }` and take both pictures again. If it does not move, change nothing and report that.

### After the repairs

One run of `play.mjs --planes` of Pilot Licence and of `play.mjs --market` of Landing Pads at 1280 by 720 and at 1366 by 768, `quiz-check.mjs --from 2` at both sizes, the Drone Playground's own play once at 1280 by 720, `part2-check.mjs`, and then one whole play of the joined game with `play.mjs` at 1280 by 720, through the ending and the levels played again from the map. There must be no page error. The builder says plainly what was not seen in a picture.

### Words needed

None. Every sentence in these repairs is one that the writer has already written, and it is used unchanged.

| Id | Where it shows | What it must say | Limit in words |
|---|---|---|---|
| none | | | |
