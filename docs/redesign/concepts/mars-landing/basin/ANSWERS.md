# Answers on the shared place of Mars Landing

Written on 22 December 2026 by the design agent, who did not build the basin, after looking at the two contact sheets and at eleven of the fifteen pictures at full size at 1280 by 720 (opening, trainer, scout, slope, fusion, dust, gate3, touchdown, studio, closing, chart, colours). The pictures at 1366 by 768 were judged from their contact sheet only. No code was run or changed for these answers. Where an answer changes a brief or the direction, that file has been changed and says so.

A builder carries out each answer exactly. All shares are shares of the picture (1280 by 530, or 1366 by 578), not of the page.

## 1. Is the look approved?

**Yes. The look is approved as the standard for the levels,** on condition that the repairs of section 5, group A, are made first.

Against the four points of section 14 of the direction:

1. **No part of Mars reads as yellow.** Passed. Yellow buttons, rings and signs are the most vivid things in every outdoor picture. The one place where the ground competes with them is the chart table (repair R6).
2. **The faces can be read.** Passed in the chart room, the cabin, Final Descent, the ground and the closing. Failed in Touchdown (repair R1) and weak for Noor, whose face is dark and half behind her magnifying glass (repair R5).
3. **The dusty scenes are pale and flat without being blank.** Dust Storm passes: the flag, the aim ring, the ridge and both faces can be made out. Touchdown is too near to blank in its lower half and Petrel fades into it (repair R1).
4. **Figures read while something moves.** Height, clock, fuel, the seconds in the band and Beady's confidence pass. The height gauge of Sensor Fusion fails (repair R8).

What is best and must not be lost: the gate 3 picture (the fullest band fits with every label whole), the cabin in clear air and in dust, the plum and rust ground outdoors, the blue glow of the closing, and the two different shapes of Beady's "safe" and "not safe" marks.

## 2. The fourteen points of `QUESTIONS.md`

1. **Cards e1, e2 and e3.** Leave it. e1 like t1, e2 like t2 and e3 like shelf picture u4 is right, and the readings come out at 99. The brief of Terrain Trainer now says so.
2. **Beady on spot 3 at gate 3 in the third set.** Change `descent-model.js`: set 3, gate 3, spot 3 is `[false, 80]` (not safe, 80), the same as at gates 1 and 2, because dust-devil tracks on spot 1 change nothing on spot 3. The guide still heads for spot 2. Add the row to `model-check.mjs`. The brief of Final Descent now says so.
3. **The drawn height above 150 metres.** Leave it. The figure is always the true height. Two conditions: Petrel never appears to rise while the figure falls, and the ground comes visibly nearer in every leg. The brief now says so.
4. **Touchdown's numbers.** Both: a smaller Petrel and lower feet. See repair R1.
5. **The basin does not fill the table.** Leave the square squares and the pale edge. Put the basin in the middle of the table top so that the pale edge is equal on the left and the right (it is now about 9 per cent of the width on the left and none on the right). The pale edge is furniture and carries nothing. The brief now says so.
6. **Petrel's nose raised by 11 degrees in Dust Storm.** Leave it. A craft gliding under a wing may fly nose up, and the picture holds the horizon and both flags.
7. **The names of the Sensor Fusion screens inside the screens; the oval porthole.** Leave both. The brief now puts each name, with its small drawing before it, inside the top 14 per cent of its screen. The small drawings (a lens, a dish, a ruler) are missing from the sample and are added (repair R8).
8. **Beady's confidence beside its chest, and the plate.** Leave the glass beside the chest; the agreement asks only that it is plainly Beady's, and the name beside it does that. The rule: the glass's nearest edge is within 2 per cent of the picture's width of Beady's outline and nearer to Beady than to any person or other machine. The shell's glass has no bar, and none is added. The yellow plate is built (repair R2). The brief of Terrain Trainer and section 3 of the direction now say so.
9. **Heads in Petrel's window up to 1.4 times their true size.** Leave it, with a limit: 1.4 at most, and only in views of Petrel from outside (Final Descent, Touchdown, the chart). In the cabin, on the ground and in the closing the heads are their true size.
10. **The chart's row of small buttons on the demonstration page.** Leave it. The builder of the joined game takes them from the shared code.
11. **The names on the chart's signs.** The signs of parts 1 to 5 and 7 carry the specification's own names of those parts, which already exist, and the signs of the opening, Touchdown and the closing carry N23, N21 and N22. `WORDS-NEEDED.md` now lists N25 to N30 so that the writer gives the six names their numbers. Until then the builder reads them as now. Nobody writes a new name.
12. **The closing's ramp.** Repair R9.
13. **Dawdle's first place.** Dawdle's first place moves to the place of the sample picture: `COUNTRY.start` becomes `[120, 470]` and Dawdle faces west. No thing of the country moves. Petrel stands small on the skyline to the north-east. The brief of the Studio now says so. See also repair R10.
14. **Every ground colour a third nearer to mauve.** Leave it. The outdoor ground measures about `#82514d` to `#99544d` in the pictures, which is right: rust and plum, far from yellow. Change no outdoor colour.

## 3. The faults the builder reported

- **Touchdown: the faces are above the picture and Petrel's top is cut off.** Repair R1.
- **The basin does not fill the chart table's width.** Leave it, centred (point 5).
- **Beady's confidence stands beside its chest.** Leave it (point 8).
- **The names of the Sensor Fusion screens stand inside the screens.** Leave it (point 7).
- **The closing's ramp does not reach Petrel's hatch.** Repair R9.
- **Noor holds her magnifying glass beside her face.** Repair R5.
- **Touchdown's dust billows and shadow rays are faint.** The billows are repaired in R1. Leave the shadow rays out altogether: delete them, because faint rays in pale dust read as dirt on the picture.
- **The ground in the Studio picture is plain near Dawdle.** Repair R10.
- **The basin on the chart table and the Landing Chart is a strong red.** The Landing Chart measures about `#c26755` (saturation 47 per cent): leave it. The chart table measures about `#de7862` (saturation 65 per cent, lightness 62) and is the one ground that competes with the yellow rings: repair R6.
- **The yellow plate on Beady's chest is not built.** Repair R2.
- **The chart's signs have no word numbers.** Point 11.

## 4. Faults seen in the pictures that the builder did not report

- **Beady has fallen over at the chart table** (scout and slope): it lies on its side at the bottom left, from 72 to 95 per cent of the height. Repair R3.
- **The ring of Kettle Rim is half hidden** behind the crater's rim on the chart table; only an arc shows. Repair R4.
- **Beady's confidence has no name beside it** on the chart table (Beady's pick), on the camera screen of Sensor Fusion, on Beady's screen in the cabin and on Beady's reading in Final Descent. The agreement (section 6.2) asks for the name in every picture. Repair R7.
- **The height gauge of Sensor Fusion** shows its large figure and its decision height in grey on dark glass, and the seconds run over the right edge of the screen. Repair R8.
- **In the opening Beady's lens is turned away from the child,** so the child's first sight of Beady is the back of a drum. Repair R5a.
- **The Studio's sample is called sunset but the sun stands high,** about 28 per cent of the picture's height above the skyline, and Dawdle's wheels are cut off by the bottom edge. Repair R10.
- **Beady's card in Touchdown has no frame,** while Ping's has one, so the two do not read as a pair. Its pale picture is right (Beady sees only pale dust). Repair R1.
- **Touchdown's fuel figure has no label.** Repair R1.
- **Tomas in Terrain Trainer** shows only a head and two forearms lying on the table, as if he had sunk into it. Repair R11.
- **The plate on Beady's chest is drawn now as a grey oval with a dark rim,** which looks like a button that is switched off. A button that cannot be used is not shown. Repair R2.

## 5. The repairs, with figures

Each repair is proved by a new sample picture at both screen sizes in a new pictures folder, and the colour check is run again on each.

### Group A: before any level builder starts

- **R2. Beady's plate** (`machines.js`). The oval on Beady's chest becomes the plate, with two states. Off: the chest's own cream, no rim, no shadow, so that it cannot be told from the chest. On: the kit's yellow fill, a dark edge and a hard shadow, registered through `click.js`, and able to carry the turning outline. At Terrain Trainer's camera it is at least 8 per cent of the picture's height across. Sample: the trainer picture with the plate on.
- **R3. Beady at the chart table** (`ship.js` or `demo.js`, wherever it is posed). Beady stands upright on its stand from 2 to 13 per cent of the width and 40 to 86 per cent of the height, as the brief says, its lens turned to the table. If the stand cannot be seen whole at that place, the builder moves nothing else and reports.
- **R4. Rings on the chart table.** Every yellow ring on the table is drawn whole: lift a ring above the highest block inside it, or draw it without depth testing. A ring is never cut by the ground.
- **R5. Noor's magnifying glass and face** (`folk.js`). At rest Noor holds the glass at chest height in front of her, and its ring never lies over her face from the camera of any brief. When she points with it, her arm is straight and the glass is at arm's length. In the opening her arm is stretched towards the window with the glass against it. Lighten her face with the same fill light the other two have until her eyes and mouth can be made out at a head of 10 per cent of the picture's height; change no skin colour.
- **R5a. Beady in the opening.** Beady is turned three quarters towards the child, so that the whole lens can be seen, and turns to Mars only when a step of the opening's brief says so.
- **R6. The chart table's ground.** Lower the strength of the table's own lamp until the flat ground of Crate Flats measures between `#b86252` and `#c66a58` in the picture (saturation at most 50 per cent, lightness at most 56), which is the tone of the Landing Chart. Change no colour in `mats.js`. Pale Pan stays the palest ground on the table. Put the basin in the middle of the table top (point 5).
- **R7. Beady's name beside every confidence.** On a screen that shows several of Beady's figures, the name N2 stands once, in white words with a thin dark edge, inside the top left of that screen, at 14 pixels or more. Beside Beady's pick on the chart table it stands to the right of the figure. On the camera screen of Sensor Fusion it stands to the left of Beady's mark on the lower strip. It never has a pill or a box.
- **Point 2,** the one figure in `descent-model.js` and its row in `model-check.mjs`.
- **R11. Tomas in Terrain Trainer.** Raise Tomas so that his shoulders and chest show above the table edge, his upper arms come down from the shoulders and his elbows rest on the table. His head stays between 76 and 96 per cent of the width and at least 10 per cent of the picture's height.

### Group B: before the level that uses it starts

- **R8. The height gauge and the screens of Sensor Fusion** (before group 3). The large height figure is pure white, the same size as now. The decision height's figure is white and at least 22 pixels high at 1280 by 720. The seconds stand wholly inside the screen, under the decision line, with their right edge at least 4 per cent of the screen's width inside the frame. Each screen's small drawing (a lens, a dish, a ruler) stands before its name, at the name's height.
- **R1. Touchdown** (before group 4).
  - Petrel stands from 37 to 63 per cent of the width with its feet at 50 per cent of the height at the start. The whole of Petrel is inside the picture, with the top of its climb engines no higher than 3 per cent of the height. If the top does not fit, lower the feet by up to 4 points, to 54 per cent, and make Petrel no narrower. The heads in the window are at least 6 per cent of the picture's height, at 1.4 times true size at most. The brief now gives these figures.
  - Thin the dust between the camera and Petrel until the band on Petrel reads as teal (saturation at least 30 per cent in the picture) and the white body is at least 10 points of lightness lighter than the dust behind it. The dust behind Petrel and along the ground stays as thick as now.
  - The billows are 8 to 12 low rounded shapes, each at least 6 per cent of the picture's width, lighter than the haze (about `#f0d6c6`) with a plum-pink underside (about `#b98f93`), streaming outwards along the ground between 60 and 88 per cent of the height. None lies over a card, and the ground between 40 and 60 per cent of the width stays open enough for the ring of step 4 to be seen whole.
  - Delete the shadow rays.
  - Beady's card gains the same thin grey frame as Ping's card. Its picture stays pale.
  - The label W5.29 stands under the fuel figure, as in Final Descent. The brief now says so.
- **R9. The ramp** (before group 4, because Dawdle rolls down it at the end of Touchdown). The ramp is Petrel's own: its upper end meets the sill of an open hatch in Petrel's side, and its lower end rests on the ground. In the closing's picture the ramp still runs across the picture so that the three sit along it at 28, 46 and 64 per cent of the width, and the hatch stands at 84 to 90 per cent of the width: a dark opening at least 6 per cent of the picture's width wide and 14 per cent of its height high, with the band in the child's colour round it and the hatch lamp above it. Move or turn Petrel to bring the hatch there. Remove the grey block under the ramp. Beady stays on the ramp's edge at 80 per cent. The brief of the closing now says so.
- **R10. The Studio** (before group 5). `COUNTRY.start` is `[120, 470]`, facing west (point 13). At the sunset setting the centre of the sun stands between 4 and 10 per cent of the picture's height above the skyline, in the west, as in the closing. The camera is the brief's: behind and above Dawdle, with Dawdle about 12 per cent of the picture's width and its wheels no lower than 92 per cent of the height. Within 30 metres of Dawdle the ground carries wind ripples (low ridges 2 to 4 metres apart, one shade darker than the ground), at least 40 small stones, and Dawdle's own two wheel tracks behind it. At least three things show on the skyline in the first picture.

### Group C: may follow, before the joined game

- The names on the chart's signs are read from N21 to N30 once the writer has numbered them (point 11).
- The builder measures and reports the height in pixels at 1280 by 720 of each figure read while something moves in the cabin (Beady's three confidences), and raises any below 22 pixels.
- The sun's disc in the closing and the Studio is at most 3 per cent of the picture's width across, so that it reads as the small sun of Mars; the blue glow stays as wide as now.

## 6. What a level builder may take as settled

Everything not named above stays exactly as the samples show it: the palette, the sky, the block style, the crew's suits and helmets, Petrel, the Bouncers, Dawdle, the instrument screens of dark glass, the two marks of Beady, the fuel glass with its plum foot and landing line, the white figures with a dark edge, the band with "Pause" at its left and the way on at its right. A level builder changes none of it and asks in `../QUESTIONS.md`.

## 7. Not checked

The pictures at 1366 by 768 were seen only on their contact sheet. Cabin, calloff and ground were judged from the contact sheet at 1280. Nothing was seen moving, so the counting figures, the toys and every sound are unjudged. The colour measurements are single points sampled from the pictures, not the output of `colour-check.py`. The figures in the repairs are a director's estimate from the pictures and are proved only when the new samples are made.
