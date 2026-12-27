# Mars Base: the proud test of the whole game, and the plan that follows from it

Written on 24 December 2026 by a design agent who did not design or build this game and was given no opinion of it. The judgement is made from pictures and files only; nothing was played. Where this file differs from a brief, this file wins, and `../../mars-chapter/AGREEMENT.md` still wins over this file. The builder carries each item out exactly and makes no design decisions of its own. Where an item says "prove first", the builder makes that one picture, checks it against the conditions written beside it, and only then goes on.

All places are given in pixels of the page at 1280 by 720, where the picture is 1280 by 570 above Florence's band. Picture names such as `05-two-brains` mean the file of that name in the level's newest sample folder (the folders are listed in section 6).

## 1. The proud test

1. **Is it long enough?** Yes. An opening, five mini-games that are each eight to ten minutes of real work, a final challenge with a clock, nine minutes of building and a closing make a full hour, and probably a little more. Nothing should be added for length. If a class runs over, the third hunt of Sensor Hunt and "Play another storm" are already optional.
2. **Does it need more activities or scenes?** No. The nine parts are nine different pictures and at least six different kinds of play: testing an instrument by hand, turning junctions, running a day on a strip, walking a chain backwards, sending repairs against a clock, and reading a board of fifteen tiles. That is the record's own demand that the mini-games must not feel like five versions of one worksheet, and it is met. What is missing is finishing, not content.
3. **Am I proud of it?** Of the middle, yes, and I would show Sensor Hunt, Data Pipes, Fault Chase and The Night Fault to the owner today. Of the whole game, not yet. A child still reads "[W300]" in the Storeroom at the turning point of the final challenge and "[S1: asks once...]" on the slip after "Replay Mission". The base view, which is the child's home between the parts, says a sentence about the past and does not say where to go, and its nine yellow plates carry no names. The studio shows the child's first rooms about 60 pixels wide in a very large empty plain. The result of the storm puts a tick for "Air, heat and water" under a gauge that still shows a red 3 with a warning triangle. The Mission Debrief reads the night before the storm. The title is haze with hard edges. Each of these is small to mend, and none is a fault of the idea.
4. **Am I impressed by the experience?** Yes, more than by most games of this chapter. The 21 on the wall beside the 9 on the child's own tester while Idris's breath shows; the heat triangle falling out of an open pipe end while the porthole shows the cold room; Scoot watering Gerald until the saucer floods because a probe lies on the rim; two brains side by side that were both told "power: 0"; and the dawn with the rooms lighting from west to east are five moments a child will talk about. Wrong Brain is the driest part (three jobs at one table with charts), and the studio does not yet impress, for the reason in answer 3.

I cannot judge movement, sound, the feeling of the running clock or the speed of the studio with thirty pieces. A person must still play the game.

**Against the standing rules.** Florence is never wrong, incomplete or unsure in any sentence I read: every mistake belongs to a sensor, a pipe, a brain card or Keeper. Every clock is digital. Every drag also works as two clicks. The game follows its Part 2 record, including time pressure, storms that can be lost and repairs that make things worse. The faults against the rule on pressable things are F6, F7 and F5 below.

## 2. The faults, in order of weight

### F1. Two notes in square brackets are read by the child

Pictures: `09-storeroom` of The Night Fault ("[W300]" in the band); `256-replay-ask` of the whole play ("[S1: asks once whether to play the mission again...]").

- **W300** is needed from the writer (section 4). When it is written, `levels/6-one-cause/words.js` takes it. Pass: `09-storeroom` shows a whole sentence and no bracket.
- **[S1]** is a shared fault and is recorded here, not mended in this folder: the sentence is already written in the `WORDS-WRITTEN.md` beside `../../mars-chapter/shell/words.js`, and the main session must copy it into that file. Pass: `256-replay-ask` shows a whole sentence.
- Until both are done the game is not shown to the owner.

### F2. The base view does not say where to go next (`game/base.js`, `game/game.js`)

Pictures: `fields/ready-made`, whole play `017`, `084`, `153`, `218`, `235`.

What is wrong: Florence's sentence in the base view is a card of the debrief about the part just finished ("You walked back along the chain and found the crossed pipes."). It is true, but it is about the past, and the band has no button. The plates are nine like yellow ovals with no names, so a child who comes back after a break must hover over each one.

The change:
1. Florence's sentence in the base view becomes one of W314 to W320 (section 4), each of which says in one sentence what is now true at the base and names the room of the next plate. After the closing W253 stays.
2. The name of the one plate that has the turning outline is always shown, without the pointer: white words with the dark edge, bold, 18 pixels, centred, their baseline 14 pixels above the plate's top edge. Every other plate shows its name only under the pointer, as now. If the name would leave the picture or lie on a person's face, it moves below the plate, 12 pixels under its lower edge.
3. The flagpole's plate and the backup's plate get names from the writer (N1 and N2 in section 4) and show them under the pointer.
4. Finished plates (those with a tick) are drawn at 80 per cent of their present width and height, so that the next plate is the largest yellow thing in the picture.

Pass: in each of the five base pictures of the whole play, one name stands by the outlined plate, Florence's sentence names the same room, and no name covers a face or a figure.

### F3. In the studio the child's habitat is too far away (`levels/7-mars-base-studio/scene.js`, `level.js`)

Pictures: `03-first-room`, `04-build`, `08-lever-lights` (a room is about 60 pixels wide and a person about 50 tall); `18-sample` is right as it is.

Decision on the builder's point: the builder is right, and this is the game's weakest part. The ground of 8 by 5 pads stays, and so do the people at three quarters of their size. The camera changes.

The change, prove first with `03-first-room`:
1. **Two views with the same angles** (30 degrees above the horizon, `yaw` 0.38, `fov` 44). The whole view is today's view (`DIST` 19, looking at `G`). The near view looks at the middle of the box that holds every placed piece, from a distance of `19 × clamp(max((w + 2) / 8, (d + 2) / 5), 0.5, 1)`, where `w` and `d` are the box's width and depth in pads. With the first dome and one room this gives a distance of 9.5, which is twice as large as now.
2. **When each view is used.** The near view is the resting view. While a piece from the catalogue is in the hand (from the mouse going down on it, or from the first of two clicks, until it is dropped or put back), the camera is in the whole view, so that all forty pads can be reached and none lies under a panel. The move to the whole view takes 0.35 seconds and the move back 0.6 seconds, both eased in and out. After "Undo", "Clear my habitat" and a second visit the near view is worked out again.
3. The yellow rings on the pads are drawn only when the move to the whole view has ended, and they follow the camera in every frame.
4. In the near view no placed piece may lie under the catalogue (20 to 230 across), the idea card or the control post (1040 to 1250 across): if the box, drawn on the screen, would pass 250 or 1020 across, or 90 or 540 down, the distance grows until it does not.

Pass: in `03-first-room` the bunk room is at least 110 pixels wide and Idris at least 100 tall, and the windows and the bed inside can be seen; in a new picture `piece-in-hand` all forty pads and their rings lie between 250 and 1020 across; `18-sample` is unchanged; `play.mjs` and `mouse.mjs --careless` end with no faults at both sizes.

### F4. The storm's result gives a tick beside a red warning (`levels/5-life-support-crisis/level.js`)

Picture: `38-result` (and `191-result` of the whole play at 1366 by 768). The sheet says "Air, heat and water" with a tick and Florence's slip says "got all three systems back in time", while the water gauge above it shows a red 3 with a triangle.

The change: when the last right repair ends, the time of the storm is fixed as now, and a film of at most 3 seconds follows in the base view before the sheet opens. In it the model's own recovery runs at film speed until every gauge shows 9 or more, the three rooms' windows steady one after another, and the missing note comes back into the chord. "Pause" works during it and a second play shows it at twice the speed. The sheet opens only then. The same holds after "Play another storm". A lost storm is unchanged.

Pass: in `38-result` all three gauges show 9 or 10 and no triangle, and the sentence "The lowest figures on the glass gauges were ..." still gives the lowest figures of the storm.

### F5. The Mission Debrief reads in the wrong order and its cards look like six buttons (`levels/8-closing/level.js`, `level.css`)

Picture: `02-debrief`.

What is wrong: the lower row reads the night first and the storm second. All six cards have a thick yellow edge and a hard shadow, although only the small magnifier opens anything. The fourth and the sixth card are half empty. The band repeats the first card.

The change:
1. **Order.** The lower row holds the storm's card on the left and the night's card on the right. The storm's card spans the columns of sensor, data and brain (92 to 748 across), and its three small pictures stand each under its own stage. The night's card spans decision and action (756 to 1188 across) with its picture on the left and its sentences on the right. Reading order beats the brief's rule that the night stands under the sensor; the night's own picture shows the sensor.
2. **The cards are paper.** Edge 2 pixels `#d9cdb8`, corner 10 pixels, no shadow, ground `#ffffff`. The round magnifier stays yellow with its dark edge, 36 pixels across, and is the only pressable thing on a card. If a click anywhere on a card opens it today, that stays, and the pointer is a hand over the whole card.
3. **Pictures fill their cards.** Each card's picture is as wide as the card's inside less 24 pixels, and at most 120 pixels high, keeping its proportion. The fourth card's picture of the five numbered stages becomes about 400 wide.
4. **The band** shows W312 while the cards are on the table and W313 while the notebook is open (section 4).
5. The sentences on the cards stay at 16 pixels or more at both sizes.

Pass: in `02-debrief` the storm is read before the night, no card has yellow on it except its magnifier, no card is more than a third empty, and the band does not repeat a card.

### F6. The fifteen tiles of The Night Fault glow (`levels/6-one-cause/level.css`)

Pictures: `03-board`, `05-two-brains`.

Decision on the builder's point: the fifteen yellow edges stay. Every tile can be pressed, the owner's standard says that every pressable thing is yellow and raised, the brief asks for it, and in the picture the board reads as one calm set of keys. The limit of four yellow things from Sensor Hunt's answers does not hold for a board whose every key is a choice; the same holds for the five rings of a line in Life-support Crisis. What is against the standard is the glow, and the band must stay single.

The change:
1. `.nf-tile`: `border: 3px solid #ffcf3d; box-shadow: 0 4px 0 #b27d12;` (the part `0 0 16px rgba(190, 240, 245, .35)` goes).
2. `.nf-tile.open`: `box-shadow: 0 0 0 3px #1f9e98;` (the part `0 0 30px rgba(210, 250, 255, .9)` goes).
3. The busy rule keeps `box-shadow: 0 4px 0 #8fb0b9` only.
4. Exactly one tile has the travelling band at a time, as section "The next press" of the brief names it. The violet outlet's ring is not counted as a second band.
5. In the two panes of a brain, the figures of the reading and of the star ("14", "6", "0") are at least 20 pixels high. In `05-two-brains` the "14" and the "6" are about 10 pixels and cannot be read, and they are the evidence of the whole game. The pane's small pipe picture grows to make room.

Pass: `03-board` shows fifteen thin yellow edges with no light round them and one band; in `05-two-brains` a child can read "14", "6" and both "0" at arm's length.

### F7. The discovery slip hides the clock in Fault Chase (`levels/4-fault-chase/level.js`)

Pictures: `05-slip`, `07-slip`, `11-slip` (the slip ends at 513 across and the clock begins at about 490, so "Sol" is hidden).

Decision: the slip is the shared piece and stays where it is. The clock moves. In `baseClock({ ... at: { right: 604, top: 20 } })` the place becomes `{ right: 420, top: 20 }`, so that the clock stands from about 674 to 860 across, above the right half of the panes and clear of the wall window. The direction's rule that the top left 220 by 80 pixels is kept free is too small for the slip as built: for this game the free place is 520 by 90.

In Wrong Brain the slip also lies over Keeper's face for a few seconds (`03-slip`). That stays as it is, because the clock in Wrong Brain shows 13:00 for the whole level and nothing is lost.

Pass: in `11-slip` the whole of "Sol 2 19:20" is read, with at least 100 pixels between the slip and the clock.

### F8. The opening keeps a sentence about Keeper while the child paints (`levels/0-opening/level.js`)

Pictures: `06-stripe-coral` to `09-flag-fern` and `16-mark-again`. The band still says W4 ("The base is run by its own computer...") while the child chooses the stripe and then the flag. The builder's notes say the band is empty there; the pictures show otherwise, and neither is right.

The change: the band shows W321 during the stripe and W322 during the flag (section 4). On a visit from the flagpole the same two sentences show.

Pass: each of the five pictures shows the sentence of its own step.

### F9. Data Pipes has too few toys (`levels/2-data-pipes/scene.js`)

Decision on the builder's point: seven is too few, because the rule is that everything a child sees responds and `mouse.mjs` must find ten. The wall of pipes is the picture, so the pipes themselves become toys.

The change:
1. Each of the four funnels at the right ends (air, heat, water, alarm) is a toy: under the pointer it bobs 4 pixels for 0.4 seconds and plays its system's sound.
2. Each long straight run of glass pipe that has no junction on it is a toy: under the pointer a pale ripple of light runs along it once in 0.5 seconds and it gives the glassy tick of the direction's section 10. A toy's place for the pointer keeps 30 pixels away from every junction's ring, so that no toy takes a click meant for a junction.
3. The brass frame of the porthole already answers; the red trolley under Emeka rolls 6 pixels and back.
4. No toy has a ring, an edge or any yellow, and none answers while shapes run.

Pass: `mouse.mjs --careful` reports at least twelve toys that moved, and `mouse.mjs --careless` still ends with no faults.

### F10. Question 1 cannot be answered from its evidence (`levels/8-closing/level.js`)

Picture: `04-q1`. The evidence is a grey strip with a window and an eye, and five loose cards. The three answers are three orders, and nothing on the sheet shows an order, so the child must remember it.

The change: the small picture above the loose cards becomes the open base with the Bunk Room's heat line lit in orange, as in `14-chain-5` of the opening but without the five picture cards on it: the sensor on the Bunk Room wall, the pipe down through the floor to the Control Room, Keeper's rack, and the line back up to the heater. It is 420 wide and 150 high, cropped to the Bunk Room and the Control Room, with the child's stripe. One orange triangle rests at the sensor's end. The loose cards stay as they are. After the answer the triangle travels along the line while the cards slide into order, as the brief has it.

Pass: in `04-q1` a child who follows the orange line with a finger meets the five things in the order of the right answer.

Questions 2 and 3 stand as they are. In question 2 the two answers that begin "Only" are the two real mistakes of the hour (blaming the brain, blaming the sensor), and the child's own finds under three stages are the evidence. Question 3 reflects the child's own night, as the record asks.

### F11. The title is haze with hard-edged stripes (shared fault, recorded)

Picture: `01-title`. The picture behind "Mars Base" is twenty flat slabs with bare stripes of the map between them. It is drawn by `../../world/mars/arrive3.js`, which all six Mars games use and which this game's builder may not change. **Nothing is to be done in this game's folder**: a title of its own would make this game differ from the other five, against section 4.5 of the agreement.

For whoever looks after the shared file: the rows of slabs stand 47 apart and are 34 to 58 deep, so rows of the smaller depths leave gaps. A depth of `60 + (i % 4) * 8` and a width of `190 + (i % 3) * 40` would close them, and two or three softer colours (`#dba488`, `#e2b094`, `#d49a7e`) would stop the haze reading as one flat sheet.

### F12. Smaller things, each one line

1. **The Night Fault, the restart film** (`levels/6-one-cause/level.js`): W280 is shown during the three-second film of Keeper's restart and stays until the next press. It is true for the whole of that time, so the builder's reason for leaving it out does not hold.
2. **The shine on a waiting answer** (`10-q3`): the stripe of light that crosses the first answer makes its words pale and hard to read. It comes from the shared pressable file; recorded as a shared fault. Nothing to change here.
3. **"I have finished" has the travelling band from the first second of the studio.** It comes from the shared `creative.js`; recorded, nothing to change here.
4. **Sensor Hunt's gauge does not grow when it drops.** The shared shell's `gauge()` has no such movement; recorded, nothing to change here. The red figure and the triangle at 4 or less are enough.
5. **The opening's ride** shows the plain west wall for about two seconds. It stays; the ride can be skipped.
6. **Wrong Brain's band** holds up to five buttons in two rows (`31-power-again`). It stays: the days are in the upper row and the three actions in the lower, and only one has the band.

## 3. Decisions on the builder's open points

**The joined game (`game/QUESTIONS.md`).** 1: the base view gets its own sentences, W314 to W320 (F2). 2: the two plates get names N1 and N2 (F2). 3: one plate for Fault Chase and a small one for Wrong Brain stays. 4: the studio first, then the closing, stays. 5: the end on the map of Mars and the three choices on return stay. 6: the title is F11. 7: the words are section 4.

**The opening.** 1: stays. 2: stays (F12.5). 3: the rover outside the left edge stays. 4: W321 and W322 (F8).

**Sensor Hunt.** 1: stays, recorded (F12.4). 2 to 9: each stays as built.

**Data Pipes.** 1 to 6: each stays as built. 7: Emeka's place and his bubble stay, because no ring is covered. 8: the two stand-ins may stay (section 4). The seven toys are F9.

**Wrong Brain.** 1 to 4 and 6: each stays as built. 5: the stand-in may stay (section 4).

**Fault Chase.** 1: Commander Noor and Idris at supper in the first case stays. 2: the two stamps in the band stay. 3: the yellow edges of the closed tiles and the teal edge of the open one stay. 4 and 5: stay. The clock is F7.

**Life-support Crisis.** 1: the five rings stay (F6). 2 to 4: stay. 5: W305 and W307 to W310 are needed; W306 may keep its stand-in (section 4). The result is F4.

**The Night Fault.** 1: F6. 2: W300. 3: W311 is needed. 4: W178 while Scoot rolls out stays. 5: the shared "Skip" and "Show me" stay. 6: W280 is shown (F12.1).

**Mars Base Studio.** 1: the people at three quarters stay. 2: the placed pieces without a yellow edge stay, and pads are yellow only while a piece is in the hand. 3: names for a screen reader are not seen and are left for the read-aloud work. 4: recorded (F12.3). The distance is F3. The idea card keeps its yellow edge, because it can be taken down with a click.

**The closing.** 1: the board over the people stays, with F5. 2: stays. 3: "Turn the page" is confirmed by the writer as L1. 4: W312 and W313.

## 4. Words needed

The writer writes every sentence; no builder does. Florence is never wrong, incomplete or unsure, and no sentence gives a figure that the child is about to read as evidence. "Limit" is the greatest number of characters, with spaces.

| Id | Where it stands | What it must say | Limit | Stand-in |
|---|---|---|---|---|
| W300 | The Night Fault, the Storeroom, from its opening until the glass tube is clicked | Invite the child to look at the glass tube on the battery. It must not give the tube's figure. | 90 | None; a sentence of its own is needed. |
| W301 | Sensor Hunt, while the air sensor is carried to its new place | Say that Mei (or the person who carries it) is taking the air sensor to the place the child chose. | 90 | Needed; W21 does not speak of the move. |
| W302 | Data Pipes, while the shapes run after "Send the data" | Nothing new. | | W46 may stay. It tells the child how to read the moving shapes and is true throughout. |
| W303 | Data Pipes, while the door alarm is tested | Nothing new. | | W60 may stay, for the same reason. |
| W304 | Wrong Brain, while a day runs | Nothing new. | | The rule of the card being tested (W74, W75 or W76) may stay; it is the right thing to read then. |
| W305 | Life-support Crisis, while a way of starting plays on the little base | Tell the child to watch the little clock and the three little gauges. One form for all three ways. | 100 | Needed; W135 is about choosing, not watching. |
| W306 | Life-support Crisis, while everybody walks to the Common Room | Nothing new. | | W133 may stay. |
| W307 | Life-support Crisis, when a valve knocked out of place by a wrong repair has been mended | Say that the valve is back in its place and that this line now works as before. | 100 | Needed. |
| W308 | Life-support Crisis, third storm, when the coiled pipe has been put straight | Say that the pipe is straight and that the data now arrives without the delay. | 100 | Needed. |
| W309 | Life-support Crisis, second and third storm, when the heat brain's line has been dragged to a healthy place | As W150 does for water: say what the heater does now that the line is there. | 90 | Needed. |
| W310 | The same, for the air brain's line | Say what the air maker does now that the line is there. | 90 | Needed. |
| W311 | The Night Fault, while a repair is under way on a stage. {stage} and {system} as in W174; two more forms for the battery and for the wire | Say who is repairing which stage, and that the clock keeps running meanwhile. | 110 | Needed. |
| W312 | The closing, the band while the six cards of the debrief are on the table | Say that this is what the child did today, laid along the chain, and that a click on a magnifier shows a card larger. | 110 | Needed. |
| W313 | The closing, the band while Mei's notebook is open | Say that these are Mei's notes on what the base learned today. | 90 | Needed. |
| W314 | The base view after the opening | Say that Idris is cold in the Bunk Room although Keeper says it is warm, and that the child can begin there. | 120 | Needed; W4 does not say where to go. |
| W315 | The base view after Sensor Hunt | Say that the sensors now tell the truth and that their data still has to reach the right place, under the floor. | 120 | Needed. |
| W316 | The base view after Data Pipes | Say that the data arrives where it should and that the Control Room must still choose the right brain for each job. | 120 | Needed. |
| W317 | The base view after Wrong Brain | Say that each job has its brain and that Scoot has done something odd, to be looked at in the Control Room. | 120 | Needed. |
| W318 | The base view after Fault Chase | Say that the child can now follow a fault back along the chain and that a storm is coming to the Airlock's alarm post. | 120 | Needed. |
| W319 | The base view after Life-support Crisis | Say that the base came through the storm and that something is wrong tonight at the power sensor outside. | 120 | Needed. |
| W320 | The base view after The Night Fault | Say that the base is safe, that the builder's table beside the rover is the child's to use, and that supper is in the Common Room. | 130 | Needed. |
| W321 | The opening, the band while the stripe is chosen | Invite the child to choose a colour for the base's stripe; it can be changed as often as the child likes. | 100 | Needed; W4 is stale there. |
| W322 | The opening, the band while the flag is chosen | Invite the child to choose a flag for the dome. | 80 | Needed. |
| N1 | The base view, the name of the flagpole's plate | The name of the place where the stripe and flag are changed. | 28 | Needed. |
| N2 | The base view, the name of the backup's plate | The name of the place where the backup is changed. | 28 | Needed. |
| L1 | The closing, the button in the notebook and on the debrief | Confirm or replace the brief's label "Turn the page". | 20 | "Turn the page" stands until then. |
| S1 | The shared slip after "Replay Mission" | Already written beside the shared shell's `words.js`; it must be copied in by the main session. | | Not this game's. |

W315 to W320 each have one form only. Where the child came back part-way and the next plate is not the one the sentence names, the builder shows the sentence of the last finished part, as now.

## 5. The pictures and plays to make afterwards

One browser at a time, the full look for single pictures, the quick look for plays.

1. F3 first, alone: `03-first-room`, `piece-in-hand`, `08-lever-lights` and `18-sample` of the studio, then `play.mjs` and `mouse.mjs --careless` of the studio at both sizes.
2. F4: `38-result` of Life-support Crisis and `play.mjs` of that level.
3. F5 and F10: `02-debrief`, `03-notes` and `04-q1` of the closing, with the sample, poor and empty records, and `quiz-check.mjs --one-sheet`.
4. F6, F7, F8, F9: `03-board`, `05-two-brains`, `09-storeroom` of The Night Fault; `11-slip` of Fault Chase; the five pictures of the stripe and the flag; `mouse.mjs --careful` of Data Pipes.
5. F2: `field-check.mjs` and `toys-check.mjs` of the joined game, because the plates change size.
6. Last, one whole play of the joined game at 1280 by 720 and one at 1366 by 768, with one contact sheet each, and a search of both logs for "[".

## 6. What I looked at and what I did not

I looked at the contact sheets of every level's newest sample (`0-opening/…T225103`, `1-sensor-hunt/play-sample-…T040852`, `2-data-pipes/…T205838`, `3-wrong-brain/…T211114`, `4-fault-chase/…T213743`, `5-life-support-crisis/…T220850`, `6-one-cause/…T222453`, `7-mars-base-studio/…T223745`, `8-closing/…T225810`), at the sheet of `game/pictures/fields-1280x720-20261224T020349`, and at about thirty pictures at full size, among them nine of the whole play at 1280 by 720 and four at 1366 by 768. The two sheets of the whole plays are too long to read as one picture, so I judged the joined game from its base views, its last five pictures and its log.

I did not play anything, run any script or render any picture, so every figure above is a figure to start from, and the pass condition written with it decides. I did not see the careless routes, a lost storm, a lost night, the second and third storms, the third hunt or the poor and empty records of the closing. I did not read every sentence of `WORDS-WRITTEN.md` against its picture. Movement, sound, music and the feeling of the clock have not been judged by anybody.

# Round 2

Written on 24 December 2026 by the same design agent, after an Opus builder carried out the plan above. Judged from `pictures/proud-full/sheet-all.jpg` (26 pictures with the full look), four pictures at full size (the studio's `03-piece-in-hand`, `04-first-room` and `09-lever-lights` in `../levels/7-mars-base-studio/pictures/sample-1280x720-20261224T073203/`, and `257-replay-ask` of the whole play), the logs of the two whole plays, and "Proud plan carried out" in `NOTES.md`. Nothing was played. This is the last round, so it lists only what stands between the game and a yes.

## R2.1 The four answers

1. **Is it long enough?** Yes, as before.
2. **Does it need more activities or scenes?** No.
3. **Am I proud of it?** Yes, on one condition that lies outside this game's folder: the slip after "Replay Mission" must not show "[S1: asks once...]" to a child (R2.3, item 1). Everything inside the folder that stood in the way in round 1 is mended. The base view now tells the child where to go, the studio's rooms are large enough to see into, the storm's result agrees with its gauges, the debrief reads in order on paper cards, and the two brains' figures can be read.
4. **Am I impressed by the experience?** Yes. The five moments named in round 1 stand, and the studio now adds a sixth: a lever that lights rooms the child can see into. Wrong Brain is still the driest part, and that is accepted.

Movement, sound, the feeling of the clock and the studio's speed with thirty pieces still have to be judged by a person who plays.

## R2.2 The round 1 faults, one by one

| Fault | Does its pass condition hold? |
|---|---|
| F1, W300 | Yes. The Storeroom shows a whole sentence. |
| F1, [S1] | No. It still shows in `257-replay-ask`. It is in the shared shell (R2.3, item 1). |
| F2, the base view | Yes for six of the seven states (`done-1` to `done-5`, `done-7`). Not for the state before The Night Fault (`done-6`), where the storm's card stands in place of W319, and not for the closing's plate (`done-8`), which has no name. Both are R2.3. |
| F3, the studio | Yes. In `04-first-room` the room is about 125 pixels wide and Idris about 110 tall; in `03-piece-in-hand` all forty rings lie between the two panels; the sample is unchanged. |
| F4, the storm's result | Yes. The gauges show 10, 10 and 9 with no triangle, and the sheet still gives 8, 6 and 3 as the lowest. |
| F5, the debrief | Yes. The storm is read before the night, only the magnifiers are yellow, and the band has its own two sentences. |
| F6, the fifteen tiles | Yes. Thin edges, no light, one band, and "14", "6" and both "0" are large. |
| F7, the clock in Fault Chase | Yes, by the picture `open-data` and the builder's figure of 140 pixels. |
| F8, the stripe and the flag | Yes. |
| F9, toys in Data Pipes | Yes by the builder's count of 17; a still picture cannot show it. |
| F10, question 1 | Yes. The orange line runs from the sensor through the base, and the way back under the pipe is right. |
| F11, the title | Unchanged, shared, recorded. It does not stand between this game and a yes. |
| F12.1, W280 | Yes. |

## R2.3 What still stands, with the exact change

1. **"[S1]" after "Replay Mission" (shared; for the main session, not for this game's builder).** Copy the written S1 from the `WORDS-WRITTEN.md` beside `../../mars-chapter/shell/words.js` into that file. Pass: `257-replay-ask` shows a whole sentence, and a search of the whole play's log finds no "[S" in any band or slip. This is the one thing a child would read as broken.
2. **The base view before The Night Fault (`game/game.js`).** Decision: the builder was right not to use W319, and the fault was mine: the sentence I asked for names the power sensor and gives the cause away. W319 is withdrawn and never shown. When W319b is written (R2.4), it stands in the base view after Life-support Crisis in place of the storm's card. Until it is written, the storm's card stays, as now. Pass: `done-6` shows W319b, and it contains none of the words "sensor", "power" or "wrong".
3. **The closing's plate has no name (`game/base.js`).** Decision: it gets a name, N3 (R2.4), shown by the same rule as every other plate: always while it has the turning outline, otherwise under the pointer. Until N3 is written the plate stays without a name, and W320, which already says that supper is in the Common Room, carries the child there. Pass: `done-8` shows N3 beside the outlined plate in the Common Room, clear of Mei's face.
4. **The builder's table stands on the first pad of the studio's front row (`../levels/7-mars-base-studio/scene.js`).** In `03-piece-in-hand` the ring at the lower left lies on the table. Move the table, the crates and Scoot's resting place 1.3 units to the west, off the ground. Pass: in `03-piece-in-hand` no ring touches the table, and the table is still inside the picture, clear of the catalogue.

Nothing else is to be changed. The points recorded as shared in F11 and F12 stay recorded.

## R2.4 Words needed, round 2

| Id | Where it stands | What it must say | Limit |
|---|---|---|---|
| W319b | The base view after Life-support Crisis and before The Night Fault | That the base came through the storm, that it is night now, and that the next place to go is the post outside, beside the solar panels. It must not say "sensor" or "power", and must not say that anything is wrong there. | 120 |
| N3 | The base view, the name of the closing's plate in the Common Room | The name of the last part: the supper at which the crew looks back on the day. | 28 |

W319 as written is not used anywhere. No other sentence is needed.

## R2.5 Pictures to make afterwards

`done-6` and `done-8` of the base view, `03-piece-in-hand` of the studio, and `257-replay-ask` once the shared words are copied in. One whole play at 1280 by 720 is enough, because items 2 to 4 change no route.

## R2.6 What I looked at and what I did not

I looked at the one sheet of 26 pictures in three parts and at four pictures at full size. I did not open the two long sheets of the whole plays, because their pictures are drawn without the glow and their logs end with "No faults."; I read the logs' ends only. I did not see the second storm, a lost night, the careless routes or the debrief with a poor record after the changes. The toys of Data Pipes and the film before the storm's result are taken on the builder's word and on two still pictures.
