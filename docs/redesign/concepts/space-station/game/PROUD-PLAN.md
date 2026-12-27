# Space Station: the proud test, and the plan for one round of rework

This was written on 23 December 2026 by a design reviewer who did not design or build the game. It is for an Opus builder, who carries it out without making any design decision. Where a figure here cannot be met, the builder stops that item, leaves it as it was and writes what is in the way in `QUESTIONS.md`.

## What was judged, and what was not

I looked at every one of the 223 pictures of the whole play at 1280 by 720 (`game/pictures/play-straight-1280x720-20261223-134819/`), enlarged to half size, and opened about twenty of them at full size. I looked at one part of the sheet of the play at 1366 by 768 (`play-straight-1366x768-20261223-064142/`); that play is older than several repairs, and it shows the same arrangement in proportion. I read the builders' notes, `QUESTIONS.md` and `game/NEW-WORDS.md`.

I rendered six test pictures of my own to prove the arrangements below. They are in `game/review-scratch/test/`, and the scripts that made them are in `game/review-scratch/`. The scripts change nothing on disk: they change the page on its way to the browser.

I could not judge smooth movement, the feel of the claw or of the puffs of gas, sound or music. Nobody can judge those on this machine, and a person still has to play the game. I did not play the game with the mouse myself.

## The four questions

**Is the game long enough?** Yes. The levels' own clocks add up to about 41 minutes with the held pages left out, and a child who reads takes longer, so the core should come close to the 45 minutes planned, with the Studio after it. Cargo Catch is the short one (about four minutes against seven), and the harder row is there for a child who wants more. I would not add anything to make it longer.

**Does it need more activities or scenes?** No. The hand does a different thing in every level, and the places are different from each other: the Hub, the Dome, the truss outside, the docking desk at night, the Lab, supper, the whole station, the Garden. The game needs what it has to be shown more clearly, not more of it.

**Would I be proud of it?** Not yet, but it is close. The Hub with Noor the other way up, the claw over the Earth, the two docking screens, the Lab bench and the closing sunrise are pictures to be proud of. Four parts are below that standard: the corner repair in Spacewalk Fix, where the child cannot see what the choice did; the middle of Station Expansion Day, which is crowded; the Studio, where Florence's sentence is squeezed into a narrow column; and the board in Crew Combo, where a job card loses its name the moment it is placed.

**Am I impressed by the experience?** Partly. The idea is played and not told, which is the best thing about the game: Reach repeats the same miss, Bobbin stops at the bolt, Autodock aims at the blanket, the Sorter labels something new. But in several places Florence's band shows a sentence that belongs to an earlier moment, so the picture and the words disagree, and at the two moments that should be the high points (the fourth corner, and the night of the hose) the screen says almost nothing.

## The plan, in order of importance

Positions are given for the picture of 1280 by 524 unless a percentage is given. Every item ends with what must be seen in a picture before it counts as done.

### 1. Spacewalk Fix: the corner repair cannot be seen, and Florence says the wrong thing (decision 2)

Files: `levels/2-spacewalk-fix/level.js` and `level.css`.

What is wrong: in pictures 073 to 079 of the play, Zara stands in front of the fourth corner, so the tape, the strap, the clamp and the gap after the shake are all hidden. Her face is a dark shape in 074 to 077. At the start (073) she is still lying along the top of the panel with both tethers drawn across it. Florence's band says that three corners are Bobbin's job (W-S23) from the first bolt to "Finished".

The changes:

1. In `PLACE`, change `corner: [868, 318, 340, -0.55, 0, null, [900, 780], null]` to `corner: [952, 318, 340, -0.2, 0, null, [900, 780], null]`.
2. In `cornerJob`, change `await moveZara('corner', 0.9, [place[0] + 24, place[1]], place)` to `await moveZara('corner', 0.9, [place[0] + 24, place[1]], [700, 240])`. Her hand still goes to the corner, and her head no longer turns down into shadow.
3. In `cornerJob`, after Bobbin has turned the three bolts (`await zp; await moveBob(...BH, 0.8);`), add `await moveZara('corner', 1.2, null, [700, 240]);` before the tray opens, so that she is beside the corner, upright, before the child chooses. In the quick start (`?at=corner…`) set her there at once.
4. In `level.css`, change `.sw-tools { … left: 47%; … }` to `left: 40%`, so that the row of fastenings ends at about 712 pixels and stands clear of the corner at 812.
5. Change Bobbin's place for "Hold" in the corner job from `moveBob(712, 330, 0.8)` to `moveBob(700, 286, 0.8)`, so that its body is above and to the left of the corner.
6. Open a close look of the corner in the evidence column, built as the other close looks are (`lookCard`, 300 by 168, class `sl-paper sw-look`), with no caption. It is drawn, not rendered: ground `#e8edf4`; the frame as two bars 16 pixels thick in `#1f2a44` that meet at the lower right; the new panel ribbed in `#cfd6e4` inside them; the fastening drawn by the existing `fastPic` at 0.5 of the card's width, centred at 62 per cent across and 60 per cent down. It opens the moment a fastening is fitted. After the shake it is drawn again: for the tape, no fastening on the corner, a torn piece of tape turned by 0.6 radians at 80 per cent across and 22 per cent down, and a gap; for the strap and the clamp, the fastening in place. The gap is a wedge in `#0f1a3a` between the panel and the lower bar, 6 pixels of height for each millimetre of the model's gap at the corner, falling to nothing at 30 per cent across, and no wedge when the gap is nought. For the tape, which does not hold, the wedge is 40 pixels high.
7. Florence's sentence changes with the state. W-S23 stays only while Bobbin turns the three bolts. After that the band shows PP-S1 until a fastening is fitted, PP-S2 from the fitting until "Shake it" is pressed, and after the shake PP-S3 (tape), PP-S4 (strap) or PP-S5 (clamp). Until the writer delivers them, each shows its number in square brackets.

Done when: at `?at=corner-tape`, `corner-strap` and `corner-clamp`, the fastening can be seen on the corner in the picture itself and in the card, Zara's face shows eyes and mouth, nothing covers the corner, and the band's sentence is about the fourth corner. My test picture `review-scratch/test/walk-corner-strap-look.jpg` shows changes 1, 2 and 4 working; `walk-corner-clamp-v3.jpg` shows a yaw of 0.1, which turns her away, so do not use it.

### 2. Station Expansion Day: the middle of the day is crowded (decision 3)

Files: `levels/6-station-expansion-day/level.js` and `level.css`.

What is wrong: in pictures 166 to 169, six rings show with six names, the clock stands among them with its label touching a ring, and a speech bubble lies over the top lane of the strip.

The decision: a name shows only where the child is needed. The rings all stay, at their size, yellow and able to be clicked.

1. A ring's name (`.nm`) shows when nobody has been given the job, when the job has stopped, when the ring is picked, or while the pointer is over the ring. It is hidden while the job has been given and is being worked on or is waiting its turn. Add the class `given` to the `.ed-job` in those two states and remove it otherwise, with `.ed-job.given .nm { display: none; } .ed-job.given:hover .nm, .ed-job.given.picked .nm { display: block; }`. The filling arc round the ring already shows that work is going on.
2. Move the clock clear of the rings: `.ed-clock { left: 51.6%; top: 9.4%; }` and `.ed-suns { top: 18%; }`.
3. In `JOB`, change the last entry of `spill` from `'left'` to `'above'`, so that its name stands above its ring and not on Kestrel.
4. A speech bubble never lies on the strip. In `stopAt`, change `L.bubble(W.stop[id], { left: 948, top: 322, width: 322, tail: 'up' })` to `{ left: 836, top: 8, width: 322, tail: 'downright' }`, so that it stands above the porthole with its tail pointing down at it. Change `.ed-ask { left: 86.7%; top: 40%; }` so that Zara's bubble about the hose stands in the same place: left 836 pixels, top 8 pixels, tail `downright`.
5. The clock starts again from 00:00 at each new orbit, so a time alone does not say which orbit it is. Under the clock, in place of the label W-clock, show PP-D1 with the number of the orbit, at the same size and in the same white words. In the result card, the first line gives the time with its orbit (PP-D2) and not the time alone.

Done when: at `?at=spill` and `?at=stop-astronaut`, no name touches another name, a ring or the clock; the whole strip can be seen; and the clock says which orbit it is. My test pictures `review-scratch/test/6-station-expansion-day-stop-robot-after.jpg` and `…-stop-astronaut-after.jpg` show the clock, the names and the calmer picture; the bubble's new place and the orbit number are not proved by a picture, so take one.

### 3. Station Expansion Day: Florence says only the name of the button during the hose and the sleep (decision 4)

File: `levels/6-station-expansion-day/level.js`.

The decision: the band never shows a button's name as Florence's sentence. While Zara joins the hose at once, the band shows PP-D3. While the crew sleeps and the five sunrises pass, it shows PP-D4. Each is a statement of what is happening and gives no opinion on the choice. Until they are written, the band shows the number in square brackets. `game/NEW-WORDS.md` already lists L6-1, L6-2 and L6-3 for the same scene; they go to the writer together.

Done when: at `?at=now`, `?at=sleep` and `?at=five-sunrises` the band holds a sentence and not "Do it now" or "After a sleep".

### 4. Sentences in Florence's band that belong to an earlier moment

The rule for the builder: when the picture changes to a new activity, the band changes with it. These are the places found in the play.

1. **Crew Combo, the practice run** (`levels/5-crew-combo/level.js`, `runIt`; pictures 143 to 145 and 153 to 155). The band keeps the second instruction page about Tomas and the robots. Show PP-C1 while a run plays.
2. **The closing, the Mission Debrief** (`levels/8-closing/level.js`; pictures 206 to 208). The band keeps the sentence about the mystery sample (W-CL5). Show PP-CL1 while the board is open and PP-CL2 on its second page.
3. **The opening, at the hatch and at the end.** The builder borrowed W-O3 and the first sentence of W-O27. Leave these as they are; they read correctly in the pictures.

Done when: the pictures of those steps show the new numbers or the written sentences.

### 5. Crew Combo: a job card loses its name in a lane, and Tomas's face is cut by the edge

File: `levels/5-crew-combo/level.js` and `level.css`.

1. A card that lies in a lane keeps its picture and its name, exactly as it looks in the row, at 86 by 86 pixels with the name at 14 pixels or more in up to three lines. Six cards of 86 pixels with gaps of 4 pixels fit the lane's 550 pixels. Where a lane's height is under 90 pixels, make the three lanes taller by moving the row of cards down by the same amount; clear words come before the space they sit in. This replaces the builder's choice in `QUESTIONS.md`, level 5, item 3.
2. Change `who('tomas', 74, 424, 380, …)` to `who('tomas', 112, 430, 340, …)`, so that his whole head is inside the picture. My test pictures `review-scratch/test/crew-run-zoom.jpg` and `crew-run-zoom2.jpg` show this place working on the board.
3. The practice run is small in a large empty sky (picture 144). For the run only, make the camera narrower: after `V = wide(…)` in this level, set `V.s.fov = 13.5` (it is 15.9), which enlarges the station by 1.18. Then take `?at=run`, `run-45` and `run-stop`. If any part of the station, the clock or a stop bubble is cut by an edge or lies under the strip, use 14.4 and say so. I could not prove this one with a picture, because the run ended before my script could take it.

Done when: `?at=plan-full` shows six cards with names in the lanes, and the three run pictures show the station larger with nothing cut.

### 6. Space Station Studio: Florence's sentence is squeezed, and the rooms do not show that they can be clicked (decision 1)

Files: `levels/7-station-studio/level.js` and `level.css`.

1. The tray stands in two rows, so that the sentence has room. In `level.css`: `#tray { display: grid; grid-template-columns: repeat(3, auto); gap: 8px; justify-content: end; align-content: center; }`. The first row is "Rooms", "Things", "Crew"; the second is "Undo", "Start again", "Done for now". When "Undo" is not offered, an empty cell keeps its place, so that the other two do not move. My test picture `review-scratch/test/7-station-studio-filled-after.jpg` shows the sentence on one line with this tray.
2. The decision on the rooms: a room keeps the child's colours and gets no yellow ring round it. Instead, every room that can be clicked carries one small round yellow plate, 30 pixels across with the usual dark edge and hard shadow, at 38 pixels to the right of the room's middle and 32 pixels above it, with a picture of a paint brush in `#1f2a44`. The plate is made with `L.ring` (key `room-<id>`), and a click on it does exactly what a click on the room does; the room itself still answers a click as now. The plates show only in the "Rooms" tool and only while nothing is held; in "Things" and "Crew" the places already have their own yellow rings. No plate has the turning outline. Under the pointer, a room's own outline thickens from 3 to 5 pixels in its own colour.

Done when: `?at=filled` in the "Rooms" tool shows a small yellow plate on every room and none of them covers a person's face, and the band's sentence is at most three lines in every tool.

### 7. Cargo Catch: the three figures lie on the robot arm

File: `levels/1-cargo-catch/level.css` and `level.js` (pictures 037 to 048).

The three figures at the top of the evidence column are white words drawn across the arm and a strut of the Dome. Put them on the paper card that already holds the two rows of marks: the figures and their headings become the card's first rows in dark words (`#1f2a44`, no stroke; remove `.cc-meas` from them), and the card (`.cc-card`) runs from `top: 3%` with `height: 53.8%` in place of `top: 31.4%; height: 25.4%`. Nothing else in the column moves. Every word stays at 17 pixels or more.

Done when: `?at=nine` and `?at=again-hidden` show the figures on paper, whole, with the rack's twelve tags still in view below.

### 8. The closing: the crew are cut off at the waist under the board

File: `levels/8-closing/level.js` and `level.css` (pictures 206 to 216).

While the Mission Debrief, its second page, a question or the reveal is on the screen, three pairs of legs stand under it. Lay a shade over the picture, under the board and above the scene: `background: #0b1230; opacity: 0.62`, fading in over 0.4 seconds and out over 0.4 seconds when the board closes. It stops above Florence's band and does not take the pointer. The round map button stays above it.

Done when: `?at=debrief` and the three question pictures show the board on a quiet dark ground.

### 9. Smaller things, to do if the round has time

1. **Spacewalk Fix, the small pictures of earlier tries** at the top of the picture are about 54 pixels across with a mark of 16 pixels. Make each 72 pixels across with a mark of 24 pixels, and keep the gap between them.
2. **Station Expansion Day, the result card.** Its five lines of figures are 15 pixels. Make them 16 pixels, as the lines under them are.
3. **The last picture of Station Expansion Day** (184) is lit flat and pale. Lower the white room light by a quarter and add the Garden's own grow light in the pink already used on its shelves (`#ffc2f0`) from above, at an intensity that leaves the three faces as bright as now. Take one picture before and one after, and keep the change only if the faces are as easy to read.

## The four things the builder asked a design agent to decide

1. **The Studio's rooms can be clicked but carry no yellow.** Decided in item 6: the rooms stay free of yellow, and each carries one small yellow plate in the "Rooms" tool.
2. **Florence's sentence stays the same through the corner repair.** Decided in item 1: five sentences, one for each state, and the corner is brought into view.
3. **Many rings and names show at once in Station Expansion Day.** Decided in item 2: every ring stays, and a name shows only for a job that needs the child.
4. **Florence says only "After a sleep" or "Do it now".** Decided in item 3: two new sentences, and a button's name is never used as her sentence.

## Words needed

These go to the writer. I have written no sentence for a child. Florence states facts and never recommends an answer, and she is never wrong or unsure.

| Id | Where | What the sentence must say |
|---|---|---|
| PP-S1 | Spacewalk Fix, Florence's band, from the third new bolt until a fastening is fitted | The fourth corner of the frame is bent, so the new panel cannot be bolted there, and it is not on Bobbin's diagram. The child chooses how to fasten it. Bobbin can still hold, shine its lamp or measure. No fastening is named as better. |
| PP-S2 | Spacewalk Fix, Florence's band, from the fitting until "Shake it" is pressed | The fastening is on the corner, and shaking the panel will show whether it holds. One form serves all three fastenings, or three forms that name the tape, the strap and the clamp. |
| PP-S3 | Spacewalk Fix, after the shake, tape | The tape came away when the panel shook, so the corner is loose again. |
| PP-S4 | Spacewalk Fix, after the shake, strap. {n} is the gap in millimetres, known once Bobbin has measured. | The strap held, and the panel moves a little at that corner. Two forms: before Bobbin has measured (it says only that there is some movement and that Bobbin can measure it), and after ({n} millimetres). |
| PP-S5 | Spacewalk Fix, after the shake, clamp | The clamp held and the panel did not move. A second form, after Bobbin has measured, gives the gap as none. |
| PP-D1 | Station Expansion Day, the label under the clock. {n} is 1, 2 or 3. | A short label that names the clock and says which orbit this is, for example the word for the clock with "orbit {n}". It replaces W-clock in this level only. |
| PP-D2 | Station Expansion Day, the first line of the result's figures, in place of the present first line. {time} is the clock's figure and {n} the orbit. | The time at which the Garden was bolted on, with the orbit it was in, as one full phrase. |
| PP-D3 | Station Expansion Day, Florence's band while Zara joins the hose at once | Zara is outside joining the air hose, it takes fifteen minutes, and both her tethers are on. Two forms: by lamp at night, and in daylight. No judgement of the choice. |
| PP-D4 | Station Expansion Day, Florence's band during the sleep and the five sunrises | The crew is asleep, the station keeps going round the Earth, and the Sun rises five times before they wake. The plants are safe. No judgement of the choice. |
| PP-C1 | Crew Combo, Florence's band while a practice run plays | This is the practice run of the child's plan: one orbit is shown quickly, and the strip fills in as each job is done or stops. |
| PP-CL1 | The closing, Florence's band while the Mission Debrief's first page is open | This board shows what happened in the child's week on Lantern, and a click on a card makes it larger. |
| PP-CL2 | The closing, Florence's band on the debrief's second page | These lines list what each mini-game showed about who did which job. |

Still waiting from `game/NEW-WORDS.md`, and unchanged by this plan: L6-1, L6-2, L6-3, CL8-1, CL8-2, L2-1 and G-1.

## What this plan leaves alone

- The title screen and the first picture of the ride come from the shared world module. The title stands on large white clouds and the first ride picture is mostly the rocket's trail. A builder of this game may not change the shared module, so this is noted for whoever looks after it.
- The plates on the station map that are not open yet are white raised discs. They answer a click with a sentence, as the builders' rules ask, so they stay.
- The length of Cargo Catch stays as it is.
- No level, activity or scene is added.

## After the round

Run every level's `play.mjs` and the game's `game/play.mjs` straight through at 1280 by 720 and at 1366 by 768, because moved bubbles, a two-row tray and new steps in the corner job can break a play script. Make one contact sheet of each. The pictures named under "Done when" are the ones a reviewer will open first.

## Round 2

Written on 23 December 2026 by the same reviewer, after the builder carried out the plan above ("Proud plan carried out" in `game/NOTES.md`). This is the second and last round unless the owner says otherwise.

### What was judged, and what was not

I opened at full size the plan pictures of Spacewalk Fix (`plan-walk-4`), Station Expansion Day (`plan-day-3`), Crew Combo (`plan-crew-3`), the Studio (`plan-studio`) and Cargo Catch (`plan-cargo-2`), and the sheet of the closing (`plan-closing`). From the new whole play at 1280 by 720 (`game/pictures/play-straight-1280x720-20261223-173009/`) I opened nine pictures of the parts that were changed, at half size, and one at full size. I did not look through the whole of the three new plays again, and I did not open the 1366 by 768 play or the careless play; their logs say they reached the world map with no page errors. Three changes were made after those plays and the whole game has not been played since. I still cannot judge smooth movement, the feel of the claw and the puffs, sound or music.

### The result of each item

1. **Spacewalk Fix, the corner.** Repaired. The tape, the strap and the clamp can be seen on the corner and in the close look, the gap after the shake is drawn, and Florence's sentence follows each state. The close look at the foot of the column is a good place for it.
2. **Station Expansion Day, the middle of the day.** Repaired. Names show only where the child is needed, the clock stands clear at the top and says which orbit it is, and the strip is whole.
3. **The hose and the sleep.** Repaired. The band holds a full sentence in both.
4. **Stale sentences.** Repaired in the practice run and in the Mission Debrief.
5. **Crew Combo.** Repaired. Cards keep their names in the lanes, Tomas's face is whole, and the practice run is larger with nothing cut.
6. **The Studio.** Repaired. The sentence has two lines, and every room carries its small plate without covering a face.
7. **Cargo Catch.** Repaired. The figures stand on paper and the arm passes behind it.
8. **The closing.** Repaired. The board and the questions stand on a quiet dark ground.

### The two things the builder asked me to look at

- **Half of Zara's face is in shadow at the corner.** This is accepted. The Sun is low and to one side on the spacewalk, her eyes and mouth can be read, and turning her towards the light turned her away from her work in my own test. Change nothing.
- **Reach carries the Garden close under the clock's label.** This is accepted. In picture 175 of the whole play the Garden passes to the left of the clock and does not cover its figures or its label. Change nothing.

### The four differences from the plan

All four are accepted: the close look at the foot of the column, the orbit clock at 4.2 per cent in Crew Combo's run, and the new paper in Cargo Catch are better than what I wrote. The fourth needs one more step, which is item 1 below.

### The four questions again

- **Is the game long enough?** Yes, as before.
- **Does it need more activities or scenes?** No.
- **Would I be proud of it?** Yes, from the pictures. The four parts that were below the standard now meet it.
- **Am I impressed by the experience?** Yes for everything pictures can show: the words and the picture now agree at every step I looked at, and the two high points say what is happening. Whether the catch, the docking and the running day feel good in the hand is still unknown, and only a person playing can say.

### What still stands, in order

These are small. None of them stands in the way of a yes; the first should be done because it touches the rule that Florence is never wrong.

1. **The air hose: the level and the model must agree.** The level now always takes 15 minutes for the hose, while `station/day-model.js` still allows 20 at night. Change the model's figure for the hose at night to 15, so that the bar on the strip, the figures in the result and Florence's sentence all come from one number, and run `station/model-check.mjs` again. If a check that the brief names fails because of it, put the model back, leave the level as it is, and write the failing check in `QUESTIONS.md`.
2. **Spacewalk Fix, Florence's sentence at the corner is in three short lines** beside five buttons (`plan-walk-4/02-corner-clamp.jpg`). In the corner job only, set the tray in two rows as the Studio's is: `#tray { display: grid; grid-template-columns: repeat(3, auto); gap: 8px; justify-content: end; align-content: center; }`, with "Hold", "Lamp" and "Measure" in the first row and "Pause" and the story button ("Shake it" or "Finished") in the second, the story button last at the right. Done when the sentence at `?at=corner-clamp` is at most two lines and no button has moved between the fitting and the shake.
3. **Play the whole game once more** at 1280 by 720, straight through, because three changes were made after the last plays (the ring on Bobbin's screen, the debrief's sentence for a late orbit, and the Crew Board's sentence for the same case). Take a picture of the Crew Board with a Garden bolted on in the fourth orbit, since that repair has not been seen.

### Words needed in Round 2

I have written no sentence for a child.

| Id | Where | What is needed |
|---|---|---|
| R2-1 | The closing, the Mission Debrief's first card (W-CL6), when the Garden was bolted on in the fourth orbit or later | The writer confirms the form that the builder took from W-E21, "in orbit {n}", or supplies a form of W-CL6 for this case. |
| R2-2 | The Crew Board's card for Station Expansion Day (W-B9), the same case | The writer confirms that the sentence reads correctly with "orbit {n}" for a fourth or later orbit. |

### Left for others, unchanged from round 1

The title on large white clouds and the first picture of the ride come from the shared world module, which this game's builder may not change.

## Round 2, after the play

Written on 23 December 2026 by the same reviewer. I looked at the builder's picture of the card (`game/pictures/crew-board-fourth-orbit-1280x720-20261223-224701/`), the real board open on the map in the same folder, and the corner job's first picture (`levels/2-spacewalk-fix/pictures/plan-walk-5/01-corner.jpg`). I did not see "Finished" touching "Measure" in a picture and took the builder's word for it.

### The Crew Board's card for Expansion Day (W-B9): it is dropped from the board

The card is not shown on the Crew Board, on the map or in Crew Combo. The reasons are these.

1. The board answers one question, which is who is good at what, and it has one column for each kind of teammate. A card about when the Garden was bolted on belongs to the whole team and to no column.
2. The child already sees the same fact twice, in the same words about the orbit: in the result of Station Expansion Day, and on the first card of the Mission Debrief (W-CL6), which is the Crew Board's last appearance.
3. With five cards in the astronauts' column the opened board is already full from 100 to 515 pixels down, so a further row would make every card smaller.

What the builder does: nothing is added to any screen. The sentence W-B9 and its code in `station/board.js` stay as they are, unused, and nothing is deleted. In `QUESTIONS.md`, level-6 item 6 is marked as answered with a reference to this section. This departs from one line of `DIRECTION.md` (section 5, "a card on the Crew Board that says the Garden took three orbits to fit"); the Mission Debrief's first card now carries that honest sign.

### The three small things

1. **The corner job's opening sentence in four lines: it changes.** The band takes three lines. The written sentence PP-S1 is shown in two parts, split between its own sentences and with no word changed. Its first two sentences (the corner is bent, and it is not on Bobbin's diagram) are held with "Next", and while they are held the fastenings and Bobbin's three buttons do not answer. After "Next", its last two sentences (the choice of fastening, and what Bobbin can still do) stand in the band until a fastening is fitted. Done when `?at=corner` shows at most three lines at both sizes before and after "Next".
2. **"Finished" touching "Measure" while it moves: it changes.** In the corner job's two-row tray, the gap between the two rows becomes 14 pixels and the gap between buttons in a row stays 8 pixels (`row-gap: 14px; column-gap: 8px`). The two rows are then 78, 14 and 54 pixels high, which is 146 pixels and fits the band's 190. Done when the story button at the top of its lift is at least 4 pixels clear of the row above, at both sizes.
3. **The opened Crew Board covering part of the "Space Station Studio" plate: it changes.** Nothing pressable may lie under a paper. While the Crew Board is open on the map, the Studio's plate, its name and its thin white line are not shown and do not answer; they fade out in 0.2 seconds as the board opens and come back in 0.2 seconds when it closes. The board keeps its place and size. Done when a picture of the open board shows no part of the plate, and a click with the real mouse where the plate was does nothing while the board is open and opens the Studio after it is closed.

### Words needed

None. No sentence is added or changed; PP-S1 is shown in two parts at a sentence boundary.

### After these

Play Spacewalk Fix once and open the map once with the board, at 1280 by 720 and at 1366 by 768. A whole play of the game is not needed for these three changes.
