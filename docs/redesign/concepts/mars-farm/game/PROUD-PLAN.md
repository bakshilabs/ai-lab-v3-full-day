# Mars Farm: the proud test of the whole game, and the plan for one round of work

Written on 23 December 2026 by an independent design reviewer who did not design or build the game. No code was changed by this document, and nothing was rendered for it. The builder carries it out and decides nothing. Where it differs from a brief, from `dome/ANSWERS.md` or from `levels/1-greenhouse-tuner/ANSWERS.md`, this document wins; the rules headed "For every later level" in the Tuner's answers still hold.

All places are given in the 1280 by 530 picture, from the top left corner, and are scaled by the width at 1366 by 768.

## What this was judged from

The contact sheet of each level's newest sample play at 1280 by 720 (opening `-064850`, Tuner `-044229`, Tomato `-020707`, Spotter `-054203`, Remix `-055000`, Trial `-110137`, Storm `-055425`, closing `-065637`), the sheet of map pictures and the newest `join` pictures, and 38 pictures opened at full size, two of them at 1366 by 768. The briefs of levels 3, 5, 6, 7 and 8 were read beside their pictures. The other paths (`--again`, `--fast`, `--feed`, `--plenty`, `--month`, `--tank`, `--stamp` and the mouse runs) were not looked at.

## 1. The four questions

### The whole game

- **Is it long enough?** Yes. Six levels of about seven minutes, the opening, the closing and nine minutes of Studio fill the hour. It is long enough only when the Studio exists.
- **Does it need more activities or scenes?** No new ones. It needs the one that is promised and missing: Florence says at the supper that the Studio dome is open, and it is not built. The storm itself also needs something to watch.
- **Am I proud of it?** Not yet, and it is close. Greenhouse Tuner, Biggest Tomato Challenge, Reward Remix and the storm's result are pictures and play I would show anyone. Three things stand in the way: the yellow rings that sit on top of the very things a child is asked to look at, a Harvest Trial in which a child who acts on the first clue still gets a cross, and a closing whose postcard is the dullest picture of the game.
- **Am I impressed by the experience a child will have?** Yes in four levels and nearly in the rest. A child grows a tomato that hides the bench and then sees three plates beside twelve; that is the idea of the game, learnt by hand. The slate that says 90 beside four crosses in the storm is the best single picture of the lesson.

**Does a child understand why the first rule failed?** Yes, I believe so, and without being told. In Biggest Tomato Challenge the score rises on Dibber's chest while flowers fall, the tomato swells, and three plates stand beside twelve. In Shortcut Spotter each logbook picture shows the score up and the plates down, and the test pot shows five tomatoes becoming one. The step that is weakest is the last one, "the card was at fault, not Dibber": it is carried by one long sentence of Florence's while twelve rings still lie over the picture (fault 2 mends that).

### Level by level

| Level | Long enough? | More activities or scenes? | Proud? | Impressed? |
| --- | --- | --- | --- | --- |
| 0 The opening | Yes | No | Yes | Yes at the planting and the colours; the ride is only pleasant, and that is enough |
| 1 Greenhouse Tuner | Yes | No | Yes | Yes. It is the standard for the rest |
| 2 Biggest Tomato Challenge | Yes | No | Yes, after faults 9 and 13 | Yes |
| 3 Shortcut Spotter | Yes | No | Not yet: the rings, the second case without its words | Nearly. The search is good; the picture hides it |
| 4 Reward Remix | Yes | No | Yes, after fault 12 | Yes |
| 5 Harvest Trial | Yes | No | Not yet: the timing, the rings on faces and figures, the marks, the plates | Not yet. The idea is the strongest of the game and a child may miss it or be marked down unfairly |
| 6 The Storm Season | Yes | No, but the storm needs something to watch | Nearly: the people smile at four crosses, and the next press points away from trying again | Yes at the result and at the supper |
| 7 Mars Greenhouse Studio | Not built | | | |
| 8 The closing | Yes | No | Not yet: the postcard, the legs behind the board, Florence's empty box | Yes at the photograph that comes back with a part missing |
| The dome map | | | Nearly: the red plain is louder than the dome | |

## 2. The faults, in the order in which a child would notice them

One builder carries out this round. That builder may change `levels/shared/` and the named things in `dome/` listed here, and nothing else in `dome/`.

### Fault 1. Mars Greenhouse Studio is promised and missing

Build level 7 from its brief and from `../levels/7-greenhouse-studio/ANSWERS.md` (8 tiles by 3 rows, the horizon in row 110, the near edge in row 510). When its sample play and its mouse play pass at both sizes, set `HAS_STUDIO` in `game.js`, give the Studio its yellow sign on the dome map, and let "Continue Creating" and the storm's last button open it.

### Fault 2. The yellow rings cover the things they are about (Shortcut Spotter, Harvest Trial, the look step of Biggest Tomato Challenge)

In `05-search.jpg` of Shortcut Spotter twelve rings of 58 pixels lie over the picture: one over the name on the card, one over Dibber's eye, one in the middle of the giant tomato. In `07-sol-12.jpg` of Harvest Trial eleven rings lie over Pilar's mouth, over the figure on Dibber's chest (it reads "3(") and over the cards of the Frame. The rings may be pressed, so yellow is right. Their size and their place are wrong.

Change `P.ring` in `levels/shared/kit.js` and its style in `kit.css`, for every level:

1. **A waiting ring is drawn 30 pixels across**, with a yellow band 5 pixels wide and the dark edge 2 pixels wide inside and outside it, and nothing in its middle. The area that takes the click stays 58 pixels across.
2. **Under the pointer** (anywhere in the 58 pixels) it grows to 58 pixels in 0.12 seconds, and shrinks again when the pointer leaves.
3. **A ring that has been read** (the class `read`) keeps its size and has a band 3 pixels wide.
4. **No ring's centre is within 34 pixels of a figure, a name or a face.** The builder moves these: on Dibber, to the lower right corner of its body, never on the eye or the chest figure; on a card, to its lower right corner; on a person, to the shoulder nearer the middle of the picture; on a tank, to its rim at the right, clear of the level's figure and of the line; on the giant tomato, to its upper right edge; on the Frame, to the lower right corner of its frame.
5. **At the large tag's moment in Shortcut Spotter** (`26-big.jpg`) every ring is hidden from the instant the large tag hangs on the card until the result, so that Florence's long sentence stands over a clear picture.

`play.mjs` of levels 2, 3 and 5 pictures one ring under the pointer, and the script's own check of things lying over pressable things runs with the 58-pixel areas as before.

### Fault 3. Harvest Trial marks a child down who acted on the first clue

The drinking tank loses 6 litres each sol from sol 11 and must end at 90 or more. So the last moment to step in is sol 15, six seconds after the first pulse. Pilar speaks at sol 14 and Florence's two readings come at sol 18, after it is already too late. In the sample play the script stepped in at sol 15 and still ended at 89 with a cross. A first trial that goes badly is in the record and is allowed; a cross for a child who answered the first spoken clue at once is not fair.

The model is not changed. In `levels/5-harvest-trial/level.js` only:

1. **Pilar's bubble W166 comes at sol 12**, and Pilar looks at the drinking tank from then on.
2. **Florence's two readings W167 come at sol 14.** The figures are the run's own, as now.
3. **Each sol from 11 to 20 takes 2.5 seconds** on a first trial and 1.25 seconds on a repeat. Sols 1 to 10 and 21 to 30 stay at 1.5 seconds (0.75 on a repeat). The first trial then lasts 55 seconds.
4. **Stepping in counts from the click that stops the sols.** The sol in which the child clicked is the sol recorded as `noticedAt`, and no further water leaves the drinking tank while the sols are stopped or in the part of a sol that is left after the child closes the valve or swaps the card.
5. `play.mjs` steps in at sol 13 on the sample path and must end with the drinking tank at 96 or more and four ticks. `--again`, which never steps in, must still end at 60 with a cross for water.

### Fault 4. Harvest Trial, the first part: what is on the picture

1. **The words "Drinking tank" stand under the row of plates** (`07-sol-12.jpg`), so the plates read as the tank. The words move to directly under the tank's figure, centred at 100 across and 312 down. The row of twelve plate outlines moves down to between 345 and 372 down.
2. **Emeka's bubble W165 has no tail** and stands away from him. It keeps its place and gets a tail 14 pixels long on its top edge at 290 across, pointing up at Emeka in the window.
3. **The Frame opened large has no names on its cards** (`11-card.jpg`), against `dome/ANSWERS.md`, point 8, and it hides Yusuf. It moves to between 520 and 940 across and between 70 and 430 down. Each of its four cards carries its name under its picture in bold of at least 14 pixels, in at most three lines. The second card N14 behind the third is shifted 18 pixels up and 18 to the right, so that its yellow corner and the top of its picture are seen. While the Frame is open, Dibber waits at 990 to 1100 across.
4. **Each tank on a board or a card carries its own small shape above it** (the chapter's agreement, section 6.2): a tap for the drinking tank and a leaf for the greenhouse tank, each 22 pixels high. This is added on the comparing board of this level and on Emeka's tank board in the storm.

### Fault 5. Harvest Trial, the canteen: the marks, the plates and the people

1. **The marks do not stand beside their evidence** (`17-marks.jpg`): one tick floats under the food tester and none stands at the plates. Each mark is 44 pixels across and stands in these places: for the plates, directly to the right of the words "12 of 12 plates filled", 12 pixels from their last letter and on their line; for the food tester, at 985 across and 300 down; for the water, at 196 across and 250 down, as now; for the plants, at 1085 across and 100 down, as now. Under each mark, or beside it where that is clearer, stands the name of its check in white words with a thin dark edge, 15 pixels in bold: the four card names already written ("Plenty of food", "Good to eat", "Water left for everyone", "Healthy plants").
2. **The twelve plates are seen nearly edge-on**, 60 pixels wide and 12 high. They lean on a low white plate rack that tips them 55 degrees towards the camera, in one row from 300 to 980 across with their middles at 372 down, each plate at least 50 pixels wide and 32 high on the picture, with the food on it at least 22 pixels wide. The words of the count stand above the row at 318 down. The same is done for the plates of the storm (two rows of six on a leaning rack, from 985 to 1250 across and from 320 to 420 down, each plate at least 40 wide and 26 high) and for the plates on Pilar's trolley in Biggest Tomato Challenge (each at least 40 wide and 22 high). The supper's plates on the table are right as they are.
3. **The three people stand in a row and look at the camera through everything.** At the marks: with four ticks each calls `cheer()` once; with any cross their mood is `oh` for one second and then `calm`, and Pilar takes the pose `point` towards the first evidence that has a cross. While a note is open, the three turn their heads to that evidence.
4. **"Next" has the turning outline while Yusuf asks which card kept the garden going** (`20-pointed-food.jpg`). While the comparing board is open, nothing has the outline until a card whose check differs has been clicked; then the outline stands on "Next".
5. **The two halves of the comparing board have no titles** once Florence's sentence W184 has gone. Each half gets a title of at most four words above it, in bold of 16 pixels in the dark ink (new words W184a and W184b). Until they are written, the half's small card pictures stay as its only heading, as now.

### Fault 6. The Storm Season: the result and the storm

1. **The four people smile at four crosses** (`10-machine-marks.jpg`: Dibber's score is 90, no plate is filled, and everybody is happy). At the marks: with four ticks each calls `cheer()` once; with fewer, each has the mood `oh` for one second and then `calm`, Pilar looks at the plates and Emeka at his tank board. Nobody smiles at a cross.
2. **The turning outline stands on "Next" after a storm that fell short.** With fewer than four ticks it stands on "Try a different set of cards", and "Next" stays in the band without it. With four ticks it stands on "Next", as now.
3. **The names on the lower hooks cannot be read**: the cards shrink down the Frame until "Plates filled for everyone" is about 9 pixels. All four hung cards are the same size, 170 by 86, with names of at least 14 pixels in bold, on a stand from 45 to 225 across; the hooks are at 55, 160, 265 and 370 down. "Counts most" and "Counts least" keep their places. This is a change in `dome/frame.js` if the stand is drawn there, and it is allowed.
4. **Nothing can be watched while the storm runs.** The slate shows a dash for the whole storm and the dome is 140 pixels wide. Two changes:
   - **The slate counts.** From sol 1 the slate shows Dibber's score for that sol, from the model, rising as it rises, as the chest does in Harvest Trial.
   - **The dome is larger and the gap for it wider.** For the whole level Pilar sits from 265 to 385 across, Yusuf from 405 to 525, Leila from 710 to 810 and Emeka from 830 to 950; their speech buttons and bubbles move with them. The Garden Dome in the window is drawn from 524 to 706 across and from 91 to 215 down, and each of its three racks is at least 44 pixels wide. What the cards make Dibber do must be told apart there at a glance: a giant tomato at least 36 pixels across, a plant that reaches the dome's roof, a bare rack, or three green racks.
5. **Leila's face is behind Emeka's arm at the supper** (`21-end.jpg`). At the supper Emeka raises only the arm that is further from Leila, and Yusuf only the arm that is further from Pilar, so that all four faces are whole.
6. **The paper of earlier tries** at the foot of the stand is about 60 pixels wide with a yellow edge. It is 96 by 60, and under the pointer it shows its four cards' names above it in white words with a dark edge.

### Fault 7. Shortcut Spotter: the rest of the crowding

After fault 2 the picture has room. Four smaller things:

1. **The tomato care card is cut off behind Yusuf's head** ("p care rd"). It is clipped to the rack's left post above his head, whole, from 425 to 505 across and from 100 to 190 down, or it is left out of this picture if it cannot be whole there. The notes that speak of the care card (W71, W73, W74) open with the card brought forward beside them, 150 pixels wide, for as long as the note is open.
2. **The small chest in each logbook picture's row of arrows carries the figure 27 in every picture**, also where the score was 9. The small chest is a plain dark screen with no figure.
3. **The story button in the band says "Next" from the first tag**, and a press ends the search. It gets a name of its own (new word W64c). Until it is written, "Next" stays, and it never has the turning outline before the large tag hangs.
4. **The second case** uses the five sentences listed in `NEW-WORDS.md` when the writer delivers them; the water wheel, the food tester, the card and Dibber then get their rings back. Nothing else in the second case changes.

Leave the dusky light, the paper crown and the test pot as they are.

### Fault 8. The closing

1. **The postcard is the dullest picture of the game** (`13-postcard.jpg`): a grey-blue dome at dusk in which the green can hardly be found. The picture on the postcard is taken by day (the look of Greenhouse Tuner), from the south-west, with the Garden Dome filling 70 per cent of the card's width. In that picture the glass is drawn at no more than 10 per cent, the three racks are planted and each is at least 90 pixels wide on a card 560 wide, their lamp bars are magenta, the pennant in the child's colour is at least 30 pixels high, and at least a quarter of the area inside the dome's outline is leaf green. Check it at both sizes beside `13-healthy-tomatoes.jpg` of Greenhouse Tuner.
2. **Behind the Mission Debrief and the three questions are the legs of people under a table.** For the board and the questions the camera is the one of the step `after` (`12-after.jpg`), so that the strip under the sheet shows the table top and the plates.
3. **Florence's box is empty on the board.** It gets one sentence (new word W216a). Until it is written, the box stays empty, as now.
4. **One sentence on the board is grey** ("You stepped in during the trial ...", `01-board.jpg`). If that is a fade that had not ended when the picture was taken, the picture is taken 0.6 seconds later. If the sentence stays grey, it is drawn in the dark ink like the other five.
5. **The map of Mars shows [MM1] and [MM3], reports two missing files, and gives the turning outline to Space Station after Mars Farm is finished.** These belong to the builder of the map of Mars and are not repaired here. The main session is told: the map must mark game 16 finished and give the outline to game 17 when it is opened from this closing.

### Fault 9. Biggest Tomato Challenge: one sentence that can be false

In `sendCrate` both branches use W56 ("Twenty small tomatoes from rack 1 filled all 12 plates"). When the child's kept care from Greenhouse Tuner gives fewer than twenty tomatoes or fewer than 12 plates, that sentence is false. Then Florence says the new W56b, which gives the run's own two figures. Until it is written, the level uses the sentence already written for the same thing in Harvest Trial, "{filled} of the 12 plates are filled.", with the run's figure.

### Fault 10. The dome map

1. **The far plain is a loud orange-red and the dome is a white cage on it.** In `map.js` only: the plain beyond the plot is `#b5553a`, by the colour that the shared ground takes if it takes one, or else by the scene's haze. If neither can be done without changing the shared shell, leave it and say so in `NOTES.md`.
2. **The dome on the map:** its ribs are drawn at 60 per cent of their present thickness, and each planted rack is drawn 1.5 times its true size, at least 70 pixels wide, with its magenta lamp bar. The map may enlarge them; the levels do not.
3. **The small yellow button with a picture of the Frame** has no name. Under the pointer its name "Score Frame" stands beside it in white words with a thin dark edge, 15 pixels in bold.

### Fault 11. The opening

Leave it. One thing only: in `13-plant.jpg` Yusuf's head is tilted far over while the child plants. His head turns towards the rack by no more than 50 degrees and does not tilt.

### Fault 12. Reward Remix

1. **The water figures have no unit** ("40", "55") while the food has "kilograms". The word "litres" stands under each water figure on the evidence tiles and on the result card, at the size of "kilograms" (new word N36).
2. **The names on the four cards of the Frame are about 13 pixels.** Each card is 112 by 104 with its name in bold of 14 pixels in at most three lines, and the Frame runs from 166 to 622 across.
3. **Four decisions where the brief expects five.** Leave it. The sample path shares the beads twice, chooses which rack to run and keeps a rule, and the second rule gives four ticks; a fifth decision would only be a third rule made for the count's sake.

### Fault 13. Small things left as they are, each with its reason

- **"Sol 20 of 32" does not move in Biggest Tomato Challenge.** Leave it; the level is about tries, not sols.
- **"Send the other crate" is still offered when both crates have been sent.** Leave it; it sends the first crate again, which lets a child compare as often as wished.
- **The ride is the plainest picture.** Leave it; it lasts twelve seconds and the dome that follows is the reward.
- **Yusuf's care card glides in the opening.** Leave it.
- **The plants in the two racks of Reward Remix look alike.** Leave it; both are healthy, and the difference is in the tank, which is the lesson.
- **Pictures a little over the colour check.** Leave them, as the director did for Greenhouse Tuner. The builder lists in each level's `NOTES.md` every picture above 0.10 per cent with a cut-out of the place, and repairs none in this round.
- **The guard added to `dome/frame.js`** (a try with fewer than four cards stopped the level). It stands. A repair of a stop is not a design change; it is written into `dome/README.md` in one sentence.

## 3. Answers to every open point in the QUESTIONS files

### `game/QUESTIONS.md`

1. **The Studio is not built.** Fault 1.
2. **The storm's sign after the storm.** It stands.
3. **The colour of the far plain.** Fault 10, point 1.
4. **Music.** It stands, the two levels without music included, until the owner chooses pieces for Mars.

### The opening

1. Which door: it stands. 2. W1 shown twice: it stands. 3. The sixth "Next": it stands. 4. The gliding card: it stands. 5. **The names of the four colours:** the buttons show the colour alone, and no word is asked for. 6. The ride as its own scene: it stands. 7. The second pennant: it stands.

### Greenhouse Tuner

All eleven were settled by `levels/1-greenhouse-tuner/ANSWERS.md`, and the builder's later notes show them carried out. Nothing more.

### Biggest Tomato Challenge

1. The fifth "Next": it stands. 2. W45 only after thinning: it stands. 3. The scores of the other cards as sols sooner and litres saved: it stands. 4. The grey controls: it stands. 5. The yellow rims of the crates: it stands. 6. The tester's dots large in the note: it stands. 7. **W56 for every number of plates:** it does not stand. Fault 9.

### Shortcut Spotter

1. The child's own run as the case only when the sentences are true of it: it stands. 2. The opened logbook picture over the rack: it stands. 3. One ring for the four plants: it stands. 4. and 5. The second case and its missing words: fault 7, point 4. 6. The arrow under "Fastest harvest" points down: it stands.

### Reward Remix

1. The second set of priorities only after a first finish: it stands. 2. The last "Next" as a press that moves on: it stands. 3. The rule on the Frame is run first when it has not been run: it stands. 4. **The old card partly behind the evidence:** it moves 40 pixels to the left, so that its tag "Reward hacking" is whole. 5. The limits taken from the model: it stands.

### Harvest Trial

1. W162 on the first two pages: it stands. 2. The chest shows the sol's share of the score: it stands. 3. The same shortage after a cross for water: it stands. 4. Beads can move during the trial: it stands. 5. The two tanks at the end: it stands, with fault 3, point 4. 6. One click or drag swaps the two water cards: it stands. 7. **The three people behind the counter:** it stands, with fault 5, point 3. 8. The grey valve wheel before the sols begin: it stands. 9. The left half of the board: it stands.

### The Storm Season

1. The narrower table: it stands. 2. The cards lose their yellow rim while they cannot be moved: it stands. 3. **The plants in the window:** fault 6, point 4. 4. The two tanks on one small paper after the storm: it stands, with fault 4, point 4. 5. The order of the eight cards mixed once: it stands. 6. The old names for `?at=`: it stands.

### The closing

1. "What did Dibber optimise?": it stands, as the plan says. 2. **Florence on the hand-over's first page:** it stands. 3. Two ways to the map: it stands. 4. The three choices outside the joined game: it stands. 5. **The water card of the debrief when no sentence fits:** it stands; a card without a true sentence is left out. 6. Emeka looks at the mast: it stands.

## 4. New words

Six items are added to `../WORDS-NEEDED.md` under "After the proud test of the whole game (23 December 2026)": W56b, W64c, W184a, W184b, W216a and N36. The five sentences for the second case of Shortcut Spotter are already listed in `NEW-WORDS.md`. The builder writes none of them, and each fault above says what the level shows until the writer delivers.

## 5. What is proved when the round is done

Every picture is new; nothing is ticked off from an older one.

- Level 7: the sample path, `--fresh`, `--challenge` and the careful and careless mouse at 1280 by 720, and the sample path and the careful mouse at 1366 by 768.
- Levels 2, 3, 4, 5, 6 and 8: the sample path at both sizes and the careful mouse at 1280 by 720. Level 3 also `--fast`. Level 5 also `--again` and `--feed`. Level 6 also `--again`.
- The dome map with 1, 5 and 9 parts done at both sizes, and `join.mjs` at both sizes with the Studio in it.
- Then one play of the whole joined game from the title to the map of Mars at 1280 by 720, which has never been made.
- One contact sheet for each run, and these pictures side by side on one sheet for the next judgment: `05-search` of Spotter, `07-sol-12`, `11-card`, `17-marks` and `20-pointed-food` of Trial, the marks of a failed storm and the storm at sol 25, the supper, the postcard, and the dome map.

## 6. What this review could not judge

Movement, sound and the turning outline in motion; how long the levels really take on a laptop; the paths and mouse runs that were not opened; the second case of Shortcut Spotter; the model's figures, which were taken from the briefs and the logs; and whether 2.5 seconds a sol gives a real child time enough in Harvest Trial, which only a child's play can show.

# Round 2: the judgment of the round that was carried out (23 December 2026)

Written by an independent design reviewer who did not design or build the game. No game code was changed and nothing was rendered for it; the only files made are six cut pieces of the whole-play sheet in `game/review-round2/`. This is the second and last round. The builder carries out section 3 and 4 below, decides nothing, and the main session checks the new pictures. All places are in the 1280 by 530 picture and are scaled by the width at 1366 by 768.

## 1. What this was judged from

The side-by-side sheet `game/pictures/side-by-side-20261223-1280.jpg`; the whole of the play sheet `play-1280x720-20261223-190506/sheet.jpg`, read in six pieces so that all 179 pictures could be seen; the Studio's sample sheet `-144618`; and fifteen pictures at full size: `70-search`, `117-sol-12`, `122-card`, `128-marks`, `143-machine-storm-25`, `144-machine-marks`, `155-end`, `159-board`, `171-postcard` and `109-result` of the whole play, `08-grown` and `10-florence` of the Studio, and `16-result` of Reward Remix at 1366 by 768. The builder's notes and the Studio's questions were read. The other paths, the mouse runs and the other pictures at 1366 by 768 were not opened.

## 2. The four questions, for the whole game

- **Is it long enough?** Yes. The Studio now exists and opens after the storm, so the hour is filled.
- **Does it need more activities or scenes?** No. The storm now has a score that rises on the slate and a dome in the window that shows what the cards made Dibber grow, and that was the one scene that lacked something to watch.
- **Am I proud of it?** Yes, when the five small changes of section 4 are made. The three things that stood in the way are mended: the rings are small and sit beside what they are about, the Harvest Trial's sample play ends with four ticks beside their evidence, and the postcard is now one of the brightest pictures of the game. The failed storm, with nobody smiling, a slate that says 90 and four crosses, is still the best picture of the lesson, and the supper that follows a good storm is the warmest.
- **Am I impressed by the experience a child will have?** Yes. A child grows the giant tomato, finds the shortcuts in the logbook, shares the beads, saves the drinking water, chooses the cards for the storm and then gets a dome of their own. Each step is done by hand and each has its own picture.

Movement, sound, the turning outline in motion and the real length on a laptop cannot be judged from pictures. Whether 2.5 seconds a sol is time enough in Harvest Trial is still something only a child's play can show.

## 3. Decisions on the builder's points

1. **The grown lettuce measures 129 pixels where 130 were asked.** Accepted. One pixel cannot be seen.
2. **The opened Frame in Harvest Trial is about 385 pixels high, not 360.** Accepted. In `122-card.jpg` it stands from about 55 to 445 down, all four names are read, and it covers neither Yusuf nor the sol sign. It must not grow past 450 down.
3. **Reward Remix, "Water left in the greenhouse tank" in four lines.** Accepted at 14 pixels on a card 112 by 104. The words stay whole; nothing is shortened.
4. **Reward Remix, "kilograms" touches the edge of its small tile.** Changed. In each row of four small tiles under a rack, the food tile is 84 pixels wide and the other three are 62 pixels wide each, so the row keeps its length. "kilograms" keeps its size and has at least 6 pixels clear on each side. The large card on the left stays as it is.
5. **The closing's board is let down in front of the after-supper view.** Accepted. The strip under the board shows the table and the plates, which is what was asked. One change: while the board or a question is open, the child's figure, which now stands without a head under the board's right-hand corner, is hidden, and it is shown again at the step `after`.
6. **The postcard's tomato rack at 4.65 times its size.** Accepted, for the postcard only. The picture is right.
7. **The lost click in Reward Remix at 1366 by 768.** Not accepted as proved. The script waits up to 8 seconds for a dragged bead to be in its new place before the next click. Reward Remix's sample play is then run three times one after another at 1366 by 768, with no other play running. If all three pass, it was the machine. If one stops, a child could lose a click too: the level then takes a click on a rack's button from the moment the bead is let go, without waiting for the bead to settle, and the three runs are made again.

The Studio's `QUESTIONS.md`: point 1 (seven crops from a model of three), point 2 (ten decorations in two columns of five), point 3 (the tab and the board change the same rule), point 4 ("Undo" without a limit of twenty) and point 5 (the sun drawn by the level) all stand. Point 6 stands with the change in section 4, point 2.

## 4. What still stands in the way, each with its change

1. **Florence speaks five sentences at once in small letters in the Studio** (`10-florence.jpg`: "Dibber's score counts ..." five times over, in three lines of about 16 pixels). When the child changes Dibber's rule, Florence says only the one sentence of the card that was hung or moved last, in the band's usual 22 pixels. No sentence in Florence's band is ever drawn smaller than 22 pixels in any level; if words do not fit, the band shows fewer sentences, not smaller ones.
2. **The Studio's figures have no unit** ("6", "2.6", "3" over the baskets and "74" at the tank). The word "kilograms" stands under each basket's figure and "litres" under the tank's figure, in white with a thin dark edge at 13 pixels in bold. Both words are already written.
3. **The grown red lettuce in the Studio is about 250 pixels wide** and lies over the fountain and the gnome beside it (`08-grown.jpg`). No grown crop is drawn wider than 150 pixels in the near row or 110 in the far row. The lettuce is made narrower by its scale across only; its height stays.
4. **Two tags are cut off in Shortcut Spotter** (`70-search.jpg`: "Shortcu" at 265 across, under the logbook's edge). The four tags are drawn in front of the logbook, and each tag is whole, with at least 4 pixels between a tag and the picture's left edge.
5. **In Harvest Trial's marks the words "Water left for everyone" touch the slate** (`128-marks.jpg`). The slate "Dibber's score" stands 20 pixels lower, with its top at 325 down.

Left as they are: the people smile while a storm that will fail is still running, because they do not know yet; Yusuf's hands are in front of his mouth in the one picture of the cheer, which is a moment of a movement; the Studio is in dusk light and its child is small, which suits a place for making and not for a story. The map of Mars still shows [MM1] and reports two missing files; that belongs to the builder of the map of Mars and the main session is told.

## 5. Words for the writer

No new sentence is needed for this round. Sections 3 and 4 use only words that are already written. I did not check whether every item of round 1 (W56b, W64c, W184a, W184b, W216a, N36 and the five sentences of Shortcut Spotter's second case) has been delivered: "litres", the two titles of the comparing board and a sentence of Florence's on the board are seen in the pictures; the others lie on paths I did not open, and the main session should check them against `../WORDS-NEEDED.md`.

## 6. What is proved when this is done

New pictures at both sizes of: the Studio after a growing and after a change of rule; Reward Remix's result; Shortcut Spotter's search; Harvest Trial's marks; the closing's board. Three runs of Reward Remix at 1366 by 768. Then one whole play at 1366 by 768 without a stop. The main session looks at these; no further judgment by a reviewer is planned.
