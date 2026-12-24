# Mars Landing: the proud test of the whole game, and the plan that follows from it

Written on 23 December 2026 by a design agent who did not design or build this game and was given no opinion of it. The judgement is made from pictures only. Where this file differs from a brief, this file wins, and `../mars-chapter/AGREEMENT.md` still wins over this file. The builder carries each item out exactly and makes no design decisions of its own. Where an item says "prove first", the builder makes that one picture, checks it against the conditions written beside it, and only then goes on.

All places are given in pixels of the page at 1280 by 720, where the picture is 1280 by 530, and as shares of the picture where a thing must also be right at 1366 by 768. Picture numbers such as "179" mean the file with that number in `game/pictures/play-straight-1280x720-20261223-170025/`.

## 1. The proud test

1. **Is it long enough?** Yes. Nine parts, five of them real mini-games of eight or nine minutes each, a final challenge, a creative part and a closing make a full hour. Nothing should be added for length.
2. **Does it need more activities or scenes?** No new activity and no new scene. Two scenes that the plan already has are not yet proved to be there in the pictures (Zara coming down the ladder, and Mars growing to fill the picture at the end of the ride), and the Mars Expedition Studio needs its nine things finished so that each is worth a photograph. That is finishing, not adding.
3. **Am I proud of it?** Not yet, but it is close. Landing Zone Scout, Sensor Fusion, Dust Storm and Final Descent are four different kinds of play, each with honest evidence, real failure and a clear screen, and I would show any of them to the owner today. What stands in the way is at the two ends and at the high point. The game ends on a map whose band says "[MM1]". The picture the child should remember, the crew on the ground beside Petrel, cuts all three people off at the shins, hides the child's flag behind Tomas, and gives each helmet a grey slab that reads as a grey patch of hair. The Studio is a wide plain with a sentence from Florence that is no longer true in most of its pictures.
4. **Am I impressed by the experience?** By the middle of the game, yes: the practice landing that slides down Kettle Rim, the peg hung on a fooled instrument, the dust arriving as Beady's figure rises, and the three gates with the fuel falling are each a moment a child will talk about. By the landing itself, the Studio and the last minute, not yet, for the reasons in answer 3.

I cannot judge movement or sound. Every remark about a ride, a climb, a pace or music is made from still pictures and from the code's own figures, and a person must still play the game.

## 2. The faults, in order of weight

### F1. The game ends on a map with missing words (outside this game's folder)

- **Where:** after "Finish" in the closing. Picture 228.
- **What is wrong:** Florence's band shows "[MM1]" and a small button at the top right shows "[MM3]". The file `../world/mars/words3.js` still holds the four numbers MM1 to MM4 in square brackets, although `../world/mars/WORDS-WRITTEN.md` has the sentences. The opening of this game shows the same sentence correctly (picture 002), because it reads the written file itself.
- **The change:** this is not in this game's folder, so the builder does not make it. The builder reports it to the main session in the first line of its report. The main session has `words3.js` made from the written file by whoever owns the map of Mars. When that is done, the builder takes picture 228 again and checks that no square bracket is on the screen.
- **Also to report, not to change:** on the same picture the signs of games 15 to 18 are yellow boards although those games cannot be opened from here yet, and Space Station carries "Next" with the turning outline straight after Mars Landing was finished (the play began with no record of Space Station). Whether that is as the agreement's section 4.5 intends is for the map's owner to say.

### F2. The crew on the ground are cut off at the shins (Touchdown)

- **Where:** Touchdown, from the ladder to the end. Pictures 177 to 190.
- **What is wrong:** the second camera looks slightly upwards, so the three people are cut off below the knee, the ground they stand on is not in the picture, and Noor, who kneels, looks as if she is falling. This is the first time in eighteen games that feet touch another world, and the feet are outside the picture.
- **The change (proved):** in `levels/6-touchdown/scene.js` the second camera keeps its eye and its angle of view and aims lower. In both places where `B2C` is set, the height of `at` becomes 1.15 (it is 1.95 in `homeAt` and 1.9 in the first value). The eye stays at `[x - 1.2, 1.75, 4.4]` and the angle of view stays 40.
- **The proof I made:** `game/review-scratch/td-a.jpg`, made from `?at=ladder` with only that figure changed. All three people stand whole with their boots on the ground, the bootprints lie in front of them, the three helmets are still about 110 pixels across, Zara's bubble is clear of every face, and Petrel's window is behind them. (`td-b.jpg` is a second arrangement with the camera farther back; it is weaker and is not to be used.)
- **To prove afterwards:** the three flag rings, the result with its two cards, and the end with Dawdle on the ramp, for both landing places, at both screen sizes. The two result cards must not touch a helmet; if one does, the cards move up until their lower edge is at 26 per cent of the picture's height, and no further change is made.

### F3. The child's flag is hidden behind Tomas (Touchdown)

- **Where:** Touchdown, the flag. Pictures 187 to 190.
- **What is wrong:** at the ring beside the ladder Tomas stands between the camera and the flag's cloth, and Zara stands in front of Tomas. The flag is the child's own mark and only a corner of it shows.
- **The change:** in `scene.js`, the flag's pole becomes 1.35 times as tall and its cloth 1.2 times as wide and as high. In `plant()`, after the flag stands, Tomas steps to a place 0.9 units behind the pole (farther from the camera) and 0.2 units to its left, faces the camera, and rests his right hand on the pole. This is the same for all three rings.
- **Conditions the pictures must meet:** in each of the three rings, for both landing places, the whole cloth is in the picture, no helmet or body lies over any part of it, and the cloth is at least 6 per cent of the picture's width. If a ring fails this, the builder reports which, and changes nothing more.

### F4. A grey slab in every helmet, and hair outside the glass (the shared place)

- **Where:** every part with helmets: Dust Storm, Final Descent, Touchdown, the Studio and the closing. Pictures 127, 179 and 211; an enlarged cutting is `game/review-scratch/helmets.jpg`.
- **What is wrong:** the reflection on each helmet is a pale grey slab that lies on the hair and, on Noor, across her forehead and eye. It reads as a grey streak of hair or a plaster. In the cabin a dark corner of Zara's hair also sticks out through the back of her helmet, and outdoors Noor's plaits hang out under her collar ring.
- **The change, in `basin/folk.js`** (the builder of this plan may change the game's own shared place for this item):
  1. The grey slab is taken out. Nothing replaces it. The glass keeps its faint tint.
  2. The helmet's radius becomes 1.08 times the distance from the helmet's centre to the farthest corner of that person's hair, worked out for each person, so that no hair passes through the glass.
  3. While Noor wears a helmet, her plaits end 0.05 units above the collar ring. Without a helmet they are as they are now.
- **To prove afterwards:** one close picture of each of the three people in a helmet from the front and one from the side, and one picture of each part named above. No dark piece is outside any glass, and nothing grey lies on a face.

### F5. The Mars Expedition Studio: Florence's sentence is stale, and several of the nine things do not earn a photograph

- **Where:** part 7. Pictures 196 to 204; `levels/7-expedition-studio/pictures/t1/` and `v11-careless-1280x720-20261223-185407/`.
- **What is wrong, and the change for each:**
  1. **A sentence about the skyline stays in the band when it is not true.** "A little whirl of dust is moving on the skyline" stands under the camera view of the mast, under the album and under High Step, where no whirl can be seen, and "Something is sparkling blue-green on the skyline" stands while Dawdle is inside the cave. The change: the sentence W7.22 is shown only while the thing it names is inside the picture and no rock is between it and the camera. It is never said while Dawdle is inside the cave or while the camera frame or the album is open. When the named thing leaves the picture, the band goes back to the sentence that stood before it.
  2. **The camera goes into the rock in the cave** (`v11-careless…/06-high-step-sets-off.jpg` shows a wall and the top of Dawdle's mast). The change: inside the cave the following camera stays at least three paces behind Dawdle and never closer than half a pace to any rock; where it cannot, it rises no higher than the cave's roof less half a pace and comes nearer to Dawdle, and Dawdle is always whole in the picture.
  3. **The mast's cups are outside the picture when Dawdle reaches it** (picture 195), so the child cannot see the mast answer. The change: the mast is 4.2 metres tall to the top of its cups, and Dawdle stops no nearer than four paces from its foot. Condition: with Dawdle at four paces, the cups are in the picture and at least 6 per cent of its height below the top edge.
  4. **Glitter Bank is tall, dark and grey-green** (`t1/thing_photo_thing_crystals.jpg`), and the words call it a low bank of blue-green crystals that catch the sunlight. The change: no block is taller than 1.6 metres; the blocks use three colours, `#5fc9c0`, `#8ad8d2` and `#3e9aa6`, in about equal numbers; and in the picture, in afternoon light, their lit faces measure a lightness of 60 or more. If this picture is older than the present build and the bank already meets these figures, the builder says so and changes nothing.
  5. **The small crater is a square pit** (`t1/thing_photo_thing_lip.jpg`), and the words call it a round bowl. The change: the rim is a ring of at least sixteen sides, and the bowl steps down in three rings.
  6. **The "−" button of the camera is shown in grey when the view is at its widest.** A button that cannot be used is not shown. The change: at the widest step "−" is hidden and at the nearest step "+" is hidden; the other keeps its place.
  7. **The drives may be too long.** The builder says so itself, and I cannot judge it from pictures. The change is a measurement and one rule: at `?speed=1`, time a straight drive from the start to the mast, and from each of the nine things to the nearest other thing. If the mast is more than 20 seconds away, or any thing more than 45 seconds from its nearest neighbour, Dawdle's driving speed is raised by the same factor everywhere until both hold, to at most twice the present speed, and the wheels turn to match. Nothing in the country is moved. The figures before and after go in `NOTES.md`.
- **To prove afterwards:** one picture of each of the nine things with Dawdle at ten paces, and one camera-frame picture of each, in afternoon light; the cave from inside; and the band's sentence read from the page in each.

### F6. The flag locker hides Petrel while the child chooses the colour (the opening)

- **Where:** the opening, the choice of the colour. Pictures 013 to 016.
- **What is wrong:** the builder's own point of pride is that the chosen colour appears on the lander at once, but the locker stands in front of the model of Petrel and of Zara's shoulder, so the only change the child sees is a ribbon under Beady. Tomas shows only as a head lying on the locker's top.
- **The change, to prove first with one picture at each size:** the locker becomes 0.62 times its present size and stands lower and to the right, with its left edge at 52 per cent of the picture's width, its right edge at 72 per cent, its top at 60 per cent of the height and its foot at 78 per cent. The four yellow plates stand under it between 79 and 89 per cent of the height, each at least 56 pixels wide and 44 high at 1280 by 720, with at least 10 pixels between them.
- **Conditions:** the model of Petrel on its table is wholly in view between about 34 and 48 per cent of the width, with its pennant and band; no face is covered; Tomas is seen from the knees up; a click on a plate changes the pennant, the band and the shoulder patches in the same picture. If Noor's body is covered above the knee, the locker moves left in steps of 2 per cent of the width until it is not, and never so far that it touches the model of Petrel.

### F7. Two moments of the story are not proved by any picture

1. **Zara on the ladder** (Touchdown). The brief has Zara climb down first, pause on the last rung and leave a clear print, with Tomas and Noor after her. The code has this (`descend()`), but every picture named "landing-3" to "ladder-5" in every run shows the three already standing on the ground. Either the script takes its pictures too late or the climb is over too quickly on this machine. The change: `play.mjs` of Touchdown takes its ladder pictures by the state of the scene and not by the clock: one with Zara on the ladder with both boots on a rung, one with her first boot on the ground, one with Tomas on the ladder while Zara stands, and one with Noor on the ladder. If, with the camera of F2, any of the four shows the person hidden behind Petrel's leg or outside the picture, the builder reports it with the picture and changes nothing else.
2. **Mars growing until it fills the picture** (the opening's ride). In pictures 003 to 007 Mars grows from a point to a disc about 70 pixels across, and the next picture is the chart room. The direction says the red light grows steadily until Mars fills the picture. The change: three more pictures are taken at 10, 11 and 11.9 seconds of the ride with the clock stopped. Condition: at 11 seconds the disc of Mars is at least 70 per cent of the picture's height. If it is not, the ride's last three seconds are changed so that the disc grows evenly from its size at 9 seconds to 110 per cent of the picture's height at 12 seconds, with the ship still moving along its one path.

### F8. The Mission Debrief is read in the wrong order, and Florence has no sentence for it (the closing)

- **Where:** pictures 212 and 213.
- **What is wrong:** the seven cards fill the sheet column by column, so a child who reads along the rows meets the shelf, then the dust, then the landing, then the failed plan. Florence's band still holds the sentence of the arrival.
- **The change:** the cards run along the rows in the order of the day: the shelf, the plan, the Bouncer in the first row; the dust, the gates, the set-down in the second; the landing place alone in the third. The band holds the new sentence N5 of section 4 while the first page is open.

### F9. The evidence of question 2 cannot be read (the closing)

- **Where:** picture 218.
- **What is wrong:** two pictures of ground with Beady's figures stand over two green squares that are the same. Nothing says that the green ones are Ping's or that the left and right are two times, although the hint speaks of "Ping's two pictures".
- **The change:** at the left of each row stands the instrument's name in the words already used on the screens ("Beady" over the upper row, "Ping" over the lower), 16 pixels, weight 700. Over each column stands its time as figures, 12:40 over the left and the time of the dust's arrival over the right, 22 pixels high. No new words are needed.

### F10. Smaller things in the closing

1. **Legs without bodies under the question sheets** (pictures 215 to 222). The sheet covers the crew's heads and leaves their legs and the ramp below it. The change, to prove first with one picture: while a question sheet is open, the camera's aim is raised until nothing of the crew, the ramp or Petrel is in the strip of picture below the sheet, so that the strip shows only far ground and sky. The camera moves before the sheet appears and goes back before the reveal. Condition: in the strip below the sheet there is no white, teal or mission-coloured pixel.
2. **The sun is an oval, and grey in the last picture** (pictures 211 and 227). The change: the sun is a round white disc, `#ffffff`, drawn after the haze so that it is never dimmed, 26 pixels across at 1280 by 720 in the arrival and 20 in the last picture.
3. **A flat dark red band lies along the bottom of the last picture** (picture 227, from 475 to 530 pixels down). It is the edge of the built ground. The change: the ground is carried on in the same stepped blocks for another 40 squares towards the camera, or, if that is slower to build, the camera's aim is raised until the band is outside the picture and the crew are no lower than 78 per cent of the height.
4. **The ground lit by the hatch lamp.** See decision D1.

### F11. The result of Final Descent

- **Where:** picture 163, and picture 144 of `play-careless-1366x768-20261223-194444/`.
- **What is wrong:** the dark panel of rows is partly see-through, so a flag with "1" shows through its middle. Under it, three pale discs and a dotted track float over the rocks with nothing to say what they are.
- **The change:** the panel is not see-through: its fill is the instrument screens' own dark blue at full strength. The track is drawn on a dark glass screen of the same kind, from 2 to 22 per cent of the width and from 62 to 92 per cent of the height, with the three spots as rings that hold the same three small pictures as Beady's panel, the gate numbers beside the track, and Petrel's small white shape on the spot where it now hangs. Nothing of the track is drawn straight onto the ground.

### F12. Sensor Fusion

1. **"Set aside for now" stays behind alone when the peg is hung** (picture 100: the peg hangs under the camera's screen and the words are still at the lower left). The change: the words stand under the peg only while the peg rests on its plate. While the peg hangs on an instrument the words are not shown; Florence's sentence already says which instrument is set aside.
2. **Tomas and Zara face the child with their arms down through the whole part** (pictures 094 to 117). People look at what is happening. The change: while a Bouncer falls, each of them is turned 30 degrees towards the console and looks at the screen that carries the warning triangle, or at the middle screen when there is none; the one nearer the fooled instrument raises the arm on that side to point at it when the triangle appears. They turn to the child only on the result.

### F13. Dust Storm

1. **Beady's four figures do not say which place each belongs to** (pictures 127 to 139). The change: beside each figure on Beady's screen stands the child's own numbered flag for that place, the same small flag as on the chart table, 18 pixels high, in the child's colour.
2. **A bar with two markers stands between the height and the clock and nothing says what it is.** The change: the builder writes in `NOTES.md` what the bar shows. If the white marker is the height Petrel has reached and the plum marker is the height at which the dust reaches the aim, the bar stays, the white marker gains Petrel's small wing shape above it and the plum marker the small dust puff, each 14 pixels. If it shows anything else, it is taken out.

### F14. The mark of a failed try is not the chapter's mark

- **Where:** every result: "600 m" with a white cross on a plum square (picture 086 of the careless play), the rows of Final Descent, the failed plan in Landing Zone Scout.
- **What is wrong:** section 6.3 of the agreement gives one mark for a failed try in all six Mars games: a cross in a plain ring drawn in dark ink, never a filled colour, from `lost()` of `../mars-chapter/shell/figures.js`.
- **The change:** wherever a try of the child's has failed (a drop, a plan, an approach, a descent, a set-down), the mark is the shell's. On a dark screen the ring and cross are drawn in white, which is the same shape. The crosses in Terrain Trainer that say Beady's answer was wrong are not failed tries and stay as they are.

### F15. Small things, each one line

1. **Zara's head in the result of Landing Zone Scout** (picture 083) is tipped so far that her face lies on its side. Her lean is limited to 25 degrees of the head and 15 of the body.
2. **The band of that result has four lines** (picture 083). The band is made for three. The last sentence, about a plan that failed before, moves onto the picture as a row under the two columns, with the shell's failed mark beside it, and the band keeps the first three lines.
3. **The fuel figure sometimes has a space before the per cent sign** ("95 %" in picture 151, "70%" in picture 158). The figure and the sign are always set without a space, and the figure's width is fixed for three digits so that nothing shifts as it counts.
4. **On the Landing Chart the dotted orbit line runs through the words "Landing Zone Scout"** while that part is not open (picture 018). The dots are left out for 6 pixels on each side of any name.
5. **A passing shine makes words on buttons look faded in still pictures** ("Set the plan" in 077, "Change the plan" in 083, the third answer in 218). It comes from the shared pressable module and I cannot judge it moving, so nothing is changed here. The builder names it in its report so that the person who plays can say whether the words are ever hard to read.

## 3. Decisions on the builder's open points

**D1. The ground lit by the hatch lamp in the closing.** In picture 211 the lit ground is not beside the sky: a darker band of far ground lies between them, and the picture reads well. But the nearest ground is then the lightest warm thing in a picture whose subject is the blue glow. The lamp is split in two. The hatch lamp is cut to 0.45 of its present strength. A second small light, the face light, stands 1 unit towards the camera from the middle person at head height, reaches 3.2 units and falls off with the square of the distance, and its strength is set so that the three faces measure within 3 points of their present lightness. Condition: the lit ground beside the ramp measures a lightness of 58 or less. If the faces cannot be held within 3 points, the builder keeps the faces, reports the ground's figure and stops.

**D2. Zara's hair through her helmet.** It is a fault, with the grey slab that is worse. See F4.

**D3. Music from Sensor Fusion to Touchdown.** Sensor Fusion happens on the ship, and the direction gives the ship the calmest piece, so Sensor Fusion plays `summer-sunday` at the same low level as Terrain Trainer. Dust Storm plays the same piece at 0.08 from the first instruction page, and it fades to nothing over three seconds at the moment the dust reaches the aim; the wind and the cabin carry the rest. Final Descent and Touchdown stay without music until the first bootprint, as now. I cannot hear any of it. Whether gates one and two of Final Descent should have a piece is a question for the owner, who chooses the pieces, and nothing is added there.

**D4. The joined game's seven points** (`game/QUESTIONS.md`). Point 1: the name of a closed part stays plain white words and cannot be pressed, and a click on it gets Florence's sentence N4. Points 2, 3, 4, 5 and 7 stand as built: Petrel hangs above the place after Final Descent, the tracks are drawn larger than true scale, the album is shown by Dawdle beside Table Rock, the small buttons use the other games' words, and the ship's three signs stand in one row. Point 6 is D3.

**D5. The opening.** The map's own sentence MM1 over the map is right and no new sentence is written. W0.3 as two held sentences, "Skip the ride", the white pennant before the choice, Tomas pointing at Beady, and the start at the colour on a second visit all stand. The locker changes as F6 says.

**D6. Terrain Trainer.** Points 3 to 13 and 15 to 18 stand as built. Points 1, 2 and 14 each reach a case with no written sentence, and by rule 10 of `levels/1-terrain-trainer/ANSWERS.md` each gets one: N1, N2 and N3. Point 16 (no empty glass for an unused lamp) stands, because the figure is always beside the lamps.

**D7. Landing Zone Scout.** Point 1 gets the sentence N6. Points 2 to 13 stand as built. The four-second rise of the pinned cards, the three failed plans on show and the slope sheet that opens by itself without earning a discovery are all right.

**D8. Sensor Fusion.** All fourteen points stand as built, with one condition on point 9: W3.6 may be said while a Bouncer falls only if every word of it is true at that moment; if it is not, the band keeps the sentence before it. The yellow plate under the peg is right, because the peg can be moved.

**D9. Dust Storm.** All ten points stand as built. The same condition as D8 holds for W4.10 after a climb.

**D10. Final Descent.** All nine points stand as built. No turning outline at a gate is right, because an outline would give the answer.

**D11. Touchdown.** Points 1, 2, 4, 5, 7 and 9 to 12 stand as built. Point 3 (Petrel 7.4 units back) and point 8 stand. Point 6 (the result cards between 4 and 28 per cent of the height) stands and is checked again after F2. The low yellow band for the ring is accepted: from so low a camera a flat ring would be a line.

**D12. Mars Expedition Studio.** Points 1 and 3 to 8 stand as built. Point 2 changes as F5.1 says.

**D13. The closing.** Points 1, 4, 5, 7, 9 and 10 stand as built. Point 2 is N5. Point 3: the three rows of the second page need no headings. Point 6 is F9, with figures and names and no new words. Point 8: W8.15 may stay in the band for the last two steps. Point 11 is D1.

**D14. The first builder's fourteen points** (`QUESTIONS.md` beside the direction). All stand as built. Point 4 is settled by Petrel as drawn, from about 34 to 66 per cent of the width. Point 12 is settled by picture 211, where the ramp reaches the hatch.

## 4. The sentences the writer must write

I write no words that children read. The writer gives each of these a free number in `WORDS-WRITTEN.md`; the names N1 to N6 are only for this plan.

| Name | Where it stands | What it must say |
|---|---|---|
| N1 | Terrain Trainer, Florence's band, after a training that leaves Beady right about fewer test pictures than the row before | That Beady is now right about fewer of the test pictures than last time, with both counts, and that the earlier row is still there to compare. It gives no advice. |
| N2 | Terrain Trainer, Florence's band, when the two pictures on the compare stand show the same kind of ground | That both pictures show the same kind of ground from the side, so the stand has nothing different to show for them. |
| N3 | Terrain Trainer, Florence's band, after [Train again] with no new picture on the shelf | That no picture was added, so Beady learned nothing new and its answers are the same. |
| N4 | The Landing Chart, Florence's band, after a click on the name of a part that is not open yet | That this part opens later, and that the part to play now is the one with the moving outline. It names neither part, so one sentence serves every case. |
| N5 | The closing, Florence's band, while the first page of the Mission Debrief is open | That these cards show what the child did today, in order, and that a card can be clicked to see it large. |
| N6 | Landing Zone Scout, Florence's band, at the moment a place opens on the table. One sentence with the place's name filled in. | That this is the named place seen close, and that the buttons under it each show one check of it. |

Also for the main session and not for this game's writer: the four sentences MM1 to MM4 of the map of Mars are written but are not in `../world/mars/words3.js` (F1).

## 5. The pictures and plays to make afterwards

One browser at a time. A new run goes to a new pictures folder, and no earlier folder is deleted.

1. **F2 and F3, Touchdown:** `?at=ladder`, the three flag rings, the result and the end, for `?aim=A` and `?aim=C`, at 1280 by 720 and 1366 by 768: 24 pictures and one contact sheet for each size.
2. **F7.1:** the four ladder pictures named there, at 1280 by 720.
3. **F4:** the six close pictures of helmets, and one picture each from Dust Storm, Final Descent, Touchdown, the Studio and the closing.
4. **F5:** the nine things at ten paces and in the camera frame, the cave from inside, and the timings of F5.7 written in `NOTES.md`.
5. **F6 and F7.2:** the colour choice before and after a click at both sizes, and the three ride pictures.
6. **F8 to F10 and D1:** the debrief's first page, question 2, one question sheet with the strip below it, the arrival, and the last picture, at both sizes, with the measured lightness of the lit ground and of the three faces.
7. **F11 to F15:** one picture of each changed screen at 1280 by 720.
8. **Each changed part's own play** (`play.mjs`, the sample route) once at 1280 by 720, and Touchdown's and the Studio's careless routes once.
9. **The whole game:** the straight route at 1280 by 720 and at 1366 by 768, and the careless route at 1366 by 768, after everything else has passed. The last picture of each is the map of Mars, and it is checked for square brackets once the main session has had F1 repaired.
10. **The colour check of rule 4.1** on every new picture.

The builder then answers the four questions again in `game/NOTES.md` under "Round 1 carried out", lists every item of this plan as done, not done or not checked with the picture that proves it, and names anything that only a person playing can judge.

## 6. What I looked at and what I did not

- I looked at both whole-play contact sheets, the 1280 by 720 one in ten enlarged strips, and at 52 pictures of the 1280 by 720 straight play at full size, from every part. I looked at five pictures of the careless play and one of the straight play at 1366 by 768 at full size. I looked at the contact sheets of Touchdown and the Studio, and at the Studio's older test folder `t1` and its last careless run.
- I rendered two test pictures of Touchdown's second camera (`game/review-scratch/td-a.jpg` and `td-b.jpg`) with `game/review-scratch/try-td.mjs`, which changes one line of the scene on its way to the page and changes no file of the game.
- I did not open the separate sample sheets of the opening, Terrain Trainer, Landing Zone Scout, Sensor Fusion, Dust Storm, Final Descent or the closing, because the whole play at 1280 by 720 is newer than all of them and shows the same steps. I did not look at the play that goes back into parts from the chart, at "Replay Mission", "Continue Creating" or "My Discoveries", at a called-off descent, at a feeler striking a rock, or at the second set of Bouncers. Terrain Trainer was judged in `ANSWERS.md` on 22 December and I looked at it only far enough to see that its repairs are in.
- The arrangements in F3, F5, F6, F10.1 and D1 are worked out from pictures and are not proved; each has its conditions so that the first test picture settles it. The Studio's Glitter Bank and crater were judged from an early test folder and may have changed since.
- I ran no model check and no word check, and I read the code only where a picture raised a question.
- Nothing was seen moving and nothing was heard.

---

# Round 2

This is the second and last round. It was judged from the pictures made after the builder carried out the plan above: the two whole plays (1280 by 720 and 1366 by 768), the careless play, and the sample pictures of Touchdown, the Studio, the flag locker and the closing. No game file was changed and no new picture of the game was rendered for this round.

## R2.1 The four answers

1. **Is the game long enough?** Yes. The whole play is 228 pictures through an opening, five missions, the final challenge, the Studio and the closing, and each part asks for something different.
2. **Does it need more activities or scenes?** No. Nothing should be added.
3. **Am I proud of it?** Yes, once the two small disagreements in R2.2 are put right. The crew now stand whole on the ground of Mars with their boots, bootprints and flag in view, their faces read clearly through the helmets, the debrief runs in the order of the day, and the map of Mars shows real words after "Finish".
4. **Am I impressed by the experience?** Yes, as far as pictures can show. I cannot judge movement, timing, music or sound from pictures, so the owner still has to play it. The first step onto Mars (R2.2, fault 3) is the one moment that is still smaller than it deserves.

## R2.2 The faults that still stand, in order of weight

**1. Touchdown, the choice screen (picture `170-touchdown-choice.jpg`): the fuel figure under "Rise and wait" disagrees with the result.** The figure under the button says 4 per cent, and the result says the choice used 8 per cent. A child who reasons from the figures is told two different things. Change: the figure under each of the three buttons is the whole amount that the result will report for that choice, which is the fuel at the choice minus the fuel left in the result. For "Rise and wait" this is 8. Check "Move aside now" and "Set down now" in the same way and correct either if it differs. The words "per cent fuel" stay as they are, so no new sentence is needed. This also makes the decision more real: looking first costs the most fuel.

**2. Expedition Studio (picture `200-studio-high-step-sets-off.jpg`): "Your photograph is in the album." stays in the band through the next drive.** Change: the band goes back to its standing sentence (W7.1) at whichever comes first of these two: the child's next click on the ground, or 6 seconds after the photograph. No new sentence is needed.

**3. Touchdown, the last rung and the first boot (pictures `181` and `182`): Zara is about 70 pixels tall, with her back to the child and partly behind Petrel's front leg, at the moment she becomes the first person on Mars.** Pictures 183 to 185 recover well, so this is an improvement and not a repair. Change: for these two moments only, move the camera's eye 1.0 unit to the left (aim unchanged), which should slide the near leg to the right of her; if she is still touched by the leg, go to 1.5 and then 2.0 and no further. Ease the eye back to its place over 1.2 seconds before Tomas starts down. It passes when Zara's whole helmet and body are clear of the leg in both pictures and the picture "on the ground" is unchanged from picture 185. If it does not pass in two test pictures, leave it as built.

**4. Expedition Studio, the dust devil (sample picture 17, "devil-frame"): the camera frame is open and the dust devil has wandered out of it.** Change: while the camera frame is open, the dust devil stays where it is and keeps turning; it wanders again when the frame closes.

Nothing else stands in the way.

## R2.3 Decisions on the ten points the builder left

1. **The hatch lamp (D1) was not done.** Accepted as built, with the ground at 61. The faces matter more than the ground, and the closing picture reads well.
2. **Touchdown's result cards stand 2 per cent higher and come close to the flag cloth.** Accepted. In the whole play they do not touch the cloth or any helmet.
3. **Helmet glass at 3 per cent white.** Accepted. The faces are clear from the front and the white back of the helmet reads well from the side.
4. **In Sensor Fusion the crew point at the warning triangle.** Accepted, for the builder's reason: pointing at the fooled instrument would give the answer away.
5. **At the flag locker Noor is covered below the waist and Tomas partly on one side.** Accepted. It reads as two people standing at a counter, and the four flag buttons are large and clear.
6. **Zara partly behind Petrel's leg on the last rung.** See fault 3 above; otherwise accepted.
7. **The dust devil left its camera-frame picture.** See fault 4 above. The play script should also take that picture within 2 seconds of the frame opening.
8. **"Rise and wait" says 4 on its button and 8 in the result.** Change it; see fault 1.
9. **"Your photograph is in the album." stays through a long drive.** Change it; see fault 2.
10. **Dawdle did not reach High Step within the script's 90 seconds in the whole plays.** This is a matter for the play script and not for the game. Raise the script's allowance to 150 seconds. The game's drive stays as it is.

## R2.4 Words needed

None. The changes above use sentences and figures that already exist.

## R2.5 Pictures to make afterwards

One picture of the Touchdown choice screen and its result for each of the three choices, to show that each button's figure matches its result. One picture of the Studio band 7 seconds after a photograph. If fault 3 is tried, the five ladder pictures again. One camera-frame picture of the dust devil. No whole play is needed for these changes.

## R2.6 What I looked at and what I did not

I looked at the contact sheets of Touchdown (the six-state sample, the ladder and the helmets), the Studio's nine things, the closing, and the flag locker's picture after the change. From the whole play at 1280 by 720 I opened sixteen pictures at full size, among them the Touchdown choice, ground, flag and result, Sensor Fusion, Dust Storm, Final Descent's result, the Studio, the closing's arrival and first question, and the map of Mars. From the play at 1366 by 768 I looked at eight pictures side by side. I did not open the careless play's pictures; its log reports 199 pictures and no fault. The six-state sample of Touchdown shows "22 per cent is left" because that sample starts from a set state; the whole plays show 56 and 55, which agree with the fuel before the choice. I ran no check of my own and judged no movement or sound.

---

# Round 2, after the build

**My change 1 of round 2 was a mistake, and this section replaces it.** I asked for each button to show the whole amount its result reports. The builder did that exactly (8, 16 and 17), and the pictures in `levels/6-touchdown/pictures/round2-choices-sample-1280x720-20261224-034025/` show why it is wrong. The level's brief (step 3) says that under each button stands "what it costs at once". The whole amount of a choice depends on what the dust is hiding, which nobody knows yet at the choice. So a whole amount on a button either tells the child which choice is best ("Rise and wait" becomes the cheapest), or tells the child what is under the dust ("Set down now" would say 16 over a rock and 4 over clear ground). The final challenge is meant to teach the child to respond to uncertainty, so the buttons must show only what is known at that moment.

## What each button shows

Put the figures back as the brief has them. They are the same whether the hidden ground is rock or clear, on the first touchdown and on the practice touchdown.

| Button | Figure under it |
|---|---|
| "Rise and wait" | 4 |
| "Set down now" | 4 |
| "Move aside now" | 6 |

These figures are true: each is the fuel that the first move itself burns. They do not rank the three choices by their final cost, and they do not show what the ground is.

## How the result agrees with the buttons

The disagreement I saw was real, but it is put right at the result, not at the button. The result must show the child where the extra fuel went.

1. **The fuel line on the result card** (now "−8%" and "56%") shows the parts in the order they happened, joined by plus signs, and then the fuel left. The figures are the brief's own:

| Choice | Hidden ground | Parts shown | In all |
|---|---|---|---|
| Rise and wait | rock or clear | 4 + 4 | 8 |
| Set down now | rock | 4 + 8 + 4 | 16 |
| Set down now | clear | 4 | 4 |
| Move aside now | rock or clear | 6 + 3 + 4 + 4 | 17 |

   The first part is always the button's own figure, so a child can find the button's 4 or 6 inside the result. The parts are in the same size and weight as the present "−8%" (shrink nothing; if the longest line, "6 + 3 + 4 + 4", does not fit beside the fuel left, put the fuel left on a second line beneath it and let the card grow downwards by one line). The battery icon stays in front. No yellow, no pill and no outline, because it cannot be pressed.

2. **During the play**, the fuel figure at the top right already falls by each part as each thing happens (brief, acceptance point at line 95). Nothing changes there.

## Words needed from the writer

I write none of these; each is listed with its id, where it stands and what it must say.

- **W6.17 (changed).** It stands under each of the three buttons, after the figure, where "per cent fuel" stands now. It must say that this is the fuel the first move takes, so that a child does not read it as the whole cost of the choice. It follows a figure, so it is a short phrase that completes "4 ...". If it is longer than the button is wide, it wraps onto a second line under the button; the button is not made smaller.
- **W6.6 (changed).** Florence's sentence at the choice. It still reports the fuel left as a figure. It must now say that each choice takes some fuel to begin, and that what it takes after that depends on what the dust is hiding. It must not say or hint which choice is best.
- **W6.14, the four fuel sentences (changed; the last four entries of W6.14, now "This used 8 / 16 / 4 / 17 per cent of the fuel, and {fuel left} per cent is left.").** Each must say what the first move took and what followed took, so that it agrees with the button and with the parts on the card:
  - the 8 case: the rise took 4 and the set-down took 4;
  - the 16 case: the set-down that failed took 4, the climb took 8 and the second set-down took 4;
  - the 4 case: the set-down took 4 and nothing else was needed;
  - the 17 case: the move aside took 6, the wait for Ping took 3, and the move back and the set-down took 8.
  Each still ends with the fuel left as a figure. None blames the child, and Florence states these as facts.

No other sentence changes. The six result sentences that come before the fuel sentence stay as they are.

## Pictures to make afterwards

One sheet with the choice screen and the result for each of the four cases in the table above (the practice touchdown with clear ground included), at 1280 by 720. It passes when the three figures under the buttons are 4, 4 and 6 in every case, the first part on each result card equals its button's figure, the parts add up to the amount in Florence's sentence, and no line of the card or the band is cut off.
