# Questions from the builder of the shared yard

Where the direction or a brief said nothing, or two of them did not agree, the builder chose the smallest thing that works and wrote it down here. None of these is settled; the director or the owner may change any of them.

## Places and cameras

1. **The cameras are moved from the squares the briefs give.** Each brief gives its camera "at about" a square. Taken literally, several pictures did not come out as the brief describes them, so the builder moved them until they did. The cameras are in `yard/layout.js` (`CAMERAS`). Crazy Brief's camera stands about one square further south than "(6, 3.4)", so that the whole first flight of stairs and Mr Bao's door fit. The Showdown's camera stands further back and lower than "(5.5, 3.7)", so that the paving and the tank are both in the picture. Idea Storm's camera is closer to the table, so that the table is large.
2. **The Brief Board was moved into the left third of Crazy Brief's picture.** The first layout put it at the corner of the court, where Crazy Brief's camera could not see it. It now stands at about (7.2, −5.6), turned to face that camera. In the Showdown's picture it now stands in the left part of the foreground; a level may hide it or move it.
3. **The Soup Twins' soup machine** stands on the lane in front of their shed. Crazy Brief's brief says it can be seen "across the lane" from Tower Court, looking north, but the lane is south of the court, so it cannot be seen from there. The builder left it on the lane.
4. **The tent has no pole down to the floor.** It hangs from its peak, so that the table can stand in the middle and Idea Storm's turntable is not cut by a pole. The table's top is 2 units across.
5. **The child's shed opens towards the south** for Frankenstein Builder's doll's-house view: its south wall is not drawn but still throws its shadow. The door is in the north wall, onto the lane, as the direction says, and it is a real opening.
6. **The stairs.** The direction gives landings at 4, 8 and 12 units on the right half of the south face. The builder made three straight flights that zigzag outside the landings (up to the right, back to the left, up to the right) with railings, and the balcony gate at the head of the last flight. The clear strip and the loading beam with its pulley are on the left half.
7. **What belongs to the yard and what belongs to a level.** The yard builds the places and their furniture: the tent's table, rug, crates and lanterns; the shed's pegboard, chalkboard (with the chalk drawing of the tower), skylight and workbench; the dome's practice tower, mats, net, rain pipes, spotlights, control desk, glass screen and gantry. It does not build the props of an activity: Idea Storm's turntable and stands, the build stand and dial, the four controls on the desk, the results plates, the paint tins, the request cards. The sample pictures place an invention, the six idea models and the brief card only to show them.
8. **The yard map's haze** is the same as by day, so the trees at the edge of the map are pale. A level that shows the map may want thinner haze.

## People and things

9. **The sample pictures place the people roughly where each brief says**, but the builder did not measure their sizes in pixels. Each level must place them to its brief's sizes. In the Crash Test picture Gus is partly behind the brief card.
10. **Popper's lever handle is yellow only when a level asks for it** (`buildYard(s, { lever: 'press' })`), because the lever can be pulled only in some steps.
11. **The fact card's picture** shows the note in pale coral and not in yellow, because yellow is kept for things that can be pressed.
12. **The tower's clock** shows the hour of the level in figures, for example "9:30" and "18:30". The briefs did not say whether the clock uses 24-hour figures in the evening; the builder used them.

## Code

13. **Popper's ideas are in two files.** `yard/popper-data.js` holds the data and imports only `judge.js`, so that plain Node can read it in `judge-check.mjs`; `yard/popper.js` builds the models and re-exports the data. The direction names only `popper.js`.
14. **The invention lives in the record's `build` field.** `record.setBuild()` writes there, so that Crash Test and the Showdown change the one copy that every later level reads. The ready-made value of `crash` keeps its own copy of the final invention only as the brief gives it.
15. **The sample of the pressable sign** on the yard map is the kit's yellow plate with `data-press="next"`, which the shared pressable files draw with the turning outline. A still picture cannot show the outline moving.

# Questions from the builder of Crazy Brief (15 December 2026)

16. **The camera and the places of Crazy Brief differ from the brief's numbers.** The brief's sizes (Popper, Nan Dot and Juno at least 300 pixels tall, Pickle at least 200 pixels long) and its three parts cannot all be met from the square it names, because people that large must stand well in front of the stairs. The level's camera stands at about (11.4, 1.35, −3.2) and turns a little to the west, so that Mr Bao's door and the first landing come into the upper right. The people stand in front of the stairs; Pickle sits near their foot and trots to the foot in his scene. The numbers are `CAM` and `PLACE` in `levels/1-crazy-brief/scene.js`.
17. **Nan Dot stands at about the centre, not just left of it.** The board, its six tickets and Popper's shelf with two samples and their tags fill the left part of the picture, and the tickets would otherwise hang over Nan Dot.
18. **The soup machine stands in the court, back and to the right, not across the lane**, because the lane cannot be seen from Tower Court (question 3 above). The level moves the yard's soup machine there for its own picture only.
19. **The Brief Board is made taller than the yard's board** (`BOARD_TALL` in the level's scene), so that its two reels and three clips fit on its chalk face at a readable size. The shelf across Popper's stand is a little higher than a table, so that the tickets and tags of the two samples stay above Florence's band.
20. **What Florence's band says while Nan Dot reads the card.** The brief gives only Nan Dot's held sentence. The band keeps the sentence of a brief that can be met ("This brief can be met. You can take it to the tent, or keep changing it.", or the other form when no rule is one of the real three).
21. **Florence's sentences after a pull can add up to four** (what Popper made, the changed tag, the broken rule and "This brief can be met"). The level makes her words a little smaller and her lines a little longer so that four fit in her band; the brief does not say whether some should wait.

# Questions from the builder of Idea Storm (15 December 2026)

In each case the builder chose the smallest thing that kept the level moving. Nothing here changes the shared yard.

22. **The camera stands outside the tent.** The tent is too small for a camera that shows the whole turntable at about 520 pixels with Popper, Juno and Mango in view, so the level hides the tent's outer skin and the near vandykes, and the far wall and roof are seen from inside, as in the doll's-house view of the shed. The yard itself is not changed; the level hides those parts in its own scene.
23. **The turntable is the level's own**, a little larger than the yard's table (radius 1.22 against 1.0) and standing on it.
24. **The invention grows in the front place.** Each idea model from `yard/popper.js` has a large gold plinth (for Popper's favourite) and its tower stairs beside a small invention. At the brief's size of about 300 pixels for the whole model, the invention alone was too small for part rings of 56 pixels that do not touch, so the invention (and not the plinth or the stairs) is drawn up to two and a half times larger while its model is in the front place. Each model is also turned a little on its stand so that its stairs stand beside the invention and not behind it, because six walls of brick crowded the middle of the table.
25. **The yellow plates are drawn in the picture.** The brief says each of the five other models stands on a yellow plate. The plate is the model's own stand, coloured yellow with a navy edge while it can be pressed; the button for it is a clear round place over the model and its plate, which carries the turning outline when it is the next press.
26. **The rail's hooks are about 62 pixels apart**, not about 70, because the picture above Florence's band is only about 514 pixels tall at 1280 by 720 and the rail holds eight hooks.
27. **The "Thrown out" string** runs along the top right, to the left of the rail, with six pegs and its tickets hung in two tiers so that six fit. The counter ("Ideas looked at: 2 of 6") stands just to the left of the string's label.
28. **The front model's ticket** stands to the right of the model, not directly behind it, so that it never covers the model or its rings. Its copper clip is drawn on the ticket itself.
29. **Presses that move the level on.** The brief counts two; the level counts four: posting the brief, pulling Popper's lever, "Take my parts to the workshop" and "Go to the yard map".
30. **The models act out their claims again and again**, and they pause while the pointer is over one of their rings or while a part is picked, so that the rings stay still under the pointer.
31. **The record is written only when the child presses "Take my parts to the workshop"**, so that nothing is final before then, as the brief says. The field `first` keeps the earlier value when the level is played again.
32. **The sentence about what is missing from the rail** ("You have no way up yet ..." or "You have no seat yet ...") is shown only once the rail holds at least one part or all six ideas have been looked at, so that it does not stand over the first sentence of the judging.
33. **No mouse script.** The task asked for `play.mjs` only, and level 1 has none either; the play script presses with the mouse at the middle of each target and checks that the middle of each ring belongs to it.

# Questions from the builder of Frankenstein Builder (15 December 2026)

Each of these is the smallest choice that kept the work moving where the brief and the direction are silent or cannot all be met at once. Everything is in `levels/3-frankenstein-builder/`.

34. **The pegboard and the chalkboard are held on the screen.** At a camera that shows the whole stand at about 380 pixels, the shed's real walls are too small and too slanted for a pegboard with two rows of four plates of 80 pixels and their names, and for a chalkboard of about 300 by 260 pixels. So both boards are drawn as flat boards fixed to the screen over the shed's walls (as Idea Storm does with its rail), and the yard's own small pegboard, chalkboard and cord are hidden in this level only. Their places are in `scene.js` (`BOARDS`).
35. **The pegboard is 440 pixels wide, not the whole left wall**, so that Juno in the doorway and the dial are not covered. Its plates are 80 pixels, its labels are 14-pixel white words in up to two lines, and "Fetch more parts from the tent" sits inside the top of the pegboard at its right. The brief card hangs at the top left, to the right of the round map button, and its lower edge overlaps the pegboard's top frame a little.
36. **The chalkboard is 312 by 262 pixels**, a little narrower than asked, so that the yellow tag of an extra fits between the stand's brackets and the board.
37. **Nan Dot is shorter than 300 pixels.** The brief asks for her at least 300 pixels tall and below the board's lower edge; the picture above the band is 520 pixels tall and the board ends at about 272, so both cannot be true. She sits on a low stool (`SIZE.nanY`) at the board's lower left corner, and the camera stands a little higher than the yard's own (1.65 units against 1.28) so that her head comes down under the board. Her size in the picture has not been measured since this change (see `HANDOVER.md`).
38. **The weight dial is 112 pixels, at the top of the left post**, not about 120 halfway up it, because halfway up it covered Juno. Its line stands under it in up to two lines. Juno's speech bubble stands to the left of the dial, over the brief card, so that it never hides the weight while she says "Too heavy!".
39. **"Way up" stands above the top bar**, over the socket, and not beside it, because the dial is beside it.
40. **The extras are drawn on the seat**, because `yard/parts.js` puts them there, while the places for them are the three brackets on the right post. A fitted extra therefore shows its small picture inside its bracket's ring, and its yellow tag stands where that bracket's word "Extra" was.
41. **The ring round the seat follows the seat.** When a way up carries the seat, the seat hangs or stands where the way up puts it, not in the cradle, so its ring is drawn round the seat itself.
42. **The rail of earlier tries** has small upright tabs (64 pixels wide, the picture over "Try 1"), standing at the right end of the rail under the board, so that four fit under the board and Nan Dot's head at its lower left stays clear.
43. **An earlier try shown again** appears on a slate of its own to the left of the board, over the stand; the rings and tags are hidden while it shows, and the next press anywhere puts it away.
44. **While the name board shows**, the rings round fitted parts and the tags are hidden, because the board swings down over the top of the stand. Parts can still be dragged or clicked onto the stand and the cord can still be pulled, as the brief says, but a fitted part cannot be sent back to the pegboard until the board has gone.
45. **"Fetch more parts from the tent"**, when the level is played by itself, opens `levels/2-idea-storm/index.html` and keeps the stand in the browser's session store, so that coming back to this level shows the stand as it was. Idea Storm played by itself has no way back to this level; inside the joined game the level sends the message `{ impossibleInventions: 'fetch' }` for the game to handle.
46. **The sound for a try with nothing in the way** is the yard's bell, because the yard's sounds have no "ding".
47. **The record is written with `record.put('build', ...)`**, not `record.setBuild()`, because `setBuild()` keeps only the way up, the seat and the extras, and the field also needs the name, the number of tries, `first` and `last`. `first` is written once, at the end of the first pull, and is never replaced, also on a second play.
48. **The cord's handle** is a yellow handle in the 3D picture while it can be pulled, with a clear round button over it that carries the turning outline when the cord is the next press.

## Crash Test (levels/4-crash-test/)

49. **A second Gus walks down the practice stairs.** The brief has Gus stand by the desk and also walk down the stairs with a laundry basket during the ride. The level keeps one Gus at the desk and adds a second figure of Gus on the stairs for the ride only, so that both can be seen in one picture.
50. **The practice tower's beam is raised by 1.4 units on a post**, so that the rope hoist's rope, the hook of the crane and the rider all fit under the dome's glass in the rig camera.
51. **The four controls, the plates, the brief card and the spares wall are drawn over the picture**, not built in 3D, so that their words stay sharp and large. The controls sit over the desk along the bottom of the picture.
52. **The record holds three fields the brief does not name:** `flop` (the first spectacular failure, for the Wall of Glorious Flops: "smashed", "soaked", "fell" or "lift"), `build` (a copy of the invention as it now stands) and `umbrella` (whether Nan Dot has already handed over her umbrella).
53. **The way up cannot be taken off** in the change view, only swapped for another way up, because an invention without a way up has nothing to test.
54. **The tests are shorter than the scene's own timing.** To keep each test under the brief's 7 seconds and "Run all four again" under 11, the films run a little faster than they were first drawn (`AUTH` and `DUR` in `scene.js`), the plates fill in a fifth of the time when the four run again together, and the four run at 2.2 times the speed. A single test now takes 5 to 7 seconds and all four about 9.7 seconds.
55. **Gus is cut by the bottom of the picture** in the rig camera, from the chest down. Showing him whole made him small; the brief says only that he stands by the desk.
56. **The dome's two spotlights are at half strength** in this level, because at full strength they washed out the plates' pictures and the egg.
57. **What counts as a decision** in the level's own counts: choosing which test to run, clicking a part in a replay, choosing a spare and adding a rule. The brief lists parts clicked, parts changed and rules added; with those alone a straight play makes only 3 decisions against the brief's "at least 6".
58. **The brief card is hidden in the change view**, where the spares wall needs the room.
59. **The rings of the parts are placed in `level.js`**, not in `scene.js`, because the edit to `scene.js` was refused (see HANDOVER.md). The hoist's ring is on its winch; the extras' rings are at three spots round the seat; rings that would touch are pushed apart sideways.
60. **In a replay, nothing has the turning outline once the handle has been moved.** The next press is the part that failed, and marking it would give the answer away; all the rings are pressable and none is marked. In the change view, likewise, no spare is marked until one has been fitted.
61. **Presses on held sentences are more than the brief's 9.** A straight play counts 14 presses with an instruction button: one "last" page, eight "Next" presses on held sentences of Nan Dot, Gus and Florence, one "Show me" and four presses that the instruct module counts while the practice page is open ("try"). The brief counts 9.
62. **After a change, Florence's standing sentence** is the plates' own "Not tested since your change", because the brief gives no sentence for that moment.

## Inventor Showdown (levels/5-inventor-showdown/)

63. **The sizes of the people in the tower view.** The whole tower must be in the picture, so at the tower's foot there are only about 26 pixels to a unit, and the brief's Nan Dot of 240 pixels, Pickle of 150 and Mr Bao of 150 cannot be met there. The builder kept the whole tower; Juno, Ms Fizz and Gus stand large at the front (cut by the bottom edge), Nan Dot and Pickle stand in the clear gap nearer the camera, and Mr Bao stays small on his landing. The camera uses a lens shift so that the tower's walls stay upright.
64. **Pickle in the faces view** sits on a low wall in front of and between Juno and Nan Dot, not at Nan Dot's feet, because at the size of the faces his body would be cut by the bottom edge.
65. **The photographs' captions** do not fit at 14 pixels under six small photographs in the left column. The rail shows only the photographs, each on a yellow plate; a click shows the photograph large beside the rail, with its caption in full.
66. **"The brief swings out beside the request card"** is done as a swing of the brief card where it hangs; each rule that the change would break shakes and gains a red cross.
67. **The judges' board** is paper on an easel at the right of the tower view, not beside Ms Fizz, because she stands at the left front under the brief card.
68. **There is no thunder sound** in the yard's sounds; the ride uses a low hum where the brief has thunder. The lanterns are not relit at the result.
69. **The wet shake** happens at the top, at the loft door, not over Nan Dot.
70. **While a try waits for "Keep it" or "Take it off again"**, the other cards' buttons and the band's buttons are hidden, so that the child answers the try first.
71. **"Try this" is offered only when the part can be fitted.** When it cannot, the card says "There is no free place for an extra." or, for weight, the Crash Dome's weigh sentence.
72. **What holds a ribbon.** A rule holds when the requested change would break it on the brief; a photograph holds when its ride had the requested part and that part failed in it (loud and not quiet, bumpy and not gentle, or on the stairs and the stairs not free). Nan Dot's card always slips, and nothing answers the glitter trail, so that card can only be left unanswered or the child goes back.
73. **Pickle rides only when** the invention lifts, holds, is gentle and is quiet; otherwise Tin Pickle rides and Nan Dot says "Not with my Pickle in it. Tin Pickle first."
74. **The rosettes.** "Made for Pickle" when the brief is met, Pickle rode, he stayed dry, the stairs are free and the low step is fitted; "Meets its brief" when the brief is met and Pickle rode; otherwise "Still in the workshop".
75. **The discovery show.defend** needs an invention that meets its brief with Pickle riding, at least one request turned down, every turned-down request tied to evidence that holds, and none left unanswered.
76. **The judges' board lines for the rules** other than "quiet" show the ticket's own words ("It must be gentle. No bumps.") with the egg's sentence after "gentle", because the brief gives only the line for "quiet".
77. **The discovery entries' why and clue** for show.brief, show.alt and show.defend were filled in the shared `yard/discoveries.js` from WORDS-WRITTEN items 71 to 76, in the same form the Crash Dome's builder used for its own entries.

## A hat for a fish (levels/0-opening/)

These are the places where the brief was silent and the builder of the opening chose the smallest thing that kept the level moving.

78. **The ride uses the shared world files and the level's own route,** in the way Power City's opening does, and not the City Streets journey engine, because that engine draws its own signs and its own family token, which the brief does not want.
79. **The Bubble Trike is the level's own vehicle** (`levels/0-opening/trike.js`). It waits at the gate of Festival Frenzy on the map, and it stops at the bottom right of the picture, a little inside the arch.
80. **The map's plot and the yard are one row apart.** The map's spur road lies one row north of Fair Lane once the plot is moved under the yard, so the route makes a small turn at x = 33 to meet the lane.
81. **The yard is built when the child presses the sign,** not behind the title or the map, and it appears from a little before half-way through the ride.
82. **The morning sounds start in the last third of the ride,** as the direction asks, and not at "Start" as step 1 of the brief says. Music is left to the joined game. The message `{ impossibleInventions: 'start' }` sent at Start is the builder's own.
83. **Framing.** With Popper at least 420 pixels tall, the tower's clock is probably out of view in the opening picture, and Juno is partly cut at the bottom. The shed door cannot fill the middle third of the picture with the flag in view, so the shed camera shows both.
84. **Painting and stamping.** Juno walks to the door and paints it with a roller. The board of six stamps stands on legs beside the door, to the right in the picture, and appears after the first colour is chosen.
85. **Popper's stand** (two red shelves to its left) is the level's own prop. The fourth and fifth ideas go on the upper shelf. The five ideas are the level's own models (`models.js`), richer than the yard's odd model.
86. **Sounds the yard does not have** were replaced: the chain by "tick", the swish of paint by "splat", the thump of the stamp by "bonk", and the flutter of the flag by "rattle" and "hoist".
87. **Decisions are counted per click,** so the sample path gives four.
88. **The plates under the tins and stamps stop being yellow** after "My shed is ready", because nothing on them can be pressed any more.

## The Prize-Giving (levels/6-prize-giving/)

These are the places where the brief was silent and the builder of The Prize-Giving chose the smallest thing that kept the level moving.

89. **Question 3 leaves out a round in which Nan Dot's change is to take a part off.** The level takes the newest Showdown round in which all three people asked for a change, Nan Dot's change adds a part, and exactly one of the three changes breaks no rule. If there is no such round, question 3 is not asked.
90. **A part that breaks two rules** is described with "gives a hard bump" in the one-part sentence, following the example in WORDS-WRITTEN item 25. When the rule was added to the brief later, the level keeps "You added the rule later." as it is.
91. **Sounds the yard does not have** were made from the yard's own sounds: the fanfare for the fact card from "horn" and "bell", the camera's click from "tick", and the print coming out of the camera from "whirr".
92. **The parts' tricks in question 3's pictures** are a small bob made with CSS, not the parts' own 3D tricks.
93. **The rain photograph in question 2** shows the invention with Tin Pickle in it and drawn rain over it, with the caption "He got soaked.".
94. **After "Skip the questions"** Florence does not say the closing line of the questions, and her box stays empty while the fact card turns over.
95. **When there are no questions to ask**, the debrief's button is "Next" and not "Florence’s questions".
96. **The tests that failed**, in the debrief's second page, are counted from the Crash Dome's first run (`crash.first`).
97. **The bedtime ride** takes about seven seconds from the click on the lantern to the first "Next" (the six-second film and the camera's way back). The brief asks for the ride to be short; it does not give a number.
98. **The level's server port is 8908**, not 8887 as in the brief, because the builder's instructions gave 8908, so that the levels built at the same time do not share a port.
99. **Ready-made records for testing** are named in `?record=` (sample, poor, none, q1-later, q1-never, q1-two, q2-without, q3-tried, q3-not). The level writes the record field `closing` only when no ready-made record is used.
100. **The tower view** for the ride is the level's own, nearer the tower than the Showdown's, because from the Showdown's place the tower was too small at night to see Pickle ride.
101. **The crowd in front of the stage** stands so that nobody covers the invention on the tower in the opening picture. The invention is still small there, about 60 pixels high, inside the turning ring.

## The joined game (game/)

102. **The opening has a banner too.** The direction gives six banners and none for the opening. Because any level that has been played can be played again, the opening has a seventh banner at the gate, which shows only once the opening has been played; it opens the opening at `?at=ride`, as the opening's builder made it. It is never the next press.
103. **A banner's face is an HTML plate on a pole drawn in the yard,** as Power City's plates are, so that its words stay sharp and it can be clicked. An open banner is yellow with the level's name; a played banner is yellow with a green tick and shows its name under the pointer; a banner that is not open is plain cream with no shadow, shows its name under the pointer, and flaps when clicked. The direction does not say whether played banners keep their names in sight; they do not, so that seven banners do not cover the yard.
104. **The marks of the child's work on the map are kept small and simple.** The brief card on the Brief Board is a cream card with three coloured rule tickets and no words; the thrown-out ideas are plain paper drawings pinned along the foot of the Wall of Glorious Flops; the prototype stands on a trolley outside the shed until the Showdown, after which it hangs from the tower's beam; Crash Test leaves three puddles beside the dome; the closing pins a red rosette to the shed door, and the night's light lights the lanterns and the loft window. Not built: the parts kept in the shed window, the photographs of the best failures, the "Tested" tag on the prototype, the name board beside it, and Pickle's face at the loft window. Each would need a design decision about its look.
105. **The light of the map** is the hour of the newest level played (`HOURS` in `yard/layout.js`; half past nine after the opening), so it goes from the morning to the night as the direction asks. The yard is built again each time the map is shown, so that it always shows the newest record.
106. **Looking closely on the map.** A click on the Brief Board (once the brief is written), the Wall of Glorious Flops, the prototype or the invention on the tower glides the camera close to it; the next click anywhere glides back. There are no words and no button for this, because none are written.
107. **"Fetch more parts from the tent"** inside the joined game opens Idea Storm, and when Idea Storm's last button is pressed the game opens Frankenstein Builder again, which brings back its stand from the browser's session store.
108. **The return glide** is 1.1 seconds to the level's place, 0.8 seconds while the level's mark grows in with a chime, and 1.1 seconds back: about three seconds, as the direction asks. After the opening, the closing and any level whose mark is not in the yard, the camera still glides to the banner's place.
109. **"Start a new game" asks first,** as in Power City, with the words listed in `game/NEW-WORDS.md`. It clears `inventions.v1`, `inventions.game.v1`, the discoveries, this game's instruction runs (`instruct:seen:inventions.*`), `inventions.ride.seen` and the kept stand of Frankenstein Builder, and opens the opening at its title screen.
110. **Music volumes.** The direction names the pieces but not their volumes. The game uses 0.14 for Flowerbed Fields, 0.12 for Summer Park, 0.10 for the eight-bit piece and 0.10 for Summer Sunday ("quieter").
111. **The record of finished steps** (`inventions.game.v1`) is kept as `{ done: [...] }`, which `world/state.js` accepts.

# Questions from the builder of the proud test's first round (16 December 2026)

These are pass conditions of `game/PROUD-PLAN.md` that could not all be met at once in the picture. The builder made no design choice between them; the design agent decides.

1. **Inventor Showdown, the tower view (item 1).** With the eye at a child's height (1.6), the tower from foot to tank is about 435 pixels, the sky is about a quarter of the picture and Nan Dot is about 150 pixels tall. Pickle is about 70 pixels long, not 150. To make Pickle 150 pixels long he would have to stand so near the camera that the band cuts him, or the tower would no longer fit. Pictures: `levels/5-inventor-showdown/pictures/pr1-t1` to `pr1-t9` and `pr1-c`.
2. **The Prize-Giving, Pickle's ride up to bed (item 2).** Before the press, Nan Dot is about 190 pixels tall and whole, and the lantern is clear. Pickle sits inside the kennel pod when the record's seat is the pod, so his face cannot be seen there. At the loft the view shows the lit window, the balcony and Pickle stepping out, but Nan Dot below cannot be in the same picture at that height. Pictures: `levels/6-prize-giving/pictures/pr2-t1` to `pr2-t5`.
3. **Idea Storm, the turntable (item 5).** With the camera at a distance of 4.0 the idea in front is about 300 pixels tall and the rings are 56 to 60 pixels across, but the turntable is about 490 pixels wide, not 560, and the top of Popper's globe is cut. Nearer, the globe and the front ring leave the picture. Pictures: `levels/2-idea-storm/pictures/pr5-t3` to `pr5-t5` and `pr5-a`.
4. **Crazy Brief, Pickle's length (item 6).** Pickle now stands whole above the band with his face to the child, and nothing lies over him. In that turn he is about 120 pixels across, and about 115 pixels long when he walks side on to the stairs. To be 150 pixels long he would have to stand nearer, and the band would cut him again. The painted title "Brief" is now wholly absent in this level: with the title seen, the reels had to move down about 70 pixels and the third clip ran off the board (pictures `pr6-t2` to `pr6-t6`).
5. **The yard map (item 7).** With the horizon at about 17 per cent from the top and the whole tower with its tank and clock in the picture, the hedge square spans about 82 per cent of the width, not 85, and the people in the yard are about 20 to 25 pixels tall, not 30. A nearer camera cuts the tank off at the top. Pictures: `game/pictures/pr7-t1` to `pr7-t3` and `pr7-a`.
6. **Crash Test, the watchers (item 9), not done.** Moved 1.5 units towards the middle, Nan Dot, Juno and Pickle stand upright but behind the control desk and its four controls, and Nan Dot's head goes behind the result cards (`levels/4-crash-test/pictures/pr9-t1` to `pr9-t3`). A higher eye or a narrower lens moves the desk, the controls and a strut of the dome over them (`pr9-t4`, `pr9-t5`). The plan gives no starting values for a new camera, and a new camera changes the whole picture of the level, so the builder left the watchers and the camera as they were.
7. **The yard map's other close looks (item 8).** The Wall of Glorious Flops close look shows the drawings, but a person of the yard stands in front of the first drawing. The prototype close look shows the trolley beside the shed at an angle, about 100 pixels across. Pictures: `game/pictures/pr8-t3`.
