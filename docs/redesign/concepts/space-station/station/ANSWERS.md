# The shared station: the design agent's answers

These answers are for the station's builder and for the builders of the levels. They were made from the eleven sample pictures at both sizes (`pictures/samples/sheet.jpg` and `sheet-1366.jpg`, and the single pictures of the opening, the cargo view, the spacewalk, the docking screen, the Lab, the planning sheet, the day, the Studio, the sunrise and the map at 1280 by 720), from `QUESTIONS.md`, from `README.md`, and from the sample sheet of Mars Landing. No code was run and nothing was played. Positions are given, as in the briefs, for the picture of 1280 by 524. A level's builder decides nothing that is answered here.

## 1. Is the look approved?

**Yes. The look is approved as the standard for the levels,** with the repairs in section 5.

What is good and must be kept: the camera is among the people in every room; the faces are large and can be read; each room has its own colour (pale blue and teal in the Hub, deep blue at the docking screen, green in the Lab, warm paper and wood round the planning sheet); the great window and the Earth are in nearly every picture; nothing that only tells is yellow; the last picture, with one small red point over the dark Earth, is exactly right. The cargo view, the spacewalk, the sunrise and the last picture need no change at all.

The look is not yet right in three places, and each has an exact repair below: the names on the station map, the job cards under the planning sheet, which have no names, and Zara's face at the docking screen, which is dark.

## 2. The people, compared with Mars Landing

Zara and Tomas are the same persons in both games: the colours of their skin and hair are the same figures in both `folk.js` files, and they read as the same two people in the pictures. Three small things differ.

1. **Noor's colours.** In `station/folk.js` set Noor's skin to `#b07a52` and her hair to `#1f1a20`, which are Mars Landing's figures.
2. **The ties on Noor's plaits.** They are red-orange here and teal in Mars Landing. Make them teal here (`COL.teal`). The cord of her glasses stays red-orange.
3. **Zara's ponytail.** Leave it here; it is right. Mars Landing draws her with short curly hair and no ponytail when her helmet is off. That is for the main session to pass to Mars Landing: on Mars the same ponytail should hang down behind her head. Nothing changes in this game.

Noor wears her glasses on her nose here and round her neck in Mars Landing. Leave it: she is working at the bench here, and the cord shows in both.

## 3. The points in QUESTIONS.md

### Tuned numbers

1. **The strap's list of times.** Leave it. The result the brief asks for comes out on every try.
2. **Backing out after a bump: 4 seconds on the trainer, 8 on the real approach.** Leave it. The trainer should cost less than the real thing.
3. **A late take-over backs out to 12 metres first.** Leave it. It is what Autodock itself would do, and it gives every child time to fly.
4. **Florence's plan allows for the child's time to click.** Leave it. Her guidance must work for a slow child, because Florence is never wrong.
5. **The day's times change when the child sorts the jars first.** Leave it. Every sentence and card that gives a time of the day must take the figure from the record of that day, and never from the list of 12, 30, 40, 65, 47 and 80 minutes.
6. **Six generated samples, then the list starts again.** Leave it. Six is more than a child will ask for.

### Where the plan's measures could not be kept

1. **The picture is 530 and 578 pixels high, not 524 and 572.** Leave it. It is inside the 12 pixels that DIRECTION.md allows, and `spot()` shares the positions out. DIRECTION.md now gives the measured sizes.
2. **The wide view as a dolls' house with larger people.** Leave it. It is better than the plan: the people are about 85 pixels tall and each room reads at once.
3. **The Hub drawn wider for docking and supper.** Leave it. A window beside the screen is worth more than a true width.
4. **No lower beam in the spacewalk view.** Leave it, in that view only. The station map, the wide view and the postcards keep both beams.
5. **Plates that stand off their place with a thin white line.** Leave it. The line is 2 pixels wide and ends in a white dot 8 pixels across at the true place, as now.
6. **The Garden's emblem above the middle window, on both sides.** Leave it. This is now the rule in DIRECTION.md, and the main session should tell the map builder and Mars Landing, which draw the Garden from the same mark.

### For the director to decide

1. **Zara in front of the claw's picture in the opening.** Change it. Zara's middle stands at 583 across, which is the line between the astronaut's column and the robot's column. The top of her head is no higher than 272 down, she is at least 200 pixels tall, and her ponytail rises straight up between the two round pictures without touching either. The net bag stays where it is, at about 640 across and 380 down. All three round pictures at the head of the board are whole in every picture of the opening. `levels/0-opening/BRIEF.md` now says this.
2. **Cards 40 pixels high on the wall.** Leave the size. On the wall a card is its picture only, with no words, never smaller than 56 wide by 40 high. The sentence is read on the opened board, which shows one column at a time in the evidence column: each card is a row 76 pixels high, with its picture 96 by 64 on the left and its sentence on the right, 200 pixels wide, in dark words of 15 pixels on lines of 19, in up to four lines. Five rows are 380 pixels and fit between 100 and 504 down. The longest sentence written so far needs three lines. A click on a row shows that card large, as DIRECTION.md already says.
3. **Three job names on the other side of their ring or above it.** Leave it. A name may stand on any side of its ring. It never covers a person's face, another ring or another name, and it is never further than 12 pixels from its own ring.
4. **The docking card for a child who asked Zara to fly.** New words are needed (W-B6, three more cases, in `WORDS-NEEDED.md`). Until they are written, `board.js` shows no W-B6 card when `real.by` is not the child, because the board must never say something that did not happen. The card W-B5 still shows.
5. **"missed it 2 times".** Leave it. It is the writer's sentence and it is clear.

## 4. Faults seen in the pictures

1. **The names on the station map cannot be read where they cross the station or the Earth's bright rim.** This is a real fault. Three changes:
   - The names on the map are 18 pixels, weight 800, white, with a dark edge that holds on white: `-webkit-text-stroke: 5px #141c30; paint-order: stroke fill; text-shadow: 0 2px 0 #141c30`. That gives an edge of about 2.5 pixels all round. No plate, pill or box goes behind a name.
   - The name "Space Station Studio" moves from under its plate to the right of it, on the plate's own middle line, starting 14 pixels from the plate's edge, over the dark sky. Where it stands now it reads as the name of the plate of Station Expansion Day.
   - A click on a name does the same as a click on its plate.
   The other eight names keep their places. The proof is one picture of the map at each size, at noon and at night, in which every name can be read.
2. **The names of the jobs in the wide view of the day are small.** They can be read at full size, so this is a small fault. Use the same style as the map's names: 18 pixels, weight 800, with the 5-pixel edge.
3. **The six yellow tiles under the planning sheet carry pictures only.** This is a real fault, and the brief already asks for names. Each job card is 100 pixels wide and 112 high: its picture, 40 pixels, above its name in dark words of 14 pixels on lines of 16, weight 800, in up to three lines. The row of cards stands from 404 to 516 down. The planning sheet stands from 96 to 396 down, each lane is 92 pixels high, and each lane's round head is 76 pixels across. A card laid in a lane keeps its picture and shows its name when the pointer is on it; the cards in the row always show their names. `levels/5-crew-combo/BRIEF.md` now says this.
4. **Zara's face at the docking screen is dark and grey.** The brief says that her face is lit by the screen. Give her face the same soft light of its own that Mars Landing gives Noor's (`emissive` in the skin's own colour, strength 0.24) in this view, and add a pale blue light from the screen on her near cheek, so that her skin reads as the same colour as in the opening.
5. **The three figures under the docking screen have no words.** That is right for the shared picture. The level adds them (W-K26 and W-K27), and the level's builder is told here that they must be there.
6. **The Sorter's screen is too small to read, and nothing names the machine.** The rows are about 20 pixels high. Within the Sorter's place (280 to 480 across, 130 to 400 down): a band 56 pixels high at the top holds its round eye, the name "Sorter" printed on the casing in dark words of 18 pixels, and one round glass 52 pixels across that shows the percentage of the kind it chooses, in figures of 20 pixels, as the agreement's section 6.2 asks. Under it the screen is 184 pixels wide and 160 high, with five rows of 30 pixels: the kind's picture at 24 pixels, the count and the percentage in figures of 20 pixels. The five drawers stand under the screen in one row, each 34 pixels wide and 40 high, with the kind's picture on its front.
7. **The knitted kestrel in the opening is cut by the left edge.** Its middle is never nearer than 60 pixels to an edge of the picture, in any level.
8. **`README.md` calls the toy a knitted robin.** It is a kestrel, as the code and DIRECTION.md say. Correct the word in the README.
9. **The bars of the day's strip carry pictures about 18 pixels high.** A bar shows its job's picture only where the bar is at least 28 pixels wide, and then at 24 pixels. A narrower bar shows no picture.
10. **The warm lights of the cities at night.** Leave them. They are small, amber and far below, and cannot be taken for a button.

## 5. Which repairs come first

**Before any level builder starts,** the station's builder makes these, and takes one new picture of each at both sizes:

- the map's names (fault 1), with the proof pictures at noon and at night;
- the people's colours and ties (section 2, points 1 and 2);
- the job cards with their names and the new measures of the planning sheet (fault 3), because `board.js` and `station.js` draw them;
- the opened board's rows and the wall's cards (decision 2);
- the missing W-B6 card when Zara flew (decision 4);
- the kestrel's distance from the edge and the word in the README (faults 7 and 8).

**These can wait for the level that uses them,** but are made in the shared files by the station's builder, not by the level's builder:

- Zara's place in the opening (decision 1), with level 0;
- the light on Zara's face at the docking screen (fault 4), with level 3;
- the Sorter's screen, name and round glass (fault 6), with level 4;
- the names of the jobs and the pictures on the strip's bars in the wide view (faults 2 and 9), with level 5, which uses the wide view first.

## 6. What was and was not checked

Checked: both contact sheets, and ten of the eleven pictures at full size at 1280 by 720 (not the last picture, which was judged from the sheet). The pictures at 1366 by 768 were judged from their sheet only. The colours of the people were compared in the two `folk.js` files and in the two sheets. The lengths of the board's sentences were read from `board.js`.

Not checked: movement, sound, glow and soft shadows, which this machine does not show; the models' numbers, which were taken from the builder's report; the map at any light other than noon; and whether the measures given here for the job cards, the opened board and the Sorter fit when built. Each of those needs its proof picture.
