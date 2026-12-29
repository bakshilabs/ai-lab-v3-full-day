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
