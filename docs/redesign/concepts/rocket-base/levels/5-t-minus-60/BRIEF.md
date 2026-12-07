# Level 5: T-Minus 60, the final challenge

Read `../../DIRECTION.md` and `../../BUILDER-RULES.md` first. Every word in quotation marks below is a placeholder for the child's screen and is used exactly as written. About 10 minutes. Port 8966.

## What this level is for

Everything the child found in the four tests now has to carry a real decision. The child asks each station whether it is ready, starts the countdown, and with the clock running meets one last warning that none of the ordinary checks covers and that nobody can fully explain. The child looks at the warning, compares it with the evidence from their own tests, decides Go, Wait or No-Go, and pins the evidence for the decision underneath it. The game does not reward launching and does not reward stopping; it asks for a decision that the evidence supports. In the end Kestrel flies, and it flies because it was safe to.

## Place, camera, time and light

- **Inside Launch Control at 05:40 on day three**, before dawn. The room is dim and calm, lit by console lamps and by the window.
- **The camera** stands at the back of the room at a child's eye height, looking north-east over three rows of consoles to the great sloping window. It does not move until the launch, and the cuts at the launch are given in step 14.
- **The window** fills the upper half of the picture. Through it, across the dark heath, Kestrel stands on the pad under white floodlights, at least 300 pixels tall in the window, with the child's bands, patch, braces, four badges and escape tower. A thin thread of white vapour drifts from it. The sky is deep blue with a paler band along the sea. Low in the east, to the right of the rocket, one small steady reddish point of light is Mars. Very high up, a few thin streaks of cloud move quickly from left to right. On the launch lawn in front of the window the five flags hang limp on their poles, and a crowd of families stands behind a rope, small and dark against the lawn lamps.
- **In the room**, people sit at consoles with their backs to the camera until they are asked, and then turn round in their chairs. From left to right: **Gus** ("Engine"), at least 240 pixels tall seated; **Priya** ("Structure"), the same; in the middle, on a large screen on the front wall under the window, **Zara and Tomas** seen inside the capsule in their white suits ("Crew and navigation"), each face at least 80 pixels across, with Compass between them; **Wen** ("Weather"), standing by the right-hand end of the window with a mug, at least 260 pixels tall; and **Captain Imani** ("Fail-safe"), standing nearest the camera on the right, at least 340 pixels tall, half turned to the child.
- **Tick** stands in the middle of the front row. Its clock face is repeated large on the wall above the window as **the countdown clock**, in figures, with the time of day beside it.
- **The Evidence Wall** fills the left wall, turned a little towards the camera: a cork board with the child's four cards, each at least 150 pixels wide, with its badge. Under the wall is a narrow shelf with a tin of pins.
- **The decision desk** is the child's own console, across the bottom of the picture, part of the room and not an overlay. On it, from left to right: a flat **pinning tray** with one empty space marked "The evidence for my decision"; three large buttons, **"Go"**, **"Wait"** and **"No-Go"**, which are grey and flat until step 9; and the button **"Send up a balloon"**, which appears when it is needed.
- **The balloon panel** hangs at the right of the window beside Wen: a tall narrow picture of the sky with three heights marked "Ground", "Middle" and "High", and at each a small windsock and a figure. One thick black line is drawn across its scale at 50, labelled "Tested to here".
- Booster sleeps on Gus's console.

## The numbers

Everything here is decided by `base/wind-model.js` and by the record of the four tests, through `base/evidence.js`.

- **The four cards** on the Evidence Wall are made from the record, each in two or three sentences: what was tested, what was found, and what was done. If a field is missing, its ready-made value is used.
- **Ready or not ready.** A station is ready when its test ended well: the engine has made a clean burn of 30 seconds; the long launch shake ended with 8 of 8 parts held; Tomas's test ended with the hand-over to Zara; and the full emergency drill ended with 6 of 6 safe. Weather is ready on what Wen can see from the ground. A station that is not ready is put right by its own team in step 3.
- **The wind**, in kilometres an hour, as the balloons report it. The first reading, at 05:42: ground 5, middle 40, high 95. The second, after one wait, at 06:02: ground 5, middle 30, high 60. The third, after two waits, at 06:22: ground 5, middle 20, high 35. On the next morning, after a No-Go: ground 5, middle 15, high 30.
- **What was tested.** The long launch shake in Shake Test proved Kestrel for the shaking of a launch through wind of up to 50 at any height. Wind above 50 shakes the rocket sideways harder than anything it was tested in. This is the same for every child, because the long launch shake is always at strength 2. If the child also tried strength 3 in Shake Test, the Shake Test card adds what moved in it.
- **Tick's checklist** has twelve lines. One of them is "Ground wind under 20". None of them is about the wind higher up.
- **Wen's forecast** is honest and incomplete: the high wind may drop within the hour, and it may not.
- **The fail-safe.** After Abort Drill, Captain Imani wired the balloon reading into Kestrel's fail-safe. If the count is running at T-minus 10 and the high wind is above 50, the clock stops by itself.
- **Evidence that covers a decision.** For Wait or No-Go while the high wind is above 50, and for Go when it is 50 or below, the balloon reading or the Shake Test card covers the decision. Tick's checklist, the Engine card, the Navigation card, the Emergency drill card and Wen's forecast do not, because none of them says anything about high wind and this rocket.

**Results that must come out** (proved by `base/model-check.mjs`):
- Go at the first or the second reading always ends with the fail-safe stopping the clock at T-minus 10, and never with a launch.
- Wait, Wait, Go ends with a launch at 06:24. No-Go ends with a launch the next morning. Every path ends with a launch. The shortest path has two decisions (No-Go, and then Go the next morning), and the longest has five (Go at 95, Wait, Go at 60, Wait, Go at 35).
- Tick's checklist passes at every reading.

## Step by step

### Part one: is everyone ready?

1. **The level opens live.** The clock on the wall shows "T-minus 60 and holding" and "05:40". Imani speaks low. Imani, in a bubble above her head: "T-minus 60 means 60 seconds before lift-off. The clock is holding there until you have asked every station. Each one answers Go or No-Go." Florence: "Click each of the five stations to ask if it is ready. Your four test cards are on the wall on the left." A yellow ring stands on each of the five stations: Gus, Priya, the capsule screen, Wen and Imani. The first action is possible within 6 seconds.
2. **The poll.** A click on a station turns its person round. Each answers in a bubble with one sentence made from the child's record and the word "Go", and their console lamp shows the teal circle. For example, Gus: "The engine burned its full 30 seconds after we fixed the pipe clamp. Engine is Go." Priya: "Eight of eight parts held in the launch shake, with your four braces. Structure is Go." Zara, from the screen: "Compass has met three kinds of trouble, and I know when to take over. Crew and navigation are Go." Imani: "Every drill has a safe plan. Fail-safe is Go." Wen, looking out at the limp flags: "Clear sky. Ground wind 5. Weather is Go." The matching card on the Evidence Wall gleams as each speaks. The Evidence Wall's cards can also be clicked at any time; a clicked card comes forward large enough to read and goes back on a second click.
3. **A station that is not ready** says so plainly, with the reason from the record, for example Priya: "The bolt ring came loose in your last launch shake. Structure is No-Go." Its lamp shows the red octagon. Florence: "One No-Go stops the count. Priya's team can fit a brace on the bolt ring now." One yellow button appears beside that station: "Fix it now". On a press, a short scene of 3 seconds shows the team doing the work (a brace fitted on the pad under floodlights, the night team's clean burn on the cliff, Zara practising the hand-over once, or Imani moving the plugs on the board), the card on the wall gains the line "Finished by the team on launch morning.", and the station says "Go". This is honest and without blame.
4. **All five are Go.** Imani nods. Imani: "Five stations, five Go. Test Director, the clock is yours." The yellow button "Start the clock" appears on the decision desk, at its right end, in its own fixed place. Florence: "Everything on the ground looks ready. Press Start the clock."

### Part two: the warning

5. **The count runs**, 8 seconds, from 60 to 52. The tick is the only sound. Outside, the crew arm swings slowly away from the capsule, the vapour thickens, the crowd on the lawn stands still. Tick's checklist scrolls, line by line, each with a small teal circle.
6. **The warning.** At 52, the warning chime sounds, the red-orange beacon on Wen's console turns, and the triangle with the exclamation mark shows on the balloon panel. Wen puts the mug down. Florence: "The weather balloon has just reported from high above the pad. The wind up there is 95. On the ground it is 5." In the same moment Tick's sign says: "Ground wind 5. Under 20. All twelve checks pass. Continuing." Imani raises one hand. Imani: "Hold the clock." The clock stops at "T-minus 50 and holding" with the red octagon. Imani: "Any warning stops the clock until the Test Director has decided. Take your time." Florence: "The clock will wait for you. Look closer before you decide."
7. **Looking closer.** Each of these carries a yellow ring and gives its evidence when clicked:
   - **The balloon panel.** It comes forward. The three windsocks show the wind at each height: the lowest hangs limp at 5, the middle one stands half out at 40, and the highest stands straight out and flaps at 95, well above the black line. Florence: "The wind is 5 on the ground, 40 in the middle and 95 high up. The black line at 50 is the strongest wind Kestrel has been tested for."
   - **The window.** The picture brightens a little on the high streaks of cloud, which race across, and on the flags below, which hang still. Florence: "The flags on the lawn are not moving. The clouds far above are moving fast."
   - **Tick.** Its checklist unrolls large, twelve lines, each with a teal circle. The line "Ground wind under 20" is plain to see. Florence: "Tick checked every line on its list, and every line passed. There is no line on Tick's list about the wind high up."
   - **The Shake Test card** on the Evidence Wall. It comes forward. Florence, made from the record: "In the long launch shake, at strength 2, eight of eight parts held. That is the shaking of a launch through wind up to 50. Kestrel has not been proved in anything stronger." If the child tried strength 3 in Shake Test, she adds what the record holds, for example: "You did try strength 3 once. The camera pod moved a little in it."
   - **Wen.** Wen, looking at the sky: "The high wind may drop within the hour. Or it may not. I cannot promise either."
   - **The other three cards** can be read too. Florence says of each, truthfully: "This card is about the engine. It does not tell us about the wind."
8. **Florence sums up without advising**, once the child has looked at two or more things: "Here is what we know. The high wind is 95. Kestrel is tested to 50. Tick's list does not look that high. Nobody knows when the wind will drop. The decision is yours." The three decision buttons turn yellow.

### Part three: the decision

9. **Go, Wait or No-Go.** Florence says what each means, once: "Go starts the clock again now. Wait keeps the clock stopped while Wen sends up another balloon. No-Go stops the launch for today, and we try again tomorrow." This is a decision.
10. **Pinning the evidence.** As soon as a decision is pressed, before anything happens, Florence: "Which piece of evidence is your decision built on? Drag it to the tray, or click it and then click the tray." Seven things carry a yellow plate: the balloon panel, Tick's checklist, Wen, and the four cards. The one chosen appears in the tray as a small card with a pin through it. This is a decision. Florence answers from what was pinned, without a tick or a cross:
    - A decision with evidence that covers it: "You chose Wait, and you pinned the balloon reading: 95 up high, tested to 50. That is a decision you can explain to anybody." (made from the choice and the pin).
    - Wait or No-Go with Wen's forecast pinned: "Wen could not promise anything, so that is a hope. Is there something that measures the wind?" The child may pin again, once.
    - Any decision with evidence that does not cover it: "That card is about the engine. It does not tell us about the wind high up. You can pin something else, or keep it." The child may pin again, once.
    The decision and the pin are both recorded exactly as the child left them.
11. **What each decision does.**
    - **Wait.** The clock stays at "T-minus 50 and holding". The yellow button "Send up a balloon" appears on the decision desk. The child presses it; this causes something. Outside, by the weather station, a white balloon lifts off and rises past the window, 6 seconds, while the time of day on the wall runs forward 20 minutes and the sky lightens. The balloon panel shows the new reading and Florence reads it. The child looks if they wish, and decides again from step 9. After the first wait the high wind is 60, still above the line. After the second it is 35, below the line, the triangle goes, the beacon is still, and Wen says: "It has dropped. 35 up high." Florence: "The high wind is 35. Kestrel is tested to 50." After a second wait, "Wait" is no longer offered, and Florence says why: "The wind is inside what we tested. There is nothing more to wait for."
    - **No-Go.** Imani says to the room: "No-Go for today. Make the rocket safe." People at the consoles breathe out and stretch; nobody is cross. On the capsule screen Zara gives a thumbs up. Imani, to the child: "No-Go is a real answer. The rocket is safe, the crew is safe, and Mars will still be there tomorrow." The picture fades through blue for 3 seconds to the same room at "05:40" with the words "The next morning" on the wall clock for two seconds. The balloon panel reads 5, 15 and 30. The five stations all show Go. Florence: "It is the next morning. The high wind is 30. Kestrel is tested to 50." The decision buttons are yellow, and "No-Go" and "Wait" are still offered; if the child presses either, Florence asks for the evidence as before and then says, truthfully: "The wind is inside what we tested, and every station is Go. There is no warning to wait for.", and the buttons return.
    - **Go while the high wind is above 50.** The clock starts again. The count runs from 50 to 10 in 10 seconds, quickly, with the tick. At 10, the clock stops by itself with a clunk and shows the red octagon and the words "Fail-safe: high wind beyond tested range." Nothing else happens. Kestrel stands on the pad. Imani, quietly: "The fail-safe stopped the count. After your drill, I wired the balloon into it." Florence, without blame: "Kestrel has never been tested in wind that strong, so its fail-safe stopped the clock. We are holding at T-minus 10." The buttons "Wait" and "No-Go" are offered, and "Go" is grey until the wind is 50 or below. The record keeps that the fail-safe stopped the count.
    - **Go when the high wind is 50 or below.** Step 12.

### Part four: the launch

12. **The room is asked once more.** Imani: "Test Director says Go." The five stations answer by themselves, quickly, one word each in turn, "Go", "Go", "Go", "Go", "Go", each with its teal circle, in 3 seconds. Outside, the first sunlight touches the tip of the escape tower.
13. **The last count.** The clock runs from where it stood to 10 at speed (4 seconds), and then the last ten figures are each one real second, very large on the wall: 10, 9, 8. All other sound falls away. At 6 the water under the pad starts and white steam spreads. At 3 the engines light, white and blue. At 0 the clock shows "Lift-off".
14. **Lift-off**, in three views, 12 seconds in all, with no button and Florence's box never empty. First, from the room, 4 seconds: the plume fills the lower window, the light of it floods the room and every face, the glass hums, Kestrel rises slowly past the window frame with the child's colour and patch and braces plain to see, and the room is on its feet. Second, from the launch lawn, low among the crowd, 4 seconds: the families from the earlier towns look up, the flags stir at last in the wash, the gulls are all in the air, and Kestrel climbs on a column of white steam lit pink by the sunrise. Third, from the beach, wide, 4 seconds: the trail curves up and away over the sea towards the place in the sky where the small red point was, and the tracking dish follows it. Florence, during the three views: "Lift-off." then "Kestrel is climbing straight and steady." then "The engines are burning cleanly. Compass is on course."
15. **Back in the room.** The pad is empty, blackened and steaming. People hug; Gus wipes his eyes with his cap; Priya permits herself a small smile; Wen is still looking up. Booster has slept through it. The radio crackles and the capsule screen shows Zara and Tomas, pressed back in their seats and grinning. Zara: "Kestrel is in space. Thank you for every test."
16. **The result, evidence first.** Imani takes the pinned card from the tray, or all of them if there were several decisions, and pins them in a row under the four cards on the Evidence Wall, each with the decision written on it and the reading at the time, for example: "05:42. High wind 95. Wait. Evidence: the balloon reading." and "06:22. High wind 35. Go. Evidence: the balloon reading." Florence says one sentence made from the same row, for example: "You waited twice while the wind was stronger than anything Kestrel had been tested in, and you said Go when it dropped inside the tested range." or "You said Go at 95, and the fail-safe stopped the count. Then you waited, and said Go at 35." There is no tick, dash or cross on this result. The row of cards is the result.
17. **Trying again and going on.** Two buttons. On the decision desk: "Run launch morning again". At the right end of the band: "Finish" (moving on). "Run launch morning again" returns to step 4 with the stations Go; waits and counts play at twice the speed and Florence says so. On a second or later run the warning is the replay warning described below, if it has been built. Earlier runs stay as their rows of pinned cards on the wall. The first run is written to the record at step 16 of the first run and never replaced.
18. **The end.** Florence: "Kestrel flew because it was tested, and because you stopped the clock when the evidence said stop." Button at the right end: "Play again" when opened by itself, or the words given by `?next`.

## The replay warning (built last, and left out without loss if time is short)

On a second or later run of launch morning, the warning at 52 is a different one: "Hatch sensor 2 is blinking." Hatch sensor 1 reads shut, the pad camera shows the hatch shut, and Zara says from the capsule that she can see the handle locked. Wait sends Tomas's hand to press the hatch, which changes nothing, because nothing was wrong. The evidence that covers a decision is hatch sensor 1, the pad camera or Zara's own eyes, and the decision it covers is Go. This run shows that looking closer can also end in Go.

## Discovery Points (each once only, through `base/points.js`)

- `count.review`, 5 points: the child has asked all five stations and has opened at least one card on the Evidence Wall to read it. Florence adds: "You went back to what the tests found."
- `count.compare`, 5 points: at the warning, the child has looked at both Tick's checklist and the balloon panel. Florence adds: "You compared what Tick checks with what the balloon measured."
- `count.justify`, 10 points: the child has pinned evidence that covers the decision it is pinned to. It can be earned at any decision of the first or a later run, including after an earlier decision that the evidence did not cover. Florence's sentence in step 10 is the acknowledgement.

## What each choice changes

- The stations' answers and the cards come from the child's own record of the four tests.
- The decisions decide what happens to the clock and when Kestrel flies: at 06:24 after two waits, or the next morning after a No-Go.
- On the base map: the pad is empty and scorched, the white trail stands in the sky, the lawn clock shows "Lift-off" and the time it happened, and the row of pinned decisions is on the Evidence Wall.

## The record

Field `count`: `{ fixes: [ station ... ], looked: [ thing ... ], decisions: [ { time, highWind, choice, pinned, covered } ... ], stoppedByFailsafe, launched: { day, time }, first: { choice, pinned, covered }, tries }`. Ready-made value: no fixes; decisions Wait with the balloon reading at 95, Wait with the Shake Test card at 60, Go with the balloon reading at 35; `stoppedByFailsafe` false; launched on day three at 06:24.

## Sounds

Quiet keyboards and a murmur; radio notes for each station's answer; the slow tick of the count; the two-note warning chime; the clunk of the hold; a soft squeak and rush for the balloon; the push of a pin into cork; in the last ten seconds, the tick alone; then the engines, swelling over one second, with the hum of the window glass, cheering from the room and the lawn, and the gulls; the tune at the end. No music in this level.

## The four counts expected

Presses that only move on: 2 ("Finish" and the last button). Decisions: 6 on the sample path (Wait and its pin, Wait and its pin, Go and its pin). Longest wait: 12 seconds (lift-off). First action: within 6 seconds.

## The sample path for `play.mjs`

Ask the five stations; open the Engine card; start the clock; at the warning look at the balloon panel, Tick and the Shake Test card; Wait, and pin the balloon reading; send up a balloon; Wait, and pin Wen's forecast, then pin the Shake Test card; send up a balloon; Go, and pin the balloon reading; lift-off; finish. The `--again` path starts from a record in which the bolt ring came loose (so that Priya says No-Go and "Fix it now" is used), says Go at 95 with Tick's checklist pinned, is stopped by the fail-safe, and then chooses No-Go and launches the next morning. A third path, `--nogo`, chooses No-Go at once.

## Names for `?at=`

`poll`, `not-ready`, `count`, `warning`, `look`, `decide`, `pin`, `balloon`, `failsafe`, `next-morning`, `liftoff`, `end`.

## Finished when

- Every sentence a station speaks and every card on the wall agrees with the record, for the ready-made record and for a record in which each test in turn was left unfinished.
- The clock never runs while the child is being asked to decide, and no path ends without a launch.
- The three windsocks on the balloon panel show the wind by how far they stand out as well as by figures, and the black line at 50 is plain.
- Dragging and click-then-click both work for pinning all seven things, and the tray never covers a decision button.
- The three decision buttons are grey and flat until step 8 and yellow from then on, and "Go" is grey after the fail-safe has stopped the count until the wind is 50 or below.
- Kestrel in the window carries the child's colour, patch, braces and four badges, and they can be seen as it rises past the window.
- Mars can be found in the sky before dawn, and no person in the room is hidden by a card, a bubble or the balloon panel.
- Florence never recommends a decision in any step.

## The three things most likely to go wrong

1. The room is a crowd of backs and small screens, and the child cannot tell who is who. Give each station a plain sign with its name on the console, turn each person fully round when asked, and keep the capsule screen large enough to read both faces.
2. Too many things come forward at once: a card from the wall, the balloon panel, Tick's list, a bubble. Bring one thing forward at a time, always to the same place in the upper middle of the picture, and send it back when the next is clicked.
3. The lift-off is brief or small. It is the reward of the whole game. Check all three views in pictures: the plume must fill the lower window in the first, faces must be large and lit in the second, and the trail must cross the whole sky in the third.
