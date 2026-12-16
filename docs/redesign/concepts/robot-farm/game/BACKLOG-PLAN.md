# Robot Farm: the plan for the playtest backlog of 12 December 2026

This plan answers every "Game 4" row of `docs/feedback/2026-12-12-games-4-6-improvement-backlog.txt` and applies the general rows to Robot Farm. It is a plan only. No game code was changed in writing it. An Opus builder carries it out without making design decisions; where the plan leaves a number to be tuned, it gives the target that the picture must meet.

The owner's rules bind every section. Florence is never wrong; Pip, Digby, Fern and Drip can be. There is no budget, coin, star or score. The game is played with a mouse on laptop screens of 1280 by 720 and 1366 by 768. A yellow fill is only for things that can be pressed, and only the most likely next press has the turning outline. Things that only tell have no outline, pill or box. Clocks show figures. Every sentence a child reads is written by the Sonnet writer: this plan says what each sentence must say, and any words in quotation marks are working names for the writer to replace.

## How this plan fits the shared plan

`docs/redesign/BACKLOG-4-6-SHARED-PLAN.md` is the plan for the parts that the three games share, and it was read in full before this plan was finished. This plan designs none of those parts. It uses the discovery module (shared section 1), the world map, its state and the title beat (section 2), the round button (section 3), the instruction module with `pages()`, `hold()` and `point()` (section 4), the one question sheet (section 5), and the short rules I1 to I9, D1 to D8, F1 to F5 and V1 to V7 (section 6), and cites them by those names. Where this plan and the shared plan differ, the shared plan wins, and the builder tells the main session.

In this plan an "instruction run" always means a run of pages in Florence's band made with the shared `pages()`: one or two sentences on each page, "Back", the dots and "Next", the picture not pressable while it shows, and "Skip the instructions" on a later play. The shared rule that no sentence a child needs is ever replaced by a timer (section 4.2) holds in every level: the builder goes through the 33 timed waits in Robot Farm's levels as the shared section 4.4 says and writes the list into `game/NOTES.md`.

## What was checked, and how

1. The code of the opening, the shared robots, people and toys, Training Table, Weed Hunt, Water Predictor, New Season Harvest and the Harvest Supper questions was read. Crop Doctor's opening words were read.
2. One live picture of Water Predictor as it opens was made at 1280 by 720 and measured. The three rear beds are each 13 pixels tall and the three front beds 24 pixels tall. This confirms the fault "rear beds hard to select".
3. The causes of the twitching robot, the flickering dog, the robot's face in two levels, and the fruit behind the cart were found by reading the code. They were not seen moving, because only single pictures were allowed. Each repair below therefore ends with a check that the builder must run.
4. The existing pictures of 8 and 9 December were looked at on contact sheets, and four at full size.

---

## 1. Faults in how characters move (backlog: visual QA, Critical)

### 1.1 Pip twitches when the game opens, and in every level where a robot stands near the camera

**The cause.** In `farm/alive.js`, `tick` tells every robot that is not busy to look at a point four metres along the pointer's ray, on every frame. In `farm/robots.js`, `lookAt3` turns that point into an angle with `atan2(d.x, d.z) * 1.4`, limited to plus or minus 1. In the opening Pip stands 2.7 metres from the camera, and in Training Table about 2 metres. The point four metres along the ray is therefore behind Pip, the angle is close to half a turn, and it jumps from one limit to the other whenever the pointer crosses Pip's middle. The eyes and the head snap from side to side. This is the twitch.

**The change, in `farm/robots.js`.**
1. In `lookAt3`, if the target is behind the robot (its local `d.z` is less than 0.15) the robot keeps its present look and does nothing.
2. Limit how fast the look may change: the eased look values `lookT.dx` and `lookT.dy` may move by no more than 2.5 units a second towards their target. A jump is then a glide.
3. Add `root.lookNow()` that gives back the present `dx` and `dy`, for the check below.

**The change, in `farm/alive.js`.**
1. In `tick`, the point a robot looks at is the point on the pointer's ray at the robot's own distance from the camera, moved 0.6 metres towards the camera. It is never four metres along the ray.
2. In `ANSWERS.robot.h`, remove the call to `lookAt3` with the point on the robot's own body. The robot looks at the camera when the pointer is on it. (The same fault was repaired for the people on 7 December and missed for the robots.)

**The same fault in Water Predictor.** `drip.userData.poke` in `levels/4-water-predictor/level.js` (near line 261) also looks at the point on Drip's own body. Change it to look at the camera.

### 1.2 The robot's face flicks in Training Table and Water Predictor

**The cause.** `root.lamp(s)` in `farm/robots.js` sets the "not sure" drawing of the face at once: the question mark appears, one eye moves by 3 percent of the screen's width and a brow line is drawn, with no easing. In Training Table `rideOne` calls `lamp()` and `lookAt3()` for each of 12 tomatoes in 11 seconds, and twice as fast on a repeat, so the face snaps between two drawings again and again. In Water Predictor `lampNow()` does the same each time a flag is moved.

**The change, in `farm/robots.js`.**
1. The face has a value `qk` from 0 to 1 that eases towards 1 when the lamp is "unsure" and towards 0 otherwise, over 0.25 seconds. The question mark's opacity, the eye's shift and the brow line are all drawn from `qk`. The face is redrawn only when `qk`, the look or the mood has changed by a visible amount.
2. A lamp state is held for at least 0.5 seconds before the face follows a new one. The lamp's own light may still change at once.

**The change, in `levels/1-training-table/level.js`.** In `rideOne`, Pip looks at the tomato once, when the tomato enters the arm's reach, and not again while it rides. On a repeat at double speed the face keeps the "sure" drawing unless Pip asks, so that it changes at most once for each tomato.

### 1.3 Biscuit the dog flickers when the game opens

**The cause.** In `farm/folk.js`, in `dog()`, the white blaze on the head has its front face at exactly the same depth as the front of the head box (both at 0.11). Two faces at one depth flicker, and the head's constant slow tilt makes it show.

**The change, in `farm/folk.js`.** Move the blaze 4 millimetres forward (its centre `z` from 0.08 to 0.084, or its depth from 0.06 to 0.068). Check every other small box on the dog, the hens and the people for a face that shares a depth with its parent, and move each one out by 4 millimetres. For the sitting dog, limit the tail's wag so that its lowest point stays 1 centimetre above the ground. In `hensTick` in `levels/0-opening/level.js`, ease the hens' turning by the shortest way round (wrap the angle difference into plus or minus half a turn).

### 1.4 One pass over every level (backlog: visual regression pass, release QA)

For each of the seven levels and the farm map, the builder writes one small script `twitch-check.mjs` in the level's folder. It opens the level, sweeps the pointer slowly across each robot, person and animal that is near the camera, and takes 12 pictures 120 milliseconds apart, cropped to that character. It also reads `lookNow()` at each picture. It passes when no look value changes by more than 0.35 between two pictures and no two pictures of a character at rest differ by more than a small share of their pixels (the builder sets the share from a first run on a character known to be still). The builder hands the commands to the main session to run, as agreed for the MacBook.

**The pictures that prove section 1.** A strip of 12 pictures of Pip in the opening while the pointer crosses it; the same for Pip in Training Table during the belt; the same for Drip while two flags are moved; one close picture of Biscuit's head from the front.

---

## 2. The opening and the farm map (backlog: arrival map, navigation, world entry)

The shared plan designs the world map, the travel, the round map button and what the map screen holds. Robot Farm uses them as they are. This section lists only what Robot Farm must do.

1. **City Streets on the map, shown as complete.** The shared plan found the cause: the world was built for the bus ride into City Streets and never draws that town, so in Robot Farm's opening City Streets is a sign that says "Finished" over open water. In `levels/0-opening/journey/flight.js` (line 49) the call to `buildWorld()` gains `streets: true`, and the hand-written list `done: ['eco', 'roads', 'sky']` is replaced by `worldState('robot').done` from the shared `world/state.js` (shared sections 2.2 and 2.3). The City Streets sign is moved to stand over the clock tower.
2. **The arrival and the flight.** The opening uses the shared title beat and arrival (shared sections 2.4 and 2.5) and brings its flight under the shared travel rules (section 2.6). Robot Farm keeps its own landing: the sky taxi comes down in the yard in the early morning, the cock crows, and Pip is waiting. The shared plan did not check whether Robot Farm's flight has a fault like the Power City tram's, so the builder samples the taxi's heading and the camera's heading along the flight and confirms that neither changes by more than 30 degrees between two samples 0.1 seconds apart.
3. **Music.** With the title beat, the first press comes before the world map, so the music is heard on the map and through the flight. The farm's morning air comes in as the taxi lands, as now.
4. **The round button.** It is the shared one (shared section 3.3), the same as in the other five games. The farm map keeps its row of small buttons (`mapBtns` in `game/game.js`), changed as the shared sections 3.4 and 3.5 say, and the "My discoveries" button is added to that row by the discovery module.

**The picture that proves it.** The world map at the start of Robot Farm with a record in which the three earlier games are finished; and the farm map with its row of small buttons.

---

## 3. Training Table (backlog: keep the blue tomato; add a third example)

The level keeps its two parts as they are. Part one is the red, green and brown tomatoes. Part two is Nell's Midnight tomato, the dark purple one that the owner calls the blue tomato. Nothing in part two changes.

### 3.1 After a result with mistakes, the next press is "Change Pip's examples"

At present, after the first result, the turning outline is on the button that moves on. When the result has any tomato in the wrong crate, the turning outline goes to "Change Pip's examples", and the button that moves on stays still. When the result has no mistake, the turning outline is on the button that moves on.

### 3.2 Part three: Kit's peppers. Its purpose: a lopsided book teaches the wrong clue

Parts one and two teach that a robot cannot know a kind of thing that is not in its book. Part three teaches something different: a book can be full and still teach the wrong thing, when all the examples under one heading happen to share something that does not matter.

**The story.** Kit brings a crate of sweet peppers and his own little book for Pip. Peppers on this farm are red, green or orange, and all three colours are good to eat. What matters is the skin: a smooth pepper is good, and a wrinkled pepper is too old. Kit made his book quickly: three red smooth peppers under "Good to eat" and three green wrinkled peppers under "Too old".

**What the child sees, step by step.**
1. Kit walks in with the crate and the book. An instruction run of two pages says what makes a pepper good, with `point()` on a smooth and a wrinkled pepper, and that Kit has already made a book.
2. The book of six pages lies open where Pip's book lay. The child presses "Start the belt". This is the turning outline.
3. Eight peppers ride the belt: two red smooth, one green wrinkled, two green smooth, one red wrinkled, one orange smooth, one orange wrinkled. Pip sorts by colour and is sure every time. Five of eight are right. Two good green peppers go to "Too old" and one wrinkled red pepper goes to "Good to eat". Kit's face falls.
4. The result shows the three wrong peppers with the teal dashed ring of rule F3. Clicking one opens Pip's match card, which shows the pepper beside the page Pip thought it was most like. The card must let the child see for themselves that the two share a colour and not a skin.
5. Florence asks what all the pages under "Too old" have in common, apart from being wrinkled. She does not say the answer. The turning outline goes to "Change Pip's examples".
6. A crate of eight spare peppers stands by the book: two green smooth, two red wrinkled, one orange smooth, one orange wrinkled, one red smooth, one green wrinkled. The child clicks a page and then a pepper to swap it. The child may swap as many pages as they like; the book stays at six pages. Clicking a swapped page puts Kit's pepper back, and a small still button puts the whole book back as Kit made it (rule I8).
7. The child starts the belt again. It runs at double speed. With one green smooth pepper under "Good to eat" and one red wrinkled pepper under "Too old", Pip gets eight of eight, and that includes the orange peppers, which were never in the book. With only the green smooth pepper added, Pip gets seven. With only the red wrinkled pepper added, Pip gets six.
8. After any result the child may change the examples again or go on. A result of eight ends with Kit's cheer, and Florence says in one sentence what the new book lets Pip look at.

**How it is built.**
- `farm/produce.js`: add a pepper in three colours with a smooth and a wrinkled skin. Orange, not yellow, because yellow is kept for buttons. The wrinkles must be plain to see at the size of a book page (deep dark creases and a slumped shape), because the child has to see the skin for themselves.
- `farm/brain.js` and the level's data: peppers use the table's present weights (colour 5, size 1, skin 2), so that colour wins in Kit's book and the skin decides once both colours stand under both headings. The builder adds the pepper cases to `brain-check.mjs` and must see exactly the four results named in step 7 and step 3 (five, six, seven and eight of eight). If the numbers do not come out, the builder stops and reports; the builder does not change the weights of parts one and two.
- `levels/1-training-table/level.js`: part three follows `goPurple`'s pattern (`nellBrings`, `startPages`, `runBelt`, `showResult`), with Kit in Nell's place and the swap in place of adding pages.
- The record gains `table.peppers: { first: { right, wrong }, last: { right, wrong }, swapped: [ids], tries }`. This is an added field; the record's name does not change.

**The words needed (the Sonnet writer writes them).** What makes a pepper good. That Kit made a book. The two headings. Kit's reaction to the first result. The match card's sentence for a pepper sorted by its colour. Florence's question about what the "Too old" pages share. The label of the spare crate. Florence's sentence for a result of six or seven (what is still missing, without naming the pepper). Florence's sentence for eight. Kit's cheer.

**The pictures that prove it.** Kit's book open; the first result with three rings; the match card for a good green pepper; the book after two swaps; the result of eight with the orange peppers in the right crates.

---

## 4. Weed Hunt (backlog: robot view, task and choice; muddy crops; the review loop; all Critical)

### 4.1 The decision about muddy crops

Mud stays, and it becomes the case that every child meets on purpose. At present a child can finish the level without ever tagging a muddy plant, and the mud is too faint to see: in the pictures of 8 December the muddy plants look green. The level is rebuilt in two stages so that the mud is the lesson, and the mud is painted so that nobody can miss it.

### 4.2 An instruction run of three pages before the field

1. What Digby does: it rolls along a row and, for each plant, either leaves it or pulls it up. While the page shows, Digby does each once on two plants, in a loop.
2. What a tag is: the child shows Digby which plants are crops and which are weeds. The two tags are shown as pictures: a green stake with a plant standing ("Keep it") and a brown stake with a plant lying on the soil ("Pull it up").
3. What Digby's eye is: a window that shows a plant as Digby sees it, in big squares of colour. The page says that Digby compares each new plant with the tagged plants, and `point()` rings the window.

### 4.3 Stage one: the sunny plants

1. The field shows its three places in words over the ground: shade, mud and sun. These are white words with a dark edge and no box.
2. Only the six sunny plants of the two tagging rows, and Mina's pumpkin, can be tagged. They have the pressable look. The plants in the mud and the shade are dimmed a little and do not respond to a press, apart from their toy wobble.
3. The window "What Digby sees" is on the screen from the start, at full size and not scaled down, beside Florence's band. It shows the plant under the pointer. This replaces the eye that appeared only after a tag was placed.
4. The child clicks a plant. Two large buttons appear by it, each with its picture and its words: "Keep it" and "Pull it up". Under the buttons one line says what Digby will do with plants that look like this one. A tagged plant can be clicked again to change or remove its tag. This is the undo.
5. A plain line of words says how many of the six sunny plants are tagged. It has no pill. When at least four are tagged, "Send Digby" has the turning outline.
6. Digby works both test rows. In the mud Digby pulls up the muddy carrots, lettuce and kale, sure each time.

### 4.4 The result, and the second look (the review loop)

1. The result opens with what happened in the mud: the camera settles on the muddy end of the test rows, where the pulled crops lie. Florence says how many plants Digby got right and that some need a second look. She does not say why.
2. Each plant that Digby treated wrongly has the teal dashed ring of rule F3 and is pressable. The first of them has the turning outline. The red rings round the holes, which the pictures of 8 December show, are removed, because red is not used and a ring must mean one thing. A line of words counts the plants that still need a second look.
3. Clicking a ringed plant opens the match card: the plant as Digby saw it, beside the tagged plant that Digby thought it was most like, with the tag that plant carries. The card's sentence says what Digby saw. For a muddy crop the child sees a brown and green mosaic beside a brown-leaved weed. The card never says which plant to tag.
4. When the child has opened at least one card, the turning outline moves to "Change the tags". "Finish" is still there and stays still. With 14 of 18, the child therefore always sees where the four wrong plants are, can find out why for each, and is never told the answer.
5. In the tagging view the wrong plants of the test rows keep their teal rings, so the child can see that the mistakes lie in the mud and the shade.

### 4.5 Stage two: the mud and the shade

1. The plants in the mud and the shade of the tagging rows are now pressable. The child has six tags left.
2. The window "What Digby sees" shows each muddy plant as the pointer passes. A muddy lettuce and a dock look alike in the window; in the field the child can see the leaf shape under the mud.
3. The child sends Digby again. The run is at double speed. Tagging three muddy crops "Keep it" saves the muddy crops. Tagging the shaded weeds is the extra discovery and is never asked for.
4. The result compares the two runs in one line of words and keeps a small picture of the first result. A result with every plant right is said plainly to be complete. A result with mistakes offers the second look again, as often as the child likes.

### 4.6 How it is built

- `levels/2-weed-hunt/level.js`: a `stage` value (1 or 2) decides which plants take a press; `eyeCorner` shows the window at full size from the start and follows the pointer; `showResult` leads with the mud and puts the turning outline on the first ring, then on "Change the tags"; `changeTags` keeps the rings in the test rows; `whyWords` no longer needs the sentence "None of your tagged plants was muddy", because the card shows the nearest tagged plant.
- `splashMud`: the mud must be plain at the plant's size in the field. Cover the lower two thirds fully in dark brown, add three or four dark splashes on the upper leaves and a brown puddle on the soil under each muddy plant. The builder checks one picture of the field at 1280 by 720: a person who is not told must be able to point to the muddy plants.
- The results must still come out as the brief gives them: with the six sunny tags only, 11 of 18 with the muddy carrots, lettuce and kale pulled, the shaded thistles and bindweed left and the pumpkin pulled if it was not tagged. The builder proves this and the stage-two results in the level's brain check.
- The record gains `weeds.firstTags` (the tags of the first run) and `weeds.firstWrong: [{ row, col, did }]`. The questions at the supper use them (section 9).

**The words needed.** The three pages. The names of the three places. The two buttons and the line under them (one for a crop, one for a weed). The caption of Digby's window. The count of tagged plants. Florence's opening of the first result. The count of plants that need a second look. Match-card sentences for: a muddy crop pulled, a shaded weed left, the pumpkin pulled, and a plant Digby was not sure of. Florence's invitation to stage two. The line that compares the two runs. The sentence for a complete result.

**The pictures that prove it.** Each of the three pages; stage one with a plant chosen and both buttons showing; the field with the mud plainly visible; the first result with the rings and the count; a match card for a muddy lettuce; stage two with the rings still in the test rows; the second result.

---

## 5. Water Predictor (backlog: bed targeting, early-morning watering, Drip's Diary, rain; three Critical)

### 5.1 The beds are large enough to click

**The cause.** The camera of the second proud round sits at height -1.1, level with the top of the upper terrace, so the soil is seen edge-on. At 1280 by 720 the rear beds are 13 pixels tall and the front beds 24.

**The change.** A new working view between the two earlier cameras. The builder starts from eye `[18.5, 3.4, 45.0]`, look-at `[18.5, -2.7, 24.5]`, field of view 46, and tunes it until all of these are true at 1280 by 720 and at 1366 by 768:
1. The soil of each rear bed is at least 240 pixels wide and 55 pixels tall, and of each front bed at least 380 wide and 110 tall.
2. There is a clear strip of grass or wall at least 20 pixels tall between the two rows.
3. All six name boards can be read in full, and no board, flag or person covers any part of another bed's soil.
4. Drip, Nell and Kit stand at the front corners, outside the beds. They are met large in the level's opening view and its closing view, which keep the low camera.

**One way to choose a bed.** The six yellow flag buttons that float over the beds are removed. The whole bed is the target: the hit box stays as generous as it is, the bed's wooden frame lifts and brightens under the pointer, and the first bed the child should try has the turning outline round its frame. Clicking a bed opens that bed's panel in the band under the picture. The panel holds the bed's name, what the soil probe read if the bed was probed, Drip's flag in words, and two buttons: "Water it tomorrow morning" and "Do not water it". The flag in the bed changes when the child presses one. Pressing the other button is the undo.

### 5.2 Drip waters in the early morning

At present Drip waters in the dark and the caption says so. Change `night()`:
1. Dusk falls in 1 second. On Sunday the rain falls now, in the evening, on the beds the forecast named.
2. The night passes in 1.5 seconds with nothing happening. The digital clock runs to 06:00.
3. Dawn. In the first light, with long shadows and no lamp beam, Drip rolls along the beds and waters each bed that has a blue flag. This takes about 3 seconds.
4. The day runs on to 16:30 in 1.5 seconds, and the result shows.

The first time, Nell says once why the watering is done early: less of the water is lost to the hot sun. The sentence `made.night` is replaced. The whole passage is shorter than it is now.

### 5.3 Drip's Diary: who does what

The level must make three things plain: what Drip watches, what Drip predicts, and what the person decides.

**The chain, shown as steps the child can see.** When the level opens, an instruction run of three pages shows it once, with `point()` on Drip, on the diary and on a flag in turn: Drip looks at the soil and at tomorrow's forecast; Drip finds the day in its diary that is most like it; Drip plants a flag that means "water", "do not water" or "I am not sure"; a person decides. The third page is a `tryIt` page: the child clicks one bed and its panel opens. After the run, each time the child opens a bed's panel, the panel shows that same chain for that bed in one line of small pictures, with the diary day that Drip matched ringed in the diary.

**The diary.** Each cell of the diary means one of three things, and the diary carries a key in words: this bed needed water that day, it did not, or it is not in the diary yet. The borders in the colour of the bed's frame are shown only while the paint pot is in use. The soil bars are removed from the diary; the soil reading lives in the bed's panel.

**Why Drip is useful.** On Saturday the child probes beds by hand, and it is slow. If the child hangs the soil probe on Drip, then on Sunday Drip has probed all six beds itself before the child begins, the readings are already in the panels, and Drip has planted flags on every bed it is sure of. The child spot-checks any bed and decides only the beds where Drip's flag says "I am not sure". If the child did not hang the probe on Drip, the child must probe by hand again on Sunday. Nothing is said about it; the child feels the difference. The paint pot (Kit's idea) stays as it is: it is the tempting choice that teaches Drip a clue that does not matter.

**The hand-off in words.** Florence's sentence on Sunday must say that Drip has done the looking and the predicting, and that the child decides the beds Drip is not sure of and may change any flag.

### 5.4 The rain is shown on the beds before the decision

At present the rain cloud first appears at dusk, after the decision, and the forecast change takes the first press of "Let tomorrow come".

1. On Sunday Florence's hand-off sentence asks the child to look at Drip's flags, and "Let tomorrow come" is not offered until the child has opened the panels of two beds. The forecast changes at the moment the child opens the second panel. It is therefore caused by a press, as the shared rule asks, and it never uses up the press of "Let tomorrow come".
2. At that moment the forecast sign flips, a soft chime plays, and a grey cloud drifts in and stays above beds 5 and 6. Its shadow lies on those two beds, a few drops fall on them as a preview, and a thin white line joins the forecast sign to the cloud for 3 seconds. The other four beds stay in the sun.
3. Florence says what the picture means, with the shared `hold()` and a "Next" button: rain is forecast this evening for the two beds under the cloud. The forecast is in words first (rule D6). Nothing says what to do about it.
4. Drip's flags on beds 5 and 6 change to "I am not sure" if no day in the diary had rain, and the two beds' frames get the turning outline in turn.
5. "Let tomorrow come" always does what it says.

### 5.5 Less on the screen

Remove the reading pills that float over the beds (the reading is in the panel). The forecast is one sign in the picture with a picture of the weather and its words. The clock shows only during the passage of the night and morning. Flags are explained once in words on the instruction run's second page, and their meaning is repeated in each bed's panel.

### 5.6 How it is built

All in `levels/4-water-predictor/level.js`: `CAM`; the hit boxes and a hover state for the bed frames; a new band panel in place of the flag buttons (`flagClick`, `bedClick`, `probe`, `choosePress`); `armRain` and `rainNow` moved off `goPress`; `night()`; `diaryNow`; `signNow`; and the words `W`. The record gains `water.sundayUnsure: [beds]` and `water.rainMoved: [beds]`.

**The words needed.** The three instruction pages. The diary's key. The panel's labels: the soil reading in words (wet, damp, dry), Drip's three flags in words, and the two buttons. Nell's sentence about the early morning. The new caption for the night and morning. Florence's sentence for Sunday's hand-off, in two forms (with the probe on Drip, and without). Florence's sentence when the forecast changes. Drip's "I am not sure" for a rainy day it has never seen.

**The pictures that prove it.** The working view at both screen sizes with the measured sizes of all six beds written beside it; a rear bed under the pointer with its frame lifted; a bed's panel open; Drip watering at dawn with the clock at 06:00; the diary with its key; the moment the forecast changes, with the cloud over beds 5 and 6 and the line from the sign; Sunday with the probe on Drip.

---

## 6. Crop Doctor (backlog: keep; polish only the first prompt)

Nothing in the level's play changes. Only the opening changes.

At present the first prompt is four sentences at once: who Fern is, what the green lamp means, what to do with the magnifying glass, and that a choice follows. It becomes an instruction run of two pages. The first page says who Fern is and what her two lamps mean, with `point()` on her lamp. The second is a `tryIt` page: the child moves the magnifying glass over the leaf, and the page says that a choice of what to do with the plant follows. When the run ends, the turning outline is on the leaf under the magnifying glass and nowhere else, and Florence's band holds one short sentence. The three choice buttons stay still until the child has moved the glass over the leaf once.

Section 1 applies to Fern as to the other robots. The file is `levels/3-crop-doctor/level.js` (`W.open` and the level's start).

**The picture that proves it.** Each of the two pages, and the first moment after them.

---

## 7. New Season Harvest (backlog: the start glitches; fruit piles behind the cart; Critical)

### 7.1 Fruit lands behind the cart

**The cause.** In `pickApple` in `levels/5-new-season-harvest/level.js`, the place where an apple will land is worked out once, in the world, when the throw begins: `trolley.localToWorld(trolleySlot(...))`. The trolley is moving at about 2 metres a second on the first run and about 4 on a repeat. In the 0.3 seconds of the flight the trolley has rolled on by 0.6 metres or more, which is further than the crate is long. The apple arrives where the crate used to be, at the crate's height, and is then fixed to the trolley there. So the apples hang in the air behind the cart and trail after it. The reach to Pip's hand has the same fault: the hand has moved on by the time the apple gets there.

**The change.**
1. `arc()` takes a function that gives the target afresh on every frame. For the hand it is `grip()`, and for the crate it is the slot's present place in the world. The apple therefore always lands in the crate.
2. When it lands, the apple is fixed to the crate at the slot's own place, not at wherever it happens to be.
3. `trolleySlot` is checked against the crate's inside: every slot must lie inside the crate's walls, and the lowest layer must rest on the crate's floor. The builder reads the crate's size from `orchard.js` and adjusts the three numbers of the slot if any apple would sit on the rim or float.

### 7.2 The opening and the start of the run

**The likely causes, from the code.** They were not seen moving, so the builder confirms each with the picture strip below before repairing it.
1. Every apple within 0.55 metres of Pip's starting place is picked on the very first frame of the run, so several apples fly at once and Pip's arm is told to reach several times at once.
2. Each pick starts its own 0.25-second movement of the shoulder and reads the shoulder's angle at that moment as its rest. When picks overlap, a second pick reads a half-raised arm as its rest, and the arm jumps and does not come back to the same place.
3. `openStart` sets the arm's angle to -1.8 at once, and `runRow` cuts the camera and puts Pip and the trolley back at the start in one frame.
4. The fault of section 1.1, because Pip is close to the camera in the row view.

**The change.**
1. Pip starts 0.8 metres before the first tree and rolls in, so the first apple comes a moment after the run begins and the apples come one after another.
2. The arm has one driver: a single "reach" value that each pick raises and that falls back to a fixed rest angle. No pick reads the present angle as its rest.
3. The arm is raised by an eased movement of 0.4 seconds when the level opens.
4. On a repeat, the screen dips to dark for 0.25 seconds while Pip, the trolley and the apples are put back, so nothing is seen to jump.

### 7.3 The check

A strip of 12 pictures over the first 2 seconds after the level opens, and another over the first 2 seconds of the first run; then a picture after the fourth apple has landed and one at the end of the run, both from the side of the trolley, showing every apple inside the crate. The same two pictures on a repeat run at double speed.

---

## 8. Discovery points for Robot Farm

The module, the glass in Florence's band, the note that rises, the discovery book and the fact card are the shared plan's (section 1). Robot Farm supplies the ledger `farm/discoveries.js` in the form of the shared plan's section 1.1, and each level calls `glass(DISCOVERIES)` once and `found(DISCOVERIES, id, { at })` at the moments below. The opening and the Harvest Supper award nothing. The points add up to 100.

For each event the Sonnet writer writes `why` (what the child did, in the past tense, beginning "You") and `clue` (where to look again, never the answer). The reason below says what `why` must say.

**Training Table (level 1).**
1. `table.why`, 5, notice. Awarded the first time the child opens Pip's match card for a tomato that Pip put in the wrong crate or asked about. `at` is that tomato. Reason: you looked at which page Pip thought the tomato was most like.
2. `table.missing`, 5, test. Awarded when the child has added a page of a kind the book did not have, has run the belt again, and at least one tomato that was wrong or asked about is now right. `at` is the new page. Reason: you gave Pip an example of a kind it had never seen and tested it.
3. `table.lopsided`, 10, improve. Awarded when, in part three, the child has swapped pages and the peppers' result is better than with Kit's book. `at` is the book. Reason: you changed a book that had taught Pip to look at colour.

**Weed Hunt (level 2).**
4. `weeds.why`, 5, notice. Awarded the first time the child opens the match card of a plant that Digby treated wrongly. `at` is that plant. Reason: you looked at what Digby saw.
5. `weeds.shade`, 5, test. Awarded when the child has tagged a plant in the shade and sent Digby again. `at` is the tagged plant. Reason: you tested whether Digby knows a plant in the shade.
6. `weeds.mud`, 10, improve. Awarded when a later run pulls up fewer crops than the first run. `at` is the muddy end of the test rows. Reason: you showed Digby a muddy crop, and it stopped pulling them up.

**Crop Doctor (level 3).**
7. `doctor.look`, 5, notice. Awarded when the child wipes the leaf of plant C, or turns over a leaf and finds something on its underside. `at` is the leaf. Reason: you looked closely and found what the marks really were.
8. `doctor.compare`, 5, test. Awarded when, on the leaf Fern is not sure of, the child has looked at two or more of the three cards before choosing. `at` is the cards. Reason: you compared the leaf with more than one cause.
9. `doctor.revise`, 10, improve. Awarded when the child uses "Change what you did" after the three days, and the second result has less spread and waste than the first. `at` is the row of plants. Reason: you changed your mind after seeing what happened.

**Water Predictor (level 4).**
10. `water.soil`, 5, notice. Awarded when the child has probed the soil of two beds, or on Sunday has opened the panel of a bed where Drip was not sure. `at` is the bed. Reason: you looked at the soil before deciding.
11. `water.compare`, 5, test. Awarded when, in a result, the child opens the panel of a bed that came out thirsty or flooded and so sees Drip's flag beside what happened. `at` is the bed. Reason: you compared what Drip predicted with what happened.
12. `water.rain`, 10, improve. Awarded when, after the forecast changes, the child changes the flag of a bed under the cloud and that bed comes out well. `at` is the cloud. Reason: you changed the plan when the weather changed.

**New Season Harvest (level 5).**
13. `harvest.why`, 5, notice. Awarded the first time the child opens the match card of a ripe apple that Pip threw on the heap. `at` is the apple. Reason: you looked at why Pip threw a good apple away.
14. `harvest.test`, 5, test. Awarded when the child has chosen one of the ideas and run the row again. `at` is Pip. Reason: you tested an idea in the new season.
15. `harvest.update`, 10, improve. Awarded when a later run gets more apples right than the first run. `at` is the truck's crates. Reason: you gave Pip what it needed for the new season.

**The fact card.** The design document gives the fact: plants can show that they are short of water through the temperature of their leaves before they visibly wilt. The writer writes the title and 40 to 60 words. The picture, in block style, is a tomato plant in a bed with one leaf shown warmer in colour than the others and a small digital thermometer beside it. `harvest-supper/level.js` calls `factCard()` after the three questions and before the farewell, as the shared plan says.

**The child who gets it right first time.** As the shared section 1.4 says, each "improve" event is also awarded at the moment a first result is already the best one (eight of eight peppers after the child's first swaps, no crop pulled, no spread and no waste, both rain beds well, every apple right), so that careful play is never worth less than a mistake and a repair. Each "test" event is awarded when its result is on the screen, not when the button is pressed.

**Rules the builder keeps.** No event is awarded by a question at the supper, by speed or by repeating. Every event can be reached on a second play from the farm map. Nothing reads the total. The builder adds a check, `discoveries-check.mjs`, that plays each level's shortest path to each of its three events through `window.farm` and confirms that `found()` gave true once and false after.

---

## 9. Harvest Supper: the questions (backlog: quiz layout and personalised questions, Critical)

### 9.1 Layout

The shared plan gives one sheet of paper that holds the question, the evidence, the three answers and Florence's reply (shared section 5). Harvest Supper uses it, and `supper.css` loses its own rules for the places of the question's parts and keeps only its dressing. The writer keeps each reply to 60 words and each hint to 30, as the shared plan asks. One thing must be handed to the shared builder: the sheet's small line "Question 1 of 3" must count the questions that are really asked, because this plan can leave a question out.

### 9.2 Each question is about what this child did

The fault in the backlog is real. Questions 1 and 2 use fixed scenes because the record stored only counts, so a child was asked about a muddy lettuce they had never tagged. With the new fields in the record (sections 3.2 and 4.6) each question is built from the child's own play. Each question has a short ladder of forms; the first form whose condition is true in the record is used. If no form is true, or the level was not played, that question is left out and Florence asks fewer questions. A question is never invented.

Every form keeps the standard of `docs/redesign/QUIZ-RETHINK-BRIEF.md`: it can be answered from the evidence on its own screen, its three answers are a real decision, and none is silly.

**Question 1, from Training Table.**
- Form A, used when the child's first belt had a tomato in the wrong crate. Evidence: the child's own first book and that tomato, with Pip's green lamp. The question asks why Pip was sure and wrong. The three answers are three beliefs a child could hold: the closest page in the book carried the other heading (right, and the panel shows that page beside the tomato); no page in the book was anything like it; the book had too many pages. Florence's reply ends with what the child's later book did.
- Form B, used when the child played part three. Evidence: Kit's six pages. The question asks what Pip had learnt to look at from Kit's book. The answers are colour, skin and size.
- Form C, used when Pip only asked. Evidence: a tomato Pip asked about and the child's first book. The question asks why Pip asked. The answers: no page was close to it (right); two pages with different headings were equally close; Pip always asks about the first tomato.

**Question 2, from Weed Hunt.**
- Form A, used when the child's first run pulled up a muddy crop. With the new two stages this is true for every child who plays the level. Evidence: the child's own first tags, drawn as small plants with their stakes, and the muddy crop as Digby saw it. The question asks which tagged plant Digby thought the muddy crop was most like. The three answers are picture cards of three of the child's own tagged plants: the one Digby's brain names (worked out by `brain.js` from the child's tags), the clean crop of the same kind, and one other. Florence's reply ends with what the child's mud tags changed, or says that the book still has no muddy crop.
- Form B, used for an older record without first tags, when the pumpkin was pulled. Evidence: the pumpkin and the child's tags. The question asks why Digby pulled it up. The answers: no tagged plant was a pumpkin, and the closest was a weed (right); the pumpkin was too big; Digby pulls up anything orange.
- If neither is true, question 2 is left out.

**Question 3, from New Season Harvest.** The first run is the same for every child, so the present question is already about what this child saw. It stays, and its evidence is drawn from the child's own first result. Its words must say "your first harvest".

### 9.3 How it is built

`levels/6-harvest-supper/quiz.js` (`questions`, `ev1`, `ev2`) and `debrief-record.js` (the two ready-made records gain the new fields). The shared `debrief/` code is not changed by this builder. `quiz-check.mjs` is extended to run each form with a record made for it, and to confirm with `brain.js` that the answer marked right is the one the robot's brain gives.

**The words needed.** For each form: the question, three answers, two hints, the clue, and Florence's reply with its personal ending in each case of the record. The writer follows `docs/redesign/QUIZ-WRITER-BRIEF.md`.

**The pictures that prove it.** Each form of questions 1 and 2 with a record made for it, and the supper with a record in which Weed Hunt was not played (two questions only).

---

## 10. The general rows, applied to Robot Farm

**Instructions the child moves through.** Instruction runs made with the shared `pages()` are used in exactly these places: Weed Hunt's three pages (4.2), Water Predictor's three pages (5.3), Crop Doctor's two pages (section 6), the two pages that open part three of Training Table (3.2), and the openings of Training Table part one, of part two and of New Season Harvest wherever the first words are longer than two sentences (the builder counts and splits them into pages of one thing each, without new words). Each run has its own `seen` name (`robotfarm.table.told`, `robotfarm.weeds.told` and so on). Every other sentence that reports what happened and is now followed by a timed wait becomes a shared `hold()`.

**Click, hold or drag (rules I1 to I9).** Every action in Robot Farm is a click, or a click and then a click. The builder lists every place where the code expects a drag or a held button (the magnifying glass and the wipe in Crop Doctor are the likely ones), makes sure each also works by clicks (rule I3), and makes sure its instruction names the action with its plain verb (rule I2).

**Progress and undo.** Each place where the child sets several things shows a plain count in words (pages in the book, tagged plants, beds decided, plants with a plan) and lets the child take back the last thing by clicking it again. These are given in sections 3 to 5; Crop Doctor already has "Change what you did".

**Counters, clocks and status colours (rules D1 to D8).** Anything that shows a number or a colour without words is either given words or removed. Remove: the reading pills and the soil bars in Water Predictor, and the frame-colour borders in the diary outside the paint pot. Give words: the strip of earlier tries in Training Table and New Season Harvest (each try is named by what the child changed), the tag count in Weed Hunt, the lamps of every robot (each level's first card or first sentence says what green and amber mean), and the boards in the orchard result. The clock in Water Predictor shows only while time passes.

**Feedback and recovery (rules F1 to F5).** After any result with mistakes, in every level, the mistakes carry the teal dashed ring and are pressable, the first has the turning outline, and the button that goes back to change things gets the turning outline once one has been opened. The button that moves on never has the turning outline while there are unopened mistakes. This is the rule of 3.1 and 4.4, applied also to Crop Doctor's result after three days, Water Predictor's two mornings and the orchard result.

**Pacing: 35 purposeful minutes.** The target for each part, at ordinary speed and reading at a child's pace: opening 2 minutes, Training Table 6, Weed Hunt 6, Crop Doctor 5, Water Predictor 6, New Season Harvest 5, Harvest Supper 5. The builder adds a time stamp to each level's play script at each step and reports the time each level takes with waiting removed. Where a level is over its target, the builder shortens passages in which the child only watches (the belt on a first run to 9 seconds, Digby's rows to 8 seconds each, the three days in Crop Doctor to 5 seconds, the night and morning to 7 seconds) and reports it. The builder does not remove a step.

**Release check before the next playtest.** The routes A to J of the shared section 7, and the shared visual pass V1 to V7 on a contact sheet for each level. Robot Farm adds its own checks: the twitch check of 1.4, the brain checks of sections 3 and 4, the discovery check of section 8 and the question check of 9.3. The main session runs the commands on the MacBook and looks at the sheets.

---

## 11. Questions for the owner

1. **The third example in Training Table.** The plan adds Kit's peppers, where a book with only red good peppers and green old peppers teaches Pip to look at colour. I recommend it, because it teaches something the tomatoes do not. It adds about two minutes. The other choice is a shorter third round of tomatoes with a new colour, which would repeat the lesson of the blue tomato.
2. **Mud in Weed Hunt.** The plan keeps the muddy crops and rebuilds the level in two stages so that every child meets them. I recommend this over removing the mud, because the mud is the level's best lesson and the supper's second question depends on it.
3. **A question may be left out at the supper.** When a child did not play a level, or nothing in their play fits a question, the plan asks two questions and not three. I recommend this over asking about something the child did not do.
4. **Drip probes the beds itself on Sunday.** This happens only if the child hung the soil probe on Drip. I recommend it, because it is the plainest answer to "what is Drip for?". It makes Sunday quicker for those children.
5. **Six minutes more for the whole game.** Kit's peppers, the two stages of Weed Hunt and the instruction pages add time, and the plan pays for it by shortening the passages where the child only watches, to reach 35 minutes. I recommend this. If you would rather keep the game shorter, the part to leave out is Kit's peppers.

Touch is not planned for, because the owner has not answered that point and mouse only stands.

---

## 12. The order of work

1. The shared robots, people and toys (section 1.1 to 1.3), because every level uses them. Then the twitch check of the opening.
2. Water Predictor's camera and bed panel (5.1), then the morning watering, the diary and the rain (5.2 to 5.5). These are three Critical rows.
3. Weed Hunt (section 4), with the new fields in the record.
4. New Season Harvest (section 7).
5. Training Table: the rule of 3.1, then part three (3.2), with the new field in the record.
6. Crop Doctor's opening (section 6).
7. The ledger `farm/discoveries.js` and the calls in the five levels (section 8), once the shared module exists.
8. Harvest Supper's questions (section 9), once the shared quiz panel exists and steps 3 and 5 are done.
9. The opening and the map (section 2), once the shared world map and map button exist.
10. The general rows (section 10), the Sonnet writer's words for everything above, and the release check.

Steps 2 to 6 touch different folders and can be given to different builders at the same time, after step 1 is done. The words are asked for in one batch for each level, when that level's screens exist with working names.
